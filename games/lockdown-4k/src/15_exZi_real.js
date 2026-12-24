/* ==========================================================================
   SECTION 52: LOCKDOWN 4K - THE WORLD
   Rooms, streets, furniture and finds are pictures modelled and lit in 3D and
   packed into gfx/. This section loads them and lays them out exactly where
   the drawn versions stood, so nothing about how the game plays has moved.
   If a picture is missing or still loading, the older drawing stands in.
   ========================================================================== */
const Real = {
  im: {}, n: 0, got: 0, started: false,
  on() { return Night.on() && Save.s.look !== 'night'; },
  /* ---------- pictures ---------- */
  img(k) {
    const q = this.im[k]; if (q) return q.ok ? q.i : null;
    const o = this.im[k] = { ok: false, i: new Image() }; this.n++; const done = ok => { o.ok = ok; this.got++; };
    o.i.onload = () => { if (o.i.decode) o.i.decode().then(() => done(true), () => done(true)); else done(true); }; o.i.onerror = () => done(false); o.i.src = ART_BASE + k + '.webp'; return null;
  },
  start() {
    if (this.started) return; this.started = true; const sheets = {}; for (const k in ART_INDEX) sheets[ART_INDEX[k][0]] = 1;
    for (const k of Object.keys(sheets).sort()) this.img(k);
    for (const k of ['home' + this.skin(), 'sky_night', 'sky_day', 'sky_dusk', 'city_far_n0', 'city_far_n1', 'city_mid_n0', 'city_mid_n1', 'bay_void0', 'bay_ground0', 'flame', 'smoke', 'facade']) this.img(k);
    if (Save.data) for (const id of Save.data.group || []) Folk.get(id);
    const go = () => { try { this.more(); } catch (e) { /* the drawn versions stand in */ } if (!this.all) setTimeout(go, 60); }; setTimeout(go, 300);
  },
  /* the rest arrives quietly while the menu is up */
  LATER: ['city_far_d0', 'city_far_d1', 'city_mid_d0', 'city_mid_d1', 'bay_shop0', 'bay_shop1', 'bay_clinic0', 'bay_clinic1', 'bay_school0', 'bay_school1', 'bay_flats0', 'bay_flats1', 'bay_brick0', 'bay_brick1', 'bay_nave0', 'bay_nave1', 'bay_tunnel0', 'bay_tunnel1', 'bay_timber0', 'bay_timber1', 'bay_frame0', 'bay_frame1', 'bay_bridge0', 'cut_candle', 'walk_b0', 'walk_t0', 'walk_b1', 'walk_t1', 'walk_b2', 'walk_t2', 'walk_b3', 'walk_t3', 'walk_b4', 'walk_t4'],
  PEOPLE: ['gc_peak', 'gc_helmet', 'gc_fur', 'gc_mask', 'gc_captain', 'census', 'mg_hood', 'mg_beanie', 'mg_kid', 'mg_boss', 'mg_widow', 'raider', 'civ_man', 'civ_woman', 'civ_youth'],
  more() {
    if (this.got < this.n - 1 || Folk.want > 1) return;
    const ks = this.LATER.filter(q => !this.im[q]).slice(0, 3); if (ks.length) { for (const k of ks) this.img(k); return; }
    for (const p of this.PEOPLE.concat(SURV_ORDER).filter(q => !Folk.m[q]).slice(0, 2)) Folk.get(p); if (this.got >= this.n && Folk.want === 0 && !this.LATER.some(q => !this.im[q]) && !this.PEOPLE.concat(SURV_ORDER).some(q => !Folk.m[q])) this.all = true;
  },
  loaded() { return this.started && this.got >= this.n && Folk.want === 0; },
  frac() { return this.n ? this.got / this.n : 0; },
  skin() { const p = Save.data && (SKINS[Save.data.equip.skin] || SKINS.plain).pat; return clamp(num(p) | 0, 0, 4); },
  has(n) { const a = ART_INDEX[n]; return !!(a && this.img(a[0])); },
  /* one picture with its foot at (x, y); o: s size, f flip, a alpha, top: nothing is drawn above this line */
  spr(c, n, x, y, o) {
    const a = ART_INDEX[n]; if (!a) return false; const im = this.img(a[0]); if (!im) return false; const s = o && o.s || 1, k = s / a[7], al = o && o.a;
    let sy = a[2], sh = a[4], dy = a[6] * s; if (o && o.top != null) { const cut = o.top - (y + dy); if (cut > 0) { sy += cut / k; sh -= cut / k; dy += cut; if (sh <= 0) return true; } }
    if (al != null) c.globalAlpha = al;
    if (o && o.f) { c.save(); c.translate(x, y); c.scale(-1, 1); c.drawImage(im, a[1], sy, a[3], sh, a[5] * s, dy, a[3] * k, sh * k); c.restore(); } else c.drawImage(im, a[1], sy, a[3], sh, x + a[5] * s, y + dy, a[3] * k, sh * k);
    if (al != null) c.globalAlpha = 1; return true;
  },
  /* a strip of a repeating wall picture between x0 and x1; z range picks the rows (units above the foot line) */
  strip(c, n, x0, x1, y, zTop, z0, z1, per, off) {
    const im = this.img(n); if (!im) return false; per = per || 480; const p = im.width / per, a = z1 == null ? zTop : z1, b = z0 == null ? zTop - im.height / p : z0; let x = Math.floor((x0 - (off || 0)) / per) * per + (off || 0);
    for (; x < x1; x += per) { const u = Math.max(x, x0), v = Math.min(x + per, x1); if (v - u < 0.05) continue; const e = v === x + per ? 0.15 : 0; c.drawImage(im, (u - x) * p, (zTop - a) * p, (v - u) * p, (a - b) * p, u, y - a, v - u + e, a - b); } return true;
  },
  inside(p, x, y) { let r = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if ((p[i + 1] > y) !== (p[j + 1] > y) && x < (p[j] - p[i]) * (y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) r = !r; return r; },
  mult(c, col, x, y, w, h) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = col; c.fillRect(x, y, w, h); c.restore(); },
  soft(c, x, y, rx, ry, a) { if (!this.blob) { const v = this.blob = document.createElement('canvas'); v.width = v.height = 64; const g = v.getContext('2d'), q = g.createRadialGradient(32, 32, 2, 32, 32, 32); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(0.5, 'rgba(0,0,0,0.5)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); } c.globalAlpha = a; c.drawImage(this.blob, x - rx, y - ry, rx * 2, ry * 2); c.globalAlpha = 1; },
  /* a burning flame, w x h units, foot at (x, y) */
  flame(c, x, y, w, h, ph, a) {
    const im = this.img('flame'); if (!im) return false; const F = 32, cw = im.width / 8, ch = im.height / 4, t = Save.s.reduce ? 3 : Game.time * 18 + (ph || 0) * 7, i = ((Math.floor(t) % F) + F) % F, j = (i + 1) % F, k = t - Math.floor(t);
    c.save(); c.globalCompositeOperation = 'lighter'; for (const [q, al] of [[i, 1 - k], [j, k]]) { c.globalAlpha = al * (a == null ? 1 : a); c.drawImage(im, (q % 8) * cw, Math.floor(q / 8) * ch, cw, ch, x - w / 2, y - h, w, h); } c.restore(); return true;
  },
  candle(c, x, y, k) {
    const t = Game.time, sw = Save.s.reduce ? 0 : Math.sin(t * 7) * 0.5 + Math.sin(t * 17) * 0.25, h = (6.4 + (Save.s.reduce ? 0 : Math.sin(t * 13) * 0.5)) * k; c.save(); c.globalCompositeOperation = 'lighter';
    let g = c.createRadialGradient(x, y - h * 0.45, 0, x, y - h * 0.45, 17 * k); g.addColorStop(0, 'rgba(255,170,70,0.55)'); g.addColorStop(0.25, 'rgba(255,130,40,0.18)'); g.addColorStop(1, 'rgba(255,110,30,0)'); c.fillStyle = g; c.fillRect(x - 18 * k, y - 22 * k, 36 * k, 36 * k);
    g = c.createLinearGradient(0, y, 0, y - h); g.addColorStop(0, 'rgba(80,120,255,0.5)'); g.addColorStop(0.18, 'rgba(255,150,50,0.85)'); g.addColorStop(0.55, 'rgba(255,226,150,1)'); g.addColorStop(1, 'rgba(255,170,60,0.75)'); c.fillStyle = g;
    c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x - 1.9 * k, y - h * 0.18, x - 1.3 * k + sw * 0.4, y - h * 0.62, x + sw * k, y - h); c.bezierCurveTo(x + 1.3 * k + sw * 0.4, y - h * 0.62, x + 1.9 * k, y - h * 0.18, x, y); c.fill(); c.restore();
  },

  /* ---------- sky and city ---------- */
  sky(c, camX, night, w) {
    const k = w ? Night.dayK(w) : 0.4, S = (n, a) => { const im = this.img(n); if (!im) return false; const wd = 1920, x0 = -((camX * 0.02 + 300) % wd); c.globalAlpha = a; for (let x = x0; x < W; x += wd) c.drawImage(im, x, -20, wd + 0.5, 480); c.globalAlpha = 1; return true; };
    c.fillStyle = night ? '#0a1020' : '#8a98a8'; c.fillRect(0, 0, W, H); if (night) return S('sky_night', 1);
    const r = S('sky_day', 1), dusk = clamp((k - 0.55) / 0.35, 0, 1), dawn = clamp(1 - k / 0.18, 0, 1), a = Math.max(dusk, dawn * 0.8) * (0.5 + 0.5 * (w ? Night.dull(w) : 1)); if (a > 0.02) S('sky_dusk', a); this.duskA = a; return r;
  },
  backdrop(c, camX, night, o) {
    const w = o && o.w; if (!this.sky(c, camX, night, w)) return false; const t = Game.time, sfx = night ? 'n' : 'd';
    const layer = (n, par, y, per, hgt) => { const off = camX * par; for (let i = Math.floor(off / per); i * per - off < W; i++) { const j = ((i % 2) + 2) % 2, im = this.img(n + '_' + sfx + j); if (im) c.drawImage(im, i * per - off, y, per + 0.4, hgt); } };
    layer('city_far', 0.12, 118, 1200, 330); const g = c.createLinearGradient(0, 230, 0, 460); g.addColorStop(0, night ? 'rgba(58,70,108,0)' : 'rgba(196,206,214,0)'); g.addColorStop(1, night ? 'rgba(58,66,100,0.5)' : 'rgba(200,206,210,0.62)'); c.fillStyle = g; c.fillRect(0, 230, W, H - 230);
    // smoke still climbing from the far bank
    const sm = this.img('smoke'); if (sm && !Save.s.lowfx) for (let i = 0; i < 3; i++) { const sx = ((i * 520 + 180 - camX * 0.14) % 1500 + 1500) % 1500 - 200; for (let q = 0; q < 7; q++) { const p = ((t * 0.018 + q / 7 + i * 0.3) % 1), r = 26 + p * 90; c.globalAlpha = Math.sin(p * Math.PI) * (night ? 0.34 : 0.30); c.drawImage(sm, ((q + i) % 4) * 256, night ? 256 : 0, 256, 256, sx + p * 120 + Math.sin(p * 5 + i) * 16 - r, 270 - p * 230 - r, r * 2, r * 2); } c.globalAlpha = 1; }
    layer('city_mid', 0.3, 186, 1200, 270); const mist = c.createLinearGradient(0, 350, 0, 456); mist.addColorStop(0, night ? 'rgba(40,50,82,0)' : 'rgba(186,192,198,0)'); mist.addColorStop(1, night ? 'rgba(34,42,70,0.62)' : 'rgba(178,184,190,0.55)'); c.fillStyle = mist; c.fillRect(0, 350, W, 106);
    // the embankment road at the foot of the houses
    const road = c.createLinearGradient(0, 455, 0, H); road.addColorStop(0, night ? '#181d2c' : '#83868a'); road.addColorStop(0.35, night ? '#0e121e' : '#5d5f63'); road.addColorStop(1, night ? '#080a12' : '#3c3d41'); c.fillStyle = road; c.fillRect(0, 455, W, H - 455);
    if (this.img('bay_ground0') && !(o && o.noWindow)) { const off = -((camX * 0.3) % 480); this.strip(c, 'bay_ground0', 0, W, 478, 40, -30, 8, 480, off); this.mult(c, night ? 'rgb(58,68,104)' : 'rgb(206,208,214)', 0, 440, W, 68); }
    if (!night && this.duskA > 0.02) { const d = this.duskA, q = c.createLinearGradient(0, 110, 0, 400); q.addColorStop(0, 'rgb(255,255,255)'); q.addColorStop(1, 'rgb(' + Math.round(255 - 20 * d) + ',' + Math.round(255 - 78 * d) + ',' + Math.round(255 - 104 * d) + ')'); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = q; c.fillRect(0, 110, W, H - 110); c.restore(); }
    return true;
  },

  /* ---------- which walls, colours and furnishings each place has ---------- */
  SITE: {
    pharmacy: ['clinic', '#f2f6ee', 'counter bottles vending potplant filing mirrorstand', 'cross clock noticeboard'], market: ['open', '#fff', 'stall1 stall2 cabbages crates barrier drums lamppost', 'graffiti0 noticeboard'],
    metro: ['tunnel', '#eef4f4', 'seats vending barrier phonebox drums', 'clock graffiti1'], school: ['school', '#fff6e4', 'schooldesks filing potplant desk seats', 'noticeboard clock'],
    apartments: ['flats', '#fff', 'sofa armchair dining potplant drums', 'clock graffiti2'], hospital: ['clinic', '#eef4f8', 'hospbed wheelchair xraytrolley seats filing', 'glow_xray clock noticeboard'],
    church: ['nave', '#fff4e6', 'pews candelabra pews ropes', ''], bridge: ['bridge', '#eef2f8', 'wreck sandbags barrier lamppost fence tyres', ''],
    lockup: ['brick', '#e4ecf4', 'desk filing barrier crates seats', 'noticeboard clock graffiti1'], bakery: ['shop', '#fff0dc', 'oven counter crates bottles', 'clock'], laundromat: ['clinic', '#e6f2fa', 'washers seats washers vending', 'clock noticeboard'],
    library: ['school', '#fff2dc', 'desk filing seats potplant armchair', 'clock noticeboard'], garage: ['brick', '#fff', 'wreck tyres drums crates tyres', 'clock graffiti0'], clinic: ['clinic', '#f0f6f4', 'hospbed xraytrolley wheelchair filing seats', 'glow_xray cross clock'],
    hotel: ['flats', '#fff2ea', 'sofa armchair potplant dining desk', 'clock'], warehouse: ['timber', '#f6f2ea', 'crates drums crates ropes boat', 'graffiti2'], cinema: ['nave', '#ffe6e0', 'seats vending seats ropes', 'curtain clock'],
    firehouse: ['brick', '#fff0ea', 'hosetower drums tyres weights desk', 'clock noticeboard'], glasshouse: ['open', '#f0faec', 'greens tree potplant potplant2 greens', ''], tramdepot: ['tunnel', '#f4eee4', 'tram drums crates tyres', 'clock graffiti1'],
    bookshop: ['shop', '#fff4e4', 'counter armchair potplant2 crates', 'clock noticeboard'], florist: ['shop', '#f0faee', 'greens potplant counter potplant2 bottles', 'clock'], tailor: ['flats', '#fff4ea', 'mannequin mirrorstand counter mannequin', 'clock curtain'],
    pub: ['timber', '#fff0e0', 'bar drums dining sofa', 'clock'], barber: ['shop', '#f4f6fa', 'barberchair mirrorstand barberchair bottles seats', 'clock'], gym: ['brick', '#f6f6fa', 'weights punchbag weights seats', 'clock graffiti0'],
    pool: ['tunnel', '#e2f4fa', 'seats potplant2 drums vending', 'clock'], observatory: ['nave', '#eaf0fa', 'telescope desk filing telescope', 'clock'], lighthouse: ['timber', '#eef4fa', 'boat ropes drums crates', 'clock'],
    ferry: ['open', '#f0f4fa', 'boat ropes seats barrier lamppost crates', 'clock'], ropeworks: ['timber', '#fff', 'ropes crates ropes drums', ''], brewery: ['brick', '#fff0e2', 'vat drums crates vat', 'clock'],
    cannery: ['brick', '#f0f4f4', 'conveyor crates vat drums conveyor', 'clock graffiti2'], theatre: ['nave', '#ffe8e4', 'seats curtain mannequin sofa ropes', ''], courthouse: ['school', '#fff6e8', 'desk pews filing potplant', 'clock noticeboard'],
    crypt: ['nave', '#e8ecf6', 'candelabra pews crates', ''], roofgardens: ['open', '#f2faf0', 'greens tree potplant greens fence', ''], signalbox: ['tunnel', '#f2ece2', 'desk filing drums tyres', 'clock noticeboard'], bunkerhall: ['tunnel', '#e8ecea', 'hospbed crates drums seats sandbags', 'clock noticeboard']
  },
  BGSTYLE: { shop: 'shop', hall: 'brick', flats: 'flats', nave: 'nave', tunnel: 'tunnel', open: 'open' },
  style(L) { const q = this.SITE[L.id]; return q || [this.BGSTYLE[L.bg] || 'brick', '#fff', 'crates drums barrier seats', 'clock graffiti0']; },
  /* furniture nobody can use, set where nothing that matters stands */
  dress(w) {
    const L = w.L; if (L._dr) return L._dr; const st = this.style(L), r = new RNG((hashStr(String(L.id)) ^ (num(L.seed, L.w) | 0) ^ 0x71c3) >>> 0), floorS = st[2] ? st[2].split(' ') : [], wallS = st[3] ? st[3].split(' ') : [], out = [], open = st[0] === 'open' || st[0] === 'bridge';
    L.floors.forEach((fl, f) => {
      const busy = []; const add = (x, h) => busy.push([x - h, x + h]); for (const o of L.objs) if (o.f === f) add(o.x, o.type === 'exit' ? 34 : 26); for (const l of L.ladders) { const e = l.stairs ? 60 : 22; if (l.fa === f || l.fb === f) { add(l.xa, e); add(l.xb, e); if (l.stairs) add((l.xa + l.xb) / 2, 60); } } for (const b of L.blockers) if (b.f === f) add(b.x, 34); for (const z of L.water) if (z.f === f) add((z.x0 + z.x1) / 2, (z.x1 - z.x0) / 2);
      const free = (a, b) => !busy.some(q => q[1] > a && q[0] < b); let x = fl.x0 + r.r(30, 120), k = r.i(0, 9);
      while (x < fl.x1 - 50 && floorS.length) { const n = 'd_' + floorS[k++ % floorS.length], a = ART_INDEX[n]; if (!a) { x += 40; if (k > 400) break; continue; } const s = open && f < L.floors.length - 1 && a[4] / a[7] > 90 ? 0.8 : 1, h = a[3] / a[7] * s / 2 - 3; let ok = false; for (let q = 0; q < 6 && !ok; q++) { if (x + h > fl.x1 - 14) break; if (free(x - h, x + h)) { out.push({ n, x, f, s, fl: r.chance ? r.chance(0.5) : r.r(0, 1) < 0.5 }); add(x, h); ok = true; } else x += 26; } x += h + r.r(60, 210); }
      if (wallS.length) for (let bx = Math.floor(fl.x0 / 160) * 160; bx < fl.x1 - 40; bx += 160) { const c = ((bx / 160) % 3 + 3) % 3; if (c === 0 || r.r(0, 1) < 0.62) continue; const n = 'd_' + wallS[r.i(0, wallS.length - 1)], px = bx + 80; if (px < fl.x0 + 40 || px > fl.x1 - 40 || !ART_INDEX[n] || out.some(q => q.f === f && Math.abs(q.x - px) < 70 && /tower|curtain|oven|vat|vending|phone/.test(q.n))) continue; if (L.objs.some(o => o.f === f && Math.abs(o.x - px) < 34 && (o.type === 'exit' || o.kind === 'pillar' || o.kind === 'wardrobe'))) continue; if (L.ladders.some(l => (l.fa === f || l.fb === f) && Math.abs(l.xa - px) < 90)) continue; out.push({ n, x: px, f, s: 1, wall: 1 }); }
    });
    return (L._dr = out.sort((a, b) => (b.wall || 0) - (a.wall || 0)));
  },

  /* ---------- a site ---------- */
  site(c, w) {
    const L = w.L, cam = w.cam, vw = W / 2 / cam.zoom + 60, x0 = cam.x - vw, x1 = cam.x + vw, nF = L.floors.length, gy = w.floorY(nF - 1), top = L.floors[0].y - 100, st = this.style(L), sty = st[0], t = Game.time, open = L.bg === 'open', a0 = Math.max(-18, x0), a1 = Math.min(L.w + 18, x1), look = !open && (sty === 'open' || sty === 'bridge') ? 'brick' : sty;
    if (!this.img('bay_void0')) return false; const bay = f => 'bay_' + look + ((f + (hashStr(String(L.id)) & 1)) % 2);
    const FF = open ? (sty === 'timber' ? null : 'frame') : null;
    // earth below
    c.fillStyle = '#0c0a09'; c.fillRect(x0, gy + 11, x1 - x0, 420); this.strip(c, 'bay_ground0', x0, x1, gy + 6, 40, -30, -9); const eg = c.createLinearGradient(0, gy + 12, 0, gy + 60); eg.addColorStop(0, 'rgba(8,7,8,0.35)'); eg.addColorStop(0.5, 'rgba(8,7,8,1)'); c.fillStyle = eg; c.fillRect(x0, gy + 12, x1 - x0, 60);
    if (!open) { for (let f = 0; f < nF; f++) { const y = L.floors[f].y; this.strip(c, 'bay_void0', a0, a1, y, 88, -12, 88); } this.strip(c, 'bay_void0', a0, a1, L.floors[0].y - 100, 88, -12, 0); this.mult(c, 'rgb(118,112,116)', a0, top, a1 - a0, gy - top + 12); }
    for (let f = 0; f < nF; f++) {
      const fl = L.floors[f], y = fl.y, a = Math.max(fl.x0, x0), b = Math.min(fl.x1, x1), last = f === nF - 1; if (b <= a) continue;
      if (open) {
        if (last) { this.strip(c, 'bay_ground0', x0, x1, y, 40, -30, 40); if (sty === 'bridge') this.strip(c, 'bay_bridge0', a, b, y, 88); }
        else if (sty === 'timber') this.strip(c, 'bay_timber' + (f % 2), a, b, y, 88); else if (sty === 'bridge') this.strip(c, 'bay_bridge0', a, b, y, 88); else this.strip(c, 'bay_frame' + (f % 2), a, b, y, 88);
      } else { if (!this.strip(c, bay(f), a, b, y, 88)) this.strip(c, 'bay_brick0', a, b, y, 88); }
      // the floor above, seen edge on, and the shade it throws on the wall under it
      if (!open || f > 0) { if (f === 0) this.strip(c, look === 'tunnel' ? 'bay_tunnel0' : 'bay_brick0', Math.max(-18, x0), Math.min(L.w + 18, x1), y - 100, 88, -12, 0); if (!open) { const g = c.createLinearGradient(0, y - 88, 0, y - 56); g.addColorStop(0, 'rgba(0,0,0,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(a, y - 88, b - a, 32); } }
      if (!open || !last) for (const ex of [fl.x0, fl.x1]) if (ex > 4 && ex < L.w - 4 && ex > x0 - 40 && ex < x1 + 40) { const d = ex === fl.x0 ? 1 : -1; if (!open) { const g = c.createLinearGradient(ex, 0, ex + d * 26, 0); g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(d > 0 ? ex : ex - 26, y - 88, 26, 100); } this.spr(c, 'rubble', ex + d * 12, y, { s: 0.55, f: d < 0 }); }
    }
    if (!open) { for (const [ex, d] of [[-18, 1], [L.w, -1]]) if (ex > x0 - 30 && ex < x1 + 30) { for (let f = 0; f < nF; f++) this.strip(c, 'bay_brick0', ex, ex + 18, L.floors[f].y, 88, -12, 88, 480, ex - 300); const g = c.createLinearGradient(ex, 0, ex + 18, 0); g.addColorStop(d > 0 ? 0 : 1, 'rgba(0,0,0,0.65)'); g.addColorStop(d > 0 ? 1 : 0, 'rgba(0,0,0,0.25)'); c.fillStyle = g; c.fillRect(ex, top, 18, gy - top + 12); } }
    if (st[1] !== '#fff' && !open) this.mult(c, st[1], a0, open ? L.floors[0].y - 88 : top, a1 - a0, gy - (open ? L.floors[0].y - 88 : top) + 12);
    if (open && w.run.weather === 'snow') for (const fl of L.floors) { c.fillStyle = 'rgba(232,238,248,0.8)'; const a = Math.max(fl.x0, x0), b = Math.min(fl.x1, x1); c.beginPath(); c.moveTo(a, fl.y - 5); for (let x = a; x <= b; x += 14) c.lineTo(x, fl.y - 6 - Math.sin(x * 0.11) - Math.sin(x * 0.037) * 1.4); c.lineTo(b, fl.y - 1); c.lineTo(a, fl.y - 1); c.fill(); }
    for (const d of this.dress(w)) if (d.x > x0 - 70 && d.x < x1 + 70) this.spr(c, d.n, d.x, w.floorY(d.f), { s: d.s, f: d.fl });
    // floor numbers by the stairs
    if (nF > 1) for (const l of L.ladders) for (const [f, x] of [[l.fa, l.xa], [l.fb, l.xb]]) { if (x < x0 || x > x1) continue; const y = w.floorY(f), n = nF - 1 - f, px = x + 22, py = y - 74; c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(px + 0.8, py + 1.2, 15, 17); c.fillStyle = '#23415c'; rrect(c, px, py, 15, 17, 1.4); c.fill(); c.strokeStyle = '#d8dcd4'; c.lineWidth = 0.6; rrect(c, px + 1, py + 1, 13, 15, 1); c.stroke(); txt(c, n === 0 ? 'G' : String(n), px + 7.5, py + 12.6, 11, '#e6e8e0', 'center', { outline: false, fixed: true }); }
    this.water(c, w, x0, x1); this.wire(c, w, x0, x1);
    const cp = L.collapse; if (cp && cp.active) { c.fillStyle = '#050404'; c.fillRect(cp.x, gy - 6, L.w - cp.x + 100, 40); for (let x = cp.x; x < Math.min(x1, cp.x + 500); x += 52) this.spr(c, 'rubble', x + 20, gy + 14 + ((x * 7) % 9), { s: 0.9, f: (x | 0) % 2 }); }
    for (const l of L.ladders) if (Math.max(l.xa, l.xb) > x0 - 30 && Math.min(l.xa, l.xb) < x1 + 30) this.ladder(c, w, l);
    for (const b of L.blockers) if (b.x > x0 - 30 && b.x < x1 + 30) this.blocker(c, w, b);
    if (open) for (let f = 0; f < nF; f++) { const ls = L.lights.filter(l => l.f === f).map(l => l.x).sort((p, q) => p - q), y = w.floorY(f) - 86; if (!ls.length) continue; c.strokeStyle = '#14161a'; c.lineWidth = 1.1; c.beginPath(); let px = L.floors[f].x0; c.moveTo(px, y - 6); for (const x of ls.concat([L.floors[f].x1])) { c.quadraticCurveTo((px + x) / 2, y + Math.min(12, (x - px) * 0.05), x, y); px = x; } c.stroke(); }   // one cable carries every lamp
    for (const l of L.lights) if (l.x > x0 - 20 && l.x < x1 + 20) this.lamp(c, l, l.x, w.floorY(l.f) - 74, w.floorY(l.f) - 88, sty === 'brick' || sty === 'timber' || open || sty === 'tunnel' ? 'pendant' : 'pendant');
    if (w.v12) for (const s of w.v12.smoke || []) if (s.x > x0 && s.x < x1) this.spr(c, 'rubble', s.x, w.floorY(s.f), { s: 0.8 });
    if (Polish.prints) for (const p of Polish.prints) { p.t -= (Game.rdt || 0.016); if (p.t > 0 && p.w === w && p.x > x0 && p.x < x1) { c.fillStyle = 'rgba(70,84,110,' + clamp(p.t / 14, 0, 1) * 0.5 + ')'; c.beginPath(); c.ellipse(p.x, p.y - 2, 2.6, 0.9, 0, 0, TAU); c.fill(); } }
    return true;
  },
  lamp(c, l, x, y, ceil) { this.spr(c, l.on === false ? 'pendant_dead' : 'pendant', x, y, { top: ceil, s: 0.8 }); },
  water(c, w, x0, x1) {
    const t = Save.s.reduce ? 0 : Game.time; for (const z of w.L.water) { if (z.x1 < x0 || z.x0 > x1) continue; const y = w.floorY(z.f), a = Math.max(z.x0, x0), b = Math.min(z.x1, x1), g = c.createLinearGradient(0, y - 11, 0, y + 9); g.addColorStop(0, 'rgba(92,124,132,0.55)'); g.addColorStop(0.35, 'rgba(34,58,64,0.80)'); g.addColorStop(1, 'rgba(12,22,26,0.92)'); c.fillStyle = g; c.beginPath(); c.moveTo(a, y + 9); c.lineTo(a, y - 9); for (let x = a; x < b; x += 6) c.lineTo(x, y - 9 + Math.sin(x * 0.09 + t * 1.6) * 0.5 + Math.sin(x * 0.031 - t) * 0.5); c.lineTo(b, y - 9); c.lineTo(b, y + 9); c.fill();
      c.save(); c.globalCompositeOperation = 'screen'; c.lineCap = 'round'; for (let k = 0; k < 4; k++) { c.strokeStyle = 'rgba(190,222,232,' + (0.30 - k * 0.06) + ')'; c.lineWidth = 0.7; c.beginPath(); for (let x = Math.ceil(a / 26) * 26; x < b; x += 26) { const h = PH(x | 0, 500 + k), ox = Math.sin(t * (0.5 + h) + x) * 7; if (h < 0.35) continue; c.moveTo(x + ox, y - 7.4 + k * 3); c.lineTo(x + ox + 6 + h * 12, y - 7.4 + k * 3); } c.stroke(); } c.restore(); }
  },
  wire(c, w, x0, x1) {
    for (const z of w.L.snipers) { if (z.x1 < x0 || z.x0 > x1) continue; const y = w.floorY(z.f), a = Math.max(z.x0, x0 - 20), b = Math.min(z.x1, x1 + 20); c.save(); c.beginPath(); c.rect(a, y - 3, b - a, 4); c.clip(); for (let x = z.x0 - 8; x < b; x += 12) { c.fillStyle = z.danger ? 'rgba(222,160,30,0.8)' : 'rgba(170,140,70,0.42)'; c.beginPath(); c.moveTo(x, y + 1); c.lineTo(x + 6, y + 1); c.lineTo(x + 10, y - 3); c.lineTo(x + 4, y - 3); c.fill(); } c.restore();
      for (const px of [z.x0, z.x1]) if (px > x0 - 30 && px < x1 + 30) { this.soft(c, px, y, 9, 2.4, 0.5); let g = c.createLinearGradient(px - 1.5, 0, px + 1.5, 0); g.addColorStop(0, '#3a3c3c'); g.addColorStop(0.4, '#a0a4a2'); g.addColorStop(1, '#2a2c2c'); c.fillStyle = g; c.fillRect(px - 1.2, y - 46, 2.4, 46); c.save(); c.translate(px, y - 52); c.rotate(Math.PI / 4); c.fillStyle = '#1a1a18'; c.fillRect(-7.6, -7.6, 15.2, 15.2); c.fillStyle = '#d8a21e'; c.fillRect(-6.8, -6.8, 13.6, 13.6); c.restore(); c.fillStyle = '#1a1a18'; c.beginPath(); c.arc(px, y - 54, 2.6, 0, TAU); c.fill(); c.fillRect(px - 0.6, y - 60, 1.2, 14); c.fillRect(px - 6, y - 54.6, 12, 1.2); } }
  },
  ladder(c, w, l) {
    const ya = w.floorY(l.fa), yb = w.floorY(l.fb), h = yb - ya, n = 'ladder';
    if (l.stairs) { const f = l.xa < l.xb, k = Math.abs(l.xa - l.xb) / 80, vs = h / 100; c.save(); c.translate(l.xb, yb); c.scale((f ? -1 : 1) * k, vs); const r = this.spr(c, l.broken ? 'stairs_broken' : 'stairs', 0, 0); c.restore(); return r; }
    const a = ART_INDEX[n]; if (!a || !this.img(a[0])) return false; this.spr(c, 'hatch', l.xa, ya); if (l.broken) c.globalAlpha = 1;
    c.save(); c.beginPath(); c.rect(l.xa - 16, ya - 6, 32, l.broken ? h * 0.35 : h + 8); c.clip(); for (let y = yb; y > ya - 6; y -= 44) this.spr(c, n, l.xa, y); c.restore(); return true;
  },
  blocker(c, w, b) {
    const y = w.floorY(b.f), run = w.run;
    if (b.type === 'door') {
      if (b.home) {
        const sh = b.hitT > 0 ? Math.sin(Game.time * 60) * 2 : 0; if (b.hitT > 0) b.hitT -= (Game.rdt || 0.016); const hh = 78 / 88;
        if (b.open) return this.spr(c, 'homedoor_open', b.x, y, { s: hh }); this.spr(c, 'homedoor', b.x + sh, y, { s: hh });
        for (let i = 0; i < (run.barricade || 0); i++) { c.save(); c.translate(b.x + sh, y - 16 - i * 17); c.rotate((i % 2 ? 1 : -1) * 0.09); this.spr(c, 'barboard', 0, 0); c.restore(); } return true;
      }
      this.spr(c, b.open ? 'door_open' : 'door_closed', b.x, y, { top: y - 88 }); if (b.locked && !b.open) this.spr(c, 'padlock', b.x, y); return true;
    }
    if (b.type === 'gap') return this.spr(c, 'gapwall', b.x, y, { top: y - 88 });
    if (b.type === 'shutter') { const hg = 78 * (1 - b.prog * 0.9), a = ART_INDEX.shutterslats, im = a && this.img(a[0]); if (im) { const k = 1 / a[7]; c.save(); c.beginPath(); c.rect(b.x - 12, y - 80, 24, hg); c.clip(); this.spr(c, 'shutterslats', b.x, y - 78 + hg); c.restore(); void k; } this.spr(c, 'shutterbox', b.x, y, { top: y - 88 }); return true; }
    return false;
  },

  /* ---------- home ---------- */
  home(c, w) {
    const im = this.img('home' + this.skin()); if (!im) return false; const Hc = CFG.home, fy = Hc.floorsY, x0 = Hc.x0 - 12, x1 = Hc.x1 + 12, run = w.run, t = Game.time, day = !w.night;
    c.fillStyle = '#0b0a0a'; c.fillRect(-300, fy[3] + 6, 1700, 420); this.strip(c, 'bay_ground0', -300, 66, fy[3] + 4, 40, -30, 6); this.strip(c, 'bay_ground0', x1 + 4, 1400, fy[3] + 4, 40, -30, 6); const eg = c.createLinearGradient(0, fy[3] + 14, 0, fy[3] + 90); eg.addColorStop(0, 'rgba(10,9,9,0)'); eg.addColorStop(0.75, 'rgba(10,9,9,1)'); c.fillStyle = eg; c.fillRect(-300, fy[3] + 14, 366, 80); c.fillRect(x1 + 12, fy[3] + 14, 520, 80);
    this.spr(c, 'd_lamppost', 930, fy[3] + 2, { s: 1.08 }); this.spr(c, 'd_fence', 1010, fy[3] + 2); this.spr(c, 'd_fence', 14, fy[3] + 2);
    c.drawImage(im, 54, 18, 912, 498);
    if (run.weather === 'snow' || run.weather === 'coldsnap') { c.fillStyle = 'rgba(234,240,250,0.92)'; for (const [a, b, y, h] of [[x0 - 14, x1 + 14, 88, 5], [x0, x1, fy[0] - 1, 3], [898, 936, fy[1] - 2, 2.4], [898, 930, fy[2] - 2, 2.4], [-300, 66, fy[3] + 1, 5], [x1 + 14, 1400, fy[3] + 1, 5]]) { c.beginPath(); c.moveTo(a, y); for (let x = a; x <= b; x += 9) c.lineTo(x, y - h * (0.7 + 0.3 * Math.sin(x * 0.13) * Math.sin(x * 0.041))); c.lineTo(b, y); c.fill(); } }
    if (Math.random() < 0.06 * Render.rk() && run.heaterOn) Parts.emit('smoke', 313, fy[0] - 62, 1, { v: 110 });
    // boards at the side windows, and what the wind does to the curtains
    for (const f of [1, 2]) { const o = w.L.objs.find(q => q.type === 'window' && q.f === f), nb = o && o.boarded ? 4 : 2, wy = fy[f] - 70; if (day || !this.moonP) { c.fillStyle = day ? 'rgba(226,236,246,0.9)' : 'rgba(86,112,170,0.8)'; } for (let i = 0; i < nb; i++) { c.save(); c.translate(x0 - 4, wy + 6 + i * (38 / nb)); c.rotate((i % 2 ? 1 : -1) * 0.12 + (o && o.rattle ? Math.sin(t * 34) * 0.03 : 0)); this.spr(c, 'barboard', 0, 0, { s: 0.62 }); c.restore(); } }
    // the clock really tells the seconds
    { const x = 468, y = fy[2] - 66 + this.CLOCK, sa = Math.floor(t) * TAU / 60; c.strokeStyle = '#1c1814'; c.lineCap = 'round'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(sa / 12) * 4, y - Math.cos(sa / 12) * 4); c.stroke(); c.lineWidth = 0.6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(sa) * 6, y - Math.cos(sa) * 6); c.stroke(); }
    if (Math.random() < 0.012 * Render.rk()) Parts.emit('drop', 300, fy[3] + 38, 1, {});
    if (run.traps > 0) { c.strokeStyle = 'rgba(190,190,180,0.8)'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(Hc.doorX + 14, fy[3] - 14); c.quadraticCurveTo(Hc.doorX + 37, fy[3] - 12, Hc.doorX + 60, fy[3] - 14); c.stroke(); for (let k = 0; k < 3; k++) this.spr(c, 'tin' + k, Hc.doorX + 24 + k * 13, fy[3] - 4 + Math.sin(t * 2 + k) * 0.8, { s: 0.9 }); }
    for (const l of w.L.ladders) this.ladder(c, w, l);
    for (const l of w.L.lights) this.lamp(c, l, l.x, fy[l.f] - 66, fy[l.f] - 85);
    for (const id in run.broken.rooms) { const rm = HOME_ROOMS.find(r => r.id === id); if (!rm) continue; const ty = fy[rm.f - 1] + 10; c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(rm.x0, ty, rm.x1 - rm.x0, fy[rm.f] - ty); for (let k = 0; k < 4; k++) this.spr(c, 'rubble', rm.x0 + 40 + k * 62, fy[rm.f], { s: 0.8 + (k % 2) * 0.35, f: k % 2 }); c.save(); c.translate((rm.x0 + rm.x1) / 2, fy[rm.f] - 34); c.rotate(-0.5); this.spr(c, 'barboard', 0, 0, { s: 3.4 }); c.restore(); }
    if (run.flood > 0) { const h = 26 * clamp(run.flood, 0, 1), y = fy[4], g = c.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, 'rgba(96,120,124,0.6)'); g.addColorStop(1, 'rgba(24,38,42,0.85)'); c.fillStyle = g; c.fillRect(x0, y - h, x1 - x0, h + 4); c.strokeStyle = 'rgba(200,226,232,0.4)'; c.lineWidth = 0.8; for (let x = x0 + 10; x < x1; x += 40) { c.beginPath(); c.moveTo(x + Math.sin(t + x) * 6, y - h); c.lineTo(x + 18 + Math.sin(t + x) * 6, y - h); c.stroke(); } }
    return true;
  },
  CLOCK: 0,

  /* ---------- everything you can touch ---------- */
  mark(c, x, y, w, h, t) { const a = 0.35 + 0.3 * Math.sin(t * 4); c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 2, x, y, Math.max(w, h) * 0.8); g.addColorStop(0, 'rgba(255,206,120,' + a * 0.5 + ')'); g.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = g; c.fillRect(x - w, y - h, w * 2, h * 2); c.restore(); },
  star(c, x, y, r) { const t = Game.time; c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, r * 2); g.addColorStop(0, 'rgba(255,240,200,0.9)'); g.addColorStop(0.2, 'rgba(255,214,130,0.4)'); g.addColorStop(1, 'rgba(255,200,100,0)'); c.fillStyle = g; c.fillRect(x - r * 2, y - r * 2, r * 4, r * 4); c.translate(x, y); c.rotate(Math.sin(t) * 0.2); c.fillStyle = 'rgba(255,248,226,0.9)'; for (let k = 0; k < 2; k++) { c.rotate(Math.PI / 2 * k); c.beginPath(); c.moveTo(-r * 1.5, 0); c.quadraticCurveTo(0, -0.7, r * 1.5, 0); c.quadraticCurveTo(0, 0.7, -r * 1.5, 0); c.fill(); } c.restore(); },
  obj(c, w, o) {
    const y = w.floorY(o.f), x = o.x, t = Game.time, run = w.run, dt = Game.rdt || 0.016, rk = Render.rk(), S = (n, dx, dy, q) => this.spr(c, n, x + (dx || 0), y + (dy || 0), q), quiet = Save.s.reduce;
    switch (o.type) {
      case 'exit': S('exitdoor', 0, 0, { top: y - 88 }); if (!this.has('exitdoor')) return false; { const p = quiet ? 0.5 : (t % 1.4) / 1.4; c.fillStyle = 'rgba(12,40,24,0.9)'; rrect(c, x - 13, y - 86, 26, 9, 1.2); c.fill(); c.save(); c.shadowColor = 'rgba(80,255,150,0.9)'; c.shadowBlur = Render.cheap ? 0 : 8; txt(c, 'EXIT', x + 1, y - 79, 7, 'rgb(' + Math.round(130 + 60 * p) + ',255,' + Math.round(170 + 40 * p) + ')', 'center', { outline: false, fixed: true }); c.restore(); } return true;
      case 'cont': { const e = !o.items.length, k = { cabinet: 'cabinet', crate: 'crate', locker: 'locker', shelf: 'shelf' }[o.kind] || 'drawers'; if (!S(e ? (k === 'shelf' ? 'shelf_empty' : k + '_open') : k)) return false; if (o.hint && !e) this.star(c, x, y - 64 + Math.sin(t * 3) * 2, 5); if (o.rich && !e && !quiet && Math.sin(t * 2 + x) > 0.96) Parts.emit('glint', x + 6, y - 30, 1, {}); return true; }
      case 'hide': {
        const n = o.kind === 'wardrobe' ? 'wardrobe' : o.kind === 'coats' ? 'coats' : o.kind === 'pillar' ? 'pillar' : o.kind === 'stairs' ? 'understairs' : 'rubble', sw = o.kind === 'coats' && o.occ && !quiet ? Math.sin(t * 2) * 0.02 : 0;
        if (sw) { c.save(); c.translate(x, y - 60); c.rotate(sw); const r = this.spr(c, n, 0, 60); c.restore(); if (!r) return false; } else if (!S(n, 0, 0, o.kind === 'pillar' ? { top: y - 88 } : null)) return false;
        if (o.occ && !quiet) { const k = 0.5 + 0.5 * Math.sin(t * 2), ex = x + (o.kind === 'wardrobe' ? -2 : 0), ey = y - 40; c.fillStyle = 'rgba(0,0,0,0.6)'; if (o.kind === 'wardrobe') c.fillRect(x - 1.4 - k, y - 56, 2 + k, 50); c.fillStyle = 'rgba(220,230,255,' + (0.35 + k * 0.3) + ')'; if (Math.sin(t * 1.1) > -0.95) { c.beginPath(); c.arc(ex, ey, 0.8, 0, TAU); c.arc(ex + 3.4, ey, 0.8, 0, TAU); c.fill(); } } return true; }
      case 'squeak': return S('squeakboard'); case 'brick': return S('brick'); case 'nails': return S('nailboard');
      case 'glass': if (!S('glassbits')) return false; if (Math.sin(t * 2 + x) > 0.9 && !quiet) this.star(c, x - 3 + Math.sin(x) * 8, y - 4, 1.6); return true;
      case 'weak': { const sag = o.t > 0 ? 2 + Math.sin(t * 40) * 0.6 : 0; return S('weakfloor', 0, sag); }
      case 'wire': { const top = y - 88; c.lineCap = 'round'; for (const [col, lw] of [['#0c0c0e', 2.2], ['#3a3a40', 0.7]]) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(x - 6, top); c.bezierCurveTo(x + 14 + Math.sin(t * 0.8 + o.ph) * 3, y - 60, x - 8, y - 26, x + Math.sin(t * 0.8 + o.ph) * 2, y - 5); c.stroke(); } c.strokeStyle = '#c07a3a'; c.lineWidth = 0.6; const ex = x + Math.sin(t * 0.8 + o.ph) * 2; c.beginPath(); for (let k = -1; k < 2; k++) { c.moveTo(ex, y - 5); c.lineTo(ex + k * 1.6, y - 1.4); } c.stroke(); if (o.on) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(ex, y - 3, 0, ex, y - 3, 20); g.addColorStop(0, 'rgba(200,226,255,1)'); g.addColorStop(0.2, 'rgba(110,170,255,0.6)'); g.addColorStop(1, 'rgba(60,110,255,0)'); c.fillStyle = g; c.fillRect(ex - 20, y - 23, 40, 40); if (!quiet) { c.strokeStyle = 'rgba(230,242,255,0.95)'; c.lineWidth = 0.7; for (let k = 0; k < 3; k++) { let px = ex, py = y - 3; c.beginPath(); c.moveTo(px, py); for (let i = 0; i < 4; i++) { px += (Math.random() - 0.5) * 9; py += (Math.random() - 0.35) * 5; c.lineTo(px, Math.min(py, y + 1)); } c.stroke(); } } c.restore(); } return true; }
      case 'hole': { if (!S('hole')) return false; const yb = w.floorY(o.f + 1); if (!quiet) { const d = (t * 0.9) % 1; c.fillStyle = 'rgba(150,140,130,' + 0.6 * (1 - d) + ')'; c.fillRect(x - 6 + Math.sin(t * 3) * 6, y + 14 + d * (yb - y - 14), 1.2, 1.2); } this.spr(c, 'rubble', x, yb, { s: 0.75 }); return true; }
      case 'crate': this.mark(c, x, y - 12, 34, 30, t); return S('missioncrate');
      case 'keep': case 'keepspot': if (o.type === 'keep' || o.glow) { if (!this.icon(c, 'keep', x, y - 5, 12)) return false; this.star(c, x, y - 14, 3 + Math.sin(t * 3 + x)); } return true;
      case 'goal': if (!this.has('goal')) return false; if (o.bell) { const a = Math.sin(t * 1.5) * 0.03; S('bell', 0, -96 + 20); c.strokeStyle = '#b09468'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y - 74); c.quadraticCurveTo(x + a * 60, y - 44, x + a * 100, y - 14); c.stroke(); } else S('goal'); if (!w.goalDone) this.mark(c, x, y - 26, 46, 46, t); return true;
      case 'signal': if (!S('signal')) return false; if (o.done === 'signal') { this.flame(c, x, y - 46, 26, 40, x, 1); if (!quiet) { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = 'rgba(255,220,150,0.25)'; c.lineWidth = 2; for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + t * 0.6; c.beginPath(); c.moveTo(x + Math.cos(a) * 14, y - 53 + Math.sin(a) * 14); c.lineTo(x + Math.cos(a) * 30, y - 53 + Math.sin(a) * 30); c.stroke(); } c.restore(); } } return true;
      case 'tuner': return S('tuner');
      case 'bed': return S('bed', 0, 0, { f: x > 230 });
      case 'medshelf': if (!S('medshelf')) return false; if (run.up.medcorner) S('medtable'); return true;
      case 'plant': { if (!S('plantstand')) return false; const g = clamp(run.plant, 0.05, 1.2), k = run.plant >= 1 ? 4 : g > 0.62 ? 3 : g > 0.3 ? 2 : 1; return S('plant' + k, 0, -30); }
      case 'sewing': return S('sewing'); case 'photo': return S('photoshelf'); case 'drawing': return S('drawing'); case 'cards': return S('cards');
      case 'window': if (w.o.drafts && !o.boarded && o.rattle) { this.mark(c, x - 6, y - 50, 40, 40, t); UI.icon(c, 'warn', x + 20, y - 80, 12, G.white); } return true;
      case 'radio': if (!S('radio')) return false; if (o.waveT > 0) { o.waveT -= dt; c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,196,96,0.7)'; c.fillRect(x - 9, y - 35, 9, 3); c.strokeStyle = 'rgba(255,220,160,0.4)'; c.lineWidth = 1; for (let k = 1; k < 4; k++) { c.beginPath(); c.arc(x + 18, y - 66, k * 7 + (t * 20 % 7), -1.2, 0.4); c.stroke(); } c.restore(); } return true;
      case 'musicbox': if (!S('musicbox')) return false; if (o.playT > 0) { o.playT -= dt; const a = t * 6; c.save(); c.translate(x, y - 40); c.scale(Math.cos(a) * 0.4 + 0.6, 1); c.fillStyle = '#f2d8d0'; c.beginPath(); c.moveTo(-3, 4); c.quadraticCurveTo(0, -1, 3, 4); c.fill(); c.fillStyle = '#e8c4a8'; c.fillRect(-0.5, -3.6, 1, 5); c.beginPath(); c.arc(0, -4.6, 1.2, 0, TAU); c.fill(); c.restore(); if (Math.random() < 0.1 * rk) Floaters.add(['~', '*', '.'][Math.floor(Math.random() * 3)], x + FX.r(-10, 10), y - 46, { life: 1 }); } return true;
      case 'candle': return S('candletable');
      case 'drawer': return S(run.flags.drawer ? 'dresser_open' : 'dresser'); case 'safe': return S(run.flags.safe ? 'safe_open' : 'safe');
      case 'painting': if (!S('painting')) return false; if (o.wink > 0) { o.wink -= dt; c.fillStyle = '#3a2a20'; c.fillRect(x + 1.2, y - 60, 2.6, 0.7); } return true;
      case 'jars': return S('jarshelf'); case 'buttons': return S('buttons'); case 'potrack': return S('potrack'); case 'bookshelf': return S('bookshelf'); case 'greenhouse': return S('greenhouse');
      case 'fridge': if (!S('fridge')) return false; if (o.dance > 0) { o.dance -= dt; const hx = x + 26 + Math.sin(t * 8) * 6, hy = y - Math.abs(Math.sin(t * 10)) * 8; this.icon(c, 'sandwich', hx, hy - 6, 14) || this.icon(c, 'can', hx, hy - 6, 14); } return true;
      case 'stove': if (!S('stove')) return false; this.spr(c, 'pipe', x + 11, y - 30, { top: y - 85 }); { const a = 0.55 + 0.2 * Math.sin(t * 9); c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x - 4, y - 17, 0, x - 4, y - 17, 15); g.addColorStop(0, 'rgba(255,140,50,' + a + ')'); g.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = g; c.fillRect(x - 20, y - 33, 32, 30); c.restore(); } if (Run.food(run) > 0 && !Render.cheap && Math.random() < dt * 2.5) Parts.emit('steam', x - 5, y - 46, 1, {});
        if (run.gas) { c.strokeStyle = 'rgba(190,220,150,0.5)'; c.lineWidth = 1.2; for (let k = 0; k < 3; k++) { c.beginPath(); for (let i = 0; i < 6; i++) c.lineTo(x - 20 - k * 8 + Math.sin(t * 5 + i + k) * 3, y - 30 - i * 7); c.stroke(); } UI.icon(c, 'warn', x, y - 96 + Math.sin(t * 5) * 2, 13, G.white); } return true;
      case 'pantry': { if (!S('pantry')) return false; const n = Math.min(12, Run.food(run)); for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) if (k * 4 + i < n) S('tin' + ((k * 3 + i * 5) % 4), -10.5 + i * 7, -56 + 19 * (k + 1) - 2.2 + 0, { s: 0.86 }); if (w.stashState) for (let i = 0; i < w.stashState.pantry; i++) S('tin' + (i % 4), -20 + i * 7, 0); return true; }
      case 'workbench': return S('workbench');
      case 'heater': if (!S('heater')) return false; this.spr(c, 'pipe', x + 5, y - 32, { top: y - 85 }); if (run.heaterOn) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y - 18, 0, x, y - 18, 18); g.addColorStop(0, 'rgba(255,130,46,' + (0.75 + Math.sin(t * 8) * 0.1) + ')'); g.addColorStop(0.5, 'rgba(255,80,20,0.3)'); g.addColorStop(1, 'rgba(255,60,10,0)'); c.fillStyle = g; c.fillRect(x - 18, y - 36, 36, 36); c.restore(); } return true;
      case 'mouse': { const r = Beasts.mouse(c, x, y, t); if (!r) return false; c.save(); c.fillStyle = '#6a4c30'; c.fillRect(x + 20, y - 12, 1.8, 12); setFont(c, 6, { fixed: true }); const ms = MOUSE_SIGNS[o.mood || 'calm'], mw = Math.max(26, c.measureText(ms).width + 6), mx = x + 21 - Math.min(13, mw / 2); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(mx + 0.8, y - 21, mw, 12); const g = c.createLinearGradient(0, y - 22, 0, y - 10); g.addColorStop(0, '#e6d6b4'); g.addColorStop(1, '#c4ae84'); c.fillStyle = g; c.fillRect(mx, y - 22, mw, 11); c.fillStyle = '#2a2018'; c.textAlign = 'center'; c.fillText(ms, mx + mw / 2, y - 14); c.restore(); if (o.moodT > 0) { o.moodT -= dt; if (o.moodT <= 0) o.mood = 'calm'; } return true; }
      case 'barrel': { if (!S('barrel')) return false; const lv = clamp(Run.count(run, 'dirty') / 8, 0, 1); if (lv > 0) { c.fillStyle = 'rgba(70,96,98,0.85)'; c.beginPath(); c.ellipse(x, y - 30, 9.6, 1.6, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(210,230,236,0.6)'; c.fillRect(x - 5 + Math.sin(t) * 3, y - 30.6, 4, 0.7); } return true; }
      case 'filter': if (!S('filter')) return false; if (o.drip > 0) { o.drip -= dt; if (Math.random() < 0.2 * rk) Parts.emit('drop', x, y - 16, 1, {}); } return true;
      case 'raincatcher': if (!S('raincatcher')) return false; if (run.weather === 'rain' && !quiet) { const p = (t * 2) % 1; c.strokeStyle = 'rgba(220,235,245,' + 0.6 * (1 - p) + ')'; c.lineWidth = 0.7; c.beginPath(); c.ellipse(x + (PH(Math.floor(t * 2), 7) - 0.5) * 20, y - 27, 2 + p * 6, 0.6 + p, 0, 0, TAU); c.stroke(); } return true;
      case 'garden': { if (!S('gardenbox')) return false; const g = clamp(run.gardenT || 0, 0, 3); return S('sprout' + Math.floor(g), 0, -13); }
      case 'coop': if (!S('coop')) return false; for (let k = 0; k < 2; k++) { const px = -30 - k * 14 + Math.sin(t * 0.6 + k * 2) * 4, bob = quiet ? 0 : Math.max(0, Math.sin(t * 3 + k * 2)) * 1.2; S('pigeon' + (k + 1), px, -bob * 0.3, { s: 0.95, f: Math.cos(t * 0.6 + k * 2) < 0 }); } return true;
      case 'firebarrel': if (!S('firebarrel')) return false; if (run.barrelLit || o.lit) { this.flame(c, x, y - 24, 30, 44, 1, 1); if (Math.random() < 0.15 * rk) Parts.emit('ember', x, y - 34, 1, {}); } return true;
      case 'fire': if (!this.img('flame')) return false; for (let k = 0; k < 5; k++) this.flame(c, x - 28 + k * 14, y + 2, 34, 52 + (k % 2) * 16, k * 3.1, 0.9); if (Math.random() < 0.3 * rk) Parts.emit('smoke', x + FX.r(-30, 30), y - 30, 1, { v: 60 }); if (Math.random() < 0.2 * rk) Parts.emit('ember', x + FX.r(-30, 30), y - 20, 1, {}); return true;
      case 'rubble': return S('rubble', 0, 0, { s: 1.7 }) && S('rubble', -26, 0, { s: 1, f: 1 });
      case 'stairfix': return S('sawhorse');
      case 'stash': if (!S('stash')) return false; if (o.n) S('tin1', 0, -1); else if (w.stashState) this.mark(c, x, y - 5, 22, 16, t); return true;
      case 'lantern': return S('lantern');
      case 'piano': if (!S('piano')) return false; if (o.playT > 0) { o.playT -= dt; if (Math.random() < 0.12 * rk) Floaters.add(['~', '*', '.', '~'][Math.floor(Math.random() * 4)], x + FX.r(-20, 20), y - 56, { life: 1.2 }); } return true;
      case 'lookout': if (!S('lookout')) return false; c.save(); c.translate(x + 4, y - 80); c.rotate(-0.25 + Math.sin(t * 0.4) * 0.12); this.spr(c, 'spyglass', 0, 0); c.restore(); return true;
      case 'clothesline': if (!S('linepoles')) return false; c.strokeStyle = '#8a8478'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(x - 44, y - 60); c.quadraticCurveTo(x, y - 52, x + 44, y - 60); c.stroke(); for (let k = 0; k < 5; k++) { const px = x - 34 + k * 17, py = y - 56.4 - Math.abs(k - 2) * 1.2, sw = quiet ? 0 : Math.sin(t * 1.6 + k * 1.3) * 0.10 * (run.weather === 'clear' ? 0.6 : 1.4); c.save(); c.translate(px, py); c.transform(1, 0, sw, 1, 0, 0); this.spr(c, 'wash' + k, 0, 0, { s: 0.72 }); c.restore(); } return true;
      case 'blanketpile': { const n = Math.min(4, Run.count(run, 'blanket')); if (!this.has('blanketroll')) return false; for (let k = 0; k < n; k++) S('blanketroll', (k % 2) * 3 - 1, -k * 6, { s: 0.9 }); return true; }
      case 'mailbox': if (!S('mailbox')) return false; if (o.done) { c.fillStyle = '#c23a2a'; c.fillRect(x + 11, y - 68, 6, 4.4); c.fillStyle = '#5a5a58'; c.fillRect(x + 10, y - 68, 1.2, 12); } else { this.mark(c, x, y - 48, 34, 30, t); this.star(c, x, y - 72, 4); } return true;
      case 'salvage': if (!S('salvage')) return false; this.star(c, x, y - 30 + Math.sin(t * 3) * 1.5, 4); return true;
      case 'strongbox': if (!S('strongbox')) return false; this.star(c, x, y - 38 + Math.sin(t * 3) * 1.5, 4); return true;
      case 'fusebox': if (!S(o.done ? 'fusebox_off' : 'fusebox')) return false; if (!o.done) this.star(c, x, y - 68 + Math.sin(t * 3) * 1.5, 4); return true;
      case 'chore': if (!S('chore' + clamp(o.k | 0, 0, 2))) return false; if (o.k === 1 && Math.sin(t * 18 + x) > 0.5) this.star(c, x, y - 36, 4); if (o.k === 2) { c.fillStyle = 'rgba(180,214,230,0.9)'; c.beginPath(); c.ellipse(x, y - 42 + ((t * 60) % 42), 0.7, 1.6, 0, 0, TAU); c.fill(); } this.star(c, x, y - 66 + Math.sin(t * 3) * 1.5, 4); return true;
      case 'generator': { const d = Shop.d; if (!d.built.gen) { if (!S('genparts')) return false; this.star(c, x, y - 34, 4); return true; } const j = d.tank > 0 && !quiet ? Math.sin(t * 60) * 0.35 : 0; if (!S('generator', j, 0)) return false; if (d.tank > 0) { this.star(c, x + 11, y - 19, 1.6); if (Math.random() < 0.1 * rk) Parts.emit('smoke', x + 12, y - 44, 1, { v: 80 }); } return true; }
      case 'handoff': case 'smoke': default: return false;
    }
  },

  /* ---------- item pictures ---------- */
  icon(c, id, x, y, size) { const a = ART_INDEX['i_' + id]; if (!a) return false; const im = this.img(a[0]); if (!im) return false; const k = size / Math.max(a[3], a[4]); c.drawImage(im, a[1], a[2], a[3], a[4], x - a[3] * k / 2, y - a[4] * k / 2, a[3] * k, a[4] * k); return true; }
};
