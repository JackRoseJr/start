/* Chord library data + diagram renderer.
 * frets: low E to high e. -1 = muted, 0 = open. fingers: 0 = none, 1-4 = index..pinky. */
(function () {
  const STD = [40, 45, 50, 55, 59, 64];
  const C = (name, root, type, cat, frets, fingers, tip, barre) =>
    ({ name, root, type, cat, frets, fingers, tip, barre: barre || null });

  const CHORDS = [
    // Open major / minor
    C('C', 0, 'Major', 'Open', [-1, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0], 'Ring, middle and index fingers form a diagonal staircase. Skip the low E string.'),
    C('D', 2, 'Major', 'Open', [-1, -1, 0, 2, 3, 2], [0, 0, 0, 1, 3, 2], 'A small triangle on the top three strings. Only strum the thinnest four strings.'),
    C('E', 4, 'Major', 'Open', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0], 'All six strings ring. Great first chord: just three fingers.'),
    C('G', 7, 'Major', 'Open', [3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3], 'Reach for the low and high strings at once. All six strings ring.'),
    C('A', 9, 'Major', 'Open', [-1, 0, 2, 2, 2, 0], [0, 0, 1, 2, 3, 0], 'Three fingers in a row on fret 2. A tight squeeze, or use one finger flat.'),
    C('Am', 9, 'Minor', 'Open', [-1, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0], 'Same shape as E major, moved down one string set.'),
    C('Dm', 2, 'Minor', 'Open', [-1, -1, 0, 2, 3, 1], [0, 0, 0, 2, 3, 1], 'A sad-sounding cousin of D. Only the top four strings.'),
    C('Em', 4, 'Minor', 'Open', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0], 'The easiest chord on guitar: two fingers on the A and D strings.'),
    C('F (mini)', 5, 'Major', 'Open', [-1, -1, 3, 2, 1, 1], [0, 0, 3, 2, 1, 1], 'A beginner F. Index finger lies flat across the top two strings at fret 1.', { fret: 1, from: 4, to: 5 }),
    // 7th chords
    C('C7', 0, 'Dominant 7', '7ths', [-1, 3, 2, 3, 1, 0], [0, 3, 2, 4, 1, 0], 'Take C and add your pinky on the G string.'),
    C('D7', 2, 'Dominant 7', '7ths', [-1, -1, 0, 2, 1, 2], [0, 0, 0, 2, 1, 3], 'A compact triangle. It pulls strongly toward G.'),
    C('E7', 4, 'Dominant 7', '7ths', [0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0], 'Lift one finger off E major and you get this bluesy sound.'),
    C('G7', 7, 'Dominant 7', '7ths', [3, 2, 0, 0, 0, 1], [3, 2, 0, 0, 0, 1], 'Like G major but with the index finger on the thinnest string.'),
    C('A7', 9, 'Dominant 7', '7ths', [-1, 0, 2, 0, 2, 0], [0, 0, 2, 0, 3, 0], 'Two fingers only. Open G string gives it the 7th.'),
    C('B7', 11, 'Dominant 7', '7ths', [-1, 2, 1, 2, 0, 2], [0, 2, 1, 3, 0, 4], 'A stretchy one. Keep your fingers curved so the open B string rings.'),
    C('Cmaj7', 0, 'Major 7', '7ths', [-1, 3, 2, 0, 0, 0], [0, 3, 2, 0, 0, 0], 'Lift your index off C. Dreamy and jazzy.'),
    C('Amaj7', 9, 'Major 7', '7ths', [-1, 0, 2, 1, 2, 0], [0, 0, 2, 1, 3, 0], 'Soft and warm. Great for ballads.'),
    C('Dmaj7', 2, 'Major 7', '7ths', [-1, -1, 0, 2, 2, 2], [0, 0, 0, 1, 1, 1], 'Three fingers on fret 2, or flatten your index across them.', { fret: 2, from: 3, to: 5 }),
    C('Am7', 9, 'Minor 7', '7ths', [-1, 0, 2, 0, 1, 0], [0, 0, 2, 0, 1, 0], 'Take Am and lift your ring finger. Smooth and mellow.'),
    C('Dm7', 2, 'Minor 7', '7ths', [-1, -1, 0, 2, 1, 1], [0, 0, 0, 2, 1, 1], 'Index finger flat across the top two strings at fret 1.', { fret: 1, from: 4, to: 5 }),
    C('Em7', 4, 'Minor 7', '7ths', [0, 2, 0, 0, 0, 0], [0, 2, 0, 0, 0, 0], 'One finger! Lovely open sound.'),
    // sus / add
    C('Asus2', 9, 'Suspended 2', 'Sus & add', [-1, 0, 2, 2, 0, 0], [0, 0, 1, 2, 0, 0], 'Open and airy, neither happy nor sad.'),
    C('Asus4', 9, 'Suspended 4', 'Sus & add', [-1, 0, 2, 2, 3, 0], [0, 0, 1, 2, 3, 0], 'Resolves nicely into A major: just let go of your pinky.'),
    C('Dsus2', 2, 'Suspended 2', 'Sus & add', [-1, -1, 0, 2, 3, 0], [0, 0, 0, 1, 2, 0], 'Two fingers. Sparkly and open.'),
    C('Dsus4', 2, 'Suspended 4', 'Sus & add', [-1, -1, 0, 2, 3, 3], [0, 0, 0, 1, 3, 4], 'Resolve it by letting go of your pinky to get D.'),
    C('Esus4', 4, 'Suspended 4', 'Sus & add', [0, 2, 2, 2, 0, 0], [0, 2, 3, 4, 0, 0], 'E major with the pinky added on the B string.'),
    C('Cadd9', 0, 'Add 9', 'Sus & add', [-1, 3, 2, 0, 3, 0], [0, 2, 1, 0, 3, 0], 'Pretty and modern; a favorite in pop and worship songs.'),
    // barre
    C('F', 5, 'Major', 'Barre', [1, 3, 3, 2, 1, 1], [1, 3, 4, 2, 1, 1], 'Your first barre chord. Roll your index finger slightly onto its bony side.', { fret: 1, from: 0, to: 5 }),
    C('Fm', 5, 'Minor', 'Barre', [1, 3, 3, 1, 1, 1], [1, 3, 4, 1, 1, 1], 'Same as F but lift your middle finger.', { fret: 1, from: 0, to: 5 }),
    C('Bm', 11, 'Minor', 'Barre', [-1, 2, 4, 4, 3, 2], [0, 1, 3, 4, 2, 1], 'One of the most used barre chords in rock and pop.', { fret: 2, from: 1, to: 5 }),
    C('B', 11, 'Major', 'Barre', [-1, 2, 4, 4, 4, 2], [0, 1, 2, 3, 4, 1], 'A-shape barre chord at fret 2.', { fret: 2, from: 1, to: 5 }),
    C('Bb', 10, 'Major', 'Barre', [-1, 1, 3, 3, 3, 1], [0, 1, 2, 3, 4, 1], 'Same A shape, one fret lower than B.', { fret: 1, from: 1, to: 5 }),
    C('F#m', 6, 'Minor', 'Barre', [2, 4, 4, 2, 2, 2], [1, 3, 4, 1, 1, 1], 'The F minor shape slid up one fret. Moveable to any minor.', { fret: 2, from: 0, to: 5 }),
    C('C#m', 1, 'Minor', 'Barre', [-1, 4, 6, 6, 5, 4], [0, 1, 3, 4, 2, 1], 'Bm shape moved up two frets.', { fret: 4, from: 1, to: 5 }),
    C('G (barre)', 7, 'Major', 'Barre', [3, 5, 5, 4, 3, 3], [1, 3, 4, 2, 1, 1], 'The E-shape barre chord at fret 3. Every major chord lives here.', { fret: 3, from: 0, to: 5 }),
    // power
    C('E5', 4, 'Power', 'Power', [0, 2, 2, -1, -1, -1], [0, 1, 2, 0, 0, 0], 'Two notes, huge sound. The backbone of rock.'),
    C('A5', 9, 'Power', 'Power', [-1, 0, 2, 2, -1, -1], [0, 0, 1, 2, 0, 0], 'Same shape as E5 one string over. Slide it anywhere.'),
    C('D5', 2, 'Power', 'Power', [-1, -1, 0, 2, 3, -1], [0, 0, 0, 1, 2, 0], 'Three strings only. Sounds full with some distortion.'),
    C('G5', 7, 'Power', 'Power', [3, 5, 5, -1, -1, -1], [1, 3, 4, 0, 0, 0], 'Moveable power chord: slide it up and down the neck.'),
    C('C5', 0, 'Power', 'Power', [-1, 3, 5, 5, -1, -1], [0, 1, 3, 4, 0, 0], 'Root on the A string, fifth above.'),
  ];

  const Chords = {
    all: CHORDS,
    cats: ['Open', '7ths', 'Sus & add', 'Barre', 'Power'],
    byName(n) { return CHORDS.find((c) => c.name === n); },
    midi(ch) {
      const out = [];
      ch.frets.forEach((f, s) => { if (f >= 0) out.push(STD[s] + f); });
      return out;
    },
    /** sounding strings (indices) */
    strings(ch) { const o = []; ch.frets.forEach((f, s) => { if (f >= 0) o.push(s); }); return o; },
    noteNames(ch) {
      const seen = [];
      Chords.midi(ch).forEach((m) => {
        const n = Theory.noteName(m, ch.flats == null ? /b/.test(ch.name) : ch.flats);
        if (!seen.includes(n)) seen.push(n);
      });
      return seen;
    },
    intervals(ch) {
      const seen = [];
      Chords.midi(ch).forEach((m) => {
        const i = Theory.intervalNames[(Theory.pitchClass(m) - ch.root + 12) % 12];
        if (!seen.includes(i)) seen.push(i);
      });
      return seen;
    },
    baseFret(ch) {
      const f = ch.frets.filter((x) => x > 0);
      if (!f.length) return 1;
      return Math.max(...f) <= 5 ? 1 : Math.min(...f);
    },

    /**
     * Render a chord diagram as an SVG element.
     * opts: { onString(stringIdx), mini, highlight }
     */
    diagram(ch, opts) {
      opts = opts || {};
      const NS = 'http://www.w3.org/2000/svg';
      const mk = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
      const svg = mk('svg', { viewBox: '0 0 130 160', class: 'chord-svg' + (opts.mini ? ' mini' : ''), role: 'img', 'aria-label': ch.name + ' chord diagram' });
      const base = Chords.baseFret(ch);
      const x0 = 28, gap = 16, y0 = 36, rowH = 22, rows = 5;
      const sx = (s) => x0 + s * gap;
      const ry = (row) => y0 + (row - 0.5) * rowH;
      // nut or fret number
      if (base === 1) mk('rect', { x: x0 - 1.5, y: y0 - 4, width: gap * 5 + 3, height: 5, class: 'cd-nut' }, svg);
      else { const t = mk('text', { x: x0 - 9, y: ry(1) + 4, class: 'cd-base', 'text-anchor': 'end' }, svg); t.textContent = base; }
      for (let r = 0; r <= rows; r++) mk('line', { x1: x0, x2: x0 + gap * 5, y1: y0 + r * rowH, y2: y0 + r * rowH, class: 'cd-fret' }, svg);
      for (let s = 0; s < 6; s++) {
        const g = mk('g', { class: 'cd-str', 'data-s': s }, svg);
        mk('line', { x1: sx(s), x2: sx(s), y1: y0, y2: y0 + rows * rowH, class: 'cd-string', 'stroke-width': 1 + s * 0.0 }, g);
        const f = ch.frets[s];
        const my = y0 - 14;
        if (f === -1) {
          const t = mk('text', { x: sx(s), y: my + 4, class: 'cd-x', 'text-anchor': 'middle' }, g); t.textContent = '×';
        } else if (f === 0) {
          mk('circle', { cx: sx(s), cy: my, r: 4.2, class: 'cd-open' }, g);
        }
        // clickable column
        if (opts.onString) {
          const hit = mk('rect', { x: sx(s) - gap / 2, y: 4, width: gap, height: y0 + rows * rowH, class: 'cd-hit' }, g);
          hit.addEventListener('pointerdown', (e) => { e.preventDefault(); if (f >= 0) { opts.onString(s); g.classList.add('ring'); setTimeout(() => g.classList.remove('ring'), 350); } });
        }
      }
      // barre
      if (ch.barre) {
        const row = ch.barre.fret - base + 1;
        mk('rect', { x: sx(ch.barre.from) - 6, y: ry(row) - 7, width: sx(ch.barre.to) - sx(ch.barre.from) + 12, height: 14, rx: 7, class: 'cd-barre' }, svg);
      }
      // finger dots
      ch.frets.forEach((f, s) => {
        if (f > 0) {
          const row = f - base + 1;
          const isBarreEnd = ch.barre && f === ch.barre.fret && s > ch.barre.from && s <= ch.barre.to && ch.fingers[s] === 1 && s !== ch.barre.from;
          if (!isBarreEnd) mk('circle', { cx: sx(s), cy: ry(row), r: 7, class: 'cd-dot' + (opts.highlight === s ? ' hl' : '') }, svg);
          if (ch.fingers[s] && !isBarreEnd && !opts.mini) {
            const t = mk('text', { x: sx(s), y: ry(row) + 4, class: 'cd-fing', 'text-anchor': 'middle' }, svg);
            t.textContent = ch.fingers[s];
          }
        }
      });
      return svg;
    },
  };
  window.Chords = Chords;
})();
