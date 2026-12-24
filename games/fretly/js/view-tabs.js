/* Tab reader + exercise library.
 * Tab format: whitespace-separated eighth-note steps. "S:F" = string S (1 high e … 6 low E) at fret F.
 * Join notes with "+" for chords. Technique suffix: h hammer-on, p pull-off, s slide, b bend (whole step), r release.
 * "-" = rest (mutes ringing strings), "_" = hold (let ring). "|" is ignored (visual only). */
(function () {
  const g = (f) => f();
  const chromatic = g(() => { const a = []; for (let s = 6; s >= 1; s--) [1, 2, 3, 4].forEach((f) => a.push(`${s}:${f}`)); for (let s = 1; s <= 6; s++) [4, 3, 2, 1].forEach((f) => a.push(`${s}:${f}`)); return a.join(' '); });
  const spider = g(() => { const a = []; [[6, 5], [5, 4], [4, 3], [3, 2], [2, 1]].forEach(([x, y]) => a.push(`${x}:1 ${y}:3 ${x}:2 ${y}:4`)); [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6]].forEach(([x, y]) => a.push(`${x}:4 ${y}:2 ${x}:3 ${y}:1`)); return a.join(' '); });
  const indep = g(() => { const a = []; for (let s = 6; s >= 1; s--) a.push(`${s}:1 ${s}:3 ${s}:2 ${s}:4`); for (let s = 1; s <= 6; s++) a.push(`${s}:4 ${s}:2 ${s}:3 ${s}:1`); return a.join(' '); });
  const openPick = g(() => { const a = []; for (let s = 6; s >= 1; s--) a.push(`${s}:0 ${s}:0`); for (let s = 1; s <= 6; s++) a.push(`${s}:0 ${s}:0`); return a.join(' '); });
  const threes = g(() => {
    const n = ['6:5', '6:8', '5:5', '5:7', '4:5', '4:7', '3:5', '3:7', '2:5', '2:8', '1:5', '1:8'];
    const a = []; for (let i = 0; i + 2 < n.length; i++) a.push(n[i], n[i + 1], n[i + 2]); a.push('1:8', '_'); return a.join(' ');
  });

  const EX = [
    // Warm-ups
    { id: 'chromatic', cat: 'Warm-ups', title: 'Chromatic 1-2-3-4', level: 'Beginner', bpm: 70,
      desc: 'One finger per fret, across all six strings and back. The classic daily warm-up.',
      tips: ['Index finger on fret 1, middle on 2, ring on 3, pinky on 4.', 'Leave each finger down until you need it again.', 'Alternate pick: down, up, down, up.'], tab: chromatic },
    { id: 'spider', cat: 'Warm-ups', title: 'Spider walk', level: 'Intermediate', bpm: 60,
      desc: 'Fingers 1 and 3, then 2 and 4, crawling across pairs of strings. Builds finger independence.',
      tips: ['Move one finger at a time, like a spider.', 'Keep your thumb relaxed behind the neck.'], tab: spider },
    { id: 'indep', cat: 'Warm-ups', title: 'Finger independence 1-3-2-4', level: 'Beginner', bpm: 65,
      desc: 'A twisty finger order that trains each finger to move on its own.',
      tips: ['Go slow enough that every note is clean.', 'Watch that your pinky stays close to the strings.'], tab: indep },
    { id: 'openpick', cat: 'Warm-ups', title: 'Open-string alternate picking', level: 'Beginner', bpm: 80,
      desc: 'No fretting at all: just your picking hand moving cleanly between strings.',
      tips: ['Strict down-up-down-up, even when changing strings.', 'Small motions from the wrist, not the arm.'], tab: openPick },
    // Picking
    { id: 'emarp', cat: 'Picking', title: 'E minor arpeggio', level: 'Beginner', bpm: 80,
      desc: 'Hold an Em chord and pick it one string at a time, up and back.',
      tips: ['Hold the whole chord shape down the entire time.', 'Let every note ring into the next.'], tab: '6:0 4:2 3:0 2:0 1:0 2:0 3:0 4:2 | 6:0 4:2 3:0 2:0 1:0 2:0 3:0 4:2' },
    { id: 'fingerstyle', cat: 'Picking', title: 'Fingerstyle C – Am – F – G', level: 'Beginner', bpm: 75,
      desc: 'Thumb plays the bass note, fingers pick the top three strings. Works with countless songs.',
      tips: ['Thumb (p) takes the lowest note, i-m-a fingers take strings 3, 2 and 1.', 'Fret each chord before its bar starts.'],
      tab: '5:3 3:0 2:1 1:0 2:1 3:0 2:1 3:0 | 5:0 3:2 2:1 1:0 2:1 3:2 2:1 3:2 | 4:3 3:2 2:1 1:1 2:1 3:2 2:1 3:2 | 6:3 3:0 2:0 1:3 2:0 3:0 2:0 3:0' },
    { id: 'travis', cat: 'Picking', title: 'Alternating bass on C', level: 'Intermediate', bpm: 70,
      desc: 'Your thumb keeps a steady bass on the beat while your fingers fill in the gaps. The heart of folk and country picking.',
      tips: ['Practice the thumb part alone first: 5, 4, 6, 4.', 'The thumb never stops, even if a finger note is late.'],
      tab: '5:3 2:1 4:2 1:0 6:3 2:1 4:2 3:0 | 5:3 2:1 4:2 1:0 6:3 2:1 4:2 3:0' },
    { id: 'skip', cat: 'Picking', title: 'String skipping in G', level: 'Intermediate', bpm: 70,
      desc: 'Pick a note, skip a string, come back. Trains accuracy in your picking hand.',
      tips: ['Look at the string you are about to hit, not the one you just played.', 'Hold a G chord shape to make it easier.'],
      tab: '6:3 4:0 5:2 3:0 4:0 2:0 3:0 1:3 | 1:3 3:0 2:0 4:0 3:0 5:2 4:0 6:3' },
    { id: 'chug', cat: 'Picking', title: 'Down-picking endurance', level: 'Beginner', bpm: 90,
      desc: 'All downstrokes on the low strings. Builds stamina for rock rhythm playing.',
      tips: ['Downstrokes only, no upstrokes.', 'Rest the side of your picking hand lightly on the strings near the bridge for a tighter sound.'],
      tab: '6:0 6:0 6:0 6:0 6:0 6:0 6:0 6:0 | 6:0 6:0 6:3 6:3 6:5 6:5 6:3 6:3 | 6:0 6:0 6:0 6:0 6:0 6:0 6:0 6:0 | 6:0 6:0 6:7 6:7 6:5 6:5 6:3 6:2' },
    // Technique
    { id: 'hammer', cat: 'Technique', title: 'Hammer-ons', level: 'Beginner', bpm: 70,
      desc: 'Pick the first note, then "hammer" a finger down to sound the second without picking. Marked H.',
      tips: ['Hit the string with the fingertip, quickly and firmly, right behind the fret.', 'Both notes should be equally loud.'],
      tab: '4:5 4:7h 3:5 3:7h 2:5 2:7h 1:5 1:7h | 1:5 1:8h 2:5 2:8h 3:4 3:7h 4:5 4:7h' },
    { id: 'pull', cat: 'Technique', title: 'Pull-offs', level: 'Beginner', bpm: 70,
      desc: 'The reverse of a hammer-on: pick the higher note, then flick your finger off to sound the lower one. Marked P.',
      tips: ['Keep the lower finger already in place before you pull.', 'Pull slightly down toward the floor, not straight up.'],
      tab: '1:7 1:5p 2:7 2:5p 3:7 3:5p 4:7 4:5p | 1:8 1:5p 2:8 2:5p 3:7 3:4p 4:7 4:5p' },
    { id: 'trill', cat: 'Technique', title: 'Trills', level: 'Intermediate', bpm: 70,
      desc: 'Rapid hammer-ons and pull-offs from a single pick. Great for finger strength.',
      tips: ['Pick only the first note of each group.', 'Stay light: speed comes from relaxation.'],
      tab: '3:5 3:7h 3:5p 3:7h 3:5p 3:7h 3:5p 3:7h | 2:5 2:8h 2:5p 2:8h 2:5p 2:8h 2:5p 2:8h' },
    { id: 'slide', cat: 'Technique', title: 'Slides', level: 'Beginner', bpm: 65,
      desc: 'Pick a note, then glide your finger up or down to the next fret without lifting. Marked SL.',
      tips: ['Keep pressure on the string while you slide, or the note dies.', 'Stop exactly on the target fret.'],
      tab: '4:5 4:7s 4:5s 4:7s 3:4 3:7s 3:4s - | 5:5 5:7s 4:5 4:7s 3:5 3:7s _ -' },
    { id: 'bend', cat: 'Technique', title: 'String bends', level: 'Intermediate', bpm: 60,
      desc: 'Push the string up to raise its pitch by a whole step (the sound of fret +2). B is a bend, R is a release back down.',
      tips: ['Use two or three fingers together to push the string.', 'Check your pitch: a bend at fret 7 should match fret 9.'],
      tab: '3:7b _ 3:7r 3:5 2:8b _ 2:8r 2:5 | 3:9 3:7b _ 2:5 1:5 _ - -' },
    { id: 'legato', cat: 'Technique', title: 'Legato run in A minor', level: 'Advanced', bpm: 60,
      desc: 'Three notes per string: pick once, hammer the rest. Smooth and fast once it clicks.',
      tips: ['Only pick the first note on each string.', 'Start very slow. Evenness matters more than speed.'],
      tab: '6:5 6:7h 6:8h 5:5 5:7h 5:8h 4:5 4:7h | 4:9h 3:5 3:7h 3:9h _ _ _ -' },
    // Riffs & melodies (all original or public domain)
    { id: 'power', cat: 'Riffs & melodies', title: 'Power-chord chug (E5 – G5 – A5)', level: 'Beginner', bpm: 100,
      desc: 'Two-note power chords and a rest that makes it punchy. A rock rhythm starter.',
      tips: ['Mute the other strings with the underside of your fingers.', 'The "-" is a rest: lift your fretting fingers slightly to silence the strings.'],
      tab: '6:0+5:2 6:0+5:2 - 6:0+5:2 6:3+5:5 _ 6:5+5:7 _ | 6:0+5:2 6:0+5:2 - 6:0+5:2 6:5+5:7 6:3+5:5 6:0+5:2 _' },
    { id: 'shuffle', cat: 'Riffs & melodies', title: 'Blues shuffle in A', level: 'Beginner', bpm: 90,
      desc: 'The classic boogie pattern over a blues in A: root and fifth, then stretch to the sixth.',
      tips: ['Keep your index finger anchored on fret 2; your ring finger reaches to fret 4.', 'Try swinging the eighths: long-short, long-short.'],
      tab: '5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4 5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4 | 4:0+3:2 4:0+3:2 4:0+3:4 4:0+3:4 4:0+3:2 4:0+3:2 4:0+3:4 4:0+3:4 | 5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4 5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4 | 6:0+5:2 6:0+5:2 6:0+5:4 6:0+5:4 5:0+4:2 5:0+4:2 5:0+4:4 5:0+4:4' },
    { id: 'pentlick', cat: 'Riffs & melodies', title: 'A minor pentatonic lick', level: 'Intermediate', bpm: 70,
      desc: 'A short bluesy phrase in Position 1 with a pull-off and a bend.',
      tips: ['Use your ring finger for the bend, backed up by your middle finger.', 'Land the last note with a little vibrato if you can.'],
      tab: '1:8 1:5p 2:8 2:5 3:7b _ 3:7r 3:5 | 4:7 4:5 _ 3:7 4:7 5:7 6:5 _' },
    { id: 'threes', cat: 'Riffs & melodies', title: 'Pentatonic in threes', level: 'Intermediate', bpm: 70,
      desc: 'Play the A minor pentatonic box in overlapping groups of three. Turns a scale into music.',
      tips: ['Say "1-2-3, 2-3-4…" in your head.', 'Accent the first note of each group.'], tab: threes },
    { id: 'gmajor', cat: 'Riffs & melodies', title: 'G major scale, one octave', level: 'Beginner', bpm: 70,
      desc: 'Do re mi fa so la ti do, starting on the low E string.',
      tips: ['Notice the half steps between notes 3–4 and 7–8.', 'Sing along to train your ear.'],
      tab: '6:3 5:0 5:2 5:3 4:0 4:2 4:4 4:5 | 4:4 4:2 4:0 5:3 5:2 5:0 6:3 _' },
    { id: 'eriff', cat: 'Riffs & melodies', title: 'Low E rock riff', level: 'Beginner', bpm: 95,
      desc: 'An original riff on the lowest strings: single notes with an open-string pedal.',
      tips: ['Keep the open E bouncing between the fretted notes.', 'Try palm muting for a heavier sound.'],
      tab: '6:0 6:0 6:3 6:0 6:5 6:0 6:3 6:2 | 6:0 6:0 6:3 6:0 5:2 5:0 6:3 6:0' },
    { id: 'ode', cat: 'Riffs & melodies', title: 'Ode to Joy (Beethoven)', level: 'Beginner', bpm: 90,
      desc: 'A famous public-domain melody on the top two strings. Your first real tune.',
      tips: ['Each note lasts two steps (a quarter note).', 'Use your index finger for fret 1 and ring finger for fret 3.'],
      tab: '1:0 _ 1:0 _ 1:1 _ 1:3 _ | 1:3 _ 1:1 _ 1:0 _ 2:3 _ | 2:1 _ 2:1 _ 2:3 _ 1:0 _ | 1:0 _ _ 2:3 2:3 _ _ _' },
  ];
  // the first set in each category is the short starter list above; the rest come from tab-exercises.js and tab-riffs.js
  const START = 'Starters';
  EX.forEach((e) => { e.set = START; });
  (window.TAB_MORE || []).forEach((e) => EX.push(Object.assign(e, { cat: e.cat === 'Riffs' ? 'Riffs & melodies' : e.cat })));
  window.TAB_EX = EX;
  const CATS = ['Warm-ups', 'Picking', 'Scales', 'Arpeggios', 'Technique', 'Riffs & melodies', 'Licks'];
  const setsOf = (cat) => [...new Set(EX.filter((e) => e.cat === cat).map((e) => e.set))];
  const TECH = { h: 'H', p: 'P', s: 'SL', b: 'B', r: 'R' };

  function parse(str) {
    return str.trim().split(/\s+/).filter((t) => t !== '|').map((tok) => {
      if (tok === '-') return { rest: true, notes: [] };
      if (tok === '_') return { hold: true, notes: [] };
      return {
        notes: tok.split('+').map((n) => {
          const m = n.match(/^([1-6]):(\d+)([hpsbr]?)$/);
          if (!m) throw new Error('Bad tab token ' + n);
          return { s: 6 - +m[1], f: +m[2], tech: m[3] };
        }),
      };
    });
  }

  App.register({
    id: 'tabs', title: 'Tabs', icon: '', order: 3.5,
    blurb: `${EX.length} playable tab exercises: warm-ups, picking, scales, arpeggios, techniques, riffs and licks.`,
    mount(host) {
      Theory.setTuning('standard');
      const STD = Theory.TUNINGS.standard.midi;
      const progress = Store.get('progress', {}); progress.tabs = true; Store.set('progress', progress);
      const best = Store.get('tabBest', {});
      let ex = EX.find((e) => e.id === Store.get('tabEx')) || EX[0];
      let cat = ex.cat, group = ex.set;
      let cols = [], startCol = 0, playing = false, bpm = ex.bpm;
      const opt = Object.assign({ loop: true, countIn: true, click: false, speedUp: false, target: 120 }, Store.get('tabOpts', {}));
      const saveOpt = () => Store.set('tabOpts', opt);
      const voices = new Array(6).fill(null);

      host.appendChild(App.h(`<div>
        <div class="card">
          <h2>Tab Exercises</h2>
          <p>Tab (tablature) shows guitar music as six lines, one per string, with fret numbers on them. Pick an exercise, press play, and follow the moving cursor.</p>
          <div class="controls"><span id="catSeg"></span></div>
          <div class="controls"><label>Set <select id="setSel"></select></label></div>
          <div class="notes-row" id="exRow"></div>
        </div>
        <div class="card" id="exCard"></div>
        <details class="card howto">
          <summary><b>How to read tab</b></summary>
          <ul class="steps" style="margin-top:12px">
            <li><b>Top line is the thinnest string</b> (high e), bottom line is the thickest (low E), just like looking down at the guitar in your lap.</li>
            <li><b>Numbers are frets.</b> 0 means play the string open. Numbers stacked vertically are played together, like a chord.</li>
            <li><b>Read left to right.</b> In this app each column is one eighth note: two columns per beat, eight per bar.</li>
            <li><b>Letters above</b>: H hammer-on, P pull-off, SL slide, B bend up a whole step, R release the bend.</li>
            <li><b>Tip:</b> click any column to hear it and start playback from there.</li>
          </ul>
        </details>
      </div>`));
      const $ = (s) => host.querySelector(s);

      App.seg($('#catSeg'), CATS.map((c) => ({ label: c, value: c })), cat, (v) => { cat = v; group = setsOf(cat)[0]; drawSets(); drawList(); });
      function drawSets() { $('#setSel').replaceChildren(...setsOf(cat).map((n) => { const o = document.createElement('option'); o.value = n; o.textContent = `${n} (${EX.filter((e) => e.cat === cat && e.set === n).length})`; return o; })); $('#setSel').value = group; }
      $('#setSel').addEventListener('change', (e) => { group = e.target.value; drawList(); });
      function drawList() {
        const row = $('#exRow'); row.innerHTML = '';
        EX.filter((e) => e.cat === cat && e.set === group).forEach((e) => {
          const b = App.h(`<button class="chip ex-chip${e === ex ? ' active' : ''}">${e.title}${best[e.id] ? ' <span class="badge">✓ ' + best[e.id] + '</span>' : ''}</button>`);
          b.addEventListener('click', () => { select(e); });
          row.appendChild(b);
        });
      }
      function select(e) {
        stop(); ex = e; bpm = e.bpm; startCol = 0; Store.set('tabEx', e.id); drawList(); drawEx();
      }

      let fb = null;
      function drawEx() {
        cols = parse(ex.tab);
        const c = $('#exCard');
        c.innerHTML = `
          <div class="cd-title"><h2 style="margin:0">${ex.title}</h2>${ex.set === START ? '' : `<span class="tag">${ex.set}</span>`}<span class="tag">${ex.level}</span><span class="tag">${Math.ceil(cols.length / 8)} bars</span></div>
          <p style="margin:.6em 0">${ex.desc}</p>
          <ul class="steps tips">${ex.tips.map((t) => `<li>${t}</li>`).join('')}</ul>
          <div class="controls" style="margin-top:12px">
            <button class="btn primary" id="play" style="min-width:110px">▶ Play</button>
            <label>Tempo <input type="range" id="bpm" min="40" max="200" value="${bpm}"> <b id="bpmVal">${bpm}</b> BPM</label>
            <button class="btn sm" id="slow">½ speed</button>
          </div>
          <div class="controls">
            <label><input type="checkbox" id="loop"> Loop</label>
            <label><input type="checkbox" id="countIn"> Count-in</label>
            <label><input type="checkbox" id="click"> Click</label>
            <label class="ramp"><input type="checkbox" id="speedUp"> Speed up +5 each loop, up to <input type="number" id="target" min="40" max="220" style="width:70px"></label>
          </div>
          <div class="tab-wrap" id="tab"></div>
          <div class="fb-wrap" id="tfb" style="margin-top:10px"></div>
          <div class="controls" style="margin-top:12px">
            <button class="btn" id="nailed">✓ I played it cleanly at <span id="nb">${bpm}</span> BPM</button>
            <span class="hint" id="bestTxt"></span>
          </div>`;
        ['loop', 'countIn', 'click', 'speedUp'].forEach((k) => { const el = $('#' + k); el.checked = opt[k]; el.addEventListener('change', () => { opt[k] = el.checked; saveOpt(); }); });
        $('#target').value = opt.target;
        $('#target').addEventListener('change', (e) => { opt.target = +e.target.value; saveOpt(); });
        $('#bpm').addEventListener('input', (e) => setBpm(+e.target.value));
        $('#slow').addEventListener('click', () => setBpm(Math.max(40, Math.round(ex.bpm / 2))));
        $('#play').addEventListener('click', () => (playing ? stop() : play()));
        $('#nailed').addEventListener('click', () => {
          if (!best[ex.id] || bpm > best[ex.id]) { best[ex.id] = bpm; Store.set('tabBest', best); }
          drawBest(); drawList();
        });
        drawBest();
        drawTab();
        // fretboard showing every position used
        const maxF = Math.max(...cols.flatMap((k) => k.notes.map((n) => n.f + (n.tech === 'b' ? 2 : 0))), 4);
        fb = new Fretboard($('#tfb'), { frets: Math.min(15, Math.max(5, maxF + 1)), compact: true });
        const seen = new Map();
        cols.forEach((k) => k.notes.forEach((n) => seen.set(n.s + ':' + n.f, { s: n.s, f: n.f, cls: 'ghost', label: '' })));
        fb.setMarks([...seen.values()]);
      }
      function drawBest() {
        $('#bestTxt').textContent = best[ex.id] ? `Your best clean tempo: ${best[ex.id]} BPM (goal: ${Math.round(ex.bpm * 1.5)})` : `Goal: play it cleanly at ${ex.bpm} BPM, then work up to ${Math.round(ex.bpm * 1.5)}.`;
      }
      function setBpm(v) {
        bpm = v; const r = $('#bpm'); if (r) r.value = v;
        $('#bpmVal').textContent = v; $('#nb').textContent = v; Audio2.transport.setBpm(v);
      }

      // ---- tab drawing ----
      const NS = 'http://www.w3.org/2000/svg';
      const mk = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
      let colEls = [];
      function drawTab() {
        const box = $('#tab'); box.innerHTML = '';
        const rl = box.clientWidth && box.clientWidth < 520 ? 8 : 16;
        const n = cols.length, rows = Math.ceil(n / rl);
        const L = 30, cw = 32, gap = 15, sysH = 124;
        const W = L + rl * cw + 8;
        const svg = mk('svg', { viewBox: `0 0 ${W} ${rows * sysH + 4}`, class: 'tab-svg', role: 'img', 'aria-label': 'Tablature for ' + (ex.set === START ? '' : ex.set + ': ') + ex.title }, box);
        colEls = [];
        for (let r = 0; r < rows; r++) {
          const y0 = r * sysH + 30;
          const count = Math.min(rl, n - r * rl);
          const right = L + count * cw;
          for (let i = 0; i < 6; i++) {
            mk('line', { x1: L - 6, x2: right, y1: y0 + i * gap, y2: y0 + i * gap, class: 'tab-line' }, svg);
            const t = mk('text', { x: 10, y: y0 + i * gap + 4, class: 'tab-lab', 'text-anchor': 'middle' }, svg); t.textContent = 'eBGDAE'[i];
          }
          mk('line', { x1: L - 6, x2: L - 6, y1: y0, y2: y0 + 5 * gap, class: 'tab-bar' }, svg);
          for (let c = 0; c < count; c++) {
            const idx = r * rl + c, col = cols[idx];
            const x = L + c * cw + cw / 2;
            const gEl = mk('g', { class: 'tcol-g' }, svg);
            const rect = mk('rect', { x: x - cw / 2 + 1, y: y0 - 22, width: cw - 2, height: 5 * gap + 34, rx: 6, class: 'tcol' }, gEl);
            colEls.push(rect);
            col.notes.forEach((nt) => {
              const t = mk('text', { x, y: y0 + (5 - nt.s) * gap + 4.5, class: 'tnum', 'text-anchor': 'middle' }, gEl); t.textContent = nt.f;
            });
            const tech = col.notes.find((nt) => nt.tech);
            if (tech) { const t = mk('text', { x, y: y0 - 9, class: 'ttech', 'text-anchor': 'middle' }, gEl); t.textContent = TECH[tech.tech]; }
            if (col.rest) { const t = mk('text', { x, y: y0 + 2.5 * gap + 4, class: 'trest', 'text-anchor': 'middle' }, gEl); t.textContent = '𝄾'; }
            if ((idx + 1) % 8 === 0 || idx === n - 1) mk('line', { x1: x + cw / 2, x2: x + cw / 2, y1: y0, y2: y0 + 5 * gap, class: idx === n - 1 ? 'tab-end' : 'tab-bar' }, svg);
            if (idx % 8 === 0) { const t = mk('text', { x: x - cw / 2 + 3, y: y0 + 5 * gap + 16, class: 'tab-barnum' }, svg); t.textContent = idx / 8 + 1; }
            gEl.addEventListener('pointerdown', (e) => {
              e.preventDefault(); Audio2.ensure();
              startCol = idx; markStart();
              if (!playing) { playCol(idx, Audio2.ctx.currentTime); show(idx); }
            });
          }
        }
        markStart();
      }
      function markStart() { colEls.forEach((r, i) => r.classList.toggle('start', i === startCol && startCol > 0)); }
      function show(i) {
        colEls.forEach((r, j) => r.classList.toggle('now', j === i));
        cols[i].notes.forEach((nt) => fb && fb.flash(nt.s, nt.f));
      }

      // ---- sound ----
      function cutAll(t) { voices.forEach((v, s) => { if (v) v(t); voices[s] = null; }); }
      function prevFret(i, s) {
        for (let j = i - 1; j >= 0; j--) { const n = cols[j].notes.find((x) => x.s === s); if (n) return n.f; }
        return null;
      }
      function playCol(i, t) {
        const col = cols[i];
        if (col.rest) return cutAll(t);
        const notes = col.notes.slice().sort((a, b) => a.s - b.s);
        notes.forEach((nt, k) => {
          const midi = STD[nt.s] + nt.f;
          const at = t + k * 0.012;
          if (voices[nt.s]) voices[nt.s](at);
          let cut;
          if (nt.tech === 'h' || nt.tech === 'p') cut = Audio2.pluck(midi, at, 0.5);
          else if (nt.tech === 's') { const pf = prevFret(i, nt.s); cut = Audio2.pluck(midi, at, 0.55, { from: pf == null ? -2 : pf - nt.f, glide: 0.07 }); }
          else if (nt.tech === 'b') cut = Audio2.pluck(midi, at, 0.85, { from: 0, to: 2, glide: 0.16 });
          else if (nt.tech === 'r') cut = Audio2.pluck(midi, at, 0.4, { from: 2, to: 0, glide: 0.16 });
          else cut = Audio2.pluck(midi, at, notes.length > 1 ? 0.75 : 0.85);
          voices[nt.s] = cut;
        });
      }

      // ---- transport ----
      function play() {
        Audio2.ensure();
        playing = true; $('#play').textContent = '■ Stop';
        let pos = startCol, ending = false;
        const ci = opt.countIn ? 8 : 0;
        Audio2.transport.start({
          bpm, sub: 2,
          onStep(step, t) {
            if (ending) return;
            if (step < ci) { if (step % 2 === 0) Audio2.click(t, step === 0); return; }
            const i = pos;
            playCol(i, t);
            if (opt.click && i % 2 === 0) Audio2.click(t, i % 8 === 0, true);
            setTimeout(() => { if (playing) show(i); }, Audio2.transport.delayFor(t));
            pos++;
            if (pos >= cols.length) {
              if (opt.loop) {
                pos = startCol;
                if (opt.speedUp && bpm < opt.target) {
                  const nb = Math.min(opt.target, bpm + 5);
                  bpm = nb; Audio2.transport.setBpm(nb);
                  setTimeout(() => { if (playing) setBpm(nb); }, Audio2.transport.delayFor(t));
                }
              } else {
                ending = true;
                setTimeout(() => { if (playing) stop(); }, Audio2.transport.delayFor(t) + (60 / bpm) * 1000);
              }
            }
          },
        });
      }
      function stop() {
        Audio2.transport.stop();
        if (Audio2.ctx) cutAll(Audio2.ctx.currentTime);
        playing = false;
        const b = $('#play'); if (b) b.textContent = '▶ Play';
        colEls.forEach((r) => r.classList.remove('now'));
      }
      this._stop = stop;
      this._resize = () => { if (!playing) drawTab(); };
      window.addEventListener('resize', this._resize);

      drawSets(); drawList(); drawEx();
    },
    unmount() { if (this._stop) this._stop(); window.removeEventListener('resize', this._resize); },
  });
})();
