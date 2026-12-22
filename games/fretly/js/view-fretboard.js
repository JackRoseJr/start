/* Fretboard explorer view */
App.register({
  id: 'fretboard', title: 'Fretboard', icon: '', order: 1,
  blurb: 'Tap any fret to hear it. Find every note on the neck.',
  mount(host) {
    const progress = Store.get('progress', {});
    progress.fretboard = true; Store.set('progress', progress);

    let state = { labels: 'notes', note: -1, tuning: Store.get('tuning', 'standard'), flats: false, frets: 15 };
    Theory.setTuning(state.tuning);

    host.appendChild(App.h(`<div>
      <div class="card">
        <h2>Fretboard Explorer</h2>
        <p>Every dot is a place to put a finger. Tap or click anywhere on the neck to hear it. Pick a note below to light up every spot where it lives.</p>
        <div class="controls">
          <label>Labels <span id="labelSeg"></span></label>
          <label>Tuning <select id="tuning"></select></label>
          <label>Frets <span id="fretSeg"></span></label>
          <label><input type="checkbox" id="flats"> Use flats</label>
        </div>
        <div class="fb-wrap" id="fb"></div>
        <p class="hint" style="margin:10px 0 0">Tip: the dots at frets 3, 5, 7, 9 and 12 are your landmarks. Fret 12 is the same note as the open string, one octave higher.</p>
      </div>
      <div class="grid cols2" style="margin-top:16px">
        <div class="card">
          <h3>Find a note</h3>
          <p>Select a note to highlight it everywhere on the neck. The orange-red dot is your selected note.</p>
          <div class="notes-row" id="noteRow"></div>
        </div>
        <div class="card">
          <h3>Open strings</h3>
          <p>Play each open string, from thick (6) to thin (1). A classic memory phrase: <b>E</b>ddie <b>A</b>te <b>D</b>ynamite, <b>G</b>ood <b>B</b>ye <b>E</b>ddie.</p>
          <div class="strings-play" id="openStr"></div>
          <div style="margin-top:12px"><button class="btn" id="strumOpen">Strum all open strings</button></div>
        </div>
      </div></div>`));

    const fbHost = host.querySelector('#fb');
    const fb = new Fretboard(fbHost, { frets: state.frets, labels: state.labels, flats: state.flats });

    function refresh() {
      fb.set({ frets: state.frets, labels: state.labels, flats: state.flats, root: state.note < 0 ? 0 : state.note });
      if (state.note >= 0) fb.setHighlightPcs([state.note]); else fb.setHighlightPcs(null);
      drawNotes(); drawOpen();
    }

    App.seg(host.querySelector('#labelSeg'),
      [{ label: 'Notes', value: 'notes' }, { label: 'Fret #', value: 'frets' }, { label: 'Off', value: 'none' }],
      state.labels, (v) => { state.labels = v; refresh(); });
    App.seg(host.querySelector('#fretSeg'),
      [{ label: '12', value: 12 }, { label: '15', value: 15 }, { label: '19', value: 19 }],
      state.frets, (v) => { state.frets = +v; refresh(); });

    const sel = host.querySelector('#tuning');
    Object.keys(Theory.TUNINGS).forEach((k) => {
      const o = document.createElement('option'); o.value = k; o.textContent = Theory.TUNINGS[k].name; sel.appendChild(o);
    });
    sel.value = state.tuning;
    sel.addEventListener('change', () => {
      state.tuning = sel.value; Store.set('tuning', state.tuning); Theory.setTuning(state.tuning); refresh();
    });
    host.querySelector('#flats').addEventListener('change', (e) => { state.flats = e.target.checked; refresh(); });

    function drawNotes() {
      const row = host.querySelector('#noteRow'); row.innerHTML = '';
      const names = state.flats ? Theory.FLAT_NAMES : Theory.NOTE_NAMES;
      const all = document.createElement('button');
      all.className = 'chip' + (state.note < 0 ? ' active' : ''); all.textContent = 'All';
      all.addEventListener('click', () => { state.note = -1; refresh(); });
      row.appendChild(all);
      names.forEach((n, i) => {
        const b = document.createElement('button');
        b.className = 'chip' + (state.note === i ? ' active' : ''); b.textContent = n;
        b.addEventListener('click', () => {
          state.note = i; refresh();
          // play the lowest instance for feedback
          for (let s = 0; s < 6; s++) {
            let f = (i - Theory.pitchClass(Theory.tuning[s]) + 12) % 12;
            if (s >= 0) { Audio2.pluckString(s, f); break; }
          }
        });
        row.appendChild(b);
      });
    }
    function drawOpen() {
      const row = host.querySelector('#openStr'); row.innerHTML = '';
      for (let s = 0; s < 6; s++) {
        const b = document.createElement('button');
        b.className = 'btn';
        b.textContent = Theory.stringLabels[s] + ' · ' + Theory.noteName(Theory.tuning[s], state.flats);
        b.addEventListener('click', () => { Audio2.pluckString(s, 0); fb.flash(s, 0); });
        row.appendChild(b);
      }
    }
    host.querySelector('#strumOpen').addEventListener('click', () => {
      Audio2.strum(Theory.tuning.slice());
    });
    refresh();
  },
});
