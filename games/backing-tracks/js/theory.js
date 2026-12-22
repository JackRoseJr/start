// Chord tones, guitar shapes, piano voicings, a scale for each chord, note spelling, fret positions.
import { parseChord, QUAL } from './analysis.js';

const FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const spell = (pc, flat = true) => (flat ? FLAT : SHARP)[((pc % 12) + 12) % 12];
export function sharpChord(ch) { const p = parseChord(ch); const mn = p.q.startsWith('m') && !p.q.startsWith('maj'); return (!mn && [2, 4, 9, 11].includes(p.root)) || (mn && [4, 11].includes(p.root)); }
export const tones = ch => { const p = parseChord(ch); return QUAL[p.q].map(i => p.root + i); };
export const rootName = ch => /^[A-G][b#]?/.exec(ch)[0];

const OPEN = {
  C7: [null, 3, 2, 3, 1, 0], F7: [1, 3, 1, 2, 1, 1], G7: [3, 2, 0, 0, 0, 1], C9: [null, 3, 2, 3, 3, null], F9: [null, 8, 7, 8, 8, 8],
  G9: [3, null, 3, 2, 3, 3], Bb9: [null, 1, 0, 1, 1, 1], Cm7: [null, 3, 5, 3, 4, 3], Cm9: [null, 3, 1, 3, 3, null], Fm7: [1, 3, 1, 1, 1, 1],
  Gm7: [3, 5, 3, 3, 3, 3], Dm7: [null, null, 0, 2, 1, 1], Em7: [0, 2, 2, 0, 3, 0], Ebm7: [null, 6, 8, 6, 7, 6], A7: [null, 0, 2, 0, 2, 0],
  Ab7: [4, 6, 4, 5, 4, 4], C: [null, 3, 2, 0, 1, 0], F: [1, 3, 3, 2, 1, 1], G: [3, 2, 0, 0, 0, 3], Bb: [null, 1, 3, 3, 3, 1],
  D: [null, null, 0, 2, 3, 2], D7: [null, null, 0, 2, 1, 2], E: [0, 2, 2, 1, 0, 0], E7: [0, 2, 0, 1, 0, 0], Em: [0, 2, 2, 0, 0, 0],
  A: [null, 0, 2, 2, 2, 0], Am: [null, 0, 2, 2, 1, 0], Am7: [null, 0, 2, 0, 1, 0], Dm: [null, null, 0, 2, 3, 1], B7: [null, 2, 1, 2, 0, 2]
};
// movable shapes: E-string root (E) and A-string root (A), offsets from the root fret
const SHAPE = {
  E: { '': [0, 2, 2, 1, 0, 0], m: [0, 2, 2, 0, 0, 0], '7': [0, 2, 0, 1, 0, 0], m7: [0, 2, 0, 0, 0, 0], maj7: [0, null, 1, 1, 0, null], '9': [0, null, 0, 1, 0, 2], m9: [0, null, 0, 0, 0, 2], '6': [0, null, -1, 1, 0, null], '13': [0, null, 0, 1, 2, null], dim7: [0, null, -1, 0, -1, null], m7b5: [0, null, 0, 0, -1, null] },
  A: { '': [null, 0, 2, 2, 2, 0], m: [null, 0, 2, 2, 1, 0], '7': [null, 0, 2, 0, 2, 0], m7: [null, 0, 2, 0, 1, 0], maj7: [null, 0, 2, 1, 2, 0], '9': [null, 0, -1, 0, 0, null], m9: [null, 0, -2, 0, 0, null], '6': [null, 0, 2, 2, 2, 2], '13': [null, 0, -1, 0, 0, 2], dim7: [null, 0, 1, -1, 1, null], m7b5: [null, 0, 1, 0, 1, null] }
};
export function guitarShape(ch) {
  if (OPEN[ch]) return OPEN[ch];
  const p = parseChord(ch); const fe = ((p.root - 4) % 12 + 12) % 12 || 12, fa = ((p.root - 9) % 12 + 12) % 12 || 12;
  const useA = fa <= 7 && (fa < fe || fe > 9);
  const base = useA ? fa : fe, sh = SHAPE[useA ? 'A' : 'E'][p.q] || SHAPE[useA ? 'A' : 'E']['7'];
  return sh.map(o => o == null ? null : base + o);
}
export function pianoVoicing(ch) {
  const p = parseChord(ch); const out = new Set();
  for (const iv of QUAL[p.q]) { let m = 48 + p.root + iv; while (m > 71) m -= 12; out.add(m); }
  return [...out].sort((a, b) => a - b);
}
const MODES = { mixolydian: [0, 2, 4, 5, 7, 9, 10], dorian: [0, 2, 3, 5, 7, 9, 10], ionian: [0, 2, 4, 5, 7, 9, 11], aeolian: [0, 2, 3, 5, 7, 8, 10],
  'phrygian dominant': [0, 1, 4, 5, 7, 8, 10], diminished: [0, 2, 3, 5, 6, 8, 9, 11], locrian: [0, 1, 3, 5, 6, 8, 10] };
export function scaleFor(ch, key) {
  const p = parseChord(ch); let m;
  if (['m7', 'm9'].includes(p.q)) m = 'dorian';
  else if (p.q === 'm') m = key.minor && p.root === key.root ? 'aeolian' : 'dorian';
  else if (['maj7', '6'].includes(p.q) || (p.q === '' && !key.blues)) m = p.root === key.root || !key.minor ? 'ionian' : 'mixolydian';
  else if (p.q === 'dim7') m = 'diminished';
  else if (p.q === 'm7b5') m = 'locrian';
  else if (key.minor && (p.root - key.root + 12) % 12 === 7) m = 'phrygian dominant';
  else m = 'mixolydian';
  const pcs = new Set(MODES[m].map(i => (p.root + i) % 12));
  return { key: p.root + m, name: `${rootName(ch)} ${m}`, root: p.root, pcs };
}

// fret positions for notes that don't carry them (MIDI): stay close to the last hand position
export function fretPositions(notes, opens, maxf = 15, start = 5) {
  let cur = start; const top = opens[opens.length - 1];
  return notes.map(n => {
    let p = n.midi; while (p < opens[0]) p += 12; while (p > top + maxf) p -= 12;
    let best = null;
    opens.forEach((o, s) => { const f = p - o; if (f >= 0 && f <= maxf) { const c = Math.abs(f - cur) + (f ? 0 : 1.5) + (f > 12 ? 2 : 0); if (!best || c < best[0]) best = [c, s, f]; } });
    if (best[2]) cur = best[2]; return { string: best[1], fret: best[2] };
  });
}
export const STD6 = [40, 45, 50, 55, 59, 64], STD4 = [28, 33, 38, 43];
