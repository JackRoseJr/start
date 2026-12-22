// What you keep: fireflies, best times and medals for every level, scarves to earn, and a ghost of your best run.
(function (H) {
  'use strict';
  const PARS = H.PARS || {}, ORDER = () => H.LEVEL_ORDER;
  const flies = (id) => (PARS[id] ? PARS[id][1] : 4), par = (id) => (PARS[id] ? PARS[id][0] : 180);
  const bits = (n) => { let c = 0; for (; n; n &= n - 1) c++; return c; };
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  // fireflies needed for each colour
  const SCARVES = [
    { id: 'crimson', name: 'Crimson', need: 0, col: '#c4212f' },
    { id: 'ember', name: 'Ember', need: 10, col: '#f08226' },
    { id: 'moss', name: 'Moss', need: 30, col: '#7fae3a' },
    { id: 'tide', name: 'Tide', need: 60, col: '#2f9fd0' },
    { id: 'lantern', name: 'Lantern', need: 100, col: '#ffd35a' },
    { id: 'violet', name: 'Violet', need: 150, col: '#a86bf0' },
    { id: 'aurora', name: 'Aurora', need: 200, col: null },
  ];

  const P = {
    SCARVES, par, flies, fmt, bits,
    // A level's record, always safe to read even if a save was edited by hand.
    get(slot, id) {
      const r = slot && slot.best && slot.best[id], n = (v) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null);
      const f = r ? (n(r.f) || 0) & ((1 << flies(id)) - 1) : 0, t = r ? n(r.t) : null, d = r ? n(r.d) : null, c = bits(f);
      return { f, count: c, t, d, medals: [c >= flies(id), t !== null && t <= par(id), d === 0] };
    },
    total(slot) { let n = 0; for (const id of ORDER()) n += this.get(slot, id).count; return n; },
    medals(slot) { let n = 0; for (const id of ORDER()) n += this.get(slot, id).medals.filter(Boolean).length; return n; },
    most(store) { let m = 0; for (const s of store.data.slots) if (s) m = Math.max(m, this.total(s)); return m; },
    // Adds what a run achieved to a copy of the saved records.
    merge(best, id, got) {
      const b = Object.assign({}, best), o = Object.assign({}, b[id]);
      if (got.f) o.f = (o.f || 0) | got.f;
      if (got.t !== undefined) { o.t = o.t === undefined ? got.t : Math.min(o.t, got.t); o.d = o.d === undefined ? got.d : Math.min(o.d, got.d); }
      if (Object.keys(o).length) b[id] = o;
      return b;
    },
    scarf(store) { const s = SCARVES.find((q) => q.id === store.data.settings.scarf) || SCARVES[0]; return s.need <= this.most(store) ? s : SCARVES[0]; },
    cycleScarf(store, dir) {
      const have = SCARVES.filter((q) => q.need <= this.most(store)), i = have.indexOf(this.scarf(store));
      store.setSettings({ scarf: have[(i + (dir || 1) + have.length) % have.length].id });
    },
    next(store) { const n = this.most(store); return SCARVES.find((q) => q.need > n) || null; },
    colour(s, t) { return s.col || `hsl(${(t * 40) % 360},78%,66%)`; },
  };

  // ------------------------------------------------------------------ ghosts
  const GKEY = 'hollow.ghost.v1.', STATES = ['ground', 'air', 'ladder', 'rope'], RATE = 12;
  P.ghosts = {
    load(id) { try { const o = JSON.parse(localStorage.getItem(GKEY + id)); if (!o || !Array.isArray(o.s) || o.s.length < 9 || o.s.length % 3 || !o.s.every(Number.isFinite)) return null; const s = o.s.slice(); for (let i = 3; i < s.length; i += 3) { s[i] += s[i - 3]; s[i + 1] += s[i - 2]; } return { t: o.t, s }; } catch (e) { return null; } },
    save(id, t, s) { try { const q = s.slice(); for (let i = q.length - 3; i > 0; i -= 3) { q[i] -= q[i - 3]; q[i + 1] -= q[i - 2]; } localStorage.setItem(GKEY + id, JSON.stringify({ t, s: q })); return true; } catch (e) { return false; } },
  };
  P.Recorder = class {
    constructor() { this.s = []; }
    tick(t, p) { while (this.s.length / 3 <= t * RATE && this.s.length < 24000) this.s.push(Math.round(p.x), Math.round(p.y), Math.max(0, STATES.indexOf(p.state)) | (p.facing > 0 ? 4 : 0) | (p.crouch ? 8 : 0) | (p.pushing || p.grab ? 16 : 0)); }
  };
  P.Ghost = class {
    constructor(data) { this.d = data; this.p = new H.Player(data.s[0], data.s[1]); this.p.reset(data.s[0], data.s[1], 1); this.on = true; }
    tick(world, t, dt) {
      const s = this.d.s, n = s.length / 3, k = t * RATE, i = Math.floor(k), p = this.p;
      if (i >= n - 1) { this.on = false; return; }
      const f = k - i, a = i * 3, b = a + 3, jump = Math.abs(s[b] - s[a]) > 90 || Math.abs(s[b + 1] - s[a + 1]) > 120, m = s[a + 2];
      const x = jump ? s[a] : s[a] + (s[b] - s[a]) * f, y = jump ? s[a + 1] : s[a + 1] + (s[b + 1] - s[a + 1]) * f, far = Math.abs(x - p.x) > 80;
      p.prevX = far ? x : p.x; p.prevY = far ? y : p.y; p.x = x; p.y = y; p.vx = jump ? 0 : (s[b] - s[a]) * RATE; p.vy = jump ? 0 : (s[b + 1] - s[a + 1]) * RATE;
      p.state = STATES[m & 3]; p.grounded = p.state === 'ground'; p.facing = m & 4 ? 1 : -1; p.crouch = !!(m & 8); p.pushing = !!(m & 16);
      if (!this.w) this.w = { time: 0, level: world.level, bodies: [], ropes: [], saws: [], traps: [], movers: [] };
      this.w.time = world.time; p.tickAnim(this.w, dt); p.anim.prints.length = 0; p.anim.puffs.length = 0;
    }
  };

  H.progress = P;
  if (typeof document === 'undefined') return;

  // ------------------------------------------------------------------ small drawings for the screens
  const TAU = Math.PI * 2;
  H.icons = {
    // the three medals: every firefly, a swift run, no falls
    medal(ctx, i, x, y, r, on, k) {
      ctx.save(); ctx.translate(x, y); const s = r / 10; ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (on) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; H.art.glow(ctx, 0, 0, 24 * (k || 1), '#ffb84d', 0.5); ctx.restore(); }
      const c = on ? '#ffd98a' : 'rgba(255,255,255,.32)'; ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 1.7;
      if (i === 0) { ctx.beginPath(); ctx.moveTo(-5, -4); ctx.lineTo(5, -4); ctx.lineTo(4, 8); ctx.lineTo(-4, 8); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -5, 4, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 2.6, on ? 2.6 : 1.4, 0, TAU); ctx.fill(); }
      else if (i === 1) { ctx.beginPath(); ctx.moveTo(-7, 8); ctx.quadraticCurveTo(-3, -2, 7, -8); ctx.quadraticCurveTo(7, 3, -3, 4); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-2, 1); ctx.lineTo(3, 0.4); ctx.moveTo(0.6, -2); ctx.lineTo(5, -2.6); ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(0, 0, 7.4, -1.2, TAU - 1.9); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-3, 0.4); ctx.lineTo(-0.6, 3); ctx.lineTo(3.8, -2.6); ctx.stroke(); }
      ctx.restore();
    },
    fly(ctx, x, y, on, t, i) {
      if (on) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; H.art.glow(ctx, x, y, 11 + Math.sin((t || 0) * 3 + (i || 0) * 2) * 1.5, '#d6ff7a', 0.9); ctx.restore(); ctx.fillStyle = '#fbffe0'; ctx.beginPath(); ctx.arc(x, y, 2.3, 0, TAU); ctx.fill(); }
      else { ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, 3, 0, TAU); ctx.stroke(); }
    },
    lock(ctx, x, y) { ctx.save(); ctx.strokeStyle = ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y - 2, 3.6, Math.PI, 0); ctx.stroke(); ctx.fillRect(x - 5, y - 1.5, 10, 7.5); ctx.restore(); },
  };
})(globalThis.Hollow = globalThis.Hollow || {});
