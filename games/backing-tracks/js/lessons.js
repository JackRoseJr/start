// 1,500 guitar lessons, each with its own backing track and an exercise line on the fretboard:
// 500 scale lessons (25 scale-over-groove topics × 5 positions × 4 exercises),
// 500 interval lessons (13 intervals × 4 ways to play them × keys),
// 500 chord lessons (16 chord types × 8 voicing families × keys). Same catalogue every time.
import { rng, noteName, GENRES } from './demos.js';
import { QUAL } from './analysis.js';

const TUN = [40, 45, 50, 55, 59, 64];
const SC = { minPent: [0, 3, 5, 7, 10], majPent: [0, 2, 4, 7, 9], blues: [0, 3, 5, 6, 7, 10], mixolydian: [0, 2, 4, 5, 7, 9, 10], dorian: [0, 2, 3, 5, 7, 9, 10],
  aeolian: [0, 2, 3, 5, 7, 8, 10], ionian: [0, 2, 4, 5, 7, 9, 11], harmMinor: [0, 2, 3, 5, 7, 8, 11], phrygDom: [0, 1, 4, 5, 7, 8, 10], lydian: [0, 2, 4, 6, 7, 9, 11],
  phrygian: [0, 1, 3, 5, 7, 8, 10], melMinor: [0, 2, 3, 5, 7, 9, 11] };
const SC_NAME = { minPent: 'minor pentatonic', majPent: 'major pentatonic', blues: 'blues scale', mixolydian: 'Mixolydian', dorian: 'Dorian', aeolian: 'natural minor (Aeolian)', ionian: 'major scale (Ionian)',
  harmMinor: 'harmonic minor', phrygDom: 'Phrygian dominant', lydian: 'Lydian', phrygian: 'Phrygian', melMinor: 'melodic minor', chordTones: 'chord tones (arpeggios)' };
// [scale, groove, minor?, progression override, level, what it teaches]
const TOPICS = [
  ['minPent', 'minor-blues', 1, null, 1, 'the most-used soloing shape in blues and rock'],
  ['minPent', 'hard-rock', 1, null, 1, 'riff-friendly minor pentatonic over a driving rock groove'],
  ['blues', 'blues-shuffle', 0, null, 1, 'the blue note (b5) over a 12-bar shuffle'],
  ['majPent', 'country', 0, null, 1, 'bright, open major-pentatonic lines over country changes'],
  ['majPent', 'pop', 0, null, 1, 'singable melodies over a four-chord pop loop'],
  ['blues', 'slow-blues', 0, null, 1, 'slow, expressive phrasing over a 12/8 slow blues'],
  ['minPent', 'funk', 1, '1:m7|1:m7|4:7|4:7|1:m7|1:m7|4:7|4:7', 2, 'short, rhythmic pentatonic stabs over a funk vamp'],
  ['majPent', 'bluegrass', 0, null, 2, 'fiddle-style major pentatonic runs at bluegrass tempo'],
  ['mixolydian', 'mixolydian-jam', 0, null, 2, 'the b7 colour over a I-bVII-IV jam'],
  ['mixolydian', 'southern-rock', 0, null, 2, 'Mixolydian melodies over southern rock'],
  ['dorian', 'dorian-groove', 1, null, 2, 'the bright 6th of Dorian over a minor groove'],
  ['dorian', 'funk', 1, '1:m7|1:m7|4:7|4:7|1:m7|1:m7|4:7|4:7', 2, 'Dorian over a i7-IV7 funk vamp'],
  ['aeolian', 'minor-pop', 1, null, 2, 'natural minor over a minor pop progression'],
  ['ionian', 'pop-ballad', 0, null, 2, 'the full major scale over a ballad'],
  ['minPent', 'reggae', 1, '1:m|4:m|1:m|4:m|1:m|4:m|5:m|1:m', 2, 'laid-back minor pentatonic over a one-drop'],
  ['ionian', 'gospel', 0, null, 3, 'major-scale lines over a 6/8 gospel groove'],
  ['harmMinor', 'harmonic-minor', 1, null, 3, 'the raised 7th that pulls back to the root'],
  ['phrygDom', 'flamenco-rock', 1, '1:m|b7:|b6:|5:|1:m|b7:|b6:|5:', 3, 'the Spanish sound over the V chord (Phrygian dominant)'],
  ['phrygian', 'metal', 1, '1:m|b2:|1:m|b2:|1:m|b7:|b2:|1:m', 3, 'the dark b2 of Phrygian over a metal riff'],
  ['lydian', 'lydian-dream', 0, null, 3, 'the floating #4 of Lydian'],
  ['melMinor', 'minor-jazz', 1, null, 3, 'melodic minor over a minor jazz vamp'],
  ['chordTones', 'jazz-ii-v', 0, null, 3, 'landing on chord tones through ii-V-I changes'],
  ['mixolydian', 'jazz-blues', 0, null, 3, 'Mixolydian per chord over jazz blues'],
  ['majPent', 'soul', 0, null, 2, 'sweet major-pentatonic fills over soul changes'],
  ['dorian', 'lofi', 1, '2:m7|5:7|1:maj7|6:m7|2:m7|5:7|1:maj7|1:maj7', 3, 'Dorian on the ii chord of a lo-fi progression']
];
const EXERCISES = [['run', 'up and down the position'], ['threes', 'groups of three'], ['targets', 'target chord tones on every change'], ['call', 'call and response licks']];
const LEVEL = ['', 'Beginner', 'Intermediate', 'Advanced'];
const KEYSEQ_MAJ = [9, 4, 7, 2, 0, 5, 10, 11], KEYSEQ_MIN = [9, 4, 2, 7, 11, 0, 5, 6];

// all notes of a scale inside a five-fret window, low to high, as {midi, string, fret}
function positionNotes(pcs, f0) {
  const out = [];
  for (let s = 0; s < 6; s++) {
    const row = []; for (let f = Math.max(0, f0 - 1); f <= f0 + 4; f++) if (pcs.has((TUN[s] + f) % 12)) row.push(f);
    const keep = row.filter(f => f >= f0 || row.length > 3 || (f === f0 - 1 && !row.includes(f0 + 4)));
    for (const f of keep.slice(0, 3)) out.push({ midi: TUN[s] + f, string: s, fret: f });
  }
  return out.sort((a, b) => a.midi - b.midi).filter((n, i, a) => !i || n.midi !== a[i - 1].midi);
}
function positionStart(root, iv, p) { let f = (root + iv[p % iv.length] - 4 + 24) % 12; if (f > 10) f -= 12; return Math.max(0, f); }

export const SCALE_LESSONS = []; {
  let n = 0;
  TOPICS.forEach((tp, ti) => { for (let pos = 0; pos < 5; pos++) EXERCISES.forEach(([ex, exName], ei) => {
    const [sc, genre, minor, prog, lvl, why] = tp, g = GENRES.find(x => x.id === genre);
    const key = (minor ? KEYSEQ_MIN : KEYSEQ_MAJ)[(ti * 3 + pos * 2 + ei) % 8];
    const bpm = Math.round(g.bpm[0] + (g.bpm[1] - g.bpm[0]) * (.15 + .2 * ei / 3));
    const kname = noteName(key, key, !!minor);
    n++; SCALE_LESSONS.push({ n, lib: 'scales', sc, genre, key, minor, prog, bpm, pos, ex, level: lvl + (pos > 2 ? (lvl < 3 ? 1 : 0) : 0), why,
      genreName: g.name, title: `Scale ${String(n).padStart(3, '0')} · ${kname} ${SC_NAME[sc]}, position ${pos + 1} · ${exName} · ${g.name}` });
  }); });
}

const IVL = [[1, 'minor 2nd'], [2, 'major 2nd'], [3, 'minor 3rd'], [4, 'major 3rd'], [5, 'perfect 4th'], [6, 'tritone'], [7, 'perfect 5th'], [8, 'minor 6th'], [9, 'major 6th'], [10, 'minor 7th'], [11, 'major 7th'], [12, 'octave'], [14, 'major 9th']];
const WAYS = [['same', 'on one string'], ['adjacent', 'across neighbouring strings'], ['skip', 'skipping a string'], ['double', 'as a double stop']];
const IVL_GROOVES = ['pop-ballad', 'lofi', 'soul', 'folk-waltz', 'country', 'minor-pop', 'dorian-groove', 'bossa-nova'];
export const INTERVAL_LESSONS = []; {
  for (let i = 0; i < 500; i++) {
    const [iv, ivName] = IVL[i % IVL.length], [way, wayName] = WAYS[Math.floor(i / IVL.length) % WAYS.length];
    const genre = IVL_GROOVES[Math.floor(i / (IVL.length * WAYS.length)) % IVL_GROOVES.length], g = GENRES.find(x => x.id === genre);
    const minor = !!g.minor, key = (minor ? KEYSEQ_MIN : KEYSEQ_MAJ)[(i * 5) % 8], bpm = Math.round(g.bpm[0] + (g.bpm[1] - g.bpm[0]) * .25);
    const lvl = iv <= 7 && way !== 'skip' ? 1 : iv <= 12 ? 2 : 3;
    INTERVAL_LESSONS.push({ n: i + 1, lib: 'intervals', iv, ivName, way, genre, key, minor, bpm, level: lvl, genreName: g.name,
      title: `Interval ${String(i + 1).padStart(3, '0')} · ${ivName} ${wayName} · ${noteName(key, key, minor)}${minor ? ' minor' : ''} · ${g.name}` });
  }
}

const CHORDS = [['', 'major'], ['m', 'minor'], ['7', 'dominant 7th'], ['m7', 'minor 7th'], ['maj7', 'major 7th'], ['6', 'major 6th'], ['m6', 'minor 6th'], ['9', 'dominant 9th'],
  ['sus2', 'suspended 2nd'], ['sus4', 'suspended 4th'], ['dim7', 'diminished 7th'], ['m7b5', 'half-diminished'], ['aug', 'augmented'], ['add9', 'add 9'], ['13', 'dominant 13th'], ['5', 'power chord']];
// voicing families: strings used (low E = 0), root string, name
const VOICE = [[[0, 1, 2, 3, 4, 5], 0, 'E-shape (root on the 6th string)'], [[1, 2, 3, 4, 5], 1, 'A-shape (root on the 5th string)'], [[2, 3, 4, 5], 2, 'D-shape (root on the 4th string)'],
  [[3, 4, 5], 3, 'triad on the top three strings'], [[2, 3, 4], 2, 'triad on strings 4-3-2'], [[1, 2, 3], 1, 'triad on strings 5-4-3'], [[1, 2, 3, 4], 1, 'drop-2 on the middle strings'], [[0, 2, 3], 0, 'shell voicing (root-3rd-7th)']];
const CH_GROOVE = { '': 'pop', m: 'minor-pop', '7': 'blues-shuffle', m7: 'soul', maj7: 'lofi', '6': 'jazz-ii-v', m6: 'minor-jazz', '9': 'funk', sus2: 'indie', sus4: 'rock', dim7: 'jazz-ii-v', m7b5: 'minor-jazz', aug: 'pop-ballad', add9: 'pop-ballad', '13': 'funk', '5': 'hard-rock' };
export const CHORD_LESSONS = []; {
  for (let i = 0; i < 500; i++) {
    const [q, qName] = CHORDS[i % CHORDS.length], [strs, rs, vName] = VOICE[Math.floor(i / CHORDS.length) % VOICE.length];
    const genre = CH_GROOVE[q], g = GENRES.find(x => x.id === genre), key = KEYSEQ_MAJ[(i * 3 + Math.floor(i / 128)) % 8];
    const bpm = Math.round(g.bpm[0] + (g.bpm[1] - g.bpm[0]) * .2), lvl = ['', 'm', '7', '5'].includes(q) && rs <= 1 ? 1 : ['dim7', 'm7b5', 'aug', '13', 'm6'].includes(q) || strs.length === 4 && rs === 1 ? 3 : 2;
    CHORD_LESSONS.push({ n: i + 1, lib: 'chords', q, qName, strs, rs, vName, genre, key, minor: q.startsWith('m') && q !== 'maj7', bpm, level: lvl, genreName: g.name,
      title: `Chord ${String(i + 1).padStart(3, '0')} · ${qName} · ${vName} · ${noteName(key, key, false)}${q} · ${g.name}` });
  }
}

// find a playable voicing: chord tones on the given strings within a four-fret span, root on the root string
export function voicing(root, q, strs, rs, near = 5) {
  // the tones a voicing must hold, most important first, as many as there are strings: root, 3rd, 7th/6th, colour, 5th
  const pri = i => i === 0 ? 0 : [3, 4].includes(i) ? 1 : [9, 10, 11].includes(i) ? 2 : [2, 5, 14].includes(i) ? 3 : 4;
  const pcs = QUAL[q].map(i => (root + i) % 12), ivs = QUAL[q].slice().sort((a, b) => pri(a) - pri(b));
  const need = new Set(ivs.slice(0, Math.min(ivs.length, strs.length, q === '5' ? 2 : 9)).map(i => (root + i) % 12));
  let best = null; const rf = []; for (let f = 0; f <= 15; f++) if ((TUN[rs] + f) % 12 === root) rf.push(f);
  for (const r0 of rf) {
    const cands = strs.map(s => s === rs ? [r0] : Array.from({ length: 6 }, (_, k) => r0 - 1 + k).filter(f => f >= 0 && f <= 17 && pcs.includes((TUN[s] + f) % 12) && (s > rs)));
    const walk = (k, cur) => {
      if (k === strs.length) {
        const fr = cur.filter(x => x != null), span = Math.max(...fr) - Math.min(...fr.filter(f => f > 0).concat([Math.max(...fr)]));
        if (span > 4) return; const got = new Set(cur.map((f, j) => f == null ? null : (TUN[strs[j]] + f) % 12));
        for (const p of need) if (!got.has(p)) return;
        const cost = Math.abs(r0 - near) + span * .5 + cur.filter(x => x == null).length * 3;
        if (!best || cost < best.cost) best = { cost, frets: cur.slice() }; return;
      }
      const opts = cands[k].length ? cands[k] : [null];
      for (const f of opts) walk(k + 1, [...cur, f]);
      if (strs[k] !== rs && cands[k].length && strs.length > 4) walk(k + 1, [...cur, null]);
    };
    walk(0, []);
  }
  if (!best) return null;
  const full = [null, null, null, null, null, null]; strs.forEach((s, j) => full[s] = best.frets[j]);
  return full;
}

// ── exercise lines, built bar by bar over the generated backing
const KEY_OF = s => s.key;
function exerciseScale(L, bars, opt) {
  const iv = SC[L.sc] || SC.ionian, f0 = positionStart(L.key, iv, L.pos), pcs = new Set(iv.map(i => (L.key + i) % 12));
  const notes = positionNotes(pcs, f0), out = [], sub = opt.compound ? 3 : 2, step = 1 / sub;
  let k = 0, dir = 1, prev = notes[Math.floor(notes.length / 3)];
  const play = (bar, beat, n, dur = step, v = .7) => out.push({ bar, beat, dur, midi: n.midi, string: n.string, fret: n.fret, v });
  bars.forEach((b, bi) => {
    if (b.lab === 'Intro' || b.lab === 'End') return;
    const chord = b.chords[0], tones = new Set(QUAL[chord.q].map(i => (chord.root + i) % 12)), beats = b.beats;
    if (b.lab === 'Outro') { const roots = notes.filter(n => n.midi % 12 === L.key % 12); play(bi, 0, roots[Math.min(1, roots.length - 1)], beats * .9, .65); return; }
    if (L.ex === 'run' || L.ex === 'threes') {
      for (let t = 0; t < beats - 1e-6; t += step) {
        let n;
        if (L.ex === 'run') { n = notes[k]; k += dir; if (k >= notes.length) { dir = -1; k = notes.length - 2; } if (k < 0) { dir = 1; k = 1; } }
        else { const base = Math.floor(k / 3), j = k % 3; const idx = dir > 0 ? base + j : notes.length - 1 - base - j; n = notes[Math.max(0, Math.min(notes.length - 1, idx))]; k++; if (base + 3 > notes.length) { k = 0; dir = -dir; } }
        play(bi, t, n, step, (t % 1) ? .55 : .72);
      }
    } else if (L.ex === 'targets') {
      const ct = notes.filter(n => tones.has(n.midi % 12)); const tgt = ct.length ? ct.reduce((a, c) => Math.abs(c.midi - prev.midi) < Math.abs(a.midi - prev.midi) ? c : a) : prev;
      play(bi, 0, tgt, 1, .8); let cur = notes.indexOf(tgt); const nb = bars[bi + 1], nchord = nb ? nb.chords[0] : chord, nt = new Set(QUAL[nchord.q].map(i => (nchord.root + i) % 12));
      const goal = notes.findIndex(n => nt.has(n.midi % 12) && Math.abs(n.midi - tgt.midi) <= 7 && n !== tgt); const d = goal > cur ? 1 : -1;
      for (let t = 1; t < beats - 1e-6; t += step) { cur = Math.max(0, Math.min(notes.length - 1, cur + d)); play(bi, t, notes[cur], step, .6); }
      prev = tgt;
    } else {           // call & response: two bars of lick, two bars for you
      const phraseBar = b.i % 4; if (phraseBar >= 2) return;
      const r = rng(L.n * 97 + bi), rhythm = [[0, 1], [1, .5], [1.5, .5], [2, 1], [3, 1]], start = notes.length - 4 - Math.floor(r() * 3);
      let cur = Math.max(2, start);
      for (const [t, d] of (phraseBar ? [[0, .5], [.5, .5], [1, 1], [2, 2]] : rhythm)) {
        if (t >= beats) continue; cur = Math.max(0, Math.min(notes.length - 1, cur - 1 + Math.floor(r() * 2) * (r() < .3 ? 2 : -1) + (r() < .5 ? 0 : -1)));
        let n = notes[cur]; if (t === 2 && phraseBar) { const ct = notes.filter(x => tones.has(x.midi % 12)); n = ct.reduce((a, c) => Math.abs(c.midi - n.midi) < Math.abs(a.midi - n.midi) ? c : a, ct[0] || n); }
        play(bi, t, n, Math.min(d, beats - t), .75);
      }
    }
    prev = out.length ? out[out.length - 1] : prev;
  });
  return { notes: out, f0, pcs, scaleName: SC_NAME[L.sc] };
}
function exerciseInterval(L, bars, opt) {
  const iv = SC[L.minor ? 'aeolian' : 'ionian'], pcs = new Set(iv.map(x => (L.key + x) % 12)), out = [], f0 = positionStart(L.key, iv, 0) || 5;
  const starts = positionNotes(pcs, Math.max(1, f0)).filter(n => n.string <= (L.way === 'same' ? 5 : L.way === 'skip' ? 3 : 4));
  const pair = n => {
    if (L.way === 'same') { const f = n.fret + L.iv; return f <= 19 ? { midi: n.midi + L.iv, string: n.string, fret: f } : null; }
    const s2 = n.string + (L.way === 'skip' ? 2 : 1); if (s2 > 5) return null; const f = n.midi + L.iv - TUN[s2]; return f >= 0 && f <= 17 ? { midi: n.midi + L.iv, string: s2, fret: f } : null;
  };
  let ok = starts.map(n => [n, pair(n)]).filter(x => x[1]);
  for (const f of [0, 2, 5, 7, 9, 12]) {            // find a place on the neck where this interval fits this way
    if (ok.length >= 6) break;
    const more = positionNotes(pcs, f).filter(n => n.string <= (L.way === 'same' ? 5 : L.way === 'skip' ? 3 : 4)).map(n => [n, pair(n)]).filter(x => x[1]);
    if (more.length > ok.length) ok = more;
  }
  let k = 0;
  bars.forEach((b, bi) => {
    if (b.lab === 'Intro' || b.lab === 'End' || !ok.length) return;
    for (let t = 0; t < b.beats - 1e-6; t += 2) {
      const [a, c] = ok[k++ % ok.length];
      if (L.way === 'double') { out.push({ bar: bi, beat: t, dur: 1.8, midi: a.midi, string: a.string, fret: a.fret, v: .7 }, { bar: bi, beat: t, dur: 1.8, midi: c.midi, string: c.string, fret: c.fret, v: .7 }); }
      else { out.push({ bar: bi, beat: t, dur: .9, midi: a.midi, string: a.string, fret: a.fret, v: .7 }, { bar: bi, beat: t + 1, dur: .9, midi: c.midi, string: c.string, fret: c.fret, v: .75 }); }
    }
  });
  return { notes: out };
}
function exerciseChord(L, bars, opt, shapes) {
  const out = [];
  bars.forEach((b, bi) => {
    if (b.lab === 'Intro') return;
    const c = b.chords[0], fr = voicing(c.root, c.q, L.strs, L.rs, 5) || voicing(c.root, c.q, [1, 2, 3, 4, 5], 1, 5) || voicing(c.root, c.q, [0, 1, 2, 3, 4, 5], 0, 5); if (!fr) return;
    const name = noteName(c.root, L.key, false) + c.q; shapes[name] = fr;
    const tones = fr.map((f, s) => f == null ? null : { midi: TUN[s] + f, string: s, fret: f }).filter(Boolean);
    if (b.lab === 'End' || b.i % 2) tones.forEach((n, j) => out.push({ bar: bi, beat: j * .03, dur: b.beats * .9, ...n, v: .65 }));          // strum
    else tones.concat(tones.slice(0, -1).reverse()).forEach((n, j) => { const t = j * (b.beats / (tones.length * 2 - 1)); out.push({ bar: bi, beat: t, dur: .5, ...n, v: .65 }); });   // arpeggio
  });
  return { notes: out };
}

// everything buildSong needs for a lesson, plus its text
export function lessonPlan(L) {
  const shapes = {}, minor = !!L.minor, kname = noteName(L.key, L.key, minor) + (minor ? ' minor' : '');
  let info = null;
  const spec = { genre: L.genre, key: L.key, bpm: L.bpm, minor, seed: 1000 + L.n * 13 + L.lib.length, reps: 2 };
  if (L.lib === 'scales' && L.prog) spec.verse = spec.chorus = L.prog;
  if (L.lib === 'chords') spec.verse = spec.chorus = `1:${L.q}|1:${L.q}|4:${L.q}|4:${L.q}|1:${L.q}|1:${L.q}|5:${L.q}|5:${L.q}`, spec.minor = false;
  const lesson = (bars, opt) => {
    const bb = bars.map(b => ({ ...b, beats: b.beats }));
    let r;
    if (L.lib === 'scales') { r = exerciseScale(L, withIdx(bb), opt); info = r; }
    else if (L.lib === 'intervals') r = exerciseInterval(L, withIdx(bb), opt);
    else r = exerciseChord(L, withIdx(bb), opt, shapes);
    return r.notes;
  };
  const steps = textFor(L, kname);
  return { spec, lesson, shapes, getInfo: () => info, steps, title: L.title };
}
function withIdx(bars) { let cur = null, i = 0; return bars.map(b => { if (b.lab !== cur) { cur = b.lab; i = 0; } return { ...b, i: i++ }; }); }

function textFor(L, kname) {
  if (L.lib === 'scales') {
    const ex = { run: 'Play the lesson line: straight up and down the shape, one note per beat-division. Keep every note even.',
      threes: 'Play the shape in groups of three (1-2-3, 2-3-4, …) up, then back down. This breaks the "scale exercise" sound and builds real lines.',
      targets: 'Land on a chord tone (circled in orange) on beat 1 of every bar, then walk through the scale toward the next chord. Watch the chord change on the board.',
      call: 'The lesson line plays a two-bar lick (call); the next two bars are empty for you to answer. Copy it first, then change one note or rhythm.' }[L.ex];
    return [`Goal: ${SC_NAME[L.sc]} in ${kname}, position ${L.pos + 1}: ${L.why}.`, 'Learn the shape on the scale fretboard: squares are roots, orange circles are the notes of the chord being played.', ex,
      'Then mute the lesson line (Tracks → Lesson line → mute) and improvise with the same shape and the same rhythm.', L.level >= 2 ? 'Push it: slide into the next position on the neck and keep the line going.' : 'Tip: start and end your phrases on a root.'];
  }
  if (L.lib === 'intervals') return [`Goal: hear and play the ${L.ivName} ${WAYS.find(w => w[0] === L.way)[1]} in ${kname}.`, `The lesson line plays the lower note, then the note a ${L.ivName} above${L.way === 'double' ? ' (both together)' : ''}, moving through the key.`,
    'Sing the upper note before you play it, then check it against the line.', L.way === 'adjacent' ? 'Remember the B string: shapes that cross from the G to the B string move up one fret.' : 'Keep the same fingering shape as the pair moves; only the position changes.',
    'Mute the lesson line and play the pairs yourself over the backing.'];
  return [`Goal: the ${L.qName} chord as a ${L.vName}, in ${noteName(L.key, L.key, false)}.`, 'The guitar chord box shows the voicing for the chord being played; the lesson line arpeggiates it on even bars and strums it on odd bars.',
    'Find the root first (lowest note of the shape), then add the other strings one at a time.', 'Change chords on beat 1 without stopping: move the same shape to the new root.', 'Mute the lesson line and comp along with the backing.'];
}

export const LEVELS = LEVEL;
