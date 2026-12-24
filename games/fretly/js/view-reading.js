/* Rhythm reading: notation, counting, listen & tap-along drills. Time unit: 12 ticks per beat. */
(function () {
  const N = (d) => ({ d }), R = (d) => ({ d, rest: true });
  // blocks: arrays of events; total ticks must be a multiple of 12; `beats` = length in beats
  const B = {
    q: [N(12)], qr: [R(12)], h: [N(24)], hr: [R(24)], w: [N(48)],
    ee: [N(6), N(6)], er_e: [R(6), N(6)], e_er: [N(6), R(6)],
    ssss: [N(3), N(3), N(3), N(3)], ess: [N(6), N(3), N(3)], sse: [N(3), N(3), N(6)],
    dq_e: [N(18), N(6)], de_s: [N(9), N(3)], trip: [N(4), N(4), N(4)],
    e_q_e: [N(6), N(12), N(6)], ses: [N(3), N(6), N(3)], s_de: [N(3), N(9)],
    rsss: [R(3), N(3), N(3), N(3)], ssrs: [N(3), N(3), R(3), N(3)], er_ss: [R(6), N(3), N(3)], ss_er: [N(3), N(3), R(6)],
    shuf: [N(8), N(4)], rtt: [R(4), N(4), N(4)], trt: [N(4), R(4), N(4)],
    qtrip: [Object.assign(N(8), { c: '1' }), Object.assign(N(8), { c: '2' }), Object.assign(N(8), { c: '3' })],
    dh: [N(36)], e_e_q: [N(6), N(6), N(12)],
    // six-eight: a big beat is three eighths
    dq: [N(18)], dqr: [R(18)], eee: [N(6), N(6), N(6)], q_e: [N(12), N(6)], e_q: [N(6), N(12)], ree: [R(6), N(6), N(6)], essee: [N(6), N(3), N(3), N(6)], ssee: [N(3), N(3), N(6), N(6)], de_s_e: [N(9), N(3), N(6)],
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
    { id: 8, title: 'Offbeat quarters', blocks: ['q', 'ee', 'e_q_e', 'e_q_e', 'qr'], learn: [['e_q_e', 'Eighth, quarter, eighth', '"1 +  (2)  +"']],
      text: 'An eighth, then a quarter that starts on the "+" and rings <b>across</b> the next beat. Tap your foot on the 2 even though nothing is played there. This is the heartbeat of pop and Latin rhythm guitar.' },
    { id: 9, title: 'Sixteenth syncopation', blocks: ['q', 'ee', 'ses', 'ses', 'ssss'], learn: [['ses', 'Sixteenth, eighth, sixteenth', '"1 e . a"']],
      text: 'Short, long, short, all inside one beat. Count "<b>1 e (+) a</b>" and leave the "+" silent. Funk and samba are full of it.' },
    { id: 10, title: 'The snap', blocks: ['q', 'ee', 's_de', 's_de', 'de_s'], learn: [['s_de', 'Sixteenth + dotted eighth', '"1 e" (short-long)'], ['de_s', 'Dotted eighth + sixteenth', '"1 . . a" (long-short)']],
      text: 'Turn long-short round and you get <b>short-long</b>, known as the Scotch snap. The first note is on the beat, but only just.' },
    { id: 11, title: 'Sixteenth rests', blocks: ['q', 'ee', 'rsss', 'er_ss', 'ss_er', 'ssrs'], learn: [['rsss', 'Rest, then three', '"(1) e + a"'], ['er_ss', 'Eighth rest + two', '"(1) + a"'], ['ss_er', 'Two, then rest', '"1 e"'], ['ssrs', 'Gap on the "+"', '"1 e a"']],
      text: 'Now the sixteenths have holes in them. Keep all four syllables going in your head and only play the ones with a note.' },
    { id: 12, title: 'Shuffle and broken triplets', blocks: ['q', 'trip', 'shuf', 'shuf', 'trt', 'rtt'], learn: [['shuf', 'Quarter + eighth in a triplet', '"1 . let" (the shuffle)'], ['trt', 'Triplet with a gap', '"1 . let", but short'], ['rtt', 'Rest, then two', '"(1) trip let"']],
      text: 'Take a triplet and leave out the middle, and you have the <b>shuffle</b>. Blues, swing and early rock and roll all live here.' },
    { id: 13, title: 'Quarter-note triplets', blocks: ['q', 'ee', 'qtrip', 'qtrip', 'h'], learn: [['qtrip', 'Quarter-note triplet', '3 even notes across 2 beats']],
      text: 'Three even notes spread over <b>two</b> beats. Only the first one lands on a beat, so it feels as if the song slows down. Listen first, then join in.' },
    { id: 14, title: 'Three-four time', bar: 36, blocks: ['q', 'q', 'h', 'ee', 'dh', 'qr'], learn: [['dh', 'Dotted half note', '3 beats: a full bar'], ['h', 'Half note', '2 beats']],
      text: 'In <b>3/4</b> every bar has three beats: <b>one</b>-two-three, <b>one</b>-two-three. It is the time of waltzes and many folk songs. Lean on the one.' },
    { id: 15, title: 'Busy three-four', bar: 36, blocks: ['q', 'ee', 'ee', 'dq_e', 'de_s', 'ess'], learn: [['dq_e', 'Dotted quarter + eighth', '1½ beats + ½ beat'], ['ess', 'Eighth + two sixteenths', '"1 + a"']],
      text: 'The same three beats with eighths, sixteenths and dots. Keep the one strong so you never lose the bar.' },
    { id: 16, title: 'Six-eight time', bar: 36, beat: 18, blocks: ['dq', 'eee', 'eee', 'q_e', 'dqr'], learn: [['dq', 'Dotted quarter', '1 big beat'], ['eee', 'Three eighths', '1 big beat'], ['q_e', 'Quarter + eighth', 'long-short']],
      text: 'Count six quick eighths but feel <b>two big beats</b>: <b>1</b> 2 3 <b>4</b> 5 6. The click and the tempo follow the big beats. Jigs, lullabies and slow rock ballads use it.' },
    { id: 17, title: 'Busy six-eight', bar: 36, beat: 18, blocks: ['q_e', 'eee', 'e_q', 'ree', 'essee', 'ssee', 'de_s_e'], learn: [['de_s_e', 'Dotted eighth, sixteenth, eighth', 'the lilt of a slow jig'], ['e_q', 'Eighth + quarter', 'short-long'], ['essee', 'Sixteenths in the middle', '"1 2 + 3"']],
      text: 'Sixteenths and turned-round rhythms inside the rolling two. If you get lost, listen for the big beats and jump back in.' },
    { id: 18, title: 'Five-four time', bar: 60, blocks: ['q', 'ee', 'ee', 'h', 'dq_e', 'qr'], learn: [['q', 'Quarter note', '1 of 5 beats'], ['ee', 'Two eighths', '½ beat each']],
      text: 'Five beats in a bar. Most tunes in <b>5/4</b> feel like a three and a two stuck together: <b>1</b> 2 3 <b>4</b> 5. Count out loud until it stops feeling lopsided.' },
    { id: 19, title: 'Everything in four', blocks: ['q', 'ee', 'er_e', 'ssss', 'ess', 'sse', 'dq_e', 'de_s', 'trip', 'e_q_e', 'ses', 'qr'], learn: [['e_q_e', 'Offbeat quarter', '"1 + (2) +"'], ['ses', 'Sixteenth syncopation', '"1 e . a"'], ['trip', 'Triplet', '3 in 1 beat']],
      text: 'All the rhythms so far, shuffled together. Look one beat ahead of where you are playing.' },
    { id: 20, title: 'Sight-reading test', bars: 4, blocks: ['q', 'ee', 'er_e', 'ssss', 'ess', 'sse', 'dq_e', 'de_s', 'trip', 'e_q_e', 'ses', 'rsss', 's_de', 'h', 'qr'], learn: [['dq_e', 'Dotted quarter + eighth', '1½ + ½'], ['s_de', 'The snap', 'short-long'], ['rsss', 'Rest, then three', '"(1) e + a"']],
      text: 'Four bars instead of two, with everything in play. Read it through once in silence, pick a tempo you can hold to the end, and go.' },
  ];
  const SIG = (L) => (L.beat === 18 ? '6/8' : `${(L.bar || 48) / 12}/4`);

  function generate(level) {
    const L = LEVELS[level - 1];
    for (let tries = 0; tries < 200; tries++) {
      const bars = [], full = L.bar || 48, unit = L.beat || 12;
      for (let b = 0; b < (L.bars || 2); b++) {
        const ev = []; let at = 0;
        while (at < full) {
          const key = L.blocks[Math.floor(Math.random() * L.blocks.length)];
          const blk = B[key]; const len = blk.reduce((a, e) => a + e.d, 0) / unit, beat = at / unit;
          if (at + len * unit > full) continue;
          if (len === 2 && full === 48 && beat % 2) continue; // half notes / dotted quarters start on beats 1 or 3
          if (len >= 3 && beat !== 0) continue;
          blk.forEach((e) => ev.push(Object.assign({}, e)));
          at += len * unit;
        }
        bars.push(ev);
      }
      const notes = bars.flat().filter((e) => !e.rest).length;
      const usesNew = level === 1 || L.bar || bars.flat().length !== notes || bars.some((bar) => bar.some((e) => e.d % 12 || e.d > 12));
      if (notes >= 3 && usesNew && !bars.some((bar) => bar.every((e) => e.rest))) return bars;
    }
    return [0, 1].map(() => Array.from({ length: (L.bar || 48) / (L.beat || 12) }, () => N(L.beat || 12)));
  }

  // ---- notation drawing ----
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
  const COUNT = (tick, beat) => {
    if (beat === 18) return tick % 6 ? (tick % 6 === 3 ? '+' : '·') : String(tick / 6 + 1);
    const b = Math.floor(tick / 12) + 1, r = tick % 12; return r === 0 ? String(b) : r === 3 ? 'e' : r === 6 ? '+' : r === 9 ? 'a' : r === 4 ? 'trip' : r === 8 ? 'let' : '·'; };
  /** draws one bar; returns array of {x, tick} for each event (for highlighting) */
  function drawBar(svg, ev, x0, w, opts) {
    const LINE = 62, HEAD = 62, STEM = 28, full = opts.bar || 48, unit = opts.beat || 12;
    if (opts.sig) opts.sig.split('/').forEach((n, i) => { const t = mk('text', { x: x0 + 10, y: LINE - 4 + i * 20, 'text-anchor': 'middle', class: 'rn-sig' }, svg); t.textContent = n; });
    mk('line', { x1: x0, x2: x0 + w, y1: LINE, y2: LINE, class: 'rn-line' }, svg);
    mk('line', { x1: x0 + w, x2: x0 + w, y1: LINE - 24, y2: LINE + 24, class: 'rn-bar' }, svg);
    const pad = 22, left = opts.sig ? 38 : pad, usable = w - pad - left;
    const xs = []; let tick = 0;
    ev.forEach((e) => { xs.push({ x: x0 + left + (tick / full) * usable, tick, e }); tick += e.d; });
    // beam groups: consecutive non-rest notes shorter than a beat inside the same beat (or dotted pairs)
    const groups = []; let cur = [];
    xs.forEach((p, i) => {
      const beam = !p.e.rest && p.e.d < 12 && p.e.d !== 8; // 8 = a quarter note inside a triplet
      const beatOf = Math.floor(p.tick / unit);
      if (beam && cur.length && Math.floor(cur[0].tick / unit) === beatOf) cur.push(p);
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
        else if (e.d === 18) { mk('path', { d: `M${x - 3},${LINE - 16} l7,8 l-6,6 l7,8 c-6,-3 -9,1 -5,7`, class: 'rn-rest' }, g); mk('circle', { cx: x + 11, cy: LINE - 4, r: 2.2, class: 'rn-fill' }, g); }
        else if (e.d === 3) { mk('path', { d: `M${x - 2},${LINE - 8} q5,2 8,-3 l-8,26 M${x - 4},${LINE + 1} q5,2 7,-3`, class: 'rn-rest' }, g); [[x - 2, LINE - 9], [x - 4, LINE]].forEach(([a, b]) => mk('circle', { cx: a, cy: b, r: 2.8, class: 'rn-fill' }, g)); }
        else if (e.d === 6 || e.d === 4) { mk('circle', { cx: x - 2, cy: LINE - 6, r: 3, class: 'rn-fill' }, g); mk('path', { d: `M${x - 2},${LINE - 5} q5,2 7,-3 l-6,18`, class: 'rn-rest' }, g); }
        else if (e.d === 24) mk('rect', { x: x - 7, y: LINE - 6, width: 14, height: 6, class: 'rn-fill' }, g);
        else mk('rect', { x: x - 7, y: LINE, width: 14, height: 6, class: 'rn-fill' }, g);
      } else {
        const hollow = e.d >= 24;
        mk('ellipse', { cx: x, cy: HEAD, rx: 7, ry: 5, transform: `rotate(-20 ${x} ${HEAD})`, class: hollow ? 'rn-hollow' : 'rn-fill' }, g);
        if (e.d === 18 || e.d === 9 || e.d === 36) mk('circle', { cx: x + 12, cy: HEAD - 2, r: 2.2, class: 'rn-fill' }, g);
        if (e.d < 48) mk('line', { x1: x + 6, x2: x + 6, y1: HEAD - 2, y2: HEAD - STEM - 6, class: 'rn-stem' }, g);
        if (!beamed.has(p) && e.d < 12 && e.d !== 8) {
          const flags = e.d <= 3 ? 2 : 1;
          for (let f = 0; f < flags; f++) mk('path', { d: `M${x + 6},${HEAD - STEM - 6 + f * 7} q9,6 5,16`, class: 'rn-flag' }, g);
        }
      }
      const t = mk('text', { x, y: LINE + 36, 'text-anchor': 'middle', class: 'rn-count' + (p.tick % unit === 0 ? ' beat' : '') }, g);
      t.textContent = opts.counts ? (e.rest && e.d < 12 ? `(${COUNT(p.tick, unit)})` : e.c || COUNT(p.tick, unit)) : '';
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
    // broken and quarter-note triplets get a bracket with a 3 instead of a beam
    for (let i = 0; i < xs.length; i++) {
      const p = xs[i]; if (![4, 8].includes(p.e.d)) continue;
      const wide = p.e.d === 8 && xs[i + 1] && xs[i + 1].e.d === 8, span = wide ? 24 : 12, g = xs.filter((q) => q.tick >= p.tick && q.tick < p.tick + span);
      i += g.length - 1; if (g.every((q) => beamed.has(q))) continue;
      const a = g[0].x - 4, b = g[g.length - 1].x + 12, y = HEAD - STEM - 14, m = (a + b) / 2;
      mk('path', { d: `M${a},${y + 5} V${y} H${m - 7} M${m + 7},${y} H${b} V${y + 5}`, class: 'rn-brk' }, svg);
      const t3 = mk('text', { x: m, y: y + 4, 'text-anchor': 'middle', class: 'rn-trip' }, svg); t3.textContent = '3';
    }
    return xs;
  }

  App.register({
    id: 'reading', title: 'Read Rhythm', icon: '', order: 4.2,
    blurb: `Learn to read and count rhythms in ${LEVELS.length} levels, from quarter notes to 5/4, with tap-along drills.`,
    mount(host) {
      const progress = Store.get('progress', {}); progress.reading = true; Store.set('progress', progress);
      const best = Store.get('readingBest', {});
      const st = Object.assign({ level: 1, bpm: 70, counts: true, swing: false, guide: true }, Store.get('readingOpts', {}));
      const save = () => Store.set('readingOpts', { level: st.level, bpm: st.bpm, counts: st.counts, swing: st.swing, guide: st.guide });
      if (!LEVELS[st.level - 1]) st.level = 1;
      const lvl = () => LEVELS[st.level - 1];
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
        el.innerHTML = `<div class="tag">Level ${L.id} of ${LEVELS.length}${L.bar ? ` · ${SIG(L)}` : ''}</div><h2 style="margin-top:.4em">${L.title}</h2><p class="lt" style="color:var(--text);opacity:.9">${L.text}</p><div class="legend" id="legend"></div>`;
        L.learn.forEach(([key, name, desc]) => {
          const card = App.h(`<button class="legend-item"><div class="lg-svg"></div><b>${name}</b><span>${desc}</span></button>`);
          const svg = mk('svg', { viewBox: '0 0 150 110', class: 'rn-svg mini' }, card.querySelector('.lg-svg'));
          const ev = B[key].map((e) => Object.assign({}, e));
          const len = ev.reduce((a, e) => a + e.d, 0);
          drawBar(svg, ev, 0, 44 + (110 * 48) / len, { counts: true, beat: L.beat });
          card.addEventListener('click', () => playEvents([ev], false, true));
          el.querySelector('#legend').appendChild(card);
        });
        $('#swingL').hidden = !canSwing();
      }
      function drawNotation() {
        const box = $('#notation'); box.innerHTML = ''; marks = [];
        bars.forEach((ev, i) => {
          const L = lvl(), svg = mk('svg', { viewBox: '0 0 360 110', class: 'rn-svg', role: 'img', 'aria-label': 'Rhythm notation' }, box);
          marks.push(...drawBar(svg, ev, 6, 348, { counts: st.counts, bar: L.bar, beat: L.beat, sig: i === 0 ? SIG(L) : '' }));
        });
        const r = best[st.level];
        $('#rStats').innerHTML = `<span>Level best <b>${r != null ? r + '%' : '–'}</b></span><span>Pass mark <b>80%</b></span>`;
      }
      function drawAll() { drawLevels(); drawLesson(); drawNotation(); }

      // ---- timing ----
      const canSwing = () => st.level >= 3 && st.level <= 7;
      function onsets(barsList) {
        const out = []; let t = 0;
        barsList.forEach((ev) => ev.forEach((e) => {
          let at = t;
          if (st.swing && canSwing() && at % 12 === 6 && e.d === 6) at += 2;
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
        const full = lvl().bar || 48, unit = lvl().beat || 12;
        const total = short ? barsList[0].reduce((a, e) => a + e.d, 0) : barsList.length * full;
        const ci = short ? 0 : full;
        // map onset ticks -> mark index (one mark per event)
        let ei = 0, tt = 0; const evStart = [];
        barsList.forEach((ev) => ev.forEach((e) => { evStart.push({ tick: tt, rest: e.rest, i: ei++ }); tt += e.d; }));
        mode = tap ? 'tap' : 'listen';
        if (tap) { expected = []; score = { P: 0, G: 0, O: 0, M: 0, X: 0 }; $('#rTl').querySelectorAll('.tl-dot').forEach((d) => d.remove()); tally(); judge(st.level ? 'Count-in…' : '', ''); }
        (tap ? $('#tapGo') : $('#listen')).textContent = '■ Stop';
        const sub = unit; // the tempo counts beats: quarters, or dotted quarters in 6/8
        Audio2.transport.start({
          bpm: st.bpm, sub,
          onStep(step, t) {
            if (step < ci) {
              if (step % unit === 0) Audio2.click(t, step === 0);
              return;
            }
            const k = step - ci;
            if (k >= total) {
              if (k === total) setTimeout(() => { if (mode) finish(tap); }, Audio2.transport.delayFor(t) + 250);
              return;
            }
            if (k % unit === 0 && !short) Audio2.click(t, k % full === 0, true);
            if (tap && k === 0) setTimeout(() => judge('Go!', ''), Audio2.transport.delayFor(t));
            const on = ons.find((o) => o.tick === k);
            if (on) {
              if (!tap || st.guide) Audio2.drum('snare', t, tap ? 0.35 : 0.7);
              if (!tap || st.guide) Audio2.pluck(52, t, tap ? 0.25 : 0.5);
              if (tap) expected.push({ t, hit: false });
            }
            const ev = evStart.find((e) => e.tick === k || (st.swing && canSwing() && e.tick + 2 === k && e.tick % 12 === 6));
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
