/* 500 more chord shapes: movable shapes placed at every fret where they are comfortable to play.
 * A shape is written low string to high string as offsets from the root's fret (x = don't play), then the fingers.
 * Chords.all stays the short starter library that lessons and quizzes draw on; these are Chords.more. */
(function () {
  const STD = [40, 45, 50, 55, 59, 64], ON = ['6th', '5th', '4th', '3rd'];
  // family: [id, name, symbol, notes from the root, what it sounds like, shapes: [root string (0 = low E), offsets, fingers]]
  const FAMILIES = [
    ['maj', 'Major', '', [0, 4, 7], 'Bright and settled.', [[0, '0 2 2 1 0 0', '134211'], [1, 'x 0 2 2 2 0', 'x12341'], [2, 'x x 0 2 3 2', 'xx1243']]],
    ['min', 'Minor', 'm', [0, 3, 7], 'Darker than major, by one note.', [[0, '0 2 2 0 0 0', '134111'], [1, 'x 0 2 2 1 0', 'x13421'], [2, 'x x 0 2 3 1', 'xx1342']]],
    ['7', 'Dominant 7', '7', [0, 4, 7, 10], 'Bluesy, and it wants to move on.', [[0, '0 2 0 1 0 0', '131211'], [1, 'x 0 2 0 2 0', 'x13141']]],
    ['maj7', 'Major 7', 'maj7', [0, 4, 7, 11], 'Soft and dreamy.', [[0, '0 x 1 1 0 x', '1x342x'], [1, 'x 0 2 1 2 0', 'x13241']]],
    ['m7', 'Minor 7', 'm7', [0, 3, 7, 10], 'Mellow, a minor chord with the edge taken off.', [[0, '0 2 0 0 0 0', '131111'], [1, 'x 0 2 0 1 0', 'x13121']]],
    ['sus', 'Suspended', '', null, '', [[0, '0 2 2 2 0 0', '123411', 'sus4', [0, 5, 7]], [1, 'x 0 2 2 3 0', 'x12341', 'sus4', [0, 5, 7]], [1, 'x 0 2 2 0 0', 'x13411', 'sus2', [0, 2, 7]]]],
    ['six', 'Sixths', '', null, '', [[0, '0 x -1 1 0 x', '2x143x', '6', [0, 4, 7, 9]], [1, 'x 0 2 2 2 2', 'x13333', '6', [0, 4, 7, 9]], [0, '0 x -1 0 0 x', '2x134x', 'm6', [0, 3, 7, 9]], [1, 'x 0 -2 -1 -2 0', 'x31214', 'm6', [0, 3, 7, 9]]]],
    ['9', 'Dominant 9', '9', [0, 2, 4, 7, 10], 'A dominant 7 with extra color. The sound of funk.', [[0, '0 2 0 1 0 2', '131214'], [1, 'x 0 -1 0 0 0', 'x21333']]],
    ['maj9', 'Major 9', 'maj9', [0, 2, 4, 7, 11], 'A major 7 with more air in it.', [[0, '0 x 1 1 0 2', '1x2314'], [1, 'x 0 -1 1 0 x', 'x2143x']]],
    ['m9', 'Minor 9', 'm9', [0, 2, 3, 7, 10], 'Smoky and late-night.', [[0, '0 2 0 0 0 2', '131114'], [1, 'x 0 -2 0 0 x', 'x2134x']]],
    ['add9', 'Added 9', '', null, '', [[1, 'x 0 -1 x 0 0', 'x21x34', 'add9', [0, 2, 4, 7]], [1, 'x 0 -2 x 0 0', 'x31x44', 'madd9', [0, 2, 3, 7]]]],
    ['7sus4', '7sus4', '7sus4', [0, 5, 7, 10], 'A dominant 7 that is still holding its breath.', [[0, '0 2 0 2 0 0', '131411'], [1, 'x 0 2 0 3 0', 'x13141']]],
    ['13', 'Dominant 13', '13', [0, 2, 4, 7, 9, 10], 'A rich, jazzy dominant.', [[0, '0 x 0 1 2 x', '1x234x'], [1, 'x 0 -1 0 0 2', 'x21334']]],
    ['7s9', '7♯9', '7#9', [0, 3, 4, 7, 10], 'Major and minor at once. Gritty.', [[1, 'x 0 -1 0 1 x', 'x2134x']]],
    ['dim7', 'Diminished 7', 'dim7', [0, 3, 6, 9], 'Pure tension. The same shape repeats every three frets.', [[0, '0 x -1 0 -1 x', '2x131x'], [1, 'x 0 1 -1 1 x', 'x2314x']]],
    ['m7b5', 'Half-diminished', 'm7b5', [0, 3, 6, 10], 'Uneasy, and usually on its way to a minor chord.', [[0, '0 x 0 0 -1 x', '2x341x'], [1, 'x 0 1 0 1 x', 'x1324x']]],
    ['aug', 'Augmented', 'aug', [0, 4, 8], 'Strange and stretched. The same shape repeats every four frets.', [[0, '0 x 2 1 1 x', '1x423x'], [1, 'x 0 -1 -2 -2 x', 'x3211x']]],
    ['slash', 'Slash chords', '', null, '', [
      [3, 'x 2 0 0 0 x', 'x3111x', '/3', [0, 4, 7], 4], [1, '0 0 2 2 2 0', '112341', '/5', [0, 4, 7], 7],
      [3, 'x 1 0 0 -1 x', 'x4231x', 'm/3', [0, 3, 7], 3], [1, '0 0 2 2 1 0', '113421', 'm/5', [0, 3, 7], 7]]],
    ['5', 'Power', '5', [0, 7], 'Two notes, no major or minor. Made for distortion.', [[0, '0 2 2 x x x', '134xxx'], [1, 'x 0 2 2 x x', 'x134xx']]],
  ];
  const SOUND = { sus4: 'Neither major nor minor. It leans toward the plain chord.', sus2: 'Open and airy.', 6: 'Sweet and old-fashioned.', m6: 'Minor with a bittersweet twist.', add9: 'A major chord with a sparkle on top.', madd9: 'Minor, but wistful.' };
  const TYPE = { sus4: 'Suspended 4', sus2: 'Suspended 2', 6: 'Major 6', m6: 'Minor 6', add9: 'Add 9', madd9: 'Minor add 9' };
  const nth = (n) => n + (n > 10 && n < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
  // C with a minor third is E flat, D with a major third is F sharp: follow the notes that make the chord what it is
  const flatNames = (root, iv) => {
    if (/b/.test(ChordGen.SPELL[root])) return true; if (/#/.test(ChordGen.SPELL[root])) return false;
    let n = 0; iv.forEach((i) => { if (Theory.NOTE_NAMES[(root + i) % 12].length > 1) n += [1, 3, 6, 10].includes(i) || (i === 5) || (i === 9 && iv.includes(6)) ? 1 : -1; }); return n > 0;
  };

  const seen = new Set(Chords.all.map((c) => c.frets.join())), names = new Set(Chords.all.map((c) => c.name));
  const groups = FAMILIES.map(([id, famName, famSym, famIv, famSound, shapes]) => {
    const list = [];
    for (let root = 0; root < 12; root++) {
      const made = shapes.map(([rs, off, fing, sym0, iv0, bass]) => {
        const iv = iv0 || famIv, o = off.split(' ').map((x) => (x === 'x' ? null : +x)), low = Math.min(...o.filter((x) => x != null));
        let r = (((root - STD[rs]) % 12) + 12) % 12; if (r + low < 0) r += 12; if (r + low === 0 && low < 0) r += 12; // no open strings in the middle of a closed shape
        const frets = o.map((x) => (x == null ? -1 : r + x)), top = Math.max(...frets); if (top > (id === 'dim7' ? 13 : 14) || seen.has(frets.join())) return null; // higher than this is hard to reach
        const open = frets.includes(0), min = Math.min(...frets.filter((f) => f > 0));
        let fingers = [...fing].map((c) => (c === 'x' ? 0 : +c)), barre = null;
        if (open) { let n = 1; fingers = frets.map(() => 0); frets.map((f, s) => ({ f, s })).filter((x) => x.f > 0).sort((a, b) => a.f - b.f || a.s - b.s).forEach((x) => { fingers[x.s] = Math.min(4, n++); }); }
        else { // any finger holding two or more strings at one fret lies flat
          for (let k = 1; k <= 4; k++) { const on = frets.map((f, s) => (fingers[s] === k ? s : -1)).filter((s) => s >= 0); if (on.length > 1) { const b = { fret: frets[on[0]], from: on[0], to: on[on.length - 1] }; if (!barre || k === 1) barre = b; } }
        }
        const rn = ChordGen.SPELL[root]; let sym = sym0 || famSym, name, type, sound, bn = '';
        if (bass) { const minor = sym0[0] === 'm', fl = flatNames(root, iv); bn = (fl ? Theory.FLAT_NAMES : Theory.NOTE_NAMES)[(root + bass) % 12]; name = rn + (minor ? 'm' : '') + '/' + bn; type = 'Slash chord'; sound = `${rn}${minor ? ' minor' : ' major'} with ${bn}, its ${bass === 7 ? 'fifth' : 'third'}, as the lowest note. Good for smooth bass lines.`; }
        else { name = rn + sym; type = TYPE[sym] || famName; sound = SOUND[sym] || famSound; }
        seen.add(frets.join());
        return { base: name, name, root, type, cat: famName, frets, fingers, barre, fam: id, flats: flatNames(root, iv), iv, pos: open ? 0 : min,
          tip: `${sound} ${open ? 'This one uses open strings.' : `The root is on the ${ON[rs]} string at fret ${r}, and the shape moves: slide it up or down to change key.`}` };
      }).filter(Boolean).sort((a, b) => a.pos - b.pos);
      made.forEach((c) => { if (names.has(c.name)) c.name = `${c.base} (${c.pos ? nth(c.pos) + ' fret' : 'open'})`; names.add(c.name); list.push(c); });
    }
    return { id, name: famName, list };
  });
  Chords.moreGroups = groups;
  Chords.more = [].concat(...groups.map((g) => g.list));
  const byName = Chords.byName; Chords.byName = (n) => byName(n) || Chords.more.find((c) => c.name === n);
})();
