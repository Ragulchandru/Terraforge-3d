import {
  DEFAULT_ROTATION_LAB_STATE,
  RotationLabState,
  RotationPresetId,
  SimulationEventBus,
} from '../types/v2Contracts';

const clamp = (v: number, min: number, max: number): number =>
  v < min ? min : v > max ? max : v;

const smoothstep01 = (t: number): number => {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
};

const lerpExp = (current: number, target: number, dt: number, speed: number): number => {
  if (dt <= 0) return current;
  const alpha = 1 - Math.exp(-speed * dt);
  return current + (target - current) * alpha;
};

/**
 * Physical constants for Earth's rotation & centrifugal acceleration:
 * Equatorial surface velocity at 1x = 1,670 km/h (omega0 * R ~ 463.89 m/s).
 * Centrifugal acceleration at 1x: omega0^2 * R ~ 0.0339 m/s^2 = 0.00346 g0.
 * Critical breakup (omega^2 * R == g0 = 9.80665 m/s^2) occurs at ~17.0x spin.
 */
const EARTH_EQUATORIAL_KMH = 1670;
const CENTRIFUGAL_G_RATIO_1X = 0.00346;
const MAX_OBLATE_FLATTENING = 0.42;
const MAX_CORIOLIS_INTENSITY = 2.5;
const SUDDEN_STOP_DURATION_SEC = 1.0;
const IMMEDIATE_BLAST_WINDOW_SEC = 120.0;
const BLAST_EVENT_INTERVAL_SEC = 0.25;

export class RotationLabController {
  private state: RotationLabState;
  private eventBus?: SimulationEventBus;

  private stopStartSpin = 1.0;
  private blastEmittedInitial = false;
  private blastEventTimer = 0;

  constructor(eventBus?: SimulationEventBus) {
    this.eventBus = eventBus;
    this.state = { ...DEFAULT_ROTATION_LAB_STATE };
  }

  public setEventBus(eventBus?: SimulationEventBus): void {
    this.eventBus = eventBus;
  }

  public setPreset(preset: RotationPresetId): void {
    this.state.preset = preset;

    if (preset === 'normal') {
      this.state.targetSpinMultiplier = 1.0;
      this.state.suddenStopActive = false;
      this.state.suddenStopElapsedSec = 0;
      this.state.suddenStopRamp = 0;
      this.state.longTermEvolutionYears = 0;
      this.blastEmittedInitial = false;
      this.blastEventTimer = 0;
    } else if (preset === 'sudden_stop') {
      // Preserve current spin speed if > 0.05 so decelerating from hyper-spin or 1x works seamlessly;
      // if already stopped, replay from 1x normal surface speed.
      this.stopStartSpin =
        this.state.spinMultiplier > 0.05 ? this.state.spinMultiplier : 1.0;
      this.state.spinMultiplier = this.stopStartSpin;
      this.state.targetSpinMultiplier = 0.0;
      this.state.suddenStopActive = true;
      this.state.suddenStopElapsedSec = 0;
      this.state.suddenStopRamp = 0;
      this.state.longTermEvolutionYears = 0;
      this.blastEmittedInitial = false;
      this.blastEventTimer = 0;
    } else if (preset === 'tidally_locked') {
      this.state.targetSpinMultiplier = 0.05;
      this.state.suddenStopActive = false;
      this.state.suddenStopElapsedSec = 0;
      this.state.suddenStopRamp = 0;
      this.state.longTermEvolutionYears = 0;
      this.blastEmittedInitial = false;
      this.blastEventTimer = 0;
    } else if (preset === 'hyper_spin') {
      // Default to 22x (past 17x critical breakup) if coming from low spin
      this.state.targetSpinMultiplier =
        this.state.spinMultiplier >= 10.0 ? this.state.spinMultiplier : 22.0;
      this.state.suddenStopActive = false;
      this.state.suddenStopElapsedSec = 0;
      this.state.suddenStopRamp = 0;
      this.state.longTermEvolutionYears = 0;
      this.blastEmittedInitial = false;
      this.blastEventTimer = 0;
    }

    this.eventBus?.emit('rotation:preset_change', { preset });
  }

  public setSpinMultiplier(mult: number): void {
    const clamped = clamp(mult, 0, 50);
    this.state.targetSpinMultiplier = clamped;
    if (this.state.preset === 'sudden_stop' && clamped > 0.05) {
      this.state.suddenStopActive = false;
    }
  }

  public setLongTermEvolutionYears(years: number): void {
    const clampedYears = clamp(years, 0, 10);
    this.state.longTermEvolutionYears = clampedYears;

    if (this.state.preset === 'sudden_stop') {
      const { targetOceanShift, targetClimateFactor } =
        this.computeSuddenStopLongTermTargets(clampedYears);
      this.state.equatorialOceanShift = targetOceanShift;
      this.state.tidalLockClimateFactor = targetClimateFactor;

      if (clampedYears > 0.05) {
        const attenuation = clamp(1 - clampedYears / 0.6, 0, 1);
        this.state.equatorialWindKmh *= attenuation;
        this.state.sloshWaveIntensity *= attenuation;
      }
    }
  }

  public step(dt: number): void {
    if (dt <= 0) return;
    const safeDt = Math.min(dt, 0.2);

    const { preset } = this.state;

    // 1. Update spin multiplier & preset-specific transient dynamics
    if (preset === 'sudden_stop' && this.state.suddenStopActive) {
      this.state.suddenStopElapsedSec += safeDt;
      const rawRamp = clamp(
        this.state.suddenStopElapsedSec / SUDDEN_STOP_DURATION_SEC,
        0,
        1
      );
      this.state.suddenStopRamp = rawRamp;
      const easeRamp = smoothstep01(rawRamp);
      this.state.spinMultiplier = this.stopStartSpin * (1 - easeRamp);

      const elapsed = this.state.suddenStopElapsedSec;
      const longTermFade = clamp(1 - this.state.longTermEvolutionYears / 0.6, 0, 1);

      // Immediate supersonic blast & ocean slosh phase (0 - 120s)
      const windEnvelope =
        elapsed <= 12.0
          ? 1.0
          : clamp(1.0 - (elapsed - 12.0) / (IMMEDIATE_BLAST_WINDOW_SEC - 12.0), 0, 1);
      const sloshEnvelope =
        elapsed <= 18.0
          ? 1.0
          : clamp(1.0 - (elapsed - 18.0) / (IMMEDIATE_BLAST_WINDOW_SEC - 18.0), 0, 1);

      const targetWind = EARTH_EQUATORIAL_KMH * rawRamp * windEnvelope * longTermFade;
      const targetSlosh = clamp(rawRamp * 1.15, 0, 1) * sloshEnvelope * longTermFade;

      this.state.equatorialWindKmh = lerpExp(
        this.state.equatorialWindKmh,
        targetWind,
        safeDt,
        14.0
      );
      this.state.sloshWaveIntensity = lerpExp(
        this.state.sloshWaveIntensity,
        targetSlosh,
        safeDt,
        10.0
      );

      // Emit 'city:inertial_blast' on blast onset and periodically during immediate phase
      if (rawRamp >= 0.05 && longTermFade > 0.05 && elapsed <= IMMEDIATE_BLAST_WINDOW_SEC) {
        this.blastEventTimer += safeDt;
        if (!this.blastEmittedInitial || this.blastEventTimer >= BLAST_EVENT_INTERVAL_SEC) {
          this.blastEmittedInitial = true;
          this.blastEventTimer = 0;
          const currentWind = Math.max(
            this.state.equatorialWindKmh,
            EARTH_EQUATORIAL_KMH * rawRamp * 0.5
          );
          this.eventBus?.emit('city:inertial_blast', {
            windSpeedKmh: currentWind,
            directionEastDeg: 90,
            intensity: clamp(currentWind / EARTH_EQUATORIAL_KMH, 0, 1),
            elapsedSec: elapsed,
          });
        }
      }

      const { targetOceanShift, targetClimateFactor } =
        this.computeSuddenStopLongTermTargets(this.state.longTermEvolutionYears);
      this.state.equatorialOceanShift = lerpExp(
        this.state.equatorialOceanShift,
        targetOceanShift,
        safeDt,
        4.5
      );
      this.state.tidalLockClimateFactor = lerpExp(
        this.state.tidalLockClimateFactor,
        targetClimateFactor,
        safeDt,
        4.5
      );
    } else {
      // Smoothly converge spinMultiplier toward targetSpinMultiplier
      this.state.spinMultiplier = lerpExp(
        this.state.spinMultiplier,
        this.state.targetSpinMultiplier,
        safeDt,
        4.5
      );

      let targetWind = 0;
      let targetSlosh = 0;
      let targetOceanShift = 0;
      let targetClimate = 0;

      if (preset === 'tidally_locked') {
        targetClimate = 1.0;
        targetOceanShift = -0.65;
      } else if (preset === 'hyper_spin' || this.state.spinMultiplier > 1.2) {
        targetOceanShift = clamp((this.state.spinMultiplier - 1.0) / 10.0, 0, 1);
      }

      if (preset === 'sudden_stop') {
        const lt = this.computeSuddenStopLongTermTargets(
          this.state.longTermEvolutionYears
        );
        targetOceanShift = lt.targetOceanShift;
        targetClimate = lt.targetClimateFactor;
      }

      this.state.equatorialWindKmh = lerpExp(
        this.state.equatorialWindKmh,
        targetWind,
        safeDt,
        3.0
      );
      this.state.sloshWaveIntensity = lerpExp(
        this.state.sloshWaveIntensity,
        targetSlosh,
        safeDt,
        3.0
      );
      this.state.equatorialOceanShift = lerpExp(
        this.state.equatorialOceanShift,
        targetOceanShift,
        safeDt,
        1.8
      );
      this.state.tidalLockClimateFactor = lerpExp(
        this.state.tidalLockClimateFactor,
        targetClimate,
        safeDt,
        1.5
      );
    }

    // 2. Compute exact centrifugal gravity, oblate flattening, and Coriolis intensity
    const s = this.state.spinMultiplier;
    const s2 = s * s;

    this.state.effectiveGravityG = 1.0 - s2 * CENTRIFUGAL_G_RATIO_1X;
    this.state.criticalBreakupActive = this.state.effectiveGravityG < 0.0;

    const targetFlattening = clamp(
      MAX_OBLATE_FLATTENING * (1.0 - Math.exp(-0.008 * s2)),
      0,
      MAX_OBLATE_FLATTENING
    );
    this.state.oblateFlattening = lerpExp(
      this.state.oblateFlattening,
      targetFlattening,
      safeDt,
      4.0
    );

    const targetCoriolis =
      s <= 1.0
        ? clamp(s, 0, 1)
        : clamp(1.0 + 1.5 * ((s - 1.0) / 14.0), 1.0, MAX_CORIOLIS_INTENSITY);
    this.state.coriolisIntensity = lerpExp(
      this.state.coriolisIntensity,
      targetCoriolis,
      safeDt,
      3.5
    );
  }

  public getState(): RotationLabState {
    return { ...this.state };
  }

  public reset(): void {
    this.state = { ...DEFAULT_ROTATION_LAB_STATE };
    this.stopStartSpin = 1.0;
    this.blastEmittedInitial = false;
    this.blastEventTimer = 0;
  }

  private computeSuddenStopLongTermTargets(years: number): {
    targetOceanShift: number;
    targetClimateFactor: number;
  } {
    // Oceans drain toward the poles over ~0..5 years; hemisphere bake/freeze saturates over ~0..7.5 years
    const oceanProgress = smoothstep01(years / 5.0);
    const climateProgress = smoothstep01(years / 7.5);
    return {
      targetOceanShift: -oceanProgress,
      targetClimateFactor: climateProgress,
    };
  }
}
