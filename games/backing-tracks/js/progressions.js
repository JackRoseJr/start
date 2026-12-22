// 500 blues, 500 bluegrass and 500 jazz progressions: each a full backing track built from a form,
// a feel (instrumentation and groove), a key and a tempo. Same catalogue every time.
import { rng, noteName, GENRES } from './demos.js';

const BLUES = [
  ['Standard 12-bar', '1:7|1:7|1:7|1:7|4:7|4:7|1:7|1:7|5:7|4:7|1:7|5:7'],
  ['Quick-change 12-bar', '1:7|4:7|1:7|1:7|4:7|4:7|1:7|1:7|5:7|4:7|1:7|5:7'],
  ['12-bar with turnaround', '1:7|1:7|1:7|1:7|4:7|4:7|1:7|1:7|5:7|4:7|1:7 4:7|1:7 5:7'],
  ['Quick change with turnaround', '1:7|4:7|1:7|1:7|4:7|4:7|1:7|1:7|5:7|4:7|1:7 4:7|1:7 5:7'],
  ['Stormy Monday changes', '1:7|4:7|1:7|1:7|4:7|4:7|1:7|3:m7 b3:m7|2:m7|5:7|1:7 4:7|1:7 5:7'],
  ['8-bar (Key to the Highway)', '1:7|5:7|4:7|4:7|1:7|5:7|1:7 4:7|1:7 5:7'],
  ['8-bar (Trouble in Mind)', '1:7|5:7|1:7|1:7|4:7|4:7|1:7 5:7|1:7 5:7'],
  ['16-bar blues', '1:7|1:7|1:7|1:7|1:7|1:7|1:7|1:7|4:7|4:7|1:7|1:7|5:7|4:7|1:7|5:7'],
  ['Minor 12-bar', '1:m7|1:m7|1:m7|1:m7|4:m7|4:m7|1:m7|1:m7|b6:7|5:7|1:m7|5:7', 1],
  ['Minor 12-bar with turnaround', '1:m7|4:m7|1:m7|1:m7|4:m7|4:m7|1:m7|1:m7|b6:7|5:7|1:m7 4:m7|1:m7 5:7', 1],
  ['Minor 8-bar', '1:m7|4:m7|1:m7|1:m7|b6:7|5:7|1:m7|5:7', 1],
  ['Jazz blues', '1:7|4:7|1:7|5:m7 1:7|4:7|4:7|1:7|6:7|2:m7|5:7|1:7 6:7|2:m7 5:7'],
  ['Bird blues', '1:maj7|7:m7b5 3:7|6:m7 2:7|5:m7 1:7|4:7|4:m7 b7:7|3:m7|b3:m7 b6:7|2:m7|5:7|1:7 6:7|2:m7 5:7'],
  ['Ninth-chord 12-bar', '1:9|1:9|1:9|1:9|4:9|4:9|1:9|1:9|5:9|4:9|1:9|5:9'],
  ['Triad rock blues', '1:|1:|1:|1:|4:|4:|1:|1:|5:|4:|1:|5:'],
  ['Rock blues with bVII', '1:7|1:7|1:7|1:7|4:7|4:7|1:7|1:7|5:7|4:7|1:7|b7: 5:7'],
  ['One-chord boogie', '1:7|1:7|1:7|1:7|1:7|1:7|1:7|1:7'],
  ['Two-chord blues (I-IV)', '1:7|1:7|4:7|4:7|1:7|1:7|4:7|4:7'],
  ['12-bar with IV-iv', '1:7|4:7|1:7|1:7|4:7|4:m7|1:7|6:7|2:m7|5:7|1:7|5:7'],
  ['Minor jazz blues', '1:m7|4:m7|1:m7|1:m7|4:m7|4:m7|1:m7|1:m7|b6:7|5:7|1:m7|2:m7b5 5:7', 1]
];
const BLUES_FEELS = ['blues-shuffle', 'slow-blues', 'chicago-blues', 'texas-shuffle', 'rock-blues', 'jump-blues', 'boogie-woogie', 'funk-blues', 'delta-blues', 'new-orleans', 'jazz-blues', 'minor-blues'];
const MINOR_FEELS = ['minor-blues', 'slow-blues', 'funk-blues', 'rock-blues', 'jazz-blues'];
const JAZZY = ['Jazz blues', 'Bird blues', '12-bar with IV-iv', 'Minor jazz blues', 'Stormy Monday changes'];

const GRASS = [
  ['Standard 8-bar', '1:|1:|4:|1:|1:|5:|1:|1:'],
  ['Breakdown', '1:|1:|4:|1:|1:|1:|5:|1:'],
  ['I-IV-V-I', '1:|4:|5:|1:|1:|4:|5:|1:'],
  ['16-bar song form', '1:|1:|4:|1:|1:|1:|5:|5:|1:|1:|4:|1:|1:|5:|1:|1:'],
  ['Salty Dog changes', '1:|1:|6:7|6:7|2:7|2:7|5:7|5:7'],
  ['Rag (I-VI7-II7-V7)', '1:|6:7|2:7|5:7|1:|6:7|2:7 5:7|1:'],
  ['Mixolydian fiddle tune', '1:|1:|b7:|b7:|1:|1:|b7: 5:|1:'],
  ['Minor mountain tune', '1:m|1:m|b7:|b7:|1:m|b6:|b7:|1:m', 1],
  ['Gospel', '1:|4:|1:|5:|1:|4:|1: 5:|1:'],
  ['Relative-minor chorus', '1:|1:|4:|1:|6:m|6:m|5:|5:'],
  ['Two-chord hoedown', '1:|1:|5:|5:|1:|1:|5:|1:'],
  ['II-V turnaround', '1:|1:|4:|1:|2:7|2:7|5:7|5:7'],
  ['Bluegrass blues', '1:7|1:7|1:7|1:7|4:7|4:7|1:7|1:7|5:7|4:7|1:7|5:7'],
  ['Circle (I-VI-II-V)', '1:|6:|2:|5:|1:|6:|2: 5:|1:'],
  ['Modal minor (i-bVII-bVI)', '1:m|b7:|b6:|b7:|1:m|b7:|b6: b7:|1:m', 1],
  ['Waltz form', '1:|1:|4:|1:|1:|5:|5:|1:']
];
const GRASS_FEELS = ['bluegrass', 'bluegrass-slow', 'bluegrass', 'bluegrass-waltz'];

const JAZZ = [
  ['Major ii-V-I', '2:m7|5:7|1:maj7|1:maj7|2:m7|5:7|1:maj7|1:maj7'],
  ['Minor ii-V-i', '2:m7b5|5:7|1:m7|1:m7|2:m7b5|5:7|1:m7|1:m7', 1],
  ['I-vi-ii-V turnaround', '1:maj7 6:m7|2:m7 5:7|1:maj7 6:m7|2:m7 5:7|1:maj7 6:m7|2:m7 5:7|1:maj7|1:maj7'],
  ['iii-vi-ii-V', '3:m7|6:7|2:m7|5:7|3:m7|6:7|2:m7|5:7'],
  ['Rhythm changes A', '1:maj7 6:m7|2:m7 5:7|1:maj7 6:m7|2:m7 5:7|1:7|4:maj7 #4:dim7|1:maj7 5:7|1:maj7'],
  ['Rhythm changes bridge', '3:7|3:7|6:7|6:7|2:7|2:7|5:7|5:7'],
  ['Cycle of fourths (Autumn-style)', '2:m7|5:7|1:maj7|4:maj7|7:m7b5|3:7|6:m7|6:m7'],
  ['Tritone substitution', '2:m7|b2:7|1:maj7|1:maj7|2:m7|b2:7|1:maj7|6:7'],
  ['Backdoor ii-V', '4:m7|b7:7|1:maj7|1:maj7|4:m7|b7:7|1:maj7|1:maj7'],
  ['Modal dorian vamp', '1:m7|1:m7|1:m7|1:m7|b2:m7|b2:m7|1:m7|1:m7', 1],
  ['Minor line cliché', '1:m|1:mmaj7|1:m7|1:m6|4:m7|b7:7|b3:maj7|2:m7b5 5:7', 1],
  ['Bossa changes', '1:maj7|1:maj7|2:7|2:7|2:m7|b2:7|1:maj7|5:7'],
  ['Long ii-V chain', '3:m7|6:7|2:m7|5:7|1:maj7|4:maj7|2:m7|5:7'],
  ['Lydian vamp', '1:maj7|2:7|1:maj7|2:7|1:maj7|2:7|1:maj7|2:7'],
  ['Coltrane-style major thirds', '1:maj7|b3:7|b6:maj7|7:7|3:maj7|5:7|1:maj7|1:maj7'],
  ['Minor blues (jazz)', '1:m7|4:m7|1:m7|1:m7|4:m7|4:m7|1:m7|1:m7|b6:7|5:7|1:m7|2:m7b5 5:7', 1],
  ['Jazz blues', '1:7|4:7|1:7|5:m7 1:7|4:7|4:7|1:7|6:7|2:m7|5:7|1:7 6:7|2:m7 5:7'],
  ['Ladybird-style turnaround', '1:maj7|1:maj7|4:m7|b7:7|1:maj7|1:maj7|b6:maj7|b2:maj7']
];
const JAZZ_FEELS = ['jazz-ii-v', 'jazz-ballad', 'bossa-nova', 'jazz-waltz', 'up-tempo-jazz', 'jazz-funk', 'minor-jazz'];
const ORDER = [4, 9, 7, 2, 0, 5, 10, 3, 11, 6, 8, 1];          // E A G D C F Bb Eb B F# Ab Db

function catalog(kind, forms, feels, label, keyOrder = ORDER) {
  return Array.from({ length: 500 }, (_, i) => {
    const r = rng(9001 * (i + 1) + kind.length);
    const f = forms[i % forms.length], minor = !!f[2];
    let pool = feels;
    if (kind === 'blues') pool = minor ? MINOR_FEELS : JAZZY.includes(f[0]) ? ['jazz-blues', 'jump-blues', 'new-orleans', 'slow-blues'] : feels.filter(x => x !== 'minor-blues' && x !== 'jazz-blues');
    if (kind === 'jazz' && minor) pool = ['minor-jazz', 'jazz-ballad', 'bossa-nova', 'jazz-waltz'];
    const genre = pool[Math.floor(i / forms.length + i * 7) % pool.length], g = GENRES.find(x => x.id === genre);
    const key = keyOrder[(Math.floor(i / forms.length) * 5 + i * 3) % keyOrder.length];
    const bpm = Math.round(g.bpm[0] + (g.bpm[1] - g.bpm[0]) * r());
    const spec = { genre, key, bpm, minor, verse: f[1], chorus: f[1], seed: 7 * (i + 1) + kind.length * 101, reps: f[1].split('|').length >= 12 ? 2 : 3 };
    const kname = noteName(key, key, minor) + (minor ? ' minor' : '');
    return { ...spec, n: i + 1, form: f[0], genreName: g.name, title: `${label} ${String(i + 1).padStart(3, '0')} · ${f[0]} · ${g.name} in ${kname} · ${bpm} BPM` };
  });
}
export const BLUES_PROGS = catalog('blues', BLUES, BLUES_FEELS, 'Blues');
export const GRASS_PROGS = catalog('bluegrass', GRASS, GRASS_FEELS, 'Bluegrass', [7, 9, 2, 0, 4, 5, 10, 11]);       // G A D C E F Bb B
export const JAZZ_PROGS = catalog('jazz', JAZZ, JAZZ_FEELS, 'Jazz', [5, 10, 3, 8, 0, 7, 2, 1, 9, 4, 6, 11]);
for (const s of GRASS_PROGS) if (s.genre === 'bluegrass-waltz') s.verse = s.chorus = s.verse;
