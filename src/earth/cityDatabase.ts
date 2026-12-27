import * as THREE from 'three';
import { latLonToDir } from '../physics/terrainSampler';
import type { CityTarget, PlanetLandmark } from '../types/v2Contracts';

export const PLANET_LANDMARKS: Record<'mars' | 'moon' | 'lava', PlanetLandmark[]> = {
  mars: [
    { id: 'olympus_mons', planetId: 'mars', name: 'Olympus Mons', featureType: 'Shield Volcano', lat: 18.65, lon: -133.8, description: '21.9 km tall Martian shield volcano' },
    { id: 'valles_marineris', planetId: 'mars', name: 'Valles Marineris', featureType: 'Tectonic Canyon', lat: -13.9, lon: -59.2, description: '4,000 km equatorial rift canyon system' },
    { id: 'jezero_crater', planetId: 'mars', name: 'Jezero Crater', featureType: 'Ancient Lake Delta', lat: 18.38, lon: 77.58, description: 'Perseverance landing basin & river delta' },
    { id: 'hellas_planitia', planetId: 'mars', name: 'Hellas Planitia', featureType: 'Impact Basin', lat: -42.4, lon: 70.5, description: '2,300 km giant southern impact basin' },
  ],
  moon: [
    { id: 'tycho_crater', planetId: 'moon', name: 'Tycho Crater', featureType: 'Rayed Crater', lat: -43.31, lon: -11.36, description: 'Prominent 85 km bright-ray impact crater' },
    { id: 'sea_of_tranquility', planetId: 'moon', name: 'Sea of Tranquility', featureType: 'Basaltic Mare', lat: 8.5, lon: 31.4, description: 'Apollo 11 historic basaltic lunar mare' },
    { id: 'copernicus_crater', planetId: 'moon', name: 'Copernicus Crater', featureType: 'Terraced Crater', lat: 9.62, lon: -20.08, description: '93 km complex crater with central peaks' },
    { id: 'shackleton_crater', planetId: 'moon', name: 'Shackleton Crater', featureType: 'Polar Rim', lat: -89.5, lon: 0.0, description: 'Lunar south pole eternal-light rim' },
  ],
  lava: [
    { id: 'magma_caldera', planetId: 'lava', name: 'Magma Caldera', featureType: 'Super-Caldera', lat: 12.4, lon: 48.2, description: 'Active crustal magma upwelling basin' },
    { id: 'obsidian_ridge', planetId: 'lava', name: 'Obsidian Ridge', featureType: 'Basalt Rift', lat: -24.1, lon: -112.5, description: 'Fractured volcanic glass mountain ridge' },
    { id: 'tidal_rift_alpha', planetId: 'lava', name: 'Tidal Rift Alpha', featureType: 'Mantle Fissure', lat: 4.0, lon: -32.0, description: 'Tidal-flexed molten silicate fault line' },
  ],
};

export const WORLD_CITIES: CityTarget[] = [
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', region: 'East Asia', lat: 35.6762, lon: 139.6503, populationM: 37.4, isCoastal: true, skylineStyle: 'dense' },
  { id: 'delhi', name: 'Delhi', country: 'India', region: 'South Asia', lat: 28.6139, lon: 77.209, populationM: 32.9, isCoastal: false, skylineStyle: 'dense' },
  { id: 'shanghai', name: 'Shanghai', country: 'China', region: 'East Asia', lat: 31.2304, lon: 121.4737, populationM: 29.2, isCoastal: true, skylineStyle: 'modern' },
  { id: 'sao_paulo', name: 'Sao Paulo', country: 'Brazil', region: 'South America', lat: -23.5505, lon: -46.6333, populationM: 22.6, isCoastal: false, skylineStyle: 'dense' },
  { id: 'mexico_city', name: 'Mexico City', country: 'Mexico', region: 'North America', lat: 19.4326, lon: -99.1332, populationM: 22.3, isCoastal: false, skylineStyle: 'dense' },
  { id: 'cairo', name: 'Cairo', country: 'Egypt', region: 'Middle East & Africa', lat: 30.0444, lon: 31.2357, populationM: 22.2, isCoastal: false, skylineStyle: 'historic' },
  { id: 'mumbai', name: 'Mumbai', country: 'India', region: 'South Asia', lat: 19.076, lon: 72.8777, populationM: 21.3, isCoastal: true, skylineStyle: 'dense' },
  { id: 'beijing', name: 'Beijing', country: 'China', region: 'East Asia', lat: 39.9042, lon: 116.4074, populationM: 21.8, isCoastal: false, skylineStyle: 'modern' },
  { id: 'new_york', name: 'New York', country: 'United States', region: 'North America', lat: 40.7128, lon: -74.006, populationM: 18.9, isCoastal: true, skylineStyle: 'modern' },
  { id: 'kolkata', name: 'Kolkata', country: 'India', region: 'South Asia', lat: 22.5726, lon: 88.3639, populationM: 15.3, isCoastal: false, skylineStyle: 'historic' },
  { id: 'lagos', name: 'Lagos', country: 'Nigeria', region: 'Africa', lat: 6.5244, lon: 3.3792, populationM: 15.9, isCoastal: true, skylineStyle: 'dense' },
  { id: 'buenos_aires', name: 'Buenos Aires', country: 'Argentina', region: 'South America', lat: -34.6037, lon: -58.3816, populationM: 15.5, isCoastal: true, skylineStyle: 'historic' },
  { id: 'istanbul', name: 'Istanbul', country: 'Turkey', region: 'Europe & Middle East', lat: 41.0082, lon: 28.9784, populationM: 15.8, isCoastal: true, skylineStyle: 'historic' },
  { id: 'rio_de_janeiro', name: 'Rio de Janeiro', country: 'Brazil', region: 'South America', lat: -22.9068, lon: -43.1729, populationM: 13.7, isCoastal: true, skylineStyle: 'dense' },
  { id: 'bengaluru', name: 'Bengaluru', country: 'India', region: 'South Asia', lat: 12.9716, lon: 77.5946, populationM: 13.6, isCoastal: false, skylineStyle: 'modern' },
  { id: 'moscow', name: 'Moscow', country: 'Russia', region: 'Europe', lat: 55.7558, lon: 37.6173, populationM: 12.7, isCoastal: false, skylineStyle: 'historic' },
  { id: 'los_angeles', name: 'Los Angeles', country: 'United States', region: 'North America', lat: 34.0522, lon: -118.2437, populationM: 12.5, isCoastal: true, skylineStyle: 'modern' },
  { id: 'chennai', name: 'Chennai', country: 'India', region: 'South Asia', lat: 13.0827, lon: 80.2707, populationM: 11.8, isCoastal: true, skylineStyle: 'dense' },
  { id: 'jakarta', name: 'Jakarta', country: 'Indonesia', region: 'Southeast Asia', lat: -6.2088, lon: 106.8456, populationM: 11.2, isCoastal: true, skylineStyle: 'dense' },
  { id: 'paris', name: 'Paris', country: 'France', region: 'Europe', lat: 48.8566, lon: 2.3522, populationM: 11.2, isCoastal: false, skylineStyle: 'historic' },
  { id: 'bangkok', name: 'Bangkok', country: 'Thailand', region: 'Southeast Asia', lat: 13.7563, lon: 100.5018, populationM: 11.1, isCoastal: true, skylineStyle: 'modern' },
  { id: 'hyderabad', name: 'Hyderabad', country: 'India', region: 'South Asia', lat: 17.385, lon: 78.4867, populationM: 10.8, isCoastal: false, skylineStyle: 'modern' },
  { id: 'seoul', name: 'Seoul', country: 'South Korea', region: 'East Asia', lat: 37.5665, lon: 126.978, populationM: 9.9, isCoastal: false, skylineStyle: 'modern' },
  { id: 'london', name: 'London', country: 'United Kingdom', region: 'Europe', lat: 51.5072, lon: -0.1276, populationM: 9.6, isCoastal: false, skylineStyle: 'historic' },
  { id: 'tehran', name: 'Tehran', country: 'Iran', region: 'Middle East', lat: 35.6892, lon: 51.389, populationM: 9.5, isCoastal: false, skylineStyle: 'dense' },
  { id: 'chicago', name: 'Chicago', country: 'United States', region: 'North America', lat: 41.8781, lon: -87.6298, populationM: 8.9, isCoastal: false, skylineStyle: 'modern' },
  { id: 'hong_kong', name: 'Hong Kong', country: 'China', region: 'East Asia', lat: 22.3193, lon: 114.1694, populationM: 7.5, isCoastal: true, skylineStyle: 'modern' },
  { id: 'madrid', name: 'Madrid', country: 'Spain', region: 'Europe', lat: 40.4168, lon: -3.7038, populationM: 6.7, isCoastal: false, skylineStyle: 'historic' },
  { id: 'toronto', name: 'Toronto', country: 'Canada', region: 'North America', lat: 43.6532, lon: -79.3832, populationM: 6.4, isCoastal: false, skylineStyle: 'modern' },
  { id: 'miami', name: 'Miami', country: 'United States', region: 'North America', lat: 25.7617, lon: -80.1918, populationM: 6.3, isCoastal: true, skylineStyle: 'modern' },
  { id: 'johannesburg', name: 'Johannesburg', country: 'South Africa', region: 'Africa', lat: -26.2041, lon: 28.0473, populationM: 6.2, isCoastal: false, skylineStyle: 'modern' },
  { id: 'singapore', name: 'Singapore', country: 'Singapore', region: 'Southeast Asia', lat: 1.3521, lon: 103.8198, populationM: 5.9, isCoastal: true, skylineStyle: 'modern' },
  { id: 'sydney', name: 'Sydney', country: 'Australia', region: 'Oceania', lat: -33.8688, lon: 151.2093, populationM: 5.4, isCoastal: true, skylineStyle: 'modern' },
  { id: 'cape_town', name: 'Cape Town', country: 'South Africa', region: 'Africa', lat: -33.9249, lon: 18.4241, populationM: 4.9, isCoastal: true, skylineStyle: 'historic' },
  { id: 'san_francisco', name: 'San Francisco', country: 'United States', region: 'North America', lat: 37.7749, lon: -122.4194, populationM: 4.6, isCoastal: true, skylineStyle: 'modern' },
  { id: 'rome', name: 'Rome', country: 'Italy', region: 'Europe', lat: 41.9028, lon: 12.4964, populationM: 4.3, isCoastal: false, skylineStyle: 'historic' },
  { id: 'berlin', name: 'Berlin', country: 'Germany', region: 'Europe', lat: 52.52, lon: 13.405, populationM: 3.6, isCoastal: false, skylineStyle: 'historic' },
  { id: 'dubai', name: 'Dubai', country: 'UAE', region: 'Middle East', lat: 25.2048, lon: 55.2708, populationM: 3.6, isCoastal: true, skylineStyle: 'modern' },
  { id: 'taipei', name: 'Taipei', country: 'Taiwan', region: 'East Asia', lat: 25.033, lon: 121.5654, populationM: 2.7, isCoastal: false, skylineStyle: 'dense' },
  { id: 'reykjavik', name: 'Reykjavik', country: 'Iceland', region: 'Europe', lat: 64.1466, lon: -21.9426, populationM: 0.24, isCoastal: true, skylineStyle: 'historic' },
];

/**
 * Search WORLD_CITIES by city name, country, or region.
 */
export function searchCities(query: string): CityTarget[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...WORLD_CITIES];

  const scored: { city: CityTarget; score: number }[] = [];
  for (let i = 0; i < WORLD_CITIES.length; i++) {
    const c = WORLD_CITIES[i];
    const nameL = c.name.toLowerCase();
    const countryL = c.country.toLowerCase();
    const regionL = c.region.toLowerCase();

    let score = 0;
    if (nameL === q) score = 100;
    else if (nameL.startsWith(q)) score = 80;
    else if (nameL.includes(q)) score = 60;
    else if (countryL.startsWith(q)) score = 45;
    else if (countryL.includes(q)) score = 30;
    else if (regionL.includes(q)) score = 15;

    if (score > 0) {
      scored.push({ city: c, score: score + c.populationM * 0.1 });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((item) => item.city);
}

/**
 * Find the closest city within `maxDeg` great-circle angular degrees.
 */
export function findNearestCity(
  lat: number,
  lon: number,
  maxDeg = 6.0
): CityTarget | null {
  const [px, py, pz] = latLonToDir(lat, lon);
  let bestCity: CityTarget | null = null;
  let bestAngleDeg = maxDeg;

  for (let i = 0; i < WORLD_CITIES.length; i++) {
    const city = WORLD_CITIES[i];
    const [cx, cy, cz] = latLonToDir(city.lat, city.lon);
    const dot = Math.max(-1, Math.min(1, px * cx + py * cy + pz * cz));
    const angleDeg = (Math.acos(dot) * 180) / Math.PI;
    if (angleDeg <= bestAngleDeg) {
      bestAngleDeg = angleDeg;
      bestCity = city;
    }
  }

  return bestCity;
}

interface PinEntry {
  city: CityTarget;
  unitDir: THREE.Vector3;
  holder: THREE.Group;
  dotMesh: THREE.Mesh;
  ringMesh: THREE.Mesh;
  hitMesh: THREE.Mesh;
}

/**
 * Interactive 3D city pin markers anchored to the rotating planet sphere.
 * Supports selection highlight, raycast picking, and oblate spheroid deformation.
 */
export class CityPinsOverlay {
  public readonly group: THREE.Group;

  private pins: PinEntry[] = [];
  private hitMeshes: THREE.Mesh[] = [];
  private selectedCityId: string | null = null;
  private oblateFlattening = 0.00335;

  // Shared geometries
  private dotGeom: THREE.SphereGeometry;
  private ringGeom: THREE.RingGeometry;
  private hitGeom: THREE.SphereGeometry;

  // Shared materials
  private defaultDotMat: THREE.MeshBasicMaterial;
  private selectedDotMat: THREE.MeshBasicMaterial;
  private defaultRingMat: THREE.MeshBasicMaterial;
  private selectedRingMat: THREE.MeshBasicMaterial;
  private hitMat: THREE.MeshBasicMaterial;

  // Pre-allocated scratch objects (zero per-frame allocations)
  private readonly scratchZAxis = new THREE.Vector3(0, 0, 1);
  private readonly scratchNormal = new THREE.Vector3();

  constructor(cities: CityTarget[] = WORLD_CITIES) {
    this.group = new THREE.Group();
    this.group.name = 'CityPinsOverlay';

    this.dotGeom = new THREE.SphereGeometry(0.0062, 10, 8);
    this.ringGeom = new THREE.RingGeometry(0.0095, 0.0135, 20);
    this.hitGeom = new THREE.SphereGeometry(0.022, 8, 6);

    this.defaultDotMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.92,
      depthTest: true,
    });
    this.selectedDotMat = new THREE.MeshBasicMaterial({
      color: '#fb923c',
      transparent: true,
      opacity: 1.0,
      depthTest: true,
    });
    this.defaultRingMat = new THREE.MeshBasicMaterial({
      color: '#7dd3fc',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    this.selectedRingMat = new THREE.MeshBasicMaterial({
      color: '#f97316',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    this.hitMat = new THREE.MeshBasicMaterial({
      visible: false,
    });

    for (let i = 0; i < cities.length; i++) {
      const city = cities[i];
      const [dx, dy, dz] = latLonToDir(city.lat, city.lon);
      const unitDir = new THREE.Vector3(dx, dy, dz).normalize();

      const holder = new THREE.Group();
      const dotMesh = new THREE.Mesh(this.dotGeom, this.defaultDotMat);
      const ringMesh = new THREE.Mesh(this.ringGeom, this.defaultRingMat);
      const hitMesh = new THREE.Mesh(this.hitGeom, this.hitMat);
      hitMesh.userData.city = city;
      dotMesh.userData.city = city;

      holder.add(dotMesh);
      holder.add(ringMesh);
      holder.add(hitMesh);

      this.group.add(holder);
      this.hitMeshes.push(hitMesh);
      this.pins.push({ city, unitDir, holder, dotMesh, ringMesh, hitMesh });
    }

    this.applySurfaceTransforms();
  }

  private applySurfaceTransforms(): void {
    const sx = 1.0 + this.oblateFlattening * 0.35;
    const sy = 1.0 - this.oblateFlattening * 0.65;
    const radiusPad = 1.008;

    for (let i = 0; i < this.pins.length; i++) {
      const pin = this.pins[i];
      const px = pin.unitDir.x * radiusPad * sx;
      const py = pin.unitDir.y * radiusPad * sy;
      const pz = pin.unitDir.z * radiusPad * sx;
      pin.holder.position.set(px, py, pz);

      this.scratchNormal.set(pin.unitDir.x / sx, pin.unitDir.y / sy, pin.unitDir.z / sx).normalize();
      pin.holder.quaternion.setFromUnitVectors(this.scratchZAxis, this.scratchNormal);
    }
  }

  public setSelectedCity(id: string | null): void {
    this.selectedCityId = id;
    for (let i = 0; i < this.pins.length; i++) {
      const pin = this.pins[i];
      const isSelected = pin.city.id === id;
      pin.dotMesh.material = isSelected ? this.selectedDotMat : this.defaultDotMat;
      pin.ringMesh.material = isSelected ? this.selectedRingMat : this.defaultRingMat;
      const baseScale = isSelected ? 1.55 : 1.0;
      pin.holder.scale.setScalar(baseScale);
    }
  }

  public setVisible(visible: boolean): void {
    this.group.visible = visible;
  }

  public setOblateFlattening(f: number): void {
    const clamped = Math.max(0, Math.min(0.48, f));
    if (Math.abs(clamped - this.oblateFlattening) < 1e-5) return;
    this.oblateFlattening = clamped;
    this.applySurfaceTransforms();
  }

  public update(timeSec: number): void {
    if (!this.group.visible) return;
    const pulse = 1.0 + 0.2 * Math.sin(timeSec * 4.5);
    for (let i = 0; i < this.pins.length; i++) {
      const pin = this.pins[i];
      if (pin.city.id === this.selectedCityId) {
        pin.ringMesh.scale.setScalar(pulse * 1.25);
      } else {
        pin.ringMesh.scale.setScalar(1.0);
      }
    }
  }

  public raycastCityPin(raycaster: THREE.Raycaster): CityTarget | null {
    if (!this.group.visible) return null;
    const hits = raycaster.intersectObjects(this.hitMeshes, false);
    if (hits.length === 0) return null;
    const city = hits[0].object.userData.city as CityTarget | undefined;
    return city ?? null;
  }

  public dispose(): void {
    this.dotGeom.dispose();
    this.ringGeom.dispose();
    this.hitGeom.dispose();
    this.defaultDotMat.dispose();
    this.selectedDotMat.dispose();
    this.defaultRingMat.dispose();
    this.selectedRingMat.dispose();
    this.hitMat.dispose();
  }
}
