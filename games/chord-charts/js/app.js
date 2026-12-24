/* Chord Chart Studio. Produced by Jack Orville Rose Jr */
import { OPUSCAR_STYLES } from './styles.js';
import { CATALOG, makeSong, makeCustom, diatonic, transposeChord, BAND_LIST } from './library.js';
// ============================================================== libraries
const at = await import('../vendor/alphatab.core.mjs');
at.Logger.logLevel = at.LogLevel.Error;
const { Midi } = await import('../vendor/tonejs-midi.mjs');
const MP4 = await import('../vendor/mp4-muxer.mjs');

const $ = id => document.getElementById(id);
const status = (m) => { $('status').textContent = m; };
const progress = (f) => { $('bar').style.width = (Math.max(0, Math.min(1, f)) * 100).toFixed(1) + '%'; };
const tick = () => new Promise(r => setTimeout(r, 0));

// ============================================================== small helpers
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const eo = t => 1 - Math.pow(1 - clamp(t), 3);
const back = (t, s = 1.8) => { t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
const hash = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const vnoise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
const TAU = Math.PI * 2;
const fmtT = s => { s = Math.max(0, s); const m = Math.floor(s / 60); return m + ':' + String(Math.floor(s % 60)).padStart(2, '0'); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// ============================================================== music theory
const ROOT = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
const FLATS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const SH = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const DISP_F = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];
const DISP_S = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
// quality: [tones, required, complexity]
const QUAL = {
  '': [[0, 4, 7], [0, 4, 7], 0], 'm': [[0, 3, 7], [0, 3, 7], 0], '5': [[0, 7], [0, 7], .15],
  '7': [[0, 4, 7, 10], [0, 4, 10], .25], 'maj7': [[0, 4, 7, 11], [0, 4, 11], .3], 'm7': [[0, 3, 7, 10], [0, 3, 10], .25],
  'sus2': [[0, 2, 7], [0, 2, 7], .3], 'sus4': [[0, 5, 7], [0, 5, 7], .3], 'add9': [[0, 4, 7, 2], [0, 4, 2], .35],
  'madd9': [[0, 3, 7, 2], [0, 3, 2], .4], 'm9': [[0, 3, 7, 10, 2], [0, 3, 10, 2], .45], 'maj9': [[0, 4, 7, 11, 2], [0, 4, 11, 2], .45],
  '9': [[0, 4, 7, 10, 2], [0, 4, 10, 2], .45], '6': [[0, 4, 7, 9], [0, 4, 9], .4], 'm6': [[0, 3, 7, 9], [0, 3, 9], .45],
  'dim': [[0, 3, 6], [0, 3, 6], .4], 'dim7': [[0, 3, 6, 9], [0, 3, 6, 9], .5], 'm7b5': [[0, 3, 6, 10], [0, 3, 6, 10], .5],
  'aug': [[0, 4, 8], [0, 4, 8], .5], 'maj7#11': [[0, 4, 7, 11, 6], [0, 4, 11, 6], .55], '7sus4': [[0, 5, 7, 10], [0, 5, 10], .45],
};
function parseChord(n) {
  const m = /^([A-G](?:#|b)?)(.*)$/.exec(n || ''); if (!m) return null;
  let q = m[2].replace('min', 'm').replace('M7', 'maj7').replace('°7', 'dim7').replace('°', 'dim').replace('ø', 'm7b5').replace('-', 'm');
  let bass = null; const sl = q.indexOf('/'); if (sl >= 0) { bass = ROOT[q.slice(sl + 1)]; q = q.slice(0, sl); }
  if (!(m[1] in ROOT) || !(q in QUAL)) return null;
  return { pc: ROOT[m[1]], q, root: m[1], bass };
}
const useSharps = (root, q) => { const minor = q.startsWith('m') && !q.startsWith('maj'); return minor ? ['E', 'B', 'F#', 'C#', 'G#', 'D#'].includes(root) : ['G', 'D', 'A', 'E', 'B', 'F#', 'C#', 'G#', 'D#', 'A#'].includes(root); };
function nameFor(pc, q, sharps) { return (sharps ? SH : FLATS)[pc] + q; }
function niceName(n) { return n === 'N.C.' ? 'N.C.' : n.replace(/^([A-G])b/, '$1♭').replace(/^([A-G])#/, '$1♯').replace('#11', '♯11').replace('b5', '♭5').replace(/\/([A-G])b/, '/$1♭').replace(/\/([A-G])#/, '/$1♯'); }
function tonesText(n) { const p = parseChord(n); if (!p) return ''; const d = useSharps(p.root, p.q) ? DISP_S : DISP_F; return QUAL[p.q][0].map(i => d[(p.pc + i) % 12]).join('  '); }

// chord detection on a weighted pitch-class histogram (+ bass histogram)
function detect(h, bassH, keySharps) {
  let tot = 0; for (const v of h) tot += v; if (tot < 1e-6) return null;
  let best = null;
  for (let r = 0; r < 12; r++) for (const q in QUAL) {
    const [tones, req, cx] = QUAL[q]; const set = new Set(tones.map(i => (r + i) % 12));
    let inn = 0, out = 0; for (let k = 0; k < 12; k++) (set.has(k) ? inn += h[k] : out += h[k]);
    let missing = 0; for (const i of req) if (h[(r + i) % 12] < tot * .02) missing++;
    let sc = inn / tot - 1.15 * out / tot - .22 * missing - .14 * cx + .25 * (bassH[r] / (bassH.reduce((a, b) => a + b, 0) + 1e-9));
    if (!best || sc > best.sc) best = { r, q, sc };
  }
  if (best.sc < .2) return null;
  const sharps = keySharps ?? useSharps(SH[best.r], best.q);
  return nameFor(best.r, best.q, sharps);
}

// guitar voicing finder (standard tuning), returns sorted candidates
const TUN = [40, 45, 50, 55, 59, 64];
const shapeCache = new Map();
function shapesFor(name) {
  if (shapeCache.has(name)) return shapeCache.get(name);
  const p = parseChord(name); if (!p) { shapeCache.set(name, []); return []; }
  const tset = new Set(QUAL[p.q][0].map(i => (p.pc + i) % 12)), rset = new Set(QUAL[p.q][1].map(i => (p.pc + i) % 12));
  const bassPc = p.bass ?? p.pc; tset.add(bassPc);
  const res = [];
  for (let lo = 1; lo <= 10; lo++) {
    const opts = TUN.map(o => { const a = [-1]; if (tset.has(o % 12)) a.push(0); for (let f = lo; f < lo + 4; f++) if (tset.has((o + f) % 12)) a.push(f); return a; });
    const combo = [0, 0, 0, 0, 0, 0];
    const rec = (s) => {
      if (s === 6) {
        const f = combo.map((ix, i) => opts[i][ix]);
        const snd = []; for (let i = 0; i < 6; i++) if (f[i] >= 0) snd.push(i);
        if (snd.length < 4 || snd.at(-1) - snd[0] + 1 !== snd.length) return;
        const notes = snd.map(i => TUN[i] + f[i]);
        if (notes[0] % 12 !== bassPc) return;
        const pcs = new Set(notes.map(n => n % 12)); for (const r of rset) if (!pcs.has(r)) return;
        const fr = snd.map(i => f[i]).filter(x => x > 0);
        if (fr.length && Math.max(...fr) - Math.min(...fr) > 3) return;
        let barre = null;
        if (fr.length > 4) {
          const mn = Math.min(...fr), cnt = fr.filter(x => x === mn).length;
          const first = snd.find(i => f[i] === mn), last = Math.max(...snd.filter(i => f[i] === mn));
          for (let i = first; i <= last; i++) if (f[i] === 0 || (f[i] >= 0 && f[i] < mn)) return;
          if (cnt < 2 || fr.length - (cnt - 1) > 4) return;
          barre = [mn, first, last];
        }
        const pos = fr.length ? Math.min(...fr) : 0;
        let sc = 3 * fr.length + 2.5 * pos - 1.5 * snd.length - 1.2 * snd.filter(i => f[i] === 0).length + (barre ? 2 : 0) - notes.filter(n => n % 12 === p.pc).length;
        if (fr.length && Math.max(...fr) >= 5 && snd.some(i => f[i] === 0)) sc += 8;
        const key = f.join(','); if (!res.some(r => r.key === key)) res.push({ key, f: [...f], barre, sc });
        return;
      }
      for (let k = 0; k < opts[s].length; k++) { combo[s] = k; rec(s + 1); }
    };
    rec(0);
  }
  res.sort((a, b) => a.sc - b.sc);
  const out = res.slice(0, 8);
  shapeCache.set(name, out); return out;
}

const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10];
function keyFromHist(h) {
  const KP = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], KM = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  let best = null;
  for (let r = 0; r < 12; r++) for (const [prof, minor] of [[KP, false], [KM, true]]) {
    let s = 0; for (let k = 0; k < 12; k++) s += prof[k] * h[(r + k) % 12];
    if (!best || s > best.s) best = { s, pc: r, minor };
  }
  return best ? { pc: best.pc, minor: best.minor } : { pc: 0, minor: false };
}
function keyInfo(k) {
  const parent = k.minor ? (k.pc + 3) % 12 : k.pc;
  const sharps = [7, 2, 9, 4, 11, 6].includes(parent);
  const d = sharps ? DISP_S : DISP_F;
  return { label: `${d[k.pc]} ${k.minor ? 'MINOR' : 'MAJOR'}`, scale: (k.minor ? MIN : MAJ).map(i => d[(k.pc + i) % 12]).join('  '), sharps };
}

// ============================================================== instruments: kinds, drum map
function kindFor(program, isPerc, nStrings) {
  if (isPerc) return 'drums';
  if (program >= 32 && program <= 39) return 'bass';
  if ((program >= 24 && program <= 31) || program === 104 || program === 105 || program === 106 || program === 107) return 'guitar';
  if (nStrings && program >= 40 && program <= 47) return 'strings';
  return nStrings && !(program <= 7 || (program >= 80 && program <= 103) || (program >= 16 && program <= 23)) ? 'guitar' : 'keys';
}
const KIT = [['KICK', [35, 36]], ['SNARE', [37, 38, 39, 40]], ['HI-HAT', [42, 44]], ['OPEN HAT', [46]], ['HIGH TOM', [48, 50]], ['MID TOM', [45, 47]], ['FLOOR TOM', [41, 43]], ['CRASH', [49, 57, 55]], ['CHINA', [52]], ['RIDE', [51, 59, 53]], ['PERC', []]];
const kitIndex = m => { const i = KIT.findIndex(k => k[1].includes(m)); return i < 0 ? KIT.length - 1 : i; };

// ============================================================== song model helpers
const beatsOf = (n, d) => d === 8 && n % 3 === 0 && n > 3 ? n / 3 : n;
function makeTimeFn(tempos, division) {           // tempos: [{tick, usq}] sorted
  const seg = []; let sec = 0;
  const list = tempos.length ? tempos : [{ tick: 0, usq: 500000 }];
  if (list[0].tick !== 0) list.unshift({ tick: 0, usq: list[0].usq });
  for (let i = 0; i < list.length; i++) {
    if (i) sec += (list[i].tick - list[i - 1].tick) * list[i - 1].usq / 1e6 / division;
    seg.push({ tick: list[i].tick, sec, usq: list[i].usq });
  }
  return tk => { let lo = 0, hi = seg.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (seg[m].tick <= tk) lo = m; else hi = m - 1; } const s = seg[lo]; return s.sec + (tk - s.tick) * s.usq / 1e6 / division; };
}

function finishSong(song) {
  for (const tr of song.tracks) {
    tr.notes.sort((a, b) => a.t - b.t);
    tr.maxD = tr.notes.reduce((m, n) => Math.max(m, n.d), 0);
    if (tr.kind === 'guitar' || tr.kind === 'bass' || tr.kind === 'strings') tr.maxFret = Math.max(12, Math.min(24, tr.notes.reduce((m, n) => Math.max(m, n.f ?? 0), 0)));
    if (tr.kind === 'keys' || !tr.tuning) { const ms = tr.notes.map(n => n.m); tr.lo = Math.floor((Math.min(...ms, 60) - 0) / 12) * 12; tr.hi = Math.ceil((Math.max(...ms, 71) + 1) / 12) * 12 - 1; }
    tr.visible = tr.notes.length > 0; tr.play = true;
    tr.role = tr.role || (tr.kind === 'drums' ? 'drums' : tr.kind === 'bass' ? 'bass' : /melod|lead|solo|vocal|voice/i.test(tr.name) ? 'melody' : tr.kind === 'keys' && /pad|string|choir|organ|synth/i.test(tr.name) ? 'pad' : 'comp');
  }
  song.tracks = song.tracks.filter(t => t.notes.length);
  song.end = Math.max(song.bars.at(-1)?.t1 ?? 0, ...song.tracks.map(t => t.notes.length ? t.notes.at(-1).t + t.notes.at(-1).d : 0));
  // key
  const kh = new Array(12).fill(0);
  for (const tr of song.tracks) if (tr.kind !== 'drums') for (const n of tr.notes) kh[n.m % 12] += n.d;
  song.key = song.key ?? keyFromHist(kh);
  song.keyInfo = keyInfo(song.key);
  if (song.presetChords) song.chords = song.presetChords; else detectChords(song);
  buildPages(song);
}

function detectChords(song) {
  const sharps = song.keyInfo.sharps;
  const pitched = song.tracks.filter(t => t.kind !== 'drums');
  const hist = (t0, t1) => {
    const h = new Array(12).fill(0), b = new Array(12).fill(0);
    for (const tr of pitched) {
      const w = tr.kind === 'bass' ? 1.6 : 1;
      for (const n of notesIn(tr, t0, t1)) {
        const ov = Math.min(n.t + n.d, t1) - Math.max(n.t, t0); if (ov <= 0) continue;
        const wt = ov * w * (.5 + (n.v ?? .8));
        h[n.m % 12] += wt; if (n.m < 52 || tr.kind === 'bass') b[n.m % 12] += wt;
      }
    }
    return [h, b];
  };
  let prev = 'N.C.';
  song.chords = song.bars.map(bar => {
    const [h, b] = hist(bar.t0, bar.t1);
    const whole = detect(h, b, sharps);
    const nb = bar.beats; let out = [{ beat: 0, name: whole ?? prev }];
    if (nb >= 4) {
      const mid = bar.t0 + (bar.t1 - bar.t0) * Math.floor(nb / 2) / nb;
      const [h1, b1] = hist(bar.t0, mid), [h2, b2] = hist(mid, bar.t1);
      const c1 = detect(h1, b1, sharps), c2 = detect(h2, b2, sharps);
      if (c1 && c2 && c1 !== c2) out = [{ beat: 0, name: c1 }, { beat: Math.floor(nb / 2), name: c2 }];
    }
    if (!whole && out.length === 1) out = [{ beat: 0, name: pitched.length ? prev : 'N.C.' }];
    prev = out.at(-1).name;
    return out;
  });
}

function notesIn(tr, t0, t1) {           // notes overlapping [t0, t1)
  const a = tr.notes; let lo = 0, hi = a.length;
  const start = t0 - tr.maxD;
  while (lo < hi) { const m = (lo + hi) >> 1; if (a[m].t < start) lo = m + 1; else hi = m; }
  const out = [];
  for (let i = lo; i < a.length && a[i].t < t1; i++) if (a[i].t + a[i].d > t0) out.push(a[i]);
  return out;
}

function buildPages(song, perPage) {
  perPage = perPage || song.perPage || 16;
  const secs = song.sections.length ? song.sections : [{ name: 'PART', bar: 0, auto: true }];
  const pages = [];
  secs.forEach((s, i) => {
    const end = i + 1 < secs.length ? secs[i + 1].bar : song.bars.length;
    const n = end - s.bar; const cnt = Math.max(1, Math.ceil(n / perPage));
    for (let k = 0; k < cnt; k++) {
      const st = s.bar + k * perPage, nn = Math.min(perPage, end - st);
      if (nn > 0) pages.push({ name: s.auto ? 'BAR ' + (st + 1) : s.name, start: st, n: nn, part: cnt > 1 ? `${k + 1}/${cnt}` : '', secStart: s.bar, secN: n });
    }
  });
  song.pages = pages; song.perPage = perPage;
  song.pageOfBar = new Int32Array(song.bars.length);
  pages.forEach((p, i) => { for (let b = p.start; b < p.start + p.n; b++) song.pageOfBar[b] = i; });
}

// ============================================================== importers
function loadGP(bytes, fileName) {
  const score = at.importer.ScoreLoader.loadScoreFromBytes(bytes);
  const midi = new at.midi.MidiFile();
  const gen = new at.midi.MidiFileGenerator(score, null, new at.midi.AlphaSynthMidiFileHandler(midi));
  gen.generate();
  const tempos = midi.events.filter(e => e instanceof at.midi.TempoChangeEvent).map(e => ({ tick: e.tick, usq: e.microSecondsPerQuarterNote }));
  tempos.sort((a, b) => a.tick - b.tick);
  const tt = makeTimeFn(tempos, midi.division);
  const song = { fileName, title: score.title || fileName, artist: score.artist || '', kind: 'gp', bars: [], sections: [], tracks: [], audioSrc: { type: 'gp', midi, gen } };
  const mbls = gen.tickLookup.masterBars;
  mbls.forEach((mbl, i) => {
    const mb = mbl.masterBar;
    song.bars.push({ t0: tt(mbl.start), t1: tt(mbl.end), beats: beatsOf(mb.timeSignatureNumerator, mb.timeSignatureDenominator), num: mb.timeSignatureNumerator, den: mb.timeSignatureDenominator, mb: mb.index });
    if (mb.section && (i === 0 || mbls[i - 1].masterBar.index !== mb.index - 1 || true)) {
      const nm = (mb.section.text || mb.section.marker || 'SECTION').toUpperCase().trim();
      if (!song.sections.length || song.sections.at(-1).bar !== i) song.sections.push({ name: nm, bar: i });
    }
  });
  if (song.sections.length && song.sections[0].bar !== 0) song.sections.unshift({ name: 'INTRO', bar: 0 });
  for (const tr of score.tracks) {
    for (const st of tr.staves) {
      const tuning = st.tuning?.length ? [...st.tuning].reverse() : null;      // low → high
      const kind = kindFor(tr.playbackInfo.program, st.isPercussion, tuning?.length);
      const T = { name: (tr.name || 'Track ' + (tr.index + 1)).trim() + (tr.staves.length > 1 ? ' ' + (st.index + 1) : ''), kind, tuning: st.isPercussion ? null : tuning, notes: [], chs: [tr.playbackInfo.primaryChannel, tr.playbackInfo.secondaryChannel] };
      const last = new Map();
      for (const mbl of mbls) {
        const bar = st.bars[mbl.masterBar.index]; if (!bar) continue;
        for (const v of bar.voices) for (const be of v.beats) {
          if (be.isRest || !be.notes.length) continue;
          const tk0 = mbl.start + be.playbackStart, tk1 = tk0 + be.playbackDuration;
          const t0 = tt(tk0), t1 = tt(tk1);
          for (const n of be.notes) {
            const m = n.realValue;
            if (!Number.isFinite(m)) continue;
            if (n.isTieDestination && last.has(n.string)) { const p = last.get(n.string); p.d = Math.max(p.d, t1 - p.t); continue; }
            const note = { t: t0, d: Math.max(.04, t1 - t0), m, v: (n.dynamics ?? 5) / 8 };
            if (tuning && !st.isPercussion) { note.s = n.string - 1; note.f = n.fret; }
            T.notes.push(note); last.set(n.string, note);
          }
        }
      }
      song.tracks.push(T);
    }
  }
  const ks = score.masterBars[0];
  if (ks && Number.isFinite(ks.keySignature) && ks.keySignature !== 0) {
    const ksv = ks.keySignature, minor = ks.keySignatureType === 1;
    const majPc = ((ksv * 7) % 12 + 12) % 12;
    song.key = { pc: minor ? (majPc + 9) % 12 : majPc, minor };
  }
  song.bpm = Math.round(score.tempo);
  finishSong(song);
  return song;
}

function loadMIDI(bytes, fileName) {
  const mid = new Midi(bytes);
  const ppq = mid.header.ppq;
  const tempos = mid.header.tempos.map(t => ({ tick: t.ticks, usq: 6e7 / t.bpm }));
  const tt = makeTimeFn(tempos.length ? tempos : [{ tick: 0, usq: 500000 }], ppq);
  const ts = mid.header.timeSignatures.length ? mid.header.timeSignatures.map(t => ({ tick: t.ticks, num: t.timeSignature[0], den: t.timeSignature[1] })) : [{ tick: 0, num: 4, den: 4 }];
  let endTick = 0; for (const tr of mid.tracks) for (const n of tr.notes) endTick = Math.max(endTick, n.ticks + n.durationTicks);
  const song = { fileName, title: (mid.header.name || fileName).trim() || fileName, artist: '', kind: 'midi', bars: [], sections: [], tracks: [], audioSrc: { type: 'midi', mid } };
  let tick = 0, ti = 0; const barTicks = [];
  while (tick < endTick - ppq * .25 || barTicks.length === 0) {
    while (ti + 1 < ts.length && ts[ti + 1].tick <= tick) ti++;
    const len = ppq * 4 * ts[ti].num / ts[ti].den;
    barTicks.push(tick);
    song.bars.push({ t0: tt(tick), t1: tt(tick + len), beats: beatsOf(ts[ti].num, ts[ti].den), num: ts[ti].num, den: ts[ti].den });
    tick += len;
    if (barTicks.length > 20000) break;
  }
  const marks = (mid.header.meta || []).filter(m => m.type === 'marker' || m.type === 'cuePoint').sort((a, b) => a.ticks - b.ticks);
  for (const mk of marks) {
    let bi = 0; while (bi + 1 < barTicks.length && barTicks[bi + 1] <= mk.ticks + ppq * .1) bi++;
    const nm = String(mk.text || '').toUpperCase().trim(); if (!nm) continue;
    if (song.sections.length && song.sections.at(-1).bar === bi) song.sections.at(-1).name = nm; else song.sections.push({ name: nm, bar: bi });
  }
  if (song.sections.length && song.sections[0].bar !== 0) song.sections.unshift({ name: 'INTRO', bar: 0 });
  mid.tracks.forEach((tr, i) => {
    if (!tr.notes.length) return;
    const isPerc = tr.channel === 9 || tr.instrument.percussion;
    const prog = tr.instrument.number;
    let kind = kindFor(prog, isPerc, (prog >= 24 && prog <= 39) ? 6 : 0);
    const tuning = kind === 'bass' ? [28, 33, 38, 43] : kind === 'guitar' ? [40, 45, 50, 55, 59, 64] : null;
    const T = { name: (tr.name || tr.instrument.name || 'Track ' + (i + 1)).trim(), kind, tuning, notes: [], chs: [tr.channel ?? 0] };
    for (const n of tr.notes) T.notes.push({ t: tt(n.ticks), d: Math.max(.04, tt(n.ticks + n.durationTicks) - tt(n.ticks)), m: n.midi, v: n.velocity });
    if (tuning) assignFrets(T);
    song.tracks.push(T);
  });
  const ksig = mid.header.keySignatures[0];
  if (ksig) { const pc = ROOT[ksig.key.replace('♭', 'b')]; if (pc != null) song.key = { pc, minor: ksig.scale === 'minor' }; }
  song.bpm = Math.round(mid.header.tempos[0]?.bpm ?? 120);
  finishSong(song);
  return song;
}

function assignFrets(T) {                         // choose string/fret for MIDI notes
  const tun = T.tuning, S = tun.length; let pos = 3;
  const notes = [...T.notes].sort((a, b) => a.t - b.t || b.m - a.m);
  let i = 0;
  while (i < notes.length) {
    let j = i; while (j < notes.length && notes[j].t - notes[i].t < .03) j++;
    const used = new Set();
    for (let k = i; k < j; k++) {
      const n = notes[k]; let best = null;
      for (let s = 0; s < S; s++) { if (used.has(s)) continue; const f = n.m - tun[s]; if (f < 0 || f > 22) continue; const c = Math.abs(f - pos) + (f === 0 ? -.5 : 0); if (!best || c < best.c) best = { s, f, c }; }
      if (best) { n.s = best.s; n.f = best.f; used.add(best.s); if (best.f > 0) pos = lerp(pos, best.f, .5); }
    }
    i = j;
  }
}

// ============================================================== audio
// Sound settings: soundfont, humanize, and the "make it not sound like MIDI" polish chain (after EasyMix Studio's MIDI Polish)
const SOUNDFONTS = { gugs: { name: 'GeneralUser GS (studio, 32 MB)', url: 'https://raw.githubusercontent.com/JackRoseJr/start/app-data/chord-charts/GeneralUser-GS.sf2' }, sonivox: { name: 'Sonivox (light, 1.3 MB)', url: 'soundfonts/sonivox.sf2' } };
const FX = [ // id, label, min, max, step, unit
  ['smooth', 'Smooth out harsh synth', 0, 100, 1, '%'], ['body', 'Add instrument body', 0, 100, 1, '%'], ['soften', 'Soften robotic note starts', 0, 100, 1, '%'],
  ['pitch', 'Living pitch (analog drift)', 0, 100, 1, '%'], ['ensemble', 'Ensemble warmth', 0, 100, 1, '%'], ['drift', 'Human volume drift', 0, 6, .1, ' dB'],
  ['glue', 'Glue & warm up', 0, 100, 1, '%'], ['tuck', 'Remove fizzy highs (0 = off)', 0, 16000, 500, ' Hz'], ['roomSize', 'Room size', 0, 100, 1, '%'], ['roomWet', 'Room amount', 0, 100, 1, '%']];
const RECIPES = {
  off: { name: 'Off (raw soundfont)', v: {} },
  real: { name: 'Make MIDI Sound Real', v: { smooth: 60, body: 50, drift: 1.5, roomSize: 30, roomWet: 26, glue: 40 } },
  concert: { name: 'Concert Hall Piano', v: { smooth: 50, body: 55, roomSize: 80, roomWet: 35 } },
  cozy: { name: 'Cozy Warm Room', v: { smooth: 75, ensemble: 25, roomSize: 22, roomWet: 26, tuck: 12000 } },
  vintage: { name: 'Vintage Synth on Tape', v: { pitch: 55, glue: 45, tuck: 9000, roomSize: 20, roomWet: 20 } },
  orchestra: { name: 'Wide Orchestral', v: { smooth: 50, ensemble: 75, roomSize: 85, roomWet: 38 } },
  glass: { name: 'Soft Glass', v: { smooth: 40, roomSize: 50, roomWet: 30 } },
  band: { name: 'Live Band Feel', v: { soften: 55, drift: 2, glue: 55, roomSize: 18, roomWet: 20 } },
};
const SND = { font: 'gugs', recipe: 'real', human: 35, fx: {} };
const INC = { melody: true, comp: true, bass: true, pad: true, drums: true };
try { Object.assign(INC, JSON.parse(localStorage.getItem('ccs-inc') || '{}')); } catch (e) { }
const shown = tr => tr.visible && INC[tr.role] !== false, played = tr => tr.play !== false && INC[tr.role] !== false;
try { Object.assign(SND, JSON.parse(localStorage.getItem('ccs-sound') || '{}')); } catch (e) { }
function applyRecipe(id) { SND.recipe = id; SND.fx = Object.fromEntries(FX.map(f => [f[0], RECIPES[id].v[f[0]] ?? 0])); }
if (!SND.fx || !Object.keys(SND.fx).length) applyRecipe(SND.recipe in RECIPES ? SND.recipe : 'real');
const saveSnd = () => { try { localStorage.setItem('ccs-sound', JSON.stringify(SND)); } catch (e) { } };
const sndKey = () => JSON.stringify([SND.font, SND.human, SND.fx]);

const SFC = {};
async function soundFont() {
  const f = SOUNDFONTS[SND.font] || SOUNDFONTS.sonivox;
  if (!SFC[SND.font]) {
    status(`Loading soundfont ${f.name}…`);
    const r = await fetch(f.url); if (!r.ok) throw new Error('Soundfont missing: ' + f.url);
    const len = +r.headers.get('content-length') || 0, rd = r.body.getReader(), parts = []; let got = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; if (len) progress(got / len); }
    const u = new Uint8Array(got); let o = 0; for (const p of parts) { u.set(p, o); o += p.length; }
    SFC[SND.font] = u; progress(0);
  }
  return SFC[SND.font];
}
// deterministic gaussian
function rng(seed) { let s = seed >>> 0; const u = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; return () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(TAU * u()); }
function humanizeMidi(src, h) {           // EasyMix humanize: timing σ 12 ms, velocity ±12 %, length ±6 % (scaled by h), drums untouched
  if (h <= 0) return src;
  const g = rng(7), ev = src.events, div = src.division;
  const tempo = ev.filter(e => e instanceof at.midi.TempoChangeEvent).map(e => [e.tick, e.microSecondsPerQuarterNote]);
  const tps = tk => { let u = 500000; for (const [t, q] of tempo) { if (t > tk) break; u = q; } return div / (u / 1e6); };
  const out = new at.midi.MidiFile(); out.division = div; out.format = src.format; out.tickShift = src.tickShift; const tr = new at.midi.MidiTrack(); out.tracks.push(tr);
  const open = new Map(), list = [];
  for (const e of ev) {
    const isOn = e instanceof at.midi.NoteOnEvent && e.noteVelocity > 0, isOff = e instanceof at.midi.NoteOffEvent || (e instanceof at.midi.NoteOnEvent && e.noteVelocity === 0);
    if ((isOn || isOff) && e.channel !== 9) {
      const key = e.channel * 128 + e.noteKey;
      if (isOn) {
        const sh = Math.round(g() * .012 * h * tps(e.tick)), vel = clamp(Math.round(e.noteVelocity * (1 + g() * .12 * h)), 1, 127);
        open.set(key, { sh, st: e.tick, k: 1 + g() * .06 * h });
        list.push(new at.midi.NoteOnEvent(e.track, Math.max(0, e.tick + sh), e.channel, e.noteKey, vel));
      } else {
        const o = open.get(key); let tk = e.tick;
        if (o) { tk = Math.max(o.st + o.sh + 1, Math.round(o.st + o.sh + (e.tick - o.st) * o.k)); open.delete(key); }
        list.push(new at.midi.NoteOffEvent(e.track, tk, e.channel, e.noteKey, 0));
      }
    } else list.push(e);
  }
  list.sort((x, y) => x.tick - y.tick);
  tr.events = list;
  return out;
}
function midiFromTone(mid) {
  const mf = new at.midi.MidiFile(); mf.division = mid.header.ppq; const tr = new at.midi.MidiTrack(); mf.tracks.push(tr);
  for (const t of mid.header.tempos) tr.addEvent(new at.midi.TempoChangeEvent(t.ticks, Math.round(6e7 / t.bpm)));
  if (!mid.header.tempos.length) tr.addEvent(new at.midi.TempoChangeEvent(0, 500000));
  const progs = new Set();
  for (const t of mid.tracks) {
    const ch = t.channel ?? 0;
    if (!progs.has(ch)) { tr.addEvent(new at.midi.ProgramChangeEvent(0, 0, ch, ch === 9 ? 0 : t.instrument.number)); progs.add(ch); }
    for (const [num, list] of Object.entries(t.controlChanges || {})) if ([7, 10, 11, 64, 91, 93].includes(+num)) for (const cc of list) tr.addEvent(new at.midi.ControlChangeEvent(0, cc.ticks, ch, +num, Math.round(cc.value * 127)));
    for (const pb of (t.pitchBends || [])) { const v = Math.round((pb.value + 1) * 8192); tr.addEvent(new at.midi.PitchBendEvent(0, pb.ticks, ch, Math.max(0, Math.min(16383, v)))); }
    for (const n of t.notes) {
      tr.addEvent(new at.midi.NoteOnEvent(0, n.ticks, ch, n.midi, Math.max(1, Math.round(n.velocity * 127))));
      tr.addEvent(new at.midi.NoteOffEvent(0, n.ticks + Math.max(1, n.durationTicks), ch, n.midi, 0));
    }
  }
  const endT = tr.events.at(-1)?.tick ?? 0; tr.addEvent(new at.midi.EndOfTrackEvent(0, endT + mf.division));
  return mf;
}
async function synthAudio(song, rate, onProg, raw) {
  const sf = await soundFont();
  status('Synthesizing the band…');
  const out = { sampleRate: rate, open() {}, play() {}, pause() {}, addSamples() {}, resetSamples() {}, activate() {}, destroy() {}, ready: { on() {}, off() {} }, samplesPlayed: { on() {}, off() {} }, sampleRequest: { on() {}, off() {} }, enumerateOutputDevices: async () => [], setOutputDevice: async () => {}, getOutputDevice: async () => null };
  const synth = new at.synth.AlphaSynth(out, 500);
  const opt = new at.synth.AudioExportOptions(); opt.soundFonts = [sf]; opt.sampleRate = rate; opt.masterVolume = 1;
  let midi, trans = new Map();
  if (song.audioSrc.type === 'gp') { midi = song.audioSrc.midi; trans = song.audioSrc.gen.transpositionPitches; } else if (song.audioSrc.type === 'gen') midi = song.audioSrc.midi; else midi = midiFromTone(song.audioSrc.mid);
  const mute = new Set(song.tracks.filter(t => !played(t)).flatMap(t => t.chs || []));
  for (const t of song.tracks) if (played(t)) for (const c of t.chs || []) mute.delete(c);
  if (mute.size) { const out2 = new at.midi.MidiFile(); out2.division = midi.division; out2.format = midi.format; out2.tickShift = midi.tickShift; const t2 = new at.midi.MidiTrack(); out2.tracks.push(t2); t2.events = midi.events.filter(e => !((e instanceof at.midi.NoteOnEvent || e instanceof at.midi.NoteOffEvent) && mute.has(e.channel))); midi = out2; }
  midi = humanizeMidi(midi, SND.human / 100);
  if (song.trans && song.kind !== 'gen') { const t2 = new Map(trans); for (let ch = 0; ch < 16; ch++) if (ch !== 9) t2.set(ch, (trans.get(ch) || 0) + song.trans); trans = t2; }
  const exp = synth.exportAudio(opt, midi, [], trans);
  const chunks = []; let n = 0, ch, k = 0;
  while ((ch = exp.render(2000))) { chunks.push(ch.samples); n += ch.samples.length; if (++k % 10 === 0) { onProg?.(ch.currentTime / ch.endTime); await tick(); } }
  const frames = n / 2, L = new Float32Array(frames + Math.round(rate * 1.5)), R = new Float32Array(L.length);
  let o = 0; for (const c of chunks) { for (let i = 0; i < c.length; i += 2) { const l = c[i], r = c[i + 1]; L[o] = Number.isFinite(l) ? l : 0; R[o] = Number.isFinite(r) ? r : 0; o++; } }
  const a = { rate, L, R };
  if (!raw) await polish(a, onProg);
  return a;
}
// ---- polish chain (Web Audio, processed in blocks so long songs fit in memory)
function wanderCurve(t0, n, rate, hz, seed) {     // smooth random -1..1 at absolute time
  const out = new Float32Array(n), step = 1 / Math.max(hz, .05);
  for (let i = 0; i < n; i++) { const t = t0 + i / rate, x = t / step, k = Math.floor(x), f = x - k, u = f * f * (3 - 2 * f); out[i] = lerp(hash(k * 1.37 + seed) * 2 - 1, hash((k + 1) * 1.37 + seed) * 2 - 1, u); }
  return out;
}
function satCurve(drive) { const n = 2048, c = new Float32Array(n), k = 1 + drive / 12; for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(k * x) / Math.tanh(k); } return c; }
function roomIR(ctx, size, rate) {
  const len = Math.round(rate * (.3 + 3 * size)), ir = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; const g = rng(11 + ch); for (let i = 0; i < len; i++) { const env = Math.exp(-6.9 * i / len); lp = lp * .55 + g() * .45; d[i] = lp * env * (i < rate * .012 ? 0 : 1); } }
  return ir;
}
async function polishBlock(L, R, rate, t0) {
  const fx = SND.fx, n = L.length, ctx = new OfflineAudioContext(2, n, rate);
  const buf = ctx.createBuffer(2, n, rate); buf.copyToChannel(L, 0); buf.copyToChannel(R, 1);
  const src = ctx.createBufferSource(); src.buffer = buf; let node = src;
  const chain = x => { node.connect(x); node = x; return x; };
  const biq = (type, f, gain = 0, Q = .7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.gain.value = gain; b.Q.value = Q; return chain(b); };
  const sat = (drive, mix = 1) => { const ws = ctx.createWaveShaper(); ws.curve = satCurve(drive); ws.oversample = '2x'; if (mix >= 1) return chain(ws); const dry = ctx.createGain(), wet = ctx.createGain(), sum = ctx.createGain(); dry.gain.value = 1 - mix; wet.gain.value = mix; node.connect(dry); node.connect(ws); ws.connect(wet); dry.connect(sum); wet.connect(sum); node = sum; return sum; };
  const modDelay = (ms, depthMs, hz, phase) => { const d = ctx.createDelay(.1); d.delayTime.value = ms / 1000; const o = ctx.createOscillator(); o.frequency.value = hz; const og = ctx.createGain(); og.gain.value = depthMs / 1000; o.connect(og); og.connect(d.delayTime); o.start(0); return d; };
  const a = k => (fx[k] || 0) / 100;
  if (a('smooth') > 0) { const v = a('smooth'); biq('lowpass', 17000 - 8500 * v, 0, .7); biq('peaking', 3600, -3 * v, 1); biq('peaking', 7500, -2 * v, 1.2); biq('lowshelf', 220, 1.5 * v); }
  if (a('body') > 0) { const v = a('body'); biq('peaking', 190, 2.5 * v, 1.3); biq('peaking', 520, -1.5 * v, 1.5); biq('peaking', 900, 1.8 * v, 2); biq('peaking', 2300, 1.2 * v, 1.5); sat(10 + 25 * v, .6); }
  if (a('soften') > 0) { const v = a('soften'); const c = ctx.createDynamicsCompressor(); c.threshold.value = -20 - 10 * v; c.ratio.value = 2 + 4 * v; c.attack.value = .001; c.release.value = .06; c.knee.value = 6; chain(c); const mk = ctx.createGain(); mk.gain.value = 1 + .8 * v; chain(mk); biq('lowpass', 18000 - 5000 * v); }
  if (a('pitch') > 0) { const v = a('pitch'); chain(modDelay(10, .35 * v + .02, .27, 0)); chain(modDelay(4, .12 * v + .01, 5.3, .3)); }
  if (a('ensemble') > 0) {
    const v = a('ensemble'), dry = ctx.createGain(), sum = ctx.createGain(); dry.gain.value = 1 - .45 * v; node.connect(dry); dry.connect(sum);
    for (let i = 0; i < 3; i++) { const d = modDelay(14 + 7 * i, .6 + 1.6 * v, .23 + .17 * i, i * .33); const p = ctx.createStereoPanner(); p.pan.value = [-.6, .6, 0][i]; const g = ctx.createGain(); g.gain.value = .9 * v / 3 * 1.4; node.connect(d); d.connect(p); p.connect(g); g.connect(sum); }
    node = sum;
  }
  if ((fx.drift || 0) > 0) { const g = ctx.createGain(); const cv2 = wanderCurve(t0, Math.ceil(n / 480), rate / 480, .6, 17).map(x => Math.pow(10, x * fx.drift / 20)); g.gain.setValueCurveAtTime(cv2, 0, n / rate); chain(g); }
  if (a('glue') > 0) { const v = a('glue'); const c = ctx.createDynamicsCompressor(); c.threshold.value = -14 - 10 * v; c.ratio.value = 1.8 + 2 * v; c.attack.value = .02; c.release.value = .25; c.knee.value = 10; chain(c); const mk = ctx.createGain(); mk.gain.value = 1 + .5 * v; chain(mk); sat(10 + 25 * v, .5); biq('lowshelf', 180, 1.5 * v); biq('highshelf', 9000, -1.5 * v); }
  if ((fx.tuck || 0) > 0) { biq('lowpass', fx.tuck, 0, .6); biq('lowpass', fx.tuck, 0, .6); }
  if (a('roomWet') > 0) {
    const conv = ctx.createConvolver(); conv.buffer = roomIR(ctx, a('roomSize'), rate);
    const damp = ctx.createBiquadFilter(); damp.type = 'lowpass'; damp.frequency.value = 9000 - 4000 * a('roomSize');
    const dry = ctx.createGain(), wet = ctx.createGain(), sum = ctx.createGain(); dry.gain.value = 1 - .35 * a('roomWet'); wet.gain.value = 1.2 * a('roomWet');
    node.connect(dry); node.connect(conv); conv.connect(damp); damp.connect(wet); dry.connect(sum); wet.connect(sum); node = sum;
  }
  node.connect(ctx.destination); src.start();
  const r = await ctx.startRendering();
  return [r.getChannelData(0), r.getChannelData(1)];
}
async function polish(a, onProg) {
  const on = Object.values(SND.fx).some(v => v > 0); if (!on) return normalize(a);
  const rate = a.rate, N = a.L.length, B = rate * 30, pre = rate * 4;
  status('Polishing the sound (MIDI polish)…');
  const keepL = new Float32Array(pre), keepR = new Float32Array(pre);
  for (let s = 0; s < N; s += B) {
    const e = Math.min(N, s + B), ps = Math.max(0, s - pre), np = s - ps;
    const inL = new Float32Array(e - ps), inR = new Float32Array(e - ps);
    if (np) { inL.set(keepL.subarray(pre - np), 0); inR.set(keepR.subarray(pre - np), 0); }
    inL.set(a.L.subarray(s, e), np); inR.set(a.R.subarray(s, e), np);
    keepL.set(a.L.subarray(Math.max(s, e - pre), e).length === pre ? a.L.subarray(e - pre, e) : padTo(a.L.subarray(s, e), pre)); keepR.set(a.R.subarray(Math.max(s, e - pre), e).length === pre ? a.R.subarray(e - pre, e) : padTo(a.R.subarray(s, e), pre));
    const [oL, oR] = await polishBlock(inL, inR, rate, ps / rate);
    const xf = Math.min(np, Math.round(rate * .05));
    for (let i = 0; i < e - s; i++) { let l = oL[np + i], r = oR[np + i]; if (i < xf && s > 0) { const w = i / xf; l = a.L[s + i] * (1 - w) + l * w; r = a.R[s + i] * (1 - w) + r * w; } a.L[s + i] = l; a.R[s + i] = r; }
    onProg?.(e / N); await tick();
  }
  return normalize(a);
}
function padTo(x, n) { const o = new Float32Array(n); o.set(x.subarray(Math.max(0, x.length - n)), n - Math.min(n, x.length)); return o; }
function normalize(a) {               // peak to -1 dBFS, soft-knee limit if a few peaks stick out
  let pk = 1e-9; const L = a.L, R = a.R;
  for (let i = 0; i < L.length; i++) { const v = Math.max(Math.abs(L[i]), Math.abs(R[i])); if (v > pk) pk = v; }
  const g = .89 / pk; for (let i = 0; i < L.length; i++) { L[i] *= g; R[i] *= g; }
  return a;
}
async function decodeFile(file, rate) {
  const ac = new OfflineAudioContext(2, rate, rate);
  const buf = await ac.decodeAudioData(await file.arrayBuffer());
  const L = buf.getChannelData(0), R = buf.numberOfChannels > 1 ? buf.getChannelData(1) : buf.getChannelData(0);
  return { rate: buf.sampleRate, L: new Float32Array(L), R: new Float32Array(R) };
}
async function songAudio(song, rate = 48000) {
  const want = $('useAudio').checked && song.audioFile ? 'file:' + song.audioFile.name + song.audioFile.size : 'synth:' + sndKey() + song.tracks.map(t => played(t) ? 1 : 0).join('') + ':' + (song.trans || 0);
  if (song._audio && song._audioKind === want && song._audio.rate === rate) return song._audio;
  song._audio = null;
  status(want.startsWith('file') ? `Decoding ${song.audioFile.name}…` : 'Preparing the band…');
  song._audio = want.startsWith('file') ? await decodeFile(song.audioFile, rate) : await synthAudio(song, rate, f => { progress(f); });
  song._audioKind = want; progress(0); status(`Sound ready: ${song.title}`);
  return song._audio;
}

// ============================================================== styles (Lemo-Opuscar looks)
const FAMFONT = { film: ['Limelight', 'Oswald'], chalk: ["'Cabin Sketch'", "'Architects Daughter'"], marker: ["'Permanent Marker'", 'Kalam'], blueprint: ["'Saira Stencil One'", "'Share Tech Mono'"],
  screen: ['VT323', "'Share Tech Mono'"], neon: ['Monoton', "'Barlow Condensed'"], pixel: ["'Press Start 2P'", 'VT323'], print: ['Anton', 'Oswald'], woodcut: ["'IM Fell English SC'", "'IM Fell English'"],
  paint: ["'Amatic SC'", "'Patrick Hand'"], deco: ["'Poiret One'", "'Josefin Sans'"], paper: ['Bungee', 'Fredoka'], flat: ["'Archivo Black'", 'Inter'] };
let FD = 'Limelight', FL = 'Oswald';
const hexRGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mixHex = (a, b, t) => { const A = hexRGB(a), B = hexRGB(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const relLum = h => { const [r, g, b] = hexRGB(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const contrastOf = (a, b) => { const x = relLum(a), y = relLum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const STYLES = {};
for (const o of OPUSCAR_STYLES) {
  const film = o.fam === 'film';
  STYLES[o.slug] = { name: `${o.num}. ${o.name}`, cat: o.cat, fam: o.fam, paper: o.paper, ink: o.ink, accent: o.accent, mid: mixHex(o.paper, o.ink, .5),
    hi: film ? o.ink : (contrastOf(o.accent, o.paper) >= 3 && contrastOf(o.accent, o.paper) >= 3 ? o.accent : o.ink), film, gate: film, ident: true, fonts: FAMFONT[o.fam] || FAMFONT.flat };
}
STYLES.newsreel.name = '2. 1920s Newsreel (default)';
{ const pol = { polished: { name: 'Polished · Light', paper: '#f7f8fb', ink: '#14171f', accent: '#2563eb' }, polishedDark: { name: 'Polished · Dark', paper: '#11141b', ink: '#eef1f7', accent: '#38bdf8' } };
  const out = {};
  for (const [k, v] of Object.entries(pol)) out[k] = { ...v, cat: 'Polished (clean, modern)', fam: 'polished', mid: mixHex(v.paper, v.ink, .45), hi: v.accent, film: false, gate: false, ident: true, clean: true, fonts: ['Inter', 'Inter'] };
  const rest = { ...STYLES }; for (const k in STYLES) delete STYLES[k]; Object.assign(STYLES, out, rest); }


// ============================================================== layout
const PANELS = [['masthead', 'Masthead'], ['grid', 'Chord grid'], ['now', 'Now playing + diagram'], ['next', 'Next up + scale'], ['ahead', 'Shapes coming up'], ['place', 'Place card'], ['instr', 'Instruments'], ['lesson', 'Lesson neck + notes']];
const PRESETS = {
  chart: { masthead: { x: 50, y: 110, w: 1660, h: 180, on: true }, grid: { x: 50, y: 290, w: 1660, h: 450, on: true }, now: { x: 50, y: 770, w: 590, h: 280, on: true }, next: { x: 656, y: 770, w: 760, h: 280, on: true }, ahead: { x: 1432, y: 770, w: 278, h: 280, on: true }, place: { x: 48, y: 56, w: 420, h: 58, on: true }, instr: { x: 50, y: 620, w: 1660, h: 440, on: false } },
  band: { masthead: { x: 50, y: 74, w: 1660, h: 126, on: true }, grid: { x: 50, y: 204, w: 1660, h: 214, on: true }, now: { x: 50, y: 434, w: 506, h: 240, on: true }, next: { x: 572, y: 434, w: 652, h: 240, on: true }, ahead: { x: 1240, y: 434, w: 470, h: 240, on: true }, place: { x: 48, y: 12, w: 420, h: 58, on: true }, instr: { x: 50, y: 690, w: 1660, h: 376, on: true } },
  lesson: { masthead: { x: 50, y: 74, w: 1660, h: 120, on: true }, now: { x: 50, y: 206, w: 506, h: 240, on: true }, next: { x: 572, y: 206, w: 652, h: 240, on: true }, grid: { x: 1240, y: 210, w: 470, h: 232, on: true }, place: { x: 48, y: 12, w: 420, h: 58, on: true }, lesson: { x: 50, y: 462, w: 1174, h: 357, on: true }, ahead: { x: 1240, y: 462, w: 470, h: 357, on: true }, instr: { x: 50, y: 834, w: 1660, h: 232, on: true } },
  instr: { masthead: { x: 50, y: 74, w: 1660, h: 126, on: true }, grid: { x: 50, y: 204, w: 1660, h: 120, on: false }, now: { x: 50, y: 210, w: 380, h: 180, on: true }, next: { x: 446, y: 210, w: 488, h: 180, on: true }, ahead: { x: 950, y: 210, w: 760, h: 180, on: true }, place: { x: 48, y: 12, w: 420, h: 58, on: true }, instr: { x: 50, y: 406, w: 1660, h: 660, on: true } },
};
let LAYOUTS = {}; try { LAYOUTS = JSON.parse(localStorage.getItem('ccs-layouts2') || '{}'); } catch (e) { LAYOUTS = {}; }
const saveLayouts = () => { try { localStorage.setItem('ccs-layouts2', JSON.stringify(LAYOUTS)); } catch (e) { } };
for (const k of Object.keys(PRESETS)) if (!PRESETS[k].lesson) PRESETS[k].lesson = { x: 50, y: 646, w: 1660, h: 420, on: false };
function presetFor(song) { const p = $('preset').value; if (p !== 'auto') return p; if (song?.lesson) return 'lesson'; if (song?.kind === 'gen') return 'band'; if (!song || song.kind !== 'gp') return 'chart'; const lanes = song.tracks.filter(shown).length; return lanes > 5 ? 'instr' : lanes ? 'band' : 'chart'; }
function layoutFor(song) { const p = presetFor(song); const L = LAYOUTS[p] || (LAYOUTS[p] = JSON.parse(JSON.stringify(PRESETS[p]))); for (const k of Object.keys(PRESETS[p])) if (!L[k]) L[k] = JSON.parse(JSON.stringify(PRESETS[p][k])); return L; }

// ============================================================== renderer
const W = 1920, H = 1080, GW = 1760, GX = 80;
const cv = $('cv'), ctx = cv.getContext('2d');
const P = document.createElement('canvas'); P.width = GW; P.height = H; const p = P.getContext('2d');
const setLS = (c, px) => { if ('letterSpacing' in c) c.letterSpacing = px + 'px'; };

function timeline(song, ident) {
  const lead = ident ? 3.6 : 0;
  return { lead, T_END: lead + song.end, DUR: lead + Math.max(song.end, song._audio ? song._audio.L.length / song._audio.rate + (song.audioOffset || 0) : 0) + 1.2 };
}
function barAt(song, ts) {
  const b = song.bars; let lo = 0, hi = b.length - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (b[m].t0 <= ts) lo = m; else hi = m - 1; }
  return lo;
}
function chordAtBar(song, bi, beat) { const c = song.chords[bi]; let cur = c[0]; for (const x of c) if (x.beat <= beat) cur = x; return cur; }
function stateAt(song, t, TL) {
  if (t < TL.lead) return { ph: 'ident' };
  const ts = t - TL.lead;
  if (ts < song.bars.at(-1).t1 && song.bars.length) {
    const bi = barAt(song, ts), bar = song.bars[bi], bl = bar.t1 - bar.t0, bt = bl / bar.beats;
    const tb = Math.max(0, ts - bar.t0), beat = Math.min(bar.beats - 1, Math.floor(tb / bt + 1e-9));
    const cur = chordAtBar(song, bi, beat);
    // next change
    let nb = bi, nbeat = beat, next = null, toNext = 0;
    const list = song.chords;
    for (let k = bi; k < Math.min(list.length, bi + 64) && !next; k++) for (const x of list[k]) {
      if (k === bi && x.beat <= beat) continue;
      if (x.name !== cur.name) { next = x.name; nb = k; nbeat = x.beat; break; }
    }
    if (next) toNext = (song.bars[nb].t0 + nbeat * (song.bars[nb].t1 - song.bars[nb].t0) / song.bars[nb].beats) - ts;
    const pi = song.pageOfBar[bi], pg = song.pages[pi];
    return { ph: 'play', ts, bi, bar, tb, bl, bt, beat, chord: cur.name, next, toNext, page: pg, pi, inPage: bi - pg.start, sincePage: ts - song.bars[pg.start].t0 };
  }
  return { ph: 'end', tb: ts - song.bars.at(-1).t1, ts };
}

let CLEAN = false;
function wobble(c, x0, x1, y, seed, amp = 3.5) { if (CLEAN) { c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); return; } c.beginPath(); for (let x = x0; x <= x1; x += 6) { const yy = y + (vnoise(x * .045 + seed) - .5) * amp * 2; x === x0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); }
function drawChord(c, name, cx, cy, size, color, maxW = 1e9) {
  const label = niceName(name);
  c.fillStyle = color; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
  const m = /^([A-G][♭♯]?)(.*)$/.exec(label) || [label, label, ''];
  const root = m[1], rest = m[2];
  const meas = sz => { c.font = `${sz}px ${FD}`; const a = c.measureText(root).width; c.font = `${sz * .62}px ${FD}`; return [a, c.measureText(rest).width]; };
  let [wr, wn] = meas(size);
  if (wr + wn + 2 > maxW) { size *= maxW / (wr + wn + 2); [wr, wn] = meas(size); }
  const x0 = cx - (wr + wn) / 2;
  const letter = root[0], acc = root.slice(1);
  c.font = `${size}px ${FD}`; c.fillText(letter, x0, cy);
  if (acc) { const lw = c.measureText(letter).width; c.font = CLEAN ? `${size}px ${FD}` : `${size * .8}px 'Segoe UI Symbol', 'Noto Sans Symbols 2', 'DejaVu Sans', serif`; c.fillText(acc, x0 + lw, cy); }
  c.font = `${size * .62}px ${FD}`; c.fillText(rest, x0 + wr + 2, cy - size * .1);
}
function drawDiagram(c, sh, x, y, ink, k = 1) {
  if (!sh) { c.fillStyle = ink; c.font = `600 22px ${FL}`; c.textAlign = 'left'; c.fillText('no diagram', x, y + 60); return; }
  const SP = 42 * k, FH = 44 * k, NF = 4;
  const fr = sh.f.filter(v => v > 0), mx = fr.length ? Math.max(...fr) : 0, mn = fr.length ? Math.min(...fr) : 1;
  const base = mx > 4 ? mn : 1;
  c.save(); c.strokeStyle = ink; c.fillStyle = ink; c.lineCap = 'round';
  if (base === 1) { c.lineWidth = 9 * k; c.beginPath(); c.moveTo(x - 2, y); c.lineTo(x + 5 * SP + 2, y); c.stroke(); }
  else { c.lineWidth = 3 * k; c.beginPath(); c.moveTo(x - 2, y); c.lineTo(x + 5 * SP + 2, y); c.stroke(); c.font = `600 ${22 * k}px ${FL}`; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillText(base + 'fr', x - 14 * k, y + FH / 2); }
  c.lineWidth = 2.5 * k;
  for (let s = 0; s < 6; s++) { c.beginPath(); c.moveTo(x + s * SP, y); c.lineTo(x + s * SP, y + NF * FH); c.stroke(); }
  for (let f = 1; f <= NF; f++) { c.beginPath(); c.moveTo(x, y + f * FH); c.lineTo(x + 5 * SP, y + f * FH); c.stroke(); }
  const rel = v => v - base + 1;
  if (sh.barre) { const [bf, s0, s1] = sh.barre; c.lineWidth = 22 * k; c.beginPath(); c.moveTo(x + s0 * SP, y + (rel(bf) - .5) * FH); c.lineTo(x + s1 * SP, y + (rel(bf) - .5) * FH); c.stroke(); }
  sh.f.forEach((v, s) => {
    const sx = x + s * SP;
    if (v === -1) { c.lineWidth = 4 * k; c.beginPath(); c.moveTo(sx - 9 * k, y - 38 * k); c.lineTo(sx + 9 * k, y - 20 * k); c.moveTo(sx + 9 * k, y - 38 * k); c.lineTo(sx - 9 * k, y - 20 * k); c.stroke(); }
    else if (v === 0) { c.lineWidth = 3.5 * k; c.beginPath(); c.arc(sx, y - 29 * k, 10 * k, 0, TAU); c.stroke(); }
    else if (!(sh.barre && v === sh.barre[0] && s >= sh.barre[1] && s <= sh.barre[2])) { c.beginPath(); c.arc(sx, y + (rel(v) - .5) * FH, 15 * k, 0, TAU); c.fill(); }
  });
  c.restore();
}
function shapeOf(song, name) { const list = shapesFor(name); if (!list.length) return null; const i = (song.voice?.[name] ?? 0) % list.length; return list[i]; }

function inRect(c, r, bw, bh, fn) {          // draw a fixed-size panel scaled into its rect
  const k = Math.min(r.w / bw, r.h / bh);
  c.save(); c.translate(r.x + (r.w - bw * k) / 2, r.y + (r.h - bh * k) / 2); c.scale(k, k); fn(); c.restore();
}

function drawMasthead(c, r, song, S, st) {
  inRect(c, r, 1380, 180, () => {
    c.fillStyle = st.ink; c.fillRect(0, 16, 1380, 5); c.fillRect(0, 24, 1380, 2);
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    const T = (song.titleOv || song.title || '').toUpperCase();
    c.font = `84px ${FD}`; setLS(c, 4); const w = c.measureText(T).width; const sz = Math.min(84, 84 * 1300 / Math.max(1, w));
    c.font = `${sz}px ${FD}`; c.fillText(T, 690, 116); setLS(c, 0);
    c.fillRect(0, 138, 1380, 2);
    c.font = `600 23px ${FL}`; setLS(c, 5);
    const deck = song.subOv ? [song.subOv.toUpperCase()] : [song.artist ? song.artist.toUpperCase() : null, song.keyInfo.label, `${song.bpm} BPM`, `${song.bars.length} BARS`].filter(Boolean).join('  ·  ');
    c.fillText(deck, 690, 170, 1340); setLS(c, 0);
  });
}

function drawGrid(c, r, song, S, st) {
  const pg = S.ph === 'play' ? S.page : S.ph === 'end' ? song.pages.at(-1) : song.pages[0];
  const rowsFit = Math.max(1, Math.floor((r.h + 12) / 100));
  const maxCells = rowsFit * 4;
  let start = pg.start, n = pg.n;
  if (n > maxCells) { const off = S.ph === 'play' ? Math.floor(S.inPage / maxCells) * maxCells : 0; start = pg.start + off; n = Math.min(maxCells, pg.start + pg.n - start); }
  const rows = Math.ceil(n / 4), ch = Math.floor((r.h - 12 * (rows - 1)) / rows), cw = (r.w - 3 * 20) / 4;
  const cur = S.ph === 'play' ? S.bi : -1;
  for (let k = 0; k < n; k++) {
    const bi = start + k, x = r.x + (k % 4) * (cw + 20), y = r.y + Math.floor(k / 4) * (ch + 12);
    const isCur = bi === cur, passed = S.ph === 'end' || (S.ph === 'play' && bi < cur), nextUp = S.ph === 'play' && bi === cur + 1;
    const small = ch < 120;
    c.save();
    const scl = isCur ? 1 + .04 * Math.exp(-S.tb * 11) : 1;
    c.translate(x + cw / 2, y + ch / 2); c.scale(scl, scl); c.translate(-cw / 2, -ch / 2);
    if (isCur) { c.fillStyle = st.hi; c.fillRect(0, 0, cw, ch); }
    else { c.strokeStyle = passed ? st.mid : st.ink; c.lineWidth = small ? 3 : 4; c.strokeRect(2, 2, cw - 4, ch - 4); }
    if (nextUp) { c.strokeStyle = st.ink; c.lineWidth = 2.5; c.strokeRect(9, 9, cw - 18, ch - 18); }
    const col = isCur ? st.paper : passed ? st.mid : st.ink;
    c.fillStyle = col; c.font = `600 ${small ? 17 : 22}px ${FL}`; c.textAlign = 'left'; setLS(c, 3); c.fillText('BAR ' + (bi + 1), 14, small ? 24 : 36); setLS(c, 0);
    const chs = song.chords[bi], size = Math.min(84, ch * .6) * (chs.length > 1 ? .78 : 1);
    chs.slice(0, 2).forEach((x2, j) => {
      const cx = cw * (j + .5) / Math.min(2, chs.length);
      const act = isCur && chordAtBar(song, bi, S.beat) === x2;
      const cc = isCur && chs.length > 1 && !act ? 'rgba(230,230,230,.5)' : col;
      drawChord(c, x2.name, cx, ch * .5 + size * .42 + (small ? 6 : 8), size, cc, cw / Math.min(2, chs.length) - 22);
    });
    if (isCur) {
      const NB = song.bars[bi].beats, dots = Math.min(NB, 9);
      for (let q = 0; q < (BOARD.beatDots ? dots : 0); q++) {
        const bx = cw - 20 - (dots - 1 - q) * 22, by = small ? 20 : 28, on = q <= S.beat;
        c.beginPath(); c.arc(bx, by, 7, 0, TAU);
        if (on) { c.fillStyle = st.paper; c.fill(); if (q === S.beat) { c.lineWidth = 3; c.strokeStyle = st.paper; c.beginPath(); c.arc(bx, by, 11 + 5 * Math.exp(-(S.tb - q * S.bt) * 6), 0, TAU); c.stroke(); } }
        else { c.lineWidth = 2.5; c.strokeStyle = st.paper; c.stroke(); }
      }
      c.strokeStyle = 'rgba(255,255,255,.92)'; c.lineWidth = 5; c.lineCap = 'round';
      if (BOARD.underline) wobble(c, 14, 14 + (cw - 28) * clamp(S.tb / S.bl), ch - 11, 11 + bi * 3.1);
    }
    c.restore();
  }
}

function drawNow(c, r, song, S, st) {
  const chord = S.ph === 'play' ? S.chord : S.ph === 'end' ? song.chords.at(-1).at(-1).name : song.chords[0][0].name;
  inRect(c, r, 590, 280, () => {
    c.strokeStyle = st.ink; c.lineWidth = 4; c.strokeRect(0, 0, 590, 280); c.lineWidth = 1.5; c.strokeRect(7, 7, 576, 266);
    c.fillStyle = st.ink; c.textAlign = 'left'; c.font = `600 22px ${FL}`; setLS(c, 4);
    c.fillText(S.ph === 'end' ? 'FINAL CHORD' : S.ph === 'play' ? 'NOW PLAYING' : 'FIRST CHORD', 26, 42); setLS(c, 0);
    drawChord(c, chord, 140, 170, 110, st.ink, 250);
    if (BOARD.tones) { c.font = `600 24px ${FL}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; setLS(c, 2); c.fillText(tonesText(chord), 140, 236, 260); setLS(c, 0); }
    if (chord !== 'N.C.') drawDiagram(c, shapeOf(song, chord), 300, 88, st.ink);
  });
}

function drawNext(c, r, song, S, st) {
  inRect(c, r, 760, 280, () => {
    c.strokeStyle = st.ink; c.lineWidth = 4; c.strokeRect(0, 0, 760, 280); c.lineWidth = 1.5; c.strokeRect(7, 7, 746, 266);
    c.fillStyle = st.ink; c.textAlign = 'left'; c.font = `600 22px ${FL}`; setLS(c, 4);
    if (S.ph === 'play') {
      c.fillText('NEXT UP', 26, 42); setLS(c, 0);
      if (S.next) {
        drawChord(c, S.next, 130, 145, 84, st.ink, 200);
        c.font = `400 22px ${FL}`; c.textAlign = 'left'; setLS(c, 3);
        const beats = Math.max(1, Math.round(S.toNext / S.bt));
        c.fillText(beats <= S.bar.beats ? `CHANGE IN ${beats} ${beats === 1 ? 'BEAT' : 'BEATS'}` : `CHANGE IN ${Math.round(S.toNext / S.bl)} BARS`, 26, 195); setLS(c, 0);
      } else { c.font = `400 22px ${FL}`; setLS(c, 3); c.fillText('LAST CHORD: LET IT RING', 26, 130); setLS(c, 0); }
      if (BOARD.scaleText) { c.font = `600 22px ${FL}`; c.textAlign = 'left'; setLS(c, 4); c.fillText(song.keyInfo.label, 290, 42, 450); setLS(c, 0);
      c.font = `600 36px ${FL}`; setLS(c, 3); c.fillText(song.keyInfo.scale, 290, 96, 450); setLS(c, 0); }
      const secs = song.sections, si = secs.findLastIndex(s => s.bar <= S.bi), ns = secs[si + 1];
      c.font = `600 22px ${FL}`; setLS(c, 2);
      if (BOARD.sectionHint) c.fillText(ns ? `NEXT SECTION: ${ns.name} IN ${ns.bar - S.bi} ${ns.bar - S.bi === 1 ? 'BAR' : 'BARS'}` : secs.length ? 'FINAL SECTION' : `${S.bar.num}/${S.bar.den} TIME`, 290, 136, 450); setLS(c, 0);
    } else if (S.ph === 'end') { c.fillText("THAT'S THE LAST CHORD", 26, 42); setLS(c, 0); c.font = `86px ${FD}`; c.textAlign = 'center'; c.fillStyle = st.ink; c.fillText('LET IT RING', 380, 170); }
    else { c.fillText('GET READY', 26, 42); setLS(c, 0); }
    if (!BOARD.meter) return;
    const mx = 26, my = 248, mw = 710, N = song.bars.length;
    const done = S.ph === 'play' ? S.bi + clamp(S.tb / S.bl) : S.ph === 'end' ? N : 0;
    c.fillStyle = st.ink; c.font = `600 18px ${FL}`; c.textAlign = 'left'; setLS(c, 3);
    c.fillText(S.ph === 'play' ? `BAR ${S.bi + 1} OF ${N}` : `${N} BARS`, mx, my - 12); setLS(c, 0);
    c.lineWidth = 2; c.strokeStyle = st.ink; c.strokeRect(mx, my, mw, 16); c.fillRect(mx, my, mw * done / N, 16);
    for (const s2 of song.sections.slice(1)) { const xx = mx + s2.bar * mw / N; c.fillStyle = st.paper; c.fillRect(xx - 1, my - 4, 2, 24); c.fillStyle = st.ink; c.fillRect(xx - 1, my - 4, 2, 4); }
  });
}

// the next few shapes, so your hand knows where it is going
function drawAhead(c, r, song, S, st) {
  const k = r.h / 280, W0 = r.w / k, n = Math.max(1, Math.min(5, Math.round((W0 - 30) / 250))), list = []; let last = S.ph === 'play' ? S.chord : null;
  for (let b = S.ph === 'play' ? S.bi : 0; b < song.chords.length && list.length < n; b++) for (const x of song.chords[b]) { if (S.ph === 'play' && b === S.bi && x.beat <= S.beat) continue; if (x.name !== last && x.name !== 'N.C.' && list.length < n) list.push(x.name); last = x.name; }
  c.save(); c.translate(r.x, r.y); c.scale(k, k); c.strokeStyle = st.ink; c.lineWidth = 4; c.strokeRect(0, 0, W0, 280); c.lineWidth = 1.5; c.strokeRect(7, 7, W0 - 14, 266);
  c.fillStyle = st.ink; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; if (S.ph === 'end') { c.font = `600 22px ${FL}`; c.fillText('DONE', 26, 42); c.restore(); return; }
  const cw = (W0 - 20) / n; list.forEach((nm, i) => { const x = 10 + cw * i; c.globalAlpha = i ? .8 : 1; drawChord(c, nm, x + cw / 2, 66, 46, st.ink, cw - 24); drawDiagram(c, shapeOf(song, nm), x + cw / 2 - 5 * 42 * .72 / 2, 120, st.ink, .72); }); c.restore();
}

function wrapText(c, text, x, y, maxW, lh) { const words = text.split(' '); let line = '', yy = y; for (const w of words) { const t2 = line ? line + ' ' + w : w; if (c.measureText(t2).width > maxW && line) { c.fillText(line, x, yy); line = w; yy += lh; } else line = t2; } if (line) c.fillText(line, x, yy); return yy + lh; }
function drawLesson(c, r, song, S, st, t) {
  const L = song.lesson, mono = st.film || st.fam === 'pixel';
  inRect(c, r, 1380, 420, () => {
    c.fillStyle = st.paper; c.fillRect(0, 0, 1380, 420);
    c.strokeStyle = st.ink; c.lineWidth = 4; c.strokeRect(0, 0, 1380, 420); c.lineWidth = 1.5; c.strokeRect(7, 7, 1366, 406);
    c.fillStyle = st.ink; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = `600 22px ${FL}`; setLS(c, 4);
    const kindLbl = { interval: 'INTERVAL LESSON', chord: 'CHORD LESSON' }[L.kind] || 'SCALE LESSON';
    c.fillText(`${kindLbl} · ${L.root} ${L.scaleName.toUpperCase()}`.replace(`${L.root} ${L.root}`, L.root), 26, 42, 860); setLS(c, 0);
    const x0 = 64, y0 = 74, w = 820, h = 250, F = 15, TUNS = [40, 45, 50, 55, 59, 64];
    const span = 1 - Math.pow(2, -(F + .6) / 12), fx = f => x0 + w * (1 - Math.pow(2, -f / 12)) / span, sy = s => y0 + h - h * (s + .5) / 6;
    const wood = mono ? ['#5a5753', '#3f3d3a'] : ['#6a4329', '#3f2615'];
    const g = c.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, wood[1]); g.addColorStop(.5, wood[0]); g.addColorStop(1, wood[1]); c.fillStyle = g; c.fillRect(x0, y0, w, h);
    const P = L.position || { lo: 0, hi: 0, notes: [] };
    if (P.notes.length) { c.fillStyle = 'rgba(255,214,90,.16)'; const xa = P.lo <= 0 ? x0 - 30 : fx(P.lo - 1), xb = fx(Math.max(P.hi, 0)); c.fillRect(xa, y0, xb - xa, h); }
    c.fillStyle = '#efe9dc';
    for (const f of [3, 5, 7, 9, 12, 15]) { const xx = (fx(f) + fx(f - 1)) / 2; if (f === 12) { c.beginPath(); c.arc(xx, y0 + h * .3, 6, 0, TAU); c.arc(xx, y0 + h * .7, 6, 0, TAU); c.fill(); } else { c.beginPath(); c.arc(xx, y0 + h / 2, 6, 0, TAU); c.fill(); } }
    for (let f = 1; f <= F; f++) { const xx = fx(f); c.fillStyle = '#9a9a9a'; c.fillRect(xx - 1.5, y0, 3, h); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(xx - .5, y0, 1, h); }
    c.fillStyle = '#ece3cf'; c.fillRect(x0 - 8, y0 - 1, 8, h + 2);
    for (let s2 = 0; s2 < 6; s2++) { const yy = sy(s2), lw = .8 + (1 - s2 / 5) * 1.8; c.strokeStyle = TUNS[s2] < 56 ? (mono ? '#cfcac0' : '#d8c08f') : '#eee'; c.lineWidth = lw; c.beginPath(); c.moveTo(x0 - 8, yy); c.lineTo(x0 + w, yy); c.stroke(); }
    c.fillStyle = st.ink; c.font = `600 15px ${FL}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let s2 = 0; s2 < 6; s2++) c.fillText(NOTE_N[TUNS[s2] % 12], x0 - 26, sy(s2));
    c.textBaseline = 'top'; c.font = `600 13px ${FL}`; for (const f of [3, 5, 7, 9, 12, 15]) c.fillText(String(f), (fx(f) + fx(f - 1)) / 2, y0 + h + 6);
    // chord tones of the chord now sounding
    const pc0 = S.ph === 'play' ? parseChord(S.chord) : null, ctSet = new Set(pc0 ? QUAL[pc0.q][0].map(i => (pc0.pc + i) % 12) : []);
    const set = new Set(L.iv.map(i => (L.rootPc + i) % 12)), inPos = new Map(P.notes.map(n => [n.s + ':' + n.f, n]));
    const demo = song.tracks.find(x => x.isDemo), sounding = new Set();
    if (demo) for (const n of notesIn(demo, (t - (S.lead ?? 0)) - .02, (t - (S.lead ?? 0)) + .001)) sounding.add(n.s + ':' + n.f);
    const rootCol = mono ? '#ffffff' : (st.accent || '#c0392b');
    for (let s2 = 0; s2 < 6; s2++) for (let f = 0; f <= F; f++) {
      const m = TUNS[s2] + f, pc = m % 12; if (!set.has(pc)) continue;
      const deg = ((pc - L.rootPc) % 12 + 12) % 12, xx = f === 0 ? x0 - 14 : (fx(f) + fx(f - 1)) / 2, yy = sy(s2), key = s2 + ':' + f, here = inPos.has(key), isRoot = deg === 0;
      if (here) {
        const on = sounding.has(key);
        if (on) { c.fillStyle = 'rgba(255,214,90,.55)'; c.beginPath(); c.arc(xx, yy, 21, 0, TAU); c.fill(); }
        c.fillStyle = isRoot ? rootCol : '#f3efe6'; c.beginPath(); c.arc(xx, yy, 14, 0, TAU); c.fill();
        c.fillStyle = isRoot && !mono ? '#fff' : '#1d1d1d'; c.font = `600 13px ${FL}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(L.degName[deg] ?? '', xx, yy + 1);
      } else { c.strokeStyle = isRoot ? rootCol : 'rgba(243,239,230,.55)'; c.lineWidth = 2; c.beginPath(); c.arc(xx, yy, 7, 0, TAU); c.stroke(); }
      if (ctSet.has(pc)) { c.strokeStyle = '#ffd35a'; c.lineWidth = 3; c.beginPath(); c.arc(xx, yy, here ? 18 : 10, 0, TAU); c.stroke(); }
    }
    // text
    const tx = 924, tw = 430;
    c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = st.ink;
    const row = (lbl, val, y) => { c.font = `600 17px ${FL}`; setLS(c, 3); c.fillText(lbl, tx, y); setLS(c, 0); c.font = `600 24px ${FL}`; c.fillText(val, tx, y + 28, tw); };
    row(L.kind === 'chord' ? 'CHORD TONES' : L.kind === 'interval' ? 'INTERVAL' : 'FORMULA', L.degText, 80);
    row('NOTES', L.notesText, 142);
    row(L.kind ? 'SHAPE' : 'POSITION', L.posLabel || `POSITION ${L.pos} · FRETS ${P.lo}–${P.hi}`, 204);
    const chN = S.ph === 'play' ? Math.floor(S.bi / L.barsPerChorus) : 0, step = Math.min(L.steps.length - 1, chN);
    c.font = `400 18px ${FL}`; let y = 270;
    y = wrapText(c, L.fit, tx, y, tw, 22) + 4;
    c.font = `600 19px ${FL}`; c.fillStyle = st.film ? st.ink : (st.hi || st.ink);
    wrapText(c, L.steps[step], tx, y, tw, 22);
    c.fillStyle = st.ink; c.font = `400 14px ${FL}`; c.fillText('Ringed in gold: notes of the chord playing now · filled: the shape to learn', 26, 406, 880);
  });
}
function drawInstr(c, r, song, S, st, t) {
  const ts = t - (S.lead ?? 0);
  const lanes = song.tracks.filter(shown);
  if (!lanes.length) return;
  const gap = 8, lh = (r.h - gap * (lanes.length - 1)) / lanes.length;
  lanes.forEach((tr, i) => {
    const y = r.y + i * (lh + gap), x = r.x, w = r.w;
    c.save();
    c.strokeStyle = st.ink; c.lineWidth = 2.5; c.strokeRect(x, y, w, lh);
    const labW = Math.min(190, w * .16);
    c.fillStyle = st.ink; c.fillRect(x, y, labW, lh);
    c.fillStyle = st.paper; c.textAlign = 'left'; c.textBaseline = 'middle';
    const fs = clamp(lh * .28, 11, 22);
    c.font = `600 ${fs}px ${FL}`; setLS(c, 2); c.fillText(tr.name.toUpperCase(), x + 12, y + lh * (lh > 50 ? .4 : .5), labW - 20); setLS(c, 0);
    if (lh > 50) { c.font = `400 ${fs * .75}px ${FL}`; c.fillText(tr.kind === 'drums' ? 'DRUMS' : tr.tuning && tr.kind !== 'keys' ? `${tr.tuning.length}-STRING · ${tuningName(tr.tuning)}` : 'KEYS', x + 12, y + lh * .68, labW - 20); }
    const area = { x: x + labW + 14, y: y + 6, w: w - labW - 26, h: lh - 12 };
    const act = notesIn(tr, ts - .25, ts + .001);
    if (tr.kind === 'drums') drawKit(c, area, act, ts, st);

    else if (tr.tuning && tr.kind !== 'keys') drawFretboard(c, area, tr, act, ts, st);
    else drawKeys(c, area, tr, act, ts, st);
    if (BOARD.chordTag && tr.kind !== 'drums' && S.ph === 'play' && S.chord && S.chord !== 'N.C.' && area.h > 22) {   // chord being played, on top of the board
      const fs2 = clamp(area.h * .5, 14, 30), lbl = niceName(S.chord), nx = BOARD.nextTag && S.next ? '→ ' + niceName(S.next) : '';
      c.font = `${fs2}px ${FD}`; const w1 = c.measureText(lbl).width; c.font = `600 ${fs2 * .55}px ${FL}`; const w2 = nx ? c.measureText(nx).width + 12 : 0;
      const bw = w1 + w2 + 22, bh = fs2 * 1.25, bx = area.x + area.w - bw - 4, by = area.y + 2;
      c.globalAlpha = .9; c.fillStyle = st.ink; c.fillRect(bx, by, bw, bh); c.globalAlpha = 1;
      c.fillStyle = st.paper; c.textAlign = 'left'; c.textBaseline = 'middle'; c.font = `${fs2}px ${FD}`; c.fillText(lbl, bx + 10, by + bh / 2 + 1);
      if (nx) { c.font = `600 ${fs2 * .55}px ${FL}`; c.globalAlpha = .75; c.fillText(nx, bx + 10 + w1 + 12, by + bh / 2 + 1); c.globalAlpha = 1; }
    }
    c.restore();
  });
}
const NOTE_N = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
function tuningName(t) {                       // t: low → high midi
  const iv = t.slice(1).map((m, i) => m - t[i]).join(','), low = NOTE_N[t[0] % 12], hi = t.at(-1);
  const std6 = '5,5,5,4,5', dropped = '7,5,5,4,5';
  const std = { 4: '5,5,5', 5: '5,5,5,5', 6: std6, 7: '5,5,5,5,4,5', 8: '5,5,5,5,5,4,5' }[t.length];
  if (iv === std) { const stdLow = { 4: 28, 5: 23, 6: 40, 7: 35, 8: 30 }[t.length]; const sh = ((t[0] - stdLow) % 12 + 12) % 12; return sh === 0 ? 'STANDARD' : `${low} STANDARD`; }
  if (t.length === 6 && iv === dropped) return `DROP ${low}`;
  return t.map(m => NOTE_N[m % 12]).join(' ');
}
function drawFretboard(c, a, tr, act, ts, st) {
  const S = tr.tuning.length, F = BOARD.frets === 'auto' ? tr.maxFret : +BOARD.frets, mono = st.film || st.fam === 'pixel';
  const tw = BOARD.tuning ? Math.min(30, a.w * .03) : 0, showNums = BOARD.fretNums && a.h > 44, bh = a.h - (showNums ? 12 : 0);
  const x0 = a.x + tw + 4, nutW = Math.max(5, bh * .08), bx = x0 + nutW, bw = a.x + a.w - bx;
  const pos = f => 1 - Math.pow(2, -f / 12), span = pos(F + .6);
  const fx = f => bx + bw * pos(f) / span;                               // real fret spacing
  const top = a.y + 2, bot = a.y + bh - 2;
  const sy = s => S === 1 ? (top + bot) / 2 : bot - (bot - top) * (s + .5) / S;   // high string on top
  // wood
  const wood = mono ? ['#5a5753', '#3f3d3a'] : ['#6a4329', '#3f2615'];
  const g = c.createLinearGradient(0, top, 0, bot); g.addColorStop(0, wood[1]); g.addColorStop(.5, wood[0]); g.addColorStop(1, wood[1]);
  c.fillStyle = g; c.fillRect(bx, top, bw, bot - top);
  c.save(); c.beginPath(); c.rect(bx, top, bw, bot - top); c.clip(); c.lineWidth = 1;
  for (let i = 0; i < 9; i++) { const yy = top + (bot - top) * hash(i * 3.3 + S); c.strokeStyle = `rgba(0,0,0,${.12 + hash(i) * .12})`; c.beginPath(); c.moveTo(bx, yy); for (let x = bx; x <= bx + bw; x += 40) c.lineTo(x, yy + Math.sin(x * .01 + i) * 1.6); c.stroke(); }
  c.restore();
  // inlays (pearl dots, double at 12 and 24)
  c.fillStyle = mono ? '#e9e6df' : '#f1ece0';
  if (BOARD.inlays) { const dr = clamp((bot - top) * .09, 2.5, 6);
  for (const f of [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]) if (f <= F) {
    const xx = (fx(f) + fx(f - 1)) / 2;
    if (f % 12 === 0) { c.beginPath(); c.arc(xx, top + (bot - top) * .27, dr, 0, TAU); c.arc(xx, top + (bot - top) * .73, dr, 0, TAU); c.fill(); }
    else { c.beginPath(); c.arc(xx, (top + bot) / 2, dr, 0, TAU); c.fill(); }
  } }
  // frets (nickel)
  for (let f = 1; f <= F; f++) { const xx = fx(f); c.fillStyle = '#9a9a9a'; c.fillRect(xx - 1.5, top, 3, bot - top); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(xx - .5, top, 1, bot - top); }
  // nut (bone)
  c.fillStyle = '#ece3cf'; c.fillRect(x0, top - 1, nutW, bot - top + 2);
  // strings: wound on the low side, gauge by pitch
  for (let s = 0; s < S; s++) {
    const yy = sy(s), lowness = 1 - s / Math.max(1, S - 1), wound = tr.tuning[s] < 56;
    const lw = .8 + lowness * (tr.kind === 'bass' ? 2.6 : 1.8);
    c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = lw + 1; c.beginPath(); c.moveTo(x0, yy + 1); c.lineTo(a.x + a.w, yy + 1); c.stroke();
    c.strokeStyle = wound ? (mono ? '#cfcac0' : '#d8c08f') : '#eeeeee'; c.lineWidth = lw; c.beginPath(); c.moveTo(x0, yy); c.lineTo(a.x + a.w, yy); c.stroke();
  }
  // tuning: open-string names left of the nut
  c.fillStyle = st.ink; c.textAlign = 'center'; c.textBaseline = 'middle';
  const tf = clamp((bot - top) / S * .82, 7, 14); c.font = `600 ${tf}px ${FL}`;
  if (BOARD.tuning) for (let s = 0; s < S; s++) c.fillText(NOTE_N[tr.tuning[s] % 12], a.x + tw / 2, sy(s) + .5);
  // fret numbers under the board
  if (showNums) { c.fillStyle = st.ink; c.font = `600 10px ${FL}`; c.textBaseline = 'top'; for (const f of [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]) if (f <= F) c.fillText(String(f), (fx(f) + fx(f - 1)) / 2, bot + 2); }
  if (OV && !tr.isDemo) {                      // lesson notes on every fretboard
    const rr = clamp((bot - top) / S * .26, 3, 7);
    for (let s = 0; s < S; s++) for (let f = 0; f <= F; f++) {
      const pc = (tr.tuning[s] + f) % 12; if (!OV.set.has(pc)) continue;
      const xx = f === 0 ? x0 + nutW / 2 : (fx(f) + fx(f - 1)) / 2, yy = sy(s);
      c.lineWidth = 1.6; c.strokeStyle = pc === OV.root ? (mono ? '#ffffff' : (st.accent || '#d33')) : 'rgba(243,239,230,.65)';
      c.beginPath(); c.arc(xx, yy, rr, 0, TAU); if (pc === OV.root) { c.fillStyle = c.strokeStyle; c.fill(); } else c.stroke();
    }
  }
  // played notes
  const rad = clamp((bot - top) / S * .46, 6, 14);
  const dotFill = mono ? '#f4f1ea' : (st.accent || '#d33'), dotText = mono ? '#1d1d1d' : '#fff';
  for (const n of act) {
    if (n.s == null) continue;
    const end = n.t + n.d, on = ts <= end, fade = on ? 1 : 1 - (ts - end) / .25; if (fade <= 0) continue;
    const xx = n.f === 0 ? x0 + nutW / 2 : (fx(n.f) + fx(n.f - 1)) / 2 + (fx(n.f) - fx(n.f - 1)) * .18, yy = sy(n.s);
    c.globalAlpha = fade;
    const age = ts - n.t;
    if (age < .18) { c.strokeStyle = dotFill; c.lineWidth = 2; c.beginPath(); c.arc(xx, yy, rad + age * 55, 0, TAU); c.stroke(); }
    c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.arc(xx + 1, yy + 1.5, rad, 0, TAU); c.fill();
    c.fillStyle = on ? dotFill : mixHex(dotFill, '#808080', .5); c.beginPath(); c.arc(xx, yy, rad, 0, TAU); c.fill();
    c.fillStyle = dotText; c.font = `600 ${rad * 1.2}px ${FL}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(BOARD.fretLabels === 'note' ? NOTE_N[n.m % 12] : String(n.f), xx, yy + 1);
    c.globalAlpha = 1;
  }
}
function drawKit(c, a, act, ts, st) {
  const N = KIT.length, cw = a.w / N, rad = Math.min(cw * .34, a.h * .34);
  const hit = new Array(N).fill(-1);
  for (const n of act) { const k = kitIndex(n.m), age = ts - n.t; if (age >= 0 && (hit[k] < 0 || age < hit[k])) hit[k] = age; }
  KIT.forEach((k, i) => {
    const cx = a.x + cw * (i + .5), cy = a.y + a.h * .42, age = hit[i];
    const pop = age >= 0 ? Math.exp(-age * 14) : 0;
    c.lineWidth = 2.5; c.strokeStyle = st.ink;
    c.beginPath(); c.arc(cx, cy, rad * (1 + .18 * pop), 0, TAU);
    if (age >= 0 && age < .2) { c.fillStyle = st.ink; c.globalAlpha = .35 + .65 * pop; c.fill(); c.globalAlpha = 1; }
    c.stroke();
    c.fillStyle = st.ink; c.font = `600 ${clamp(a.h * .17, 9, 15)}px ${FL}`; c.textAlign = 'center'; c.textBaseline = 'top'; setLS(c, 1);
    c.fillText(k[0], cx, cy + rad + 4, cw - 4); setLS(c, 0);
  });
}
function drawKeys(c, a, tr, act, ts, st) {
  const lo = tr.lo, hi = tr.hi, isB = m => [1, 3, 6, 8, 10].includes(m % 12);
  const whites = []; for (let m = lo; m <= hi; m++) if (!isB(m)) whites.push(m);
  const ww = a.w / whites.length, on = new Map();
  for (const n of act) { const end = n.t + n.d; const f = ts <= end ? 1 : 1 - (ts - end) / .25; const age = ts - n.t; if (f > 0) { const o = on.get(n.m); if (!o || f > o.f || age < o.age) on.set(n.m, { f: Math.max(f, o?.f || 0), age: Math.min(age, o?.age ?? 9) }); } }
  const lit = st.film || st.fam === 'pixel' ? '#f0b429' : (st.hi && st.hi !== st.ink ? st.hi : (st.accent || '#f0b429'));
  whites.forEach((m, i) => {
    const x = a.x + i * ww, o = on.get(m), press = o ? o.f : 0;
    c.fillStyle = st.paper; c.fillRect(x, a.y, ww, a.h);
    if (press) { c.globalAlpha = press; c.fillStyle = lit; c.fillRect(x + 1, a.y + 2, ww - 2, a.h - 2); if (o.age < .12) { c.globalAlpha = 1 - o.age / .12; c.fillStyle = '#fff'; c.fillRect(x + 1, a.y + a.h * .55, ww - 2, a.h * .45); } c.globalAlpha = 1; }
    c.strokeStyle = st.ink; c.lineWidth = 1; c.strokeRect(x, a.y, ww, a.h);
  });
  let wi = 0;
  for (let m = lo; m <= hi; m++) {
    if (!isB(m)) { wi++; continue; }
    const o = on.get(m), x = a.x + wi * ww - ww * .3, bh = a.h * .6;
    c.fillStyle = st.ink; c.fillRect(x, a.y, ww * .6, bh);
    if (o) { c.globalAlpha = o.f; c.fillStyle = lit; c.fillRect(x + 1.5, a.y + 2, ww * .6 - 3, bh - 3); c.globalAlpha = 1; }
  }
  if (OV) {                                    // lesson notes on the keyboard
    const r = clamp(ww * .22, 2.5, 6); let w2 = 0;
    for (let m = lo; m <= hi; m++) {
      const black = isB(m), x = black ? a.x + w2 * ww : a.x + w2 * ww + ww / 2, y = black ? a.y + a.h * .6 - r - 3 : a.y + a.h - r - 4;
      if (!black) w2++;
      if (!OV.set.has(m % 12)) continue;
      c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = m % 12 === OV.root ? (st.film ? st.ink : (st.accent || '#d33')) : (black ? st.paper : st.mid); c.fill();
    }
  }
}

function filmLook(c, t) {
  const fr = Math.floor(t * 24);
  c.save();
  c.globalCompositeOperation = 'multiply'; c.fillStyle = '#efe7d6'; c.fillRect(0, 0, GW, H);
  c.globalCompositeOperation = 'screen'; c.fillStyle = '#17140f'; c.fillRect(0, 0, GW, H);
  c.globalCompositeOperation = 'source-over';
  const g = c.createRadialGradient(GW / 2, H / 2, H * .42, GW / 2, H / 2, H * .95); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = g; c.fillRect(0, 0, GW, H);
  const fl = ((hash(fr * 3.17) * 2 - 1) * .7 + Math.sin(TAU * 3 * t) * .3) * .035;
  c.fillStyle = fl > 0 ? `rgba(255,248,235,${fl})` : `rgba(0,0,0,${-fl})`; c.fillRect(0, 0, GW, H);
  const life = Math.floor(fr / 9);
  for (let k = 0; k < 3; k++) if (hash(life * 7.3 + k * 13.1) > .52) { const x = hash(life * 3.9 + k * 5.7) * GW, y0 = hash(life * 1.3 + k) * H * .5, y1 = y0 + 200 + hash(life + k * 9.1) * 500; c.strokeStyle = `rgba(240,235,222,${.16 + .16 * hash(life + k * 2.2)})`; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, y0); c.lineTo(x + (hash(fr + k) - .5) * 2, y1); c.stroke(); }
  const nd = Math.floor(hash(fr * 1.7) * 5);
  for (let k = 0; k < nd; k++) { c.fillStyle = 'rgba(235,230,215,.6)'; c.beginPath(); c.arc(hash(fr * 2.3 + k * 4.1) * GW, hash(fr * 5.9 + k * 7.7) * H, .8 + hash(fr + k * 3.3) * 2.2, 0, TAU); c.fill(); }
  c.restore();
}
function drawIdent(c, t, st) {
  c.fillStyle = '#0c0c0c'; c.fillRect(0, 0, GW, H);
  const cx = GW / 2, cy = 470; if (t <= .2) return; const k = seg(t, .2, .55);
  c.save(); c.translate(cx, cy); c.rotate(t * .12);
  for (let i = 0; i < 28; i++) { c.fillStyle = i % 2 ? '#262626' : '#181818'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1500 * k, i / 28 * TAU, (i + 1) / 28 * TAU); c.closePath(); c.fill(); }
  c.restore();
  for (const [bx, ph, dir] of [[90, 0, 1], [GW - 90, 1.7, -1]]) {
    const a = -Math.PI / 2 + dir * (.42 - .55 * ss(seg(t, .2, 1.4))) + Math.sin(t * 1.9 + ph) * .1, L = 1700, wd = .09;
    const g = c.createLinearGradient(bx, H, bx + Math.cos(a) * L, H + Math.sin(a) * L); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(bx, H); c.lineTo(bx + Math.cos(a - wd) * L, H + Math.sin(a - wd) * L); c.lineTo(bx + Math.cos(a + wd) * L, H + Math.sin(a + wd) * L); c.closePath(); c.fill();
  }
  const R = 215 * eo(seg(t, .3, 1.0));
  c.fillStyle = '#101010'; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
  c.strokeStyle = '#c8c8c8'; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.stroke(); c.lineWidth = 1.8;
  for (let m = 0; m < 6; m++) { const a = m * Math.PI / 6 + t * .9; c.beginPath(); c.ellipse(cx, cy, Math.max(Math.abs(Math.cos(a)) * R, .5), R, 0, 0, TAU); c.stroke(); }
  for (const lat of [-60, -30, 0, 30, 60]) { const y = R * Math.sin(lat * Math.PI / 180), rx = R * Math.cos(lat * Math.PI / 180); c.beginPath(); c.ellipse(cx, cy + y, rx, rx * .16, 0, 0, TAU); c.stroke(); }
}
function silverTitle(c, txt, cx, cy, size, a) {
  c.save(); c.globalAlpha = a; c.font = `${size}px ${FD}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; setLS(c, size * .04);
  const g = c.createLinearGradient(0, cy - size * .8, 0, cy + size * .1); g.addColorStop(0, '#fff'); g.addColorStop(.47, '#d9d4ca'); g.addColorStop(.5, '#9e978a'); g.addColorStop(1, '#efebe2');
  c.lineJoin = 'round'; c.lineWidth = size * .12; c.strokeStyle = '#000'; c.strokeText(txt, cx, cy); c.fillStyle = g; c.fillText(txt, cx, cy); c.restore(); setLS(c, 0);
}
function cardBox(c, x, y, w, h, st) { c.fillStyle = !st || st.film ? 'rgba(12,11,10,.82)' : st.ink; c.fillRect(x, y, w, h); c.strokeStyle = !st || st.film ? '#f3eee4' : st.paper; c.lineWidth = 2; c.strokeRect(x + 5, y + 5, w - 10, h - 10); }

// ============================================================== style families: textures and finishing passes
const PAT = new Map();
function patCanvas(key, w, h, draw) { if (PAT.has(key)) return PAT.get(key); const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); PAT.set(key, c); return c; }
function noiseCanvas(col, n, a, key) { return patCanvas('n' + key + col, 512, 512, (c, w, h) => { const g = rng(n); c.fillStyle = col; for (let i = 0; i < n; i++) { const x = (g() * .5 + .5) * w % w, y = (g() * .5 + .5) * h % h; c.globalAlpha = a * (.4 + Math.abs(g()) * .4); c.fillRect(Math.abs(x) % w, Math.abs(y) % h, 1 + Math.abs(g()), 1 + Math.abs(g())); } }); }
function tile(c, img, w, h, op = 'source-over', alpha = 1) { c.save(); c.globalCompositeOperation = op; c.globalAlpha = alpha; const pt = c.createPattern(img, 'repeat'); c.fillStyle = pt; c.fillRect(0, 0, w, h); c.restore(); }
function famBG(c, w, h, st, t) {
  const f = st.fam;
  if (f === 'blueprint') { c.save(); c.strokeStyle = st.ink; for (let x = 0; x < w; x += 30) { c.globalAlpha = x % 150 ? .1 : .22; c.beginPath(); c.moveTo(x + .5, 0); c.lineTo(x + .5, h); c.stroke(); } for (let y = 0; y < h; y += 30) { c.globalAlpha = y % 150 ? .1 : .22; c.beginPath(); c.moveTo(0, y + .5); c.lineTo(w, y + .5); c.stroke(); } c.restore(); }
  else if (f === 'chalk') { c.save(); for (let i = 0; i < 9; i++) { const g = c.createRadialGradient(hash(i) * w, hash(i + 9) * h, 0, hash(i) * w, hash(i + 9) * h, 260 + hash(i + 3) * 300); g.addColorStop(0, 'rgba(255,255,255,.05)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } c.restore(); }
  else if (f === 'paint') { c.save(); for (let i = 0; i < 7; i++) { const x = hash(i * 3.1) * w, y = hash(i * 5.7) * h, r = 180 + hash(i) * 340; const g = c.createRadialGradient(x, y, r * .2, x, y, r); g.addColorStop(0, st.accent + '18'); g.addColorStop(.8, st.accent + '0c'); g.addColorStop(1, st.accent + '00'); c.fillStyle = g; c.fillRect(0, 0, w, h); } c.restore(); tile(c, noiseCanvas('#000', 9000, .25, 'pg'), w, h, 'multiply', .5); }
  else if (f === 'marker' || f === 'woodcut' || f === 'paper' || f === 'print') tile(c, noiseCanvas('#000', 6000, .2, 'pp'), w, h, 'multiply', .45);
  else if (f === 'deco') { c.save(); c.translate(w / 2, h * 1.1); c.strokeStyle = st.accent; c.globalAlpha = .12; c.lineWidth = 2; for (let i = 0; i < 36; i++) { c.rotate(Math.PI / 36); c.beginPath(); c.moveTo(0, 0); c.lineTo(-w, 0); c.stroke(); } c.restore(); }
  else if (f === 'screen') { c.save(); const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * .7); g.addColorStop(0, st.ink + '14'); g.addColorStop(1, st.ink + '00'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.restore(); }
}
const TMP = document.createElement('canvas'); TMP.width = GW; TMP.height = H; const tctx = TMP.getContext('2d');
const SMALL = document.createElement('canvas'); const sctx = SMALL.getContext('2d');
function famFX(c, t, st) {
  const f = st.fam, w = GW, h = H;
  if (f === 'chalk') tile(c, noiseCanvas(st.paper, 26000, .55, 'ch'), w, h, 'source-over', .55);
  else if (f === 'screen' || f === 'neon') {
    tctx.clearRect(0, 0, w, h); tctx.filter = `blur(${f === 'neon' ? 9 : 5}px)`; tctx.drawImage(P, 0, 0); tctx.filter = 'none';
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = f === 'neon' ? .55 : .4; c.drawImage(TMP, 0, 0); c.restore();
    if (f === 'screen') { tile(c, patCanvas('scan', 4, 4, (q) => { q.fillStyle = 'rgba(0,0,0,.28)'; q.fillRect(0, 0, 4, 2); }), w, h); const fl = (hash(Math.floor(t * 24)) - .5) * .04; c.fillStyle = fl > 0 ? `rgba(255,255,255,${fl})` : `rgba(0,0,0,${-fl})`; c.fillRect(0, 0, w, h); }
    const g = c.createRadialGradient(w / 2, h / 2, h * .45, w / 2, h / 2, h * .95); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  }
  else if (f === 'pixel') { const k = 3; SMALL.width = w / k; SMALL.height = h / k; sctx.imageSmoothingEnabled = true; sctx.drawImage(P, 0, 0, w / k, h / k); c.save(); c.imageSmoothingEnabled = false; c.drawImage(SMALL, 0, 0, w, h); c.restore(); }
  else if (f === 'print') { tile(c, patCanvas('ht' + st.accent, 12, 12, (q) => { q.fillStyle = st.accent; q.beginPath(); q.arc(6, 6, 2.4, 0, TAU); q.fill(); }), w, h, 'multiply', .22); }
  else if (f === 'woodcut') { tile(c, patCanvas('hatch', 10, 10, (q) => { q.strokeStyle = '#000'; q.lineWidth = 1; q.beginPath(); q.moveTo(0, 10); q.lineTo(10, 0); q.stroke(); }), w, h, 'multiply', .1); }
  else if (f === 'deco') { c.save(); c.strokeStyle = st.accent; c.lineWidth = 6; c.strokeRect(14, 14, w - 28, h - 28); c.lineWidth = 2; c.strokeRect(28, 28, w - 56, h - 56); c.restore(); }
}
function drawCardIdent(c, t, st, song, TL) {
  c.fillStyle = st.paper; c.fillRect(0, 0, GW, H); famBG(c, GW, H, st, t);
  const k = ss(seg(t, .15, .7)), out = 1 - ss(seg(t, TL.lead - .5, TL.lead - .05));
  c.save(); c.globalAlpha = k * out; c.fillStyle = st.ink; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  const T = (song.title || '').toUpperCase(); c.font = `96px ${FD}`; const tw = c.measureText(T).width; c.font = `${Math.min(96, 96 * 1280 / Math.max(1, tw))}px ${FD}`;
  c.fillText(T, GW / 2, 500 + (1 - k) * 30);
  c.fillStyle = st.accent; c.fillRect(GW / 2 - 220 * k, 540, 440 * k, 6);
  c.fillStyle = st.ink; c.font = `600 30px ${FL}`; setLS(c, 5); c.fillText([song.artist?.toUpperCase(), song.keyInfo.label, `${song.bpm} BPM`].filter(Boolean).join('  ·  '), GW / 2, 600, 1300); setLS(c, 0);
  c.restore();
}

const FONT_D = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'font');
let TS = 1;
Object.defineProperty(CanvasRenderingContext2D.prototype, 'font', { configurable: true, get() { return FONT_D.get.call(this); }, set(v) { FONT_D.set.call(this, TS === 1 ? v : String(v).replace(/(\d+(?:\.\d+)?)px/, (m, n) => (n * TS).toFixed(1) + 'px')); } });
const BOARD_DEF = { textScale: 1.25, colors: false, paper: '#f7f8fb', ink: '#14171f', accent: '#2563eb', fretLabels: 'fret', frets: 'auto', inlays: true, tuning: true, fretNums: true, chordTag: false, nextTag: false, beatDots: true, underline: true, tones: true, scaleText: true, meter: true, sectionHint: true, film: true };
const BOARD = { ...BOARD_DEF };
try { Object.assign(BOARD, JSON.parse(localStorage.getItem('ccs-board') || '{}')); } catch (e) { }
let OV = null;
function render(song, t, opts) { TS = BOARD.textScale; try { return render0(song, t, opts); } finally { TS = 1; } }
function render0(song, t, opts) {
  OV = song.lesson ? { set: new Set(song.lesson.iv.map(i => (song.lesson.rootPc + i) % 12)), root: song.lesson.rootPc } : null;
  let st = STYLES[opts.style] || STYLES.newsreel; const TL = opts.TL, L = opts.layout;
  if (BOARD.colors) st = { ...st, paper: BOARD.paper, ink: BOARD.ink, accent: BOARD.accent, mid: mixHex(BOARD.paper, BOARD.ink, .45), hi: BOARD.accent, film: false, gate: false, fam: 'polished' };
  if (!BOARD.film && st.film) st = { ...st, film: false, gate: false };
  FD = st.clean ? 'Inter, sans-serif' : st.fonts[0] + ', serif'; FL = st.fonts[1] + ', sans-serif'; CLEAN = !!st.clean;
  const S = stateAt(song, t, TL); S.lead = TL.lead;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  ctx.fillStyle = st.gate ? '#000' : st.paper; ctx.fillRect(0, 0, W, H);
  if (!st.gate) famBG(ctx, W, H, st, t);
  // picture layer
  if (S.ph === 'ident' && st.film) drawIdent(p, t, st);
  else if (S.ph === 'ident') drawCardIdent(p, t, st, song, TL);
  else {
    p.fillStyle = st.paper; p.fillRect(0, 0, GW, H);
    if (st.film) { p.strokeStyle = 'rgba(0,0,0,.07)'; p.lineWidth = 1; for (let x = 25; x < GW; x += 87) { p.beginPath(); p.moveTo(x, 0); p.lineTo(x, H); p.stroke(); } }
    else famBG(p, GW, H, st, t);
    if (L.masthead.on) drawMasthead(p, L.masthead, song, S, st);
    if (L.grid.on) drawGrid(p, L.grid, song, S, st);
    if (L.now.on) drawNow(p, L.now, song, S, st);
    if (L.next.on) drawNext(p, L.next, song, S, st);
    if (L.ahead && L.ahead.on) drawAhead(p, L.ahead, song, S, st);
    if (L.instr.on) drawInstr(p, L.instr, song, S, st, t);
    if (L.lesson.on && song.lesson) drawLesson(p, L.lesson, song, S, st, t);
  }
  if (st.film) filmLook(p, t); else famFX(p, t, st);
  const wx = st.film ? (vnoise(t * 7.3) - .5) * 3.2 : 0, wy = st.film ? (vnoise(t * 5.1 + 40) - .5) * 4.4 : 0;
  ctx.save();
  if (st.gate) { ctx.beginPath(); ctx.roundRect(GX, 0, GW, H, 26); ctx.clip(); ctx.fillStyle = '#000'; ctx.fillRect(GX, 0, GW, H); }
  ctx.drawImage(P, GX + wx, wy);
  // type layer
  if (S.ph === 'ident' && st.film) {
    const fl = t > .2 ? Math.exp(-(t - .2) * 9) : 0; if (fl > .01) { ctx.fillStyle = `rgba(255,252,244,${.8 * fl})`; ctx.fillRect(GX, 0, GW, H); }
    const k = seg(t - .85, 0, .36), sc = .6 + .4 * back(k, 2.2), T = (song.title || '').toUpperCase();
    ctx.font = `104px ${FD}`; const tw = ctx.measureText(T).width; const size = Math.min(104, 104 * 1300 / Math.max(1, tw));
    ctx.save(); ctx.translate(W / 2, 800); ctx.scale(sc, sc); ctx.translate(-W / 2, -800); silverTitle(ctx, T, W / 2, 800, size, ss(k * 2)); ctx.restore();
    const k2 = ss(seg(t, 1.6, 2.0)); ctx.save(); ctx.globalAlpha = k2; ctx.fillStyle = '#ece7dc'; ctx.font = `600 32px ${FL}`; ctx.textAlign = 'center'; setLS(ctx, 7);
    ctx.fillText([song.artist?.toUpperCase(), song.keyInfo.label, `${song.bpm} BPM`].filter(Boolean).join('  ·  '), W / 2, 870, 1300); setLS(ctx, 0); ctx.restore();
  } else {
    if (L.place.on && (S.ph === 'play' || S.ph === 'end')) {
      const pg = S.ph === 'play' ? S.page : null;
      const txt = S.ph === 'play' ? `${pg.name}${pg.part ? ' (' + pg.part + ')' : ''} · BAR ${S.bi - pg.secStart + 1} OF ${pg.secN}` : 'FINAL CHORD · ' + niceName(song.chords.at(-1).at(-1).name);
      const since = S.ph === 'play' ? S.sincePage : 9, out = S.ph === 'end' ? 1 - seg(S.tb, 2.4, 2.6) : 1;
      ctx.font = `600 30px ${FL}`; setLS(ctx, 4);
      const w = ctx.measureText(txt).width + 56, h = 58, x = GX + L.place.x, y = L.place.y;
      ctx.save(); ctx.globalAlpha = out; ctx.beginPath(); ctx.rect(x, y, w * ss(seg(since, 0, .22)), h); ctx.clip(); cardBox(ctx, x, y, w, h, st);
      ctx.fillStyle = st.film ? '#f3eee4' : st.paper; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(txt, x + 28, y + 40); ctx.restore(); setLS(ctx, 0);
    }
    if (S.ph === 'end') {
      const k = ss(seg(S.tb, 1.0, 1.35));
      if (k > 0) { ctx.save(); ctx.globalAlpha = k; const w = 760, h = 200, x = W / 2 - w / 2, y = 470; ctx.fillStyle = st.film ? 'rgba(8,8,7,.92)' : st.ink; ctx.fillRect(x, y, w, h); ctx.strokeStyle = st.film ? '#f3eee4' : st.paper; ctx.lineWidth = 3; ctx.strokeRect(x + 8, y + 8, w - 16, h - 16); ctx.lineWidth = 1.5; ctx.strokeRect(x + 18, y + 18, w - 36, h - 36); ctx.restore(); if (st.film) silverTitle(ctx, 'THE END', W / 2, y + 128, 96, k); else { ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = st.paper; ctx.font = `86px ${FD}`; ctx.textAlign = 'center'; ctx.fillText('THE END', W / 2, y + 128, 700); ctx.restore(); } }
    }
    // section sweeps
    if (S.ph === 'play' && st.film) {
      const secStart = song.bars[S.page.start].t0, d = S.ts - secStart, kinds = ['diag', 'clock', 'blinds'], kind = kinds[S.pi % 3];
      if (S.pi > 0 && d >= 0 && d < .6) {
        const u = d / .6; ctx.save(); ctx.beginPath(); ctx.rect(GX, 0, GW, H); ctx.clip();
        const edge = a => `rgba(250,246,236,${a})`;
        if (kind === 'diag') { const pos = -200 + (GW + H + 400) * ss(u); ctx.strokeStyle = edge(.95); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(GX + pos, 0); ctx.lineTo(GX + pos - H, H); ctx.stroke(); }
        else if (kind === 'clock') { const a = -Math.PI / 2 + TAU * ss(u), cx = GX + GW / 2, cy = H / 2; ctx.fillStyle = edge(.1 * (1 - u)); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 1400, -Math.PI / 2, a); ctx.closePath(); ctx.fill(); ctx.strokeStyle = edge(.95); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 1400, cy + Math.sin(a) * 1400); ctx.stroke(); }
        else { const n = 12, sh = H / n; for (let i = 0; i < n; i++) { const lu = clamp(u * 1.5 - i * .04), y = i * sh; ctx.fillStyle = edge(.12 * Math.sin(Math.PI * lu)); ctx.fillRect(GX, y, GW, sh * lu); if (lu > 0 && lu < 1) { ctx.strokeStyle = edge(.95); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(GX, y + sh * lu); ctx.lineTo(GX + GW, y + sh * lu); ctx.stroke(); } } }
        ctx.restore();
      }
    }
  }
  ctx.restore();
  // iris
  if (st.gate) {
    let ir = null; const c0 = TL.lead;
    if (c0 > 0) {
      if (t >= c0 - .78 && t < c0 - .08) ir = { r: lerp(1300, 0, ss(seg(t, c0 - .78, c0 - .08))), cy: 470 };
      else if (t >= c0 - .08 && t < c0) ir = { r: 0, cy: 470 };
      else if (t >= c0 && t < c0 + .67) ir = { r: lerp(0, 1300, ss(seg(t, c0, c0 + .67))), cy: H / 2 };
    }
    const te = TL.DUR - 1.5; if (t > te) ir = { r: lerp(1300, 0, ss(seg(t, te, te + 1.1))), cy: H / 2 };
    if (ir) { ctx.fillStyle = '#000'; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(GX + GW / 2, ir.cy, Math.max(0, ir.r), 0, TAU, true); ctx.fill('evenodd'); }
    if (t > TL.DUR - .4) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }
  }
  return S;
}

// ============================================================== app state + UI
const songs = []; let cur = null, playing = null, editing = false, stopFlag = false;
{ const groups = {}; for (const [k, v] of Object.entries(STYLES)) { let g = groups[v.cat]; if (!g) { g = groups[v.cat] = document.createElement('optgroup'); g.label = v.cat; $('style').append(g); } const o = document.createElement('option'); o.value = k; o.textContent = v.name; g.append(o); } $('style').value = 'newsreel'; }
try { const s = JSON.parse(localStorage.getItem('ccs-ui') || '{}'); for (const id of ['style', 'preset', 'res', 'fps']) if (s[id]) $(id).value = s[id]; if (s.ident != null) $('ident').checked = s.ident; if (s.useAudio != null) $('useAudio').checked = s.useAudio; } catch (e) { }
const saveUI = () => { try { localStorage.setItem('ccs-ui', JSON.stringify({ style: $('style').value, preset: $('preset').value, res: $('res').value, fps: $('fps').value, ident: $('ident').checked, useAudio: $('useAudio').checked })); } catch (e) { } };
const opts = song => ({ style: $('style').value, layout: layoutFor(song), TL: timeline(song, $('ident').checked) });

let previewT = 0;
function drawPreview() { if (!cur) return; const o = opts(cur); render(cur, previewT, o); $('time').textContent = `${fmtT(previewT)} / ${fmtT(o.TL.DUR)}`; if (!seeking) $('seek').value = Math.round(previewT / o.TL.DUR * 1000); }
let seeking = false;

const SHEETS = {};
const AUDIO_EXT = /\.(mp3|wav|ogg|m4a|flac)$/i, SCORE_EXT = /\.(mid|midi|gp3|gp4|gp5|gpx|gp)$/i;
const baseName = n => n.replace(/^.*\//, '').replace(/\.[^.]+$/, '').toLowerCase();
async function addFiles(files) {
  const list = [...files];
  const audios = list.filter(f => AUDIO_EXT.test(f.name)), scores = list.filter(f => SCORE_EXT.test(f.name));
  for (const sh of list.filter(f => /song ?sheet.*\.txt$/i.test(f.name))) Object.assign(SHEETS, parseSheet(await sh.text()));
  if (!scores.length) { status('No MIDI or Guitar Pro files found in that selection.'); return; }
  scores.sort((a, b) => (a.webkitRelativePath || a.name).localeCompare(b.webkitRelativePath || b.name, undefined, { numeric: true }));
  for (let i = 0; i < scores.length; i++) {
    const f = scores[i]; status(`Reading ${f.name} (${i + 1}/${scores.length})…`); progress(i / scores.length); await tick();
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      const song = /\.midi?$/i.test(f.name) ? loadMIDI(bytes, f.name) : loadGP(bytes, f.name);
      const bn = baseName(f.name);
      song.audioFile = audios.find(a => baseName(a.name) === bn) || audios.find(a => bn.startsWith(baseName(a.name).slice(0, 4)) && baseName(a.name).slice(0, 4).match(/^\d{3,4}/)) || null;
      const num = /^(\d{2,4})\D/.exec(f.name.replace(/^.*\//, ''));
      if (num && SHEETS[+num[1]]) applySheet(song, SHEETS[+num[1]]);
      song.id = songs.length; songs.push(song);
    } catch (e) { console.error(e); status(`Could not read ${f.name}: ${e.message || e}`); await new Promise(r => setTimeout(r, 1200)); }
  }
  progress(0); renderLib();
  if (!cur && songs.length) select(songs[0]);
  status(`${songs.length} file${songs.length === 1 ? '' : 's'} ready.`);
}
function renderLib() {
  $('lib').innerHTML = songs.map(s => `<li data-i="${s.id}" class="${s === cur ? 'sel' : ''}">${esc(s.title)}<small>${esc(s.fileName)} · ${fmtT(s.end)} · ${s.tracks.length} track${s.tracks.length === 1 ? '' : 's'}${s.audioFile ? ' · audio: ' + esc(s.audioFile.name) : ''}${s.exported ? ' · exported' : ''}</small></li>`).join('');
  $('libNote').textContent = songs.length ? '' : 'No files yet.';
  const has = songs.length > 0; $('bExport').disabled = !has; $('bExportAll').disabled = songs.length < 2; $('bPlay').disabled = !has; $('seek').disabled = !has;
}
function select(s) {
  stopPlay(); cur = s; previewT = Math.min(5, timeline(s, $('ident').checked).DUR * .1) + ($('ident').checked ? 3.6 : 0);
  renderLib(); renderSide(); drawPreview(); buildOverlay();
}
function renderSide() {
  const s = cur; if (!s) return;
  $('trans').value = String(s.trans || 0);
  if ($('bTitle')) { $('bTitle').value = s.titleOv || ''; $('bSub').value = s.subOv || ''; }
  $('audName').textContent = s.audioFile ? s.audioFile.name : 'none (synthesized band)'; $('audOff').value = s.audioOffset || 0; $('bAudDel').disabled = !s.audioFile;
  const L = layoutFor(s);
  $('panels').innerHTML = PANELS.map(([k, n]) => `<label class="chk"><input type="checkbox" data-p="${k}" ${L[k].on ? 'checked' : ''}> ${n}</label>`).join('');
  $('tracks').innerHTML = s.tracks.map((t, i) => `<div class="chk" style="flex-wrap:wrap"><label><input type="checkbox" data-t="${i}" ${t.visible ? 'checked' : ''}> Show</label> <label><input type="checkbox" data-p="${i}" ${t.play !== false ? 'checked' : ''}> Play</label> <b>${esc(t.name)}</b> <span class="note">(${t.role}, ${t.notes.length} notes)</span></div>`).join('') || '—';
  const nb = Math.min(s.bars.length, 400);
  $('chords').innerHTML = s.chords.slice(0, nb).map((c, i) => `<div><label for="cb${i}">Bar ${i + 1}</label><input type="text" id="cb${i}" data-b="${i}" value="${esc(c.map(x => x.name).join(' '))}"></div>`).join('') + (s.bars.length > nb ? `<p class="note" style="grid-column:1/-1">Showing the first ${nb} of ${s.bars.length} bars.</p>` : '');
  renderVoicings();
}
function renderVoicings() {
  const s = cur; const names = [...new Set(s.chords.flat().map(x => x.name))].filter(n => n !== 'N.C.').slice(0, 30);
  $('voicings').innerHTML = names.map(n => `<div><canvas width="260" height="300" data-v="${esc(n)}"></canvas><div class="row" style="justify-content:center;margin:2px 0"><button data-prev="${esc(n)}" aria-label="Previous voicing">‹</button><b>${esc(niceName(n))}</b><button data-nextv="${esc(n)}" aria-label="Next voicing">›</button></div></div>`).join('') || '<p class="note">No chords.</p>';
  for (const cvs of $('voicings').querySelectorAll('canvas')) {
    const c = cvs.getContext('2d'), n = cvs.dataset.v; c.fillStyle = '#f3efe6'; c.fillRect(0, 0, 260, 300);
    const list = shapesFor(n); const i = (s.voice?.[n] ?? 0);
    drawDiagram(c, list.length ? list[i % list.length] : null, 25, 80, '#1d1d1d');
    c.fillStyle = '#6d665b'; c.font = `600 18px ${FL}`; c.textAlign = 'center'; c.fillText(list.length ? `${(i % list.length) + 1} of ${list.length}` : '', 130, 290);
  }
}
$('voicings').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !cur) return; const n = b.dataset.prev ?? b.dataset.nextv; if (n == null) return;
  const len = shapesFor(n).length || 1; cur.voice = cur.voice || {}; cur.voice[n] = ((cur.voice[n] ?? 0) + (b.dataset.prev != null ? -1 : 1) + len) % len;
  renderVoicings(); drawPreview();
});
$('chords').addEventListener('change', e => {
  const i = +e.target.dataset.b; if (!cur || Number.isNaN(i)) return;
  const names = e.target.value.trim().split(/\s+/).filter(Boolean); if (!names.length) return;
  const nb = cur.bars[i].beats; cur.chords[i] = names.map((n, k) => ({ beat: Math.floor(k * nb / names.length), name: n }));
  renderVoicings(); drawPreview();
});
$('tracks').addEventListener('change', e => { if (!cur) return; const i = e.target.dataset.t, j = e.target.dataset.p; if (i != null) { cur.tracks[+i].visible = e.target.checked; drawPreview(); } if (j != null) { cur.tracks[+j].play = e.target.checked; stopPlay(); } });
{ const roles = [['melody', 'Melody & demo'], ['comp', 'Rhythm (guitar/piano)'], ['bass', 'Bass'], ['pad', 'Pads & keys'], ['drums', 'Drums']];
  $('inc').innerHTML = roles.map(([k, n]) => `<label class="chk"><input type="checkbox" data-r="${k}" ${INC[k] ? 'checked' : ''}> ${n}</label>`).join('');
  $('inc').addEventListener('change', e => { const r = e.target.dataset.r; if (!r) return; INC[r] = e.target.checked; try { localStorage.setItem('ccs-inc', JSON.stringify(INC)); } catch (x) { } stopPlay(); if (cur) { renderSide(); drawPreview(); } }); }
$('panels').addEventListener('change', e => { const k = e.target.dataset.p; if (!k || !cur) return; layoutFor(cur)[k].on = e.target.checked; saveLayouts(); buildOverlay(); drawPreview(); });
$('lib').addEventListener('click', e => { const li = e.target.closest('li'); if (li) select(songs[+li.dataset.i]); });
async function ensureFonts(key) { const st = STYLES[key] || STYLES.newsreel; try { await Promise.all([document.fonts.load(`80px ${st.fonts[0]}`), document.fonts.load(`600 20px ${st.fonts[1]}`), document.fonts.load(`400 20px ${st.fonts[1]}`)]); } catch (e) { } }
for (const id of ['style', 'preset', 'res', 'fps', 'ident', 'useAudio']) $(id).addEventListener('change', async () => { saveUI(); if (id === 'style') await ensureFonts($('style').value); if (cur) { renderSide(); buildOverlay(); drawPreview(); } });
$('bReset').addEventListener('click', () => { if (!cur) return; const p2 = presetFor(cur); LAYOUTS[p2] = JSON.parse(JSON.stringify(PRESETS[p2])); saveLayouts(); renderSide(); buildOverlay(); drawPreview(); });

// import
$('bFiles').onclick = () => $('inFiles').click();
$('bFolder').onclick = () => $('inFolder').click();
$('inFiles').onchange = e => { addFiles(e.target.files); e.target.value = ''; };
$('inFolder').onchange = e => { addFiles(e.target.files); e.target.value = ''; };
const drop = $('drop');
for (const ev of ['dragenter', 'dragover']) addEventListener(ev, e => { e.preventDefault(); drop.classList.add('on'); });
addEventListener('dragleave', e => { if (!e.relatedTarget) drop.classList.remove('on'); });
addEventListener('drop', async e => {
  e.preventDefault(); drop.classList.remove('on');
  const items = [...(e.dataTransfer.items || [])].map(i => i.webkitGetAsEntry?.()).filter(Boolean);
  if (!items.length) return addFiles(e.dataTransfer.files);
  const files = [];
  const walk = async ent => {
    if (ent.isFile) files.push(await new Promise((r, j) => ent.file(r, j)));
    else if (ent.isDirectory) { const rd = ent.createReader(); let batch; do { batch = await new Promise((r, j) => rd.readEntries(r, j)); for (const x of batch) await walk(x); } while (batch.length); }
  };
  for (const it of items) await walk(it);
  addFiles(files);
});

// preview playback
let actx = null;
/* Sound for the preview, polished ten seconds at a time while it plays, so a song starts in a second or two.
   Exports still polish the whole song first (songAudio). */
const LB = 10;
async function liveSound(song) {
  const kind = 'synth:' + sndKey() + song.tracks.map(t => played(t) ? 1 : 0).join('') + ':' + (song.trans || 0); if (song._live && song._live.kind === kind) return song._live;
  const raw = await synthAudio(song, 48000, f => progress(f), true); progress(0); const { L, R } = raw, n = LB * 48000, N = Math.ceil(L.length / n), pk = Array.from({ length: N }, (_, i) => { let m = 1e-6; for (let k = i * n; k < Math.min(L.length, (i + 1) * n); k += 2) m = Math.max(m, Math.abs(L[k]), Math.abs(R[k])); return m; }), top = Math.max(...pk);
  return song._live = { kind, L, R, N, pk, top, gain: 0, m: new Map() };
}
function liveBlock(v, i) { // [i * LB, (i + 1) * LB + 30 ms) of the finished sound
  if (v.m.has(i)) return v.m.get(i); const n = LB * 48000, a = i * n, pre = Math.min(a, 3 * 48000), len = Math.min(v.L.length - a, n + 1440), cut = x => x.slice(a - pre, a + len), on = Object.values(SND.fx).some(x => x > 0);
  const job = (on ? polishBlock(cut(v.L), cut(v.R), 48000, (a - pre) / 48000) : Promise.resolve([cut(v.L), cut(v.R)])).then(([l, r]) => { l = l.slice(pre); r = r.slice(pre); let m = 1e-6; for (let k = 0; k < l.length; k += 2) m = Math.max(m, Math.abs(l[k]), Math.abs(r[k])); if (!v.gain) v.gain = .8 / (m * Math.min(2.2, v.top / v.pk[i]));
    const g = v.gain, soft = x => { x *= g; const y = Math.abs(x); return y < .7 ? x : Math.sign(x) * (.7 + .28 * Math.tanh((y - .7) / .28)); }; for (let k = 0; k < l.length; k++) { l[k] = soft(l[k]); r[k] = soft(r[k]); if (i && k < 1440) { l[k] *= k / 1440; r[k] *= k / 1440; } if (k >= n) { const f = 1 - (k - n) / 1440; l[k] *= f; r[k] *= f; } } const b = new AudioBuffer({ numberOfChannels: 2, length: l.length, sampleRate: 48000 }); b.copyToChannel(l, 0); b.copyToChannel(r, 1); return b; });
  v.m.set(i, job); job.catch(() => v.m.delete(i)); return job;
}
let getting = 0;
async function startPlay() {
  if (!cur) return;
  const s = cur, me = ++getting, own = $('useAudio').checked && s.audioFile; startPlay.busy = true; actx = actx || new AudioContext({ sampleRate: 48000 }); actx.resume(); let v, a, first;
  try {
    const TL0 = timeline(s, $('ident').checked), at = () => Math.max(0, previewT - TL0.lead);
    if (own) a = await songAudio(s, 48000); else { v = await liveSound(s); if (me !== getting) return; status('Warming up…'); first = Math.min(v.N - 1, Math.floor(at() / LB)); await liveBlock(v, first); }
  } finally { if (me === getting) startPlay.busy = false; }
  if (me !== getting || s !== cur) return;
  const TL = timeline(s, $('ident').checked), now = actx.currentTime + .12, t0 = now - previewT, off = previewT - TL.lead - (own ? s.audioOffset || 0 : 0), P = playing = { t0, src: { stop() { for (const x of P.list) try { x.stop(); } catch (e) { } } }, list: [] };
  if (own) { const buf = actx.createBuffer(2, a.L.length, a.rate); buf.copyToChannel(a.L, 0); buf.copyToChannel(a.R, 1); const src = actx.createBufferSource(); src.buffer = buf; src.connect(actx.destination); if (off >= 0) src.start(now, off); else src.start(now - off); P.list.push(src); }
  else (async () => { for (let i = first; i < v.N && playing === P; i++) { const b = await liveBlock(v, i); if (playing !== P) return; const src = actx.createBufferSource(), w = t0 + TL.lead + i * LB, late = Math.max(0, Math.max(now, actx.currentTime + .02) - w); if (late < b.duration) { src.buffer = b; src.connect(actx.destination); src.start(w + late, late); P.list.push(src); } while (playing === P && w + LB - actx.currentTime > 6) await new Promise(r => setTimeout(r, 200)); } })();
  $('bPlay').textContent = 'Pause'; status(`Playing ${s.title}`);
  const loop = () => { if (playing !== P) return; previewT = Math.max(actx.currentTime - P.t0, 0); if (previewT > TL.DUR) { stopPlay(); return; } drawPreview(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
function stopPlay() { getting++; startPlay.busy = false; if (playing) { playing.src.stop(); playing = null; } $('bPlay').textContent = 'Play'; }
$('bPlay').onclick = async () => { if (playing) stopPlay(); else { try { await startPlay(); } catch (e) { console.error(e); status('Playback failed: ' + (e.message || e)); } } };
$('seek').addEventListener('input', () => { if (!cur) return; seeking = true; const TL = timeline(cur, $('ident').checked); previewT = $('seek').value / 1000 * TL.DUR; const was = !!playing; stopPlay(); drawPreview(); seeking = false; if (was) startPlay(); });

// layout editor overlay
function buildOverlay() {
  const ov = $('ov'); ov.innerHTML = ''; if (!cur) return;
  const L = layoutFor(cur);
  for (const [k, n] of PANELS) {
    const r = L[k], d = document.createElement('div'); d.className = 'box' + (r.on ? '' : ' off'); d.dataset.k = k;
    d.innerHTML = `<span>${n}</span><i></i>`; ov.append(d); placeBox(d, r);
  }
}
function placeBox(d, r) { const v = $('view').getBoundingClientRect(), s = v.width / W; d.style.left = (GX + r.x) * s + 'px'; d.style.top = r.y * s + 'px'; d.style.width = r.w * s + 'px'; d.style.height = r.h * s + 'px'; }
$('bEdit').onclick = () => { editing = !editing; $('ov').classList.toggle('on', editing); $('bEdit').textContent = editing ? 'Done editing' : 'Edit layout'; if (editing) buildOverlay(); };
addEventListener('resize', () => { if (editing) buildOverlay(); });
$('ov').addEventListener('pointerdown', e => {
  const d = e.target.closest('.box'); if (!d || !cur) return; e.preventDefault();
  const L = layoutFor(cur), r = L[d.dataset.k], resize = e.target.tagName === 'I';
  const s = $('view').getBoundingClientRect().width / W, x0 = e.clientX, y0 = e.clientY, o = { ...r };
  d.setPointerCapture(e.pointerId);
  const mv = ev => {
    const dx = (ev.clientX - x0) / s, dy = (ev.clientY - y0) / s;
    if (resize) { r.w = Math.max(80, Math.round(o.w + dx)); r.h = Math.max(40, Math.round(o.h + dy)); }
    else { r.x = Math.round(clamp(o.x + dx, -GX, W - GX - 40)); r.y = Math.round(clamp(o.y + dy, 0, H - 30)); }
    placeBox(d, r); drawPreview();
  };
  const up = () => { d.removeEventListener('pointermove', mv); d.removeEventListener('pointerup', up); saveLayouts(); };
  d.addEventListener('pointermove', mv); d.addEventListener('pointerup', up);
});

// ============================================================== export (WebCodecs + mp4-muxer)
async function pickVideoCodec(w, h, fps) {
  const tries = [['avc', 'avc1.640028'], ['avc', 'avc1.4d0028'], ['avc', 'avc1.42001f'], ['vp9', 'vp09.00.40.08'], ['av1', 'av01.0.08M.08']];
  for (const [mux, codec] of tries) {
    const cfg = { codec, width: w, height: h, bitrate: w > 1300 ? 6e6 : 3.2e6, framerate: fps, latencyMode: 'quality' };
    if (codec.startsWith('avc')) cfg.avc = { format: 'avc' };
    try { const s = await VideoEncoder.isConfigSupported(cfg); if (s.supported) return { mux, cfg }; } catch (e) { }
  }
  throw new Error('This browser cannot encode video (WebCodecs). Try Chrome or Edge.');
}
async function pickAudioCodec() {
  for (const [mux, codec, rate] of [['aac', 'mp4a.40.2', 48000], ['opus', 'opus', 48000]]) {
    const cfg = { codec, sampleRate: rate, numberOfChannels: 2, bitrate: 192000 };
    try { const s = await AudioEncoder.isConfigSupported(cfg); if (s.supported) return { mux, cfg }; } catch (e) { }
  }
  return null;
}
let DL = null; (async () => { try { DL = await window.claude?.use?.('downloads'); } catch (e) { DL = null; } })();
async function saveFile(name, blob) {
  if (DL) {
    for (let i = 0; i < 6; i++) {
      try { await DL.save({ filename: name, data: blob }); return true; }
      catch (e) { if (e?.code === 'rate_limited') { await new Promise(r => setTimeout(r, 2500)); continue; } if (e?.code === 'declined') return false; throw e; }
    }
    return false;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return true;
}
async function exportSong(s, label = '') {
  const [w, h] = $('res').value.split('x').map(Number), fps = +$('fps').value;
  await ensureFonts($('style').value);
  const vc = await pickVideoCodec(w, h, fps), ac = await pickAudioCodec();
  const audio = await songAudio(s, 48000);
  const o = opts(s), TL = o.TL, LIM = Math.min(TL.DUR, window.__ccsMaxT || 1e9, (+$('maxLen').value || 1e9) + TL.lead), N = Math.ceil(LIM * fps), FADE = LIM < TL.DUR - .5 ? 3 : 0;
  const target = new MP4.ArrayBufferTarget();
  const muxer = new MP4.Muxer({ target, fastStart: 'in-memory', firstTimestampBehavior: 'offset', video: { codec: vc.mux, width: w, height: h, frameRate: fps }, audio: ac ? { codec: ac.mux, numberOfChannels: 2, sampleRate: 48000 } : undefined });
  let err = null;
  const venc = new VideoEncoder({ output: (c, m) => muxer.addVideoChunk(c, m), error: e => { err = e; } });
  venc.configure(vc.cfg);
  if (ac) {
    const aenc = new AudioEncoder({ output: (c, m) => muxer.addAudioChunk(c, m), error: e => { err = e; } });
    aenc.configure(ac.cfg);
    const total = Math.ceil(LIM * 48000), lead = Math.round(TL.lead * 48000), step = 48000;
    for (let i = 0; i < total; i += step) {
      const n = Math.min(step, total - i), data = new Float32Array(n * 2);
      const offS = Math.round((s.audioOffset || 0) * 48000);
      for (let k = 0; k < n; k++) { const j = i + k - lead - offS; if (j >= 0 && j < audio.L.length) { const g = FADE ? Math.min(1, (LIM - (i + k) / 48000) / FADE) : 1; data[k] = audio.L[j] * g; data[n + k] = audio.R[j] * g; } }
      const ad = new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / 48000 * 1e6), data });
      aenc.encode(ad); ad.close();
      if (aenc.encodeQueueSize > 20) await new Promise(r => setTimeout(r, 1));
    }
    await aenc.flush(); aenc.close();
  }
  const oc = new OffscreenCanvas(w, h), octx = oc.getContext('2d');
  const t0 = performance.now();
  for (let i = 0; i < N; i++) {
    if (stopFlag) throw new Error('stopped');
    if (err) throw err;
    const t = i / fps; render(s, t, o);
    if (FADE && t > LIM - FADE) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${clamp((t - (LIM - FADE)) / FADE)})`; ctx.fillRect(0, 0, W, H); }
    octx.drawImage(cv, 0, 0, w, h);
    const fr = new VideoFrame(oc, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
    venc.encode(fr, { keyFrame: i % (fps * 2) === 0 }); fr.close();
    while (venc.encodeQueueSize > 6) await new Promise(r => setTimeout(r, 1));
    if (i % 24 === 0) { const el = (performance.now() - t0) / 1000, f = (i + 1) / N; progress(f); status(`${label}Exporting ${s.title}: ${Math.round(f * 100)}% · about ${fmtT(el / f - el)} left`); await tick(); }
  }
  await venc.flush(); venc.close(); muxer.finalize();
  const blob = new Blob([target.buffer], { type: 'video/mp4' });
  const name = s.fileName.replace(/\.[^.]+$/, '').replace(/[^\p{L}\p{N} ._-]+/gu, ' ').replace(/\s+/g, ' ').trim() + ' - chord chart.mp4';
  return { blob, name };
}
async function runExport(list) {
  stopFlag = false; stopPlay(); $('bStop').disabled = false; $('bExport').disabled = $('bExportAll').disabled = true;
  try {
    for (let i = 0; i < list.length; i++) {
      const s = list[i]; select(s);
      const { blob, name } = await exportSong(s, list.length > 1 ? `[${i + 1}/${list.length}] ` : '');
      status(`Saving ${name} (${(blob.size / 1e6).toFixed(1)} MB)…`);
      const ok = await saveFile(name, blob);
      s.exported = ok; renderLib();
      status(ok ? `Saved ${name}.` : `${name} was not saved.`);
    }
  } catch (e) { console.error(e); status(e.message === 'stopped' ? 'Export stopped.' : 'Export failed: ' + (e.message || e)); }
  progress(0); $('bStop').disabled = true; renderLib();
}
$('bExport').onclick = () => cur && runExport([cur]);
$('bExportAll').onclick = () => runExport([...songs]);
$('bStop').onclick = () => { stopFlag = true; };

// ============================================================== Song Sheet (chord charts that ship with the packs)
const MODES = { major: [0, 2, 4, 5, 7, 9, 11], lydian: [0, 2, 4, 6, 7, 9, 11], mixolydian: [0, 2, 4, 5, 7, 9, 10], dorian: [0, 2, 3, 5, 7, 9, 10], minor: [0, 2, 3, 5, 7, 8, 10], phrygian: [0, 1, 3, 5, 7, 8, 10], aeolian: [0, 2, 3, 5, 7, 8, 10], locrian: [0, 1, 3, 5, 6, 8, 10] };
function parseSheet(text) {
  const songs = {}; let cur = null, sec = null;
  for (const line of text.split(/\r?\n/)) {
    let m = /^(\d+)\.\s+(.*)\s{2}-\s{2}(.*)$/.exec(line) || /^(\d+)\.\s+(.*?)\s+-\s+(.*)$/.exec(line);
    if (m) { cur = { no: +m[1], title: m[2].trim(), sub: m[3].trim(), sections: {}, order: [] }; songs[cur.no] = cur; sec = null; continue; }
    if (!cur) continue;
    m = /^\s+([A-G][b#]?) ([a-z]+), (\d+) bpm, (\d+)\/(\d+)/.exec(line);
    if (m) { Object.assign(cur, { key: m[1], mode: m[2], bpm: +m[3] }); continue; }
    if (line.includes('Arrangement:')) { cur.arr = line.split('Arrangement:')[1].trim(); continue; }
    m = /^\s+([A-Z][a-z]*)?\s*\|(.*)\|\s*$/.exec(line);
    if (m) { if (m[1]) { sec = m[1]; cur.sections[sec] = []; cur.order.push(sec); } if (sec) cur.sections[sec].push(...m[2].split('|').map(x => x.trim()).filter(Boolean)); }
  }
  return songs;
}
function applySheet(song, e) {
  song.title = e.title; song.artist = e.sub || song.artist;
  if (e.key && ROOT[e.key] != null) {
    const pc = ROOT[e.key], mode = MODES[e.mode] ? e.mode : 'major', minor = ['minor', 'dorian', 'phrygian', 'aeolian', 'locrian'].includes(mode);
    song.key = { pc, minor };
    const parent = (pc + { major: 0, lydian: 7, mixolydian: 5, dorian: 10, minor: 3, aeolian: 3, phrygian: 8, locrian: 1 }[mode]) % 12;
    const sharps = [7, 2, 9, 4, 11, 6, 1].includes(parent), d = sharps ? DISP_S : DISP_F;
    song.keyInfo = { label: `${d[pc]} ${mode.toUpperCase()}`, scale: MODES[mode].map(i => d[(pc + i) % 12]).join('  '), sharps };
  }
  if (e.bpm) song.bpm = e.bpm;
  const base = n => n.replace(/\s*\d+$/, '').trim().toLowerCase();
  const secMap = Object.fromEntries(Object.entries(e.sections).map(([k, v]) => [k.toLowerCase(), v]));
  const bars = song.bars.length, out = new Array(bars).fill(null);
  const fill = (start, n, chs) => { for (let i = 0; i < n && start + i < bars; i++) out[start + i] = chs[i % chs.length]; };
  let ok = false;
  if (song.sections.length && song.sections.every(sc => secMap[base(sc.name)])) {
    song.sections.forEach((sc, i) => { const chs = secMap[base(sc.name)], end = i + 1 < song.sections.length ? song.sections[i + 1].bar : sc.bar + chs.length; fill(sc.bar, end - sc.bar, chs); });
    const last = song.sections.at(-1), tail = last.bar + secMap[base(last.name)].length;
    if (secMap.end) fill(tail, bars - tail, secMap.end);
    ok = true;
  } else if (e.arr) {
    const seq = []; const names = e.arr.split('>').map(x => base(x)).concat(['end']);
    for (const n of names) if (secMap[n]) seq.push(...secMap[n]);
    if (Math.abs(seq.length - bars) <= 2) { fill(0, bars, seq); ok = true; }
  }
  if (!ok) return false;
  for (let i = 0; i < bars; i++) if (!out[i]) out[i] = i ? out[i - 1] : out.find(Boolean);
  song.chords = out.map(n => [{ beat: 0, name: n }]);
  song.fromSheet = true;
  return true;
}

// ============================================================== sound UI
for (const [k, v] of Object.entries(SOUNDFONTS)) { const o = document.createElement('option'); o.value = k; o.textContent = v.name; $('sf').append(o); }
for (const [k, v] of Object.entries(RECIPES)) { const o = document.createElement('option'); o.value = k; o.textContent = v.name; $('recipe').append(o); }
const custom = document.createElement('option'); custom.value = 'custom'; custom.textContent = 'Custom'; $('recipe').append(custom);
function renderSound() {
  $('sf').value = SND.font; $('recipe').value = SND.recipe; $('human').value = SND.human; $('humanV').textContent = SND.human + '%';
  $('fx').innerHTML = FX.map(([id, label, mn, mx, st, u]) => `<label class="chk" for="fx_${id}" style="justify-content:space-between">${label} <span><input type="range" id="fx_${id}" data-fx="${id}" min="${mn}" max="${mx}" step="${st}" value="${SND.fx[id] ?? 0}"> <b>${SND.fx[id] ?? 0}${u}</b></span></label>`).join('');
}
renderSound();
const soundChanged = () => { saveSnd(); for (const s of songs) if (s._audioKind?.startsWith('synth')) { s._audio = null; s._audioKind = null; } if (playing) stopPlay(); };
$('sf').onchange = () => { SND.font = $('sf').value; soundChanged(); };
$('recipe').onchange = () => { if ($('recipe').value !== 'custom') applyRecipe($('recipe').value); renderSound(); soundChanged(); };
$('human').oninput = () => { SND.human = +$('human').value; $('humanV').textContent = SND.human + '%'; };
$('human').onchange = soundChanged;
$('fx').addEventListener('input', e => { const id = e.target.dataset.fx; if (!id) return; SND.fx[id] = +e.target.value; SND.recipe = 'custom'; $('recipe').value = 'custom'; e.target.nextElementSibling.textContent = e.target.value + FX.find(f => f[0] === id)[5]; });
$('fx').addEventListener('change', soundChanged);

// ============================================================== examples (served next to the page)
(async () => {
  try {
    const r = await fetch('examples/examples.json'); if (!r.ok) return;
    const ex = await r.json();
    for (const [i, g] of ex.entries()) { const o = document.createElement('option'); o.value = i; o.textContent = g.name; $('examples').append(o); }
    $('examples').onchange = async () => {
      const g = ex[+$('examples').value]; $('examples').value = ''; if (!g) return;
      const files = [];
      for (const [i, f] of g.files.entries()) { status(`Downloading example ${i + 1}/${g.files.length}…`); progress(i / g.files.length); const b = await (await fetch('examples/' + f.split('/').map(encodeURIComponent).join('/'))).blob(); files.push(new File([b], f.split('/').pop())); }
      progress(0); addFiles(files);
    };
  } catch (e) { }
})();

$('bAud').onclick = () => $('inAud').click();
$('inAud').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (!f || !cur) return; cur.audioFile = f; cur._audio = null; cur._audioKind = null; $('useAudio').checked = true; saveUI(); stopPlay(); renderSide(); renderLib(); status(`Attached ${f.name} to ${cur.title}.`); };
$('bAudDel').onclick = () => { if (!cur) return; cur.audioFile = null; cur._audio = null; cur._audioKind = null; stopPlay(); renderSide(); renderLib(); };
$('audOff').onchange = () => { if (!cur) return; cur.audioOffset = +$('audOff').value || 0; stopPlay(); drawPreview(); };


// ============================================================== built-in library (generated songs and lessons)
function loadGen(entry) { const g = makeSong(entry, shapesFor); const s2 = songFromGen(g); s2.libId = entry.id; s2.entry = entry; return s2; }
function songFromGen(g) {
  const spb = 60 / g.bpm, PPQ = 480, sec = tk => tk / PPQ * spb;
  const song = { fileName: g.fileName, title: g.title, artist: g.artist, kind: 'gen', bars: [], sections: g.sections, tracks: [], bpm: g.bpm, key: g.key, lesson: g.lesson,
    presetChords: g.chords.map(bar => bar.map((n, i) => ({ beat: Math.floor(i * g.nb / bar.length), name: n }))), voice: g.voice || {} };
  for (let b = 0; b < g.chords.length; b++) song.bars.push({ t0: b * g.nb * spb, t1: (b + 1) * g.nb * spb, beats: g.nb, num: g.nb, den: 4 });
  for (const td of g.tracks) song.tracks.push({ name: td.name, kind: td.kind, tuning: td.tuning, isDemo: td.isDemo, chs: [td.ch], role: td.isDemo ? 'melody' : td.ch === 4 ? 'melody' : td.ch === 1 ? 'bass' : td.ch === 2 ? 'pad' : td.ch === 9 ? 'drums' : 'comp', notes: g.notes.filter(n => n.ch === td.ch).map(n => ({ t: sec(n.tick), d: Math.max(.04, sec(n.dur)), m: n.m, v: n.vel, s: n.s, f: n.f })) });
  const mf = new at.midi.MidiFile(); mf.division = PPQ; const tr = new at.midi.MidiTrack(); mf.tracks.push(tr);
  const ev = [new at.midi.TempoChangeEvent(0, Math.round(6e7 / g.bpm))];
  for (const c2 of g.channels) { ev.push(new at.midi.ProgramChangeEvent(0, 0, c2.ch, c2.prog)); ev.push(new at.midi.ControlChangeEvent(0, 0, c2.ch, 7, c2.vol)); ev.push(new at.midi.ControlChangeEvent(0, 0, c2.ch, 91, Math.min(127, c2.rev ?? 40))); }
  let end = 0;
  for (const n of g.notes) { ev.push(new at.midi.NoteOnEvent(0, n.tick, n.ch, n.m, clamp(Math.round(n.vel * 127), 1, 127))); ev.push(new at.midi.NoteOffEvent(0, n.tick + Math.max(1, n.dur), n.ch, n.m, 0)); end = Math.max(end, n.tick + n.dur); }
  ev.push(new at.midi.EndOfTrackEvent(0, end + PPQ * 4));
  ev.sort((a, b) => a.tick - b.tick); tr.events = ev;
  song.audioSrc = { type: 'gen', midi: mf };
  finishSong(song);
  song.keyInfo = g.keyInfo;
  return song;
}
const CAT_LABEL = { xmas: '240 Christmas carols (public domain)', pattern: '500 melodic patterns through scales', and: '500 Andalusian cadence songs', lesson: '500 scale lessons', blues: '500 blues progressions', bluegrass: '500 bluegrass progressions', jazz: '500 jazz progressions', interval: '500 interval lessons', chord: '500 chord lessons' };
const catOf = e => e.type === 'prog' ? e.cat : e.type === 'song' ? 'song:' + e.cat : e.type;
for (const c of ['pop', 'rock', 'funk', 'reggae', 'bossa', 'lofi', 'country', 'metal', 'cinematic', 'rumba']) { const e = CATALOG.find(x => x.type === 'song' && x.cat === c); CAT_LABEL['song:' + c] = `50 ${e.label} songs`; }
for (const [k, v] of Object.entries(CAT_LABEL)) { const o = document.createElement('option'); o.value = k; o.textContent = v; $('libCat').append(o); }
function shownCat() { const c = $('libCat').value, q = $('libQ').value.trim().toLowerCase().split(/\s+/).filter(Boolean); return CATALOG.filter(e => catOf(e) === c && q.every(w => e.search.includes(w))); }
function renderCat() {
  const list = shownCat();
  $('cat').innerHTML = list.slice(0, 500).map(e => `<li data-id="${e.id}">${e.n}. ${esc(e.title)}<small>${esc(e.sub)}</small></li>`).join('');
  $('catN').textContent = `${list.length} shown`;
}
$('libCat').onchange = renderCat; $('libQ').oninput = renderCat;
function addEntries(list) {
  for (const e of list) { if (songs.some(x => x.libId === e.id)) continue; const s = loadGen(e); s.id = songs.length; songs.push(s); }
  renderLib();
}
function openCat(en) { addEntries([en]); try { localStorage.setItem('ccs-last', en.id); } catch (e) { } select(songs.find(x => x.libId === en.id)); }
$('cat').addEventListener('click', e => { const li = e.target.closest('li'); if (li) openCat(CATALOG.find(x => x.id === li.dataset.id)); });
$('bCatAdd').onclick = async () => { const list = shownCat(); for (let i = 0; i < list.length; i += 25) { addEntries(list.slice(i, i + 25)); status(`Added ${Math.min(i + 25, list.length)} of ${list.length}…`); progress((i + 25) / list.length); await tick(); } progress(0); if (!cur && songs.length) select(songs[0]); status(`${list.length} items in the list. Use Export all to render them.`); };
renderCat();

// board settings
{
  const B = $('board'), save = () => { try { localStorage.setItem('ccs-board', JSON.stringify(BOARD)); } catch (e) { } drawPreview(); };
  const chk = (k, n) => `<label class="chk"><input type="checkbox" data-b="${k}" ${BOARD[k] ? 'checked' : ''}> ${n}</label>`;
  B.innerHTML = `<label class="chk" for="bTS">Text size <input type="range" id="bTS" min="0.8" max="1.8" step="0.05" value="${BOARD.textScale}" style="flex:1"> <b id="bTSv">${Math.round(BOARD.textScale * 100)}%</b></label>
    <div class="row"><label class="chk"><input type="checkbox" data-b="colors" ${BOARD.colors ? 'checked' : ''}> Own colours</label>
    <input type="color" id="bPaper" value="${BOARD.paper}" aria-label="Background colour"> <input type="color" id="bInk" value="${BOARD.ink}" aria-label="Text colour"> <input type="color" id="bAcc" value="${BOARD.accent}" aria-label="Highlight colour"></div>
    ${chk('film', 'Film effects (newsreel styles)')}
    <div class="row"><label for="bFrets">Frets</label><select id="bFrets"><option value="auto">Auto</option><option>12</option><option>15</option><option>17</option><option>22</option><option>24</option></select>
    <label for="bFL">Dots show</label><select id="bFL"><option value="fret">Fret numbers</option><option value="note">Note names</option></select></div>
    ${chk('inlays', 'Fret inlays')}${chk('tuning', 'Tuning names')}${chk('fretNums', 'Fret numbers under boards')}${chk('chordTag', 'Chord name on boards')}${chk('nextTag', 'Next chord on boards')}
    ${chk('beatDots', 'Beat dots')}${chk('underline', 'Bar progress line')}${chk('tones', 'Chord tones')}${chk('scaleText', 'Key and scale')}${chk('sectionHint', 'Next-section hint')}${chk('meter', 'Song progress bar')}
    <div class="row"><input type="text" id="bTitle" placeholder="Title (this song)" style="flex:1" aria-label="Title for this song"></div>
    <div class="row"><input type="text" id="bSub" placeholder="Subtitle (this song)" style="flex:1" aria-label="Subtitle for this song"></div>
    <div class="row"><button id="bBoardReset">Default board</button></div>`;
  $('bFrets').value = BOARD.frets; $('bFL').value = BOARD.fretLabels;
  B.addEventListener('change', e => { const k = e.target.dataset.b; if (k) { BOARD[k] = e.target.checked; save(); } });
  $('bTS').oninput = () => { BOARD.textScale = +$('bTS').value; $('bTSv').textContent = Math.round(BOARD.textScale * 100) + '%'; save(); };
  for (const [id, k] of [['bPaper', 'paper'], ['bInk', 'ink'], ['bAcc', 'accent']]) $(id).oninput = () => { BOARD[k] = $(id).value; save(); };
  $('bFrets').onchange = () => { BOARD.frets = $('bFrets').value; save(); };
  $('bFL').onchange = () => { BOARD.fretLabels = $('bFL').value; save(); };
  $('bTitle').oninput = () => { if (cur) { cur.titleOv = $('bTitle').value; drawPreview(); } };
  $('bSub').oninput = () => { if (cur) { cur.subOv = $('bSub').value; drawPreview(); } };
  $('bBoardReset').onclick = () => { Object.assign(BOARD, BOARD_DEF); try { localStorage.removeItem('ccs-board'); } catch (e) { } location.reload(); };
}

// ============================================================== transpose
const MAJS = [7, 2, 9, 4, 11, 6], MINS = [9, 4, 11, 6, 1, 8];
function transposeSong(s, t) {
  if (s.entry || s.custom) {
    let s2;
    if (s.custom) s2 = songFromGen(makeCustom({ ...s.custom, trans: t }, shapesFor));
    else { const e = s.entry, pc = ((e.pc + t) % 12 + 12) % 12, e2 = { ...e, pc, sharps: (e.minor ? MINS : MAJS).includes(pc) }; if (e.type === 'xmas') e2.sh = e.sh + t; s2 = songFromGen(makeSong(e2, shapesFor)); s2.libId = e.id; }
    Object.assign(s2, { entry: s.entry, custom: s.custom, baseTitle: s.baseTitle || s.title, id: s.id, trans: t });
    if (t) s2.title = `${s2.baseTitle} (transposed ${t > 0 ? '+' : ''}${t})`; else s2.title = s2.baseTitle;
    songs[s.id] = s2; return s2;
  }
  // imported MIDI / Guitar Pro: shift notes, frets and chords; the synth is transposed per channel
  const d = t - (s.trans || 0); if (!d) return s;
  for (const tr of s.tracks) if (tr.kind !== 'drums') for (const n of tr.notes) { n.m += d; if (n.f != null) { n.f += d; if (n.f < 0) n.f += 12; if (n.f > 24) n.f -= 12; } }
  const sharps = s.keyInfo.sharps;
  s.chords = s.chords.map(b => b.map(x => ({ ...x, name: x.name === 'N.C.' ? x.name : transposeChord(x.name, d, sharps) })));
  s.key = { pc: ((s.key.pc + d) % 12 + 12) % 12, minor: s.key.minor }; const ki = keyInfo(s.key); s.keyInfo = { ...ki, label: ki.label };
  s.trans = t; s._audio = null; s._audioKind = null;
  return s;
}
$('trans').innerHTML = Array.from({ length: 13 }, (_, i) => i - 6).map(v => `<option value="${v}" ${v === 0 ? 'selected' : ''}>${v > 0 ? '+' : ''}${v} semitone${Math.abs(v) === 1 ? '' : 's'}</option>`).join('');
$('trans').onchange = () => { if (!cur) return; stopPlay(); const s2 = transposeSong(cur, +$('trans').value); select(s2); };
$('bTransAll').onclick = async () => { stopPlay(); const t = +$('trans').value; for (let i = 0; i < songs.length; i++) { transposeSong(songs[i], t); if (i % 10 === 0) { status(`Transposing ${i + 1} of ${songs.length}…`); await tick(); } } status(`Transposed ${songs.length} songs by ${t}.`); if (cur) select(songs[cur.id]); };

// ============================================================== progression builder (a small DAW for chord progressions)
const NOTE_KEYS = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const BLD_DEF = () => ({ title: 'My progression', pc: 9, minor: true, band: 'rumba', bpm: 110, sections: [{ name: 'Intro', bars: ['Am', 'G', 'F', 'E'], reps: 1, sparse: true, melody: false }, { name: 'Verse', bars: ['Am', 'G', 'F', 'E7'], reps: 2, melody: true, sparse: false }, { name: 'Chorus', bars: ['F', 'G', 'Am', 'Am'], reps: 2, melody: true, sparse: false }] });
let BLD = BLD_DEF(), MYP = {}, focusCell = null;
try { BLD = JSON.parse(localStorage.getItem('ccs-builder')) || BLD; MYP = JSON.parse(localStorage.getItem('ccs-myprogs') || '{}'); } catch (e) { }
const saveB = () => { try { localStorage.setItem('ccs-builder', JSON.stringify(BLD)); localStorage.setItem('ccs-myprogs', JSON.stringify(MYP)); } catch (e) { } };
$('bKey').innerHTML = NOTE_KEYS.map((k, i) => `<option value="${i}">${k}</option>`).join('');
$('bBand').innerHTML = BAND_LIST.map(b => `<option value="${b.id}">${esc(b.name)}${b.nb === 3 ? ' (3/4)' : ''}</option>`).join('');
function renderMy() { $('bMy').innerHTML = '<option value="">My progressions…</option>' + Object.keys(MYP).sort().map(k => `<option>${esc(k)}</option>`).join(''); }
function renderBuilder() {
  $('bTitleB').value = BLD.title; $('bKey').value = BLD.pc; $('bMode').value = BLD.minor ? 'minor' : 'major'; $('bBand').value = BLD.band; $('bBpm').value = BLD.bpm;
  const sharps = (BLD.minor ? MINS : MAJS).includes(BLD.pc);
  $('palette').innerHTML = diatonic(BLD.pc, BLD.minor, sharps).map(c => `<button data-ch="${esc(c)}">${esc(niceName(c))}</button>`).join('') + '<button data-ch="">Clear bar</button>';
  $('lanes').innerHTML = BLD.sections.map((sec, i) => `<div class="lane" data-s="${i}">
    <div class="lhead"><input type="text" value="${esc(sec.name)}" data-f="name" aria-label="Section name">
      <label>×<input type="number" min="1" max="16" value="${sec.reps}" data-f="reps" aria-label="Repeats"></label>
      <label><input type="checkbox" data-f="melody" ${sec.melody ? 'checked' : ''}> Melody</label>
      <label><input type="checkbox" data-f="sparse" ${sec.sparse ? 'checked' : ''}> Sparse</label>
      <span class="lbtns"><button data-a="up" aria-label="Move up">↑</button><button data-a="dup">Duplicate</button><button data-a="del">Delete</button></span></div>
    <div class="cells">${sec.bars.map((b, j) => `<input class="cell" type="text" value="${esc(b)}" data-b="${j}" aria-label="Bar ${j + 1}" placeholder="—">`).join('')}<button data-a="addbar">+ bar</button><button data-a="delbar">− bar</button></div></div>`).join('');
  saveB();
}
renderMy(); renderBuilder();
$('lanes').addEventListener('focusin', e => { if (e.target.classList.contains('cell')) focusCell = [+e.target.closest('.lane').dataset.s, +e.target.dataset.b]; });
$('lanes').addEventListener('input', e => {
  const ln = e.target.closest('.lane'); if (!ln) return; const sec = BLD.sections[+ln.dataset.s];
  if (e.target.classList.contains('cell')) sec.bars[+e.target.dataset.b] = e.target.value;
  else if (e.target.dataset.f === 'name') sec.name = e.target.value;
  else if (e.target.dataset.f === 'reps') sec.reps = Math.max(1, Math.min(16, +e.target.value || 1));
  else if (e.target.dataset.f) sec[e.target.dataset.f] = e.target.checked;
  saveB();
});
$('lanes').addEventListener('change', e => { if (e.target.type === 'checkbox') { const sec = BLD.sections[+e.target.closest('.lane').dataset.s]; sec[e.target.dataset.f] = e.target.checked; saveB(); } });
$('lanes').addEventListener('click', e => {
  const a = e.target.dataset.a; if (!a) return; const i = +e.target.closest('.lane').dataset.s, sec = BLD.sections[i];
  if (a === 'addbar') sec.bars.push(sec.bars.at(-1) || ''); else if (a === 'delbar' && sec.bars.length > 1) sec.bars.pop();
  else if (a === 'del') BLD.sections.splice(i, 1); else if (a === 'dup') BLD.sections.splice(i + 1, 0, JSON.parse(JSON.stringify(sec)));
  else if (a === 'up' && i > 0) [BLD.sections[i - 1], BLD.sections[i]] = [BLD.sections[i], BLD.sections[i - 1]];
  renderBuilder();
});
$('palette').addEventListener('click', e => {
  const c = e.target.dataset.ch; if (c == null) return;
  if (!focusCell) focusCell = [0, 0];
  const [si, bi] = focusCell, sec = BLD.sections[si]; if (!sec) return;
  const cur2 = (sec.bars[bi] || '').trim().split(/\s+/).filter(Boolean);
  sec.bars[bi] = c === '' ? '' : (cur2.length >= 2 ? c : [...cur2, c].join(' '));
  if (c !== '' && cur2.length >= 1) { if (bi + 1 >= sec.bars.length) sec.bars.push(''); focusCell = [si, bi + 1]; }
  renderBuilder(); const el = document.querySelector(`.lane[data-s="${focusCell[0]}"] .cell[data-b="${focusCell[1]}"]`); el?.focus();
});
$('bTitleB').oninput = () => { BLD.title = $('bTitleB').value; saveB(); };
$('bKey').onchange = () => { const old = BLD.pc, nw = +$('bKey').value, d = nw - old, sharps = (BLD.minor ? MINS : MAJS).includes(nw); BLD.sections.forEach(sec => { sec.bars = sec.bars.map(b => b.trim().split(/\s+/).filter(Boolean).map(c => parseChord(c) ? transposeChord(c, d, sharps) : c).join(' ')); }); BLD.pc = nw; renderBuilder(); };
$('bMode').onchange = () => { BLD.minor = $('bMode').value === 'minor'; renderBuilder(); };
$('bBand').onchange = () => { BLD.band = $('bBand').value; saveB(); };
$('bBpm').onchange = () => { BLD.bpm = Math.max(40, Math.min(240, +$('bBpm').value || 100)); saveB(); };
$('bAddSec').onclick = () => { BLD.sections.push({ name: 'Section ' + (BLD.sections.length + 1), bars: ['', '', '', ''], reps: 1, melody: true, sparse: false }); renderBuilder(); };
$('bNew').onclick = () => { BLD = BLD_DEF(); renderBuilder(); };
$('bBuild').onclick = () => {
  const bad = []; BLD.sections.forEach(sec => sec.bars.forEach((b, j) => b.trim().split(/\s+/).filter(Boolean).forEach(c => { if (!parseChord(c)) bad.push(`${sec.name} bar ${j + 1}: "${c}"`); })));
  if (bad.length) { status('Unknown chord name(s): ' + bad.slice(0, 4).join(', ') + '. Use names like C, Am, G7, Fmaj7, Bm7b5, Dsus4.'); return; }
  try {
    const d = JSON.parse(JSON.stringify(BLD)), s2 = songFromGen(makeCustom(d, shapesFor));
    s2.custom = d; s2.baseTitle = s2.title; s2.id = songs.length; songs.push(s2); renderLib(); select(s2); status(`Built "${s2.title}". Press Play, or Export MP4.`);
    $('view').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (e) { status('Could not build: ' + e.message); }
};
$('bSaveMy').onclick = () => { const n = (BLD.title || 'My progression').trim(); MYP[n] = JSON.parse(JSON.stringify(BLD)); saveB(); renderMy(); $('bMy').value = n; status(`Saved "${n}" in this browser.`); };
$('bMy').onchange = () => { const n = $('bMy').value; if (n && MYP[n]) { BLD = JSON.parse(JSON.stringify(MYP[n])); renderBuilder(); } };
$('bDelMy').onclick = () => { const n = $('bMy').value; if (n && MYP[n]) { delete MYP[n]; saveB(); renderMy(); status(`Deleted "${n}".`); } };
$('bExportJ').onclick = async () => { const data = JSON.stringify({ app: 'chord-chart-studio', progressions: Object.keys(MYP).length ? MYP : { [BLD.title]: BLD } }, null, 1); try { await saveFile('my-progressions.json', new Blob([data], { type: 'application/json' })); } catch (e) { status('Export failed: ' + (e.message || e.code)); } };
$('bImportJ').onclick = () => $('inJ').click();
$('inJ').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const j = JSON.parse(await f.text()); const P = j.progressions || { [j.title || 'Imported']: j }; Object.assign(MYP, P); saveB(); renderMy(); const first = Object.keys(P)[0]; BLD = JSON.parse(JSON.stringify(P[first])); renderBuilder(); status(`Imported ${Object.keys(P).length} progression(s).`); } catch (x) { status('That file is not a progressions JSON.'); } };

// reset all (two clicks: the page cannot show confirm dialogs)
{ let armed = 0; $('bReset2').onclick = () => {
    if (Date.now() - armed > 4000) { armed = Date.now(); $('bReset2').textContent = 'Click again to reset'; setTimeout(() => { $('bReset2').textContent = 'Reset all'; }, 4000); return; }
    stopPlay(); try { for (const k of Object.keys(localStorage)) if (k.startsWith('ccs-')) localStorage.removeItem(k); } catch (e) { }
    location.reload();
  }; }

// fonts, then a first frame
await ensureFonts($('style').value);
// the practice deck under the picture (../practice-deck/kit.js), and a chart on it from the start
{
  const made = new WeakMap(), deckSong = () => { const s = cur; if (!s || !s.bars.length) return null; const h = made.get(s), key = s.chords.map(b => b.map(x => x.name).join()).join('|') ; if (h && h.key === key) return h.v;
    const v = { id: s.title, title: s.title, dur: s.end, key: s.key ? { root: s.key.pc ?? 0, minor: !!s.key.minor } : null, sections: s.sections.map(x => ({ t: s.bars[x.bar].t0, name: x.name || '' })), bars: s.bars.map((b, i) => ({ t: b.t0, e: b.t1, n: b.beats, chords: (s.chords[i] || [{ beat: 0, name: 'N.C.' }]).map(x => ({ t: b.t0 + (b.t1 - b.t0) * x.beat / b.beats, name: x.name })) })), melody: Practice.tune(s.tracks.map(t => ({ name: t.role === 'melody' ? 'melody' : t.name, drums: t.kind === 'drums', bass: t.kind === 'bass', notes: t.notes }))) }; made.set(s, { key, v }); return v; };
  let memo = null, at = 0; const songNow = () => { const n = performance.now(); if (n - at > 400 || memo?.s !== cur) { memo = { s: cur, v: deckSong() }; at = n; } return memo.v; };
  const lead = () => timeline(cur, $('ident').checked).lead, tryPlay = () => startPlay().catch(e => { console.error(e); status('Playback failed: ' + (e.message || e)); });
  const hop = d => { const L = shownCat(), i = L.findIndex(e => e.id === cur?.libId), was = !!playing; openCat(L[(i + d + L.length) % L.length]); if (was) tryPlay(); }, looks = () => [...$('style').options].map(o => o.value);
  Practice.attach({ id: 'chord-charts', pic: $('view'), song: songNow, pos: () => cur ? previewT - lead() : 0, playing: () => !!playing, busy: () => startPlay.busy, play: tryPlay, pause: stopPlay, seek: t => { const was = !!playing || startPlay.busy; stopPlay(); previewT = t + lead(); drawPreview(); if (was) tryPlay(); }, next: () => hop(1), prev: () => hop(-1), look: d => { const K = looks(), s = $('style'); s.value = K[(K.indexOf(s.value) + d + K.length) % K.length]; s.dispatchEvent(new Event('change')); } });
  addEventListener('keydown', e => { if (e.code === 'Space' && !/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName)) { e.preventDefault(); Practice.deck.toggle(); } });
  let last = null; try { last = localStorage.getItem('ccs-last'); } catch (e) { } const first = CATALOG.find(e => e.id === last) || CATALOG.find(e => catOf(e) === 'jazz'); $('libCat').value = catOf(first); renderCat(); openCat(first); previewT = lead() + cur.bars[0].t0 + .5; drawPreview(); status('');
}
window.__ccs = { addFiles, songs, exportSong, render, opts, select, loadGen, addEntries, CATALOG, get cur() { return cur; } };