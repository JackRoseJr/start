/* Wick and the Long Dusk. Produced by Jack Orville Rose Jr */
/* State, field movement, story, side missions, the world map and the main loop. */
const fresh = () => ({ v: 1, area: 'town', pos: [10.5, 18.8, .78], team: ['wick'], hp: { wick: 42 }, lvl: 1, xp: 0, coins: 20, glow: 20, maxGlow: 20, boost: { hp: 0, atk: 0, def: 0 }, bag: { honey: 3, oil: 1, kindling: 1 }, flags: {}, opened: [], pickles: [], lamp: { area: 'town', x: 11.4, z: 12.6, f: .7 }, open: ['town'], best: 0, bests: {}, heard: {}, time: 0, socks: [], charms: [], worn: {}, pantry: {}, seen: {}, fish: {}, badges: [], chats: [], signs: [], gauge: 0, ng: 0, bells: 0, bounty: null, slot: 0, tickets: 0, hats: [], hat: {}, dyes: ['coral'], dye: 'coral', whack: 0, encore: 0, fairWins: {}, tool: {}, furn: [], stair: 0, cookedKinds: [], seenPlaces: [], track: '',
  stats: { perfect: 0, good: 0, miss: 0, battles: 0, streak: 0, teams: 0, fled: 0, dazzling: 0, clean: 0, golden: 0, coins: 0, spent: 0, lost: 0, crates: 0, fish: 0, cooked: 0, bounties: 0, puzzles: 0 },
  opts: { diff: 1, time: 0, hold: false, speed: 0, mv: 4, sv: 4, text: 1, big: 0, cam: 1, ring: false, shake: true, rumble: true, ab: false, map: matchMedia('(max-width: 560px)').matches ? 0 : 1, guide: true, chat: true, weather: true, edge: true, q: 0, clay: false, hop: true, fps: false, run: false, day: true, keys: {}, runt: false, marks: true, foehp: false, rest: 0, weak: true, quick: false, calmfoe: false, tick: false, off: 0, ringbig: false, auto: 0, skip2: true, mute: false, dark: false, cb: false, still: false, blur: true, awake: true, left: false } });
/* Loads any save, including ones made before this patch. */
function revive(d) { const s = Object.assign(fresh(), d), f = fresh(); s.stats = { ...f.stats, ...d.stats }; s.opts = { ...f.opts, ...d.opts }; if (d.opts && d.opts.easy) s.opts.time = 1; delete s.opts.easy; s.opts.map = +s.opts.map; s.opts.big = +s.opts.big; s.boost = { ...f.boost, ...d.boost }; if (s.flags.fin && !s.open.includes('fair')) s.open = [...s.open, 'fair']; if (!AREAS[s.area]) { s.area = 'town'; s.pos = f.pos; } return s; }
/* Inside the game library the game opens with ?library in the address and can send the player back. */
const LIB = new URLSearchParams(location.search).has('library') && window.parent !== window;
const lib = (type, o) => { if (LIB) try { parent.postMessage({ type: 'library:' + type, ...o }, location.origin); } catch (e) { } };
let S = fresh(), L = null, mode = 'title', busy = 0, clock = 0, view;
const STORE = ['wick-long-dusk-1', 'wick-long-dusk-2', 'wick-long-dusk-3'];
const readSave = n => { try { const d = JSON.parse(localStorage.getItem(STORE[n])); return d && d.v === 1 ? { ...d, slot: n } : null; } catch (e) { return null; } };
function save() { if (mode === 'title') return false; checkBadges(); S.at = Date.now(); autoT = 0; try { localStorage.setItem(STORE[S.slot], JSON.stringify(S)); const e = $('saved'); e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); return true; } catch (e) { cannotSave(); return false; } }

/* ---- renderer and field scene ---- */
const small = matchMedia('(pointer: coarse)').matches;
const R3 = new THREE.WebGLRenderer({ canvas: $('stage'), antialias: true });
R3.shadowMap.enabled = true; R3.shadowMap.type = THREE.PCFSoftShadowMap;
const FS = new THREE.Scene(), FC = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 200), camAt = new V3(10, 1, 18); let camSize = 5.6, camWant = 5.6;
const hemi = new THREE.HemisphereLight('#c9d2ff', '#8a4f55', .5), sunL = new THREE.DirectionalLight('#ffe2bd', .9);
sunL.castShadow = true; sunL.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); Object.assign(sunL.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 60 }); sunL.shadow.bias = -.0015; FS.add(hemi, sunL, sunL.target);
view = { scene: FS, cam: FC };
function resize() { const r = (QUAL[qNow] || QUAL[0])[1]; R3.setPixelRatio(r < 1 ? r * Math.min(devicePixelRatio || 1, 1.25) : Math.min(devicePixelRatio || 1, r)); R3.setSize(innerWidth, innerHeight, false); }
addEventListener('resize', resize);

/* Confetti-sized particles, shared by both scenes. */
const PN = 180, bits = Array.from({ length: PN }, () => ({ l: 0, p: new V3(), v: new V3(), s: 1 })), PM = {}; let bi = 0;
for (const s of [FS, BV.scene]) { const m = new THREE.InstancedMesh(new THREE.OctahedronGeometry(.075), new THREE.MeshBasicMaterial(), PN); m.frustumCulled = false; m.setColorAt(0, new THREE.Color('#fff')); s.add(m); PM[s.uuid] = m; }
function burst(p, color, n, v) { const m = PM[view.scene.uuid], c = new THREE.Color(color); for (let i = 0; i < n; i++) { const b = bits[bi]; b.l = b.t = .4 + Math.random() * .5; b.p.copy(p); b.v.set(Math.random() - .5, Math.random() * .9, Math.random() - .5).multiplyScalar(v * 1.4); b.s = .6 + Math.random(); m.setColorAt(bi, c); bi = (bi + 1) % PN; } m.instanceColor.needsUpdate = true; }
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new V3(), _e = new THREE.Euler();
function bitsTick(dt) { const m = PM[view.scene.uuid]; bits.forEach((b, i) => { if (b.l > 0) { b.l -= dt; b.v.y -= dt * 7; b.p.addScaledVector(b.v, dt); } const s = b.l > 0 ? b.s * b.l / b.t : 0; m.setMatrixAt(i, _m.compose(b.p, _q.setFromEuler(_e.set(b.l * 9, b.l * 7, 0)), _s.set(s, s, s))); }); m.instanceMatrix.needsUpdate = true; }

/* ---- player ---- */
const P = { x: 0, y: 0, z: 0, vy: 0, f: 0, ground: true, on: null, safe: [0, 0, 0], moving: false }, trail = []; let team3 = {}, target = null, race = null;
const joy = { x: 0, y: 0 }; let joyDrop = () => { };
const tileH = (x, z) => { const A = L.A; x = Math.floor(x); z = Math.floor(z); return x < 0 || z < 0 || x >= A.W || z >= A.H ? 0 : L.H.h[z * A.W + x]; };
function surface(x, z, feet, step, r = .2) { // highest standable height under a square footprint, or null if blocked
  let best = 0, low = 9e9, raft = null;
  for (const a of [-r, r]) for (const b of [-r, r]) {
    const X = x + a, Z = z + b; if (L.block.has(Math.floor(X) + ',' + Math.floor(Z))) return null;
    if (L.gate && !L.gateOpen && Math.abs(X - L.A.gate.x) < .25 && Math.abs(Z - L.A.gate.z) < 1.6) return null;
    if (L.gates.some(q => !q.open && X > q.x0 && X < q.x1 && Z > q.z0 && Z < q.z1)) return null;
    let h = tileH(X, Z); for (const q of L.blocks) if (Math.abs(X - q.x) < .47 && Math.abs(Z - q.z) < .47) h = Math.max(h, q.y + .88); if (h > feet + step) return null;
    for (const q of L.rafts) if (Math.abs(X - q.p[0]) < q.w / 2 && Math.abs(Z - q.p[2]) < q.d / 2 && q.p[1] <= feet + step + .1 && q.p[1] > h) { h = q.p[1]; raft = q; }
    best = Math.max(best, h); low = Math.min(low, h);
  }
  return { y: best, raft: raft && raft.p[1] === best ? raft : null, flat: low === best };
}
FS.add(blob);
function place(x, z, f = 0) { Object.assign(P, { x, z, y: tileH(x, z), vy: 0, vx: 0, vz: 0, f, ground: true, on: null, safe: [x, tileH(x, z), z] }); trail.length = 0; for (let i = 0; i < 40; i++) { const X = x - Math.sin(f) * i * .08, Z = z - Math.cos(f) * i * .08, y = tileH(X, Z); if (Math.abs(y - P.y) > .3) break; trail.push([X, y, Z, f]); } camAt.set(x, P.y, z); }

function load(id, x, z, f) {
  if (L) { FS.remove(L.group); L.group.traverse(o => { if (o.geometry && o.geometry !== G.box) o.geometry.dispose(); }); }
  L = buildArea(id, S); FS.add(L.group); if (!AREAS[id].inside) S.area = id; else S.area = 'town'; S.pos = AREAS[id].inside ? [4.6, 15.4, 0] : [x, z, f]; if (!S.seenPlaces.includes(id)) S.seenPlaces.push(id); place(x, z, f); race = null;
  for (const k in team3) FS.remove(team3[k]); team3 = {}; joinModels(); mood(); hud();
}
function joinModels() { const lead = S.team.slice(0, 3); for (const k in team3) if (!lead.includes(k)) { FS.remove(team3[k]); delete team3[k]; } for (const id of lead) if (!team3[id]) { const m = team3[id] = dress(MODELS[id](), id); const q = trail[Math.min(trail.length - 1, S.team.indexOf(id) * 11)]; m.position.set(q[0], q[1], q[2]); if (id !== 'wick') m.scale.multiplyScalar(.88); FS.add(m); } }
function mood() { // the world warms up as lamps are lit
  const n = ['m1', 'm2', 'm3', 'l1'].filter(k => S.flags['lamp_' + k]).length, w = S.flags.won && ['town', 'marsh', 'light'].includes(L.id) ? 1 : L.A.sun + (L.id === 'marsh' || L.id === 'light' ? n * .035 : 0);
  const day = dayTime() && !L.A.dream && L.id !== 'lost' && !L.A.inside, u = L.water.material.uniforms; sunL.color.set(day ? '#fff6e2' : '#ffe2bd'); hemi.color.set(day ? '#dff0ff' : '#c9d2ff'); u.a.value.set(L.A.sea[0]); u.b.value.set(L.A.sea[1]); if (day) { u.a.value.lerp(new THREE.Color('#a9efe6'), .45); u.b.value.lerp(new THREE.Color('#3fa9d8'), .62); } L.flies.visible = !day;
  sunL.intensity = .98 * w; hemi.intensity = .5 * (.7 + w * .3); L.water.material.uniforms.dim.value = .6 + w * .4; if (day) { sunL.intensity = 1.12; hemi.intensity = .62; u.dim.value = 1.08; } FS.background = u.b.value.clone();
}

function fieldPress(a) {
  if (mode !== 'field' || busy) return;
  if (a === 'jump') { if (P.ground || P.late > 0) leap(); else P.want = .13; } // a press just before landing still counts
  if (a === 'ok') target ? run(target.go) : bonk();
  if (a === 'back' || a === 'menu') run(pause); else if (SHORT[a]) { if (race || whack) return; closeAll = false; run(async () => { await SHORT[a](); save(); }); }
}
const jumpHeld = () => held.has('jump') || Pad.jump || touchJump; let touchJump = false;
function leap() { P.vy = 7.8; P.ground = P.slip = false; P.on = null; P.late = 0; P.want = 0; P.hop = true; P.sq = -1; Snd.fx('jump'); }
/* Characters are posed on this clock; with Claymation on it ticks twelve times a second. */
const pose = () => S.opts.clay ? Math.floor(clock * 12) / 12 : clock;
async function run(fn) { letGo(); busy++; skipScene = closeAll = false; try { await fn(); } finally { busy--; skipScene = false; hud(); } }
function bonk() { const w = team3.wick; if (w.swing > .3) return; w.swing = 1; Snd.fx('swing'); const x = P.x + Math.sin(P.f) * .75, z = P.z + Math.cos(P.f) * .75; if (whack) return whackBonk(x, z); for (const c of L.crates) if (Math.hypot(c.x - x, c.z - z) < .95 && Math.abs(c.y - P.y) < 1) return void wait(.12).then(() => smash(c)); for (const f of L.foes) if (Math.hypot(f.m.position.x - x, f.m.position.z - z) < 1 && Math.abs(f.m.position.y - P.y) < 1.2) { f.m.flash = 1; burst(f.m.position.clone().add(new V3(0, .7, 0)), '#ffe08a', 16, 4); return fight(f, true); } }
async function fight(f, first) { if (busy) return; if (first && S.opts.weak && !f.gold && tiny(f.t)) return quickWin(f); const r = await battle(f.t, { first, gold: f.gold }); if (r === 'win') { L.group.remove(f.m); L.foes.splice(L.foes.indexOf(f), 1); } else if (r === 'ran') f.calm = 4; }

function field(dt) {
  for (const f of L.tickers) f(dt); L.t += dt; L.water.material.uniforms.t.value = L.t;
  for (const q of L.rafts) {
    q.q = q.p; q.p = q.at(L.t);
    if (q.crumb) { const y = q.p[1]; if (P.on === q && !q.c) { q.c = .001; Snd.fx('crumble'); } if (q.c) { q.c += dt; if (q.c > .85 && P.on === q) { P.on = null; P.ground = false; P.vy = 0; } q.p = [q.p[0], q.c < .85 ? y + Math.sin(q.c * 55) * .03 : q.c < 3.4 ? y - (q.c - .85) ** 2 * 15 : y, q.p[2]]; if (q.c >= 3.4) q.c = 0; } }
    q.m.position.set(...q.p);
  }
  for (const q of L.belts) { const k = (L.t * Math.abs(q.vx || q.vz)) % 1; q.m.position.set(q.hx + (q.vx ? k : 0), q.m.position.y, q.hz + (q.vz ? k : 0)); }
  for (const q of L.drafts) q.m.position.y = (L.t * 1.6) % .9; for (const q of L.pads) { q.s = Math.max(0, q.s - dt * 2.6); q.m.scale.y = 1 + Math.sin(q.s * 18) * q.s * .5; }
  for (const q of L.socks) { q.m.rotation.y += dt * 1.6; q.m.position.y = q.y + .08 + Math.sin(clock * 3 + q.x) * .07; } for (const q of L.spots) if (q.m) q.m.tick(pose(), dt, 'idle');
  tickWeather(dt); chatter(dt);
  if (P.on) { P.x += P.on.p[0] - P.on.q[0]; P.z += P.on.p[2] - P.on.q[2]; P.y = P.on.p[1]; }
  for (const l of L.lamps) if (l.on) { l.flame.scale.setScalar(1 + Math.sin(clock * 9 + l.x) * .08); l.light.intensity = .55 + Math.sin(clock * 7 + l.z) * .06; }
  if (L.beacon) { L.beacon.visible = !!S.flags.won; L.beacon.scale.setScalar(1 + Math.sin(clock * 6) * .06); }
  L.flies.position.set(Math.sin(clock * .5) * .5, Math.sin(clock * .8) * .25, Math.cos(clock * .4) * .5);
  for (const n of L.npcs) { n.m.tick(pose(), dt, 'idle'); const d = Math.hypot(P.x - n.x, P.z - n.z); if (d < 2.4) n.m.rotation.y = turn(n.m.rotation.y, Math.atan2(P.x - n.x, P.z - n.z), dt * 7); }
  if (L.boss) L.boss.m.tick(pose(), dt, 'idle'); if (L.gerald) L.gerald.m.rotation.y += dt * .2;
  const free = mode === 'field' && !busy && !H.length; let mx = 0, my = 0;
  if (free) { mx = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0) + joy.x + Pad.x; my = (held.has('down') ? 1 : 0) - (held.has('up') ? 1 : 0) + joy.y + Pad.y; }
  const ml = Math.hypot(mx, my); P.moving = ml > .15;
  /* Walking stops at the water's edge, and stepping off a ledge cannot carry you past it either (P.slip). Jumping, rafts and updrafts still carry you over it. */
  const dry = (x, z) => { if ((!P.ground && !P.slip) || !S.opts.edge) return true; const s = surface(x, z, P.y, .55); return !s || s.y > .05 || L.drafts.some(q => Math.hypot(x - q.x, z - q.z) < q.r + .5); };
  const running = (joy.far && S.opts.run) || S.opts.run !== ((S.opts.runt ? runOn : held.has('run') || !!Pad.run) || !!joy.far), ice = P.ground && !P.on && typeAt(P.x, P.z) === 'i'; let tx = 0, tz = 0;
  if (P.moving) { const k = Math.min(1, ml) / ml * (running ? 6.1 : 4.3); tx = (mx + my) * .7071 * k; tz = (my - mx) * .7071 * k; P.f = turn(P.f, Math.atan2(tx, tz), dt * 14); }
  const grip = ice && free ? Math.min(1, dt * 1.7) : 1; P.vx = lerp(P.vx || 0, tx, grip); P.vz = lerp(P.vz || 0, tz, grip); if (free) mech(dt, tx, tz);
  if (Math.abs(P.vx) + Math.abs(P.vz) > .02) {
    const step = P.ground ? .55 : .14; for (const [a, b] of [[P.vx * dt, 0], [0, P.vz * dt]]) { let X = P.x + a, Z = P.z + b; for (const s of L.solids) { const d = Math.hypot(X - s[0], Z - s[1]), m = s[2] + .2; if (d < m && d > .001 && P.y < tileH(s[0], s[1]) + 1.2 && P.y > tileH(s[0], s[1]) - 1) { X = s[0] + (X - s[0]) / d * m; Z = s[1] + (Z - s[1]) / d * m; } } if (surface(X, Z, P.y, step) && dry(X, Z)) { P.x = X; P.z = Z; } else if (a) P.vx = 0; else P.vz = 0; }
  }
  if (free && P.ground && !P.on) {
    for (const q of L.belts) if (P.x > q.x0 && P.x < q.x1 && P.z > q.z0 && P.z < q.z1 && Math.abs(P.y - q.y) < .2 && surface(P.x + q.vx * dt, P.z + q.vz * dt, P.y, .55) && dry(P.x + q.vx * dt, P.z + q.vz * dt)) { P.x += q.vx * dt; P.z += q.vz * dt; }
    for (const q of L.pads) if (Math.hypot(P.x - q.x, P.z - q.z) < .62 && Math.abs(P.y - q.y) < .3) { P.vy = q.v; P.ground = P.slip = false; q.s = 1; Snd.fx('boing'); burst(new V3(q.x, q.y + .3, q.z), '#fff6e6', 14, 3); }
  }
  if (P.ground) { P.late = .1; if (P.want > 0 && free) leap(); } else { P.late -= dt; P.want -= dt; if (P.hop && S.opts.hop && P.vy > 3.4 && P.vy < 6.6 && !jumpHeld()) { P.vy = 3.4; P.hop = false; } }
  const lift = !P.ground && L.drafts.find(q => Math.hypot(P.x - q.x, P.z - q.z) < q.r && P.y < q.top); if (lift) P.vy = Math.min(5.5, P.vy + 62 * dt);
  const g = surface(P.x, P.z, P.y, P.ground ? .55 : .14);
  blob.visible = !!g && g.y > .05 && P.y > g.y + .04; if (blob.visible) { blob.position.set(P.x, g.y + .03, P.z); blob.scale.setScalar(clamp(1.1 - (P.y - g.y) * .15, .5, 1.1)); }
  if (P.moving && P.ground && (P.dust = (P.dust || 0) + dt) > .24) { P.dust = 0; burst(new V3(P.x, P.y + .06, P.z), L.A.sky ? '#ffffff' : '#fff0d2', 2, .7); }
  if (g) {
    if (P.ground) { if (g.y > P.y - .3 && g.y > .05) { P.y = lerp(P.y, g.y, Math.min(1, dt * 22)); if (Math.abs(P.y - g.y) < .02) P.y = g.y; P.on = g.raft; if (!g.raft && g.flat) P.safe = [P.x, g.y, P.z]; } else { P.ground = false; P.slip = true; P.vy = 0; P.on = null; } }
    if (!P.ground) { P.vy -= 22 * dt; P.y += P.vy * dt; if (P.vy <= 0 && g.y > .05 && P.y <= g.y) { P.y = g.y; P.ground = true; P.slip = false; P.vy = 0; P.hop = false; P.sq = 1; P.on = g.raft; burst(new V3(P.x, P.y + .05, P.z), '#fff6e6', 4, 1.2); } }
  } else P.y += .02;
  if (P.y < -.05 && !busy) { letGo(); Snd.fx('splash'); burst(new V3(P.x, .2, P.z), '#dff7f2', 24, 4); Pad.rumble(.5, 200); run(async () => { P.vy = 0; P.ground = true; await iris(false, .25); place(P.safe[0], P.safe[2], P.f); toast(pick(L.A.sky ? ['The clouds put you back. They seemed annoyed.', 'You fell off the sky.', 'Lamps: famously not kites.'] : L.A.dream ? ['You had the falling dream. Classic.', 'You woke up. Then you did not.'] : ['Lanterns: famously not submarines.', 'Glug.', 'The fish were not impressed.', 'You put the "wet" in "wet lantern".'])); await iris(true, .25); }); }
  // party follows in your footsteps
  const last = trail[0]; if (!last || Math.hypot(last[0] - P.x, last[2] - P.z) > .08 || Math.abs(last[1] - P.y) > .12) trail.unshift([P.x, P.y, P.z, P.f]); if (trail.length > 60) trail.length = 60;
  S.team.slice(0, 3).forEach((id, i) => { const m = team3[id]; if (!m) return; const q = i ? trail[Math.min(trail.length - 1, i * 11)] || [P.x, P.y, P.z, P.f] : [P.x, P.y, P.z, P.f]; const mv = i ? Math.hypot(m.position.x - q[0], m.position.z - q[2]) > .02 : P.moving; if (i) m.position.lerp(_v.set(q[0], q[1], q[2]), Math.min(1, dt * 14)); else m.position.set(q[0], q[1], q[2]); m.rotation.y = q[3]; m.tick(pose(), dt, !i && !P.ground ? 'air' : mv ? 'walk' : 'idle'); });
  P.sq = (P.sq || 0) * Math.max(0, 1 - dt * 9); if (team3.wick) { const s = calm ? 0 : P.sq * .2; team3.wick.scale.set(1 + s, 1 - s, 1 + s); }
  target = null; if (free) world(dt); prompt();
}
const turn = (a, b, k) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + d * Math.min(1, k); };
const near = (o, r) => Math.hypot(o.x - P.x, o.z - P.z) < r && Math.abs(tileH(o.x, o.z) - P.y) < 1.1;

function world(dt) { // foes, pickles, pick-ups, triggers and whatever the action button would do
  if (!L.A.inside) S.pos = [P.x, P.z, P.f];
  for (const f of L.foes) {
    const m = f.m, p = m.position, d = Math.hypot(P.x - p.x, P.z - p.z), same = Math.abs(P.y - (f.y || p.y)) < 1; f.calm = Math.max(0, f.calm - dt); f.w -= dt;
    let sp = .8, a = f.a; if (d < 3.6 && same && !f.calm && !race && !S.opts.calmfoe) { a = Math.atan2(P.x - p.x, P.z - p.z); sp = 2.5; if (!f.saw) { f.saw = 1; popText(p.clone().add(new V3(0, 1.4, 0)), '!', 'bad'); } } else { f.saw = 0; if (f.w < 0) { f.w = 1 + Math.random() * 2; f.a = Math.random() < .4 ? null : Math.hypot(p.x - f.hx, p.z - f.hz) > 1.6 ? Math.atan2(f.hx - p.x, f.hz - p.z) : Math.random() * TAU; } }
    f.y = f.y || p.y; if (a !== null) { const x = p.x + Math.sin(a) * sp * dt, z = p.z + Math.cos(a) * sp * dt, s = .3; if ([[s, s], [-s, s], [s, -s], [-s, -s]].every(o => tileH(x + o[0], z + o[1]) === tileH(f.hx, f.hz)) && !L.solids.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2] + .3)) { p.x = x; p.z = z; } else f.w = 0; m.rotation.y = turn(m.rotation.y, a, dt * 8); }
    m.tick(pose(), dt, a === null ? 'idle' : 'walk'); if (d < .72 && same && Math.abs(P.y - f.y) < .8 && !f.calm && !race && !S.opts.calmfoe) return fight(f);
  }
  for (const k of L.pickles) {
    const p = k.m.position, d = Math.hypot(P.x - p.x, P.z - p.z), same = Math.abs(P.y - p.y) < .9; let go = false;
    if (S.flags.pickleJob && d < 2.6 && same) { const base = Math.atan2(p.x - P.x, p.z - P.z); for (const o of [0, .6, -.6, 1.2, -1.2, 1.7, -1.7]) { const x = p.x + Math.sin(base + o) * 3.2 * dt, z = p.z + Math.cos(base + o) * 3.2 * dt; if (tileH(x, z) === tileH(k.hx, k.hz) && Math.hypot(x - k.hx, z - k.hz) < 4 && !L.solids.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2] + .15) && !L.block.has(Math.floor(x) + ',' + Math.floor(z))) { p.x = x; p.z = z; k.m.rotation.y = base + o; go = true; break; } } }
    k.m.tick(pose(), dt, go ? 'walk' : 'idle'); if (d < .6 && same) return run(() => grab(k));
  }
  for (const k of L.sheep) {
    const p = k.m.position, d = Math.hypot(P.x - p.x, P.z - p.z), [cx, cz, r] = L.A.pen; let go = false;
    if (S.flags.sheepJob && !k.home && d < 2.3) { const base = Math.atan2(p.x - P.x, p.z - P.z); for (const o of [0, .5, -.5, 1, -1, 1.6, -1.6]) { const x = p.x + Math.sin(base + o) * 2.9 * dt, z = p.z + Math.cos(base + o) * 2.9 * dt; if (tileH(x, z) === tileH(k.hx, k.hz) && x > 6.4 && x < 15.6 && z > 14.4 && z < 24.6) { p.x = x; p.z = z; k.m.rotation.y = base + o; go = true; break; } } if (Math.hypot(p.x - cx, p.z - cz) < r - .25) { k.home = true; S.flags['sheep' + k.i] = 1; Snd.fx('sock'); popText(p.clone().add(new V3(0, 1.2, 0)), 'Baa!', 'good'); toast(`${L.sheep.filter(s => s.home).length} of 5 sheep in the pen`); } }
    k.m.tick(pose(), dt, go ? 'walk' : 'idle');
  }
  for (const k of L.socks) if (Math.hypot(P.x - k.x, P.z - k.z) < .7 && Math.abs(P.y - k.y) < 1.2) { L.socks.splice(L.socks.indexOf(k), 1); L.group.remove(k.m); S.socks.push(k.id); Snd.fx('sock'); burst(new V3(k.x, k.y + .5, k.z), '#fff6e6', 16, 3); toast(`An odd sock! ${S.socks.length} of 21`); save(); break; }
  if (race) return raceTick(dt); if (whack) return whackTick(dt);
  if (L.boss && Math.hypot(P.x - L.boss.x, P.z - L.boss.z) < L.boss.r && Math.abs(P.y - tileH(L.boss.x, L.boss.z)) < .8 && P.ground) return run(() => bossFight(L.boss));
  if (L.id === 'fair' && S.flags.blanc) { const near2 = Math.hypot(P.x - 17, P.z - 4.4) < 1.6 && P.y > 1.8; if (near2 && !L.asked) { L.asked = 1; return run(encore); } if (!near2 && Math.hypot(P.x - 17, P.z - 4.4) > 2.4) L.asked = 0; }
  for (const e of L.A.exits) if (P.x > e.r[0] && P.z > e.r[1] && P.x < e.r[2] && P.z < e.r[3] && P.ground) return run(() => leave(e));
  const opt = []; for (const n of L.npcs) if (near(n, 1.35)) opt.push([n, 'Talk', () => talk(n)]);
  for (const c of L.chests) if (!c.open && near(c, 1.2)) opt.push([c, 'Open', () => openChest(c)]);
  for (const l of L.lamps) if (near(l, 1.65)) opt.push([l, l.on ? 'Rest' : 'Light', () => lamp(l)]);
  for (const s of L.spots) if (near(s, 1.35)) opt.push([s, s.label, () => useSpot(s)]);
  if (L.gerald && near(L.gerald, 1.1)) opt.push([L.gerald, 'Rock?', findGerald]);
  const far = o => { const x = o.x - P.x, z = o.z - P.z, d = Math.hypot(x, z) || 1; return d - .7 * (x * Math.sin(P.f) + z * Math.cos(P.f)) / d; }; // favour what Wick is facing
  opt.sort((a, b) => far(a[0]) - far(b[0])); if (opt[0]) target = { o: opt[0][0], label: opt[0][1], go: opt[0][2] };
}
function prompt() { const e = $('prompt'); e.hidden = !target; if (target) { $('promptText').textContent = target.label; pin(e, _s.set(target.o.x, tileH(target.o.x, target.o.z) + (target.o.flame ? 2.8 : 1.55), target.o.z)); } $('btnA').textContent = target ? target.label : 'Bonk'; }
$('prompt').addEventListener('click', () => { if (target) press('ok'); });

function fieldCam(dt) {
  const as = innerWidth / innerHeight, k = Math.min(1, dt * 5); let x = P.x, y = P.y, z = P.z; if (mode === 'title') { x = 12.6; y = 2; z = 14.4; } if (focus) { x = focus.x; y = focus.y; z = focus.z; }
  camAt.x = lerp(camAt.x, x, k); camAt.y = lerp(camAt.y, y, k * .8); camAt.z = lerp(camAt.z, z, k); camSize = lerp(camSize, camWant, k * .6); const h = as < 1 ? camSize * 1.12 : camSize;
  FC.left = -h * as; FC.right = h * as; FC.top = h; FC.bottom = -h; FC.position.set(camAt.x + 40, camAt.y + 34, camAt.z + 40); FC.lookAt(camAt.x, camAt.y + .6, camAt.z); FC.updateProjectionMatrix();
  sunL.position.set(camAt.x + 6, camAt.y + 24, camAt.z + 15); sunL.target.position.copy(camAt);
}
let focus = null; const lookAt = (x, z, y) => { focus = x === undefined ? null : { x, z, y: y === undefined ? tileH(x, z) : y }; };

/* ---- story ---- */
const has = id => S.team.includes(id);
const give = (k, n) => { if (k === 'coins') S.coins += n; else if (PANTRY[k]) S.pantry[k] = (S.pantry[k] || 0) + n; else S.bag[k] = (S.bag[k] || 0) + n; };
const label = (k, n) => k === 'coins' ? n + ' coins' : PANTRY[k] ? n + ' ' + PANTRY[k] + (n > 1 ? 's' : '') : k === 'charm' ? 'a Lucky Button' : (n > 1 ? n + ' ' : '') + ITEMS[k].name + (n > 1 && k !== 'kindling' && k !== 'oil' ? 's' : '');
async function join(id, at) { S.team.push(id); S.flags[id] = 1; S.hp[id] = stat(id, 'hp'); const n = L.npcs.find(n => n.id === id); if (n) { L.group.remove(n.m); L.npcs.splice(L.npcs.indexOf(n), 1); L.solids.splice(L.solids.indexOf(n.sol), 1); } joinModels(); if (n && team3[id]) team3[id].position.copy(n.m.position); Snd.fx('level'); toast(HERO[id].name + ' joined the party!'); }
async function openChest(c) { c.open = true; S.opened.push(c.id); Snd.fx('chest'); await tween(.4, p => c.m.l.rotation.x = -1.7 * p); burst(new V3(c.x, c.y + .6, c.z), '#ffe08a', 20, 3); let [k, n] = c.get; if (k.startsWith('charm:')) await giveCharm(k.slice(6)); else if (k === 'charm') { S.bag.button = (S.bag.button || 0) + 1; toast('Found a Lucky Button! Timing is easier now.'); } else if (k === 'tickets') { S.tickets += n; toast(`Found ${n} carnival tickets!`); } else { give(k, n); toast('Found ' + label(k, n) + '!'); } save(); }
async function lamp(l) {
  if (!l.on) {
    if (l.id === 'm3' && !S.flags.shears) return; team3.wick.swing = 1; await wait(.3); l.on = l.flame.visible = true; S.flags['lamp_' + l.id] = 1; Snd.fx('lamp'); burst(new V3(l.x, l.y + 2, l.z), '#ffe08a', 50, 5); await tween(.8, p => l.light.intensity = 3 - p * 2.45); mood(); healAll();
    const n = ['m1', 'm2', 'm3'].filter(k => S.flags['lamp_' + k]).length; toast(l.id[0] === 'm' ? `Marsh lamp lit! ${n} of 3` : 'Lamp lit! Everyone feels toasty.');
    if (n === 1 && l.id[0] === 'm') await say('oona', 'It worked! The marsh looks better already.', 'I can see the mud in much greater detail.');
    if (n === 3 && !S.flags.gate) { await wait(.5); lookAt(43.5, 11.5); await wait(1); Snd.fx('door'); await tween(1.2, p => L.gate.position.y = 1 - 2.6 * p); L.gateOpen = true; S.flags.gate = 1; await say('tam', '(A distant voice.) THE GATE\'S OPEN! ...I can see it from here! ...I have very good eyes!'); lookAt(); }
  } else { healAll(); Snd.fx('heal'); burst(new V3(l.x, l.y + 2, l.z), '#ffe9a0', 20, 3); toast('Rested. HP and Glow restored, game saved.'); await wait(.5); await campChat(); }
  S.lamp = { area: L.id, x: P.x, z: P.z, f: P.f }; save();
}
function healAll() { for (const id of S.team) S.hp[id] = stat(id, 'hp'); S.glow = S.maxGlow; }

async function intro() {
  lookAt(12.6, 14.2); await wait(.8);
  await say('pim', 'Wick! WICK! The lighthouse has gone out!'); await say('wick', 'Have you tried turning it off and on again?');
  await say('pim', 'It IS off! That is the entire PROBLEM!', 'Come here so I can panic at you from a closer distance.'); lookAt(); toast('Walk with the arrow keys, WASD or the stick.');
}
async function talk(n) {
  const m = MAIL[n.id]; if (m && S.flags.mailJob && !S.flags['mail_' + n.id]) { S.flags['mail_' + n.id] = 1; await say(n.id, ...m); toast(`Letter delivered. ${Object.keys(MAIL).filter(k => S.flags['mail_' + k]).length} of 4`); save(); return; }
  const later = (LATER[n.id] || []).find(l => S.flags[l[0]] && !S.heard[n.id + l[0]]); if (later) { S.heard[n.id + later[0]] = 1; await say(n.id, later[1]); } else await TALK[n.id](); save();
}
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
    await hello('dot', pick(['Welcome to Dot\'s! Everything is fifty percent off the price I nearly charged.', 'Buy something! My rent is due and my landlord is a crab.', 'No refunds. No returns. No eye contact with the honey.'])); const seen = (L.hi || {}).bye; await shop('dot'); (L.hi = L.hi || {}).bye = 1; if (!seen) await say('dot', 'Come back soon! Or do not, but leave the coins.');
  },
  async tam() {
    if (S.flags.geraldDone) return say('tam', 'Gerald says hi. He says it very quietly, because he is a rock.');
    if (S.bag.geraldTmp) { S.bag.geraldTmp = 0; await say('wick', 'Is this him?'); await say('tam', 'GERALD!! You have lost weight!', 'You know what? He likes you. He wants to go adventuring. You can throw him at people. He is into it.'); S.flags.geraldDone = 1; S.bag.gerald = 1; Snd.fx('level'); toast('Side mission done! Gerald is now an item. Once per battle.'); return; }
    await say('tam', 'Have you seen Gerald? He is my best friend. He is grey, and quiet, and a rock.', 'I left him on a little island south of the marsh so he could have some "me time".'); if (!S.flags.geraldJob) { S.flags.geraldJob = 1; toast('Side mission: Gone Geraldless'); }
  },
  async fennel() {
    if (S.flags.pickleJob && Object.keys(S.pantry).length) { const i = await choose({ title: 'Mrs. Fennel', items: [{ label: 'Talk' }, { label: 'Cook something', tip: 'Turn what foes drop into useful dishes.' }], cancel: 'Never mind' }); if (i < 0) return; if (i === 1) return cook(); }
    if (S.flags.pickleDone) return say('fennel', 'The pickles have formed a committee. It is going well. I am the treasurer.'); const n = S.pickles.length;
    if (n >= 5) { await say('fennel', 'All five! Back in the jar, you scoundrels.', 'Here is my secret recipe. It makes your insides glow. That is legal here.'); S.flags.pickleDone = 1; S.maxGlow += 10; S.glow = S.maxGlow; Snd.fx('level'); toast('Side mission done! Max Glow +10'); return; }
    if (!S.flags.pickleJob) { S.flags.pickleJob = 1; await say('fennel', 'Oh, dear. I left the pickles in too long, and now they have legs.', 'Five of them ran off. Two are still in town, one is in the marsh, and two went on holiday to Gullsneeze Isle.', 'Just run into them. They are fast, but they are not clever. They are pickles.'); toast('Side mission: Cucumbers at Large'); } else await say('fennel', `That is ${n} of five. The ones on holiday have been sending postcards.`);
  },
  async zip() {
    if (S.flags.won || S.best || S.flags.zip) await say('zip', S.best ? `Your best is ${S.best.toFixed(1)} seconds. My gran did it in 11, but she is a snail and she cheats.` : 'Back for more running? Fantastic!'); else await say('zip', 'You there! Do you like running about for no reason?', 'I have flung twelve glims around this island. Grab them all in 25 seconds and I will pay you 80 coins!');
    S.flags.zip = 1; const i = await choose({ title: 'Glim Dash', text: ['Collect 12 glims in 25 seconds.', 'Foes are too confused to bother you.'], cancel: 'Maybe later', items: [{ label: 'Ready, steady' }] }); if (i === 0) startRace(25, 80);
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
Object.assign(TALK, TALK2);
async function findGerald() { await say('gerald', '...'); await say('wick', S.flags.geraldJob ? 'Gerald? Tam is worried about you.' : 'This rock has eyes. And a hat. I feel I should take it to someone.'); await say('gerald', '...!'); S.flags.gerald = 1; S.flags.geraldJob = 1; S.bag.geraldTmp = 1; L.group.remove(L.gerald.m); L.gerald = null; Snd.fx('chest'); toast('You are now carrying Gerald. Take him to Tam.'); save(); }
async function grab(k) {
  if (!S.flags.pickleJob) { P.x -= Math.sin(P.f) * .5; P.z -= Math.cos(P.f) * .5; return say('pickle', 'I am an ordinary pickle. Move along.'); }
  L.pickles.splice(L.pickles.indexOf(k), 1); L.group.remove(k.m); S.pickles.push(k.id); Snd.fx('chest'); burst(k.m.position, '#b7e07a', 24, 3); await say('pickle', ['You will never take me al... oh.', 'I had DREAMS! Small, crunchy dreams!', 'Tell my jar I love her!', 'Fine. But I want a window seat.', 'It was the dill of a lifetime.'][S.pickles.length - 1]); toast(`Pickle caught! ${S.pickles.length} of 5` + (S.pickles.length === 5 ? '. Back to Mrs. Fennel!' : '')); save();
}
function startRace(limit, prize) { race = { t: 0, got: 0, limit, prize, best: S.bests[L.id] || (L.id === 'isle' && S.best) || 0, g: L.A.glims.map(([x, z]) => { const m = new THREE.Mesh(new Kit().add(new THREE.OctahedronGeometry(.24), '#fff1b8').bake(), glowMat), y = Math.max(tileH(x, z), ...L.rafts.filter(q => Math.abs(q.p[0] - x) < 1 && Math.abs(q.p[2] - z) < 1).map(q => q.p[1])); m.position.set(x, y + .6, z); L.group.add(m); return { x, z, y, m }; }) }; toast('GO!'); Snd.fx('encounter'); }
function raceTick(dt) {
  race.t += dt; const all = race.g.length; for (const g of race.g) if (!g.got) { g.m.rotation.y += dt * 4; g.m.position.y = g.y + .6 + Math.sin(clock * 4 + g.x) * .12; if (Math.hypot(P.x - g.x, P.z - g.z) < .8 && Math.abs(P.y - g.y) < 1.7) { g.got = 1; race.got++; g.m.visible = false; burst(g.m.position, '#ffe08a', 12, 3); Snd.fx('coin'); } }
  $('goal').textContent = `Glims ${race.got}/${all} · ${Math.max(0, race.limit - race.t).toFixed(1)} s` + (race.best ? ` · Best ${race.best.toFixed(1)}` : ''); const won = race.got === all; if (!won && race.t < race.limit) return;
  const r = race, who = { isle: 'zip', quarry: 'zap', heights: 'zoom' }[L.id]; race = null; for (const g of r.g) L.group.remove(g.m);
  run(async () => { if (won) { const old = S.bests[L.id] || (L.id === 'isle' && S.best) || 0; S.bests[L.id] = old ? Math.min(old, r.t) : r.t; if (L.id === 'isle') S.best = S.bests.isle; S.coins += old ? 20 : r.prize; Snd.fx('level'); await say(who, `${r.t.toFixed(1)} seconds! ` + (old ? 'Twenty coins. I am not made of coins. I am made of tin.' : `${r.prize} coins, as promised. I have regretted promising it.`)); } else { Snd.fx('back'); await say(who, `Time! You got ${r.got}. That is a number, and I respect it.`); if (await choose({ title: 'Go again?', cancel: 'Enough running', items: [{ label: 'Straight away' }] }) === 0) { save(); startRace(r.limit, r.prize); return; } } save(); });
}
async function bossFight(b) {
  if (S.heard['b_' + b.id]) skipScene = true; S.heard['b_' + b.id] = 1; // the speech is only given once
  if (BEFORE[b.id]) await BEFORE[b.id]();
  if (b.id === 'shears') { lookAt(b.x, b.z); await wait(.6); await say('shears', 'Next! Do you have an appointment?'); await say('wick', 'We just need to light the lamp behind you.'); await say('shears', 'Everybody "just needs" something. Sit down. We will start with the moth\'s fringe.'); await say('oona', 'I will END you.'); lookAt(); }
  if (b.id === 'goose') { await say('goose', 'Honk.'); await say('oona', 'He says he is very powerful, and we should leave.'); const i = await choose({ title: 'Fight the goose?', text: ['He looks about level 6.', 'He is wearing trousers that are not his.'], items: [{ label: 'Demand the trousers' }, { label: 'Respectfully back away' }] }); if (i) { const a = Math.atan2(P.x - b.x, P.z - b.z); await shove(b, a); return; } }
  if (b.id === 'snuffer') { lookAt(b.x, b.z, 11); await wait(.7); await say('snuffer', 'Do you have ANY idea what time it is?'); await say('wick', 'No! Nobody does! You turned off the DAY!'); await say('snuffer', 'I live across the bay. That light swings through my bedroom window every eleven seconds. Every. Eleven. Seconds. For forty YEARS.'); await say('oona', 'Have you considered curtains?'); await say('snuffer', '...', 'It is far too late for curtains.'); lookAt(); }
  const r = await battle([b.id], { boss: true, final: b.id === 'snuffer' || b.id === 'yawn' }); if (r === 'lost') return; S.flags[b.id] = 1; L.group.remove(b.m); L.boss = null; save(); skipScene = false;
  if (b.id === 'shears') { await say('shears', 'Fine. FINE. The lamp is yours. That will be nine coins.'); toast('The way to the third lamp is clear.'); }
  if (b.id === 'goose') { S.flags.gooseJob = 1; await say('goose', '...honk.'); await say(by('tolliver', 'oona'), 'He says you may keep the monocle. And that he respects you. And that he hates you.'); toast('Got the Baron\'s Monocle! +4 attack. Bring the trousers to Clement.'); }
  if (b.id === 'snuffer') await ending(); if (AFTER[b.id]) { skipScene = false; await AFTER[b.id](); save(); }
}
const by = (id, other) => has(id) ? id : other; // someone who has not joined yet cannot speak up
async function shove(b, a) { const x = b.x + Math.sin(a) * (b.r + .8), z = b.z + Math.cos(a) * (b.r + .8), X = P.x, Z = P.z; if (Math.abs(tileH(x, z) - P.y) < .6) await tween(.4, p => { P.x = lerp(X, x, p); P.z = lerp(Z, z, p); }); else place(12.4, 10.4, .7); }
async function ending() {
  await say('snuffer', 'I just wanted ONE good night\'s sleep.'); await say('wick', 'What if we put a little shutter on the side facing your house?'); await say('snuffer', '...You can do that?'); await say('tolliver', 'Took us an entire siege to think of a shutter.');
  skipScene = false; lookAt(5, 5, 11.5); camWant = 7; await wait(1); S.flags.won = 1; Snd.fx('lamp'); L.beacon.visible = true; mood(); burst(new V3(L.A.room.x, 12.4, L.A.room.z), '#ffe08a', 90, 7); Snd.play('dawn'); await wait(2.4);
  await say('oona', 'Oh, it is beautiful. I am going to fly straight into it.'); await say('wick', 'Please don\'t.'); await say('oona', 'No promises.'); const t = S.time, a = S.stats.perfect + S.stats.good + S.stats.miss; save();
  await choose({ title: 'The dusk is over!', text: ['The lighthouse shines again, except in one very specific direction.', `Time: ${Math.floor(t / 60)} min ${Math.floor(t % 60)} s. Level ${S.lvl}. ${S.stats.battles} battles.`, `Perfect presses: ${S.stats.perfect} of ${a}. Side missions: ${jobs().filter(j => j.done).length} of ${jobs().length}.`], items: [{ label: 'Lovely. The end?' }] }); lookAt(); camWant = zoomed(); Snd.play('light'); Snd.fx('door'); Pad.rumble(.8, 600); BVshake(); await wait(.7); await say('tolliver', 'Did anyone else feel that?'); await say('snuffer', 'Oh no. Meet me in Wickhaven. Bring slippers.'); save();
}

/* ---- quest log and HUD ---- */
const jobs = () => { const f = S.flags, n = p => Object.keys(f).filter(k => k.startsWith(p)).length; return [
  { n: 'Gone Geraldless', on: f.geraldJob, done: f.geraldDone, t: S.bag.geraldTmp ? 'You have Gerald! Take him to Tam in Wickhaven.' : 'Tam lost a rock on the islet south of the second marsh lamp.' },
  { n: 'Cucumbers at Large', on: f.pickleJob, done: f.pickleDone, t: `Catch Mrs. Fennel's runaway pickles: ${S.pickles.length} of 5.` },
  { n: 'Glim Dash', on: f.zip, done: S.best > 0, t: 'Beat Zip\'s 25-second dash on Gullsneeze Isle.' },
  { n: 'The Trouser Incident', on: f.gooseJob, done: f.gooseDone, t: f.goose ? 'Return Clement\'s trousers.' : 'A goose on Gullsneeze Isle has Clement\'s trousers.' },
  { n: 'The Odd Socks', on: f.sockJob, done: f.sockTier === 3, t: `Find Mr. Argyle's socks: ${S.socks.length} of 21, three each in Wickhaven, the marsh, the isle, the lighthouse, the quarry, the heights and The Big Nap.` },
  { n: 'Gone Fishing', on: Object.keys(S.fish).length, done: f.fishDone, t: `Catch 8 kinds of fish: ${Object.keys(S.fish).length} so far.` },
  { n: 'Post Haste', on: f.mailJob, done: f.mailDone, t: `Deliver Penny's letters: ${n('mail_')} of 4.` },
  { n: 'Rock Concert', on: f.rockJob, done: f.rockDone, t: `Find Foreman Grit's singing pebbles: ${n('peb')} of 3.` },
  { n: 'Counting Sheep', on: f.sheepJob, done: f.sheepDone, t: 'Herd Nana Nod\'s five sheep into the round pen in The Big Nap.' },
  { n: 'Step Right Up', on: f.fairJob, done: ['whack', 'striker', 'ducks'].every(k => S.fairWins[k]), t: `Win at the carnival stalls: ${Object.keys(S.fairWins).length} of 3. Score 12 bonks, ring the bell and cheer a duck home.` },
  { n: 'The Show Must Go On', on: f.fairJob, done: f.blanc, t: 'Give Duchess Blancmange her standing ovation, on the main stage.' },
  { n: 'Rent Is Too Crab', on: f.rentJob || (f.fin && !f.landlord), done: f.landlord, t: 'Dispute the rent with Lord Pinchworth in Wickhaven.' }, ...JOBS2()]; };
function goal(main) { if (!main && S.track) { const q = jobs().find(q => q.n === S.track); if (q && !q.done) { const m = MISSION[q.n]; return handIn(q) && m.who ? `${q.n}: go and see ${WHO[m.who][0]}` : `${q.n}: ${q.t.length > 64 ? q.t.split(/[:.] /)[0] + '.' : q.t}`; } S.track = ''; } const f = S.flags, n = ['m1', 'm2', 'm3'].filter(k => f['lamp_' + k]).length; return f.fin && !f.reg ? 'Talk to Reggie in Wickhaven' : f.reg && !(f.tock && f.snowman) ? 'Find the clock\'s ' + [!f.tock && 'hour hand', !f.snowman && 'minute hand'].filter(Boolean).join(' and ') : f.reg && !f.dawn ? 'Climb the Great Clock and bring back the morning' : f.fin ? (f.blanc ? 'Finish side missions, or just enjoy the quiet' : 'Visit the Midnight Carnival') : f.fork && f.nimbus ? 'Tuck in the Big Yawn' : f.mort ? 'Fetch the ' + [!f.fork && 'Good Spoon', !f.nimbus && 'Softest Pillow'].filter(Boolean).join(' and the ') : f.won ? 'Talk to Mortimer in Wickhaven' : !f.pim ? 'Talk to Harbourmaster Pim' : !f.oona ? 'Ask Oona to come along' : !f.gate ? `Light the marsh lamps: ${n} of 3` : !f.tolliver ? 'Help the buoy in the reeds' : 'Climb the lighthouse'; }
function hud() { checkPostcards(); if (!race) $('goal').textContent = goal(); $('coins').textContent = S.coins; const e = $('party'); e.textContent = ''; for (const id of S.team.slice(0, 3)) { const d = document.createElement('div'), im = document.createElement('img'), b = document.createElement('u'), i = document.createElement('i'); im.src = faces[id]; im.alt = HERO[id].name; i.style.width = clamp(S.hp[id] / stat(id, 'hp'), 0, 1) * 100 + '%'; b.append(i); d.append(im, b); d.classList.toggle('low', S.hp[id] <= stat(id, 'hp') * .3); e.append(d); } $('fieldGlow').style.width = S.glow / S.maxGlow * 100 + '%'; $('glowBox').title = `Glow ${S.glow} of ${S.maxGlow}`; }
const help = () => choose({ title: 'How to play', text: ['Move: arrow keys, WASD or the left stick.', 'Jump: Space. Talk, open, light or bonk: Enter or E. Menu: M or Escape.', 'Run: hold Shift, or RB on a controller. Walk into a clay block to push it. Pull a "Reset blocks" lever if one gets stuck.', 'Bonk a foe before it reaches you to start the battle with free damage.', (([a, b, x]) => `Controller: stick or d-pad to move, ${a} to jump and confirm, ${x} to act, ${b} to go back, Start for the menu.`)(Pad.names()), 'In battle, press Space, Enter, A or tap as the ring closes. It works for attacking and for blocking.', 'Fill the Team-Up gauge with good timing, then spend it on something ridiculous.', 'Lamps heal you and save the game. Socks belong to Mr. Argyle.', 'In a conversation, hold the action button to hurry along. Press Escape or B twice to skip the scene.', 'Shortcuts: Q quest log, I satchel, P party, N world map, H where now, O options, V mute.', 'In any menu, number keys pick a choice, and M closes everything.'], items: [{ label: 'Got it' }] });

/* ---- world map ---- */
const NODES = { town: [205, 330, 'Home. Smells of fish and tin.'], isle: [300, 455, 'Optional. Contains a goose.'], marsh: [440, 265, 'Damp. Then more damp.'], light: [655, 140, 'Tall. A bit rude.'], quarry: [560, 420, 'Hard hats on. Mind the spoons.'], heights: [360, 78, 'Soft landing. Eventually.'], nap: [850, 300, 'You will need slippers.'], fair: [790, 462, 'Fun, but whispered.'], wood: [140, 150, 'Every tree keeps its own time.'], larder: [668, 300, 'Bring a scarf.'], clock: [985, 120, 'It is always three in the morning.'], crumb: [105, 520, 'The ground is toast.'], lost: [430, 560, 'If you lose your way, it will be here.'], static: [985, 478, 'Mostly hiss.'], paper: [1095, 318, 'Mind the corners.'] };
async function leave(e) {
  if (e.home) { await iris(false); const b = S.back || [4.6, 15.4]; load('town', b[0], b[1], 0); Snd.play('town'); await iris(true); save(); return; }
  if (!has('oona')) { await say('wick', S.flags.pim ? 'I should fetch Oona first. She has the snacks.' : 'I should find out why Pim is shouting.'); P.x = 27.4; P.f = -1.57; return; }
  if (e.opens === 'light' && !has('tolliver')) { await say('oona', 'We cannot leave yet. There is a buoy stuck in the reeds, by the second lamp. I could not live with myself. Or him.'); P.x -= 1.4; P.f = -1.57; return; }
  if (e.opens && !S.open.includes(e.opens)) S.open.push(e.opens); const from = L.A.inside ? 'town' : L.id, api = {}; await iris(false); const box = $('map'); box.hidden = false; $('hud').hidden = true; mode = 'map'; const ids = Object.keys(NODES).filter(k => S.open.includes(k)), pawn = $('pawn');
  for (const k in NODES) $('n-' + k).setAttribute('opacity', S.open.includes(k) ? 1 : .35); let px = NODES[from][0], py = NODES[from][1], to = from; const f = dt => { px = lerp(px, NODES[to][0], Math.min(1, dt * 6)); py = lerp(py, NODES[to][1], Math.min(1, dt * 6)); pawn.setAttribute('transform', `translate(${px} ${py - 34 - Math.abs(Math.sin(clock * 5)) * 6})`); }; runs.add(f); f(0); ids.forEach((k, n) => { const g = $('n-' + k); g.style.cursor = 'pointer'; g.style.pointerEvents = 'auto'; g.onclick = () => api.pick && api.pick(n); }); await iris(true);
  const mainAt = (mainAim() || {}).a, goalAt = (aimSpot() || {}).a, best = e.opens || (goalAt && goalAt !== from && ids.includes(goalAt) ? goalAt : from === 'town' ? 'marsh' : from), pick_ = await choose({ place: 'atlas', title: 'Where to?', cancel: true, api, at: Math.max(0, ids.indexOf(best)), items: [...ids.map(k => { const n = leftCount(k); return { label: AREAS[k].name, note: (k === mainAt ? '★' : '') + (S.track && k === goalAt ? '◆' : ''), tip: [k === from ? 'You are here.' : NODES[k][2], k === mainAt ? '★ Main mission.' : '', S.track && k === goalAt ? `◆ ${S.track}.` : '', n ? 'To find: ' + leftIn(k).filter(r => r[1] < r[2]).map(r => `${r[0].toLowerCase()} ${r[1]}/${r[2]}`).join(', ') + '.' : 'Nothing left to find.'].filter(Boolean).join(' ') }; }), { label: 'Stay here', tip: 'Never mind. Back to where you were.' }], focus: n => to = ids[n] || from }), i = pick_ === ids.length ? -1 : pick_; if (i >= 0) await wait(.45); await iris(false); runs.delete(f); box.hidden = true; $('hud').hidden = false; mode = 'field';
  if (i < 0) { if (e.r) { const off = ([x, , z]) => tileH(x, z) > .05 && !L.A.exits.some(q => x > q.r[0] - .6 && z > q.r[1] - .6 && x < q.r[2] + .6 && z < q.r[3] + .6), t = trail.find(off); if (t) place(t[0], t[2], P.f + Math.PI); else place(...L.A.enter); } await iris(true); return; }
  await enter(ids[i]);
}
const FIRST = { quarry: [['mort', 'Spoonfall Quarry. Do not look up with your mouth open.'], ['oona', 'Why n... OW.'], ['mort', 'That is why.']], heights: [['tolliver', 'I am a buoy. I float. This is fine. This is FINE.'], ['oona', 'Do not look down! Look at me, I am not even using my wings!']], ...FIRST3, fair: FIRST_FAIR, nap: [['wick', 'It is all pillows.'], ['mort', 'Whisper. And if a sheep asks your name, do not give it.']] };
async function enter(id) { load(id, ...AREAS[id].enter); Snd.play(AREAS[id].music); save(); const c = $('sign'); c.textContent = AREAS[id].name; const lc = leftCount(id); if (lc && S.flags.oona) { const s = document.createElement('small'); s.textContent = lc + (lc > 1 ? ' things' : ' thing') + ' left to find'; c.append(s); } c.hidden = false; await iris(true); wait(1.8).then(() => c.hidden = true); if (id === 'marsh' && !S.flags.inMarsh) { S.flags.inMarsh = 1; await say('oona', 'Saltreed Marsh! Three lamps, some wildlife, and a smell I would call "ambitious".', 'Give foes a bonk before they reach us. It is rude, but effective.'); } const fk = 'in' + title1(id); if (FIRST[id] && !S.flags[fk]) { S.flags[fk] = 1; for (const [w, l] of FIRST[id]) if (has(w)) await say(w, l); } if (id === 'light' && !S.flags.inLight) { S.flags.inLight = 1; await say('tolliver' in S.hp ? 'tolliver' : 'oona', 'That is a lot of stairs.'); await say('wick', 'There are no stairs. He took the stairs.'); } }

/* ---- start-up ---- */
const PS = new THREE.Scene(), PC = new THREE.PerspectiveCamera(24, 1, .1, 80); { const d = new THREE.DirectionalLight('#ffe6c4', .95); d.position.set(-2, 4, 5); PS.add(d, new THREE.HemisphereLight('#d6dcff', '#8a5560', .5)); }
function snapFace(m, y, z, bg) { m.rotation.y = -.35; m.tick(1, 0, 'idle'); PS.background = new THREE.Color(bg); PS.add(m); PC.position.set(0, y + .12, z); PC.lookAt(0, y, 0); R3.setPixelRatio(1); R3.setSize(168, 168, false); R3.render(PS, PC); const u = R3.domElement.toDataURL('image/png'); PS.remove(m); m.traverse(o => o.geometry && o.geometry.dispose()); resize(); return u; }
function portraits() {
  const list = { wick: [MODELS.wick, .95, 2.5, '#f7c9a8'], oona: [MODELS.oona, .98, 2.5, '#d9c8f0'], tolliver: [MODELS.tolliver, .8, 3.1, '#bfe0dc'], shears: [() => MODELS.snipjaw(1), .9, 5, '#f3c9b4'], snuffer: [MODELS.snuffer, 2.1, 4, '#b9b4d8'], goose: [MODELS.goose, 2.3, 4.4, '#bfe6e2'], gerald: [MODELS.gerald, .2, 1.9, '#e6dcc4'], pickle: [MODELS.pickle, .35, 2, '#e8efc4'], ...FACES2 };
  for (const A of Object.values(AREAS)) for (const n of A.npcs) if (n.model) list[n.id] = [() => MODELS.tin(n.model), (n.model.h || .6) + .1, 2.6, '#fbe3b8']; for (const k in list) faces[k] = snapFace(list[k][0](), ...list[k].slice(1));
}
let frame = 0;
function step(dt) {
  Pad.poll(dt); if (away) return; if (freeze > 0) { freeze -= dt; if (!calm) dt *= .06; } else if (mode === 'battle' && !(H.length && H[H.length - 1].tap)) dt *= [1, 1.5, 2][S.opts.speed] * (held.has('run') || Pad.run ? 2.5 : B && B.auto ? 1.4 : 1); // hold Run to hurry
  clock += dt; if (mode === 'field') S.time += dt; for (const f of [...runs]) f(dt);
  if (!calm) clayBoil.value = Math.floor(clock * 5) % 4 * .011; // surface shifts five times a second
  if (view.scene === FS) { if (mode === 'map' || mode === 'credits') return; field(dt); fieldCam(dt); tickGuide(); qolTick(dt); if ((frame = (frame + 1) % 4) === 0) drawMini(); } else { battleCam(dt); if (B) for (const u of [...B.team, ...B.foes]) if (u.m.visible) u.m.tick(pose(), dt, u.hp <= 0 ? 'down' : u.mode); }
  bitsTick(dt);
}
function draw() { if (mode !== 'map' && mode !== 'credits') R3.render(view.scene, view.cam); }
let prev = 0; function loop(t) { if (prev) watchSpeed(t - prev); const dt = Math.min(.05, (t - prev) / 1000 || 0); prev = t; step(dt); draw(); requestAnimationFrame(loop); }

async function title(d) {
  mode = 'title'; let saves, last, hotd = d && d.v === 1 ? d : null;
  const look = () => { saves = [0, 1, 2].map(readSave); last = hotd || saves.filter(Boolean).sort((a, b) => (b.at || 0) - (a.at || 0))[0]; }; look(); S = fresh(); if (last) { S.opts = revive(last).opts; if (last.flags.mort) S.team = ['wick', 'oona', 'mort']; else if (last.flags.oona) S.team = ['wick', 'oona', 'tolliver'].filter(k => k === 'wick' || last.flags[k]); } shareOpts(S);
  load('town', ...S.pos); camAt.set(12.6, 2, 14.4); applyOpts(); camSize = camWant = innerWidth < innerHeight ? 8 : 6.6; $('hud').hidden = true; $('title').hidden = false;
  const row = s => { const keep = S; S = revive(s); const pc = completion(); S = keep; return `Level ${s.lvl}, ${AREAS[s.area].name}, ${pc}%` + (s.ng ? ' (NG+)' : ''); }, when = s => [played(s) + ' played', s.at && 'saved ' + ago(s.at)].filter(Boolean).join(', ') + '.', slots = () => saves.map((s, n) => ({ label: 'Slot ' + (n + 1), note: s ? row(s) : 'Empty', tip: s ? when(s) : ' ' }));
  const free = async n => { if (!saves[n]) return true; const ok = await choose({ title: 'Replace slot ' + (n + 1) + '?', text: ['That saved game will be replaced.', 'You can still bring it back from the Load game page, until you replace or delete another.'], items: [{ label: 'Keep it' }, { label: 'Replace it' }] }) === 1; if (ok) stash(n); return ok; }, into = (t, o) => choose({ title: t, cancel: true, items: slots(), ...o });
  for (; ;) {
    const items = [...(last ? [{ label: 'Continue', note: row(last) }] : []), { label: 'New game' }, { label: 'Load game' }, ...(saves.some(s => s && s.flags.fin) ? [{ label: 'New Game Plus' }] : []), { label: 'Options' }, { label: 'Patch notes' }, { label: 'How to play' }, ...(LIB ? [{ label: 'Back to library' }] : [])], i = await choose({ place: 'start', items }), w = items[i].label; Snd.init(); closeAll = false; let go = null;
    if (w === 'Back to library') lib('exit'); if (w === 'How to play') await help(); if (w === 'Patch notes') await patchNotes(); if (w === 'Options') { await options(); camSize = camWant = innerWidth < innerHeight ? 8 : 6.6; } if (w === 'Continue') go = revive(last);
    if (w === 'Load game') for (; !go;) {
      const old = readBack(), n = await into('Load game', { items: [...slots().map((x, n) => ({ ...x, off: !saves[n] && 'Nothing here yet.' })), { label: 'Load a save code', tip: 'A code copied from another copy of the game.' }, ...(old ? [{ label: 'Bring back a lost save', note: row(old), tip: 'The last save you replaced or deleted. ' + when(old) }] : [])] }); if (n < 0) break;
      if (n === 3) { const c = await codePanel(true); if (!c) continue; const k = await into('Put it in which slot?', { text: `Level ${c.lvl}, ${AREAS[c.area].name}.` }); if (k >= 0 && await free(k)) { go = c; go.slot = k; go.time = go.time || 1; } continue; }
      if (n === 4) { const k = await into('Bring it back to which slot?'); if (k < 0) continue; if (saves[k] && await choose({ title: 'Replace slot ' + (k + 1) + '?', text: 'The two saves will change places.', items: [{ label: 'Keep it' }, { label: 'Replace it' }] }) !== 1) continue; const now = saves[k]; if (writeSlot(k, { ...old, at: Date.now() })) { try { if (now) localStorage.setItem(BACK, JSON.stringify(now)); else localStorage.removeItem(BACK); } catch (e) { } toast('It is back, in slot ' + (k + 1) + '.', true); } else cannotSave(true); hotd = null; look(); continue; }
      const c = await choose({ title: 'Slot ' + (n + 1), text: [row(saves[n]) + '.', when(saves[n])], cancel: true, items: [{ label: 'Play' }, { label: 'Copy to another slot' }, { label: 'Delete' }] });
      if (c === 0) go = revive(saves[n]);
      if (c === 1) { const k = await into('Copy to which slot?', { items: slots().map((x, m) => ({ ...x, off: m === n && 'That is the one you are copying.' })) }); if (k >= 0 && await free(k)) { toast(writeSlot(k, saves[n]) ? 'Copied to slot ' + (k + 1) + '.' : 'This browser would not keep the copy.', true); look(); } }
      if (c === 2 && await choose({ title: 'Delete slot ' + (n + 1) + '?', text: 'You can bring it back from this page, until you replace or delete another.', items: [{ label: 'Keep it' }, { label: 'Delete it' }] }) === 1) { stash(n); try { localStorage.removeItem(STORE[n]); } catch (e) { } hotd = null; look(); toast('Slot ' + (n + 1) + ' is empty.', true); }
    }
    if (w === 'New Game Plus') { const from = saves.filter(s => s && s.flags.fin), k = from.length > 1 ? await choose({ title: 'Which finished game?', cancel: true, items: from.map(s => ({ label: 'Slot ' + (s.slot + 1), note: row(s) })) }) : 0; if (k >= 0) { const o = revive(from[k]), ok = await choose({ title: 'New Game Plus', text: ['The story starts again with tougher foes and better rewards.', 'You keep your level, charms, items, coins, fish, socks and badges. This replaces slot ' + (o.slot + 1) + '.'], items: [{ label: 'Once more, with feeling' }, { label: 'Not yet' }] }); if (ok === 0) { stash(o.slot); go = fresh(); for (const f of ['lvl', 'xp', 'coins', 'maxGlow', 'boost', 'bag', 'charms', 'worn', 'pantry', 'seen', 'fish', 'badges', 'socks', 'stats', 'opts', 'time', 'slot', 'tickets', 'hats', 'hat', 'dyes', 'dye', 'whack', 'encore', 'tool', 'furn', 'stair', 'cookedKinds', 'seenPlaces', 'bests', 'bells', 'signs']) go[f] = o[f]; go.glow = go.maxGlow; go.ng = o.ng + 1; go.bag.geraldTmp = 0; go.bag.gerald = 0; go.flags = { taught: 1, w1: o.flags.w1, w2: o.flags.w2, sockTier: o.flags.sockTier, sockJob: o.flags.sockJob, fishDone: o.flags.fishDone }; } } }
    if (w === 'New game') { const n = saves.some(Boolean) ? await into('New game: which slot?', { at: Math.max(0, saves.findIndex(s => !s)) }) : 0; if (n >= 0 && await free(n)) { const k = await choose({ title: 'How do you like your battles?', text: 'You can change this at any time.', at: 1, items: [{ label: 'Cosy', note: 'Gentle foes, relaxed timing' }, { label: 'Classic', note: 'As intended' }, { label: 'Spicy', note: 'Tough foes, more XP' }] }); go = fresh(); go.slot = n; go.opts = { ...S.opts, diff: k, time: k ? 0 : 1, day: true }; } }
    if (!go) continue; const isNew = !go.time || (go.ng && !go.flags.pim);
    lib('back', { show: false }); await iris(false); $('title').hidden = true; S = shareOpts(go); if (isNew) S.hp.wick = stat('wick', 'hp'); applyOpts(); camSize = camWant; load(S.area, ...S.pos); mode = 'field'; $('hud').hidden = false; Snd.play(AREAS[S.area].music); hud(); await iris(true); if (isNew) run(intro); else toast('Welcome back. ' + goal() + '.'); return;
  }
}
/* touch controls */
{
  const pad = $('pad'), nub = $('nub'); let id = null; const mv = e => { const r = pad.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2); const l = Math.max(1, Math.hypot(x, y)); joy.x = x / l; joy.y = y / l; joy.far = Math.hypot(x, y) > 1.25; nub.style.transform = `translate(${joy.x * 34}px,${joy.y * 34}px)`; };
  joyDrop = () => { id = null; joy.x = joy.y = 0; joy.far = false; nub.style.transform = ''; };
  pad.addEventListener('pointerdown', e => { id = e.pointerId; pad.setPointerCapture(id); mv(e); }); pad.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(n, joyDrop); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.pointerId === id) joyDrop(); }); addEventListener('touchend', e => { if (!e.touches.length) joyDrop(); });
  for (const [b, a] of [['btnA', 'ok'], ['btnB', 'jump'], ['btnM', 'menu']]) $(b).addEventListener('pointerdown', e => { e.preventDefault(); press(a); if (a === 'jump') touchJump = true; }); for (const n of ['pointerup', 'pointercancel', 'pointerleave']) $('btnB').addEventListener(n, () => touchJump = false); for (const b of ['btnA', 'btnB', 'btnM']) $(b).addEventListener('contextmenu', e => e.preventDefault());
}
setQuality(small ? 1 : 0); portraits(); $('loading').remove();
const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => mode === 'title' ? null : S);
if (hot && hot.ready) hot.ready(title); else title(hot && hot.data);
requestAnimationFrame(loop);
