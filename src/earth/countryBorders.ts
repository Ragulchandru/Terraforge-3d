import * as THREE from 'three';
import { mesh } from 'topojson-client';
import type { GeometryObject, Topology } from 'topojson-specification';
import countries110m from 'world-atlas/countries-110m.json';
import { latLonToDir } from '../physics/terrainSampler';

const BORDERS_VERTEX_SHADER = /* glsl */ `
uniform float uOblateFlattening;

void main() {
  vec3 oblateScale = vec3(
    1.0 + uOblateFlattening * 0.35,
    1.0 - uOblateFlattening * 0.65,
    1.0 + uOblateFlattening * 0.35
  );
  vec3 pos = position * oblateScale;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const BORDERS_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;

void main() {
  gl_FragColor = vec4(uColor, uOpacity);
}
`;

/**
 * Vector country borders overlay generated from world-atlas/countries-110m.json.
 * Renders on radius 1.004 and deforms dynamically with uOblateFlattening.
 */
export class CountryBordersOverlay {
  public readonly lineSegments: THREE.LineSegments;
  private geometry: THREE.BufferGeometry;
  private material: THREE.ShaderMaterial;

  constructor(radius = 1.004) {
    const topology = countries110m as unknown as Topology;
    const countriesObj = (topology.objects as Record<string, GeometryObject>).countries;
    const multiLine = mesh(topology, countriesObj);

    const positions: number[] = [];

    for (let i = 0; i < multiLine.coordinates.length; i++) {
      const line = multiLine.coordinates[i];
      for (let j = 0; j < line.length - 1; j++) {
        const [lon0, lat0] = line[j];
        const [lon1, lat1] = line[j + 1];

        // Skip artificial wrap-around chords across the antimeridian pole line
        const dLon = Math.abs(lon1 - lon0);
        if (dLon > 340 && Math.abs(lat0) < 85 && Math.abs(lat1) < 85) {
          continue;
        }

        const [x0, y0, z0] = latLonToDir(lat0, lon0);
        const [x1, y1, z1] = latLonToDir(lat1, lon1);

        positions.push(
          x0 * radius,
          y0 * radius,
          z0 * radius,
          x1 * radius,
          y1 * radius,
          z1 * radius
        );
      }
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

    this.material = new THREE.ShaderMaterial({
      vertexShader: BORDERS_VERTEX_SHADER,
      fragmentShader: BORDERS_FRAGMENT_SHADER,
      uniforms: {
        uOblateFlattening: { value: 0.00335 },
        uColor: { value: new THREE.Color('#7dd3fc') },
        uOpacity: { value: 0.36 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.lineSegments = new THREE.LineSegments(this.geometry, this.material);
    this.lineSegments.name = 'CountryBordersOverlay';
    this.lineSegments.renderOrder = 2;
  }

  public setVisible(visible: boolean): void {
    this.lineSegments.visible = visible;
  }

  public setOblateFlattening(f: number): void {
    this.material.uniforms.uOblateFlattening.value = Math.max(0, Math.min(0.48, f));
  }

  public setOpacity(opacity: number): void {
    this.material.uniforms.uOpacity.value = Math.max(0, Math.min(1, opacity));
  }

  public dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
