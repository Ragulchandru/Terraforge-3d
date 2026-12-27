import { NOISE_GLSL } from './noise.glsl';

export const CLOUD_VERTEX_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform sampler2D uWaveSim;
uniform float uTime;
uniform float uOblateFlattening;

varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  vec3 dir = normalize(position);
  vec2 simUV = dirToEquirectUV(dir);
  float cleared = textureLod(uWaveSim, simUV, 0.0).b;

  // Mach-stem shock collar slightly domes upward at blast edge
  float collarLift = sin(clamp(cleared, 0.0, 1.0) * PI) * 0.012;
  vec3 oblateScale = vec3(
    1.0 + uOblateFlattening * 0.35,
    1.0 - uOblateFlattening * 0.65,
    1.0 + uOblateFlattening * 0.35
  );
  vec3 pos = dir * (1.016 + collarLift) * oblateScale;

  vObjPos = dir;
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normalize(dir / oblateScale));

  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const CLOUD_FRAGMENT_SHADER = /* glsl */ `
${NOISE_GLSL}

uniform sampler2D uWaveSim;
uniform sampler2D uCrustSim;
uniform sampler2D uCloudsTex;
uniform float uUseCloudTex;
uniform vec3 uSunDir;
uniform float uTime;
uniform float uCloudOffset;
uniform float uGlobalAsh;
uniform float uEnabled;
uniform float uCoriolisIntensity;

varying vec3 vObjPos;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  if (uEnabled < 0.5) discard;

  vec3 dir = normalize(vObjPos);
  vec2 simUV = dirToEquirectUV(dir);

  float cleared = textureLod(uWaveSim, simUV, 0.0).b;
  float ash = textureLod(uWaveSim, simUV, 0.0).a;
  float thermalK = textureLod(uCrustSim, simUV, 0.0).g;

  // Compute radial gradient of cloud clearing to detect Mach-stem compression collar
  vec3 upRef = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, dir));
  vec3 B = cross(dir, T);
  float eps = 0.012;
  float cT = textureLod(uWaveSim, dirToEquirectUV(normalize(dir + eps * T)), 0.0).b;
  float cB = textureLod(uWaveSim, dirToEquirectUV(normalize(dir + eps * B)), 0.0).b;
  float shockGrad = length(vec2(cT - cleared, cB - cleared)) / eps;
  float machCollar = smoothstep(0.6, 4.5, shockGrad) * smoothstep(0.05, 0.55, cleared);

  // Rotate cloud layer independently around planet axis
  float cAng = uCloudOffset;
  mat2 rot = mat2(cos(cAng), -sin(cAng), sin(cAng), cos(cAng));
  vec3 cd = dir;
  cd.xz = rot * cd.xz;

  // Radially push clouds outward near cleared blast boundary
  vec3 gradDir = normalize(T * (cT - cleared) + B * (cB - cleared) + 1e-5);
  cd = normalize(cd - gradDir * cleared * 0.055);

  float baseCloud = 0.0;
  float cloudDetail = 0.0;
  if (uUseCloudTex > 0.5) {
    vec2 cUV = dirToEquirectUV(cd);
    vec2 dxC = dFdx(cUV);
    if (abs(dxC.x) > 0.5) dxC.x -= sign(dxC.x);
    vec2 dyC = dFdy(cUV);
    if (abs(dyC.x) > 0.5) dyC.x -= sign(dyC.x);
    // Add subtle Coriolis banding when hyper-spinning
    if (uCoriolisIntensity > 1.05) {
      float cori = (uCoriolisIntensity - 1.0) * 0.08;
      cUV.x += sin(dir.y * 16.0 - uTime * 0.8) * cori;
    }
    float texC = textureGrad(uCloudsTex, cUV, dxC, dyC).r;
    baseCloud = smoothstep(0.12, 0.85, texC);
    cloudDetail = texC * 0.4;
  } else {
    float n = fbm(cd * 3.1 + vec3(0.0, uTime * 0.003, 0.0), 3);
    baseCloud = smoothstep(0.03, 0.54, n + 0.07 * sin(cd.y * 8.0));
    cloudDetail = n * 0.35;
  }

  // Cleared blast zone blows clouds away; Mach collar piles dense compressed vapor at wavefront
  float density = baseCloud * clamp(1.0 - cleared * 1.25, 0.0, 1.0);
  density = max(density, machCollar * 0.92);

  // Stratospheric soot/ash haze veil
  float ashVeil = clamp(ash * 0.65 + uGlobalAsh * 0.4, 0.0, 0.72);
  density = max(density, ashVeil * (0.6 + 0.4 * (snoise(dir * 5.0 + vec3(uTime * 0.01)) * 0.5 + 0.5)));

  if (density < 0.01) discard;

  vec3 L = normalize(uSunDir);
  vec3 N = normalize(vWorldNormal);
  float sunDot = dot(N, L);
  float day = smoothstep(-0.18, 0.35, sunDot);
  float terminator = exp(-pow((sunDot + 0.02) / 0.14, 2.0));

  vec3 cloudColor = mix(vec3(0.86, 0.90, 0.95), vec3(0.98, 0.46, 0.20), terminator * 0.78);
  float cloudShade = 0.74 + 0.26 * clamp(cloudDetail, 0.0, 1.0);
  cloudColor *= cloudShade;

  // Tint clouds with dark brown-charcoal soot when global ash rises
  vec3 ashColor = vec3(0.16, 0.13, 0.11);
  cloudColor = mix(cloudColor, ashColor, clamp(ash + uGlobalAsh * 0.7, 0.0, 0.88));

  // Lit from below by incandescent crater magma (capped for anti-whiteout)
  vec3 magmaUnderlight = min(blackbodyColor(thermalK + 288.0) * 0.45, vec3(1.6));
  // Glowing Mach-stem shock compression flash
  vec3 machGlow = vec3(1.0, 0.82, 0.58) * machCollar * 1.15;

  vec3 finalCol = cloudColor * (0.025 + day * 0.88) + magmaUnderlight + machGlow;
  float alpha = clamp(density * 0.76, 0.0, 0.92);

  gl_FragColor = vec4(finalCol, alpha);
}
`;
