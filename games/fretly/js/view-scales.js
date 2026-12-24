/* Scales explorer */
(function () {
  const SCALES = [
    { id: 'major', name: 'Major (Ionian)', iv: [0, 2, 4, 5, 7, 9, 11], mood: 'Bright, happy, resolved. The "do re mi" scale that most Western music grows from.', use: 'Pop, folk, country, melodies of every kind.' },
    { id: 'minor', name: 'Natural minor (Aeolian)', iv: [0, 2, 3, 5, 7, 8, 10], mood: 'Sad, serious, emotional.', use: 'Rock ballads, metal, film scores.' },
    { id: 'majpent', name: 'Major pentatonic', iv: [0, 2, 4, 7, 9], mood: 'Sweet and open. Five notes with no clashes, so it\'s hard to hit a wrong note.', use: 'Country licks, Southern rock, happy solos.' },
    { id: 'minpent', name: 'Minor pentatonic', iv: [0, 3, 5, 7, 10], mood: 'Gritty and soulful. The first scale most guitarists learn for soloing.', use: 'Blues, rock, every classic guitar solo.' },
    { id: 'blues', name: 'Blues', iv: [0, 3, 5, 6, 7, 10], mood: 'Minor pentatonic plus the "blue note" (b5) that adds tension.', use: 'Blues, rock, jazz licks.' },
    { id: 'harmmin', name: 'Harmonic minor', iv: [0, 2, 3, 5, 7, 8, 11], mood: 'Exotic and dramatic, thanks to the jump between b6 and 7.', use: 'Neo-classical metal, flamenco, Middle-Eastern flavors.' },
    { id: 'dorian', name: 'Dorian mode', iv: [0, 2, 3, 5, 7, 9, 10], mood: 'Minor, but with a hopeful raised 6th.', use: 'Funk, jazz, Santana-style rock.' },
    { id: 'mixo', name: 'Mixolydian mode', iv: [0, 2, 4, 5, 7, 9, 10], mood: 'Major with a bluesy flat 7th.', use: 'Classic rock riffs, jam bands, blues-rock.' },
    { id: 'lydian', name: 'Lydian mode', iv: [0, 2, 4, 6, 7, 9, 11], mood: 'Dreamy and floating, from the raised 4th.', use: 'Film music, prog, ambient.' },
    { id: 'phrygian', name: 'Phrygian mode', iv: [0, 1, 3, 5, 7, 8, 10], mood: 'Dark and Spanish-sounding, from the flat 2nd.', use: 'Metal, flamenco.' },
  ];
  (window.SCALE_GROUPS || []).forEach(([group, list]) => list.forEach(([id, name, iv, mood, use]) => SCALES.push({ id, name, iv, mood, use, group }))); // scales-more.js
  window.SCALES = SCALES;

  App.register({
    id: 'scales', title: 'Scales', icon: '', order: 3,
    blurb: `${SCALES.length} scales across the whole neck, from pentatonics and blues to modes and beyond.`,
    mount(host) {
      Theory.setTuning('standard');
      const progress = Store.get('progress', {}); progress.scales = true; Store.set('progress', progress);
      const saved = Store.get('scaleState', {});
      const st = Object.assign({ scale: 'minpent', root: 9, labels: 'notes', pos: 0, bpm: 80 }, saved);
      const save = () => Store.set('scaleState', { scale: st.scale, root: st.root, labels: st.labels, pos: st.pos });

      host.appendChild(App.h(`<div>
        <div class="card">
          <h2>Scale Explorer</h2>
          <p>A scale is a family of notes that sound good together. Choose a key and a scale to see every place it lives on the neck, then play it or jam over a backing drone.</p>
          <div class="controls">
            <label>Key <select id="root"></select></label>
            <label>Scale <select id="scale"></select></label>
            <label>Show <span id="labelSeg"></span></label>
          </div>
          <div class="controls"><label>Position</label><span id="posSeg"></span></div>
          <div class="fb-wrap" id="fb"></div>
          <div class="btn-row">
            <button class="btn primary" id="play">▶ Play scale</button>
            <button class="btn" id="drone">Backing drone</button>
            <label class="hint" style="display:flex;align-items:center;gap:8px">Speed <input type="range" id="bpm" min="50" max="160" value="80"> <b id="bpmVal">80</b></label>
          </div>
          <p class="hint" style="margin:0">Tip: start the drone, then tap the highlighted dots to improvise. Landing on an orange-red root note always sounds "home".</p>
        </div>
        <div class="grid cols2" style="margin-top:16px">
          <div class="card" id="info"></div>
          <div class="card">
            <h3>How positions work</h3>
            <p>Seeing the whole neck at once is a lot. Guitarists learn scales in <b>positions</b>: small boxes about 4–5 frets wide where your hand doesn't need to move. Learn one box, then connect it to the next.</p>
            <p style="margin:0">For minor pentatonic, <b>Position 1</b> is the famous "box" every rock player knows. In A, it sits at fret 5.</p>
          </div>
        </div>
      </div>`));

      const fb = new Fretboard(host.querySelector('#fb'), { frets: 15 });
      const rootSel = host.querySelector('#root');
      Theory.NOTE_NAMES.forEach((n, i) => { const o = document.createElement('option'); o.value = i; o.textContent = n + (Theory.FLAT_NAMES[i] !== n ? ' / ' + Theory.FLAT_NAMES[i] : ''); rootSel.appendChild(o); });
      rootSel.value = st.root;
      const scSel = host.querySelector('#scale');
      [...new Set(SCALES.map((s) => s.group))].forEach((g) => {
        const og = document.createElement('optgroup'); og.label = g || 'Start here'; scSel.appendChild(og);
        SCALES.filter((s) => s.group === g).forEach((s) => { const o = document.createElement('option'); o.value = s.id; o.textContent = s.name; og.appendChild(o); });
      });
      scSel.value = st.scale;
      rootSel.addEventListener('change', () => { st.root = +rootSel.value; st.pos = 0; draw(); });
      scSel.addEventListener('change', () => { st.scale = scSel.value; st.pos = 0; draw(); });
      App.seg(host.querySelector('#labelSeg'), [{ label: 'Notes', value: 'notes' }, { label: 'Intervals', value: 'intervals' }, { label: 'Degrees', value: 'degrees' }], st.labels, (v) => { st.labels = v; draw(); });

      const scale = () => SCALES.find((s) => s.id === st.scale) || SCALES[3];
      const useFlats = () => [1, 3, 5, 8, 10].includes(st.root);

      // position windows: start fret of each scale degree on the low E string
      function windows() {
        const rootFret = (st.root - 4 + 12) % 12; // root on low E
        return scale().iv.map((iv) => { let f = rootFret + iv; if (f + 4 > 15) f -= 12; return f; });
      }
      function cells() {
        const sc = scale();
        const out = [];
        const wins = windows();
        const start = st.pos > 0 ? wins[(st.pos - 1) % wins.length] : null;
        for (let s = 0; s < 6; s++) {
          for (let f = 0; f <= 15; f++) {
            const midi = Theory.midiAt(s, f);
            const iv = (Theory.pitchClass(midi) - st.root + 12) % 12;
            const deg = sc.iv.indexOf(iv);
            if (deg < 0) continue;
            if (start != null) {
              const big = sc.iv.length > 6;
              const lo = Math.max(0, big ? start - 1 : start), hi = start + 3;
              if (f < lo || f > hi) continue;
            }
            out.push({ s, f, midi, iv, deg });
          }
        }
        return out;
      }

      function draw() {
        save();
        const sc = scale();
        const flats = useFlats();
        // position segment
        const wins = windows();
        const posOpts = [{ label: 'Whole neck', value: 0 }].concat(wins.map((w, i) => ({ label: `${i + 1} (fr ${w})`, value: i + 1 })));
        App.seg(host.querySelector('#posSeg'), posOpts, st.pos, (v) => { st.pos = +v; draw(); });
        const list = cells();
        fb.set({ root: st.root, flats });
        fb.setMarks(list.map((c) => ({
          s: c.s, f: c.f, cls: c.iv === 0 ? 'root' : 'on',
          label: st.labels === 'notes' ? Theory.noteName(c.midi, flats) : st.labels === 'intervals' ? Theory.intervalNames[c.iv] : String(c.deg + 1),
        })));
        // info panel
        const names = sc.iv.map((iv) => Theory.noteName(st.root + iv, flats));
        const steps = sc.iv.map((iv, i) => { const nx = i + 1 < sc.iv.length ? sc.iv[i + 1] : 12; const d = nx - iv; return d === 1 ? 'H' : d === 2 ? 'W' : d === 3 ? 'W+H' : d + 'st'; });
        host.querySelector('#info').innerHTML = `
          <h3>${Theory.noteName(st.root, flats)} ${sc.name}</h3>
          <p>${sc.mood}</p>
          <div class="kv"><span>Notes</span><b>${names.join(' · ')}</b></div>
          <div class="kv"><span>Intervals</span><b>${sc.iv.map((i) => Theory.intervalNames[i]).join(' · ')}</b></div>
          <div class="kv"><span>Steps</span><b>${steps.join(' – ')}</b></div>
          <div class="kv"><span>Used in</span><b style="font-weight:600">${sc.use}</b></div>
          <p class="hint" style="margin:10px 0 0">W = whole step (2 frets), H = half step (1 fret).</p>`;
      }

      // play the scale: visible position notes in pitch order, or one octave from the lowest root
      let playTimer = null;
      host.querySelector('#play').addEventListener('click', () => {
        Audio2.ensure();
        let list = cells();
        const byMidi = new Map();
        if (st.pos === 0) {
          const lowRoot = list.filter((c) => c.iv === 0).sort((a, b) => a.midi - b.midi)[0];
          const rf = lowRoot.f;
          list = list.filter((c) => c.midi >= lowRoot.midi && c.midi <= lowRoot.midi + 12);
          list.sort((a, b) => Math.abs(a.f - rf) - Math.abs(b.f - rf));
        }
        list.forEach((c) => { if (!byMidi.has(c.midi)) byMidi.set(c.midi, c); });
        const up = [...byMidi.values()].sort((a, b) => a.midi - b.midi);
        const seq = up.concat(up.slice(0, -1).reverse());
        const step = 60 / (+host.querySelector('#bpm').value) / 2;
        clearTimeout(playTimer);
        Audio2.sequence(seq.map((c) => c.midi), step, (i) => { const c = seq[i]; fb.flash(c.s, c.f); });
      });

      // backing drone: root power chord + bass pulse via transport
      const droneBtn = host.querySelector('#drone');
      let droning = false;
      function stopDrone() { Audio2.transport.stop(); droning = false; droneBtn.textContent = 'Backing drone'; droneBtn.classList.remove('primary'); }
      droneBtn.addEventListener('click', () => {
        if (droning) return stopDrone();
        droning = true; droneBtn.textContent = '■ Stop drone'; droneBtn.classList.add('primary');
        const isMinor = scale().iv.includes(3);
        Audio2.transport.start({
          bpm: +host.querySelector('#bpm').value, sub: 2,
          onStep(step, t) {
            const r = 40 + ((st.root - 4 + 12) % 12); // root on low E
            const s8 = step % 8;
            if (s8 === 0) Audio2.strum([r, r + 7, r + 12, r + (isMinor ? 15 : 16)], { when: t, vel: 0.75 });
            else if (s8 % 2 === 0) Audio2.pluck(r, t, 0.5);
          },
        });
      });
      const bpm = host.querySelector('#bpm');
      bpm.value = st.bpm;
      host.querySelector('#bpmVal').textContent = bpm.value;
      bpm.addEventListener('input', () => { host.querySelector('#bpmVal').textContent = bpm.value; Audio2.transport.setBpm(+bpm.value); });

      draw();
    },
    unmount() { Audio2.transport.stop(); },
  });
})();
