// Song analysis shared by the browser app and the Node test: bars, sections, track roles, chords, key,
// melody line (the higher arpeggiated line), bass line and keys part. Input: a @tonejs/midi Midi object.

export const NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
export const QUAL = {
  '7': [0, 4, 7, 10], '9': [0, 4, 7, 10, 2], 'm7': [0, 3, 7, 10], 'm9': [0, 3, 7, 10, 2], '': [0, 4, 7], 'm': [0, 3, 7],
  'maj7': [0, 4, 7, 11], '6': [0, 4, 7, 9], 'dim7': [0, 3, 6, 9], 'm7b5': [0, 3, 6, 10], '13': [0, 4, 7, 10, 9],
  'm6': [0, 3, 7, 9], 'sus2': [0, 2, 7], 'sus4': [0, 5, 7], 'aug': [0, 4, 8], 'add9': [0, 4, 7, 2], '5': [0, 7], 'mmaj7': [0, 3, 7, 11], 'dim': [0, 3, 6]
};
const QPRIOR = { '7': .08, '': .06, 'm7': .06, 'm': .04, '9': -.02, 'm9': -.03, 'maj7': -.1, '6': -.14, 'dim7': -.12, 'm7b5': -.12, '13': -.16, m6: -.3, sus2: -.4, sus4: -.4, aug: -.4, add9: -.4, '5': -.6, mmaj7: -.4, dim: -.3 };
// colour tones that must be clearly present before a richer chord name is used
const EXT = { '9': 2, 'm9': 2, '13': 9, '6': 9, 'maj7': 11 };

export function roleOf(t) {
  const p = t.instrument.number, ch = t.channel;
  if (ch === 9 || t.instrument.percussion) return 'drums';
  if (p >= 32 && p <= 39 || p === 58 || p === 43) return 'bass';
  if (p <= 7 || (p >= 16 && p <= 21) || p === 23) return 'keys';
  if (p >= 24 && p <= 31 || p === 105 || p === 104 || p === 106) return 'guitar';
  if (p >= 40 && p <= 55) return 'strings';
  if (p >= 56 && p <= 79 || p === 22) return 'horn';
  return 'other';
}

export function chordName(root, q) { return NAMES[root] + q; }
export function parseChord(ch) {
  const m = /^([A-G][b#]?)(.*)$/.exec(ch); if (!m) return null;
  const map = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
  return { root: map[m[1]], q: m[2] in QUAL ? m[2] : '7', name: ch };
}

function scoreChord(w, bassPc, r, q) {
  const tot = w.reduce((a, b) => a + b, 0) || 1, mx = Math.max(...w) || 1;
  const iv = QUAL[q]; const inT = new Array(12).fill(false); iv.forEach(i => inT[(r + i) % 12] = true);
  let s = 0; for (let pc = 0; pc < 12; pc++) s += inT[pc] ? w[pc] : -1.1 * w[pc];
  s /= tot;
  const core = iv.filter(i => i !== EXT[q]);
  s -= .25 * core.filter(i => w[(r + i) % 12] < mx * .08).length;          // chord tones that never sound
  if (EXT[q] !== undefined && w[(r + EXT[q]) % 12] < mx * ({ '6': .7, '13': .7, '9': .45, 'm9': .45, 'maj7': .5 })[q]) s -= 1;      // colour tone too faint to name
  if (r === bassPc) s += .35;
  return s + QPRIOR[q];
}
function bestChord(w, bassPc) {
  let best = null;
  for (let r = 0; r < 12; r++) for (const q in QUAL) { const s = scoreChord(w, bassPc, r, q); if (!best || s > best.s) best = { s, root: r, q }; }
  return best;
}

export function analyse(midi, opts = {}) {
  const H = midi.header; const ppq = H.ppq;
  const tracks = midi.tracks.filter(t => t.notes.length);
  const end = Math.max(...tracks.map(t => t.notes.length ? t.notes[t.notes.length - 1].time + t.notes[t.notes.length - 1].duration : 0));
  // bars from the time-signature map
  const ts = (H.timeSignatures.length ? H.timeSignatures : [{ ticks: 0, timeSignature: [4, 4] }]).slice().sort((a, b) => a.ticks - b.ticks);
  const endTicks = H.secondsToTicks(end) + 1;
  const bars = []; let tk = 0, k = 0;
  while (tk < endTicks - ppq * .25) {
    while (k + 1 < ts.length && ts[k + 1].ticks <= tk) k++;
    const [num, den] = ts[k].timeSignature; const len = ppq * 4 * num / den;
    const compound = den === 8 && num % 3 === 0;
    const nBeats = compound ? num / 3 : num;
    bars.push({ tick0: tk, tick1: tk + len, num, den, nBeats });
    tk += len;
  }
  for (const b of bars) {
    b.t0 = H.ticksToSeconds(b.tick0); b.t1 = H.ticksToSeconds(b.tick1);
    b.beats = Array.from({ length: b.nBeats }, (_, j) => H.ticksToSeconds(b.tick0 + (b.tick1 - b.tick0) * j / b.nBeats));
  }
  // drop a trailing bar that only holds a ring-out of the previous one
  while (bars.length > 1) {
    const b = bars[bars.length - 1];
    const starts = tracks.some(t => t.notes.some(n => n.time >= b.t0 - .02 && n.time < b.t1 - .02));
    if (starts) break; bars.pop();
  }
  // sections
  let marks = (opts.sections || (H.meta || []).filter(m => m.type === 'marker').map(m => ({ text: m.text, ticks: m.ticks })))
    .filter(m => m.text && m.text.trim()).sort((a, b) => a.ticks - b.ticks);
  if (marks.length && marks[0].ticks > 0) marks.unshift({ text: 'Intro', ticks: 0 });
  // roles
  const roles = tracks.map(t => ({ t, role: roleOf(t) }));
  const pitched = roles.filter(r => r.role !== 'drums');
  const bassT = (roles.find(r => r.role === 'bass') || {}).t ||
    pitched.map(r => r.t).sort((a, b) => mean(a.notes.map(n => n.midi)) - mean(b.notes.map(n => n.midi)))
      .find(t => mean(t.notes.map(n => n.midi)) < 50);
  // chords: one per bar, split in half only when the harmony clearly moves
  // bucket every pitched note into the bars it sounds in, so long songs analyse quickly
  const bucket = bars.map(() => []);
  const barAt = t => { let lo = 0, hi = bars.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (bars[m].t0 <= t) lo = m; else hi = m - 1; } return lo; };
  for (const { t } of pitched) {
    const isBass = t === bassT;
    for (const n of t.notes) { const i0 = barAt(n.time), i1 = barAt(n.time + n.duration - 1e-4); for (let i = i0; i <= i1 && i < bars.length; i++) bucket[i].push([n, isBass]); }
  }
  let curBar = 0;
  const weigh = (s0, s1) => {
    const w = new Array(12).fill(0); let bassPc = -1, bt = 1e9; const cap = (s1 - s0) * .5;
    for (const [n, isBass] of bucket[curBar]) {
      const a = Math.max(n.time, s0), e = Math.min(n.time + n.duration, s1);
      if (e <= a) continue;
      w[n.midi % 12] += Math.min(e - a, cap) * (n.velocity + .2) * (isBass ? 1.4 : 1) * (n.time >= s0 - .03 ? 1 : .5);
      if (isBass && n.time >= s0 - .05 && n.time < bt) { bt = n.time; bassPc = n.midi % 12; }
    }
    return { w, bassPc };
  };
  for (const b of bars) {
    curBar = bars.indexOf(b);
    const W = weigh(b.t0, b.t1), whole = bestChord(W.w, W.bassPc);
    b.chords = [{ t: b.t0, ch: chordName(whole.root, whole.q) }];
    if (b.nBeats >= 4) {
      const mid = (b.t0 + b.t1) / 2, h = [weigh(b.t0, mid), weigh(mid, b.t1)];
      const best = h.map(x => bestChord(x.w, x.bassPc));
      const keep = h.map((x, j) => scoreChord(x.w, x.bassPc, whole.root, whole.q) >= best[j].s - .3);
      const rootsDiffer = best[0].root !== best[1].root && h[1].bassPc === best[1].root && h[0].bassPc === best[0].root;
      const cover = h.map(x => { const tot = x.w.reduce((p, q) => p + q, 0) || 1; const ok = new Set([...QUAL[whole.q], 9, 2].map(i => (whole.root + i) % 12));
        return x.w.reduce((p, q, pc) => p + (ok.has(pc) ? q : 0), 0) / tot; });
      const explained = cover[0] > .72 && cover[1] > .72;
      if (rootsDiffer && !(keep[0] && keep[1]) && !explained) b.chords = best.map((x, j) => ({ t: j ? mid : b.t0, ch: chordName(x.root, x.q) }));
    }
  }
  if (opts.barChords) bars.forEach((b, i) => { const c = opts.barChords[i]; if (c) b.chords = c.map(x => ({ t: b.t0 + (b.t1 - b.t0) * x.frac, ch: x.ch })); });
  // key: the final chord's root (blues and most pop end on the tonic)
  const dur = {}; const body = bars.length > 2 ? bars.slice(0, -1) : bars;
  for (const b of body) b.chords.forEach((c, j) => { const p = parseChord(c.ch); const d = (b.t1 - b.t0) / b.chords.length; dur[p.root] = (dur[p.root] || 0) + d; });
  const last = parseChord(bars[bars.length - 1].chords[0].ch).root;
  const tonic = dur[last] >= Math.max(...Object.values(dur)) * .6 ? last : +Object.entries(dur).sort((a, b) => b[1] - a[1])[0][0];
  let mn = 0, mj = 0;
  for (const b of body) for (const c of b.chords) { const p = parseChord(c.ch); if (p.root === tonic) (p.q.startsWith('m') && !p.q.startsWith('maj') ? mn++ : mj++); }
  const key = opts.key || { root: tonic, minor: mn > mj };
  // sections onto bars
  let si = -1;
  for (const b of bars) {
    while (si + 1 < marks.length && marks[si + 1].ticks <= b.tick0 + 1) si++;
    b.sec = si >= 0 ? marks[si].text : '';
  }
  // label the last single bar "End" when it follows a section and holds one chord
  if (!opts.barChords && marks.length && bars.length > 1 && bars[bars.length - 1].sec === bars[bars.length - 2].sec) {
    const sec = bars.filter(b => b.sec === bars[bars.length - 1].sec);
    if (sec.length % 4 === 1) bars[bars.length - 1].sec = 'End';
  }
  if (!marks.length) {       // no markers: group bars in twelves (blues) or eights
    const form = guessForm(bars);
    bars.forEach((b, i) => b.sec = `Chorus ${Math.floor(i / form) + 1}`);
  }
  // bar index within section
  let cur = null, list = [];
  const groups = [];
  for (const b of bars) { if (b.sec !== cur) { cur = b.sec; list = []; groups.push(list); } list.push(b); }
  for (const g of groups) g.forEach((b, i) => { b.i = i; b.n = g.length; });
  // melody: the most single-note (arpeggiated) part; otherwise the top voice of the highest part
  const cand = pitched.filter(r => r.t !== bassT).map(r => r.t);
  let melT = null;
  if (cand.length) {
    const sc = cand.map(t => ({ t, mono: monoRatio(t), hi: mean(t.notes.map(n => n.midi)) }));
    const m = sc.reduce((a, b) => b.mono > a.mono ? b : a);
    melT = m.mono >= .5 ? m.t : sc.reduce((a, b) => b.hi > a.hi ? b : a).t;
  }
  const melody = melT ? topVoice(melT.notes) : [];
  const keysT = (roles.find(r => r.role === 'keys') || {}).t || null;
  return {
    title: opts.title || midi.name || 'Untitled', bars, key, end: bars[bars.length - 1].t1,
    tempo: Math.round(H.tempos.length ? H.tempos[0].bpm : 120), meter: `${bars[0].num}/${bars[0].den}`,
    bass: bassT ? bassT.notes.map(n => ({ time: n.time, end: n.time + n.duration, midi: n.midi })) : [],
    melody, melodyFrom: melT ? melT.name : '', keys: keysT ? keysT.notes.map(n => ({ time: n.time, end: n.time + n.duration, midi: n.midi })) : [],
    keysName: keysT ? keysT.name : '', tracks: roles.map(r => ({ name: r.t.name, role: r.role, program: r.t.instrument.number, n: r.t.notes.length }))
  };
}

function guessForm(bars) {
  const seq = bars.map(b => b.chords.map(c => c.ch).join(' '));
  for (const f of [12, 8, 16]) {
    let same = 0, tot = 0;
    for (let i = f; i < seq.length; i++) { tot++; if (seq[i] === seq[i - f]) same++; }
    if (tot && same / tot > .6) return f;
  }
  return 12;
}
function mean(a) { return a.reduce((x, y) => x + y, 0) / Math.max(1, a.length); }
function monoRatio(t) {
  const st = t.notes.map(n => n.time).sort((a, b) => a - b); let c = 0;
  for (let k = 0; k < st.length; k++) if ((k === 0 || st[k] - st[k - 1] > .03) && (k === st.length - 1 || st[k + 1] - st[k] > .03)) c++;
  return c / Math.max(1, st.length);
}
function topVoice(notes) {
  const ns = notes.slice().sort((a, b) => a.time - b.time || b.midi - a.midi); const top = [];
  for (const n of ns) { if (top.length && n.time - top[top.length - 1].time < .03) continue; top.push({ time: n.time, end: n.time + n.duration, midi: n.midi }); }
  for (let k = 0; k < top.length - 1; k++) top[k].end = Math.min(top[k].end, top[k + 1].time);
  return top;
}
