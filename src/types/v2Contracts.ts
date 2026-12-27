import type * as THREE from 'three';
import type { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import type { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import type { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import type { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type {
  ImpactMetrics,
  ImpactParameters,
  QualityTier,
  SimulationHUDState,
} from './simulation';

export type LabMode = 'impact' | 'rotation';

export type ImpactorClass =
  | 'asteroid'
  | 'comet'
  | 'relativistic_needle'
  | 'kinetic_rod'
  | 'rogue_planet_roche';

export type KineticSubType = 'tungsten_rod' | 'rogue_rocket';

export type CameraMode =
  | 'orbital'
  | 'space_dive'
  | 'drone'
  | 'street_pov'
  | 'auto_director'
  | 'chase'
  | 'groundZero'
  | 'antipode';

export type PipViewMode = 'off' | 'street_pov' | 'drone' | 'custom_video';

export type RotationPresetId =
  | 'normal'
  | 'sudden_stop'
  | 'tidally_locked'
  | 'hyper_spin';

export interface PlanetLandmark {
  id: string;
  planetId: 'mars' | 'moon' | 'lava';
  name: string;
  featureType: string;
  lat: number;
  lon: number;
  description: string;
}

export interface CityTarget {
  id: string;
  name: string;
  country: string;
  region: string;
  lat: number;
  lon: number;
  populationM: number;
  isCoastal: boolean;
  skylineStyle: 'modern' | 'historic' | 'dense';
}

export interface RotationLabState {
  preset: RotationPresetId;
  spinMultiplier: number; // 1 = 24h normal, 0 = stopped, 0.05 = tidally locked, 10..50 = hyper-spin
  targetSpinMultiplier: number;
  suddenStopActive: boolean;
  suddenStopElapsedSec: number; // time since 1-second stop began
  suddenStopRamp: number; // 0..1 deceleration progress during the 1s stop
  longTermEvolutionYears: number; // 0..10 years (maps hours -> years)
  equatorialWindKmh: number; // peak eastward wind (up to 1670 km/h on stop)
  oblateFlattening: number; // 0..0.45 equatorial bulge / polar flattening
  effectiveGravityG: number; // g_eff / g0 at equator (drops negative past critical omega)
  equatorialOceanShift: number; // -1 (polar oceans) to +1 (equatorial flood belt)
  tidalLockClimateFactor: number; // 0..1 sun-baked >100C vs dark <-100C
  coriolisIntensity: number; // 0..2.5 storm spiral strength
  criticalBreakupActive: boolean; // true when centrifugal > gravity
  sloshWaveIntensity: number; // 0..1 immediate eastward mega-tsunami slosh
}

export interface V2ImpactParameters extends ImpactParameters {
  impactorClass: ImpactorClass;
  kineticSubType: KineticSubType;
  relativisticBeta: number; // e.g. 0.9999
  rocheBodyDensityKgM3: number;
  selectedCity: CityTarget | null;
}

export interface ExoticImpactMetrics extends ImpactMetrics {
  impactorClass: ImpactorClass;
  isRelativistic: boolean;
  relativisticBeta: number;
  lorentzGamma: number;
  cherenkovYieldFactor: number;
  rocheLimitKm: number;
  rocheBreakupTriggered: boolean;
}

export interface EarthTextureSet {
  dayAlbedo: THREE.Texture;
  nightLights: THREE.Texture;
  oceanMask: THREE.Texture;
  bumpMap: THREE.Texture;
  cloudsMap: THREE.Texture;
  isProceduralFallback: boolean;
}

export interface PostProcessingHandles {
  composer: EffectComposer;
  bloomPass: UnrealBloomPass;
  chromaticPass: ShaderPass;
  outputPass: OutputPass;
  updateExposureAndBloom: (
    dt: number,
    flashBoost: number,
    activeGlowEnergy: number,
    qualityTier: QualityTier
  ) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
}

export interface SceneHandles {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  planetGroup: THREE.Group;
  cityGroup: THREE.Group;
  sunDir: THREE.Vector3;
  getTargetWorldPosition: (lat: number, lon: number, radiusScale?: number) => THREE.Vector3;
  getCityAnchorWorldPosition: () => THREE.Vector3;
  getActiveStage: () => 'space' | 'city';
  getStageBlend: () => number;
}

export interface V2HUDState extends Omit<SimulationHUDState, 'cameraMode'> {
  cameraMode: CameraMode;
  labMode: LabMode;
  impactorClass: ImpactorClass;
  kineticSubType: KineticSubType;
  bordersEnabled: boolean;
  selectedCity: CityTarget | null;
  rotationState: RotationLabState;
  pipMode: PipViewMode;
  activeStage: 'space' | 'city';
  stageBlend: number;
  autoDirectorShotLabel: string;
  rocheProgress: number; // 0..1
  customVideoName: string | null;
  sunAngleDeg: number; // 0..360 directional daylight/night angle
  reelsGuideEnabled: boolean; // 9:16 vertical Reels/Shorts framing overlay
}

export interface SimulationEventMap {
  'impact:launch': {
    impactorClass: ImpactorClass;
    lat: number;
    lon: number;
    diameterMeters: number;
    velocityKms: number;
    beta?: number;
  };
  'impact:detonate': {
    impactorClass: ImpactorClass;
    lat: number;
    lon: number;
    energyJoules: number;
    energyMegatons: number;
    shockwaveStrength: number;
    isAirburst: boolean;
    isRocheFragment?: boolean;
    craterRadiusKm: number;
  };
  'impact:roche_breakup': {
    lat: number;
    lon: number;
    fragmentCount: number;
    rocheLimitKm: number;
  };
  'city:inertial_blast': {
    windSpeedKmh: number;
    directionEastDeg: number;
    intensity: number;
    elapsedSec: number;
  };
  'city:select_target': {
    city: CityTarget;
  };
  'camera:mode_change': {
    mode: CameraMode;
    previousMode?: CameraMode;
  };
  'camera:stage_transition': {
    stage: 'space' | 'city';
    blend: number;
  };
  'rotation:preset_change': {
    preset: RotationPresetId;
  };
  'sim:reset': Record<string, never>;
}

export type SimulationEventKey = keyof SimulationEventMap;
export type SimulationEventListener<K extends SimulationEventKey> = (
  payload: SimulationEventMap[K]
) => void;

export interface SimulationEventBus {
  on<K extends SimulationEventKey>(
    event: K,
    listener: SimulationEventListener<K>
  ): () => void;
  off<K extends SimulationEventKey>(
    event: K,
    listener: SimulationEventListener<K>
  ): void;
  emit<K extends SimulationEventKey>(
    event: K,
    payload: SimulationEventMap[K]
  ): void;
  clear(): void;
}

export function createSimulationEventBus(): SimulationEventBus {
  const listeners = new Map<SimulationEventKey, Set<(payload: unknown) => void>>();

  return {
    on<K extends SimulationEventKey>(
      event: K,
      listener: SimulationEventListener<K>
    ): () => void {
      let set = listeners.get(event);
      if (!set) {
        set = new Set();
        listeners.set(event, set);
      }
      const wrapped = listener as (payload: unknown) => void;
      set.add(wrapped);
      return () => {
        set?.delete(wrapped);
      };
    },
    off<K extends SimulationEventKey>(
      event: K,
      listener: SimulationEventListener<K>
    ): void {
      const set = listeners.get(event);
      if (set) {
        set.delete(listener as (payload: unknown) => void);
      }
    },
    emit<K extends SimulationEventKey>(
      event: K,
      payload: SimulationEventMap[K]
    ): void {
      const set = listeners.get(event);
      if (!set) return;
      for (const fn of set) {
        fn(payload);
      }
    },
    clear(): void {
      listeners.clear();
    },
  };
}

export const DEFAULT_ROTATION_LAB_STATE: RotationLabState = {
  preset: 'normal',
  spinMultiplier: 1.0,
  targetSpinMultiplier: 1.0,
  suddenStopActive: false,
  suddenStopElapsedSec: 0,
  suddenStopRamp: 0,
  longTermEvolutionYears: 0,
  equatorialWindKmh: 0,
  oblateFlattening: 0.00335,
  effectiveGravityG: 1.0,
  equatorialOceanShift: 0,
  tidalLockClimateFactor: 0,
  coriolisIntensity: 1.0,
  criticalBreakupActive: false,
  sloshWaveIntensity: 0,
};
