// The land: a height field worked out from the game's tile map, painted with photographed ground. Produced by Jack Orville Rose Jr.
import { THREE, U, NOISE, AIR, enroll, stack, base, clamp, lerp, ss, vn, fbm, h2, floor, min, max, abs, sqrt, exp, hypot, sin, cos, PI, TAU, col } from './env.js';
export const N = 200, F = 2, M = N * F + 1; // tiles, samples per tile, samples per side
export const LAYERS = ['sand', 'dune', 'grass', 'turf', 'litter', 'needles', 'mud', 'moss', 'rockg', 'rockt', 'strata', 'snow', 'soil', 'gravel', 'ash', 'salt'], LI = Object.fromEntries(LAYERS.map((k, i) => [k, i]));
export const H = new Float32Array(M * M), W1 = new Uint8Array(N * F * N * F * 4), W2 = new Uint8Array(N * F * N * F * 4), EX = new Uint8Array(N * F * N * F * 4);
const hgt = new Uint16Array(M * M * 4);
const dt = (a, w, h, f) => { const t = new THREE.DataTexture(a, w, h, THREE.RGBAFormat, f || THREE.UnsignedByteType); t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t; };
export const texW1 = dt(W1, N * F, N * F), texW2 = dt(W2, N * F, N * F), texEX = dt(EX, N * F, N * F), texH = dt(hgt, M, M, THREE.HalfFloatType);
U.uExt.value = texEX; U.uHgt.value = texH; U.uWS.value = N;
export const TU = { uA: { value: null }, uN: { value: null }, uW1: { value: texW1 }, uW2: { value: texW2 }, uLa: { value: new Float32Array(9) }, uLb: { value: new Float32Array(9) }, uLs: { value: new Float32Array(9).fill(.3) }, uLt: { value: Array.from({ length: 9 }, () => new THREE.Vector3(1, 1, 1)) }, uCliff: { value: 9 }, uCliffT: { value: new THREE.Vector3(1, 1, 1) }, uCliffS: { value: .12 }, uWin: { value: 0 }, uAir: { value: 1 }, uDet: { value: 1 } };

let T = null, th = {}, sd = 1, E = new Float32Array(N * N), D7 = new Float32Array(N * N), DW = new Float32Array(N * N), pads = [];
const at = (x, y) => T[clamp(y, 0, N - 1) * N + clamp(x, 0, N - 1)];
function dist(mask, cap) { const d = new Float32Array(N * N); for (let i = 0; i < d.length; i++) d[i] = mask[i] ? cap : 0; const S = 1.414; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; if (!d[i]) continue; let v = d[i]; if (x) v = min(v, d[i - 1] + 1); if (y) { v = min(v, d[i - N] + 1); if (x) v = min(v, d[i - N - 1] + S); if (x < N - 1) v = min(v, d[i - N + 1] + S); } d[i] = v; } for (let y = N - 1; y >= 0; y--) for (let x = N - 1; x >= 0; x--) { const i = y * N + x; if (!d[i]) continue; let v = d[i]; if (x < N - 1) v = min(v, d[i + 1] + 1); if (y < N - 1) { v = min(v, d[i + N] + 1); if (x < N - 1) v = min(v, d[i + N + 1] + S); if (x) v = min(v, d[i + N - 1] + S); } d[i] = v; } return d; }
/* which snow is a mountain top, and which ice lies in a crater */
function region8() { const hi = new Uint8Array(N * N), seen = new Uint8Array(N * N); for (let s = 0; s < N * N; s++) { if (T[s] !== 8 || seen[s]) continue; const q = [s], r = []; seen[s] = 1; let up = 0, lo = 0, wt = 0; while (q.length) { const i = q.pop(); r.push(i); const x = i % N, y = (i / N) | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= N || Y >= N) continue; const j = Y * N + X, t = T[j]; if (t === 8) { if (!seen[j]) { seen[j] = 1; q.push(j); } } else if (t === 7) up++; else if (t <= 1) wt++; else lo++; } } const v = up > (lo + wt) * 1.3 && r.length < 9000 ? 1 : 0; if (v) for (const i of r) hi[i] = 1; } return hi; }
function blur(a, n) { let s = a, d = new Float32Array(N * N); for (let k = 0; k < n; k++) { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = 0, w = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const X = clamp(x + i, 0, N - 1), Y = clamp(y + j, 0, N - 1), g = (2 - abs(i)) * (2 - abs(j)); v += s[Y * N + X] * g; w += g; } d[y * N + x] = v / w; } [s, d] = [d, s === a ? new Float32Array(N * N) : s]; } return s; }
let craters = [], cells = null; const NOC = [];
function coarse() {
  const off = th.world === 'moon' || th.world === 'mars', hi = region8(), m = new Uint8Array(N * N), wm = new Uint8Array(N * N), lowm = new Uint8Array(N * N); for (let i = 0; i < N * N; i++) { m[i] = T[i] === 7 || hi[i] ? 1 : 0; wm[i] = off ? (T[i] === 0 ? 0 : 1) : T[i] > 1 ? 1 : 0; lowm[i] = T[i] === 5 || T[i] === 1 || (T[i] === 8 && !hi[i]) ? 1 : 0; }
  D7 = dist(m, 40); DW = dist(wm, 12); const DL = off ? dist(lowm, 14) : null, DB = off ? null : dist(wm.map(v => 1 - v), 9), e = new Float32Array(N * N), mesa = th.mesa || 0, mh = th.mh || 1;
  for (let i = 0; i < N * N; i++) { const t = T[i]; let v;
    if (off) { v = t === 0 ? -9 : t === 1 ? -.9 - min(4.2, DL[i] * .42) : t === 5 ? -.35 - min(4.2, DL[i] * .42) : t === 8 && !hi[i] ? -.6 - min(4.2, DL[i] * .42) : m[i] ? .8 + min(15, D7[i] * .95) * mh : .25; }
    else if (t === 0) v = -1.4 - min(4, DB[i] * .7); else if (t === 1) v = -.52; else if (m[i]) { const d = D7[i]; v = mesa ? 1.0 + 6.2 * ss(.6, 2.6, d) + 4.6 * ss(4.6, 6.4, d) + 3.4 * ss(9.5, 11.5, d) + d * .05 : 1.1 + min(22, d * .82 + max(0, d - 6) * .35) * mh; }
    else v = [0, 0, .34, .85, .85, 1.0, .2, 1, .95][t] + (t === 6 ? 0 : min(1.4, DW[i] * .11)); e[i] = v; }
  E = blur(e, off ? 3 : mesa ? 1 : 2); if (!off) for (let i = 0; i < N * N; i++) if (T[i] <= 1) E[i] = min(E[i], T[i] ? -.3 : -.95); else if (!m[i]) E[i] = max(E[i], .14);
  craters = []; if (off) for (let k = 0; k < 520; k++) { const r = .5 + 5.2 * Math.pow(h2(k, sd, 61), 4.2); craters.push([h2(k, sd, 62) * N, h2(k, sd, 63) * N, r]); }
  cells = Array.from({ length: 1024 }, () => []); for (const c of craters) { const R = c[2] * 2.4, f = v => clamp(floor(v / 8) + 3, 0, 31); for (let j = f(c[1] - R); j <= f(c[1] + R); j++) for (let i = f(c[0] - R); i <= f(c[0] + R); i++) cells[j * 32 + i].push(c); }
}
const cub = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
function field(A, x, y) { const X = floor(x), Y = floor(y), f = x - X, g = y - Y, q = (i, j) => A[clamp(j, 0, N - 1) * N + clamp(i, 0, N - 1)], r = j => cub(q(X - 1, j), q(X, j), q(X + 1, j), q(X + 2, j), f); return cub(r(Y - 1), r(Y), r(Y + 1), r(Y + 2), g); }
const lin = (A, x, y) => { const X = floor(x), Y = floor(y), f = x - X, g = y - Y, q = (i, j) => A[clamp(j, 0, N - 1) * N + clamp(i, 0, N - 1)]; return lerp(lerp(q(X, Y), q(X + 1, Y), f), lerp(q(X, Y + 1), q(X + 1, Y + 1), f), g); };
/* height at any point, before pads */
function raw(x, y) {
  const u = x - .5, v = y - .5; let h = field(E, u, v); const w = lin(DW, u, v), m = lin(D7, u, v), land = ss(.6, 5, w), off = th.world === 'moon' || th.world === 'mars', t = at(floor(clamp(x, 0, N - .01)), floor(clamp(y, 0, N - .01)));
  if (off) { h += (fbm(x * .06, y * .06, sd, 4) - .5) * 2.2 + (fbm(x * .45, y * .45, sd + 9, 3) - .5) * .32 + (m > 0 ? (abs(fbm(x * .14, y * .14, sd + 4, 4) - .5) * -5 + 1.4) * ss(.5, 4, m) : 0); if (th.world === 'mars' && m < 1) { const q = x * .9 + y * .35 + fbm(x * .1, y * .1, sd + 5, 3) * 7, k = ss(.52, .7, fbm(x * .03, y * .03, sd + 8, 2)); h += (1 - abs(sin(q * .55))) * .55 * k; }
    const ci = floor(x / 8) + 3, cj = floor(y / 8) + 3; for (const c of cells && ci >= 0 && cj >= 0 && ci < 32 && cj < 32 ? cells[cj * 32 + ci] : NOC) { const d = hypot(x - c[0], y - c[1]) / c[2]; if (d < 2.4) h += c[2] * (d < 1 ? -.30 + .42 * d * d * d : .12 * exp(-(d - 1) * 3.2)); } return h; }
  if (h > -.35 && land > 0) { h += (fbm(x * .055, y * .055, sd, 3) - .45) * 2.1 * land * (t === 6 ? .12 : 1) + (fbm(x * .4, y * .4, sd + 3, 3) - .5) * .28 * land; }
  if (m > .2 && !th.mesa) { const k = ss(.4, 5, m); h += (.5 - abs(fbm(x * .12, y * .12, sd + 4, 4) - .5) * 2.4) * 3.4 * k * (th.mh || 1) + (.5 - abs(vn(x * .5, y * .5, sd + 6) - .5) * 2) * .55 * k; } else if (m > .2) h += (fbm(x * .5, y * .5, sd + 4, 3) - .5) * .7;
  if (t === 3 && land > 0) { const a = x * .32 + y * .8 + fbm(x * .07, y * .07, sd + 11, 2) * 9, k = land * (th.dunes ?? .5); h += (1 - abs(sin(a * .22))) ** 1.6 * 1.7 * k + sin(a * 2.6 + vn(x, y, 3)) * .02; }
  if (h < 0) h += (fbm(x * .5, y * .5, sd + 21, 3) - .5) * .35 * ss(0, -.5, h); return h;
}
export function setPads(p) { pads = p; }
function height(x, y) { let h = raw(x, y); for (const p of pads) { const dx = max(p.x - x, 0, x - p.x - p.w), dy = max(p.y - y, 0, y - p.y - p.h), d = hypot(dx, dy); if (d < 2.6) h = lerp(p.v, h, ss(.35, 2.6, d)); } return h; }
export const rawH = raw;
function fill(x0, y0, x1, y1) { const toH = THREE.DataUtils.toHalfFloat; for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) H[j * M + i] = height(i / F, j / F); for (let j = max(0, y0 - 1); j <= min(M - 1, y1 + 1); j++) for (let i = max(0, x0 - 1); i <= min(M - 1, x1 + 1); i++) { const k = j * M + i, a = H[j * M + max(0, i - 1)], b = H[j * M + min(M - 1, i + 1)], c = H[max(0, j - 1) * M + i], d = H[min(M - 1, j + 1) * M + i]; let nx = (a - b) * F / 2, nz = (c - d) * F / 2; const l = 1 / sqrt(nx * nx + 1 + nz * nz); hgt[k * 4] = toH(H[k]); hgt[k * 4 + 1] = toH(nx * l); hgt[k * 4 + 2] = toH(l); hgt[k * 4 + 3] = toH(nz * l); } }
export function hAt(x, y) { const u = clamp(x, 0, N - .001) * F, v = clamp(y, 0, N - .001) * F, X = floor(u), Y = floor(v), f = u - X, g = v - Y, k = Y * M + X; return f + g < 1 ? H[k] + (H[k + 1] - H[k]) * f + (H[k + M] - H[k]) * g : H[k + M + 1] + (H[k + M] - H[k + M + 1]) * (1 - f) + (H[k + 1] - H[k + M + 1]) * (1 - g); }
export function slopeAt(x, y) { const e = .6, a = (hAt(x - e, y) - hAt(x + e, y)) / (2 * e), b = (hAt(x, y - e) - hAt(x, y + e)) / (2 * e); return hypot(a, b); }
/* smooth biome weights: a warped lookup, then a small blur, so borders wander like real ones */
function paint(x0, y0, x1, y1, soil, burnt) {
  const S = N * F, wx = i => (vn(i * .11, 3.7, 5) - .5), o = th.world === 'moon' || th.world === 'mars'; const rad = 1;
  for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) { const a = [0, 0, 0, 0, 0, 0, 0, 0, 0]; for (let q = -rad; q <= rad; q++) for (let p = -rad; p <= rad; p++) { const x = (i + p + .5) / F, y = (j + q + .5) / F, nx = (fbm(x * .55, y * .55, 71, 3) - .5) * 1.9, ny = (fbm(x * .55, y * .55, 93, 3) - .5) * 1.9; let t = at(floor(x), floor(y)); const t2 = at(floor(x + nx), floor(y + ny)); if (t > 1 && t2 > 1 || o) t = t2; else if (t > 1 && t2 <= 1) t = 2; a[t] += (2 - abs(p)) * (2 - abs(q)); }
    const k = (j * S + i) * 4, z = 255 / 16; W1[k] = (a[0] + a[1]) * z; W1[k + 1] = a[2] * z; W1[k + 2] = a[3] * z; W1[k + 3] = a[4] * z; W2[k] = a[5] * z; W2[k + 1] = a[6] * z; W2[k + 2] = a[7] * z; W2[k + 3] = a[8] * z;
    const tx = floor(i / F), ty = floor(j / F), n = ty * N + tx; EX[k] = soil && soil[n] ? 255 : 0; EX[k + 1] = burnt && burnt[n] ? 255 : 0; }
}
/* how much sky the trees overhead hide */
export function canopyAt(x, z) { const S = N * F; let v = 0; for (const [a, b] of [[0, 0], [1.6, 0], [-1.6, 0], [0, 1.6], [0, -1.6]]) { const i = clamp(floor((x + a) * F), 0, S - 1), j = clamp(floor((z + b) * F), 0, S - 1); v += EX[(j * S + i) * 4 + 3]; } return v / 1275; }
export function canopyMap(trees) { const S = N * F, a = new Float32Array(S * S); for (const [x, y, r, k] of trees) { const R = r * F, cx = x * F, cy = y * F; for (let j = max(0, floor(cy - R)); j <= min(S - 1, cy + R); j++) for (let i = max(0, floor(cx - R)); i <= min(S - 1, cx + R); i++) { const d = hypot(i + .5 - cx, j + .5 - cy) / R; if (d < 1) { const q = j * S + i; a[q] = 1 - (1 - a[q]) * (1 - k * (1 - d * d)); } } } for (let i = 0; i < S * S; i++) EX[i * 4 + 3] = min(255, a[i] * 255); texEX.needsUpdate = true; }

/* ---------- material ---------- */
const PARS = `uniform highp sampler2DArray uA,uN;uniform sampler2D uW1,uW2;uniform float uLa[9],uLb[9],uLs[9],uCliff,uCliffS,uWin,uAir,uDet;uniform vec3 uLt[9],uCliffT;
struct Gr{vec3 c;vec2 n;float h;};
Gr smp(vec2 u,float l,vec2 dx,vec2 dy){vec4 a=textureGrad(uA,vec3(u,l),dx,dy),b=textureGrad(uN,vec3(u,l),dx,dy);Gr g;g.c=a.rgb;g.n=b.rg*2.-1.;g.h=b.b;return g;}
vec2 gPx,gPy;vec3 gWx,gWy;
Gr lay(vec2 p,float l,float s,float far){vec2 u=p*s;Gr a=smp(u,l,gPx*s,gPy*s);mat2 R=mat2(.8,-.6,.6,.8);vec2 v=R*p*s*.37+.31;Gr b=smp(v,l,R*gPx*s*.37,R*gPy*s*.37);float k=mix(.28,.72,far);a.c=mix(a.c,b.c,k);a.n=a.n*(1.-k*.6)+b.n*k*.7;a.h=mix(a.h,b.h,k*.6);return a;}
Gr mixG(Gr a,Gr b,float t){float d=.22,A=a.h+(1.-t),B=b.h+t,m=max(A,B)-d,x=max(A-m,0.),y=max(B-m,0.),s=y/(x+y);Gr g;g.c=mix(a.c,b.c,s);g.n=mix(a.n,b.n,s);g.h=mix(a.h,b.h,s);return g;}
Gr biome(int i,vec2 p,float far,float mac){float t=smoothstep(.36,.64,mac+(texture(uNz,p*.043).g-.5)*.35);Gr a=lay(p,uLa[i],uLs[i],far);if(uLa[i]!=uLb[i]){Gr b=lay(p,uLb[i],uLs[i]*.9,far);a=mixG(a,b,t);}a.c*=uLt[i];return a;}
`;
const FRAG = f => f.replace('#include <map_fragment>', `
  vec2 P=gW.xz,q=P/uWS;gPx=dFdx(P);gPy=dFdy(P);gWx=dFdx(gW);gWy=dFdy(gW);float dst=length(gW-uEye),far=smoothstep(8.,70.,dst);vec4 w1=texture(uW1,q),w2=texture(uW2,q),ex=texture(uExt,q);if(any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.))))ex=vec4(0.);
  float mac=texture(uNz,P*.0113+.2).r,mac2=texture(uNz,P*.0021).r;
  float ws[9];ws[0]=0.;ws[1]=w1.r;ws[2]=w1.g;ws[3]=w1.b;ws[4]=w1.a;ws[5]=w2.r;ws[6]=w2.g;ws[7]=w2.b;ws[8]=w2.a;
  if(uWin>0.){float k=uWin*(ws[4]+ws[5]*.8+ws[6]*.35);k*=smoothstep(.25,.6,mac+ws[4]*.25+uWin*.2);ws[8]+=k;ws[4]*=1.-uWin*.85;ws[5]*=1.-uWin*.7;}
  int i0=1,i1=1;float b0=-1.,b1=-1.;for(int i=1;i<9;i++){if(ws[i]>b0){b1=b0;i1=i0;b0=ws[i];i0=i;}else if(ws[i]>b1){b1=ws[i];i1=i;}}
  Gr g=biome(i0,P,far,mac);if(b1>.02){Gr g2=biome(i1,P,far,mac);g=mixG(g,g2,b1/(b0+b1));}
  vec3 wn=normalize((uCamW*vec4(normalize(vNormal),0.)).xyz);float sl=1.-wn.y;
  float cl=smoothstep(.17,.34,sl+(g.h-.5)*.12+(mac-.5)*.12)*(1.-ws[2]*.8)*(1.-ws[1]);
  vec3 cn=vec3(0.);if(cl>.01){vec2 ux=gW.zy*uCliffS,uz=gW.xy*uCliffS;float bx=smoothstep(.35,.65,abs(wn.x)/(abs(wn.x)+abs(wn.z)+1e-4));vec2 ax=gWx.zy*uCliffS,ay=gWy.zy*uCliffS,bx1=gWx.xy*uCliffS,by1=gWy.xy*uCliffS;Gr a=smp(ux,uCliff,ax,ay),b=smp(uz,uCliff,bx1,by1);vec2 ux2=ux*3.7,uz2=uz*3.7;Gr a2=smp(ux2,uCliff,ax*3.7,ay*3.7),b2=smp(uz2,uCliff,bx1*3.7,by1*3.7);vec3 cc=mix(b.c*mix(.75,1.3,b2.h),a.c*mix(.75,1.3,a2.h),bx)*uCliffT;float ch=mix(b.h,a.h,bx);vec2 nn=mix(b.n+b2.n*.6,a.n+a2.n*.6,bx);cn=mix(vec3(nn.x,nn.y,0.),vec3(0.,nn.y,nn.x),bx);float t=clamp(cl*1.6-.3+(ch-g.h)*.5,0.,1.);cl=t;g.c=mix(g.c,cc,t);g.n*=1.-t;g.h=mix(g.h,ch,t);}
  float ro=.93,wetB=0.;
  if(ex.r>.02){vec2 u=P*.42;Gr s=smp(u,12.,gPx*.42,gPy*.42);float fr=abs(fract(P.y*2.)-.5)*2.;s.c*=mix(.55,1.08,fr);s.n+=vec2(0.,(fract(P.y*2.)-.5)*-1.5);s.h=fr;g=mixG(g,s,smoothstep(.2,.8,ex.r));}
  if(ex.g>.02){vec2 u=P*.3;Gr s=smp(u,14.,gPx*.3,gPy*.3);g=mixG(g,s,smoothstep(.2,.8,ex.g));}
  if(uAir>.5){float sh=smoothstep(.42,.02,gW.y+(g.h-.5)*.12);wetB=sh*(1.-ws[8]);g.c*=mix(1.,.5,wetB);ro=mix(ro,.38,wetB*smoothstep(-.02,.1,gW.y));
    if(gW.y<0.){float d=-gW.y;g.c*=exp(-d*vec3(.5,.22,.18));vec2 c1=P*.33+vec2(uT*.045,uT*.03),c2=P*.31-vec2(uT*.035,-uT*.04)+.4;float ca=min(texture(uNz,c1).g,texture(uNz,c2).g);g.c*=1.+pow(ca,3.)*2.2*exp(-d*.7)*step(.01,uSunD.y)*gCS;}
    float pud=uWet*smoothstep(.56,.7,texture(uNz,P*.05).r+(.5-g.h)*.25)*smoothstep(.06,.02,sl)*(1.-ws[8]);ro=mix(ro,.06,pud);g.n*=1.-pud*.95;g.c*=1.-pud*.45;}
  g.c*=mix(.80,1.2,mac)*mix(.86,1.14,mac2);g.c*=mix(.72,1.12,smoothstep(0.,.75,g.h));
  g.c*=1.-ex.a*.18;
  diffuseColor.rgb=g.c;float gRo=mix(ro,ro*.96,g.h);`)
  .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRo;')
  .replace('#include <normal_fragment_maps>', `{vec3 n=wn;vec3 tx=normalize(vec3(n.y,-n.x,0.)),tz=normalize(vec3(0.,-n.z,n.y));float ns=mix(1.25,.7,far)*uDet;n=normalize(n+tx*g.n.x*ns-tz*g.n.y*ns+cn*vec3(1.,1.,1.)*cl*1.1);normal=normalize((viewMatrix*vec4(n,0.)).xyz);gAO*=mix(1.,smoothstep(-.25,.7,g.h)*.45+.55,.8);}`);
export const mat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
enroll(mat, { k: 'terrain', uniforms: TU, pars: PARS, frag: FRAG, spec: 1 });
export async function loadGround(size, onp) { const u = k => LAYERS.map(n => base.url + 'a/g/' + n + k + '.webp'); const [a, n] = await Promise.all([stack(u('_c'), size, size, true, onp), stack(u('_n'), size, size, false, onp)]); a.anisotropy = 8; TU.uA.value = a; TU.uN.value = n; }

/* ---------- meshes ---------- */
const CH = 8, CN = (M - 1) / CH, chunks = []; export const group = new THREE.Group(); group.name = 'land'; let skirt = null, ridge = null;
const idx = (() => { const a = [], w = CN + 1; for (let j = 0; j < CN; j++) for (let i = 0; i < CN; i++) { const k = j * w + i; if ((i + j) & 1) a.push(k, k + w, k + 1, k + 1, k + w, k + w + 1); else a.push(k, k + w, k + 1, k + 1, k + w, k + w + 1); } return new THREE.BufferAttribute(new Uint16Array(a), 1); })();
function meshChunk(c) { const w = CN + 1, p = c.g.attributes.position.array, n = c.g.attributes.normal.array; let lo = 1e9, hi = -1e9; const fh = THREE.DataUtils.fromHalfFloat; for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) { const I = c.i * CN + i, J = c.j * CN + j, k = (j * w + i) * 3, q = J * M + I, h = H[q]; p[k] = I / F; p[k + 1] = h; p[k + 2] = J / F; n[k] = fh(hgt[q * 4 + 1]); n[k + 1] = fh(hgt[q * 4 + 2]); n[k + 2] = fh(hgt[q * 4 + 3]); lo = min(lo, h); hi = max(hi, h); } c.g.attributes.position.needsUpdate = c.g.attributes.normal.needsUpdate = true; const cx = (c.i + .5) * CN / F, cz = (c.j + .5) * CN / F; c.g.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, (lo + hi) / 2, cz), hypot(CN / F / 2 * 1.42, (hi - lo) / 2)); }
for (let j = 0; j < CH; j++) for (let i = 0; i < CH; i++) { const g = new THREE.BufferGeometry(), w = CN + 1; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(w * w * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(w * w * 3), 3)); g.setIndex(idx); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.castShadow = true; m.userData.c = { g, i, j }; chunks.push(m.userData.c); group.add(m); }
/* land beyond the edge of the map, so there is always a horizon */
export let edgeSea = () => 0;
function outside() {
  if (skirt) { group.remove(skirt); skirt.geometry.dispose(); } const off = th.world === 'moon' || th.world === 'mars'; const ew = (x, y) => { const t = at(floor(clamp(x, 0, N - .01)), floor(clamp(y, 0, N - .01))); return !off && t <= 1 ? 1 : 0; };
  // sea share of each edge direction, smoothed
  const K = 96, sea = new Float32Array(K); for (let k = 0; k < K; k++) { const a = k / K * TAU, dx = cos(a), dy = sin(a), q = 100 / max(abs(dx), abs(dy)); let s = 0; for (let r = 0; r < 5; r++) s += ew(100 + dx * (q - 1 - r * 2), 100 + dy * (q - 1 - r * 2)); sea[k] = s / 5; } const sm = new Float32Array(K); for (let k = 0; k < K; k++) { let v = 0; for (let j = -4; j <= 4; j++) v += sea[(k + j + K) % K]; sm[k] = v / 9; } edgeSea = a => { const u = ((a / TAU) % 1 + 1) % 1 * K, i = floor(u); return lerp(sm[i % K], sm[(i + 1) % K], u - i); };
  const rings = [0, 1, 2.5, 5, 8, 12, 17, 24, 33, 45, 60, 80, 105, 140, 190, 260, 360, 520, 800, 1300], per = 400, P = [], I = []; const edge = k => { const s = k / 100 | 0, f = k % 100 * 2; return s === 0 ? [f, 0] : s === 1 ? [N, f] : s === 2 ? [N - f, N] : [0, N - f]; };
  for (const r of rings) for (let k = 0; k < per; k++) { const [ex, ey] = edge(k), a = atan(ey - 100, ex - 100), cx = ex - 100, cy = ey - 100, l = hypot(cx, cy), ux = ex === 0 ? -1 : ex === N ? 1 : 0, uy = ey === 0 ? -1 : ey === N ? 1 : 0; let dx = ux || cx / 100, dy = uy || cy / 100; const x = ex + dx * r, y = ey + dy * r, h0 = hAt(ex, ey), s = edgeSea(a), wet = ew(ex, ey) > 0 || h0 < 0; let h; const f = ss(0, 26, r); const hills = (fbm(x * .016, y * .016, sd + 40, 4) - .32) * (16 + r * .06) * (th.hills ?? 1) + 2; if (off) h = lerp(h0, (fbm(x * .02, y * .02, sd + 40, 4) - .5) * 18 + 2, f); else h = lerp(h0, lerp(max(.6, hills), -4 - min(20, r * .1), ss(.32, .6, s)), f); if (!off && h > -.4 && h < .4) h = h > 0 ? .4 : -.5; P.push(x, h - (r > 700 ? (r - 700) * .02 : 0), y); }
  for (let j = 0; j < rings.length - 1; j++) for (let k = 0; k < per; k++) { const a = j * per + k, b = j * per + (k + 1) % per, c = a + per, d = b + per; I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const nn = g.attributes.normal; const fh = THREE.DataUtils.fromHalfFloat; for (let k = 0; k < per; k++) { const [ex, ey] = edge(k), q = (ey * F * M + ex * F) * 4; nn.setXYZ(k, fh(hgt[q + 1]), fh(hgt[q + 2]), fh(hgt[q + 3])); } skirt = new THREE.Mesh(g, mat); skirt.frustumCulled = false; skirt.receiveShadow = false; group.add(skirt);
}
const atan = Math.atan2;
export const outH = (x, y) => { if (!skirt) return 0; R.ray.origin.set(x, 400, y); return 0; }; const R = new THREE.Raycaster();
export function skirtPoints(n, seed) { const p = skirt.geometry.attributes.position, out = [], per = 400; for (let i = 0; i < n; i++) { const r = Math.pow(h2(i, seed, 1), 1.5) * 11.5, j = floor(r), k = floor(h2(i, seed, 2) * per), f = r - j, u = h2(i, seed, 3), a = j * per + k, b = j * per + (k + 1) % per, c = a + per, d = b + per, q = (A, o) => p.array[A * 3 + o]; out.push([0, 1, 2].map(o => lerp(lerp(q(a, o), q(b, o), u), lerp(q(c, o), q(d, o), u), f))); } return out; }
export function build(tiles, theme, seed, soil, burnt) { T = tiles; th = theme; sd = seed; coarse(); fill(0, 0, M - 1, M - 1); paint(0, 0, N * F - 1, N * F - 1, soil, burnt); chunks.forEach(meshChunk); outside(); texW1.needsUpdate = texW2.needsUpdate = texEX.needsUpdate = texH.needsUpdate = true; look(theme); }
export function patch(tiles, x0, y0, x1, y1, soil, burnt, shape) { T = tiles; x0 = max(0, x0 - 4); y0 = max(0, y0 - 4); x1 = min(N - 1, x1 + 4); y1 = min(N - 1, y1 + 4); if (shape) { coarse(); const a = x0 * F, b = y0 * F, c = min(M - 1, (x1 + 1) * F), d = min(M - 1, (y1 + 1) * F); fill(a, b, c, d); for (const k of chunks) if ((k.i + 1) * CN >= a && k.i * CN <= c && (k.j + 1) * CN >= b && k.j * CN <= d) meshChunk(k); texH.needsUpdate = true; } paint(x0 * F, y0 * F, (x1 + 1) * F - 1, (y1 + 1) * F - 1, soil, burnt); texW1.needsUpdate = texW2.needsUpdate = texEX.needsUpdate = true; }
export function look(t) { const g = t.ground; for (let i = 0; i < 9; i++) { const e = g[i] || ['sand', 'sand', .3]; TU.uLa.value[i] = LI[e[0]]; TU.uLb.value[i] = LI[e[1]]; TU.uLs.value[i] = e[2]; const c = e[3] || [1, 1, 1]; TU.uLt.value[i].set(c[0], c[1], c[2]); } const c = t.cliff; TU.uCliff.value = LI[c[0]]; TU.uCliffS.value = c[1]; TU.uCliffT.value.set(...(c[2] || [1, 1, 1])); TU.uAir.value = t.world === 'moon' || t.world === 'mars' ? 0 : 1; }
/* march a ray to the ground */
export function pick(o, d, far = 400) { let t = 0, last = 0; const f = s => { const x = o.x + d.x * s, y = o.y + d.y * s, z = o.z + d.z * s; if (x < 0 || z < 0 || x > N || z > N) return y - 0; const h = hAt(x, z); return y - (th.world === 'moon' || th.world === 'mars' ? h : max(h, 0)); }; while (t < far) { const v = f(t); if (v < 0) { let a = last, b = t; for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (f(m) < 0) b = m; else a = m; } return [o.x + d.x * b, o.z + d.z * b, b]; } last = t; t += max(.12, v * .45); } return null; }
