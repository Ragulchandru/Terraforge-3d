import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MissionControlV2, MissionControlV2HoverInfo } from './components/MissionControlV2';
import { FAMOUS_SCENARIOS } from './config/presets';
import { PLANET_LANDMARKS, WORLD_CITIES } from './earth/cityDatabase';
import { TerraforgeEngine } from './engine/TerraforgeEngine';
import {
  computeExoticImpactMetrics,
  getImpactorClassDefaults,
} from './physics/exoticImpactors';
import { QualityTier, ImpactScenario } from './types/simulation';
import {
  CameraMode,
  CityTarget,
  DEFAULT_ROTATION_LAB_STATE,
  LabMode,
  PipViewMode,
  PlanetLandmark,
  RotationPresetId,
  V2HUDState,
  V2ImpactParameters,
} from './types/v2Contracts';

const DEFAULT_CITY =
  WORLD_CITIES.find((c) => c.id === 'chennai') ?? WORLD_CITIES[0] ?? null;

const INITIAL_PARAMS: V2ImpactParameters = {
  planetId: FAMOUS_SCENARIOS[0].planetId,
  diameterMeters: FAMOUS_SCENARIOS[0].diameterMeters,
  compositionId: FAMOUS_SCENARIOS[0].compositionId,
  velocityKms: FAMOUS_SCENARIOS[0].velocityKms,
  entryAngleDeg: FAMOUS_SCENARIOS[0].entryAngleDeg,
  targetLat: DEFAULT_CITY ? DEFAULT_CITY.lat : FAMOUS_SCENARIOS[0].targetLat,
  targetLon: DEFAULT_CITY ? DEFAULT_CITY.lon : FAMOUS_SCENARIOS[0].targetLon,
  impactorClass: 'asteroid',
  kineticSubType: 'tungsten_rod',
  relativisticBeta: 0.9999,
  rocheBodyDensityKgM3: 3340,
  selectedCity: DEFAULT_CITY,
};

const INITIAL_HUD: V2HUDState = {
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
  labMode: 'impact',
  impactorClass: 'asteroid',
  kineticSubType: 'tungsten_rod',
  bordersEnabled: true,
  selectedCity: DEFAULT_CITY,
  rotationState: { ...DEFAULT_ROTATION_LAB_STATE },
  pipMode: 'off',
  activeStage: 'space',
  stageBlend: 0,
  autoDirectorShotLabel: 'Space Orbit',
  rocheProgress: 0,
  customVideoName: null,
  sunAngleDeg: 12,
  reelsGuideEnabled: false,
};

export default function App() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pipCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<TerraforgeEngine | null>(null);

  const [params, setParams] = useState<V2ImpactParameters>(INITIAL_PARAMS);
  const [hud, setHud] = useState<V2HUDState>(INITIAL_HUD);
  const [hudHidden, setHudHidden] = useState(false);
  const [hoverInfo, setHoverInfo] = useState<MissionControlV2HoverInfo | null>(null);
  const [syncPlaySignal, setSyncPlaySignal] = useState(0);

  const metrics = useMemo(() => computeExoticImpactMetrics(params), [params]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const engine = new TerraforgeEngine(container, INITIAL_PARAMS, {
      onHudUpdate: (nextHud) =>
        setHud((prev) => ({
          ...nextHud,
          hudHidden: prev.hudHidden,
        })),
      onTargetSelect: (lat, lon, city) =>
        setParams((prev) => ({
          ...prev,
          targetLat: Number(lat.toFixed(2)),
          targetLon: Number(lon.toFixed(2)),
          selectedCity: city,
        })),
      onHoverUpdate: (info) => setHoverInfo(info),
    });

    engineRef.current = engine;

    // Expose clean diagnostic API for automated QA & inspection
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

  // Keep PiP canvas ref wired to engine when PiP mode or HUD visibility changes
  useEffect(() => {
    engineRef.current?.setPipTarget(pipCanvasRef.current, hud.pipMode);
  }, [hud.pipMode, hudHidden]);

  const handleChangeParams = useCallback((next: V2ImpactParameters) => {
    setParams((prev) => {
      if (next.planetId !== prev.planetId && next.planetId !== 'earth') {
        const firstLandmark = PLANET_LANDMARKS[next.planetId][0];
        return {
          ...next,
          targetLat: firstLandmark.lat,
          targetLon: firstLandmark.lon,
          selectedCity: null,
        };
      }
      if (next.planetId !== prev.planetId && next.planetId === 'earth') {
        return {
          ...next,
          targetLat: DEFAULT_CITY ? DEFAULT_CITY.lat : next.targetLat,
          targetLon: DEFAULT_CITY ? DEFAULT_CITY.lon : next.targetLon,
          selectedCity: DEFAULT_CITY,
        };
      }
      if (
        next.impactorClass !== prev.impactorClass ||
        next.kineticSubType !== prev.kineticSubType
      ) {
        const defs = getImpactorClassDefaults(next.impactorClass, next.kineticSubType);
        return {
          ...next,
          diameterMeters: defs.diameterMeters,
          velocityKms: defs.velocityKms,
          compositionId: defs.compositionId,
          entryAngleDeg: defs.entryAngleDeg,
          relativisticBeta: defs.relativisticBeta,
          rocheBodyDensityKgM3: defs.rocheBodyDensityKgM3,
        };
      }
      return next;
    });
  }, []);

  const handleChangeLabMode = useCallback((mode: LabMode) => {
    engineRef.current?.setLabMode(mode);
    setHud((prev) => ({ ...prev, labMode: mode }));
  }, []);

  const handleSelectCity = useCallback((city: CityTarget) => {
    engineRef.current?.selectCity(city);
    setParams((prev) => ({
      ...prev,
      planetId: 'earth',
      targetLat: city.lat,
      targetLon: city.lon,
      selectedCity: city,
    }));
  }, []);

  const handleSelectLandmark = useCallback((lm: PlanetLandmark) => {
    setParams((prev) => ({
      ...prev,
      planetId: lm.planetId,
      targetLat: lm.lat,
      targetLon: lm.lon,
      selectedCity: null,
    }));
  }, []);

  const handleChangeSunAngle = useCallback((deg: number) => {
    engineRef.current?.setSunAngleDeg(deg);
    setHud((prev) => ({ ...prev, sunAngleDeg: deg }));
  }, []);

  const handleToggleReelsGuide = useCallback(() => {
    setHud((prev) => {
      const next = !prev.reelsGuideEnabled;
      engineRef.current?.setReelsGuideEnabled(next);
      return { ...prev, reelsGuideEnabled: next };
    });
  }, []);

  const handleToggleBorders = useCallback(() => {
    setHud((prev) => {
      const next = !prev.bordersEnabled;
      engineRef.current?.setBordersEnabled(next);
      return { ...prev, bordersEnabled: next };
    });
  }, []);

  const handleLaunch = useCallback(() => {
    engineRef.current?.launchImpact();
    setSyncPlaySignal((s) => s + 1);
  }, []);

  const handleReset = useCallback(() => {
    engineRef.current?.resetSimulation();
  }, []);

  const handleSelectScenario = useCallback((sc: ImpactScenario) => {
    setParams((prev) => ({
      ...prev,
      planetId: sc.planetId,
      diameterMeters: sc.diameterMeters,
      compositionId: sc.compositionId,
      velocityKms: sc.velocityKms,
      entryAngleDeg: sc.entryAngleDeg,
      targetLat: sc.targetLat,
      targetLon: sc.targetLon,
      impactorClass: sc.compositionId === 'ice' ? 'comet' : 'asteroid',
      selectedCity: null,
    }));
  }, []);

  const handleSelectRotationPreset = useCallback((preset: RotationPresetId) => {
    engineRef.current?.setRotationPreset(preset);
    if (preset === 'sudden_stop') {
      setSyncPlaySignal((s) => s + 1);
    }
  }, []);

  const handleChangeSpinMultiplier = useCallback((mult: number) => {
    engineRef.current?.setSpinMultiplier(mult);
  }, []);

  const handleChangeEvolutionYears = useCallback((years: number) => {
    engineRef.current?.setEvolutionYears(years);
  }, []);

  const handleViewCityStreetPov = useCallback(() => {
    engineRef.current?.setCameraMode('street_pov');
    setHud((prev) => ({ ...prev, cameraMode: 'street_pov' }));
  }, []);

  const handleResetRotation = useCallback(() => {
    engineRef.current?.resetRotationLab();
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
    setSyncPlaySignal((s) => s + 1);
  }, []);

  const handleToggleMute = useCallback(() => {
    const muted = engineRef.current?.toggleMute() ?? false;
    setHud((prev) => ({ ...prev, muted }));
  }, []);

  const handleToggleHud = useCallback(() => {
    setHudHidden((v) => !v);
  }, []);

  const handleChangePipMode = useCallback((mode: PipViewMode) => {
    engineRef.current?.setPipTarget(pipCanvasRef.current, mode);
    setHud((prev) => ({ ...prev, pipMode: mode }));
  }, []);

  const handleCustomVideoLoaded = useCallback((name: string | null) => {
    engineRef.current?.setCustomVideoName(name);
    setHud((prev) => ({ ...prev, customVideoName: name }));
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

  const effectiveHud: V2HUDState = useMemo(
    () => ({ ...hud, hudHidden }),
    [hud, hudHidden]
  );

  const activeLandmarks = useMemo(
    () => (params.planetId === 'earth' ? [] : PLANET_LANDMARKS[params.planetId]),
    [params.planetId]
  );

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      {/* Fullscreen WebGL2 Viewport */}
      <div ref={mountRef} className="absolute inset-0 h-full w-full cursor-crosshair" />

      <MissionControlV2
        params={params}
        metrics={metrics}
        hud={effectiveHud}
        cities={WORLD_CITIES}
        landmarks={activeLandmarks}
        hoverInfo={hoverInfo}
        pipCanvasRef={pipCanvasRef}
        syncPlaySignal={syncPlaySignal}
        onChangeLabMode={handleChangeLabMode}
        onChangeParams={handleChangeParams}
        onSelectScenario={handleSelectScenario}
        onSelectCity={handleSelectCity}
        onSelectLandmark={handleSelectLandmark}
        onToggleBorders={handleToggleBorders}
        onLaunch={handleLaunch}
        onReset={handleReset}
        onSelectRotationPreset={handleSelectRotationPreset}
        onChangeSpinMultiplier={handleChangeSpinMultiplier}
        onChangeEvolutionYears={handleChangeEvolutionYears}
        onViewCityStreetPov={handleViewCityStreetPov}
        onResetRotation={handleResetRotation}
        onCameraMode={handleCameraMode}
        onTimeScale={handleTimeScale}
        onTogglePause={handleTogglePause}
        onQualityTier={handleQualityTier}
        onToggleRecording={handleToggleRecording}
        onToggleMute={handleToggleMute}
        onToggleHud={handleToggleHud}
        onChangePipMode={handleChangePipMode}
        onCustomVideoLoaded={handleCustomVideoLoaded}
        onChangeSunAngle={handleChangeSunAngle}
        onToggleReelsGuide={handleToggleReelsGuide}
      />
    </div>
  );
}
