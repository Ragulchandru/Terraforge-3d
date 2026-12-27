import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { latLonToDir } from '../physics/terrainSampler';
import type { CameraPose } from '../scenes/CityImpactStage';
import { CameraMode, ImpactorClass } from '../types/v2Contracts';

export interface SurfaceStageLike {
  getStreetPovPose(): CameraPose;
  getDronePose(timeSec: number): CameraPose;
  getActiveShakeIntensity(): number;
}

export interface ImpactorFlightSnapshot {
  active: boolean;
  finished: boolean;
  progress: number;
  worldPosition: THREE.Vector3;
  approachWorldDir: THREE.Vector3;
  visualRadius: number;
}

export interface CameraDirectorContext {
  camera: THREE.PerspectiveCamera;
  controls: OrbitControls;
  planetGroup: THREE.Group;
  targetLat: number;
  targetLon: number;
  cityStage: SurfaceStageLike;
  impactorFlight?: ImpactorFlightSnapshot | null;
  shakeIntensity?: number;
}

export interface CameraDirectorResult {
  activeStage: 'space' | 'city';
  stageBlend: number;
  near: number;
  far: number;
  autoDirectorShotLabel: string;
}

type AutoDirectorPhase = 'idle' | 'in_flight' | 'post_impact' | 'sudden_stop';

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export class CinematicCameraDirector {
  private mode: CameraMode = 'orbital';
  private activeStage: 'space' | 'city' = 'space';
  private stageBlend = 0;

  // Space-Dive state
  private diveProgress = 0;

  // Auto-Director state
  private autoPhase: AutoDirectorPhase = 'idle';
  private autoPostImpactSec = 0;
  private autoSuddenStopSec = 0;
  private autoShotLabel = 'Space Orbit';
  private lastEffectiveShot: CameraMode = 'orbital';
  private currentImpactorClass: ImpactorClass = 'asteroid';

  // Saved space-orbital pose so returning from city stage restores a clean orbit
  private savedSpacePos = new THREE.Vector3(0.35, 0.85, 2.85);
  private savedSpaceTarget = new THREE.Vector3(0, 0, 0);
  private hasSavedSpacePose = false;

  // Pre-allocated scratch objects (zero per-frame heap allocations)
  private readonly _targetDir = new THREE.Vector3();
  private readonly _refUp = new THREE.Vector3();
  private readonly _tangent = new THREE.Vector3();
  private readonly _desiredPos = new THREE.Vector3();
  private readonly _lookAt = new THREE.Vector3();
  private readonly _upVec = new THREE.Vector3();
  private readonly _diveCityPos = new THREE.Vector3();
  private readonly _diveCityLook = new THREE.Vector3();

  public setMode(mode: CameraMode): void {
    const prevMode = this.mode;
    this.mode = mode;

    if (mode === 'space_dive') {
      this.diveProgress = 0;
    }

    if (mode === 'auto_director') {
      this.autoShotLabel = this.computeAutoShotLabel();
    }

    // If returning to space orbital from a city stage, restore saved space camera pose
    if (
      (mode === 'orbital' || mode === 'groundZero' || mode === 'antipode' || mode === 'chase') &&
      (prevMode === 'street_pov' || prevMode === 'drone' || prevMode === 'space_dive' || this.activeStage === 'city')
    ) {
      this.stageBlend = 0;
      this.activeStage = 'space';
    }
  }

  public getMode(): CameraMode {
    return this.mode;
  }

  public onImpactLaunched(impactorClass: ImpactorClass): void {
    this.currentImpactorClass = impactorClass;
    this.autoPhase = 'in_flight';
    this.autoPostImpactSec = 0;
    this.autoSuddenStopSec = 0;
  }

  public onImpactDetonated(): void {
    this.autoPhase = 'post_impact';
    this.autoPostImpactSec = 0;
  }

  public onSuddenStopTriggered(): void {
    this.autoPhase = 'sudden_stop';
    this.autoSuddenStopSec = 0;
  }

  public reset(): void {
    this.diveProgress = 0;
    this.autoPhase = 'idle';
    this.autoPostImpactSec = 0;
    this.autoSuddenStopSec = 0;
    this.autoShotLabel = 'Space Orbit';
    this.stageBlend = this.mode === 'drone' || this.mode === 'street_pov' ? 1 : 0;
    this.activeStage = this.stageBlend >= 0.5 ? 'city' : 'space';
  }

  private computeAutoShotLabel(): string {
    switch (this.autoPhase) {
      case 'in_flight':
        return 'Incoming Chase';
      case 'post_impact':
        if (this.autoPostImpactSec < 3.5) return 'Street-Level POV';
        if (this.autoPostImpactSec < 11.0) return 'Drone Shockwave';
        return 'Orbital Aftermath';
      case 'sudden_stop':
        if (this.autoSuddenStopSec < 4.5) return 'Street-Level POV';
        if (this.autoSuddenStopSec < 12.0) return 'Drone Shockwave';
        return 'Orbital Aftermath';
      default:
        return 'Space Orbit';
    }
  }

  public update(
    dt: number,
    simTimeSec: number,
    context: CameraDirectorContext
  ): CameraDirectorResult {
    const stepDt = Math.min(Math.max(dt, 0), 0.1);
    const { camera, controls, planetGroup, targetLat, targetLon, cityStage, impactorFlight } = context;

    // Advance auto-director lifecycle timers regardless of current mode so switching into auto_director stays synced
    if (this.autoPhase === 'post_impact') {
      this.autoPostImpactSec += stepDt;
    } else if (this.autoPhase === 'sudden_stop') {
      this.autoSuddenStopSec += stepDt;
    }

    // Save orbital space camera whenever we are comfortably in space orbital mode
    if (this.activeStage === 'space' && this.mode === 'orbital') {
      this.savedSpacePos.copy(camera.position);
      this.savedSpaceTarget.copy(controls.target);
      this.hasSavedSpacePose = true;
    }

    let effectiveShot: CameraMode = this.mode;
    let shotLabel = 'Manual';

    if (this.mode === 'auto_director') {
      if (this.autoPhase === 'in_flight') {
        const flightProg = impactorFlight?.progress ?? 0;
        const cutThreshold =
          this.currentImpactorClass === 'relativistic_needle' ? 0.55 : 0.72;
        if (impactorFlight && impactorFlight.active && !impactorFlight.finished && flightProg < cutThreshold) {
          effectiveShot = 'chase';
          shotLabel = 'Incoming Chase';
        } else {
          effectiveShot = 'street_pov';
          shotLabel = 'Street-Level POV';
        }
      } else if (this.autoPhase === 'post_impact') {
        if (this.autoPostImpactSec < 3.5) {
          effectiveShot = 'street_pov';
          shotLabel = 'Street-Level POV';
        } else if (this.autoPostImpactSec < 11.0) {
          effectiveShot = 'drone';
          shotLabel = 'Drone Shockwave';
        } else {
          effectiveShot = 'groundZero';
          shotLabel = 'Orbital Aftermath';
        }
      } else if (this.autoPhase === 'sudden_stop') {
        if (this.autoSuddenStopSec < 4.5) {
          effectiveShot = 'street_pov';
          shotLabel = 'Street-Level POV';
        } else if (this.autoSuddenStopSec < 12.0) {
          effectiveShot = 'drone';
          shotLabel = 'Drone Shockwave';
        } else {
          effectiveShot = 'groundZero';
          shotLabel = 'Orbital Aftermath';
        }
      } else {
        effectiveShot = 'orbital';
        shotLabel = 'Space Orbit';
      }
    } else {
      shotLabel =
        this.mode === 'orbital'
          ? 'Space Orbit'
          : this.mode === 'space_dive'
          ? 'Orbital Dive'
          : this.mode === 'drone'
          ? '400m Drone'
          : this.mode === 'street_pov'
          ? 'Street-Level POV'
          : this.mode === 'chase'
          ? 'Incoming Chase'
          : this.mode === 'groundZero'
          ? 'Ground Zero'
          : 'Antipode';
    }

    this.autoShotLabel = shotLabel;

    // Detect transition back from city stage to space stage and restore valid orbital distance
    const wasCity = this.activeStage === 'city';
    const isNowCityShot =
      effectiveShot === 'drone' ||
      effectiveShot === 'street_pov' ||
      (effectiveShot === 'space_dive' && this.diveProgress >= 0.78);

    if (wasCity && !isNowCityShot && this.hasSavedSpacePose) {
      camera.position.copy(this.savedSpacePos);
      controls.target.copy(this.savedSpaceTarget);
    }

    // Compute stageBlend and position camera for the active shot
    if (effectiveShot === 'space_dive') {
      this.diveProgress = Math.min(1, this.diveProgress + stepDt / 3.4);
      this.stageBlend = smoothstep(0.58, 0.96, this.diveProgress);
      this.activeStage = this.stageBlend >= 0.5 ? 'city' : 'space';
      controls.enabled = false;

      if (this.activeStage === 'space') {
        this.positionSpaceDiveCamera(camera, planetGroup, targetLat, targetLon, this.diveProgress);
      } else {
        // Seamless terminal descent from y = 140 down to hovering 400m drone pose
        const localT = smoothstep(0.76, 1.0, this.diveProgress);
        const dronePose = cityStage.getDronePose(simTimeSec);
        this._diveCityPos.set(dronePose.position.x * 1.4, 155, dronePose.position.z * 1.4);
        this._diveCityLook.copy(dronePose.lookAt);
        camera.position.lerpVectors(this._diveCityPos, dronePose.position, localT);
        camera.lookAt(this._diveCityLook);
      }
    } else if (effectiveShot === 'drone') {
      this.stageBlend = 1;
      this.activeStage = 'city';
      controls.enabled = false;

      const dronePose = cityStage.getDronePose(simTimeSec);
      if (this.lastEffectiveShot !== 'drone' && this.lastEffectiveShot !== 'street_pov') {
        camera.position.copy(dronePose.position);
      } else {
        camera.position.lerp(dronePose.position, Math.min(1, stepDt * 4.5));
      }
      camera.lookAt(dronePose.lookAt);
    } else if (effectiveShot === 'street_pov') {
      this.stageBlend = 1;
      this.activeStage = 'city';
      controls.enabled = false;

      const streetPose = cityStage.getStreetPovPose();
      // Subtle human-scale eye sway
      const swayX = Math.sin(simTimeSec * 0.9) * 0.018;
      const swayY = Math.cos(simTimeSec * 1.4) * 0.012;
      this._desiredPos.set(
        streetPose.position.x + swayX,
        streetPose.position.y + swayY,
        streetPose.position.z
      );
      camera.position.copy(this._desiredPos);
      camera.lookAt(streetPose.lookAt);
    } else if (effectiveShot === 'chase') {
      this.stageBlend = 0;
      this.activeStage = 'space';
      controls.enabled = false;
      this.updateChaseCamera(stepDt, camera, planetGroup, targetLat, targetLon, impactorFlight);
    } else if (effectiveShot === 'groundZero') {
      this.stageBlend = 0;
      this.activeStage = 'space';
      controls.enabled = false;
      this.updateTargetSpaceCamera(stepDt, camera, planetGroup, targetLat, targetLon, false);
    } else if (effectiveShot === 'antipode') {
      this.stageBlend = 0;
      this.activeStage = 'space';
      controls.enabled = false;
      this.updateTargetSpaceCamera(stepDt, camera, planetGroup, targetLat, targetLon, true);
    } else {
      // 'orbital'
      this.stageBlend = 0;
      this.activeStage = 'space';
      controls.enabled = true;
      controls.update();
    }

    this.lastEffectiveShot = effectiveShot;

    // Apply seismic shake impulse appropriate for current stage scale
    const spaceShake = context.shakeIntensity ?? 0;
    const cityShake = cityStage.getActiveShakeIntensity();
    const activeShake = this.activeStage === 'city' ? cityShake : spaceShake;
    if (activeShake > 0.0002) {
      camera.position.x += (Math.random() - 0.5) * activeShake;
      camera.position.y += (Math.random() - 0.5) * activeShake;
      camera.position.z += (Math.random() - 0.5) * activeShake;
    }

    // Dynamic near/far clipping planes prevent Z-fighting in both 1-unit globe & 10m-unit city
    const near = this.activeStage === 'city' ? 0.05 : 0.01;
    const far = this.activeStage === 'city' ? 900 : 200;
    if (Math.abs(camera.near - near) > 0.001 || Math.abs(camera.far - far) > 0.5) {
      camera.near = near;
      camera.far = far;
      camera.updateProjectionMatrix();
    }

    return {
      activeStage: this.activeStage,
      stageBlend: this.stageBlend,
      near,
      far,
      autoDirectorShotLabel: this.autoShotLabel,
    };
  }

  private positionSpaceDiveCamera(
    camera: THREE.PerspectiveCamera,
    planetGroup: THREE.Group,
    targetLat: number,
    targetLon: number,
    progress: number
  ): void {
    const [tx, ty, tz] = latLonToDir(targetLat, targetLon);
    this._targetDir.set(tx, ty, tz).applyQuaternion(planetGroup.quaternion).normalize();

    if (Math.abs(this._targetDir.y) < 0.9) {
      this._refUp.set(0, 1, 0);
    } else {
      this._refUp.set(1, 0, 0);
    }
    this._tangent.crossVectors(this._refUp, this._targetDir).normalize();

    // Exponential plunge from 2.65 Earth radii down to cloud-top 1.015
    const eased = smoothstep(0, 1, progress);
    const radius = THREE.MathUtils.lerp(2.65, 1.015, Math.pow(eased, 0.72));
    const lateralOffset = THREE.MathUtils.lerp(0.65, 0.012, eased);

    this._desiredPos
      .copy(this._targetDir)
      .multiplyScalar(radius)
      .addScaledVector(this._tangent, lateralOffset);

    this._lookAt.copy(this._targetDir).multiplyScalar(0.985);
    camera.position.copy(this._desiredPos);
    camera.lookAt(this._lookAt);
  }

  private updateChaseCamera(
    dt: number,
    camera: THREE.PerspectiveCamera,
    planetGroup: THREE.Group,
    targetLat: number,
    targetLon: number,
    flight?: ImpactorFlightSnapshot | null
  ): void {
    if (flight && flight.active && !flight.finished) {
      this._upVec.copy(flight.worldPosition).normalize();
      const offsetDist = Math.max(0.085, flight.visualRadius * 5.2);
      this._desiredPos
        .copy(flight.worldPosition)
        .addScaledVector(flight.approachWorldDir, -offsetDist)
        .addScaledVector(this._upVec, offsetDist * 0.38);

      camera.position.lerp(this._desiredPos, Math.min(1, dt * 8.5));
      this._lookAt.copy(flight.worldPosition).addScaledVector(flight.approachWorldDir, 0.35);
      camera.lookAt(this._lookAt);
    } else {
      this.updateTargetSpaceCamera(dt, camera, planetGroup, targetLat, targetLon, false);
    }
  }

  private updateTargetSpaceCamera(
    dt: number,
    camera: THREE.PerspectiveCamera,
    planetGroup: THREE.Group,
    targetLat: number,
    targetLon: number,
    antipode: boolean
  ): void {
    const [tx, ty, tz] = latLonToDir(targetLat, targetLon);
    this._targetDir.set(tx, ty, tz);
    if (antipode) this._targetDir.negate();
    this._targetDir.applyQuaternion(planetGroup.quaternion).normalize();

    if (Math.abs(this._targetDir.y) < 0.9) {
      this._refUp.set(0, 1, 0);
    } else {
      this._refUp.set(1, 0, 0);
    }
    this._tangent.crossVectors(this._refUp, this._targetDir).normalize();

    if (antipode) {
      this._desiredPos.copy(this._targetDir).multiplyScalar(2.15).addScaledVector(this._tangent, 0.35);
      this._lookAt.set(0, 0, 0);
    } else {
      this._desiredPos.copy(this._targetDir).multiplyScalar(1.64).addScaledVector(this._tangent, 0.68);
      this._lookAt.copy(this._targetDir).multiplyScalar(0.85);
    }

    camera.position.lerp(this._desiredPos, Math.min(1, dt * 4.5));
    camera.lookAt(this._lookAt);
  }

  public applyToPipCamera(
    pipCamera: THREE.PerspectiveCamera,
    pipMode: 'street_pov' | 'drone',
    cityStage: SurfaceStageLike,
    timeSec: number
  ): void {
    const pose =
      pipMode === 'street_pov'
        ? cityStage.getStreetPovPose()
        : cityStage.getDronePose(timeSec);

    pipCamera.position.copy(pose.position);
    pipCamera.lookAt(pose.lookAt);

    if (Math.abs(pipCamera.near - 0.05) > 0.001 || Math.abs(pipCamera.far - 900) > 0.5) {
      pipCamera.near = 0.05;
      pipCamera.far = 900;
      pipCamera.updateProjectionMatrix();
    }
  }
}
