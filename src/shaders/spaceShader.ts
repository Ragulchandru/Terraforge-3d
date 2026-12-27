import { NOISE_GLSL } from './noise.glsl';

export const SPACE_VERTEX_SHADER = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const SPACE_FRAGMENT_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform vec3 uSunDir;
uniform float uTime;

varying vec3 vDir;

float hash31(vec3 p) {
  p = fract(p * vec3(443.897, 441.423, 437.195));
  p += dot(p, p.yzx + 19.19);
  return fract((p.x + p.y) * p.z);
}

float starLayer(vec3 d, float scale, float threshold, float brightness) {
  vec3 grid = floor(d * scale);
  vec3 f = fract(d * scale) - 0.5;
  float h = hash31(grid);
  if (h < threshold) return 0.0;
  vec3 jitter = vec3(hash31(grid + 1.1), hash31(grid + 2.3), hash31(grid + 3.7)) - 0.5;
  float dist = length(f - jitter * 0.55);
  float twinkle = 0.88 + 0.12 * sin(uTime * 2.2 + h * 120.0);
  float core = smoothstep(0.16, 0.015, dist);
  return pow(core, 2.2) * brightness * twinkle * ((h - threshold) / (1.0 - threshold));
}

void main() {
  vec3 d = normalize(vDir);

  // Subtle Galactic / Milky Way band tilted at ~28 degrees
  vec3 galAxis = normalize(vec3(0.45, 0.78, -0.42));
  float galLat = dot(d, galAxis);
  float galBand = exp(-galLat * galLat * 18.0);
  float dustRift = fbm(d * 6.5, 4) * 0.5 + 0.5;
  float neb = fbm(d * 3.2 + vec3(1.5, -2.1, 0.8), 4) * 0.5 + 0.5;

  vec3 bg = vec3(0.004, 0.006, 0.012);
  vec3 milkyWay = mix(vec3(0.035, 0.048, 0.085), vec3(0.095, 0.072, 0.062), neb) * galBand * smoothstep(0.25, 0.82, dustRift);
  bg += milkyWay * 0.55;

  // Multi-scale crisp HDR stars with subtle Planckian temperature tint
  float s1 = starLayer(d, 175.0, 0.991, 3.6);
  float s2 = starLayer(d, 340.0, 0.986, 1.8);
  float s3 = starLayer(d, 620.0, 0.982, 0.75) * (0.45 + 0.95 * galBand);
  float tempHash = hash31(floor(d * 175.0) + 7.7);
  vec3 starCol = mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.88, 0.72), tempHash);
  bg += starCol * (s1 + s2 + s3);

  // Crisp directional Sun + solar corona + subtle anamorphic flare
  vec3 L = normalize(uSunDir);
  float sunCos = max(dot(d, L), 0.0);
  float sunDisc = smoothstep(0.99945, 0.99972, sunCos);
  float coronaInner = pow(sunCos, 650.0) * 1.8;
  float coronaOuter = pow(sunCos, 42.0) * 0.16;

  // Subtle diffraction spikes
  vec3 sunRight = normalize(cross(vec3(0.0, 1.0, 0.0), L));
  vec3 sunUp = cross(L, sunRight);
  float dx = dot(d - L, sunRight);
  float dy = dot(d - L, sunUp);
  float spikeH = exp(-abs(dy) * 260.0) * exp(-abs(dx) * 9.0) * step(0.85, sunCos);
  float spikeV = exp(-abs(dx) * 260.0) * exp(-abs(dy) * 9.0) * step(0.85, sunCos);

  vec3 sunColor = vec3(1.0, 0.97, 0.90) * sunDisc * 18.0
                + vec3(1.0, 0.86, 0.65) * (coronaInner + (spikeH + spikeV) * 0.85)
                + vec3(0.85, 0.55, 0.35) * coronaOuter;

  gl_FragColor = vec4(bg + sunColor, 1.0);
}
`;
