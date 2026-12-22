/* State, field movement, story, side missions, the world map and the main loop. */
const fresh = () => ({ v: 1, area: 'town', pos: [10.5, 18.8, .78], team: ['wick'], hp: { wick: 42 }, lvl: 1, xp: 0, coins: 20, glow: 20, maxGlow: 20, boost: { hp: 0, atk: 0, def: 0 }, bag: { honey: 3, oil: 1, kindling: 1 }, flags: {}, opened: [], pickles: [], lamp: { area: 'town', x: 11.4, z: 12.6, f: .7 }, open: ['town'], best: 0, wares: 0, time: 0, stats: { perfect: 0, good: 0, miss: 0, battles: 0 }, opts: { easy: false } });
/* Inside the game library the game opens with ?library in the address and can send the player back. */
const LIB = new URLSearchParams(location.search).has('library') && window.parent !== window;
const lib = (type, o) => { if (LIB) try { parent.postMessage({ type: 'library:' + type, ...o }, location.origin); } catch (e) { } };
let S = fresh(), L = null, mode = 'title', busy = 0, clock = 0, view;
const STORE = 'wick-long-dusk-1';
const readSave = () => { try { const d = JSON.parse(localStorage.getItem(STORE)); return d && d.v === 1 ? d : null; } catch (e) { return null; } };
function save() { if (mode === 'title') return; try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { } }

/* ---- renderer and field scene ---- */
const small = matchMedia('(pointer: coarse)').matches;
const R3 = new THREE.WebGLRenderer({ canvas: $('stage'), antialias: true });
R3.shadowMap.enabled = true; R3.shadowMap.type = THREE.PCFSoftShadowMap;
const FS = new THREE.Scene(), FC = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 200), camAt = new V3(10, 1, 18); let camSize = 5.6, camWant = 5.6;
const hemi = new THREE.HemisphereLight('#d9dcff', '#96607c', .6), sunL = new THREE.DirectionalLight('#ffe0b4', .8);
sunL.castShadow = true; sunL.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); Object.assign(sunL.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 60 }); sunL.shadow.bias = -.0015; FS.add(hemi, sunL, sunL.target);
view = { scene: FS, cam: FC };
function resize() { R3.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.6 : 2)); R3.setSize(innerWidth, innerHeight, false); }
addEventListener('resize', resize); resize();

/* Confetti-sized particles, shared by both scenes. */
const PN = 180, bits = Array.from({ length: PN }, () => ({ l: 0, p: new V3(), v: new V3(), s: 1 })), PM = {}; let bi = 0;
for (const s of [FS, BV.scene]) { const m = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.075), new THREE.MeshBasicMaterial(), PN); m.frustumCulled = false; m.setColorAt(0, new THREE.Color('#fff')); s.add(m); PM[s.uuid] = m; }
function burst(p, color, n, v) { const m = PM[view.scene.uuid], c = new THREE.Color(color); for (let i = 0; i < n; i++) { const b = bits[bi]; b.l = b.t = .4 + Math.random() * .5; b.p.copy(p); b.v.set(Math.random() - .5, Math.random() * .9, Math.random() - .5).multiplyScalar(v * 1.4); b.s = .6 + Math.random(); m.setColorAt(bi, c); bi = (bi + 1) % PN; } m.instanceColor.needsUpdate = true; }
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new V3(), _e = new THREE.Euler();
function bitsTick(dt) { const m = PM[view.scene.uuid]; bits.forEach((b, i) => { if (b.l > 0) { b.l -= dt; b.v.y -= dt * 7; b.p.addScaledVector(b.v, dt); } const s = b.l > 0 ? b.s * b.l / b.t : 0; m.setMatrixAt(i, _m.compose(b.p, _q.setFromEuler(_e.set(b.l * 9, b.l * 7, 0)), _s.set(s, s, s))); }); m.instanceMatrix.needsUpdate = true; }

/* ---- player ---- */
const P = { x: 0, y: 0, z: 0, vy: 0, f: 0, ground: true, on: null, safe: [0, 0, 0], moving: false }, trail = []; let team3 = {}, target = null, race = null;
const joy = { x: 0, y: 0 };
const tileH = (x, z) => { const A = L.A; x = Math.floor(x); z = Math.floor(z); return x < 0 || z < 0 || x >= A.W || z >= A.H ? 0 : L.H.h[z * A.W + x]; };
function surface(x, z, feet, step, r = .2) { // highest standable height under a square footprint, or null if blocked
  let best = 0, low = 9e9, raft = null;
  for (const a of [-r, r]) for (const b of [-r, r]) {
    const X = x + a, Z = z + b; if (L.block.has(Math.floor(X) + ',' + Math.floor(Z))) return null;
    if (L.gate && !L.gateOpen && Math.abs(X - L.A.gate.x) < .25 && Math.abs(Z - L.A.gate.z) < 1.6) return null;
    let h = tileH(X, Z); if (h > feet + step) return null;
    for (const q of L.rafts) if (Math.abs(X - q.p[0]) < q.w / 2 && Math.abs(Z - q.p[2]) < q.d / 2 && q.p[1] <= feet + step + .1 && q.p[1] > h) { h = q.p[1]; raft = q; }
    best = Math.max(best, h); low = Math.min(low, h);
  }
  return { y: best, raft: raft && raft.p[1] === best ? raft : null, flat: low === best };
}
function place(x, z, f = 0) { Object.assign(P, { x, z, y: tileH(x, z), vy: 0, f, ground: true, on: null, safe: [x, tileH(x, z), z] }); trail.length = 0; for (let i = 0; i < 40; i++) { const X = x - Math.sin(f) * i * .08, Z = z - Math.cos(f) * i * .08, y = tileH(X, Z); if (Math.abs(y - P.y) > .3) break; trail.push([X, y, Z, f]); } camAt.set(x, P.y, z); }

function load(id, x, z, f) {
  if (L) { FS.remove(L.group); L.group.traverse(o => { if (o.geometry && o.geometry !== G.box) o.geometry.dispose(); }); }
  L = buildArea(id, S); FS.add(L.group); S.area = id; S.pos = [x, z, f]; place(x, z, f); race = null;
  for (const k in team3) FS.remove(team3[k]); team3 = {}; joinModels(); mood(); hud();
}
function joinModels() { for (const id of S.team) if (!team3[id]) { const m = team3[id] = MODELS[id](); const q = trail[Math.min(trail.length - 1, S.team.indexOf(id) * 11)]; m.position.set(q[0], q[1], q[2]); if (id !== 'wick') m.scale.setScalar(.88); FS.add(m); } }
function mood() { // the world warms up as lamps are lit
  const n = ['m1', 'm2', 'm3', 'l1'].filter(k => S.flags['lamp_' + k]).length, w = S.flags.won ? 1 : L.A.sun + n * .035;
  sunL.intensity = .74 * w; hemi.intensity = .6 * (.7 + w * .3); L.water.material.uniforms.dim.value = .6 + w * .4; FS.background = new THREE.Color(L.A.sea[1]);
}

function fieldPress(a) {
  if (mode !== 'field' || busy) return;
  if (a === 'jump' && P.ground) { P.vy = 7.8; P.ground = false; P.on = null; Snd.fx('jump'); }
  if (a === 'ok') target ? run(target.go) : bonk();
  if (a === 'back' || a === 'menu') run(pause);
}
async function run(fn) { busy++; try { await fn(); } finally { busy--; hud(); } }
function bonk() { const w = team3.wick; if (w.swing > .3) return; w.swing = 1; Snd.fx('swing'); const x = P.x + Math.sin(P.f) * .75, z = P.z + Math.cos(P.f) * .75; for (const f of L.foes) if (Math.hypot(f.m.position.x - x, f.m.position.z - z) < 1 && Math.abs(f.m.position.y - P.y) < 1.2) { f.m.flash = 1; burst(f.m.position.clone().add(new V3(0, .7, 0)), '#ffe08a', 16, 4); return fight(f, true); } }
async function fight(f, first) { if (busy) return; const r = await battle(f.t, { first }); if (r === 'win') { L.group.remove(f.m); L.foes.splice(L.foes.indexOf(f), 1); } else if (r === 'ran') f.calm = 4; }

function field(dt) {
  L.t += dt; L.water.material.uniforms.t.value = L.t;
  for (const q of L.rafts) { q.q = q.p; q.p = q.at(L.t); q.m.position.set(...q.p); }
  if (P.on) { P.x += P.on.p[0] - P.on.q[0]; P.z += P.on.p[2] - P.on.q[2]; P.y = P.on.p[1]; }
  for (const l of L.lamps) if (l.on) { l.flame.scale.setScalar(1 + Math.sin(clock * 9 + l.x) * .08); l.light.intensity = .55 + Math.sin(clock * 7 + l.z) * .06; }
  if (L.beacon) { L.beacon.visible = !!S.flags.won; L.beacon.scale.setScalar(1 + Math.sin(clock * 6) * .06); }
  L.flies.position.set(Math.sin(clock * .5) * .5, Math.sin(clock * .8) * .25, Math.cos(clock * .4) * .5);
  for (const n of L.npcs) { n.m.tick(clock, dt, 'idle'); const d = Math.hypot(P.x - n.x, P.z - n.z); if (d < 2.4) n.m.rotation.y = turn(n.m.rotation.y, Math.atan2(P.x - n.x, P.z - n.z), dt * 7); }
  if (L.boss) L.boss.m.tick(clock, dt, 'idle'); if (L.gerald) L.gerald.m.rotation.y += dt * .2;
  const free = mode === 'field' && !busy && !H.length; let mx = 0, my = 0;
  if (free) { mx = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0) + joy.x + Pad.x; my = (held.has('down') ? 1 : 0) - (held.has('up') ? 1 : 0) + joy.y + Pad.y; }
  const ml = Math.hypot(mx, my); P.moving = ml > .15;
  if (P.moving) {
    const k = Math.min(1, ml) / ml * 4.3 * dt, dx = (mx + my) * .7071 * k, dz = (my - mx) * .7071 * k; P.f = turn(P.f, Math.atan2(dx, dz), dt * 14); const step = P.ground ? .55 : .14;
    for (const [a, b] of [[dx, 0], [0, dz]]) { let X = P.x + a, Z = P.z + b, ok = true; for (const s of L.solids) { const d = Math.hypot(X - s[0], Z - s[1]), m = s[2] + .2; if (d < m && d > .001 && P.y < tileH(s[0], s[1]) + 1.2 && P.y > tileH(s[0], s[1]) - 1) { X = s[0] + (X - s[0]) / d * m; Z = s[1] + (Z - s[1]) / d * m; } } if (surface(X, Z, P.y, step)) { P.x = X; P.z = Z; } }
  }
  const g = surface(P.x, P.z, P.y, P.ground ? .55 : .14);
  if (g) {
    if (P.ground) { if (g.y > P.y - .3 && g.y > .05) { P.y = lerp(P.y, g.y, Math.min(1, dt * 22)); if (Math.abs(P.y - g.y) < .02) P.y = g.y; P.on = g.raft; if (!g.raft && g.flat) P.safe = [P.x, g.y, P.z]; } else { P.ground = false; P.vy = 0; P.on = null; } }
    if (!P.ground) { P.vy -= 22 * dt; P.y += P.vy * dt; if (P.vy <= 0 && g.y > .05 && P.y <= g.y) { P.y = g.y; P.ground = true; P.vy = 0; P.on = g.raft; burst(new V3(P.x, P.y + .05, P.z), '#fff6e6', 4, 1.2); } }
  } else P.y += .02;
  if (P.y < -.05 && !busy) { Snd.fx('splash'); burst(new V3(P.x, .2, P.z), '#dff7f2', 24, 4); Pad.rumble(.5, 200); run(async () => { P.vy = 0; P.ground = true; await iris(false, .25); place(P.safe[0], P.safe[2], P.f); toast(pick(['Lanterns: famously not submarines.', 'Glug.', 'The fish were not impressed.', 'You put the "wet" in "wet lantern".'])); await iris(true, .25); }); }
  // party follows in your footsteps
  const last = trail[0]; if (!last || Math.hypot(last[0] - P.x, last[2] - P.z) > .08 || Math.abs(last[1] - P.y) > .12) trail.unshift([P.x, P.y, P.z, P.f]); if (trail.length > 60) trail.length = 60;
  S.team.forEach((id, i) => { const m = team3[id]; if (!m) return; const q = i ? trail[Math.min(trail.length - 1, i * 11)] || [P.x, P.y, P.z, P.f] : [P.x, P.y, P.z, P.f]; const mv = i ? Math.hypot(m.position.x - q[0], m.position.z - q[2]) > .02 : P.moving; if (i) m.position.lerp(_v.set(q[0], q[1], q[2]), Math.min(1, dt * 14)); else m.position.set(q[0], q[1], q[2]); m.rotation.y = q[3]; m.tick(clock, dt, !i && !P.ground ? 'air' : mv ? 'walk' : 'idle'); });
  target = null; if (free) world(dt); prompt();
}
const turn = (a, b, k) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + d * Math.min(1, k); };
const near = (o, r) => Math.hypot(o.x - P.x, o.z - P.z) < r && Math.abs(tileH(o.x, o.z) - P.y) < 1.1;

function world(dt) { // foes, pickles, pick-ups, triggers and whatever the action button would do
  S.pos = [P.x, P.z, P.f];
  for (const f of L.foes) {
    const m = f.m, p = m.position, d = Math.hypot(P.x - p.x, P.z - p.z), same = Math.abs(P.y - (f.y || p.y)) < 1; f.calm = Math.max(0, f.calm - dt); f.w -= dt;
    let sp = .8, a = f.a; if (d < 3.6 && same && !f.calm && !race) { a = Math.atan2(P.x - p.x, P.z - p.z); sp = 2.5; if (!f.saw) { f.saw = 1; popText(p.clone().add(new V3(0, 1.4, 0)), '!', 'bad'); } } else { f.saw = 0; if (f.w < 0) { f.w = 1 + Math.random() * 2; f.a = Math.random() < .4 ? null : Math.hypot(p.x - f.hx, p.z - f.hz) > 1.6 ? Math.atan2(f.hx - p.x, f.hz - p.z) : Math.random() * TAU; } }
    f.y = f.y || p.y; if (a !== null) { const x = p.x + Math.sin(a) * sp * dt, z = p.z + Math.cos(a) * sp * dt, s = .3; if ([[s, s], [-s, s], [s, -s], [-s, -s]].every(o => tileH(x + o[0], z + o[1]) === tileH(f.hx, f.hz)) && !L.solids.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2] + .3)) { p.x = x; p.z = z; } else f.w = 0; m.rotation.y = turn(m.rotation.y, a, dt * 8); }
    m.tick(clock, dt, a === null ? 'idle' : 'walk'); if (d < .72 && same && Math.abs(P.y - f.y) < .8 && !f.calm && !race) return fight(f);
  }
  for (const k of L.pickles) {
    const p = k.m.position, d = Math.hypot(P.x - p.x, P.z - p.z), same = Math.abs(P.y - p.y) < .9; let go = false;
    if (S.flags.pickleJob && d < 2.6 && same) { const base = Math.atan2(p.x - P.x, p.z - P.z); for (const o of [0, .6, -.6, 1.2, -1.2, 1.7, -1.7]) { const x = p.x + Math.sin(base + o) * 3.2 * dt, z = p.z + Math.cos(base + o) * 3.2 * dt; if (tileH(x, z) === tileH(k.hx, k.hz) && Math.hypot(x - k.hx, z - k.hz) < 4 && !L.solids.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2] + .15) && !L.block.has(Math.floor(x) + ',' + Math.floor(z))) { p.x = x; p.z = z; k.m.rotation.y = base + o; go = true; break; } } }
    k.m.tick(clock, dt, go ? 'walk' : 'idle'); if (d < .6 && same) return run(() => grab(k));
  }
  if (race) return raceTick(dt);
  if (L.boss && Math.hypot(P.x - L.boss.x, P.z - L.boss.z) < L.boss.r && Math.abs(P.y - tileH(L.boss.x, L.boss.z)) < .8 && P.ground) return run(() => bossFight(L.boss));
  for (const e of L.A.exits) if (P.x > e.r[0] && P.z > e.r[1] && P.x < e.r[2] && P.z < e.r[3] && P.ground) return run(() => leave(e));
  const opt = []; for (const n of L.npcs) if (near(n, 1.35)) opt.push([n, 'Talk', () => talk(n)]);
  for (const c of L.chests) if (!c.open && near(c, 1.2)) opt.push([c, 'Open', () => openChest(c)]);
  for (const l of L.lamps) if (near(l, 1.65)) opt.push([l, l.on ? 'Rest' : 'Light', () => lamp(l)]);
  if (L.gerald && near(L.gerald, 1.1)) opt.push([L.gerald, 'Rock?', findGerald]);
  const far = o => { const x = o.x - P.x, z = o.z - P.z, d = Math.hypot(x, z) || 1; return d - .7 * (x * Math.sin(P.f) + z * Math.cos(P.f)) / d; }; // favour what Wick is facing
  opt.sort((a, b) => far(a[0]) - far(b[0])); if (opt[0]) target = { o: opt[0][0], label: opt[0][1], go: opt[0][2] };
}
function prompt() { const e = $('prompt'); e.hidden = !target; if (target) { $('promptText').textContent = target.label; pin(e, _s.set(target.o.x, tileH(target.o.x, target.o.z) + (target.o.flame ? 2.8 : 1.55), target.o.z)); } $('btnA').textContent = target ? target.label : 'Bonk'; }

function fieldCam(dt) {
  const as = innerWidth / innerHeight, k = Math.min(1, dt * 5); let x = P.x, y = P.y, z = P.z; if (mode === 'title') { x = 12.6; y = 2; z = 14.4; } if (focus) { x = focus.x; y = focus.y; z = focus.z; }
  camAt.x = lerp(camAt.x, x, k); camAt.y = lerp(camAt.y, y, k * .8); camAt.z = lerp(camAt.z, z, k); camSize = lerp(camSize, camWant, k * .6); const h = as < 1 ? camSize * 1.12 : camSize;
  FC.left = -h * as; FC.right = h * as; FC.top = h; FC.bottom = -h; FC.position.set(camAt.x + 40, camAt.y + 34, camAt.z + 40); FC.lookAt(camAt.x, camAt.y + .6, camAt.z); FC.updateProjectionMatrix();
  sunL.position.set(camAt.x + 6, camAt.y + 24, camAt.z + 15); sunL.target.position.copy(camAt);
}
let focus = null; const lookAt = (x, z, y) => { focus = x === undefined ? null : { x, z, y: y === undefined ? tileH(x, z) : y }; };

/* ---- story ---- */
const has = id => S.team.includes(id);
const give = (k, n) => { if (k === 'coins') S.coins += n; else S.bag[k] = (S.bag[k] || 0) + n; };
const label = (k, n) => k === 'coins' ? n + ' coins' : k === 'charm' ? 'a Lucky Button' : (n > 1 ? n + ' ' : '') + ITEMS[k].name + (n > 1 && k !== 'kindling' && k !== 'oil' ? 's' : '');
async function join(id, at) { S.team.push(id); S.flags[id] = 1; S.hp[id] = stat(id, 'hp'); const n = L.npcs.find(n => n.id === id); if (n) { L.group.remove(n.m); L.npcs.splice(L.npcs.indexOf(n), 1); L.solids.splice(L.solids.indexOf(n.sol), 1); } joinModels(); if (n) team3[id].position.copy(n.m.position); Snd.fx('level'); toast(HERO[id].name + ' joined the party!'); }
async function openChest(c) { c.open = true; S.opened.push(c.id); Snd.fx('chest'); await tween(.4, p => c.m.l.rotation.x = -1.7 * p); burst(new V3(c.x, c.y + .6, c.z), '#ffe08a', 20, 3); let [k, n] = c.get; if (k === 'charm') { S.bag.button = (S.bag.button || 0) + 1; toast('Found a Lucky Button! Timing is easier now.'); } else { give(k, n); toast('Found ' + label(k, n) + '!'); } save(); }
async function lamp(l) {
  if (!l.on) {
    if (l.id === 'm3' && !S.flags.shears) return; team3.wick.swing = 1; await wait(.3); l.on = l.flame.visible = true; S.flags['lamp_' + l.id] = 1; Snd.fx('lamp'); burst(new V3(l.x, l.y + 2, l.z), '#ffe08a', 50, 5); await tween(.8, p => l.light.intensity = 3 - p * 2.45); mood(); healAll();
    const n = ['m1', 'm2', 'm3'].filter(k => S.flags['lamp_' + k]).length; toast(l.id[0] === 'm' ? `Marsh lamp lit! ${n} of 3` : 'Lamp lit! Everyone feels toasty.');
    if (n === 1 && l.id[0] === 'm') await say('oona', 'It worked! The marsh looks better already.', 'I can see the mud in much greater detail.');
    if (n === 3 && !S.flags.gate) { await wait(.5); lookAt(43.5, 11.5); await wait(1); Snd.fx('door'); await tween(1.2, p => L.gate.position.y = 1 - 2.6 * p); L.gateOpen = true; S.flags.gate = 1; await say('tam', '(A distant voice.) THE GATE\'S OPEN! ...I can see it from here! ...I have very good eyes!'); lookAt(); }
  } else { healAll(); Snd.fx('heal'); burst(new V3(l.x, l.y + 2, l.z), '#ffe9a0', 20, 3); toast('Rested. HP and Glow restored, game saved.'); }
  S.lamp = { area: L.id, x: P.x, z: P.z, f: P.f }; save();
}
function healAll() { for (const id of S.team) S.hp[id] = stat(id, 'hp'); S.glow = S.maxGlow; }

async function intro() {
  lookAt(12.6, 14.2); await wait(.8);
  await say('pim', 'Wick! WICK! The lighthouse has gone out!'); await say('wick', 'Have you tried turning it off and on again?');
  await say('pim', 'It IS off! That is the entire PROBLEM!', 'Come here so I can panic at you from a closer distance.'); lookAt(); toast('Walk with the arrow keys, WASD or the stick.');
}
async function talk(n) { const f = TALK[n.id]; await f(); save(); }
const TALK = {
  async pim() {
    if (S.flags.won) return say('pim', 'The light is back! I have stopped panicking. I feel completely empty. What do people DO all day?');
    if (!S.flags.pim) {
      S.flags.pim = 1; await say('pim', 'A tall fellow in a pointy metal hat strolled up the lighthouse and snuffed it out. Said it was "past everyone\'s bedtime".', 'That was three days ago. It has been bedtime for THREE DAYS, Wick.'); await say('wick', 'I did wonder why I kept having breakfast at night.');
      await say('pim', 'The causeway gate only opens when the three marsh lamps are lit. You are the lamplighter. You are also, technically, a lamp.', 'Do not go alone. Take Oona. She is right there, pretending not to listen.');
    } else await say('pim', S.flags.gate ? 'The gate is open! Go up there and be extremely bright at him!' : has('oona') ? 'Three lamps in Saltreed Marsh. Take the east road. I will be here, pacing.' : 'Talk to Oona. The moth. Big wings. You cannot miss her.');
  },
  async oona() {
    if (!S.flags.pim) return say('oona', 'Hello! I am not staring at your head. I am a scholar.', 'The harbourmaster is yelling for you, by the way. He has been at it since Tuesday.');
    await say('oona', 'I was not listening. But yes, I will come, and I have packed snacks.'); await say('wick', 'You are not going to keep bumping into my face, are you?'); await say('oona', 'I am a professional. It will happen twice a day at most.'); await join('oona'); S.open.push('marsh', 'isle'); await say('oona', 'The east road leads out of town. We should check the marsh. There is also a holiday island, if you feel like ignoring the emergency.');
  },
  async dot() {
    await say('dot', pick(['Welcome to Dot\'s! Everything is fifty percent off the price I nearly charged.', 'Buy something! My rent is due and my landlord is a crab.', 'No refunds. No returns. No eye contact with the honey.'])); let at = 0;
    for (; ;) {
      const tier = S.wares, w = [['honey', 8], ['oil', 12], ['kindling', 25]].map(([k, c]) => ({ k, c, label: ITEMS[k].name, tip: ITEMS[k].tip + ' You have ' + (S.bag[k] || 0) + '.' }));
      if (!(S.flags.w1 >= 2)) w.push({ k: 'w1', c: S.flags.w1 ? 130 : 60, label: S.flags.w1 ? 'Even Pointier Sticks' : 'Pointier Sticks', tip: 'Everyone gets +3 attack, permanently.' }); if (!(S.flags.w2 >= 2)) w.push({ k: 'w2', c: S.flags.w2 ? 130 : 60, label: S.flags.w2 ? 'Third Jumper' : 'Second Jumper', tip: 'Everyone gets +2 defence. Worn over the first jumper.' });
      const i = await choose({ title: 'Dot\'s Everything', text: `You have ${S.coins} coins.`, cancel: 'Leave', at, items: w.map(x => ({ label: x.label, note: x.c + ' coins', tip: x.tip, off: x.c > S.coins && 'Not enough coins. Dot sighs loudly.' })) }); if (i < 0) break; at = i; const x = w[i]; S.coins -= x.c; Snd.fx('coin'); if (x.k === 'w1') { S.flags.w1 = (S.flags.w1 || 0) + 1; S.boost.atk += 3; } else if (x.k === 'w2') { S.flags.w2 = (S.flags.w2 || 0) + 1; S.boost.def += 2; } else give(x.k, 1); hud();
    } await say('dot', 'Come back soon! Or do not, but leave the coins.');
  },
  async tam() {
    if (S.flags.geraldDone) return say('tam', 'Gerald says hi. He says it very quietly, because he is a rock.');
    if (S.bag.geraldTmp) { S.bag.geraldTmp = 0; await say('wick', 'Is this him?'); await say('tam', 'GERALD!! You have lost weight!', 'You know what? He likes you. He wants to go adventuring. You can throw him at people. He is into it.'); S.flags.geraldDone = 1; S.bag.gerald = 1; Snd.fx('level'); toast('Side mission done! Gerald is now an item. Once per battle.'); return; }
    await say('tam', 'Have you seen Gerald? He is my best friend. He is grey, and quiet, and a rock.', 'I left him on a little island south of the marsh so he could have some "me time".'); if (!S.flags.geraldJob) { S.flags.geraldJob = 1; toast('Side mission: Gone Geraldless'); }
  },
  async fennel() {
    if (S.flags.pickleDone) return say('fennel', 'The pickles have formed a committee. It is going well. I am the treasurer.'); const n = S.pickles.length;
    if (n >= 5) { await say('fennel', 'All five! Back in the jar, you scoundrels.', 'Here is my secret recipe. It makes your insides glow. That is legal here.'); S.flags.pickleDone = 1; S.maxGlow += 10; S.glow = S.maxGlow; Snd.fx('level'); toast('Side mission done! Max Glow +10'); return; }
    if (!S.flags.pickleJob) { S.flags.pickleJob = 1; await say('fennel', 'Oh, dear. I left the pickles in too long, and now they have legs.', 'Five of them ran off. Two are still in town, one is in the marsh, and two went on holiday to Gullsneeze Isle.', 'Just run into them. They are fast, but they are not clever. They are pickles.'); toast('Side mission: Cucumbers at Large'); } else await say('fennel', `That is ${n} of five. The ones on holiday have been sending postcards.`);
  },
  async zip() {
    if (S.flags.won || S.best || S.flags.zip) await say('zip', S.best ? `Your best is ${S.best.toFixed(1)} seconds. My gran did it in 11, but she is a snail and she cheats.` : 'Back for more running? Fantastic!'); else await say('zip', 'You there! Do you like running about for no reason?', 'I have flung twelve glims around this island. Grab them all in 25 seconds and I will pay you 80 coins!');
    S.flags.zip = 1; const i = await choose({ title: 'Glim Dash', text: ['Collect 12 glims in 25 seconds.', 'Foes are too confused to bother you.'], cancel: 'Maybe later', items: [{ label: 'Ready, steady' }] }); if (i === 0) startRace();
  },
  async clam() {
    if (S.flags.gooseDone) return say('clam', 'I have my trousers back. I am a tin. I have no legs to speak of. This changes nothing, and yet.');
    if (S.flags.goose) { S.flags.gooseDone = 1; await say('clam', 'You beat the Baron! And you have my trousers!', 'Please, take 150 coins. It was going to be 151, but I am keeping one as a treat.'); S.coins += 150; Snd.fx('level'); toast('Side mission done! +150 coins'); return; }
    S.flags.gooseJob = 1; await say('clam', 'A goose took my trousers.', 'He lives at the top of the hill. He has a top hat, a monocle and no mercy. I would come back at level 6 or so.'); toast('Side mission: The Trouser Incident');
  },
  async tolliver() {
    await say('tolliver', 'Mmf. Don\'t mind me. I am a buoy. I am stuck in some reeds. It has been eleven years.'); await say('oona', 'Eleven YEARS? Did you ever call for help?'); await say('tolliver', 'Didn\'t want to make a fuss.', 'Careful, though. Those three have been waiting for someone to try and pull me out.');
    const r = await battle(['gloomlet', 'umbrel', 'gloomlet'], { boss: false }); if (r !== 'win') return; await say('tolliver', 'Well now. That was the most exciting thing I have seen since the gull.', 'I will come along. I hit things with an anchor. It is slow, but so is regret.'); await join('tolliver'); await say('wick', 'What happened with the gull?'); await say('tolliver', 'I don\'t like to talk about the gull.');
  }
};
async function findGerald() { await say('gerald', '...'); await say('wick', S.flags.geraldJob ? 'Gerald? Tam is worried about you.' : 'This rock has eyes. And a hat. I feel I should take it to someone.'); await say('gerald', '...!'); S.flags.gerald = 1; S.flags.geraldJob = 1; S.bag.geraldTmp = 1; L.group.remove(L.gerald.m); L.gerald = null; Snd.fx('chest'); toast('You are now carrying Gerald. Take him to Tam.'); save(); }
async function grab(k) {
  if (!S.flags.pickleJob) { P.x -= Math.sin(P.f) * .5; P.z -= Math.cos(P.f) * .5; return say('pickle', 'I am an ordinary pickle. Move along.'); }
  L.pickles.splice(L.pickles.indexOf(k), 1); L.group.remove(k.m); S.pickles.push(k.id); Snd.fx('chest'); burst(k.m.position, '#b7e07a', 24, 3); await say('pickle', ['You will never take me al... oh.', 'I had DREAMS! Small, crunchy dreams!', 'Tell my jar I love her!', 'Fine. But I want a window seat.', 'It was the dill of a lifetime.'][S.pickles.length - 1]); toast(`Pickle caught! ${S.pickles.length} of 5` + (S.pickles.length === 5 ? '. Back to Mrs. Fennel!' : '')); save();
}
const GLIMS = [[14.5, 18.6], [19, 19.5], [22.8, 18.5], [23.5, 13.5], [18.6, 11.4], [16.6, 8.4], [13.4, 10.5], [10, 14.6], [7.5, 16.5], [8.5, 11], [12.5, 6.6], [5, 18.6]];
function startRace() { race = { t: 0, got: 0, g: GLIMS.map(([x, z]) => { const m = new THREE.Mesh(new Kit().add(new THREE.OctahedronGeometry(.24), '#fff1b8').bake(), glowMat); m.position.set(x, tileH(x, z) + .6, z); L.group.add(m); return { x, z, m }; }) }; toast('GO!'); Snd.fx('encounter'); }
function raceTick(dt) {
  race.t += dt; for (const g of race.g) if (!g.got) { g.m.rotation.y += dt * 4; g.m.position.y = tileH(g.x, g.z) + .6 + Math.sin(clock * 4 + g.x) * .12; if (Math.hypot(P.x - g.x, P.z - g.z) < .75 && Math.abs(P.y - tileH(g.x, g.z)) < 1.5) { g.got = 1; race.got++; g.m.visible = false; burst(g.m.position, '#ffe08a', 12, 3); Snd.fx('coin'); } }
  $('goal').textContent = `Glims ${race.got}/12 · ${Math.max(0, 25 - race.t).toFixed(1)} s`; const won = race.got === 12; if (!won && race.t < 25) return;
  const r = race; race = null; for (const g of r.g) L.group.remove(g.m); run(async () => { if (won) { const first = !S.best; S.best = S.best ? Math.min(S.best, r.t) : r.t; S.coins += first ? 80 : 20; Snd.fx('level'); await say('zip', `${r.t.toFixed(1)} seconds! ` + (first ? 'Eighty coins, as promised. I have regretted promising it.' : 'Twenty coins. I am not made of coins. I am made of tin.')); } else { Snd.fx('back'); await say('zip', `Time! You got ${r.got}. That is a number, and I respect it.`); } save(); });
}
async function bossFight(b) {
  if (b.id === 'shears') { lookAt(b.x, b.z); await wait(.6); await say('shears', 'Next! Do you have an appointment?'); await say('wick', 'We just need to light the lamp behind you.'); await say('shears', 'Everybody "just needs" something. Sit down. We will start with the moth\'s fringe.'); await say('oona', 'I will END you.'); lookAt(); }
  if (b.id === 'goose') { await say('goose', 'Honk.'); await say('oona', 'He says he is very powerful, and we should leave.'); const i = await choose({ title: 'Fight the goose?', text: ['He looks about level 6.', 'He is wearing trousers that are not his.'], items: [{ label: 'Demand the trousers' }, { label: 'Respectfully back away' }] }); if (i) { const a = Math.atan2(P.x - b.x, P.z - b.z); await shove(b, a); return; } }
  if (b.id === 'snuffer') { lookAt(b.x, b.z, 11); await wait(.7); await say('snuffer', 'Do you have ANY idea what time it is?'); await say('wick', 'No! Nobody does! You turned off the DAY!'); await say('snuffer', 'I live across the bay. That light swings through my bedroom window every eleven seconds. Every. Eleven. Seconds. For forty YEARS.'); await say('oona', 'Have you considered curtains?'); await say('snuffer', '...', 'It is far too late for curtains.'); lookAt(); }
  const r = await battle([b.id], { boss: true, final: b.id === 'snuffer' }); if (r === 'lost') return; S.flags[b.id] = 1; L.group.remove(b.m); L.boss = null; save();
  if (b.id === 'shears') { await say('shears', 'Fine. FINE. The lamp is yours. That will be nine coins.'); toast('The way to the third lamp is clear.'); }
  if (b.id === 'goose') { S.flags.gooseJob = 1; await say('goose', '...honk.'); await say('tolliver', 'He says you may keep the monocle. And that he respects you. And that he hates you.'); toast('Got the Baron\'s Monocle! +4 attack. Bring the trousers to Clement.'); }
  if (b.id === 'snuffer') await ending();
}
async function shove(b, a) { const x = b.x + Math.sin(a) * (b.r + .8), z = b.z + Math.cos(a) * (b.r + .8), X = P.x, Z = P.z; if (Math.abs(tileH(x, z) - P.y) < .6) await tween(.4, p => { P.x = lerp(X, x, p); P.z = lerp(Z, z, p); }); else place(12.4, 10.4, .7); }
async function ending() {
  await say('snuffer', 'I just wanted ONE good night\'s sleep.'); await say('wick', 'What if we put a little shutter on the side facing your house?'); await say('snuffer', '...You can do that?'); await say('tolliver', 'Took us an entire siege to think of a shutter.');
  lookAt(5, 5, 11.5); camWant = 7; await wait(1); S.flags.won = 1; Snd.fx('lamp'); L.beacon.visible = true; mood(); burst(new V3(L.A.room.x, 12.4, L.A.room.z), '#ffe08a', 90, 7); Snd.play('dawn'); await wait(2.4);
  await say('oona', 'Oh, it is beautiful. I am going to fly straight into it.'); await say('wick', 'Please don\'t.'); await say('oona', 'No promises.'); const t = S.time, a = S.stats.perfect + S.stats.good + S.stats.miss; save();
  await choose({ title: 'The dusk is over!', text: ['The lighthouse shines again, except in one very specific direction.', `Time: ${Math.floor(t / 60)} min ${Math.floor(t % 60)} s. Level ${S.lvl}. ${S.stats.battles} battles.`, `Perfect presses: ${S.stats.perfect} of ${a}. Side missions: ${jobs().filter(j => j.done).length} of 4.`], items: [{ label: 'Keep exploring' }] }); lookAt(); camWant = 5.6; Snd.play('light'); save();
}

/* ---- quest log, pause menu and HUD ---- */
const jobs = () => [
  { n: 'Gone Geraldless', on: S.flags.geraldJob, done: S.flags.geraldDone, t: S.bag.geraldTmp ? 'You have Gerald! Take him to Tam in Wickhaven.' : 'Tam lost a rock on the islet south of the second marsh lamp.' },
  { n: 'Cucumbers at Large', on: S.flags.pickleJob, done: S.flags.pickleDone, t: `Catch Mrs. Fennel's runaway pickles: ${S.pickles.length} of 5.` },
  { n: 'Glim Dash', on: S.flags.zip, done: S.best > 0, t: 'Beat Zip\'s 25-second dash on Gullsneeze Isle.' },
  { n: 'The Trouser Incident', on: S.flags.gooseJob, done: S.flags.gooseDone, t: S.flags.goose ? 'Return Clement\'s trousers.' : 'A goose on Gullsneeze Isle has Clement\'s trousers.' }];
function goal() { const f = S.flags, n = ['m1', 'm2', 'm3'].filter(k => f['lamp_' + k]).length; return f.won ? 'Finish side missions, or just enjoy the light' : !f.pim ? 'Talk to Harbourmaster Pim' : !f.oona ? 'Ask Oona to come along' : !f.gate ? `Light the marsh lamps: ${n} of 3` : 'Climb the lighthouse'; }
function hud() { if (!race) $('goal').textContent = goal(); $('coins').textContent = S.coins; const e = $('party'); e.textContent = ''; for (const id of S.team) { const d = document.createElement('div'), im = document.createElement('img'), b = document.createElement('u'), i = document.createElement('i'); im.src = faces[id]; im.alt = HERO[id].name; i.style.width = clamp(S.hp[id] / stat(id, 'hp'), 0, 1) * 100 + '%'; b.append(i); d.append(im, b); e.append(d); } }
async function pause() {
  lib('back', { show: true });
  let at = 0; for (; ;) {
    const i = await choose({ title: 'Having a sit down', at, text: `${L.A.name}. Level ${S.lvl}, ${need() - S.xp} XP to the next. Glow ${S.glow}/${S.maxGlow}.`, cancel: 'Resume', items: [{ label: 'Quest log' }, { label: 'Party' }, { label: 'Use an item' }, { label: 'Timing', note: S.opts.easy ? 'Relaxed' : 'Normal', tip: 'Relaxed makes the timed presses much more forgiving.' }, { label: 'Music', note: Snd.music ? 'On' : 'Off' }, { label: 'Sound effects', note: Snd.sfx ? 'On' : 'Off' }, { label: 'How to play' }, ...(LIB ? [{ label: 'Back to library', tip: 'Your game is saved.' }] : [])] }); if (i < 0) { lib('back', { show: false }); return; } at = i;
    if (i === 0) await choose({ title: 'Quest log', text: ['Main mission: ' + goal() + '.', ...jobs().filter(j => j.on).map(j => (j.done ? 'Done: ' : '') + j.n + (j.done ? '' : '. ' + j.t)), ...(jobs().some(j => !j.on) ? [`${jobs().filter(j => !j.on).length} side missions still to find. Talk to everyone.`] : [])], items: [{ label: 'Right then' }] });
    if (i === 1) await choose({ title: 'Party', text: S.team.map(id => `${HERO[id].name}: ${S.hp[id]}/${stat(id, 'hp')} HP, attack ${Math.round(stat(id, 'atk'))}, defence ${Math.round(stat(id, 'def'))}, Arts ${Math.round(stat(id, 'mag'))}`), items: [{ label: 'Lovely' }] });
    if (i === 2) { const ks = ['honey', 'oil', 'kindling'].filter(k => S.bag[k] > 0); if (!ks.length) { toast('Nothing but lint.'); continue; } const j = await choose({ title: 'Satchel', cancel: true, items: ks.map(k => ({ label: ITEMS[k].name, note: '×' + S.bag[k], tip: ITEMS[k].tip })) }); if (j < 0) continue; const k = ks[j]; if (k === 'oil') { S.glow = Math.min(S.maxGlow, S.glow + 15); } else { const who = S.team.filter(id => k === 'honey' ? S.hp[id] > 0 : S.hp[id] <= 0); if (!who.length) { toast('Nobody needs that.'); continue; } const w = who.length === 1 ? 0 : await choose({ title: ITEMS[k].name, cancel: true, items: who.map(id => ({ label: HERO[id].name, note: S.hp[id] + '/' + stat(id, 'hp') })) }); if (w < 0) continue; const id = who[w]; S.hp[id] = Math.min(stat(id, 'hp'), Math.max(0, S.hp[id]) + (k === 'honey' ? 40 : Math.round(stat(id, 'hp') / 2))); } S.bag[k]--; Snd.fx('heal'); hud(); }
    if (i === 3) S.opts.easy = !S.opts.easy; if (i === 4) Snd.set('music', !Snd.music); if (i === 5) Snd.set('sfx', !Snd.sfx); if (i === 6) await help(); save(); if (i === 7) lib('exit');
  }
}
const help = () => choose({ title: 'How to play', text: ['Move: arrow keys, WASD or the left stick.', 'Jump: Space. Talk, open, light or bonk: Enter or E. Menu: M or Escape.', 'Bonk a foe before it reaches you to start the battle with free damage.', 'Controller: stick or d-pad to move, A to jump and confirm, X to act, B to go back, Start for the menu.', 'In battle, press Space, Enter, A or tap as the ring closes. It works for attacking and for blocking.', 'Lamps heal you and save the game.'], items: [{ label: 'Got it' }] });

/* ---- world map ---- */
const NODES = { town: [205, 330, 'Home. Smells of fish and tin.'], isle: [300, 455, 'Optional. Contains a goose.'], marsh: [440, 265, 'Damp. Then more damp.'], light: [655, 140, 'Tall. Dark. Rude.'] };
async function leave(e) {
  if (!has('oona')) { await say('wick', S.flags.pim ? 'I should fetch Oona first. She has the snacks.' : 'I should find out why Pim is shouting.'); P.x = 27.4; P.f = -1.57; return; }
  if (e.opens && !S.open.includes(e.opens)) S.open.push(e.opens); const from = L.id; await iris(false); const box = $('map'); box.hidden = false; $('hud').hidden = true; mode = 'map'; const ids = Object.keys(NODES).filter(k => S.open.includes(k)), pawn = $('pawn');
  for (const k in NODES) $('n-' + k).setAttribute('opacity', S.open.includes(k) ? 1 : .35); let px = NODES[from][0], py = NODES[from][1], to = from; const f = dt => { px = lerp(px, NODES[to][0], Math.min(1, dt * 6)); py = lerp(py, NODES[to][1], Math.min(1, dt * 6)); pawn.setAttribute('transform', `translate(${px} ${py - 34 - Math.abs(Math.sin(clock * 5)) * 6})`); }; runs.add(f); f(0); await iris(true);
  const best = e.opens || (from === 'town' ? 'marsh' : from), i = await choose({ place: 'atlas', title: 'Where to?', at: Math.max(0, ids.indexOf(best)), items: ids.map(k => ({ label: AREAS[k].name, tip: NODES[k][2] })), focus: n => to = ids[n] }); await wait(.45); await iris(false); runs.delete(f); box.hidden = true; $('hud').hidden = false; mode = 'field'; await enter(ids[i]);
}
async function enter(id) { load(id, ...AREAS[id].enter); Snd.play(AREAS[id].music); save(); const c = $('sign'); c.textContent = AREAS[id].name; c.hidden = false; await iris(true); wait(1.8).then(() => c.hidden = true); if (id === 'marsh' && !S.flags.inMarsh) { S.flags.inMarsh = 1; await say('oona', 'Saltreed Marsh! Three lamps, some wildlife, and a smell I would call "ambitious".', 'Give foes a bonk before they reach us. It is rude, but effective.'); } if (id === 'light' && !S.flags.inLight) { S.flags.inLight = 1; await say('tolliver' in S.hp ? 'tolliver' : 'oona', 'That is a lot of stairs.'); await say('wick', 'There are no stairs. He took the stairs.'); } }

/* ---- start-up ---- */
function portraits() {
  const sc = new THREE.Scene(), c = new THREE.PerspectiveCamera(24, 1, .1, 50), d = new THREE.DirectionalLight('#ffe6c4', .75); d.position.set(-2, 4, 5); sc.add(d, new THREE.HemisphereLight('#e4e2ff', '#a07088', .65)); R3.setPixelRatio(1); R3.setSize(168, 168, false);
  const list = { wick: [MODELS.wick, .95, 2.5, '#f7c9a8'], oona: [MODELS.oona, .98, 2.5, '#d9c8f0'], tolliver: [MODELS.tolliver, .8, 3.1, '#bfe0dc'], shears: [() => MODELS.snipjaw(1), .9, 5, '#f3c9b4'], snuffer: [MODELS.snuffer, 2.1, 4, '#b9b4d8'], goose: [MODELS.goose, 2.3, 4.4, '#bfe6e2'], gerald: [MODELS.gerald, .2, 1.9, '#e6dcc4'], pickle: [MODELS.pickle, .35, 2, '#e8efc4'] };
  for (const A of Object.values(AREAS)) for (const n of A.npcs) if (n.model) list[n.id] = [() => MODELS.tin(n.model), (n.model.h || .6) + .1, 2.6, '#fbe3b8'];
  for (const k in list) { const [f, y, z, bg] = list[k], m = f(); m.rotation.y = -.35; m.tick(1, 0, 'idle'); sc.background = new THREE.Color(bg); sc.add(m); c.position.set(0, y + .12, z); c.lookAt(0, y, 0); R3.render(sc, c); faces[k] = R3.domElement.toDataURL('image/png'); sc.remove(m); } resize();
}
function step(dt) {
  clock += dt; Pad.poll(dt); if (mode === 'field') S.time += dt; for (const f of [...runs]) f(dt);
  if (view.scene === FS) { if (mode === 'map') return; field(dt); fieldCam(dt); } else { battleCam(dt); if (B) for (const u of [...B.team, ...B.foes]) if (u.m.visible) u.m.tick(clock, dt, u.hp <= 0 ? 'down' : u.mode); }
  bitsTick(dt);
}
function draw() { if (mode !== 'map') R3.render(view.scene, view.cam); }
let prev = 0; function loop(t) { const dt = Math.min(.05, (t - prev) / 1000 || 0); prev = t; step(dt); draw(); requestAnimationFrame(loop); }

async function title(d) {
  mode = 'title'; S = fresh(); load('town', ...S.pos); camAt.set(12.6, 2, 14.4); camSize = camWant = innerWidth < innerHeight ? 8 : 6.6; $('hud').hidden = true; const old = d && d.v === 1 ? d : readSave(); $('title').hidden = false;
  for (; ;) {
    const items = [...(old ? [{ label: 'Continue', note: 'Level ' + old.lvl + ', ' + AREAS[old.area].name }] : []), { label: 'New game' }, { label: 'How to play' }, ...(LIB ? [{ label: 'Back to library' }] : [])], i = await choose({ place: 'start', items }), w = items[i].label; Snd.init();
    if (w === 'Back to library') { lib('exit'); continue; } if (w === 'How to play') { await help(); continue; } if (w === 'New game' && old && await choose({ title: 'Start over?', text: 'Your saved game will be replaced.', items: [{ label: 'Keep my save' }, { label: 'Start over' }] }) !== 1) continue;
    lib('back', { show: false }); await iris(false); $('title').hidden = true; S = w === 'Continue' ? Object.assign(fresh(), old) : fresh(); camWant = camSize = 5.6; load(S.area, ...S.pos); mode = 'field'; $('hud').hidden = false; Snd.play(AREAS[S.area].music); hud(); await iris(true); if (w === 'New game') run(intro); return;
  }
}
/* touch controls */
{
  const pad = $('pad'), nub = $('nub'); let id = null; const mv = e => { const r = pad.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2); const l = Math.max(1, Math.hypot(x, y)); joy.x = x / l; joy.y = y / l; nub.style.transform = `translate(${joy.x * 34}px,${joy.y * 34}px)`; };
  pad.addEventListener('pointerdown', e => { id = e.pointerId; pad.setPointerCapture(id); mv(e); }); pad.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e); }); for (const n of ['pointerup', 'pointercancel']) pad.addEventListener(n, () => { id = null; joy.x = joy.y = 0; nub.style.transform = ''; });
  for (const [b, a] of [['btnA', 'ok'], ['btnB', 'jump'], ['btnM', 'menu']]) $(b).addEventListener('pointerdown', e => { e.preventDefault(); press(a); }); for (const b of ['btnA', 'btnB', 'btnM']) $(b).addEventListener('contextmenu', e => e.preventDefault());
}
portraits(); $('loading').remove();
const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => mode === 'title' ? null : S);
if (hot && hot.ready) hot.ready(title); else title(hot && hot.data);
requestAnimationFrame(loop);
