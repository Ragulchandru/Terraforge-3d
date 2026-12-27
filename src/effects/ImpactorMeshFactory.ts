import * as THREE from 'three';
import { NOISE_GLSL } from '../shaders/noise.glsl';
import { ImpactorClass, KineticSubType } from '../types/v2Contracts';

// ============================================================================
// CUSTOM GLSL SHADERS (all using shared NOISE_GLSL, zero UV pole pinching)
// ============================================================================

const VOLCANIC_ASTEROID_VERT = /* glsl */ `
${NOISE_GLSL}

uniform float uSeed;
varying vec3 vLocalDir;
varying vec3 vObjNormal;
varying vec3 vWorldPos;
varying float vDisp;

float evalAsteroidRadius(vec3 d) {
  float lump = fbm(d * 1.65 + vec3(uSeed), 4) * 0.25;
  float crag = ridgedFbm(d * 3.8 + vec3(uSeed * 1.7), 4) * 0.17;
  float crater = -pow(max(0.0, snoise(d * 5.2 + vec3(uSeed * 2.3))), 3.0) * 0.19;
  return 1.0 + lump + crag + crater;
}

void main() {
  vec3 d = normalize(position);
  float r = evalAsteroidRadius(d);
  // Slight organic potato asymmetry; +Y is leading nose
  vec3 asym = vec3(0.96, 1.18, 0.92);
  vec3 displaced = d * r * asym;

  vLocalDir = d;
  vDisp = r - 1.0;
  vObjNormal = normalize(mat3(modelMatrix) * (d / asym));
  vec4 wp = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const VOLCANIC_ASTEROID_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform vec3 uSunDir;
uniform float uTempK;
uniform float uPlasmaIntensity;
uniform float uTime;
uniform float uSeed;

varying vec3 vLocalDir;
varying vec3 vObjNormal;
varying vec3 vWorldPos;
varying float vDisp;

float evalRockDetail(vec3 d) {
  float crag = ridgedFbm(d * 4.5 + vec3(uSeed * 1.7), 4) * 0.16;
  float micro = fbm(d * 15.0 + vec3(uSeed), 3) * 0.045;
  return crag + micro;
}

void main() {
  vec3 d = normalize(vLocalDir);
  vec3 upRef = abs(d.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, d));
  vec3 B = cross(d, T);

  float eps = 0.015;
  float h0 = evalRockDetail(d);
  float hT = evalRockDetail(normalize(d + eps * T));
  float hB = evalRockDetail(normalize(d + eps * B));

  vec3 localPerturbed = normalize(d - ((hT - h0) / eps) * T - ((hB - h0) / eps) * B);
  vec3 N = normalize(mix(normalize(vObjNormal), localPerturbed, 0.68));
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);

  float diff = max(dot(N, L), 0.0);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 28.0) * 0.18;

  // Basalt & iron-silicate crust with ridge AO
  float grain = fbm(d * 13.0 + vec3(uSeed), 4) * 0.5 + 0.5;
  float ridgeAO = clamp(0.45 + vDisp * 1.9, 0.22, 1.2);
  vec3 basalt = mix(vec3(0.14, 0.11, 0.10), vec3(0.36, 0.29, 0.25), grain) * ridgeAO;
  vec3 col = basalt * (0.06 + 1.25 * diff) + vec3(spec) * diff;

  // Deep volcanic lava fissures pulsing beneath crust
  float fissureField = ridgedFbm(d * 5.2 + vec3(uSeed * 0.8), 4);
  float lavaMask = smoothstep(0.56, 0.84, fissureField);
  float pulse = 0.85 + 0.15 * sin(uTime * 3.2 + fissureField * 12.0);
  float lavaTemp = mix(1150.0, 2600.0, lavaMask) * pulse;
  col += blackbodyColor(lavaTemp) * lavaMask * (0.45 + 0.75 * uPlasmaIntensity);

  // Leading-edge (+Y) ablative molten glow
  float leading = smoothstep(-0.25, 0.88, d.y);
  float localTemp = uTempK * mix(0.22, 1.22, leading) * (0.7 + 0.45 * fissureField);
  if (localTemp > 780.0) {
    col += blackbodyColor(localTemp) * (0.7 + 0.65 * uPlasmaIntensity);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

const BOW_SHOCK_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vLocalPos;
varying vec3 vViewDir;

void main() {
  vLocalPos = position;
  vNormal = normalize(normalMatrix * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const BOW_SHOCK_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform float uIntensity;
uniform float uTempK;
uniform float uMachTightness;

varying vec3 vNormal;
varying vec3 vLocalPos;
varying vec3 vViewDir;

void main() {
  if (uIntensity <= 0.01) discard;

  // Cylinder spans y = +0.55 (nose) to y = -2.65 (wake)
  float axial = clamp((0.55 - vLocalPos.y) / 3.2, 0.0, 1.0);
  float noseMask = smoothstep(1.0, 0.02, axial);

  vec3 flowCoord = vec3(vLocalPos.x * 5.2, vLocalPos.y * 2.4 - uTime * 16.0, vLocalPos.z * 5.2);
  float turb = fbm(flowCoord, 4) * 0.5 + 0.5;
  float streak = smoothstep(0.22, 0.92, turb);

  float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), uMachTightness);
  float shockShell = mix(0.42, 1.45, fresnel);

  vec3 stagnationCol = vec3(0.75, 0.93, 1.0) * 3.8;
  vec3 midPlasma = blackbodyColor(max(uTempK, 4200.0));
  vec3 tailCol = vec3(1.0, 0.24, 0.04) * 1.45;

  vec3 col = mix(stagnationCol, midPlasma, smoothstep(0.0, 0.25, axial));
  col = mix(col, tailCol, smoothstep(0.25, 0.88, axial));

  float alpha = noseMask * shockShell * (0.35 + 0.65 * streak) * uIntensity;
  alpha *= smoothstep(0.0, 0.05, axial);

  gl_FragColor = vec4(col * alpha * 1.7, clamp(alpha, 0.0, 0.95));
}
`;

const EMBER_WAKE_VERT = /* glsl */ `
${NOISE_GLSL}

attribute vec3 aSeed;
attribute float aPhase;

uniform float uTime;
uniform float uIntensity;
uniform float uPixelRatio;

varying float vLife;
varying float vSeed;

void main() {
  float life = fract(aPhase + uTime * (0.95 + aSeed.x * 0.55));
  vLife = life;
  vSeed = aSeed.y;

  // Drift backward along -Y with turbulent radial dispersion
  float angle = aSeed.z * TWO_PI + uTime * (1.2 + aSeed.x);
  float radial = (0.35 + life * 1.85) * (0.55 + 0.6 * aSeed.y);
  vec3 pos = vec3(
    cos(angle) * radial,
    0.25 - life * 5.2,
    sin(angle) * radial
  );
  pos.x += snoise(vec3(pos.y * 0.7, aSeed.x * 10.0, uTime * 2.0)) * 0.35 * life;
  pos.z += snoise(vec3(pos.y * 0.7, aSeed.y * 10.0, uTime * 2.0 + 4.1)) * 0.35 * life;

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPos;
  float activeScale = smoothstep(0.02, 0.35, uIntensity) * (1.0 - life * 0.65);
  gl_PointSize = clamp((16.0 + aSeed.x * 18.0) * activeScale * uPixelRatio / max(0.8, -mvPos.z * 0.35), 1.0, 26.0);
}
`;

const EMBER_WAKE_FRAG = /* glsl */ `
uniform float uIntensity;

varying float vLife;
varying float vSeed;

void main() {
  if (uIntensity <= 0.02) discard;

  vec2 c = gl_PointCoord - vec2(0.5);
  float d = dot(c, c) * 4.0;
  if (d > 1.0) discard;

  float soft = pow(1.0 - d, 1.8);
  vec3 hot = vec3(1.0, 0.92, 0.68) * 2.6;
  vec3 ember = vec3(1.0, 0.38, 0.08) * 1.8;
  vec3 smoke = vec3(0.32, 0.14, 0.08) * 0.7;

  vec3 col = mix(hot, ember, smoothstep(0.0, 0.4, vLife));
  col = mix(col, smoke, smoothstep(0.45, 0.95, vLife));

  float alpha = soft * (1.0 - smoothstep(0.6, 1.0, vLife)) * uIntensity * (0.65 + 0.35 * vSeed);
  gl_FragColor = vec4(col * alpha, alpha);
}
`;

const COMET_NUCLEUS_VERT = /* glsl */ `
${NOISE_GLSL}

varying vec3 vLocalDir;
varying vec3 vObjNormal;
varying vec3 vWorldPos;

void main() {
  vec3 d = normalize(position);
  // Bilobed icy comet nucleus silhouette
  float lobe = 0.16 * sin(d.y * 3.1 + 0.5);
  float crag = fbm(d * 2.8 + vec3(2.4), 4) * 0.22 + ridgedFbm(d * 5.2, 3) * 0.1;
  float r = 1.0 + lobe + crag;
  vec3 asym = vec3(0.86, 1.24, 0.82);
  vec3 pos = d * r * asym * 0.68;

  vLocalDir = d;
  vObjNormal = normalize(mat3(modelMatrix) * (d / asym));
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const COMET_NUCLEUS_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform vec3 uSunDir;
uniform float uTime;
uniform float uPlasmaIntensity;

varying vec3 vLocalDir;
varying vec3 vObjNormal;
varying vec3 vWorldPos;

void main() {
  vec3 d = normalize(vLocalDir);
  vec3 N = normalize(vObjNormal);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);

  float diff = max(dot(N, L), 0.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.5);

  float iceNoise = fbm(d * 6.5, 4) * 0.5 + 0.5;
  float vents = smoothstep(0.68, 0.9, ridgedFbm(d * 7.2 + vec3(uTime * 0.08), 3));

  vec3 darkCrust = vec3(0.18, 0.22, 0.28);
  vec3 brightIce = vec3(0.78, 0.94, 1.0);
  vec3 albedo = mix(darkCrust, brightIce, smoothstep(0.32, 0.72, iceNoise));

  vec3 col = albedo * (0.14 + 1.35 * diff);
  col += vec3(0.35, 0.85, 1.0) * fresnel * 0.85;
  // Active sublimation jets glowing cyan
  col += vec3(0.35, 0.92, 1.0) * vents * (1.2 + uPlasmaIntensity * 1.6);

  gl_FragColor = vec4(col, 1.0);
}
`;

const COMET_COMA_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vLocalPos;
varying vec3 vViewDir;

void main() {
  vLocalPos = position;
  vNormal = normalize(normalMatrix * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const COMET_COMA_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform float uPlasmaIntensity;

varying vec3 vNormal;
varying vec3 vLocalPos;
varying vec3 vViewDir;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vViewDir);
  float ndv = abs(dot(N, V));
  // Soft volumetric center-dense halo fading cleanly at sphere limb
  float radial = pow(ndv, 1.55);
  vec3 dir = normalize(vLocalPos);
  float wisps = fbm(dir * 3.8 - vec3(0.0, uTime * 2.2, 0.0), 4) * 0.5 + 0.5;

  vec3 cyanComa = vec3(0.24, 0.84, 1.0);
  vec3 coreGlow = vec3(0.85, 0.98, 1.0);
  vec3 col = mix(cyanComa, coreGlow, pow(ndv, 3.0)) * (0.85 + 0.65 * uPlasmaIntensity);

  float alpha = radial * (0.45 + 0.55 * wisps) * 0.72;
  gl_FragColor = vec4(col * alpha * 1.4, clamp(alpha, 0.0, 0.92));
}
`;

const COMET_TAIL_VERT = /* glsl */ `
varying vec3 vLocalPos;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  vLocalPos = position;
  vNormal = normalize(normalMatrix * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const COMET_TAIL_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform vec3 uColor;
uniform float uLength;
uniform float uTurbSpeed;
uniform float uOpacity;
uniform float uPlasmaIntensity;

varying vec3 vLocalPos;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  // Cone spans y = 0 down to -uLength
  float axial = clamp(-vLocalPos.y / max(0.01, uLength), 0.0, 1.0);
  float fade = smoothstep(1.0, 0.08, axial) * smoothstep(0.0, 0.08, axial);

  float edge = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.65);
  vec3 flow = vec3(vLocalPos.x * 3.5, vLocalPos.y * 0.9 - uTime * uTurbSpeed, vLocalPos.z * 3.5);
  float rays = fbm(flow, 4) * 0.5 + 0.5;
  float filaments = smoothstep(0.25, 0.9, rays);

  float boost = 1.0 + uPlasmaIntensity * 0.85;
  float alpha = fade * edge * (0.35 + 0.65 * filaments) * uOpacity;
  gl_FragColor = vec4(uColor * alpha * 1.5 * boost, clamp(alpha, 0.0, 0.9));
}
`;

const NEEDLE_BODY_VERT = /* glsl */ `
varying vec3 vLocalPos;
varying vec3 vObjNormal;
varying vec3 vWorldPos;

void main() {
  vLocalPos = position;
  vObjNormal = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const NEEDLE_BODY_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform vec3 uSunDir;
uniform float uTime;
uniform float uFlash;

varying vec3 vLocalPos;
varying vec3 vObjNormal;
varying vec3 vWorldPos;

void main() {
  vec3 N = normalize(vObjNormal);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 H = normalize(L + V);

  float diff = max(dot(N, L), 0.0);
  float spec = pow(max(dot(N, H), 0.0), 64.0) * 1.6;
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.2);

  // Relativistic Doppler blueshift along leading tip (+Y)
  float tip = smoothstep(-0.4, 1.35, vLocalPos.y);
  vec3 metal = vec3(0.45, 0.56, 0.72) * (0.25 + diff) + vec3(spec);
  vec3 cherenkovTip = vec3(0.45, 0.85, 1.0) * (1.8 + uFlash * 3.5);

  vec3 col = mix(metal, cherenkovTip, tip * 0.85) + vec3(0.35, 0.78, 1.0) * fresnel * 1.6;
  gl_FragColor = vec4(col, 1.0);
}
`;

const CHERENKOV_BEAM_VERT = /* glsl */ `
uniform float uFlash;
varying vec3 vLocalPos;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  // Expand into blinding thermonuclear shock column on impact flash
  vec3 pos = position;
  pos.xz *= (1.0 + uFlash * 2.8);
  vLocalPos = pos;
  vNormal = normalize(normalMatrix * normal);
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const CHERENKOV_BEAM_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform float uIntensity;
uniform float uFlash;
uniform float uIsCore;

varying vec3 vLocalPos;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float axial = clamp((5.5 - vLocalPos.y) / 11.0, 0.0, 1.0);
  float ends = smoothstep(0.0, 0.08, axial) * smoothstep(1.0, 0.08, axial);

  float viewEdge = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), uIsCore > 0.5 ? 0.5 : 1.1);
  float pulse = 0.78 + 0.22 * sin(vLocalPos.y * 16.0 - uTime * 42.0);
  float fusionTurb = fbm(vec3(vLocalPos.x * 4.0, vLocalPos.y * 1.8 - uTime * 28.0, vLocalPos.z * 4.0), 3) * 0.5 + 0.5;

  vec3 outerBlue = vec3(0.18, 0.58, 1.0) * 2.4;
  vec3 innerWhite = vec3(0.84, 0.96, 1.0) * 4.2;
  vec3 col = mix(outerBlue, innerWhite, uIsCore > 0.5 ? 0.9 : fusionTurb * 0.65);
  col *= (1.0 + uFlash * 2.8);

  float baseVis = max(0.32, uIntensity) + uFlash * 0.9;
  float alpha = ends * viewEdge * pulse * (0.45 + 0.55 * fusionTurb) * clamp(baseVis, 0.0, 1.0);

  gl_FragColor = vec4(col * alpha, clamp(alpha, 0.0, 0.96));
}
`;

const KINETIC_HULL_VERT = /* glsl */ `
uniform float uFluted;
varying vec3 vLocalPos;
varying vec3 vObjNormal;
varying vec3 vWorldPos;

void main() {
  vec3 pos = position;
  if (uFluted > 0.5) {
    float angle = atan(pos.z, pos.x);
    float flute = 1.0 - 0.1 * pow(max(0.0, cos(angle * 8.0)), 2.0);
    float mask = smoothstep(-1.3, -0.8, pos.y) * smoothstep(1.3, 0.8, pos.y);
    pos.xz *= mix(1.0, flute, mask);
  }
  vLocalPos = pos;
  vObjNormal = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const KINETIC_HULL_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform vec3 uSunDir;
uniform vec3 uBaseColor;
uniform vec3 uAccentColor;
uniform float uIsRocket;
uniform float uTempK;
uniform float uPlasmaIntensity;

varying vec3 vLocalPos;
varying vec3 vObjNormal;
varying vec3 vWorldPos;

void main() {
  vec3 N = normalize(vObjNormal);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 H = normalize(L + V);

  float diff = max(dot(N, L), 0.0);
  float spec = pow(max(dot(N, H), 0.0), 48.0) * 0.85;

  vec3 albedo = uBaseColor;
  if (uIsRocket > 0.5) {
    // Aerospace hull paneling & thermal tile striping
    float ringBand = step(0.42, vLocalPos.y) * step(vLocalPos.y, 0.56);
    float panel = smoothstep(0.45, 0.55, snoise(vec3(vLocalPos.x * 10.0, vLocalPos.y * 5.0, vLocalPos.z * 10.0)));
    albedo = mix(uBaseColor, uAccentColor, max(ringBand, panel * 0.25));
  } else {
    // Brushed tungsten metallic grain
    float grain = snoise(vec3(vLocalPos.x * 24.0, vLocalPos.y * 4.0, vLocalPos.z * 24.0)) * 0.08;
    albedo += vec3(grain);
  }

  vec3 col = albedo * (0.12 + 1.15 * diff) + vec3(spec) * (0.3 + 0.7 * diff);

  // Stagnation tip heating on nose (+Y)
  float tipHeat = smoothstep(0.85, 1.85, vLocalPos.y);
  float localTemp = uTempK * mix(0.1, 1.25, tipHeat);
  if (localTemp > 780.0) {
    col += blackbodyColor(localTemp) * (0.55 + 0.75 * uPlasmaIntensity);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

const ROCKET_EXHAUST_VERT = /* glsl */ `
varying vec3 vLocalPos;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  vLocalPos = position;
  vNormal = normalize(normalMatrix * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const ROCKET_EXHAUST_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform float uPlasmaIntensity;

varying vec3 vLocalPos;
varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  // Exhaust spans y = 0 (nozzle exit) down to y = -3.4
  float axial = clamp(-vLocalPos.y / 3.4, 0.0, 1.0);
  float fade = smoothstep(1.0, 0.05, axial);

  // Standing supersonic Mach shock diamonds
  float shockDiamonds = pow(max(0.0, cos(axial * 22.0 - uTime * 3.0)), 4.0) * (1.0 - axial * 0.7);
  float turb = fbm(vec3(vLocalPos.x * 6.0, vLocalPos.y * 3.0 - uTime * 24.0, vLocalPos.z * 6.0), 3) * 0.5 + 0.5;
  float edge = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.85);

  vec3 coreCol = vec3(0.88, 0.96, 1.0) * 3.2;
  vec3 flameCol = vec3(1.0, 0.52, 0.14) * 2.2;
  vec3 col = mix(coreCol, flameCol, smoothstep(0.08, 0.65, axial));
  col += vec3(1.0, 0.92, 0.75) * shockDiamonds * 2.4;

  float alpha = fade * edge * (0.55 + 0.45 * turb + 0.4 * shockDiamonds) * (0.85 + 0.25 * uPlasmaIntensity);
  gl_FragColor = vec4(col * alpha, clamp(alpha, 0.0, 0.95));
}
`;

const ROCHE_PLANET_VERT = /* glsl */ `
${NOISE_GLSL}

uniform float uTidalStretch;
varying vec3 vLocalDir;
varying vec3 vObjNormal;
varying vec3 vWorldPos;

void main() {
  vec3 d = normalize(position);
  float crag = fbm(d * 2.6 + vec3(4.2), 3) * 0.055;
  vec3 stretch = vec3(1.0 - uTidalStretch * 0.16, 1.0 + uTidalStretch * 0.34, 1.0 - uTidalStretch * 0.16);
  vec3 pos = d * (1.0 + crag) * stretch;

  vLocalDir = d;
  vObjNormal = normalize(mat3(modelMatrix) * (d / stretch));
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const ROCHE_PLANET_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform vec3 uSunDir;
uniform float uTime;
uniform float uStress;

varying vec3 vLocalDir;
varying vec3 vObjNormal;
varying vec3 vWorldPos;

void main() {
  vec3 d = normalize(vLocalDir);
  vec3 N = normalize(vObjNormal);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(cameraPosition - vWorldPos);

  float diff = max(dot(N, L), 0.0);
  float mare = fbm(d * 2.2 + vec3(1.3), 4) * 0.5 + 0.5;
  vec3 crust = mix(vec3(0.16, 0.14, 0.15), vec3(0.42, 0.38, 0.36), mare);
  vec3 col = crust * (0.08 + 1.15 * diff);

  // Tidal-stress magma rifts tearing across crust
  float rifts = ridgedFbm(d * 4.4 + vec3(uTime * 0.04), 4);
  float threshold = mix(0.68, 0.42, clamp(uStress, 0.0, 1.0));
  float magmaMask = smoothstep(threshold, threshold + 0.18, rifts);
  float tempK = mix(1250.0, 3200.0, uStress) * (0.85 + 0.3 * magmaMask);
  col += blackbodyColor(tempK) * magmaMask * (0.65 + 1.1 * uStress);

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  col += vec3(1.0, 0.35, 0.08) * fresnel * (0.25 + 0.75 * uStress);

  gl_FragColor = vec4(col, 1.0);
}
`;

// ============================================================================
// IMPACTOR VISUAL RIG
// ============================================================================

export class ImpactorVisualRig {
  public readonly group: THREE.Group;

  private activeClass: ImpactorClass = 'asteroid';
  private activeKineticSubType: KineticSubType = 'tungsten_rod';
  private flashIntensity = 0;

  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];

  // Sub-groups (oriented with +Y = forward travel direction, -Y = wake)
  private readonly asteroidGroup: THREE.Group;
  private readonly cometGroup: THREE.Group;
  private readonly needleGroup: THREE.Group;
  private readonly kineticGroup: THREE.Group;
  private readonly tungstenSubGroup: THREE.Group;
  private readonly rocketSubGroup: THREE.Group;
  private readonly rocheGroup: THREE.Group;

  // Asteroid handles
  private asteroidMesh!: THREE.Mesh;
  private asteroidMat!: THREE.ShaderMaterial;
  private asteroidPlasmaMesh!: THREE.Mesh;
  private asteroidPlasmaMat!: THREE.ShaderMaterial;
  private emberWakePoints!: THREE.Points;
  private emberWakeMat!: THREE.ShaderMaterial;

  // Comet handles
  private cometNucleusMesh!: THREE.Mesh;
  private cometNucleusMat!: THREE.ShaderMaterial;
  private cometComaMat!: THREE.ShaderMaterial;
  private cometIonTailMat!: THREE.ShaderMaterial;
  private cometDustTailMat!: THREE.ShaderMaterial;

  // Relativistic needle handles
  private needleBodyMat!: THREE.ShaderMaterial;
  private cherenkovOuterMat!: THREE.ShaderMaterial;
  private cherenkovCoreMat!: THREE.ShaderMaterial;

  // Kinetic rod / Rogue rocket handles
  private tungstenBodyMat!: THREE.ShaderMaterial;
  private tungstenPlasmaMat!: THREE.ShaderMaterial;
  private tungstenPlasmaMesh!: THREE.Mesh;
  private rocketHullMat!: THREE.ShaderMaterial;
  private rocketExhaustMat!: THREE.ShaderMaterial;
  private rocketPlasmaMat!: THREE.ShaderMaterial;
  private rocketPlasmaMesh!: THREE.Mesh;

  // Rogue planet handles
  private rocheMesh!: THREE.Mesh;
  private rocheMat!: THREE.ShaderMaterial;

  constructor() {
    this.group = new THREE.Group();

    this.asteroidGroup = new THREE.Group();
    this.cometGroup = new THREE.Group();
    this.needleGroup = new THREE.Group();
    this.kineticGroup = new THREE.Group();
    this.tungstenSubGroup = new THREE.Group();
    this.rocketSubGroup = new THREE.Group();
    this.kineticGroup.add(this.tungstenSubGroup, this.rocketSubGroup);
    this.rocheGroup = new THREE.Group();

    this.buildAsteroidRig();
    this.buildCometRig();
    this.buildRelativisticNeedleRig();
    this.buildKineticRig();
    this.buildRochePlanetRig();

    this.group.add(
      this.asteroidGroup,
      this.cometGroup,
      this.needleGroup,
      this.kineticGroup,
      this.rocheGroup
    );

    this.setClass('asteroid', 'tungsten_rod');
  }

  private trackGeom<T extends THREE.BufferGeometry>(geom: T): T {
    this.geometries.push(geom);
    return geom;
  }

  private trackMat<T extends THREE.Material>(mat: T): T {
    this.materials.push(mat);
    return mat;
  }

  private buildAsteroidRig(): void {
    const bodyGeom = this.trackGeom(new THREE.IcosahedronGeometry(1.0, 5));
    this.asteroidMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: VOLCANIC_ASTEROID_VERT,
        fragmentShader: VOLCANIC_ASTEROID_FRAG,
        uniforms: {
          uSeed: { value: 1.7 },
          uSunDir: { value: new THREE.Vector3(1, 0.2, 0.4).normalize() },
          uTempK: { value: 240 },
          uPlasmaIntensity: { value: 0 },
          uTime: { value: 0 },
        },
      })
    );
    this.asteroidMesh = new THREE.Mesh(bodyGeom, this.asteroidMat);
    this.asteroidGroup.add(this.asteroidMesh);

    const coneGeom = this.trackGeom(new THREE.CylinderGeometry(0.14, 2.35, 3.2, 36, 18, true));
    coneGeom.translate(0, -1.05, 0); // spans y = +0.55 down to -2.65
    this.asteroidPlasmaMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: BOW_SHOCK_VERT,
        fragmentShader: BOW_SHOCK_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
          uTempK: { value: 4800 },
          uMachTightness: { value: 1.4 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.asteroidPlasmaMesh = new THREE.Mesh(coneGeom, this.asteroidPlasmaMat);
    this.asteroidPlasmaMesh.visible = false;
    this.asteroidGroup.add(this.asteroidPlasmaMesh);

    // GPU-animated ember/smoke wake
    const emberCount = 420;
    const positions = new Float32Array(emberCount * 3);
    const seeds = new Float32Array(emberCount * 3);
    const phases = new Float32Array(emberCount);
    for (let i = 0; i < emberCount; i++) {
      seeds[i * 3] = Math.random();
      seeds[i * 3 + 1] = Math.random();
      seeds[i * 3 + 2] = Math.random();
      phases[i] = Math.random();
    }
    const wakeGeom = this.trackGeom(new THREE.BufferGeometry());
    wakeGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    wakeGeom.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
    wakeGeom.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    this.emberWakeMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: EMBER_WAKE_VERT,
        fragmentShader: EMBER_WAKE_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
          uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.emberWakePoints = new THREE.Points(wakeGeom, this.emberWakeMat);
    this.emberWakePoints.frustumCulled = false;
    this.emberWakePoints.visible = false;
    this.asteroidGroup.add(this.emberWakePoints);
  }

  private buildCometRig(): void {
    const nucGeom = this.trackGeom(new THREE.IcosahedronGeometry(1.0, 4));
    this.cometNucleusMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: COMET_NUCLEUS_VERT,
        fragmentShader: COMET_NUCLEUS_FRAG,
        uniforms: {
          uSunDir: { value: new THREE.Vector3(1, 0.2, 0.4).normalize() },
          uTime: { value: 0 },
          uPlasmaIntensity: { value: 0 },
        },
      })
    );
    this.cometNucleusMesh = new THREE.Mesh(nucGeom, this.cometNucleusMat);
    this.cometGroup.add(this.cometNucleusMesh);

    const comaGeom = this.trackGeom(new THREE.SphereGeometry(1.42, 32, 24));
    this.cometComaMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: COMET_COMA_VERT,
        fragmentShader: COMET_COMA_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uPlasmaIntensity: { value: 0 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const comaMesh = new THREE.Mesh(comaGeom, this.cometComaMat);
    this.cometGroup.add(comaMesh);

    // Ion tail (straight narrow cyan plasma cone along -Y)
    const ionGeom = this.trackGeom(new THREE.CylinderGeometry(0.28, 1.05, 8.6, 28, 16, true));
    ionGeom.translate(0, -4.3, 0);
    this.cometIonTailMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: COMET_TAIL_VERT,
        fragmentShader: COMET_TAIL_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color('#38bdf8') },
          uLength: { value: 8.6 },
          uTurbSpeed: { value: 11.0 },
          uOpacity: { value: 0.78 },
          uPlasmaIntensity: { value: 0 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    const ionTail = new THREE.Mesh(ionGeom, this.cometIonTailMat);
    ionTail.rotation.z = -0.07;
    this.cometGroup.add(ionTail);

    // Dust tail (broader pale amber fan angled apart from ion tail)
    const dustGeom = this.trackGeom(new THREE.CylinderGeometry(0.45, 2.45, 7.2, 28, 16, true));
    dustGeom.translate(0, -3.6, 0);
    this.cometDustTailMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: COMET_TAIL_VERT,
        fragmentShader: COMET_TAIL_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color('#fde68a') },
          uLength: { value: 7.2 },
          uTurbSpeed: { value: 4.5 },
          uOpacity: { value: 0.56 },
          uPlasmaIntensity: { value: 0 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    const dustTail = new THREE.Mesh(dustGeom, this.cometDustTailMat);
    dustTail.rotation.z = 0.16;
    dustTail.rotation.x = 0.08;
    this.cometGroup.add(dustTail);
  }

  private buildRelativisticNeedleRig(): void {
    this.needleBodyMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: NEEDLE_BODY_VERT,
        fragmentShader: NEEDLE_BODY_FRAG,
        uniforms: {
          uSunDir: { value: new THREE.Vector3(1, 0.2, 0.4).normalize() },
          uTime: { value: 0 },
          uFlash: { value: 0 },
        },
      })
    );

    const shaftGeom = this.trackGeom(new THREE.CylinderGeometry(0.018, 0.085, 2.4, 24, 2));
    const shaft = new THREE.Mesh(shaftGeom, this.needleBodyMat);
    const tipGeom = this.trackGeom(new THREE.ConeGeometry(0.022, 0.45, 24));
    tipGeom.translate(0, 1.42, 0);
    const tip = new THREE.Mesh(tipGeom, this.needleBodyMat);
    this.needleGroup.add(shaft, tip);

    // Outer Cherenkov / air-fusion beam cylinder
    const outerBeamGeom = this.trackGeom(new THREE.CylinderGeometry(0.24, 0.58, 11.0, 32, 16, true));
    outerBeamGeom.translate(0, -1.8, 0);
    this.cherenkovOuterMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: CHERENKOV_BEAM_VERT,
        fragmentShader: CHERENKOV_BEAM_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0.4 },
          uFlash: { value: 0 },
          uIsCore: { value: 0.0 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    const outerBeam = new THREE.Mesh(outerBeamGeom, this.cherenkovOuterMat);

    // Blinding inner fusion core column
    const coreBeamGeom = this.trackGeom(new THREE.CylinderGeometry(0.06, 0.14, 11.0, 20, 8, true));
    coreBeamGeom.translate(0, -1.8, 0);
    this.cherenkovCoreMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: CHERENKOV_BEAM_VERT,
        fragmentShader: CHERENKOV_BEAM_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0.5 },
          uFlash: { value: 0 },
          uIsCore: { value: 1.0 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    const coreBeam = new THREE.Mesh(coreBeamGeom, this.cherenkovCoreMat);

    this.needleGroup.add(outerBeam, coreBeam);
  }

  private buildKineticRig(): void {
    // 1. Tungsten Penetrator ("Rods from God")
    this.tungstenBodyMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: KINETIC_HULL_VERT,
        fragmentShader: KINETIC_HULL_FRAG,
        uniforms: {
          uSunDir: { value: new THREE.Vector3(1, 0.2, 0.4).normalize() },
          uBaseColor: { value: new THREE.Color('#3b424c') },
          uAccentColor: { value: new THREE.Color('#64748b') },
          uIsRocket: { value: 0.0 },
          uFluted: { value: 1.0 },
          uTempK: { value: 300 },
          uPlasmaIntensity: { value: 0 },
        },
      })
    );

    const rodGeom = this.trackGeom(new THREE.CylinderGeometry(0.13, 0.17, 2.7, 24, 6));
    const rodMesh = new THREE.Mesh(rodGeom, this.tungstenBodyMat);
    const noseGeom = this.trackGeom(new THREE.ConeGeometry(0.13, 0.65, 24));
    noseGeom.translate(0, 1.67, 0);
    const noseMesh = new THREE.Mesh(noseGeom, this.tungstenBodyMat);
    this.tungstenSubGroup.add(rodMesh, noseMesh);

    const finGeom = this.trackGeom(new THREE.BoxGeometry(0.03, 0.52, 0.26));
    for (let i = 0; i < 4; i++) {
      const fin = new THREE.Mesh(finGeom, this.tungstenBodyMat);
      const angle = (i * Math.PI) / 2;
      fin.position.set(Math.cos(angle) * 0.24, -1.08, Math.sin(angle) * 0.24);
      fin.rotation.y = -angle + Math.PI / 2;
      this.tungstenSubGroup.add(fin);
    }

    const machConeGeom = this.trackGeom(new THREE.CylinderGeometry(0.08, 1.05, 3.2, 32, 14, true));
    machConeGeom.translate(0, 0.4, 0);
    this.tungstenPlasmaMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: BOW_SHOCK_VERT,
        fragmentShader: BOW_SHOCK_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
          uTempK: { value: 5200 },
          uMachTightness: { value: 2.2 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.tungstenPlasmaMesh = new THREE.Mesh(machConeGeom, this.tungstenPlasmaMat);
    this.tungstenPlasmaMesh.visible = false;
    this.tungstenSubGroup.add(this.tungstenPlasmaMesh);

    // 2. Rogue Multi-Stage Rocket
    this.rocketHullMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: KINETIC_HULL_VERT,
        fragmentShader: KINETIC_HULL_FRAG,
        uniforms: {
          uSunDir: { value: new THREE.Vector3(1, 0.2, 0.4).normalize() },
          uBaseColor: { value: new THREE.Color('#e2e8f0') },
          uAccentColor: { value: new THREE.Color('#1e293b') },
          uIsRocket: { value: 1.0 },
          uFluted: { value: 0.0 },
          uTempK: { value: 300 },
          uPlasmaIntensity: { value: 0 },
        },
      })
    );

    const stage1Geom = this.trackGeom(new THREE.CylinderGeometry(0.22, 0.23, 1.65, 28, 2));
    stage1Geom.translate(0, -0.45, 0);
    const interstageGeom = this.trackGeom(new THREE.CylinderGeometry(0.225, 0.225, 0.16, 28, 1));
    interstageGeom.translate(0, 0.45, 0);
    const stage2Geom = this.trackGeom(new THREE.CylinderGeometry(0.19, 0.22, 0.85, 28, 2));
    stage2Geom.translate(0, 0.96, 0);
    const fairingGeom = this.trackGeom(new THREE.ConeGeometry(0.19, 0.65, 28));
    fairingGeom.translate(0, 1.71, 0);
    const bellGeom = this.trackGeom(new THREE.CylinderGeometry(0.12, 0.21, 0.34, 24, 1, true));
    bellGeom.translate(0, -1.44, 0);

    this.rocketSubGroup.add(
      new THREE.Mesh(stage1Geom, this.rocketHullMat),
      new THREE.Mesh(interstageGeom, this.rocketHullMat),
      new THREE.Mesh(stage2Geom, this.rocketHullMat),
      new THREE.Mesh(fairingGeom, this.rocketHullMat),
      new THREE.Mesh(bellGeom, this.rocketHullMat)
    );

    const exhaustGeom = this.trackGeom(new THREE.CylinderGeometry(0.14, 0.44, 3.4, 28, 14, true));
    exhaustGeom.translate(0, -3.28, 0);
    this.rocketExhaustMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: ROCKET_EXHAUST_VERT,
        fragmentShader: ROCKET_EXHAUST_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uPlasmaIntensity: { value: 0 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.rocketSubGroup.add(new THREE.Mesh(exhaustGeom, this.rocketExhaustMat));

    const rocketSheathGeom = this.trackGeom(new THREE.CylinderGeometry(0.12, 1.15, 3.4, 32, 14, true));
    rocketSheathGeom.translate(0, 0.42, 0);
    this.rocketPlasmaMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: BOW_SHOCK_VERT,
        fragmentShader: BOW_SHOCK_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uIntensity: { value: 0 },
          uTempK: { value: 4500 },
          uMachTightness: { value: 2.0 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    this.rocketPlasmaMesh = new THREE.Mesh(rocketSheathGeom, this.rocketPlasmaMat);
    this.rocketPlasmaMesh.visible = false;
    this.rocketSubGroup.add(this.rocketPlasmaMesh);
  }

  private buildRochePlanetRig(): void {
    const geom = this.trackGeom(new THREE.IcosahedronGeometry(1.0, 5));
    this.rocheMat = this.trackMat(
      new THREE.ShaderMaterial({
        vertexShader: ROCHE_PLANET_VERT,
        fragmentShader: ROCHE_PLANET_FRAG,
        uniforms: {
          uSunDir: { value: new THREE.Vector3(1, 0.2, 0.4).normalize() },
          uTime: { value: 0 },
          uStress: { value: 0.25 },
          uTidalStretch: { value: 0.08 },
        },
      })
    );
    this.rocheMesh = new THREE.Mesh(geom, this.rocheMat);
    this.rocheGroup.add(this.rocheMesh);
  }

  public setClass(cls: ImpactorClass, kineticSubType: KineticSubType = 'tungsten_rod'): void {
    this.activeClass = cls;
    this.activeKineticSubType = kineticSubType;

    this.asteroidGroup.visible = cls === 'asteroid';
    this.cometGroup.visible = cls === 'comet';
    this.needleGroup.visible = cls === 'relativistic_needle';
    this.kineticGroup.visible = cls === 'kinetic_rod';
    this.tungstenSubGroup.visible = cls === 'kinetic_rod' && kineticSubType === 'tungsten_rod';
    this.rocketSubGroup.visible = cls === 'kinetic_rod' && kineticSubType === 'rogue_rocket';
    this.rocheGroup.visible = cls === 'rogue_planet_roche';
  }

  public update(
    dt: number,
    elapsedTime: number,
    sunLocalDir: THREE.Vector3,
    plasmaIntensity: number,
    surfaceTempK: number,
    isImpactFlash: boolean
  ): void {
    if (isImpactFlash) {
      this.flashIntensity = 1.0;
    } else {
      this.flashIntensity = Math.max(0, this.flashIntensity - dt * 3.5);
    }

    switch (this.activeClass) {
      case 'asteroid': {
        this.asteroidMesh.rotation.x += dt * 1.15;
        this.asteroidMesh.rotation.z += dt * 0.75;
        this.asteroidMat.uniforms.uSunDir.value.copy(sunLocalDir);
        this.asteroidMat.uniforms.uTempK.value = surfaceTempK;
        this.asteroidMat.uniforms.uPlasmaIntensity.value = plasmaIntensity;
        this.asteroidMat.uniforms.uTime.value = elapsedTime;

        this.asteroidPlasmaMat.uniforms.uTime.value = elapsedTime;
        this.asteroidPlasmaMat.uniforms.uIntensity.value = plasmaIntensity;
        this.asteroidPlasmaMat.uniforms.uTempK.value = Math.max(3800, surfaceTempK * 1.35);
        this.asteroidPlasmaMesh.visible = plasmaIntensity > 0.01;

        this.emberWakeMat.uniforms.uTime.value = elapsedTime;
        this.emberWakeMat.uniforms.uIntensity.value = plasmaIntensity;
        this.emberWakePoints.visible = plasmaIntensity > 0.02;
        break;
      }

      case 'comet': {
        this.cometNucleusMesh.rotation.y += dt * 0.55;
        this.cometNucleusMat.uniforms.uSunDir.value.copy(sunLocalDir);
        this.cometNucleusMat.uniforms.uTime.value = elapsedTime;
        this.cometNucleusMat.uniforms.uPlasmaIntensity.value = plasmaIntensity;

        this.cometComaMat.uniforms.uTime.value = elapsedTime;
        this.cometComaMat.uniforms.uPlasmaIntensity.value = plasmaIntensity;

        this.cometIonTailMat.uniforms.uTime.value = elapsedTime;
        this.cometIonTailMat.uniforms.uPlasmaIntensity.value = plasmaIntensity;

        this.cometDustTailMat.uniforms.uTime.value = elapsedTime;
        this.cometDustTailMat.uniforms.uPlasmaIntensity.value = plasmaIntensity;
        break;
      }

      case 'relativistic_needle': {
        this.needleBodyMat.uniforms.uSunDir.value.copy(sunLocalDir);
        this.needleBodyMat.uniforms.uTime.value = elapsedTime;
        this.needleBodyMat.uniforms.uFlash.value = this.flashIntensity;

        this.cherenkovOuterMat.uniforms.uTime.value = elapsedTime;
        this.cherenkovOuterMat.uniforms.uIntensity.value = Math.max(0.35, plasmaIntensity);
        this.cherenkovOuterMat.uniforms.uFlash.value = this.flashIntensity;

        this.cherenkovCoreMat.uniforms.uTime.value = elapsedTime;
        this.cherenkovCoreMat.uniforms.uIntensity.value = Math.max(0.45, plasmaIntensity);
        this.cherenkovCoreMat.uniforms.uFlash.value = this.flashIntensity;
        break;
      }

      case 'kinetic_rod': {
        if (this.activeKineticSubType === 'rogue_rocket') {
          this.rocketSubGroup.rotation.y += dt * 0.35;
          this.rocketHullMat.uniforms.uSunDir.value.copy(sunLocalDir);
          this.rocketHullMat.uniforms.uTempK.value = surfaceTempK;
          this.rocketHullMat.uniforms.uPlasmaIntensity.value = plasmaIntensity;

          this.rocketExhaustMat.uniforms.uTime.value = elapsedTime;
          this.rocketExhaustMat.uniforms.uPlasmaIntensity.value = plasmaIntensity;

          this.rocketPlasmaMat.uniforms.uTime.value = elapsedTime;
          this.rocketPlasmaMat.uniforms.uIntensity.value = plasmaIntensity;
          this.rocketPlasmaMat.uniforms.uTempK.value = Math.max(3600, surfaceTempK * 1.25);
          this.rocketPlasmaMesh.visible = plasmaIntensity > 0.01;
        } else {
          this.tungstenSubGroup.rotation.y += dt * 1.8;
          this.tungstenBodyMat.uniforms.uSunDir.value.copy(sunLocalDir);
          this.tungstenBodyMat.uniforms.uTempK.value = surfaceTempK;
          this.tungstenBodyMat.uniforms.uPlasmaIntensity.value = plasmaIntensity;

          this.tungstenPlasmaMat.uniforms.uTime.value = elapsedTime;
          this.tungstenPlasmaMat.uniforms.uIntensity.value = plasmaIntensity;
          this.tungstenPlasmaMat.uniforms.uTempK.value = Math.max(4400, surfaceTempK * 1.35);
          this.tungstenPlasmaMesh.visible = plasmaIntensity > 0.01;
        }
        break;
      }

      case 'rogue_planet_roche': {
        this.rocheMesh.rotation.y += dt * 0.18;
        this.rocheMat.uniforms.uSunDir.value.copy(sunLocalDir);
        this.rocheMat.uniforms.uTime.value = elapsedTime;
        const stress = Math.min(1, 0.25 + plasmaIntensity * 0.75 + Math.max(0, (surfaceTempK - 800) / 3000));
        this.rocheMat.uniforms.uStress.value = stress;
        this.rocheMat.uniforms.uTidalStretch.value = stress * 0.65;
        break;
      }
    }
  }

  public dispose(): void {
    for (const g of this.geometries) {
      g.dispose();
    }
    for (const m of this.materials) {
      m.dispose();
    }
  }
}

/**
 * Factory wrapper exporting both `ImpactorMeshFactory.create()` and constructible rig alias.
 */
export class ImpactorMeshFactory extends ImpactorVisualRig {
  public static create(): ImpactorVisualRig {
    return new ImpactorVisualRig();
  }
}
