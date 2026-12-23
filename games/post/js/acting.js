'use strict';
/* Directing. When the story takes over, the picture narrows, the lamps go down, the party steps up beside Posy,
   whoever is speaking is lit and framed, everybody else turns to listen, and people act what they say. */
const Stage = { on: 0, bars: 0, dim: 0, dimTo: 0, z: 1, zTo: 1, shot: null, last: null, key: null, spot: [0, 0, 0], guests: 0 };
const D2 = (a, b, c, d) => Math.hypot(a - c, b - d);
/* people on a stage never quite turn their backs: everyone opens a little towards the picture */
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), cheat = a => { const d = wrap(Math.PI / 4 - a); return a + d * (Math.abs(d) > 1.2 ? .5 : .28); };
/* Posy steps round so that the two of them stand side by side in the picture, not one behind the other */
Stage.block = to => {
  const P = W.pl; if (!to || !to.e || W.walking || Stage.blocked === to.e || W.camOn) return; Stage.blocked = to.e; const dx = P.x - to.x, dz = P.z - to.z, d = Math.hypot(dx, dz), u = (dx - dz) * RT, v = -(dx + dz) * RT; if (d > 4.2 || d < .3 || Math.abs(to.y - P.y) > .4 || Math.abs(u) > 1.15 && v < 1 && v > -1.5) return; const r = 1.45 + ((to.e.s || 1) - 1) * 1.4;
  const ok = (x, z) => [[0, 0], [.3, 0], [-.3, 0], [0, .3], [0, -.3]].every(([a, b]) => Math.abs(W.hold(x + a, z + b) - P.y) < .12) && !W.cols.some(q => Math.abs(q.x - x) < q.a + .3 && Math.abs(q.z - z) < q.b + .3 && q.y < P.y + 1) && !W.ents.some(e => (e.t === 'npc' || e.t === 'exit') && e !== to.e && !e.gone && D2(e.X, e.Z, x, z) < .8);
  const c = [[r, -.35], [-r, -.35], [r, -.9], [-r, -.9], [r * 1.25, .1], [-r * 1.25, .1]].map(([a, b]) => { const [x, z] = flat(a, b); return [to.x + x, to.z + z]; }).filter(([x, z]) => { for (let k = 1; k < 5; k++) if (Math.abs(W.hold(lerp(P.x, x, k / 5), lerp(P.z, z, k / 5)) - P.y) > .12) return false; return ok(x, z); }).sort((a, b) => D2(a[0], a[1], P.x, P.z) - D2(b[0], b[1], P.x, P.z))[0]; if (c) walkPosy(c[0], c[1], 2.8).then(() => { if (Stage.on) { P.face = cheat(Math.atan2(to.x - P.x, to.z - P.z)); Stage.reframe && Stage.reframe(); } });
};
/* where a person is, whoever they are */
Stage.who = who => {
  if (!who || !W.pl) return null; if (who === 'Posy') { if (W.pl.o.visible !== false) return Stage.posy = Stage.posy && Stage.posy.p === W.pl ? Stage.posy : { p: W.pl, get x() { return this.p.x; }, get y() { return this.p.y; }, get z() { return this.p.z; }, get o() { return this.p.o; }, face(a) { if (!W.walking) this.p.face = a; } }; }
  const m = FACE[who], c = W.ents.filter(e => e.o && !e.gone && (e.name === who || e.t === 'npc' && m && e.m === m)), e = c.sort((a, b) => D2(a.X, a.Z, W.pl.x, W.pl.z) - D2(b.X, b.Z, W.pl.x, W.pl.z))[0]; if (e) return Stage.ent(e);
  const id = Object.keys(HEROES).find(k => HEROES[k].n === who || m && HEROES[k].m === m); if (!id || id === 'posy') return null; let f = W.tail.find(f => f.id === id); if (!f && D.have.includes(id) && !W.room.solo && Stage.on) f = Stage.guest(id); return f ? Stage.mate(f) : null;
};
Stage.ent = e => e.sg || (e.sg = { e, get x() { return e.X; }, get y() { return e.o ? e.o.position.y : e.Y; }, get z() { return e.Z; }, get o() { return e.o; }, face(a) { if (!e.to && e.t === 'npc' && !e.rigid) { if (e.f1 == null) e.f1 = e.f0; e.f0 = a; } } });
Stage.mate = f => f.sg || (f.sg = { f, get x() { return f.o.position.x; }, get y() { return f.o.position.y; }, get z() { return f.o.position.z; }, get o() { return f.o; }, face(a) { f.face = a; } });
/* friends who are not walking with you still come forward to say their piece */
Stage.guest = id => { const P = W.pl, o = model(heroModel(id)); o.position.set(P.x - Math.sin(P.face) * .5, P.y, P.z - Math.cos(P.face) * .5); W.root.add(o); const f = { o, w: 0, id, set: 1, guest: 1 }; W.tail.push(f); W.bits.puff(o.position.x, P.y + .2, o.position.z, '#ffffff', 5, 1.5); Stage.form(); return f; };
/* places beside and behind Posy where there is floor and nobody else */
Stage.form = () => {
  const P = W.pl; if (!P || W.room.solo) return; const s = Math.sin(P.face), c = Math.cos(P.face), used = []; const free = (x, z) => { for (const [a, b] of [[0, 0], [.28, 0], [-.28, 0], [0, .28], [0, -.28]]) if (Math.abs(W.hold(x + a, z + b) - P.y) > .12) return false; if (W.cols.some(q => Math.abs(q.x - x) < q.a + .32 && Math.abs(q.z - z) < q.b + .32 && q.y < P.y + 1)) return false; if (W.ents.some(e => (e.t === 'npc' || e.t === 'box') && !e.gone && D2(e.X, e.Z, x, z) < .85)) return false; return !used.some(u => D2(u[0], u[1], x, z) < .8); };
  for (const f of W.tail) { if (f.pinned) { used.push(f.spot); continue; } f.spot = null; const to = Stage.blocked && !Stage.blocked.gone ? Stage.blocked : null, best = [[-1.05, .3], [1.05, .3], [-1.75, .75], [1.75, .75], [-.65, 1.25], [.65, 1.25], [0, 1.5], [-1.5, 1.7], [1.5, 1.7], [0, 2.4], [-1.2, -.3], [1.2, -.3], [-2.2, .1], [2.2, .1], [-2.4, 1.3], [2.4, 1.3]].map(([r, b], i) => { const x = P.x + c * r - s * b, z = P.z - s * r - c * b; let k = i * .2; for (const q of [[P.x, P.z], ...(to ? [[to.X, to.Z]] : [])]) { const du = Math.abs((x - q[0]) - (z - q[1])) * RT, dv = -((x - q[0]) + (z - q[1])) * RT; if (du < .85 && dv < .2 && dv > -2.6) k += 4; else if (du < .66 && dv < 2.4) k += 2.8; } for (const u of used) { const du = Math.abs((x - u[0]) - (z - u[1])) * RT, dv = Math.abs((x - u[0]) + (z - u[1])) * RT; if (du < .6 && dv < 1.8) k += 1.6; } return [x, z, k]; }).sort((a, b) => a[2] - b[2]).find(([x, z]) => free(x, z)); if (best) { f.spot = [best[0], best[1]]; used.push(f.spot); } }
};

Stage.open = () => { if (Bot || Stage.bars || !Stage.on || Stage.chat) return; Stage.bars = 1; Stage.dimTo = .2; Stage.form(); };
/* wraps anything the story does */
Stage.play = async (fn, chat) => {
  if (Bot) return fn(); Stage.on++; if (Stage.on === 1) { Stage.gone = null; Stage.chat = !!chat; Stage.blocked = null; Stage.reframe = null; Stage.prev = null; Stage.key = null; Stage.shot = null; Stage.zTo = 1; Stage.z = Cam.size; }
  try { return await fn(); } finally { if (--Stage.on === 0) Stage.close(); }
};
Stage.close = () => {
  Stage.bars = 0; Stage.chat = false; Stage.dimTo = 0; Stage.shot = null; Stage.key = null; Stage.zTo = 1; if (!W.pl) return; Stage.end = 1.2; W.pl.o.userData.gest = null;
  for (const e of W.ents) if (e.f1 != null) { e.f0 = e.face != null && !e.to ? e.face : e.f1; e.f1 = null; } for (const f of [...W.tail]) { f.spot = null; f.pinned = 0; f.face = null; f.o.userData.gest = null; if (f.guest) { W.tail = W.tail.filter(q => q !== f); const o = f.o, x = o.position.x, z = o.position.z, R0 = W.root; tween(420, k => { o.position.x = lerp(x, W.pl.x, k); o.position.z = lerp(z, W.pl.z, k); o.scale.setScalar(Math.max(.01, 1 - k * k)); pose(o, W.t, 1); }, t => t).then(() => R0.remove(o)); } }
};
/* frame these points: across, up, and a little above the words */
Stage.frame = (pts, tight = .64, up = 1.55) => {
  const a = Cam.W / Cam.H, hh = (a >= 1.05 ? Cam.half : Cam.half * .92 / Math.max(a, .5)) / Opt.zoom, hw = hh * a; let u0 = 1e9, u1 = -1e9, s0 = 1e9, s1 = -1e9, ty = 0; for (const [x, y, z, h = up] of pts) { const u = (x - z) * RT, s = -(x + z) * RT * .545 + y * .838; u0 = Math.min(u0, u); u1 = Math.max(u1, u); s0 = Math.min(s0, s); s1 = Math.max(s1, s + h * .838); ty += y / pts.length; }
  const need = Math.max(((u1 - u0) / 2 + 1.25) / hw, ((s1 - s0) / 2 + .7) / (hh * .62)), z = clamp(need, tight, 1.15), cu = (u0 + u1) / 2, cs = (s0 + s1) / 2 - hh * z * (a < 1 ? .2 : .17), v = (cs - ty * .838) / .545; return { x: cu * RT - v * RT, y: ty, z: -cu * RT - v * RT, k: z };
};
const lively = (sg, k, d = 1.1) => { if (sg && sg.o) sg.o.userData.gest = { k, d }; };
/* a line is about to be spoken */
Stage.line = (who, text) => {
  if (Bot || !Stage.on || Mode !== 'field' || !W.pl) return; Stage.open(); const S = Stage.who(who), P = Stage.who('Posy'); if (!S) { Stage.key = null; Stage.zTo = Math.min(1.05, (Stage.shot ? Stage.shot.k : .9) * 1.08); return; }
  let to = Stage.prev && Stage.prev !== S && Stage.prev.o && Stage.prev.o.parent && Stage.prev.o.visible ? Stage.prev : S === P ? null : P; if (!to) { let bd = 7; for (const e of W.ents) if (e.t === 'npc' && e.o && !e.gone) { const d = D2(e.X, e.Z, S.x, S.z); if (d < bd) { bd = d; to = Stage.ent(e); } } } if (to && D2(to.x, to.z, S.x, S.z) > 11) to = null;
  Stage.block(S === P ? to : S); if (to) S.face(cheat(Math.atan2(to.x - S.x, to.z - S.z))); if (who !== Stage.name) Stage.prev = S; Stage.name = who; Stage.key = S;
  const turnTo = L => { if (!L || L === S || !L.o) return; const d = D2(L.x, L.z, S.x, S.z); if (d > .3 && d < 9) L.face(cheat(Math.atan2(S.x - L.x, S.z - L.z))); }; for (const e of W.ents) if (e.t === 'npc' && !e.gone && e.o && !e.off0) turnTo(Stage.ent(e)); W.tail.forEach(f => turnTo(Stage.mate(f))); if (S !== P) turnTo(P);
  const calm = /^\(/.test(text), caps = (text.match(/\b[A-Z]{3,}\b/g) || []).length, end = text.trim().slice(-1); lively(S, caps > 1 || caps && end === '!' ? 'shout' : end === '!' ? 'bang' : /^\.\.\./.test(text) || /\.\.\.$/.test(text) || /sorry|quiet|lonely|alone|forgot/i.test(text) ? 'sad' : end === '?' ? 'ask' : calm ? 'sly' : text.length > 90 ? 'tell' : text.length > 34 ? 'talk' : 'nod', Math.min(2.6, .9 + text.length / 60)); if (caps > 1 && !Stage.chat) shake(.12);
  Stage.reframe = () => { if (Stage.key !== S || W.camOn || !S.o) return; const near = to && D2(to.x, to.z, S.x, S.z) < (Cam.W < Cam.H ? 4.4 : 6.2), h = s => s.o && s.o.userData.tall || 1.55, q = [[S.x, S.y, S.z, h(S) * (S.e && S.e.s || 1)]]; if (near) q.push([to.x, to.y, to.z, h(to)]); const f = Stage.frame(q, Stage.chat ? .74 : near ? .52 : .5); if (near) { f.x = lerp(f.x, S.x, .18); f.z = lerp(f.z, S.z, .18); } Stage.shot = f; Stage.zTo = f.k; }; Stage.creep = 0; Stage.reframe();
};
/* the bars go up for fights, games and forms, and come back after */
Stage.sync = () => { if (Bot) return; const v = !!Stage.bars && Mode === 'field' && $('#mini').classList.contains('hide') && !$('#sheets').children.length; if (v !== Stage.seen) { Stage.seen = v; document.body.classList.toggle('scene', v); } };
/* turn a small moment into a proper scene */
Stage.scene = () => { if (Bot) return; Stage.chat = false; Stage.open(); };
/* every frame: lights, framing, and a slow creep in so that a held picture is never dead */
Stage.step = dt => {
  if (Bot) return; if (W.hung) for (const a of W.hung) { const over = (x, y, z, w, lo, hi) => { const u = ((a.x - a.z) - (x - z)) * RT, s = (-(a.x + a.z) * RT * .545 + a.y0 * .838) - (-(x + z) * RT * .545 + y * .838); return Math.abs(u) < w && s > lo && s < hi && a.x + a.z > x + z - 1; }, up = Stage.on && Stage.bars ? over(Cam.x, Cam.y, Cam.z, 5.2, -3.4, 3.4) : over(W.pl.x, W.pl.y, W.pl.z, 1.3, -1.1, 2.3); a.up = (a.up || 0) + ((up ? 1 : 0) - (a.up || 0)) * (1 - Math.exp(-dt * (up ? 5 : 2))); a.o.position.y = a.y0 + a.up * 6.5; } const S = Stage, U = W.scene.userData; S.dim += (S.dimTo - S.dim) * (1 - Math.exp(-dt * 4)); if (U.i0) { U.hemi.intensity = U.i0[0] * (1 - S.dim * .8); U.sun.intensity = U.i0[1] * (1 - S.dim); }
  const K = S.key && S.key.o ? S.key : null; if (K) { const k = 1 - Math.exp(-dt * 5); S.spot[0] += (K.x - S.spot[0]) * k; S.spot[1] += (K.y - S.spot[1]) * k; S.spot[2] += (K.z - S.spot[2]) * k; } S.kk = (S.kk || 0) + ((K && S.bars ? 1 : 0) - (S.kk || 0)) * (1 - Math.exp(-dt * 5)); if (S.kk > .01) Lite.slot(W.scene, 1, S.spot[0] + .9, S.spot[1] + 2.3, S.spot[2] + .9, 4.6, '#ffdcae', .75 * S.kk); else if (U.dyn && U.dyn[1]) U.dyn[1].k = 0;
  if (S.on || S.end > 0) { if (!S.on) S.end -= dt; S.creep = Math.min(1, (S.creep || 0) + dt * .07); const z = S.on ? S.zTo * (1 - S.creep * .06) : 1; S.z += (z - S.z) * (1 - Math.exp(-dt * (S.on ? 3.2 : 4))); if (!S.on && S.end <= 0) S.z = 1; if (Math.abs(Cam.size - S.z) > .0004) { Cam.size = S.z; Cam.fit(); } }
};
/* ---- what people do while they talk ---- */
const GEST = {
  shout: (m, e, q) => { const s = Math.sin(q * 26) * .22; m('armL', -2.5 + s, 0, -.35, e); m('armR', -2.5 - s, 0, .35, e); m('head', -.16 + Math.abs(s) * .3, 0, s * .3, e); m('body', -.06, 0, s * .12, e); },
  bang: (m, e, q) => { m('armR', -2.3 + Math.sin(q * 12) * .18, 0, .3, e); m('armL', .2, 0, -.5, e); m('head', -.12, .1, 0, e); m('body', -.05, .1, 0, e); },
  ask: (m, e, q) => { m('armL', -.7, 0, -.85, e); m('armR', -.7, 0, .85, e); m('head', -.05, 0, .2 * Math.sin(Math.min(1.5, q * 3)), e); },
  sad: (m, e, q) => { m('head', .36, Math.sin(q * 1.2) * .1, 0, e); m('body', .1, 0, 0, e); m('armL', -.12, 0, .02, e); m('armR', -.12, 0, -.02, e); },
  sly: (m, e, q) => { m('armR', -1.9, 0, -.5, e); m('head', .08, .32, .1, e); m('body', .08, .12, 0, e); },
  tell: (m, e, q) => { const s = Math.sin(q * 3.1), c = Math.sin(q * 2.3 + 1); m('armR', -.95 + s * .4, 0, .35 + c * .2, e); m('armL', -.6 + c * .4, 0, -.3 - s * .15, e); m('head', c * .06, s * .16, c * .05, e); m('body', .02, s * .07, 0, e); },
  talk: (m, e, q) => { const s = Math.sin(q * 3.6); m('armR', -.85 + s * .35, 0, .3, e); m('head', s * .05, s * .1, .04, e); },
  nod: (m, e, q) => { m('head', Math.abs(Math.sin(q * 5)) * .26, 0, 0, e); },
  no: (m, e, q) => { m('head', .04, Math.sin(q * 9) * .4, 0, e); },
  point: (m, e, q) => { m('armR', -1.55, 0, .02, e); m('head', 0, 0, 0, e); m('body', 0, .12, 0, e); },
  hold: (m, e, q) => { m('armR', -2.95, 0, .16, e); m('armL', -2.95, 0, -.16, e); m('head', -.34, 0, 0, e); m('body', -.06, 0, 0, e); },
  carry: (m, e, q) => { m('armR', -1.3, 0, -.18, e); m('armL', -1.3, 0, .18, e); },
  cheer: (m, e, q) => { const s = Math.sin(q * 13) * .25; m('armR', -2.8 + s, 0, .4, e); m('armL', -2.8 - s, 0, -.4, e); m('head', -.2, 0, s * .3, e); },
  bow: (m, e, q) => { m('body', .75, 0, 0, e); m('head', .5, 0, 0, e); m('armR', -.9, 0, -.3, e); },
  up: (m, e, q) => { m('head', -.52, Math.sin(q * 1.4) * .14, 0, e); m('body', -.05, 0, 0, e); },
  brace: (m, e, q) => { const s = Math.sin(q * 30) * .05; m('armR', -1.9, 0, -.5 + s, e); m('armL', -1.9, 0, .5 - s, e); m('head', .34, s, 0, e); m('body', .24, s, 0, e); },
  push: (m, e, q) => { m('armR', -1.5, 0, .05, e); m('armL', -1.5, 0, -.05, e); m('body', .32 + Math.sin(q * 8) * .06, 0, 0, e); m('head', .1, 0, 0, e); },
  hug: (m, e, q) => { m('armR', -1.35, 0, -.62, e); m('armL', -1.35, 0, .62, e); m('head', .18, .22, .1, e); m('body', .14, 0, 0, e); },
  write: (m, e, q) => { m('armR', -1.1 + Math.sin(q * 11) * .1, 0, -.25 + Math.sin(q * 7) * .12, e); m('head', .34, 0, 0, e); },
  sit: (m, e, q) => { m('legL', -1.5, 0, -.12, e); m('legR', -1.5, 0, .12, e); m('armL', -.6, 0, .1, e); m('armR', -.6, 0, -.1, e); },
  wave: (m, e, q) => { m('armR', -2.7, 0, .5 + Math.sin(q * 10) * .4, e); m('head', 0, 0, .1, e); }
};
{ const p0 = pose; pose = (g, t, w = 0, air = 0) => { p0(g, t, w, air); const G = g.userData.gest; if (!G || Bot) return; if (G.t0 == null) G.t0 = t; const q = t - G.t0; if (q < -.1 || G.d && q > G.d) { g.userData.gest = null; return; } const e = (G.d ? clamp(Math.min(q * 7, (G.d - q) * 6), 0, 1) : clamp(q * 7, 0, 1)) * (w > .3 && !/carry|push|hold/.test(G.k) ? .25 : 1), P = g.userData.parts; if (e <= 0) return; GEST[G.k]((n, x, y, z, k) => { const m = P[n]; if (!m) return; const r = m.userData.r; m.rotation.x += (r.x + x - m.rotation.x) * k; m.rotation.y += (r.y + y - m.rotation.y) * k; m.rotation.z += (r.z + z - m.rotation.z) * k; }, e, q); }; }
/* ---- stage business ---- */
const gest = (who, k, d = 1.2) => { if (Bot) return; const s = typeof who === 'string' ? Stage.who(who) : who.o && who.X != null ? Stage.ent(who) : who; lively(s, k, d); };
const everyone = (k, d) => { if (Bot) return; for (const s of [Stage.who('Posy'), ...W.tail.map(Stage.mate)]) lively(s, k, d); };
const settle = e => Bot || !e.to ? Promise.resolve() : new Promise(r => { const f = () => !e.to || e.gone || !W.ents.includes(e) ? r() : setTimeout(f, 40); f(); });
const camTo = (p, x = 0, z = 0, y = 0, k = .85, ms = 900) => { if (Bot) return Promise.resolve(); Stage.open(); const [a, b, c] = W.xy(p, x, z); W.camOn = true; Cam.tx = a; Cam.ty = b + .4 + y; Cam.tz = c; Stage.zTo = k; Stage.creep = 0; return wait(ms); };
const camFree = (ms = 350) => { W.camOn = false; if (Bot) return Promise.resolve(); const P = W.pl; Stage.shot = Stage.frame([[P.x, P.y, P.z]], .85); Stage.zTo = Stage.shot.k; return wait(ms); };
const quake = (ms, v = .3) => { if (Bot) return Promise.resolve(); return tween(ms, () => shake(v), t => t); };
/* something thrown or handed from one place to another */
const toss = async (o, a, b, h = 1.4, ms = 520, spin = 6) => { if (Bot) return o; if (!o.parent) W.root.add(o); await tween(ms, k => { o.position.set(lerp(a[0], b[0], k), lerp(a[1], b[1], k) + Math.sin(k * Math.PI) * h, lerp(a[2], b[2], k)); o.rotation.y = k * spin; o.rotation.x = k * spin * .4; }, t => t); o.rotation.x = 0; return o; };
const at = (sg, up = 1) => [sg.x, sg.y + up, sg.z];
/* a round shadow that grows under something falling */
// a hole broken in the floor: torn rim with cracks running out of it, the far wall of the pit, and the dark below
const pit = (x, y, z, r, i = 0) => {
  if (Bot) return; const n = 15, R = []; for (let k = 0; k < n; k++) R.push(.8 + Math.random() * .34);
  const poly = (f, spike) => { const s = new T3.Shape(); for (let k = 0; k <= n; k++) { const j = k % n, a = j / n * TAU, q = R[j] * f * (spike && j % 4 === 1 ? 1.75 : 1); if (spike && j % 4 === 1) { const b = .05; s.lineTo(Math.cos(a - b) * R[j] * f, Math.sin(a - b) * R[j] * f); s.lineTo(Math.cos(a) * q, Math.sin(a) * q); s.lineTo(Math.cos(a + b) * R[j] * f, Math.sin(a + b) * R[j] * f); } else k ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(q, 0); } return new T3.ShapeGeometry(s); };
  const g = new T3.Group(), put = (geo, c, dy, dv) => { const m = new T3.Mesh(geo, new T3.MeshBasicMaterial({ color: c })); m.rotation.x = -Math.PI / 2; m.position.set(dv * RT, dy, dv * RT); g.add(m); };
  put(poly(1.13, 1), 0x0b0a10, 0, 0); put(poly(1.06), 0x55606c, .006, -.03); put(poly(.97), 0x1b1c28, .012, 0); put(poly(.8), 0x030208, .018, .15);
  g.position.set(x, y + .03 + i * .026, z); g.scale.setScalar(.01); W.root.add(g); tween(260, k => g.scale.set(Math.max(.01, k * r), 1, Math.max(.01, k * r)), t => 1 - (1 - t) * (1 - t)); return g;
};
const doom = (x, y, z, r, ms) => { if (Bot) return; const m = new T3.Mesh(blobGeo, new T3.MeshBasicMaterial({ color: 0x080410, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, y + .04, z); W.root.add(m); tween(ms, k => { m.scale.setScalar(.3 + r * k * 3.2); m.material.opacity = .62 * k; }, t => t * t).then(() => { W.root.remove(m); m.material.dispose(); }); };
const flare = (x, y, z, c, r = 8, k = 3, ms = 900) => Lite.flash(W.scene, x, y, z, c, r, k, ms);
/* rings of light on the ground, for the big moments */
const ripple = (x, y, z, c, s = 5, n = 3) => { if (Bot) return; for (let i = 0; i < n; i++) setTimeout(() => { if (!W.root) return; const m = Spell.ring(c); m.position.set(x, y + .08, z); W.root.add(m); tween(900, k => { m.scale.setScalar(.3 + s * k); m.material.opacity = .8 * (1 - k); }, t => 1 - (1 - t) * (1 - t)).then(() => { m.parent && m.parent.remove(m); m.material.dispose(); }); }, i * 220); };
const column = (x, y, z, c, ms = 1400, r = 1.2) => { if (Bot) return; const b = beam(c, r, 9, .7); b.position.set(x, y + 9, z); const R0 = W.root; R0.add(b); tween(ms, k => { const s = Math.sin(Math.min(1, k * 1.15) * Math.PI) * r + .01; b.scale.set(s, 9, s); }, t => t).then(() => R0.remove(b)); };
/* ---- people come in from somewhere ---- */
{ const plain = actor; actor = (m, p, x, z, o = {}) => {
  const e = plain(m, p, x, z, o); if (Bot || !Stage.on || o.here || o.air || !e.o) return e; const X = e.X, Z = e.Z, Y = e.Y;
  if (/ghost|lamp|chime|toll$/.test(m) || o.rise) { e.o.scale.setScalar(.01); tween(520, k => { e.o.scale.setScalar(Math.max(.01, k) * (e.s || 1)); e.o.position.y = Y - (1 - k) * .9; }, t => 1 - (1 - t) ** 3); W.bits.puff(X, Y + .3, Z, '#dfe6ff', 8, 2); return e; }
  const q = W.pads[p < 0 ? W.pads.length + p : p], P = W.pl, c = []; for (const l of W.g.links) if (l.p === q || l.q === q) { const s = l.st + .5; c.push(l.hor ? [clamp(s, q.x + .6, q.x + q.w - .6), l.mid] : [l.mid, clamp(s, q.z + .6, q.z + q.d - .6)]); } if (W.th.sur === 'land') c.push([q.x + .5, clamp(Z, q.z + .6, q.z + q.d - .6)], [q.x + q.w - .5, clamp(Z, q.z + .6, q.z + q.d - .6)], [clamp(X, q.x + .6, q.x + q.w - .6), q.z + .5]);
  const ok = c.filter(([a, b]) => D2(a, b, P.x, P.z) > 1.7 && D2(a, b, X, Z) > 1 && !W.cols.some(k => Math.abs(k.x - a) < k.a + .2 && Math.abs(k.z - b) < k.b + .2)).sort((a, b) => D2(a[0], a[1], X, Z) - D2(b[0], b[1], X, Z))[0];
  if (!ok) { e.o.position.y = Y + 5; e.dropIn = 1; tween(420, k => { e.o.position.y = Y + 5 * (1 - k * k); }, t => t).then(() => { W.bits.puff(X, Y + .1, Z, '#ffffff', 8, 2); Snd.play('land'); }); return e; }
  e.X = ok[0]; e.Z = ok[1]; e.o.position.set(ok[0], Y, ok[1]); e.sp = Math.max(3.6, D2(ok[0], ok[1], X, Z) / .9); e.to = [X, Z]; e.col.x = e.X; e.col.z = e.Z; if (o.face != null) { const f = o.face; settle(e).then(() => { e.f0 = f; }); } return e;
}; }
/* ---- getting something, and showing it ---- */
Object.assign(MODELS, {
  g_tea: () => [['u', '#8fb8d0', 0, .15, 0, .36, .24, .36], ['c', '#fff6ea', 0, .255, 0, .37, .03, .37], ['c', '#7a4326', 0, .272, 0, .31, .01, .31], ['t', '#8fb8d0', .22, .16, 0, .17, .17, .5], ['c', '#fff6ea', 0, .015, 0, .52, .03, .52]],
  g_jar: o => [['c', o.c || '#f0b030', 0, .22, 0, .36, .4, .36], ['c', '#fff3e8', 0, .46, 0, .4, .1, .4], ['c', '#fff3e8', 0, .22, 0, .37, .14, .37]],
  g_soap: () => [['b', '#8fd0c0', 0, .14, 0, .5, .22, .34], ['s', '#dff6f0', .1, .3, .05, .16], ['s', '#dff6f0', -.08, .32, -.02, .11]],
  g_bang: () => [['c', '#ee4a2f', 0, .24, 0, .24, .46, .24], ['c', '#ffc845', 0, .4, 0, .25, .06, .25], ['C', '#3a2a22', .02, .56, 0, .03, .2, .03, 0, 0, -.4], ['S', '#ffe08a', .06, .66, 0, .1]],
  g_bag: () => [['s', '#c98d57', 0, .22, 0, .46, .44, .4], ['K', '#c98d57', 0, .48, 0, .28, .22, .28, Math.PI], ['T', '#ee4a2f', 0, .42, 0, .24, .24, .3, 1.57]],
  g_charm: () => [['c', '#ffc845', 0, .3, 0, .46, .08, .46, 1.57], ['c', '#ee4a2f', 0, .3, .03, .32, .08, .32, 1.57], ['f', '#ffc845', 0, .3, .08, .3, .3, .1], ['b', '#4d8a9a', -.1, .62, 0, .1, .34, .03, 0, 0, .35], ['b', '#4d8a9a', .1, .62, 0, .1, .34, .03, 0, 0, -.35]]
});
const GIFT = { coins: 'pursep', tea: 'g_tea', strong: 'g_tea', pot: 'g_tea', honey: 'g_jar', comb: 'g_jar', salts: ['g_jar', { c: '#b0a0f0' }], tonic: ['g_jar', { c: '#e08a4a' }], soap: 'g_soap', cracker: 'g_bang', snack: 'g_bag' };
Stage.gift = async (it, from) => {
  if (Bot || Mode !== 'field' || !W.pl) return; const g = it.startsWith('m:') ? it.slice(2) : it.startsWith('c:') ? 'o-' + it.slice(2) : GIFT[it] || 'g_bag', [m, v] = Array.isArray(g) ? g : [g], o = model(m, v), P = W.pl, S = from || (Stage.prev && Stage.prev.o && Stage.prev !== Stage.posy ? at(Stage.prev, 1) : [P.x, P.y + .5, P.z]), k = Stage.on ? 1 : .9; o.scale.setScalar(k); W.root.add(o); if (Stage.prev && Stage.prev !== Stage.posy && !from) lively(Stage.prev, 'point', .7);
  await toss(o, S, [P.x, P.y + 1.95, P.z], 1.1, 420, 4); P.o.userData.gest = { k: 'hold', d: 1.15 }; Snd.play('coin'); flare(P.x, P.y + 2.4, P.z, '#ffd98a', 4.5, 1.6, 800); W.bits.puff(P.x, P.y + 2.2, P.z, '#ffd34d', 9, 2.4, 'o'); tween(760, q => { o.position.set(P.x, P.y + 1.95 + Math.sin(q * Math.PI) * .16, P.z); o.rotation.y = q * 6; o.scale.setScalar(k * (q > .82 ? Math.max(.01, 1 - (q - .82) / .18) : 1)); }, t => t).then(() => o.parent && o.parent.remove(o)); await wait(520);
};

/* ---- things that can be moved about, unlike the scenery ---- */
KIND.thing = { make(e) { e.o = PROP[e.name] ? propM(e.name) : model(e.name, e.v); e.o.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); if (e.s) e.o.scale.setScalar(e.s); if (e.r) e.face = e.r; if (e.up) e.Y += e.up; const S = SOLID[e.name]; if (S && !e.thin) W.cols.push(e.col = { x: e.X, z: e.Z, a: S[0] * (e.s || 1), b: S[1] * (e.s || 1), y: e.Y, h: S[2] }); }, step() { } };
const thing = (p, x, z, name, o) => ({ t: 'thing', p, x, z, name, ...o });
const put0 = (name, p, x, z, o) => W.add({ t: 'thing', p, x, z, name, thin: 1, ...o });
/* slide a thing, and its solid part, to somewhere else on its pad */
const slide = (e, p, x, z, ms = 900) => { const [a, , c] = W.xy(p, x, z), x0 = e.X, z0 = e.Z, end = () => { e.X = a; e.Z = c; e.o.position.x = a; e.o.position.z = c; if (e.col) { e.col.x = a; e.col.z = c; } }; if (Bot) { end(); return Promise.resolve(); } return tween(ms, k => { e.o.position.x = lerp(x0, a, k); e.o.position.z = lerp(z0, c, k); if (Math.random() < .3) W.bits.puff(e.o.position.x, e.Y + .1, e.o.position.z, '#d8cbb8', 1, 1); }, t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t)).then(end); };
/* everybody is thrown clear of a point */
const fling = (list, cx, cz, ms = 900, r = 5) => { if (Bot) return Promise.resolve(); const l = list.filter(Boolean).map(s => { const o = s.o, a = Math.atan2(s.x - cx, s.z - cz) + (Math.random() - .5) * .5; if (s.p) W.fly = 1; return { o, x: o.position.x, y: o.position.y, z: o.position.z, a, d: r * (.7 + Math.random() * .6), s }; }); return tween(ms, k => { for (const q of l) { q.o.position.set(q.x + Math.sin(q.a) * q.d * k, q.y + Math.sin(k * Math.PI * .72) * 4.2, q.z + Math.cos(q.a) * q.d * k); q.o.rotation.x = -k * 7; } }, t => t); };
/* a friend goes and stands next to somebody */
const beside = (who, x, z) => { if (Bot) return Promise.resolve(); const s = Stage.who(who); if (!s) return Promise.resolve(); if (s.f) { s.f.spot = [x, z]; s.f.pinned = 1; return wait(Math.min(1400, D2(s.x, s.z, x, z) / 3.4 * 1000 + 120)); } return Promise.resolve(); };
/* carry on the same scene in another room of the level */
const stageTo = async ri => { await fade(true); W.build(W.lv, ri); W.spawn(); W.song = Score.room(W.lv.n, ri); W.walking = false; Stage.shot = null; Stage.prev = Stage.key = null; Stage.blocked = null; W.camOn = false; if (Bot) return fade(false); for (let i = 0; i < 3; i++) W.step(1 / 60); if (Stage.on) Stage.form(); for (const f of W.tail) if (f.spot) { f.set = 1; f.o.position.set(f.spot[0], W.pl.y, f.spot[1]); } Cam.snap(W.pl.x, W.pl.y * .9 + .4, W.pl.z); await fade(false); };
/* the light in a room, from full to nearly out */
const lights = (k = 0, ms = 500) => { Stage.dimTo = k; return Bot ? Promise.resolve() : wait(ms); };
const feathers = (x, y, z, n = 26, c = '#ffffff') => { if (Bot) return; const l = [...Array(n)].map(() => { const m = new T3.Mesh(SH.s, Bits.mat(c)); m.userData.q = [Math.random() * TAU, .6 + Math.random() * 2, Math.random(), 2 + Math.random() * 2]; W.root.add(m); return m; }), R0 = W.root; tween(2600, k => { for (const m of l) { const [a, r, p, h] = m.userData.q, e = 1 - (1 - k) ** 3; m.position.set(x + Math.sin(a) * r * e + Math.sin(k * 9 + a) * .25, y + h * Math.sin(Math.min(1, k * 1.6 + .05) * Math.PI * .62) * (1 - k * .8), z + Math.cos(a) * r * e); m.rotation.set(k * 6 + p * 6, a, k * 4); m.scale.set(.09, .02, .24).multiplyScalar(k > .85 ? (1 - k) / .15 + .001 : 1); } }, t => t).then(() => l.forEach(m => R0.remove(m))); };
/* a wall of water, or of anything else, from one side to the other */
const surge = async (dir, c = '#a0f0d0', ms = 900) => { if (Bot) return; const P = W.pl, l = [...Array(34)].map((_, i) => { const s = wisp(i % 3 ? c : '#ffffff', .9); W.root.add(s); return s; }), [dx, dz] = dir, R0 = W.root; Snd.play('splash'); await tween(ms, k => { l.forEach((s, i) => { const off = (i % 12 - 5.5) * .95, dd = -9 + k * 15 - Math.floor(i / 12) * .9; s.position.set(P.x + dx * dd - dz * off, P.y + .5 + Math.sin(i * 2.1 + k * 9) * .4 + (i % 3) * .3, P.z + dz * dd + dx * off); s.scale.setScalar(2.2 + (i % 4) * .4); }); }, t => t); l.forEach(s => { R0.remove(s); s.material.dispose(); }); };
/* the water in a room goes up or down */
const tide = (to, ms = 1800) => { const L = W.scene.userData.liq, y = L.position.y; if (Bot) { L.position.y = to; return Promise.resolve(); } return tween(ms, k => { L.position.y = lerp(y, to, k); }, t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t)); };
Object.assign(MODELS, {
  span: () => [['B', '#8a5f3c', 0, -.1, 0, 2.1, .16, .96], ...[-.7, -.23, .23, .7].map((x, i) => ['B', ['#a5744a', '#96683f', '#a87a4e', '#8f6239'][i], x, 0, 0, .44, .07, 1]), ...[-1, 1].flatMap(k => [['c', '#6b4a30', k, .34, 0, .1, .9, .1], ['C', '#c9a873', k, .7, 0, .05, 1, .05, 1.57]])],
  half: () => [['B', '#8a5a34', .4, .34, 0, 1.2, .14, .9, 0, 0, -.42], ['B', '#6d4426', .95, .28, .34, .14, .6, .14], ['B', '#6d4426', .95, .28, -.34, .14, .6, .14], ['B', '#c99a68', -.12, .55, 0, .05, .16, .84, 0, 0, -.42]],
  vine: () => [...[...Array(26)].map((_, i) => { const a = i * .62, r = .24; return ['s', i % 2 ? '#4c8f46' : '#5aa352', Math.cos(a) * r, i * .32, Math.sin(a) * r, .46 - i * .008, .5, .46 - i * .008]; }), ...[...Array(12)].map((_, i) => { const a = i * 2.2; return ['s', i % 2 ? '#7fc45a' : '#6fb552', Math.cos(a) * .62, .8 + i * .62, Math.sin(a) * .62, .62, .1, .34, 0, -a, .3]; }), ...[...Array(4)].map((_, i) => ['s', '#ff9ac0', Math.cos(i * 1.9) * .5, 2 + i * 1.7, Math.sin(i * 1.9) * .5, .3, .24, .3])],
  quillm: o => [['s', o.c || '#ee4a2f', .1, .8, 0, .28, 1.1, .06, 0, 0, -.16], ['C', '#fff3e8', .02, .5, 0, .04, 1.1, .04, 0, 0, -.12], ['k', '#241820', -.06, .06, 0, .07, .2, .07, Math.PI]],
  letq: () => [['b', '#fff6ea', 0, 0, 0, .24, .02, .17]],
  g_pole: () => [['C', '#ee4a2f', 0, 0, 0, .09, .5, .09, 0, 0, 1.2], ['C', '#fff3e8', .44, .17, 0, .09, .5, .09, 0, 0, 1.2], ['C', '#fff3e8', -.44, -.17, 0, .09, .5, .09, 0, 0, 1.2], ['s', '#ffc845', .74, .28, 0, .18]],
  henhouse: () => [['b', '#a8442f', 0, .55, 0, 1.7, .9, 1.3], ['b', '#fff3e8', 0, .4, .66, .4, .5, .04], ['b', '#5b3a28', 0, .36, .69, .28, .4, .03], ['b', '#7a4a30', 0, .06, 0, 1.9, .12, 1.5], ['b', '#6d4a3a', -.36, 1.16, 0, 1.06, .08, 1.5, 0, 0, .62], ['b', '#7d5644', .36, 1.16, 0, 1.06, .08, 1.5, 0, 0, -.62], ['b', '#8a5f42', 0, .1, 1, .34, .06, .7, .3], ['s', '#e0b850', .6, .16, .8, .5, .2, .4]]
});
SOLID.henhouse = [.95, .75, 1.2]; SOLID.span = [0, 0, 0];

/* gone through the door, not run off */
const vanish2 = e => { if (!e || e.gone) return; W.cols = W.cols.filter(c => c !== e.col); W.drop(e); };
