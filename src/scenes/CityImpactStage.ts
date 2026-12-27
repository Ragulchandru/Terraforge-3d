import * as THREE from 'three';
import { NOISE_GLSL } from '../shaders/noise.glsl';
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
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const CITY_SKY_FRAGMENT = /* glsl */ `
${NOISE_GLSL}

uniform vec3 uSunDir;
uniform float uGlobalAsh;
uniform float uFlashBoost;
uniform vec3 uFlashColor;
uniform float uTime;

varying vec3 vWorldDir;

void main() {
  vec3 dir = normalize(vWorldDir);
  float elev = clamp(dir.y, -0.2, 1.0);

  // Physical Rayleigh/Mie Golden-Hour coastal sky
  vec3 zenithDay = vec3(0.10, 0.24, 0.48);
  vec3 midSky = vec3(0.36, 0.54, 0.74);
  vec3 horizonDay = vec3(0.92, 0.72, 0.54);
  vec3 groundHaze = vec3(0.16, 0.17, 0.20);

  vec3 zenithAsh = vec3(0.06, 0.045, 0.045);
  vec3 horizonAsh = vec3(0.38, 0.18, 0.09);

  float hT = pow(1.0 - max(elev, 0.0), 2.5);
  vec3 skyCol = mix(zenithDay, midSky, smoothstep(0.0, 0.62, hT));
  skyCol = mix(skyCol, horizonDay, smoothstep(0.50, 1.0, hT));

  vec3 ashCol = mix(zenithAsh, horizonAsh, hT);
  skyCol = mix(skyCol, ashCol, clamp(uGlobalAsh, 0.0, 1.0));

  if (elev < 0.0) {
    skyCol = mix(skyCol, groundHaze, clamp(-elev * 5.0, 0.0, 1.0));
  }

  // Sun disc + golden Mie scattering glow
  float sunCos = max(dot(dir, normalize(uSunDir)), 0.0);
  float mie = pow(sunCos, 9.0) * 0.48 + pow(sunCos, 190.0) * 1.9;
  vec3 sunTint = mix(vec3(1.0, 0.85, 0.60), vec3(0.95, 0.35, 0.12), uGlobalAsh);
  skyCol += sunTint * mie * (1.0 - uGlobalAsh * 0.75);

  // Subtle high-altitude cirrus cloud wisps
  if (elev > 0.03) {
    vec2 skyUV = dir.xz / (elev + 0.16);
    float cl = fbm(vec3(skyUV * 0.85 + vec2(uTime * 0.008, 0.0), 1.4), 4);
    float wisp = smoothstep(0.08, 0.56, cl) * smoothstep(0.03, 0.25, elev) * 0.32;
    vec3 clCol = mix(vec3(1.0, 0.88, 0.74), vec3(0.32, 0.22, 0.18), uGlobalAsh);
    skyCol = mix(skyCol, clCol, wisp);
  }

  // Impact flash illumination
  skyCol += uFlashColor * uFlashBoost * (0.4 + 0.6 * hT);

  gl_FragColor = vec4(skyCol, 1.0);
}
`;

// High-detail Gerstner Wave Ocean Shader with Drawdown & Shore Foam
const GERSTNER_OCEAN_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uDrawdown;
uniform float uInundation;
uniform float uWaveFrontX;
uniform float uWaveActive;

varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vFoam;

vec3 gerstnerWave(vec2 pos, vec2 dir, float steepness, float wavelength, float time, inout vec3 tangent, inout vec3 binormal) {
  float k = 6.2831853 / wavelength;
  float c = sqrt(9.8 / k);
  vec2 d = normalize(dir);
  float f = k * (dot(d, pos) - c * time);
  float a = steepness / k;

  tangent += vec3(
    -d.x * d.x * (steepness * sin(f)),
    d.x * (steepness * cos(f)),
    -d.x * d.y * (steepness * sin(f))
  );
  binormal += vec3(
    -d.x * d.y * (steepness * sin(f)),
    d.y * (steepness * cos(f)),
    -d.y * d.y * (steepness * sin(f))
  );

  return vec3(
    d.x * (a * cos(f)),
    a * sin(f),
    d.y * (a * cos(f))
  );
}

void main() {
  vec3 pos = position;
  vec4 wp0 = modelMatrix * vec4(pos, 1.0);
  vec2 xz = wp0.xz;

  vec3 tangent = vec3(1.0, 0.0, 0.0);
  vec3 binormal = vec3(0.0, 0.0, 1.0);
  vec3 disp = vec3(0.0);

  disp += gerstnerWave(xz, vec2(-0.92, -0.38), 0.16, 11.5, uTime * 1.15, tangent, binormal);
  disp += gerstnerWave(xz, vec2(-0.76, 0.65), 0.12, 7.2, uTime * 1.35, tangent, binormal);
  disp += gerstnerWave(xz, vec2(-0.98, 0.15), 0.09, 4.1, uTime * 1.6, tangent, binormal);

  // Coastal drawdown before tsunami arrives + post-crest flood surge behind wall
  float behindWall = uWaveActive > 0.5 ? smoothstep(uWaveFrontX + 12.0, uWaveFrontX - 4.0, xz.x) : 0.0;
  float seaLevelOffset = -uDrawdown + behindWall * uInundation;

  pos += disp;
  pos.y += seaLevelOffset;

  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(cross(binormal, tangent));
  vFoam = smoothstep(0.46, 0.82, disp.y) + behindWall * 0.55;

  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const GERSTNER_OCEAN_FRAGMENT = /* glsl */ `
uniform float uTime;
uniform vec3 uSunDir;
uniform float uGlobalAsh;
uniform float uFlashBoost;
uniform vec3 uFlashColor;

varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vFoam;

void main() {
  vec3 V = normalize(cameraPosition - vWorldPos);
  // High-frequency micro capillary normal
  float nx = cos(vWorldPos.x * 1.4 + uTime * 2.4) * 0.05 + cos(vWorldPos.z * 2.2 - uTime * 3.1) * 0.03;
  float nz = sin(vWorldPos.z * 1.3 + uTime * 2.1) * 0.05 + sin(vWorldPos.x * 2.1 + uTime * 2.7) * 0.03;
  vec3 N = normalize(vNormal + vec3(-nx, 0.0, -nz));

  float fresnel = 0.03 + 0.97 * pow(1.0 - max(dot(V, N), 0.0), 4.2);
  vec3 deepWater = mix(vec3(0.015, 0.11, 0.18), vec3(0.03, 0.04, 0.05), uGlobalAsh * 0.8);
  vec3 shallowTeal = mix(vec3(0.04, 0.28, 0.34), vec3(0.08, 0.12, 0.13), uGlobalAsh * 0.7);
  float shoreDist = clamp((vWorldPos.x - 38.0) / 35.0, 0.0, 1.0);
  vec3 waterBase = mix(shallowTeal, deepWater, shoreDist);

  vec3 skyReflect = mix(vec3(0.68, 0.62, 0.56), vec3(0.24, 0.14, 0.10), uGlobalAsh);
  vec3 col = mix(waterBase, skyReflect, fresnel * 0.78);

  // Golden sun specular sparkle path across swells
  vec3 H = normalize(normalize(uSunDir) + V);
  float spec = pow(max(dot(N, H), 0.0), 140.0);
  col += vec3(1.0, 0.86, 0.64) * spec * (1.8 - uGlobalAsh * 1.1);

  // Shoreline surf & crest foam
  float coastSurf = smoothstep(41.0, 42.5, vWorldPos.x) * (1.0 - smoothstep(43.2, 47.0, vWorldPos.x));
  float foamMask = clamp(coastSurf * (0.45 + 0.35 * sin(vWorldPos.z * 0.5 - uTime * 2.5)) + vFoam * 0.65, 0.0, 1.0);
  col = mix(col, vec3(0.88, 0.94, 0.98), foamMask * (1.0 - uGlobalAsh * 0.45));

  col += uFlashColor * uFlashBoost * 0.38;
  gl_FragColor = vec4(col, 0.96);
}
`;

// Towering 3D Curling Mega-Tsunami Wave Wall Shader
const TSUNAMI_WALL_VERTEX = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform float uWaveHeight;
uniform float uCurlFactor;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying float vCrest;

void main() {
  // Plane spans Z in [-120, 120], Y in [0, 1] (normalized height 0..1)
  vUv = uv;
  float hNorm = uv.y;
  float zPos = position.z;

  // Taper slightly at far ends and add turbulent wave crest variation along Z
  float crestVar = 1.0 + snoise(vec3(zPos * 0.045, uTime * 0.35, 2.1)) * 0.16;
  float h = hNorm * uWaveHeight * crestVar;

  // Curling overhanging wave profile: bottom slopes forward (-X), top curls aggressively forward (-X)
  float forwardCurve = -pow(hNorm, 1.65) * uWaveHeight * (0.55 + 0.35 * uCurlFactor);
  float lipCurl = hNorm > 0.78 ? -pow((hNorm - 0.78) / 0.22, 2.0) * uWaveHeight * 0.32 : 0.0;
  float curlDrop = hNorm > 0.86 ? -pow((hNorm - 0.86) / 0.14, 2.0) * uWaveHeight * 0.16 : 0.0;
  float turb = snoise(vec3(zPos * 0.18, hNorm * 4.5 - uTime * 2.2, uTime * 0.7)) * 0.45;

  vec3 pos = vec3(forwardCurve + lipCurl + turb, h + curlDrop, zPos);

  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  vCrest = smoothstep(0.58, 0.96, hNorm);
  // Approximate outward facing normal toward -X (the city) + up
  vNormal = normalize(vec3(-0.75, 0.45 + (1.0 - hNorm) * 0.35, turb * 0.2));

  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const TSUNAMI_WALL_FRAGMENT = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform float uOpacity;
uniform vec3 uSunDir;
uniform float uGlobalAsh;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying float vCrest;

void main() {
  if (uOpacity <= 0.01) discard;

  vec3 N = normalize(vNormal);
  vec3 L = normalize(uSunDir);
  float diff = max(dot(N, L), 0.15);

  float foamNoise = fbm(vec3(vWorldPos.z * 0.25, vWorldPos.y * 0.35 - uTime * 1.8, uTime * 0.4), 3) * 0.5 + 0.5;
  vec3 deepWall = mix(vec3(0.03, 0.24, 0.32), vec3(0.06, 0.10, 0.12), uGlobalAsh * 0.7);
  vec3 translucentTeal = vec3(0.08, 0.46, 0.52);
  vec3 whiteFoam = vec3(0.92, 0.96, 1.0);

  vec3 col = mix(deepWall, translucentTeal, smoothstep(0.25, 0.75, vUv.y) * 0.7);
  float foamMask = clamp(vCrest * 0.95 + smoothstep(0.48, 0.85, foamNoise) * (0.35 + vCrest * 0.65), 0.0, 1.0);
  col = mix(col, whiteFoam, foamMask);
  col *= (0.45 + 0.75 * diff);

  gl_FragColor = vec4(col, clamp(uOpacity * (0.86 + foamMask * 0.14), 0.0, 0.98));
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
  gl_FragColor = vec4(uColor * (1.15 - vUv.y * 0.5), alpha);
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

  private sunDir = new THREE.Vector3(0.76, 0.38, 0.52).normalize(); // Golden-hour sun
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private flashLight: THREE.PointLight;
  private envMapRT: THREE.WebGLRenderTarget | null = null;

  // Sky & ocean
  private skyMesh: THREE.Mesh;
  private skyMat: THREE.ShaderMaterial;
  private groundSlab: THREE.Mesh;
  private roadMesh: THREE.Mesh;
  private oceanMesh: THREE.Mesh;
  private oceanMat: THREE.ShaderMaterial;
  private seawallGroup = new THREE.Group();

  // 3D Tsunami Wall, Splash Crown & Spray Mist
  private tsunamiWallMesh: THREE.Mesh;
  private tsunamiWallMat: THREE.ShaderMaterial;
  private splashCrownMesh: THREE.Mesh;
  private splashCrownMat: THREE.MeshBasicMaterial;
  private sprayPoints: THREE.Points;
  private sprayMat: THREE.PointsMaterial;
  private sprayPos: Float32Array;
  private sprayVel: Float32Array;
  private sprayLife: Float32Array;
  private readonly SPRAY_COUNT = 900;

  // Dynamic city structures & trees
  private buildingsGroup = new THREE.Group();
  private treesGroup = new THREE.Group();
  private buildingMaterials: THREE.Material[] = [];
  private buildingGeometries: THREE.BufferGeometry[] = [];
  private sharedBoxGeom = new THREE.BoxGeometry(1, 1, 1);
  private sharedCylGeom = new THREE.CylinderGeometry(0.5, 0.5, 1, 16);
  private sharedSpireGeom = new THREE.CylinderGeometry(0.025, 0.12, 1, 8);

  // Streetlights & traffic
  private streetlightMesh!: THREE.InstancedMesh;
  private streetBulbMesh!: THREE.InstancedMesh;
  private streetBulbMat!: THREE.MeshStandardMaterial;
  private headlightMesh!: THREE.InstancedMesh;
  private taillightMesh!: THREE.InstancedMesh;
  private traffic: TrafficVehicle[] = [];
  private trafficFrozen = false;

  // In-city impact VFX
  private groundZero = new THREE.Vector3(4, 0, 14);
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

  // Tsunami state machine
  private tsunamiActive = false;
  private tsunamiElapsed = 0;
  private tsunamiPeakHeight = 18;
  private tsunamiWaveFrontX = 110;
  private tsunamiStrength = 1.0;

  private flashBoost = 0;
  private shakeIntensity = 0;
  private currentAsh = 0;
  private currentCity: CityTarget | null = null;

  // Procedural PBR facade & road textures
  private roadTexture: THREE.CanvasTexture;
  private glassColorTex: THREE.CanvasTexture;
  private glassEmissiveTex: THREE.CanvasTexture;
  private stoneColorTex: THREE.CanvasTexture;
  private stoneEmissiveTex: THREE.CanvasTexture;
  private disposableResources: Array<{ dispose: () => void }> = [];

  // Reusable scratch math objects
  private readonly _mat4 = new THREE.Matrix4();
  private readonly _pos = new THREE.Vector3();
  private readonly _quat = new THREE.Quaternion();
  private readonly _scale = new THREE.Vector3();
  private readonly _streetPos = new THREE.Vector3(0, 0.18, -26);
  private readonly _streetLookAt = new THREE.Vector3(2.2, 5.6, 16);
  private readonly _dronePos = new THREE.Vector3(-34, 40, -32);
  private readonly _droneLookAt = new THREE.Vector3(6, 7, 12);
  private readonly _flashColor = new THREE.Color('#ff8a3d');

  constructor() {
    this.cityGroup.name = 'CityImpactGroup';
    this.scene.add(this.cityGroup);
    this.scene.fog = new THREE.FogExp2('#c29f82', 0.0028);

    // Golden-hour Lighting + Shadows
    this.hemiLight = new THREE.HemisphereLight('#ffdcb8', '#334155', 0.78);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#ffdfba', 2.45);
    this.sunLight.position.copy(this.sunDir).multiplyScalar(130);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 20;
    this.sunLight.shadow.camera.far = 260;
    this.sunLight.shadow.camera.left = -75;
    this.sunLight.shadow.camera.right = 75;
    this.sunLight.shadow.camera.top = 75;
    this.sunLight.shadow.camera.bottom = -75;
    this.sunLight.shadow.bias = -0.0005;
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

    // Outer ground slab
    const outerGroundGeom = new THREE.PlaneGeometry(520, 520);
    const outerGroundMat = new THREE.MeshStandardMaterial({
      color: '#252930',
      roughness: 0.95,
      metalness: 0.04,
    });
    this.groundSlab = new THREE.Mesh(outerGroundGeom, outerGroundMat);
    this.groundSlab.rotation.x = -Math.PI / 2;
    this.groundSlab.position.y = -0.04;
    this.groundSlab.receiveShadow = true;
    this.cityGroup.add(this.groundSlab);
    this.disposableResources.push(outerGroundGeom, outerGroundMat);

    // Dark weathered asphalt road grid with crisp white lane markings
    this.roadTexture = this.createRoadGridTexture();
    const roadGeom = new THREE.PlaneGeometry(110, 112);
    const roadMat = new THREE.MeshStandardMaterial({
      map: this.roadTexture,
      roughness: 0.88,
      metalness: 0.06,
    });
    this.roadMesh = new THREE.Mesh(roadGeom, roadMat);
    this.roadMesh.rotation.x = -Math.PI / 2;
    this.roadMesh.position.set(-12, 0.0, -9);
    this.roadMesh.receiveShadow = true;
    this.cityGroup.add(this.roadMesh);
    this.disposableResources.push(this.roadTexture, roadGeom, roadMat);

    // Coastal seawall
    this.buildSeawall();
    this.cityGroup.add(this.seawallGroup);

    // High-detail 3D Gerstner Wave Ocean bordering the coastline (+X/+Z)
    const oceanGeom = new THREE.PlaneGeometry(260, 280, 112, 112);
    oceanGeom.rotateX(-Math.PI / 2);
    this.oceanMat = new THREE.ShaderMaterial({
      vertexShader: GERSTNER_OCEAN_VERTEX,
      fragmentShader: GERSTNER_OCEAN_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uSunDir: { value: this.sunDir },
        uGlobalAsh: { value: 0 },
        uFlashBoost: { value: 0 },
        uFlashColor: { value: this._flashColor },
        uDrawdown: { value: 0 },
        uInundation: { value: 0 },
        uWaveFrontX: { value: 110 },
        uWaveActive: { value: 0 },
      },
      transparent: true,
    });
    this.oceanMesh = new THREE.Mesh(oceanGeom, this.oceanMat);
    this.oceanMesh.position.set(162, -0.32, 0);
    this.cityGroup.add(this.oceanMesh);
    this.disposableResources.push(oceanGeom, this.oceanMat);

    // Towering 3D Curling Mega-Tsunami Wall
    const wallTsunamiGeom = new THREE.PlaneGeometry(1, 1, 16, 96);
    // Re-orient so plane height is along +Y (0..1) and span is along Z [-130, 130]
    wallTsunamiGeom.rotateY(Math.PI / 2);
    wallTsunamiGeom.scale(1, 1, 240);
    wallTsunamiGeom.translate(0, 0.5, 0);
    this.tsunamiWallMat = new THREE.ShaderMaterial({
      vertexShader: TSUNAMI_WALL_VERTEX,
      fragmentShader: TSUNAMI_WALL_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uWaveHeight: { value: 18.0 },
        uCurlFactor: { value: 0.7 },
        uOpacity: { value: 0.0 },
        uSunDir: { value: this.sunDir },
        uGlobalAsh: { value: 0 },
      },
      transparent: true,
      side: THREE.DoubleSide,
    });
    this.tsunamiWallMesh = new THREE.Mesh(wallTsunamiGeom, this.tsunamiWallMat);
    this.tsunamiWallMesh.position.set(110, -0.35, 0);
    this.tsunamiWallMesh.visible = false;
    this.tsunamiWallMesh.frustumCulled = false;
    this.cityGroup.add(this.tsunamiWallMesh);
    this.disposableResources.push(wallTsunamiGeom, this.tsunamiWallMat);

    // Horizon ocean splash crown & vertical steam plume
    const crownGeom = new THREE.CylinderGeometry(8.0, 2.5, 38, 28, 1, true);
    crownGeom.translate(0, 19, 0);
    this.splashCrownMat = new THREE.MeshBasicMaterial({
      color: '#f0f9ff',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.splashCrownMesh = new THREE.Mesh(crownGeom, this.splashCrownMat);
    this.splashCrownMesh.position.set(94, -0.3, 10);
    this.splashCrownMesh.visible = false;
    this.cityGroup.add(this.splashCrownMesh);
    this.disposableResources.push(crownGeom, this.splashCrownMat);

    // Tsunami GPU sea-spray & mist particles
    this.sprayPos = new Float32Array(this.SPRAY_COUNT * 3);
    this.sprayVel = new Float32Array(this.SPRAY_COUNT * 3);
    this.sprayLife = new Float32Array(this.SPRAY_COUNT);
    const sprayGeom = new THREE.BufferGeometry();
    sprayGeom.setAttribute('position', new THREE.BufferAttribute(this.sprayPos, 3));
    this.sprayMat = new THREE.PointsMaterial({
      color: '#e0f2fe',
      size: 0.75,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    this.sprayPoints = new THREE.Points(sprayGeom, this.sprayMat);
    this.sprayPoints.frustumCulled = false;
    this.sprayPoints.visible = false;
    this.cityGroup.add(this.sprayPoints);
    this.disposableResources.push(sprayGeom, this.sprayMat);

    // Refined architectural PBR textures (NO bright cyan checkerboards!)
    const glassPair = this.createArchitecturalFacadeTextures('glass');
    this.glassColorTex = glassPair.colorTex;
    this.glassEmissiveTex = glassPair.emissiveTex;
    const stonePair = this.createArchitecturalFacadeTextures('stone');
    this.stoneColorTex = stonePair.colorTex;
    this.stoneEmissiveTex = stonePair.emissiveTex;
    this.disposableResources.push(
      this.glassColorTex,
      this.glassEmissiveTex,
      this.stoneColorTex,
      this.stoneEmissiveTex
    );

    // Buildings, trees & physics debris
    this.cityGroup.add(this.buildingsGroup);
    this.cityGroup.add(this.treesGroup);
    this.buildUrbanTrees();
    this.debris = new CityPhysicsDebris(this.cityGroup);

    // Streetlights & subtle vehicle traffic
    this.buildStreetlightsAndTraffic();

    // In-city bolide entry streak, shockwave wall & fireball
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
      color: '#27272a',
      emissive: '#ea580c',
      emissiveIntensity: 2.0,
      roughness: 0.92,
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

    this.applyCityTarget(null);
  }

  /**
   * Generates a procedural golden-hour PMREM environment cubemap from the sky dome
   * so glass curtain-wall skyscrapers reflect real sky gradients & warm sun highlights.
   */
  public initEnvironmentReflections(renderer: THREE.WebGLRenderer): void {
    if (this.envMapRT) return;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(
      new THREE.SphereGeometry(50, 24, 16),
      this.skyMat
    );
    envScene.add(envSky);

    this.envMapRT = pmrem.fromScene(envScene, 0.02);
    this.scene.environment = this.envMapRT.texture;
    envSky.geometry.dispose();
    pmrem.dispose();
  }

  private createRoadGridTexture(): THREE.CanvasTexture {
    const size = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Refined urban concrete sidewalk base
      ctx.fillStyle = '#3a414b';
      ctx.fillRect(0, 0, size, size);

      // Subtle sidewalk slab joints
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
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

      const worldToPxX = (wx: number) => ((wx - (-12 - 55)) / 110) * size;
      const worldToPxZ = (wz: number) => ((wz - (-9 - 56)) / 112) * size;
      const roadsX = [-45, -30, -15, 0, 15, 30];
      const roadsZ = [-45, -30, -15, 0, 15, 30];

      // Dark weathered asphalt with crisp white dashed lanes (NO glowing yellow streaks!)
      for (const rx of roadsX) {
        const w = rx === 0 ? 32 : 20;
        const cx = worldToPxX(rx);
        ctx.fillStyle = '#16191f';
        ctx.fillRect(cx - w / 2, 0, w, size);

        // Raised concrete curbs
        ctx.fillStyle = '#525b66';
        ctx.fillRect(cx - w / 2 - 2, 0, 2, size);
        ctx.fillRect(cx + w / 2, 0, 2, size);

        // Crisp white center median & lane dividers
        ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
        for (let y = 0; y < size; y += 18) {
          ctx.fillRect(cx - 0.5, y, 1, 9);
          if (rx === 0) {
            ctx.fillRect(cx - 7, y, 1, 8);
            ctx.fillRect(cx + 6, y, 1, 8);
          }
        }
      }

      for (const rz of roadsZ) {
        const h = rz === 0 ? 32 : 20;
        const cz = worldToPxZ(rz);
        ctx.fillStyle = '#16191f';
        ctx.fillRect(0, cz - h / 2, size, h);

        ctx.fillStyle = '#525b66';
        ctx.fillRect(0, cz - h / 2 - 2, size, 2);
        ctx.fillRect(0, cz + h / 2, size, 2);

        ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
        for (let x = 0; x < size; x += 18) {
          ctx.fillRect(x, cz - 0.5, 9, 1);
          if (rz === 0) {
            ctx.fillRect(x, cz - 7, 8, 1);
            ctx.fillRect(x, cz + 6, 8, 1);
          }
        }
      }

      // Crisp white pedestrian crosswalks
      ctx.fillStyle = 'rgba(241, 245, 249, 0.72)';
      for (const rx of roadsX) {
        const cx = worldToPxX(rx);
        const rw = rx === 0 ? 30 : 18;
        for (const rz of roadsZ) {
          const cz = worldToPxZ(rz);
          const rh = rz === 0 ? 30 : 18;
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

  /**
   * Generates high-res architectural facade color + sparse warm emissive maps.
   * Eliminates blocky cyan checkerboards completely!
   */
  private createArchitecturalFacadeTextures(kind: 'glass' | 'stone'): {
    colorTex: THREE.CanvasTexture;
    emissiveTex: THREE.CanvasTexture;
  } {
    const w = 512;
    const h = 512;
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = w;
    colorCanvas.height = h;
    const cCtx = colorCanvas.getContext('2d');

    const emCanvas = document.createElement('canvas');
    emCanvas.width = w;
    emCanvas.height = h;
    const eCtx = emCanvas.getContext('2d');

    if (cCtx && eCtx) {
      eCtx.fillStyle = '#000000';
      eCtx.fillRect(0, 0, w, h);

      if (kind === 'glass') {
        // Tempered dark slate curtain-wall glass with refined metallic mullions
        cCtx.fillStyle = '#182433';
        cCtx.fillRect(0, 0, w, h);

        const cols = 16;
        const rows = 32;
        const cw = w / cols;
        const ch = h / rows;

        for (let r = 0; r < rows; r++) {
          // Floor slab spandrel band
          cCtx.fillStyle = '#182230';
          cCtx.fillRect(0, r * ch, w, 5);

          for (let c = 0; c < cols; c++) {
            const x = c * cw;
            const y = r * ch;
            const h = Math.abs(Math.sin(r * 127.1 + c * 311.7) * 43758.5453) % 1;
            // Sleek reflective dark curtain-wall glass panes
            cCtx.fillStyle = h > 0.65 ? '#26384d' : h > 0.3 ? '#1c2c3f' : '#14202e';
            cCtx.fillRect(x + 2, y + 5, cw - 3, ch - 6);

            // Fine aluminum mullion
            cCtx.fillStyle = '#334155';
            cCtx.fillRect(x, y, 2, ch);

            // Very sparse (~5%) soft warm interior office lights
            const officeHash = Math.abs(Math.sin(r * 269.5 + c * 183.3) * 43758.5453) % 1;
            if (officeHash > 0.95) {
              eCtx.fillStyle = '#fde68a';
              eCtx.fillRect(x + 3, y + 6, cw - 5, ch - 8);
            }
          }
        }
      } else {
        // Limestone / architectural concrete facade with dark glass ribbon windows
        cCtx.fillStyle = '#948b7f';
        cCtx.fillRect(0, 0, w, h);

        const cols = 10;
        const rows = 24;
        const cw = w / cols;
        const ch = h / rows;

        for (let r = 0; r < rows; r++) {
          cCtx.fillStyle = '#787066';
          cCtx.fillRect(0, r * ch, w, 5);

          for (let c = 0; c < cols; c++) {
            const x = c * cw;
            const y = r * ch;
            cCtx.fillStyle = '#1d242d';
            cCtx.fillRect(x + 5, y + 6, cw - 10, ch - 9);

            const officeHash = Math.abs(Math.sin(r * 311.7 + c * 157.3) * 43758.5453) % 1;
            if (officeHash > 0.94) {
              eCtx.fillStyle = '#fcd34d';
              eCtx.fillRect(x + 6, y + 7, cw - 12, ch - 11);
            }
          }
        }
      }
    }

    const colorTex = new THREE.CanvasTexture(colorCanvas);
    colorTex.wrapS = THREE.RepeatWrapping;
    colorTex.wrapT = THREE.RepeatWrapping;
    colorTex.anisotropy = 8;
    colorTex.colorSpace = THREE.SRGBColorSpace;

    const emissiveTex = new THREE.CanvasTexture(emCanvas);
    emissiveTex.wrapS = THREE.RepeatWrapping;
    emissiveTex.wrapT = THREE.RepeatWrapping;
    emissiveTex.colorSpace = THREE.SRGBColorSpace;

    return { colorTex, emissiveTex };
  }

  private buildSeawall(): void {
    const wallMat = new THREE.MeshStandardMaterial({
      color: '#525b66',
      roughness: 0.9,
      metalness: 0.08,
    });
    const eastWallGeom = new THREE.BoxGeometry(1.8, 1.4, 120);
    const eastWall = new THREE.Mesh(eastWallGeom, wallMat);
    eastWall.position.set(42.2, -0.25, -8);
    eastWall.receiveShadow = true;

    const promenadeGeom = new THREE.BoxGeometry(3.2, 0.3, 120);
    const promenade = new THREE.Mesh(promenadeGeom, wallMat);
    promenade.position.set(40.5, 0.08, -8);
    promenade.receiveShadow = true;

    const pierGeom = new THREE.BoxGeometry(9, 0.35, 2.8);
    const pier1 = new THREE.Mesh(pierGeom, wallMat);
    pier1.position.set(46.8, -0.08, 14);
    const pier2 = new THREE.Mesh(pierGeom, wallMat);
    pier2.position.set(46.8, -0.08, -12);

    this.seawallGroup.add(eastWall, promenade, pier1, pier2);
    this.disposableResources.push(wallMat, eastWallGeom, promenadeGeom, pierGeom);
  }

  private buildUrbanTrees(): void {
    const treePositions: Array<[number, number]> = [];
    for (let z = -48; z <= 36; z += 5.5) {
      if (Math.abs(z % 15) < 2.6) continue;
      treePositions.push([-2.3, z], [2.3, z], [39.2, z]);
    }

    const trunkGeom = new THREE.CylinderGeometry(0.04, 0.06, 0.38, 6);
    trunkGeom.translate(0, 0.19, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#4a3728', roughness: 0.95 });
    const trunkMesh = new THREE.InstancedMesh(trunkGeom, trunkMat, treePositions.length);

    const canopyGeom = new THREE.DodecahedronGeometry(0.28, 1);
    canopyGeom.translate(0, 0.52, 0);
    const canopyMat = new THREE.MeshStandardMaterial({ color: '#2d5a34', roughness: 0.88 });
    const canopyMesh = new THREE.InstancedMesh(canopyGeom, canopyMat, treePositions.length);

    for (let i = 0; i < treePositions.length; i++) {
      const [tx, tz] = treePositions[i];
      const s = 0.85 + ((i * 29) % 10) * 0.04;
      this._pos.set(tx, 0, tz);
      this._quat.identity();
      this._scale.setScalar(s);
      this._mat4.compose(this._pos, this._quat, this._scale);
      trunkMesh.setMatrixAt(i, this._mat4);
      canopyMesh.setMatrixAt(i, this._mat4);
    }
    trunkMesh.instanceMatrix.needsUpdate = true;
    canopyMesh.instanceMatrix.needsUpdate = true;
    this.treesGroup.add(trunkMesh, canopyMesh);
    this.disposableResources.push(trunkGeom, trunkMat, canopyGeom, canopyMat);
  }

  private buildStreetlightsAndTraffic(): void {
    const poleCoords: Array<[number, number]> = [];
    for (let z = -52; z <= 40; z += 7) {
      if (Math.abs(z) < 2.2) continue;
      poleCoords.push([-1.95, z], [1.95, z]);
    }
    for (let x = -52; x <= 38; x += 7) {
      if (Math.abs(x) < 2.2) continue;
      poleCoords.push([x, -1.95], [x, 1.95]);
    }

    const poleGeom = new THREE.CylinderGeometry(0.025, 0.04, 0.85, 6);
    poleGeom.translate(0, 0.425, 0);
    const poleMat = new THREE.MeshStandardMaterial({ color: '#3f4752', metalness: 0.75, roughness: 0.35 });
    this.streetlightMesh = new THREE.InstancedMesh(poleGeom, poleMat, poleCoords.length);

    const bulbGeom = new THREE.SphereGeometry(0.06, 6, 6);
    this.streetBulbMat = new THREE.MeshStandardMaterial({
      color: '#fffbeb',
      emissive: '#fbbf24',
      emissiveIntensity: 1.4,
    });
    this.streetBulbMesh = new THREE.InstancedMesh(bulbGeom, this.streetBulbMat, poleCoords.length);

    for (let i = 0; i < poleCoords.length; i++) {
      const [px, pz] = poleCoords[i];
      this._pos.set(px, 0, pz);
      this._quat.identity();
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      this.streetlightMesh.setMatrixAt(i, this._mat4);

      this._pos.set(px, 0.87, pz);
      this._mat4.compose(this._pos, this._quat, this._scale);
      this.streetBulbMesh.setMatrixAt(i, this._mat4);
    }
    this.streetlightMesh.instanceMatrix.needsUpdate = true;
    this.streetBulbMesh.instanceMatrix.needsUpdate = true;
    this.cityGroup.add(this.streetlightMesh, this.streetBulbMesh);
    this.disposableResources.push(poleGeom, poleMat, bulbGeom, this.streetBulbMat);

    // Subtle tiny headlights & taillights (no thick yellow road glow)
    const roads = [-45, -30, -15, 0, 15, 30];
    const numCars = 120;
    this.traffic = [];
    for (let i = 0; i < numCars; i++) {
      const axis: 'x' | 'z' = i % 2 === 0 ? 'z' : 'x';
      const road = roads[i % roads.length];
      const dir: 1 | -1 = i % 4 < 2 ? 1 : -1;
      const laneOffset = road + dir * (road === 0 ? 0.68 : 0.42);
      this.traffic.push({
        axis,
        laneOffset,
        posAlong: -55 + Math.random() * 96,
        speed: 1.5 + Math.random() * 1.5,
        dir,
      });
    }

    const streakBox = new THREE.BoxGeometry(0.11, 0.04, 0.24);
    const headMat = new THREE.MeshBasicMaterial({ color: '#f8fafc' });
    const tailMat = new THREE.MeshBasicMaterial({ color: '#dc2626' });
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
    const popFactor = THREE.MathUtils.clamp((city?.populationM ?? 14) / 14, 0.75, 1.35);

    this.oceanMesh.visible = isCoastal;
    this.seawallGroup.visible = isCoastal;

    const seed = hashString(city?.id ?? 'terraforge-metropolis');
    const rng = createSeededRng(seed);

    const glassTints = [0xcbd5e1, 0x94a3b8, 0xa5b4fc, 0x64748b];
    const stoneTints = [0xd6cfc7, 0xbdb5ab, 0xa69f96, 0x9ca3af];

    const records: BuildingRecord[] = [];
    let buildingId = 1;

    const blockCentersX = [-52.5, -37.5, -22.5, -7.5, 7.5, 22.5, 35.5];
    const blockCentersZ = [-52.5, -37.5, -22.5, -7.5, 7.5, 22.5, 37.5];

    for (const bx of blockCentersX) {
      for (const bz of blockCentersZ) {
        if (Math.abs(bx - 4) < 8 && Math.abs(bz - 14) < 6) {
          continue;
        }

        const subSlots = style === 'dense' ? 4 : 3;
        for (let s = 0; s < subSlots; s++) {
          const offsetX = (rng() - 0.5) * 7.6;
          const offsetZ = (rng() - 0.5) * 7.6;
          const wx = bx + offsetX;
          const wz = bz + offsetZ;

          if (Math.abs(wx) < 2.95 || Math.abs(wz) < 2.95) continue;
          if (Math.abs(wx % 15) < 2.3 || Math.abs(wz % 15) < 2.3) continue;
          if (wx > 38.0 || wz > 43.0) continue;

          const distFromCore = Math.hypot(wx - 4, wz - 8);
          const coreBoost = THREE.MathUtils.clamp(1.35 - distFromCore / 46, 0.38, 1.35);

          const isGlass = style === 'historic' ? rng() > 0.65 : rng() > 0.30;
          const width = 2.0 + rng() * 2.5;
          const depth = 2.0 + rng() * 2.5;
          const rawHeight = (6.0 + Math.pow(rng(), 1.28) * 23.0) * coreBoost * popFactor;
          const height = THREE.MathUtils.clamp(rawHeight, 5.0, 34.0);

          const bGroup = new THREE.Group();
          bGroup.position.set(wx, 0, wz);

          const tint = isGlass
            ? glassTints[Math.floor(rng() * glassTints.length)]
            : stoneTints[Math.floor(rng() * stoneTints.length)];

          const mat = new THREE.MeshStandardMaterial({
            color: tint,
            map: isGlass ? this.glassColorTex : this.stoneColorTex,
            emissive: '#fef3c7',
            emissiveMap: isGlass ? this.glassEmissiveTex : this.stoneEmissiveTex,
            emissiveIntensity: 0.18 + rng() * 0.12,
            roughness: isGlass ? 0.08 : 0.78,
            metalness: isGlass ? 0.90 : 0.12,
            envMapIntensity: isGlass ? 2.1 : 0.65,
          });
          this.buildingMaterials.push(mat);

          // Architectural podium + tower silhouette
          const podiumH = Math.min(2.2, height * 0.16);
          const podium = new THREE.Mesh(this.sharedBoxGeom, mat);
          podium.scale.set(width * 1.06, podiumH, depth * 1.06);
          podium.position.y = podiumH * 0.5;
          podium.castShadow = true;
          podium.receiveShadow = true;
          bGroup.add(podium);

          const isSetback = height > 14 && rng() > 0.38;
          if (isSetback) {
            const tier1H = height * 0.56;
            const tier2H = height * 0.28;
            const tier3H = height * 0.16;

            const m1 = new THREE.Mesh(this.sharedBoxGeom, mat);
            m1.scale.set(width, tier1H, depth);
            m1.position.y = tier1H * 0.5;
            m1.castShadow = true;
            m1.receiveShadow = true;

            const m2 = new THREE.Mesh(this.sharedBoxGeom, mat);
            m2.scale.set(width * 0.76, tier2H, depth * 0.76);
            m2.position.y = tier1H + tier2H * 0.5;
            m2.castShadow = true;
            m2.receiveShadow = true;

            const m3 = new THREE.Mesh(this.sharedBoxGeom, mat);
            m3.scale.set(width * 0.52, tier3H, depth * 0.52);
            m3.position.y = tier1H + tier2H + tier3H * 0.5;
            m3.castShadow = true;

            bGroup.add(m1, m2, m3);
          } else if (rng() > 0.84 && height > 14) {
            const cyl = new THREE.Mesh(this.sharedCylGeom, mat);
            cyl.scale.set(width * 0.88, height, depth * 0.88);
            cyl.position.y = height * 0.5;
            cyl.castShadow = true;
            cyl.receiveShadow = true;
            bGroup.add(cyl);
          } else {
            const tower = new THREE.Mesh(this.sharedBoxGeom, mat);
            tower.scale.set(width, height, depth);
            tower.position.y = height * 0.5;
            tower.castShadow = true;
            tower.receiveShadow = true;
            bGroup.add(tower);
          }

          // Rooftop spire / HVAC / helipad
          const rooftopGroup = new THREE.Group();
          rooftopGroup.position.y = height;
          if (height > 18 && rng() > 0.35) {
            const spire = new THREE.Mesh(this.sharedSpireGeom, mat);
            const spireH = 2.5 + rng() * 3.8;
            spire.scale.set(1, spireH, 1);
            spire.position.y = spireH * 0.5;
            rooftopGroup.add(spire);
          } else {
            const hvac = new THREE.Mesh(this.sharedBoxGeom, mat);
            hvac.scale.set(width * 0.32, 0.42, depth * 0.32);
            hvac.position.y = 0.21;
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
    impactorClass: ImpactorClass,
    isOceanImpact = false
  ): void {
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
      this._flashColor.set('#fb923c');
      this.shockwaveWallMat.uniforms.uColor.value.set('#fdba74');
      this.fireballCoreMat.color.set('#fff7ed');
      this.fireballPlumeMat.emissive.set('#ea580c');
    } else {
      this._flashColor.set('#fb923c');
      this.shockwaveWallMat.uniforms.uColor.value.set('#fdba74');
      this.fireballCoreMat.color.set('#fff7ed');
      this.fireballPlumeMat.emissive.set('#ea580c');
    }

    this.flashBoost = Math.min(1.35, 0.72 + shockwaveStrength * 0.24);
    this.shakeIntensity = Math.min(0.42, 0.14 + shockwaveStrength * 0.11);
    this.flashLight.color.copy(this._flashColor);
    this.flashLight.intensity = 140 * this.flashBoost;

    this.bolideGroup.visible = true;
    this.bolideTimer = this.bolideDuration;
    this.bolideStreakMat.color.copy(this._flashColor);
    this.bolideStreakMat.opacity = 0.92;

    this.shockwaveWallActive = true;
    this.shockwaveWallRadius = 1.5;
    this.shockwaveWallSpeed = 32 + Math.min(48, Math.log10(Math.max(0.1, energyMegatons) + 1) * 10);
    this.shockwaveWallMesh.visible = true;
    this.shockwaveWallMesh.scale.set(1.5, 1, 1.5);
    this.shockwaveWallMat.uniforms.uOpacity.value = 0.85;

    this.fireballActive = true;
    this.fireballAge = 0;
    this.fireballScaleMax = THREE.MathUtils.clamp(9 + Math.log10(Math.max(1, energyMegatons)) * 2.8, 9, 22);
    this.fireballGroup.visible = true;
    this.fireballGroup.scale.setScalar(1.2);
    this.fireballPlumeMat.opacity = 0.92;
    this.fireballPlumeMat.emissiveIntensity = 2.4;

    // Trigger 3D Ocean Mega-Tsunami sequence for coastal cities or ocean hits
    if (this.currentCity?.isCoastal !== false || isOceanImpact) {
      this.startTsunamiSequence(
        THREE.MathUtils.clamp(12 + Math.log10(Math.max(1, energyMegatons)) * 2.2, 12, 26),
        THREE.MathUtils.clamp(0.85 + shockwaveStrength * 0.45, 0.9, 2.0)
      );
    }

    this.trafficFrozen = true;
    this.streetBulbMat.emissiveIntensity = 0.15;
    this.debris.triggerImpactBlast(this.groundZero, shockwaveStrength, energyMegatons);
  }

  public triggerSuddenStopBlast(windSpeedKmh: number, intensity: number): void {
    this._flashColor.set('#cbd5e1');
    this.flashBoost = Math.max(this.flashBoost, 0.32);
    this.shakeIntensity = Math.min(0.4, 0.15 + intensity * 0.18);
    this.trafficFrozen = true;
    this.streetBulbMat.emissiveIntensity = 0.1;

    if (this.currentCity?.isCoastal !== false) {
      this.startTsunamiSequence(22, THREE.MathUtils.clamp(1.2 + intensity * 0.8, 1.2, 2.2));
    }

    this.debris.triggerSuddenStopBlast(windSpeedKmh, intensity);
  }

  private startTsunamiSequence(peakHeight: number, strength: number): void {
    this.tsunamiActive = true;
    this.tsunamiElapsed = 0;
    this.tsunamiPeakHeight = peakHeight;
    this.tsunamiWaveFrontX = 108;
    this.tsunamiStrength = strength;

    this.splashCrownMesh.visible = true;
    this.splashCrownMesh.scale.set(0.4, 0.2, 0.4);
    this.splashCrownMat.opacity = 0.92;

    this.tsunamiWallMesh.visible = true;
    this.tsunamiWallMesh.position.x = 108;
    this.tsunamiWallMat.uniforms.uWaveHeight.value = peakHeight;
    this.tsunamiWallMat.uniforms.uOpacity.value = 0;

    this.sprayPoints.visible = true;
    this.sprayLife.fill(0);
  }

  private spawnTsunamiSpray(count: number, frontX: number, wallHeight: number): void {
    let spawned = 0;
    for (let i = 0; i < this.SPRAY_COUNT && spawned < count; i++) {
      if (this.sprayLife[i] <= 0) {
        const i3 = i * 3;
        this.sprayPos[i3] = frontX - Math.random() * 4.5;
        this.sprayPos[i3 + 1] = wallHeight * (0.45 + Math.random() * 0.55);
        this.sprayPos[i3 + 2] = (Math.random() - 0.5) * 140;

        this.sprayVel[i3] = -14 - Math.random() * 14;
        this.sprayVel[i3 + 1] = 2.5 + Math.random() * 6.5;
        this.sprayVel[i3 + 2] = (Math.random() - 0.5) * 5;
        this.sprayLife[i] = 0.9 + Math.random() * 1.1;
        spawned++;
      }
    }
  }

  public update(dt: number, simTimeSec: number, globalAsh: number): void {
    const stepDt = Math.min(Math.max(dt, 0), 0.05);
    this.currentAsh = THREE.MathUtils.clamp(globalAsh, 0, 1);

    this.flashBoost = Math.max(0, this.flashBoost - stepDt * 1.45);
    this.shakeIntensity = Math.max(0, this.shakeIntensity - stepDt * 0.22);
    this.flashLight.intensity = this.flashBoost * 160;

    this.skyMat.uniforms.uGlobalAsh.value = this.currentAsh;
    this.skyMat.uniforms.uFlashBoost.value = this.flashBoost;
    this.skyMat.uniforms.uTime.value = simTimeSec;

    this.oceanMat.uniforms.uTime.value = simTimeSec;
    this.oceanMat.uniforms.uGlobalAsh.value = this.currentAsh;
    this.oceanMat.uniforms.uFlashBoost.value = this.flashBoost;

    this.sunLight.intensity = 2.45 * (1 - this.currentAsh * 0.72);
    this.hemiLight.intensity = 0.78 * (1 - this.currentAsh * 0.55);

    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.density = 0.0028 + this.currentAsh * 0.0068;
    }

    if (this.bolideTimer > 0) {
      this.bolideTimer = Math.max(0, this.bolideTimer - stepDt);
      const t = this.bolideTimer / this.bolideDuration;
      this.bolideStreakMat.opacity = t * t * 0.92;
      if (this.bolideTimer <= 0) this.bolideGroup.visible = false;
    }

    if (this.shockwaveWallActive) {
      this.shockwaveWallRadius += this.shockwaveWallSpeed * stepDt;
      const progress = this.shockwaveWallRadius / 145;
      this.shockwaveWallMesh.scale.set(this.shockwaveWallRadius, 1 + progress * 0.6, this.shockwaveWallRadius);
      this.shockwaveWallMat.uniforms.uOpacity.value = Math.max(0, (1 - progress) * 0.85);
      if (this.shockwaveWallRadius >= 145) {
        this.shockwaveWallActive = false;
        this.shockwaveWallMesh.visible = false;
      }
    }

    if (this.fireballActive) {
      this.fireballAge += stepDt;
      const riseT = Math.min(1, this.fireballAge / 3.8);
      const s = 1.2 + (this.fireballScaleMax - 1.2) * (1 - Math.pow(1 - riseT, 2.5));
      this.fireballGroup.scale.setScalar(s);

      const coreFade = Math.max(0, 1 - this.fireballAge / 2.2);
      this.fireballCore.visible = coreFade > 0.01;
      this.fireballCoreMat.opacity = coreFade;

      this.fireballPlumeMat.emissiveIntensity = Math.max(0.08, 2.4 * Math.exp(-this.fireballAge * 0.28));
      const smokeFade = this.fireballAge > 9 ? Math.max(0, 1 - (this.fireballAge - 9) / 6) : 1;
      this.fireballPlumeMat.opacity = 0.92 * smokeFade;
      if (smokeFade <= 0.01) {
        this.fireballActive = false;
        this.fireballGroup.visible = false;
      }
    }

    // 3D Ocean Tsunami Sequence: 1) Splash Crown -> 2) Drawdown -> 3) Curling Wall crashing into city
    if (this.tsunamiActive && stepDt > 0) {
      this.tsunamiElapsed += stepDt;

      // Phase 1: Horizon water splash crown & vertical steam plume (0..3.5s)
      if (this.tsunamiElapsed < 3.6) {
        const p = this.tsunamiElapsed / 3.6;
        const crownS = 0.4 + Math.pow(p, 0.5) * 2.2;
        this.splashCrownMesh.scale.set(crownS, 0.25 + Math.sin(p * Math.PI) * 1.35, crownS);
        this.splashCrownMat.opacity = (1 - p) * 0.92;
      } else {
        this.splashCrownMesh.visible = false;
      }

      // Phase 2: Coastal drawdown before wall hits waterfront (0.6..3.0s)
      const drawdown =
        this.tsunamiElapsed < 2.6
          ? Math.sin(Math.min(1, this.tsunamiElapsed / 2.6) * Math.PI * 0.5) * 1.45
          : Math.max(0, 1.45 * (1 - (this.tsunamiElapsed - 2.6) / 1.5));
      this.oceanMat.uniforms.uDrawdown.value = drawdown;

      // Phase 3: Curling Mega-Tsunami Wall racing from x=108 -> x=-45
      if (this.tsunamiElapsed >= 1.2) {
        const travelDt = stepDt;
        const waveSpeed = 24.0;
        this.tsunamiWaveFrontX = Math.max(-52, this.tsunamiWaveFrontX - waveSpeed * travelDt);
        this.tsunamiWallMesh.position.x = this.tsunamiWaveFrontX;

        const appear = Math.min(1, (this.tsunamiElapsed - 1.2) / 0.8);
        const fadeOut = this.tsunamiWaveFrontX < -30 ? Math.max(0, (this.tsunamiWaveFrontX + 52) / 22) : 1;
        const wallOp = appear * fadeOut;

        this.tsunamiWallMat.uniforms.uTime.value = simTimeSec;
        this.tsunamiWallMat.uniforms.uGlobalAsh.value = this.currentAsh;
        this.tsunamiWallMat.uniforms.uOpacity.value = wallOp;
        this.tsunamiWallMat.uniforms.uCurlFactor.value = Math.min(1, (108 - this.tsunamiWaveFrontX) / 80);

        this.oceanMat.uniforms.uWaveActive.value = 1.0;
        this.oceanMat.uniforms.uWaveFrontX.value = this.tsunamiWaveFrontX;
        this.oceanMat.uniforms.uInundation.value = Math.min(3.2, this.tsunamiPeakHeight * 0.16) * wallOp;

        // Spawn sea spray along wave crest & knock buildings down as wall sweeps inland
        if (wallOp > 0.1) {
          this.spawnTsunamiSpray(18, this.tsunamiWaveFrontX, this.tsunamiPeakHeight);
          if (this.tsunamiWaveFrontX <= 42) {
            this.debris.triggerTsunamiWash(this.tsunamiWaveFrontX, this.tsunamiStrength);
          }
        }
      }

      // Step spray mist particles
      for (let i = 0; i < this.SPRAY_COUNT; i++) {
        if (this.sprayLife[i] > 0) {
          this.sprayLife[i] -= stepDt;
          const i3 = i * 3;
          this.sprayVel[i3 + 1] -= 5.5 * stepDt;
          this.sprayPos[i3] += this.sprayVel[i3] * stepDt;
          this.sprayPos[i3 + 1] += this.sprayVel[i3 + 1] * stepDt;
          this.sprayPos[i3 + 2] += this.sprayVel[i3 + 2] * stepDt;
          if (this.sprayPos[i3 + 1] < 0) {
            this.sprayLife[i] = 0;
            this.sprayPos[i3 + 1] = -999;
          }
        } else {
          this.sprayPos[i * 3 + 1] = -999;
        }
      }
      this.sprayPoints.geometry.attributes.position.needsUpdate = true;
    }

    // Traffic animation
    if (!this.trafficFrozen && stepDt > 0) {
      for (let i = 0; i < this.traffic.length; i++) {
        const v = this.traffic[i];
        v.posAlong += v.speed * v.dir * stepDt;
        if (v.posAlong > 41) v.posAlong = -55;
        else if (v.posAlong < -55) v.posAlong = 41;

        if (v.axis === 'z') {
          this._pos.set(v.laneOffset, 0.05, v.posAlong + v.dir * 0.22);
          this._quat.identity();
        } else {
          this._pos.set(v.posAlong + v.dir * 0.22, 0.05, v.laneOffset);
          this._quat.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, Math.PI * 0.5);
        }
        this._scale.set(1, 1, 1);
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.headlightMesh.setMatrixAt(i, this._mat4);

        if (v.axis === 'z') {
          this._pos.set(v.laneOffset, 0.05, v.posAlong - v.dir * 0.24);
        } else {
          this._pos.set(v.posAlong - v.dir * 0.24, 0.05, v.laneOffset);
        }
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.taillightMesh.setMatrixAt(i, this._mat4);
      }
      this.headlightMesh.instanceMatrix.needsUpdate = true;
      this.taillightMesh.instanceMatrix.needsUpdate = true;
    }

    this.debris.update(stepDt);
  }

  public getGroundZeroPosition(): THREE.Vector3 {
    return this.groundZero;
  }

  public getStreetPovPose(): CameraPose {
    this._streetPos.set(0, 0.18, -26);
    this._streetLookAt.set(2.2, 5.6, 16);
    return { position: this._streetPos, lookAt: this._streetLookAt };
  }

  public getDronePose(timeSec: number): CameraPose {
    const hoverX = -34 + Math.sin(timeSec * 0.22) * 5.5;
    const hoverY = 40 + Math.sin(timeSec * 0.45) * 1.4;
    const hoverZ = -32 + Math.cos(timeSec * 0.18) * 4.5;
    this._dronePos.set(hoverX, hoverY, hoverZ);
    this._droneLookAt.set(6.0, 7.0, 12.0);
    return { position: this._dronePos, lookAt: this._droneLookAt };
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
    this.tsunamiElapsed = 0;
    this.tsunamiWaveFrontX = 108;
    this.tsunamiWallMesh.visible = false;
    this.splashCrownMesh.visible = false;
    this.sprayPoints.visible = false;
    this.oceanMat.uniforms.uDrawdown.value = 0;
    this.oceanMat.uniforms.uInundation.value = 0;
    this.oceanMat.uniforms.uWaveActive.value = 0;
    this.flashBoost = 0;
    this.shakeIntensity = 0;
    this.flashLight.intensity = 0;
    this.trafficFrozen = false;
    this.streetBulbMat.emissiveIntensity = 1.4;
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
    if (this.envMapRT) {
      this.envMapRT.dispose();
      this.envMapRT = null;
    }
    for (const res of this.disposableResources) {
      res.dispose();
    }
    this.disposableResources = [];
    this.scene.clear();
  }
}
