/* Plush Valley 4K: shared kit. Textures, materials, geometry builder and the instancing pool. Produced by Jack Orville Rose Jr. */
import * as THREE from 'three';
import { mergeGeometries } from '../vendor/addons/utils/BufferGeometryUtils.js';
export { THREE };
const base = new URL('../', import.meta.url).href;
export const url = p => base + p;
export const V3 = THREE.Vector3, TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, sstep = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const h2 = (x, y = 0, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const rng = seed => { let s = seed >>> 0 || 1; return (a = 0, b = 1) => { let t = s += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return a + (b - a) * (((t ^ t >>> 14) >>> 0) / 4294967296); }; };
export function vnoise(x, y, s = 0) { const xi = Math.floor(x), yi = Math.floor(y), f = x - xi, g = y - yi, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(h2(xi, yi, s), h2(xi + 1, yi, s), u), lerp(h2(xi, yi + 1, s), h2(xi + 1, yi + 1, s), u), v); }
export const fbm = (x, y, s = 0, o = 4) => { let a = .5, r = 0, t = 0; for (let i = 0; i < o; i++) { r += a * vnoise(x, y, s + i); t += a; a *= .5; x *= 2.03; y *= 2.03; } return r / t; };
const _c = new THREE.Color();
export const col = (c, k = 1, sat = 1) => { const q = new THREE.Color(c); if (sat !== 1) { const l = q.r * .3 + q.g * .59 + q.b * .11; q.setRGB(lerp(l, q.r, sat), lerp(l, q.g, sat), lerp(l, q.b, sat)); } return q.multiplyScalar(k); };

/* uniforms every material shares */
export const U = {
  uT: { value: 0 }, uWind: { value: .2 }, uSnow: { value: 0 }, uWet: { value: 0 }, uFade: { value: new THREE.Vector4(0, 0, 0, 0) }, uRes: { value: new THREE.Vector2(1, 1) },
  uNz: { value: null }, uSunDir: { value: new V3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 1, 1) }, uFall: { value: 0 }, uScene: { value: null }, uProj: { value: new THREE.Matrix4() }, uNight: { value: 0 }, uBend: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, -99, 0, 0)) }
};
export const Q = { tier: 'high', tex: 1024, aniso: 8, maxTex: 4096 };

/* ---------- textures ---------- */
const TX = {}; let pending = 0, done = 0; export const onProgress = { fn: null };
const tick = d => { pending += d > 0 ? 1 : 0; done += d < 0 ? 1 : 0; onProgress.fn && onProgress.fn(done, pending); };
const jobs = [];
async function bitmap(f, size) { const r = await fetch(url('tex/' + f)); if (!r.ok) throw new Error(f); const b = await r.blob(); const o = { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }; let i = await createImageBitmap(b, o); if (size && i.width > size) { const j = await createImageBitmap(i, Object.assign({ resizeWidth: size, resizeHeight: Math.round(size * i.height / i.width), resizeQuality: 'high' }, o)); i.close(); i = j; } return i; }
export function tx(f, o = {}) {
  const k = f + (o.srgb ? 's' : '') + (o.clamp ? 'c' : ''); if (TX[k]) return TX[k];
  const t = TX[k] = new THREE.Texture(); if (!o.clamp) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Q.aniso; if (o.srgb) t.colorSpace = THREE.SRGBColorSpace; t.flipY = false;
  tick(1); jobs.push(bitmap(f, o.size || Q.tex * (o.big || 1)).then(b => { t.image = b; t.needsUpdate = true; tick(-1); }).catch(e => { console.warn('texture', f, e); tick(-1); })); return t;
}
export const allLoaded = async () => { let n = -1; while (n !== jobs.length) { n = jobs.length; await Promise.all(jobs); } };
export const track = p => { tick(1); jobs.push(p.then(r => { tick(-1); return r; }, e => { console.warn(e); tick(-1); })); return p; };
export async function pixels(f, n) { const b = await bitmap(f, 0), c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(b, 0, 0, n, n); b.close(); return g.getImageData(0, 0, n, n).data; }

/* ---------- material patching: snow, rain, wear, see-through and wind ---------- */
export const NOISE = `uniform sampler2D uNz; uniform float uT,uWind,uSnow,uWet,uNight; uniform vec4 uFade; uniform vec2 uRes; uniform vec3 uSunDir,uSunCol;
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`;
export const FADE = `if(uFade.z>0.){vec2 sp=gl_FragCoord.xy/uRes*2.-1.;sp.x*=uRes.x/uRes.y;float fd=distance(sp,uFade.xy);if(vViewPosition.z<uFade.w&&fd<uFade.z){if(ign(gl_FragCoord.xy)>mix(.1,1.,smoothstep(uFade.z*.55,uFade.z,fd)))discard;}}`;
export function enh(m, o = {}) {
  o = Object.assign({ snow: 1, wet: 1, fade: 0, wear: .22, wind: 0, leaf: 0, trans: .5, sway: 1 }, o);
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = 'varying vec3 vW,vWN;uniform float uT,uWind;\n' + s.vertexShader.replace('#include <project_vertex>', `${o.wind ? `{vec3 w0=transformed;
#ifdef USE_INSTANCING
w0=(instanceMatrix*vec4(w0,1.)).xyz;
#endif
w0=(modelMatrix*vec4(w0,1.)).xyz;float wk=${o.wind.toFixed(3)}*(.35+uWind*1.6);${o.leaf ? 'float wh=max(0.,transformed.y-.5);' : 'float wh=max(0.,transformed.y);'}
transformed.x+=wk*wh*(sin(uT*1.3+w0.x*.6+w0.z*.4)*.05+sin(uT*3.1+w0.x*2.3+w0.y*3.)*.02+uWind*.05);transformed.z+=wk*wh*(cos(uT*1.1+w0.z*.7)*.035+sin(uT*3.7+w0.z*2.9)*.015);}` : ''}
#include <project_vertex>
{vec4 wq=vec4(transformed,1.);vec3 wn=objectNormal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;wn=mat3(instanceMatrix)*wn;
#endif
vW=(modelMatrix*wq).xyz;vWN=normalize(mat3(modelMatrix)*wn);}`);
    let f = 'varying vec3 vW,vWN;uniform float uFall;\n' + NOISE + s.fragmentShader;
    if (o.fade) f = f.replace('#include <clipping_planes_fragment>', FADE + '\n#include <clipping_planes_fragment>');
    if (o.leaf) f = f.replace('#include <color_fragment>', `{
#ifdef USE_COLOR
vec3 lt=vColor.rgb;
#else
vec3 lt=vec3(1.);
#endif
float lm=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(diffuseColor.rgb*lt,lt*(lm*2.6+.05),uFall);float ln=texture2D(uNz,vW.xz*.31+vW.y*.17).g;diffuseColor.rgb*=.72+.56*ln;}`)
      .replace('#include <normal_fragment_begin>', 'float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');
    else if (o.wear) f = f.replace('#include <color_fragment>', `#include <color_fragment>
{float wa=texture2D(uNz,vW.xz*.19+vW.y*.13).r,wb=texture2D(uNz,vec2(vW.x+vW.z,vW.y)*.53).g;diffuseColor.rgb*=1.+${o.wear.toFixed(3)}*((wa-.5)*1.8+(wb-.5)*1.4);}`);
    f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
${o.wet ? `if(uWet>.01){float wu=clamp(vWN.y*.6+.4,0.,1.)*uWet;diffuseColor.rgb*=mix(1.,.66,wu);roughnessFactor=mix(roughnessFactor,.22,wu*.8);}` : ''}
${o.snow ? `if(uSnow>.01){vec3 gn=normalize(${o.leaf ? 'vWN*vec3(1.,1.4,1.)' : 'vWN'});float sn=texture2D(uNz,vW.xz*.43).g*.6+texture2D(uNz,vW.xz*1.7).g*.4;float sa=uSnow*smoothstep(${o.leaf ? '-.45,.10' : '.42,.68'},gn.y+(sn-.5)*.9)*${o.snow.toFixed(2)};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.85,.93),sa);roughnessFactor=mix(roughnessFactor,.72,sa);${o.leaf ? '' : 'normal=normalize(mix(normal,(viewMatrix*vec4(gn,0.)).xyz,sa*.75));'}}` : ''}`);
    if (o.leaf) f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{vec3 vd=normalize(vViewPosition);vec3 ld=normalize((viewMatrix*vec4(uSunDir,0.)).xyz);float bk=clamp(dot(-vd,ld)*.5+.5,0.,1.);float tb=(pow(bk,2.)+pow(bk,6.)*2.2)*${o.trans.toFixed(2)};reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.15,1.05,.34)*uSunCol*tb*.16;}`);
    if (o.frag) f = o.frag(f); if (o.vert) s.vertexShader = o.vert(s.vertexShader); if (o.uni) Object.assign(s.uniforms, o.uni);
    s.fragmentShader = f;
  };
  const key = 'enh' + JSON.stringify([o.snow, o.wet, o.fade, o.wear, o.wind, o.leaf, o.trans, o.key || '']); m.customProgramCacheKey = () => key; return m;
}
const MT = {};
/* mat('stone', {uv, rough, metal, ns, color, fade}) — a photographed surface, tinted by vertex colour */
export function mat(name, o = {}) {
  const k = name + JSON.stringify(o); if (MT[k]) return MT[k];
  const p = { vertexColors: true, roughness: o.rough === undefined ? .85 : o.rough, metalness: o.metal || 0, envMapIntensity: o.env === undefined ? 1 : o.env };
  if (name && name !== 'plain') { p.map = tx(name + '_c.webp', { srgb: 1 }); p.normalMap = tx(name + '_n.webp'); const n = o.ns === undefined ? 1 : o.ns; p.normalScale = new THREE.Vector2(n, -n); }
  if (o.bump) { p.normalMap = tx(o.bump + '_n.webp'); p.normalScale = new THREE.Vector2(o.ns || .5, -(o.ns || .5)); }
  if (o.emissive !== undefined) { p.emissive = new THREE.Color(o.emissive); p.emissiveIntensity = o.ei || 1; }
  if (o.opacity !== undefined) { p.transparent = true; p.opacity = o.opacity; p.depthWrite = !!o.dw; } if (o.side) p.side = THREE.DoubleSide;
  const m = MT[k] = enh(new THREE.MeshStandardMaterial(p), { fade: o.fade === undefined ? 1 : o.fade, snow: o.snow === undefined ? 1 : o.snow, wet: o.wet === undefined ? 1 : o.wet, wear: o.wear === undefined ? .22 : o.wear, wind: o.wind || 0 }); m.userData.uv = o.uv || 2; m.userData.grain = o.grain || 0; m.name = name; return m;
}
export const M = {
  get stone() { return mat('stone', { uv: 2.6, ns: 1.3 }); }, get lime() { return mat('lime', { uv: 2.2 }); }, get shingle() { return mat('shingle', { uv: 2, ns: 1.4 }); }, get slate() { return mat('slate', { uv: 2.2, ns: 1.2 }); }, get tileroof() { return mat('tileroof', { uv: 1.7, ns: 1.6 }); },
  get plaster() { return mat('plaster', { uv: 2.4, ns: .9 }); }, get clap() { return mat('clap', { uv: 1.7, ns: 1.2 }); }, get batten() { return mat('batten', { uv: 1.6, ns: 1.2 }); }, get planks() { return mat('planks', { uv: 1.7, ns: 1.2 }); }, get deck() { return mat('deck', { uv: 1.5, grain: 1, ns: 1.2 }); },
  get oak() { return mat('oak', { uv: 1.3, grain: 1, rough: .6 }); }, get beam() { return mat('oak', { uv: 1.1, grain: 1, rough: .8, ns: 1.6 }); }, get walnut() { return mat('walnut', { uv: 1.2, grain: 1, rough: .5 }); }, get brick() { return mat('brick', { uv: 1.7, ns: 1.3 }); }, get terracotta() { return mat('terracotta', { uv: 2, rough: .6 }); },
  get linen() { return mat('linen', { uv: .6, ns: 1.2, rough: .95 }); }, get fabric() { return mat('fabric', { uv: .8, ns: 1, rough: .95 }); }, get bark() { return mat('bark', { uv: .9, ns: 1.6, fade: 1, rough: .95 }); }, get straw() { return mat('straw', { uv: .9, ns: 1.3, rough: .9 }); }, get moss() { return mat('moss', { uv: 1, ns: 1.2 }); }, get crust() { return mat('crust', { uv: .6, rough: .7 }); },
  get paint() { return mat('plain', { rough: .45, bump: 'plaster', ns: .25, uv: .8, wear: .12 }); }, get matte() { return mat('plain', { rough: .9, bump: 'linen', ns: .4, uv: .5, wear: .2 }); }, get gloss() { return mat('plain', { rough: .16, wear: .05 }); }, get skin() { return mat('plain', { rough: .42, wear: .25, bump: 'plaster', ns: .3, uv: .5 }); },
  get metal() { return mat('plain', { rough: .34, metal: 1, wear: .3, bump: 'plaster', ns: .2, uv: .8 }); }, get iron() { return mat('plain', { rough: .55, metal: .85, wear: .4, bump: 'plaster', ns: .5, uv: .5 }); },
  get glass() { return mat('plain', { rough: .05, opacity: .28, wear: 0, env: 1.6, snow: 0, side: 1 }); }, get water() { return mat('plain', { rough: .04, opacity: .82, wear: 0, env: 1.5, snow: 0, wet: 0, bump: 'water', ns: .25, uv: .8 }); }, get jelly() { return mat('plain', { rough: .08, opacity: .72, wear: 0, env: 1.5, snow: 0, dw: 1 }); },
  get leafy() { return mat('plain', { rough: .6, wear: .35, side: 1, wind: .6 }); }
};
/* glowing things: colour comes from vertices, brightness from the shared night value */
const GL = {}; export function glow(i = 1, night = 0) { const k = i + '|' + night; if (GL[k]) return GL[k]; const m = new THREE.MeshBasicMaterial({ vertexColors: true }); m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.fragmentShader = NOISE + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.rgb*=${i.toFixed(2)}${night ? `*mix(${night === 2 ? '.0' : '.35'},1.,smoothstep(.12,.4,uNight))` : ''};`); }; m.customProgramCacheKey = () => 'glow' + k; m.userData.uv = 1; m.toneMapped = false; return GL[k] = m; }

/* ---------- geometry builder ---------- */
function bevelBox(w, h, d, r) {
  r = Math.min(r, w * .49, h * .49, d * .49); const P = [], N = []; const X = w / 2, Y = h / 2, Z = d / 2; const quad = (a, b, c, e) => { const u = new V3().subVectors(b, a), v = new V3().subVectors(c, a), n = u.cross(v).normalize(); for (const q of [a, b, c, a, c, e]) { P.push(q.x, q.y, q.z); N.push(n.x, n.y, n.z); } };
  const tri = (a, b, c) => { const n = new V3().subVectors(b, a).cross(new V3().subVectors(c, a)).normalize(); for (const q of [a, b, c]) { P.push(q.x, q.y, q.z); N.push(n.x, n.y, n.z); } };
  const v = (x, y, z) => new V3(x, y, z), x = X - r, y = Y - r, z = Z - r;
  for (const s of [1, -1]) { // faces
    const f = (a, b, c, e) => s > 0 ? quad(a, b, c, e) : quad(e, c, b, a);
    f(v(-x, -y, s * Z), v(x, -y, s * Z), v(x, y, s * Z), v(-x, y, s * Z)); f(v(s * X, -y, z), v(s * X, -y, -z), v(s * X, y, -z), v(s * X, y, z)); f(v(-x, s * Y, z), v(x, s * Y, z), v(x, s * Y, -z), v(-x, s * Y, -z)); }
  if (r > 0) { for (const a of [1, -1]) for (const b of [1, -1]) { const F = (p, q, u, t) => a * b > 0 ? quad(p, q, u, t) : quad(t, u, q, p);
    F(v(-x, a * Y, b * z), v(-x, a * y, b * Z), v(x, a * y, b * Z), v(x, a * Y, b * z)); F(v(a * X, -y, b * z), v(a * X, y, b * z), v(a * x, y, b * Z), v(a * x, -y, b * Z)); F(v(a * x, b * Y, -z), v(a * x, b * Y, z), v(a * X, b * y, z), v(a * X, b * y, -z)); }
    for (const a of [1, -1]) for (const b of [1, -1]) for (const c of [1, -1]) { const p = v(a * X, b * y, c * z), q = v(a * x, b * Y, c * z), u = v(a * x, b * y, c * Z); a * b * c > 0 ? tri(p, q, u) : tri(u, q, p); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); return g;
}
/* box-projected UVs, in metres per repeat; grain runs along the longest side */
export function boxUV(g, s, grain = 0, off = 0, longAxis = -1) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)); let u, v, ua, va; if (ay >= ax && ay >= az) { u = x; v = z; ua = 0; va = 2; } else if (ax >= az) { u = z; v = -y; ua = 2; va = 1; } else { u = x; v = -y; ua = 0; va = 1; }
    if (grain && va === longAxis) { const t = u; u = v; v = t; } uv[i * 2] = u / s + off; uv[i * 2 + 1] = v / s + off * 1.7; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g;
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new V3(), _s = new V3();
let offc = 0;
export class B {
  constructor() { this.parts = new Map(); this.lights = []; }
  add(g, m, o = {}) {
    if (g.index) g = g.toNonIndexed(); else if (!o.own) g = g.clone(); offc = (offc + .37) % 7;
    if (!o.keepUV) { let la = -1; if (m.userData.grain) { g.computeBoundingBox(); const b = g.boundingBox, d = [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z]; la = d.indexOf(Math.max(...d)); } boxUV(g, (o.uv || m.userData.uv || 1), m.userData.grain, o.off === undefined ? offc : o.off, la); }
    const c = o.c === undefined ? _c.set(0xffffff) : _c.set(o.c); if (o.k) c.multiplyScalar(o.k); const n = g.attributes.position.count; if (!g.attributes.color || o.c !== undefined) { const a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
    for (const k in g.attributes) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
    _e.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ'); _q.setFromEuler(_e); const sc = o.s || 1; _s.set((o.sx || 1) * sc, (o.sy || 1) * sc, (o.sz || 1) * sc); _p.set(o.x || 0, o.y || 0, o.z || 0); _m.compose(_p, _q, _s); if (o.m) _m.premultiply(o.m); g.applyMatrix4(_m); if (_m.determinant() < 0) flip(g);
    if (!this.parts.has(m)) this.parts.set(m, []); this.parts.get(m).push(g); return this;
  }
  box(m, w, h, d, x = 0, y = 0, z = 0, o = {}) { return this.add(bevelBox(w, h, d, o.r === undefined ? Math.min(.02, w * .2, h * .2, d * .2) : o.r), m, Object.assign({ x, y: y + (o.mid ? 0 : h / 2), z, own: 1 }, o)); }
  cyl(m, rt, rb, h, x = 0, y = 0, z = 0, o = {}) { return this.add(new THREE.CylinderGeometry(rt, rb, h, o.seg || 16, o.hs || 1, !!o.open), m, Object.assign({ x, y: y + (o.mid ? 0 : h / 2), z }, o)); }
  sph(m, r, x = 0, y = 0, z = 0, o = {}) { return this.add(new THREE.SphereGeometry(r, o.seg || 18, Math.round((o.seg || 18) * .7), 0, TAU, 0, o.cut || Math.PI), m, Object.assign({ x, y, z }, o)); }
  tor(m, r, t, x = 0, y = 0, z = 0, o = {}) { return this.add(new THREE.TorusGeometry(r, t, o.ts || 8, o.seg || 24, o.arc || TAU), m, Object.assign({ x, y, z }, o)); }
  lathe(m, pts, x = 0, y = 0, z = 0, o = {}) { return this.add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), o.seg || 24), m, Object.assign({ x, y, z }, o)); }
  tube(m, pts, r, o = {}) { const c = new THREE.CatmullRomCurve3(pts.map(p => new V3(...p))); let g = new THREE.TubeGeometry(c, o.n || pts.length * 5, r, o.seg || 7, !!o.closed); if (o.taper) { const N = o.n || pts.length * 5, S = (o.seg || 7) + 1, P = g.attributes.position; for (let i = 0; i <= N; i++) { const q = c.getPointAt(Math.min(1, i / N)), k = lerp(1, o.taper, i / N); for (let j = 0; j < S; j++) { const a = i * S + j; P.setXYZ(a, q.x + (P.getX(a) - q.x) * k, q.y + (P.getY(a) - q.y) * k, q.z + (P.getZ(a) - q.z) * k); } } } return this.add(g, m, o); }
  ext(m, shape, d, o = {}) { const g = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: !!o.bevel, bevelSize: o.bevel || 0, bevelThickness: o.bevel || 0, bevelSegments: 2, curveSegments: o.cs || 12 }); return this.add(g, m, o); }
  poly(m, pts, d, o = {}) { const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); return this.ext(m, s, d, o); }
  join(b, o = {}) { for (const [m, gs] of b.parts) for (const g of gs) this.add(g, m, Object.assign({ keepUV: 1 }, o)); return this; }
  light(x, y, z, c = 0xffb060, i = 1, d = 5) { this.lights.push({ x, y, z, c, i, d }); return this; }
  proto(o = {}) { const parts = []; for (const [m, gs] of this.parts) { const g = gs.length > 1 ? mergeGeometries(gs) : gs[0]; g.computeBoundingSphere(); parts.push({ geo: g, mat: m }); } return new Proto(parts, Object.assign({ lights: this.lights }, o)); }
}
function flip(g) { for (const k in g.attributes) { const a = g.attributes[k], n = a.itemSize, r = a.array; for (let i = 0; i < a.count; i += 3) for (let j = 0; j < n; j++) { const t = r[(i + 1) * n + j]; r[(i + 1) * n + j] = r[(i + 2) * n + j]; r[(i + 2) * n + j] = t; } } }

/* ---------- immediate-mode instancing: put() each frame, end() uploads ---------- */
export class Proto { constructor(parts, o = {}) { this.parts = parts; this.o = o; this.lights = o.lights || []; this.n = 0; this.cap = 0; this.meshes = null; } }
const PR = new Map();
export const proto = (k, f) => { let p = PR.get(k); if (!p) { p = f(); if (p instanceof B) p = p.proto(); p.key = k; PR.set(k, p); } return p; };
export class Pool {
  constructor(scene) { this.scene = scene; this.live = new Set(); this.used = new Set(); }
  grow(p) {
    const cap = Math.max(8, p.cap * 2), old = p.attr; const a = new THREE.InstancedBufferAttribute(new Float32Array(cap * 16), 16), c = p.o.tint ? new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3) : null; a.setUsage(THREE.DynamicDrawUsage); if (old) a.array.set(old.array); if (c && p.cattr) c.array.set(p.cattr.array);
    if (p.meshes) for (const m of p.meshes) { this.scene.remove(m); m.dispose(); }
    p.meshes = p.parts.map(q => { const m = new THREE.InstancedMesh(q.geo, q.mat, 1); m.instanceMatrix = a; if (c) m.instanceColor = c; m.frustumCulled = false; m.castShadow = p.o.shadow !== false && !q.mat.transparent && !q.noShadow; m.receiveShadow = p.o.receive !== false; m.count = 0; if (q.mat.transparent) m.renderOrder = 3; if (p.o.order) m.renderOrder = p.o.order; if (p.o.layer) m.layers.set(p.o.layer); this.scene.add(m); return m; });
    p.attr = a; p.cattr = c; p.cap = cap;
  }
  begin() { for (const p of this.live) p.n = 0; this.used.clear(); }
  put(p, x, y, z, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0, c = null) {
    if (p.pool !== this) { p.pool = this; p.cap = 0; p.meshes = null; p.attr = null; p.cattr = null; p.n = 0; } if (!this.live.has(p)) this.live.add(p); if (p.n >= p.cap) this.grow(p);
    const o = p.n * 16, e = p.attr.array; if (rx === 0 && rz === 0) { const s = Math.sin(ry), k = Math.cos(ry); e[o] = k * sx; e[o + 1] = 0; e[o + 2] = -s * sx; e[o + 3] = 0; e[o + 4] = 0; e[o + 5] = sy; e[o + 6] = 0; e[o + 7] = 0; e[o + 8] = s * sz; e[o + 9] = 0; e[o + 10] = k * sz; e[o + 11] = 0; e[o + 12] = x; e[o + 13] = y; e[o + 14] = z; e[o + 15] = 1; }
    else { _e.set(rx, ry, rz, 'YXZ'); _q.setFromEuler(_e); _p.set(x, y, z); _s.set(sx, sy, sz); _m.compose(_p, _q, _s); _m.toArray(e, o); }
    if (p.cattr) { const a = p.cattr.array, i = p.n * 3; if (c) { a[i] = c.r; a[i + 1] = c.g; a[i + 2] = c.b; } else a[i] = a[i + 1] = a[i + 2] = 1; } p.n++;
  }
  putM(p, m) { this.put(p, 0, 0, 0); m.toArray(p.attr.array, (p.n - 1) * 16); }
  end() { for (const p of this.live) { const v = p.n > 0; if (v) { p.attr.needsUpdate = true; if (p.cattr) p.cattr.needsUpdate = true; } for (const m of p.meshes) { m.count = p.n; m.visible = v; } } }
}
/* a leaf-shaped blade: bent along its length, slightly folded down the middle */
export function leafGeo(len, wid, bend = .4, fold = .25, seg = 5, tip = 1.4) {
  const P = [], I = [], C = []; for (let i = 0; i <= seg; i++) { const t = i / seg, w = Math.pow(Math.sin(Math.PI * Math.min(.985, Math.pow(t, .75) * .94 + .06)), tip > 1 ? .8 : .5) * wid, y = Math.sin(t * bend * 1.6) / Math.max(.2, bend * 1.6) * len, z = (1 - Math.cos(t * bend * 1.6)) / Math.max(.2, bend * 1.6) * len; const f = w * fold; P.push(-w, y, z + f, 0, y, z, w, y, z + f); for (let k = 0; k < 3; k++) { const s = k === 1 ? .78 : 1; C.push(s, s, s); } }
  for (let i = 0; i < seg; i++) for (let k = 0; k < 2; k++) { const a = i * 3 + k; I.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
