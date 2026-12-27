import * as THREE from 'three';
import { CityTarget, ImpactorClass } from '../types/v2Contracts';
import { BuildingRecord, CityPhysicsDebris } from './cityPhysicsDebris';

export interface CameraPose {
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
}

interface TrafficVehicle {
  axis: 'x' | 'z';
  laneOffset: number;
  posAlong: number;
  speed: number;
  dir: 1 | -1;
}

const CITY_SKY_VERTEX = /* glsl */ `
varying vec3 vWorldDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const CITY_SKY_FRAGMENT = /* glsl */ `
uniform vec3 uSunDir;
uniform float uGlobalAsh;
uniform float uFlashBoost;
uniform vec3 uFlashColor;
uniform float uTime;

varying vec3 vWorldDir;

void main() {
  vec3 dir = normalize(vWorldDir);
  float elev = clamp(dir.y, -0.2, 1.0);

  // Crisp daylight/coastal horizon -> ash-darkened apocalyptic twilight
  vec3 zenithDay = vec3(0.11, 0.28, 0.56);
  vec3 horizonDay = vec3(0.58, 0.72, 0.86);
  vec3 groundHaze = vec3(0.14, 0.16, 0.20);

  vec3 zenithAsh = vec3(0.07, 0.05, 0.05);
  vec3 horizonAsh = vec3(0.32, 0.18, 0.11);

  float hT = pow(1.0 - max(elev, 0.0), 2.4);
  vec3 skyCol = mix(zenithDay, horizonDay, hT);
  vec3 ashCol = mix(zenithAsh, horizonAsh, hT);
  skyCol = mix(skyCol, ashCol, clamp(uGlobalAsh, 0.0, 1.0));

  if (elev < 0.0) {
    skyCol = mix(skyCol, groundHaze, clamp(-elev * 5.0, 0.0, 1.0));
  }

  // Sun disc + Mie scattering glow (dimmed by ash)
  float sunCos = max(dot(dir, normalize(uSunDir)), 0.0);
  float mie = pow(sunCos, 10.0) * 0.35 + pow(sunCos, 180.0) * 1.4;
  vec3 sunTint = mix(vec3(1.0, 0.90, 0.72), vec3(0.95, 0.38, 0.14), uGlobalAsh);
  skyCol += sunTint * mie * (1.0 - uGlobalAsh * 0.78);

  // Impact flash illumination across sky dome
  skyCol += uFlashColor * uFlashBoost * (0.45 + 0.55 * hT);

  gl_FragColor = vec4(skyCol, 1.0);
}
`;

const OCEAN_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uSurgeHeight;
uniform float uSurgeProgress;

varying vec3 vWorldPos;
varying float vWaveElev;

void main() {
  vec3 pos = position;
  float w1 = sin(pos.x * 0.28 + uTime * 1.8) * cos(pos.z * 0.24 + uTime * 1.3) * 0.07;
  float w2 = sin((pos.x + pos.z) * 0.65 - uTime * 2.6) * 0.035;

  // Tsunami surge wall propagating inland (-X / -Z from coast)
  float coastalDist = min(pos.x - 42.0, pos.z - 46.0);
  float surgeWave = 0.0;
  if (uSurgeHeight > 0.01) {
    float crestFront = 42.0 - uSurgeProgress * 78.0;
    float waveBandX = exp(-pow((pos.x - crestFront) * 0.08, 2.0));
    float waveBandZ = exp(-pow((pos.z - (46.0 - uSurgeProgress * 78.0)) * 0.08, 2.0));
    float wall = max(waveBandX, waveBandZ) * uSurgeHeight * 1.8;
    float floodRise = smoothstep(crestFront + 18.0, crestFront - 4.0, pos.x) * uSurgeHeight * 0.55;
    surgeWave = wall + floodRise * step(-40.0, coastalDist);
  }

  float disp = w1 + w2 + surgeWave;
  pos.y += disp;
  vWaveElev = disp;

  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const OCEAN_FRAGMENT = /* glsl */ `
uniform float uTime;
uniform vec3 uSunDir;
uniform float uGlobalAsh;
uniform float uFlashBoost;
uniform vec3 uFlashColor;

varying vec3 vWorldPos;
varying float vWaveElev;

void main() {
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  // Procedural micro-normal from ripples
  float nx = cos(vWorldPos.x * 0.7 + uTime * 2.1) * 0.12 + cos(vWorldPos.z * 1.5 - uTime * 2.9) * 0.06;
  float nz = sin(vWorldPos.z * 0.65 + uTime * 1.7) * 0.12 + sin(vWorldPos.x * 1.4 + uTime * 2.4) * 0.06;
  vec3 n = normalize(vec3(-nx, 1.0, -nz));

  float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.6);
  vec3 deepColor = mix(vec3(0.02, 0.14, 0.24), vec3(0.04, 0.05, 0.06), uGlobalAsh * 0.8);
  vec3 skyReflect = mix(vec3(0.32, 0.56, 0.78), vec3(0.24, 0.14, 0.10), uGlobalAsh);
  vec3 col = mix(deepColor, skyReflect, fresnel * 0.75);

  // Sun specular sparkle
  vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
  float spec = pow(max(dot(n, halfVec), 0.0), 96.0);
  col += vec3(1.0, 0.92, 0.75) * spec * (1.2 - uGlobalAsh * 0.7);

  // Shoreline & tsunami crest foam
  float coastProximity = max(
    smoothstep(41.5, 43.2, vWorldPos.x) * (1.0 - smoothstep(43.2, 46.0, vWorldPos.x)),
    smoothstep(45.5, 47.2, vWorldPos.z) * (1.0 - smoothstep(47.2, 50.0, vWorldPos.z))
  );
  float crestFoam = smoothstep(0.35, 1.4, vWaveElev);
  float foam = clamp(coastProximity * 0.55 + crestFoam * 0.85, 0.0, 1.0);
  col = mix(col, vec3(0.84, 0.91, 0.96), foam * (1.0 - uGlobalAsh * 0.45));

  col += uFlashColor * uFlashBoost * 0.42;

  gl_FragColor = vec4(col, 0.94);
}
`;

const SHOCKWAVE_WALL_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SHOCKWAVE_WALL_FRAGMENT = /* glsl */ `
uniform float uOpacity;
uniform vec3 uColor;
varying vec2 vUv;

void main() {
  float verticalFade = smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
  float rim = pow(1.0 - vUv.y, 1.8) * 0.7 + 0.3;
  float alpha = verticalFade * rim * uOpacity;
  gl_FragColor = vec4(uColor * (1.4 - vUv.y * 0.6), alpha);
}
`;

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createSeededRng(seed: number): () => number {
  let s = seed || 123456789;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export class CityImpactStage {
  public readonly scene = new THREE.Scene();
  public readonly cityGroup = new THREE.Group();
  public readonly debris: CityPhysicsDebris;

  private sunDir = new THREE.Vector3(0.72, 0.48, 0.50).normalize();
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private flashLight: THREE.PointLight;

  // Sky & ocean
  private skyMesh: THREE.Mesh;
  private skyMat: THREE.ShaderMaterial;
  private groundSlab: THREE.Mesh;
  private roadMesh: THREE.Mesh;
  private oceanMesh: THREE.Mesh;
  private oceanMat: THREE.ShaderMaterial;
  private seawallGroup = new THREE.Group();

  // Dynamic city structures
  private buildingsGroup = new THREE.Group();
  private buildingMaterials: THREE.Material[] = [];
  private buildingGeometries: THREE.BufferGeometry[] = [];
  private sharedBoxGeom = new THREE.BoxGeometry(1, 1, 1);
  private sharedCylGeom = new THREE.CylinderGeometry(0.5, 0.5, 1, 12);
  private sharedSpireGeom = new THREE.CylinderGeometry(0.03, 0.14, 1, 8);

  // Streetlights & traffic
  private streetlightMesh!: THREE.InstancedMesh;
  private streetBulbMesh!: THREE.InstancedMesh;
  private streetBulbMat!: THREE.MeshStandardMaterial;
  private headlightMesh!: THREE.InstancedMesh;
  private taillightMesh!: THREE.InstancedMesh;
  private traffic: TrafficVehicle[] = [];
  private trafficFrozen = false;

  // In-city impact VFX
  private groundZero = new THREE.Vector3(0, 0, 14);
  private bolideGroup = new THREE.Group();
  private bolideStreakMesh: THREE.Mesh;
  private bolideStreakMat: THREE.MeshBasicMaterial;
  private bolideTimer = 0;
  private bolideDuration = 1.6;

  private shockwaveWallMesh: THREE.Mesh;
  private shockwaveWallMat: THREE.ShaderMaterial;
  private shockwaveWallActive = false;
  private shockwaveWallRadius = 1;
  private shockwaveWallSpeed = 38;

  private fireballGroup = new THREE.Group();
  private fireballCore: THREE.Mesh;
  private fireballCoreMat: THREE.MeshBasicMaterial;
  private fireballStem: THREE.Mesh;
  private fireballCap: THREE.Mesh;
  private fireballPlumeMat: THREE.MeshStandardMaterial;
  private fireballActive = false;
  private fireballAge = 0;
  private fireballScaleMax = 14;

  // Surge & flash state
  private tsunamiSurgeLevel = 0;
  private tsunamiSurgeProgress = 0;
  private tsunamiActive = false;
  private flashBoost = 0;
  private shakeIntensity = 0;
  private currentAsh = 0;
  private currentCity: CityTarget | null = null;

  // Procedural textures
  private roadTexture: THREE.CanvasTexture;
  private facadeTextures: THREE.CanvasTexture[] = [];
  private disposableResources: Array<{ dispose: () => void }> = [];

  // Reusable scratch math objects (zero per-frame allocations)
  private readonly _mat4 = new THREE.Matrix4();
  private readonly _pos = new THREE.Vector3();
  private readonly _quat = new THREE.Quaternion();
  private readonly _scale = new THREE.Vector3();
  private readonly _streetPos = new THREE.Vector3(0, 0.18, -26);
  private readonly _streetLookAt = new THREE.Vector3(1.6, 5.8, 16);
  private readonly _dronePos = new THREE.Vector3(-36, 40, -32);
  private readonly _droneLookAt = new THREE.Vector3(2, 7, 12);
  private readonly _flashColor = new THREE.Color('#ff8a3d');

  constructor() {
    this.cityGroup.name = 'CityImpactGroup';
    this.scene.add(this.cityGroup);
    this.scene.fog = new THREE.FogExp2('#8aa4be', 0.0024);

    // Lighting
    this.hemiLight = new THREE.HemisphereLight('#bfe0ff', '#334155', 0.88);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#fff2dc', 2.25);
    this.sunLight.position.copy(this.sunDir).multiplyScalar(140);
    this.scene.add(this.sunLight);

    this.flashLight = new THREE.PointLight('#ff944d', 0, 260, 1.4);
    this.flashLight.position.set(this.groundZero.x, 8, this.groundZero.z);
    this.cityGroup.add(this.flashLight);

    // Sky Dome
    const skyGeom = new THREE.SphereGeometry(430, 32, 24);
    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: CITY_SKY_VERTEX,
      fragmentShader: CITY_SKY_FRAGMENT,
      uniforms: {
        uSunDir: { value: this.sunDir },
        uGlobalAsh: { value: 0 },
        uFlashBoost: { value: 0 },
        uFlashColor: { value: this._flashColor },
        uTime: { value: 0 },
      },
      side: THREE.BackSide,
      depthWrite: false,
    });
    this.skyMesh = new THREE.Mesh(skyGeom, this.skyMat);
    this.scene.add(this.skyMesh);
    this.disposableResources.push(skyGeom, this.skyMat);

    // Broad outer horizon terrain slab so no void appears at city edges
    const outerGroundGeom = new THREE.PlaneGeometry(520, 520);
    const outerGroundMat = new THREE.MeshStandardMaterial({
      color: '#1e242d',
      roughness: 0.95,
      metalness: 0.05,
    });
    this.groundSlab = new THREE.Mesh(outerGroundGeom, outerGroundMat);
    this.groundSlab.rotation.x = -Math.PI / 2;
    this.groundSlab.position.y = -0.04;
    this.cityGroup.add(this.groundSlab);
    this.disposableResources.push(outerGroundGeom, outerGroundMat);

    // Procedural asphalt road grid
    this.roadTexture = this.createRoadGridTexture();
    const roadGeom = new THREE.PlaneGeometry(110, 112);
    const roadMat = new THREE.MeshStandardMaterial({
      map: this.roadTexture,
      roughness: 0.86,
      metalness: 0.08,
    });
    this.roadMesh = new THREE.Mesh(roadGeom, roadMat);
    this.roadMesh.rotation.x = -Math.PI / 2;
    this.roadMesh.position.set(-12, 0.0, -9);
    this.cityGroup.add(this.roadMesh);
    this.disposableResources.push(this.roadTexture, roadGeom, roadMat);

    // Coastal seawall & ocean
    this.buildSeawall();
    this.cityGroup.add(this.seawallGroup);

    const oceanGeom = new THREE.PlaneGeometry(340, 340, 96, 96);
    this.oceanMat = new THREE.ShaderMaterial({
      vertexShader: OCEAN_VERTEX,
      fragmentShader: OCEAN_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uSunDir: { value: this.sunDir },
        uGlobalAsh: { value: 0 },
        uFlashBoost: { value: 0 },
        uFlashColor: { value: this._flashColor },
        uSurgeHeight: { value: 0 },
        uSurgeProgress: { value: 0 },
      },
      transparent: true,
    });
    this.oceanMesh = new THREE.Mesh(oceanGeom, this.oceanMat);
    this.oceanMesh.rotation.x = -Math.PI / 2;
    this.oceanMesh.position.set(110, -0.36, 110);
    this.cityGroup.add(this.oceanMesh);
    this.disposableResources.push(oceanGeom, this.oceanMat);

    // Procedural window facade textures
    this.facadeTextures = [
      this.createFacadeTexture('modern'),
      this.createFacadeTexture('historic'),
      this.createFacadeTexture('dense'),
    ];
    for (const tex of this.facadeTextures) {
      this.disposableResources.push(tex);
    }

    // Buildings container & debris system
    this.cityGroup.add(this.buildingsGroup);
    this.debris = new CityPhysicsDebris(this.cityGroup);

    // Streetlights & traffic streaks
    this.buildStreetlightsAndTraffic();

    // In-city bolide streak, shockwave wall, and towering fireball
    const streakGeom = new THREE.CylinderGeometry(0.18, 1.35, 95, 16, 1, true);
    streakGeom.translate(0, 47.5, 0);
    this.bolideStreakMat = new THREE.MeshBasicMaterial({
      color: '#ffedd5',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.bolideStreakMesh = new THREE.Mesh(streakGeom, this.bolideStreakMat);
    this.bolideStreakMesh.rotation.set(0.32, 0, 0.28);
    this.bolideGroup.position.copy(this.groundZero);
    this.bolideGroup.add(this.bolideStreakMesh);
    this.bolideGroup.visible = false;
    this.cityGroup.add(this.bolideGroup);
    this.disposableResources.push(streakGeom, this.bolideStreakMat);

    const wallGeom = new THREE.CylinderGeometry(1.0, 1.0, 26, 56, 1, true);
    wallGeom.translate(0, 13, 0);
    this.shockwaveWallMat = new THREE.ShaderMaterial({
      vertexShader: SHOCKWAVE_WALL_VERTEX,
      fragmentShader: SHOCKWAVE_WALL_FRAGMENT,
      uniforms: {
        uOpacity: { value: 0 },
        uColor: { value: new THREE.Color('#fdba74') },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.shockwaveWallMesh = new THREE.Mesh(wallGeom, this.shockwaveWallMat);
    this.shockwaveWallMesh.position.copy(this.groundZero);
    this.shockwaveWallMesh.visible = false;
    this.cityGroup.add(this.shockwaveWallMesh);
    this.disposableResources.push(wallGeom, this.shockwaveWallMat);

    const coreGeom = new THREE.SphereGeometry(1, 24, 18);
    this.fireballCoreMat = new THREE.MeshBasicMaterial({
      color: '#fff7ed',
      transparent: true,
      opacity: 0.95,
    });
    this.fireballCore = new THREE.Mesh(coreGeom, this.fireballCoreMat);
    this.fireballGroup.add(this.fireballCore);

    const stemGeom = new THREE.CylinderGeometry(0.42, 0.95, 1.8, 18);
    stemGeom.translate(0, 0.9, 0);
    const capGeom = new THREE.SphereGeometry(1.0, 24, 16);
    capGeom.scale(1.45, 0.68, 1.45);
    capGeom.translate(0, 2.05, 0);
    this.fireballPlumeMat = new THREE.MeshStandardMaterial({
      color: '#3f3f46',
      emissive: '#ea580c',
      emissiveIntensity: 2.2,
      roughness: 0.9,
      transparent: true,
      opacity: 0.92,
    });
    this.fireballStem = new THREE.Mesh(stemGeom, this.fireballPlumeMat);
    this.fireballCap = new THREE.Mesh(capGeom, this.fireballPlumeMat);
    this.fireballGroup.add(this.fireballStem, this.fireballCap);
    this.fireballGroup.position.copy(this.groundZero);
    this.fireballGroup.visible = false;
    this.cityGroup.add(this.fireballGroup);
    this.disposableResources.push(
      coreGeom,
      this.fireballCoreMat,
      stemGeom,
      capGeom,
      this.fireballPlumeMat
    );

    // Build initial default metropolis
    this.applyCityTarget(null);
  }

  private createRoadGridTexture(): THREE.CanvasTexture {
    const size = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Sidewalk concrete base
      ctx.fillStyle = '#29303b';
      ctx.fillRect(0, 0, size, size);

      // Subtle concrete block tile lines
      ctx.strokeStyle = 'rgba(255,255,255,0.035)';
      ctx.lineWidth = 1;
      for (let p = 0; p < size; p += 16) {
        ctx.beginPath();
        ctx.moveTo(p, 0);
        ctx.lineTo(p, size);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, p);
        ctx.lineTo(size, p);
        ctx.stroke();
      }

      // Draw avenue grid matching world block spacing (15 units across 110..112 plane -> ~138 px/block)
      const worldToPxX = (wx: number) => ((wx - (-12 - 55)) / 110) * size;
      const worldToPxZ = (wz: number) => ((wz - (-9 - 56)) / 112) * size;

      const roadsX = [-45, -30, -15, 0, 15, 30];
      const roadsZ = [-45, -30, -15, 0, 15, 30];

      // Asphalt bands
      for (const rx of roadsX) {
        const w = rx === 0 ? 30 : 18;
        const cx = worldToPxX(rx);
        ctx.fillStyle = '#14181f';
        ctx.fillRect(cx - w / 2, 0, w, size);

        // Center double yellow line
        ctx.fillStyle = '#eab308';
        ctx.fillRect(cx - 1.5, 0, 1, size);
        ctx.fillRect(cx + 0.5, 0, 1, size);

        // Dashed lane markings
        ctx.fillStyle = 'rgba(226,232,240,0.45)';
        for (let y = 0; y < size; y += 20) {
          if (rx === 0) {
            ctx.fillRect(cx - 7, y, 1, 9);
            ctx.fillRect(cx + 6, y, 1, 9);
          }
        }
      }

      for (const rz of roadsZ) {
        const h = rz === 0 ? 30 : 18;
        const cz = worldToPxZ(rz);
        ctx.fillStyle = '#14181f';
        ctx.fillRect(0, cz - h / 2, size, h);

        ctx.fillStyle = '#eab308';
        ctx.fillRect(0, cz - 1.5, size, 1);
        ctx.fillRect(0, cz + 0.5, size, 1);

        ctx.fillStyle = 'rgba(226,232,240,0.45)';
        for (let x = 0; x < size; x += 20) {
          if (rz === 0) {
            ctx.fillRect(x, cz - 7, 9, 1);
            ctx.fillRect(x, cz + 6, 9, 1);
          }
        }
      }

      // Crosswalks at intersections
      ctx.fillStyle = 'rgba(241,245,249,0.68)';
      for (const rx of roadsX) {
        const cx = worldToPxX(rx);
        const rw = rx === 0 ? 28 : 16;
        for (const rz of roadsZ) {
          const cz = worldToPxZ(rz);
          const rh = rz === 0 ? 28 : 16;
          for (let s = -rw / 2 + 2; s < rw / 2 - 2; s += 4) {
            ctx.fillRect(cx + s, cz - rh / 2 - 4, 2, 4);
            ctx.fillRect(cx + s, cz + rh / 2, 2, 4);
          }
          for (let s = -rh / 2 + 2; s < rh / 2 - 2; s += 4) {
            ctx.fillRect(cx - rw / 2 - 4, cz + s, 4, 2);
            ctx.fillRect(cx + rw / 2, cz + s, 4, 2);
          }
        }
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 8;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createFacadeTexture(style: 'modern' | 'historic' | 'dense'): THREE.CanvasTexture {
    const w = 256;
    const h = 512;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      if (style === 'modern') {
        ctx.fillStyle = '#1e293b';
      } else if (style === 'historic') {
        ctx.fillStyle = '#4a4036';
      } else {
        ctx.fillStyle = '#181c24';
      }
      ctx.fillRect(0, 0, w, h);

      const cols = style === 'dense' ? 16 : 12;
      const rows = style === 'dense' ? 40 : 28;
      const cellW = w / cols;
      const cellH = h / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const lit = Math.random();
          if (style === 'modern') {
            ctx.fillStyle =
              lit > 0.68
                ? '#7dd3fc'
                : lit > 0.52
                ? '#fde68a'
                : '#0f172a';
          } else if (style === 'historic') {
            ctx.fillStyle =
              lit > 0.62
                ? '#fcd34d'
                : lit > 0.45
                ? '#785a3c'
                : '#1c1917';
          } else {
            ctx.fillStyle =
              lit > 0.60
                ? '#93c5fd'
                : lit > 0.44
                ? '#fdba74'
                : '#090d16';
          }
          ctx.fillRect(
            c * cellW + 2,
            r * cellH + 2,
            Math.max(2, cellW - 4),
            Math.max(2, cellH - 4)
          );
        }
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private buildSeawall(): void {
    const wallMat = new THREE.MeshStandardMaterial({
      color: '#475569',
      roughness: 0.9,
      metalness: 0.1,
    });
    const eastWallGeom = new THREE.BoxGeometry(1.4, 1.2, 114);
    const eastWall = new THREE.Mesh(eastWallGeom, wallMat);
    eastWall.position.set(42.5, -0.22, -10);

    const southWallGeom = new THREE.BoxGeometry(112, 1.2, 1.4);
    const southWall = new THREE.Mesh(southWallGeom, wallMat);
    southWall.position.set(-12, -0.22, 46.5);

    const pierGeom = new THREE.BoxGeometry(8, 0.35, 2.6);
    const pier1 = new THREE.Mesh(pierGeom, wallMat);
    pier1.position.set(46.5, -0.08, 14);
    const pier2 = new THREE.Mesh(pierGeom, wallMat);
    pier2.position.set(46.5, -0.08, -12);

    this.seawallGroup.add(eastWall, southWall, pier1, pier2);
    this.disposableResources.push(wallMat, eastWallGeom, southWallGeom, pierGeom);
  }

  private buildStreetlightsAndTraffic(): void {
    // Streetlight poles along main avenues
    const poleCoords: Array<[number, number]> = [];
    for (let z = -52; z <= 40; z += 6) {
      if (Math.abs(z) < 2.2) continue;
      poleCoords.push([-1.9, z], [1.9, z]);
    }
    for (let x = -52; x <= 38; x += 6) {
      if (Math.abs(x) < 2.2) continue;
      poleCoords.push([x, -1.9], [x, 1.9]);
    }

    const poleGeom = new THREE.CylinderGeometry(0.03, 0.045, 0.9, 6);
    poleGeom.translate(0, 0.45, 0);
    const poleMat = new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.7, roughness: 0.4 });
    this.streetlightMesh = new THREE.InstancedMesh(poleGeom, poleMat, poleCoords.length);

    const bulbGeom = new THREE.SphereGeometry(0.08, 6, 6);
    this.streetBulbMat = new THREE.MeshStandardMaterial({
      color: '#fde68a',
      emissive: '#fbbf24',
      emissiveIntensity: 2.2,
    });
    this.streetBulbMesh = new THREE.InstancedMesh(bulbGeom, this.streetBulbMat, poleCoords.length);

    for (let i = 0; i < poleCoords.length; i++) {
      const [px, pz] = poleCoords[i];
      this._pos.set(px, 0, pz);
      this._quat.identity();
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      this.streetlightMesh.setMatrixAt(i, this._mat4);

      this._pos.set(px, 0.92, pz);
      this._mat4.compose(this._pos, this._quat, this._scale);
      this.streetBulbMesh.setMatrixAt(i, this._mat4);
    }
    this.streetlightMesh.instanceMatrix.needsUpdate = true;
    this.streetBulbMesh.instanceMatrix.needsUpdate = true;
    this.cityGroup.add(this.streetlightMesh, this.streetBulbMesh);
    this.disposableResources.push(poleGeom, poleMat, bulbGeom, this.streetBulbMat);

    // Moving instanced traffic headlight/taillight streaks along grid roads
    const roads = [-45, -30, -15, 0, 15, 30];
    const numCars = 180;
    this.traffic = [];
    for (let i = 0; i < numCars; i++) {
      const axis: 'x' | 'z' = i % 2 === 0 ? 'z' : 'x';
      const road = roads[i % roads.length];
      const dir: 1 | -1 = i % 4 < 2 ? 1 : -1;
      const laneOffset = road + dir * (road === 0 ? 0.65 : 0.42);
      this.traffic.push({
        axis,
        laneOffset,
        posAlong: -55 + Math.random() * 96,
        speed: 1.6 + Math.random() * 1.8,
        dir,
      });
    }

    const streakBox = new THREE.BoxGeometry(0.14, 0.05, 0.42);
    const headMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
    const tailMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
    this.headlightMesh = new THREE.InstancedMesh(streakBox, headMat, numCars);
    this.taillightMesh = new THREE.InstancedMesh(streakBox, tailMat, numCars);
    this.headlightMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.taillightMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.cityGroup.add(this.headlightMesh, this.taillightMesh);
    this.disposableResources.push(streakBox, headMat, tailMat);
  }

  private clearBuildings(): void {
    this.debris.reset();
    this.buildingsGroup.clear();
    for (const mat of this.buildingMaterials) mat.dispose();
    for (const geom of this.buildingGeometries) geom.dispose();
    this.buildingMaterials = [];
    this.buildingGeometries = [];
  }

  public applyCityTarget(city: CityTarget | null): void {
    this.currentCity = city;
    this.clearBuildings();

    const style = city?.skylineStyle ?? 'modern';
    const isCoastal = city?.isCoastal ?? true;
    const popFactor = THREE.MathUtils.clamp((city?.populationM ?? 14) / 14, 0.72, 1.35);

    this.oceanMesh.visible = isCoastal;
    this.seawallGroup.visible = isCoastal;

    const seed = hashString(city?.id ?? 'terraforge-metropolis');
    const rng = createSeededRng(seed);

    const texIdx = style === 'modern' ? 0 : style === 'historic' ? 1 : 2;
    const primaryTex = this.facadeTextures[texIdx];
    const secondaryTex = this.facadeTextures[(texIdx + 1) % 3];

    // Palette tint per city skyline style
    const baseColors =
      style === 'modern'
        ? [0x94a3b8, 0x64748b, 0x475569, 0x7dd3fc]
        : style === 'historic'
        ? [0xd6c7b2, 0xb8a38c, 0x8c7a6b, 0x78716c]
        : [0x64748b, 0x475569, 0x334155, 0x94a3b8];

    const records: BuildingRecord[] = [];
    let buildingId = 1;

    // Grid blocks between roads at [-45, -30, -15, 0, 15, 30]
    const blockCentersX = [-52.5, -37.5, -22.5, -7.5, 7.5, 22.5, 36.0];
    const blockCentersZ = [-52.5, -37.5, -22.5, -7.5, 7.5, 22.5, 38.0];

    for (const bx of blockCentersX) {
      for (const bz of blockCentersZ) {
        // Keep central ground zero waterfront plaza relatively open for dramatic impact view
        if (Math.abs(bx) < 9 && Math.abs(bz - 14) < 5) {
          continue;
        }

        const subSlots = style === 'dense' ? 4 : 3;
        for (let s = 0; s < subSlots; s++) {
          const offsetX = (rng() - 0.5) * 7.8;
          const offsetZ = (rng() - 0.5) * 7.8;
          const wx = bx + offsetX;
          const wz = bz + offsetZ;

          // Strictly respect main avenues & coastline edges
          if (Math.abs(wx) < 2.9 || Math.abs(wz) < 2.9) continue;
          if (Math.abs(wx % 15) < 2.2 || Math.abs(wz % 15) < 2.2) continue;
          if (wx > 39.5 || wz > 43.5) continue;

          const distFromCore = Math.hypot(wx - 4, wz - 8);
          const coreBoost = THREE.MathUtils.clamp(1.35 - distFromCore / 46, 0.35, 1.35);

          const isGlass = style === 'modern' ? rng() > 0.25 : style === 'dense' ? rng() > 0.35 : rng() > 0.72;
          const width = 2.0 + rng() * 2.6;
          const depth = 2.0 + rng() * 2.6;
          const rawHeight = (5.5 + Math.pow(rng(), 1.3) * 23.0) * coreBoost * popFactor;
          const height = THREE.MathUtils.clamp(rawHeight, 4.5, 34.0);

          const bGroup = new THREE.Group();
          bGroup.position.set(wx, 0, wz);

          const facadeColorHex = baseColors[Math.floor(rng() * baseColors.length)];
          const mat = new THREE.MeshStandardMaterial({
            color: facadeColorHex,
            map: isGlass ? primaryTex : secondaryTex,
            emissive: style === 'historic' ? '#f59e0b' : '#38bdf8',
            emissiveMap: isGlass ? primaryTex : secondaryTex,
            emissiveIntensity: 0.38 + rng() * 0.35,
            roughness: isGlass ? 0.22 : 0.78,
            metalness: isGlass ? 0.65 : 0.15,
          });
          this.buildingMaterials.push(mat);

          // Stepped setback or monolithic tower
          const isSetback = height > 15 && rng() > 0.45;
          if (isSetback) {
            const tier1H = height * 0.56;
            const tier2H = height * 0.30;
            const tier3H = height * 0.14;

            const m1 = new THREE.Mesh(this.sharedBoxGeom, mat);
            m1.scale.set(width, tier1H, depth);
            m1.position.y = tier1H * 0.5;

            const m2 = new THREE.Mesh(this.sharedBoxGeom, mat);
            m2.scale.set(width * 0.74, tier2H, depth * 0.74);
            m2.position.y = tier1H + tier2H * 0.5;

            const m3 = new THREE.Mesh(this.sharedBoxGeom, mat);
            m3.scale.set(width * 0.48, tier3H, depth * 0.48);
            m3.position.y = tier1H + tier2H + tier3H * 0.5;

            bGroup.add(m1, m2, m3);
          } else if (rng() > 0.85 && height > 14) {
            // Cylindrical skyscraper
            const cyl = new THREE.Mesh(this.sharedCylGeom, mat);
            cyl.scale.set(width * 0.85, height, depth * 0.85);
            cyl.position.y = height * 0.5;
            bGroup.add(cyl);
          } else {
            const tower = new THREE.Mesh(this.sharedBoxGeom, mat);
            tower.scale.set(width, height, depth);
            tower.position.y = height * 0.5;
            bGroup.add(tower);
          }

          // Rooftop spire / HVAC / helipad
          const rooftopGroup = new THREE.Group();
          rooftopGroup.position.y = height;
          if (height > 18 && rng() > 0.4) {
            const spire = new THREE.Mesh(this.sharedSpireGeom, mat);
            const spireH = 2.2 + rng() * 3.5;
            spire.scale.set(1, spireH, 1);
            spire.position.y = spireH * 0.5;
            rooftopGroup.add(spire);
          } else {
            const hvac = new THREE.Mesh(this.sharedBoxGeom, mat);
            hvac.scale.set(width * 0.35, 0.45, depth * 0.35);
            hvac.position.y = 0.22;
            rooftopGroup.add(hvac);
          }
          bGroup.add(rooftopGroup);

          this.buildingsGroup.add(bGroup);
          records.push({
            id: buildingId++,
            mesh: bGroup,
            position: new THREE.Vector3(wx, 0, wz),
            width,
            depth,
            height,
            isGlassTower: isGlass,
            facadeMaterial: mat,
            windowGlowMaterial: mat,
            rooftopObj: rooftopGroup,
          });
        }
      }
    }

    this.debris.registerBuildings(records);
  }

  public triggerImpact(
    shockwaveStrength: number,
    energyMegatons: number,
    impactorClass: ImpactorClass
  ): void {
    // Color-code impact flash & shockwave wall by exotic impactor class
    if (impactorClass === 'relativistic_needle') {
      this._flashColor.set('#818cf8');
      this.shockwaveWallMat.uniforms.uColor.value.set('#60a5fa');
      this.fireballCoreMat.color.set('#e0e7ff');
      this.fireballPlumeMat.emissive.set('#6366f1');
    } else if (impactorClass === 'comet') {
      this._flashColor.set('#67e8f9');
      this.shockwaveWallMat.uniforms.uColor.value.set('#a5f3fc');
      this.fireballCoreMat.color.set('#ecfeff');
      this.fireballPlumeMat.emissive.set('#06b6d4');
    } else if (impactorClass === 'rogue_planet_roche') {
      this._flashColor.set('#f87171');
      this.shockwaveWallMat.uniforms.uColor.value.set('#fb7185');
      this.fireballCoreMat.color.set('#ffe4e6');
      this.fireballPlumeMat.emissive.set('#dc2626');
    } else if (impactorClass === 'kinetic_rod') {
      this._flashColor.set('#fde047');
      this.shockwaveWallMat.uniforms.uColor.value.set('#fef08a');
      this.fireballCoreMat.color.set('#fefce8');
      this.fireballPlumeMat.emissive.set('#f59e0b');
    } else {
      this._flashColor.set('#fb923c');
      this.shockwaveWallMat.uniforms.uColor.value.set('#fdba74');
      this.fireballCoreMat.color.set('#fff7ed');
      this.fireballPlumeMat.emissive.set('#ea580c');
    }

    this.flashBoost = Math.min(1.4, 0.75 + shockwaveStrength * 0.25);
    this.shakeIntensity = Math.min(0.45, 0.14 + shockwaveStrength * 0.12);
    this.flashLight.color.copy(this._flashColor);
    this.flashLight.intensity = 140 * this.flashBoost;

    // Show residual ionized bolide entry streak in the sky
    this.bolideGroup.visible = true;
    this.bolideTimer = this.bolideDuration;
    this.bolideStreakMat.color.copy(this._flashColor);
    this.bolideStreakMat.opacity = 0.95;

    // Expanding Mach shockwave wall ring synced to CityPhysicsDebris blast
    this.shockwaveWallActive = true;
    this.shockwaveWallRadius = 1.5;
    this.shockwaveWallSpeed = 32 + Math.min(48, Math.log10(Math.max(0.1, energyMegatons) + 1) * 10);
    this.shockwaveWallMesh.visible = true;
    this.shockwaveWallMesh.scale.set(1.5, 1, 1.5);
    this.shockwaveWallMat.uniforms.uOpacity.value = 0.9;

    // Towering fireball mushroom column
    this.fireballActive = true;
    this.fireballAge = 0;
    this.fireballScaleMax = THREE.MathUtils.clamp(9 + Math.log10(Math.max(1, energyMegatons)) * 2.8, 9, 22);
    this.fireballGroup.visible = true;
    this.fireballGroup.scale.setScalar(1.2);
    this.fireballPlumeMat.opacity = 0.92;
    this.fireballPlumeMat.emissiveIntensity = 2.6;

    // Coastal tsunami surge for large impacts on coastal cities
    if (this.currentCity?.isCoastal !== false && energyMegatons > 5) {
      this.tsunamiActive = true;
      this.tsunamiSurgeProgress = 0;
      this.tsunamiSurgeLevel = THREE.MathUtils.clamp(0.45 + Math.log10(energyMegatons) * 0.28, 0.5, 2.1);
    }

    // Freeze traffic as shockwave hits
    this.trafficFrozen = true;
    this.streetBulbMat.emissiveIntensity = 0.15;

    // Trigger physical rigid-body destruction across city
    this.debris.triggerImpactBlast(this.groundZero, shockwaveStrength, energyMegatons);
  }

  public triggerSuddenStopBlast(windSpeedKmh: number, intensity: number): void {
    this._flashColor.set('#cbd5e1');
    this.flashBoost = Math.max(this.flashBoost, 0.35);
    this.shakeIntensity = Math.min(0.4, 0.15 + intensity * 0.18);
    this.trafficFrozen = true;
    this.streetBulbMat.emissiveIntensity = 0.1;

    // Massive eastward inertial ocean slosh surge across the seawall
    if (this.currentCity?.isCoastal !== false) {
      this.tsunamiActive = true;
      this.tsunamiSurgeProgress = 0;
      this.tsunamiSurgeLevel = THREE.MathUtils.clamp(1.1 + intensity * 1.1, 1.0, 2.4);
    }

    this.debris.triggerSuddenStopBlast(windSpeedKmh, intensity);
  }

  public update(dt: number, simTimeSec: number, globalAsh: number): void {
    const stepDt = Math.min(Math.max(dt, 0), 0.05);
    this.currentAsh = THREE.MathUtils.clamp(globalAsh, 0, 1);

    // Decay flash, light, and shake
    this.flashBoost = Math.max(0, this.flashBoost - stepDt * 1.45);
    this.shakeIntensity = Math.max(0, this.shakeIntensity - stepDt * 0.22);
    this.flashLight.intensity = this.flashBoost * 160;

    // Update sky, ocean & lighting with ash-darkening
    this.skyMat.uniforms.uGlobalAsh.value = this.currentAsh;
    this.skyMat.uniforms.uFlashBoost.value = this.flashBoost;
    this.skyMat.uniforms.uTime.value = simTimeSec;

    this.oceanMat.uniforms.uTime.value = simTimeSec;
    this.oceanMat.uniforms.uGlobalAsh.value = this.currentAsh;
    this.oceanMat.uniforms.uFlashBoost.value = this.flashBoost;

    this.sunLight.intensity = 2.25 * (1 - this.currentAsh * 0.72);
    this.hemiLight.intensity = 0.88 * (1 - this.currentAsh * 0.55);

    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.density = 0.0022 + this.currentAsh * 0.0075;
    }

    // Fading incoming bolide ionization trail
    if (this.bolideTimer > 0) {
      this.bolideTimer = Math.max(0, this.bolideTimer - stepDt);
      const t = this.bolideTimer / this.bolideDuration;
      this.bolideStreakMat.opacity = t * t * 0.92;
      if (this.bolideTimer <= 0) {
        this.bolideGroup.visible = false;
      }
    }

    // Expanding shockwave wall ring
    if (this.shockwaveWallActive) {
      this.shockwaveWallRadius += this.shockwaveWallSpeed * stepDt;
      const progress = this.shockwaveWallRadius / 145;
      this.shockwaveWallMesh.scale.set(this.shockwaveWallRadius, 1 + progress * 0.6, this.shockwaveWallRadius);
      this.shockwaveWallMat.uniforms.uOpacity.value = Math.max(0, (1 - progress) * 0.88);
      if (this.shockwaveWallRadius >= 145) {
        this.shockwaveWallActive = false;
        this.shockwaveWallMesh.visible = false;
      }
    }

    // Towering fireball & mushroom plume
    if (this.fireballActive) {
      this.fireballAge += stepDt;
      const riseT = Math.min(1, this.fireballAge / 3.8);
      const s = 1.2 + (this.fireballScaleMax - 1.2) * (1 - Math.pow(1 - riseT, 2.5));
      this.fireballGroup.scale.setScalar(s);

      const coreFade = Math.max(0, 1 - this.fireballAge / 2.2);
      this.fireballCore.visible = coreFade > 0.01;
      this.fireballCoreMat.opacity = coreFade;

      this.fireballPlumeMat.emissiveIntensity = Math.max(0.08, 2.6 * Math.exp(-this.fireballAge * 0.28));
      const smokeFade = this.fireballAge > 9 ? Math.max(0, 1 - (this.fireballAge - 9) / 6) : 1;
      this.fireballPlumeMat.opacity = 0.92 * smokeFade;
      if (smokeFade <= 0.01) {
        this.fireballActive = false;
        this.fireballGroup.visible = false;
      }
    }

    // Coastal tsunami wave progression
    if (this.tsunamiActive) {
      this.tsunamiSurgeProgress = Math.min(1.1, this.tsunamiSurgeProgress + stepDt * 0.14);
      this.oceanMat.uniforms.uSurgeHeight.value = this.tsunamiSurgeLevel;
      this.oceanMat.uniforms.uSurgeProgress.value = this.tsunamiSurgeProgress;
    }

    // Moving traffic streaks (zero allocations)
    if (!this.trafficFrozen && stepDt > 0) {
      for (let i = 0; i < this.traffic.length; i++) {
        const v = this.traffic[i];
        v.posAlong += v.speed * v.dir * stepDt;
        if (v.posAlong > 41) v.posAlong = -55;
        else if (v.posAlong < -55) v.posAlong = 41;

        if (v.axis === 'z') {
          this._pos.set(v.laneOffset, 0.06, v.posAlong + v.dir * 0.25);
          this._quat.identity();
        } else {
          this._pos.set(v.posAlong + v.dir * 0.25, 0.06, v.laneOffset);
          this._quat.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, Math.PI * 0.5);
        }
        this._scale.set(1, 1, 1);
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.headlightMesh.setMatrixAt(i, this._mat4);

        if (v.axis === 'z') {
          this._pos.set(v.laneOffset, 0.06, v.posAlong - v.dir * 0.28);
        } else {
          this._pos.set(v.posAlong - v.dir * 0.28, 0.06, v.laneOffset);
        }
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.taillightMesh.setMatrixAt(i, this._mat4);
      }
      this.headlightMesh.instanceMatrix.needsUpdate = true;
      this.taillightMesh.instanceMatrix.needsUpdate = true;
    }

    // Step rigid-body skyscraper & debris physics
    this.debris.update(stepDt);
  }

  public getGroundZeroPosition(): THREE.Vector3 {
    return this.groundZero;
  }

  public getStreetPovPose(): CameraPose {
    this._streetPos.set(0, 0.18, -26);
    this._streetLookAt.set(1.6, 5.8, 16);
    return {
      position: this._streetPos,
      lookAt: this._streetLookAt,
    };
  }

  public getDronePose(timeSec: number): CameraPose {
    const hoverX = -34 + Math.sin(timeSec * 0.22) * 5.5;
    const hoverY = 40 + Math.sin(timeSec * 0.45) * 1.4;
    const hoverZ = -32 + Math.cos(timeSec * 0.18) * 4.5;
    this._dronePos.set(hoverX, hoverY, hoverZ);
    this._droneLookAt.set(2.5, 7.5, 12.0);
    return {
      position: this._dronePos,
      lookAt: this._droneLookAt,
    };
  }

  public getFlashBoost(): number {
    return this.flashBoost;
  }

  public getActiveShakeIntensity(): number {
    return this.shakeIntensity;
  }

  public reset(): void {
    this.bolideTimer = 0;
    this.bolideGroup.visible = false;
    this.shockwaveWallActive = false;
    this.shockwaveWallMesh.visible = false;
    this.fireballActive = false;
    this.fireballGroup.visible = false;
    this.tsunamiActive = false;
    this.tsunamiSurgeLevel = 0;
    this.tsunamiSurgeProgress = 0;
    this.oceanMat.uniforms.uSurgeHeight.value = 0;
    this.oceanMat.uniforms.uSurgeProgress.value = 0;
    this.flashBoost = 0;
    this.shakeIntensity = 0;
    this.flashLight.intensity = 0;
    this.trafficFrozen = false;
    this.streetBulbMat.emissiveIntensity = 2.2;
    this.debris.reset();
  }

  public dispose(): void {
    this.clearBuildings();
    this.debris.dispose();
    this.sharedBoxGeom.dispose();
    this.sharedCylGeom.dispose();
    this.sharedSpireGeom.dispose();
    this.streetlightMesh.dispose();
    this.streetBulbMesh.dispose();
    this.headlightMesh.dispose();
    this.taillightMesh.dispose();
    for (const res of this.disposableResources) {
      res.dispose();
    }
    this.disposableResources = [];
    this.scene.clear();
  }
}
