import * as THREE from 'three';
import { feature } from 'topojson-client';
import type { GeometryObject, Topology } from 'topojson-specification';
import land110m from 'world-atlas/land-110m.json';
import { classifyTerrainAtLatLon } from '../physics/terrainSampler';
import { NOISE_GLSL } from '../shaders/noise.glsl';
import type { PlanetConfig } from '../types/simulation';
import type { EarthTextureSet } from '../types/v2Contracts';

export const REAL_EARTH_VERTEX_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform sampler2D uCrustSim;
uniform sampler2D uWaveSim;
uniform sampler2D uBumpTex;
uniform sampler2D uOceanMaskTex;
uniform float uPlanetType; // 0=earth, 1=mars, 2=moon, 3=lava
uniform float uHasOcean;
uniform float uOceanLevel;
uniform float uShatterFactor;
uniform float uTime;

// Rotation Lab uniforms
uniform float uOblateFlattening;
uniform float uEquatorialOceanShift;
uniform float uSloshWaveIntensity;

varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vObjNormal;
varying float vBaseElev;
varying float vCrustDisp;
varying float vWaveH;

float sampleOtherPlanetElevation(vec3 d) {
  vec3 warp = vec3(
    fbm(d * 2.1 + vec3(1.7, 9.2, 3.4), 3),
    fbm(d * 2.1 + vec3(8.3, 2.8, 5.1), 3),
    fbm(d * 2.1 + vec3(4.1, 6.5, 1.2), 3)
  );
  vec3 p = d * 1.85 + warp * 0.28;

  if (uPlanetType < 1.5) {
    float base = fbm(p * 1.2, 5);
    float ridges = ridgedFbm(d * 4.5, 4);
    return base * 0.45 + ridges * 0.22;
  } else if (uPlanetType < 2.5) {
    float maria = fbm(d * 1.6, 4);
    float rough = ridgedFbm(d * 6.0, 3);
    return maria * 0.3 + rough * 0.14;
  } else {
    float plates = fbm(p * 1.5, 4);
    float ridges = ridgedFbm(d * 4.0 + vec3(uTime * 0.002), 4);
    return plates * 0.3 + ridges * 0.25;
  }
}

void main() {
  vec3 dir = normalize(position);
  vec2 simUV = dirToEquirectUV(dir);

  vec4 crust = textureLod(uCrustSim, simUV, 0.0);
  vec4 wave = textureLod(uWaveSim, simUV, 0.0);

  float baseElev = 0.0;
  float landDisp = 0.0;
  bool isBaseOcean = false;

  if (uPlanetType < 0.5) {
    float landMask = textureLod(uOceanMaskTex, simUV, 0.0).r;
    float bump = textureLod(uBumpTex, simUV, 0.0).r;
    isBaseOcean = (uHasOcean > 0.5) && (landMask < 0.5);
    baseElev = (bump - 0.38) * 1.6;
    // Keep base elevation crisp yet below 1.004 border radius on plains
    landDisp = isBaseOcean ? 0.0005 : (0.0012 + max(0.0, bump - 0.4) * 0.011);

    // Rotation Lab: ocean bulge/polar migration & eastward slosh wave
    float absLat = abs(dir.y);
    float shiftHeight = uEquatorialOceanShift * (0.5 - 1.5 * absLat * absLat) * 0.006;
    if (isBaseOcean) {
      landDisp += shiftHeight;
    }
    if (uSloshWaveIntensity > 0.001) {
      float lon = atan(-dir.z, dir.x);
      float slosh = sin(lon * 6.0 - uTime * 3.8 + dir.y * 4.0) * 0.5 + 0.5;
      landDisp += slosh * uSloshWaveIntensity * (isBaseOcean ? 0.014 : 0.004) * (1.0 - absLat * 0.7);
    }
  } else {
    baseElev = sampleOtherPlanetElevation(dir);
    landDisp = baseElev * 0.022;
    if (uHasOcean > 0.5 && baseElev < uOceanLevel) {
      landDisp = uOceanLevel * 0.022;
      isBaseOcean = true;
    }
  }

  float shatterCrack = 0.0;
  if (uShatterFactor > 0.001) {
    float crackNoise = 1.0 - abs(snoise(dir * 4.2 + vec3(2.1, -1.4, 0.7)));
    float fissure = pow(clamp(crackNoise, 0.0, 1.0), 6.0);
    shatterCrack = uShatterFactor * (fissure * -0.055 + snoise(dir * 2.0) * 0.025);
  }

  float waveDisp = wave.r * (isBaseOcean ? 0.028 : 0.012);
  float totalDisp = max(landDisp + crust.r + waveDisp + shatterCrack, -0.14);

  vec3 oblateScale = vec3(
    1.0 + uOblateFlattening * 0.35,
    1.0 - uOblateFlattening * 0.65,
    1.0 + uOblateFlattening * 0.35
  );
  vec3 displacedPos = dir * (1.0 + totalDisp) * oblateScale;

  vObjPos = dir;
  vObjNormal = normalize(dir / oblateScale);
  vBaseElev = baseElev;
  vCrustDisp = crust.r;
  vWaveH = wave.r;

  vec4 worldPos = modelMatrix * vec4(displacedPos, 1.0);
  vWorldPos = worldPos.xyz;

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const REAL_EARTH_FRAGMENT_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform sampler2D uCrustSim;
uniform sampler2D uWaveSim;
uniform sampler2D uDayTex;
uniform sampler2D uNightTex;
uniform sampler2D uOceanMaskTex;
uniform sampler2D uBumpTex;
uniform sampler2D uCloudsTex;

uniform vec3 uSunDir;
uniform float uPlanetType;
uniform float uHasOcean;
uniform float uOceanLevel;
uniform float uHasCityLights;
uniform float uHasIceCaps;
uniform float uHasClouds;
uniform float uAmbientTempK;
uniform float uShatterFactor;
uniform float uGlobalAsh;
uniform float uTime;
uniform float uCloudOffset;
uniform mat4 uModelMatrix;

// Rotation Lab uniforms
uniform float uOblateFlattening;
uniform float uEquatorialOceanShift;
uniform float uTidalLockFactor;
uniform float uSloshWaveIntensity;
uniform float uCoriolisIntensity;

varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vObjNormal;
varying float vBaseElev;
varying float vCrustDisp;
varying float vWaveH;

// Seamless equirectangular textureGrad without antimeridian mipmap seam
vec2 safeGradX(vec2 uv) {
  vec2 dx = dFdx(uv);
  if (abs(dx.x) > 0.5) dx.x -= sign(dx.x);
  return dx;
}
vec2 safeGradY(vec2 uv) {
  vec2 dy = dFdy(uv);
  if (abs(dy.x) > 0.5) dy.x -= sign(dy.x);
  return dy;
}

float otherPlanetDetail(vec3 d, out float mountainOut, out float moistureOut) {
  vec3 warp = vec3(
    fbm(d * 2.1 + vec3(1.7, 9.2, 3.4), 3),
    fbm(d * 2.1 + vec3(8.3, 2.8, 5.1), 3),
    fbm(d * 2.1 + vec3(4.1, 6.5, 1.2), 3)
  );
  vec3 p = d * 1.85 + warp * 0.28;
  float cont = fbm(p, 5);
  float ridges = ridgedFbm(d * 5.2 + warp * 0.5, 4);
  mountainOut = ridges;
  moistureOut = 0.5;
  return cont + ridges * 0.28 * smoothstep(uOceanLevel, uOceanLevel + 0.25, cont);
}

float evalRealEarthHeight(vec3 d) {
  vec2 uv = dirToEquirectUV(d);
  float bump = textureLod(uBumpTex, uv, 0.0).r;
  float mask = textureLod(uOceanMaskTex, uv, 0.0).r;
  float crustR = textureLod(uCrustSim, uv, 0.0).r;
  float waveR = textureLod(uWaveSim, uv, 0.0).r;
  bool isOc = mask < 0.5;
  float h = isOc ? 0.0005 : (0.0012 + max(0.0, bump - 0.4) * 0.016);
  h += crustR + waveR * (isOc ? 0.028 : 0.012);
  if (uShatterFactor > 0.001) {
    float crackNoise = 1.0 - abs(snoise(d * 4.2 + vec3(2.1, -1.4, 0.7)));
    h -= uShatterFactor * pow(clamp(crackNoise, 0.0, 1.0), 6.0) * 0.055;
  }
  return h;
}

float evalOtherHeight(vec3 d, float baseC, float ridges, bool isOceanPixel) {
  vec2 uv = dirToEquirectUV(d);
  float crustR = textureLod(uCrustSim, uv, 0.0).r;
  float waveR = textureLod(uWaveSim, uv, 0.0).r;
  float h = isOceanPixel ? uOceanLevel * 0.022 : (baseC * 0.022 + ridges * 0.008);
  h += crustR + waveR * (isOceanPixel ? 0.028 : 0.012);
  if (uShatterFactor > 0.001) {
    float crackNoise = 1.0 - abs(snoise(d * 4.2 + vec3(2.1, -1.4, 0.7)));
    h -= uShatterFactor * pow(clamp(crackNoise, 0.0, 1.0), 6.0) * 0.055;
  }
  return h;
}

float sampleCloudShadow(vec3 d) {
  if (uHasClouds < 0.5) return 0.0;
  vec2 simUV = dirToEquirectUV(d);
  float cleared = textureLod(uWaveSim, simUV, 0.0).b;

  if (uPlanetType < 0.5) {
    float cAng = uCloudOffset;
    float lonShift = cAng / TWO_PI;
    // Coriolis zonal shear scaled by uCoriolisIntensity
    float coriolisShear = (uCoriolisIntensity - 1.0) * 0.06 * sin(d.y * 6.0);
    vec2 cloudUV = vec2(fract(simUV.x + lonShift + coriolisShear), simUV.y);
    float cVal = textureLod(uCloudsTex, cloudUV, 1.0).r;
    return cVal * clamp(1.0 - cleared * 1.15, 0.0, 1.0);
  }

  float cAng = uCloudOffset;
  mat2 rot = mat2(cos(cAng), -sin(cAng), sin(cAng), cos(cAng));
  vec3 cd = d;
  cd.xz = rot * cd.xz;
  float clouds = fbm(cd * 3.1, 4);
  float bands = smoothstep(-0.08, 0.45, clouds + 0.08 * sin(cd.y * 8.0));
  return bands * clamp(1.0 - cleared * 1.15, 0.0, 1.0);
}

void main() {
  vec3 dir = normalize(vObjPos);
  vec2 simUV = dirToEquirectUV(dir);
  vec2 dxUV = safeGradX(simUV);
  vec2 dyUV = safeGradY(simUV);

  vec4 crust = textureLod(uCrustSim, simUV, 0.0);
  vec4 wave = textureLod(uWaveSim, simUV, 0.0);

  float crustDisp = crust.r;
  float thermalExcessK = crust.g;
  float damageMask = clamp(crust.b, 0.0, 1.0);
  float waveH = wave.r;
  float ashMask = clamp(wave.a + uGlobalAsh * 0.55, 0.0, 1.0);

  float lat = abs(dir.y);
  float boilFactor = smoothstep(373.0, 1100.0, uAmbientTempK + thermalExcessK);

  // Tangent frame on unit sphere
  vec3 upRef = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, dir));
  vec3 B = cross(dir, T);
  float eps = 0.0022;
  vec3 dT = normalize(dir + eps * T);
  vec3 dB = normalize(dir + eps * B);

  vec3 oblateScale = vec3(
    1.0 + uOblateFlattening * 0.35,
    1.0 - uOblateFlattening * 0.65,
    1.0 + uOblateFlattening * 0.35
  );

  bool baseIsOcean = false;
  bool isWaterSurface = false;
  float elev = 0.0;
  float hC = 0.0;
  float hT = 0.0;
  float hB = 0.0;
  float oceanMaskVal = 1.0;
  float bumpVal = 0.5;

  if (uPlanetType < 0.5) {
    oceanMaskVal = textureGrad(uOceanMaskTex, simUV, dxUV, dyUV).r;
    bumpVal = textureGrad(uBumpTex, simUV, dxUV, dyUV).r;
    elev = (bumpVal - 0.38) * 1.6;

    // Strict ocean mask gate (< 0.44) so specular glint NEVER bleeds onto coastal land
    float oceanShiftMetric = uEquatorialOceanShift * (0.5 - 1.5 * lat * lat);
    float effectiveLandThreshold = 0.44 + oceanShiftMetric * 0.36;
    baseIsOcean = (uHasOcean > 0.5) && (oceanMaskVal < effectiveLandThreshold || (oceanShiftMetric > 0.25 && bumpVal < 0.44 + oceanShiftMetric * 0.14));
    isWaterSurface = baseIsOcean && (oceanMaskVal < 0.48 || oceanShiftMetric > 0.25) && (crustDisp > -0.008) && (boilFactor < 0.75);

    hC = evalRealEarthHeight(dir);
    hT = evalRealEarthHeight(dT);
    hB = evalRealEarthHeight(dB);
  } else {
    float mountainVal = 0.0;
    float moisture = 0.5;
    elev = otherPlanetDetail(dir, mountainVal, moisture);
    baseIsOcean = (uHasOcean > 0.5) && (elev < uOceanLevel);
    isWaterSurface = baseIsOcean && (crustDisp > -0.008) && (boilFactor < 0.75);

    float mT, moT, mB, moB;
    float eT = otherPlanetDetail(dT, mT, moT);
    float eB = otherPlanetDetail(dB, mB, moB);
    hC = evalOtherHeight(dir, elev, mountainVal, isWaterSurface);
    hT = evalOtherHeight(dT, eT, mT, isWaterSurface);
    hB = evalOtherHeight(dB, eB, mB, isWaterSurface);
  }

  // Ocean capillary wave ripples
  if (isWaterSurface) {
    float ripple = sin(dot(dir, vec3(78.0, 41.0, 62.0)) + uTime * 2.2) * 0.00009;
    float rT = sin(dot(dT, vec3(78.0, 41.0, 62.0)) + uTime * 2.2) * 0.00009;
    float rB = sin(dot(dB, vec3(78.0, 41.0, 62.0)) + uTime * 2.2) * 0.00009;
    hC += ripple;
    hT += rT;
    hB += rB;
  }

  float dhT = (hT - hC) / eps;
  float dhB = (hB - hC) / eps;
  vec3 perturbedObjNormal = normalize((dir - dhT * T - dhB * B) / oblateScale);
  mat3 normalMat = mat3(uModelMatrix);
  vec3 N = normalize(normalMat * perturbedObjNormal);

  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float sunDot = dot(N, L);
  float sphereSunDot = dot(normalize(normalMat * normalize(dir / oblateScale)), L);

  // 4-tap crater horizon self-shadowing
  float craterShadow = 1.0;
  if (sphereSunDot > -0.05) {
    vec3 L_obj = normalize(transpose(normalMat) * L);
    vec3 sunTan = L_obj - dir * dot(L_obj, dir);
    float tanLen = length(sunTan);
    if (tanLen > 0.001) {
      sunTan /= tanLen;
      float sunSlope = dot(L_obj, dir) / tanLen;
      float maxHorizon = -1.0;
      for (int s = 1; s <= 4; s++) {
        float dist = float(s) * 0.0085;
        vec3 sDir = normalize(dir + sunTan * dist);
        float sCrust = textureLod(uCrustSim, dirToEquirectUV(sDir), 0.0).r;
        float sH = (uPlanetType < 0.5 ? (textureLod(uBumpTex, dirToEquirectUV(sDir), 0.0).r - 0.38) * 0.015 : (elev * 0.022)) + sCrust;
        float occSlope = (sH - hC) / dist;
        maxHorizon = max(maxHorizon, occSlope);
      }
      craterShadow = smoothstep(sunSlope + 0.06, sunSlope - 0.14, maxHorizon);
    }
  }

  // ==================== ALBEDO & ROUGHNESS ====================
  vec3 albedo = vec3(0.5);
  float roughness = 0.85;
  float specStrength = 0.05;
  vec3 extraEmissive = vec3(0.0);

  if (uPlanetType < 0.5) {
    // REAL EARTH
    vec3 texAlbedo = textureGrad(uDayTex, simUV, dxUV, dyUV).rgb;
    albedo = texAlbedo;

    if (isWaterSurface) {
      roughness = 0.11;
      specStrength = 0.92 * smoothstep(0.50, 0.22, oceanMaskVal);

      // Drained shallow ocean vs flooded equatorial belt tinting
      if (uEquatorialOceanShift > 0.15 && oceanMaskVal > 0.5) {
        albedo = mix(texAlbedo * 0.7, vec3(0.04, 0.36, 0.44), 0.72);
        specStrength = 0.75;
      }

      // Concentric Mega-Tsunami Wave Crest + Turbulent Turquoise Wake
      float waveMag = abs(waveH);
      float waveTurbulence = smoothstep(0.015, 0.14, waveMag);
      float waveFoam = smoothstep(0.045, 0.22, waveMag);
      albedo = mix(albedo, vec3(0.05, 0.46, 0.56), waveTurbulence * 0.68);
      albedo = mix(albedo, vec3(0.92, 0.97, 1.0), waveFoam * 0.88);
      extraEmissive += vec3(0.18, 0.32, 0.40) * waveFoam * 0.35;

      // Eastward slosh mega-tsunami foam during sudden stop
      if (uSloshWaveIntensity > 0.01) {
        float lon = atan(-dir.z, dir.x);
        float sloshCrest = smoothstep(0.55, 0.95, sin(lon * 6.0 - uTime * 3.8 + dir.y * 4.0) * 0.5 + 0.5);
        albedo = mix(albedo, vec3(0.84, 0.93, 0.98), sloshCrest * uSloshWaveIntensity * 0.65);
      }

      // Superheated White Steam / Vapor Ring expanding at water margins
      float steamRing = max(boilFactor, waveFoam * 0.55 * smoothstep(0.0, 0.35, thermalExcessK * 0.0005 + waveMag));
      if (steamRing > 0.02) {
        float steamNoise = snoise(dir * 28.0 - vec3(0.0, uTime * 0.4, 0.0)) * 0.5 + 0.5;
        float steam = smoothstep(0.05, 0.60, steamRing) * (0.60 + 0.40 * steamNoise);
        albedo = mix(albedo, vec3(0.94, 0.97, 1.0), steam * 0.9);
        roughness = mix(roughness, 0.92, steam);
        extraEmissive += vec3(0.28, 0.42, 0.52) * steamRing * steam * 0.48;
      }
    } else {
      // Exposed seabed when polar/equatorial ocean drains
      if (oceanMaskVal < 0.45 && crustDisp > -0.008) {
        albedo = mix(vec3(0.42, 0.39, 0.31), vec3(0.24, 0.26, 0.22), clamp(bumpVal * 2.5, 0.0, 1.0));
      }

      // Polar ice melt under extreme planetary heating
      if (uHasIceCaps > 0.5 && lat > 0.72) {
        float iceMelt = smoothstep(285.0, 420.0, uAmbientTempK + thermalExcessK);
        albedo = mix(albedo, vec3(0.28, 0.27, 0.25), iceMelt * 0.75);
      }

      // Exposed crater bedrock / ejecta blanket
      float craterExposure = smoothstep(0.002, 0.025, abs(crustDisp));
      vec3 basalt = vec3(0.11, 0.10, 0.095);
      albedo = mix(albedo, basalt, clamp(craterExposure * 0.85 + damageMask * 0.65, 0.0, 0.92));
    }

    // Tidal Lock Climate Contrast (>100C sun-baked hemisphere vs <-100C cryogenic night side)
    if (uTidalLockFactor > 0.01) {
      float dayBake = smoothstep(0.05, 0.55, sphereSunDot) * uTidalLockFactor;
      float nightFreeze = smoothstep(0.02, -0.32, sphereSunDot) * uTidalLockFactor;
      albedo = mix(albedo, vec3(0.58, 0.36, 0.18), dayBake * (isWaterSurface ? 0.45 : 0.78));
      albedo = mix(albedo, vec3(0.84, 0.91, 0.98), nightFreeze * 0.88);
      if (nightFreeze > 0.25) {
        roughness = mix(roughness, 0.52, nightFreeze);
        specStrength = mix(specStrength, 0.25, nightFreeze);
      }
    }
  } else if (uPlanetType < 1.5) {
    // MARS
    float iron = fbm(dir * 7.5, 3) * 0.5 + 0.5;
    vec3 rust = vec3(0.62, 0.26, 0.14);
    vec3 darkBasalt = vec3(0.28, 0.16, 0.12);
    vec3 dust = vec3(0.76, 0.44, 0.24);
    albedo = mix(darkBasalt, rust, smoothstep(-0.2, 0.35, elev));
    albedo = mix(albedo, dust, iron * 0.45);
    if (uHasIceCaps > 0.5) {
      float iceMelt = smoothstep(260.0, 380.0, uAmbientTempK + thermalExcessK);
      float polar = smoothstep(0.82, 0.91, lat + snoise(dir * 9.0) * 0.04) * (1.0 - iceMelt);
      albedo = mix(albedo, vec3(0.92, 0.90, 0.88), polar);
    }
    roughness = 0.92;
  } else if (uPlanetType < 2.5) {
    // MOON
    float rego = fbm(dir * 14.0, 3) * 0.5 + 0.5;
    vec3 maria = vec3(0.18, 0.19, 0.21);
    vec3 highlands = vec3(0.46, 0.46, 0.45);
    albedo = mix(maria, highlands, smoothstep(-0.1, 0.2, elev));
    albedo *= 0.78 + 0.44 * rego;
    float microCraters = pow(max(0.0, snoise(dir * 28.0)), 4.0);
    albedo = mix(albedo, vec3(0.55), microCraters * 0.25);
    roughness = 0.95;
  } else {
    // LAVA EXOPLANET
    float plateNoise = ridgedFbm(dir * 4.5 + vec3(uTime * 0.004), 4);
    float fissure = pow(clamp(plateNoise, 0.0, 1.0), 4.5);
    vec3 crustDark = vec3(0.07, 0.06, 0.065);
    albedo = mix(crustDark, vec3(0.18, 0.08, 0.05), fissure);
    extraEmissive += blackbodyColor(900.0 + fissure * 2400.0) * fissure * 1.1;
    roughness = 0.8;
  }

  // Dark soot / ejecta ash blanket from global impact winter
  albedo = mix(albedo, vec3(0.06, 0.055, 0.05), ashMask * 0.65);

  // ==================== LIGHTING & PHYSICAL OCEAN SPECULAR ====================
  float diffuse = max(sunDot, 0.0) * craterShadow;
  float cloudOcc = sampleCloudShadow(dir);
  diffuse *= (1.0 - cloudOcc * 0.52);

  float terminatorWrap = smoothstep(-0.22, 0.25, sphereSunDot) * 0.045;
  vec3 twilightTint = vec3(0.45, 0.22, 0.12) * terminatorWrap * (uPlanetType < 1.5 ? 1.0 : 0.15);

  vec3 specularCol = vec3(0.0);
  if (isWaterSurface && diffuse > 0.001) {
    vec3 H = normalize(L + V);
    float NdotH = max(dot(N, H), 0.0);
    float NdotV = max(dot(N, V), 0.001);
    float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);
    float specPower = mix(320.0, 24.0, roughness);
    float spec = pow(NdotH, specPower) * specStrength;
    specularCol = vec3(1.0, 0.97, 0.90) * spec * (0.35 + 0.65 * fresnel) * craterShadow * (1.0 - cloudOcc * 0.7) * 1.55;
    albedo += vec3(0.08, 0.18, 0.34) * fresnel * max(sphereSunDot + 0.2, 0.0) * 0.45;
  }

  vec3 ambient = albedo * vec3(0.024, 0.030, 0.045);
  vec3 litColor = ambient + albedo * (diffuse * 1.44 + twilightTint) + specularCol;

  // ==================== REAL NIGHT-SIDE CITY LIGHTS (WITH BLACKOUT) ====================
  if (uHasCityLights > 0.5 && uPlanetType < 0.5) {
    float nightMask = smoothstep(0.08, -0.18, sphereSunDot);
    if (nightMask > 0.001) {
      vec3 nightTex = textureGrad(uNightTex, simUV, dxUV, dyUV).rgb;
      float gridAlive = 1.0 - smoothstep(0.18, 0.45, damageMask);
      float surgeFlash = smoothstep(0.08, 0.22, damageMask) * (1.0 - smoothstep(0.22, 0.48, damageMask));
      float cityLuma = max(nightTex.r, max(nightTex.g, nightTex.b));

      litColor += nightTex * nightMask * gridAlive * 1.65;
      litColor += vec3(0.45, 0.82, 1.0) * cityLuma * nightMask * surgeFlash * 2.2;
    }
  }

  // ==================== BLACKBODY THERMAL & MAGMA CRUST FIELD ====================
  float totalTempK = uAmbientTempK + thermalExcessK;
  if (totalTempK > 750.0) {
    float crackPattern = ridgedFbm(dir * 26.0 + vec3(uTime * 0.015), 3);
    float moltenCrack = smoothstep(0.35, 0.88, crackPattern);
    float effectiveTemp = mix(totalTempK * 0.62, totalTempK * 1.18, moltenCrack);
    vec3 thermalGlow = blackbodyColor(effectiveTemp);
    float charMask = smoothstep(750.0, 1400.0, totalTempK);
    litColor = mix(litColor, litColor * 0.2, charMask);
    litColor += thermalGlow;
  }

  // ==================== PLANETARY SHATTER MANTLE FISSURES ====================
  if (uShatterFactor > 0.001) {
    float crackNoise = 1.0 - abs(snoise(dir * 4.2 + vec3(2.1, -1.4, 0.7)));
    float fissureGlow = pow(clamp(crackNoise, 0.0, 1.0), 7.5) * uShatterFactor;
    float secondaryCrack = pow(clamp(1.0 - abs(snoise(dir * 11.5)), 0.0, 1.0), 9.0) * uShatterFactor;
    litColor += blackbodyColor(2400.0 + 2600.0 * fissureGlow) * (fissureGlow * 2.6 + secondaryCrack * 1.4);
  }

  // ==================== SEISMIC WAVE & ANTIPODAL STRESS GLOW ====================
  float waveStress = smoothstep(0.18, 0.65, abs(waveH));
  if (waveStress > 0.01 && !isWaterSurface) {
    litColor += vec3(1.0, 0.38, 0.08) * waveStress * 0.35;
  }

  litColor += extraEmissive;

  // Anti-Whiteout Bloom Shoulder Compression:
  // Preserves fiery orange/red/gold hue ratios while preventing solid-white saturation.
  float peak = max(litColor.r, max(litColor.g, litColor.b));
  if (peak > 1.15) {
    float over = peak - 1.15;
    float compressed = 1.15 + over / (1.0 + over * 0.55);
    compressed = min(compressed, 2.65);
    litColor *= compressed / peak;
  }

  gl_FragColor = vec4(litColor, 1.0);
}
`;

// ==================== PROCEDURAL FALLBACK + ASYNC TEXTURE LOADER ====================

function createProceduralCanvasTexture(
  width: number,
  height: number,
  colorSpace: THREE.ColorSpace,
  painter: (data: Uint8ClampedArray, w: number, h: number) => void
): THREE.Texture {
  if (typeof document !== 'undefined') {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const imgData = ctx.createImageData(width, height);
      painter(imgData.data, width, height);
      ctx.putImageData(imgData, 0, 0);
    }
    const tex = new THREE.Texture(canvas);
    tex.flipY = true;
    tex.colorSpace = colorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
    return tex;
  }

  // Headless / non-DOM fallback
  const data = new Uint8Array(width * height * 4);
  const clamped = new Uint8ClampedArray(data.buffer);
  painter(clamped, width, height);
  const tex = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
  tex.flipY = true;
  tex.colorSpace = colorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Returns an EarthTextureSet immediately populated with procedural placeholder textures,
 * then seamlessly upgrades each map in-place as `/textures/earth_*.png` finishes loading.
 */
export function loadRealEarthTextures(): EarthTextureSet {
  const dayAlbedo = createProceduralCanvasTexture(128, 64, THREE.SRGBColorSpace, (d, w, h) => {
    for (let y = 0; y < h; y++) {
      const lat = 90 - ((y + 0.5) / h) * 180;
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const ice = Math.abs(lat) > 74;
        d[i] = ice ? 225 : 14;
        d[i + 1] = ice ? 235 : 58;
        d[i + 2] = ice ? 245 : 112;
        d[i + 3] = 255;
      }
    }
  });

  const nightLights = createProceduralCanvasTexture(128, 64, THREE.SRGBColorSpace, (d, w, h) => {
    for (let i = 3; i < w * h * 4; i += 4) {
      d[i] = 255;
    }
  });

  const oceanMask = createProceduralCanvasTexture(128, 64, THREE.NoColorSpace, (d, w, h) => {
    for (let i = 3; i < w * h * 4; i += 4) {
      d[i] = 255;
    }
  });

  const bumpMap = createProceduralCanvasTexture(128, 64, THREE.NoColorSpace, (d, w, h) => {
    for (let i = 0; i < w * h * 4; i += 4) {
      d[i] = 48;
      d[i + 1] = 48;
      d[i + 2] = 48;
      d[i + 3] = 255;
    }
  });

  const cloudsMap = createProceduralCanvasTexture(128, 64, THREE.NoColorSpace, (d, w, h) => {
    for (let y = 0; y < h; y++) {
      const v = Math.abs(Math.sin((y / h) * Math.PI * 3)) * 80;
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        d[i] = v;
        d[i + 1] = v;
        d[i + 2] = v;
        d[i + 3] = 255;
      }
    }
  });

  const textureSet: EarthTextureSet = {
    dayAlbedo,
    nightLights,
    oceanMask,
    bumpMap,
    cloudsMap,
    isProceduralFallback: true,
  };

  if (typeof window !== 'undefined') {
    const loader = new THREE.TextureLoader();
    let loadedCount = 0;
    const total = 5;

    const upgradeTexture = (url: string, target: THREE.Texture, colorSpace: THREE.ColorSpace) => {
      loader.load(
        url,
        (loaded) => {
          // Dispose the initial 128x64 WebGL2 immutable texStorage2D allocation
          // so Three.js allocates a fresh 2048x1024 storage on the next render.
          target.dispose();
          target.image = loaded.image;
          target.colorSpace = colorSpace;
          target.flipY = true;
          target.wrapS = THREE.RepeatWrapping;
          target.wrapT = THREE.ClampToEdgeWrapping;
          target.minFilter = THREE.LinearMipmapLinearFilter;
          target.magFilter = THREE.LinearFilter;
          target.generateMipmaps = true;
          target.anisotropy = 8;
          target.needsUpdate = true;
          loadedCount++;
          if (loadedCount >= total) {
            textureSet.isProceduralFallback = false;
          }
        },
        undefined,
        () => {
          // Keep procedural placeholder silently if asset unavailable
        }
      );
    };

    upgradeTexture('/textures/earth_day.png', dayAlbedo, THREE.SRGBColorSpace);
    upgradeTexture('/textures/earth_night.png', nightLights, THREE.SRGBColorSpace);
    upgradeTexture('/textures/earth_ocean_mask.png', oceanMask, THREE.NoColorSpace);
    upgradeTexture('/textures/earth_bump.png', bumpMap, THREE.NoColorSpace);
    upgradeTexture('/textures/earth_clouds.png', cloudsMap, THREE.NoColorSpace);
  }

  return textureSet;
}

export function disposeEarthTextures(textures: EarthTextureSet): void {
  textures.dayAlbedo.dispose();
  textures.nightLights.dispose();
  textures.oceanMask.dispose();
  textures.bumpMap.dispose();
  textures.cloudsMap.dispose();
}

/**
 * Builds the Real Earth ShaderMaterial supporting GPGPU impact maps,
 * Rotation Lab deformation/ocean-shift uniforms, and Mars/Moon/Lava presets.
 */
export function createRealEarthPlanetMaterial(
  crustTex: THREE.Texture,
  waveTex: THREE.Texture,
  sunDir: THREE.Vector3,
  earthTextures: EarthTextureSet
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: REAL_EARTH_VERTEX_SHADER,
    fragmentShader: REAL_EARTH_FRAGMENT_SHADER,
    uniforms: {
      uCrustSim: { value: crustTex },
      uWaveSim: { value: waveTex },
      uDayTex: { value: earthTextures.dayAlbedo },
      uNightTex: { value: earthTextures.nightLights },
      uOceanMaskTex: { value: earthTextures.oceanMask },
      uBumpTex: { value: earthTextures.bumpMap },
      uCloudsTex: { value: earthTextures.cloudsMap },
      uSunDir: { value: sunDir },
      uPlanetType: { value: 0 },
      uHasOcean: { value: 1 },
      uOceanLevel: { value: 0.02 },
      uHasCityLights: { value: 1 },
      uHasIceCaps: { value: 1 },
      uHasClouds: { value: 1 },
      uAmbientTempK: { value: 288 },
      uShatterFactor: { value: 0 },
      uGlobalAsh: { value: 0 },
      uTime: { value: 0 },
      uCloudOffset: { value: 0 },
      uModelMatrix: { value: new THREE.Matrix4() },
      uOblateFlattening: { value: 0.00335 },
      uEquatorialOceanShift: { value: 0.0 },
      uTidalLockFactor: { value: 0.0 },
      uSloshWaveIntensity: { value: 0.0 },
      uCoriolisIntensity: { value: 1.0 },
    },
  });
}

// ==================== LIGHTWEIGHT REAL EARTH TERRAIN CLASSIFIER ====================

const GRID_W = 720; // 0.5 deg lon resolution
const GRID_H = 360; // 0.5 deg lat resolution
let cachedLandGrid: Uint8Array | null = null;

function fillRingIntoGrid(pts: Array<[number, number]>, grid: Uint8Array): void {
  let minY = GRID_H;
  let maxY = -1;
  for (let i = 0; i < pts.length; i++) {
    const y = pts[i][1];
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const pyStart = Math.max(0, Math.ceil(minY - 0.5));
  const pyEnd = Math.min(GRID_H - 1, Math.floor(maxY - 0.5));
  if (pyEnd < pyStart) return;

  for (let py = pyStart; py <= pyEnd; py++) {
    const sy = py + 0.5;
    const xs: number[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[i + 1];
      if ((y0 <= sy && y1 > sy) || (y1 <= sy && y0 > sy)) {
        xs.push(x0 + ((sy - y0) * (x1 - x0)) / (y1 - y0));
      }
    }
    if (xs.length < 2) continue;
    xs.sort((a, b) => a - b);
    const rowOff = py * GRID_W;
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const sx0 = Math.max(0, Math.ceil(xs[i] - 0.5));
      const sx1 = Math.min(GRID_W - 1, Math.floor(xs[i + 1] - 0.5));
      for (let px = sx0; px <= sx1; px++) {
        grid[rowOff + px] ^= 1;
      }
    }
  }
}

function getRealLandGrid(): Uint8Array {
  if (cachedLandGrid) return cachedLandGrid;
  const grid = new Uint8Array(GRID_W * GRID_H);

  const topology = land110m as unknown as Topology;
  const landObj = (topology.objects as Record<string, GeometryObject>).land;
  const geo = feature(topology, landObj);

  const multiPolys: number[][][][] = [];
  if (geo.type === 'FeatureCollection') {
    for (const f of geo.features) {
      if (f.geometry.type === 'Polygon') multiPolys.push(f.geometry.coordinates);
      else if (f.geometry.type === 'MultiPolygon') multiPolys.push(...f.geometry.coordinates);
    }
  } else if (geo.type === 'Feature') {
    if (geo.geometry.type === 'Polygon') multiPolys.push(geo.geometry.coordinates);
    else if (geo.geometry.type === 'MultiPolygon') multiPolys.push(...geo.geometry.coordinates);
  }

  for (const poly of multiPolys) {
    for (const ring of poly) {
      if (ring.length < 3) continue;
      let minLat = 90;
      for (let i = 0; i < ring.length; i++) {
        if (ring[i][1] < minLat) minLat = ring[i][1];
      }

      if (minLat < -80) {
        const cleanPts: Array<[number, number]> = [];
        for (let i = 0; i < ring.length; i++) {
          const [lon, lat] = ring[i];
          if (i > 0 && Math.abs(lon - ring[i - 1][0]) > 180) {
            cleanPts.push([((ring[i - 1][0] + 180) / 360) * GRID_W, GRID_H]);
            cleanPts.push([((lon + 180) / 360) * GRID_W, GRID_H]);
          }
          cleanPts.push([((lon + 180) / 360) * GRID_W, ((90 - lat) / 180) * GRID_H]);
        }
        cleanPts.push(cleanPts[0]);
        fillRingIntoGrid(cleanPts, grid);
        continue;
      }

      const unwrapped: Array<[number, number]> = [[ring[0][0], ring[0][1]]];
      let prevLon = ring[0][0];
      let minU = prevLon;
      let maxU = prevLon;
      for (let i = 1; i < ring.length; i++) {
        let lon = ring[i][0];
        while (lon - prevLon > 180) lon -= 360;
        while (lon - prevLon < -180) lon += 360;
        prevLon = lon;
        if (lon < minU) minU = lon;
        if (lon > maxU) maxU = lon;
        unwrapped.push([lon, ring[i][1]]);
      }

      const shifts = [0];
      if (minU < -180) shifts.push(360);
      if (maxU > 180) shifts.push(-360);

      for (const s of shifts) {
        const pts: Array<[number, number]> = unwrapped.map(([lon, lat]) => [
          ((lon + s + 180) / 360) * GRID_W,
          ((90 - lat) / 180) * GRID_H,
        ]);
        fillRingIntoGrid(pts, grid);
      }
    }
  }

  cachedLandGrid = grid;
  return grid;
}

function isHighlandRegion(lat: number, lon: number): boolean {
  // Himalayas / Tibetan Plateau
  if (lat >= 27 && lat <= 41 && lon >= 70 && lon <= 103) return true;
  // Andes spine
  if (lat >= -50 && lat <= 8 && lon >= -76 && lon <= -65) return true;
  // Rocky Mountains
  if (lat >= 34 && lat <= 60 && lon >= -124 && lon <= -104) return true;
  // Alps & Caucasus
  if (lat >= 44.5 && lat <= 47.8 && lon >= 5.5 && lon <= 16.5) return true;
  if (lat >= 40.5 && lat <= 44 && lon >= 39 && lon <= 49) return true;
  // Ethiopian Highlands
  if (lat >= 5 && lat <= 14 && lon >= 34 && lon <= 42) return true;
  return false;
}

/**
 * Real-world continent/ocean/highland/ice-cap terrain classifier for Earth,
 * delegating Mars/Moon/Lava to the procedural sampler.
 */
export function classifyRealEarthTerrain(
  lat: number,
  lon: number,
  planet: PlanetConfig
): 'OCEAN' | 'CONTINENT' | 'HIGHLAND' | 'ICE CAP' | 'REGOLITH' | 'BASALT' {
  if (planet.id !== 'earth') {
    return classifyTerrainAtLatLon(lat, lon, planet);
  }

  const grid = getRealLandGrid();
  const normLon = ((((lon + 180) % 360) + 360) % 360) - 180;
  const clampedLat = Math.max(-89.99, Math.min(89.99, lat));
  const px = Math.min(GRID_W - 1, Math.max(0, Math.floor(((normLon + 180) / 360) * GRID_W)));
  const py = Math.min(GRID_H - 1, Math.max(0, Math.floor(((90 - clampedLat) / 180) * GRID_H)));

  const isLand = grid[py * GRID_W + px] === 1;

  if (planet.hasIceCaps) {
    if (clampedLat < -67) return 'ICE CAP';
    if (clampedLat > 80) return 'ICE CAP';
    if (isLand && clampedLat > 65 && normLon >= -55 && normLon <= -20) return 'ICE CAP';
  }

  if (!isLand && planet.hasOcean) {
    return 'OCEAN';
  }

  if (isHighlandRegion(clampedLat, normLon)) {
    return 'HIGHLAND';
  }

  return 'CONTINENT';
}
