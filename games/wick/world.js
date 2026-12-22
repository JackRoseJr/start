/* Area layouts and the builder that turns them into scenery.
   Land is rectangles [x0, z0, x1, z1, level, type]; one level is half a tile high.
   You can walk up one level and jump up two. */
const LV = .5;
const TILE = {
  g: ['#74b58a', '#6aab84', '#a5745f'], s: ['#ecc894', '#e4bd88', '#c99a78'], c: ['#d8b9b4', '#cdaeb0', '#8f7690'],
  p: ['#c79064', '#bb845a', '#7d5650'], k: ['#a59cb8', '#998fae', '#6b6288'], m: ['#8fae72', '#84a46c', '#7a6058']
};
const AREAS = {
  town: {
    name: 'Wickhaven', music: 'town', W: 30, H: 22, sea: ['#58c2b8', '#1f6f86'], sun: .92,
    land: [[3, 4, 22, 16, 2, 'c'], [2, 2, 12, 7, 5, 'g'], [6, 8, 8, 8, 4, 'c'], [6, 9, 8, 9, 3, 'c'], [14, 2, 22, 6, 3, 'g'], [3, 17, 8, 18, 1, 's'], [12, 17, 22, 18, 1, 's'],
      [9, 17, 11, 21, 1, 'p'], [23, 9, 29, 11, 2, 'p'], [15, 20, 16, 21, 1, 's']],
    houses: [[3, 3, 5, 5, '#f6dcc0', '#ef6a5b'], [8, 3, 10, 5, '#cfe6dc', '#7e63b5'], [17, 3, 19, 5, '#f7e3a9', '#2f9c95'], [3, 11, 5, 13, '#efc9c5', '#3f7fa8']],
    lamps: [{ id: 'town', x: 10.5, z: 11.5, lit: true }],
    chests: [{ id: 't1', x: 15.9, z: 20.9, get: ['kindling', 1] }, { id: 't2', x: 12.4, z: 2.6, get: ['coins', 30] }],
    npcs: [
      { id: 'pim', x: 12.5, z: 14.2, model: { c: '#3f7fa8', hat: 'cap', h: .7 }, face: .6 },
      { id: 'oona', x: 14.6, z: 13.2, hero: 'oona', gone: 'oona', face: .3 },
      { id: 'dot', x: 18.5, z: 7.3, model: { c: '#e8b23f', hat: 'scarf', w: .32 }, face: .3 },
      { id: 'tam', x: 6.6, z: 15.4, model: { c: '#7cc27a', hat: 'sprout', h: .4, w: .23 }, face: .9 },
      { id: 'fennel', x: 7.5, z: 5.9, model: { c: '#b58bd0', hat: 'bun' }, face: .7 }],
    enter: [27, 10.5, -1.57], exits: [{ r: [28.6, 9, 30, 12] }], foes: [], rafts: [], pickles: [[20, 5.6], [7, 17.8]]
  },
  marsh: {
    name: 'Saltreed Marsh', music: 'marsh', W: 50, H: 24, sea: ['#7bb9a0', '#2c5f78'], sun: .82,
    land: [[0, 10, 8, 13, 2, 'm'], [5, 5, 12, 9, 3, 'g'], [8, 4, 11, 4, 4, 'g'], [8, 1, 11, 3, 5, 'g'], [10, 11, 12, 12, 2, 'k'], [14, 11, 15, 12, 2, 'k'],
      [16, 8, 24, 15, 2, 'm'], [18, 9, 20, 10, 4, 'k'], [18, 18, 20, 20, 2, 's'], [32, 6, 42, 16, 2, 'm'], [34, 2, 41, 6, 4, 'g'], [37, 7, 38, 7, 3, 'g'], [43, 4, 43, 4, 5, 'k'], [43, 10, 49, 12, 2, 'p']],
    houses: [], lamps: [{ id: 'm1', x: 9.5, z: 2.2 }, { id: 'm2', x: 19.5, z: 9.6 }, { id: 'm3', x: 37.9, z: 3.2 }],
    chests: [{ id: 'm1c', x: 19.5, z: 19.8, get: ['oil', 2] }, { id: 'm2c', x: 43.5, z: 4.5, get: ['charm', 1] }, { id: 'm3c', x: 41.4, z: 15.6, get: ['honey', 2] }, { id: 'm4c', x: 5.7, z: 5.6, get: ['coins', 25] }],
    npcs: [{ id: 'tolliver', x: 23.2, z: 13.4, hero: 'tolliver', gone: 'tolliver', face: -1.2 }],
    foes: [{ x: 5.8, z: 11.8, t: ['gloomlet'] }, { x: 9.5, z: 7.4, t: ['gloomlet', 'gloomlet'] }, { x: 17.8, z: 13.8, t: ['gloomlet', 'umbrel'] }, { x: 22.6, z: 9.4, t: ['umbrel', 'umbrel'] },
      { x: 34.4, z: 13.6, t: ['snipjaw', 'gloomlet'] }, { x: 40, z: 9, t: ['umbrel', 'snipjaw'] }],
    boss: { id: 'shears', x: 37.9, z: 5, r: 2.6 },
    gate: { x: 43.5, z: 11.5 },
    rafts: [{ w: 2, d: 2, at: t => [28.5 - Math.cos(t * .62) * 2.5, 1, 11.5] }],
    enter: [2, 11.9, 1.57], exits: [{ r: [-1, 10, .8, 14] }, { r: [48.4, 10, 50, 13], opens: 'light' }], pickles: [[40.5, 13.5]], gerald: [18.5, 18.6]
  },
  isle: {
    name: 'Gullsneeze Isle', music: 'isle', W: 30, H: 26, sea: ['#6fd0c4', '#2a86a0'], sun: .86,
    land: [[4, 6, 24, 21, 1, 's'], [6, 6, 20, 17, 2, 'g'], [6, 5, 14, 12, 4, 'g'], [15, 9, 15, 10, 3, 'g'], [9, 13, 10, 13, 3, 'g'], [6, 3, 12, 8, 6, 'g'], [9, 9, 10, 9, 5, 'g'],
      [13, 22, 15, 25, 1, 'p'], [26, 9, 27, 10, 2, 's'], [25, 14, 25, 14, 1, 'k'], [27, 14, 28, 15, 1, 's']],
    houses: [], lamps: [{ id: 'i1', x: 16.5, z: 19.6, lit: true }],
    chests: [{ id: 'i1c', x: 27, z: 9.8, get: ['coins', 60] }, { id: 'i2c', x: 28, z: 15, get: ['oil', 2] }, { id: 'i3c', x: 6.6, z: 9.8, get: ['honey', 2] }],
    npcs: [{ id: 'zip', x: 11.6, z: 19.4, model: { c: '#ef6a5b', hat: 'cap', h: .5, w: .24 }, face: .8 }, { id: 'clam', x: 21.4, z: 11.6, model: { c: '#e9e2ee', lid: '#7e63b5', h: .45, w: .36 }, face: .8 }],
    foes: [{ x: 17.5, z: 14.4, t: ['moppet'] }, { x: 21.5, z: 16, t: ['snipjaw', 'moppet'] }, { x: 12, z: 10.6, t: ['moppet', 'umbrel', 'moppet'] }],
    boss: { id: 'goose', x: 8.6, z: 5.4, r: 2.2 }, rafts: [], pickles: [[7.5, 15.5], [22.5, 7.6]],
    enter: [14.5, 23.6, 3.14], exits: [{ r: [12, 24.9, 17, 27] }]
  },
  light: {
    name: 'The Dark Lighthouse', music: 'light', W: 22, H: 26, sea: ['#5b8fae', '#2a3f6e'], sun: .68,
    land: [[2, 12, 20, 22, 1, 'k'], [12, 2, 20, 12, 1, 'k'], [9, 23, 11, 25, 1, 'p'], [2, 2, 11, 11, 21, 'T'],
      [2, 12, 3, 13, 3, 'k'], [5, 12, 6, 13, 5, 'k'], [8, 12, 9, 13, 7, 'k'], [11, 12, 15, 16, 9, 'k'], [12, 9, 13, 10, 11, 'k'], [12, 4, 13, 5, 17, 'k'], [12, 2, 13, 3, 19, 'k']],
    houses: [], lamps: [{ id: 'l1', x: 14.9, z: 15.9 }],
    chests: [{ id: 'l1c', x: 19.5, z: 3.4, get: ['kindling', 1] }, { id: 'l2c', x: 3.2, z: 21.6, get: ['honey', 3] }, { id: 'l3c', x: 10.9, z: 10.9, get: ['oil', 2] }],
    npcs: [], foes: [{ x: 6.5, z: 18.5, t: ['pailer', 'gloomlet'] }, { x: 16.8, z: 19, t: ['pailer', 'umbrel'] }, { x: 17, z: 8, t: ['snipjaw', 'pailer'] }, { x: 12.6, z: 14.4, t: ['umbrel', 'pailer', 'umbrel'] }],
    boss: { id: 'snuffer', x: 6.4, z: 6.4, r: 3.4 }, room: { x: 3.9, z: 3.9, r: 1.75 },
    rafts: [{ w: 2, d: 1.7, at: t => [13, 7 - Math.cos(t * .7) * 1.55, 7.15] }],
    enter: [10.5, 23.8, 3.14], exits: [{ r: [9, 25.2, 12, 27] }]
  }
};

function heights(A) {
  const h = new Float32Array(A.W * A.H), ty = new Array(A.W * A.H).fill('');
  for (const [x0, z0, x1, z1, l, t] of A.land) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) { h[z * A.W + x] = l * LV; ty[z * A.W + x] = t; }
  return { h, ty };
}

function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

function makeWater(A, H) {
  const pad = 6, k = 3, w = (A.W + pad * 2) * k, h = (A.H + pad * 2) * k, d = new Uint8Array(w * h), land = [];
  for (let z = 0; z < A.H; z++) for (let x = 0; x < A.W; x++) if (H.h[z * A.W + x]) land.push([x, z]);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = (i + .5) / k - pad, z = (j + .5) / k - pad; let m = 9;
    for (const [a, b] of land) { const u = Math.max(a - x, 0, x - a - 1), v = Math.max(b - z, 0, z - b - 1); const q = u * u + v * v; if (q < m) m = q; }
    d[j * w + i] = Math.sqrt(m) / 3 * 255;
  }
  const t = new THREE.DataTexture(d, w, h, THREE.LuminanceFormat); t.unpackAlignment = 1; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  const mat = new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, m: { value: t }, a: { value: new THREE.Color(A.sea[0]) }, b: { value: new THREE.Color(A.sea[1]) }, o: { value: new THREE.Vector4(pad, pad, w / k, h / k) }, dim: { value: 1 }, c: { value: clayTex } },
    vertexShader: 'varying vec2 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
fragmentShader: `varying vec2 p;uniform float t,dim;uniform sampler2D m;uniform vec3 a,b;uniform vec4 o;uniform sampler2D c;
      /* A sheet of rolled clay: ripples pressed into it, and a rolled string of clay round every shore */
      float D(vec2 q){return texture2D(m,(q+o.xy)/o.zw).r*3.;}
      float S(vec2 q){float d=D(q),k=.42+sin(t*.9+q.x*.5-q.y*.4)*.09,e=1.05+sin(t*.7+q.x*.4)*.1;return max(1.-pow((d-k)/.11,2.),0.)+max(1.-pow((d-e)/.075,2.),0.)*.7;}
      float W(vec2 q){return sin(q.x*1.5+q.y*.5+t*.55+sin(q.y*.9)*1.2)*.5+sin(q.y*1.9-q.x*.7-t*.4)*.35;}
      void main(){float d=D(p),f=S(p),e=.05; vec2 g=vec2(W(p+vec2(e,0.))-W(p-vec2(e,0.)),W(p+vec2(0.,e))-W(p-vec2(0.,e)))*.16/e*.5;
        g+=vec2(sqrt(S(p+vec2(e,0.)))-sqrt(S(p-vec2(e,0.))),sqrt(S(p+vec2(0.,e)))-sqrt(S(p-vec2(0.,e))))*.75; vec3 x=texture2D(c,p*.23).rgb-.5; g-=x.xy*.9;
        vec3 n=normalize(vec3(-g.x,1.,-g.y)),l=normalize(vec3(.25,.85,.5)),v=normalize(vec3(.6,.52,.6)); vec3 k=pow(mix(a,b,smoothstep(.0,2.5,d+W(p)*.2)),vec3(2.2)); k=mix(k,vec3(.86,.8,.68),smoothstep(.02,.35,f));
        float w=dot(n,l)*.62+.5; float s=pow(max(dot(n,normalize(l+v)),0.),26.); k=k*w*(1.+x.z*.5)*1.02+s*.16; gl_FragColor=vec4(pow(max(k*dim*dim,vec3(0.)),vec3(1./2.2)),1.);}`
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(170, 170), mat); mesh.rotation.x = -Math.PI / 2; mesh.position.set(A.W / 2, 0, A.H / 2);
  return mesh;
}

function buildArea(id, S) {
  const A = AREAS[id], H = heights(A), g = new THREE.Group(), k = new Kit(), lit = new Kit(), R = rng(id.length * 7919 + 13);
  const L = { id, A, H, group: g, solids: [], crates: [], spots: [], socks: [], sheep: [], pads: [], drafts: [], belts: [], tickers: [], blocks: [], plates: [], gates: [], lamps: [], chests: [], npcs: [], foes: [], rafts: [], t: 0 };
  const top = (x, z) => H.h[Math.floor(z) * A.W + Math.floor(x)] || 0;
  // Ground tiles
  const cells = []; for (let z = 0; z < A.H; z++) for (let x = 0; x < A.W; x++) if (H.h[z * A.W + x] && H.ty[z * A.W + x] !== 'T') cells.push([x, z, H.h[z * A.W + x], TILE[H.ty[z * A.W + x]], H.ty[z * A.W + x]]);
  const inst = clay({ tiles: 1, scale: .36, bump: 1.1, rough: .62, lump: .004 });
  const tops = new THREE.InstancedMesh(G.brick(1, .24, 1, .075), inst, cells.length), low = new THREE.InstancedMesh(G.box, inst, cells.length), M = new THREE.Matrix4(), c = new THREE.Color();
  cells.forEach(([x, z, h, t, ty], i) => {
    const th = .24;
    M.makeRotationY((R() - .5) * .035).setPosition(x + .5, h - th / 2 + (R() - .5) * .012, z + .5); tops.setMatrixAt(i, M);
    tops.setColorAt(i, c.set((x + z) % 2 ? t[0] : t[1]).offsetHSL(0, 0, (R() - .5) * .02));
    M.makeScale(.965, h + .4, .965).setPosition(x + .5, (h - .4 - th) / 2, z + .5); low.setMatrixAt(i, M);
    low.setColorAt(i, c.set(t[2]).offsetHSL(0, 0, (R() - .5) * .04));
  });
  for (const m of [tops, low]) { m.castShadow = m.receiveShadow = true; g.add(m); }
  L.water = makeWater(A, H); g.add(L.water);

  // Lighthouse tower body
  if (id === 'light') {
    const y1 = 21 * LV;
    for (let i = 0; i < 7; i++) k.box(10 + (i % 2 ? 0 : .06), y1 / 7, 10 + (i % 2 ? 0 : .06), i % 2 ? '#f7e8d5' : '#e2665c', 7, (i + .5) * y1 / 7, 7);
    k.box(10.3, .2, 10.3, '#8b86a3', 7, y1 - .09, 7);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2) k.box(1, .02, 1, '#a59fbc', 3 + i, y1 + .012, 3 + j);
    for (const [a, y] of [[4.6, 5.6], [8.2, 7.7]]) { k.add(G.rbox(1, 1.4, .14, .4), '#fdf1da', a, y, 12.02); k.add(G.rbox(.74, 1.1, .16, .3), '#33284f', a, y, 12.05); }
    k.add(G.rbox(1, 1.4, .14, .4), '#fdf1da', 12.02, 4.2, 8, { r: [0, Math.PI / 2, 0] }).add(G.rbox(.74, 1.1, .16, .3), '#33284f', 12.05, 4.2, 8, { r: [0, Math.PI / 2, 0] });
    const q = A.room; k.add(G.cyl(1.6, 1.75, .5, 16), '#8b86a3', q.x, y1 + .25, q.z).add(G.cyl(.12, 1.8, 1.1, 16), '#3f7fa8', q.x, y1 + 3.6, q.z).add(G.cyl(1.7, 1.7, .14, 16), '#e2ac57', q.x, y1 + 3.02, q.z).ball(.18, '#e2ac57', q.x, y1 + 4.2, q.z);
    for (let i = 0; i < 8; i++) k.box(.1, 2.5, .1, '#c58b3c', q.x + Math.cos(i / 8 * TAU) * 1.42, y1 + 1.7, q.z + Math.sin(i / 8 * TAU) * 1.42);
    k.add(G.cyl(.5, .7, .5, 10), '#c58b3c', q.x, y1 + .7, q.z);
    L.solids.push([q.x, q.z, q.r]);
    L.beacon = new THREE.Mesh(new Kit().ball(.62, '#fff1b8', 0, 0, 0, { s: [1, 1.35, 1] }).bake(), glowMat); L.beacon.position.set(q.x, y1 + 1.7, q.z); L.beacon.visible = !!S.flags.won; g.add(L.beacon);
  }
  // Houses
  L.block = new Set();
  for (const [x0, z0, x1, z1, wall, roof] of A.houses) {
    PROPS.house(k, lit, (x0 + x1 + 1) / 2, top(x0, z0), (z0 + z1 + 1) / 2, x1 - x0 + .6, z1 - z0 + .5, wall, roof);
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) L.block.add(x + ',' + z);
  }
  // Fixed dressing
  const solid = (x, z, r) => L.solids.push([x, z, r]);
  if (id === 'town') {
    for (const [x, z] of [[21.4, 15.4], [20.6, 15.8], [21.3, 14.6]]) { PROPS.crate(k, x, 1, z, .62); solid(x, z, .36); }
    for (const [x, z] of [[8.5, 16.4], [4.4, 15.6], [16.5, 7.4], [21, 7.5]]) { PROPS.barrel(k, x, top(x, z), z); solid(x, z, .28); }
    PROPS.boat(k, 6.4, .12, 20.7, .5, '#ef6a5b'); PROPS.boat(k, 20.6, .12, 20.7, -.3, '#3f7fa8'); PROPS.boat(k, 25, .12, 14.6, 1.1, '#7e63b5');
    PROPS.signpost(k, 24.4, 1, 9.3); solid(24.4, 9.3, .2);
    k.box(2.6, .1, 1.1, '#fdf1da', 18.5, 2.75, 7.35, { r: [.25, 0, 0] }); for (let i = 0; i < 4; i += 1) k.box(.33, .11, 1.12, '#ef6a5b', 17.55 + i * .64, 2.752, 7.35, { r: [.25, 0, 0] });
    for (const x of [17.3, 19.7]) { k.add(G.cyl(.04, .04, 1.6, 6), '#7a5138', x, 1.8, 7.8); solid(x, 7.8, .1); }
    for (const z of [17.3, 19, 20.8]) for (const x of [9.1, 11.9]) k.add(G.cyl(.08, .08, .9, 7), '#7d5650', x, .55, z).add(G.ring(.1, .03), '#fdf1da', x, .8, z, { r: [Math.PI / 2, 0, 0] });
    for (const [x, z, s] of [[2.6, 7.2, 1.1], [6.7, 2.7, 1.2], [14.8, 2.7, 1.1], [21.9, 2.9, 1.2], [15.5, 5.7, .8]]) { PROPS.tree(k, x, top(x, z), z, s, ['#5fa886', '#7cc49a', '#4d957c']); solid(x, z, .25); }
  }
  if (id === 'isle') {
    for (const [x, z, s] of [[6.6, 16.6, 1.2], [19.6, 6.8, 1.2], [13.6, 5.6, 1.1], [4.8, 7, 1.1], [23.4, 20.4, 1.2], [5, 20.4, 1]]) { PROPS.tree(k, x, top(x, z), z, s, ['#f2a65a', '#f9c784', '#e38649']); solid(x, z, .25); }
    PROPS.boat(k, 17.4, .12, 24, .2, '#7e63b5');
  }
  if (id === 'marsh') {
    for (const [x, z, s] of [[5.6, 8.6, 1], [12.4, 5.6, 1.1], [16.6, 8.6, 1.2], [23.9, 8.5, 1], [32.6, 6.6, 1.3], [34.6, 2.7, 1.2], [41.3, 2.6, 1], [32.5, 16.4, 1], [2.4, 10.4, 1.1]]) { PROPS.tree(k, x, top(x, z), z, s, x % 2 < 1 ? ['#c86a8e', '#e08ea4', '#a9527e'] : ['#4f9a94', '#74bba6', '#3d8186']); solid(x, z, .25); }
    PROPS.bottle(k, 29, -.1, 17, .2, '#7ccfb0'); PROPS.bottle(k, 13.6, -.1, 16.4, -.2, '#e6a04e'); PROPS.bottle(k, 26, -.1, 5, .1, '#8fb6e6');
    PROPS.signpost(k, 3.2, 1, 13.4); solid(3.2, 13.4, .2);
    for (let i = 0; i < 34; i++) { const x = R() * 50, z = R() * 24; if (!top(x, z)) { const s = .28 + R() * .3; k.add(G.cyl(s, s, .05, 12, 1), i % 3 ? '#5da583' : '#79b98a', x, .06, z); if (i % 4 === 0) k.ball(.12, '#f7b7c4', x, .16, z, { low: 1, s: [1, .8, 1] }); } }
    for (const z of [10.1, 12.9]) for (const x of [44, 45.7, 47.4]) k.add(G.cyl(.07, .07, .9, 7), '#7d5650', x, 1.2, z);
  }
  if (id === 'light') for (const [x, z, s] of [[2.5, 16, 1.6], [20.4, 21.6, 1.7], [20.5, 14, 1.4], [13, 21.8, 1.3], [5, 22.6, 1.2], [1, 19, 2], [22, 9, 2.2], [18.4, 24, 1.6]]) { PROPS.rock(k, x, top(x, z) || -.05, z, s); if (top(x, z)) solid(x, z, .32 * s); }
  if (DRESS[id]) DRESS[id](k, solid, top, R); const lives = []; mapDetails(id, k, lit, solid, top, R, lives);
  for (const d of A.spots || []) if (d.sign) { PROPS.signpost(k, d.x, top(d.x, d.z), d.z); solid(d.x, d.z, .2); }
  // Conveyor belts, bouncy pillows and updrafts
  for (const [x0, z0, x1, z1, vx, vz] of A.belts || []) {
    const y = top(x0, z0), w = x1 - x0 + 1, d = z1 - z0 + 1, n = vx ? w : d; k.box(w, .04, d, '#4a4568', x0 + w / 2, y + .015, z0 + d / 2);
    const q = new Kit(); for (let i = 0; i < n; i++) for (const s of [-1, 1]) q.box(.4, .03, .1, '#ffd27a', vx ? i + .5 : s * .13, 0, vx ? s * .13 : i + .5, { r: [0, vx ? s * .7 : s * -.85, 0] });
    const m = new THREE.Mesh(q.bake(), glowMat); m.position.set(vx ? x0 - .5 : x0 + w / 2, y + .045, vx ? z0 + d / 2 : z0 - .5); g.add(m); L.belts.push({ x0, z0, x1: x1 + 1, z1: z1 + 1, y, vx, vz, m, hx: m.position.x, hz: m.position.z });
  }
  for (const [x, z, v] of A.pads || []) { const y = top(x, z), m = new THREE.Mesh(new Kit().ball(.5, '#ef6a5b', 0, .16, 0, { s: [1.05, .38, 1.05] }).add(G.ring(.47, .07), '#fff6e6', 0, .15, 0, { r: [1.57, 0, 0] }).ball(.09, '#ffd27a', 0, .35, 0, { s: [1, .5, 1] }).bake(), worldMat); m.castShadow = true; m.position.set(x, y, z); g.add(m); L.pads.push({ x, z, y, v, m, s: 0 }); }
  for (const [x, z, r, t] of A.drafts || []) { const q = new Kit(); for (let i = 0; i < 6; i++) q.add(G.ring(r * (.55 + (i % 3) * .17), .025), '#ffffff', 0, i * .9, 0, { r: [1.57, 0, 0] }); const m = new THREE.Mesh(q.bake(), new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .75 })); m.position.set(x, 0, z); g.add(m); L.drafts.push({ x, z, r, top: t, m }); }
  // Scatter
  const busy = (x, z) => [...A.lamps, ...A.chests, ...A.npcs, ...A.foes, ...(A.spots || []), ...[...(A.socks || []), ...(A.crates || []), ...(A.pads || []), ...(A.sheep || [])].map(q => ({ x: q[0], z: q[1] }))].some(o => Math.hypot(o.x - x, o.z - z) < 1.1) || L.solids.some(s => Math.hypot(s[0] - x, s[1] - z) < s[2] + .4) || L.block.has(Math.floor(x) + ',' + Math.floor(z));
  for (const [x, z, h, , ty] of cells) {
    const a = x + .2 + R() * .6, b = z + .2 + R() * .6; if (busy(a, b)) continue;
    if (ty === 'm' && R() < .3) PROPS.reeds(k, a, h, b, R);
    else if ((ty === 'g' || ty === 'm') && R() < .2) PROPS.bush(k, a, h, b, .45 + R() * .3, id === 'marsh' ? '#5f9e7c' : '#58a07f', ['#ffd98a', '#f7a3a8', '#fff6e6'][Math.floor(R() * 3)]);
    else if ((ty === 'g' || ty === 'm') && R() < .4) for (let i = 0; i < 3; i++) k.add(G.cyl(0, .035, .16, 4), '#8fcf9d', x + R(), h + .07, z + R());
    else if ((ty === 's' || ty === 'k') && R() < .1) k.ball(.08, ty === 's' ? '#fff6e6' : '#c3bcd3', a, h + .03, b, { low: 1, s: [1.2, .6, 1] });
  }
  // Lamps
  for (const d of A.lamps) {
    const y = top(d.x, d.z), on = d.lit || S.flags['lamp_' + d.id]; PROPS.lampBase(k, d.x, y, d.z); solid(d.x, d.z, .38);
    const f = new THREE.Mesh(new Kit().ball(.15, '#fff1b8', 0, 0, 0, { s: [1, 1.4, 1] }).bake(), glowMat); f.position.set(d.x, y + 1.96, d.z); f.visible = !!on; g.add(f);
    const pl = new THREE.PointLight('#ffbf6b', on ? .55 : 0, 7, 1.6); pl.position.set(d.x, y + 2.3, d.z); g.add(pl);
    L.lamps.push({ ...d, y, on: !!on, flame: f, light: pl });
  }
  // Chests
  for (const d of A.chests) {
    const y = top(d.x, d.z), open = S.opened.includes(d.id), m = new THREE.Group();
    const base = new Kit().add(G.rbox(.72, .36, .5, .06), '#b3603f', 0, .18, 0).box(.76, .08, .54, '#f0c264', 0, .35, 0).box(.14, .16, .06, '#f0c264', 0, .3, .27);
    const lid = new Kit().add(G.cyl(.25, .25, .72, 14), '#cf7a4c', 0, 0, .25, { r: [0, 0, Math.PI / 2] }).add(G.cyl(.265, .265, .08, 14), '#f0c264', -.27, 0, .25, { r: [0, 0, Math.PI / 2] }).add(G.cyl(.265, .265, .08, 14), '#f0c264', .27, 0, .25, { r: [0, 0, Math.PI / 2] });
    for (const [q, n] of [[base, 'b'], [lid, 'l']]) { const s = new THREE.Mesh(q.bake(), worldMat); s.castShadow = true; m[n] = s; m.add(s); }
    m.l.position.set(0, .38, -.25); if (open) m.l.rotation.x = -1.7;
    m.position.set(d.x, y, d.z); m.rotation.y = .7; g.add(m); solid(d.x, d.z, .36); L.chests.push({ ...d, y, open, m });
  }
  // Gate on the causeway
  if (A.gate) {
    const q = new Kit(); for (let i = 0; i < 7; i++) q.add(G.cyl(.06, .06, 1.7, 7), '#4a4568', 0, .85, -1.25 + i * .417).add(G.cyl(0, .1, .2, 7), '#c58b3c', 0, 1.78, -1.25 + i * .417);
    q.box(.1, .1, 2.8, '#4a4568', 0, .4, 0).box(.1, .1, 2.8, '#4a4568', 0, 1.35, 0);
    L.gate = new THREE.Mesh(q.bake(), worldMat); L.gate.castShadow = true; L.gate.position.set(A.gate.x, 1, A.gate.z); g.add(L.gate);
    L.gateOpen = !!S.flags.gate; if (L.gateOpen) L.gate.position.y = -1.6;
  }
  // Rafts
  for (const d of A.rafts) {
    const q = new Kit();
    if (d.cloud) PROPS.puff(q, 0, -.62, 0, 1.5);
    else if (d.crumb) { q.add(G.rbox(d.w, .34, d.d, .16), id === 'nap' ? '#fff1c9' : '#c98f66', 0, -.17, 0).box(d.w * .5, .02, .06, '#7d5650', .1, .005, .1, { r: [0, .6, 0] }).box(d.w * .3, .02, .06, '#7d5650', -.3, .005, -.2, { r: [0, -.7, 0] }); }
    else if (id === 'marsh') { for (let i = 0; i < 5; i++) q.add(G.cyl(.2, .2, 2, 9), i % 2 ? '#b3764a' : '#c48a5c', -.8 + i * .4, -.2, 0, { r: [Math.PI / 2, 0, 0] }); q.box(2, .05, .14, '#fdf1da', 0, 0, .6).box(2, .05, .14, '#fdf1da', 0, 0, -.6); }
    else if (d.cog) { q.add(G.cyl(d.w * .52, d.w * .52, .3, 24), '#c58b3c', 0, -.15, 0).add(G.cyl(d.w * .2, d.w * .2, .34, 16), '#8e5f3f', 0, -.15, 0); for (let i = 0; i < 10; i++) q.box(.24, .26, .2, '#c58b3c', Math.cos(i / 10 * TAU) * d.w * .54, -.15, Math.sin(i / 10 * TAU) * d.w * .54, { r: [0, -i / 10 * TAU, 0] }); }
    else if (id === 'crumb') q.box(d.w, .22, d.d, '#e8b878', 0, -.11, 0).box(d.w - .4, .02, d.d - .4, '#d39652', 0, .005, 0);
    else if (id === 'nap') q.ball(.62 * d.w, '#a9c8ea', 0, -.27, 0, { s: [1, .42, 1] });
    else q.add(G.rbox(d.w, .3, d.d, .1), '#c58b3c', 0, -.15, 0).box(d.w - .3, .02, d.d - .3, '#f0c264', 0, .01, 0).add(G.cyl(.05, .05, 9, 6), '#5a5670', d.w / 2 - .1, 4, -d.d / 2 - .06).add(G.cyl(.05, .05, 9, 6), '#5a5670', -d.w / 2 + .1, 4, -d.d / 2 - .06);
    const m = new THREE.Mesh(q.bake(), worldMat); m.castShadow = m.receiveShadow = true; g.add(m); const p = d.at(0); L.rafts.push({ ...d, m, p, q: p });
  }
  const sm = new THREE.Mesh(k.bake(), worldMat); sm.castShadow = sm.receiveShadow = true; g.add(sm);
  if (lit.list.length) g.add(new THREE.Mesh(lit.bake(), glowMat));
  // People and foes
  for (const d of A.npcs) if (!(d.gone && S.flags[d.gone]) && (!d.when || d.when(S))) {
    const m = d.hero ? MODELS[d.hero]() : d.model2 ? MODELS[d.model2]() : MODELS.tin(d.model); if (d.sc) m.scale.multiplyScalar(d.sc); m.position.set(d.x, top(d.x, d.z), d.z); m.rotation.y = d.face; g.add(m); const n = { ...d, m, sol: [d.x, d.z, .4] }; L.solids.push(n.sol); L.npcs.push(n);
  }
  A.foes.forEach((d, i) => { const m = MODELS[d.t[0]](); m.position.set(d.x, top(d.x, d.z), d.z); g.add(m); const gold = Math.random() < .07; if (gold) m.mat.color.set('#ffcf3f'); L.foes.push({ ...d, gold, i, m, hx: d.x, hz: d.z, a: R() * 6, w: R() * 2, calm: 0 }); });
  if (A.boss && !S.flags[A.boss.id]) {
    const b = A.boss, m = MODELS[b.id === 'shears' ? 'snipjaw' : b.id](true); m.position.set(b.x, top(b.x, b.z), b.z); m.baseY = m.position.y; m.rotation.y = .5; g.add(m); L.boss = { ...b, m };
  }
  // Things to find: crates, socks, sheep and points of interest
  for (const [x, z] of A.crates || []) { const y = top(x, z), q = new Kit(); PROPS.crate(q, 0, 0, 0, .62); const m = new THREE.Mesh(q.bake(), worldMat); m.castShadow = true; m.position.set(x, y, z); g.add(m); const sol = [x, z, .36]; L.solids.push(sol); L.crates.push({ x, z, y, m, sol }); }
  (A.socks || []).forEach(([x, z], i) => { const sid = id + i; if (S.socks.includes(sid)) return; const m = MODELS.sock(['#ef6a5b', '#4fb0a5', '#8d6cc4', '#e8b23f', '#6fa8dc', '#df7f9c'][(i + id.length) % 6]); m.position.set(x, top(x, z), z); g.add(m); L.socks.push({ id: sid, x, z, y: top(x, z), m }); });
  (A.sheep || []).forEach(([x, z], i) => { const m = MODELS.sheepless(), done = S.flags.sheepDone || S.flags['sheep' + i]; m.scale.setScalar(.75); if (done) { x = A.pen[0] + (R() - .5) * 1.6; z = A.pen[1] + (R() - .5) * 1.6; } m.position.set(x, top(x, z), z); m.rotation.y = R() * 6; g.add(m); L.sheep.push({ m, hx: x, hz: z, home: !!done, i }); });
  for (const d of A.spots || []) if ((!S.flags[d.id] || d.keep) && (!d.when || d.when(S))) { const e = { ...d }; if (d.model) { const m = MODELS[d.model](d.arg); m.position.set(d.x, top(d.x, d.z), d.z); m.rotation.y = .7; g.add(m); e.m = m; e.sol = [d.x, d.z, ['pebble', 'rod', 'bun', 'lostthing', 'crayon'].includes(d.model) ? .15 : .35]; L.solids.push(e.sol); } L.spots.push(e); }
  // Runaway pickles and one missing rock
  L.pickles = [];
  (A.pickles || []).forEach(([x, z], i) => { const pid = id + i; if (S.pickles.includes(pid)) return; const m = MODELS.pickle(); m.position.set(x, top(x, z), z); g.add(m); L.pickles.push({ id: pid, m, x, z, a: 0, w: 0, hx: x, hz: z }); });
  if (A.gerald && !S.flags.gerald) { const m = MODELS.gerald(); m.position.set(A.gerald[0], top(...A.gerald), A.gerald[1]); m.rotation.y = .7; g.add(m); L.gerald = { x: A.gerald[0], z: A.gerald[1], m }; }
  // Fireflies
  const n = 60, fp = new Float32Array(n * 3); for (let i = 0; i < n; i++) { fp[i * 3] = R() * A.W; fp[i * 3 + 1] = 1 + R() * 3.5 + (id === 'light' ? R() * 9 : 0); fp[i * 3 + 2] = R() * A.H; }
  const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fp, 3));
  L.flies = new THREE.Points(fg, new THREE.PointsMaterial({ color: '#ffe9a0', size: 5, sizeAttenuation: false, transparent: true, opacity: .75, depthWrite: false })); g.add(L.flies);
  makeWeather(L, R); buildMech(L, g); if (LIVE[id]) LIVE[id](L, g); for (const f of lives) f(L, g);
  return L;
}
