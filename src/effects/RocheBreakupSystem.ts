import * as THREE from 'three';
import { PLANET_PRESETS } from '../config/presets';
import { NOISE_GLSL } from '../shaders/noise.glsl';
import { dirToLatLon, latLonToDir } from '../physics/terrainSampler';
import { computeRocheLimitKm } from '../physics/exoticImpactors';
import { PlanetPresetId } from '../types/simulation';
import { SimulationEventBus } from '../types/v2Contracts';

const JOULES_PER_MEGATON = 4.184e15;

export interface RocheCollapseOptions {
  planetId?: PlanetPresetId;
  bodyDiameterMeters?: number;
  bodyDensityKgM3?: number;
  initialOrbitRadiusNormalized?: number;
  inclinationDeg?: number;
  targetLat?: number;
  targetLon?: number;
  durationSec?: number;
  rocheLimitNormalized?: number;
}

export interface RocheImpactHit {
  localDir: THREE.Vector3;
  lat: number;
  lon: number;
  energyMegatons: number;
}

const INTACT_ROGUE_VERT = /* glsl */ `
${NOISE_GLSL}

uniform float uTidalStretch;
varying vec3 vLocalDir;
varying vec3 vObjNormal;
varying vec3 vWorldPos;

void main() {
  vec3 d = normalize(position);
  float crag = fbm(d * 2.5 + vec3(3.1), 3) * 0.06;
  // +Y points radially toward Earth center so tidal elongation bulges along Y
  vec3 stretch = vec3(1.0 - uTidalStretch * 0.18, 1.0 + uTidalStretch * 0.48, 1.0 - uTidalStretch * 0.18);
  vec3 pos = d * (1.0 + crag) * stretch;

  vLocalDir = d;
  vObjNormal = normalize(mat3(modelMatrix) * (d / stretch));
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const INTACT_ROGUE_FRAG = /* glsl */ `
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
  float mare = fbm(d * 2.4 + vec3(1.7), 4) * 0.5 + 0.5;
  vec3 crust = mix(vec3(0.15, 0.13, 0.14), vec3(0.42, 0.37, 0.35), mare);
  vec3 col = crust * (0.08 + 1.15 * diff);

  float rifts = ridgedFbm(d * 4.8 + vec3(uTime * 0.05), 4);
  float threshold = mix(0.68, 0.38, clamp(uStress, 0.0, 1.0));
  float magmaMask = smoothstep(threshold, threshold + 0.16, rifts);
  float tempK = mix(1250.0, 3300.0, uStress) * (0.85 + 0.35 * magmaMask);
  col += blackbodyColor(tempK) * magmaMask * (0.65 + 1.25 * uStress);

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  col += vec3(1.0, 0.36, 0.1) * fresnel * (0.2 + 0.85 * uStress);

  gl_FragColor = vec4(col, 1.0);
}
`;

const FRAGMENT_VERT = /* glsl */ `
${NOISE_GLSL}

attribute vec4 aFragData; // x = tempK, y = seed, z = glowBoost, w = active

varying vec3 vLocalDir;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying float vTempK;
varying float vSeed;
varying float vGlowBoost;

void main() {
  if (aFragData.w < 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  vec3 d = normalize(position);
  float n = snoise(d * 2.4 + vec3(aFragData.y * 17.3));
  vec3 jagged = d * (0.85 + 0.35 * n);

  #ifdef USE_INSTANCING
    mat4 instMat = instanceMatrix;
  #else
    mat4 instMat = mat4(1.0);
  #endif

  vec4 localWorld = instMat * vec4(jagged, 1.0);
  vec4 wp = modelMatrix * localWorld;

  vLocalDir = d;
  vWorldNormal = normalize(mat3(modelMatrix) * mat3(instMat) * d);
  vWorldPos = wp.xyz;
  vTempK = aFragData.x;
  vSeed = aFragData.y;
  vGlowBoost = aFragData.z;

  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const FRAGMENT_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform vec3 uSunDir;

varying vec3 vLocalDir;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying float vTempK;
varying float vSeed;
varying float vGlowBoost;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 L = normalize(uSunDir);
  float diff = max(dot(N, L), 0.0);

  float crustNoise = snoise(vLocalDir * 4.5 + vec3(vSeed * 11.0)) * 0.5 + 0.5;
  vec3 basalt = mix(vec3(0.11, 0.09, 0.09), vec3(0.30, 0.25, 0.23), crustNoise);
  vec3 col = basalt * (0.1 + 1.1 * diff);

  float fissure = 1.0 - abs(snoise(vLocalDir * 3.8 + vec3(vSeed * 5.0)));
  float heatMask = mix(smoothstep(0.35, 0.85, fissure), 1.0, clamp(vGlowBoost, 0.0, 1.0));
  if (vTempK > 780.0) {
    col += blackbodyColor(vTempK) * (0.4 + 0.9 * heatMask);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;

const ROCHE_RING_GUIDE_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const ROCHE_RING_GUIDE_FRAG = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform float uFlash;
varying vec2 vUv;

void main() {
  if (uOpacity <= 0.005) discard;
  float dash = smoothstep(0.35, 0.65, sin(vUv.x * 180.0 - uTime * 3.5) * 0.5 + 0.5);
  vec3 baseCol = mix(vec3(1.0, 0.32, 0.12), vec3(1.0, 0.88, 0.62), uFlash);
  float alpha = (0.25 + 0.75 * dash) * uOpacity * (1.0 + uFlash * 1.4);
  gl_FragColor = vec4(baseCol * alpha * 1.4, clamp(alpha, 0.0, 0.9));
}
`;

export class RocheBreakupSystem {
  public readonly group: THREE.Group;

  private static readonly FRAGMENT_COUNT = 4500;
  private static readonly MAX_HITS_PER_FRAME = 32;

  private eventBus?: SimulationEventBus;

  // Intact approaching rogue planetoid
  private readonly intactMesh: THREE.Mesh;
  private readonly intactMat: THREE.ShaderMaterial;

  // Glowing Roche limit orbital guide ring
  private readonly rocheRingMesh: THREE.Mesh;
  private readonly rocheRingMat: THREE.ShaderMaterial;

  // 3,200 GPU-instanced molten fragments
  private readonly fragmentsMesh: THREE.InstancedMesh;
  private readonly fragmentsMat: THREE.ShaderMaterial;
  private readonly fragDataArray: Float32Array; // vec4 per fragment
  private readonly fragDataAttr: THREE.InstancedBufferAttribute;

  // Typed arrays for zero-GC fragment orbital kinematics
  private readonly fragRadius: Float32Array;
  private readonly fragAngle: Float32Array;
  private readonly fragInc: Float32Array;
  private readonly fragPhaseY: Float32Array;
  private readonly fragOmegaScale: Float32Array;
  private readonly fragDecayRate: Float32Array;
  private readonly fragDeorbitDelay: Float32Array;
  private readonly fragScale: Float32Array;
  private readonly fragSpinSpeed: Float32Array;
  private readonly fragBaseTempK: Float32Array;
  private readonly fragEnergyMt: Float32Array;
  private readonly fragIsMajor: Uint8Array;
  private readonly fragAlive: Uint8Array;

  // Simulation state
  private active = false;
  private broken = false;
  private elapsedSec = 0;
  private durationSec = 18;
  private planetId: PlanetPresetId = 'earth';
  private rocheLimitKm = 18400;
  private rocheLimitNorm = 2.15;
  private initialOrbitNorm = 3.8;
  private bodyVisualRadius = 0.24;
  private currentOrbitRadius = 3.8;
  private currentOrbitAngle = 0;
  private totalBodyEnergyMt = 1e11;
  private ringFlash = 0;
  private sunLocalDir = new THREE.Vector3(1, 0.2, 0.4).normalize();

  // Orbital plane basis in planet-local space
  private readonly orbitU = new THREE.Vector3(1, 0, 0);
  private readonly orbitV = new THREE.Vector3(0, 0, 1);
  private readonly orbitNormal = new THREE.Vector3(0, 1, 0);
  private readonly orbitQuat = new THREE.Quaternion();

  // Reusable scratch objects (zero per-frame heap allocations)
  private readonly scratchPos = new THREE.Vector3();
  private readonly scratchDir = new THREE.Vector3();
  private readonly scratchScale = new THREE.Vector3();
  private readonly scratchQuat = new THREE.Quaternion();
  private readonly scratchEuler = new THREE.Euler();
  private readonly scratchMat4 = new THREE.Matrix4();
  private readonly scratchUpY = new THREE.Vector3(0, 1, 0);
  private readonly scratchRefAxis = new THREE.Vector3();

  // Pre-allocated impact hit return pool
  private readonly hitPool: RocheImpactHit[] = [];
  private readonly frameHits: RocheImpactHit[] = [];

  constructor(eventBus?: SimulationEventBus) {
    this.eventBus = eventBus;
    this.group = new THREE.Group();
    this.group.visible = false;

    for (let i = 0; i < RocheBreakupSystem.MAX_HITS_PER_FRAME; i++) {
      this.hitPool.push({
        localDir: new THREE.Vector3(),
        lat: 0,
        lon: 0,
        energyMegatons: 0,
      });
    }

    // 1. Intact rogue body mesh
    const intactGeom = new THREE.IcosahedronGeometry(1.0, 4);
    this.intactMat = new THREE.ShaderMaterial({
      vertexShader: INTACT_ROGUE_VERT,
      fragmentShader: INTACT_ROGUE_FRAG,
      uniforms: {
        uSunDir: { value: new THREE.Vector3(1, 0.2, 0.4).normalize() },
        uTime: { value: 0 },
        uStress: { value: 0.2 },
        uTidalStretch: { value: 0.05 },
      },
    });
    this.intactMesh = new THREE.Mesh(intactGeom, this.intactMat);
    this.intactMesh.frustumCulled = false;
    this.group.add(this.intactMesh);

    // 2. Roche limit orbital guide ring
    const ringGeom = new THREE.TorusGeometry(1.0, 0.008, 8, 128);
    ringGeom.rotateX(Math.PI / 2);
    this.rocheRingMat = new THREE.ShaderMaterial({
      vertexShader: ROCHE_RING_GUIDE_VERT,
      fragmentShader: ROCHE_RING_GUIDE_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uFlash: { value: 0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.rocheRingMesh = new THREE.Mesh(ringGeom, this.rocheRingMat);
    this.rocheRingMesh.frustumCulled = false;
    this.group.add(this.rocheRingMesh);

    // 3. 4,500 GPU-instanced tumbling 3D molten rock debris fragments
    const count = RocheBreakupSystem.FRAGMENT_COUNT;
    const fragGeom = new THREE.DodecahedronGeometry(1.0, 0);
    this.fragDataArray = new Float32Array(count * 4);
    this.fragDataAttr = new THREE.InstancedBufferAttribute(this.fragDataArray, 4);
    this.fragDataAttr.setUsage(THREE.DynamicDrawUsage);
    fragGeom.setAttribute('aFragData', this.fragDataAttr);

    this.fragmentsMat = new THREE.ShaderMaterial({
      vertexShader: FRAGMENT_VERT,
      fragmentShader: FRAGMENT_FRAG,
      uniforms: {
        uSunDir: { value: new THREE.Vector3(1, 0.2, 0.4).normalize() },
      },
    });

    this.fragmentsMesh = new THREE.InstancedMesh(fragGeom, this.fragmentsMat, count);
    this.fragmentsMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.fragmentsMesh.frustumCulled = false;
    this.fragmentsMesh.visible = false;
    this.group.add(this.fragmentsMesh);

    this.fragRadius = new Float32Array(count);
    this.fragAngle = new Float32Array(count);
    this.fragInc = new Float32Array(count);
    this.fragPhaseY = new Float32Array(count);
    this.fragOmegaScale = new Float32Array(count);
    this.fragDecayRate = new Float32Array(count);
    this.fragDeorbitDelay = new Float32Array(count);
    this.fragScale = new Float32Array(count);
    this.fragSpinSpeed = new Float32Array(count);
    this.fragBaseTempK = new Float32Array(count);
    this.fragEnergyMt = new Float32Array(count);
    this.fragIsMajor = new Uint8Array(count);
    this.fragAlive = new Uint8Array(count);
  }

  public setSunLocalDir(dir: THREE.Vector3): void {
    this.sunLocalDir.copy(dir).normalize();
    this.intactMat.uniforms.uSunDir.value.copy(this.sunLocalDir);
    this.fragmentsMat.uniforms.uSunDir.value.copy(this.sunLocalDir);
  }

  public startCollapse(opts: RocheCollapseOptions = {}): void {
    this.planetId = opts.planetId ?? 'earth';
    const planet = PLANET_PRESETS[this.planetId];
    const planetVol = (4 / 3) * Math.PI * Math.pow(planet.radiusKm * 1000, 3);
    const primaryDensity = planet.massKg / planetVol;
    const secondaryDensity = Math.max(400, opts.bodyDensityKgM3 ?? 3340);

    this.rocheLimitKm = computeRocheLimitKm(planet.radiusKm, primaryDensity, secondaryDensity);
    const physRocheNorm = this.rocheLimitKm / planet.radiusKm;
    // Keep visual Roche limit in dramatic orbital band [1.65, 2.55] unless explicitly overridden
    this.rocheLimitNorm =
      opts.rocheLimitNormalized ??
      THREE.MathUtils.clamp(physRocheNorm, 1.65, 2.55);

    this.initialOrbitNorm = Math.max(
      this.rocheLimitNorm + 0.85,
      opts.initialOrbitRadiusNormalized ?? 3.8
    );
    this.durationSec = Math.max(6, opts.durationSec ?? 18);

    const bodyDiamM = Math.max(50_000, opts.bodyDiameterMeters ?? 3_474_000);
    const bodyRadiusKm = (bodyDiamM * 0.5) / 1000;
    this.bodyVisualRadius = THREE.MathUtils.clamp(
      (bodyRadiusKm / planet.radiusKm) * 0.9,
      0.11,
      0.42
    );

    const bodyMassKg = (4 / 3) * Math.PI * Math.pow(bodyDiamM * 0.5, 3) * secondaryDensity;
    const vMs = Math.max(planet.escapeVelocityKms * 1000, 14_500);
    this.totalBodyEnergyMt = (0.5 * bodyMassKg * vMs * vMs) / JOULES_PER_MEGATON;

    // Orient orbital plane so its periapsis / rain band sweeps over targetLat/targetLon
    const targetLat = opts.targetLat ?? 14;
    const targetLon = opts.targetLon ?? -15;
    const [tx, ty, tz] = latLonToDir(targetLat, targetLon);
    this.orbitU.set(tx, ty, tz).normalize();

    const incRad = THREE.MathUtils.degToRad(opts.inclinationDeg ?? 18);
    this.scratchRefAxis.set(0, 1, 0);
    if (Math.abs(this.orbitU.y) > 0.96) {
      this.scratchRefAxis.set(1, 0, 0);
    }
    this.orbitV.crossVectors(this.scratchRefAxis, this.orbitU).normalize();
    this.orbitNormal.crossVectors(this.orbitU, this.orbitV).normalize();
    // Tilt orbital plane around orbitU by inclination
    this.orbitV.applyAxisAngle(this.orbitU, incRad).normalize();
    this.orbitNormal.crossVectors(this.orbitU, this.orbitV).normalize();

    // Hide flat torus guide band — 3D tumbling rock ring replaces it cleanly
    this.rocheRingMesh.quaternion.copy(this.orbitQuat);
    this.rocheRingMesh.scale.setScalar(this.rocheLimitNorm);
    this.rocheRingMesh.visible = false;

    this.active = true;
    this.broken = false;
    this.elapsedSec = 0;
    this.ringFlash = 0;
    this.currentOrbitRadius = this.initialOrbitNorm;
    this.currentOrbitAngle = -1.9; // Start ~108 deg uprange so it arcs dramatically toward target

    this.intactMesh.visible = true;
    this.intactMesh.scale.setScalar(this.bodyVisualRadius);
    this.fragmentsMesh.visible = false;
    this.fragAlive.fill(0);
    this.group.visible = true;

    this.updateIntactTransform(0);
  }

  private updateIntactTransform(tidalProgress: number): void {
    const cosA = Math.cos(this.currentOrbitAngle);
    const sinA = Math.sin(this.currentOrbitAngle);
    this.scratchPos
      .copy(this.orbitU)
      .multiplyScalar(cosA * this.currentOrbitRadius)
      .addScaledVector(this.orbitV, sinA * this.currentOrbitRadius);

    this.intactMesh.position.copy(this.scratchPos);
    // Point +Y of intact mesh radially toward planet center (0,0,0) for tidal elongation
    this.scratchDir.copy(this.scratchPos).negate().normalize();
    this.scratchQuat.setFromUnitVectors(this.scratchUpY, this.scratchDir);
    this.intactMesh.quaternion.copy(this.scratchQuat);

    this.intactMat.uniforms.uTidalStretch.value = THREE.MathUtils.clamp(tidalProgress, 0, 1);
    this.intactMat.uniforms.uStress.value = THREE.MathUtils.clamp(0.18 + tidalProgress * 0.82, 0, 1);
  }

  private triggerRocheBreakup(eventBus?: SimulationEventBus): void {
    this.broken = true;
    this.ringFlash = 1.0;
    this.intactMesh.visible = false;
    this.fragmentsMesh.visible = true;

    const count = RocheBreakupSystem.FRAGMENT_COUNT;
    const majorInterval = Math.floor(count / 52); // ~52 catastrophic cratering fragments

    // Scatter fragments from the tidally elongated body core into sheared Keplerian orbits
    for (let i = 0; i < count; i++) {
      // Deterministic-feeling rich random distribution
      const u1 = Math.random();
      const u2 = Math.random();
      const u3 = Math.random();

      const radialSpread = (u1 - 0.5) * this.bodyVisualRadius * 2.55;
      const r0 = Math.max(1.16, this.currentOrbitRadius + radialSpread);
      const angSpread = (u2 - 0.5) * 0.95;
      const incSpread = (u3 - 0.5) * 0.28;

      this.fragRadius[i] = r0;
      this.fragAngle[i] = this.currentOrbitAngle + angSpread;
      this.fragInc[i] = incSpread;
      this.fragPhaseY[i] = Math.random() * Math.PI * 2;
      this.fragOmegaScale[i] = 0.82 + Math.random() * 0.36;

      // Stagger de-orbit timing: allow 3.5-5s for ring shearing, then progressive catastrophic rain
      const innerBias = (this.currentOrbitRadius + this.bodyVisualRadius - r0) / (this.bodyVisualRadius * 2.25);
      this.fragDeorbitDelay[i] = 2.6 + (1.0 - THREE.MathUtils.clamp(innerBias, 0, 1)) * 3.8 + Math.random() * 4.5;
      this.fragDecayRate[i] = 0.08 + Math.random() * 0.18;

      const isMajor = i % majorInterval === 0;
      this.fragIsMajor[i] = isMajor ? 1 : 0;
      const sizeBase = isMajor
        ? this.bodyVisualRadius * (0.095 + Math.random() * 0.065)
        : this.bodyVisualRadius * (0.024 + Math.random() * 0.048);
      this.fragScale[i] = sizeBase;
      this.fragSpinSpeed[i] = (Math.random() - 0.5) * 4.5;

      // Core fragments (near center of radial spread) are superheated white-orange magma
      const coreDist = Math.abs(u1 - 0.5) * 2.0;
      this.fragBaseTempK[i] = 3200 - coreDist * 1750 + Math.random() * 400;
      this.fragEnergyMt[i] = isMajor
        ? (this.totalBodyEnergyMt / 52) * (0.6 + Math.random() * 0.7)
        : this.totalBodyEnergyMt / count;
      this.fragAlive[i] = 1;

      const i4 = i * 4;
      this.fragDataArray[i4] = this.fragBaseTempK[i];
      this.fragDataArray[i4 + 1] = Math.random();
      this.fragDataArray[i4 + 2] = 1.0 - coreDist * 0.6;
      this.fragDataArray[i4 + 3] = 1.0;
    }

    this.fragDataAttr.needsUpdate = true;

    const bus = eventBus ?? this.eventBus;
    if (bus) {
      const cosA = Math.cos(this.currentOrbitAngle);
      const sinA = Math.sin(this.currentOrbitAngle);
      this.scratchPos
        .copy(this.orbitU)
        .multiplyScalar(cosA)
        .addScaledVector(this.orbitV, sinA);
      const { lat, lon } = dirToLatLon(this.scratchPos.x, this.scratchPos.y, this.scratchPos.z);
      bus.emit('impact:roche_breakup', {
        lat,
        lon,
        fragmentCount: count,
        rocheLimitKm: this.rocheLimitKm,
      });
    }
  }

  public step(
    dt: number,
    elapsedTime: number,
    eventBus?: SimulationEventBus
  ): RocheImpactHit[] {
    this.frameHits.length = 0;
    if (!this.active) {
      return this.frameHits;
    }

    const bus = eventBus ?? this.eventBus;
    const clampedDt = Math.min(dt, 0.1);
    this.elapsedSec += clampedDt;
    this.ringFlash = Math.max(0, this.ringFlash - clampedDt * 1.4);

    this.rocheRingMat.uniforms.uTime.value = elapsedTime;
    this.rocheRingMat.uniforms.uFlash.value = this.ringFlash;

    if (!this.broken) {
      // Spiral inward from initialOrbitNorm past rocheLimitNorm (~32% of duration)
      const approachDuration = this.durationSec * 0.34;
      const tApproach = THREE.MathUtils.clamp(this.elapsedSec / approachDuration, 0, 1);
      const eased = Math.pow(tApproach, 1.12);

      this.currentOrbitRadius = THREE.MathUtils.lerp(
        this.initialOrbitNorm,
        this.rocheLimitNorm * 0.96,
        eased
      );
      // Keplerian angular velocity ω ∝ r^(-3/2)
      const omega = 1.45 * Math.pow(this.initialOrbitNorm / Math.max(1.1, this.currentOrbitRadius), 1.35);
      this.currentOrbitAngle += omega * clampedDt * 0.52;

      this.intactMat.uniforms.uTime.value = elapsedTime;
      this.updateIntactTransform(tApproach);

      this.rocheRingMat.uniforms.uOpacity.value = 0.25 + 0.45 * tApproach;

      if (this.currentOrbitRadius <= this.rocheLimitNorm) {
        this.triggerRocheBreakup(bus);
      }

      return this.frameHits;
    }

    // Post-breakup: shear into fiery 3D rock ring and progressively de-orbit onto Earth
    const postBreakTime = this.elapsedSec - this.durationSec * 0.34;
    this.rocheRingMesh.visible = false;

    const count = RocheBreakupSystem.FRAGMENT_COUNT;
    let aliveCount = 0;
    const planet = PLANET_PRESETS[this.planetId];
    const rainWindow = Math.max(4, this.durationSec * 0.66);
    const globalForceProgress = THREE.MathUtils.clamp(postBreakTime / rainWindow, 0, 1);

    for (let i = 0; i < count; i++) {
      if (this.fragAlive[i] === 0) continue;

      let r = this.fragRadius[i];
      // Differential Keplerian shear ω ∝ r^(-1.5) pulls clump into a sweeping fiery ring
      const omega = 1.65 * Math.pow(this.rocheLimitNorm / Math.max(0.95, r), 1.5) * this.fragOmegaScale[i];
      this.fragAngle[i] += omega * clampedDt * 0.55;

      // De-orbit decay begins after stagger delay (or accelerates smoothly near end of duration)
      const timePastDelay = postBreakTime - this.fragDeorbitDelay[i];
      if (timePastDelay > 0 || globalForceProgress > 0.72) {
        const accel = timePastDelay > 0 ? 1.0 + timePastDelay * 0.28 : 1.0 + (globalForceProgress - 0.72) * 8.0;
        // Atmospheric drag spikes exponentially below 1.25 planet radii
        const atmDrag = r < 1.35 ? 1.0 + (1.35 - r) * 3.8 : 1.0;
        r -= this.fragDecayRate[i] * accel * atmDrag * clampedDt;
        this.fragRadius[i] = r;
      }

      const i4 = i * 4;
      // Atmospheric entry heating as fragments plunge toward surface
      if (r < 1.32) {
        const entryHeat = THREE.MathUtils.clamp((1.32 - r) / 0.32, 0, 1);
        this.fragDataArray[i4] = Math.min(5400, this.fragBaseTempK[i] + entryHeat * 2400);
        this.fragDataArray[i4 + 2] = Math.min(1.0, this.fragDataArray[i4 + 2] + entryHeat * 0.8);
      }

      if (r <= 1.002) {
        // Fragment slams into planetary surface!
        this.fragAlive[i] = 0;
        this.fragDataArray[i4 + 3] = 0.0;

        // Zero out instance matrix scale
        this.scratchScale.set(0, 0, 0);
        this.scratchMat4.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
        this.fragmentsMesh.setMatrixAt(i, this.scratchMat4);

        const ang = this.fragAngle[i];
        const inc = this.fragInc[i];
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const outPlane = Math.sin(ang + this.fragPhaseY[i]) * inc * r;

        this.scratchDir
          .copy(this.orbitU)
          .multiplyScalar(cosA * r)
          .addScaledVector(this.orbitV, sinA * r)
          .addScaledVector(this.orbitNormal, outPlane)
          .normalize();

        if (this.fragIsMajor[i] === 1 && this.frameHits.length < RocheBreakupSystem.MAX_HITS_PER_FRAME) {
          const { lat, lon } = dirToLatLon(this.scratchDir.x, this.scratchDir.y, this.scratchDir.z);
          const energyMt = this.fragEnergyMt[i];
          const hit = this.hitPool[this.frameHits.length];
          hit.localDir.copy(this.scratchDir);
          hit.lat = lat;
          hit.lon = lon;
          hit.energyMegatons = energyMt;
          this.frameHits.push(hit);

          if (bus) {
            const energyJ = energyMt * JOULES_PER_MEGATON;
            const craterKm = Math.min(
              planet.radiusKm * 0.65,
              Math.max(18, Math.pow(Math.max(1, energyMt), 0.28) * 1.4)
            );
            bus.emit('impact:detonate', {
              impactorClass: 'rogue_planet_roche',
              lat,
              lon,
              energyJoules: energyJ,
              energyMegatons: energyMt,
              shockwaveStrength: THREE.MathUtils.clamp(Math.log10(Math.max(1, energyMt)) / 10, 0.35, 1.0),
              isAirburst: false,
              isRocheFragment: true,
              craterRadiusKm: craterKm,
            });
          }
        }
        continue;
      }

      aliveCount++;

      // Compute fragment local position in orbital ring
      const ang = this.fragAngle[i];
      const inc = this.fragInc[i];
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const outPlane = Math.sin(ang + this.fragPhaseY[i]) * inc * r;

      this.scratchPos
        .copy(this.orbitU)
        .multiplyScalar(cosA * r)
        .addScaledVector(this.orbitV, sinA * r)
        .addScaledVector(this.orbitNormal, outPlane);

      const spin = elapsedTime * this.fragSpinSpeed[i] + this.fragPhaseY[i];
      this.scratchEuler.set(spin, spin * 0.7, spin * 0.4);
      this.scratchQuat.setFromEuler(this.scratchEuler);
      const s = this.fragScale[i];
      // Stretch re-entering rocks into fiery meteor streaks below 1.32 planet radii
      const reentryStretch = r < 1.32 ? 1.0 + ((1.32 - r) / 0.32) * 3.4 : 1.0;
      this.scratchScale.set(s, s * 0.85, s * 1.15 * reentryStretch);
      this.scratchMat4.compose(this.scratchPos, this.scratchQuat, this.scratchScale);
      this.fragmentsMesh.setMatrixAt(i, this.scratchMat4);
    }

    this.fragmentsMesh.instanceMatrix.needsUpdate = true;
    this.fragDataAttr.needsUpdate = true;

    if (aliveCount === 0 && globalForceProgress >= 1.0) {
      this.active = false;
      this.group.visible = false;
    }

    return this.frameHits;
  }

  public getProgress(): number {
    if (!this.active) return 0;
    return THREE.MathUtils.clamp(this.elapsedSec / this.durationSec, 0, 1);
  }

  public isActive(): boolean {
    return this.active;
  }

  public reset(): void {
    this.active = false;
    this.broken = false;
    this.elapsedSec = 0;
    this.ringFlash = 0;
    this.group.visible = false;
    this.intactMesh.visible = false;
    this.fragmentsMesh.visible = false;
    this.rocheRingMesh.visible = false;
    this.fragAlive.fill(0);
    this.frameHits.length = 0;
  }

  public dispose(): void {
    this.intactMesh.geometry.dispose();
    this.intactMat.dispose();
    this.rocheRingMesh.geometry.dispose();
    this.rocheRingMat.dispose();
    this.fragmentsMesh.geometry.dispose();
    this.fragmentsMat.dispose();
  }
}
