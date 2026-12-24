// Clay Studio. Produced by Jack Orville Rose Jr.
// All sounds are made with Web Audio. There are no audio files.
export const SFX = [['boing', '🦘', 'Boing'], ['pop', '🫧', 'Pop'], ['whoosh', '💨', 'Whoosh'], ['splat', '💦', 'Splat'], ['ding', '🔔', 'Ding'], ['drum', '🥁', 'Drum'], ['zap', '⚡', 'Zap'], ['tada', '🎉', 'Ta-da'], ['meow', '🐱', 'Meow'], ['woof', '🐶', 'Woof'], ['bell', '🛎️', 'Bell'], ['splash', '🌊', 'Splash'], ['wind', '🍃', 'Wind'], ['laugh', '😂', 'Laugh']];
export const MUSIC = [['none', '🔇', 'No music'], ['happy', '😀', 'Happy'], ['spooky', '👻', 'Spooky'], ['silly', '🤪', 'Silly'], ['lullaby', '🌙', 'Lullaby'], ['march', '🥁', 'March']];
const TUNES = {
  lullaby: { bpm: 66, wave: 'sine', notes: [64, 0, 67, 0, 72, 0, 67, 0, 65, 0, 69, 0, 72, 0, 69, 0, 62, 0, 65, 0, 71, 0, 67, 0, 60, 0, 64, 0, 67, 0, 0, 0] },
  march: { bpm: 112, wave: 'square', notes: [55, 55, 60, 0, 60, 64, 67, 0, 65, 65, 62, 0, 59, 62, 55, 0] },
  happy: { bpm: 132, wave: 'triangle', notes: [60, 64, 67, 72, 67, 64, 65, 69, 72, 77, 72, 69, 67, 71, 74, 79, 74, 71, 72, 67, 64, 60, 64, 67] },
  spooky: { bpm: 84, wave: 'sine', notes: [57, 0, 60, 0, 63, 62, 57, 0, 56, 0, 60, 0, 63, 0, 62, 60] },
  silly: { bpm: 160, wave: 'square', notes: [60, 0, 67, 60, 63, 0, 67, 0, 58, 0, 65, 58, 62, 0, 65, 70] },
};
export class Sound {
  ready() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      this.ctx = new AC(); this.out = this.ctx.createGain(); this.out.gain.value = 0.8; this.out.connect(this.ctx.destination);
      try { this.rec = this.ctx.createMediaStreamDestination(); this.out.connect(this.rec); } catch (e) { }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => { });
    return true;
  }
  tone(freq, t, dur, wave = 'sine', vol = 0.25, to) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = wave; o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.out); o.start(t); o.stop(t + dur + 0.02);
  }
  noise(t, dur, f0, f1, vol = 0.3) {
    const c = this.ctx, n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * dur, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); n.buffer = b; n.connect(f).connect(g).connect(this.out); n.start(t);
  }
  sfx(name) {
    if (!this.ready()) return; const t = this.ctx.currentTime + 0.01;
    if (name === 'boing') { this.tone(180, t, 0.18, 'sine', 0.35, 520); this.tone(520, t + 0.16, 0.25, 'sine', 0.25, 240); }
    else if (name === 'pop') this.tone(900, t, 0.08, 'sine', 0.4, 300);
    else if (name === 'whoosh') this.noise(t, 0.45, 300, 2600);
    else if (name === 'splat') { this.noise(t, 0.22, 900, 150, 0.5); this.tone(140, t, 0.15, 'sine', 0.3, 60); }
    else if (name === 'ding') { this.tone(1320, t, 0.7, 'sine', 0.25); this.tone(1980, t, 0.5, 'sine', 0.12); }
    else if (name === 'drum') { this.tone(160, t, 0.25, 'sine', 0.5, 45); this.noise(t, 0.08, 2000, 800, 0.2); }
    else if (name === 'zap') this.tone(1600, t, 0.3, 'sawtooth', 0.18, 90);
    else if (name === 'tada') [523, 659, 784, 1047].forEach((f, i) => this.tone(f, t + i * 0.09, i === 3 ? 0.6 : 0.14, 'triangle', 0.25));
    else if (name === 'meow') { this.tone(700, t, 0.18, 'sawtooth', 0.12, 1000); this.tone(1000, t + 0.17, 0.3, 'sawtooth', 0.12, 520); }
    else if (name === 'woof') { this.tone(260, t, 0.12, 'square', 0.18, 140); this.noise(t, 0.1, 500, 200, 0.3); this.tone(240, t + 0.2, 0.12, 'square', 0.18, 130); this.noise(t + 0.2, 0.1, 500, 200, 0.3); }
    else if (name === 'bell') [880, 1320, 1760, 2640].forEach((f, i) => this.tone(f, t, 1.2 - i * 0.2, 'sine', 0.16 / (i + 1)));
    else if (name === 'splash') { this.noise(t, 0.5, 2400, 300, 0.45); this.tone(300, t, 0.2, 'sine', 0.2, 90); }
    else if (name === 'wind') { this.noise(t, 1.2, 200, 900, 0.3); this.noise(t + 0.5, 1, 900, 250, 0.25); }
    else if (name === 'laugh') for (let i = 0; i < 5; i++) this.tone(520 - i * 30, t + i * 0.13, 0.1, 'triangle', 0.25, 620 - i * 30);
    else if (name === 'click') { this.noise(t, 0.04, 3000, 1200, 0.25); this.tone(700, t, 0.05, 'square', 0.08); }
  }
  music(name) {
    clearInterval(this.timer); this.timer = null;
    const tune = TUNES[name]; if (!tune || !this.ready()) return;
    const step = 60 / tune.bpm / 2; let i = 0, next = this.ctx.currentTime + 0.05;
    this.timer = setInterval(() => {
      while (next < this.ctx.currentTime + 0.25) {
        const n = tune.notes[i++ % tune.notes.length];
        if (n) this.tone(440 * Math.pow(2, (n - 69) / 12), next, step * 1.7, tune.wave, tune.wave === 'square' ? 0.06 : 0.14);
        next += step;
      }
    }, 60);
  }
  playVoice(url) {
    this.stopVoice(); if (!url || !this.ready()) return;
    try { const a = this.voice = new Audio(url); this.ctx.createMediaElementSource(a).connect(this.out); a.play().catch(() => { }); } catch (e) { }
  }
  stopVoice() { if (this.voice) { this.voice.pause(); this.voice = null; } }
}
