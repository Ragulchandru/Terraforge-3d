import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ProceduralAudioEngine } from '../audio/ProceduralAudioEngine';
import { PLANET_PRESETS } from '../config/presets';
import { computeImpactMetrics } from '../physics/impactPhysics';
import { classifyTerrainAtLatLon, dirToLatLon, latLonToDir } from '../physics/terrainSampler';
import { ATMOSPHERE_FRAGMENT_SHADER, ATMOSPHERE_VERTEX_SHADER } from '../shaders/atmosphereShader';
import { ChromaticAberrationShader } from '../shaders/chromaticPass';
import { CLOUD_FRAGMENT_SHADER, CLOUD_VERTEX_SHADER } from '../shaders/cloudShader';
import { PLANET_FRAGMENT_SHADER, PLANET_VERTEX_SHADER } from '../shaders/planetShader';
import { SPACE_FRAGMENT_SHADER, SPACE_VERTEX_SHADER } from '../shaders/spaceShader';
import {
  CameraMode,
  ImpactMetrics,
  ImpactParameters,
  PlanetConfig,
  PlanetPresetId,
  QualityTier,
  SimulationHUDState,
} from '../types/simulation';
import { BallisticEjectaSystem } from './BallisticEjectaSystem';
import { ActiveFlight, ImpactorSystem } from './ImpactorSystem';
import { ImpactVFXSystem } from './ImpactVFXSystem';
import { SphericalSimSolver } from './SphericalSimSolver';

const PLANET_TYPE_MAP: Record<PlanetPresetId, number> = {
  earth: 0,
  mars: 1,
  moon: 2,
  lava: 3,
};

const SPHERE_SEGMENTS: Record<QualityTier, [number, number]> = {
  balanced: [128, 64],
  high: [192, 96],
  ultra: [256, 128],
};

const DPR_CAPS: Record<QualityTier, number> = {
  balanced: 1.25,
  high: 1.75,
  ultra: 2.0,
};

export interface HoverInfo {
  lat: number;
  lon: number;
  terrain: string;
}

export class TerraforgeEngine {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;

  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private chromaticPass: ShaderPass;

  // World groups
  private planetGroup: THREE.Group;
  private planetMesh!: THREE.Mesh;
  private planetMat!: THREE.ShaderMaterial;
  private cloudMesh!: THREE.Mesh;
  private cloudMat!: THREE.ShaderMaterial;
  private atmoMesh!: THREE.Mesh;
  private atmoMat!: THREE.ShaderMaterial;
  private spaceMesh!: THREE.Mesh;
  private spaceMat!: THREE.ShaderMaterial;

  // Targeting reticle & trajectory preview
  private reticleGroup: THREE.Group;
  private reticleRing: THREE.Mesh;
  private trajectoryLine: THREE.Line;

  // Sub-systems
  private solver: SphericalSimSolver;
  private ejecta: BallisticEjectaSystem;
  private impactor: ImpactorSystem;
  private vfx: ImpactVFXSystem;
  public audio: ProceduralAudioEngine;

  // State
  private sunDir = new THREE.Vector3(0.85, 0.25, 0.48).normalize();
  private planetConfig: PlanetConfig = PLANET_PRESETS.earth;
  private currentParams: ImpactParameters;
  private currentMetrics: ImpactMetrics;

  private qualityTier: QualityTier = 'high';
  private cameraMode: CameraMode = 'orbital';
  private timeScale = 1.0;
  private paused = false;
  private simTimeSec = 0;
  private cloudOffset = 0;
  private planetRotation = -1.65;

  private impactCount = 0;
  private globalAshIndex = 0;
  private globalTempAnomalyC = 0;
  private blackoutPercent = 0;
  private planetaryShatterFactor = 0;
  private targetShatterFactor = 0;
  private flashBoost = 0;
  private shakeIntensity = 0;
  private chromaticIntensity = 0;
  private lastImpactTimestamp = 0;

  // Pointer interaction state
  private raycaster = new THREE.Raycaster();
  private pointerDownPos = new THREE.Vector2();
  private isPointerDown = false;

  // Video recorder
  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  private isRecording = false;
  private recordingFrames = 0;
  private recordingSeconds = 0;

  // Loop & telemetry
  private rafId = 0;
  private lastFrameMs = performance.now();
  private fpsAccum = 0;
  private fpsFrames = 0;
  private currentFps = 60;
  private hudCallback: (hud: SimulationHUDState) => void;
  private targetSelectCallback: (lat: number, lon: number) => void;
  private hoverCallback: (info: HoverInfo | null) => void;
  private lastHudEmitMs = 0;
  private lastHotMagma = false;
  private magmaHeatTimer = 0;
  private disposed = false;

  constructor(
    container: HTMLElement,
    initialParams: ImpactParameters,
    callbacks: {
      onHudUpdate: (hud: SimulationHUDState) => void;
      onTargetSelect: (lat: number, lon: number) => void;
      onHoverUpdate: (info: HoverInfo | null) => void;
    }
  ) {
    this.container = container;
    this.currentParams = { ...initialParams };
    this.planetConfig = PLANET_PRESETS[initialParams.planetId];
    this.currentMetrics = computeImpactMetrics(this.currentParams);
    this.hudCallback = callbacks.onHudUpdate;
    this.targetSelectCallback = callbacks.onTargetSelect;
    this.hoverCallback = callbacks.onHoverUpdate;

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_CAPS[this.qualityTier]));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.01, 200);
    this.camera.position.set(0.35, 0.85, 2.85);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.055;
    this.controls.enablePan = false;
    this.controls.minDistance = 1.11;
    this.controls.maxDistance = 8.5;
    this.controls.rotateSpeed = 0.65;
    this.controls.zoomSpeed = 0.85;

    // Post-processing pipeline (HDR HalfFloat render target -> Bloom -> Chromatic -> ACES OutputPass)
    const rt = new THREE.WebGLRenderTarget(width, height, {
      type: THREE.HalfFloatType,
      samples: 0,
    });
    this.composer = new EffectComposer(this.renderer, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));

    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.48, 0.42, 1.06);
    this.composer.addPass(this.bloomPass);

    this.chromaticPass = new ShaderPass(ChromaticAberrationShader);
    this.composer.addPass(this.chromaticPass);

    this.composer.addPass(new OutputPass());

    // Core simulation subsystems
    this.solver = new SphericalSimSolver(this.renderer, this.qualityTier);
    this.ejecta = new BallisticEjectaSystem(this.qualityTier);
    this.impactor = new ImpactorSystem();
    this.vfx = new ImpactVFXSystem();
    this.audio = new ProceduralAudioEngine();

    this.planetGroup = new THREE.Group();
    this.planetGroup.rotation.y = this.planetRotation;
    this.scene.add(this.planetGroup);

    this.buildSpaceDome();
    this.buildPlanetMeshes();

    this.planetGroup.add(this.ejecta.mesh);
    this.planetGroup.add(this.impactor.group);
    this.planetGroup.add(this.impactor.getSparksObject());
    this.planetGroup.add(this.vfx.group);

    // Targeting Reticle & Trajectory Arc
    this.reticleGroup = new THREE.Group();
    const ringGeom = new THREE.RingGeometry(0.022, 0.029, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      depthTest: true,
    });
    this.reticleRing = new THREE.Mesh(ringGeom, ringMat);
    this.reticleGroup.add(this.reticleRing);

    const innerDot = new THREE.Mesh(
      new THREE.CircleGeometry(0.005, 16),
      new THREE.MeshBasicMaterial({ color: '#f97316', side: THREE.DoubleSide, depthTest: true })
    );
    this.reticleGroup.add(innerDot);
    this.planetGroup.add(this.reticleGroup);

    const trajGeom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(0, 1.5, 0),
    ]);
    const trajMat = new THREE.LineDashedMaterial({
      color: '#fb923c',
      dashSize: 0.04,
      gapSize: 0.025,
      transparent: true,
      opacity: 0.65,
    });
    this.trajectoryLine = new THREE.Line(trajGeom, trajMat);
    this.planetGroup.add(this.trajectoryLine);

    this.updateReticleAndTrajectory();
    this.applyPlanetPreset(this.planetConfig);

    // Bind events
    window.addEventListener('resize', this.handleResize);
    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this.handlePointerDown);
    dom.addEventListener('pointermove', this.handlePointerMove);
    dom.addEventListener('pointerup', this.handlePointerUp);

    this.startLoop();
  }

  private buildSpaceDome(): void {
    const geom = new THREE.SphereGeometry(85, 48, 32);
    this.spaceMat = new THREE.ShaderMaterial({
      vertexShader: SPACE_VERTEX_SHADER,
      fragmentShader: SPACE_FRAGMENT_SHADER,
      uniforms: {
        uSunDir: { value: this.sunDir },
        uTime: { value: 0 },
      },
      side: THREE.BackSide,
      depthWrite: false,
    });
    this.spaceMesh = new THREE.Mesh(geom, this.spaceMat);
    this.scene.add(this.spaceMesh);
  }

  private buildPlanetMeshes(): void {
    const [segW, segH] = SPHERE_SEGMENTS[this.qualityTier];
    const sphereGeom = new THREE.SphereGeometry(1.0, segW, segH);

    this.planetMat = new THREE.ShaderMaterial({
      vertexShader: PLANET_VERTEX_SHADER,
      fragmentShader: PLANET_FRAGMENT_SHADER,
      uniforms: {
        uCrustSim: { value: this.solver.getCrustTexture() },
        uWaveSim: { value: this.solver.getWaveTexture() },
        uSunDir: { value: this.sunDir },
        uPlanetType: { value: 0 },
        uHasOcean: { value: 1 },
        uOceanLevel: { value: 0.02 },
        uHasCityLights: { value: 1 },
        uHasIceCaps: { value: 1 },
        uHasClouds: { value: 1 },
        uAmbientTempK: { value: 288 },
        uShatterFactor: { value: 0 },
        uGlobalAsh: { value: 0 },
        uTime: { value: 0 },
        uCloudOffset: { value: 0 },
        uModelMatrix: { value: new THREE.Matrix4() },
      },
    });
    this.planetMesh = new THREE.Mesh(sphereGeom, this.planetMat);
    this.planetGroup.add(this.planetMesh);

    const cloudGeom = new THREE.SphereGeometry(1.0, 96, 48);
    this.cloudMat = new THREE.ShaderMaterial({
      vertexShader: CLOUD_VERTEX_SHADER,
      fragmentShader: CLOUD_FRAGMENT_SHADER,
      uniforms: {
        uWaveSim: { value: this.solver.getWaveTexture() },
        uCrustSim: { value: this.solver.getCrustTexture() },
        uSunDir: { value: this.sunDir },
        uTime: { value: 0 },
        uCloudOffset: { value: 0 },
        uGlobalAsh: { value: 0 },
        uEnabled: { value: 1 },
      },
      transparent: true,
      depthWrite: false,
    });
    this.cloudMesh = new THREE.Mesh(cloudGeom, this.cloudMat);
    this.planetGroup.add(this.cloudMesh);

    const atmoGeom = new THREE.SphereGeometry(1.08, 64, 48);
    this.atmoMat = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX_SHADER,
      fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
      uniforms: {
        uSunDir: { value: this.sunDir },
        uPlanetCenter: { value: new THREE.Vector3(0, 0, 0) },
        uPlanetRadius: { value: 1.0 },
        uAtmoRadius: { value: 1.08 },
        uAtmoDensity: { value: 1.0 },
        uRayleighColor: { value: new THREE.Vector3(0.22, 0.56, 1.0) },
        uSunsetColor: { value: new THREE.Vector3(1.0, 0.42, 0.14) },
        uGlobalAsh: { value: 0 },
        uFlashBoost: { value: 0 },
      },
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.atmoMesh = new THREE.Mesh(atmoGeom, this.atmoMat);
    this.scene.add(this.atmoMesh);
  }

  public updateParameters(params: ImpactParameters): void {
    const planetChanged = params.planetId !== this.currentParams.planetId;
    this.currentParams = { ...params };
    this.planetConfig = PLANET_PRESETS[params.planetId];
    this.currentMetrics = computeImpactMetrics(this.currentParams);

    if (planetChanged) {
      this.resetSimulation();
      this.applyPlanetPreset(this.planetConfig);
    }

    this.updateReticleAndTrajectory();
  }

  private applyPlanetPreset(cfg: PlanetConfig): void {
    this.planetMat.uniforms.uPlanetType.value = PLANET_TYPE_MAP[cfg.id];
    this.planetMat.uniforms.uHasOcean.value = cfg.hasOcean ? 1 : 0;
    this.planetMat.uniforms.uOceanLevel.value = cfg.oceanLevel;
    this.planetMat.uniforms.uHasCityLights.value = cfg.hasCityLights ? 1 : 0;
    this.planetMat.uniforms.uHasIceCaps.value = cfg.hasIceCaps ? 1 : 0;
    this.planetMat.uniforms.uHasClouds.value = cfg.hasClouds ? 1 : 0;
    this.planetMat.uniforms.uAmbientTempK.value = cfg.ambientTempK;

    this.cloudMat.uniforms.uEnabled.value = cfg.hasClouds ? 1 : 0;
    this.cloudMesh.visible = cfg.hasClouds;

    this.atmoMat.uniforms.uAtmoDensity.value = cfg.atmosphereDensity;
    this.atmoMat.uniforms.uRayleighColor.value.set(...cfg.atmosphereColor);
    this.atmoMat.uniforms.uSunsetColor.value.set(...cfg.sunsetColor);
    this.atmoMesh.visible = cfg.atmosphereDensity > 0.001;
  }

  private updateReticleAndTrajectory(): void {
    const [tx, ty, tz] = latLonToDir(this.currentParams.targetLat, this.currentParams.targetLon);
    const targetDir = new THREE.Vector3(tx, ty, tz).normalize();

    this.reticleGroup.position.copy(targetDir).multiplyScalar(1.024);
    this.reticleGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), targetDir);

    const ref = Math.abs(targetDir.y) < 0.99 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const t1 = new THREE.Vector3().crossVectors(ref, targetDir).normalize();
    const t2 = new THREE.Vector3().crossVectors(targetDir, t1).normalize();
    const az = 0.45;
    const downrange = t1.clone().multiplyScalar(Math.cos(az)).addScaledVector(t2, Math.sin(az)).normalize();

    const thetaRad = (this.currentParams.entryAngleDeg * Math.PI) / 180;
    const incomingFrom = targetDir
      .clone()
      .multiplyScalar(Math.sin(thetaRad))
      .addScaledVector(downrange, -Math.cos(thetaRad))
      .normalize();

    const p0 = targetDir.clone().multiplyScalar(1.01);
    const p1 = p0.clone().addScaledVector(incomingFrom, 0.72);
    this.trajectoryLine.geometry.setFromPoints([p0, p1]);
    this.trajectoryLine.computeLineDistances();
  }

  public launchImpact(): void {
    this.audio.unlock();
    this.currentMetrics = computeImpactMetrics(this.currentParams);
    this.impactor.launch(this.currentParams, this.currentMetrics, this.planetConfig);

    // Focus camera smoothly on incoming trajectory
    if (this.cameraMode === 'chase') {
      this.snapChaseCamera();
    } else if (this.cameraMode === 'groundZero') {
      this.snapCameraToTarget(false);
    } else if (this.cameraMode === 'antipode') {
      this.snapCameraToTarget(true);
    }
  }

  private handleImpactCollision(flight: ActiveFlight): void {
    const m = flight.metrics;
    const planet = flight.planet;

    this.impactCount++;
    this.lastImpactTimestamp = this.simTimeSec;

    // Angular crater radius on unit sphere (compressed slightly for extreme small/huge scale readability)
    const rawCraterRad = (m.finalCraterKm * 0.5) / planet.radiusKm;
    const craterRadiusRad = m.isAirburst
      ? THREE.MathUtils.clamp((m.fireballRadiusKm * 1.4) / planet.radiusKm, 0.015, 0.08)
      : THREE.MathUtils.clamp(rawCraterRad, 0.016, 0.75);

    const craterDepth = m.isAirburst
      ? 0
      : THREE.MathUtils.clamp((m.craterDepthKm / planet.radiusKm) * 2.4, 0.008, 0.095);

    const peakTempK = m.isAirburst
      ? 4200
      : THREE.MathUtils.clamp(2800 + Math.log10(Math.max(1, m.energyMegatonsTNT)) * 680, 2400, 9500);

    const waveStrength = THREE.MathUtils.clamp(
      (Math.log10(Math.max(1, m.energyMegatonsTNT)) - 1.5) * 0.32,
      0.25,
      2.6
    );
    const ashStrength = THREE.MathUtils.clamp((m.globalTempDropC / 18.0) * 0.95, 0.04, 1.0);
    const obliqueFactor = THREE.MathUtils.clamp(1.0 - (flight.params.entryAngleDeg - 15) / 75, 0, 1);

    const antipodeDir = flight.targetLocalDir.clone().negate();

    // 1. Inject into GPGPU Ping-Pong Solver
    this.solver.injectImpact({
      dir: flight.targetLocalDir.clone(),
      antipodeDir,
      craterRadiusRad,
      craterDepth,
      peakTempK,
      waveStrength,
      ashStrength,
      obliqueAzimuth: flight.obliqueAzimuth,
      obliqueFactor,
      isAirburst: m.isAirburst,
      isComplexCrater: m.isComplexCrater,
      antipodeStrength: m.antipodalFocusIntensity,
    });

    // 2. Spawn 3D Ballistic Ejecta Curtain (Newtonian gravity + oblique fan)
    const ejectaCount = m.isPlanetaryShatter
      ? 18000
      : Math.floor(THREE.MathUtils.clamp(3500 + Math.log10(Math.max(1, m.energyMegatonsTNT)) * 2200, 3500, 18000));

    const speedRatio = THREE.MathUtils.clamp(
      m.peakEjectaVelocityKms / Math.max(1, planet.escapeVelocityKms),
      0.18,
      1.15
    );
    const baseOrbitalVel = Math.sqrt(0.24 * (planet.surfaceGravity / 9.81));

    this.ejecta.spawnEjectaCurtain({
      originDir: flight.targetLocalDir,
      downrangeDir: flight.downrangeLocalDir,
      obliqueFactor,
      count: ejectaCount,
      minSpeed: baseOrbitalVel * 0.22,
      maxSpeed: baseOrbitalVel * (0.55 + speedRatio * 0.85),
      baseScale: THREE.MathUtils.clamp(craterRadiusRad * 0.018, 0.0008, 0.0026),
      peakTempK,
      craterRadiusRad,
      isShatter: m.isPlanetaryShatter,
    });

    // 3. Trigger volumetric shockwave dome & fireball plume
    this.vfx.triggerImpactVFX({
      localDir: flight.targetLocalDir,
      craterRadiusRad,
      peakTempK,
      isAirburst: m.isAirburst,
      airburstAltNorm: m.airburstAltitudeKm / planet.radiusKm,
      hasAtmosphere: planet.atmosphereDensity > 0.02,
      isShatter: m.isPlanetaryShatter,
    });

    // 4. Update global climate, shatter & camera impulses
    this.globalAshIndex = Math.min(1, this.globalAshIndex + ashStrength * 0.62);
    this.globalTempAnomalyC = Math.max(-42, this.globalTempAnomalyC - m.globalTempDropC);
    if (planet.hasCityLights) {
      const dmgReach = Math.min(100, Math.pow(craterRadiusRad * 2.2, 1.3) * 65 + m.antipodalFocusIntensity * 18);
      this.blackoutPercent = Math.min(100, this.blackoutPercent + dmgReach * (1 - this.blackoutPercent / 100));
    }

    if (m.isPlanetaryShatter) {
      this.targetShatterFactor = Math.min(1, this.targetShatterFactor + 0.95);
    }

    this.flashBoost = Math.min(1.1, 0.3 + waveStrength * 0.32);
    this.shakeIntensity = Math.min(0.055, 0.008 + waveStrength * 0.018);
    this.chromaticIntensity = Math.min(0.012, 0.0025 + waveStrength * 0.0035);
    this.magmaHeatTimer = 45.0;

    // 5. Audio impact acoustics
    this.audio.playImpact(m.energyMegatonsTNT, m.isAirburst);
  }

  public setCameraMode(mode: CameraMode): void {
    this.cameraMode = mode;
    this.controls.enabled = mode === 'orbital';
    if (mode === 'chase') {
      this.snapChaseCamera();
    } else if (mode === 'groundZero') {
      this.snapCameraToTarget(false);
    } else if (mode === 'antipode') {
      this.snapCameraToTarget(true);
    }
  }

  private snapChaseCamera(): void {
    const flight = this.impactor.getFlight();
    if (!flight || flight.finished) {
      this.snapCameraToTarget(false);
      return;
    }
    this.planetGroup.updateMatrixWorld();
    const astWorld = this.impactor.group.position.clone().applyMatrix4(this.planetGroup.matrixWorld);
    const dirWorld = flight.approachLocalDir.clone().applyQuaternion(this.planetGroup.quaternion).normalize();
    const upWorld = astWorld.clone().normalize();
    const offsetDist = Math.max(0.11, flight.visualRadius * 4.8);
    this.camera.position
      .copy(astWorld)
      .addScaledVector(dirWorld, -offsetDist)
      .addScaledVector(upWorld, offsetDist * 0.42);
    this.camera.lookAt(astWorld.clone().addScaledVector(dirWorld, 0.35));
  }

  private snapCameraToTarget(antipode: boolean): void {
    const [tx, ty, tz] = latLonToDir(this.currentParams.targetLat, this.currentParams.targetLon);
    const localDir = new THREE.Vector3(tx, ty, tz).normalize();
    if (antipode) localDir.negate();

    const worldDir = localDir.clone().applyQuaternion(this.planetGroup.quaternion).normalize();
    const ref = Math.abs(worldDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const tangent = new THREE.Vector3().crossVectors(ref, worldDir).normalize();

    if (antipode) {
      this.camera.position.copy(worldDir).multiplyScalar(2.35).addScaledVector(tangent, 0.35);
      this.controls.target.set(0, 0, 0);
    } else {
      // Dramatic low-orbit horizon angle showing curving limb and ground zero
      this.camera.position.copy(worldDir).multiplyScalar(1.64).addScaledVector(tangent, 0.68);
      this.controls.target.copy(worldDir).multiplyScalar(0.85);
    }
    this.camera.lookAt(this.controls.target);
  }

  public setQualityTier(tier: QualityTier): void {
    if (this.qualityTier === tier) return;
    this.qualityTier = tier;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_CAPS[tier]));

    const [segW, segH] = SPHERE_SEGMENTS[tier];
    const newGeom = new THREE.SphereGeometry(1.0, segW, segH);
    this.planetMesh.geometry.dispose();
    this.planetMesh.geometry = newGeom;

    this.solver.setQuality(tier);
    this.ejecta.setQuality(tier);
  }

  public setTimeScale(scale: number): void {
    this.timeScale = THREE.MathUtils.clamp(scale, 0.02, 10.0);
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
  }

  public toggleMute(): boolean {
    this.audio.unlock();
    const next = !this.audio.isMuted();
    this.audio.setMuted(next);
    return next;
  }

  public resetSimulation(): void {
    this.solver.reset();
    this.ejecta.reset();
    this.impactor.reset();
    this.vfx.reset();
    this.impactCount = 0;
    this.globalAshIndex = 0;
    this.globalTempAnomalyC = 0;
    this.blackoutPercent = 0;
    this.planetaryShatterFactor = 0;
    this.targetShatterFactor = 0;
    this.flashBoost = 0;
    this.shakeIntensity = 0;
    this.chromaticIntensity = 0;
    this.magmaHeatTimer = 0;
    this.simTimeSec = 0;
    this.planetMat.uniforms.uGlobalAsh.value = 0;
    this.planetMat.uniforms.uShatterFactor.value = 0;
    this.cloudMat.uniforms.uGlobalAsh.value = 0;
    this.atmoMat.uniforms.uGlobalAsh.value = 0;
  }

  public toggleRecording(): void {
    if (this.isRecording) {
      this.stopRecording();
    } else {
      this.startRecording();
    }
  }

  private startRecording(): void {
    const canvas = this.renderer.domElement;
    if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      return;
    }

    const stream = canvas.captureStream(60);
    const mimeCandidates = [
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
    ];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';

    this.recordedChunks = [];
    this.mediaRecorder = new MediaRecorder(stream, {
      mimeType: mimeType || undefined,
      videoBitsPerSecond: 18_000_000,
    });

    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        this.recordedChunks.push(e.data);
      }
    };

    this.mediaRecorder.onstop = () => {
      const blob = new Blob(this.recordedChunks, { type: mimeType || 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `terraforge-impact-${Date.now()}.webm`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      this.isRecording = false;
    };

    this.recordingFrames = 0;
    this.recordingSeconds = 0;
    this.isRecording = true;
    this.mediaRecorder.start(250);
  }

  public stopRecording(): void {
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.stop();
    }
    this.isRecording = false;
  }

  private handleResize = (): void => {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloomPass.resolution.set(w, h);
  };

  private handlePointerDown = (e: PointerEvent): void => {
    this.audio.unlock();
    this.isPointerDown = true;
    this.pointerDownPos.set(e.clientX, e.clientY);
  };

  private handlePointerMove = (e: PointerEvent): void => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObject(this.planetMesh, false);
    if (hits.length > 0) {
      const localPt = this.planetGroup.worldToLocal(hits[0].point.clone()).normalize();
      const { lat, lon } = dirToLatLon(localPt.x, localPt.y, localPt.z);
      const terrain = classifyTerrainAtLatLon(lat, lon, this.planetConfig);
      this.hoverCallback({ lat, lon, terrain });
    } else {
      this.hoverCallback(null);
    }
  };

  private handlePointerUp = (e: PointerEvent): void => {
    if (!this.isPointerDown) return;
    this.isPointerDown = false;
    const dist = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
    if (dist > 5) return; // Was an orbit drag

    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObject(this.planetMesh, false);
    if (hits.length > 0) {
      const localPt = this.planetGroup.worldToLocal(hits[0].point.clone()).normalize();
      const { lat, lon } = dirToLatLon(localPt.x, localPt.y, localPt.z);
      this.targetSelectCallback(lat, lon);
    }
  };

  private startLoop(): void {
    const tick = (nowMs: number) => {
      if (this.disposed) return;
      this.rafId = requestAnimationFrame(tick);

      const rawDt = Math.min(0.12, Math.max(0.001, (nowMs - this.lastFrameMs) / 1000));
      this.lastFrameMs = nowMs;

      // FPS tracker
      this.fpsAccum += rawDt;
      this.fpsFrames++;
      if (this.fpsAccum >= 0.4) {
        this.currentFps = Math.round(this.fpsFrames / this.fpsAccum);
        this.fpsAccum = 0;
        this.fpsFrames = 0;
      }

      // Deterministic fixed-timestep when recording video!
      const baseDt = this.isRecording ? 1 / 60 : rawDt;
      const simDt = this.paused ? 0 : baseDt * this.timeScale;
      this.simTimeSec += simDt;

      if (this.isRecording) {
        this.recordingFrames++;
        this.recordingSeconds = this.recordingFrames / 60;
      }

      // Slow planetary spin & cloud drift
      this.planetRotation += this.planetConfig.rotationSpeed * simDt;
      this.planetGroup.rotation.y = this.planetRotation;
      this.cloudOffset += 0.008 * simDt;

      // Smoothly ramp planetary shatter
      if (this.planetaryShatterFactor < this.targetShatterFactor) {
        this.planetaryShatterFactor = Math.min(this.targetShatterFactor, this.planetaryShatterFactor + simDt * 0.12);
      }

      // Step GPGPU Spherical Solver
      this.solver.step(
        simDt,
        this.planetConfig.ambientTempK,
        this.planetConfig.hasOcean,
        this.planetConfig.oceanLevel
      );

      // Step incoming asteroid
      this.planetGroup.updateMatrixWorld();
      const { impactedFlight, hudState, entryAudioIntensity } = this.impactor.step(
        simDt,
        this.simTimeSec,
        this.sunDir,
        this.planetGroup.matrixWorld
      );

      if (impactedFlight) {
        this.handleImpactCollision(impactedFlight);
      }

      // Step 3D ballistic ejecta curtain & detect atmospheric re-entry meteors
      const reentryCount = this.ejecta.step(
        simDt,
        this.planetConfig.surfaceGravity / 9.80665,
        this.planetConfig.atmosphereDensity
      );
      if (reentryCount > 25 && Math.random() < 0.08 * Math.min(1, this.timeScale)) {
        this.audio.playSecondaryMeteorPop();
      }

      // Step shockwaves, fireballs & orbital debris ring
      this.vfx.step(simDt, this.simTimeSec);

      // Decay flashes, shake & chromatic aberration
      this.flashBoost = Math.max(0, this.flashBoost - baseDt * 1.8);
      this.shakeIntensity = Math.max(0, this.shakeIntensity - baseDt * 0.035);
      this.chromaticIntensity = Math.max(0, this.chromaticIntensity - baseDt * 0.022);
      this.chromaticPass.uniforms.uAmount.value = this.chromaticIntensity;

      // Reticle pulse animation
      const pulse = 1 + 0.14 * Math.sin(nowMs * 0.006);
      this.reticleRing.scale.setScalar(pulse);
      this.reticleGroup.visible = !(hudState && hudState.active && this.cameraMode === 'chase');
      this.trajectoryLine.visible = this.reticleGroup.visible;

      // Update shader uniforms
      this.planetMat.uniforms.uCrustSim.value = this.solver.getCrustTexture();
      this.planetMat.uniforms.uWaveSim.value = this.solver.getWaveTexture();
      this.planetMat.uniforms.uTime.value = this.simTimeSec;
      this.planetMat.uniforms.uCloudOffset.value = this.cloudOffset;
      this.planetMat.uniforms.uGlobalAsh.value = this.globalAshIndex;
      this.planetMat.uniforms.uShatterFactor.value = this.planetaryShatterFactor;
      this.planetMat.uniforms.uModelMatrix.value.copy(this.planetMesh.matrixWorld);

      this.cloudMat.uniforms.uWaveSim.value = this.solver.getWaveTexture();
      this.cloudMat.uniforms.uCrustSim.value = this.solver.getCrustTexture();
      this.cloudMat.uniforms.uTime.value = this.simTimeSec;
      this.cloudMat.uniforms.uCloudOffset.value = this.cloudOffset;
      this.cloudMat.uniforms.uGlobalAsh.value = this.globalAshIndex;

      this.atmoMat.uniforms.uGlobalAsh.value = this.globalAshIndex;
      this.atmoMat.uniforms.uFlashBoost.value = this.flashBoost;
      this.spaceMat.uniforms.uTime.value = this.simTimeSec;

      // Audio continuous mix
      this.magmaHeatTimer = Math.max(0, this.magmaHeatTimer - simDt);
      const hasHotMagma = this.magmaHeatTimer > 0;
      if (hasHotMagma !== this.lastHotMagma || entryAudioIntensity > 0) {
        this.lastHotMagma = hasHotMagma;
      }
      this.audio.updateContinuous(entryAudioIntensity, this.timeScale, hasHotMagma);

      // Update Camera Director
      this.updateCameraDirector(baseDt);

      // Render HDR + Bloom + Chromatic + ACES
      this.composer.render();

      // Emit HUD state at ~15 Hz
      if (nowMs - this.lastHudEmitMs > 65) {
        this.lastHudEmitMs = nowMs;
        this.hudCallback({
          fps: this.currentFps,
          simTimeSec: this.simTimeSec,
          timeScale: this.timeScale,
          paused: this.paused,
          cameraMode: this.cameraMode,
          qualityTier: this.qualityTier,
          hudHidden: false,
          isRecording: this.isRecording,
          recordingSeconds: this.recordingSeconds,
          recordingFrames: this.recordingFrames,
          muted: this.audio.isMuted(),
          impactCount: this.impactCount,
          activeImpactor: hudState,
          globalAshIndex: this.globalAshIndex,
          globalTempAnomalyC: this.globalTempAnomalyC,
          blackoutPercent: this.blackoutPercent,
          planetaryShatterFactor: this.planetaryShatterFactor,
          lastImpactTimestamp: this.lastImpactTimestamp,
        });
      }
    };

    this.rafId = requestAnimationFrame(tick);
  }

  private updateCameraDirector(dt: number): void {
    const flight = this.impactor.getFlight();

    if (this.cameraMode === 'chase') {
      if (flight && !flight.finished) {
        // Ride behind blazing asteroid looking past it at target planet
        const astWorld = this.impactor.group.position.clone().applyMatrix4(this.planetGroup.matrixWorld);
        const dirWorld = flight.approachLocalDir.clone().applyQuaternion(this.planetGroup.quaternion).normalize();
        const upWorld = astWorld.clone().normalize();
        const offsetDist = Math.max(0.085, flight.visualRadius * 5.2);
        const desiredPos = astWorld
          .clone()
          .addScaledVector(dirWorld, -offsetDist)
          .addScaledVector(upWorld, offsetDist * 0.38);

        this.camera.position.lerp(desiredPos, Math.min(1, dt * 8.5));
        const lookAhead = astWorld.clone().addScaledVector(dirWorld, 0.35);
        this.camera.lookAt(lookAhead);
      } else {
        // Hover dramatically over ground zero watching plume & shockwaves
        const [tx, ty, tz] = latLonToDir(this.currentParams.targetLat, this.currentParams.targetLon);
        const targetWorld = new THREE.Vector3(tx, ty, tz)
          .applyQuaternion(this.planetGroup.quaternion)
          .normalize();
        const ref = Math.abs(targetWorld.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
        const tan = new THREE.Vector3().crossVectors(ref, targetWorld).normalize();
        const desiredPos = targetWorld.clone().multiplyScalar(1.78).addScaledVector(tan, 0.72);
        this.camera.position.lerp(desiredPos, Math.min(1, dt * 2.5));
        this.camera.lookAt(targetWorld.clone().multiplyScalar(0.85));
      }
    } else if (this.cameraMode === 'groundZero') {
      const [tx, ty, tz] = latLonToDir(this.currentParams.targetLat, this.currentParams.targetLon);
      const targetWorld = new THREE.Vector3(tx, ty, tz)
        .applyQuaternion(this.planetGroup.quaternion)
        .normalize();
      const ref = Math.abs(targetWorld.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
      const tan = new THREE.Vector3().crossVectors(ref, targetWorld).normalize();
      const desiredPos = targetWorld.clone().multiplyScalar(1.64).addScaledVector(tan, 0.68);
      this.camera.position.lerp(desiredPos, Math.min(1, dt * 4.5));
      this.camera.lookAt(targetWorld.clone().multiplyScalar(0.85));
    } else if (this.cameraMode === 'antipode') {
      const [tx, ty, tz] = latLonToDir(this.currentParams.targetLat, this.currentParams.targetLon);
      const antiWorld = new THREE.Vector3(-tx, -ty, -tz)
        .applyQuaternion(this.planetGroup.quaternion)
        .normalize();
      const ref = Math.abs(antiWorld.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
      const tan = new THREE.Vector3().crossVectors(ref, antiWorld).normalize();
      const desiredPos = antiWorld.clone().multiplyScalar(2.15).addScaledVector(tan, 0.35);
      this.camera.position.lerp(desiredPos, Math.min(1, dt * 4.5));
      this.camera.lookAt(0, 0, 0);
    } else {
      this.controls.update();
    }

    // Apply seismic camera shake impulse
    if (this.shakeIntensity > 0.0002) {
      this.camera.position.x += (Math.random() - 0.5) * this.shakeIntensity;
      this.camera.position.y += (Math.random() - 0.5) * this.shakeIntensity;
      this.camera.position.z += (Math.random() - 0.5) * this.shakeIntensity;
    }
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.handlePointerDown);
    dom.removeEventListener('pointermove', this.handlePointerMove);
    dom.removeEventListener('pointerup', this.handlePointerUp);

    this.stopRecording();
    this.controls.dispose();
    this.solver.dispose();
    this.ejecta.dispose();
    this.impactor.dispose();
    this.vfx.dispose();
    this.audio.dispose();

    this.planetMesh.geometry.dispose();
    this.planetMat.dispose();
    this.cloudMesh.geometry.dispose();
    this.cloudMat.dispose();
    this.atmoMesh.geometry.dispose();
    this.atmoMat.dispose();
    this.spaceMesh.geometry.dispose();
    this.spaceMat.dispose();
    this.composer.dispose();
    this.renderer.dispose();
    dom.remove();
  }
}
