/* The loading pages: a sewing table seen from above, with a hoop in the middle.
   Between places the camera pulls back until the world is a picture in the hoop, the next place's name
   is sewn there while it loads, and then the camera goes in again. The pictures are in art/load/. */
(() => {
  'use strict';
  const RI = 3.06, DISC = 6.2; // inner edge of the hoop, and the width of the sewn pictures; the table is 16 x 9 (or 9 x 16) of the same units
  const $ = id => document.getElementById(id), lp = $('lp'), tab = $('lp-tab'), over = $('lp-over'), rim = $('lp-rim'), sign = $('lp-sign'), ring = $('lp-ring'), ndl = $('lp-needle'), tag = $('lp-tag'), wrap = $('wrap');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, soft = t => t * t * (3 - 2 * t), io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let calm = false; try { const q = matchMedia('(prefers-reduced-motion: reduce)'); calm = q.matches; q.addEventListener('change', e => { calm = e.matches; }); } catch (e) { }
  let vw = 1, vh = 1, u = 1, tall = false, light = 'day', drawn = '', P = 1, lens = 0, want = 0, shown = 0, seen = 0, focus = null, name = 'logo', fast = false, tick = 0, waited = 0, turn = 0;
  const S = window.LoadPage = { state: 'boot', ok: true };
  const got = {}, pics = {}, pic = src => pics[src] || (pics[src] = new Promise(done => { const i = new Image(); i.onload = () => (i.decode ? i.decode() : Promise.resolve()).catch(() => { }).then(() => { got[src] = i; done(i); }); i.onerror = () => { delete pics[src]; done(null); }; i.src = src; }));
  const tableOf = k => 'art/load/' + (tall ? 'tall-' : 'table-') + (tall && k === 'eve' ? 'day' : k) + (Math.max(vw, vh) * Math.min(2, devicePixelRatio || 1) > 2100 ? '-4k' : '') + '.webp';
  const lay = (src, i) => { const d = Math.min(2.5, devicePixelRatio || 1), W = tall ? 9 : 16, H = tall ? 16 : 9, k = Math.min(i.naturalWidth, Math.ceil(W * u * d)); if (drawn === src + k) return; drawn = src + k; tab.width = k; tab.height = Math.round(k * H / W); const g = tab.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, tab.width, tab.height); lp.classList.add('painted'); };
  const paint = () => { const src = tableOf(light); if (got[src]) return lay(src, got[src]); pic(src).then(i => i || pic(src.replace('-4k', ''))).then(i => { if (i && src === tableOf(light) && !(S.busy && S.busy())) lay(src, i); }); };
  const size = () => {
    vw = Math.max(1, innerWidth); vh = Math.max(1, innerHeight); tall = vw / vh < .8; const W = tall ? 9 : 16, H = tall ? 16 : 9; u = Math.max(vw / W, vh / H);
    tab.style.width = W * u + 'px'; tab.style.height = H * u + 'px'; over.style.width = over.style.height = DISC * u + 'px'; rim.style.width = rim.style.height = RI * 2 * u + 'px'; lp.style.setProperty('--u', u + 'px'); tag.style.bottom = (tall ? vh * .025 : Math.max(8, (vh / 2 - (RI + .30) * u) / 2 - 20)) + 'px'; paint(); apply(true);
  };
  /* P: 0 = in the world, 1 = the hoop lies on the table. lens: how much of the world still shows in it. */
  let last = '';
  function apply(force) {
    const key = P.toFixed(4) + lens.toFixed(3) + shown.toFixed(3) + S.state; if (!force && key === last) return; last = key; const idle = S.state === 'idle';
    lp.style.visibility = idle ? 'hidden' : 'visible'; if (idle) { wrap.style.transform = wrap.style.clipPath = wrap.style.opacity = wrap.style.transformOrigin = wrap.style.willChange = ''; return; }
    const r1 = RI * u, f0 = focus || { x: vw / 2, y: vh / 2 }, st = S.box || { x: 0, y: 0, w: vw, h: vh }, e = calm ? 1 : io(P), still = calm || S.state === 'boot' || S.state === 'splash';
    const rl = Math.min(st.w, st.h) * .45, f1 = { x: clamp(f0.x, st.x + rl, st.x + st.w - rl), y: clamp(f0.y, st.y + rl, st.y + st.h - rl) }, R0 = Math.hypot(Math.max(f0.x, vw - f0.x), Math.max(f0.y, vh - f0.y)) * 1.03;
    /* first the hoop closes round the world, then both draw back together */
    const l0 = Math.log(R0), l1 = Math.log(rl), l2 = Math.log(r1), l = mix(l0, l2, e), R = Math.exp(l), a = soft(clamp((l0 - l) / Math.max(.01, l0 - l1))), q = soft(clamp((l1 - l) / Math.max(.01, l1 - l2))), s = rl > r1 ? mix(1, r1 / rl, clamp((l1 - l) / Math.max(.01, l1 - l2))) : mix(1, r1 / rl, a), fx = mix(f0.x, f1.x, a), fy = mix(f0.y, f1.y, a), K = R / r1, sx = Math.max(0, K * (tall ? 4.5 : 8) * u - vw / 2), sy = Math.max(0, K * (tall ? 8 : 4.5) * u - vh / 2), // the table must always reach the edges of the window
      cx = clamp(mix(fx, vw / 2, q), vw / 2 - sx, vw / 2 + sx), cy = clamp(mix(fy, vh / 2, q), vh / 2 - sy, vh / 2 + sy);
    tab.style.transform = over.style.transform = `translate(-50%,-50%) translate(${(cx - vw / 2).toFixed(2)}px,${(cy - vh / 2).toFixed(2)}px) scale(${K.toFixed(5)})`;
    wrap.style.opacity = lens; if (still) wrap.style.transform = wrap.style.clipPath = ''; else { wrap.style.transformOrigin = '0 0'; wrap.style.transform = `translate(${(cx - s * fx).toFixed(2)}px,${(cy - s * fy).toFixed(2)}px) scale(${s.toFixed(5)})`; wrap.style.clipPath = `circle(${(R / s).toFixed(2)}px at ${fx.toFixed(2)}px ${fy.toFixed(2)}px)`; }
    sign.style.opacity = ring.style.opacity = ndl.style.opacity = S.state === 'boot' || S.state === 'splash' ? '' : shown; rim.style.opacity = calm ? 0 : lens;
  }
  const SAYS = { logo: 'Plush Valley 4K', farm: 'The Farm', village: 'Stitchwick Village', wilds: 'The Wooly Wilds', house: 'Farmhouse', greenhouse: 'Greenhouse', townhall: 'Town Hall', bakery: 'Juniper\'s Bakery', store: 'Dee\'s Seeds and Sundries', smithy: 'Ironsides Smithy', workshop: 'Dr. Bolt\'s Workshop', noodle: 'The Noodle Nook', library: 'Sage\'s Library', ranch: 'Clem\'s Ranch', coop: 'The Coop', barn: 'The Barn', cave: 'Thimble Cave', night: 'Good Night', morning: 'Good Morning', nap: 'Nap Time', pillows: 'Fluffing the Pillows', party: 'Festival Time', stitch: 'Just a Stitch' };
  const setSign = n => { if (!SAYS[n]) n = 'stitch'; name = n; sign.alt = SAYS[n]; const src = 'art/load/' + n + '.webp'; if (!sign.src.endsWith(src)) sign.src = src; };
  S.setLight = k => { if (k === light) return; const src = tableOf(k); if (!got[src] && drawn) { pic(src).then(i => { if (i && !S.busy()) S.setLight(k); }); return; } light = k; paint(); }; // the light on the table changes while nobody is looking
  /* while the game itself loads */
  S.progress = k => { want = Math.max(want, clamp(k)); };
  S.say = t => { $('lp-say').textContent = t; };
  const spin = () => { if (S.state !== 'boot' && S.state !== 'splash') return; seen += (want - seen) * (want === 1 ? .16 : .09); if (want === 1 && seen > .992) seen = 1; const a = seen * 360; ring.style.maskImage = ring.style.webkitMaskImage = seen >= 1 ? 'none' : `conic-gradient(#000 ${a}deg,transparent ${a + .5}deg)`; ndl.style.transform = `rotate(${a}deg)`; if (seen >= 1) { ndl.classList.add('gone'); return; } requestAnimationFrame(spin); };
  S.splash = (o = {}) => { want = 1; S.state = 'splash'; lp.className = 'splash'; $('lp-say').textContent = o.text || ''; const b = $('lp-by'); b.textContent = o.by || ''; b.onclick = e => { e.stopPropagation(); if (o.click) o.click(); }; apply(true); };
  /* the game drives these from its own clock */
  S.close = o => { // o: { x, y in the window, sign, fast, light, box }
    focus = o.x === undefined ? null : { x: clamp(o.x, 0, vw), y: clamp(o.y, 0, vh) }; S.box = o.box; if (o.light) S.setLight(o.light); setSign(o.sign || 'stitch'); fast = !!o.fast; lp.className = 'go'; ring.style.maskImage = ring.style.webkitMaskImage = 'none'; ndl.classList.remove('gone'); ndl.style.transform = ''; $('lp-say').textContent = $('lp-by').textContent = '';
    if (S.state !== 'opening') { P = 0; lens = 1; } shown = 0; S.state = 'closing'; wrap.style.willChange = 'transform,clip-path'; apply(true);
  };
  S.leave = box => { S.box = box; focus = { x: vw / 2, y: vh / 2 }; P = 1; lens = 0; shown = 1; tick = 0; fast = false; S.state = 'shut'; lp.className = ''; $('lp-say').textContent = $('lp-by').textContent = ''; apply(true); }; // from the first page into the title
  S.held = () => { S.state = 'hold'; tick = waited = 0; };
  S.step = (dt, ready) => {
    const f = fast ? .6 : 1;
    if (S.state === 'closing') { P = Math.min(1, P + dt / (fast ? .30 : .5)); if (P > .84) lens = Math.max(0, lens - dt / (.13 * f)); if (lens < .45) shown = Math.min(1, shown + dt / (.14 * f)); if (calm) { P = 1; lens = Math.max(0, lens - dt / .2); shown = 1 - lens; } if (P >= 1 && lens <= 0 && shown >= 1) { S.state = 'shut'; tick = 0; } }
    else if (S.state === 'hold') { waited += dt; if (ready || waited > 12) tick += dt; if (tick > (fast ? calm ? .3 : .06 : .5)) S.state = 'opening'; }
    else if (S.state === 'opening') { shown = Math.max(0, shown - dt / (.12 * f)); if (shown < .5) lens = Math.min(1, lens + dt / (.14 * f)); if (lens > .6) P = Math.max(0, P - dt / (fast ? .32 : .52)); if (calm) P = 1; if ((calm ? lens >= 1 && shown <= 0 : P <= 0)) { S.state = 'idle'; lp.className = ''; paint(); } }
  };
  S.free = () => S.state === 'idle' || S.state === 'opening' && (P < .35 || calm && lens > .8); // near enough to walk on
  S.busy = () => /closing|shut|hold|opening/.test(S.state);
  S.frame = () => { if (S.state === 'shut') tick++; apply(); };
  S.settled = () => S.state === 'shut' && tick >= 2; // the closed page has really been on the screen
  S.preload = async list => { for (const k of ['day', 'night', 'eve']) await pic(tableOf(k)); for (const n of list) await pic('art/load/' + n + '.webp'); };
  addEventListener('resize', size); size(); requestAnimationFrame(spin);
})();
