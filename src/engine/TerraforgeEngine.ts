import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ProceduralAudioEngine } from '../audio/ProceduralAudioEngine';
import { CinematicCameraDirector, ImpactorFlightSnapshot } from '../cameras/CinematicCameraDirector';
import { PLANET_PRESETS } from '../config/presets';
import { CityPinsOverlay, WORLD_CITIES, findNearestCity } from '../earth/cityDatabase';
import { CountryBordersOverlay } from '../earth/countryBorders';
import {
  classifyRealEarthTerrain,
  createRealEarthPlanetMaterial,
  disposeEarthTextures,
  loadRealEarthTextures,
} from '../earth/RealEarthLayer';
import { AtmosphereWindStreaks } from '../effects/AtmosphereWindStreaks';
import { RocheBreakupSystem } from '../effects/RocheBreakupSystem';
import { computeExoticImpactMetrics } from '../physics/exoticImpactors';
import { RotationLabController } from '../physics/rotationLab';
import { dirToLatLon, latLonToDir } from '../physics/terrainSampler';
import {
  AdaptivePerformanceGovernor,
  createPostProcessingPipeline,
} from '../rendering/postProcessingConfig';
import { CityImpactStage } from '../scenes/CityImpactStage';
import { NonEarthPlanetId, PlanetarySurfaceStage } from '../scenes/PlanetarySurfaceStage';
import { ATMOSPHERE_FRAGMENT_SHADER, ATMOSPHERE_VERTEX_SHADER } from '../shaders/atmosphereShader';
import { CLOUD_FRAGMENT_SHADER, CLOUD_VERTEX_SHADER } from '../shaders/cloudShader';
import { CentrifugalBreakupSystem } from '../shaders/earthDeformationShader';
import { SPACE_FRAGMENT_SHADER, SPACE_VERTEX_SHADER } from '../shaders/spaceShader';
import { PlanetConfig, PlanetPresetId, QualityTier } from '../types/simulation';
import {
  CameraMode,
  CityTarget,
  EarthTextureSet,
  ExoticImpactMetrics,
  LabMode,
  PipViewMode,
  PostProcessingHandles,
  RotationPresetId,
  SimulationEventBus,
  V2HUDState,
  V2ImpactParameters,
  createSimulationEventBus,
} from '../types/v2Contracts';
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
  balanced: [96, 48],
  high: [160, 80],
  ultra: [224, 112],
};

const DPR_CAPS: Record<QualityTier, number> = {
  balanced: 1.25,
  high: 1.6,
  ultra: 2.0,
};

const PIP_WIDTH = 320;
const PIP_HEIGHT = 180;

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

  private postProcessing: PostProcessingHandles;
  private renderPass: RenderPass;
  private perfGovernor: AdaptivePerformanceGovernor;

  // Shared event bus
  public readonly eventBus: SimulationEventBus;

  // World groups & meshes
  private planetGroup: THREE.Group;
  private planetMesh!: THREE.Mesh;
  private planetMat!: THREE.ShaderMaterial;
  private cloudMesh!: THREE.Mesh;
  private cloudMat!: THREE.ShaderMaterial;
  private atmoMesh!: THREE.Mesh;
  private atmoMat!: THREE.ShaderMaterial;
  private spaceMesh!: THREE.Mesh;
  private spaceMat!: THREE.ShaderMaterial;

  // Real Earth textures, country borders & city pins
  private earthTextures: EarthTextureSet;
  private bordersOverlay: CountryBordersOverlay;
  private cityPinsOverlay: CityPinsOverlay;
  private bordersEnabled = true;

  // Targeting reticle & trajectory preview
  private reticleGroup: THREE.Group;
  private reticleRing: THREE.Mesh;
  private trajectoryLine: THREE.Line;

  // Core simulation subsystems
  private solver: SphericalSimSolver;
  private ejecta: BallisticEjectaSystem;
  private impactor: ImpactorSystem;
  private rocheSystem: RocheBreakupSystem;
  private vfx: ImpactVFXSystem;
  public audio: ProceduralAudioEngine;

  // Dual-scale 3D City Stage & Non-Earth Planetary Surface Stage
  private cityStage: CityImpactStage;
  private planetaryStage: PlanetarySurfaceStage;
  private cameraDirector: CinematicCameraDirector;

  // Rotation & Climate Lab
  private rotationLab: RotationLabController;
  private windStreaks: AtmosphereWindStreaks;
  private breakupDebris: CentrifugalBreakupSystem;

  // Live PiP offscreen capture resources (zero per-frame allocations)
  private pipCamera: THREE.PerspectiveCamera;
  private pipRT: THREE.WebGLRenderTarget;
  private pipReadBuffer: Uint8Array;
  private pipTempCanvas: HTMLCanvasElement | null = null;
  private pipTempCtx: CanvasRenderingContext2D | null = null;
  private pipImageData: ImageData | null = null;
  private pipTargetCanvas: HTMLCanvasElement | null = null;
  private pipMode: PipViewMode = 'off';
  private lastPipRenderMs = 0;

  // State
  private sunAngleDeg = 12;
  private sunDir = new THREE.Vector3(0.45, 0.32, 0.84).normalize();
  private planetConfig: PlanetConfig = PLANET_PRESETS.earth;
  private currentParams: V2ImpactParameters;
  private currentMetrics: ExoticImpactMetrics;

  private labMode: LabMode = 'impact';
  private qualityTier: QualityTier = 'high';
  private timeScale = 1.0;
  private paused = false;
  private simTimeSec = 0;
  private cloudOffset = 0;
  // Orient India (+78E) cleanly facing +Z camera in sunlit daylight
  private planetRotation = -2.93;
  private customVideoName: string | null = null;
  private reelsGuideEnabled = false;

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
  private lastRocheAudioMs = 0;
  private suddenStopBlastAnnounced = false;

  // Pointer interaction state
  private raycaster = new THREE.Raycaster();
  private pointerDownPos = new THREE.Vector2();
  private pointerNdc = new THREE.Vector2();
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
  private hudCallback: (hud: V2HUDState) => void;
  private targetSelectCallback: (lat: number, lon: number, city: CityTarget | null) => void;
  private hoverCallback: (info: HoverInfo | null) => void;
  private lastHudEmitMs = 0;
  private magmaHeatTimer = 0;
  private disposed = false;

  // Pre-allocated scratch objects (zero per-frame heap allocations)
  private readonly _invPlanetMat = new THREE.Matrix3();
  private readonly _sunLocalDir = new THREE.Vector3();
  private readonly _targetDir = new THREE.Vector3();
  private readonly _refUp = new THREE.Vector3();
  private readonly _t1 = new THREE.Vector3();
  private readonly _t2 = new THREE.Vector3();
  private readonly _downrange = new THREE.Vector3();
  private readonly _incomingFrom = new THREE.Vector3();
  private readonly _p0 = new THREE.Vector3();
  private readonly _p1 = new THREE.Vector3();
  private readonly _zAxis = new THREE.Vector3(0, 0, 1);
  private readonly _quat = new THREE.Quaternion();
  private readonly _localPt = new THREE.Vector3();
  private readonly _antiDir = new THREE.Vector3();
  private readonly _rocheDownrange = new THREE.Vector3();
  private readonly _flightWorldPos = new THREE.Vector3();
  private readonly _flightApproachWorld = new THREE.Vector3();
  private readonly _flightSnapshot: ImpactorFlightSnapshot = {
    active: false,
    finished: false,
    progress: 0,
    worldPosition: new THREE.Vector3(),
    approachWorldDir: new THREE.Vector3(),
    visualRadius: 0.02,
  };

  constructor(
    container: HTMLElement,
    initialParams: V2ImpactParameters,
    callbacks: {
      onHudUpdate: (hud: V2HUDState) => void;
      onTargetSelect: (lat: number, lon: number, city: CityTarget | null) => void;
      onHoverUpdate: (info: HoverInfo | null) => void;
    }
  ) {
    this.container = container;
    this.currentParams = { ...initialParams };
    this.planetConfig = PLANET_PRESETS[initialParams.planetId];
    this.currentMetrics = computeExoticImpactMetrics(this.currentParams);
    this.hudCallback = callbacks.onHudUpdate;
    this.targetSelectCallback = callbacks.onTargetSelect;
    this.hoverCallback = callbacks.onHoverUpdate;

    this.eventBus = createSimulationEventBus();

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, DPR_CAPS[this.qualityTier]));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.01, 200);
    this.camera.position.set(0.18, 0.42, 2.75);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.055;
    this.controls.enablePan = false;
    this.controls.minDistance = 1.11;
    this.controls.maxDistance = 8.5;
    this.controls.rotateSpeed = 0.65;
    this.controls.zoomSpeed = 0.85;

    // Anti-whiteout HDR post-processing pipeline
    this.postProcessing = createPostProcessingPipeline(
      this.renderer,
      this.scene,
      this.camera,
      width,
      height,
      this.qualityTier
    );
    this.renderPass = this.postProcessing.composer.passes[0] as RenderPass;
    this.perfGovernor = new AdaptivePerformanceGovernor();

    // Real Earth textures & overlays
    this.earthTextures = loadRealEarthTextures();
    this.bordersOverlay = new CountryBordersOverlay(1.004);
    this.cityPinsOverlay = new CityPinsOverlay(WORLD_CITIES);
    if (initialParams.selectedCity) {
      this.cityPinsOverlay.setSelectedCity(initialParams.selectedCity.id);
    }

    // Core simulation subsystems
    this.solver = new SphericalSimSolver(this.renderer, this.qualityTier);
    this.ejecta = new BallisticEjectaSystem(this.qualityTier);
    this.impactor = new ImpactorSystem();
    this.rocheSystem = new RocheBreakupSystem();
    this.vfx = new ImpactVFXSystem();
    this.audio = new ProceduralAudioEngine();

    // Dual-scale 3D city stage & non-Earth planetary surface stage
    this.cityStage = new CityImpactStage();
    this.cityStage.initEnvironmentReflections(this.renderer);
    if (initialParams.selectedCity) {
      this.cityStage.applyCityTarget(initialParams.selectedCity);
    }
    this.planetaryStage = new PlanetarySurfaceStage(this.earthTextures.dayAlbedo);
    this.cameraDirector = new CinematicCameraDirector();

    // Rotation & climate lab subsystems
    this.rotationLab = new RotationLabController(this.eventBus);
    this.windStreaks = new AtmosphereWindStreaks();
    this.breakupDebris = new CentrifugalBreakupSystem();

    // PiP offscreen render setup
    this.pipCamera = new THREE.PerspectiveCamera(48, PIP_WIDTH / PIP_HEIGHT, 0.05, 900);
    this.pipRT = new THREE.WebGLRenderTarget(PIP_WIDTH, PIP_HEIGHT, {
      type: THREE.UnsignedByteType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
    });
    this.pipReadBuffer = new Uint8Array(PIP_WIDTH * PIP_HEIGHT * 4);
    if (typeof document !== 'undefined') {
      this.pipTempCanvas = document.createElement('canvas');
      this.pipTempCanvas.width = PIP_WIDTH;
      this.pipTempCanvas.height = PIP_HEIGHT;
      this.pipTempCtx = this.pipTempCanvas.getContext('2d');
      if (this.pipTempCtx) {
        this.pipImageData = this.pipTempCtx.createImageData(PIP_WIDTH, PIP_HEIGHT);
      }
    }

    this.planetGroup = new THREE.Group();
    this.planetGroup.rotation.y = this.planetRotation;
    this.scene.add(this.planetGroup);

    this.buildSpaceDome();
    this.buildPlanetMeshes();

    this.planetGroup.add(this.bordersOverlay.lineSegments);
    this.planetGroup.add(this.cityPinsOverlay.group);
    this.planetGroup.add(this.ejecta.mesh);
    this.planetGroup.add(this.impactor.group);
    this.planetGroup.add(this.impactor.getSparksObject());
    this.planetGroup.add(this.rocheSystem.group);
    this.planetGroup.add(this.vfx.group);
    this.planetGroup.add(this.windStreaks.group);
    this.planetGroup.add(this.breakupDebris.mesh);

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

    this.subscribeEventBus();
    this.setSunAngleDeg(this.sunAngleDeg);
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

  private getActiveSurfaceStage(): CityImpactStage | PlanetarySurfaceStage {
    return this.planetConfig.id === 'earth' ? this.cityStage : this.planetaryStage;
  }

  private subscribeEventBus(): void {
    this.eventBus.on('impact:detonate', (ev) => {
      if (!ev.isRocheFragment) {
        this.cameraDirector.onImpactDetonated();
      }
      if (this.planetConfig.id === 'earth') {
        const isOcean = this.currentMetrics.targetTerrain === 'OCEAN';
        this.cityStage.triggerImpact(
          ev.shockwaveStrength,
          ev.energyMegatons,
          ev.impactorClass,
          isOcean
        );
      } else {
        this.planetaryStage.triggerImpact(
          ev.shockwaveStrength,
          ev.energyMegatons,
          ev.impactorClass
        );
      }
    });

    this.eventBus.on('city:inertial_blast', (ev) => {
      if (this.planetConfig.id === 'earth') {
        this.cityStage.triggerSuddenStopBlast(ev.windSpeedKmh, ev.intensity);
      } else {
        this.planetaryStage.triggerSuddenStopBlast(ev.windSpeedKmh, ev.intensity);
      }
      if (!this.suddenStopBlastAnnounced) {
        this.suddenStopBlastAnnounced = true;
        this.cameraDirector.onSuddenStopTriggered();
        this.shakeIntensity = Math.max(this.shakeIntensity, 0.022);
        this.audio.unlock();
        this.audio.playImpact(4500, true);
      }
    });

    this.eventBus.on('rotation:preset_change', (ev) => {
      if (ev.preset !== 'sudden_stop') {
        this.suddenStopBlastAnnounced = false;
      }
    });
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

    this.planetMat = createRealEarthPlanetMaterial(
      this.solver.getCrustTexture(),
      this.solver.getWaveTexture(),
      this.sunDir,
      this.earthTextures
    );
    this.planetMesh = new THREE.Mesh(sphereGeom, this.planetMat);
    this.planetGroup.add(this.planetMesh);

    const cloudGeom = new THREE.SphereGeometry(1.0, 96, 48);
    this.cloudMat = new THREE.ShaderMaterial({
      vertexShader: CLOUD_VERTEX_SHADER,
      fragmentShader: CLOUD_FRAGMENT_SHADER,
      uniforms: {
        uWaveSim: { value: this.solver.getWaveTexture() },
        uCrustSim: { value: this.solver.getCrustTexture() },
        uCloudsTex: { value: this.earthTextures.cloudsMap },
        uUseCloudTex: { value: 1.0 },
        uSunDir: { value: this.sunDir },
        uTime: { value: 0 },
        uCloudOffset: { value: 0 },
        uGlobalAsh: { value: 0 },
        uEnabled: { value: 1 },
        uOblateFlattening: { value: 0.00335 },
        uCoriolisIntensity: { value: 1.0 },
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

  public updateParameters(params: V2ImpactParameters): void {
    const planetChanged = params.planetId !== this.currentParams.planetId;
    const cityChanged = params.selectedCity?.id !== this.currentParams.selectedCity?.id;
    this.currentParams = { ...params };
    this.planetConfig = PLANET_PRESETS[params.planetId];
    this.currentMetrics = computeExoticImpactMetrics(this.currentParams);

    if (planetChanged) {
      this.resetSimulation();
      this.applyPlanetPreset(this.planetConfig);
    }

    if (cityChanged) {
      this.cityPinsOverlay.setSelectedCity(params.selectedCity?.id ?? null);
      this.cityStage.applyCityTarget(params.selectedCity ?? null);
    }

    this.updateReticleAndTrajectory();
  }

  private applyPlanetPreset(cfg: PlanetConfig): void {
    const isEarth = cfg.id === 'earth';
    this.planetMat.uniforms.uPlanetType.value = PLANET_TYPE_MAP[cfg.id];
    this.planetMat.uniforms.uHasOcean.value = cfg.hasOcean ? 1 : 0;
    this.planetMat.uniforms.uOceanLevel.value = cfg.oceanLevel;
    this.planetMat.uniforms.uHasCityLights.value = cfg.hasCityLights ? 1 : 0;
    this.planetMat.uniforms.uHasIceCaps.value = cfg.hasIceCaps ? 1 : 0;
    this.planetMat.uniforms.uHasClouds.value = cfg.hasClouds ? 1 : 0;
    this.planetMat.uniforms.uAmbientTempK.value = cfg.ambientTempK;

    this.cloudMat.uniforms.uEnabled.value = cfg.hasClouds ? 1 : 0;
    this.cloudMat.uniforms.uUseCloudTex.value = isEarth ? 1.0 : 0.0;
    this.cloudMesh.visible = cfg.hasClouds;

    this.atmoMat.uniforms.uAtmoDensity.value = cfg.atmosphereDensity;
    this.atmoMat.uniforms.uRayleighColor.value.set(...cfg.atmosphereColor);
    this.atmoMat.uniforms.uSunsetColor.value.set(...cfg.sunsetColor);
    this.atmoMesh.visible = cfg.atmosphereDensity > 0.001;

    this.bordersOverlay.setVisible(this.bordersEnabled && isEarth);
    this.cityPinsOverlay.setVisible(isEarth);
    this.windStreaks.group.visible = isEarth;
    this.solver.setOceanMaskTexture(isEarth ? this.earthTextures.oceanMask : null);

    if (!isEarth) {
      this.planetaryStage.setPlanetType(
        cfg.id as NonEarthPlanetId,
        this.earthTextures.dayAlbedo
      );
    }
  }

  private updateReticleAndTrajectory(): void {
    const [tx, ty, tz] = latLonToDir(this.currentParams.targetLat, this.currentParams.targetLon);
    this._targetDir.set(tx, ty, tz).normalize();

    this.reticleGroup.position.copy(this._targetDir).multiplyScalar(1.024);
    this._quat.setFromUnitVectors(this._zAxis, this._targetDir);
    this.reticleGroup.quaternion.copy(this._quat);

    if (Math.abs(this._targetDir.y) < 0.99) {
      this._refUp.set(0, 1, 0);
    } else {
      this._refUp.set(1, 0, 0);
    }
    this._t1.crossVectors(this._refUp, this._targetDir).normalize();
    this._t2.crossVectors(this._targetDir, this._t1).normalize();
    const az = 0.45;
    this._downrange
      .copy(this._t1)
      .multiplyScalar(Math.cos(az))
      .addScaledVector(this._t2, Math.sin(az))
      .normalize();

    const thetaRad = (this.currentParams.entryAngleDeg * Math.PI) / 180;
    this._incomingFrom
      .copy(this._targetDir)
      .multiplyScalar(Math.sin(thetaRad))
      .addScaledVector(this._downrange, -Math.cos(thetaRad))
      .normalize();

    this._p0.copy(this._targetDir).multiplyScalar(1.01);
    this._p1.copy(this._p0).addScaledVector(this._incomingFrom, 0.72);
    this.trajectoryLine.geometry.setFromPoints([this._p0, this._p1]);
    this.trajectoryLine.computeLineDistances();
  }

  public launchImpact(): void {
    this.audio.unlock();
    this.currentMetrics = computeExoticImpactMetrics(this.currentParams);

    this.eventBus.emit('impact:launch', {
      impactorClass: this.currentParams.impactorClass,
      lat: this.currentParams.targetLat,
      lon: this.currentParams.targetLon,
      diameterMeters: this.currentParams.diameterMeters,
      velocityKms: this.currentParams.velocityKms,
      beta: this.currentParams.relativisticBeta,
    });

    this.cameraDirector.onImpactLaunched(this.currentParams.impactorClass);

    if (this.currentParams.impactorClass === 'rogue_planet_roche') {
      this.impactor.reset();
      this.rocheSystem.startCollapse({
        planetId: this.currentParams.planetId,
        bodyDiameterMeters: Math.max(250_000, this.currentParams.diameterMeters),
        bodyDensityKgM3: this.currentParams.rocheBodyDensityKgM3,
        targetLat: this.currentParams.targetLat,
        targetLon: this.currentParams.targetLon,
        durationSec: 12.5,
      });
      return;
    }

    this.rocheSystem.reset();
    this.impactor.launch(this.currentParams, this.currentMetrics, this.planetConfig);
  }

  private handleImpactCollision(flight: ActiveFlight): void {
    const m = flight.metrics;
    const planet = flight.planet;

    this.impactCount++;
    this.lastImpactTimestamp = this.simTimeSec;

    const rawCraterRad = (m.finalCraterKm * 0.5) / planet.radiusKm;
    const craterRadiusRad = m.isAirburst
      ? THREE.MathUtils.clamp((m.fireballRadiusKm * 1.4) / planet.radiusKm, 0.015, 0.08)
      : THREE.MathUtils.clamp(rawCraterRad, 0.016, 0.75);

    const craterDepth = m.isAirburst
      ? 0
      : THREE.MathUtils.clamp((m.craterDepthKm / planet.radiusKm) * 2.4, 0.008, 0.095);

    const peakTempK = m.isAirburst
      ? 4200
      : THREE.MathUtils.clamp(
          2800 + Math.log10(Math.max(1, m.energyMegatonsTNT)) * 680,
          2400,
          9500
        );

    const waveStrength = THREE.MathUtils.clamp(
      (Math.log10(Math.max(1, m.energyMegatonsTNT)) - 1.5) * 0.32,
      0.25,
      2.6
    );
    const ashStrength = THREE.MathUtils.clamp((m.globalTempDropC / 18.0) * 0.95, 0.04, 1.0);
    const obliqueFactor = THREE.MathUtils.clamp(1.0 - (flight.params.entryAngleDeg - 15) / 75, 0, 1);

    this._antiDir.copy(flight.targetLocalDir).negate();

    this.solver.injectImpact({
      dir: flight.targetLocalDir.clone(),
      antipodeDir: this._antiDir.clone(),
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

    const perfScale = this.perfGovernor.getParticleScale(this.currentFps, this.qualityTier);
    const baseEjectaCount = m.isPlanetaryShatter
      ? 16000
      : Math.floor(
          THREE.MathUtils.clamp(
            3000 + Math.log10(Math.max(1, m.energyMegatonsTNT)) * 1800,
            3000,
            16000
          )
        );
    const ejectaCount = Math.floor(baseEjectaCount * perfScale);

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

    this.vfx.triggerImpactVFX({
      localDir: flight.targetLocalDir,
      craterRadiusRad,
      peakTempK,
      isAirburst: m.isAirburst,
      airburstAltNorm: m.airburstAltitudeKm / planet.radiusKm,
      hasAtmosphere: planet.atmosphereDensity > 0.02,
      isShatter: m.isPlanetaryShatter,
    });

    this.globalAshIndex = Math.min(1, this.globalAshIndex + ashStrength * 0.62);
    this.globalTempAnomalyC = Math.max(-42, this.globalTempAnomalyC - m.globalTempDropC);
    if (planet.hasCityLights) {
      const dmgReach = Math.min(
        100,
        Math.pow(craterRadiusRad * 2.2, 1.3) * 65 + m.antipodalFocusIntensity * 18
      );
      this.blackoutPercent = Math.min(
        100,
        this.blackoutPercent + dmgReach * (1 - this.blackoutPercent / 100)
      );
    }

    if (m.isPlanetaryShatter) {
      this.targetShatterFactor = Math.min(1, this.targetShatterFactor + 0.95);
    }

    this.flashBoost = Math.min(1.15, 0.35 + waveStrength * 0.32);
    this.shakeIntensity = Math.min(0.055, 0.008 + waveStrength * 0.018);
    this.chromaticIntensity = Math.min(0.012, 0.0025 + waveStrength * 0.0035);
    this.magmaHeatTimer = 45.0;

    this.audio.playImpact(m.energyMegatonsTNT, m.isAirburst);

    this.eventBus.emit('impact:detonate', {
      impactorClass: flight.params.impactorClass,
      lat: flight.params.targetLat,
      lon: flight.params.targetLon,
      energyJoules: m.kineticEnergyJoules,
      energyMegatons: m.energyMegatonsTNT,
      shockwaveStrength: THREE.MathUtils.clamp(waveStrength, 0.25, 1.5),
      isAirburst: m.isAirburst,
      craterRadiusKm: m.finalCraterKm * 0.5,
    });
  }

  private handleRocheFragmentImpact(
    localDir: THREE.Vector3,
    energyMegatons: number,
    nowMs: number
  ): void {
    const planet = this.planetConfig;
    this.impactCount++;
    this.lastImpactTimestamp = this.simTimeSec;

    const craterRadiusRad = THREE.MathUtils.clamp(
      (Math.pow(Math.max(1, energyMegatons), 0.28) * 1.4) / planet.radiusKm,
      0.018,
      0.22
    );
    const craterDepth = THREE.MathUtils.clamp(craterRadiusRad * 0.35, 0.008, 0.048);
    const peakTempK = THREE.MathUtils.clamp(
      2600 + Math.log10(Math.max(1, energyMegatons)) * 420,
      2400,
      7800
    );
    const waveStrength = THREE.MathUtils.clamp(
      (Math.log10(Math.max(1, energyMegatons)) - 2.0) * 0.24,
      0.3,
      1.6
    );

    this._antiDir.copy(localDir).negate();
    this.solver.injectImpact({
      dir: localDir.clone(),
      antipodeDir: this._antiDir.clone(),
      craterRadiusRad,
      craterDepth,
      peakTempK,
      waveStrength,
      ashStrength: 0.14,
      obliqueAzimuth: 0.3,
      obliqueFactor: 0.65,
      isAirburst: false,
      isComplexCrater: true,
      antipodeStrength: 0.2,
    });

    if (Math.abs(localDir.y) < 0.99) {
      this._refUp.set(0, 1, 0);
    } else {
      this._refUp.set(1, 0, 0);
    }
    this._rocheDownrange.crossVectors(this._refUp, localDir).normalize();

    const perfScale = this.perfGovernor.getParticleScale(this.currentFps, this.qualityTier);
    this.ejecta.spawnEjectaCurtain({
      originDir: localDir,
      downrangeDir: this._rocheDownrange,
      obliqueFactor: 0.6,
      count: Math.floor(1400 * perfScale),
      minSpeed: 0.1,
      maxSpeed: 0.36,
      baseScale: 0.0014,
      peakTempK,
      craterRadiusRad,
      isShatter: false,
    });

    this.vfx.triggerImpactVFX({
      localDir,
      craterRadiusRad,
      peakTempK,
      isAirburst: false,
      airburstAltNorm: 0,
      hasAtmosphere: planet.atmosphereDensity > 0.02,
      isShatter: false,
    });

    this.globalAshIndex = Math.min(1, this.globalAshIndex + 0.04);
    this.globalTempAnomalyC = Math.max(-42, this.globalTempAnomalyC - 0.65);
    if (planet.hasCityLights) {
      this.blackoutPercent = Math.min(100, this.blackoutPercent + 2.8 * (1 - this.blackoutPercent / 100));
    }

    this.flashBoost = Math.min(1.0, Math.max(this.flashBoost, 0.45));
    this.shakeIntensity = Math.min(0.04, Math.max(this.shakeIntensity, 0.015));
    this.chromaticIntensity = Math.min(0.008, Math.max(this.chromaticIntensity, 0.003));
    this.magmaHeatTimer = 35.0;

    if (nowMs - this.lastRocheAudioMs > 280) {
      this.lastRocheAudioMs = nowMs;
      this.audio.playImpact(energyMegatons, false);
    }
  }

  public setCameraMode(mode: CameraMode): void {
    const prev = this.cameraDirector.getMode();
    this.cameraDirector.setMode(mode);
    this.eventBus.emit('camera:mode_change', { mode, previousMode: prev });
  }

  public setSunAngleDeg(deg: number): void {
    const wrapped = ((deg % 360) + 360) % 360;
    this.sunAngleDeg = wrapped;
    const rad = (wrapped * Math.PI) / 180;
    // sunAngleDeg = 0 puts bright daylight directly on camera-facing (+Z/+X) hemisphere
    this.sunDir.set(Math.sin(rad + 0.42) * 0.94, 0.34, Math.cos(rad + 0.42) * 0.94).normalize();
  }

  public setReelsGuideEnabled(enabled: boolean): void {
    this.reelsGuideEnabled = enabled;
  }

  public setLabMode(mode: LabMode): void {
    this.labMode = mode;
  }

  public setBordersEnabled(enabled: boolean): void {
    this.bordersEnabled = enabled;
    this.bordersOverlay.setVisible(enabled && this.planetConfig.id === 'earth');
  }

  public selectCity(city: CityTarget): void {
    this.currentParams = {
      ...this.currentParams,
      targetLat: city.lat,
      targetLon: city.lon,
      selectedCity: city,
    };
    this.currentMetrics = computeExoticImpactMetrics(this.currentParams);
    this.cityPinsOverlay.setSelectedCity(city.id);
    this.cityStage.applyCityTarget(city);
    this.updateReticleAndTrajectory();
    this.eventBus.emit('city:select_target', { city });
  }

  public setRotationPreset(preset: RotationPresetId): void {
    this.audio.unlock();
    this.rotationLab.setPreset(preset);
  }

  public setSpinMultiplier(mult: number): void {
    this.rotationLab.setSpinMultiplier(mult);
  }

  public setEvolutionYears(years: number): void {
    this.rotationLab.setLongTermEvolutionYears(years);
  }

  public resetRotationLab(): void {
    this.rotationLab.reset();
    this.windStreaks.reset();
    this.breakupDebris.reset();
    this.suddenStopBlastAnnounced = false;
  }

  public setPipTarget(canvas: HTMLCanvasElement | null, mode: PipViewMode): void {
    this.pipTargetCanvas = canvas;
    this.pipMode = mode;
  }

  public setCustomVideoName(name: string | null): void {
    this.customVideoName = name;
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
    this.rocheSystem.reset();
    this.vfx.reset();
    this.cityStage.reset();
    this.planetaryStage.reset();
    this.rotationLab.reset();
    this.windStreaks.reset();
    this.breakupDebris.reset();
    this.cameraDirector.reset();
    this.perfGovernor.reset();
    this.suddenStopBlastAnnounced = false;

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
    this.planetMat.uniforms.uOblateFlattening.value = 0.00335;
    this.planetMat.uniforms.uEquatorialOceanShift.value = 0;
    this.planetMat.uniforms.uTidalLockFactor.value = 0;
    this.planetMat.uniforms.uSloshWaveIntensity.value = 0;
    this.planetMat.uniforms.uCoriolisIntensity.value = 1.0;

    this.cloudMat.uniforms.uGlobalAsh.value = 0;
    this.cloudMat.uniforms.uOblateFlattening.value = 0.00335;
    this.cloudMat.uniforms.uCoriolisIntensity.value = 1.0;

    this.atmoMat.uniforms.uGlobalAsh.value = 0;
    this.atmoMesh.scale.set(1, 1, 1);
    this.bordersOverlay.setOblateFlattening(0.00335);
    this.cityPinsOverlay.setOblateFlattening(0.00335);

    this.eventBus.emit('sim:reset', {});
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
      a.download = `terraforge-v2-${Date.now()}.webm`;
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
    this.postProcessing.resize(w, h);
  };

  private handlePointerDown = (e: PointerEvent): void => {
    this.audio.unlock();
    this.isPointerDown = true;
    this.pointerDownPos.set(e.clientX, e.clientY);
  };

  private handlePointerMove = (e: PointerEvent): void => {
    if (this.renderPass.scene !== this.scene) {
      this.hoverCallback(null);
      return;
    }

    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNdc.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObject(this.planetMesh, false);
    if (hits.length > 0) {
      this._localPt.copy(hits[0].point);
      this.planetGroup.worldToLocal(this._localPt).normalize();
      const { lat, lon } = dirToLatLon(this._localPt.x, this._localPt.y, this._localPt.z);
      const terrain = classifyRealEarthTerrain(lat, lon, this.planetConfig);
      this.hoverCallback({ lat, lon, terrain });
    } else {
      this.hoverCallback(null);
    }
  };

  private handlePointerUp = (e: PointerEvent): void => {
    if (!this.isPointerDown) return;
    this.isPointerDown = false;

    if (this.renderPass.scene !== this.scene) return;
    const dist = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
    if (dist > 5) return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNdc.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    // 1. Check clickable City Pins on Earth first
    if (this.planetConfig.id === 'earth') {
      const pickedCity = this.cityPinsOverlay.raycastCityPin(this.raycaster);
      if (pickedCity) {
        this.targetSelectCallback(pickedCity.lat, pickedCity.lon, pickedCity);
        return;
      }
    }

    // 2. Otherwise intersect planet sphere
    const hits = this.raycaster.intersectObject(this.planetMesh, false);
    if (hits.length > 0) {
      this._localPt.copy(hits[0].point);
      this.planetGroup.worldToLocal(this._localPt).normalize();
      const { lat, lon } = dirToLatLon(this._localPt.x, this._localPt.y, this._localPt.z);
      const nearCity =
        this.planetConfig.id === 'earth' ? findNearestCity(lat, lon, 2.5) : null;
      this.targetSelectCallback(
        nearCity ? nearCity.lat : lat,
        nearCity ? nearCity.lon : lon,
        nearCity
      );
    }
  };

  private renderPipMonitor(nowMs: number): void {
    if (
      !this.pipTargetCanvas ||
      (this.pipMode !== 'street_pov' && this.pipMode !== 'drone') ||
      nowMs - this.lastPipRenderMs < 40
    ) {
      return;
    }
    this.lastPipRenderMs = nowMs;

    const ctx2d = this.pipTargetCanvas.getContext('2d');
    if (!ctx2d || !this.pipTempCtx || !this.pipTempCanvas || !this.pipImageData) return;

    const activeSurfaceStage = this.getActiveSurfaceStage();
    this.cameraDirector.applyToPipCamera(
      this.pipCamera,
      this.pipMode,
      activeSurfaceStage,
      this.simTimeSec
    );

    const prevTarget = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(this.pipRT);
    this.renderer.render(activeSurfaceStage.scene, this.pipCamera);
    this.renderer.readRenderTargetPixels(
      this.pipRT,
      0,
      0,
      PIP_WIDTH,
      PIP_HEIGHT,
      this.pipReadBuffer
    );
    this.renderer.setRenderTarget(prevTarget);

    this.pipImageData.data.set(this.pipReadBuffer);
    this.pipTempCtx.putImageData(this.pipImageData, 0, 0);

    // Flip vertically from WebGL bottom-up coordinates to 2D top-down canvas
    ctx2d.save();
    ctx2d.scale(1, -1);
    ctx2d.drawImage(
      this.pipTempCanvas,
      0,
      -this.pipTargetCanvas.height,
      this.pipTargetCanvas.width,
      this.pipTargetCanvas.height
    );
    ctx2d.restore();
  }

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

      // Deterministic fixed-timestep when recording video
      const baseDt = this.isRecording ? 1 / 60 : rawDt;
      const simDt = this.paused ? 0 : baseDt * this.timeScale;
      this.simTimeSec += simDt;

      if (this.isRecording) {
        this.recordingFrames++;
        this.recordingSeconds = this.recordingFrames / 60;
      }

      // Adaptive particle budget for smooth 45-60 FPS
      const perfScale = this.perfGovernor.getParticleScale(this.currentFps, this.qualityTier);
      this.ejecta.setDynamicBudgetScale(perfScale);

      // Step Rotation & Climate Lab
      this.rotationLab.step(simDt);
      const rotState = this.rotationLab.getState();

      this.planetRotation += this.planetConfig.rotationSpeed * rotState.spinMultiplier * simDt;
      this.planetGroup.rotation.y = this.planetRotation;
      this.cloudOffset += (0.008 + Math.abs(rotState.equatorialWindKmh) * 0.00018) * simDt;

      if (this.planetaryShatterFactor < this.targetShatterFactor) {
        this.planetaryShatterFactor = Math.min(
          this.targetShatterFactor,
          this.planetaryShatterFactor + simDt * 0.12
        );
      }

      // Step GPGPU Spherical Solver
      this.solver.step(
        simDt,
        this.planetConfig.ambientTempK,
        this.planetConfig.hasOcean,
        this.planetConfig.oceanLevel
      );

      // Step incoming impactor & Roche breakup
      this.planetGroup.updateMatrixWorld();
      this._invPlanetMat.setFromMatrix4(this.planetGroup.matrixWorld).transpose();
      this._sunLocalDir.copy(this.sunDir).applyMatrix3(this._invPlanetMat).normalize();

      const { impactedFlight, hudState, entryAudioIntensity } = this.impactor.step(
        simDt,
        this.simTimeSec,
        this.sunDir,
        this.planetGroup.matrixWorld
      );

      if (impactedFlight) {
        this.handleImpactCollision(impactedFlight);
      }

      this.rocheSystem.setSunLocalDir(this._sunLocalDir);
      const rocheHits = this.rocheSystem.step(simDt, this.simTimeSec, this.eventBus);
      for (let i = 0; i < rocheHits.length; i++) {
        const hit = rocheHits[i];
        this.handleRocheFragmentImpact(hit.localDir, hit.energyMegatons, nowMs);
      }

      // Step 3D ballistic ejecta curtain
      const reentryCount = this.ejecta.step(
        simDt,
        this.planetConfig.surfaceGravity / 9.80665,
        this.planetConfig.atmosphereDensity
      );
      if (reentryCount > 25 && Math.random() < 0.08 * Math.min(1, this.timeScale)) {
        this.audio.playSecondaryMeteorPop();
      }

      // Step shockwaves, fireballs, wind streaks, centrifugal breakup & 3D city stage
      this.vfx.step(simDt, this.simTimeSec);
      this.windStreaks.update(simDt, this.simTimeSec, rotState);
      this.breakupDebris.update(simDt, this.simTimeSec, rotState);
      this.cityPinsOverlay.update(this.simTimeSec);
      const activeSurfaceStage = this.getActiveSurfaceStage();
      activeSurfaceStage.update(simDt, this.simTimeSec, this.globalAshIndex);

      // Decay flashes, shake & chromatic aberration
      this.flashBoost = Math.max(0, this.flashBoost - baseDt * 1.8);
      this.shakeIntensity = Math.max(0, this.shakeIntensity - baseDt * 0.035);
      this.chromaticIntensity = Math.max(0, this.chromaticIntensity - baseDt * 0.022);
      this.postProcessing.chromaticPass.uniforms.uAmount.value = this.chromaticIntensity;

      // Reticle pulse animation
      const pulse = 1 + 0.14 * Math.sin(nowMs * 0.006);
      this.reticleRing.scale.setScalar(pulse);
      const hideReticle =
        (hudState && hudState.active && this.cameraDirector.getMode() === 'chase') ||
        this.rocheSystem.isActive();
      this.reticleGroup.visible = !hideReticle;
      this.trajectoryLine.visible = !hideReticle;

      // Update shader uniforms + oblate flattening across planet, clouds, atmosphere & borders
      const oblateF = rotState.oblateFlattening;
      const eqScale = 1.0 + oblateF * 0.35;
      const poleScale = 1.0 - oblateF * 0.65;

      this.planetMat.uniforms.uCrustSim.value = this.solver.getCrustTexture();
      this.planetMat.uniforms.uWaveSim.value = this.solver.getWaveTexture();
      this.planetMat.uniforms.uTime.value = this.simTimeSec;
      this.planetMat.uniforms.uCloudOffset.value = this.cloudOffset;
      this.planetMat.uniforms.uGlobalAsh.value = this.globalAshIndex;
      this.planetMat.uniforms.uShatterFactor.value = this.planetaryShatterFactor;
      this.planetMat.uniforms.uModelMatrix.value.copy(this.planetMesh.matrixWorld);
      this.planetMat.uniforms.uOblateFlattening.value = oblateF;
      this.planetMat.uniforms.uEquatorialOceanShift.value = rotState.equatorialOceanShift;
      this.planetMat.uniforms.uTidalLockFactor.value = rotState.tidalLockClimateFactor;
      this.planetMat.uniforms.uSloshWaveIntensity.value = rotState.sloshWaveIntensity;
      this.planetMat.uniforms.uCoriolisIntensity.value = rotState.coriolisIntensity;

      this.cloudMat.uniforms.uWaveSim.value = this.solver.getWaveTexture();
      this.cloudMat.uniforms.uCrustSim.value = this.solver.getCrustTexture();
      this.cloudMat.uniforms.uTime.value = this.simTimeSec;
      this.cloudMat.uniforms.uCloudOffset.value = this.cloudOffset;
      this.cloudMat.uniforms.uGlobalAsh.value = this.globalAshIndex;
      this.cloudMat.uniforms.uOblateFlattening.value = oblateF;
      this.cloudMat.uniforms.uCoriolisIntensity.value = rotState.coriolisIntensity;

      this.atmoMat.uniforms.uGlobalAsh.value = this.globalAshIndex;
      this.atmoMat.uniforms.uFlashBoost.value = this.flashBoost;
      this.atmoMesh.scale.set(eqScale, poleScale, eqScale);

      this.bordersOverlay.setOblateFlattening(oblateF);
      this.cityPinsOverlay.setOblateFlattening(oblateF);
      this.spaceMat.uniforms.uTime.value = this.simTimeSec;

      // Audio continuous mix
      this.magmaHeatTimer = Math.max(0, this.magmaHeatTimer - simDt);
      this.audio.updateContinuous(entryAudioIntensity, this.timeScale, this.magmaHeatTimer > 0);

      // Update Camera Director (Dual-Scale Stage Transition)
      const flight = this.impactor.getFlight();
      let flightSnap: ImpactorFlightSnapshot | null = null;
      if (flight && !flight.finished) {
        this._flightWorldPos
          .copy(this.impactor.group.position)
          .applyMatrix4(this.planetGroup.matrixWorld);
        this._flightApproachWorld
          .copy(flight.approachLocalDir)
          .applyQuaternion(this.planetGroup.quaternion)
          .normalize();
        this._flightSnapshot.active = true;
        this._flightSnapshot.finished = flight.finished;
        this._flightSnapshot.progress = flight.progress;
        this._flightSnapshot.worldPosition.copy(this._flightWorldPos);
        this._flightSnapshot.approachWorldDir.copy(this._flightApproachWorld);
        this._flightSnapshot.visualRadius = flight.visualRadius;
        flightSnap = this._flightSnapshot;
      }

      const camRes = this.cameraDirector.update(baseDt, this.simTimeSec, {
        camera: this.camera,
        controls: this.controls,
        planetGroup: this.planetGroup,
        targetLat: this.currentParams.targetLat,
        targetLon: this.currentParams.targetLon,
        cityStage: activeSurfaceStage,
        impactorFlight: flightSnap,
        shakeIntensity: this.shakeIntensity,
      });

      // Switch active RenderPass scene cleanly between Space Globe & active 3D Surface Stage
      this.renderPass.scene =
        camRes.activeStage === 'city' ? activeSurfaceStage.scene : this.scene;

      // Dynamic exposure auto-adaptation & bloom control (no impact whiteout!)
      const activeFlash =
        camRes.activeStage === 'city'
          ? Math.max(this.flashBoost, activeSurfaceStage.getFlashBoost())
          : this.flashBoost;
      const activeGlowEnergy =
        this.magmaHeatTimer > 0
          ? Math.min(1.5, 0.35 + entryAudioIntensity * 0.65)
          : entryAudioIntensity * 0.8;

      this.postProcessing.updateExposureAndBloom(
        baseDt,
        activeFlash,
        activeGlowEnergy,
        this.qualityTier
      );

      // Render main viewport (HDR -> Bloom -> Chromatic -> ACES OutputPass)
      this.postProcessing.composer.render();

      // Render secondary live PiP feed if enabled (Street POV or Drone Cam)
      this.renderPipMonitor(nowMs);

      // Emit HUD state at ~15 Hz
      if (nowMs - this.lastHudEmitMs > 65) {
        this.lastHudEmitMs = nowMs;
        this.hudCallback({
          fps: this.currentFps,
          simTimeSec: this.simTimeSec,
          timeScale: this.timeScale,
          paused: this.paused,
          cameraMode: this.cameraDirector.getMode(),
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
          labMode: this.labMode,
          impactorClass: this.currentParams.impactorClass,
          kineticSubType: this.currentParams.kineticSubType,
          bordersEnabled: this.bordersEnabled,
          selectedCity: this.currentParams.selectedCity,
          rotationState: { ...rotState },
          pipMode: this.pipMode,
          activeStage: camRes.activeStage,
          stageBlend: camRes.stageBlend,
          autoDirectorShotLabel: camRes.autoDirectorShotLabel,
          rocheProgress: this.rocheSystem.getProgress(),
          customVideoName: this.customVideoName,
          sunAngleDeg: this.sunAngleDeg,
          reelsGuideEnabled: this.reelsGuideEnabled,
        });
      }
    };

    this.rafId = requestAnimationFrame(tick);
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
    this.eventBus.clear();
    this.controls.dispose();
    this.solver.dispose();
    this.ejecta.dispose();
    this.impactor.dispose();
    this.rocheSystem.dispose();
    this.vfx.dispose();
    this.cityStage.dispose();
    this.planetaryStage.dispose();
    this.windStreaks.dispose();
    this.breakupDebris.dispose();
    this.bordersOverlay.dispose();
    this.cityPinsOverlay.dispose();
    disposeEarthTextures(this.earthTextures);
    this.audio.dispose();

    this.pipRT.dispose();
    this.planetMesh.geometry.dispose();
    this.planetMat.dispose();
    this.cloudMesh.geometry.dispose();
    this.cloudMat.dispose();
    this.atmoMesh.geometry.dispose();
    this.atmoMat.dispose();
    this.spaceMesh.geometry.dispose();
    this.spaceMat.dispose();
    this.postProcessing.dispose();
    this.renderer.dispose();
    dom.remove();
  }
}
