/* Offline audio: a small synthesizer for tabs without a recording (plucked strings via Karplus-Strong,
   amp distortion for overdriven patches, keys, pads, synthesized drums, per-note bends), plus decoding of the
   user's own recording, the pre-roll/count-in mix, and auto-sync of a recording to the score. */
(function (root) {
  'use strict';
  const VP = root.VP = root.VP || {};
  const SR = 48000, BEND_RANGE = 16;
  const hz = p => 440 * Math.pow(2, (p - 69) / 12);

  // ---------- sample cache ----------
  const cache = new Map();
  function pluck(p, kind) {
    const k = kind + p; if (cache.has(k)) return cache.get(k);
    const f = hz(p), len = Math.floor(SR * (kind === 'bass' ? 2.6 : 2.2)), N = Math.max(2, Math.round(SR / f));
    const out = new Float32Array(len), buf = new Float32Array(N);
    for (let i = 0; i < N; i++) buf[i] = Math.random() * 2 - 1;
    const bright = kind === 'bass' ? .25 : kind === 'nylon' ? .4 : .55, decay = kind === 'bass' ? .997 : .996 - Math.max(0, p - 60) * .00004;
    // soften the excitation
    for (let pass = 0; pass < (kind === 'bass' ? 3 : 1); pass++) for (let i = 1; i < N; i++) buf[i] = buf[i] * bright + buf[i - 1] * (1 - bright);
    let idx = 0, prev = 0;
    for (let i = 0; i < len; i++) {
      const cur = buf[idx]; const nxt = (cur + prev) * .5 * decay; prev = cur; buf[idx] = nxt; out[i] = cur; idx = (idx + 1) % N;
    }
    let pk = 0; for (let i = 0; i < 2000 && i < len; i++) pk = Math.max(pk, Math.abs(out[i]));
    const g = .6 / (pk || 1); for (let i = 0; i < len; i++) out[i] *= g;
    cache.set(k, out); return out;
  }
  function drum(key) {
    const k = 'd' + key; if (cache.has(k)) return cache.get(k);
    let len = .3, fn;
    const rnd = () => Math.random() * 2 - 1;
    if (key === 35 || key === 36) { len = .35; fn = (t) => Math.sin(2 * Math.PI * (55 * t + 90 * (1 - Math.exp(-t * 30)) / 30)) * Math.exp(-t * 9) * 1.1; }
    else if ([38, 40, 37, 39].includes(key)) { len = .25; fn = (t) => (rnd() * .7 * Math.exp(-t * 18) + Math.sin(2 * Math.PI * 190 * t) * .5 * Math.exp(-t * 25)) * (key === 37 ? .4 : 1); }
    else if ([42, 44].includes(key)) { len = .08; fn = (t) => rnd() * Math.exp(-t * 60) * .35; }
    else if (key === 46) { len = .4; fn = (t) => rnd() * Math.exp(-t * 7) * .3; }
    else if ([41, 43, 45, 47, 48, 50].includes(key)) { len = .45; const f0 = 70 + (key - 41) * 14; fn = (t) => Math.sin(2 * Math.PI * f0 * t * (1 + .5 * Math.exp(-t * 20))) * Math.exp(-t * 7) * .8; }
    else if ([49, 57, 52, 55].includes(key)) { len = 1.6; fn = (t) => rnd() * Math.exp(-t * 2.5) * .28; }
    else if ([51, 59, 53].includes(key)) { len = .9; fn = (t) => (rnd() * .12 + Math.sin(2 * Math.PI * 3200 * t) * .1) * Math.exp(-t * 4); }
    else { len = .15; fn = (t) => rnd() * Math.exp(-t * 30) * .3; }
    const n = Math.floor(len * SR), out = new Float32Array(n);
    let hp = 0, prev = 0; const hpOn = [42, 44, 46, 49, 57, 52, 55, 51, 59, 53].includes(key);
    for (let i = 0; i < n; i++) { const x = fn(i / SR); if (hpOn) { hp = .9 * (hp + x - prev); prev = x; out[i] = hp; } else out[i] = x; }
    cache.set(k, out); return out;
  }
  function kindOf(prog, perc) {
    if (perc) return 'drum';
    if (prog >= 32 && prog <= 39) return 'bass';
    if (prog === 24) return 'nylon';
    if (prog >= 25 && prog <= 31) return prog >= 29 ? 'dist' : 'gtr';
    if (prog >= 104 && prog <= 111) return 'gtr';
    if (prog <= 15) return 'keys';
    if (prog >= 16 && prog <= 23) return 'organ';
    if (prog >= 80 && prog <= 87) return 'lead';
    return 'pad';
  }

  // ---------- score -> note list in seconds ----------
  function noteList(song, timing) {
    const chProg = {}, chPerc = {}, out = [], open = new Map(), bends = {};
    for (const e of song.synthEvents) {
      if (e.t === 'prog') { chProg[e.ch] = e.prog; if (e.perc) chPerc[e.ch] = true; }
      else if (e.t === 'bend' || e.t === 'nbend') { const key = e.t === 'nbend' ? e.ch + ':' + e.key : e.ch + ':*'; (bends[key] = bends[key] || []).push([e.tick, e.v * BEND_RANGE]); }
      else if (e.t === 'on') { const n = { ch: e.ch, key: e.key, vel: e.vel > 1 ? e.vel / 127 : e.vel, t0: e.tick, t1: e.tick + 120 }; open.set(e.ch + ':' + e.key, n); out.push(n); }
      else if (e.t === 'off') { const n = open.get(e.ch + ':' + e.key); if (n) { n.t1 = e.tick; open.delete(e.ch + ':' + e.key); } }
    }
    const trackOfCh = {}; song.tracks.forEach(t => { if (t.channel != null) trackOfCh[t.channel] = t; });
    const h = Math.max(0, Math.min(1, song.humanize ?? .35)); let seed = 12345; const gauss = () => { let u = 0, v = 0; while (!u) u = (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296; v = (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296; return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    for (const n of out) {
      n.perc = n.ch === 9 || chPerc[n.ch]; n.prog = chProg[n.ch] ?? 0; n.kind = kindOf(n.prog, n.perc);
      const b = (bends[n.ch + ':' + n.key] || bends[n.ch + ':*'] || []).filter(x => x[0] >= n.t0 && x[0] <= n.t1);
      n.bend = b.map(([tk, s]) => [timing(tk), s]);
      n.s0 = timing(n.t0); n.s1 = Math.max(n.s0 + .03, timing(n.t1));
      if (h > 0 && !n.perc) {                    // EasyMix humanize: timing, loudness and length scatter
        const d = n.s1 - n.s0; n.s0 = Math.max(0, n.s0 + gauss() * .012 * h); n.s1 = n.s0 + Math.max(.03, d * (1 + gauss() * .06 * h));
        n.vel = Math.max(.05, Math.min(1, n.vel * (1 + gauss() * .12 * h)));
      }
      const tr = song.tracks.find(t => t.channel === n.ch) || song.tracks.find(t => t.id === n.ch);
      n.vol = tr ? tr.volume : .8; n.pan = tr ? tr.pan : 0;
      if (tr && tr.mute) n.vol = 0;
    }
    return out.filter(n => n.vol > 0).sort((a, b) => a.s0 - b.s0);
  }

  // ---------- render ----------
  VP.renderSynth = async function (song, timing, onProgress) {
    const notes = noteList(song, timing);
    const end = notes.reduce((m, n) => Math.max(m, n.s1), 0) + 3;
    const total = Math.ceil(end * SR), L = new Float32Array(total), R = new Float32Array(total);
    const WIN = 20, TAIL = 3; let ni = 0;
    for (let ws = 0; ws < end; ws += WIN) {
      const ctx = new OfflineAudioContext(2, Math.ceil((WIN + TAIL) * SR), SR);
      const master = ctx.createGain(); master.gain.value = .55; master.connect(ctx.destination);
      const dist = ctx.createWaveShaper(); const curve = new Float32Array(1024);
      for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; curve[i] = Math.tanh(x * 6) * .5; }
      dist.curve = curve; const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 3800;
      const pre = ctx.createGain(); pre.gain.value = 1.6; pre.connect(dist); dist.connect(tone); tone.connect(master);
      while (ni < notes.length && notes[ni].s0 < ws + WIN) {
        const n = notes[ni++]; const t0 = n.s0 - ws; if (t0 < -0.01) continue;
        const dur = Math.max(.03, Math.min(isFinite(n.s1 - n.s0) ? n.s1 - n.s0 : .3, 12));
        const g = ctx.createGain(); const pan = ctx.createStereoPanner(); pan.pan.value = n.pan;
        g.connect(pan); pan.connect(n.kind === 'dist' ? pre : master);
        let v = (.25 + .75 * n.vel) * n.vol; if (!isFinite(v)) v = .6;
        n.bend = n.bend.filter(([bt, semi]) => isFinite(bt) && isFinite(semi) && Math.abs(semi) <= 24);
        if (n.kind === 'drum') {
          const s = ctx.createBufferSource(); const d = drum(n.key); const b = ctx.createBuffer(1, d.length, SR); b.copyToChannel(d, 0); s.buffer = b;
          g.gain.value = v * .9; s.connect(g); s.start(t0); continue;
        }
        if (['gtr', 'dist', 'bass', 'nylon'].includes(n.kind)) {
          const d = pluck(n.key, n.kind === 'dist' ? 'gtr' : n.kind); const s = ctx.createBufferSource(); const b = ctx.createBuffer(1, d.length, SR); b.copyToChannel(d, 0); s.buffer = b;
          for (const [bt, semi] of n.bend) s.playbackRate.setValueAtTime(Math.pow(2, semi / 12), Math.max(0, bt - ws));
          g.gain.setValueAtTime(v * (n.kind === 'dist' ? .5 : 1), t0); g.gain.setValueAtTime(v * (n.kind === 'dist' ? .5 : 1), t0 + dur); g.gain.linearRampToValueAtTime(0, t0 + dur + .06);
          s.connect(g); s.start(t0); s.stop(t0 + dur + .1); continue;
        }
        const o = ctx.createOscillator(); o.frequency.value = hz(n.key);
        for (const [bt, semi] of n.bend) o.detune.setValueAtTime(semi * 100, Math.max(0, bt - ws));
        o.type = n.kind === 'keys' ? 'triangle' : n.kind === 'organ' ? 'square' : 'sawtooth';
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = n.kind === 'keys' ? 2600 : n.kind === 'organ' ? 1800 : 1500;
        o.connect(f); f.connect(g);
        const peak = v * (n.kind === 'keys' ? .5 : .22), att = n.kind === 'pad' ? .06 : .005 + .01 * Math.max(0, Math.min(1, song.humanize ?? .35));
        g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(peak, t0 + att);
        if (n.kind === 'keys') g.gain.setTargetAtTime(peak * .25, t0 + att, .6);
        g.gain.setValueAtTime(n.kind === 'keys' ? peak * .25 : peak, t0 + dur); g.gain.linearRampToValueAtTime(0, t0 + dur + .12);
        o.start(t0); o.stop(t0 + dur + .15);
      }
      const buf = await ctx.startRendering();
      const off = Math.floor(ws * SR), a = buf.getChannelData(0), b = buf.getChannelData(1);
      for (let i = 0; i < a.length && off + i < total; i++) { L[off + i] += a[i]; R[off + i] += b[i]; }
      onProgress && onProgress(Math.min(1, (ws + WIN) / end));
    }
    let pk = 0; for (let i = 0; i < total; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
    const k = pk > .95 ? .95 / pk : 1; if (k !== 1) for (let i = 0; i < total; i++) { L[i] *= k; R[i] *= k; }
    return { sr: SR, L, R };
  };

  // ---------- the band: real recordings (../practice-deck/sampler.js), made a stretch at a time so a song can start at once ----------
  const REC = n => root.RealBand.of(n.prog, n.perc);
  VP.bandNotes = async function (song, timing, onProgress) {
    const notes = noteList(song, timing); await root.RealBand.load(notes.map(REC), (k, n) => onProgress && onProgress(k / n));
    return { notes, end: notes.reduce((m, n) => Math.max(m, n.s1), 0) + 2.5, long: notes.reduce((m, n) => Math.max(m, n.s1 - n.s0), 0) };
  };
  // [a, b) seconds, plus 30 ms to fade into the next stretch
  VP.bandBlock = async function (B, polishId, a, b) {
    const pre = Math.min(a, 2.5), t0 = a - pre, n = Math.ceil((b + .03 - t0) * SR), ctx = new OfflineAudioContext(2, n, SR), bus = ctx.createGain(); bus.gain.value = .34;
    const pg = ctx.createGain(), ws = ctx.createWaveShaper(), hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), lp2 = ctx.createBiquadFilter(), am = ctx.createGain(), curve = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = i / 1024 - 1; curve[i] = Math.tanh(x * 3.2 + .12) - Math.tanh(.12); }
    ws.curve = curve; ws.oversample = '4x'; pg.gain.value = 20; hp.type = 'highpass'; hp.frequency.value = 100; lp.type = lp2.type = 'lowpass'; lp.frequency.value = 4600; lp2.frequency.value = 5200; am.gain.value = .3; pg.connect(hp); hp.connect(ws); ws.connect(lp); lp.connect(lp2); lp2.connect(am); am.connect(bus);
    const pans = new Map(); for (const x of B.notes) {
      if (x.s0 >= b + .03) break; const name = REC(x), held = root.RealBand.packs[name].sus; if (x.s0 < t0 && !(held && x.s1 > t0 + .1)) continue; const key = x.ch + (x.kind === 'dist' ? 'd' : ''); let p = pans.get(key); if (!p) { p = ctx.createStereoPanner(); p.pan.value = x.pan; p.connect(x.kind === 'dist' ? pg : bus); pans.set(key, p); }
      const g = ctx.createGain(); g.gain.value = Math.max(0, x.vol) * (x.kind === 'dist' ? .5 : 1); g.connect(p); const at = Math.max(0, x.s0 - t0); root.RealBand.voice(ctx, g, name, x.key, Math.max(.05, Math.min(1, x.vel)), at, Math.max(.05, x.s1 - t0 - at), x.bend.map(([t, s]) => [t - t0, s]));
    }
    const P = VP.POLISH.find(p => p.id === polishId); let out = bus; if (P && P.chain.length) out = buildChain(ctx, bus, P.chain, n); out.connect(ctx.destination); const r = await ctx.startRendering(), k = Math.round(pre * SR);
    return { L: r.getChannelData(0).slice(k), R: r.getChannelData(1).slice(k) };
  };
  const FADE = Math.round(.03 * SR), BLOCK = VP.BLOCK = 10;
  // the whole song at once, for export
  VP.renderBand = async function (song, timing, polishId, onProgress) {
    const B = await VP.bandNotes(song, timing), n = Math.ceil(B.end * SR), L = new Float32Array(n), R = new Float32Array(n);
    for (let a = 0; a < B.end; a += BLOCK) { const v = await VP.bandBlock(B, polishId, a, a + BLOCK), o = Math.round(a * SR), m = BLOCK * SR; for (let i = 0; i < v.L.length && o + i < n; i++) { const g = a && i < FADE ? i / FADE : i >= m ? Math.max(0, 1 - (i - m) / FADE) : 1; L[o + i] += v.L[i] * g; R[o + i] += v.R[i] * g; } onProgress && onProgress(Math.min(1, (a + BLOCK) / B.end)); }
    loudness(L, R); return { sr: SR, L, R };
  };
  // for the preview: blocks are made when they are needed, all at the level of the first one
  VP.liveBand = async function (song, timing, polishId, onProgress) {
    const B = await VP.bandNotes(song, timing, onProgress), kept = new Map(); let gain = 0;
    return { count: Math.ceil(B.end / BLOCK), block(i) { if (kept.has(i)) return kept.get(i); const job = VP.bandBlock(B, polishId, i * BLOCK, (i + 1) * BLOCK).then(v => { const m = BLOCK * SR; if (!gain) { let q = 0; for (let k = 0; k < v.L.length; k += 3) q += v.L[k] * v.L[k] + v.R[k] * v.R[k]; gain = Math.min(8, .15 / (Math.sqrt(q / (v.L.length / 3 * 2)) || .15)); }
      const soft = x => { x *= gain; const y = Math.abs(x); return y < .7 ? x : Math.sign(x) * (.7 + .28 * Math.tanh((y - .7) / .28)); }; for (let k = 0; k < v.L.length; k++) { const g = i && k < FADE ? k / FADE : k >= m ? Math.max(0, 1 - (k - m) / FADE) : 1; v.L[k] = soft(v.L[k]) * g; v.R[k] = soft(v.R[k]) * g; } const b = new AudioBuffer({ numberOfChannels: 2, length: v.L.length, sampleRate: SR }); b.copyToChannel(v.L, 0); b.copyToChannel(v.R, 1); return b; }); kept.set(i, job); job.catch(() => kept.delete(i)); return job; } };
  };

  // ---------- EasyMix "make MIDI sound real" polish (port of its midi_* effects and recipes) ----------
  VP.POLISH = [
    { id: 'real', name: 'Make MIDI Sound Real', chain: [['smooth', 60], ['body', 50], ['dyn', 1.5, .6], ['room', 30, 26], ['glue', 40]] },
    { id: 'hall', name: 'Concert Hall', chain: [['smooth', 50], ['body', 55], ['room', 80, 35]] },
    { id: 'cozy', name: 'Cozy Warm Room', chain: [['smooth', 75], ['ensemble', 25], ['room', 22, 26]] },
    { id: 'band', name: 'Live Band Feel', chain: [['soften', 55], ['dyn', 2.0, .8], ['glue', 55], ['room', 18, 20]] },
    { id: 'orch', name: 'Wide Orchestral', chain: [['smooth', 50], ['ensemble', 75], ['room', 85, 38]] },
    { id: 'tape', name: 'Vintage Synth on Tape', chain: [['pitch', 55], ['sat', 40], ['smooth', 35], ['room', 20, 20]] },
    { id: 'off', name: 'Off (raw)', chain: [] }
  ];
  function satCurve(drive) { const k = 1 + drive / 12, c = new Float32Array(2048); for (let i = 0; i < 2048; i++) { const x = i / 1024 - 1; c[i] = Math.tanh(k * x) / Math.tanh(k); } return c; }
  function irBuf(ctx, size, damping) {
    const rt = .3 + 3.2 * size / 100, n = Math.floor(rt * ctx.sampleRate), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let lp = 0; const a = .15 + .8 * (1 - damping / 100); let s = 777 + ch * 31;
      for (let i = 0; i < n; i++) { s = (s * 1664525 + 1013904223) >>> 0; const x = (s / 4294967296 * 2 - 1) * Math.exp(-6.9 * i / n); lp += a * (x - lp); d[i] = i < ctx.sampleRate * .012 * (1 + size / 50) ? 0 : lp; } }
    return b;
  }
  function wander(n, sr, speed, seed) {   // smooth random curve in -1..1
    const k = Math.max(2, Math.floor(n / sr * speed) + 2); let s = seed; const pts = []; for (let i = 0; i < k; i++) { s = (s * 1664525 + 1013904223) >>> 0; pts.push(s / 4294967296 * 2 - 1); }
    return i => { const x = i / Math.max(1, n - 1) * (k - 1), j = Math.floor(x), f = x - j, a = pts[j], b = pts[Math.min(k - 1, j + 1)]; return a + (b - a) * (f * f * (3 - 2 * f)); };
  }
  function buildChain(ctx, input, chain, len) {
    let node = input;
    const eq = (type, f, g, q) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.gain.value = g; if (q) b.Q.value = q; node.connect(b); node = b; };
    const sat = drive => { const w = ctx.createWaveShaper(); w.curve = satCurve(drive); w.oversample = '2x'; node.connect(w); node = w; };
    const comp = (th, ratio, att, rel) => { const c = ctx.createDynamicsCompressor(); c.threshold.value = th; c.ratio.value = ratio; c.attack.value = att; c.release.value = rel; c.knee.value = 6; node.connect(c); node = c; };
    for (const [k, p1, p2] of chain) {
      const a = (p1 || 0) / 100;
      if (k === 'smooth') { eq('lowpass', 17000 - 8500 * a, 0, .707); eq('peaking', 3600, -3 * a, 1); eq('peaking', 7500, -2 * a, 1.2); eq('lowshelf', 220, 1.5 * a); }
      else if (k === 'body') { eq('peaking', 190, 2.5 * a, 1.3); eq('peaking', 520, -1.5 * a, 1.5); eq('peaking', 900, 1.8 * a, 2); eq('peaking', 2300, 1.2 * a, 1.5); sat(10 + 25 * a); }
      else if (k === 'sat') sat(p1);
      else if (k === 'dyn') { const g = ctx.createGain(); const w = wander(len, ctx.sampleRate, p2, 17); const steps = Math.ceil(len / ctx.sampleRate * 20);
        for (let i = 0; i <= steps; i++) { const t = i / 20; g.gain.setValueAtTime(Math.pow(10, w(Math.min(len - 1, t * ctx.sampleRate)) * p1 / 20), t); } node.connect(g); node = g; }
      else if (k === 'room') { const wet = (p2 || 26) / 100, conv = ctx.createConvolver(); conv.buffer = irBuf(ctx, p1, 58); const dry = ctx.createGain(), wg = ctx.createGain(), sum = ctx.createGain();
        dry.gain.value = 1 - wet * .5; wg.gain.value = wet * 1.4; node.connect(dry); node.connect(conv); conv.connect(wg); dry.connect(sum); wg.connect(sum); node = sum; }
      else if (k === 'glue') { comp(-14 - 10 * a, 1.6 + 1.6 * a, .02, .25); sat(10 + 25 * a); eq('lowshelf', 180, 1.5 * a); eq('highshelf', 9000, -1.5 * a); }
      else if (k === 'soften') { comp(-10 - 14 * a, 3, .001, .05); eq('lowpass', 18000 - 5000 * a, 0, .5); }
      else if (k === 'ensemble') { const sum = ctx.createGain(); const dry = ctx.createGain(); dry.gain.value = 1 - .45 * a; node.connect(dry); dry.connect(sum);
        for (let i = 0; i < 3; i++) { const d = ctx.createDelay(.1); d.delayTime.value = (14 + 7 * i) / 1000; const lfo = ctx.createOscillator(); lfo.frequency.value = .23 + .17 * i; const lg = ctx.createGain(); lg.gain.value = (.6 + 1.6 * a) / 1000; lfo.connect(lg); lg.connect(d.delayTime); lfo.start();
          const p = ctx.createStereoPanner(); p.pan.value = i - 1; const vg = ctx.createGain(); vg.gain.value = .9 * a / 3; node.connect(d); d.connect(vg); vg.connect(p); p.connect(sum); }
        node = sum; }
      else if (k === 'pitch') { const d = ctx.createDelay(.1); d.delayTime.value = .01; const lfo = ctx.createOscillator(); lfo.frequency.value = .27; const lg = ctx.createGain(); lg.gain.value = (.35 * a + .02) / 1000; lfo.connect(lg); lg.connect(d.delayTime); lfo.start(); node.connect(d); node = d; }
    }
    comp(-1, 20, .002, .05);                               // final limiter
    return node;
  }
  VP.polishAudio = async function (audio, presetId, onProgress) {
    const P = VP.POLISH.find(p => p.id === presetId); if (!P || !P.chain.length) return audio;
    const sr = audio.sr, total = audio.L.length, CH = 30 * sr, LEAD = 3 * sr;
    const L = new Float32Array(total), R = new Float32Array(total);
    for (let ws = 0; ws < total; ws += CH) {
      const s0 = Math.max(0, ws - LEAD), s1 = Math.min(total, ws + CH), n = s1 - s0;
      const ctx = new OfflineAudioContext(2, n, sr), b = ctx.createBuffer(2, n, sr);
      b.copyToChannel(audio.L.subarray(s0, s1), 0); b.copyToChannel(audio.R.subarray(s0, s1), 1);
      const src = ctx.createBufferSource(); src.buffer = b; const pad = ctx.createGain(); pad.gain.value = .5; src.connect(pad); const out = buildChain(ctx, pad, P.chain, n); out.connect(ctx.destination); src.start();
      const r = await ctx.startRendering(), a = r.getChannelData(0), c = r.getChannelData(1), skip = ws - s0;
      L.set(a.subarray(skip), ws); R.set(c.subarray(skip), ws);
      onProgress && onProgress(Math.min(1, s1 / total));
    }
    loudness(L, R);
    return { sr, L, R };
  };
  // the compressors add make-up gain: bring the result to about -16 dB average with headroom
  function loudness(L, R, target) {
    let sum = 0, pk = 0, n = 0; for (let i = 0; i < L.length; i += 3) { const a = L[i], b = R[i]; sum += a * a + b * b; n += 2; pk = Math.max(pk, Math.abs(a), Math.abs(b)); }
    const rms = Math.sqrt(sum / Math.max(1, n)); if (!rms) return; const g = Math.min((target || .15) / rms, .9 / (pk || 1));
    for (let i = 0; i < L.length; i++) { L[i] *= g; R[i] *= g; }
  }
  VP.loudness = loudness;

  // ---------- user audio ----------
  VP.decodeAudio = async function (arrayBuffer) {
    const ctx = new OfflineAudioContext(2, SR, SR);
    const b = await ctx.decodeAudioData(arrayBuffer);
    const off = new OfflineAudioContext(2, Math.ceil(b.duration * SR), SR);
    const s = off.createBufferSource(); s.buffer = b; s.connect(off.destination); s.start();
    const r = await off.startRendering();
    return { sr: SR, L: r.getChannelData(0), R: r.numberOfChannels > 1 ? r.getChannelData(1) : r.getChannelData(0) };
  };

  // pre-roll (title card) + one-bar count-in, then the song audio starting at audioStart (seconds, may be negative)
  VP.buildMix = function (audio, pre, countIn, beats, beatSec, songLen) {
    const sr = audio.sr, start = pre + countIn;
    const total = Math.ceil((start + Math.max(songLen, audio.L.length / sr) + 1) * sr);
    const L = new Float32Array(total), R = new Float32Array(total);
    const off = Math.floor(start * sr);
    L.set(audio.L.subarray(0, Math.min(audio.L.length, total - off)), off); R.set(audio.R.subarray(0, Math.min(audio.R.length, total - off)), off);
    if (countIn > 0) { const c = drum(42); for (let i = 0; i < beats; i++) { const o = Math.floor((pre + i * beatSec) * sr); for (let j = 0; j < c.length && o + j < total; j++) { const v = c[j] * (i === 0 ? 2.2 : 1.6); L[o + j] += v; R[o + j] += v; } } }
    return { sr, L, R, start };
  };

  // ---------- auto-sync: fit tempo cap and offset by matching note onsets to the recording ----------
  VP.autoSync = function (song, audio) {
    const sr = audio.sr, hop = Math.floor(sr / 100), n = Math.floor(audio.L.length / hop);
    const env = new Float32Array(n); let prevE = 0, lp = 0;
    for (let f = 0; f < n; f++) {
      let e = 0; for (let i = f * hop; i < (f + 1) * hop; i++) { const x = (audio.L[i] + audio.R[i]) * .5; const h = x - lp; lp += .2 * (x - lp); e += h * h; }
      e = Math.log1p(e * 1000); env[f] = Math.max(0, e - prevE); prevE = e;
    }
    const ticks = []; song.tracks.forEach(t => t.notes.forEach(nn => ticks.push(nn.tick))); ticks.sort((a, b) => a - b);
    const uniq = ticks.filter((t, i) => i === 0 || t !== ticks[i - 1]);
    const maxBpm = Math.max(...song.tempos.map(t => t.bpm));
    const caps = [1e9]; for (let c = 60; c < Math.min(maxBpm, 260); c += 1) caps.push(c);
    let best = { s: -1 };
    for (const cap of caps) {
      const sec = VP.makeTiming(song.tempos, cap, 1); const fr = uniq.map(t => Math.round(sec(t) * 100));
      for (let off = -100; off <= 100; off += 2) {
        let s = 0, c = 0; for (const x of fr) { const i = x + off; if (i >= 1 && i < n - 1) { s += env[i] + .5 * (env[i - 1] + env[i + 1]); c++; } }
        s = c ? s / c : 0; if (s > best.s) best = { s, cap, off };
      }
    }
    // refine offset
    const sec = VP.makeTiming(song.tempos, best.cap, 1); const fr = uniq.map(t => sec(t) * 100);
    for (let off = best.off - 3; off <= best.off + 3; off += .25) {
      let s = 0, c = 0; for (const x of fr) { const i = Math.round(x + off); if (i >= 1 && i < n - 1) { s += env[i] + .5 * (env[i - 1] + env[i + 1]); c++; } }
      s = c ? s / c : 0; if (s > best.s) best = { s, cap: best.cap, off };
    }
    return { cap: best.cap >= 1e9 ? 0 : best.cap, offset: best.off / 100, score: best.s };
  };
})(typeof window !== 'undefined' ? window : globalThis);
