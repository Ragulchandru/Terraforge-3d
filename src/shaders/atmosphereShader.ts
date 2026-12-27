import { NOISE_GLSL } from './noise.glsl';

export const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
varying vec3 vWorldPos;
varying vec3 vLocalPos;

void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform vec3 uSunDir;
uniform vec3 uPlanetCenter;
uniform float uPlanetRadius;
uniform float uAtmoRadius;
uniform float uAtmoDensity;
uniform vec3 uRayleighColor;
uniform vec3 uSunsetColor;
uniform float uGlobalAsh;
uniform float uFlashBoost;

varying vec3 vWorldPos;
varying vec3 vLocalPos;

vec2 raySphere(vec3 ro, vec3 rd, vec3 center, float radius) {
  vec3 oc = ro - center;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - radius * radius;
  float disc = b * b - c;
  if (disc < 0.0) return vec2(-1.0);
  float s = sqrt(disc);
  return vec2(-b - s, -b + s);
}

void main() {
  if (uAtmoDensity <= 0.001) discard;

  vec3 ro = cameraPosition;
  vec3 rd = normalize(vWorldPos - cameraPosition);

  vec2 atmoHit = raySphere(ro, rd, uPlanetCenter, uAtmoRadius);
  if (atmoHit.y < 0.0) discard;

  float tStart = max(atmoHit.x, 0.0);
  float tEnd = atmoHit.y;

  // Clip ray against solid planet sphere so atmosphere stops cleanly at terrain
  vec2 planetHit = raySphere(ro, rd, uPlanetCenter, uPlanetRadius * 0.998);
  if (planetHit.x > 0.0) {
    tEnd = min(tEnd, planetHit.x);
  }

  float rayLen = max(tEnd - tStart, 0.0);
  if (rayLen <= 0.0001) discard;

  // Raymarch optical depth & in-scattering through atmospheric shell
  const int STEPS = 12;
  float dt = rayLen / float(STEPS);
  float scaleH = (uAtmoRadius - uPlanetRadius) * 0.28;

  vec3 L = normalize(uSunDir);
  float cosTheta = dot(rd, L);

  // Rayleigh & Mie phase functions
  float rayleighPhase = 0.75 * (1.0 + cosTheta * cosTheta);
  float g = 0.76;
  float miePhase = (1.0 - g * g) / (4.0 * PI * pow(max(1.0 + g * g - 2.0 * g * cosTheta, 0.05), 1.5));

  vec3 scatterAccum = vec3(0.0);
  float optDepthAccum = 0.0;

  for (int i = 0; i < STEPS; i++) {
    float t = tStart + (float(i) + 0.5) * dt;
    vec3 p = ro + rd * t;
    float alt = max(length(p - uPlanetCenter) - uPlanetRadius, 0.0);
    float density = exp(-alt / scaleH);
    optDepthAccum += density * dt;

    vec3 pNorm = normalize(p - uPlanetCenter);
    float sunAngle = dot(pNorm, L);

    // Sun optical path attenuation near terminator -> warm orange-red sunset band
    float sunVis = smoothstep(-0.24, 0.35, sunAngle);
    float sunsetBand = exp(-pow((sunAngle + 0.03) / 0.16, 2.0));

    // Impact winter dust-reddened atmosphere darkening
    vec3 cleanRayleigh = mix(uRayleighColor, uSunsetColor, sunsetBand * 0.85);
    vec3 ashMieColor = vec3(0.42, 0.18, 0.08);
    vec3 localColor = mix(cleanRayleigh, ashMieColor, clamp(uGlobalAsh * 0.85, 0.0, 0.92));

    float transmittance = exp(-optDepthAccum * (2.6 + uGlobalAsh * 4.5));
    float mieTerm = miePhase * (0.045 + uGlobalAsh * 0.12) * sunVis;
    scatterAccum += (localColor * rayleighPhase * 0.85 + vec3(1.0, 0.72, 0.48) * mieTerm) * density * dt * sunVis * transmittance;
  }

  float intensity = uAtmoDensity * (1.85 - uGlobalAsh * 0.65) + uFlashBoost * 0.11;
  vec3 finalCol = scatterAccum * intensity * 4.8;

  // Limb glow soft falloff at outer edge
  float alpha = clamp(length(finalCol) * 1.1, 0.0, 0.95);
  gl_FragColor = vec4(finalCol, alpha);
}
`;
