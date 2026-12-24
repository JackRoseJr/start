// Fully procedural audio: no sound files. Everything is synthesised with Web Audio.
let ctx = null, master = null, bed = null, dropG = null, muffle = null, volG = null, ringG = null, sendL = null, sendS = null, noiseBuf = null, drone = null, hum = null, buzz = null, rain = null, flies = null;

function ok() { return !!ctx; }

export function initAudio(opts) {
  if (ctx) { if (ctx.state === 'suspended' && ctx.resume) ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC && !(opts && opts.ctx)) return;
  ctx = (opts && opts.ctx) || new AC();
  master = ctx.createGain();
  master.gain.value = 0.85;
  buildBus();

  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;

  // Ambient drone: detuned low saws + sub sine through a slowly moving low-pass.
  drone = ctx.createGain();
  drone.gain.value = 0;
  drone.connect(bed);
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 240;
  lp.connect(drone);
  [[43.65, 'sawtooth', 0.22], [44.3, 'sawtooth', 0.22], [65.4, 'sine', 0.18], [87.3, 'triangle', 0.08]].forEach(([f, type, g]) => {
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
    const gn = ctx.createGain(); gn.gain.value = g;
    o.connect(gn); gn.connect(lp); o.start();
  });
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.06;
  const lg = ctx.createGain(); lg.gain.value = 130;
  lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
  drone.gain.linearRampToValueAtTime(0.32, ctx.currentTime + 5);

  // Electric hum of the bulb: follows the light level (see setHum)
  hum = ctx.createGain(); hum.gain.value = 0; hum.connect(bed);
  const hf = ctx.createBiquadFilter(); hf.type = 'bandpass'; hf.frequency.value = 220; hf.Q.value = 1.2; hf.connect(hum);
  [100, 200.7, 301].forEach((f, i) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; const g = ctx.createGain(); g.gain.value = [0.5, 0.25, 0.12][i]; o.connect(g); g.connect(hf); o.start(); });

  // Fluorescent tube buzz: mains hum at 120 Hz with bright harmonics and a little hiss (see setBuzz)
  buzz = ctx.createGain(); buzz.gain.value = 0; buzz.connect(bed);
  const bf = ctx.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = 900; bf.Q.value = 0.7; bf.connect(buzz);
  [120, 240, 360, 600, 960].forEach((f, i) => { const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = f * (1 + i * 0.0007); const g = ctx.createGain(); g.gain.value = [0.5, 0.35, 0.22, 0.12, 0.08][i]; o.connect(g); g.connect(bf); o.start(); });
  const ns = ctx.createBufferSource(); ns.buffer = noiseBuf; ns.loop = true;
  const nh = ctx.createBiquadFilter(); nh.type = 'highpass'; nh.frequency.value = 5200; const ng = ctx.createGain(); ng.gain.value = 0.12;
  ns.connect(nh); nh.connect(ng); ng.connect(buzz); ns.start();

  // Rain on a roof: broadband noise, rolled off at both ends (see setRain)
  rain = ctx.createGain(); rain.gain.value = 0; rain.connect(bed);
  const rs = ctx.createBufferSource(); rs.buffer = noiseBuf; rs.loop = true;
  const rh = ctx.createBiquadFilter(); rh.type = 'highpass'; rh.frequency.value = 1400;
  const rl = ctx.createBiquadFilter(); rl.type = 'lowpass'; rl.frequency.value = 7500;
  rs.connect(rh); rh.connect(rl); rl.connect(rain); rs.start();

  // A swarm of flies: a few detuned wobbling saws through a band-pass (see setFlies)
  flies = ctx.createGain(); flies.gain.value = 0; flies.connect(bed);
  const ff = ctx.createBiquadFilter(); ff.type = 'bandpass'; ff.frequency.value = 520; ff.Q.value = 2.5; ff.connect(flies);
  [148, 163, 177, 191].forEach((f, i) => {
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
    const lf = ctx.createOscillator(); lf.frequency.value = 3 + i * 1.7; const lg = ctx.createGain(); lg.gain.value = 22; lf.connect(lg); lg.connect(o.frequency); lf.start();
    const g = ctx.createGain(); g.gain.value = 0.25; o.connect(g); g.connect(ff); o.start();
  });
}

// ---------------------------------------------------------------- the output bus
//   sources -> master -> (dry | long reverb | short reverb) -> dropout gate -> muffle filter -> volume -> limiter -> out
//   beds (drone, hum, rain, wind, music...) go through `bed` first so they can be ducked on their own.
function impulse(seconds, tau, seed, early) {
  const sr = ctx.sampleRate, n = Math.floor(seconds * sr), b = ctx.createBuffer(2, n, sr);
  let s = seed >>> 0;
  const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c); let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr, a = Math.exp(-t / tau), k = Math.min(0.97, 0.35 + t * 0.35);   // the tail darkens as it dies
      lp = lp * k + (rnd() * 2 - 1) * (1 - k);
      d[i] = lp * a * 2.2;
    }
    for (let e = 0; e < early; e++) {                                                   // far walls: a few discrete slap-backs
      const t = 0.04 + rnd() * 0.32, i = Math.floor(t * sr); if (i < n) d[i] += (rnd() < 0.5 ? -1 : 1) * (0.5 - t) * 1.1;
    }
  }
  return b;
}
const OPEN = () => Math.min(20000, ctx.sampleRate * 0.49);
function buildBus() {
  bed = ctx.createGain(); bed.connect(master);
  const dry = ctx.createGain(); master.connect(dry);
  dropG = ctx.createGain(); dropG.gain.value = 1; dry.connect(dropG);
  const mkRev = (buf, send) => { const cv = ctx.createConvolver(); cv.buffer = buf; master.connect(send); send.connect(cv); const w = ctx.createGain(); w.gain.value = 1; cv.connect(w); w.connect(dropG); };
  sendL = ctx.createGain(); sendL.gain.value = 0.3; sendS = ctx.createGain(); sendS.gain.value = 0.04;
  mkRev(impulse(5.2, 0.75, 1234, 14), sendL);
  mkRev(impulse(0.7, 0.085, 777, 2), sendS);
  muffle = ctx.createBiquadFilter(); muffle.type = 'lowpass'; muffle.frequency.value = OPEN(); muffle.Q.value = 0.5;
  dropG.connect(muffle);
  volG = ctx.createGain(); volG.gain.value = 1; muffle.connect(volG);
  const lim = ctx.createDynamicsCompressor();
  lim.threshold.value = -14; lim.knee.value = 8; lim.ratio.value = 10; lim.attack.value = 0.004; lim.release.value = 0.22;
  volG.connect(lim); lim.connect(ctx.destination);
  // the ringing in your ears sits after the muffle (it is inside your head) but before the limiter
  ringG = ctx.createGain(); ringG.gain.value = 0; ringG.connect(lim);
  [6180, 6196, 8420].forEach((f, i) => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; const g = ctx.createGain(); g.gain.value = [1, 0.8, 0.35][i]; o.connect(g); g.connect(ringG); o.start(); });
}
export const getCtx = () => ctx;
export const getMaster = () => master;
export const getBed = () => bed;
export const getNoise = () => noiseBuf;
// a standing filter on everything (a camera's microphone, a wall): 0 = open
export function setFilter(hz, tc = 0.3) { if (!muffle || !ctx) return; const t = ctx.currentTime; muffle.frequency.cancelScheduledValues(t); muffle.frequency.setTargetAtTime(hz > 0 ? hz : OPEN(), t, tc); }
export function setVolume(v) { if (volG && ctx) volG.gain.setTargetAtTime(Math.max(0, Math.min(1.5, v)), ctx.currentTime, 0.05); }
export function setDuck(level, tc = 0.5) { if (bed && ctx) bed.gain.setTargetAtTime(Math.max(0, level), ctx.currentTime, tc); }
const ZONES = { main: [0.3, 0.04], hall: [0.26, 0.09], corr: [0.03, 0.24], room: [0.4, 0.02] };
export function setZone(name) {
  if (!ctx || !sendL) return; const z = ZONES[name] || ZONES.main;
  sendL.gain.setTargetAtTime(z[0], ctx.currentTime, 0.9); sendS.gain.setTargetAtTime(z[1], ctx.currentTime, 0.9);
}
// everything cuts out for a moment (optionally stuttering first, like a broken stream), then snaps back
export function dropout(dur = 0.6, stutter = false) {
  if (!dropG || !ctx) return; const g = dropG.gain, t = ctx.currentTime; let at = t + 0.005;
  g.cancelScheduledValues(t); g.setValueAtTime(1, t);
  if (stutter) for (let i = 0; i < 3; i++) { g.setValueAtTime(1, at); g.linearRampToValueAtTime(0, at + 0.005); g.setValueAtTime(0, at + 0.04); g.linearRampToValueAtTime(1, at + 0.046); at += 0.11; }
  g.setValueAtTime(1, at); g.linearRampToValueAtTime(0, at + 0.012); g.setValueAtTime(0, at + dur); g.linearRampToValueAtTime(1, at + dur + 0.03);
}
// a shock: the world goes underwater, a thin whine rings in, and both fade over several seconds
export function shock(k = 1) {
  if (!muffle || !ctx) return; k = Math.max(0, Math.min(1, k)); const t = ctx.currentTime;
  muffle.frequency.cancelScheduledValues(t); muffle.frequency.setValueAtTime(260 + (1 - k) * 1500, t);
  muffle.frequency.setTargetAtTime(OPEN(), t + 0.5 + k * 0.9, 0.7 + k * 1.1);
  const r = ringG.gain; r.cancelScheduledValues(t); r.setValueAtTime(0, t); r.linearRampToValueAtTime(0.004 + 0.02 * k, t + 0.2); r.setTargetAtTime(0, t + 1.4 + 2.4 * k, 1.3 + 2.2 * k);
}
export function setRain(level) {
  if (!rain || !ctx) return;
  rain.gain.setTargetAtTime(0.075 * Math.max(0, Math.min(2, level)), ctx.currentTime, 0.3);
}
export function setFlies(level) {
  if (!flies || !ctx) return;
  flies.gain.setTargetAtTime(0.06 * Math.max(0, Math.min(1.5, level)), ctx.currentTime, 0.2);
}
// a drop landing in a puddle: a short sine ping dropping in pitch, a tick of noise
export function drip(vol = 0.5, p = 0) {
  const f = 900 + Math.random() * 700;
  tone({ type: 'sine', f0: f, f1: f * 0.45, dur: 0.12, peak: 0.16 * vol, a: 0.002, p });
  burst({ dur: 0.03, f0: 4200, f1: 2200, q: 1.5, peak: 0.07 * vol, type: 'highpass', a: 0.001, p });
}
export function caw(vol = 0.5, p = 0) {
  const f = 520 + Math.random() * 120;
  tone({ type: 'sawtooth', f0: f, f1: f * 0.62, dur: 0.28, peak: 0.1 * vol, lp: 1700, a: 0.02, p });
  tone({ type: 'sawtooth', f0: f * 1.02, f1: f * 0.6, dur: 0.24, peak: 0.07 * vol, lp: 1500, a: 0.02, delay: 0.3, p });
}
export function wingFlap(vol = 0.5) {
  for (let i = 0; i < 4; i++) burst({ dur: 0.07, f0: 700, f1: 260, q: 0.8, peak: 0.16 * vol, type: 'lowpass', a: 0.01, delay: i * 0.1 });
}
export function clank(vol = 0.5, p = 0) {
  tone({ type: 'square', f0: 640, f1: 410, dur: 0.12, peak: 0.07 * vol, lp: 2600, a: 0.001, p });
  tone({ type: 'sine', f0: 1180, f1: 1000, dur: 0.4, peak: 0.05 * vol, a: 0.001, p });
}
// a wooden knock / thump from something else in the house
export function thump(vol = 0.5, p = 0) {
  tone({ type: 'sine', f0: 95, f1: 40, dur: 0.18, peak: 0.4 * vol, a: 0.002, p });
  burst({ dur: 0.08, f0: 500, f1: 150, q: 0.8, peak: 0.2 * vol, type: 'lowpass', a: 0.002, p });
}
export function setBuzz(level) {
  if (!buzz || !ctx) return;
  buzz.gain.setTargetAtTime(0.05 * Math.max(0, Math.min(1.5, level)), ctx.currentTime, 0.015);
}
// the click/crack of a tube striking or dropping out
export function tubeTick(vol = 0.5) {
  burst({ dur: 0.05, f0: 4200, f1: 2500, q: 1.0, peak: 0.28 * vol, type: 'highpass', a: 0.001 });
  tone({ type: 'square', f0: 1500, f1: 300, dur: 0.04, peak: 0.07 * vol, lp: 4000, a: 0.001 });
}
// the mains cut out: a heavy thunk, a falling whine, and everything electric dies
export function powerDown() {
  tone({ type: 'sine', f0: 70, f1: 28, dur: 0.6, peak: 0.55, a: 0.003 });
  burst({ dur: 0.09, f0: 2500, f1: 600, q: 0.8, peak: 0.4, type: 'highpass', a: 0.001 });
  tone({ type: 'sawtooth', f0: 1800, f1: 70, dur: 0.7, peak: 0.1, lp: 3000, a: 0.002 });
}
// and back: a relay slams, a rising whine, a surge of hum
export function powerUp() {
  burst({ dur: 0.07, f0: 3000, f1: 1200, q: 0.9, peak: 0.45, type: 'highpass', a: 0.001 });
  tone({ type: 'sine', f0: 55, f1: 40, dur: 0.5, peak: 0.45, a: 0.003, delay: 0.02 });
  tone({ type: 'sawtooth', f0: 90, f1: 1400, dur: 0.55, peak: 0.09, lp: 3500, a: 0.01, delay: 0.05 });
}
export function setHum(level) {
  if (!hum || !ctx) return;
  hum.gain.setTargetAtTime(0.045 * Math.max(0, Math.min(1.4, level)), ctx.currentTime, 0.02);
}

export function suspendAudio() { if (ctx && ctx.state === 'running') ctx.suspend(); }
export function resumeAudio() { if (ctx && ctx.state === 'suspended') ctx.resume(); }

function pan(p) {
  if (!ctx.createStereoPanner) return null;
  const s = ctx.createStereoPanner(); s.pan.value = Math.max(-1, Math.min(1, p)); return s;
}

function chain(nodes) {
  for (let i = 0; i < nodes.length - 1; i++) nodes[i].connect(nodes[i + 1]);
  return nodes[0];
}

function tone({ type = 'sine', f0 = 440, f1 = f0, dur = 0.3, peak = 0.3, a = 0.005, lp = 0, p = 0, delay = 0 }) {
  if (!ok()) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(); o.type = type;
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  const nodes = [o, g];
  if (lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; nodes.push(f); }
  const pn = pan(p); if (pn) nodes.push(pn);
  nodes.push(master);
  chain(nodes);
  o.start(t); o.stop(t + dur + 0.05);
}

function burst({ dur = 0.12, f0 = 800, f1 = f0, q = 1, peak = 0.3, type = 'bandpass', a = 0.004, p = 0, delay = 0 }) {
  if (!ok()) return;
  const t = ctx.currentTime + delay;
  const s = ctx.createBufferSource(); s.buffer = noiseBuf;
  s.loop = true;
  const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  const nodes = [s, f, g];
  const pn = pan(p); if (pn) nodes.push(pn);
  nodes.push(master);
  chain(nodes);
  s.start(t, Math.random()); s.stop(t + dur + 0.05);
}

export function footstep(run) {
  burst({ dur: 0.09, f0: run ? 420 : 300, f1: 140, q: 0.9, peak: run ? 0.32 : 0.18, type: 'lowpass' });
  tone({ type: 'sine', f0: 90, f1: 45, dur: 0.08, peak: run ? 0.22 : 0.12 });
}
export function doorCreak(open = true) {
  burst({ dur: 0.9, f0: open ? 300 : 700, f1: open ? 900 : 260, q: 9, peak: 0.12, type: 'bandpass', a: 0.1 });
  tone({ type: 'sawtooth', f0: open ? 110 : 190, f1: open ? 210 : 90, dur: 0.8, peak: 0.05, lp: 500, a: 0.15 });
}
export function pickup() {
  [880, 1318.5, 1760].forEach((f, i) => tone({ type: 'sine', f0: f, dur: 0.5, peak: 0.16, delay: i * 0.07 }));
}
export function keyPickup() {
  [523.3, 784, 1046.5, 1568].forEach((f, i) => tone({ type: 'triangle', f0: f, dur: 0.9, peak: 0.16, delay: i * 0.1 }));
  tone({ type: 'sine', f0: 130, dur: 1.4, peak: 0.2, a: 0.05 });
}
export function click() { burst({ dur: 0.03, f0: 2400, q: 3, peak: 0.2, type: 'highpass' }); }
export function hurt() {
  burst({ dur: 0.35, f0: 600, f1: 90, q: 0.7, peak: 0.55, type: 'lowpass' });
  tone({ type: 'sawtooth', f0: 160, f1: 40, dur: 0.4, peak: 0.3, lp: 400 });
}
export function stinger() {
  tone({ type: 'sawtooth', f0: 466, f1: 440, dur: 1.1, peak: 0.12, lp: 1800, a: 0.01 });
  tone({ type: 'sawtooth', f0: 493, f1: 466, dur: 1.1, peak: 0.12, lp: 1800, a: 0.01 });
  tone({ type: 'square', f0: 70, f1: 35, dur: 0.9, peak: 0.18, lp: 300 });
  burst({ dur: 0.7, f0: 3000, f1: 400, q: 1.5, peak: 0.25, type: 'bandpass' });
}
export function growl(gain = 0.5, p = 0) {
  tone({ type: 'sawtooth', f0: 82, f1: 48, dur: 1.2, peak: 0.28 * gain, lp: 380, a: 0.2, p });
  burst({ dur: 1.0, f0: 300, f1: 140, q: 2, peak: 0.16 * gain, type: 'bandpass', a: 0.2, p });
}
export function heartbeat(strength = 1) {
  tone({ type: 'sine', f0: 62, f1: 38, dur: 0.16, peak: 0.55 * strength, a: 0.01 });
  tone({ type: 'sine', f0: 56, f1: 34, dur: 0.18, peak: 0.4 * strength, a: 0.01, delay: 0.2 });
}
export function gateOpen() {
  burst({ dur: 2.2, f0: 120, f1: 380, q: 6, peak: 0.25, type: 'bandpass', a: 0.2 });
  tone({ type: 'square', f0: 55, f1: 80, dur: 2.2, peak: 0.1, lp: 260, a: 0.2 });
}
export function thunder() {
  burst({ dur: 3.2, f0: 220, f1: 40, q: 0.6, peak: 0.5, type: 'lowpass', a: 0.25 });
}
export function win() {
  [392, 523.3, 659.3, 784, 1046.5].forEach((f, i) => tone({ type: 'triangle', f0: f, dur: 1.6, peak: 0.14, delay: i * 0.18 }));
}
export function lose() {
  tone({ type: 'sawtooth', f0: 220, f1: 40, dur: 2.2, peak: 0.22, lp: 600, a: 0.05 });
}

export function zap() {
  burst({ dur: 0.18, f0: 6000, f1: 700, q: 1.2, peak: 0.45, type: 'highpass', a: 0.002 });
  tone({ type: 'square', f0: 900, f1: 60, dur: 0.25, peak: 0.12, lp: 2500, a: 0.002 });
  tone({ type: 'sine', f0: 60, f1: 30, dur: 0.5, peak: 0.25, a: 0.01, delay: 0.05 });
}
