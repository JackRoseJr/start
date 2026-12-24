/* Songbook: the set list. Choose a song, then play it on the Stage. */
App.register({
  id: 'songs', title: 'Songbook', icon: '', order: 2,
  blurb: 'Real songs to play on a full-screen stage, with a band behind you.',
  mount(host) {
    Theory.setTuning('standard');
    const progress = Store.get('progress', {}); progress.songs = true; Store.set('progress', progress);
    const LV = ['', 'Easy', 'Medium', 'Challenging']; let show = Store.get('songLevel', 0);
    const best = (s) => Object.values(Store.get('songBest', {})[s.id] || {}).reduce((m, x) => Math.max(m, x.pct), 0), stars = (p) => (p >= 93 ? 3 : p >= 80 ? 2 : p >= 60 ? 1 : 0);
    const page = App.h(`<div><div class="card">
      <h2>Songbook</h2>
      <p>${Songs.all.length} pieces, from a four-note first tune to Spanish Romance. Most have a melody, chords and a fingerstyle part. Fretly can wait for you, keep time with a band, and hear your guitar through the microphone.</p>
      <button class="sb-next" id="next"></button>
      <div class="controls" style="margin-top:22px"><span id="lvSeg"></span><label>Kind <select id="kind"></select></label><span class="hint" id="sbCount"></span></div>
      <ul class="sb-list" id="list"></ul>
    </div></div>`);
    host.appendChild(page); const $ = (s) => page.querySelector(s);
    const go = (s, o) => { Audio2.ensure(); this._st = Stage.open(s, Object.assign({ onClose: () => { this._st = null; draw(); } }, o)); };
    const KIND = { mary: 'Nursery songs', twinkle: 'Nursery songs', jacques: 'Nursery songs', row: 'Nursery songs', birthday: 'Old favorites', jingle: 'Carols and hymns', grace: 'Carols and hymns', silent: 'Carols and hymns', deck: 'Carols and hymns', ode: 'Classical', minuet: 'Classical', canon: 'Classical', cancan: 'Classical', mountain: 'Classical', elise: 'Classical', romance: 'Classical', porch: 'Written for Fretly', copper: 'Written for Fretly' };
    const kindOf = (s) => s.kind || KIND[s.id] || 'Folk songs'; let kind = Store.get('songKind', '');
    const kinds = [...new Set(Songs.all.map(kindOf))].sort(); if (!kinds.includes(kind)) kind = '';
    $('#kind').innerHTML = `<option value="">All kinds (${Songs.all.length})</option>` + kinds.map((k) => `<option value="${k}">${k} (${Songs.all.filter((s) => kindOf(s) === k).length})</option>`).join('');
    $('#kind').value = kind; $('#kind').addEventListener('change', (e) => { kind = e.target.value; Store.set('songKind', kind); draw(); });
    function draw() {
      const nx = Songs.all.find((s) => !stars(best(s))) || Songs.all[0];
      $('#next').innerHTML = `<span><span class="sb-k">Up next for you</span><b>${nx.title}</b><span>${nx.by}. ${nx.tip}</span></span><span class="sb-go">Play</span>`; $('#next').onclick = () => go(nx);
      const got = Songs.all.reduce((a, s) => a + stars(best(s)), 0); $('#sbCount').textContent = `${got} of ${Songs.all.length * 3} stars`;
      const ul = $('#list'); ul.innerHTML = '';
      Songs.all.slice().sort((a, b) => a.level - b.level).filter((s) => (!show || s.level === show) && (!kind || kindOf(s) === kind)).forEach((s) => {
        const p = best(s), n = stars(p), li = App.h(`<li><button class="sb-row"><span class="sb-t"><b>${s.title}</b><span>${s.by}</span></span><span class="sb-l">${LV[s.level]}</span><span class="sb-kq">${s.key}</span><span class="sb-s" aria-label="${n} of 3 stars">${[1, 2, 3].map((k) => `<i class="${k <= n ? 'on' : ''}">★</i>`).join('')}</span></button></li>`);
        li.firstChild.addEventListener('click', () => go(s)); ul.appendChild(li);
      });
      if (!ul.childElementCount) ul.appendChild(App.h('<li><p>No songs of this kind at this level. Try All.</p></li>'));
    }
    App.seg($('#lvSeg'), [{ label: 'All', value: 0 }, { label: 'Easy', value: 1 }, { label: 'Medium', value: 2 }, { label: 'Challenging', value: 3 }], show, (v) => { show = v; Store.set('songLevel', v); draw(); });
    draw();
    const want = Store.get('songOpen', null); if (want) { Store.set('songOpen', null); const s = Songs.get(want.id); if (s) setTimeout(() => go(s, want.opt), 30); }
  },
  unmount() { if (this._st) { this._st.close(); this._st = null; } },
});
