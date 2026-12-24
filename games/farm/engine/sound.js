'use strict';
/* The music is recorded: one piece for every room, one for every place a fight happens (score.js says which goes where).
   Behind it sit short tunes that the game writes for itself; they only play if a recording cannot be loaded. */
const Snd = (() => {
  let halted = false, ctx, master, mus, sfx, noiseBuf, song = null, timer = 0, next = 0, step = 0, wanted = null, now = null, cur = '';
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const MODES = { maj: [0, 2, 4, 5, 7, 9, 11], min: [0, 2, 3, 5, 7, 8, 10], dor: [0, 2, 3, 5, 7, 9, 10], lyd: [0, 2, 4, 6, 7, 9, 11], mix: [0, 2, 4, 5, 7, 9, 10], phr: [0, 1, 3, 5, 7, 8, 10] };
  // name: bpm, root, mode, chords (scale degrees), lead voice, feel, seed
  const SONGS = {
    title: [76, 62, 'maj', [0, 4, 5, 3, 0, 4, 3, 3], 'bell', 'slow', 11], map: [104, 60, 'maj', [0, 3, 4, 0, 5, 3, 4, 4], 'pluck', 'walk', 5],
    town: [98, 65, 'maj', [0, 5, 3, 4, 0, 5, 1, 4], 'reed', 'walk', 21], road: [118, 67, 'mix', [0, 6, 3, 0, 0, 6, 3, 4], 'pluck', 'walk', 8],
    cave: [88, 57, 'dor', [0, 3, 0, 4, 0, 3, 5, 4], 'pluck', 'slow', 14], wood: [92, 59, 'dor', [0, 3, 6, 0, 5, 3, 4, 0], 'reed', 'waltz', 33],
    hive: [108, 62, 'lyd', [0, 1, 0, 4, 5, 1, 4, 0], 'reed', 'waltz', 4], play: [112, 60, 'min', [0, 4, 0, 4, 3, 0, 4, 0], 'reed', 'oom', 19],
    opera: [126, 65, 'maj', [0, 0, 4, 4, 1, 4, 0, 0], 'bell', 'waltz', 27], field: [64, 64, 'lyd', [0, 1, 5, 4, 0, 1, 3, 3], 'bell', 'slow', 41],
    sea: [84, 60, 'dor', [0, 6, 3, 0, 0, 6, 4, 0], 'bell', 'waltz', 9], temple: [96, 58, 'phr', [0, 1, 0, 6, 0, 1, 6, 0], 'pluck', 'walk', 17],
    odd: [120, 62, 'dor', [0, 3, 0, 3, 5, 6, 0, 0], 'reed', 'oom', 23], lamp: [90, 67, 'lyd', [0, 1, 4, 5, 3, 1, 4, 0], 'bell', 'walk', 37],
    fire: [128, 55, 'phr', [0, 0, 1, 1, 0, 0, 6, 1], 'pluck', 'drive', 29], keep: [108, 57, 'min', [0, 5, 6, 0, 3, 5, 4, 4], 'reed', 'march', 13],
    void: [72, 56, 'phr', [0, 1, 0, 5, 0, 1, 3, 1], 'bell', 'slow', 51], count: [116, 57, 'min', [0, 0, 5, 4, 0, 0, 3, 4], 'pluck', 'march', 45],
    race: [150, 65, 'maj', [0, 3, 4, 4, 0, 5, 4, 0], 'pluck', 'drive', 3], battle: [142, 57, 'min', [0, 5, 6, 4, 0, 3, 5, 4], 'reed', 'drive', 7],
    boss: [152, 55, 'min', [0, 0, 5, 6, 0, 3, 1, 4], 'pluck', 'drive', 31], final: [158, 53, 'min', [0, 5, 3, 4, 0, 5, 6, 4], 'bell', 'drive', 61],
    sad: [66, 60, 'min', [0, 5, 3, 4, 0, 5, 1, 4], 'bell', 'slow', 71], end: [88, 62, 'maj', [0, 4, 5, 2, 3, 0, 1, 4], 'bell', 'walk', 11]
  };
  function init() {
    if (ctx) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ctx = new A(); master = ctx.createGain(); master.gain.value = .8; const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
    mus = ctx.createGain(); sfx = ctx.createGain(); mus.connect(master); sfx.connect(master); levels();
    tape.bus = ctx.createGain(); tape.bus.gain.value = loud(); tape.bus.connect(ctx.destination); noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    timer = setInterval(tick, 70);
    document.addEventListener('visibilitychange', () => { document.hidden ? ctx.suspend() : halted || ctx.resume(); });
  }
  /* ---------- the recordings: each is a loop whose last sample runs straight into its first ----------
     An MP3 carries a little silence at both ends, and browsers differ on whether they trim it, so the player reads the true length from the file and loops exactly that. */
  const tape = { bus: null, want: null, cur: null, alt: null, busy: null, files: new Map(), bufs: new Map(), pos: {}, duck: 1 }, loud = () => [0, .34, .62][Opt.music] * tape.duck;
  const lately = (m, k, v, max) => { m.delete(k); m.set(k, v); for (const q of m.keys()) { if (m.size <= max) break; if (q !== k && q !== tape.want && !(tape.cur && tape.cur.k === q)) m.delete(q); } return v; };
  function grab(k, low) { const h = tape.files.get(k); if (h) return lately(tape.files, k, h, 10); const p = fetch(`../post/audio/${k}.mp3`, low ? { priority: 'low' } : {}).then(r => { if (!r.ok) throw Error(k + ' ' + r.status); return r.arrayBuffer(); }); p.catch(() => tape.files.delete(k)); return lately(tape.files, k, p, 10); }
  function span(ab) { // seconds of music in the file, from its own header
    const b = new Uint8Array(ab), v = new DataView(ab); let i = 0; if (b[0] === 73 && b[1] === 68 && b[2] === 51) i = 10 + (b[6] << 21 | b[7] << 14 | b[8] << 7 | b[9]); while (i < b.length - 200 && !(b[i] === 255 && (b[i + 1] & 224) === 224)) i++;
    const one = (b[i + 1] >> 3 & 3) === 3, sr = [44100, 48000, 32000][b[i + 2] >> 2 & 3] / (one ? 1 : 2); for (let q = i + 4; q < i + 60; q++) { const t = v.getUint32(q); if (t !== 0x58696e67 && t !== 0x496e666f) continue; const f = v.getUint32(q + 4); let p = q + 8; if (!(f & 1)) return 0; const n = v.getUint32(p); p += 4 + (f & 2 ? 4 : 0) + (f & 4 ? 100 : 0) + (f & 8 ? 4 : 0) + 21; const cut = (b[p] << 4 | b[p + 1] >> 4) + ((b[p + 1] & 15) << 8 | b[p + 2]); return (n * (one ? 1152 : 576) - cut) / sr; } return 0;
  }
  function decode(ab) { const O = window.OfflineAudioContext || window.webkitOfflineAudioContext, go = c => new Promise((y, n) => { const p = c.decodeAudioData(ab.slice(0), y, n); if (p && p.then) p.then(y, n); }); let c = null; try { c = new O(2, 1, 32000); } catch (e) { } return c ? go(c).catch(() => go(ctx)) : go(ctx); } // at the recordings' own rate, which takes a third less memory
  function ready(k) {
    const h = tape.bufs.get(k); if (h) return lately(tape.bufs, k, h, 3);
    const p = grab(k).then(async ab => { const buf = await decode(ab), len = span(ab), more = buf.duration - len; let a = 0; if (len && more > .004) { const x = buf.getChannelData(0), sr = buf.sampleRate, e = (s, t) => { let q = 0; for (let i = s * sr | 0; i < t * sr; i++) q += x[i] * x[i]; return q / (t - s); }; if (more > .033 && e(0, .03) < .05 * e(.036, .1)) a = 1105 / 32000; } return { buf, a, b: len ? Math.min(buf.duration, a + len) : buf.duration }; });
    p.catch(() => tape.bufs.delete(k)); return lately(tape.bufs, k, p, 3);
  }
  const at = () => { const c = tape.cur; return c ? (c.from + Math.max(0, ctx.currentTime - c.t0)) % (c.b - c.a) : null; };
  function hush(out) { const c = tape.cur; if (!c) return; tape.pos[c.k] = at(); tape.cur = null; const t = ctx.currentTime, g = c.g.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + out); c.s.stop(t + out + .05); }
  function piece(k, keep, quick) {
    tape.want = k; tape.keep = keep; tape.quick = quick; if (tape.cur && tape.cur.k === k) return; hush(quick ? .22 : .6); if (!k || !ctx || !Opt.music || tape.busy === k) return; tape.busy = k;
    ready(k).then(d => { if (tape.busy === k) tape.busy = null; if (tape.want !== k || tape.cur || !Opt.music) return; const t = ctx.currentTime + .02, from = tape.keep && tape.pos[k] || 0, s = ctx.createBufferSource(), g = ctx.createGain(), up = from ? .7 : tape.quick ? .012 : .12; s.buffer = d.buf; s.loop = true; s.loopStart = d.a; s.loopEnd = d.b; s.connect(g); g.connect(tape.bus); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + up); s.start(t, d.a + from); tape.cur = { k, s, g, t0: t, from, a: d.a, b: d.b }; },
      () => { if (tape.busy === k) tape.busy = null; if (tape.want === k) wanted = tape.alt; });
  }
  /* The title has a recorded theme, "The Lantern Road". It fades in on the title page and out again when the story starts.
     Browsers hold sound back until the first tap or key, so it waits for one if it must. If it cannot be played, the written title tune plays instead. */
  let th = null, thBad = false, thOn = false, thV = 0, thT = 0; const thMax = () => [0, .32, .6][Opt.music];
  const THEME = '../post/audio/maps/02.mp3'; let thAlt = 0; // if the player will not stream the file, fetch it whole and try once more
  const thFail = () => { if (thAlt === 1) return; if (thAlt === 2) { thBad = true; return thSay(); } thAlt = 1; fetch(THEME).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => { thAlt = 2; th.src = URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })); if (thOn) thTry(); }).catch(() => { thBad = true; thSay(); }); };
  function theme(on) { thOn = on; if (on && !th && !thBad) { th = new Audio(THEME); th.loop = true; th.preload = 'auto'; th.volume = 0; th.addEventListener('error', thFail); } if (on) thTry(); if (th && !thT) thT = setInterval(() => { const to = thOn && !document.hidden ? thMax() : 0, step = thOn ? .03 : .018; thV = thV < to ? Math.min(to, thV + step) : Math.max(to, thV - step); th.volume = clamp(thV, 0, 1); if (thV === 0 && !to && !th.paused) th.pause(); else if (to && th.paused && !th.ended && thOk) thTry(); if (!thOn && thV === 0) { clearInterval(thT); thT = 0; try { th.currentTime = 0; } catch (e) { } } }, 60); }
  let thOk = false; function thTry() { if (!th || thBad || !Opt.music) return thSay(); const p = th.play(); if (p) p.then(() => { thOk = true; thSay(); }, e => { thOk = false; if (e && e.name === 'NotSupportedError') thFail(); thSay(); }); }
  const thSay = () => { if (thBad && thOn) wanted = 'title'; if (window.onTheme) onTheme(thBad ? 'none' : !Opt.music ? 'off' : th && !th.paused ? 'on' : 'wait'); };
  const levels = () => { if (thOn) { if (Opt.music) thTry(); else thSay(); } if (ctx) { tape.bus && tape.bus.gain.setTargetAtTime(loud(), ctx.currentTime, .05); if (tape.want && !tape.cur && wanted == null) piece(tape.want, tape.keep, tape.quick); mus.gain.value = [0, .3, .55][Opt.music]; sfx.gain.value = [0, .45, .8][Opt.sfx]; } };
  function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  function osc(type, f, t, a, peak, d, out, det = 0) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = det; env(g, t, a, peak, d); o.connect(g); g.connect(out); o.start(t); o.stop(t + a + d + .05); return o; }
  function nz(t, d, peak, freq, q, out, type = 'bandpass') { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q; env(g, t, .003, peak, d); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * .5); s.stop(t + d + .05); }
  const V = {
    bell(f, t, d, v) { osc('sine', f, t, .004, .2 * v, d * 1.6 + .5, mus); osc('sine', f * 2.76, t, .003, .07 * v, d * .6 + .2, mus); osc('sine', f * 5.4, t, .002, .025 * v, .2, mus); },
    pluck(f, t, d, v) { osc('triangle', f, t, .004, .26 * v, d * .8 + .12, mus); osc('square', f, t, .003, .035 * v, .1, mus); },
    reed(f, t, d, v) { const o = osc('sawtooth', f, t, .025, .05 * v, d, mus, 5), p = osc('square', f, t, .025, .045 * v, d, mus, -5); }
  };
  function compose(name) {
    const [bpm, root, mode, ch, lead, feel, seed] = SONGS[name], r = rng(seed * 977), sc = MODES[mode], beats = feel === 'waltz' ? 3 : 4, per = beats * 2;
    const deg = n => root + 12 * Math.floor(n / 7) + sc[((n % 7) + 7) % 7];
    const RH = beats === 3 ? [[1, 0, 0, 0, 1, 0], [1, 0, 1, 0, 1, 1], [1, 0, 0, 1, 1, 0], [1, 1, 1, 0, 1, 0]] : [[1, 0, 0, 1, 0, 0, 1, 0], [1, 0, 1, 1, 0, 1, 1, 0], [1, 0, 1, 0, 1, 1, 0, 0], [1, 1, 0, 1, 1, 0, 1, 1], [1, 0, 0, 0, 1, 0, 1, 1]];
    const A = pick(RH, r), B = pick(RH, r), bars = 16, mel = []; let p = 7 + ch[0];
    for (let b = 0; b < bars; b++) {
      const c = ch[b % ch.length], src = b % 8 < 4 ? A : B, bar = [];
      if (b % 8 === 4 || b % 8 === 5) { /* fresh phrase */ } else if (b >= 8 && b % 8 < 3 && b !== 8) { }
      for (let i = 0; i < per; i++) {
        const last = b % 4 === 3 && i > per / 2; if (!src[i] || last) { bar.push(null); continue; }
        if (i % (per / 2) === 0) { const opts = [c, c + 2, c + 4, c + 7, c + 9].map(x => x + 7 * Math.round((p - x - 2) / 7)).concat([c + 7, c + 9]); opts.sort((x, y) => Math.abs(x - p) - Math.abs(y - p)); p = opts[Math.floor(r() * 2.6)]; }
        else p += pick([-1, 1, -1, 1, -2, 2, 0], r);
        p = clamp(p, 4, 15); bar.push(p);
      }
      mel.push(bar);
    }
    // repeat the opening phrase so that the tune sticks
    for (const b of [2, 8, 9, 10]) mel[b] = mel[b % 8 === 2 ? 0 : b - 8].map((n, i) => n == null ? null : b === 2 && i > per / 2 ? n + 1 : n);
    return { name, bpm, deg, ch, lead, feel, per, beats, mel, bars, len: 60 / bpm / 2 };
  }
  function tick() {
    if (!ctx || ctx.state !== 'running') return;
    if (wanted !== cur) { cur = wanted; song = cur ? compose(cur) : null; step = 0; next = ctx.currentTime + .12; }
    if (!song || !Opt.music) return;
    if (next < ctx.currentTime - .3) next = ctx.currentTime + .05;
    while (next < ctx.currentTime + .25) { play1(song, step++, next); next += song.len; }
  }
  function play1(s, n, t) {
    const i = n % s.per, bar = Math.floor(n / s.per), b = bar % s.bars, c = s.ch[b % s.ch.length], m = s.mel[b][i], L = s.len, f = s.feel;
    if (m != null && (bar >= 0)) V[s.lead](hz(s.deg(m)), t, L * 1.5, 1);
    const root = hz(s.deg(c) - 24), fifth = hz(s.deg(c + 4) - 24);
    if (f === 'slow') { if (i === 0) osc('triangle', root, t, .05, .22, L * 7, mus); if (i % 2 === 0) V.pluck(hz(s.deg(c + [0, 4, 7, 9][i / 2 % 4]) - 12), t, L * 2, .4); }
    else if (f === 'waltz') { if (i === 0) osc('triangle', root, t, .01, .3, L * 2, mus); else if (i % 2 === 0) for (const k of [2, 4]) V.pluck(hz(s.deg(c + k)), t, L, .32); }
    else if (f === 'oom') { if (i % 4 === 0) osc('triangle', i ? fifth : root, t, .008, .32, L * 1.3, mus); if (i % 4 === 2) for (const k of [2, 4]) V.pluck(hz(s.deg(c + k)), t, L * .6, .34); if (i % 2 === 0) nz(t, .04, .05, 6000, 1, mus, 'highpass'); }
    else if (f === 'march') { if (i % 2 === 0) osc('triangle', i % 4 ? fifth : root, t, .006, .34, L * 1.1, mus); if (i === 2 || i === 6 || i === 7) nz(t, .07, .1, 1800, .8, mus); if (i === 0) thump(t); }
    else if (f === 'drive') { osc('sawtooth', i % 4 === 3 ? root * 2 : root, t, .005, .09, L * .8, mus); osc('triangle', root, t, .005, .2, L * .8, mus); if (i % 4 === 0) thump(t); if (i % 4 === 2) nz(t, .11, .16, 1500, .7, mus); nz(t, .03, .045, 8000, 1, mus, 'highpass'); if (i % 4 === 1) for (const k of [2, 4]) V.pluck(hz(s.deg(c + k)), t, L * .5, .22); }
    else { if (i % 4 === 0) osc('triangle', i ? fifth : root, t, .008, .3, L * 1.8, mus); if (i % 2 === 1) V.pluck(hz(s.deg(c + (i % 4 === 1 ? 2 : 4))), t, L * .6, .3); if (i % 2 === 0) nz(t, .03, .035, 7000, 1, mus, 'highpass'); }
  }
  const thump = t => { const o = osc('sine', 130, t, .003, .42, .16, mus); o.frequency.exponentialRampToValueAtTime(42, t + .14); };
  const slide = (type, a, b, d, v, dl = 0) => { const t = ctx.currentTime + dl, o = osc(type, a, t, .005, v, d, sfx); o.frequency.exponentialRampToValueAtTime(b, t + d); };
  const seq = (type, notes, gap, d, v) => notes.forEach((n, i) => osc(type, hz(n), ctx.currentTime + i * gap, .004, v, d, sfx));
  const bellAt = (n, dl = 0, v = .3, d = 1.4) => { const t = ctx.currentTime + dl; osc('sine', hz(n), t, .003, v, d, sfx); osc('sine', hz(n) * 2.76, t, .002, v * .35, d * .45, sfx); osc('sine', hz(n) * 5.4, t, .002, v * .12, .18, sfx); };
  const FX = {
    till: () => { nz(ctx.currentTime, .11, .5, 520, .8, sfx); slide('sine', 130, 60, .1, .35); }, chop: () => { nz(ctx.currentTime, .06, .6, 900, 1.2, sfx); osc('triangle', 220, ctx.currentTime, .001, .4, .1, sfx); slide('sine', 180, 70, .12, .4); }, pick: () => { nz(ctx.currentTime, .05, .5, 2600, 2, sfx); osc('square', 1500, ctx.currentTime, .001, .06, .08, sfx); slide('sine', 210, 80, .1, .4); }, plant: () => { nz(ctx.currentTime, .06, .25, 700, 1, sfx); slide('triangle', 300, 220, .08, .18); }, place: () => { nz(ctx.currentTime, .07, .4, 420, .9, sfx); osc('triangle', 180, ctx.currentTime, .001, .3, .12, sfx); },
    pluck: () => { slide('triangle', 420, 980, .09, .26); slide('sine', 700, 1500, .08, .12, .05); }, pour: () => { nz(ctx.currentTime, .32, .22, 2400, .7, sfx, 'highpass'); nz(ctx.currentTime, .3, .2, 900, .7, sfx); }, reel: () => { for (let i = 0; i < 6; i++) osc('square', 640 + i * 24, ctx.currentTime + i * .035, .001, .045, .02, sfx); }, shake: () => { for (let i = 0; i < 4; i++) nz(ctx.currentTime + i * .07, .07, .22, 3000, .8, sfx, 'highpass'); }, moo: () => cry(150, 112, .7, .5, [[380, 4, 1.4], [760, 5, .8]]), baa: () => { for (let i = 0; i < 4; i++) cry(330, 300, .1, .32, [[800, 4, 1.4], [1500, 6, .8]], i * .11); }, cluck: () => { for (let i = 0; i < 3; i++) cry(520 + i * 60, 420, .06, .34, [[1000, 5, 1.4], [2100, 6, 1]], i * .13); }, oink: () => { cry(190, 260, .12, .4, [[500, 3, 1.5], [1300, 5, 1]]); cry(210, 170, .16, .4, [[500, 3, 1.5], [1300, 5, 1]], .16); }, neigh: () => { for (let i = 0; i < 7; i++) cry(700 - i * 50, 640 - i * 50, .07, .3, [[900, 4, 1.3], [2200, 6, .8]], i * .07); }, woof: () => { cry(260, 150, .12, .55, [[600, 4, 1.5], [1300, 6, .7]]); cry(280, 150, .12, .5, [[600, 4, 1.5], [1300, 6, .7]], .22); }, meow: () => cry(520, 720, .35, .3, [[900, 5, 1.4], [2000, 7, .9]]), quack: () => { cry(380, 300, .1, .42, [[1100, 6, 1.5], [2300, 7, 1]]); cry(360, 280, .12, .38, [[1100, 6, 1.5], [2300, 7, 1]], .16); }, crowp: () => { cry(480, 380, .16, .4, [[1200, 5, 1.4], [2600, 6, 1]]); cry(460, 360, .18, .36, [[1200, 5, 1.4], [2600, 6, 1]], .24); }, cock: () => { cry(520, 780, .16, .36, [[1000, 4, 1.4], [2100, 6, 1]]); cry(760, 820, .16, .36, [[1000, 4, 1.4], [2100, 6, 1]], .18); cry(900, 520, .6, .36, [[1000, 4, 1.4], [2100, 6, 1]], .36); }, kiss: () => { bellAt(84, 0, .18, .5); bellAt(91, .08, .18, .7); bellAt(96, .16, .16, .9); },
    tick: () => osc('square', 880, ctx.currentTime, .002, .05, .04, sfx), ok: () => seq('triangle', [76, 83], .06, .1, .2), no: () => slide('square', 190, 120, .16, .09),
    jump: () => slide('triangle', 300, 720, .14, .16), land: () => nz(ctx.currentTime, .05, .1, 500, 1, sfx), coin: () => seq('square', [88, 93], .05, .12, .07),
    open: () => seq('triangle', [72, 76, 79, 84], .06, .16, .2), swing: () => nz(ctx.currentTime, .12, .16, 1400, .8, sfx),
    hit: () => { nz(ctx.currentTime, .12, .4, 700, .7, sfx); slide('square', 220, 70, .12, .14); }, good: () => { FX.hit(); bellAt(88, 0, .22, .5); },
    perfect: () => { FX.hit(); bellAt(88, 0, .24, .6); bellAt(95, .05, .2, .7); }, hurt: () => { slide('sawtooth', 260, 90, .18, .12); nz(ctx.currentTime, .1, .22, 500, .8, sfx); }, block: () => { nz(ctx.currentTime, .06, .25, 2600, 2, sfx); osc('square', 520, ctx.currentTime, .002, .06, .07, sfx); },
    heal: () => seq('sine', [72, 76, 79, 84, 88], .06, .3, .16), magic: () => { for (let i = 0; i < 6; i++) bellAt(76 + i * 3, i * .05, .1, .4); }, spark: () => { nz(ctx.currentTime, .22, .3, 3800, 1.2, sfx); slide('sawtooth', 1500, 180, .2, .1); },
    low: () => { slide('sine', 98, 60, .7, .5); osc('triangle', 65, ctx.currentTime, .02, .3, .8, sfx); }, stamp: () => { nz(ctx.currentTime, .1, .5, 300, .8, sfx); slide('sine', 160, 50, .2, .5); }, boom: () => { nz(ctx.currentTime, .6, .7, 220, .5, sfx, 'lowpass'); slide('sine', 120, 32, .6, .6); },
    door: () => { slide('square', 140, 90, .25, .06); FX.land(); }, splash: () => nz(ctx.currentTime, .35, .3, 900, .6, sfx), spring: () => slide('sine', 220, 900, .25, .25), buff: () => seq('triangle', [67, 71, 74], .05, .14, .18), debuff: () => seq('triangle', [70, 66, 61], .06, .14, .18),
    win: () => seq('triangle', [72, 72, 72, 76, 79, 76, 79, 84], .1, .2, .2), level: () => { [72, 76, 79, 84, 88, 91].forEach((n, i) => bellAt(n, i * .08, .2, .7)); }, lose: () => seq('triangle', [67, 63, 60, 55], .2, .4, .2), wind: () => nz(ctx.currentTime, .9, .16, 600, .5, sfx),
    chime: () => { [60, 67, 72, 76, 84].forEach((n, i) => bellAt(n, i * .2, .32, 2.6)); }, bell: () => bellAt(72, 0, .3, 1.6), gong: () => { bellAt(43, 0, .5, 3.4); bellAt(50, .02, .25, 2.6); }, step: () => nz(ctx.currentTime, .025, .03, 900, 1, sfx),
    chirp: () => { for (let i = 0; i < 3; i++) slide('sine', 2300 + i * 240, 3300 - i * 200, .07, .07, i * .09); }, spot: () => { osc('square', hz(83), ctx.currentTime, .002, .07, .07, sfx); osc('square', hz(90), ctx.currentTime + .08, .002, .08, .16, sfx); }, bonk: () => { slide('triangle', 520, 130, .16, .4); bellAt(79, .02, .16, .3); },
    fold: () => { nz(ctx.currentTime, .16, .2, 3200, .8, sfx, 'highpass'); slide('triangle', 700, 240, .2, .1); }, whoosh: () => { nz(ctx.currentTime, .42, .16, 1500, .7, sfx); slide('sine', 380, 1500, .4, .1); }, clash: () => { nz(ctx.currentTime, .3, .5, 1900, .6, sfx); slide('sawtooth', 180, 620, .2, .16); osc('triangle', 311, ctx.currentTime + .03, .004, .3, .5, sfx); osc('triangle', 440, ctx.currentTime + .03, .004, .24, .5, sfx); }, clink: () => { osc('square', 1180, ctx.currentTime, .001, .09, .07, sfx); osc('sine', 1960, ctx.currentTime, .001, .2, .22, sfx); nz(ctx.currentTime, .04, .2, 4200, 2, sfx); },
    ko: () => { nz(ctx.currentTime, .2, .5, 520, .6, sfx); slide('square', 520, 60, .34, .16); slide('sine', 210, 44, .32, .5); bellAt(84, .12, .1, .5); }, grow: () => { [55, 60, 64, 67, 72, 76, 79, 84].forEach((n, i) => bellAt(n, i * .11, .22, 1.1)); nz(ctx.currentTime + .5, 1.1, .2, 2600, .5, sfx); slide('sine', 160, 1280, 1.0, .18); }, bloom: () => { [60, 64, 67, 72, 76, 84].forEach(n => bellAt(n, 0, .24, 2.4)); nz(ctx.currentTime, .7, .5, 1500, .4, sfx); slide('sine', 130, 42, .5, .6); },
    crit: () => { nz(ctx.currentTime, .16, .5, 420, .6, sfx); slide('sawtooth', 340, 60, .22, .16); bellAt(91, .02, .16, .5); }
  };
  /* a blow has three parts: the thing that swings, the thing it lands on, and whoever it lands on having something to say */
  const SWING = { posy: t => { nz(t, .06, .8, 1100, 1.1, sfx); slide('triangle', 430, 170, .11, .55); slide('sine', 190, 62, .16, .7); }, dimmet: t => { nz(t, .07, .5, 2600, 1.2, sfx); bellAt(91, 0, .22, .3); slide('sine', 240, 90, .12, .5); }, low: t => { osc('sine', 392, t, .002, .42, .7, sfx); osc('sine', 1081, t, .002, .15, .35, sfx); nz(t, .06, .6, 900, 1, sfx); slide('sine', 160, 60, .16, .6); }, thrum: t => { nz(t, .2, 1, 260, .6, sfx, 'lowpass'); nz(t, .07, .6, 1500, .8, sfx); slide('sine', 140, 36, .28, .95); }, iola: t => { nz(t, .035, .95, 2300, 1.6, sfx); slide('square', 340, 150, .07, .28); slide('sine', 210, 70, .14, .65); }, blade: t => { nz(t, .11, .8, 4600, 1.6, sfx); osc('sine', 2480, t, .001, .2, .2, sfx); nz(t + .02, .07, .7, 900, 1, sfx); slide('sine', 200, 70, .13, .6); }, bow: t => { slide('triangle', 210, 520, .09, .45); nz(t + .03, .05, .8, 1500, 1.4, sfx); slide('sine', 260, 80, .1, .6, .03); }, foe: t => { nz(t, .09, .75, 640, .8, sfx); slide('sawtooth', 210, 70, .13, .2); slide('sine', 150, 48, .18, .75); }, spell: t => { nz(t, .24, .5, 3000, .8, sfx); slide('sawtooth', 900, 120, .2, .16); slide('sine', 180, 50, .24, .6); } };
  const LAND = { metal: t => { osc('square', 1240, t, .001, .1, .12, sfx); osc('sine', 2090, t, .001, .22, .4, sfx); osc('sine', 3170, t, .001, .1, .22, sfx); }, stone: t => { nz(t + .01, .14, .7, 340, 1, sfx); nz(t + .06, .1, .3, 900, 1, sfx); }, wet: t => { nz(t, .16, .5, 520, 3, sfx); slide('sine', 260, 620, .13, .4, .02); }, paper: t => nz(t, .13, .5, 3600, .7, sfx, 'highpass'), wood: t => { osc('triangle', 620, t, .001, .3, .06, sfx); osc('triangle', 410, t + .02, .001, .2, .07, sfx); }, soft: t => nz(t, .09, .5, 380, 1, sfx) };
  /* a small voice: a buzz through two mouth-shaped filters, sliding in pitch */
  function cry(f0, f1, d, v, shape, dl = 0, type = 'sawtooth') { const t = ctx.currentTime + dl, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); env(g, t, .012, v, d); for (const [f, q, k] of shape) { const b = ctx.createBiquadFilter(), h = ctx.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; h.gain.value = k; o.connect(b); b.connect(h); h.connect(g); } g.connect(sfx); o.start(t); o.stop(t + d + .1); }
  const OW = [[700, 5, 1.6], [1150, 7, 1]], OO = [[420, 6, 1.7], [900, 8, .7]], EE = [[380, 6, 1], [2300, 9, 1.4]], VOICE = { posy: [430, 300, .2, OW], dimmet: [640, 430, .18, EE], low: [230, 150, .3, OO], thrum: [170, 105, .3, OW], iola: [330, 220, .24, OW], tock: [200, 130, .28, OW], marla: [350, 240, .22, OW], pom: [720, 520, .18, EE], prickle: [380, 260, .2, OO], wren: [470, 330, .18, OW], saltash: [260, 170, .28, OW], fizz: [880, 440, .14, EE], juniper: [390, 250, .24, OO], rook: [340, 250, .18, EE], tumble: [210, 140, .28, OO] };
  const kindOf = k => /golem|crystal|boulder|scree|slag|coal/.test(k) ? 'stone' : /kettle|bell|knight|penny|lantern|lampy|lamp|crab|beetle|scorpion|chest|post-box|cabinet|press/.test(k) ? 'metal' : /blob|blot|ink|jam|snail|octo|bloom|toad/.test(k) ? 'wet' : /tome|notice|ticket|paper|dup|carbon|quill|ledger/.test(k) ? 'paper' : /barrel|broom|acorn|pinecone|drum|stamp|leg|clock|snap|bush|swan/.test(k) ? 'wood' : 'soft';
  const smack = (src, t, share = .1, i = {}) => { const T = ctx.currentTime, el = i.k && !/blow|item/.test(i.k); (el ? SWING.spell : SWING[{ tock: 'low', marla: 'thrum', pom: 'dimmet', prickle: 'blade', wren: 'bow', saltash: 'blade', fizz: 'iola', juniper: 'dimmet', rook: 'blade', tumble: 'thrum' }[src && src.hero] || src && src.hero] || SWING.foe)(T); const id = t.hero || t.id || ''; LAND[t.hero ? 'soft' : kindOf(id)](T + .012);
    if (i.g === 2 || share > .3) { slide('sine', 120, 34, .3, .8); nz(T, .2, .5, 200, .5, sfx, 'lowpass'); }
    if (t.hero) { const [a, b, d, m] = VOICE[t.hero] || VOICE.posy; cry(a * (1 + Math.random() * .1), b, d, .55, m, .05); return; }
    const big = (t.r || .6) * (t.sc || 1) * (t.boss ? 1.6 : 1), r = 1 + (Math.random() - .5) * .16;
    if (/wasp|fly|moth|beetle|ant|scorpion|bee/.test(id)) cry(260 * r, 190 * r, .22, .5, [[900, 3, 1.4], [2400, 4, 1]], .04, 'square'); else if (/mouse|rat|crawler|grub/.test(id)) cry(1050 * r, 1500 * r, .11, .5, EE, .04); else if (/wolf|boar|bear|tiger|ram|lizard|panther|hound|snapper|drake/.test(id)) { cry(190 * r / Math.sqrt(big), 95 * r / Math.sqrt(big), .32, .75, OW, .04); nz(T + .05, .22, .25, 480, 1.4, sfx); } else if (/ghost|thing|puff|umbrella|lantern/.test(id)) cry(520 * r, 260 * r, .4, .4, OO, .04, 'triangle'); else if (/blob|blot|bailiff/.test(id)) cry(240 * r, 480 * r, .16, .5, OO, .04, 'triangle'); else cry(330 * r / big, 200 * r / big, .2, .55, Math.random() < .5 ? OW : OO, .04); };
  return {
    /* stop time for the sound as well, for games that are played to the music */
    halt(on) { halted = on; if (ctx) on ? ctx.suspend() : ctx.resume(); },
    wake() { init(); if (halted) return; if (ctx && ctx.state === 'suspended') ctx.resume(); if (thOn && !thOk) thTry(); if (tape.want && !tape.cur && wanted == null) piece(tape.want, tape.keep, tape.quick); }, levels,
    /* a bed of rain and wind under everything, moved gently up and down */
    weather(rain, wind) { if (!ctx) return false; if (!this.wx) { const mk = (type, f, q) => { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b); b.connect(g); g.connect(sfx); s.start(); return [g, b]; }; const a = mk('highpass', 2600, .3), c = mk('bandpass', 900, .5), w = mk('bandpass', 320, 1.6), l = ctx.createOscillator(), d = ctx.createGain(); l.frequency.value = .13; d.gain.value = 150; l.connect(d); d.connect(w[1].frequency); l.start(); this.wx = [a[0], c[0], w[0]]; } const T = ctx.currentTime, [a, c, w] = this.wx; a.gain.setTargetAtTime(rain * .07, T, .5); c.gain.setTargetAtTime(rain * .09, T, .5); w.gain.setTargetAtTime(wind * .22, T, .8); return true; },
    thunder(dl = .5) { if (!ctx || !Opt.sfx || ctx.state !== 'running') return; const t = ctx.currentTime + dl; nz(t, .16, .5, 1400, .5, sfx); nz(t + .03, 1.1, .9, 130, .5, sfx, 'lowpass'); nz(t + .5, 1.9, .6, 85, .6, sfx, 'lowpass'); nz(t + 1.3, 1.6, .35, 110, .6, sfx, 'lowpass'); },
    smack(src, t, share, i) { if (ctx && Opt.sfx && ctx.state === 'running') try { smack(src, t, share, i); } catch (e) { console.error(e); } },
    play(n) { if (ctx && Opt.sfx && ctx.state === 'running' && FX[n]) FX[n](); },
    /* n: the written tune to fall back on. k: the recording. Handed back what .now gave, it picks the piece up where it stopped. */
    song(n, k, quick) { let keep = false; if (n && n.n) { keep = true; k = n.k; n = n.n; } theme(n === 'title'); tape.alt = n; now = n ? { n, k } : null; wanted = n === 'title' ? thBad ? n : null : k ? null : n; piece(k && n !== 'title' ? k : null, keep, quick); },
    fresh() { tape.pos = {}; }, at, soon(...l) { if (!ctx || !Opt.music || navigator.connection && navigator.connection.saveData) return; const w = tape.want ? ready(tape.want).catch(() => 0) : Promise.resolve(); l.reduce((p, k) => p.then(() => k && grab(k, true).catch(() => 0)), w); }, ready: k => ctx && Opt.music ? ready(k).catch(() => 0) : Promise.resolve(),
    duck(v) { const was = tape.duck; tape.duck = v; if (tape.bus) tape.bus.gain.setTargetAtTime(loud(), ctx.currentTime, .12); return was; },
    themeTap() { if (thOn && !thOk) thTry(); },
    note(n) { if (ctx && ctx.state === 'running') bellAt(n, 0, .34, 1); },
    voice(w) { if (!ctx || !Opt.sfx || ctx.state !== 'running') return; let h = 0; for (const c of w || 'x') h = h * 31 + c.charCodeAt(0) | 0; const b = 50 + Math.abs(h) % 26; osc(Math.abs(h) % 2 ? 'triangle' : 'square', hz(b + Math.random() * 4), ctx.currentTime, .003, Math.abs(h) % 2 ? .1 : .035, .05, sfx); },
    get now() { return now; }, tape, names: Object.keys(SONGS)
  };
})();
