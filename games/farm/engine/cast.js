'use strict';
/* The cast. Every person, foe, boss and animal is a hand-posed picture from cast/sheets,
   stood upright in the scene and lit by the same sun, lamps and flashes as everything else.
   The old jointed model stays inside, unseen: it throws the shadow, takes the poses the
   story asks for, and steps forward again if a picture cannot be loaded.
   cast/frames.js lists the frames: [x, y, w, h, foot x, foot y, squash]. */
const Cast = { on: !Bot && typeof CAST_FRAMES !== 'undefined', tex: {}, plain: 0, dir: '../post/cast/' };
{
  const F = Cast.on ? CAST_FRAMES : {};
  /* model name -> picture. A function picks by the model's colour or number. */
  const by = (key, map, or) => v => map[v && v[key]] || or;
  const WHO = {
    posy: 'posy-rudd', dimmet: 'dimmet', dimmet2: 'dimmet-wings-open', low: 'low', thrum: 'baroness-thrum', iola: 'iola-fenn', nib: 'nib', tarry: 'postmaster-tarry', junior: 'junior', clerk: 'council-clerk', sorrel: 'grandmother-sorrel', bee: 'bee-of-hum-hollow', badger: 'keep-guard', wick: 'mrs-wick', tilly: 'tilly', mole: 'forewoman-dell', mole2: 'pip', brack: 'ludlow-brack', hand: 'stagehand', mayor: 'mayor-of-cockle-bay', sailor: 'ferryman', crane: 'captain-crane', haggle: 'mother-haggle', goose: 'sergeant-goose', master: 'duelling-master', snips: 'gardener-snips', can: 'gardener-snips-fight', wickman: 'lamp-maker', mothA: 'court-moth-1', mothB: 'court-moth-2', king: 'king-tallow', queen: 'queen-tallow', vesper: 'duchess-vesper', steward: 'steward', bristle: 'colonel-bristle', smith: 'shopkeeper', gambler: 'gambler', toll: 'the-tollmaster', ghost: 'highwayman-ghost',
    blot: 'ink-bailiff', tollhog: by('c', { '#a03f3a': 'hodge', '#3f6d8c': 'podge', '#8a5a8c': 'oddment-toll-hog' }, 'toll-hog'), wasp: by('c', { '#d9694a': 'sand-wasp' }, 'road-wasp'), mouse: by('c', { '#4b4a78': 'margin-crawler' }, 'hedge-mouse'), snail: by('c', { '#8f98c8': 'racing-snail-brasso', '#8fb3e0': 'racing-snail-brasso', '#e8b04a': 'racing-snail-crumb', '#9fd07a': 'racing-snail-pickle' }, 'bramble-snail'), crab: by('c', { '#4f8fb0': 'shore-crab', '#5a9a6a': 'oddment-crab' }, 'grate-crab'), lampy: 'court-lamp', slag: by('c', { '#e8b04a': 'sand-imp' }, 'slag-imp'), notice: 'final-notice', ministamp: 'hand-stamp', snapper: by('c', { '#6fae58': 'clipped-swan' }, 'snapbush'), ghosty: 'unsaid-thing', urn: 'grave-jar', usher: 'angry-usher',
    leg: 'table-leg', stamper: 'old-stamper', mumble: by('c', { '#d9b07a': 'old-mumble-temple' }, 'old-mumble'), quill: 'inkling-quill', racket: 'the-great-racket', spot: v => v && v.off ? 'shade' : 'lime', drake: 'the-third-act-head', seg: v => v && v.i ? 'the-third-act-middle' : 'the-third-act-tail', bloom: 'the-bilge-bloom', feeler: 'feeler', dup: 'duplicate', topiary: 'the-grand-topiary', bud: 'snapping-head', cocoon: 'the-chrysalis', grub: 'the-chrysalis-hatched', beetle: 'barnaby', whale: 'the-furnace-whale', night: v => ({ '#3fa3a0': 'dot', '#e0822c': 'dash', '#b08ad0': 'comma', '#e8e4dc': 'colon', '#8f8f3f': 'semi' })[v && v.c] || 'dot', cabinet: 'the-flying-cabinet', seal: 'the-seal', seye: 'wax-eye', overtime: 'overtime', carbon: 'carbon', blotb: 'blot', boss_stamp: v => ['junior-stamp', 'senior-stamp', 'head-of-stamps', 'the-registrar'][v && v.i || 0], press: 'printing-press', desk: 'the-tollmaster-desk', ledger: 'the-tollmaster-ledger', unwritten: 'the-unwritten',
    shadow: v => v.of === 'posy' ? 'mirror-posy' : Cast.who(v.of), paperof: v => ({ stamper: 'paper-stamper', quill: 'paper-quill', racket: 'paper-racket', crane: 'paper-captain' })[v.of] || Cast.who(v.of),
    bfly: 'butterfly', bird: 'bird', fish: 'fish', sheep: 'sheep', hen: 'hen', duck: 'duck', rabbit: 'rabbit', cat: 'cat', frog: 'frog', jelly: 'jellyfish', owl: 'owl', crow: 'crow', bat: 'bat', gull: 'gull'
  };
  for (let i = 0; i < 12; i++) WHO['folk' + i] = 'townsperson-' + String(i + 1).padStart(2, '0');
  /* the heroes grow up: which picture each of them wears at each form */
  const FORM = Cast.FORM = { posy: ['posy-rudd', 'posy-round-captain', 'posy-carillon-courier'], dimmet: ['dimmet', 'dimmet-honeylamp', 'dimmet-lamp-prince'], dimmet2: ['dimmet-wings-open', 'dimmet-wings-open', 'dimmet-lamp-prince-open'], low: ['low', 'low-harvest-warden', 'low-midnight-verger'], thrum: ['baroness-thrum', 'thrum-general', 'thrum-iron-baroness'], iola: ['iola-fenn', 'iola-high-judge', 'iola-last-word'] };
  Object.assign(WHO, { tally: 'o-coin', parcel: 'o-parcel', opened: 'o-parcel-open', postbox: 'o-post-box', arrow: 'o-exit-arrow', pursep: 'o-purse', chimeM: v => 'o-chime-' + (Math.max(0, ['#8fd08a', '#7fc4e8', '#f0a05a', '#c0a0f0', '#f08fb0', '#ffd45a', '#ffffff'].indexOf(v && v.c)) + 1) });
  Cast.formed = (id, n) => { const l = FORM[id], k = l && l[clamp(n, 1, 3) - 1]; return F[k] ? k : l && l[0]; };
  Object.assign(FORM, typeof RECRUITFORM !== 'undefined' ? RECRUITFORM : {});
  Cast.who = (id, v) => { if (FORM[id]) { const h = D && D.heroes[id === 'dimmet2' ? 'dimmet' : id], n = Cast.formed(id, h && h.form || 1); return F[n] ? n : null; } const w = WHO[id], n = typeof w === 'function' ? w(v) : w; return F[n] ? n : F[id] ? id : null; };
  /* some models come in other colours: [colour, how much, whole picture or only its bright parts] */
  const TONE = { bird: 1, cat: 1, rabbit: 1, bfly: 1, fish: 1, gull: 0 }, toneOf = (id, v) => TONE[id] && v && v.c ? [lin(v.c), .92, 0] : id === 'whale' && v && v.glass ? [lin('#8fe0d4'), .85, 1] : id === 'shadow' && v.of !== 'posy' ? [lin('#4a58a8'), .85, 1] : null;

  /* ---------- pictures ---------- */
  const busy = new Set();
  Cast.want = n => {
    const T = Cast.tex[n]; if (T) { T.used = performance.now(); return T; } const t = Cast.tex[n] = { ok: 0, bad: 0, used: performance.now(), map: null, on: new Set() }, im = new Image();
    t.wait = new Promise(done => { const end = () => { busy.delete(t); done(); }; busy.add(t);
      im.onload = async () => { try { await im.decode(); } catch (e) { } /* unpacked off to one side, so that nothing stutters */ let src = im; const k = isTouch ? .62 : 1; if (k < 1) { src = document.createElement('canvas'); src.width = Math.round(im.width * k); src.height = Math.round(im.height * k); const c = src.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(im, 0, 0, src.width, src.height); } // phones keep a smaller copy
        const m = t.map = new T3.Texture(src); m.encoding = T3.sRGBEncoding; m.minFilter = T3.LinearMipmapLinearFilter; m.anisotropy = 4; m.needsUpdate = true; t.size = src.width * src.height * 5.34; t.ok = 1; t.on.forEach(f => f()); end(); };
      im.onerror = () => { t.bad = 1; t.on.forEach(f => f()); end(); }; });
    im.src = F[n] && F[n].src || `${Cast.dir}sheets/${n}.webp`; return t;
  };
  Cast.settled = (ms = 3500) => busy.size ? Promise.race([Promise.all([...busy].map(t => t.wait)), new Promise(r => setTimeout(r, ms))]) : Promise.resolve();
  /* let go of pictures nobody has drawn for a while */
  Cast.tidy = () => { let room = isTouch ? 150e6 : 420e6; const now = performance.now(), l = Object.entries(Cast.tex).filter(([, t]) => t.ok).sort((a, b) => b[1].used - a[1].used); for (const [n, t] of l) if ((room -= t.size) < 0 && now - t.used > 8000) { t.map.dispose(); delete Cast.tex[n]; } };

  /* ---------- the card a picture is printed on ---------- */
  const geo = new T3.BufferGeometry(); { const A = (n, a, k) => geo.setAttribute(n, new T3.Float32BufferAttribute(a, k)); A('position', [0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0], 3); A('normal', [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3); A('uv', [0, 0, 1, 0, 0, 1, 1, 1], 2); A('fx', [0, 0, 0, .95, 0, 0, 0, .95, 0, 0, 0, .95, 0, 0, 0, .95], 4); geo.setIndex([0, 1, 2, 2, 1, 3]); geo.boundingBox = new T3.Box3(new T3.Vector3(0, .5, 0), new T3.Vector3(0, .5, 0)); geo.boundingSphere = new T3.Sphere(new T3.Vector3(0, 1, 0), 3.4); }
  const cardMat = map => {
    const uni = { uUV: { value: new T3.Vector4() }, uTone: { value: new T3.Vector4(0, 0, 0, 0) }, uAll: { value: 0 }, uHit: { value: 0 } };
    const m = dress(std({ vertexColors: false, map, envMapIntensity: .55, transparent: true, alphaTest: .4, side: T3.DoubleSide, blending: T3.CustomBlending, blendSrc: T3.SrcAlphaFactor, blendDst: T3.OneMinusSrcAlphaFactor, blendSrcAlpha: T3.OneFactor, blendDstAlpha: T3.OneMinusSrcAlphaFactor }), 'cast', {}, uni), f0 = m.onBeforeCompile;
    m.onBeforeCompile = s => { f0(s); const V = (a, b) => { s.vertexShader = s.vertexShader.replace(a, b); }, P = (a, b) => { s.fragmentShader = s.fragmentShader.replace(a, b); };
      V('#include <common>', '#include <common>\nuniform vec4 uUV;uniform vec2 uSunD;'); V('#include <uv_vertex>', 'vUv=uUV.xy+uv*uUV.zw;');
      // look for shade from a point beyond its own shadow-thrower, so a tree darkens Posy but Posy does not
      V('#include <shadowmap_vertex>', T3.ShaderChunk.shadowmap_vertex.replace('worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 )', 'worldPosition + vec4( normalize( vec3( uSunD.x, 1., uSunD.y ) ) * 1.9, 0. )'));
      P('#include <common>', '#include <common>\nuniform vec4 uTone;uniform float uAll,uHit;');
      P('#include <color_fragment>', 'diffuseColor.rgb*=1.12;if(uTone.a>0.){vec3 c=diffuseColor.rgb;float l=dot(c,vec3(.3,.59,.11)),h=max(c.r,max(c.g,c.b)),q=(h-min(c.r,min(c.g,c.b)))/(h+.001);diffuseColor.rgb=mix(c,uTone.rgb*(.18+1.9*l),uTone.a*max(uAll,ss(.30,.55,q)));}');
      P('#include <normal_fragment_maps>', 'normal=normalize(vec3(-.18,.42,.89));');
      P('gl_FragColor.a=1.-clamp(gz,0.,1.)*.75;', 'gl_FragColor.a=diffuseColor.a;gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.),uHit);'); };
    return { m, uni };
  };
  const ghostMat = new T3.MeshBasicMaterial({ colorWrite: false, depthWrite: false });

  /* how big each picture stands, in world units per hundred pixels of sheet */
  const BASE = .56, SIZE = Cast.SIZE = { 'baroness-thrum': 0.59, 'highwayman-ghost': 0.5, 'unsaid-thing': 0.5, 'hedge-mouse': 0.56, 'margin-crawler': 0.56, 'bramble-snail': 0.56, 'racing-snail-brasso': 0.56, 'racing-snail-crumb': 0.56, 'racing-snail-pickle': 0.56, 'slag-imp': 0.52, 'sand-imp': 0.52, 'final-notice': 0.53, 'hand-stamp': 0.42, snapbush: 0.62, 'clipped-swan': 0.58, 'grave-jar': 0.5, 'table-leg': 0.32, 'old-stamper': 0.86, 'paper-stamper': 0.86, 'old-mumble': 1.0, 'old-mumble-temple': 1.0, 'inkling-quill': 0.9, 'paper-quill': 0.9, 'the-great-racket': 0.62, 'paper-racket': 0.62, lime: 0.62, shade: 0.62, 'the-third-act-head': 0.7, 'the-third-act-middle': 0.66, 'the-third-act-tail': 0.66, 'the-bilge-bloom': 0.85, feeler: 0.64, 'the-grand-topiary': 0.74, 'snapping-head': 0.5, 'the-chrysalis': 0.78, 'the-chrysalis-hatched': 0.68, barnaby: 0.98, 'the-furnace-whale': 1.1, 'the-flying-cabinet': 1.1, 'the-seal': 1.0, 'wax-eye': 0.38, overtime: 0.82, blot: 0.66, 'junior-stamp': 0.58, 'senior-stamp': 0.6, 'head-of-stamps': 0.62, 'the-registrar': 0.64, 'printing-press': 0.92, 'the-tollmaster-desk': 0.74, 'the-tollmaster-ledger': 0.86, 'the-unwritten': 0.95, 'colonel-bristle': 0.66, 'captain-crane': 0.58, butterfly: 0.17, bird: 0.27, gull: 0.28, crow: 0.28, bat: 0.26, owl: 0.34, fish: 0.24, sheep: 0.58, hen: 0.38, duck: 0.33, rabbit: 0.28, cat: 0.33, frog: 0.27, jellyfish: 0.55 }, DROP = { jellyfish: .85 }; Object.assign(SIZE, { 'posy-round-captain': .57, 'posy-carillon-courier': .58, 'dimmet-honeylamp': .57, 'dimmet-lamp-prince': .58, 'dimmet-lamp-prince-open': .58, 'low-harvest-warden': .57, 'low-midnight-verger': .58, 'thrum-general': .6, 'thrum-iron-baroness': .62, 'iola-high-judge': .57, 'iola-last-word': .58, 'o-coin': .52, 'o-parcel': .72, 'o-parcel-open': .72, 'o-post-box': .78, 'o-exit-arrow': .78, 'o-purse': .5 }, Cast.on && typeof KINDSIZE !== 'undefined' ? KINDSIZE : {}); // DROP: how far below its middle a thing hangs

  /* ---------- playing the frames ---------- */
  const R = new T3.Vector3(), U = new T3.Vector3(), T = new T3.Vector3(), O = new T3.Vector3(), X = new T3.Vector3(), Y = new T3.Vector3(), Z = new T3.Vector3(), C0 = new T3.Vector3(), C1 = new T3.Vector3(), C2 = new T3.Vector3();
  const CHEER = /cheer|hold|wave|shout/, SAY = /tell|talk|ask|point|bang|sly|write/;
  /* the second sheet holds the livelier poses. It is fetched the first time one is wanted. */
  const more = S => { if (!S.d.more) return null; const t = S.ty || (S.ty = Cast.want(S.n + '.b')); t.used = performance.now(); return t.ok ? S.d.more.anims : null; };
  Cast.lively = g => { const S = g && g.userData.cast; if (S) more(S); };
  function choose(S, g, now) { // which row of the sheet, and which frame in it
    const A = S.d.anims; S.b = 0; if (S.d.thing) { const c = A.idle; return c.f[Math.floor((S.ph + now / 1000 * c.t) % c.f.length)]; }
    const D0 = g.userData, live = now - S.posed < 220, has = n => A[n], back = S.back && A.back_idle, u = D0.unit, G = D0.gest && D0.gest.t0 != null ? D0.gest.k : null;
    const loop = (n, sp = 1) => { const c = A[n]; return c.f[Math.floor((S.ph + now / 1000 * c.t * sp) % c.f.length)]; }, still = (n, i) => A[n].f[Math.min(i, A[n].f.length - 1)];
    const x = (n, i, sp = 1) => { const B = more(S), c = B && B[n]; if (!c) return null; S.b = 1; return c.f[i == null ? Math.floor((S.ph + now / 1000 * c.t * sp) % c.f.length) : Math.min(i, c.f.length - 1)]; };
    if (Math.abs(Math.abs(g.rotation.z) - Math.PI / 2) < .25 && has('down')) { S.laid = 1; return still('down', 0); }
    if (now - S.blk < 420) { const f = x('block', now - S.blk < 160 ? 0 : 1); if (f) return f; }
    if (now - S.hurt < 340 && has('hurt')) return still('hurt', now - S.hurt < 150 ? 0 : 1);
    if (D0.sw != null && has('attack')) {
      if (D0.sw2) { if (now - S.cs > 900) S.cs = now; const q = now - S.cs, f = x('cast', D0.sw > -1.3 ? 0 : D0.sw > -2.45 ? 1 : q < 520 ? 2 : 3); if (f) return f; S.sw = now; return still(has('win') ? 'win' : 'attack', 1); }
      S.sw = now; const up = S.sv == null || D0.sw < S.sv - .001 || D0.sw <= -2.45 && !S.hit; S.sv = D0.sw; if (up) { S.hit = 0; return still('attack', D0.sw < -1.5 ? 1 : 0); } S.hit = 1; return still('attack', D0.sw < -1.1 ? 2 : 3); }
    if (S.sv != null) { const q = now - S.sw; if (S.hit && q < 260) return still('attack', q < 130 ? 4 : 5); S.sv = null; S.hit = 0; }
    if (now < S.fun) { const f = x('laugh'); if (f) return f; }
    if (now - S.gasp < 620) { const f = x('gasp', now - S.gasp < 110 ? 0 : 1); if (f) return f; }
    if (live && S.air) { if (Mode === 'battle' && has('win')) return loop('win'); S.aired = now; const f = x('jump', S.vy > .4 ? 1 : 2); if (f && !(back && S.vy > .4)) return f; S.b = 0; return still(back && has('back_walk') ? 'back_walk' : 'walk', 2); }
    if (now - S.aired < 110) { const f = x('jump', 0); if (f) return f; }
    const w = live ? S.w : S.go > .45 ? 1 : 0; if (w > .12) { if (!back && (S.quick || Mode === 'battle') && w > .72) { const f = x('run', null, clamp(w, .8, 1.25)); if (f) return f; } S.b = 0; return loop(back && has('back_walk') ? 'back_walk' : 'walk', clamp(.55 + w * .5, .6, 1.5)); }
    if (u && u.hp > 0) { const e = u.st, f = e.doze || e.stamp || e.daze ? x('daze') : e.guard ? x('block', 1) : u.hp < u.mhp * .3 && u.hp > 0 ? x('tired') : null; if (f) return f; S.b = 0; }
    if (back) return loop('back_idle');
    if (G) { const f = /laugh/.test(G) ? x('laugh') : /shock|gasp|spot|jolt|scare|start/.test(G) ? x('gasp', 1) : /sad|slump|weary|tired|droop/.test(G) ? x('tired') : /daze|dizzy|sway|faint/.test(G) ? x('daze') : /brace|duck|hide|cower/.test(G) ? x('block', 1) : /cast|raise|magic/.test(G) ? x('cast') : null; if (f) return f; S.b = 0;
      if (CHEER.test(G) && has('win')) { if (G === 'cheer' && S.ph % 2 > 1) { const q = x('laugh'); if (q) return q; S.b = 0; } return G === 'hold' ? still('win', 2) : loop('win'); } }
    if ((D0.talk > S.t || G && SAY.test(G)) && has('talk')) return loop('talk');
    if (D0.shut && has('blink')) return A.blink.f[0];
    if (has('blink') && (now / 1000 + S.ph) % 3.7 < .13) return A.blink.f[0]; return loop('idle');
  }
  function place(rend, scene, cam) { // called just before the card is drawn
    const S = this.userData, g = this.parent, now = performance.now(), M = g.matrixWorld; S.tx.used = now; if (!S.tx.ok) return; S.laid = 0;
    M.extractBasis(C0, C1, C2); const sx = (C0.length() + C2.length()) / 2, sy = C1.length(); O.setFromMatrixPosition(M); cam.matrixWorld.extractBasis(R, U, T);
    if (now - S.seen > 45) { const dt = (now - S.seen) / 1000; S.go = S.seen && dt < .5 ? Math.hypot(O.x - S.px, O.z - S.pz) / dt : 0; S.vy = S.seen && dt < .5 ? (O.y - S.py) / dt : 0; S.py = O.y; S.px = O.x; S.pz = O.z; S.seen = now; }
    C2.y = 0; const a = Math.atan2(C2.x, C2.z) + (g.userData.turn || 0) * .8, fx = Math.sin(a), fz = Math.cos(a), dx = fx * R.x + fz * R.z, dz = (fx * T.x + fz * T.z) / (Math.hypot(T.x, T.z) || 1);
    if (Math.abs(dx) > .16) S.flip = dx < 0; if (Mode === 'battle') S.back = false; else if (dz < -.3) S.back = true; else if (dz > -.05) S.back = false;
    const f = choose(S, g, now), k = S.k, [px, py, w, h, ax, ay, sq] = f, [W, H] = (S.b ? S.d.more : S.d).size, map = (S.b ? S.ty : S.tx).map, fl = S.flip ? -1 : 1; if (this.material.map !== map) this.material.map = map; S.uni.uUV.value.set(px / W, 1 - (py + h) / H, w / W, h / H); S.uni.uHit.value = now - S.hurt < 70 ? .85 : 0;
    // tilt: a wobble turns the card, a leap points it
    const e = g.rotation, roll = S.laid ? 0 : clamp(Math.atan2(Math.sin(e.z), Math.cos(e.z)), -3.2, 3.2) * (S.back ? -1 : 1) - Math.sin(e.x) * fl, c = Math.cos(roll), s = Math.sin(roll);
    // stand it upright: a fixed camera sees the same picture, and walls behind stay behind
    const lean = Math.max(.35, U.y); Y.set(0, 1 / lean, 0);
    const kx = k * sx / Math.sqrt(sq), ky = k * sy * sq; X.copy(R).multiplyScalar(c).addScaledVector(Y, s).multiplyScalar(kx * w * fl); Z.copy(R).multiplyScalar(-s).addScaledVector(Y, c).multiplyScalar(ky * h);
    O.y -= (S.laid ? .25 : 0) + S.drop * sy; O.addScaledVector(X, -ax / w).addScaledVector(Z, -(h - ay) / h); const low = (h - ay) * ky / lean; O.addScaledVector(T, Math.min(.9, .03 + Math.max(.06, low) / Math.max(.3, T.y)));
    const m = this.matrixWorld.elements; m[0] = X.x; m[1] = X.y; m[2] = X.z; m[3] = 0; m[4] = Z.x; m[5] = Z.y; m[6] = Z.z; m[7] = 0; m[8] = T.x; m[9] = T.y; m[10] = T.z; m[11] = 0; m[12] = O.x; m[13] = O.y; m[14] = O.z; m[15] = 1;
  }
  function card(g, n, id, v) {
    const tx = Cast.want(n), d = F[n], idle = d.anims.idle.f[0], S = { n, d, tx, w: 0, air: 0, t: 0, posed: -1e9, hurt: -1e9, blk: -1e9, gasp: -1e9, aired: -1e9, cs: -1e9, fun: 0, vy: 0, py: 0, quick: !!FORM[id], ph: Math.random() * 9, flip: false, back: false, seen: 0, go: 0, k: (SIZE[n] || (d.thing ? .62 : BASE)) / 100 * 132 / (d.ppu || 132), drop: DROP[n] || 0, uni: null }, q = new T3.Mesh(geo, ghostMat);
    q.userData = S; q.receiveShadow = true; q.visible = false; q.onBeforeRender = place; g.add(q); g.userData.cast = S; g.userData.card = q;
    const meet = () => { if (!tx.ok) { Cast.show(g, true); return; } const c = cardMat(tx.map), t = toneOf(id, v); S.uni = c.uni; if (t) { c.uni.uTone.value.set(t[0].r, t[0].g, t[0].b, t[1]); c.uni.uAll.value = t[2]; } q.material = c.m; q.visible = true; Cast.show(g, false); };
    if (tx.ok || tx.bad) meet(); else { tx.on.add(meet); Cast.show(g, false); setTimeout(() => { if (!tx.ok) Cast.show(g, true); }, 5000); } return S;
  }
  /* bring the jointed model forward, or send it back to being a shadow */
  Cast.show = (g, on) => { for (const m of g.userData.meshes || []) { m.material = on ? m.userData.mat0 : ghostMat; m.userData.mat = m.material; for (const c of m.children) if (c.isMesh && (c.material === MatO || c.userData.eye)) c.visible = on; } };

  const STANDIN = typeof KINSHADOW !== 'undefined' ? KINSHADOW : {}; Cast.standin = STANDIN;
  if (!Cast.on) { const m0 = model, b0 = bake; model = (id, v) => m0(STANDIN[id] || id, v); bake = (id, v) => b0(STANDIN[id] || id, v); }
  if (Cast.on) {
    const model0 = model, tint0 = tint, bake0 = bake, face0 = faceOf, stamp0 = stampOf, fade0 = fade, pose1 = pose;
    model = (id, v) => { const g = model0(STANDIN[id] || id, v), n = Cast.plain ? null : Cast.who(id, v); if (!n) return g; for (const m of g.userData.meshes) m.userData.mat0 = m.userData.mat; for (const e of g.userData.eyes || []) e.userData.eye = 1; card(g, n, id, v); return g; };
    bake = (id, v) => { const m = bake0(STANDIN[id] || id, STANDIN[id] ? undefined : v), n = Cast.who(id, v); if (!n) return m; const g = new T3.Group(); m.userData = { mat: MatC, mat0: MatC }; g.userData = { id, parts: {}, meshes: [m] }; g.add(m); card(g, n, id, v); return g; };
    tint = (g, mat) => { const S = g.userData.cast; if (!S || !S.tx.ok) return tint0(g, mat); if (mat === MatW) S.hurt = performance.now(); };
    pose = (g, t, w = 0, air = 0) => { pose1(g, t, w, air); const S = g.userData.cast; if (S) { S.posed = performance.now(); S.w = w; S.air = air; S.t = t; } };
    faceOf = id => { const n = Cast.who(id); return n && F[n].src ? F[n].src : n && !F[n].thing ? `${Cast.dir}faces/${n}.webp` : face0(id); };
    stampOf = (id, v, ink) => { const n = Cast.who(id, v); if (!n || Cast.want(n).ok) return stamp0(id, v, ink); Cast.plain = 1; try { const s = stamp0(id, v, ink); delete stampArt[id + JSON.stringify(v || 0)]; return s; } finally { Cast.plain = 0; } };
    fade = async on => { if (!on) await Cast.settled(); await fade0(on); if (on) Cast.tidy(); };
  }
}
