// Living animals: loading, skin, eyes, plumage. Produced by Jack Orville Rose Jr
import { T, tex, json, b64, clamp, rng } from './util.js';
import { lit, U, G } from './gfx.js';
const cache = {}; let SK = null;
async function skins() { return SK ||= Promise.all([tex('assets/tex/skin_scale.jpg', { an: G.q.aniso }), tex('assets/tex/skin_hide.jpg', { an: G.q.aniso })]); }
export const DIN = {}; // per species runtime tuning, filled by species.js
const TRI = `vec3 tri3(sampler2D t,vec3 p,vec3 n,out float h){vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;vec3 a=texture2D(t,p.zy).xyz,b=texture2D(t,p.xz+.37).xyz,c=texture2D(t,p.xy+.71).xyz;h=a.b*w.x+b.b*w.y+c.b*w.z;a.xy=a.xy*2.-1.;b.xy=b.xy*2.-1.;c.xy=c.xy*2.-1.;return vec3(0.,a.y,a.x)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c.x,c.y,0.)*w.z;}`;
function skinMat(S) {
  const c = DIN[S.name] || {}, m = new T.MeshStandardMaterial({ map: S.tA, roughness: 1, metalness: 0 });
  const uni = { tN: { value: S.tN }, tM: { value: S.tM }, tSk: { value: c.hide ? S.hide : S.sc }, uSk: { value: new T.Vector4(c.sk ?? 2.6, c.sk2 ?? 9, c.skA ?? .55, c.skB ?? .35) }, uTint: { value: new T.Color(1, 1, 1) }, uWetA: { value: 0 }, uSnowA: { value: 0 }, uEye: { value: S.J.eyes[0] ? new T.Vector4(...S.J.eyes[0].c, S.J.eyes[0].r) : new T.Vector4(0, -99, 0, 1) } }; S.uni = uni;
  return lit(m, {
    key: 'skin' + (c.hide ? 1 : 0), uni,
    vpars: 'attribute float side;varying vec3 vRest;varying float vSide;varying mat3 vRot;', vnormal: '#include <beginnormal_vertex>\nvRest=position;vSide=side;',
    vpos: 'mat3 rm=mat3(1.);\n#ifdef USE_SKINNING\nrm=mat3(bindMatrixInverse*(skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW)*bindMatrix);\n#endif\nvRot=mat3(modelViewMatrix)*rm;',
    fpars: 'uniform sampler2D tN,tM,tSk;uniform vec4 uSk;uniform vec3 uTint;uniform float uWetA,uSnowA;uniform vec4 uEye;varying vec3 vRest;varying float vSide;varying mat3 vRot;' + TRI + 'vec3 gMask;float gH;',
    fmap: `#include <map_fragment>\ngMask=texture2D(tM,vMapUv).rgb;diffuseColor.rgb*=uTint;{float l_=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=max(mix(vec3(l_),diffuseColor.rgb,1.24),0.)*(.40+l_*.72);{float hi_=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),lo_=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)),k_=smoothstep(.10,.42,hi_-lo_);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),k_*.38)*(1.-.35*k_);}float ed=length(vec3(vRest.xy,abs(vRest.z))-uEye.xyz)/uEye.w;diffuseColor.rgb*=mix(.20,1.,smoothstep(1.05,1.95,ed));}`,
    fnormal: `{vec3 rn=texture2D(tN,vMapUv).xyz*2.-1.;rn.z*=vSide;rn=normalize(rn);float h1,h2;vec3 d1=tri3(tSk,vRest*uSk.x,rn,h1),d2=tri3(tSk,vRest*uSk.y+.3,rn,h2);float fd=clamp(1.-length(vViewPosition)*.012,0.,1.);rn=normalize(rn+(d1*uSk.z+d2*uSk.w*fd));gH=h1*.6+h2*.4;normal=normalize(vRot*rn);
float cavi=mix(1.,smoothstep(.05,.75,h1)*.6+.4,uSk.z)*mix(1.,smoothstep(.05,.7,h2)*.5+.5,uSk.w*fd);diffuseColor.rgb*=mix(1.,cavi,.75);roughnessFactor=clamp(roughnessFactor+(.45-h1)*.22,.2,1.);
vec3 wn=normalize((uVInv*vec4(normal,0.)).xyz);float wet=max(uWet*.75,uWetA*smoothstep(.55,.15,vWP.y-uCam.y+2.));diffuseColor.rgb*=mix(1.,.62,wet);roughnessFactor=mix(roughnessFactor,.24+h1*.15,wet);float sn=uSnowA*smoothstep(.62,.88,wn.y+h1*.22-.1+gMask.r*.1-.1);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.89,.94),sn);}`,
    frough: 'float roughnessFactor=gMask.g*1.02;', ao: '(gMask.r*.85+.15)', wrap: 'vec3(.22,.10,.07)', shn: 'normalize((uVInv*vec4(normalize(vNormal),0.)).xyz)'
  });
}
function eyeMat(e, u) {
  return lit(new T.MeshStandardMaterial({ color: 0xffffff, roughness: .08, metalness: 0 }), {
    key: 'eye', uni: { uIr: { value: new T.Color(...e.col) }, uEy: { value: new T.Vector3(e.pupil, e.slit || 0, e.r) }, uGz: u }, vpars: 'varying vec3 vL;', vpos: 'vL=normalize(position);',
    fpars: `varying vec3 vL;uniform vec3 uIr,uEy;uniform vec3 uGz;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float vn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+vec2(1.,1.)),f.x),f.y);}`,
    fmap: `{vec3 g=normalize(uGz);vec3 ux=normalize(cross(vec3(0.,1.,0.),g)),uy=cross(g,ux);vec3 l=normalize(vL);float c=dot(l,g);vec2 q=vec2(dot(l,ux),dot(l,uy));float r=length(q);float a=atan(q.y,q.x);float ir=c>0.?1.-smoothstep(.70,.76,r):0.;vec2 pq=q*vec2(mix(1.,2.6,uEy.y),mix(1.,.62,uEy.y));float pp=c>0.?1.-smoothstep(uEy.x*.72,uEy.x*.72+.05,length(pq)):0.;float fib=vn2(vec2(a*9.,r*5.))*.6+vn2(vec2(a*23.,r*9.))*.4;vec3 iris=uIr*uIr*(.40+.80*fib)*mix(1.15,.22,smoothstep(.46,.72,r));iris*=mix(.35,1.,smoothstep(uEy.x*.72,uEy.x*.72+.16,length(pq)));vec3 scl=vec3(.035,.024,.018);diffuseColor.rgb=mix(mix(scl,iris,ir),vec3(.004),pp);}`,
    ao: '.55'
  });
}
export async function species(name) { return cache[name] ||= load(name); }
export function dropSpecies(keep) { for (const k in cache) if (!keep.includes(k)) { cache[k].then(s => { [s.tA, s.tN, s.tM].forEach(t => t.dispose()); s.geo.forEach(g => g.dispose()); s.hgeo?.dispose(); s.fz?.geo.forEach(g => g.dispose()); }); delete cache[k]; } }
async function load(name) {
  const p = 'assets/dino/' + name, [J, tA, tN, tM, sk] = await Promise.all([json(p + '.json'), tex(p + '_a.jpg', { srgb: 1, clamp: 1, an: G.q.aniso }), tex(p + '_n.jpg', { clamp: 1, an: G.q.aniso }), tex(p + '_m.jpg', { clamp: 1, an: 4 }), skins()]);
  const S = { name, J, tA, tN, tM, sc: sk[0], hide: sk[1] }, n = J.nv, q = new Uint16Array(b64(J.pos)), P = new Float32Array(n * 3), sd = new Float32Array(n);
  for (let i = 0; i < n; i++) { for (let a = 0; a < 3; a++) P[i * 3 + a] = J.lo[a] + q[i * 3 + a] / 65535 * (J.hi[a] - J.lo[a]); sd[i] = i < n / 2 ? 1 : -1; if (q[i * 3 + 2] > 0 && Math.abs(P[i * 3 + 2]) < 2e-5 * (J.hi[2] - J.lo[2])) P[i * 3 + 2] = 0; }
  const uv = new Uint16Array(b64(J.uv)); for (let i = 0; i < n; i++) uv[i * 2 + 1] = 65535 - uv[i * 2 + 1];
  const at = { position: new T.BufferAttribute(P, 3), normal: new T.BufferAttribute(new Int8Array(b64(J.nrm)), 3, true), uv: new T.BufferAttribute(uv, 2, true), side: new T.BufferAttribute(sd, 1), skinIndex: new T.BufferAttribute(new Uint8Array(b64(J.si)), 4), skinWeight: new T.BufferAttribute(new Uint8Array(b64(J.sw)), 4, true) };
  S.P = P; S.geo = J.lod.map(l => { const g = new T.BufferGeometry(); for (const k in at) g.setAttribute(k, at[k]); g.setIndex(new T.BufferAttribute(J.i32 ? new Uint32Array(b64(l)) : new Uint16Array(b64(l)), 1)); g.computeBoundingSphere(); g.boundingSphere.radius *= 1.35; return g; });
  S.R = S.geo[0].boundingSphere.radius; S.mat = skinMat(S);
  if (J.hard) { const h = J.hard, g = new T.BufferGeometry(), hn = h.n, b = new Uint8Array(b64(h.bone)), si = new Uint8Array(hn * 4), sw = new Uint8Array(hn * 4); for (let i = 0; i < hn; i++) { si[i * 4] = b[i]; sw[i * 4] = 255; } g.setAttribute('position', new T.BufferAttribute(new Float32Array(b64(h.pos)), 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(b64(h.nrm)), 3, true)); const c8 = new Uint8Array(b64(h.col)), c = new Float32Array(c8.length); for (let i = 0; i < c.length; i++) c[i] = Math.pow(c8[i] / 255, 2.2); g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4, true)); g.setIndex(new T.BufferAttribute(new Uint32Array(b64(h.idx)), 1)); g.boundingSphere = S.geo[0].boundingSphere.clone(); S.hgeo = g; S.hmat = lit(new T.MeshStandardMaterial({ vertexColors: true, roughness: .38 }), { key: 'hard', vpars: 'varying vec3 vRest;', vpos: 'vRest=position;', fpars: 'varying vec3 vRest;', fmap: '{float s=texture2D(uNoise,vRest.xy*vec2(1.6,7.)).r*.6+texture2D(uNoise,vRest.yz*vec2(9.,3.)).r*.4;diffuseColor.rgb*=.72+.55*s;}', ao: '.7' }); }
  S.gz = { value: new T.Vector3(.35, 0, 1) }; S.emat = J.eyes.map(e => eyeMat(e, S.gz)); // sample lid colour from the painted skin
  try { const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(tA.image, 0, 0, 1024, 1024); const e = J.eyes[0]; let r = 0, g = 0, b = 0, w = 0; if (e) for (let i = 0; i < n / 2; i++) { const d = Math.hypot(P[i * 3] - e.c[0], P[i * 3 + 1] - e.c[1], P[i * 3 + 2] - e.c[2]); if (d > e.r * 1.3 && d < e.r * 3.2) { const px = x.getImageData(uv[i * 2] / 65535 * 1023, (1 - uv[i * 2 + 1] / 65535) * 1023, 1, 1).data; r += px[0]; g += px[1]; b += px[2]; w++; } } S.lid = new T.Color().setRGB(r / w / 255, g / w / 255, b / w / 255, T.SRGBColorSpace).multiplyScalar(.30); } catch (_) { S.lid = new T.Color(.1, .08, .06); }
  S.lmat = lit(new T.MeshStandardMaterial({ color: S.lid, roughness: .55, side: T.DoubleSide }), { key: 'lid', uni: { tSk: { value: S.sc } }, vpars: 'varying vec3 vRest;', vpos: 'vRest=normalize(position);', fpars: 'uniform sampler2D tSk;varying vec3 vRest;', fmap: 'diffuseColor.rgb*=.55+.8*texture2D(tSk,vRest.xy*.35).b;', ao: '.6' });
  if (DIN[name]?.fuzz) { const F = await import('./plume.js'); await F.prep(S, DIN[name].fuzz); }
  return S;
}
let UID = 1;
export class Dino {
  constructor(S, o = {}) {
    this.S = S; this.name = S.name; this.id = UID++; this.c = DIN[S.name] || {}; this.size = o.size ?? 1; this.g = new T.Group(); this.g.scale.setScalar(this.size); const J = S.J, R = this.rnd = rng(o.seed ?? this.id * 77);
    this.B = {}; const bones = J.bones.map(([n]) => { const b = new T.Bone(); b.name = n; this.B[n] = b; return b; }); this.rest = {};
    J.bones.forEach(([n, p, q], i) => { const b = bones[i]; if (p) { const pp = J.bones.find(x => x[0] === p)[2]; b.position.set(q[0] - pp[0], q[1] - pp[1], q[2] - pp[2]); this.B[p].add(b); } else b.position.set(...q); this.rest[n] = b.position.clone(); }); this.pos0 = Object.fromEntries(J.bones.map(b => [b[0], new T.Vector3(...b[2])]));
    this.root = bones[0]; this.body = new T.SkinnedMesh(S.geo[0], S.mat); this.body.add(this.root); this.body.updateMatrixWorld(true); this.sk = new T.Skeleton(bones); this.body.bind(this.sk, new T.Matrix4()); this.body.castShadow = true; this.g.add(this.body);
    if (S.hgeo) { this.hard = new T.SkinnedMesh(S.hgeo, S.hmat); this.hard.bind(this.sk, new T.Matrix4()); this.hard.castShadow = false; this.g.add(this.hard); }
    this.eyes = []; this.lids = []; const EG = eyeGeo(), LG = lidGeo(); J.eyes.forEach((e, i) => { for (const s of [1, -1]) { const hp = this.pos0[e.bone], piv = new T.Group(); piv.position.set(e.c[0] - hp.x, e.c[1] - hp.y, (e.c[2] - hp.z) * s); piv.scale.set(e.r, e.r, e.r * s); this.B[e.bone].add(piv); const m = new T.Mesh(EG, S.emat[i]); m.frustumCulled = false; piv.add(m); this.eyes.push(m); const u = new T.Mesh(LG, S.lmat), l = new T.Mesh(LG, S.lmat); l.scale.y = -1; u.frustumCulled = l.frustumCulled = false; u.rotation.set(-.42, 0, 0); l.rotation.set(.72, 0, 0); piv.add(u, l); this.lids.push([u, l]); } });
    if (S.fz) { this.plumes = S.fz.attach(this); }
    this.lod = 0; this.pos = new T.Vector3(); this.yaw = 0; this.g.traverse(m => { m.userData.dino = this; });
  }
  setLod(l) { if (l === this.lod) return; this.lod = l; this.body.geometry = this.S.geo[l]; if (this.hard) this.hard.visible = l < 2; const v = l < 2; this.eyes.forEach(e => e.visible = v); this.lids.forEach(p => p.forEach(q => q.visible = l < 1)); this.plumes?.forEach(p => p.lod(l)); }
  blink(k) { for (const [u, l] of this.lids) { u.rotation.x = -.42 + k * .62; l.rotation.x = .72 - k * .5; } }
  world(b, v = new T.Vector3()) { return this.B[b].getWorldPosition(v); }
}
let _e, _l; const eyeGeo = () => _e ||= new T.SphereGeometry(1, 28, 20); const lidGeo = () => { if (_l) return _l; const g = new T.SphereGeometry(1.09, 26, 10, 0, Math.PI * 2, 0, Math.PI / 2); return _l = g; };
