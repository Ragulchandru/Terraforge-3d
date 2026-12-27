import * as THREE from 'three';
import {
  CRUST_SIM_FRAGMENT_SHADER,
  GPGPU_VERTEX_SHADER,
  WAVE_SIM_FRAGMENT_SHADER,
} from '../shaders/gpgpuSimShader';
import { QualityTier } from '../types/simulation';

export interface ActiveImpulseJob {
  dir: THREE.Vector3;
  antipodeDir: THREE.Vector3;
  craterRadiusRad: number;
  craterDepth: number;
  peakTempK: number;
  waveStrength: number;
  ashStrength: number;
  obliqueAzimuth: number;
  obliqueFactor: number;
  isAirburst: boolean;
  isComplexCrater: boolean;
  antipodeStrength: number;
  elapsed: number;
}

const SIM_RES: Record<QualityTier, [number, number]> = {
  balanced: [512, 256],
  high: [1024, 512],
  ultra: [1536, 768],
};

export class SphericalSimSolver {
  private renderer: THREE.WebGLRenderer;
  private width: number;
  private height: number;
  private texType: THREE.TextureDataType;

  private crustA!: THREE.WebGLRenderTarget;
  private crustB!: THREE.WebGLRenderTarget;
  private waveA!: THREE.WebGLRenderTarget;
  private waveB!: THREE.WebGLRenderTarget;

  private crustIdx = 0;
  private waveIdx = 0;

  private quadScene: THREE.Scene;
  private quadCam: THREE.OrthographicCamera;
  private quadMesh: THREE.Mesh;
  private crustMat: THREE.ShaderMaterial;
  private waveMat: THREE.ShaderMaterial;

  private activeJobs: ActiveImpulseJob[] = [];
  private clearPending = false;
  private activityTimer = 0;
  private idleFrameToggle = false;

  constructor(renderer: THREE.WebGLRenderer, quality: QualityTier) {
    this.renderer = renderer;
    const [w, h] = SIM_RES[quality];
    this.width = w;
    this.height = h;
    this.texType = this.detectBestFloatType();

    this.createTargets();

    this.quadScene = new THREE.Scene();
    this.quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    this.crustMat = new THREE.ShaderMaterial({
      vertexShader: GPGPU_VERTEX_SHADER,
      fragmentShader: CRUST_SIM_FRAGMENT_SHADER,
      uniforms: {
        uPrevCrust: { value: null },
        uPrevWave: { value: null },
        uDt: { value: 0.016 },
        uAmbientTempK: { value: 288.0 },
        uClear: { value: 0.0 },
        uImpulseDir: { value: new THREE.Vector3(0, 1, 0) },
        uImpulseActive: { value: 0.0 },
        uImpulsePhase: { value: 0.0 },
        uCraterRadiusRad: { value: 0.05 },
        uCraterDepth: { value: 0.02 },
        uImpulseTempK: { value: 3800.0 },
        uObliqueAzimuth: { value: 0.0 },
        uObliqueFactor: { value: 0.0 },
        uAntipodeDir: { value: new THREE.Vector3(0, -1, 0) },
        uAntipodeStrength: { value: 0.0 },
      },
      depthTest: false,
      depthWrite: false,
    });

    this.waveMat = new THREE.ShaderMaterial({
      vertexShader: GPGPU_VERTEX_SHADER,
      fragmentShader: WAVE_SIM_FRAGMENT_SHADER,
      uniforms: {
        uPrevWave: { value: null },
        uPrevCrust: { value: null },
        uOceanMaskTex: { value: null },
        uUseOceanMaskTex: { value: 0.0 },
        uDt: { value: 0.016 },
        uClear: { value: 0.0 },
        uHasOcean: { value: 1.0 },
        uOceanLevel: { value: 0.02 },
        uImpulseDir: { value: new THREE.Vector3(0, 1, 0) },
        uImpulseActive: { value: 0.0 },
        uImpulsePhase: { value: 0.0 },
        uCraterRadiusRad: { value: 0.05 },
        uWaveStrength: { value: 1.0 },
        uAshStrength: { value: 0.5 },
      },
      depthTest: false,
      depthWrite: false,
    });

    this.quadMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.crustMat);
    this.quadMesh.frustumCulled = false;
    this.quadScene.add(this.quadMesh);

    this.reset();
  }

  private detectBestFloatType(): THREE.TextureDataType {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    const isWebGL2 = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
    if (isWebGL2) {
      const extHalf = gl.getExtension('EXT_color_buffer_half_float');
      const extFloat = gl.getExtension('EXT_color_buffer_float');
      if (extHalf || extFloat) {
        return THREE.HalfFloatType;
      }
    }
    // Fallback if color_buffer_half_float is unavailable
    return THREE.UnsignedByteType;
  }

  private makeRT(): THREE.WebGLRenderTarget {
    return new THREE.WebGLRenderTarget(this.width, this.height, {
      type: this.texType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.RepeatWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      depthBuffer: false,
      stencilBuffer: false,
    });
  }

  private createTargets(): void {
    this.crustA = this.makeRT();
    this.crustB = this.makeRT();
    this.waveA = this.makeRT();
    this.waveB = this.makeRT();
  }

  public setOceanMaskTexture(tex: THREE.Texture | null): void {
    this.waveMat.uniforms.uOceanMaskTex.value = tex;
    this.waveMat.uniforms.uUseOceanMaskTex.value = tex ? 1.0 : 0.0;
  }

  public setQuality(quality: QualityTier): void {
    const [w, h] = SIM_RES[quality];
    if (w === this.width && h === this.height) return;
    this.width = w;
    this.height = h;
    this.disposeTargets();
    this.createTargets();
    this.reset();
  }

  public reset(): void {
    this.activeJobs = [];
    this.activityTimer = 0;
    this.clearPending = true;
    const prevTarget = this.renderer.getRenderTarget();

    this.crustMat.uniforms.uClear.value = 1.0;
    this.waveMat.uniforms.uClear.value = 1.0;

    for (const rt of [this.crustA, this.crustB]) {
      this.quadMesh.material = this.crustMat;
      this.renderer.setRenderTarget(rt);
      this.renderer.render(this.quadScene, this.quadCam);
    }
    for (const rt of [this.waveA, this.waveB]) {
      this.quadMesh.material = this.waveMat;
      this.renderer.setRenderTarget(rt);
      this.renderer.render(this.quadScene, this.quadCam);
    }

    this.crustMat.uniforms.uClear.value = 0.0;
    this.waveMat.uniforms.uClear.value = 0.0;
    this.clearPending = false;
    this.renderer.setRenderTarget(prevTarget);
  }

  public injectImpact(job: Omit<ActiveImpulseJob, 'elapsed'>): void {
    this.activeJobs.push({ ...job, elapsed: 0 });
    this.activityTimer = 45.0;
  }

  public step(
    dt: number,
    ambientTempK: number,
    hasOcean: boolean,
    oceanLevel: number
  ): void {
    if (dt <= 0 || this.clearPending) return;

    this.activityTimer = Math.max(0, this.activityTimer - dt);
    if (this.activityTimer <= 0 && this.activeJobs.length === 0) {
      // Idle cadence: run 1 cooling step every other frame to maximize 60 FPS headroom
      this.idleFrameToggle = !this.idleFrameToggle;
      if (this.idleFrameToggle) return;
    }

    const prevTarget = this.renderer.getRenderTarget();

    // Advance active impulse jobs & pick primary job for shader injection
    let activeJob: ActiveImpulseJob | null = null;
    for (let i = this.activeJobs.length - 1; i >= 0; i--) {
      const job = this.activeJobs[i];
      job.elapsed += dt;
      if (job.elapsed > 1.8) {
        this.activeJobs.splice(i, 1);
      } else {
        activeJob = job;
      }
    }

    // Sub-step wave PDE (capped to 2 substeps for 60 FPS budget while maintaining CFL stability)
    const subSteps = activeJob ? Math.max(1, Math.min(2, Math.ceil(dt / 0.018))) : 1;
    const subDt = dt / subSteps;

    for (let s = 0; s < subSteps; s++) {
      const readCrust = this.crustIdx === 0 ? this.crustA : this.crustB;
      const writeCrust = this.crustIdx === 0 ? this.crustB : this.crustA;
      const readWave = this.waveIdx === 0 ? this.waveA : this.waveB;
      const writeWave = this.waveIdx === 0 ? this.waveB : this.waveA;

      let impulseActive = 0.0;
      let impulsePhase = 0.0;
      if (activeJob && s === 0) {
        if (activeJob.isAirburst) {
          if (activeJob.elapsed < 0.25) {
            impulseActive = 1.0;
            impulsePhase = 2.0;
          }
        } else if (activeJob.elapsed < 0.24) {
          impulseActive = 1.0;
          impulsePhase = 0.0; // transient excavation
        } else if (activeJob.isComplexCrater && activeJob.elapsed >= 0.35 && activeJob.elapsed < 0.72) {
          impulseActive = 1.0;
          impulsePhase = 1.0; // central peak elastic rebound
        }
      }

      // 1. Update Crust buffer
      this.crustMat.uniforms.uPrevCrust.value = readCrust.texture;
      this.crustMat.uniforms.uPrevWave.value = readWave.texture;
      this.crustMat.uniforms.uDt.value = subDt;
      this.crustMat.uniforms.uAmbientTempK.value = ambientTempK;
      this.crustMat.uniforms.uImpulseActive.value = impulseActive;
      this.crustMat.uniforms.uImpulsePhase.value = impulsePhase;
      if (activeJob) {
        this.crustMat.uniforms.uImpulseDir.value.copy(activeJob.dir);
        this.crustMat.uniforms.uCraterRadiusRad.value = activeJob.craterRadiusRad;
        this.crustMat.uniforms.uCraterDepth.value = activeJob.craterDepth;
        this.crustMat.uniforms.uImpulseTempK.value = activeJob.peakTempK;
        this.crustMat.uniforms.uObliqueAzimuth.value = activeJob.obliqueAzimuth;
        this.crustMat.uniforms.uObliqueFactor.value = activeJob.obliqueFactor;
        this.crustMat.uniforms.uAntipodeDir.value.copy(activeJob.antipodeDir);
        this.crustMat.uniforms.uAntipodeStrength.value = activeJob.antipodeStrength;
      }

      this.quadMesh.material = this.crustMat;
      this.renderer.setRenderTarget(writeCrust);
      this.renderer.render(this.quadScene, this.quadCam);
      this.crustIdx = 1 - this.crustIdx;

      // 2. Update Wave buffer
      const latestCrust = this.crustIdx === 0 ? this.crustA : this.crustB;
      this.waveMat.uniforms.uPrevWave.value = readWave.texture;
      this.waveMat.uniforms.uPrevCrust.value = latestCrust.texture;
      this.waveMat.uniforms.uDt.value = subDt;
      this.waveMat.uniforms.uHasOcean.value = hasOcean ? 1.0 : 0.0;
      this.waveMat.uniforms.uOceanLevel.value = oceanLevel;
      this.waveMat.uniforms.uImpulseActive.value =
        activeJob && s === 0 && activeJob.elapsed < 0.16 ? 1.0 : 0.0;
      this.waveMat.uniforms.uImpulsePhase.value = activeJob?.isAirburst ? 2.0 : 0.0;
      if (activeJob) {
        this.waveMat.uniforms.uImpulseDir.value.copy(activeJob.dir);
        this.waveMat.uniforms.uCraterRadiusRad.value = activeJob.craterRadiusRad;
        this.waveMat.uniforms.uWaveStrength.value = activeJob.waveStrength;
        this.waveMat.uniforms.uAshStrength.value = activeJob.ashStrength;
      }

      this.quadMesh.material = this.waveMat;
      this.renderer.setRenderTarget(writeWave);
      this.renderer.render(this.quadScene, this.quadCam);
      this.waveIdx = 1 - this.waveIdx;
    }

    this.renderer.setRenderTarget(prevTarget);
  }

  public getCrustTexture(): THREE.Texture {
    return (this.crustIdx === 0 ? this.crustA : this.crustB).texture;
  }

  public getWaveTexture(): THREE.Texture {
    return (this.waveIdx === 0 ? this.waveA : this.waveB).texture;
  }

  private disposeTargets(): void {
    this.crustA?.dispose();
    this.crustB?.dispose();
    this.waveA?.dispose();
    this.waveB?.dispose();
  }

  public dispose(): void {
    this.disposeTargets();
    this.crustMat.dispose();
    this.waveMat.dispose();
    this.quadMesh.geometry.dispose();
  }
}
