// Shared 3D GLSL noise & spherical math library (zero UV pole pinching)
export const NOISE_GLSL = /* glsl */ `
const float PI = 3.14159265359;
const float TWO_PI = 6.28318530718;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float fbm(vec3 p, int octaves) {
  float val = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    val += amp * snoise(p * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return val;
}

float ridgedFbm(vec3 p, int octaves) {
  float sum = 0.0;
  float amp = 0.5;
  float freq = 1.0;
  float prev = 1.0;
  for (int i = 0; i < 7; i++) {
    if (i >= octaves) break;
    float n = 1.0 - abs(snoise(p * freq));
    n = n * n;
    sum += n * amp * prev;
    prev = clamp(n * 1.4, 0.2, 1.0);
    freq *= 2.12;
    amp *= 0.5;
  }
  return sum;
}

// Convert unit sphere normal (Y-up, right-handed eastward CCW) to equirectangular UV in [0, 1]^2
vec2 dirToEquirectUV(vec3 dir) {
  vec3 d = normalize(dir);
  float u = atan(-d.z, d.x) / TWO_PI + 0.5;
  float v = asin(clamp(d.y, -1.0, 1.0)) / PI + 0.5;
  return vec2(u, v);
}

// Convert equirectangular UV in [0, 1]^2 to unit sphere normal (Y-up, right-handed eastward CCW)
vec3 equirectUVToDir(vec2 uv) {
  float lon = (uv.x - 0.5) * TWO_PI;
  float lat = (uv.y - 0.5) * PI;
  float cosLat = cos(lat);
  return vec3(cosLat * cos(lon), sin(lat), -cosLat * sin(lon));
}

// Physical blackbody Kelvin to linear RGB approximation (1000K - 12000K)
vec3 blackbodyColor(float tempK) {
  float t = clamp(tempK, 700.0, 12000.0) / 100.0;
  vec3 col;
  if (t <= 66.0) {
    col.r = 1.0;
    col.g = clamp(0.390081578769 * log(max(t, 1.0)) - 0.631841443788, 0.0, 1.0);
  } else {
    col.r = clamp(1.29293618606 * pow(t - 60.0, -0.1332047592), 0.0, 1.0);
    col.g = clamp(1.1298908609 * pow(t - 60.0, -0.0755148492), 0.0, 1.0);
  }
  if (t >= 66.0) {
    col.b = 1.0;
  } else if (t <= 19.0) {
    col.b = 0.0;
  } else {
    col.b = clamp(0.54320678911 * log(t - 10.0) - 1.19625408914, 0.0, 1.0);
  }
  // Smooth fade below 950K for cooling lava crust
  float glowIntensity = smoothstep(750.0, 3200.0, tempK);
  float superHot = smoothstep(2600.0, 7500.0, tempK) * 3.8;
  return pow(col, vec3(2.2)) * (glowIntensity * 2.2 + superHot);
}
`;
