/* All sound is made here: effects, and a small band that plays a different tune on each floor. */
export const A = { ctx: null, out: null, mus: null, rev: null, vol: .7, mvol: .5, tune: null, next: 0, step: 0 };
export function audioOn() {
  if (A.ctx) { if (A.ctx.state === 'suspended') A.ctx.resume().catch(() => {}); return; }
  try { A.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  const c = A.ctx, lim = c.createDynamicsCompressor(); lim.threshold.value = -14; lim.ratio.value = 6; lim.connect(c.destination);
  A.out = c.createGain(); A.out.gain.value = A.vol; A.out.connect(lim); A.mus = c.createGain(); A.mus.gain.value = A.mvol; A.mus.connect(lim);
  const n = c.sampleRate * 1.8 | 0, ir = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
  A.rev = c.createConvolver(); A.rev.buffer = ir; const w = c.createGain(); w.gain.value = .32; A.rev.connect(w); w.connect(A.mus); const w2 = c.createGain(); w2.gain.value = .22; A.rev.connect(w2); w2.connect(A.out);
  const m = c.sampleRate, nb = c.createBuffer(1, m, m), d = nb.getChannelData(0); for (let i = 0; i < m; i++) d[i] = Math.random() * 2 - 1; A.noise = nb;
  setInterval(band, 60);
}
export function setVol() { if (A.ctx) { A.out.gain.value = A.vol; A.mus.gain.value = A.mvol; } }
/* one note. to: where it slides, w: wait */
export function tone(f, d = .15, o = {}) {
  if (!A.ctx) return; const { type = 'square', v = .12, to, w = 0, a = .005, bus = A.out, wet = 0, lp } = o, t = o.at || A.ctx.currentTime + w, s = A.ctx.createOscillator(), g = A.ctx.createGain();
  s.type = type; s.frequency.setValueAtTime(Math.max(20, f), t); if (to) s.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0004, t + d);
  let n = s; if (lp) { const q = A.ctx.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = lp; s.connect(q); n = q; } n.connect(g); g.connect(bus); if (wet) g.connect(A.rev); s.start(t); s.stop(t + d + .03);
}
export function hiss(d = .2, o = {}) {
  if (!A.ctx) return; const { v = .2, f = 1200, to, type = 'bandpass', q = .8, w = 0, bus = A.out, wet = 0 } = o, t = o.at || A.ctx.currentTime + w, s = A.ctx.createBufferSource(), g = A.ctx.createGain(), l = A.ctx.createBiquadFilter();
  s.buffer = A.noise; s.loop = true; l.type = type; l.Q.value = q; l.frequency.setValueAtTime(f, t); if (to) l.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0004, t + d); s.connect(l); l.connect(g); g.connect(bus); if (wet) g.connect(A.rev); s.start(t, Math.random()); s.stop(t + d + .03);
}
export const sfx = {
  step: () => hiss(.07, { v: .06, f: 300 + Math.random() * 200, type: 'lowpass' }), jump: () => tone(200, .16, { to: 420, type: 'triangle', v: .12 }), boing: () => { tone(140, .32, { to: 620, type: 'triangle', v: .25 }); tone(280, .3, { to: 1100, type: 'sine', v: .1 }); },
  ui: () => tone(660, .06, { type: 'triangle', v: .1 }), coin: () => { tone(988, .08, { v: .08 }); tone(1319, .28, { v: .08, w: .07 }); }, good: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .22, { type: 'triangle', v: .14, w: i * .07, wet: 1 })), great: () => [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, .4, { type: 'triangle', v: .15, w: i * .08, wet: 1 })),
  bad: () => { tone(220, .3, { to: 90, type: 'sawtooth', v: .12, lp: 900 }); }, hit: () => { hiss(.12, { v: .3, f: 700, to: 200 }); tone(150, .12, { to: 60, type: 'sine', v: .3 }); }, tick: () => tone(1200, .03, { v: .05 }), zap: () => { tone(1700, .16, { to: 180, type: 'sawtooth', v: .1, wet: 1 }); }, boom: () => { hiss(.7, { v: .5, f: 900, to: 60, type: 'lowpass', wet: 1 }); tone(90, .5, { to: 30, type: 'sine', v: .4 }); }, pop: () => { tone(700, .07, { to: 180, type: 'sine', v: .3 }); hiss(.05, { v: .2, f: 2400 }); },
  whoosh: (v = .15) => hiss(.4, { v, f: 400, to: 1800 }), splash: () => hiss(.6, { v: .28, f: 1400, to: 300 }), pin: () => { for (let i = 0; i < 3; i++) tone(700 + Math.random() * 900, .09, { type: 'triangle', v: .13, w: Math.random() * .12, wet: 1 }); hiss(.12, { v: .2, f: 1900 }); }, wood: () => { tone(320, .06, { to: 200, type: 'triangle', v: .25 }); hiss(.03, { v: .12, f: 1500 }); }, ding: () => { tone(1568, .8, { type: 'sine', v: .14, wet: 1 }); tone(3136, .5, { type: 'sine', v: .04, wet: 1 }); }, click: () => hiss(.03, { v: .3, f: 3200 }), howl: () => tone(260, 1.6, { to: 520, type: 'sine', v: .08, a: .5, wet: 1 }), cheer: () => { hiss(1.4, { v: .14, f: 1300, q: .5, wet: 1 }); }, camera: () => { hiss(.04, { v: .35, f: 4000 }); hiss(.05, { v: .25, f: 2500, w: .08 }); }, crunch: () => { for (let i = 0; i < 4; i++) hiss(.05, { v: .2, f: 900 + Math.random() * 2200, w: i * .03 }); },
};
export const midi = n => 440 * Math.pow(2, (n - 69) / 12);
/* tunes: bpm, chords as midi notes, and which players sit in. p pad, b bass, a arp, d drums, m melody shape */
const T = (bpm, ch, p) => ({ bpm, ch, ...p }), C = (...a) => a;
export const TUNES = {
  lobby: T(104, [C(57, 60, 64, 67), C(53, 57, 60, 64), C(48, 55, 60, 64), C(55, 59, 62, 67)], { p: .5, b: .7, a: 'tri', d: 'house' }), neon: T(118, [C(45, 60, 64, 69), C(41, 57, 60, 65), C(48, 60, 64, 67), C(43, 59, 62, 67)], { p: .35, b: 1, a: 'saw', d: 'four' }),
  cozy: T(74, [C(53, 57, 60, 64), C(52, 55, 59, 62), C(50, 57, 60, 65), C(48, 55, 59, 64)], { p: .7, b: .5, a: 'sine', d: 'lofi' }), spook: T(66, [C(45, 57, 60, 63), C(44, 56, 59, 62), C(43, 55, 58, 61), C(44, 56, 59, 62)], { p: 1, b: .3, a: 'sine', d: '' , lead: 1 }), fight: T(138, [C(40, 55, 59, 64), C(43, 55, 58, 62), C(45, 57, 60, 64), C(38, 54, 57, 62)], { p: .2, b: 1, a: 'saw', d: 'four' }),
  fair: T(120, [C(48, 60, 64, 67), C(43, 59, 62, 67), C(45, 60, 64, 69), C(41, 57, 60, 65)], { p: .15, b: .8, a: 'sq', d: 'waltz', lead: 1 }), grand: T(82, [C(48, 60, 64, 67), C(53, 57, 60, 65), C(50, 57, 62, 65), C(43, 59, 62, 65)], { p: .9, b: .4, a: 'tri', d: '' }), night: T(92, [C(50, 57, 60, 65), C(46, 58, 62, 65), C(53, 57, 60, 65), C(48, 55, 60, 64)], { p: .7, b: .6, a: 'sine', d: 'lofi' }),
  space: T(60, [C(45, 57, 64, 71), C(41, 60, 64, 69), C(48, 55, 62, 67), C(40, 59, 64, 66)], { p: 1.2, b: .3, a: 'sine', d: '' }), jingle: T(132, [C(48, 60, 64, 67), C(53, 60, 65, 69), C(43, 59, 62, 67), C(48, 60, 64, 67)], { p: .2, b: .6, a: 'bell', d: 'sleigh', lead: 1 }), sunny: T(112, [C(48, 60, 64, 67), C(45, 60, 64, 69), C(53, 57, 60, 65), C(55, 59, 62, 67)], { p: .3, b: .8, a: 'tri', d: 'house', lead: 1 }),
  deep: T(70, [C(41, 57, 60, 67), C(45, 57, 60, 64), C(38, 57, 62, 65), C(43, 58, 62, 65)], { p: 1.1, b: .4, a: 'bell', d: '' }), jungle: T(108, [C(45, 57, 60, 64), C(43, 55, 59, 62), C(41, 57, 60, 65), C(43, 55, 59, 62)], { p: .3, b: .8, a: 'tri', d: 'tribal' }), race: T(150, [C(45, 57, 60, 64), C(41, 57, 60, 65), C(48, 55, 60, 64), C(43, 55, 59, 62)], { p: .2, b: 1, a: 'saw', d: 'four', lead: 1 }),
  disco: T(122, [C(45, 60, 64, 67), C(50, 60, 65, 69), C(43, 59, 62, 65), C(48, 60, 64, 67)], { p: .4, b: 1, a: 'saw', d: 'disco' }), candy: T(126, [C(53, 60, 65, 69), C(48, 60, 64, 67), C(50, 62, 65, 69), C(46, 58, 62, 65)], { p: .2, b: .7, a: 'bell', d: 'house', lead: 1 }),
};
export function music(k) { A.tune = TUNES[k] || null; A.step = 0; A.next = 0; }
const kick = (t, v = .5) => tone(130, .22, { to: 42, type: 'sine', v, at: t, bus: A.mus }), snare = (t, v = .16) => hiss(.14, { v, f: 1900, at: t, bus: A.mus, wet: 1 }), hat = (t, v = .06, d = .04) => hiss(d, { v, f: 8200, type: 'highpass', at: t, bus: A.mus });
function band() {
  const T = A.tune; if (!T || !A.ctx || A.mvol <= .01 || A.ctx.state !== 'running') return; const now = A.ctx.currentTime, s16 = 60 / T.bpm / 4; if (A.next < now - .5) A.next = now + .06;
  while (A.next < now + .2) {
    const i = A.step++, t = A.next, bar = Math.floor(i / 16), c = T.ch[bar % T.ch.length], k = i % 16, bus = A.mus; A.next += s16 * (T.d === 'lofi' ? (i % 2 ? .86 : 1.14) : 1);
    if (T.p && k === 0) for (const n of c.slice(1)) for (const e of [-.06, .06]) tone(midi(n + e), s16 * 17, { type: 'sawtooth', v: .022 * T.p, a: s16 * 4, at: t, bus, wet: 1, lp: 900 });
    if (T.b && (T.d === 'lofi' || !T.d ? k === 0 || k === 10 : k % 4 === 2 || k === 0 || k === 7)) tone(midi(c[0] + (k === 7 ? 12 : 0) - (c[0] > 47 ? 12 : 0)), s16 * 2.4, { type: 'triangle', v: .2 * T.b, at: t, bus, lp: 700 });
    if (T.a && (T.bpm > 100 ? k % 2 === 0 : k % 4 === 0)) { const n = c[1 + ([0, 1, 2, 1, 2, 0, 1, 2][(i >> 1) % 8] + bar) % 3] + 12, ty = { tri: 'triangle', saw: 'sawtooth', sq: 'square', sine: 'sine', bell: 'sine' }[T.a]; tone(midi(n), T.a === 'bell' ? .7 : .22, { type: ty, v: T.a === 'saw' || T.a === 'sq' ? .022 : .05, at: t, bus, wet: 1, lp: 2600 }); if (T.a === 'bell') tone(midi(n) * 3.01, .25, { type: 'sine', v: .012, at: t, bus, wet: 1 }); }
    if (T.lead && bar % 4 > 1 && [0, 3, 6, 8, 11, 14].includes(k)) { const r = (bar * 7 + k * 5) % 5, n = c[1 + r % 3] + 12 + (r > 2 ? 12 : 0); tone(midi(n), s16 * 2.5, { type: T.d === '' ? 'sine' : 'triangle', v: .05, at: t, bus, wet: 1 }); }
    const D = T.d; if (D === 'four' || D === 'house' || D === 'disco') { if (k % 4 === 0) kick(t, .4); if (k % 8 === 4) snare(t); if (k % 4 === 2) hat(t, .07, D === 'disco' ? .12 : .05); else if (D !== 'house') hat(t, .025); } if (D === 'lofi') { if (k === 0 || k === 10) kick(t, .32); if (k === 4 || k === 12) snare(t, .09); if (k % 2 === 0) hat(t, .025); }
    if (D === 'waltz') { if (k % 6 === 0) kick(t, .25); else if (k % 2 === 0) hat(t, .05); } if (D === 'sleigh') { if (k % 2 === 0) hat(t, k % 4 ? .05 : .1, .08); if (k % 8 === 0) kick(t, .22); } if (D === 'tribal') { if ([0, 3, 6, 10, 12].includes(k)) tone(k % 4 ? 150 : 95, .18, { to: 60, type: 'sine', v: .3, at: t, bus }); if (k % 2) hat(t, .03); }
  }
}
