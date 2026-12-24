/* ==========================================================================
   SECTION 47: RELEASE 3.0 - NIGHTFALL (colour, and light that casts shadows)
   - Ramps: grey() is answered by a colour ramp, so every existing drawing
     becomes brick, enamel, timber, brass or snow. Rooms, sites, skies, the
     cutscenes and the five Long Walk chapters each have their own.
   - Light: a lamp only reaches what it can see. Floors, walls and closed
     doors stop it; open doors, hatches and holes let it through. Guards'
     torches, your own lamp, fires, candles and moonlit windows all count.
   - HUD: one card for whoever you control, small chips for the rest, and a
     sky dial instead of a calendar, a watch and a thermometer.
   - Title: the block under a rooftop sign that lights letter by letter.
   Settings > Visual style switches back to Ember or Classic.
   ========================================================================== */
const Night = {
  on() { return !!Save.data && Save.s.look !== 'classic' && Save.s.look !== 'ember' && !Save.s.contrast; },
  cache: {},
  /* dark, middle and light colours to a 256-step table; g is the curve (below 1 lifts the shadows) */
  ramp(d, m, l, g) {
    const key = d + '|' + m + '|' + l + '|' + g; if (this.cache[key]) return this.cache[key];
    const out = new Array(256);
    for (let v = 0; v < 256; v++) { const t = Math.pow(v / 255, g || 0.6), a = t < 0.45 ? d : m, b = t < 0.45 ? m : l, k = t < 0.45 ? t / 0.45 : (t - 0.45) / 0.55; out[v] = [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * k)).join(','); }
    return (this.cache[key] = out);
  },
  dayK(w) { return w && w.L.home && !w.night && w.scene && Number.isFinite(w.scene.dayT) ? clamp(w.scene.dayT, 0, 1) : 0.4; },
  dull(w) { const k = w && w.run && w.run.weather; return k === 'snow' || k === 'fog' || k === 'rain' || k === 'coldsnap' ? 0.55 : 1; },
  sky(w) { return w.night || !w.L.home ? this.R.skyNight : this.R.skyDay; },
  skyWash(c, w) {
    const night = w.night || !w.L.home; c.save();
    if (night) {
      c.globalCompositeOperation = 'screen'; const x = 700 - w.cam.x * 0.03, g = c.createRadialGradient(x, 400, 0, x, 400, 460);   // the far bank is still burning
      g.addColorStop(0, 'rgba(214,92,40,0.34)'); g.addColorStop(0.5, 'rgba(120,50,70,0.16)'); g.addColorStop(1, 'rgba(60,40,90,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    } else {
      const k = this.dayK(w), dawn = clamp(1 - k / 0.22, 0, 1), dusk = clamp((k - 0.6) / 0.4, 0, 1), a = Math.max(dawn * 0.8, dusk) * (0.45 + 0.55 * this.dull(w)); c.globalCompositeOperation = 'soft-light';
      let g = c.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, 'rgba(96,140,200,0.55)'); g.addColorStop(1, 'rgba(236,226,206,0.5)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      if (a > 0.02) { c.globalCompositeOperation = 'source-over'; g = c.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, 'rgba(58,56,104,' + 0.62 * a + ')'); g.addColorStop(0.55, 'rgba(176,88,96,' + 0.5 * a + ')'); g.addColorStop(1, 'rgba(255,164,92,' + 0.66 * a + ')'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    }
    c.restore();
  },
  SITE: {
    pharmacy: [[16, 24, 28], [104, 122, 108], [240, 236, 214]], market: [[24, 18, 26], [118, 92, 88], [246, 226, 196]], metro: [[8, 18, 28], [72, 104, 114], [226, 236, 228]],
    school: [[28, 20, 18], [142, 112, 66], [248, 232, 190]], apartments: [[26, 16, 24], [126, 82, 84], [244, 216, 196]], hospital: [[16, 22, 30], [118, 128, 128], [244, 242, 232]],
    church: [[22, 16, 28], [104, 88, 108], [248, 226, 178]], bridge: [[12, 18, 34], [78, 94, 122], [220, 230, 240]]
  },
  BG: {
    shop: [[[18, 22, 26], [112, 118, 98], [242, 234, 208]], [[28, 18, 20], [138, 88, 66], [248, 222, 184]], [[20, 18, 32], [104, 90, 128], [236, 222, 232]]],
    hall: [[[18, 22, 26], [106, 118, 104], [236, 236, 214]], [[26, 20, 18], [134, 104, 72], [246, 230, 196]], [[14, 20, 32], [82, 104, 128], [222, 234, 240]]],
    flats: [[[26, 16, 22], [128, 80, 78], [246, 216, 194]], [[16, 24, 22], [86, 112, 92], [230, 236, 206]]],
    nave: [[[22, 16, 28], [104, 88, 108], [248, 226, 178]], [[28, 18, 18], [132, 92, 74], [250, 226, 180]]],
    open: [[[12, 18, 34], [78, 94, 122], [220, 230, 240]], [[24, 18, 26], [112, 92, 96], [244, 226, 200]]],
    tunnel: [[[8, 20, 30], [56, 100, 116], [214, 236, 232]], [[18, 18, 26], [94, 88, 100], [236, 224, 206]]]
  },
  wall(w) {
    const L = w.L; if (L.home) return w.night ? this.R.homeNight : this.R.home;
    const p = this.SITE[L.id] || (this.BG[L.bg] || this.BG.hall)[hashStr(String(L.id)) % (this.BG[L.bg] || this.BG.hall).length]; return this.ramp(p[0], p[1], p[2], 0.6);
  },
  ROOM: [null, ['168,112,108', '120,140,112', '124,116,150'], ['82,130,130', '186,142,84', '164,100,78'], ['126,150,128', '196,158,96', '102,124,148'], ['96,104,124', '104,102,114', '96,104,124']],
  /* wallpaper at home; night glass in the site windows */
  rooms(c, w) {
    const L = w.L;
    if (L.home) {
      const Hc = CFG.home, fy = Hc.floorsY, x0 = Hc.x0 - 12, x1 = Hc.x1 + 12, cut = [x0, 350, 610, x1];
      if (!this.paperC) { const p = this.paperC = document.createElement('canvas'); p.width = 402; p.height = 200; const g = p.getContext('2d'); for (let f = 1; f <= 4; f++) for (let z = 0; z < 3; z++) { g.fillStyle = 'rgba(' + this.ROOM[f][z] + ',0.5)'; g.fillRect((cut[z] - x0) / 2, (fy[f - 1] + 10 - fy[0]) / 2, (cut[z + 1] - cut[z]) / 2, (fy[f] - fy[f - 1] - 10) / 2); } }
      c.save(); c.globalCompositeOperation = 'color'; c.imageSmoothingEnabled = false; c.drawImage(this.paperC, x0, fy[0], 804, 400); c.restore(); return;
    }
    if (L.bg === 'open' || L.bg === 'tunnel') return;
    const v0 = w.cam.x - W / 2 / w.cam.zoom - 100, v1 = w.cam.x + W / 2 / w.cam.zoom + 100;
    this.panes(w, v0, v1, (x, y) => { const g = c.createLinearGradient(0, y, 0, y + 44); g.addColorStop(0, 'rgba(70,104,176,0.85)'); g.addColorStop(1, 'rgba(112,128,176,0.75)'); c.fillStyle = g; c.fillRect(x, y, 34, 44); c.fillStyle = 'rgba(14,16,30,0.9)'; c.fillRect(x + 16, y, 2, 44); c.fillRect(x, y + 20, 34, 2); c.save(); c.translate(x + 17, y + 22); c.rotate(0.3); c.fillStyle = 'rgba(58,42,36,1)'; c.fillRect(-22, -3, 44, 6); c.restore(); });
  },
  panes(w, v0, v1, fn) {
    const L = w.L; for (let x = Math.max(0, Math.floor(v0 / 480) * 480); x < Math.min(L.w, v1); x += 480) for (const fl of L.floors) if (x >= fl.x0 && x <= fl.x1 - 100) fn(x + 60, fl.y - 78, fl);
  },
  OBJ: { bed: 'cloth', sewing: 'cloth', hide: 'wood', medshelf: 'enamel', fridge: 'enamel', filter: 'metal', safe: 'metal', stove: 'rust', firebarrel: 'rust', heater: 'rust', fire: 'rust', barrel: 'wood', plant: 'leaf', garden: 'leaf', greenhouse: 'leaf', herbs: 'leaf', candle: 'brass', lantern: 'brass', musicbox: 'brass', signal: 'brass', goal: 'brass', keep: 'brass', keepspot: 'paper', radio: 'wood', tuner: 'metal', photo: 'paper', drawing: 'paper', painting: 'paper', cards: 'wood', jars: 'paper', pantry: 'wood', workbench: 'wood', drawer: 'wood', bookshelf: 'wood', piano: 'wood', crate: 'wood', coop: 'wood', stash: 'wood', raincatcher: 'metal', potrack: 'metal', buttons: 'metal', exit: 'metal', smoke: 'metal', nails: 'metal', glass: 'ice', wire: 'metal', rubble: 'stone', window: 'ice', brick: 'stone', clothesline: 'cloth' },
  obj(o) {
    let k = this.OBJ[o.type]; if (o.type === 'cont') k = o.kind === 'locker' ? 'locker' : o.kind === 'cabinet' ? 'cabinet' : 'wood'; if (o.type === 'hide') k = o.kind === 'coats' ? 'cloth' : o.kind === 'rubble' || o.kind === 'pillar' || o.kind === 'stairs' ? 'stone' : 'wood';
    return this.R[k] || this.R.wood;
  },
  npc(n) { return this.R['n_' + n.type] || this.R.n_civ; },
  building(o) { return o && o.dawn ? this.R.blockDawn : this.R.block; },

  /* ---------- light with shadows ---------- */
  segs(w) {
    const L = w.L, out = []; let key = '';
    for (const b of L.blockers) key += b.open ? '1' : b.type === 'shutter' ? 's' + Math.round(num(b.prog) * 9) : '0';
    for (const o of L.objs) if (o.type === 'hole') key += 'h' + Math.round(o.x);
    if (w._sk === key && w._sg) return w._sg;
    L.floors.forEach((fl, f) => {                                          // slabs, broken where a ladder, a stair or a hole goes through
      const cuts = []; for (const l of L.ladders) if (l.fa === f) cuts.push([l.xa - (l.stairs ? 26 : 13), l.xa + (l.stairs ? 26 : 13)]);
      for (const o of L.objs) if (o.type === 'hole' && o.f === f) cuts.push([o.x - 23, o.x + 23]);
      cuts.sort((a, b) => a[0] - b[0]); let x = L.home ? 60 : fl.x0; const end = L.home ? 892 : fl.x1, y = fl.y + 10;
      for (const c of cuts) { if (c[0] > x) out.push([x, y, Math.min(c[0], end), y]); x = Math.max(x, c[1]); } if (x < end) out.push([x, y, end, y]);
    });
    for (const b of L.blockers) { if (b.open) continue; const y = w.floorY(b.f), y1 = b.type === 'gap' ? y - 22 : b.type === 'shutter' ? y - 80 + 78 * (1 - num(b.prog) * 0.9) : y + 10; out.push([b.x, y - 90, b.x, y1]); }
    if (!L.home && L.bg !== 'open') out.push([-20, L.floors[0].y - 99, L.w + 20, L.floors[0].y - 99]);      // the roof
    if (L.home) { const fy = CFG.home.floorsY; out.push([72, fy[0], 72, fy[4] + 12], [888, fy[0], 888, fy[3] - 78], [888, fy[3] + 10, 888, fy[4] + 12]); }
    w._sk = key; w._sg = out; w._sv = (w._sv || 0) + 1; return out;
  },
  /* what a light at (x, y) can see within r, between the angles a0 and a1; a flat list of points */
  seen(w, x, y, r, a0, a1) {
    const S = [], full = a0 == null; for (const s of this.segs(w)) if (Math.min(s[0], s[2]) < x + r && Math.max(s[0], s[2]) > x - r && Math.min(s[1], s[3]) < y + r && Math.max(s[1], s[3]) > y - r) S.push(s);
    const A = [], N = full ? 28 : 7, lo = full ? -Math.PI : a0, hi = full ? Math.PI : a1; for (let i = 0; i <= N; i++) A.push(lo + (hi - lo) * i / N);
    for (const s of S) for (let e = 0; e < 4; e += 2) { let a = Math.atan2(s[e + 1] - y, s[e] - x); if (!full) { while (a < lo - Math.PI) a += TAU; while (a > lo + Math.PI) a -= TAU; } if (a > lo && a < hi) A.push(a - 0.0006, a, a + 0.0006); }
    A.sort((p, q) => p - q); const pts = [];
    for (const a of A) {
      const dx = Math.cos(a), dy = Math.sin(a); let t = r;
      for (const s of S) { if (s[1] === s[3]) { if (dy > -1e-6 && dy < 1e-6) continue; const k = (s[1] - y) / dy; if (k > 0 && k < t) { const px = x + dx * k; if (px >= s[0] && px <= s[2]) t = k; } } else { if (dx > -1e-6 && dx < 1e-6) continue; const k = (s[0] - x) / dx; if (k > 0 && k < t) { const py = y + dy * k; if (py >= s[1] && py <= s[3]) t = k; } } }
      pts.push(x + dx * t, y + dy * t);
    }
    return pts;
  },
  /* every light in the world this frame */
  lamps(w) {
    const L = w.L, run = w.run, t = Game.time, out = [], calmed = Save.s.reduce, night = w.night || !L.home, bulbs = !(run.mods.blackout || w.o.blackout), fl = k => (calmed ? 1 : 1 + Math.sin(t * 13 + k) * 0.05 + Math.sin(t * 29 + k * 3) * 0.035);
    const add = (o, x, y, r, a, col, hz) => out.push({ o, x, y, r, a, col, hz: hz == null ? 0.2 : hz });
    for (const li of L.lights) { if (li.on === false || (li.bulb && !bulbs && w.night)) continue; const f = li.flick && !calmed ? (Math.sin(t * 19 + li.x) > 0.93 ? 0.45 : 1) : 1; add(li, li.x, w.floorY(li.f) - (L.home ? 62 : 72), li.r * (L.home ? 1.5 : 2.1), (night ? 0.92 : 0.3) * f, li.bulb === false ? '255,146,66' : '255,176,82', night ? 0.2 : 0.07); }
    for (const o of L.objs) {
      const y = w.floorY(o.f);
      if (o.type === 'candle' && (run.candleLit || (w.candle && w.candle.lit))) add(o, o.x, y - 40, 170 * (w.candle ? 0.5 + w.candle.str / 200 : 1), 0.95 * fl(1), '255,176,92', 0.3);
      else if (o.type === 'heater' && run.heaterOn) add(o, o.x, y - 20, 130, 0.7, '255,120,54');
      else if (o.type === 'firebarrel' && (run.barrelLit || o.lit)) add(o, o.x, y - 36, 230, 1 * fl(2), '255,136,60', 0.3);
      else if (o.type === 'fire') add(o, o.x, y - 30, 270, 1 * fl(3), '255,120,48', 0.4);
      else if (o.type === 'stove' && L.home) add(o, o.x, y - 18, 90, night ? 0.6 : 0.35, '255,116,48');
      else if (o.type === 'lantern' && (L.home || o.lit)) add(o, o.x, y - 12, 150, 0.8 * fl(4), '255,186,104');
      else if (o.type === 'signal' && o.done === 'signal') add(o, o.x, y - 50, 280, 1 * fl(5), '255,210,140', 0.4);
    }
    for (const s of w.surv) {
      if (s.down) continue; const y = w.entY(s) - 32;
      if (night && !s.hidden) out.push({ x: s.x, y, r: s.active ? 105 : 74, a: s.active ? 0.44 : 0.3, col: '150,176,230', hz: 0 });
      if (s.lantern) out.push({ x: s.x + s.face * 11, y: y + 6, r: s.lantern.dim ? 150 : 250, a: 0.95 * fl(s.x), col: '255,184,104', hz: 0.24 });
      if (s.light && !s.hidden) out.push({ x: s.x + s.face * 7, y: y + 2, r: CFG.light.cone * 1.5, a: 1, col: '232,238,255', hz: 0.17, a0: (s.face > 0 ? 0 : Math.PI) - CFG.light.half, a1: (s.face > 0 ? 0 : Math.PI) + CFG.light.half });
    }
    if (night) for (const n of w.npcs) {
      if (n.gone) continue; const y = w.entY(n) - 34;
      if (n.type === 'patrol' || n.type === 'census') { const hot = n.st === 'chase' || n.st === 'hostile', mid = n.face > 0 ? 0.05 : Math.PI - 0.05; if (n.st !== 'stun' && !n.tame) out.push({ x: n.x + n.face * 8, y, r: num(n.T.vis, 200) * w.diff.vision * 1.05, a: 0.62 + num(n.aw) * 0.3, col: hot ? '255,120,84' : '255,226,176', hz: 0, a0: mid - 0.3, a1: mid + 0.3 }); }
      if (n.T.hostile && !n.tame) out.push({ x: n.x, y: y + 8, r: 62, a: 0.3, col: '190,160,170', hz: 0 }); else out.push({ x: n.x, y: y + 12, r: 60, a: 0.34, col: '220,190,150', hz: 0 });
    }
    return out;
  },
  ambient(w) {
    const L = w.L, run = w.run, cold = w.slowT > 0 ? 0.8 : 1;
    if (L.home && !w.night) { const k = this.dayK(w), d = clamp((k - 0.62) / 0.38, 0, 1), m = clamp(1 - k / 0.2, 0, 1), u = this.dull(w); return { out: [1, 1 - d * 0.16, 1 - d * 0.22].map(v => v * (0.86 + 0.14 * u)), in: [0.9 - d * 0.34 - m * 0.06, 0.86 - d * 0.42 - m * 0.08, 0.86 - d * 0.32 - m * 0.02] }; }
    const dk = clamp(num(L.dark, 0.84), 0, 1), f = (run.mods.fog || run.weather === 'fog' ? 1.12 : 1) * cold * (1.3 - (dk - 0.7) * 1.4);
    if (L.home) return { out: [0.62, 0.68, 0.9], in: [0.3 * cold, 0.33 * cold, 0.52 * cold] };
    const open = L.bg === 'open'; return { out: [0.7, 0.76, 0.98], in: (open ? [0.36, 0.42, 0.62] : [0.235, 0.265, 0.43]).map(v => v * f) };
  },
  light(ctx, w, shx, shy) {
    const l = Render.lctx, ls = Render.ls, c = w.cam, z = c.zoom, L = w.L, night = w.night || !L.home, X = x => (x - c.x + shx) * z + W / 2, Y = y => (y - c.y + shy) * z + H / 2;
    const am = this.ambient(w), rgb = a => 'rgb(' + a.map(v => Math.round(clamp(v, 0, 1) * 255)).join(',') + ')';
    l.setTransform(ls, 0, 0, ls, 0, 0); l.globalCompositeOperation = 'source-over'; l.globalAlpha = 1; l.fillStyle = rgb(am.out); l.fillRect(0, 0, W, H);
    l.fillStyle = rgb(am.in);
    if (L.home) { const fy = CFG.home.floorsY; l.fillRect(X(66), Y(fy[0] + 6), (894 - 66) * z, (fy[4] - fy[0] + 14) * z); l.fillStyle = rgb(am.out.map(v => v * (night ? 0.5 : 0.8))); l.fillRect(0, Y(fy[4] + 20), W, H); }
    else if (L.bg !== 'open') { const top = L.floors[0].y - 100; l.fillRect(X(-20), Y(top), (L.w + 40) * z, H * 3); }
    else { const g = l.createLinearGradient(0, Y(L.floors[0].y - 120), 0, Y(L.floors[L.floors.length - 1].y)); g.addColorStop(0, rgb(am.out)); g.addColorStop(1, rgb(am.in)); l.fillStyle = g; l.fillRect(0, 0, W, H); }
    l.globalCompositeOperation = 'lighter';
    // windows: daylight or moonlight falling across the floor
    if (L.home) {
      const fy = CFG.home.floorsY, k = this.dayK(w), d = clamp((k - 0.6) / 0.4, 0, 1), col = night ? '96,130,214' : d > 0.05 ? '255,' + Math.round(214 - d * 70) + ',' + Math.round(170 - d * 90) : '255,240,214', a = night ? 0.42 : 0.5 * this.dull(w);
      for (const f of [1, 2]) { const g = l.createLinearGradient(X(78), 0, X(330), 0); g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); l.fillStyle = g; l.beginPath(); l.moveTo(X(78), Y(fy[f] - 70)); l.lineTo(X(330), Y(fy[f] + 4)); l.lineTo(X(130), Y(fy[f] + 4)); l.lineTo(X(78), Y(fy[f] - 30)); l.fill(); }
    } else if (L.bg !== 'tunnel' && L.bg !== 'open') {
      const a = w.run.weather === 'fog' ? 0.3 : 0.62; this.panes(w, c.x - W / 2 / z - 160, c.x + W / 2 / z + 100, (x, y, fl) => { l.fillStyle = 'rgba(120,156,232,0.75)'; l.fillRect(X(x), Y(y), 34 * z, 44 * z); const g = l.createLinearGradient(0, Y(y + 10), 0, Y(fl.y + 6)); g.addColorStop(0, 'rgba(110,146,226,' + a + ')'); g.addColorStop(1, 'rgba(90,122,206,' + a * 0.35 + ')'); l.fillStyle = g; l.beginPath(); l.moveTo(X(x), Y(y)); l.lineTo(X(x + 34), Y(y)); l.lineTo(X(x + 104), Y(fl.y + 8)); l.lineTo(X(x + 34), Y(fl.y + 8)); l.fill(); });
    }
    const list = this.lamps(w).filter(q => { const x = X(q.x), y = Y(q.y), r = q.r * z; return x > -r && x < W + r && y > -r && y < H + r; });
    const path = (g, q) => { const p = q.p; g.beginPath(); if (q.a0 != null) g.moveTo(X(q.x), Y(q.y)); for (let i = 0; i < p.length; i += 2) g.lineTo(X(p[i]), Y(p[i + 1])); g.closePath(); };
    this.segs(w);
    for (const q of list) {
      const o = q.o; if (o && o._p && o._pv === w._sv && o._pr === Math.round(q.r / 6) && o._px === q.x) q.p = o._p; else { q.p = this.seen(w, q.x, q.y, q.r, q.a0, q.a1); if (o) { o._p = q.p; o._pv = w._sv; o._pr = Math.round(q.r / 6); o._px = q.x; } }
      const x = X(q.x), y = Y(q.y), r = q.r * z, g = l.createRadialGradient(x, y, 0, x, y, r), a = q.a; g.addColorStop(0, 'rgba(' + q.col + ',' + clamp(a, 0, 1) + ')'); g.addColorStop(0.22, 'rgba(' + q.col + ',' + clamp(a * 0.78, 0, 1) + ')'); g.addColorStop(0.58, 'rgba(' + q.col + ',' + clamp(a * 0.27, 0, 1) + ')'); g.addColorStop(1, 'rgba(' + q.col + ',0)');
      l.fillStyle = g; path(l, q); l.fill();
    }
    l.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(Render.lc, 0, 0, W, H);
    // the air itself catches the light, and dust turns in it
    if (!Save.s.lowfx) {
      ctx.globalCompositeOperation = 'screen'; const t = Game.time;
      for (const q of list) {
        if (!q.hz) continue; const x = X(q.x), y = Y(q.y), r = q.r * z * 0.8, g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(' + q.col + ',' + q.hz * Math.min(1, q.a) + ')'); g.addColorStop(0.4, 'rgba(' + q.col + ',' + q.hz * 0.3 * q.a + ')'); g.addColorStop(1, 'rgba(' + q.col + ',0)'); ctx.fillStyle = g; path(ctx, q); ctx.fill();
        if (q.o && night && Parts.quality > 0.5 && !Save.s.reduce) { ctx.fillStyle = 'rgba(255,228,180,0.55)'; for (let i = 0; i < 9; i++) { const h = Math.sin(q.x * 1.7 + i * 12.9) * 0.5 + 0.5, dx = Math.sin(t * (0.12 + h * 0.1) + i * 2.4) * q.r * 0.34, dy = ((t * (3 + h * 4) + i * 11 + h * 60) % 62) - 6; ctx.globalAlpha = 0.25 + 0.5 * h * Math.abs(Math.sin(t * 0.9 + i)); ctx.fillRect(X(q.x + dx), Y(q.y + dy), 1.3, 1.3); } ctx.globalAlpha = 1; }
      }
    }
    ctx.restore();
  },
  /* a guard's sight: warm while calm, amber when unsure, red when you are seen (the glyph above says the same thing) */
  sight(ctx, w, n, y, hot) {
    const col = hot ? '255,96,66' : n.aw > 0.35 || n.st === 'investigate' || n.st === 'search' ? '255,178,66' : '255,232,186', a = hot ? 0.34 : 0.1 + n.aw * 0.2;
    if (n.type === 'dog') { ctx.fillStyle = 'rgba(' + col + ',' + a * 0.7 + ')'; ctx.beginPath(); ctx.ellipse(n.x, y + 22, n.T.vis * 0.6, 26, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(' + col + ',' + (a + 0.12) + ')'; ctx.lineWidth = 1; ctx.stroke(); return; }
    let len = n.T.vis * w.diff.vision * 0.85; for (const b of w.L.blockers) if (b.f === n.f && !b.open && (b.x - n.x) * n.face > 0 && Math.abs(b.x - n.x) < len) len = Math.abs(b.x - n.x);
    const x0 = n.x + n.face * 5, x1 = n.x + n.face * len, g = ctx.createLinearGradient(n.x, 0, x1, 0); g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(1, 'rgba(' + col + ',' + a * 0.12 + ')'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y - 30); ctx.lineTo(x1, y + 32); ctx.fill();
    ctx.strokeStyle = 'rgba(' + col + ',' + (Save.s.colorblind ? 0.6 : 0.26 + a * 0.5) + ')'; ctx.lineWidth = 1; if (Save.s.colorblind) ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x1, y - 30); ctx.lineTo(x0, y); ctx.lineTo(x1, y + 32); ctx.stroke(); ctx.setLineDash([]);
  },
  vignette(ctx) {
    if (!this.vg) { const v = this.vg = document.createElement('canvas'); v.width = 240; v.height = 135; const c = v.getContext('2d'), g = c.createRadialGradient(120, 64, 62, 120, 67, 146); g.addColorStop(0, 'rgba(5,7,18,0)'); g.addColorStop(1, 'rgba(5,7,18,0.52)'); c.fillStyle = g; c.fillRect(0, 0, 240, 135); }
    ctx.drawImage(this.vg, 0, 0, W, H);
  }
};
Night.R = (function () {
  const r = Night.ramp.bind(Night);
  return {
    base: r([9, 12, 22], [70, 78, 100], [255, 250, 240], 0.86), glow: r([12, 12, 20], [150, 120, 90], [255, 236, 204], 0.8),
    skyNight: r([7, 10, 24], [58, 72, 124], [232, 236, 248], 0.62), skyDay: r([34, 40, 58], [104, 122, 148], [238, 240, 238], 0.72),
    home: r([26, 20, 22], [132, 120, 108], [250, 240, 220], 0.62), homeNight: r([20, 18, 28], [126, 116, 112], [250, 238, 214], 0.62),
    block: r([8, 11, 26], [62, 72, 118], [255, 214, 140], 0.72), blockDawn: r([40, 34, 56], [150, 116, 122], [255, 232, 196], 0.85),
    scene: r([9, 11, 26], [84, 88, 134], [255, 230, 184], 0.72),
    wood: r([24, 14, 12], [132, 86, 52], [240, 206, 158], 0.62), metal: r([14, 18, 28], [98, 114, 134], [230, 238, 244], 0.62), enamel: r([20, 26, 30], [146, 160, 152], [250, 252, 244], 0.62),
    locker: r([12, 22, 24], [78, 112, 104], [220, 236, 220], 0.62), cabinet: r([26, 16, 14], [150, 92, 60], [246, 214, 168], 0.62), cloth: r([26, 12, 18], [140, 74, 78], [246, 214, 196], 0.62),
    leaf: r([10, 22, 14], [70, 120, 62], [214, 236, 150], 0.62), brass: r([28, 16, 8], [178, 122, 44], [255, 236, 176], 0.62), rust: r([26, 12, 10], [150, 72, 42], [255, 206, 140], 0.62),
    paper: r([30, 22, 20], [176, 152, 116], [255, 246, 222], 0.62), stone: r([18, 18, 26], [104, 102, 112], [226, 224, 220], 0.62), ice: r([10, 18, 34], [92, 128, 176], [236, 246, 255], 0.62),
    n_patrol: r([14, 18, 30], [92, 108, 138], [240, 244, 250], 0.62), n_census: r([18, 20, 20], [98, 104, 84], [244, 240, 214], 0.62), n_scav: r([22, 12, 22], [122, 78, 104], [250, 224, 226], 0.62),
    n_raider: r([24, 10, 12], [142, 62, 52], [255, 218, 188], 0.62), n_dog: r([22, 14, 10], [126, 92, 60], [250, 226, 180], 0.62), n_civ: r([22, 20, 18], [138, 122, 96], [252, 238, 208], 0.62), n_cat: r([24, 14, 8], [166, 104, 48], [255, 230, 180], 0.62)
  };
})();
Night.WALK = [[[7, 7, 18], [74, 76, 138], [255, 222, 186]], [[12, 7, 12], [136, 78, 70], [255, 216, 160]], [[3, 11, 17], [36, 104, 118], [206, 246, 236]], [[13, 5, 8], [160, 62, 38], [255, 208, 126]], [[9, 13, 27], [104, 128, 184], [255, 242, 238]]].map(p => Night.ramp(p[0], p[1], p[2], 0.72));

/* ---------- which ramp each scene is painted with ---------- */
(function () {
  const world = Render.world;                                             // glows and outlines take a warm white
  const glows = Polish.glows; Polish.glows = function () { if (!Night.on()) return glows.apply(this, arguments); const q = RAMP; RAMP = Night.R.glow; try { return glows.apply(this, arguments); } finally { RAMP = q; } };
  Render.world = function () { const q = RAMP; try { return world.apply(this, arguments); } finally { RAMP = q; } };
  const tint = (C, pick) => { const f = C.prototype.render; C.prototype.render = function () { if (!Night.on()) return f.apply(this, arguments); const q = RAMP; RAMP = pick(this); try { return f.apply(this, arguments); } finally { RAMP = q; } }; };
  for (const C of [CutsceneScene, EndingScene, StoryMapScene, InterludeScene, CreditsScene, FieldGuideScene, DawnReportScene]) tint(C, () => Night.R.scene);
  tint(WalkScene, s => Night.WALK[s.L ? s.L.ch : 0]); tint(WalkInterludeScene, s => Night.WALK[clamp(num(s.p.chapter != null ? s.p.chapter : s.ch), 0, 4)]); tint(WalkMenuScene, () => Night.WALK[0]);
})();
function hookNight() {
  const render = Game.render;
  Game.render = function () { RAMP = Night.on() ? Night.R.base : null; return render.call(this); };
  window.lockdownSettings = () => (Save.data ? Save.s : null);
  try { if (document.fonts && document.fonts.load) for (const f of ['500 16px "LD Sans"', '700 16px "LD Sans"', '900 40px "LD Sign"', '500 16px "LD Serif"', '700 16px "LD Serif"']) document.fonts.load(f); } catch (e) { /* the fallback letters will do */ }
}
