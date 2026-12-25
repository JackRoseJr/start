/* What every surface shares: the haze, the sun's shade from dunes and scenery, time and wind.
   Produced by Jack Orville Rose Jr. */
import * as THREE from '../vendor/three.bundle.min.js';
import { quick } from './rng.js';
export { THREE };
const dt1 = (() => { const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.needsUpdate = true; return t; })();
const depth1 = (() => { const t = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType); t.compareFunction = THREE.LessEqualCompare; return t; })();
/* four seamless noises in one picture */
export const noiseTex = (() => {
  const n = 256, a = new Uint8Array(n * n * 4), r = quick(4242), out = [];
  for (let c = 0; c < 4; c++) { const f = new Float32Array(n * n); let amp = 1; for (let per = [4, 6, 8, 16][c]; per <= 128; per *= 2, amp *= .55) { const g = new Float32Array(per * per).map(() => r()); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n * per, v = y / n * per, i = Math.floor(u), j = Math.floor(v), p = u - i, q = v - j, s = p * p * (3 - 2 * p), t = q * q * (3 - 2 * q), I = (i + 1) % per, J = (j + 1) % per; f[y * n + x] += amp * ((g[j * per + i] * (1 - s) + g[j * per + I] * s) * (1 - t) + (g[J * per + i] * (1 - s) + g[J * per + I] * s) * t); } } let lo = 1e9, hi = -1e9; for (const v of f) { lo = Math.min(lo, v); hi = Math.max(hi, v); } out.push(f.map(v => (v - lo) / (hi - lo))); }
  for (let i = 0; i < n * n; i++) for (let c = 0; c < 4; c++) a[i * 4 + c] = out[c][i] * 255; const t = new THREE.DataTexture(a, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
})();
const v = (...a) => a.length === 2 ? new THREE.Vector2(...a) : a.length === 3 ? new THREE.Vector3(...a) : new THREE.Vector4(...a);
export const U = {
  uTime: { value: 0 }, uEye: { value: v(0, 0, 0) }, uAtm: { value: dt1 }, uFog: { value: v(.0005, 90, .3, 0) }, uFogC: { value: new THREE.Color(1, .8, .6) }, uSunDir: { value: v(0, 1, 0) }, uWind: { value: v(1, 0) }, uNoise: { value: noiseTex },
  uTN: { value: dt1 }, uTR: { value: v(0, 0, 1, 1) }, uTH: { value: dt1 }, uTC: { value: v(1, 1, 1, 1) }, uRD: { value: dt1 }, uFN: { value: dt1 }, uFR: { value: v(0, 0, 1, 1) }, uFH: { value: dt1 }, uFC: { value: v(1, 1, 1, 1) },
  uPS: { value: depth1 }, uPSM: { value: new THREE.Matrix4() }, uPSOn: { value: 0 }, uSandTint: { value: new THREE.Color(.6, .42, .25) }, uAmb: { value: 1 },
  uLampN: { value: 0 }, uLamp: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, uLampC: { value: new THREE.Color(1, .8, .55) },
};
export const emptyTex = dt1;
export const GL_SHARED = /* glsl */`
uniform float uTime, uPSOn, uAmb; uniform int uLampN; uniform vec4 uLamp[8]; uniform vec3 uLampC; uniform vec4 uFog, uTR, uFR; uniform vec3 uFogC, uSunDir, uSandTint; uniform vec2 uWind; uniform vec3 uEye;
uniform sampler2D uAtm, uNoise, uTN, uFN; uniform highp sampler2DShadow uPS; uniform highp mat4 uPSM;
vec2 atmUV(vec3 d){ float el=asin(clamp(d.y,-1.,1.)); return vec2(atan(d.z,d.x)*.15915494+.5, .5+.5*sign(el)*sqrt(abs(el)*.63661977)); }
vec3 atmAt(vec3 d){ return textureLod(uAtm,atmUV(d),0.).rgb; }
vec4 hazeOf(vec3 rel, float camY){ float L=length(rel); vec3 d=rel/max(L,1e-3); float h=uFog.y, k=d.y*L/h; float a=uFog.x*exp(-max(camY,-40.)/h)*L*(abs(k)>1e-3?(1.-exp(-k))/k:1.); a=1.-exp(-a);
  vec3 up=normalize(vec3(d.x,max(d.y,.0)+.018,d.z)); vec3 c=atmAt(up); float l=dot(c,vec3(.3,.5,.2)); c=mix(c,uFogC*l,uFog.z); return vec4(c,clamp(a,0.,1.)); }
float nearW(vec2 p){ vec2 e=min(p-uTR.xy, uTR.xy+1./uTR.zw-p); return smoothstep(4.,55.,min(e.x,e.y)); }
vec4 groundAt(vec2 p){ float w=nearW(p); vec4 f=texture(uFN,(p-uFR.xy)*uFR.zw); if(w<=0.) return f; return mix(f,texture(uTN,(p-uTR.xy)*uTR.zw),w); }
float propShade(vec3 w){ if(uPSOn<.5) return 1.; vec4 c=uPSM*vec4(w,1.); if(c.x<=0.||c.x>=1.||c.y<=0.||c.y>=1.||c.z>=1.) return 1.; vec2 t=.8/vec2(textureSize(uPS,0)); float z=c.z-.0006; return .25*(texture(uPS,vec3(c.xy+t*vec2(-.6,-.3),z))+texture(uPS,vec3(c.xy+t*vec2(.3,-.6),z))+texture(uPS,vec3(c.xy+t*vec2(.6,.3),z))+texture(uPS,vec3(c.xy+t*vec2(-.3,.6),z))); }
float sunSeen(vec3 w){ float g=groundAt(w.xz).z; if(g<=0.) return 0.; float d=distance(w,uEye); return g*(d<uFog.w?1.:mix(1.,propShade(w),smoothstep(uFog.w,uFog.w*1.25,d))); }
`;
const FOG_FRAG = /* glsl */`{ vec3 rl=-vViewPosition*mat3(viewMatrix); vec4 hz=hazeOf(rl,cameraPosition.y); gl_FragColor.rgb=mix(gl_FragColor.rgb,hz.rgb,hz.a); }`;
/* give a three.js material the shared weather. o.vert / o.frag: [ [text, replacement], ... ] */
export function patch(m, o = {}) {
  const extra = o.uniforms || {}; m.fog = false;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, extra); const add = (src, list) => { for (const [a, b] of list || []) { if (!src.includes(a)) console.warn('shader text missing:', a); src = src.replace(a, () => b); } return src; };
    s.vertexShader = add(s.vertexShader.replace('#include <common>', '#include <common>\n' + (o.vpars || '')), o.vert);
    let f = s.fragmentShader.replace('#include <common>', '#include <common>\n' + GL_SHARED + (o.fpars || ''));
    let L = THREE.ShaderChunk.lights_fragment_begin; const dir = 'getDirectionalLightInfo( directionalLight, directLight );'; L = L.replace(dir, dir + '\n#if UNROLLED_LOOP_INDEX == 0\n directLight.color *= sunVis;\n#endif\n');
    L = L.replace('#if defined( RE_IndirectDiffuse )', `#ifdef RE_Direct\n for(int i=0;i<8;i++){ if(i>=uLampN) break; vec3 lv=uLamp[i].xyz-posW; float ld=length(lv); if(ld>70.) continue; directLight.direction=normalize(mat3(viewMatrix)*lv); directLight.color=uLampC*uLamp[i].w/(1.+ld*ld*.035)*smoothstep(70.,30.,ld); directLight.visible=true; RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight ); }\n#endif\n#if defined( RE_IndirectDiffuse )`);
    f = add(f, o.frag); f = f.replace('#include <lights_fragment_begin>', `vec3 relW=-vViewPosition*mat3(viewMatrix); vec3 posW=relW+cameraPosition; ${o.shade || 'float sunVis=sunSeen(posW+vec3(0.,.15,0.));'}\n` + L);
    f = f.replace('#include <fog_fragment>', 'gl_FragColor.rgb=clamp(gl_FragColor.rgb,vec3(0.),vec3(180.));' + (o.nofog ? '' : FOG_FRAG)); if (o.alpha !== undefined) f = f.replace('#include <dithering_fragment>', `gl_FragColor.a=${o.alpha};`); s.fragmentShader = f; m.userData.shader = s;
  };
  const key = JSON.stringify([o.vpars, o.vert, o.fpars, o.frag, o.shade, o.nofog, o.alpha]); m.customProgramCacheKey = () => key; return m;
}
export const lin = c => new THREE.Color(c); // hex in, linear light out
