// The cast: every stuffed animal, fruit toy and boss, as a real toy with fur, thread, glass eyes and moving limbs.
import { THREE, clamp, lerp, damp, angDiff, noise3, gz, T, TAU, WX, WZ } from './kit.js';
const BONES = ['torso', 'head', 'armL', 'armR', 'legL', 'legR', 'earL', 'earR', 'tail', 'wingL', 'wingR', 'hat', 'eyeL', 'eyeR', 'lidL', 'lidR', 'mSmile', 'mOpen', 'mTongue', 'mO', 'mGrit', 'mWavy', 'xEyes', 'spiral', 'browL', 'browR'], ONBODY = { head: 1, armL: 1, armR: 1, tail: 1, wingL: 1, wingR: 1 };
export const UNIT = .44; // metres per toy unit
const packs = {};
export const Q = { shells: 14 };
export function loadToy(k) { return packs[k] || (packs[k] = gz('data/toys/' + k + '.bin').then(unpack)); }
function unpack(buf) {
  const dv = new DataView(buf), hl = dv.getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))); let o = 4 + hl; const pad = n => (n + 3) & ~3;
  const take = (n, st) => { const s = new Uint8Array(buf, o, n * st), d = new Uint8Array(n * st); for (let a = 0; a < st; a++) for (let i = 0; i < n; i++) d[i * st + a] = s[a * n + i]; o += pad(n * st); return d; };
  const A = take(H.n, 28), I1 = new Uint16Array(buf.slice(o, o + H.ni * 2)); o += pad(H.ni * 2); const E = take(H.m, 20), I2 = H.big ? new Uint32Array(buf.slice(o, o + H.mi * 4)) : new Uint16Array(buf.slice(o, o + H.mi * 2)); o += pad(H.mi * (H.big ? 4 : 2)); const L1 = new Uint16Array(buf.slice(o, o + H.l1 * 2)); o += pad(H.l1 * 2); const L2 = H.big ? new Uint32Array(buf.slice(o, o + H.l2 * 4)) : new Uint16Array(buf.slice(o, o + H.l2 * 2));
  const vec = (src, n, st, off) => { const s = new Int16Array(src.buffer), f = new Float32Array(n * 3); for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) f[i * 3 + a] = s[(i * st + off) / 2 + a] / H.scale; return new THREE.BufferAttribute(f, 3); };
  const g = new THREE.BufferGeometry(); g.setAttribute('position', vec(A, H.n, 28, 0)); { const s = new Int16Array(A.buffer), f = new Float32Array(H.n * 2); const c = new Int8Array(A.buffer); for (let i = 0; i < H.n; i++) { f[i * 2] = s[i * 14 + 3] / 4000; f[i * 2 + 1] = c[i * 28 + 11] / 127; } g.setAttribute('aF', new THREE.BufferAttribute(f, 2)); }
  const il = (T, arr, st, off, n, norm) => new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new T(arr.buffer), st), n, off, norm);
  g.setAttribute('normal', il(Int8Array, A, 28, 8, 3, true)); g.setAttribute('aC', il(Uint8Array, A, 28, 12, 4, true)); g.setAttribute('skinIndex', il(Uint8Array, A, 28, 16, 4, false)); g.setAttribute('skinWeight', il(Uint8Array, A, 28, 20, 4, true)); g.setIndex(new THREE.BufferAttribute(I1, 1));
  const d = new THREE.BufferGeometry(); d.setAttribute('position', vec(E, H.m, 20, 0)); d.setAttribute('normal', il(Int8Array, E, 20, 8, 3, true)); d.setAttribute('aC', il(Uint8Array, E, 20, 12, 4, true)); d.setAttribute('aM', il(Uint8Array, E, 20, 16, 4, true));
  { const si = new Uint8Array(H.m * 4), sw = new Uint8Array(H.m * 4); for (let i = 0; i < H.m; i++) { si[i * 4] = E[i * 20 + 6]; sw[i * 4] = 255; } d.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); d.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4, true)); } d.setIndex(new THREE.BufferAttribute(I2, 1));
  const sh = new THREE.InstancedBufferGeometry(); for (const k in g.attributes) sh.setAttribute(k, g.attributes[k]); sh.setIndex(g.index); H.g = g; H.d = d; H.sh = sh; const thin = (a, I) => { const q = new THREE.BufferGeometry(); for (const k in a.attributes) q.setAttribute(k, a.attributes[k]); q.setIndex(new THREE.BufferAttribute(I, 1)); q.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1.2, 0), 2.6); return q; }; H.gL = thin(g, L1); H.dL = thin(d, L2); const bs = new THREE.Sphere(new THREE.Vector3(0, 1.2, 0), 2.6); g.boundingSphere = d.boundingSphere = sh.boundingSphere = bs; return H;
}
/* ---------- cloth, fur and vinyl ---------- */
const WRAP = THREE.ShaderChunk.lights_physical_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );', 'float dotNL = saturate( (dot( geometryNormal, directLight.direction )+wrapK)/(1.+wrapK) );').replace('reflectedLight.directSpecular += irradiance * BRDF_GGX','reflectedLight.directSpecular += saturate(dot(geometryNormal,directLight.direction))*directLight.color * BRDF_GGX');
const VHEAD = `attribute vec4 aC;attribute vec2 aF;uniform float uSh,uLay,uFur,uCurl;uniform vec3 uComb;varying vec4 vC;varying vec3 vP0,vNo;varying vec2 vF;varying float vH;\n`;
const FHEAD = `uniform vec3 c1,c2,c3,c4,uTint;uniform float uDen,uKind,uTintK,uPore,uFade,uWet;uniform highp sampler3D uN3;varying vec4 vC;varying vec3 vP0,vNo;varying vec2 vF;varying float vH;
vec3 toyCol(){vec3 c=mix(c1,c2,vC.x);c=mix(c,c3,vC.y);c=mix(c,c4,vC.z);return c*vC.w*3.;}
vec3 bumpN(vec3 N,vec3 V,float h){vec3 sx=dFdx(V),sy=dFdy(V),r1=cross(sy,N),r2=cross(N,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*N-g);}
`;
const KIND = { fur: 0, wool: 0, felt: 1, knit: 2, burlap: 3, squishy: 4, fuzz: 5, dough: 6, waffle: 7, cake: 8 };
function skinMat(H, U, shell) {
  const glossy = H.kind === 'squishy', m = glossy ? new THREE.MeshPhysicalMaterial({ roughness: .46, clearcoat: .55, clearcoatRoughness: .22 }) : new THREE.MeshStandardMaterial({ roughness: .92 }); const k = KIND[H.kind] ?? 0;
  if (shell) { m.alphaToCoverage = true; m.transparent = false; m.side = THREE.FrontSide; }
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U); s.vertexShader = VHEAD + s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvNo=normal;').replace('#include <begin_vertex>', `vec3 transformed=position;vP0=position;vC=aC;vF=aF;vH=0.;
${shell ? `{float h=(float(gl_InstanceID)+1.)/uSh;vH=h;vec3 n=normalize(normal),q=position*9.;vec3 cl=vec3(sin(q.y*2.1+q.z*1.7),sin(q.z*2.3+q.x*1.9),sin(q.x*2.2+q.y*1.6))*.5+vec3(sin(q.y*5.3+q.x*4.1),sin(q.z*4.7),sin(q.x*5.9+q.z*3.7))*.3;vec3 cb=uComb+cl*.55;cb-=n*dot(cb,n);float L=uFur*min(aF.x,2.);float cu=uCurl;transformed+=(n*h*(1.-.18*h)+cb*h*h*.62)*L;
if(cu>.5){float a=h*7.+dot(position,vec3(13.,17.,11.));vec3 t=normalize(cross(n,vec3(.31,.9,.2)));transformed+=(t*sin(a)+cross(n,t)*cos(a))*L*.20*h*min(cu,2.);}
if(aF.x>2.)transformed=position+n*h*uFur*aF.x;}` : ''}`);
    s.fragmentShader = (k <= 1 || k === 5 ? '#define FURRY\n' : '') + `const float wrapK=${k === 4 ? '.12' : k >= 6 ? '.25' : '.42'};\n` + FHEAD + s.fragmentShader.replace('#include <lights_physical_pars_fragment>', WRAP).replace('#include <color_fragment>', `vec3 tc=toyCol();float ao=vF.y;
vec4 n0=texture(uN3,vP0*uDen);float cloud=texture(uN3,vP0*.55).b;
${shell ? `if(vF.x<.05)discard;float st=n0.r,big=step(2.,vF.x);
if(big>.5){vec4 q=texture(uN3,vP0*.62);st=q.r;n0=q;float r=.40*(1.-vH);float a=clamp((r-st)/max(fwidth(st),.002)+.5,0.,1.);if(a<.05)discard;diffuseColor.a=a;tc=mix(tc*.55,mix(c2,vec3(1.,.95,.85),.4),smoothstep(.25,1.,vH)*(.35+.65*step(.4,fract(vH*2.2+q.g))));}
else{float r=(.62-.50*pow(vH,1.25))*(.78+.44*n0.g);float w=max(fwidth(st)*.9,.03);float a=clamp((r-st)/w+.5,0.,1.);if(a<.08)discard;diffuseColor.a=a;}
float root=big>.5?1.:mix(.50,1.06,pow(vH,.8));tc*=root*(.86+.26*n0.g);` : k <= 1 || k === 5 ? 'tc*=vF.x<.05?1.:.52;' : ''}
tc*=.90+.20*cloud;float mb=0.;
${k === 2 ? `{float a=atan(vP0.x,vP0.z)*11.,y=vP0.y*17.;vec2 q=vec2(a/3.1416*3.,y);vec2 f=fract(q)-.5;float v=abs(f.x)*1.3;float e=fract(q.y+v)-.5;float kn=smoothstep(.5,.05,abs(e))*smoothstep(.52,.34,abs(f.x));mb=kn*.020;tc*=.60+.48*kn;}` : ''}
${k === 3 ? `{vec2 q=vec2(atan(vP0.x,vP0.z)*(vP0.y>1.24?17.:21.),vP0.y*32.);vec2 f=fract(q)-.5;float o=step(.5,fract((floor(q.x)+floor(q.y))*.5));float w=o>.5?1.-abs(f.x)*1.7:1.-abs(f.y)*1.7;w*=o>.5?1.-abs(f.y)*.5:1.-abs(f.x)*.5;mb=w*.012;tc*=.58+.55*clamp(w,0.,1.)*(.8+.4*n0.g);}` : ''}
${k === 4 ? `{vec4 q=texture(uN3,vP0*(uPore>.5?.95:1.6));mb=uPore>.5?-smoothstep(.26,.05,q.r)*.012:q.a*.0016;tc*=1.-(uPore>.5?.10*smoothstep(.3,.05,q.r):0.);tc*=.96+.08*q.b;}` : ''}
${k >= 6 ? `{vec4 q=texture(uN3,vP0*1.3),q2=texture(uN3,vP0*3.1);mb=(q.a*.6+q2.a*.4)*${k === 7 ? '.022' : k === 8 ? '.010' : '.012'}-${k === 7 ? '.012*smoothstep(.22,.05,q2.r)' : '0.'};tc*=.82+.30*q.a+.1*q2.b;}` : ''}
tc=mix(tc,uTint,uTintK);diffuseColor.rgb=tc;`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if(mb!=0.)normal=bumpN(normal,-vViewPosition,mb*${UNIT.toFixed(2)});`).replace('#include <roughnessmap_fragment>', `float roughnessFactor=roughness;${k === 4 ? 'roughnessFactor=mix(.42,.56,cloud);' : k === 6 ? 'roughnessFactor=.62;' : ''}roughnessFactor=mix(roughnessFactor,.12,uWet);`).replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse*=mix(ao,1.,.12);reflectedLight.directDiffuse*=mix(ao,1.,.55);reflectedLight.indirectSpecular*=ao*ao;
#ifdef FURRY
{float nv=1.-saturate(dot(normalize(vViewPosition),normal));reflectedLight.indirectDiffuse*=1.+.85*nv*nv*nv;reflectedLight.directDiffuse*=1.+.5*nv*nv;reflectedLight.indirectSpecular*=.35;reflectedLight.directSpecular*=.35;}
#endif`);
  };
  m.customProgramCacheKey = () => 'toy' + k + (shell ? 's' : 'b'); return m;
}
function hardMat(U) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: .5, clearcoat: 1, clearcoatRoughness: .06 });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); s.vertexShader = 'attribute vec4 aC,aM;varying vec4 vC,vM;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvC=aC;vM=aM;');
    s.fragmentShader = 'uniform vec3 c1,c2,uTint;uniform float uTintK;varying vec4 vC,vM;\n' + s.fragmentShader.replace('#include <color_fragment>', 'vec3 tc=pow(max(vC.rgb,0.),vec3(2.2));if(vC.a>.6)tc*=c2;else if(vC.a>.2)tc*=c1*1.02;diffuseColor.rgb=mix(tc,uTint,uTintK*.7);').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=max(vM.x,.05);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vM.y;').replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=vM.z;'); };
  m.customProgramCacheKey = () => 'toyhard'; return m;
}
const v0 = new THREE.Vector3(), q0 = new THREE.Quaternion(), e0 = new THREE.Euler();
const EYES = { normal: { lid: .05 }, blink: { lid: 1 }, sleepy: { lid: .62 }, squint: { lid: .5, tilt: .18, cheek: 1 }, angry: { lid: .40, tilt: -.45 }, wide: { lid: -.12, s: 1.22 }, sparkly: { lid: -.1, s: 1.14 }, x: { x: 1 }, spiral: { sp: 1 } };
const MOUTH = { smile: 'mSmile', open: 'mOpen', tongue: 'mTongue', o: 'mO', gritted: 'mGrit', wavy: 'mWavy' };
export class Toy {
  constructor(H, pal, o = {}) {
    this.H = H; this.root = new THREE.Group(); this.sway = new THREE.Group(); this.root.add(this.sway); this.sway.scale.setScalar(UNIT);
    this.U = { c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, c3: { value: new THREE.Color(H.c3) }, c4: { value: new THREE.Color(H.c4) }, uSh: { value: Q.shells }, uLay: { value: 0 }, uFur: { value: H.fur * 1.25 }, uCurl: { value: H.curl }, uComb: { value: new THREE.Vector3(0, -.75, .12) }, uDen: { value: (H.fur < .03 ? 5.4 : 4.4) * (o.fine || 1) }, uKind: { value: 0 }, uPore: { value: H.pore || 0 }, uTint: { value: new THREE.Color(1, 1, 1) }, uTintK: { value: 0 }, uFade: { value: 1 }, uWet: { value: 0 }, uN3: { value: noise3() } };
    this.setPal(pal);
    const bones = [], by = {}; BONES.forEach((n, i) => { const b = new THREE.Bone(); b.name = n; bones.push(b); by[n] = b; }); this.b = by; const pv = n => H.piv[BONES.indexOf(n)];
    BONES.forEach((n, i) => { const par = n === 'torso' || n.startsWith('leg') ? null : ONBODY[n] ? 'torso' : 'head', p = H.piv[i], q = par ? pv(par) : [0, 0, 0]; by[n].position.set(p[0] - q[0], p[1] - q[1], p[2] - q[2]); by[n].userData.home = by[n].position.clone(); (par ? by[par] : this.sway).add(by[n]); });
    const inv = H.piv.map(p => new THREE.Matrix4().makeTranslation(-p[0], -p[1], -p[2])); this.sk = new THREE.Skeleton(bones, inv);
    const mk = (g, m) => { const x = new THREE.SkinnedMesh(g, m); x.bind(this.sk, new THREE.Matrix4()); x.frustumCulled = false; x.receiveShadow = true; this.sway.add(x); return x; };
    const lo = !o.fineMesh; this.base = mk(lo ? H.gL : H.g, skinMat(H, this.U, false)); this.base.castShadow = true; this.hard = mk(lo ? H.dL : H.d, hardMat(this.U)); this.hard.castShadow = true;
    this.fuzzy = H.fur > .001; if (this.fuzzy) { const sg = new THREE.InstancedBufferGeometry(); for (const k in H.sh.attributes) sg.setAttribute(k, H.sh.attributes[k]); sg.setIndex(lo ? H.gL.index : H.sh.index); sg.boundingSphere = H.sh.boundingSphere; this.shells = mk(sg, skinMat(H, this.U, true)); this.setShells(o.shells || Q.shells); }
    this.hand = new THREE.Group(); this.handL = new THREE.Group(); const hp = (n, h, i) => { const p = pv(n), a = H.hands[i]; h.position.set(a[0] - p[0], a[1] - p[1], a[2] - p[2]); by[n].add(h); h.scale.setScalar(1 / UNIT); }; hp('armR', this.hand, 0); hp('armL', this.handL, 1); this.hatN = new THREE.Group(); by.hat.add(this.hatN);
    this.armR0 = new THREE.Vector3(...H.hands[0]).sub(new THREE.Vector3(...pv('armR'))).normalize(); this.armL0 = new THREE.Vector3(...H.hands[1]).sub(new THREE.Vector3(...pv('armL'))).normalize();
    this.yaw = o.yaw || 0; this.sq = 0; this.face(['normal', 'smile']); this.fruit = H.kind === 'squishy' || !!o.fruit;
  }
  setPal(p) { this.U.c1.value.set(p[0]); this.U.c2.value.set(p[1]); }
  setShells(n) { if (!this.shells) return; const k = this.H.kind === 'felt' || this.H.fur < .03 ? Math.min(n, 6) : this.H.curl > 1 ? n + 4 : n; this.shells.geometry.instanceCount = k; this.shells.visible = k > 0; this.U.uSh.value = Math.max(1, k); }
  face([e, m], q = 0) {
    const b = this.b, E = EYES[e] || EYES.normal, X = !!E.x, S = !!E.sp, fr = this.fruit, on = (n, v) => b[n].scale.setScalar(v ? 1 : 1e-5);
    on('xEyes', X); on('spiral', S); const es = X || S ? 1e-5 : (E.s || 1); let lid = X || S ? -1 : E.lid, tilt = E.tilt || 0;
    for (const n in MOUTH) on(MOUTH[n], 0); on(MOUTH[m] || 'mSmile', 1);
    if (fr) { b.eyeL.scale.setScalar(X || S ? 1e-5 : lerp(1, .55, q) * (E.s ? 1.1 : 1)); b.eyeR.scale.copy(b.eyeL.scale); } else { b.eyeL.scale.setScalar(es); b.eyeR.scale.setScalar(es); }
    for (const [n, s] of [['lidL', 1], ['lidR', -1]]) { const B = b[n]; if (lid < 0) { B.scale.setScalar(X || S ? 1e-5 : (E.s || 1)); B.rotation.set(-1.75, 0, 0); } else { B.scale.setScalar(1); B.rotation.set(lerp(fr ? -1.9 : -1.62, fr ? 1.35 : 1.25, lid), 0, tilt * s, 'ZXY'); } }
    if (fr) { const bl = b.browL, br = b.browR, h = bl.userData.home, h2 = br.userData.home, vis = X ? 1e-5 : 1; for (const [B, H0, s] of [[bl, h, 1], [br, h2, -1]]) { B.scale.set(vis, vis * lerp(1, 1.7, q), vis); B.position.set(H0.x - s * .03 * q, H0.y + lerp(s < 0 ? .07 : 0, -.12, q), H0.z + .02 * q); B.rotation.z = lerp(s < 0 ? -.26 : .06, .52 * s, q); } }
  }
  // Move the toy the way the rules say. p: a Plushie (or anything shaped like one)
  pose(p, dt, o = {}) {
    const A = p.anim, b = this.b, H = this.H, t = T.value, S = this.sway, spd = Math.hypot(p.vx || 0, p.vy || 0), k = (p.sizeMul || 1) * (p.st && p.st.giant ? 1.45 : 1) * (o.scale || 1);
    let want = o.yaw ?? Math.atan2(Math.cos(p.ang), Math.sin(p.ang)); if (o.yaw == null && o.face3 && Math.abs(want) > 2.5) want = Math.sign(want || 1) * 2.5; this.yaw += angDiff(this.yaw, want) * Math.min(1, dt * (p.atk ? 26 : 13));
    const dead = p.dead ? clamp(p.deadT * 2.6, 0, 1) : 0, z = (p.z || 0) * .01, bob = (A.bob || 0) * .008; this.root.position.set(o.x ?? WX(p.x), (o.y || 0) + z + (dead ? 0 : bob), o.z ?? WZ(p.y)); this.root.rotation.set(0, this.yaw, 0);
    const spin = p.sp && p.sp.kind === 'twirl', tumble = (p.thrownT > 0 || p.slipT > 0) && !spin; S.position.set(0, 0, 0); S.rotation.set(0, 0, 0);
    this.tum = this.tum || 0; if (tumble) { this.tum += dt * 13; } else if (this.tum) { this.tum = this.tum % TAU; this.tum = this.tum > 3.4 ? damp(this.tum, TAU, 14, dt) : damp(this.tum, 0, 14, dt); if (this.tum < .02 || this.tum > TAU - .02) this.tum = 0; }
    this.lay = damp(this.lay || 0, p.downed ? 1 : dead, 11, dt); let sx = A.sx || 1, sy = A.sy || 1; const m = .92 * UNIT * k;
    if (this.tum) { S.rotation.x = -this.tum; S.position.y = m * (1 - Math.cos(this.tum)); S.position.z = m * Math.sin(this.tum); }
    else if (spin) S.rotation.y = A.rot; else { S.rotation.z = -(A.rot || 0); S.position.x = -Math.sin(-(A.rot || 0)) * m * .35; }
    if (this.lay > .01) { S.rotation.x -= 1.42 * this.lay; S.position.y += .30 * UNIT * k * this.lay; S.position.z += .5 * m * this.lay; if (dead) { sx *= 1 + .16 * dead; sy *= 1 - .02 * dead; } }
    const q = this.fruit ? (p._sq3 = damp(p._sq3 || 0, this.mean(p) ? 1 : 0, this.mean(p) ? 20 : 3.4, dt)) : 0; if (q) { sx *= 1 + .16 * q; sy *= 1 - .17 * q; } if (this.fruit) { const j = Math.sin(t * 7 + (p.id || 0)) * .010; sx *= 1 + j; sy *= 1 - j; }
    S.scale.set(UNIT * k * sx, UNIT * k * sy * (dead ? 1 - .28 * dead : 1), UNIT * k * sx * (dead ? 1 : 1));
    // flat when out of stuffing
    const thin = .84 + .16 * clamp((p.hp ?? 1) / (p.maxHp || 1), 0, 1); b.torso.scale.set(this.fruit ? 1 : thin, 1, this.fruit ? 1 : thin);
    // walk
    const w = (A.walk || 0) * 3.3, g = clamp(spd / 170, 0, 1) * (p.riding ? 0 : 1), sw = Math.sin(w), air = clamp(z * 3, 0, 1); this.g = damp(this.g || 0, g, 12, dt); const G = this.g;
    b.legL.rotation.x = -sw * .75 * G - air * .5; b.legR.rotation.x = sw * .75 * G - air * .5; const hl = b.legL.userData.home, hr = b.legR.userData.home; b.legL.position.set(hl.x, hl.y + Math.max(0, Math.cos(w)) * .16 * G, hl.z); b.legR.position.set(hr.x, hr.y + Math.max(0, -Math.cos(w)) * .16 * G, hr.z);
    b.torso.rotation.set(.10 * G + (p.dashT > 0 ? .42 : 0) + (p.heldP ? -.08 : 0), sw * .10 * G, Math.sin(w) * .06 * G); const br = Math.sin(t * 2.1 + (p.id || 0) * 1.7); b.torso.position.y = b.torso.userData.home.y + br * .008;
    // head: looks where it goes, a little towards us
    let look = o.look ?? clamp(angDiff(this.yaw, 0) * .32, -.5, .5); if (dead || p.downed) look = 0; this.hy = damp(this.hy || 0, look, 6, dt); const R = b.head.rotation, big = o.bigHead || 1; R.set(-.05 * G + br * .014 + (o.nod ?? -.16) - (p.dashT > 0 ? .3 : 0), this.hy, Math.sin(t * 1.3 + (p.id || 0)) * .025); b.head.scale.setScalar(damp(b.head.scale.x, big, 8, dt));
    const ear = A.ear ? A.ear.x : 0, tl = A.tail ? A.tail.x : 0; b.earL.rotation.set(-.12 * G + ear * .15, 0, ear * .35 + br * .01); b.earR.rotation.set(-.12 * G + ear * .15, 0, ear * .35 - br * .01); b.tail.rotation.set(0, Math.sin(t * 3.2 + (p.id || 0)) * .22 + tl * .3 + sw * .25 * G, 0);
    const fl = Math.sin(t * (p.sp ? 26 : 4.2) + (p.id || 0)) * (p.sp ? .5 : .13) + (air ? Math.sin(t * 24) * .4 * air : 0); if (H.k === 'cat' || H.k === 'duck') { b.wingL.rotation.set(-.10 - .55 * G - tl * .1 + Math.sin(t * 5) * .05, 0, 0); } else { b.wingL.rotation.set(0, -fl, fl * .6); b.wingR.rotation.set(0, fl, -fl * .6); }
    b.hat.rotation.set(0, 0, A.hat ? A.hat.x * .35 : 0);
    this.arms(p, dt, sw, G, o); let ex = o.expr || (p.expr ? p.expr() : ['normal', 'smile']); if (this.fruit && q > .5 && (ex[1] === 'smile' || ex[1] === 'open' || ex[1] === 'tongue')) ex = [ex[0] === 'normal' ? 'normal' : ex[0], 'gritted']; const key = ex[0] + ex[1] + (q * 12 | 0); if (key !== this.fk) { this.fk = key; this.face(ex, q); }
    if (this.fruit) { const wb = 1 - q; for (const [n, s] of [['eyeL', 1], ['eyeR', -1]]) { const B = b[n], h = B.userData.home; B.position.set(h.x + (Math.sin(t * 3.1 + (p.id || 0) + s) * .05 + clamp(-spd * .0002, -.05, .05)) * wb, h.y + (Math.cos(t * 2.4 + s) * .045 - .02) * wb, h.z); } }
    const f = p.flash > 0 ? clamp(p.flash / .12, 0, 1) : 0, ang = p.st && (p.st.hangry || p.st.berserk) ? 1 : 0, fz = p.st && p.st.frozen; this.U.uTint.value.setRGB(1, fz ? 1 : ang && !f ? .12 : 1, fz ? 1.1 : ang && !f ? .06 : 1); this.U.uTintK.value = f ? f * .62 : fz ? .42 : ang ? .16 + .07 * Math.sin(t * 9) : 0; this.U.uWet.value = p.st && p.st.sticky ? .6 : 0;
    this.U.uComb.value.set(clamp(-(p.vx || 0) * .0012, -.6, .6) * Math.cos(this.yaw), -.75, .12 + clamp(-spd * .0016, -.9, 0)); this.root.visible = true;
  }
  mean(p) { return p.flash > 0 || p.atk || p.sp || p.stun > .2 || p.grabbedBy || p.thrownT > 0 || (p.st && (p.st.cranky || p.st.hangry || p.st.berserk)) || (p.lobbyExpr && p.lobbyExpr[0] === 'angry') || (p.hp < p.maxHp * .3 && !p.dead); }
  arms(p, dt, sw, G, o) {
    const b = this.b, dirQ = (from, x, y, z) => q0.setFromUnitVectors(from, v0.set(x, y, z).normalize()), ease = (B, k) => B.quaternion.slerp(q0, Math.min(1, dt * k)); const held = p.held || p.heldP || p.cannon > 0;
    if (p.dead || p.downed) { dirQ(this.armR0, -1, .25, .2); ease(b.armR, 8); dirQ(this.armL0, 1, .25, .2); ease(b.armL, 8); return; }
    if (p.stun > .3 || p.grabbedBy || p.thrownT > 0 || p.slipT > 0) { const f = Math.sin(T.value * 24) * .5; dirQ(this.armR0, -1, .7 + f, .2); ease(b.armR, 18); dirQ(this.armL0, 1, .7 - f, .2); ease(b.armL, 18); return; }
    if (A_(p) === 'victory') { const f = Math.sin(T.value * 9) * .25; dirQ(this.armR0, -.7, 1 + f, .25); ease(b.armR, 10); dirQ(this.armL0, .7, 1 - f, .25); ease(b.armL, 10); return; }
    if (p.atk) { const rel = angDiff(p.ang, p.swing); // the swing angle is measured on the floor
      dirQ(this.armR0, -Math.sin(rel), p.atk.t < p.atk.w.wind ? .35 : -.02, Math.cos(rel)); b.armR.quaternion.copy(q0); dirQ(this.armL0, .8, -.2, .3); ease(b.armL, 14); b.torso.rotation.y += clamp(-rel, -1, 1) * .35; return; }
    if (p.sp && p.sp.kind === 'slam') { dirQ(this.armR0, -.5, p.sp.t < .3 ? 1 : -.4, .8); ease(b.armR, 24); dirQ(this.armL0, .5, p.sp.t < .3 ? 1 : -.4, .8); ease(b.armL, 24); return; }
    if (p.sp && (p.sp.kind === 'belly' || p.sp.kind === 'swoop')) { dirQ(this.armR0, -1, .3, .3); ease(b.armR, 20); dirQ(this.armL0, 1, .3, .3); ease(b.armL, 20); b.torso.rotation.x += .7; return; }
    if (p.heldP) { dirQ(this.armR0, -.35, .35, 1); ease(b.armR, 16); dirQ(this.armL0, .35, .35, 1); ease(b.armL, 16); return; }
    if (held) { dirQ(this.armR0, -.6, .55 + sw * .1 * G, .8); ease(b.armR, 14); } else { dirQ(this.armR0, this.armR0.x, this.armR0.y + .12 * Math.sin(T.value * 2) * .3, this.armR0.z + sw * .55 * G); ease(b.armR, 14); }
    if (p.lid > 0) dirQ(this.armL0, .55, .12, .9); else dirQ(this.armL0, this.armL0.x, this.armL0.y, this.armL0.z - sw * .55 * G); ease(b.armL, 14);
  }
  dispose() { this.root.removeFromParent(); this.base.material.dispose(); this.hard.material.dispose(); if (this.shells) { this.shells.material.dispose(); this.shells.geometry.dispose(); } this.sk.dispose(); }
}
const A_ = p => p.anim && p.anim.pose;
