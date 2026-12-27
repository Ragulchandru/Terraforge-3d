import React from 'react';
import {
  Activity,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Snowflake,
  Waves,
  Zap,
} from 'lucide-react';
import { formatSciEnergy, formatSciNumber } from '../physics/impactPhysics';
import { ImpactMetrics, SimulationHUDState } from '../types/simulation';

interface TelemetryPanelProps {
  metrics: ImpactMetrics;
  hud: SimulationHUDState;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const MetricRow: React.FC<{ label: string; value: string; accent?: string }> = ({
  label,
  value,
  accent = 'text-slate-100',
}) => (
  <div className="flex items-baseline justify-between gap-2 border-b border-slate-800/60 py-1.5 last:border-b-0">
    <span className="text-[11px] text-slate-400">{label}</span>
    <span className={`font-mono text-xs font-semibold ${accent}`}>{value}</span>
  </div>
);

export const TelemetryPanel: React.FC<TelemetryPanelProps> = ({
  metrics,
  hud,
  collapsed,
  onToggleCollapse,
}) => {
  if (collapsed) {
    return (
      <button
        onClick={onToggleCollapse}
        title="Expand Scientific Telemetry"
        className="fixed right-4 top-20 z-20 flex items-center gap-1.5 rounded-xl border border-slate-700/60 bg-slate-950/75 px-3 py-2 text-xs font-medium text-slate-200 backdrop-blur-xl transition hover:border-sky-500/60 hover:text-sky-300"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
        <span>TELEMETRY</span>
        <Activity className="h-3.5 w-3.5 text-sky-400" />
      </button>
    );
  }

  return (
    <aside className="fixed right-4 top-20 z-20 flex max-h-[calc(100vh-165px)] w-[328px] flex-col rounded-2xl border border-slate-700/50 bg-slate-950/72 shadow-2xl shadow-black/60 backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-500/15 text-sky-400 ring-1 ring-sky-500/30">
            <Activity className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
            Astrophysics Telemetry
          </span>
        </div>
        <button
          onClick={onToggleCollapse}
          className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-800/80 hover:text-slate-100"
          title="Collapse panel"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="tf-scroll flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs">
        {/* Alert Badges */}
        {metrics.isPlanetaryShatter && (
          <div className="flex items-center gap-2 rounded-xl border border-red-500/50 bg-red-950/50 px-3 py-2 text-[11px] font-medium text-red-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-red-400" />
            <span>
              GRAVITATIONAL BINDING EXCEEDED ({(metrics.gravitationalBindingRatio * 100).toFixed(1)}% U_bind) — Planetary Fracture Mode
            </span>
          </div>
        )}
        {metrics.isAirburst && (
          <div className="flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-950/40 px-3 py-2 text-[11px] font-medium text-amber-200">
            <Zap className="h-4 w-4 shrink-0 text-amber-400" />
            <span>
              Atmospheric Airburst Predicted at {metrics.airburstAltitudeKm.toFixed(1)} km altitude
            </span>
          </div>
        )}

        {/* Active Flight Status */}
        {hud.activeImpactor && hud.activeImpactor.active && (
          <div className="rounded-xl border border-orange-500/40 bg-orange-950/35 p-2.5">
            <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-orange-300 uppercase">
              <span>Bolide Flight Phase: {hud.activeImpactor.phase}</span>
              <span className="font-mono">{(hud.activeImpactor.progress * 100).toFixed(0)}%</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 font-mono text-[11px] text-slate-200">
              <div>
                <div className="text-[9px] text-slate-400">ALTITUDE</div>
                <div>{hud.activeImpactor.altitudeKm.toFixed(0)} km</div>
              </div>
              <div>
                <div className="text-[9px] text-slate-400">VELOCITY</div>
                <div>{hud.activeImpactor.velocityKms.toFixed(1)} km/s</div>
              </div>
              <div>
                <div className="text-[9px] text-slate-400">PLASMA T</div>
                <div className="text-amber-300">{Math.round(hud.activeImpactor.surfaceTempK)} K</div>
              </div>
            </div>
          </div>
        )}

        {/* Projected Impact Scaling */}
        <div>
          <div className="mb-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            Collins–Melosh–Marcus Impact Scaling
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/45 px-3 py-1">
            <MetricRow label="Impactor Mass" value={formatSciNumber(metrics.massKg, 'kg')} />
            <MetricRow
              label="Kinetic Energy"
              value={formatSciEnergy(metrics.energyMegatonsTNT)}
              accent="text-orange-300"
            />
            <MetricRow
              label="Energy (SI)"
              value={formatSciNumber(metrics.kineticEnergyJoules, 'J')}
            />
            <MetricRow
              label="Seismic Magnitude"
              value={`Mw ${metrics.richterMagnitudeMw.toFixed(2)}`}
              accent={metrics.richterMagnitudeMw >= 9 ? 'text-red-400' : 'text-amber-300'}
            />
            <MetricRow
              label="Crater Morphology"
              value={
                metrics.isAirburst
                  ? 'Airburst (No Crater)'
                  : metrics.isComplexCrater
                    ? 'Complex (Central Peak)'
                    : 'Simple Bowl'
              }
            />
            {!metrics.isAirburst && (
              <>
                <MetricRow
                  label="Transient / Final Ø"
                  value={`${metrics.transientCraterKm.toFixed(1)} / ${metrics.finalCraterKm.toFixed(1)} km`}
                  accent="text-sky-300"
                />
                <MetricRow
                  label="Excavation Depth"
                  value={`${metrics.craterDepthKm.toFixed(2)} km`}
                />
              </>
            )}
            <MetricRow
              label="Fireball / Thermal Rad."
              value={`${metrics.fireballRadiusKm.toFixed(1)} / ${metrics.thermalRadiationRadiusKm.toFixed(0)} km`}
            />
            {metrics.vaporizedOceanMassKg > 0 && (
              <MetricRow
                label="Vaporized Ocean"
                value={formatSciNumber(metrics.vaporizedOceanMassKg, 'kg')}
                accent="text-cyan-300"
              />
            )}
            {metrics.tsunamiInitialHeightM > 0 && (
              <MetricRow
                label="Mega-Tsunami Amp."
                value={`~${Math.round(metrics.tsunamiInitialHeightM).toLocaleString()} m`}
                accent="text-cyan-300"
              />
            )}
            <MetricRow
              label="Peak Ejecta Speed"
              value={`${metrics.peakEjectaVelocityKms.toFixed(1)} km/s`}
            />
            <MetricRow
              label="Impact Winter ΔT"
              value={
                metrics.globalTempDropC > 0.1
                  ? `-${metrics.globalTempDropC.toFixed(1)} °C (${metrics.impactWinterYears} yr)`
                  : 'Negligible'
              }
              accent={metrics.globalTempDropC > 5 ? 'text-sky-300' : 'text-slate-300'}
            />
          </div>
        </div>

        {/* Live Global Planetary State */}
        <div>
          <div className="mb-1 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            Live Biosphere & Crust State
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-2.5">
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <Snowflake className="h-3 w-3 text-sky-400" />
                <span>GLOBAL ΔT</span>
              </div>
              <div className="mt-0.5 font-mono text-sm font-bold text-sky-300">
                {hud.globalTempAnomalyC.toFixed(1)} °C
              </div>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-2.5">
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <Zap className="h-3 w-3 text-amber-400" />
                <span>GRID BLACKOUT</span>
              </div>
              <div className="mt-0.5 font-mono text-sm font-bold text-amber-300">
                {hud.blackoutPercent.toFixed(1)}%
              </div>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-2.5">
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <Waves className="h-3 w-3 text-cyan-400" />
                <span>ASH OPTICAL</span>
              </div>
              <div className="mt-0.5 font-mono text-sm font-bold text-slate-200">
                {(hud.globalAshIndex * 100).toFixed(0)}%
              </div>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-2.5">
              <div className="text-[10px] text-slate-400">IMPACTS LOGGED</div>
              <div className="mt-0.5 font-mono text-sm font-bold text-orange-300">
                {hud.impactCount}
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
