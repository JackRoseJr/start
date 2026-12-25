// Sculpted animals: fur shells, one procedural skeleton for every four-legged animal, gaits and poses.
import * as THREE from 'three';
import { U, patch } from './gfx.js';
import { skinGeo } from './load.js';
import { clamp, lerp, ss } from './util.js';
export const BN = ['pelvis', 'chest', 'neck', 'head', 'jaw', 'earL', 'earR', 't0', 't1', 't2', 't3', 'fuL', 'flL', 'fpL', 'fuR', 'flR', 'fpR', 'huL', 'hlL', 'hmL', 'hfL', 'huR', 'hlR', 'hmR', 'hfR'];
const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
const FURV = `attribute vec4 aC,aG;varying vec3 vC,vRP;varying float vG,vH,vFL;uniform float uFurN;
#ifdef FUR
attribute float aSh;
#endif
`;
export function furMat(key, o = {}) {
  const mk = fur => { const m = new THREE.MeshStandardMaterial({ roughness: .85, metalness: 0 }); if (fur) m.defines = { ...m.defines, FUR: 1 };
    return patch(m, { key: 'fur' + key + (fur ? 'S' : ''), snow: 0, canopy: 1, uniforms: o.u, foliage: .05, vpars: FURV, vmain: `vC=aC.rgb;vRP=position;vG=aG.w;vFL=aC.a;vH=0.;
#ifdef FUR
{vH=aSh;vec3 nn=normalize(objectNormal),cb=aG.xyz;
#ifdef USE_SKINNING
cb=(mat3(boneMatX+boneMatY+boneMatZ+boneMatW*0.)*cb);
#endif
}
#endif`, fpars: `varying vec3 vC,vRP;varying float vG,vH,vFL;uniform vec3 uTintA;uniform float uWhite,uDens;
float hh(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}`, fcolor: `{vec3 c=vC;float isB=step(.95,vG);c=mix(c*uTintA,mix(c,vec3(.80,.80,.79),step(.03,dot(c,vec3(.33)))),uWhite*(1.-isB)*step(.0001,vFL));diffuseColor.rgb=c;
#ifdef FUR
 if(vFL<.0012)discard;vec3 q=vRP*uDens;vec3 id=floor(q);vec3 f=fract(q);float h1=hh(id),h2=hh(id+17.),h3=hh(id+41.);vec3 ce=.5+.32*(vec3(h1,h2,h3)-.5);float d=length((f-ce)*vec3(1.,1.,1.));float len=.55+.45*h2;if(vH>len)discard;float r=.66*(1.-pow(vH/len,1.6)*.86);if(d>r)discard;diffuseColor.rgb*=(.80+.45*h3)*mix(.52,1.14,vH);
#else
 if(vFL>.0012)diffuseColor.rgb*=.60;
#endif
}`, fnormal: `roughnessFactor=mix(.86,.10,step(.95,vG));if(vG>.1&&vG<.95)roughnessFactor=.45;`, flight: `if(vG>.95){reflectedLight.indirectSpecular*=2.2;reflectedLight.directSpecular=min(reflectedLight.directSpecular*4.,vec3(3.));}`,
      post: (v, f) => { if (fur) { // displace along the skinned normal and comb direction
          v = v.replace('#include <skinning_vertex>', `#include <skinning_vertex>
{vec3 nn=normalize(objectNormal);vec3 cb=aG.xyz;
#ifdef USE_SKINNING
cb=mat3(skinMatrix)*cb;
#endif
float L=aC.a*uFurN;float h=aSh;transformed+=nn*L*h*(1.-.42*h)+normalize(cb+vec3(0.,-.35,0.))*L*h*h*.62;}`).replace(/#ifdef FUR\n\{vH=aSh;[\s\S]*?\n\}\n#endif/, '#ifdef FUR\nvH=aSh;\n#endif'); } return [v, f]; } }); };
  return [mk(false), mk(true)];
}
const FU = () => ({ uTintA: { value: new THREE.Color(1, 1, 1) }, uWhite: { value: 0 }, uDens: { value: 300 }, uFurN: { value: 1 } });
export class Species {
  constructor(name, M, o) { this.name = name; this.meta = M.meta[name]; this.geo = skinGeo(M[name], this.meta); this.u = FU(); this.u.uDens.value = o.dens; this.shells = o.shells; [this.base, this.fur] = furMat(name, { u: this.u }); const N = 40; const g = new THREE.InstancedBufferGeometry(); g.index = this.geo.index; for (const k in this.geo.attributes) g.setAttribute(k, this.geo.attributes[k]); const s = new Float32Array(N); this.sa = new THREE.InstancedBufferAttribute(s, 1); g.setAttribute('aSh', this.sa); this.fgeo = g; this.J = {}; for (const k in this.meta.joints) this.J[k] = v3(this.meta.joints[k]); }
}
const T = [...Array(24)].map(() => new THREE.Vector3()), mA = new THREE.Matrix4(), mB = new THREE.Matrix4(), qA = new THREE.Quaternion();
function frame(m, a, b, ref) { const d = T[0].subVectors(b, a).normalize(), s = T[1].crossVectors(ref, d); if (s.lengthSq() < 1e-6) s.set(1, 0, 0); s.normalize(); const u = T[2].crossVectors(d, s); m.set(s.x, u.x, d.x, a.x, s.y, u.y, d.y, a.y, s.z, u.z, d.z, a.z, 0, 0, 0, 1); return m; }
function ik(a, c, l1, l2, pole, out) { // two-segment limb: returns the middle joint
  const d = T[3].subVectors(c, a); let L = d.length(); const mx = (l1 + l2) * .998; if (L > mx) { d.multiplyScalar(mx / L); L = mx; } const mn = Math.abs(l1 - l2) * 1.05; if (L < mn) L = mn; const e = T[4].copy(d).normalize(), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), p = T[5].copy(pole).addScaledVector(e, -pole.dot(e)).normalize(); return out.copy(a).addScaledVector(e, x).addScaledVector(p, h); }
const SEGS = { pelvis: ['hip', 'spine'], chest: ['spine', 'chestj'], neck: ['neckb', 'headb'], head: ['headb', 'nose'], jaw: ['headb', 'chin'] };
export class Quad { // one animal: mesh, pose, gait
  constructor(sp, scale = 1) {
    this.sp = sp; this.scale = scale; this.obj = new THREE.Group(); const bones = BN.map(() => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; b.matrixWorldAutoUpdate = false; return b; }); this.sk = new THREE.Skeleton(bones, BN.map(() => new THREE.Matrix4())); this.mats = BN.map(() => new THREE.Matrix4());
    const mk = (g, m) => { const s = new THREE.SkinnedMesh(g, m); s.bind(this.sk, new THREE.Matrix4()); s.bindMode = 'detached'; s.bindMatrixInverse.identity(); s.frustumCulled = false; s.matrixAutoUpdate = false; s.receiveShadow = true; return s; }; this.mesh = mk(sp.geo, sp.base); this.mesh.castShadow = true; const fg = new THREE.InstancedBufferGeometry(); fg.index = sp.fgeo.index; for (const k in sp.fgeo.attributes) fg.setAttribute(k, sp.fgeo.attributes[k]); this.sh = new THREE.InstancedBufferAttribute(new Float32Array(40), 1); fg.setAttribute('aSh', this.sh); fg.instanceCount = 0; this.fg = fg; this.fur = mk(fg, sp.fur); this.obj.add(this.mesh, this.fur);
    const J = sp.J; this.J = J; this.L = { f1: J.shL.distanceTo(J.elL), f2: J.elL.distanceTo(J.wrL), f3: J.wrL.distanceTo(J.ftL), h1: J.hpL.distanceTo(J.knL), h2: J.knL.distanceTo(J.hkL), h3: J.hkL.distanceTo(J.htL) }; this.rest = {}; const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0); const R = (n, a, b, r) => { this.rest[n] = frame(new THREE.Matrix4(), a, b, r).clone().invert(); };
    for (const k in SEGS) R(k, J[SEGS[k][0]], J[SEGS[k][1]], Y); for (const s of 'LR') { R('ear' + s, J['ear0' + s], J['ear1' + s], X); R('fu' + s, J['sh' + s], J['el' + s], X); R('fl' + s, J['el' + s], J['wr' + s], X); R('fp' + s, J['wr' + s], J['ft' + s], X); R('hu' + s, J['hp' + s], J['kn' + s], X); R('hl' + s, J['kn' + s], J['hk' + s], X); R('hm' + s, J['hk' + s], J['ht' + s], X); R('hf' + s, J['ht' + s], J['hto' + s], X); } for (let i = 0; i < 4; i++) R('t' + i, J['t' + i], J['t' + (i + 1)], X);
    this.pos = new THREE.Vector3(); this.yaw = 0; this.speed = 0; this.ph = Math.random(); this.pose = 'stand'; this.w = { sit: 0, lie: 0, sleep: 0, sniff: 0, howl: 0, dead: 0, eat: 0, crouch: 0, hang: 0 }; this.look = null; this.lookY = 0; this.lookP = 0; this.wag = .3; this.pant = 0; this.bark = 0; this.t = Math.random() * 50; this.turn = 0; this.jump = 0; this.pitch = 0; this.n = new THREE.Vector3(0, 1, 0); this.limp = 0; this.bs = J.hpL.y; this.M = new THREE.Matrix4();
    this.P = {}; for (const k in J) this.P[k] = J[k].clone();
  }
  height() { return this.J.hip.y; }
  setShells(n, q) { if (n === this.ns) return; this.ns = n; for (let i = 0; i < n; i++) this.sh.array[i] = (i + 1) / n; this.sh.needsUpdate = true; this.fg.instanceCount = n; this.fur.visible = n > 0; }
  update(dt, ground) { // ground(x,z) -> height
    const J = this.J, P = this.P, L = this.L, w = this.w, S = this.scale, H = this.bs, sp = this.speed / S; this.t += dt; const t = this.t; const tgt = { sit: 0, lie: 0, sleep: 0, sniff: 0, howl: 0, dead: 0, eat: 0, crouch: 0, hang: 0 }; if (this.pose in tgt) tgt[this.pose] = 1; for (const k in w) { const r = k === 'dead' ? 3 : 4.5; w[k] += (tgt[k] - w[k]) * (1 - Math.exp(-dt * r)); }
    const lieW = clamp(w.lie + w.sleep), dead = w.dead; // gait
    const gal = ss(H * 6.2, H * 9, sp), trot = ss(H * 1.9, H * 3.4, sp) * (1 - gal), mv = ss(.03, H * .5, sp); const stride = lerp(lerp(H * 1.25, H * 2.1, trot), H * 4.2, gal); this.ph = (this.ph + dt * sp / Math.max(stride, .05)) % 1; const ph = this.ph, duty = lerp(lerp(.64, .46, trot), .30, gal);
    const off = { fL: lerp(lerp(0, 0, trot), .0, gal), fR: lerp(lerp(.5, .5, trot), .14, gal), hL: lerp(lerp(.75, .5, trot), .52, gal), hR: lerp(lerp(.25, 0, trot), .64, gal) };
    const bob = mv * H * (lerp(.010, .030, trot) * Math.cos(ph * 4 * Math.PI) + gal * .075 * Math.sin(ph * 2 * Math.PI + 1.2)), gp = gal * .16 * Math.sin(ph * 2 * Math.PI + 2.6), flex = gal * H * .13 * Math.cos(ph * 2 * Math.PI + .5);
    const br = Math.sin(t * (this.pant > .3 ? 13 : 1.9)) * H * (this.pant > .3 ? .004 : .006) * (1 - dead);
    // body plane
    const sit = w.sit * (1 - lieW), hipY = J.hip.y * lerp(1, .50, sit) * lerp(1, .36, lieW) * lerp(1, .82, w.crouch), chY = J.chestj.y * lerp(1, 1.02, sit) * lerp(1, .42, lieW) * lerp(1, .80, w.crouch); const pit = Math.atan2(chY - hipY - (J.chestj.y - J.hip.y), J.chestj.z - J.hip.z) + gp; const cp = Math.cos(pit), spn = Math.sin(pit); const hx = 0, hz = J.hip.z + sit * H * .13;
    const body = (j, out, front = 0) => { const q = J[j], dz = q.z - J.hip.z, dy = q.y - J.hip.y; out.set(q.x, hipY + bob + br * front + dy * cp + dz * spn, hz + dz * cp - dy * spn + flex * (front - .5)); return out; };
    body('hip', P.hip); body('spine', P.spine, .5); P.spine.y += gal * H * .05 * Math.sin(ph * 6.283 - .4) + br; body('chestj', P.chestj, 1); body('neckb', P.neckb, 1); for (const s of 'LR') { body('sh' + s, P['sh' + s], 1); body('hp' + s, P['hp' + s], 0); }
    // head and neck
    let ly = this.lookY, lp = this.lookP; if (this.look) { const dx = this.look.x - this.pos.x, dz = this.look.z - this.pos.z, a = Math.atan2(dx, dz) - this.yaw; const y = Math.atan2(Math.sin(a), Math.cos(a)); ly = clamp(y, -1.15, 1.15) * (Math.abs(y) > 2.3 ? 0 : 1); lp = clamp(Math.atan2(this.look.y - (this.pos.y + J.headb.y * S), Math.hypot(dx, dz)), -.8, .6); } this.ly = (this.ly || 0) + (ly - (this.ly || 0)) * (1 - Math.exp(-dt * 5)); this.lp_ = (this.lp_ || 0) + (lp - (this.lp_ || 0)) * (1 - Math.exp(-dt * 5)); ly = this.ly; lp = this.lp_;
    const nk = T[10].subVectors(J.headb, J.neckb), nl = nk.length(); let na = Math.atan2(nk.y, nk.z); const down = Math.max(w.sniff, w.eat); const nodW = mv * .05 * Math.sin(ph * 4 * Math.PI + 1); na = lerp(na, -.62 - .10 * Math.sin(t * 2.3) * w.sniff, down * (1 - lieW)); na = lerp(na, na * .45, w.crouch * .8); na = lerp(na, 1.25, w.howl); na = lerp(na, .30, w.lie * .5); na = lerp(na, -.30, w.sleep); na = lerp(na, .35, gal * .8); na += nodW + pit * .4 + lp * .25 + this.bark * .12; if (down > .5) ly += .35 * Math.sin(t * 1.3) * w.sniff;
    const cyn = Math.cos(ly * .5), syn = Math.sin(ly * .5); P.headb.set(P.neckb.x + Math.cos(na) * syn * nl, P.neckb.y + Math.sin(na) * nl, P.neckb.z + Math.cos(na) * cyn * nl); if (down > .01 || w.sleep > .01) P.headb.y = Math.max(P.headb.y, H * lerp(.05, .24, w.sleep)); const hd = T[11].subVectors(J.nose, J.headb), hl = hd.length(); let ha = Math.atan2(hd.y, hd.z); ha = lerp(ha, -1.0, down * (1 - lieW)); ha = lerp(ha, 1.05, w.howl); ha = lerp(ha, -.12, w.sleep); ha += lp * .8 + this.bark * .22 - nodW * .6; const hy = ly + this.tilt_(dt) * 0;
    const D = T[12].set(Math.cos(ha) * Math.sin(hy), Math.sin(ha), Math.cos(ha) * Math.cos(hy)); P.nose.copy(P.headb).addScaledVector(D, hl); const roll = this.roll || 0; const UPH = T[13].set(-Math.sin(roll) * Math.cos(hy), Math.cos(roll), Math.sin(roll) * Math.sin(hy)); const hm = frame(mA, P.headb, P.nose, UPH).clone(), rh = this.rest.head; const HM = this.hm ||= new THREE.Matrix4(); HM.multiplyMatrices(hm, rh); const jo = clamp(this.bark * .55 + (this.pant > .3 ? .16 + .05 * Math.sin(t * 13) : 0) + w.eat * (.10 + .10 * Math.sin(t * 9)) + w.howl * .12); P.chin.copy(J.chin).sub(J.headb).applyAxisAngle(T[14].set(1, 0, 0), jo).add(J.headb).applyMatrix4(HM);
    for (const s of 'LR') { const e0 = P['ear0' + s].copy(J['ear0' + s]).applyMatrix4(HM), g = s === 'L' ? 1 : -1, back = clamp((this.earB || 0) + gal * .7 + w.sleep * .4); const e = T[15].subVectors(J['ear1' + s], J['ear0' + s]); e.applyAxisAngle(T[14].set(1, 0, 0), -back * .9 + .05 * Math.sin(t * .9 + g) + .12 * Math.max(0, Math.sin(t * .37 + g * 2) - .93) * 14 * Math.sin(t * 40)); e.applyMatrix3(T3.setFromMatrix4(HM)); P['ear1' + s].copy(e0).add(e); }
    // legs
    const M = this.M; const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), gy = this.pos.y; const tp = Math.tan((this.pg || 0) * .8); const gr = (x, z) => ground ? clamp((ground(this.pos.x + (x * cy + z * sy) * S, this.pos.z + (-x * sy + z * cy) * S) - gy) / S - z * tp, -H * .22, H * .22) : 0;
    for (const s of 'LR') {
      const g = s === 'L' ? 1 : -1; // front
      let f = (ph + off['f' + s]) % 1, x = J['ft' + s].x * lerp(1, .55, gal + trot * .4), z0 = J['ft' + s].z, z = z0, y = 0, curl = 0; if (f < duty) z = z0 + mv * stride * duty * (.5 - f / duty); else { const q = (f - duty) / (1 - duty), e = q * q * (3 - 2 * q); z = z0 + mv * stride * duty * (e - .5); y = mv * Math.sin(q * Math.PI) * H * lerp(lerp(.12, .20, trot), .30, gal); curl = Math.sin(Math.min(1, q * 1.4) * Math.PI) * mv; } if (this.limp && s === 'L') { y += H * .10 * mv * this.limp; }
      const ft = P['ft' + s].set(x, J['ft' + s].y + y + gr(x, z) * (1 - lieW), z); if (sit > .01) ft.z = lerp(ft.z, z0 - H * .03, sit); if (lieW > .01) { ft.lerp(T[16].set(J['ft' + s].x * 1.05, J['ft' + s].y, J.sh0z ?? P['sh' + s].z + H * .42), lieW); } if (this.dig) { ft.y += this.dig * H * .12 * Math.max(0, Math.sin(t * 14 + g * 1.57)); ft.z += this.dig * H * .2 * Math.cos(t * 14 + g * 1.57); }
      if (w.hang > .01) ft.lerp(T[16].set(J['ft' + s].x * .8, P['sh' + s].y - H * .30, P['sh' + s].z - (L.f1 + L.f2 + L.f3) * .62), w.hang); const pa = lerp(0, 1.0, curl) + lieW * 1.35 - w.hang * 1.25; const wr = P['wr' + s]; const r0 = T[17].subVectors(J['wr' + s], J['ft' + s]); wr.set(ft.x + r0.x, ft.y + r0.y * Math.cos(pa) + (-r0.z) * Math.sin(pa) * .0, ft.z + r0.z - r0.y * Math.sin(pa)); const sh = P['sh' + s]; ik(sh, wr, L.f1, L.f2, T[18].set(g * .10, -.15, -1), P['el' + s]); const el = P['el' + s]; const dl = el.distanceTo(wr); if (dl > L.f2 * 1.02) wr.sub(el).multiplyScalar(L.f2 / dl).add(el);
      P['fto' + s].copy(ft).add(T[16].set(0, 0, H * .1));
      f = (ph + off['h' + s]) % 1; x = J['ht' + s].x * lerp(1, .6, gal + trot * .4); z0 = J['ht' + s].z; z = z0; y = 0; curl = 0; if (f < duty) z = z0 + mv * stride * duty * (.5 - f / duty); else { const q = (f - duty) / (1 - duty), e = q * q * (3 - 2 * q); z = z0 + mv * stride * duty * (e - .5); y = mv * Math.sin(q * Math.PI) * H * lerp(lerp(.10, .16, trot), .22, gal); curl = Math.sin(q * Math.PI) * mv; }
      const ht = P['ht' + s].set(x, J['ht' + s].y + y + gr(x, z) * (1 - lieW), z); const fold = Math.max(sit, lieW); if (fold > .01) ht.lerp(T[16].set(J['ht' + s].x * 1.25, J['ht' + s].y, P['hp' + s].z + H * lerp(.36, .42, lieW)), fold); const m0 = T[17].subVectors(J['hk' + s], J['ht' + s]), ml = m0.length(); let ma = Math.atan2(m0.y, -m0.z); ma = ma - curl * .55 + (mv * (f < duty ? (f / duty - .35) * .7 : 0)) * -1; ma = lerp(ma, .10, fold); if (w.hang > .01) { ht.lerp(T[16].set(J['ht' + s].x * .8, P['hp' + s].y - H * .22, P['hp' + s].z - (L.h1 + L.h2 + L.h3) * .80), w.hang); ma = lerp(ma, 2.75, w.hang); } const hk = P['hk' + s].set(ht.x + m0.x, ht.y + Math.sin(ma) * ml, ht.z - Math.cos(ma) * ml); const hp = P['hp' + s]; ik(hp, hk, L.h1, L.h2, T[18].set(g * (.12 + fold * .35), .15 + fold * .5, 1), P['kn' + s]); const kn = P['kn' + s], dk = kn.distanceTo(hk); if (dk > L.h2 * 1.02) hk.sub(kn).multiplyScalar(L.h2 / dk).add(kn);
      const ta = curl * .9; P['hto' + s].copy(ht).add(T[16].set(0, (J['hto' + s].y - J['ht' + s].y) - Math.sin(ta) * H * .06 - w.hang * H * .1, (J['hto' + s].z - J['ht' + s].z) * (1 - 1.7 * w.hang)));
    }
    // tail
    const wg = this.wag * (1 - w.sleep) * (1 - dead), wa = Math.sin(t * lerp(5, 15, clamp(this.wag))) * wg; let prev = body('t0', P.t0, 0); if (sit > 0) prev.y += 0; for (let i = 0; i < 4; i++) { const d = T[16].subVectors(J['t' + (i + 1)], J['t' + i]); const droop = (this.tailD || 0) * .5 - gal * .15; d.applyAxisAngle(T[14].set(1, 0, 0), -pit * .7 + droop * (i ? .35 : 1) + .05 * Math.sin(t * 1.3 + i)); d.applyAxisAngle(T[14].set(0, 1, 0), wa * (.35 + i * .10)); P['t' + (i + 1)].copy(prev).add(d); if (P['t' + (i + 1)].y < H * .04) P['t' + (i + 1)].y = H * .04; prev = P['t' + (i + 1)]; }
    // root transform
    const pitchG = ground ? Math.atan2(ground(this.pos.x + sy * J.chestj.z * S, this.pos.z + cy * J.chestj.z * S) - ground(this.pos.x + sy * J.hip.z * S, this.pos.z + cy * J.hip.z * S), (J.chestj.z - J.hip.z) * S) : 0; this.pg = (this.pg || 0) + (clamp(pitchG, -.7, .7) - (this.pg || 0)) * (1 - Math.exp(-dt * 7)); qA.setFromEuler(EU.set(-this.pg * .8 - this.pitch, this.yaw, dead * 1.45 - this.turn * .10, 'YXZ')); M.compose(T[19].set(this.pos.x, this.pos.y + this.jump + dead * J.shL.x * 1.1 * S, this.pos.z), qA, T[20].setScalar(S)); this.root = M;
    const set = (n, a, b, ref) => { const i = BN.indexOf(n), m = this.mats[i]; m.multiplyMatrices(frame(mB, a, b, ref), this.rest[n]); this.sk.bones[i].matrixWorld.multiplyMatrices(M, m); }; const X = T[21].set(1, 0, 0), Y = T[22].set(0, 1, 0);
    set('pelvis', P.hip, P.spine, Y); set('chest', P.spine, P.chestj, Y); set('neck', P.neckb, P.headb, Y); for (const n of ['head']) { const i = 3; this.mats[i].copy(HM); this.sk.bones[i].matrixWorld.multiplyMatrices(M, HM); } set('jaw', P.headb, P.chin, UPH); { const JM = this.mats[4]; if (jo < .001) JM.copy(HM), this.sk.bones[4].matrixWorld.multiplyMatrices(M, HM); }
    for (const s of 'LR') { const HX = T[23].set(1, 0, 0).applyMatrix3(T3.setFromMatrix4(HM)); set('ear' + s, P['ear0' + s], P['ear1' + s], HX); set('fu' + s, P['sh' + s], P['el' + s], X); set('fl' + s, P['el' + s], P['wr' + s], X); set('fp' + s, P['wr' + s], P['ft' + s], X); set('hu' + s, P['hp' + s], P['kn' + s], X); set('hl' + s, P['kn' + s], P['hk' + s], X); set('hm' + s, P['hk' + s], P['ht' + s], X); set('hf' + s, P['ht' + s], P['hto' + s], X); } for (let i = 0; i < 4; i++) set('t' + i, P['t' + i], P['t' + (i + 1)], X);
    this.bark = Math.max(0, this.bark - dt * 5.5); this.sk.update();
    // footfall events
    const st = Math.floor(ph * 2 + .02); if (st !== this.lst) { this.lst = st; if (mv > .4 && this.onStep) { const s = st ? 'R' : 'L'; for (const k of ['ft', 'ht']) { const f = P[k + s]; this.onStep(this.pos.x + (f.x * cy + f.z * sy) * S, this.pos.z + (-f.x * sy + f.z * cy) * S, this.yaw, k); } } }
  }
  tilt_() { return 0; }
  headPos(out) { return out.copy(this.P.headb).applyMatrix4(this.M); }
  nosePos(out) { return out.copy(this.P.nose).applyMatrix4(this.M); }
}
const T3 = new THREE.Matrix3(), EU = new THREE.Euler();
