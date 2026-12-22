// 500 original demo backing tracks, generated in the browser from a fixed catalogue (same song every time).
// Each genre has its progressions, feel, drum / bass / comping patterns and instruments; songs run
// Intro, Verse, Chorus, Verse, Chorus, Outro, End and come with their exact chord chart and sections.
import { guitarShape } from './theory.js';
import { QUAL } from './analysis.js';

export const KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const SHARP_MAJ = [2, 4, 6, 7, 9, 11], SHARP_MIN = [4, 6, 11, 1, 8];
const FL = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'], SH = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const DEG = { '1': 0, 'b2': 1, '2': 2, 'b3': 3, '3': 4, '4': 5, '#4': 6, '5': 7, 'b6': 8, '6': 9, 'b7': 10, '7': 11 };
export function rng(seed) { let a = seed >>> 0 || 1; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function noteName(pc, keyPc, minor) { const sharp = minor ? SHARP_MIN.includes(keyPc) : SHARP_MAJ.includes(keyPc); return (sharp ? SH : FL)[((pc % 12) + 12) % 12]; }

// progressions: one string per bar, "deg:quality", two chords in a bar separated by a space
const P = {
  blues12: '1:7|1:7|1:7|1:7|4:7|4:7|1:7|1:7|5:7|4:7|1:7|5:7', quick12: '1:7|4:7|1:7|1:7|4:7|4:7|1:7|1:7|5:7|4:7|1:7 4:7|1:7 5:7',
  minor12: '1:m7|1:m7|1:m7|1:m7|4:m7|4:m7|1:m7|1:m7|b6:7|5:7|1:m7|5:7', jazz12: '1:7|4:7|1:7|5:m7 1:7|4:7|4:7|1:7|6:7|2:m7|5:7|1:7 6:7|2:m7 5:7',
  slow12: '1:7|4:7|1:7|1:7|4:7|4:7|1:7|1:7|5:7|4:7|1:7 4:7|1:7 5:7', twoFive: '2:m7|5:7|1:maj7|1:maj7|2:m7|5:7|1:maj7|6:7',
  minorTwoFive: '2:m7b5|5:7|1:m7|1:m7|2:m7b5|5:7|1:m7|1:m7', bossa: '1:maj7|1:maj7|2:7|2:7|2:m7|b2:7|1:maj7|5:7', bossa2: '1:maj7|6:m7|2:m7|5:7|3:m7|6:7|2:m7|5:7',
  funkVamp: '1:m7|1:m7|4:7|4:7|1:m7|1:m7|4:7|4:7', funk9: '1:9|1:9|1:9|1:9|4:9|4:9|1:9|5:9', soul: '1:maj7|6:m7|2:m7|5:7|1:maj7|6:m7|2:m7|5:7', soul2: '1:|4:|1:|5:|1:|4:|5:|1:',
  gospel: '1:|4:|1:|5:|1:|4:|1: 5:|1:', rockMix: '1:|b7:|4:|1:|1:|b7:|4:|1:', rock145: '1:|4:|5:|4:|1:|4:|5:|5:', hard: '1:m|b6:|b7:|1:m|1:m|b6:|b7:|5:',
  metal: '1:m|b2:|1:m|b7:|1:m|b2:|b6:|5:', metal2: '1:m|b6:|b7:|1:m|b6:|b7:|1:m|1:m', pop: '1:|5:|6:m|4:|1:|5:|6:m|4:', pop2: '6:m|4:|1:|5:|6:m|4:|1:|5:',
  pop3: '1:|6:m|4:|5:|1:|6:m|4:|5:', ballad: '1:|5:|6:m|3:m|4:|1:|4:|5:', minorPop: '1:m|b6:|b3:|b7:|1:m|b6:|b3:|b7:', country: '1:|1:|4:|1:|5:|5:|1:|1:',
  country2: '1:|4:|1:|5:|1:|4:|5:|1:', blueg: '1:|1:|4:|1:|1:|5:|1:|1:', reggae: '1:|4:|1:|4:|1:|4:|5:|4:', reggaeMin: '1:m|4:m|1:m|4:m|1:m|4:m|5:m|1:m',
  ska: '1:|4:|5:|4:|1:|4:|5:|1:', disco: '1:m7|4:m7|1:m7|4:m7|1:m7|4:m7|b6:maj7|5:7', lofi: '2:m7|5:7|1:maj7|6:m7|2:m7|5:7|1:maj7|1:maj7', lofi2: '4:maj7|3:m7|2:m7|1:maj7|4:maj7|3:m7|2:m7|5:7',
  surf: '1:|4:|5:|4:|1:|4:|5:|1:', punk: '1:|4:|5:|1:|1:|4:|5:|5:', southern: '1:|b7:|4:|1:|1:|b7:|4:|4:', latin: '1:m7|4:7|1:m7|4:7|1:m7|4:7|1:m7|5:7',
  andalusian: '1:m|b7:|b6:|5:|1:m|b7:|b6:|5:', phryg: '1:m|b2:|1:m|b2:|1:m|b7:|b2:|1:m', waltz: '1:|4:|5:|1:|1:|4:|5:|1:', waltz2: '1:|6:m|4:|5:|1:|6:m|2:m|5:7',
  motown: '1:|6:m|4:|5:|1:|6:m|4:|5:', indie: '1:|3:m|4:|4:|1:|3:m|4:|5:', dorianVamp: '1:m7|4:7|1:m7|4:7|1:m7|4:7|b7:|4:7', mixoJam: '1:|b7:|4:|1:|1:|b7:|4:|5:',
  lydian: '1:maj7|2:7|1:maj7|2:7|1:maj7|2:7|1:maj7|2:7', melMin: '1:m6|1:m6|4:7|4:7|1:m6|1:m6|5:7|5:7', harmMin: '1:m|4:m|5:7|1:m|b6:|4:m|5:7|1:m'
};
const PROG_Q = {};

// genres: meter, feel, tempo range, minor?, verse/chorus progressions, parts
export const GENRES = [
  { id: 'blues-shuffle', name: 'Blues Shuffle', bpm: [88, 126], swing: 1, prog: [['blues12', 'quick12']], drums: 'shuffle', bass: 'boogie', gtr: ['shuffleRiff', 27], keys: ['charleston', 0] },
  { id: 'slow-blues', name: 'Slow Blues 12/8', meter: [12, 8], bpm: [48, 66], prog: [['slow12', 'slow12']], drums: 'slow128', bass: 'slow128', gtr: ['arpTrip', 27], keys: ['pad', 16] },
  { id: 'chicago-blues', name: 'Chicago Blues', bpm: [100, 128], swing: 1, prog: [['quick12', 'quick12']], drums: 'shuffle', bass: 'walk', gtr: ['shuffleRiff', 27], keys: ['charleston', 0] },
  { id: 'minor-blues', name: 'Minor Blues', minor: 1, bpm: [70, 100], swing: 1, prog: [['minor12', 'minor12']], drums: 'shuffle', bass: 'rootFifth', gtr: ['arp', 27], keys: ['pad', 16] },
  { id: 'jazz-blues', name: 'Jazz Blues', bpm: [120, 176], swing: 1, prog: [['jazz12', 'jazz12']], drums: 'jazz', bass: 'walk', bassProg: 32, gtr: ['charleston', 26], keys: ['charleston', 0] },
  { id: 'jazz-ii-v', name: 'Jazz ii-V-I', bpm: [110, 170], swing: 1, prog: [['twoFive', 'twoFive'], ['twoFive', 'minorTwoFive']], drums: 'jazz', bass: 'walk', bassProg: 32, gtr: ['charleston', 26], keys: ['charleston', 0] },
  { id: 'bossa-nova', name: 'Bossa Nova', bpm: [118, 146], prog: [['bossa', 'bossa2']], drums: 'bossa', bass: 'bossa', bassProg: 32, gtr: ['bossa', 24], keys: ['pad', 4] },
  { id: 'funk', name: 'Funk', bpm: [92, 110], prog: [['funkVamp', 'funkVamp'], ['funk9', 'funk9']], minorBy: 'prog', drums: 'funk', bass: 'funk', gtr: ['chicken', 28], keys: ['stabs', 4] },
  { id: 'soul', name: 'Soul', bpm: [70, 96], prog: [['soul', 'soul2']], drums: 'rock8', bass: 'rootFifth', gtr: ['arp', 27], keys: ['comp', 4] },
  { id: 'gospel', name: 'Gospel 6/8', meter: [12, 8], bpm: [54, 74], prog: [['gospel', 'gospel']], drums: 'slow128', bass: 'slow128', gtr: ['arpTrip', 25], keys: ['gospel', 0] },
  { id: 'rock', name: 'Classic Rock', bpm: [110, 138], prog: [['rockMix', 'rock145']], drums: 'rock8', bass: 'roots8', gtr: ['power8', 29], keys: ['pad', 16] },
  { id: 'hard-rock', name: 'Hard Rock', minor: 1, bpm: [118, 148], prog: [['hard', 'hard']], drums: 'rock8', bass: 'roots8', bassProg: 34, gtr: ['power8', 30], keys: ['pad', 16] },
  { id: 'metal', name: 'Metal', minor: 1, bpm: [138, 178], prog: [['metal', 'metal2']], drums: 'metal', bass: 'roots8', bassProg: 34, gtr: ['power16', 30], keys: ['pad', 89] },
  { id: 'pop', name: 'Pop', bpm: [96, 122], prog: [['pop', 'pop2'], ['pop3', 'pop']], drums: 'rock8', bass: 'rootFifth', gtr: ['strum', 25], keys: ['arpKeys', 0] },
  { id: 'pop-ballad', name: 'Pop Ballad', bpm: [62, 80], prog: [['ballad', 'pop']], drums: 'ballad', bass: 'rootFifth', gtr: ['arp', 25], keys: ['chords', 0] },
  { id: 'minor-pop', name: 'Minor Pop', minor: 1, bpm: [92, 116], prog: [['minorPop', 'minorPop']], drums: 'rock8', bass: 'roots8', gtr: ['strum', 25], keys: ['arpKeys', 4] },
  { id: 'country', name: 'Country', bpm: [100, 130], prog: [['country', 'country2']], drums: 'train', bass: 'country', gtr: ['strum', 25], keys: ['comp', 0] },
  { id: 'bluegrass', name: 'Bluegrass', bpm: [120, 160], prog: [['blueg', 'country2']], drums: 'cut', bass: 'country', bassProg: 32, gtr: ['strum', 25], keys: ['roll', 105], keysIsGtr: 1 },
  { id: 'reggae', name: 'Reggae', bpm: [70, 88], prog: [['reggae', 'reggae'], ['reggaeMin', 'reggaeMin']], drums: 'onedrop', bass: 'reggae', gtr: ['skank', 27], keys: ['skank', 16] },
  { id: 'ska', name: 'Ska', bpm: [150, 178], prog: [['ska', 'ska']], drums: 'ska', bass: 'walk', gtr: ['offbeat', 27], keys: ['offbeat', 16] },
  { id: 'disco', name: 'Disco', minor: 1, bpm: [110, 124], prog: [['disco', 'disco']], drums: 'disco', bass: 'octave', gtr: ['chicken', 28], keys: ['pad', 48] },
  { id: 'lofi', name: 'Lo-fi Hip Hop', bpm: [70, 88], swing: 1, prog: [['lofi', 'lofi2']], drums: 'lofi', bass: 'lofi', gtr: ['arp', 26], keys: ['chords', 4] },
  { id: 'surf', name: 'Surf Rock', bpm: [140, 168], prog: [['surf', 'surf']], drums: 'rock8', bass: 'roots8', gtr: ['tremolo', 27], keys: ['pad', 16] },
  { id: 'punk', name: 'Punk', bpm: [160, 190], prog: [['punk', 'punk']], drums: 'punk', bass: 'roots8', bassProg: 34, gtr: ['power8', 30], keys: ['pad', 16] },
  { id: 'southern-rock', name: 'Southern Rock', bpm: [100, 126], prog: [['southern', 'mixoJam']], drums: 'rock8', bass: 'rootFifth', gtr: ['strum', 25], keys: ['pad', 16] },
  { id: 'latin-rock', name: 'Latin Rock', minor: 1, bpm: [110, 130], prog: [['latin', 'dorianVamp']], drums: 'latin', bass: 'latin', gtr: ['strum', 24], keys: ['pad', 16] },
  { id: 'flamenco-rock', name: 'Spanish Rock', minor: 1, bpm: [92, 120], prog: [['andalusian', 'phryg']], drums: 'latin', bass: 'rootFifth', gtr: ['arp', 24], keys: ['pad', 48] },
  { id: 'folk-waltz', name: 'Folk Waltz 3/4', meter: [3, 4], bpm: [96, 132], prog: [['waltz', 'waltz2']], drums: 'waltz', bass: 'waltz', gtr: ['waltzStrum', 25], keys: ['waltz', 0] },
  { id: 'boogie-woogie', name: 'Boogie Woogie', bpm: [140, 176], swing: 1, prog: [['blues12', 'quick12']], drums: 'shuffle', bass: 'boogie', gtr: ['shuffleRiff', 27], keys: ['charleston', 0] },
  { id: 'new-orleans', name: 'New Orleans', bpm: [100, 128], swing: 1, prog: [['blues12', 'jazz12']], drums: 'shuffle', bass: 'walk', bassProg: 58, gtr: ['charleston', 26], keys: ['charleston', 0] },
  { id: 'motown', name: 'Motown', bpm: [110, 128], prog: [['motown', 'soul2']], drums: 'rock8', bass: 'funkLight', gtr: ['offbeat', 27], keys: ['comp', 0] },
  { id: 'indie', name: 'Indie Rock', bpm: [118, 140], prog: [['indie', 'pop3']], drums: 'rock8', bass: 'roots8', gtr: ['arp', 27], keys: ['pad', 4] },
  { id: 'dorian-groove', name: 'Dorian Groove', minor: 1, bpm: [96, 118], prog: [['dorianVamp', 'dorianVamp']], drums: 'latin', bass: 'latin', gtr: ['skank', 27], keys: ['pad', 16] },
  { id: 'mixolydian-jam', name: 'Mixolydian Jam', bpm: [104, 128], prog: [['mixoJam', 'rockMix']], drums: 'rock8', bass: 'rootFifth', gtr: ['strum', 25], keys: ['pad', 16] },
  { id: 'lydian-dream', name: 'Lydian Dream', bpm: [80, 104], prog: [['lydian', 'lydian']], drums: 'ballad', bass: 'rootFifth', gtr: ['arp', 27], keys: ['pad', 89] },
  { id: 'minor-jazz', name: 'Minor Jazz', minor: 1, swing: 1, bpm: [100, 150], prog: [['melMin', 'minorTwoFive']], drums: 'jazz', bass: 'walk', bassProg: 32, gtr: ['charleston', 26], keys: ['charleston', 0] },
  { id: 'texas-shuffle', name: 'Texas Shuffle', bpm: [104, 136], swing: 1, prog: [['quick12', 'blues12']], drums: 'shuffle', bass: 'walk', gtr: ['shuffleRiff', 27], keys: ['pad', 16] },
  { id: 'rock-blues', name: 'Blues Rock', bpm: [100, 132], prog: [['blues12', 'quick12']], drums: 'rock8', bass: 'boogie', gtr: ['power8', 29], keys: ['pad', 16] },
  { id: 'funk-blues', name: 'Funk Blues', bpm: [88, 108], prog: [['funk9', 'funk9']], drums: 'funk', bass: 'funk', gtr: ['chicken', 28], keys: ['stabs', 4] },
  { id: 'jump-blues', name: 'Jump Blues', bpm: [150, 190], swing: 1, prog: [['blues12', 'jazz12']], drums: 'shuffle', bass: 'walk', bassProg: 32, gtr: ['charleston', 26], keys: ['charleston', 0] },
  { id: 'delta-blues', name: 'Delta Blues', bpm: [80, 104], swing: 1, prog: [['blues12', 'blues12']], drums: 'cut', bass: 'rootFifth', bassProg: 32, gtr: ['shuffleRiff', 25], keys: ['pad', 22] },
  { id: 'bluegrass-slow', name: 'Bluegrass (medium)', bpm: [92, 116], prog: [['blueg', 'country2']], drums: 'cut', bass: 'country', bassProg: 32, gtr: ['strum', 25], keys: ['roll', 105], keysIsGtr: 1 },
  { id: 'bluegrass-waltz', name: 'Bluegrass Waltz', meter: [3, 4], bpm: [100, 140], prog: [['waltz', 'waltz2']], drums: 'waltz', bass: 'waltz', bassProg: 32, gtr: ['waltzStrum', 25], keys: ['roll3', 105], keysIsGtr: 1 },
  { id: 'jazz-ballad', name: 'Jazz Ballad', bpm: [58, 76], swing: 1, prog: [['twoFive', 'bossa2']], drums: 'jazz', bass: 'walk', bassProg: 32, gtr: ['charleston', 26], keys: ['chords', 0] },
  { id: 'jazz-waltz', name: 'Jazz Waltz', meter: [3, 4], bpm: [120, 170], prog: [['twoFive', 'twoFive']], drums: 'waltz', bass: 'waltz', bassProg: 32, gtr: ['waltz', 26], keys: ['waltz', 0] },
  { id: 'up-tempo-jazz', name: 'Up-tempo Swing', bpm: [190, 240], swing: 1, prog: [['twoFive', 'twoFive']], drums: 'jazz', bass: 'walk', bassProg: 32, gtr: ['charleston', 26], keys: ['charleston', 0] },
  { id: 'jazz-funk', name: 'Jazz Funk', bpm: [92, 112], prog: [['twoFive', 'twoFive']], drums: 'funk', bass: 'funk', gtr: ['chicken', 28], keys: ['stabs', 4] },
  { id: 'harmonic-minor', name: 'Harmonic Minor Ballad', minor: 1, bpm: [70, 92], prog: [['harmMin', 'andalusian']], drums: 'ballad', bass: 'rootFifth', gtr: ['arp', 24], keys: ['chords', 0] }
];

// ── chords
function chordOf(tok, key) { const [d, q0] = tok.split(':'); const q = PROG_Q[q0] ?? q0; const root = (key + DEG[d]) % 12; return { root, q: q in QUAL ? q : '7', pcs: QUAL[q in QUAL ? q : '7'].map(i => (root + i) % 12), iv: QUAL[q in QUAL ? q : '7'] }; }
function chordName(c, key, minor) { return noteName(c.root, key, minor) + c.q; }

// ── patterns: (bar context) => [{t, d, m, v}] with t, d in beats
const D = { kick: 36, snare: 38, stick: 37, hhc: 42, ped: 44, hho: 46, ride: 51, crash: 49, tom1: 50, tom2: 47, tom3: 43 };
const hit = (t, k, v = .8, d = .1) => ({ t, d, m: D[k], v });
const DRUMS = {
  rock8: b => [hit(0, 'kick', .9), hit(2, 'kick', .85), hit(2.5, 'kick', .6), hit(1, 'snare', .85), hit(3, 'snare', .9), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => hit(i / 2, 'hhc', i % 2 ? .45 : .65))],
  ballad: b => [hit(0, 'kick', .75), hit(2.5, 'kick', .5), hit(2, 'stick', .6), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => hit(i / 2, 'hhc', i % 2 ? .3 : .45))],
  shuffle: b => [hit(0, 'kick', .85), hit(2, 'kick', .8), hit(1, 'snare', .8), hit(3, 'snare', .85), ...[0, .5, 1, 1.5, 2, 2.5, 3, 3.5].map(t => hit(t, b.jazzy ? 'ride' : 'hhc', t % 1 ? .4 : .6))],
  slow128: b => [hit(0, 'kick', .85), hit(2, 'kick', .8), hit(1, 'snare', .8), hit(3, 'snare', .85), ...Array.from({ length: 12 }, (_, i) => hit(i / 3, 'hhc', i % 3 ? .35 : .55))],
  funk: b => [hit(0, 'kick', .9), hit(.75, 'kick', .6), hit(2, 'kick', .8), hit(2.5, 'kick', .55), hit(1, 'snare', .85), hit(3, 'snare', .9), hit(1.75, 'snare', .22), hit(3.25, 'snare', .2), ...Array.from({ length: 16 }, (_, i) => hit(i / 4, 'hhc', i % 4 ? .3 : .55))],
  jazz: b => [hit(0, 'ride', .6), hit(1, 'ride', .55), hit(1 + 2 / 3, 'ride', .4), hit(2, 'ride', .6), hit(3, 'ride', .55), hit(3 + 2 / 3, 'ride', .4), hit(1, 'ped', .5), hit(3, 'ped', .5), hit(0, 'kick', .25)],
  train: b => [hit(0, 'kick', .8), hit(2, 'kick', .75), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => hit(i / 2, 'snare', i % 2 ? .28 : (i === 2 || i === 6 ? .75 : .4))), ...[0, 2, 4, 6].map(i => hit(i / 2, 'hhc', .4))],
  cut: b => [hit(0, 'kick', .6), hit(2, 'kick', .55), hit(1, 'snare', .5), hit(3, 'snare', .55)],
  onedrop: b => [hit(2, 'kick', .85), hit(2, 'stick', .8), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => hit(i / 2, 'hhc', i % 2 ? .4 : .5))],
  ska: b => [hit(0, 'kick', .8), hit(2, 'kick', .8), hit(1, 'snare', .8), hit(3, 'snare', .8), ...[.5, 1.5, 2.5, 3.5].map(t => hit(t, 'hhc', .55))],
  bossa: b => [hit(0, 'kick', .6), hit(1.5, 'kick', .45), hit(2, 'kick', .6), hit(3.5, 'kick', .45), ...(b.i % 2 ? [0, 1.5, 3] : [1, 2.5]).map(t => hit(t, 'stick', .55)), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => hit(i / 2, 'hhc', .3))],
  metal: b => [...Array.from({ length: 8 }, (_, i) => hit(i / 2, 'kick', .85)), hit(1, 'snare', .95), hit(3, 'snare', .95), ...[0, 1, 2, 3].map(i => hit(i, 'ride', .55))],
  waltz: b => [hit(0, 'kick', .75), hit(1, 'hhc', .45), hit(2, 'hhc', .45), hit(1, 'stick', .4), hit(2, 'stick', .4)],
  disco: b => [0, 1, 2, 3].flatMap(i => [hit(i, 'kick', .9), hit(i, 'hhc', .45), hit(i + .5, 'hho', .5)]).concat([hit(1, 'snare', .85), hit(3, 'snare', .85)]),
  lofi: b => [hit(0, 'kick', .7), hit(1.75, 'kick', .5), hit(2.5, 'kick', .55), hit(1, 'snare', .6), hit(3, 'snare', .65), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => hit(i / 2, 'hhc', i % 2 ? .25 : .4))],
  punk: b => [0, 1, 2, 3].flatMap(i => [hit(i, 'kick', .85), hit(i + .5, 'kick', .6)]).concat([hit(1, 'snare', .95), hit(3, 'snare', .95)], [0, 1, 2, 3, 4, 5, 6, 7].map(i => hit(i / 2, 'hhc', .6))),
  latin: b => [hit(0, 'kick', .8), hit(1.5, 'kick', .55), hit(2, 'kick', .75), hit(3.5, 'kick', .55), hit(1, 'snare', .7), hit(3, 'snare', .75), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => hit(i / 2, 'hhc', i % 2 ? .35 : .5))]
};
const BASS = {
  roots8: b => [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ t: i / 2, d: .45, m: b.r1, v: i % 2 ? .6 : .8 })),
  rootFifth: b => [{ t: 0, d: 1.4, m: b.r1, v: .85 }, { t: 1.5, d: .45, m: b.r1, v: .6 }, { t: 2, d: .9, m: b.r1 + 7, v: .75 }, { t: 3, d: .45, m: b.r1, v: .65 }, { t: 3.5, d: .45, m: b.app, v: .6 }],
  walk: b => { const third = b.r1 + (b.c.iv.includes(3) && !b.c.iv.includes(4) ? 3 : 4); return [{ t: 0, d: .9, m: b.r1, v: .85 }, { t: 1, d: .9, m: third, v: .7 }, { t: 2, d: .9, m: b.r1 + 7, v: .75 }, { t: 3, d: .9, m: b.app, v: .7 }]; },
  boogie: b => { const minor = b.c.iv.includes(3) && !b.c.iv.includes(4); const iv = minor ? [0, 3, 7, 10, 12, 10, 7, 3] : [0, 4, 7, 9, 10, 9, 7, 4]; return iv.map((x, i) => ({ t: i / 2, d: .45, m: b.r1 + x, v: i % 2 ? .6 : .8 })); },
  slow128: b => [{ t: 0, d: .9, m: b.r1, v: .85 }, { t: 1, d: .9, m: b.r1 + 7, v: .7 }, { t: 2, d: .9, m: b.r1 + 12, v: .75 }, { t: 3, d: .6, m: b.r1 + 7, v: .7 }, { t: 3 + 2 / 3, d: .3, m: b.app, v: .6 }],
  funk: b => [{ t: 0, d: .4, m: b.r1, v: .9 }, { t: .75, d: .2, m: b.r1, v: .6 }, { t: 1.5, d: .2, m: b.r1 + 12, v: .7 }, { t: 2, d: .4, m: b.r1, v: .8 }, { t: 2.75, d: .2, m: b.r1 + 10, v: .6 }, { t: 3.25, d: .2, m: b.r1 + 7, v: .65 }, { t: 3.5, d: .3, m: b.r1, v: .7 }],
  funkLight: b => [{ t: 0, d: .7, m: b.r1, v: .85 }, { t: 1.5, d: .4, m: b.r1 + 7, v: .65 }, { t: 2, d: .7, m: b.r1 + 12, v: .75 }, { t: 3, d: .4, m: b.r1 + 7, v: .65 }, { t: 3.5, d: .4, m: b.app, v: .6 }],
  reggae: b => [{ t: 0, d: .9, m: b.r1, v: .9 }, { t: 1.5, d: .4, m: b.r1 + 7, v: .7 }, { t: 2, d: .4, m: b.r1, v: .75 }, { t: 3, d: .4, m: b.r1 + 12, v: .7 }],
  bossa: b => [{ t: 0, d: 1.4, m: b.r1, v: .8 }, { t: 1.5, d: .45, m: b.r1 + 7, v: .6 }, { t: 2, d: 1.4, m: b.r1 + 7, v: .75 }, { t: 3.5, d: .45, m: b.r1, v: .6 }],
  country: b => [{ t: 0, d: .9, m: b.r1, v: .85 }, { t: 2, d: .9, m: b.r1 - 5, v: .75 }],
  octave: b => [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ t: i / 2, d: .4, m: b.r1 + (i % 2 ? 12 : 0), v: i % 2 ? .65 : .85 })),
  lofi: b => [{ t: 0, d: 1.4, m: b.r1, v: .8 }, { t: 2.5, d: .45, m: b.r1 + 7, v: .6 }, { t: 3, d: .9, m: b.r1, v: .7 }],
  latin: b => [{ t: 0, d: .45, m: b.r1, v: .8 }, { t: 1.5, d: .45, m: b.r1 + 7, v: .7 }, { t: 2, d: .45, m: b.r1, v: .75 }, { t: 3, d: .45, m: b.r1 + 7, v: .7 }, { t: 3.5, d: .45, m: b.r1, v: .65 }],
  waltz: b => [{ t: 0, d: .9, m: b.r1, v: .85 }, { t: 2, d: .9, m: b.r1 + 7, v: .6 }]
};
const chordStab = (b, t, d, v, notes = b.pv) => notes.map((m, k) => ({ t: t + k * .004, d, m, v }));
const strumNotes = (b, up) => (up ? b.gv.slice(-4).reverse() : b.gv);
const strum = (b, t, d, v, up) => strumNotes(b, up).map((m, k) => ({ t: t + k * .02, d, m, v: v * (1 - k * .03) }));
const COMP = {
  strum: b => [[0, 1, .8], [1, .5, .7], [1.5, .5, .55, 1], [2.5, .5, .55, 1], [3, .5, .7], [3.5, .5, .5, 1]].flatMap(([t, d, v, u]) => strum(b, t, d, v, u)),
  waltzStrum: b => [[0, 1, .8], [1, .5, .55, 1], [2, .5, .55, 1]].flatMap(([t, d, v, u]) => strum(b, t, d, v, u)),
  power8: b => [0, 1, 2, 3, 4, 5, 6, 7].flatMap(i => [b.r2, b.r2 + 7, b.r2 + 12].map(m => ({ t: i / 2, d: .35, m, v: i % 2 ? .6 : .8 }))),
  power16: b => Array.from({ length: 16 }, (_, i) => i).flatMap(i => [b.r2, b.r2 + 7].map(m => ({ t: i / 4, d: .2, m, v: i % 4 ? .55 : .8 }))),
  shuffleRiff: b => [0, 1, 2, 3, 4, 5, 6, 7].flatMap(i => [b.r2, b.r2 + (Math.floor(i / 2) % 2 ? 9 : 7)].map(m => ({ t: i / 2, d: .4, m, v: i % 2 ? .55 : .75 }))),
  arp: b => [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ t: i / 2, d: .48, m: b.arp[[0, 1, 2, 3, 4, 3, 2, 1][i]], v: i % 2 ? .55 : .7 })),
  arpTrip: b => Array.from({ length: 12 }, (_, i) => ({ t: i / 3, d: .32, m: b.arp[[0, 1, 2, 3, 2, 1][i % 6]], v: i % 3 ? .5 : .68 })),
  tremolo: b => Array.from({ length: 16 }, (_, i) => ({ t: i / 4, d: .22, m: b.arp[[3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 2, 2, 2, 2][i]], v: .55 })),
  chicken: b => [0, .75, 1.5, 2.25, 3, 3.75].flatMap((t, k) => (b.gv.slice(-3)).map(m => ({ t, d: .12, m, v: k % 2 ? .5 : .7 }))),
  skank: b => [1, 3].flatMap(t => chordStab(b, t, .25, .65, b.gv.slice(-3))),
  offbeat: b => [.5, 1.5, 2.5, 3.5].flatMap(t => chordStab(b, t, .25, .6, b.gv.slice(-3))),
  bossa: b => [{ t: 0, d: .9, m: b.r2, v: .7 }, { t: 2, d: .9, m: b.r2 + 7, v: .65 }, ...[0, 1.5, 2.5, 3].flatMap(t => chordStab(b, t, .4, .55, b.gv.slice(-3)))],
  charleston: b => [...chordStab(b, 0, .7, .65), ...chordStab(b, 1.5, .45, .55)],
  comp: b => [...chordStab(b, 0, 1.4, .6), ...chordStab(b, 1.5, .45, .5), ...chordStab(b, 2.5, 1.4, .55)],
  chords: b => [...chordStab(b, 0, 1.9, .55), ...chordStab(b, 2, 1.9, .5)],
  stabs: b => [...chordStab(b, 0, .3, .6), ...chordStab(b, 1.75, .25, .5), ...chordStab(b, 2.5, .3, .55)],
  pad: b => chordStab(b, 0, b.n - .05, .5),
  gospel: b => [0, 1, 2, 3].flatMap(t => chordStab(b, t, .6, t % 2 ? .5 : .6)),
  waltz: b => [{ t: 0, d: .9, m: b.r2, v: .7 }, ...chordStab(b, 1, .8, .5), ...chordStab(b, 2, .8, .5)],
  roll3: b => Array.from({ length: 6 }, (_, i) => ({ t: i / 2, d: .45, m: b.arp[[0, 2, 4, 1, 3, 4][i]] + 12, v: .55 })),
  roll: b => Array.from({ length: 8 }, (_, i) => ({ t: i / 2, d: .45, m: b.arp[[0, 2, 4, 1, 3, 0, 2, 4][i]] + 12, v: .55 })),
  arpKeys: b => [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ t: i / 2, d: .45, m: b.arp[[0, 2, 1, 3, 2, 4, 3, 2][i]] + 12, v: .5 }))
};

// ── one song
export function demoSpec(i) {
  const g = GENRES[i % GENRES.length], r = rng(7919 * (i + 1));
  const key = [4, 9, 7, 2, 0, 5, 10, 3, 11, 8, 1, 6][(Math.floor(i / GENRES.length) * 5 + i) % 12];
  const bpm = Math.round(g.bpm[0] + (g.bpm[1] - g.bpm[0]) * r());
  const pv = Math.floor(r() * g.prog.length);
  return { n: i + 1, genre: g.id, key, bpm, prog: pv, seed: (i + 1) * 31 };
}
export function demoTitle(s) { const g = GENRES.find(x => x.id === s.genre), minor = isMinor(g, s.prog, s); return `${g.name} in ${noteName(s.key, s.key, minor)}${minor ? ' minor' : ''}`; }
function isMinor(g, pv, spec) { if (spec && spec.minor != null) return !!spec.minor; if (g.minorBy === 'prog') return P[g.prog[pv][0]].startsWith('1:m'); return !!g.minor || P[g.prog[pv][0]].startsWith('1:m'); }
export const DEMOS = Array.from({ length: 500 }, (_, i) => { const s = demoSpec(i); return { ...s, title: `Demo ${String(i + 1).padStart(3, '0')} · ${demoTitle(s)} · ${s.bpm} BPM`, genreName: GENRES.find(x => x.id === s.genre).name }; });

// build the song: returns { midi, sections, barChords, key, title }
export function buildSong(spec, MidiCls, extra = {}) {
  const g = GENRES.find(x => x.id === spec.genre), r = rng(spec.seed), minor = isMinor(g, spec.prog, spec);
  const [num, den] = g.meter || [4, 4], compound = den === 8, beats = compound ? 4 : num;
  const qBpm = compound ? spec.bpm * 1.5 : spec.bpm, beatSec = 60 / spec.bpm;            // a "beat" = dotted quarter in 12/8
  const [vName, cName] = g.prog[spec.prog || 0]; const verse = (spec.verse || P[vName]).split('|'), chorus = (spec.chorus || spec.verse || P[cName]).split('|');
  const tonic = minor ? '1:m' : (verse[0].split(' ')[0]);
  const intro = verse.slice(-4), outro = chorus.slice(-4);
  const reps = spec.reps || 2;
  const plan = [['Intro', intro]]; for (let k = 1; k <= reps; k++) plan.push(['Verse ' + k, verse], ['Chorus ' + k, chorus]); plan.push(['Outro', outro], ['End', [tonic.endsWith(':7') ? '1:9' : tonic]]);
  if (extra.sections) plan.splice(0, plan.length, ...extra.sections(verse, chorus, intro, outro, tonic));
  const midi = new MidiCls(); midi.header.setTempo(qBpm); midi.header.timeSignatures.push({ ticks: 0, timeSignature: [num, den], measures: 0 }); midi.header.update();
  midi.header.name = extra.title || `Demo ${spec.n}`;
  const T = (bar, beat) => (bar * beats + beat) * beatSec;
  const swing = t => { if (!g.swing || compound) return t; const f = t - Math.floor(t); return Math.abs(f - .5) < 1e-6 ? Math.floor(t) + 2 / 3 : Math.abs(f - .25) < 1e-6 ? Math.floor(t) + 1 / 3 : Math.abs(f - .75) < 1e-6 ? Math.floor(t) + 5 / 6 : t; };
  const mk = (name, prog, ch) => { const t = midi.addTrack(); t.name = name; t.instrument.number = prog; t.channel = ch; return t; };
  const drums = mk('Drums', 0, 9), bass = mk('Bass', g.bassProg || 33, 1);
  const gtr = mk(g.keysIsGtr ? 'Guitar' : guitarName(g.gtr[1]), g.gtr[1], 2), keys = mk(g.keysIsGtr ? 'Banjo' : keysName(g.keys[1]), g.keys[1], 3);
  const bars = []; plan.forEach(([lab, prog]) => prog.forEach((cell, i) => bars.push({ lab, i, n: prog.length, chords: cell.split(' ').map(tok => chordOf(tok, spec.key)) })));
  const barChords = [], sections = [];
  const add = (track, list, bar, scaleBeat = 1) => { for (const e of list) { const t0 = swing(e.t), t1 = swing(e.t + e.d); const time = T(bar, t0) + (r() - .5) * .008, dur = Math.max(.04, (t1 - t0) * beatSec * scaleBeat); if (e.m < 20 || e.m > 108) continue; track.addNote({ midi: Math.round(e.m), time: Math.max(0, time), duration: dur, velocity: Math.max(.05, Math.min(1, e.v * (.92 + r() * .16))) }); } };
  bars.forEach((b, bi) => {
    if (b.i === 0) sections.push({ text: b.lab, ticks: midi.header.secondsToTicks(T(bi, 0)) });
    const isEnd = b.lab === 'End', parts = b.chords.length, last = bi === bars.length - 1;
    barChords.push(b.chords.map((c, k) => ({ frac: k / parts, ch: chordName(c, spec.key, minor) })));
    b.chords.forEach((c, k) => {
      const seg = beats / parts, off = k * seg, nextC = k + 1 < parts ? b.chords[k + 1] : (bars[bi + 1] ? bars[bi + 1].chords[0] : c);
      const r1 = 36 + ((c.root - 4 + 12) % 12) + 4 - (c.root >= 8 ? 12 : 0) + (c.root < 4 ? 12 : 0) - 12 + 12;
      const bassRoot = 28 + ((c.root - 4 + 12) % 12), nr = 28 + ((nextC.root - 4 + 12) % 12);
      const app = nr + (nr > bassRoot ? -1 : 1);
      const gs = guitarShape(chordName(c, spec.key, minor)), TUN = [40, 45, 50, 55, 59, 64];
      const gv = gs.map((f, s) => f == null ? null : TUN[s] + f).filter(x => x != null);
      const pv = QUAL[c.q].map(i => 48 + c.root + i).map(m => m > 72 ? m - 12 : m).sort((a, b2) => a - b2);
      const arp = [0, ...c.iv.filter(i => i && i < 12), 12, 12 + (c.iv[1] || 4)].slice(0, 5).map(i => 52 + ((c.root - 4 + 12) % 12) + i);
      while (arp.length < 5) arp.push(arp[arp.length - 1] + 5);
      const ctx = { c, r1: bassRoot, r2: 40 + ((c.root - 4 + 12) % 12), app, gv, pv, arp, n: seg, i: bi, jazzy: g.drums === 'jazz' };
      const clip = list => list.filter(e => e.t < seg - 1e-6).map(e => ({ ...e, t: e.t + off, d: Math.min(e.d, seg - e.t) }));
      if (isEnd) {          // the last bar: one hit and let it ring
        add(drums, [hit(off, 'kick', .9), hit(off, 'crash', .8, 2)], bi); add(bass, [{ t: off, d: beats * .9, m: bassRoot, v: .85 }], bi);
        add(gtr, strum(ctx, off, beats * .9, .75), bi); add(keys, chordStab(ctx, off, beats * .9, .6), bi); return;
      }
      if (k === 0) add(drums, (b.i === 0 ? [hit(0, 'crash', .75, 1)] : []).concat(DRUMS[g.drums](ctx).filter(e => e.t < beats)), bi);
      if (k === 0 && b.i === b.n - 1 && !last && g.drums !== 'jazz') add(drums, [beats - 1, beats - .75, beats - .5, beats - .25].map((t, j) => hit(t, j < 2 ? 'snare' : 'tom1', .55 + j * .1)), bi);
      add(bass, clip(BASS[g.bass](ctx)), bi);
      add(gtr, clip(COMP[g.gtr[0]](ctx)), bi);
      add(keys, clip(COMP[g.keys[0]](ctx)), bi);
    });
  });
  // a lesson line (exercise) on its own guitar track, keeping each note's string and fret for the fretboard
  let lessonNotes = null;
  if (extra.lesson) {
    const lt = mk('Lesson line', extra.lessonProgram || 27, 4); lessonNotes = [];
    const ctxBars = bars.map((b, bi) => ({ lab: b.lab, chords: b.chords, t0: T(bi, 0), beats }));
    for (const e of extra.lesson(ctxBars, { beats, swing: g.swing && !compound, compound })) {
      const tt = swing(e.beat), time = T(e.bar, tt), dur = Math.max(.06, (swing(e.beat + e.dur) - tt) * beatSec * .95);
      lt.addNote({ midi: e.midi, time, duration: dur, velocity: e.v || .7 }); lessonNotes.push({ time, end: time + dur, midi: e.midi, string: e.string, fret: e.fret, vel: e.v || .7 });
    }
  }
  for (const s of sections) midi.header.meta.push({ type: 'marker', text: s.text, ticks: s.ticks });
  return { lessonNotes, midi, sections, barChords, key: { root: spec.key, minor }, title: extra.title || demoTitle(spec), bpm: spec.bpm, meter: `${num}/${den}`, genre: g };
}
function guitarName(p) { return { 24: 'Nylon Guitar', 25: 'Acoustic Guitar', 26: 'Jazz Guitar', 27: 'Clean Guitar', 28: 'Funk Guitar', 29: 'Overdrive Guitar', 30: 'Distortion Guitar' }[p] || 'Guitar'; }
function keysName(p) { return { 0: 'Piano', 4: 'Electric Piano', 16: 'Organ', 48: 'Strings', 89: 'Synth Pad', 105: 'Banjo' }[p] || 'Keys'; }
