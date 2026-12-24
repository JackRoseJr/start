// Level builder (DSL). Segments are placed left to right on a tile grid, so every jump respects the physics limits.
(function (root) {
  const Phys = typeof module !== 'undefined' ? require('./physics.js') : root.Phys;
  function Builder(H) {
    this.H = H; this.g = []; for (let r = 0; r < H; r++) this.g.push(new Array(400).fill('.'));
    this.x = 0; this.gy = H - 5; this.s = 0; this.maxX = 0; this.seed = 7; this.secrets = []; this.demos = []; this.zones = [];
  }
  const P = Builder.prototype;
  P.put = function (c, r, ch) { if (r >= 0 && r < this.H && c >= 0 && c < 400) { this.g[r][c] = ch; if (c > this.maxX) this.maxX = c; } return this; };
  P.run = function (n) { this.s = this.x; for (let c = this.x; c < this.x + n; c++) for (let r = this.gy; r < this.H; r++) this.put(c, r, '#'); this.x += n; return this; };
  P.gap = function (w) { this.s = this.x; for (let c = this.x; c < this.x + w; c++) for (let r = this.H - 3; r < this.H; r++) this.put(c, r, '~'); this.x += w; return this; };
  P.up = function (h) { this.gy = Math.max(4, this.gy - h); return this; };
  P.down = function (h) { this.gy = Math.min(this.H - 4, this.gy + h); return this; };
  P.on = function (dx, ch, dy = 1) { return this.put(this.s + dx, this.gy - dy, ch); };
  P.pl = function (dx, dy, len, ch = '=') { for (let k = 0; k < len; k++) this.put(this.s + dx + k, this.gy - dy, ch); return this; };
  P.drops = function (dx, dy, n) { for (let k = 0; k < n; k++) this.put(this.s + dx + k, this.gy - dy - (k % 2 && n > 3 ? 0 : 0), 'o'); return this; };
  P.rand = function () { this.seed = (this.seed * 1664525 + 1013904223) >>> 0; return this.seed / 4294967296; };

  const arcDrops = (b, dx, n, base, h) => { for (let k = 0; k < n; k++) { const t = n > 1 ? k / (n - 1) : .5; b.put(b.s + dx + k, b.gy - Math.round(base + h * 4 * t * (1 - t)), 'o'); } };
  // ---- segment library: name -> (b, n) ----
  const SEG = {
    flat: (b, n) => { b.run(n); if (n >= 5) b.drops(1, 1, Math.min(n - 2, 6)); },
    walk: (b, n) => { b.run(n); b.on(Math.floor(n / 2), 'g'); b.drops(1, 2, 3); },
    gull: (b, n) => { b.run(n); b.on(Math.floor(n / 2), 'b', 4); b.drops(1, 1, 3); },
    nib: (b, n) => { b.run(n); b.on(Math.floor(n / 2), 'n'); b.drops(1, 1, 2); },
    gap: (b, n) => { b.gap(n); arcDrops(b, 0, Math.min(n, 5), 2, 1); },
    spk: (b, n) => { b.run(5 + n); for (let k = 0; k < n; k++) b.on(3 + k, '^'); b.drops(2, 3, n + 1); },
    wall: (b, n) => { b.run(7); for (let k = 0; k < n; k++) b.on(3, '#', 1 + k); b.drops(1, 1, 2); },
    stairs: (b, n) => { for (let k = 0; k < n; k++) { b.up(1); b.run(2); b.drops(0, 1, 1); } },
    down: (b, n) => { b.down(n); b.run(4); },
    up: (b, n) => { b.up(n); b.run(4); },
    cp: (b, n) => { b.run(4 + (n || 0)); b.on(2, 'K'); },
    // awnings: n platforms over water, each 3 wide at ground-2, separated by 2
    awn: (b, n) => { b.gap(5 * n + 1); for (let k = 0; k < n; k++) { b.pl(1 + 5 * k, 2, 3); b.drops(1 + 5 * k, 4, 3); } },
    boats: (b, n) => { b.gap(6 * n + 2); for (let k = 0; k < n; k++) { b.pl(2 + 6 * k, 1 + (k % 2), 3); b.drops(2 + 6 * k, 3 + (k % 2), 2); } },
    planks: (b, n) => { b.gap(n); for (let k = 0; k < n; k++) b.put(b.s + k, b.gy, 'C'); b.drops(0, 2, Math.min(n, 5)); },
    spring: (b, n) => { b.run(3); b.on(1, 'S'); b.up(n); b.run(5); b.drops(0, 1, 2); },
    drop: (b, n) => { b.down(n); b.run(4); },
    pits: (b, n) => { for (let k = 0; k < n; k++) { b.gap(2); b.run(3); b.drops(0, 1, 2); } },
    // double jump gap (5) with a mid-air feather perch
    dgap: (b, n) => { b.gap(n); arcDrops(b, 0, Math.min(n, 5), 2, 1); },
    // wide gap with a floating one-way perch 2 up
    perch: (b, n) => { b.gap(n); b.pl(Math.floor(n / 2) - 1, 2, 3); b.drops(0, 4, 3); },
    chim: (b, n) => { b.run(3); b.run(3); for (let k = 0; k < n; k++) b.on(1, '#', 1 + k), b.on(2, '#', 1 + k); b.run(3); },
    updraft: (b, n) => { b.gap(n); for (let k = 0; k < 7; k++) b.put(b.s + 1, b.gy - k, 'u'), b.put(b.s + 2, b.gy - k, 'u'); b.pl(Math.floor(n / 2) + 1, 6, 3); b.drops(1, 5, 2); },
    ice: (b, n) => { b.run(n + 2); for (let k = 0; k < n; k++) b.put(b.s + k + 1, b.gy, 'I'); b.drops(2, 1, 3); },
    iceS: (b, n) => { b.run(n + 4); for (let k = 0; k < n + 2; k++) b.put(b.s + k + 1, b.gy, 'I'); b.on(n + 2, '^'); b.drops(2, 2, 3); },
    ink: (b, n) => { b.gap(n); for (let k = 0; k < n; k += 3) b.pl(k, 0, 1, 'V'); b.drops(0, 2, 3); },
    vink: (b, n) => { b.gap(n); for (let k = 1; k < n - 1; k += 3) { b.put(b.s + k, b.gy - 1, 'V'); b.put(b.s + k + 1, b.gy - 1, 'V'); } },
    dripper: (b, n) => { b.run(n); b.put(b.s + 3, b.gy - 5, 'd'); b.drops(1, 1, 4); },
    icicle: (b, n) => { b.run(n); b.put(b.s + 3, b.gy - 5, 'i'); b.put(b.s + 6, b.gy - 5, 'i'); b.drops(1, 1, 4); },
    sw: (b, n) => { b.run(n); b.on(Math.floor(n / 2), '*', 3 + 0); },
    swp: (b, n) => { b.run(n); b.on(3, '*', 3); },
    // swatch perched on a high platform that needs a spring or double jump
    snail: (b, n) => { b.run(n); b.on(Math.floor(n / 2), 's'); b.drops(1, 2, 3); },
    heart: (b, n) => { b.run(6); b.on(3, 'h'); },
    zig: (b, n) => { b.gap(n * 3 + 1); for (let k = 0; k < n; k++) { b.pl(1 + 3 * k, 1 + (k % 2), 2); b.drops(1 + 3 * k, 3 + (k % 2), 2); } },
    pillars: (b, n) => { b.gap(n * 3 + 1); for (let k = 0; k < n; k++) for (let c2 = 0; c2 < 2; c2++) for (let r = b.gy - (k % 2 ? 1 : 2); r < b.H - 3; r++) b.put(b.s + 1 + 3 * k + c2, r, '#'); b.drops(1, 4, 2); },
    bridge: (b, n) => { b.gap(n); for (let k = 0; k < n; k++) b.put(b.s + k, b.gy, '='); b.drops(1, 2, Math.min(n - 2, 4)); },
    hi: (b, n) => { b.run(8); b.on(1, 'S'); b.pl(2, 5, 4); b.on(3, '*', 6); },
    // ===== design-pass segments =====
    swim: (b, n) => { const s = b.x, gy = b.gy; for (let c = s; c < s + n; c++) { for (let r = gy; r < gy + 3; r++) b.put(c, r, 'w'); for (let r = gy + 3; r < b.H; r++) b.put(c, r, '#'); } b.x += n; b.s = s; for (let k = 1; k < n - 1; k += 2) b.put(s + k, gy + 1, 'o'); },
    crumb: (b, n) => { b.gap(8); for (let k = 1; k < 7; k++) b.put(b.s + k, b.gy, 'J'); b.put(b.s + 3, b.gy - 2, 'o'); b.put(b.s + 5, b.gy - 2, 'o'); },
    mplat: (b, n) => { b.gap(7); for (let k = 2; k < 5; k++) b.put(b.s + k, b.gy, 'm'); b.put(b.s + 3, b.gy - 2, 'o'); },
    mplatv: (b, n) => { b.gap(7); for (let k = 2; k < 5; k++) b.put(b.s + k, b.gy, 'M'); b.put(b.s + 3, b.gy - 3, 'o'); },
    crush: (b, n) => { b.run(n); b.put(b.s + 3, b.gy - 4, 'c'); if (n >= 9) b.put(b.s + 7, b.gy - 4, 'c'); b.drops(1, 1, 2); },
    swing: (b, n) => { b.gap(n); b.put(b.s + Math.floor(n / 2), Math.max(1, b.gy - 8), 'q'); arcDrops(b, 0, Math.min(n, 5), 2, 1); },
    tunnel: (b, n) => { b.run(n + 4); for (let k = 0; k < n; k++) b.put(b.s + 2 + k, b.gy - 2, '#'); for (let k = 0; k < n; k += 2) { b.put(b.s + 2 + k, b.gy - 1, 'o'); b.put(b.s + 2 + k, b.gy - 3, 'o'); } },
    fork: (b, n) => { b.run(n + 4); b.drops(1, 1, 3); for (let k = 0; k < n; k++) b.put(b.s + 2 + k, b.gy - 2, '='); b.put(b.s + 2, b.gy - 3, 'O'); b.put(b.s + 3, b.gy - 3, 'O'); b.put(b.s + 2 + Math.floor(n / 2), b.gy - 3, 'n'); b.put(b.s + n, b.gy - 3, 'O'); },
    conv: (b, n) => { b.run(n + 2); for (let k = 0; k < n; k++) b.put(b.s + 1 + k, b.gy, '>'); b.drops(1, 1, Math.min(n, 4)); },
    cback: (b, n) => { b.run(7); for (let k = 0; k < 7; k++) b.put(b.s + k, b.gy, '<'); b.gap(3); arcDrops(b, 0, 3, 2, 1); },
    steps: (b, n) => { b.gap(n * 3 + 1); for (let k = 0; k < n; k++) { b.put(b.s + 1 + 3 * k, b.gy, '='); b.put(b.s + 1 + 3 * k, b.gy - 2, 'o'); } },
    shield: (b, n) => { b.run(6); b.on(3, 'p'); },
    guard: (b, n) => { b.run(n + 4); b.pl(2, 2, 3); b.put(b.s + 3, b.gy - 3, '*'); b.on(6, 'g'); },
    duo: (b, n) => { b.run(n + 4); b.on(3, 'g'); b.on(6, 'b', 4); b.drops(1, 1, 2); },
    wend: (b, n) => { b.run(6); b.on(2, 'y'); },

    // ===== hazards & specials =====
    ceil: (b, n) => { b.run(n + 6); b.put(b.s + 3, b.gy - 4, 'v'); b.put(b.s + 4, b.gy - 4, 'v'); b.drops(1, 1, 3); },
    wallspk: (b, n) => { b.run(9); b.put(b.s + 4, b.gy - 1, '#'); b.put(b.s + 4, b.gy - 2, '#'); b.put(b.s + 5, b.gy - 1, '^'); b.put(b.s + 6, b.gy - 1, '^'); b.drops(1, 1, 2); },
    jet: (b, n) => { b.run(n + 4); b.put(b.s + 3, b.gy - 1, 'f'); b.put(b.s + 7, b.gy - 1, 'f'); b.drops(1, 2, 2); },
    spinner: (b, n) => { b.gap(n); b.put(b.s + Math.floor(n / 2), Math.max(1, b.gy - 4), 'r'); arcDrops(b, 0, Math.min(n, 5), 2, 1); },
    roll: (b, n) => { b.run(n + 6); b.on(n + 4, 'R'); b.drops(1, 1, 3); },
    turret: (b, n) => { b.run(n + 8); b.put(b.s + n + 6, b.gy - 1, 'Q'); b.drops(1, 1, 3); },
    lob: (b, n) => { b.run(n + 8); b.put(b.s + n + 6, b.gy - 1, 'W'); b.drops(1, 1, 3); },
    glue: (b, n) => { b.run(n + 2); for (let k = 0; k < n; k++) b.put(b.s + 1 + k, b.gy, 'z'); b.drops(1, 1, Math.min(n, 4)); },
    gate: (b, n) => { b.run(15); for (let k = 2; k <= 4; k++) b.put(b.s + k, b.gy - 1, 'T'); for (let k = 1; k <= 3; k++) b.put(b.s + 12, b.gy - k, 'k'); b.drops(6, 1, 3); },
    dwall: (b, n) => { b.run(9); b.put(b.s + 4, b.gy - 1, 'x'); b.put(b.s + 4, b.gy - 2, 'x'); b.drops(1, 1, 2); },
    curr: (b, n) => { const s = b.x, gy = b.gy; for (let c = s; c < s + n; c++) { for (let r = gy; r < gy + 3; r++) b.put(c, r, 'e'); for (let r = gy + 3; r < b.H; r++) b.put(c, r, '#'); } b.x += n; b.s = s; for (let k = 1; k < n - 1; k += 2) b.put(s + k, gy + 1, 'o'); },
    rev: (b, n) => { b.run(14); b.zones.push({ x0: b.s + 1, x1: b.s + 13, kind: 'rev' }); arcDrops(b, 2, 8, 1, 1); },
    // secret nook: looks like a 2-high block; the row under its roof is a hidden walk-in room
    nook: (b, n, kind) => { b.run(11); const s = b.s, gy = b.gy; for (let k = 1; k <= 7; k++) b.put(s + k, gy - 2, '#'); b.put(s + 7, gy - 1, '#'); b.secrets.push({ x0: s + 1, y0: gy - 1, x1: s + 6, y1: gy - 1 });
      b.put(s + 2, gy - 1, 'o'); b.put(s + 3, gy - 1, 'o'); b.put(s + 4, gy - 1, '*'); b.put(s + 5, gy - 1, kind === 'U' ? 'U' : kind === 'X' ? 'E' : kind === 'W' ? 'Y' : 'o'); b.put(s + 6, gy - 1, 'o'); arcDrops(b, 2, 4, 3, 0); },
    nookU: (b, n) => SEG.nook(b, n, 'U'), nookX: (b, n) => SEG.nook(b, n, 'X'), nookW: (b, n) => SEG.nook(b, n, 'W'),
  };
  void 0;
  function arena(b, kind) {
    b.gy = b.H - 5; b.run(34);
    for (let r = 0; r < b.H; r++) { b.put(0, r, '#'); b.put(33, r, '#'); }
    const plats = [[9, 2, 4], [20, 2, 4], [14, 4, 5]]; for (const [dx, dy, len] of plats) for (let k = 0; k < len; k++) b.put(dx + k, b.gy - dy, '=');
    b.put(3, b.gy - 1, 'P'); b.put(29, b.gy - 1, 'X'); b.put(16, b.gy - 1, 'G');   // B = boss spawn, G placed above (hidden until boss is calm)
    for (let k = 0; k < 8; k++) b.put(2 + k * 4, b.gy - 6 + (k % 2), 'o');
    return b;
  }
  const EXTRA = { '1-1': 'zig2', '1-2': 'zig3', '1-3': 'bridge5', '2-1': 'pillars3', '2-2': 'zig3', '2-3': 'bridge6', '3-1': 'pillars3', '3-2': 'zig3', '3-3': 'zig2', '4-1': 'bridge5', '4-2': 'zig3', '4-3': 'pillars3', '5-1': 'zig3', '5-2': 'pillars3', '5-3': 'zig3' };
  // design-pass insertions: [fraction of the script, tokens]. A leading t = training version (pit has a floor, Penny shows how)
  const MECH = {
    '1-1': [[.62, 'roll5'], [.18, 'shield'], [.5, 'nook'], [.74, 'fork6']],
    '1-2': [[.3, 'ceil6'], [.62, 'turret5'], [.2, 'tmplat'], [.4, 'nookX'], [.55, 'tunnel4'], [.78, 'duo5']],
    '1-3': [[.45, 'gate'], [.25, 'guard5'], [.6, 'nookU']],
    '2-1': [[.9, 'tcrumb'], [.5, 'curr5'], [.8, 'jet6'], [.12, 'swim4'], [.4, 'nook'], [.65, 'steps3']],
    '2-2': [[.3, 'turret5'], [.66, 'glue5'], [.2, 'mplatv'], [.38, 'swim5'], [.55, 'tswing6'], [.75, 'nookX']],
    '2-3': [[.3, 'wallspk'], [.2, 'tunnel5'], [.4, 'nookW'], [.55, 'duo5'], [.92, 'wend']],
    '3-1': [[.45, 'ceil6'], [.7, 'lob5'], [.3, 'tconv6'], [.6, 'swing6'], [.8, 'nook']],
    '3-2': [[.12, 'crumb'], [.35, 'jet6'], [.55, 'gate'], [.25, 'tcrush9'], [.45, 'tunnel5'], [.7, 'nookX'], [.85, 'shield']],
    '3-3': [[.4, 'spinner6'], [.3, 'steps3'], [.55, 'swing6'], [.8, 'nookU']],
    '4-1': [[.88, 'crumb'], [.3, 'glue5'], [.6, 'ceil6'], [.15, 'tconv6'], [.4, 'nook'], [.7, 'cback']],
    '4-2': [[.3, 'turret5'], [.5, 'lob5'], [.2, 'mplat'], [.4, 'crush9'], [.6, 'fork6'], [.8, 'nookX']],
    '4-3': [[.1, 'crumb'], [.35, 'jet6'], [.2, 'shield'], [.5, 'steps3'], [.75, 'conv6']],
    '5-1': [[.3, 'dwall'], [.5, 'spinner6'], [.15, 'tgap6'], [.4, 'crush9'], [.6, 'swing6'], [.8, 'nook']],
    '5-2': [[.5, 'turret5'], [.7, 'gate'], [.2, 'conv6'], [.4, 'mplat'], [.65, 'nookX'], [.8, 'crush9']],
    '5-3': [[.12, 'crumb'], [.3, 'spinner6'], [.5, 'jet6'], [.7, 'lob5'], [.2, 'swing6'], [.4, 'crush9'], [.6, 'nookW'], [.9, 'wend']],
  };
  const LV = [];
  function L(id, name, world, H, script, o = {}) {
    const b = new Builder(H); b.gy = o.gy || H - 5;
    if (o.boss) { arena(b, o.boss); }
    else {
      b.run(8); b.put(2, b.gy - 1, 'P');
      let toks = script.trim().split(/\s+/), wc = 0;
      toks = toks.map(t => { if (world <= 2 && /^walk/.test(t) && (wc++ % 2 === 0)) return t.replace('walk', 'snail'); return t; });
      const ex = EXTRA[id]; if (ex) toks.splice(Math.floor(toks.length * .55), 0, ...ex.split(' '));
      const n0 = toks.length, ins = (MECH[id] || []).slice().sort((a, c) => c[0] - a[0]); for (const [fr, tk] of ins) toks.splice(Math.floor(n0 * fr), 0, ...tk.split(' '));
      if (id === '3-1') { const i = toks.indexOf('dgap5'); if (i >= 0) toks[i] = 'tdgap5'; }
      const GAPY = /^t?(gap|dgap|swing|mplat|mplatv|steps|cback|perch|updraft|awn|boats|planks|pits|ink|vink|zig|pillars|bridge|swim)\d*$/; const pad = []; for (const t of toks) { if (pad.length && GAPY.test(pad[pad.length - 1]) && GAPY.test(t)) pad.push('flat3'); pad.push(t); } toks = pad;
      let hc = 0; toks = toks.flatMap(t => t === 'cp' ? (hc++ % 2 ? ['cp'] : ['cp', 'heart']) : [t]);
      if (toks.filter(t => /^(sw|swp|hi)/.test(t)).length < 2) toks.splice(Math.floor(toks.length * .3), 0, 'hi');
      for (const tok of toks) {
        const m = /^(t?)([a-z]+)(\d*)$/i.exec(tok); let name = m[2], train = !!m[1]; if (train && !SEG[name]) { name = m[1] + m[2]; train = false; } const f = SEG[name]; if (!f) throw new Error('seg ' + name + ' in ' + id);
        const x0 = b.x, gy0 = b.gy; f(b, +m[3] || 0);
        if (train) {
          let filled = 0; for (let c = x0; c < b.x; c++) if (b.g[gy0][c] === '.' || b.g[gy0][c] === '~') { filled++; for (let r = gy0 + 2; r < b.H; r++) if (b.g[r][c] === '~' || b.g[r][c] === '.') b.put(c, r, '#'); }
          if (filled > 2) b.demos.push({ x: x0 - 1, y: gy0, n: b.x - x0, kind: name === 'dgap' ? 'dj' : (world >= 5 && name === 'gap') ? 'dash' : 'hop' });
        }
      }
      const FIN = { 1: ['cp', 'duo5', 'gap3', 'spk2'], 2: ['cp', 'swim4', 'mplat', 'steps3'], 3: ['cp', 'swing6', 'crush9'], 4: ['cp', 'conv6', 'crush9', 'cback'], 5: ['cp', 'spinner6', 'jet6', 'crush9'] }[world];
      if (!o.bonus) for (const tok of FIN) { const m2 = /^([a-z]+)(\d*)$/i.exec(tok); const gp = GAPY.test(tok) && b.g[b.gy][b.x - 1] !== '#'; if (gp) SEG.flat(b, 3); SEG[m2[1]](b, +m2[2] || 0); if (GAPY.test(tok)) SEG.flat(b, 3); }
      b.run(8); b.on(5, 'G'); b.run(2);
      for (let r = 0; r < H; r++) b.put(b.x, r, '#');
    }
    const W = b.maxX + 2; if (W > 396) throw new Error('level too wide ' + id + ' ' + W); const rows = b.g.map(r => r.slice(0, W).join(''));
    LV.push(Object.assign({ id, name, world, W, H, rows, boss: o.boss || null, abilities: { dj: world >= 3, dash: world >= 5, lowg: !!o.lowg }, hints: o.hints || [], secrets: b.secrets, demos: b.demos, zones: b.zones, dark: o.dark || 0, chase: o.chase || null, tide: o.tide || null, bonus: !!o.bonus }, { intro: o.intro || '' }));
  }
  // ===== WORLD 1 · Saturday Market (basics) =====
  L('1-1', 'Awning Alley', 1, 16, `flat6 gap2 flat5 stairs3 down2 walk8 gap3 flat4 cp spk1 flat5 gap2 walk7 up1 flat3 sw8 stairs2 gap2 flat5 cp nib8 flat5 gap3 flat5 walk8 down2`, { hints: ['Arrow keys / WASD to run. Space jumps. Hold it for a higher hop!', 'Land on a smudge to squish it into a flower.', 'Colour drops fill the page back up.'] });
  L('1-2', 'Fruit Stall Rush', 1, 16, `flat4 awn2 flat5 walk7 wall1 spk2 flat4 cp gap3 walk8 wall2 flat4 awn3 flat5 nib8 spring3 flat4 sw8 down3 walk8 cp flat3 perch6 flat5 wall2 spk1 awn2 flat5`, { hints: ['Awnings are one-way: jump up through them.', 'Pen nibs are sharp. Hop over them.'] });
  L('1-3', 'Above the Bunting', 1, 22, `flat4 spring4 flat3 spring3 flat4 gull8 hi cp up1 awn2 flat3 spring4 walk7 flat3 gap3 flat3 spring3 gull8 stairs3 cp gap2 perch5 flat3 spring4 swp6 nib7 down2 flat3 down3 gull8 down4 flat4`, { gy: 15, hints: ['Springs launch you way up.', 'Gulls swoop in waves. Time your hop.'] });
  L('1-4', 'Big Smudge’s Square', 1, 16, '', { boss: 'smudge', hints: ['Big Smudge charges! Dodge, then stomp him when he is dizzy.'] });
  // ===== WORLD 2 · Harbour at Dawn (water, planks, gulls) =====
  L('2-1', 'Gull Pier', 2, 16, `flat5 planks3 flat4 gull8 boats2 flat4 cp spk2 planks4 flat3 walk7 gap3 gull8 planks3 flat3 boats3 flat3 nib7 planks4 cp flat4 gull9 perch6 flat4 walk8 boats2 sw6 flat4`, { hints: ['Wooden planks crumble when you stand on them. Keep moving!'] });
  L('2-2', 'Crates & Tides', 2, 16, `flat5 wall2 planks3 wall1 flat4 gull7 cp boats2 wall2 flat4 pits3 flat4 nib7 up2 planks4 flat3 down2 wall2 spk2 flat4 cp boats3 walk8 planks5 flat3 sw8 spring3 gull8 flat4 down3 perch6 flat4`, {});
  L('2-3', 'Rope Ladders', 2, 24, `flat4 spring4 planks3 up1 flat3 spring4 gull7 spring3 planks3 flat3 spring4 cp hi flat3 up1 spring4 boats2 flat3 spring4 walk8 down3 planks4 flat3 spring3 swp6 down4 flat4 gull8 down3 flat5`, { gy: 17, hints: ['Rope ladders? Springs work better.'] });
  L('2-4', 'Captain Smudge', 2, 16, '', { boss: 'captain', hints: ['The Captain leaps! Watch where he lands.'] });
  // ===== WORLD 3 · Rooftops (double jump, updraft, chimneys) =====
  L('3-1', 'Tile Hop', 3, 16, `flat5 dgap5 flat4 chim2 gap3 walk7 dgap5 cp flat4 perch7 flat4 spk2 dgap5 flat3 stairs3 walk7 dgap5 flat4 gull8 cp planks5 flat4 dgap5 sw8 flat4 nib8 dgap5 flat4`, { hints: ['Press jump again in the air to double jump!'] });
  L('3-2', 'Chimney Pots', 3, 18, `flat5 chim2 chim2 dgap5 flat4 up2 chim2 walk7 cp down2 dgap5 flat3 chim2 spk2 up1 dgap4 flat4 stairs3 walk7 dgap5 cp flat3 chim2 down3 planks5 flat3 sw8 dgap5 flat4 nib8 down2`, { gy: 12 });
  L('3-3', 'Gale Gap', 3, 24, `flat4 updraft5 flat4 updraft5 up2 flat4 dgap5 cp flat3 updraft5 flat4 gull9 updraft5 up2 flat3 dgap5 walk7 hi cp updraft6 flat4 dgap5 swp6 nib7 down3 dgap5 flat3 down2 updraft5 flat4`, { gy: 18, lowg: true, hints: ['Updrafts lift you. The page feels light up here: gravity is low.'] });
  L('3-4', 'Smoke Stack', 3, 16, '', { boss: 'smoke', hints: ['Smoke Blot drops ink. Wait until he lies flat.'] });
  // ===== WORLD 4 · Winter Market (ice, icicles) =====
  L('4-1', 'Frozen Fountain', 4, 16, `flat5 ice6 flat4 iceS5 flat4 walk7 ice7 cp gap3 ice6 flat4 icicle8 spk1 ice6 walk8 flat3 dgap5 flat3 iceS6 cp flat3 gap3 ice8 sw9 flat4 walk8 ice5 flat4`, { hints: ['Ice is slippery! Plan your stops.'] });
  L('4-2', 'Lantern Lane', 4, 18, `flat5 ice6 stairs3 icicle8 ice6 up1 dgap5 cp flat4 wall2 ice7 down2 walk8 iceS6 flat3 perch7 flat4 icicle9 stairs3 ice6 cp flat4 gull8 dgap5 down3 ice6 sw9 spk2 flat4 down2`, { gy: 13 });
  L('4-3', 'Icicle Run', 4, 18, `flat5 icicle9 ice7 icicle9 flat4 dgap5 icicle8 cp ice6 spk2 icicle9 flat3 up2 ice7 icicle8 walk7 dgap5 cp flat3 icicle9 iceS7 icicle9 flat4 down2 gull8 ice7 sw9 icicle8 flat4 down2`, { gy: 13, chase: { sp: 1.2, delay: 200, behind: 520 }, hints: ['The Eraser is coming! Keep moving.'] });
  L('4-4', 'Frost Blot', 4, 16, '', { boss: 'frost', hints: ['Frost Blot spits ice. Stomp him when he slumps.'] });
  // ===== WORLD 5 · The Margin (dash, ink pools, vanishing ink) =====
  L('5-1', 'Gutter Walk', 5, 16, `flat5 vink8 flat4 dripper8 ink8 flat3 gap4 flat4 walk8 vink9 cp flat4 dripper8 spk2 ink8 flat4 gap5 flat3 nib8 vink8 flat4 cp dripper9 ink9 flat4 walk8 gap5 swp8 flat4`, { hints: ['Press Shift or X to dash across wide gaps!'] });
  L('5-2', 'Blotted Lines', 5, 18, `flat5 ink8 dripper8 vink9 flat3 gap5 cp flat3 up2 ink9 flat4 down2 dripper8 vink9 flat3 gap5 stairs3 cp flat3 dripper9 ink9 flat3 gap5 down3 walk8 vink8 swp8 flat4 dripper8 down2`, { gy: 13 });
  L('5-3', 'Page Edge', 5, 24, `flat4 spring4 vink8 spring3 dripper8 up1 spring4 vink9 cp flat3 spring3 gap5 up2 flat3 spring4 ink8 spring4 cp flat3 dripper8 hi gap5 flat3 spring3 vink9 down3 gap5 flat3 down4 ink9 flat4 down2 swp8 flat5`, { gy: 17 });
  L('5-4', 'The Blot', 5, 16, '', { boss: 'blot', hints: ['The Blot is lonely. Stomp it until it calms.'] });

  // ===== BONUS STAGES (optional side branches on the map) =====
  L('b1', 'Gallery of Arcs', 1, 16, `flat6 gap4 flat3 tmplat flat4 fork6 flat3 sw8 gap4 flat3 shield nook flat3 gap4 flat3 swp6 steps3 flat4`, { bonus: true, hints: ['Bonus page! Follow the arcs of drops to learn each jump.'] });
  L('b2', 'Rising Tide', 2, 30, `flat5 spring5 flat3 spring5 flat3 spring5 swp6 spring5 flat3 swim4 flat3 spring4 flat4`, { gy: 25, bonus: true, tide: { sp: .24 }, hints: ['The ink tide is rising. Climb!'] });
  L('b3', 'Moon Page', 3, 22, `flat5 rev swing6 flat3 dgap5 flat3 swing6 flat3 updraft5 flat3 steps3 flat3 swp6 dgap5 flat3 swing6 flat3 hi flat4`, { gy: 16, lowg: true, bonus: true, hints: ['Low gravity! You float higher and longer.'] });
  L('b4', 'Conveyor Cavern', 4, 16, `flat5 glue5 conv6 flat3 crush9 flat3 cback ice6 flat3 conv6 crush9 flat3 sw8 cback flat3 mplat flat3 swp8 conv6 flat4`, { bonus: true, dark: .6, hints: ['The cave is dark. The floor moves and crushers wait for no one.'] });
  L('b5', 'Eraser Run', 5, 16, `flat5 vink8 jet6 spinner6 dripper8 gap5 flat3 ink8 vink9 flat3 gap5 swp8 dripper9 vink8 flat3 gap5 flat3 ink9 sw8 vink8 flat4`, { bonus: true, chase: { sp: 1.5, delay: 150, behind: 520 }, hints: ['Run! The Eraser never stops.'] });
  const api = { LEVELS: LV, SEG, Builder };
  if (typeof module !== 'undefined') module.exports = api; else root.Levels = api;
})(typeof window !== 'undefined' ? window : globalThis);
