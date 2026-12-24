/* 500 more tab exercises, in sets. Most sets are drills worked out from a scale or a chord shape, so every note is where a hand can reach it;
 * the riffs and licks at the end are written out by hand, all original.
 * Short tab: string letter (E A D G B e) + fret, then h p s b r as in view-tabs.js. "*" adds the fifth above (a power chord), "+" joins notes. */
(function () {
  const STD = [40, 45, 50, 55, 59, 64], out = [];
  const tok = (s, f, t) => `${6 - s}:${f}${t || ''}`;
  const pad = (a) => { a = a.slice(); while (a.length % 8) a.push('_'); return a.join(' '); };
  const LV = ['Beginner', 'Intermediate', 'Advanced'];
  function set(cat, name, list) { list.forEach((e) => out.push({ id: e.id, cat, set: name, title: e.title, level: LV[e.lv], bpm: e.bpm, desc: e.desc, tips: e.tips, tab: Array.isArray(e.tab) ? pad(e.tab) : e.tab })); }
  const perms = (a) => (a.length < 2 ? [a] : a.flatMap((x, i) => perms(a.filter((_, j) => j !== i)).map((p) => [x, ...p])));
  const FING = ['', 'index', 'middle', 'ring', 'pinky'];

  // ---------- Warm-ups ----------
  const P4 = perms([1, 2, 3, 4]);
  set('Warm-ups', 'Finger orders', P4.filter((p) => !['1234', '1324'].includes(p.join(''))).map((p) => {
    const a = []; for (let s = 0; s < 6; s++) p.forEach((f) => a.push(tok(s, f))); for (let s = 5; s >= 0; s--) p.slice().reverse().forEach((f) => a.push(tok(s, f)));
    const jump = p.reduce((n, x, i) => n + (i && Math.abs(x - p[i - 1]) > 1 ? 1 : 0), 0);
    return { id: 'order' + p.join(''), title: `Fingers ${p.join('-')}`, lv: jump > 1 ? 1 : 0, bpm: jump > 1 ? 60 : 66, tab: a,
      desc: `One finger per fret, in the order ${p.map((x) => FING[x]).join(', ')}. The order turns round on the way back.`,
      tips: ['Finger 1 stays on fret 1, finger 2 on fret 2, and so on.', 'Keep unused fingers close to the strings.', 'If a note buzzes, slow down before you press harder.'] };
  }));
  set('Warm-ups', 'Two-string spiders', P4.filter((p) => p.join('') !== '1324').map((p) => {
    const a = []; for (let s = 0; s < 5; s++) p.forEach((f, i) => a.push(tok(s + (i % 2), f))); for (let s = 4; s >= 0; s--) p.slice().reverse().forEach((f, i) => a.push(tok(s + ((i + 1) % 2), f)));
    return { id: 'spider' + p.join(''), title: `Spider ${p.join('-')}`, lv: 1, bpm: 58, tab: a,
      desc: `The same four fingers, ${p.join('-')}, but every note changes string. Fingers ${p[0]} and ${p[2]} share one string, ${p[1]} and ${p[3]} the other.`,
      tips: ['Move one finger at a time and leave the rest where they are.', 'Pick down on the lower string and up on the higher one, then try the reverse.'] };
  }));
  set('Warm-ups', 'Finger pairs', [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]].map(([x, y]) => {
    const a = []; for (let s = 0; s < 6; s++) a.push(tok(s, x + 4), tok(s, y + 4), tok(s, x + 4), tok(s, y + 4)); for (let s = 5; s >= 0; s--) a.push(tok(s, y + 4), tok(s, x + 4), tok(s, y + 4), tok(s, x + 4));
    return { id: `pair${x}${y}`, title: `Fingers ${x} and ${y} only`, lv: x > 1 && y === 4 ? 1 : 0, bpm: 72, tab: a,
      desc: `Just your ${FING[x]} and ${FING[y]} fingers, back and forth on every string at the 5th fret.`, tips: ['Both notes should be the same length and loudness.', x === 3 ? 'These two share a tendon, so this is the hardest pair. Go gently.' : 'Lift only as far as you need to.'] };
  }));

  // ---------- Picking hand ----------
  // chords for fingerpicking: bass notes (first, second) and the frets on the top three strings
  const CH = { C: ['A3', 'D2', 0, 1, 0], G: ['E3', 'D0', 0, 0, 3], Am: ['A0', 'D2', 2, 1, 0], F: ['E1', 'D3', 2, 1, 1], Em: ['E0', 'D2', 0, 0, 0], D: ['D0', 'A0', 2, 3, 2], Dm: ['D0', 'A0', 2, 3, 1], E: ['E0', 'D2', 1, 0, 0], A: ['A0', 'D2', 2, 2, 0],
    A7: ['A0', 'D2', 0, 2, 0], D7: ['D0', 'A0', 2, 1, 2], E7: ['E0', 'D0', 1, 0, 0], G7: ['E3', 'D0', 0, 0, 1], B7: ['A2', 'D1', 2, 0, 2], Bm: ['A2', 'D4', 4, 3, 2], Cmaj7: ['A3', 'D2', 0, 0, 0], Am7: ['A0', 'D2', 0, 1, 0], Em7: ['E0', 'D0', 0, 0, 0], Dm7: ['D0', 'A0', 2, 1, 1], Cadd9: ['A3', 'D2', 0, 3, 0] };
  const LET = 'EADGBe';
  const bassTok = (b) => tok(LET.indexOf(b[0]), b.slice(1));
  const pim = (c, k) => (k === 'p' ? bassTok(CH[c][0]) : k === 'P' ? bassTok(CH[c][1]) : k === 'i' ? tok(3, CH[c][2]) : k === 'm' ? tok(4, CH[c][3]) : k === 'a' ? tok(5, CH[c][4]) : k);
  const pimBar = (c, pat) => pat.split(' ').map((g) => [...g].map((k) => pim(c, k)).join('+'));
  const LOOPS = ['C G Am F', 'G D Em C', 'Am F C G', 'D A Bm G', 'Em C G D', 'G Em C D', 'C Am Dm G7', 'A D E7 A', 'Am G F E', 'Em Am B7 Em', 'C Cmaj7 F G', 'D G A7 D', 'Am Dm E7 Am', 'G Cadd9 D G', 'Em7 Cadd9 G D', 'C E7 Am F', 'Dm Am E7 Am', 'G B7 C D7', 'Am7 D7 G Cmaj7', 'E A B7 E'];
  const loopName = (l) => l.split(' ').join(' – ');
  const ARP = ['p i m a m i m i', 'p i m i a i m i', 'p a m i m a m i', 'p m i a m i a m', 'p i a m i a m i', 'p a i m p a i m', 'p i m a p i m a', 'p a m i p a m i', 'p m a i p m a i', 'p i m p i m p i', 'p m i p m i p m', 'p i a i m i a i', 'p a i a m a i a', 'p m a m i m a m', 'p i m i p i m i', 'p i p m p a p m', 'p i m a i m a m', 'p a m a i a m a', 'p m i m a m i m', 'p i a m p i a m',
    'p i m a P i m a', 'p a m i P a m i', 'p i m i P i m i', 'p m i m P m i m', 'p i a i P i a i', 'p i P i p i P i', 'p m P m p a P a', 'p i P m p a P m', 'p a P m p i P m', 'p m i a P m i a',
    'p i ma i p i ma i', 'p ma i ma p ma i ma', 'p i ma i P i ma i', 'p ima _ ima p ima _ ima', 'p _ ima _ P _ ima _', 'pa i m i pa i m i', 'pa m i m Pa m i m', 'pm i a i Pm i a i', 'pi m a m Pi m a m', 'pima _ i m a m i m',
    'p _ i m a _ m i', 'p i _ m a _ m i', 'p _ m i _ a m i', 'p i m _ a m i _', 'pa _ i m _ a i m'];
  set('Picking', 'Fingerpicking patterns', ARP.map((pat, k) => {
    const loop = LOOPS[(k * 7) % LOOPS.length], steps = pat.split(' '), pinch = steps.some((x) => x.length > 1 && x !== '_');
    return { id: 'arp-' + pat.replace(/ /g, ''), title: `${steps.map((x) => (x === '_' ? '·' : x)).join(' ')}`, lv: /P/.test(pat) || pinch ? 1 : 0, bpm: /P/.test(pat) ? 68 : 74, tab: loop.split(' ').flatMap((c) => pimBar(c, pat)),
      desc: `One picking pattern over ${loopName(loop)}, a bar each. p is your thumb, i your index, m your middle and a your ring finger.`,
      tips: [`Thumb on the bass strings${/P/.test(pat) ? ' (capital P is the second bass note)' : ''}, i on string 3, m on string 2, a on string 1.`, pinch ? 'Letters written together are plucked at the same moment.' : 'Say the letters out loud until your hand knows them.', 'Learn it on the first chord before you start changing.'] };
  }));
  const TRAV = ['p . P . p . P .', 'p i P . p i P .', 'p . P i p . P i', 'p m P i p m P i', 'p a P i p m P i', 'p . P m p i P m', 'pa . P i p m P .', 'pm . P i p a P i', 'pa . P m p . P m', 'pa . P m p i P m', 'p . Pa . p . Pm .', 'p . Pm i p a P i', 'pa i P m p i P .', 'p a P m p . P i', 'pm . P a p . P a', 'pa . P i pm . P i', 'p . P a p m P i', 'pm i P a p i P m', 'p i P a p m P a', 'pa m P i p a P m'];
  set('Picking', 'Alternating thumb', TRAV.map((pat, k) => {
    const loop = LOOPS[(k * 3 + 1) % LOOPS.length], p = pat.replace(/\./g, '_');
    return { id: 'travis-' + pat.replace(/ /g, ''), title: k ? pat.replace(/\./g, '·') : 'Thumb alone', lv: k < 4 ? 0 : k < 14 ? 1 : 2, bpm: 66 + (k < 4 ? 8 : 0), tab: loop.split(' ').flatMap((c) => pimBar(c, p)),
      desc: `The thumb swaps between two bass notes on every beat${k ? ' while the fingers fill in around it' : ''}, over ${loopName(loop)}. This is the engine of folk and country picking.`,
      tips: ['Thumb on every beat: p is the first bass note, P the second.', 'If it falls apart, go back to the thumb alone and add one finger note at a time.'] };
  }));
  const SKIPS = [['Outside strings', '6 1 5 2 4 3 5 2'], ['Every other string', '6 4 5 3 4 2 3 1'], ['Down the pairs', '1 2 2 3 3 4 4 5'], ['Up in threes', '6 5 4 5 4 3 4 3 2 3 2 1 2 3 4 5'], ['Down in threes', '1 2 3 2 3 4 3 4 5 4 5 6 5 4 3 2'], ['Bass pedal', '6 5 6 4 6 3 6 2 6 1 6 2 6 3 6 4'], ['Treble pedal', '1 2 1 3 1 4 1 5 1 6 1 5 1 4 1 3'], ['Skip two', '6 3 5 2 4 1 5 2'], ['Zigzag', '6 4 5 3 4 2 3 1 2 3 1 2 4 3 5 4'], ['Wide leaps', '6 2 5 1 6 2 5 1 4 1 5 2 6 3 4 1'], ['Rolling fours', '6 5 4 3 5 4 3 2 4 3 2 1 3 4 5 6'], ['Inside picking', '5 4 5 4 4 3 4 3 3 2 3 2 2 1 2 1'], ['Outside picking', '4 5 4 5 3 4 3 4 2 3 2 3 1 2 1 2'], ['There and back', '6 5 4 3 2 1 2 3 4 5 6 5 4 3 4 5'], ['Doubles and skips', '6 6 4 4 5 5 3 3 4 4 2 2 3 3 1 1']];
  set('Picking', 'String crossing', SKIPS.map(([title, o], k) => {
    const chord = [['E minor', [0, 2, 2, 0, 0, 0]], ['G', [3, 2, 0, 0, 0, 3]], ['E', [0, 2, 2, 1, 0, 0]]][k % 3];
    return { id: 'cross-' + title.toLowerCase().replace(/ /g, '-'), title, lv: k % 3 === 0 && k < 7 ? 0 : 1, bpm: 72, tab: o.split(' ').map((s) => tok(6 - s, chord[1][6 - s])),
      desc: `Hold ${chord[0]} the whole time and let your picking hand do the work, crossing strings in the order ${o.split(' ').slice(0, 8).join('-')}${o.split(' ').length > 8 ? '…' : ''}`,
      tips: ['Strict down-up picking, whatever the string.', 'Aim for the next string before you need it.', 'Hold the whole chord so every note rings.'] };
  }));

  // ---------- Scales: walk a scale inside one hand position, never missing a note ----------
  const SC = { minpent: ['minor pentatonic', [0, 3, 5, 7, 10], 9], majpent: ['major pentatonic', [0, 2, 4, 7, 9], 7], blues: ['blues scale', [0, 3, 5, 6, 7, 10], 4], major: ['major scale', [0, 2, 4, 5, 7, 9, 11], 7], minor: ['natural minor scale', [0, 2, 3, 5, 7, 8, 10], 9], harm: ['harmonic minor scale', [0, 2, 3, 5, 7, 8, 11], 4], dorian: ['Dorian mode', [0, 2, 3, 5, 7, 9, 10], 4], mixo: ['Mixolydian mode', [0, 2, 4, 5, 7, 9, 10], 4], lydian: ['Lydian mode', [0, 2, 4, 6, 7, 9, 11], 10], phryg: ['Phrygian mode', [0, 1, 3, 5, 7, 8, 10], 7] }; // keys chosen so that no two share all their notes
  const NN = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  function walk(iv, root, lo) {
    const inS = (m) => iv.includes((((m - root) % 12) + 12) % 12), cells = [], edge = Math.max(0, lo - 1); let s = 0, f = lo; while (!inS(STD[0] + f)) f++;
    for (;;) {
      cells.push({ s, f, m: STD[s] + f }); let m = STD[s] + f + 1; while (!inS(m)) m++;
      const here = m - STD[s], up = s < 5 ? m - STD[s + 1] : -99;
      if (here <= lo + 3 || (here === lo + 4 && up < edge)) f = here; else if (s < 5 && up >= edge) { s++; f = up; } else break;
    }
    return cells;
  }
  /** the five or so boxes of a scale: the tidiest hand position that starts near each scale note on the low string */
  function boxes(id) {
    const [, iv, root] = SC[id], res = [];
    for (let f = 0; f < 12; f++) {
      if (!iv.includes((((40 + f - root) % 12) + 12) % 12)) continue;
      const tries = [f, f - 1].filter((lo) => lo >= 0).map((lo) => { const c = walk(iv, root, lo), fr = c.map((x) => x.f); return { lo: f, c, span: Math.max(...fr) - Math.min(...fr), top: c[c.length - 1].s }; }).filter((x) => x.top === 5);
      const b = tries.sort((x, y) => x.span - y.span)[0], same = (x, y) => x && y && x.c.map((n) => n.m - n.s * 99).join() === y.c.map((n) => n.m - n.s * 99).join();
      if (b && !res.some((x) => same(x, b))) res.push(b);
    }
    return res;
  }
  const upDown = (c) => c.concat(c.slice(0, -1).reverse()).map((x) => tok(x.s, x.f));
  const pos = (n) => (n ? `from fret ${n}` : 'open position');
  const key = (id) => `${NN[SC[id][2]]} ${SC[id][0]}`;
  const boxList = {}; Object.keys(SC).forEach((id) => { boxList[id] = boxes(id); });
  Object.keys(SC).forEach((id) => {
    set('Scales', key(id)[0].toUpperCase() + key(id).slice(1), boxList[id].map((b) => ({ id: `box-${id}-${b.lo}`, title: `Up and down, ${pos(b.lo)}`, lv: SC[id][1].length < 6 ? 0 : 1, bpm: SC[id][1].length < 6 ? 72 : 68, tab: upDown(b.c),
      desc: `Every note of the ${key(id)} that your hand can reach without moving, up and back.`, tips: ['One finger per fret, and keep your hand still.', `Listen for ${NN[SC[id][2]]}: that's home.`, 'Alternate pick, down-up, all the way.'] })));
  });
  const SEQ = [
    ['threes', 'in threes', 'groups of three: 1-2-3, 2-3-4, 3-4-5', (n) => n.slice(0, -2).flatMap((_, i) => [i, i + 1, i + 2]), 1], ['fours', 'in fours', 'groups of four: 1-2-3-4, 2-3-4-5', (n) => n.slice(0, -3).flatMap((_, i) => [i, i + 1, i + 2, i + 3]), 1],
    ['skips', 'skipping a note', 'jumps over one note and back: 1-3, 2-4, 3-5', (n) => n.slice(0, -2).flatMap((_, i) => [i, i + 2]), 1], ['wide', 'in wide skips', 'jumps over two notes: 1-4, 2-5, 3-6', (n) => n.slice(0, -3).flatMap((_, i) => [i, i + 3]), 2],
    ['turn', 'with a turn', 'three steps up and one back: 1-2-3-2', (n) => n.slice(0, -2).flatMap((_, i) => [i, i + 1, i + 2, i + 1]), 1], ['downthrees', 'descending threes', 'groups of three from the top down', (n) => n.slice(0, -2).flatMap((_, i) => { const k = n.length - 1 - i; return [k, k - 1, k - 2]; }), 1],
    ['downfours', 'descending fours', 'groups of four from the top down', (n) => n.slice(0, -3).flatMap((_, i) => { const k = n.length - 1 - i; return [k, k - 1, k - 2, k - 3]; }), 2], ['back', 'two up, one back', 'a climb that keeps slipping: 1-3-2, 2-4-3', (n) => n.slice(0, -2).flatMap((_, i) => [i, i + 2, i + 1]), 1]];
  SEQ.forEach(([sid, sname, what, fn, lv], k) => {
    set('Scales', 'Patterns ' + sname, Object.keys(SC).filter((id) => !(sid === 'threes' && id === 'minpent')).map((id, j) => {
      const bx = boxList[id], b = bx[(k + j * 2) % bx.length];
      return { id: `seq-${sid}-${id}`, title: `${key(id)}`, lv, bpm: 64, tab: fn(b.c).map((i) => tok(b.c[i].s, b.c[i].f)),
        desc: `The ${key(id)}, ${pos(b.lo)}, played as ${what}. This is how a scale starts to sound like a solo.`, tips: ['Learn the plain scale in this position first.', 'Accent the first note of each group.', 'Go only as fast as you can stay even.'] };
    }));
  });

  // ---------- Arpeggios ----------
  const AR = [['maj', 'major', [0, 4, 7]], ['min', 'minor', [0, 3, 7]], ['7', 'dominant 7', [0, 4, 7, 10]], ['maj7', 'major 7', [0, 4, 7, 11]], ['m7', 'minor 7', [0, 3, 7, 10]], ['m7b5', 'half-diminished', [0, 3, 6, 10]], ['dim', 'diminished 7', [0, 3, 6, 9]], ['aug', 'augmented', [0, 4, 8]], ['sus4', 'suspended 4', [0, 5, 7]], ['add9', 'added 9', [0, 2, 4, 7]]];
  function arpShape(iv, root, s0) { // from the root on string s0, stay within reach of its fret
    let r = (((root - STD[s0]) % 12) + 12) % 12; if (r < 3) r += 12; const lo = r - 1, c = []; let s = s0, f = r;
    for (;;) { c.push({ s, f }); let m = STD[s] + f + 1; while (!iv.includes((((m - root) % 12) + 12) % 12)) m++; if (m - STD[s] <= lo + 4) f = m - STD[s]; else { let n = s + 1; while (n < 6 && m - STD[n] > lo + 4) n++; if (n > 5 || m - STD[n] < lo - 1) break; s = n; f = m - STD[n]; } }
    return c;
  }
  [[0, 'Arpeggios from the 6th string', 'A', 9], [1, 'Arpeggios from the 5th string', 'D', 2]].forEach(([s0, name, kn, kp]) => {
    set('Arpeggios', name, AR.map(([id, q, iv]) => ({ id: `arpg-${id}-${s0}`, title: `${kn} ${q}`, lv: iv.length < 4 ? 1 : 2, bpm: 62, tab: upDown(arpShape(iv, kp, s0)),
      desc: `The notes of a ${kn} ${q} chord, one at a time, from the root on the ${s0 ? '5th' : '6th'} string to the top and back.`, tips: ['Lift each finger as you leave its string, so the notes do not blur into a chord.', 'It moves: start on any root to change key.'] })));
  });
  // triads on three neighboring strings, following a progression
  const TRI = { maj: [0, 4, 7], min: [0, 3, 7] };
  function triad(root, q, top, near) { // closest inversion to fret `near` on strings top-2..top
    let best = null; const pcs = TRI[q].map((i) => (root + i) % 12);
    for (let inv = 0; inv < 3; inv++) { const want = [0, 1, 2].map((k) => pcs[(inv + k) % 3]), fr = want.map((pc, k) => (((pc - STD[top - 2 + k]) % 12) + 12) % 12);
      [0, 12].forEach((o) => { const g = fr.map((f) => f + o), hi = Math.max(...g); [g, g.map((f) => (hi - f > 5 ? f + 12 : f))].forEach((h) => { if (Math.max(...h) > 15 || Math.max(...h) - Math.min(...h) > 4) return; const d = Math.abs((h[0] + h[1] + h[2]) / 3 - near); if (!best || d < best.d) best = { d, h }; }); }); }
    return best.h.map((f, k) => ({ s: top - 2 + k, f }));
  }
  const parse = (c) => { const m = c.match(/^([A-G][#b]?)(m?)$/); return [NN.indexOf(m[1]), m[2] ? 'min' : 'maj']; };
  const TL = ['C G Am F', 'G D Em C', 'D A Bm G', 'A E F#m D', 'E B C#m A', 'F C Dm Bb', 'Am F C G', 'Em C G D', 'Bm G D A', 'Dm Bb F C'], ROLL = [[0, 1, 2, 1, 0, 1, 2, 1], [2, 1, 0, 1, 2, 1, 0, 1], [0, 1, 2, 0, 1, 2, 0, 1], [0, 2, 1, 2, 0, 2, 1, 2]];
  [[5, 'Triads on strings 3-2-1'], [4, 'Triads on strings 4-3-2']].forEach(([top, name]) => {
    set('Arpeggios', name, TL.map((l, k) => { let near = 5; const roll = ROLL[(k + top) % 4];
      return { id: `triad-${top}-${l.replace(/ /g, '').replace(/#/g, 's')}`, title: loopName(l), lv: 1, bpm: 70, tab: l.split(' ').flatMap((c) => { const t = triad(...parse(c), top, near); near = (t[0].f + t[1].f + t[2].f) / 3; return roll.map((i) => tok(t[i].s, t[i].f)); }),
        desc: `Four small chords on three strings, always moving to the nearest shape: ${loopName(l)}.`, tips: ['Look for the finger that can stay put or slide.', 'Hold each shape for its whole bar.', 'Then strum the shapes instead of picking them.'] }; }));
  });

  // ---------- Technique ----------
  const pairs = (c) => { const by = {}; c.forEach((x) => { (by[x.s] = by[x.s] || []).push(x); }); return Object.values(by).filter((a) => a.length > 1).map((a) => a.slice(0, 2)); };
  const LEG = [['minpent', 'A minor pentatonic'], ['majpent', 'G major pentatonic']];
  LEG.forEach(([id, nm]) => {
    set('Technique', `Hammer and pull, ${nm}`, boxList[id].flatMap((b) => [
      { id: `ham-${id}-${b.lo}`, title: `Hammer-ons, ${pos(b.lo)}`, lv: 0, bpm: 66, tab: pairs(b.c).flatMap(([x, y]) => [tok(x.s, x.f), tok(y.s, y.f, 'h'), tok(x.s, x.f), tok(y.s, y.f, 'h')]), desc: `Pick the lower note, hammer the higher one, twice on each string of the ${nm} box.`, tips: ['Hammer with the very tip of the finger, just behind the fret.', 'The second note should be as loud as the first.'] },
      { id: `pul-${id}-${b.lo}`, title: `Pull-offs, ${pos(b.lo)}`, lv: 1, bpm: 66, tab: pairs(b.c).reverse().flatMap(([x, y]) => [tok(y.s, y.f), tok(x.s, x.f, 'p'), tok(y.s, y.f), tok(x.s, x.f, 'p')]), desc: `From the top string down: pick the higher note and pull off to the lower one, twice on each string.`, tips: ['Have the lower finger waiting before you pull.', 'Pull down toward the floor, not straight off.'] }]));
  });
  const three = (iv, root, start) => { let m = STD[0] + start; const inS = (x) => iv.includes((((x - root) % 12) + 12) % 12), c = []; for (let s = 0; s < 6; s++) for (let k = 0; k < 3; k++) { while (!inS(m)) m++; c.push({ s, f: m - STD[s] }); m++; } return c; };
  set('Technique', 'Three-note legato', [['major', 0], ['dorian', 2], ['phryg', 4], ['lydian', 5], ['mixo', 7], ['minor', 9], ['harm', 4]].map(([id, root]) => {
    const start = (((root - 40) % 12) + 12) % 12, c = three(SC[id][1], root, start), top = Math.max(...c.map((x) => x.f)), use = top > 15 ? c.map((x) => ({ s: x.s, f: x.f - 12 })) : c;
    return { id: 'leg3-' + id, title: `${NN[root]} ${SC[id][0]}`, lv: 2, bpm: 60, ok: use.every((x) => x.f >= 0), tab: use.map((x, i) => tok(x.s, x.f, i % 3 ? 'h' : '')).concat(['_', '_']), desc: 'Three notes on every string: pick the first, hammer the other two. The whole scale in six pick strokes.', tips: ['Keep all three notes the same length. The last one likes to rush.', 'Low frets are a stretch. Drop your wrist to give your fingers room.'] };
  }).filter((e) => e.ok));
  set('Technique', 'Trills on one string', [[5, 7, 3], [5, 8, 4], [7, 8, 3], [7, 10, 4], [5, 6, 2], [9, 12, 5]].map(([a, b, s]) => ({ id: `trill-${s}-${a}-${b}`, title: `Frets ${a} and ${b}, string ${6 - s}`, lv: 1, bpm: 68,
    tab: [tok(s, a), tok(s, b, 'h'), tok(s, a, 'p'), tok(s, b, 'h'), tok(s, a, 'p'), tok(s, b, 'h'), tok(s, a, 'p'), '_', tok(s, b), tok(s, a, 'p'), tok(s, b, 'h'), tok(s, a, 'p'), tok(s, b, 'h'), tok(s, a, 'p'), tok(s, b, 'h'), '_'], desc: `One pick stroke, then hammer and pull between frets ${a} and ${b} for as long as it lasts. Then start from the top note.`, tips: ['Pick only the first note after each rest.', 'Small movements. If your forearm burns, stop and shake it out.'] })));
  const slideUp = (id) => { const [, iv, root] = SC[id]; return [2, 3, 4, 5].map((s) => { const f = []; for (let x = 2; x <= 14; x++) if (iv.includes((((STD[s] + x - root) % 12) + 12) % 12)) f.push(x); return [s, f.slice(0, 5)]; }); };
  ['minpent', 'major'].forEach((id) => set('Technique', `Slides, ${key(id)}`, slideUp(id).map(([s, f]) => ({ id: `slide-${id}-${s}`, title: `Along string ${6 - s}`, lv: 0, bpm: 64,
    tab: [tok(s, f[0]), tok(s, f[1], 's'), '_', tok(s, f[1]), tok(s, f[2], 's'), '_', tok(s, f[2]), tok(s, f[3], 's'), '_', tok(s, f[4], 's'), '_', '_', tok(s, f[3], 's'), tok(s, f[2], 's'), tok(s, f[1], 's'), tok(s, f[0], 's')], desc: `The ${key(id)} up one string, sliding into each new note, then all the way back down.`, tips: ['Look at the fret you are sliding to, not your finger.', 'Keep pressing while you move, or the note dies.'] }))));
  const DS = [['Thirds', 2, [[3, 4], [4, 5]], 'sweet, close harmony'], ['Sixths', 5, [[2, 4], [3, 5]], 'open and soulful'], ['Octaves', 7, [[1, 3], [2, 4], [0, 2]], 'one note, twice as big'], ['Tenths', 9, [[1, 4], [0, 3]], 'wide and singing']];
  const DK = [['C', 0], ['G', 7], ['D', 2]];
  set('Technique', 'Double stops', DS.flatMap(([name, step, strs, feel]) => strs.flatMap(([lo, hi]) => DK.map(([kn, root]) => {
    const M = SC.major[1], at = (d) => root + M[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7), seq = []; let d0 = 0; while (at(d0) < STD[lo] + 1 || at(d0 + step) < STD[hi] + 1) d0++;
    for (let d = d0; d < d0 + 8; d++) { const a = at(d) - STD[lo], b = at(d + step) - STD[hi]; if (a > 15 || b > 15) break; seq.push(`${tok(lo, a)}+${tok(hi, b)}`); }
    const n = seq.slice(0, 8), t = n.concat(n.slice(0, -1).reverse()).flatMap((x) => [x, '_']);
    return { id: `ds-${name.toLowerCase()}-${lo}${hi}-${kn}`, title: `${name} in ${kn}, strings ${6 - lo} and ${6 - hi}`, lv: name === 'Tenths' ? 2 : 1, bpm: 72, tab: t, desc: `Two notes at once, ${feel}, climbing the ${kn} major scale and coming home.`, tips: [hi - lo > 1 ? 'Mute the strings in between with the underside of your finger.' : 'Press both strings evenly.', 'Shift with one finger staying in touch with its string.'] };
  }))));

  // ---------- Riffs, licks and bass runs, written out ----------
  const conv = (t) => t.trim().split(/\s+/).filter((x) => x !== '|').map((x) => (x === '-' || x === '_' ? x : x.split('+').map((n) => {
    const pw = n.endsWith('*'), m = n.replace('*', '').match(/^([EADGBe])(\d+)([hpsbr]?)$/); if (!m) throw new Error('Bad short tab ' + n); const s = LET.indexOf(m[1]);
    return tok(s, m[2], m[3]) + (pw ? '+' + tok(s + 1, +m[2] + 2) : ''); }).join('+'))).join(' ');
  function written(cat, name, tips, text) { set(cat, name, text.trim().split('\n').map((line) => { const [title, lv, bpm, desc, tab] = line.split(' ; '); return { id: `${name}-${title}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'), title, lv: +lv, bpm: +bpm, desc, tips, tab: conv(tab) }; })); }
  window.TAB_TOOLS = { out, written, set, conv, tok };
})();
