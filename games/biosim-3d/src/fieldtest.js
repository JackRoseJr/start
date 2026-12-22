// ===== LabSim 2.0: field test, wide view, better light, menu and controller. Produced by Jack Orville Rose Jr =====
const LX = window.SimDeck;
{
  const st = document.createElement('style'); st.textContent = `
header{padding-left:62px!important}header .ft{height:34px;border:0;border-radius:var(--r-key);background:var(--signal);color:#fff;font:700 var(--t-s)/1 var(--f-body);padding:0 14px;white-space:nowrap;flex:none}header .ft:hover{background:#cf4f0b}
@media(max-width:1000px){header .sub{display:none}}@media(max-width:1180px){header .prog{display:none}}
@media(min-width:601px) and (max-width:1080px){.saytog span,header .demo .lbl{display:none}header{gap:10px}}
@media(max-width:600px){header{padding-left:52px!important}header .ft{padding:0 10px;height:40px}header .saytog,header .demo{display:none!important}}
body.wide .app{grid-template-columns:minmax(0,1fr)!important}body.wide nav,body.wide aside{display:none}
#ft{position:fixed;inset:0;z-index:40;display:none;place-items:center;background:rgba(14,18,17,.86);padding:16px;color:#f3ecd8}#ft.on{display:grid}
#ft>div{width:min(680px,100%);max-height:94vh;overflow:auto;background:#1e2624;border-top:4px solid var(--signal);padding:28px 30px}#ft h2{font-size:clamp(32px,5vw,46px);letter-spacing:-.025em;margin:0 0 6px}#ft p{margin:0 0 18px;color:#b9c2bd;font-size:16px;max-width:54ch}
#ft .labs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#ft button{min-height:46px;border:1px solid #46524e;background:#2a3431;color:#f3ecd8;font:600 16px var(--f-body);padding:8px 14px;border-radius:2px;text-align:left}#ft .labs small{display:block;font-weight:400;font-size:12.5px;color:#a3aca7}#ft button:hover,#ft button:focus-visible{border-color:var(--signal);outline:none}#ft button.pri{background:var(--signal);border-color:var(--signal);color:#fff}#ft button.pri small{color:#ffe1cf}#ft .r{display:flex;gap:8px;margin-top:18px;flex-wrap:wrap}
#ft .big{font:700 74px/1 var(--f-body);letter-spacing:-.04em;color:#fff}#ft ul{padding:0;margin:14px 0 0;list-style:none}#ft li{padding:9px 0;border-top:1px solid #3a4542;font-size:15px;display:flex;gap:10px;justify-content:space-between}#ft li a{color:#ff9a63;white-space:nowrap}
#fq{position:absolute;left:50%;top:18px;transform:translateX(-50%);z-index:6;width:min(620px,calc(100% - 28px));background:var(--label);color:var(--label-ink);display:none;border-top:4px solid var(--signal);padding:14px 18px 0;box-shadow:0 12px 40px rgba(0,0,0,.4)}#fq .m{display:flex;justify-content:space-between;font:600 13px var(--f-num);color:#6b5f45}#fq h3{font-size:clamp(20px,2.6vw,28px);margin:4px 0 12px;line-height:1.15}#fq h3 b{color:#b8460a}#fq .a{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:14px}#fq .a button{min-height:50px;text-align:left;border:1px solid #cbbf9f;background:#fffaf0;color:inherit;padding:8px 12px;font:600 15.5px/1.25 var(--f-body);border-radius:2px}#fq .a button:hover:not(:disabled),#fq .a button:focus-visible{border-color:#1c211f;outline:none}#fq .a .ok{background:#cfe8d2;border-color:#2b7a3d}#fq .a .no{background:#f6d3cd;border-color:#b42318}#fq p{margin:0 0 14px;font-size:15px;line-height:1.45}#fq .t{height:5px;margin:0 -18px;background:#d9ccab}#fq .t i{display:block;height:100%;background:var(--signal)}#fq .nx{min-height:44px;padding:0 20px;border:0;background:#1c211f;color:#fff;font:700 15px var(--f-body);margin:0 0 14px}
body.ftest .app{grid-template-columns:minmax(0,1fr)!important;height:100dvh}body.ftest header,body.ftest .subj,body.ftest nav,body.ftest aside,body.ftest .ctrl,body.ftest .tools,body.ftest .modesw,body.ftest .hud,body.ftest #sd-btn{display:none!important}body.ftest #fq{display:block}body.ftest #pick{top:auto;bottom:22px}body.ftest #labels{display:none}body.ftest #tip{display:none}
@media(max-width:900px){body.ftest .app{display:block!important}body.ftest .stage,body.ftest .center{height:100dvh!important;min-height:0!important;max-height:none!important}}
@media(max-width:560px){#ft .labs{grid-template-columns:1fr 1fr}#fq .a{grid-template-columns:1fr}#fq .a button{min-height:44px;font-size:14.5px}}`;
  document.body.append(st);
  const hd = document.querySelector('header'), b = el('button', 'ft', 'Field test'); b.type = 'button'; b.id = 'ftBtn'; hd.insertBefore(b, $('#prog')); b.onclick = () => ftMenu();
  const wv = el('button', '', 'Wide view'); wv.id = 'tWide'; wv.type = 'button'; wv.title = 'Hide the side panels (W)'; wv.setAttribute('aria-pressed', 'false'); $('.tools') && $('.tools').append(wv); wv.onclick = () => { const on = document.body.classList.toggle('wide'); wv.setAttribute('aria-pressed', on); resize(); };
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
/* keep the subject clear of the control panel */
function frameUp() {
  const w = view.clientWidth, h = view.clientHeight, c = $('#ctrl'); if (!w || !h || (!document.body.classList.contains('ftest') && (w >= 1500 || w <= 640 || (cur && cur.def.auto)))) return; let sx = 0, sy = 0;
  if (!document.body.classList.contains('ftest') && !c.hidden && c.open && w > 640) { if (document.body.classList.contains('animmode')) sy = Math.min(h * .2, c.offsetHeight / 2); else if (w < 1500) sx = -Math.min(w * .24, (c.offsetWidth + 22) / 2); }
  if (document.body.classList.contains('ftest')) sy = -h * .07;
  if (sx || sy) camera.setViewOffset(w, h, sx, sy, w, h); else camera.clearViewOffset(); camera.updateProjectionMatrix();
}
const resize0 = resize; resize = function () { resize0(); frameUp(); }; addEventListener('resize', () => frameUp()); new ResizeObserver(() => frameUp()).observe(view);
$('#ctrl').addEventListener('toggle', frameUp); const setMode0 = setMode; setMode = function (m, q) { setMode0(m, q); setTimeout(frameUp, 30); };
/* ---------- field test: ten specimens. Point at the part that is named, or answer the question. ---------- */
let FT = null; const FT_T = 20, bestKey = k => 'lab.ft.' + k;
function ftMenu() {
  const b = $('#ft').firstChild, ov = k => LX.store.get(bestKey(k), 0); b.innerHTML = '<h2>Field test</h2><p>Ten specimens from the shelves. Half the time you point at a part in 3D, half the time you answer a question. Faster is worth more, and streaks multiply.</p>';
  const L = el('div', 'labs'); [['all', 'Every lab'], ...Object.keys(LABS).map(k => [k, LABS[k].name.replace(' 3D', '')])].forEach(([k, n], i) => { const x = el('button', i ? '' : 'pri', `${n}<small>${ov(k) ? 'Best ' + ov(k).toLocaleString('en-US') : MODS.filter(m => k === 'all' || subjOf(m) === k).length + ' topics'}</small>`); x.type = 'button'; x.onclick = () => ftStart(k); L.append(x); }); b.append(L);
  const r = el('div', 'r'), c = el('button', '', 'Back to the lab'); c.type = 'button'; c.onclick = ftClose; r.append(c); b.append(r); $('#ft').classList.add('on'); L.firstChild.focus();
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
  FT.n++; if (FT.n >= FT.pick.length) return ftEnd(); const d = FT.pick[FT.n]; if (subjOf(d) !== subject) subject = subjOf(d); load(d); setMode('sim', true); if (cur.inst.update) try { cur.inst.update(.02, .02); } catch (e) {} /* topics that share a model hide the other models on their first tick */ FT.wait = false; FT.kind = 'ask'; resize(); orbit.spin = false; updOrbit(0); camera.updateMatrixWorld(true);
  if (FT.n % 2 === 0) { const n = ftSeen(), names = new Set(), ok = Object.keys(n).filter(k => { const p = d.parts[k]; if (!p || p.shell || n[k] < 3 || names.has(p.name)) return false; names.add(p.name); return onlyK().includes(k); }); if (ok.length < 3 && FT.spare.length && (FT.tryN = (FT.tryN || 0) + 1) < 5) { FT.pick[FT.n] = FT.spare.splice(Math.random() * FT.spare.length | 0, 1)[0]; FT.n--; return ftNext(); } FT.tryN = 0; if (ok.length >= 3) { FT.kind = 'point'; ok.sort((a, b) => n[a] - n[b]); FT.want = ok[Math.random() * Math.min(ok.length, 5) | 0]; } }
  if (FT.kind === 'ask') { FT.q = d.quiz[Math.random() * d.quiz.length | 0]; orbit.spin = true; } FT.left = FT_T; ftDraw(); FT.wait = true;
}
function ftDraw(res) {
  const b = $('#fq'), d = cur.def; b.innerHTML = `<div class="m"><span>${FT.n + 1} of 10, ${esc(d.title)}</span><span>${FT.score.toLocaleString('en-US')}${FT.streak > 1 ? ' · ×' + ftMul().toFixed(1) : ''}</span></div>`;
  if (FT.kind === 'point') b.insertAdjacentHTML('beforeend', `<h3>${res ? (res.ok ? 'Yes, that is it' : res.k ? 'That is the ' + esc(d.parts[res.k].name.toLowerCase()) : 'Out of time') : 'Point at the <b>' + esc(d.parts[FT.want].name) + '</b>'}</h3>`); else { b.insertAdjacentHTML('beforeend', `<h3>${FT.q.q}</h3>`); const a = el('div', 'a'); FT.q.a.forEach((o, i) => { const x = el('button', res ? (i === FT.q.c ? 'ok' : i === res.i ? 'no' : '') : '', o); x.type = 'button'; x.disabled = !!res; x.onclick = () => ftJudge(i === FT.q.c, { i }); a.append(x); }); b.append(a); }
  if (res) { b.insertAdjacentHTML('beforeend', `<p>${FT.kind === 'point' ? '<b>' + esc(d.parts[FT.want].name) + '.</b> ' + esc(d.parts[FT.want].desc) : FT.q.why}</p>`); const n = el('button', 'nx', FT.n === 9 ? 'See your result' : 'Next specimen'); n.type = 'button'; n.onclick = ftNext; b.append(n); n.focus({ preventScroll: true }); }
  else b.insertAdjacentHTML('beforeend', '<div class="t"><i></i></div>');
}
const ftMul = () => Math.min(3, 1 + Math.max(0, FT.streak - 1) * .5);
function ftJudge(ok, r) {
  if (!FT || !FT.wait) return; FT.wait = false; r.ok = ok; const d = cur.def; if (ok) { FT.streak++; FT.right++; FT.score += Math.round((100 + 100 * FT.left / FT_T) * ftMul()); LX.chime([587, 784, 988], .09); } else { FT.streak = 0; FT.miss.push([d, FT.kind === 'point' ? d.parts[FT.want].name : strip(FT.q.q)]); LX.chime([247, 196], .1); }
  if (FT.kind === 'point') { select0(FT.want); orbit.spin = true; } ftDraw(r);
}
const select0 = select; select = function (k) { if (FT) { if (FT.wait && FT.kind === 'point' && k) ftJudge(k === FT.want, { k }); return; } select0(k); };
function ftEnd() {
  const s = FT, old = LX.store.get(bestKey(s.k), 0), nb = s.score > old; if (nb) LX.store.set(bestKey(s.k), s.score); FT = null; document.body.classList.remove('ftest'); resize(); const b = $('#ft').firstChild; b.innerHTML = `<h2>${s.right >= 9 ? 'Head of the lab' : s.right >= 7 ? 'Sharp eyes' : s.right >= 4 ? 'Good fieldwork' : 'Back to the bench'}</h2><div class="big">${s.score.toLocaleString('en-US')}</div><p>${s.right} of 10 right. ${nb ? (old ? 'That beats your old best of ' + old.toLocaleString('en-US') + '.' : 'That is your first score to beat.') : 'Your best is ' + old.toLocaleString('en-US') + '.'}</p>`;
  if (s.miss.length) { const u = el('ul'); s.miss.forEach(([d, t]) => { const l = el('li', '', `<span>${esc(t)}</span>`), a = el('a', '', 'Study ' + esc(d.title)); a.href = '#' + d.id; a.onclick = () => { ftClose(); if (cur.def !== d) { if (subjOf(d) !== subject) setSubject(subjOf(d)); load(d); } }; l.append(a); u.append(l); }); b.append(u); }
  const r = el('div', 'r'), g = el('button', 'pri', 'Go again'), c = el('button', '', 'Back to the lab'); g.type = c.type = 'button'; g.onclick = () => ftStart(s.k); c.onclick = () => { ftClose(); if (s.back) { setSubject(subjOf(s.back)); load(s.back); } }; r.append(g, c); b.append(r); $('#ft').classList.add('on'); g.focus(); LX.chime([392, 523, 659, 784], .1); setSubject(subject); orbit.spin = spinPref = s.spin;
}
function ftQuit() { if (!FT) return; const b = FT.back; FT = null; document.body.classList.remove('ftest'); resize(); if (b) { setSubject(subjOf(b)); load(b); } }
const updOrbit0 = updOrbit; let ftClock = performance.now(); updOrbit = function (dt) { updOrbit0(dt); const n = performance.now(), rd = Math.min(.25, (n - ftClock) / 1000); ftClock = n; if (FT && FT.wait && !LX.isOpen) { FT.left -= rd; const i = $('#fq .t i'); if (i) i.style.width = clamp(FT.left / FT_T * 100, 0, 100) + '%'; if (FT.left <= 0) ftJudge(false, {}); } };
addEventListener('keydown', e => { if (e.target.closest && e.target.closest('input,select,textarea')) return; if ((e.key === 'w' || e.key === 'W') && !FT) $('#tWide').click(); if (FT && FT.wait && FT.kind === 'ask' && /^[1-4]$/.test(e.key)) { const x = $('#fq').querySelectorAll('.a button')[e.key - 1]; x && x.click(); } });
LX.init({ title: 'LabSim', version: '2.1, with ten new labs', accent: '#ff7a33', at: 'left:8px;top:6px', file: 'labsim', home: '../../index.html', esc: () => !$('#ft').classList.contains('on') && !$('#demoDlg').open,
  items: () => FT ? [{ label: 'Leave the field test', fn: ftQuit }] : [{ label: 'Field test', sub: 'Ten specimens against the clock', fn: ftMenu }, { label: 'Surprise me', sub: 'Open one of ' + MODS.length + ' topics at random', fn: () => { location.hash = MODS[Math.random() * MODS.length | 0].id; } }, { label: 'Watch the seven-minute film', fn: () => { $('#demoDlg').showModal(); $('#demoVid').play().catch(() => { }); } }],
  quality: r => { renderer.setPixelRatio(r); resize(); }, shot: () => { renderer.render(scene, camera); return renderer.domElement; },
  help: [['Turn the specimen', 'Right stick', 'Drag'], ['Zoom', 'LT and RT', 'Scroll wheel or pinch'], ['Point and press', 'Left stick, then A', 'Mouse'], ['Jump between buttons', 'D-pad', 'Tab'], ['Next or last topic', 'LB and RB', 'The list on the left'], ['Pause the simulation', 'X', 'Space'], ['Labels on or off', 'Y', 'L'], ['Wide view', 'R3', 'W'], ['Menu', 'Start', 'Esc']],
  pad: { ui: () => true, view: '#view canvas', turn: (x, y) => { orbit.goal = null; orbit.theta -= x * .006; orbit.phi -= y * .006; }, hello: 'Controller ready. Left stick points, A presses, right stick turns the specimen.', back: () => { if (FT) return; if ($('#ft').classList.contains('on')) ftClose(); else if ($('#demoDlg').open) $('#demoDlg').close(); else if (sel) select(null); }, keys: { 2: () => tPause.click(), 3: () => tLabels.click(), 4: () => ftStep(-1), 5: () => ftStep(1), 11: () => $('#tWide').click() } } });
function ftStep(n) { if (FT) return; const L = MODS.filter(m => subjOf(m) === subject), i = L.indexOf(cur.def); location.hash = L[(i + n + L.length) % L.length].id; }
window.LAB = { get FT() { return FT; }, seen: ftSeen, MODS, start: ftStart, judge: ftJudge, next: ftNext, menu: ftMenu, load: id => { location.hash = id; }, raw: m => { load(m); resize(); updOrbit(0); renderer.render(scene, camera); if (cur.inst.update) { cur.inst.update(.02, .02); renderer.render(scene, camera); } } };
