/* Plush Valley 4K: ground, water, grass, sky and light. Produced by Jack Orville Rose Jr. */
import { THREE, V3, U, Q, TAU, NOISE, clamp, lerp, sstep, h2, rng, vnoise, fbm, tx, enh, pixels, track, mat, B } from './kit.js';
export const T = { GRASS: 0, PATH: 1, WATER: 2, SAND: 3, WOOD: 4, CAVE: 5, WALL: 6, BRIDGE: 7, HEDGE: 8, COBBLE: 9, FIELD: 10, TILE: 11, RUG: 12, DEEP: 13 };
const LAY = ['grass', 'dirt', 'sand', 'cobble', 'field', 'litter', 'snow', 'rock', 'moss', 'pebble'];
export const G = { gA: { value: null }, gN: { value: null }, m1: { value: null }, m2: { value: null }, mR: { value: new THREE.Vector4(0, 0, 1, 1) }, sea: { value: new THREE.Vector4(1, 0, 0, 0) }, tA: { value: new THREE.Color() }, tB: { value: new THREE.Color() }, cave: { value: 0 }, gC: { value: new V3() }, gR: { value: 30 }, gH: { value: 1 } };
export async function loadGround() {
  const N = Q.tex, n = LAY.length, A = new Uint8Array(N * N * 4 * n), D = new Uint8Array(N * N * 4 * n);
  await Promise.all(LAY.map((k, i) => track((async () => { const [c, d] = await Promise.all([pixels('g_' + k + '_c.webp', N), pixels('g_' + k + '_n.webp', N)]); A.set(c, i * N * N * 4); D.set(d, i * N * N * 4); })())));
  const mk = (d, s) => { const t = new THREE.DataArrayTexture(d, N, N, n); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = Q.aniso; if (s) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; t.onUpdate = () => { t.image.data = null; t.onUpdate = null; }; return t; };
  G.gA.value = mk(A, 1); G.gN.value = mk(D, 0);
}
export const SEASON = [
  { a: [1.02, 1.08, .74], b: [.78, .98, .60], tip: [.50, .74, .20], root: [.10, .17, .05], h: .92 }, { a: [.98, .98, .62], b: [.70, .86, .50], tip: [.56, .68, .19], root: [.10, .15, .045], h: 1.05 },
  { a: [1.42, 1.05, .52], b: [1.05, .84, .44], tip: [.78, .55, .19], root: [.16, .12, .05], h: .95 }, { a: [.9, .9, .72], b: [.8, .8, .66], tip: [.80, .76, .60], root: [.50, .48, .42], h: .42 }];

/* ---------- the visible map: the tile grid plus what continues past its hedge ---------- */
export class Field {
  constructor(map, M = 26) {
    this.map = map; this.M = M; this.w = map.w; this.h = map.h; this.W = map.w + M * 2; this.H = map.h + M * 2; this.cave = map.type === 'cave';
    const mk = () => { const t = new THREE.DataTexture(new Uint8Array(this.W * this.H * 4), this.W, this.H, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; }; this.t1 = mk(); this.t2 = mk(); this.dist = new Float32Array(this.W * this.H); this.masks();
  }
  /* tile seen at x,y: rivers and roads carry on beyond the border */
  vt(x, y) { const m = this.map, w = m.w, h = m.h; if (x > 0 && y > 0 && x < w - 1 && y < h - 1) return m.ground[y * w + x]; if (this.cave) return T.WALL; const cx = clamp(x, 0, w - 1), cy = clamp(y, 0, h - 1), t = m.ground[cy * w + cx]; if (t !== T.HEDGE) return t === T.WATER || t === T.PATH || t === T.SAND ? t : T.GRASS; const n = m.ground[clamp(y, 1, h - 2) * w + clamp(x, 1, w - 2)]; const corner = (x < 1 || x > w - 2) && (y < 1 || y > h - 2); return !corner && n === T.WATER ? T.WATER : (x >= 0 && y >= 0 && x < w && y < h ? T.HEDGE : T.GRASS); }
  hedge(x, y) { return this.map.tile(x, y) === T.HEDGE && this.vt(x, y) === T.HEDGE; }
  masks() {
    const { W, H, M, map } = this, a = this.t1.image.data, b = this.t2.image.data; const wat = new Uint8Array(W * H);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const x = i - M, y = j - M, t = this.vt(x, y), o = (j * W + i) * 4, inside = x >= 0 && y >= 0 && x < map.w && y < map.h; let g = 255; const ob = inside ? map.grid[y * map.w + x] : null;
      a[o] = t === T.PATH ? 255 : 0; a[o + 1] = t === T.SAND ? 255 : 0; a[o + 2] = t === T.COBBLE ? 255 : 0; a[o + 3] = t === T.FIELD ? 255 : 0; wat[j * W + i] = t === T.WATER || t === T.DEEP || t === T.BRIDGE || (t === T.WOOD && map.outdoor) ? 1 : 0;
      if (t === T.PATH || t === T.SAND || t === T.COBBLE || t === T.FIELD || t === T.CAVE || t === T.WALL || wat[j * W + i]) g = 0; if (ob && ob.type === 'building') g = ob.kind === 'tent' || ob.kind === 'fishpond' ? 30 : 0; else if (ob && (ob.type.endsWith('path') || ob.type === 'pathstone' || ob.type === 'steppers' || ob.type === 'roundrug')) g = 0; else if (ob && ob.solid && ob.type !== 'tree' && ob.type !== 'stump') g = 120;
      const s = inside && map.soil[y * map.w + x]; if (s) g = 0; b[o + 1] = wat[j * W + i] * 255; b[o + 2] = g; b[o] = this.cave && t === T.WALL ? 255 : 0; b[o + 3] = 0; }
    // how wooded each place is: leaf litter and moss gather under trees
    for (const q of map.objs) if (q.type === 'tree' || q.type === 'stump') for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const i = q.x + dx + M, j = q.y + dy + M; if (i < 0 || j < 0 || i >= W || j >= H) continue; const o = (j * W + i) * 4 + 3; b[o] = Math.min(255, b[o] + 110 / (1 + Math.hypot(dx, dy))); }
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const x = i - M, y = j - M, d = Math.max(-x, x - map.w + 1, -y, y - map.h + 1); if (d > 1) b[(j * W + i) * 4 + 3] = Math.max(b[(j * W + i) * 4 + 3], sstep(1, 5, d) * 170); }
    // distance to the bank, for depth
    const D = this.dist; for (let i = 0; i < W * H; i++) D[i] = wat[i] ? 9 : 0; for (let pass = 0; pass < 4; pass++) for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const k = j * W + i; if (D[k] > 0) D[k] = Math.min(D[k], D[k - 1] + 1, D[k + 1] + 1, D[k - W] + 1, D[k + W] + 1); }
    this.t1.needsUpdate = this.t2.needsUpdate = true;
  }
  smp(D, x, z) { const u = clamp(x + this.M - .5, 0, this.W - 1.001), v = clamp(z + this.M - .5, 0, this.H - 1.001), i = u | 0, j = v | 0, f = u - i, g = v - j, W = this.W; return lerp(lerp(D[j * W + i], D[j * W + i + 1], f), lerp(D[(j + 1) * W + i], D[(j + 1) * W + i + 1], f), g); }
  ch(t, c, x, z) { const u = clamp(x + this.M - .5, 0, this.W - 1.001), v = clamp(z + this.M - .5, 0, this.H - 1.001), i = u | 0, j = v | 0, f = u - i, g = v - j, W = this.W, d = t.image.data; const q = (a, b) => d[(b * W + a) * 4 + c]; return lerp(lerp(q(i, j), q(i + 1, j), f), lerp(q(i, j + 1), q(i + 1, j + 1), f), g) / 255; }
  hills(x, z) { const m = this.map, n = Math.max(0, -z), s = Math.max(0, z - m.h), e = Math.max(0, -x, x - m.w); const roll = fbm(x * .06, z * .06, 7, 3), big = fbm(x * .021 + 4, z * .021, 9, 3); return sstep(2, 26, n) * (1.2 + big * 6.5 + roll * 1.6) + sstep(3, 28, e) * (big * 4.2 + roll * 1.1) * (1 - sstep(0, 12, s)) - sstep(1, 20, s) * .5; }
  height(x, z) {
    const wx = x + (vnoise(x * 1.1, z * 1.1, 3) - .5) * .5, wz = z + (vnoise(x * 1.1, z * 1.1, 4) - .5) * .5;
    if (this.cave) { const k = this.ch(this.t2, 0, wx, wz), e = sstep(.3, .72, k), n = fbm(x * .9, z * .9, 5, 3), out = Math.max(0, -z, -x, x - this.w); return e * (1.25 + n * 1.3 + Math.min(1.6, out * .35)) + (1 - e) * (vnoise(x * 2.2, z * 2.2, 8) - .5) * .07 - .02; }
    let y = (vnoise(x * .55, z * .55, 1) - .5) * .07 + (vnoise(x * 2.1, z * 2.1, 2) - .5) * .025; const d = this.smp(this.dist, wx, wz); y -= sstep(.18, 1.7, d) * .62 + sstep(1.6, 4, d) * .55 + sstep(.02, .3, d) * .12;
    const p = this.ch(this.t1, 0, wx, wz); y -= p * .035; if (x < 0 || z < 0 || x > this.w || z > this.h) y += this.hills(x, z) * (1 - sstep(.05, .8, d)); return y;
  }
  soilDirty() { this.masks(); }
}

/* ---------- terrain mesh ---------- */
const GLSLGND = `precision highp sampler2DArray;uniform sampler2DArray gA,gN;uniform sampler2D m1,m2;uniform vec4 mR,sea;uniform vec3 tA,tB;uniform float cave;
vec4 GA,GNn;vec2 gdx,gdy;
void lay(float i,vec2 uv,float w,vec3 tint,inout vec4 ac,inout vec3 an,inout float top){if(w<.012)return;vec4 n=textureGrad(gN,vec3(uv,i),gdx,gdy);float h=w+n.b*.42*min(1.,w*4.);if(h<top-.16)return;vec3 c=textureGrad(gA,vec3(uv,i),gdx,gdy).rgb*tint;float k=clamp((h-top)/.16+1.,0.,1.);if(h>top){float keep=clamp((top-h)/.16+1.,0.,1.);ac=ac*keep;an*=keep;top=h;k=1.;}ac+=vec4(c*k,k);an+=vec3(n.rg*2.-1.,n.b)*k;}
vec3 caus(vec2 p){float a=1.-abs(texture2D(uNz,p*.16+uT*.011).r*2.-1.),b=1.-abs(texture2D(uNz,p*.19-uT*.013+.4).r*2.-1.);return vec3(pow(a*b,9.)*2.6);}
`;
export function terrainMat() {
  const m = new THREE.MeshStandardMaterial({ roughness: .95, metalness: 0 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, G); s.vertexShader = 'varying vec3 vW,vWN;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;vWN=normal;');
    s.fragmentShader = 'varying vec3 vW,vWN;\n' + NOISE + GLSLGND + s.fragmentShader.replace('#include <map_fragment>', `
vec2 P=vW.xz;vec3 nA=texture2D(uNz,P*.115).rgb,nB=texture2D(uNz,P*.47).rgb,nC=texture2D(uNz,P*.029+.31).rgb;vec2 wp=P+(nA.rg-.5)*1.05+(nB.gr-.5)*.42;vec2 mu=(wp-mR.xy)*mR.zw;vec4 a=texture2D(m1,mu),b=texture2D(m2,mu);
a=smoothstep(.26,.74,a);float wa=smoothstep(.30,.62,b.g),wood=b.a;vec2 uv=P*.31;gdx=dFdx(uv);gdy=dFdy(uv);vec4 ac=vec4(0.);vec3 an=vec3(0.);float top=0.;
vec3 gt=mix(tB,tA,smoothstep(.3,.72,nC.r*.65+nA.g*.35));float rest=clamp(1.-a.r-a.g-a.b-a.a-wa,0.,1.);
if(cave>.5){float ws=smoothstep(.25,.6,b.r);vec3 q=abs(normalize(vWN));q=pow(q,vec3(3.));q/=q.x+q.y+q.z;vec2 u2=vW.zy*.31,u3=vW.xy*.31;vec3 r1=texture(gA,vec3(uv*.8,7.)).rgb*q.y+texture(gA,vec3(u2,7.)).rgb*q.x+texture(gA,vec3(u3,7.)).rgb*q.z;vec3 fl=mix(texture(gA,vec3(uv,9.)).rgb*.66,texture(gA,vec3(uv*.7+.3,8.)).rgb*vec3(.50,.62,.62),smoothstep(.45,.72,nA.r)*.85);fl=mix(fl,texture(gA,vec3(uv*1.1,7.)).rgb*.9,smoothstep(.5,.62,nB.r));ac=vec4(mix(fl,r1*vec3(.86,.84,.92),ws),1.);
vec3 n1=texture(gN,vec3(uv*.8,7.)).rgb,n2=texture(gN,vec3(u2,7.)).rgb,n3=texture(gN,vec3(u3,7.)).rgb;an=vec3((n1.rg*q.y+n2.rg*q.x+n3.rg*q.z)*2.-1.,n1.b);float vein=smoothstep(.485,.5,nC.g)*smoothstep(.53,.515,nC.g);ac.rgb+=vein*ws*vec3(.05,.04,.09);}
else{
float g0=rest*(1.-sea.w);lay(0.,uv,g0*(1.-.75*smoothstep(.45,.8,wood+nB.r-.5)*(1.-sea.y)),gt,ac,an,top);lay(0.,uv.yx*.63+.37,g0*smoothstep(.45,.62,nA.r)*.92,gt*.94,ac,an,top);
lay(8.,uv*.9,rest*smoothstep(.32,.75,wood*.9+nB.r-.42)*(1.-sea.w),mix(vec3(1.),gt,.4),ac,an,top);lay(5.,uv*1.15,rest*sea.z*smoothstep(.30,.62,wood*.75+nA.g*.55+nB.r*.4-.28),vec3(1.),ac,an,top);
lay(6.,uv*.8,rest*sea.w+(a.r*.55+a.a*.5+a.b*.62*nB.g+a.g*.8)*sea.w,vec3(1.),ac,an,top);
lay(1.,uv*.95,a.r*(1.-.3*sea.w),vec3(1.),ac,an,top);lay(9.,uv*1.3,a.r*smoothstep(.52,.72,nB.g)*.8,vec3(.95,.9,.84),ac,an,top);lay(2.,uv,a.g,vec3(1.),ac,an,top);lay(3.,uv*.92,a.b,vec3(1.),ac,an,top);lay(4.,uv*1.1,a.a,vec3(1.35,1.2,1.05),ac,an,top);
lay(9.,uv*1.05,wa*1.2,vec3(.62,.66,.55),ac,an,top);lay(2.,uv,wa*smoothstep(.45,.7,nA.r),vec3(.62,.62,.5),ac,an,top);}
ac/=max(ac.a,1e-3);an/=max(1.,length(an.rg));diffuseColor.rgb=ac.rgb;diffuseColor.rgb*=.86+.28*nC.g+.16*(nA.r-.5);
if(cave<.5){float dp=clamp((-.1-vW.y)/1.1,0.,1.);diffuseColor.rgb*=mix(vec3(1.),${Q.tier === 'low' ? 'vec3(.30,.46,.42)' : 'vec3(.74,.78,.70)'},smoothstep(0.,.8,dp));diffuseColor.rgb+=caus(P)*smoothstep(.02,.2,dp)*(1.-dp*.8)*${Q.tier === 'low' ? '.10' : '.42'}*uSunCol;float shore=smoothstep(-.17,-.10,vW.y)*(1.-smoothstep(-.09,-.02,vW.y));diffuseColor.rgb*=1.-.4*shore*step(.02,b.g);}
diffuseColor.rgb*=mix(1.,.62,uWet);`)
      .replace('#include <roughnessmap_fragment>', 'float pud=uWet*smoothstep(.55,.72,nA.r*.6+nB.g*.4+(.5-an.z)*.35);float roughnessFactor=mix(mix(.94,.5,uWet),.05,pud);')
      .replace('#include <normal_fragment_maps>', '{vec3 gn=normalize(vWN);float k=mix(1.05,.12,pud);if(cave>.5)k=1.25;vec3 wn=normalize(gn+vec3(an.x,0.,-an.y)*k);normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}');
  };
  m.customProgramCacheKey = () => 'terrain'; return m;
}
export function buildTerrain(F, tm) {
  const M = F.M, den = F.cave ? 5 : Q.tier === 'low' ? 2 : 4, axis = n => { const a = []; for (let i = -M; i < 0; i += 1.3) a.push(i); for (let i = 0; i <= n * den; i++) a.push(i / den); for (let i = 1.3; i <= M; i += 1.3) a.push(n + i); return a; }; const X = axis(F.w), Z = axis(F.h), nx = X.length, nz = Z.length, P = new Float32Array(nx * nz * 3), I = new Uint32Array((nx - 1) * (nz - 1) * 6); let k = 0;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { P[k++] = X[i]; P[k++] = F.height(X[i], Z[j]); P[k++] = Z[j]; } k = 0; for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i; I[k++] = a; I[k++] = a + nx; I[k++] = a + 1; I[k++] = a + 1; I[k++] = a + nx; I[k++] = a + nx + 1; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeVertexNormals(); const m = new THREE.Mesh(g, tm); m.receiveShadow = true; m.castShadow = F.cave; m.frustumCulled = false; return m;
}
export function useField(F, season, forest) { G.m1.value = F.t1; G.m2.value = F.t2; G.mR.value.set(-F.M, -F.M, 1 / F.W, 1 / F.H); const S = SEASON[season]; G.tA.value.setRGB(...S.a); G.tB.value.setRGB(...S.b); G.sea.value.set(season, season === 3 ? 1 : 0, season === 2 ? 1 : 0, season === 3 ? 1 : 0); G.cave.value = F.cave ? 1 : 0; G.gH.value = S.h; }

/* ---------- water ---------- */
function waterFlat() {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .07, metalness: 0, transparent: true, envMapIntensity: 1.25 }); m.userData.ice = { value: 0 };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, G, { rp: { value: tx('ripple_n.webp') }, wn: { value: tx('water_n.webp') }, ice: m.userData.ice }); s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = 'varying vec3 vW;uniform sampler2D rp,wn,m2;uniform vec4 mR;uniform float ice;\n' + NOISE + `vec2 rh(vec2 c){return fract(sin(vec2(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3))))*43758.5);}
` + s.fragmentShader.replace('#include <map_fragment>', `vec2 P=vW.xz;vec3 nA=texture2D(uNz,P*.115).rgb,nB=texture2D(uNz,P*.47).rgb;vec2 mu=(P+(nA.rg-.5)*.8+(nB.gr-.5)*.35-mR.xy)*mR.zw;float w0=texture2D(m2,mu).g;float dp=smoothstep(.42,1.,w0);
vec2 fl=vec2(.05,.028)*uT;vec3 r1=texture2D(rp,P*.21+fl).xyz*2.-1.,r2=texture2D(rp,P*.47-fl*1.7+.3).xyz*2.-1.,r3=texture2D(wn,P*.09-fl*.4).xyz*2.-1.;vec2 rr=(r1.xy*.55+r2.xy*.35+r3.xy*.5)*(.34+uWind*.2);
if(uWet>.05){for(int i=0;i<3;i++){vec2 q=P*(1.6+float(i)*.7)+float(i)*3.1,c=floor(q);vec2 h=rh(c);float t=fract(uT*.9+h.x*7.);vec2 d=fract(q)-.25-h*.5;float l=length(d);rr+=normalize(d+1e-4)*sin((l-t*.5)*42.)*exp(-abs(l-t*.5)*22.)*(1.-t)*.35*uWet;}}
vec3 deep=vec3(.010,.062,.070),shal=vec3(.10,.27,.22);float nL=texture2D(uNz,P*.043+vec2(.2,.6)+uT*.002).r;dp=clamp(dp*(.86+.5*(nL-.5))+(nA.r-.5)*.34*dp,0.,1.);diffuseColor.rgb=mix(shal,deep,dp);diffuseColor.a=mix(.30,.90,dp);
float fo=smoothstep(.62,.40,w0+(nB.g-.5)*.16+sin(uT*1.1+nA.r*22.)*.025);fo*=smoothstep(.47,.66,nB.r*.5+nA.g*.5+.12);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.86,.86),fo*.5);diffuseColor.a=mix(diffuseColor.a,.8,fo*.6);
float ic=0.;if(ice>.01){vec2 v=P*.36+(nA.rg-.5)*1.5;vec2 cc=floor(v);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=cc+vec2(float(x),float(y));float d=distance(v,g+.15+rh(g)*.7);if(d<a){b=a;a=d;}else b=min(b,d);}float plate=smoothstep(.07,.14,b-a);ic=ice*plate*smoothstep(.95,.62,dp*.75+(nA.r-.5)*1.2);vec3 icc=mix(vec3(.62,.74,.80),vec3(.86,.91,.95),nB.g)*(.86+.3*nA.g);diffuseColor.rgb=mix(diffuseColor.rgb,icc,ic);diffuseColor.a=mix(diffuseColor.a,.96,ic);rr*=1.-ic;}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.07,.34,ic);roughnessFactor=mix(roughnessFactor,.6,fo*.5);').replace('#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(normalize(vec3(rr.x,1.,rr.y)),0.)).xyz);')
      .replace('#include <opaque_fragment>', 'float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),4.);diffuseColor.a=max(diffuseColor.a,fr*.9);\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'water'; return m;
}
/* Clear water: the bed shows through and is tinted by how much water is in the way; the banks, trees and sky are mirrored by following the reflected ray across the finished picture. */
export function waterMat() {
  if (Q.tier === 'low') return waterFlat();
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .1, metalness: 0, envMapIntensity: 1 }); m.userData.ice = { value: 0 }; m.defines = { STANDARD: '', RAYS: Q.tier === 'high' ? 26 : 15 };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, G, { rp: { value: tx('ripple_n.webp') }, wn: { value: tx('water_n.webp') }, ice: m.userData.ice }); s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = 'varying vec3 vW;uniform sampler2D rp,wn,m2,uScene;uniform vec4 mR;uniform float ice;uniform vec2 uRes;uniform mat4 uProj;\n' + NOISE.replace(/uniform vec2 uRes;/g, '') + `vec2 rh(vec2 c){return fract(sin(vec2(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3))))*43758.5);}
vec3 mirror(vec3 o,vec3 r,out float hit){hit=0.;float t=.12,st=.16,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));t+=st*j;vec2 best=vec2(0.);for(int i=0;i<RAYS;i++){vec3 p=o+r*t;if(p.z>-.3)break;vec4 c=uProj*vec4(p,1.);vec2 q=c.xy/c.w*.5+.5;if(q.x<0.||q.x>1.||q.y>1.||q.y<0.)break;float d=texture2D(uScene,q).a,e=-p.z-d;if(e>0.&&e<st*1.6+.25){float a=t-st,b=t;for(int k=0;k<4;k++){float n=(a+b)*.5;p=o+r*n;c=uProj*vec4(p,1.);q=c.xy/c.w*.5+.5;if(-p.z>texture2D(uScene,q).a)b=n;else a=n;}best=q;vec2 f=smoothstep(vec2(0.),vec2(.06,.10),q)*smoothstep(vec2(0.),vec2(.06,.04),1.-q);hit=f.x*f.y;break;}t+=st;st*=1.17;}return hit>0.?texture2D(uScene,best).rgb:vec3(0.);}
` + s.fragmentShader.replace('#include <map_fragment>', `vec2 P=vW.xz;vec3 nA=texture2D(uNz,P*.115).rgb,nB=texture2D(uNz,P*.47).rgb;vec2 mu=(P+(nA.rg-.5)*.8+(nB.gr-.5)*.35-mR.xy)*mR.zw;float w0=texture2D(m2,mu).g;float dp=smoothstep(.42,1.,w0);
vec2 fl=vec2(.05,.028)*uT;vec3 r1=texture2D(rp,P*.21+fl).xyz*2.-1.,r2=texture2D(rp,P*.47-fl*1.7+.3).xyz*2.-1.,r3=texture2D(wn,P*.09-fl*.4).xyz*2.-1.;float gust=smoothstep(.35,.7,texture2D(uNz,P*.03-uT*vec2(.012,.008)).r);vec2 rr=(r1.xy*.5+r2.xy*.35+r3.xy*.45)*(.10+.16*gust+uWind*.18);
if(uWet>.05){for(int i=0;i<3;i++){vec2 q=P*(1.6+float(i)*.7)+float(i)*3.1,c=floor(q);vec2 h=rh(c);float t=fract(uT*.9+h.x*7.);vec2 d=fract(q)-.25-h*.5;float l=length(d);rr+=normalize(d+1e-4)*sin((l-t*.5)*42.)*exp(-abs(l-t*.5)*22.)*(1.-t)*.30*uWet;}}
vec2 suv=gl_FragCoord.xy/uRes;float wz=vViewPosition.z;vec4 s0=texture2D(uScene,suv);float th=max(0.,s0.a-wz);vec2 off=rr*.16*clamp(th*.8,0.,1.)*vec2(uRes.y/uRes.x,1.)*min(1.,9./wz);vec4 s1=texture2D(uScene,suv+off);if(s1.a<wz+.02)s1=s0;th=max(0.,s1.a-wz);vec3 vd=normalize(vViewPosition);float vert=th*max(.12,abs((vec4(vd,0.)*viewMatrix).y));
float edge=vert+(nB.g-.5)*.05+sin(uT*1.1+nA.r*22.)*.012;float fo=smoothstep(.075,.015,edge)*smoothstep(.36,.60,nB.r*.6+nA.g*.4+.06)+smoothstep(.035,.0,abs(edge-.16))*smoothstep(.50,.66,nB.r)*.45;fo=min(fo,1.);diffuseColor=vec4(.82,.87,.87,1.);
float ic=0.;if(ice>.01){vec2 v=P*.36+(nA.rg-.5)*1.5;vec2 cc=floor(v);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=cc+vec2(float(x),float(y));float d=distance(v,g+.15+rh(g)*.7);if(d<a){b=a;a=d;}else b=min(b,d);}float plate=smoothstep(.07,.14,b-a);ic=ice*plate*smoothstep(.95,.62,dp*.75+(nA.r-.5)*1.2);vec3 icc=mix(vec3(.62,.74,.80),vec3(.86,.91,.95),nB.g)*(.86+.3*nA.g);diffuseColor.rgb=mix(diffuseColor.rgb,icc,ic);rr*=1.-ic;}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.10,.34,ic);roughnessFactor=mix(roughnessFactor,.6,fo*.6);').replace('#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(normalize(vec3(rr.x,1.,rr.y)),0.)).xyz);')
      .replace('#include <opaque_fragment>', `vec3 amb=getIBLIrradiance(normal)*.32+uSunCol*.55;vec3 ab=exp(-vert*vec3(3.0,.80,.62));vec3 body=s1.rgb*ab+vec3(.004,.078,.090)*amb*(1.-exp(-vert*1.15));
vec3 rn=normalize(mix((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal,.55));vec3 rd=reflect(-vd,rn);vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;float ud=dot(rd,up);if(ud<.04)rd=normalize(rd+up*(.04-ud));float hit;vec3 mr=mirror(-vViewPosition,rd,hit);vec3 sky=getIBLRadiance(vd,rn,.04);float fz=1.-clamp(dot(vd,rn),0.,1.);float F=.035+.965*pow(fz,4.2);F=min(1.,F*1.55+.05);
vec3 wat=mix(body,mix(sky,mr*.96,hit),F)+min(reflectedLight.directSpecular*1.6,vec3(9.));vec3 lit=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;float cover=max(fo*.55,ic*.97);outgoingLight=mix(wat,lit+reflectedLight.indirectSpecular*.6,cover);diffuseColor.a=1.;
#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'water2'; return m;
}

/* ---------- grass: one instanced draw that follows the camera and stays put in the world ---------- */
export function makeGrass() {
  const per = Q.tier === 'high' ? 62000 : Q.tier === 'medium' ? 30000 : 9000, R = 34, bl = Q.tier === 'low' ? 2 : 3; const P = [], S = [], I = []; const r = rng(4);
  for (let b = 0; b < bl; b++) { const a = b / bl * TAU + .4, ox = r(-.055, .055), oz = r(-.055, .055), hh = r(.7, 1.15), lean = r(.12, .5), wd = r(.011, .017); const n = 3; for (let i = 0; i <= n; i++) { const t = i / n, w = wd * (1 - Math.pow(t, 1.6)) + .0008; for (const s of i === n ? [0] : [-1, 1]) { P.push(ox + Math.cos(a) * w * s + Math.sin(a) * lean * t * t * .5, t * hh, oz - Math.sin(a) * w * s + Math.cos(a) * lean * t * t * .5); S.push(t, a / TAU); } } const o = P.length / 3 - (n * 2 + 1); for (let i = 0; i < n; i++) { const k = o + i * 2; if (i < n - 1) I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); else I.push(k, k + 1, k + 2); } }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(P.length).fill(0).map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('gs', new THREE.Float32BufferAttribute(S, 2)); g.setIndex(I); const O = new Float32Array(per * 4); for (let i = 0; i < per; i++) { O[i * 4] = r(0, R); O[i * 4 + 1] = r(0, R); O[i * 4 + 2] = r(); O[i * 4 + 3] = r(); } g.setAttribute('go', new THREE.InstancedBufferAttribute(O, 4)); g.instanceCount = per;
  const m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }); const tip = { value: new THREE.Color() }, root = { value: new THREE.Color() };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, G, { tip, root });
    s.vertexShader = `attribute vec2 gs;attribute vec4 go;varying vec4 vG;varying vec2 vGw;uniform float uT,uWind,gR,gH,uSnow;uniform vec3 gC;uniform vec4 mR;uniform sampler2D m1,m2,uNz;uniform vec4 uBend[6];\n` + s.vertexShader.replace('#include <begin_vertex>', `
vec2 c0=gC.xz-gR*.5;vec2 p0=mod(go.xy-c0,gR)+c0;vec2 nA=texture2D(uNz,p0*.115).rg,nB=texture2D(uNz,p0*.47).gr;vec2 mu=(p0+(nA-.5)*1.05+(nB-.5)*.42-mR.xy)*mR.zw;vec4 q1=texture2D(m1,mu),q2=texture2D(m2,mu);float dn=q2.b*(1.-smoothstep(.2,.5,max(max(q1.r,q1.g),max(q1.b,q1.a))))*(1.-smoothstep(.15,.4,q2.g));
float cl=texture2D(uNz,p0*.21+.17).r;float keep=step(go.z*.92+.06,dn*(.62+cl*.75));float hg=(.10+.15*go.w+.17*smoothstep(.42,.75,cl)+.20*smoothstep(.60,.80,texture2D(uNz,p0*.047+.83).r)*go.w)*gH*keep;float ed=max(abs(p0.x-gC.x),abs(p0.y-gC.z))/(gR*.5);hg*=1.-smoothstep(.86,1.,ed);
float ra=go.w*41.;mat2 rm=mat2(cos(ra),-sin(ra),sin(ra),cos(ra));vec3 transformed=position;transformed.xz=rm*transformed.xz*(.8+go.z*.9)*step(.001,hg);transformed.y*=hg;float t=gs.x;
float gu=texture2D(uNz,p0*.035-uT*vec2(.021,.013)).r;float wv=(sin(uT*1.7+p0.x*.9+p0.y*.6)*.35+gu*1.6-.5)*(.05+uWind*.22)*t*t*hg*3.2;transformed.x+=wv;transformed.z+=wv*.4;
for(int i=0;i<6;i++){vec2 d=p0-uBend[i].xy;float l=length(d);float k=(1.-smoothstep(uBend[i].z*.35,uBend[i].z,l))*t;transformed.xz+=normalize(d+1e-4)*k*.16;transformed.y*=1.-k*.75;}
transformed+=vec3(p0.x,-.03,p0.y);vG=vec4(t,go.z,gs.y,q2.a);vGw=p0;`)
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=normalize(vec3(sin(gs.y*6.283+go.w*41.)*.35,1.,cos(gs.y*6.283+go.w*41.)*.35+.15));');
    s.fragmentShader = 'varying vec4 vG;varying vec2 vGw;uniform vec3 tip,root,tA,tB;\n' + NOISE + s.fragmentShader.replace('#include <map_fragment>', `float nC=texture2D(uNz,vGw*.029+.31).r,nA=texture2D(uNz,vGw*.115).g;vec3 gt=mix(tB,tA,smoothstep(.3,.72,nC*.65+nA*.35))/tA;float t=vG.x;vec3 c=mix(root,tip*gt*(.72+.55*vG.y),smoothstep(0.,.9,t));c=mix(c,vec3(.52,.44,.22)*(.4+.6*t),step(.9,vG.y)*.75);c=mix(c,vec3(.78,.83,.9),uSnow*(.66+.34*smoothstep(.1,.7,t)));diffuseColor.rgb=c;`)
      .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <opaque_fragment>', 'vec3 gvd=normalize(vViewPosition);vec3 gld=normalize((viewMatrix*vec4(uSunDir,0.)).xyz);float bk=clamp(dot(-gvd,gld)*.5+.5,0.,1.);outgoingLight+=diffuseColor.rgb*uSunCol*(pow(bk,2.)*.10+pow(bk,5.)*.55)*vG.x*(.25+.75*clamp(reflectedLight.directDiffuse.g/max(diffuseColor.g*uSunCol.g*.3,1e-4),0.,1.));\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'grass'; const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.castShadow = false; mesh.userData = { tip, root }; G.gR.value = R; return mesh;
}
export function grassSeason(mesh, s) { const S = SEASON[s]; mesh.userData.tip.value.setRGB(...S.tip); mesh.userData.root.value.setRGB(...S.root); }

/* ---------- sky, far hills and light ---------- */
export class Sky {
  constructor(renderer, scene) {
    this.r = renderer; this.scene = scene; this.pm = new THREE.PMREMGenerator(renderer); this.env = {}; this.cur = '';
    this.tex = {}; for (const k of ['fair', 'golden', 'storm', 'night', 'winter']) { const t = tx('sky_' + k + '.jpg', { srgb: 1, size: Q.tier === 'low' ? 1024 : Q.tier === 'medium' ? 2048 : 4096 }); t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; this.tex[k] = t; }
    this.u = { a: { value: this.tex.fair }, b: { value: this.tex.fair }, k: { value: 0 }, g: { value: 1 }, hz: { value: new THREE.Color(.7, .78, .86) }, gr: { value: new THREE.Color(.2, .24, .12) }, sd: U.uSunDir, sc: U.uSunCol, sun: { value: 1 }, yaw: { value: 0 } };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.u, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
      fragmentShader: `varying vec3 d;uniform sampler2D a,b;uniform float k,g,sun,yaw;uniform vec3 hz,gr,sd,sc;void main(){vec3 n=normalize(d);vec2 u=vec2(atan(n.z,n.x)/6.28318+.5+yaw,acos(clamp(n.y,0.,1.))/1.5708);u.y=min(u.y,.997);vec2 gx=vec2(1./4096.,0.);vec3 c=mix(textureGrad(a,u,gx,gx.yx).rgb,textureGrad(b,u,gx,gx.yx).rgb,k);c=pow(c,vec3(1.05))*1.75*g;c+=pow(max(c-.75,0.),vec3(2.))*3.;float h=smoothstep(-.02,.10,n.y);c=mix(hz,c,h);float s=max(dot(n,normalize(sd)),0.);c+=sc*sun*(pow(s,900.)*30.+pow(s,24.)*.16);c=mix(c,gr,smoothstep(0.,-.06,n.y));gl_FragColor=vec4(c,1.);}` })); this.dome.frustumCulled = false; this.dome.renderOrder = -10; this.dome.scale.setScalar(50); scene.add(this.dome);
    this.es = new THREE.Scene(); this.ed = this.dome.clone(); this.ed.scale.setScalar(10); this.es.add(this.ed);
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.sun.castShadow = Q.tier !== 'none'; const S = Q.tier === 'high' ? 4096 : Q.tier === 'medium' ? 2048 : 1024; this.sun.shadow.mapSize.set(S, S); this.sun.shadow.bias = -.0004; this.sun.shadow.normalBias = .03; this.sun.shadow.radius = 2.2; scene.add(this.sun, this.sun.target); this.hemi = new THREE.HemisphereLight(0xbfd4ff, 0x4a4a30, .6); scene.add(this.hemi); this.ext = 20; this.lastKey = ''; this.t = 0;
  }
  /* o: {time (hours), night 0..1, weather, season, indoor, cave} */
  set(o, dt) {
    const u = this.u, h = o.time, wet = o.weather === 'rain' || o.weather === 'storm', dull = wet || o.weather === 'fog' ? 1 : o.weather === 'snow' ? .85 : 0; const day = clamp((h - 5.2) / 14.6), sd = day * 2 - 1, az = Math.sign(sd) * Math.pow(Math.abs(sd), .42) * 1.2, el = Math.sin(clamp((h - 4.6) / 15.6) * Math.PI); const night = o.night0 !== undefined ? o.night0 : clamp((h - 18.6) / 2) + clamp(5.6 - h); const elev = lerp(.2, .94, Math.pow(Math.max(0, el), .8));
    const d = U.uSunDir.value; if (night > .85) d.set(-.45, .8, .42).normalize(); else d.set(-Math.sin(az) * Math.cos(elev), Math.sin(elev), Math.cos(az * .8) * Math.cos(elev) * lerp(.85, -.95, sstep(.50, .84, sd)) + lerp(.1, -.18, sstep(.50, .84, sd))).normalize(); // by day the sun is over the viewer's shoulder; toward evening it sinks behind the scene and the light streams forward
    if (o.dir) d.set(...o.dir).normalize();
    const low = 1 - sstep(.26, .80, elev), S = this.sun; const c = U.uSunCol.value; c.setRGB(1, lerp(.93, .60, low), lerp(.80, .28, low)); const I = lerp(3.5, 4.9, low) * (1 - dull * .82) * (1 - sstep(0, 1, night)); if (night > .85) { c.setRGB(.46, .60, 1); S.intensity = .62 * (1 - dull * .5) * sstep(.85, 1, night); } else S.intensity = Math.max(.02, I); S.color.copy(c); c.multiplyScalar(S.intensity / 3.2);
    const key = night > .55 ? 'night' : dull > .5 ? (o.season === 3 ? 'winter' : 'storm') : low > .35 ? 'golden' : o.season === 3 ? 'winter' : 'fair'; if (this.cur !== key) { if (!this.cur) { u.a.value = this.tex[key]; u.k.value = 0; } else { u.a.value = this.tex[this.cur]; u.b.value = this.tex[key]; u.k.value = 0; this.fading = 1; } this.cur = key; } if (this.fading) { u.k.value += dt * .35; if (u.k.value >= 1) { u.a.value = this.tex[this.cur]; u.k.value = 0; this.fading = 0; } }
    const nk = sstep(.1, 1, night); u.g.value = lerp(1, .5, nk) * lerp(1, .8, dull); u.sun.value = night > .85 ? .25 : 1 - dull; u.hz.value.setRGB(lerp(lerp(.60, .98, low), .54, dull), lerp(lerp(.74, .70, low), .58, dull), lerp(lerp(.90, .46, low), .62, dull)).multiplyScalar(lerp(1.05, .055, nk)); if (nk > .5) u.hz.value.b *= 1.7; u.gr.value.copy(u.hz.value).multiplyScalar(.55);
    this.hemi.color.setRGB(lerp(lerp(.72, 1.0, low), .30, nk), lerp(lerp(.82, .86, low), .40, nk), lerp(lerp(1, .78, low), .85, nk)); this.hemi.groundColor.setRGB(.30, .27, .16).multiplyScalar(lerp(1, .25, nk)); this.hemi.intensity = lerp(.55 + low * .95, .36, nk) + dull * .35 * (1 - nk); this.scene.environmentIntensity = lerp(.72, 1.15, nk) * (1 + dull * .3);
    this.night = nk; this.low = low; this.dull = dull; const f = this.scene.fog; if (f) { f.color.copy(u.hz.value).multiplyScalar(.92); f.near = o.weather === 'fog' ? 9 : 30; f.far = o.weather === 'fog' ? 52 : wet ? 120 : 330; }
    this.t -= dt; const ek = key + (nk * 4 | 0) + (low * 4 | 0); if ((ek !== this.lastKey || this.t < 0) && !this.fading) { this.lastKey = ek; this.t = 1e9; this.bake(); }
  }
  bake() { const s = this.u.sun.value; this.u.sun.value = s * .25; const rt = this.pm.fromScene(this.es, 0, .1, 40); this.u.sun.value = s; if (this.rt) this.rt.dispose(); this.rt = rt; this.scene.environment = rt.texture; this.scene.environmentRotation.set(0, 0, 0); }
  aim(x, z, ext) { // shadow box follows the camera in whole texels
    const S = this.sun, d = U.uSunDir.value, c = S.shadow.camera; if (this.ext !== ext) { this.ext = ext; c.left = -ext; c.right = ext; c.top = ext; c.bottom = -ext; c.near = 1; c.far = 90; c.updateProjectionMatrix(); } const tx0 = ext * 2 / S.shadow.mapSize.x, m = new THREE.Matrix4().lookAt(d, new V3(), new V3(0, 1, 0)), p = new V3(x, 0, z).applyMatrix4(m.clone().invert()); p.x = Math.round(p.x / tx0) * tx0; p.y = Math.round(p.y / tx0) * tx0; p.applyMatrix4(m); S.target.position.copy(p); S.position.copy(p).addScaledVector(d, 45); S.target.updateMatrixWorld();
  }
}
/* wooded ridges beyond the valley, for the low camera and the title */
const PI = Math.PI;
export function farHills(season) {
  const g = new THREE.Group(), tone = [[[.15, .25, .08], [.045, .095, .04]], [[.17, .24, .07], [.04, .085, .035]], [[.36, .25, .08], [.30, .12, .04]], [[.62, .67, .72], [.20, .25, .27]]][season];
  for (let L = 0; L < 3; L++) { const R0 = 66 + L * 36, n = 260, m = 12, P = [], I = [], C = [];
    for (let i = 0; i <= n; i++) { const a = (i % n) / n * TAU, x = Math.cos(a), z = Math.sin(a), hh = (5 + L * 6 + fbm(x * 2.2 + L * 5, z * 2.2, 20 + L, 4) * (13 + L * 11)) * (z > .3 ? 1 - (z - .3) : 1);
      for (let j = 0; j <= m; j++) { const t = j / m, R = R0 - 8 + t * 26, X = x * R, Z = z * R, lump = fbm(X * .16, Z * .16, 7 + L, 4) - .5, tree = fbm(X * .55, Z * .55, 11, 3) - .5, wood = sstep(.44, .58, fbm(X * .075 + 9, Z * .075, 31 + L, 3) + t * .1); P.push(X, -5 + (hh + 5) * Math.sin(Math.min(1, t * 1.12) * PI / 2) + lump * 5 * Math.sin(t * PI) + wood * (tree * 1.9 + .5), Z); const k = .82 + tree * .9 + lump * .5; for (let q = 0; q < 3; q++) C.push(Math.max(.01, lerp(tone[0][q], tone[1][q] * (1 + tree * 1.6), wood) * k)); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const o = i * (m + 1) + j; I.push(o, o + 1, o + m + 1, o + 1, o + m + 2, o + m + 1); }
    const G0 = new THREE.BufferGeometry(); G0.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G0.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); G0.setIndex(I); G0.computeVertexNormals(); const mesh = new THREE.Mesh(G0, enh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }), { fade: 0, wear: .35, wet: 0, snow: .25, key: 'hill' })); mesh.frustumCulled = false; g.add(mesh); } return g;
}
