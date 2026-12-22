// The string band: an original old-time tune in G, played live by the browser. Plucked banjo, guitar and bass are
// Karplus-Strong strings, the fiddle is a pair of bowed oscillators. Nothing is downloaded.
// Tune and arrangement written for Wild & Wonderful! Produced by Jack Orville Rose Jr
(function (G) {
  'use strict';
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12), E = 0.158; // seconds an eighth note
  // eight eighths a bar, 0 holds or rests
  const A1 = [[67, 0, 69, 71, 74, 0, 71, 69], [67, 0, 64, 67, 69, 0, 67, 0], [72, 0, 76, 74, 72, 0, 69, 67], [71, 0, 69, 67, 64, 0, 62, 0]],
    A2 = [A1[0], A1[1], [74, 0, 72, 71, 69, 0, 66, 69], [67, 0, 67, 0, 67, 0, 62, 64]],
    B1 = [[76, 0, 76, 74, 71, 0, 74, 0], [76, 0, 79, 76, 74, 0, 71, 0], [72, 0, 72, 74, 76, 0, 72, 0], [74, 0, 71, 69, 67, 0, 69, 71]],
    B2 = [[72, 0, 74, 76, 79, 0, 76, 74], [74, 0, 71, 74, 71, 0, 69, 67], [66, 0, 69, 72, 74, 0, 72, 69], [67, 0, 67, 0, 67, 0, 0, 0]];
  const TUNE = [...A1, ...A2, ...A1, ...A2, ...B1, ...B2, ...B1, ...B2];
  const cA1 = ['G', 'Em', 'C', 'G'], cA2 = ['G', 'Em', 'D', 'G'], cB1 = ['Em', 'Em', 'C', 'G'], cB2 = ['C', 'G', 'D', 'G'], CH = [...cA1, ...cA2, ...cA1, ...cA2, ...cB1, ...cB2, ...cB1, ...cB2];
  const V = { G: { b: [43, 38], g: [55, 59, 62, 67], r: [62, 67, 71] }, Em: { b: [40, 47], g: [55, 59, 64, 67], r: [64, 67, 71] }, C: { b: [36, 43], g: [55, 60, 64, 67], r: [64, 67, 72] }, D: { b: [38, 45], g: [57, 62, 66, 69], r: [62, 66, 69] } };
  // every event of one bar: [eighth, instrument, midi, loudness, length in eighths]
  function bar(n) {
    const i = n % 32, pass = Math.floor(n / 32) % 3, c = V[CH[i]], t = TUNE[i], ev = [], lead = pass === 1 ? 'fiddle' : 'banjo';
    ev.push([0, 'bass', c.b[0], 0.9, 3.4], [4, 'bass', c.b[1], 0.75, 3.2], [0, 'guitar', c.g[0] - 12, 0.4, 3], [4, 'guitar', c.g[1] - 12, 0.32, 3]);
    for (const e of [2, 6]) c.g.forEach((m, k) => ev.push([e + k * 0.05, 'guitar', m, 0.24 - k * 0.02, 1.4]));
    if (lead === 'banjo') for (let e = 0; e < 8; e++) { if (t[e]) ev.push([e, 'banjo', t[e], e % 4 ? 0.62 : 0.78, 2]); else ev.push([e, 'banjo', e % 4 === 3 ? 79 : c.r[(e + i) % 3], 0.27, 1.5]); }
    else { const roll = [0, 2, 79, 1, 2, 0, 79, 2]; for (let e = 0; e < 8; e++) ev.push([e, 'banjo', roll[e] === 79 ? 79 : c.r[roll[e]], e % 4 ? 0.26 : 0.36, 1.5]); }
    if (lead === 'fiddle' || pass === 2) for (let e = 0; e < 8; e++) if (t[e]) { let l = 1; while (e + l < 8 && !t[e + l]) l++; ev.push([e, 'fiddle', t[e] - (pass === 2 ? 12 : 0), pass === 2 ? 0.34 : 0.55, l * 0.96]); }
    return ev;
  }
  function band(ctx, out) {
    const cache = new Map(), SR = ctx.sampleRate, bus = ctx.createGain(), bj = ctx.createBiquadFilter(), bh = ctx.createBiquadFilter(), fl = ctx.createBiquadFilter(), fb = ctx.createBiquadFilter(), room = ctx.createConvolver(), wet = ctx.createGain(); bus.gain.value = 0.62;
    bj.type = 'peaking'; bj.frequency.value = 760; bj.Q.value = 1.1; bj.gain.value = 5; bh.type = 'highpass'; bh.frequency.value = 190; bj.connect(bh); bh.connect(bus);
    fl.type = 'lowpass'; fl.frequency.value = 2900; fb.type = 'peaking'; fb.frequency.value = 480; fb.Q.value = 1.4; fb.gain.value = 6; fl.connect(fb); fb.connect(bus);
    { const n = Math.floor(SR * 0.55), b = ctx.createBuffer(2, n, SR); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { y += ((Math.random() * 2 - 1) - y) * 0.45; d[i] = y * Math.pow(1 - i / n, 3.2); } } room.buffer = b; wet.gain.value = 0.16; bus.connect(room); room.connect(wet); wet.connect(out); bus.connect(out); }
    const KIND = { banjo: { dec: 0.9925, bright: 0.86, s: 1.1, g: 0.5 }, guitar: { dec: 0.9965, bright: 0.42, s: 1.5, g: 0.5 }, bass: { dec: 0.9975, bright: 0.13, s: 1.5, g: 1.05 } };
    // one plucked string: a burst of noise going round a loop one period long, losing its highs each time
    const pluck = (kind, m) => { const key = kind + m; if (cache.has(key)) return cache.get(key); const K = KIND[kind], f = hz(m), P = SR / f, N = Math.floor(P - 0.5), fr = P - 0.5 - N, n = Math.floor(SR * K.s), b = ctx.createBuffer(1, n, SR), d = b.getChannelData(0), L = new Float32Array(N + 2); let y = 0;
      for (let i = 0; i < N + 2; i++) { y += ((Math.random() * 2 - 1) - y) * K.bright; L[i] = y; } let mean = 0; for (let i = 0; i < N; i++) mean += L[i] / N; for (let i = 0; i < N + 2; i++) L[i] -= mean; const at = Math.max(1, Math.floor(N * 0.17)), S = Float32Array.from(L); for (let i = 0; i < N; i++) L[i] = S[i] - S[(i + at) % N] * 0.7;
      // tuned by reading between samples: y(n) = d * average of the loop at the exact period
      const h = new Float32Array(n + N + 3); h.set(L.subarray(0, N + 2)); const s = 0.5, dec = Math.pow(K.dec, 196 / f * 1.4 + 0.3); for (let i = N + 2; i < h.length; i++) { const a = h[i - N] * (1 - fr) + h[i - N - 1] * fr, c = h[i - N - 1] * (1 - fr) + h[i - N - 2] * fr; h[i] = dec * (a * s + c * (1 - s)); }
      let pk = 0; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(h[i])); for (let i = 0; i < n; i++) d[i] = h[i] / pk * Math.min(1, i / 40) * Math.min(1, (n - i) / 2000); cache.set(key, b); return b; };
    const play = (t, [, kind, m, v, l]) => { const g = ctx.createGain();
      if (kind === 'fiddle') { const f = hz(m), lfo = ctx.createOscillator(), lg = ctx.createGain(), d = l * E; lfo.frequency.value = 5.6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.006, t + 0.16); lfo.connect(lg); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v * 0.17, t + 0.045); g.gain.linearRampToValueAtTime(v * 0.13, t + d * 0.7); g.gain.linearRampToValueAtTime(0.0001, t + d + 0.05);
        for (const c of [-4, 5]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.detune.value = c; o.frequency.setValueAtTime(f * 0.985, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.05); lg.connect(o.frequency); o.connect(g); o.start(t); o.stop(t + d + 0.08); } lfo.start(t); lfo.stop(t + d + 0.08); g.connect(fl); return; }
      const s = ctx.createBufferSource(), K = KIND[kind], d = Math.min(l * E * 1.5, K.s - 0.05); s.buffer = pluck(kind, m); g.gain.setValueAtTime(v * K.g, t); g.gain.setValueAtTime(v * K.g, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.1); s.connect(g); g.connect(kind === 'banjo' ? bj : bus); s.start(t); s.stop(t + d + 0.12); };
    const swing = (e) => { const w = Math.floor(e), f = e - w; return w + (w % 2 ? 0.09 : 0) + f; };
    return { bar: (n, t) => { for (const ev of bar(n)) play(t + swing(ev[0]) * E + (ev[1] === 'bass' ? 0 : Math.random() * 0.006), ev); }, len: 8 * E };
  }
  G.WVBand = { band, bars: 96, start(ctx, out) { const B = band(ctx, out); let on = false, n = 0, at = 0; const tick = () => { if (!on || ctx.state !== 'running') return; if (at < ctx.currentTime) at = ctx.currentTime + 0.12; while (at < ctx.currentTime + 1.6) { B.bar(n++ % 96, at); at += B.len; } }; setInterval(tick, 300); return { play(v) { if (v && !on) { on = true; tick(); } else if (!v) on = false; }, get on() { return on; } }; } };
})(window);
