'use strict';
/* Turn-based battles. Every hit and every block can be timed. */
const FOES = {};
const Bt = { on: false, scene: null, b: null };
const G_HIT = [1, 1.3, 1.6], G_BLOCK = [1, .5, .15];
const HSLOT = [[-1.9, -2.3], [-3.3, -.7], [-.4, -3.9]], FSLOT = { 1: [[2.1, 1.5]], 2: [[1.2, 2.9], [3, .7]], 3: [[.7, 3.2], [2.2, 1.6], [3.7, 0]], 4: [[.4, 3.4], [1.7, 2], [3, .6], [3.4, 3]], 5: [[.1, 3.7], [1.3, 2.5], [2.5, 1.3], [3.7, .1], [3.3, 3.3]], 6: [[.1, 3.7], [1.3, 2.5], [2.5, 1.3], [3.7, .1], [3.3, 3.3], [1.9, 4.6]] };
const face2 = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
Bt.kick = k => { if (Bt.stir) Bt.stir.kick(k); };
Bt.init = () => { Bt.scene = stageScene(); Bt.bits = new Bits(Bt.scene); };
Bt.view = () => { const up = Cam.H > Cam.W * .95, low = Cam.H < 460; Bt.sz = up ? 1 : low ? .98 : Bt.big ? .98 : .93; [Bt.ox, Bt.oz] = low ? flat(1.15, 0) : [0, 0]; Bt.cs = Bt.cs || 1; Cam.size = Bt.sz * Bt.cs; Cam.fit(); Bt.by = .5 - Cam.hh / Bt.cs * (up ? .3 : low ? .13 : Bt.big ? .16 : .23) * 1.15; Bt.fx = null; Cam.snap(Bt.ox, Bt.by, Bt.oz); Bt.scene.userData.follow(0, 0, 0); };
/* lean in on the action, then ease back */
Bt.focus = (a, b, k = .7) => { if (Bot) return; if (!a) { Bt.fx = null; return; } const p = b ? [lerp(a.home[0], b.home[0], .6), lerp(a.home[1], b.home[1], .6)] : a.home; Bt.fx = { x: p[0] * .75, z: p[1] * .75, k }; };
const Hit = { t: 0 }; // a held breath on a good hit
const sparkTex = (() => { let t; return () => { if (t) return t; const n = 96, d = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { const x = (i % n + .5) / n * 2 - 1, y = (Math.floor(i / n) + .5) / n * 2 - 1, r = Math.hypot(x, y), a = Math.atan2(y, x), q = .16 + .84 * Math.pow(Math.abs(Math.cos(a * 4)), 7) * (.62 + .38 * Math.abs(Math.cos(a * 2))), v = clamp((q - r) / .09, 0, 1); d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 255; d[i * 4 + 3] = v * 255; } t = new T3.DataTexture(d, n, n, T3.RGBAFormat); t.magFilter = t.minFilter = T3.LinearFilter; t.needsUpdate = true; return t; }; })();
function burst(x, y, z, c = '#fff2b0', s = 2, ms = 230) { if (Bot) return; Lite.flash(Bt.scene, x, y + .4, z, c, 2.5 + s * 1.1, 1.1 + s * .35, ms * 1.4); const m = new T3.Sprite(new T3.SpriteMaterial({ map: sparkTex(), color: lin(c).multiplyScalar(2.2), transparent: true, depthTest: false, depthWrite: false })); m.position.set(x, y, z); m.material.rotation = Math.random() * 3; m.renderOrder = 8; Bt.scene.add(m); tween(ms, k => { m.scale.setScalar(s * (.35 + .9 * Math.sqrt(k))); m.material.opacity = 1 - k * k * k; }, t => t).then(() => { Bt.scene.remove(m); m.material.dispose(); }); }
const ringG = new T3.RingGeometry(.82, 1, 40), arcG = new T3.RingGeometry(.55, 1, 28, 1, -.5, 2.5);
function shock(x, z, c = '#fff3e8', s = 2.2, ms = 380) { if (Bot) return; const m = new T3.Mesh(ringG, new T3.MeshBasicMaterial({ color: lin(c).multiplyScalar(1.5), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, .06, z); Bt.scene.add(m); tween(ms, k => { m.scale.setScalar(.3 + s * k); m.material.opacity = .85 * (1 - k); }, t => 1 - (1 - t) * (1 - t)).then(() => { Bt.scene.remove(m); m.material.dispose(); }); }
function slash(t, c = '#ffffff', s = 1.2) { if (Bot) return; const m = new T3.Mesh(arcG, new T3.MeshBasicMaterial({ color: lin(c).multiplyScalar(2), transparent: true, side: T3.DoubleSide, depthTest: false, depthWrite: false })); m.position.set(t.o.position.x, headY(t) * .55, t.o.position.z); m.quaternion.copy(Cam.cam.quaternion); m.renderOrder = 7; const r0 = Math.random() * .6 + .3; Bt.scene.add(m); tween(190, k => { m.quaternion.copy(Cam.cam.quaternion); m.rotateZ(r0 + 1.8 - k * 3.4); m.scale.set(s * (.8 + k * .35), s * (.8 + k * .35), 1); m.material.opacity = 1 - k * k; }, t => t).then(() => { Bt.scene.remove(m); m.material.dispose(); }); }
/* foes arrive: small ones hop in, great ones land */
async function arrive(b) {
  if (Bot) return; const big = b.foes.filter(u => u.boss), js = b.foes.map((u, i) => { const [hx, hz] = u.home, [ox, oz] = flat(4.5, 1.5); u.sh.visible = u.o.visible = false; u.o.position.set(hx + ox, u.y, hz + oz); if (u.boss) u.o.position.set(hx, 14, hz); return wait(i * 110 + (u.boss ? 260 : 0)).then(() => { u.sh.visible = u.o.visible = true; return u.boss ? tween(420, k => { u.o.position.set(hx, u.y + 13 * (1 - k * k), hz); }, t => t).then(() => { Snd.play('boom'); shake(.7); shock(hx, hz, '#fff3e8', 4.5, 520); thump(Bt.bits, hx, 0, hz, 16); }) : tween(460, k => { u.air = 1; u.o.position.set(hx + ox * (1 - k), u.y + Math.abs(Math.sin(k * Math.PI * 2)) * .9, hz + oz * (1 - k)); }, t => t).then(() => { u.air = 0; Bt.bits.puff(hx, .1, hz, '#ffffff', 4, 1.6); }); }); });
  if (big.length) splash([...new Set(big.map(u => u.n.replace(/ [A-F]$/, '')))].slice(0, 2).join(' and ')); await Promise.all(js); if (big.length) await wait(620);
}
function splash(t) { const e = el('div', 'splash', `<b>${esc(t)}</b>`); $('#fight').append(e); setTimeout(() => e.remove(), 1500); }

async function fight(ids, o = {}) {
  if (typeof ids === 'string') ids = ids.split(' '); const song = Snd.now, boss = ids.some(i => FOES[i].boss); Snd.play('swing');
  const was = Mode; await Bt.clash(); await fade(true); show('#hud', false); show('#hint', false); let r;
  for (; ;) {
    Snd.song(o.song || (boss ? 'boss' : 'battle'), Score.fight(o.th || W.room.bth || W.room.th), true); Mode = 'battle'; Bt.cs = 1.3; Bt.big = boss; Bt.arena(o.th || W.room.bth || W.room.th, W.lv.n); Bt.view(); $('#team').innerHTML = ''; show('#fight'); refreshTouch(); Bt.gate = true;
    r = await battle(ids, o); if (r !== 'lose') break;
    Snd.song('sad', CUE.lost); if (Bot) { Bot.losses = (Bot.losses || []); Bot.losses.push(`L${W.lv.n} ${ids.join(' ')}`); healAll(); if (Bot.losses.filter(x => x === `L${W.lv.n} ${ids.join(' ')}`).length > 3) throw Error('Cannot win ' + ids); D.heroes.posy.l++; continue; }
    const c = await ask('', 'Everyone is down. The post must get through.', 'Rest and try that fight again', 'Go back to the map'); await fade(true); Bt.clear(); healAll(); if (c) { show('#fight', false); Cam.size = 1; Mode = was; Cam.fit(); Snd.song(song); throw LEAVE; }
  }
  await fade(true); Bt.clear(); show('#fight', false); Cam.size = 1; Cam.fit(); Mode = was; if (was === 'field') { show('#hud'); Cam.snap(W.pl.x, W.pl.y * .9 + .4, W.pl.z); } hudPurse(); Snd.song(song); refreshTouch(); if (was === 'field' && !Bot) { await wait(50); Cam.snap(Cam.tx, Cam.ty, Cam.tz); } void fade(false); await wait(120); return r;
}
Bt.clear = () => { const b = Bt.b; if (b) for (const u of [...b.team, ...b.all]) { Bt.scene.remove(u.o); Bt.scene.remove(u.sh); } Bt.b = null; $('#bossbar').dataset.n = ''; $('#bossbar').innerHTML = ''; $('#cmd').innerHTML = ''; $('#fx').innerHTML = ''; };

function mkFoe(id, slot, tier, o = {}) {
  const f = FOES[id]; if (!f) throw Error('No foe ' + id); const ex = expect(tier), gt = Math.max(0, gearAt(tier) - .5), A = 10 + 3.2 * ex + 3 * gt, Df = 8 + 2.6 * ex + 3 * gt, H = 26 + 11 * ex, late = clamp((tier - 5) / 8, 0, 1), x = f.dmg * H * lerp(1, 1.35, late);
  const u = { id, f, side: 1, n: o.n || f.n, hp: 0, st: {}, def: A * .5 * (f.def || 1), res: A * .5 * (f.res || 1), atk: (x + Math.sqrt(x * x + 4 * x * Df)) / 2, spd: f.spd || 8, r: f.r || .7, boss: f.boss, home: flat(...(o.pos || f.pos || slot)), v: {}, prio: f.prio || 0 };
  u.mhp = u.hp = Math.round(f.hits * A * .787 * (o.hp || 1) * lerp(1, f.boss || f.extra ? 2.15 : 1.4, late)); u.o = model(f.m, o.v || f.v); u.sc = f.sc || 1; u.o.scale.setScalar(u.sc); u.y = f.y || 0; stand(u); return u;
}
function mkHero(id, i) { const h = D.heroes[id], s = stats(id), u = { id, hero: id, side: 0, n: HEROES[id].n, hp: Math.min(maxHp(id), h.hp), mhp: maxHp(id), st: {}, r: .5, home: flat(...HSLOT[i]), i, ...s, v: {}, y: 0, sc: 1.08 }; if (u.hp <= 0) u.hp = 0; u.o = model(heroModel(id)); u.o.scale.setScalar(1.08); stand(u); if (u.hp <= 0) lay(u); return u; }
function stand(u) { u.x = u.home[0]; u.z = u.home[1]; u.o.position.set(u.x, u.y, u.z); u.o.rotation.set(0, u.side ? face2(flat(2, 1.6), flat(-2.4, -2.4)) : face2(flat(-2, -2), flat(2, 1.8)), 0); u.sh = blob(1.1 * (u.sc || 1) * (u.r > 1 ? 2.2 : 1)); u.sh.position.set(u.x, .02, u.z); Bt.scene.add(u.o, u.sh); }
const lay = u => { u.o.rotation.z = Math.PI / 2; u.o.position.y = .25; u.down = true; };
const rise = u => { u.o.rotation.z = 0; u.o.position.y = u.y; u.down = false; };
Bt.step = dt => { const b = Bt.b; Bt.t = (Bt.t || 0) + dt; const f = Bt.fx; { const k = 1 - Math.exp(-dt * 8); Bt.cs += ((f ? f.k : 1) - Bt.cs) * k; Cam.size = Bt.sz * Bt.cs; Cam.fit(); Cam.tx = (f ? f.x : 0) + Bt.ox; Cam.tz = (f ? f.z : 0) + Bt.oz; Cam.ty = f ? Bt.by * .72 : Bt.by; } if (!f) { Cam.tx += S_(Bt.t * .23) * .22; Cam.tz -= S_(Bt.t * .23) * .22; Cam.ty += S_(Bt.t * .31) * .07; } Bt.scene.userData.liq.material.uniforms.t.value = Bt.t; Bt.bits.step(dt); Bt.lights(b, dt); Lite.step(Bt.scene, dt); if (Bt.stir) Bt.stir.step(dt); for (const [h, s, q] of (Bt.root && Bt.root.userData.halos) || []) h.scale.setScalar(s * (.9 + .07 * S_(Bt.t * 9 + q) + .05 * S_(Bt.t * 23 + q * 2))); if (b) for (const u of [...b.team, ...b.foes]) if (!u.down) { pose(u.o, Bt.t * (u.st.doze ? .4 : 1) + (u.home[0] * 3), u.run || 0, u.air || 0); if (u.st.doze) u.o.rotation.z = Math.sin(Bt.t * 1.4) * .08; else if (!u.down) u.o.rotation.z = 0; u.sh.position.x = u.o.position.x; u.sh.position.z = u.o.position.z; } };

/* ---- on-screen helpers ---- */
const headY = u => u.y + (u.f && u.f.top ? u.f.top : 1.5) * (u.sc || 1);
const at2 = (u, k = .55) => toScreen(u.o.position.x, u.y + (headY(u) - u.y) * k, u.o.position.z);
function pop(u, text, cls = '') { if (Bot) return; const [x, y] = at2(u, .8), e = el('div', 'pop ' + cls, esc(text)); e.style.left = x + (Math.random() - .5) * 26 + 'px'; e.style.top = y + 'px'; $('#fx').append(e); setTimeout(() => e.remove(), 850); }
let msgT = 0; function msg(t, ms = 1100) { const m = $('#msg'); m.textContent = t || ''; show(m, !!t); clearTimeout(msgT); if (t && ms) msgT = setTimeout(() => show(m, false), ms + 900); return wait(ms); }
const winK = u => [1.75, 1, .62][Opt.timing] * ((u && u.hero && charmOf(u.hero).win) || 1) * (u && u.hero ? Growth.has(u.hero, 'sure') ? 1.22 : 1 : 1);
function ring(u, ms, { block, faint, who } = {}) {
  if (Bot) { const r = Math.random(); return Promise.resolve(r < Bot.skill * .5 ? 2 : r < Bot.skill ? 1 : 0); }
  return new Promise(res => {
    const [x, y] = Array.isArray(u) ? u : at2(u), e = el('div', 'ring' + (block ? ' block' : ''), '<i></i><em></em>'), i = e.firstChild, t0 = performance.now(), k = winK(who || u); e.style.left = x + 'px'; e.style.top = y + 'px'; if (faint) e.style.opacity = .13; $('#fx').append(e); let g = 0, pressed = false;
    const off = In.push(a => { if (a !== 'a' && a !== 'b' || pressed) return; const d = performance.now() - t0 - ms; if (d < -420) return; pressed = true; g = Math.abs(d) <= 58 * k ? 2 : Math.abs(d) <= 135 * k ? 1 : 0; e.classList.add('hit'); { const r = e.getBoundingClientRect(); strike(r.left + 50, r.top + 50, g); } });
    const f = () => { const t = performance.now() - t0, q = t / ms; if (!Array.isArray(u)) { const [a, b] = at2(u); e.style.left = a + 'px'; e.style.top = b + 'px'; } if (!pressed) i.style.transform = `scale(${q < 1 ? 1 + (1 - q) * 2.6 : 1 - Math.min(.35, (q - 1) * 1.5)})`; if (t < ms + 140 * Math.max(1, k) && !(pressed && t >= ms)) requestAnimationFrame(f); else { off(); setTimeout(() => e.remove(), pressed ? 200 : 0); res(g); } }; f();
  });
}
function holdBar(u, who) {
  if (Bot) return ring(u); return new Promise(res => { const [x, y] = at2(u), e = el('div', 'ring hold', '<em></em><i></i>'), i = e.lastChild; e.style.left = x + 'px'; e.style.top = y - 40 + 'px'; $('#fx').append(e); let t0 = 0, end = false; const lim = performance.now() + 4500, w = (winK(who) - 1) * .07; msg('Hold, then let go in the red', 0);
    const fin = g => { if (end) return; end = true; off(); In.onUp = null; e.remove(); msg(''); res(g); }, off = In.push(a => { if (a === 'a' && !t0) { t0 = performance.now(); Snd.play('low'); } }); In.onUp = a => { if (a === 'a' && t0) { const k = (performance.now() - t0) / 1250; fin(k >= .78 - w && k <= .95 + w ? 2 : k > .55 && k <= 1.06 ? 1 : 0); } };
    const f = () => { if (end) return; if (t0) { const k = (performance.now() - t0) / 1250; i.style.width = Math.min(100, k * 100) + '%'; if (k > 1.12) return fin(0); } else if (performance.now() > lim) return fin(0); requestAnimationFrame(f); }; f(); });
}

/* ---- the battle itself ---- */
async function battle(ids, o) {
  const tier = o.tier || W.lv.n, slots = FSLOT[Math.min(6, ids.length)], b = Bt.b = { o, tier, round: 0, over: null, struck: {}, off: {}, flags: {}, all: [], foes: [], team: [], xp: 0, coins: 0, drops: [] };
  b.team = (o.solo ? o.solo : D.team).map((id, i) => mkHero(id, i)); if (b.team.every(u => u.hp <= 0)) b.team.forEach(u => { u.hp = Math.ceil(u.mhp * .5); rise(u); });
  b.alive = s => (s ? b.foes : b.team).filter(u => u.hp > 0 && !u.away);
  b.add = (id, p = {}) => { const u = mkFoe(id, p.pos || [2, 2], tier, { hp: o.hp, ...p }); if (p.set) Object.assign(u, p.set); b.foes.push(u); b.all.push(u); Bt.bits.puff(u.o.position.x, .6, u.o.position.z, '#ffffff', 8, 2.5); return u; };
  b.has = id => b.foes.find(u => u.id === id && u.hp > 0); b.say = async (n, t) => { show('#cmd', false); await say(n, t); show('#cmd'); }; b.msg = msg; b.end = r => { b.over = r; };
  ids.forEach((id, i) => { const u = mkFoe(id, slots[i], tier, { hp: o.hp }); b.foes.push(u); b.all.push(u); }); const cnt = {}; b.foes.forEach(u => { if (ids.filter(i => i === u.id).length > 1) { cnt[u.id] = (cnt[u.id] || 0) + 1; u.n += ' ' + 'ABCDEF'[cnt[u.id] - 1]; } });
  panel(b); await Bt.raise(b); await arrive(b); await wait(160); for (const u of [...b.foes]) if (u.f.start) await u.f.start(b, u); if (o.intro) await o.intro(b);
  if (o.first) { await msg('First strike', 700); for (const u of b.alive(1)) await hurt(b, u, u.mhp * (u.boss ? .04 : .3)); Snd.play('hit'); }
  while (!b.over) {
    b.round++; if (Bot && b.round > 90) throw Error('Endless battle ' + ids); if (Bot) Bot.rounds = Math.max(Bot.rounds || 0, b.round);
    for (const u of [...b.foes]) if (u.hp > 0 && u.f.round && !b.over) await u.f.round(b, u);
    const q = [...b.alive(0).map(u => [u, u.spd + Math.random() * 5]), ...b.alive(1).filter(u => !u.f.still).map(u => [u, u.spd + Math.random() * 5 - (o.first && b.round === 1 ? 99 : 0)])].sort((a, c) => c[1] - a[1]).map(a => a[0]);
    for (const u of q) { if (check(b)) break; if (u.hp <= 0 || u.away || u.gone) continue; await turnOf(b, u); if (check(b)) break; }
  }
  $('#cmd').innerHTML = '';
  for (const u of b.team) { const h = D.heroes[u.hero]; if (h) h.hp = u.hp; }
  if (b.over === 'win') { for (const id of D.have) D.heroes[id].hp = Math.max(1, D.heroes[id].hp > 900 ? maxHp(id) : D.heroes[id].hp); await spoils(b); } else if (b.over === 'left') for (const id of D.have) D.heroes[id].hp = Math.max(1, D.heroes[id].hp);
  return b.over;
}
function check(b) { if (b.over) return true; if (!b.alive(0).length && !b.team.some(u => u.away && u.hp > 0)) { b.over = 'lose'; Snd.play('lose'); } else if (!b.foes.some(u => u.hp > 0 && !u.f.extra)) b.over = 'win'; return !!b.over; }
const bossStrip = (u, n) => `<div class="strip" style="--n:${n};--art:url(${stampOf(u.f.m, u.f.v)})" role="img"><b>${esc(u.n)}</b><u><i></i><s></s></u></div>`;
function panel(b) {
  if (Bot) return; const B = b.foes.filter(u => u.boss && u.hp > 0 && !u.hid && !u.f.extra).slice(0, 2), bb = $('#bossbar'), id = B.map(u => u.n).join(); if (id !== bb.dataset.n) { bb.dataset.n = id; const n = Math.max(3, Math.min(B.length > 1 ? 5 : 9, Math.floor((Math.min(innerWidth, 760) - (innerWidth > 620 ? 210 : 26) * B.length) / B.length / (Cam.H < 460 ? 34 : innerWidth > 620 ? 46 : 39)))); bb.innerHTML = B.map(u => bossStrip(u, n)).join(''); } show(bb, !!B.length); $('#msg').classList.toggle('under', !!B.length);
  B.forEach((u, i) => { const d = bb.children[i], w = clamp(u.hp / u.mhp * 100, 0, 100); d.querySelector('s').style.clipPath = `inset(0 0 0 ${w}%)`; d.setAttribute('aria-label', `${u.n}, ${Math.ceil(w)}% of strength left`); });
  const bar = (v, m) => `<span class="bar"><i style="width:${clamp(v / m * 100, 0, 100)}%"></i></span>`, NM = { stamp: 'stamped', ink: 'inked', daze: 'dazzled', doze: 'asleep', burn: 'burning', up: 'attack up', weak: 'attack down', guard: 'guarding', sender: 'ready to return' };
  $('#team').innerHTML = b.team.map(u => { const st = Object.keys(u.st).filter(k => u.st[k]).map(k => NM[k]).filter(Boolean).join(', '); return `<div class="hp${b.now === u ? ' now' : ''}${u.hp <= 0 || u.away ? ' out' : ''}${u.hp < u.mhp * .3 ? ' low' : ''}"><img alt="" src="${faceOf(heroModel(u.hero))}"><span>${u.n}</span><span class="hpn num">${Math.max(0, Math.round(u.hp))}<small> of ${u.mhp}</small></span>${bar(u.hp, u.mhp)}<div class="st">${u.away ? 'standing back' : u.hp <= 0 ? 'down' : st}</div></div>`; }).join('') + `<div id="pool"><div>Breath <span class="num">${Math.floor(D.bp)}</span>${bar(D.bp, maxBp())}</div>${D.flags.duo ? `<div${D.chor >= 100 ? ' class="full"' : ''}>${D.chor >= 100 ? 'Chorus ready' : 'Chorus'}${bar(D.chor, 100)}</div>` : ''}</div>`;
}
/* a perfect hit leaves its postmark where the strip was torn */
function markStrip(b, t) { const B = b.foes.filter(u => u.boss && u.hp > 0 && !u.hid && !u.f.extra).slice(0, 2), i = B.indexOf(t), d = $('#bossbar').children[i]; if (i < 0 || !d) return; const u = d.querySelector('u'), p = el('span', 'pm', postmark(W.lv.name, W.lv.n < 38 ? W.lv.n : '+', false).replace('0 0 200 100', '0 0 100 100')); p.style.left = clamp(t.hp / t.mhp * 100 + 5, 6, 96) + '%'; p.style.transform = `rotate(${(t.v.pm = (t.v.pm || 0) + 47) % 60 - 30}deg)`; for (const q of u.querySelectorAll('.pm')) if (Math.abs(parseFloat(q.style.left) - parseFloat(p.style.left)) * u.clientWidth < 4200) q.remove(); u.append(p); }
const chor = (u, n) => { if (D.flags.duo) D.chor = clamp(D.chor + n * (u && u.hero && charmOf(u.hero) === CHARM.knot ? 1.5 : 1), 0, 100); };

async function turnOf(b, u) {
  b.now = u; const s = u.st; if (s.guard) s.guard = 0; if (u.hero && charmOf(u.hero) === CHARM.pocket) heal(b, u, u.mhp * .05); panel(b);
  if (s.burn) { s.burn--; await hurt(b, u, u.mhp * (u.boss ? .015 : .05), null, { quiet: 1 }); if (u.hp <= 0) return; }
  if (s.doze) { s.doze--; await msg(`${u.n} is asleep.`, 650); tickSt(u); return; } if (s.stamp) { s.stamp = 0; await msg(`${u.n} is stamped and loses a turn.`, 800); tickSt(u); return; }
  if (u.side) { if (u.f.act) await u.f.act(b, u); else await foeTurn(b, u); } else await heroTurn(b, u); tickSt(u); b.now = null; panel(b);
}
const tickSt = u => { for (const k of ['ink', 'daze', 'up', 'weak']) if (u.st[k] > 0) u.st[k]--; };
const calc = (a, d, pw) => pw * a * a / (a + d) * (.94 + Math.random() * .12);
const atkK = u => (u.st.up ? 1.3 : 1) * (u.st.weak ? .7 : 1);
async function hurt(b, t, d, src, i = {}) {
  if (t.hp <= 0) return 0; if (t.f && t.f.hurt) d = t.f.hurt(b, t, d, src, i); d = Math.max(0, Math.round(d)); t.hp = Math.max(0, t.hp - d); if (d && t.st.doze) t.st.doze = 0;
  pop(t, d || (i.no || 'no harm'), i.g === 2 ? 'good' : d ? (t.side ? '' : 'bad') : 'word'); if (d) { Bt.bits.puff(t.o.position.x, headY(t) * .55, t.o.position.z, i.c || '#fff3e8', i.g === 2 ? 14 : 6, 3.4, i.g === 2 ? 'o' : 's'); flash(t, src); if (!i.quiet) { burst(t.o.position.x, headY(t) * .55, t.o.position.z, t.side ? (i.g === 2 ? '#ffd34d' : '#fff6e0') : '#ff8a6a', (i.g === 2 ? 2.7 : 1.7) * (t.r > 1 ? 1.4 : 1)); if (i.g === 2) { Bt.kick(.75); Hit.t = .085; shock(t.o.position.x, t.o.position.z, '#ffd34d', 2.4); shake(.22); } } }
  if (t.hero) { chor(t, 4); D.heroes[t.hero].hp = t.hp; } panel(b); if (d && i.g === 2 && t.boss && !Bot) markStrip(b, t); if (t.hp <= 0) await fallen(b, t); return d;
}
function flash(t, src) { if (Bot) return; tint(t.o, MatW); setTimeout(() => tint(t.o), 70); const s = t.sc || 1, x = t.o.position.x, z = t.o.position.z, home = Math.hypot(x - t.home[0], z - t.home[1]) < .05, a = src ? Math.atan2(x - src.o.position.x, z - src.o.position.z) : 0; tween(230, k => { const q = Math.sin(k * Math.PI); if (home && src && t.hp > 0) { t.o.position.x = x + Math.sin(a) * q * .28; t.o.position.z = z + Math.cos(a) * q * .28; } t.o.scale.set(s * (1 + q * .12), s * (1 - q * .14), s * (1 + q * .12)); }, k => k); }
async function fallen(b, t) {
  if (t.side) { if (t.f.die && await t.f.die(b, t)) { if (t.hp <= 0) t.hp = 1; return; } Snd.play(t.boss ? 'boom' : 'ko'); Bt.kick(t.boss ? 1 : .8); if (t.boss) shake(.5); for (let i = 0; i < (t.boss ? 3 : 1); i++) { Bt.bits.puff(t.o.position.x, headY(t) * .5, t.o.position.z, '#fff3e8', t.boss ? 14 : 10, t.boss ? 5 : 3); if (t.boss) await wait(130); } if (t.boss && !Bot) { Hit.t = .3; await wait(260); } Bt.scene.remove(t.sh); mailAway(t.o, Bt.scene, Bt.bits, t.boss ? 1.9 : 1); t.gone = true; b.foes = b.foes.filter(u => u !== t); if (!t.f.noxp) { const n = need(Math.round(expect(b.tier))) * .5; b.xp += n / (t.boss ? 2 : 13) * (t.f.xp || 1); b.coins += (2 + b.tier * .7) * (t.boss ? 5 : 1); if (!t.boss && Math.random() < .22) b.drops.push(pick(['tea', 'tea', 'honey', 'soap', b.tier > 12 ? 'cracker' : 'tea'])); } } else { t.st = {}; lay(t); Snd.play('lose'); await msg(`${t.n} is down.`, 700); }
}
function heal(b, u, n) { if (u.hp <= 0) return; n = Math.round(Math.min(n, u.mhp - u.hp)); if (n <= 0) return; if (n > u.mhp * .06) Spell.heal(u); u.hp += n; pop(u, '+' + n, 'heal'); if (u.hero) D.heroes[u.hero].hp = u.hp; panel(b); }
function status(b, t, st, g, src) { // returns true if it stuck
  if (!st || t.hp <= 0) return; if (t.hero) { if (['up'].includes(st)) { t.st.up = 4; pop(t, 'attack up', 'word'); return; } const c = charmOf(t.hero); if (g > 0 || st === 'ink' && c === CHARM.boots || st === 'stamp' && c === CHARM.thimble) return; t.st[st] = { ink: 3, daze: 3, doze: 2, burn: 3, weak: 4, stamp: 1 }[st]; pop(t, { ink: 'inked', daze: 'dazzled', doze: 'sleepy', burn: 'burning', weak: 'attack down', stamp: 'stamped' }[st], 'word'); Snd.play('debuff'); return true; }
  if (st === 'up') { t.st.up = 4; pop(t, 'attack up', 'word'); return true; } const ch = st === 'weak' ? 1 : (t.boss ? .3 : .75) * [.6, 1, 1.3][g]; if (Math.random() < ch) { t.st[st] = { doze: t.boss ? 1 : 2, weak: 4, stamp: 1, burn: 3 }[st]; pop(t, { doze: 'asleep', weak: 'attack down', stamp: 'stamped', burn: 'burning' }[st], 'word'); return true; }
}
/* movement: run up to a target, or send something flying */
async function runTo(u, t, ms) { const gap = (t.r || .6) + .55, dx = t.home[0] - u.home[0], dz = t.home[1] - u.home[1], d = Math.hypot(dx, dz) || 1, X = t.home[0] - dx / d * gap, Z = t.home[1] - dz / d * gap; u.run = 1; u.o.rotation.y = Math.atan2(dx, dz); Bt.focus(u, t); Bt.bits.puff(u.home[0], .1, u.home[1], '#ffffff', 3, 1.4); await tween(ms, k => { u.o.position.x = lerp(u.home[0], X, k); u.o.position.z = lerp(u.home[1], Z, k); u.o.position.y = u.y + Math.sin(k * Math.PI) * .25; }, t => t); u.run = 0; }
async function runBack(u) { Bt.focus(); u.o.userData.sw = null; u.o.userData.sw2 = 0; const x = u.o.position.x, z = u.o.position.z, r = u.side ? face2(flat(2, 1.6), flat(-2.4, -2.4)) : face2(flat(-2, -2), flat(2, 1.8)); if (u.hp <= 0) return; await tween(260, k => { u.o.position.x = lerp(x, u.home[0], k); u.o.position.z = lerp(z, u.home[1], k); u.o.position.y = u.y + Math.sin(k * Math.PI) * .35; }, t => t); u.o.rotation.y = r; u.o.position.y = u.y; }
async function windup(u, ms, cast) { const D0 = u.o.userData; D0.sw2 = cast ? 1 : 0; await tween(ms, k => { u.o.scale.setScalar(u.sc * (1 + Math.sin(k * Math.PI) * .08)); u.o.position.y = u.y + Math.sin(k * Math.PI) * (cast ? .62 : .42); D0.sw = k < .7 ? -2.5 * Math.min(1, k / .5) : cast ? -2.5 : lerp(-2.5, .9, (k - .7) / .3); }, t => t); if (cast) setTimeout(() => { if (D0.sw2) { D0.sw = null; D0.sw2 = 0; } }, 260); else setTimeout(() => { D0.sw = null; }, 200); }
function shoot(u, t, ms, c = '#ffc845', sh = 'o', s = .4) { if (Bot) return Promise.resolve(); const m = new T3.Mesh(SH[sh], Bits.mat(c)), a = u.o.position, y0 = headY(u) * .6, y1 = headY(t) * .5; m.scale.setScalar(s); Bt.scene.add(m); const x0 = a.x, z0 = a.z, x1 = t.home[0], z1 = t.home[1]; return tween(ms, k => { m.position.set(lerp(x0, x1, k), lerp(y0, y1, k) + Math.sin(k * Math.PI) * .9, lerp(z0, z1, k)); m.rotation.x += .3; m.rotation.y += .2; }, t => t).then(() => Bt.scene.remove(m)); }

/* a foe's blow, which the player can block */
async function foeHit(b, u, t, m = {}) {
  if (!t || t.hp <= 0) return 0; if (m.n) msg(m.n, 0); const ms = m.ms || 660, shot = m.k === 'shot', faint = t.st.daze || b.off.memory; let g; Snd.play('swing');
  const go = shot ? (async () => { Bt.focus(t, u, .92); await windup(u, ms * .4, 1); await shoot(u, t, ms * .6, m.c || '#4b55a0', m.sh || 's', m.s || .36); })() : (async () => { await runTo(u, t, ms * .62); await windup(u, ms * .38); })(); [g] = await Promise.all([ring(t, ms, { block: true, faint }), go]); if (b.off.shelter) g = 0;
  const d = calc(u.atk * atkK(u), m.mag ? t.res : t.def, m.pw || 1) * G_BLOCK[g] * (t.st.guard ? .5 : 1);
  if (t.st.sender) { t.st.sender = 0; pop(t, 'returned', 'word'); Snd.play('good'); await hurt(b, u, calc(t.atk, u.def, 1.5) + d, t, { g: 2 }); } else { Snd.play(g ? 'block' : 'hurt'); if (g) { pop(t, g === 2 ? 'perfect block' : 'blocked', 'word'); chor(t, g === 2 ? 11 : 6); if (charmOf(t.hero) === CHARM.feather) D.bp = Math.min(maxBp(), D.bp + 2); shock(t.o.position.x, t.o.position.z, g === 2 ? '#ffd34d' : '#a9d6cc', 1.7); } else shake(.26); if (!shot) slash(t, '#ffb0a0', 1); await hurt(b, t, d, u, { c: '#ff9d88' }); status(b, t, m.st, g); }
  if (!shot && u.hp > 0) await runBack(u); Bt.focus(); msg(''); return g;
}
async function foeAll(b, u, m = {}) {
  if (m.n) msg(m.n, 0); const ts = b.alive(0), ms = m.ms || 820, c = toScreen(...((p) => [p[0], .9, p[1]])(flat(-2, -2.2))); Snd.play(m.snd || 'wind'); const [g0] = await Promise.all([ring(c, ms, { block: true, faint: ts.some(t => t.st.daze) || b.off.memory, who: ts[0] }), windup(u, ms), Bot ? 0 : wait(ms * .42).then(() => { if (Bt.b) Spell.sweep(u.home, flat(-2.4, -2.9), m.c || '#ff8a5c', 7); })]), g = b.off.shelter ? 0 : g0; Snd.play(g ? 'block' : m.hit || 'hurt'); shake(g ? .15 : .4); Bt.kick(g ? .35 : .6); if (g) { const [x, z] = flat(-1.9, -2.3); shock(x, z, '#a9d6cc', 5, 420); }
  for (const t of ts) { Bt.bits.puff(t.o.position.x, .6, t.o.position.z, m.c || '#ff8a5c', 8, 3); if (t.st.sender) { t.st.sender = 0; await hurt(b, u, calc(t.atk, u.def, 1.4), t, { g: 2 }); continue; } hurt(b, t, calc(u.atk * atkK(u), m.mag ? t.res : t.def, m.pw || .7) * G_BLOCK[g] * (t.st.guard ? .5 : 1), u); status(b, t, m.st, g); if (g) chor(t, g * 3); } await wait(520); msg('');
}
const victim = b => { const a = b.alive(0); return a.length ? pick(a) : null; };
async function foeTurn(b, u) { const m = pick(u.f.moves); if (m.k === 'all') await foeAll(b, u, m); else if (m.k === 'heal') { const t = b.alive(1).sort((x, y) => x.hp / x.mhp - y.hp / y.mhp)[0]; msg(m.n, 0); await windup(u, 400); Snd.play('heal'); heal(b, t, t.mhp * (m.pw || .25)); await msg('', 300); } else if (m.k === 'up') { msg(m.n, 0); await windup(u, 400); u.st.up = 4; pop(u, 'attack up', 'word'); Snd.play('buff'); await wait(500); msg(''); } else await foeHit(b, u, victim(b), m); }

/* ---- the player's turn ---- */
function menuList(title, rows, onBack) { // rows: {t,s,dis,cut}
  const c = $('#cmd'); c.innerHTML = ''; if (title) c.append(el('h3', '', esc(title))); return new Promise(res => { const bs = rows.map((r, i) => { const b = el('button', r.cut ? 'cut' : '', `<span>${r.i || ''}${esc(r.t)}</span>${r.s ? `<small>${esc(r.s)}</small>` : ''}`); b.disabled = !!(r.dis || r.cut); b.onclick = () => { stop(); c.innerHTML = ''; res(i); }; c.append(b); return b; }); if (onBack) { const b = el('button', '', 'Back'); b.onclick = () => { stop(); c.innerHTML = ''; res(-1); }; c.append(b); bs.push(b); } const stop = steer(bs, { start: Math.max(0, bs.findIndex(b => !b.disabled)), onB: onBack ? () => { stop(); c.innerHTML = ''; res(-1); } : null }); });
}
function chooseTarget(b, list, title) {
  const c = $('#cmd'); c.innerHTML = ''; c.append(el('p', '', title || 'Circle a foe.')); return new Promise(res => { const f = $('#fight'), ms = list.map((u, i) => { const [x, y] = at2(u), m = el('button', 'mark', `<b>${esc(u.n)}</b><svg viewBox="0 0 200 100" preserveAspectRatio="none">${[['#fff', 9], ['#1c4ea4', 5]].map(([c, w]) => `<path stroke="${c}" stroke-width="${w}" d="M30 38C44 12 104 4 142 9c40 5 56 24 50 46-7 28-62 40-106 37C40 89 7 74 10 50 13 28 52 8 96 6"/>`).join('')}</svg>`), pu = Cam.H / (2 * Cam.hh); m.style.left = x + 'px'; m.style.top = Math.max(y, 90) + 'px'; m.style.width = Math.max(72, (u.r || .6) * 3 * pu) + 'px'; m.style.height = Math.max(72, (headY(u) - u.y) * 1.05 * pu) + 'px'; if (parseFloat(m.style.top) - parseFloat(m.style.height) / 2 < 130) m.classList.add('low'); m.setAttribute('aria-label', u.n); m.onclick = () => done(u); f.append(m); return m; }), back = el('button', '', 'Back'); back.onclick = () => done(null); c.append(back); const done = u => { stop(); ms.forEach(m => m.remove()); c.innerHTML = ''; res(u); }; const s0 = steer(ms, { cols: 1, onB: () => done(null) }), h = In.stack[In.stack.length - 1]; In.stack[In.stack.length - 1] = a => h({ left: 'up', right: 'down' }[a] || a); const mine = In.stack[In.stack.length - 1]; mine.list = true; const stop = () => { const i = In.stack.lastIndexOf(mine); if (i >= 0) In.stack.splice(i, 1); }; });
}
const canHit = b => { const a = b.alive(1).filter(u => !u.hid); return a.length ? a : b.alive(1); };
async function heroTurn(b, u) {
  panel(b); if (Bot) return botTurn(b, u);
  for (; ;) {
    const cut = k => b.struck[k], sp = knows(u.hero), bench = D.have.filter(id => !b.team.some(x => x.hero === id) && D.heroes[id].hp > 0), talk = b.alive(1).filter(x => x.f.talk && !x.boss), rows = [{ k: 'attack', t: 'Attack', s: HEROES[u.hero].wep[D.heroes[u.hero].w], cut: cut('attack') }, { k: 'special', t: 'Special', s: u.st.ink ? 'inked, wait it out' : `${Math.floor(D.bp)} breath`, cut: cut('special'), dis: u.st.ink || b.off.parley }, { k: 'item', t: 'Item', cut: cut('item'), dis: b.off.return }, { k: 'guard', t: 'Guard', s: 'brace, 3 breath back' }];
    if (D.flags.duo && D.chor >= 100 && !b.off.chorus && b.alive(0).length > 1) rows.unshift({ k: 'chorus', t: 'Chorus', s: D.chimes[6] ? 'all together' : 'two together' });
    if (D.chimes[3] && bench.length && u.hero !== 'posy' && !b.o.solo && !b.off.load) rows.push({ k: 'swap', t: 'Swap', s: 'costs no turn' }); if (D.chimes[5] && talk.length && !b.off.parley) rows.push({ k: 'parley', t: 'Parley', s: 'talk one down' }); if (!b.o.boss && !b.all.some(f => f.boss)) rows.push({ k: 'run', t: 'Slip away' });
    const i = await menuList(u.n, rows), k = rows[i].k;
    if (k === 'attack') { const ls = canHit(b), t = ls.length === 1 ? ls[0] : await chooseTarget(b, ls); if (!t) continue; await heroAttack(b, u, t); return; }
    if (k === 'special') { const j = await menuList('Specials', sp.map(s => ({ t: SPECIAL[s].n, s: SPECIAL[s].c + ' breath', dis: D.bp < SPECIAL[s].c })), true); if (j < 0) continue; const s = SPECIAL[sp[j]]; msg(s.d, 0); const t = await pickFor(b, u, s.t); msg(''); if (t === null) continue; await special(b, u, sp[j], t); return; }
    if (k === 'item') { const ks = Object.keys(ITEM).filter(q => D.inv[q]); if (!ks.length) { await msg('The bag is empty.', 700); continue; } const j = await menuList('Items', ks.map(q => ({ t: ITEM[q].n + ' x' + D.inv[q], s: '', i: ware(ITEM[q].n, 'ware sm') })), true); if (j < 0) continue; const it = ITEM[ks[j]]; msg(it.d, 0); const t = await pickFor(b, u, it.t); msg(''); if (t === null) continue; await useItem(b, u, ks[j], t); return; }
    if (k === 'guard') { b.last = { u, k: 'guard', pw: .2 }; u.st.guard = 1; D.bp = Math.min(maxBp(), D.bp + 3); Snd.play('buff'); await msg(`${u.n} braces and catches a breath.`, 600); return; }
    if (k === 'chorus') { await chorus(b, u); return; }
    if (k === 'swap') { const j = await menuList('Swap for', bench.map(id => ({ t: HEROES[id].n, s: `${Math.min(D.heroes[id].hp, maxHp(id))}/${maxHp(id)}` })), true); if (j < 0) continue; u = await swapIn(b, u, bench[j]); b.now = u; panel(b); continue; }
    if (k === 'parley') { const t = talk.length === 1 ? talk[0] : await chooseTarget(b, talk); if (!t) continue; await parley(b, u, t); return; }
    if (k === 'run') { if (Math.random() < .75) { Snd.play('jump'); await msg('You slip away.', 700); b.end('left'); } else await msg('No way out yet.', 700); return; }
  }
}
async function pickFor(b, u, t) { if (t === 'one') { const l = canHit(b); return l.length === 1 ? l[0] : chooseTarget(b, l); } if (t === 'ally') { const l = b.alive(0); return l.length === 1 ? l[0] : chooseTarget(b, l, 'Circle a friend.'); } if (t === 'fallen') { const l = b.team.filter(x => x.hp <= 0); if (!l.length) { await msg('Nobody needs that yet.', 800); return null; } return l.length === 1 ? l[0] : chooseTarget(b, l, 'Circle a friend.'); } return u; }
async function swapIn(b, u, id) { const i = b.team.indexOf(u); D.heroes[u.hero].hp = u.hp; Bt.scene.remove(u.o); Bt.scene.remove(u.sh); const n = mkHero(id, u.i); b.team[i] = n; const k = D.team.indexOf(u.hero); if (k >= 0) D.team[k] = id; Snd.play('swing'); Bt.bits.puff(n.o.position.x, .6, n.o.position.z, '#ffffff', 9, 2.5); return n; }
const gradeFx = (u, t, g) => { if (g) { pop(t, g === 2 ? 'perfect' : 'good', 'word'); chor(u, g === 2 ? 14 : 8); } Snd.play(g === 2 ? 'perfect' : g ? 'good' : 'hit'); };
async function heroAttack(b, u, t) {
  b.last = { u, k: 'attack', pw: 1 }; const ms = 640; Snd.play('swing'); const [g] = await Promise.all([ring(t, ms, { who: u, faint: u.st.daze || b.off.memory }), (async () => { await runTo(u, t, ms * .6); await windup(u, ms * .4); })()]); gradeFx(u, t, g); slash(t, g === 2 ? '#ffd34d' : '#ffffff', 1.3); b.last.g = g; const d = calc(u.atk * atkK(u), t.def, 1) * G_HIT[g]; await hurt(b, t, d, u, { g, k: 'blow' }); if (b.off.any && g === 2) reRing(b); await runBack(u);
}
function reRing(b) { const k = Object.keys(b.off).filter(x => x !== 'any' && b.off[x]).pop(); if (!k) return; b.off[k] = 0; Snd.play('bell'); msg(`The ${{ shelter: 'Chime of Shelter', return: 'Chime of Return', load: 'Chime of Shared Load', memory: 'Chime of Memory', parley: 'Chime of Parley', chorus: 'Chime of Chorus' }[k]} rings again!`, 900); }
async function special(b, u, id, t) {
  const s = SPECIAL[id]; D.bp -= s.c; b.last = { u, k: 'special', id, pw: s.pw || .3 }; panel(b); msg(s.n, 0); Bt.dimTo = 1; Bt.kick(.3); try { await special2(b, u, id, t); } finally { Bt.dimTo = 0; } }
async function special2(b, u, id, t) {
  const s = SPECIAL[id]; const el0 = s.el, ts = s.t === 'all' ? canHit(b).filter(x => x.hp > 0) : [t]; let g = 0;
  if (s.t === 'self') { u.st.sender = 1; Snd.play('buff'); if (!Bot) Spell.swirl(u.home[0], u.home[1], '#ffc845', 22, 2, 1.1, 900); await windup(u, 420); return void msg(''); }
  if (s.t === 'fallen') { await windup(u, 420); t.hp = Math.round(t.mhp * .6); D.heroes[t.hero].hp = t.hp; rise(t); Snd.play('heal'); Spell.heal(t); pop(t, 'pardoned', 'heal'); panel(b); await wait(500); return void msg(''); }
  if (id === 'read') { await windup(u, 300); Snd.play('magic'); await b.say('Dimmet', `${t.n}: ${Math.round(t.hp)} of ${t.mhp}. It is thinking: ${t.f.mind || 'about lunch.'}${t.f.weak ? ` It hates ${{ spark: 'sparks', note: 'low notes', dust: 'dust', blow: 'being hit' }[Object.keys(t.f.weak)[0]]}.` : ''}`); return void msg(''); }
  const foes = s.t === 'one' || s.t === 'all', c = { spark: '#fff2a0', note: '#8ff0e0', dust: '#e6cfe8' }[el0] || '#ffc845', n = s.k === 'multi' ? s.hits : 1;
  for (let i = 0; i < n; i++) {
    const tg = ts.filter(x => x.hp > 0); if (!tg.length) break; const mk = s.t === 'all' ? tg[Math.floor(tg.length / 2)] : tg[0], ms = n > 1 ? 480 : 660;
    if (s.k === 'hold') { [g] = await Promise.all([holdBar(u, u)]); Snd.play('low'); if (foes) await shoot(u, mk, 300, c, 't', .9); } else if (foes && !s.mag && s.t === 'one') [g] = await Promise.all([ring(mk, ms, { who: u, faint: u.st.daze || b.off.memory }), (async () => { if (!i) await runTo(u, mk, ms * .6); await windup(u, ms * (i ? 1 : .4)); })()]); else[g] = await Promise.all([ring(foes ? mk : (s.t === 'ally' ? t : u), ms, { who: u, faint: u.st.daze || b.off.memory }), (async () => { if (foes) Bt.focus(u, mk, .9); await windup(u, ms * .5, 1); if (foes) await shoot(u, mk, ms * .5, c, el0 === 'spark' ? 'o' : 's', .5); })()]);
    if (foes) { gradeFx(u, mk, g); Spell.cast(id, u, tg); if (/drop|order|contempt|throw/.test(id) && !Bot) await wait(260); if (el0 === 'spark') Snd.play('spark'); for (const x of tg) { Bt.bits.puff(x.o.position.x, headY(x) * .6, x.o.position.z, c, 9, 3.4, 'o'); const w = (x.f.weak && x.f.weak[el0 || 'blow']) || 1; if (w > 1) pop(x, 'weak spot', 'word'); await hurt(b, x, calc((s.mag ? u.mag : u.atk) * atkK(u), s.mag ? x.res : x.def, s.pw) * G_HIT[g] * w, u, { g, k: el0 || 'blow', sp: id }); if (s.mag) shock(x.o.position.x, x.o.position.z, c, 2.6, 460); else slash(x, c, 1.4); status(b, x, s.st, g); if (s.coins && !Bot) { b.coins += 2 + b.tier * .4; pop(x, 'coins!', 'word'); Snd.play('coin'); } } if (b.off.any && g === 2) reRing(b); await wait(120); }
    else if (s.heal) { if (g) pop(t, g === 2 ? 'perfect' : 'good', 'word'); chor(u, g * 5); Snd.play('heal'); for (const x of s.t === 'allies' ? b.alive(0) : [t]) { heal(b, x, x.mhp * s.heal * [1, 1.25, 1.5][g] * (.8 + u.mag / 220)); x.st.burn = 0; if (g === 2) { x.st.ink = x.st.daze = 0; } } await wait(350); }
    else if (s.st) { Snd.play('buff'); Spell.cast(id, u, [t]); status(b, t, s.st, g); await wait(350); }
  }
  if (u.o.position.distanceTo(V3.set(u.home[0], u.y, u.home[1])) > .3) await runBack(u); Bt.focus(); msg('');
}
async function useItem(b, u, k, t) {
  const it = ITEM[k]; D.inv[k]--; b.last = { u, k: 'item', pw: .3 }; msg(it.n, 0); await windup(u, 320);
  if (it.bp) { D.bp = Math.min(maxBp(), D.bp + it.bp); Snd.play('heal'); pop(u, 'breath', 'heal'); } else if (it.rev) { t.hp = Math.round(t.mhp * it.rev); D.heroes[t.hero].hp = t.hp; rise(t); Snd.play('heal'); pop(t, 'up again', 'heal'); } else if (it.heal) { Snd.play('heal'); for (const x of it.t === 'allies' ? b.alive(0) : [t]) heal(b, x, x.mhp * it.heal); } else if (it.cure) { t.st = {}; Snd.play('heal'); pop(t, 'clean', 'heal'); } else if (it.st) { for (const x of b.alive(0)) status(b, x, 'up'); Snd.play('buff'); }
  else if (it.t === 'foes') { Snd.play('boom'); shake(.4); for (const x of canHit(b)) { Bt.bits.puff(x.o.position.x, .8, x.o.position.z, '#ff8a2f', 12, 4); await hurt(b, x, calc(26 + b.tier * 2.6, x.def, it.pw), u, { k: 'item' }); } } else if (k === 'snack') { const m = model('snail', { c: '#8fb3e0', s: '#ffc845' }); Bt.scene.add(m); Snd.play('jump'); await tween(500, q => { const [x, z] = flat(lerp(-7, 0, q), -3); m.position.set(lerp(x, t.home[0], q), 0, lerp(z, t.home[1], q)); m.rotation.y = Math.atan2(t.home[0] - x, t.home[1] - z); }); Bt.scene.remove(m); Snd.play('hit'); shake(.3); await hurt(b, t, calc(26 + b.tier * 2.6, t.def, it.pw), u, { k: 'item' }); } panel(b); await wait(420); msg('');
}
async function parley(b, u, t) { msg(`${u.n} tries a kind word.`, 0); await windup(u, 420); const ch = .42 + (1 - t.hp / t.mhp) * .45 + (u.hero === 'iola' ? .15 : 0); if (Math.random() < ch) { Snd.play('heal'); await b.say(t.n, t.f.talk); b.coins += 4 + b.tier; b.xp += need(Math.round(expect(b.tier))) * .5 / 13; Bt.scene.remove(t.sh); if (Bot) Bt.scene.remove(t.o); else tween(900, k => { t.run = 1; t.o.rotation.y = face2([0, 0], flat(1, .3)); const [a, c] = flat(7 * k, 2 * k); t.o.position.set(t.home[0] + a, t.y + Math.abs(Math.sin(k * 16)) * .2, t.home[1] + c); pose(t.o, Bt.t + k * 3, 1); }, q => q * q).then(() => Bt.scene.remove(t.o)); t.hp = 0; t.gone = true; b.foes = b.foes.filter(x => x !== t); } else await msg(`${t.n} is not in the mood.`, 800); }
async function chorus(b, u) {
  D.chor = 0; panel(b); const a = b.alive(0), us = D.chimes[6] ? a : [u, a.find(x => x !== u)]; msg('Chorus!', 0); Snd.play('chime'); await wait(500); let tot = 0; const t = canHit(b), c = toScreen(...(p => [p[0], 1, p[1]])(flat(2, 1.8)));
  for (const x of us) { const [g] = await Promise.all([ring(c, 520, { who: x }), windup(x, 520)]); tot += g; Snd.note(60 + us.indexOf(x) * 4 + g * 3); pop(x, ['late', 'good', 'perfect'][g], 'word'); }
  Snd.play('boom'); shake(.8); Bt.kick(1); Hit.t = .12; { const [x, z] = flat(2, 1.8); burst(x, 1.2, z, '#ffd34d', 7, 420); shock(x, z, '#ffd34d', 6, 600); } const pw = (D.chimes[6] ? 1.5 : 1.15) + tot * .22; for (const x of t.filter(q => q.hp > 0)) { Bt.bits.puff(x.o.position.x, 1, x.o.position.z, '#ffc845', 18, 5, 'o'); const p = us.reduce((s, h) => s + Math.max(h.atk, h.mag), 0) / us.length; await hurt(b, x, calc(p, x.def, pw * us.length * .72), u, { g: 2, k: 'chorus' }); } if (b.off.any) reRing(b); await wait(400); msg('');
}
async function spoils(b) {
  const xp = Math.max(1, Math.round(b.xp)), c = Math.round(b.coins); D.coins += c; for (const k of b.drops) D.inv[k] = Math.min(20, (D.inv[k] || 0) + 1); D.bp = Math.min(maxBp(), D.bp + 2); const before = Object.fromEntries(D.have.map(id => [id, [D.heroes[id].l, D.heroes[id].xp]])), ups = D.have.flatMap(id => gainXp(id, xp)); if (Bot) return levelUps(ups);
  Snd.song(null); Snd.play('win'); for (let i = 0; i < 5; i++) setTimeout(() => Bt.kick(1), i * 420); { const [x, z] = flat(-1.9, -2.3); Bt.fx = { x, z, k: .7 }; for (let i = 0; i < 5; i++) setTimeout(() => { if (Bt.b) for (const c of ['#ffc845', '#ee4a2f', '#8ff0e0']) Bt.bits.puff(x + (Math.random() - .5) * 3, 2.2, z + (Math.random() - .5) * 3, c, 5, 4, 'b'); }, i * 160); } for (const u of b.alive(0)) tween(900, k => { u.o.rotation.y = lerp(face2(flat(-2, -2), flat(2, 1.8)), Math.PI * .25, Math.min(1, k * 3)); u.o.position.y = u.y + Math.abs(Math.sin(k * Math.PI * 3)) * .5; u.air = k < 1 ? 1 : 0; }, t => t);
  const m = Growth.tally(b, xp, c, before); await wait(700); await new Promise(r => { const off = In.push(a => { if (a === 'a' || a === 'b') { off(); clearTimeout(t); r(); } }), t = setTimeout(() => { off(); r(); }, 5200); }); m.remove(); await levelUps(ups);
}
/* ---- automatic play, for testing only ---- */
async function botTurn(b, u) {
  const low = b.alive(0).filter(x => x.hp < x.mhp * .45), dead = b.team.filter(x => x.hp <= 0), sp = knows(u.hero).filter(s => D.bp >= SPECIAL[s].c && !u.st.ink && !b.struck.special && !b.off.parley), ls = canHit(b).sort((x, y) => (y.prio || 0) - (x.prio || 0) || x.hp - y.hp), t = ls[0];
  if (dead.length && sp.includes('pardon')) return special(b, u, 'pardon', dead[0]); if (dead.length && D.inv.salts > 0 && !b.struck.item && !b.off.return) return useItem(b, u, 'salts', dead[0]);
  if (low.length) { const h = sp.find(s => SPECIAL[s].heal && (SPECIAL[s].t === 'allies' ? low.length > 1 : true)); if (h) return special(b, u, h, low[0]); if (D.inv.tea > 0 && !b.struck.item && !b.off.return) return useItem(b, u, 'tea', low[0]); }
  if (D.bp < 5 && D.inv.honey > 0 && !b.struck.item && !b.off.return) return useItem(b, u, 'honey', u); if (D.flags.duo && D.chor >= 100 && b.alive(0).length > 1 && !b.off.chorus) return chorus(b, u);
  const at = sp.filter(s => SPECIAL[s].pw > 1); if (at.length && (b.all.some(f => f.boss) || Math.random() < .3)) return special(b, u, pick(at), t); if (b.struck.attack) { if (at.length) return special(b, u, at[0], t); u.st.guard = 1; D.bp = Math.min(maxBp(), D.bp + 3); return; } return heroAttack(b, u, t);
}
