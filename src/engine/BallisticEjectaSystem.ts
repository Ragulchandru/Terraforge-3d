import * as THREE from 'three';
import { QualityTier } from '../types/simulation';

const MAX_COUNTS: Record<QualityTier, number> = {
  balanced: 22000,
  high: 32000,
  ultra: 40000,
};

const EJECTA_VERTEX_SHADER = /* glsl */ `
attribute vec3 aInstancePos;
attribute vec3 aInstanceVel;
attribute float aInstanceTemp;
attribute float aInstanceScale;

varying float vTemp;
varying float vSpeed;
varying vec3 vNormal;

void main() {
  vTemp = aInstanceTemp;
  float speed = length(aInstanceVel);
  vSpeed = speed;

  if (aInstanceScale <= 0.00001 || aInstanceTemp <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  // Orient shard along velocity vector & stretch into meteor streak at high speed
  vec3 dir = speed > 0.0001 ? aInstanceVel / speed : vec3(0.0, 1.0, 0.0);
  vec3 ref = abs(dir.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 right = normalize(cross(ref, dir));
  vec3 up = cross(dir, right);

  float stretch = 1.0 + clamp(speed * 5.2, 0.0, 3.6);
  vec3 localScaled = vec3(position.x * aInstanceScale, position.y * aInstanceScale * stretch, position.z * aInstanceScale);
  vec3 worldOffset = right * localScaled.x + dir * localScaled.y + up * localScaled.z;
  vec3 worldPos = aInstancePos + worldOffset;

  vNormal = normalize(right * normal.x + dir * normal.y + up * normal.z);
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(worldPos, 1.0);
}
`;

const EJECTA_FRAGMENT_SHADER = /* glsl */ `
varying float vTemp;
varying float vSpeed;
varying vec3 vNormal;

vec3 blackbody(float tempK) {
  float t = clamp(tempK, 700.0, 10000.0) / 100.0;
  vec3 col;
  col.r = t <= 66.0 ? 1.0 : clamp(1.2929 * pow(t - 60.0, -0.1332), 0.0, 1.0);
  col.g = t <= 66.0 ? clamp(0.3901 * log(max(t, 1.0)) - 0.6318, 0.0, 1.0) : clamp(1.1299 * pow(t - 60.0, -0.0755), 0.0, 1.0);
  col.b = t >= 66.0 ? 1.0 : (t <= 19.0 ? 0.0 : clamp(0.5432 * log(t - 10.0) - 1.1963, 0.0, 1.0));
  return pow(col, vec3(2.0));
}

void main() {
  float glow = smoothstep(550.0, 3400.0, vTemp);
  vec3 hotCol = blackbody(clamp(vTemp, 900.0, 3200.0)) * (0.48 + glow * 0.55);
  vec3 coolRock = vec3(0.22, 0.19, 0.17) * (0.4 + 0.6 * max(vNormal.y, 0.0));
  vec3 finalCol = mix(coolRock, hotCol, clamp(glow * 0.95, 0.0, 1.0));
  gl_FragColor = vec4(finalCol, 1.0);
}
`;

/**
 * GPU-Instanced Ballistic Ejecta Curtain (22k - 40k particles)
 * Integrates true spherical Newtonian gravity (a = -GM r / |r|^3) + atmospheric re-entry heating!
 */
export class BallisticEjectaSystem {
  public mesh: THREE.Mesh;
  private maxCount: number;
  private tierCapCount: number;
  private dynamicScale = 1.0;
  private writeCursor = 0;

  // Structure-of-Arrays (SoA) TypedArrays for high-speed Symplectic Verlet integration
  private px: Float32Array;
  private py: Float32Array;
  private pz: Float32Array;
  private vx: Float32Array;
  private vy: Float32Array;
  private vz: Float32Array;
  private temp: Float32Array;
  private scale: Float32Array;
  private life: Float32Array;
  private maxLife: Float32Array;

  // Interleaved/flat GPU attributes
  private gpuPos: Float32Array;
  private gpuVel: Float32Array;
  private gpuTemp: Float32Array;
  private gpuScale: Float32Array;

  private posAttr: THREE.InstancedBufferAttribute;
  private velAttr: THREE.InstancedBufferAttribute;
  private tempAttr: THREE.InstancedBufferAttribute;
  private scaleAttr: THREE.InstancedBufferAttribute;

  private geom: THREE.InstancedBufferGeometry;
  private mat: THREE.ShaderMaterial;

  // Normalized planetary GM in planet-radius^3 / sim-sec^2
  private mu = 0.24;

  constructor(quality: QualityTier) {
    this.maxCount = MAX_COUNTS[quality];
    this.tierCapCount = this.maxCount;

    this.px = new Float32Array(this.maxCount);
    this.py = new Float32Array(this.maxCount);
    this.pz = new Float32Array(this.maxCount);
    this.vx = new Float32Array(this.maxCount);
    this.vy = new Float32Array(this.maxCount);
    this.vz = new Float32Array(this.maxCount);
    this.temp = new Float32Array(this.maxCount);
    this.scale = new Float32Array(this.maxCount);
    this.life = new Float32Array(this.maxCount);
    this.maxLife = new Float32Array(this.maxCount);

    this.gpuPos = new Float32Array(this.maxCount * 3);
    this.gpuVel = new Float32Array(this.maxCount * 3);
    this.gpuTemp = new Float32Array(this.maxCount);
    this.gpuScale = new Float32Array(this.maxCount);

    const baseGeom = new THREE.OctahedronGeometry(1.0, 0);
    this.geom = new THREE.InstancedBufferGeometry();
    this.geom.index = baseGeom.index;
    this.geom.attributes.position = baseGeom.attributes.position;
    this.geom.attributes.normal = baseGeom.attributes.normal;
    this.geom.instanceCount = this.maxCount;

    this.posAttr = new THREE.InstancedBufferAttribute(this.gpuPos, 3);
    this.velAttr = new THREE.InstancedBufferAttribute(this.gpuVel, 3);
    this.tempAttr = new THREE.InstancedBufferAttribute(this.gpuTemp, 1);
    this.scaleAttr = new THREE.InstancedBufferAttribute(this.gpuScale, 1);

    this.posAttr.setUsage(THREE.DynamicDrawUsage);
    this.velAttr.setUsage(THREE.DynamicDrawUsage);
    this.tempAttr.setUsage(THREE.DynamicDrawUsage);
    this.scaleAttr.setUsage(THREE.DynamicDrawUsage);

    this.geom.setAttribute('aInstancePos', this.posAttr);
    this.geom.setAttribute('aInstanceVel', this.velAttr);
    this.geom.setAttribute('aInstanceTemp', this.tempAttr);
    this.geom.setAttribute('aInstanceScale', this.scaleAttr);

    this.mat = new THREE.ShaderMaterial({
      vertexShader: EJECTA_VERTEX_SHADER,
      fragmentShader: EJECTA_FRAGMENT_SHADER,
      transparent: false,
      depthWrite: true,
    });

    this.mesh = new THREE.Mesh(this.geom, this.mat);
    this.mesh.frustumCulled = false;
  }

  public setQuality(quality: QualityTier): void {
    this.tierCapCount = Math.min(MAX_COUNTS[quality], this.maxCount);
    this.geom.instanceCount = Math.max(2000, Math.floor(this.tierCapCount * this.dynamicScale));
  }

  public setDynamicBudgetScale(scale: number): void {
    const clamped = Math.max(0.35, Math.min(1.0, scale));
    if (Math.abs(clamped - this.dynamicScale) < 0.03) return;
    this.dynamicScale = clamped;
    this.geom.instanceCount = Math.max(2000, Math.floor(this.tierCapCount * clamped));
  }

  public reset(): void {
    this.life.fill(0);
    this.gpuScale.fill(0);
    this.gpuTemp.fill(0);
    this.scaleAttr.needsUpdate = true;
    this.tempAttr.needsUpdate = true;
    this.writeCursor = 0;
  }

  /**
   * Spawns a physically accurate conical ejecta curtain (asymmetric downrange fan for oblique impacts).
   */
  public spawnEjectaCurtain(opts: {
    originDir: THREE.Vector3;
    downrangeDir: THREE.Vector3;
    obliqueFactor: number; // 0 = vertical, 1 = grazing
    count: number;
    minSpeed: number;
    maxSpeed: number;
    baseScale: number;
    peakTempK: number;
    craterRadiusRad: number;
    isShatter?: boolean;
  }): void {
    const n = opts.originDir.clone().normalize();
    const d = opts.downrangeDir.clone().normalize();
    const side = new THREE.Vector3().crossVectors(n, d).normalize();

    const activeCap = this.geom.instanceCount;
    const spawnTotal = Math.min(opts.count, activeCap);

    for (let i = 0; i < spawnTotal; i++) {
      const idx = this.writeCursor;
      this.writeCursor = (this.writeCursor + 1) % activeCap;

      // Bias azimuth toward downrange direction for oblique impacts!
      let az = Math.random() * Math.PI * 2;
      if (opts.obliqueFactor > 0.05) {
        const bias = (Math.random() - 0.5) * Math.PI * (1.85 - opts.obliqueFactor * 1.15);
        if (Math.random() < 0.72 * opts.obliqueFactor + 0.15) {
          az = bias; // Concentrate into downrange butterfly/fan ejecta curtain
        }
      }

      const cosA = Math.cos(az);
      const sinA = Math.sin(az);
      const radialDirX = d.x * cosA + side.x * sinA;
      const radialDirY = d.y * cosA + side.y * sinA;
      const radialDirZ = d.z * cosA + side.z * sinA;

      // Spawn along crater excavation collar
      const ringOffset = opts.craterRadiusRad * (0.25 + 0.75 * Math.random());
      const sx = n.x + radialDirX * ringOffset;
      const sy = n.y + radialDirY * ringOffset;
      const sz = n.z + radialDirZ * ringOffset;
      const sLen = Math.hypot(sx, sy, sz) || 1;
      const alt = 1.006 + Math.random() * 0.008;

      this.px[idx] = (sx / sLen) * alt;
      this.py[idx] = (sy / sLen) * alt;
      this.pz[idx] = (sz / sLen) * alt;

      // Ejecta cone elevation angle (~35-58 degrees from local horizontal, lower downrange for oblique)
      const elevAngle = opts.isShatter
        ? (0.1 + Math.random() * 1.1)
        : (0.48 + Math.random() * 0.55 - opts.obliqueFactor * 0.22 * Math.max(0, cosA));
      const sinE = Math.sin(elevAngle);
      const cosE = Math.cos(elevAngle);

      // Power-law velocity distribution (Housen & Holsapple: many slow rim fragments, fewer hypersonic)
      const u = Math.random();
      const speed =
        opts.minSpeed + (opts.maxSpeed - opts.minSpeed) * Math.pow(u, 2.1) * (1.0 + 0.45 * opts.obliqueFactor * Math.max(0, cosA));

      this.vx[idx] = (n.x * sinE + radialDirX * cosE) * speed;
      this.vy[idx] = (n.y * sinE + radialDirY * cosE) * speed;
      this.vz[idx] = (n.z * sinE + radialDirZ * cosE) * speed;

      this.temp[idx] = opts.peakTempK * (0.45 + 0.75 * Math.random());
      this.scale[idx] = opts.baseScale * (0.45 + 1.15 * Math.pow(Math.random(), 2.0));
      this.maxLife[idx] = 18.0 + Math.random() * 48.0;
      this.life[idx] = this.maxLife[idx];
    }
  }

  public step(dt: number, planetGravityRatio: number, atmoDensity: number): number {
    if (dt <= 0) return 0;

    const mu = this.mu * Math.max(0.15, planetGravityRatio);
    const activeCap = this.geom.instanceCount;
    const subDt = Math.min(dt, 0.05);
    let reentryCount = 0;

    for (let i = 0; i < activeCap; i++) {
      let l = this.life[i];
      if (l <= 0) {
        this.gpuScale[i] = 0;
        continue;
      }

      l -= subDt;
      let x = this.px[i];
      let y = this.py[i];
      let z = this.pz[i];
      let vx = this.vx[i];
      let vy = this.vy[i];
      let vz = this.vz[i];

      const r2 = x * x + y * y + z * z;
      const r = Math.sqrt(r2);

      // Symplectic Newtonian gravity: a = -GM * r / |r|^3
      const invR3 = -mu / (r2 * r + 1e-6);
      vx += x * invR3 * subDt;
      vy += y * invR3 * subDt;
      vz += z * invR3 * subDt;

      // Atmospheric drag & re-entry ablation heating when descending through upper atmosphere
      let t = this.temp[i];
      t = Math.max(400, t - 260 * subDt);

      if (atmoDensity > 0.02 && r < 1.045) {
        const radialVel = (x * vx + y * vy + z * vz) / (r + 1e-5);
        const speed = Math.hypot(vx, vy, vz);
        if (radialVel < -0.02 && speed > 0.14) {
          // Re-entry meteor shower flare!
          const atmoFactor = Math.exp(-(r - 1.0) / 0.015) * atmoDensity;
          t = Math.min(6200, t + speed * atmoFactor * 8500 * subDt);
          const drag = Math.max(0.2, 1.0 - atmoFactor * 1.4 * subDt);
          vx *= drag;
          vy *= drag;
          vz *= drag;
          reentryCount++;
        }
      }

      x += vx * subDt;
      y += vy * subDt;
      z += vz * subDt;

      const newR = Math.hypot(x, y, z);
      if (newR <= 1.001) {
        // Impacted surface -> brief flash & extinguish
        l = 0;
        this.gpuScale[i] = 0;
      } else {
        this.px[i] = x;
        this.py[i] = y;
        this.pz[i] = z;
        this.vx[i] = vx;
        this.vy[i] = vy;
        this.vz[i] = vz;
        this.temp[i] = t;

        const fade = l < 1.5 ? l / 1.5 : 1.0;
        const i3 = i * 3;
        this.gpuPos[i3] = x;
        this.gpuPos[i3 + 1] = y;
        this.gpuPos[i3 + 2] = z;
        this.gpuVel[i3] = vx;
        this.gpuVel[i3 + 1] = vy;
        this.gpuVel[i3 + 2] = vz;
        this.gpuTemp[i] = t;
        this.gpuScale[i] = this.scale[i] * fade;
      }
      this.life[i] = l;
    }

    this.posAttr.needsUpdate = true;
    this.velAttr.needsUpdate = true;
    this.tempAttr.needsUpdate = true;
    this.scaleAttr.needsUpdate = true;

    return reentryCount;
  }

  public dispose(): void {
    this.geom.dispose();
    this.mat.dispose();
  }
}
