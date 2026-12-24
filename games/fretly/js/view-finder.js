/* Chord finder + chords in a key + capo & transpose */
(function () {
  const G = () => window.ChordGen;
  const EASY = new Set(['C', 'D', 'E', 'G', 'A', 'Am', 'Dm', 'Em', 'C7', 'D7', 'E7', 'G7', 'A7', 'B7', 'Cmaj7', 'Amaj7', 'Dmaj7', 'Am7', 'Dm7', 'Em7',
    'Asus2', 'Asus4', 'Dsus2', 'Dsus4', 'Esus4', 'Cadd9', 'E5', 'A5', 'D5']);
  const SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const KEYS = {
    major: { deg: [0, 2, 4, 5, 7, 9, 11], tri: ['maj', 'min', 'min', 'maj', 'maj', 'min', 'dim'], sev: ['maj7', 'm7', 'm7', 'maj7', '7', 'm7', 'm7b5'],
      rn: ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'], rn7: ['Imaj7', 'ii7', 'iii7', 'IVmaj7', 'V7', 'vi7', 'viiø7'],
      progs: [['I – IV – V', [0, 3, 4, 0]], ['I – V – vi – IV', [0, 4, 5, 3]], ['ii – V – I', [1, 4, 0, 0]], ['vi – IV – I – V', [5, 3, 0, 4]],
        ['I – vi – IV – V', [0, 5, 3, 4]], ['I – IV – vi – V', [0, 3, 5, 4]], ['I – iii – IV – V', [0, 2, 3, 4]], ['IV – I – V – vi', [3, 0, 4, 5]], ['IV – V – iii – vi', [3, 4, 2, 5]], ['I – ii – IV – V', [0, 1, 3, 4]], ['iii – vi – ii – V', [2, 5, 1, 4]], ['I – V – vi – iii – IV – I – IV – V', [0, 4, 5, 2, 3, 0, 3, 4]]] },
    minor: { deg: [0, 2, 3, 5, 7, 8, 10], tri: ['min', 'dim', 'maj', 'min', 'min', 'maj', 'maj'], sev: ['m7', 'm7b5', 'maj7', 'm7', 'm7', 'maj7', '7'],
      rn: ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'], rn7: ['i7', 'iiø7', 'IIImaj7', 'iv7', 'v7', 'VImaj7', 'VII7'],
      progs: [['i – iv – v', [0, 3, 4, 0]], ['i – VI – III – VII', [0, 5, 2, 6]], ['i – VII – VI – VII', [0, 6, 5, 6]], ['i – iv – VII – III', [0, 3, 6, 2]],
        ['i – VI – VII – i', [0, 5, 6, 0]], ['i – III – VII – VI', [0, 2, 6, 5]], ['i – v – VI – iv', [0, 4, 5, 3]], ['i – VII – VI – v', [0, 6, 5, 4]], ['VI – VII – i – III', [5, 6, 0, 2]], ['iv – VII – III – VI', [3, 6, 2, 5]], ['i – iv – VI – VII', [0, 3, 5, 6]], ['i – iv – VII – III – VI – iv – v – i', [0, 3, 6, 2, 5, 3, 4, 0]]] },
  };
  const midiOf = (v, capo) => Chords.midi(v).map((m) => m + (capo || 0));

  App.register({
    id: 'finder', title: 'Chord Finder', icon: '', order: 2.5,
    blurb: 'Any chord in any key, several shapes each, plus capo and transpose tools.',
    mount(host) {
      Theory.setTuning('standard');
      const progress = Store.get('progress', {}); progress.finder = true; Store.set('progress', progress);
      const st = Object.assign({ root: 0, q: 'maj', vi: 0, key: 7, mode: 'major', sevenths: false, song: 'Bb F Gm Eb', capo: 0 }, Store.get('finder', {}));
      const save = () => Store.set('finder', st);

      host.appendChild(App.h(`<div>
        <div class="card">
          <h2>Chord Finder</h2>
          <p>Choose a root note and a chord type to see every shape for it on the neck: open chords first, then movable shapes you can slide anywhere.</p>
          <div class="root-row" id="roots"></div>
          <div class="notes-row" id="quals" style="margin-top:10px"></div>
          <div class="cf-head" id="cfHead"></div>
          <div class="chord-grid voicings" id="voicings"></div>
          <div class="fb-wrap" id="cfFb" style="margin-top:14px"></div>
        </div>
        <div class="card" id="keyCard">
          <h2>Chords in a key</h2>
          <p>Every key has seven chords that belong together. Songs mostly use these, which is why I, IV and V feel like "home", "away" and "come back". Click a chord to hear it, or open it in the finder above.</p>
          <div class="controls">
            <label>Key <select id="kRoot"></select></label>
            <span id="kMode"></span>
            <label><input type="checkbox" id="k7"> Show 7th chords</label>
            <button class="btn sm" id="kPlay">▶ Play all</button>
          </div>
          <div class="key-grid" id="kGrid"></div>
          <h3 style="margin-top:16px">Common progressions in this key</h3>
          <div class="notes-row" id="kProgs"></div>
        </div>
        <div class="card" id="capoCard">
          <h2>Capo &amp; transpose</h2>
          <p>A capo clamps across the neck so open-chord shapes sound higher. Type a song's chords to find the capo position that lets you play them with easy shapes. Separate chords with spaces.</p>
          <div class="controls">
            <label style="flex:1 1 280px">Song chords <input id="song" type="text" class="txt" spellcheck="false" placeholder="e.g. Bb F Gm Eb"></label>
          </div>
          <div class="notes-row" id="songEx" style="margin-bottom:12px"></div>
          <div id="capoOut"></div>
        </div>
      </div>`));
      const $ = (s) => host.querySelector(s);

      // ---------- finder ----------
      G().SPELL.forEach((n, pc) => {
        const b = App.h(`<button class="chip">${n}</button>`); b.dataset.pc = pc;
        b.addEventListener('click', () => { st.root = pc; st.vi = 0; drawFinder(true); });
        $('#roots').appendChild(b);
      });
      G().Q.forEach((q) => {
        const b = App.h(`<button class="chip qchip" title="${q.name}">${q.sym || 'maj'}</button>`); b.dataset.q = q.id;
        b.addEventListener('click', () => { st.q = q.id; st.vi = 0; drawFinder(true); });
        $('#quals').appendChild(b);
      });
      const fb = new Fretboard($('#cfFb'), { frets: 15, compact: true });
      let list = [];
      function drawFinder(sound) {
        save();
        $('#roots').querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', +b.dataset.pc === st.root));
        $('#quals').querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', b.dataset.q === st.q));
        list = G().voicings(st.root, st.q);
        const q = G().q(st.q);
        const flats = [1, 3, 8, 10].includes(st.root);
        const notes = q.iv.map((i) => Theory.noteName(st.root + i, flats));
        $('#cfHead').innerHTML = `<div class="cd-title"><h2 style="margin:0">${G().name(st.root, st.q)}</h2><span class="tag">${q.name}</span><span class="tag">${list.length} shape${list.length === 1 ? '' : 's'}</span></div>
          <div class="kv"><span>Notes</span><b>${notes.join(' · ')}</b></div><div class="kv"><span>Formula</span><b>${q.iv.map((i) => Theory.intervalNames[i]).join(' · ')}</b></div>`;
        const box = $('#voicings'); box.innerHTML = '';
        if (!list.length) box.appendChild(App.h('<p>No comfortable shape found for this one.</p>'));
        if (st.vi >= list.length) st.vi = 0;
        list.forEach((v, i) => {
          const b = App.h(`<button class="chord-tile${i === st.vi ? ' active' : ''}"><div class="ct-name">${v.src}</div><div class="hint">${v.pos ? 'fret ' + v.pos : 'open'}</div></button>`);
          b.insertBefore(Chords.diagram(v), b.firstChild);
          b.addEventListener('click', () => { st.vi = i; save(); Audio2.strum(Chords.midi(v)); box.querySelectorAll('.chord-tile').forEach((x, j) => x.classList.toggle('active', j === i)); showOnNeck(); });
          box.appendChild(b);
        });
        showOnNeck();
        if (sound && list[st.vi]) Audio2.strum(Chords.midi(list[st.vi]));
      }
      function showOnNeck() {
        const v = list[st.vi]; if (!v) { fb.clearMarks(); return; }
        fb.setMarks(v.frets.map((f, s) => (f < 0 ? null : { s, f, cls: Theory.pitchClass(Theory.midiAt(s, f)) === v.root ? 'root' : 'on', label: Theory.intervalNames[(Theory.pitchClass(Theory.midiAt(s, f)) - v.root + 12) % 12] })).filter(Boolean));
      }
      function openInFinder(pc, qid) { st.root = pc; st.q = qid; st.vi = 0; drawFinder(true); host.querySelector('.card').scrollIntoView({ behavior: 'smooth' }); }

      // ---------- chords in a key ----------
      const kr = $('#kRoot');
      G().SPELL.forEach((n, pc) => { const o = document.createElement('option'); o.value = pc; o.textContent = n; kr.appendChild(o); });
      kr.value = st.key;
      kr.addEventListener('change', () => { st.key = +kr.value; drawKey(); });
      App.seg($('#kMode'), [{ label: 'Major', value: 'major' }, { label: 'Minor', value: 'minor' }], st.mode, (v) => { st.mode = v; drawKey(); });
      $('#k7').checked = st.sevenths;
      $('#k7').addEventListener('change', (e) => { st.sevenths = e.target.checked; drawKey(); });
      let keyChords = [];
      function drawKey() {
        save();
        const K = KEYS[st.mode];
        const flats = G().keyFlats(st.key, st.mode === 'minor');
        keyChords = K.deg.map((d, i) => {
          const pc = (st.key + d) % 12; const qid = (st.sevenths ? K.sev : K.tri)[i];
          return { pc, qid, rn: (st.sevenths ? K.rn7 : K.rn)[i], name: Theory.noteName(pc, flats) + G().q(qid).sym, v: G().best(pc, qid) };
        });
        const grid = $('#kGrid'); grid.innerHTML = '';
        keyChords.forEach((c, i) => {
          const card = App.h(`<div class="key-chord"><div class="pc-num">${c.rn}</div><button class="kc-diag" aria-label="Play ${c.name}"></button><div class="pc-name">${c.name}</div><button class="btn sm">Shapes →</button></div>`);
          if (c.v) card.querySelector('.kc-diag').appendChild(Chords.diagram(c.v, { mini: true }));
          card.querySelector('.kc-diag').addEventListener('click', () => c.v && Audio2.strum(Chords.midi(c.v)));
          card.querySelector('.btn').addEventListener('click', () => openInFinder(c.pc, c.qid));
          grid.appendChild(card);
        });
        const pr = $('#kProgs'); pr.innerHTML = '';
        K.progs.forEach(([label, degs]) => {
          const b = App.h(`<button class="chip prog-chip"><b>${label}</b><span>${degs.map((d) => keyChords[d].name).join(' – ')}</span></button>`);
          b.addEventListener('click', () => playSeq(degs.map((d) => keyChords[d].v)));
          pr.appendChild(b);
        });
      }
      function playSeq(vs, capo) {
        const c = Audio2.ensure(); if (!c) return;
        vs.forEach((v, i) => { if (v) Audio2.strum(midiOf(v, capo), { when: c.currentTime + 0.05 + i * 0.9 }); });
      }
      $('#kPlay').addEventListener('click', () => playSeq(keyChords.map((c) => c.v).concat([keyChords[0].v])));

      // ---------- capo ----------
      const song = $('#song'); song.value = st.song;
      ['Bb F Gm Eb', 'F C Dm Bb', 'Ab Fm Db Eb', 'B E F#m A', 'C#m A E B'].forEach((ex) => {
        const b = App.h(`<button class="chip">${ex}</button>`);
        b.addEventListener('click', () => { song.value = ex; drawCapo(); });
        $('#songEx').appendChild(b);
      });
      song.addEventListener('input', drawCapo);
      function drawCapo() {
        st.song = song.value; save();
        const toks = song.value.split(/[\s,|]+/).filter(Boolean);
        const parsed = toks.map((t) => ({ t, p: G().parse(t) }));
        // capo 0 keeps the song's own spelling; easy-check still uses sharps
        const out = $('#capoOut');
        const bad = parsed.filter((x) => !x.p).map((x) => x.t);
        if (!parsed.length) { out.innerHTML = '<p class="hint">Type some chords above.</p>'; return; }
        const rows = [];
        for (let capo = 0; capo <= 9; capo++) {
          const shapes = parsed.filter((x) => x.p).map((x) => {
            const pc = (x.p.root - capo + 12) % 12;
            const nm = capo === 0 ? x.t : SHARP[pc] + x.p.suffix + (x.p.bass != null ? '/' + SHARP[(x.p.bass - capo + 12) % 12] : '');
            const base = SHARP[pc] + x.p.suffix;
            return { nm, easy: EASY.has(base), pc, qid: x.p.qid };
          });
          rows.push({ capo, shapes, score: shapes.filter((s) => s.easy).length });
        }
        const n = rows[0].shapes.length;
        const bestScore = Math.max(...rows.map((r) => r.score));
        out.innerHTML = `${bad.length ? `<p class="fbk bad" style="text-align:left">Couldn't read: ${bad.join(', ')}</p>` : ''}
          <div style="overflow-x:auto"><table class="tbl capo-tbl"><thead><tr><th>Capo</th><th>Play these shapes</th><th>Easy</th><th></th></tr></thead><tbody></tbody></table></div>
          <p class="hint" style="margin-top:8px">= best options. Green chords are open shapes most beginners know. "Play" sounds the shapes at that capo, which should match the original key.</p>`;
        const tb = out.querySelector('tbody');
        rows.forEach((r) => {
          const tr = App.h(`<tr class="${r.score === bestScore && bestScore > 0 ? 'best' : ''}"><td><b>${r.capo === 0 ? 'None' : r.capo}</b>${r.score === bestScore && bestScore > 0 ? ' ' : ''}</td><td class="shapes"></td><td>${r.score}/${n}</td><td><button class="btn sm">▶ Play</button></td></tr>`);
          const cell = tr.querySelector('.shapes');
          r.shapes.forEach((s) => cell.appendChild(App.h(`<span class="chip${s.easy ? ' easy' : ''}">${s.nm}</span>`)));
          tr.querySelector('.btn').addEventListener('click', () => playSeq(r.shapes.map((s) => (s.qid ? G().best(s.pc, s.qid) : null)), r.capo));
          tb.appendChild(tr);
        });
      }

      drawFinder(false); drawKey(); drawCapo();
    },
  });
})();
