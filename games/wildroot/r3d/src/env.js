// Shared light, air and noise for every surface. A small single-scattering atmosphere is solved on the CPU into a
// lookup picture, so sky, fog, water, ambient light and the sun's own colour always agree. Produced by Jack Orville Rose Jr.
import * as THREE from 'three';
export { THREE };
export const { sin, cos, tan, abs, min, max, sqrt, exp, floor, ceil, round, PI, atan2, hypot, pow, sign } = Math, TAU = PI * 2;
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
export const rng = s => { let a = s >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const h2 = (x, y, s = 0) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 2147483647); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const vn = (x, y, s = 0) => { const X = floor(x), Y = floor(y), f = x - X, g = y - Y, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), a = h2(X, Y, s), b = h2(X + 1, Y, s), c = h2(X, Y + 1, s), d = h2(X + 1, Y + 1, s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
export const fbm = (x, y, s = 0, o = 4) => { let v = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { v += a * vn(x, y, s + i * 101); n += a; a *= .5; x = x * 2.03 + 11.3; y = y * 2.03 + 5.7; } return v / n; };
export const col = h => new THREE.Color(h);
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), V4 = (x = 0, y = 0, z = 0, w = 0) => new THREE.Vector4(x, y, z, w);
export const base = { url: new URL('r3d/', document.baseURI).href };

/* ---------- tileable noise picture: R clouds, G cells, B fine, A white ---------- */
function noiseTex() {
  const N = 256, d = new Uint8Array(N * N * 4), R = rng(77), g = [];
  const lat = p => { const a = new Float32Array(p * p); for (let i = 0; i < a.length; i++) a[i] = R(); return a; };
  const samp = (L, p, x, y) => { x = x * p; y = y * p; const X = floor(x), Y = floor(y), f = x - X, h = y - Y, u = f * f * (3 - 2 * f), v = h * h * (3 - 2 * h), q = (i, j) => L[((j % p + p) % p) * p + (i % p + p) % p]; return lerp(lerp(q(X, Y), q(X + 1, Y), u), lerp(q(X, Y + 1), q(X + 1, Y + 1), u), v); };
  const A = [4, 8, 16, 32, 64].map(p => [p, lat(p)]), B = [32, 64, 128].map(p => [p, lat(p)]), P = 12, W = []; for (let i = 0; i < P * P; i++) W.push([R(), R()]);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N, v = y / N; let a = 0, w = .5, n = 0; for (const [p, L] of A) { a += samp(L, p, u, v) * w; n += w; w *= .55; } let b = 0, m = 0; w = .5; for (const [p, L] of B) { b += samp(L, p, u, v) * w; m += w; w *= .6; }
    let md = 9; const cx = floor(u * P), cy = floor(v * P); for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const q = W[((cy + j + P) % P) * P + (cx + i + P) % P], dx = cx + i + q[0] - u * P, dy = cy + j + q[1] - v * P; md = min(md, dx * dx + dy * dy); }
    const k = (y * N + x) * 4; d[k] = a / n * 255; d[k + 1] = (1 - min(1, sqrt(md))) * 255; d[k + 2] = b / m * 255; d[k + 3] = R() * 255; }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const SW = 64, SH = 64, skyData = new Uint16Array(SW * SH * 4), skyF = new Float32Array(SW * SH * 3), skyTex = new THREE.DataTexture(skyData, SW, SH, THREE.RGBAFormat, THREE.HalfFloatType); skyTex.minFilter = skyTex.magFilter = THREE.LinearFilter; skyTex.wrapS = skyTex.wrapT = THREE.ClampToEdgeWrapping; skyTex.needsUpdate = true;
const one = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); one.needsUpdate = true;
export const U = {
  uT: { value: 0 }, uSunD: { value: V3(0, 1, 0) }, uSunC: { value: V3(4, 4, 4) }, uTrueSun: { value: V3(0, 1, 0) }, uSky: { value: skyTex }, uNz: { value: noiseTex() }, uCamW: { value: new THREE.Matrix4() }, uEye: { value: V3() },
  uFog: { value: V4(.004, .06, 0, 1) }, uFogT: { value: V3(1, 1, 1) }, uCld: { value: V4(.4, .0011, 0, 0) }, uP: { value: V3() }, uWind: { value: V4(1, 0, .3, 0) }, uWet: { value: 0 }, uSnowC: { value: 0 }, uAmbK: { value: 1 }, uSee: { value: 1 }, uBolt: { value: 0 },
  uExt: { value: one }, uWS: { value: 200 }, uHgt: { value: one }, uMode: { value: 0 }, uNight: { value: 0 }
};
/* ---------- GLSL ---------- */
export const NOISE = `
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float bayer(vec2 p){vec2 q=floor(mod(p,8.));float r=0.,a=.5;for(int i=0;i<3;i++){vec2 b=mod(q,2.);r+=a*(b.x+b.y-2.*b.x*b.y)*.5*1.3333+a*b.y*.25*1.3333;q=floor(q*.5);a*=.25;}return fract(r*1.5+.03);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`;
export const AIR = `
uniform float uT;uniform vec3 uSunD,uSunC,uTrueSun,uEye,uFogT,uP;uniform sampler2D uSky,uNz,uExt;uniform vec4 uFog,uCld,uWind;uniform float uWet,uSnowC,uAmbK,uSee,uWS,uBolt,uNight,uMode;
vec3 skyRad(vec3 d){float e=asin(clamp(d.y,-1.,1.)),v=.5+.5*sign(e)*sqrt(abs(e)*.63662);float a=acos(clamp(dot(normalize(d.xz+1e-5),normalize(uTrueSun.xz+1e-5)),-1.,1.))*.31831;return texture(uSky,vec2(a*.984375+.0078125,v*.984375+.0078125)).rgb;}
float cloudN(vec2 p){vec2 w=vec2(uCld.z,uCld.w);float a=texture(uNz,(p+w)*uCld.y).r,b=texture(uNz,(p+w*1.4)*uCld.y*3.1+.37).r,c=texture(uNz,(p+w*1.9)*uCld.y*9.7).b;return a*.62+b*.27+c*.13;}
float cloudShade(vec3 w){if(uMode>.5)return 1.;vec2 p=w.xz+uSunD.xz/max(uSunD.y,.12)*220.;float c=cloudN(p);return 1.-.72*smoothstep(1.-uCld.x*.62,1.12-uCld.x*.62,c+.38);}
vec3 airCol(vec3 d){vec3 q=normalize(vec3(d.x,max(d.y,.0)*.6+.018,d.z));vec3 s=skyRad(q);return s*uFogT;}
float fogAmt(vec3 a,vec3 b){vec3 d=b-a;float L=length(d),k=uFog.y,dy=d.y*k;float h=exp(-max(a.y-uFog.z,-2.)*k)*(abs(dy)>1e-3?(1.-exp(-dy))/dy:1.);return (1.-exp(-L*uFog.x*clamp(h,0.,3.)))*uFog.w;}
vec3 airFog(vec3 c,vec3 w){vec3 d=w-uEye;float f=fogAmt(uEye,w);return mix(c,airCol(d/max(length(d),1e-4)),f);}
float canopy(vec2 p){return texture(uExt,p/uWS).a;}
`;
/* ---------- atmosphere solver ---------- */
const RE = 6360, RA = 6420, tauT = new Float32Array(33 * 65 * 3);
export const AIRS = {
  earth: { r: [5.8e-3, 13.6e-3, 33.1e-3], hr: 8, m: [4.2e-3, 4.2e-3, 4.2e-3], ma: [.45e-3, .45e-3, .45e-3], hm: 1.25, o: [.65e-3, 1.88e-3, .085e-3], g: .78, e: [5.2, 5.1, 4.9] },
  hazy: { r: [5.8e-3, 13.6e-3, 33.1e-3], hr: 8, m: [15e-3, 15e-3, 14.4e-3], ma: [1.7e-3, 1.7e-3, 1.8e-3], hm: 1.3, o: [.65e-3, 1.88e-3, .085e-3], g: .72, e: [5.4, 5.2, 4.9] },
  dust: { r: [5.8e-3, 13.6e-3, 33.1e-3], hr: 8, m: [22e-3, 19e-3, 14e-3], ma: [1.6e-3, 2.8e-3, 5.4e-3], hm: 1.5, o: [.65e-3, 1.88e-3, .085e-3], g: .66, e: [5.4, 5.1, 4.7] },
  mars: { r: [.4e-3, .3e-3, .25e-3], hr: 11, m: [23e-3, 15.5e-3, 9.2e-3], ma: [.8e-3, 5.2e-3, 11e-3], hm: 10.5, o: [0, 0, 0], g: .62, e: [4.6, 4.1, 3.5] },
  none: { r: [0, 0, 0], hr: 8, m: [0, 0, 0], ma: [0, 0, 0], hm: 1, o: [0, 0, 0], g: .8, e: [6.4, 6.3, 6.1] }
};
let A = AIRS.earth;
export function setAir(k) { A = AIRS[k] || AIRS.earth; for (let i = 0; i <= 32; i++) for (let j = 0; j <= 64; j++) { const h = 60 * (i / 32) ** 2, mu = j / 64 * 1.2 - .2, r = RE + h, D = r * r * (mu * mu - 1) + RA * RA, L = -r * mu + sqrt(max(0, D)), n = 40; let R = 0, M = 0, O = 0; for (let k = 0; k < n; k++) { const t = ((k + .5) / n) ** 2, dt = L * (((k + 1) / n) ** 2 - (k / n) ** 2), y = max(0, sqrt(r * r + (t * L) ** 2 + 2 * r * mu * t * L) - RE); R += exp(-y / A.hr) * dt; M += exp(-y / A.hm) * dt; O += max(0, 1 - abs(y - 25) / 15) * dt; }
    const block = mu < -.02 - sqrt(max(0, 1 - (RE / r) ** 2)) ? 60 : 0; for (let c = 0; c < 3; c++) tauT[(i * 65 + j) * 3 + c] = exp(-(A.r[c] * R + (A.m[c] + A.ma[c]) * M + A.o[c] * O) - block); } }
function trans(h, mu, o) { const x = clamp(sqrt(max(0, h) / 60), 0, .9999) * 32, y = clamp((mu + .2) / 1.2, 0, .9999) * 64, i = floor(x), j = floor(y), f = x - i, g = y - j; for (let c = 0; c < 3; c++) { const q = (a, b) => tauT[(a * 65 + b) * 3 + c]; o[c] = lerp(lerp(q(i, j), q(i, j + 1), g), lerp(q(i + 1, j), q(i + 1, j + 1), g), f); } return o; }
const T0 = [0, 0, 0], T1 = [0, 0, 0];
export const sunTrans = mu => trans(.25, mu, [0, 0, 0]);
/* one row band of the sky picture */
function solve(j0, j1, sd, night, moonD, overc) {
  const smu = sd.y, sg = hypot(sd.x, sd.z), G2 = A.g * A.g, Rr = RE + .25; for (let j = j0; j < j1; j++) { const v = j / (SH - 1) * 2 - 1, el = sign(v) * v * v * PI / 2, sy = sin(el), cy = cos(el);
    for (let i = 0; i < SW; i++) { const az = i / (SW - 1) * PI, ct = cos(az) * cy * sg + sy * smu; let L = 0, hit = false; { const b = Rr * sy, D = b * b - Rr * Rr + RE * RE; if (sy < 0 && D > 0) { L = -b - sqrt(D); hit = true; } else L = -b + sqrt(b * b - Rr * Rr + RA * RA); } L = min(L, 900);
      const pr = .0596831 * (1 + ct * ct), pm = .1193662 * (1 - G2) * (1 + ct * ct) / ((2 + G2) * pow(max(1e-3, 1 + G2 - 2 * A.g * ct), 1.5)); let oR = 0, oM = 0, oO = 0, r0 = 0, g0 = 0, b0 = 0; const n = 18;
      if (A !== AIRS.none) for (let k = 0; k < n; k++) { const ta = ((k + .5) / n) ** 2 * L, dt = (((k + 1) / n) ** 2 - (k / n) ** 2) * L, r = sqrt(Rr * Rr + ta * ta + 2 * Rr * sy * ta), h = max(0, r - RE), dR = exp(-h / A.hr) * dt, dM = exp(-h / A.hm) * dt; oR += dR; oM += dM; oO += max(0, 1 - abs(h - 25) / 15) * dt; const mu = (Rr * smu + ta * ct) / r; trans(h, mu, T0); trans(h, .35 + mu * .5, T1);
        for (let c = 0; c < 3; c++) { const e = exp(-(A.r[c] * oR + (A.m[c] + A.ma[c]) * oM + A.o[c] * oO)), s = (T0[c] * (A.r[c] * dR * pr + A.m[c] * dM * pm) + T1[c] * (A.r[c] * dR + A.m[c] * dM) * .0265 * ss(-.18, .25, smu)) * e; if (c === 0) r0 += s; else if (c === 1) g0 += s; else b0 += s; } }
      let R = r0 * A.e[0], G = g0 * A.e[1], B = b0 * A.e[2]; if (hit) { const k = max(0, smu); R *= .8; G *= .8; B *= .8; R += .03 * k; G += .03 * k; B += .028 * k; }
      if (night > 0 && A !== AIRS.none) { const up = max(0, sy), k = night * (.55 + .45 * (1 - up)); R += .0085 * k; G += .0135 * k; B += .026 * k; }
      if (overc > 0 && A !== AIRS.none) { const l = (R * .3 + G * .5 + B * .2), day = max(.0, min(1, (smu + .12) * 2.4)), q = (.10 + .30 * day * (.55 + .45 * max(0, sy))) * day + l * .35 + .006; R = lerp(R, q * .93, overc); G = lerp(G, q * .98, overc); B = lerp(B, q * 1.07, overc); }
      const q = (j * SW + i), p = q * 3; skyF[p] = R; skyF[p + 1] = G; skyF[p + 2] = B; const w = q * 4, H = THREE.DataUtils.toHalfFloat; skyData[w] = H(min(60, R)); skyData[w + 1] = H(min(60, G)); skyData[w + 2] = H(min(60, B)); skyData[w + 3] = 15360; } }
}
export function skyAt(d, o) { const e = Math.asin(clamp(d.y, -1, 1)), v = clamp(.5 + .5 * sign(e) * sqrt(abs(e) / (PI / 2))) * (SH - 1), sd = U.uTrueSun.value, a = Math.acos(clamp((d.x * sd.x + d.z * sd.z) / ((hypot(d.x, d.z) || 1e-5) * (hypot(sd.x, sd.z) || 1e-5)), -1, 1)) / PI * (SW - 1), k = (round(v) * SW + round(a)) * 3; return o.set(skyF[k], skyF[k + 1], skyF[k + 2]); }
/* ambient light as nine soft directions */
const dirs = (() => { const L = []; const n = 72; for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, r = sqrt(1 - y * y), a = i * 2.39996; L.push(V3(cos(a) * r, y, sin(a) * r)); } return L; })(), cc = V3(), bs = new Array(9).fill(0);
export function ambient(probe, k, ground, tint) {
  const sh = probe.sh.coefficients; for (const c of sh) c.set(0, 0, 0); const n = dirs.length, sc = U.uSunC.value, sy = max(0, U.uSunD.value.y), G = V3(ground.r, ground.g, ground.b); let ir = 0;
  for (const d of dirs) { if (d.y > 0) skyAt(d, cc); else { cc.set(sc.x * sy, sc.y * sy, sc.z * sy).multiplyScalar(.318).addScalar(.0); skyAt(V3(d.x, .25, d.z).normalize(), T); cc.add(T.multiplyScalar(.75)); cc.multiply(G); } if (tint) cc.multiply(tint); THREE.SphericalHarmonics3.getBasisAt(d, bs); for (let i = 0; i < 9; i++) sh[i].addScaledVector(cc, bs[i] * k * 4 * PI / n); if (d.y > 0) ir += (cc.x * .3 + cc.y * .6 + cc.z * .1) * d.y * 4 * PI / n; }
  /* eyes and cameras balance out most of the blue in open shade */ for (const c of sh) { const l = c.x * .3 + c.y * .6 + c.z * .1, q = .42; c.set(c.x + (l - c.x) * q, c.y + (l - c.y) * q, c.z + (l - c.z) * q); }
  return ir;
}
const T = V3(); let row = 0, first = true;
export function stepSky(sd, night, moonD, overc, force) { U.uTrueSun.value.copy(sd); if (force || first) { solve(0, SH, sd, night, moonD, overc); first = false; } else { solve(row, row + 8, sd, night, moonD, overc); row = (row + 8) % SH; } skyTex.needsUpdate = true; }

/* ---------- put a material into this world: air, cloud shadow, canopy shade, sky reflection, wet, snow, see-through ---------- */
const LB = THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=gCS;').replace(/(#if \( NUM_DIR_LIGHTS > 0 \)[\s\S]*?)RE_Direct\(/, '$1gDL=directLight.color;RE_Direct(');
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace('return mix( 1.0, shadow, shadowIntensity );', 'vec2 efd=abs(shadowCoord.xy-.5);shadow=mix(shadow,1.,smoothstep(.42,.495,max(efd.x,efd.y)));return mix( 1.0, shadow, shadowIntensity );');
export const SEE = `void seeThrough(vec3 w,float r0){float r=abs(r0);bool lf=r0<0.;vec3 a=uEye,b=uP+vec3(0.,1.05,0.),ab=b-a;float L=dot(ab,ab),t=clamp(dot(w-a,ab)/L,0.,1.);float d=length(w-(a+ab*t));float dc=length(w-a);float k=1.;if(lf){if(t<.93)k=smoothstep(r*.62,r*1.22,d*(1.+t*.25));k=min(k,smoothstep(1.5,3.1,dc));if(uSee>.5&&k<.999&&k<n3(w*4.2)*.62+n3(w*11.)*.30+.06)discard;}else{if(t<.9)k=smoothstep(r*.70,r*.98,d*(1.+t*.3));k=min(k,smoothstep(.5,1.0,dc));if(uSee>.5&&k<.999&&k<ign(gl_FragCoord.xy)*.98+.01)discard;}}`;
export function enroll(m, o = {}) {
  if (m.userData.enr) return m; m.userData.enr = 1; const was = m.onBeforeCompile, key0 = m.customProgramCacheKey ? m.customProgramCacheKey.bind(m) : null, kk = 'env' + JSON.stringify([o.see || 0, o.snow || 0, o.wet === 0 ? 0 : 1, o.spec ?? 1, o.sky ?? 1, o.k || '']);
  m.onBeforeCompile = function (s, r) {
    if (was) was.call(this, s, r); Object.assign(s.uniforms, U); if (o.uniforms) Object.assign(s.uniforms, o.uniforms);
    let f = s.fragmentShader; if (!f.includes('vViewPosition') && !f.includes('lights_physical_pars_fragment')) f = f.replace('#include <common>', '#include <common>\nvarying vec3 vViewPosition;');
    const NZ = /float h12\(/.test(f) ? NOISE.replace(/\bh12\b/g, 'zh12').replace(/\bh13\b/g, 'zh13').replace(/\bn3\b/g, 'zn3') : NOISE; f = f.replace('#include <common>', `#include <common>\nuniform mat4 uCamW;${NZ}${AIR}${/float h12\(/.test(f) ? SEE.replace(/\bn3\b/g, 'zn3') : SEE}\nfloat gCS=1.,gAO=1.;vec3 gDL=vec3(0.),gW=vec3(0.);${o.pars || ''}`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\ngW=(uCamW*vec4(-vViewPosition,1.)).xyz;gCS=cloudShade(gW);${o.see ? `seeThrough(gW,${(+o.see).toFixed(2)});` : ''}`)
      .replace('#include <lights_fragment_begin>', `${o.sky === 0 ? '' : 'gAO*=1.-.52*canopy(gW.xz)*smoothstep(4.5,.5,gW.y-uP.y);'}${LB}
        #if defined(RE_IndirectDiffuse)
        irradiance*=gAO*uAmbK;irradiance*=mix(vec3(1.10,1.06,.80),vec3(1.),smoothstep(.45,1.,gAO));irradiance+=uBolt*vec3(.7,.8,1.)*3.;
        #endif
        #if defined(RE_IndirectSpecular)
        {vec3 rv=(uCamW*vec4(reflect(-geometryViewDir,geometryNormal),0.)).xyz;float ro=material.roughness;vec3 up=skyRad(normalize(vec3(rv.x,max(rv.y,.04)+ro*.25,rv.z)));vec3 dn=(uSunC*max(uSunD.y,0.)*.05+skyRad(vec3(0.,1.,0.))*.18);radiance+=mix(dn,up,smoothstep(-ro*.9-.02,ro*.9+.02,rv.y))*gAO*uAmbK*${(+(o.spec ?? 1)).toFixed(2)};}
        #endif`)
      .replace('#include <fog_fragment>', 'gl_FragColor.rgb=airFog(gl_FragColor.rgb,gW);');
    if (o.wet !== 0) f = f.replace('#include <lights_physical_fragment>', 'diffuseColor.rgb*=1.-.28*uWet;roughnessFactor=mix(roughnessFactor,min(roughnessFactor,.32),uWet*.75);\n#include <lights_physical_fragment>');
    if (o.snow) f = f.replace('#include <lights_physical_fragment>', `{vec3 wn=(uCamW*vec4(normal,0.)).xyz;float sk=smoothstep(.25,.75,wn.y+(texture(uNz,gW.xz*.21).b-.5)*.9-(1.-uSnowC)*.9)*step(.01,uSnowC)*${(+o.snow).toFixed(2)};diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.96),sk);roughnessFactor=mix(roughnessFactor,.7,sk);}\n#include <lights_physical_fragment>`);
    if (o.frag) f = o.frag(f); s.fragmentShader = f; if (o.vert) s.vertexShader = o.vert(s.vertexShader);
  }; m.customProgramCacheKey = () => (key0 && was !== THREE.Material.prototype.onBeforeCompile ? key0() : '') + kk; return m;
}
/* ---------- picture stacks ---------- */
const cvs = document.createElement('canvas');
async function img(url) { for (let k = 0; k < 3; k++) { try { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); } catch (e) { if (k === 2) throw e; await new Promise(q => setTimeout(q, 400 * (k + 1))); } } }
export async function stack(urls, w, h, srgb, onp) {
  const n = urls.length, d = new Uint8Array(w * h * 4 * n); const c = cvs.getContext('2d', { willReadFrequently: true }); let q = Promise.resolve();
  await Promise.all(urls.map((u, i) => img(u).then(b => { q = q.then(() => { cvs.width = w; cvs.height = h; c.clearRect(0, 0, w, h); c.drawImage(b, 0, 0, w, h); d.set(c.getImageData(0, 0, w, h).data, w * h * 4 * i); b.close && b.close(); onp && onp(); }); return q; }))); await q;
  const t = new THREE.DataArrayTexture(d, w, h, n); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; t.onUpdate = () => { t.image.data = null; t.onUpdate = null; }; return t;
}
