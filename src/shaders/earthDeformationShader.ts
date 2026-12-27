import * as THREE from 'three';
import type { RotationLabState } from '../types/v2Contracts';

/**
 * Uniform declarations for Earth rotational deformation, ocean migration,
 * tidal-lock climate extremes, and inertial tsunami slosh waves.
 */
export const EARTH_DEFORMATION_UNIFORMS_GLSL = /* glsl */ `
uniform float uOblateFlattening;
uniform float uEquatorialOceanShift;
uniform float uTidalLockClimateFactor;
uniform float uSloshWaveIntensity;
uniform float uCoriolisIntensity;
uniform float uRotationTime;
`;

/**
 * Vertex-stage GLSL helpers for oblate spheroid deformation and eastward
 * inertial slosh wave displacement. Assumes NOISE_GLSL is included above.
 */
export const EARTH_DEFORMATION_VERT_GLSL = /* glsl */ `
vec3 deformOblateSphere(vec3 dir, float oblateFlattening) {
  float f = clamp(oblateFlattening, 0.0, 0.45);
  float eqScale = 1.0 + f * 0.44;
  float poleScale = 1.0 - f * 0.62;
  return vec3(dir.x * eqScale, dir.y * poleScale, dir.z * eqScale);
}

vec3 deformOblateNormal(vec3 n, float oblateFlattening) {
  float f = clamp(oblateFlattening, 0.0, 0.45);
  float eqScale = 1.0 + f * 0.44;
  float poleScale = max(0.25, 1.0 - f * 0.62);
  return normalize(vec3(n.x / eqScale, n.y / poleScale, n.z / eqScale));
}

float computeSloshWaveDisp(vec3 dir, float sloshWaveIntensity, float timeSec) {
  if (sloshWaveIntensity <= 0.001) return 0.0;
  vec3 d = normalize(dir);
  float eastLon = atan(-d.z, d.x);
  float eqWeight = sqrt(max(0.0, 1.0 - d.y * d.y));
  float primarySurge = sin(eastLon * 3.0 - timeSec * 2.6) * 0.6 + sin(eastLon * 7.0 - timeSec * 4.4) * 0.4;
  float frontSharp = smoothstep(-0.2, 0.95, primarySurge);
  return sloshWaveIntensity * eqWeight * frontSharp * 0.014;
}
`;

/**
 * Fragment-stage GLSL helpers for rotational sea-level shift, tidal-lock
 * >100C / <-100C hemisphere climates with habitable twilight belt, and
 * eastward tsunami surge ridges. Assumes NOISE_GLSL is included above.
 */
export const EARTH_CLIMATE_FRAG_GLSL = /* glsl */ `
float computeShiftedOceanLevel(float baseOceanLevel, vec3 dir, float equatorialOceanShift) {
  float lat = abs(normalize(dir).y);
  // +1.0 at equator, 0.0 at 45 deg, -1.0 at poles
  float latProfile = cos(lat * PI);
  return baseOceanLevel + equatorialOceanShift * latProfile * 0.28;
}

float computeShiftedOceanMask(float baseOceanMask, float elevationNorm, vec3 dir, float equatorialOceanShift) {
  float lat = abs(normalize(dir).y);
  float latProfile = cos(lat * PI);
  float waterLevel = 0.48 + equatorialOceanShift * latProfile * 0.38;
  float landHeight = mix(0.52 + elevationNorm * 0.45, 0.14 + elevationNorm * 0.30, clamp(baseOceanMask, 0.0, 1.0));
  return smoothstep(waterLevel + 0.04, waterLevel - 0.04, landHeight);
}

vec3 applyTidalLockClimate(
  vec3 albedo,
  inout float roughness,
  inout float specStrength,
  inout vec3 extraEmissive,
  vec3 objDir,
  vec3 worldDir,
  vec3 sunDir,
  float tidalFactor,
  float isWater,
  float timeSec
) {
  if (tidalFactor <= 0.001) return albedo;

  vec3 d = normalize(objDir);
  float sunAlign = dot(normalize(worldDir), normalize(sunDir));

  // 1. Sun-facing >100C baked & cracked desert hemisphere
  float hotMask = smoothstep(0.06, 0.62, sunAlign) * tidalFactor;
  if (hotMask > 0.001) {
    float crackField = ridgedFbm(d * 18.0, 3);
    float fineCracks = smoothstep(0.45, 0.92, crackField);
    float saltNoise = fbm(d * 9.5, 3) * 0.5 + 0.5;
    vec3 parchedSand = mix(vec3(0.76, 0.46, 0.22), vec3(0.58, 0.31, 0.14), saltNoise);
    vec3 crackFissure = vec3(0.24, 0.10, 0.05);
    vec3 bakedCol = mix(parchedSand, crackFissure, fineCracks * 0.78);

    // Evaporated salt flats where oceans boiled away on the dayside
    bakedCol = mix(bakedCol, vec3(0.84, 0.72, 0.55), isWater * 0.45 * (1.0 - fineCracks));

    // Subsolar heat shimmer & faint thermal mirage glow (>100C)
    float subsolar = smoothstep(0.45, 0.98, sunAlign) * tidalFactor;
    float shimmer = 0.5 + 0.5 * sin(timeSec * 5.2 + d.x * 46.0 + d.z * 38.0);
    extraEmissive += vec3(0.32, 0.11, 0.03) * subsolar * (0.35 + 0.65 * shimmer) * (0.35 + fineCracks * 0.65);

    albedo = mix(albedo, bakedCol, hotMask);
    roughness = mix(roughness, 0.95, hotMask);
    specStrength = mix(specStrength, 0.03, hotMask);
  }

  // 2. Anti-solar <-100C glacial ice wasteland hemisphere
  float freezeMask = smoothstep(-0.06, -0.58, sunAlign) * tidalFactor;
  if (freezeMask > 0.001) {
    float iceRidges = ridgedFbm(d * 14.0, 3);
    float frostVar = fbm(d * 6.5, 3) * 0.5 + 0.5;
    vec3 glacialIce = mix(vec3(0.72, 0.85, 0.96), vec3(0.93, 0.97, 1.0), frostVar);
    glacialIce = mix(glacialIce, vec3(0.48, 0.68, 0.88), iceRidges * 0.35);

    albedo = mix(albedo, glacialIce, freezeMask);
    roughness = mix(roughness, 0.42, freezeMask);
    specStrength = mix(specStrength, 0.28, freezeMask);
  }

  // 3. Temperate green twilight habitable band along the terminator
  float twilightBand = exp(-pow(sunAlign / 0.135, 2.0)) * tidalFactor * (1.0 - isWater * 0.72);
  if (twilightBand > 0.001) {
    float biomeNoise = fbm(d * 12.0, 3) * 0.5 + 0.5;
    vec3 habitableGreen = mix(vec3(0.08, 0.28, 0.10), vec3(0.18, 0.44, 0.17), biomeNoise);
    albedo = mix(albedo, habitableGreen, twilightBand * 0.78);
    roughness = mix(roughness, 0.72, twilightBand * 0.5);
  }

  return albedo;
}

vec3 applySloshTsunamiSurge(
  vec3 albedo,
  inout float roughness,
  inout float specStrength,
  vec3 objDir,
  float sloshIntensity,
  float isWater,
  float timeSec
) {
  if (sloshIntensity <= 0.001) return albedo;

  vec3 d = normalize(objDir);
  float eastLon = atan(-d.z, d.x);
  float eqWeight = sqrt(max(0.0, 1.0 - d.y * d.y));
  float turb = fbm(d * 16.0 - vec3(timeSec * 0.8, 0.0, 0.0), 3) * 0.65;

  float surgeA = sin(eastLon * 3.0 - timeSec * 2.8 + turb);
  float surgeB = sin(eastLon * 7.0 - timeSec * 4.6 - turb * 1.4);
  float ridge = smoothstep(0.32, 0.94, surgeA * 0.62 + surgeB * 0.38);

  float waterBoost = mix(0.35, 1.0, isWater);
  float foamMask = ridge * sloshIntensity * eqWeight * waterBoost;

  vec3 surgeTurquoise = vec3(0.06, 0.42, 0.52);
  vec3 whiteFoam = vec3(0.86, 0.94, 1.0);
  vec3 surgeCol = mix(surgeTurquoise, whiteFoam, smoothstep(0.35, 0.85, ridge));

  albedo = mix(albedo, surgeCol, clamp(foamMask * 0.85, 0.0, 0.92));
  roughness = mix(roughness, 0.65, foamMask * 0.5);
  specStrength = mix(specStrength, 0.45, foamMask * 0.4);
  return albedo;
}
`;

const FRAGMENT_COUNT = 2500;

const BREAKUP_VERTEX_SHADER = /* glsl */ `
attribute vec3 aInstancePos;
attribute vec3 aInstanceVel;
attribute float aInstanceTemp;
attribute float aInstanceScale;
attribute float aInstanceSpin;

uniform float uTime;

varying float vTemp;
varying vec3 vNormal;

void main() {
  vTemp = aInstanceTemp;

  if (aInstanceScale <= 0.00001 || aInstanceTemp <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  float speed = length(aInstanceVel);
  vec3 dir = speed > 0.0001 ? aInstanceVel / speed : vec3(0.0, 1.0, 0.0);
  vec3 ref = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 right = normalize(cross(ref, dir));
  vec3 up = cross(dir, right);

  // Tumble local shard & stretch slightly along tangential ejection vector
  float ang = aInstanceSpin + uTime * (1.5 + fract(aInstanceSpin) * 3.0);
  float c = cos(ang);
  float s = sin(ang);
  vec3 tumbledPos = vec3(
    position.x * c - position.z * s,
    position.y,
    position.x * s + position.z * c
  );
  vec3 tumbledNorm = vec3(
    normal.x * c - normal.z * s,
    normal.y,
    normal.x * s + normal.z * c
  );

  float stretch = 1.0 + clamp(speed * 2.4, 0.0, 2.8);
  vec3 localScaled = vec3(
    tumbledPos.x * aInstanceScale,
    tumbledPos.y * aInstanceScale * stretch,
    tumbledPos.z * aInstanceScale
  );

  vec3 worldOffset = right * localScaled.x + dir * localScaled.y + up * localScaled.z;
  vec3 objPos = aInstancePos + worldOffset;

  vNormal = normalize(right * tumbledNorm.x + dir * tumbledNorm.y + up * tumbledNorm.z);
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(objPos, 1.0);
}
`;

const BREAKUP_FRAGMENT_SHADER = /* glsl */ `
varying float vTemp;
varying vec3 vNormal;

vec3 breakupBlackbody(float tempK) {
  float t = clamp(tempK, 700.0, 10000.0) / 100.0;
  vec3 col;
  col.r = t <= 66.0 ? 1.0 : clamp(1.2929 * pow(t - 60.0, -0.1332), 0.0, 1.0);
  col.g = t <= 66.0
    ? clamp(0.3901 * log(max(t, 1.0)) - 0.6318, 0.0, 1.0)
    : clamp(1.1299 * pow(t - 60.0, -0.0755), 0.0, 1.0);
  col.b = t >= 66.0
    ? 1.0
    : (t <= 19.0 ? 0.0 : clamp(0.5432 * log(t - 10.0) - 1.1963, 0.0, 1.0));
  return pow(col, vec3(2.0));
}

void main() {
  float glow = smoothstep(700.0, 3100.0, vTemp);
  vec3 moltenCol = breakupBlackbody(clamp(vTemp, 900.0, 3200.0)) * (0.65 + glow * 0.95);
  vec3 crustRock = vec3(0.20, 0.17, 0.15) * (0.45 + 0.55 * max(vNormal.y, 0.0));
  vec3 finalCol = mix(crustRock, moltenCol, clamp(glow * 0.95, 0.0, 1.0));
  gl_FragColor = vec4(finalCol, 1.0);
}
`;

/**
 * GPU-Instanced Equatorial Centrifugal Breakup Ring/Spray (~2,500 fragments).
 * Ejects glowing crust and urban debris tangentially off the equator whenever
 * RotationLabState.criticalBreakupActive is true.
 */
export class CentrifugalBreakupSystem {
  public readonly mesh: THREE.Mesh;

  private readonly maxCount = FRAGMENT_COUNT;
  private writeCursor = 0;
  private spawnAccumulator = 0;

  private px: Float32Array;
  private py: Float32Array;
  private pz: Float32Array;
  private vx: Float32Array;
  private vy: Float32Array;
  private vz: Float32Array;
  private temp: Float32Array;
  private baseScale: Float32Array;
  private life: Float32Array;
  private maxLife: Float32Array;

  private gpuPos: Float32Array;
  private gpuVel: Float32Array;
  private gpuTemp: Float32Array;
  private gpuScale: Float32Array;
  private gpuSpin: Float32Array;

  private posAttr: THREE.InstancedBufferAttribute;
  private velAttr: THREE.InstancedBufferAttribute;
  private tempAttr: THREE.InstancedBufferAttribute;
  private scaleAttr: THREE.InstancedBufferAttribute;
  private spinAttr: THREE.InstancedBufferAttribute;

  private geom: THREE.InstancedBufferGeometry;
  private mat: THREE.ShaderMaterial;

  constructor() {
    this.px = new Float32Array(this.maxCount);
    this.py = new Float32Array(this.maxCount);
    this.pz = new Float32Array(this.maxCount);
    this.vx = new Float32Array(this.maxCount);
    this.vy = new Float32Array(this.maxCount);
    this.vz = new Float32Array(this.maxCount);
    this.temp = new Float32Array(this.maxCount);
    this.baseScale = new Float32Array(this.maxCount);
    this.life = new Float32Array(this.maxCount);
    this.maxLife = new Float32Array(this.maxCount);

    this.gpuPos = new Float32Array(this.maxCount * 3);
    this.gpuVel = new Float32Array(this.maxCount * 3);
    this.gpuTemp = new Float32Array(this.maxCount);
    this.gpuScale = new Float32Array(this.maxCount);
    this.gpuSpin = new Float32Array(this.maxCount);

    const baseGeom = new THREE.DodecahedronGeometry(1.0, 0);
    this.geom = new THREE.InstancedBufferGeometry();
    this.geom.index = baseGeom.index ? baseGeom.index.clone() : null;
    this.geom.attributes.position = baseGeom.attributes.position.clone();
    this.geom.attributes.normal = baseGeom.attributes.normal.clone();
    baseGeom.dispose();
    this.geom.instanceCount = this.maxCount;

    this.posAttr = new THREE.InstancedBufferAttribute(this.gpuPos, 3);
    this.velAttr = new THREE.InstancedBufferAttribute(this.gpuVel, 3);
    this.tempAttr = new THREE.InstancedBufferAttribute(this.gpuTemp, 1);
    this.scaleAttr = new THREE.InstancedBufferAttribute(this.gpuScale, 1);
    this.spinAttr = new THREE.InstancedBufferAttribute(this.gpuSpin, 1);

    this.posAttr.setUsage(THREE.DynamicDrawUsage);
    this.velAttr.setUsage(THREE.DynamicDrawUsage);
    this.tempAttr.setUsage(THREE.DynamicDrawUsage);
    this.scaleAttr.setUsage(THREE.DynamicDrawUsage);

    this.geom.setAttribute('aInstancePos', this.posAttr);
    this.geom.setAttribute('aInstanceVel', this.velAttr);
    this.geom.setAttribute('aInstanceTemp', this.tempAttr);
    this.geom.setAttribute('aInstanceScale', this.scaleAttr);
    this.geom.setAttribute('aInstanceSpin', this.spinAttr);

    this.mat = new THREE.ShaderMaterial({
      vertexShader: BREAKUP_VERTEX_SHADER,
      fragmentShader: BREAKUP_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
      },
      transparent: false,
      depthWrite: true,
    });

    this.mesh = new THREE.Mesh(this.geom, this.mat);
    this.mesh.frustumCulled = false;
  }

  public update(dt: number, elapsedTime: number, state: RotationLabState): void {
    this.mat.uniforms.uTime.value = elapsedTime;
    if (dt <= 0) return;

    const safeDt = Math.min(dt, 0.05);

    // 1. Spawn tangential equatorial crust/debris fragments during critical breakup
    if (state.criticalBreakupActive) {
      const excessG = Math.max(0.05, -state.effectiveGravityG);
      const spawnRate = Math.min(900, 180 + excessG * 210);
      this.spawnAccumulator += spawnRate * safeDt;
      const toSpawn = Math.floor(this.spawnAccumulator);
      if (toSpawn > 0) {
        this.spawnAccumulator -= toSpawn;
        this.spawnEquatorialFragments(toSpawn, state, excessG);
      }
    } else {
      this.spawnAccumulator = 0;
    }

    // 2. Integrate active debris fragments (zero allocations)
    const gravPull = Math.max(0.0, state.effectiveGravityG) * 0.18;
    const eqScale = 1.0 + Math.min(0.45, state.oblateFlattening) * 0.44;
    let anyActive = false;

    for (let i = 0; i < this.maxCount; i++) {
      let l = this.life[i];
      if (l <= 0) {
        if (this.gpuScale[i] !== 0) {
          this.gpuScale[i] = 0;
        }
        continue;
      }

      anyActive = true;
      l -= safeDt;
      this.life[i] = l;

      let x = this.px[i];
      let y = this.py[i];
      let z = this.pz[i];
      let vx = this.vx[i];
      let vy = this.vy[i];
      let vz = this.vz[i];

      const r2 = x * x + y * y + z * z;
      const r = Math.sqrt(r2) || 1;

      if (gravPull > 0.001) {
        const invR3 = -gravPull / (r2 * r + 1e-5);
        vx += x * invR3 * safeDt;
        vy += y * invR3 * safeDt;
        vz += z * invR3 * safeDt;
      } else {
        // Outward centrifugal shear decays smoothly with radial distance
        const outwardBoost = Math.min(0.18, -state.effectiveGravityG * 0.03) / (r2 + 0.4);
        vx += (x / r) * outwardBoost * safeDt;
        vz += (z / r) * outwardBoost * safeDt;
      }

      x += vx * safeDt;
      y += vy * safeDt;
      z += vz * safeDt;

      // Collide back into deformed sphere if gravity recovers
      if (r < eqScale * 0.96 && gravPull > 0.02) {
        l = 0;
        this.life[i] = 0;
      }

      this.px[i] = x;
      this.py[i] = y;
      this.pz[i] = z;
      this.vx[i] = vx;
      this.vy[i] = vy;
      this.vz[i] = vz;

      const t = Math.max(680, this.temp[i] - 165 * safeDt);
      this.temp[i] = t;

      const i3 = i * 3;
      this.gpuPos[i3] = x;
      this.gpuPos[i3 + 1] = y;
      this.gpuPos[i3 + 2] = z;
      this.gpuVel[i3] = vx;
      this.gpuVel[i3 + 1] = vy;
      this.gpuVel[i3 + 2] = vz;
      this.gpuTemp[i] = t;

      const lifeFrac = l > 0 ? l / (this.maxLife[i] || 1) : 0;
      const fade = lifeFrac < 0.2 ? lifeFrac / 0.2 : 1.0;
      this.gpuScale[i] = this.baseScale[i] * fade;
    }

    if (anyActive || state.criticalBreakupActive) {
      this.posAttr.needsUpdate = true;
      this.velAttr.needsUpdate = true;
      this.tempAttr.needsUpdate = true;
      this.scaleAttr.needsUpdate = true;
    }
  }

  public reset(): void {
    this.life.fill(0);
    this.gpuScale.fill(0);
    this.gpuTemp.fill(0);
    this.scaleAttr.needsUpdate = true;
    this.tempAttr.needsUpdate = true;
    this.writeCursor = 0;
    this.spawnAccumulator = 0;
  }

  public dispose(): void {
    this.geom.dispose();
    this.mat.dispose();
  }

  private spawnEquatorialFragments(
    count: number,
    state: RotationLabState,
    excessG: number
  ): void {
    const f = Math.min(0.45, state.oblateFlattening);
    const eqScale = 1.0 + f * 0.44;
    const poleScale = 1.0 - f * 0.62;

    const baseTanSpeed = 0.30 + Math.min(0.95, Math.max(0, state.spinMultiplier - 17.0) * 0.025);
    const baseRadSpeed = 0.06 + Math.min(0.36, excessG * 0.048);

    const spawnCap = Math.min(count, this.maxCount);
    let spinDirty = false;

    for (let k = 0; k < spawnCap; k++) {
      const idx = this.writeCursor;
      this.writeCursor = (this.writeCursor + 1) % this.maxCount;

      // Concentrate fragment shedding along the bulging equatorial belt
      const lat = (Math.random() + Math.random() - 1.0) * 0.24;
      const lon = Math.random() * Math.PI * 2;
      const cosLat = Math.cos(lat);
      const sinLat = Math.sin(lat);
      const cosLon = Math.cos(lon);
      const sinLon = Math.sin(lon);

      const nx = cosLat * cosLon;
      const ny = sinLat;
      const nz = cosLat * sinLon;

      const x = nx * eqScale * 1.006;
      const y = ny * poleScale * 1.006;
      const z = nz * eqScale * 1.006;

      // Prograde tangential direction around +Y: omega x r = (nz, 0, -nx)
      const tanSpeed = baseTanSpeed * (0.75 + Math.random() * 0.65);
      const radSpeed = baseRadSpeed * (0.55 + Math.random() * 1.15);

      this.px[idx] = x;
      this.py[idx] = y;
      this.pz[idx] = z;

      this.vx[idx] = nz * tanSpeed + nx * radSpeed;
      this.vy[idx] = ny * radSpeed * 0.45 + (Math.random() - 0.5) * 0.07;
      this.vz[idx] = -nx * tanSpeed + nz * radSpeed;

      this.temp[idx] = 1450 + Math.random() * 2050;
      this.baseScale[idx] = 0.005 + Math.pow(Math.random(), 2.0) * 0.017;
      const lifeSec = 4.2 + Math.random() * 6.0;
      this.maxLife[idx] = lifeSec;
      this.life[idx] = lifeSec;
      this.gpuSpin[idx] = Math.random() * Math.PI * 2;
      spinDirty = true;

      const i3 = idx * 3;
      this.gpuPos[i3] = x;
      this.gpuPos[i3 + 1] = y;
      this.gpuPos[i3 + 2] = z;
      this.gpuVel[i3] = this.vx[idx];
      this.gpuVel[i3 + 1] = this.vy[idx];
      this.gpuVel[i3 + 2] = this.vz[idx];
      this.gpuTemp[idx] = this.temp[idx];
      this.gpuScale[idx] = this.baseScale[idx];
    }

    if (spinDirty) {
      this.spinAttr.needsUpdate = true;
    }
  }
}
