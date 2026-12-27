import { NOISE_GLSL } from './noise.glsl';

export const ENTRY_PLASMA_VERTEX_SHADER = /* glsl */ `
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

// Volumetric-feel hypersonic bow-shock plasma cone (local +Y is nose-forward or -Y is tail)
export const ENTRY_PLASMA_FRAGMENT_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform float uIntensity; // 0..1 based on atmospheric density & velocity
uniform float uTempK;

varying vec3 vNormal;
varying vec3 vLocalPos;
varying vec3 vViewDir;

void main() {
  if (uIntensity <= 0.01) discard;

  // Cone goes from nose (y = +0.5) back to wake (y = -2.2)
  float axial = clamp((0.5 - vLocalPos.y) / 2.7, 0.0, 1.0);
  float noseMask = smoothstep(1.0, 0.02, axial);

  // Turbulent ionized plasma streaks streaming backward
  vec3 flowCoord = vec3(vLocalPos.x * 5.5, vLocalPos.y * 2.2 - uTime * 14.0, vLocalPos.z * 5.5);
  float turb = fbm(flowCoord, 4) * 0.5 + 0.5;
  float streak = smoothstep(0.25, 0.9, turb);

  // Limb glow (bow-shock edge)
  float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.4);
  float shockShell = mix(0.45, 1.35, fresnel);

  // Color progression: blinding blue-white ionized stagnation point -> hot amber-orange wake -> crimson tail
  vec3 stagnationCol = vec3(0.75, 0.92, 1.0) * 3.8;
  vec3 midPlasma = blackbodyColor(max(uTempK, 3800.0));
  vec3 tailCol = vec3(1.0, 0.25, 0.04) * 1.4;

  vec3 col = mix(stagnationCol, midPlasma, smoothstep(0.0, 0.28, axial));
  col = mix(col, tailCol, smoothstep(0.28, 0.85, axial));

  float alpha = noseMask * shockShell * (0.35 + 0.65 * streak) * uIntensity;
  alpha *= smoothstep(0.0, 0.06, axial); // smooth nose cap

  gl_FragColor = vec4(col * alpha * 1.6, clamp(alpha, 0.0, 0.95));
}
`;

export const ASTEROID_VERTEX_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform float uSeed;

varying vec3 vObjNormal;
varying vec3 vWorldPos;
varying vec3 vLocalDir;

void main() {
  vec3 d = normalize(position);
  // Craggy multi-octave asteroid sculpting + impact pits
  float lump = fbm(d * 1.8 + vec3(uSeed), 3) * 0.26;
  float crag = ridgedFbm(d * 4.2 + vec3(uSeed * 1.7), 3) * 0.14;
  float crater = -pow(max(0.0, snoise(d * 5.5 + vec3(uSeed * 2.3))), 3.0) * 0.18;
  float r = 1.0 + lump + crag + crater;

  vec3 displaced = d * r;
  vLocalDir = d;
  vObjNormal = normalize(mat3(modelMatrix) * d);
  vec4 wp = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const ASTEROID_FRAGMENT_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform vec3 uSunDir;
uniform vec3 uBaseColor;
uniform float uTempK;
uniform float uNoseDirLocal; // +Y nose gets hottest
uniform float uTime;
uniform float uSeed;

varying vec3 vObjNormal;
varying vec3 vWorldPos;
varying vec3 vLocalDir;

float evalAstShape(vec3 d) {
  float lump = fbm(d * 1.8 + vec3(uSeed), 3) * 0.26;
  float crag = ridgedFbm(d * 4.2 + vec3(uSeed * 1.7), 3) * 0.16;
  float crater = -pow(max(0.0, snoise(d * 5.5 + vec3(uSeed * 2.3))), 3.0) * 0.20;
  float micro = fbm(d * 16.0 + vec3(uSeed), 3) * 0.04;
  return lump + crag + crater + micro;
}

void main() {
  vec3 d = normalize(vLocalDir);
  vec3 upRef = abs(d.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, d));
  vec3 B = cross(d, T);

  float eps = 0.015;
  float h0 = evalAstShape(d);
  float hT = evalAstShape(normalize(d + eps * T));
  float hB = evalAstShape(normalize(d + eps * B));

  vec3 localPerturbed = normalize(d - ((hT - h0) / eps) * T - ((hB - h0) / eps) * B);
  // Approximate world normal from vObjNormal basis
  vec3 N = normalize(mix(normalize(vObjNormal), localPerturbed, 0.72));
  vec3 L = normalize(uSunDir);
  float diff = max(dot(N, L), 0.0);

  float detail = fbm(d * 11.0 + vec3(uSeed), 4) * 0.5 + 0.5;
  float ridgeAO = clamp(0.45 + h0 * 1.8, 0.25, 1.15);
  vec3 rock = uBaseColor * (0.35 + 0.85 * detail) * ridgeAO;
  vec3 col = rock * (0.04 + 1.25 * diff);

  // Ablative heating strongest on leading face
  float leading = smoothstep(-0.3, 0.85, d.y * uNoseDirLocal);
  float crack = ridgedFbm(d * 7.5 + vec3(uTime * 0.4), 3);
  float localTemp = uTempK * mix(0.25, 1.15, leading) * (0.65 + 0.55 * crack);
  if (localTemp > 800.0) {
    col += blackbodyColor(localTemp);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;
