/* Art kit: every model in the game is assembled here from simple shapes. */
const V3 = THREE.Vector3;
const INK = '#2b1b3d';
const TAU = Math.PI * 2;

/* The clay surface: a tiling relief map of thumb dents, fingerprints and tool marks,
   turned into a normal map and wrapped round everything from three sides. */
const clayTex = (() => {
  const N = 512, h = new Float32Array(N * N), at = (x, y) => ((y + N) % N) * N + (x + N) % N; let seed = 7; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let k = 0; k < 90; k++) { const cx = R() * N, cy = R() * N, r = 24 + R() * 60, a = (R() - .5) * 1.5; for (let y = -r | 0; y <= r; y++) for (let x = -r | 0; x <= r; x++) { const d = (x * x + y * y) / (r * r); if (d < 1) h[at(cx + x | 0, cy + y | 0)] += a * (1 - d) * (1 - d); } } // soft dents
  for (let k = 0; k < 8; k++) { const cx = R() * N, cy = R() * N, r = 26 + R() * 14, t = R() * 6.3, c = Math.cos(t), s = Math.sin(t); for (let y = -r * 1.4 | 0; y <= r * 1.4; y++) for (let x = -r * 1.4 | 0; x <= r * 1.4; x++) { const u = (x * c + y * s) / r, v = (y * c - x * s) / (r * 1.35), d = u * u + v * v; if (d < 1) h[at(cx + x | 0, cy + y | 0)] += Math.sin(Math.sqrt(u * u + (v + .2) * (v + .2) * .7) * 40 + Math.sin(v * 5) * .8) * .1 * (1 - d); } } // fingerprints
  for (let k = 0; k < 26; k++) { let x = R() * N, y = R() * N, a = R() * 6.3; for (let n = 0; n < 30 + R() * 60; n++) { x += Math.cos(a); y += Math.sin(a); a += (R() - .5) * .12; h[at(x | 0, y | 0)] -= .1; h[at((x | 0) + 1, y | 0)] -= .06; } } // tool scratches
  const px = new Uint8Array(N * N * 3); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = at(x, y) * 3; px[i] = clampB(128 + (h[at(x - 1, y)] - h[at(x + 1, y)]) * 420); px[i + 1] = clampB(128 + (h[at(x, y - 1)] - h[at(x, y + 1)]) * 420); px[i + 2] = clampB(128 + h[at(x, y)] * 55); }
  function clampB(v) { return Math.max(0, Math.min(255, v)); }
  const t = new THREE.DataTexture(px, N, N, THREE.RGBFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
})();
const claySimple = { v: false }; // on low quality the relief map is skipped
const clayBoil = { value: 0 }; // nudged a few times a second, like clay re-posed between frames
/* scale: how large the marks are; bump: how deep; boil: whether the surface shifts */
function clay(o = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: !o.tiles, roughness: o.rough || .5, metalness: 0 });
  m.onBeforeCompile = s => {
    const flat = claySimple.v; s.uniforms.clayMap = { value: clayTex }; s.uniforms.boil = o.boil ? clayBoil : { value: 0 };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCP,vCN;').replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vCP=(instanceMatrix*vec4(position,1.)).xyz;
      #else
        vCP=position;
      #endif
      vCN=normal; transformed+=normal*(sin(vCP.x*7.+vCP.z*5.)*sin(vCP.y*8.+vCP.x*3.))*${(o.lump === undefined ? .009 : o.lump).toFixed(4)};`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCP,vCN; uniform sampler2D clayMap; uniform float boil; uniform mat3 normalMatrix; float clayH;')
      .replace('#include <color_fragment>', 'diffuseColor.rgb*=pow(vColor,vec3(2.2));')
      .replace('#include <normal_fragment_maps>', flat ? 'clayH=0.;' : `vec3 cw=pow(abs(normalize(vCN)),vec3(4.)); cw/=cw.x+cw.y+cw.z; vec3 cq=vCP*${(o.scale || .55).toFixed(3)}+boil;
        vec3 cx=texture2D(clayMap,cq.zy).rgb-.5, cy=texture2D(clayMap,cq.xz).rgb-.5, cz=texture2D(clayMap,cq.xy).rgb-.5;
        clayH=cx.z*cw.x+cy.z*cw.y+cz.z*cw.z; normal=normalize(normal+normalMatrix*(vec3(0.,cx.y,cx.x)*cw.x+vec3(cy.x,0.,cy.y)*cw.y+vec3(cz.x,cz.y,0.)*cw.z)*${(o.bump || 1).toFixed(2)});`)
      .replace('#include <emissivemap_fragment>', `diffuseColor.rgb*=1.+clayH*.35; vec3 cv=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition); float cr=1.-saturate(dot(normal,cv));
        totalEmissiveRadiance+=diffuseColor.rgb*pow(cr,2.5)*.32;`)
      .replace('#include <encodings_fragment>', 'vec3 cc=gl_FragColor.rgb; cc=cc/(1.+max(cc-.62,vec3(0.))*.75); gl_FragColor.rgb=pow(max(cc,vec3(0.)),vec3(1./2.2));');
  };
  m.customProgramCacheKey = () => 'clay' + claySimple.v + JSON.stringify(o); return m;
}
const toon = () => clay({ boil: 1, scale: .62, bump: .95 });
const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });
const worldMat = clay({ scale: .4, bump: 1.05, rough: .58 });
/* Geometry helpers. Unit shapes are shared and scaled per use. */
const G = {
  ball: new THREE.SphereGeometry(1, 22, 16),
  lowball: new THREE.SphereGeometry(1, 14, 10),
  box: new THREE.BoxGeometry(1, 1, 1),
  /* Rolled clay: a cylinder or cone with thumbed-over edges. Four sides or fewer stay crisp, for roofs. */
  cyl: (a, b, h, n = 18) => {
    if (n < 5) return new THREE.CylinderGeometry(a, b, h, n, 6);
    const e = Math.min(h * .32, Math.max(a, b) * .38, .07), p = [], arc = (r, y, up) => { const c = Math.min(e, r * .8); if (r < .004) { p.push(new THREE.Vector2(0, y)); return; } for (let i = 0; i <= 3; i++) { const t = (up ? i : 3 - i) / 3 * Math.PI / 2; p.push(new THREE.Vector2(r - c + Math.cos(t) * c, y + (up ? Math.sin(t) * c - c : c - Math.sin(t) * c))); } };
    if (b >= .004) p.push(new THREE.Vector2(0, -h / 2)); arc(b, -h / 2, false); arc(a, h / 2, true); if (a >= .004) p.push(new THREE.Vector2(0, h / 2)); return new THREE.LatheGeometry(p, Math.max(n, 9));
  },
  /* A brick of clay with soft corners, built at its true size so the corners stay round. */
  brick: (w, h, d, r = Math.min(.07, Math.min(w, h, d) * .34), n = 3) => {
    const k = [w, h, d, r].map(v => v.toFixed(3)).join(); if (G.cache[k]) return G.cache[k]; const g = new THREE.BoxGeometry(w, h, d, n, n, n), p = g.attributes.position, q = g.attributes.normal, v = new V3(), c = new V3(), lim = [w / 2 - r, h / 2 - r, d / 2 - r];
    for (let i = 0; i < p.count; i++) { const o = [p.getX(i), p.getY(i), p.getZ(i)].map((x, a) => { const half = lim[a] + r, t = x / half; return Math.abs(t) > .99 ? Math.sign(t) * half : Math.abs(t) > .01 ? Math.sign(t) * (lim[a] + r * .35) : 0; }); c.set(...o.map((x, a) => Math.max(-lim[a], Math.min(lim[a], x)))); v.set(...o).sub(c).normalize(); p.setXYZ(i, c.x + v.x * r, c.y + v.y * r, c.z + v.z * r); q.setXYZ(i, v.x, v.y, v.z); }
    return G.cache[k] = g;
  }, cache: {},
  ring: (r, t, arc = TAU) => new THREE.TorusGeometry(r, t, 10, 26, arc),
  slab: (pts, d) => {
    const s = new THREE.Shape();
    s.moveTo(pts[0][0], pts[0][1]);
    for (const p of pts.slice(1)) p.length === 2 ? s.lineTo(...p) : s.bezierCurveTo(...p);
    return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 10 });
  },
  rbox: (w, h, d, r) => {
    const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r;
    s.absarc(x, y, r, 0, Math.PI / 2); s.absarc(-x, y, r, Math.PI / 2, Math.PI);
    s.absarc(-x, -y, r, Math.PI, Math.PI * 1.5); s.absarc(x, -y, r, Math.PI * 1.5, TAU);
    const b = Math.min(r, d / 4);
    const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelSize: 0, bevelThickness: b, bevelSegments: 2, curveSegments: 3 });
    g.translate(0, 0, -(d - 2 * b) / 2);
    return g;
  }
};

/* A Kit collects coloured shapes, then bakes them into one mesh. */
class Kit {
  constructor() { this.list = []; }
  add(geo, color, x = 0, y = 0, z = 0, o = {}) { this.list.push([geo, color, x, y, z, o]); return this; }
  ball(r, c, x, y, z, o = {}) {
    const s = o.s || [1, 1, 1];
    return this.add(o.low ? G.lowball : G.ball, c, x, y, z, { r: o.r, s: [s[0] * r, s[1] * r, s[2] * r] });
  }
  box(w, h, d, c, x, y, z, o = {}) { return this.add(Math.min(w, h, d) < .03 ? G.box : G.brick(w, h, d), c, x, y, z, { r: o.r, s: Math.min(w, h, d) < .03 ? [w, h, d] : 0 }); }
  bake() {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const parts = this.list.map(([g, c, x, y, z, o]) => {
      const r = o.r || [0, 0, 0], s = o.s || [1, 1, 1];
      m.compose(new V3(x, y, z), q.setFromEuler(e.set(r[0], r[1], r[2])), new V3(s[0], s[1], s[2]));
      const n = g.index ? g.toNonIndexed() : g.clone();
      n.applyMatrix4(m);
      return [n, new THREE.Color(c)];
    });
    let len = 0;
    for (const p of parts) len += p[0].attributes.position.count * 3;
    const P = new Float32Array(len), N = new Float32Array(len), K = new Float32Array(len);
    let i = 0;
    for (const [g, c] of parts) {
      const a = g.attributes.position.array;
      P.set(a, i); N.set(g.attributes.normal.array, i);
      for (let j = 0; j < a.length; j += 3) { K[i + j] = c.r; K[i + j + 1] = c.g; K[i + j + 2] = c.b; }
      i += a.length; g.dispose();
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(P, 3));
    out.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    out.setAttribute('color', new THREE.BufferAttribute(K, 3));
    return out;
  }
}

/* A Model is a group with named moving parts and an animate function. */
class Model extends THREE.Group {
  constructor() { super(); this.mat = toon(); this.p = {}; this.seed = Math.random() * 9; this.swing = 0; this.flash = 0; this.lids = []; this.more = []; this.talking = false; this.blink = 1 + Math.random() * 4; }
  part(name, x, y, z, kit, glow) {
    const g = new THREE.Group(); g.position.set(x, y, z); g.home = g.position.clone();
    const geo = kit.bake();
    const m = new THREE.Mesh(geo, this.mat); m.castShadow = true; g.add(m);
    if (glow) g.add(new THREE.Mesh(glow.bake(), glowMat));
    if (kit.eyes) for (const e of kit.eyes) { const q = new THREE.Mesh(e.k.bake(), this.mat); q.position.y = e.y; g.add(q); this.lids.push(q); }
    this.p[name] = g; this.add(g); return g;
  }
  /* mode: idle, walk, air, down */
  tick(t, dt, mode) {
    const p = this.p; t += this.seed;
    if ((this.blink -= dt) < 0) this.blink = 1.5 + Math.random() * 4.5; const lid = this.blink < .13 || mode === 'down' ? .12 : 1; for (const q of this.lids) q.scale.y = lid;
    this.swing = Math.max(0, this.swing - dt * 3.4);
    this.flash = Math.max(0, this.flash - dt * 5);
    this.mat.emissive.setRGB(this.flash, this.flash, this.flash);
    const w = mode === 'walk' ? Math.sin(t * 13) : 0;
    if (p.footL) {
      p.footL.position.z = p.footL.home.z + w * .16; p.footR.position.z = p.footR.home.z - w * .16;
      p.footL.position.y = p.footL.home.y + Math.max(0, w) * .1; p.footR.position.y = p.footR.home.y + Math.max(0, -w) * .1;
    }
    const bob = mode === 'walk' ? Math.abs(Math.sin(t * 13)) * .05 : Math.sin(t * 2.6) * .018;
    for (const k of ['body', 'head']) if (p[k]) p[k].position.y = p[k].home.y + bob * (k === 'head' ? 1.7 : 1);
    if (p.head) p.head.rotation.z = mode === 'walk' ? w * .05 : Math.sin(t * 1.3) * .03;
    if (p.handR) {
      p.handR.rotation.x = -Math.sin(this.swing * Math.PI) * 2.2 - w * .3;
      p.handR.position.y = p.handR.home.y + bob + Math.sin(this.swing * Math.PI) * .25;
      p.handR.position.z = p.handR.home.z + Math.sin(this.swing * Math.PI) * .3;
    }
    if (p.handL) { p.handL.position.y = p.handL.home.y + bob + (mode === 'air' ? .2 : 0); p.handL.position.z = p.handL.home.z + w * .1; }
    if (this.extra) this.extra(t, mode); for (const f of this.more) f(t, mode);
  }
}

const eyes = (k, gap, y, z, r, c = INK) => { // kept as a separate piece so they can blink
  const e = new Kit(); for (const s of [-1, 1]) e.ball(r, c, s * gap, 0, z, { s: [.72, 1.25, .5] }).ball(r * .3, '#ffffff', s * gap + r * .18, r * .5, z + r * .42);
  (k.eyes = k.eyes || []).push({ k: e, y }); return k;
};
const feet = (m, gap, y, c, r = .11) => {
  for (const [n, s] of [['footL', -1], ['footR', 1]])
    m.part(n, s * gap, y, 0, new Kit().ball(r, c, 0, 0, .04, { s: [1, .8, 1.35] }));
};

const MODELS = {
  /* Wick: a lamplighter whose head is the lantern. */
  wick() {
    const m = new Model();
    feet(m, .12, .09, '#4a2f57');
    m.part('body', 0, .4, 0, new Kit()
      .add(G.cyl(.15, .3, .42), coat(), 0, 0, 0)
      .add(G.cyl(.3, .315, .07), '#fff0d2', 0, -.19, 0)
      .ball(.035, '#fff0d2', 0, .05, .235).ball(.035, '#fff0d2', 0, -.07, .27)
      .add(G.ring(.17, .075), '#2f9c95', 0, .21, 0, { r: [Math.PI / 2, 0, 0] })
      .box(.13, .34, .05, '#2f9c95', .08, .06, -.27, { r: [.5, 0, .15] })
      .box(.13, .06, .055, '#fff0d2', .1, -.09, -.35, { r: [.5, 0, .15] }));
    const h = new Kit()
      .add(G.cyl(.2, .25, .09), '#c58b3c', 0, 0, 0)
      .add(G.cyl(.1, .31, .16), '#c58b3c', 0, .56, 0)
      .add(G.cyl(.32, .32, .04), '#e2ac57', 0, .475, 0)
      .ball(.07, '#e2ac57', 0, .66, 0)
      .add(G.ring(.1, .022), '#c58b3c', 0, .78, 0);
    for (const a of [Math.PI * .5, Math.PI, Math.PI * 1.5]) h.add(G.cyl(.02, .02, .44, 6), '#c58b3c', Math.sin(a) * .285, .25, Math.cos(a) * .285);
    eyes(h, .1, .25, .262, .062);
    h.ball(.04, '#ff9d7a', -.18, .16, .215, { s: [1.2, .7, .4] }).ball(.04, '#ff9d7a', .18, .16, .215, { s: [1.2, .7, .4] });
    m.part('head', 0, .7, 0, h, new Kit().ball(.275, '#ffe7a1', 0, .25, 0, { s: [1, .9, 1] }));
    m.part('handL', -.3, .42, .05, new Kit().ball(.085, '#2f9c95', 0, 0, 0));
    m.part('handR', .31, .42, .08, new Kit().ball(.085, '#2f9c95', 0, 0, 0)
      .add(G.cyl(.024, .024, 1.15, 7), '#7a5138', 0, .22, 0)
      .add(G.ring(.09, .022, Math.PI * 1.3), '#e2ac57', 0, .87, .06, { r: [0, Math.PI / 2, 0] }),
      new Kit().ball(.07, '#fff3c4', 0, .74, .14, { s: [1, 1.25, 1] }));
    return m;
  },
  /* Oona: a moth scholar. */
  oona() {
    const m = new Model();
    const b = new Kit().ball(.22, '#8d6cc4', 0, 0, 0, { s: [1, 1.45, 1] }).ball(.2, '#a98bdb', 0, -.1, .04, { s: [.9, .9, 1] });
    for (let i = 0; i < 9; i++) b.ball(.1, i % 2 ? '#fff6e6' : '#f3e2d6', Math.sin(i / 9 * TAU) * .17, .24, Math.cos(i / 9 * TAU) * .17, { low: 1 });
    m.part('body', 0, .52, 0, b);
    const h = eyes(new Kit().ball(.24, '#fdeadd', 0, 0, 0, { s: [1.1, .95, 1] }), .11, .0, .215, .085, '#33204a');
    h.ball(.035, '#f0908c', -.2, -.09, .15).ball(.035, '#f0908c', .2, -.09, .15);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
      const u = i / 4; h.ball(.055 - u * .02, i % 2 ? '#d7b46a' : '#f0d18a', s * (.09 + u * .22), .2 + u * .26 - u * u * .06, .02 + u * .08, { low: 1, s: [1.3, .8, .7] });
    }
    m.part('head', 0, .95, .02, h);
    const wing = G.slab([[0, 0], [.1, .5, .55, .72, .72, .42], [.78, .15, .5, .02, .3, -.02], [.55, -.12, .5, -.48, .28, -.46], [.1, -.42, .02, -.2, 0, 0]], .03);
    for (const s of [-1, 1]) {
      const k = new Kit().add(wing, '#9fe0cf', 0, 0, 0)
        .add(G.cyl(.12, .12, .05), '#fff0d2', .47, .33, .015, { r: [Math.PI / 2, 0, 0] })
        .add(G.cyl(.065, .065, .07), '#ef6a5b', .47, .33, .015, { r: [Math.PI / 2, 0, 0] })
        .add(G.cyl(.06, .06, .05), '#5aa9a0', .29, -.27, .015, { r: [Math.PI / 2, 0, 0] });
      const g = m.part(s < 0 ? 'wingL' : 'wingR', s * .1, .66, -.16, k);
      g.scale.x = s; 
    }
    m.part('handL', -.22, .5, .16, new Kit().ball(.06, '#8d6cc4', 0, 0, 0));
    m.part('handR', .22, .5, .16, new Kit().ball(.06, '#8d6cc4', 0, 0, 0));
    m.extra = (t, mode) => {
      const f = Math.sin(t * (mode === 'idle' ? 5 : 16)) * .4;
      m.p.wingL.rotation.y = -(.25 + f); m.p.wingR.rotation.y = .25 + f;
      const y = Math.sin(t * 2.2) * .06;
      for (const k in m.p) if (k !== 'handR') m.p[k].position.y = m.p[k].home.y + y;
    };
    return m;
  },
  /* Tolliver: a retired harbour buoy with a bell on top. */
  tolliver() {
    const m = new Model();
    feet(m, .22, .1, '#39495e', .15);
    m.part('body', 0, .5, 0, new Kit()
      .add(G.cyl(.4, .36, .6, 18), '#e8b23f', 0, 0, 0).add(G.cyl(.415, .405, .24, 18), '#fdf1da', 0, .06, 0)
      .add(G.cyl(.43, .43, .06, 18), '#3f5871', 0, -.29, 0).add(G.cyl(.43, .43, .06, 18), '#3f5871', 0, .31, 0)
      .ball(.05, '#e9e2ee', -.33, -.16, .2, { low: 1 }).ball(.035, '#e9e2ee', -.27, -.2, .27, { low: 1 }).ball(.045, '#e9e2ee', .36, -.1, .12, { low: 1 }));
    const h = eyes(new Kit(), .13, -.23, .415, .05);
    for (const s of [-1, 1]) {
      h.box(.13, .04, .05, '#7a5138', s * .13, -.13, .42, { r: [0, 0, s * -.2] });
      for (let i = 0; i < 4; i++) h.ball(.07 - i * .011, i % 2 ? '#d9c49a' : '#c7ab78', s * (.05 + i * .075), -.36 - i * i * .009, .42 - i * .028, { low: 1 });
      h.add(G.cyl(.022, .022, .5, 6), '#3f5871', s * .2, .22, .0, { r: [0, 0, s * .3] });
    }
    h.add(G.cyl(.022, .022, .5, 6), '#3f5871', 0, .22, -.2, { r: [-.3, 0, 0] })
      .add(G.cyl(.07, .1, .1), '#3f5871', 0, .47, 0)
      .add(G.cyl(.08, .17, .2), '#d99a35', 0, .26, 0).add(G.cyl(.19, .19, .035), '#f0c264', 0, .16, 0).ball(.045, INK, 0, .13, 0);
    m.part('head', 0, .86, 0, h);
    m.part('handL', -.5, .42, .08, new Kit().ball(.12, '#3f5871', 0, 0, 0));
    m.part('handR', .51, .42, .1, new Kit().ball(.12, '#3f5871', 0, 0, 0)
      .add(G.cyl(.035, .035, .8, 8), '#6d8299', 0, .22, 0)
      .add(G.ring(.27, .042, Math.PI), '#6d8299', 0, .62, 0, { r: [0, 0, Math.PI] , s: [1, 1, 1] })
      .add(G.cyl(.0, .07, .14, 8), '#6d8299', -.27, .68, 0).add(G.cyl(0, .07, .14, 8), '#6d8299', .27, .68, 0));
    return m;
  },
  /* Townsfolk are walking tins. */
  tin(o = {}) {
    const m = new Model(), c = o.c || '#4fb0a5', lid = o.lid || '#fdf1da', w = o.w || .28, h = o.h || .6;
    feet(m, .12, .08, '#4a2f57', .09);
    m.part('body', 0, .12 + h / 2, 0, new Kit().add(G.cyl(w, w, h, 18), c, 0, 0, 0)
      .add(G.cyl(w + .015, w + .015, .05, 18), lid, 0, -h / 2 + .06, 0).add(G.cyl(w + .012, w + .012, .14, 18), lid, 0, -h * .2, 0));
    const k = eyes(new Kit(), .1, -.17, w - .02, .05);
    k.add(G.cyl(w + .03, w + .03, .08, 18), lid, 0, .02, 0).add(G.cyl(w - .05, w + .02, .06, 18), lid, 0, .08, 0);
    if (o.hat === 'cap') k.add(G.cyl(.2, .22, .14), '#3a4a86', 0, .17, 0).add(G.cyl(.24, .26, .05), INK, 0, .1, .05).ball(.05, '#e8b23f', 0, .17, .21);
    if (o.hat === 'bun') k.ball(.17, '#e9e2ee', 0, .19, 0, { s: [1.2, .85, 1.1] }).ball(.1, '#e9e2ee', 0, .35, -.02);
    if (o.hat === 'sprout') k.add(G.cyl(.015, .02, .22, 6), '#4f8f5d', 0, .2, 0).ball(.09, '#7cc27a', .08, .32, 0, { s: [1.3, .5, .8], r: [0, 0, .5] }).ball(.09, '#7cc27a', -.08, .3, 0, { s: [1.3, .5, .8], r: [0, 0, -.5] });
    if (o.hat === 'scarf') k.add(G.ring(w + .02, .06), '#ef6a5b', 0, -.33, 0, { r: [Math.PI / 2, 0, 0] }).add(G.cyl(.02, .2, .22, 8), '#ef6a5b', 0, .2, 0);
    m.part('head', 0, .12 + h, 0, k);
    m.part('handL', -w - .07, .4, .05, new Kit().ball(.07, lid, 0, 0, 0));
    m.part('handR', w + .07, .4, .05, new Kit().ball(.07, lid, 0, 0, 0));
    return m;
  },

  /* ---- foes ---- */
  gloomlet() {
    const m = new Model();
    m.part('body', 0, .3, 0, new Kit().ball(.34, '#4b3a8c', 0, 0, 0, { s: [1.1, .9, 1.05] })
      .add(G.cyl(.0, .22, .36, 12), '#4b3a8c', 0, .4, -.02, { r: [-.25, 0, 0] }).ball(.055, '#6d58c0', 0, .6, -.08)
      .ball(.17, '#fff6e6', 0, .06, .24).ball(.085, '#ef6a5b', 0, .05, .38, { s: [1, 1, .5] }).ball(.04, INK, 0, .05, .42, { s: [1, 1, .5] })
      .box(.3, .06, .1, '#372a6b', 0, .22, .32, { r: [.3, 0, .12] }));
    m.part('handL', -.4, .22, .1, new Kit().ball(.09, '#6d58c0', 0, 0, 0));
    m.part('handR', .4, .22, .1, new Kit().ball(.09, '#6d58c0', 0, 0, 0));
    m.extra = t => { const s = Math.sin(t * 5) * .06; m.p.body.scale.set(1 + s, 1 - s, 1 + s); };
    return m;
  },
  umbrel() {
    const m = new Model(), k = new Kit();
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU;
      k.ball(.24, i % 2 ? '#d9488b' : '#7c2f6e', Math.sin(a) * .24, .02, Math.cos(a) * .24, { s: [1, .75, 1] })
        .add(G.cyl(0, .06, .16, 6), '#fdf1da', Math.sin(a) * .42, -.12, Math.cos(a) * .42, { r: [Math.PI, 0, 0] });
    }
    k.ball(.3, '#a63a7c', 0, .1, 0, { s: [1, .7, 1] }).add(G.cyl(0, .03, .18, 6), '#fdf1da', 0, .36, 0);
    m.part('body', 0, 1.05, 0, k);
    const h = eyes(new Kit().ball(.17, '#4a2f57', 0, 0, 0), .07, .02, .145, .055, '#ffe36b');
    h.add(G.cyl(.022, .022, .5, 6), '#7a5138', 0, -.3, 0).add(G.ring(.08, .022, Math.PI), '#7a5138', .08, -.55, 0, { r: [0, 0, Math.PI] });
    m.part('head', 0, .84, 0, h);
    m.extra = t => { const f = Math.sin(t * 9); m.p.body.scale.set(1 + f * .1, 1 - f * .18, 1 + f * .1); m.position.y = (m.baseY || 0) + Math.sin(t * 3) * .1; };
    return m;
  },
  snipjaw(big) {
    const m = new Model(), c = big ? '#c9402f' : '#e98a3c', d = big ? '#7d2536' : '#b35a2c';
    const k = new Kit().ball(.36, c, 0, 0, 0, { s: [1.3, .68, 1] }).ball(.3, d, 0, .1, -.05, { s: [1.2, .6, .95] });
    for (const s of [-1, 1]) {
      k.add(G.cyl(.03, .035, .24, 7), c, s * .14, .28, .16);
      k.ball(.085, '#fff6e6', s * .14, .42, .17).ball(.045, INK, s * .14, .42, .24);
      for (let i = 0; i < 3; i++) k.add(G.cyl(.03, .045, .34, 6), d, s * (.42 + i * .02), -.17, .18 - i * .18, { r: [0, 0, s * .6] });
    }
    if (big) for (let i = 0; i < 5; i++) k.add(G.cyl(0, .07, .2, 6), '#fdf1da', (i - 2) * .16, .33 - Math.abs(i - 2) * .05, -.12);
    m.part('body', 0, .38, 0, k);
    const blade = G.slab([[0, -.06], [.2, -.1, .42, -.06, .56, .03], [.36, .08, .15, .08, 0, .06]], .035);
    for (const s of [-1, 1]) {
      const g = new Kit().add(G.ring(.09, .035), d, 0, 0, -.05)
        .add(blade, '#d7e0ea', 0, .03, .0, { r: [0, -Math.PI / 2, .0] }).add(blade, '#f2f6fa', 0, -.04, 0, { r: [Math.PI, -Math.PI / 2, 0] }).ball(.05, '#e8b23f', 0, 0, .06);
      m.part(s < 0 ? 'handL' : 'handR', s * .56, .42, .22, g);
    }
    m.extra = t => { m.p.handL.rotation.y = .3 + Math.sin(t * 6) * .15; if (!m.swing) m.p.handR.rotation.y = -.3 - Math.sin(t * 6) * .15; };
    if (big) m.scale.setScalar(1.75);
    return m;
  },
  pailer() {
    const m = new Model();
    feet(m, .16, .09, '#33526b', .12);
    m.part('body', 0, .48, 0, new Kit().add(G.cyl(.4, .28, .6, 18), '#6f93ad', 0, 0, 0)
      .add(G.cyl(.42, .42, .06, 18), '#a9c6d6', 0, .3, 0).add(G.cyl(.33, .32, .05, 18), '#4d6f8a', 0, -.12, 0)
      .add(G.cyl(.36, .36, .04, 18), '#58d0d8', 0, .32, 0).ball(.13, '#58d0d8', .1, .36, .05, { s: [1, .7, 1] }).ball(.09, '#9df0ee', -.14, .35, -.06)
      .ball(.08, '#fff6e6', -.12, .08, .33).ball(.08, '#fff6e6', .12, .08, .33).ball(.04, INK, -.1, .06, .4).ball(.04, INK, .1, .06, .4)
      .box(.17, .05, .07, '#33526b', -.12, .19, .37, { r: [0, 0, -.35] }).box(.17, .05, .07, '#33526b', .12, .19, .37, { r: [0, 0, .35] })
      .box(.18, .05, .05, INK, 0, -.05, .32));
    m.part('handL', -.46, .42, .08, new Kit().ball(.09, '#33526b', 0, 0, 0));
    m.part('handR', .46, .42, .08, new Kit().ball(.09, '#33526b', 0, 0, 0));
    return m;
  },
  /* The Snuffer: a tall figure under a candle-snuffer helm. */
  snuffer() {
    const m = new Model(), b = new Kit();
    b.add(G.cyl(.28, .72, 1.5, 9), '#3d3358', 0, 0, 0).add(G.cyl(.34, .62, 1.0, 9), '#544677', 0, .1, .07);
    for (let i = 0; i < 9; i++) b.add(G.cyl(.13, 0, .34, 5), '#3d3358', Math.sin(i / 9 * TAU) * .6, -.84, Math.cos(i / 9 * TAU) * .6);
    b.ball(.24, '#8b93a8', -.42, .62, 0, { s: [1.2, .8, 1] }).ball(.24, '#8b93a8', .42, .62, 0, { s: [1.2, .8, 1] });
    b.box(.16, .9, .05, '#ef6a5b', 0, .05, .52, { r: [-.28, 0, 0] });
    m.part('body', 0, 1.05, 0, b);
    const h = new Kit().add(G.cyl(.06, .46, .85, 18), '#a7afc4', 0, .42, 0).add(G.cyl(.5, .5, .09, 18), '#d8dcea', 0, 0, 0)
      .add(G.cyl(.35, .37, .05, 18), '#6b7390', 0, .3, 0).ball(.09, '#d8dcea', 0, .9, 0).ball(.33, '#1c1230', 0, -.08, 0, { s: [1, .8, 1] });
    m.part('head', 0, 1.98, 0, h, new Kit().ball(.07, '#c7f8ff', -.13, -.13, .28, { s: [1.3, .55, .5], r: [0, 0, -.3] }).ball(.07, '#c7f8ff', .13, -.13, .28, { s: [1.3, .55, .5], r: [0, 0, .3] }));
    m.part('handL', -.75, 1.2, .2, new Kit().ball(.14, '#d8dcea', 0, 0, 0));
    m.part('handR', .78, 1.2, .25, new Kit().ball(.14, '#d8dcea', 0, 0, 0).add(G.cyl(.035, .035, 2.1, 8), '#5c4636', 0, .2, 0)
      .add(G.cyl(.05, .26, .42, 14), '#a7afc4', 0, 1.25, .16, { r: [.7, 0, 0] }).add(G.cyl(.28, .28, .04, 14), '#d8dcea', 0, 1.1, .29, { r: [.7, 0, 0] }));
    m.extra = t => { m.position.y = (m.baseY || 0) + .12 + Math.sin(t * 1.7) * .08; };
    return m;
  }
};

/* ---- props: these add to a shared Kit so a whole area bakes to one mesh ---- */
const PROPS = {
  house(k, g, x, y, z, w, d, wall, roof) {
    const h = 1.5;
    k.add(G.rbox(w, h, d, .12), wall, x, y + h / 2, z).box(w + .06, .22, d + .06, '#8a7a8f', x, y + .11, z);
    const r = Math.max(w, d) * .84;
    k.add(G.cyl(.18, r, 1.25, 4), roof, x, y + h + .55, z, { r: [0, Math.PI / 4, 0], s: [w / Math.max(w, d), 1, d / Math.max(w, d)] });
    k.add(G.cyl(r * .99, r * 1.03, .1, 4), '#fdf1da', x, y + h - .06, z, { r: [0, Math.PI / 4, 0], s: [w / Math.max(w, d), 1, d / Math.max(w, d)] });
    k.box(.3, .8, .3, '#8a7a8f', x - w * .22, y + h + .95, z - d * .1).box(.38, .1, .38, '#fdf1da', x - w * .22, y + h + 1.36, z - d * .1);
    k.add(G.rbox(.56, .95, .1, .16), '#5b3a4e', x, y + .5, z + d / 2 + .02).ball(.045, '#f0c264', x + .16, y + .48, z + d / 2 + .1);
    k.add(G.rbox(.72, 1.1, .08, .2), '#fdf1da', x, y + .55, z + d / 2 - .01);
    for (const s of [-1, 1]) {
      k.add(G.rbox(.5, .56, .08, .1), '#fdf1da', x + s * w * .34, y + .85, z + d / 2);
      g.add(G.rbox(.36, .42, .1, .07), '#ffd98a', x + s * w * .34, y + .85, z + d / 2 + .02);
      k.box(.04, .42, .1, '#fdf1da', x + s * w * .34, y + .85, z + d / 2 + .04);
      k.add(G.rbox(.5, .56, .08, .1), '#fdf1da', x + w / 2, y + .85, z + s * d * .24, { r: [0, Math.PI / 2, 0] });
      g.add(G.rbox(.36, .42, .1, .07), '#ffd98a', x + w / 2 + .02, y + .85, z + s * d * .24, { r: [0, Math.PI / 2, 0] });
    }
  },
  tree(k, x, y, z, s, pal) {
    k.add(G.cyl(.09 * s, .17 * s, 1.1 * s, 7), '#6b4660', x, y + .5 * s, z, { r: [.05, 0, -.08] });
    for (const [a, b, c, r, i] of [[0, 1.35, 0, .55, 0], [.38, 1.15, .1, .38, 1], [-.36, 1.2, .12, .36, 1], [.05, 1.12, .36, .36, 2], [0, 1.72, -.05, .34, 2]])
      k.ball(r * s, pal[i], x + a * s, y + b * s, z + c * s, { low: 1, s: [1, .82, 1] });
  },
  reeds(k, x, y, z, R) {
    for (let i = 0; i < 5; i++) {
      const a = x + (R() - .5) * .7, b = z + (R() - .5) * .7, h = .5 + R() * .6;
      k.add(G.cyl(.01, .03, h, 4), i % 2 ? '#5f9e7c' : '#86b87a', a, y + h / 2, b, { r: [(R() - .5) * .3, 0, (R() - .5) * .3] });
      if (i < 2) k.add(G.cyl(.045, .045, .18, 6), '#7d4a45', a, y + h, b);
    }
  },
  bush(k, x, y, z, s, c, f) {
    k.ball(.3 * s, c, x, y + .18 * s, z, { low: 1, s: [1.2, .85, 1] }).ball(.2 * s, c, x + .22 * s, y + .12 * s, z + .14 * s, { low: 1 });
    if (f) for (let i = 0; i < 4; i++) k.ball(.045, f, x + Math.cos(i * 2.1) * .24 * s, y + .32 * s, z + Math.sin(i * 2.1) * .2 * s, { low: 1 });
  },
  rock(k, x, y, z, s, c = '#8b86a3') { k.ball(.3 * s, c, x, y + .08 * s, z, { low: 1, s: [1.2, .75, 1], r: [.2, x, .1] }); },
  crate(k, x, y, z, s = .6) {
    k.box(s, s, s, '#c08a55', x, y + s / 2, z, { r: [0, x * 3, 0] }).box(s + .04, .08, s + .04, '#8e5f3f', x, y + s - .04, z, { r: [0, x * 3, 0] }).box(s + .04, .08, s + .04, '#8e5f3f', x, y + .04, z, { r: [0, x * 3, 0] });
  },
  barrel(k, x, y, z) {
    k.add(G.cyl(.2, .2, .6), '#b3764a', x, y + .3, z).add(G.cyl(.25, .25, .3), '#b3764a', x, y + .3, z).add(G.cyl(.23, .23, .05), '#5a5670', x, y + .49, z).add(G.cyl(.23, .23, .05), '#5a5670', x, y + .12, z);
  },
  boat(k, x, y, z, a, c) {
    k.ball(.55, c, x, y, z, { s: [1.9, .5, .85], r: [0, a, 0] }).ball(.48, '#7a4c42', x, y + .12, z, { s: [1.85, .36, .8], r: [0, a, 0] })
      .add(G.cyl(.04, .05, 2, 7), '#7a5138', x, y + 1.1, z).add(G.slab([[0, 0], [.2, .5, .4, .9, .1, 1.5], [0, 1.5]], .04), '#fdf1da', x + .05, y + .4, z, { r: [0, a, 0] });
  },
  bottle(k, x, y, z, a, c) {
    k.add(G.cyl(.42, .42, 1.1, 14), c, x, y + .3, z, { r: [a, .4, .9] }).ball(.42, c, x - .43, y + .64, z, { s: [.8, .8, 1] })
      .add(G.cyl(.15, .15, .5), c, x - .78, y + .9, z, { r: [a, .4, .9] }).add(G.cyl(.18, .18, .1), '#d9c49a', x - .98, y + 1.05, z, { r: [a, .4, .9] });
  },
  signpost(k, x, y, z) {
    k.add(G.cyl(.05, .06, 1, 7), '#7a5138', x, y + .5, z).add(G.slab([[0, 0], [.8, 0], [1, .17], [.8, .34], [0, .34]], .07), '#c08a55', x - .35, y + .62, z + .04, { r: [0, .3, 0] });
  },
  lampBase(k, x, y, z) {
    k.add(G.cyl(.34, .42, .24, 8), '#6d6788', x, y + .12, z).add(G.cyl(.07, .1, 1.5, 9), '#3f3a5c', x, y + .9, z).add(G.ring(.13, .04), '#c58b3c', x, y + .5, z, { r: [Math.PI / 2, 0, 0] })
      .add(G.cyl(.24, .14, .12, 8), '#c58b3c', x, y + 1.68, z).add(G.cyl(.05, .32, .22, 8), '#c58b3c', x, y + 2.3, z).ball(.07, '#e2ac57', x, y + 2.44, z);
    for (let i = 0; i < 4; i++) k.box(.03, .5, .03, '#c58b3c', x + Math.cos(i * TAU / 4 + .78) * .21, y + 1.96, z + Math.sin(i * TAU / 4 + .78) * .21);
  }
};

Object.assign(MODELS, {
  /* A mop with opinions. */
  moppet() {
    const m = new Model(), k = new Kit();
    k.add(G.cyl(.045, .045, 1.1, 8), '#c08a55', 0, .72, -.02).ball(.2, '#f4e3c8', 0, .18, 0, { s: [1.1, .8, 1.1] });
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = .24 + (i % 3) * .03; k.add(G.cyl(.05, .085, .44, 6), i % 2 ? '#f4e3c8' : '#e3b7c0', Math.sin(a) * r, .02, Math.cos(a) * r, { r: [Math.cos(a) * -.45, 0, Math.sin(a) * .45] }); }
    m.part('body', 0, .26, 0, k);
    m.part('head', 0, .5, .05, eyes(new Kit(), .1, 0, .22, .07).box(.17, .045, .06, '#8e5f3f', -.1, .13, .24, { r: [0, 0, -.4] }).box(.17, .045, .06, '#8e5f3f', .1, .13, .24, { r: [0, 0, .4] }));
    m.part('handL', -.42, .4, .1, new Kit().ball(.08, '#e3b7c0', 0, 0, 0));
    m.part('handR', .42, .4, .1, new Kit().ball(.08, '#e3b7c0', 0, 0, 0));
    m.extra = t => { m.p.body.rotation.y = Math.sin(t * 7) * .5; m.p.body.rotation.z = Math.sin(t * 3.5) * .1; };
    return m;
  },
  /* Baron Honkington: optional boss, extremely a goose. */
  goose() {
    const m = new Model();
    feet(m, .17, .05, '#ee8a3a', .13);
    m.part('body', 0, .6, 0, new Kit().ball(.46, '#fffaf0', 0, 0, -.05, { s: [.95, .85, 1.3] }).ball(.2, '#fffaf0', 0, .16, -.62, { s: [.8, .6, 1.2], r: [.6, 0, 0] })
      .ball(.36, '#e9e2ee', -.32, .06, -.12, { s: [.4, .7, 1.15] }).ball(.36, '#e9e2ee', .32, .06, -.12, { s: [.4, .7, 1.15] })
      .add(G.cyl(.05, .06, .3, 7), '#ee8a3a', -.17, -.42, 0).add(G.cyl(.05, .06, .3, 7), '#ee8a3a', .17, -.42, 0));
    m.part('head', 0, .85, .36, eyes(new Kit().add(G.cyl(.12, .18, .8, 12), '#fffaf0', 0, .25, 0, { r: [.1, 0, 0] }).ball(.2, '#fffaf0', 0, .72, .08, { s: [1, .95, 1.15] })
      .add(G.cyl(0, .11, .36, 10), '#ee8a3a', 0, .68, .4, { r: [Math.PI / 2, 0, 0], s: [1.1, 1, .7] })
      .box(.2, .28, .03, INK, 0, .14, .2, { r: [-.05, 0, 0] }).box(.26, .09, .06, '#ef6a5b', 0, .3, .2)
      .add(G.cyl(.17, .17, .22, 14), INK, 0, 1.02, .03).add(G.cyl(.28, .28, .03, 14), INK, 0, .92, .03).add(G.cyl(.178, .178, .05, 14), '#ef6a5b', 0, .95, .03), .11, .78, .24, .04)
      .add(G.ring(.075, .015), '#f0c264', .115, .78, .275));
    m.extra = t => { m.p.head.rotation.x = Math.sin(t * 2.3) * .08; };
    m.scale.setScalar(1.28);
    return m;
  },
  pickle() {
    const m = new Model(); feet(m, .07, .05, '#3f6b3c', .06);
    const k = new Kit().ball(.16, '#7da94a', 0, 0, 0, { s: [1, 1.7, 1] });
    for (let i = 0; i < 8; i++) k.ball(.03, '#9cc765', Math.sin(i * 2.4) * .14, -.16 + i * .045, Math.cos(i * 2.4) * .14, { low: 1 });
    m.part('body', 0, .33, 0, eyes(k, .06, .08, .14, .035)); return m;
  },
  gerald() {
    const m = new Model();
    m.part('body', 0, .16, 0, new Kit().ball(.24, '#9a94ad', 0, 0, 0, { low: 1, s: [1.2, .8, 1] }).ball(.075, '#ffffff', -.09, .1, .2).ball(.075, '#ffffff', .09, .1, .2).ball(.035, INK, -.075, .09, .265).ball(.035, INK, .1, .08, .265).add(G.cyl(.08, .08, .07), '#ef6a5b', 0, .22, 0).add(G.cyl(.13, .13, .02), '#ef6a5b', 0, .185, 0));
    return m;
  }
});
