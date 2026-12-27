import { IMPACTOR_COMPOSITIONS, PLANET_PRESETS } from '../config/presets';
import { ImpactorCompositionId } from '../types/simulation';
import {
  ExoticImpactMetrics,
  ImpactorClass,
  KineticSubType,
  V2ImpactParameters,
} from '../types/v2Contracts';
import { computeImpactMetrics } from './impactPhysics';
import { classifyTerrainAtLatLon } from './terrainSampler';

const G = 6.6743e-11;
const C_LIGHT_MS = 299_792_458;
const JOULES_PER_MEGATON = 4.184e15;
const JOULES_PER_GIGATON = 4.184e18;
const TUNGSTEN_DENSITY_KG_M3 = 19_250;
const ROGUE_ROCKET_BULK_DENSITY_KG_M3 = 1_150;

export interface ImpactorClassDefaults {
  impactorClass: ImpactorClass;
  kineticSubType: KineticSubType;
  label: string;
  badgeText: string;
  description: string;
  diameterMeters: number;
  velocityKms: number;
  compositionId: ImpactorCompositionId;
  entryAngleDeg: number;
  relativisticBeta: number;
  rocheBodyDensityKgM3: number;
}

/**
 * Computes the fluid Roche limit d ≈ 2.44 * R * (rho_M / rho_m)^(1/3).
 * Inside this distance, tidal forces of the primary body exceed the
 * self-gravity holding the secondary body together.
 */
export function computeRocheLimitKm(
  primaryRadiusKm: number,
  primaryDensityKgM3: number,
  secondaryDensityKgM3: number
): number {
  const r = Math.max(1, primaryRadiusKm);
  const rhoM = Math.max(1, primaryDensityKgM3);
  const rhom = Math.max(1, secondaryDensityKgM3);
  return 2.44 * r * Math.cbrt(rhoM / rhom);
}

/**
 * Returns recommended physical defaults, description, and UI badge metadata
 * for each v2.0 impactor class (and kinetic sub-type).
 */
export function getImpactorClassDefaults(
  cls: ImpactorClass,
  kineticSubType: KineticSubType = 'tungsten_rod'
): ImpactorClassDefaults {
  switch (cls) {
    case 'comet':
      return {
        impactorClass: 'comet',
        kineticSubType,
        label: 'Volatile Ice Comet',
        badgeText: 'SUBLIMATING COMA',
        description:
          'Porous cryogenic nucleus trailing twin ionized cyan plasma and amber dust tails. High atmospheric airburst & vapor yield.',
        diameterMeters: 4_500,
        velocityKms: 52,
        compositionId: 'ice',
        entryAngleDeg: 48,
        relativisticBeta: 0.00017,
        rocheBodyDensityKgM3: 600,
      };
    case 'relativistic_needle':
      return {
        impactorClass: 'relativistic_needle',
        kineticSubType,
        label: 'Relativistic Sewing Needle',
        badgeText: '0.9999c CHERENKOV',
        description:
          'Hyper-dense tungsten needle accelerated to 0.9999c (γ ≈ 70.7). Triggers atmospheric nuclear fusion and a blinding Cherenkov shock column.',
        diameterMeters: 4,
        velocityKms: 299_762,
        compositionId: 'iron',
        entryAngleDeg: 75,
        relativisticBeta: 0.9999,
        rocheBodyDensityKgM3: TUNGSTEN_DENSITY_KG_M3,
      };
    case 'kinetic_rod':
      if (kineticSubType === 'rogue_rocket') {
        return {
          impactorClass: 'kinetic_rod',
          kineticSubType: 'rogue_rocket',
          label: 'Rogue Heavy Rocket',
          badgeText: 'ORBITAL BOOSTER',
          description:
            'Multi-stage orbital launch vehicle de-orbiting under full thrust. Combines hypervelocity kinetic impact with cryogenic propellant detonation.',
          diameterMeters: 18,
          velocityKms: 14.5,
          compositionId: 'iron',
          entryAngleDeg: 55,
          relativisticBeta: 0.00005,
          rocheBodyDensityKgM3: ROGUE_ROCKET_BULK_DENSITY_KG_M3,
        };
      }
      return {
        impactorClass: 'kinetic_rod',
        kineticSubType: 'tungsten_rod',
        label: 'Kinetic Rod ("Rods from God")',
        badgeText: 'MACH-35 PENETRATOR',
        description:
          'Fluted solid tungsten orbital kinetic penetrator (19,250 kg/m³). Zero airburst; slices cleanly through atmosphere for deep crustal seismic shock.',
        diameterMeters: 12,
        velocityKms: 12.2,
        compositionId: 'iron',
        entryAngleDeg: 82,
        relativisticBeta: 0.00004,
        rocheBodyDensityKgM3: TUNGSTEN_DENSITY_KG_M3,
      };
    case 'rogue_planet_roche':
      return {
        impactorClass: 'rogue_planet_roche',
        kineticSubType,
        label: 'Rogue Moon / Planetoid',
        badgeText: 'ROCHE COLLAPSE',
        description:
          'Spiraling planetary body crossing Earth’s fluid Roche limit (~2.89 R⊕), shearing into a fiery accretion ring of 3,200 molten fragments before raining global fire.',
        diameterMeters: 3_474_000,
        velocityKms: 18.5,
        compositionId: 'stony',
        entryAngleDeg: 28,
        relativisticBeta: 0.00006,
        rocheBodyDensityKgM3: 3_340,
      };
    case 'asteroid':
    default:
      return {
        impactorClass: 'asteroid',
        kineticSubType,
        label: 'Volcanic Stony/Iron Asteroid',
        badgeText: 'HYPERVELOCITY BOLIDE',
        description:
          'Craggy fissured planetary impactor with molten leading-edge ablation and hypersonic bow-shock plasma cone.',
        diameterMeters: 10_000,
        velocityKms: 20,
        compositionId: 'stony',
        entryAngleDeg: 58,
        relativisticBeta: 0.00007,
        rocheBodyDensityKgM3: 3_000,
      };
  }
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/**
 * Computes extended v2.0 physical telemetry across classical, kinetic-penetrator,
 * relativistic (E_k = (γ - 1) m c²), and Roche-limit breakup regimes.
 */
export function computeExoticImpactMetrics(params: V2ImpactParameters): ExoticImpactMetrics {
  const planet = PLANET_PRESETS[params.planetId];
  const comp = IMPACTOR_COMPOSITIONS[params.compositionId];
  const planetRadiusM = planet.radiusKm * 1000;
  const planetVolumeM3 = (4 / 3) * Math.PI * Math.pow(planetRadiusM, 3);
  const primaryDensityKgM3 = planet.massKg / planetVolumeM3;
  const uBind = (3 * G * planet.massKg * planet.massKg) / (5 * planetRadiusM);
  const targetTerrain = classifyTerrainAtLatLon(params.targetLat, params.targetLon, planet);

  if (params.impactorClass === 'asteroid') {
    const base = computeImpactMetrics(params);
    const rocheLimitKm = computeRocheLimitKm(
      planet.radiusKm,
      primaryDensityKgM3,
      comp.densityKgM3
    );
    return {
      ...base,
      impactorClass: 'asteroid',
      isRelativistic: false,
      relativisticBeta: clamp((params.velocityKms * 1000) / C_LIGHT_MS, 0, 0.99999),
      lorentzGamma: 1.0,
      cherenkovYieldFactor: 0,
      rocheLimitKm,
      rocheBreakupTriggered: false,
    };
  }

  if (params.impactorClass === 'comet') {
    // Comets use volatile ice density & porous tensile strength for authentic airburst/sublimation physics
    const cometParams: V2ImpactParameters = {
      ...params,
      compositionId: 'ice',
    };
    const base = computeImpactMetrics(cometParams);
    const iceComp = IMPACTOR_COMPOSITIONS.ice;
    const rocheLimitKm = computeRocheLimitKm(
      planet.radiusKm,
      primaryDensityKgM3,
      iceComp.densityKgM3
    );
    // Volatile sublimation boosts optical fireball & global aerosol/water-vapor forcing slightly
    const thermalBoost = 1.18;
    return {
      ...base,
      fireballRadiusKm: Math.min(planet.radiusKm * 1.5, base.fireballRadiusKm * thermalBoost),
      thermalRadiationRadiusKm: base.thermalRadiationRadiusKm * thermalBoost,
      globalTempDropC: Math.min(35, base.globalTempDropC * 1.12),
      impactorClass: 'comet',
      isRelativistic: false,
      relativisticBeta: clamp((params.velocityKms * 1000) / C_LIGHT_MS, 0, 0.99999),
      lorentzGamma: 1.0,
      cherenkovYieldFactor: 0,
      rocheLimitKm,
      rocheBreakupTriggered: false,
    };
  }

  if (params.impactorClass === 'relativistic_needle') {
    const beta = clamp(params.relativisticBeta || 0.9999, 0.1, 0.99999);
    const gamma = 1 / Math.sqrt(1 - beta * beta);

    const diameterM = Math.max(0.1, params.diameterMeters);
    const radiusM = diameterM * 0.5;
    const needleLengthM = diameterM * 20;
    const needleVolumeM3 = Math.PI * radiusM * radiusM * needleLengthM;
    const needleDensity =
      params.compositionId === 'neutron'
        ? IMPACTOR_COMPOSITIONS.neutron.densityKgM3
        : TUNGSTEN_DENSITY_KG_M3;
    const massKg = needleVolumeM3 * needleDensity;

    // True relativistic kinetic energy: E_k = (gamma - 1) * m * c^2
    const kineticEnergyJoules = (gamma - 1) * massKg * C_LIGHT_MS * C_LIGHT_MS;
    const energyMegatonsTNT = kineticEnergyJoules / JOULES_PER_MEGATON;
    const energyGigatonsTNT = kineticEnergyJoules / JOULES_PER_GIGATON;

    const gravitationalBindingRatio = kineticEnergyJoules / uBind;
    const isPlanetaryShatter = gravitationalBindingRatio >= 0.08;

    // Cherenkov / atmospheric nuclear fusion yield factor (scales with Lorentz gamma & atmospheric density)
    const cherenkovYieldFactor = clamp(
      Math.log10(Math.max(1.01, gamma)) * 22 * (0.2 + planet.atmosphereDensity) * beta * beta,
      0.5,
      120
    );

    const thetaRad = (clamp(params.entryAngleDeg, 10, 90) * Math.PI) / 180;
    const sinTheta = Math.sin(thetaRad);
    const targetDensity = targetTerrain === 'OCEAN' ? 1500 : 2750;
    const g = planet.surfaceGravity;

    // Thermonuclear shock-column crater scaling from relativistic energy deposition
    const maxVisualCraterKm = planet.radiusKm * 2.2;
    const energyScaledDiameterM =
      0.018 * Math.pow(kineticEnergyJoules / (targetDensity * g), 1 / 3.4) * Math.pow(sinTheta, 1 / 3);
    const transientCraterKm = Math.min(maxVisualCraterKm * 0.85, energyScaledDiameterM / 1000);
    const transitionDiameterKm = 3.2 * (9.80665 / g);
    const isComplexCrater = transientCraterKm >= transitionDiameterKm / 1.25;
    const finalCraterKm = Math.min(
      maxVisualCraterKm,
      isComplexCrater
        ? (1.17 * Math.pow(transientCraterKm, 1.13)) / Math.pow(transitionDiameterKm, 0.13)
        : 1.25 * transientCraterKm
    );
    const craterDepthKm = isComplexCrater
      ? Math.min(planet.radiusKm * 0.28, 0.45 * Math.pow(Math.max(finalCraterKm, 1), 0.35))
      : Math.min(planet.radiusKm * 0.22, 0.26 * finalCraterKm);

    const richterMagnitudeMw = Math.max(1.5, 0.67 * Math.log10(kineticEnergyJoules) - 5.87);
    const fireballRadiusKm = Math.min(
      planet.radiusKm * 1.6,
      (0.0024 * Math.pow(kineticEnergyJoules, 1 / 3)) / 1000
    );
    const thermalRadiationRadiusKm = fireballRadiusKm * 5.6;

    let vaporizedOceanMassKg = 0;
    let tsunamiInitialHeightM = 0;
    if (planet.hasOcean && targetTerrain === 'OCEAN') {
      const coupledEnergy = kineticEnergyJoules * 0.22;
      vaporizedOceanMassKg = Math.min(1.37e21, coupledEnergy / 2.55e6);
      tsunamiInitialHeightM = Math.min(5000, Math.pow(energyMegatonsTNT, 0.28) * 20);
    }

    const craterVolKm3 = (Math.PI / 12) * Math.pow(transientCraterKm, 2) * Math.max(craterDepthKm, 0.05);
    const ejectaMassKg = craterVolKm3 * 1e9 * 2650 * 0.55;
    const peakEjectaVelocityKms = clamp(beta * (C_LIGHT_MS / 1000) * 0.08, 15, 2400);

    const logMt = Math.log10(Math.max(1, energyMegatonsTNT));
    const globalTempDropC =
      planet.atmosphereDensity > 0.05 && logMt > 3.5
        ? Math.min(35.0, Math.pow(Math.max(0, logMt - 3.5), 1.45) * 1.2)
        : 0;
    const impactWinterYears = globalTempDropC > 0.5 ? Math.round(globalTempDropC * 0.85 * 10) / 10 : 0;
    const antipodalFocusIntensity = clamp((richterMagnitudeMw - 6.8) / 4.2, 0, 1);

    const rocheLimitKm = computeRocheLimitKm(planet.radiusKm, primaryDensityKgM3, needleDensity);

    return {
      massKg,
      kineticEnergyJoules,
      energyMegatonsTNT,
      energyGigatonsTNT,
      gravitationalBindingRatio,
      isPlanetaryShatter,
      isAirburst: false,
      airburstAltitudeKm: 0,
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
      impactorClass: 'relativistic_needle',
      isRelativistic: true,
      relativisticBeta: beta,
      lorentzGamma: gamma,
      cherenkovYieldFactor,
      rocheLimitKm,
      rocheBreakupTriggered: false,
    };
  }

  if (params.impactorClass === 'kinetic_rod') {
    const isRocket = params.kineticSubType === 'rogue_rocket';
    const diameterM = Math.max(0.5, params.diameterMeters);
    const radiusM = diameterM * 0.5;
    const aspectRatio = isRocket ? 10 : 12;
    const densityKgM3 = isRocket ? ROGUE_ROCKET_BULK_DENSITY_KG_M3 : TUNGSTEN_DENSITY_KG_M3;
    const volumeM3 = Math.PI * radiusM * radiusM * (diameterM * aspectRatio);
    const massKg = volumeM3 * densityKgM3;

    const vMs = Math.max(1000, params.velocityKms * 1000);
    // Unspent cryogenic/hypergolic propellant detonation bonus for Rogue Rocket (~12 MJ/kg for 55% propellant fraction)
    const propellantEnergyJ = isRocket ? massKg * 0.55 * 1.2e7 : 0;
    const kineticEnergyJoules = 0.5 * massKg * vMs * vMs + propellantEnergyJ;
    const energyMegatonsTNT = kineticEnergyJoules / JOULES_PER_MEGATON;
    const energyGigatonsTNT = kineticEnergyJoules / JOULES_PER_GIGATON;

    const gravitationalBindingRatio = kineticEnergyJoules / uBind;
    const isPlanetaryShatter = gravitationalBindingRatio >= 0.08;

    const thetaRad = (clamp(params.entryAngleDeg, 10, 90) * Math.PI) / 180;
    const sinTheta = Math.sin(thetaRad);

    // Solid tungsten penetrators have zero airburst; rockets only airburst if narrow & slow in dense atmosphere
    let isAirburst = false;
    let airburstAltitudeKm = 0;
    let surfaceVelocityMs = vMs;

    if (isRocket && planet.atmosphereDensity > 0.05 && diameterM < 25) {
      const rhoAtm0 = 1.225 * planet.atmosphereDensity;
      const H = Math.max(1000, planet.atmosphereScaleHeightKm * 1000);
      const yieldPa = 2.8e6; // Rocket fuselage structural buckling pressure
      const pSurf = rhoAtm0 * vMs * vMs;
      if (pSurf > yieldPa && vMs > 18_000) {
        isAirburst = true;
        airburstAltitudeKm = clamp((H * Math.log(pSurf / yieldPa)) / 1000 * 0.55, 2.0, 42.0);
        surfaceVelocityMs = vMs * 0.4;
      }
    } else if (!isRocket && planet.atmosphereDensity > 0.02) {
      // Minimal aerodynamic drag on slender high-sectional-density tungsten rod
      const rhoAtm0 = 1.225 * planet.atmosphereDensity;
      const H = Math.max(1000, planet.atmosphereScaleHeightKm * 1000);
      const dragExp = (0.35 * rhoAtm0 * H) / (densityKgM3 * diameterM * aspectRatio * sinTheta);
      surfaceVelocityMs = vMs * Math.exp(-Math.min(dragExp, 0.25));
    }

    const targetDensity = targetTerrain === 'OCEAN' && diameterM < 1000 ? 1500 : 2750;
    const g = planet.surfaceGravity;
    // Effective spherical diameter for cratering equivalence, scaled by high-Mach penetrator depth coupling
    const equivSphereD = Math.cbrt((6 * volumeM3) / Math.PI);

    let transientCraterM = 0;
    if (!isAirburst) {
      transientCraterM =
        1.161 *
        Math.pow(densityKgM3 / targetDensity, 1 / 3) *
        Math.pow(equivSphereD, 0.78) *
        Math.pow(surfaceVelocityMs, 0.44) *
        Math.pow(g, -0.22) *
        Math.pow(sinTheta, 1 / 3);
    }

    const transitionDiameterM = 3200 * (9.80665 / g);
    const isComplexCrater = !isAirburst && transientCraterM >= transitionDiameterM / 1.25;
    let finalCraterM = 0;
    if (!isAirburst) {
      finalCraterM = isComplexCrater
        ? (1.17 * Math.pow(transientCraterM, 1.13)) / Math.pow(transitionDiameterM, 0.13)
        : 1.25 * transientCraterM;
    }

    const maxVisualCraterKm = planet.radiusKm * 2.2;
    const finalCraterKm = Math.min(finalCraterM / 1000, maxVisualCraterKm);
    const transientCraterKm = Math.min(transientCraterM / 1000, maxVisualCraterKm * 0.85);

    // High-Mach tungsten penetrator excavates deeper vertical shaft before shock decoupling
    const depthMultiplier = isRocket ? 1.05 : 1.55;
    const craterDepthKm = isAirburst
      ? 0
      : (isComplexCrater
          ? Math.min(planet.radiusKm * 0.25, 0.4 * Math.pow(Math.max(finalCraterKm, 1), 0.35))
          : Math.min(planet.radiusKm * 0.2, 0.22 * finalCraterKm)) * depthMultiplier;

    const seismicBonus = isRocket ? 0.05 : 0.35;
    const richterMagnitudeMw = Math.max(
      1.5,
      0.67 * Math.log10(kineticEnergyJoules) - 5.87 + seismicBonus
    );
    const fireballRadiusKm = Math.min(
      planet.radiusKm * 1.5,
      (0.002 * Math.pow(kineticEnergyJoules, 1 / 3)) / 1000
    );
    const thermalRadiationRadiusKm = fireballRadiusKm * (isRocket ? 5.2 : 4.1);

    let vaporizedOceanMassKg = 0;
    let tsunamiInitialHeightM = 0;
    if (planet.hasOcean && targetTerrain === 'OCEAN' && !isAirburst) {
      vaporizedOceanMassKg = Math.min(1.37e21, (kineticEnergyJoules * 0.15) / 2.55e6);
      tsunamiInitialHeightM = Math.min(4500, Math.pow(energyMegatonsTNT, 0.28) * 16);
    }

    const craterVolKm3 = (Math.PI / 12) * Math.pow(transientCraterKm, 2) * Math.max(craterDepthKm, 0.02);
    const ejectaMassKg = isAirburst ? massKg * 0.15 : craterVolKm3 * 1e9 * 2650 * 0.45;
    const peakEjectaVelocityKms = Math.min(
      params.velocityKms * 0.9,
      Math.max(1.0, params.velocityKms * 0.38)
    );

    const logMt = Math.log10(Math.max(1, energyMegatonsTNT));
    const globalTempDropC =
      planet.atmosphereDensity > 0.05 && logMt > 3.5
        ? Math.min(35.0, Math.pow(Math.max(0, logMt - 3.5), 1.45) * 1.1)
        : 0;
    const impactWinterYears = globalTempDropC > 0.5 ? Math.round(globalTempDropC * 0.85 * 10) / 10 : 0;
    const antipodalFocusIntensity = clamp((richterMagnitudeMw - 6.8) / 4.2, 0, 1);

    const rocheLimitKm = computeRocheLimitKm(planet.radiusKm, primaryDensityKgM3, densityKgM3);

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
      impactorClass: 'kinetic_rod',
      isRelativistic: false,
      relativisticBeta: clamp(vMs / C_LIGHT_MS, 0, 0.99999),
      lorentzGamma: 1.0,
      cherenkovYieldFactor: 0,
      rocheLimitKm,
      rocheBreakupTriggered: false,
    };
  }

  // 'rogue_planet_roche': Rogue planetoid / moon spiraling through Roche limit
  const secondaryDensity = Math.max(400, params.rocheBodyDensityKgM3 || 3340);
  const rocheLimitKm = computeRocheLimitKm(planet.radiusKm, primaryDensityKgM3, secondaryDensity);
  const rocheBreakupTriggered = rocheLimitKm > planet.radiusKm * 1.04;

  const diameterM = Math.max(50_000, params.diameterMeters);
  const radiusM = diameterM * 0.5;
  const volumeM3 = (4 / 3) * Math.PI * Math.pow(radiusM, 3);
  const massKg = volumeM3 * secondaryDensity;

  // Infall speed is at least planetary escape velocity when captured in spiral collapse
  const effectiveVelKms = Math.max(planet.escapeVelocityKms, params.velocityKms);
  const vMs = effectiveVelKms * 1000;

  // Multi-fragment orbital & gravitational energy across the collapse cascade
  const kineticEnergyJoules = 0.5 * massKg * vMs * vMs;
  const energyMegatonsTNT = kineticEnergyJoules / JOULES_PER_MEGATON;
  const energyGigatonsTNT = kineticEnergyJoules / JOULES_PER_GIGATON;

  const gravitationalBindingRatio = kineticEnergyJoules / uBind;
  const isPlanetaryShatter = gravitationalBindingRatio >= 0.08;

  const maxVisualCraterKm = planet.radiusKm * 2.2;
  const g = planet.surfaceGravity;
  const thetaRad = (clamp(params.entryAngleDeg, 10, 90) * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad);

  // Distributed ring bombardment covers a massive equatorial/inclined swath
  const rawCraterKm =
    (1.161 *
      Math.pow(secondaryDensity / 2750, 1 / 3) *
      Math.pow(diameterM, 0.78) *
      Math.pow(vMs, 0.44) *
      Math.pow(g, -0.22) *
      Math.pow(sinTheta, 1 / 3)) /
    1000;
  const transientCraterKm = Math.min(maxVisualCraterKm * 0.85, rawCraterKm);
  const finalCraterKm = Math.min(maxVisualCraterKm, transientCraterKm * 1.35);
  const craterDepthKm = Math.min(planet.radiusKm * 0.3, 0.42 * Math.pow(Math.max(finalCraterKm, 1), 0.35));

  const richterMagnitudeMw = Math.max(1.5, 0.67 * Math.log10(kineticEnergyJoules) - 5.87);
  const fireballRadiusKm = Math.min(
    planet.radiusKm * 1.8,
    (0.002 * Math.pow(kineticEnergyJoules, 1 / 3)) / 1000
  );
  const thermalRadiationRadiusKm = fireballRadiusKm * 5.0;

  const vaporizedOceanMassKg = planet.hasOcean
    ? Math.min(1.37e21, (kineticEnergyJoules * 0.25) / 2.55e6)
    : 0;
  const tsunamiInitialHeightM = planet.hasOcean
    ? Math.min(5000, Math.pow(energyMegatonsTNT, 0.28) * 22)
    : 0;

  const craterVolKm3 = (Math.PI / 12) * Math.pow(transientCraterKm, 2) * Math.max(craterDepthKm, 1);
  const ejectaMassKg = craterVolKm3 * 1e9 * 2650 * 0.65;
  const peakEjectaVelocityKms = Math.min(effectiveVelKms * 0.95, Math.max(4.0, effectiveVelKms * 0.52));

  const logMt = Math.log10(Math.max(1, energyMegatonsTNT));
  const globalTempDropC =
    planet.atmosphereDensity > 0.05 && logMt > 3.5
      ? Math.min(35.0, Math.pow(Math.max(0, logMt - 3.5), 1.45) * 1.25)
      : 0;
  const impactWinterYears = globalTempDropC > 0.5 ? Math.round(globalTempDropC * 0.85 * 10) / 10 : 0;
  const antipodalFocusIntensity = clamp((richterMagnitudeMw - 6.8) / 4.2, 0, 1);

  return {
    massKg,
    kineticEnergyJoules,
    energyMegatonsTNT,
    energyGigatonsTNT,
    gravitationalBindingRatio,
    isPlanetaryShatter,
    isAirburst: false,
    airburstAltitudeKm: 0,
    transientCraterKm,
    finalCraterKm,
    craterDepthKm,
    isComplexCrater: true,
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
    impactorClass: 'rogue_planet_roche',
    isRelativistic: false,
    relativisticBeta: clamp(vMs / C_LIGHT_MS, 0, 0.99999),
    lorentzGamma: 1.0,
    cherenkovYieldFactor: 0,
    rocheLimitKm,
    rocheBreakupTriggered,
  };
}
