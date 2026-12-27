export type PlanetPresetId = 'earth' | 'mars' | 'moon' | 'lava';

export type ImpactorCompositionId = 'ice' | 'stony' | 'iron' | 'neutron';

export type CameraMode = 'orbital' | 'chase' | 'groundZero' | 'antipode';

export type QualityTier = 'balanced' | 'high' | 'ultra';

export interface PlanetConfig {
  id: PlanetPresetId;
  name: string;
  subtitle: string;
  radiusKm: number;
  massKg: number;
  surfaceGravity: number; // m/s^2
  escapeVelocityKms: number;
  hasOcean: boolean;
  oceanLevel: number; // normalized elevation threshold
  atmosphereDensity: number; // 1.0 = Earth, 0.01 = Mars, 0.0 = Moon
  atmosphereScaleHeightKm: number;
  atmosphereColor: [number, number, number];
  sunsetColor: [number, number, number];
  ambientTempK: number;
  hasCityLights: boolean;
  hasClouds: boolean;
  hasIceCaps: boolean;
  crustStrengthMPa: number;
  rotationSpeed: number; // rad/s visual
}

export interface ImpactorComposition {
  id: ImpactorCompositionId;
  name: string;
  densityKgM3: number;
  tensileStrengthMPa: number;
  color: string;
  emissiveColor: string;
  albedo: number;
}

export interface ImpactScenario {
  id: string;
  name: string;
  description: string;
  planetId: PlanetPresetId;
  diameterMeters: number;
  compositionId: ImpactorCompositionId;
  velocityKms: number;
  entryAngleDeg: number; // 15 (grazing) to 90 (vertical)
  targetLat: number; // -90 to 90
  targetLon: number; // -180 to 180
}

export interface ImpactParameters {
  planetId: PlanetPresetId;
  diameterMeters: number;
  compositionId: ImpactorCompositionId;
  velocityKms: number;
  entryAngleDeg: number;
  targetLat: number;
  targetLon: number;
}

export interface ImpactMetrics {
  massKg: number;
  kineticEnergyJoules: number;
  energyMegatonsTNT: number;
  energyGigatonsTNT: number;
  gravitationalBindingRatio: number; // E_k / U_bind
  isPlanetaryShatter: boolean;
  isAirburst: boolean;
  airburstAltitudeKm: number;
  transientCraterKm: number;
  finalCraterKm: number;
  craterDepthKm: number;
  isComplexCrater: boolean;
  richterMagnitudeMw: number;
  fireballRadiusKm: number;
  thermalRadiationRadiusKm: number;
  vaporizedOceanMassKg: number;
  ejectaMassKg: number;
  peakEjectaVelocityKms: number;
  globalTempDropC: number;
  impactWinterYears: number;
  tsunamiInitialHeightM: number;
  antipodalFocusIntensity: number; // 0..1
  targetTerrain: 'OCEAN' | 'CONTINENT' | 'HIGHLAND' | 'ICE CAP' | 'REGOLITH' | 'BASALT';
}

export interface ActiveImpactorState {
  id: number;
  active: boolean;
  phase: 'approaching' | 'entry' | 'impacted' | 'airburst';
  altitudeKm: number;
  velocityKms: number;
  surfaceTempK: number;
  progress: number; // 0..1 from spawn to impact
  targetLat: number;
  targetLon: number;
  entryAngleDeg: number;
  diameterMeters: number;
  compositionId: ImpactorCompositionId;
}

export interface SimulationHUDState {
  fps: number;
  simTimeSec: number;
  timeScale: number;
  paused: boolean;
  cameraMode: CameraMode;
  qualityTier: QualityTier;
  hudHidden: boolean;
  isRecording: boolean;
  recordingSeconds: number;
  recordingFrames: number;
  muted: boolean;
  impactCount: number;
  activeImpactor: ActiveImpactorState | null;
  globalAshIndex: number; // 0..1
  globalTempAnomalyC: number;
  blackoutPercent: number;
  planetaryShatterFactor: number; // 0..1
  lastImpactTimestamp: number;
}
