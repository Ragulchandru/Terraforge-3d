import * as THREE from 'three';

export type BuildingStatus = 'intact' | 'cracked' | 'tilting' | 'collapsed';

export interface BuildingRecord {
  id: number;
  mesh: THREE.Object3D;
  position: THREE.Vector3;
  width: number;
  depth: number;
  height: number;
  isGlassTower: boolean;
  facadeMaterial?: THREE.MeshStandardMaterial;
  windowGlowMaterial?: THREE.MeshStandardMaterial;
  rooftopObj?: THREE.Object3D | null;
}

export interface CityDebrisStats {
  totalBuildings: number;
  intactBuildings: number;
  damagedBuildings: number;
  collapsedBuildings: number;
  activeGlassShards: number;
  activeChunks: number;
  activeSmokePuffs: number;
}

interface TrackedBuilding {
  record: BuildingRecord;
  baseX: number;
  baseY: number;
  baseZ: number;
  status: BuildingStatus;
  damage: number;
  tiltAngleRad: number;
  targetTiltRad: number;
  tiltSpeed: number;
  tiltAxisX: number;
  tiltAxisZ: number;
  sinkY: number;
  windowsShattered: boolean;
  roofDetached: boolean;
  originalEmissiveIntensity: number;
  originalFacadeColorHex: number;
  originalWindowColorHex: number;
}

const MAX_GLASS = 1800;
const MAX_CHUNKS = 900;
const MAX_SMOKE = 550;

const GRAVITY = 1.95; // 1 unit = 10m -> ~19.5 m/s^2 snappy visual scale (9.8 m/s^2 ~ 0.98 units/s^2)
const STREET_FLOOR_Y = 0.05;

export class CityPhysicsDebris {
  public readonly group = new THREE.Group();

  private buildings: TrackedBuilding[] = [];

  // InstancedMesh pools
  private glassGeom: THREE.BoxGeometry;
  private glassMat: THREE.MeshStandardMaterial;
  private glassMesh: THREE.InstancedMesh;

  private chunkGeom: THREE.DodecahedronGeometry;
  private chunkMat: THREE.MeshStandardMaterial;
  private chunkMesh: THREE.InstancedMesh;

  private smokeGeom: THREE.IcosahedronGeometry;
  private smokeMat: THREE.MeshStandardMaterial;
  private smokeMesh: THREE.InstancedMesh;

  // Flat typed-array particle buffers (zero per-frame heap allocations)
  private glassActive = new Uint8Array(MAX_GLASS);
  private glassPos = new Float32Array(MAX_GLASS * 3);
  private glassVel = new Float32Array(MAX_GLASS * 3);
  private glassRot = new Float32Array(MAX_GLASS * 3);
  private glassAngVel = new Float32Array(MAX_GLASS * 3);
  private glassScale = new Float32Array(MAX_GLASS * 3);
  private glassLife = new Float32Array(MAX_GLASS);
  private glassMaxLife = new Float32Array(MAX_GLASS);
  private glassCursor = 0;

  private chunkActive = new Uint8Array(MAX_CHUNKS);
  private chunkPos = new Float32Array(MAX_CHUNKS * 3);
  private chunkVel = new Float32Array(MAX_CHUNKS * 3);
  private chunkRot = new Float32Array(MAX_CHUNKS * 3);
  private chunkAngVel = new Float32Array(MAX_CHUNKS * 3);
  private chunkScale = new Float32Array(MAX_CHUNKS * 3);
  private chunkLife = new Float32Array(MAX_CHUNKS);
  private chunkMaxLife = new Float32Array(MAX_CHUNKS);
  private chunkCursor = 0;

  private smokeActive = new Uint8Array(MAX_SMOKE);
  private smokePos = new Float32Array(MAX_SMOKE * 3);
  private smokeVel = new Float32Array(MAX_SMOKE * 3);
  private smokeRot = new Float32Array(MAX_SMOKE * 3);
  private smokeScale = new Float32Array(MAX_SMOKE);
  private smokeMaxScale = new Float32Array(MAX_SMOKE);
  private smokeLife = new Float32Array(MAX_SMOKE);
  private smokeMaxLife = new Float32Array(MAX_SMOKE);
  private smokeCursor = 0;

  // Active shockwave propagation state
  private shockwaveActive = false;
  private shockwaveOrigin = new THREE.Vector3();
  private shockwaveRadius = 0;
  private shockwaveMaxRadius = 160;
  private shockwaveSpeed = 38;
  private shockwaveStrength = 1;
  private shockwaveEnergyMt = 100;

  // Active sudden-stop eastward (+X) inertial wind state
  private windActive = false;
  private windWaveX = -85;
  private windSpeedUnits = 46;
  private windIntensity = 1;
  private windDurationRemaining = 0;
  private windSmokeTimer = 0;

  // Flash firelight tint decay
  private flashGlow = 0;

  // Reusable scratch math objects (zero allocations in update loop)
  private readonly _mat4 = new THREE.Matrix4();
  private readonly _pos = new THREE.Vector3();
  private readonly _quat = new THREE.Quaternion();
  private readonly _euler = new THREE.Euler();
  private readonly _scale = new THREE.Vector3();
  private readonly _axis = new THREE.Vector3();
  private readonly _color = new THREE.Color();
  private readonly _zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor(parentGroup?: THREE.Group) {
    this.group.name = 'CityPhysicsDebris';
    if (parentGroup) {
      parentGroup.add(this.group);
    }

    // 1. Shattered glass / curtain-wall shards
    this.glassGeom = new THREE.BoxGeometry(0.14, 0.24, 0.016);
    this.glassMat = new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      metalness: 0.9,
      roughness: 0.1,
      emissive: '#fb923c',
      emissiveIntensity: 0.12,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    this.glassMesh = new THREE.InstancedMesh(this.glassGeom, this.glassMat, MAX_GLASS);
    this.glassMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.glassMesh.frustumCulled = false;
    this.group.add(this.glassMesh);

    // 2. Structural concrete/steel chunks & detached rooftops
    this.chunkGeom = new THREE.DodecahedronGeometry(0.22, 0);
    this.chunkMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.86,
      metalness: 0.25,
    });
    this.chunkMesh = new THREE.InstancedMesh(this.chunkGeom, this.chunkMat, MAX_CHUNKS);
    this.chunkMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.chunkMesh.frustumCulled = false;
    this.group.add(this.chunkMesh);

    // 3. Pyroclastic street-canyon dust/smoke clouds
    this.smokeGeom = new THREE.IcosahedronGeometry(0.65, 1);
    this.smokeMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 1.0,
      metalness: 0.0,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    this.smokeMesh = new THREE.InstancedMesh(this.smokeGeom, this.smokeMat, MAX_SMOKE);
    this.smokeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.smokeMesh.frustumCulled = false;
    this.group.add(this.smokeMesh);

    this.hideAllInstances();
  }

  private hideAllInstances(): void {
    for (let i = 0; i < MAX_GLASS; i++) {
      this.glassMesh.setMatrixAt(i, this._zeroMatrix);
      this._color.setHex(0xbae6fd);
      this.glassMesh.setColorAt(i, this._color);
    }
    for (let i = 0; i < MAX_CHUNKS; i++) {
      this.chunkMesh.setMatrixAt(i, this._zeroMatrix);
      this._color.setHex(0x64748b);
      this.chunkMesh.setColorAt(i, this._color);
    }
    for (let i = 0; i < MAX_SMOKE; i++) {
      this.smokeMesh.setMatrixAt(i, this._zeroMatrix);
      this._color.setHex(0x57534e);
      this.smokeMesh.setColorAt(i, this._color);
    }
    this.glassMesh.instanceMatrix.needsUpdate = true;
    this.chunkMesh.instanceMatrix.needsUpdate = true;
    this.smokeMesh.instanceMatrix.needsUpdate = true;
    if (this.glassMesh.instanceColor) this.glassMesh.instanceColor.needsUpdate = true;
    if (this.chunkMesh.instanceColor) this.chunkMesh.instanceColor.needsUpdate = true;
    if (this.smokeMesh.instanceColor) this.smokeMesh.instanceColor.needsUpdate = true;
  }

  public registerBuildings(records: BuildingRecord[]): void {
    this.buildings = records.map((rec) => ({
      record: rec,
      baseX: rec.position.x,
      baseY: rec.position.y,
      baseZ: rec.position.z,
      status: 'intact',
      damage: 0,
      tiltAngleRad: 0,
      targetTiltRad: 0,
      tiltSpeed: 0,
      tiltAxisX: 0,
      tiltAxisZ: 1,
      sinkY: 0,
      windowsShattered: false,
      roofDetached: false,
      originalEmissiveIntensity: rec.windowGlowMaterial ? rec.windowGlowMaterial.emissiveIntensity : 0.4,
      originalFacadeColorHex: rec.facadeMaterial ? rec.facadeMaterial.color.getHex() : 0x64748b,
      originalWindowColorHex: rec.windowGlowMaterial ? rec.windowGlowMaterial.color.getHex() : 0x1e293b,
    }));
  }

  public triggerImpactBlast(
    epicenterLocal: THREE.Vector3,
    shockwaveStrength: number,
    energyMegatons: number
  ): void {
    this.shockwaveActive = true;
    this.shockwaveOrigin.copy(epicenterLocal);
    this.shockwaveRadius = 1.5;
    this.shockwaveStrength = THREE.MathUtils.clamp(shockwaveStrength, 0.35, 3.5);
    this.shockwaveEnergyMt = Math.max(0.1, energyMegatons);
    this.shockwaveSpeed = 32 + Math.min(48, Math.log10(this.shockwaveEnergyMt + 1) * 10);
    this.shockwaveMaxRadius = 145;
    this.flashGlow = 1.0;

    // Immediate fireball core smoke & debris burst
    for (let i = 0; i < 45; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 8 + Math.random() * 24;
      this.spawnChunk(
        epicenterLocal.x + (Math.random() - 0.5) * 3.5,
        0.5 + Math.random() * 2.5,
        epicenterLocal.z + (Math.random() - 0.5) * 3.5,
        Math.cos(ang) * spd,
        6 + Math.random() * 18,
        Math.sin(ang) * spd,
        0.9 + Math.random() * 1.8,
        i % 3 === 0 ? 0xf97316 : 0x475569
      );
    }

    for (let i = 0; i < 36; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 6 + Math.random() * 16;
      this.spawnSmoke(
        epicenterLocal.x + (Math.random() - 0.5) * 4,
        0.8 + Math.random() * 2.0,
        epicenterLocal.z + (Math.random() - 0.5) * 4,
        Math.cos(ang) * spd,
        1.5 + Math.random() * 5.0,
        Math.sin(ang) * spd,
        2.5 + Math.random() * 3.5,
        i % 4 === 0 ? 0xfb923c : 0x57534e
      );
    }
  }

  public triggerSuddenStopBlast(windSpeedKmh: number, intensity: number): void {
    const clampedIntensity = THREE.MathUtils.clamp(intensity, 0.25, 2.0);
    this.windActive = true;
    this.windWaveX = -75;
    this.windSpeedUnits = THREE.MathUtils.clamp(windSpeedKmh / 36, 18, 62); // ~46 units/s at 1670 km/h
    this.windIntensity = clampedIntensity;
    this.windDurationRemaining = 11.0;
    this.flashGlow = Math.max(this.flashGlow, 0.45);
  }

  /**
   * Knocks down waterfront & avenue buildings as the curling 3D mega-tsunami wave wall
   * sweeps inland (-X direction) from the coast.
   */
  public triggerTsunamiWash(waveFrontX: number, strength: number): void {
    const clampedStrength = THREE.MathUtils.clamp(strength, 0.4, 2.2);
    for (let i = 0; i < this.buildings.length; i++) {
      const b = this.buildings[i];
      if (b.status === 'collapsed') continue;
      if (b.baseX >= waveFrontX - 2.0 && b.baseX <= waveFrontX + 4.5) {
        const localImpact = clampedStrength * (0.95 + Math.random() * 0.45);
        this.applyBlastToBuilding(b, -1.0, (Math.random() - 0.5) * 0.2, localImpact, false);
        // White sea-foam mist & debris wash
        for (let k = 0; k < 2; k++) {
          this.spawnSmoke(
            b.baseX,
            1.0 + Math.random() * 3.5,
            b.baseZ,
            -12 - Math.random() * 14,
            2.2 + Math.random() * 4.0,
            (Math.random() - 0.5) * 5.0,
            2.8 + Math.random() * 2.5,
            0xe0f2fe
          );
        }
      }
    }
  }

  public update(dt: number): void {
    if (dt <= 0) return;
    const stepDt = Math.min(dt, 0.05);

    this.flashGlow = Math.max(0, this.flashGlow - stepDt * 0.55);
    this.glassMat.emissiveIntensity = 0.12 + this.flashGlow * 1.35;

    // 1. Advance radial shockwave wall across buildings
    if (this.shockwaveActive) {
      const prevRadius = this.shockwaveRadius;
      this.shockwaveRadius += this.shockwaveSpeed * stepDt;
      const energyFactor = THREE.MathUtils.clamp(
        0.55 + Math.log10(this.shockwaveEnergyMt + 1) * 0.28,
        0.55,
        2.1
      );

      for (let i = 0; i < this.buildings.length; i++) {
        const b = this.buildings[i];
        const dx = b.baseX - this.shockwaveOrigin.x;
        const dz = b.baseZ - this.shockwaveOrigin.z;
        const dist = Math.hypot(dx, dz);

        if (dist <= this.shockwaveRadius && dist >= prevRadius - 4.0) {
          const blastIntensity =
            (this.shockwaveStrength * energyFactor) / Math.max(0.18, dist / 26.0);
          if (blastIntensity > 0.22) {
            const inv = dist > 0.001 ? 1 / dist : 1;
            const dirX = dist > 0.001 ? dx * inv : 1;
            const dirZ = dist > 0.001 ? dz * inv : 0;
            this.applyBlastToBuilding(b, dirX, dirZ, blastIntensity, false);
          }
        }
      }

      if (this.shockwaveRadius >= this.shockwaveMaxRadius) {
        this.shockwaveActive = false;
      }
    }

    // 2. Advance Sudden-Stop eastward (+X) supersonic wind front
    if (this.windActive) {
      const prevX = this.windWaveX;
      this.windWaveX += this.windSpeedUnits * stepDt;
      this.windDurationRemaining -= stepDt;

      for (let i = 0; i < this.buildings.length; i++) {
        const b = this.buildings[i];
        if (b.baseX <= this.windWaveX && b.baseX >= prevX - 3.5) {
          const localGust = this.windIntensity * (0.85 + Math.random() * 0.55);
          this.applyBlastToBuilding(b, 1.0, (Math.random() - 0.5) * 0.14, localGust, true);
        }
      }

      // Continuous street-canyon dust & flying shard gusts sweeping +X
      this.windSmokeTimer += stepDt;
      if (this.windSmokeTimer >= 0.035) {
        this.windSmokeTimer = 0;
        const spawnCount = 3;
        for (let k = 0; k < spawnCount; k++) {
          const sx = -58 + Math.random() * 96;
          const sz = -46 + Math.random() * 90;
          this.spawnSmoke(
            sx,
            0.3 + Math.random() * 2.2,
            sz,
            this.windSpeedUnits * (0.65 + Math.random() * 0.4),
            0.4 + Math.random() * 1.4,
            (Math.random() - 0.5) * 3.0,
            2.4 + Math.random() * 2.6,
            0x78716c
          );
          if (Math.random() < 0.75) {
            this.spawnGlass(
              sx,
              1.0 + Math.random() * 14,
              sz,
              this.windSpeedUnits * (0.75 + Math.random() * 0.45),
              (Math.random() - 0.3) * 3.0,
              (Math.random() - 0.5) * 4.5,
              0.9 + Math.random() * 1.1,
              0xa5f3fc
            );
          }
        }
      }

      if (this.windDurationRemaining <= 0) {
        this.windActive = false;
      }
    }

    // 3. Animate tilting / collapsing buildings
    for (let i = 0; i < this.buildings.length; i++) {
      const b = this.buildings[i];
      if (b.tiltAngleRad < b.targetTiltRad) {
        const accel = b.status === 'collapsed' ? 0.55 : 0.25;
        b.tiltSpeed = Math.min(2.2, b.tiltSpeed + accel * stepDt);
        b.tiltAngleRad = Math.min(b.targetTiltRad, b.tiltAngleRad + b.tiltSpeed * stepDt);

        if (b.status === 'collapsed') {
          const collapseProgress = b.tiltAngleRad / Math.max(0.01, b.targetTiltRad);
          b.sinkY = collapseProgress * b.record.height * 0.22;
        }

        this._axis.set(b.tiltAxisX, 0, b.tiltAxisZ).normalize();
        this._quat.setFromAxisAngle(this._axis, b.tiltAngleRad);
        b.record.mesh.quaternion.copy(this._quat);
        b.record.mesh.position.set(b.baseX, b.baseY - b.sinkY, b.baseZ);

        // Emit secondary dust & debris as tower hits ground
        if (b.status === 'collapsed' && Math.abs(b.tiltAngleRad - b.targetTiltRad) < 0.04 && b.tiltSpeed > 0.2) {
          b.tiltSpeed = 0;
          const impactX = b.baseX + (-b.tiltAxisZ) * b.record.height * 0.45;
          const impactZ = b.baseZ + b.tiltAxisX * b.record.height * 0.45;
          for (let s = 0; s < 5; s++) {
            this.spawnSmoke(
              impactX + (Math.random() - 0.5) * 4,
              0.7,
              impactZ + (Math.random() - 0.5) * 4,
              (Math.random() - 0.5) * 5,
              1.0 + Math.random() * 2.5,
              (Math.random() - 0.5) * 5,
              2.8 + Math.random() * 2.2,
              0x6b655e
            );
          }
        }
      }
    }

    // 4. Update instanced particle pools
    this.updateGlassPool(stepDt);
    this.updateChunkPool(stepDt);
    this.updateSmokePool(stepDt);
  }

  private applyBlastToBuilding(
    b: TrackedBuilding,
    dirX: number,
    dirZ: number,
    intensity: number,
    isEastwardWind: boolean
  ): void {
    const newDamage = Math.min(1.0, b.damage + intensity * 0.55);
    if (newDamage <= b.damage && b.windowsShattered) return;
    b.damage = newDamage;

    // Shatter windows on first significant shock
    if (!b.windowsShattered && intensity > 0.25) {
      b.windowsShattered = true;
      if (b.record.windowGlowMaterial) {
        b.record.windowGlowMaterial.emissiveIntensity = 0.04;
        b.record.windowGlowMaterial.color.setHex(0x18202c);
      }
      if (b.record.facadeMaterial) {
        b.record.facadeMaterial.color.setHex(0x334155);
      }

      const shardCount = b.record.isGlassTower ? 14 : 6;
      const speedMul = isEastwardWind ? this.windSpeedUnits * 0.72 : 10 + intensity * 11;
      for (let s = 0; s < shardCount; s++) {
        const sy = 1.2 + Math.random() * Math.max(2, b.record.height - 1.5);
        this.spawnGlass(
          b.baseX + (Math.random() - 0.5) * b.record.width,
          sy,
          b.baseZ + (Math.random() - 0.5) * b.record.depth,
          dirX * speedMul * (0.6 + Math.random() * 0.8) + (Math.random() - 0.5) * 4,
          (Math.random() - 0.25) * 6,
          dirZ * speedMul * (0.6 + Math.random() * 0.8) + (Math.random() - 0.5) * 4,
          0.7 + Math.random() * 0.9,
          s % 5 === 0 ? 0xe0f2fe : 0x7dd3fc
        );
      }
    }

    // Rip off rooftop spire / HVAC equipment
    if (!b.roofDetached && intensity > 0.55) {
      b.roofDetached = true;
      if (b.record.rooftopObj) {
        b.record.rooftopObj.visible = false;
      }
      const roofSpeed = isEastwardWind ? this.windSpeedUnits * 0.85 : 14 + intensity * 12;
      for (let c = 0; c < 4; c++) {
        this.spawnChunk(
          b.baseX + (Math.random() - 0.5) * b.record.width * 0.6,
          b.record.height + 0.4,
          b.baseZ + (Math.random() - 0.5) * b.record.depth * 0.6,
          dirX * roofSpeed + (Math.random() - 0.5) * 5,
          3.5 + Math.random() * 7.5,
          dirZ * roofSpeed + (Math.random() - 0.5) * 5,
          1.2 + Math.random() * 1.4,
          c === 0 ? 0x94a3b8 : 0x475569
        );
      }
    }

    // Tilt / topple skyscrapers
    // Note: rotation around axis (aX, 0, aZ) tilts +Y toward (-aZ, 0, aX)
    // To tilt +Y toward (dirX, 0, dirZ), set axis = (-dirZ, 0, dirX)
    b.tiltAxisX = -dirZ;
    b.tiltAxisZ = dirX;

    if (b.damage >= 0.88) {
      b.status = 'collapsed';
      b.targetTiltRad = Math.max(b.targetTiltRad, 1.05 + Math.random() * 0.38);
      b.tiltSpeed = Math.max(b.tiltSpeed, 0.35 + intensity * 0.25);
    } else if (b.damage >= 0.46) {
      b.status = 'tilting';
      b.targetTiltRad = Math.max(b.targetTiltRad, 0.14 + b.damage * 0.38);
      b.tiltSpeed = Math.max(b.tiltSpeed, 0.18 + intensity * 0.15);
    } else {
      b.status = 'cracked';
      b.targetTiltRad = Math.max(b.targetTiltRad, 0.03 + Math.random() * 0.05);
      b.tiltSpeed = Math.max(b.tiltSpeed, 0.08);
    }

    // Street-canyon dust plume at building base
    for (let p = 0; p < 2; p++) {
      this.spawnSmoke(
        b.baseX + (Math.random() - 0.5) * b.record.width,
        0.5 + Math.random() * 1.5,
        b.baseZ + (Math.random() - 0.5) * b.record.depth,
        dirX * (isEastwardWind ? this.windSpeedUnits * 0.55 : 7 + intensity * 5),
        0.7 + Math.random() * 2.0,
        dirZ * (isEastwardWind ? this.windSpeedUnits * 0.55 : 7 + intensity * 5),
        2.0 + Math.random() * 2.4,
        0x78716c
      );
    }
  }

  private spawnGlass(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    scale: number,
    colorHex: number
  ): void {
    const i = this.glassCursor;
    this.glassCursor = (this.glassCursor + 1) % MAX_GLASS;
    const i3 = i * 3;

    this.glassActive[i] = 1;
    this.glassPos[i3] = x;
    this.glassPos[i3 + 1] = y;
    this.glassPos[i3 + 2] = z;
    this.glassVel[i3] = vx;
    this.glassVel[i3 + 1] = vy;
    this.glassVel[i3 + 2] = vz;
    this.glassRot[i3] = Math.random() * 6.28;
    this.glassRot[i3 + 1] = Math.random() * 6.28;
    this.glassRot[i3 + 2] = Math.random() * 6.28;
    this.glassAngVel[i3] = (Math.random() - 0.5) * 18;
    this.glassAngVel[i3 + 1] = (Math.random() - 0.5) * 18;
    this.glassAngVel[i3 + 2] = (Math.random() - 0.5) * 18;
    this.glassScale[i3] = scale;
    this.glassScale[i3 + 1] = scale * (0.8 + Math.random() * 0.6);
    this.glassScale[i3 + 2] = scale;
    this.glassLife[i] = 0;
    this.glassMaxLife[i] = 3.2 + Math.random() * 2.8;

    this._color.setHex(colorHex);
    this.glassMesh.setColorAt(i, this._color);
    if (this.glassMesh.instanceColor) this.glassMesh.instanceColor.needsUpdate = true;
  }

  private spawnChunk(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    scale: number,
    colorHex: number
  ): void {
    const i = this.chunkCursor;
    this.chunkCursor = (this.chunkCursor + 1) % MAX_CHUNKS;
    const i3 = i * 3;

    this.chunkActive[i] = 1;
    this.chunkPos[i3] = x;
    this.chunkPos[i3 + 1] = y;
    this.chunkPos[i3 + 2] = z;
    this.chunkVel[i3] = vx;
    this.chunkVel[i3 + 1] = vy;
    this.chunkVel[i3 + 2] = vz;
    this.chunkRot[i3] = Math.random() * 6.28;
    this.chunkRot[i3 + 1] = Math.random() * 6.28;
    this.chunkRot[i3 + 2] = Math.random() * 6.28;
    this.chunkAngVel[i3] = (Math.random() - 0.5) * 10;
    this.chunkAngVel[i3 + 1] = (Math.random() - 0.5) * 10;
    this.chunkAngVel[i3 + 2] = (Math.random() - 0.5) * 10;
    this.chunkScale[i3] = scale * (0.7 + Math.random() * 0.7);
    this.chunkScale[i3 + 1] = scale * (0.5 + Math.random() * 0.6);
    this.chunkScale[i3 + 2] = scale * (0.7 + Math.random() * 0.7);
    this.chunkLife[i] = 0;
    this.chunkMaxLife[i] = 5.5 + Math.random() * 4.5;

    this._color.setHex(colorHex);
    this.chunkMesh.setColorAt(i, this._color);
    if (this.chunkMesh.instanceColor) this.chunkMesh.instanceColor.needsUpdate = true;
  }

  private spawnSmoke(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    maxScale: number,
    colorHex: number
  ): void {
    const i = this.smokeCursor;
    this.smokeCursor = (this.smokeCursor + 1) % MAX_SMOKE;
    const i3 = i * 3;

    this.smokeActive[i] = 1;
    this.smokePos[i3] = x;
    this.smokePos[i3 + 1] = y;
    this.smokePos[i3 + 2] = z;
    this.smokeVel[i3] = vx;
    this.smokeVel[i3 + 1] = vy;
    this.smokeVel[i3 + 2] = vz;
    this.smokeRot[i3] = Math.random() * 6.28;
    this.smokeRot[i3 + 1] = Math.random() * 6.28;
    this.smokeRot[i3 + 2] = Math.random() * 6.28;
    this.smokeScale[i] = 0.35;
    this.smokeMaxScale[i] = maxScale;
    this.smokeLife[i] = 0;
    this.smokeMaxLife[i] = 3.8 + Math.random() * 3.4;

    this._color.setHex(colorHex);
    this.smokeMesh.setColorAt(i, this._color);
    if (this.smokeMesh.instanceColor) this.smokeMesh.instanceColor.needsUpdate = true;
  }

  private updateGlassPool(dt: number): void {
    let anyUpdated = false;
    const windDragX = this.windActive ? this.windSpeedUnits * 0.45 : 0;

    for (let i = 0; i < MAX_GLASS; i++) {
      if (this.glassActive[i] === 0) continue;
      anyUpdated = true;

      this.glassLife[i] += dt;
      if (this.glassLife[i] >= this.glassMaxLife[i]) {
        this.glassActive[i] = 0;
        this.glassMesh.setMatrixAt(i, this._zeroMatrix);
        continue;
      }

      const i3 = i * 3;
      this.glassVel[i3] += (windDragX - this.glassVel[i3] * 0.32) * dt;
      this.glassVel[i3 + 1] -= GRAVITY * 0.72 * dt;
      this.glassVel[i3 + 2] -= this.glassVel[i3 + 2] * 0.32 * dt;

      this.glassPos[i3] += this.glassVel[i3] * dt;
      this.glassPos[i3 + 1] += this.glassVel[i3 + 1] * dt;
      this.glassPos[i3 + 2] += this.glassVel[i3 + 2] * dt;

      if (this.glassPos[i3 + 1] < STREET_FLOOR_Y) {
        this.glassPos[i3 + 1] = STREET_FLOOR_Y;
        this.glassVel[i3 + 1] = Math.abs(this.glassVel[i3 + 1]) * 0.25;
        this.glassVel[i3] *= 0.65;
        this.glassVel[i3 + 2] *= 0.65;
        this.glassAngVel[i3] *= 0.4;
        this.glassAngVel[i3 + 1] *= 0.4;
        this.glassAngVel[i3 + 2] *= 0.4;
      }

      this.glassRot[i3] += this.glassAngVel[i3] * dt;
      this.glassRot[i3 + 1] += this.glassAngVel[i3 + 1] * dt;
      this.glassRot[i3 + 2] += this.glassAngVel[i3 + 2] * dt;

      const fade = 1 - Math.pow(this.glassLife[i] / this.glassMaxLife[i], 3);
      this._pos.set(this.glassPos[i3], this.glassPos[i3 + 1], this.glassPos[i3 + 2]);
      this._euler.set(this.glassRot[i3], this.glassRot[i3 + 1], this.glassRot[i3 + 2]);
      this._quat.setFromEuler(this._euler);
      this._scale.set(
        this.glassScale[i3] * fade,
        this.glassScale[i3 + 1] * fade,
        this.glassScale[i3 + 2] * fade
      );
      this._mat4.compose(this._pos, this._quat, this._scale);
      this.glassMesh.setMatrixAt(i, this._mat4);
    }

    if (anyUpdated) {
      this.glassMesh.instanceMatrix.needsUpdate = true;
    }
  }

  private updateChunkPool(dt: number): void {
    let anyUpdated = false;
    const windDragX = this.windActive ? this.windSpeedUnits * 0.25 : 0;

    for (let i = 0; i < MAX_CHUNKS; i++) {
      if (this.chunkActive[i] === 0) continue;
      anyUpdated = true;

      this.chunkLife[i] += dt;
      if (this.chunkLife[i] >= this.chunkMaxLife[i]) {
        this.chunkActive[i] = 0;
        this.chunkMesh.setMatrixAt(i, this._zeroMatrix);
        continue;
      }

      const i3 = i * 3;
      this.chunkVel[i3] += (windDragX - this.chunkVel[i3] * 0.16) * dt;
      this.chunkVel[i3 + 1] -= GRAVITY * dt;
      this.chunkVel[i3 + 2] -= this.chunkVel[i3 + 2] * 0.16 * dt;

      this.chunkPos[i3] += this.chunkVel[i3] * dt;
      this.chunkPos[i3 + 1] += this.chunkVel[i3 + 1] * dt;
      this.chunkPos[i3 + 2] += this.chunkVel[i3 + 2] * dt;

      if (this.chunkPos[i3 + 1] < STREET_FLOOR_Y + 0.08) {
        this.chunkPos[i3 + 1] = STREET_FLOOR_Y + 0.08;
        this.chunkVel[i3 + 1] = Math.abs(this.chunkVel[i3 + 1]) * 0.32;
        this.chunkVel[i3] *= 0.72;
        this.chunkVel[i3 + 2] *= 0.72;
        this.chunkAngVel[i3] *= 0.6;
        this.chunkAngVel[i3 + 1] *= 0.6;
        this.chunkAngVel[i3 + 2] *= 0.6;
      }

      this.chunkRot[i3] += this.chunkAngVel[i3] * dt;
      this.chunkRot[i3 + 1] += this.chunkAngVel[i3 + 1] * dt;
      this.chunkRot[i3 + 2] += this.chunkAngVel[i3 + 2] * dt;

      const fade = 1 - Math.pow(this.chunkLife[i] / this.chunkMaxLife[i], 4);
      this._pos.set(this.chunkPos[i3], this.chunkPos[i3 + 1], this.chunkPos[i3 + 2]);
      this._euler.set(this.chunkRot[i3], this.chunkRot[i3 + 1], this.chunkRot[i3 + 2]);
      this._quat.setFromEuler(this._euler);
      this._scale.set(
        this.chunkScale[i3] * fade,
        this.chunkScale[i3 + 1] * fade,
        this.chunkScale[i3 + 2] * fade
      );
      this._mat4.compose(this._pos, this._quat, this._scale);
      this.chunkMesh.setMatrixAt(i, this._mat4);
    }

    if (anyUpdated) {
      this.chunkMesh.instanceMatrix.needsUpdate = true;
    }
  }

  private updateSmokePool(dt: number): void {
    let anyUpdated = false;
    const windDragX = this.windActive ? this.windSpeedUnits * 0.45 : 0;

    for (let i = 0; i < MAX_SMOKE; i++) {
      if (this.smokeActive[i] === 0) continue;
      anyUpdated = true;

      this.smokeLife[i] += dt;
      const t = this.smokeLife[i] / this.smokeMaxLife[i];
      if (t >= 1) {
        this.smokeActive[i] = 0;
        this.smokeMesh.setMatrixAt(i, this._zeroMatrix);
        continue;
      }

      const i3 = i * 3;
      this.smokeVel[i3] += (windDragX - this.smokeVel[i3] * 0.42) * dt;
      this.smokeVel[i3 + 1] += 0.35 * dt;
      this.smokeVel[i3 + 2] -= this.smokeVel[i3 + 2] * 0.42 * dt;

      this.smokePos[i3] += this.smokeVel[i3] * dt;
      this.smokePos[i3 + 1] += this.smokeVel[i3 + 1] * dt;
      this.smokePos[i3 + 2] += this.smokeVel[i3 + 2] * dt;

      this.smokeRot[i3] += 0.35 * dt;
      this.smokeRot[i3 + 1] += 0.42 * dt;

      // Billow up then shrink cleanly at end of lifetime
      const growth = Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.85);
      const s = this.smokeScale[i] + (this.smokeMaxScale[i] - this.smokeScale[i]) * growth;
      const endFade = t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1;
      const finalScale = Math.max(0.001, s * endFade);

      this._pos.set(this.smokePos[i3], this.smokePos[i3 + 1], this.smokePos[i3 + 2]);
      this._euler.set(this.smokeRot[i3], this.smokeRot[i3 + 1], this.smokeRot[i3 + 2]);
      this._quat.setFromEuler(this._euler);
      this._scale.set(finalScale * 1.15, finalScale * 0.85, finalScale * 1.15);
      this._mat4.compose(this._pos, this._quat, this._scale);
      this.smokeMesh.setMatrixAt(i, this._mat4);
    }

    if (anyUpdated) {
      this.smokeMesh.instanceMatrix.needsUpdate = true;
    }
  }

  public getStats(): CityDebrisStats {
    let intact = 0;
    let damaged = 0;
    let collapsed = 0;
    for (let i = 0; i < this.buildings.length; i++) {
      const st = this.buildings[i].status;
      if (st === 'intact') intact++;
      else if (st === 'collapsed') collapsed++;
      else damaged++;
    }
    let activeGlass = 0;
    for (let i = 0; i < MAX_GLASS; i++) activeGlass += this.glassActive[i];
    let activeChunks = 0;
    for (let i = 0; i < MAX_CHUNKS; i++) activeChunks += this.chunkActive[i];
    let activeSmoke = 0;
    for (let i = 0; i < MAX_SMOKE; i++) activeSmoke += this.smokeActive[i];

    return {
      totalBuildings: this.buildings.length,
      intactBuildings: intact,
      damagedBuildings: damaged,
      collapsedBuildings: collapsed,
      activeGlassShards: activeGlass,
      activeChunks,
      activeSmokePuffs: activeSmoke,
    };
  }

  public reset(): void {
    this.shockwaveActive = false;
    this.windActive = false;
    this.flashGlow = 0;
    this.glassMat.emissiveIntensity = 0.12;

    this.glassActive.fill(0);
    this.chunkActive.fill(0);
    this.smokeActive.fill(0);
    this.hideAllInstances();

    for (let i = 0; i < this.buildings.length; i++) {
      const b = this.buildings[i];
      b.status = 'intact';
      b.damage = 0;
      b.tiltAngleRad = 0;
      b.targetTiltRad = 0;
      b.tiltSpeed = 0;
      b.sinkY = 0;
      b.windowsShattered = false;
      b.roofDetached = false;
      b.record.mesh.position.set(b.baseX, b.baseY, b.baseZ);
      b.record.mesh.quaternion.identity();
      if (b.record.rooftopObj) {
        b.record.rooftopObj.visible = true;
      }
      if (b.record.windowGlowMaterial) {
        b.record.windowGlowMaterial.emissiveIntensity = b.originalEmissiveIntensity;
        b.record.windowGlowMaterial.color.setHex(b.originalWindowColorHex);
      }
      if (b.record.facadeMaterial) {
        b.record.facadeMaterial.color.setHex(b.originalFacadeColorHex);
      }
    }
  }

  public dispose(): void {
    this.glassGeom.dispose();
    this.glassMat.dispose();
    this.glassMesh.dispose();
    this.chunkGeom.dispose();
    this.chunkMat.dispose();
    this.chunkMesh.dispose();
    this.smokeGeom.dispose();
    this.smokeMat.dispose();
    this.smokeMesh.dispose();
    this.buildings = [];
    this.group.clear();
  }
}
