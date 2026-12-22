// Audio: re-plays the MIDI with real recorded instruments (sample bank cut from the Lemo-Opuscar libraries:
// Salamander piano, FreePats guitars/bass, MuldjordKit drums, VSCO 2 CE brass and strings, Karoryfer upright bass)
// plus a modelled tonewheel organ with rotary speaker, electric piano and synths, an amp on electric guitars and a room.
// Rendered offline in chunks, so long songs never sit in memory at once.

let BANK = null, bankP = null;
export function loadBank(base, onProgress) { return bankP ||= loadBank_(base, onProgress); }
async function loadBank_(base, onProgress) {
  const idx = await (await fetch(base + 'index.json')).json();
  const ac = new OfflineAudioContext(1, 1, 48000); const names = Object.keys(idx); let done = 0; const B = {};
  await Promise.all(names.map(async nm => {
    const buf = await ac.decodeAudioData(await (await fetch(base + nm + '.mp3')).arrayBuffer());
    const d = buf.getChannelData(0), sr = buf.sampleRate, info = idx[nm], slot = Math.round(info.slot * sr);
    const keys = info.notes || info.hits.map((h, i) => i), list = [];
    keys.forEach((k, i) => {                      // find each sample's attack inside its slot (MP3 adds a small delay)
      const s0 = i * slot; let a = s0, pk = 0; for (let j = s0; j < Math.min(d.length, s0 + slot); j++) pk = Math.max(pk, Math.abs(d[j]));
      for (let j = s0; j < Math.min(d.length, s0 + slot); j++) if (Math.abs(d[j]) > pk * .05) { a = Math.max(s0, j - Math.round(.004 * sr)); break; }
      list.push({ key: info.notes ? k : info.hits[i][0], vel: info.notes ? .75 : info.hits[i][1], start: a / sr, len: (s0 + slot - a) / sr });
    });
    B[nm] = { buf, list }; done++; onProgress && onProgress(done / names.length);
  }));
  BANK = B; return BANK;
}

// GM program → instrument
export const INSTRUMENTS = ['auto', 'soundfont', 'piano', 'epiano', 'organ', 'eguitar', 'odguitar', 'aguitar', 'nguitar', 'banjo', 'ebass', 'upright', 'trumpet', 'trombone', 'tuba', 'sax', 'strings', 'cello', 'harmonica', 'synth', 'pad', 'drums', 'mute'];
export function instrumentFor(t) {
  if (t.kind === 'drums') return 'drums';
  const p = t.program;
  if (p <= 3) return 'piano'; if (p <= 7) return 'epiano'; if (p <= 15) return 'piano';
  if (p <= 21) return 'organ'; if (p === 22) return 'harmonica'; if (p === 23) return 'harmonica';
  if (p === 24) return 'nguitar'; if (p === 25) return 'aguitar'; if (p <= 28) return 'eguitar'; if (p <= 31) return 'odguitar';
  if (p === 32) return 'upright'; if (p <= 39) return 'ebass'; if (p === 42 || p === 43) return 'cello'; if (p <= 47) return 'strings'; if (p <= 55) return 'strings';
  if (p === 56 || p === 59) return 'trumpet'; if (p === 57) return 'trombone'; if (p === 58) return 'tuba'; if (p <= 63) return 'trombone';
  if (p >= 64 && p <= 67) return 'sax'; if (p <= 79) return 'harmonica'; if (p <= 87) return 'synth'; if (p <= 103) return 'pad';
  if (p === 105 || p === 106) return 'banjo'; if (p <= 111) return 'aguitar'; return 'piano';
}
const SAMPLED = { eguitar: 'eguitar', odguitar: 'eguitar', aguitar: 'aguitar', nguitar: 'nguitar', sax: 'sax', cello: 'cello', banjo: 'banjo', ebass: 'ebass', upright: 'upright', trumpet: 'trumpet', trombone: 'trombone', tuba: 'tuba', strings: 'strings', harmonica: 'harmonica', piano: 'piano' };
const LEVEL = { soundfont: .9, nguitar: .8, sax: .55, cello: .55, piano: .8, epiano: .7, organ: .45, eguitar: .75, odguitar: .55, aguitar: .8, banjo: .6, ebass: 1.1, upright: 1.15, trumpet: .55, trombone: .6, tuba: .8, strings: .5, harmonica: .5, synth: .35, pad: .3, drums: 1 };
const PAN = { nguitar: -.3, sax: .3, cello: -.25, piano: .2, epiano: .15, organ: 0, eguitar: -.35, odguitar: -.4, aguitar: -.3, banjo: .35, trumpet: .3, trombone: -.25, strings: .3, harmonica: .2, synth: .25, pad: -.2 };
const DRUM = { 35: 'kick', 36: 'kick', 37: 'stick', 38: 'snare', 39: 'stick', 40: 'snare', 41: 'tom4', 43: 'tom3', 45: 'tom3', 47: 'tom2', 48: 'tom2', 50: 'tom1',
  42: 'hhc', 44: 'hhc', 46: 'hho', 49: 'crash', 52: 'crash2', 55: 'crash2', 57: 'crash2', 51: 'ride', 59: 'ride', 53: 'bell' };
const DGAIN = { hhc: .45, hho: .45, ride: .5, bell: .5, crash: .5, crash2: .45, kick: 1, snare: .85, stick: .5 };

function irBuffer(ctx, secs = 1.6) {
  const n = Math.floor(secs * ctx.sampleRate), b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let s = 1 + c * 7; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; d[i] = ((s / 2147483647) * 2 - 1) * Math.exp(-i / (n * .18)); } }
  return b;
}
function curve(drive) { const n = 2048, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / n * 2 - 1; c[i] = Math.tanh(x * drive) / Math.tanh(drive); } return c; }
const ORGAN_WAVE = new Map();
function organWave(ctx) {          // drawbars 888 000 000 + a little 4': harmonics of the 16' fundamental
  const re = new Float32Array(9), im = new Float32Array(9); im[1] = 1; im[2] = 1; im[3] = 1; im[4] = .4; return ctx.createPeriodicWave(re, im);
}

// ── EasyMix-style "not like MIDI" shaping (applied to the sound only; the board shows the written notes)
// humanize 0..1: timing ±12 ms·h, loudness ±12 %·h, length ±6 %·h (drums keep their timing); swing 0..1 delays
// off-beat eighths up to a triplet feel; legato joins a part's notes; dynamics scales loudness; even pulls it to the average.
function rngN(seed) { let a = seed >>> 0 || 1; const u = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; return () => { const x = Math.max(1e-9, u()), y = u(); return Math.sqrt(-2 * Math.log(x)) * Math.cos(6.2832 * y); }; }
export function shapeNotes(song, inst, o) {
  const beats = []; for (const b of song.bars) if (b.den !== 8) for (let j = 0; j < b.beats.length; j++) beats.push([b.beats[j], (j + 1 < b.beats.length ? b.beats[j + 1] : b.t1) - b.beats[j]]);
  const beatAt = t => { let lo = 0, hi = beats.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (beats[m][0] <= t + 1e-4) lo = m; else hi = m - 1; } return beats[lo]; };
  return song.tracks.map((tr, ti) => {
    const r = rngN(1 + ti * 101), drums = inst[ti] === 'drums' || tr.kind === 'drums', h = o.humanize || 0;
    const vs = tr.notes.map(n => n.vel ?? .75), mean = vs.reduce((a, b) => a + b, 0) / Math.max(1, vs.length);
    let out = tr.notes.map(n => {
      let t = n.time, e = n.end, v = n.vel ?? .75;
      if (o.swing && beats.length) { const bt = beatAt(t); if (bt) { const f = (t - bt[0]) / bt[1]; if (Math.abs(f - .5) < .08) { const d = o.swing * bt[1] / 6; t += d; e += d; } } }
      if (h && !drums) { t = Math.max(0, t + r() * .012 * h); v = v * (1 + r() * .12 * h); e = t + Math.max(.03, (n.end - n.time) * (1 + r() * .06 * h)); }
      else if (h && drums) v = v * (1 + r() * .06 * h);
      v = mean + (v - mean) * (1 - (o.even || 0)); v *= o.dynamics ?? 1;
      return { time: t, end: e, midi: n.midi, vel: Math.max(.03, Math.min(1, v)) };
    });
    if (o.legato && !drums && tr.kind !== 'fret') {
      out.sort((a, b) => a.time - b.time);
      for (let k = 0; k + 1 < out.length; k++) { const nx = out.slice(k + 1).find(q => q.time > out[k].time + .03); if (nx && nx.time - out[k].end < .25) out[k].end = Math.max(out[k].end, nx.time - .01); }
    }
    return out;
  });
}

// per-track loudness: the same target for every part, corrected for how many notes play at once
export function trackGains(song, inst) {
  return song.tracks.map((t, i) => {
    if (inst[i] === 'mute') return 0;
    const dur = Math.max(1, song.end); let busy = 0; for (const n of t.notes) busy += Math.min(n.end - n.time, inst[i] === 'drums' ? .15 : 2);
    const poly = busy / dur; const g = (LEVEL[inst[i]] ?? .6) / Math.sqrt(Math.max(.35, poly));
    return Math.min(2.2, g);
  });
}
// a mix = everything needed to render sound: instruments, gains, shaped notes, effects, optional SoundFont
export function makeMix(song, inst, opts, sf) { return { inst, gains: trackGains(song, inst), notes: shapeNotes(song, inst, opts), opts, sf, gainDb: 0 }; }

// loudness like streaming services (ITU-R BS.1770 K-weighting), used to bring every song to the same level
function kweight(x, sr) {
  const bq = (b0, b1, b2, a1, a2) => { let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return v => { const y = b0 * v + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = v; y2 = y1; y1 = y; return y; }; };
  const f1 = bq(1.53512485958697, -2.69169618940638, 1.19839281085285, -1.69065929318241, .73248077421585), f2 = bq(1, -2, 1, -1.99004745483398, .99007225036621);
  let s = 0; for (let i = 0; i < x.length; i++) { const y = f2(f1(x[i])); s += y * y; } return s / Math.max(1, x.length);
}
export async function measureLoudness(song, mix) {
  const pts = [.2, .45, .7].map(f => Math.max(0, song.end * f)), ms = [];
  for (const p of pts) { const [L, R] = await renderChunk(song, { ...mix, gainDb: 0 }, p, Math.min(song.end, p + 6)); if (L.length) ms.push(kweight(L, 48000) + kweight(R, 48000)); }
  const m = Math.max(...ms, 1e-9); return -.691 + 10 * Math.log10(m);
}

// render [t0, t1) seconds of the song's audio (song time), returning [L, R] Float32Arrays
export async function renderChunk(song, mix, t0, t1, sr = 48000) {
  const { inst, gains, opts = {} } = mix;
  const PRE = 3, s0 = Math.max(0, t0 - PRE), len = Math.ceil((t1 - s0) * sr);
  const ctx = new OfflineAudioContext(2, len, sr);
  const master = ctx.createGain(); master.gain.value = .5 * 10 ** ((mix.gainDb || 0) / 20);
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = opts.compress === false ? 0 : -14; comp.ratio.value = opts.compress === false ? 1 : 3; comp.attack.value = .01; comp.release.value = .2;
  const rev = ctx.createConvolver(); rev.buffer = irBuffer(ctx, .6 + (opts.room ?? .4) * 2.2); const revG = ctx.createGain(); revG.gain.value = opts.reverb ?? .22;
  const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .12;
  const out = ctx.createGain(); out.gain.value = .89;               // keep peaks under -1 dBFS
  master.connect(comp); master.connect(rev); rev.connect(revG); revG.connect(comp); comp.connect(lim); lim.connect(out); out.connect(ctx.destination);
  song.tracks.forEach((tr, ti) => {
    const kind = inst[ti]; if (!gains[ti] || kind === 'mute') return;
    const notes = (mix.notes ? mix.notes[ti] : tr.notes).filter(n => n.time < t1 && n.end + 2 > s0); if (!notes.length) return;
    const bus = ctx.createGain(); bus.gain.value = gains[ti];
    const pan = ctx.createStereoPanner(); pan.pan.value = (PAN[kind] || 0) * (ti % 2 ? -1 : 1);
    let out = bus;
    if (kind === 'eguitar' || kind === 'odguitar') {
      const sh = ctx.createWaveShaper(); sh.curve = curve(kind === 'odguitar' ? 9 : 1.8); sh.oversample = '2x';
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = kind === 'odguitar' ? 4200 : 6000;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = kind === 'odguitar' ? 110 : 80;
      const pre = ctx.createGain(); pre.gain.value = kind === 'odguitar' ? 2.2 : 1.4;
      bus.connect(pre); pre.connect(sh); sh.connect(hp); hp.connect(lp); out = lp;
    }
    if (kind === 'organ') {   // rotary speaker: a modulated delay with tremolo
      const d = ctx.createDelay(.01); d.delayTime.value = .003; const lfo = ctx.createOscillator(); lfo.frequency.value = .8; const lg = ctx.createGain(); lg.gain.value = .0006;
      lfo.connect(lg); lg.connect(d.delayTime); lfo.start(0); const am = ctx.createGain(); am.gain.value = .85; const al = ctx.createGain(); al.gain.value = .15; lfo.connect(al); al.connect(am.gain);
      const sh = ctx.createWaveShaper(); sh.curve = curve(1.6); bus.connect(d); d.connect(am); am.connect(sh); out = sh;
    }
    out.connect(pan); pan.connect(master);
    if (kind === 'soundfont' && mix.sf) { const drums = tr.kind === 'drums', pre = mix.sf.find(drums ? 0 : tr.program, drums ? 128 : 0);
      for (const n of notes) { const t = n.time - s0; if (t + (n.end - n.time) + 6 < 0) continue; mix.sf.play(ctx, bus, pre, n.midi, (n.vel ?? .75) * 127, Math.max(0, t), Math.max(.03, n.end - n.time) + Math.min(0, t), drums, Math.max(0, -t)); } }
    else for (const n of notes) playNote(ctx, bus, kind === 'soundfont' ? fallback(tr) : kind, n, s0, t1);
  });
  const buf = await ctx.startRendering();
  const off = Math.round((t0 - s0) * sr), n = Math.round((t1 - t0) * sr);
  const L = buf.getChannelData(0).slice(off, off + n), R = buf.getChannelData(1).slice(off, off + n);
  for (const x of [L, R]) for (let i = 0; i < x.length; i++) { const v = x[i], a = Math.abs(v); if (a > .85) x[i] = Math.sign(v) * (.85 + .13 * Math.tanh((a - .85) / .13)); }   // soft clip: never past 0.98
  return [L, R];
}

function fallback(tr) { return instrumentFor(tr); }
function playNote(ctx, dest, kind, n, s0, t1) {
  const t = n.time - s0; let dur = Math.max(.05, n.end - n.time); const v = Math.max(.05, Math.min(1, n.vel ?? .75));
  if (t + dur < 0) return;
  const when = Math.max(0, t), cut = Math.max(0, -t);
  if (kind === 'drums') {
    const hit = DRUM[n.midi] || (n.midi < 40 ? 'kick' : 'stick'), L = BANK.drums.list.filter(s => s.key === hit); if (!L.length) return;
    const s = v > .62 ? L[L.length - 1] : L[0]; const src = ctx.createBufferSource(); src.buffer = BANK.drums.buf;
    const g = ctx.createGain(); g.gain.value = (DGAIN[hit] || .7) * (.35 + .75 * v); src.connect(g); g.connect(dest);
    if (cut < s.len) src.start(when, s.start + cut, Math.min(s.len - cut, 1.4)); return;
  }
  const f = 440 * 2 ** ((n.midi - 69) / 12), g = ctx.createGain(); g.connect(dest);
  const rel = { piano: .25, epiano: .35, organ: .06, strings: .3, pad: .5, trumpet: .12, trombone: .14, tuba: .14, harmonica: .1, upright: .15, ebass: .1 }[kind] ?? .12;
  const amp = (.25 + .75 * v ** 1.3) * (v < .5 && BANK[(SAMPLED[kind] || '') + '_soft'] ? 1.6 : 1);
  if (SAMPLED[kind]) {
    const soft = v < .5 && BANK[SAMPLED[kind] + '_soft'], B = soft ? BANK[SAMPLED[kind] + '_soft'] : BANK[SAMPLED[kind]]; let best = B.list[0];
    for (const s of B.list) if (Math.abs(s.key - n.midi) < Math.abs(best.key - n.midi)) best = s;
    const src = ctx.createBufferSource(); src.buffer = B.buf; src.playbackRate.value = 2 ** ((n.midi - best.key) / 12);
    const avail = (best.len - .02) / src.playbackRate.value; dur = Math.min(dur, avail);
    let node = src;
    if (v < .6 && (kind === 'piano' || kind === 'eguitar' || kind === 'aguitar')) { const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500 + 7000 * v; src.connect(lp); node = lp; }
    node.connect(g);
    g.gain.setValueAtTime(amp, when); g.gain.setValueAtTime(amp, when + Math.max(0, dur - cut)); g.gain.exponentialRampToValueAtTime(.0005, when + Math.max(0, dur - cut) + rel);
    const off = best.start + cut * src.playbackRate.value; if (off < best.start + best.len) src.start(when, off, Math.min(best.len, dur + rel + .05) * 1);
    return;
  }
  const end = when + Math.max(.02, dur - cut);
  if (kind === 'organ') {
    const o = ctx.createOscillator(); o.setPeriodicWave(organWave(ctx)); o.frequency.value = f / 2; o.connect(g);
    g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(amp * .22, when + .006); g.gain.setValueAtTime(amp * .22, end); g.gain.linearRampToValueAtTime(0, end + rel);
    o.start(when); o.stop(end + rel + .02); return;
  }
  if (kind === 'epiano') {
    const c = ctx.createOscillator(), m = ctx.createOscillator(), mg = ctx.createGain(); c.frequency.value = f; m.frequency.value = f;
    mg.gain.setValueAtTime(f * (1 + 2.2 * v), when); mg.gain.exponentialRampToValueAtTime(f * .05, when + .6); m.connect(mg); mg.connect(c.frequency); c.connect(g);
    g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(amp * .35, when + .003); g.gain.exponentialRampToValueAtTime(amp * .12, when + 1.5); g.gain.setValueAtTime(amp * .12, Math.max(when + .003, end)); g.gain.exponentialRampToValueAtTime(.0005, Math.max(when + .01, end) + rel);
    c.start(when); m.start(when); c.stop(end + rel + .05); m.stop(end + rel + .05); return;
  }
  // synth lead / pad: detuned saws through a low-pass
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = kind === 'pad' ? 1800 : 3200; lp.Q.value = 2; lp.connect(g);
  for (const dt of [-6, 6]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; o.connect(lp); o.start(when); o.stop(end + rel + .05); }
  const a = kind === 'pad' ? .25 : .01;
  g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(amp * .12, when + a); g.gain.setValueAtTime(amp * .12, Math.max(when + a, end)); g.gain.linearRampToValueAtTime(0, Math.max(when + a, end) + rel);
}
