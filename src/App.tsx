import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Eye } from 'lucide-react';
import { BottomBar } from './components/BottomBar';
import { ControlPanel } from './components/ControlPanel';
import { TelemetryPanel } from './components/TelemetryPanel';
import { FAMOUS_SCENARIOS, PLANET_PRESETS } from './config/presets';
import { HoverInfo, TerraforgeEngine } from './engine/TerraforgeEngine';
import { computeImpactMetrics } from './physics/impactPhysics';
import { formatLatLon } from './physics/terrainSampler';
import {
  CameraMode,
  ImpactParameters,
  ImpactScenario,
  QualityTier,
  SimulationHUDState,
} from './types/simulation';

const INITIAL_PARAMS: ImpactParameters = {
  planetId: FAMOUS_SCENARIOS[0].planetId,
  diameterMeters: FAMOUS_SCENARIOS[0].diameterMeters,
  compositionId: FAMOUS_SCENARIOS[0].compositionId,
  velocityKms: FAMOUS_SCENARIOS[0].velocityKms,
  entryAngleDeg: FAMOUS_SCENARIOS[0].entryAngleDeg,
  targetLat: FAMOUS_SCENARIOS[0].targetLat,
  targetLon: FAMOUS_SCENARIOS[0].targetLon,
};

const INITIAL_HUD: SimulationHUDState = {
  fps: 60,
  simTimeSec: 0,
  timeScale: 1,
  paused: false,
  cameraMode: 'orbital',
  qualityTier: 'high',
  hudHidden: false,
  isRecording: false,
  recordingSeconds: 0,
  recordingFrames: 0,
  muted: false,
  impactCount: 0,
  activeImpactor: null,
  globalAshIndex: 0,
  globalTempAnomalyC: 0,
  blackoutPercent: 0,
  planetaryShatterFactor: 0,
  lastImpactTimestamp: 0,
};

export default function App() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<TerraforgeEngine | null>(null);

  const [params, setParams] = useState<ImpactParameters>(INITIAL_PARAMS);
  const [hud, setHud] = useState<SimulationHUDState>(INITIAL_HUD);
  const [hudHidden, setHudHidden] = useState(false);
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null);

  const metrics = useMemo(() => computeImpactMetrics(params), [params]);
  const planetConfig = PLANET_PRESETS[params.planetId];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const engine = new TerraforgeEngine(container, INITIAL_PARAMS, {
      onHudUpdate: (nextHud) => setHud(nextHud),
      onTargetSelect: (lat, lon) =>
        setParams((prev) => ({
          ...prev,
          targetLat: Number(lat.toFixed(2)),
          targetLon: Number(lon.toFixed(2)),
        })),
      onHoverUpdate: (info) => setHoverInfo(info),
    });

    engineRef.current = engine;

    // Expose clean diagnostic API for automated testing & inspection
    (window as unknown as Record<string, unknown>).__TERRAFORGE__ = {
      getEngine: () => engine,
      getHud: () => hud,
    };

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.updateParameters(params);
  }, [params]);

  const handleLaunch = useCallback(() => {
    engineRef.current?.launchImpact();
  }, []);

  const handleReset = useCallback(() => {
    engineRef.current?.resetSimulation();
  }, []);

  const handleSelectScenario = useCallback((sc: ImpactScenario) => {
    setParams({
      planetId: sc.planetId,
      diameterMeters: sc.diameterMeters,
      compositionId: sc.compositionId,
      velocityKms: sc.velocityKms,
      entryAngleDeg: sc.entryAngleDeg,
      targetLat: sc.targetLat,
      targetLon: sc.targetLon,
    });
  }, []);

  const handleCameraMode = useCallback((mode: CameraMode) => {
    engineRef.current?.setCameraMode(mode);
    setHud((prev) => ({ ...prev, cameraMode: mode }));
  }, []);

  const handleTimeScale = useCallback((scale: number) => {
    engineRef.current?.setTimeScale(scale);
    setHud((prev) => ({ ...prev, timeScale: scale }));
  }, []);

  const handleTogglePause = useCallback(() => {
    setHud((prev) => {
      const next = !prev.paused;
      engineRef.current?.setPaused(next);
      return { ...prev, paused: next };
    });
  }, []);

  const handleQualityTier = useCallback((tier: QualityTier) => {
    engineRef.current?.setQualityTier(tier);
    setHud((prev) => ({ ...prev, qualityTier: tier }));
  }, []);

  const handleToggleRecording = useCallback(() => {
    engineRef.current?.toggleRecording();
  }, []);

  const handleToggleMute = useCallback(() => {
    const muted = engineRef.current?.toggleMute() ?? false;
    setHud((prev) => ({ ...prev, muted }));
  }, []);

  // Global Keyboard Shortcuts: Space (Launch), H (HUD), R (Record), P (Pause)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        handleLaunch();
      } else if (e.key === 'h' || e.key === 'H') {
        setHudHidden((v) => !v);
      } else if (e.key === 'r' || e.key === 'R') {
        handleToggleRecording();
      } else if (e.key === 'p' || e.key === 'P') {
        handleTogglePause();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleLaunch, handleToggleRecording, handleTogglePause]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      {/* Fullscreen WebGL2 Viewport */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full cursor-crosshair" />

      {/* Top Mission Header */}
      {!hudHidden && (
        <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-3.5">
          <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-slate-700/50 bg-slate-950/70 px-4 py-2 backdrop-blur-xl">
            <div className="h-2.5 w-2.5 rounded-full bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.9)]" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold tracking-widest text-slate-100 uppercase">
                  TERRAFORGE 3D
                </h1>
                <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-sky-300 ring-1 ring-sky-400/30">
                  WEBGL2 GPGPU
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {planetConfig.name} · {planetConfig.subtitle}
              </p>
            </div>
          </div>

          {/* Live Cursor Geolocation Pill */}
          <div className="flex items-center gap-2">
            {hoverInfo && (
              <div className="rounded-xl border border-slate-700/50 bg-slate-950/72 px-3.5 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-xl">
                <span className="text-slate-400">CURSOR: </span>
                <span>{formatLatLon(hoverInfo.lat, hoverInfo.lon)}</span>
                <span className="mx-2 text-slate-600">|</span>
                <span
                  className={
                    hoverInfo.terrain === 'OCEAN' ? 'text-sky-300 font-semibold' : 'text-emerald-300 font-semibold'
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
          </div>
        </header>
      )}

      {/* Left Control Panel & Right Telemetry Panel */}
      {!hudHidden && (
        <>
          <ControlPanel
            params={params}
            metrics={metrics}
            collapsed={leftCollapsed}
            onToggleCollapse={() => setLeftCollapsed((v) => !v)}
            onChangeParams={setParams}
            onSelectScenario={handleSelectScenario}
            onLaunch={handleLaunch}
            onReset={handleReset}
          />

          <TelemetryPanel
            metrics={metrics}
            hud={hud}
            collapsed={rightCollapsed}
            onToggleCollapse={() => setRightCollapsed((v) => !v)}
          />

          <BottomBar
            hud={hud}
            onCameraMode={handleCameraMode}
            onTimeScale={handleTimeScale}
            onTogglePause={handleTogglePause}
            onQualityTier={handleQualityTier}
            onToggleRecording={handleToggleRecording}
            onToggleMute={handleToggleMute}
            onHideHud={() => setHudHidden(true)}
          />
        </>
      )}

      {/* Minimal Floating Restore HUD Pill when hidden */}
      {hudHidden && (
        <button
          onClick={() => setHudHidden(false)}
          className="fixed bottom-4 right-4 z-30 flex items-center gap-1.5 rounded-xl border border-slate-700/50 bg-slate-950/60 px-3 py-1.5 text-xs text-slate-300 backdrop-blur-md transition hover:border-sky-400/60 hover:text-white"
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Show HUD (H)</span>
        </button>
      )}
    </div>
  );
}
