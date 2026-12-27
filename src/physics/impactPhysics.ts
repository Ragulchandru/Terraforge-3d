import { IMPACTOR_COMPOSITIONS, PLANET_PRESETS } from '../config/presets';
import { ImpactMetrics, ImpactParameters } from '../types/simulation';
import { classifyTerrainAtLatLon } from './terrainSampler';

const G = 6.6743e-11;
const JOULES_PER_MEGATON = 4.184e15;
const JOULES_PER_GIGATON = 4.184e18;

/**
 * Computes physically grounded impact telemetry using Collins–Melosh–Marcus (2005)
 * and Holsapple–Housen (2007) planetary cratering & atmospheric breakup scaling laws.
 */
export function computeImpactMetrics(params: ImpactParameters): ImpactMetrics {
  const planet = PLANET_PRESETS[params.planetId];
  const comp = IMPACTOR_COMPOSITIONS[params.compositionId];

  const diameterM = Math.max(1, params.diameterMeters);
  const radiusM = diameterM * 0.5;
  const volumeM3 = (4 / 3) * Math.PI * Math.pow(radiusM, 3);
  const massKg = volumeM3 * comp.densityKgM3;

  const vMs = Math.max(1000, params.velocityKms * 1000);
  const kineticEnergyJoules = 0.5 * massKg * vMs * vMs;
  const energyMegatonsTNT = kineticEnergyJoules / JOULES_PER_MEGATON;
  const energyGigatonsTNT = kineticEnergyJoules / JOULES_PER_GIGATON;

  const planetRadiusM = planet.radiusKm * 1000;
  const uBind = (3 * G * planet.massKg * planet.massKg) / (5 * planetRadiusM);
  const gravitationalBindingRatio = kineticEnergyJoules / uBind;
  const isPlanetaryShatter = gravitationalBindingRatio >= 0.08;

  const thetaRad = (Math.max(10, Math.min(90, params.entryAngleDeg)) * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad);

  const targetTerrain = classifyTerrainAtLatLon(params.targetLat, params.targetLon, planet);

  // Atmospheric breakup / airburst physics (Collins–Melosh–Marcus 2005)
  let isAirburst = false;
  let airburstAltitudeKm = 0;
  let surfaceVelocityMs = vMs;

  if (planet.atmosphereDensity > 0.02) {
    const rhoAtm0 = 1.225 * planet.atmosphereDensity; // kg/m^3
    const H = Math.max(1000, planet.atmosphereScaleHeightKm * 1000); // scale height m
    const yieldPa = comp.tensileStrengthMPa * 1e6;

    // Ram pressure P = rho0 * exp(-z/H) * v^2 = yieldPa => breakup altitude z*
    const pSurf = rhoAtm0 * vMs * vMs;
    if (pSurf > yieldPa) {
      const zBreakup = H * Math.log(pSurf / yieldPa);
      // Pancake dispersion factor I_f (Collins et al. Eq. 9)
      const If =
        (4.07 * 1.0 * yieldPa * H) /
        (comp.densityKgM3 * diameterM * vMs * vMs * sinTheta * sinTheta);

      // Small/weak bodies with high dispersion ratio airburst before hitting surface
      if (If > 0.85 && zBreakup > 1500 && diameterM < 450) {
        isAirburst = true;
        airburstAltitudeKm = Math.max(2.0, Math.min(65.0, (zBreakup / 1000) * 0.72));
        surfaceVelocityMs = vMs * 0.25;
      } else {
        // Atmospheric drag velocity attenuation for smaller bodies
        const dragExp = (3 * rhoAtm0 * H) / (4 * comp.densityKgM3 * diameterM * sinTheta);
        surfaceVelocityMs = vMs * Math.exp(-Math.min(dragExp, 1.5));
      }
    }
  }

  // Target crustal density (oceanic water ~1000 / crystalline crust ~2750 kg/m^3)
  const targetDensity = targetTerrain === 'OCEAN' && diameterM < 4000 ? 1500 : 2750;
  const g = planet.surfaceGravity;

  // Collins–Melosh–Marcus transient crater diameter (m)
  let transientCraterM = 0;
  if (!isAirburst) {
    transientCraterM =
      1.161 *
      Math.pow(comp.densityKgM3 / targetDensity, 1 / 3) *
      Math.pow(diameterM, 0.78) *
      Math.pow(surfaceVelocityMs, 0.44) *
      Math.pow(g, -0.22) *
      Math.pow(sinTheta, 1 / 3);
  }

  // Simple-to-complex transition diameter scales inversely with gravity (Earth ~ 3.2 km)
  const transitionDiameterM = 3200 * (9.80665 / g);
  const isComplexCrater = !isAirburst && transientCraterM >= transitionDiameterM / 1.25;

  let finalCraterM = 0;
  if (!isAirburst) {
    if (!isComplexCrater) {
      finalCraterM = 1.25 * transientCraterM;
    } else {
      finalCraterM = (1.17 * Math.pow(transientCraterM, 1.13)) / Math.pow(transitionDiameterM, 0.13);
    }
  }

  // Clamp physical crater width to planet circumference for mega-impacts
  const maxVisualCraterKm = planet.radiusKm * 2.2;
  const finalCraterKm = Math.min(finalCraterM / 1000, maxVisualCraterKm);
  const transientCraterKm = Math.min(transientCraterM / 1000, maxVisualCraterKm * 0.85);

  const craterDepthKm = isAirburst
    ? 0
    : isComplexCrater
      ? Math.min(planet.radiusKm * 0.25, 0.4 * Math.pow(Math.max(finalCraterKm, 1), 0.35))
      : Math.min(planet.radiusKm * 0.2, 0.22 * finalCraterKm);

  // Seismic moment magnitude Mw (Collins et al. 2005)
  const richterMagnitudeMw = Math.max(1.5, 0.67 * Math.log10(kineticEnergyJoules) - 5.87);

  // Fireball & Thermal Radiation Radius (Collins et al. Eq. 27)
  const fireballRadiusKm = Math.min(planet.radiusKm * 1.5, (0.002 * Math.pow(kineticEnergyJoules, 1 / 3)) / 1000);
  const thermalRadiationRadiusKm = fireballRadiusKm * 4.8;

  // Ocean vaporization
  let vaporizedOceanMassKg = 0;
  let tsunamiInitialHeightM = 0;
  if (planet.hasOcean && targetTerrain === 'OCEAN' && !isAirburst) {
    // ~15% of impact energy couples into latent heat of vaporization (2.26e6 J/kg + sensible heat)
    const latentTotal = 2.55e6;
    const coupledEnergy = kineticEnergyJoules * 0.16;
    // Cap at Earth's total ocean mass ~1.37e21 kg
    vaporizedOceanMassKg = Math.min(1.37e21, coupledEnergy / latentTotal);
    tsunamiInitialHeightM = Math.min(4500, Math.pow(energyMegatonsTNT, 0.28) * 18);
  }

  // Ejecta mass & peak launch speed
  const craterVolKm3 = (Math.PI / 12) * Math.pow(transientCraterKm, 2) * Math.max(craterDepthKm, 0.05);
  const ejectaMassKg = isAirburst ? massKg * 0.1 : craterVolKm3 * 1e9 * 2650 * 0.45;
  const peakEjectaVelocityKms = Math.min(
    params.velocityKms * 0.95,
    Math.max(1.2, params.velocityKms * 0.42 * (isAirburst ? 0.2 : 1.0))
  );

  // Global Impact Winter cooling from stratospheric dust & sulfate aerosols
  // Calibrated so Chicxulub (~1e8 Mt) yields ~10-14 °C cooling
  const logMt = Math.log10(Math.max(1, energyMegatonsTNT));
  const globalTempDropC =
    planet.atmosphereDensity > 0.05 && logMt > 3.5
      ? Math.min(35.0, Math.pow(Math.max(0, logMt - 3.5), 1.45) * 1.15)
      : 0;
  const impactWinterYears = globalTempDropC > 0.5 ? Math.round(globalTempDropC * 0.85 * 10) / 10 : 0;

  // Antipodal seismic focus intensity (0..1)
  const antipodalFocusIntensity = Math.min(1, Math.max(0, (richterMagnitudeMw - 6.8) / 4.2));

  return {
    massKg,
    kineticEnergyJoules,
    energyMegatonsTNT,
    energyGigatonsTNT,
    gravitationalBindingRatio,
    isPlanetaryShatter,
    isAirburst,
    airburstAltitudeKm,
    transientCraterKm,
    finalCraterKm,
    craterDepthKm,
    isComplexCrater,
    richterMagnitudeMw,
    fireballRadiusKm,
    thermalRadiationRadiusKm,
    vaporizedOceanMassKg,
    ejectaMassKg,
    peakEjectaVelocityKms,
    globalTempDropC,
    impactWinterYears,
    tsunamiInitialHeightM,
    antipodalFocusIntensity,
    targetTerrain,
  };
}

export function formatSciEnergy(megatons: number): string {
  if (megatons < 0.001) return `${(megatons * 1000).toFixed(2)} kt TNT`;
  if (megatons < 1000) return `${megatons.toFixed(1)} Mt TNT`;
  if (megatons < 1e6) return `${(megatons / 1000).toFixed(2)} Gt TNT`;
  if (megatons < 1e9) return `${(megatons / 1e6).toFixed(2)} Tt TNT`;
  return `${(megatons / 1e9).toFixed(2)} Pt TNT`;
}

export function formatSciNumber(n: number, unit = ''): string {
  if (n === 0) return `0 ${unit}`.trim();
  if (n >= 1e6 || n < 0.01) return `${n.toExponential(2)} ${unit}`.trim();
  return `${n.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${unit}`.trim();
}
