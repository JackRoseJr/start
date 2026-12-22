/* Theory: circle of fifths, triads, CAGED, chords from scales, interval map */
(function () {
  const LET = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const NAT = [0, 2, 4, 5, 7, 9, 11];
  const pretty = (n) => n.replace(/#/g, '♯').replace(/b/g, '♭');
  /** Correctly spelled scale: every letter once. rootName like 'F#', 'Bb'. */
  function spell(rootName, ivs) {
    const li = LET.indexOf(rootName[0]);
    const rootPc = Theory.pcFromName(rootName.replace('♯', '#').replace('♭', 'b'));
    return ivs.map((iv, k) => {
      const L = LET[(li + k) % 7];
      const diff = ((rootPc + iv - NAT[LET.indexOf(L)]) % 12 + 18) % 12 - 6;
      return L + (diff > 0 ? '#'.repeat(diff) : 'b'.repeat(-diff));
    });
  }
  const MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10];
  const COF_PC = [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5];
  const COF_MAJ = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'];
  const COF_MIN = ['A', 'E', 'B', 'F#', 'C#', 'G#', 'D#', 'Bb', 'F', 'C', 'G', 'D'];
  const SIG = ['no sharps or flats', '1 sharp', '2 sharps', '3 sharps', '4 sharps', '5 sharps', '6 sharps (or 6 flats as G♭)', '5 flats', '4 flats', '3 flats', '2 flats', '1 flat'];
  const TRI_Q = { maj: ['maj', 'min', 'min', 'maj', 'maj', 'min', 'dim'], min: ['min', 'dim', 'maj', 'min', 'min', 'maj', 'maj'] };
  const RN = { maj: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], min: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'] };
  const QSYM = { maj: '', min: 'm', dim: 'dim', aug: 'aug' };
  const strumChord = (pc, q) => { const v = ChordGen.best(pc, q); if (v) Audio2.strum(Chords.midi(v)); };
  const TABS = [
    { id: 'circle', label: 'Circle of fifths' }, { id: 'harmony', label: 'Chords from scales' }, { id: 'triads', label: 'Triads' },
    { id: 'caged', label: 'CAGED' }, { id: 'intervals', label: 'Interval map' },
  ];

  App.register({
    id: 'theory', title: 'Theory', icon: '', order: 3.2,
    blurb: 'Circle of fifths, triads, CAGED and how chords come from scales.',
    mount(host) {
      Theory.setTuning('standard');
      const progress = Store.get('progress', {}); progress.theory = true; Store.set('progress', progress);
      const st = Object.assign({ tab: 'circle', cof: 0, cofMinor: false, hKey: 0, hMinor: false, hDeg: 0, h7: false, tRoot: 0, tQ: 'maj', tSet: 3, tSel: -1, cRoot: 0, cSel: -1, iRoot: { s: 1, f: 3 } }, Store.get('theory', {}));
      const save = () => Store.set('theory', st);
      host.appendChild(App.h(`<div><div class="card"><h2>Music Theory</h2><p>Theory explains <i>why</i> things sound good, so you can work songs out, write your own and find your way around the neck. Everything here can be clicked and heard.</p><div class="mode-tabs" id="ttabs"></div></div><div class="card" id="tbody"></div></div>`));
      const $ = (s) => host.querySelector(s);
      TABS.forEach((t) => {
        const b = App.h(`<button class="mode-tab">${t.label}</button>`); b.dataset.t = t.id;
        b.addEventListener('click', () => { st.tab = t.id; save(); render(); });
        $('#ttabs').appendChild(b);
      });
      const body = $('#tbody');
      function render() {
        $('#ttabs').querySelectorAll('.mode-tab').forEach((b) => b.classList.toggle('active', b.dataset.t === st.tab));
        body.innerHTML = '';
        ({ circle, harmony, triads, caged, intervals })[st.tab]();
      }

      // ---------------- circle of fifths ----------------
      function circle() {
        body.appendChild(App.h(`<div><h2>Circle of fifths</h2>
          <p>Going clockwise, each key is a fifth higher and gains one sharp. Counter-clockwise, each gains a flat. Neighbors share almost all their notes, so the keys next to yours give you its IV and V chords, and the inner ring gives you its minor chords.</p>
          <div class="cof-layout"><div id="cof"></div><div id="cofInfo"></div></div></div>`));
        const NS = 'http://www.w3.org/2000/svg';
        const mk = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
        const svg = mk('svg', { viewBox: '0 0 320 320', class: 'cof-svg', role: 'img', 'aria-label': 'Circle of fifths' }, $('#cof'));
        const C = 160;
        const pt = (r, a) => [C + r * Math.sin(a), C - r * Math.cos(a)];
        const sector = (r1, r2, i) => {
          const a1 = ((i - 0.5) * Math.PI) / 6, a2 = ((i + 0.5) * Math.PI) / 6;
          const [x1, y1] = pt(r2, a1), [x2, y2] = pt(r2, a2), [x3, y3] = pt(r1, a2), [x4, y4] = pt(r1, a1);
          return `M${x1},${y1} A${r2},${r2} 0 0 1 ${x2},${y2} L${x3},${y3} A${r1},${r1} 0 0 0 ${x4},${y4} Z`;
        };
        const i0 = st.cof;
        const role = (i, inner) => {
          const d = (i - i0 + 12) % 12;
          if (!inner) return d === 0 ? 'I' : d === 11 ? 'IV' : d === 1 ? 'V' : '';
          return d === 0 ? 'vi' : d === 11 ? 'ii' : d === 1 ? 'iii' : '';
        };
        for (let i = 0; i < 12; i++) {
          const flatSide = i0 >= 7 || (i0 === 6 && !st.cofMinor && false);
          const majL = i === 6 && flatSide ? 'Gb' : COF_MAJ[i], minL = i === 6 && flatSide ? 'Ebm' : COF_MIN[i] + 'm';
          [[false, 102, 152, majL], [true, 58, 102, minL]].forEach(([inner, r1, r2, label]) => {
            const rl = role(i, inner);
            const sel = i === i0 && inner === st.cofMinor;
            const g = mk('g', { class: 'cof-seg' + (rl ? ' in-key' : '') + (sel ? ' sel' : ''), tabindex: 0, role: 'button', 'aria-label': pretty(label) }, svg);
            mk('path', { d: sector(r1, r2, i) }, g);
            const [x, y] = pt((r1 + r2) / 2, (i * Math.PI) / 6);
            const t = mk('text', { x, y: y + (rl ? 1 : 4), 'text-anchor': 'middle', class: inner ? 'cof-min' : 'cof-maj' }, g); t.textContent = pretty(label);
            if (rl) { const r2t = mk('text', { x, y: y + 13, 'text-anchor': 'middle', class: 'cof-role' }, g); r2t.textContent = rl; }
            const pick = () => { st.cof = i; st.cofMinor = inner; save(); circleRedraw(); strumChord(inner ? (COF_PC[i] + 9) % 12 : COF_PC[i], inner ? 'min' : 'maj'); };
            g.addEventListener('click', pick);
            g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
          });
        }
        const ct = mk('text', { x: C, y: C - 4, 'text-anchor': 'middle', class: 'cof-center' }, svg); ct.textContent = pretty(st.cofMinor ? COF_MIN[i0] + 'm' : COF_MAJ[i0]);
        const cs = mk('text', { x: C, y: C + 14, 'text-anchor': 'middle', class: 'cof-role' }, svg); cs.textContent = st.cofMinor ? 'minor' : 'major';
        // info panel
        const minor = st.cofMinor;
        const rootName = minor ? COF_MIN[i0] : COF_MAJ[i0]; // F# / D#m spelled with sharps
        const rootPc = minor ? (COF_PC[i0] + 9) % 12 : COF_PC[i0];
        const notes = spell(rootName, minor ? MIN : MAJ);
        const qs = TRI_Q[minor ? 'min' : 'maj'];
        const info = $('#cofInfo');
        info.innerHTML = `<h3 style="margin:0 0 .3em">${pretty(rootName)} ${minor ? 'minor' : 'major'}</h3>
          <div class="kv"><span>Signature</span><b>${SIG[i0]}</b></div>
          <div class="kv"><span>Relative</span><b>${minor ? pretty(COF_MAJ[i0]) + ' major' : pretty(COF_MIN[i0]) + ' minor'} (same notes)</b></div>
          <div class="kv"><span>Scale</span><b>${notes.map(pretty).join(' · ')}</b></div>
          <p class="hint" style="margin:10px 0 6px">Chords in this key. Tap to hear:</p>
          <div class="notes-row" id="cofChords"></div>
          <div class="btn-row"><button class="btn sm" id="cofOpen">Open in Chord Finder →</button></div>`;
        notes.forEach((n, k) => {
          const pc = (rootPc + (minor ? MIN : MAJ)[k]) % 12;
          const b = App.h(`<button class="chip rn-chip"><small>${RN[minor ? 'min' : 'maj'][k]}</small>${pretty(n)}${QSYM[qs[k]]}</button>`);
          b.addEventListener('click', () => strumChord(pc, qs[k]));
          info.querySelector('#cofChords').appendChild(b);
        });
        info.querySelector('#cofOpen').addEventListener('click', () => { Store.set('finder', Object.assign(Store.get('finder', {}), { key: rootPc, mode: minor ? 'minor' : 'major' })); App.go('finder'); });
      }
      function circleRedraw() { body.innerHTML = ''; circle(); }

      // ---------------- chords from scales ----------------
      function harmony() {
        const keyNames = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
        const minKeyNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'];
        body.appendChild(App.h(`<div><h2>How chords come from a scale</h2>
          <p>Take a scale, start on any note, and stack every <b>other</b> note: 1st, 3rd, 5th. That's a chord. Because the gaps in the scale differ, some stacks come out major, some minor and one diminished. Pick a scale degree to see it happen.</p>
          <div class="controls"><label>Key <select id="hKey"></select></label><span id="hMode"></span><label><input type="checkbox" id="h7"> Add the 7th</label></div>
          <div class="strip" id="strip"></div>
          <div class="notes-row" id="hDegs" style="margin-top:12px"></div>
          <div class="harm-info" id="hInfo"></div></div>`));
        const sel = $('#hKey');
        (st.hMinor ? minKeyNames : keyNames).forEach((n, pc) => { const o = document.createElement('option'); o.value = pc; o.textContent = pretty(n); sel.appendChild(o); });
        sel.value = st.hKey;
        sel.addEventListener('change', () => { st.hKey = +sel.value; save(); render(); });
        App.seg($('#hMode'), [{ label: 'Major', value: false }, { label: 'Minor', value: true }], st.hMinor, (v) => { st.hMinor = v; save(); render(); });
        $('#h7').checked = st.h7; $('#h7').addEventListener('change', (e) => { st.h7 = e.target.checked; save(); render(); });
        const ivs = st.hMinor ? MIN : MAJ;
        const names = spell((st.hMinor ? minKeyNames : keyNames)[st.hKey], ivs);
        const qs = TRI_Q[st.hMinor ? 'min' : 'maj'];
        const d = st.hDeg;
        const picks = [d, d + 2, d + 4].concat(st.h7 ? [d + 6] : []);
        const strip = $('#strip');
        for (let k = 0; k < 14; k++) {
          const pi = picks.indexOf(k);
          strip.appendChild(App.h(`<div class="sbox${pi >= 0 ? ' on' : ''}${k === d ? ' root' : ''}"><small>${(k % 7) + 1}</small><b>${pretty(names[k % 7])}</b>${pi >= 0 ? `<i>${['R', '3', '5', '7'][pi]}</i>` : ''}</div>`));
        }
        RN[st.hMinor ? 'min' : 'maj'].forEach((rn, k) => {
          const b = App.h(`<button class="chip${k === d ? ' active' : ''}">${rn}</button>`);
          b.addEventListener('click', () => { st.hDeg = k; save(); render(); const midi = chordMidi(k); Audio2.sequence(midi, 0.18); setTimeout(() => Audio2.strum(midi), midi.length * 180 + 120); });
          $('#hDegs').appendChild(b);
        });
        function chordMidi(k) {
          const base = 48 + st.hKey;
          const sem = (j) => ivs[j % 7] + 12 * Math.floor(j / 7);
          return [k, k + 2, k + 4].concat(st.h7 ? [k + 6] : []).map((j) => base + sem(j));
        }
        const midi = chordMidi(d);
        const gaps = midi.slice(1).map((m, i) => m - midi[i]);
        const gapName = (g) => (g === 4 ? 'major 3rd (4 half steps)' : g === 3 ? 'minor 3rd (3 half steps)' : g + ' half steps');
        const tri = gaps[0] === 4 && gaps[1] === 3 ? 'maj' : gaps[0] === 3 && gaps[1] === 4 ? 'min' : gaps[0] === 3 && gaps[1] === 3 ? 'dim' : 'aug';
        let q = tri, qName = { maj: 'major', min: 'minor', dim: 'diminished', aug: 'augmented' }[tri];
        if (st.h7) {
          const seventh = midi[3] - midi[0];
          q = tri === 'maj' ? (seventh === 11 ? 'maj7' : '7') : tri === 'min' ? 'm7' : 'm7b5';
          qName = { maj7: 'major 7th', 7: 'dominant 7th', m7: 'minor 7th', m7b5: 'half-diminished 7th' }[q];
        }
        const chordName = pretty(names[d]) + (st.h7 ? ChordGen.q(q).sym : QSYM[q]);
        $('#hInfo').innerHTML = `<h3 style="margin:16px 0 .3em">${RN[st.hMinor ? 'min' : 'maj'][d]}: ${chordName} <span class="tag">${qName}</span></h3>
          <p style="margin:0">${pretty(names[d])} → ${pretty(names[(d + 2) % 7])} is a <b>${gapName(gaps[0])}</b>, then ${pretty(names[(d + 2) % 7])} → ${pretty(names[(d + 4) % 7])} is a <b>${gapName(gaps[1])}</b>.
          ${tri === 'maj' ? 'Big third on the bottom = major (bright).' : tri === 'min' ? 'Small third on the bottom = minor (dark).' : 'Two small thirds stacked = diminished (tense, unstable).'}
          ${st.h7 ? ` Adding ${pretty(names[(d + 6) % 7])} on top makes it a ${qName}.` : ''}</p>
          <div class="btn-row"><button class="btn sm" id="hPlay">▶ Play ${chordName}</button><button class="btn sm" id="hAll">▶ Play all seven</button></div>`;
        $('#hPlay').addEventListener('click', () => { Audio2.sequence(midi, 0.18); setTimeout(() => Audio2.strum(midi), midi.length * 180 + 120); });
        $('#hAll').addEventListener('click', () => { const c = Audio2.ensure(); for (let k = 0; k < 8; k++) Audio2.strum(chordMidi(k % 7).map((m) => m + (k === 7 ? 12 : 0)), { when: c.currentTime + 0.05 + k * 0.7 }); });
      }

      // ---------------- triads ----------------
      const SETS = [{ label: 'Strings 1-2-3', low: 3 }, { label: '2-3-4', low: 2 }, { label: '3-4-5', low: 1 }, { label: '4-5-6', low: 0 }];
      const TQ = { maj: [0, 4, 7], min: [0, 3, 7], dim: [0, 3, 6], aug: [0, 4, 8] };
      function triadList() {
        const iv = TQ[st.tQ]; const pcs = iv.map((i) => (st.tRoot + i) % 12);
        const lab = (pc) => ['R', st.tQ === 'maj' || st.tQ === 'aug' ? '3' : 'b3', st.tQ === 'dim' ? 'b5' : st.tQ === 'aug' ? '#5' : '5'][pcs.indexOf(pc)];
        const out = []; const lo = st.tSet;
        for (let a = 0; a <= 15; a++) for (let b = 0; b <= 15; b++) for (let c = 0; c <= 15; c++) {
          const f = [a, b, c];
          const p = f.map((x, i) => Theory.pitchClass(Theory.midiAt(lo + i, x)));
          if (new Set(p).size !== 3 || !p.every((x) => pcs.includes(x))) continue;
          if (Math.max(...f) - Math.min(...f) > 4) continue;
          const bass = lab(p[0]);
          out.push({ f, labels: p.map(lab), inv: bass === 'R' ? 'Root position' : /3/.test(bass) ? '1st inversion' : '2nd inversion', min: Math.min(...f) });
        }
        return out.sort((x, y) => x.min - y.min);
      }
      function triads() {
        body.appendChild(App.h(`<div><h2>Triads on three strings</h2>
          <p>A triad is just three notes: root, third and fifth. Playing them on three neighboring strings gives small, light shapes you can use anywhere on the neck. Each triad comes in three <b>inversions</b>, depending on which note is lowest.</p>
          <div class="controls"><label>Root <select id="tRoot"></select></label><span id="tQ"></span></div>
          <div class="controls"><span id="tSet"></span></div>
          <div class="fb-wrap" id="tFb"></div>
          <div class="notes-row" id="tList" style="margin-top:12px"></div>
          <p class="hint" style="margin:10px 0 0">Orange-red = root. Tap a shape to hear it and highlight it. Notice how the three inversions climb the neck in a repeating cycle.</p></div>`));
        ChordGen.SPELL.forEach((n, pc) => { const o = document.createElement('option'); o.value = pc; o.textContent = pretty(n); $('#tRoot').appendChild(o); });
        $('#tRoot').value = st.tRoot;
        $('#tRoot').addEventListener('change', (e) => { st.tRoot = +e.target.value; st.tSel = -1; save(); render(); });
        App.seg($('#tQ'), [{ label: 'Major', value: 'maj' }, { label: 'Minor', value: 'min' }, { label: 'Dim', value: 'dim' }, { label: 'Aug', value: 'aug' }], st.tQ, (v) => { st.tQ = v; st.tSel = -1; save(); render(); });
        App.seg($('#tSet'), SETS.map((s) => ({ label: s.label, value: s.low })), st.tSet, (v) => { st.tSet = +v; st.tSel = -1; save(); render(); });
        const list = triadList();
        const fb = new Fretboard($('#tFb'), { frets: 15, compact: true });
        const draw = () => {
          const marks = [];
          list.forEach((t, i) => t.f.forEach((f, k) => marks.push({ s: st.tSet + k, f, cls: st.tSel >= 0 && st.tSel !== i ? 'ghost' : t.labels[k] === 'R' ? 'root' : 'on', label: t.labels[k] })));
          if (st.tSel >= 0) list[st.tSel].f.forEach((f, k) => marks.push({ s: st.tSet + k, f, cls: list[st.tSel].labels[k] === 'R' ? 'root' : 'on', label: list[st.tSel].labels[k] }));
          fb.setMarks(marks);
          $('#tList').querySelectorAll('.chip').forEach((c, i) => c.classList.toggle('active', i === st.tSel));
        };
        list.forEach((t, i) => {
          const b = App.h(`<button class="chip tri-chip"><b>${t.inv}</b><span>frets ${t.f.join('-')}</span></button>`);
          b.addEventListener('click', () => { st.tSel = st.tSel === i ? -1 : i; save(); draw(); Audio2.strum(t.f.map((f, k) => Theory.midiAt(st.tSet + k, f)), { spread: 0.04 }); });
          $('#tList').appendChild(b);
        });
        if (st.tSel >= list.length) st.tSel = -1;
        draw();
      }

      // ---------------- CAGED ----------------
      const CAGED = [
        { k: 'C', frets: [-1, 3, 2, 0, 1, 0], root: 0 }, { k: 'A', frets: [-1, 0, 2, 2, 2, 0], root: 9 }, { k: 'G', frets: [3, 2, 0, 0, 0, 3], root: 7 },
        { k: 'E', frets: [0, 2, 2, 1, 0, 0], root: 4 }, { k: 'D', frets: [-1, -1, 0, 2, 3, 2], root: 2 },
      ];
      function cagedShapes() {
        return CAGED.map((c, i) => {
          let sh = (st.cRoot - c.root + 12) % 12;
          let fr = c.frets.map((f) => (f < 0 ? -1 : f + sh));
          if (Math.max(...fr) > 15) fr = fr.map((f) => (f < 0 ? -1 : f - 12));
          if (fr.some((f, s) => c.frets[s] >= 0 && f < 0)) fr = c.frets.map((f) => (f < 0 ? -1 : f + sh));
          const lowest = Math.min(...fr.filter((f) => f >= 0));
          return { k: c.k, i, frets: fr, pos: lowest };
        }).sort((a, b) => a.pos - b.pos);
      }
      function caged() {
        body.appendChild(App.h(`<div><h2>The CAGED system</h2>
          <p>The five open chord shapes, <b>C, A, G, E and D</b>, can each be moved up the neck. For any major chord they link together like puzzle pieces, always in the same order, covering the whole fretboard. Learn the five shapes and you can play any chord anywhere.</p>
          <div class="controls"><label>Chord <select id="cRoot"></select></label><span class="hint">Each color is one shape. Tap a shape to focus on it.</span></div>
          <div class="fb-wrap" id="cFb"></div>
          <div class="caged-row" id="cList"></div></div>`));
        ChordGen.SPELL.forEach((n, pc) => { const o = document.createElement('option'); o.value = pc; o.textContent = pretty(n) + ' major'; $('#cRoot').appendChild(o); });
        $('#cRoot').value = st.cRoot;
        $('#cRoot').addEventListener('change', (e) => { st.cRoot = +e.target.value; st.cSel = -1; save(); render(); });
        const shapes = cagedShapes();
        const fb = new Fretboard($('#cFb'), { frets: 15, compact: true });
        const draw = () => {
          const marks = new Map();
          shapes.forEach((sh) => {
            if (st.cSel >= 0 && st.cSel !== sh.i) return;
            sh.frets.forEach((f, s) => {
              if (f < 0) return;
              const pc = Theory.pitchClass(Theory.midiAt(s, f));
              const iv = (pc - st.cRoot + 12) % 12;
              marks.set(s + ':' + f, { s, f, cls: 'cg' + sh.i + (iv === 0 ? ' cgr' : ''), label: iv === 0 ? 'R' : iv === 4 ? '3' : '5' });
            });
          });
          fb.setMarks([...marks.values()]);
          $('#cList').querySelectorAll('.chord-tile').forEach((t) => t.classList.toggle('active', +t.dataset.i === st.cSel));
        };
        shapes.forEach((sh) => {
          const ch = { name: sh.k, frets: sh.frets, fingers: [0, 0, 0, 0, 0, 0], root: st.cRoot, barre: null };
          const t = App.h(`<button class="chord-tile cg-tile cgt${sh.i}"><div class="ct-name">${sh.k} shape</div><div class="hint">${sh.pos === 0 ? 'open' : 'fret ' + sh.pos}</div></button>`);
          t.dataset.i = sh.i;
          t.insertBefore(Chords.diagram(ch, { mini: true }), t.firstChild);
          t.addEventListener('click', () => { st.cSel = st.cSel === sh.i ? -1 : sh.i; save(); draw(); Audio2.strum(Chords.midi(ch)); });
          $('#cList').appendChild(t);
        });
        if (!shapes.some((s) => s.i === st.cSel)) st.cSel = -1;
        draw();
      }

      // ---------------- interval map ----------------
      function intervals() {
        body.appendChild(App.h(`<div><h2>Interval map</h2>
          <p>Every interval has a fixed <b>shape</b> on the guitar, no matter where you are. Tap any note to make it the root (R), and every other note is labelled by its distance from it. Learn a few shapes, like the octave (two strings over, two frets up) and the fifth (one string over, two frets up), and you'll find notes instantly.</p>
          <div class="controls"><span id="iShow"></span></div>
          <div class="fb-wrap" id="iFb"></div>
          <div class="iv-legend" id="iLeg"></div></div>`));
        const sets = { all: [...Array(12).keys()], chord: [0, 4, 7], octfifth: [0, 7], pent: [0, 3, 5, 7, 10] };
        st.iShow = st.iShow || 'octfifth';
        App.seg($('#iShow'), [{ label: 'Root, 5th & octave', value: 'octfifth' }, { label: 'Major chord tones', value: 'chord' }, { label: 'Minor pentatonic', value: 'pent' }, { label: 'All intervals', value: 'all' }], st.iShow, (v) => { st.iShow = v; save(); draw(); });
        const fb = new Fretboard($('#iFb'), { frets: 15, compact: true, interactive: true, onPick: (s, f) => { st.iRoot = { s, f }; save(); draw(); } });
        function draw() {
          const rootPc = Theory.pitchClass(Theory.midiAt(st.iRoot.s, st.iRoot.f));
          const set = sets[st.iShow];
          const marks = [];
          for (let s = 0; s < 6; s++) for (let f = 0; f <= 15; f++) {
            const iv = (Theory.pitchClass(Theory.midiAt(s, f)) - rootPc + 12) % 12;
            if (!set.includes(iv)) continue;
            const near = Math.abs(f - st.iRoot.f) <= 4;
            marks.push({ s, f, cls: s === st.iRoot.s && f === st.iRoot.f ? 'root' : iv === 0 ? 'root' : near ? 'on' : 'ghost', label: Theory.intervalNames[iv] });
          }
          fb.setMarks(marks);
          $('#iLeg').innerHTML = `Root: <b>${Theory.noteWithOctave(Theory.midiAt(st.iRoot.s, st.iRoot.f))}</b> on string ${6 - st.iRoot.s}, fret ${st.iRoot.f}. Notes within reach (4 frets) are bright. <span class="hint">R root · b2/2 seconds · b3/3 thirds · 4 fourth · b5 tritone · 5 fifth · b6/6 sixths · b7/7 sevenths</span>`;
        }
        draw();
      }

      render();
    },
  });
})();
