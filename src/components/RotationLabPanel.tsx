import React from 'react';
import {
  AlertTriangle,
  Clock,
  Compass,
  Eye,
  Flame,
  Gauge,
  RotateCcw,
  Snowflake,
  Waves,
  Wind,
} from 'lucide-react';
import type { RotationLabState, RotationPresetId } from '../types/v2Contracts';

export interface RotationLabPanelProps {
  state: RotationLabState;
  onSelectPreset: (preset: RotationPresetId) => void;
  onChangeSpinMultiplier: (mult: number) => void;
  onChangeEvolutionYears: (years: number) => void;
  onViewCityStreetPov: () => void;
  onReset: () => void;
}

const ONE_DAY_YEARS = 1 / 365;
const ONE_MONTH_YEARS = 30 / 365;

function sliderToYears(val: number): number {
  const clamped = Math.max(0, Math.min(1000, val));
  if (clamped <= 0) return 0;
  if (clamped <= 200) {
    return (clamped / 200) * ONE_DAY_YEARS;
  }
  if (clamped <= 450) {
    const t = (clamped - 200) / 250;
    return ONE_DAY_YEARS + t * (ONE_MONTH_YEARS - ONE_DAY_YEARS);
  }
  if (clamped <= 700) {
    const t = (clamped - 450) / 250;
    return ONE_MONTH_YEARS + t * (1 - ONE_MONTH_YEARS);
  }
  const t = (clamped - 700) / 300;
  return 1 + t * 9;
}

function yearsToSlider(years: number): number {
  const y = Math.max(0, Math.min(10, years));
  if (y <= 0) return 0;
  if (y <= ONE_DAY_YEARS) {
    return Math.round((y / ONE_DAY_YEARS) * 200);
  }
  if (y <= ONE_MONTH_YEARS) {
    return Math.round(200 + ((y - ONE_DAY_YEARS) / (ONE_MONTH_YEARS - ONE_DAY_YEARS)) * 250);
  }
  if (y < 1) {
    return Math.round(450 + ((y - ONE_MONTH_YEARS) / (1 - ONE_MONTH_YEARS)) * 250);
  }
  return Math.round(700 + ((y - 1) / 9) * 300);
}

function formatEvolutionTime(years: number): string {
  if (years <= 0.00001) return '0s Immediate';
  if (years < ONE_DAY_YEARS) {
    const hours = Math.max(1, Math.round(years * 365 * 24));
    return `${hours} ${hours === 1 ? 'Hour' : 'Hours'}`;
  }
  if (years < ONE_MONTH_YEARS) {
    const days = Math.max(1, Math.round(years * 365));
    return `${days} ${days === 1 ? 'Day' : 'Days'}`;
  }
  if (years < 1) {
    const months = Math.max(1, Math.round(years * 12));
    return `${months} ${months === 1 ? 'Month' : 'Months'}`;
  }
  return years >= 9.95 ? '10.0 Years' : `${years.toFixed(1)} Years`;
}

function formatDayLength(spinMult: number): string {
  if (spinMult <= 0.001) return '∞ (Stopped)';
  const hours = 24 / spinMult;
  if (hours >= 48) return `${(hours / 24).toFixed(1)} days`;
  if (hours >= 1) return `${hours.toFixed(1)} hrs`;
  return `${(hours * 60).toFixed(1)} min`;
}

const PRESETS: {
  id: RotationPresetId;
  label: string;
  sub: string;
  accent: string;
}[] = [
  {
    id: 'normal',
    label: '1x Normal (24h / 1,670 km/h)',
    sub: 'Standard sidereal rotation & Coriolis',
    accent: 'sky',
  },
  {
    id: 'sudden_stop',
    label: 'SUDDEN STOP (0x in 1s)',
    sub: '1,670 km/h supersonic inertia blast',
    accent: 'red',
  },
  {
    id: 'tidally_locked',
    label: 'Tidally Locked (0.05x)',
    sub: 'Sun-baked >100°C vs frozen <-100°C',
    accent: 'amber',
  },
  {
    id: 'hyper_spin',
    label: 'Hyper-Spin (10x → 50x)',
    sub: 'Equatorial ocean bulge & 17x breakup',
    accent: 'violet',
  },
];

/**
 * Interactive Planet Spin & Rotation Lab control suite for sudden stops,
 * tidal locking, hyper-spin oblateness, and multi-year climate/ocean shift.
 */
export const RotationLabPanel: React.FC<RotationLabPanelProps> = ({
  state,
  onSelectPreset,
  onChangeSpinMultiplier,
  onChangeEvolutionYears,
  onViewCityStreetPov,
  onReset,
}) => {
  const breakupPercent = (17 / 50) * 100; // 34% on 0..50x scale
  const currentSpinPercent = Math.min(100, Math.max(0, (state.spinMultiplier / 50) * 100));

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="tf-scroll flex-1 space-y-3.5 overflow-y-auto px-4 py-3.5 text-xs">
        {/* Preset Selector */}
        <div>
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-slate-400 uppercase">
            <Compass className="h-3 w-3 text-sky-400" />
            <span>Rotation Regimes</span>
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {PRESETS.map((p) => {
              const active = state.preset === p.id;
              const activeClasses =
                p.accent === 'red'
                  ? 'border-red-500/80 bg-red-500/20 text-red-100 shadow-inner shadow-red-500/10'
                  : p.accent === 'amber'
                    ? 'border-amber-400/80 bg-amber-500/20 text-amber-100'
                    : p.accent === 'violet'
                      ? 'border-violet-400/80 bg-violet-500/20 text-violet-100'
                      : 'border-sky-400/80 bg-sky-500/20 text-sky-100';
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectPreset(p.id)}
                  className={`rounded-xl border px-3 py-2 text-left transition ${
                    active
                      ? activeClasses
                      : 'border-slate-800 bg-slate-900/65 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <div className="text-[11px] font-semibold">{p.label}</div>
                  <div className="text-[10px] text-slate-400">{p.sub}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Spin Speed Multiplier Slider (0x -> 50x) with 17x Breakup Threshold */}
        <div className="space-y-1.5 border-t border-slate-800/80 pt-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
              <Gauge className="h-3.5 w-3.5 text-sky-400" />
              <span>Spin Multiplier</span>
            </span>
            <span
              className={`font-mono text-xs font-semibold ${
                state.spinMultiplier >= 17
                  ? 'text-red-400'
                  : state.spinMultiplier <= 0.1
                    ? 'text-amber-300'
                    : 'text-sky-300'
              }`}
            >
              {state.spinMultiplier.toFixed(2)}x · {formatDayLength(state.spinMultiplier)}
            </span>
          </div>

          <div className="relative pt-1 pb-2">
            {/* Threshold indicator bar */}
            <div className="pointer-events-none relative mb-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
              <div
                className={`h-full transition-all ${
                  state.spinMultiplier >= 17 ? 'bg-red-500' : 'bg-sky-500/70'
                }`}
                style={{ width: `${currentSpinPercent}%` }}
              />
              {/* 17x Critical Breakup Threshold marker */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-red-400 shadow-[0_0_6px_rgba(248,113,113,0.9)]"
                style={{ left: `${breakupPercent}%` }}
              />
            </div>

            <input
              type="range"
              min={0}
              max={50}
              step={0.05}
              value={state.spinMultiplier}
              onChange={(e) => onChangeSpinMultiplier(Number(e.target.value))}
              aria-label="Spin Speed Multiplier"
              className="tf-slider w-full"
            />

            <div className="relative mt-1 flex justify-between font-mono text-[9px] text-slate-500">
              <span>0x Stop</span>
              <span
                className="absolute -translate-x-1/2 font-semibold text-red-400"
                style={{ left: `${breakupPercent}%` }}
              >
                17x CRIT
              </span>
              <span>50x Breakup</span>
            </div>
          </div>
        </div>

        {/* Long-Term Evolution Slider (0 -> 10 years) */}
        <div className="space-y-1.5 border-t border-slate-800/80 pt-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
              <Clock className="h-3.5 w-3.5 text-amber-400" />
              <span>Long-Term Evolution</span>
            </span>
            <span className="font-mono text-xs font-semibold text-amber-300">
              {formatEvolutionTime(state.longTermEvolutionYears)}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={1000}
            step={1}
            value={yearsToSlider(state.longTermEvolutionYears)}
            onChange={(e) => onChangeEvolutionYears(sliderToYears(Number(e.target.value)))}
            aria-label="Long-Term Evolution Timescale"
            className="tf-slider w-full"
          />
          <div className="flex justify-between font-mono text-[9px] text-slate-500">
            <span>0s</span>
            <span>Hours</span>
            <span>Days</span>
            <span>Months</span>
            <span>10 Years</span>
          </div>
        </div>

        {/* Climate & Breakup Alerts */}
        {state.criticalBreakupActive && (
          <div className="flex items-start gap-2 rounded-xl border border-red-500/60 bg-red-950/55 px-3 py-2 text-[11px] text-red-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400 animate-pulse" />
            <div>
              <div className="font-bold uppercase">Centrifugal Breakup (&gt;17x)</div>
              <div className="text-[10px] text-red-300/90">
                Equatorial effective gravity negative ({state.effectiveGravityG.toFixed(2)}g) — crust &amp; oceans shedding into orbit!
              </div>
            </div>
          </div>
        )}

        {state.suddenStopActive && (
          <div className="flex items-start gap-2 rounded-xl border border-orange-500/60 bg-orange-950/50 px-3 py-2 text-[11px] text-orange-100">
            <Wind className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
            <div>
              <div className="font-bold uppercase">
                1s Sudden Stop Inertia Blast ({Math.round(state.suddenStopRamp * 100)}%)
              </div>
              <div className="text-[10px] text-orange-200/90">
                Atmosphere &amp; oceans keep {Math.round(state.equatorialWindKmh).toLocaleString()} km/h eastward momentum!
              </div>
            </div>
          </div>
        )}

        {state.tidalLockClimateFactor > 0.15 && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-500/45 bg-amber-950/40 px-3 py-2 text-[11px] text-amber-100">
            <div className="mt-0.5 flex shrink-0 gap-0.5">
              <Flame className="h-3.5 w-3.5 text-orange-400" />
              <Snowflake className="h-3.5 w-3.5 text-sky-400" />
            </div>
            <div>
              <div className="font-semibold">
                Tidal Climate Split ({Math.round(state.tidalLockClimateFactor * 100)}%)
              </div>
              <div className="text-[10px] text-amber-200/85">
                Subsolar desert &gt;100°C vs permanent nightside ice &lt;-100°C
              </div>
            </div>
          </div>
        )}

        {/* Live Physics Telemetry Cards */}
        <div className="grid grid-cols-2 gap-2 border-t border-slate-800/80 pt-3">
          <div className="rounded-xl border border-slate-800/90 bg-slate-900/55 p-2.5">
            <div className="flex items-center gap-1 text-[10px] text-slate-400">
              <Wind className="h-3 w-3 text-cyan-400" />
              <span>EQ. WIND</span>
            </div>
            <div className="mt-0.5 font-mono text-sm font-bold text-cyan-300">
              {Math.round(state.equatorialWindKmh).toLocaleString()}{' '}
              <span className="text-[10px] font-normal text-slate-400">km/h</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-slate-900/55 p-2.5">
            <div className="flex items-center gap-1 text-[10px] text-slate-400">
              <Gauge className="h-3 w-3 text-sky-400" />
              <span>EFF. GRAVITY</span>
            </div>
            <div
              className={`mt-0.5 font-mono text-sm font-bold ${
                state.effectiveGravityG <= 0
                  ? 'text-red-400'
                  : state.effectiveGravityG < 0.5
                    ? 'text-amber-300'
                    : 'text-emerald-300'
              }`}
            >
              {state.effectiveGravityG.toFixed(2)} g
            </div>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-slate-900/55 p-2.5">
            <div className="text-[10px] text-slate-400">OBLATE FLATTENING</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-violet-300">
              {(state.oblateFlattening * 100).toFixed(2)}%
            </div>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-slate-900/55 p-2.5">
            <div className="flex items-center gap-1 text-[10px] text-slate-400">
              <Waves className="h-3 w-3 text-sky-400" />
              <span>OCEAN SHIFT</span>
            </div>
            <div className="mt-0.5 font-mono text-[11px] font-bold text-sky-200">
              {state.equatorialOceanShift > 0.12
                ? `+${Math.round(state.equatorialOceanShift * 100)}% Eq. Flood`
                : state.equatorialOceanShift < -0.12
                  ? `${Math.round(state.equatorialOceanShift * 100)}% Polar Drain`
                  : 'Balanced'}
            </div>
          </div>
        </div>
      </div>

      {/* Prominent Street POV & Reset Footer */}
      <div className="flex gap-2 border-t border-slate-800/80 p-3.5">
        <button
          type="button"
          onClick={onViewCityStreetPov}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 px-3 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-lg shadow-sky-600/25 transition hover:brightness-110 active:scale-[0.98]"
        >
          <Eye className="h-4 w-4" />
          <span>Street POV Blast</span>
        </button>
        <button
          type="button"
          onClick={onReset}
          title="Reset Rotation to 1x Normal"
          className="flex items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/80 px-3 py-2.5 text-slate-300 transition hover:border-slate-500 hover:text-white"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
