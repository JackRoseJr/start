// ===== LabSim 2.0: field test, wide view, better light, menu and controller. Produced by Jack Orville Rose Jr =====
const LX = window.SimDeck;
{
  const st = document.createElement('style'); st.textContent = `
/* the field test: a page of its own to choose from, then the plate alone with a question card */
#ft{position:fixed;inset:0;z-index:40;display:none;overflow:auto;background:var(--paper);color:var(--ink);padding:max(1.4rem,5vh) max(1.2rem,8vw)}#ft.on{display:block}
#ft>div{max-width:62rem;margin:auto}#ft h2{font-size:clamp(2.1rem,4.4vw,3.4rem);letter-spacing:-.015em}#ft p{margin:.4rem 0 var(--s4);max-width:52ch;font-size:1.15rem}
#ft .labs{columns:3;column-gap:var(--s5)}#ft .labs button{display:grid;grid-template-columns:.9rem minmax(0,1fr) auto;gap:.6rem;align-items:center;width:100%;min-height:max(2.7rem,44px);text-align:left;break-inside:avoid;border-bottom:1px solid var(--rule);font-weight:700;font-size:1.12rem;padding:0 .4rem 0 0}
#ft .labs button::before{content:"";width:.9rem;height:1.6rem;border-radius:0 .3rem .3rem 0;background:oklch(.46 calc(var(--c)*1.5) var(--h))}
#ft .labs small{font-weight:400;font-size:var(--t2);color:var(--pencil);font-feature-settings:'lnum','tnum'}#ft .labs button:hover{background:var(--paper-lit)}#ft .labs button.best small{color:var(--ink);font-weight:800}
#ft .r{display:flex;gap:.6rem;margin-top:var(--s4);flex-wrap:wrap}#ft .r button{font-size:1.1rem;min-height:3rem}
#ft .big{font-size:clamp(4rem,11vw,7rem);font-weight:800;line-height:.95;letter-spacing:-.03em;font-feature-settings:'lnum';margin-top:.3rem}
#ft ul{padding:0;margin:0;list-style:none;border-top:1px solid var(--rule)}#ft li{padding:.55rem 0;border-bottom:1px solid var(--rule);display:flex;gap:1rem;justify-content:space-between;align-items:baseline}#ft li a{white-space:nowrap;font-weight:700;text-underline-offset:.2em}
#ft h3{font-size:var(--t4);margin:0 0 .4rem}
#fq{position:absolute;left:50%;top:max(1rem,env(safe-area-inset-top));transform:translateX(-50%);z-index:6;width:min(44rem,calc(100% - 1.6rem));max-height:62%;overflow:auto;background:var(--paper-lit);color:var(--ink);display:none;padding:var(--s3) var(--s4) 0;box-shadow:0 10px 30px rgba(0,0,0,.28)}
#fq .m{display:flex;justify-content:space-between;gap:1rem;color:var(--pencil);font-size:var(--t2);font-feature-settings:'lnum','tnum'}#fq .m b{color:var(--ink);font-size:var(--t4);line-height:1}
#fq h3{font-size:clamp(1.35rem,2.4vw,1.95rem);margin:.15rem 0 var(--s3)}#fq h3 b{background:var(--hi);color:var(--on-hi);padding:0 .2em;font-weight:800}
#fq .a{display:grid;grid-template-columns:1fr 1fr;gap:0 var(--s4);margin-bottom:var(--s3)}#fq .opt{min-height:max(3rem,44px);font-size:1.1rem;font-weight:500}
#fq p{margin:0 0 var(--s3)}#fq .nx{margin-bottom:var(--s3)}
/* the clock is the same ruler as the sliders, running out */
#fq .t{height:.7rem;margin:0 calc(var(--s4)*-1);background:repeating-linear-gradient(90deg,var(--rule) 0 1.5px,transparent 1.5px 5%)}#fq .t i{display:block;height:100%;background:var(--ink)}
body.ftest .book{display:block;height:100dvh}body.ftest .plate{position:static;height:100dvh}body.ftest .stage{height:100dvh!important}body.ftest .page,body.ftest .thumbs,body.ftest .capt,body.ftest #sd-btn#sd-btn,body.ftest #labels,body.ftest #tip{display:none!important}body.ftest #fq{display:block}
#ftLeave{display:none}body.ftest #ftLeave{display:block;position:absolute;right:1rem;bottom:1rem;z-index:6;min-height:44px;padding:0 .9rem;color:var(--plate-ink);font-weight:700;text-decoration:underline;text-underline-offset:.2em}
@media(max-width:900px){#ft .labs{columns:2}}
@media(max-width:560px){#ft{padding:60px 1.1rem 1.4rem}#ft .labs{columns:1}#fq{padding:.7rem 1rem 0}#fq .t{margin:0 -1rem}#fq .a{grid-template-columns:1fr}#fq .opt{min-height:44px;font-size:1rem}}`;
  document.head.append(st);
  const hd = document.querySelector('header'), b = el('button', 'act', 'Field test'); b.type = 'button'; b.id = 'ftBtn'; b.title = 'Ten specimens against the clock'; hd.append(b); b.onclick = () => ftMenu();
  const wv = el('button', '', 'Wide view'); wv.id = 'tWide'; wv.type = 'button'; wv.title = 'Give the plate the whole window (W)'; wv.setAttribute('aria-pressed', 'false'); $('.tools') && $('.tools').append(wv); wv.onclick = () => { const on = document.body.classList.toggle('wide'); wv.setAttribute('aria-pressed', on); if (!on) { document.body.classList.remove('bare'); $('#tCtl').setAttribute('aria-pressed', 'true'); } if (on && !isStack() && pane !== 'Watch') tab('Try'); measureLabels(); resize(); };
  $('#tCtl').onclick = () => { const off = document.body.classList.toggle('bare'); $('#tCtl').setAttribute('aria-pressed', !off); resize(); };
  const lv = el('button', '', 'Leave the field test'); lv.id = 'ftLeave'; lv.type = 'button'; lv.onclick = () => ftQuit(); $('#stage').append(lv);
  const f = el('div'); f.id = 'ft'; f.setAttribute('role', 'dialog'); f.setAttribute('aria-label', 'Field test'); f.append(el('div')); document.body.append(f);
  const q = el('div'); q.id = 'fq'; q.setAttribute('role', 'status'); $('#stage').append(q);
}
/* light: soft studio reflections, a warmer key and a cool rim */
{
  try { LX.reflections(THREE, renderer, scene, { power: .7, wall: '#5a6570', floor: '#2a2430', sky: '#cfe2ff', lamp: '#fff1dc' }); } catch (e) { console.warn(e); }
  keyL.color.set(0xfff0dc); keyL.intensity = .8; fillL.color.set(0x9db8ff); fillL.intensity = .5; scene.children.forEach(o => { if (o.isHemisphereLight) o.intensity = .5; if (o.isAmbientLight) o.intensity = .06; });
}
const shine = o => o && o.traverse(m => { if (m.material) [].concat(m.material).forEach(k => { if (k.isMeshStandardMaterial && !k.userData.lx) { k.userData.lx = 1; k.envMapIntensity = k.transparent ? .5 : .42; if (k.roughness > .5) k.roughness -= .12; } }); });
const load0 = load; load = function (d) { load0(d); shine(root); frameUp(); };
const buildAnim0 = buildAnim; buildAnim = function () { buildAnim0(); shine(animRoot); };
/* in the field test the question card covers the top of the plate, so the model moves down a little */
function frameUp() {
  const w = view.clientWidth, h = view.clientHeight; if (!w || !h || !document.body.classList.contains('ftest')) return;
  camera.setViewOffset(w, h, 0, -h * .1, w, h); camera.updateProjectionMatrix();
}
const resize0 = resize; resize = function () { resize0(); frameUp(); }; addEventListener('resize', () => frameUp()); new ResizeObserver(() => frameUp()).observe(view);
/* ---------- field test: ten specimens. Point at the part that is named, or answer the question. ---------- */
let FT = null; const FT_T = 20, bestKey = k => 'lab.ft.' + k;
function ftMenu() {
  const b = $('#ft').firstChild, ov = k => LX.store.get(bestKey(k), 0); b.innerHTML = '<h2>Field test</h2><p>Ten plates, twenty seconds each. On some you point at a part of the model, on others you answer a question. Quick answers score more, and a run of right ones multiplies the score.</p>';
  const start = el('button', 'go pri', `Test me on every lab${ov('all') ? ', best ' + ov('all').toLocaleString('en-US') : ''}`); start.type = 'button'; start.onclick = () => ftStart('all');
  const L = el('div', 'labs'); Object.keys(LABS).forEach(k => { const x = el('button', ov(k) ? 'best' : '', `<span>${PLAIN[k]}</span><small>${ov(k) ? 'Best ' + ov(k).toLocaleString('en-US') : mineOf(k).length + ' plates'}</small>`); x.type = 'button'; x.dataset.s = k; x.onclick = () => ftStart(k); L.append(x); }); b.append(el('h3', '', 'Pick one lab'));b.append(L);
  const r = el('div', 'r'), c = el('button', 'go', 'Back to the plate'); c.type = 'button'; c.onclick = ftClose; r.append(start, c); b.children[1].after(r); r.style.margin = '0 0 2rem'; $('#ft').classList.add('on'); start.focus();
}
function ftClose() { $('#ft').classList.remove('on'); }
function ftStart(k) {
  const pool = MODS.filter(m => k === 'all' || subjOf(m) === k); const pick = []; let last = ''; while (pick.length < 10 && pool.length) { const i = Math.random() * pool.length | 0, m = pool.splice(i, 1)[0]; if (k === 'all' && subjOf(m) === last && pool.length > 20) { pool.push(m); continue; } last = subjOf(m); pick.push(m); }
  for (const n = pick.length; n > 1 && pick.length < 10;) pick.push(pick[pick.length - (n - 1 | 1)]); // a small lab: topics come round again, with a question where there was a part to find, and the other way round
  FT = { k, spare: pool, pick, n: -1, score: 0, streak: 0, right: 0, miss: [], back: cur && cur.def, spin: spinPref, lab: labelsOn }; ftClose(); document.body.classList.remove('wide'); document.body.classList.add('ftest'); paused = false; ftNext();
}
function ftSeen() { // which parts can really be clicked from here
  const r = renderer.domElement.getBoundingClientRect(), n = {}; scene.updateMatrixWorld(true); const nx = 30, ny = 18; for (let j = 2; j < ny; j++) for (let i = 1; i < nx; i++) { const y = r.top + (j + .3) / ny * r.height; if (y < r.top + 150) continue; const k = hitPart(r.left + i / nx * r.width, y); if (k) n[k] = (n[k] || 0) + 1; } return n;
}
function ftNext() {
  FT.n++; if (FT.n >= FT.pick.length) return ftEnd(); const d = FT.pick[FT.n]; if (subjOf(d) !== subject) { subject = subjOf(d); document.documentElement.dataset.s = subject; } load(d); setMode('sim', true); if (cur.inst.update) try { cur.inst.update(.02, .02); } catch (e) {} /* topics that share a model hide the other models on their first tick */ FT.wait = false; FT.kind = 'ask'; resize(); orbit.spin = false; updOrbit(0); camera.updateMatrixWorld(true);
  if (FT.n % 2 === 0) { const n = ftSeen(), names = new Set(), ok = Object.keys(n).filter(k => { const p = d.parts[k]; if (!p || p.shell || n[k] < 3 || names.has(p.name)) return false; names.add(p.name); return onlyK().includes(k); }); if (ok.length < 3 && FT.spare.length && (FT.tryN = (FT.tryN || 0) + 1) < 5) { FT.pick[FT.n] = FT.spare.splice(Math.random() * FT.spare.length | 0, 1)[0]; FT.n--; return ftNext(); } FT.tryN = 0; if (ok.length >= 3) { FT.kind = 'point'; ok.sort((a, b) => n[a] - n[b]); FT.want = ok[Math.random() * Math.min(ok.length, 5) | 0]; } }
  if (FT.kind === 'ask') { FT.q = d.quiz[Math.random() * d.quiz.length | 0]; orbit.spin = true; } FT.left = FT_T; ftDraw(); FT.wait = true;
}
function ftDraw(res) {
  const b = $('#fq'), d = cur.def; b.innerHTML = `<div class="m"><span>${FT.n + 1} of 10, ${esc(d.title)}</span><span>${FT.streak > 1 ? 'next one counts ×' + ftMul(1).toFixed(1) + ' &nbsp;' : ''}<b>${FT.score.toLocaleString('en-US')}</b></span></div>`;
  if (FT.kind === 'point') b.insertAdjacentHTML('beforeend', `<h3>${res ? (res.ok ? 'Yes, that is it' : res.k ? 'That is the ' + esc(d.parts[res.k].name.toLowerCase()) : 'Out of time') : 'Point at the <b>' + esc(d.parts[FT.want].name) + '</b>'}</h3>`); else { b.insertAdjacentHTML('beforeend', `<h3>${FT.q.q}</h3>`); const a = el('div', 'a'); FT.q.a.forEach((o, i) => { const k = res ? (i === FT.q.c ? 'right' : i === res.i ? 'wrong' : '') : '', x = el('button', 'opt ' + k, `<em>${i + 1}</em><span>${o}</span>${MARK[k] || ''}`); x.type = 'button'; x.disabled = !!res; x.onclick = () => ftJudge(i === FT.q.c, { i }); a.append(x); }); b.append(a); }
  if (res) { b.insertAdjacentHTML('beforeend', `<p>${FT.kind === 'point' ? '<b>' + esc(d.parts[FT.want].name) + '.</b> ' + esc(d.parts[FT.want].desc) : FT.q.why}</p>`); const n = el('button', 'nx go pri', FT.n === 9 ? 'See your result' : 'Next plate'); n.type = 'button'; n.onclick = ftNext; b.append(n); n.focus({ preventScroll: true }); }
  else b.insertAdjacentHTML('beforeend', '<div class="t"><i></i></div>');
}
const ftMul = (n = 0) => Math.min(3, 1 + Math.max(0, FT.streak + n - 1) * .5);
function ftJudge(ok, r) {
  if (!FT || !FT.wait) return; FT.wait = false; r.ok = ok; const d = cur.def; if (ok) { FT.streak++; FT.right++; FT.score += Math.round((100 + 100 * FT.left / FT_T) * ftMul()); LX.chime([587, 784, 988], .09); } else { FT.streak = 0; FT.miss.push([d, FT.kind === 'point' ? d.parts[FT.want].name : strip(FT.q.q)]); LX.chime([247, 196], .1); }
  if (FT.kind === 'point') { select0(FT.want); orbit.spin = true; } ftDraw(r);
}
const select0 = select; select = function (k) { if (FT) { if (FT.wait && FT.kind === 'point' && k) ftJudge(k === FT.want, { k }); return; } select0(k); };
function ftEnd() {
  const s = FT, old = LX.store.get(bestKey(s.k), 0), nb = s.score > old; if (nb) LX.store.set(bestKey(s.k), s.score); FT = null; document.body.classList.remove('ftest'); resize(); const b = $('#ft').firstChild; b.innerHTML = `<h2>${s.right >= 9 ? 'Head of the lab' : s.right >= 7 ? 'Sharp eyes' : s.right >= 4 ? 'Good fieldwork' : 'Back to the bench'}</h2><div class="big">${s.score.toLocaleString('en-US')}</div><p>${s.right} of 10 right. ${nb ? (old ? 'That beats your old best of ' + old.toLocaleString('en-US') + '.' : 'That is your first score to beat.') : 'Your best is ' + old.toLocaleString('en-US') + '.'}</p>`;
  if (s.miss.length) { b.append(el('h3', '', 'Worth another look')); const u = el('ul'); s.miss.forEach(([d, t]) => { const l = el('li', '', `<span>${esc(t)}</span>`), a = el('a', '', 'Study ' + esc(d.title)); a.href = '#' + d.id; a.onclick = () => { ftClose(); if (cur.def !== d) { if (subjOf(d) !== subject) setSubject(subjOf(d)); load(d); } }; l.append(a); u.append(l); }); b.append(u); }
  const r = el('div', 'r'), g = el('button', 'go pri', 'Go again'), c = el('button', 'go', 'Back to the plate'); g.type = c.type = 'button'; g.onclick = () => ftStart(s.k); c.onclick = () => { ftClose(); if (s.back) { setSubject(subjOf(s.back)); load(s.back); } }; r.append(g, c); b.append(r); r.style.order = 0; b.children[2].after(r); r.style.margin = '0 0 2rem'; $('#ft').classList.add('on'); g.focus(); LX.chime([392, 523, 659, 784], .1); setSubject(subject); orbit.spin = spinPref = s.spin;
}
function ftQuit() { if (!FT) return; const b = FT.back; FT = null; document.body.classList.remove('ftest'); resize(); if (b) { setSubject(subjOf(b)); load(b); } }
const updOrbit0 = updOrbit; let ftClock = performance.now(); updOrbit = function (dt) { updOrbit0(dt); const n = performance.now(), rd = Math.min(.25, (n - ftClock) / 1000); ftClock = n; if (FT && FT.wait && !LX.isOpen) { FT.left -= rd; const i = $('#fq .t i'); if (i) i.style.width = clamp(FT.left / FT_T * 100, 0, 100) + '%'; if (FT.left <= 0) ftJudge(false, {}); } };
addEventListener('keydown', e => { if (e.target.closest && e.target.closest('input,select,textarea')) return; if ((e.key === 'w' || e.key === 'W') && !FT) $('#tWide').click(); if (FT && FT.wait && FT.kind === 'ask' && /^[1-4]$/.test(e.key)) { const x = $('#fq').querySelectorAll('.a button')[e.key - 1]; x && x.click(); } });
LX.init({ title: 'LabSim', version: 'Field guide edition, 3.0', accent: '#ffd23d', at: 'left:8px;top:4px', file: 'labsim', home: '../../index.html', esc: () => !$('#ft').classList.contains('on') && !$('#demoDlg').open && !document.body.matches('.ix'),
  items: () => FT ? [{ label: 'Leave the field test', fn: ftQuit }] : [{ label: 'Field test', sub: 'Ten plates against the clock', fn: ftMenu }, { label: 'Surprise me', sub: 'Open one of ' + MODS.length + ' topics at random', fn: () => { location.hash = MODS[Math.random() * MODS.length | 0].id; } }, { label: 'Watch the seven-minute film', fn: () => { $('#demoDlg').showModal(); $('#demoVid').play().catch(() => { }); } }],
  quality: r => { renderer.setPixelRatio(r); resize(); }, shot: () => { renderer.render(scene, camera); return renderer.domElement; },
  help: [['Turn the model', 'Right stick', 'Drag'], ['Zoom', 'LT and RT', 'Scroll wheel or pinch'], ['Point and press', 'Left stick, then A', 'Mouse'], ['Jump between buttons', 'D-pad', 'Tab'], ['Next or last topic', 'LB and RB', 'The arrows beside Index'], ['Pause the simulation', 'X', 'Space'], ['Numbers, names or no labels', 'Y', 'L'], ['Find a topic', 'Index button', '/'], ['Wide view', 'R3', 'W'], ['Menu', 'Start', 'Esc']],
  pad: { ui: () => true, view: '#view canvas', turn: (x, y) => { orbit.goal = null; orbit.theta -= x * .006; orbit.phi -= y * .006; }, hello: 'Controller ready. Left stick points, A presses, right stick turns the model.', back: () => { if (FT) return; if (document.body.matches('.ix')) return openIndex(false); if ($('#ft').classList.contains('on')) ftClose(); else if ($('#demoDlg').open) $('#demoDlg').close(); else if (sel) select(null); }, keys: { 2: () => tPause.click(), 3: () => tLabels.click(), 4: () => ftStep(-1), 5: () => ftStep(1), 11: () => $('#tWide').click() } } });
function ftStep(n) { if (FT) return; const L = MODS.filter(m => subjOf(m) === subject), i = L.indexOf(cur.def); location.hash = L[(i + n + L.length) % L.length].id; }
window.LAB = { get FT() { return FT; }, seen: ftSeen, MODS, start: ftStart, judge: ftJudge, next: ftNext, menu: ftMenu, load: id => { location.hash = id; }, raw: m => { load(m); resize(); updOrbit(0); renderer.render(scene, camera); if (cur.inst.update) { cur.inst.update(.02, .02); renderer.render(scene, camera); } } };
