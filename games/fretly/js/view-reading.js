/* Rhythm reading: notation, counting, listen & tap-along drills. Time unit: 12 ticks per beat. */
(function () {
  const N = (d) => ({ d }), R = (d) => ({ d, rest: true });
  // blocks: arrays of events; total ticks must be a multiple of 12; `beats` = length in beats
  const B = {
    q: [N(12)], qr: [R(12)], h: [N(24)], hr: [R(24)], w: [N(48)],
    ee: [N(6), N(6)], er_e: [R(6), N(6)], e_er: [N(6), R(6)],
    ssss: [N(3), N(3), N(3), N(3)], ess: [N(6), N(3), N(3)], sse: [N(3), N(3), N(6)],
    dq_e: [N(18), N(6)], de_s: [N(9), N(3)], trip: [N(4), N(4), N(4)],
  };
  const LEVELS = [
    { id: 1, title: 'Quarter notes & rests', blocks: ['q', 'q', 'q', 'qr'], learn: [['q', 'Quarter note', '1 beat'], ['qr', 'Quarter rest', '1 beat of silence']],
      text: 'A <b>quarter note</b> lasts one beat. Count "1, 2, 3, 4" steadily and play on every number that has a note. A <b>rest</b> means stay silent for that beat, but keep counting!' },
    { id: 2, title: 'Half & whole notes', blocks: ['q', 'q', 'qr', 'h', 'h', 'hr', 'w'], learn: [['h', 'Half note', '2 beats'], ['w', 'Whole note', '4 beats'], ['hr', 'Half rest', '2 beats of silence']],
      text: 'A <b>half note</b> (hollow head with a stem) rings for two beats; a <b>whole note</b> (no stem) rings for the whole bar. Play once and let it ring while you keep counting.' },
    { id: 3, title: 'Eighth notes', blocks: ['q', 'ee', 'ee', 'qr', 'h'], learn: [['ee', 'Two eighth notes', '½ beat each, joined by a beam']],
      text: 'Eighth notes split a beat in two. Count "<b>1 + 2 + 3 + 4 +</b>" ("one and two and…"). Numbers land on the beat, "+" lands halfway between.' },
    { id: 4, title: 'Eighth rests & offbeats', blocks: ['q', 'ee', 'er_e', 'er_e', 'e_er', 'qr'], learn: [['er_e', 'Eighth rest + eighth', 'play on the "+" only'], ['e_er', 'Eighth + eighth rest', 'play on the number only']],
      text: 'Playing on the "+" instead of the number is called <b>syncopation</b>. It\'s what makes rhythms groove. Keep your foot tapping the numbers and land the note between taps.' },
    { id: 5, title: 'Sixteenth notes', blocks: ['q', 'ee', 'ssss', 'ess', 'sse'], learn: [['ssss', 'Four sixteenths', '¼ beat each, double beam'], ['ess', 'Eighth + two sixteenths', '"1 + a"'], ['sse', 'Two sixteenths + eighth', '"1 e +"']],
      text: 'Sixteenths split each beat in four. Count "<b>1 e + a, 2 e + a</b>…". Start slow: the syllables must stay perfectly even.' },
    { id: 6, title: 'Dotted rhythms', blocks: ['q', 'ee', 'dq_e', 'dq_e', 'de_s', 'qr'], learn: [['dq_e', 'Dotted quarter + eighth', '1½ beats + ½ beat'], ['de_s', 'Dotted eighth + sixteenth', '"1 . . a" (long-short)']],
      text: 'A <b>dot</b> adds half the note\'s value. A dotted quarter lasts 1½ beats, so the next note lands on a "+". Very common in pop and rock.' },
    { id: 7, title: 'Triplets', blocks: ['q', 'ee', 'trip', 'trip', 'qr'], learn: [['trip', 'Eighth-note triplet', '3 even notes in 1 beat']],
      text: 'A <b>triplet</b> squeezes three even notes into one beat. Count "<b>1-trip-let, 2-trip-let</b>". It feels rounder and rolling compared to straight eighths.' },
  ];

  function generate(level) {
    const L = LEVELS[level - 1];
    for (let tries = 0; tries < 200; tries++) {
      const bars = [];
      for (let b = 0; b < 2; b++) {
        const ev = []; let beat = 0;
        while (beat < 4) {
          const key = L.blocks[Math.floor(Math.random() * L.blocks.length)];
          const blk = B[key]; const len = blk.reduce((a, e) => a + e.d, 0) / 12;
          if (beat + len > 4) continue;
          if (len === 2 && beat % 2) continue; // half notes / dotted quarters start on beats 1 or 3
          if (len === 4 && beat !== 0) continue;
          blk.forEach((e) => ev.push(Object.assign({}, e)));
          beat += len;
        }
        bars.push(ev);
      }
      const notes = bars.flat().filter((e) => !e.rest).length;
      const usesNew = level === 1 || bars.flat().length !== notes || bars.some((bar) => bar.some((e) => e.d % 12 || e.d > 12));
      if (notes >= 3 && usesNew && !bars.some((bar) => bar.every((e) => e.rest))) return bars;
    }
    return [[N(12), N(12), N(12), N(12)], [N(12), N(12), N(12), N(12)]];
  }

  // ---- notation drawing ----
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const COUNT = (tick) => { const b = Math.floor(tick / 12) + 1, r = tick % 12; return r === 0 ? String(b) : r === 3 ? 'e' : r === 6 ? '+' : r === 9 ? 'a' : r === 4 ? 'trip' : r === 8 ? 'let' : '·'; };
  /** draws one bar; returns array of {x, tick} for each event (for highlighting) */
  function drawBar(svg, ev, x0, w, opts) {
    const LINE = 62, HEAD = 62, STEM = 28;
    mk('line', { x1: x0, x2: x0 + w, y1: LINE, y2: LINE, class: 'rn-line' }, svg);
    mk('line', { x1: x0 + w, x2: x0 + w, y1: LINE - 24, y2: LINE + 24, class: 'rn-bar' }, svg);
    const pad = 22, usable = w - pad * 2;
    const xs = []; let tick = 0;
    ev.forEach((e) => { xs.push({ x: x0 + pad + (tick / 48) * usable, tick, e }); tick += e.d; });
    // beam groups: consecutive non-rest notes shorter than a beat inside the same beat (or dotted pairs)
    const groups = []; let cur = [];
    xs.forEach((p, i) => {
      const beam = !p.e.rest && p.e.d < 12;
      const beatOf = Math.floor(p.tick / 12);
      if (beam && cur.length && Math.floor(cur[0].tick / 12) === beatOf) cur.push(p);
      else { if (cur.length) groups.push(cur); cur = beam ? [p] : []; }
      if (!beam && cur.length) { groups.push(cur); cur = []; }
      if (i === xs.length - 1 && cur.length) groups.push(cur);
    });
    // dotted quarter + eighth: no beam (eighth gets a flag); dotted eighth + sixteenth: beam
    const beamed = new Set(); groups.filter((g) => g.length > 1).forEach((g) => g.forEach((p) => beamed.add(p)));
    xs.forEach((p) => {
      const g = mk('g', { class: 'rn-ev' }, svg); p.g = g;
      const { e, x } = p;
      if (e.rest) {
        if (e.d === 12) mk('path', { d: `M${x - 3},${LINE - 16} l7,8 l-6,6 l7,8 c-6,-3 -9,1 -5,7`, class: 'rn-rest' }, g);
        else if (e.d === 6) { mk('circle', { cx: x - 2, cy: LINE - 6, r: 3, class: 'rn-fill' }, g); mk('path', { d: `M${x - 2},${LINE - 5} q5,2 7,-3 l-6,18`, class: 'rn-rest' }, g); }
        else if (e.d === 24) mk('rect', { x: x - 7, y: LINE - 6, width: 14, height: 6, class: 'rn-fill' }, g);
        else mk('rect', { x: x - 7, y: LINE, width: 14, height: 6, class: 'rn-fill' }, g);
      } else {
        const hollow = e.d >= 24;
        mk('ellipse', { cx: x, cy: HEAD, rx: 7, ry: 5, transform: `rotate(-20 ${x} ${HEAD})`, class: hollow ? 'rn-hollow' : 'rn-fill' }, g);
        if (e.d === 18 || e.d === 9) mk('circle', { cx: x + 12, cy: HEAD - 2, r: 2.2, class: 'rn-fill' }, g);
        if (e.d < 48) mk('line', { x1: x + 6, x2: x + 6, y1: HEAD - 2, y2: HEAD - STEM - 6, class: 'rn-stem' }, g);
        if (!beamed.has(p) && e.d < 12) {
          const flags = e.d <= 3 ? 2 : 1;
          for (let f = 0; f < flags; f++) mk('path', { d: `M${x + 6},${HEAD - STEM - 6 + f * 7} q9,6 5,16`, class: 'rn-flag' }, g);
        }
      }
      const t = mk('text', { x, y: LINE + 36, 'text-anchor': 'middle', class: 'rn-count' + (p.tick % 12 === 0 ? ' beat' : '') }, g);
      t.textContent = opts.counts ? COUNT(p.tick) : '';
    });
    groups.filter((g) => g.length > 1).forEach((gp) => {
      const y = HEAD - STEM - 6, xa = gp[0].x + 6, xb = gp[gp.length - 1].x + 6;
      mk('rect', { x: xa - 0.8, y: y - 1, width: xb - xa + 1.6, height: 5, class: 'rn-fill' }, svg);
      // second beam for sixteenths
      gp.forEach((p, i) => {
        if (p.e.d > 3) return;
        const nb = gp[i + 1] && gp[i + 1].e.d <= 3 ? gp[i + 1] : null;
        const pb = gp[i - 1] && gp[i - 1].e.d <= 3 ? gp[i - 1] : null;
        if (nb) mk('rect', { x: p.x + 6 - 0.8, y: y + 7, width: nb.x - p.x + 1.6, height: 5, class: 'rn-fill' }, svg);
        else if (!pb) { const dir = i === gp.length - 1 ? -9 : 9; mk('rect', { x: Math.min(p.x + 6, p.x + 6 + dir), y: y + 7, width: 9, height: 5, class: 'rn-fill' }, svg); }
      });
      if (gp.every((p) => p.e.d === 4)) { const tt = mk('text', { x: (xa + xb) / 2, y: y - 6, 'text-anchor': 'middle', class: 'rn-trip' }, svg); tt.textContent = '3'; }
    });
    return xs;
  }

  App.register({
    id: 'reading', title: 'Read Rhythm', icon: '', order: 4.2,
    blurb: 'Learn to read and count rhythms: quarters to triplets, with tap-along drills.',
    mount(host) {
      const progress = Store.get('progress', {}); progress.reading = true; Store.set('progress', progress);
      const best = Store.get('readingBest', {});
      const st = Object.assign({ level: 1, bpm: 70, counts: true, swing: false, guide: true }, Store.get('readingOpts', {}));
      const save = () => Store.set('readingOpts', { level: st.level, bpm: st.bpm, counts: st.counts, swing: st.swing, guide: st.guide });
      let bars = generate(st.level), marks = [], mode = null, expected = [], score = null;

      host.appendChild(App.h(`<div>
        <div class="card">
          <h2>Read Rhythm</h2>
          <p>Rhythm notation shows <i>when</i> to play and for how long. Work through the levels: read the rhythm, count it out loud, listen, then tap it in time. Score 80% or better to pass a level.</p>
          <div class="level-row" id="levels"></div>
        </div>
        <div class="card" id="lesson"></div>
        <div class="card">
          <div class="q-head"><h3 style="margin:0">Read it, then tap it</h3><div class="qstats" id="rStats"></div></div>
          <div class="rn-wrap" id="notation"></div>
          <div class="controls" style="margin-top:12px">
            <button class="btn" id="listen">Listen</button>
            <button class="btn primary" id="tapGo">Tap it</button>
            <button class="btn" id="next">New rhythm ↻</button>
            <label>Tempo <input type="range" id="rbpm" min="40" max="140"> <b id="rbpmVal"></b></label>
          </div>
          <div class="controls">
            <label><input type="checkbox" id="counts"> Show counting</label>
            <label><input type="checkbox" id="guide"> Play the rhythm while I tap</label>
            <label id="swingL"><input type="checkbox" id="swing"> Swing the eighths</label>
          </div>
          <div class="trainer">
            <button class="pad" id="rPad">TAP<br><small>or press Space</small></button>
            <div class="score">
              <div class="judge" id="rJudge" role="status" aria-live="polite">Press Listen or Tap it</div>
              <div class="stats" id="rTally"></div>
              <div class="timeline" id="rTl"><div class="tl-center"></div></div>
              <div class="hint">Dots left of center = early, right = late.</div>
            </div>
          </div>
        </div>
      </div>`));
      const $ = (s) => host.querySelector(s);

      function drawLevels() {
        const box = $('#levels'); box.innerHTML = '';
        LEVELS.forEach((L) => {
          const b = App.h(`<button class="lvl${L.id === st.level ? ' active' : ''}${best[L.id] >= 80 ? ' passed' : ''}"><span class="ln">${best[L.id] >= 80 ? '✓' : L.id}</span><span>${L.title}</span>${best[L.id] != null ? `<small>best ${best[L.id]}%</small>` : ''}</button>`);
          b.addEventListener('click', () => { stop(); st.level = L.id; save(); bars = generate(st.level); drawAll(); });
          box.appendChild(b);
        });
      }
      function drawLesson() {
        const L = LEVELS[st.level - 1];
        const el = $('#lesson');
        el.innerHTML = `<div class="tag">Level ${L.id} of ${LEVELS.length}</div><h2 style="margin-top:.4em">${L.title}</h2><p class="lt" style="color:var(--text);opacity:.9">${L.text}</p><div class="legend" id="legend"></div>`;
        L.learn.forEach(([key, name, desc]) => {
          const card = App.h(`<button class="legend-item"><div class="lg-svg"></div><b>${name}</b><span>${desc}</span></button>`);
          const svg = mk('svg', { viewBox: '0 0 150 110', class: 'rn-svg mini' }, card.querySelector('.lg-svg'));
          const ev = B[key].map((e) => Object.assign({}, e));
          const len = ev.reduce((a, e) => a + e.d, 0);
          drawBar(svg, ev, 0, 44 + (110 * 48) / len, { counts: true });
          card.addEventListener('click', () => playEvents([ev], false, true));
          el.querySelector('#legend').appendChild(card);
        });
        $('#swingL').hidden = st.level < 3;
      }
      function drawNotation() {
        const box = $('#notation'); box.innerHTML = ''; marks = [];
        bars.forEach((ev) => {
          const svg = mk('svg', { viewBox: '0 0 360 110', class: 'rn-svg', role: 'img', 'aria-label': 'Rhythm notation' }, box);
          marks.push(...drawBar(svg, ev, 6, 348, { counts: st.counts }));
        });
        const r = best[st.level];
        $('#rStats').innerHTML = `<span>Level best <b>${r != null ? r + '%' : '–'}</b></span><span>Pass mark <b>80%</b></span>`;
      }
      function drawAll() { drawLevels(); drawLesson(); drawNotation(); }

      // ---- timing ----
      function onsets(barsList) {
        const out = []; let t = 0;
        barsList.forEach((ev) => ev.forEach((e, i) => {
          let at = t;
          if (st.swing && st.level >= 3 && at % 12 === 6 && e.d === 6 && (i === 0 || true)) at += 2;
          if (!e.rest) out.push({ tick: at, idx: out.length, mark: null });
          t += e.d;
        }));
        return out;
      }
      function highlight(i) { marks.forEach((m, j) => m.g.classList.toggle('now', j === i)); }
      function stop() {
        Audio2.transport.stop(); mode = null;
        $('#listen').textContent = 'Listen'; $('#tapGo').textContent = 'Tap it';
        highlight(-1);
      }
      function playEvents(barsList, tap, short) {
        Audio2.ensure(); stop();
        const ons = onsets(barsList);
        const total = barsList.length * 48;
        const ci = short ? 0 : 48;
        // map onset ticks -> mark index (one mark per event)
        let ei = 0, tt = 0; const evStart = [];
        barsList.forEach((ev) => ev.forEach((e) => { evStart.push({ tick: tt, rest: e.rest, i: ei++ }); tt += e.d; }));
        mode = tap ? 'tap' : 'listen';
        if (tap) { expected = []; score = { P: 0, G: 0, O: 0, M: 0, X: 0 }; $('#rTl').querySelectorAll('.tl-dot').forEach((d) => d.remove()); tally(); judge(st.level ? 'Count-in…' : '', ''); }
        (tap ? $('#tapGo') : $('#listen')).textContent = '■ Stop';
        const sub = 12;
        Audio2.transport.start({
          bpm: st.bpm, sub,
          onStep(step, t) {
            if (step < ci) {
              if (step % 12 === 0) Audio2.click(t, step === 0);
              return;
            }
            const k = step - ci;
            if (k >= total) {
              if (k === total) setTimeout(() => { if (mode) finish(tap); }, Audio2.transport.delayFor(t) + 250);
              return;
            }
            if (k % 12 === 0 && !short) Audio2.click(t, k % 48 === 0, true);
            if (tap && k === 0) setTimeout(() => judge('Go!', ''), Audio2.transport.delayFor(t));
            const on = ons.find((o) => o.tick === k);
            if (on) {
              if (!tap || st.guide) Audio2.drum('snare', t, tap ? 0.35 : 0.7);
              if (!tap || st.guide) Audio2.pluck(52, t, tap ? 0.25 : 0.5);
              if (tap) expected.push({ t, hit: false });
            }
            const ev = evStart.find((e) => e.tick === k || (st.swing && st.level >= 3 && e.tick + 2 === k && e.tick % 12 === 6));
            if (ev && !short) setTimeout(() => { if (mode) highlight(ev.i); }, Audio2.transport.delayFor(t));
            if (tap) {
              const c = Audio2.ctx.currentTime;
              expected.forEach((e) => { if (!e.hit && !e.missed && e.t < c - 0.2) { e.missed = true; score.M++; tally(); judge('Missed', 'miss'); } });
            }
          },
        });
      }
      function finish(tap) {
        if (tap && score) {
          const c = Audio2.ctx.currentTime;
          expected.forEach((e) => { if (!e.hit && !e.missed) { e.missed = true; score.M++; } });
          const acc = accuracy();
          tally();
          const prev = best[st.level];
          if (prev == null || acc > prev) { best[st.level] = acc; Store.set('readingBest', best); }
          judge(acc >= 80 ? `${acc}%: level passed! ` : `${acc}%: try again or slow down`, acc >= 80 ? 'perfect' : 'off');
          drawLevels(); drawNotation();
          void c;
        }
        stop();
      }
      const accuracy = () => { const tot = expected.length + score.X; return tot ? Math.round(((score.P + score.G * 0.7 + score.O * 0.3) / tot) * 100) : 0; };
      function tally() { if (score) $('#rTally').innerHTML = `<span>Perfect <b>${score.P}</b></span><span>Good <b>${score.G}</b></span><span>Off <b>${score.O}</b></span><span>Missed <b>${score.M}</b></span><span>Extra <b>${score.X}</b></span>`; }
      function judge(text, cls) { const j = $('#rJudge'); j.textContent = text; j.className = 'judge ' + cls; }
      function hit() {
        Audio2.ensure();
        const pad = $('#rPad'); pad.classList.add('down'); setTimeout(() => pad.classList.remove('down'), 90);
        Audio2.drum('snare', null, 0.6);
        if (mode !== 'tap') return;
        const now = Audio2.ctx.currentTime;
        let bestE = null;
        expected.forEach((e) => { if (!e.hit && !e.missed && Math.abs(e.t - now) < 0.2 && (!bestE || Math.abs(e.t - now) < Math.abs(bestE.t - now))) bestE = e; });
        if (!bestE) { score.X++; tally(); judge('Extra tap', 'off'); return; }
        bestE.hit = true;
        const err = (now - bestE.t) * 1000, a = Math.abs(err);
        if (a < 50) { score.P++; judge('Perfect!', 'perfect'); } else if (a < 110) { score.G++; judge(err < 0 ? 'Good, a bit early' : 'Good, a bit late', 'good'); } else { score.O++; judge(err < 0 ? 'Early' : 'Late', 'off'); }
        tally();
        const d = document.createElement('span'); d.className = 'tl-dot ' + (a < 50 ? 'p' : a < 110 ? 'g' : 'o');
        d.style.left = (50 + Math.max(-48, Math.min(48, err / 4))) + '%'; $('#rTl').appendChild(d);
      }

      // ---- controls ----
      const rb = $('#rbpm'); rb.value = st.bpm; $('#rbpmVal').textContent = st.bpm;
      rb.addEventListener('input', () => { st.bpm = +rb.value; $('#rbpmVal').textContent = rb.value; save(); Audio2.transport.setBpm(st.bpm); });
      [['counts', 'counts'], ['guide', 'guide'], ['swing', 'swing']].forEach(([id, k]) => { const el = $('#' + id); el.checked = st[k]; el.addEventListener('change', () => { st[k] = el.checked; save(); if (k === 'counts') drawNotation(); }); });
      $('#listen').addEventListener('click', () => (mode === 'listen' ? stop() : playEvents(bars, false)));
      $('#tapGo').addEventListener('click', () => (mode === 'tap' ? stop() : playEvents(bars, true)));
      $('#next').addEventListener('click', () => { stop(); bars = generate(st.level); drawNotation(); judge('New rhythm: read it first', ''); });
      $('#rPad').addEventListener('pointerdown', (e) => { e.preventDefault(); hit(); });
      this._key = (e) => { if (e.code !== 'Space' || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return; e.preventDefault(); if (!e.repeat) hit(); };
      window.addEventListener('keydown', this._key);
      this._stop = stop;
      drawAll();
    },
    unmount() { if (this._stop) this._stop(); window.removeEventListener('keydown', this._key); },
  });
  window.RHYTHM_LEVELS = LEVELS;
  window.RHYTHM_GEN = generate;
})();
