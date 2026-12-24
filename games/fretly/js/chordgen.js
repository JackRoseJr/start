/* Chord generator: any root + quality -> playable voicings (library shapes + movable E/A/D shapes) */
(function () {
  const STD = [40, 45, 50, 55, 59, 64];
  const SPELL = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  const Q = [
    { id: 'maj', sym: '', name: 'Major', iv: [0, 4, 7], lib: 'Major' },
    { id: 'min', sym: 'm', name: 'Minor', iv: [0, 3, 7], lib: 'Minor' },
    { id: '7', sym: '7', name: 'Dominant 7', iv: [0, 4, 7, 10], lib: 'Dominant 7' },
    { id: 'maj7', sym: 'maj7', name: 'Major 7', iv: [0, 4, 7, 11], lib: 'Major 7' },
    { id: 'm7', sym: 'm7', name: 'Minor 7', iv: [0, 3, 7, 10], lib: 'Minor 7' },
    { id: 'sus2', sym: 'sus2', name: 'Suspended 2', iv: [0, 2, 7], lib: 'Suspended 2' },
    { id: 'sus4', sym: 'sus4', name: 'Suspended 4', iv: [0, 5, 7], lib: 'Suspended 4' },
    { id: 'add9', sym: 'add9', name: 'Add 9', iv: [0, 2, 4, 7], lib: 'Add 9' },
    { id: '5', sym: '5', name: 'Power (5)', iv: [0, 7], lib: 'Power' },
    { id: '6', sym: '6', name: 'Major 6', iv: [0, 4, 7, 9] },
    { id: 'm6', sym: 'm6', name: 'Minor 6', iv: [0, 3, 7, 9] },
    { id: '9', sym: '9', name: 'Dominant 9', iv: [0, 2, 4, 7, 10] },
    { id: 'dim', sym: 'dim', name: 'Diminished', iv: [0, 3, 6] },
    { id: 'aug', sym: 'aug', name: 'Augmented', iv: [0, 4, 8] },
    { id: 'm7b5', sym: 'm7b5', name: 'Half-diminished (m7♭5)', iv: [0, 3, 6, 10] },
    { id: 'dim7', sym: 'dim7', name: 'Diminished 7', iv: [0, 3, 6, 9] },
    { id: 'mmaj7', sym: 'mMaj7', name: 'Minor-major 7', iv: [0, 3, 7, 11] },
    { id: '7sus4', sym: '7sus4', name: 'Dominant 7 suspended', iv: [0, 5, 7, 10] },
    { id: '69', sym: '69', name: 'Major 6 add 9', iv: [0, 2, 4, 7, 9] },
    { id: 'madd9', sym: 'madd9', name: 'Minor add 9', iv: [0, 2, 3, 7] },
    { id: 'maj9', sym: 'maj9', name: 'Major 9', iv: [0, 2, 4, 7, 11] },
    { id: 'm9', sym: 'm9', name: 'Minor 9', iv: [0, 2, 3, 7, 10] },
    { id: 'm11', sym: 'm11', name: 'Minor 11', iv: [0, 3, 5, 7, 10] },
    { id: '13', sym: '13', name: 'Dominant 13', iv: [0, 2, 4, 7, 9, 10] },
    { id: '7b9', sym: '7b9', name: 'Dominant 7 flat 9', iv: [0, 1, 4, 7, 10] },
    { id: '7s9', sym: '7#9', name: 'Dominant 7 sharp 9', iv: [0, 3, 4, 7, 10] },
    { id: '7s5', sym: '7#5', name: 'Augmented 7', iv: [0, 4, 8, 10] },
    { id: 'maj7s11', sym: 'maj7#11', name: 'Major 7 sharp 11', iv: [0, 4, 6, 7, 11] },
  ];
  const _ = null;
  // offsets from the root fret on the root string (low E = string index 0). null = muted.
  const SHAPES = {
    E: { rs: 0, q: {
      maj: [0, 2, 2, 1, 0, 0], min: [0, 2, 2, 0, 0, 0], 7: [0, 2, 0, 1, 0, 0], maj7: [0, _, 1, 1, 0, _], m7: [0, 2, 0, 0, 0, 0],
      sus2: [0, 2, 4, 4, _, _], sus4: [0, 2, 2, 2, 0, 0], add9: [0, 2, 4, 1, 0, 0], 5: [0, 2, 2, _, _, _], 6: [0, 2, 2, 1, 2, 0],
      m6: [0, 2, 2, 0, 2, 0], 9: [0, 2, 0, 1, 0, 2], dim: [0, 1, 2, 0, _, _], aug: [0, 3, 2, 1, 1, 0], m7b5: [0, 1, 0, 0, _, _],
      dim7: [0, _, -1, 0, -1, _], mmaj7: [0, 2, 1, 0, 0, 0], '7sus4': [0, 2, 0, 2, 0, 0], 69: [0, -1, -1, -1, 0, 0], maj9: [0, _, 1, 1, 0, 2], m9: [0, 2, 0, 0, 0, 2], m11: [0, _, 0, 0, -2, _], 13: [0, _, 0, 1, 2, _],
      '7b9': [0, 2, 0, 1, 0, 1], '7s9': [0, 2, 0, 1, 3, 3], '7s5': [0, _, 0, 1, 1, _], maj7s11: [0, _, 1, 1, -1, _] } },
    A: { rs: 1, q: {
      maj: [_, 0, 2, 2, 2, 0], min: [_, 0, 2, 2, 1, 0], 7: [_, 0, 2, 0, 2, 0], maj7: [_, 0, 2, 1, 2, 0], m7: [_, 0, 2, 0, 1, 0],
      sus2: [_, 0, 2, 2, 0, 0], sus4: [_, 0, 2, 2, 3, 0], add9: [_, 0, 2, 4, 2, 0], 5: [_, 0, 2, 2, _, _], 6: [_, 0, 2, 2, 2, 2],
      m6: [_, 0, 2, 2, 1, 2], 9: [_, 0, -1, 0, 0, 0], dim: [_, 0, 1, 2, 1, _], aug: [_, 0, 3, 2, 2, _], m7b5: [_, 0, 1, 0, 1, _],
      dim7: [_, 0, 1, -1, 1, _], mmaj7: [_, 0, 2, 1, 1, 0], '7sus4': [_, 0, 2, 0, 3, 0], 69: [_, 0, -1, -1, 0, 0], madd9: [_, 0, -2, _, 0, 0], maj9: [_, 0, -1, 1, 0, _], m9: [_, 0, -2, 0, 0, _], m11: [_, 0, 0, 0, 1, 0], 13: [_, 0, -1, 0, 0, 2],
      '7b9': [_, 0, -1, 0, -1, _], '7s9': [_, 0, -1, 0, 1, _], '7s5': [_, 0, -1, 0, _, 1], maj7s11: [_, 0, 1, 1, 2, _] } },
    D: { rs: 2, q: {
      maj: [_, _, 0, 2, 3, 2], min: [_, _, 0, 2, 3, 1], 7: [_, _, 0, 2, 1, 2], maj7: [_, _, 0, 2, 2, 2], m7: [_, _, 0, 2, 1, 1],
      sus2: [_, _, 0, 2, 3, 0], sus4: [_, _, 0, 2, 3, 3], 5: [_, _, 0, 2, 3, _], 6: [_, _, 0, 2, 0, 2], m6: [_, _, 0, 2, 0, 1],
      dim: [_, _, 0, 1, 3, 1], aug: [_, _, 0, 3, 3, 2], m7b5: [_, _, 0, 1, 1, 1] } },
  };

  function fingersFor(frets, barre) {
    const f = frets.map(() => 0);
    if (barre) for (let s = barre.from; s <= barre.to; s++) if (frets[s] === barre.fret) f[s] = 1;
    const rest = frets.map((x, s) => ({ x, s })).filter((o) => o.x > 0 && !f[o.s]).sort((a, b) => a.x - b.x || a.s - b.s);
    let n = barre ? 2 : 1;
    rest.forEach((o) => { f[o.s] = Math.min(4, n++); });
    return f;
  }

  const Gen = {
    Q, SPELL,
    q(id) { return Q.find((x) => x.id === id); },
    name(rootPc, qid, flats) { const r = flats === true ? Theory.FLAT_NAMES[rootPc] : flats === false ? Theory.NOTE_NAMES[rootPc] : SPELL[rootPc]; return r + Gen.q(qid).sym; },
    /** spelling for keys: flat keys use flats */
    keyFlats(rootPc, minor) { return minor ? [2, 7, 0, 5, 10, 3].includes(rootPc) : [5, 10, 3, 8, 1].includes(rootPc); },
    voicings(rootPc, qid) {
      const qd = Gen.q(qid);
      const pcs = new Set(qd.iv.map((i) => (rootPc + i) % 12));
      const out = []; const seen = new Set();
      const ok = (frets) => frets.every((f, s) => f < 0 || pcs.has((STD[s] + f) % 12)) && frets.some((f, s) => f >= 0 && (STD[s] + f) % 12 === rootPc);
      if (qd.lib) Chords.all.filter((c) => c.root === rootPc && c.type === qd.lib).forEach((c) => {
        const k = c.frets.join(','); if (seen.has(k)) return; seen.add(k);
        out.push(Object.assign({}, c, { src: c.cat === 'Barre' ? 'Barre shape' : c.cat === 'Power' ? 'Power chord' : 'Open shape', pos: c.frets.some((f) => f === 0) || !c.frets.some((f) => f > 0) ? 0 : Math.min(...c.frets.filter((f) => f > 0)) }));
      });
      Object.keys(SHAPES).forEach((key) => {
        const sh = SHAPES[key]; const t = sh.q[qid]; if (!t) return;
        const base = ((rootPc - STD[sh.rs]) % 12 + 12) % 12;
        [base, base + 12].forEach((r) => {
          const frets = t.map((o) => (o == null ? -1 : r + o));
          if (frets.some((f, s) => t[s] != null && f < 0)) return;
          const fr = frets.filter((f) => f > 0);
          if (!fr.length || Math.max(...fr) > 15 || Math.max(...fr) - Math.min(...fr) > 4) return;
          if (!ok(frets)) return;
          const k = frets.join(','); if (seen.has(k)) return; seen.add(k);
          const minF = Math.min(...fr);
          const onMin = frets.map((f, s) => (f === minF ? s : -1)).filter((s) => s >= 0);
          const barre = r > 0 && key !== 'D' && t[sh.rs] === 0 && onMin.length >= 2 && frets[sh.rs] === minF
            ? { fret: minF, from: onMin[0], to: onMin[onMin.length - 1] } : null;
          out.push({
            name: Gen.name(rootPc, qid), root: rootPc, type: qd.name, cat: 'Generated', frets, barre,
            fingers: fingersFor(frets, barre), src: `${key}-shape`, pos: r,
            tip: `Movable ${key}-shape: the root is on the ${['6th', '5th', '4th'][sh.rs]} string at fret ${r}. Slide it to change key.`,
          });
        });
      });
      out.sort((a, b) => (a.cat === 'Generated') - (b.cat === 'Generated') || a.pos - b.pos);
      return out;
    },
    best(rootPc, qid) { return Gen.voicings(rootPc, qid)[0]; },
    /** parse "F#m7", "Bb", "G/B" -> {root, suffix, bass, qid} */
    parse(txt) {
      const m = txt.trim().match(/^([A-Ga-g])([#b♯♭]?)([^/\s]*)(?:\/([A-Ga-g])([#b♯♭]?))?$/);
      if (!m) return null;
      const pcOf = (l, acc) => { let p = Theory.pcFromName(l.toUpperCase()); if (acc === '#' || acc === '♯') p++; if (acc === 'b' || acc === '♭') p--; return (p + 12) % 12; };
      const root = pcOf(m[1], m[2]);
      const suf = m[3];
      const map = { '': 'maj', M: 'maj', maj: 'maj', m: 'min', min: 'min', '-': 'min', 7: '7', dom7: '7', maj7: 'maj7', M7: 'maj7', 'Δ': 'maj7', 'Δ7': 'maj7', m7: 'm7', min7: 'm7', '-7': 'm7', sus2: 'sus2', sus4: 'sus4', sus: 'sus4', add9: 'add9', 5: '5', 6: '6', m6: 'm6', 9: '9', dim: 'dim', '°': 'dim', o: 'dim', aug: 'aug', '+': 'aug', m7b5: 'm7b5', 'ø': 'm7b5', 'ø7': 'm7b5',
        dim7: 'dim7', '°7': 'dim7', o7: 'dim7', mMaj7: 'mmaj7', mM7: 'mmaj7', '7sus4': '7sus4', '7sus': '7sus4', '9sus4': '7sus4', 69: '69', '6add9': '69', madd9: 'madd9', maj9: 'maj9', M9: 'maj9', m9: 'm9', min9: 'm9', m11: 'm11', 13: '13', '7b9': '7b9', '7#9': '7s9', '7#5': '7s5', aug7: '7s5', '+7': '7s5', 'maj7#11': 'maj7s11' };
      return { root, suffix: suf, qid: map[suf] || null, bass: m[4] ? pcOf(m[4], m[5]) : null, flat: m[2] === 'b' || m[2] === '♭' };
    },
  };
  window.ChordGen = Gen;
})();
