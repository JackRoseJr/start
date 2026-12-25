// Rooi: loads the sculpted cat, grows its fur, and moves it. Everything is procedural: no canned clips.
import { bytes } from './data.js';
import * as THREE from './lib/three.module.min.js';

export async function loadCreature(url) {
  const buf = await bytes(url), dv = new DataView(buf), hl = dv.getUint32(0, true);
  const h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl)));
  let o = 4 + hl; const n = h.nv, take = (T, c, pad) => { const a = new T(buf.slice(o, o + c * T.BYTES_PER_ELEMENT)); o += c * T.BYTES_PER_ELEMENT; if (pad) o += (4 - (c * T.BYTES_PER_ELEMENT) % 4) % 4; return a; };
  const g = new THREE.InstancedBufferGeometry(), A = (k, a, s, nr) => g.setAttribute(k, new THREE.BufferAttribute(a, s, nr));
  const pos = take(Float32Array, n * 3); A('position', pos, 3); A('normal', take(Int8Array, n * 3, true), 3, true);
  A('tint', take(Uint8Array, n * 4), 4, true); A('skinIndex', take(Uint8Array, n * 4), 4); A('skinWeight', take(Uint8Array, n * 4), 4, true);
  g.setIndex(new THREE.BufferAttribute(take(n < 65536 ? Uint16Array : Uint32Array, h.ni), 1));
  A('rest', pos, 3); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, .5, 0), 3);
  return { g, bones: h.bones };
}

const FUR_V = `attribute vec4 tint;attribute vec3 rest;attribute float shell;varying vec4 vTint;varying vec3 vRest;varying float vShell;uniform float uFur;uniform vec3 uWind;`;
const FUR_F = `varying vec4 vTint;varying vec3 vRest;varying float vShell;uniform float uDens;uniform vec3 uGlow;uniform float uHeat;uniform float uFrost;uniform float uTime;
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float strand(vec3 p,out float hh){vec3 i=floor(p),f=p-i;float d=9.;hh=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 o=vec3(x,y,z),r=h33(i+o);float e=length(o+r-f);if(e<d){d=e;hh=r.x;}}return d;}`;
export function furMaterial(opt = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: .82, metalness: 0, envMapIntensity: opt.env ?? 1 });
  m.uniforms_ = { uFur: { value: opt.fur ?? .03 }, uDens: { value: opt.dens ?? 230 }, uWind: { value: new THREE.Vector3() }, uGlow: { value: new THREE.Color(0, 0, 0) }, uHeat: { value: 0 }, uFrost: { value: 0 }, uTime: { value: 0 } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, m.uniforms_);
    s.vertexShader = FUR_V + '\n' + s.vertexShader.replace('#include <begin_vertex>', `vTint=tint;vRest=rest;vShell=shell;float fl=tint.a*uFur;
      vec3 comb=normalize(vec3(-.75,-.5,sign(rest.z)*.12));if(rest.x>.5&&rest.y>.93)comb=vec3(-.2,.9,0.);comb-=objectNormal*dot(comb,objectNormal)*.85;
      vec3 transformed=position+objectNormal*fl*shell*(1.-.35*shell)+(comb*1.5+uWind)*fl*shell*shell;`);
    s.fragmentShader = FUR_F + '\n' + s.fragmentShader.replace('#include <color_fragment>', `vec3 alb=pow(vTint.rgb,vec3(2.2));float hh;float d=strand(vRest*uDens,hh);float fp=smoothstep(.8,2.6,length(fwidth(vRest))*uDens);d=mix(d,.3,fp);hh=mix(hh,.55,fp);float len=.45+.55*hh;
      float cl=h33(floor(vRest*26.)).x;len*=.85+.15*cl;
      if(vShell>0.001){float t=vShell/len;if(t>1.||d>.62*(1.-t*t)+.04)discard;}
      float ao=mix(.42,1.12,pow(vShell,.7));if(vTint.a<.16)ao=mix(ao,1.,.7);diffuseColor.rgb=alb*ao*(.86+.28*hh);`)
      .replace('#include <opaque_fragment>', `float rim=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),3.);outgoingLight+=alb*rim*.35*reflectedLight.indirectDiffuse;if(any(isnan(outgoingLight))||any(isinf(outgoingLight)))outgoingLight=alb*.3;outgoingLight=clamp(outgoingLight,0.,30.);\n#include <opaque_fragment>`)
      .replace('#include <emissivemap_fragment>', `float n=h33(floor(vRest*40.)+floor(uTime*6.)).x;totalEmissiveRadiance+=uGlow*(.25+vShell*vShell*1.5)*(.6+.8*n)*smoothstep(.25,.9,vShell+n*.4)*uHeat;`);
  };
  return m;
}
function eyeTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#e9e2d4'; x.fillRect(0, 0, 256, 256);
  const g = x.createRadialGradient(128, 128, 20, 128, 128, 104); g.addColorStop(0, '#d9c25a'); g.addColorStop(.45, '#a8b04e'); g.addColorStop(.8, '#6f7f36'); g.addColorStop(1, '#1c1a10');
  x.fillStyle = g; x.beginPath(); x.arc(128, 128, 108, 0, 7); x.fill();
  for (let i = 0; i < 260; i++) { const a = Math.random() * 6.283, r = 34 + Math.random() * 60; x.strokeStyle = `rgba(${Math.random() < .5 ? '255,240,170' : '60,60,20'},.16)`; x.beginPath(); x.moveTo(128 + Math.cos(a) * 30, 128 + Math.sin(a) * 30); x.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); x.stroke(); }
  x.fillStyle = '#050403'; x.beginPath(); x.arc(128, 128, 44, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const HS = 1.16, HX = x => (x - .5) * HS, HY = y => (y - .8) * HS - .035 + .8 - ((.82 - .8) * HS + .8 - .035);
export class Rooi {
  constructor(data, shells = 14, opt) {
    const g = data.g.clone(); g.boundingSphere = data.g.boundingSphere; const sh = new Float32Array(shells + 1); for (let i = 0; i <= shells; i++) sh[i] = i / shells;
    g.setAttribute('shell', new THREE.InstancedBufferAttribute(sh, 1)); g.instanceCount = shells + 1;
    this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body); this.b = {}; this.rest = {};
    const bones = data.bones.map(([n, p, q]) => { const b = new THREE.Bone(); b.name = n; this.b[n] = b; this.rest[n] = new THREE.Vector3(...q); return b; });
    data.bones.forEach(([n, p, q], i) => { const b = bones[i]; if (p >= 0) { const r = this.rest[data.bones[p][0]]; b.position.set(q[0] - r.x, q[1] - r.y, q[2] - r.z); bones[p].add(b); } else { b.position.set(...q); this.body.add(b); } b.userData.p0 = b.position.clone(); });
    this.mat = furMaterial(opt); this.mesh = new THREE.SkinnedMesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.castShadow = false; this.mesh.receiveShadow = false;
    this.body.updateMatrixWorld(true); this.mesh.bind(new THREE.Skeleton(bones), new THREE.Matrix4()); this.body.add(this.mesh); this.mesh.bindMode = 'attached';
    const sg = data.g.clone(); sg.setAttribute('shell', new THREE.InstancedBufferAttribute(new Float32Array([0]), 1)); sg.instanceCount = 1;
    this.shadow = new THREE.SkinnedMesh(sg, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); this.shadow.bind(this.mesh.skeleton, new THREE.Matrix4()); this.shadow.castShadow = true; this.shadow.frustumCulled = false; this.body.add(this.shadow);
    // eyes, whiskers
    const et = eyeTexture(), em = new THREE.MeshPhysicalMaterial({ map: et, roughness: .08, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.6, emissiveMap: et, emissive: 0xffffff, emissiveIntensity: .05 });
    this.eyeMat = em; const eg = new THREE.SphereGeometry(.0188 * HS, 24, 18); { const uv = eg.attributes.uv, p = eg.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), k = z > 0 ? .5 / .0178 : 1.4 / .0178; uv.setXY(i, .5 + p.getX(i) * k * .72, .5 + p.getY(i) * k * .72); } }
    this.eyes = []; for (const s of [1, -1]) { const e = new THREE.Mesh(eg, em); e.position.set(HX(.6135), HY(.8655), .0355 * HS * s); e.rotation.y = Math.PI / 2 - s * .72; this.b.head.add(e); this.eyes.push(e); }
    const lm = new THREE.MeshStandardMaterial({ color: 0x6b432b, roughness: .85 }), lg = new THREE.SphereGeometry(.0206 * HS, 20, 12, 0, 6.3, 0, 1.45);
    this.lids = this.eyes.map((e, i) => { const l = new THREE.Mesh(lg, lm), h = new THREE.Group(); h.position.copy(e.position); h.rotation.y = e.rotation.y; h.add(l); this.b.head.add(h); l.rotation.x = -1.15; return l; });
    const wp = []; for (const s of [1, -1]) for (let i = 0; i < 6; i++) { const a = new THREE.Vector3(HX(.65 - (i % 3) * .006), HY(.817 - (i >> 1) * .005), s * .027), L = .11 + .03 * (i % 3), d = new THREE.Vector3(-.35 + .16 * i / 5, .32 - .14 * i, s).normalize(); let q = a.clone(); for (let k = 1; k <= 5; k++) { const t = k / 5, r = a.clone().addScaledVector(d, L * t); r.y -= .035 * t * t; wp.push(q.x, q.y, q.z, r.x, r.y, r.z); q = r; } }
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3)); this.b.head.add(new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0xfff6e8, transparent: true, opacity: .55 })));
    this.st = { ph: 0, blink: 2, air: 0, lean: 0, yaw: 0, tail: 0, crouch: 0, land: 0, ear: 0, tw: 0, pose: {} }; this.P = {};
    const L = (a, b) => this.rest[a].distanceTo(this.rest[b]);
    this.legs = {}; for (const s of ['L', 'R']) { this.legs['f' + s] = { u: 'fu' + s, l: 'fl' + s, p: 'fp' + s, a: L('fu' + s, 'fl' + s), c: L('fl' + s, 'fp' + s), par: 'chest', bend: -1, foot: new THREE.Vector2(.03, -.125) }; this.legs['h' + s] = { u: 'hu' + s, l: 'hl' + s, p: 'hm' + s, a: L('hu' + s, 'hl' + s), c: L('hl' + s, 'hm' + s), par: 'pelvis', bend: 1, foot: new THREE.Vector2(.03, -.24) }; }
  }
  // planar two-bone reach: ankle target (x,y) in body space
  reach(k, x, y, paw) {
    const L = this.legs[k], b = this.b, R = this.rest; const parA = this.ang[L.par], o = this.pos(L.u);
    let dx = x - o.x, dy = y - o.y, d = Math.hypot(dx, dy); d = Math.min(Math.max(d, Math.abs(L.a - L.c) + .02), (L.a + L.c) * .998);
    const base = Math.atan2(dy, dx), A = Math.acos((L.a * L.a + d * d - L.c * L.c) / (2 * L.a * d)), ua = base + L.bend * A;
    const kx = o.x + Math.cos(ua) * L.a, ky = o.y + Math.sin(ua) * L.a, ex = o.x + Math.cos(base) * d, ey = o.y + Math.sin(base) * d, la = Math.atan2(ey - ky, ex - kx);
    const ru = Math.atan2(R[L.l].y - R[L.u].y, R[L.l].x - R[L.u].x), rl = Math.atan2(R[L.p].y - R[L.l].y, R[L.p].x - R[L.l].x);
    const U = ua - ru, W = la - rl; b[L.u].rotation.z = U - parA; b[L.l].rotation.z = W - U; b[L.p].rotation.z = paw - W; if (k[0] == 'h') b['hp' + k[1]].rotation.z = Math.max(-.5, Math.min(.6, -paw * .85));
  }
  pos(n) { // body-space position of a joint whose parents only rotate about z
    const chain = []; let b = this.b[n]; while (b && b.isBone) { chain.push(b); b = b.parent; } let a = 0, x = 0, y = 0; for (let i = chain.length - 1; i >= 0; i--) { const q = chain[i], p = q.position; x += p.x * Math.cos(a) - p.y * Math.sin(a); y += p.x * Math.sin(a) + p.y * Math.cos(a); a += q.rotation.z; } return { x, y };
  }
  // s: {mode, speed, vy, dt, face, t, grip}
  update(s) {
    const S = this.st, b = this.b, dt = Math.min(s.dt, .05), P = this.P, sm = (k, v, r) => (P[k] = P[k] === undefined ? v : P[k] + (v - P[k]) * (1 - Math.exp(-r * dt)));
    const sp = Math.abs(s.speed || 0), m = s.mode, run = Math.max(0, Math.min(1, (sp - 4) / 5)), amp = Math.min(1, sp / 3);
    const stride = .55 + sp * .165; S.ph += dt * (m == 'swim' ? 1.5 + sp * .2 : m == 'climb' ? sp * .8 : Math.min(3.4, sp / stride / 1.05)); const w = S.ph * 6.2832, t = s.t;
    let pel = 0, ches = 0, py = 0, px = 0, nk = 0, hd = 0, sp1 = 0, tail = [.1, .15, .2], feet = null, roll = 0, bp = 0;
    const g = { fL: [.285, .125, 0], fR: [.285, .125, 0], hL: [-.44, .24, 0], hR: [-.44, .24, 0] };
    const cyc = (k, ph, len, lift, c, y0, duty) => { const u = ((ph % 1) + 1) % 1, o = g[k]; if (u < duty) { const q = u / duty; o[0] = c + len * (.5 - q); o[1] = y0 + (q > .8 ? (q - .8) * lift * .8 : 0); o[2] = q > .7 ? -(q - .7) * 1.6 : 0; } else { const q = (u - duty) / (1 - duty), e = q * q * (3 - 2 * q); o[0] = c + len * (e - .5); o[1] = y0 + Math.sin(q * Math.PI) * lift; o[2] = -Math.sin(q * Math.PI) * 1.05 * (1 - q * .55); } };
    if (m == 'ground') {
      const u = S.ph; if (sp < .15) { const br = Math.sin(t * 2.1) * .006; py = br - .004; nk = Math.sin(t * .7) * .03; hd = -nk + Math.sin(t * .43) * .04; tail = [.05, .1, .15 + Math.sin(t * 1.3) * .22]; ches = br * .5; }
      else { // walk/trot blending into a rotary gallop
        const wl = Math.min(.42, .14 + sp * .05), gl = .52 + run * .26, len = wl + (gl - wl) * run, lift = .06 + .1 * run + .02 * amp, du = .62 - .3 * run, G = run;
        cyc('hL', u + 0, len, lift, -.4 + .06 * G, .24, du); cyc('hR', u + .5 - .38 * G, len, lift, -.4 + .06 * G, .24, du); cyc('fL', u + .75 - .22 * G, len, lift * 1.1, .3 + .06 * G, .125, du); cyc('fR', u + .25 + .42 * G - .02, len, lift * 1.1, .3 + .06 * G, .125, du);
        const q = Math.sin(w - .6), q2 = Math.sin(w * 2); pel = (.05 + .2 * G) * G * q; ches = -(.04 + .22 * G) * G * Math.sin(w + .5); sp1 = -.1 * G * q; py = -.02 * amp + .012 * (1 - G) * q2 + .05 * G * Math.sin(w + 1.9) - .035 * G; nk = -.34 * G + .05 * G * Math.sin(w + 1.2) - .03 * q2 * (1 - G); hd = .3 * G - ches * .5 - pel * .3; tail = [-.35 * G + .08, -.25 * G + .1 + .12 * Math.sin(w + 1), .15 + .3 * Math.sin(w + .2) * amp]; bp = 0;
      }
      if (s.push) { ches += -.06; nk -= .1; }
      if (s.skid) { bp = .16; py -= .06; g.fL[0] += .16; g.fR[0] += .12; g.fL[1] = g.fR[1] = .125; g.hL[0] += .16; g.hR[0] += .1; nk = .15; }
      if (s.duck) { py = -.26; for (const k in g) { g[k][1] = k[0] == 'f' ? .1 : .13; g[k][0] += k[0] == 'f' ? .07 : .1; } nk = -.38; hd = .4; tail = [-.2, -.2, Math.sin(t * 9) * .25]; }
      const la = Math.max(0, S.land); py -= la * .15; nk -= la * .12; S.land = Math.max(0, S.land - dt * 5.5);
    } else if (m == 'air') {
      const v = Math.max(-1, Math.min(1, (s.vy || 0) / 15)), up = Math.max(0, v), dn = Math.max(0, -v), ap = 1 - Math.abs(v); S.land = Math.min(1, dn + .25);
      bp = up * .42 - dn * .34; pel = -.1 * up + .12 * ap; ches = .1 * up - .12 * dn; nk = .05 * up + .24 * dn - .05; hd = -bp * .55; const k = Math.sin(t * 7) * .015;
      g.fL = [.3 + .16 * up + .1 * dn + k, .3 - .06 * up - .1 * dn, -.9 * up - .5 * ap + .1 * dn]; g.fR = [.24 + .13 * up + .13 * dn, .33 - .06 * up - .08 * dn, -1 * up - .7 * ap + .1 * dn]; g.hL = [-.46 - .26 * up + .12 * ap - .02 * dn, .28 - .07 * up + .1 * ap, -1.0 * up - .25 * ap]; g.hR = [-.4 - .24 * up + .18 * ap, .32 - .06 * up + .1 * ap, -1.15 * up - .35 * ap]; tail = [-.25 * up + .7 * dn - .1, -.1 + .3 * dn, .1 + Math.sin(t * 6) * .15];
    } else if (m == 'slam') { bp = -1.15; g.fL = [.44, .36, .6]; g.fR = [.4, .33, .6]; g.hL = [-.5, .42, .4]; g.hR = [-.46, .46, .4]; nk = .15; tail = [.9, .3, .1]; S.land = 1; }
    else if (m == 'glide') { bp = -.06 + Math.sin(t * 5) * .03; g.fL = [.56, .5, .75]; g.fR = [.52, .54, .8]; g.hL = [-.72, .5, -1.1]; g.hR = [-.68, .54, -1.15]; nk = .08; tail = [-.5, -.1, Math.sin(t * 5) * .2]; }
    else if (m == 'swim') { bp = Math.max(-.4, Math.min(.4, (s.vy || 0) * .06)) + .05; const c = (k, ph, x, y) => { const q = w + ph; g[k] = [x + Math.cos(q) * .13, y + Math.sin(q) * .08, -.5 + Math.cos(q) * .5]; }; c('fL', 0, .32, .24); c('fR', 3.14, .32, .24); c('hL', 1.6, -.42, .32); c('hR', 4.7, -.42, .32); nk = .22; tail = [-.5, .1 + Math.sin(w) * .3, Math.sin(w - 1) * .4]; }
    else if (m == 'climb') { bp = 1.25; const c = (k, ph, x, y) => { g[k] = [x + Math.sin(w + ph) * .1, y, 0]; }; c('fL', 0, .42, .27); c('fR', 3.14, .42, .27); c('hL', 3.14, -.28, .3); c('hR', 0, -.28, .3); nk = -.2; hd = -.3; tail = [.5, .3, Math.sin(t * 2) * .3]; }
    else if (m == 'hang') { bp = 1.35 + Math.sin(t * 3) * .05; g.fL = [.62, .5, -1.2]; g.fR = [.6, .46, -1.2]; g.hL = [-.55, .4, .5]; g.hR = [-.5, .36, .6]; nk = -.1; hd = -.4; tail = [.7, .3, Math.sin(t * 3) * .4]; }
    else if (m == 'ride') { py = -.1; g.fL = [.3, .27, 0]; g.fR = [.3, .27, 0]; g.hL = [-.24, .28, 0]; g.hR = [-.24, .28, 0]; bp = .12; nk = .1 + Math.sin(t * 9) * .03 * amp; tail = [.2, .2, Math.sin(t * 5) * .3]; }
    else if (m == 'sit') { bp = .62; py = -.2; g.fL = [.0, .0, 0]; pel = 0; }
    else if (m == 'dead') { bp = t * 9; g.fL = [.4, .4, 0]; g.fR = [.36, .42, 0]; g.hL = [-.5, .4, .4]; g.hR = [-.46, .44, .4]; }
    const f = m == 'ground' && sp > 1 ? 26 : 16, fl = v => v;
    pel = sm('pel', pel, f); ches = sm('ch', ches, f); sp1 = sm('sp', sp1, f); py = sm('py', py, 20); nk = sm('nk', nk, 12); hd = sm('hd', hd, 12); if (m == 'dead') P.bp = bp; bp = sm('bp', bp + (s.slope || 0), m == 'air' ? 11 : 18);
    if (s.carry) { nk = Math.max(nk, .12); }
    this.body.rotation.z = bp; const cy = .42 * (Math.abs(bp) > .5 || m == 'air' || m == 'swim' || m == 'glide' ? 1 : 0); this.body.position.y = sm('cy', cy * (1 - Math.cos(bp)) + (m == 'air' ? -.12 : 0), 14); this.body.position.x = sm('cx', cy * Math.sin(bp), 14);
    b.pelvis.position.y = b.pelvis.userData.p0.y + py; b.pelvis.rotation.z = pel; b.spine.rotation.z = sp1 - pel * .5; b.chest.rotation.z = ches - pel * .4; const ca = pel + b.spine.rotation.z + b.chest.rotation.z; this.ang = { pelvis: pel, chest: ca };
    b.neck.rotation.z = nk - ca * .6 - (m == 'ground' ? P.bp * .5 : 0); b.head.rotation.z = hd - nk * .7 - (m == 'ground' || m == 'air' ? P.bp * .3 : 0); b.head.rotation.y = sm('hy', s.look || 0, 6); b.jaw.rotation.z = sm('jaw', s.carry ? -.42 : s.roar ? -.7 : sp > 8 ? -.13 - .05 * Math.sin(w) : 0, 14);
    for (const k in g) { const o = g[k], q = P[k] || (P[k] = [...o]), r = 1 - Math.exp(-(m == 'ground' ? (sp > .2 ? 60 : 16) : 15) * dt); for (let i = 0; i < 3; i++) q[i] += (o[i] - q[i]) * r; this.reach(k, q[0], q[1], q[2]); }
    for (let i = 0; i < 3; i++) { const B = b['t' + (i + 1)]; B.rotation.z = sm('t' + i, tail[i], 9); B.rotation.y = Math.sin(t * 1.7 - i * .7) * .16; }
    S.ear -= dt; if (S.ear < 0) { S.ear = 1.2 + Math.random() * 3; S.tw = 1; S.es = Math.random() < .5 ? 'L' : 'R'; } S.tw = Math.max(0, S.tw - dt * 4); const back = sm('er', m == 'air' || m == 'glide' ? .4 * Math.min(1, sp / 8 + .3) : run * .55 + (s.duck ? .5 : 0), 8);
    for (const e of ['L', 'R']) { b['ear' + e].rotation.z = back + (S.es == e ? Math.sin(S.tw * 9) * .3 * S.tw : 0); b['ear' + e].rotation.x = (e == 'L' ? 1 : -1) * back * .3; }
    S.blink -= dt; if (S.blink < -.14) S.blink = 1.5 + Math.random() * 4; const cl = S.blink < 0 ? 1 : (m == 'dead' || s.hurt ? .8 : .1); for (const l of this.lids) l.rotation.x = -1.2 + cl * 1.7;
    const U = this.mat.uniforms_; U.uTime.value = t; U.uWind.value.set(-Math.min(.5, sp * .05) + Math.sin(t * 8) * .03, -.1 + (s.vy || 0) * -.02, Math.sin(t * 3.1) * .08);
    S.yaw += ((s.face < 0 ? Math.PI : 0) - S.yaw) * (1 - Math.exp(-14 * dt)); this.root.rotation.y = m == 'climb' ? .25 : S.yaw * 1 - (1 - Math.abs(S.yaw - Math.PI / 2) / (Math.PI / 2)) * 0; 
  }
}
