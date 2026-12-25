// Terrain, ground materials, water. Produced by Jack Orville Rose Jr
import { T, clamp, lerp, ss, fbm, tex } from './util.js';
import { G, U, lit, FOGF, pass } from './gfx.js';
export class Spline { // Catmull-Rom in the ground plane with arc length lookup
  constructor(pts, closed = false) { this.c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], 0, p[1])), closed, 'centripetal'); const n = this.n = Math.max(80, pts.length * 26); this.P = []; this.S = [0]; for (let i = 0; i <= n; i++) { const p = this.c.getPoint(i / n); this.P.push(p); if (i) this.S.push(this.S[i - 1] + p.distanceTo(this.P[i - 1])); } this.len = this.S[n]; }
  at(s, o = new T.Vector3()) { s = clamp(s, 0, this.len); let a = 0, b = this.n; while (b - a > 1) { const m = a + b >> 1; if (this.S[m] <= s) a = m; else b = m; } const f = (s - this.S[a]) / Math.max(1e-6, this.S[b] - this.S[a]); return o.lerpVectors(this.P[a], this.P[b], f); }
  dir(s) { const a = this.at(s - .7), b = this.at(s + .7); return b.sub(a).normalize(); }
  near(x, z) { let bd = 1e9, bs = 0; const P = this.P; for (let i = 0; i < this.n; i++) { const a = P[i], b = P[i + 1], ex = b.x - a.x, ez = b.z - a.z; const f = clamp(((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez + 1e-9)); const dx = a.x + ex * f - x, dz = a.z + ez * f - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; bs = lerp(this.S[i], this.S[i + 1], f); } } return [Math.sqrt(bd), bs]; }
}
const N = 513;
export class Land {
  constructor(L) {
    this.L = L; this.S = L.size || 640; const S = this.S, h = this.H = new Float32Array(N * N), tr = this.trails = L.trails.map(t => new Spline(t)), rv = this.rivers = (L.rivers || []).map(r => new Spline(r.p)); this.cell = S / (N - 1);
    const M = 161, dT = new Float32Array(M * M), dR = new Float32Array(M * M); for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const x = (i / (M - 1) - .5) * S, z = (j / (M - 1) - .5) * S; dT[j * M + i] = Math.min(...tr.map(t => t.near(x, z)[0])); let d = 1e3; rv.forEach((r, k) => { const [q, s] = r.near(x, z); const w = L.rivers[k].w; d = Math.min(d, q - (typeof w === 'function' ? w(s / r.len) : w)); }); dR[j * M + i] = d; }
    const smp = A => (x, z) => { const u = clamp(x / S + .5, 0, .99999) * (M - 1), v = clamp(z / S + .5, 0, .99999) * (M - 1), i = u | 0, j = v | 0, a = u - i, b = v - j; return lerp(lerp(A[j * M + i], A[j * M + i + 1], a), lerp(A[(j + 1) * M + i], A[(j + 1) * M + i + 1], a), b); };
    this.dT = smp(dT); this.dR = smp(dR);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = (i / (N - 1) - .5) * S, z = (j / (N - 1) - .5) * S; const dr = this.dR(x, z); let y = L.height(x, z, dr, this.dT(x, z)); if (rv.length) { const bed = -L.depth * ss(3, -9, dr) - .25; y = lerp(y, bed + .12 * fbm(x * .2, z * .2, 3), ss(L.bank ?? 9, 0, dr)); } h[j * N + i] = y; }
    // the trail follows the ground, smoothed so the crawler rides level
    tr.forEach(t => { const n = Math.ceil(t.len / 2), Y = []; for (let k = 0; k <= n; k++) { const p = t.at(k * 2); Y.push(Math.max(this.raw(p.x, p.z), L.ford ?? .35)); } for (let r = 0; r < 14; r++) for (let k = 1; k < n; k++) Y[k] = (Y[k - 1] + 2 * Y[k] + Y[k + 1]) / 4; t.Y = Y; t.y = s => { const u = clamp(s / 2, 0, n - .001), k = u | 0; return lerp(Y[k], Y[k + 1], u - k); }; });
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = (i / (N - 1) - .5) * S, z = (j / (N - 1) - .5) * S; if (this.dT(x, z) > 9) continue; for (const t of tr) { const [d, s] = t.near(x, z); if (d < 7) { const k = ss(7, 1.8, d); h[j * N + i] = lerp(h[j * N + i], t.y(s), k); } } }
    this.farY = L.farY ?? 0; this.w = L.water !== undefined ? L.water : (rv.length ? 0 : null);
  }
  raw(x, z) { const S = this.S, u = (x / S + .5) * (N - 1), v = (z / S + .5) * (N - 1); if (u < 0 || v < 0 || u >= N - 1 || v >= N - 1) { const a = clamp(u, 0, N - 1.001), b = clamp(v, 0, N - 1.001); return this.H[(b | 0) * N + (a | 0)]; } const i = u | 0, j = v | 0, a = u - i, b = v - j, H = this.H; return lerp(lerp(H[j * N + i], H[j * N + i + 1], a), lerp(H[(j + 1) * N + i], H[(j + 1) * N + i + 1], a), b); }
  y(x, z) { return this.raw(x, z); }
  n(x, z, o = new T.Vector3()) { const e = 1.2; return o.set(this.raw(x - e, z) - this.raw(x + e, z), 2 * e, this.raw(x, z - e) - this.raw(x, z + e)).normalize(); }
  async build() {
    const L = this.L, S = this.S, g = this.g = new T.Group(); G.scene.add(g); const H = this.H;
    const tH = new T.DataTexture(H, N, N, T.RedFormat, T.FloatType); tH.minFilter = tH.magFilter = T.NearestFilter; tH.needsUpdate = true;
    const R = 1024, sp = new Uint8Array(R * R * 4), nm = new Uint8Array(R * R * 4), v = new T.Vector3(); for (let j = 0; j < R; j++) for (let i = 0; i < R; i++) { const x = ((i + .5) / R - .5) * S, z = ((j + .5) / R - .5) * S; this.n(x, z, v); const y = this.raw(x, z), w = L.splat(x, z, y, 1 - v.y, this.dR(x, z), this.dT(x, z)); const s = Math.max(1e-4, w[0] + w[1] + w[2] + w[3]), o = (j * R + i) * 4; for (let k = 0; k < 4; k++) sp[o + k] = w[k] / s * 255; nm[o] = v.x * 127 + 128; nm[o + 1] = v.z * 127 + 128; nm[o + 2] = (w[4] ?? 0) * 255; nm[o + 3] = 255; if ((i & 1023) === 0 && (j & 127) === 0) await 0; }
    const dt = (a, r) => { const t = new T.DataTexture(a, r, r); t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; }; const tS = dt(sp, R), tN = dt(nm, R);
    const im = await Promise.all(L.ground.flatMap(k => [tex('assets/tex/g_' + k.t + '_a.jpg'), tex('assets/tex/g_' + k.t + '_n.jpg')])); const Q = 1024, cv = document.createElement('canvas'); cv.width = cv.height = Q; const cx = cv.getContext('2d', { willReadFrequently: true }); const A = new Uint8Array(Q * Q * 16), B = new Uint8Array(Q * Q * 16);
    for (let k = 0; k < 4; k++) { cx.drawImage(im[k * 2].image, 0, 0, Q, Q); A.set(cx.getImageData(0, 0, Q, Q).data, Q * Q * 4 * k); cx.drawImage(im[k * 2 + 1].image, 0, 0, Q, Q); B.set(cx.getImageData(0, 0, Q, Q).data, Q * Q * 4 * k); im[k * 2].dispose(); im[k * 2 + 1].dispose(); }
    const ar = (d, s) => { const t = new T.DataArrayTexture(d, Q, Q, 4); t.format = T.RGBAFormat; t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.colorSpace = s ? T.SRGBColorSpace : T.NoColorSpace; t.anisotropy = G.q.aniso; t.needsUpdate = true; return t; }; const tA = ar(A, 1), tB = ar(B, 0); this.tx = [tH, tS, tN, tA, tB];
    const uni = this.uni = { uH: { value: tH }, uSp: { value: tS }, uNm: { value: tN }, uGA: { value: tA }, uGB: { value: tB }, uSz: { value: new T.Vector4(S, N - 1, this.farY, this.w ?? -99) }, uCell: { value: 1 }, uOrg: { value: new T.Vector2() }, uSc: { value: new T.Vector4(...L.ground.map(k => 1 / k.s)) }, uTi: { value: L.ground.map(k => new T.Vector3(...(k.c || [1, 1, 1]))) }, uRo: { value: new T.Vector4(...L.ground.map(k => k.r ?? .9)) }, uNsc: { value: new T.Vector4(...L.ground.map(k => k.n ?? 1)) }, uTri: { value: L.triRock ?? 3 } };
    const VS = `uniform highp sampler2D uH;uniform vec4 uSz;uniform float uCell;uniform vec2 uOrg;float tht(vec2 p){vec2 u=(p/uSz.x+.5)*uSz.y;vec2 c=clamp(u,vec2(0.),vec2(uSz.y-.001));ivec2 i=ivec2(c);vec2 f=c-vec2(i);ivec2 j=min(i+1,ivec2(int(uSz.y)));float a=texelFetch(uH,i,0).r,b=texelFetch(uH,ivec2(j.x,i.y),0).r,d=texelFetch(uH,ivec2(i.x,j.y),0).r,e=texelFetch(uH,j,0).r;return mix(mix(a,b,f.x),mix(d,e,f.x),f.y);}`;
    const VP = `vec2 gp=position.xz*uCell;vec2 rel=abs(position.xz)/32.;float mo=smoothstep(.72,.97,max(rel.x,rel.y));vec2 odd=mod(position.xz,2.);gp-=odd*uCell*mo;vec2 wp2=gp+uOrg;transformed=vec3(wp2.x,tht(wp2),wp2.y);`;
    const mat = lit(new T.MeshStandardMaterial({ roughness: 1 }), {
      key: 'land', uni, vpars: VS + 'varying float vHt;', vpos: VP, vproj: 'vWP=transformed;vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;',
      fpars: `uniform sampler2D uSp,uNm;uniform highp sampler2DArray uGA,uGB;uniform vec4 uSz,uSc,uRo,uNsc;uniform vec3 uTi[4];uniform float uTri;vec3 gN;float gRo,gWet;
vec4 lay(sampler2DArray t,vec2 p,float s,float k){return texture(t,vec3(p*s,k));}`,
      fmap: `{vec2 uv=vWP.xz/uSz.x+.5;vec2 cu=clamp(uv,.001,.999);vec4 w=texture2D(uSp,cu);vec4 nm=texture2D(uNm,cu);vec3 gn=normalize(vec3(nm.x*2.-1.,.0001,nm.y*2.-1.));vec2 nxz=nm.xy*2.-1.;gn=vec3(nxz.x,sqrt(max(1.-dot(nxz,nxz),.02)),nxz.y);
vec2 P=vWP.xz;float br=texture2D(uNoise,P*.021).r,br2=texture2D(uNoise,P.yx*.0057+.3).r;vec2 wob=(vec2(br,texture2D(uNoise,P*.021+.5).r)-.5)*.9;vec3 col=vec3(0.);vec2 nn=vec2(0.);float tw=0.,ro=0.;float hs[4];vec4 cc[4];vec4 bb[4];float mh=0.;
for(int k=0;k<4;k++){if(w[k]<.012){hs[k]=-1.;continue;}float s=uSc[k];vec4 a,b;if(float(k)==uTri){vec3 an=pow(abs(gn),vec3(4.));an/=an.x+an.y+an.z;vec4 a1=lay(uGA,vWP.xy,s,float(k)),a2=lay(uGA,vWP.zy,s,float(k)),a3=lay(uGA,P,s,float(k));vec4 b1=lay(uGB,vWP.xy,s,float(k)),b2=lay(uGB,vWP.zy,s,float(k)),b3=lay(uGB,P,s,float(k));a=a1*an.z+a2*an.x+a3*an.y;b=b1*an.z+b2*an.x+b3*an.y;}else{vec2 q=P+wob;a=lay(uGA,q,s,float(k));b=lay(uGB,q,s,float(k));vec2 q2=mat2(.8,-.6,.6,.8)*q;float mx_=smoothstep(.42,.58,br2+(b.b-.5)*.25);if(mx_>.01){vec4 a2=lay(uGA,q2,s*.83,float(k)),b2=lay(uGB,q2,s*.83,float(k));a=mix(a,a2,mx_);b=mix(b,b2,mx_);}}
a.rgb*=uTi[k]*mix(.80,1.22,br);cc[k]=a;bb[k]=b;hs[k]=w[k]+(b.b-.5)*.55*smoothstep(0.,.35,w[k]);mh=max(mh,hs[k]);}
for(int k=0;k<4;k++){if(hs[k]<0.)continue;float m=max(hs[k]-mh+.16,0.);col+=cc[k].rgb*m;nn+=(bb[k].xy*2.-1.)*uNsc[k]*m;ro+=uRo[k]*m;tw+=m;}
tw=max(tw,1e-3);col/=tw;nn/=tw;ro/=tw;float dist=length(vViewPosition);nn*=1.-smoothstep(60.,260.,dist)*.7;gN=normalize(vec3(gn.x+nn.x,gn.y,gn.z-nn.y));
float wl=uSz.w;gWet=max(smoothstep(.55,.02,vWP.y-wl+br*.25),max(nm.b*smoothstep(.35,.62,br+nm.b*.4),uWet*.7));float ud=clamp((wl-vWP.y)*1.1,0.,1.);col*=mix(1.,.46,gWet);col=mix(col,col*vec3(.62,.66,.5),ud);ro=mix(ro,.30,gWet*.85);
float sn=uSnow*smoothstep(.55,.86,gN.y+br*.25-.1);col=mix(col,vec3(.80,.84,.90),sn*.0);diffuseColor.rgb=col;gRo=ro;}`,
      frough: 'float roughnessFactor=gRo;', fnormal: 'normal=normalize((viewMatrix*vec4(gN,0.)).xyz);', shn: 'vec3(0.,1.,0.)'
    });
    const grid = hole => { const p = [], ix = [], id = {}; for (let j = -32; j <= 32; j++) for (let i = -32; i <= 32; i++) { id[i + ',' + j] = p.length / 3; p.push(i, 0, j); } for (let j = -32; j < 32; j++) for (let i = -32; i < 32; i++) { if (hole && i >= -15 && i < 15 && j >= -15 && j < 15) continue; const a = id[i + ',' + j], b = id[(i + 1) + ',' + j], c = id[i + ',' + (j + 1)], d = id[(i + 1) + ',' + (j + 1)]; if ((i + j) & 1) ix.push(a, c, b, b, c, d); else ix.push(a, c, d, a, d, b); } const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(p, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(new Float32Array(p.length), 3)); q.setIndex(ix); q.boundingSphere = new T.Sphere(new T.Vector3(), 1e6); return q; };
    const g0 = grid(0), g1 = grid(1); this.rings = []; const cs = L.castGround; for (let k = 0; k < 7; k++) { const c = .3 * 2 ** k, m = mat.clone(); m.onBeforeCompile = s => { mat.onBeforeCompile(s); s.uniforms.uCell = m.userData.uc; s.uniforms.uOrg = m.userData.uo; }; m.customProgramCacheKey = mat.customProgramCacheKey; m.defines = mat.defines; m.userData.uc = { value: c }; m.userData.uo = { value: new T.Vector2() }; const q = new T.Mesh(k ? g1 : g0, m); q.frustumCulled = false; q.matrixAutoUpdate = false; q.castShadow = !!cs; if (cs) { const dm = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }); dm.onBeforeCompile = s => { Object.assign(s.uniforms, uni, { uCell: m.userData.uc, uOrg: m.userData.uo }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VS).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + VP); }; dm.customProgramCacheKey = () => 'landd'; q.customDepthMaterial = dm; } this.rings.push([q, c, m.userData.uo]); g.add(q); }
  }
  update(cam) { for (const [, c, o] of this.rings) { const s = c * 2; o.value.set(Math.round(cam.position.x / s) * s, Math.round(cam.position.z / s) * s); } }
  dispose() { G.scene.remove(this.g); this.tx.forEach(t => t.dispose()); this.rings.forEach(r => r[0].material.dispose()); }
}
export class Water {
  constructor(o, land) {
    this.o = o; this.rip = Array.from({ length: 10 }, () => new T.Vector4(0, 0, -99, 0)); this.ri = 0; const S = land.S;
    this.u = { ...U, ...G.fu, uNF: G.cu.uNF, uPI: G.cu.uPI, uVI: G.cu.uVI, tD: G.cu.tD, tC: { value: null }, tF: { value: null }, tW: { value: null }, tSky: { value: null }, uGain: { value: 1 }, uCol: { value: new T.Vector3(...(o.col || [.05, .07, .04])) }, uExt: { value: new T.Vector3(...(o.ext || [1.6, 1.0, 1.3])) }, uFlow: { value: new T.Vector2(...(o.flow || [.12, .03])) }, uRough: { value: o.wave ?? .5 }, uRip: { value: this.rip }, uRes: { value: new T.Vector2() }, uPr: { value: new T.Matrix4() }, uRain: { value: 0 }, uNt: { value: 0 }, uFar: { value: new T.Vector3(...(o.bank || [.03, .04, .02])) } };
    const m = new T.ShaderMaterial({ uniforms: this.u, defines: { SHN: 5 }, transparent: true, depthTest: false, depthWrite: false, vertexShader: 'varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}', fragmentShader: `
#include <common>
uniform float uTime,uAmb,uCloud,uWet,uSnow,uShOn;` + `` });
    const SH = m; import('./gfx.js').then(M => {
      SH.fragmentShader = M.SHARED + `
uniform sampler2D tD,tC,tF,tW,tSky;uniform vec4 uNF;uniform mat4 uPI,uVI,uPr;uniform vec3 uCol,uExt,uFar;uniform vec2 uFlow,uRes;uniform float uRough,uGain,uRain,uNt;uniform vec4 uRip[10];varying vec3 vP;` + M.FOGF + `
float vz(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
vec3 sky(vec3 d){if(uNt>.5)return vec3(.004,.008,.014)+vec3(.0,.03,.014)*smoothstep(0.,.5,d.y);float v=pow(clamp((asin(clamp(d.y,0.,1.))/1.5707963+.02)/1.02,0.,1.),1./1.6);vec3 t=pow(texture2D(tSky,vec2(atan(d.z,d.x)/6.2831853+.5,v)).rgb,vec3(2.2));return t/(1.-min(t,vec3(.97)))*uGain;}
vec2 rh(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
void main(){vec2 uv=gl_FragCoord.xy/uRes;float dz=texture2D(tD,uv).r;vec3 V=vP-uCam;float dist=length(V);V/=dist;vec3 fw=-vec3(uVI[2]);float wz=dot(vP-uCam,fw);float sz=vz(dz);if(sz<wz)discard;
vec2 p=vP.xz;float t=uTime;vec2 n=texture2D(tW,p*.055+uFlow*t*.22).xy+texture2D(tW,p*.13*mat2(.8,.6,-.6,.8)+uFlow*t*.35+.37).xy+texture2D(tW,p*.41-uFlow.yx*t*.2+vec2(.1,-.05)*t).xy*.8-1.4;float gust=.35+1.1*texture2D(uNoise,p*.012+t*.004).r;n*=uRough*gust*.36/(1.+dist*.010);
for(int i=0;i<10;i++){vec4 r=uRip[i];float a=t-r.z;if(a<0.||a>6.)continue;vec2 d=p-r.xy;float l=length(d);float R=a*1.25;float w=sin((l-R)*8.5)*exp(-abs(l-R)*2.2)*r.w*exp(-a*.75);n+=d/max(l,.05)*w*.55;}
if(uRain>0.){for(int k=0;k<2;k++){vec2 g=p*(k==0?3.1:4.7);vec2 c=floor(g);vec2 h=rh(c+float(k)*17.);float a=fract(t*1.35+h.x);vec2 d=fract(g)-.5-(h-.5)*.6;float l=length(d);n+=d/max(l,.02)*sin((l-a*.42)*42.)*exp(-abs(l-a*.42)*22.)*(1.-a)*uRain*.55;}}
vec3 N=normalize(vec3(-n.x,1.,-n.y));float depth=(sz-wz)*dist/max(wz,.01);vec2 off=n*vec2(.55,.9)*clamp(depth*.5,0.,1.)*.16/(1.+dist*.05);vec2 ru=clamp(uv+off,.002,.998);if(vz(texture2D(tD,ru).r)<wz)ru=uv;float rd=max((vz(texture2D(tD,ru).r)-wz)*dist/max(wz,.01),0.);vec3 bed=texture2D(tC,ru).rgb;
float sh=sunShadow(vP,vec3(0.,1.,0.),gl_FragCoord.xy);vec2 can=canopy(vP);vec3 ex=exp(-uExt*rd);vec3 scat=uCol*(uSunCol*sh*max(uSunDir.y,.1)*.9+uFogAmb*2.6*can.x);vec3 under=bed*ex+scat*(1.-ex);
vec3 Rv=reflect(V,N);Rv.y=max(Rv.y,.015);Rv=normalize(Rv);float F=.02+.98*pow(1.-clamp(dot(-V,N),0.,1.),5.);
vec3 rc=sky(Rv);rc=mix(rc,uFar*(uSunCol*.12+uFogAmb*3.),smoothstep(.30,.02,Rv.y)*.75*(.4+.6*can.y));
{vec4 a=uPr*viewMatrix*vec4(vP+vec3(0.,.02,0.),1.);float st=max(.10,dist*.02);vec3 q=vP;float hit=0.;vec2 hu=vec2(0.);float pd=st;for(int i=0;i<SSRN;i++){q+=Rv*st;vec4 c=uPr*viewMatrix*vec4(q,1.);if(c.w<=0.)break;vec2 u=c.xy/c.w*.5+.5;if(u.x<0.||u.x>1.||u.y>1.||u.y<0.)break;float sd=vz(texture2D(tD,u).r);float df=c.w-sd;if(df>0.&&df<st*2.2+.4){vec3 q0=q-Rv*st;vec3 q1=q;for(int j=0;j<5;j++){vec3 m=(q0+q1)*.5;vec4 cm=uPr*viewMatrix*vec4(m,1.);vec2 um=cm.xy/cm.w*.5+.5;if(cm.w>vz(texture2D(tD,um).r))q1=m;else q0=m;u=um;}hu=u;hit=1.;break;}st*=1.13;}
if(hit>0.){vec2 e=smoothstep(vec2(0.),vec2(.08),hu)*smoothstep(vec2(0.),vec2(.08),1.-hu);vec3 sc=texture2D(tC,hu).rgb;rc=mix(rc,sc,e.x*e.y);}}
vec3 H=normalize(uSunDir-V);float sp=pow(max(dot(N,H),0.),900.)*36.+pow(max(dot(N,H),0.),140.)*1.6;rc+=uSunCol*sh*sp*.35;
vec3 c=mix(under,rc,F);float fo=smoothstep(.16,.0,depth)*smoothstep(.35,.75,texture2D(uNoise,p*.55+uFlow*t*.3).r+.12);c=mix(c,(uSunCol*sh*.18+uFogAmb*1.6)*.7,fo*.35);
c=mix(texture2D(tC,uv).rgb,c,smoothstep(0.,.06,depth));vec4 f=texture2D(tF,uv);vec3 o=uCam;float od=fInt(o,V,dist);float Tr=exp(-od);vec3 fg=f.a<.999?f.rgb*(1.-Tr)/(1.-f.a+1e-4):vec3(0.);gl_FragColor=vec4(c*Tr+fg,1.);}`; SH.needsUpdate = true;
    }); m.defines.SSRN = G.q.ao >= 10 ? 30 : 18; m.userData = {};
    this.m = new T.Mesh(new T.PlaneGeometry(S * 4, S * 4).rotateX(-Math.PI / 2), m); this.m.position.y = land.w; this.m.renderOrder = 0; this.m.frustumCulled = false; G.over.add(this.m);
  }
  async load(sky) { this.u.tW.value = await tex('assets/tex/water_n.jpg'); this.u.tSky = sky.u.tS; this.u.uGain = sky.u.uGain; this.u.uNt = sky.u.uNight; this.m.material.uniforms = this.u; }
  over(c, cam) { this.u.tC.value = c.A.texture; this.u.tF.value = c.fog.texture; this.u.uRes.value.set(c.w, c.h); this.u.uPr.value.copy(cam.projectionMatrix); }
  ripple(x, z, a = 1) { this.rip[this.ri].set(x, z, U.uTime.value, a); this.ri = (this.ri + 1) % 10; }
  dispose() { G.over.remove(this.m); this.m.material.dispose(); this.m.geometry.dispose(); this.u.tW.value?.dispose(); }
}
