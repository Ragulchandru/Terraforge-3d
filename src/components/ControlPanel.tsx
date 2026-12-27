import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Flame,
  Globe,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  FAMOUS_SCENARIOS,
  IMPACTOR_COMPOSITIONS,
  PLANET_PRESETS,
} from '../config/presets';
import { formatLatLon } from '../physics/terrainSampler';
import {
  ImpactMetrics,
  ImpactParameters,
  ImpactScenario,
  ImpactorCompositionId,
  PlanetPresetId,
} from '../types/simulation';

interface ControlPanelProps {
  params: ImpactParameters;
  metrics: ImpactMetrics;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onChangeParams: (next: ImpactParameters) => void;
  onSelectScenario: (scenario: ImpactScenario) => void;
  onLaunch: () => void;
  onReset: () => void;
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

export const ControlPanel: React.FC<ControlPanelProps> = ({
  params,
  metrics,
  collapsed,
  onToggleCollapse,
  onChangeParams,
  onSelectScenario,
  onLaunch,
  onReset,
}) => {
  if (collapsed) {
    return (
      <button
        onClick={onToggleCollapse}
        title="Expand Mission Control"
        className="fixed left-4 top-20 z-20 flex items-center gap-1.5 rounded-xl border border-slate-700/60 bg-slate-950/75 px-3 py-2 text-xs font-medium text-slate-200 backdrop-blur-xl transition hover:border-sky-500/60 hover:text-sky-300"
      >
        <Flame className="h-3.5 w-3.5 text-orange-400" />
        <span>IMPACTOR</span>
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    );
  }

  return (
    <aside className="fixed left-4 top-20 z-20 flex max-h-[calc(100vh-165px)] w-[332px] flex-col rounded-2xl border border-slate-700/50 bg-slate-950/72 shadow-2xl shadow-black/60 backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/30">
            <Flame className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
            Kinetic Mission Control
          </span>
        </div>
        <button
          onClick={onToggleCollapse}
          className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-800/80 hover:text-slate-100"
          title="Collapse panel"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      <div className="tf-scroll flex-1 space-y-4 overflow-y-auto px-4 py-3.5 text-xs">
        {/* Target World */}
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

        {/* Famous Presets */}
        <div>
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
            <Sparkles className="h-3 w-3 text-amber-400" />
            <span>Historical & Extreme Scenarios</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FAMOUS_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                onClick={() => onSelectScenario(sc)}
                title={sc.description}
                className="rounded-lg border border-slate-800/90 bg-slate-900/65 px-2.5 py-1 text-[11px] text-slate-300 transition hover:border-amber-400/50 hover:bg-amber-500/10 hover:text-amber-200"
              >
                {sc.name}
              </button>
            ))}
          </div>
        </div>

        {/* Impactor Diameter (Logarithmic 50m -> 3,000km) */}
        <div className="space-y-1.5 border-t border-slate-800/80 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-300">Impactor Diameter</span>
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
              onChangeParams({ ...params, diameterMeters: sliderToDiameter(Number(e.target.value)) })
            }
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
            <span className="text-[11px] font-medium text-slate-300">Composition & Density</span>
            <span className="font-mono text-[10px] text-slate-400">
              {IMPACTOR_COMPOSITIONS[params.compositionId].densityKgM3.toLocaleString()} kg/m³
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {(Object.keys(IMPACTOR_COMPOSITIONS) as ImpactorCompositionId[]).map((cid) => {
              const c = IMPACTOR_COMPOSITIONS[cid];
              const active = params.compositionId === cid;
              return (
                <button
                  key={cid}
                  onClick={() => onChangeParams({ ...params, compositionId: cid })}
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
            <span className="text-[11px] font-medium text-slate-300">Impact Velocity</span>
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
            onChange={(e) => onChangeParams({ ...params, velocityKms: Number(e.target.value) })}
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
            <span className="text-[11px] font-medium text-slate-300">Trajectory Entry Angle</span>
            <span className="font-mono text-xs font-semibold text-amber-300">
              {params.entryAngleDeg}° {params.entryAngleDeg < 28 ? '(Oblique)' : params.entryAngleDeg > 75 ? '(Vertical)' : ''}
            </span>
          </div>
          <input
            type="range"
            min={15}
            max={90}
            step={1}
            value={params.entryAngleDeg}
            onChange={(e) => onChangeParams({ ...params, entryAngleDeg: Number(e.target.value) })}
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
            Click anywhere on the 3D globe to retarget
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="flex gap-2 border-t border-slate-800/80 p-3.5">
        <button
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
          onClick={onReset}
          title="Reset Planet Crust & Atmosphere"
          className="flex items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/80 px-3 py-2.5 text-slate-300 transition hover:border-slate-500 hover:text-white"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
};
