import { NOISE_GLSL } from './noise.glsl';

export const PLANET_VERTEX_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform sampler2D uCrustSim;
uniform sampler2D uWaveSim;
uniform float uPlanetType; // 0=earth, 1=mars, 2=moon, 3=lava
uniform float uHasOcean;
uniform float uOceanLevel;
uniform float uShatterFactor;
uniform float uTime;

varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vObjNormal;
varying float vBaseElev;
varying float vCrustDisp;
varying float vWaveH;

float sampleBaseElevation(vec3 d) {
  // Warp domain slightly for realistic tectonic plates
  vec3 warp = vec3(
    fbm(d * 2.1 + vec3(1.7, 9.2, 3.4), 3),
    fbm(d * 2.1 + vec3(8.3, 2.8, 5.1), 3),
    fbm(d * 2.1 + vec3(4.1, 6.5, 1.2), 3)
  );
  vec3 p = d * 1.85 + warp * 0.28;

  if (uPlanetType < 0.5) {
    // Earth: continental shelf + mountain ridges
    float cont = fbm(p, 5);
    float mountains = ridgedFbm(d * 5.2 + warp * 0.5, 4);
    float mask = smoothstep(uOceanLevel, uOceanLevel + 0.22, cont);
    return mix(cont * 0.35, cont * 0.45 + mountains * 0.32 * mask, mask);
  } else if (uPlanetType < 1.5) {
    // Mars: highlands, lowlands, canyons
    float base = fbm(p * 1.2, 5);
    float ridges = ridgedFbm(d * 4.5, 4);
    return base * 0.45 + ridges * 0.22;
  } else if (uPlanetType < 2.5) {
    // Moon: maria + highlands
    float maria = fbm(d * 1.6, 4);
    float rough = ridgedFbm(d * 6.0, 3);
    return maria * 0.3 + rough * 0.14;
  } else {
    // Lava exoplanet: basaltic plates + fissures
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

  float baseElev = sampleBaseElevation(dir);
  float landElev = baseElev;
  if (uHasOcean > 0.5 && baseElev < uOceanLevel) {
    // Ocean surface stays at sea level unless displaced by crater excavation or tsunami wave
    landElev = uOceanLevel;
  }

  // Planetary shatter tectonic fissure uplift
  float shatterCrack = 0.0;
  if (uShatterFactor > 0.001) {
    float crackNoise = 1.0 - abs(snoise(dir * 4.2 + vec3(2.1, -1.4, 0.7)));
    float fissure = pow(clamp(crackNoise, 0.0, 1.0), 6.0);
    shatterCrack = uShatterFactor * (fissure * -0.055 + snoise(dir * 2.0) * 0.025);
  }

  float waveDisp = wave.r * (uHasOcean > 0.5 && baseElev < uOceanLevel ? 0.028 : 0.012);
  float totalDisp = landElev * 0.022 + crust.r + waveDisp + shatterCrack;

  // Clamp min radius so extreme stacked craters don't invert inside-out
  totalDisp = max(totalDisp, -0.14);

  vec3 displacedPos = dir * (1.0 + totalDisp);

  vObjPos = dir;
  vObjNormal = dir;
  vBaseElev = baseElev;
  vCrustDisp = crust.r;
  vWaveH = wave.r;

  vec4 worldPos = modelMatrix * vec4(displacedPos, 1.0);
  vWorldPos = worldPos.xyz;

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const PLANET_FRAGMENT_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform sampler2D uCrustSim;
uniform sampler2D uWaveSim;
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

varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vObjNormal;
varying float vBaseElev;
varying float vCrustDisp;
varying float vWaveH;

// Procedural terrain elevation for high-frequency detail
float terrainDetail(vec3 d, out float mountainOut, out float moistureOut) {
  vec3 warp = vec3(
    fbm(d * 2.1 + vec3(1.7, 9.2, 3.4), 3),
    fbm(d * 2.1 + vec3(8.3, 2.8, 5.1), 3),
    fbm(d * 2.1 + vec3(4.1, 6.5, 1.2), 3)
  );
  vec3 p = d * 1.85 + warp * 0.28;
  float cont = fbm(p, 6);
  float ridges = ridgedFbm(d * 5.2 + warp * 0.5, 5);
  float micro = fbm(d * 22.0, 3) * 0.04;
  mountainOut = ridges;
  moistureOut = fbm(d * 3.1 + vec3(11.2, 4.4, 7.9), 4) * 0.5 + 0.5;
  return cont + ridges * 0.28 * smoothstep(uOceanLevel, uOceanLevel + 0.25, cont) + micro;
}

// Compute height scalar at any sphere direction for razor-sharp perturbed crater & terrain normals
float evalSurfaceHeight(vec3 d, float baseC, float ridges, bool isOceanPixel) {
  vec2 uv = dirToEquirectUV(d);
  float crustR = textureLod(uCrustSim, uv, 0.0).r;
  float waveR = textureLod(uWaveSim, uv, 0.0).r;
  float h = isOceanPixel ? uOceanLevel * 0.022 : (baseC * 0.022 + ridges * 0.008);
  h += crustR;
  h += waveR * (isOceanPixel ? 0.028 : 0.012);
  if (uShatterFactor > 0.001) {
    float crackNoise = 1.0 - abs(snoise(d * 4.2 + vec3(2.1, -1.4, 0.7)));
    h -= uShatterFactor * pow(clamp(crackNoise, 0.0, 1.0), 6.0) * 0.055;
  }
  return h;
}

// Procedural cloud shadow density at surface point (matches cloudShader)
float sampleCloudShadow(vec3 d) {
  if (uHasClouds < 0.5) return 0.0;
  float cAng = uCloudOffset;
  mat2 rot = mat2(cos(cAng), -sin(cAng), sin(cAng), cos(cAng));
  vec3 cd = d;
  cd.xz = rot * cd.xz;
  vec2 simUV = dirToEquirectUV(d);
  float cleared = textureLod(uWaveSim, simUV, 0.0).b;

  vec3 swirl = vec3(
    fbm(cd * 2.4 + vec3(0.0, uTime * 0.003, 0.0), 3),
    fbm(cd * 2.4 + vec3(5.2, 1.3, 2.8), 3),
    fbm(cd * 2.4 + vec3(2.1, 7.4, 6.1), 3)
  );
  float clouds = fbm(cd * 3.1 + swirl * 0.85, 5);
  float bands = smoothstep(-0.08, 0.45, clouds + 0.08 * sin(cd.y * 8.0));
  return bands * clamp(1.0 - cleared * 1.15, 0.0, 1.0);
}

void main() {
  vec3 dir = normalize(vObjPos);
  vec2 simUV = dirToEquirectUV(dir);

  vec4 crust = textureLod(uCrustSim, simUV, 0.0);
  vec4 wave = textureLod(uWaveSim, simUV, 0.0);

  float crustDisp = crust.r;
  float thermalExcessK = crust.g;
  float damageMask = clamp(crust.b, 0.0, 1.0);
  float waveH = wave.r;
  float ashMask = clamp(wave.a + uGlobalAsh * 0.55, 0.0, 1.0);

  float mountainVal = 0.0;
  float moisture = 0.5;
  float elev = terrainDetail(dir, mountainVal, moisture);
  float lat = abs(dir.y); // 0 equator, 1 pole

  // Determine ocean pixel (can be excavated into exposed dry crater floor!)
  bool baseIsOcean = (uHasOcean > 0.5) && (elev < uOceanLevel);
  // If crater deeply excavated or melted/vaporized locally, expose molten crust floor
  float boilFactor = smoothstep(373.0, 1100.0, uAmbientTempK + thermalExcessK);
  bool isWaterSurface = baseIsOcean && (crustDisp > -0.008) && (boilFactor < 0.75);

  // Tangent frame on sphere for normal perturbation
  vec3 upRef = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, dir));
  vec3 B = cross(dir, T);

  float eps = 0.0022;
  vec3 dT = normalize(dir + eps * T);
  vec3 dB = normalize(dir + eps * B);

  float mT, moT, mB, moB;
  float eT = terrainDetail(dT, mT, moT);
  float eB = terrainDetail(dB, mB, moB);

  float hC = evalSurfaceHeight(dir, elev, mountainVal, isWaterSurface);
  float hT = evalSurfaceHeight(dT, eT, mT, isWaterSurface);
  float hB = evalSurfaceHeight(dB, eB, mB, isWaterSurface);

  // Ocean capillary wave ripples + tsunami wavefront ripples
  if (isWaterSurface) {
    float ripple = fbm(dir * 55.0 + vec3(uTime * 0.15, 0.0, -uTime * 0.12), 2) * 0.00018;
    float rT = fbm(dT * 55.0 + vec3(uTime * 0.15, 0.0, -uTime * 0.12), 2) * 0.00018;
    float rB = fbm(dB * 55.0 + vec3(uTime * 0.15, 0.0, -uTime * 0.12), 2) * 0.00018;
    hC += ripple;
    hT += rT;
    hB += rB;
  }

  float dhT = (hT - hC) / eps;
  float dhB = (hB - hC) / eps;
  vec3 perturbedObjNormal = normalize(dir - dhT * T - dhB * B);
  mat3 normalMat = mat3(uModelMatrix);
  vec3 N = normalize(normalMat * perturbedObjNormal);

  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float sunDot = dot(N, L);
  float sphereSunDot = dot(normalize(normalMat * dir), L);

  // Self-shadowing inside carved craters (4-tap horizon raymarch in object tangent space)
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
        float sH = (isWaterSurface ? uOceanLevel * 0.022 : (elev * 0.022)) + sCrust;
        float occSlope = (sH - hC) / dist;
        maxHorizon = max(maxHorizon, occSlope);
      }
      craterShadow = smoothstep(sunSlope + 0.06, sunSlope - 0.14, maxHorizon);
    }
  }

  // ==================== BIOME ALBEDO & ROUGHNESS ====================
  vec3 albedo = vec3(0.5);
  float roughness = 0.85;
  float specStrength = 0.05;
  vec3 extraEmissive = vec3(0.0);

  if (uPlanetType < 0.5) {
    // EARTH
    if (isWaterSurface) {
      float depth = clamp((uOceanLevel - elev) * 4.2, 0.0, 1.0);
      vec3 shallowCol = vec3(0.04, 0.34, 0.42);
      vec3 deepCol = vec3(0.012, 0.055, 0.145);
      albedo = mix(shallowCol, deepCol, pow(depth, 0.65));
      roughness = 0.11;
      specStrength = 0.85;

      // Tsunami / shockwave foam crest
      float waveFoam = smoothstep(0.03, 0.25, abs(waveH));
      albedo = mix(albedo, vec3(0.75, 0.86, 0.92), waveFoam * 0.55);

      // Boiling steam ring at superheated water margins
      if (boilFactor > 0.02) {
        float steamNoise = fbm(dir * 28.0 - vec3(0.0, uTime * 0.4, 0.0), 3) * 0.5 + 0.5;
        float steam = smoothstep(0.05, 0.65, boilFactor) * (0.55 + 0.45 * steamNoise);
        albedo = mix(albedo, vec3(0.88, 0.94, 1.0), steam * 0.85);
        roughness = mix(roughness, 0.9, steam);
        extraEmissive += vec3(0.18, 0.38, 0.55) * boilFactor * steam * 0.6;
      }
    } else {
      // Continental land biomes
      float alt = clamp((elev - uOceanLevel) * 2.5, 0.0, 1.0);
      vec3 beach = vec3(0.68, 0.62, 0.47);
      vec3 forest = vec3(0.07, 0.22, 0.075);
      vec3 savanna = vec3(0.24, 0.30, 0.12);
      vec3 desert = vec3(0.58, 0.45, 0.29);
      vec3 rock = vec3(0.32, 0.29, 0.27);
      vec3 snow = vec3(0.92, 0.95, 0.98);

      // Subtropical desert belt (lat ~0.22 to 0.52) modified by moisture
      float desertBelt = exp(-pow((lat - 0.34) / 0.17, 2.0)) * (1.0 - moisture * 0.85);
      vec3 veg = mix(savanna, forest, smoothstep(0.38, 0.72, moisture));
      albedo = mix(veg, desert, clamp(desertBelt * 1.15, 0.0, 1.0));

      // Coastal transition
      albedo = mix(beach, albedo, smoothstep(0.0, 0.055, alt));

      // Mountain rock & alpine snow
      float rockMask = smoothstep(0.32, 0.68, alt + mountainVal * 0.35);
      albedo = mix(albedo, rock, rockMask);
      float alpineSnow = smoothstep(0.68, 0.88, alt + mountainVal * 0.3 + lat * 0.35);
      albedo = mix(albedo, snow, alpineSnow);

      // Polar ice caps (melt if heated!)
      if (uHasIceCaps > 0.5) {
        float iceMelt = smoothstep(280.0, 420.0, uAmbientTempK + thermalExcessK);
        float polarMask = smoothstep(0.74, 0.87, lat + fbm(dir * 8.0, 3) * 0.07) * (1.0 - iceMelt);
        albedo = mix(albedo, snow, polarMask);
        roughness = mix(roughness, 0.45, polarMask);
      }

      // Exposed crater bedrock / ejecta blanket
      float craterExposure = smoothstep(0.002, 0.025, abs(crustDisp));
      vec3 basalt = vec3(0.11, 0.10, 0.095);
      albedo = mix(albedo, basalt, clamp(craterExposure * 0.85 + damageMask * 0.65, 0.0, 0.92));
    }

    // Polar sea ice over high-latitude ocean
    if (isWaterSurface && uHasIceCaps > 0.5) {
      float iceMelt = smoothstep(280.0, 400.0, uAmbientTempK + thermalExcessK);
      float seaIce = smoothstep(0.80, 0.91, lat + fbm(dir * 10.0, 3) * 0.06) * (1.0 - iceMelt);
      albedo = mix(albedo, vec3(0.88, 0.93, 0.98), seaIce);
      roughness = mix(roughness, 0.55, seaIce);
      specStrength = mix(specStrength, 0.25, seaIce);
    }
  } else if (uPlanetType < 1.5) {
    // MARS
    float iron = fbm(dir * 7.5, 4) * 0.5 + 0.5;
    vec3 rust = vec3(0.62, 0.26, 0.14);
    vec3 darkBasalt = vec3(0.28, 0.16, 0.12);
    vec3 dust = vec3(0.76, 0.44, 0.24);
    albedo = mix(darkBasalt, rust, smoothstep(-0.2, 0.35, elev));
    albedo = mix(albedo, dust, iron * 0.45);
    if (uHasIceCaps > 0.5) {
      float iceMelt = smoothstep(260.0, 380.0, uAmbientTempK + thermalExcessK);
      float polar = smoothstep(0.82, 0.91, lat + fbm(dir * 9.0, 2) * 0.04) * (1.0 - iceMelt);
      albedo = mix(albedo, vec3(0.92, 0.90, 0.88), polar);
    }
    roughness = 0.92;
  } else if (uPlanetType < 2.5) {
    // MOON
    float rego = fbm(dir * 14.0, 4) * 0.5 + 0.5;
    vec3 maria = vec3(0.18, 0.19, 0.21);
    vec3 highlands = vec3(0.46, 0.46, 0.45);
    albedo = mix(maria, highlands, smoothstep(-0.1, 0.2, elev));
    albedo *= 0.78 + 0.44 * rego;
    // Ancient micro-craters
    float microCraters = pow(max(0.0, snoise(dir * 28.0)), 4.0);
    albedo = mix(albedo, vec3(0.55), microCraters * 0.25);
    roughness = 0.95;
  } else {
    // LAVA EXOPLANET
    float plateNoise = ridgedFbm(dir * 4.5 + vec3(uTime * 0.004), 4);
    float fissure = pow(clamp(plateNoise, 0.0, 1.0), 4.5);
    vec3 crustDark = vec3(0.07, 0.06, 0.065);
    albedo = mix(crustDark, vec3(0.18, 0.08, 0.05), fissure);
    extraEmissive += blackbodyColor(900.0 + fissure * 2400.0) * fissure * 1.4;
    roughness = 0.8;
  }

  // Dark soot / ejecta ash blanket from global impact winter
  albedo = mix(albedo, vec3(0.06, 0.055, 0.05), ashMask * 0.65);

  // ==================== LIGHTING & PHYSICAL OCEAN SPECULAR ====================
  float diffuse = max(sunDot, 0.0) * craterShadow;

  // Cloud shadow projection onto planet surface
  float cloudOcc = sampleCloudShadow(dir);
  diffuse *= (1.0 - cloudOcc * 0.55);

  // Soft atmospheric terminator twilight wrap
  float terminatorWrap = smoothstep(-0.22, 0.25, sphereSunDot) * 0.045;
  vec3 twilightTint = vec3(0.45, 0.22, 0.12) * terminatorWrap * (uPlanetType < 1.5 ? 1.0 : 0.15);

  // Specular + Fresnel for oceans
  vec3 specularCol = vec3(0.0);
  if (isWaterSurface && diffuse > 0.001) {
    vec3 H = normalize(L + V);
    float NdotH = max(dot(N, H), 0.0);
    float NdotV = max(dot(N, V), 0.001);
    float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);
    float specPower = mix(320.0, 24.0, roughness);
    float spec = pow(NdotH, specPower) * specStrength;
    specularCol = vec3(1.0, 0.97, 0.90) * spec * (0.35 + 0.65 * fresnel) * craterShadow * (1.0 - cloudOcc * 0.7) * 2.1;
    // Grazing sky reflection tint
    albedo += vec3(0.08, 0.18, 0.34) * fresnel * max(sphereSunDot + 0.2, 0.0) * 0.55;
  }

  vec3 ambient = albedo * vec3(0.022, 0.028, 0.042);
  vec3 litColor = ambient + albedo * (diffuse * 1.48 + twilightTint) + specularCol;

  // ==================== NIGHT-SIDE CIVILIZATION LIGHTS (WITH PERMANENT BLACKOUT) ====================
  if (uHasCityLights > 0.5 && !baseIsOcean) {
    float nightMask = smoothstep(0.08, -0.18, sphereSunDot);
    if (nightMask > 0.001) {
      // Coastal preference: just above ocean level, away from extreme poles
      float coastal = exp(-pow((elev - (uOceanLevel + 0.04)) / 0.08, 2.0));
      float latBand = 1.0 - smoothstep(0.55, 0.84, lat);
      float cluster = snoise(dir * 16.0);
      float metro = smoothstep(0.22, 0.68, cluster);
      float streetGrid = smoothstep(0.35, 0.88, snoise(dir * 85.0)) * 0.65 + smoothstep(0.52, 0.92, snoise(dir * 190.0));
      float cityDensity = coastal * latBand * metro * streetGrid;

      // Permanent blackout from thermal blast or seismic shockwave (damageMask)
      float gridAlive = 1.0 - smoothstep(0.18, 0.45, damageMask);
      // Brief electric arc surge right as shockwave triggers blackout!
      float surgeFlash = smoothstep(0.08, 0.22, damageMask) * (1.0 - smoothstep(0.22, 0.48, damageMask));

      vec3 cityGlow = mix(vec3(1.0, 0.68, 0.28), vec3(0.95, 0.88, 0.72), snoise(dir * 120.0) * 0.5 + 0.5);
      litColor += cityGlow * cityDensity * nightMask * gridAlive * 1.45;
      litColor += vec3(0.45, 0.82, 1.0) * cityDensity * nightMask * surgeFlash * 2.8;
    }
  }

  // ==================== BLACKBODY THERMAL & MAGMA CRUST FIELD ====================
  float totalTempK = uAmbientTempK + thermalExcessK;
  if (totalTempK > 750.0) {
    // Cooled basalt crust cracks over molten magma pool
    float crackPattern = ridgedFbm(dir * 26.0 + vec3(uTime * 0.015), 3);
    float moltenCrack = smoothstep(0.35, 0.88, crackPattern);
    float effectiveTemp = mix(totalTempK * 0.62, totalTempK * 1.18, moltenCrack);
    vec3 thermalGlow = blackbodyColor(effectiveTemp);
    // Darken underlying albedo where crust has melted/charred
    float charMask = smoothstep(750.0, 1400.0, totalTempK);
    litColor = mix(litColor, litColor * 0.2, charMask);
    litColor += thermalGlow;
  }

  // ==================== PLANETARY SHATTER MANTLE FISSURES ====================
  if (uShatterFactor > 0.001) {
    float crackNoise = 1.0 - abs(snoise(dir * 4.2 + vec3(2.1, -1.4, 0.7)));
    float fissureGlow = pow(clamp(crackNoise, 0.0, 1.0), 7.5) * uShatterFactor;
    float secondaryCrack = pow(clamp(1.0 - abs(snoise(dir * 11.5)), 0.0, 1.0), 9.0) * uShatterFactor;
    litColor += blackbodyColor(2400.0 + 2600.0 * fissureGlow) * (fissureGlow * 3.5 + secondaryCrack * 1.8);
  }

  // ==================== SEISMIC WAVE & ANTIPODAL STRESS GLOW ====================
  float waveStress = smoothstep(0.18, 0.65, abs(waveH));
  if (waveStress > 0.01 && !isWaterSurface) {
    litColor += vec3(1.0, 0.38, 0.08) * waveStress * 0.35;
  }

  litColor += extraEmissive;

  gl_FragColor = vec4(litColor, 1.0);
}
`;
