// Chiptune engine: pulse 12.5/25/50 %, triangle bass, noise drums, echo. All melodies are generated from seeds (original).
const AU = { ctx: null, master: null, mus: null, sfxg: null, dly: null, on: true, track: null, layer: 4, step: 0, nextT: 0, timer: 0, gains: {}, duty: {}, nb: null, started: false };
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
function rngS(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function audioInit() {
  if (AU.ctx) { if (AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => { }); return; }
  try {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const ctx = AU.ctx = new C();
    AU.master = ctx.createGain(); AU.master.gain.value = AU.on ? 0.55 : 0; AU.master.connect(ctx.destination);
    AU.mus = ctx.createGain(); AU.mus.gain.value = 0.7; AU.mus.connect(AU.master);
    AU.sfxg = ctx.createGain(); AU.sfxg.gain.value = 0.8; AU.sfxg.connect(AU.master);
    AU.dly = ctx.createDelay(1); AU.dly.delayTime.value = 0.19; const fb = ctx.createGain(); fb.gain.value = 0.34; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
    AU.dly.connect(lp); lp.connect(fb); fb.connect(AU.dly); lp.connect(AU.mus);
    for (const d of [0.125, 0.25, 0.5]) {
      const re = new Float32Array(33), im = new Float32Array(33);
      for (let n = 1; n < 33; n++) { const a = 2 / (n * Math.PI) * Math.sin(n * Math.PI * d); re[n] = a * Math.cos(n * Math.PI * d); im[n] = a * Math.sin(n * Math.PI * d); }
      AU.duty[d] = ctx.createPeriodicWave(re, im);
    }
    const len = ctx.sampleRate; AU.nb = ctx.createBuffer(1, len, ctx.sampleRate); const dd = AU.nb.getChannelData(0); let lf = 0x7fff;
    for (let i = 0; i < len; i++) { const bit = ((lf ^ (lf >> 1)) & 1); lf = (lf >> 1) | (bit << 14); dd[i] = (lf & 1) ? 1 : -1; if (i % 3) dd[i] = dd[i - 1]; }
    for (const k of ['arp', 'lead', 'bass', 'drum', 'oct']) { const g = ctx.createGain(); g.gain.value = 0; g.connect(AU.mus); AU.gains[k] = g; }
    AU.gains.lead.connect(AU.dly); AU.gains.oct.connect(AU.dly);
    AU.timer = setInterval(sched, 25); AU.started = true;
  } catch (e) { AU.ctx = null; }
}
function setSound(on) { AU.on = on; if (AU.master) AU.master.gain.value = on ? 0.55 : 0; try { localStorage.setItem('lr-snd', on ? '1' : '0'); } catch (e) { } }

// ───── tone helpers ─────
function osc(kind, f0, f1, t0, dur, vol, dest, att = 0.004) {
  const ctx = AU.ctx; if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  if (typeof kind === 'number') o.setPeriodicWave(AU.duty[kind]); else o.type = kind;
  o.frequency.setValueAtTime(f0, t0); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + att); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(dest); o.start(t0); o.stop(t0 + dur + 0.02);
}
function nz(t0, dur, vol, dest, f = 4000, f1 = 0, rate = 1) {
  const ctx = AU.ctx; if (!ctx) return;
  const s = ctx.createBufferSource(); s.buffer = AU.nb; s.loop = true; s.playbackRate.value = rate;
  const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.setValueAtTime(f, t0); fl.Q.value = 0.8; if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(fl); fl.connect(g); g.connect(dest); s.start(t0); s.stop(t0 + dur + 0.02);
}
let lastSfx = {};
function sfx(name, p = 0) {
  const ctx = AU.ctx; if (!ctx || !AU.on) return; const t = ctx.currentTime, d = AU.sfxg;
  const now = performance.now(); if (lastSfx[name] && now - lastSfx[name] < 40) return; lastSfx[name] = now;
  switch (name) {
    case 'jump': osc(0.25, 260, 520, t, 0.14, 0.22, d); break;
    case 'land': nz(t, 0.06, 0.12, d, 500); break;
    case 'gem': [784, 1047, 1319, 1568].forEach((f, i) => osc(0.5, f, f, t + i * 0.04, 0.12, 0.2, d)); break;
    case 'oil': [330, 440, 554, 659].forEach((f, i) => osc(0.25, f, f, t + i * 0.05, 0.2, 0.2, d)); break;
    case 'oilbreak': nz(t, 0.3, 0.3, d, 3000, 300); osc(0.5, 700, 150, t, 0.25, 0.2, d); break;
    case '1up': [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => osc(0.5, f, f, t + i * 0.07, 0.15, 0.22, d)); break;
    case 'tick': osc(0.125, 880, 880, t, 0.05, 0.14, d); break;
    case 'shoot': osc(0.5, 600, 140, t, 0.16, 0.22, d); nz(t, 0.1, 0.16, d, 2000, 500); break;
    case 'swim': nz(t, 0.14, 0.12, d, 700, 1600); osc(0.25, 300, 500, t, 0.1, 0.1, d); break;
    case 'switch': osc(0.5, 330, 330, t, 0.07, 0.22, d); osc(0.5, 660, 660, t + 0.07, 0.12, 0.22, d); nz(t + 0.1, 0.25, 0.14, d, 500, 200); break;
    case 'thud': nz(t, 0.18, 0.3, d, 300, 80); osc(0.5, 120, 50, t, 0.18, 0.3, d); break;
    case 'chase': osc(0.125, 120, 60, t, 0.9, 0.25, d); nz(t, 0.9, 0.22, d, 600, 150); break;
    case 'skid': nz(t, 0.08, 0.1, d, 2400, 900); break;
    case 'combo': osc(0.5, 600 + p * 120, 900 + p * 160, t, 0.12, 0.22, d); osc(0.25, 900 + p * 160, 1200 + p * 200, t + 0.06, 0.12, 0.2, d); break;
    case 'stomp': osc(0.5, 420, 110, t, 0.14, 0.3, d); nz(t, 0.08, 0.18, d, 1200); break;
    case 'hurt': osc(0.125, 520, 70, t, 0.4, 0.3, d); nz(t, 0.2, 0.2, d, 900); break;
    case 'spark': osc(0.5, 988, 988, t, 0.05, 0.16, d); osc(0.5, 1480, 1480, t + 0.05, 0.1, 0.16, d); break;
    case 'ember': [523, 659, 784, 1047, 1319].forEach((f, i) => osc(0.25, f, f, t + i * 0.06, 0.16, 0.22, d)); break;
    case 'flare': nz(t, 0.35, 0.3, d, 800, 5000); osc(0.5, 200, 900, t, 0.3, 0.14, d); break;
    case 'lamp': [392, 587, 784, 988].forEach((f, i) => { osc(0.5, f, f, t + i * 0.07, 0.4, 0.2, d); }); break;
    case 'spring': osc(0.25, 160, 820, t, 0.22, 0.26, d); break;
    case 'bhit': osc(0.125, 300, 60, t, 0.45, 0.35, d); nz(t, 0.35, 0.3, d, 600, 120); break;
    case 'bdie': nz(t, 1.6, 0.4, d, 2000, 80); [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6].forEach((o, i) => osc(0.5, 600 - i * 70, 120, t + o, 0.2, 0.18, d)); break;
    case 'death': [440, 392, 349, 294, 262, 196].forEach((f, i) => osc(0.25, f, f * 0.96, t + i * 0.1, 0.2, 0.25, d)); break;
    case 'menu': osc(0.5, 660, 660, t, 0.06, 0.18, d); break;
    case 'ok': osc(0.5, 660, 660, t, 0.06, 0.2, d); osc(0.5, 990, 990, t + 0.07, 0.12, 0.2, d); break;
    case 'no': osc(0.5, 160, 140, t, 0.14, 0.22, d); break;
    case 'blip': osc(0.5, 300 + p * 90, 300 + p * 90, t, 0.035, 0.12, d, 0.002); break;
    case 'crumble': nz(t, 0.25, 0.2, d, 400, 120); break;
    case 'geyser': nz(t, 0.5, 0.22, d, 300, 1200); break;
    case 'crush': osc('square', 90, 40, t, 0.16, 0.3, d); nz(t, 0.14, 0.3, d, 300); break;
    case 'shard': osc(0.125, 1200, 400, t, 0.18, 0.15, d); break;
    case 'whoosh': nz(t, 0.5, 0.16, d, 500, 2500); break;
    case 'door': nz(t, 0.7, 0.3, d, 200, 100); osc('square', 70, 50, t, 0.6, 0.2, d); break;
    case 'clear': [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => osc(0.25, f, f, t + i * 0.11, 0.22, 0.24, d)); osc(0.5, 262, 262, t, 0.9, 0.18, d); break;
    case 'beacon': [262, 330, 392, 523, 659, 784, 1047, 1319].forEach((f, i) => { osc(0.25, f, f, t + i * 0.13, 0.5, 0.22, d); osc('triangle', f / 2, f / 2, t + i * 0.13, 0.5, 0.25, d); }); break;
    case 'ping': osc(0.5, 1568, 1568, t, 0.2, 0.12, d); break;
  }
}

// ───── track generator ─────
const SCALES = { maj: [0, 2, 4, 5, 7, 9, 11], min: [0, 2, 3, 5, 7, 8, 10], dor: [0, 2, 3, 5, 7, 9, 10], lyd: [0, 2, 4, 6, 7, 9, 11], phr: [0, 1, 3, 5, 7, 8, 10], mix: [0, 2, 4, 5, 7, 9, 10], hmin: [0, 2, 3, 5, 7, 8, 11] };
const TRACKS = {
  title: { bpm: 84, root: 57, sc: 'min', prog: [0, 5, 2, 6], seed: 11, duty: 0.25, drums: 0, dens: 0.5 },
  realm: { bpm: 96, root: 60, sc: 'dor', prog: [0, 3, 5, 4], seed: 21, duty: 0.25, drums: 1, dens: 0.6 },
  w1: { bpm: 132, root: 62, sc: 'maj', prog: [0, 4, 5, 3], seed: 31, duty: 0.25, drums: 2, dens: 0.8 },
  w2: { bpm: 112, root: 57, sc: 'dor', prog: [0, 5, 3, 4], seed: 41, duty: 0.5, drums: 2, dens: 0.65 },
  w3: { bpm: 124, root: 52, sc: 'phr', prog: [0, 1, 5, 0], seed: 51, duty: 0.125, drums: 3, dens: 0.8 },
  w4: { bpm: 140, root: 64, sc: 'lyd', prog: [0, 1, 4, 5], seed: 61, duty: 0.25, drums: 2, dens: 0.85 },
  w5: { bpm: 118, root: 55, sc: 'hmin', prog: [0, 5, 3, 4], seed: 71, duty: 0.125, drums: 3, dens: 0.75 },
  boss: { bpm: 152, root: 50, sc: 'min', prog: [0, 0, 5, 4], seed: 81, duty: 0.125, drums: 4, dens: 1 },
  hush: { bpm: 144, root: 48, sc: 'hmin', prog: [0, 5, 0, 4], seed: 91, duty: 0.125, drums: 4, dens: 1 },
  sad: { bpm: 66, root: 55, sc: 'min', prog: [0, 5, 3, 4], seed: 101, duty: 0.5, drums: 0, dens: 0.35 },
  hope: { bpm: 100, root: 60, sc: 'maj', prog: [0, 4, 5, 3], seed: 111, duty: 0.25, drums: 1, dens: 0.55 },
  dawn: { bpm: 76, root: 62, sc: 'maj', prog: [0, 3, 4, 0], seed: 121, duty: 0.5, drums: 0, dens: 0.45 },
  win: { bpm: 120, root: 60, sc: 'maj', prog: [0, 4, 5, 4], seed: 131, duty: 0.25, drums: 1, dens: 0.7 }
};
const DRUMS = {
  0: { k: [], s: [], h: [] }, 1: { k: [0, 8], s: [], h: [4, 12] },
  2: { k: [0, 6, 8], s: [4, 12], h: [2, 6, 10, 14] },
  3: { k: [0, 3, 8, 11], s: [4, 12], h: [0, 2, 4, 6, 8, 10, 12, 14] },
  4: { k: [0, 2, 6, 8, 10, 14], s: [4, 12, 15], h: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }
};
function buildTrack(name) {
  const P = TRACKS[name]; if (!P) return null;
  const r = rngS(P.seed), sc = SCALES[P.sc], N = 128;
  const deg = (d) => { const o = Math.floor(d / 7), i = ((d % 7) + 7) % 7; return P.root + sc[i] + 12 * o; };
  const lead = [], arp = [], bass = [], oct = [];
  const rhythms = [[0, 3, 6, 8, 10, 12, 14], [0, 2, 4, 6, 8, 11, 14], [0, 4, 6, 8, 12, 14], [0, 3, 4, 7, 8, 10, 12], [0, 6, 8, 10, 12, 13, 14]];
  const mk = (rootDeg, rh) => { let d = rootDeg + 7 + [0, 2, 4][Math.floor(r() * 3)]; const ev = []; rh.forEach((st, i) => { if (r() > P.dens + 0.15 && i) return; const mv = [-2, -1, -1, 0, 1, 1, 2, 3][Math.floor(r() * 8)]; d += mv; d = Math.max(rootDeg + 2, Math.min(rootDeg + 13, d)); ev.push([st, d, i === rh.length - 1 ? 3 : 2]); }); return ev; };
  const mA = rhythms[Math.floor(r() * rhythms.length)], mB = rhythms[Math.floor(r() * rhythms.length)];
  const phr = [mk(P.prog[0], mA), mk(P.prog[1], mB)];
  for (let bar = 0; bar < 8; bar++) {
    const ch = P.prog[Math.floor(bar / 2) % 4], b0 = bar * 16, half = bar % 2;
    // lead: A, A', B, A resolves
    const sec = Math.floor(bar / 2), base = (sec === 2 ? phr[1] : phr[0]);
    const trans = sec === 1 ? 1 : sec === 3 ? -1 : 0, shiftDeg = ch - P.prog[0];
    const ev = base.map(([st, d, l]) => [st, d + shiftDeg + (sec === 1 && half ? trans : 0), l]);
    if (half === 0 || sec % 2 === 1) for (const [st, d, l] of ev) lead.push({ s: b0 + st, n: deg(d), l });
    else for (const [st, d, l] of ev) lead.push({ s: b0 + st, n: deg(d + (st > 7 ? 2 : 0)), l });
    // arp: chord tones 16ths
    const tones = [ch, ch + 2, ch + 4, ch + 7], pat = [0, 1, 2, 3, 2, 1, 2, 3];
    for (let i = 0; i < 16; i++) if (i % 2 === 0 || P.dens > 0.7) arp.push({ s: b0 + i, n: deg(tones[pat[i % 8]] + 7), l: 1 });
    // bass
    const bp = [0, 8, 10, 12];
    for (const o of bp) bass.push({ s: b0 + o, n: deg(ch) - 12 + (o === 10 ? 12 : 0), l: o === 0 ? 7 : 2 });
    // octave lead doubling for peak layer
    for (const [st, d, l] of ev) oct.push({ s: b0 + st, n: deg(d + shiftDeg * 0) + 12, l });
  }
  return { P, N, lead, arp, bass, oct, d: DRUMS[P.drums] };
}
function setMusic(name, layer = 4) {
  AU.layer = layer; if (AU.trackName === name) return;
  AU.trackName = name; AU.track = name ? buildTrack(name) : null; AU.step = 0; AU.nextT = AU.ctx ? AU.ctx.currentTime + 0.08 : 0;
}
function setLayer(l) { AU.layer = l; }
function sched() {
  const ctx = AU.ctx, T = AU.track; if (!ctx || !T) return;
  const spb = 60 / T.P.bpm / 4, G = AU.gains, now = ctx.currentTime;
  if (AU.nextT < now - 0.5) AU.nextT = now + 0.05;
  const lv = AU.layer, tgt = { arp: lv >= 1 ? 1 : 0, bass: 1, lead: lv >= 2 ? 1 : 0, drum: lv >= 3 ? 1 : 0, oct: lv >= 4 ? 1 : 0 };
  for (const k in tgt) G[k].gain.setTargetAtTime(tgt[k] * ({ arp: 0.5, bass: 1, lead: 1, drum: 0.9, oct: 0.45 }[k]), now, 0.15);
  while (AU.nextT < now + 0.18) {
    const s = AU.step % T.N, t = AU.nextT, sw = (s % 2) ? spb * 0.04 : 0;
    for (const e of T.lead) if (e.s === s) { osc(T.P.duty, mtof(e.n), mtof(e.n), t + sw, spb * e.l * 0.95, 0.2, G.lead, 0.006); }
    for (const e of T.oct) if (e.s === s) osc(0.5, mtof(e.n), mtof(e.n), t, spb * e.l * 0.9, 0.12, G.oct, 0.006);
    for (const e of T.arp) if (e.s === s) osc(0.125, mtof(e.n), mtof(e.n), t, spb * 0.9, 0.1, G.arp, 0.003);
    for (const e of T.bass) if (e.s === s) osc('triangle', mtof(e.n), mtof(e.n), t, spb * e.l * 0.9, 0.5, G.bass, 0.004);
    const b = s % 16;
    if (T.d.k.includes(b)) osc('sine', 160, 45, t, 0.14, 0.7, G.drum);
    if (T.d.s.includes(b)) nz(t, 0.11, 0.5, G.drum, 1800);
    if (T.d.h.includes(b)) nz(t, 0.03, 0.18, G.drum, 7000);
    AU.nextT += spb; AU.step++;
  }
}
