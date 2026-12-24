// The soundscape director. Everything here is synthesised (no sound files):
// pre-rendered one-shots (voices, creaks, bells...) are generated once into buffers, and played through
// HRTF panners so they can sit behind you, in the next room, or overhead. Continuous beds (sub-bass,
// infrasound, wind, the score) are live oscillators. A small director schedules events around a slowly
// moving "tension" value, and a few of them take over the whole mix (silence, dropouts, ear-ringing).
import * as A from './audio.js';

const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const mulberry = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// ---------------------------------------------------------------- tiny DSP for the pre-rendered buffers
function bp(f, q, sr) {                      // RBJ band-pass, 0 dB peak
  const w = TAU * f / sr, al = Math.sin(w) / (2 * q), c = Math.cos(w), a0 = 1 + al;
  const b0 = al / a0, b2 = -al / a0, a1 = -2 * c / a0, a2 = (1 - al) / a0;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return x => { const y = b0 * x + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; };
}
const lp1 = (f, sr) => { const a = Math.exp(-TAU * f / sr); let y = 0; return x => (y = y * a + x * (1 - a)); };
const hp1 = (f, sr) => { const l = lp1(f, sr); return x => x - l(x); };
function norm(d, peak = 0.9) { let m = 1e-6; for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > m) m = a; } const k = peak / m; for (let i = 0; i < d.length; i++) d[i] *= k; return d; }
function toBuf(ctx, d) { const b = ctx.createBuffer(1, d.length, ctx.sampleRate); b.getChannelData(0).set(d); return b; }
function reversed(ctx, b) { const o = ctx.createBuffer(1, b.length, b.sampleRate); const d = o.getChannelData(0); d.set(b.getChannelData(0)); d.reverse(); return o; }

// vowel formants (F1, F2, F3)
const V = { a: [730, 1090, 2440], e: [530, 1840, 2480], i: [270, 2290, 3010], o: [570, 840, 2410], u: [300, 870, 2240], ae: [660, 1720, 2410] };
const VOW = Object.keys(V);

// syllables = [{t, d, v:[F1,F2,F3], f0, amp, cons}] -> breathy (whisper) or voiced speech-like audio
function voiceBuf(sr, dur, syl, o, rnd) {
  const n = Math.floor(dur * sr), out = new Float32Array(n), fs = o.fs || 1;
  const hiss = bp(5600, 1.4, sr);
  for (const s of syl) {
    const i0 = Math.floor(s.t * sr), len = Math.floor(s.d * sr), v = s.v;
    const F = [bp(v[0] * fs, o.whisper ? 7 : 6, sr), bp(v[1] * fs, 9, sr), bp(v[2] * fs, 12, sr)], G = [1, 0.7, 0.35];
    let ph = 0;
    for (let k = 0; k < len && i0 + k < n; k++) {
      const u = k / len, env = Math.pow(Math.sin(Math.PI * Math.pow(u, o.skew || 0.85)), 1.5), t = (i0 + k) / sr;
      let x;
      if (o.whisper) x = rnd() * 2 - 1;
      else { const f = s.f0 * (1 + 0.012 * Math.sin(TAU * 5.4 * t)) * (1 - 0.18 * u); ph += f / sr; if (ph > 1) ph -= 1; x = (ph * 2 - 1) * 0.9 + (rnd() * 2 - 1) * (o.breath || 0.12); }
      let y = 0; for (let j = 0; j < 3; j++) y += G[j] * F[j](x);
      if (s.cons && k < 0.05 * sr) y += hiss(rnd() * 2 - 1) * 1.6 * (1 - k / (0.05 * sr));
      out[i0 + k] += y * env * s.amp;
    }
  }
  return out;
}
function whisperSyl(rnd) {
  const syl = []; let t = 0.05; const n = 3 + Math.floor(rnd() * 4);
  for (let i = 0; i < n; i++) { const d = 0.13 + rnd() * 0.13; syl.push({ t, d, v: V[VOW[Math.floor(rnd() * VOW.length)]], amp: 0.55 + rnd() * 0.45, cons: rnd() < 0.55, f0: 0 }); t += d + 0.04 + rnd() * 0.18; }
  return { syl, dur: t + 0.25 };
}
function babbleSyl(rnd, f0) {
  const syl = []; let t = 0.1;
  while (t < 4.4) {
    const words = 1 + Math.floor(rnd() * 3);
    for (let w = 0; w < words; w++) { const d = 0.1 + rnd() * 0.13; syl.push({ t, d, v: V[VOW[Math.floor(rnd() * VOW.length)]], amp: 0.5 + rnd() * 0.5, cons: rnd() < 0.3, f0: f0 * (0.92 + rnd() * 0.2) }); t += d + 0.02; }
    t += 0.18 + rnd() * 0.45;
  }
  return syl;
}

function buildBuffers(ctx, noiseBuf) {
  const sr = ctx.sampleRate, B = {}, R = mulberry(20241219), N = () => R() * 2 - 1;
  const mk = (dur, fn, peak) => { const d = new Float32Array(Math.floor(dur * sr)); fn(d); return toBuf(ctx, norm(d, peak)); };

  // --- footsteps: a soft thud, and a harder one with a click of grit in it
  B.step = [0.45, 1.0].map(hard => mk(0.3, d => { const l = lp1(500 + hard * 900, sr), h = hp1(2500, sr); let ph = 0; for (let i = 0; i < d.length; i++) { const t = i / sr, e = Math.exp(-t / 0.045); ph += (85 - 45 * Math.min(1, t * 8)) / sr; d[i] = (l(N()) * e * 1.2 + Math.sin(TAU * ph) * Math.exp(-t / 0.07) + h(N()) * Math.exp(-t / 0.006) * hard * 0.5); } }, 0.9));

  // --- an old board taking weight: a saw dragged through a stick-slip, resonant filter
  B.creak = [0, 1, 2].map(k => mk(0.55 + k * 0.28, d => {
    const a = bp(650 + R() * 500, 7, sr), b = bp(1500 + R() * 900, 9, sr), f0 = 70 + R() * 90, f1 = f0 * (0.6 + R() * 1.1), sf = 17 + R() * 22; let ph = 0;
    for (let i = 0; i < d.length; i++) { const u = i / d.length, t = i / sr, f = f0 + (f1 - f0) * u + Math.sin(TAU * 7 * t) * 3; ph += f / sr; if (ph > 1) ph -= 1; const slip = 0.35 + 0.65 * Math.max(0, Math.sin(TAU * sf * t + 3 * Math.sin(TAU * 2.1 * t))); const x = (ph * 2 - 1) * slip + N() * 0.15 * slip; d[i] = (a(x) + 0.6 * b(x)) * Math.sin(Math.PI * Math.pow(u, 0.7)); }
  }));

  // --- whispers (and the same, backwards: slow swell, abrupt cut)
  B.whisper = []; B.whisperRev = [];
  for (let i = 0; i < 6; i++) {
    const p = whisperSyl(R), d = voiceBuf(sr, p.dur, p.syl, { whisper: true }, R); norm(d, 0.85);
    const b = toBuf(ctx, d); B.whisper.push(b); B.whisperRev.push(reversed(ctx, b));
  }
  // a long "shhh" and a sigh
  B.shh = mk(1.4, d => { const f = bp(4300, 0.9, sr), g = hp1(1800, sr); for (let i = 0; i < d.length; i++) { const u = i / d.length; d[i] = g(f(N())) * Math.pow(Math.sin(Math.PI * u), 1.6); } }, 0.8);

  // --- a child laughing, far off: breathy "ha" pulses, pitch sagging
  const laugh = (n, gap, f0) => { const syl = []; for (let i = 0; i < n; i++) syl.push({ t: 0.05 + i * gap, d: gap * 0.7, v: V.a, amp: 1 - i * 0.12, cons: true, f0: f0 - i * 14 + R() * 8 }); return toBuf(ctx, norm(voiceBuf(sr, 0.1 + n * gap + 0.15, syl, { fs: 1.22, breath: 0.25 }, R), 0.85)); };
  B.laugh = [laugh(6, 0.17, 430), laugh(4, 0.23, 380)]; B.laughRev = B.laugh.map(b => reversed(ctx, b));

  // --- voices through a wall: low speech-like babble with no words in it
  B.babble = [0, 1, 2].map(i => toBuf(ctx, norm(voiceBuf(sr, 4.8, babbleSyl(R, i === 0 ? 108 : i === 1 ? 135 : 190), { breath: 0.1 }, R), 0.85)));
  B.babbleRev = B.babble.map(b => reversed(ctx, b));

  // --- breathing: in (rising, narrowing) and out (falling), with a little voiced rasp
  const breath = (inh, dur) => mk(dur, d => { const h = hp1(350, sr); let y = 0, ph = 0; for (let i = 0; i < d.length; i++) { const u = i / d.length, fc = inh ? 900 + 1900 * u : 2300 - 1400 * u, a = Math.exp(-TAU * fc / sr); y = y * a + N() * (1 - a); const env = inh ? Math.pow(Math.sin(Math.PI * Math.pow(u, 0.7)), 1.2) : Math.pow(Math.sin(Math.PI * Math.pow(u, 1.2)), 1.2); ph += 92 / sr; if (ph > 1) ph -= 1; d[i] = (h(y) * 3 + (ph * 2 - 1) * 0.05 * (inh ? 0.4 : 1)) * env; } }, 0.8);
  B.breathIn = breath(true, 0.95); B.breathOut = breath(false, 1.25);

  // --- the heart: lub-dub, plus a soft thud of blood in the ears
  B.heart = mk(0.6, d => { let p1 = 0, p2 = 0; const l = lp1(260, sr); for (let i = 0; i < d.length; i++) { const t = i / sr; p1 += (78 - 34 * Math.min(1, t * 6)) / sr; const t2 = t - 0.2; p2 += (70 - 28 * Math.min(1, Math.max(0, t2) * 6)) / sr; d[i] = Math.sin(TAU * p1) * Math.exp(-t / 0.07) + (t2 > 0 ? Math.sin(TAU * p2) * Math.exp(-t2 / 0.08) * 0.75 : 0) + l(N()) * (Math.exp(-t / 0.03) + (t2 > 0 ? 0.7 * Math.exp(-t2 / 0.03) : 0)) * 0.6 + (Math.sin(TAU * 140 * t) * Math.exp(-t / 0.025) + (t2 > 0 ? 0.7 * Math.sin(TAU * 130 * t2) * Math.exp(-t2 / 0.025) : 0)) * 0.35; } }, 0.95);

  // --- a clock: a bright tick and a lower tock
  B.tick = mk(0.1, d => { const f = bp(2700, 14, sr); for (let i = 0; i < d.length; i++) d[i] = f(N()) * Math.exp(-i / sr / 0.012) + (i < 6 ? 0.6 : 0); }, 0.8);
  B.tock = mk(0.1, d => { const f = bp(1750, 14, sr); for (let i = 0; i < d.length; i++) d[i] = f(N()) * Math.exp(-i / sr / 0.014) + (i < 6 ? 0.5 : 0); }, 0.8);

  // --- bell: inharmonic partials, and a reversed copy that swells into its strike
  B.bell = mk(4.2, d => { const P = [[1, 1, 3.0], [2.0, 0.6, 2.4], [2.76, 0.5, 1.8], [5.4, 0.25, 1.0], [8.93, 0.12, 0.6]]; for (let i = 0; i < d.length; i++) { const t = i / sr; let y = 0; for (const [m, a, tau] of P) y += a * Math.sin(TAU * 330 * m * t) * Math.exp(-t / tau); d[i] = y * Math.min(1, t * 400) + (t < 0.01 ? N() * 0.4 : 0); } }, 0.85);
  B.bellRev = reversed(ctx, B.bell);

  // --- bangs: a door slammed far off, glass breaking, a knock
  B.slam = mk(1.6, d => { const l = lp1(2600, sr); let ph = 0; for (let i = 0; i < d.length; i++) { const t = i / sr; ph += (60 - 30 * Math.min(1, t * 2)) / sr; d[i] = l(N()) * Math.exp(-t / 0.12) + Math.sin(TAU * ph) * Math.exp(-t / 0.25) * 1.2 + (Math.sin(TAU * 190 * t) * 0.5 + Math.sin(TAU * 310 * t) * 0.35) * Math.exp(-t / 0.1); } }, 0.95);
  B.glass = mk(1.8, d => { const rings = []; for (let k = 0; k < 90; k++) { const t = Math.pow(R(), 2.2) * 1.5; rings.push([Math.floor(t * sr), 2800 + R() * 5200, 0.2 + R() * 0.8]); } const h = hp1(1800, sr); for (let i = 0; i < 0.05 * sr; i++) d[i] += h(N()) * Math.exp(-i / sr / 0.015) * 1.5; for (const [i0, f, a] of rings) for (let k = 0; k < 0.06 * sr && i0 + k < d.length; k++) d[i0 + k] += Math.sin(TAU * f * k / sr) * Math.exp(-k / sr / 0.012) * a * 0.5; }, 0.9);
  B.knock = mk(0.35, d => { const l = lp1(1200, sr); for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] = l(N()) * Math.exp(-t / 0.02) + (Math.sin(TAU * 150 * t) + 0.5 * Math.sin(TAU * 265 * t)) * Math.exp(-t / 0.05); } }, 0.9);

  // --- metal dragged on metal: a screeching, stick-slip friction through resonators
  B.scrape = [0, 1].map(k => mk(2.6 + k * 1.4, d => {
    const r1 = bp(1700 + k * 500, 22, sr), r2 = bp(3100 + k * 700, 26, sr), r3 = bp(5300, 30, sr), sm = lp1(7, sr), sm2 = lp1(2.2, sr); let ph = 0, sl = 0;
    for (let i = 0; i < d.length; i++) {
      const u = i / d.length, t = i / sr, wob = sm2(N()) * 4, f = 900 + 600 * Math.sin(TAU * (0.35 + k * 0.1) * t) + wob * 220 * 6; ph += f / sr; if (ph > 1) ph -= 1;
      sl = Math.max(0, Math.sin(TAU * (75 + 40 * sm(N()) * 8) * t)); const x = (ph * 2 - 1) * (0.4 + 0.6 * sl) + N() * 0.5;
      d[i] = (r1(x) + 0.8 * r2(x) + 0.5 * r3(x)) * Math.pow(Math.sin(Math.PI * u), 0.8) * (0.55 + 0.45 * Math.abs(sm(N()) * 14));
    }
  }, 0.85));

  // --- a music-box tine at A4; played back at other rates it becomes the rest of the scale
  B.tine = mk(2.4, d => { const P = [[1, 1, 1.2], [2.01, 0.35, 0.5], [3.97, 0.25, 0.25], [5.93, 0.1, 0.12], [8.2, 0.05, 0.06]], h = hp1(5000, sr); for (let i = 0; i < d.length; i++) { const t = i / sr; let y = 0; for (const [m, a, tau] of P) y += a * Math.sin(TAU * 440 * m * t) * Math.exp(-t / tau); d[i] = y * Math.min(1, t * 900) + h(N()) * Math.exp(-t / 0.004) * 0.3; } }, 0.8);

  // --- a low boom for the score's pulse
  B.boom = mk(0.7, d => { let ph = 0; const l = lp1(200, sr); for (let i = 0; i < d.length; i++) { const t = i / sr; ph += (72 - 40 * Math.min(1, t * 4)) / sr; d[i] = Math.sin(TAU * ph) * Math.exp(-t / 0.18) + l(N()) * Math.exp(-t / 0.03) * 0.5; } }, 0.95);

  // --- a swell that builds to nothing: the tell before a silence is broken
  B.swell = mk(2.4, d => { const f = bp(1000, 1.2, sr); for (let i = 0; i < d.length; i++) { const u = i / d.length; d[i] = f(N()) * Math.pow(u, 2.2) * 1.4; } }, 0.7);

  // --- a radio between stations: static and crackle, a heterodyne whistle, and voices buried under it
  B.radio = (() => {
    const dur = 8, n = Math.floor(dur * sr), d = new Float32Array(n), vb = norm(voiceBuf(sr, dur, babbleSyl(R, 118).concat(babbleSyl(R, 150).map(s => (s.t += 4, s))), { breath: 0.15 }, R), 0.6);
    const band = bp(1600, 0.45, sr), whist = [];
    for (let k = 0; k < 3; k++) whist.push([1 + R() * 6, 0.9 + R() * 0.8, 600 + R() * 1800, (R() < 0.5 ? -1 : 1) * (300 + R() * 900)]);
    const sm = lp1(0.8, sr); let voiceEnv = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr, edge = Math.min(1, t * 6, (dur - t) * 6);
      voiceEnv = Math.max(0, Math.sin(TAU * 0.23 * t + 1.3) * 0.7 + sm(N()) * 9 - 0.05);
      let y = band(N()) * 0.55 + (R() < 0.0009 ? N() * 2.5 : 0);                                            // static and pops
      for (const [t0, dd, f, sl] of whist) if (t > t0 && t < t0 + dd) { const u = (t - t0) / dd; y += Math.sin(TAU * (f * (t - t0) + sl * (t - t0) * (t - t0) / 2)) * Math.sin(Math.PI * u) * 0.25; }
      d[i] = (y + vb[i] * 0.9 * Math.min(1, voiceEnv)) * edge;
    }
    return toBuf(ctx, norm(d, 0.8));
  })();
  B.noise = noiseBuf;
  return B;
}

export function createSound(S) {
  const ctx = A.getCtx(); if (!ctx) return null;
  const sr = ctx.sampleRate, master = A.getMaster(), bed = A.getBed();
  const P = S.player, pr = S.prefs || {}, R = S.rng || Math.random;
  const B = buildBuffers(ctx, A.getNoise());
  const on = k => pr[k] !== false;                        // live: the title screen's switches change these
  const dress = () => (S.getDress ? S.getDress() : null);
  const pick = a => a[Math.floor(R() * a.length)];
  const rr = (a, b) => a + R() * (b - a);

  let T = 0, voices = 0, thS = 0, bump = 0, zone = 'main', stepCool = 0;
  const live = [];                                         // sources that move or watch the player
  const MAXV = 16;

  // ---------------------------------------------------------------- 3D placement
  const fwd = () => [-Math.sin(P.yaw), -Math.cos(P.yaw)], rgt = () => [Math.cos(P.yaw), -Math.sin(P.yaw)];
  const eye = () => [P.pos.x, 1.6, P.pos.z];
  // a point `d` metres from you, `deg` degrees clockwise from where you face (180 = right behind you)
  function polar(d, deg, y = 1.4) { const a = deg * Math.PI / 180, f = fwd(), r = rgt(); return [P.pos.x + f[0] * d * Math.cos(a) + r[0] * d * Math.sin(a), y, P.pos.z + f[1] * d * Math.cos(a) + r[1] * d * Math.sin(a)]; }
  function elsewhere(dmin = 9, dmax = 22, y = 1.5) { const a = R() * TAU, d = rr(dmin, dmax); return [P.pos.x + Math.cos(a) * d, y, P.pos.z + Math.sin(a) * d]; }
  function bearing(pos) { const dx = pos[0] - P.pos.x, dz = pos[2] - P.pos.z, f = fwd(); const d = Math.hypot(dx, dz) || 1; return { d, dot: (dx * f[0] + dz * f[1]) / d }; }
  function setPos(h, x, y, z) { if (!h || !h.pn) return; const p = h.pn; if (p.positionX) { p.positionX.value = x; p.positionY.value = y; p.positionZ.value = z; } else p.setPosition(x, y, z); h.pos = [x, y, z]; }
  function listener() {
    const L = ctx.listener, cp = Math.cos(P.pitch || 0), fx = -Math.sin(P.yaw) * cp, fy = Math.sin(P.pitch || 0), fz = -Math.cos(P.yaw) * cp;
    if (L.positionX) { L.positionX.value = P.pos.x; L.positionY.value = 1.6; L.positionZ.value = P.pos.z; L.forwardX.value = fx; L.forwardY.value = fy; L.forwardZ.value = fz; L.upX.value = 0; L.upY.value = 1; L.upZ.value = 0; }
    else { L.setPosition(P.pos.x, 1.6, P.pos.z); L.setOrientation(fx, fy, fz, 0, 1, 0); }
  }

  // play a buffer (optionally in 3D, optionally muffled as if through a wall). Returns a handle.
  function play(buf, o = {}) {
    if (!buf || voices >= MAXV) return null;
    const s = ctx.createBufferSource(); s.buffer = buf; s.playbackRate.value = o.rate || 1; s.loop = !!o.loop;
    const g = ctx.createGain(); g.gain.value = (o.gain == null ? 1 : o.gain) * (1 - 0.4 * (o.occ || 0));
    const nodes = [s];
    if (o.occ > 0) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 240 + (1 - o.occ) * 1700; f.Q.value = 0.4; nodes.push(f); }
    nodes.push(g);
    let pn = null;
    if (o.pos) {
      pn = ctx.createPanner(); pn.panningModel = o.hrtf === false ? 'equalpower' : 'HRTF'; pn.distanceModel = o.model || 'inverse';
      pn.refDistance = o.ref || 1.6; pn.rolloffFactor = o.roll == null ? 1 : o.roll; pn.maxDistance = o.max || 120;
      nodes.push(pn);
    }
    const dest = o.out || master, mine = nodes.slice();
    nodes.push(dest);
    for (let i = 0; i < nodes.length - 1; i++) nodes[i].connect(nodes[i + 1]);
    const h = { s, g, pn, pos: o.pos || null, dead: false };
    if (o.pos) setPos(h, o.pos[0], o.pos[1], o.pos[2]);
    voices++;
    s.onended = () => { voices--; h.dead = true; try { mine.forEach(n => n.disconnect()); } catch (e) { /* already gone */ } };
    s.start(ctx.currentTime + (o.delay || 0));
    h.stop = (fade = 0.05) => { if (h.dead) return; const t = ctx.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, fade / 3); try { s.stop(t + fade + 0.05); } catch (e) { /* not started yet */ } };
    return h;
  }

  // ---------------------------------------------------------------- continuous beds
  const mkBus = (v = 1) => { const g = ctx.createGain(); g.gain.value = v; g.connect(bed); return g; };
  const osc = (type, f, dest, gain) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; const g = ctx.createGain(); g.gain.value = gain; o.connect(g); g.connect(dest); o.start(); return o; };

  // 51 low sub-bass drone, and 52 infrasound
  const subBus = mkBus(0), subTrem = ctx.createGain(); subTrem.gain.value = 0.75; subTrem.connect(subBus);
  osc('sine', 33.0, subTrem, 0.5); osc('sine', 41.4, subTrem, 0.35); osc('sine', 55.0, subTrem, 0.2); osc('triangle', 66.3, subTrem, 0.07);
  { const l = ctx.createOscillator(); l.frequency.value = 0.07; const g = ctx.createGain(); g.gain.value = 0.25; l.connect(g); g.connect(subTrem.gain); l.start(); }
  const infraBus = mkBus(0), infraTrem = ctx.createGain(); infraTrem.gain.value = 0.65; infraTrem.connect(infraBus); osc('sine', 18.98, infraTrem, 1);
  { const l = ctx.createOscillator(); l.frequency.value = 0.21; const g = ctx.createGain(); g.gain.value = 0.35; l.connect(g); g.connect(infraTrem.gain); l.start(); }

  // 67 wind: two moving bands of noise and a thin whistle through a crack
  const windBus = mkBus(0);
  const nz = (f, q, g, type = 'bandpass') => { const s = ctx.createBufferSource(); s.buffer = B.noise; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const gn = ctx.createGain(); gn.gain.value = g; s.connect(fl); fl.connect(gn); gn.connect(windBus); s.start(0, R()); return { fl, gn }; };
  const w1 = nz(320, 1.6, 1), w2 = nz(850, 3.5, 0.6), wh = nz(1500, 28, 0.0);

  // the score: pad, a minor-second cluster, a high shriek (66: all of it follows threat)
  const musicBus = mkBus(1);
  const padG = ctx.createGain(); padG.gain.value = 0; padG.connect(musicBus);
  const padF = ctx.createBiquadFilter(); padF.type = 'lowpass'; padF.frequency.value = 420; padF.connect(padG);
  [[73.42, 0.4], [73.9, 0.3], [110.0, 0.3], [164.8, 0.12], [233.1, 0.06]].forEach(([f, g]) => osc('sawtooth', f, padF, g));
  { const l = ctx.createOscillator(); l.frequency.value = 0.05; const g = ctx.createGain(); g.gain.value = 180; l.connect(g); g.connect(padF.frequency); l.start(); }
  const clG = ctx.createGain(); clG.gain.value = 0; clG.connect(musicBus);
  const clF = ctx.createBiquadFilter(); clF.type = 'lowpass'; clF.frequency.value = 1500; clF.connect(clG);
  [233.1, 246.9, 261.6, 277.2, 329.6].forEach((f, i) => { const o = osc('sawtooth', f, clF, 0.2); const l = ctx.createOscillator(); l.frequency.value = 4.8 + i * 0.37; const g = ctx.createGain(); g.gain.value = 3 + i; l.connect(g); g.connect(o.frequency); l.start(); });
  const shG = ctx.createGain(); shG.gain.value = 0; shG.connect(musicBus);
  const shriekG = ctx.createGain(); shriekG.gain.value = 0; shriekG.connect(musicBus);
  { const a = osc('sine', 3135, shriekG, 0.5), b = osc('sine', 3322, shriekG, 0.5); const l = ctx.createOscillator(); l.frequency.value = 6.2; const g = ctx.createGain(); g.gain.value = 35; l.connect(g); g.connect(a.frequency); l.start(); }

  // 61 Shepard tone: eight octave-spaced sines under a bell curve; they all glide upward and wrap
  const SH_N = 8, SH_F0 = 36, sh = [];
  for (let i = 0; i < SH_N; i++) { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = SH_F0 * Math.pow(2, i); const g = ctx.createGain(); g.gain.value = 0; o.connect(g); g.connect(shG); o.start(); sh.push({ o, g }); }
  let shPhase = 0, shEvent = 0, shEventT = 0;
  function shepard(dt, level) {
    const rate = 0.045 + 0.09 * thS;                       // octaves per second
    shPhase = (shPhase + rate * dt) % 1; const now = ctx.currentTime;
    for (let i = 0; i < SH_N; i++) {
      const x = i + shPhase, f = SH_F0 * Math.pow(2, x), a = Math.exp(-0.5 * Math.pow((x - SH_N / 2) / (SH_N / 6), 2));
      const w = sh[i]; w.o.frequency.setTargetAtTime(f, now, 0.04); w.g.gain.setTargetAtTime(a * 0.1, now, 0.05);
    }
    shG.gain.setTargetAtTime(level * 0.55, now, 1.6);
  }

  // ---------------------------------------------------------------- 3D / spooky events
  const stepAt = (pos, o = {}) => play(pick(B.step), Object.assign({ pos, gain: 0.55, rate: rr(0.82, 1.12), occ: 0.7, ref: 2.2 }, o));

  // 54 creaking boards
  function creak(pos, o = {}) { return play(pick(B.creak), Object.assign({ pos, gain: 0.35, rate: rr(0.85, 1.15), ref: 2 }, o)); }
  function onStep(sprint) {
    stepCool -= 1;
    const k = zone === 'corr' ? 0.13 : zone === 'hall' ? 0.1 : 0.05;
    if (stepCool <= 0 && R() < k * (sprint ? 1.6 : 1)) { stepCool = 6; creak([P.pos.x, 0.1, P.pos.z], { gain: 0.17, hrtf: false, ref: 1 }); }
    // 55b the footsteps that answer yours from behind a wall, a beat late; when you stop, one more arrives
    if (mimic.on > 0) { const p = mimic.pos; stepAt(p, { delay: 0.42, gain: 0.5, occ: 0.8 }); mimic.last = T; }
  }
  const mimic = { on: 0, pos: [0, 1, 0], last: 0 };

  // 55 footsteps elsewhere in the building: a walker on the other side of the wall, or overhead
  function evFootsteps() {
    const over = R() < 0.4, a = elsewhere(9, 16, over ? 4.6 : 1.0), ang = R() * TAU, len = rr(10, 20), n = 8 + Math.floor(R() * 10);
    const b = [a[0] + Math.cos(ang) * len, a[1], a[2] + Math.sin(ang) * len];
    live.push({ kind: 'walk', t: 0, i: 0, n, step: over ? 0.62 : 0.55, a, b, over, upd(dt) {
      this.t -= dt; if (this.t > 0) return true; this.t = this.step * rr(0.92, 1.08);
      const u = this.i / this.n, pos = [a[0] + (b[0] - a[0]) * u, a[1], a[2] + (b[2] - a[2]) * u];
      stepAt(pos, { gain: over ? 0.6 : 0.5, occ: over ? 0.55 : 0.75, rate: over ? 0.8 : rr(0.85, 1.1) });
      if (R() < 0.12) creak(pos, { occ: 0.7, gain: 0.25 });
      return ++this.i <= this.n;
    } });
  }
  function evMimic() { mimic.pos = elsewhere(10, 14, 1); mimic.on = 1; setTimeout(() => { mimic.on = 0; }, 22000); }

  // 56 + 57 whispers at the edge of hearing, sometimes backwards
  function evWhisper() {
    if (!on('voices')) return;
    const rev = R() < 0.4, buf = pick(rev ? B.whisperRev : B.whisper), behind = R() < 0.55;
    const deg = behind ? rr(120, 240) : rr(40, 320), d = behind ? rr(0.5, 1.1) : rr(1.4, 3);
    const h = play(buf, { pos: polar(d, deg, 1.5), gain: behind ? 0.16 : 0.1, ref: 0.8 });
    if (h) { const t0 = T, deg0 = deg, dir = R() < 0.5 ? -1 : 1; live.push({ kind: 'drift', h, upd() { if (h.dead) return false; const q = polar(d, deg0 + dir * (T - t0) * 18, 1.5); setPos(h, q[0], q[1], q[2]); return true; } }); }
    if (R() < 0.35) play(B.shh, { pos: polar(rr(0.5, 1.5), rr(120, 240), 1.5), gain: 0.05, ref: 0.8, delay: buf.duration * 0.8 });
    bump = Math.max(bump, 0.12);
  }

  // 59b someone breathing close behind you, stopping if you turn round
  function evPresence() {
    if (!on('voices')) return;
    const pos = polar(rr(0.8, 1.3), rr(150, 210), 1.55), cyc = rr(2.4, 3.2), n = 4 + Math.floor(R() * 3); let when = 0;
    const hs = [];
    for (let i = 0; i < n; i++) { hs.push(play(B.breathIn, { pos, gain: 0.2, rate: 0.95, delay: when, ref: 0.8 })); hs.push(play(B.breathOut, { pos, gain: 0.2, rate: 0.9, delay: when + cyc * 0.4, ref: 0.8 })); when += cyc; }
    live.push({ kind: 'shy', pos, upd() { const b = bearing(pos); if (b.dot > 0.82) { hs.forEach(h => h && h.stop(0.08)); return false; } return hs.some(h => h && !h.dead); } });
    bump = Math.max(bump, 0.25);
  }

  // 64 voices through a wall (and 70: sounds with no visible source)
  function evMuffled() { if (!on('voices')) return; const pos = elsewhere(9, 15, 1.5); const h = play(pick(R() < 0.25 ? B.babbleRev : B.babble), { pos, gain: 0.85, occ: 0.9, rate: rr(0.9, 1.05), ref: 2 }); if (h && R() < 0.5) play(B.knock, { pos, gain: 0.5, occ: 0.85, delay: rr(1.5, 3.5) }); }

  // 71 children's laughter, far off
  function evLaugh() { if (!on('voices')) return; const rev = R() < 0.25; play(pick(rev ? B.laughRev : B.laugh), { pos: elsewhere(14, 26, 1.1), gain: 0.9, occ: 0.55, rate: rr(0.9, 1.1), ref: 2.5 }); bump = Math.max(bump, 0.08); }

  // 68 metal on metal
  function evScrape() { const pos = R() < 0.5 ? elsewhere(8, 18, 1.2) : polar(rr(6, 11), rr(0, 360), 1.2); play(pick(B.scrape), { pos, gain: 0.7, occ: R() < 0.5 ? 0.6 : 0, rate: rr(0.8, 1.2), ref: 2.5 }); }

  // 62 a music box playing a lullaby that doesn't quite hold together
  const LULLABY = [0, 3, 7, 12, 10, 7, 3, 5, 7, 5, 3, 0, 0, 3, 7, 12, 14, 12, 10, 7, 8, 7, 3, 0];
  let box = null;
  function evMusicBox() {
    if (!on('voices') || box) return;
    const a = R() * TAU, d0 = rr(17, 22), pos = [P.pos.x + Math.cos(a) * d0, 1.3, P.pos.z + Math.sin(a) * d0];
    box = { i: 0, wait: 0, gap: 0.46, detune: -18, d: d0, a, pos, wrong: 4 + Math.floor(R() * 14), done: false, tail: 0, o: 0.9 };
    live.push({ kind: 'box', upd(dt) {
      const b = box; if (!b) return false;
      b.d = Math.max(4.5, b.d - dt * 0.6); b.o = Math.max(0.2, b.o - dt * 0.03);                   // it creeps closer and its wall thins out
      b.pos = [P.pos.x + Math.cos(b.a) * b.d, 1.3, P.pos.z + Math.sin(b.a) * b.d];
      b.wait -= dt; if (b.wait > 0) return true;
      const idx = b.i, last = idx >= LULLABY.length;
      let semi = last ? LULLABY[LULLABY.length - 1] : LULLABY[idx]; if (idx === b.wrong) semi += 1;
      if (last) { b.tail++; if (b.tail > 4) { box = null; return false; } }
      const cents = semi * 100 + b.detune - (idx > 8 ? (idx - 8) * 3 : 0) + Math.sin(T * 5) * 6 - (last ? b.tail * 40 : 0);
      play(B.tine, { pos: b.pos, gain: 0.7 * (last ? 1 - b.tail * 0.18 : 1), occ: b.o, rate: Math.pow(2, cents / 1200), ref: 2 });
      b.i++; b.gap *= last ? 1.35 : 1.045; b.wait = b.gap * (idx % 6 === 5 ? 1.5 : 1) * (R() < 0.04 ? 2.3 : 1); b.detune -= 0.9;
      return true;
    } });
  }

  // 70 something circling you that stops dead if you look at it
  function evCircler() {
    const o = { a: R() * TAU, r: rr(6.5, 8), w: (R() < 0.5 ? -1 : 1) * rr(0.28, 0.4), t: 0, life: rr(16, 26), pos: [0, 1, 0], frozen: 0 };
    live.push({ kind: 'circler', upd(dt) {
      o.life -= dt; if (o.life <= 0) return false;
      o.r = Math.max(3.8, o.r - dt * 0.12); o.pos = [P.pos.x + Math.cos(o.a) * o.r, 1, P.pos.z + Math.sin(o.a) * o.r];
      const b = bearing(o.pos);
      if (o.frozen > 0) { o.frozen -= dt; return true; }
      if (b.dot > 0.9) { o.frozen = rr(2.5, 4.5); return true; }                                   // watched: silence
      o.a += o.w * dt; o.t -= dt;
      if (o.t <= 0) { o.t = 0.52; stepAt(o.pos, { gain: 0.5, occ: 0.1, rate: rr(0.78, 0.95) }); if (R() < 0.16) play(pick(B.scrape), { pos: o.pos, gain: 0.18, rate: 0.7, ref: 2 }); }
      bump = Math.max(bump, 0.35 * (1 - clamp((o.r - 3.8) / 4, 0, 1)));
      return true;
    } });
  }

  // 60 dissonant strings: bowed saws swelling in and out; tritones, tone clusters, a slow slide
  function strings(freqs, dur, gain, slide = 0) {
    const t = ctx.currentTime, g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.45); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1700; f.Q.value = 0.7; f.connect(g); g.connect(musicBus);
    for (const fr of freqs) for (const dt of [-7, 7]) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(fr * Math.pow(2, dt / 1200), t); if (slide) o.frequency.exponentialRampToValueAtTime(fr * Math.pow(2, (dt + slide) / 1200), t + dur);
      const l = ctx.createOscillator(); l.frequency.value = rr(4.8, 6); const lg = ctx.createGain(); lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(fr * 0.006, t + dur * 0.5); l.connect(lg); lg.connect(o.frequency);
      const og = ctx.createGain(); og.gain.value = 0.3 / freqs.length; o.connect(og); og.connect(f); o.start(t); l.start(t); o.stop(t + dur + 0.1); l.stop(t + dur + 0.1);
    }
  }
  function evStrings() {
    if (!on('music')) return;
    const r = pick([110, 116.5, 130.8, 146.8, 155.6]), kind = Math.floor(R() * 4), s = (n) => r * Math.pow(2, n / 12);
    const dur = rr(7, 12), gain = 0.05 + 0.08 * thS;
    if (kind === 0) strings([r, s(6), s(12)], dur, gain);                                       // tritones
    else if (kind === 1) strings([r, s(1), s(2), s(13)], dur, gain);                            // cluster
    else if (kind === 2) strings([r * 2, s(13), s(25)], dur, gain, -100);                       // a cluster sagging a semitone
    else strings([s(6), s(7), s(18), s(19)], dur, gain * 0.9, 100);
    bump = Math.max(bump, 0.18);
  }
  function evShepard() { if (!on('music')) return; shEvent = 1; shEventT = rr(28, 45); }

  // 72 a clock you can't see; 72b it chimes, then stops
  const clock = { t: 0, tick: true, on: true, rate: 1, speed: 1, off: 0 };
  function clockPos() { if (zone === 'main') return [2, 1.9, 21]; if (zone === 'hall') return [101.7, 2.0, 102]; if (zone === 'room') return [220, 5.5, 102]; return null; }
  function clockStep(dt) {
    const now = ctx.currentTime, p = clockPos();
    if (clock.off > 0) { clock.off -= dt; if (clock.off <= 0) clock.speed = rr(1.25, 1.5); return; }          // it comes back wrong
    if (!p) return;
    if (clock.t < now) clock.t = now + 0.05;
    const per = (zone === 'room' ? 2.1 : 1.0) / clock.speed;
    while (clock.t < now + 0.22) { play(clock.tick ? B.tick : B.tock, { pos: p, gain: zone === 'room' ? 0.8 : 0.55, rate: zone === 'room' ? 0.5 : 1, delay: clock.t - now, ref: 3.2, hrtf: false }); clock.tick = !clock.tick; clock.t += per; }
  }
  function evBell() { const p = clockPos(); if (!p) return; const n = 3 + Math.floor(R() * 4); for (let i = 0; i < n; i++) play(B.bell, { pos: p, gain: 0.75, delay: i * rr(1.7, 2.1), rate: 0.97, ref: 3, occ: 0.15 }); }
  function evClockStop() { clock.off = rr(18, 32); clock.speed = 1; }

  // 73 everything drops out for a moment
  function evDropout() { if (!on('startle')) return; A.dropout(rr(0.35, 1.9), R() < 0.5); bump = Math.max(bump, 0.2); }

  // 53 a long silence, broken by a sudden noise
  const quiet = { on: false, t: 0, hold: 0, lead: false, led: false, banged: false, after: 0 };
  function startQuiet() {
    if (!on('startle')) return;
    Object.assign(quiet, { on: true, t: 0, hold: rr(7, 14), lead: R() < 0.45, led: false, banged: false, after: 0 });
    A.setDuck(0.02, 1.0);
  }
  function bang() {
    const kind = pick(['slam', 'slam', 'glass', 'knock']), pos = polar(kind === 'knock' ? 3 : rr(5, 9), rr(90, 270), 1.3);
    if (kind === 'knock') for (let i = 0; i < 3; i++) play(B.knock, { pos, gain: 0.9, delay: i * 0.38, ref: 2 });
    else play(kind === 'slam' ? B.slam : B.glass, { pos, gain: 0.7, ref: 2.5 });
    A.shock(0.55); bump = Math.max(bump, 0.55); if (S.onBang) S.onBang();
  }

  // 58 / 59 the heart and breath. They are scheduled ahead on the audio clock so the rhythm stays even.
  const body = { heartT: 0, breathT: 0, inhale: true, cyc: null };
  function bodyStep(dt) {
    const now = ctx.currentTime;
    const stamina = P.stamina == null ? 100 : P.stamina, tired = 1 - clamp(stamina / 100, 0, 1), sprint = P.sprint ? 1 : 0;
    const k = clamp(thS * 0.9 + sprint * 0.35 + tired * 0.5, 0, 1), silence = quiet.on && !quiet.banged ? 1 : 0;
    const level = on('body') ? clamp(Math.max(sstep(0.08, 0.7, k), silence * 0.42), 0, 1) : 0;
    const bpm = 56 + 78 * k;
    if (body.heartT < now) body.heartT = now + 0.05;
    while (body.heartT < now + 0.22) { if (level > 0.02 && !S.isGame()) play(B.heart, { gain: 0.05 + 0.26 * level, delay: body.heartT - now }); body.heartT += 60 / bpm; }
    // breath: only when winded, scared, or in the silence
    const bl = on('body') ? clamp(Math.max(tired * 1.6 + sprint * 0.5, sstep(0.25, 0.8, thS), silence * 0.2), 0, 1) : 0;
    if (body.breathT < now) body.breathT = now + 0.05;
    const half = 1.9 - 1.3 * bl;
    while (body.breathT < now + 0.22) {
      if (bl > 0.1) { const rate = 1.1 / (half * 0.7) * 0.9; play(body.inhale ? B.breathIn : B.breathOut, { gain: 0.03 + 0.2 * bl, rate: clamp(rate, 0.7, 1.6), delay: body.breathT - now }); }
      if (body.inhale) body.cyc = { start: body.breathT, half };
      body.inhale = !body.inhale; body.breathT += half;
    }
  }

  // 65 a radio, between stations, somewhere in the room (it isn't there)
  let radio = null;
  const RADIO_AT = [28, 1.1, 12];
  function radioStep(dt) {
    const want = zone === 'main' && on('voices') && !(quiet.on && !quiet.banged);
    if (want && !radio) radio = play(B.radio, { pos: RADIO_AT, gain: 0.0, loop: true, model: 'linear', ref: 1.5, max: 16, roll: 1, hrtf: true });
    if (radio) { const d = Math.hypot(P.pos.x - RADIO_AT[0], P.pos.z - RADIO_AT[2]), flick = 0.7 + 0.3 * Math.sin(T * 1.3) * Math.sin(T * 0.31); radio.g.gain.setTargetAtTime(want ? 0.2 * flick * (d < 16 ? 1 : 0) : 0, ctx.currentTime, 0.2); if (!want && radio.g.gain.value < 0.003) { radio.stop(0.02); radio = null; } }
  }

  // ---------------------------------------------------------------- the director
  const EV = [
    { n: 'whisper', w: 3.2, cd: 24, f: 1, run: evWhisper },
    { n: 'presence', w: 1.3, cd: 90, f: 2, run: evPresence },
    { n: 'steps', w: 2.6, cd: 28, f: 1, run: evFootsteps },
    { n: 'mimic', w: 0.9, cd: 90, f: 1.4, run: evMimic },
    { n: 'creak', w: 2.2, cd: 12, f: 1, run: () => creak(polar(rr(1.5, 4), rr(110, 250), 0.3), { gain: 0.3 }) },
    { n: 'muffled', w: 1.5, cd: 60, f: 1, run: evMuffled },
    { n: 'laugh', w: 1.3, cd: 80, f: 1.2, run: evLaugh },
    { n: 'scrape', w: 1.6, cd: 45, f: 1.3, run: evScrape },
    { n: 'musicbox', w: 1.0, cd: 170, f: 1, run: evMusicBox },
    { n: 'strings', w: 1.5, cd: 55, f: 2.2, run: evStrings },
    { n: 'shepard', w: 0.8, cd: 150, f: 2.4, run: evShepard },
    { n: 'circler', w: 1.0, cd: 130, f: 2, run: evCircler },
    { n: 'bell', w: 0.7, cd: 200, f: 0.8, run: evBell },
    { n: 'clockstop', w: 0.8, cd: 150, f: 1.5, run: evClockStop },
    { n: 'dropout', w: 0.9, cd: 130, f: 1.6, run: evDropout },
    { n: 'quiet', w: 1.7, cd: 120, f: 1, minT: 40, run: startQuiet },
  ];
  const last = {}; let nextAt = rr(8, 14);
  function direct() {
    if (quiet.on) return;
    const cand = []; let tot = 0;
    for (const e of EV) {
      if (e.minT && T < e.minT) continue; if (last[e.n] != null && T - last[e.n] < e.cd) continue;
      if ((e.n === 'quiet' || e.n === 'dropout') && !on('startle')) continue;
      const w = e.w * (e.f > 1 ? 0.5 + (e.f - 0.4) * thS : 1.15 - 0.4 * thS); cand.push([e, w]); tot += w;
    }
    if (!cand.length) { nextAt = T + 6; return; }
    let r = R() * tot; let ev = cand[0][0]; for (const [e, w] of cand) { r -= w; if (r <= 0) { ev = e; break; } }
    last[ev.n] = T; ev.run(); nextAt = T + rr(7, 16) * (1.35 - 0.6 * thS);
  }
  const fire = name => { const e = EV.find(x => x.n === name); if (e) e.run(); };

  // ---------------------------------------------------------------- per frame
  function zoneOf() { const x = P.pos.x; return x < 95 ? 'main' : x < 150 ? 'hall' : x < 195 ? 'corr' : 'room'; }
  function update(dt) {
    dt = Math.min(dt, 0.1); T += dt; listener();
    const z = zoneOf(); if (z !== zone) { zone = z; A.setZone(z); clock.t = 0; }
    const d = dress(); let th = d ? d.danger : 0;
    if (S.isGame()) for (const e of S.enemies()) th = Math.max(th, 1 - Math.min(1, Math.hypot(e.pos.x - P.pos.x, e.pos.z - P.pos.z) / 16));
    bump = Math.max(0, bump - dt * 0.03);
    th = clamp(th * 1.5 + bump, 0, 1); thS += (th - thS) * Math.min(1, dt * (th > thS ? 1.8 : 0.35));

    // beds
    const low = on('low') ? 1 : 0, gust = (d && d.gust) || 0, zk = zone === 'corr' ? 0.15 : zone === 'hall' ? 0.5 : 1, now = ctx.currentTime;
    subBus.gain.setTargetAtTime(low * (0.05 + 0.04 * thS), now, 0.8);
    infraBus.gain.setTargetAtTime(low * (0.025 + 0.05 * sstep(0.1, 0.8, thS)), now, 0.8);
    const gl = clamp(0.3 + 0.22 * Math.sin(T * 0.13) + 0.15 * Math.sin(T * 0.41 + 1) + gust * 0.8 + thS * 0.5, 0, 1.3);
    windBus.gain.setTargetAtTime(zk * (0.015 + 0.085 * gl), now, 0.3);
    w1.fl.frequency.setTargetAtTime(240 + 240 * gl + 120 * Math.sin(T * 0.7), now, 0.2);
    w2.fl.frequency.setTargetAtTime(700 + 520 * gl + 200 * Math.sin(T * 0.37), now, 0.2);
    wh.fl.frequency.setTargetAtTime(1200 + 700 * gl + 80 * Math.sin(T * 3.1), now, 0.1);
    wh.gn.gain.setTargetAtTime(Math.pow(clamp(gl - 0.35, 0, 1), 2) * 0.55, now, 0.25);

    const mu = on('music') ? 1 : 0;
    padG.gain.setTargetAtTime(mu * (0.012 + 0.11 * thS), now, 0.9);
    clG.gain.setTargetAtTime(mu * 0.055 * sstep(0.3, 0.75, thS), now, 0.7);
    shriekG.gain.setTargetAtTime(mu * 0.012 * sstep(0.78, 1, thS), now, 0.4);
    if (shEvent > 0) { shEventT -= dt; if (shEventT <= 0) shEvent = 0; }
    shepard(dt, mu * Math.max(shEvent > 0 ? Math.min(1, shEventT / 6, (shEventT > 0 ? 1 : 0)) * 0.9 : 0, sstep(0.55, 1, thS)));
    // the score's pulse: a low boom that quickens as the threat closes in
    if (mu && thS > 0.35) { score.t -= dt; if (score.t <= 0) { score.t = 60 / (50 + 80 * thS); play(B.boom, { gain: 0.14 * sstep(0.3, 0.9, thS), out: musicBus }); } }

    // events
    quiet.t += dt;
    if (quiet.on) {
      if (!quiet.banged) {
        if (quiet.lead && !quiet.led && quiet.t >= quiet.hold - 2.3) { quiet.led = true; play(B.swell, { gain: 0.5 }); }
        if (quiet.t >= quiet.hold) { quiet.banged = true; quiet.after = 0; bang(); }
      } else { quiet.after += dt; if (quiet.after > 1.4) { quiet.on = false; A.setDuck(1, 2.2); nextAt = Math.max(nextAt, T + 8); } }
    } else if (T >= nextAt && !S.manual) direct();
    if (mimic.on > 0 && !P.moving && T - mimic.last > 0.3 && mimic.last > 0) { mimic.last = 0; stepAt(mimic.pos, { delay: 0.8, gain: 0.5, occ: 0.8 }); }
    for (let i = live.length - 1; i >= 0; i--) if (!live[i].upd(dt)) live.splice(i, 1);
    clockStep(dt); bodyStep(dt); radioStep(dt);
  }
  const score = { t: 0 };

  // pickups, damage and other game moments
  const onHurt = () => { if (on('startle')) A.shock(0.4); bump = Math.max(bump, 0.4); };
  A.setZone('main');
  const breath = () => { const c = body.cyc; if (!c) return null; const u = (ctx.currentTime - c.start) / (2 * c.half); return { phase: u - Math.floor(u), half: c.half }; };
  return { update, onStep, onHurt, fire, breath, events: EV.map(e => e.n), get tension() { return thS; }, get zone() { return zone; }, get infra() { return infraBus.gain.value; }, get voices() { return voices; }, quiet, B, play, startQuiet, bang };
}
