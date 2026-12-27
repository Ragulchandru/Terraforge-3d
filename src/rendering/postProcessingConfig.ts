import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ChromaticAberrationShader } from '../shaders/chromaticPass';
import type { QualityTier } from '../types/simulation';
import type { PostProcessingHandles } from '../types/v2Contracts';

const BASE_EXPOSURE = 1.05;
const MIN_FLASH_EXPOSURE = 0.58;
const BASE_BLOOM_THRESHOLD = 0.88;
const BASE_BLOOM_STRENGTH = 0.52;
const BASE_BLOOM_RADIUS = 0.42;

const QUALITY_BLOOM_STRENGTH: Record<QualityTier, number> = {
  balanced: 0.46,
  high: 0.52,
  ultra: 0.58,
};

/**
 * Creates the HDR HalfFloat EffectComposer post-processing pipeline with
 * anti-whiteout UnrealBloom tuning, chromatic shockwave pass, and ACES OutputPass.
 */
export function createPostProcessingPipeline(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  width: number,
  height: number,
  qualityTier: QualityTier
): PostProcessingHandles {
  const safeW = Math.max(1, Math.floor(width));
  const safeH = Math.max(1, Math.floor(height));

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = BASE_EXPOSURE;

  const renderTarget = new THREE.WebGLRenderTarget(safeW, safeH, {
    type: THREE.HalfFloatType,
    samples: 0,
  });

  const composer = new EffectComposer(renderer, renderTarget);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const resolution = new THREE.Vector2(safeW, safeH);
  const bloomPass = new UnrealBloomPass(
    resolution,
    QUALITY_BLOOM_STRENGTH[qualityTier] ?? BASE_BLOOM_STRENGTH,
    BASE_BLOOM_RADIUS,
    BASE_BLOOM_THRESHOLD
  );
  composer.addPass(bloomPass);

  const chromaticPass = new ShaderPass(ChromaticAberrationShader);
  composer.addPass(chromaticPass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  let currentExposure = BASE_EXPOSURE;
  let currentStrength = QUALITY_BLOOM_STRENGTH[qualityTier] ?? BASE_BLOOM_STRENGTH;
  let currentThreshold = BASE_BLOOM_THRESHOLD;

  const updateExposureAndBloom = (
    dt: number,
    flashBoost: number,
    activeGlowEnergy: number,
    tier: QualityTier
  ): void => {
    const clampedDt = Math.max(0.0001, Math.min(0.1, dt));
    const clampedFlash = Math.max(0, Math.min(2.5, flashBoost));
    const clampedGlow = Math.max(0, Math.min(2.0, activeGlowEnergy));

    // Combine transient impact flash + sustained plasma/magma glow energy
    const flashSignal = Math.min(1.0, clampedFlash * 0.72 + clampedGlow * 0.28);
    const targetExposure = BASE_EXPOSURE - flashSignal * (BASE_EXPOSURE - MIN_FLASH_EXPOSURE);

    // Fast iris contraction on bright flash, smooth pupil recovery afterwards
    const rate = targetExposure < currentExposure ? 14.0 : 2.6;
    const alpha = 1.0 - Math.exp(-clampedDt * rate);
    currentExposure += (targetExposure - currentExposure) * alpha;
    renderer.toneMappingExposure = Math.max(
      MIN_FLASH_EXPOSURE,
      Math.min(BASE_EXPOSURE + 0.05, currentExposure)
    );

    // Keep bloom strength strictly within [0.45, 0.65] and lift threshold slightly on flash
    const baseStrength = QUALITY_BLOOM_STRENGTH[tier] ?? BASE_BLOOM_STRENGTH;
    const targetStrength = Math.max(
      0.45,
      Math.min(0.65, baseStrength + clampedGlow * 0.07 - clampedFlash * 0.06)
    );
    const targetThreshold = Math.max(
      0.85,
      Math.min(0.95, BASE_BLOOM_THRESHOLD + flashSignal * 0.06)
    );

    const bloomAlpha = 1.0 - Math.exp(-clampedDt * 8.0);
    currentStrength += (targetStrength - currentStrength) * bloomAlpha;
    currentThreshold += (targetThreshold - currentThreshold) * bloomAlpha;

    bloomPass.strength = currentStrength;
    bloomPass.threshold = currentThreshold;
    bloomPass.radius = BASE_BLOOM_RADIUS;
  };

  const resize = (newWidth: number, newHeight: number): void => {
    const w = Math.max(1, Math.floor(newWidth));
    const h = Math.max(1, Math.floor(newHeight));
    composer.setSize(w, h);
    bloomPass.resolution.set(w, h);
  };

  const dispose = (): void => {
    bloomPass.dispose();
    chromaticPass.dispose();
    outputPass.dispose();
    renderPass.dispose();
    renderTarget.dispose();
    composer.dispose();
  };

  return {
    composer,
    bloomPass,
    chromaticPass,
    outputPass,
    updateExposureAndBloom,
    resize,
    dispose,
  };
}

/**
 * Dynamic FPS governor that scales particle budgets smoothly to sustain 60 FPS.
 */
export class AdaptivePerformanceGovernor {
  private smoothedFps = 60;
  private currentScale = 1.0;

  public getParticleScale(currentFps: number, qualityTier: QualityTier): number {
    const safeFps = Math.max(10, Math.min(240, currentFps || 60));
    this.smoothedFps = this.smoothedFps * 0.85 + safeFps * 0.15;

    const tierMax = qualityTier === 'balanced' ? 0.8 : qualityTier === 'high' ? 1.0 : 1.0;
    const tierMin = qualityTier === 'balanced' ? 0.35 : 0.45;

    let targetScale = tierMax;
    if (this.smoothedFps < 36) {
      targetScale = tierMin;
    } else if (this.smoothedFps < 54) {
      const t = (this.smoothedFps - 36) / (54 - 36);
      targetScale = tierMin + t * (tierMax - tierMin);
    }

    // Hysteresis prevents jarring frame-to-frame particle budget popping
    this.currentScale = this.currentScale * 0.9 + targetScale * 0.1;
    return Math.max(0.35, Math.min(1.0, this.currentScale));
  }

  public reset(): void {
    this.smoothedFps = 60;
    this.currentScale = 1.0;
  }
}
