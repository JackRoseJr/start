// Builds a room from its recipe: floor, walls, furniture, windows, lights, weather.
import { THREE, TAU, T, clamp, lerp, rng, hashS, noise3 } from './kit.js';
import * as PR from './props.js';
import { surf, plane, wallGeo, boxGeo, skyCard, liquid, tex, texReady, texFree, BOX, MEAN } from './surf.js';
const WZ0 = -3.42, WX0 = 7.0, WH0 = 3.3;
export const setExposure = ex => { PR.U.uEx.value = clamp(.42 / ex, .10, 1.5); };
export const TABLES = [[-3.48, -1.31], [3.48, -1.31], [-3.48, 1.31], [3.48, 1.31]];
/* key: colour, strength, direction | dome: top, middle, ground, strength | en: how much the room lights itself | aim: how bright the picture should be */
export const LIGHT = {
  day: { key: ['#fff0da', 3.3, -.5, 1, .62], dome: ['#eef4ff', '#d9dfe6', '#8d7c68', 1.0], en: 1.0, aim: 0.50 },
  morning: { key: ['#ffdfb4', 3.7, -.85, .95, .5], dome: ['#e2edff', '#e8dccb', '#8a7660', .95], en: 1.0, aim: 0.50 },
  golden: { key: ['#ffbf7d', 4.0, -1.0, .8, .45], dome: ['#bcd0f2', '#f0c79a', '#7a5a44', .8], en: 1.0, aim: 0.46 },
  sun: { key: ['#fff2dd', 4.6, -.55, 1, .45], dome: ['#8fbcf4', '#cfe2f6', '#8a8a6a', 1.0], en: 1.0, aim: 0.54 },
  noon: { key: ['#fff0d4', 5.0, -.35, 1, .4], dome: ['#86b6f0', '#e8dcc0', '#b09a70', 1.0], en: 1.0, aim: 0.56 },
  overcast: { key: ['#e8eef6', 2.2, -.4, 1, .5], dome: ['#c8d2de', '#b4bcc6', '#6a6a66', 1.0], en: 1.0, aim: 0.45 },
  cosy: { key: ['#ffd2a0', 2.6, -.35, 1, .55], dome: ['#5a5f86', '#7a6a62', '#4a3a30', .62], en: 1.05, aim: .455 },
  night: { key: ['#b4c8ff', 2.0, -.6, 1, .35], dome: ['#26365f', '#2c3558', '#1c1c26', .7], en: 1.0, aim: .36 },
  spooky: { key: ['#c0b2ee', 1.8, .55, 1, .35], dome: ['#2e2848', '#38304e', '#1c1824', .75], en: 1.0, aim: .35 },
  candle: { key: ['#ffc890', 2.0, -.3, 1, .5], dome: ['#3a2c34', '#4c3830', '#2a1d18', .7], en: 1.1, aim: .38 },
  neon: { key: ['#a8aef0', 1.6, -.4, 1, .5], dome: ['#241c48', '#2e2350', '#141022', .8], en: 1.1, aim: .36 },
  clean: { key: ['#f6f9ff', 2.9, -.4, 1, .6], dome: ['#f4f8ff', '#dfe6ee', '#8f959e', 1.0], en: 1.0, aim: 0.50 },
  cold: { key: ['#e2efff', 3.0, -.5, 1, .55], dome: ['#d6e8fa', '#c2d8ec', '#8aa0b4', 1.0], en: 1.0, aim: 0.53 },
  sea: { key: ['#c4f0ff', 3.0, -.2, 1, .35], dome: ['#4ab4c8', '#1f6f8c', '#1a4652', 1.0], en: 1.0, aim: .45 },
  lava: { key: ['#ffc09a', 1.9, -.45, 1, .5], dome: ['#3a1c1c', '#5a2818', '#6a2008', .8], en: 1.1, aim: .36 },
  show: { key: ['#ffe2b8', 2.8, -.3, 1, .6], dome: ['#4a3a40', '#5c4840', '#3a2820', .8], en: 1.05, aim: .44 },
  space: { key: ['#eef3ff', 3.2, -.7, .9, .4], dome: ['#2a3044', '#8d99b0', '#4a5060', .8], en: 1.0, aim: .44 }
};
const TOP = { stove: .915, stovesteel: .915, steeltable: .905, shjars: .6 };
const isWin = k => /^(win|roundwin|porthole|ovalwin)/.test(k);
const rotM = (x, y, z, r, s = 1, sy = s) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r), new THREE.Vector3(s, sy, s));
// 'name*3#ff0000^top/also' -> { k, n, dye, top, also }
function tok(s) { const m = /^([A-Za-z_0-9]+)(?:\*(\d+))?(?:(#+[0-9a-f]{6}))?(.*)$/.exec(s); if (!m) throw new Error('bad token ' + s); const o = { k: m[1], n: +(m[2] || 1), top: null, also: null, dye: null, at: null }; if (m[3]) { const h = '#' + m[3].replace(/#/g, ''); o.dye = m[3].startsWith('##') ? { '*': h } : { paint: h, gloss: h }; } let r = m[4]; const g = (c, f) => { const q = new RegExp('\\' + c + '([^/^@]+)').exec(r); if (q) f(q[1]); }; g('^', v => { if (v !== '-') o.top = v; }); g('/', v => o.also = v); g('@', v => o.at = v.split(',').map(Number)); return o; }
const words = s => s ? s.trim().split(/\s+/) : [];
export function namesIn(d) { const N = new Set(); const add = t => { if (t[0] === '_') return; const o = tok(t); N.add(o.k); if (o.top) N.add(o.top); if (o.also) N.add(o.also); }; for (const k of ['B', 'L', 'R', 'W', 'H', 'P', 'S']) words(d[k]).forEach(add); for (const m of d.move || []) N.add(m.k); if (d.t) { N.add('i_' + d.t); N.add('t_' + d.t); } words(d.top || 'chop mixbowl').forEach(k => k !== '-' && N.add(k)); return [...N]; }
export class World {
  constructor(scene) {
    this.scene = scene; this.g = null; this.key = new THREE.DirectionalLight('#fff', 1); this.key.castShadow = true; this.dyn = new THREE.DirectionalLight('#000', 1e-4); this.dyn.castShadow = true;
    for (const [L, s] of [[this.key, 4096], [this.dyn, 2048]]) { L.shadow.mapSize.set(s, s); L.shadow.autoUpdate = false; L.shadow.bias = -.0006; L.shadow.normalBias = .012; scene.add(L, L.target); }
    this.pts = [0, 1, 2].map(() => { const p = new THREE.PointLight('#fff', 0, 9, 1.8); scene.add(p); return p; }); this.sway = []; this.live = [];
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, c: { value: new THREE.Color() }, s: { value: 1 }, k: { value: new THREE.Vector3(0, 1, 0) }, kc: { value: new THREE.Color() }, ind: { value: 0 } }, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 d;uniform vec3 a,b,c,k,kc;uniform float s,ind;void main(){vec3 n=normalize(d);vec3 q=n.y>0.?mix(b,a,pow(n.y,.55)):mix(b,c,pow(-n.y,.4));q*=s;q+=kc*(pow(max(0.,dot(n,k)),ind>.5?22.:160.)*(ind>.5?1.6:9.));if(ind>.5&&n.y>.35){vec2 p=n.xz/n.y;vec2 g=abs(p-vec2(.75,-.3));q+=mix(a,vec3(1.),.4)*s*5.*smoothstep(.42,.36,g.x)*smoothstep(.16,.12,g.y);g=abs(p-vec2(-.9,.5));q+=mix(a,vec3(1.),.4)*s*4.*smoothstep(.16,.12,g.x)*smoothstep(.40,.34,g.y);}gl_FragColor=vec4(q,1.);}` })); scene.add(this.dome); this.dome.frustumCulled = false;
  }
  async load(def) { await Promise.all([PR.need(namesIn(def)), PR.U.pC.value ? 0 : PR.loadSheet()]); }
  clear() { if (!this.g) return; this.g.traverse(o => { if (o.isMesh || o.isPoints) { if (!o.userData.keep) o.geometry.dispose(); if (o.material.userData && o.material.userData.U) o.material.dispose(); } }); this.g.removeFromParent(); this.g = null; this.live = []; }
  build(def, th, key) {
    this.clear(); this.def = def; const WH = def.wh || WH0; this.th = th; const G = this.g = new THREE.Group(), R = rng(hashS(key)), B = new PR.Batch(), B2 = new PR.Batch(), B3 = new PR.Batch(), out = !def.w, L = this.L = { ...LIGHT[typeof def.lt === 'string' ? def.lt : def.lt?.[0] || 'day'], ...(Array.isArray(def.lt) ? def.lt[1] : {}) }; this.scene.add(G); this.live = [];
    const SZ = k => PR.size(k), mesh = (g, m, c, r = true) => { const x = new THREE.Mesh(g, m); x.castShadow = !!c; x.receiveShadow = r; G.add(x); return x; };
    let to = B; const put = (o, x, y, z, r, s = 1, uo) => { const dye = o.dye || (def.dye && /^(cab|i_|t_|show|booth|stall|chair|bench|door|win|bath|console)/.test(o.k) ? def.dye : null); to.add(o.k, rotM(x, y, z, r, s), { dye, uo: uo ?? R() * 3 }); };
    /* ----- floor ----- */
    const fo = { floor: 1, ...def.f }; for (const c of ['a', 'b']) if (fo[c] === undefined && fo.k !== 1 && fo.p) fo[c] = th[c]; if (!fo.p && fo.k !== undefined && fo.k < 1 && !fo.a) fo.a = /oak|herring|planks/.test(fo.t) ? '#' + new THREE.Color(th.a).lerp(new THREE.Color('#b26d34'), .62).getHexString() : th.a;
    if (def.sun) { fo.sunC = L.key[0]; fo.sun = [0, 1, 2].map(i => { const s = def.sun[i]; return s ? new THREE.Vector4(...s) : new THREE.Vector4(); }); }
    BOX.on.value = out ? 0 : 1; const gy = def.gy ?? -.06; this.floorM = surf(fo); if (def.sun) this.floorM.userData.U.uSunC.value.multiplyScalar(def.sunK ?? 2.2);
    if (!out && !def.slab) this.floor = mesh(plane(WX0 * 2 + 14, 11.6, 0, WZ0 + 5.8), this.floorM);
    else if (def.gy === 0) { this.floorM.dispose(); this.floor = null; } else { const [sw, sd] = def.slab || [12.3, 5.75], sh = Math.max(.05, -gy); this.floor = mesh(plane(sw, sd, 0, .02), this.floorM); const e = boxGeo(sw, sh, sd); e.translate(0, -sh / 2 - .002, .02); const em = def.edge ? surf({ ...def.edge }) : this.floorM; mesh(e, em, true); }
    if (def.g) { const m = mesh(plane(60, 40, 0, -6), surf({ floor: 1, ...def.g })); m.position.y = gy; this.ground = m; if (!this.floor) { this.floor = m; this.floorM = m.material; } }
    if (def.pool) { const q = def.pool, k = typeof q === 'string' ? q : q[0], m = mesh(plane(60, 44, 0, -6, 1), liquid(k)); m.position.y = Array.isArray(q) ? q[1] : gy; this.pool = m; }
    /* ----- walls ----- */
    if (!out) { const w = { ...def.w }; if (w.a === undefined && w.k !== 1) { w.a = th.wall; w.b = th.wall2; } const m = surf(w), g = boxGeo(WX0 * 2 + .4, WH, .2); g.translate(0, WH / 2, 0); for (let i = 0, u = g.attributes.uv; i < u.count; i++) u.setY(i, u.getY(i) + WH / 2); const b = mesh(g, m, false); b.position.z = WZ0 - .1;
      const sd = boxGeo(.2, WH, 9.4, 4.1); sd.translate(0, WH / 2, 0); for (let i = 0, u = sd.attributes.uv; i < u.count; i++) u.setY(i, u.getY(i) + WH / 2); for (const s of [-1, 1]) { const q = mesh(sd, m, false); q.position.set(s * (WX0 + .1), 0, WZ0 + 4.7); }
      if (def.wa !== 0) { const wa = def.wa || {}, h = wa.h || .12, tm = surf({ t: 'plaster', p: 'plain', a: def.trim || '#efe6d6', r: .42, n: .3, dirt: .06, ...wa }), bh = boxGeo(WX0 * 2, h, .05), sh = boxGeo(.05, h, 9.3); const p = (g, x, y, z) => { mesh(g, tm).position.set(x, y, z); }; p(bh, 0, h / 2, WZ0 + .025); p(sh, -WX0 + .025, h / 2, WZ0 + 4.65); p(sh, WX0 - .025, h / 2, WZ0 + 4.65); const ch = boxGeo(WX0 * 2, .1, .09), cs = boxGeo(.09, .1, 9.3); if (h < .5) { p(ch, 0, WH - .05, WZ0 + .045); p(cs, -WX0 + .045, WH - .05, WZ0 + 4.65); p(cs, WX0 - .045, WH - .05, WZ0 + 4.65); } else { const rb = boxGeo(WX0 * 2, .05, .08), rs = boxGeo(.08, .05, 9.3); p(rb, 0, h + .02, WZ0 + .04); p(rs, -WX0 + .04, h + .02, WZ0 + 4.65); p(rs, WX0 - .04, h + .02, WZ0 + 4.65); } } }
    /* ----- rows of furniture ----- */
    const taken = [];
    const row = (str, len, place) => { const it = [], T0 = words(str); let sum = 0, flex = 0; for (const t of T0) { if (t[0] === '_') { const v = parseFloat(t.slice(1)); if (v) { it.push({ gap: v }); sum += v; } else { it.push({ gap: 0, fx: 1 }); flex++; } } else { const o = tok(t); for (let i = 0; i < o.n; i++) { const w = SZ(o.k)[0]; it.push({ o, w }); sum += w; } } }
      const sc = sum > len ? len / sum : 1, ex = flex ? Math.max(0, len - sum) / flex : 0; let x = flex ? -len / 2 : -sum * sc / 2; for (const i of it) { if (i.o) { place(i.o, x + i.w * sc / 2, sc); x += i.w * sc; } else x += i.gap * sc + (i.fx ? ex : 0); } };
    const three = (o, x, y, z, r, sc) => { put(o, x, y, z, r, sc); if (o.also) put({ k: o.also }, x, y, z, r, sc); if (o.top) { const h = (TOP[o.k] || SZ(o.k)[1]) * sc; put({ k: o.top }, x + (R() - .5) * .06, y + h, z, r + (R() - .5) * .3, 1); } };
    const by = k => { const d = PR.ext(k); return d; }; const zb = def.zb ?? 0;
    row(def.B, def.bw || 13.4, (o, x, sc) => three(o, x, def.by || (out ? gy : 0), WZ0 + .04 + zb - PR.ext(o.k).lo[2] * sc, 0, sc));
    const side = (str, sg) => { let z = WZ0 + .75; for (const t of words(str)) { if (t[0] === '_') continue; const o = tok(t); for (let i = 0; i < o.n; i++) { const w = SZ(o.k)[0]; if (z + w > 1.6) return; three(o, sg * (WX0 - .04 + PR.ext(o.k).lo[2] + (out ? .75 : 0)), out ? gy : 0, z + w / 2, -sg * Math.PI / 2, 1); if (out) taken.push([sg * (WX0 + .3), z + w / 2, w * .5]); z += w + .04; } } };
    side(def.L, -1); side(def.R, 1);
    /* ----- on the wall, hanging, and anywhere ----- */
    const card = (k, x, y, z, r, s) => { const [w, h] = SZ(k), rd = /round|port|oval/.test(k), g = rd ? new THREE.CircleGeometry(.5, 40) : new THREE.PlaneGeometry(1, 1), m = mesh(g, skyCard(def.sky || 'day'), 0, false); m.scale.set(w * s * (rd ? .8 : .94), h * s * (rd ? .8 : .94), 1); const n = new THREE.Vector3(Math.sin(r), 0, Math.cos(r)); m.position.set(x, y, z).addScaledVector(n, .0); m.rotation.y = r; };
    for (const t of words(def.W)) { const o = tok(t), [x, y, s = 1, side = 0, r = 0] = o.at; const d = PR.ext(o.k), dp = .02 - d.lo[2] * s; if (side) { to = B2; const X = side < 0 ? -WX0 + dp : WX0 - dp, rr = side < 0 ? Math.PI / 2 : -Math.PI / 2; put(o, X, y, x, rr, s); if (isWin(o.k)) card(o.k, side < 0 ? -WX0 + .015 : WX0 - .015, y + (d.lo[1] + d.hi[1]) / 2 * s, x, rr, s); to = B; } else { put(o, x, y, WZ0 + dp, 0, s); if (isWin(o.k)) card(o.k, x, y + (d.lo[1] + d.hi[1]) / 2 * s, WZ0 + .015, 0, s); } }
    for (const t of words(def.H)) { const o = tok(t), [x, z = -2.3, y = 2.35, s = 1, r = 0] = o.at; put(o, x, y, z, r * Math.PI / 180, s); }
    for (const t of words(def.P)) { const o = tok(t), [x, z, r = 0, s = 1, y = 0] = o.at; three(o, x, y, z, r * Math.PI / 180, s); }
    /* ----- nature, thrown about where nobody plays ----- */
    for (const t of words(def.P)) { const o = tok(t), [x, z, r = 0, s = 1] = o.at, q = SZ(o.k); taken.push([x, z, Math.max(q[0], q[2]) * s * .5]); }
    if (out) { const mark = (o, x, z) => { const q = SZ(o.k); taken.push([x, z, Math.max(q[0], q[2]) * .55]); }; row(def.B, def.bw || 13.4, (o, x) => mark(o, x, WZ0 + .4 + zb)); }
    for (const t of words(def.S)) { const o = tok(t), q = SZ(o.k), small = q[0] < .9 && q[1] < .75, r0 = Math.max(q[0], q[2]) * (small ? .5 : .40); let n = o.n; for (let tr = 0; tr < o.n * 30 && n; tr++) { const s = lerp(.82, 1.22, R()); const rr = r0 * s; let x, z; const a = R(); if (a < .6) { x = lerp(-11, 11, R()); z = lerp(-9.5, -3.0 - rr * (small ? .6 : 1.1), Math.sqrt(R())); } else if (a < .92) { x = (R() < .5 ? -1 : 1) * lerp(6.5 + rr * (small ? .5 : 1), 11.5, R()); z = lerp(-3.4, 3.2, R()); } else { if (q[1] > .7) continue; x = lerp(-9, 9, R()); z = lerp(3.15 + rr, 4.6, R()); }
        if (taken.some(p => Math.hypot(p[0] - x, p[1] - z) < (p[2] + rr) * (small ? .8 : .92))) continue; if (!small) taken.push([x, z, rr]); else if (R() < .6) taken.push([x, z, rr * .5]); put(o, x, gy - .01, z, /^(stall|tent|tomb|fence|ruralfence|hedge|ironfence)/.test(o.k) ? (R() - .5) * .5 : R() * TAU, s); n--; } }
    /* ----- the island and four tables ----- */
    const tp = words(def.top || 'chop mixbowl'); if (def.t) { to = B3; put({ k: 'i_' + def.t }, 0, 0, 0, 0); TABLES.forEach(([x, z]) => put({ k: 't_' + def.t }, x, 0, z, 0)); const h = .553; const dc = (k, x, z, r) => { if (!k || k === '-') return; const q = SZ(k), s = Math.min(1, .40 / q[1], .50 / q[0], .42 / q[2]); put({ k }, x, h, z, r, s); }; dc(tp[0], -.42, .02, .1); dc(tp[1], .46, .03, .4); if (tp[2]) dc(tp[2], .06, -.05, 0); to = B; }
    this.tris = B.tris + B2.tris + B3.tris; this.obst = B3.build(); G.add(this.obst); const S = B.build(); { const s2 = B2.build(); s2.traverse(m => { m.castShadow = false; m.userData.nc = 1; }); G.add(s2); } for (const m of S.children) { m.userData.stat = 1; } G.add(S); this.stat = S;
    /* ----- things that move ----- */
    for (const m of def.move || []) { const o = PR.make(m.k, m.dye ? { dye: m.dye } : {}); o.traverse(q => q.userData.keep = 1); o.position.set(...m.at); o.scale.setScalar(m.s || 1); o.rotation.y = (m.r || 0) * Math.PI / 180; const w = new THREE.Group(); w.add(o); G.add(w); this.live.push({ o, m }); }
    /* ----- light ----- */
    const [kc, ki, kx, ky, kz] = L.key; const kd = new THREE.Vector3(kx, ky, kz).normalize(); this.kd = kd; for (const [q, e] of [[this.key, out ? [9.5, 7.6] : [8.2, 6.4]], [this.dyn, [7.4, 5.2]]]) { q.position.copy(kd).multiplyScalar(14).add(q === this.key ? new THREE.Vector3(0, 0, -1.4) : new THREE.Vector3(0, .3, 0)); q.target.position.set(0, q === this.key ? 0 : .3, q === this.key ? -1.4 : 0); q.target.updateMatrixWorld(); const c = q.shadow.camera; c.left = -e[0]; c.right = e[0]; c.top = e[1]; c.bottom = -e[1]; c.near = 2; c.far = 26; c.updateProjectionMatrix(); } this.key.color.set(kc); this.key.intensity = ki; this.keyI = ki; this.dyn.color.set('#000000'); this.dyn.intensity = 1e-4;
    this.pts.forEach((p, i) => { const q = (def.pts || [])[i]; if (q) { p.position.set(q[0], q[1], q[2]); p.color.set(q[3]); p.intensity = p.userData.i = q[4]; p.distance = q[5] || 8; p.userData.fl = q[6] || 0; } else { p.intensity = p.userData.i = 0; p.userData.fl = 0; } });
    const du = this.dome.material.uniforms, D = L.dome; du.a.value.set(D[0]); du.b.value.set(D[1]); du.c.value.set(D[2]); const ds = this.ds = D[3] * (def.sky2 || (out ? .36 : .42)); du.s.value = ds; du.k.value.copy(kd); du.kc.value.set(kc).multiplyScalar(ki * .5); du.ind.value = out ? 0 : 1; const fg = def.fog || (out ? [D[1], 16, 44] : null); this.scene.fog = fg ? new THREE.Fog(new THREE.Color(fg[0]).multiplyScalar(ds * (fg[3] ?? 1.1)), fg[1], fg[2]) : null; this.scene.background = null;
    this.weather(def.fx); return this;
  }
  // light the room by the room itself
  capture(R) {
    const S = this.scene; if (!this.pm) { this.pm = new THREE.PMREMGenerator(R); this.cr = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: false }); this.cc = new THREE.CubeCamera(.15, 90, this.cr); }
    for (const m of [...this.stat.children, ...this.obst.children]) m.castShadow = m.name !== 'glass' && m.name !== 'emit' && m.name !== 'water'; this.dynShow(false); const sh = R.shadowMap; this.key.shadow.needsUpdate = true; sh.needsUpdate = true; const keepT = R.getRenderTarget();
    const fog = S.fog; S.fog = null; this.cc.position.set(0, this.def.w ? 1.25 : 1.6, .3); BOX.pos.value.copy(this.cc.position); const box = BOX.on.value; BOX.on.value = 0; const D = this.dome.material.uniforms.kc.value.clone(); const old = this.env;
    const f = new THREE.Scene(); this.dome.removeFromParent(); f.add(this.dome); const e0 = this.pm.fromScene(f, .02); S.add(this.dome); S.environment = e0.texture; S.environmentIntensity = this.def.w ? .55 : .9; if (this.def.w) this.dome.material.uniforms.kc.value.multiplyScalar(.25);
    for (let i = 0; i < 2; i++) { this.cc.update(R, S); const e = this.pm.fromCubemap(this.cr.texture); if (i) { this.env = e; } else { S.environment = e.texture; S.environmentIntensity = 1; this.e1 = e; } }
    this.e1.dispose(); e0.dispose(); S.environment = this.env.texture; S.environmentIntensity = this.L.en * (this.def.en || 1); this.enI = S.environmentIntensity; if (old) old.dispose(); this.dome.material.uniforms.kc.value.copy(D); BOX.on.value = box; S.fog = fog; this.dynShow(true); for (const m of [...this.stat.children, ...this.obst.children]) m.castShadow = false; this.g.children.forEach(m => { if (m.isMesh) m.castShadow = false; }); R.setRenderTarget(keepT); sh.needsUpdate = false;
  }
  dynShow(v) { if (this.onDyn) this.onDyn(v); }
  /* ----- air ----- */
  weather(fx) {
    if (this.air) { this.air = null; } if (!fx) return; const list = Array.isArray(fx) ? fx : [fx]; this.air = [];
    const K = { dust: [90, 0, '#ffe9c0', .012, .5], snow: [900, 1, '#ffffff', .030, .9], blizzard: [2600, 2, '#ffffff', .034, .9], rain: [1500, 3, '#a8c0d8', .016, .35], ember: [170, 4, '#ff8a2a', .022, 1], firefly: [46, 5, '#d8ff7a', .034, 1], bubble: [90, 6, '#e0f6ff', .055, .55], petal: [120, 7, '#ffd0de', .038, .95], leaf: [70, 7, '#e08a30', .050, .95], star: [70, 5, '#ffe6a0', .026, 1], conf: [240, 8, '#ffffff', .036, 1], spore: [90, 5, '#8affc8', .030, 1], steam: [16, 9, '#ffffff', .8, .05], fog: [18, 9, '#b8c0e0', 1.7, .085], smog: [18, 9, '#8ab07a', 1.6, .085], smoke: [16, 9, '#5a4a48', 1.7, .11] };
    for (const f of list) { const [n, k, c, sz, al] = K[f], g = new THREE.BufferGeometry(), R = rng(7 + k), p = new Float32Array(n * 3), q = new Float32Array(n * 4); for (let i = 0; i < n; i++) { p[i * 3] = lerp(-9, 9, R()); p[i * 3 + 1] = lerp(0, 5, R()); p[i * 3 + 2] = lerp(-5.5, 4.5, R()); for (let j = 0; j < 4; j++) q[i * 4 + j] = R(); } g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('q', new THREE.BufferAttribute(q, 4)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 30);
      const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: k === 4 || k === 5 ? THREE.AdditiveBlending : THREE.NormalBlending, defines: { K: k }, uniforms: { tT: T, c: { value: new THREE.Color(c) }, s: { value: sz }, a: { value: al }, hp: { value: 1000 }, lit: { value: 1 } }, vertexShader: `attribute vec4 q;uniform float tT,s,hp;varying vec4 v;varying float vl;
void main(){vec3 p=position;float t=tT;vl=1.;float z=s*(.6+.8*q.y);
#if K==0
p+=vec3(sin(t*.13+q.x*40.),sin(t*.17+q.y*30.),cos(t*.11+q.z*50.))*.7;p.y=mod(p.y+t*.02*q.w,3.2);vl=.4+.6*sin(t*.6+q.w*40.);
#elif K==1
p.y=5.-mod(5.-p.y+t*(.55+.4*q.x),5.);p.x+=sin(t*.7+q.y*20.)*.35+t*.0;p.z+=cos(t*.5+q.z*20.)*.3;
#elif K==2
p.y=5.-mod(5.-p.y+t*(1.6+1.2*q.x),5.);p.x=mod(p.x+9.+t*(4.5+3.*q.y),18.)-9.;p.z+=sin(t*1.2+q.z*20.)*.4;
#elif K==3
p.y=5.-mod(5.-p.y+t*(9.+3.*q.x),5.);p.x+=-(5.-p.y)*.16;
#elif K==4
p.y=mod(p.y+t*(.5+.9*q.x),4.);p.x+=sin(t*1.1+q.y*30.)*.4;p.z+=cos(t*.9+q.z*30.)*.3;vl=(1.-p.y/4.)*(.55+.45*sin(t*9.+q.w*50.));
#elif K==5
p.y=.3+2.*q.y;p+=vec3(sin(t*.4+q.x*40.),sin(t*.7+q.y*30.)*.4,cos(t*.35+q.z*50.))*.9;vl=pow(max(0.,sin(t*(1.+q.x)+q.w*40.)),2.);
#elif K==6
p.y=mod(p.y+t*(.35+.5*q.x),4.6);p.x+=sin(t*1.6+q.y*30.)*.12;z*=.4+q.z;
#elif K==7
p.y=5.-mod(5.-p.y+t*(.35+.25*q.x),5.);p.x+=sin(t*.9+q.y*20.)*.6;p.z+=cos(t*.7+q.z*20.)*.5;
#elif K==8
p.y=5.-mod(5.-p.y+t*(.6+.5*q.x),5.);p.x+=sin(t*1.9+q.y*20.)*.3;
#elif K==9
p.y=.10+.35*q.y;p.x=mod(p.x+9.+t*(.10+.12*q.x),18.)-9.;p.z=-3.1-3.4*q.z*q.z;
#endif
v=q;vec4 e=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;gl_PointSize=z*hp*projectionMatrix[1][1]/-e.z;
#if K==9
vl=smoothstep(8.6,6.,abs(p.x));gl_PointSize=min(gl_PointSize,900.);
#endif
}`, fragmentShader: `uniform vec3 c;uniform float a,tT,lit;varying vec4 v;varying float vl;void main(){vec2 p=gl_PointCoord-.5;float r=length(p),k=0.;vec3 o=c*lit;
#if K==3
k=smoothstep(.09,.0,abs(p.x-p.y*.16));
#elif K==6
k=smoothstep(.5,.46,r)*(.12+.9*smoothstep(.30,.48,r))+smoothstep(.10,.03,length(p+vec2(.16,.18)));o*=1.4;
#elif K==7
float w=tT*(1.+v.x)+v.y*30.;vec2 d=mat2(cos(w),sin(w),-sin(w),cos(w))*p;d.y*=1.7+sin(w*1.3)*.7;k=smoothstep(.40,.34,length(d*vec2(1.,1.3)));o*=.75+.5*v.w;
#elif K==8
float w=tT*(3.+4.*v.x)+v.y*30.;vec2 d=mat2(cos(w*.4),sin(w*.4),-sin(w*.4),cos(w*.4))*p;d.y/=max(.12,abs(cos(w)));k=step(abs(d.x),.36)*step(abs(d.y),.24);o=(.5+.5*cos(6.2832*(v.w+vec3(0.,.33,.67))))*1.3*lit;
#elif K==4||K==5
k=smoothstep(.5,0.,r);k*=k;o*=4.;
#elif K==9
k=smoothstep(.5,.0,r);
#else
k=smoothstep(.5,.15,r);
#endif
gl_FragColor=vec4(o,k*a*clamp(vl,0.,1.));}` }); const P = new THREE.Points(g, m); P.renderOrder = 8; P.userData.keep = 0; this.g.add(P); this.air.push(m); m.uniforms.lit.value = k === 4 || k === 5 ? 1 : clamp(this.keyI * .45 + .25, .3, 2.0); }
  }
  update(dt, ph) {
    const t = T.value; for (const p of this.pts) if (p.userData.fl) p.intensity = p.userData.i * (1 + p.userData.fl * (Math.sin(t * 11 + p.position.x) * .35 + Math.sin(t * 23.7 + p.position.z) * .3 + Math.sin(t * 5.3) * .35)); if (this.air) for (const m of this.air) m.uniforms.hp.value = ph * .5;
    for (const { o, m } of this.live) { const a = m.a || {}; if (a.rx) o.rotation.x += a.rx * dt; if (a.ry) o.rotation.y += a.ry * dt; if (a.rz) o.rotation.z += a.rz * dt; if (a.bob) o.position.y = m.at[1] + Math.sin(t * (a.bf || 1) + m.at[0]) * a.bob; if (a.sw) o.rotation.z = Math.sin(t * (a.sf || 1) + m.at[0]) * a.sw; }
  }
}

// where the camera stands so the floor sits between the clock at the top and the fighter cards at the bottom
export const PITCH = 41 * Math.PI / 180, FOV = 25;
export function frameCam(cam, aspect, o = {}) {
  cam.fov = FOV; cam.aspect = aspect; const h = Math.tan(FOV * Math.PI / 360), p = o.pitch || PITCH, sp = Math.sin(p), cp = Math.cos(p), a = Math.min(aspect, 1.7778), D0 = 6.02 / (h * a) + 2.75 * Math.cos(PITCH), f = o.zoom || 1, D = D0 / f, foc = o.foc || 0, bot = -.765;
  // slide along the floor until the front edge meets the line above the cards
  let tz = 0; for (let i = 0; i < 12; i++) { const dz = 2.75 - tz, y = -dz * sp / ((D0 - dz * cp) * h); tz += (y - bot) * -1.6 * (D0 * h) / 3; }
  const hw = D * h * aspect, lim = Math.max(0, 7.2 - hw * .96), x = clamp((o.x || 0), -lim, lim) * foc, z = lerp(tz, clamp((o.z || 0) + .30, -1.5, tz + .6), foc);
  cam.position.set(x, sp * D, cp * D + z); cam.up.set(0, 1, 0); cam.lookAt(x, 0, z); cam.near = Math.max(.4, D - 11); cam.far = D + 34; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); return D;
}
