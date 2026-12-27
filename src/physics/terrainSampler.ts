import { PlanetConfig } from '../types/simulation';

// Exact CPU mirror of NOISE_GLSL sampleBaseElevation so target terrain detection
// matches the rendered 3D globe seamlessly.

const f = Math.fround;

function fract(x: number): number {
  return x - Math.floor(x);
}

function mod289_3(x: number, y: number, z: number): [number, number, number] {
  return [
    x - Math.floor(x * (1.0 / 289.0)) * 289.0,
    y - Math.floor(y * (1.0 / 289.0)) * 289.0,
    z - Math.floor(z * (1.0 / 289.0)) * 289.0,
  ];
}

function mod289_4(x: number, y: number, z: number, w: number): [number, number, number, number] {
  return [
    x - Math.floor(x * (1.0 / 289.0)) * 289.0,
    y - Math.floor(y * (1.0 / 289.0)) * 289.0,
    z - Math.floor(z * (1.0 / 289.0)) * 289.0,
    w - Math.floor(w * (1.0 / 289.0)) * 289.0,
  ];
}

function permute4(x: number, y: number, z: number, w: number): [number, number, number, number] {
  return mod289_4(
    (x * 34.0 + 1.0) * x,
    (y * 34.0 + 1.0) * y,
    (z * 34.0 + 1.0) * z,
    (w * 34.0 + 1.0) * w
  );
}

export function snoise3(vx: number, vy: number, vz: number): number {
  const C0 = 1.0 / 6.0;
  const C1 = 1.0 / 3.0;

  const s = (vx + vy + vz) * C1;
  const ix = Math.floor(vx + s);
  const iy = Math.floor(vy + s);
  const iz = Math.floor(vz + s);

  const t = (ix + iy + iz) * C0;
  const x0x = vx - ix + t;
  const x0y = vy - iy + t;
  const x0z = vz - iz + t;

  const gx = x0y <= x0x ? 1.0 : 0.0;
  const gy = x0z <= x0y ? 1.0 : 0.0;
  const gz = x0x <= x0z ? 1.0 : 0.0;

  const lx = 1.0 - gx;
  const ly = 1.0 - gy;
  const lz = 1.0 - gz;

  const i1x = Math.min(gx, lz);
  const i1y = Math.min(gy, lx);
  const i1z = Math.min(gz, ly);

  const i2x = Math.max(gx, lz);
  const i2y = Math.max(gy, lx);
  const i2z = Math.max(gz, ly);

  const x1x = x0x - i1x + C0;
  const x1y = x0y - i1y + C0;
  const x1z = x0z - i1z + C0;

  const x2x = x0x - i2x + C1;
  const x2y = x0y - i2y + C1;
  const x2z = x0z - i2z + C1;

  const x3x = x0x - 0.5;
  const x3y = x0y - 0.5;
  const x3z = x0z - 0.5;

  const [mi_x, mi_y, mi_z] = mod289_3(ix, iy, iz);
  const p1 = permute4(mi_z, mi_z + i1z, mi_z + i2z, mi_z + 1.0);
  const p2 = permute4(p1[0] + mi_y, p1[1] + mi_y + i1y, p1[2] + mi_y + i2y, p1[3] + mi_y + 1.0);
  const p = permute4(p2[0] + mi_x, p2[1] + mi_x + i1x, p2[2] + mi_x + i2x, p2[3] + mi_x + 1.0);

  const n_ = 0.142857142857;
  const nsx = n_ * 2.0 - 1.0; // D.wyz - D.xzx -> w=2, y=0.5, z=1 -> (2*n - 1, 0.5*n - 0, 1*n - 1)
  const nsy = n_ * 0.5 - 0.0;
  const nsz = n_ * 1.0 - 1.0;

  const j = [
    p[0] - 49.0 * Math.floor(p[0] * nsz * nsz),
    p[1] - 49.0 * Math.floor(p[1] * nsz * nsz),
    p[2] - 49.0 * Math.floor(p[2] * nsz * nsz),
    p[3] - 49.0 * Math.floor(p[3] * nsz * nsz),
  ];

  const x_ = [
    Math.floor(j[0] * nsz),
    Math.floor(j[1] * nsz),
    Math.floor(j[2] * nsz),
    Math.floor(j[3] * nsz),
  ];
  const y_ = [
    Math.floor(j[0] - 7.0 * x_[0]),
    Math.floor(j[1] - 7.0 * x_[1]),
    Math.floor(j[2] - 7.0 * x_[2]),
    Math.floor(j[3] - 7.0 * x_[3]),
  ];

  const x = [
    x_[0] * nsx + nsy,
    x_[1] * nsx + nsy,
    x_[2] * nsx + nsy,
    x_[3] * nsx + nsy,
  ];
  const y = [
    y_[0] * nsx + nsy,
    y_[1] * nsx + nsy,
    y_[2] * nsx + nsy,
    y_[3] * nsx + nsy,
  ];
  const h = [
    1.0 - Math.abs(x[0]) - Math.abs(y[0]),
    1.0 - Math.abs(x[1]) - Math.abs(y[1]),
    1.0 - Math.abs(x[2]) - Math.abs(y[2]),
    1.0 - Math.abs(x[3]) - Math.abs(y[3]),
  ];

  const b0 = [x[0], x[1], y[0], y[1]];
  const b1 = [x[2], x[3], y[2], y[3]];

  const s0 = b0.map((v) => Math.floor(v) * 2.0 + 1.0);
  const s1 = b1.map((v) => Math.floor(v) * 2.0 + 1.0);
  const sh = h.map((v) => (v < 0.0 ? -1.0 : 0.0));

  const a0 = [
    b0[0] + s0[0] * sh[0],
    b0[2] + s0[2] * sh[0],
    b0[1] + s0[1] * sh[1],
    b0[3] + s0[3] * sh[1],
  ];
  const a1 = [
    b1[0] + s1[0] * sh[2],
    b1[2] + s1[2] * sh[2],
    b1[1] + s1[1] * sh[3],
    b1[3] + s1[3] * sh[3],
  ];

  const p0 = [a0[0], a0[1], h[0]];
  const p1v = [a0[2], a0[3], h[1]];
  const p2v = [a1[0], a1[1], h[2]];
  const p3 = [a1[2], a1[3], h[3]];

  const invSqrt = (v: number[]) => 1.79284291400159 - 0.85373472095314 * (v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
  const n0 = invSqrt(p0);
  const n1 = invSqrt(p1v);
  const n2 = invSqrt(p2v);
  const n3 = invSqrt(p3);

  const m0 = Math.max(0.6 - (x0x * x0x + x0y * x0y + x0z * x0z), 0.0);
  const m1 = Math.max(0.6 - (x1x * x1x + x1y * x1y + x1z * x1z), 0.0);
  const m2 = Math.max(0.6 - (x2x * x2x + x2y * x2y + x2z * x2z), 0.0);
  const m3 = Math.max(0.6 - (x3x * x3x + x3y * x3y + x3z * x3z), 0.0);

  const d0 = (p0[0] * n0) * x0x + (p0[1] * n0) * x0y + (p0[2] * n0) * x0z;
  const d1 = (p1v[0] * n1) * x1x + (p1v[1] * n1) * x1y + (p1v[2] * n1) * x1z;
  const d2 = (p2v[0] * n2) * x2x + (p2v[1] * n2) * x2y + (p2v[2] * n2) * x2z;
  const d3 = (p3[0] * n3) * x3x + (p3[1] * n3) * x3y + (p3[2] * n3) * x3z;

  return f(
    42.0 * (m0 * m0 * m0 * m0 * d0 + m1 * m1 * m1 * m1 * d1 + m2 * m2 * m2 * m2 * d2 + m3 * m3 * m3 * m3 * d3)
  );
}

function fbm3(x: number, y: number, z: number, octaves: number): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1.0;
  for (let i = 0; i < octaves; i++) {
    val += amp * snoise3(x * freq, y * freq, z * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return val;
}

export function latLonToDir(latDeg: number, lonDeg: number): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const cosLat = Math.cos(lat);
  // Right-handed Y-up sphere: +Y=North, lon=0 at +X, eastward (+lon) counter-clockwise toward -Z
  return [cosLat * Math.cos(lon), Math.sin(lat), -cosLat * Math.sin(lon)];
}

export function dirToLatLon(x: number, y: number, z: number): { lat: number; lon: number } {
  const len = Math.hypot(x, y, z) || 1;
  const ny = Math.max(-1, Math.min(1, y / len));
  const lat = (Math.asin(ny) * 180) / Math.PI;
  const lon = (Math.atan2(-z / len, x / len) * 180) / Math.PI;
  return { lat, lon };
}

export function classifyTerrainAtLatLon(
  latDeg: number,
  lonDeg: number,
  planet: PlanetConfig
): 'OCEAN' | 'CONTINENT' | 'HIGHLAND' | 'ICE CAP' | 'REGOLITH' | 'BASALT' {
  const [dx, dy, dz] = latLonToDir(latDeg, lonDeg);
  const absLat = Math.abs(dy);

  const wx = fbm3(dx * 2.1 + 1.7, dy * 2.1 + 9.2, dz * 2.1 + 3.4, 3);
  const wy = fbm3(dx * 2.1 + 8.3, dy * 2.1 + 2.8, dz * 2.1 + 5.1, 3);
  const wz = fbm3(dx * 2.1 + 4.1, dy * 2.1 + 6.5, dz * 2.1 + 1.2, 3);

  const cont = fbm3(dx * 1.85 + wx * 0.28, dy * 1.85 + wy * 0.28, dz * 1.85 + wz * 0.28, 5);

  if (planet.id === 'moon') return cont < 0.0 ? 'BASALT' : 'REGOLITH';
  if (planet.id === 'mars') {
    if (planet.hasIceCaps && absLat > 0.85) return 'ICE CAP';
    return cont > 0.15 ? 'HIGHLAND' : 'REGOLITH';
  }
  if (planet.id === 'lava') return 'BASALT';

  if (planet.hasIceCaps && absLat > 0.83) return 'ICE CAP';
  if (planet.hasOcean && cont < planet.oceanLevel) return 'OCEAN';
  if (cont > 0.26) return 'HIGHLAND';
  return 'CONTINENT';
}

export function formatLatLon(lat: number, lon: number): string {
  const latH = lat >= 0 ? 'N' : 'S';
  const lonH = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(2)}°${latH}, ${Math.abs(lon).toFixed(2)}°${lonH}`;
}

export { fract };
