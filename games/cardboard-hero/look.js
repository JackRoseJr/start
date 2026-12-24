/* Surfaces, light and lens for Cardboard Hero: photographed and drawn textures, model helpers, contact shadows and focus. */
import { THREE, rng } from '../shared/kit3d.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
const loader = new THREE.TextureLoader(), base = {}, waits = []; let ANI = 8;
export const ready = () => Promise.all(waits), setAniso = n => { ANI = n; };
export function tex(n, rx = 1, ry = rx) { const k = n + rx + ',' + ry; if (base[k]) return base[k]; if (!base[n]) { waits.push(new Promise(r => { base[n] = loader.load(`tex/${n}.webp`, r, undefined, r); })); const t = base[n]; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = ANI; if (n.endsWith('_c')) t.colorSpace = THREE.SRGBColorSpace; } if (rx === 1 && ry === 1) return base[k] = base[n]; const c = base[n].clone(); c.version = 0; c.repeat.set(rx, ry); const i = base[n]; waits.push(new Promise(r => { const f = () => i.image && i.image.width ? (c.needsUpdate = true, r()) : setTimeout(f, 30); f(); })); return base[k] = c; }
export const canvasTex = (w, h, f, o = {}) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (!o.data) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANI; if (o.wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

/* ---------- materials ---------- */
const S = o => new THREE.MeshStandardMaterial(o), P = o => new THREE.MeshPhysicalMaterial(o), cache = {}, once = (k, f) => cache[k] || (cache[k] = f());
export const surf = (n, o = {}, rep = 1, bump = 1) => once('s' + n + rep + JSON.stringify(o) + bump, () => S({ map: tex(n + '_c', rep), normalMap: tex(n + '_n', rep), normalScale: new THREE.Vector2(bump, bump), roughness: .8, ...o }));
export const kraft = (color = '#ffffff', o = {}) => once('k' + color + JSON.stringify(o), () => S({ map: tex('kraft_c'), normalMap: tex('kraft_n'), normalScale: new THREE.Vector2(.55, .55), roughnessMap: tex('kraft_r'), roughness: 1, color, ...o }));
export const M = {
  edge: () => once('edge', () => S({ map: tex('edge_c'), normalMap: tex('edge_n'), roughness: .95 })),
  ridge: () => once('ridge', () => S({ map: tex('ridge_c'), normalMap: tex('ridge_n'), normalScale: new THREE.Vector2(1.3, 1.3), roughness: .92 })),
  paper: (c = '#ffffff') => once('paper' + c, () => S({ map: tex('paper_c'), normalMap: tex('paper_n'), normalScale: new THREE.Vector2(.7, .7), roughness: .82, color: c, side: THREE.DoubleSide })),
  lined: () => once('lined', () => S({ map: tex('lined_c'), normalMap: tex('paper_n'), normalScale: new THREE.Vector2(.5, .5), roughness: .8, side: THREE.DoubleSide })),
  tape: () => once('tape', () => P({ map: tex('tape_c'), normalMap: tex('tape_n'), normalScale: new THREE.Vector2(.35, .35), roughness: .38, clearcoat: .55, clearcoatRoughness: .22, transparent: true, opacity: .93 })),
  steel: () => once('steel', () => S({ color: 0xc9ced4, metalness: 1, roughness: .24, normalMap: tex('metal_n'), normalScale: new THREE.Vector2(.25, .25) })),
  chrome: () => once('chrome', () => S({ color: 0xe8ecf0, metalness: 1, roughness: .09 })),
  brass: () => once('brass', () => S({ color: 0xd8a848, metalness: 1, roughness: .28 })),
  foil: () => once('foil', () => P({ color: 0xffc23a, metalness: 1, roughness: .2, clearcoat: .6, normalMap: tex('paper_n'), normalScale: new THREE.Vector2(.3, .3) })),
  paint: c => once('paint' + c, () => P({ color: c, roughness: .42, metalness: .1, clearcoat: 1, clearcoatRoughness: .12 })),
  plastic: c => once('plastic' + c, () => P({ color: c, roughness: .36, clearcoat: .5, clearcoatRoughness: .3 })),
  rubber: (c = 0x1d1d1f) => once('rubber' + c, () => S({ color: c, roughness: .88, normalMap: tex('tape_n'), normalScale: new THREE.Vector2(.4, .4) })),
  matt: c => once('matt' + c, () => S({ color: c, roughness: .9 })),
  wood: (r = .5) => surf('oak', { roughness: .55 }, r), ash: (r = .5) => surf('greyoak', { roughness: .6 }, r),
  cloth: c => once('cloth' + c, () => P({ map: tex('linen_c', 2), normalMap: tex('linen_n', 2), color: c, roughness: .9, sheen: 1, sheenRoughness: .5, sheenColor: new THREE.Color(c).lerp(new THREE.Color('#fff'), .4), side: THREE.DoubleSide })),
  glass: () => once('glass', () => P({ color: 0xffffff, roughness: .04, metalness: 0, transparent: true, opacity: .28, clearcoat: 1, envMapIntensity: 1.6 })),
  clear: () => once('clear', () => P({ color: 0xffffff, roughness: .03, transparent: true, opacity: .09, depthWrite: false, clearcoat: 1, envMapIntensity: .6 })),
  glow: (c, i = 2) => once('glow' + c + i, () => S({ color: 0x000000, emissive: c, emissiveIntensity: i })),
};

/* ---------- model helpers ---------- */
const TILE = 2.6; // world units covered by one kraft picture
export function planar(g, k = TILE, ox = 0, oy = 0) { const p = g.attributes.position, n = g.attributes.normal, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i)), X = p.getX(i), Y = p.getY(i), Z = p.getZ(i); const [a, b] = y > x && y > z ? [X, Z] : x > z ? [Z, Y] : [X, Y]; u[i * 2] = a / k + ox; u[i * 2 + 1] = b / k + oy; } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); return g; }
/* a box with soft corners */
export function rbox(w, h, d, r = .03, n = 2, k = TILE) { r = Math.min(r, w / 2, h / 2, d / 2); const N = 2 * n + 1, g = new THREE.BoxGeometry(1, 1, 1, N, N, N), p = g.attributes.position, m = g.attributes.normal, half = [w / 2, h / 2, d / 2], v = [0, 0, 0]; for (let i = 0; i < p.count; i++) { let L = 0; const q = [p.getX(i), p.getY(i), p.getZ(i)]; for (let a = 0; a < 3; a++) { const j = Math.round((q[a] + .5) * N), s = j <= n ? -1 : 1, t = s < 0 ? (n - j) / n : (j - n - 1) / n; q[a] = s * (half[a] - r); v[a] = s * t; L += t * t; } L = Math.sqrt(L) || 1; p.setXYZ(i, q[0] + v[0] / L * r, q[1] + v[1] / L * r, q[2] + v[2] / L * r); m.setXYZ(i, v[0] / L, v[1] / L, v[2] / L); } return planar(g, k); }
/* a sheet of corrugated board: brown on the faces, waves along the cut edges */
export function board(w, h, t = .06) { const g = new THREE.BoxGeometry(w, h, t), u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < 24; i++) { const f = i / 4 | 0, x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (f < 2) u.setXY(i, y / (8 * t), z / t + .5); else if (f < 4) u.setXY(i, x / (8 * t), z / t + .5); else u.setXY(i, x / TILE + .3, y / TILE + .2); } return g; }
const _o = new THREE.Object3D();
export const at = (p = [0, 0, 0], r = [0, 0, 0], s = 1) => { _o.position.set(...p); _o.rotation.set(...r); Array.isArray(s) ? _o.scale.set(...s) : _o.scale.setScalar(s); _o.updateMatrix(); return _o.matrix.clone(); };
export function join(list, extra = []) { let n = 0; const Q = list.map(([g, m]) => { const q = g.index ? g.toNonIndexed() : g.clone(); if (m) q.applyMatrix4(m); n += q.attributes.position.count; return q; }), o = new THREE.BufferGeometry(), put = (k, s) => { const a = new Float32Array(n * s); let i = 0; for (const q of Q) { if (q.attributes[k]) a.set(q.attributes[k].array, i); i += q.attributes.position.count * s; } o.setAttribute(k, new THREE.BufferAttribute(a, s)); }; put('position', 3); put('normal', 3); put('uv', 2); for (const [k, s] of extra) put(k, s); return o; }
/* A part is a few shapes joined into one mesh per material, made once and shared by every copy. */
const parts = {};
export function part(key, f) { let c = parts[key]; if (!c) { const B = new Map(); f((mat, geo, p, r, s) => { let L = B.get(mat); if (!L) B.set(mat, L = []); if (geo.groups && geo.groups.length && Array.isArray(mat)) throw 'split'; L.push([geo, at(p, r, s)]); }); c = parts[key] = [...B].map(([m, l]) => [join(l), m]); } const g = new THREE.Group(); for (const [a, m] of c) { const q = new THREE.Mesh(a, m); q.castShadow = !m.transparent || m.opacity > .5; q.receiveShadow = true; g.add(q); } return g; }
/* adds a board to a part: faces in one material and cut edges in another */
export function addBoard(add, w, h, t, p, r, face = kraft(), s) { const g = board(w, h, t).toNonIndexed(), cut = (a, b) => { const o = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv']) { const q = g.attributes[k], z = q.itemSize; o.setAttribute(k, new THREE.BufferAttribute(q.array.slice(a * z, b * z), z)); } return o; }; add(M.edge(), cut(0, 24), p, r, s); add(face, cut(24, 36), p, r, s); }
export const cyl = (a, b, h, n = 24, open = false) => new THREE.CylinderGeometry(a, b, h, n, 1, open), ball = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b), tor = (R, r, a = 10, b = 32, arc) => new THREE.TorusGeometry(R, r, a, b, arc), lathe = (pts, n = 32) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n), tube = (pts, r, n = 40, m = 8, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), closed), n, r, m, closed), slab = (pts, d, bev = 0) => { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: bev > 0, bevelSize: bev, bevelThickness: bev, bevelSegments: 2, curveSegments: 10 }); };
/* craft-shop eyes: a clear dome with a loose black disc */
export function googly(add, x, y, z, r = .08) { add(M.plastic(0xffffff), cyl(r, r, r * .3, 22), [x, y, z], [Math.PI / 2, 0, 0]); add(M.rubber(0x08080a), cyl(r * .56, r * .56, r * .1, 18), [x + r * .1, y - r * .24, z + r * .2], [Math.PI / 2, 0, 0]); add(M.clear(), new THREE.SphereGeometry(r, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), [x, y, z + r * .15], [Math.PI / 2, 0, 0], [1, .7, 1]); }

/* ---------- light and lens ---------- */
export function environment(renderer) { const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(new RoomEnvironment(), .035).texture; p.dispose(); return t; }
const FOCUS = { uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, near: { value: 1 }, far: { value: 200 }, focus: { value: 21 }, range: { value: 3 }, amount: { value: 1 }, px: { value: new THREE.Vector2(1, 1) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse,tDepth;uniform float near,far,focus,range,amount;uniform vec2 px;varying vec2 u;float z(vec2 q){float d=texture2D(tDepth,q).x;return near*far/(far-d*(far-near));}float coc(float d){return clamp((abs(d-focus)-range)/(d<focus?focus*.35:focus*1.1),0.,1.);}
  void main(){float d0=z(u),c0=coc(d0);vec4 s=texture2D(tDiffuse,u);if(amount<=0.){gl_FragColor=s;return;}vec3 a=s.rgb;float w=1.;float R=amount*11.;float t=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)*6.283;for(int i=1;i<30;i++){float f=float(i),r=sqrt(f/30.),g=f*2.39996+t*.1;vec2 q=u+vec2(cos(g),sin(g))*r*R*px;float d=z(q),c=coc(d);float k=d<d0-.6?c:c0;k=smoothstep(r-.12,r+.12,k);if(k>0.){a+=texture2D(tDiffuse,q).rgb*k;w+=k;}}gl_FragColor=vec4(a/w,s.a);}` };
export class Lens { constructor(K) { this.K = K; const w = innerWidth, h = innerHeight; this.ao = new GTAOPass(K.scene, K.camera, w, h); this.ao.updateGtaoMaterial({ radius: .55, distanceExponent: 1.4, thickness: 1.2, scale: 1.25, samples: 12 }); this.ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, rings: 2, samples: 12 }); this.ao.blendIntensity = .95; { const f = this.ao.render, S = K.scene; this.ao.render = function (...a) { const b = S.background, hid = []; S.background = null; S.traverseVisible(q => { if (q.isSprite || q.isPoints || q.userData.noAO) hid.push(q); }); for (const q of hid) q.visible = false; f.apply(this, a); for (const q of hid) q.visible = true; S.background = b; }; } this.focus = new ShaderPass(FOCUS); K.composer.insertPass(this.ao, 1); K.composer.insertPass(this.focus, 2); this.fit(); }
  fit() { const s = this.K.ratio, low = this.K.low; this.ao.enabled = !low; this.focus.enabled = !low; this.focus.uniforms.px.value.set(innerHeight * s / 720 / (innerWidth * s), innerHeight * s / 720 / (innerHeight * s)); this.focus.uniforms.tDepth.value = this.ao.normalRenderTarget ? this.ao.normalRenderTarget.depthTexture : this.ao.depthTexture; }
  tick(dist, amount) { const u = this.focus.uniforms, c = this.K.camera; u.near.value = c.near; u.far.value = c.far; u.focus.value = dist; u.amount.value = this.K.calm ? amount * .6 : amount; } }
export { rng };
