// Every sound is made on the spot: roars, slaps, crashes and the music.
import { rand, clamp } from './util.js';
export class Sound {
  constructor() { this.on = true; this.musicOn = true; this.voiceOn = true; this.mood = null; }
  unlock() {
    if (this.ctx) { if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {}); return; }
    try {
      const A = window.AudioContext || window.webkitAudioContext, x = this.ctx = new A(); x.resume().catch(() => {});
      this.out = x.createDynamicsCompressor(); this.out.threshold.value = -14; this.out.ratio.value = 5; this.out.connect(x.destination); this.fx = x.createGain(); this.fx.gain.value = .9; this.fx.connect(this.out); this.mu = x.createGain(); this.mu.gain.value = .32; this.mu.connect(this.out);
      const n = x.createBuffer(1, x.sampleRate * 2, x.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.nb = n; const c = new Float32Array(257); for (let i = 0; i < 257; i++) c[i] = Math.tanh((i / 128 - 1) * 4); this.curve = c; this.next = 0; this.step = 0; setInterval(() => this.tick(), 60);
    } catch { this.ctx = null; }
  }
  env(g, t, a, peak, d) { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, peak), t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
  noise(f0, f1, d, v, { type = 'bandpass', q = 1, a = .004, at = 0, to = this.fx } = {}) { const x = this.ctx, t = x.currentTime + at, s = x.createBufferSource(), f = x.createBiquadFilter(), g = x.createGain(); s.buffer = this.nb; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + d); this.env(g, t, a, v, d); s.connect(f).connect(g).connect(to); s.start(t, rand(1)); s.stop(t + a + d + .05); }
  tone(type, f0, f1, d, v, { a = .004, at = 0, dist = 0, am = 0, to = this.fx } = {}) { const x = this.ctx, t = x.currentTime + at, o = x.createOscillator(), g = x.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d); this.env(g, t, a, v, d); let n = o; if (am) { const l = x.createOscillator(), m = x.createGain(), k = x.createGain(); l.frequency.value = am; m.gain.value = .6; k.gain.value = .6; l.connect(m).connect(k.gain); o.connect(k); n = k; l.start(t); l.stop(t + a + d + .05); } if (dist) { const w = x.createWaveShaper(); w.curve = this.curve; n.connect(w); n = w; } n.connect(g).connect(to); o.start(t); o.stop(t + a + d + .05); }
  sfx(n, p = 1) {
    if (!this.ctx || !this.on || this.ctx.state !== 'running') return; const r = rand(.93, 1.07) * p, T = (...a) => this.tone(...a), W = (...a) => this.noise(...a);
    switch (n) {
      case 'roar': T('sawtooth', 130 * r, 48 * r, 1.25, .5, { a: .1, dist: 1, am: 27 }); T('sawtooth', 87 * r, 38 * r, 1.3, .45, { a: .08, dist: 1, am: 19 }); W(900, 260, 1.2, .5, { a: .09, q: .7 }); break;
      case 'screech': T('sawtooth', 700 * r, 320 * r, .7, .22, { a: .05, dist: 1, am: 38 }); W(2600, 1200, .6, .25, { a: .04, q: 2 }); break;
      case 'growl': T('sawtooth', 110 * r, 80 * r, .4, .2, { a: .05, dist: 1, am: 30 }); break;
      case 'squeak': T('square', 520 * r, 780 * r, .09, .1); T('square', 760 * r, 420 * r, .14, .1, { at: .08 }); break;
      case 'whoosh': W(500, 1700, .2, .3, { q: 1.4, a: .05 }); break;
      case 'scratch': W(2400 * r, 5200, .09, .32, { q: 2.4 }); W(3200 * r, 6000, .08, .24, { q: 3, at: .04 }); break;
      case 'slap': W(1500, 700, .1, .95, { q: .6, a: .001 }); T('square', 320, 90, .08, .3); break;
      case 'hit': T('sine', 190 * r, 60, .14, .75); W(1100 * r, 300, .1, .5, { q: .8 }); break;
      case 'bonk': T('triangle', 420 * r, 170, .2, .55); T('sine', 840 * r, 340, .12, .22); break;
      case 'slam': T('sine', 95, 28, .6, 1); W(420, 60, .6, .95, { type: 'lowpass', a: .003 }); W(1800, 300, .25, .3, { at: .03 }); break;
      case 'rock': W(650, 140, .35, .75, { type: 'lowpass' }); for (let i = 0; i < 4; i++) W(rand(900, 2000), 500, .06, .25, { at: .05 + i * .05, q: 3 }); break;
      case 'grab': W(260, 520, .3, .5, { type: 'lowpass', a: .08 }); break;
      case 'fire': W(700, 260, .5, .4, { a: .06, q: .5 }); break; case 'spit': W(900, 2200, .18, .3); T('sawtooth', 240, 520, .14, .1); break;
      case 'boom': T('sine', 120, 26, .8, 1); W(1400, 70, .9, 1, { type: 'lowpass' }); break;
      case 'net': T('square', 200, 900, .1, .14); W(1800, 700, .22, .3); break;
      case 'munch': for (let i = 0; i < 4; i++) W(1300 * r, 600, .07, .4, { at: i * .12, q: 1.2 }); break;
      case 'bleh': T('sawtooth', 240, 120, .35, .2, { am: 14 }); break;
      case 'coin': T('triangle', 880 * r, 880, .08, .25); T('triangle', 1320 * r, 1320, .18, .25, { at: .07 }); break;
      case 'ui': T('triangle', 520, 700, .07, .25); break; case 'tag': T('triangle', 330, 660, .12, .3); T('triangle', 495, 990, .14, .25, { at: .07 }); break;
      case 'chord': [196, 247, 294, 392].forEach((f, i) => T('sawtooth', f, f * .99, .9, .13, { dist: 1, at: i * .012 })); break;
      case 'comet': T('sine', 1800, 200, .5, .25); W(3000, 500, .5, .25); break; case 'twist': W(300, 1600, .8, .4, { q: 2, a: .3 }); break;
      case 'ko': T('square', 500 * r, 90, .32, .16); W(700, 200, .2, .3); break;
      case 'win': [523, 659, 784, 1047].forEach((f, i) => T('triangle', f, f, .35, .3, { at: i * .11 })); break;
      case 'lose': [392, 330, 262, 196].forEach((f, i) => T('triangle', f, f * .97, .4, .3, { at: i * .2 })); break;
      case 'gran': T('sine', 70, 30, .7, 1); W(500, 90, .5, .8, { type: 'lowpass' }); [784, 988].forEach((f, i) => T('sine', f, f, .6, .2, { at: .15 + i * .09 })); break;
      case 'cage': for (const f of [620, 930, 1410]) T('triangle', f, f * .97, .5, .2); W(2400, 900, .2, .5); break;
    }
  }
  music(m) { if (this.mood !== m) { this.mood = m; this.step = 0; } }
  tick() {
    const x = this.ctx; if (!x || x.state !== 'running' || !this.on || !this.musicOn || !this.mood || document.hidden) { this.next = 0; return; } const S = SONG[this.mood]; if (!S) return; if (this.next < x.currentTime) this.next = x.currentTime + .05;
    while (this.next < x.currentTime + .16) { const i = this.step++, b = i % 16, bar = (i >> 4) % S.ch.length, at = this.next - x.currentTime, to = this.mu, root = S.root * 2 ** (S.ch[bar] / 12), L = 60 / S.bpm / 4, nt = k => { const n = S.sc.length; return 2 ** ((S.sc[((k % n) + n) % n] + 12 * Math.floor(k / n)) / 12); };
      if (S.k[b] === 'x') this.tone('sine', 130, 42, .2, .95, { at, to }); if (S.s[b] === 'x') { this.noise(1700, 900, .13, .55, { at, to, q: .6 }); this.tone('triangle', 210, 130, .08, .3, { at, to }); } if (S.h[b] === 'x') this.noise(8000, 7000, .035, .16, { at, to, type: 'highpass' }); if (S.t && S.t[b] === 'x') this.tone('sine', 190 - (b % 5) * 16, 80, .22, .6, { at, to });
      const bs = S.b[b]; if (bs !== '.') this.tone(S.bw || 'sawtooth', root * nt(+bs) / 2, root * nt(+bs) / 2, L * 1.7, .3, { at, to, dist: S.hard }); const phr = S.l[(i >> 4) % S.l.length], ld = phr[b]; if (ld !== '.') { const f = root / 2 ** (S.ch[bar] / 12) * nt(parseInt(ld, 16)) * 2; this.tone(S.lw || 'triangle', f, f, L * 2.4, S.lv || .24, { at, to, a: .008 }); if (S.hard) this.tone('sawtooth', f / 2, f / 2, L * 2, .07, { at, to }); }
      if (b === 0 && S.pad) for (const k of [0, 2, 4]) this.tone('triangle', root * nt(k), root * nt(k), L * 15, .075, { at, to, a: .4 }); this.next += L; }
  }
}
const mi = [0, 2, 3, 5, 7, 8, 10], ph = [0, 1, 4, 5, 7, 8, 10], ma = [0, 2, 4, 7, 9], o = '................';
const SONG = {
  title: { bpm: 104, root: 110, sc: ma, ch: [0, -3, 5, 7], k: 'x.....x.x.......', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.', b: '0..0..3.0..0.2..', l: ['5.6.7...6.5.3...', '5.6.7.8.7...5...', '3.5.6...5.3.2...', '7.6.5.6.7.......'], pad: 1, bw: 'triangle' },
  forest: { bpm: 96, root: 98, sc: ma, ch: [0, 5, -3, 7], k: 'x.......x.......', s: o, h: '..x...x...x...x.', t: 'x..x..x.....x.x.', b: '0.....2.0...3...', l: ['5...7...8.7.5...', '..5.6.7.....3...', o, '3.5.....6...5...'], pad: 1, bw: 'triangle', lw: 'sine', lv: .28 },
  fight: { bpm: 136, root: 82.4, sc: mi, ch: [0, 0, -4, -2], k: 'x..x..x.x..x..x.', s: '....x.......x..x', h: 'x.xxx.xxx.xxx.xx', t: 'x.....x...x.x...', b: '0.00.0420.00.034', l: ['7...9.7.a...9...', '7.7.6.4.........', '9...b.9.c.b.9...', 'b.b.a.9.7.......'], hard: 1, lw: 'square', lv: .1 },
  desert: { bpm: 100, root: 87.3, sc: ph, ch: [0, 0, 1, 0], k: 'x.....x...x.....', s: '....x.......x...', h: 'x..xx..xx..xx..x', t: '..x..x.x..x..x.x', b: '0.....0.1...0...', l: ['7.8.9.8.7...5...', '..4.5.4.1.......', '7.8.9.b.9.8.7...', o], pad: 1, bw: 'triangle' },
  boss: { bpm: 148, root: 73.4, sc: ph, ch: [0, 1, 0, -2], k: 'x.x...x.x.x...x.', s: '....x..x....x.xx', h: 'xxxxxxxxxxxxxxxx', t: 'x..x..x..x..x.x.', b: '0.0010010.004543', l: ['7.7.8.9.8.7.....', 'b...a...9.8.7...', 'e.d.c.b.9...8...', '7...8...4.......'], hard: 1, lw: 'sawtooth', lv: .1 },
  night: { bpm: 68, root: 130.8, sc: ma, ch: [0, -5, 5, 0], k: o, s: o, h: o, b: '0.......2.......', l: ['5...6...7...6...', '5...3...2.......', '6...5...3...5...', '2...............'], pad: 1, bw: 'sine', lw: 'sine', lv: .3 } };
