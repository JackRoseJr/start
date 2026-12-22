// Everything you hear is synthesised live: a small sequencer for music and a set of one-shot effects.
import { G, Save, clamp } from './core.js';
import { GAME } from './game.js';

const f = n => 440 * Math.pow(2, (n - 69) / 12);
// Songs live in the game (GAME.songs): 16 steps per bar. Chords are MIDI roots + quality.
// Melody uses scale steps relative to the chord root, '.' = rest.
const LOUD = { boom: 1, crush: 1, slam: 1, hitboss: 1, zap: 1, die: 1, break: 1, bonk: 1 };
const SCALE = { M: [0, 2, 4, 5, 7, 9, 11], m: [0, 2, 3, 5, 7, 8, 10] };

export class Audio {
  constructor() { this.on = false; this.song = null; this.duck = 1; }
  start() {
    if (this.on) { this.c.resume?.(); return; }
    try {
      const c = this.c = new (window.AudioContext || window.webkitAudioContext)(); this.on = true;
      const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.connect(c.destination);
      this.mus = c.createGain(); this.voc = c.createGain(); this.voc.connect(comp); this.sfx = c.createGain(); this.mus.connect(comp); this.sfx.connect(comp);
      const len = c.sampleRate * 1.8, b = c.createBuffer(2, len, c.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
      this.rev = c.createConvolver(); this.rev.buffer = b; const rg = c.createGain(); rg.gain.value = .32; this.rev.connect(rg); rg.connect(comp);
      this.ms = c.createGain(); this.ms.gain.value = .4; this.mus.connect(this.ms); this.ms.connect(this.rev); this.ss = c.createGain(); this.ss.gain.value = .25; this.sfx.connect(this.ss); this.ss.connect(this.rev);
      const nb = this.nb = c.createBuffer(1, c.sampleRate, c.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.vol(); if (this.want) { const w = this.want; this.want = null; this.play(w); } setInterval(() => this.tick(), 40);
    } catch { this.on = false; }
  }
  vol() { if (!this.on) return; const o = Save.o, m = o.mute ? 0 : o.master; this.mus.gain.value = o.music * .5 * this.duck * m; this.sfx.gain.value = o.sfx * .8 * m; this.voc.gain.value = o.voice * .8 * m; }
  play(name) { if (this.want === name || (this.on && this.song === GAME.songs[name])) return; this.want = name; if (!this.on) return; this.song = GAME.songs[name]; this.step = 0; this.next = this.c.currentTime + .08; }
  stop() { this.song = null; this.want = null; }
  tick() {
    const s = this.song, c = this.c; if (!s || c.state !== 'running') return; const d = 60 / s.bpm / 4; if (this.next < c.currentTime - .3) this.next = c.currentTime + .05;
    while (this.next < c.currentTime + .14) {
      const i = this.step % 16, bar = Math.floor(this.step / 16), ch = s.ch[bar % s.ch.length], t = this.next + (i % 2 ? s.sw * d : 0), sc = SCALE[ch[1]], deg = k => sc[((k % 7) + 7) % 7] + 12 * Math.floor(k / 7);
      const pass = Math.floor(bar / s.ch.length), quiet = pass % 4 === 2;
      const m = s.mel[bar % s.mel.length][i]; if (m !== '.' && !quiet) this.inst(s.lead, ch[0] + 12 + deg(+m), t, d * 2.4, .2);
      const b = s.bass[i]; if (b !== '.') this.inst('bass', ch[0] - 12 - (ch[0] > 56 ? 12 : 0) + deg(+b), t, d * 1.8, .32);
      if (i % 2 === 0 && s.arp) { const a = [0, 4, 7, 9, 7, 4, 2, 4][(i / 2 + bar) % 8]; this.inst(s.arp, ch[0] + deg(a), t, d * 1.6, quiet ? .11 : .06); }
      if (i === 0) for (const k of [0, 2, 4]) this.inst('pad', ch[0] + deg(k), t, d * 16, .035);
      for (const k in s.dr) if (s.dr[k][i] === 'x') this.drum(k, t, i % 4 === 0 ? 1 : .7);
      this.step++; this.next += d;
    }
  }
  osc(type, fr, t, a, dcy, v, out = this.mus, glide) { const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(fr, t); if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(20, glide), t + dcy); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dcy); o.connect(g); g.connect(out); o.start(t); o.stop(t + a + dcy + .05); return g; }
  noise(t, dcy, v, type, fr, q = 1, out = this.mus, fr2) { const c = this.c, n = c.createBufferSource(), g = c.createGain(), b = c.createBiquadFilter(); n.buffer = this.nb; n.loop = true; b.type = type; b.frequency.setValueAtTime(fr, t); if (fr2) b.frequency.exponentialRampToValueAtTime(fr2, t + dcy); b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + dcy); n.connect(b); b.connect(g); g.connect(out); n.start(t, Math.random() * .8); n.stop(t + dcy + .02); }
  inst(k, n, t, l, v) {
    const q = f(n);
    if (k === 'marimba') { this.osc('sine', q, t, .003, .42, v * 1.3); this.osc('sine', q * 3.95, t, .002, .09, v * .5); }
    else if (k === 'marimbaL') { this.osc('sine', q, t, .003, .3, v); this.osc('sine', q * 4, t, .002, .06, v * .4); }
    else if (k === 'bell') { this.osc('sine', q, t, .003, 1, v * .8); this.osc('sine', q * 2.76, t, .002, .35, v * .28); this.osc('sine', q * 5.4, t, .002, .12, v * .12); }
    else if (k === 'bellL') { this.osc('sine', q * 2, t, .003, .5, v * .7); }
    else if (k === 'flute') { this.osc('triangle', q, t, .05, l * 1.4, v * .8); this.osc('sine', q * 2, t, .05, l, v * .15); }
    else if (k === 'brass') { this.saw(q, t, l, v * .5, 700, 2600); }
    else if (k === 'pluck') this.saw(q, t, .16, v * .8, 2400, 500);
    else if (k === 'pluckH') { this.saw(q, t, .3, v * .75, 3600, 700); this.osc('triangle', q, t, .003, .25, v * .5); }
    else if (k === 'clav') { this.saw(q, t, .14, v * .8, 3000, 900); this.osc('square', q, t, .002, .06, v * .2); }
    else if (k === 'organ') { for (const [m, g] of [[1, .5], [2, .3], [3, .16], [4, .1]]) this.osc('sine', q * m, t, .02, l * 1.3, v * g); }
    else if (k === 'spook') { const g = this.osc('sine', q, t, .07, l * 1.9, v * .85); void g; this.osc('sine', q * 1.008, t, .09, l * 1.9, v * .4); this.osc('triangle', q * .994, t, .07, l * 1.6, v * .2); }
    else if (k === 'harpsi') { this.saw(q, t, .2, v * .55, 5200, 1500); this.osc('square', q * 2, t, .002, .1, v * .12); }
    else if (k === 'bones') { this.osc('square', q * 2, t, .001, .07, v * .4); this.osc('sine', q * 4.1, t, .001, .05, v * .7); }
    else if (k === 'bass') { this.osc('triangle', q, t, .006, l * 1.4, v); this.saw(q, t, l, v * .3, 600, 200); }
    else if (k === 'pad') { this.osc('triangle', q, t, l * .3, l * .8, v); this.osc('sine', q * 1.004, t, l * .3, l * .8, v); }
  }
  saw(q, t, l, v, a, b) { const c = this.c, o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), fl = c.createBiquadFilter(); o.type = o2.type = 'sawtooth'; o.frequency.value = q; o2.frequency.value = q * 1.006; fl.type = 'lowpass'; fl.frequency.setValueAtTime(a, t); fl.frequency.exponentialRampToValueAtTime(b, t + Math.max(.03, l * .6)); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + l + .05); o.connect(fl); o2.connect(fl); fl.connect(g); g.connect(this.mus); o.start(t); o2.start(t); o.stop(t + l + .1); o2.stop(t + l + .1); }
  drum(k, t, v) {
    if (k === 'k') this.osc('sine', 130, t, .002, .17, .55 * v, this.mus, 42); else if (k === 's') { this.noise(t, .13, .2 * v, 'bandpass', 1900, .7); this.osc('triangle', 210, t, .002, .08, .16 * v, this.mus, 140); }
    else if (k === 'h') this.noise(t, .035, .07 * v, 'highpass', 8000); else if (k === 't') this.osc('sine', 260, t, .002, .16, .22 * v, this.mus, 150); else if (k === 'j') this.noise(t, .06, .035 * v, 'bandpass', 6500, 6);
    else if (k === 'm') { this.osc('square', 830, t, .001, .05, .035 * v); this.osc('square', 1240, t, .001, .09, .025 * v); }
  }
  /** One-shot effects. p is an optional pitch or strength. */
  fx(k, p = 0) {
    G.ui?.caption?.(k, p); if (k === 'step' && !Save.o.steps) return; if (k === 'say' && Save.o.aloud && window.speechSynthesis) return; if (!this.on || this.c.state !== 'running') return; const t = this.c.currentTime, soft = Save.o.night && LOUD[k] ? .3 : 1, o = k === 'say' ? this.voc : this.sfx, O = (ty, a, b, d, v, at = 0) => this.osc(ty, a, t + at, .004, d, v * soft, o, b), N = (d, v, ty, a, b, q = 1, at = 0) => this.noise(t + at, d, v * soft, ty, a, q, o, b);
    switch (k) {
      case 'jump': O('triangle', 300, 640, .14, .22); break;
      case 'jump2': O('triangle', 460, 980, .16, .2); O('sine', 900, 1500, .1, .08); break;
      case 'land': O('sine', 150, 60, .09, .25); N(.05, .08, 'lowpass', 900); break;
      case 'step': N(.03, .035, 'bandpass', 700 + Math.random() * 500, 0, 1.5); break;
      case 'spin': N(.36, .22, 'bandpass', 500, 2600, 1.6); O('triangle', 240, 520, .3, .06); break;
      case 'slide': N(.34, .16, 'bandpass', 1400, 400, 1); break;
      case 'slam': O('sine', 170, 34, .36, .7); N(.25, .35, 'lowpass', 1400, 100); break;
      case 'glide': N(.5, .06, 'bandpass', 900, 600, .8); break;
      case 'break': for (let i = 0; i < 5; i++) O('sine', 1400 + Math.random() * 2600, 0, .12 + Math.random() * .2, .07, i * .018); N(.12, .2, 'highpass', 3000); break;
      case 'spark': { const q = f(79 + [0, 2, 4, 7, 9, 12, 14, 16][Math.min(7, p)]); O('sine', q, 0, .16, .13); O('sine', q * 2, 0, .08, .04); break; }
      case 'life': [72, 76, 79, 84].forEach((n, i) => O('square', f(n), 0, .16, .06, i * .08)); break;
      case 'shield': [67, 74, 79].forEach((n, i) => O('sine', f(n), 0, .5, .13, i * .06)); break;
      case 'lose': O('sawtooth', 500, 180, .3, .1); O('sine', 900, 300, .3, .1); break;
      case 'check': [72, 79, 76, 84].forEach((n, i) => O('triangle', f(n), 0, .3, .13, i * .09)); break;
      case 'bounce': O('sine', 180, 720, .22, .3); O('triangle', 90, 360, .2, .15); break;
      case 'bonk': O('square', 190, 90, .1, .12); O('triangle', 700, 200, .1, .15); break;
      case 'tick': O('square', 1100 + p * 260, 0, .05, .07); break;
      case 'boom': O('sine', 120, 26, .7, .8); N(.6, .55, 'lowpass', 2400, 80); break;
      case 'die': [0, 1, 2, 3, 4].forEach(i => O('triangle', 620 - i * 95, 520 - i * 95, .14, .17, i * .1)); break;
      case 'splash': N(.6, .3, 'bandpass', 700, 2500, .7); break;
      case 'kill': O('square', 320, 80, .14, .13); N(.1, .14, 'bandpass', 1200, 500); break;
      case 'prism': [84, 88, 91, 96, 100].forEach((n, i) => { O('sine', f(n), 0, .9, .1, i * .07); O('sine', f(n) * 2.76, 0, .3, .03, i * .07); }); break;
      case 'shard': [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => { O('triangle', f(n), 0, .5, .12, i * .1); O('sine', f(n + 12), 0, .7, .06, i * .1); }); break;
      case 'warp': O('sine', 180, 1600, .8, .22); N(.9, .2, 'bandpass', 300, 4000, 2); break;
      case 'zap': N(.2, .2, 'highpass', 2000); O('sawtooth', 1200, 90, .22, .12); break;
      case 'hitboss': O('square', 160, 50, .4, .25); N(.3, .3, 'lowpass', 3000, 200); [76, 81].forEach((n, i) => O('square', f(n), 0, .12, .08, .1 + i * .09)); break;
      case 'crush': N(.18, .4, 'lowpass', 900, 100); O('sine', 90, 30, .25, .5); break;
      case 'letter': N(.12, .12, 'bandpass', 2600, 1200, 1.2); O('triangle', 900, 500, .08, .08); break;
      case 'ui': O('triangle', 660, 880, .08, .1); break;
      case 'back': O('triangle', 660, 440, .08, .1); break;
      case 'say': O(['triangle', 'sine', 'square', 'sawtooth'][p.w ?? 0], p.f * (.88 + Math.random() * .28), p.f * (.8 + Math.random() * .5), .07, (p.w > 1 ? .035 : .1)); break;
      case 'croak': O('sawtooth', 95, 60, .4, .3); O('square', 70, 48, .4, .12); break;
      case 'sing': [0, 4, 7].forEach(i => this.osc('sawtooth', f(64 + p + i), t, .12, .9, .05, o, f(66 + p + i))); break;
    }
  }
  rumble(v) {
    if (v > .45) G.ui?.caption?.('rumble'); if (!this.on) return; if (!this.rb) { const c = this.c, n = c.createBufferSource(), b = c.createBiquadFilter(), g = this.rb = c.createGain(); n.buffer = this.nb; n.loop = true; b.type = 'lowpass'; b.frequency.value = 130; g.gain.value = 0; n.connect(b); b.connect(g); g.connect(this.sfx); n.start(); }
    this.rb.gain.setTargetAtTime(clamp(v) * (Save.o.night ? .5 : 1.6), this.c.currentTime, .08);
  }
}
