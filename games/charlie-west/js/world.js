// World: terrain, roads, bridges, buildings, trees, water, sky. Data © OpenStreetMap contributors (ODbL).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { propGeos } from './models.js';
import { Flora, HGT, grassGeo } from './flora.js';
import { Kit } from './kit.js';

export const WATER = 0; let LON0 = -81.6325, LAT0 = 38.353;
export const REGIONS = { ch: { name: 'Charleston', o: [-81.6325, 38.353], f: ['data/world.json', 'data/mask.webp', 'data/ground.jpg'], t: ['Loading the Kanawha Valley', 'Raising the hills', 'Paving the interstates', 'Putting up downtown', 'Turning the leaves', 'Filling the river'] }, cl: { name: 'Clendenin', o: [-81.350, 38.487], f: ['data/clendenin.json', 'data/mask2.webp', 'data/ground2.jpg'], t: ['Loading the Elk River Valley', 'Raising the hills', 'Paving Elk River Road', 'Putting up Main Street', 'Turning the leaves', 'Filling the Elk River'] } };
export const ll = (lon, lat) => [(lon - LON0) * 111320 * Math.cos(LAT0 * Math.PI / 180), -(lat - LAT0) * 110990];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const h01 = x => { const v = Math.sin(x * 12.9898) * 43758.5453; return v - Math.floor(v); };
const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const NOISE = `
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}`;
export const TX = { c: { value: null }, n: { value: null }, mask: { value: null } };
export const U = { night: { value: 0 }, time: { value: 0 }, wet: { value: 0 }, sun: { value: new THREE.Vector3(0, 1, 0) }, sunCol: { value: new THREE.Color() }, top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } };

function patch(mat, decl, vert, frag) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uNight: U.night, uTime: U.time, tC: TX.c, tN: TX.n, uMask: TX.mask, uSky: U.hor });
    s.vertexShader = decl.v + '\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vert);
    s.fragmentShader = 'uniform float uNight,uTime;uniform vec3 uSky;uniform highp sampler2DArray tC,tN;uniform sampler2D uMask;\nvec3 txc(float l,vec2 p){return texture(tC,vec3(p,l)).rgb;}\nvec2 txn(float l,vec2 p){return texture(tN,vec3(p,l)).xy*2.-1.;}\n' + decl.f + NOISE + '\n' + s.fragmentShader;
    for (const [k, v] of Object.entries(frag)) s.fragmentShader = s.fragmentShader.replace(`#include <${k}>`, `#include <${k}>\n${v}`);
  };
  return mat;
}

export class World {
  constructor(scene, renderer) { this.scene = scene; this.r = renderer; this.quality = 2; }

  // take one region out of the scene so another can be loaded
  unload() { for (const o of this.own || []) { this.scene.remove(o); o.traverse(q => { q.geometry?.dispose?.(); if (q.isInstancedMesh) q.dispose(); for (const m of [].concat(q.material || [])) { for (const k in m) if (m[k]?.isTexture) m[k].dispose(); if (m.uniforms) for (const k in m.uniforms) if (m.uniforms[k].value?.isTexture) m.uniforms[k].value.dispose(); m.dispose?.(); } }); if (o.shadow?.map) o.shadow.map.dispose(); } TX.mask.value?.dispose(); this.ground?.dispose(); this.env?.dispose(); this.pm?.dispose(); this.scene.environment = null; for (const k of Object.keys(this)) if (!['scene', 'r', 'quality'].includes(k)) delete this[k]; }
  async load(onP, region = 'ch') {
    const RG = REGIONS[region], T_ = RG.t; const before = new Set(this.scene.children); [LON0, LAT0] = RG.o; this.region = region;
    const res = await fetch(RG.f[0]); if (!res.ok) throw new Error('map data ' + res.status);
    const rd = res.body.getReader(), parts = []; let n = 0;
    for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onP(Math.min(.4, n / (region === 'cl' ? 1.6e6 : 3.3e6) * .3), T_[0]); }
    const D = {}; for (const r of JSON.parse(await new Blob(parts).text())) D[r[0]] = r.slice(1);
    const tick = async (p, t) => { onP(p, t); await new Promise(r => setTimeout(r)); };
    [this.X0, this.Z0, this.CW, this.CH, this.CS] = D.grid;
    this.X1 = this.X0 + this.CW * this.CS; this.Z1 = this.Z0 + this.CH * this.CS;
    this.H = new Uint16Array(bytes(D.height[0]).buffer); this.forest = bytes(D.forest[0]);
    this.names = D.names[0]; this.places = D.places[0]; this.signals = D.signals[0]; this.capitol = D.capitol;
    const undl = (q, o = 0, s = 5) => { const a = []; let x = q[o], y = q[o + 1]; a.push([x / s, y / s]); for (let i = o + 2; i < q.length; i += 2) { x += q[i]; y += q[i + 1]; a.push([x / s, y / s]); } return a; };
    this.nodes = undl(D.nodes[0]); this.nodeY = D.nodes[1].map(v => v / 20 - 12);
    this.roads = D.roads[0].map(r => { const id = [r[6]]; for (let i = 7; i < r.length; i++) id.push(id[id.length - 1] + r[i]); return { c: r[0], w: r[1] / 10, l: r[2], o: r[3], b: r[4], n: r[5], i: id }; });
    this.aero = D.aero[0];
    this.blds = D.buildings[0].map(b => ({ k: b[0], h: b[1] / 10, p: undl(b, 2) }));
    this.buildGraph();
    const TL = new THREE.TextureLoader(), an = Math.min(8, this.r.capabilities.getMaxAnisotropy()); const arr = async (u, srgb) => { const im = (await TL.loadAsync(u)).image, n = im.height / 512, c = document.createElement('canvas'); c.width = 512; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); const D = new Uint8Array(512 * 512 * 4 * n); for (let i = 0; i < n; i++) { const d = g.getImageData(0, i * 512, 512, 512).data; for (let y = 0; y < 512; y++) D.set(d.subarray((511 - y) * 2048, (512 - y) * 2048), i * 1048576 + y * 2048); } const t = new THREE.DataArrayTexture(D, 512, 512, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = an; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
    [TX.c.value, TX.n.value, TX.mask.value] = await Promise.all([TX.c.value || arr('assets/mat_c.jpg', 1), TX.n.value || arr('assets/mat_n.jpg'), TL.loadAsync(RG.f[1])]); { const m = TX.mask.value; m.flipY = false; m.anisotropy = 4; const c = document.createElement('canvas'); c.width = this.mW = m.image.width; c.height = this.mH = m.image.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(m.image, 0, 0); this.mk = new Uint8Array(this.mW * this.mH); for (let y = 0; y < this.mH; y += 256) { const h = Math.min(256, this.mH - y), d = g.getImageData(0, y, this.mW, h).data; for (let i = 0, k = y * this.mW; i < d.length; i += 4) this.mk[k++] = Math.max(d[i], d[i + 1], d[i + 2]) > 70 ? (d[i] > 90 ? 2 : 1) : 0; } }
    this.flora = new Flora(this.r); await this.flora.load(an);
    this.ground = await new THREE.TextureLoader().loadAsync(RG.f[2]);
    this.ground.colorSpace = THREE.SRGBColorSpace; this.ground.anisotropy = 8; this.ground.flipY = false;
    await tick(.48, T_[1]); this.buildTerrain();
    await tick(.58, T_[2]); this.buildRoads();
    await tick(.68, T_[3]); this.buildBuildings();
    await tick(.82, T_[4]); this.buildTrees(); this.buildProps();
    await tick(.9, T_[5]); this.buildWater(); this.buildSky(); if (this.capB) this.buildCapitol(); else { this.gold = new THREE.MeshStandardMaterial(); this.capLight = new THREE.PointLight(0xffc070, 0, 1); this.scene.add(this.capLight); this.capitol = null; } this.buildMap();
    this.own = this.scene.children.filter(c => !before.has(c)); onP(1, 'Ready');
  }

  // ---------- queries
  height(x, z) {
    if (this.room) return 0;
    const fx = clamp((x - this.X0) / this.CS, 0, this.CW - 1e-3), fz = clamp((z - this.Z0) / this.CS, 0, this.CH - 1e-3), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, W = this.CW + 1, k = j * W + i, H = this.H;
    const a = H[k], b = H[k + 1], c = H[k + W], d = H[k + W + 1];
    return (u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v)) / 200 - 12;
  }
  // highest walkable surface not far above y
  surface(x, z, y, out) {
    if (this.room) { if (out) { out.type = 1; out.seg = null; } return this.room.floor(x, z, y); } if (this.ramps?.length) { const o = this.ramps, h = this.surface0(x, z, y, out); for (const r of o) { const s = Math.sin(r.yaw), c = Math.cos(r.yaw), X = x - r.x, Z = z - r.z, f = X * s + Z * c, l = X * c - Z * s; if (f > -.4 && f < r.len && Math.abs(l) < r.w / 2) { const q = r.y + Math.max(0, f / r.len) ** 1.35 * r.h; if (q < y + 2.2 && q > h) { if (out) out.type = 1; return q; } } } return h; } return this.surface0(x, z, y, out);
  }
  surface0(x, z, y, out) {
    let h = this.height(x, z), t = 0, seg = null; const lim = y + 1.7;
    const L = this.brGrid.get(this.bk(x, z));
    if (L) for (const s of L) {
      const dx = s.bx - s.ax, dz = s.bz - s.az, q = ((x - s.ax) * dx + (z - s.az) * dz) / s.l2;
      if (q < -.06 || q > 1.06) continue; const d = Math.abs((x - s.ax) * dz - (z - s.az) * dx) / s.len;
      if (d > s.hw) continue; const sy = lerp(s.ay, s.by, clamp(q, 0, 1)) + .12;
      if (sy <= lim && sy > h) { h = sy; t = 1; seg = s; }
    }
    const B = this.blGrid.get(this.bk(x, z));
    if (B) for (const i of B) { const b = this.blds[i]; if (b.top <= lim && b.top > h && b.k !== 0 && this.pip(b.p, x, z)) { h = b.top; t = 2; } }
    if (out) { out.type = t; out.seg = seg; } return h;
  }
  deckNear(x, z, y, m = 0) { if (this.room) return null; const L = this.brGrid.get(this.bk(x, z)); if (L) for (const s of L) { const dx = s.bx - s.ax, dz = s.bz - s.az, q = ((x - s.ax) * dx + (z - s.az) * dz) / s.l2; if (q < -.1 || q > 1.1) continue; if (Math.abs((x - s.ax) * dz - (z - s.az) * dx) / s.len < s.hw - m && Math.abs(lerp(s.ay, s.by, clamp(q, 0, 1)) - y) < 3) return s; } return null; }
  bk(x, z) { return ((x - this.X0) / 24 | 0) * 1000 + ((z - this.Z0) / 24 | 0); }
  pip(p, x, z) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; }
  // push circle out of walls and trees; returns [nx,nz,depth] or null
  push(p, r, y) {
    if (this.room) return this.room.push(p, r);
    let hit = null; const L = this.wallGrid.get(this.bk(p.x, p.z)), W = this.walls;
    if (L) for (const i of L) {
      if (y > W[i + 4] - .3 || y + 1.5 < W[i + 5]) continue;
      const ax = W[i], az = W[i + 1], dx = W[i + 2] - ax, dz = W[i + 3] - az, t = clamp(((p.x - ax) * dx + (p.z - az) * dz) / (dx * dx + dz * dz), 0, 1), nx = p.x - ax - dx * t, nz = p.z - az - dz * t, d = Math.hypot(nx, nz);
      if (d < r && d > 1e-4) { const k = (r - d) / d; p.x += nx * k; p.z += nz * k; hit = [nx / d, nz / d, r - d]; }
    }
    const T = this.treeTiles.get(this.tk(p.x, p.z));
    if (T) for (let i = 0; i < T.length; i += 5) { const dx = p.x - T[i], dz = p.z - T[i + 2], q = r + .22 * T[i + 3], d2 = dx * dx + dz * dz; if (d2 < q * q && y < T[i + 1] + 5) { const d = Math.sqrt(d2) || 1e-3, k = (q - d) / d; p.x += dx * k; p.z += dz * k; hit = [dx / d, dz / d, q - d]; } }
    return hit;
  }
  // first wall hit along a ray in plan, for bullets and camera
  ray(ax, az, bx, bz, y) {
    if (this.room) return this.room.ray(ax, az, bx, bz, y);
    let best = 1; const len = Math.hypot(bx - ax, bz - az), n = Math.ceil(len / 12) || 1, seen = new Set(), W = this.walls;
    for (let s = 0; s <= n; s++) { const L = this.wallGrid.get(this.bk(lerp(ax, bx, s / n), lerp(az, bz, s / n))); if (!L) continue;
      for (const i of L) { if (seen.has(i)) continue; seen.add(i); if (y > W[i + 4]) continue; const cx = W[i], cz = W[i + 1], ex = W[i + 2] - cx, ez = W[i + 3] - cz, dx = bx - ax, dz = bz - az, den = dx * ez - dz * ex; if (Math.abs(den) < 1e-9) continue; const t = ((cx - ax) * ez - (cz - az) * ex) / den, u = ((cx - ax) * dz - (cz - az) * dx) / den; if (t > 0 && t < best && u >= 0 && u <= 1) best = t; } }
    return best;
  }

  // ---------- road graph
  buildGraph() {
    const n = this.nodes.length; this.adj = Array.from({ length: n }, () => []); this.deg = new Uint8Array(n);
    this.roads.forEach((w, wi) => { if (w.c > 7) return; for (let k = 1; k < w.i.length; k++) { const a = w.i[k - 1], b = w.i[k], d = Math.hypot(this.nodes[a][0] - this.nodes[b][0], this.nodes[a][1] - this.nodes[b][1]); this.adj[a].push({ to: b, d, w, f: 1 }); this.adj[b].push({ to: a, d, w, f: w.o ? 0 : 1 }); if (w.c < 7) { this.deg[a]++; this.deg[b]++; } } });
    this.ndGrid = new Map(); this.nodes.forEach((p, i) => { if (!this.adj[i].length) return; const k = (p[0] / 100 | 0) + 200 + ((p[1] / 100 | 0) + 200) * 1000; let a = this.ndGrid.get(k); if (!a) this.ndGrid.set(k, a = []); a.push(i); });
    this.sigSet = new Map(); this.signals.forEach(s => { const q = this.nearNode(s[0], s[1], 7, 1); if (q >= 0) this.sigSet.set(q, 1); });
    // main connected component so routes always exist
    const comp = new Int32Array(n).fill(-1); let best = -1, bn = 0, c = 0;
    for (let s = 0; s < n; s++) if (comp[s] < 0 && this.adj[s].length) { const st = [s]; comp[s] = c; let m = 0; while (st.length) { const a = st.pop(); m++; for (const e of this.adj[a]) if (comp[e.to] < 0) { comp[e.to] = c; st.push(e.to); } } if (m > bn) { bn = m; best = c; } c++; }
    this.main = i => comp[i] === best;
  }
  nearNode(x, z, maxC = 6, rad = 6, pred) {
    let b = -1, bd = 1e18; const cx = (x / 100 | 0) + 200, cz = (z / 100 | 0) + 200;
    for (let r = 0; r <= rad; r++) { for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue; const L = this.ndGrid.get(cx + i + (cz + j) * 1000); if (L) for (const k of L) { const d = (this.nodes[k][0] - x) ** 2 + (this.nodes[k][1] - z) ** 2; if (d < bd && this.adj[k].some(e => e.w.c <= maxC) && (!this.main || this.main(k)) && (!pred || pred(k))) { bd = d; b = k; } } } if (b >= 0 && r > 0 && bd < (r * 100) ** 2) break; }
    return b;
  }
  path(a, b, oneway = true) {
    if (a < 0 || b < 0) return null; const N = this.nodes, g = new Map([[a, 0]]), from = new Map(), h = i => Math.hypot(N[i][0] - N[b][0], N[i][1] - N[b][1]) / 26, Q = [[h(a), a]], done = new Set();
    const up = i => { while (i) { const p = i - 1 >> 1; if (Q[p][0] <= Q[i][0]) break;[Q[p], Q[i]] = [Q[i], Q[p]]; i = p; } }, dn = () => { let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= Q.length) break; if (c + 1 < Q.length && Q[c + 1][0] < Q[c][0]) c++; if (Q[i][0] <= Q[c][0]) break;[Q[c], Q[i]] = [Q[i], Q[c]]; i = c; } };
    const sp = [26, 20, 14, 13, 12, 8, 14, 4];
    while (Q.length) { const [, u] = Q[0], l = Q.pop(); if (Q.length) { Q[0] = l; dn(); } if (done.has(u)) continue; done.add(u); if (u === b) { const r = [b]; let c = b; while (from.has(c)) r.push(c = from.get(c)); return r.reverse(); } const gu = g.get(u);
      for (const e of this.adj[u]) { if (oneway && !e.f) continue; const ng = gu + e.d / sp[e.w.c]; if (ng < (g.get(e.to) ?? 1e9)) { g.set(e.to, ng); from.set(e.to, u); Q.push([ng + h(e.to), e.to]); up(Q.length - 1); } } }
    return oneway ? this.path(a, b, false) : null;
  }
  street(x, z) { const k = this.nearNode(x, z, 6, 1); if (k < 0) return ''; const [a, b] = this.nodes[k]; if (Math.hypot(a - x, b - z) > 28) return ''; const e = this.adj[k].find(e => e.w.n); return e ? this.names[e.w.n] : ''; }
  zone(x, z) { let b = '', d = 1e9; for (const p of this.places) { const q = Math.hypot(p[1] - x, p[2] - z) * (p[0] === 'Charleston' ? .75 : 1); if (q < d) { d = q; b = p[0]; } } return b === 'Charleston' ? 'Downtown' : b.replace(' Historic District', ''); }

  // ---------- terrain
  buildTerrain() {
    const n = 32, W = this.CW + 1, S = this.CS, mat = patch(new THREE.MeshStandardMaterial({ map: this.ground, roughness: .97, envMapIntensity: .55 }), { v: 'varying vec3 vW,vNw;', f: 'varying vec3 vW,vNw;' }, 'vW=(modelMatrix*vec4(position,1.)).xyz;vNw=normal;', {
      map_fragment: `vec3 gN=normalize(vNw); { float dist=length(vViewPosition),fa=smoothstep(45.,420.,dist); vec2 p=vW.xz; float n1=vn(p*.9),n2=vn(p*.13),n3=vn(p*3.7);
      vec4 mk=texture2D(uMask,vMapUv+(vec2(n1,n3)-.5)*.00042); float hs=(n1*.6+n3*.4-.5)*.7; float wf=smoothstep(.3,.62,mk.r+hs),wp=smoothstep(.32,.6,mk.g+hs*.45),wd=smoothstep(.35,.75,mk.b+hs)*(1.-wp);
      vec3 g1=mix(txc(9.,p*.31),txc(9.,p*.083+.3),.45),g2=txc(6.,p*.19); vec3 gr=mix(g1*vec3(1.12,1.,.74),g2,smoothstep(.45,.85,n2+(n1-.5)*.35)*.7); gr*=.78+.5*n2; gr=mix(gr,txc(10.,p*.24)*1.15,smoothstep(.72,.86,vn(p*.31+9.)+(n3-.5)*.4)*.75);
      vec3 lf=mix(txc(10.,p*.29),txc(10.,p.yx*.117+.5),.42)*1.3*(.72+.55*n2); vec3 pv=mix(txc(2.,p*.16)*.52,txc(7.,p*.27)*1.25,smoothstep(.4,.6,n2)); pv*=.82+.3*n1; pv=mix(pv,gr,smoothstep(.76,.84,vn(p*.7))*.35);
      vec3 dr=txc(6.,p*.21)*vec3(.95,.82,.62)*.8; vec3 c=mix(gr,dr,wd); c=mix(c,lf,wf); c=mix(c,pv,wp*(1.-wf*.6)); vec3 mc=diffuseColor.rgb; float cl=smoothstep(.0,.07,mc.r-mc.g*1.02); mc=mix(mc,mix(vec3(.2,.075,.022),vec3(.3,.17,.035),vn(p*.02))*(.6+.7*n2),cl*.8); diffuseColor.rgb=mix(c,mix(mc,c,.25),fa);
      vec2 nn=(txn(9.,p*.31)*(1.-wf)*(1.-wp)+txn(10.,p*.29)*wf*1.3+txn(7.,p*.27)*wp*.6)*(1.-smoothstep(12.,70.,dist)); gN=normalize(gN+vec3(nn.x,0.,-nn.y)*.75); }`, normal_fragment_maps: 'normal=normalize((viewMatrix*vec4(gN,0.)).xyz);' });
    this.tMat = mat; this.chunks = []; this.group = new THREE.Group(); this.scene.add(this.group);
    const mk = (ci, cj, st) => {
      const iw = Math.min(n, this.CW - ci * n) / st, ih = Math.min(n, this.CH - cj * n) / st, pos = [], nor = [], uv = [], ix = [], ew = iw + 1; const hh = (i, j) => this.H[clamp(j, 0, this.CH) * W + clamp(i, 0, this.CW)] / 200 - 12;
      const x0 = this.X0 + ci * n * S, z0 = this.Z0 + cj * n * S;
      const v = (i, j, dy) => { const I = ci * n + i * st, J = cj * n + j * st, y = hh(I, J); pos.push(this.X0 + I * S - x0, y - dy, this.Z0 + J * S - z0); const a = hh(I - 1, J) - hh(I + 1, J), c = hh(I, J - 1) - hh(I, J + 1), l = Math.hypot(a, 2 * S, c); nor.push(a / l, 2 * S / l, c / l); uv.push(I / this.CW, J / this.CH); };
      for (let j = 0; j <= ih; j++) for (let i = 0; i <= iw; i++) v(i, j, 0);
      for (let j = 0; j < ih; j++) for (let i = 0; i < iw; i++) { const a = j * ew + i, b = a + 1, c = a + ew, d = c + 1; ix.push(a, c, b, b, c, d); }
      if (st > 1) { const rim = []; for (let i = 0; i <= iw; i++) rim.push([i, 0]); for (let j = 1; j <= ih; j++) rim.push([iw, j]); for (let i = iw - 1; i >= 0; i--) rim.push([i, ih]); for (let j = ih - 1; j >= 0; j--) rim.push([0, j]); const b = pos.length / 3; rim.forEach(q => v(q[0], q[1], 22)); for (let k = 0; k + 1 < rim.length; k++) { const a = rim[k][1] * ew + rim[k][0], c = rim[k + 1][1] * ew + rim[k + 1][0]; ix.push(a, c, b + k, c, b + k + 1, b + k); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
      const m = new THREE.Mesh(this.free(g), mat); m.position.set(x0, 0, z0); m.receiveShadow = true; m.updateMatrix(); m.matrixAutoUpdate = false; this.group.add(m); return m;
    };
    for (let j = 0; j * n < this.CH; j++) for (let i = 0; i * n < this.CW; i++) this.chunks.push({ x: this.X0 + (i + .5) * n * S, z: this.Z0 + (j + .5) * n * S, near: mk(i, j, 1), far: mk(i, j, 4), o: [] });
    this.cn = Math.ceil(this.CW / n); this.cs = n * S;
  }
  free(g) { g.computeBoundingSphere(); const f = function () { this.array = null; }; for (const k in g.attributes) g.attributes[k].onUpload(f); if (g.index) g.index.onUpload(f); return g; }
  chunkAt(x, z) { return this.chunks[clamp((z - this.Z0) / this.cs | 0, 0, Math.ceil(this.CH / 32) - 1) * this.cn + clamp((x - this.X0) / this.cs | 0, 0, this.cn - 1)]; }

  // ---------- roads and bridges
  buildRoads() {
    this.brGrid = new Map(); const rg = this.rg = new Map(); this.roads.forEach((w, wi) => { w.id = wi; const m0 = this.nodes[w.i[w.i.length >> 1]]; w.sw = !w.b && w.c >= 2 && w.c <= 5 && this.density2(m0[0], m0[1]) > 7 ? 1 : 0; for (let k = 1; k < w.i.length; k++) { const a = this.nodes[w.i[k - 1]], b = this.nodes[w.i[k]], L = Math.hypot(a[0] - b[0], a[1] - b[1]), m = Math.ceil(L / 8), q = [a[0], a[1], b[0], b[1], w.w / 2, wi, w.b, w.sw]; const ks = new Set(); for (let j = 0; j <= m; j++) for (const dx of [-9, 0, 9]) for (const dz of [-9, 0, 9]) ks.add(this.bk(lerp(a[0], b[0], j / m) + dx, lerp(a[1], b[1], j / m) + dz)); for (const K of ks) { let G = rg.get(K); if (!G) rg.set(K, G = []); G.push(q); } } });
    const roadFrag = `
      vec3 gN=normalize(vNw);float x=vA.x,s=vA.y,hw=vA.z,jn=vA.w,cl=vR.x,ln=vR.y,ow=vR.z,ax=abs(x),fw=fwidth(x)+.012;
      #define LN(d,w) (1.-smoothstep(w,w+fw,abs(d)))
      vec2 P=vP.xz;float dist=length(vViewPosition),nr=exp(-dist/85.),n1=vn(P*3.),n2=vn(P*.35),n4=vn(P*.05);
      vec3 as=mix(txc(7.,P*.42),txc(7.,P.yx*.113),.45);vec3 c=as*mix(.62,1.02,n4)*(.82+.3*n2);float rg=.86-.12*n2;vec2 nn=txn(7.,P*.42)*.8;
      float lw=(2.*hw-(cl<.5?3.:1.))/ln,lp=fract((x+hw)/lw),tr=abs(lp-.5);c*=1.-.2*smoothstep(.1,.24,tr)*smoothstep(.42,.3,tr);c*=1.-.32*smoothstep(.16,.0,tr)*smoothstep(.35,.75,vn(vec2(x*2.,s*.09)));
      float pt=step(.78,h21(floor(vec2(s/9.,x/hw*1.5+vR.x))))*step(cl,6.5)*step(.5,cl);c=mix(c,c*.55,pt*.8);
      float sl=abs(x-hw*.32*sin(s*.021)-(vn(vec2(s*.4,cl))-.5)*.7);c=mix(c,vec3(.02),(1.-smoothstep(.018,.018+fw,sl))*step(.42,vn(vec2(s*.05,3.)))*step(cl,6.5)*nr);
      float m=0.,y=0.;
      if(cl<6.5){
        if(ow<.5&&ln>1.5&&cl<5.5){y=LN(ax-.16,.055);if(cl>4.5)y*=0.;}
        float k=(x+hw-(cl<.5?1.5:.5))/lw,r=floor(k+.5);if(r>.5&&r<ln-.5&&!(ow<.5&&abs(r-ln*.5)<.4))m=LN((k-r)*lw,.06)*step(fract(s/12.),.32)*step(cl,5.5);
        if(cl<1.5||cl>5.5){m=max(m,LN(x-(hw-.55),.07));if(ow>.5)y=max(y,LN(x+(hw-.55),.07));else m=max(m,LN(x+(hw-.55),.07));}
        m*=jn;y*=jn;if(jn<.98&&jn>.55&&cl>.5&&cl<4.5&&ln>1.5)m=max(m,.85*step(.45,fract(x/1.1))*step(ax,hw-.4)*step(jn,.8));
        c*=1.-.35*smoothstep(hw-.75,hw,ax)*step(1.5,cl);
      }
      if(cl>6.5&&cl<7.5){c=mix(txc(2.,P*.2)*.5,as*1.35,step(.45,h21(vec2(floor(vR.y),hw)+floor(P*.004))))*(.8+.3*n2);nn=txn(2.,P*.2)*.6;c=mix(c,txc(6.,P*.2)*.7,smoothstep(hw-.5,hw,ax+n1*.3)*.7);}
      if(cl>7.5&&cl<8.5){float jt=max(LN(fract(s/1.6)-.5,.008),LN(ax-hw+1.75,.012));c=mix(txc(2.,P*.35),txc(2.,P*.09),.5)*.6*(.72+.4*n2)*(.88+.2*h21(floor(vec2(s/1.6+.5,x>0.?1.:2.))));c*=1.-.6*jt*nr;c*=1.-.3*smoothstep(.62,.9,vn(P*.9));nn=txn(2.,P*.35)*.5;rg=.92;c=mix(c,txc(9.,P*.3)*.8,smoothstep(.8,.9,vn(P*1.7))*jt);if(abs(gN.y)<.5){c=txc(2.,vec2(s*.4,vP.y*.8))*.55*(.75+.35*n1);}}
      if(cl>8.5&&cl<9.5){c=txc(6.,P*.7)*vec3(.62,.55,.5)*(.6+.7*n1);float tie=step(fract(s/.62),.42)*step(ax,1.3);c=mix(c,txc(11.,vec2(s*.8,x*.4))*.35,tie*nr);float rl=LN(ax-.72,.05);c=mix(c,vec3(.42,.36,.32),rl);rg=mix(rg,.28,rl);}
      if(cl>9.5){c=as*1.25*(.85+.25*n2);if(cl<10.5){m=LN(x,.45)*step(fract(s/50.),.6);m=max(m,LN(ax-hw+1.5,.4));}else y=LN(x,.12);}
      float wear=smoothstep(.2,.62,n1*.5+n2*.35+vn(P*9.)*.3);c=mix(c,vec3(.74,.74,.7)*(.7+.35*n1),m*.92*mix(1.,wear,.75));c=mix(c,vec3(.78,.47,.05)*(.75+.3*n1),y*.95*mix(1.,wear,.6));rg=mix(rg,.6,max(m,y));
      diffuseColor.rgb=c;nn*=1.-smoothstep(6.,45.,dist);if(abs(gN.y)>.5)gN=normalize(gN+vec3(nn.x,0.,-nn.y)*.6);`;
    const D = { v: 'attribute vec4 aA;attribute vec3 aR;varying vec4 vA;varying vec3 vR,vP,vNw;', f: 'varying vec4 vA;varying vec3 vR,vP,vNw;' };
    const mk = o => patch(new THREE.MeshStandardMaterial({ roughness: .88, ...o }), D, 'vA=aA;vR=aR;vP=position;vNw=normal;', { map_fragment: roadFrag, roughnessmap_fragment: 'roughnessFactor=rg;', normal_fragment_maps: 'normal=normalize((viewMatrix*vec4(gN,0.)).xyz);' });
    const gm = mk({ polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -12, depthWrite: false }), bm = mk({}), sm = mk({ side: THREE.DoubleSide }), cm = new THREE.MeshStandardMaterial({ color: 0x8b8880, roughness: .92, side: THREE.DoubleSide, vertexColors: true });
    const bufs = new Map();
    const nb = () => ({ p: [], n: [], a: [], r: [], i: [] });
    const N = this.nodes;
    this.buildDensity();
    const W3 = (B, x, y, z, ac, s, hw, j, R, nn) => { B.p.push(x, y, z); nn ? B.n.push(nn[0], nn[1], nn[2]) : B.n.push(0, 1, 0); B.a.push(ac, s, hw, j); B.r.push(R[0], R[1], R[2]); return B.p.length / 3 - 1; };
    const lay = (P, hw, x0, x1, R, key, mid) => { // ground strip between lateral offsets x0..x1
      let pr = null, pB = null;
      for (let k = 0; k < P.length; k++) {
        const p = P[k], c = this.chunkAt(p.x, p.z); let bb = bufs.get(c); if (!bb) bufs.set(c, bb = {}); const B = bb[key] || (bb[key] = nb());
        const xs = mid ? [x0, (x0 + x1) / 2, x1] : [x0, x1];
        const put = B => xs.map(ac => { const x = p.x + p.nx * ac, z = p.z + p.nz * ac; return W3(B, x, this.height(x, z) + .07, z, ac, p.s, hw, p.j, R); });
        if (pB && pB !== B) { const e = put(pB); for (let q = 0; q + 1 < xs.length; q++) pB.i.push(pr[q], pr[q + 1], e[q], pr[q + 1], e[q + 1], e[q]); }
        const v = put(B); if (pB === B) for (let q = 0; q + 1 < xs.length; q++) B.i.push(pr[q], pr[q + 1], v[q], pr[q + 1], v[q + 1], v[q]);
        pr = v; pB = B;
      }
    };
    const walk = (P, hw, sd, R, wid) => { let pr = null, pB = null; const o0 = hw + .02, o1 = hw + 1.9; for (const p of P) { const mx = p.x + p.nx * (hw + .9) * sd, mz = p.z + p.nz * (hw + .9) * sd; if (this.kerb(mx, mz, wid) < .45 || this.height(mx, mz) < 1) { pr = null; continue; } const c = this.chunkAt(p.x, p.z); let bb = bufs.get(c); if (!bb) bufs.set(c, bb = {}); const B = bb.a || (bb.a = nb()); const put = B => { const f = (o, dy, n) => { const x = p.x + p.nx * o * sd, z = p.z + p.nz * o * sd; return W3(B, x, Math.max(this.height(x, z), this.height(p.x + p.nx * hw * sd, p.z + p.nz * hw * sd) - .25) + .07 + dy, z, o * sd, p.s, hw + 1.9, 1, R, n); }, k = [-p.nx * sd, 0, -p.nz * sd]; return [f(o0, -.1, k), f(o0, .13, k), f(o0, .13), f(o1, .13), f(o1, .13, [p.nx * sd, 0, p.nz * sd]), f(o1, -.25, [p.nx * sd, 0, p.nz * sd])]; }; const link = (B, a, b) => { for (const q of [0, 2, 4]) B.i.push(a[q], a[q + 1], b[q], a[q + 1], b[q + 1], b[q]); }; if (pB && pB !== B && pr) link(pB, pr, put(pB)); const v = put(B); if (pr && pB === B) link(B, pr, v); pr = v; pB = B; } };
    const samples = (w, step) => {
      const P = []; let s = 0; const T = w.i.map((id, k) => { const a = N[w.i[Math.max(0, k - 1)]], b = N[w.i[Math.min(w.i.length - 1, k + 1)]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; });
      for (let k = 0; k + 1 < w.i.length; k++) { const ia = w.i[k], ib = w.i[k + 1], a = N[ia], b = N[ib], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / step)), Ja = this.deg[ia] > 2, Jb = this.deg[ib] > 2;
        for (let q = 0; q <= n; q++) { if (q === n && k + 2 < w.i.length) break; const t = q / n, tx = lerp(T[k][0], T[k + 1][0], t), tz = lerp(T[k][1], T[k + 1][1], t), l = Math.hypot(tx, tz) || 1; let j = 1; if (Ja) j = Math.min(j, clamp((t * L - 4) / 8, 0, 1)); if (Jb) j = Math.min(j, clamp(((1 - t) * L - 4) / 8, 0, 1));
          P.push({ x: lerp(a[0], b[0], t), z: lerp(a[1], b[1], t), y: lerp(this.nodeY[ia], this.nodeY[ib], t), nx: -tz / l, nz: tx / l, s: s + t * L, j }); }
        s += L; }
      return P;
    };
    const order = this.roads.slice().sort((a, b) => b.c - a.c);
    this.lamps = []; this.props = []; this.poles = []; this.spans = [];
    for (const w of order) {
      if (w.b) continue; const P = samples(w, 6.5), hw = w.w / 2, R = [w.c, w.l, w.o];
      if (w.c >= 2 && w.c <= 5) { const m = P[P.length >> 1], u = this.density(m.x, m.z); if (w.sw) { walk(P, hw, -1, [8, 1, 0], w.id); walk(P, hw, 1, [8, 1, 0], w.id); if (u > 13) { let nx = 6 + w.id % 7, i = w.id; for (const p of P) if (p.s > nx && p.j > .9) { nx += 11 + (i * 7 % 9); i++; const sd = i % 2 ? 1 : -1, kx = p.x + p.nx * (hw + .5) * sd, kz = p.z + p.nz * (hw + .5) * sd; if (this.kerb(kx, kz, w.id) > .8) this.props.push([kx, kz, Math.atan2(-p.nx * sd, -p.nz * sd), i * 2654435761 % 97 / 97, u]); } } } if (u > 2.2 && u < 15 && w.c >= 4) { let nx = 9, prev = null; for (const p of P) if (p.s > nx) { nx = p.s + 38; const X = p.x + p.nx * (hw + 2.6), Z = p.z + p.nz * (hw + 2.6), Y = this.height(X, Z); if (this.kerb(X, Z) < 1 || Y < 3) { prev = null; continue; } const q = [X, Z, Math.atan2(p.nx, p.nz), Y, this.poles.length % 3 === 0]; this.poles.push(q); if (prev) this.spans.push([prev, q]); prev = q; } }
        if (u > 5) { let next = 14, sd = 1; for (const p of P) if (p.s > next && p.j > .9) { next += w.c < 5 ? 38 : 62; sd = -sd; this.lamps.push([p.x + p.nx * (hw + .35) * sd, p.z + p.nz * (hw + .35) * sd, Math.atan2(-p.nx * sd, -p.nz * sd), w.c < 5 ? 1 : 0]); } } }
      lay(P, hw, -hw, hw, R, w.c === 9 ? 'b' : w.c === 7 ? 'c' : 'd', true);
    }
    for (const a of this.aero) { const P = [], pts = []; for (let i = 1; i < a.length; i += 2) pts.push([a[i], a[i + 1]]); let s = 0; for (let k = 0; k + 1 < pts.length; k++) { const [x, z] = pts[k], [X, Z] = pts[k + 1], L = Math.hypot(X - x, Z - z), n = Math.ceil(L / 12); for (let q = k ? 1 : 0; q <= n; q++) P.push({ x: lerp(x, X, q / n), z: lerp(z, Z, q / n), nx: -(Z - z) / L, nz: (X - x) / L, s: s + L * q / n, j: 1 }); s += L; } const hw = a[0] ? 8 : 23; lay(P, hw, -hw, hw, [a[0] ? 11 : 10, 1, 0], a[0] ? 'e' : 'f', true); if (!a[0] && (!this.runway || s > this.runway.len)) this.runway = { a: pts[0], b: pts[pts.length - 1], len: s }; }
    // bridges
    const quad = (B, a, b, c, d, col) => { const k = B.p.length / 3; B.p.push(...a, ...b, ...c, ...d); for (let i = 0; i < 4; i++) B.c.push(...col); B.i.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); };
    for (const w of order) {
      if (!w.b) continue; const P = samples(w, 10), hw = w.w / 2 + (w.c < 6 ? .6 : 0), R = [w.c, w.l, w.o]; let pp = null, sinceP = 0;
      for (let k = 0; k < P.length; k++) {
        const p = P[k]; p.y += .12; if (!pp) { pp = p; continue; }
        const a = pp, b = p, B = this.chunkBuf(bufs, a, 'br', nb), C = this.chunkBuf(bufs, a, 'con', () => ({ p: [], c: [], i: [] }));
        const v = []; for (const q of [a, b]) for (const ac of [-hw, hw]) v.push(W3(B, q.x + q.nx * ac, q.y, q.z + q.nz * ac, ac, q.s, hw, Math.max(q.j, .99), R)); B.i.push(v[0], v[1], v[2], v[1], v[3], v[2]);
        const E = (q, ac, dy) => [q.x + q.nx * ac, q.y + dy, q.z + q.nz * ac], g1 = [.62, .61, .58], g2 = [.4, .4, .39], th = w.c === 9 ? 1.6 : 1.3;
        for (const s of [-1, 1]) { const o = s * hw, o2 = s * (hw + .3), top = w.c === 9 ? .2 : .85; quad(C, E(a, o2, -th), E(b, o2, -th), E(a, o2, top), E(b, o2, top), g1); quad(C, E(a, o2, top), E(b, o2, top), E(a, o, top), E(b, o, top), [.8, .79, .75]); quad(C, E(a, o, top), E(b, o, top), E(a, o, 0), E(b, o, 0), [.7, .69, .66]); }
        quad(C, E(a, -hw - .3, -th), E(b, -hw - .3, -th), E(a, hw + .3, -th), E(b, hw + .3, -th), g2);
        sinceP += Math.hypot(b.x - a.x, b.z - a.z); const gh = this.height(b.x, b.z);
        if (sinceP > (gh < -2 ? 58 : 27) && b.y - gh > 4.5 && k < P.length - 1) { sinceP = 0; const cw = Math.max(1, hw * .62), t = [b.nz, -b.nx]; for (const s of hw > 5 ? [-1, 1] : [0]) { const cx = b.x + b.nx * cw * s, cz = b.z + b.nz * cw * s, r = .75; const c = [[-r, -r], [r, -r], [r, r], [-r, r]].map(([u, v]) => [cx + b.nx * u + t[0] * v, cz + b.nz * u + t[1] * v]); for (let q = 0; q < 4; q++) { const m = c[q], n = c[(q + 1) % 4]; quad(C, [m[0], gh - 2, m[1]], [n[0], gh - 2, n[1]], [m[0], b.y - th, m[1]], [n[0], b.y - th, n[1]], q % 2 ? g1 : [.52, .51, .49]); } } quad(C, E(b, -hw, -th - .9), E(b, hw, -th - .9), E(b, -hw, -th), E(b, hw, -th), g1); }
        const l2 = (b.x - a.x) ** 2 + (b.z - a.z) ** 2; if (l2 > .01 && w.c < 9) { const sg = { ax: a.x, az: a.z, ay: a.y - .12, bx: b.x, bz: b.z, by: b.y - .12, hw, l2, len: Math.sqrt(l2) }, ks = new Set(); for (let q = 0; q <= 4; q++) for (const u of [-hw - 1, 0, hw + 1]) ks.add(this.bk(lerp(a.x, b.x, q / 4) + a.nx * u, lerp(a.z, b.z, q / 4) + a.nz * u)); for (const K of ks) { let L = this.brGrid.get(K); if (!L) this.brGrid.set(K, L = []); L.push(sg); } }
        pp = p;
      }
    }
    for (const [c, bb] of bufs) {
      const list = ['b', 'c', 'e', 'f', 'd'].filter(k => bb[k]).map(k => bb[k]);
      const geo = Bs => { const g = new THREE.BufferGeometry(), t = nb(); let o = 0; for (const B of Bs) { for (const k of ['p', 'n', 'a', 'r']) for (const v of B[k]) t[k].push(v); for (const v of B.i) t.i.push(v + o); o += B.p.length / 3; } g.setAttribute('position', new THREE.Float32BufferAttribute(t.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(t.n, 3)); g.setAttribute('aA', new THREE.Float32BufferAttribute(t.a, 4)); g.setAttribute('aR', new THREE.Float32BufferAttribute(t.r, 3)); g.setIndex(t.i); return g; };
      const add = (g, m, d, cast, ro = 0) => { const o = new THREE.Mesh(this.free(g), m); o.receiveShadow = true; o.castShadow = cast; o.matrixAutoUpdate = false; o.renderOrder = ro; this.group.add(o); c.o.push([o, d]); };
      if (bb.a) add(geo([bb.a]), sm, 900, false); if (list.length) add(geo(list), gm, 1500, false, 1);
      if (bb.br) add(geo([bb.br]), bm, 3200, false);
      if (bb.con) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(bb.con.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(bb.con.c, 3)); g.setIndex(bb.con.i); const h = g.toNonIndexed(); h.computeVertexNormals(); add(h, cm, 3200, true); }
    }
  }
  chunkBuf(bufs, p, k, f) { const c = this.chunkAt(p.x, p.z); let b = bufs.get(c); if (!b) bufs.set(c, b = {}); return b[k] || (b[k] = f()); }
  density2(x, z) { if (!this.den) this.buildDensity(); return this.density(x, z); }
  // distance past the kerb of the nearest road (negative = on it)
  kerb(x, z, skip = -1, sw = 0) { let b = 99; const L = this.rg.get(this.bk(x, z)); if (L) for (const s of L) { if (s[5] === skip || s[6] || (sw && !s[7])) continue; const dx = s[2] - s[0], dz = s[3] - s[1], t = clamp(((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1), d = Math.hypot(x - s[0] - dx * t, z - s[1] - dz * t) - s[4]; if (d < b) b = d; } return b; }
  step(x, z) { if (this.room) return 0; const k = this.kerb(x, z, -1, 1); return k > .05 && k < 2 && this.kerb(x, z) > .05 ? .2 : .06; }
  buildDensity() { if (this.den) return; this.den = new Map(); for (const b of this.blds) { const k = (b.p[0][0] / 80 | 0) + 100 + ((b.p[0][1] / 80 | 0) + 100) * 500; this.den.set(k, (this.den.get(k) || 0) + (b.k === 1 || b.k === 2 ? 4 : 1)); } }
  density(x, z) { const i = (x / 80 | 0) + 100, j = (z / 80 | 0) + 100; let s = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) s += this.den.get(i + a + (j + b) * 500) || 0; return s / 2; }

  // ---------- buildings
  buildBuildings() {
    const R = rng(7), cols = { 0: [0xe4dfd0, 0xd3cdbd, 0xb4bfc3, 0xd8caa0, 0xa3af98, 0x8f4a3c, 0x874a38, 0xe2e1dc, 0xab9a7e, 0x7b8f99, 0xd2b9a2], 1: [0x99503c, 0x8a4533, 0xa56c4e, 0xb89f7a, 0xab9d86, 0x9a5b46, 0xbfae90, 0x7a4132], 2: [0xb8b4aa, 0xc9beaa, 0x8d9499, 0xa8a49b], 3: [0xa8adb0, 0x8e9ba3, 0xb5a88f, 0x7f8f86], 4: [0xe6dfcd], 5: [0xc8b79a, 0xa65a46, 0xe9e4d8], 6: [0xcfc9bb, 0xa9a294, 0x9c7f64] }, roofC = [0x57514c, 0x66523f, 0x474b50, 0x6d4636, 0x5d5a55];
    const frag = `
      vec2 w=vB.xy;float k=floor(vB.z+.5),sd=floor(vB.w*997.+.5)/997.;float glass=0.,rg=.88;vec3 em=vec3(0.),gN=normalize(vNw);if(!gl_FrontFacing)gN=-gN;float dist=length(vViewPosition),nr=exp(-dist/90.);vec3 bc=diffuseColor.rgb;vec2 nn=vec2(0.);vec3 Tw=normalize(vec3(gN.z,0.,-gN.x)+vec3(1e-5));
      if(k<9.5){
        float ly=k<.5?(sd>.74?0.:1.):k<1.5?(sd>.8?2.:0.):k<2.5?2.:k<3.5?4.:k<4.5?2.:k<5.5?(sd>.5?0.:3.):1.;float ts=ly==4.?2.6:1.8;vec2 mu=w/ts+sd*3.;vec3 mt=txc(ly,mu);nn=txn(ly,mu)*.9;bc*=mt*(ly==0.?1.32:1.16);
        vec2 cs=vec2(3.1,3.1),a=vec2(.32,.28),b=vec2(.68,.76);float gf=0.,dp=.13;
        if(k>.5&&k<1.5){cs=vec2(2.7,3.6);a=vec2(.24,.24);b=vec2(.76,.8);dp=.24;if(w.y<3.7){cs=vec2(4.2,3.7);a=vec2(.05,.11);b=vec2(.95,.76);gf=1.;}}
        else if(k>1.5&&k<2.5){cs=vec2(1.9,3.6);a=vec2(.13,.24);b=vec2(.87,.84);dp=.3;}
        else if(k>2.5&&k<3.5){cs=vec2(6.,40.);a=vec2(.1,.075);b=vec2(.9,.1);}
        else if(k>4.5&&k<5.5){cs=vec2(4.,9.);a=vec2(.35,.22);b=vec2(.65,.75);dp=.3;}
        else if(k>5.5){a=vec2(2.);b=vec2(-1.);}
        vec2 q=w/cs,f=fract(q),id=floor(q);vec2 fw=fwidth(q)*.75+.0015;float has=k<.5?step(.3,h21(id*1.7+sd*17.)):step(.06,h21(id+sd*7.));if(gf>.5)has=1.;
        vec2 e=smoothstep(a-fw,a+fw,f)*(1.-smoothstep(b-fw,b+fw,f));float inn=e.x*e.y*has;float ar=0.;if(k>.5&&k<1.5&&gf<.5&&h21(vec2(sd*91.,3.))>.58){ar=1.;vec2 z=vec2((f.x-.5)/(b.x-.5),max(0.,f.y-(b.y-.15))/.15);inn*=1.-smoothstep(1.-fw.x*5.,1.+fw.x*5.,dot(z,z));}
        // trim, sills, lintels, grime
        vec2 ds=max(a-f,f-b)*cs;float dm=max(ds.x,ds.y);float tw=k<.5?.11:.0;if(tw>0.){float t=(1.-smoothstep(tw-.01,tw+.01,dm))*has*(1.-inn);bc=mix(bc,vec3(.82,.81,.77)*(.85+.15*vn(w*4.)),t*mix(1.,nr,.3));nn*=1.-t;}
        if(k<.5){float sh=step(.34,h21(vec2(sd*53.,1.)));float sx=abs(f.x-.5)*cs.x-(b.x-a.x)*.5*cs.x;float on=sh*has*step(.125,sx)*(1.-smoothstep(.52,.52+fw.x*3.,sx))*step(a.y-.02,f.y)*step(f.y,b.y+.02);float hc=h21(vec2(sd*17.,9.));vec3 sc=hc<.3?vec3(.02,.05,.035):hc<.55?vec3(.16,.02,.02):hc<.8?vec3(.018,.02,.025):vec3(.03,.05,.11);float lv=fract((f.y-a.y)*cs.y*15.);sc*=.75+.6*smoothstep(.1,.6,lv)*(1.-smoothstep(.85,1.,lv)*.8);float ed=min(sx-.125,.52-sx);sc*=mix(.8,1.,step(.045,ed));bc=mix(bc,sc*1.6,on);nn*=1.-on;nn.y+=on*(.5-lv)*.9*nr;float fd=1.-smoothstep(.42,.45,w.y);bc=mix(bc,txc(2.,w*.55)*vec3(.55,.52,.47)*(.8+.3*vn(w*2.)),fd);}
        if(k>.5&&k<2.5&&gf<.5){float si=step(-.0,ds.y)*step(f.y,a.y)*step(ds.y,.17)*step(ds.x,.1)*has,li=step(b.y,f.y)*step((f.y-b.y)*cs.y,.26)*step(ds.x,.12)*has;if(ar>.5){vec2 z=vec2((f.x-.5)*cs.x,max(0.,f.y-(b.y-.15))*cs.y);float rr=length(z/vec2((b.x-.5)*cs.x,.15*cs.y));li=step(1.,rr)*step(rr,1.34)*step(b.y-.15,f.y)*has;}bc=mix(bc,vec3(.55,.53,.49)*txc(2.,w*.7),max(si,li*.85)*(1.-inn));bc*=1.-.45*has*(1.-inn)*step(f.y,a.y-.05)*smoothstep(.55,0.,(a.y-f.y)*cs.y-.17)*step(ds.x,.02)*(.4+.6*vn(vec2(w.x*7.,w.y*.6)));}
        if(gf>.5&&f.y>.76){vec3 sg=vec3(.13,.16,.13);float z=h21(vec2(sd,floor(w.x/8.4)));sg=z<.2?vec3(.05,.13,.09):z<.4?vec3(.22,.035,.04):z<.6?vec3(.04,.075,.17):z<.8?vec3(.33,.27,.17):vec3(.06,.055,.05);bc=mix(sg*(.8+.3*vn(w*3.)),bc,step(.95,f.y));nn*=.1;bc*=1.-.6*(1.-smoothstep(.0,.02,abs(f.y-.95)));}
        bc*=mix(.6,1.,smoothstep(0.,1.1,w.y));bc*=.8+.32*vn(vec2(w.x*.45+sd*31.,w.y*.12));bc*=1.-.22*smoothstep(.55,.9,vn(vec2(w.x*3.5,w.y*.22+sd*9.)));
        if(inn>.002){
          vec3 V=normalize(vPw-cameraPosition);vec3 d=vec3(dot(V,Tw),V.y,max(-dot(V,gN),.04));vec2 g=(f-a)/(b-a);vec2 sz=(b-a)*cs;vec2 gp=g*sz+d.xy/d.z*dp*nr;vec2 gg=gp/sz;float rv=step(0.,gg.x)*step(gg.x,1.)*step(0.,gg.y)*step(gg.y,1.);
          vec3 wc;if(rv<.5){wc=bc*(gg.y>1.?.3:gg.y<0.?.95:.55);}
          else{
            float r1=h21(id*3.1+sd*11.),r2=h21(id*5.3+sd*3.);float mx=k<.5?1.:gf>.5?3.:k>1.5&&k<2.5?1.:2.,my=k<.5||(k<1.5&&gf<.5)?2.:1.;vec2 m=abs(fract(gg*vec2(mx,my)+vec2(.5))-.5)*sz/vec2(mx,my);float fr=min(min(m.x,m.y),min(min(gp.x,sz.x-gp.x),min(gp.y,sz.y-gp.y)));float fa=1.-smoothstep(.035,.035+fwidth(gp.x)+.004,fr);vec3 fc=k<.5?vec3(.78,.77,.73):gf>.5?vec3(.34,.33,.31):vec3(.17,.15,.13);
            // a furnished box behind the glass
            vec3 rs=vec3(cs.x,cs.y*.92,gf>.5?6.:3.6),o=vec3(a*cs+gp,0.);vec3 t3=vec3((d.x>0.?rs.x-o.x:o.x)/max(abs(d.x),1e-3),(d.y>0.?max(rs.y-o.y,.001):max(o.y,.001))/max(abs(d.y),1e-3),rs.z/d.z);float t=min(t3.x,min(t3.y,t3.z));vec3 h=o+d*t;vec3 wl=mix(vec3(.62,.55,.42),mix(vec3(.45,.55,.5),vec3(.62,.42,.36),r2),r1);
            vec3 ic=t==t3.y?(d.y>0.?vec3(.8):vec3(.24,.16,.1)*(.8+.4*step(.5,fract(h.x*2.5)))):t==t3.x?wl*.75:wl;if(t==t3.z){vec2 u=h.xy;ic*=1.-.55*step(u.y,gf>.5?2.2:1.05)*step(.35,fract(u.x*(.6+r2)+r1))*step(.25,h21(floor(vec2(u.x*3.,u.y*3.))+r1));if(gf>.5)ic=mix(ic,.34+.17*cos(6.28*(vec3(0.,.33,.67)+h21(floor(u*vec2(3.,2.6))+sd))),.55*step(u.y,2.4)*step(.2,fract(u.y*2.6)));}
            ic*=1.-.5*h.z/rs.z*(1.-uNight*.6);float cu=0.;if(gf<.5){float cw=r2*.42;cu=step(gg.x,cw)+step(1.-cw,gg.x);if(r1>.72)cu=max(cu,step(1.-(r2*.8),gg.y));vec3 cc=mix(vec3(.75,.7,.6),mix(vec3(.5,.24,.2),vec3(.3,.4,.45),r2),step(.6,h21(id+sd+4.)))*(.75+.25*sin(gp.x*46.));if(k>1.5&&k<2.5)cc=vec3(.6,.58,.52)*(.7+.3*step(.4,fract(gp.y*14.)));ic=mix(ic,cc,min(cu,1.)*.95);}
            float on=step(gf>.5?.3:k>1.5&&k<2.5?.6:.48,h21(id*2.3+sd*5.));vec3 lc=r1>.88?vec3(.55,.75,1.):gf>.5?vec3(1.,.86,.62):vec3(1.,.74,.42);em=ic*lc*uNight*on*(gf>.5?1.5:1.05)*(1.-fa)*(.6+.6*r2);
            wc=mix(ic*(gf>.5?.16:.085),fc,fa);glass=(1.-fa);}
          float lod=smoothstep(140.,420.,dist);vec3 fl=vec3(.05,.06,.07);wc=mix(wc,fl,lod*(1.-uNight*.0));bc=mix(bc,wc,inn);glass*=inn;em*=inn;nn*=1.-inn;
        }
        rg=mix(ly==4.?.5:.9,.045,glass);
      }else if(k<10.5){vec2 mu=vPw.xz*.24;bc=txc(6.,mu)*bc*1.7*(.7+.5*vn(vPw.xz*.3));nn=txn(6.,mu);}
      else if(k<11.5&&!gl_FrontFacing){bc=vec3(.62,.6,.55);}
      else if(k<11.5){bc*=txc(5.,w*vec2(.42,.55)+sd)*2.1*(.72+.45*vn(w*vec2(.5,.16)+sd*7.));nn=txn(5.,w*vec2(.42,.55)+sd);}
      else if(k<12.5){bc*=mix(1.,.0,step(.5,fract(w.x*1.6))*step(sd,.6))+step(.5,fract(w.x*1.6))*step(sd,.6)*vec3(.78,.74,.66)/max(bc,vec3(.02));bc*=.85+.25*vn(w*3.);em=bc*uNight*.12;}
      else if(k>13.5){if(fract(w.x*3.4)>.3&&w.y>.09&&w.y<.72&&dist<70.)discard;if(dist>=70.)bc*=.62;}
      else if(k<13.5){bc*=.7+.4*txc(11.,w.yx*.6).r*1.6;float pn=step(.12,fract(w.x*2.1))*step(.08,fract(w.y*1.05));bc*=.72+.28*pn;rg=.5;}
      diffuseColor.rgb=bc;nn*=1.-smoothstep(10.,60.,dist);if(k<9.5||k>12.5)gN=normalize(gN+(Tw*nn.x+vec3(0.,1.,0.)*nn.y)*.75);else if(k<10.5)gN=normalize(gN+vec3(nn.x,0.,-nn.y)*.6);else if(k<11.5){vec3 Tr=normalize(cross(vec3(0.,1.,0.),gN)+vec3(1e-5));gN=normalize(gN+(Tr*nn.x+cross(gN,Tr)*nn.y)*.6);}`;
    const mat = patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, envMapIntensity: .8, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide }), { v: 'attribute vec2 aU,aK;varying vec4 vB;varying vec3 vPw,vNw;', f: 'varying vec4 vB;varying vec3 vPw,vNw;' }, 'vB=vec4(aU,aK.x,aK.y/997.);vColor.rgb*=vColor.rgb;vPw=position;vNw=normal;', { color_fragment: frag, roughnessmap_fragment: 'roughnessFactor=rg;', normal_fragment_maps: 'normal=normalize((viewMatrix*vec4(gN,0.)).xyz);', emissivemap_fragment: 'totalEmissiveRadiance+=em;' });
    this.bMat = mat; const bufs = new Map(); this.wallGrid = new Map(); this.blGrid = new Map(); this.walls = []; const signs = []; const c3 = new THREE.Color();
    const tri = (B, a, b, c, uva, uvb, uvc, col, k, s) => { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; for (const [p, u] of [[a, uva], [b, uvb], [c, uvc]]) { B.p.push(p[0], p[1], p[2]); B.n.push(nx / l, ny / l, nz / l); B.c.push(col.r, col.g, col.b); B.b.push(u[0], u[1], k, s); } };
    const quad = (B, a, b, c, d, w, h0, h1, col, k, s, u0 = 0) => { tri(B, a, b, c, [u0, h0], [u0 + w, h0], [u0, h1], col, k, s); tri(B, b, d, c, [u0 + w, h0], [u0 + w, h1], [u0, h1], col, k, s); };
    const order = this.blds.map((b, i) => [this.chunks.indexOf(this.chunkAt(b.p[0][0], b.p[0][1])), i]).sort((a, b) => a[0] - b[0]); let curC = -1; const flush = () => { for (const [c, B] of bufs) { const n = B.p.length / 3, g = new THREE.BufferGeometry(), N = new Int8Array(n * 4), C = new Uint8Array(n * 4), Uv = new Float32Array(n * 2), K = new Uint16Array(n * 2); for (let i = 0; i < n; i++) { for (let j = 0; j < 3; j++) { N[i * 4 + j] = B.n[i * 3 + j] * 127; C[i * 4 + j] = Math.sqrt(Math.min(1, B.c[i * 3 + j])) * 255; } C[i * 4 + 3] = 255; Uv[i * 2] = B.b[i * 4]; Uv[i * 2 + 1] = B.b[i * 4 + 1]; K[i * 2] = B.b[i * 4 + 2]; K[i * 2 + 1] = Math.round(B.b[i * 4 + 3] * 997); } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(B.p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 4, true)); g.setAttribute('color', new THREE.BufferAttribute(C, 4, true)); g.setAttribute('aU', new THREE.BufferAttribute(Uv, 2)); g.setAttribute('aK', new THREE.BufferAttribute(K, 2)); const m = new THREE.Mesh(this.free(g), mat); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; this.group.add(m); c.o.push([m, 2600]); } bufs.clear(); };
    order.forEach(([oc, bi]) => { const b = this.blds[bi]; if (oc !== curC) { flush(); curC = oc; }
      const P = b.p, n = P.length; let lo = 1e9, hi = -1e9, cx = 0, cz = 0; for (const p of P) { const y = this.height(p[0], p[1]); lo = Math.min(lo, y); hi = Math.max(hi, y); cx += p[0] / n; cz += p[1] / n; }
      b.base = lo; b.top = Math.max(hi, lo + .3) + b.h; if (b.k === 4) return this.capB = b;
      const ch = this.chunkAt(cx, cz); let B = bufs.get(ch); if (!B) bufs.set(ch, B = { p: [], n: [], c: [], b: [] }); const s = (R() * 997 | 0) / 997, y0 = lo - 1, L = cols[b.k], col = c3.setHex(L[R() * L.length | 0], THREE.SRGBColorSpace).clone().multiplyScalar(.82 + R() * .25), rc = new THREE.Color().setHex(roofC[R() * 5 | 0], THREE.SRGBColorSpace);
      let u = 0, per = 0, best = null; b.s = s; b.yb = lo + (hi - lo) * .5; b.cx = cx; b.cz = cz; for (let i = 0; i < n; i++) { const a = P[i], c = P[(i + 1) % n], w = Math.hypot(c[0] - a[0], c[1] - a[1]); if (!best || w > best[2]) best = [a, c, w]; }
      for (let i = 0; i < n; i++) {
        const a = P[i], c = P[(i + 1) % n], w = Math.hypot(c[0] - a[0], c[1] - a[1]); per += w; if (w < .05) continue;
        quad(B, [a[0], y0, a[1]], [c[0], y0, c[1]], [a[0], b.top, a[1]], [c[0], b.top, c[1]], Math.max(1, Math.round(w / 3.1)) * 3.1, -1 - (hi - lo) * .5, b.top - lo - (hi - lo) * .5, col, b.k, s); u += w;
        const wi = this.walls.length; this.walls.push(a[0], a[1], c[0], c[1], b.top, y0); const m = Math.ceil(w / 10), ks = new Set(); for (let q = 0; q <= m; q++) { const x = lerp(a[0], c[0], q / m), z = lerp(a[1], c[1], q / m); for (const dx of [-3, 3]) for (const dz of [-3, 3]) ks.add(this.bk(x + dx, z + dz)); } for (const K of ks) { let G = this.wallGrid.get(K); if (!G) this.wallGrid.set(K, G = []); G.push(wi); }
      }
      const wh = c3.setHex([0xe9e6dc, 0xd8d2c2, 0xcfc4ae][s * 3 | 0], THREE.SRGBColorSpace).clone(), edgeBox = (a, c, y, h, o, cl, k, ex = 0) => { const w = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, dx = (c[0] - a[0]) / w, dz = (c[1] - a[1]) / w; const A = [a[0] - dx * ex, a[1] - dz * ex], C = [c[0] + dx * ex, c[1] + dz * ex], N = [-dz, dx]; const ox = N[0] * o, oz = N[1] * o; quad(B, [A[0] + ox, y, A[1] + oz], [C[0] + ox, y, C[1] + oz], [A[0] + ox, y + h, A[1] + oz], [C[0] + ox, y + h, C[1] + oz], w, 0, h, cl, k, s); quad(B, [A[0] + ox, y + h, A[1] + oz], [C[0] + ox, y + h, C[1] + oz], [A[0], y + h, A[1]], [C[0], y + h, C[1]], w, 0, o, cl, k, s); quad(B, [A[0], y, A[1]], [C[0], y, C[1]], [A[0] + ox, y, A[1] + oz], [C[0] + ox, y, C[1] + oz], w, 0, o, cl, k, s); };
      if (b.k === 1 || b.k === 2) { const cc = b.k === 2 ? col : s > .45 ? wh : col; for (let i = 0; i < n; i++) { const a = P[i], c = P[(i + 1) % n]; if (Math.hypot(c[0] - a[0], c[1] - a[1]) < 1.2) continue; edgeBox(a, c, b.top - .15, .95, .2, col, 6, .2); edgeBox(a, c, b.top + .55, .3, .42, cc, 6, .42); if (b.h > 6) edgeBox(a, c, b.top - .5, .14, .32, cc, 6, .32); } }
      if ((b.k === 1 || b.k === 0) && best && best[2] > 4.2 && this.density(cx, cz) > 1) { // front faces the nearest street
        const nd = this.nearNode(cx, cz, 5, 1); if (nd >= 0) { const [tx, tz] = this.nodes[nd]; let f = null, fd = -1e9; for (let i = 0; i < n; i++) { const a = P[i], c = P[(i + 1) % n], w = Math.hypot(c[0] - a[0], c[1] - a[1]); if (w < 4.2) continue; const nx = -(c[1] - a[1]) / w, nz = (c[0] - a[0]) / w, mx = (a[0] + c[0]) / 2, mz = (a[1] + c[1]) / 2, l = Math.hypot(tx - mx, tz - mz) || 1, q = (nx * (tx - mx) + nz * (tz - mz)) / l + Math.min(w, 12) * .02; if (q > fd) { fd = q; f = [a, c, w, nx, nz, mx, mz]; } }
          if (f && fd > .1) { const [a, c, w, nx, nz, mx, mz] = f, dx = (c[0] - a[0]) / w, dz = (c[1] - a[1]) / w, at = (u, o, y) => [a[0] + dx * u + nx * o, y, a[1] + dz * u + nz * o], gy = this.height(mx + nx, mz + nz);
            if (b.k === 0) { const pw = Math.min(w * .82, 7.5), u0 = (w - pw) / 2, u1 = u0 + pw, D = 2, fl = Math.max(lo + .45, gy + .35), g0 = Math.min(lo, this.height(mx + nx * D, mz + nz * D)) - .5, t2 = [dx, dz], bx = (u, o, y, hx, h, hz, cl, k = 6) => { const q = at(u, o, 0); this.box(quad, B, q[0], y, q[2], hx, h, hz, cl, k, s, t2); }; const dr = c3.setHex([0x7a2420, 0x2c4a3a, 0x31405c, 0xe8e2d4, 0x5a3a24][s * 5 | 0], THREE.SRGBColorSpace).clone(); const du = u0 + pw * (.3 + s * .4);
              if (s < .78 && this.kerb(mx + nx * 2.6, mz + nz * 2.6) > .6) { bx((u0 + u1) / 2, D / 2, g0, pw / 2, fl - g0, D / 2, c3.setHex(0x8f8a80).clone(), 6); const y1 = fl + 2.35; for (const q of [0, .34, .66, 1]) bx(lerp(u0 + .12, u1 - .12, q), D - .12, fl, .07, 2.35, .07, wh); quad(B, at(u0 - .2, D + .25, y1), at(u1 + .2, D + .25, y1), at(u0 - .2, 0, y1 + .85), at(u1 + .2, 0, y1 + .85), pw, 0, D, rc, 11, s); quad(B, at(u1 + .2, D + .25, y1 - .16), at(u0 - .2, D + .25, y1 - .16), at(u1 + .2, 0, y1 - .1), at(u0 - .2, 0, y1 - .1), pw, 0, D, wh, 6, s); bx((u0 + u1) / 2, D + .1, y1 - .18, pw / 2 + .2, .2, .06, wh); for (const [p, q] of [[u0 + .1, du - .7], [du + .7, u1 - .1]]) if (q - p > .5) { bx((p + q) / 2, D - .12, fl + .78, (q - p) / 2, .07, .04, wh); quad(B, at(p, D - .12, fl + .02), at(q, D - .12, fl + .02), at(p, D - .12, fl + .8), at(q, D - .12, fl + .8), q - p, 0, .78, wh, 14, s); } for (let i = 0; i < 3; i++) bx(du, D + .2 + i * .3, g0, .75, Math.max(.1, fl - g0 - .17 * (i + 1)), .16, c3.setHex(0x9b968b).clone()); }
              const p = at(du, .05, fl + .02), q = at(du - .48, .05, fl), z = at(du + .48, .05, fl); quad(B, q, z, [q[0], fl + 2.08, q[2]], [z[0], fl + 2.08, z[2]], .96, 0, 2.08, dr, 13, s); }
            else if (w > 7 && this.density(cx, cz) > 9) { const nA = Math.floor(w / 4.2), ac = [0x1f4a38, 0x6e1f22, 0x24406b, 0x8a6a2c, 0x33363a, 0x7d3b1c][s * 6 | 0]; for (let i = 0; i < nA; i++) if (h01(s * 99 + i * 7.3) > .45) { const c0 = i * 4.2 + .15, cz_ = c0 + 3.9, y = lo + 3.05, cl = c3.setHex(ac, THREE.SRGBColorSpace).clone(); if (y < gy + 2.2) continue; quad(B, at(c0, 1.25, y - .55), at(cz_, 1.25, y - .55), at(c0, .03, y + .1), at(cz_, .03, y + .1), 3.9, 0, 1.4, cl, 12, s); quad(B, at(cz_, 1.25, y - .56), at(c0, 1.25, y - .56), at(cz_, .03, y + .09), at(c0, .03, y + .09), 3.9, 0, 1.4, cl, 12, s); quad(B, at(c0, 1.25, y - .8), at(cz_, 1.25, y - .8), at(c0, 1.25, y - .55), at(cz_, 1.25, y - .55), 3.9, 0, .25, cl, 12, s); } } } } }
      const ks = new Set(); let mx0 = 1e9, mx1 = -1e9, mz0 = 1e9, mz1 = -1e9; for (const p of P) { mx0 = Math.min(mx0, p[0]); mx1 = Math.max(mx1, p[0]); mz0 = Math.min(mz0, p[1]); mz1 = Math.max(mz1, p[1]); } for (let x = mx0; x < mx1 + 24; x += 24) for (let z = mz0; z < mz1 + 24; z += 24) ks.add(this.bk(x, z)); for (const K of ks) { let G = this.blGrid.get(K); if (!G) this.blGrid.set(K, G = []); G.push(bi); } b.cx = cx; b.cz = cz;
      // roof: gable over the oriented box, or flat
      const [A, C, W] = best, tx = (C[0] - A[0]) / W, tz = (C[1] - A[1]) / W; let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9, ar = 0; for (let i = 0; i < n; i++) { const p = P[i], q = P[(i + 1) % n], U_ = (p[0] - cx) * tx + (p[1] - cz) * tz, V = -(p[0] - cx) * tz + (p[1] - cz) * tx; u0 = Math.min(u0, U_); u1 = Math.max(u1, U_); v0 = Math.min(v0, V); v1 = Math.max(v1, V); ar += p[0] * q[1] - q[0] * p[1]; } ar = Math.abs(ar) / 2; const box = (u1 - u0) * (v1 - v0);
      if ((b.k === 0 || b.k === 6 || b.k === 5) && ar / box > .8) {
        const lw = u1 - u0 >= v1 - v0, sp = lw ? v1 - v0 : u1 - u0, rise = Math.min(b.k === 5 ? 9 : 4, sp * (b.k === 5 ? .7 : b.k === 6 ? .22 : .32 + s * .14)), o = .45, pt = (U_, V, y) => [cx + tx * U_ - tz * V, y, cz + tz * U_ + tx * V], T = b.top, dr = o * rise / (sp / 2);
        const q = lw ? (a, c, y) => pt(a, c, y) : (a, c, y) => pt(c, a, y), a0 = lw ? u0 : v0, a1 = lw ? u1 : v1, c0 = lw ? v0 : u0, c1 = lw ? v1 : u1, cm = (c0 + c1) / 2, sl = Math.hypot(sp / 2, rise), len = a1 - a0 + 2 * o;
        const e1 = q(a0 - o, c0 - o, T - dr), e2 = q(a1 + o, c0 - o, T - dr), e3 = q(a0 - o, c1 + o, T - dr), e4 = q(a1 + o, c1 + o, T - dr), r1 = q(a0 - o, cm, T + rise), r2 = q(a1 + o, cm, T + rise);
        const up = (a, b_, c, d) => { const nY = (b_[2] - a[2]) * (c[0] - a[0]) - (b_[0] - a[0]) * (c[2] - a[2]); if (nY > 0) quad(B, a, b_, c, d, len, 0, sl, rc, 11, s); else quad(B, b_, a, d, c, len, 0, sl, rc, 11, s); }; up(e1, e2, r1, r2); up(e4, e3, r2, r1); if (b.k !== 5) { const fa = (a, c, d = .2) => quad(B, [a[0], a[1] - d, a[2]], [c[0], c[1] - d, c[2]], a, c, 1, 0, d, wh, 6, s); fa(e1, e2); fa(e4, e3); fa(e1, r1); fa(r1, e3); fa(e2, r2); fa(r2, e4); }
        for (const a of [a0, a1]) { const g1 = q(a, c0, T), g2 = q(a, c1, T), g3 = q(a, cm, T + rise); tri(B, g1, g2, g3, [0, 50], [sp, 50], [sp / 2, 50 + rise], col, 6, s); tri(B, g2, g1, g3, [0, 50], [sp, 50], [sp / 2, 50 + rise], col, 6, s); }
        if (b.k === 0 && s > .5) { const c = q(lerp(a0, a1, .3), cm, 0), m = .45, br = c3.setHex(0x7a4334).clone(); this.box(quad, B, c[0], T + rise * .3, c[2], m, rise * .7 + 1, m, br, 6, s); }
        if (b.k === 5) { const f = q(a1 + (s > .5 ? 0 : 0) - 2.2, cm, 0); this.box(quad, B, f[0], T - 2, f[2], 1.9, 10 + s * 6, 1.9, col, 5, s, [tx, tz]); const y = T + 8 + s * 6, r = 2.1; const c = [[-r, -r], [r, -r], [r, r], [-r, r]].map(([i, j]) => [f[0] + tx * i - tz * j, y, f[2] + tz * i + tx * j]); for (let i = 0; i < 4; i++) tri(B, c[(i + 1) % 4], c[i], [f[0], y + 11, f[2]], [0, 0], [4, 0], [2, 9], rc, 11, s); }
      } else if ((b.k === 0 || b.k === 6 || b.k === 5) && n < 40) { // hipped roof: every wall slopes up to a short ridge
        const lw = u1 - u0 >= v1 - v0, hl = Math.max(0, Math.abs((u1 - u0) - (v1 - v0)) / 2) * .9, um = (u0 + u1) / 2, vm = (v0 + v1) / 2, rise = Math.min(3.8, Math.min(u1 - u0, v1 - v0) * .3), T = b.top, pt = (U_, V, y) => [cx + tx * U_ - tz * V, y, cz + tz * U_ + tx * V], rd = (x, z) => { const U_ = (x - cx) * tx + (z - cz) * tz, V = -(x - cx) * tz + (z - cz) * tx; return lw ? pt(clamp(U_, um - hl, um + hl), vm, T + rise) : pt(um, clamp(V, vm - hl, vm + hl), T + rise); };
        for (let i = 0; i < n; i++) { const a = P[i], c = P[(i + 1) % n], w = Math.hypot(c[0] - a[0], c[1] - a[1]); if (w < .05) continue; const nx = -(c[1] - a[1]) / w * .4, nz = (c[0] - a[0]) / w * .4, ra = rd(a[0], a[1]), rcx = rd(c[0], c[1]), A = [a[0] + nx, T - .14, a[1] + nz], Cc = [c[0] + nx, T - .14, c[1] + nz], sl = Math.hypot((ra[0] + rcx[0]) / 2 - (a[0] + c[0]) / 2, rise, (ra[2] + rcx[2]) / 2 - (a[1] + c[1]) / 2); quad(B, A, Cc, ra, rcx, w, 0, sl, rc, 11, s); }
      } else {
        const sh = P.map(p => new THREE.Vector2(p[0], p[1])), f = THREE.ShapeUtils.triangulateShape(sh, []); const gr = c3.setHex([0x77736c, 0x5e5c58, 0x8b867c, 0x4c4b49][s * 4 | 0]).clone();
        for (const [i, j, k] of f) { const a = P[i], q = P[j], c = P[k], up = (q[1] - a[1]) * (c[0] - a[0]) - (q[0] - a[0]) * (c[1] - a[1]) > 0; const t = up ? [a, q, c] : [a, c, q]; tri(B, [t[0][0], b.top, t[0][1]], [t[1][0], b.top, t[1][1]], [t[2][0], b.top, t[2][1]], [0, 0], [0, 0], [0, 0], gr, 10, s); }
        if (b.k === 1 || b.k === 2) { const m = Math.min(5, ar / 220 | 0) + (b.k === 2 ? 1 : 0); for (let i = 0; i < m; i++) { const x = lerp(u0, u1, .2 + R() * .6), v = lerp(v0, v1, .2 + R() * .6), X = cx + tx * x - tz * v, Z = cz + tz * x + tx * v; if (this.pip(P, X, Z)) this.box(quad, B, X, b.top, Z, 1 + R() * 1.6, 1.2 + R() * (b.k === 2 ? 4 : 1.4), 1 + R() * 1.6, gr, 10, s, [tx, tz]); } }
        if (b.k === 1 && this.density(cx, cz) > 10 && best[2] > 7 && R() < .13) signs.push([best, b, R()]);
      }
    });
    flush();
    this.walls = new Float32Array(this.walls); this.buildSigns(signs);
  }
  box(quad, B, x, y, z, hx, h, hz, col, k, s, t = [1, 0]) { const c = [[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]].map(([i, j]) => [x + t[0] * i - t[1] * j, z + t[1] * i + t[0] * j]); for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4], w = Math.hypot(a[0] - b[0], a[1] - b[1]); quad(B, [b[0], y, b[1]], [a[0], y, a[1]], [b[0], y + h, b[1]], [a[0], y + h, a[1]], w, 0, h, col, k, s); } quad(B, [c[3][0], y + h, c[3][1]], [c[2][0], y + h, c[2][1]], [c[0][0], y + h, c[0][1]], [c[1][0], y + h, c[1][1]], hx, 0, hz, col, 10, s); }
  buildSigns(list) {
    const T = ['DINER', 'ARCADE', 'PAWN', 'BOWLING', 'BAR-B-Q', 'VIDEO', 'MOTEL', 'RECORDS', 'BAIL BONDS', 'PIEROGIES', 'BIG HAIR', 'HOT DOGS', 'SKATE', 'BAIT + TAPES', 'LOUNGE', 'TV REPAIR'], C = ['#ff5a36', '#ffc02e', '#43e0d0', '#ff4f9a', '#7dff8a', '#ffd9a0', '#58a6ff', '#ff8a2a'];
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 1024; const g = cv.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle';
    T.forEach((t, i) => { const x = i % 2 * 512, y = (i >> 1) * 128, c = C[i % 8]; g.fillStyle = '#17121c'; g.fillRect(x, y, 512, 128); g.shadowColor = c; g.shadowBlur = 16; g.strokeStyle = c; g.lineWidth = 6; g.strokeRect(x + 14, y + 14, 484, 100); g.fillStyle = c; let s = 78; do g.font = `${s -= 4}px Bungee, Impact, sans-serif`; while (g.measureText(t).width > 440); g.fillText(t, x + 256, y + 70); g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.55)'; g.font = `${s - 1}px Bungee, Impact, sans-serif`; g.globalAlpha = .5; g.fillText(t, x + 256, y + 70); g.globalAlpha = 1; });
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; const p = [], u = [], n = [];
    for (const [[a, c, w], b, r] of list) { const W = Math.min(w * .8, 7), H = W / 4, mx = (a[0] + c[0]) / 2, mz = (a[1] + c[1]) / 2, dx = (c[0] - a[0]) / w, dz = (c[1] - a[1]) / w; let nx = dz, nz = -dx; if (this.pip(b.p, mx + nx * .5, mz + nz * .5)) { nx = -nx; nz = -nz; } const rx = nz, rz = -nx, y = Math.min(b.top - H - .1, this.height(mx, mz) + 4.1), i = r * 97 % T.length | 0, U0 = i % 2 * .5, V1 = 1 - (i >> 1) / 8, V0 = V1 - 1 / 8, X = mx + nx * .25, Z = mz + nz * .25; const q = [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]; for (const [s, t] of q) { p.push(X + rx * s * W / 2, y + t * H, Z + rz * s * W / 2); u.push(U0 + (s + 1) / 4, t ? V1 : V0); n.push(nx, 0, nz); } }
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); ge.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); ge.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); this.signMat = new THREE.MeshStandardMaterial({ map: tx, emissiveMap: tx, emissive: 0xffffff, emissiveIntensity: .5, roughness: .6, side: THREE.DoubleSide }); const m = new THREE.Mesh(ge, this.signMat); m.frustumCulled = false; this.scene.add(m);
  }
  buildCapitol() {
    const [cx, cz] = this.capitol, b = this.capB, y = b.base, P = b.p; const g = new THREE.Group(), st = new THREE.MeshStandardMaterial({ color: 0xe9e2cf, roughness: .8 }), gold = new THREE.MeshStandardMaterial({ color: 0xffc23c, metalness: .95, roughness: .24, emissive: 0x7a4a08, emissiveIntensity: .25 }), dk = new THREE.MeshStandardMaterial({ color: 0x39424a, roughness: .3 }); this.gold = gold;
    const sh = new THREE.Shape(P.map(p => new THREE.Vector2(p[0], -p[1]))), body = new THREE.ExtrudeGeometry(sh, { depth: 19, bevelEnabled: false }); body.rotateX(-Math.PI / 2); const m = new THREE.Mesh(body, st); m.position.y = y - .5; g.add(m); b.top = y + 18.5;
    let mx0 = 1e9, mx1 = -1e9; const add = (ge, ma, h, dx = 0, dz = 0) => { const o = new THREE.Mesh(ge, ma); o.position.set(cx + dx, y + h, cz + dz); g.add(o); return o; };
    // window bays round the walls
    const wg = [], nq = P.length; for (let i = 0; i < nq; i++) { const a = P[i], c = P[(i + 1) % nq], w = Math.hypot(c[0] - a[0], c[1] - a[1]), k = Math.floor(w / 4.2); for (let q = 0; q < k; q++) { const t = (q + .5) / k; for (const [h, H] of [[2.2, 3.4], [7.4, 4.4], [13.2, 2.8]]) { const x = new THREE.BoxGeometry(1.7, H, .3); x.rotateY(-Math.atan2(c[1] - a[1], c[0] - a[0])); x.translate(lerp(a[0], c[0], t), y + h + H / 2, lerp(a[1], c[1], t)); wg.push(x); } } this.pushWall(a, c, b.top, y - 2); } if (wg.length) g.add(new THREE.Mesh(mergeGeometries(wg), dk));
    add(new THREE.BoxGeometry(32, 6, 32), st, 21); add(new THREE.CylinderGeometry(14.5, 15.5, 5, 32), st, 26); add(new THREE.CylinderGeometry(10.5, 10.5, 15, 32), dk, 36);
    const col = []; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832, c = new THREE.CylinderGeometry(.75, .85, 14, 8); c.translate(cx + Math.cos(a) * 12.8, y + 35.5, cz + Math.sin(a) * 12.8); col.push(c); } g.add(new THREE.Mesh(mergeGeometries(col), st)); add(new THREE.CylinderGeometry(14.4, 13.8, 2.2, 32), st, 43.6); add(new THREE.CylinderGeometry(11.8, 12.4, 4, 32), st, 46.6);
    const prof = []; for (let i = 0; i <= 18; i++) { const t = i / 18 * Math.PI / 2; prof.push(new THREE.Vector2(Math.cos(t) * 12 + 1.2 * Math.sin(t), Math.sin(t) * 19)); } const dome = new THREE.LatheGeometry(prof, 32); add(dome, gold, 48.4); const rib = []; for (let i = 0; i < 16; i++) { const pts = []; for (let k = 0; k <= 10; k++) { const t = k / 10 * 1.5, r = Math.cos(t) * 12.15 + 1.2 * Math.sin(t); pts.push(new THREE.Vector3(Math.cos(i / 8 * Math.PI) * r + cx, Math.sin(t) * 19.1 + y + 48.4, Math.sin(i / 8 * Math.PI) * r + cz)); } rib.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, .22, 4)); } g.add(new THREE.Mesh(mergeGeometries(rib), gold));
    add(new THREE.CylinderGeometry(2.6, 3, 7, 16), st, 70.5); add(new THREE.SphereGeometry(2.7, 16, 10, 0, 6.3, 0, 1.6), gold, 74); add(new THREE.CylinderGeometry(.12, .3, 9, 6), gold, 80); g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); this.scene.add(g);
    this.capLight = new THREE.PointLight(0xffc070, 0, 130, 1.2); this.capLight.position.set(cx, y + 60, cz + 32); this.scene.add(this.capLight);
  }
  pushWall(a, c, top, bot) { const i = this.walls.length; const W = new Float32Array(i + 6); W.set(this.walls); W.set([a[0], a[1], c[0], c[1], top, bot], i); this.walls = W; const w = Math.hypot(c[0] - a[0], c[1] - a[1]), m = Math.ceil(w / 10); const ks = new Set(); for (let q = 0; q <= m; q++) for (const dx of [-3, 3]) for (const dz of [-3, 3]) ks.add(this.bk(lerp(a[0], c[0], q / m) + dx, lerp(a[1], c[1], q / m) + dz)); for (const K of ks) { let G = this.wallGrid.get(K); if (!G) this.wallGrid.set(K, G = []); G.push(i); } }

  // ---------- trees, lamps, signals
  tk(x, z) { return ((x - this.X0) / 96 | 0) * 1000 + ((z - this.Z0) / 96 | 0); }
  buildTrees() {
    const R = rng(11); this.treeTiles = new Map(); let n = 0; const clear = (x, z) => { const L = this.wallGrid.get(this.bk(x, z)), W = this.walls; if (L) for (const i of L) { const ax = W[i], az = W[i + 1], dx = W[i + 2] - ax, dz = W[i + 3] - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < 3.4) return false; } const B = this.blGrid.get(this.bk(x, z)); if (B) for (const i of B) if (this.pip(this.blds[i].p, x, z)) return false; return true; };
    const rg = new Map(); for (const w of this.roads) for (let k = 1; k < w.i.length; k++) { const a = this.nodes[w.i[k - 1]], b = this.nodes[w.i[k]], L = Math.hypot(a[0] - b[0], a[1] - b[1]), m = Math.ceil(L / 8), s = [a[0], a[1], b[0], b[1], w.w / 2 + (w.sw ? 3 : 1.6)]; const ks = new Set(); for (let q = 0; q <= m; q++) for (const dx of [-7, 7]) for (const dz of [-7, 7]) ks.add(this.bk(lerp(a[0], b[0], q / m) + dx, lerp(a[1], b[1], q / m) + dz)); for (const K of ks) { let G = rg.get(K); if (!G) rg.set(K, G = []); G.push(s); } }
    const road = (x, z) => { const L = rg.get(this.bk(x, z)); if (L) for (const [ax, az, bx, bz, r] of L) { const dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < r) return false; } return true; }; this.offRoad = road;
    const rw = this.runway, air = (x, z) => { if (!rw) return true; const dx = rw.b[0] - rw.a[0], dz = rw.b[1] - rw.a[1], t = clamp(((x - rw.a[0]) * dx + (z - rw.a[1]) * dz) / (rw.len * rw.len), -.1, 1.1); return Math.hypot(x - rw.a[0] - dx * t, z - rw.a[1] - dz * t) > 85; };
    for (let j = 0; j < this.CH; j++) for (let i = 0; i < this.CW; i++) { const k = j * this.CW + i, f = this.forest[k >> 3] >> (7 - (k & 7)) & 1, x = this.X0 + (i + R()) * this.CS, z = this.Z0 + (j + R()) * this.CS, r = R(); if (!f && r > .1) continue; if (f && r > .8) continue; const y = this.height(x, z); if (y < 2.4 || !air(x, z) || !road(x, z) || !clear(x, z)) continue; const K = this.tk(x, z); let T = this.treeTiles.get(K); if (!T) this.treeTiles.set(K, T = []); T.push(x, y - .2, z, (f ? 1.05 : .7) + R() * .6, R()); n++; }
    this.nTrees = n;
    this.flora.build(this.scene, U.time, 520, 1300, 15000);
    this.pal = [0x9c3d1c, 0xb4541f, 0xc6742a, 0xcf9a34, 0xc4a23f, 0x7d3320, 0x8a8a3e, 0x6b7a3a, 0xa9602c, 0x5c6c3a, 0xb98a35, 0x8c4a26].map(h => new THREE.Color(h).multiplyScalar(1.5)); this.pineC = new THREE.Color(.95, 1, .85); this.pineF = new THREE.Color(.34, .44, .24); this.tp = new THREE.Vector3(1e9, 0, 0);
    this.gN = 9000; this.grass = new THREE.InstancedMesh(grassGeo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: THREE.DoubleSide, envMapIntensity: .4 }), this.gN); { const g = this.grass; g.count = 0; g.frustumCulled = false; g.receiveShadow = true; g.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.gN * 3), 3); g.material.onBeforeCompile = s => { s.uniforms.uTime = U.time; s.vertexShader = 'uniform float uTime;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvec3 ip=instanceMatrix[3].xyz;transformed.xz+=vec2(sin(uTime*1.7+ip.x*.6),cos(uTime*1.4+ip.z*.6))*position.y*position.y*.9;'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);'); }; this.scene.add(g); this.gp = new THREE.Vector3(1e9, 0, 0); }
  }
  maskAt(x, z) { const i = (x - this.X0) / 3 | 0, j = (z - this.Z0) / 3 | 0; return i < 0 || j < 0 || i >= this.mW || j >= this.mH ? 1 : this.mk[j * this.mW + i]; }
  updateGrass(p) { const g = this.grass; if (this.quality === 0) { g.count = 0; return; } const dx = p.x - this.gp.x, dz = p.z - this.gp.z; if (dx * dx + dz * dz < 16) return; this.gp.copy(p); const R = this.quality > 1 ? 21 : 14, S = .37; let n = 0; const m = _m, c = _c; for (let i = Math.floor((p.x - R) / S); i <= (p.x + R) / S && n < this.gN; i++) for (let j = Math.floor((p.z - R) / S); j <= (p.z + R) / S && n < this.gN; j++) { const r = h01(i * 1.31 + j * 7.17), x = (i + r) * S, z = (j + h01(i * 3.7 - j * 1.9)) * S, d = Math.hypot(x - p.x, z - p.z); if (d > R || r < .22 || this.maskAt(x, z) !== 0) continue; if (this.kerb(x, z) < 2.1) continue; const y = this.height(x, z); if (y < 1.2) continue; const k = (.42 + r * .5) * clamp((R - d) / 5, .15, 1); m.makeRotationY(r * 60); m.scale(_v.set(1.1, k * (r > .93 ? 2 : 1), 1.1)); m.setPosition(x, y, z); g.setMatrixAt(n, m); c.setRGB(.24 + r * .12, .28 + r * .07, .085); g.setColorAt(n++, c); } g.count = n; g.instanceMatrix.needsUpdate = true; g.instanceColor.needsUpdate = true; }
  buildProps() {
    const im = (g, m, n) => { const o = new THREE.InstancedMesh(g, m, n); o.count = 0; o.frustumCulled = false; this.scene.add(o); return o; }, pole = new THREE.CylinderGeometry(.07, .11, 7.4, 6); pole.translate(0, 3.7, 0); const arm = new THREE.BoxGeometry(.08, .08, 2); arm.translate(0, 7.35, .95); const hd = new THREE.BoxGeometry(.3, .14, .7); hd.translate(0, 7.3, 1.9);
    const metal = new THREE.MeshStandardMaterial({ color: 0x59605f, roughness: .5, metalness: .6 }); this.lampM = im(mergeGeometries([pole, arm]), metal, 420); this.lampM.castShadow = true; this.bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff0cc, emissive: 0xffa64a, emissiveIntensity: 0 }); this.bulbM = im(hd, this.bulbMat, 420);
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.42)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); this.glow = new THREE.CanvasTexture(cv);
    this.poolMat = new THREE.MeshBasicMaterial({ map: this.glow, color: 0xff9a45, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -30, fog: false }); const pl = new THREE.PlaneGeometry(17, 17); pl.rotateX(-Math.PI / 2); pl.translate(0, .2, 1.9); this.poolM = im(pl, this.poolMat, 420); this.poolM.renderOrder = 2;
    this.lampG = new Map(); for (const l of this.lamps) { const k = this.tk(l[0], l[1]); let a = this.lampG.get(k); if (!a) this.lampG.set(k, a = []); a.push(l); }
    { const G = propGeos(), pm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: .15 }); this.pm_ = ['hydrant', 'mailbox', 'trash', 'bench', 'meter', 'news', 'dumpster', 'pole', 'xfmr'].map(k => { const o = im(G[k], pm, 160); o.castShadow = o.receiveShadow = true; return o; }); this.pn = new Int32Array(9); const grp = L => { const M = new Map(); for (const q of L) { const k = this.tk(q[0], q[1]); let a = M.get(k); if (!a) M.set(k, a = []); a.push(q); } return M; }; this.propG = grp(this.props); this.poleG = grp(this.poles);
      const W = new Map(); for (const [a, b] of this.spans) { const c = this.chunkAt(a[0], a[1]); let A = W.get(c); if (!A) W.set(c, A = []); for (const [o, h] of [[-1.1, 9.82], [-.4, 9.82], [.4, 9.82], [1.1, 9.82], [-.8, 8.9], [.8, 8.9], [.12, 7.1], [.12, 6.6]]) { const at = q => [q[0] + Math.cos(q[2]) * o, q[3] + h, q[1] - Math.sin(q[2]) * o], p = at(a), q = at(b); let pv = p; for (let i = 1; i <= 7; i++) { const t = i / 7, n = [lerp(p[0], q[0], t), lerp(p[1], q[1], t) - Math.sin(t * Math.PI) * (h < 8 ? .75 : .55), lerp(p[2], q[2], t)]; A.push(...pv, ...n); pv = n; } } } const wm = new THREE.LineBasicMaterial({ color: 0x17181a, transparent: true, opacity: .8 }); for (const [c, A] of W) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(A, 3)); const o = new THREE.LineSegments(this.free(g), wm); o.matrixAutoUpdate = false; this.group.add(o); c.o.push([o, 260]); } }
    // traffic signals
    const sp = new THREE.CylinderGeometry(.1, .14, 6, 6); sp.translate(0, 3, 0); const sa = new THREE.BoxGeometry(.1, .1, 4.4); sa.translate(0, 5.9, 2.1); const sb = new THREE.BoxGeometry(.4, 1.1, .35); sb.translate(0, 5.4, 4); this.sigM = im(mergeGeometries([sp, sa, sb]), new THREE.MeshStandardMaterial({ color: 0x3c3f38, roughness: .6 }), 260); const lp = new THREE.SphereGeometry(.13, 8, 6); this.sigL = im(lp, new THREE.MeshBasicMaterial({ toneMapped: false }), 260); this.sigL.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(780), 3); this.sig = [];
    for (const n of this.sigSet.keys()) for (const e of this.adj[n]) { if (e.w.c > 5) continue; const p = this.nodes[n], q = this.nodes[e.to], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < 1 || (!this.adj[e.to].some(k => k.to === n && k.f))) continue; const dx = (q[0] - p[0]) / L, dz = (q[1] - p[1]) / L, hw = e.w.w / 2 + 1, back = 7, x = p[0] - dx * back * -1 + dz * hw, z = p[1] - dz * back * -1 - dx * hw; this.sig.push({ x, z, y: this.height(x, z), a: Math.atan2(-dz, dx), ax: Math.abs(dx) > Math.abs(dz) ? 0 : 1, dx, dz }); }
  }
  green(ax, t = U.time.value) { const p = t % 22; return ax === 0 ? (p < 9 ? 2 : p < 11 ? 1 : 0) : (p >= 11 && p < 20 ? 2 : p >= 20 ? 1 : 0); }
  clearTrees(x, z, r) { for (const T of this.treeTiles.values()) for (let i = 0; i < T.length; i += 5) if (Math.hypot(T[i] - x, T[i + 2] - z) < r) T[i] = T[i + 2] = 1e8; this.tp.set(1e9, 0, 0); }
  updateTrees(p) {
    if (this.tp.distanceToSquared(p) < 100) return; this.tp.copy(p); const m = new THREE.Matrix4(), F = this.flora.t, [D0, D1, far] = [[0, 38, 750], [26, 80, 1200], [42, 125, 1700]][this.quality]; let b = 0; const R = Math.ceil(far / 96), ci = (p.x - this.X0) / 96 | 0, cj = (p.z - this.Z0) / 96 | 0, tiles = [], cnt = F.map(() => [0, 0]), aK = this.flora.far.geometry.attributes.aK;
    for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) { const d = Math.hypot(i, j); if (d <= R) tiles.push([d, (ci + i) * 1000 + cj + j]); } tiles.sort((x, y) => x[0] - y[0]); const thin = this.quality === 0 ? 2 : 1;
    for (const [d, k] of tiles) { const T = this.treeTiles.get(k); if (!T) continue; for (let i = 0; i < T.length; i += 5 * (d > 6 ? thin : 1)) { const x = T[i], y = T[i + 1], z = T[i + 2], s = T[i + 3], r = T[i + 4], q = r * 1000 % 1, pine = q > .9, K = pine ? 5 : q < .2 ? 0 : q < .4 ? 1 : q < .58 ? 2 : q < .76 ? 3 : 4, c = pine ? this.pineC : this.pal[r * 12 | 0], D = Math.hypot(x - p.x, z - p.z), H = HGT[K] * s * (.82 + r * .3); m.makeRotationY(r * 40); m.scale(_v.set(H * (.92 + q * .2), H, H * (.92 + q * .2))); m.setPosition(x, y, z); const t = F[K], n = cnt[K]; if (D < D0 && n[0] < 520) { t.m[0].setMatrixAt(n[0], m); t.m[1].setMatrixAt(n[0], m); t.m[1].setColorAt(n[0]++, c); } else if (D < D1 && n[1] < 1300) { t.m[2].setMatrixAt(n[1], m); t.m[3].setMatrixAt(n[1], m); t.m[3].setColorAt(n[1]++, c); } else if (b < 15000 && D < far) { this.flora.far.setMatrixAt(b, m); this.flora.far.setColorAt(b, pine ? this.pineF : c); aK.array[b++] = K; } } }
    F.forEach((t, K) => { t.m[0].count = t.m[1].count = cnt[K][0]; t.m[2].count = t.m[3].count = cnt[K][1]; for (const o of t.m) if (o.count) { o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; } }); const f = this.flora.far; f.count = b; f.instanceMatrix.needsUpdate = f.instanceColor.needsUpdate = aK.needsUpdate = true;
    this.pn.fill(0); const near = this.quality ? 130 : 70, pk = (a, x, y, z, ry) => { const o = this.pm_[a]; if (this.pn[a] >= o.instanceMatrix.count) return; m.makeRotationY(ry); m.setPosition(x, y, z); o.setMatrixAt(this.pn[a]++, m); }; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const kk = (ci + i) * 1000 + cj + j, A = this.propG.get(kk), B = this.poleG.get(kk); if (A) for (const q of A) { if (q.dead) continue; if (Math.hypot(q[0] - p.x, q[1] - p.z) > near) continue; const u = q[3], big = q[4] > 24; pk(u < .13 ? 0 : u < .2 ? 1 : u < .4 ? 2 : u < .5 ? 3 : big && u < .85 ? 4 : u < .92 ? 5 : 2, q[0], this.height(q[0], q[1]) + .2, q[1], q[2]); } if (B) for (const q of B) { if (q.dead) continue; pk(7, q[0], q[3], q[1], q[2]); if (q[4]) pk(8, q[0], q[3], q[1], q[2]); } } this.pm_.forEach((o, i) => { o.count = this.pn[i]; o.instanceMatrix.needsUpdate = true; });
    let n = 0; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const L = this.lampG.get((ci + i) * 1000 + cj + j); if (L) for (const l of L) { if (n >= 420) break; if (l.dead) continue; m.makeRotationY(l[2]); m.setPosition(l[0], this.height(l[0], l[1]), l[1]); this.lampM.setMatrixAt(n, m); this.bulbM.setMatrixAt(n, m); this.poolM.setMatrixAt(n, m); n++; } } for (const o of [this.lampM, this.bulbM, this.poolM]) { o.count = n; o.instanceMatrix.needsUpdate = true; }
    this.sigNear = this.sig.filter(s => !s.dead && Math.hypot(s.x - p.x, s.z - p.z) < 300).slice(0, 260); this.sigNear.forEach((s, i) => { m.makeRotationY(Math.atan2(-s.dz, s.dx)); m.setPosition(s.x, s.y, s.z); this.sigM.setMatrixAt(i, m); }); this.sigM.count = this.sigL.count = this.sigNear.length; this.sigM.instanceMatrix.needsUpdate = true;
  }
  detail(p) { if (!this.kit) { const b = new Set(this.scene.children); this.kit = new Kit(this); this.own.push(...this.scene.children.filter(c => !b.has(c))); } this.kit.update(p, this.quality); }
  updateSignals() { const m = _m, c = _c; if (!this.sigNear) return; this.sigNear.forEach((s, i) => { const g = this.green(s.ax); const hx = -s.dz * 4, hz = s.dx * 4; m.makeTranslation(s.x + hx + s.dx * .24, s.y + 5.4 + (g === 2 ? -.33 : g ? 0 : .33), s.z + hz + s.dz * .24); this.sigL.setMatrixAt(i, m); c.setHex(g === 2 ? 0x30ff70 : g ? 0xffc020 : 0xff2a18).multiplyScalar(1.6); this.sigL.setColorAt(i, c); }); this.sigL.instanceMatrix.needsUpdate = true; this.sigL.instanceColor.needsUpdate = true; }

  // ---------- water and sky
  buildWater() {
    const g = new THREE.PlaneGeometry(this.X1 - this.X0, this.Z1 - this.Z0); g.rotateX(-Math.PI / 2); const m = new THREE.ShaderMaterial({ uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {}]), fog: true, vertexShader: 'varying vec3 vW;\n#include <fog_pars_vertex>\nvoid main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
      fragmentShader: 'uniform float uTime,uNight;uniform vec3 uSun,uSunC,uTop,uHor;varying vec3 vW;\n#include <fog_pars_fragment>\n' + NOISE + `
      float hh(vec2 p){return fbm(p*.22+vec2(uTime*.12,uTime*.05))+.5*fbm(p*.7-vec2(uTime*.2,-uTime*.13));}
      void main(){vec2 p=vW.xz;float d=length(cameraPosition-vW),e=.25+d*.002;float h=hh(p);vec3 n=normalize(vec3((h-hh(p+vec2(e,0.)))/e*.28,1.,(h-hh(p+vec2(0.,e)))/e*.28));n=normalize(mix(n,vec3(0,1,0),clamp(d/900.,0.,.8)));
      vec3 v=normalize(cameraPosition-vW),r=reflect(-v,n);float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 sky=mix(uHor,uTop,pow(clamp(r.y,0.,1.),.55));
      vec3 deep=mix(vec3(.028,.05,.045),vec3(.004,.007,.012),uNight);vec3 c=mix(deep+uHor*.05,sky,f);float s=max(dot(r,normalize(uSun)),0.);c+=uSunC*(pow(s,420.)*3.+pow(s,40.)*.12);
      gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n#include <fog_fragment>\n}` });
    Object.assign(m.uniforms, { uTime: U.time, uNight: U.night, uSun: U.sun, uSunC: U.sunCol, uTop: U.top, uHor: U.hor }); const o = new THREE.Mesh(g, m); o.position.set((this.X0 + this.X1) / 2, WATER, (this.Z0 + this.Z1) / 2); this.scene.add(o);
  }
  buildSky() {
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uTime: U.time, uNight: U.night, uSun: U.sun, uSunC: U.sunCol, uTop: U.top, uHor: U.hor }, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader: 'uniform float uTime,uNight;uniform vec3 uSun,uSunC,uTop,uHor;varying vec3 d;' + NOISE + `void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(uHor,uTop,pow(y,.5));vec3 s=normalize(uSun);float a=max(dot(v,s),0.);c+=uSunC*(pow(a,6.)*.16+pow(a,60.)*.35)*(1.-uNight*.8);c+=uSunC*smoothstep(.9993,.9997,a)*8.*(1.-uNight);
      vec3 mo=normalize(vec3(-.45,.42,-.6));float md=dot(v,mo);c+=uNight*(vec3(.85,.88,1.)*smoothstep(.9991,.9994,md)*(.55+.5*vn(v.xy*130.))+vec3(.1,.13,.22)*pow(max(md,0.),70.));
      vec2 q=v.xz/(y+.13);float cl=fbm(q*1.15+uTime*.004),c2=fbm(q*2.6-uTime*.006+7.);float k=smoothstep(.5,.78,cl*.72+c2*.34)*smoothstep(.02,.22,y);vec3 cc=mix(uHor*1.12+uSunC*(.12+.35*pow(a,3.)),uTop*.75+.05,.35*c2+.15);c=mix(c,cc,k*.72*(1.-uNight*.55));
      vec2 g=floor(v.xz/(y+.3)*170.);c+=smoothstep(.75,1.,uNight)*step(.9975,h21(g))*(.4+.6*h21(g+3.))*smoothstep(.05,.3,y)*(1.-k);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 20), m); this.sky.frustumCulled = false; this.sky.renderOrder = -1; this.scene.add(this.sky); this.skyS = new THREE.Scene(); this.skyS.add(new THREE.Mesh(this.sky.geometry, m)); this.pm = new THREE.PMREMGenerator(this.r);
    this.sunL = new THREE.DirectionalLight(0xffffff, 3); this.sunL.castShadow = true; this.sunL.shadow.mapSize.set(4096, 4096); const s = this.sunL.shadow.camera; s.left = s.bottom = -130; s.right = s.top = 130; s.near = 10; s.far = 620; this.sunL.shadow.bias = -.00012; this.sunL.shadow.normalBias = .045; this.scene.add(this.sunL, this.sunL.target); this.hemi = new THREE.HemisphereLight(0xffffff, 0x4a4030, 1); this.scene.add(this.hemi); this.scene.fog = new THREE.FogExp2(0xffffff, .00033); this.envH = -9;
  }
  setTime(h) { // hour of day
    const K = [ // h, top, horizon, sun colour, sun power, hemi, fog, night
      [0, 0x0a1330, 0x26345c, 0x9db4e6, .85, .5, .00042, 1], [5, 0x0a1230, 0x3a3556, 0x9aa6d0, .7, .5, .00055, 1], [6.3, 0x35507f, 0xe79a78, 0xffa66a, 1.2, .7, .0007, .55], [8, 0x3f7fc2, 0xc9d8dc, 0xffe2b8, 2.6, .95, .00042, 0], [12.5, 0x2f74c4, 0xb4d3e4, 0xfff4e0, 3.4, 1.1, .00028, 0], [16, 0x3a72ba, 0xd6d2bc, 0xffe0a8, 3.1, 1, .0003, 0], [17.8, 0x4a5f9e, 0xffb06a, 0xffa85a, 3.1, .95, .00034, .06], [18.8, 0x3b3472, 0xff7a58, 0xff6a3c, 1.7, .8, .00038, .5], [19.8, 0x17194a, 0x8a4470, 0xc05a70, .7, .62, .0004, .92], [21, 0x0b1436, 0x33386a, 0x9db4e6, .85, .5, .0004, 1], [24, 0x0a1330, 0x26345c, 0x9db4e6, .85, .5, .00042, 1]];
    let i = 0; while (K[i + 1][0] < h) i++; const a = K[i], b = K[i + 1], t = (h - a[0]) / (b[0] - a[0]), C = (o, k) => o.setHex(a[k]).lerp(_c.setHex(b[k]), t); C(U.top.value, 1); C(U.hor.value, 2); C(U.sunCol.value, 3); const N = U.night.value = lerp(a[7], b[7], t); const ang = (h - 6) / 12.6 * Math.PI, day = h > 5.9 && h < 18.9; if (day) U.sun.value.set(Math.cos(ang) * .9, Math.max(.045, Math.sin(ang) * .85), .42).normalize(); this.dir = day ? U.sun.value : _moon; this.sunL.color.copy(U.sunCol.value); this.sunL.intensity = lerp(a[4], b[4], t) * (day ? 1 : 1); this.hemi.intensity = lerp(a[5], b[5], t) * .8; this.hemi.color.copy(U.top.value).lerp(U.hor.value, .5); { const c = this.hemi.color; c.multiplyScalar(1 / Math.max(c.r, c.g, c.b, .001)); c.lerp(_v3w, day ? .55 : .2); } this.hemi.intensity *= 1.3; this.scene.fog.color.copy(U.hor.value).lerp(U.top.value, .22); this.scene.fog.density = lerp(a[6], b[6], t);
    if (Math.abs(h - this.envH) > .3) { this.envH = h; const o = this.env; this.env = this.pm.fromScene(this.skyS, .02, .1, 100); this.scene.environment = this.env.texture; this.scene.environmentIntensity = .55 + U.night.value * .5; if (o) o.dispose(); }
    this.bulbMat.emissiveIntensity = N * 9; this.poolMat.opacity = N * .34; this.signMat.emissiveIntensity = .35 + N * 1.7; this.gold.emissiveIntensity = .2 + N * 1.3; this.capLight.intensity = N * 900;
  }
  update(p, dt) {
    U.time.value += dt; this.sky.position.copy(p); this.sunL.target.position.set(Math.round(p.x / 6) * 6, p.y, Math.round(p.z / 6) * 6); this.sunL.position.copy(this.sunL.target.position).addScaledVector(this.dir, 300);
    const q = [.55, .8, 1][this.quality]; for (const c of this.chunks) { const d = Math.max(0, Math.hypot(c.x - p.x, c.z - p.z) - 270), n = d < 420 * q; c.near.visible = n; c.far.visible = !n; for (const [o, D] of c.o) o.visible = d < D * q; } this.updateTrees(p); this.detail(p); this.updateGrass(p); this.updateSignals();
  }

  // ---------- flat map for radar and pause screen
  buildMap() {
    const s = this.mapS = 4, W = (this.X1 - this.X0) / s | 0, H = (this.Z1 - this.Z0) / s | 0, c = this.map = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), X = x => (x - this.X0) / s, Z = z => (z - this.Z0) / s;
    const im = g.createImageData(W, H), d = im.data; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const x = this.X0 + i * s, z = this.Z0 + j * s, y = this.height(x, z), sh = clamp(1 + (this.height(x + 12, z + 12) - y) * -.05, .72, 1.25), k = Math.min(this.CH - 1, j * s / 12 | 0) * this.CW + Math.min(this.CW - 1, i * s / 12 | 0), f = this.forest[k >> 3] >> (7 - (k & 7)) & 1, C = y < .5 ? [47, 101, 124] : f ? [122, 74, 44] : [150, 128, 84], q = (j * W + i) * 4, S = y < .5 ? 1 : sh * .8; d[q] = C[0] * S; d[q + 1] = C[1] * S; d[q + 2] = C[2] * S; d[q + 3] = 255; } g.putImageData(im, 0, 0);
    g.fillStyle = 'rgba(74,58,52,.75)'; for (const b of this.blds) { if (b.k === 6) continue; g.beginPath(); b.p.forEach((p, i) => i ? g.lineTo(X(p[0]), Z(p[1])) : g.moveTo(X(p[0]), Z(p[1]))); g.fill(); }
    g.lineCap = g.lineJoin = 'round'; for (const pass of [0, 1]) for (const c of [9, 7, 5, 4, 3, 2, 6, 1, 0]) { if (pass === 0 && c > 5) continue; g.strokeStyle = pass ? { 9: '#4a3d38', 7: '#b3a68c', 5: '#e8dfc8', 4: '#f3ead2', 3: '#fff3d0', 2: '#ffe9a8', 6: '#ffc766', 1: '#ffbf4d', 0: '#ffae3a' }[c] : 'rgba(50,34,30,.6)'; g.lineWidth = ({ 9: .8, 7: .7, 5: 1.7, 4: 2.2, 3: 2.6, 2: 3, 6: 2, 1: 3, 0: 3.2 }[c]) + (pass ? 0 : 1.6); g.beginPath(); for (const w of this.roads) if (w.c === c) w.i.forEach((n, k) => { const p = this.nodes[n]; k ? g.lineTo(X(p[0]), Z(p[1])) : g.moveTo(X(p[0]), Z(p[1])); }); g.stroke(); }
    if (this.runway) { g.strokeStyle = '#d8d8dc'; g.lineWidth = 11; g.lineCap = 'butt'; g.beginPath(); g.moveTo(X(this.runway.a[0]), Z(this.runway.a[1])); g.lineTo(X(this.runway.b[0]), Z(this.runway.b[1])); g.stroke(); }
  }
}
const _v3w = new THREE.Color(1, .97, .93); const _v = new THREE.Vector3(), _m = new THREE.Matrix4(), _c = new THREE.Color(), _moon = new THREE.Vector3(-.45, .62, -.5).normalize();
