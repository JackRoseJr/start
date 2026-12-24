/* Progress: summary of everything saved in this browser */
App.register({
  id: 'progress', title: 'Progress', icon: '', order: 8,
  blurb: 'Your lessons, chords, quiz scores and practice streak.',
  mount(host) {
    const days = Store.get('days', []);
    const lessonsDone = Store.get('lessonsDone', []);
    const learned = Store.get('learnedChords', []);
    const quiz = Store.get('quiz', {});
    const rbest = Store.get('rhythmBest', {});
    const visited = Store.get('progress', {});

    // streak: consecutive days ending today or yesterday
    const set = new Set(days);
    const key = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    let streak = 0; const d = new Date();
    if (!set.has(key(d))) d.setDate(d.getDate() - 1);
    while (set.has(key(d))) { streak++; d.setDate(d.getDate() - 1); }

    const qNames = { find: 'Find the note', name: 'Name the note', chord: 'Name the chord', quality: 'Major or minor?', interval: 'Intervals', degree: 'Scale degrees', prog: 'Progressions', echo: 'Melody echo' };
    const qRows = Object.keys(qNames).map((k) => {
      const s = quiz[k];
      const acc = s && s.total ? Math.round((s.right / s.total) * 100) : null;
      return `<tr><td>${qNames[k]}</td><td>${s ? s.total : 0}</td><td>${acc == null ? '–' : acc + '%'}</td><td>${s ? s.best : 0}</td><td><div class="mini-bar"><span style="width:${acc || 0}%"></span></div></td></tr>`;
    }).join('');
    const bestRhythm = Object.values(rbest).length ? Math.max(...Object.values(rbest)) + '%' : '–';
    const total = (window.LESSONS || []).length || 10;

    host.appendChild(App.h(`<div>
      <div class="card">
        <h2>Your progress</h2>
        <p>Everything here is saved in this browser on this device.</p>
        <div class="stat-grid">
          <div class="stat"><b>${streak}</b><span>day practice streak </span></div>
          <div class="stat"><b>${days.length}</b><span>days practiced</span></div>
          <div class="stat"><b>${lessonsDone.length}/${total}</b><span>lessons complete</span></div>
          <div class="stat"><b>${learned.length}/${Chords.all.length + Chords.more.length}</b><span>chords learned</span></div>
          <div class="stat"><b>${Object.keys(Store.get('tabBest', {})).length}/${(window.TAB_EX || []).length}</b><span>tab exercises nailed</span></div>
          <div class="stat"><b>${bestRhythm}</b><span>best strum accuracy</span></div>
          <div class="stat"><b>${Math.round(Object.values(Store.get('practiceSecs', {})).reduce((a, b) => a + b, 0) / 60)}</b><span>minutes in timed sessions</span></div>
          <div class="stat"><b>${Store.get('changes', []).reduce((m, h) => Math.max(m, h.n), 0)}</b><span>best one-minute changes</span></div>
          <div class="stat"><b>${Object.keys(visited).length}</b><span>sections explored</span></div>
        </div>
      </div>
      <div class="grid cols2" style="margin-top:16px">
        <div class="card">
          <h3>Quiz scores</h3>
          <div style="overflow-x:auto"><table class="tbl"><thead><tr><th>Drill</th><th>Answered</th><th>Accuracy</th><th>Best streak</th><th></th></tr></thead><tbody>${qRows}</tbody></table></div>
          <button class="btn" style="margin-top:12px" id="goTrain">Go train →</button>
        </div>
        <div class="card">
          <h3>Chords learned</h3>
          <div class="notes-row" id="learned">${learned.length ? learned.map((n) => `<span class="chip active">${n}</span>`).join('') : '<p>None yet. Tick "I can play this chord cleanly" on the Chords page.</p>'}</div>
          <h3 style="margin-top:18px">Practice calendar (last 4 weeks)</h3>
          <div class="cal" id="cal"></div>
        </div>
      </div>
      <div class="card" style="margin-top:16px">
        <h3>Reset</h3>
        <p>Clear all saved progress, scores and settings in this browser.</p>
        <button class="btn" id="reset">Reset all progress</button>
        <span id="confirmBox"></span>
      </div>
    </div>`));

    host.querySelector('#goTrain').addEventListener('click', () => App.go('train'));
    // ---- achievements panel ----
    if (window.Achieve) {
      const root = host.firstElementChild;
      const D = Achieve.data(); const xp = Achieve.xp(D); const L = Achieve.level(xp);
      const top = App.h(`<div class="grid cols2 ach-top">
        <div class="card level-card">
          <div class="lv-badge">${L.n}</div>
          <div class="lv-info"><div class="tag">Level ${L.n}</div><h2 style="margin:.2em 0">${L.name}</h2>
            <div class="lbar"><span style="width:${Math.round(L.pct * 100)}%"></span></div>
            <p class="hint" style="margin:4px 0 0">${xp} XP${L.hi ? ` · ${L.hi - xp} XP to level ${L.n + 1}` : ' · max level!'}</p></div>
        </div>
        <div class="card"><div class="q-head"><h3 style="margin:0">Today's goals</h3><label class="hint">Daily minutes <select id="goalMin"></select></label></div><div id="goals"></div></div>
        <div class="card"><h3>Skills radar</h3><div id="radar"></div><p class="hint" style="margin:0">Grows as you learn chords, pass levels and score well in drills.</p></div>
        <div class="card"><h3>This week</h3><div class="stat-grid wk" id="wk"></div></div>
      </div>`);
      root.insertBefore(top, root.firstChild);
      top.style.marginBottom = '16px';
      const gm = top.querySelector('#goalMin');
      [5, 10, 15, 20, 30, 45, 60].forEach((m) => { const o = document.createElement('option'); o.value = m; o.textContent = m; gm.appendChild(o); });
      gm.value = Store.get('dailyGoal', 15);
      const drawGoals = () => {
        const box = top.querySelector('#goals'); box.innerHTML = '';
        Achieve.goals().forEach((gl) => {
          const done = gl.value >= gl.target;
          const row = App.h(`<button class="goal${done ? ' done' : ''}"><span class="g-ico">${done ? '' : gl.icon}</span><span class="g-txt">${gl.text}<span class="lbar"><span style="width:${(gl.value / gl.target) * 100}%"></span></span></span><b>${gl.value}/${gl.target}</b></button>`);
          row.addEventListener('click', () => { if (gl.setup) gl.setup(); App.go(gl.go); });
          box.appendChild(row);
        });
      };
      gm.addEventListener('change', () => { Store.set('dailyGoal', +gm.value); drawGoals(); });
      drawGoals();
      // radar
      const R = Achieve.radar(D); const NS = 'http://www.w3.org/2000/svg';
      const mk = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
      const svg = mk('svg', { viewBox: '0 0 300 260', class: 'radar', role: 'img', 'aria-label': 'Skills radar: ' + R.map(([n, v]) => `${n} ${v}`).join(', ') }, top.querySelector('#radar'));
      const cx = 150, cy = 132, rad = 92; const pt = (i, r) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / R.length; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
      [0.25, 0.5, 0.75, 1].forEach((f) => mk('polygon', { points: R.map((_, i) => pt(i, rad * f).join(',')).join(' '), class: 'rd-grid' }, svg));
      R.forEach(([name, v], i) => {
        const [x, y] = pt(i, rad); mk('line', { x1: cx, y1: cy, x2: x, y2: y, class: 'rd-grid' }, svg);
        const [lx, ly] = pt(i, rad + 22); const t = mk('text', { x: lx, y: ly + 4, 'text-anchor': 'middle', class: 'rd-lab' }, svg); t.textContent = `${name} ${v}`;
      });
      mk('polygon', { points: R.map(([, v], i) => pt(i, Math.max(4, (rad * v) / 100)).join(',')).join(' '), class: 'rd-shape' }, svg);
      const W = Achieve.week();
      top.querySelector('#wk').innerHTML = `<div class="stat"><b>${W.played}/7</b><span>days played</span></div><div class="stat"><b>${W.min}</b><span>timed minutes</span></div><div class="stat"><b>${W.q}</b><span>drill answers</span></div><div class="stat"><b>${W.newBadges}</b><span>new badges</span></div>`;
      // badges
      const B = Achieve.badges(D);
      const bp = App.h(`<div class="card" style="margin-top:16px"><div class="q-head"><h3 style="margin:0">Badges</h3><span class="hint">${B.filter((b) => b.done).length} of ${B.length} unlocked</span></div><div class="badges" id="badges"></div></div>`);
      B.forEach((b) => bp.querySelector('#badges').appendChild(App.h(`<div class="badge-c${b.done ? ' done' : ''}" title="${b.desc}"><div class="b-i" aria-hidden="true">${b.target > 1 ? b.target : b.name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()}</div><b>${b.name}</b><span>${b.desc}</span>${b.done ? '' : `<div class="lbar"><span style="width:${(b.value / b.target) * 100}%"></span></div><small>${b.value}/${b.target}</small>`}</div>`)));
      root.insertBefore(bp, root.lastElementChild);
    }

    const cal = host.querySelector('#cal');
    const today = new Date();
    for (let i = 27; i >= 0; i--) {
      const x = new Date(today); x.setDate(today.getDate() - i);
      const k = key(x);
      const c = App.h(`<span class="day${set.has(k) ? ' on' : ''}${i === 0 ? ' today' : ''}" title="${k}"></span>`);
      cal.appendChild(c);
    }
    host.querySelector('#reset').addEventListener('click', () => {
      const box = host.querySelector('#confirmBox');
      box.innerHTML = ' <b style="margin:0 8px">Are you sure? This can\'t be undone.</b>';
      const yes = App.h('<button class="btn primary sm">Yes, reset</button>');
      const no = App.h('<button class="btn sm" style="margin-left:6px">Cancel</button>');
      yes.addEventListener('click', () => {
        try { Object.keys(localStorage).filter((k) => k.startsWith('fretly.')).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
        Store.clear && Store.clear();
        location.reload();
      });
      no.addEventListener('click', () => { box.innerHTML = ''; });
      box.append(yes, no);
    });
  },
});
