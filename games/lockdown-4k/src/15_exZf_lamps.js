/* ==========================================================================
   SECTION 49: RELEASE 3.0 - LAMPS YOU CAN PUT OUT, AND "LIGHTS OUT"
   - Crouch and throw to put out the lamp ahead of you on the same floor.
     The room really goes dark: you are harder to see, and the noise brings
     whoever heard it. Works on every site with working bulbs.
   - Lights Out (mode): five streets. Every bulb must go before you leave.
   - Inside the game library: a way back to it, and its Back button stays
     out of the way while you play.
   ========================================================================== */
const Lamps = {
  THROW: ['pebble', 'brick', 'bottle', 'clatter'],
  y(w, l) { return w.floorY(l.f) - 74; },
  live(w) { return w.L.home || w.run.mods.blackout || w.o.blackout ? [] : w.L.lights.filter(l => l.bulb && l.on !== false); },
  ammo(w) { return w.o.sling ? 'pebble' : this.THROW.find(k => (w.pack.items[k] || 0) > 0); },
  target(w, s) {
    if (!w.night || w.L.home || w.noTools || s.cl || s.down || s.hidden) return null; let best = null, bd = 1e9;
    for (const l of this.live(w)) { const d = (l.x - s.x) * s.face; if (l.f !== s.f || d < 14 || d > 210 || d >= bd || w.wallBetween(s.f, s.x, l.x)) continue; bd = d; best = l; }
    return best;
  },
  T: 0.4,
  from(w, s) { return { x: s.x + s.face * 8, y: w.entY(s) - 34 }; },
  shoot(w, s, l, kind) {
    const p = w.proj.find(q => !q.a); if (!p) return false; const a = this.from(w, s), T = this.T;
    if (!w.o.sling) w.pack.items[kind]--;
    s.act('throw', 0.5); s.cool = 0.8; Snd.sfx('whoosh');
    Object.assign(p, { a: true, x: a.x, y: a.y, vx: (l.x - a.x) / T, vy: (this.y(w, l) - a.y - 310 * T * T) / T, f: s.f, kind, by: s, lamp: l }); return true;
  },
  smash(w, l, by) {
    l.on = false; const y = this.y(w, l); w.lampsOut = num(w.lampsOut) + 1; Snd.sfx('shatter'); Snd.sfx('static', { v: 0.3 }); Parts.emit('spark', l.x, y, 16, {}); Parts.emit('glint', l.x, y, 6, { sx: 18, sy: 12 }); Parts.emit('dust', l.x, y + 6, 5, { sx: 10 });
    Input.rumble(0.35, 90); if (!Save.s.reduce) w.cam.punch = 2; w.noise(l.x, l.f, 165, 'throw'); w.noiseLvl = Math.max(w.noiseLvl, 165); Bus.emit('lampOut', { l, s: by });
    const d = Fun.d; d.lampsOut = num(d.lampsOut) + 1; Fun.feat('lamp1'); if (d.lampsOut >= 50) Fun.feat('lamp50');
  },
  /* the arc, the ring on the bulb and the prompt, while you crouch */
  aim(ctx, sc) {
    const w = sc.w, s = sc.activeS(0); if (!s || !s.crouch || s.busy || s.cool > 0) return; const k = this.ammo(w), l = k && this.target(w, s); if (!l) return;
    const a = this.from(w, s), T = this.T, vx = (l.x - a.x) / T, vy = (this.y(w, l) - a.y - 310 * T * T) / T; ctx.fillStyle = '#ffd9a0';
    for (let i = 1; i < 12; i++) { const q = i / 12 * T; ctx.globalAlpha = 0.25 + i * 0.06; ctx.beginPath(); ctx.arc(w.sx(a.x + vx * q), w.sy(a.y + vy * q + 310 * q * q), 1.7, 0, TAU); ctx.fill(); }
    const x = w.sx(l.x), y = w.sy(this.y(w, l)), r = 13 + (Save.s.reduce ? 0 : Math.sin(Game.time * 6) * 1.5); ctx.globalAlpha = 1; ctx.strokeStyle = '#ffd9a0'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); UI.prompt(ctx, 'use', 'Put out the lamp', x, y - 22);
  }
};
Object.assign(FUN_FEATS, {
  lamp1: { n: 'First Dark', d: 'Put out a lamp. Crouch, then throw.' }, lamp50: { n: 'Lamplighter in Reverse', d: 'Put out fifty lamps.' },
  street5: { n: 'Bank to Bank', d: 'Darken all five streets.' }, streetS: { n: 'Never There', d: 'Darken a street without being seen.' }
});
(function () {
  const use = World.prototype.useTool;
  World.prototype.useTool = function (s) {
    if (s.crouch && s.cool <= 0 && this.night && !this.L.home && !this.noTools) { const near = this.npcs.some(n => n.T.hostile && n.f === s.f && Math.abs(n.x - s.x) < 48 && n.st !== 'stun'), k = this.L.home ? null : Lamps.ammo(this), l = !near && k && Lamps.target(this, s); if (l && Lamps.shoot(this, s, l, k)) return; }
    if (this.o.sling && !Lamps.THROW.some(k => (this.pack.items[k] || 0) > 0)) this.pack.items.pebble = 1;
    return use.call(this, s);
  };
  const up = World.prototype.updateProjectiles;
  World.prototype.updateProjectiles = function (dt) {
    up.call(this, dt); for (const p of this.proj) { if (!p.lamp) continue; const l = p.lamp; if (!p.a) { p.lamp = null; continue; } if (l.on !== false && Math.abs(p.x - l.x) < Math.max(8, Math.abs(p.vx * dt)) && Math.abs(p.y - Lamps.y(this, l)) < 13) { p.a = false; p.lamp = null; Lamps.smash(this, l, p.by); } }
  };
  const rn = SortieScene.prototype.render; SortieScene.prototype.render = function (ctx) { rn.call(this, ctx); if (!Game.ov.length && !this.over) Lamps.aim(ctx, this); };
  // loose bricks to hand when tonight's side job asks for lamps
  const js = Jobs2.start; Jobs2.start = function (scene, kind) { const r = js.apply(this, arguments); if (kind === 'sortie' && this.list.some(j => j.lamps && !j.done)) { const L = scene.w.L; for (const l of Lamps.live(scene.w).slice(0, 3)) { const x = clamp(l.x - 80, L.floors[l.f].x0 + 30, L.floors[l.f].x1 - 30); if (!L.objs.some(o => o.f === l.f && Math.abs(o.x - x) < 24)) L.objs.push({ type: 'brick', x, f: l.f }); } } return r; };
})();

/* ---------- Lights Out ---------- */
const STREETS = [
  { loc: 'pharmacy', floors: 2, w: 1500, t: 200, gap: 460, x: 0, say: 'The Grey Coats have power again, and lamps on every floor. They mean to watch the whole street from here.' },
  { loc: 'apartments', floors: 3, w: 1700, t: 220, gap: 480, x: 0.4, say: 'Someone you know sleeps two doors down. Not with that light on her window.' },
  { loc: 'market', floors: 3, w: 2000, t: 240, gap: 520, x: 0.8, say: 'The square, lit like a stage. There is a dog tonight.' },
  { loc: 'hospital', floors: 4, w: 1900, t: 270, gap: 560, x: 1, say: 'Two guards, four floors, and the last lamps on this side of the river but one street.' },
  { loc: 'church', floors: 4, w: 2100, t: 300, gap: 560, x: 1.6, say: 'The bell tower. Put these out, and tonight nobody can see across the river.' }
];
function streetLevel(S, seed, D) {
  const L = buildSite(S.loc, seed, { diff: D, floors: S.floors, w: S.w, extraNpc: S.x, noFlood: true, scarce: 0.4 }), r = new RNG(seed + 31);
  L.blockers = L.blockers.filter(b => b.type !== 'gap'); for (const b of L.blockers) b.locked = false; L.objs = L.objs.filter(o => o.type !== 'fusebox' && o.type !== 'squeak');
  L.lights = L.lights.filter(l => !l.bulb); L.dark = Math.max(L.dark, 0.86);
  L.floors.forEach((fl, f) => { for (let x = fl.x0 + 210 + r.i(0, 60); x < fl.x1 - 130; x += S.gap + r.i(-60, 60)) { const b = L.blockers.find(q => q.f === f && Math.abs(q.x - x) < 34); L.lights.push({ x: Math.round(b ? b.x + 60 : x), f, r: 138, flick: false, bulb: true }); } });
  return L;
}
MODES.splice(MODES.findIndex(m => m.id === 'silent'), 0, { id: 'lightsout', n: 'Lights Out', d: 'Five streets, a pocket of pebbles, and every lamp a witness. Put them all out and slip away in the dark you made.', kind: 'chain', coop: 1 });
MODE_BY_ID.lightsout = MODES.find(m => m.id === 'lightsout');
CHAINS.lightsout = {
  init(run) { return { i: 0, tries: run.diff === 'gentle' ? 3 : 2, score: 0, seen: 0, out: 0 }; },
  next(run, st) {
    const S = STREETS[st.i]; run.day = st.i + 1; let total = 0;
    const left = w => Lamps.live(w).length;
    Game.go('NightSortie', { loc: S.loc, scouts: [run.surv[0].id], pack: { pebble: 3 }, battery: 1, time: S.t, n: st.i * 3 + st.tries, sling: true, level: (seed, D) => streetLevel(S, seed, D),
      objFn: sc => { const n = left(sc.w); return n ? 'Put out every lamp. Crouch with ' + Input.glyph('crouch') + ', then throw with ' + Input.glyph('use') + '.' : 'It is dark. Get back to the street door.'; },
      tick: sc => { if (!sc.w.o.sling) { sc.w.o.sling = true; total = left(sc.w); } if (!sc.darkSaid && total && !left(sc.w)) { sc.darkSaid = true; Game.banner('Every lamp is out. Go home in the dark.', 'star', 4); Snd.sting('good'); } },
      canLeave: w => (left(w) ? 'Lamps still burning: ' + left(w) : true),
      hud: (ctx, sc) => { const n = left(sc.w), t = total || n; hudBox(ctx, ['Street ' + (st.i + 1) + ' of ' + STREETS.length, 'Lamps burning: ' + n + ' of ' + t, sc.w.spotted ? 'You have been seen' : 'Nobody has seen you']); if (Night.on()) for (let i = 0; i < t; i++) { ctx.fillStyle = i < n ? '#ffc777' : 'rgba(255,255,255,0.16)'; ctx.beginPath(); ctx.arc(16 + i * 12, 152 + (textScale() - 1) * 48, 4, 0, TAU); ctx.fill(); } },
      onDone: res => {
        if (res.failed || res.late || res.abort) {
          st.tries--; if (st.tries < 0) { Flow.modeResult('lightsout', { win: false, score: st.score, lines: ['Streets darkened: ' + st.i + ' of ' + STREETS.length, 'Lamps put out: ' + st.out] }); return; }
          Game.go('Interlude', { title: res.late ? 'Daylight' : 'Caught', lines: ['By noon they had changed every bulb.', 'Tries left: ' + st.tries], opts: [{ l: 'Same street again', fn: () => CHAINS.lightsout.next(run, st) }, { l: 'Leave it', fn: () => Flow.modeResult('lightsout', { win: false, quit: true, score: st.score, lines: ['Streets darkened: ' + st.i + ' of ' + STREETS.length] }) }] }, 'tear'); return;
        }
        const clean = !res.spotted, quick = Math.max(0, Math.round(S.t * (CFG.timeScale || 1) - res.time)), pts = total * 50 + quick * 2 + (clean ? 300 : 0); st.score += pts; st.out += total; st.i++; if (!clean) st.seen++; else Fun.feat('streetS');
        for (const s of run.surv) s.health = clamp(s.health + 20, 0, 100);
        if (st.i >= STREETS.length) { Fun.feat('street5'); Flow.modeResult('lightsout', { win: true, score: st.score, lines: ['Five streets dark, bank to bank.', 'Lamps put out: ' + st.out, st.seen ? 'Streets where you were seen: ' + st.seen : 'Nobody saw you all night.'] }); return; }
        Game.go('Interlude', { title: 'Street ' + st.i + ' is dark', lines: [total + ' lamps, ' + quick + ' seconds to spare' + (clean ? ', and nobody saw you.' : '.'), STREETS[st.i].say, 'Score: ' + st.score], opts: [{ l: 'Next street', fn: () => CHAINS.lightsout.next(run, st) }] }, 'tear');
      } }, 'iris');
  }
};
function hookLamps() { TIPS.push('Crouch, then throw, to put out a lamp. The dark you make is yours.', 'Light stops at a closed door. So do the eyes behind it.', 'A guard with a torch sees what the torch sees. Watch where the beam ends.'); hookTitle(); }

/* ---------- inside the game library ---------- */
const LIB = (function () { try { return /[?&]library\b/.test(location.search) && window.parent !== window; } catch (e) { return false; } })();
function libSay(type, o) { if (LIB) try { window.parent.postMessage(Object.assign({ type: 'library:' + type }, o), location.origin); } catch (e) { /* not our library */ } }
function hookLibrary() {
  if (!LIB) return; const en = TitleScene.prototype.enter;
  TitleScene.prototype.enter = function () { const r = en.apply(this, arguments); this.menu.items.push({ label: 'Back to the library', sub: 'Leave LockDown. Your game is saved at every dawn.', act: () => libSay('exit') }); return r; };
  let was = null; const up = Game.update; Game.update = function (dt) { up.call(this, dt); const quiet = !!this.scene && !this.ov.length && /^(HomeDay|NightSortie|NightHome|Walk|Pod)$/.test(this.name); if (quiet !== was) { was = quiet; libSay('back', { show: !quiet }); } };
}
