import { NOISE_GLSL } from './noise.glsl';

// Expanding 3D atmospheric blast dome & ground-zero shockwave ring
export const SHOCKWAVE_DOME_VERTEX_SHADER = /* glsl */ `
varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;

void main() {
  vLocalPos = position;
  vNormal = normalize(normalMatrix * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const SHOCKWAVE_DOME_FRAGMENT_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform float uProgress; // 0..1 expansion
uniform float uIntensity;
uniform vec3 uColorHot;
uniform vec3 uColorCool;
uniform float uTime;

varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;

void main() {
  float fade = (1.0 - smoothstep(0.15, 1.0, uProgress));
  if (fade <= 0.005) discard;

  float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 3.0);
  float noise = fbm(vLocalPos * 6.0 + vec3(uTime * 1.5), 3) * 0.5 + 0.5;
  vec3 col = mix(uColorHot, uColorCool, smoothstep(0.0, 0.55, uProgress));

  float alpha = (0.04 + 0.72 * fresnel) * (0.65 + 0.35 * noise) * fade * uIntensity;
  vec3 outCol = min(col * alpha * 1.05, vec3(1.45));
  gl_FragColor = vec4(outCol, clamp(alpha, 0.0, 0.62));
}
`;

// Incandescent fireball & convective mushroom/ejecta plume
export const FIREBALL_VERTEX_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform float uProgress;

varying vec3 vNormal;
varying vec3 vLocalDir;
varying vec3 vViewDir;

void main() {
  vec3 d = normalize(position);
  float boil = fbm(d * 3.8 - vec3(0.0, uTime * 2.4, 0.0), 3) * 0.16 * smoothstep(0.0, 0.4, uProgress);
  vec3 pos = d * (1.0 + boil);

  vLocalDir = d;
  vNormal = normalize(normalMatrix * d);
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const FIREBALL_FRAGMENT_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform float uProgress; // 0..1 lifetime
uniform float uPeakTempK;

varying vec3 vNormal;
varying vec3 vLocalDir;
varying vec3 vViewDir;

void main() {
  float lifeFade = 1.0 - smoothstep(0.32, 0.95, uProgress);
  if (lifeFade <= 0.01) discard;

  float turb = fbm(vLocalDir * 4.5 - vec3(0.0, uTime * 1.8, 0.0), 4) * 0.5 + 0.5;
  float edge = pow(max(dot(normalize(vNormal), normalize(vViewDir)), 0.0), 0.9);

  // Temperature cools rapidly as fireball expands into billowing pyroclastic cloud
  float currentTemp = clamp(mix(uPeakTempK, 850.0, pow(uProgress, 0.38)), 850.0, 3200.0) * (0.62 + 0.48 * turb);
  vec3 fire = min(blackbodyColor(currentTemp) * 0.38, vec3(1.85));
  vec3 smoke = vec3(0.09, 0.075, 0.07) * (0.45 + 0.55 * turb);

  float smokeMix = smoothstep(0.06, 0.38, uProgress + (1.0 - turb) * 0.25);
  vec3 col = mix(fire, smoke, smokeMix);
  // Glowing ember cracks inside smoke plume
  col += fire * pow(turb, 3.2) * (1.0 - uProgress) * 0.55;
  col = min(col, vec3(2.1));

  float alpha = edge * lifeFade * mix(0.84, 0.56, smokeMix);
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.78));
}
`;
