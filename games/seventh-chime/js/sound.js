'use strict';
/* All music is composed on the fly from short seeded motifs, voiced with bells, reeds and plucks. */
const Snd = (() => {
  let ctx, master, mus, sfx, noiseBuf, song = null, timer = 0, next = 0, step = 0, wanted = null, cur = '';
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
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    timer = setInterval(tick, 70);
    document.addEventListener('visibilitychange', () => { document.hidden ? ctx.suspend() : ctx.resume(); });
  }
  /* The title has a recorded theme, "The Lantern Road". It fades in on the title page and out again when the story starts.
     Browsers hold sound back until the first tap or key, so it waits for one if it must. If it cannot be played, the written title tune plays instead. */
  let th = null, thBad = false, thOn = false, thV = 0, thT = 0; const thMax = () => [0, .38, .72][Opt.music];
  const THEME = 'audio/the-lantern-road.mp3'; let thAlt = 0; // if the player will not stream the file, fetch it whole and try once more
  const thFail = () => { if (thAlt === 1) return; if (thAlt === 2) { thBad = true; return thSay(); } thAlt = 1; fetch(THEME).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => { thAlt = 2; th.src = URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })); if (thOn) thTry(); }).catch(() => { thBad = true; thSay(); }); };
  function theme(on) { thOn = on; if (on && !th && !thBad) { th = new Audio(THEME); th.loop = true; th.preload = 'auto'; th.volume = 0; th.addEventListener('error', thFail); } if (on) thTry(); if (th && !thT) thT = setInterval(() => { const to = thOn && !document.hidden ? thMax() : 0, step = thOn ? .03 : .018; thV = thV < to ? Math.min(to, thV + step) : Math.max(to, thV - step); th.volume = clamp(thV, 0, 1); if (thV === 0 && !to && !th.paused) th.pause(); else if (to && th.paused && !th.ended && thOk) thTry(); if (!thOn && thV === 0) { clearInterval(thT); thT = 0; try { th.currentTime = 0; } catch (e) { } } }, 60); }
  let thOk = false; function thTry() { if (!th || thBad || !Opt.music) return thSay(); const p = th.play(); if (p) p.then(() => { thOk = true; thSay(); }, e => { thOk = false; if (e && e.name === 'NotSupportedError') thFail(); thSay(); }); }
  const thSay = () => { if (window.onTheme) onTheme(thBad ? 'none' : !Opt.music ? 'off' : th && !th.paused ? 'on' : 'wait'); };
  const levels = () => { if (thOn) { if (Opt.music) thTry(); else thSay(); } if (ctx) { mus.gain.value = [0, .3, .55][Opt.music]; sfx.gain.value = [0, .45, .8][Opt.sfx]; } };
  function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  function osc(type, f, t, a, peak, d, out, det = 0) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = det; env(g, t, a, peak, d); o.connect(g); g.connect(out); o.start(t); o.stop(t + a + d + .05); return o; }
  function nz(t, d, peak, freq, q, out, type = 'bandpass') { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = q; env(g, t, .003, peak, d); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * .5); s.stop(t + d + .05); }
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
    fold: () => { nz(ctx.currentTime, .16, .2, 3200, .8, sfx, 'highpass'); slide('triangle', 700, 240, .2, .1); }, whoosh: () => { nz(ctx.currentTime, .42, .16, 1500, .7, sfx); slide('sine', 380, 1500, .4, .1); }, crit: () => { nz(ctx.currentTime, .16, .5, 420, .6, sfx); slide('sawtooth', 340, 60, .22, .16); bellAt(91, .02, .16, .5); }
  };
  return {
    wake() { init(); if (ctx && ctx.state === 'suspended') ctx.resume(); if (thOn && !thOk) thTry(); }, levels,
    play(n) { if (ctx && Opt.sfx && ctx.state === 'running' && FX[n]) FX[n](); }, song(n) { theme(n === 'title'); wanted = n === 'title' && !thBad ? null : n; },
    themeTap() { if (thOn && !thOk) thTry(); },
    note(n) { if (ctx && ctx.state === 'running') bellAt(n, 0, .34, 1); },
    voice(w) { if (!ctx || !Opt.sfx || ctx.state !== 'running') return; let h = 0; for (const c of w || 'x') h = h * 31 + c.charCodeAt(0) | 0; const b = 50 + Math.abs(h) % 26; osc(Math.abs(h) % 2 ? 'triangle' : 'square', hz(b + Math.random() * 4), ctx.currentTime, .003, Math.abs(h) % 2 ? .1 : .035, .05, sfx); },
    get now() { return wanted; }, names: Object.keys(SONGS)
  };
})();
