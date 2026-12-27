import * as THREE from 'three';
import {
  FIREBALL_FRAGMENT_SHADER,
  FIREBALL_VERTEX_SHADER,
  SHOCKWAVE_DOME_FRAGMENT_SHADER,
  SHOCKWAVE_DOME_VERTEX_SHADER,
} from '../shaders/shockwaveShader';

interface ShockwaveInstance {
  dome: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  fireball: THREE.Mesh;
  fireMat: THREE.ShaderMaterial;
  elapsed: number;
  duration: number;
  maxRadius: number;
  maxFireRadius: number;
}

const DEBRIS_RING_VERT = /* glsl */ `
attribute vec3 aOrbit; // x = radius, y = angle0, z = speed
attribute vec2 aMisc;  // x = inclinationOffset, y = tempK
uniform float uTime;
uniform float uOpacity;
varying float vTemp;
varying float vOpacity;

void main() {
  vTemp = aMisc.y;
  vOpacity = uOpacity;
  float ang = aOrbit.y + uTime * aOrbit.z;
  float r = aOrbit.x;
  vec3 center = vec3(cos(ang) * r, aMisc.x, sin(ang) * r);
  vec3 world = center + position * (0.004 + 0.006 * fract(aOrbit.y * 13.7));
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(world, 1.0);
}
`;

const DEBRIS_RING_FRAG = /* glsl */ `
varying float vTemp;
varying float vOpacity;
void main() {
  if (vOpacity <= 0.01) discard;
  float heat = smoothstep(800.0, 3200.0, vTemp);
  vec3 col = mix(vec3(0.32, 0.28, 0.26), vec3(1.0, 0.45, 0.12) * 2.4, heat);
  gl_FragColor = vec4(col, vOpacity);
}
`;

export class ImpactVFXSystem {
  public group: THREE.Group;
  private activeEffects: ShockwaveInstance[] = [];
  private sharedSphereGeom: THREE.SphereGeometry;

  // Orbital Debris Ring for Planetary Shatter mode
  private debrisMesh: THREE.Mesh;
  private debrisMat: THREE.ShaderMaterial;
  private targetRingOpacity = 0;
  private currentRingOpacity = 0;

  constructor() {
    this.group = new THREE.Group();
    this.sharedSphereGeom = new THREE.SphereGeometry(1, 32, 24);

    // Build 12,000-shard orbital debris ring (hidden until planetary shatter)
    const count = 12000;
    const base = new THREE.TetrahedronGeometry(1.0, 0);
    const instGeom = new THREE.InstancedBufferGeometry();
    instGeom.index = base.index;
    instGeom.attributes.position = base.attributes.position;
    instGeom.instanceCount = count;

    const orbits = new Float32Array(count * 3);
    const misc = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      const r = 1.28 + Math.pow(Math.random(), 0.85) * 1.45;
      const ang0 = Math.random() * Math.PI * 2;
      const spd = 0.22 / Math.pow(r, 1.5);
      orbits[i * 3] = r;
      orbits[i * 3 + 1] = ang0;
      orbits[i * 3 + 2] = spd;
      misc[i * 2] = (Math.random() - 0.5) * 0.18 * (r - 1.1);
      misc[i * 2 + 1] = Math.random() < 0.35 ? 1400 + Math.random() * 2000 : 400;
    }

    instGeom.setAttribute('aOrbit', new THREE.InstancedBufferAttribute(orbits, 3));
    instGeom.setAttribute('aMisc', new THREE.InstancedBufferAttribute(misc, 2));

    this.debrisMat = new THREE.ShaderMaterial({
      vertexShader: DEBRIS_RING_VERT,
      fragmentShader: DEBRIS_RING_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: 0 },
      },
      transparent: true,
      depthWrite: true,
    });

    this.debrisMesh = new THREE.Mesh(instGeom, this.debrisMat);
    this.debrisMesh.rotation.set(0.28, 0.1, -0.22);
    this.debrisMesh.frustumCulled = false;
    this.debrisMesh.visible = false;
    this.group.add(this.debrisMesh);
  }

  public triggerImpactVFX(opts: {
    localDir: THREE.Vector3;
    craterRadiusRad: number;
    peakTempK: number;
    isAirburst: boolean;
    airburstAltNorm: number;
    hasAtmosphere: boolean;
    isShatter: boolean;
  }): void {
    const pos = opts.localDir
      .clone()
      .normalize()
      .multiplyScalar(opts.isAirburst ? 1.0 + opts.airburstAltNorm : 1.002);

    const maxDomeRadius = Math.min(0.95, Math.max(0.08, opts.craterRadiusRad * (opts.isAirburst ? 3.2 : 2.6)));
    const maxFireRadius = Math.min(0.55, Math.max(0.045, opts.craterRadiusRad * (opts.isAirburst ? 2.1 : 1.5)));

    const domeMat = new THREE.ShaderMaterial({
      vertexShader: SHOCKWAVE_DOME_VERTEX_SHADER,
      fragmentShader: SHOCKWAVE_DOME_FRAGMENT_SHADER,
      uniforms: {
        uProgress: { value: 0 },
        uIntensity: { value: opts.hasAtmosphere ? 1.0 : 0.45 },
        uColorHot: { value: new THREE.Color('#fff4d6') },
        uColorCool: { value: new THREE.Color('#60a5fa') },
        uTime: { value: 0 },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const dome = new THREE.Mesh(this.sharedSphereGeom, domeMat);
    dome.position.copy(pos);
    dome.scale.setScalar(0.005);
    this.group.add(dome);

    const fireMat = new THREE.ShaderMaterial({
      vertexShader: FIREBALL_VERTEX_SHADER,
      fragmentShader: FIREBALL_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uPeakTempK: { value: opts.peakTempK },
      },
      transparent: true,
      blending: THREE.NormalBlending,
      depthWrite: false,
    });

    const fireball = new THREE.Mesh(this.sharedSphereGeom, fireMat);
    fireball.position.copy(pos);
    fireball.scale.setScalar(0.005);
    this.group.add(fireball);

    if (opts.isShatter) {
      this.targetRingOpacity = 0.92;
      this.debrisMesh.visible = true;
    }

    this.activeEffects.push({
      dome,
      mat: domeMat,
      fireball,
      fireMat,
      elapsed: 0,
      duration: opts.isShatter ? 11.0 : 6.5,
      maxRadius: maxDomeRadius,
      maxFireRadius,
    });
  }

  public step(dt: number, elapsedTime: number): void {
    // Update orbital debris ring
    if (this.currentRingOpacity < this.targetRingOpacity) {
      this.currentRingOpacity = Math.min(this.targetRingOpacity, this.currentRingOpacity + dt * 0.25);
    }
    this.debrisMat.uniforms.uTime.value = elapsedTime;
    this.debrisMat.uniforms.uOpacity.value = this.currentRingOpacity;

    for (let i = this.activeEffects.length - 1; i >= 0; i--) {
      const fx = this.activeEffects[i];
      fx.elapsed += dt;
      const p = fx.elapsed / fx.duration;

      if (p >= 1) {
        this.group.remove(fx.dome);
        this.group.remove(fx.fireball);
        fx.mat.dispose();
        fx.fireMat.dispose();
        this.activeEffects.splice(i, 1);
        continue;
      }

      const domeP = Math.min(1, p * 1.45);
      const domeScale = 0.01 + Math.pow(domeP, 0.55) * fx.maxRadius;
      fx.dome.scale.setScalar(domeScale);
      fx.mat.uniforms.uProgress.value = domeP;
      fx.mat.uniforms.uTime.value = elapsedTime;

      // Fireball expands rapidly then buoyantly rises & dissipates
      const fireScale = 0.01 + Math.pow(Math.min(1, p * 1.15), 0.45) * fx.maxFireRadius;
      fx.fireball.scale.setScalar(fireScale);
      fx.fireMat.uniforms.uProgress.value = p;
      fx.fireMat.uniforms.uTime.value = elapsedTime;
    }
  }

  public reset(): void {
    for (const fx of this.activeEffects) {
      this.group.remove(fx.dome);
      this.group.remove(fx.fireball);
      fx.mat.dispose();
      fx.fireMat.dispose();
    }
    this.activeEffects = [];
    this.targetRingOpacity = 0;
    this.currentRingOpacity = 0;
    this.debrisMesh.visible = false;
  }

  public dispose(): void {
    this.reset();
    this.sharedSphereGeom.dispose();
    this.debrisMesh.geometry.dispose();
    this.debrisMat.dispose();
  }
}
