import * as THREE from 'three';
import { IMPACTOR_COMPOSITIONS } from '../config/presets';
import { latLonToDir } from '../physics/terrainSampler';
import {
  ASTEROID_FRAGMENT_SHADER,
  ASTEROID_VERTEX_SHADER,
  ENTRY_PLASMA_FRAGMENT_SHADER,
  ENTRY_PLASMA_VERTEX_SHADER,
} from '../shaders/entryPlasmaShader';
import { ActiveImpactorState, ImpactMetrics, ImpactParameters, PlanetConfig } from '../types/simulation';

export interface ActiveFlight {
  id: number;
  params: ImpactParameters;
  metrics: ImpactMetrics;
  planet: PlanetConfig;
  targetLocalDir: THREE.Vector3;
  downrangeLocalDir: THREE.Vector3;
  approachLocalDir: THREE.Vector3;
  startPosLocal: THREE.Vector3;
  endPosLocal: THREE.Vector3;
  obliqueAzimuth: number;
  progress: number; // 0..1
  durationSec: number;
  visualRadius: number;
  finished: boolean;
}

export class ImpactorSystem {
  public group: THREE.Group;
  private asteroidMesh: THREE.Mesh;
  private asteroidMat: THREE.ShaderMaterial;
  private plasmaCone: THREE.Mesh;
  private plasmaMat: THREE.ShaderMaterial;

  // Fragmentation sparks trailing behind bolide
  private sparkGeom: THREE.BufferGeometry;
  private sparkMat: THREE.PointsMaterial;
  private sparkPoints: THREE.Points;
  private sparkPos: Float32Array;
  private sparkVel: Float32Array;
  private sparkLife: Float32Array;
  private sparkCursor = 0;
  private readonly SPARK_COUNT = 600;

  private flight: ActiveFlight | null = null;
  private nextId = 1;

  constructor() {
    this.group = new THREE.Group();
    this.group.visible = false;

    const astGeom = new THREE.IcosahedronGeometry(1.0, 4);
    this.asteroidMat = new THREE.ShaderMaterial({
      vertexShader: ASTEROID_VERTEX_SHADER,
      fragmentShader: ASTEROID_FRAGMENT_SHADER,
      uniforms: {
        uSeed: { value: 1.7 },
        uSunDir: { value: new THREE.Vector3(1, 0.2, 0.4).normalize() },
        uBaseColor: { value: new THREE.Color('#8c7d70') },
        uTempK: { value: 220.0 },
        uNoseDirLocal: { value: 1.0 },
        uTime: { value: 0.0 },
      },
    });
    this.asteroidMesh = new THREE.Mesh(astGeom, this.asteroidMat);
    this.group.add(this.asteroidMesh);

    // Volumetric bow-shock plasma cone wrapping nose (+Y) and trailing behind (-Y)
    const coneGeom = new THREE.CylinderGeometry(0.15, 2.2, 2.7, 32, 16, true);
    coneGeom.translate(0, -0.85, 0); // nose tip around y=+0.5, tail around y=-2.2
    this.plasmaMat = new THREE.ShaderMaterial({
      vertexShader: ENTRY_PLASMA_VERTEX_SHADER,
      fragmentShader: ENTRY_PLASMA_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0.0 },
        uIntensity: { value: 0.0 },
        uTempK: { value: 5200.0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.plasmaCone = new THREE.Mesh(coneGeom, this.plasmaMat);
    this.group.add(this.plasmaCone);

    // Fragmentation ablation sparks in planet-local space
    this.sparkPos = new Float32Array(this.SPARK_COUNT * 3);
    this.sparkVel = new Float32Array(this.SPARK_COUNT * 3);
    this.sparkLife = new Float32Array(this.SPARK_COUNT);
    this.sparkGeom = new THREE.BufferGeometry();
    this.sparkGeom.setAttribute('position', new THREE.BufferAttribute(this.sparkPos, 3));
    this.sparkMat = new THREE.PointsMaterial({
      color: new THREE.Color('#ffb347'),
      size: 0.012,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.sparkPoints = new THREE.Points(this.sparkGeom, this.sparkMat);
    this.sparkPoints.frustumCulled = false;
  }

  public getSparksObject(): THREE.Points {
    return this.sparkPoints;
  }

  public launch(params: ImpactParameters, metrics: ImpactMetrics, planet: PlanetConfig): ActiveFlight {
    const [tx, ty, tz] = latLonToDir(params.targetLat, params.targetLon);
    const targetDir = new THREE.Vector3(tx, ty, tz).normalize();

    // Build tangent frame at target
    const ref = Math.abs(targetDir.y) < 0.99 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const t1 = new THREE.Vector3().crossVectors(ref, targetDir).normalize();
    const t2 = new THREE.Vector3().crossVectors(targetDir, t1).normalize();

    // Consistent cinematic oblique azimuth (east-northeast / prograde-like sweep)
    const obliqueAzimuth = 0.45;
    const downrangeDir = t1
      .clone()
      .multiplyScalar(Math.cos(obliqueAzimuth))
      .addScaledVector(t2, Math.sin(obliqueAzimuth))
      .normalize();

    const thetaRad = (params.entryAngleDeg * Math.PI) / 180;
    // Impactor comes from uprange (-downrangeDir) + zenith (+targetDir)
    const incomingFromDir = targetDir
      .clone()
      .multiplyScalar(Math.sin(thetaRad))
      .addScaledVector(downrangeDir, -Math.cos(thetaRad))
      .normalize();

    const endAlt = metrics.isAirburst ? 1.0 + metrics.airburstAltitudeKm / planet.radiusKm : 1.001;
    const startAlt = 1.58; // Start approach from ~0.58 planet radii out for dramatic entry framing

    const endPosLocal = targetDir.clone().multiplyScalar(endAlt);
    const startPosLocal = endPosLocal.clone().addScaledVector(incomingFromDir, startAlt - 1.0);

    // Log-compressed visual asteroid radius so 50m is still visible on Chase Cam while 2800km is colossal
    const physRatio = params.diameterMeters / (planet.radiusKm * 1000);
    const visualRadius =
      physRatio > 0.04
        ? Math.min(0.42, physRatio * 0.52)
        : Math.max(0.0085, 0.0085 + Math.log10(Math.max(10, params.diameterMeters)) * 0.0045);

    const comp = IMPACTOR_COMPOSITIONS[params.compositionId];
    this.asteroidMat.uniforms.uBaseColor.value.set(comp.color);
    this.asteroidMat.uniforms.uSeed.value = (this.nextId * 3.17) % 19.0;
    this.asteroidMat.uniforms.uTempK.value = 220.0;

    // Orient group so +Y points along travel direction
    const travelDir = endPosLocal.clone().sub(startPosLocal).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), travelDir);
    this.group.quaternion.copy(quat);
    this.group.scale.setScalar(visualRadius);
    this.group.position.copy(startPosLocal);
    this.group.visible = true;

    // Faster velocities produce brisker dramatic approaches (2.6s to 4.4s real time)
    const durationSec = THREE.MathUtils.clamp(4.4 - (params.velocityKms - 11.2) * 0.025, 2.3, 4.4);

    this.flight = {
      id: this.nextId++,
      params,
      metrics,
      planet,
      targetLocalDir: targetDir,
      downrangeLocalDir: downrangeDir,
      approachLocalDir: travelDir,
      startPosLocal,
      endPosLocal,
      obliqueAzimuth,
      progress: 0,
      durationSec,
      visualRadius,
      finished: false,
    };

    return this.flight;
  }

  public getFlight(): ActiveFlight | null {
    return this.flight;
  }

  public reset(): void {
    this.flight = null;
    this.group.visible = false;
    this.sparkLife.fill(0);
    this.sparkPos.fill(0);
    this.sparkGeom.attributes.position.needsUpdate = true;
  }

  public step(
    dt: number,
    elapsedTime: number,
    sunDirWorld: THREE.Vector3,
    planetWorldMatrix: THREE.Matrix4
  ): {
    impactedFlight: ActiveFlight | null;
    hudState: ActiveImpactorState | null;
    entryAudioIntensity: number;
  } {
    // Update sparks
    for (let i = 0; i < this.SPARK_COUNT; i++) {
      if (this.sparkLife[i] > 0) {
        this.sparkLife[i] -= dt * 1.4;
        const i3 = i * 3;
        this.sparkPos[i3] += this.sparkVel[i3] * dt;
        this.sparkPos[i3 + 1] += this.sparkVel[i3 + 1] * dt;
        this.sparkPos[i3 + 2] += this.sparkVel[i3 + 2] * dt;
      } else {
        const i3 = i * 3;
        this.sparkPos[i3] = 0;
        this.sparkPos[i3 + 1] = 0;
        this.sparkPos[i3 + 2] = 0;
      }
    }
    this.sparkGeom.attributes.position.needsUpdate = true;

    if (!this.flight || this.flight.finished) {
      return { impactedFlight: null, hudState: null, entryAudioIntensity: 0 };
    }

    const fl = this.flight;
    fl.progress = Math.min(1, fl.progress + dt / fl.durationSec);

    // Subtle acceleration curve as gravity pulls asteroid in
    const eased = Math.pow(fl.progress, 1.18);
    this.group.position.lerpVectors(fl.startPosLocal, fl.endPosLocal, eased);

    // Slow tumble spin on asteroid mesh (not plasma cone!)
    this.asteroidMesh.rotation.x += dt * 1.4;
    this.asteroidMesh.rotation.z += dt * 0.9;

    const r = this.group.position.length();
    const altitudeKm = Math.max(0, (r - 1.0) * fl.planet.radiusKm);
    const entryEnvelopeKm = Math.max(220, fl.planet.radiusKm * 0.18);
    const inAtmosphere = fl.planet.atmosphereDensity > 0.01 && altitudeKm < entryEnvelopeKm;

    let plasmaIntensity = 0;
    let surfaceTempK = 220;

    if (inAtmosphere) {
      const altNorm = Math.max(0, 1 - altitudeKm / entryEnvelopeKm);
      const velFactor = THREE.MathUtils.clamp(fl.params.velocityKms / 25, 0.55, 2.0);
      plasmaIntensity = Math.min(1.0, Math.pow(altNorm, 0.65) * fl.planet.atmosphereDensity * velFactor);
      surfaceTempK = 1100 + plasmaIntensity * (2800 + fl.params.velocityKms * 65);

      // Spawn incandescent fragmentation sparks in wake
      const spawnCount = Math.floor(plasmaIntensity * 14);
      const tailDir = fl.approachLocalDir.clone().negate();
      for (let s = 0; s < spawnCount; s++) {
        const idx = this.sparkCursor;
        this.sparkCursor = (this.sparkCursor + 1) % this.SPARK_COUNT;
        const i3 = idx * 3;
        const jitter = fl.visualRadius * 0.65;
        this.sparkPos[i3] = this.group.position.x + (Math.random() - 0.5) * jitter;
        this.sparkPos[i3 + 1] = this.group.position.y + (Math.random() - 0.5) * jitter;
        this.sparkPos[i3 + 2] = this.group.position.z + (Math.random() - 0.5) * jitter;

        const spd = 0.06 + Math.random() * 0.14;
        this.sparkVel[i3] = tailDir.x * spd + (Math.random() - 0.5) * 0.05;
        this.sparkVel[i3 + 1] = tailDir.y * spd + (Math.random() - 0.5) * 0.05;
        this.sparkVel[i3 + 2] = tailDir.z * spd + (Math.random() - 0.5) * 0.05;
        this.sparkLife[idx] = 0.5 + Math.random() * 0.7;
      }
    }

    // Transform sunDir into planet-local space for asteroid shader
    const invPlanet = new THREE.Matrix3().setFromMatrix4(planetWorldMatrix).transpose();
    const sunLocal = sunDirWorld.clone().applyMatrix3(invPlanet).normalize();
    this.asteroidMat.uniforms.uSunDir.value.copy(sunLocal);
    this.asteroidMat.uniforms.uTempK.value = surfaceTempK;
    this.asteroidMat.uniforms.uTime.value = elapsedTime;

    this.plasmaMat.uniforms.uTime.value = elapsedTime;
    this.plasmaMat.uniforms.uIntensity.value = plasmaIntensity;
    this.plasmaMat.uniforms.uTempK.value = Math.max(3800, surfaceTempK * 1.35);
    this.plasmaCone.visible = plasmaIntensity > 0.01;

    let impactedFlight: ActiveFlight | null = null;
    if (fl.progress >= 1) {
      fl.finished = true;
      this.group.visible = false;
      impactedFlight = fl;
    }

    const hudState: ActiveImpactorState = {
      id: fl.id,
      active: !fl.finished,
      phase: fl.finished
        ? fl.metrics.isAirburst
          ? 'airburst'
          : 'impacted'
        : inAtmosphere
          ? 'entry'
          : 'approaching',
      altitudeKm,
      velocityKms: fl.params.velocityKms,
      surfaceTempK,
      progress: fl.progress,
      targetLat: fl.params.targetLat,
      targetLon: fl.params.targetLon,
      entryAngleDeg: fl.params.entryAngleDeg,
      diameterMeters: fl.params.diameterMeters,
      compositionId: fl.params.compositionId,
    };

    return {
      impactedFlight,
      hudState,
      entryAudioIntensity: plasmaIntensity,
    };
  }

  public dispose(): void {
    this.asteroidMesh.geometry.dispose();
    this.asteroidMat.dispose();
    this.plasmaCone.geometry.dispose();
    this.plasmaMat.dispose();
    this.sparkGeom.dispose();
    this.sparkMat.dispose();
  }
}
