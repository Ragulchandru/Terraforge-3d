import React, { useMemo, useState } from 'react';
import {
  Atom,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crosshair,
  Eye,
  EyeOff,
  Flame,
  Globe,
  MapPin,
  Moon,
  Orbit,
  Pause,
  PictureInPicture2,
  Play,
  Rocket,
  RotateCcw,
  Sliders,
  Smartphone,
  Sparkles,
  Sun,
  Video,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import {
  FAMOUS_SCENARIOS,
  IMPACTOR_COMPOSITIONS,
  PLANET_PRESETS,
} from '../config/presets';
import { formatLatLon } from '../physics/terrainSampler';
import type {
  ImpactScenario,
  ImpactorCompositionId,
  PlanetPresetId,
  QualityTier,
  SimulationHUDState,
} from '../types/simulation';
import type {
  CameraMode,
  CityTarget,
  ExoticImpactMetrics,
  ImpactorClass,
  KineticSubType,
  LabMode,
  PipViewMode,
  PlanetLandmark,
  RotationPresetId,
  V2HUDState,
  V2ImpactParameters,
} from '../types/v2Contracts';
import { CitySearchBar } from './CitySearchBar';
import { PipMediaOverlay } from './PipMediaOverlay';
import { RotationLabPanel } from './RotationLabPanel';
import { TelemetryPanel } from './TelemetryPanel';

export interface MissionControlV2HoverInfo {
  lat: number;
  lon: number;
  terrain: string;
}

export interface MissionControlV2Props {
  params: V2ImpactParameters;
  metrics: ExoticImpactMetrics;
  hud: V2HUDState;
  cities: CityTarget[];
  landmarks: PlanetLandmark[];
  hoverInfo: MissionControlV2HoverInfo | null;
  pipCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  syncPlaySignal?: number;
  onChangeLabMode: (mode: LabMode) => void;
  onChangeParams: (next: V2ImpactParameters) => void;
  onSelectScenario: (scenario: ImpactScenario) => void;
  onSelectCity: (city: CityTarget) => void;
  onSelectLandmark: (landmark: PlanetLandmark) => void;
  onToggleBorders: () => void;
  onLaunch: () => void;
  onReset: () => void;
  onSelectRotationPreset: (preset: RotationPresetId) => void;
  onChangeSpinMultiplier: (mult: number) => void;
  onChangeEvolutionYears: (years: number) => void;
  onViewCityStreetPov: () => void;
  onResetRotation: () => void;
  onCameraMode: (mode: CameraMode) => void;
  onTimeScale: (scale: number) => void;
  onTogglePause: () => void;
  onQualityTier: (tier: QualityTier) => void;
  onToggleRecording: () => void;
  onToggleMute: () => void;
  onToggleHud: () => void;
  onChangePipMode: (mode: PipViewMode) => void;
  onCustomVideoLoaded: (name: string | null) => void;
  onChangeSunAngle: (deg: number) => void;
  onToggleReelsGuide: () => void;
}

const MIN_LOG_D = Math.log10(50);
const MAX_LOG_D = Math.log10(3_000_000);

function diameterToSlider(d: number): number {
  const clamped = Math.max(50, Math.min(3_000_000, d));
  return ((Math.log10(clamped) - MIN_LOG_D) / (MAX_LOG_D - MIN_LOG_D)) * 1000;
}

function sliderToDiameter(val: number): number {
  const t = Math.max(0, Math.min(1, val / 1000));
  return Math.round(Math.pow(10, MIN_LOG_D + t * (MAX_LOG_D - MIN_LOG_D)));
}

function formatDiameter(d: number): string {
  if (d < 1000) return `${d.toLocaleString()} m`;
  return `${(d / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })} km`;
}

function computeLorentzGamma(beta: number): number {
  const clamped = Math.max(0, Math.min(0.99999, beta));
  return 1 / Math.sqrt(1 - clamped * clamped);
}

const IMPACTOR_CLASSES: {
  id: ImpactorClass;
  label: string;
  sub: string;
}[] = [
  { id: 'asteroid', label: 'Asteroid', sub: 'Silicate / Iron bolide' },
  { id: 'comet', label: 'Comet', sub: 'Volatile ice & dust coma' },
  {
    id: 'relativistic_needle',
    label: 'Relativistic Needle 0.9999c',
    sub: 'Cherenkov plasma beam',
  },
  { id: 'kinetic_rod', label: 'Tungsten Rod / Rocket', sub: 'Orbital kinetic strike' },
  { id: 'rogue_planet_roche', label: 'Roche Planet Collapse', sub: 'Tidal ring fragmentation' },
];

const CAMERA_MODES: { id: CameraMode; label: string; nonEarthLabel?: string }[] = [
  { id: 'orbital', label: 'Orbital' },
  { id: 'space_dive', label: 'Space Dive' },
  { id: 'drone', label: 'Drone' },
  { id: 'street_pov', label: 'Street POV', nonEarthLabel: 'Ground POV' },
  { id: 'auto_director', label: 'Auto-Director' },
];

export const MissionControlV2: React.FC<MissionControlV2Props> = ({
  params,
  metrics,
  hud,
  cities,
  landmarks,
  hoverInfo,
  pipCanvasRef,
  syncPlaySignal,
  onChangeLabMode,
  onChangeParams,
  onSelectScenario,
  onSelectCity,
  onSelectLandmark,
  onToggleBorders,
  onLaunch,
  onReset,
  onSelectRotationPreset,
  onChangeSpinMultiplier,
  onChangeEvolutionYears,
  onViewCityStreetPov,
  onResetRotation,
  onCameraMode,
  onTimeScale,
  onTogglePause,
  onQualityTier,
  onToggleRecording,
  onToggleMute,
  onToggleHud,
  onChangePipMode,
  onCustomVideoLoaded,
  onChangeSunAngle,
  onToggleReelsGuide,
}) => {
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);

  const planetConfig = PLANET_PRESETS[params.planetId];
  const isEarth = params.planetId === 'earth';
  const liveGamma = computeLorentzGamma(params.relativisticBeta);
  const effectiveSyncSignal = syncPlaySignal ?? hud.impactCount;
  const isNightView = hud.sunAngleDeg > 105 && hud.sunAngleDeg < 255;

  const telemetryHud: SimulationHUDState = useMemo(() => {
    const mappedCamera: SimulationHUDState['cameraMode'] =
      hud.cameraMode === 'chase' ||
      hud.cameraMode === 'groundZero' ||
      hud.cameraMode === 'antipode'
        ? hud.cameraMode
        : 'orbital';
    return {
      ...hud,
      cameraMode: mappedCamera,
    };
  }, [hud]);

  const handleTogglePip = () => {
    onChangePipMode(hud.pipMode === 'off' ? 'street_pov' : 'off');
  };

  if (hud.hudHidden) {
    return (
      <>
        {hud.reelsGuideEnabled && (
          <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center">
            <div className="relative h-[92vh] aspect-[9/16] rounded-2xl border border-dashed border-sky-400/55 shadow-[0_0_0_9999px_rgba(2,6,23,0.38)]">
              <span className="absolute left-2.5 top-2 rounded bg-slate-950/75 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-300">
                9:16 REELS FRAME
              </span>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={onToggleHud}
          className="fixed bottom-4 right-4 z-30 flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/60 px-3 py-1.5 text-xs text-slate-300 backdrop-blur-md transition hover:border-sky-400/60 hover:text-white"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Show HUD (H)</span>
        </button>
      </>
    );
  }

  return (
    <>
      {/* Optional 9:16 Vertical Reels Safe Frame Guide */}
      {hud.reelsGuideEnabled && (
        <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center">
          <div className="relative h-[86vh] aspect-[9/16] rounded-2xl border border-dashed border-sky-400/60 shadow-[0_0_0_9999px_rgba(2,6,23,0.35)]">
            <span className="absolute left-2.5 top-2 rounded bg-slate-950/75 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-300">
              9:16 REELS SAFE FRAME
            </span>
          </div>
        </div>
      )}

      {/* Top Mission Header */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-2 px-3 py-2.5">
        {/* Brand + Stage + Lab Mode Switcher */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2.5 rounded-2xl border border-white/10 bg-slate-950/58 px-3 py-1.5 shadow-xl shadow-black/40 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.9)]" />
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-xs font-bold tracking-widest text-slate-100 uppercase">
                  TERRAFORGE 3D
                </h1>
                <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-sky-300 ring-1 ring-sky-400/35">
                  v2.6
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase ring-1 ${
                    hud.activeStage === 'city'
                      ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/35'
                      : 'bg-indigo-500/15 text-indigo-300 ring-indigo-400/35'
                  }`}
                >
                  {hud.activeStage === 'city'
                    ? isEarth
                      ? '3D CITY STAGE'
                      : '3D SURFACE STAGE'
                    : 'ORBITAL SPACE'}
                </span>
              </div>
            </div>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-slate-900/65 p-0.5">
            <button
              type="button"
              onClick={() => onChangeLabMode('impact')}
              className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold tracking-wider uppercase transition ${
                hud.labMode === 'impact'
                  ? 'bg-gradient-to-r from-orange-500/85 to-red-500/85 text-white shadow-sm shadow-orange-500/30'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <Flame className="h-3 w-3" />
              <span>IMPACT LAB</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeLabMode('rotation')}
              className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold tracking-wider uppercase transition ${
                hud.labMode === 'rotation'
                  ? 'bg-gradient-to-r from-sky-500/85 to-cyan-500/85 text-white shadow-sm shadow-sky-500/30'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <Compass className="h-3 w-3" />
              <span>SPIN LAB</span>
            </button>
          </div>
        </div>

        {/* Cursor Geolocation Pill, Recording Badge & GitHub Credit */}
        <div className="pointer-events-auto flex items-center gap-2">
          {hoverInfo && (
            <div className="rounded-xl border border-slate-700/50 bg-slate-950/72 px-3.5 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-xl">
              <span className="text-slate-400">CURSOR: </span>
              <span>{formatLatLon(hoverInfo.lat, hoverInfo.lon)}</span>
              <span className="mx-2 text-slate-600">|</span>
              <span
                className={
                  hoverInfo.terrain === 'OCEAN'
                    ? 'font-semibold text-sky-300'
                    : 'font-semibold text-emerald-300'
                }
              >
                {hoverInfo.terrain}
              </span>
            </div>
          )}

          {hud.isRecording && (
            <div className="flex items-center gap-2 rounded-xl border border-red-500/60 bg-red-950/80 px-3 py-1.5 font-mono text-[11px] font-semibold text-red-200 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
              <span>
                60FPS LOCK · {hud.recordingSeconds.toFixed(1)}s ({hud.recordingFrames}f)
              </span>
            </div>
          )}

          <div className="flex items-center rounded-xl border border-white/10 bg-slate-950/58 px-2.5 py-1.5 text-[11px] text-slate-300 shadow-lg shadow-black/40 backdrop-blur-xl">
            <a
              href="https://github.com/Ragulchandru"
              target="_blank"
              rel="noopener noreferrer"
              title="Ragul N on GitHub (github.com/Ragulchandru)"
              className="flex items-center gap-1.5 font-medium text-slate-200 transition hover:text-sky-300"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-3.5 w-3.5 fill-current"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span>Ragulchandru</span>
            </a>
            <span className="mx-1.5 text-slate-600">·</span>
            <a
              href="https://github.com/Ragulchandru/Terraforge-3d"
              target="_blank"
              rel="noopener noreferrer"
              title="Open repository: github.com/Ragulchandru/Terraforge-3d"
              className="font-mono text-[10px] text-sky-300/85 transition hover:text-sky-200"
            >
              Repo ↗
            </a>
          </div>
        </div>
      </header>

      {/* Exotic Impactor / Roche Limit / Relativistic Gamma Banner */}
      {hud.labMode === 'impact' && params.impactorClass !== 'asteroid' && (
        <div className="pointer-events-none fixed left-1/2 top-[76px] z-20 hidden -translate-x-1/2 xl:flex">
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-slate-700/60 bg-slate-950/80 px-3.5 py-1.5 text-[11px] shadow-lg backdrop-blur-xl">
            {params.impactorClass === 'relativistic_needle' && (
              <>
                <Atom className="h-4 w-4 text-cyan-400" />
                <span className="font-semibold text-cyan-200 uppercase">Relativistic Beam</span>
                <span className="font-mono text-sky-300">
                  β = {params.relativisticBeta.toFixed(4)}c
                </span>
                <span className="text-slate-600">|</span>
                <span className="font-mono font-bold text-amber-300">
                  γ = {metrics.lorentzGamma.toFixed(2)}
                </span>
                <span className="text-slate-600">|</span>
                <span className="font-mono text-cyan-300">
                  Cherenkov ×{metrics.cherenkovYieldFactor.toFixed(1)}
                </span>
              </>
            )}

            {params.impactorClass === 'rogue_planet_roche' && (
              <>
                <Orbit className="h-4 w-4 text-violet-400" />
                <span className="font-semibold text-violet-200 uppercase">
                  Roche Limit Tidal Collapse
                </span>
                <span className="font-mono text-violet-300">
                  R_roche = {Math.round(metrics.rocheLimitKm).toLocaleString()} km
                </span>
                <span className="text-slate-600">|</span>
                <span className="font-mono font-semibold text-orange-300">
                  {metrics.rocheBreakupTriggered
                    ? `RING FRAGMENTATION ${(hud.rocheProgress * 100).toFixed(0)}%`
                    : 'APPROACH PHASE'}
                </span>
              </>
            )}

            {params.impactorClass === 'kinetic_rod' && (
              <>
                <Rocket className="h-4 w-4 text-amber-400" />
                <span className="font-semibold text-amber-200 uppercase">
                  {params.kineticSubType === 'tungsten_rod'
                    ? 'Orbital Tungsten Rod (Kinetic)'
                    : 'Rogue ICBM / Orbital Rocket'}
                </span>
                <span className="text-slate-600">|</span>
                <span className="font-mono text-slate-300">
                  {params.velocityKms.toFixed(1)} km/s precision strike
                </span>
              </>
            )}

            {params.impactorClass === 'comet' && (
              <>
                <Zap className="h-4 w-4 text-sky-400" />
                <span className="font-semibold text-sky-200 uppercase">
                  Hypervelocity Volatile Comet
                </span>
                <span className="text-slate-600">|</span>
                <span className="font-mono text-slate-300">
                  High-albedo coma &amp; upper-troposphere ablation
                </span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Left Control Panel */}
      {leftCollapsed ? (
        <button
          type="button"
          onClick={() => setLeftCollapsed(false)}
          title="Expand Mission Control"
          className="fixed left-3 top-16 z-20 flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-950/60 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 backdrop-blur-xl transition hover:border-sky-400/50 hover:text-sky-300"
        >
          {hud.labMode === 'impact' ? (
            <Flame className="h-3.5 w-3.5 text-orange-400" />
          ) : (
            <Compass className="h-3.5 w-3.5 text-sky-400" />
          )}
          <span>{hud.labMode === 'impact' ? 'IMPACT LAB' : 'SPIN LAB'}</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      ) : (
        <aside className="fixed left-3 top-16 z-20 flex max-h-[calc(100vh-140px)] w-[258px] flex-col rounded-2xl border border-white/10 bg-slate-950/58 shadow-2xl shadow-black/50 backdrop-blur-xl">
          {/* Panel Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2.5">
            <div className="flex items-center gap-2">
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-md ring-1 ${
                  hud.labMode === 'impact'
                    ? 'bg-orange-500/15 text-orange-400 ring-orange-500/30'
                    : 'bg-sky-500/15 text-sky-400 ring-sky-500/30'
                }`}
              >
                {hud.labMode === 'impact' ? (
                  <Flame className="h-3 w-3" />
                ) : (
                  <Compass className="h-3 w-3" />
                )}
              </div>
              <span className="text-[11px] font-semibold tracking-wider text-slate-200 uppercase">
                {hud.labMode === 'impact' ? 'Impact Lab' : 'Planet Spin Lab'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLeftCollapsed(true)}
              className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-slate-100"
              title="Collapse panel"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
          </div>

          {hud.labMode === 'rotation' ? (
            <RotationLabPanel
              state={hud.rotationState}
              onSelectPreset={onSelectRotationPreset}
              onChangeSpinMultiplier={onChangeSpinMultiplier}
              onChangeEvolutionYears={onChangeEvolutionYears}
              onViewCityStreetPov={onViewCityStreetPov}
              onReset={onResetRotation}
            />
          ) : (
            <>
              <div className="tf-scroll flex-1 space-y-3.5 overflow-y-auto px-4 py-3.5 text-xs">
                {/* Impactor Class Selector */}
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                    <Atom className="h-3 w-3 text-orange-400" />
                    <span>Impactor Class</span>
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {IMPACTOR_CLASSES.map((cls) => {
                      const active = params.impactorClass === cls.id;
                      return (
                        <button
                          key={cls.id}
                          type="button"
                          onClick={() => onChangeParams({ ...params, impactorClass: cls.id })}
                          className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-left transition ${
                            active
                              ? 'border-orange-400/75 bg-orange-500/18 text-orange-100'
                              : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                          }`}
                        >
                          <span className="text-[11px] font-semibold">{cls.label}</span>
                          <span className="text-[9px] text-slate-400">{cls.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sub-controls: Kinetic Rod / Rogue Rocket */}
                {params.impactorClass === 'kinetic_rod' && (
                  <div className="rounded-xl border border-amber-500/35 bg-amber-950/25 p-2.5">
                    <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                      Kinetic Munition Type
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        [
                          { id: 'tungsten_rod', label: 'Tungsten Rod' },
                          { id: 'rogue_rocket', label: 'Rogue Rocket' },
                        ] as { id: KineticSubType; label: string }[]
                      ).map((sub) => {
                        const active = params.kineticSubType === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() =>
                              onChangeParams({ ...params, kineticSubType: sub.id })
                            }
                            className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium transition ${
                              active
                                ? 'border-amber-400/70 bg-amber-500/20 text-amber-100'
                                : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {sub.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Sub-controls: Relativistic Needle Beta & Lorentz Gamma */}
                {params.impactorClass === 'relativistic_needle' && (
                  <div className="space-y-1.5 rounded-xl border border-cyan-500/35 bg-cyan-950/25 p-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-cyan-200">
                        Velocity Fraction (β)
                      </span>
                      <span className="font-mono text-xs font-bold text-cyan-300">
                        {params.relativisticBeta.toFixed(4)}c · γ={liveGamma.toFixed(2)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.9}
                      max={0.9999}
                      step={0.0001}
                      value={params.relativisticBeta}
                      onChange={(e) =>
                        onChangeParams({
                          ...params,
                          relativisticBeta: Number(e.target.value),
                        })
                      }
                      aria-label="Relativistic Beta Fraction"
                      className="tf-slider w-full"
                    />
                    <div className="flex justify-between font-mono text-[9px] text-slate-400">
                      <span>0.90c (γ=2.29)</span>
                      <span>0.99c (γ=7.09)</span>
                      <span>0.9999c (γ=70.7)</span>
                    </div>
                  </div>
                )}

                {/* Target Body */}
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                    <Globe className="h-3 w-3 text-sky-400" />
                    <span>Target Body</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(Object.keys(PLANET_PRESETS) as PlanetPresetId[]).map((pid) => {
                      const active = params.planetId === pid;
                      return (
                        <button
                          key={pid}
                          type="button"
                          onClick={() => onChangeParams({ ...params, planetId: pid })}
                          className={`rounded-lg border px-2 py-1.5 text-[11px] font-medium capitalize transition ${
                            active
                              ? 'border-sky-400/70 bg-sky-500/20 text-sky-200 shadow-inner shadow-sky-500/10'
                              : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                          }`}
                        >
                          {pid}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Earth City Search & Borders OR Non-Earth Planetary Landmarks */}
                {isEarth ? (
                  <CitySearchBar
                    cities={cities}
                    selectedCity={params.selectedCity}
                    onSelectCity={onSelectCity}
                    bordersEnabled={hud.bordersEnabled}
                    onToggleBorders={onToggleBorders}
                  />
                ) : (
                  <div className="space-y-1.5 rounded-xl border border-white/10 bg-slate-900/50 p-2.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                      <MapPin className="h-3 w-3" />
                      <span>{planetConfig.name} Landmarks</span>
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {landmarks.map((lm) => {
                        const active =
                          Math.abs(params.targetLat - lm.lat) < 0.5 &&
                          Math.abs(params.targetLon - lm.lon) < 0.5;
                        return (
                          <button
                            key={lm.id}
                            type="button"
                            onClick={() => onSelectLandmark(lm)}
                            title={lm.description}
                            className={`flex items-center justify-between rounded-lg border px-2 py-1 text-left transition ${
                              active
                                ? 'border-amber-400/70 bg-amber-500/18 text-amber-100'
                                : 'border-white/5 bg-slate-900/55 text-slate-300 hover:border-white/20 hover:text-white'
                            }`}
                          >
                            <span className="truncate text-[11px] font-medium">{lm.name}</span>
                            <span className="text-[9px] text-slate-400">{lm.featureType}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Famous Presets */}
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                    <Sparkles className="h-3 w-3 text-amber-400" />
                    <span>Historical &amp; Extreme Scenarios</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {FAMOUS_SCENARIOS.map((sc) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => onSelectScenario(sc)}
                        title={sc.description}
                        className="rounded-lg border border-slate-800/90 bg-slate-900/65 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-amber-400/50 hover:bg-amber-500/10 hover:text-amber-200"
                      >
                        {sc.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Impactor Diameter */}
                <div className="space-y-1.5 border-t border-slate-800/80 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-300">
                      Impactor Diameter
                    </span>
                    <span className="font-mono text-xs font-semibold text-sky-300">
                      {formatDiameter(params.diameterMeters)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1000}
                    value={diameterToSlider(params.diameterMeters)}
                    onChange={(e) =>
                      onChangeParams({
                        ...params,
                        diameterMeters: sliderToDiameter(Number(e.target.value)),
                      })
                    }
                    aria-label="Impactor Diameter"
                    className="tf-slider w-full"
                  />
                  <div className="flex justify-between font-mono text-[10px] text-slate-500">
                    <span>50m</span>
                    <span>10km</span>
                    <span>500km</span>
                    <span>3,000km</span>
                  </div>
                </div>

                {/* Composition */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-300">
                      Composition &amp; Density
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">
                      {IMPACTOR_COMPOSITIONS[
                        params.compositionId
                      ].densityKgM3.toLocaleString()}{' '}
                      kg/m³
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      Object.keys(IMPACTOR_COMPOSITIONS) as ImpactorCompositionId[]
                    ).map((cid) => {
                      const c = IMPACTOR_COMPOSITIONS[cid];
                      const active = params.compositionId === cid;
                      return (
                        <button
                          key={cid}
                          type="button"
                          onClick={() =>
                            onChangeParams({ ...params, compositionId: cid })
                          }
                          className={`rounded-lg border px-2.5 py-1.5 text-left text-[11px] transition ${
                            active
                              ? 'border-orange-400/70 bg-orange-500/15 text-orange-200'
                              : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                          }`}
                        >
                          <div className="truncate font-medium">{c.name}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Velocity */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-300">
                      Impact Velocity
                    </span>
                    <span className="font-mono text-xs font-semibold text-orange-300">
                      {params.velocityKms.toFixed(1)} km/s
                    </span>
                  </div>
                  <input
                    type="range"
                    min={11.2}
                    max={72}
                    step={0.1}
                    value={params.velocityKms}
                    onChange={(e) =>
                      onChangeParams({
                        ...params,
                        velocityKms: Number(e.target.value),
                      })
                    }
                    aria-label="Impact Velocity"
                    className="tf-slider w-full"
                  />
                  <div className="flex justify-between font-mono text-[10px] text-slate-500">
                    <span>11.2 km/s (Escape)</span>
                    <span>72 km/s (Comet)</span>
                  </div>
                </div>

                {/* Entry Angle */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-300">
                      Trajectory Entry Angle
                    </span>
                    <span className="font-mono text-xs font-semibold text-amber-300">
                      {params.entryAngleDeg}°{' '}
                      {params.entryAngleDeg < 28
                        ? '(Oblique)'
                        : params.entryAngleDeg > 75
                          ? '(Vertical)'
                          : ''}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={90}
                    step={1}
                    value={params.entryAngleDeg}
                    onChange={(e) =>
                      onChangeParams({
                        ...params,
                        entryAngleDeg: Number(e.target.value),
                      })
                    }
                    aria-label="Trajectory Entry Angle"
                    className="tf-slider w-full"
                  />
                  <div className="flex justify-between font-mono text-[10px] text-slate-500">
                    <span>15° Grazing</span>
                    <span>45° Typical</span>
                    <span>90° Zenith</span>
                  </div>
                </div>

                {/* Target Lock Coordinates */}
                <div className="rounded-xl border border-slate-800/90 bg-slate-900/55 p-2.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5 font-medium text-slate-300">
                      <Crosshair className="h-3.5 w-3.5 text-sky-400" />
                      Target Lock
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                        metrics.targetTerrain === 'OCEAN'
                          ? 'bg-sky-500/20 text-sky-300'
                          : 'bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {metrics.targetTerrain}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-xs text-slate-200">
                    {formatLatLon(params.targetLat, params.targetLon)}
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-500">
                    Click anywhere on the 3D globe or pick a city above
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="flex gap-2 border-t border-slate-800/80 p-3.5">
                <button
                  type="button"
                  onClick={onLaunch}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-lg shadow-orange-600/30 transition hover:brightness-110 active:scale-[0.98]"
                >
                  <Flame className="h-4 w-4" />
                  <span>Launch Impact</span>
                  <span className="rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px] font-medium">
                    SPACE
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onReset}
                  title="Reset Planet Crust & Atmosphere"
                  className="flex items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/80 px-3 py-2.5 text-slate-300 transition hover:border-slate-500 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </aside>
      )}

      {/* Right Astrophysics Telemetry Panel */}
      <TelemetryPanel
        metrics={metrics}
        hud={telemetryHud}
        collapsed={rightCollapsed}
        onToggleCollapse={() => setRightCollapsed((v) => !v)}
      />

      {/* Corner PiP Media Monitor */}
      <PipMediaOverlay
        pipMode={hud.pipMode}
        onChangePipMode={onChangePipMode}
        pipCanvasRef={pipCanvasRef}
        isRecording={hud.isRecording}
        customVideoName={hud.customVideoName}
        onCustomVideoLoaded={onCustomVideoLoaded}
        syncPlaySignal={effectiveSyncSignal}
      />

      {/* Single-Row Sleek Floating Bottom Dock */}
      <footer className="fixed bottom-3 left-1/2 z-20 flex max-w-[97vw] -translate-x-1/2 items-center gap-1.5 overflow-x-auto whitespace-nowrap rounded-2xl border border-white/10 bg-slate-950/60 px-2.5 py-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl">
        {/* Camera Mode Bar */}
        <div className="flex items-center gap-0.5 border-r border-white/10 pr-2">
          <Camera className="mr-1 h-3.5 w-3.5 shrink-0 text-sky-400" />
          {CAMERA_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onCameraMode(m.id)}
              className={`rounded-lg px-2 py-1 text-[10px] font-medium transition ${
                hud.cameraMode === m.id
                  ? 'bg-sky-500/25 text-sky-200 ring-1 ring-sky-400/60'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {!isEarth && m.nonEarthLabel ? m.nonEarthLabel : m.label}
            </button>
          ))}
          {hud.cameraMode === 'auto_director' && hud.autoDirectorShotLabel && (
            <span className="ml-1 rounded-md bg-amber-500/20 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-amber-300 ring-1 ring-amber-400/40">
              {hud.autoDirectorShotLabel}
            </span>
          )}
        </div>

        {/* Speed & Pause */}
        <div className="flex items-center gap-1.5 border-r border-white/10 pr-2">
          <button
            type="button"
            onClick={onTogglePause}
            className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/10 bg-slate-900/70 text-slate-200 transition hover:border-sky-400/60 hover:text-sky-300"
            title={hud.paused ? 'Resume Simulation' : 'Pause Simulation'}
          >
            {hud.paused ? (
              <Play className="h-3 w-3" />
            ) : (
              <Pause className="h-3 w-3" />
            )}
          </button>

          <input
            type="range"
            min={0.02}
            max={10}
            step={0.01}
            value={hud.timeScale}
            onChange={(e) => onTimeScale(Number(e.target.value))}
            className="tf-slider w-14"
            title="Time Dilation (0.02x - 10x)"
            aria-label="Time Dilation"
          />
          <span className="w-9 font-mono text-[10px] font-semibold text-amber-300">
            {hud.timeScale < 1 ? hud.timeScale.toFixed(2) : hud.timeScale.toFixed(1)}x
          </span>
        </div>

        {/* Day / Night / Sun Angle Control */}
        <div className="flex items-center gap-1.5 border-r border-white/10 pr-2">
          <button
            type="button"
            onClick={() => onChangeSunAngle(isNightView ? 12 : 192)}
            title="Flip Day / Night Hemisphere Lighting"
            className={`flex h-6 items-center gap-1 rounded-lg border px-1.5 text-[10px] font-semibold transition ${
              isNightView
                ? 'border-indigo-400/50 bg-indigo-500/20 text-indigo-200'
                : 'border-amber-400/50 bg-amber-500/20 text-amber-200'
            }`}
          >
            {isNightView ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
            <span>{isNightView ? 'Night' : 'Day'}</span>
          </button>
          <input
            type="range"
            min={0}
            max={360}
            step={1}
            value={Math.round(hud.sunAngleDeg)}
            onChange={(e) => onChangeSunAngle(Number(e.target.value))}
            className="tf-slider w-14"
            title={`Sun Angle: ${Math.round(hud.sunAngleDeg)}°`}
            aria-label="Sun Angle"
          />
        </div>

        {/* Quality & FPS */}
        <div className="flex items-center gap-1 border-r border-white/10 pr-2">
          <Sliders className="h-3 w-3 text-slate-400" />
          <select
            value={hud.qualityTier}
            onChange={(e) => onQualityTier(e.target.value as QualityTier)}
            aria-label="Quality Tier"
            className="rounded-lg border border-white/10 bg-slate-900/80 px-1.5 py-0.5 text-[10px] font-medium text-slate-200 outline-none focus:border-sky-400"
          >
            <option value="balanced">Balanced</option>
            <option value="high">High</option>
            <option value="ultra">Ultra</option>
          </select>
          <span className="font-mono text-[10px] text-emerald-400">{hud.fps} FPS</span>
        </div>

        {/* PiP, REC, 9:16 Reels Guide, Mute & Clean HUD */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleTogglePip}
            title="Toggle Picture-in-Picture Monitor"
            className={`flex h-6 items-center gap-1 rounded-lg border px-1.5 text-[10px] font-medium transition ${
              hud.pipMode !== 'off'
                ? 'border-sky-400/60 bg-sky-500/20 text-sky-200'
                : 'border-white/10 bg-slate-900/70 text-slate-300 hover:border-sky-400/60 hover:text-sky-300'
            }`}
          >
            <PictureInPicture2 className="h-3 w-3" />
            <span>PiP</span>
          </button>

          <button
            type="button"
            onClick={onToggleRecording}
            title="Deterministic 60 FPS Video Capture (R)"
            className={`flex h-6 items-center gap-1 rounded-lg border px-2 text-[10px] font-semibold transition ${
              hud.isRecording
                ? 'border-red-500/80 bg-red-500/25 text-red-200 animate-pulse'
                : 'border-white/10 bg-slate-900/70 text-slate-300 hover:border-red-400/60 hover:text-red-300'
            }`}
          >
            <Video className="h-3 w-3" />
            <span>
              {hud.isRecording ? `REC ${hud.recordingSeconds.toFixed(1)}s` : 'REC 60FPS'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleReelsGuide}
            title="Toggle 9:16 Vertical Reels Safe Frame Guide"
            className={`flex h-6 items-center gap-1 rounded-lg border px-1.5 text-[10px] font-medium transition ${
              hud.reelsGuideEnabled
                ? 'border-sky-400/60 bg-sky-500/20 text-sky-200'
                : 'border-white/10 bg-slate-900/70 text-slate-300 hover:border-sky-400/60 hover:text-sky-300'
            }`}
          >
            <Smartphone className="h-3 w-3" />
            <span>9:16</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            title={hud.muted ? 'Unmute Procedural Audio' : 'Mute Audio'}
            className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/10 bg-slate-900/70 text-slate-300 transition hover:border-sky-400/60 hover:text-sky-300"
          >
            {hud.muted ? (
              <VolumeX className="h-3 w-3 text-slate-500" />
            ) : (
              <Volume2 className="h-3 w-3 text-sky-300" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleHud}
            title="Hide HUD (Press H to toggle)"
            className="flex h-6 items-center gap-1 rounded-lg border border-white/10 bg-slate-900/70 px-1.5 text-[10px] text-slate-300 transition hover:border-white/30 hover:text-white"
          >
            <EyeOff className="h-3 w-3" />
            <span className="font-mono text-[9px]">H</span>
          </button>
        </div>
      </footer>
    </>
  );
};
