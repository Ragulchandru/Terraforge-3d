import * as THREE from 'three';
import { NOISE_GLSL } from '../shaders/noise.glsl';
import { ImpactorClass } from '../types/v2Contracts';
import type { CameraPose } from './CityImpactStage';

export type NonEarthPlanetId = 'mars' | 'moon' | 'lava';

const SURFACE_SKY_VERT = /* glsl */ `
varying vec3 vWorldDir;
void main() {
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SURFACE_SKY_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform float uMode; // 0=mars, 1=moon, 2=lava
uniform vec3 uSunDir;
uniform float uGlobalAsh;
uniform float uFlashBoost;
uniform vec3 uFlashColor;
uniform float uTime;

varying vec3 vWorldDir;

void main() {
  vec3 dir = normalize(vWorldDir);
  float elev = clamp(dir.y, -0.2, 1.0);
  float hT = pow(1.0 - max(elev, 0.0), 2.2);
  float sunCos = max(dot(dir, normalize(uSunDir)), 0.0);

  vec3 col = vec3(0.0);

  if (uMode < 0.5) {
    // MARS: dusty salmon-butterscotch sky with Mie dust halo
    vec3 zenith = vec3(0.28, 0.16, 0.13);
    vec3 horizon = vec3(0.76, 0.44, 0.28);
    col = mix(zenith, horizon, hT);
    col = mix(col, vec3(0.22, 0.11, 0.08), uGlobalAsh * 0.65);
    float mie = pow(sunCos, 8.0) * 0.42 + pow(sunCos, 160.0) * 1.4;
    col += vec3(1.0, 0.86, 0.72) * mie * (1.0 - uGlobalAsh * 0.6);
  } else if (uMode < 1.5) {
    // MOON: vacuum pitch-black star-filled sky (zero atmosphere)
    col = vec3(0.004, 0.005, 0.010);
    if (elev > -0.02) {
      vec3 cell = floor(dir * 190.0);
      float h = fract(sin(dot(cell, vec3(127.1, 311.7, 74.7))) * 43758.5453);
      if (h > 0.992) {
        float starB = pow((h - 0.992) / 0.008, 2.0) * (1.2 + 0.3 * sin(uTime * 2.5 + h * 100.0));
        col += vec3(0.85, 0.92, 1.0) * starB;
      }
      // Subtle sun corona in vacuum
      col += vec3(1.0, 0.97, 0.90) * pow(sunCos, 320.0) * 2.2;
    }
  } else {
    // LAVA: smoky volcanic sulfur-ash sky with ember underglow
    vec3 zenith = vec3(0.06, 0.03, 0.025);
    vec3 horizon = vec3(0.36, 0.12, 0.05);
    float smoke = fbm(dir * 4.2 + vec3(uTime * 0.015, 0.0, 0.0), 3) * 0.5 + 0.5;
    col = mix(zenith, horizon, hT * (0.7 + 0.5 * smoke));
    col += vec3(0.95, 0.32, 0.06) * pow(hT, 3.0) * smoke * 0.45;
  }

  col += uFlashColor * uFlashBoost * (uMode > 0.5 && uMode < 1.5 ? 0.18 : 0.45);
  gl_FragColor = vec4(col, 1.0);
}
`;

const TERRAIN_VERT = /* glsl */ `
${NOISE_GLSL}

uniform float uMode; // 0=mars, 1=moon, 2=lava
uniform float uCraterDepth;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElev;
varying float vCraterRim;

float evalTerrainHeight(vec2 xz, out float craterMask) {
  craterMask = 0.0;
  float r = length(xz);

  if (uMode < 0.5) {
    // Mars: terraced canyon + ridged hills + ancient craters
    float hills = fbm(vec3(xz * 0.022, 1.7), 4) * 9.5;
    float canyon = -exp(-pow((xz.x - sin(xz.y * 0.035) * 14.0) / 9.5, 2.0)) * 6.5;
    float detail = ridgedFbm(vec3(xz * 0.075, 3.2), 3) * 2.8;
    float bowl = -max(0.0, 1.0 - pow(r / 16.0, 2.0)) * uCraterDepth;
    float rim = exp(-pow((r - 16.5) / 3.2, 2.0)) * (uCraterDepth * 0.35 + 1.2);
    craterMask = clamp(rim * 0.4 + max(0.0, -bowl * 0.1), 0.0, 1.0);
    return hills + canyon + detail + bowl + rim;
  } else if (uMode < 1.5) {
    // Moon: rolling regolith + crisp impact bowls
    float base = fbm(vec3(xz * 0.026, 7.1), 4) * 6.2;
    float c1 = -max(0.0, 1.0 - pow(length(xz - vec2(18.0, 24.0)) / 14.0, 2.0)) * 3.8
               + exp(-pow((length(xz - vec2(18.0, 24.0)) - 14.5) / 2.2, 2.0)) * 1.4;
    float c2 = -max(0.0, 1.0 - pow(length(xz - vec2(-28.0, 12.0)) / 11.0, 2.0)) * 2.9
               + exp(-pow((length(xz - vec2(-28.0, 12.0)) - 11.3) / 1.8, 2.0)) * 1.0;
    float bowl = -max(0.0, 1.0 - pow(r / 18.0, 2.0)) * uCraterDepth;
    float rim = exp(-pow((r - 18.5) / 3.4, 2.0)) * (uCraterDepth * 0.35 + 1.4);
    craterMask = clamp(rim * 0.4, 0.0, 1.0);
    return base + c1 + c2 + bowl + rim;
  } else {
    // Lava: fractured basalt ridges + glowing magma river channels
    float plates = ridgedFbm(vec3(xz * 0.035, 2.4), 4) * 8.5;
    float river = exp(-pow((xz.x - sin(xz.y * 0.05) * 16.0) / 5.5, 2.0));
    float bowl = -max(0.0, 1.0 - pow(r / 15.0, 2.0)) * uCraterDepth;
    craterMask = river;
    return plates * (1.0 - river * 0.85) - river * 2.4 + bowl;
  }
}

void main() {
  vec3 pos = position;
  vec4 wp0 = modelMatrix * vec4(pos, 1.0);
  float cMask = 0.0;
  float h = evalTerrainHeight(wp0.xz, cMask);

  float eps = 0.9;
  float dummy = 0.0;
  float hx = evalTerrainHeight(wp0.xz + vec2(eps, 0.0), dummy);
  float hz = evalTerrainHeight(wp0.xz + vec2(0.0, eps), dummy);

  vec3 n = normalize(vec3(-(hx - h) / eps, 1.0, -(hz - h) / eps));
  pos.y += h;

  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  vNormal = n;
  vElev = h;
  vCraterRim = cMask;

  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const TERRAIN_FRAG = /* glsl */ `
${NOISE_GLSL}

uniform float uMode;
uniform vec3 uSunDir;
uniform float uGlobalAsh;
uniform float uFlashBoost;
uniform vec3 uFlashColor;
uniform float uTime;

varying vec3 vWorldPos;
varying vec3 vNormal;
varying float vElev;
varying float vCraterRim;

void main() {
  vec3 N = normalize(vNormal);
  vec3 L = normalize(uSunDir);
  float diff = max(dot(N, L), 0.0);

  float micro = fbm(vec3(vWorldPos.xz * 0.28, 4.1), 3) * 0.5 + 0.5;
  vec3 albedo = vec3(0.5);
  vec3 emissive = vec3(0.0);

  if (uMode < 0.5) {
    // Mars iron-oxide dust & basalt outcrops
    vec3 dust = vec3(0.66, 0.29, 0.16);
    vec3 darkRock = vec3(0.32, 0.15, 0.11);
    vec3 highland = vec3(0.76, 0.42, 0.24);
    albedo = mix(darkRock, dust, smoothstep(-4.0, 5.0, vElev));
    albedo = mix(albedo, highland, micro * 0.45);
    vec3 ambient = albedo * vec3(0.28, 0.16, 0.12);
    vec3 col = ambient + albedo * diff * 1.45;
    col = mix(col, vec3(0.18, 0.10, 0.08), uGlobalAsh * 0.45);
    col += uFlashColor * uFlashBoost * 0.45;
    gl_FragColor = vec4(col, 1.0);
  } else if (uMode < 1.5) {
    // Moon crisp high-contrast regolith (near-zero ambient in vacuum!)
    vec3 mare = vec3(0.22, 0.23, 0.25);
    vec3 regolith = vec3(0.48, 0.48, 0.47);
    albedo = mix(mare, regolith, smoothstep(-3.0, 5.0, vElev) * 0.75 + micro * 0.25);
    // Sharp hard-edged lunar sunlight
    vec3 ambient = albedo * 0.035;
    vec3 col = ambient + albedo * diff * 1.65;
    col += uFlashColor * uFlashBoost * 0.35;
    gl_FragColor = vec4(col, 1.0);
  } else {
    // Lava planet dark basalt + glowing molten rivers
    vec3 basalt = mix(vec3(0.07, 0.06, 0.065), vec3(0.16, 0.12, 0.10), micro);
    float fissure = ridgedFbm(vec3(vWorldPos.xz * 0.14 + vec2(uTime * 0.08, 0.0), 1.9), 3);
    float lavaChannel = clamp(vCraterRim * 1.15 + smoothstep(0.68, 0.92, fissure) * 0.75, 0.0, 1.0);
    float tempK = mix(1100.0, 2750.0, lavaChannel) * (0.85 + 0.15 * sin(uTime * 2.5 + vWorldPos.z * 0.2));
    emissive = min(blackbodyColor(tempK) * lavaChannel * 0.75, vec3(2.2));
    vec3 col = basalt * (0.14 + diff * 0.85) + emissive;
    col += uFlashColor * uFlashBoost * 0.45;
    gl_FragColor = vec4(col, 1.0);
  }
}
`;

export class PlanetarySurfaceStage {
  public readonly scene = new THREE.Scene();
  public readonly group = new THREE.Group();

  private planetId: NonEarthPlanetId = 'mars';
  private sunDir = new THREE.Vector3(0.75, 0.46, 0.46).normalize();
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private flashLight: THREE.PointLight;

  private skyMesh: THREE.Mesh;
  private skyMat: THREE.ShaderMaterial;
  private terrainMesh: THREE.Mesh;
  private terrainMat: THREE.ShaderMaterial;
  private bouldersMesh: THREE.InstancedMesh;
  private boulderMat: THREE.MeshStandardMaterial;

  // Blue Earth visible in the Moon sky!
  private lunarEarthGroup = new THREE.Group();
  private lunarEarthMesh: THREE.Mesh;
  private lunarEarthMat: THREE.MeshStandardMaterial;

  // Atmospheric dust / volcanic ember particles
  private dustPoints: THREE.Points;
  private dustMat: THREE.PointsMaterial;
  private dustPos: Float32Array;
  private dustVel: Float32Array;
  private readonly DUST_COUNT = 750;

  // Impact VFX inside planetary surface stage
  private groundZero = new THREE.Vector3(0, 0, 16);
  private bolideStreakMesh: THREE.Mesh;
  private bolideStreakMat: THREE.MeshBasicMaterial;
  private bolideTimer = 0;

  private shockwaveMesh: THREE.Mesh;
  private shockwaveMat: THREE.MeshBasicMaterial;
  private shockwaveActive = false;
  private shockwaveRadius = 1;

  private fireballGroup = new THREE.Group();
  private fireballMat: THREE.MeshStandardMaterial;
  private fireballActive = false;
  private fireballAge = 0;

  private craterDepthTarget = 0;
  private craterDepthCurrent = 0;
  private flashBoost = 0;
  private shakeIntensity = 0;
  private readonly _flashColor = new THREE.Color('#ff8a3d');
  private disposableResources: Array<{ dispose: () => void }> = [];

  private readonly _streetPos = new THREE.Vector3(0, 4.2, -26);
  private readonly _streetLookAt = new THREE.Vector3(2, 6.2, 18);
  private readonly _dronePos = new THREE.Vector3(-34, 40, -32);
  private readonly _droneLookAt = new THREE.Vector3(2, 4, 14);

  constructor(earthDayTexture?: THREE.Texture) {
    this.scene.add(this.group);
    this.scene.fog = new THREE.FogExp2('#8a4b32', 0.003);

    this.hemiLight = new THREE.HemisphereLight('#f4b491', '#451a12', 0.75);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#fff0d8', 2.4);
    this.sunLight.position.copy(this.sunDir).multiplyScalar(140);
    this.scene.add(this.sunLight);

    this.flashLight = new THREE.PointLight('#ff944d', 0, 280, 1.4);
    this.flashLight.position.set(0, 10, 16);
    this.group.add(this.flashLight);

    // Sky dome
    const skyGeom = new THREE.SphereGeometry(420, 32, 24);
    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SURFACE_SKY_VERT,
      fragmentShader: SURFACE_SKY_FRAG,
      uniforms: {
        uMode: { value: 0 },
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

    // Procedural displaced planetary terrain
    const terrainGeom = new THREE.PlaneGeometry(280, 280, 128, 128);
    terrainGeom.rotateX(-Math.PI / 2);
    this.terrainMat = new THREE.ShaderMaterial({
      vertexShader: TERRAIN_VERT,
      fragmentShader: TERRAIN_FRAG,
      uniforms: {
        uMode: { value: 0 },
        uCraterDepth: { value: 0 },
        uTime: { value: 0 },
        uSunDir: { value: this.sunDir },
        uGlobalAsh: { value: 0 },
        uFlashBoost: { value: 0 },
        uFlashColor: { value: this._flashColor },
      },
    });
    this.terrainMesh = new THREE.Mesh(terrainGeom, this.terrainMat);
    this.group.add(this.terrainMesh);
    this.disposableResources.push(terrainGeom, this.terrainMat);

    // Scattered planetary boulders / craterside rocks
    const rockGeom = new THREE.DodecahedronGeometry(1.0, 0);
    this.boulderMat = new THREE.MeshStandardMaterial({
      color: '#7c3420',
      roughness: 0.94,
      metalness: 0.06,
    });
    const boulderCount = 260;
    this.bouldersMesh = new THREE.InstancedMesh(rockGeom, this.boulderMat, boulderCount);
    const mat4 = new THREE.Matrix4();
    const pos = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const euler = new THREE.Euler();
    const scl = new THREE.Vector3();
    for (let i = 0; i < boulderCount; i++) {
      const ang = (i * 2.39996) % (Math.PI * 2);
      const dist = 10 + ((i * 73) % 110);
      const bx = Math.cos(ang) * dist;
      const bz = Math.sin(ang) * dist;
      const s = 0.25 + ((i * 37) % 100) * 0.015;
      pos.set(bx, 0.2, bz);
      euler.set((i * 1.1) % 3, (i * 2.1) % 6, (i * 0.7) % 3);
      quat.setFromEuler(euler);
      scl.set(s * 1.3, s * 0.75, s);
      mat4.compose(pos, quat, scl);
      this.bouldersMesh.setMatrixAt(i, mat4);
    }
    this.bouldersMesh.instanceMatrix.needsUpdate = true;
    this.group.add(this.bouldersMesh);
    this.disposableResources.push(rockGeom, this.boulderMat);

    // Glowing Blue Earth hanging in the Lunar sky
    const earthGeom = new THREE.SphereGeometry(22, 36, 24);
    this.lunarEarthMat = new THREE.MeshStandardMaterial({
      map: earthDayTexture ?? null,
      emissiveMap: earthDayTexture ?? null,
      color: earthDayTexture ? '#ffffff' : '#38bdf8',
      emissive: earthDayTexture ? '#93c5fd' : '#1d4ed8',
      emissiveIntensity: 0.95,
      roughness: 0.65,
    });
    this.lunarEarthMesh = new THREE.Mesh(earthGeom, this.lunarEarthMat);
    this.lunarEarthGroup.position.set(55, 115, 220);
    this.lunarEarthGroup.add(this.lunarEarthMesh);
    this.lunarEarthGroup.visible = false;
    this.scene.add(this.lunarEarthGroup);
    this.disposableResources.push(earthGeom, this.lunarEarthMat);

    // Drifting Mars dust / Lava embers
    this.dustPos = new Float32Array(this.DUST_COUNT * 3);
    this.dustVel = new Float32Array(this.DUST_COUNT * 3);
    for (let i = 0; i < this.DUST_COUNT; i++) {
      this.dustPos[i * 3] = (Math.random() - 0.5) * 140;
      this.dustPos[i * 3 + 1] = Math.random() * 28;
      this.dustPos[i * 3 + 2] = (Math.random() - 0.5) * 140;
      this.dustVel[i * 3] = 3.5 + Math.random() * 4.5;
      this.dustVel[i * 3 + 1] = (Math.random() - 0.3) * 1.2;
      this.dustVel[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
    }
    const dustGeom = new THREE.BufferGeometry();
    dustGeom.setAttribute('position', new THREE.BufferAttribute(this.dustPos, 3));
    this.dustMat = new THREE.PointsMaterial({
      color: '#e07a5f',
      size: 0.28,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    this.dustPoints = new THREE.Points(dustGeom, this.dustMat);
    this.group.add(this.dustPoints);
    this.disposableResources.push(dustGeom, this.dustMat);

    // Bolide entry streak
    const streakGeom = new THREE.CylinderGeometry(0.18, 1.3, 100, 16, 1, true);
    streakGeom.translate(0, 50, 0);
    this.bolideStreakMat = new THREE.MeshBasicMaterial({
      color: '#ffedd5',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.bolideStreakMesh = new THREE.Mesh(streakGeom, this.bolideStreakMat);
    this.bolideStreakMesh.position.copy(this.groundZero);
    this.bolideStreakMesh.rotation.set(0.32, 0, 0.26);
    this.bolideStreakMesh.visible = false;
    this.group.add(this.bolideStreakMesh);
    this.disposableResources.push(streakGeom, this.bolideStreakMat);

    // Expanding shockwave ring
    const ringGeom = new THREE.RingGeometry(0.82, 1.0, 48);
    ringGeom.rotateX(-Math.PI / 2);
    this.shockwaveMat = new THREE.MeshBasicMaterial({
      color: '#fdba74',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.shockwaveMesh = new THREE.Mesh(ringGeom, this.shockwaveMat);
    this.shockwaveMesh.position.set(this.groundZero.x, 1.4, this.groundZero.z);
    this.shockwaveMesh.visible = false;
    this.group.add(this.shockwaveMesh);
    this.disposableResources.push(ringGeom, this.shockwaveMat);

    // Impact ejecta / fireball dome
    const fireGeom = new THREE.SphereGeometry(1, 24, 18);
    this.fireballMat = new THREE.MeshStandardMaterial({
      color: '#27272a',
      emissive: '#ea580c',
      emissiveIntensity: 2.2,
      roughness: 0.9,
      transparent: true,
      opacity: 0.9,
    });
    const fireMesh = new THREE.Mesh(fireGeom, this.fireballMat);
    this.fireballGroup.add(fireMesh);
    this.fireballGroup.position.copy(this.groundZero);
    this.fireballGroup.visible = false;
    this.group.add(this.fireballGroup);
    this.disposableResources.push(fireGeom, this.fireballMat);

    this.setPlanetType('mars');
  }

  public setPlanetType(planetId: NonEarthPlanetId, earthDayTexture?: THREE.Texture): void {
    this.planetId = planetId;
    const modeVal = planetId === 'mars' ? 0 : planetId === 'moon' ? 1 : 2;
    this.skyMat.uniforms.uMode.value = modeVal;
    this.terrainMat.uniforms.uMode.value = modeVal;

    if (earthDayTexture && this.lunarEarthMat.map !== earthDayTexture) {
      this.lunarEarthMat.map = earthDayTexture;
      this.lunarEarthMat.emissiveMap = earthDayTexture;
      this.lunarEarthMat.color.set('#ffffff');
      this.lunarEarthMat.emissive.set('#93c5fd');
      this.lunarEarthMat.needsUpdate = true;
    }

    if (planetId === 'mars') {
      this.boulderMat.color.set('#6e2c1b');
      this.hemiLight.color.set('#f4b491');
      this.hemiLight.groundColor.set('#451a12');
      this.hemiLight.intensity = 0.72;
      this.sunLight.intensity = 2.1;
      this.lunarEarthGroup.visible = false;
      this.dustPoints.visible = true;
      this.dustMat.color.set('#e07a5f');
      this.dustMat.size = 0.26;
      this.scene.fog = new THREE.FogExp2('#9c5236', 0.0034);
    } else if (planetId === 'moon') {
      this.boulderMat.color.set('#5c5e63');
      this.hemiLight.color.set('#94a3b8');
      this.hemiLight.groundColor.set('#0f172a');
      this.hemiLight.intensity = 0.14;
      this.sunLight.intensity = 2.85;
      this.lunarEarthGroup.visible = true;
      this.dustPoints.visible = false;
      this.scene.fog = null;
    } else {
      this.boulderMat.color.set('#1f1816');
      this.hemiLight.color.set('#fb923c');
      this.hemiLight.groundColor.set('#1c0d08');
      this.hemiLight.intensity = 0.55;
      this.sunLight.intensity = 1.6;
      this.lunarEarthGroup.visible = false;
      this.dustPoints.visible = true;
      this.dustMat.color.set('#fb923c');
      this.dustMat.size = 0.34;
      this.scene.fog = new THREE.FogExp2('#2b1109', 0.0042);
    }
  }

  public triggerImpact(
    shockwaveStrength: number,
    energyMegatons: number,
    impactorClass: ImpactorClass
  ): void {
    if (impactorClass === 'relativistic_needle') {
      this._flashColor.set('#60a5fa');
      this.shockwaveMat.color.set('#60a5fa');
      this.fireballMat.emissive.set('#3b82f6');
    } else if (impactorClass === 'comet') {
      this._flashColor.set('#67e8f9');
      this.shockwaveMat.color.set('#a5f3fc');
      this.fireballMat.emissive.set('#06b6d4');
    } else {
      this._flashColor.set('#fb923c');
      this.shockwaveMat.color.set('#fdba74');
      this.fireballMat.emissive.set('#ea580c');
    }

    this.craterDepthTarget = THREE.MathUtils.clamp(
      3.0 + Math.log10(Math.max(1, energyMegatons)) * 1.4,
      3.5,
      11.0
    );
    this.flashBoost = Math.min(1.3, 0.7 + shockwaveStrength * 0.25);
    this.shakeIntensity = Math.min(0.4, 0.12 + shockwaveStrength * 0.11);
    this.flashLight.color.copy(this._flashColor);
    this.flashLight.intensity = 135 * this.flashBoost;

    this.bolideTimer = 1.5;
    this.bolideStreakMat.color.copy(this._flashColor);
    this.bolideStreakMat.opacity = 0.92;
    this.bolideStreakMesh.visible = true;

    this.shockwaveActive = true;
    this.shockwaveRadius = 2.0;
    this.shockwaveMesh.visible = true;
    this.shockwaveMat.opacity = 0.88;

    this.fireballActive = true;
    this.fireballAge = 0;
    this.fireballGroup.visible = true;
    this.fireballGroup.scale.setScalar(1.5);
    this.fireballMat.opacity = 0.9;
    this.fireballMat.emissiveIntensity = 2.3;
  }

  public triggerSuddenStopBlast(_windSpeedKmh: number, intensity: number): void {
    this.shakeIntensity = Math.min(0.35, 0.12 + intensity * 0.15);
    this.flashBoost = Math.max(this.flashBoost, 0.25);
  }

  public update(dt: number, simTimeSec: number, globalAsh: number): void {
    const stepDt = Math.min(Math.max(dt, 0), 0.05);
    const ash = THREE.MathUtils.clamp(globalAsh, 0, 1);

    this.flashBoost = Math.max(0, this.flashBoost - stepDt * 1.5);
    this.shakeIntensity = Math.max(0, this.shakeIntensity - stepDt * 0.24);
    this.flashLight.intensity = this.flashBoost * 150;
    this.craterDepthCurrent += (this.craterDepthTarget - this.craterDepthCurrent) * Math.min(1, stepDt * 4.5);

    this.skyMat.uniforms.uGlobalAsh.value = ash;
    this.skyMat.uniforms.uFlashBoost.value = this.flashBoost;
    this.skyMat.uniforms.uTime.value = simTimeSec;

    this.terrainMat.uniforms.uCraterDepth.value = this.craterDepthCurrent;
    this.terrainMat.uniforms.uGlobalAsh.value = ash;
    this.terrainMat.uniforms.uFlashBoost.value = this.flashBoost;
    this.terrainMat.uniforms.uTime.value = simTimeSec;

    if (this.lunarEarthGroup.visible) {
      this.lunarEarthMesh.rotation.y += stepDt * 0.04;
    }

    if (this.dustPoints.visible && stepDt > 0) {
      const isLava = this.planetId === 'lava';
      for (let i = 0; i < this.DUST_COUNT; i++) {
        const i3 = i * 3;
        this.dustPos[i3] += this.dustVel[i3] * (isLava ? 0.2 : 1.0) * stepDt;
        this.dustPos[i3 + 1] += (isLava ? 3.2 : this.dustVel[i3 + 1]) * stepDt;
        this.dustPos[i3 + 2] += this.dustVel[i3 + 2] * stepDt;

        if (this.dustPos[i3] > 70) this.dustPos[i3] = -70;
        if (this.dustPos[i3 + 1] > 30) this.dustPos[i3 + 1] = 0.2;
        if (this.dustPos[i3 + 1] < 0) this.dustPos[i3 + 1] = 28;
      }
      this.dustPoints.geometry.attributes.position.needsUpdate = true;
    }

    if (this.bolideTimer > 0) {
      this.bolideTimer = Math.max(0, this.bolideTimer - stepDt);
      this.bolideStreakMat.opacity = (this.bolideTimer / 1.5) * 0.9;
      if (this.bolideTimer <= 0) this.bolideStreakMesh.visible = false;
    }

    if (this.shockwaveActive) {
      this.shockwaveRadius += 42 * stepDt;
      this.shockwaveMesh.scale.setScalar(this.shockwaveRadius);
      const p = this.shockwaveRadius / 140;
      this.shockwaveMat.opacity = Math.max(0, (1 - p) * 0.85);
      if (p >= 1) {
        this.shockwaveActive = false;
        this.shockwaveMesh.visible = false;
      }
    }

    if (this.fireballActive) {
      this.fireballAge += stepDt;
      const rise = Math.min(1, this.fireballAge / 3.5);
      this.fireballGroup.scale.setScalar(1.5 + rise * 14.0);
      this.fireballMat.emissiveIntensity = Math.max(0.06, 2.3 * Math.exp(-this.fireballAge * 0.3));
      const fade = this.fireballAge > 7 ? Math.max(0, 1 - (this.fireballAge - 7) / 5) : 1;
      this.fireballMat.opacity = 0.9 * fade;
      if (fade <= 0.01) {
        this.fireballActive = false;
        this.fireballGroup.visible = false;
      }
    }
  }

  public getStreetPovPose(): CameraPose {
    this._streetPos.set(0, 2.2, -24);
    this._streetLookAt.set(2, 6.0, 18);
    return { position: this._streetPos, lookAt: this._streetLookAt };
  }

  public getDronePose(timeSec: number): CameraPose {
    this._dronePos.set(
      -34 + Math.sin(timeSec * 0.2) * 5,
      40 + Math.sin(timeSec * 0.4) * 1.4,
      -32 + Math.cos(timeSec * 0.18) * 4.5
    );
    this._droneLookAt.set(2, 4, 14);
    return { position: this._dronePos, lookAt: this._droneLookAt };
  }

  public getFlashBoost(): number {
    return this.flashBoost;
  }

  public getActiveShakeIntensity(): number {
    return this.shakeIntensity;
  }

  public reset(): void {
    this.craterDepthTarget = 0;
    this.craterDepthCurrent = 0;
    this.flashBoost = 0;
    this.shakeIntensity = 0;
    this.bolideTimer = 0;
    this.bolideStreakMesh.visible = false;
    this.shockwaveActive = false;
    this.shockwaveMesh.visible = false;
    this.fireballActive = false;
    this.fireballGroup.visible = false;
  }

  public dispose(): void {
    for (const res of this.disposableResources) {
      res.dispose();
    }
    this.disposableResources = [];
    this.scene.clear();
  }
}
