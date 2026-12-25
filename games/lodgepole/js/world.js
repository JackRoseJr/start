// The valley: height field, ground materials, lake, creek, footprints.
import * as THREE from 'three';
import { U, patch, RT, pass, blit, COMMON } from './gfx.js';
import { clamp, lerp, ss, noise, fbm, ridge, hash2 } from './util.js';
export const SIZE = 1024, N = 1025, HALF = 512;
export const LAKE = { x: -188, z: -28, r: 114, y: 0 };
export const CAB = { x: 0, z: 0, rot: -Math.PI / 2 + .16, y: 0, hx: 1.72, hz: 1.72, ridge: 3.22 };
const CREEK = [[520, -470], [430, -395], [345, -300], [262, -236], [205, -170], [138, -128], [84, -78], [30, -58], [-18, -52], [-62, -40], [-104, -34]];
const cr = { x: [], z: [], y: [], w: [] };
{ // Catmull-Rom samples about every 1.5 m
  for (let i = 0; i < CREEK.length - 1; i++) { const p = k => CREEK[clamp(k, 0, CREEK.length - 1)], a = p(i - 1), b = p(i), c = p(i + 1), d = p(i + 2), n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 1.5);
    for (let j = 0; j < n; j++) { const t = j / n, f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t); const s = cr.x.length * 1.5; let x = f(0), z = f(1); const fade = ss(0, 1, Math.min(1, (CREEK.length - 1 - i - t) / 1.5)); x += noise(s / 34, 3.3) * 9 * fade; z += noise(s / 34, 9.1) * 9 * fade; cr.x.push(x); cr.z.push(z); } }
}
export const creek = cr;
const CG = new Map(); cr.x.forEach((x, i) => { const a = Math.floor(x / 32), b = Math.floor(cr.z[i] / 32); for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const k = (a + u) * 1000 + b + v; if (!CG.has(k)) CG.set(k, []); CG.get(k).push(i); } });
export function creekNear(x, z) { let L = CG.get(Math.floor(x / 32) * 1000 + Math.floor(z / 32)), best = 1e9, bi = -1; if (L) for (const i of L) { const d = (cr.x[i] - x) ** 2 + (cr.z[i] - z) ** 2; if (d < best) { best = d; bi = i; } } return [Math.sqrt(best), bi]; }
function creekFar(x, z) { let b = 1e9; for (let i = 0; i < cr.x.length; i += 12) b = Math.min(b, (cr.x[i] - x) ** 2 + (cr.z[i] - z) ** 2); return Math.sqrt(b); }
const lakeS = (x, z) => { const dx = x - LAKE.x, dz = z - LAKE.z, d = Math.hypot(dx, dz * 1.18), a = Math.atan2(dz, dx); return d / (LAKE.r * (1 + .17 * noise(Math.cos(a) * 1.6 + 5, Math.sin(a) * 1.6) + .05 * noise(Math.cos(a) * 6, Math.sin(a) * 6 + 9))); };
export { lakeS };
function base(x, z) {
  const r = Math.hypot(x, z), dv = Math.min(creekFar(x, z), Math.max(0, Math.hypot(x - LAKE.x, z - LAKE.z) - 90)), k = ss(35, 420, dv);
  let h = 2.6 + k * (34 + 34 * fbm(x / 270 + 7, z / 270, 3)) + Math.min(dv, 200) * .017 + fbm(x / 72, z / 72, 3) * (1.5 + 6 * k) + fbm(x / 15 + 40, z / 15, 2) * (.22 + .75 * k);
  const m = ss(380, 3400, r); if (m > 0) { const wx = x + 260 * noise(x / 900, z / 900), wz = z + 260 * noise(z / 900 + 5, x / 900), a = Math.atan2(z, x), dir = .62 + .38 * Math.cos(a + 2.75); h += m * (ridge(wx / 1700 + 2.3, wz / 1700 + .7, 6) * 1250 * dir + 60) + ss(380, 900, r) * (1 - ss(1200, 2600, r)) * 50 * (.5 + fbm(x / 300, z / 300, 3)); }
  return h;
}
// The range around the valley: grown and eroded offline, stored as heights every 16 m and a finer normal map.
export const MT = { S: 6144, n: 0, h: null };
export function mtn(x, z) { const n = MT.n, u = clamp((x + MT.S) / (2 * MT.S) * n - .5, 0, n - 1.001), v = clamp((z + MT.S) / (2 * MT.S) * n - .5, 0, n - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, h = MT.h, k = j * n + i; return (h[k] * (1 - a) + h[k + 1] * a) * (1 - b) + (h[k + n] * (1 - a) + h[k + n + 1] * a) * b; }
let H = null;
export function buildHeights(prog) {
  // creek water level: smoothed, always falling toward the lake
  const n = cr.x.length; let y = 1e9; const raw = cr.x.map((x, i) => base(x, cr.z[i])); for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = Math.max(0, i - 14); j <= Math.min(n - 1, i + 14); j++) { s += raw[j]; c++; } y = Math.min(y - .004, s / c - 1.15); cr.y[i] = y; cr.w[i] = 1.9 + .9 * noise(i / 26, 1.7) + i / n * 1.1; }
  const e = cr.y[n - 1], o = Math.max(0, e); for (let i = 0; i < n; i++) cr.y[i] = lerp(cr.y[i], Math.max(cr.y[i] - o, .02), ss(n - 130, n - 10, i)); for (let i = 1; i < n; i++) cr.y[i] = Math.min(cr.y[i], cr.y[i - 1] - .0005);
  for (let i = 0; i < n; i++) cr.y[i] = Math.max(cr.y[i], .015);
  H = new Float32Array(N * N); CAB.y = 6.4;
  return { step(j) { for (let i = 0; i < N; i++) H[j * N + i] = shape(i - HALF, j - HALF); } };
}
function shape(x, z) {
  let h = base(x, z); const s = lakeS(x, z);
  if (s < 1.6) { const p = s < 1 ? -7.5 * Math.pow(1 - s * s, .75) - .05 : (s - 1) * 14 + (s - 1) * (s - 1) * 30; h = lerp(p, h, ss(1.02, 1.6, s)); }
  const [d, i] = creekNear(x, z); if (d < 26) { const w = cr.w[i], y = cr.y[i], b = d < w ? y - .5 * (1 - (d / w) ** 2) - .12 + .10 * noise(x * .9, z * .9) : y + (d - w) * .16 + ss(0, 2.2, d - w) * .5; h = lerp(b, h, ss(w + 1.5, w + 19, d)); if (d < w + 3) h = Math.min(h, b + .02); }
  const r = Math.hypot(x, z); if (x < 14 && x > -96 && Math.abs(z) < 52) { const c = 1 - ss(12, 34, Math.abs(z + x * -.10) - clamp(-x / 90) * 14), t = lerp(CAB.y, 1.1, ss(9, 72, -x)) + noise(x / 13, z / 13) * .35 * ss(12, 30, r); if (s > 1.12 || c <= 0) h = lerp(h, t, c * ss(1.12, 1.3, s) * ss(14, 2, x)); } if (r < 30) h = lerp(CAB.y, h, ss(9.5, 28, r)); return h;
}
export function height(x, z) { const fx = clamp(x + HALF, 0, N - 1.001), fz = clamp(z + HALF, 0, N - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, k = j * N + i; return (H[k] * (1 - u) + H[k + 1] * u) * (1 - v) + (H[k + N] * (1 - u) + H[k + N + 1] * u) * v; }
export function slope(x, z) { const a = height(x + 1, z) - height(x - 1, z), b = height(x, z + 1) - height(x, z - 1); return Math.hypot(a, b) / 2; }
export function waterDepth(x, z) { // >0 when under water
  const h = height(x, z); if (lakeS(x, z) < 1.25 && h < LAKE.y) return LAKE.y - h; const [d, i] = creekNear(x, z); return i >= 0 && d < cr.w[i] + .6 ? Math.max(0, cr.y[i] - h) : 0; }
const MEADOWS = [[100, 118, 78], [-52, 112, 52], [70, -240, 62], [-300, 190, 85], [250, 40, 48], [-20, -330, 60], [330, 300, 70], [-380, -260, 60]];
export function meadow(x, z) { let m = 0; for (const [a, b, r] of MEADOWS) m = Math.max(m, 1 - ss(.62, 1.05, Math.hypot(x - a, z - b) / r + noise(x / 28, z / 28) * .22)); const s = lakeS(x, z); m = Math.max(m, (1 - ss(1.06, 1.24, s + noise(x / 20, z / 20) * .07)) * .9); const [d, i] = creekNear(x, z); if (i >= 0) m = Math.max(m, (1 - ss(5, 15, d + noise(x / 12, z / 12) * 5)) * .9); return m; }
export function clearing(x, z) { const r = Math.hypot(x, z); let c = 1 - ss(17, 33, r + noise(x / 14, z / 14) * 7); const t = clamp(-x / 90), w = Math.abs(z + x * -.10) - (9 + t * 13); if (x < 0 && x > -95) c = Math.max(c, 1 - ss(0, 9, w + noise(x / 11, z / 11) * 4)); return c; }
export function forest(x, z) { const n = fbm(x / 130 + 11, z / 130, 3) * .9 + .62; let f = clamp(n, .12, 1); f *= 1 - meadow(x, z); f *= 1 - clearing(x, z); if (slope(x, z) > 1.1) f *= .3; return f; }
const PATHS = [[[-4.5, .6], [-14, 1], [-30, -3], [-48, -6], [-66, -10], [-74, -14]], [[-4.5, .6], [-9, -9], [-6, -24], [-9, -44]], [[2, 7], [18, 26], [44, 52], [78, 84], [104, 116]], [[8, -4], [42, -14], [90, -8], [150, 14], [236, 34]]];
const PS = []; for (const p of PATHS) for (let i = 0; i < p.length - 1; i++) { const [a, b] = [p[i], p[i + 1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])); for (let j = 0; j < n; j++) { const t = j / n, x = lerp(a[0], b[0], t), z = lerp(a[1], b[1], t); PS.push([x + noise(x / 9, z / 9) * 1.6, z + noise(x / 9 + 7, z / 9) * 1.6]); } }
export function pathAt(x, z) { let b = 1e9; for (const p of PS) { const d = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (d < b) b = d; } return Math.sqrt(b); }
export { PS as pathPoints };

const footprint = (x, z) => { const c = Math.cos(CAB.rot), s = Math.sin(CAB.rot), a = x * c - z * s, b = x * s + z * c; return Math.max(Math.abs(a) - 2.9, b - 5.2, -3.2 - b) < 0 ? 0 : 1; };
export class Terrain {
  constructor(tex, trees) {
    this.group = new THREE.Group(); const hT = new THREE.DataTexture(H, N, N, THREE.RedFormat, THREE.FloatType); hT.minFilter = hT.magFilter = THREE.NearestFilter; hT.needsUpdate = true; this.hT = hT;
    // control maps
    const M = SIZE, a = new Uint8Array(M * M * 4), b = new Uint8Array(M * M * 4); const path = new Float32Array(M * M).fill(9); for (const [x, z] of PS) { const ci = Math.round(x + HALF), cj = Math.round(z + HALF); for (let j = -4; j < 5; j++) for (let i = -4; i < 5; i++) { const k = (cj + j) * M + ci + i; if (k >= 0 && k < M * M) path[k] = Math.min(path[k], Math.hypot(ci + i + .5 - HALF - x, cj + j + .5 - HALF - z)); } }
    const can = new Float32Array(M * M), lit = new Float32Array(M * M);
    for (let q = 0; q < trees.n; q++) { const R = trees.shadeR[q], cx = trees.x[q] + HALF, cz = trees.z[q] + HALF, ri = Math.ceil(R); for (let j = -ri; j <= ri; j++) for (let i = -ri; i <= ri; i++) { const X = Math.round(cx) + i, Z = Math.round(cz) + j; if (X < 0 || Z < 0 || X >= M || Z >= M) continue; const d = Math.hypot(X + .5 - cx, Z + .5 - cz) / R; if (d < 1) { const k = Z * M + X, w = (1 - d * d) * (trees.kind[q] < 6 ? .8 : .5); can[k] = 1 - (1 - can[k]) * (1 - w); if (trees.sp[q] === 2) lit[k] = 1 - (1 - lit[k]) * (1 - (1 - d * .8) * .8); } } }
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
      const k = j * M + i, x = i + .5 - HALF, z = j + .5 - HALF, m = Math.max(meadow(x, z), clearing(x, z) * .8), p = 1 - ss(.25, 1.25, path[k] + noise(x / 3, z / 3) * .5), s = lakeS(x, z), [d, ci] = creekNear(x, z), h = H[j * N + i];
      let g = 0; if (s < 1.35) g = Math.max(g, 1 - ss(.35, 1.1, h - LAKE.y + noise(x / 5, z / 5) * .35)); if (ci >= 0) g = Math.max(g, 1 - ss(.2, .75, h - cr.y[ci] + noise(x / 3, z / 3) * .25) * 1); if (ci >= 0 && d > cr.w[ci] + 4) g *= 0; if (s < 1.35) g = Math.max(g, 1 - ss(.35, 1.0, h - LAKE.y + noise(x / 5, z / 5) * .35));
      const yard = 1 - ss(4.2, 9, Math.hypot(x, z) + noise(x / 3, z / 3) * 1.6); const pp = Math.max(p, yard * .85), gm = m * (1 - pp) * (1 - g);
      a[k * 4] = 255 * clamp(1 - m); a[k * 4 + 1] = 255 * clamp(m); a[k * 4 + 2] = 255 * pp; a[k * 4 + 3] = 255 * g;
      const wet = s < 1.35 ? 1 - ss(0, .28, h - LAKE.y) : ci >= 0 ? 1 - ss(0, .22, h - cr.y[ci]) : 0; const under = .16 * (1 - can[k] * .75) * ss(-.15, .35, noise(x / 9, z / 9)) * (1 - pp) * (1 - g);
      b[k * 4] = 255 * can[k]; b[k * 4 + 1] = 255 * lit[k]; b[k * 4 + 2] = 255 * clamp(wet); b[k * 4 + 3] = 255 * clamp(Math.max(gm * (.62 + .5 * noise(x / 6, z / 6) + .2) * (1 - can[k] * .45), under)) * (slope(x, z) > 1 ? .2 : 1) * footprint(x, z);
    }
    const dt = d => { const t = new THREE.DataTexture(d, M, M, THREE.RGBAFormat); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; };
    this.ctl = dt(a); this.ctlA = a; this.can = dt(b); this.canA = b; U.uCanopy.value = this.can; this.u = { tC: { value: tex.gC }, tN: { value: tex.gN }, uCtl: { value: this.ctl }, uTrail: { value: null }, uTrailC: { value: new THREE.Vector3(0, 0, 48) }, uMN: { value: tex.mtnN }, uCau: { value: tex.waterN } };
    this.mat = patch(new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, side: THREE.DoubleSide, shadowSide: THREE.FrontSide }), { key: 'terrain', snow: 0, canopy: 1, uniforms: this.u, fpars: `precision highp sampler2DArray;uniform sampler2DArray tC,tN;uniform sampler2D uCtl,uTrail,uMN,uCau;uniform vec3 uTrailC,uGrassA,uGrassB,uGreen;uniform float uDry;vec3 gN,gWN,mtN;float gR,gS,gMt;vec2 trl,dX,dY;
void lay(float l,float w,float sc,inout vec3 c,inout vec3 n,inout float W){if(w<.012)return;vec2 u=vWP.xz*sc,dx=dX*sc,dy=dY*sc;float k=textureLod(uNoise,vWP.xz*.0061+l*.37,0.).r*9.;float i=floor(k),f=smoothstep(.25,.75,fract(k));vec2 o1=fract(sin(vec2(3.,7.)*(i+l))*43.5),o2=fract(sin(vec2(3.,7.)*(i+1.+l))*43.5);
 vec3 a=textureGrad(tC,vec3(u+o1,l),dx,dy).rgb,b=textureGrad(tC,vec3(u+o2,l),dx,dy).rgb;f=clamp(f+(dot(b-a,vec3(1.)))*.35*f*(1.-f)*4.,0.,1.);a=mix(a,b,f);vec3 m=mix(textureGrad(tN,vec3(u+o1,l),dx,dy).rgb,textureGrad(tN,vec3(u+o2,l),dx,dy).rgb,f);float h=dot(a,vec3(.333));float ww=w*w*(.35+h*1.6)+w*.02;if(l<.5)a=pow(a*8.5,vec3(1.22))*.118*vec3(.95,.97,.90);else if(l<1.5)a*=mix(uGrassA*2.6,uGrassB*2.0,.45);else if(l>2.5&&l<3.5)a*=vec3(.68,.86,.90);else if(l>3.5&&l<4.5)a*=vec3(.86,.96,1.02);c+=a*ww;n+=m*ww;W+=ww;}`,
      fcolor: `dX=dFdx(vWP.xz);dY=dFdy(vWP.xz);{float D=distance(vWP,cameraPosition);vec2 cu=vWP.xz/1024.+.5;vec4 k=texture(uCtl,cu),q=texture(uCanopy,cu);vec4 nz=texture(uNoise,vWP.xz*.023);vec4 nb=texture(uNoise,vWP.xz*.0013);float R=length(vWP.xz);float inn=1.-smoothstep(500.,515.,max(abs(vWP.x),abs(vWP.z)));k=mix(vec4(.8,.3,0.,0.),k,inn);q=mix(vec4(.4,0.,0.,0.),q,inn);
 vec3 wn=normalize(inverseTransformDirection(normalize(vNormal),viewMatrix));vec4 mnT=vec4(.5,.5,.5,1.);if(inn<.5){mnT=texture(uMN,vWP.xz/12288.+.5);vec2 m2=mnT.xy*2.-1.;wn=normalize(vec3(m2.x,sqrt(max(.02,1.-dot(m2,m2))),m2.y));}gWN=wn;gMt=smoothstep(880.,1180.,R);float st=1.-wn.y;float rock=smoothstep(.20,.36,st+(nz.r-.5)*.16);if(gMt>.999)rock=0.;rock=max(rock,smoothstep(330.,560.,vWP.y+(nb.r-.5)*340.));rock*=1.-k.b;
 float fall=q.g*smoothstep(.05,.5,uSnow.z);vec3 c=vec3(0.),n=vec3(0.);float W=0.;float far=smoothstep(40.,260.,D);float sF=mix(1.,.31,step(.5,far));
 float wo=(1.-rock)*(1.-k.b)*(1.-k.a);lay(0.,wo*k.r,.36,c,n,W);lay(1.,wo*k.g,.30,c,n,W);{float mo=wo*k.r*smoothstep(.50,.66,texture(uNoise,vWP.xz*.013+.3).r+q.r*.05)*.75;vec3 mc=vec3(0.),mn=vec3(0.);float mw=0.;lay(1.,mo,.52,mc,mn,mw);if(mw>0.){vec3 mg=mc/mw;float g=dot(mg,vec3(.33));mg=vec3(.075,.095,.022)*(.35+g*7.)*mix(1.,.75,uDry*.5);c+=mg*mw*1.3;n+=mn*1.3;W+=mw*1.3;}}lay(2.,rock,D>90.?.05:.17,c,n,W);lay(3.,(1.-rock)*k.b*(1.-k.a),.42,c,n,W);lay(4.,k.a*(1.-rock*.5),.40,c,n,W);lay(6.,wo*fall*1.6,.42,c,n,W);c/=max(W,1e-4);n/=max(W,1e-4);
 {float g=dot(c,vec3(.33));c=mix(c,vec3(g)*vec3(1.02,1.,.93),.30*wo*k.r);}c*=.80+.42*nz.r;gR=n.b;vec2 xy=n.xy*2.-1.;
 vec3 gc=mix(uGrassA,uGrassB,.55)*(.75+.5*nz.g);c=mix(c,gc*.92,smoothstep(14.,70.,D)*min(1.,q.a*1.7)*(1.-rock));
 float fr=smoothstep(480.,900.,R)*(1.-rock)*(1.-smoothstep(300.,470.,vWP.y+(nb.g-.5)*260.));vec3 fc=vec3(.016,.029,.012)*(.45+1.1*texture(uNoise,vWP.xz*.011).g+.5*nb.b);c=mix(c,fc,fr*.93);xy*=1.-fr;gR=mix(gR,1.,fr);if(fr>0.){xy+=(textureGrad(uNoise,vWP.xz*.019,dX*.019,dY*.019).rg-.5)*2.6*fr;}
 float wt=q.b*inn;c*=1.-.52*wt*(1.-.3*uSnow.x);if(vWP.y<-.03&&D<70.&&uSnow.w<.5&&distance(vWP.xz,vec2(-188.,-28.))<176.){vec2 cp=vWP.xz+uLightDir.xz*vWP.y;float a1=texture(uNoise,cp*.115+uTime*vec2(.0085,.0062)).r,a2=texture(uNoise,cp*.150-uTime*vec2(.0070,.0094)+.4).r;float ca=pow(clamp(1.-abs(a1-a2)*4.2,0.,1.),5.);c*=1.+ca*2.3*cloudF*smoothstep(.03,.25,-vWP.y)*exp(vWP.y*.55)*(1.-smoothstep(35.,70.,D))*clamp(uSunCol.g*.12,0.,1.);}gR=mix(gR,.30,wt*.8);
 float pu=uWet*(1.-insideF);float pud=pu*smoothstep(.52,.62,nz.r+k.b*.12-st*2.)*(k.b*.8+k.r*.15);c*=1.-.40*pu;gR=mix(gR,.45,pu*.5);gR=mix(gR,.05,pud);xy*=1.-pud;
 trl=vec2(0.);{vec2 tu=vWP.xz/uTrailC.z;vec2 dd=abs(vWP.xz-uTrailC.xy);if(max(dd.x,dd.y)<uTrailC.z*.48){float e=1./1024.;float t0=textureLod(uTrail,tu,0.).r;gS=t0;trl=vec2(textureLod(uTrail,tu+vec2(e,0.),0.).r-textureLod(uTrail,tu-vec2(e,0.),0.).r,textureLod(uTrail,tu+vec2(0.,e),0.).r-textureLod(uTrail,tu-vec2(0.,e),0.).r);}}
 float cov=clamp(uSnow.x+smoothstep(uSnow.y,uSnow.y+260.,vWP.y+(nb.r-.5)*220.),0.,1.);float sm=cov*1.38-(nz.r*.55+texture(uNoise,vWP.xz*.12).g*.22)*(1.-cov*.55)-q.r*.34*(1.-cov*.6)-k.b*.12-max(0.,st-mix(.30,.14,smoothstep(500.,1200.,R)))*mix(1.5,3.6,smoothstep(500.,1200.,R))*(.7+.9*texture(uNoise,vWP.xz*.0047).g)-wt*.8-c.g*.15;float s=smoothstep(.0,.17,sm);
 s*=1.-insideF;if(s>.002){vec2 su=vWP.xz*.22;vec3 sn=textureGrad(tN,vec3(su,5.),dX*.22,dY*.22).rgb;vec2 sx=(sn.xy*2.-1.)*.30;vec3 sc=vec3(.86,.885,.92)*(.97+.05*nz.b);sc*=1.-gS*.16;if(D<60.){float e=1./256.;float h0=textureLod(uNoise,vWP.xz*.08,0.).g;sx+=vec2(h0-textureLod(uNoise,vWP.xz*.08+vec2(e*3.,0.),0.).g,-(h0-textureLod(uNoise,vWP.xz*.08+vec2(0.,e*3.),0.).g))*.30;}sx+=vec2(-trl.x,trl.y)*-2.6*(1.-smoothstep(12.,26.,D));float edge=s*(1.-s)*4.;s=mix(s,s*(1.-fr*.45),fr);c=mix(c*(1.-edge*.35),sc,s);xy=mix(xy,sx,s);gR=mix(gR,.62,s);
  if(D<26.){vec2 gp=vWP.xz*85.;vec2 gi=floor(gp);float gh=fract(sin(dot(gi,vec2(12.98,78.23)))*43758.5);float gv=fract(gh*57.+dot(normalize(cameraPosition-vWP),vec3(7.,3.,5.))*2.2);gR=mix(gR,.08,s*step(.982,gh)*step(.86,gv)*(1.-smoothstep(10.,26.,D)));}}
 else{xy+=vec2(-trl.x,trl.y)*-.7;c*=1.-gS*.14;}
 gS=s;gN=vec3(xy,0.);
 if(gMt>0.){float cav=mnT.b*2.-1.;vec3 w=pow(abs(wn),vec3(4.));w/=w.x+w.y+w.z;vec3 p1=vWP*.041,p2=vWP*.0089;
  vec3 r1=texture(tC,vec3(p1.zy,2.)).rgb*w.x+texture(tC,vec3(p1.xz,2.)).rgb*w.y+texture(tC,vec3(p1.xy,2.)).rgb*w.z,r2=texture(tC,vec3(p2.zy,2.)).rgb*w.x+texture(tC,vec3(p2.xz,2.)).rgb*w.y+texture(tC,vec3(p2.xy,2.)).rgb*w.z;
  vec3 a=texture(tN,vec3(p1.zy,2.)).rgb*2.-1.,b=texture(tN,vec3(p1.xz,2.)).rgb*2.-1.,d=texture(tN,vec3(p1.xy,2.)).rgb*2.-1.,a2=texture(tN,vec3(p2.zy,2.)).rgb*2.-1.,b2=texture(tN,vec3(p2.xz,2.)).rgb*2.-1.,d2=texture(tN,vec3(p2.xy,2.)).rgb*2.-1.;
  vec3 rn=(vec3(0.,-a.y,a.x)*w.x+vec3(b.x,0.,-b.y)*w.y+vec3(d.x,-d.y,0.)*w.z)*.55+(vec3(0.,-a2.y,a2.x)*w.x+vec3(b2.x,0.,-b2.y)*w.y+vec3(d2.x,-d2.y,0.)*w.z)*.60;
  float l1=dot(r1,vec3(2.15)),l2=dot(r2,vec3(2.15));float ba=texture(uNoise,vec2(vWP.y*.0056+nb.r*.30,(vWP.x+vWP.z)*.00012)).r,bb=texture(uNoise,vec2(vWP.y*.029+nb.g*.45,.37+vWP.x*.00007)).g;
  vec3 m=mix(vec3(.265,.242,.212),vec3(.158,.155,.158),smoothstep(.36,.62,ba));m=mix(m,vec3(.330,.262,.190),smoothstep(.54,.74,bb)*.55);m*=(.36+.64*l1)*(.42+.58*l2);m*=1.-.42*smoothstep(.05,.7,cav)*(1.-wn.y);
  float up=wn.y,vy=vWP.y;float scr=smoothstep(.70,.80,up)*smoothstep(-.15,.25,cav+(nb.b-.5)*.5);m=mix(m,vec3(.275,.252,.222)*(.55+.45*l1),scr*.8);
  float gr=smoothstep(.74,.86,up)*(1.-smoothstep(420.,660.,vy+(nb.r-.5)*280.));m=mix(m,mix(uGrassA,uGrassB,.45)*(.55+.55*l2),gr*.85);
  float cr1=texture(uNoise,vWP.xz*.027).b,cr2=texture(uNoise,vWP.xz*.0081).g;float fm=smoothstep(.58,.74,up+(cr2-.5)*.22)*(1.-smoothstep(300.,430.,vy+(nb.g-.5)*320.-cav*60.+(cr2-.5)*150.));m=mix(m,vec3(.017,.031,.013)*uGreen*(.25+1.9*cr1*cr1+.5*cr2),fm*.96);
  vec3 mN=normalize(wn+rn*mix(.85,.25,max(scr,gr)));if(fm>0.){vec2 e=textureGrad(uNoise,vWP.xz*.027,dX*.027,dY*.027).rg-.5;mN=normalize(mix(mN,wn+vec3(e.x,.0,e.y)*2.4,fm));}
  float cv=clamp(uSnow.x+smoothstep(uSnow.y,uSnow.y+300.,vy+(nb.r-.5)*200.+cav*70.),0.,1.);float s2=smoothstep(0.,.17,cv*1.12-1.12+(up-.44)*1.9+cav*.62+(l2-1.)*.12+(nz.r-.5)*.18-fm*.50*(1.-uSnow.x*.4))*step(.02,cv);
  m=mix(m,vec3(.86,.885,.925),s2);mN=normalize(mix(mN,wn+rn*.10,s2));c=mix(c,m,gMt);gR=mix(gR,mix(.93,.58,s2),gMt);mtN=mN;gS=mix(gS,s2,gMt);}
 diffuseColor.rgb=c;aoF=clamp(.55+1.4*dot(c,vec3(.6)),.5,1.);aoF=mix(aoF,1.,s);if(gMt>0.)aoF=mix(aoF,.22+.78*mnT.a*mnT.a,gMt);if(insideF>.5)diffuseColor.rgb*=.5;}`,
      fnormal: `{vec3 wn=gWN;float nk=1.15;vec3 t=normalize(vec3(wn.x+gN.x*nk,wn.y,wn.z-gN.y*nk));if(gMt>0.)t=normalize(mix(t,mtN,gMt));normal=normalize((viewMatrix*vec4(t,0.)).xyz);roughnessFactor=clamp(gR,.05,1.);}` });
    // chunks
    const C = 64, L = []; const NC = SIZE / C, vn = (C + 1) * (C + 1), ed = []; for (let i = 0; i < C; i++) ed.push(i); for (let j = 0; j < C; j++) ed.push(j * 0);
    const ring = []; for (let i = 0; i <= C; i++) ring.push(i); for (let j = 1; j <= C; j++) ring.push(j * (C + 1) + C); for (let i = C - 1; i >= 0; i--) ring.push(C * (C + 1) + i); for (let j = C - 1; j >= 1; j--) ring.push(j * (C + 1)); const RL = ring.length; const idx = []; this.lod = [];
    for (const s of [1, 2, 4, 8, 16]) { const st = idx.length; for (let j = 0; j < C; j += s) for (let i = 0; i < C; i += s) { const a = j * (C + 1) + i, b = a + s, c = a + s * (C + 1), d = c + s; if (((i + j) / s) & 1) idx.push(a, c, b, b, c, d); else idx.push(a, c, d, a, d, b); } for (let r = 0; r < RL; r += s) { const a = ring[r], b = ring[(r + s) % RL], c = vn + r, d = vn + (r + s) % RL; idx.push(a, b, c, b, d, c); } this.lod.push([st, idx.length - st]); }
    const IB = new THREE.BufferAttribute(new Uint16Array(idx), 1); this.chunks = [];
    for (let cj = 0; cj < NC; cj++) for (let ci = 0; ci < NC; ci++) {
      const p = new Float32Array((vn + RL) * 3), nr = new Float32Array((vn + RL) * 3); let lo = 1e9, hi = -1e9; const x0 = ci * C, z0 = cj * C;
      for (let j = 0; j <= C; j++) for (let i = 0; i <= C; i++) { const X = x0 + i, Z = z0 + j, k = (j * (C + 1) + i) * 3, y = H[Z * N + X], l = X > 0 ? H[Z * N + X - 1] : y, r = X < N - 1 ? H[Z * N + X + 1] : y, u = Z > 0 ? H[(Z - 1) * N + X] : y, d = Z < N - 1 ? H[(Z + 1) * N + X] : y; p[k] = X - HALF; p[k + 1] = y; p[k + 2] = Z - HALF; const nx = (l - r) / 2, nz = (u - d) / 2, q = 1 / Math.hypot(nx, 1, nz); nr[k] = nx * q; nr[k + 1] = q; nr[k + 2] = nz * q; lo = Math.min(lo, y); hi = Math.max(hi, y); }
      ring.forEach((v, r) => { const k = (vn + r) * 3; p[k] = p[v * 3]; p[k + 1] = p[v * 3 + 1] - 2.5; p[k + 2] = p[v * 3 + 2]; nr[k] = nr[v * 3]; nr[k + 1] = nr[v * 3 + 1]; nr[k + 2] = nr[v * 3 + 2]; });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nr, 3)); g.setIndex(IB); const c = new THREE.Vector3(x0 + C / 2 - HALF, (lo + hi) / 2, z0 + C / 2 - HALF); g.boundingSphere = new THREE.Sphere(c, Math.hypot(C * .71, (hi - lo) / 2 + 3)); g.boundingBox = new THREE.Box3(new THREE.Vector3(x0 - HALF, lo - 3, z0 - HALF), new THREE.Vector3(x0 + C - HALF, hi, z0 + C - HALF));
      const m = new THREE.Mesh(g, this.mat); m.receiveShadow = true; m.layers.enable(1); m.matrixAutoUpdate = false; m.userData.c = c; this.chunks.push(m); this.group.add(m);
    }
    // country beyond the playable valley, in chunks so that what is behind you is not drawn
    { const n = 640, K = 64, mp = u => { const a = Math.abs(u), s = Math.sign(u); return s * (a < .20 ? a / .20 * 508 : 508 + Math.pow((a - .20) / .80, 1.7) * (MT.S - 548)); }, xs = []; for (let i = 0; i <= n; i++) xs.push(mp(i / n * 2 - 1)); const nm = new Int8Array((K + 1) * (K + 1) * 4); for (let i = 1; i < nm.length; i += 4) nm[i] = 127; const NA = new THREE.BufferAttribute(nm, 4, true); const ix = (cx, cz, all) => { const o = []; for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) { const a = cx * K + i, b = cz * K + j; if (!all && Math.max(Math.abs(xs[a]), Math.abs(xs[a + 1])) < 507 && Math.max(Math.abs(xs[b]), Math.abs(xs[b + 1])) < 507) continue; const k = j * (K + 1) + i; if ((i + j) & 1) o.push(k, k + K + 1, k + 1, k + 1, k + K + 1, k + K + 2); else o.push(k, k + K + 1, k + K + 2, k, k + K + 2, k + 1); } return new THREE.BufferAttribute(new Uint16Array(o), 1); }, full = ix(0, 0, true); this.outer = [];
      for (let cz = 0; cz < n / K; cz++) for (let cx = 0; cx < n / K; cx++) { const x0 = xs[cx * K], x1 = xs[cx * K + K], z0 = xs[cz * K], z1 = xs[cz * K + K], mix = x0 < 508 && x1 > -508 && z0 < 508 && z1 > -508, id = mix ? ix(cx, cz, false) : full; if (!id.count) continue; const p = new Float32Array((K + 1) * (K + 1) * 3); let k = 0; for (let j = 0; j <= K; j++) for (let i = 0; i <= K; i++) { const x = xs[cx * K + i], z = xs[cz * K + j]; p[k++] = x; p[k++] = Math.max(Math.abs(x), Math.abs(z)) < 500 ? -20 : outerHeight(x, z); p[k++] = z; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', NA); g.setIndex(id); g.computeBoundingSphere(); const m = new THREE.Mesh(g, this.mat); m.layers.enable(1); m.receiveShadow = false; m.matrixAutoUpdate = false; this.group.add(m); this.outer.push(m); } }
  }
  update(cam) { for (const m of this.chunks) { const d = Math.hypot(m.userData.c.x - cam.x, m.userData.c.z - cam.z) - 45, l = d < 55 ? 0 : d < 130 ? 1 : d < 260 ? 2 : d < 480 ? 3 : 4; if (m.userData.l !== l) { m.userData.l = l; m.geometry.drawRange.start = this.lod[l][0]; m.geometry.drawRange.count = this.lod[l][1]; } } }
}
export const outerHeight = (x, z) => { const q = Math.max(Math.abs(x), Math.abs(z)); if (q < HALF) return height(x, z); const r = Math.hypot(x, z); if (r > 1000 && MT.h) return mtn(x, z); const e = base(x, z) - 1.2 * (1 - ss(508, 640, q)); return r < 800 || !MT.h ? e : lerp(e, mtn(x, z), ss(800, 1000, r)); };

// Footprints: a texture that wraps around the player
export class Trail {
  constructor(r, terr) { this.r = r; this.S = 48; this.rt = RT(1024, 1024, { type: THREE.UnsignedByteType, format: THREE.RGBAFormat, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping }); this.u = terr.u; terr.u.uTrail.value = this.rt.texture; terr.u.uTrailC.value.z = this.S; this.q = []; this.cx = 1e9; this.cz = 1e9; this.f = 0;
    this.m = pass('uniform vec4 uP;uniform vec3 uK;void main(){vec2 d=fract(vUv-uP.xy+.5)-.5;d*=uK.x;d=vec2(d.x*uP.z-d.y*uP.w,d.x*uP.w+d.y*uP.z);d/=uK.yz;float l=length(d);float v=smoothstep(1.,.55,l);o=vec4(v,0.,0.,v);}', { uP: { value: new THREE.Vector4() }, uK: { value: new THREE.Vector3() } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.MaxEquation, transparent: true });
    this.fade = pass('uniform float uA;void main(){o=vec4(uA,0.,0.,0.);}', { uA: { value: .004 } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.ReverseSubtractEquation, transparent: true });
    const o = r.getClearColor(new THREE.Color()), a = r.getClearAlpha(); r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(); r.setClearColor(o, a); }
  stamp(x, z, a, w, l) { this.q.push([x, z, a, w, l]); }
  update(x, z, dt, snowing) {
    const r = this.r, S = this.S, n = 1024, ac = r.autoClear; r.autoClear = false; this.u.uTrailC.value.set(x, z, S);
    const strip = (o, c, ax) => { const A = Math.floor((o + S * .5) / S * n), B = Math.floor((c + S * .5) / S * n); if (Math.abs(B - A) > n * .5) return 1; if (A === B) return 0; const f = Math.min(A, B) - 4, k = Math.abs(B - A) + 8; const m = ((f % n) + n) % n; const sc = (s, l) => { this.rt.scissorTest = true; ax ? this.rt.scissor.set(0, s, n, l) : this.rt.scissor.set(s, 0, l, n); r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(true, false, false); }; sc(m, Math.min(k, n - m)); if (m + k > n) sc(0, m + k - n); this.rt.scissorTest = false; return 0; };
    if (this.cx < 1e8) { if (strip(this.cx, x, 0) | strip(this.cz, z, 1)) { r.setRenderTarget(this.rt); r.setClearColor(0, 0); r.clear(); } } this.cx = x; this.cz = z;
    for (const [a, b, c, w, l] of this.q) { const u = this.m.uniforms; u.uP.value.set((a / S % 1 + 1) % 1, (b / S % 1 + 1) % 1, Math.cos(c), Math.sin(c)); u.uK.value.set(S, w, l); blit(r, this.m, this.rt); } this.q.length = 0;
    this.f += dt; const T = snowing ? .25 : 1.2; if (this.f > T) { this.f = 0; blit(r, this.fade, this.rt); } r.autoClear = ac;
  }
}

// ---------------------------------------------------------------- water
const WATER = `precision highp float;precision highp sampler2D;
${COMMON.replace(/uniform/g, 'uniform')}
uniform sampler2D uN,uRefl,uH;uniform float uHasR,uTimeW,uRain;uniform vec4 uHoles[4],uRip[10];uniform mat4 uRM;varying vec3 vP;varying vec3 vF;
float hgt(vec2 p){vec2 f=clamp(p+512.,vec2(0.),vec2(1023.99));ivec2 i=ivec2(f);f=fract(f);return mix(mix(texelFetch(uH,i,0).r,texelFetch(uH,i+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,i+ivec2(0,1),0).r,texelFetch(uH,i+ivec2(1,1),0).r,f.x),f.y);}`;
export class Water {
  constructor(tex, terr, r) {
    this.group = new THREE.Group(); this.r = r; this.rt = null; this.vis = false;
    const u = { ...U, uN: { value: tex.waterN }, uRefl: { value: null }, uH: { value: terr.hT }, uHasR: { value: 0 }, uTimeW: U.uTime, uRain: { value: 0 }, uRM: { value: new THREE.Matrix4() }, uHoles: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, 0, 0)) }, uRip: { value: [...Array(10)].map(() => new THREE.Vector4(0, 0, 99, 0)) } }; this.u = u; this.ri = 0;
    const vs = COMMON + 'varying vec3 vP;varying vec3 vF;attribute vec3 aF;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vF=aF;gl_Position=projectionMatrix*viewMatrix*w;}';
    const mk = creek => new THREE.ShaderMaterial({ uniforms: u, vertexShader: vs, transparent: true, depthWrite: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, defines: creek ? { CREEK: 1 } : {}, fragmentShader: WATER + `
void main(){float D=distance(vP,cameraPosition);vec3 V=normalize(cameraPosition-vP);float dep=max(vP.y-hgt(vP.xz),0.);float t=uTimeW;vec3 nn;float foam=0.;vec2 wsh=vec2(sin(t*.31),cos(t*.27))*.6;
#ifdef CREEK
 vec2 f=vF.xy*(.55+.9*vF.z);vec2 p=vP.xz*.42;float a=fract(t*.45),b=fract(t*.45+.5);vec3 n1=texture2D(uN,p-f*a*.9).rgb,n2=texture2D(uN,p-f*b*.9+.37).rgb;float m=abs(a*2.-1.);nn=mix(n1,n2,m);vec3 q=mix(texture2D(uN,p*3.1-f*a*2.4).rgb,texture2D(uN,p*3.1-f*b*2.4+.6).rgb,m);vec2 g=(nn.xy-.5)*.55*(.5+vF.z*1.6)+(q.xy-.5)*.42*(.4+vF.z);
 foam=smoothstep(.55,.74,q.b*.55+nn.b*.45+vF.z*.40-.04+.10*(1.-smoothstep(.0,.12,dep)))*(.45+.55*smoothstep(.12,.5,vF.z));
#else
 float w=.35+uWind.z*.9;vec2 wd=uWind.xy;vec3 a=texture2D(uN,vP.xz*.055+wd*t*.012).rgb,b=texture2D(uN,vP.xz*.021-wd.yx*t*.006+.3).rgb,c3=texture2D(uN,vP.xz*.23+wd*t*.045).rgb;float gu=smoothstep(.35,.65,texture2D(uNoise,vP.xz*.004-wd*t*.004).r+.12*uWind.z);vec2 g=((a.xy-.5)*.30+(b.xy-.5)*.16+(c3.xy-.5)*.26*gu)*w;
#endif
 if(D<60.){for(int i=0;i<10;i++){if(uRip[i].z>7.)continue;vec2 dd=vP.xz-uRip[i].xy;float l=length(dd),a=uRip[i].z,w=l-a*.85;if(abs(w)>1.1||l>a*.85+.6)continue;g+=dd/max(l,.02)*sin(w*21.)*exp(-w*w*9.)*uRip[i].w*exp(-a*.62)*smoothstep(.0,.12,l+a*.2);}}
 if(uRain>0.&&D<45.){vec2 rp=vP.xz*2.2;vec2 ci=floor(rp);vec2 o=fract(sin(vec2(dot(ci,vec2(12.9,78.2)),dot(ci,vec2(39.3,11.1))))*43758.5);float ph=fract(t*1.3+o.x*7.);vec2 dd=fract(rp)-.25-o*.5;float l=length(dd);g+=normalize(dd+1e-4)*sin((l-ph*.45)*38.)*exp(-abs(l-ph*.45)*16.)*(1.-ph)*uRain*.5*(1.-D/45.);}
 g*=1.-smoothstep(80.,420.,D)*.55;vec3 n=normalize(vec3(-g.x,1.,-g.y));float nv=max(dot(n,V),.02);
#ifdef CREEK
 float F=.05+.95*pow(1.-nv,3.6);dep*=1.9;
#else
 float F=.02+.98*pow(1.-nv,5.);
#endif
 vec3 R=reflect(-V,n);R.y=abs(R.y);
 vec3 sk=texture2D(uSky,skyUV(R)).rgb;vec3 wood=vec3(.020,.030,.016)*dot(texture2D(uSky,vec2(.5,.9)).rgb,vec3(.6))*2.;vec3 rf;
#ifdef CREEK
 float cn=texture2D(uCanopy,vP.xz/1024.+.5).r;rf=mix(wood*1.6,sk*1.15,smoothstep(.02+cn*.22,.34+cn*.30,R.y));
#else
 rf=mix(wood,sk,smoothstep(.0,.16,R.y));if(uHasR>0.){vec4 rs=uRM*vec4(vP,1.);vec2 s=rs.xy/rs.w;vec2 so=g*vec2(.30,.75)*clamp(14./D+.22,0.,1.);so.y=mix(so.y,-abs(so.y),smoothstep(22.,70.,D));s+=so;s=clamp(s,.002,.998);rf=texture2D(uRefl,s).rgb;float rm=max(rf.r,max(rf.g,rf.b));if(rm>2.2)rf*=(2.2+(rm-2.2)*.10)/rm;}
#endif
 float sh=cloudShade(vP);vec3 am=texture2D(uSky,vec2(.5,.93)).rgb;float sl=max(dot(R,uLightDir),0.),lg=log2(max(D,2.)),lf=floor(lg);vec2 sq=vP.xz+wsh;float s1=texture2D(uNoise,sq*.55*exp2(-lf+3.)+t*vec2(.050,.034)).b,s3=texture2D(uNoise,sq*.55*exp2(-lf+2.)+t*vec2(.050,.034)).b;float spk=smoothstep(.56,.80,mix(s1,s3,lg-lf))*smoothstep(4.,15.,D);float gl=pow(sl,1100.)*34.+pow(sl,170.)*(.10+2.1*spk*spk)+pow(sl,38.)*.42*spk*spk*spk;vec3 T=exp(-dep*vec3(1.05,.42,.36)*1.15);float ta=dot(T,vec3(.4,.35,.25));vec3 sc=vec3(.012,.036,.034)*(am*2.2+uSunCol*.16*sh)*1.2;
 vec3 c=F*rf+(1.-F)*sc*(1.-T)+uSunCol*gl*sh*F*6.;float al=F+(1.-F)*(1.-ta);{float sf=smoothstep(0.,.13,dep);al*=sf;c*=sf;}
 vec3 lit=am*1.05+uSunCol*.30*max(uLightDir.y,0.)*sh;if(foam>0.){float k=foam*.62;c=mix(c,lit*.72,k);al=mix(al,1.,k);}
#ifndef CREEK
 float edge=smoothstep(.0,.03,dep)*(1.-smoothstep(.03,.12,dep+.03*sin(t*.9+vP.x*.6+vP.z*.4)))*.20*(1.-smoothstep(12.,60.,D));c=mix(c,lit*.45,edge);
#endif
 float ice=uSnow.w;float nl=max(0.,log2(D*.035));if(ice>0.){vec4 nz=textureLod(uNoise,vP.xz*.035,nl);
#ifdef CREEK
  float k=smoothstep(0.,.10,ice*.62-dep*.9-nz.r*.35-vF.z*.35+.10);
#else
  float k=smoothstep(0.,.09,ice*1.75-dep*.14-nz.r*.45);for(int i=0;i<4;i++){if(uHoles[i].w>0.)k*=smoothstep(uHoles[i].z*.92,uHoles[i].z,distance(vP.xz,uHoles[i].xy)+nz.g*.05);}
#endif
  if(k>0.){vec4 n2=textureLod(uNoise,vP.xz*.19,nl);float cr=smoothstep(.012,.0,abs(textureLod(uNoise,vP.xz*.011,nl).r-.5))*.7+smoothstep(.010,.0,abs(textureLod(uNoise,vP.zx*.017+.4,nl).g-.5))*.5;float sn=smoothstep(.30,.55,uSnow.x*.75+nz.r*.35+n2.g*.18-.20);vec3 ic=mix(vec3(.10,.19,.22),vec3(.30,.40,.44),n2.r*.7+nz.b*.3)+cr*.30;vec3 sno=vec3(.84,.87,.91);vec3 L=am*1.15+uSunCol*.318*max(uLightDir.y+.0,0.)*sh;vec3 cc=mix(ic*L+F*mix(sk,rf,.5)*.65,sno*L,sn);c=mix(c,cc,k);al=mix(al,1.,k);}}
 c=fogIt(c/max(al,.001),vP)*al;gl_FragColor=vec4(min(c,vec3(60.)),al);}` });
    { const g = new THREE.CircleGeometry(178, 64); g.rotateX(-Math.PI / 2); g.setAttribute('aF', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)); const m = new THREE.Mesh(g, mk(false)); m.position.set(LAKE.x, LAKE.y, LAKE.z); m.renderOrder = 5; this.lake = m; this.group.add(m); }
    { const p = [], f = [], ix = [], n = cr.x.length, W = 5; for (let i = 0; i < n; i++) { const a = Math.max(0, i - 2), b = Math.min(n - 1, i + 2); let dx = cr.x[b] - cr.x[a], dz = cr.z[b] - cr.z[a]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const sl = clamp((cr.y[a] - cr.y[b]) / l * 9); for (let j = 0; j < W; j++) { const s = (j / (W - 1) * 2 - 1) * (cr.w[i] + 1.1); p.push(cr.x[i] - dz * s, cr.y[i], cr.z[i] + dx * s); f.push(dx, dz, .12 + sl * .88); } } for (let i = 0; i < n - 1; i++) for (let j = 0; j < W - 1; j++) { const a = i * W + j; ix.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('aF', new THREE.Float32BufferAttribute(f, 3)); g.setIndex(ix); const m = new THREE.Mesh(g, mk(true)); m.material.side = THREE.DoubleSide; m.renderOrder = 6; this.creek = m; this.group.add(m); }
    this.cam = new THREE.PerspectiveCamera(); this.cam.layers.set(1); this.sph = new THREE.Sphere(new THREE.Vector3(LAKE.x, 0, LAKE.z), 135); this.fr = new THREE.Frustum(); this.pm = new THREE.Matrix4();
  }
  ripple(x, z, amp = .5) { const v = this.u.uRip.value[this.ri]; this.ri = (this.ri + 1) % 10; v.set(x, z, 0, amp); }
  tick(dt) { for (const v of this.u.uRip.value) if (v.z < 90) v.z += dt; }
  resize(w, h) { this.rt?.dispose(); this.rt = RT(w, h, { depthBuffer: true }); this.u.uRefl.value = this.rt.texture; }
  reflect(scene, cam) {
    this.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.fr.setFromProjectionMatrix(this.pm); const on = this.enabled !== false && this.rt && this.fr.intersectsSphere(this.sph) && cam.position.y > LAKE.y + .05 && U.uSnow.value.w < .7; this.u.uHasR.value = on ? 1 : 0; if (!on) return;
    const c = this.cam, y = LAKE.y; c.fov = cam.fov; c.aspect = cam.aspect; c.near = cam.near; c.far = cam.far; const e = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), up = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion); c.position.set(cam.position.x, 2 * y - cam.position.y, cam.position.z); c.up.set(up.x, -up.y, up.z); c.lookAt(c.position.x + e.x, c.position.y - e.y, c.position.z + e.z); c.updateMatrixWorld(); c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.updateProjectionMatrix();
    this.u.uRM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    // oblique near plane at the water surface
    const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -y + .02).applyMatrix4(c.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), pr = c.projectionMatrix, q = new THREE.Vector4(); q.x = (Math.sign(cp.x) + pr.elements[8]) / pr.elements[0]; q.y = (Math.sign(cp.y) + pr.elements[9]) / pr.elements[5]; q.z = -1; q.w = (1 + pr.elements[10]) / pr.elements[14]; cp.multiplyScalar(2 / cp.dot(q)); pr.elements[2] = cp.x; pr.elements[6] = cp.y; pr.elements[10] = cp.z + 1; pr.elements[14] = cp.w;
    const v = this.group.visible; this.group.visible = false; this.r.setRenderTarget(this.rt); this.r.clear(); this.r.render(scene, c); this.group.visible = v;
  }
}
