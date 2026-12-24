/* Rhythm: metronome with speed trainer + strum timing trainer */
(function () {
  const TEMPO_NAMES = [[40, 'Grave'], [60, 'Largo'], [66, 'Larghetto'], [76, 'Adagio'], [108, 'Andante'], [120, 'Moderato'], [156, 'Allegro'], [176, 'Vivace'], [200, 'Presto'], [999, 'Prestissimo']];
  const tempoName = (b) => (TEMPO_NAMES.find(([m]) => b < m) || [0, ''])[1];
  const SIGS = { '2/4': { beats: 2, acc: [0] }, '3/4': { beats: 3, acc: [0] }, '4/4': { beats: 4, acc: [0] }, '6/8': { beats: 6, acc: [0, 3] } };
  const PATTERNS = [
    { name: 'Down on every beat', steps: 'D.D.D.D.', level: 'Beginner' },
    { name: 'Down-up eighths', steps: 'DUDUDUDU', level: 'Beginner' },
    { name: 'Folk / "Old Faithful" (D DU UDU)', steps: 'D.DU.UDU', level: 'Beginner' },
    { name: 'Rock push (D D DU D DU)', steps: 'D.D.DUDU', level: 'Intermediate' },
    { name: 'Reggae offbeat (skank)', steps: '.U.U.U.U', level: 'Intermediate' },
    { name: 'Island (D DU UDU, accent 3)', steps: 'D.DU.UD.', level: 'Intermediate' },
  ];

  App.register({
    id: 'rhythm', title: 'Rhythm', icon: '', order: 4,
    blurb: 'Metronome, speed trainer and a strumming timing game.',
    mount(host) {
      const progress = Store.get('progress', {}); progress.rhythm = true; Store.set('progress', progress);
      const m = Object.assign({ bpm: 90, sig: '4/4', sub: 1, ramp: false, rampBy: 5, rampEvery: 4, rampMax: 160 }, Store.get('metro', {}));
      const saveM = () => Store.set('metro', m);

      host.appendChild(App.h(`<div>
        <div class="card metro">
          <h2>Metronome</h2>
          <p>Practicing with a click is the fastest way to tight timing. Start slow enough to play perfectly, then speed up.</p>
          <div class="metro-main">
            <button class="btn sm" id="minus" aria-label="Slower">−</button>
            <div class="metro-bpm"><b id="bpmBig">90</b><span>BPM · <i id="tname"></i></span></div>
            <button class="btn sm" id="plus" aria-label="Faster">+</button>
          </div>
          <input type="range" id="bpm" min="30" max="240" class="wide-range" aria-label="Tempo">
          <div class="beats" id="beats"></div>
          <div class="controls" style="justify-content:center">
            <label>Time <span id="sigSeg"></span></label>
            <label>Clicks <span id="subSeg"></span></label>
          </div>
          <div class="controls" style="justify-content:center">
            <button class="btn primary" id="go" style="min-width:120px">▶ Start</button>
            <button class="btn" id="tap">Tap tempo</button>
            <label class="ramp"><input type="checkbox" id="ramp"> Speed trainer: +<select id="rampBy"><option>2</option><option>5</option><option>10</option></select> BPM every <select id="rampEvery"><option>2</option><option>4</option><option>8</option></select> bars, up to <input type="number" id="rampMax" min="40" max="240" style="width:64px"></label>
          </div>
        </div>

        <div class="card">
          <h2>Strum Timing Trainer</h2>
          <p>Choose a style, then a strumming pattern. After a one-bar count-in, tap the pad (or press <span class="kbd">Space</span>) on every strum, muted strum and bass note. You'll see how close each strum lands to the beat.</p>
          <div class="controls">
            <label>Style <select id="patStyle"></select></label>
            <label>Pattern <select id="pat"></select></label>
            <label>Tempo <input type="range" id="tbpm" min="50" max="140" value="70"> <b id="tbpmVal">70</b></label>
            <label><input type="checkbox" id="guide" checked> Play the pattern as a guide</label>
          </div>
          <div class="beat-row" id="tBeats"></div>
          <p class="hint" id="patNote"></p>
          <div class="trainer">
            <button class="pad" id="pad">TAP<br><small>or press Space</small></button>
            <div class="score">
              <div class="judge" id="judge" role="status" aria-live="polite">Ready</div>
              <div class="stats"><span>Perfect <b id="sP">0</b></span><span>Good <b id="sG">0</b></span><span>Off <b id="sO">0</b></span><span>Missed <b id="sM">0</b></span></div>
              <div class="acc">Accuracy <b id="acc">–</b></div>
              <div class="timeline" id="timeline"><div class="tl-center"></div></div>
              <div class="hint">Dots left of center = early, right = late.</div>
            </div>
          </div>
          <div class="controls" style="margin-top:12px"><button class="btn primary" id="tgo">▶ Start trainer</button></div>
        </div>
        <div class="card">
          <h2>Pattern editor</h2>
          <p>Design your own strumming pattern. Click a box to cycle it: <b>·</b> (miss the strings) → <b>↓</b> down → <b>↑</b> up. Keep your hand moving down on the numbers and up on the "+", even when you skip a strum.</p>
          <div class="pe-grid" id="peGrid"></div>
          <div class="controls" style="margin-top:12px">
            <label style="flex:1 1 220px">Name <input type="text" id="peName" class="txt" placeholder="My pattern"></label>
            <button class="btn" id="peHear">▶ Hear it</button>
            <button class="btn primary" id="peSave">Save &amp; practice</button>
          </div>
          <p class="hint" id="peHint" role="status"></p>
          <div class="notes-row" id="peMine"></div>
        </div>
      </div>`));

      // ---------- metronome ----------
      const $ = (s) => host.querySelector(s);
      const bpm = $('#bpm');
      function setBpm(v, fromRamp) {
        m.bpm = Math.max(30, Math.min(240, Math.round(v)));
        bpm.value = m.bpm; $('#bpmBig').textContent = m.bpm; $('#tname').textContent = tempoName(m.bpm);
        Audio2.transport.setBpm(m.bpm);
        if (!fromRamp) saveM();
      }
      bpm.addEventListener('input', () => setBpm(+bpm.value));
      $('#minus').addEventListener('click', () => setBpm(m.bpm - 1));
      $('#plus').addEventListener('click', () => setBpm(m.bpm + 1));
      function drawBeats() {
        const b = $('#beats'); b.innerHTML = '';
        for (let i = 0; i < SIGS[m.sig].beats; i++) b.appendChild(App.h(`<span class="mb${SIGS[m.sig].acc.includes(i) ? ' acc' : ''}">${i + 1}</span>`));
      }
      App.seg($('#sigSeg'), Object.keys(SIGS).map((k) => ({ label: k, value: k })), m.sig, (v) => { m.sig = v; saveM(); drawBeats(); restartIfPlaying(); });
      App.seg($('#subSeg'), [{ label: '♩', value: 1 }, { label: '♪♪', value: 2 }, { label: '3', value: 3 }, { label: '♬', value: 4 }], m.sub, (v) => { m.sub = +v; saveM(); restartIfPlaying(); });
      const ramp = $('#ramp'); ramp.checked = m.ramp;
      $('#rampBy').value = m.rampBy; $('#rampEvery').value = m.rampEvery; $('#rampMax').value = m.rampMax;
      ramp.addEventListener('change', () => { m.ramp = ramp.checked; saveM(); });
      ['rampBy', 'rampEvery', 'rampMax'].forEach((k) => $('#' + k).addEventListener('change', (e) => { m[k] = +e.target.value; saveM(); }));

      let mode = null; // 'metro' | 'trainer'
      const go = $('#go');
      function stopAll() {
        Audio2.transport.stop(); mode = null;
        go.textContent = '▶ Start'; tgo.textContent = '▶ Start trainer';
        host.querySelectorAll('.mb.now,.beat.now').forEach((e) => e.classList.remove('now'));
      }
      function startMetro() {
        stopAll(); mode = 'metro'; go.textContent = '■ Stop';
        const sig = SIGS[m.sig];
        Audio2.transport.start({
          bpm: m.bpm, sub: m.sub,
          onStep(step, t) {
            const isBeat = step % m.sub === 0;
            const beat = Math.floor(step / m.sub);
            const inBar = beat % sig.beats;
            if (isBeat) Audio2.click(t, sig.acc.includes(inBar));
            else Audio2.click(t, false, true);
            if (isBeat && inBar === 0 && beat > 0 && m.ramp && (beat / sig.beats) % m.rampEvery === 0 && m.bpm < m.rampMax) {
              setTimeout(() => setBpm(Math.min(m.rampMax, m.bpm + m.rampBy), true), Audio2.transport.delayFor(t));
            }
            if (isBeat) setTimeout(() => {
              if (mode !== 'metro') return;
              host.querySelectorAll('.mb').forEach((e, i) => e.classList.toggle('now', i === inBar));
            }, Audio2.transport.delayFor(t));
          },
        });
      }
      function restartIfPlaying() { if (mode === 'metro') startMetro(); }
      go.addEventListener('click', () => (mode === 'metro' ? stopAll() : startMetro()));

      let taps = [];
      $('#tap').addEventListener('click', () => {
        const now = performance.now();
        taps = taps.filter((t) => now - t < 2500); taps.push(now);
        if (taps.length >= 2) {
          const iv = (taps[taps.length - 1] - taps[0]) / (taps.length - 1);
          setBpm(60000 / iv);
        }
      });

      // ---------- trainer ----------
      // the basics and your own patterns are numbered, because saved scores use those numbers
      let custom = Store.get('customPatterns', []);
      function patGroups() {
        const num = (list, from) => list.map((p, i) => ({ id: String(from + i), name: p.name, steps: p.steps, level: p.level }));
        const out = [{ id: 'basics', name: 'Basics', list: num(PATTERNS, 0) }].concat(StrumPatterns.groups);
        if (custom.length) out.push({ id: 'mine', name: 'My patterns', list: num(custom, PATTERNS.length) });
        return out;
      }
      const picker = StrumPatterns.picker($('#patStyle'), $('#pat'), patGroups(), () => { drawTBeats(); if (mode === 'trainer') startTrainer(); });
      function fillPatterns(selectIdx) { picker.refill(patGroups(), String(selectIdx == null ? 2 : selectIdx)); }
      fillPatterns();
      const want = Store.get('strumOpen', null); // chosen in Find
      if (want) { Store.set('strumOpen', null); picker.set(want); setTimeout(() => $('#patStyle') && $('#patStyle').scrollIntoView({ block: 'center' }), 30); }
      const tbpm = $('#tbpm');
      tbpm.addEventListener('input', () => { $('#tbpmVal').textContent = tbpm.value; if (mode === 'trainer') Audio2.transport.setBpm(+tbpm.value); });
      function drawTBeats() {
        StrumPatterns.drawRow($('#tBeats'), picker.get());
        $('#patNote').textContent = StrumPatterns.note(picker.get());
      }

      const EM = [40, 47, 52, 55, 59, 64]; // E minor for the guide and pad sound
      let expected = [];
      let score = { P: 0, G: 0, O: 0, M: 0 };
      function resetScore() {
        score = { P: 0, G: 0, O: 0, M: 0 }; expected = [];
        $('#timeline').querySelectorAll('.tl-dot').forEach((d) => d.remove());
        updScore(); $('#judge').textContent = 'Ready'; $('#judge').className = 'judge';
      }
      function updScore() {
        $('#sP').textContent = score.P; $('#sG').textContent = score.G; $('#sO').textContent = score.O; $('#sM').textContent = score.M;
        const tot = score.P + score.G + score.O + score.M;
        $('#acc').textContent = tot ? Math.round(((score.P + score.G * 0.7 + score.O * 0.3) / tot) * 100) + '%' : '–';
        if (tot >= 16) {
          const best = Store.get('rhythmBest', {});
          const k = picker.get().id + '@' + tbpm.value;
          const a = Math.round(((score.P + score.G * 0.7 + score.O * 0.3) / tot) * 100);
          if (!best[k] || a > best[k]) { best[k] = a; Store.set('rhythmBest', best); }
        }
      }
      function judge(text, cls) { const j = $('#judge'); j.textContent = text; j.className = 'judge ' + cls; }
      function startTrainer() {
        stopAll(); resetScore(); mode = 'trainer'; tgo.textContent = '■ Stop trainer';
        const { steps } = picker.get(), M = StrumPatterns.meterOf(picker.get());
        judge('Count-in…', '');
        Audio2.transport.start({
          bpm: +tbpm.value, sub: M.sub,
          onStep(step, t) {
            const bar = Math.floor(step / M.bar), inBar = step % M.bar;
            const st = bar > 0 ? (step - M.bar) % M.len : inBar; // one bar of count-in, then the pattern
            if (M.clicks.includes(inBar)) Audio2.click(t, inBar === 0, bar > 0);
            if (bar > 0) {
              const k = steps[st];
              if (k !== '.') {
                expected.push({ t, hit: false, k });
                if ($('#guide').checked) StrumPatterns.sound(k, EM, t, 0.35);
              }
            }
            // mark misses
            const c = Audio2.ctx.currentTime;
            expected.forEach((e) => { if (!e.hit && !e.missed && e.t < c - 0.2) { e.missed = true; score.M++; updScore(); judge('Missed', 'miss'); } });
            setTimeout(() => {
              if (mode !== 'trainer') return;
              if (step === M.bar) judge('Go!', '');
              host.querySelectorAll('#tBeats .beat').forEach((b, i) => b.classList.toggle('now', i === st));
            }, Audio2.transport.delayFor(t));
          },
        });
      }
      const tgo = $('#tgo');
      tgo.addEventListener('click', () => (mode === 'trainer' ? stopAll() : startTrainer()));

      function hit() {
        Audio2.ensure();
        const pad = $('#pad');
        pad.classList.add('down'); setTimeout(() => pad.classList.remove('down'), 90);
        if (mode !== 'trainer') { Audio2.strum(EM, { vel: 0.7 }); return; }
        const now = Audio2.ctx.currentTime;
        const reach = Math.min(0.2, 60 / +tbpm.value / StrumPatterns.meterOf(picker.get()).sub); // never past the next step
        let best = null;
        expected.forEach((e) => { if (!e.hit && !e.missed && Math.abs(e.t - now) < reach && (!best || Math.abs(e.t - now) < Math.abs(best.t - now))) best = e; });
        if (!best) { judge('Extra strum', 'off'); Audio2.strum(EM.slice(-4), { vel: 0.5 }); return; }
        best.hit = true;
        StrumPatterns.sound(best.k, EM, null, 0.75);
        const err = (now - best.t) * 1000;
        const a = Math.abs(err);
        if (a < 45) { score.P++; judge('Perfect!', 'perfect'); }
        else if (a < 100) { score.G++; judge(err < 0 ? 'Good, a bit early' : 'Good, a bit late', 'good'); }
        else { score.O++; judge(err < 0 ? 'Early' : 'Late', 'off'); }
        updScore();
        const tl = $('#timeline');
        const d = document.createElement('span'); d.className = 'tl-dot ' + (a < 45 ? 'p' : a < 100 ? 'g' : 'o');
        d.style.left = (50 + Math.max(-48, Math.min(48, err / 4))) + '%';
        tl.appendChild(d);
        const dots = tl.querySelectorAll('.tl-dot'); if (dots.length > 24) dots[0].remove();
      }
      $('#pad').addEventListener('pointerdown', (e) => { e.preventDefault(); hit(); });
      this._key = (e) => {
        if (e.code !== 'Space' || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
        e.preventDefault(); if (!e.repeat) hit();
      };
      window.addEventListener('keydown', this._key);

      // ---------- pattern editor ----------
      let pe = (Store.get('peDraft', 'D.DU.UDU') + '........').slice(0, 8).split('');
      const EMp = [40, 47, 52, 55, 59, 64];
      function drawPE() {
        const g = $('#peGrid'); g.innerHTML = '';
        pe.forEach((c, i) => {
          const b = App.h(`<button class="pe-cell k${c}" aria-label="Step ${i % 2 ? (i - 1) / 2 + 1 + ' and' : i / 2 + 1}: ${c === 'D' ? 'down' : c === 'U' ? 'up' : 'skip'}"><small>${i % 2 ? '+' : i / 2 + 1}</small><b>${c === 'D' ? '↓' : c === 'U' ? '↑' : '·'}</b></button>`);
          b.addEventListener('click', () => { pe[i] = c === '.' ? 'D' : c === 'D' ? 'U' : '.'; Store.set('peDraft', pe.join('')); drawPE(); });
          g.appendChild(b);
        });
        const odd = pe.some((c, i) => (c === 'D' && i % 2) || (c === 'U' && i % 2 === 0));
        $('#peHint').textContent = !pe.some((c) => c !== '.') ? 'Add at least one strum.' : odd ? 'Heads-up: down-strums usually land on numbers and up-strums on "+". Unusual patterns are fine, just harder!' : 'Looks natural for a pendulum strumming hand.';
        $('#peSave').disabled = !pe.some((c) => c !== '.');
        const mine = $('#peMine'); mine.innerHTML = '';
        custom.forEach((c, i) => {
          const chip = App.h(`<span class="chip pe-chip"><button class="link">${c.name} <code>${c.steps.replace(/\./g, '·')}</code></button><button class="x" aria-label="Delete ${c.name}">✕</button></span>`);
          chip.querySelector('.link').addEventListener('click', () => { pe = c.steps.split(''); $('#peName').value = c.name; drawPE(); });
          chip.querySelector('.x').addEventListener('click', () => { custom.splice(i, 1); Store.set('customPatterns', custom); fillPatterns(); drawTBeats(); drawPE(); });
          mine.appendChild(chip);
        });
      }
      $('#peHear').addEventListener('click', () => {
        const c = Audio2.ensure(); if (!c) return;
        const step = 60 / +tbpm.value / 2;
        for (let r = 0; r < 2; r++) pe.forEach((k, i) => {
          const t = c.currentTime + 0.05 + (r * 8 + i) * step;
          if (i % 2 === 0) Audio2.click(t, i === 0, true);
          if (k !== '.') Audio2.strum(k === 'D' ? EMp : EMp.slice(-4), { when: t, dir: k === 'D' ? 'down' : 'up', vel: k === 'D' ? 0.7 : 0.5 });
        });
      });
      $('#peSave').addEventListener('click', () => {
        const name = ($('#peName').value || '').trim() || 'My pattern ' + (custom.length + 1);
        const steps = pe.join('');
        const i = custom.findIndex((c) => c.name === name);
        if (i >= 0) custom[i] = { name, steps }; else custom.push({ name, steps });
        Store.set('customPatterns', custom);
        fillPatterns(PATTERNS.length + (i >= 0 ? i : custom.length - 1));
        drawTBeats(); drawPE();
        $('#pat').scrollIntoView({ behavior: 'smooth', block: 'center' });
        $('#peHint').textContent = `✓ Saved "${name}". It's selected in the trainer above.`;
      });
      drawPE();

      setBpm(m.bpm); drawBeats(); drawTBeats();
    },
    unmount() { Audio2.transport.stop(); window.removeEventListener('keydown', this._key); },
  });
})();
