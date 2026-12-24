/* Chord library + progression player */
App.register({
  id: 'chords', title: 'Chords', icon: '', order: 2,
  blurb: `${Chords.all.length + Chords.more.length} chord shapes with diagrams and sound, and a player with ${Progressions.all.length + 6} progressions.`,
  mount(host) {
    Theory.setTuning('standard');
    const progress = Store.get('progress', {}); progress.chords = true; Store.set('progress', progress);
    let learned = new Set(Store.get('learnedChords', []));
    let fam = ''; // one of the bigger families in chord-shapes.js, or '' for the starter categories
    let current = Chords.byName(Store.get('lastChord', 'G')) || Chords.byName('G');
    let cat = current.fam ? '' : current.cat; if (current.fam) fam = current.fam;

    host.appendChild(App.h(`<div>
      <div class="card">
        <h2>Chord Library</h2>
        <p>Pick a chord to see where your fingers go. Tap a string on the diagram to hear it on its own, or strum the whole chord. Numbers are fingers: 1 index, 2 middle, 3 ring, 4 pinky. <b>×</b> means don't play that string, <b>○</b> means play it open.</p>
        <div class="controls"><span id="catSeg"></span><label>More shapes <select id="famSel"></select></label><span class="hint" id="learnCount"></span></div>
        <div class="chord-grid" id="grid"></div>
      </div>
      <div class="card chord-detail" id="detail"></div>
      <div class="card">
        <h2>Progression Player</h2>
        <p>Most songs are built from a handful of chords in a key. Pick a key and a progression, then play along. The roman numerals show each chord's place in the key.</p>
        <div class="controls">
          <label>Key <span id="keySeg"></span></label>
          <label>Progression style <select id="progStyle"></select></label>
          <label>Progression <select id="prog"></select></label>
        </div>
        <div class="controls">
          <label>Strum style <select id="patStyle"></select></label>
          <label>Strum <select id="pattern"></select></label>
          <label>Tempo <input type="range" id="bpm" min="50" max="150" value="80"> <b id="bpmVal">80</b> BPM</label>
          <button class="btn primary" id="playProg">▶ Play</button>
        </div>
        <p class="hint" id="progNote"></p>
        <div class="prog-row" id="progRow"></div>
        <div class="beat-row" id="beatRow"></div>
        <p class="hint" id="patNote"></p>
      </div>
    </div>`));

    // ---------- library ----------
    function drawCount() {
      host.querySelector('#learnCount').textContent = `${learned.size} of ${Chords.all.length + Chords.more.length} chords marked as learned`;
    }
    App.seg(host.querySelector('#catSeg'), Chords.cats.map((c) => ({ label: c, value: c })), cat, (v) => { cat = v; fam = famSel.value = ''; drawGrid(); });
    const famSel = host.querySelector('#famSel');
    famSel.innerHTML = '<option value="">Choose a family</option>' + Chords.moreGroups.map((g) => `<option value="${g.id}">${g.name} (${g.list.length})</option>`).join('');
    famSel.value = fam;
    famSel.addEventListener('change', () => { fam = famSel.value; cat = fam ? '' : 'Open'; host.querySelectorAll('#catSeg button').forEach((b) => b.classList.toggle('active', b.dataset.v === cat)); drawGrid(); });

    function drawGrid() {
      const grid = host.querySelector('#grid'); grid.innerHTML = '';
      (fam ? Chords.moreGroups.find((g) => g.id === fam).list : Chords.all.filter((c) => c.cat === cat)).forEach((ch) => {
        const b = document.createElement('button');
        b.className = 'chord-tile' + (ch === current ? ' active' : '');
        b.appendChild(Chords.diagram(ch, { mini: true }));
        const lab = document.createElement('div'); lab.className = 'ct-name';
        lab.textContent = ch.name + (learned.has(ch.name) ? ' ✓' : '');
        b.appendChild(lab);
        b.addEventListener('click', () => { current = ch; Store.set('lastChord', ch.name); Audio2.strum(Chords.midi(ch)); drawGrid(); drawDetail(); });
        grid.appendChild(b);
      });
      drawCount();
    }

    let fb = null;
    function drawDetail() {
      const ch = current;
      const d = host.querySelector('#detail');
      d.innerHTML = '';
      const wrap = App.h(`<div class="cd-layout">
        <div class="cd-big" id="big"></div>
        <div class="cd-info">
          <div class="cd-title"><h2 style="margin:0">${ch.name}</h2><span class="tag">${ch.type}</span><span class="tag">${ch.cat}</span></div>
          <p style="margin:.6em 0">${ch.tip}</p>
          <div class="kv"><span>Notes</span><b>${Chords.noteNames(ch).join(' · ')}</b></div>
          <div class="kv"><span>Formula</span><b>${Chords.intervals(ch).join(' · ')}</b></div>
          <div class="btn-row">
            <button class="btn primary" data-a="down">Strum ↓</button>
            <button class="btn" data-a="up">Strum ↑</button>
            <button class="btn" data-a="slow">Slow strum</button>
            <button class="btn" data-a="arp">Arpeggio</button>
          </div>
          <label class="learn"><input type="checkbox" id="learned"> I can play this chord cleanly</label>
        </div>
      </div>`);
      d.appendChild(wrap);
      const big = Chords.diagram(ch, { onString: (s) => { Audio2.pluckString(s, ch.frets[s]); fb && fb.flash(s, ch.frets[s]); } });
      wrap.querySelector('#big').appendChild(big);
      wrap.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => {
        const m = Chords.midi(ch);
        const a = b.dataset.a;
        if (a === 'down') Audio2.strum(m);
        if (a === 'up') Audio2.strum(m, { dir: 'up' });
        if (a === 'slow') Audio2.strum(m, { spread: 0.16 });
        if (a === 'arp') {
          const strs = Chords.strings(ch);
          Audio2.sequence(m.concat(m.slice(0, -1).reverse()), 0.22, (i) => {
            const idx = i < strs.length ? i : strs.length - 2 - (i - strs.length);
            const s = strs[idx]; if (s != null) fb && fb.flash(s, ch.frets[s]);
          });
        }
      }));
      const cb = wrap.querySelector('#learned');
      cb.checked = learned.has(ch.name);
      cb.addEventListener('change', () => {
        if (cb.checked) learned.add(ch.name); else learned.delete(ch.name);
        Store.set('learnedChords', [...learned]); drawGrid();
      });
      // fretboard view of the shape
      const fbBox = App.h('<div class="fb-wrap" style="margin-top:14px"></div>');
      d.appendChild(fbBox);
      const maxF = Math.max(...ch.frets);
      fb = new Fretboard(fbBox, { frets: Math.max(7, maxF + 2), compact: true });
      fb.setMarks(ch.frets.map((f, s) => f < 0 ? null : {
        s, f, cls: Theory.pitchClass(Theory.midiAt(s, f)) === ch.root ? 'root' : 'on',
        label: Theory.noteName(Theory.midiAt(s, f), ch.flats == null ? /b/.test(ch.name) : ch.flats),
      }).filter(Boolean));
      d.appendChild(App.h('<p class="hint" style="margin:8px 0 0">The orange-red dots are the root note: the note the chord is named after.</p>'));
    }

    // ---------- progression player ----------
    const KEYS = {
      C: ['C', 'Dm', 'Em', 'F (mini)', 'G', 'Am'],
      G: ['G', 'Am', 'Bm', 'C', 'D', 'Em'],
      D: ['D', 'Em', 'F#m', 'G', 'A', 'Bm'],
      A: ['A', 'Bm', 'C#m', 'D', 'E', 'F#m'],
    };
    const NUM = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
    const PROGS = [
      { name: 'I – V – vi – IV (the pop progression)', deg: [0, 4, 5, 3] },
      { name: 'I – IV – V – I (rock and folk)', deg: [0, 3, 4, 0] },
      { name: 'vi – IV – I – V (emotional pop)', deg: [5, 3, 0, 4] },
      { name: 'I – vi – IV – V (50s doo-wop)', deg: [0, 5, 3, 4] },
      { name: 'ii – V – I – I (jazz turnaround)', deg: [1, 4, 0, 0] },
      { name: 'I – IV – vi – V', deg: [0, 3, 5, 4] },
    ];
    const PATTERNS = [
      { name: 'One strum per bar', steps: 'D.......' },
      { name: 'Quarter notes (D D D D)', steps: 'D.D.D.D.' },
      { name: 'Folk (D DU UDU)', steps: 'D.DU.UDU' },
      { name: 'Eighths (DUDUDUDU)', steps: 'DUDUDUDU' },
      { name: 'Arpeggio (picked)', steps: 'AAAAAAAA' },
    ];
    let key = 'G', playing = false;
    App.seg(host.querySelector('#keySeg'), Object.keys(KEYS).concat('E', 'F', 'Bb').map((k) => ({ label: k, value: k })), key, (v) => { if (playing) stop(); key = v; drawProg(); });
    const progSel = host.querySelector('#prog');
    // the starter progressions are written as scale steps; turn them into the same shape as progressions.js
    const progBasics = { id: 'basics', name: 'Basics', list: PROGS.map((p, i) => ({ id: String(i), name: p.name, bars: p.deg.map((d) => NUM[d]) })) };
    const progPick = StrumPatterns.picker(host.querySelector('#progStyle'), progSel, [progBasics].concat(Progressions.groups), () => { if (playing) stop(); else drawProg(); });
    const wantProg = Store.get('progOpen', null); // chosen in Find
    if (wantProg) { Store.set('progOpen', null); progPick.set(wantProg); setTimeout(() => host.querySelector('#progStyle') && host.querySelector('#progStyle').scrollIntoView({ block: 'center' }), 30); }
    const basics = { id: 'basics', name: 'Basics', list: PATTERNS.map((p, i) => Object.assign({ id: String(i) }, p)) };
    const picker = StrumPatterns.picker(host.querySelector('#patStyle'), host.querySelector('#pattern'), [basics].concat(StrumPatterns.groups), () => { if (playing) stop(); else drawProg(); });
    picker.set('2');
    const bpm = host.querySelector('#bpm');
    bpm.addEventListener('input', () => { host.querySelector('#bpmVal').textContent = bpm.value; Audio2.transport.setBpm(+bpm.value); });

    function progChords() {
      const p = progPick.get(), root = ChordGen.SPELL.indexOf(key), easy = KEYS[key];
      return p.bars.map((n) => {
        const at = NUM.indexOf(n); if (easy && !p.minor && at >= 0) return { num: n, ch: Chords.byName(easy[at]) }; // the beginner-friendly shape
        const x = Progressions.numeral(n); return { num: Progressions.show(n), ch: ChordGen.best((root + x.off) % 12, x.qid) };
      });
    }
    function drawProg(activeBar) {
      const row = host.querySelector('#progRow'); row.innerHTML = ''; row.classList.toggle('long', progPick.get().bars.length > 4);
      host.querySelector('#progNote').textContent = progPick.get().minor ? `Key of ${key} minor.` : '';
      progChords().forEach((p, i) => {
        const c = App.h(`<button class="prog-card${i === activeBar ? ' active' : ''}"><div class="pc-num">${p.num}</div><div class="pc-name">${p.ch.name}</div></button>`);
        c.insertBefore(Chords.diagram(p.ch, { mini: true }), c.lastChild);
        c.addEventListener('click', () => Audio2.strum(Chords.midi(p.ch)));
        row.appendChild(c);
      });
      const beats = host.querySelector('#beatRow');
      const pat = picker.get();
      if (beats.dataset.id !== pat.id) { beats.dataset.id = pat.id; StrumPatterns.drawRow(beats, pat); host.querySelector('#patNote').textContent = StrumPatterns.note(pat); }
    }

    const playBtn = host.querySelector('#playProg');
    function stop() {
      Audio2.transport.stop(); playing = false; playBtn.textContent = '▶ Play';
      drawProg(); host.querySelectorAll('.beat').forEach((b) => b.classList.remove('now'));
    }
    playBtn.addEventListener('click', () => {
      if (playing) return stop();
      Audio2.ensure();
      playing = true; playBtn.textContent = '■ Stop';
      const chords = progChords();
      const pat = picker.get().steps, M = StrumPatterns.meterOf(picker.get());
      let arpI = 0;
      Audio2.transport.start({
        bpm: +bpm.value, sub: M.sub,
        onStep(step, t) {
          const bar = Math.floor(step / M.bar) % chords.length;
          const st = step % M.len, inBar = step % M.bar;
          const ch = chords[bar].ch;
          const m = Chords.midi(ch);
          const k = pat[st];
          if (k !== 'A') StrumPatterns.sound(k, m, t, k === 'U' ? 0.55 : inBar === 0 ? 0.9 : 0.7, 0.018);
          if (k === 'A') {
            const order = [0, 2, 1, 3, 2, 4, 3, 5].map((i) => Math.min(i, m.length - 1));
            if (st === 0) arpI = 0;
            Audio2.pluck(m[st === 0 ? 0 : order[arpI++ % order.length]], t, st === 0 ? 0.9 : 0.65);
          }
          setTimeout(() => {
            if (!playing) return;
            if (inBar === 0) drawProg(bar);
            host.querySelectorAll('.beat').forEach((b, i) => b.classList.toggle('now', i === st));
          }, Audio2.transport.delayFor(t));
        },
      });
    });
    this._stop = stop;

    drawGrid(); drawDetail(); drawProg();
  },
  unmount() { Audio2.transport.stop(); },
});
