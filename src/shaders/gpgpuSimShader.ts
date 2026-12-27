import { NOISE_GLSL } from './noise.glsl';

export const GPGPU_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

// Pass 1: Crust Displacement (R), Thermal Kelvin (G), Permanent Damage/Blackout (B), Melt Viscosity (A)
export const CRUST_SIM_FRAGMENT_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform sampler2D uPrevCrust;
uniform sampler2D uPrevWave;
uniform float uDt;
uniform float uAmbientTempK;
uniform float uClear;

// Active impulse injection uniforms (up to 4 concurrent impacts/rebounds)
uniform vec3 uImpulseDir;
uniform float uImpulseActive;
uniform float uImpulsePhase;      // 0 = excavation, 1 = central peak rebound, 2 = airburst
uniform float uCraterRadiusRad;   // angular radius in radians
uniform float uCraterDepth;       // displacement amplitude
uniform float uImpulseTempK;      // peak thermal Kelvin
uniform float uObliqueAzimuth;    // radians in tangent plane
uniform float uObliqueFactor;     // 0 = vertical, 1 = grazing
uniform vec3 uAntipodeDir;
uniform float uAntipodeStrength;

varying vec2 vUv;

void main() {
  if (uClear > 0.5) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    return;
  }

  vec4 prev = texture2D(uPrevCrust, vUv);
  vec4 wave = texture2D(uPrevWave, vUv);

  float disp = prev.r;
  float tempK = prev.g;
  float damage = prev.b;
  float melt = prev.a;

  vec3 dir = equirectUVToDir(vUv);

  // Radiative Stefan-Boltzmann + conductive cooling
  if (tempK > 0.01) {
    float totalT = uAmbientTempK + tempK;
    // Scaled radiative cooling so molten craters glow vividly for ~20-60s and cool into basalt
    float coolRate = 0.032 * pow(totalT / 1500.0, 2.6) + 0.014;
    tempK = max(0.0, tempK - tempK * min(coolRate * uDt, 0.85));
  }

  // Melt state decays slowly as lava solidifies
  melt = max(0.0, melt - 0.025 * uDt);

  // Inject impact cratering / rebound / airburst thermal pulse
  if (uImpulseActive > 0.5) {
    float cosAng = clamp(dot(dir, normalize(uImpulseDir)), -1.0, 1.0);
    float ang = acos(cosAng);
    float rNorm = ang / max(uCraterRadiusRad, 0.002);

    // Compute oblique downrange directional stretch
    vec3 imp = normalize(uImpulseDir);
    vec3 ref = abs(imp.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 t1 = normalize(cross(ref, imp));
    vec3 t2 = cross(imp, t1);
    vec3 downrange = cos(uObliqueAzimuth) * t1 + sin(uObliqueAzimuth) * t2;
    float alongDownrange = dot(dir - imp * cosAng, downrange) / max(uCraterRadiusRad, 0.002);

    if (uImpulsePhase < 0.5) {
      // Phase 0: Transient bowl excavation + raised ejecta rim
      if (rNorm < 1.8) {
        // Bowl profile (parabolic excavation inside r < 1.0)
        float bowl = -max(0.0, 1.0 - rNorm * rNorm) * uCraterDepth;
        // Raised rim peaking around r = 1.08 (higher downrange for oblique)
        float rimProfile = exp(-pow((rNorm - 1.06) / 0.22, 2.0)) * uCraterDepth * 0.34;
        rimProfile *= (1.0 + uObliqueFactor * 0.45 * clamp(alongDownrange, -0.5, 1.0));
        // Subtle ragged rim noise
        float rimNoise = 0.86 + 0.28 * (snoise(dir * 28.0) * 0.5 + 0.5);

        float deltaDisp = (bowl + rimProfile * rimNoise) * min(uDt * 6.0, 1.0);
        disp = clamp(disp + deltaDisp, -0.14, 0.08);

        // Thermal melt pool inside crater
        float heatMask = exp(-pow(rNorm / 0.78, 2.4));
        tempK = max(tempK, uImpulseTempK * heatMask);
        melt = max(melt, heatMask);
        damage = max(damage, smoothstep(1.65, 0.6, rNorm));
      }
    } else if (uImpulsePhase < 1.5) {
      // Phase 1: Complex crater elastic rebound -> Central Peak uplift!
      if (rNorm < 0.9) {
        float peak = exp(-pow(rNorm / 0.24, 2.0)) * uCraterDepth * 0.62;
        disp = clamp(disp + peak * min(uDt * 4.2, 1.0), -0.14, 0.08);
        tempK = max(tempK, uImpulseTempK * 0.55 * exp(-pow(rNorm / 0.35, 2.0)));
      }
    } else {
      // Phase 2: Airburst thermal scorch & shock overpressure (no deep crater)
      if (rNorm < 2.2) {
        float scorch = exp(-pow(rNorm / 0.95, 2.0));
        tempK = max(tempK, uImpulseTempK * 0.28 * scorch);
        damage = max(damage, smoothstep(1.8, 0.4, rNorm));
      }
    }
  }

  // Seismic wave & thermal blast permanently short-circuit city grids & fracture crust
  float waveAmp = abs(wave.r);
  if (waveAmp > 0.032 || tempK > 180.0) {
    damage = max(damage, smoothstep(0.028, 0.12, waveAmp));
    if (tempK > 180.0) {
      damage = max(damage, smoothstep(150.0, 480.0, tempK));
    }
  }

  // Antipodal seismic convergence crustal fracturing & magma upwelling!
  if (uAntipodeStrength > 0.05) {
    float antiCos = clamp(dot(dir, normalize(uAntipodeDir)), -1.0, 1.0);
    float antiAng = acos(antiCos);
    if (antiAng < 0.22 && waveAmp > 0.045) {
      float fracNoise = pow(clamp(1.0 - abs(snoise(dir * 22.0)), 0.0, 1.0), 4.0);
      float focus = exp(-pow(antiAng / 0.11, 2.0)) * smoothstep(0.045, 0.22, waveAmp) * uAntipodeStrength;
      disp = clamp(disp + (fracNoise - 0.35) * focus * 0.008 * uDt * 8.0, -0.14, 0.08);
      tempK = max(tempK, focus * fracNoise * 2800.0);
      damage = max(damage, focus);
    }
  }

  // Guard against NaN/Inf
  if (disp != disp) disp = 0.0;
  if (tempK != tempK) tempK = 0.0;
  if (damage != damage) damage = 0.0;
  if (melt != melt) melt = 0.0;

  gl_FragColor = vec4(disp, clamp(tempK, 0.0, 20000.0), clamp(damage, 0.0, 1.0), clamp(melt, 0.0, 1.0));
}
`;

// Pass 2: 2D Spherical Wave PDE (R=h, G=dh/dt), Cloud Clearing (B), Stratospheric Ash Plume (A)
export const WAVE_SIM_FRAGMENT_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform sampler2D uPrevWave;
uniform sampler2D uPrevCrust;
uniform sampler2D uOceanMaskTex;
uniform float uUseOceanMaskTex;
uniform float uDt;
uniform float uClear;
uniform float uHasOcean;
uniform float uOceanLevel;

uniform vec3 uImpulseDir;
uniform float uImpulseActive;
uniform float uImpulsePhase;
uniform float uCraterRadiusRad;
uniform float uWaveStrength;
uniform float uAshStrength;

varying vec2 vUv;

void main() {
  if (uClear > 0.5) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    return;
  }

  vec4 curr = texture2D(uPrevWave, vUv);
  float h = curr.r;
  float v = curr.g;
  float cleared = curr.b;
  float ash = curr.a;

  vec3 dir = equirectUVToDir(vUv);

  // Orthonormal tangent frame on unit sphere (singularity-free across poles!)
  vec3 upRef = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, dir));
  vec3 B = cross(dir, T);

  float dAlpha = 0.0115;
  float h1 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + dAlpha * T))).r;
  float h2 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - dAlpha * T))).r;
  float h3 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + dAlpha * B))).r;
  float h4 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - dAlpha * B))).r;

  // Geodesic spherical Laplacian
  float laplacian = (h1 + h2 + h3 + h4 - 4.0 * h) / (dAlpha * dAlpha);

  // Wave speed varies between continental crust & deep ocean so waves refract & reflect off real coastlines!
  bool isOcean = false;
  if (uHasOcean > 0.5) {
    if (uUseOceanMaskTex > 0.5) {
      isOcean = texture2D(uOceanMaskTex, vUv).r < 0.45;
    } else {
      isOcean = fbm(dir * 1.85, 3) < uOceanLevel;
    }
  }
  float c = isOcean ? 0.38 : 0.14;

  float dt = min(uDt, 0.018);
  // Second-order spherical wave integration with gentle physical attenuation
  float accel = (c * c) * laplacian - 0.16 * v - 0.04 * h;
  v = clamp(v + accel * dt, -14.0, 14.0);
  h = clamp(h + v * dt, -2.5, 2.5);

  // Advect/diffuse cloud clearing & stratospheric ash outward using neighbor max + diffusion
  float cl1 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + 0.018 * T))).b;
  float cl2 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - 0.018 * T))).b;
  float cl3 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + 0.018 * B))).b;
  float cl4 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - 0.018 * B))).b;
  float clAvg = 0.25 * (cl1 + cl2 + cl3 + cl4);
  cleared = mix(cleared, max(cleared, clAvg), min(dt * 3.5, 0.7));
  // Cloud clearing expands at blast wave edge and very slowly recovers
  if (abs(h) > 0.06) {
    cleared = max(cleared, smoothstep(0.05, 0.28, abs(h)));
  }
  cleared = max(0.0, cleared - 0.012 * dt);

  float a1 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + 0.025 * T))).a;
  float a2 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - 0.025 * T))).a;
  float a3 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir + 0.025 * B))).a;
  float a4 = texture2D(uPrevWave, dirToEquirectUV(normalize(dir - 0.025 * B))).a;
  float aAvg = 0.25 * (a1 + a2 + a3 + a4);
  ash = mix(ash, aAvg, min(dt * 1.4, 0.5));
  ash = max(0.0, ash - 0.0018 * dt);

  // Inject initial spherical shockwave + cloud blast + ash plume
  if (uImpulseActive > 0.5 && (uImpulsePhase < 0.5 || uImpulsePhase > 1.5)) {
    float cosAng = clamp(dot(dir, normalize(uImpulseDir)), -1.0, 1.0);
    float ang = acos(cosAng);
    float rNorm = ang / max(uCraterRadiusRad * 1.45, 0.012);

    if (rNorm < 2.2) {
      float ring = exp(-pow((rNorm - 0.85) / 0.35, 2.0));
      float core = exp(-pow(rNorm / 0.55, 2.0));
      v += (ring * 3.8 - core * 1.6) * uWaveStrength * min(dt * 16.0, 1.0);
      cleared = max(cleared, exp(-pow(rNorm / 1.15, 2.0)));
      ash = max(ash, exp(-pow(rNorm / 1.35, 2.0)) * uAshStrength);
    }
  }

  if (h != h) h = 0.0;
  if (v != v) v = 0.0;
  if (cleared != cleared) cleared = 0.0;
  if (ash != ash) ash = 0.0;

  gl_FragColor = vec4(h, v, clamp(cleared, 0.0, 1.0), clamp(ash, 0.0, 1.0));
}
`;
