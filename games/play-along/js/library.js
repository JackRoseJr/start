/* Play-Along Studio library: 3,500 built-in play-alongs and lessons, generated in the browser from their number.
   Seven catalogs of 500: Andalusian cadence songs, scale lessons, blues progressions, interval lessons,
   chord lessons, bluegrass progressions and jazz progressions. Each item becomes a full band arrangement
   (drums, bass, rhythm, pad, lead) in the same song model as an imported file, so it previews, plays and exports alike. */
(function (root) {
  'use strict';
  const VP = root.VP = root.VP || {};
  const PPQ = 960, S16 = PPQ / 4;
  const SH = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], FL = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const GT = [64, 59, 55, 50, 45, 40];           // open strings, s1 (high e) .. s6 (low E)
  const BASS_T = [43, 38, 33, 28], BANJO_T = [62, 59, 55, 50];
  const mod = (a, n) => ((a % n) + n) % n;
  function rng(seed) { let a = (seed >>> 0) || 1; return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const nm = (pc, flats) => (flats ? FL : SH)[mod(pc, 12)];
  const flatsFor = (tonic, minor) => VP.keyInfo(tonic, minor).flats;
  const pretty = s => s.replace(/b(?=\d|$)/g, '♭').replace(/#/g, '♯');

  // ---------- progressions: "deg:q deg:q|deg:q/bass" (degrees in semitones from the key's tonic) ----------
  function prog(str, tonic, flats) {
    return str.split('|').map(bar => bar.trim().split(/\s+/).map(tok => {
      const m = /^(\d+):([^/]*)(?:\/(\d+))?$/.exec(tok); if (!m) throw new Error('bad chord ' + tok);
      return nm(tonic + +m[1], flats) + m[2] + (m[3] != null ? '/' + nm(tonic + +m[3], flats) : '');
    }));
  }
  const fill = (p, n) => Array.from({ length: n }, (_, i) => p[i % p.length]);
  const chordOf = name => VP.parseChord(String(name).split('/')[0]);
  const bassOf = name => { const c = VP.parseChord(name); return c ? c.bass : 0; };

  // ---------- chord voicings on guitar ----------
  const DEGC = { 0: 'R', 1: '♭9', 2: '9', 3: '♭3', 4: '3', 5: '4', 6: '♭5', 7: '5', 8: '♯5', 9: '6', 10: '♭7', 11: '7' };
  function chordDeg(semi, q) {
    semi = mod(semi, 12);
    if (semi === 9 && /dim7/.test(q)) return '♭♭7'; if (semi === 9 && /13/.test(q)) return '13'; if (semi === 3 && /#9/.test(q)) return '♯9';
    if (semi === 8 && /m6|b6/.test(q)) return '♭6'; if (semi === 5 && /11/.test(q)) return '11'; return DEGC[semi];
  }
  const N = null;
  const OPEN = { C: 'x32010', A: 'x02220', G: '320003', E: '022100', D: 'xx0232', Am: 'x02210', Em: '022000', Dm: 'xx0231', A7: 'x02020', E7: '020100', D7: 'xx0212', C7: 'x32310', G7: '320001', B7: 'x21202', Cmaj7: 'x32000', Fmaj7: 'xx3210', Amaj7: 'x02120', Dmaj7: 'xx0222', Am7: 'x02010', Em7: '022030', Dm7: 'xx0211', Asus4: 'x02230', Dsus4: 'xx0233', Esus4: '022200', Asus2: 'x02200', Dsus2: 'xx0230', Cadd9: 'x32030', E5: '022xxx', A5: 'x022xx', D5: 'xx023x', G6: '320000', F: '133211', Bm: 'x24432' };
  const MOV = {
    E: { '': [0, 2, 2, 1, 0, 0], m: [0, 2, 2, 0, 0, 0], '7': [0, 2, 0, 1, 0, 0], m7: [0, 2, 0, 0, 0, 0], maj7: [0, N, 1, 1, 0, N], sus4: [0, 2, 2, 2, 0, 0], '7sus4': [0, 2, 0, 2, 0, 0], '5': [0, 2, 2, N, N, N], m7b5: [0, N, 0, 0, -1, N], dim7: [0, N, -1, 0, -1, N], '6': [0, N, -1, 1, 0, N], '9': [0, 2, 0, 1, 0, 2], m6: [0, N, -1, 0, 0, N], '7b9': [0, N, 0, 1, 0, 1], '13': [0, N, 0, 1, 2, N], m9: [0, N, 0, 0, 0, 2] },
    A: { '': [N, 0, 2, 2, 2, 0], m: [N, 0, 2, 2, 1, 0], '7': [N, 0, 2, 0, 2, 0], m7: [N, 0, 2, 0, 1, 0], maj7: [N, 0, 2, 1, 2, 0], sus4: [N, 0, 2, 2, 3, 0], sus2: [N, 0, 2, 2, 0, 0], '7sus4': [N, 0, 2, 0, 3, 0], '5': [N, 0, 2, 2, N, N], '9': [N, 0, -1, 0, 0, 0], m9: [N, 0, -2, 0, 0, 0], m7b5: [N, 0, 1, 0, 1, N], dim7: [N, 0, 1, -1, 1, N], dim: [N, 0, 1, 2, 1, N], '6': [N, 0, 2, 2, 2, 2], add9: [N, 0, 2, 4, 2, 0], '13': [N, 0, -1, 0, 2, 2], '7b9': [N, 0, -1, 0, -1, N], '7#9': [N, 0, -1, 0, 1, N], mmaj7: [N, 0, 2, 1, 1, 0], aug: [N, 0, -1, -2, -2, N], m6: [N, 0, 2, -1, 1, 0], maj9: [N, 0, -1, 1, 0, N] },
    D: { '': [N, N, 0, 2, 3, 2], m: [N, N, 0, 2, 3, 1], '7': [N, N, 0, 2, 1, 2], m7: [N, N, 0, 2, 1, 1], maj7: [N, N, 0, 2, 2, 2], sus4: [N, N, 0, 2, 3, 3], sus2: [N, N, 0, 2, 3, 0], '6': [N, N, 0, 2, 0, 2], m7b5: [N, N, 0, 1, 1, 1], dim7: [N, N, 0, 1, 0, 1] }
  };
  const ROOTSTR = { E: 6, A: 5, D: 4 };
  const parseFr = s => [...s].map(ch => ch === 'x' ? null : parseInt(ch, 10));
  function notesFromFrets(frets, root, q) { const out = []; frets.forEach((f, i) => { if (f == null) return; const s = 6 - i, pitch = GT[s - 1] + f; out.push({ s, f, pitch, deg: chordDeg(pitch - root, q) }); }); return out; }
  function validVoicing(v, c) {
    if (v.length < 2 || v.some(n => n.f < 0 || n.f > 20)) return false;
    const pcs = new Set(c.iv.map(i => mod(c.root + i, 12))), has = new Set(v.map(n => n.pitch % 12));
    if (!v.every(n => pcs.has(n.pitch % 12)) || !has.has(c.root)) return false;
    const third = c.iv.find(i => i === 3 || i === 4); if (third != null && !has.has(mod(c.root + third, 12))) return false;
    for (const i of [10, 11, 6, 8]) if (c.iv.includes(i) && !has.has(mod(c.root + i, 12))) return false;
    if (c.iv.includes(9) && c.iv.length <= 4 && !has.has(mod(c.root + 9, 12))) return false;
    return true;
  }
  const vcache = new Map();
  function voicings(name) {
    const base = String(name).split('/')[0]; if (vcache.has(base)) return vcache.get(base);
    const c = VP.parseChord(base), out = [];
    if (c) {
      for (const [k, str] of Object.entries(OPEN)) { const o = VP.parseChord(k); if (o.root === c.root && o.q === c.q) { const v = notesFromFrets(parseFr(str), c.root, c.q); if (validVoicing(v, c)) out.push({ shape: /^(F|Bm)$/.test(k) ? (k === 'F' ? 'E' : 'A') : 'open', notes: v, base: k === 'F' ? 1 : k === 'Bm' ? 2 : 0 }); } }
      for (const sh of ['E', 'A', 'D']) {
        const t = MOV[sh][c.q]; if (!t) continue;
        const offs = t.filter(x => x != null), lo = Math.min(...offs), hi = Math.max(...offs);
        let r = mod(c.root - GT[ROOTSTR[sh] - 1], 12); if (r + lo < 0) r += 12;
        for (const rr of [r, r + 12]) {
          if (rr + hi > 17 || rr + lo < 0) continue;
          const v = notesFromFrets(t.map(x => x == null ? null : x + rr), c.root, c.q);
          if (validVoicing(v, c) && !out.some(o => o.notes.map(n => n.s + ':' + n.f).join() === v.map(n => n.s + ':' + n.f).join())) out.push({ shape: sh, notes: v, base: rr });
        }
      }
    }
    vcache.set(base, out); return out;
  }
  function bestVoicing(name, near, pref) {
    const vs = voicings(name); if (!vs.length) return null; let best = null, bs = 1e9;
    for (const v of vs) {
      const fr = v.notes.map(n => n.f).filter(f => f > 0), avg = fr.length ? fr.reduce((a, b) => a + b, 0) / fr.length : 0;
      const sc = Math.abs(avg - (near == null ? 3 : near)) + (pref && v.shape !== pref ? 8 : 0) + (v.notes.length < 4 ? 1.5 : 0) + (v.shape === 'open' && (near == null || near <= 4) ? -1 : 0);
      if (sc < bs) { bs = sc; best = v; }
    }
    return best;
  }
  function powerShape(rootPc, near) {
    let best = null;
    for (const s of [6, 5]) { const f0 = mod(rootPc - GT[s - 1], 12); for (const f of [f0, f0 + 12]) { if (f > 14) continue; const d = Math.abs(f - (near == null ? 5 : near)) + (s === 5 ? .5 : 0); if (!best || d < best.d) best = { d, s, f }; } }
    const { s, f } = best;
    return [{ s, f, pitch: GT[s - 1] + f, deg: 'R' }, { s: s - 1, f: f + 2, pitch: GT[s - 2] + f + 2, deg: '5' }, { s: s - 2, f: f + 2, pitch: GT[s - 3] + f + 2, deg: 'R' }];
  }
  function keysVoicing(name, lo) {
    const c = chordOf(name); if (!c) return [];
    let r = c.root; lo = lo || 52; while (r < lo) r += 12; while (r >= lo + 12) r -= 12;
    const iv = c.iv.length > 4 ? [c.iv[0], c.iv[1], c.iv[3], c.iv[4]] : c.iv;
    return iv.map(i => r + i).sort((a, b) => a - b);
  }
  // closed triads on three adjacent strings (top = highest string of the set)
  function triadShape(rootPc, minor, inv, top, near) {
    const iv = minor ? [0, 3, 7] : [0, 4, 7], order = [iv.slice(inv), iv.slice(0, inv).map(x => x + 12)].flat();
    const strs = [top + 2, top + 1, top], labels = { 0: 'R', 3: '♭3', 4: '3', 7: '5', 12: 'R', 15: '♭3', 16: '3' };
    let best = null;
    for (let f = 0; f <= 15; f++) {
      const p0 = GT[strs[0] - 1] + f; if (mod(p0 - rootPc - order[0], 12) !== 0) continue;
      const pr = p0 - order[0];
      const ps = order.map(o => pr + o), fs = ps.map((p, i) => p - GT[strs[i] - 1]);
      if (fs.some(x => x < 0 || x > 17) || Math.max(...fs) - Math.min(...fs) > 4) continue;
      const d = Math.abs(fs.reduce((a, b) => a + b, 0) / 3 - (near || 7)); if (!best || d < best.d) best = { d, notes: ps.map((p, i) => ({ s: strs[i], f: fs[i], pitch: p, deg: labels[order[i]] })) };
    }
    return best && best.notes;
  }

  // ---------- scales and shapes ----------
  const DEGS = ['1', '♭2', '2', '♭3', '3', '4', '♭5', '5', '♭6', '6', '♭7', '7'];
  const SCALES = {
    minPent: { name: 'Minor Pentatonic', iv: [0, 3, 5, 7, 10], nps: 2, minor: true, tip: 'Five notes and no half steps, so every note sits well over the minor chords. End phrases on the root (1); the ♭3 and ♭7 give the bluesy edge.' },
    majPent: { name: 'Major Pentatonic', iv: [0, 2, 4, 7, 9], nps: 2, tip: 'It is the minor pentatonic shape three frets lower. Lean on the 3 and the 6 for a sweet, country sound.' },
    blues: { name: 'Blues Scale', iv: [0, 3, 5, 6, 7, 10], base: 'minPent', extra: [6], minor: true, tip: 'The ♭5 is a passing note: slide or hammer through it on the way to the 4 or 5 and do not sit on it.' },
    aeolian: { name: 'Natural Minor (Aeolian)', iv: [0, 2, 3, 5, 7, 8, 10], nps: 3, minor: true, tip: 'Minor pentatonic plus the 2 and the ♭6. The ♭6 is the dark, sad colour; resolve it down to the 5.' },
    ionian: { name: 'Major Scale (Ionian)', iv: [0, 2, 4, 5, 7, 9, 11], nps: 3, tip: 'Do-re-mi. The 4 and the 7 are tension notes: let the 4 fall to the 3 and the 7 rise to the root.' },
    dorian: { name: 'Dorian Mode', iv: [0, 2, 3, 5, 7, 9, 10], nps: 3, minor: true, tip: 'Minor with a natural 6. That 6 is the 3rd of the IV chord, so it lights up when the backing moves to IV.' },
    mixolydian: { name: 'Mixolydian Mode', iv: [0, 2, 4, 5, 7, 9, 10], nps: 3, tip: 'Major with a ♭7, the sound of rock and bluegrass. Use the ♭7 against the I chord.' },
    phrygian: { name: 'Phrygian Mode', iv: [0, 1, 3, 5, 7, 8, 10], nps: 3, minor: true, tip: 'The ♭2, a half step above the root, is the dark Spanish note. Resolve ♭2 down to 1.' },
    lydian: { name: 'Lydian Mode', iv: [0, 2, 4, 6, 7, 9, 11], nps: 3, tip: 'Major with a ♯4. Let the ♯4 float over the I chord, then rise to the 5.' },
    harmMinor: { name: 'Harmonic Minor', iv: [0, 2, 3, 5, 7, 8, 11], nps: 3, minor: true, tip: 'Natural minor with a raised 7th. The 7 pulls hard into the root; play it over the V7 chord.' },
    phrygDom: { name: 'Phrygian Dominant', iv: [0, 1, 4, 5, 7, 8, 10], nps: 3, tip: 'Major 3rd with ♭2 and ♭6: the flamenco sound. The jump from ♭2 to 3 is its signature.' },
    melMinor: { name: 'Melodic Minor', iv: [0, 2, 3, 5, 7, 9, 11], nps: 3, minor: true, tip: 'Minor with a major 6 and 7, the jazz minor. Best over m6 and m(maj7) chords.' }
  };
  function scaleShape(tonic, key, pos) {
    const sc = SCALES[key], bs = sc.base ? SCALES[sc.base] : sc, iv = bs.iv, nps = bs.nps, pcs = new Set(iv.map(i => mod(tonic + i, 12)));
    const build = f0 => { const out = []; let p = 40 + f0; for (let s = 6; s >= 1; s--) for (let j = 0; j < nps; j++) { out.push({ s, f: p - GT[s - 1], pitch: p, deg: DEGS[mod(p - tonic, 12)] }); p++; while (!pcs.has(mod(p, 12))) p++; } return out; };
    let f0 = mod(tonic + iv[pos % iv.length] - 40, 12), notes = build(f0);
    if (Math.min(...notes.map(n => n.f)) < 0) { f0 += 12; notes = build(f0); }
    if (Math.max(...notes.map(n => n.f)) > 19 && f0 >= 12) { f0 -= 12; notes = build(f0); if (Math.min(...notes.map(n => n.f)) < 0) { f0 += 12; notes = build(f0); } }
    if (sc.extra) {
      const fr = notes.map(n => n.f), lo = Math.min(...fr), hi = Math.max(...fr), mid = (lo + hi) / 2;
      for (const e of sc.extra) for (let p = notes[0].pitch; p <= notes[notes.length - 1].pitch; p++) {
        if (mod(p - tonic, 12) !== e) continue; let best = null;
        for (let s = 1; s <= 6; s++) { const f = p - GT[s - 1]; if (f < lo - 1 || f > hi + 1 || f < 0) continue; const d = Math.abs(f - mid); if (!best || d < best.d) best = { d, s, f }; }
        if (best) notes.push({ s: best.s, f: best.f, pitch: p, deg: DEGS[e], extra: true });
      }
    }
    notes.sort((a, b) => a.pitch - b.pitch);
    const fr = notes.map(n => n.f);
    return { notes, lo: Math.min(...fr), hi: Math.max(...fr), rootFret: mod(tonic - 40, 12) + (f0 >= 12 && mod(tonic - 40, 12) < f0 - 12 + 0 ? 12 : 0), posName: (bs.nps === 2 ? 'Box ' : 'Position ') + (pos % iv.length + 1), count: iv.length };
  }
  const shapeOf = notes => notes.map(n => ({ s: n.s, f: n.f, label: n.deg || n.label || '', root: n.deg === '1' || n.deg === 'R' || n.label === 'R' }));

  // ---------- band styles ----------
  // drum lanes: k kick, s snare, h hat, o open hat, r ride, c crash, p rim, cl clap, t1/t2/t3 toms, sh shaker, pd pedal hat, cb cowbell
  // pattern chars: X x o g (loud .. ghost), '.' rest. Bass tokens: R 3 4 5 6 7 b 8 a(approach) W(walk) r(ghost root) '-' hold '.' rest
  // comp tokens: D down strum, U up strum, x muted chuck, S short chord, P palm-muted power chord, L ringing power chord,
  // B boogie dyad, 0-5 arpeggio note, '-' hold, '.' rest
  const DK = { k: 36, s: 38, h: 42, o: 46, r: 51, c: 49, p: 37, cl: 39, t1: 48, t2: 45, t3: 41, sh: 70, pd: 44, cb: 56 };
  const VEL = { X: 1, x: .8, o: .55, g: .32 };
  const ROCKD = { k: 'x.......x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' };
  const STYLES = {
    rock: { name: 'Rock', meter: [4, 4], bpm: [96, 132], drums: ROCKD, bass: 'R-R-R-R-R-R-R-R-', comp: { prog: 29, name: 'Rhythm guitar', pat: 'P-P-P-P-P-P-P-P-' }, lead: { prog: 29, name: 'Lead guitar' } },
    metal: { name: 'Metal', meter: [4, 4], bpm: [100, 150], drums: { k: 'x.x.x.x.x.x.x.x.', s: '....X.......X...', r: 'x...x...x...x...' }, bass: 'R-R-R-R-R-R-R-R-', comp: { prog: 30, name: 'Rhythm guitar', pat: 'P.P.P.PPP.P.P.PP' }, lead: { prog: 30, name: 'Lead guitar' } },
    rumba: { name: 'Flamenco Rumba', meter: [4, 4], bpm: [96, 124], drums: { k: 'x.....x.x.....x.', p: '....x.......x...', cl: '..g...g...g...g.' }, bass: 'R..R..5.R..R..5.', comp: { prog: 24, name: 'Rhythm nylon', pat: 'D.DUx.DUD.DUx.DU', near: 2 }, lead: { prog: 24, name: 'Lead nylon' } },
    spballad: { name: 'Spanish Ballad', meter: [3, 4], bpm: [72, 96], drums: { k: 'x...........', sh: 'o.g.o.g.o.g.' }, bass: 'R-------5---', comp: { prog: 24, name: 'Nylon guitar', pat: '0-1-2-3-2-1-', near: 2 }, pad: { prog: 48, name: 'Strings' }, lead: { prog: 24, name: 'Lead nylon' } },
    surf: { name: 'Surf Rock', meter: [4, 4], bpm: [150, 176], drums: { k: 'x.....x.x.......', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, bass: 'R-R-8-R-5-R-8-R-', comp: { prog: 27, name: 'Rhythm guitar', pat: 'D.DUD.DUD.DUD.DU' }, lead: { prog: 27, name: 'Lead guitar', trem: true } },
    western: { name: 'Spaghetti Western', meter: [6, 8], bpm: [56, 72], drums: { k: 'x.....x.....', t3: '..........g.', s: '......o.....' }, bass: 'R-----5-----', comp: { prog: 24, name: 'Nylon guitar', pat: 'D.D.D.D.D.D.', near: 2 }, pad: { prog: 52, name: 'Choir' }, lead: { prog: 27, name: 'Twang guitar' } },
    tango: { name: 'Tango', meter: [4, 4], bpm: [108, 126], drums: { k: 'x...x...x...x...' }, bass: 'R...R...R...R.R.', comp: { prog: 21, name: 'Accordion', pat: 'S...S...S...SSS.', keys: true }, lead: { prog: 24, name: 'Lead nylon' } },
    reggae: { name: 'Reggae', meter: [4, 4], bpm: [70, 90], drums: { k: '........x.......', p: '........x.......', h: 'o.o.o.o.o.o.o.o.' }, bass: 'R---.5R-..R-5---', comp: { prog: 27, name: 'Skank guitar', pat: '....S.......S...' }, comp2: { prog: 16, name: 'Organ', pat: '..S...S...S...S.', keys: true }, lead: { prog: 27, name: 'Lead guitar' } },
    funk: { name: 'Funk', meter: [4, 4], bpm: [92, 110], swing: .2, drums: { k: 'x..x..x...x..x..', s: '....x..g.g..x..g', h: 'xoxoxoxoxoxoxoxo' }, bass: 'R..R.8.R..R.5.b.', comp: { prog: 28, name: 'Funk guitar', pat: 'x.xUx.DUx.xUx.DU', near: 7 }, lead: { prog: 27, name: 'Lead guitar' } },
    disco: { name: 'Disco', meter: [4, 4], bpm: [112, 124], drums: { k: 'x...x...x...x...', s: '....x.......x...', o: '..x...x...x...x.', h: 'x...x...x...x...' }, bass: '8.R.8.R.8.R.8.R.', comp: { prog: 27, name: 'Rhythm guitar', pat: 'x.S.x.S.x.S.x.S.', near: 7 }, pad: { prog: 48, name: 'Strings' }, lead: { prog: 27, name: 'Lead guitar' } },
    synthwave: { name: 'Synthwave', meter: [4, 4], bpm: [88, 112], drums: { k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, bass: 'RRRRRRRRRRRRRRRR', bassProg: 38, comp: { prog: 81, name: 'Arp synth', pat: '0123012301230123', keys: true }, pad: { prog: 89, name: 'Synth pad' }, lead: { prog: 27, name: 'Lead guitar' } },
    lofi: { name: 'Lo-fi', meter: [4, 4], bpm: [70, 86], swing: .5, drums: { k: 'x......x..x.....', s: '....x.......x...', h: 'o.o.o.o.o.o.o.o.' }, bass: 'R-----5-----R-a-', comp: { prog: 4, name: 'Electric piano', pat: 'D-------D-----U-', keys: true }, lead: { prog: 26, name: 'Jazz guitar' } },
    cinematic: { name: 'Cinematic', meter: [4, 4], bpm: [60, 78], drums: { k: 'x.........x.....', t3: '....o.......o...' }, bass: 'R---------------', comp: { prog: 0, name: 'Piano', pat: '0.1.2.3.4.3.2.1.', keys: true }, pad: { prog: 48, name: 'Strings' }, lead: { prog: 24, name: 'Lead nylon' } },
    gypsy: { name: 'Gypsy Jazz', meter: [4, 4], bpm: [150, 196], swing: .6, drums: { p: '....g.......g...' }, bass: 'R---5---R---5---', bassProg: 32, comp: { prog: 25, name: 'Rhythm guitar', pat: 'S.x.S.x.S.x.S.x.', near: 5 }, lead: { prog: 25, name: 'Lead guitar' } },
    waltz: { name: 'Waltz', meter: [3, 4], bpm: [96, 150], drums: { k: 'x...........', s: '....o...o...' }, bass: 'R-----------', comp: { prog: 25, name: 'Acoustic guitar', pat: '....S...S...' }, lead: { prog: 25, name: 'Lead guitar' } },
    pop: { name: 'Pop', meter: [4, 4], bpm: [96, 120], drums: ROCKD, bass: 'R---R-R-R---R-5-', comp: { prog: 25, name: 'Acoustic guitar', pat: 'D.D.DU.UD.D.DU.U' }, pad: { prog: 0, name: 'Piano' }, lead: { prog: 27, name: 'Lead guitar' } },
    shuffle: { name: 'Texas Shuffle', meter: [4, 4], bpm: [90, 120], swing: 1, drums: { k: 'x.......x.......', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, bass: 'R-3-5-6-8-6-5-3-', comp: { prog: 27, name: 'Rhythm guitar', pat: 'B-B-B-B-B-B-B-B-' }, lead: { prog: 29, name: 'Lead guitar' } },
    chicago: { name: 'Chicago Shuffle', meter: [4, 4], bpm: [116, 148], swing: 1, drums: { k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, bass: 'R-3-5-6-b-6-5-3-', comp: { prog: 27, name: 'Rhythm guitar', pat: 'B-B-B-B-B-B-B-B-' }, pad: { prog: 16, name: 'Organ' }, lead: { prog: 29, name: 'Lead guitar' } },
    slow128: { name: 'Slow Blues 12/8', meter: [12, 8], bpm: [52, 66], drums: { k: 'x.....x.....', s: '...x.....x..', h: 'oooooooooooo' }, bass: 'R-.3-.5-.6-.', comp: { prog: 16, name: 'Organ', pat: 'D-----------', keys: true }, comp2: { prog: 27, name: 'Rhythm guitar', pat: '..S..S..S..S' }, lead: { prog: 29, name: 'Lead guitar' } },
    jump: { name: 'Jump Blues', meter: [4, 4], bpm: [140, 186], swing: .8, drums: { k: 'g...g...g...g...', s: '....x.......x...', r: 'x...x.x.x...x.x.' }, bass: 'W...W...W...W...', bassProg: 32, comp: { prog: 26, name: 'Rhythm guitar', pat: 'S...S...S...S...', near: 5 }, lead: { prog: 26, name: 'Lead guitar' } },
    bluesrock: { name: 'Blues Rock', meter: [4, 4], bpm: [100, 130], drums: ROCKD, bass: 'R-R-R-R-R-R-R-R-', comp: { prog: 29, name: 'Rhythm guitar', pat: 'B-B-B-B-B-B-B-B-' }, lead: { prog: 29, name: 'Lead guitar' } },
    boogie: { name: 'Boogie', meter: [4, 4], bpm: [130, 168], swing: .9, drums: { k: 'x...x...x...x...', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, bass: 'R-3-5-6-b-6-5-3-', comp: { prog: 27, name: 'Rhythm guitar', pat: 'B-B-B-B-B-B-B-B-' }, pad: { prog: 0, name: 'Piano' }, lead: { prog: 29, name: 'Lead guitar' } },
    rhumba: { name: 'Rhumba Blues', meter: [4, 4], bpm: [96, 116], drums: { k: 'x..x....x..x....', p: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, bass: 'R..5..6.b..6..5.', comp: { prog: 27, name: 'Rhythm guitar', pat: 'D..D..D.D..D..D.' }, lead: { prog: 27, name: 'Lead guitar' } },
    delta: { name: 'Delta Acoustic', meter: [4, 4], bpm: [80, 100], swing: .7, drums: { k: 'x...x...x...x...' }, bass: 'R---5---R---5---', bassProg: 32, comp: { prog: 25, name: 'Acoustic guitar', pat: '0.2.1.2.0.2.1.2.' }, lead: { prog: 25, name: 'Lead guitar' } },
    bg2step: { name: 'Bluegrass Two-step', meter: [4, 4], bpm: [104, 132], drums: { p: '....g.......g...' }, bass: 'R-------5-------', bassProg: 32, comp: { prog: 25, name: 'Rhythm guitar', pat: '0...S...1...S...', near: 2 }, comp2: { prog: 105, name: 'Banjo', pat: '0213021302130213', banjo: true }, pad: { prog: 40, name: 'Fiddle' }, lead: { prog: 25, name: 'Lead guitar' } },
    bgfast: { name: 'Bluegrass Breakdown', meter: [4, 4], bpm: [140, 176], drums: { p: '....g.......g...' }, bass: 'R-------5-------', bassProg: 32, comp: { prog: 25, name: 'Rhythm guitar', pat: '0...S...1...S...', near: 2 }, comp2: { prog: 105, name: 'Banjo', pat: '0213021302130213', banjo: true }, lead: { prog: 25, name: 'Lead guitar' } },
    bgwaltz: { name: 'Bluegrass Waltz', meter: [3, 4], bpm: [96, 126], drums: null, bass: 'R-------5---', bassProg: 32, comp: { prog: 25, name: 'Rhythm guitar', pat: '0...S...S...', near: 2 }, comp2: { prog: 105, name: 'Banjo', pat: '021302130213', banjo: true }, pad: { prog: 40, name: 'Fiddle' }, lead: { prog: 25, name: 'Lead guitar' } },
    country: { name: 'Country Train Beat', meter: [4, 4], bpm: [100, 128], drums: { k: 'x...x...x...x...', p: '..o...o...o...o.', h: 'g.g.g.g.g.g.g.g.' }, bass: 'R---5---R---5---', comp: { prog: 25, name: 'Acoustic guitar', pat: '0...S...1...S...', near: 2 }, pad: { prog: 0, name: 'Piano' }, lead: { prog: 27, name: 'Lead guitar' } },
    swing: { name: 'Medium Swing', meter: [4, 4], bpm: [120, 176], swing: .67, drums: { r: 'x...x.x.x...x.x.', pd: '....x.......x...', k: 'g...g...g...g...' }, bass: 'W...W...W...W...', bassProg: 32, comp: { prog: 26, name: 'Jazz guitar', pat: 'S.....S...S.....', near: 5 }, lead: { prog: 26, name: 'Lead guitar' } },
    jballad: { name: 'Jazz Ballad', meter: [4, 4], bpm: [58, 74], swing: .5, drums: { p: 'g.g.g.g.g.g.g.g.', pd: '....x.......x...' }, bass: 'R-------5-------', bassProg: 32, comp: { prog: 0, name: 'Piano', pat: 'D-------D-------', keys: true }, lead: { prog: 26, name: 'Lead guitar' } },
    bossa: { name: 'Bossa Nova', meter: [4, 4], bpm: [118, 140], drums: { k: 'x..x..x.x..x..x.', p: 'x..x..x...x..x..', h: 'gggggggggggggggg' }, bass: 'R--5R--5R--5R--5', bassProg: 32, comp: { prog: 24, name: 'Nylon guitar', pat: 'D.UD.U.DD.UD.U.D', near: 4 }, lead: { prog: 24, name: 'Lead nylon' } },
    jazzwaltz: { name: 'Jazz Waltz', meter: [3, 4], bpm: [120, 168], swing: .67, drums: { r: 'x...x.x.x.x.', pd: '....x...x...' }, bass: 'W...W...W...', bassProg: 32, comp: { prog: 26, name: 'Jazz guitar', pat: 'S.....S.....', near: 5 }, lead: { prog: 26, name: 'Lead guitar' } },
    bebop: { name: 'Up-tempo Bebop', meter: [4, 4], bpm: [190, 226], swing: .55, drums: { r: 'x...x.x.x...x.x.', pd: '....x.......x...' }, bass: 'W...W...W...W...', bassProg: 32, comp: { prog: 26, name: 'Jazz guitar', pat: 'S.......S.....S.', near: 5 }, lead: { prog: 26, name: 'Lead guitar' } },
    latin: { name: 'Latin Jazz', meter: [4, 4], bpm: [100, 124], drums: { cb: 'x.x.xx.x.x.xx.x.', t2: '......x.......x.', k: 'x.......x.......' }, bass: '...5..R-...5..R-', bassProg: 32, comp: { prog: 0, name: 'Piano', pat: '0.1.2.1.0.1.2.1.', keys: true }, lead: { prog: 26, name: 'Lead guitar' } },
    coolbrush: { name: 'Cool Brushes', meter: [4, 4], bpm: [104, 136], swing: .6, drums: { p: 'g.g.g.g.g.g.g.g.', pd: '....x.......x...' }, bass: 'W...W...W...W...', bassProg: 32, comp: { prog: 0, name: 'Piano', pat: 'D.....D.........', keys: true }, lead: { prog: 26, name: 'Lead guitar' } }
  };

  // ---------- arranger: chord chart + lead line -> full band tracks ----------
  function arrange(o) {
    const st = STYLES[o.style], [num, den] = st.meter, barT = Math.round(num * PPQ * 4 / den), nb = o.bars.length, total = nb * barT;
    const r = rng(o.seed || 1);
    const swingT = st.swing && den === 4 ? Math.round(st.swing * PPQ / 6) : 0;
    const sw = t => (swingT && mod(t, PPQ) === PPQ / 2) ? t + swingT : t;
    const note = (t, d, pitch, vel, x) => { const a = sw(Math.round(t)), b = sw(Math.round(t + d)); return Object.assign({ tick: a, dur: Math.max(30, b - a), pitch, vel }, x || {}); };
    const spans = []; o.bars.forEach((b, i) => { const n = b.chords.length || 1; (b.chords.length ? b.chords : ['N.C.']).forEach((c, j) => spans.push({ name: c, t0: i * barT + Math.round(j * barT / n), t1: i * barT + Math.round((j + 1) * barT / n), bar: i })); });
    const spanAt = t => { let lo = 0, hi = spans.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (spans[m].t0 <= t) lo = m; else hi = m - 1; } return spans[lo]; };
    const D = [], B = [], C = [], C2 = [], P = [];
    // drums
    const lightOf = d => { const o2 = {}; for (const [k, v] of Object.entries(d)) if (/^(h|r|sh|pd|p|k|cb)$/.test(k)) o2[k] = k === 'k' ? v.replace(/[Xx]/g, 'o') : v; return o2; };
    if (st.drums) o.bars.forEach((b, i) => {
      const t0 = i * barT; if (b.tacetAll) return;
      if (b.end || b.stop) { D.push(note(t0, PPQ, DK.c, .9), note(t0, PPQ, DK.k, 1)); return; }
      const fill = b.fill && st.fill !== false && Object.keys(st.drums).some(k => k === 's');
      for (const [inst, pat] of Object.entries(b.light ? lightOf(st.drums) : st.drums)) {
        const L = pat.length, stepT = barT / L;
        for (let k = 0; k < L; k++) { const v = VEL[pat[k]]; if (!v) continue; const tt = t0 + k * stepT; if (fill && tt >= t0 + barT * .75 && /^(s|k|t1|t2|t3)$/.test(inst)) continue; D.push(note(tt, stepT * .9, DK[inst], v * (b.light ? .7 : 1))); }
      }
      if (fill) { const keys = [38, 38, 45, 41]; for (let k = 0; k < 4; k++) D.push(note(t0 + barT * .75 + k * barT / 16, barT / 16, keys[k], .5 + k * .1)); }
      if (b.secStart && i > 0 && !b.light) D.push(note(t0, PPQ, DK.c, .75));
    });
    // bass
    const bassP = pc => 28 + mod(pc - 4, 12);
    const rootOf = name => { const c = VP.parseChord(name); return c ? c.bass : 0; };
    o.bars.forEach((b, i) => {
      const t0 = i * barT; if (b.tacetAll || b.noBass) return;
      if (b.end || b.stop) { B.push(note(t0, b.end ? barT * .95 : PPQ * .8, bassP(rootOf(spanAt(t0).name)), .9)); return; }
      const pat = st.bass, L = pat.length, stepT = barT / L;
      for (let k = 0; k < L; k++) {
        const tok = pat[k]; if (tok === '-' || tok === '.') continue; let e = k + 1; while (e < L && pat[e] === '-') e++;
        const tt = t0 + k * stepT, sp = spanAt(tt), c = chordOf(sp.name); if (!c) continue;
        const rt = bassP(rootOf(sp.name)); let p = rt;
        const third = c.iv.includes(3) && !c.iv.includes(4) ? 3 : 4, fifth = c.iv.includes(6) && !c.iv.includes(7) ? 6 : c.iv.includes(8) && !c.iv.includes(7) ? 8 : 7;
        const nextT = Math.min(total - 1, tt + (e - k) * stepT), nx = spanAt(nextT), nr = bassP(rootOf(nx.name));
        if (tok === '3') p = rt + third; else if (tok === '4') p = rt + 5; else if (tok === '5') p = rt + fifth; else if (tok === '6') p = rt + 9;
        else if (tok === '7') p = rt + (c.iv.includes(11) ? 11 : 10); else if (tok === 'b') p = rt + 10; else if (tok === '8') p = rt + 12;
        else if (tok === 'a') { const n2 = spanAt(Math.min(total - 1, t0 + barT)); p = bassP(rootOf(n2.name)) - 1; if (p < 28) p += 2; }
        else if (tok === 'W') {
          const beatIn = Math.round((tt - sp.t0) / stepT), last = nx !== sp || tt + (e - k) * stepT >= sp.t1;
          if (last && nx !== sp) p = r() < .5 ? nr - 1 : nr + 1;
          else if (beatIn === 0) p = rt;
          else p = rt + pick(r, beatIn === 1 ? [third, fifth, 2] : [fifth, 9, c.iv.includes(10) ? 10 : 9, third + 12]);
        }
        while (p > 52) p -= 12; while (p < 28) p += 12;
        B.push(note(tt, (e - k) * stepT * .92, p, tok === 'r' ? .45 : (k === 0 ? .9 : .78)));
      }
    });
    // rhythm instruments
    const vcache2 = new Map();
    function voiceFor(name, cfg) {
      const key = name + '|' + (cfg.keys ? 'k' : cfg.banjo ? 'b' : 'g') + (cfg.near || ''); if (vcache2.has(key)) return vcache2.get(key);
      let v;
      if (cfg.keys) v = keysVoicing(name, 53).map(p => ({ pitch: p, s: 0, f: -1 }));
      else if (cfg.banjo) { const k = keysVoicing(name, 55); v = [k[0], k[1], k[2], k[0] + 12].map(p => ({ pitch: p, s: 0, f: -1 })); }
      else { const bv = bestVoicing(name, cfg.near == null ? 3 : cfg.near); v = bv ? bv.notes.map(n => ({ pitch: n.pitch, s: n.s, f: n.f })) : keysVoicing(name, 52).map(p => ({ pitch: p, s: 0, f: -1 })); }
      v = v.slice().sort((a, b) => a.pitch - b.pitch); vcache2.set(key, v); return v;
    }
    function compTrack(cfg, out) {
      o.bars.forEach((b, i) => {
        const t0 = i * barT; if (b.tacetAll || b.noComp) return;
        if (b.end || b.stop) { const v = voiceFor(spanAt(t0).name, cfg); v.forEach((n, j) => out.push(note(t0 + j * 14, (b.end ? barT * .95 : PPQ * .8) - j * 14, n.pitch, .75, { s: n.s, f: n.f }))); return; }
        const pat = cfg.pat, L = pat.length, stepT = barT / L; let boog = 0;
        for (let k = 0; k < L; k++) {
          const tok = pat[k]; if (tok === '-' || tok === '.') continue; let e = k + 1; while (e < L && pat[e] === '-') e++;
          const tt = t0 + k * stepT, sp = spanAt(tt), end = Math.min(t0 + e * stepT, sp.t1), dd = Math.max(60, end - tt - 12);
          if (sp.name === 'N.C.') continue;
          const v = voiceFor(sp.name, cfg), acc = k === 0 ? 1 : .85;
          if (tok === 'D') v.forEach((n, j) => out.push(note(tt + j * 14, Math.max(40, dd - j * 14), n.pitch, .66 * acc, { s: n.s, f: n.f })));
          else if (tok === 'U') v.slice(-4).reverse().forEach((n, j) => out.push(note(tt + j * 12, Math.max(40, dd - j * 12), n.pitch, .46, { s: n.s, f: n.f })));
          else if (tok === 'S') v.slice(-4).forEach(n => out.push(note(tt, Math.min(dd, stepT * 1.6), n.pitch, .6 * acc, { s: n.s, f: n.f })));
          else if (tok === 'x') { if (!cfg.keys) v.slice(-4).forEach(n => out.push(note(tt, 70, n.pitch, .3, { s: n.s, f: n.f, fx: { dead: true } }))); }
          else if (tok === 'P' || tok === 'L') { const ps = powerShape(rootOf(sp.name), cfg.near == null ? 5 : cfg.near); ps.forEach(n => out.push(note(tt, tok === 'P' ? Math.min(dd, stepT * 1.15) : dd, n.pitch, .72 * acc, { s: n.s, f: n.f, fx: tok === 'P' ? { pm: true } : {} }))); }
          else if (tok === 'B') { const ps = powerShape(rootOf(sp.name), 5), up = [7, 9, 7, 9][boog++ % 4]; const top = { s: ps[1].s, f: ps[0].f + (up - 5), pitch: ps[0].pitch + up }; [ps[0], top].forEach(n => out.push(note(tt, Math.min(dd, stepT * 1.8), n.pitch, .66, { s: n.s, f: n.f, fx: { pm: true } }))); }
          else if (/\d/.test(tok)) { const n = v[(+tok) % v.length]; out.push(note(tt, Math.min(t0 + barT - tt, PPQ * 2, Math.max(dd, stepT * 3)), n.pitch, .56 * (k === 0 ? 1.1 : 1), { s: n.s, f: n.f })); }
        }
      });
    }
    compTrack(st.comp, C); if (st.comp2) compTrack(st.comp2, C2);
    const chordShapes = {}; const gcfg = st.comp.keys ? { near: 3 } : st.comp;
    for (const sp of spans) if (sp.name !== 'N.C.' && !chordShapes[sp.name]) { const v = voiceFor(sp.name, gcfg).filter(n => n.s >= 1 && n.f >= 0); if (v.length) chordShapes[sp.name] = v.map(n => ({ s: n.s, f: n.f, pitch: n.pitch })); }
    if (st.pad) spans.forEach(sp => { const b = o.bars[sp.bar]; if (b.tacetAll || b.noPad || sp.name === 'N.C.' || b.stop) return; keysVoicing(sp.name, 55).forEach(p => P.push(note(sp.t0, sp.t1 - sp.t0 - 20, p, b.end ? .4 : .3))); });
    // lead (already in ticks, straight) -> swing + style touches
    let lead = (o.lead || []).map(n => Object.assign({}, n, { tick: sw(n.tick), dur: Math.max(40, sw(n.tick + n.dur) - sw(n.tick)) }));
    if (st.lead.trem) { const out = []; lead.forEach(n => { if (n.dur < S16 * 3) { out.push(n); return; } for (let t = 0; t < n.dur - 30; t += S16) out.push(Object.assign({}, n, { tick: n.tick + t, dur: Math.min(S16 - 10, n.dur - t), vel: n.vel * (t ? .8 : 1) })); }); lead = out; }
    const lp = o.leadProgram != null ? o.leadProgram : st.lead.prog;
    const tracks = [
      { name: o.leadName || st.lead.name, program: lp, notes: lead, tuning: GT, volume: .95, lead: true, view: 'fret' },
      { name: st.comp.name, program: st.comp.prog, notes: C, tuning: st.comp.keys ? null : GT, volume: st.comp.keys ? .55 : .6, view: st.comp.keys ? 'piano' : 'fret' },
      st.comp2 ? { name: st.comp2.name, program: st.comp2.prog, notes: C2, tuning: st.comp2.keys ? null : st.comp2.banjo ? BANJO_T : GT, volume: .42, view: st.comp2.keys ? 'piano' : 'fret' } : null,
      { name: 'Bass', program: st.bassProg || 33, notes: B, tuning: BASS_T, volume: .8, view: 'fret' },
      st.pad ? { name: st.pad.name, program: st.pad.prog, notes: P, tuning: null, volume: st.pad.prog === 40 ? .22 : .3, view: 'piano' } : null,
      { name: 'Drums', program: 0, isPerc: true, notes: D, volume: .72 }
    ].filter(t => t && t.notes.length);
    const qbpm = den === 8 && num % 3 === 0 ? Math.round(o.bpm * 1.5) : o.bpm;
    return { title: o.title, tonic: o.tonic, minor: o.minor, scaleText: o.scaleText, bpm: qbpm, ts: { num, den }, barT, bars: o.bars, tracks, lesson: o.lesson, meta: o.meta, chordShapes };
  }

  // ---------- melody / lick writing ----------
  const meterInfo = st => { const [num, den] = st.meter, steps = num * 16 / den, beat = den === 8 && num % 3 === 0 ? 6 : 4; return { steps, beat }; };
  function stepScale(p, k, pcs) { const set = new Set(pcs); if (!k) return p; const d = k > 0 ? 1 : -1; for (let i = 0; i < Math.abs(k); i++) { p += d; let g = 0; while (!set.has(mod(p, 12)) && g++ < 12) p += d; } return p; }
  function nearestIn(pcs, p, prefer) { const set = new Set(pcs); for (let d = 0; d < 12; d++) { const a = prefer === 'up' ? [p + d, p - d] : [p - d, p + d]; for (const q of a) if (set.has(mod(q, 12))) return q; } return p; }
  function rhythmCells(beat, density) {
    if (beat === 6) return density < .4 ? [[[0, 6]], [[0, 4], [4, 2]], [[0, 2], [2, 4]]] : [[[0, 2], [2, 2], [4, 2]], [[0, 4], [4, 2]], [[0, 2], [2, 4]], [[0, 2], [2, 2], [4, 2]]];
    if (density < .35) return [[[0, 4]], [[0, 2], [2, 2]], [[0, 4]], [[0, 3], [3, 1]]];
    if (density < .7) return [[[0, 2], [2, 2]], [[0, 3], [3, 1]], [[0, 4]], [[0, 2], [2, 2]], [[2, 2]], [[0, 1], [1, 1], [2, 2]]];
    return [[[0, 1], [1, 1], [2, 1], [3, 1]], [[0, 2], [2, 1], [3, 1]], [[0, 2], [2, 2]], [[0, 1], [1, 1], [2, 2]], [[0, 3], [3, 1]]];
  }
  function newRhythm(r, nbars, mi, density) {
    const cells = rhythmCells(mi.beat, density), beats = nbars * mi.steps / mi.beat, out = [];
    for (let b = 0; b < beats - 1; b++) { const c = pick(r, cells); for (const [s, d] of c) out.push([b * mi.beat + s, d]); }
    if (!out.length) out.push([0, mi.beat]);
    const lastEnd = (beats - 1) * mi.beat; const l = out[out.length - 1]; l[1] = Math.max(l[1], lastEnd - l[0]);   // hold into the last beat, then breathe
    return out;
  }
  // plan: [{bar0, nb, motif (null = rest), end, lift}]; harm(t) -> {scale, tones, root}
  function writeMelody(o) {
    const { r, plan, barT, mi, range, density } = o; const out = [], motifs = {}; let last = Math.round((range[0] + range[1]) / 2);
    for (const u of plan) {
      if (!u.motif) continue;
      let m = motifs[u.motif];
      if (!m) { const rh = newRhythm(r, u.nb, mi, density); let dir = r() < .5 ? 1 : -1; const mv = rh.map((_, i) => { if (i % 3 === 2 && r() < .5) dir = -dir; const big = density > .6 ? [1, 1, 2, 1, 3] : [1, 1, 1, 2]; return dir * pick(r, big) * (r() < .05 ? 0 : 1); }); m = motifs[u.motif] = { rh, mv }; }
      let p = null; const lo = range[0] + (u.lift || 0), hi = range[1] + (u.lift || 0);
      m.rh.forEach(([s, d], k) => {
        const t = u.bar0 * barT + s * S16, h = o.harm(t);
        if (k === 0) p = nearestIn(h.tones, last + (u.lift && !out.length ? u.lift : 0));
        else p = stepScale(p, m.mv[k], h.scale);
        if (s % (mi.beat * 2) === 0 || (density < .4 && s % mi.beat === 0)) p = nearestIn(h.tones, p);
        if (k > 0 && p === out[out.length - 1].pitch && m.mv[k] !== 0) { const d = m.mv[k] > 0 ? 1 : -1; const q = nearestIn(h.tones, p + d * 2, d > 0 ? 'up' : 'down'); p = q !== p ? q : stepScale(p, d, h.scale); }
        if (u.end && k === m.rh.length - 1) p = nearestIn([h.root], p);
        while (p > hi) p = stepScale(p - 12, 0, h.scale); while (p < lo) p += 12;
        out.push({ tick: t, dur: Math.max(60, d * S16 - 24), pitch: p, vel: .82 + (s % mi.beat === 0 ? .08 : 0) });
        last = p;
      });
    }
    out.sort((a, b) => a.tick - b.tick);
    for (let i = 0; i + 1 < out.length; i++) if (out[i].tick + out[i].dur > out[i + 1].tick) out[i].dur = Math.max(40, out[i + 1].tick - out[i].tick - 10);
    return out.filter((n, i) => i === 0 || n.tick !== out[i - 1].tick);
  }
  function chordScalePcs(name, keyPcs) {
    const c = chordOf(name); if (!c) return { scale: keyPcs, tones: keyPcs, root: keyPcs[0] };
    const tones = c.iv.slice(0, 4).map(i => mod(c.root + i, 12));
    const q = c.q; let sc;
    if (/maj7|maj9|^6$|^$|add9/.test(q)) sc = [0, 2, 4, 5, 7, 9, 11]; else if (/m7b5/.test(q)) sc = [0, 1, 3, 5, 6, 8, 10];
    else if (/dim/.test(q)) sc = [0, 2, 3, 5, 6, 8, 9, 11]; else if (/7b9|7#9/.test(q)) sc = [0, 1, 4, 5, 7, 8, 10];
    else if (/mmaj7|m6/.test(q)) sc = [0, 2, 3, 5, 7, 9, 11]; else if (/^m/.test(q)) sc = [0, 2, 3, 5, 7, 9, 10]; else if (/7|9|13|sus/.test(q)) sc = [0, 2, 4, 5, 7, 9, 10]; else sc = null;
    const scale = sc ? sc.map(i => mod(c.root + i, 12)) : keyPcs;
    return { scale, tones, root: c.root };
  }
  function harmFor(bars, barT, fn) { return t => { const b = bars[Math.min(bars.length - 1, Math.floor(t / barT))]; const n = b.chords.length || 1, j = Math.min(n - 1, Math.floor((t % barT) / (barT / n))); return fn(b.chords[j] || b.chords[0], b); }; }
  function placeInShape(notes, shapeNotes) { const byP = new Map(); shapeNotes.forEach(n => { if (!byP.has(n.pitch)) byP.set(n.pitch, n); }); notes.forEach(n => { const s = byP.get(n.pitch); if (s) { n.s = s.s; n.f = s.f; } }); return notes; }
  function addBends(notes, r, tonic, prob) {
    notes.forEach(n => {
      const d = mod(n.pitch - tonic, 12);
      if (n.dur < S16 * 2) return;
      if (d === 5 && r() < prob) n.fx = Object.assign({}, n.fx, { bend: [[0, 0], [.3, 2], [1, 2]] });
      else if (d === 10 && r() < prob * .5) n.fx = Object.assign({}, n.fx, { bend: [[0, 0], [.3, 2], [1, 2]] });
      else if (d === 3 && r() < prob * .5) n.fx = Object.assign({}, n.fx, { bend: [[0, 0], [.25, 1], [1, 1]] });
      if (n.dur >= S16 * 6) n.fx = Object.assign({}, n.fx, { vib: true });
    });
    return notes;
  }
  const pentPlan = (bar0, nb, prefix, letters, endLast) => { const out = []; for (let i = 0; i < nb; i += 2) out.push({ bar0: bar0 + i, nb: Math.min(2, nb - i), motif: letters[(i / 2) % letters.length] === '-' ? null : prefix + letters[(i / 2) % letters.length], end: endLast && i + 2 >= nb }); return out; };

  // ---------- titles ----------
  function titleMaker(seed, makers) { const used = new Set(); const r = rng(seed); return () => { for (let g = 0; g < 400; g++) { const t = pick(r, makers)(r); if (!used.has(t)) { used.add(t); return t; } } return 'Untitled ' + used.size; }; }
  const tempoFor = (st, r, lvl) => { const [a, b] = st.bpm; const u = lvl == null ? r() : Math.min(1, Math.max(0, lvl * .45 + r() * .35)); return Math.round(a + (b - a) * u); };
  const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
  const barSecOf = (st, bpm) => { const [num, den] = st.meter, q = den === 8 && num % 3 === 0 ? bpm * 1.5 : bpm; return 60 / q * (num * 4 / den); };
  const keyLabel = (tonic, minor) => nm(tonic, flatsFor(tonic, minor)) + (minor ? ' minor' : ' major');

  // ---------- song builder for the progression catalogs ----------
  // sections: [{name, bars:[[chords]...], lead:'plan'|null, plan, you, light, scaleShape, end}]
  function buildSong(o) {
    const st = STYLES[o.style], mi = meterInfo(st), barT = Math.round(st.meter[0] * PPQ * 4 / st.meter[1]);
    const bars = [], plans = []; let bi = 0;
    o.sections.forEach((sec, si) => {
      sec.bars.forEach((ch, j) => {
        const b = { chords: ch.slice(), sec: sec.name, secStart: j === 0, light: !!sec.light, fill: j === sec.bars.length - 1 && si < o.sections.length - 1, stop: sec.stop && sec.stop.includes(j), end: sec.end && j === sec.bars.length - 1 };
        if (sec.you) { b.cue = 'YOUR TURN'; b.note = sec.youNote || 'Improvise over the changes'; if (sec.shape) b.shape = sec.shape; }
        if (sec.cue) { b.cue = sec.cue; b.note = sec.note || ''; }
        bars.push(b);
      });
      if (sec.plan) sec.plan.forEach(u => plans.push(Object.assign({}, u, { bar0: u.bar0 + bi, lift: sec.lift || 0 })));
      bi += sec.bars.length;
    });
    const r = rng(o.seed * 7 + 3);
    let lead = writeMelody({ r, plan: plans, barT, mi, range: o.range || [57, 76], density: o.density == null ? .5 : o.density, harm: harmFor(bars, barT, o.harm) });
    if (o.post) lead = o.post(lead, r);
    return arrange({ title: o.title, tonic: o.tonic, minor: o.minor, style: o.style, bpm: o.bpm, bars, lead, seed: o.seed, scaleText: o.scaleText, meta: o.meta, leadName: o.leadName });
  }

  // =====================================================================================
  // 1. Andalusian cadence songs
  // =====================================================================================
  const AND_V = [
    ['Classic descent', '0:m|10:|8:|7:'], ['Dominant seventh', '0:m|10:|8:|7:7'], ['Double time', '0:m 10:|8: 7:'], ['Suspended five', '0:m|10:|8:|7:sus4 7:'],
    ['Flamenco ♭9', '0:m|10:|8:|7:7b9'], ['Jazz sevenths', '0:m7|10:6|8:maj7|7:7'], ['Walking bass', '0:m|0:m/10|8:|7:'], ['Long road', '0:m|0:m|10:|10:|8:|8:|7:|7:'],
    ['Phrygian cadences', '0:m|10:|8:|7:|8:|7:|8:|7:'], ['Through the iv', '0:m|10:|8:|7:|5:m|8:|7:sus4|7:'], ['Relative major', '3:|10:|8:|7:'], ['Neapolitan turn', '0:m|10:|8:|1: 7:7'],
    ['Minor five', '0:m|10:|8:|7:m'], ['Ninth colours', '0:m9|10:|8:maj7|7:7'], ['Picardy', '0:m|10:|8:|7:7'], ['Return home', '0:m|10:|8:|7:|0:m|10:|8: 7:|0:m']
  ];
  const AND_C = ['8:|10:|0:m|0:m', '5:m|0:m|7:7|0:m', '8:|3:|10:|7:', '3:|10:|5:m|7:7', '8:|10:|3:|7:sus4 7:'];
  const AND_B = ['5:m|8:|3:|7:7', '8:|5:m|10:|7:', '3:|7:|8:|10:'];
  const AND_STYLES = ['rumba', 'spballad', 'surf', 'western', 'tango', 'metal', 'rock', 'reggae', 'funk', 'disco', 'synthwave', 'lofi', 'cinematic', 'gypsy', 'waltz', 'pop'];
  const AND_KEYS = [9, 4, 2, 11, 7, 0, 6, 5, 1, 8, 3, 10];
  const AND_FORMS = [
    [['Intro', 4, 'V', 'intro'], ['Verse 1', 8, 'V'], ['Chorus 1', 8, 'C'], ['Verse 2', 8, 'V'], ['Chorus 2', 8, 'C'], ['Solo', 8, 'V', 'you'], ['Chorus 3', 8, 'C'], ['Outro', 4, 'V', 'outro']],
    [['Intro', 4, 'V', 'intro'], ['Verse 1', 8, 'V'], ['Verse 2', 8, 'V'], ['Chorus 1', 8, 'C'], ['Solo', 16, 'V', 'you'], ['Chorus 2', 8, 'C'], ['Outro', 4, 'V', 'outro']],
    [['Intro', 4, 'V', 'intro'], ['Verse 1', 8, 'V'], ['Chorus 1', 8, 'C'], ['Bridge', 8, 'B'], ['Solo', 8, 'V', 'you'], ['Chorus 2', 8, 'C'], ['Outro', 4, 'V', 'outro']],
    [['Intro', 4, 'V', 'intro'], ['Theme A', 8, 'V'], ['Theme A 2', 8, 'V'], ['Theme B', 8, 'C'], ['Theme A 3', 8, 'V'], ['Solo', 16, 'V', 'you'], ['Theme A 4', 8, 'V'], ['Outro', 4, 'V', 'outro']]
  ];
  const AW = { n: ['Fan', 'Rose', 'Candle', 'Fountain', 'Courtyard', 'Matador', 'Moon', 'Road', 'Guitar', 'Heart', 'Lantern', 'Balcony', 'Shadow', 'Ember', 'Veil', 'Mirror', 'Orchard', 'Storm', 'Bell', 'Sail', 'Harbor', 'Dancer', 'Desert', 'Citadel', 'Lace', 'Olive', 'Saffron', 'Mantilla', 'Castanet', 'Wind', 'Tower', 'Garden', 'Bridge', 'River', 'Sun', 'Window', 'Flame', 'Promise', 'Secret', 'Stair'], p: ['Granada', 'Sevilla', 'Cordoba', 'Cadiz', 'Malaga', 'Ronda', 'Toledo', 'Jerez', 'Almeria', 'Triana', 'Valencia', 'Tarifa', 'the Alhambra', 'Albaicin', 'Tangier', 'Lisbon', 'Murcia', 'Huelva', 'Jaen', 'Marbella'], a: ['Dark', 'Falling', 'Black', 'Old', 'Midnight', 'Moorish', 'Burning', 'Silent', 'Crimson', 'Golden', 'Lonely', 'Last', 'Distant', 'Wandering', 'Velvet', 'Broken', 'Hidden', 'Scarlet', 'Weeping', 'Dusty'] };
  const P0 = s => s.replace(/^the /, '').replace(/^./, c => c.toUpperCase());
  const AND_T = [r => `${pick(r, AW.a)} ${pick(r, AW.n)}`, r => `The ${pick(r, AW.a)} ${pick(r, AW.n)}`, r => `${pick(r, AW.n)} of ${pick(r, AW.p)}`, r => `Four Steps Down to the ${pick(r, AW.n)}`, r => `${P0(pick(r, AW.p))} ${pick(r, AW.n)}`, r => `${pick(r, AW.a)} ${pick(r, AW.n)} Descending`, r => `The ${P0(pick(r, AW.p))} ${pick(r, AW.n)}`, r => `${pick(r, AW.n)} in ${pick(r, AW.p)}`, r => `${pick(r, AW.a)} ${P0(pick(r, AW.p))}`];

  const andalusian = {
    id: 'andalusian', name: 'Andalusian cadence songs', short: 'Andalusian', prefix: 'AND',
    items() {
      const T = titleMaker(101, AND_T), out = [];
      for (let n = 0; n < 500; n++) {
        const v = n % AND_V.length, sIdx = (Math.floor(n / AND_V.length) + n * 3) % AND_STYLES.length, tonic = AND_KEYS[(n * 5 + Math.floor(n / 48)) % 12], form = (n >> 2) % AND_FORMS.length, ch = (n * 7) % AND_C.length;
        const st = STYLES[AND_STYLES[sIdx]];
        out.push({ n, title: T(), key: keyLabel(tonic, true), style: st.name, tags: [AND_V[v][0]], p: { v, s: AND_STYLES[sIdx], tonic, form, ch, br: n % AND_B.length } });
      }
      return out;
    },
    build(m) {
      const { v, s, tonic, form, ch, br } = m.p, flats = flatsFor(tonic, true), st = STYLES[s], r = rng(m.n * 31 + 7);
      const V = prog(AND_V[v][1], tonic, flats), C = prog(AND_C[ch], tonic, flats), Bp = prog(AND_B[br], tonic, flats);
      const keyPcs = [0, 2, 3, 5, 7, 8, 10].map(i => mod(tonic + i, 12)), hm = [0, 2, 3, 5, 7, 8, 11].map(i => mod(tonic + i, 12));
      const shape = scaleShape(tonic, 'minPent', 0);
      const sections = AND_FORMS[form].map(([name, len, which, kind], si) => {
        const src = which === 'V' ? V : which === 'C' ? C : Bp; let bars = fill(src, len);
        if (kind === 'outro') { bars = bars.slice(0, len - 1).concat([[v === 14 ? nm(tonic, flats) : nm(tonic, flats) + 'm']]); }
        const sec = { name, bars, light: kind === 'intro', end: kind === 'outro' };
        if (kind === 'you') { sec.you = true; sec.youNote = `Improvise: ${nm(tonic, flats)} minor pentatonic, raise the 7th over the ${bars.flat().find(c => mod(chordOf(c).root - tonic, 12) === 7) || 'V'} chord`; sec.shape = shapeOf(shape.notes); }
        else if (kind !== 'intro') sec.plan = pentPlan(0, len, which + (name.includes('B') ? 'b' : ''), which === 'C' ? 'ABAC' : which === 'B' ? 'ABCD' : 'AABA', true);
        if (which === 'C') sec.lift = 5;
        return sec;
      });
      return buildSong({ title: m.title, tonic, minor: true, style: s, bpm: tempoFor(st, r), seed: m.n + 11, sections, range: [57, 74], density: st.bpm[0] > 130 ? .35 : .55,
        harm: (c) => { const h = chordScalePcs(c, keyPcs); const cc = chordOf(c); if (cc && mod(cc.root - tonic, 12) === 7 && cc.iv.includes(4)) h.scale = hm; else if (cc && !/7|9/.test(cc.q)) h.scale = keyPcs; return h; },
        scaleText: `${nm(tonic, flats)} NATURAL MINOR  ·  ${nm(tonic, flats)} HARMONIC MINOR OVER THE V  ·  ${pretty(AND_V[v][0]).toUpperCase()}`, meta: m });
    }
  };

  // =====================================================================================
  // 2. Blues progressions
  // =====================================================================================
  const BL_FORMS = [
    ['Standard 12-bar', '0:7|0:7|0:7|0:7|5:7|5:7|0:7|0:7|7:7|5:7|0:7|7:7', ['shuffle', 'chicago', 'slow128', 'bluesrock', 'boogie', 'rhumba', 'delta', 'jump']],
    ['Quick-change 12-bar', '0:7|5:7|0:7|0:7|5:7|5:7|0:7|0:7|7:7|5:7|0:7|7:7', ['shuffle', 'chicago', 'slow128', 'bluesrock', 'jump', 'delta', 'rhumba']],
    ['12-bar, I–IV–I–V turnaround', '0:7|5:7|0:7|0:7|5:7|5:7|0:7|0:7|7:7|5:7|0:7 5:7|0:7 7:7', ['shuffle', 'chicago', 'boogie', 'slow128', 'bluesrock']],
    ['12-bar, VI–ii–V turnaround', '0:7|5:7|0:7|0:7|5:7|5:7|0:7|0:7|7:7|5:7|0:7 9:7|2:m7 7:7', ['slow128', 'jump', 'swing', 'shuffle']],
    ['Minor blues', '0:m7|0:m7|0:m7|0:m7|5:m7|5:m7|0:m7|0:m7|8:7|7:7|0:m7|7:7', ['slow128', 'rhumba', 'funk', 'bluesrock', 'swing']],
    ['Minor blues, iv–V', '0:m7|5:m7|0:m7|0:m7|5:m7|5:m7|0:m7|0:m7|7:7|5:m7|0:m7|7:7', ['slow128', 'funk', 'bluesrock', 'rhumba']],
    ['8-bar (Highway)', '0:7|7:7|5:7|5:7|0:7|7:7|0:7|7:7', ['shuffle', 'delta', 'slow128', 'jump']],
    ['8-bar (I–I7–IV–iv)', '0:|0:7|5:|5:m6|0:|7:7|0:|7:7', ['slow128', 'delta', 'shuffle']],
    ['16-bar blues', '0:7|0:7|0:7|0:7|0:7|0:7|0:7|0:7|5:7|5:7|0:7|0:7|7:7|5:7|0:7|7:7', ['shuffle', 'bluesrock', 'chicago', 'rhumba']],
    ['Jazz blues', '0:7|5:7|0:7|7:m7 0:7|5:7|6:dim7|0:7|9:7|2:m7|7:7|0:7 9:7|2:m7 7:7', ['jump', 'swing', 'slow128']],
    ['Ninth-chord funk blues', '0:9|0:9|0:9|0:9|5:9|5:9|0:9|0:9|7:9|5:9|0:9|7:9', ['funk']],
    ['Rock & roll 12-bar', '0:|0:|0:|0:|5:|5:|0:|0:|7:|7:|0:|0:', ['boogie', 'bluesrock', 'chicago']],
    ['Stop-time 12-bar', '0:7|0:7|0:7|0:7|5:7|5:7|0:7|0:7|7:7|5:7|0:7|7:7', ['shuffle', 'chicago', 'slow128', 'bluesrock']],
    ['Bird-style blues', '0:maj7|11:m7b5 4:7|9:m7 2:7|7:m7 0:7|5:7|5:m7 10:7|4:m7 9:7|3:m7 8:7|2:m7|7:7|0:maj7 9:7|2:m7 7:7', ['swing', 'jump']]
  ];
  const BL_KEYS = [4, 9, 7, 0, 2, 10, 5, 11, 3, 6];
  const BW = { a: ['Rusty', 'Midnight', 'Low-down', 'Muddy', 'Smokestack', 'Crossroad', 'Lonesome', 'Greasy', 'Backwater', 'Gravel', 'Whiskey', 'Rainy', 'Hard-luck', 'Downtown', 'Riverside', 'Blue-light', 'Dusty', 'Two-bit', 'Southbound', 'Late-night'], n: ['Freight', 'Lantern', 'Porch', 'Levee', 'Station', 'Rooster', 'Jukebox', 'Highway', 'Boxcar', 'Moon', 'Shuffle', 'Mojo', 'Gumbo', 'Kettle', 'Hound', 'Ferry', 'Bayou', 'Corner', 'Ticket', 'Rail'], e: ['Blues', 'Shuffle', 'Stomp', 'Boogie', 'Strut', 'Walk', 'Crawl', 'Drag', 'Ramble', 'Moan'] };
  const BL_T = [r => `${pick(r, BW.a)} ${pick(r, BW.n)} ${pick(r, BW.e)}`, r => `${pick(r, BW.n)} ${pick(r, BW.e)}`, r => `${pick(r, BW.a)} ${pick(r, BW.e)}`, r => `The ${pick(r, BW.a)} ${pick(r, BW.n)}`];
  function bluesLeadPlan(bar0, L, prefix, chorusK) {
    const out = [], letters = chorusK % 2 ? ['C', 'C', 'D'] : ['A', 'A', 'B'];
    if (L === 12) { [[0, 0], [4, 1], [8, 2]].forEach(([b, li]) => { out.push({ bar0: bar0 + b, nb: 2, motif: prefix + letters[li] }); }); out.push({ bar0: bar0 + 10, nb: 2, motif: prefix + 'T' + (chorusK % 2), end: true }); }
    else for (let b = 0; b < L; b += 4) { const li = b + 4 >= L ? 2 : 0; out.push({ bar0: bar0 + b, nb: 2, motif: prefix + letters[li], end: b + 4 >= L }); }
    return out;
  }
  const blues = {
    id: 'blues', name: 'Blues progressions', short: 'Blues', prefix: 'BLU',
    items() {
      const T = titleMaker(202, BL_T), out = [];
      for (let n = 0; n < 500; n++) {
        const f = n % BL_FORMS.length, rest = Math.floor(n / BL_FORMS.length), styles = BL_FORMS[f][2], s = styles[rest % styles.length], tonic = BL_KEYS[(rest + f * 3) % BL_KEYS.length];
        const minor = /Minor/.test(BL_FORMS[f][0]);
        out.push({ n, title: T(), key: keyLabel(tonic, minor), style: STYLES[s].name, tags: [BL_FORMS[f][0]], p: { f, s, tonic, minor } });
      }
      return out;
    },
    build(m) {
      const { f, s, tonic, minor } = m.p, flats = flatsFor(tonic, minor), st = STYLES[s], r = rng(m.n * 17 + 5), form = prog(BL_FORMS[f][1], tonic, flats), L = form.length;
      const bpm = tempoFor(st, r), barSec = barSecOf(st, bpm);
      const choruses = Math.max(3, Math.min(8, Math.round(150 / (L * barSec)), Math.floor(250 / (L * barSec))));
      const shape = scaleShape(tonic, 'blues', 0), rf = shape.lo;
      const sections = [{ name: 'Intro', bars: form.slice(L - 4), light: true }];
      const nTheme = choruses >= 6 ? 2 : 1, nSolo = choruses - nTheme - 1;
      for (let i = 0; i < nTheme; i++) sections.push({ name: `Chorus ${i + 1}`, bars: form, plan: bluesLeadPlan(0, L, 'h', i), stop: /Stop/.test(BL_FORMS[f][0]) && i === 0 ? [0, 1, 2, 3] : null });
      for (let i = 0; i < nSolo; i++) sections.push({ name: `Solo ${i + 1}`, bars: form, you: true, youNote: `Your solo: ${nm(tonic, flats)} blues scale, ${shape.posName.toLowerCase()} at fret ${rf}`, shape: shapeOf(shape.notes) });
      sections.push({ name: 'Last chorus', bars: form.slice(0, L - 1).concat([[form[0][0]]]), plan: bluesLeadPlan(0, L, 'h', 0).map(u => Object.assign({}, u, { end: u.bar0 >= L - 4 })), end: true });
      const minPcs = [0, 3, 5, 6, 7, 10].map(i => mod(tonic + i, 12));
      const lo = Math.min(...shape.notes.map(n => n.pitch)), hi = Math.max(...shape.notes.map(n => n.pitch)) + 3;
      return buildSong({ title: m.title, tonic, minor, style: s, bpm, seed: m.n + 23, sections, range: [lo + 3, Math.min(hi, lo + 22)], density: st.bpm[0] > 130 ? .45 : .62,
        harm: c => { const cc = chordOf(c); const tones = cc ? cc.iv.slice(0, 4).map(i => mod(cc.root + i, 12)).filter(pc => minor || cc.root !== tonic || true) : minPcs; const sc = minPcs.slice(); if (!minor && cc && cc.root === tonic) sc.push(mod(tonic + 4, 12), mod(tonic + 9, 12)); return { scale: sc, tones: tones.filter(pc => sc.includes(pc)).length ? tones.filter(pc => sc.includes(pc)) : [tonic], root: cc ? cc.root : tonic }; },
        post: (lead, rr) => addBends(placeInShape(lead, shape.notes), rr, tonic, .45),
        scaleText: `${nm(tonic, flats)} BLUES SCALE  ·  ${nm(tonic, flats)} MINOR PENTATONIC${minor ? '' : '  ·  ADD THE MAJOR 3RD OVER THE I CHORD'}  ·  ${BL_FORMS[f][0].toUpperCase()}`, meta: m });
    }
  };

  // =====================================================================================
  // 3. Bluegrass progressions
  // =====================================================================================
  const BG_FORMS = [
    ['Fiddle tune (AABB, I–IV–V)', '0:|0:|5:|0:|0:|0:|7:|0:', '0:|5:|0:|7:|0:|5:|7:|0:', ['bg2step', 'bgfast']],
    ['Salty Dog ragtime', '0:|0:|9:7|9:7|2:7|2:7|7:7|7:7|0:|0:|9:7|9:7|2:7|7:7|0:|0:', null, ['bg2step', 'bgfast']],
    ['Mixolydian breakdown (I–♭VII)', '0:|0:|0:|7:|0:|0:|7:|0:', '0:|0:|0:|10:|0:|0:|7:|0:', ['bgfast', 'bg2step']],
    ['Two-chord tune (I–V)', '0:|0:|0:|7:|7:|7:|7:|0:', null, ['bg2step', 'bgfast']],
    ['Minor mountain tune (i–♭VII)', '0:m|0:m|10:|10:|0:m|0:m|10:|0:m', '3:|3:|10:|10:|0:m|10:|0:m|0:m', ['bg2step', 'bgfast']],
    ['Bluegrass waltz', '0:|0:|5:|5:|0:|0:|7:|7:|0:|0:|5:|5:|0:|7:|0:|0:', null, ['bgwaltz']],
    ['Gospel (I–IV–I–V)', '0:|0:|5:|0:|0:|0:|7:|7:|0:|0:|5:|0:|0:|7:|0:|0:', null, ['bg2step', 'bgwaltz']],
    ['Bluegrass blues', '0:|0:|0:|0:|5:|5:|0:|0:|7:|5:|0:|7:', null, ['bg2step', 'bgfast']],
    ['Circle tune (I–V–vi–iii)', '0:|7:|9:m|4:m|5:|0:|2:m|7:', '5:|0:|5:|7:|5:|0:|7:|0:', ['bg2step', 'bgfast']],
    ['Rolling tune (I–III7–IV)', '0:|0:|4:7|4:7|5:|5:|0:|0:', '0:|0:|4:7|4:7|5:|7:|0:|0:', ['bg2step', 'bgfast']],
    ['Mountain modal (I–♭VII–IV)', '0:|0:|10:|5:|0:|0:|7:|0:', '5:|5:|0:|0:|10:|10:|7:|0:', ['bgfast', 'bg2step']],
    ['High lonesome (I–IV–V7)', '0:|5:|0:|7:7|0:|5:|7:7|0:', '5:|5:|0:|0:|7:7|7:7|0:|0:', ['bg2step', 'bgwaltz']]
  ];
  const BG_KEYS = [7, 9, 2, 0, 4, 10, 5, 11];
  const GW = { a: ['Blue Ridge', 'Cumberland', 'Kentucky', 'Holler', 'Shady', 'Cripple', 'Old Mill', 'Sugar', 'Copper', 'Laurel', 'Possum', 'Rocky', 'Pine', 'Sourwood', 'Clinch', 'Big Sandy', 'Hickory', 'Whippoorwill', 'Lonesome', 'Ridgetop'], n: ['Breakdown', 'Ramble', 'Reel', 'Hoedown', 'Special', 'Stomp', 'Waltz', 'Run', 'Shuffle', 'Rag', 'Two-step', 'Hollow', 'Crossing', 'Express', 'Hornpipe'], x: ['Creek', 'Mountain', 'Cabin', 'Railroad', 'Sunday', 'Pickers', 'Fiddlers', 'Morning', 'Harvest', 'Valley'] };
  const BG_T = [r => `${pick(r, GW.a)} ${pick(r, GW.n)}`, r => `${pick(r, GW.x)} ${pick(r, GW.n)}`, r => `${pick(r, GW.a)} ${pick(r, GW.x)}`, r => `The ${pick(r, GW.a)} ${pick(r, GW.n)}`];
  const bluegrass = {
    id: 'bluegrass', name: 'Bluegrass progressions', short: 'Bluegrass', prefix: 'BGR',
    items() {
      const T = titleMaker(303, BG_T), out = [];
      for (let n = 0; n < 500; n++) {
        const f = n % BG_FORMS.length, rest = Math.floor(n / BG_FORMS.length), styles = BG_FORMS[f][3], s = styles[rest % styles.length], tonic = BG_KEYS[(rest + f * 3) % BG_KEYS.length], minor = /Minor/.test(BG_FORMS[f][0]);
        out.push({ n, title: T(), key: keyLabel(tonic, minor), style: STYLES[s].name, tags: [BG_FORMS[f][0]], p: { f, s, tonic, minor } });
      }
      return out;
    },
    build(m) {
      const { f, s, tonic, minor } = m.p, flats = flatsFor(tonic, minor), st = STYLES[s], r = rng(m.n * 13 + 1), F = BG_FORMS[f];
      const A = prog(F[1], tonic, flats), Bp = F[2] ? prog(F[2], tonic, flats) : null;
      const form = Bp ? A.concat(A, Bp, Bp) : A, L = form.length, bpm = tempoFor(st, r), barSec = barSecOf(st, bpm);
      const breaks = Math.max(3, Math.min(6, Math.round(170 / (L * barSec))));
      const shape = scaleShape(tonic, minor ? 'dorian' : 'majPent', 0);
      const sections = [{ name: 'Kickoff', bars: form.slice(L - 4), plan: pentPlan(0, 4, 'k', 'A', true) }];
      const names = ['Guitar break', 'Banjo break', 'Your break', 'Guitar break 2', 'Fiddle break', 'Your break 2'];
      for (let i = 0; i < breaks; i++) {
        const nmx = names[i % names.length];
        const sec = { name: nmx, bars: form };
        if (/Your/.test(nmx)) { sec.you = true; sec.youNote = `Take a break: ${nm(tonic, flats)} ${minor ? 'Dorian' : 'major pentatonic'} around fret ${shape.lo}`; sec.shape = shapeOf(shape.notes); }
        else if (/Guitar/.test(nmx)) sec.plan = Bp ? pentPlan(0, 8, 'a', 'ABAC', true).concat(pentPlan(8, 8, 'a', 'ABAC', true), pentPlan(16, 8, 'b', 'ABAC', true), pentPlan(24, 8, 'b', 'ABAC', true)) : pentPlan(0, L, 'a', 'ABAC', true);
        sections.push(sec);
      }
      sections.push({ name: 'Tag', bars: form.slice(L - 2).concat(form.slice(L - 2), [[form[0][0]]]), plan: pentPlan(0, 4, 't', 'A', true), end: true });
      const keyPcs = (minor ? [0, 2, 3, 5, 7, 9, 10] : /Mixolydian|modal|♭VII/.test(F[0]) ? [0, 2, 4, 5, 7, 9, 10] : [0, 2, 4, 5, 7, 9, 11]).map(i => mod(tonic + i, 12));
      return buildSong({ title: m.title, tonic, minor, style: s, bpm, seed: m.n + 41, sections, range: [50, 74], density: .72,
        harm: c => { const cc = chordOf(c); return { scale: keyPcs, tones: cc ? cc.iv.slice(0, 3).map(i => mod(cc.root + i, 12)) : keyPcs, root: cc ? cc.root : tonic }; },
        scaleText: `${nm(tonic, flats)} ${minor ? 'DORIAN' : 'MAJOR PENTATONIC'}  ·  ${F[0].toUpperCase()}`, meta: m });
    }
  };

  // =====================================================================================
  // 4. Jazz progressions
  // =====================================================================================
  const JZ_FORMS = [
    ['ii–V–I (major)', '2:m7|7:7|0:maj7|0:maj7', 0], ['Long ii–V–I', '2:m7|2:m7|7:7|7:7|0:maj7|0:maj7|0:maj7|0:maj7', 0], ['Minor ii–V–i', '2:m7b5|7:7b9|0:m7|0:m7', 1],
    ['I–vi–ii–V turnaround', '0:maj7 9:m7|2:m7 7:7', 0], ['iii–VI–ii–V', '4:m7 9:7|2:m7 7:7|0:maj7|0:maj7', 0],
    ['Rhythm changes A', '0:maj7 9:m7|2:m7 7:7|4:m7 9:7|2:m7 7:7|0:maj7 0:7|5:maj7 6:dim7|0:maj7 7:7|0:6', 0],
    ['Rhythm changes AABA', 'R', 0], ['Tritone substitution', '2:m7|1:7|0:maj7|0:maj7', 0], ['Backdoor ii–V', '5:m7|10:7|0:maj7|0:maj7', 0],
    ['Autumn-style cycle', '2:m7|7:7|0:maj7|5:maj7|11:m7b5|4:7|9:m7|9:m7', 0], ['Diatonic cycle', '9:m7|2:m7|7:7|0:maj7|5:maj7|11:m7b5|4:7|9:m7', 0],
    ['Modal vamp (Dorian)', '0:m7|0:m7|0:m7|0:m7|0:m7|0:m7|0:m7|0:m7|1:m7|1:m7|1:m7|1:m7|0:m7|0:m7|0:m7|0:m7', 1],
    ['Minor bossa', '0:m7|0:m7|5:m7|5:m7|2:m7b5|7:7b9|0:m7|0:m7', 1], ['Bossa (I–II7–ii–♭II7)', '0:maj7|0:maj7|2:7|2:7|2:m7|1:7|0:maj7|1:7', 0],
    ['Jazz blues', '0:7|5:7|0:7|7:m7 0:7|5:7|6:dim7|0:7|9:7|2:m7|7:7|0:7 9:7|2:m7 7:7', 0], ['Major-thirds cycle', '0:maj7 3:7|8:maj7 11:7|4:maj7|7:7', 0],
    ['Minor jazz blues', '0:m7|5:m7|0:m7|0:m7|5:m7|5:m7|0:m7|0:m7|8:7|7:7b9|0:m7|2:m7b5 7:7b9', 1], ['Jazz waltz ii–V', '2:m7|7:7|0:maj7|9:7', 0],
    ['Ballad (I–vi–ii–V–iii–VI)', '0:maj7|9:m7|2:m7|7:7|4:m7|9:7|2:m7|7:7', 0], ['Coltrane-style turnaround', '2:m7 5:7|10:maj7 1:7|6:maj7 9:7|2:m7 7:7', 0]
  ];
  const RHY_B = '4:7|4:7|9:7|9:7|2:7|2:7|7:7|7:7';
  const JZ_STYLES = { def: ['swing', 'jballad', 'bossa', 'bebop', 'coolbrush', 'latin', 'gypsy'], waltz: ['jazzwaltz'], bossa: ['bossa', 'latin'], modal: ['swing', 'coolbrush', 'latin'] };
  const JZ_MAJ = [5, 10, 3, 0, 7, 8, 2, 1], JZ_MIN = [2, 0, 7, 9, 5, 4];
  const JW = { a: ['Blue', 'Late', 'Velvet', 'Smoky', 'Uptown', 'Indigo', 'Silver', 'Quiet', 'Moonlit', 'Golden', 'Midnight', 'Brass', 'Lazy', 'Bright', 'Autumn', 'Rainy', 'Little', 'Second', 'Hidden', 'Easy'], n: ['Corner', 'Avenue', 'Room', 'Hour', 'Steps', 'Lights', 'Train', 'Window', 'Garden', 'Cafe', 'Skyline', 'Sketch', 'Groove', 'Line', 'Waltz', 'Serenade', 'Mood', 'Question', 'Reverie', 'Changes'] };
  const JZ_T = [r => `${pick(r, JW.a)} ${pick(r, JW.n)}`, r => `The ${pick(r, JW.a)} ${pick(r, JW.n)}`, r => `${pick(r, JW.n)} in ${pick(r, JW.a)}`, r => `${pick(r, JW.a)} ${pick(r, JW.n)} Blues`];
  const jazz = {
    id: 'jazz', name: 'Jazz progressions', short: 'Jazz', prefix: 'JAZ',
    items() {
      const T = titleMaker(404, JZ_T), out = [];
      for (let n = 0; n < 500; n++) {
        const f = n % JZ_FORMS.length, rest = Math.floor(n / JZ_FORMS.length), F = JZ_FORMS[f], minor = !!F[2];
        const sl = /waltz/i.test(F[0]) ? JZ_STYLES.waltz : /bossa/i.test(F[0]) ? JZ_STYLES.bossa : /Modal/.test(F[0]) ? JZ_STYLES.modal : JZ_STYLES.def;
        const s = sl[rest % sl.length], keys = minor ? JZ_MIN : JZ_MAJ, tonic = keys[(rest + f) % keys.length];
        out.push({ n, title: T(), key: keyLabel(tonic, minor), style: STYLES[s].name, tags: [F[0]], p: { f, s, tonic, minor } });
      }
      return out;
    },
    build(m) {
      const { f, s, tonic, minor } = m.p, flats = flatsFor(tonic, minor), st = STYLES[s], r = rng(m.n * 19 + 3), F = JZ_FORMS[f];
      let form = F[1] === 'R' ? (() => { const A = prog(JZ_FORMS[5][1], tonic, flats); return A.concat(A, prog(RHY_B, tonic, flats), A); })() : prog(F[1], tonic, flats);
      while (form.length < 8) form = form.concat(form);
      const L = form.length, bpm = tempoFor(st, r), barSec = barSecOf(st, bpm);
      const reps = Math.max(1, Math.round(28 / (L * barSec) / 1.0));
      const head = [].concat(...Array.from({ length: Math.max(1, Math.min(4, Math.round(16 / L))) }, () => form));
      const keyPcs = (minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).map(i => mod(tonic + i, 12));
      const sections = [{ name: 'Intro', bars: form.slice(Math.max(0, L - 4)), light: true }, { name: 'Head', bars: head, plan: pentPlan(0, head.length, 'h', 'ABAC', true) }];
      const solos = Math.max(1, Math.min(4, Math.round(70 / (head.length * barSec)))); if (head.length * barSec > 110) head.length = form.length > 16 ? 16 : head.length;
      for (let i = 0; i < solos; i++) sections.push({ name: `Solo chorus ${i + 1}`, bars: head, you: true, youNote: 'Your solo: target the 3rds and 7ths shown on the neck' });
      const est = (head.length * (solos + 1) + 8) * barSec; if (est < 230) sections.push({ name: 'Head out', bars: head, plan: pentPlan(0, head.length, 'h', 'ABAC', false) });
      const tag = form.slice(L - 2); sections.push({ name: 'Tag ending', bars: tag.concat(tag, [[form[0][0]]]), plan: pentPlan(0, 4, 't', 'AA', true), end: true });
      void reps;
      return buildSong({ title: m.title, tonic, minor, style: s, bpm, seed: m.n + 59, sections, range: [55, 77], density: bpm > 180 ? .5 : .66, harm: c => chordScalePcs(c, keyPcs),
        scaleText: `${F[0].toUpperCase()}  ·  KEY OF ${keyLabel(tonic, minor).toUpperCase()}`, meta: m });
    }
  };

  // =====================================================================================
  // Lessons: shared scaffolding
  // =====================================================================================
  // steps: [{name, cue, note, bars:n, notes:[{t (16ths from section start), d, s, f, pitch, label, fx}], shape(barIdx)->shape|null, you, end}]
  function buildLesson(o) {
    const st = STYLES[o.style], barT = Math.round(st.meter[0] * PPQ * 4 / st.meter[1]);
    const bars = [], lead = []; let bi = 0, lastShape = null;
    for (const sec of o.steps) {
      for (let j = 0; j < sec.bars; j++) {
        const g = bi + j, ch = o.chordsAt(g, sec, j);
        const b = { chords: ch, sec: sec.name, secStart: j === 0, cue: sec.cue, note: sec.note, fill: false, end: sec.end && j === sec.bars - 1, noComp: !!o.noComp };
        let shp = sec.shape ? sec.shape(j) : null; if (!shp && sec.you) shp = lastShape; if (shp) { b.shape = shp; lastShape = shp; }
        bars.push(b);
      }
      for (const n of sec.notes || []) lead.push(Object.assign({ tick: bi * barT + n.t * S16, dur: Math.max(60, n.d * S16 - 20), pitch: n.pitch, vel: n.vel || .85, s: n.s, f: n.f }, n.fx ? { fx: n.fx } : {}));
      bi += sec.bars;
    }
    lead.sort((a, b) => a.tick - b.tick);
    return arrange({ title: o.title, tonic: o.tonic, minor: o.minor, style: o.style, bpm: o.bpm, bars, lead, seed: o.seed, scaleText: o.scaleText, lesson: o.lesson, meta: o.meta, leadName: o.leadName || 'Lesson guitar', leadProgram: o.leadProgram });
  }
  const lessonStyles = { soft: ['pop', 'lofi', 'jballad', 'cinematic', 'reggae', 'bossa'], rock: ['rock', 'pop', 'funk', 'lofi', 'bluesrock'], acoustic: ['pop', 'bg2step', 'lofi', 'reggae', 'rock', 'shuffle', 'funk', 'bossa'] };
  const levelOf = (i, n) => i < n * .4 ? 0 : i < n * .8 ? 1 : 2;
  const barsSteps = st => meterInfo(st).steps;

  // a lick on an ordered list of positions (seq sorted by pitch): returns notes with t in 16ths from 0
  function lick(r, seq, steps, mi, level, startIdx, harmAt, opts) {
    const dens = [.3, .55, .8][level], rh = newRhythm(r, steps / mi.steps, mi, dens), out = []; let i = Math.max(0, Math.min(seq.length - 1, startIdx)), dir = r() < .5 ? 1 : -1;
    rh.forEach(([t, d], k) => {
      if (k > 0) { if (r() < .25) dir = -dir; const mv = level === 0 ? 1 : pick(r, level === 1 ? [1, 1, 2] : [1, 1, 2, 3]); i += dir * mv; if (i < 0) { i = -i; dir = 1; } if (i >= seq.length) { i = 2 * (seq.length - 1) - i; dir = -1; } i = Math.max(0, Math.min(seq.length - 1, i)); }
      const pcs = harmAt ? harmAt(t) : null;
      if (pcs && (t % (mi.beat * 2) === 0 || k === rh.length - 1)) { let best = i, bd = 99; seq.forEach((n, j) => { if (pcs.includes(mod(n.pitch, 12)) && Math.abs(j - i) < bd) { bd = Math.abs(j - i); best = j; } }); i = best; }
      if (opts && opts.endRoot && k === rh.length - 1) { let best = i, bd = 99; seq.forEach((n, j) => { if (n.deg === '1' && Math.abs(j - i) < bd) { bd = Math.abs(j - i); best = j; } }); i = best; }
      const n = seq[i]; out.push({ t, d, s: n.s, f: n.f, pitch: n.pitch });
    });
    return out;
  }

  // =====================================================================================
  // 5. Scale lessons
  // =====================================================================================
  const SC_PLAN = [['minPent', 90], ['majPent', 50], ['blues', 60], ['aeolian', 40], ['ionian', 40], ['dorian', 40], ['mixolydian', 40], ['phrygian', 25], ['lydian', 25], ['harmMinor', 30], ['phrygDom', 30], ['melMinor', 30]];
  const SC_KEYS = { minor: [9, 4, 2, 7, 11, 0, 6, 5], major: [7, 0, 2, 9, 4, 5, 10, 3] };
  const SC_STYLES = { minPent: ['rock', 'funk', 'lofi', 'bluesrock', 'shuffle', 'reggae', 'metal'], majPent: ['pop', 'bg2step', 'rock', 'reggae', 'funk'], blues: ['shuffle', 'chicago', 'bluesrock', 'jump', 'slow128'], aeolian: ['rock', 'cinematic', 'metal', 'pop', 'lofi'], ionian: ['pop', 'bossa', 'lofi', 'rock', 'reggae'], dorian: ['funk', 'lofi', 'swing', 'reggae', 'rock'], mixolydian: ['rock', 'funk', 'bg2step', 'pop'], phrygian: ['metal', 'cinematic', 'rumba'], lydian: ['cinematic', 'lofi', 'pop', 'synthwave'], harmMinor: ['metal', 'rumba', 'tango', 'cinematic'], phrygDom: ['rumba', 'metal', 'surf', 'tango'], melMinor: ['swing', 'bossa', 'lofi', 'jballad'] };
  const SC_BACK = { minPent: ['0:m|10:|8:|10:', '0:m7|0:m7|5:m7|5:m7', '0:m|8:|3:|10:', '0:m7|0:m7|0:m7|0:m7|5:m7|5:m7|0:m7|0:m7|8:7|7:7|0:m7|7:7'], majPent: ['0:|7:|9:m|5:', '0:|0:|5:|5:', '0:|9:m|5:|7:'], blues: ['0:7|0:7|0:7|0:7|5:7|5:7|0:7|0:7|7:7|5:7|0:7|7:7', '0:7|5:7|0:7|0:7|5:7|5:7|0:7|0:7|7:7|5:7|0:7|7:7'], aeolian: ['0:m|10:|8:|10:', '0:m|8:|3:|10:', '0:m|5:m|8:|7:m'], ionian: ['0:|7:|9:m|5:', '0:|5:|2:m|7:', '0:maj7|9:m7|2:m7|7:7'], dorian: ['0:m7|5:7', '0:m7|0:m7|5:9|5:9', '0:m7|2:m7'], mixolydian: ['0:|10:|5:|0:', '0:7|10:', '0:|10:|5:|5:'], phrygian: ['0:m|1:', '0:m|1:maj7|0:m|10:m'], lydian: ['0:|2:', '0:maj7|2:/0'], harmMinor: ['0:m|5:m|7:7|0:m', '0:m|8:|7:7|7:7'], phrygDom: ['0:|1:|3:|1:', '5:m|3:|1:|0:'], melMinor: ['0:mmaj7|5:7', '0:m6|7:7'] };
  const scaleLessons = {
    id: 'scales', name: 'Scale lessons', short: 'Scales', prefix: 'SCL', lesson: true,
    items() {
      const out = []; let n = 0;
      for (const [key, count] of SC_PLAN) {
        const sc = SCALES[key], np = (sc.base ? SCALES[sc.base] : sc).iv.length, keys = sc.minor ? SC_KEYS.minor : SC_KEYS.major, styles = SC_STYLES[key];
        for (let i = 0; i < count; i++, n++) {
          const pos = i % np, tonic = keys[(Math.floor(i / np) * 3 + (key.length)) % keys.length], s = styles[(i + Math.floor(i / np)) % styles.length], lvl = levelOf(i, count);
          const shp = scaleShape(tonic, key, pos);
          out.push({ n, title: `${nm(tonic, flatsFor(tonic, !!sc.minor))} ${sc.name}, ${shp.posName}`, key: keyLabel(tonic, !!sc.minor), style: STYLES[s].name, level: LEVELS[lvl], tags: [sc.name, shp.posName, LEVELS[lvl]], p: { key, pos, tonic, s, lvl, back: (i + pos) % SC_BACK[key].length } });
        }
      }
      return out;
    },
    build(m) {
      const { key, pos, tonic, s, lvl, back } = m.p, sc = SCALES[key], st = STYLES[s], mi = meterInfo(st), flats = flatsFor(tonic, !!sc.minor), r = rng(m.n * 41 + 9);
      const shp = scaleShape(tonic, key, pos), seq = shp.notes, loop = prog(SC_BACK[key][back], tonic, flats), L = loop.length;
      const bpm = Math.round(st.bpm[0] * [.85, 1, 1.12][lvl]), stepLen = lvl === 2 && mi.beat === 4 ? 1 : 2;
      const run = seq.concat(seq.slice(0, -1).reverse()), runBars = Math.ceil(run.length * stepLen / mi.steps);
      const runNotes = run.map((n, i) => ({ t: i * stepLen, d: i === run.length - 1 ? mi.beat * 2 : stepLen, s: n.s, f: n.f, pitch: n.pitch }));
      const full = shapeOf(seq), name = `${nm(tonic, flats)} ${sc.name}`;
      const chordsAt = g => loop[g % L];
      const barT = Math.round(st.meter[0] * PPQ * 4 / st.meter[1]);
      const harmAtBar = g => t => { const ch = loop[(g + Math.floor(t / mi.steps)) % L]; const c = chordOf(ch[Math.min(ch.length - 1, Math.floor((t % mi.steps) / (mi.steps / ch.length)))]); return c ? c.iv.slice(0, 3).map(i => mod(c.root + i, 12)) : null; };
      void barT;
      const steps = []; let g = 0;
      const add = s2 => { steps.push(s2); g += s2.bars; };
      add({ name: 'The shape', cue: 'WATCH & LISTEN', note: `${name} · ${shp.posName}: up and down, root to root`, bars: runBars, notes: runNotes, shape: () => full });
      add({ name: 'Your turn: the shape', cue: 'YOUR TURN', note: 'Play the shape up and down with the band', bars: runBars, you: true, shape: () => full });
      for (let k = 1; k <= 4; k++) {
        const g0 = g, notes = lick(r, seq, mi.steps * 2, mi, lvl, Math.floor(seq.length / 2) + (k % 2 ? -2 : 2), harmAtBar(g0), { endRoot: k === 4 });
        if (sc.base === 'minPent' || key === 'minPent') addBends(notes.map(n => Object.assign(n, { dur: n.d * S16, tick: 0 })), r, tonic, lvl ? .35 : 0);
        add({ name: `Lick ${k}`, cue: 'WATCH & LISTEN', note: `Lick ${k}: listen, then copy it`, bars: 2, notes, shape: () => full });
        add({ name: `Your turn: lick ${k}`, cue: 'YOUR TURN', note: `Copy lick ${k}`, bars: 2, you: true, shape: () => full });
      }
      const ctNotes = []; { const gg = g; for (let b = 0; b < 4; b++) ctNotes.push(...lick(r, seq, mi.steps, mi, Math.min(lvl, 1), 3 + b * 2, harmAtBar(gg + b)).map(n => Object.assign(n, { t: n.t + b * mi.steps }))); }
      add({ name: 'Chord tones', cue: 'WATCH & LISTEN', note: 'Land on a note of the chord on beat 1 of every bar', bars: 4, notes: ctNotes, shape: () => full });
      add({ name: 'Your turn: chord tones', cue: 'YOUR TURN', note: 'Aim for a chord note on every beat 1', bars: 4 + mod(-(g + 4), L), you: true, shape: () => full });
      add({ name: 'Free solo', cue: 'YOUR TURN', note: `Improvise with the ${sc.name.toLowerCase()}: make short phrases, leave space`, bars: L >= 8 ? L : Math.max(8, L * 2), you: true, shape: () => full });
      const endRun = seq.slice().reverse(); const ri = endRun.findIndex((n, i) => i > 2 && n.deg === '1'); const endSeq = endRun.slice(0, ri > 0 ? ri + 1 : endRun.length);
      const endNotes = endSeq.map((n, i) => ({ t: i * 2, d: i === endSeq.length - 1 ? Math.max(4, mi.steps * 2 - i * 2) : 2, s: n.s, f: n.f, pitch: n.pitch }));
      add({ name: 'Ending', cue: 'WATCH & LISTEN', note: 'Walk down to the root and let it ring', bars: Math.max(2, Math.ceil((endSeq.length * 2 + 4) / mi.steps)), notes: endNotes, shape: () => full, end: true });
      steps[steps.length - 1].bars = Math.max(2, steps[steps.length - 1].bars);
      const lesson = { kind: 'Scale lesson', title: m.title, summary: `${name}, ${shp.posName.toLowerCase()} (frets ${shp.lo}–${shp.hi}) over a ${st.name.toLowerCase()} groove at ${bpm} BPM. ${LEVELS[lvl]}.`, steps: steps.map(x => `${x.name}: ${x.note}`), tips: [sc.tip, `The shape spans frets ${shp.lo}–${shp.hi}. Roots are the filled dots: start and end your phrases there.`, lvl === 0 ? 'Play every note with alternate picking (down, up) and keep it even before going faster.' : lvl === 1 ? 'Mix eighths and sixteenths; slide into a note now and then.' : 'Use bends, slides and hammer-ons, and connect this shape to the next one up the neck.'] };
      return buildLesson({ title: m.title, tonic, minor: !!sc.minor, style: s, bpm, seed: m.n + 77, steps, chordsAt, lesson, meta: m, leadProgram: /metal|rock|bluesrock|shuffle|chicago|slow128/.test(s) ? 29 : st.lead.prog,
        scaleText: `${name.toUpperCase()}  ·  ${shp.posName.toUpperCase()}  ·  FRETS ${shp.lo}–${shp.hi}`, noComp: false });
    }
  };

  // =====================================================================================
  // 6. Interval lessons
  // =====================================================================================
  const INTERVALS = [['Octave', 'P8', 12, 8], ['Perfect 5th', 'P5', 7, 5], ['Perfect 4th', 'P4', 5, 4], ['Major 3rd', 'M3', 4, 3], ['Minor 3rd', 'm3', 3, 3], ['Major 2nd', 'M2', 2, 2], ['Minor 2nd', 'm2', 1, 2], ['Major 6th', 'M6', 9, 6], ['Minor 6th', 'm6', 8, 6], ['Minor 7th', 'm7', 10, 7], ['Major 7th', 'M7', 11, 7], ['Tritone', 'TT', 6, 0], ['Minor 9th', 'm9', 13, 0], ['Major 9th', 'M9', 14, 0], ['Minor 10th', 'm10', 15, 0], ['Major 10th', 'M10', 16, 0]];
  const IV_SHORT = { 0: 'P1', 1: 'm2', 2: 'M2', 3: 'm3', 4: 'M3', 5: 'P4', 6: 'TT', 7: 'P5', 8: 'm6', 9: 'M6', 10: 'm7', 11: 'M7', 12: 'P8', 13: 'm9', 14: 'M9', 15: 'm10', 16: 'M10' };
  const PAIRS = [[6, 6], [5, 5], [6, 5], [5, 4], [4, 3], [3, 2], [2, 1], [6, 4], [5, 3], [4, 2], [3, 1], [6, 3], [5, 2], [4, 1]];
  const pairName = ([a, b]) => a === b ? `along string ${a}` : `strings ${a} and ${b}`;
  const STR_NM = { 1: 'high E', 2: 'B', 3: 'G', 4: 'D', 5: 'A', 6: 'low E' };
  function pairOk(st, [lo, hi]) { if (lo === hi) return st <= 7; const d = st - (GT[hi - 1] - GT[lo - 1]); return d >= -3 && d <= 4; }
  const MAJ = [0, 2, 4, 5, 7, 9, 11];
  const intervalLessons = {
    id: 'intervals', name: 'Interval lessons', short: 'Intervals', prefix: 'INT', lesson: true,
    items() {
      const out = []; let n = 0; const keys = [0, 7, 2, 9, 4, 5, 10, 3];
      INTERVALS.forEach((iv, ii) => {
        const quota = ii < 4 ? 32 : 31; const cands = [];
        PAIRS.forEach(p => { if (!pairOk(iv[2], p)) return; ['melodic', 'harmonic', 'diatonic'].forEach(ex => { if (ex === 'harmonic' && p[0] === p[1]) return; if (ex === 'diatonic' && !iv[3]) return; cands.push({ p, ex }); }); });
        for (let j = 0; j < quota; j++, n++) {
          const c = cands[j % cands.length], tonic = keys[(j * 3 + ii) % keys.length], lvl = levelOf(j, quota), s = lessonStyles.soft[(j + ii) % lessonStyles.soft.length];
          const exName = c.ex === 'melodic' ? 'melodic' : c.ex === 'harmonic' ? 'double stops' : 'diatonic, in the key';
          out.push({ n, title: `${iv[0]} on ${pairName(c.p)} (${exName})`, key: keyLabel(tonic, false), style: STYLES[s].name, level: LEVELS[lvl], tags: [iv[0], exName, LEVELS[lvl]], p: { ii, pair: c.p, ex: c.ex, tonic, s, lvl } });
        }
      });
      return out;
    },
    build(m) {
      const { ii, pair, ex, tonic, s, lvl } = m.p, iv = INTERVALS[ii], st = STYLES[s], mi = meterInfo(st), r = rng(m.n * 53 + 2), flats = flatsFor(tonic, false), semis = iv[2];
      const [lo, hi] = pair, keyPcs = MAJ.map(i => mod(tonic + i, 12));
      const loop = prog(m.n % 2 ? '0:|9:m|5:|7:' : '0:|5:|0:|7:', tonic, flats);
      const upperOf = rootPitch => { if (ex !== 'diatonic') return rootPitch + semis; const di = keyPcs.indexOf(mod(rootPitch, 12)); let k = di + iv[3] - 1, p = rootPitch; const target = keyPcs[mod(k, 7)]; p = rootPitch + 1; while (mod(p, 12) !== target) p++; if (iv[3] === 8) p = rootPitch + 12; return p; };
      const place = (rp, up) => { const rf = rp - GT[lo - 1], uf = up - GT[hi - 1]; return rf >= 0 && uf >= 0 && rf <= 15 && uf <= 17 && (lo === hi || Math.abs(uf - rf) <= 5) ? [{ s: lo, f: rf, pitch: rp, label: 'R' }, { s: hi, f: uf, pitch: up, label: IV_SHORT[up - rp] || '' }] : null; };
      const roots = []; for (let f = 0; f <= 12; f++) { const p = GT[lo - 1] + f; if (!keyPcs.includes(mod(p, 12))) continue; const pl = place(p, upperOf(p)); if (pl) roots.push(pl); }
      if (!roots.length) { for (let f = 0; f <= 12; f++) { const pl = place(GT[lo - 1] + f, GT[lo - 1] + f + semis); if (pl) roots.push(pl); } }
      const homeIdx = Math.max(0, roots.findIndex(x => mod(x[0].pitch, 12) === tonic)), home = roots[homeIdx] || roots[0];
      const shp = x => x.map(n => ({ s: n.s, f: n.f, label: n.label, root: n.label === 'R' }));
      const harmonic = lo !== hi;
      const bpm = Math.round(st.bpm[0] * [.9, 1, 1.1][lvl]);
      const steps = [], add = x => steps.push(x), B = mi.steps, half = B / 2;
      add({ name: 'The shape', cue: 'WATCH & LISTEN', note: `${iv[0]}: root on the ${STR_NM[lo]} string, ${iv[1]} on the ${STR_NM[hi]} string`, bars: 2, notes: [{ t: 0, d: half, ...home[0] }, { t: half, d: half, ...home[1] }].concat(harmonic ? [{ t: B, d: B, ...home[0] }, { t: B, d: B, ...home[1] }] : [{ t: B, d: half, ...home[1] }, { t: B + half, d: half, ...home[0] }]), shape: () => shp(home) });
      // move it through the key
      const seqR = roots.slice(0, 8), path = seqR.concat(seqR.slice(0, -1).reverse()), per = lvl === 0 ? 2 : 4, moveBars = Math.ceil(path.length / per);
      const mv = [], perBar = [];
      path.forEach((pl, i) => { const b = Math.floor(i / per), t0 = b * B + (i % per) * (B / per), d = B / per; (perBar[b] = perBar[b] || []).push(...pl); if (ex === 'harmonic') { mv.push({ t: t0, d, ...pl[0] }, { t: t0, d, ...pl[1] }); } else { mv.push({ t: t0, d: d / 2, ...pl[0] }, { t: t0 + d / 2, d: d / 2, ...pl[1] }); } });
      const uniq = a => { const seen = new Set(); return a.filter(n => { const k = n.s + ':' + n.f; if (seen.has(k)) return false; seen.add(k); return true; }); };
      add({ name: 'Move it', cue: 'WATCH & LISTEN', note: ex === 'diatonic' ? `Diatonic ${['', '', '2nds', '3rds', '4ths', '5ths', '6ths', '7ths', 'octaves'][iv[3]]} in ${keyLabel(tonic, false)}: the size changes to stay in the key` : `The same ${iv[0].toLowerCase()} shape from each note of ${keyLabel(tonic, false)}`, bars: moveBars, notes: mv, shape: j => shp(uniq(perBar[j] || [])) });
      add({ name: 'Your turn: move it', cue: 'YOUR TURN', note: 'Play the shapes with the band', bars: moveBars, you: true, shape: j => shp(uniq(perBar[j] || [])) });
      for (let k = 1; k <= 4; k++) {
        const pl = pick(r, seqR), down = ex !== 'harmonic' && r() < .4;
        const a = down ? pl[1] : pl[0], b = down ? pl[0] : pl[1];
        const notes = ex === 'harmonic' ? [{ t: 0, d: half, ...pl[0] }, { t: 0, d: half, ...pl[1] }] : [{ t: 0, d: mi.beat, ...a }, { t: mi.beat, d: half, ...b }];
        add({ name: `Listen ${k}`, cue: 'WATCH & LISTEN', note: `Listen: ${iv[0].toLowerCase()} ${down ? 'down' : harmonic && ex === 'harmonic' ? 'together' : 'up'}`, bars: 1, notes, shape: () => shp(pl) });
        add({ name: `Your turn ${k}`, cue: 'YOUR TURN', note: 'Play it back, then sing it', bars: 1, you: true, shape: () => shp(pl) });
      }
      if (harmonic) {
        const ds = []; const rr = [0, 2, 4, 3].map(i => seqR[Math.min(seqR.length - 1, i)]);
        rr.forEach((pl, b) => { const pat = lvl === 0 ? [[0, B]] : [[0, mi.beat], [mi.beat, mi.beat], [mi.beat * 2, B - mi.beat * 2]]; pat.forEach(([t, d]) => { if (t < B) ds.push({ t: b * B + t, d: Math.min(d, B - t), ...pl[0] }, { t: b * B + t, d: Math.min(d, B - t), ...pl[1] }); }); });
        add({ name: 'Double stops', cue: 'WATCH & LISTEN', note: 'Both notes together as a double stop', bars: 4, notes: ds, shape: j => shp(rr[j]) });
        add({ name: 'Your turn: double stops', cue: 'YOUR TURN', note: 'Strum just the two strings', bars: 4, you: true, shape: j => shp(rr[j]) });
      }
      add({ name: 'Free play', cue: 'YOUR TURN', note: `Make a melody using only ${iv[0].toLowerCase()}s`, bars: 4, you: true, shape: () => shp(uniq(seqR.flat())) });
      add({ name: 'Ending', cue: 'WATCH & LISTEN', note: 'Root, then the interval, and let it ring', bars: 2, notes: [{ t: 0, d: half, ...home[0] }, { t: half, d: B + half, ...home[1] }], shape: () => shp(home), end: true });
      const lesson = { kind: 'Interval lesson', title: m.title, summary: `${iv[0]} (${semis} semitone${semis > 1 ? 's' : ''}) on ${pairName(pair)}, ${ex === 'diatonic' ? 'diatonic in the key of ' + keyLabel(tonic, false) : ex === 'harmonic' ? 'played as double stops' : 'played as a melody'}. ${LEVELS[lvl]}.`, steps: steps.map(x => `${x.name}: ${x.note}`),
        tips: [lo === hi ? `On one string, a ${iv[0].toLowerCase()} is ${semis} frets up.` : `From the ${STR_NM[lo]} string to the ${STR_NM[hi]} string the shape is ${Math.abs(home[1].f - home[0].f)} fret${Math.abs(home[1].f - home[0].f) === 1 ? '' : 's'} ${home[1].f >= home[0].f ? 'up' : 'back'}${(lo >= 3 && hi <= 2) ? '; crossing onto the B string moves the shape one fret up' : ''}.`, 'Say the interval name as you play it, then hum it: your ear learns the sound as your hand learns the shape.', 'R marks the root; the other label is the interval.'] };
      return buildLesson({ title: m.title, tonic, minor: false, style: s, bpm, seed: m.n + 91, steps, chordsAt: g => loop[g % loop.length], lesson, meta: m, leadProgram: 27, scaleText: `${iv[0].toUpperCase()}  ·  ${semis} SEMITONES  ·  ${pairName(pair).toUpperCase()}  ·  KEY OF ${keyLabel(tonic, false).toUpperCase()}`, noComp: true });
    }
  };

  // =====================================================================================
  // 7. Chord lessons
  // =====================================================================================
  const CIRCLE = [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5];
  const QNAME = { '': 'Major', m: 'Minor', '7': 'Dominant 7th', m7: 'Minor 7th', maj7: 'Major 7th', sus4: 'Sus4', sus2: 'Sus2', '9': 'Dominant 9th', m7b5: 'Half-diminished (m7♭5)', dim7: 'Diminished 7th', '6': 'Major 6th', add9: 'Add9', '13': 'Dominant 13th', dim: 'Diminished', m9: 'Minor 9th', '7sus4': '7sus4', m6: 'Minor 6th', '5': 'Power chord' };
  const QTIP = { '': 'A major chord is root, 3rd and 5th.', m: 'Minor = major with the 3rd lowered one fret (♭3).', '7': 'The ♭7 makes it want to move to the chord a 4th up.', m7: 'Minor triad plus ♭7: smooth and soulful.', maj7: 'The 7 sits a half step under the root: dreamy and open.', sus4: 'The 4 replaces the 3rd; resolve it down to the 3.', sus2: 'The 2 replaces the 3rd: open, neither major nor minor.', '9': 'A 7th chord with the 9 on top: funk and blues.', m7b5: 'Minor 7th with a ♭5: the ii chord in minor keys.', dim7: 'Stacked minor 3rds; any note can be the root, moving the shape 3 frets gives the same chord.', '6': 'Major with the 6 added: sweet, vintage.', add9: 'Major with the 9 added, no 7th.', '13': 'A 7th chord with the 13 (6) on top: jazz and soul.', dim: 'Root, ♭3 and ♭5: tense, it wants to move up a half step.', m9: 'Minor 7th plus the 9: lush.', m6: 'Minor with a major 6: spy-film sound.', '7sus4': 'A 7th with the 4 instead of the 3rd.' };
  function chordCatalog() {
    const L = [], add = x => L.push(x);
    ['E', 'A', 'D', 'G', 'C'].forEach(c => add({ kind: 'single', chords: [c], group: 'Open chords' }));
    ['Em', 'Am', 'Dm'].forEach(c => add({ kind: 'single', chords: [c], group: 'Open chords' }));
    [['E', 'A'], ['A', 'D'], ['D', 'G'], ['G', 'C'], ['C', 'G'], ['Em', 'Am'], ['Am', 'Dm'], ['G', 'Em'], ['C', 'Am'], ['D', 'A'], ['A', 'E'], ['G', 'D']].forEach(c => add({ kind: 'change', chords: c, group: 'Open chord changes' }));
    ['E7', 'A7', 'D7', 'G7', 'C7', 'B7'].forEach(c => add({ kind: 'single', chords: [c], group: 'Open 7th chords' }));
    [['A7', 'D7'], ['E7', 'A7'], ['B7', 'E7'], ['D7', 'G7']].forEach(c => add({ kind: 'change', chords: c, group: 'Open 7th chords' }));
    ['Cmaj7', 'Fmaj7', 'Amaj7', 'Dmaj7', 'Am7', 'Em7', 'Dm7'].forEach(c => add({ kind: 'single', chords: [c], group: 'Open 7th chords' }));
    ['Asus4', 'Dsus4', 'Esus4', 'Asus2', 'Dsus2', 'Cadd9'].forEach(c => add({ kind: 'single', chords: [c], group: 'Sus and add chords' }));
    [['G', 'C', 'D', 'G'], ['A', 'D', 'E', 'A'], ['E', 'A', 'B7', 'E'], ['C', 'Am', 'Dm', 'G'], ['G', 'Em', 'C', 'D'], ['Am', 'Dm', 'E7', 'Am'], ['Em', 'C', 'G', 'D'], ['D', 'G', 'A', 'D']].forEach(c => add({ kind: 'prog', chords: c, group: 'Open chord progressions' }));
    CIRCLE.forEach(pc => [6, 5].forEach(s => add({ kind: 'power', chords: [nm(pc, [5, 10, 3, 8, 1].includes(pc)) + '5'], str: s, group: 'Power chords' })));
    add({ kind: 'single', chords: ['F'], pref: 'E', group: 'First barre chords' }); add({ kind: 'single', chords: ['Bm'], pref: 'A', group: 'First barre chords' });
    const fam = (q, shape, group) => CIRCLE.forEach(pc => { const name = nm(pc, [5, 10, 3, 8, 1].includes(pc)) + q; if (voicings(name).some(v => v.shape === shape)) add({ kind: 'single', chords: [name], pref: shape, group }); });
    fam('', 'E', 'Barre chords (E shape)'); fam('m', 'E', 'Barre chords (E shape)'); fam('', 'A', 'Barre chords (A shape)'); fam('m', 'A', 'Barre chords (A shape)');
    fam('7', 'E', '7th barre chords'); fam('m7', 'E', '7th barre chords'); fam('7', 'A', '7th barre chords'); fam('m7', 'A', '7th barre chords');
    const tri = []; [1, 2].forEach(top => CIRCLE.forEach(pc => [false, true].forEach(minor => [0, 1, 2].forEach(inv => tri.push({ kind: 'triad', root: pc, minor, inv, top, chords: [nm(pc, [5, 10, 3, 8, 1].includes(pc)) + (minor ? 'm' : '')], group: top === 1 ? 'Triads on strings 3-2-1' : 'Triads on strings 4-3-2' })))));
    const ext = []; [['maj7', 'A'], ['maj7', 'E'], ['sus4', 'A'], ['sus4', 'E'], ['9', 'A'], ['9', 'E'], ['m7b5', 'A'], ['dim7', 'A'], ['6', 'A'], ['m9', 'A'], ['13', 'A'], ['add9', 'A'], ['', 'D'], ['m', 'D'], ['7', 'D'], ['m7', 'D']].forEach(([q, sh]) => CIRCLE.forEach(pc => { const name = nm(pc, [5, 10, 3, 8, 1].includes(pc)) + q; if (voicings(name).some(v => v.shape === sh)) ext.push({ kind: 'single', chords: [name], pref: sh, group: q === '' || q === 'm' || /^7$|^m7$/.test(q) && sh === 'D' ? 'D-shape chords' : 'Extended chords' }); }));
    const progs = []; CIRCLE.forEach(pc => { const f = [5, 10, 3, 8, 1].includes(pc); progs.push({ kind: 'prog', chords: [nm(pc, f), nm(pc + 5, f), nm(pc + 7, f), nm(pc, f)], barre: true, group: 'Barre chord progressions' }); progs.push({ kind: 'prog', chords: [nm(pc + 2, f) + 'm7', nm(pc + 7, f) + '7', nm(pc, f) + 'maj7', nm(pc, f) + 'maj7'], barre: true, group: 'Jazz ii–V–I' }); const fm = [2, 7, 0, 5, 10, 3, 8].includes(pc); progs.push({ kind: 'prog', chords: [nm(pc, fm) + 'm', nm(pc + 5, fm) + 'm', nm(pc + 7, fm) + '7', nm(pc, fm) + 'm'], barre: true, group: 'Minor progressions (i–iv–V7)' }); });
    // interleave the big groups so the course keeps moving
    let i = 0; while (L.length < 500 && (tri.length || ext.length || progs.length)) { const src = [ext, tri, ext, progs][i++ % 4]; if (src.length) L.push(src.shift()); else { const any = [ext, tri, progs].find(a => a.length); if (any) L.push(any.shift()); } }
    return L.slice(0, 500);
  }
  function lessonVoicing(it, name, near) {
    if (it.kind === 'power') { const c = chordOf(name); const ps = powerShape(c.root, it.str === 6 ? (mod(c.root - 40, 12) > 9 ? mod(c.root - 40, 12) - 12 + 12 : mod(c.root - 40, 12)) : mod(c.root - 45, 12)); return { shape: 'power', notes: ps.filter(n => n.s <= it.str), base: ps[0].f }; }
    if (it.kind === 'triad') { const c = chordOf(name); const t = triadShape(c.root, c.iv.includes(3) && !c.iv.includes(4), it.inv, it.top, near || 7); return t ? { shape: 'triad', notes: t, base: Math.min(...t.map(n => n.f)) } : bestVoicing(name, near); }
    return bestVoicing(name, near == null ? (it.barre ? 5 : 2) : near, it.pref) || bestVoicing(name, 5);
  }
  const chordLessons = {
    id: 'chords', name: 'Chord lessons', short: 'Chords', prefix: 'CHD', lesson: true,
    items() {
      const cat = chordCatalog(); this._cat = cat;
      return cat.map((it, n) => {
        const lvl = n < 60 ? 0 : n < 260 ? 1 : 2, s = lessonStyles.acoustic[n % lessonStyles.acoustic.length];
        let title;
        if (it.kind === 'single') { const v = lessonVoicing(it, it.chords[0]); const c = chordOf(it.chords[0]); title = `${it.chords[0]} ${QNAME[c.q] || c.q} (${v && v.shape === 'open' ? 'open' : v ? v.shape + ' shape, fret ' + v.base : ''})`; }
        else if (it.kind === 'change') title = `Changing ${it.chords[0]} to ${it.chords[1]}`;
        else if (it.kind === 'prog') title = `${it.chords.slice(0, it.chords[3] === it.chords[0] ? 3 : 4).join(' – ')}${it.barre ? ' with barre chords' : ''}`;
        else if (it.kind === 'power') title = `${it.chords[0]} power chord, root on the ${it.str === 6 ? 'low E' : 'A'} string`;
        else title = `${it.chords[0]} triad, ${['root position', '1st inversion', '2nd inversion'][it.inv]} (strings ${it.top === 1 ? '3-2-1' : '4-3-2'})`;
        return { n, title, key: it.chords[0], style: STYLES[s].name, level: LEVELS[lvl], tags: [it.group, LEVELS[lvl]], p: { n, s, lvl } };
      });
    },
    build(m) {
      if (!this._cat) this._cat = chordCatalog();
      const it = this._cat[m.p.n], { s, lvl } = m.p, st = STYLES[s], mi = meterInfo(st), B = mi.steps, r = rng(m.n * 61 + 4);
      const first = chordOf(it.chords[0]), tonic = first.root, minor = /^m(?!aj)/.test(first.q);
      let comp = null;
      if (it.kind === 'single' || it.kind === 'power' || it.kind === 'triad') {
        const q = first.q, cq = it.kind === 'power' ? '5' : /sus|add9/.test(q) ? '' : /dim/.test(q) ? '' : /m7b5/.test(q) ? '7' : q === 'm' ? 'm' : q;
        const croot = /sus/.test(q) ? tonic : /dim7?$/.test(q) ? tonic + 1 : /m7b5/.test(q) ? tonic + 5 : tonic + 5;
        comp = nm(croot, [5, 10, 3, 8, 1].includes(mod(croot, 12))) + cq;
      }
      const cycle = it.kind === 'change' || it.kind === 'prog' ? it.chords : [it.chords[0]];
      const vcache3 = {}; let near = null;
      const V = name => { if (!vcache3[name]) { vcache3[name] = lessonVoicing(it, name, near); if (near == null && vcache3[name]) near = vcache3[name].notes.reduce((a, n) => a + n.f, 0) / vcache3[name].notes.length + .01; } return vcache3[name]; };
      cycle.forEach(V); if (comp) V(comp);
      const shp = name => { const v = V(name); return v ? v.notes.map(n => ({ s: n.s, f: n.f, label: n.deg, root: n.deg === 'R' })) : null; };
      const pats = it.kind === 'power' ? ['P.P.P.P.P.P.P.P.', 'P.P.PPP.P.P.PPP.', 'PPPPP.P.PPPPP.P.'] : it.kind === 'triad' ? ['S...S...S...S...', 'S.S.S.S.S.S.S.S.', 'S..S..S.S..S..S.'] : ['D...D...D...D...', 'D...D.U.D.U.D.U.', 'D..D..D.U.UD.U..'];
      let pat = pats[lvl]; if (B !== 16) pat = B === 12 ? (lvl ? 'D...D.U.D.U.' : 'D...D...D...') : pat.slice(0, B);
      const strum = (name, bar) => { const v = V(name); if (!v) return []; const out = []; const L = pat.length, k = B / L;
        for (let i = 0; i < L; i++) { const tok = pat[i]; if (tok === '.' || tok === '-') continue; let e = i + 1; while (e < L && pat[e] === '.') e++; const t = bar * B + i * k, d = Math.max(1, (e - i) * k);
          const ns = tok === 'U' ? v.notes.slice(-4).reverse() : v.notes; ns.forEach((n, j) => out.push({ t, d, s: n.s, f: n.f, pitch: n.pitch, vel: tok === 'U' ? .5 : .72, fx: tok === 'P' ? { pm: true } : undefined, off: j })); }
        return out; };
      const fixStrum = notes => notes.map(n => Object.assign({}, n, { t: n.t, fx: n.fx }));
      const steps = [], add = x => steps.push(x), X = it.chords[0];
      const v0 = V(X), arp = v0 ? v0.notes.map((n, i) => ({ t: i * 2, d: Math.max(2, (v0.notes.length - i) * 2 + 4), s: n.s, f: n.f, pitch: n.pitch })) : [];
      const sustain = v0 ? v0.notes.map((n, j) => ({ t: B, d: B, s: n.s, f: n.f, pitch: n.pitch, vel: .7 })) : [];
      const chordAt = {}; let g = 0;
      const put = (x, chords) => { chords.forEach((c, j) => chordAt[g + j] = c); add(x); g += x.bars; };
      const shapeDesc = v0 ? (v0.shape === 'open' ? 'open shape' : v0.shape === 'power' ? `power chord at fret ${v0.base}` : v0.shape === 'triad' ? `triad at fret ${v0.base}` : `${v0.shape}-shape barre at fret ${v0.base}`) : '';
      put({ name: 'The shape', cue: 'WATCH & LISTEN', note: `${X}: ${shapeDesc}. Notes: ${v0 ? v0.notes.map(n => n.deg).join(' ') : ''}`, bars: 2, notes: arp.concat(sustain), shape: () => shp(X) }, [X, X]);
      const along = cycle.length > 1 ? fill(cycle, 4) : [X, X, X, X];
      put({ name: 'Strum along', cue: 'WATCH & LISTEN', note: `Strum pattern: ${pat.replace(/\./g, '·')}`, bars: 4, notes: [].concat(...along.map((c, b) => strum(c, b))), shape: j => shp(along[j]) }, along);
      put({ name: 'Your turn', cue: 'YOUR TURN', note: 'Strum along with the band', bars: 4, you: true, shape: j => shp(along[j]) }, along);
      if (comp) {
        const ch = [X, comp, X, comp];
        put({ name: `Change to ${comp}`, cue: 'WATCH & LISTEN', note: `Switch between ${X} and ${comp} every bar`, bars: 4, notes: [].concat(...ch.map((c, b) => strum(c, b))), shape: j => shp(ch[j]) }, ch);
        put({ name: 'Your turn: changes', cue: 'YOUR TURN', note: `${X} and ${comp}: keep your strumming hand moving`, bars: 4, you: true, shape: j => shp(ch[j]) }, ch);
      } else {
        const ch = fill(cycle, 8);
        put({ name: 'Your turn: full progression', cue: 'YOUR TURN', note: `Play ${cycle.join(' – ')} round and round`, bars: 8, you: true, shape: j => shp(ch[j]) }, ch);
      }
      const fr = comp ? [X, X, comp, X] : fill(cycle, 4);
      put({ name: 'Free strum', cue: 'YOUR TURN', note: 'Your own strum pattern', bars: 4, you: true, shape: j => shp(fr[j]) }, fr);
      put({ name: 'Ending', cue: 'WATCH & LISTEN', note: `End on ${X} and let it ring`, bars: 1, notes: v0 ? v0.notes.map((n, j) => ({ t: 0, d: B, s: n.s, f: n.f, pitch: n.pitch, vel: .75 })) : [], shape: () => shp(X), end: true }, [X]);
      // strum offsets (low to high)
      steps.forEach(x => (x.notes || []).forEach(n => { if (n.off) n.t += 0; }));
      void fixStrum; void r;
      const bpm = Math.round(st.bpm[0] * [.85, .95, 1.05][lvl]);
      const lesson = { kind: 'Chord lesson', title: m.title, summary: `${it.group}: ${it.chords.join(', ')}. ${LEVELS[lvl]}, ${st.name.toLowerCase()} feel at ${bpm} BPM.`, steps: steps.map(x => `${x.name}: ${x.note}`),
        tips: [QTIP[first.q] || (it.kind === 'power' ? 'Root and 5th (plus the octave): no 3rd, so it works for major and minor. Palm-mute near the bridge for chug.' : 'Listen for every string to ring clearly.'), v0 && v0.shape === 'E' ? `Barre fret ${v0.base} with your first finger; the root is on the low E string.` : v0 && v0.shape === 'A' ? `Barre fret ${v0.base}; the root is on the A string, and the low E string is muted.` : v0 && v0.shape === 'D' ? 'The root is on the D string; play only the top four strings.' : v0 && v0.shape === 'triad' ? 'Three notes on the top strings: root position has the root lowest, 1st inversion the 3rd, 2nd inversion the 5th.' : 'Strings without a dot are muted or not played.', 'Labels show the role of each note: R root, 3/♭3 third, 5 fifth, 7/♭7 seventh.'] };
      const chordsAt = gi => [chordAt[gi] || X];
      const steps2 = steps.map(x => Object.assign({}, x, { notes: (x.notes || []).map(n => Object.assign({}, n, { t: n.t + (n.off ? n.off * .06 : 0) })) }));
      return buildLesson({ title: m.title, tonic: mod(tonic, 12), minor, style: s, bpm, seed: m.n + 13, steps: steps2, chordsAt, lesson, meta: m, leadProgram: it.kind === 'power' ? 29 : 25, scaleText: `${it.chords.join('  ·  ')}  ·  ${it.group.toUpperCase()}`, noComp: true });
    }
  };


  // =====================================================================================
  // 8. Melodic patterns through the scales
  // =====================================================================================
  const PATTERNS = [
    ['Groups of 3', [0, 1, 2], 0], ['Groups of 4', [0, 1, 2, 3], 0], ['Thirds', [0, 2], 0], ['1-2-3-1', [0, 1, 2, 0], 1], ['Descending groups of 3', [2, 1, 0], 1],
    ['Broken thirds (zigzag)', [0, 2, 1, 3], 1], ['Arpeggio 1-3-5', [0, 2, 4], 1], ['Fourths', [0, 3], 1], ['Groups of 5', [0, 1, 2, 3, 4], 1], ['1-2-3-5', [0, 1, 2, 4], 1],
    ['Descending groups of 4', [3, 2, 1, 0], 1], ['Arpeggio 1-3-5-3', [0, 2, 4, 2], 2], ['Sixths', [0, 5], 2], ['Groups of 6', [0, 1, 2, 3, 4, 5], 2], ['Neighbour turns (1-2-1-3)', [0, 1, 0, 2], 1],
    ['Up 2, back 1', [0, 1, 2, 1], 1], ['Seventh-chord arpeggio 1-3-5-7', [0, 2, 4, 6], 2], ['Skip and step (1-3-4)', [0, 2, 3], 2], ['Wide zigzag (1-4-2-5)', [0, 3, 1, 4], 2], ['Fives down (5-4-3-2-1)', [4, 3, 2, 1, 0], 2]
  ];
  const PAT_SCALES = ['minPent', 'majPent', 'ionian', 'aeolian', 'dorian', 'mixolydian', 'blues', 'harmMinor', 'phrygian', 'lydian', 'melMinor', 'phrygDom'];
  const PAT_STYLES = ['rock', 'pop', 'funk', 'lofi', 'reggae', 'bossa', 'metal', 'swing', 'cinematic', 'shuffle'];
  const patternLessons = {
    id: 'patterns', name: 'Melodic patterns', short: 'Patterns', prefix: 'PAT', lesson: true,
    items() {
      const out = [];
      for (let n = 0; n < 500; n++) {
        const pi = n % PATTERNS.length, round = Math.floor(n / PATTERNS.length), key = PAT_SCALES[(round + pi * 5) % PAT_SCALES.length], sc = SCALES[key];
        const np = (sc.base ? SCALES[sc.base] : sc).iv.length, pos = (round + pi) % np, keys = sc.minor ? SC_KEYS.minor : SC_KEYS.major, tonic = keys[(round * 3 + pi) % keys.length];
        const lvl = Math.min(2, PATTERNS[pi][2] + (round > 16 ? 1 : 0)), s = PAT_STYLES[(n * 7 + round) % PAT_STYLES.length], shp = scaleShape(tonic, key, pos);
        out.push({ n, title: `${PATTERNS[pi][0]}: ${nm(tonic, flatsFor(tonic, !!sc.minor))} ${sc.name}, ${shp.posName}`, key: keyLabel(tonic, !!sc.minor), style: STYLES[s].name, level: LEVELS[lvl], tags: [PATTERNS[pi][0], sc.name, LEVELS[lvl]], p: { pi, key, pos, tonic, s, lvl } });
      }
      return out;
    },
    build(m) {
      const { pi, key, pos, tonic, s, lvl } = m.p, [pname, cell] = PATTERNS[pi], sc = SCALES[key], st = STYLES[s], mi = meterInfo(st), flats = flatsFor(tonic, !!sc.minor);
      const shp = scaleShape(tonic, key, pos), seq = shp.notes, full = shapeOf(seq), name = `${nm(tonic, flats)} ${sc.name}`;
      const back = SC_BACK[key] || SC_BACK.ionian, loop = prog(back[m.n % back.length], tonic, flats), L = loop.length;
      const span = Math.max(...cell), stepLen = lvl === 2 && mi.beat === 4 ? 1 : 2;
      const run = list => { const out = []; for (let i = 0; i + span < list.length; i++) cell.forEach(o => out.push(list[i + o])); out.push(list[list.length - 1]); return out; };
      const toNotes = list => list.map((n, i) => ({ t: i * stepLen, d: i === list.length - 1 ? mi.beat * 2 : stepLen, s: n.s, f: n.f, pitch: n.pitch }));
      const up = run(seq), down = run(seq.slice().reverse());
      const barsFor = list => Math.ceil((list.length * stepLen + mi.beat * 2) / mi.steps);
      const steps = [], add = x => steps.push(x);
      add({ name: 'The shape', cue: 'WATCH & LISTEN', note: `${name} · ${shp.posName}: frets ${shp.lo}–${shp.hi}`, bars: 2, notes: toNotes(seq.slice(0, Math.min(seq.length, mi.steps * 2 / 2))).map((n, i) => Object.assign(n, { d: i === Math.min(seq.length, mi.steps) - 1 ? 2 : n.d })), shape: () => full });
      add({ name: 'Pattern up', cue: 'WATCH & LISTEN', note: `${pname}, going up`, bars: barsFor(up), notes: toNotes(up), shape: () => full });
      add({ name: 'Your turn: up', cue: 'YOUR TURN', note: `${pname} up the shape, slow and even`, bars: barsFor(up), you: true, shape: () => full });
      add({ name: 'Pattern down', cue: 'WATCH & LISTEN', note: `${pname}, coming down`, bars: barsFor(down), notes: toNotes(down), shape: () => full });
      add({ name: 'Your turn: down', cue: 'YOUR TURN', note: `${pname} down the shape`, bars: barsFor(down), you: true, shape: () => full });
      add({ name: 'Use it in a solo', cue: 'YOUR TURN', note: `Improvise and drop in bits of the ${pname.toLowerCase()} pattern`, bars: L >= 8 ? L : 8, you: true, shape: () => full });
      const root = seq.find(n => n.deg === '1') || seq[0];
      add({ name: 'Ending', cue: 'WATCH & LISTEN', note: 'Finish on the root', bars: 1, notes: [{ t: 0, d: mi.steps, s: root.s, f: root.f, pitch: root.pitch }], shape: () => full, end: true });
      const bpm = Math.round(st.bpm[0] * [.8, .95, 1.08][lvl]);
      const lesson = { kind: 'Melodic pattern', title: m.title, summary: `${pname} through ${name}, ${shp.posName.toLowerCase()} (frets ${shp.lo}–${shp.hi}). ${LEVELS[lvl]}, ${st.name.toLowerCase()} groove at ${bpm} BPM.`, steps: steps.map(x => `${x.name}: ${x.note}`),
        tips: [`Pattern cell: ${cell.map(i => i + 1).join('-')} (scale steps), moved up one note at a time.`, 'Use strict alternate picking and a metronome feel: accent the first note of each group.', sc.tip] };
      return buildLesson({ title: m.title, tonic, minor: !!sc.minor, style: s, bpm, seed: m.n + 131, steps, chordsAt: g => loop[g % L], lesson, meta: m, leadProgram: /metal|rock|shuffle/.test(s) ? 29 : 27, scaleText: `${pname.toUpperCase()}  ·  ${name.toUpperCase()}  ·  ${shp.posName.toUpperCase()}` });
    }
  };


  // =====================================================================================
  // 9-18. Genre song packs (50 songs each)
  // =====================================================================================
  const GENRES = [
    { id: 'rock', name: 'Rock songs', short: 'Rock', prefix: 'ROK', styles: ['rock', 'bluesrock'], v: ['0:|7:|9:m|5:', '0:|10:|5:|0:', '9:m|5:|0:|7:', '0:|5:|0:|7:', '0:|0:|5:|7:'], c: ['5:|0:|7:|7:', '0:|7:|5:|5:', '5:|7:|9:m|7:'], b: ['9:m|5:|2:m|7:', '10:|5:|10:|7:'], keys: [4, 9, 2, 7, 0], words: [['Highway', 'Thunder', 'Engine', 'Neon', 'Riot', 'Wildfire', 'Midnight', 'Steel', 'Rebel', 'Diesel', 'Concrete', 'Radio'], ['Run', 'Heart', 'Road', 'Night', 'Machine', 'Fever', 'Dreams', 'Lights', 'Rider', 'Rain', 'Sky', 'Town']] },
    { id: 'pop', name: 'Pop songs', short: 'Pop', prefix: 'POP', styles: ['pop', 'disco'], v: ['0:|7:|9:m|5:', '9:m|5:|0:|7:', '0:|9:m|5:|7:', '5:|7:|4:m|9:m'], c: ['5:|0:|7:|9:m', '0:|7:|9:m|5:', '5:|7:|0:|0:'], b: ['2:m|5:|9:m|7:', '4:m|9:m|5:|7:'], keys: [0, 7, 2, 9, 5, 10], words: [['Golden', 'Paper', 'Summer', 'Electric', 'Sugar', 'Satellite', 'Velvet', 'Crystal', 'Starlight', 'Polaroid', 'Daydream', 'Ocean'], ['Hearts', 'Skies', 'Kiss', 'Waves', 'Glow', 'Heartbeat', 'Weekend', 'Party', 'Promise', 'Echo', 'Love', 'Avenue']] },
    { id: 'funk', name: 'Funk & soul grooves', short: 'Funk', prefix: 'FNK', styles: ['funk', 'disco', 'lofi'], v: ['0:m7|5:7', '0:9|5:9', '2:m7|7:9', '0:m7|0:m7|5:m7|10:7', '0:7|0:7|5:7|5:7'], c: ['5:9|5:9|0:9|0:9', '8:maj7|7:7|0:m7|0:m7', '5:m7|10:7|0:maj7|0:maj7'], b: ['3:maj7|2:m7|5:7|7:9', '8:7|7:7|0:m7|7:7'], keys: [4, 9, 2, 0, 7], words: [['Slick', 'Mighty', 'Hot', 'Smooth', 'Uptown', 'Chicken', 'Rubber', 'Groovy', 'Diamond', 'Cosmic', 'Soul', 'Boogie'], ['Strut', 'Shuffle', 'Slide', 'Thang', 'Machine', 'Train', 'Pocket', 'Stomp', 'Groove', 'Juice', 'Funk', 'Fever']] },
    { id: 'reggae', name: 'Reggae riddims', short: 'Reggae', prefix: 'REG', styles: ['reggae'], v: ['0:|5:|7:|5:', '0:|9:m|5:|7:', '2:m|7:', '0:m|5:m', '0:|5:'], c: ['5:|0:|7:|0:', '5:|7:|0:|9:m', '0:m|10:|8:|7:'], b: ['9:m|5:|0:|7:', '5:|5:|7:|7:'], keys: [7, 2, 9, 0, 4], words: [['Island', 'Sunny', 'Roots', 'Easy', 'Kingston', 'Dub', 'Natural', 'Rising', 'Positive', 'Mystic', 'Coconut', 'Harbour'], ['Riddim', 'Skank', 'Vibes', 'Sunset', 'Rock', 'Steppa', 'Tide', 'Breeze', 'Morning', 'Shore', 'Groove', 'Dance']] },
    { id: 'metal', name: 'Metal riffs', short: 'Metal', prefix: 'MTL', styles: ['metal'], v: ['0:5|8:5|10:5|0:5', '0:5|1:5|0:5|1:5', '0:5|5:5|8:5|7:5', '0:5|0:5|3:5|1:5'], c: ['8:5|10:5|0:5|0:5', '0:5|8:5|3:5|10:5', '5:5|8:5|7:5|7:5'], b: ['1:5|0:5|1:5|3:5', '6:5|5:5|3:5|1:5'], keys: [4, 2, 9, 11, 7], words: [['Iron', 'Black', 'Blood', 'Shadow', 'Storm', 'Doom', 'Venom', 'Obsidian', 'Burning', 'Frozen', 'Hollow', 'Raven'], ['Crown', 'Throne', 'Fury', 'Abyss', 'Legion', 'Requiem', 'Inferno', 'Titan', 'Oath', 'Blade', 'Tide', 'Eclipse']] },
    { id: 'country', name: 'Country songs', short: 'Country', prefix: 'CTY', styles: ['country', 'waltz', 'bg2step'], v: ['0:|5:|7:|0:', '0:|0:|5:|7:', '0:|9:m|5:|7:', '0:|4:7|5:|0:'], c: ['5:|0:|7:|0:', '5:|5:|0:|7:', '0:|7:|5:|0:'], b: ['9:m|5:|0:|7:', '2:7|2:7|7:|7:'], keys: [7, 9, 2, 0, 4], words: [['Dusty', 'Whiskey', 'Tennessee', 'Cotton', 'Pickup', 'Honky-tonk', 'Prairie', 'Rodeo', 'Sweet', 'Lonesome', 'Gravel', 'Back-road'], ['Boots', 'Sunday', 'Bluebonnet', 'Highway', 'Porch', 'Saddle', 'Rain', 'Jukebox', 'Heartache', 'Wagon', 'Creek', 'Ribbon']] },
    { id: 'latin', name: 'Latin & bossa', short: 'Latin', prefix: 'LAT', styles: ['bossa', 'latin', 'rumba'], v: ['2:m7|7:7|0:maj7|0:maj7', '0:m7|5:m7|7:7|0:m7', '0:maj7|2:7|2:m7|7:7', '0:m|5:m|7:7|0:m'], c: ['5:maj7|5:m6|0:maj7|9:7', '8:maj7|7:7|0:m7|0:m7', '4:m7|9:7|2:m7|7:7'], b: ['11:m7b5|4:7|9:m7|9:m7', '3:maj7|2:m7b5|7:7|0:m7'], keys: [0, 2, 5, 7, 9], words: [['Copacabana', 'Morena', 'Brisa', 'Sol', 'Luna', 'Rio', 'Havana', 'Corazón', 'Samba', 'Noche', 'Playa', 'Cielo'], ['Azul', 'Dorada', 'del Mar', 'Bonita', 'de Verano', 'Suave', 'Tropical', 'Lenta', 'del Sur', 'de Oro', 'Morena', 'Nova']] },
    { id: 'lofi', name: 'Lo-fi & chill', short: 'Lo-fi', prefix: 'LOF', styles: ['lofi', 'jballad', 'coolbrush'], v: ['5:maj7|4:m7|9:m7|9:m7', '2:m7|7:7|0:maj7|9:m7', '0:maj7|5:maj7', '9:m7|2:m7|5:maj7|7:7'], c: ['5:maj7|7:7|4:m7|9:m7', '2:m9|7:13|0:maj9|0:maj9', '0:maj7|9:m7|2:m7|7:7'], b: ['3:maj7|8:maj7|2:m7|7:7', '4:m7|9:7|2:m7|7:7'], keys: [0, 5, 10, 3, 7], words: [['Rainy', 'Sleepy', 'Late', 'Cozy', 'Faded', 'Warm', 'Dusty', 'Soft', 'Hazy', 'Window', 'Midnight', 'Paper'], ['Tapes', 'Coffee', 'Bus Ride', 'Study', 'Sunday', 'Rooftop', 'Notebook', 'Streetlights', 'Daydream', 'Records', 'Snowfall', 'Polaroids']] },
    { id: 'cinematic', name: 'Cinematic & epic', short: 'Cinematic', prefix: 'CIN', styles: ['cinematic', 'spballad', 'waltz'], v: ['0:m|8:|3:|10:', '0:m|8:|5:m|7:', '0:m|10:|8:|10:', '0:m|3:|10:|5:m'], c: ['8:|3:|10:|0:m', '5:m|8:|3:|7:7', '8:|10:|3:|3:'], b: ['1:|0:m|1:|7:', '5:m|5:m|8:|7:'], keys: [2, 9, 4, 0, 7], words: [['Last', 'Ancient', 'Silent', 'Rising', 'Northern', 'Fallen', 'Eternal', 'Distant', 'Hidden', 'Final', 'Crimson', 'Endless'], ['Kingdom', 'Voyage', 'Horizon', 'Citadel', 'Legend', 'Empire', 'Frontier', 'Requiem', 'Odyssey', 'Dawn', 'Exodus', 'Summit']] },
    { id: 'synthwave', name: '80s synthwave', short: 'Synthwave', prefix: 'SYN', styles: ['synthwave', 'disco'], v: ['9:m|5:|0:|7:', '0:m|8:|3:|10:', '0:m|10:|8:|10:', '5:|7:|9:m|9:m'], c: ['5:|7:|0:|9:m', '8:|10:|0:m|0:m', '3:|10:|8:|7:'], b: ['2:m|4:m|5:|7:', '8:|3:|10:|7:'], keys: [9, 4, 2, 11, 6], words: [['Neon', 'Chrome', 'Midnight', 'Laser', 'Turbo', 'Pixel', 'Electric', 'Vapor', 'Night', 'Ultra', 'Digital', 'Magenta'], ['Drive', 'Skyline', 'Arcade', 'Sunset', 'Highway', 'Runner', 'Grid', 'Horizon', 'Cassette', 'Dreams', 'Boulevard', 'Mirage']] }
  ];
  function genreCat(G) {
    return {
      id: G.id, name: G.name, short: G.short, prefix: G.prefix,
      items() {
        const T = titleMaker(G.prefix.charCodeAt(0) * 97 + G.prefix.charCodeAt(2), [r => `${pick(r, G.words[0])} ${pick(r, G.words[1])}`, r => `The ${pick(r, G.words[0])} ${pick(r, G.words[1])}`]), out = [];
        for (let n = 0; n < 50; n++) {
          const v = n % G.v.length, s = G.styles[(n + Math.floor(n / G.v.length)) % G.styles.length], tonic = G.keys[(n * 2 + Math.floor(n / 5)) % G.keys.length], minor = /^0:m(?!aj)|^0:5/.test(G.v[v]);
          out.push({ n, title: T(), key: keyLabel(tonic, minor), style: STYLES[s].name, tags: [G.short], p: { v, s, tonic, minor, c: (n * 3 + 1) % G.c.length, b: n % G.b.length, form: (n >> 1) % AND_FORMS.length } });
        }
        return out;
      },
      build(m) {
        const { v, s, tonic, minor, c, b, form } = m.p, flats = flatsFor(tonic, minor), st = STYLES[s], r = rng(m.n * 29 + G.prefix.length + G.id.length * 7);
        const V = prog(G.v[v], tonic, flats), C = prog(G.c[c], tonic, flats), Bp = prog(G.b[b], tonic, flats);
        const keyPcs = (minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).map(i => mod(tonic + i, 12));
        const shape = scaleShape(tonic, minor ? 'minPent' : 'majPent', 0), tonicName = nm(tonic, flats) + (minor ? 'm' : '');
        const sections = AND_FORMS[form].map(([name, len, which, kind]) => {
          const src = which === 'V' ? V : which === 'C' ? C : Bp; let bars = fill(src, len);
          if (kind === 'outro') bars = bars.slice(0, len - 1).concat([[G.id === 'metal' ? nm(tonic, flats) + '5' : tonicName]]);
          const sec = { name: name.replace('Theme', 'Riff'), bars, light: kind === 'intro', end: kind === 'outro' };
          if (kind === 'you') { sec.you = true; sec.youNote = `Your solo: ${nm(tonic, flats)} ${minor ? 'minor' : 'major'} pentatonic around fret ${shape.lo}`; sec.shape = shapeOf(shape.notes); }
          else if (kind !== 'intro') sec.plan = pentPlan(0, len, which, which === 'C' ? 'ABAC' : 'AABA', true);
          if (which === 'C') sec.lift = 5;
          return sec;
        });
        return buildSong({ title: m.title, tonic, minor, style: s, bpm: tempoFor(st, r), seed: m.n * 3 + G.id.length * 101, sections, range: [55, 74], density: st.bpm[0] > 130 ? .35 : .55,
          harm: ch => { const h = chordScalePcs(ch, keyPcs); const cc = chordOf(ch); if (cc && cc.q === '5') h.tones = [cc.root, mod(cc.root + 7, 12)]; if (cc && /^m?$|^5$/.test(cc.q)) h.scale = keyPcs; return h; },
          scaleText: `${nm(tonic, flats)} ${minor ? 'MINOR' : 'MAJOR'} PENTATONIC  ·  ${keyLabel(tonic, minor).toUpperCase()}  ·  ${G.short.toUpperCase()}`, meta: m });
      }
    };
  }


  // =====================================================================================
  // user progressions: chord names or Roman numerals per bar -> full song
  // =====================================================================================
  const ROMAN = { I: 0, II: 2, III: 4, IV: 5, V: 7, VI: 9, VII: 11 };
  function chordName(tok, tonic, flats) {
    tok = String(tok).trim(); if (!tok) return null;
    if (VP.parseChord(tok.split('/')[0])) return tok;
    const m = /^([b#♭♯]?)(VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)(.*)$/.exec(tok); if (!m) return null;
    const lower = m[2] === m[2].toLowerCase(); let q = m[3].replace('ø', 'm7b5').replace('°7', 'dim7').replace('°', 'dim').replace('+', 'aug');
    const deg = ROMAN[m[2].toUpperCase()] + (/[b♭]/.test(m[1]) ? -1 : /[#♯]/.test(m[1]) ? 1 : 0);
    if (lower && !/^(m7b5|dim|dim7)/.test(q)) q = 'm' + q.replace(/^m/, '');
    const name = nm(tonic + deg, flats) + q; return VP.parseChord(name) ? name : null;
  }
  function diatonic(tonic, minor) {
    const flats = flatsFor(tonic, minor), deg = minor ? [[0, 'm'], [2, 'dim'], [3, ''], [5, 'm'], [7, 'm'], [8, ''], [10, ''], [7, '7']] : [[0, ''], [2, 'm'], [4, 'm'], [5, ''], [7, ''], [9, 'm'], [11, 'dim'], [7, '7']];
    const rn = minor ? ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII', 'V7'] : ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°', 'V7'];
    return deg.map(([d, q], i) => ({ name: nm(tonic + d, flats) + q, roman: rn[i] }));
  }
  const PRESETS = {
    'Andalusian (i–♭VII–♭VI–V)': { minor: true, verse: 'i|bVII|bVI|V', chorus: 'bVI|bVII|i|i' },
    'Pop (I–V–vi–IV)': { minor: false, verse: 'I|V|vi|IV', chorus: 'IV|I|V|vi' },
    'Doo-wop (I–vi–IV–V)': { minor: false, verse: 'I|vi|IV|V', chorus: 'IV|V|I|I' },
    '12-bar blues': { minor: false, verse: 'I7|I7|I7|I7|IV7|IV7|I7|I7|V7|IV7|I7|V7', chorus: null },
    'Jazz ii–V–I': { minor: false, verse: 'ii7|V7|Imaj7|Imaj7', chorus: 'iii7 VI7|ii7 V7|Imaj7|Imaj7' },
    'Pachelbel (I–V–vi–iii–IV–I–IV–V)': { minor: false, verse: 'I|V|vi|iii|IV|I|IV|V', chorus: null },
    'Minor (i–iv–v)': { minor: true, verse: 'i|iv|v|i', chorus: 'bVI|bVII|i|i' },
    'Rock (I–♭VII–IV–I)': { minor: false, verse: 'I|bVII|IV|I', chorus: 'IV|V|I|I' }
  };
  function presetSpec(name, tonic, style) {
    const P = PRESETS[name], minor = P.minor, v = P.verse.split('|'), c = (P.chorus || P.verse).split('|');
    const rep = (a, n) => Array.from({ length: n }, (_, i) => a[i % a.length]);
    const L = Math.max(8, v.length);
    return { title: name.replace(/ \(.*\)/, '') + ' jam', tonic, minor, style: style || (minor ? 'rumba' : 'pop'), bpm: 0, sections: [
      { name: 'Intro', kind: 'intro', bars: v.slice(-4) }, { name: 'Verse', kind: 'melody', bars: rep(v, L) }, { name: 'Chorus', kind: 'melody', bars: rep(c, L) },
      { name: 'Solo', kind: 'you', bars: rep(v, L) }, { name: 'Chorus 2', kind: 'melody', bars: rep(c, L) }, { name: 'Outro', kind: 'outro', bars: rep(v, 4) }] };
  }
  function customData(spec) {
    const tonic = mod(spec.tonic, 12), minor = !!spec.minor, flats = flatsFor(tonic, minor), st = STYLES[spec.style] || STYLES.pop;
    const keyPcs = (minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11]).map(i => mod(tonic + i, 12)), shape = scaleShape(tonic, minor ? 'minPent' : 'majPent', 0);
    const bad = [];
    const sections = spec.sections.filter(sec => sec.bars.length).map((sec, si) => {
      let bars = sec.bars.map((b, bi) => { const toks = String(b || '').split(/\s+/).filter(Boolean).slice(0, 4); const ch = toks.map(t => { const c = chordName(t, tonic, flats); if (!c) bad.push(`${sec.name} bar ${bi + 1}: "${t}"`); return c; }).filter(Boolean); return ch; });
      bars = bars.map((b, i) => b.length ? b : (i ? null : [nm(tonic, flats) + (minor ? 'm' : '')]));
      for (let i = 0; i < bars.length; i++) if (!bars[i]) bars[i] = [bars[i - 1][bars[i - 1].length - 1]];
      const out = { name: sec.name || `Section ${si + 1}`, bars, light: sec.kind === 'intro', end: sec.kind === 'outro' };
      if (sec.kind === 'you') { out.you = true; out.youNote = `Your solo: ${nm(tonic, flats)} ${minor ? 'minor' : 'major'} pentatonic around fret ${shape.lo}`; out.shape = shapeOf(shape.notes); }
      else if (sec.kind === 'melody' || sec.kind === 'outro') out.plan = pentPlan(0, bars.length, 's' + si % 3, si % 2 ? 'ABAC' : 'AABA', true);
      return out;
    });
    if (!sections.length) throw new Error('Add at least one bar with a chord.');
    const r = rng(spec.title.length * 31 + tonic);
    const d = buildSong({ title: spec.title || 'My progression', tonic, minor, style: spec.style in STYLES ? spec.style : 'pop', bpm: spec.bpm > 30 ? +spec.bpm : tempoFor(st, r), seed: (spec.seed || 7) + tonic, sections, range: [55, 74], density: .55,
      harm: ch => { const h = chordScalePcs(ch, keyPcs); const cc = chordOf(ch); if (cc && /^m?$/.test(cc.q)) h.scale = keyPcs; return h; },
      scaleText: `${keyLabel(tonic, minor).toUpperCase()}  ·  ${nm(tonic, flats)} ${minor ? 'MINOR' : 'MAJOR'} PENTATONIC  ·  ${(STYLES[spec.style] || st).name.toUpperCase()}`, meta: { title: spec.title, code: 'MY', name: spec.title, style: st.name, key: keyLabel(tonic, minor) } });
    d.warnings = bad; return d;
  }

  // =====================================================================================
  // registry
  // =====================================================================================
  const CATS = [andalusian, blues, bluegrass, jazz, ...GENRES.map(genreCat), scaleLessons, patternLessons, intervalLessons, chordLessons];
  const listCache = {};
  VP.LIB = {
    cats: CATS.map(c => ({ id: c.id, name: c.name, short: c.short, lesson: !!c.lesson })),
    list(id) {
      if (!listCache[id]) { const c = CATS.find(x => x.id === id), seen = new Map(); listCache[id] = c.items().map(m => { let t = m.title; if (seen.has(t)) { const alt = `${t} · ${m.style}${m.level ? ', ' + m.level.toLowerCase() : ''}`; t = seen.has(alt) ? `${alt} · ${m.key}` : alt; } seen.set(t, 1); m.title = t; return m; }).map(m => Object.assign(m, { cat: id, code: c.prefix + '-' + String(m.n + 1).padStart(3, '0'), name: c.prefix + '-' + String(m.n + 1).padStart(3, '0') + ' ' + m.title })); }
      return listCache[id];
    },
    canTranspose(id) { return id !== 'chords'; },
    data(id, n, opt) {
      const c = CATS.find(x => x.id === id); let m = this.list(id)[n];
      if (opt && opt.tonic != null && opt.tonic !== '' && m.p && m.p.tonic != null && id !== 'chords') { const minor = /minor/.test(m.key); m = Object.assign({}, m, { p: Object.assign({}, m.p, { tonic: +opt.tonic }), key: keyLabel(+opt.tonic, minor) }); }
      return c.build(m);
    },
    song(id, n, opt) { return VP.fromData(this.data(id, n, opt)); },
    customData, customSong(spec) { const d = customData(spec), s = VP.fromData(d); s.warnings = d.warnings; return s; },
    chordName, diatonic, presets: Object.keys(PRESETS), presetSpec,
    voicings, bestVoicing, scaleShape, triadShape, STYLES, SCALES
  };
})(typeof window !== 'undefined' ? window : globalThis);
