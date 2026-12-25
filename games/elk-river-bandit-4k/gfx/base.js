/* Shared air: every material in the game sees the same haze, sun and weather. Produced by Jack Orville Rose Jr. */
import * as THREE from 'three';
export { THREE };
export const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const rng = s => { let a = (s >>> 0) || 1; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const col = (h, s = 1) => new THREE.Color(h).multiplyScalar(s), hash = (a, b = 0) => { const q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); };
export function vnoise(x, y) { const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, f = t => t * t * (3 - 2 * t), a = f(u), b = f(v); return lerp(lerp(hash(X, Y), hash(X + 1, Y), a), lerp(hash(X, Y + 1), hash(X + 1, Y + 1), a), b); }
export const fbm = (x, y, o = 4) => { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x, y); n += a; x = x * 2.03 + 11.3; y = y * 2.03 + 7.7; a *= .5; } return s / n; }, ridge = (x, y, o = 5) => { let s = 0, a = .5, n = 0, w = 1; for (let i = 0; i < o; i++) { let v = 1 - Math.abs(vnoise(x, y) * 2 - 1); v *= v * w; w = clamp(v * 1.8, 0, 1); s += a * v; n += a; x = x * 2.05 + 3.1; y = y * 2.05 + 9.2; a *= .5; } return s / n; };
/* one set of values, read by every shader */
const V3 = (x = 0, y = 0, z = 0) => ({ value: new THREE.Vector3(x, y, z) }), C = (r, g, b) => ({ value: new THREE.Color(r, g, b) }), F = v => ({ value: v });
export const AIR = { uFogA: C(.5, .6, .7), uFogS: C(1, .8, .6), uSunDir: V3(.4, .5, -.6), uFogD: F(.01), uFogH: F(.12), uFogY: F(0), uFogG: F(.5), uT: F(0), uWet: F(0), uSnow: F(0), uWind: F(1), uUnder: F(0), uCaust: { value: null }, uGapN: F(0), uGap: { value: Array.from({ length: 8 }, () => new THREE.Vector2()) }, uOff: F(0), uNightA: F(0) };
export const AIRP = `uniform vec3 uFogA,uFogS,uSunDir;uniform float uFogD,uFogH,uFogY,uFogG,uT,uWet,uSnow,uWind,uUnder;`;
export const FOGF = `vec3 airFog(vec3 c,vec3 r){float d=length(r);vec3 v=r/max(d,1e-4);float y0=cameraPosition.y-uFogY;float k=uFogH;float a=v.y*k;float od=uFogD*exp(-max(y0,-4.)*k)*(abs(a)>1e-4?(1.-exp(-clamp(a*d,-60.,60.)))/a:d);od=max(od,0.)+uFogD*d*.10;float f=1.-exp(-od);float s=max(dot(v,uSunDir),0.);vec3 fc=mix(uFogA,uFogS,clamp(pow(s,6.)*.75+pow(s,48.)*.5,0.,1.));return mix(c,fc,f);}`;
const K = THREE.ShaderChunk;
K.fog_pars_vertex = '#ifdef USE_FOG\nvarying vec3 vAir;\n#endif'; K.fog_vertex = '#ifdef USE_FOG\nvAir=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;\n#endif';
K.fog_pars_fragment = `#ifdef USE_FOG\nvarying vec3 vAir;\n${AIRP}\n${FOGF}\n#endif`; K.fog_fragment = '#ifdef USE_FOG\n#ifndef NOFOG\ngl_FragColor.rgb=airFog(gl_FragColor.rgb,vAir);\n#endif\n#endif';
export const air = s => { Object.assign(s.uniforms, AIR); return s; };
/* give the haze to materials that never asked for it, and to those with shaders of their own */
const own = Object.getOwnPropertyDescriptor(THREE.Material.prototype, 'onBeforeCompile'); void own;
Object.defineProperty(THREE.Material.prototype, 'onBeforeCompile', { configurable: true, get() { return this._obc || air; }, set(f) { const g = function (s, r) { air(s); f.call(this, s, r); }; g.toString = () => f.toString(); this._obc = g; } });
export const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb2(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn2(p);p=p*2.03+7.1;a*=.5;}return s/.9375;}`;
export const FSV = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const fsq = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)).setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)), null), fsc = new THREE.Scene(), fcam = new THREE.Camera(); fsq.frustumCulled = false; fsc.add(fsq); fsc.matrixWorldAutoUpdate = false;
export function blit(r, mat, target) { fsq.material = mat; const ac = r.autoClear; r.autoClear = false; r.setRenderTarget(target); r.render(fsc, fcam); r.autoClear = ac; }
export const pass = (fs, u, o = {}) => { const m = new THREE.ShaderMaterial(Object.assign({ uniforms: u, vertexShader: FSV, fragmentShader: 'varying vec2 vUv;\n' + fs, depthTest: false, depthWrite: false, fog: false, toneMapped: false }, o)); return m; };
