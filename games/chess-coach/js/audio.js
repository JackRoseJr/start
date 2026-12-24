/* Chess Coach — procedurally generated sound effects (Web Audio API, no audio files). */
(function () {
  'use strict';

  class SoundFX {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.enabled = true;
      this.volume = 0.7;
      this.noiseBuffer = null;
      this.lastHover = 0;
    }

    ensure() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return true;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      // Gentle compressor keeps overlapping effects from clipping.
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -12; comp.ratio.value = 4;
      this.master.connect(comp); comp.connect(this.ctx.destination);
      const len = Math.floor(this.ctx.sampleRate * 0.5);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      return true;
    }

    configure(enabled, volume) {
      this.enabled = enabled;
      this.volume = volume;
      if (this.master) this.master.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.02);
    }

    tone(freq, start, dur, type, gain, freqEnd) {
      const c = this.ctx, t0 = c.currentTime + start;
      const o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t0);
      if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain || 0.3, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(this.master);
      o.start(t0); o.stop(t0 + dur + 0.02);
    }

    noise(start, dur, filterFreq, gain, q) {
      const c = this.ctx, t0 = c.currentTime + start;
      const src = c.createBufferSource();
      src.buffer = this.noiseBuffer;
      const f = c.createBiquadFilter();
      f.type = 'bandpass'; f.frequency.value = filterFreq; f.Q.value = q || 1.2;
      const g = c.createGain();
      g.gain.setValueAtTime(gain || 0.5, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(f); f.connect(g); g.connect(this.master);
      src.start(t0); src.stop(t0 + dur + 0.02);
    }

    play(name) {
      if (!this.enabled || !this.ensure()) return;
      switch (name) {
        case 'move': // wooden "tock"
          this.noise(0, 0.07, 1800, 0.6, 2);
          this.tone(220, 0, 0.08, 'triangle', 0.25, 140);
          break;
        case 'capture':
          this.noise(0, 0.12, 900, 0.8, 1.5);
          this.tone(160, 0, 0.14, 'triangle', 0.35, 80);
          this.noise(0.05, 0.06, 2600, 0.35, 3);
          break;
        case 'castle':
          this.noise(0, 0.06, 1800, 0.5, 2);
          this.tone(230, 0, 0.07, 'triangle', 0.2, 150);
          this.noise(0.11, 0.06, 1600, 0.5, 2);
          this.tone(200, 0.11, 0.07, 'triangle', 0.2, 130);
          break;
        case 'check':
          this.tone(880, 0, 0.12, 'square', 0.08);
          this.tone(660, 0.12, 0.16, 'square', 0.08);
          break;
        case 'promote':
          [523, 659, 784, 1047].forEach((f, i) => this.tone(f, i * 0.06, 0.18, 'triangle', 0.18));
          break;
        case 'illegal':
          this.tone(140, 0, 0.15, 'sawtooth', 0.1, 110);
          break;
        case 'select':
          this.tone(1200, 0, 0.04, 'sine', 0.08);
          break;
        case 'hover': {
          const t = performance.now();
          if (t - this.lastHover < 60) return;
          this.lastHover = t;
          this.tone(1500, 0, 0.03, 'sine', 0.04);
          break;
        }
        case 'click':
          this.tone(700, 0, 0.05, 'triangle', 0.15, 1000);
          break;
        case 'hint':
          [784, 988, 1175].forEach((f, i) => this.tone(f, i * 0.05, 0.22, 'sine', 0.12));
          break;
        case 'undo':
          this.tone(600, 0, 0.12, 'triangle', 0.15, 300);
          break;
        case 'start':
          [392, 523, 659].forEach((f, i) => this.tone(f, i * 0.09, 0.3, 'triangle', 0.18));
          break;
        case 'win':
          [523, 659, 784, 1047, 784, 1047].forEach((f, i) => this.tone(f, i * 0.11, 0.35, 'triangle', 0.2));
          this.tone(1319, 0.66, 0.8, 'sine', 0.15);
          break;
        case 'lose':
          [392, 349, 311, 262].forEach((f, i) => this.tone(f, i * 0.18, 0.4, 'triangle', 0.2));
          break;
        case 'draw':
          [440, 440, 523].forEach((f, i) => this.tone(f, i * 0.15, 0.3, 'sine', 0.15));
          break;
        case 'pause':
          this.tone(500, 0, 0.1, 'sine', 0.12, 350);
          break;
        case 'resume':
          this.tone(350, 0, 0.1, 'sine', 0.12, 500);
          break;
        default:
          break;
      }
    }
  }

  window.CC = window.CC || {};
  window.CC.SoundFX = SoundFX;
})();
