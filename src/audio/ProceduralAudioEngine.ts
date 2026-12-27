/**
 * Zero-asset procedural cinematic audio engine powered by the Web Audio API.
 * Unlocks cleanly on first user interaction and synthesizes:
 * - Deep cosmic sub-bass orbital drone
 * - Hypersonic plasma roar during atmospheric entry
 * - Staggered impact acoustics (crack -> seismic pitch-drop rumble -> magma hiss & meteor pops)
 */
export class ProceduralAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private droneGain: GainNode | null = null;
  private entryGain: GainNode | null = null;
  private entryFilter: BiquadFilterNode | null = null;
  private magmaGain: GainNode | null = null;

  private muted = false;
  private initialized = false;
  private magmaTargetGain = 0;

  public unlock(): void {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.72;
    this.masterGain.connect(this.ctx.destination);

    // Pre-generate 3-second stereo pink/white noise buffer for reuse
    const sampleRate = this.ctx.sampleRate;
    const len = sampleRate * 3;
    this.noiseBuffer = this.ctx.createBuffer(2, len, sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = this.noiseBuffer.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
    }

    this.setupSpaceDrone();
    this.setupEntryPlasmaNode();
    this.setupMagmaAmbience();
    this.initialized = true;
  }

  private setupSpaceDrone(): void {
    if (!this.ctx || !this.masterGain) return;
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.value = 0.14;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 110;

    // LFO on filter cutoff for organic cosmic swell
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 38;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    for (const freq of [36.7, 55.0, 73.4]) {
      const osc = this.ctx.createOscillator();
      osc.type = freq < 50 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      const g = this.ctx.createGain();
      g.gain.value = freq < 50 ? 0.5 : 0.16;
      osc.connect(g);
      g.connect(filter);
      osc.start();
    }

    filter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);
  }

  private setupEntryPlasmaNode(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    this.entryFilter = this.ctx.createBiquadFilter();
    this.entryFilter.type = 'bandpass';
    this.entryFilter.frequency.value = 320;
    this.entryFilter.Q.value = 1.4;

    this.entryGain = this.ctx.createGain();
    this.entryGain.gain.value = 0;

    src.connect(this.entryFilter);
    this.entryFilter.connect(this.entryGain);
    this.entryGain.connect(this.masterGain);
    src.start();
  }

  private setupMagmaAmbience(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1200;

    this.magmaGain = this.ctx.createGain();
    this.magmaGain.gain.value = 0;

    src.connect(filter);
    filter.connect(this.magmaGain);
    this.magmaGain.connect(this.masterGain);
    src.start();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.72, this.ctx.currentTime, 0.05);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public updateContinuous(entryIntensity: number, timeScale: number, hasHotMagma: boolean): void {
    if (!this.ctx || !this.initialized) return;
    const now = this.ctx.currentTime;

    if (this.entryGain && this.entryFilter) {
      const level = Math.min(0.45, entryIntensity * 0.42);
      this.entryGain.gain.setTargetAtTime(level, now, 0.06);
      const pitch = 220 + entryIntensity * 950 * Math.min(1.5, Math.max(0.3, Math.sqrt(timeScale)));
      this.entryFilter.frequency.setTargetAtTime(pitch, now, 0.06);
    }

    if (this.magmaGain) {
      this.magmaTargetGain = hasHotMagma ? 0.055 : 0;
      this.magmaGain.gain.setTargetAtTime(this.magmaTargetGain, now, 0.6);
    }
  }

  public playImpact(energyMegatons: number, isAirburst: boolean): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;

    const scale = Math.min(1.0, Math.max(0.28, (Math.log10(Math.max(1, energyMegatons)) - 1) / 9));

    // 1. Sharp high-energy transient crack
    const crackSrc = this.ctx.createBufferSource();
    crackSrc.buffer = this.noiseBuffer;
    const crackFilter = this.ctx.createBiquadFilter();
    crackFilter.type = 'bandpass';
    crackFilter.frequency.setValueAtTime(2200, now);
    crackFilter.frequency.exponentialRampToValueAtTime(180, now + 0.38);

    const crackGain = this.ctx.createGain();
    crackGain.gain.setValueAtTime(0.75 * scale, now);
    crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    crackSrc.connect(crackFilter);
    crackFilter.connect(crackGain);
    crackGain.connect(this.masterGain);
    crackSrc.start(now);
    crackSrc.stop(now + 0.48);

    // 2. Massive sub-bass seismic shockwave rumble with pitch drop
    const subOsc = this.ctx.createOscillator();
    subOsc.type = 'sine';
    const startFreq = isAirburst ? 95 : 118;
    subOsc.frequency.setValueAtTime(startFreq, now + 0.04);
    subOsc.frequency.exponentialRampToValueAtTime(22, now + 2.8 + scale * 2.2);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.85 * scale, now + 0.08);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 3.4 + scale * 2.5);

    subOsc.connect(subGain);
    subGain.connect(this.masterGain);
    subOsc.start(now);
    subOsc.stop(now + 6.2);

    // 3. Rolling seismic noise roar
    const rumbleSrc = this.ctx.createBufferSource();
    rumbleSrc.buffer = this.noiseBuffer;
    rumbleSrc.loop = true;
    const rumbleFilter = this.ctx.createBiquadFilter();
    rumbleFilter.type = 'lowpass';
    rumbleFilter.frequency.setValueAtTime(340, now + 0.06);
    rumbleFilter.frequency.exponentialRampToValueAtTime(55, now + 4.0 + scale * 2.0);

    const rumbleGain = this.ctx.createGain();
    rumbleGain.gain.setValueAtTime(0.001, now);
    rumbleGain.gain.linearRampToValueAtTime(0.55 * scale, now + 0.14);
    rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + 4.5 + scale * 2.5);

    rumbleSrc.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(this.masterGain);
    rumbleSrc.start(now);
    rumbleSrc.stop(now + 7.2);
  }

  public playSecondaryMeteorPop(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420 + Math.random() * 280, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.16);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public dispose(): void {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
