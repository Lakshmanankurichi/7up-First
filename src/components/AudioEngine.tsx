/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SodaSynth {
  private ctx: AudioContext | null = null;
  private fizzGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private initialized = false;

  public init() {
    if (this.initialized) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      
      this.ctx = new AudioContextClass();
      
      // Setup master Gain for fizz sound
      this.fizzGain = this.ctx.createGain();
      this.fizzGain.gain.setValueAtTime(0.0, this.ctx.currentTime);
      
      // Setup dynamic Biquad Filter to mimic carbonation crackle (high-pass band)
      const biquadFilter = this.ctx.createBiquadFilter();
      biquadFilter.type = "highpass";
      biquadFilter.frequency.setValueAtTime(6500, this.ctx.currentTime);
      biquadFilter.Q.setValueAtTime(1.2, this.ctx.currentTime);
      
      // Setup Bandpass filter to isolate narrow popping crackle frequencies
      const bandpassFilter = this.ctx.createBiquadFilter();
      bandpassFilter.type = "bandpass";
      bandpassFilter.frequency.setValueAtTime(9500, this.ctx.currentTime);
      bandpassFilter.Q.setValueAtTime(2.5, this.ctx.currentTime);

      // Connect filters
      biquadFilter.connect(bandpassFilter);
      bandpassFilter.connect(this.fizzGain);
      this.fizzGain.connect(this.ctx.destination);

      // Create white noise buffer for continuous sparkling fizz
      const bufferSize = this.ctx.sampleRate * 2.5; // 2.5 sec loop
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const outputChannel = noiseBuffer.getChannelData(0);
      
      // Fill noise buffer with crackly-textured randomized values
      for (let i = 0; i < bufferSize; i++) {
        const rand = Math.random() * 2 - 1;
        // Make it crackly rather than solid white noise by zeroing some elements out
        outputChannel[i] = Math.pow(Math.abs(rand), 4) * Math.sign(rand);
      }

      this.noiseSource = this.ctx.createBufferSource();
      this.noiseSource.buffer = noiseBuffer;
      this.noiseSource.loop = true;
      this.noiseSource.connect(biquadFilter);
      this.noiseSource.start();

      this.initialized = true;
    } catch (e) {
      console.warn("SodaSynth: Failed to build browser AudioContext", e);
    }
  }

  public setFizzVolume(vol: number) {
    if (!this.initialized) this.init();
    if (!this.ctx || !this.fizzGain) return;

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    // Target a smooth volume adjustment to prevent clicking artifacts
    const clampedVol = Math.max(0, Math.min(vol, 0.45));
    this.fizzGain.gain.setTargetAtTime(clampedVol, this.ctx.currentTime, 0.15);
  }

  public playPop() {
    if (!this.initialized) this.init();
    if (!this.ctx) return;

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    const t = this.ctx.currentTime;

    // 1. The Can Opening snap (chilled heavy aluminum vibration)
    const popOsc = this.ctx.createOscillator();
    const popGain = this.ctx.createGain();
    
    popOsc.type = "triangle";
    popOsc.frequency.setValueAtTime(210, t);
    popOsc.frequency.exponentialRampToValueAtTime(45, t + 0.08); // pitch drop

    popGain.gain.setValueAtTime(0.7, t);
    popGain.gain.exponentialRampToValueAtTime(0.01, t + 0.08);

    popOsc.connect(popGain);
    popGain.connect(this.ctx.destination);
    popOsc.start(t);
    popOsc.stop(t + 0.1);

    // 2. High pressure carbonation decompression release (Psssshhhhhh!)
    const pssSize = this.ctx.sampleRate * 0.45; // 0.45 seconds long release
    const pssBuffer = this.ctx.createBuffer(1, pssSize, this.ctx.sampleRate);
    const pssData = pssBuffer.getChannelData(0);
    for (let i = 0; i < pssSize; i++) {
      pssData[i] = Math.random() * 2 - 1;
    }

    const pssSource = this.ctx.createBufferSource();
    pssSource.buffer = pssBuffer;

    const pssFilter = this.ctx.createBiquadFilter();
    pssFilter.type = "highpass";
    pssFilter.frequency.setValueAtTime(3200, t);
    pssFilter.frequency.exponentialRampToValueAtTime(7800, t + 0.35);

    const pssGain = this.ctx.createGain();
    pssGain.gain.setValueAtTime(0.5, t);
    pssGain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

    pssSource.connect(pssFilter);
    pssFilter.connect(pssGain);
    pssGain.connect(this.ctx.destination);

    pssSource.start(t);
    pssSource.stop(t + 0.5);
  }

  public playPour() {
    if (!this.initialized) this.init();
    if (!this.ctx) return;

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    const t = this.ctx.currentTime;
    const duration = 0.8; // Glug density window

    // Synthesize organic bubble glugs inside the throat of the glass
    for (let i = 0; i < 15; i++) {
      const startTime = t + i * 0.055;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = "sine";
      const startFreq = 380 + Math.random() * 240;
      osc.frequency.setValueAtTime(startFreq, startTime);
      // Sweeping frequency upwards creates a perfect "gurgle/bubble bubble" splash sound
      osc.frequency.exponentialRampToValueAtTime(startFreq * 1.6, startTime + 0.05);

      oscGain.gain.setValueAtTime(0.0, startTime);
      oscGain.gain.linearRampToValueAtTime(0.12, startTime + 0.01);
      oscGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.05);

      osc.connect(oscGain);
      oscGain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.06);
    }
  }
}

export const sfx = new SodaSynth();
