import * as THREE from 'three';
import type { RotationLabState } from '../types/v2Contracts';

const WIND_STREAK_COUNT = 900;
const RIBBON_SEGMENTS = 10;
const HURRICANE_COUNT = 22;

const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

const WIND_VERTEX_SHADER = /* glsl */ `
attribute float aLat;
attribute float aLon;
attribute float aArcLen;
attribute float aAlt;
attribute float aWidth;
attribute float aSeed;

uniform float uOblateFlattening;
uniform float uTime;

varying vec2 vUv;
varying float vSeed;
varying float vLatCos;

void main() {
  // position.x in [0, 1] along ribbon (0=tail, 1=supersonic leading tip)
  // position.y in [-1, 1] across ribbon width
  float u = position.x;
  float v = position.y;
  vUv = vec2(u, v);
  vSeed = aSeed;

  float latJitter = sin(u * 6.28318 + aSeed * 12.0 + uTime * 3.5) * 0.008;
  float lat = clamp(aLat + latJitter, -1.48, 1.48);
  float cosLat = cos(lat);
  float sinLat = sin(lat);
  vLatCos = cosLat;

  float lon = aLon + u * aArcLen;
  float cosLon = cos(lon);
  float sinLon = sin(lon);

  // Prograde eastward sphere direction (+phi moves along omega x r = (z, 0, -x))
  vec3 dir = vec3(cosLat * cosLon, sinLat, -cosLat * sinLon);

  // Meriodional tangent (north) for ribbon width
  vec3 north = normalize(vec3(-sinLat * cosLon, cosLat, sinLat * sinLon));

  // Taper width gracefully at tail and sharpen into Mach cone at leading tip
  float widthProfile = sin(pow(u, 0.72) * 3.14159265);
  vec3 offsetDir = normalize(dir + north * (v * aWidth * widthProfile));

  float f = clamp(uOblateFlattening, 0.0, 0.45);
  float eqScale = 1.0 + f * 0.44;
  float poleScale = 1.0 - f * 0.62;
  vec3 oblatePos = vec3(
    offsetDir.x * eqScale * aAlt,
    offsetDir.y * poleScale * aAlt,
    offsetDir.z * eqScale * aAlt
  );

  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(oblatePos, 1.0);
}
`;

const WIND_FRAGMENT_SHADER = /* glsl */ `
uniform float uWindOpacity;
uniform float uTime;

varying vec2 vUv;
varying float vSeed;
varying float vLatCos;

void main() {
  float u = vUv.x;
  float v = vUv.y;

  // Soft across-ribbon Gaussian falloff
  float crossFade = exp(-v * v * 3.6);
  // Bright leading shock tip, long fading supersonic vapor wake
  float alongFade = smoothstep(0.0, 0.65, u) * (1.0 - smoothstep(0.88, 1.0, u));
  // Subtle supersonic shockwave shimmer along the ribbon
  float pulse = 0.78 + 0.22 * sin(u * 18.0 - uTime * 14.0 + vSeed * 25.0);

  float alpha = crossFade * alongFade * pulse * uWindOpacity * (0.35 + 0.65 * vLatCos);
  if (alpha < 0.008) discard;

  vec3 wakeColor = mix(vec3(0.28, 0.68, 1.0), vec3(1.0, 0.72, 0.42), fract(vSeed * 3.7) * 0.45);
  vec3 shockTipColor = vec3(0.86, 0.96, 1.0);
  vec3 finalCol = mix(wakeColor, shockTipColor, smoothstep(0.45, 0.92, u));

  gl_FragColor = vec4(finalCol * (1.15 + 0.65 * smoothstep(0.65, 0.95, u)), clamp(alpha * 0.85, 0.0, 0.95));
}
`;

const HURRICANE_VERTEX_SHADER = /* glsl */ `
attribute vec2 aCenterLatLon;
attribute float aRadiusRad;
attribute float aHemiSign;
attribute float aPhase;
attribute float aAlt;

uniform float uOblateFlattening;

varying vec2 vUv;
varying float vHemiSign;
varying float vPhase;

void main() {
  vUv = uv;
  vHemiSign = aHemiSign;
  vPhase = aPhase;

  float lat = aCenterLatLon.x;
  float lon = aCenterLatLon.y;
  float cosLat = cos(lat);
  float sinLat = sin(lat);
  float cosLon = cos(lon);
  float sinLon = sin(lon);

  vec3 cDir = vec3(cosLat * cosLon, sinLat, -cosLat * sinLon);
  vec3 east = normalize(vec3(cDir.z, 0.0, -cDir.x));
  vec3 north = normalize(cross(cDir, east));

  // position.xy in [-0.5, 0.5]
  vec3 sDir = normalize(cDir + (position.x * east + position.y * north) * (aRadiusRad * 2.0));

  float f = clamp(uOblateFlattening, 0.0, 0.45);
  float eqScale = 1.0 + f * 0.44;
  float poleScale = 1.0 - f * 0.62;
  vec3 oblatePos = vec3(
    sDir.x * eqScale * aAlt,
    sDir.y * poleScale * aAlt,
    sDir.z * eqScale * aAlt
  );

  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(oblatePos, 1.0);
}
`;

const HURRICANE_FRAGMENT_SHADER = /* glsl */ `
uniform float uHurricaneOpacity;
uniform float uCoriolisIntensity;
uniform float uTime;

varying vec2 vUv;
varying float vHemiSign;
varying float vPhase;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float theta = atan(p.y, p.x);
  float spinRate = 1.35 + uCoriolisIntensity * 0.95;

  // vHemiSign = +1 (Northern CCW), -1 (Southern CW)
  float spiralCoord = vHemiSign * theta + 5.4 * r - uTime * spinRate + vPhase * 6.28318;

  // Multi-arm spiral density (3-4 arms depending on seed)
  float arms = mix(3.0, 4.0, step(0.5, fract(vPhase * 2.7)));
  float turb = valueNoise(vec2(spiralCoord * 1.4, r * 7.5 - uTime * 0.6)) * 0.95;
  float primaryBands = 0.5 + 0.5 * sin(arms * spiralCoord + turb * 2.4);
  float secondaryBands = 0.5 + 0.5 * sin((arms * 2.0) * spiralCoord - turb * 3.1 + 1.2);

  // Calm eye + intense convective eyewall
  float eyeClear = smoothstep(0.07, 0.19, r);
  float eyewall = exp(-pow((r - 0.21) / 0.075, 2.0));
  float outerFade = 1.0 - smoothstep(0.45, 1.0, r);

  float cloudBody = (primaryBands * 0.72 + secondaryBands * 0.28) * eyeClear * outerFade;
  float density = clamp(cloudBody * 0.85 + eyewall * 0.92, 0.0, 1.0) * uHurricaneOpacity;

  if (density < 0.01) discard;

  // Storm coloration: luminous white-cyan spiral arms with energetic eyewall lightning at high spin
  vec3 outerCloudCol = vec3(0.82, 0.91, 1.0);
  vec3 eyewallCol = vec3(0.95, 0.98, 1.0);
  vec3 stormCol = mix(outerCloudCol, eyewallCol, eyewall);

  float lightningMask = smoothstep(1.65, 2.4, uCoriolisIntensity) * eyewall;
  float flicker = pow(max(0.0, sin(uTime * 19.0 + vPhase * 43.0 + theta * 3.0)), 6.0);
  stormCol += vec3(0.45, 0.78, 1.0) * lightningMask * flicker * 1.8;

  gl_FragColor = vec4(stormCol * 0.85, clamp(density * 0.62, 0.0, 0.68));
}
`;

/**
 * Renders atmospheric rotational phenomena in planet-local space:
 * 1. ~900 supersonic eastward wind ribbons during 'sudden_stop' (v ~ 1670 * cos(lat) km/h).
 * 2. Spiraling multi-arm Coriolis super-hurricanes in Northern (CCW) and Southern (CW)
 *    mid-latitudes during 'hyper_spin' when coriolisIntensity > 1.1.
 */
export class AtmosphereWindStreaks {
  public readonly group: THREE.Group;

  private readonly windMesh: THREE.Mesh;
  private readonly windGeom: THREE.InstancedBufferGeometry;
  private readonly windMat: THREE.ShaderMaterial;
  private readonly windLat: Float32Array;
  private readonly windLon: Float32Array;
  private readonly windSpeedScale: Float32Array;
  private readonly windLonAttr: THREE.InstancedBufferAttribute;

  private readonly hurricaneMesh: THREE.Mesh;
  private readonly hurricaneGeom: THREE.InstancedBufferGeometry;
  private readonly hurricaneMat: THREE.ShaderMaterial;
  private readonly hurricaneLatLon: Float32Array;
  private readonly hurricaneLatLonAttr: THREE.InstancedBufferAttribute;

  private windOpacitySmoothed = 0;
  private hurricaneOpacitySmoothed = 0;

  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'AtmosphereWindStreaks';

    // ==================== 1. SUPERSONIC WIND RIBBONS (900 instances) ====================
    this.windLat = new Float32Array(WIND_STREAK_COUNT);
    this.windLon = new Float32Array(WIND_STREAK_COUNT);
    this.windSpeedScale = new Float32Array(WIND_STREAK_COUNT);

    const windArcLen = new Float32Array(WIND_STREAK_COUNT);
    const windAlt = new Float32Array(WIND_STREAK_COUNT);
    const windWidth = new Float32Array(WIND_STREAK_COUNT);
    const windSeed = new Float32Array(WIND_STREAK_COUNT);

    for (let i = 0; i < WIND_STREAK_COUNT; i++) {
      // Concentrate wind streaks in equatorial & mid-latitude bands where speed is highest
      const u1 = Math.random();
      const u2 = Math.random();
      const lat = (u1 + u2 - 1.0) * 1.18;
      this.windLat[i] = lat;
      this.windLon[i] = Math.random() * Math.PI * 2;
      this.windSpeedScale[i] = 0.85 + Math.random() * 0.35;

      windArcLen[i] = 0.18 + Math.random() * 0.34;
      windAlt[i] = 1.016 + Math.random() * 0.032;
      windWidth[i] = 0.0032 + Math.random() * 0.0055;
      windSeed[i] = Math.random();
    }

    this.windGeom = this.createRibbonStripGeometry(RIBBON_SEGMENTS);
    this.windGeom.instanceCount = WIND_STREAK_COUNT;

    const latAttr = new THREE.InstancedBufferAttribute(this.windLat, 1);
    this.windLonAttr = new THREE.InstancedBufferAttribute(this.windLon, 1);
    this.windLonAttr.setUsage(THREE.DynamicDrawUsage);

    this.windGeom.setAttribute('aLat', latAttr);
    this.windGeom.setAttribute('aLon', this.windLonAttr);
    this.windGeom.setAttribute('aArcLen', new THREE.InstancedBufferAttribute(windArcLen, 1));
    this.windGeom.setAttribute('aAlt', new THREE.InstancedBufferAttribute(windAlt, 1));
    this.windGeom.setAttribute('aWidth', new THREE.InstancedBufferAttribute(windWidth, 1));
    this.windGeom.setAttribute('aSeed', new THREE.InstancedBufferAttribute(windSeed, 1));

    this.windMat = new THREE.ShaderMaterial({
      vertexShader: WIND_VERTEX_SHADER,
      fragmentShader: WIND_FRAGMENT_SHADER,
      uniforms: {
        uOblateFlattening: { value: 0 },
        uWindOpacity: { value: 0 },
        uTime: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });

    this.windMesh = new THREE.Mesh(this.windGeom, this.windMat);
    this.windMesh.frustumCulled = false;
    this.windMesh.visible = false;
    this.windMesh.renderOrder = 4;
    this.group.add(this.windMesh);

    // ==================== 2. CORIOLIS SUPER-HURRICANES (22 instances) ====================
    this.hurricaneLatLon = new Float32Array(HURRICANE_COUNT * 2);
    const hurricaneRadius = new Float32Array(HURRICANE_COUNT);
    const hurricaneHemi = new Float32Array(HURRICANE_COUNT);
    const hurricanePhase = new Float32Array(HURRICANE_COUNT);
    const hurricaneAlt = new Float32Array(HURRICANE_COUNT);

    const half = Math.floor(HURRICANE_COUNT / 2);
    for (let i = 0; i < HURRICANE_COUNT; i++) {
      const isNorth = i < half;
      const idxInHemi = isNorth ? i : i - half;
      const hemiCount = isNorth ? half : HURRICANE_COUNT - half;

      // Distribute across northern (+18°..+58°) and southern (-58°..-18°) storm tracks
      const latDeg = (18 + Math.random() * 38) * (isNorth ? 1 : -1);
      const lonDeg = (idxInHemi / hemiCount) * 360 + (Math.random() - 0.5) * 26;

      this.hurricaneLatLon[i * 2] = (latDeg * Math.PI) / 180;
      this.hurricaneLatLon[i * 2 + 1] = (lonDeg * Math.PI) / 180;

      hurricaneRadius[i] = 0.14 + Math.random() * 0.11;
      hurricaneHemi[i] = isNorth ? 1.0 : -1.0; // +1 CCW north, -1 CW south
      hurricanePhase[i] = Math.random();
      hurricaneAlt[i] = 1.021 + Math.random() * 0.011;
    }

    const basePlane = new THREE.PlaneGeometry(1, 1, 8, 8);
    this.hurricaneGeom = new THREE.InstancedBufferGeometry();
    this.hurricaneGeom.index = basePlane.index ? basePlane.index.clone() : null;
    this.hurricaneGeom.attributes.position = basePlane.attributes.position.clone();
    this.hurricaneGeom.attributes.uv = basePlane.attributes.uv.clone();
    basePlane.dispose();
    this.hurricaneGeom.instanceCount = HURRICANE_COUNT;

    this.hurricaneLatLonAttr = new THREE.InstancedBufferAttribute(this.hurricaneLatLon, 2);
    this.hurricaneLatLonAttr.setUsage(THREE.DynamicDrawUsage);

    this.hurricaneGeom.setAttribute('aCenterLatLon', this.hurricaneLatLonAttr);
    this.hurricaneGeom.setAttribute(
      'aRadiusRad',
      new THREE.InstancedBufferAttribute(hurricaneRadius, 1)
    );
    this.hurricaneGeom.setAttribute(
      'aHemiSign',
      new THREE.InstancedBufferAttribute(hurricaneHemi, 1)
    );
    this.hurricaneGeom.setAttribute(
      'aPhase',
      new THREE.InstancedBufferAttribute(hurricanePhase, 1)
    );
    this.hurricaneGeom.setAttribute(
      'aAlt',
      new THREE.InstancedBufferAttribute(hurricaneAlt, 1)
    );

    this.hurricaneMat = new THREE.ShaderMaterial({
      vertexShader: HURRICANE_VERTEX_SHADER,
      fragmentShader: HURRICANE_FRAGMENT_SHADER,
      uniforms: {
        uOblateFlattening: { value: 0 },
        uHurricaneOpacity: { value: 0 },
        uCoriolisIntensity: { value: 1 },
        uTime: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
      blending: THREE.NormalBlending,
    });

    this.hurricaneMesh = new THREE.Mesh(this.hurricaneGeom, this.hurricaneMat);
    this.hurricaneMesh.frustumCulled = false;
    this.hurricaneMesh.visible = false;
    this.hurricaneMesh.renderOrder = 3;
    this.group.add(this.hurricaneMesh);
  }

  public update(dt: number, elapsedTime: number, state: RotationLabState): void {
    const safeDt = dt > 0 ? Math.min(dt, 0.1) : 0;
    const damp = safeDt > 0 ? 1 - Math.exp(-6.0 * safeDt) : 1;

    // 1. Supersonic Eastward Wind Streaks (active during 'sudden_stop' blast)
    const targetWindOpacity =
      state.preset === 'sudden_stop' || state.equatorialWindKmh > 10
        ? clamp01(state.equatorialWindKmh / 1670)
        : 0;
    this.windOpacitySmoothed += (targetWindOpacity - this.windOpacitySmoothed) * damp;

    this.windMat.uniforms.uOblateFlattening.value = state.oblateFlattening;
    this.windMat.uniforms.uWindOpacity.value = this.windOpacitySmoothed;
    this.windMat.uniforms.uTime.value = elapsedTime;

    if (this.windOpacitySmoothed > 0.005) {
      this.windMesh.visible = true;
      if (safeDt > 0) {
        // Velocity proportional to 1670 * cos(lat) km/h around the globe
        const baseAngularRate = (Math.max(80, state.equatorialWindKmh) / 1670) * 1.45;
        const twoPi = Math.PI * 2;
        for (let i = 0; i < WIND_STREAK_COUNT; i++) {
          const cosLat = Math.cos(this.windLat[i]);
          let nextLon =
            this.windLon[i] + baseAngularRate * cosLat * this.windSpeedScale[i] * safeDt;
          if (nextLon > twoPi) nextLon -= twoPi;
          this.windLon[i] = nextLon;
        }
        this.windLonAttr.needsUpdate = true;
      }
    } else {
      this.windMesh.visible = false;
    }

    // 2. Coriolis Super-Hurricanes (active during 'hyper_spin' when coriolisIntensity > 1.1)
    const targetHurricaneOpacity =
      state.coriolisIntensity > 1.1 ? clamp01((state.coriolisIntensity - 1.1) / 0.45) : 0;
    this.hurricaneOpacitySmoothed +=
      (targetHurricaneOpacity - this.hurricaneOpacitySmoothed) * damp;

    this.hurricaneMat.uniforms.uOblateFlattening.value = state.oblateFlattening;
    this.hurricaneMat.uniforms.uHurricaneOpacity.value = this.hurricaneOpacitySmoothed;
    this.hurricaneMat.uniforms.uCoriolisIntensity.value = state.coriolisIntensity;
    this.hurricaneMat.uniforms.uTime.value = elapsedTime;

    if (this.hurricaneOpacitySmoothed > 0.005) {
      this.hurricaneMesh.visible = true;
      if (safeDt > 0) {
        const driftRate = 0.045 * state.coriolisIntensity * safeDt;
        const twoPi = Math.PI * 2;
        for (let i = 0; i < HURRICANE_COUNT; i++) {
          const idx = i * 2 + 1;
          let lon = this.hurricaneLatLon[idx] + driftRate;
          if (lon > twoPi) lon -= twoPi;
          this.hurricaneLatLon[idx] = lon;
        }
        this.hurricaneLatLonAttr.needsUpdate = true;
      }
    } else {
      this.hurricaneMesh.visible = false;
    }
  }

  public reset(): void {
    this.windOpacitySmoothed = 0;
    this.hurricaneOpacitySmoothed = 0;
    this.windMat.uniforms.uWindOpacity.value = 0;
    this.hurricaneMat.uniforms.uHurricaneOpacity.value = 0;
    this.windMesh.visible = false;
    this.hurricaneMesh.visible = false;
  }

  public dispose(): void {
    this.windGeom.dispose();
    this.windMat.dispose();
    this.hurricaneGeom.dispose();
    this.hurricaneMat.dispose();
  }

  private createRibbonStripGeometry(segments: number): THREE.InstancedBufferGeometry {
    const vertCount = (segments + 1) * 2;
    const positions = new Float32Array(vertCount * 3);
    const indices = new Uint16Array(segments * 6);

    for (let s = 0; s <= segments; s++) {
      const u = s / segments;
      const vIdx = s * 2;

      positions[vIdx * 3] = u;
      positions[vIdx * 3 + 1] = -1;
      positions[vIdx * 3 + 2] = 0;

      positions[(vIdx + 1) * 3] = u;
      positions[(vIdx + 1) * 3 + 1] = 1;
      positions[(vIdx + 1) * 3 + 2] = 0;

      if (s < segments) {
        const i0 = vIdx;
        const i1 = vIdx + 1;
        const i2 = vIdx + 2;
        const i3 = vIdx + 3;
        const idxOffset = s * 6;
        indices[idxOffset] = i0;
        indices[idxOffset + 1] = i2;
        indices[idxOffset + 2] = i1;
        indices[idxOffset + 3] = i1;
        indices[idxOffset + 4] = i2;
        indices[idxOffset + 5] = i3;
      }
    }

    const geom = new THREE.InstancedBufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setIndex(new THREE.BufferAttribute(indices, 1));
    return geom;
  }
}
