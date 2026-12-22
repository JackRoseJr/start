/* PopFold Studio web kiosk UI: book shelf, reader controls, gear (press and hold) */
(function () {
  'use strict';
  const PF = window.PF, $ = (s) => document.querySelector(s);
  const CATS = [['all', 'All books'], ['classic', 'Classics'], ['fun', 'Fun'], ['scary', 'Spooky'], ['edu', 'Learn']];
  let cat = 'all', q = '', reader = null, curId = null;

  function shelf() {
    const grid = $('#grid'); grid.innerHTML = '';
    const list = PF.index.filter((b) => (cat === 'all' || b.cat === cat) && (!q || (b.title + ' ' + b.sub).toLowerCase().includes(q)));
    $('#count').textContent = list.length + (list.length === 1 ? ' book' : ' books');
    list.forEach((b) => {
      const el = document.createElement('button');
      el.className = 'card'; el.style.setProperty('--c', b.cloth || '#7a2e2e');
      el.innerHTML = '<span class="cv">' + (b.cover ? '<img loading="lazy" alt="" src="assets/' + b.cover + '.webp">' : '') + '</span><b></b><i></i>';
      el.querySelector('b').textContent = b.title; el.querySelector('i').textContent = b.sub || '';
      el.onclick = () => read(b.id);
      grid.appendChild(el);
    });
  }

  function tabs() {
    const t = $('#tabs'); t.innerHTML = '';
    CATS.forEach(([k, name]) => {
      const e = document.createElement('button'); e.textContent = name; e.className = k === cat ? 'on' : '';
      e.onclick = () => { cat = k; tabs(); shelf(); }; t.appendChild(e);
    });
  }

  async function read(id) {
    curId = id;
    $('#shelf').hidden = true; $('#reader').hidden = false; $('#end').hidden = true; $('#loading').hidden = false;
    if (!reader) {
      reader = window.__reader = new PF.Reader($('#stage'));
      reader.onchange = (v, pg, ended) => {
        const b = reader.book;
        $('#cap').textContent = ended ? '' : v === 0 ? b.sub || b.title : pg.text;
        $('#cap').classList.toggle('big', !!PF.Settings.v.bigtext);
        $('#pg').textContent = v === 0 ? '' : v + ' / ' + b.S;
        $('#prev').disabled = v === 0; $('#end').hidden = !ended;
        if (ended) { PF.Sound.sfx('pop'); return; }
        if (v > 0) PF.Sound.speak(pg.text); else PF.Sound.silence();
        $('#next').classList.remove('pulse'); $('#hintnext').hidden = true;
      };
      PF.hint = (k) => { const on = k === 'next'; $('#next').classList.toggle('pulse', on); $('#hintnext').hidden = !on; };
    }
    try { const b = await reader.open(id); PF.Sound.startMusic(b); } catch (e) { $('#cap').textContent = 'This book needs the internet the first time it opens. Check the connection and try again.'; }
    $('#loading').hidden = true;
  }

  function home() { PF.Sound.stop(); PF.Sound.silence(); $('#reader').hidden = true; $('#shelf').hidden = false; $('#end').hidden = true; }

  function settingsPanel(open) {
    $('#settings').hidden = !open;
    if (!open) return;
    ['narration', 'music', 'hints', 'bigtext'].forEach((k) => { $('#s_' + k).checked = !!PF.Settings.v[k]; });
    $('#fullapp').hidden = !PF.APP;
  }

  function gear() {
    document.querySelectorAll('.gearbtn').forEach((g) => {
      let timer = null, t0 = 0, raf = 0;
      const ring = g.querySelector('.gring');
      const stop = () => { clearTimeout(timer); cancelAnimationFrame(raf); ring.style.setProperty('--p', 0); };
      g.addEventListener('pointerdown', (e) => {
        e.preventDefault(); t0 = performance.now();
        const tick = () => { ring.style.setProperty('--p', Math.min(1, (performance.now() - t0) / 1200)); raf = requestAnimationFrame(tick); }; tick();
        timer = setTimeout(() => { stop(); if (PF.APP) { location.href = 'popfold://full'; } else { settingsPanel(true); } }, 1200);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => g.addEventListener(ev, stop));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter') { PF.APP ? (location.href = 'popfold://full') : settingsPanel(true); } });
    });
  }

  function init() {
    tabs(); shelf(); gear();
    $('#search').oninput = (e) => { q = e.target.value.trim().toLowerCase(); shelf(); };
    $('#home').onclick = home; $('#next').onclick = () => { PF.Sound.resume(); reader.next(); }; $('#prev').onclick = () => { PF.Sound.resume(); reader.prev(); };
    $('#again').onclick = () => { $('#end').hidden = true; read(curId); }; $('#more').onclick = home;
    $('#readbtn').onclick = () => { const b = reader.book; if (reader.view > 0) PF.Sound.speak(b.pages[reader.view - 1].text); };
    $('#closeSet').onclick = () => settingsPanel(false);
    ['narration', 'music', 'hints', 'bigtext'].forEach((k) => {
      $('#s_' + k).onchange = (e) => {
        PF.Settings.v[k] = e.target.checked; PF.Settings.save();
        if (k === 'music') { e.target.checked ? PF.Sound.startMusic(reader && reader.book) : PF.Sound.stop(); }
        if (k === 'narration' && !e.target.checked) PF.Sound.silence();
        if (k === 'bigtext') $('#cap').classList.toggle('big', e.target.checked);
      };
    });
    $('#fullapp').onclick = () => { location.href = 'popfold://full'; };
    document.addEventListener('keydown', (e) => {
      if ($('#reader').hidden || !reader) return;
      if (e.key === 'ArrowRight') reader.next(); else if (e.key === 'ArrowLeft') reader.prev();
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); reader.activate(); } else if (e.key === 'Escape') home();
    });
    const m = location.search.match(/[?&]book=([\w-]+)/);
    if (m) read(m[1]).then(() => { const v = location.search.match(/[?&]view=(\d+)/), op = location.search.match(/[?&]op=([\d.]+)/);
      if (v) { reader.setPage(+v[1]); } const tu = location.search.match(/[?&]turn=([\d.]+)/); if (tu) { reader.freezeU = +tu[1]; reader.turn = { from: reader.view, to: reader.view + 1, t0: 0, dur: 1 }; } if (op) reader.hs.forEach((s) => { s.c = +op[1]; s.done = s.c > 0.5; }); });
  }
  PF.onPad = (k) => { if ($('#reader').hidden || !reader) return; k === 'act' ? reader.activate() : k === 'home' ? home() : reader[k](); };
  init();
})();
