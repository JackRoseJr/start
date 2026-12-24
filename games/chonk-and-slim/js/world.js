// The trail: a forest that thins into dunes, then a red canyon. s is distance along it.
import * as THREE from 'three';
import { geo, plantMat, solidMat, windTime, thing } from './props.js';
import { groundMat, leafMat, waterMat } from './surface.js';
import { noise, fbm, smooth, clamp, lerp, rng, TAU } from './util.js';
export const CANYON = 288, END = 545;
export const ARENAS = [[8, 13], [48, 15], [90, 16], [132, 16], [174, 20], [236, 18], [296, 13], [332, 17], [374, 17], [408, 13], [443, 17], [500, 25]];
const dunes = s => smooth(196, 225, s) * (1 - smooth(262, 288, s));
export const px = s => 6 * Math.sin(s * .024);
export const heading = s => { const d = (px(s + .5) - px(s - .5)); return Math.atan2(d, -1); }; // yaw facing up the trail
export const halfW = s => { let w = 8.5; for (const [c, r] of ARENAS) { const d = Math.abs(s - c); if (d < r) w = Math.max(w, Math.sqrt(r * r - d * d)); } if (s < 1) w = Math.min(w, 11); return w; };
export const desert = s => smooth(192, 262, s);
export function height(x, z) {
  const s = -z, u = x - px(s), e = Math.abs(u) - halfW(s), b = desert(s), k = dunes(s);
  let h = Math.sin(s * .05) * .35 + k * 1.6 * Math.sin((s - 196) * .068);
  if (e > 0) {
    const n = fbm(x * .045 + 3, z * .045), f = smooth(0, 12, e) * (1 + n * 6) + Math.max(0, e - 8) * .12 + smooth(0, 3, e) * .4;
    const c = smooth(1, 5 + n * 5, e) * (3 + n * 6) + smooth(13, 17 + n * 8, e) * (4 + n * 7);
    const dune = smooth(0, 14, e) * (1.5 + 5 * noise(x * .03, z * .03) ** 2), far = b * (1 - smooth(272, 300, s));
    h += lerp(f, lerp(c, dune, far * .92), b);
  } else h += (noise(x * .22, z * .22) - .5) * .22 * (1 - k * .7);
  return h;
}
const SKY = [ // t, top, horizon, fog, sun, sunPower, hemiSky, hemiGround, hemiPower, elevation, night
  [0, '#2f86b8', '#d6ecc4', '#b4d3a8', '#fff0c4', 3.3, '#cfeaff', '#5a6a34', 1.25, .85, 0], [.25, '#3f93cf', '#f4efc2', '#d9dcae', '#ffe8b4', 3.4, '#d6ecff', '#7a7040', 1.2, .7, 0],
  [.5, '#2f7fc4', '#ffdca0', '#efcf98', '#ffd898', 3.6, '#cfe2ff', '#b0784a', 1.15, .5, 0], [.75, '#5b4f9e', '#ffb27a', '#d9a07c', '#ffc28c', 3.5, '#d3b8ea', '#a8583a', 1.15, .34, 0],
  [.92, '#33266a', '#ee7d62', '#a8647a', '#ffa07c', 3.1, '#a88be0', '#8a3a3a', 1.25, .24, .25], [1, '#070b28', '#33468c', '#222e5c', '#a9c4ff', 2.0, '#6f86d8', '#2a2850', 1.15, .7, 1]];
const cc = {}; const col = h => cc[h] ||= new THREE.Color(h);
export const todAt = s => s < 190 ? s / 190 * .25 : s < 290 ? .25 + (s - 190) / 100 * .32 : s < 420 ? .57 + (s - 290) / 130 * .2 : Math.min(.92, .77 + (s - 420) / 70 * .15);

export class World {
  constructor(scene) {
    this.scene = scene; this.chunks = []; this.L = 40; this.tod = 0;
    this.sun = new THREE.DirectionalLight('#fff', 3); this.sun.castShadow = true; Object.assign(this.sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 120 }); this.sun.shadow.bias = -.0006; this.sun.shadow.normalBias = .05; this.sun.shadow.mapSize.set(2048, 2048); scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight('#fff', '#777', 1); scene.add(this.hemi); scene.fog = new THREE.Fog('#fff', 40, 190); this.fogScale = 1;
    this.groundMat = groundMat(windTime);
    this.makeSky(); this.mats = { tree: leafMat(windTime, .022), leaf: leafMat(windTime, .16), solid: solidMat(), leaf2: plantMat(.14) };
  }
  makeSky() {
    this.skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, sunD: { value: new THREE.Vector3() }, night: { value: 0 }, T: windTime };
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.skyU, vertexShader: 'varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
      fragmentShader: `varying vec3 d; uniform vec3 top,hor,sunC,sunD; uniform float night,T; float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62)); float s=max(dot(v,sunD),0.); c+=sunC*(pow(s,8.)*.22+pow(s,70.)*.5)*(1.-night*.8); c+=sunC*smoothstep(.9985,.9992,s)*mix(9.,2.2,night);
        if(v.y>.015){ vec2 p=v.xz/(v.y+.12)*1.5+T*.006; float q=n(p)*.5+n(p*2.1)*.28+n(p*4.3)*.15+n(p*8.7)*.07; float k=smoothstep(.5,.78,q)*smoothstep(.015,.16,v.y); c=mix(c,mix(hor*1.12,vec3(1.)*(hor.r+.12)+sunC*.2,smoothstep(.5,.85,q)),k*.75*(1.-night*.6)); }
        if(night>.05&&v.y>0.){ vec2 g=vec2(atan(v.z,v.x)*60.,v.y*70.); vec2 i=floor(g); float r=h(i); vec2 o=fract(g)-.5-(vec2(h(i+3.),h(i+7.))-.5)*.7; c+=vec3(1.,.96,.85)*smoothstep(.09,.0,length(o))*step(.86,r)*night*(.6+.4*sin(T*2.+r*90.))*2.; }
        gl_FragColor=vec4(c,1.); }` }); this.sky = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), m); this.sky.frustumCulled = false; this.sky.renderOrder = -10; this.scene.add(this.sky);
  }
  setTime(t) {
    this.tod = t; let i = 0; while (i < SKY.length - 2 && t > SKY[i + 1][0]) i++; const a = SKY[i], b = SKY[i + 1], k = clamp((t - a[0]) / (b[0] - a[0])), m = (o, j) => o.copy(col(a[j])).lerp(col(b[j]), k), n = j => lerp(a[j], b[j], k), U = this.skyU;
    m(U.top.value, 1); m(U.hor.value, 2); m(this.scene.fog.color, 3); m(this.sun.color, 4); m(U.sunC.value, 4); this.sun.intensity = n(5); m(this.hemi.color, 6); m(this.hemi.groundColor, 7); this.hemi.intensity = n(8) * .62; U.night.value = n(10);
    const e = n(9), az = lerp(.75, .42, t); U.sunD.value.set(Math.sin(az) * Math.cos(e), Math.sin(e), -Math.cos(az) * Math.cos(e)).normalize(); if (t > .95) U.sunD.value.set(-.35, .45, -.8).normalize();
  }
  light(renderer) { // bake the sky into soft reflections and bounce light
    if (this.lit !== undefined && Math.abs(this.lit - this.tod) < .045) return; this.lit = this.tod; const pm = this.pm ||= new THREE.PMREMGenerator(renderer), sc = this.envSc ||= new THREE.Scene(), old = this.env; const m = this.envSky ||= new THREE.Mesh(this.sky.geometry, this.sky.material.clone()); m.material.uniforms = { ...this.skyU, sunC: { value: this.skyU.sunC.value.clone().multiplyScalar(.12) } }; m.frustumCulled = false; const fl = this.envFl ||= new THREE.Mesh(new THREE.CircleGeometry(30, 20).rotateX(-Math.PI / 2).translate(0, -2, 0), new THREE.MeshBasicMaterial()); fl.material.color.copy(this.hemi.groundColor).multiplyScalar(.7); sc.add(m, fl); this.env = pm.fromScene(sc, .02, .1, 60); this.scene.environment = this.env.texture; this.scene.environmentIntensity = lerp(.5, .42, this.tod); if (old) old.dispose();
  }
  update(focus, camera, dt) {
    windTime.value += dt; const d = this.skyU.sunD.value, s = -focus.z, sh = this._sh ||= new THREE.Vector3(); sh.set(d.x, Math.max(d.y, .5), d.z).normalize();
    const q = 52 / 2048; const fx = Math.round(focus.x / q) * q, fz = Math.round((focus.z - 4) / q) * q; this.sun.target.position.set(fx, focus.y, fz); this.sun.position.set(fx + sh.x * 55, focus.y + sh.y * 55, fz + sh.z * 55);
    this.sky.position.copy(camera.position); const far = this.scene.fog.far; for (const c of this.chunks) c.g.visible = c.s1 > s - 60 && c.s0 < s + far * .96;
  }
  *build() {
    const n = Math.ceil((END + 60 + 60) / this.L); for (let i = 0; i < n; i++) { this.chunk(-60 + i * this.L, i); if (i % 3 === 0) yield i / n; }
    this.landmarks(); yield 1;
  }
  chunk(s0, idx) {
    const g = new THREE.Group(), L = this.L, R = 28, cols = [], r = rng(idx * 97 + 11); this.scene.add(g); this.chunks.push({ g, s0, s1: s0 + L });
    for (let i = -31; i <= 31; i++) { const a = Math.abs(i) / 31; cols.push(Math.sign(i) * (a * 26 + a * a * a * 46)); }
    const W = cols.length, H = R + 1, P = new Float32Array(W * H * 3), Nn = new Float32Array(W * H * 3), Cc = new Float32Array(W * H * 3), U = new Float32Array(W * H * 4), I = []; const c = new THREE.Color(), q = new THREE.Color();
    for (let j = 0; j < H; j++) { const s = s0 + j / R * L, x0 = px(s), w = halfW(s), b = desert(s);
      for (let i = 0; i < W; i++) { const x = x0 + cols[i], z = -s, y = height(x, z), o = (j * W + i) * 3; P[o] = x; P[o + 1] = y; P[o + 2] = z; let nx = y - height(x + .6, z), nz = y - height(x, z + .6), ny = .6; const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l; Nn[o] = nx; Nn[o + 1] = ny; Nn[o + 2] = nz; const e = Math.abs(cols[i]) - w, m = noise(x * .3, z * .3), m2 = noise(x * .09 + 40, z * .09);
        c.copy(col('#58743a')).lerp(col('#7f9548'), m2); c.lerp(col('#7b654d'), smooth(1.5, -3, e + (m - .5) * 5) * .82); c.lerp(col('#66703f'), m * .35); if (ny < .8) c.lerp(col('#6f6a52'), smooth(.8, .55, ny));
        q.copy(col('#dcbd90')).lerp(col('#c9a27a'), m2); q.lerp(col('#e6cda4'), m * .4); if (e > .5) { const band = Math.sin(y * 2.3 + m * 2); q.lerp(col(band > 0 ? '#b0704c' : '#8f4c36'), smooth(.93, .7, ny)); }
        c.lerp(q, clamp(b + (m - .5) * .5 * (b > .02 && b < .98 ? 1 : 0)));
        { const wander = cols[i] - Math.sin(s * .13) * 1.6, tr = smooth(3.4, .9, Math.abs(wander) + m * 1.4); c.lerp(q.copy(col(b > .5 ? '#ecd6ae' : '#a89070')), tr * .55 * smooth(4, 12, s)); if (b > .3 && e < 0 && m2 > .6) c.lerp(q.copy(col('#b98468')), smooth(.6, .72, m2) * .5); } c.multiplyScalar(1.12); Cc[o] = c.r; Cc[o + 1] = c.g; Cc[o + 2] = c.b; const u4 = (j * W + i) * 4, bd = clamp(b + (m - .5) * .5 * (b > .02 && b < .98 ? 1 : 0)), rk = smooth(.86, .64, ny), gs = smooth(-3.4, .4, e + (m - .5) * 6); U[u4] = (1 - bd) * (1 - gs) * (1 - rk); U[u4 + 1] = (1 - bd) * gs * (1 - rk); U[u4 + 2] = bd * (1 - rk); U[u4 + 3] = rk + .001; } }
    for (let j = 0; j < R; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i, b = a + 1, d = a + W, e = d + 1; I.push(a, b, d, b, e, d); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); G.setAttribute('color', new THREE.BufferAttribute(Cc, 3)); G.setAttribute('blend', new THREE.BufferAttribute(U, 4)); G.setIndex(I); const T = new THREE.Mesh(G, this.groundMat); T.receiveShadow = true; g.add(T);
    // planting
    const sets = {}, M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), Sc = new THREE.Vector3();
    const put = (key, name, v, mat, s, u, sc, o = {}) => { const x = px(s) + u, z = -s, y = height(x, z) - (o.sink || .05) * sc; E.set((r() - .5) * (o.tilt || .08), o.yaw ?? r() * TAU, (r() - .5) * (o.tilt || .08)); M.compose(V.set(x, y, z), Q.setFromEuler(E), typeof o.sy === 'number' ? Sc.set(sc, sc * o.sy, sc) : Sc.setScalar(sc)); const t = sets[key] ||= { name, v, mat, shadow: o.shadow !== false, m: [], c: [] }; t.m.push(M.clone()); const k = .82 + r() * .36; t.c.push(o.tint ? new THREE.Color(o.tint) : new THREE.Color(k * (.92 + r() * .16), k, k * (.9 + r() * .2))); };
    const twin = (a, t, s, u, sc) => { const yaw = r() * TAU, o = { yaw, tilt: 0 }; put(a[0], a[1], a[2], a[3], s, u, sc, o); put(t[0], t[1], t[2], t[3], s, u, sc, o); };
    const side = () => (r() < .5 ? -1 : 1), at = () => s0 + r() * L;
    for (let i = 0; i < 54; i++) { const s = at(), b = desert(s), f = r() > b * 1.25; if (!f) continue; const u = halfW(s) + 2.6 + r() ** 1.6 * 38, k = r(); if (k < .52) twin(['p', 'pine', 0, 'tree'], ['pt', 'pineT', 0, 'solid'], s, side() * u, .85 + r() * .7); else twin(['o' + (i & 1), 'oak', i & 1, 'tree'], ['ot' + (i & 1), 'oakT', i & 1, 'solid'], s, side() * (u + .9), .78 + r() * .6); }
    for (let i = 0; i < 52; i++) { const s = at(); if (r() < desert(s)) continue; const u = halfW(s) + .4 + r() * 11; const k = r(); k < .5 ? put('f', 'fern', 0, 'leaf', s, side() * u, .8 + r() * .9, { shadow: false }) : k < .75 ? put('b', 'bush', 0, 'leaf', s, side() * (u + .5), .9 + r() * 1.1) : k < .86 ? put('m', 'shroom', 0, 'solid', s, side() * u, .8 + r() * 1.1) : k < .97 ? put('r' + (i % 2), 'rock', i % 2, 'solid', s, side() * (u + .5), .4 + r() * 1.1, { tilt: .5 }) : put('l', 'log', 0, 'solid', s, side() * (u + 1), .9 + r() * .4); }
    const B0 = desert(s0 + L / 2); for (let i = 0; i < 70; i++) { const s = at(), d = desert(s), w = halfW(s), u = side() * r() * (w + 3); put('pb', 'pebble', 0, 'solid', s, u, .05 + r() ** 3 * .2, { tint: d > r() ? ['#d8a878', '#b98058', '#e6c49a'][i % 3] : ['#8d8b80', '#a39f90', '#6f6f66'][i % 3], shadow: false, tilt: 2 }); }
    if (B0 < .7) for (let i = 0; i < 80; i++) { const s = at(), w = halfW(s), cl = noise(s * .18, i % 2 * 9); if (cl < .45) continue; put('fw' + (i % 3), 'flower', 0, 'leaf2', s, (i % 2 ? 1 : -1) * (w - 1.6 + r() * 5), .8 + r() * .7, { tint: ['#ff5a6e', '#ffffff', '#7a8cff', '#ffd23a', '#ff9ad0'][(i * 7 + idx) % 5], shadow: false, sink: 0 }); }
    if (s0 > 270 && idx % 2 === 0) put('sk', 'skull', 0, 'solid', at(), side() * (halfW(s0 + 20) - .2), .8 + r() * .7, { tilt: .4, sink: .18 });
    const gn = Math.round(2100 * (1 - desert(s0 + L / 2))); for (let i = 0; i < gn; i++) { const s = at(), w = halfW(s), u = side() * (i % 3 ? w - 1.4 + r() * 13 : r() * w); if (r() < desert(s)) continue; if (Math.abs(u) < w - 1 && noise((px(s) + u) * .4, s * .4) < .55) continue; put('g', 'grass', 0, 'leaf', s, u, .8 + r() * .9, { shadow: false, sink: 0 }); }
    for (let i = 0; i < 46; i++) { const s = at(); if (r() > desert(s) * 1.1 - .1) continue; const canyon = s > CANYON, u = halfW(s) + (canyon ? .6 : 1.6) + r() * (canyon ? 3 : 34), k = r(); k < .2 ? put('sg' + (i & 1), 'saguaro', i & 1, 'solid', s, side() * (u + .4), .7 + r() * .7) : k < .32 ? put('bc', 'barrel', 0, 'solid', s, side() * u, .8 + r()) : k < .62 ? put('sr' + (i % 3), 'sandrock', i % 3, 'solid', s, side() * (u + .8), .4 + r() ** 2 * 2.4, { tilt: .6, sink: .15 }) : k < .7 ? put('dd', 'dead', 0, 'solid', s, side() * (u + .5), .8 + r() * .7) : put('dg', 'dune', 0, 'leaf', s, side() * u, 1 + r() * 1.6, { shadow: false }); }
    if (desert(s0) > .4) { for (let i = 0; i < 90; i++) { const s = at(), w = halfW(s); put('dg', 'dune', 0, 'leaf', s, side() * (w - 1.5 + r() * 9), .7 + r() * 1.2, { shadow: false }); } if (s0 < CANYON + 40) for (let i = 0; i < 2; i++) { const h = 14 + r() * 26; put('ms' + i, 'mesa', i, 'solid', at(), (i ? 1 : -1) * (46 + r() * 24), .75 + r() * .8, { sy: h / 26, sink: 1.2, shadow: false }); } }
    for (const k in sets) { const t = sets[k], im = new THREE.InstancedMesh(geo(t.name, t.v), this.mats[t.mat], t.m.length); t.m.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, t.c[i]); }); im.castShadow = t.shadow; im.receiveShadow = true; im.computeBoundingSphere(); g.add(im); }
  }
  place(name, s, u, { v = 0, yaw = 0, sc = 1, y = 0 } = {}) { const m = thing(name, v), x = px(s) + u; m.position.set(x, height(x, -s) + y, -s); m.rotation.y = yaw; m.scale.setScalar(sc); let c = this.chunks.find(c => s >= c.s0 && s < c.s1); (c ? c.g : this.scene).add(m); return m; }
  landmarks() {
    this.torches = []; for (const [c, R] of ARENAS.slice(1)) for (const a of [.62, 2.52, 3.76, 5.66]) { const s = c + Math.sin(a) * R * .93, u = Math.cos(a) * R * .93 + px(c) - px(s), m = this.place('torch', s, u, { sc: 1.15, yaw: a }); this.torches.push(m.position.clone().setY(m.position.y + 2.2)); }
    for (const [c, R] of ARENAS.slice(1)) for (const f of [1, -1]) this.place('banner', c + R * .86, f * R * .56 + px(c) - px(c + R * .86), { yaw: -f * .35, sc: 1.1 });
    { // soft light beams leaning through the trees
      const g = new THREE.CylinderGeometry(.5, 1.5, 17, 10, 1, true).translate(0, 8.5, 0), n = 46, r = rng(5), mt = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { T: windTime, c: { value: this.sun.color } }, vertexShader: 'varying float y,f,i; void main(){ y=position.y/17.; vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.); vec3 nn=normalize(normalMatrix*mat3(instanceMatrix)*normal); f=abs(dot(nn,normalize(-p.xyz))); i=instanceMatrix[3].x+instanceMatrix[3].z; gl_Position=projectionMatrix*p; }', fragmentShader: 'varying float y,f,i; uniform float T; uniform vec3 c; void main(){ float a=pow(f,2.)*smoothstep(0.,.2,y)*smoothstep(1.,.45,y)*(.075+.045*sin(T*.6+i)); gl_FragColor=vec4(c*a,1.); }' }), im = new THREE.InstancedMesh(g, mt, n), M = new THREE.Matrix4(), Q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-.42, 0, -.5));
      for (let i = 0; i < n; i++) { const s = 8 + r() * 178, u = (r() < .5 ? -1 : 1) * (halfW(s) * .35 + r() * 9), x = px(s) + u, k = .7 + r() * .9; im.setMatrixAt(i, M.compose(new THREE.Vector3(x, height(x, -s) - .5, -s), Q, new THREE.Vector3(k, 1, k))); } im.renderOrder = 8; im.computeBoundingSphere(); this.scene.add(im); }
    this.place('couch', 5, -7.4, { yaw: 1.0 }); this.place('lamp', 7.9, -7.6, { yaw: .4 }); this.place('table', 9.6, -3.4, { yaw: .3, sc: 1.1 }); // Gran's forest living room
    this.place('ribs', 292, -10.5, { yaw: .5, sc: 1.1 }); this.place('ribs', 482, -20, { yaw: .9, sc: 1.4 });
    this.place('couch', 408, -7.5, { yaw: 1.2 }); this.place('lamp', 411, -8, { yaw: .2 }); for (const [s, u] of [[401, -9.5], [414, 9], [405, 10.5], [417, -8], [398, 8.5]]) this.place('palm', s, u, { yaw: s, sc: 1 + (s % 3) * .12 });
    const w = new THREE.Mesh(new THREE.CircleGeometry(4.6, 40), waterMat(windTime)); w.rotation.x = -Math.PI / 2; w.position.set(px(408) + 6.2, height(px(408) + 6.2, -408) + .1, -408); this.scene.add(w); this.pool = { x: w.position.x, z: w.position.z, r: 4.6 };
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .2; if (Math.abs(Math.cos(a)) < .3 && Math.sin(a) < 0) continue; this.place('pillar', 500 + Math.sin(a) * 21.5, Math.cos(a) * 21.5, { yaw: a, sc: 1.15 + (i % 3) * .2 }); } for (const [s, u] of [[516, 9], [517.2, 9.8], [516, -8], [518, 6]]) this.place('crate', s, u, { yaw: s });
  }
}
