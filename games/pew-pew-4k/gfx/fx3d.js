/* Pew!-Pew! 4K - fire, smoke, sparks, debris, light and energy bolts.
   Fx3 answers the same calls the game already makes (emit, burst, ring, confetti...), so every rule and timing stays the same. */
import * as THREE from 'three';
import { SETS, onRebake } from './materials.js';
import { rbox, cyl, crease, PI, TAU } from './kit.js';
import { U, X, Z } from './arena3d.js';
const R = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), _c = new THREE.Color(), cache = new Map();
export function rgb(c) { let v = cache.get(c); if (v) return v; let a = 1; const m = /^rgba?\(([^)]+)\)/.exec(c); if (m) { const p = m[1].split(',').map(Number); _c.setRGB(p[0] / 255, p[1] / 255, p[2] / 255, THREE.SRGBColorSpace); a = p[3] === undefined ? 1 : p[3]; } else _c.set(String(c).replace(/^hsla\(([^,]+),([^,]+),([^,]+),[^)]+\)/, 'hsl($1,$2,$3)')); v = [_c.r, _c.g, _c.b, a]; if (cache.size < 800) cache.set(c, v); return v; }

/* ---- one instanced draw for every soft particle. kind: 0 glow, 1 streak, 2 smoke, 3 fire, 4 glint, 5 floor light ---- */
const PV = `attribute vec4 iP, iC, iS; attribute vec3 iD; varying vec2 vQ; varying vec4 vC; varying vec3 vK; varying float vZ; void main(){ vec4 c = viewMatrix * vec4(iP.xyz, 1.0); vec2 q = position.xy; vQ = q; vC = iC; vK = vec3(iS.x, iS.y, iS.z); float s = iP.w;
  if (iS.x > 0.5 && iS.x < 1.5) { vec3 a = (viewMatrix * vec4(iD, 0.0)).xyz; vec3 e = normalize(c.xyz); vec3 sd = cross(e, a); float l = length(sd); sd = l > 1e-5 ? sd / l : vec3(1.0, 0.0, 0.0); c.xyz += a * q.y + sd * q.x * s + normalize(a + 1e-5) * q.y * s; }
  else if (iS.x > 4.5) { c = viewMatrix * vec4(iP.x + q.x * s, iP.y, iP.z + q.y * s, 1.0); }
  else { float r = iS.w, cs = cos(r), sn = sin(r); c.xy += mat2(cs, sn, -sn, cs) * q * s; } vZ = -c.z; gl_Position = projectionMatrix * c; }`;
const PF = `uniform sampler2D uG; varying vec2 vQ; varying vec4 vC; varying vec3 vK; varying float vZ; uniform vec3 uAmb;
void main(){ float r = length(vQ), k = vK.x; if (k < 0.5) { float a = pow(max(0.0, 1.0 - r), 2.4) * 0.55 + smoothstep(0.34, 0.0, r) * 1.1; gl_FragColor = vec4(vC.rgb * a * vC.a, 0.0); }
  else if (k < 1.5) { float e = smoothstep(1.0, 0.15, abs(vQ.x)); float t = smoothstep(-1.0, 0.6, vQ.y) * smoothstep(1.0, 0.85, vQ.y); vec3 c = mix(vC.rgb, vec3(max(vC.r, max(vC.g, vC.b))), smoothstep(0.45, 0.0, abs(vQ.x)) * 0.65); gl_FragColor = vec4(c * e * t * vC.a, 0.0); }
  else if (k < 2.5) { vec3 n = sqrt(texture2D(uG, vQ * 0.24 + vK.z * 7.3 + vK.y * 0.05).rgb); float d = smoothstep(1.0, 0.15, r + (n.r - 0.5) * 1.5); float a = d * vC.a * smoothstep(0.25, 0.75, n.r + 0.35 * (1.0 - r)); float lt = 0.55 + 0.45 * clamp(0.5 - vQ.y * -0.5 + (n.g - 0.5), 0.0, 1.0); gl_FragColor = vec4(vC.rgb * lt * uAmb * a, a); }
  else if (k < 3.5) { vec3 n = sqrt(texture2D(uG, vQ * 0.26 + vK.z * 5.1 - vec2(0.0, vK.y * 0.18)).rgb); float d = smoothstep(1.0, 0.0, r + (n.r - 0.45) * 1.3 + vK.y * 0.55); float h = d * (1.25 - vK.y); vec3 f = vec3(1.0, 0.0, 0.0) * smoothstep(0.02, 0.35, h) + vec3(0.6, 0.42, 0.0) * smoothstep(0.18, 0.65, h) + vec3(0.2, 0.55, 0.45) * smoothstep(0.55, 1.05, h); f = mix(f, f.rgb * vC.rgb * 1.8, 0.35); float s = smoothstep(0.02, 0.25, d) * smoothstep(0.25, 0.8, vK.y) * 0.6; gl_FragColor = vec4(f * 5.5 * vC.a * (1.0 - vK.y * 0.7), s * vC.a); }
  else if (k < 4.5) { vec2 q = abs(vQ); float a = max(0.0, 1.0 - q.x * 9.0 - q.y) + max(0.0, 1.0 - q.y * 9.0 - q.x) + pow(max(0.0, 1.0 - r), 5.0); gl_FragColor = vec4(vC.rgb * a * vC.a, 0.0); }
  else { float a = pow(max(0.0, 1.0 - r), 2.0); gl_FragColor = vec4(vC.rgb * a * vC.a, 0.0); } }`;
const MAXP = 4200;
class Soft {
  constructor(scene) {
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.a = {}; for (const [n, s] of [['iP', 4], ['iC', 4], ['iS', 4], ['iD', 3]]) { const b = new THREE.InstancedBufferAttribute(new Float32Array(MAXP * s), s); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, b); this.a[n] = b; }
    this.m = new THREE.ShaderMaterial({ vertexShader: PV, fragmentShader: PF, uniforms: { uG: { value: SETS.grunge.a }, uAmb: { value: new THREE.Color(0.7, 0.7, 0.75) } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation, side: THREE.DoubleSide }); onRebake(n => { if (n === 'grunge') this.m.uniforms.uG.value = SETS.grunge.a; });
    this.mesh = new THREE.Mesh(g, this.m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20; this.mesh.layers.enable(1); scene.add(this.mesh); this.n = 0; this.smoke = [];
  }
  begin() { this.n = 0; }
  put(k, x, y, z, s, r, g, b, a, age = 0, seed = 0, rot = 0, dx = 0, dy = 0, dz = 0) { const n = this.n; if (n >= MAXP) return; this.n++; const p = this.a.iP.array, c = this.a.iC.array, q = this.a.iS.array, d = this.a.iD.array, i = n * 4, j = n * 3; p[i] = x; p[i + 1] = y; p[i + 2] = z; p[i + 3] = s; c[i] = r; c[i + 1] = g; c[i + 2] = b; c[i + 3] = a; q[i] = k; q[i + 1] = age; q[i + 2] = seed; q[i + 3] = rot; d[j] = dx; d[j + 1] = dy; d[j + 2] = dz; }
  end() { this.g.instanceCount = this.n; for (const k in this.a) { const b = this.a[k]; b.clearUpdateRanges(); b.addUpdateRange(0, this.n * b.itemSize); b.needsUpdate = true; } }
}
/* ---- solid bits that bounce and settle ---- */
class Debris {
  constructor(scene, geo, mat, n, r) { this.I = new THREE.InstancedMesh(geo, mat, n); this.I.castShadow = true; this.I.receiveShadow = true; this.I.frustumCulled = false; this.I.layers.enable(1); scene.add(this.I); this.n = n; this.i = 0; this.r = r; this.p = Array.from({ length: n }, () => ({ a: false })); this.o = new THREE.Object3D(); this.o.scale.setScalar(0); this.o.updateMatrix(); for (let k = 0; k < n; k++) { this.I.setMatrixAt(k, this.o.matrix); this.I.setColorAt(k, _c.set('#fff')); } this.live = 0; }
  add(x, y, z, vx, vy, vz, s, col, life, o = {}) { const k = this.i, p = this.p[k]; this.i = (k + 1) % this.n; Object.assign(p, { a: true, x, y, z, vx, vy, vz, s, life, t: 0, rx: R(TAU), ry: R(TAU), rz: R(TAU), wx: R(-14, 14), wy: R(-14, 14), wz: R(-14, 14), g: o.g === undefined ? 9.8 : o.g, d: o.drag || 0.2, b: o.b === undefined ? 0.38 : o.b, flat: o.flat || 0, f: o.f || 0 }); this.I.setColorAt(k, _c.setRGB(col[0], col[1], col[2])); this.I.instanceColor.needsUpdate = true; }
  update(dt, solid) { let live = 0; const o = this.o; for (let k = 0; k < this.n; k++) { const p = this.p[k]; if (!p.a) continue; p.t += dt; if (p.t > p.life) { p.a = false; o.scale.setScalar(0); o.updateMatrix(); this.I.setMatrixAt(k, o.matrix); live = 1; continue; } live = 1; const q = Math.max(0, 1 - p.d * dt); p.vx *= q; p.vz *= q; p.vy -= p.g * dt; const nx = p.x + p.vx * dt, nz = p.z + p.vz * dt; if (solid && p.y < 0.9 && solid(nx, nz)) { p.vx *= -0.4; p.vz *= -0.4; } else { p.x = nx; p.z = nz; } p.y += p.vy * dt; const fl = this.r * p.s + p.f; if (p.y < fl) { p.y = fl; if (p.vy < -0.7) { p.vy *= -p.b; p.vx *= 0.7; p.vz *= 0.7; p.wx *= 0.6; p.wy *= 0.6; p.wz *= 0.6; } else { p.vy = 0; p.vx *= 1 - 8 * dt; p.vz *= 1 - 8 * dt; const f = 1 - 10 * dt; p.wx *= f; p.wy *= f; p.wz *= f; if (p.flat) { p.rx += (Math.round(p.rx / PI) * PI - p.rx) * 10 * dt; p.rz += (Math.round(p.rz / PI) * PI - p.rz) * 10 * dt; } } } if (p.flat && p.y > fl + 0.02) { p.vx += Math.sin(p.t * 9 + k) * dt * 3; p.vy = Math.max(p.vy, -1.3); } p.rx += p.wx * dt; p.ry += p.wy * dt; p.rz += p.wz * dt; o.position.set(p.x, p.y, p.z); o.rotation.set(p.rx, p.ry, p.rz); o.scale.setScalar(p.s * Math.min(1, (p.life - p.t) * 3)); o.updateMatrix(); this.I.setMatrixAt(k, o.matrix); } if (live || this.live) this.I.instanceMatrix.needsUpdate = true; this.live = live; this.I.visible = !!live; }
  clear() { for (const p of this.p) if (p.a) p.t = 1e9; }
}
/* ---- flat marks on the floor: soot, splats, shock rings ---- */
const MV = `attribute vec4 iP, iC, iS; varying vec2 vQ; varying vec4 vC, vS; void main(){ vQ = position.xy; vC = iC; vS = iS; float c = cos(iS.w), s = sin(iS.w); vec2 q = mat2(c, s, -s, c) * position.xy * iP.w; gl_Position = projectionMatrix * viewMatrix * vec4(iP.x + q.x, iP.y, iP.z + q.y, 1.0); }`;
const MF = `uniform sampler2D uG; varying vec2 vQ; varying vec4 vC, vS; void main(){ float r = length(vQ); if (vS.x < 0.5) { vec3 n = sqrt(texture2D(uG, vQ * 0.22 + vS.z * 3.7).rgb); float a = atan(vQ.y, vQ.x); float ray = sqrt(texture2D(uG, vec2(a * 0.48, vS.z * 5.0)).g); float d = smoothstep(1.0, 0.05, r * (0.75 + 0.75 * ray) + (n.r - 0.5) * 0.5); gl_FragColor = vec4(vC.rgb * d * vC.a, d * vC.a); }
  else if (vS.x < 1.5) { float w = vS.y; float d = smoothstep(w, 0.0, abs(r - 0.86)); float t = smoothstep(0.86, 0.3, r) * 0.0 + smoothstep(0.25, 0.86, r) * step(r, 0.86) * 0.05; gl_FragColor = vec4(vC.rgb * (d + t) * vC.a, 0.0); }
  else { float a = atan(vQ.y, vQ.x); vec3 n = sqrt(texture2D(uG, vec2(cos(a), sin(a)) * 0.5 + vS.z).rgb); float e = 0.62 + (n.r - 0.5) * 1.1; float d = smoothstep(e + 0.03, e - 0.03, r); vec3 hl = vC.rgb * (0.55 + 0.6 * smoothstep(e - 0.18, e, r)); gl_FragColor = vec4(hl * d * vC.a, d * vC.a); } }`;
class Marks {
  constructor(scene, n = 160) { const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 2, 1, 0, 3, 2]); this.N = n; this.a = {}; for (const k of ['iP', 'iC', 'iS']) { const b = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, b); this.a[k] = b; } this.m = new THREE.ShaderMaterial({ vertexShader: MV, fragmentShader: MF, uniforms: { uG: { value: SETS.grunge.a } }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }); onRebake(q => { if (q === 'grunge') this.m.uniforms.uG.value = SETS.grunge.a; }); this.mesh = new THREE.Mesh(g, this.m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; scene.add(this.mesh); this.n = 0; }
  put(k, x, y, z, s, c, a, w = 0, seed = 0, rot = 0) { if (this.n >= this.N) return; const i = this.n++ * 4; this.a.iP.array.set([x, y, z, s], i); this.a.iC.array.set([c[0], c[1], c[2], a], i); this.a.iS.array.set([k, w, seed, rot], i); }
  begin() { this.n = 0; } end() { this.g.instanceCount = this.n; for (const k in this.a) this.a[k].needsUpdate = true; }
}

export class Fx3 {
  constructor(scene, core) {
    this.scene = scene; this.core = core; this.soft = new Soft(scene); this.marks = new Marks(scene); this.L = []; this.cap = 1500; this.count = 0; this.rings = []; this.flashes = []; this.shield = null;
    const metal = new THREE.MeshStandardMaterial({ metalness: 0.6, roughness: 0.4 }), brass = new THREE.MeshStandardMaterial({ metalness: 1, roughness: 0.25 }), paper = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.25, side: THREE.DoubleSide }), wood = new THREE.MeshStandardMaterial({ roughness: 0.85 }), gel = new THREE.MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 });
    const chunk = crease(new THREE.DodecahedronGeometry(0.06, 0), 20); chunk.scale(1.3, 0.55, 0.9); const cas = cyl(0.026, 0.026, 0.085, 10, 0.006), pl = rbox(0.34, 0.035, 0.09, 0.008, 1), pa = new THREE.PlaneGeometry(0.085, 0.055);
    this.chunks = new Debris(scene, chunk, metal, 220, 0.03); this.cases = new Debris(scene, cas, brass, 120, 0.026); this.conf = new Debris(scene, pa, paper, 260, 0.006); this.planks = new Debris(scene, pl, wood, 60, 0.018); this.gels = new Debris(scene, chunk.clone().scale(1.6, 2.2, 1.6), gel, 60, 0.05); this.pools = [this.chunks, this.cases, this.conf, this.planks, this.gels];
    this.lights = []; for (let i = 0; i < 6; i++) { const l = new THREE.PointLight('#fff', 0, 9, 2); l.layers.enable(1); l.position.y = 1; scene.add(l); this.lights.push(l); } this.lq = []; this.nl = 6;
  }
  /* internal particle: positions in metres */
  p(o) { if (this.L.length >= this.cap) { if (o.k !== 3) return; this.L.shift(); } o.t = 0; o.f = this.floorY || 0; o.seed = Math.random(); o.rot = R(TAU); this.L.push(o); }
  light(x, y, z, c, power, life = 0.12) { this.flashes.push({ x, y, z, c, power, life, t: 0 }); }
  sparks(x, y, z, n, c, sp = 5, ang, spread = PI) { for (let i = 0; i < n; i++) { const a = ang === undefined ? R(TAU) : ang + R(-spread, spread), s = sp * R(0.25, 1.1); this.p({ k: 1, x, y, z, vx: Math.cos(a) * s, vy: R(0.2, 0.75) * sp, vz: Math.sin(a) * s, life: R(0.18, 0.6), s: R(0.008, 0.017), c, a: R(5, 11), g: 9.8, st: 0.028, b: 1 }); } }
  smoke(x, y, z, n, c, s = 0.35, life = 1.2, a = 0.4, up = 0.6, sp = 0.6) { for (let i = 0; i < n; i++) this.p({ k: 2, x: x + R(-s, s) * 0.4, y: y + R(s * 0.4), z: z + R(-s, s) * 0.4, vx: R(-sp, sp), vy: up * R(0.5, 1.2), vz: R(-sp, sp), life: life * R(0.7, 1.3), s: s * R(0.6, 1.1), gr: s * 1.1, c, a, d: 1.4 }); }
  boom(x, y, z, k = 1, c = [1, 0.75, 0.4]) { for (let i = 0; i < 15 * k; i++) this.p({ k: 3, x: x + R(-0.2, 0.2) * k, y: y + R(0.35) * k, z: z + R(-0.2, 0.2) * k, vx: R(-1.6, 1.6) * k, vy: R(0.3, 2.2) * k, vz: R(-1.6, 1.6) * k, life: R(0.34, 0.8), s: R(0.34, 0.6) * k, gr: 1.3 * k, c, a: 1, d: 2.5 }); this.sparks(x, y + 0.2, z, Math.round(22 * k), [1, 0.62, 0.22], 6.5 * Math.sqrt(k)); this.smoke(x, y + 0.2, z, Math.round(9 * k), [0.10, 0.095, 0.095], 0.6 * k, 2.2, 0.7, 1.1, 0.9); this.light(x, y + 0.7, z, [1, 0.62, 0.3], 60 * k, 0.28); this.ringAt(x, (this.floorY || 0) + 0.03, z, 0.3, 5.5 * k, [1, 0.7, 0.4], 0.35, 1.5); const p = this.toUv && this.toUv(x, y, z); if (p) this.core.shock(p.x, p.y, 0.006 * k); }
  ringAt(x, y, z, r0, sp, c, life = 0.4, a = 1.2, w = 0.10) { this.rings.push({ x, y, z, r: r0, sp, c, life, t: 0, a, w }); if (this.rings.length > 40) this.rings.shift(); }
  glow(x, y, z, s, c, a = 1) { this.soft.put(0, x, y, z, s, c[0], c[1], c[2], a); }
  streak(ax, ay, az, bx, by, bz, w, c, a = 1) { this.soft.put(1, (ax + bx) / 2, (ay + by) / 2, (az + bz) / 2, w, c[0], c[1], c[2], a, 0, 0, 0, (bx - ax) / 2, (by - ay) / 2, (bz - az) / 2); }
  arc(ax, ay, az, bx, by, bz, c, w = 0.02, a = 5, j = 0.18, n = 9) { let x = ax, y = ay, z = az; for (let i = 1; i <= n; i++) { const t = i / n, e = i < n ? j : 0, nx = ax + (bx - ax) * t + R(-e, e), ny = ay + (by - ay) * t + R(-e * 0.4, e) + Math.sin(t * PI) * j, nz = az + (bz - az) * t + R(-e, e); this.soft.put(1, (x + nx) / 2, (y + ny) / 2, (z + nz) / 2, w * R(0.6, 1.3), c[0], c[1], c[2], a, 0, 0, 0, (nx - x) / 2, (ny - y) / 2, (nz - z) / 2); x = nx; y = ny; z = nz; } }

  /* ---- the calls the game makes, in arena units ---- */
  emit(x, y, vx, vy, life, size, col, o = {}) {
    const c = rgb(col), px = X(x), pz = Z(y), sh = o.shape || 0, S = size * U;
    if (sh === 2) { this.ringAt(px, 0.035, pz, S, 3.75, c, life, 1.6); return; }
    if (sh === 1) { if (o.g === 500) { this.cases.add(px, 0.62, pz, vx * U * 0.8, R(1.6, 2.8), vy * U * 0.8, 1, [0.78, 0.52, 0.2], 3.5); return; } this.conf.add(px, 0.8 + R(0.4), pz, vx * U * 0.7, R(2, 5.2), vy * U * 0.7, R(0.8, 1.4), c, life + 2.6, { g: 6, drag: 1.2, flat: 1, b: 0 }); return; }
    if (sh === 5) { this.chunks.add(px, R(0.3, 0.9), pz, vx * U, R(2.2, 5.5), (vy + 80) * U, R(0.7, 1.9), c, R(2.4, 4.2)); return; }
    if (sh === 3) { this.p({ k: 1, x: px, y: 0.62, z: pz, vx: vx * U * 1.25, vy: R(0.2, 2.4), vz: vy * U * 1.25, life: life * R(1.1, 2.1), s: R(0.008, 0.014), c: mixw(c, 0.25), a: R(5, 9), g: 9.8, st: 0.026, b: 1 }); return; }
    if (sh === 4) { this.p({ k: 4, x: px, y: 0.55 + R(0.4), z: pz, vx: vx * U, vy: R(0.5, 1.5), vz: vy * U * 0.4, life, s: 0.12 + S * 0.8, c, a: 2.4, d: 1.5 }); return; }
    if (o.add) { this.p({ k: 0, x: px, y: 0.5, z: pz, vx: vx * U, vy: R(0, 1.5), vz: vy * U, life, s: Math.max(0.05, S * 1.15), c, a: 1.6, d: 1.2 }); return; }
    if (c[3] < 0.9) { this.smoke(px, 0.04, pz, 1, [0.42, 0.40, 0.37], 0.13, 0.55, 0.22, 0.25, 0.25); return; }
    this.p({ k: 0, x: px, y: 0.5, z: pz, vx: vx * U, vy: R(0.2, 1.4), vz: vy * U, life, s: Math.max(0.04, S * 0.8), c, a: 1.1, d: 1 });
  }
  burst(x, y, n, col, speed = 200, life = 0.4, size = 3, o = {}) {
    if (col === '#fff7d6' && n >= 24) { for (let i = 0; i < 16; i++) { const a = R(TAU), s = R(1, 4); this.planks.add(X(x) + R(-0.3, 0.3), R(0.2, 0.9), Z(y) + R(-0.3, 0.3), Math.cos(a) * s, R(2, 5), Math.sin(a) * s, R(0.7, 1.5), [0.46, 0.30, 0.15], 4.5); } this.smoke(X(x), 0.4, Z(y), 6, [0.5, 0.42, 0.32], 0.5, 1, 0.4); return; }
    if (col === '#ff7ac8' && !o.add) { for (let i = 0; i < n; i++) { const a = R(TAU), s = R(0.6, 2.6); this.gels.add(X(x), R(0.4, 0.8), Z(y), Math.cos(a) * s, R(1, 3), Math.sin(a) * s, R(0.5, 1), [0.62, 0.07, 0.09], 2.2, { b: 0.45 }); } return; }
    if (col === '#ffd9a0' && !o.add) { for (let i = 0; i < 4; i++) { const a = R(TAU), s = R(0.6, 2); this.planks.add(X(x), R(0.4, 0.8), Z(y), Math.cos(a) * s, R(1, 3), Math.sin(a) * s, R(0.3, 0.6), [0.5, 0.33, 0.17], 2); } return; }
    const k = o.add && n >= 5 && (col === '#fff' || col === '#fff3a0') ? 3 : o.shape || 0, q = k === 3 ? Object.assign({}, o, { shape: 3 }) : o; for (let i = 0; i < n; i++) { const a = R(TAU), s = speed * R(0.3, 1); this.emit(x, y, Math.cos(a) * s, Math.sin(a) * s, life * R(0.6, 1.2), size * R(0.6, 1.2), k === 3 ? '#ffe0a0' : col, q); }
  }
  dir(x, y, ang, spread, n, col, speed, life, size, o = {}) { for (let i = 0; i < n; i++) { const a = ang + R(-spread, spread), s = speed * R(0.4, 1); this.emit(x, y, Math.cos(a) * s, Math.sin(a) * s, life * R(0.6, 1.1), size * R(0.6, 1.2), col, o); } }
  ring(x, y, col, size = 8, life = 0.35) { this.emit(x, y, 0, 0, life, size, col, { shape: 2 }); }
  confetti(x, y, n, power = 360) { const cols = ['#ff5a6a', '#ffd23f', '#4cf29a', '#3fb6ff', '#ff7ac8', '#ffffff']; for (let i = 0; i < n; i++) { const a = R(TAU), s = power * R(0.2, 1); this.emit(x, y, Math.cos(a) * s, Math.sin(a) * s, R(0.9, 1.7), 4, cols[(Math.random() * 6) | 0], { shape: 1, g: 420 }); } }
  update() { } draw() { }
  clear() { this.L.length = 0; this.rings.length = 0; this.flashes.length = 0; for (const p of this.pools) p.clear(); this.count = 0; }

  step(dt, solid) {
    const L = this.L, S = this.soft; let n = 0; for (let i = 0; i < L.length; i++) { const p = L[i]; p.t += dt; if (p.t >= p.life) continue; L[n++] = p; if (p.d) { const q = Math.max(0, 1 - p.d * dt); p.vx *= q; p.vz *= q; p.vy *= q; } if (p.g) p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.b && p.y < p.f + 0.015) { p.y = p.f + 0.015; p.vy *= -0.35; p.vx *= 0.6; p.vz *= 0.6; } if (p.gr) p.s += p.gr * dt; } L.length = n; this.count = n;
    // dark smoke first, then light
    for (const p of L) if (p.k === 2) { const k = p.t / p.life, a = p.a * Math.min(1, k * 6) * (1 - k); S.put(2, p.x, p.y, p.z, p.s, p.c[0], p.c[1], p.c[2], a, p.t, p.seed, p.rot + p.t * 0.3); }
    for (const p of L) { if (p.k === 2) continue; const k = p.t / p.life, a = p.a * (p.k === 3 ? 1 : 1 - k * k); if (p.k === 1) S.put(1, p.x, p.y, p.z, p.s, p.c[0], p.c[1], p.c[2], a, 0, 0, 0, p.vx * p.st, p.vy * p.st, p.vz * p.st); else S.put(p.k, p.x, p.y, p.z, p.k === 0 ? p.s * (0.5 + 0.5 * (1 - k)) : p.s, p.c[0], p.c[1], p.c[2], a, k, p.seed, p.rot + (p.k === 4 ? k * 2 : 0)); }
    for (const p of this.pools) p.update(dt, solid);
    this.rings = this.rings.filter(r => (r.t += dt) < r.life); for (const r of this.rings) { r.r += r.sp * dt; const k = r.t / r.life; this.marks.put(1, r.x, r.y, r.z, r.r / 0.86, r.c, r.a * (1 - k) * (1 - k) * 2.2, r.w * (1.2 - k), 0); }
    // the brightest few flashes become real lights
    this.flashes = this.flashes.filter(f => (f.t += dt) < f.life); const Q = this.flashes.map(f => [f.power * (1 - f.t / f.life), f.x, f.y, f.z, f.c]).concat(this.lq).sort((a, b) => b[0] - a[0]); this.lq.length = 0; for (let i = 0; i < 6; i++) { const l = this.lights[i], q = Q[i]; if (q && i < this.nl) { l.position.set(q[1], q[2], q[3]); l.color.setRGB(q[4][0], q[4][1], q[4][2]); l.intensity = q[0]; } else l.intensity = 0; }
  }
}
const mixw = (c, k) => [c[0] + (1 - c[0]) * k, c[1] + (1 - c[1]) * k, c[2] + (1 - c[2]) * k];

/* the game's 1000 flat "animation" variants become physical effects, chosen by what just happened */
export class Anim3 {
  constructor(fx, team) { this.fx = fx; this.team = team; this.list = []; }
  clear() { } update() { } draw() { } play() { }
  event(ev, x, y, s, team) {
    const f = this.fx, px = X(x), pz = Z(y), S = s * U, c = this.team[team] || [0.9, 0.95, 1]; if (this.seen) this.seen(ev, team);
    switch (ev) {
      case 'hit': f.sparks(px, 0.75, pz, 9, [1, 0.72, 0.35], 4.2); f.light(px, 0.9, pz, [1, 0.8, 0.5], 12, 0.1); f.smoke(px, 0.7, pz, 1, [0.25, 0.25, 0.26], 0.2, 0.6, 0.3); break;
      case 'kill': f.boom(px, 0.55, pz, 1.35, [1, 0.8, 0.55]); break;
      case 'boom': f.boom(px, 0.35, pz, Math.min(1.7, Math.max(0.55, S * 0.8))); break;
      case 'dash': f.smoke(px, 0.06, pz, 5, [0.4, 0.39, 0.37], 0.28, 0.7, 0.32, 0.3, 1.1); for (let i = 0; i < 5; i++) f.p({ k: 0, x: px, y: 0.4, z: pz, vx: R(-1, 1), vy: R(0.3, 1), vz: R(-1, 1), life: 0.35, s: 0.16, c, a: 1.6, d: 1 }); break;
      case 'pickup': for (let i = 0; i < 14; i++) { const a = R(TAU), r = R(0.2, 0.6); f.p({ k: 0, x: px + Math.cos(a) * r, y: R(0.1, 0.5), z: pz + Math.sin(a) * r, vx: 0, vy: R(1.2, 2.8), vz: 0, life: R(0.5, 1), s: R(0.04, 0.09), c, a: 2.4 }); } break;
      case 'combo': f.ringAt(px, 0.05, pz, 0.35, 4.2, c, 0.45, 2.2); f.sparks(px, 0.8, pz, 12, c, 4); break;
      case 'bump': f.ringAt(px, 0.05, pz, S * 0.6, 5, c, 0.3, 2); f.sparks(px, 0.4, pz, 10, [1, 0.85, 0.5], 4); break;
      case 'item': for (let i = 0; i < 3; i++) { const a = R(TAU); f.arc(px, 0.5, pz, px + Math.cos(a) * S, 0.2, pz + Math.sin(a) * S, c, 0.018, 6); } f.ringAt(px, 0.05, pz, 0.2, 3.5, c, 0.35, 1.6); break;
      case 'wall': f.smoke(px, 0.6, pz, 2, [0.42, 0.40, 0.38], 0.16, 0.8, 0.4, 0.35, 0.4); for (let i = 0; i < 3; i++) f.chunks.add(px, 0.6, pz, R(-1.6, 1.6), R(0.6, 2.2), R(-1.6, 1.6), R(0.25, 0.5), [0.3, 0.29, 0.28], 1.8); break;
      case 'spawn': f.ringAt(px, 0.05, pz, 0.2, 3.2, c, 0.55, 2.4); f.light(px, 1.2, pz, c, 26, 0.4); for (let i = 0; i < 16; i++) { const a = R(TAU), r = 0.55; f.p({ k: 1, x: px + Math.cos(a) * r, y: R(0, 1.4), z: pz + Math.sin(a) * r, vx: 0, vy: R(1.5, 4), vz: 0, life: R(0.3, 0.7), s: 0.012, c, a: 6, st: 0.07 }); } break;
      case 'bounce': f.sparks(px, 0.6, pz, 7, [1, 0.8, 0.45], 3.6); f.light(px, 0.7, pz, c, 7, 0.08); break;
      case 'round': for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; f.p({ k: 2, x: px + Math.cos(a) * 1.4, y: 0.06, z: pz + Math.sin(a) * 1.4, vx: Math.cos(a) * 5, vy: 0.2, vz: Math.sin(a) * 5, life: R(0.7, 1.2), s: 0.3, gr: 0.8, c: [0.42, 0.40, 0.37], a: 0.22, d: 2 }); } break;
      case 'celebrate': f.confetti(x, y, 3, 160); break;
    }
  }
}

/* ---- plasma bolts, rail slugs and shells ---- */
const BV = `attribute vec4 iP, iC; attribute vec4 iD; varying vec3 vN, vV; varying vec4 vC; varying float vT; void main(){ vec3 d = normalize(iD.xyz), up = abs(d.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0), s = normalize(cross(up, d)), u = cross(d, s); vec3 p = position; vT = p.x; float w = iP.w; vec3 q = iP.xyz + d * p.x * w * iD.w + (s * p.z + u * p.y) * w; vN = normalize(d * normal.x / iD.w + s * normal.z + u * normal.y); vV = normalize(cameraPosition - q); vC = iC; gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0); }`;
const BF = `varying vec3 vN, vV; varying vec4 vC; varying float vT; void main(){ float f = pow(max(0.0, dot(normalize(vN), normalize(vV))), 1.6); vec3 c = mix(vC.rgb * 2.6, vec3(1.0) * 6.5 + vC.rgb * 3.0, f * smoothstep(-1.1, 0.5, vT)); gl_FragColor = vec4(c * vC.a, 1.0); }`;
export class Bolts {
  constructor(scene) { const s = new THREE.SphereGeometry(1, 18, 12), g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', s.attributes.position); g.setAttribute('normal', s.attributes.normal); g.setIndex(s.index); const N = this.N = 320; this.a = {}; for (const k of ['iP', 'iC', 'iD']) { const b = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, b); this.a[k] = b; } this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: BV, fragmentShader: BF })); this.mesh.frustumCulled = false; this.mesh.layers.enable(1); scene.add(this.mesh); this.n = 0; }
  begin() { this.n = 0; } put(x, y, z, r, len, dx, dy, dz, c, a = 1) { if (this.n >= this.N) return; const i = this.n++ * 4; this.a.iP.array.set([x, y, z, r], i); this.a.iC.array.set([c[0], c[1], c[2], a], i); this.a.iD.array.set([dx, dy, dz, len], i); } end() { this.g.instanceCount = this.n; for (const k in this.a) this.a[k].needsUpdate = true; }
}
/* force field: hexagon mesh that shows at the rim */
export function shieldMat() { return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uC: { value: new THREE.Color('#5fd0ff') }, uK: { value: 1 }, uT: { value: 0 } }, vertexShader: 'varying vec3 vN, vV, vP; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: `uniform vec3 uC; uniform float uK, uT; varying vec3 vN, vV, vP; vec2 hx(vec2 p){ vec2 s = vec2(1.7320508, 3.0); vec2 a = mod(p, s) - s * 0.5, b = mod(p - s * 0.5, s) - s * 0.5; vec2 g = dot(a, a) < dot(b, b) ? a : b; vec2 q = abs(g); return vec2(0.8660254 - max(q.x, dot(q, vec2(0.5, 0.8660254))), p.x - g.x); } void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.6); vec3 p = normalize(vP); vec2 h = hx(vec2(atan(p.z, p.x) * 5.5, asin(clamp(p.y, -1.0, 1.0)) * 7.0)); float e = smoothstep(0.10, 0.02, h.x); float sw = 0.5 + 0.5 * sin(p.y * 7.0 - uT * 4.0); gl_FragColor = vec4(uC * (pow(f, 1.4) * 1.7 + e * (0.03 + 0.45 * f + 0.12 * sw * f)) * uK, 1.0); }` }); }
