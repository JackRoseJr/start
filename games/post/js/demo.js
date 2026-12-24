'use strict';
/* Behind the title: the real game, playing itself. Levels, creatures and fights come round one after another.
   Nothing here touches a saved game, makes a sound or answers the player's keys. */

{
  /* level, room: a tour with as many kinds of place as possible */
  const TOUR = [[4, 0], [12, 1], [14, 1], [9, 1], [16, 1], [30, 1], [23, 1], [32, 1], [10, 1], [31, 1], [27, 1], [3, 1], [21, 1], [28, 1]], TEAMS = [['posy', 'dimmet', 'low'], ['posy', 'thrum', 'iola'], ['posy', 'marla', 'rook'], ['posy', 'pom', 'prickle'], ['posy', 'wren', 'tumble'], ['posy', 'fizz', 'juniper'], ['posy', 'tock', 'saltash']];
  const veil = async on => { $('#reel').classList.toggle('shut', on); await new Promise(r => setTimeout(r, Demo.quit ? 0 : on ? 380 : 60)); }, nap = ms => new Promise(r => { const t0 = performance.now(), f = () => Demo.quit || performance.now() - t0 > ms ? r() : setTimeout(f, 60); f(); });
  const shown = () => Demo.on && !Demo.quit;
  /* ---------- walking the level ---------- */
  function route(tx, tz) { // cells from Posy to a spot, with jumps where there is a gap or a step
    const g = W.g, P = W.pl, key = (i, j) => j * g.w + i, h = (i, j) => { const x = i + g.ox + .5, z = j + g.oz + .5, y = W.hold(x, z); return y < -50 || W.cols.some(c => Math.abs(c.x - x) < c.a + .28 && Math.abs(c.z - z) < c.b + .28 && c.h > .3) ? null : y; }, cell = (x, z) => [Math.floor(x - g.ox), Math.floor(z - g.oz)], [si, sj] = cell(P.x, P.z), [ti, tj] = cell(tx, tz), from = new Map([[key(si, sj), null]]), q = [[si, sj, P.y]]; let end = null, best = 1e9;
    while (q.length) { const [i, j, y] = q.shift(), d = Math.hypot(i - ti, j - tj); if (d < best) { best = d; end = key(i, j); } if (d < 1) break; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let n = 1; n < 4; n++) { const u = i + a * n, v = j + b * n; if (u < 0 || v < 0 || u >= g.w || v >= g.d) break; const y2 = h(u, v); if (y2 == null) continue; if (y2 - y > 1.15 || y - y2 > 3) break; const k = key(u, v); if (!from.has(k)) { from.set(k, key(i, j)); q.push([u, v, y2]); } break; } }
    const l = []; for (let k = end; k != null; k = from.get(k)) l.unshift([k % g.w + g.ox + .5, Math.floor(k / g.w) + g.oz + .5]); return l.slice(1);
  }
  Demo.drive = dt => {
    In.x = In.y = 0; if (!Demo.path || Demo.still) return; const P = W.pl; let n = Demo.path[0]; while (n && Math.hypot(n[0] - P.x, n[1] - P.z) < .32) { Demo.path.shift(); n = Demo.path[0]; Demo.stuck = 0; }
    if (!n) { Demo.leg(); return; } const dx = n[0] - P.x, dz = n[1] - P.z, d = Math.hypot(dx, dz) || 1, A = flat(1, 0), B = flat(0, 1), k = 1 / d; In.x = (dx * A[0] + dz * A[1]) * k; In.y = (dx * B[0] + dz * B[1]) * k;
    const ah = W.hold(P.x + dx * k * .55, P.z + dz * k * .55), up = W.hold(n[0], n[1]) - P.y; Demo.hop = (Demo.hop || 0) - dt; if (P.ground && (ah < P.y - 1.2 || up > .12 && d < 1.15 || Demo.stuck > .5 || Demo.hop < 0)) { In.queue.a = performance.now(); if (Demo.hop < 0) Demo.hop = 1.6 + Math.random() * 2.2; if (Demo.stuck > .5) Demo.stuck = .1; } Demo.stuck = (Demo.stuck || 0) + (Math.hypot(P.x - (Demo.lx || 0), P.z - (Demo.lz || 0)) < dt * 1.2 ? dt : -Demo.stuck); Demo.lx = P.x; Demo.lz = P.z;
    const e = W.ents.find(e => e.t === 'foe' && !e.gone && Math.hypot(e.X - P.x, e.Z - P.z) < 1.25 && Math.abs(e.Y - P.y) < 1); if (e) Demo.met = e;
  };
  /* towards coins, then foes, then the far end */
  Demo.leg = () => { const P = W.pl, l = W.ents.filter(e => !e.gone && (e.t === 'foe' || e.t === 'coin') && !(Demo.been || []).includes(e)).map(e => [e, Math.hypot(e.X - P.x, e.Z - P.z) * (e.t === 'foe' ? .55 : 1)]).sort((a, b) => a[1] - b[1]), t = l[0] && l[0][0]; if (t) { Demo.been.push(t); Demo.path = route(t.X, t.Z); if (!Demo.path.length) Demo.path = null, setTimeout(() => shown() && Mode === 'field' && Demo.leg(), 80); return; } const q = W.pads[W.pads.length - 1], r = route(q.cx, q.cz); Demo.path = r.length ? r : null; };
  /* ---------- one place after another ---------- */
  const visit = async (n, ri, team) => {
    await veil(true); if (Demo.quit) return; const d = practice(n); for (const id of team) { if (!d.have.includes(id)) d.have.push(id); d.heroes[id] = d.heroes[id] || hero(d.heroes.posy.l); d.heroes[id].form = Growth.formAt(id, d.heroes[id].l); } d.team = team; D = d; healAll();
    const lv = LEVELS[n]; if (!lv.rooms[ri]) ri = 0; Demo.path = null; Demo.met = null; Demo.been = []; W.vars = {}; W.busy = false; W.camOn = false; Stage.on = false; Mode = 'field'; Cam.size = 1; Cam.half = 5.7; Cam.fit(); W.build(lv, ri); W.spawn(); W.quiet = true; W.step(1 / 60); $('#reel span').textContent = lv.name; Demo.still = true; await Cast.settled(5000); if (Demo.quit) return; Cam.snap(Cam.tx, Cam.ty, Cam.tz); await veil(false); Demo.still = false; Demo.leg();
    const t0 = performance.now(); while (!Demo.quit && !Demo.met && performance.now() - t0 < 11000) await nap(80); if (Demo.quit) return; const foe = Demo.met || W.ents.find(e => e.t === 'foe' && !e.gone); if (foe) await brawl(foe.g.split(' ')); };
  const brawl = async ids => {
    await veil(true); if (Demo.quit) return; Demo.path = null; D.bp = 99; const l = ids.length < 2 && W.lv.n > 2 ? [...ids, ...KIN.filter(q => W.lv.n >= q.lo && W.lv.n <= q.hi && !ids.includes(q.k)).sort(() => Math.random() - .5).slice(0, 2).map(q => q.k)] : ids; Bt.big = false; Mode = 'battle'; Bt.cs = 1.15; Bt.arena(W.room.bth || W.room.th, W.lv.n); Bt.view(); Bt.gate = true; const cut = setTimeout(() => { if (Demo.on && Bt.b) Bt.b.over = Bt.b.over || 'left'; }, 15000);
    try { await battle(l, { demo: 1 }); } catch (e) { console.error(e); } clearTimeout(cut); if (!Demo.quit) { await nap(500); await veil(true); } Bt.clear(); show('#msg', false); };
  Demo.lift = () => veil(false);
  Demo.start = async () => {
    if (Bot || Demo.on || !Cast.on || matchMedia('(prefers-reduced-motion:reduce)').matches || Post.lvl < 1) return; Demo.on = true; Demo.quit = false; show('#reel'); document.body.classList.add('reel');
    Demo.done = (async () => { await nap(2600); while (!Demo.quit) { if ($('#sheets').children.length) { await nap(400); continue; } const [n, ri] = TOUR[Demo.i % TOUR.length], team = TEAMS[Demo.i % TEAMS.length]; Demo.i++; try { await visit(n, ri, team); } catch (e) { console.error(e); await nap(1500); } } })(); };
  Demo.stop = async () => { if (!Demo.on) return; Demo.quit = true; if (Bt.b) Bt.b.over = Bt.b.over || 'left'; const flush = setInterval(() => { for (const w of Tw.splice(0)) { try { w.fn(1); } catch (e) { } w.res(); } }, 30); await Demo.done; clearInterval(flush); if (Bt.b) Bt.clear(); $('#fx').innerHTML = ''; Demo.on = Demo.quit = false; Demo.path = null; In.x = In.y = 0; W.busy = false; show('#reel', false); $('#reel').classList.remove('shut'); document.body.classList.remove('reel'); Mode = 'title'; };
  /* the picture sits to the right of, or below, the name of the game */
  Demo.frame = () => { const tall = Cam.H > Cam.W, [x, z] = tall ? flat(0, 1.5) : flat(Mode === 'battle' ? -2.9 : -2.5, .3); Cam.tx += x; Cam.tz += z; };

  /* ---------- hands off the rest of the game while this runs ---------- */
  if (!Bot) {
    const run0 = W.run, step0 = W.step, hurt0 = W.hurt; W.run = fn => Demo.on ? undefined : run0(fn); W.hurt = () => Demo.on ? W.put(W.safe) : hurt0(); W.step = dt => { if (Demo.on && Mode === 'field') Demo.drive(dt); step0(dt); };
    const play0 = Snd.play, smack0 = Snd.smack; Snd.play = n => { if (!Demo.on || /^(tick|ok|open|level)$/.test(n)) play0(n); }; Snd.smack = (...a) => { if (!Demo.on) smack0(...a); }; const note0 = Snd.note; Snd.note = n => { if (!Demo.on) note0(n); };
    const toast0 = toast; toast = (t, ms) => { if (!Demo.on || $('#sheets').children.length) toast0(t, ms); }; const say0 = say; say = (...a) => Demo.on ? Promise.resolve() : say0(...a);
    const ring0 = ring; ring = (u, ms, o = {}) => { if (!Demo.on) return ring0(u, ms, o); return new Promise(res => { const at = () => Array.isArray(u) ? u : at2(u), e = el('div', 'ring' + (o.block ? ' block' : ''), '<i></i><em></em>'), i = e.firstChild, t0 = performance.now(), g = Math.random() < .62 ? 2 : 1; $('#fx').append(e); const f = () => { const q = (performance.now() - t0) / ms, [x, y] = at(); e.style.left = x + 'px'; e.style.top = y + 'px'; i.style.transform = `scale(${1 + Math.max(0, 1 - q) * 2.6})`; if (q < 1 && !Demo.quit) return requestAnimationFrame(f); e.classList.add('hit'); setTimeout(() => e.remove(), 200); if (o.block && !Array.isArray(u) && u.o.userData.cast) u.o.userData.cast.blk = performance.now(); res(g); }; f(); }); };
    const hold0 = holdBar; holdBar = (u, w) => Demo.on ? ring(u, 900) : hold0(u, w);
    const turn0 = heroTurn; heroTurn = async (b, u) => { if (!Demo.on) return turn0(b, u); D.bp = 99; const l = canHit(b), t = l[Math.floor(Math.random() * l.length)], sp = knows(u.hero).filter(s => /^(one|all)$/.test(SPECIAL[s].t) && s !== 'read'), hurtOne = b.alive(0).find(x => x.hp < x.mhp * .5), heals = knows(u.hero).filter(s => SPECIAL[s].heal && SPECIAL[s].t === 'ally'); if (hurtOne && heals.length) return special(b, u, heals[0], hurtOne); if (sp.length && Math.random() < .6) return special(b, u, sp[Math.floor(Math.random() * sp.length)], t); return heroAttack(b, u, t); };
    const spoils0 = spoils; spoils = async b => { if (!Demo.on) return spoils0(b); for (const u of b.alive(0)) tween(900, k => { u.o.position.y = u.y + Math.abs(Math.sin(k * Math.PI * 3)) * .5; u.air = k < 1 ? 1 : 0; }, t => t); await nap(1300); };
  }
}
