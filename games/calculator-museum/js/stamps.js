/* Calculator Museum 2.0: the stamp book, hall travel, menu and controller.
   Twelve small jobs to do on the real keys of the exhibits. Each one is checked by reading the calculator's own display.
   Produced by Jack Orville Rose Jr. */
(function () {
  'use strict';
  const D = window.SimDeck, M = window.Museum, $ = (s, e = document) => e.querySelector(s), esc = M.esc;
  const near = (a, b, r = 1e-6) => a != null && Math.abs(a - b) <= Math.abs(b) * r + 1e-9;
  /* ---------- read the number on a display ---------- */
  function read(u) {
    const c = u.calc; if (!c.display) return null; let d; try { d = c.display(); } catch (e) { return null; } if (!d || d.off) return null;
    let s = '', all = '';
    if (typeof d.text === 'string') s = (d.neg ? '-' : '') + d.text + (d.expRaw != null ? 'E' + (d.expNeg ? '-' : '') + d.expRaw : d.exp != null && d.exp !== '' ? 'E' + d.exp : '');
    else if (d.l2 && typeof d.l2 === 'object') s = d.l2.text ? (d.l2.neg ? '-' : '') + d.l2.text + (d.l2.exp != null && d.l2.exp !== '' ? 'E' + d.l2.exp : '') : '';
    else if (Array.isArray(d.lines)) { const L = d.lines.map((x) => typeof x === 'string' ? x : x.text || ''); s = typeof d.lines[0] === 'string' ? L[0] : [...L].reverse().find((x) => x.trim()) || ''; all = L.join(' '); }
    else s = d.l2 || (/=/.test(d.l1 || '') ? String(d.l1).split('=').pop() : '');
    all += ' ' + s + ' ' + (d.l1 || '') + ' ' + (typeof d.l2 === 'string' ? d.l2 : '');
    const err = !!d.err || /err|math|divide|÷ ?0/i.test(all);
    let t = String(s).replace(/[−–]/g, '-').replace(/[, _'’]/g, '').replace(/[×x*]?(10\^|ᴇ|e|10(?=[⁻⁰¹²³⁴-⁹]))/i, 'E').replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (q) => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(q) ? String('⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(q)) : '-');
    const m = /-?(?:\d+\.?\d*|\.\d+)(?:E[-+]?\d+)?$/.exec(t) || /-?(?:\d+\.?\d*|\.\d+)(?:E[-+]?\d+)?/.exec(t);
    return { v: m ? parseFloat(m[0]) : null, err, s: t };
  }
  const isSci = (e) => e.cat === 'scientific', isFin = (e) => e.cat === 'financial', isRpn = (e, u) => !!u.D.rpn, plain = (e, u) => u.D.screen !== 'pixel';
  const typed = (u, s) => (u.log || []).join('').endsWith(s) || (u.log || []).join('').includes(s);
  const JOBS = [
    { id: 'hello', n: 'Say hello', t: 'Key in 0.7734 on any calculator that is not a graphing model. The museum will turn it over for you.', at: 'ti-108', ok: (u, r) => near(r.v, .7734), after: 'flip', done: 'Every bored student in 1978 knew this one.' },
    { id: 'answer', n: 'The answer', t: 'Get 42 on a display without pressing 4 or 2.', at: 'casio-hs8va', ok: (u, r, k) => near(r.v, 42) && !/[0-9]/.test(k) && !/4|2/.test((u.log || []).join('')), done: 'Six times seven, of course. Or you found your own way.' },
    { id: 'rpn', n: 'Postfix', t: 'On an HP that uses RPN, work out (3 + 4) × 5. The numbers go in first, the sums after: 3 ENTER 4 + 5 ×', at: 'hp-15c', want: 'the HP 15C, 35s or 12C', ok: (u, r, k, e) => isRpn(e, u) && near(r.v, 35) && !/[0-9]/.test(k), done: 'No brackets and no equals key. HP people never went back.' },
    { id: 'tip', n: 'Dinner is on you', t: 'The bill is $86.50 and the service was good. On a financial calculator, find the total with a 20 percent tip.', at: 'ti-ba2', want: 'any financial model', ok: (u, r) => near(r.v, 103.8, 1e-4), who: isFin, done: '103.80. Multiplying by 1.2 is the short way.' },
    { id: 'zero', n: 'Break the machine', t: 'Divide anything by zero.', at: 'ti-1795', ok: (u, r) => r.err, done: 'It is the one question no calculator here will answer.' },
    { id: 'root2', n: 'The number that sank a man', t: 'Show the square root of 2.', at: 'hp-officecalc', ok: (u, r, k) => near(r.v, Math.SQRT2, 2e-4) && !/[0-9]/.test(k), done: 'Legend says Hippasus drowned for proving it never ends.' },
    { id: 'sin', n: 'Half a sine', t: 'In degree mode on a scientific, find the sine of 30.', at: 'ti-30xa', want: 'any scientific model', who: isSci, ok: (u, r, k) => near(r.v, .5) && (u.log || []).some((x) => /sin/i.test(x)), done: 'Exactly one half. If you got −0.988 you were in radians.' },
    { id: 'k', n: 'Kilobyte', t: 'Reach 1024 without typing it.', at: 'casio-82ms', ok: (u, r, k) => near(r.v, 1024) && !typed(u, '1024'), done: 'Two to the tenth. It is where every memory size comes from.' },
    { id: 'seven', n: 'Scheherazade', t: 'Multiply the three primes 7, 11 and 13.', at: 'hp-10s', ok: (u, r) => near(r.v, 1001) && !typed(u, '1001'), done: '1001. Multiply it by any three-digit number and that number appears twice.' },
    { id: 'pi', n: 'Nearly pi', t: 'A Chinese astronomer found this fraction around the year 480: 355 divided by 113. Work it out.', at: 'casio-260', ok: (u, r) => near(r.v, 355 / 113, 3e-7) || near(r.v, 355 / 113, 3e-5) && String(r.s).length < 8, done: 'Zu Chongzhi’s fraction is right to six decimal places.' },
    { id: 'gold', n: 'The golden ratio', t: 'Show it: one plus the square root of 5, all divided by 2.', at: 'ti-36x-pro', ok: (u, r, k) => near(r.v, (1 + Math.sqrt(5)) / 2, 3e-5) && !typed(u, '1.6180'), done: 'Press 1/x and only the first digit changes.' },
    { id: 'big', n: 'Off the scale', t: 'Get a number bigger than 10 to the 60th on one display.', at: 'casio-991ex', want: 'any scientific model', who: isSci, ok: (u, r) => r.v > 1e60 && isFinite(r.v), done: '50! is one way. There are only about 10⁸⁰ atoms to count.' },
  ];
  let got = D.store.get('cm.stamps', {}), book = false, active = null;
  const count = () => JOBS.filter((j) => got[j.id]).length;
  const css = document.createElement('style'); css.textContent = `
.top .wrap{padding-left:72px}#sd-tip{bottom:64px}#hall .hud-top{left:64px}#hall .hud .loading{font:800 clamp(26px,4vw,44px)/1.15 Archivo,system-ui,sans-serif;text-align:center;padding:24px;background:#1b2a2e;color:#f2ead8;align-content:center}
#stampBtn,#stampHall{font:700 15px Archivo,system-ui,sans-serif}
.controls #stampBtn{min-height:44px;border:0;border-radius:8px;background:#b4472f;color:#fff;padding:0 16px;cursor:pointer}
#sb{position:fixed;inset:0;z-index:300;display:none;place-items:center;background:rgba(16,20,22,.78);padding:14px}#sb.on{display:grid}
#sb>div{background:#f1e7cf;color:#26221a;width:min(980px,100%);max-height:94vh;overflow:auto;padding:26px 28px;font:16px/1.45 Archivo,system-ui,sans-serif}#sb h2{font-size:clamp(30px,4.4vw,46px);line-height:1;margin:0 0 6px;letter-spacing:-.02em}#sb .p{margin:0 0 18px;color:#5d5442}
#sb .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:0 24px}#sb .j{display:grid;grid-template-columns:62px 1fr;gap:12px;border-top:1px solid #c9b98f;padding:12px 0;align-items:start}#sb .j b{font-size:17px;display:block}#sb .j p{margin:2px 0 6px;font-size:14px;color:#4b4334}#sb .j button{all:unset;cursor:pointer;font-weight:700;font-size:14px;color:#8d2f1b;text-decoration:underline;text-underline-offset:3px;padding:4px 0}#sb .j button:focus-visible{outline:2px solid #8d2f1b}
.stp{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;border:2px dashed #b7a67a;color:#b7a67a;font:800 13px/1 Archivo,sans-serif;text-align:center}.stp.on{border:3px double #b4472f;color:#b4472f;transform:rotate(-12deg);background:#b4472f14}
#sb .c{margin-top:18px;display:flex;gap:8px}#sb .c button{min-height:46px;padding:0 20px;border:0;background:#26221a;color:#f1e7cf;font:700 15px Archivo,sans-serif;cursor:pointer}
#sj{position:fixed;right:16px;top:14px;z-index:140;width:min(330px,calc(100vw - 90px));background:#f1e7cf;color:#26221a;padding:12px 14px;font:14.5px/1.4 Archivo,system-ui,sans-serif;display:none;border-left:5px solid #b4472f}#sj.on{display:block}#sj b{display:block;font-size:16px}#sj button{all:unset;cursor:pointer;position:absolute;right:6px;top:4px;width:30px;height:30px;text-align:center;font-size:18px}
#sw{position:fixed;left:50%;top:50%;z-index:310;pointer-events:none;width:230px;height:230px;margin:-115px;border-radius:50%;border:9px double #b4472f;color:#b4472f;background:#f1e7cfee;display:none;place-items:center;text-align:center;font:800 27px/1.05 Archivo,sans-serif;padding:20px}#sw.on{display:grid;animation:stamp 2.6s ease both}@keyframes stamp{0%{transform:scale(2.4) rotate(6deg);opacity:0}12%{transform:scale(1) rotate(-11deg);opacity:1}82%{transform:scale(1) rotate(-11deg);opacity:1}100%{opacity:0;transform:scale(1) rotate(-11deg)}}
.dev.flipped{transform:rotate(180deg);transition:transform .8s}.dev{transition:transform .8s}
body.held #sj{top:64px}@media(max-width:700px){#sj{top:auto;bottom:96px;right:10px}#hall .hud .hint{font-size:12px}}
@media(prefers-reduced-motion:reduce){#sw.on{animation:none}}`;
  document.head.append(css);
  const mk = (id, tag) => { const e = document.createElement(tag || 'div'); e.id = id; document.body.append(e); return e; };
  const sb = mk('sb'), sj = mk('sj'), sw = mk('sw'); sb.append(document.createElement('div')); sb.setAttribute('role', 'dialog'); sb.setAttribute('aria-label', 'Stamp book');
  function openBook() {
    if (document.pointerLockElement) document.exitPointerLock(); book = true; const b = sb.firstChild, n = count(); b.innerHTML = `<h2>Stamp book</h2><p class="p">${n === 12 ? 'All twelve. The museum has nothing left to teach you.' : n ? n + ' of 12 stamps so far.' : 'Twelve small jobs, each done on a real exhibit. The calculators check your work themselves.'}</p>`;
    const g = document.createElement('div'); g.className = 'g'; JOBS.forEach((j, i) => { const d = document.createElement('div'); d.className = 'j'; d.innerHTML = `<div class="stp${got[j.id] ? ' on' : ''}">${got[j.id] ? esc(String(got[j.id]).slice(0, 14)) : i + 1}</div><div><b>${esc(j.n)}</b><p>${esc(got[j.id] ? j.done : j.t)}</p></div>`; const x = document.createElement('button'); x.type = 'button'; x.textContent = got[j.id] ? 'Do it again' : 'Take me to one'; x.onclick = () => { closeBook(); choose(j); }; d.lastChild.append(x); g.append(d); }); b.append(g);
    const c = document.createElement('div'); c.className = 'c'; const x = document.createElement('button'); x.type = 'button'; x.textContent = 'Close the book'; x.onclick = closeBook; c.append(x); b.append(c); sb.classList.add('on'); b.scrollTop = 0; b.querySelector('.j button').focus({ preventScroll: true });
  }
  function closeBook() { book = false; sb.classList.remove('on'); }
  sb.addEventListener('click', (e) => { if (e.target === sb) closeBook(); });
  function card() { if (!active) { sj.classList.remove('on'); return; } sj.innerHTML = `<b>${esc(active.n)}</b>${esc(active.t)}${active.want ? ' Works on ' + esc(active.want) + '.' : ''}<button type="button" aria-label="Hide">×</button>`; sj.querySelector('button').onclick = () => { active = null; card(); }; sj.classList.add('on'); }
  function choose(j) { active = j; card(); if (M.hallOpen && M.hall && M.hall.goTo) M.hall.goTo(j.at); else { location.hash = j.at; document.getElementById('stage').scrollIntoView({ block: 'start' }); } }
  M.onPress = (u, cmd) => {
    if (!u.log) u.log = []; u.log.push(String(cmd)); if (/^(clear|clx|ac|onc|cec|onac|c|ce)$/.test(cmd)) u.log = []; if (u.log.length > 80) u.log.shift(); const ex = u.ex || CATALOG.find((x) => x.id === (location.hash.slice(1))) || CATALOG.find((x) => x.sim === u.id); if (!ex || !plain(ex, u)) return; clearTimeout(u.stT);
    u.stT = setTimeout(() => { const r = read(u); if (!r) return; for (const j of JOBS) { if (got[j.id] && active !== j) continue; if (j.who && !j.who(ex)) continue; let ok = false; try { ok = j.ok(u, r, String(cmd), ex); } catch (e) { } if (ok) { award(j, u, ex); break; } } }, 160);
  };
  function award(j, u, ex) {
    got[j.id] = ex.model; D.store.set('cm.stamps', got); u.log = []; if (active === j) { active = null; card(); } sw.textContent = j.n; sw.classList.remove('on'); void sw.offsetWidth; sw.classList.add('on'); D.chime([392, 523, 659, 784], .12); setTimeout(() => D.tip(j.done + ' ' + count() + ' of 12 stamps.', 6500), 1500); btn();
    if (j.after === 'flip') { if (M.hallOpen && M.hall.flip) M.hall.flip(); else { const e = u.el; e.classList.add('flipped'); setTimeout(() => e.classList.remove('flipped'), 4200); } }
  }
  const b1 = document.createElement('button'); b1.type = 'button'; b1.id = 'stampBtn'; $('.controls').prepend(b1); b1.onclick = openBook; const b2 = document.createElement('button'); b2.type = 'button'; b2.id = 'stampHall'; $('.hud-top').append(b2); b2.onclick = openBook;
  const btn = () => { b1.textContent = b2.textContent = 'Stamp book ' + count() + '/12'; }; btn();
  addEventListener('keydown', (e) => { if (!book) return; if (e.key === 'Escape') { closeBook(); } if (!['Tab', 'Enter', ' '].includes(e.key)) e.preventDefault(); e.stopImmediatePropagation(); }, true);
  D.init({
    title: 'Calculator Museum', version: '2.0, with a stamp book', accent: '#e8a13c', at: 'left:14px;top:12px', file: 'calculator-museum', home: '../../index.html', esc: () => !book && M.hallOpen && !document.pointerLockElement && M.hall && M.hall.mode() === 'walk', onLeave: () => { },
    items: () => [{ label: 'Stamp book', sub: count() + ' of 12 stamps', fn: openBook }].concat(M.hallOpen ? [{ label: 'Go to', seg: [['door', 'Entrance'], ['basic', 'Basic'], ['scientific', 'Scientific'], ['financial', 'Financial'], ['graphing', 'Graphing']], get: () => null, set: (v) => { D.close(); M.hall.goRoom(v); } }, { label: 'Leave the hall for the 2D page', fn: () => $('#hallExit').click() }] : [{ label: 'Walk the 3D hall', fn: () => $('#hallBtn').click() }]),
    quality: (r) => { M.hallRatio = r; if (M.hall) M.hall.ratio(r); }, shot: () => (M.hallOpen && M.hall ? M.hall.shot() : null),
    help: [['Walk, look', 'Left stick, right stick', 'W A S D, and click the view to look'], ['Pick up a calculator', 'A', 'E'], ['Press the key under the dot', 'RT', 'Click'], ['In your hand: choose a key', 'D-pad or left stick, then A', 'Click its keys, or type'], ['2ND or SHIFT, ALPHA', 'X, Y', 'Click them'], ['Zoom, tilt', 'LT and RT, right stick', 'Scroll wheel'], ['Put it down', 'B', 'Tab'], ['Hall or 2D page', 'Select', 'The buttons at the top'], ['Menu', 'Start', 'Esc in the hall, or the button top left']],
    pad: { own: () => !book, ui: () => true, back: closeBook },
  });
  M.stamps = { JOBS, read, award, open: openBook, get got() { return got; }, choose };
})();
