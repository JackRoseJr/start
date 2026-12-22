// Renderer, lighting, procedural textures, shared materials, sky, water, particles and the post chain.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { V, clamp, lerp, G, Save, TAU, damp } from './core.js';
import { GAME } from './game.js';

// uniforms every material shares
export const U = {
  uTime: { value: 0 }, uSun: { value: V(0, 1, 0) }, uSunCol: { value: new THREE.Color() }, uFogCol: { value: new THREE.Color() }, uFogSun: { value: new THREE.Color() },
  uFogD: { value: .008 }, uFogY: { value: -4 }, uFogH: { value: 5 }, uFogLow: { value: .6 }, uP: { value: V() }, uRim: { value: new THREE.Color() },
};
const HEAD = `uniform float uTime;uniform vec3 uSun;uniform vec3 uSunCol;uniform vec3 uFogCol;uniform vec3 uFogSun;uniform float uFogD;uniform float uFogY;uniform float uFogH;uniform float uFogLow;uniform vec3 uP;uniform vec3 uRim;varying vec3 vWPos;`;
// One bad pixel would be smeared over the whole screen by the glow, so none may leave a material.
const SAFE = 'if(!(gl_FragColor.r+gl_FragColor.g+gl_FragColor.b<1e6))gl_FragColor.rgb=uFogCol;gl_FragColor.rgb=clamp(gl_FragColor.rgb,vec3(0.),vec3(60.));';
const FOG = `{vec3 fv=vWPos-cameraPosition;float fd=length(fv);vec3 fdir=fv/fd;float f=1.-exp(-pow(fd*uFogD,1.6));
  float lo=smoothstep(uFogY+uFogH,uFogY-uFogH,vWPos.y)*uFogLow*(1.-exp(-fd*.05));f=max(f,lo);
  vec3 fc=mix(uFogCol,uFogSun,pow(max(dot(fdir,uSun),0.),5.)*.85);gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,clamp(f,0.,1.));${SAFE}}`;

/** Adds fog, rim light, wind, leaf glow and textured surfaces to a stock material. */
export function patch(m, o = {}) {
  const own = {}; if (o.tri) { own.tTop = { value: tex(o.tri[0]) }; own.tSide = { value: tex(o.tri[1]) }; own.uTS = { value: new THREE.Vector2(o.ts ?? .28, o.ss ?? .2) }; own.uBump = { value: o.bump ?? 1 }; }
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, own);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${HEAD}\n${o.tri ? 'varying vec3 vTP;varying vec3 vTN;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        ${o.tri ? 'vTP=position;vTN=dot(normal,normal)<1e-6?vec3(0.,1.,0.):normal;' : ''}
        ${o.wind ? `{float sw=uv.y;vec3 ip=vec3(0.);
          #ifdef USE_INSTANCING
          ip=instanceMatrix[3].xyz;
          #endif
          float ph=ip.x*.35+ip.z*.27;float g=sin(uTime*1.3+ph)+.5*sin(uTime*3.1+ph*2.7+position.x*2.);
          transformed.x+=g*sw*${(o.wind * .09).toFixed(3)};transformed.z+=cos(uTime*1.7+ph)*sw*${(o.wind * .06).toFixed(3)};
          ${o.push ? 'float pd=distance(ip.xz,uP.xz);float pu=(1.-smoothstep(.2,1.2,pd))*step(abs(ip.y-uP.y),1.);transformed.y*=1.-.65*pu;' : ''}}` : ''}`)
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nif(dot(objectNormal,objectNormal)<1e-6)objectNormal=vec3(0.,1.,0.);')
      .replace('#include <fog_vertex>', 'vWPos=transpose(mat3(viewMatrix))*mvPosition.xyz+cameraPosition;');
    let f = s.fragmentShader.replace('#include <common>', `#include <common>\n${HEAD}\n${o.tri ? 'varying vec3 vTP;varying vec3 vTN;uniform sampler2D tTop;uniform sampler2D tSide;uniform vec2 uTS;uniform float uBump;uniform mat3 normalMatrix;vec3 triN;' : ''}`);
    if (o.tri) {
      f = f.replace('#include <color_fragment>', `#include <color_fragment>
        vec3 tn=normalize(vTN);vec3 bw=pow(abs(tn),vec3(4.));bw/=bw.x+bw.y+bw.z;
        vec4 ax=texture2D(tSide,vTP.zy*uTS.y),az=texture2D(tSide,vTP.xy*uTS.y),ay=texture2D(tTop,vTP.xz*uTS.x);
        float mac=texture2D(tSide,vTP.xz*.021+vTP.y*.013).b;
        float hh=ax.b*bw.x+az.b*bw.z+ay.b*bw.y;
        diffuseColor.rgb*=${o.soft ? 'mix(.88,1.1,hh)' : 'mix(.5,1.42,hh)*mix(.78,1.2,mac)'};
        triN=uBump*(vec3(0.,ax.g*2.-1.,ax.r*2.-1.)*bw.x+vec3(az.r*2.-1.,az.g*2.-1.,0.)*bw.z+vec3(ay.r*2.-1.,0.,ay.g*2.-1.)*bw.y);`)
        .replace('#include <normal_fragment_maps>', 'normal=normalize(normal+normalMatrix*triN);')
        .replace('#include <roughnessmap_fragment>', `float roughnessFactor=clamp(roughness*mix(1.15,.8,hh),.04,1.);`);
      if (o.spark) f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        {vec3 cell=floor(vWPos*28.);float r=fract(sin(dot(cell,vec3(12.98,78.23,37.71)))*43758.5);float tw=fract(r*17.+dot(normalize(vWPos-cameraPosition),vec3(9.,7.,11.)));
        totalEmissiveRadiance+=uSunCol*step(.985,r)*smoothstep(.93,1.,tw)*bw.y*1.6;}`);
    }
    f = f.replace('#include <opaque_fragment>', `
      ${o.rim ? `outgoingLight+=uRim*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6)*${o.rim.toFixed(2)};` : ''}
      ${o.leaf ? `{float bk=pow(max(dot(normalize(vWPos-cameraPosition),uSun),0.),2.);outgoingLight+=diffuseColor.rgb*uSunCol*(bk*.55+.07)*${o.leaf.toFixed(2)};}` : ''}
      #include <opaque_fragment>`).replace('#include <fog_fragment>', FOG);
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => JSON.stringify({ ...o, tri: !!o.tri, bump: 0, ts: 0, ss: 0 });
  return m;
}

// ---------- tileable procedural textures: rg = normal, b = height ----------
const SZ = 512, cache = {};
function tnoise(u, v, p, s) { // tileable value noise, period p
  const x = u * p, y = v * p, xi = Math.floor(x), yi = Math.floor(y); let a = x - xi, b = y - yi; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
  const h = (i, j) => { i = ((i % p) + p) % p; j = ((j % p) + p) % p; let k = Math.imul(i + s * 57, 374761393) + Math.imul(j + s * 131, 668265263); k = Math.imul(k ^ (k >>> 13), 1274126177); return ((k ^ (k >>> 16)) >>> 0) / 4294967296; };
  return lerp(lerp(h(xi, yi), h(xi + 1, yi), a), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), a), b);
}
const tf = (u, v, p, s, o = 4) => { let r = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { r += a * tnoise(u, v, p, s + i); n += a; a *= .55; p *= 2; } return r / n; };
function vor(u, v, p, s) {
  const x = u * p, y = v * p, xi = Math.floor(x), yi = Math.floor(y); let a = 9, b = 9, id = 0;
  for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) {
    const cx = ((xi + i) % p + p) % p, cy = ((yi + j) % p + p) % p; let k = Math.imul(cx + s * 57, 374761393) + Math.imul(cy + s * 131, 668265263); k = Math.imul(k ^ (k >>> 13), 1274126177);
    const h = ((k ^ (k >>> 16)) >>> 0), dx = xi + i + (h & 1023) / 1023 * .8 + .1 - x, dy = yi + j + ((h >>> 10) & 1023) / 1023 * .8 + .1 - y, d = Math.sqrt(dx * dx + dy * dy);
    if (d < a) { b = a; a = d; id = h; } else if (d < b) b = d;
  } return [a, b, (id >>> 20) / 4095];
}
const st = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const HF = {
  grass: [(u, v) => { const w = tf(u, v, 6, 3, 2); return .25 * tf(u, v, 4, 1) + .75 * Math.pow(tf(u + w * .05, v, 40, 7, 2), 1.4) * (0.6 + .6 * tnoise(u * 1, v, 90, 5)); }, 5],
  rock: [(u, v) => { const [a, b, c] = vor(u + .06 * tf(u, v, 5, 2), v + .06 * tf(u, v, 5, 9), 6, 4); return .45 * st(0, .16, b - a) * (.6 + .4 * c) + .4 * (1 - Math.abs(2 * tf(u, v, 5, 6, 5) - 1)) + .15 * tf(u, v, 40, 3, 2); }, 7],
  snow: [(u, v) => .5 * tf(u, v, 4, 2, 3) + .35 * tf(u, v, 14, 8, 3) + .15 * tf(u, v, 90, 1, 1), 2.6],
  ice: [(u, v) => { const [a, b] = vor(u + .05 * tf(u, v, 4, 1), v, 5, 8), [c, d] = vor(u, v, 11, 3); return .55 + .3 * tf(u, v, 3, 3, 3) - .5 * (1 - st(0, .035, b - a)) - .22 * (1 - st(0, .03, d - c)); }, 2],
  brick: [(u, v) => { const r = Math.floor(v * 8), x = u * 5 + (r % 2) * .5, fx = x - Math.floor(x), fy = v * 8 - r, id = tnoise(((Math.floor(x) % 5) + .5) / 5, (r + .5) / 8, 40, 5), n = tf(u, v, 24, 4, 3); const e = st(.0, .09, Math.min(fx, 1 - fx) * 1.6 + n * .03 - .015) * st(0, .13, Math.min(fy, 1 - fy) + n * .05 - .025); return e * (.45 + .3 * id) + .25 * n; }, 7],
  plate: [(u, v) => { const x = u * 3, y = v * 3, fx = x - Math.floor(x), fy = y - Math.floor(y), m = Math.min(fx, 1 - fx, fy, 1 - fy); let h = .55 * st(0, .025, m) + .1 * tf(u, v, 30, 2, 2) + .18 * tf(u, v, 5, 6, 3); const rx = Math.min(fx, 1 - fx) - .1, ry = Math.min(fy, 1 - fy) - .1, d = Math.hypot(rx, ry); return h + .22 * st(.035, .02, d); }, 6],
  tile: [(u, v) => { const [a, b, c] = vor(u, v, 7, 12); return st(.02, .16, b - a) * (.5 + .3 * c) + .2 * tf(u, v, 30, 4, 3); }, 6],
  bark: [(u, v) => { const w = tf(u, v, 4, 2, 3) * .12; return Math.pow(Math.abs(2 * tf(u + w, v * .5 + .5 * v, 1, 1, 1) - 1), 1) * .1 + .9 * tnoise(u + w, 0.5 * tnoise(u, v, 6, 3), 22, 4) * (.7 + .5 * tf(u, v, 16, 5, 2)); }, 6],
  plank: [(u, v) => { const n = Math.floor(u * 5), f = u * 5 - n; return st(0, .06, Math.min(f, 1 - f)) * (.55 + .25 * tnoise((n + .5) / 5, .5, 5, 3)) + .2 * tnoise(u, v * 1, 60, 6) * tnoise(u, v, 6, 2); }, 5],
  soft: [(u, v) => .5 * tf(u, v, 7, 2, 3) + .5 * tf(u, v, 40, 5, 2), 1.6],
};
export function tex(k) {
  if (cache[k]) return cache[k];
  const [fn, str] = HF[k], h = new Float32Array(SZ * SZ), d = new Uint8Array(SZ * SZ * 4); let lo = 9, hi = -9;
  for (let y = 0, i = 0; y < SZ; y++) for (let x = 0; x < SZ; x++, i++) { const q = fn(x / SZ, y / SZ); h[i] = q; if (q < lo) lo = q; if (q > hi) hi = q; }
  for (let y = 0, i = 0; y < SZ; y++) for (let x = 0; x < SZ; x++, i++) {
    const at = (a, b) => h[((b + SZ) % SZ) * SZ + (a + SZ) % SZ], nx = clamp((at(x - 1, y) - at(x + 1, y)) * str, -1, 1), ny = clamp((at(x, y - 1) - at(x, y + 1)) * str, -1, 1);
    d[i * 4] = nx * 127 + 128; d[i * 4 + 1] = ny * 127 + 128; d[i * 4 + 2] = (h[i] - lo) / (hi - lo) * 255; d[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(d, SZ, SZ); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  return cache[k] = t;
}

// ---------- shared materials ----------
const mats = {};
const mk = (k, f) => mats[k] ??= f();
const std = p => new THREE.MeshStandardMaterial(p);
export const M = {
  terrain: (top, side, o = {}) => mk('t' + top + side + JSON.stringify(o), () => patch(std({ vertexColors: true, roughness: o.rough ?? .92, metalness: o.metal ?? 0, envMapIntensity: o.env ?? .5 }), { tri: [top, side], ts: o.ts, ss: o.ss, bump: o.bump ?? .9, spark: o.spark, rim: o.rim ?? .12 })),
  leaf: () => mk('leaf', () => patch(std({ vertexColors: true, roughness: .62, side: THREE.DoubleSide, envMapIntensity: .45 }), { wind: 1, leaf: 1 })),
  grass: () => mk('grass', () => patch(std({ vertexColors: true, roughness: .8, side: THREE.DoubleSide, envMapIntensity: .3 }), { wind: 1, leaf: .9, push: 1 })),
  skin: () => mk('skin', () => patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .5, clearcoat: .35, clearcoatRoughness: .45, sheen: .35, sheenRoughness: .5, sheenColor: 0xffffff, envMapIntensity: .8 }), { tri: ['soft', 'soft'], ts: 2.2, ss: 2.2, bump: .1, soft: 1, rim: .7 })),
  toy: () => mk('toy', () => patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .42, clearcoat: .5, clearcoatRoughness: .3, envMapIntensity: .9 }), { rim: .5 })),
  fur: () => mk('fur', () => patch(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .95, sheen: 1, sheenRoughness: .4, sheenColor: 0xffe8d0, envMapIntensity: .5 }), { tri: ['grass', 'grass'], ts: 1.9, ss: 1.9, bump: .5, soft: 1, rim: .55 })),
  metal: () => mk('metal', () => patch(std({ vertexColors: true, roughness: .34, metalness: .85, envMapIntensity: 1.3 }), { tri: ['soft', 'soft'], ts: .8, ss: .8, bump: .3, soft: 1, rim: .3 })),
  wood: () => mk('wood', () => patch(std({ vertexColors: true, roughness: .8, envMapIntensity: .4 }), { tri: ['plank', 'plank'], ts: .45, ss: .45, bump: .9, rim: .15 })),
  flat: (c, o = {}) => mk('f' + c + JSON.stringify(o), () => patch(std({ color: c, roughness: .5, ...o }), { rim: .3 })),
  glow: (c, i = 2) => mk('g' + c + i, () => patch(new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i) }), {})),
  glass: c => mk('gl' + c, () => patch(new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: .32, roughness: .05, metalness: 0, clearcoat: 1, envMapIntensity: 2.2, side: THREE.FrontSide, depthWrite: false }), { rim: 1.4 })),
  crystal: c => mk('cr' + c, () => patch(new THREE.MeshPhysicalMaterial({ color: c, roughness: .08, metalness: .05, clearcoat: 1, emissive: c, emissiveIntensity: .28, envMapIntensity: 1.8, flatShading: true }), { rim: 1.1 })),
  window: () => mk('win', () => patch(new THREE.MeshBasicMaterial({ vertexColors: true }), {})),
};

// ---------- sky ----------
const SKYF = `varying vec3 vD;uniform float uTime;uniform vec3 uSun,uSunCol,uTop,uMid,uLow,uRidge,uFogCol,uFogSun;uniform float uCloud,uStars,uAur,uMoon,uRid,uMs,uBite;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+17.;a*=.5;}return s;}
void main(){vec3 d=normalize(vD);float y=d.y;vec3 c=mix(uLow,uMid,smoothstep(-.05,.22,y));c=mix(c,uTop,smoothstep(.15,.85,y));
 float sd=max(dot(d,uSun),0.);
 if(uStars>0.&&y>0.){vec2 q=d.xz/(y+.35)*38.;vec2 g=floor(q),f=fract(q)-.5;float r=h2(g);vec2 o=vec2(h2(g+3.),h2(g+7.))-.5;float s=smoothstep(.09,0.,length(f-o*.7))*step(.72,r);c+=s*uStars*(.6+.4*sin(uTime*2.+r*40.))*vec3(.9,.95,1.1)*1.6*smoothstep(0.,.25,y);}
 if(uAur>0.&&y>0.02){float x=d.x/(y+.25);float w=fb(vec2(x*1.4+uTime*.03,uTime*.05));float b=exp(-pow((y-.34-.16*w-.05*sin(x*3.+uTime*.2))*7.5,2.));float ray=.45+.55*n2(vec2(x*16.+w*7.,uTime*.4));c+=uAur*b*ray*mix(vec3(.1,.95,.55),vec3(.55,.25,1.),smoothstep(.28,.55,y))*1.2;}
 if(uMoon>0.){float m=smoothstep(uMs,uMs+.0004,sd);if(uBite>0.){vec3 mr=normalize(cross(vec3(0.,1.,0.),uSun)),mu=cross(uSun,mr);float R=sqrt(2.*(1.-uMs));vec2 q=vec2(dot(d,mr),dot(d,mu))/R;for(int i=0;i<5;i++){float a=.35+float(i)*.36;m*=smoothstep(.0,.03,length(q-vec2(cos(a),sin(a))*(1.32-.42*uBite))-.36);}}vec3 mc=vec3(1.,.95,.8)*(.9+.25*fb(d.xy*60.));c+=uSunCol*(pow(sd,60.)*.22+pow(sd,500.)*.35)*(1.-m);c=mix(c,mc*mix(1.05,.72,smoothstep(.12,.4,fb(d.xy*22.))),m*uMoon);}
 else{c+=uSunCol*(pow(sd,900.)*7.+pow(sd,90.)*.5+pow(sd,8.)*.16);}
 if(uCloud>0.&&y>0.){vec2 p=d.xz/(y+.12)*1.1+uTime*.006;float n=fb(p*1.3+fb(p*2.)*.6);float k=smoothstep(.62-.3*uCloud,.95,n+.12);float lit=clamp(.55+(n-fb(p*1.3+uSun.xz*.22+fb(p*2.)*.6))*2.4,0.,1.);vec3 cc=mix(uMid*.72,uMoon>0.?uMid*1.1+uLow*.35:vec3(1.)*.55+uSunCol*.5,lit);c=mix(c,cc,k*smoothstep(.0,.16,y)*.92);}
 float az=atan(d.x+1e-5,-d.z);
 for(int i=0;i<3;i++){float fi=float(i);float r=.17-fi*.05+(.15-fi*.03)*(fb(vec2(az*(3.+fi*2.2)+fi*9.,fi*4.))-.5)*1.7;float m=smoothstep(r+.004,r-.004,y)*uRid;vec3 rc=mix(mix(uFogCol,uFogSun,pow(sd,4.)*.7),uRidge,.22+.24*fi);rc=mix(uFogCol,rc,smoothstep(-.08,.14,y)*.7+.3);c=mix(c,rc,m);}
 c=mix(c,mix(uFogCol,uFogSun,pow(sd,4.)*.6),smoothstep(.02,-.14,y));
 gl_FragColor=vec4(clamp(c,vec3(0.),vec3(60.)),1.);}`;
export function makeSky(t) {
  const C = c => new THREE.Color(c), u = { ...U, uTop: { value: C(t.top) }, uMid: { value: C(t.mid) }, uLow: { value: C(t.low) }, uRidge: { value: C(t.ridge) }, uCloud: { value: t.cloud ?? .5 }, uStars: { value: t.stars ?? 0 }, uAur: { value: t.aurora ?? 0 }, uMoon: { value: t.moon ?? 0 }, uRid: { value: t.rid ?? 1 }, uMs: { value: t.moonSize ?? .9972 }, uBite: { value: typeof t.bite === 'function' ? t.bite() : t.bite ?? 0 } };
  const m = new THREE.Mesh(new THREE.SphereGeometry(600, 48, 32), new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader: SKYF }));
  m.frustumCulled = false; m.renderOrder = -10; return m;
}

// ---------- water / cloud sea ----------
export function makeWater(t, y) {
  const C = c => new THREE.Color(c), clouds = t.kind === 'cloud';
  const mat = new THREE.ShaderMaterial({
    transparent: false, uniforms: { ...U, uA: { value: C(t.a) }, uB: { value: C(t.b) }, uSky: { value: C(t.sky) }, tN: { value: tex('soft') }, tI: { value: tex('ice') } },
    vertexShader: 'varying vec3 vWPos;void main(){vec4 w=modelMatrix*vec4(position,1.);vWPos=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: HEAD + `uniform vec3 uA,uB,uSky;uniform sampler2D tN,tI;void main(){vec2 p=vWPos.xz;vec3 vd=normalize(cameraPosition-vWPos);vec3 c;
      ${clouds ? `float n=texture2D(tN,p*.012+uTime*.004).b*.6+texture2D(tN,p*.03-uTime*.007).b*.4;float n2=texture2D(tN,(p+uSun.xz*6.)*.012+uTime*.004).b;c=mix(uA,uB,smoothstep(.3,.75,n));c+=uSunCol*max(0.,n-n2)*.7;`
      : `vec2 a=texture2D(tN,p*.05+uTime*vec2(.012,.02)).rg,b=texture2D(tN,p*.13-uTime*vec2(.03,.011)).rg;vec3 n=normalize(vec3((a.x+b.x-1.)*1.6,1.,(a.y+b.y-1.)*1.6));
      float fr=.04+.96*pow(1.-max(dot(n,vd),0.),4.);float dp=texture2D(tN,p*.011).b;c=mix(uA,uB,dp*.7+n.x*.3);c=mix(c,uSky,fr*.85);
      vec3 h=normalize(vd+uSun);c+=uSunCol*pow(max(dot(n,h),0.),220.)*3.;
      float fo=texture2D(tI,p*.07+n.xz*.06+uTime*.01).b;c+=vec3(.75)*smoothstep(.36,.12,fo)*${t.foam ?? '.5'};`}
      gl_FragColor=vec4(c,1.);${FOG}}`,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400).rotateX(-Math.PI / 2), mat); m.position.y = y; return m;
}

// ---------- particles ----------
const PMAX = 1600;
export class Fx {
  constructor() {
    this.n = 0; this.i = 0; this.p = Array.from({ length: PMAX }, () => ({ l: 0 }));
    const g = this.g = new THREE.BufferGeometry(); this.a = new Float32Array(PMAX * 3); this.c = new Float32Array(PMAX * 4); this.s = new Float32Array(PMAX * 2);
    g.setAttribute('position', new THREE.BufferAttribute(this.a, 3)); g.setAttribute('pc', new THREE.BufferAttribute(this.c, 4)); g.setAttribute('ps', new THREE.BufferAttribute(this.s, 2));
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uH: { value: 900 } },
      vertexShader: 'attribute vec4 pc;attribute vec2 ps;varying vec4 vC;varying float vK;uniform float uH;void main(){vC=pc;vK=ps.y;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=ps.x*uH/max(.1,-m.z);}',
      fragmentShader: `varying vec4 vC;varying float vK;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),a;float add=0.;
        if(vK<.5){a=smoothstep(1.,.1,r);a*=a;add=1.;}else if(vK<1.5){float s=abs(p.x*p.y);a=smoothstep(.09,0.,s)*smoothstep(1.,.2,r)+smoothstep(.4,0.,r);add=1.;}
        else if(vK<2.5){a=smoothstep(1.,.35,r)*.8;}else if(vK<3.5){a=step(abs(p.x),.8)*step(abs(p.y),.55);float f=smoothstep(.1,.0,abs(p.y+.55-abs(1.-abs(p.x)-.2)*.9));gl_FragColor=vec4(mix(vC.rgb,vec3(.55,.35,.3),f*.7)*a*vC.a,a*vC.a);return;}
        else if(vK<4.5){a=smoothstep(1.,.82,r)*smoothstep(.6,.8,r);add=1.;}
        else if(vK<5.5){float b=1.-smoothstep(.42,.5,r),w=step(.36,abs(p.x))*step(abs(p.y),(abs(p.x)-.25)*.75)*step(abs(p.x),.95);a=max(b,w);vec3 k=mix(vC.rgb,vec3(1.,.95,.85),step(.5,fract(p.x*1.6+p.y*1.6))*b*.8);gl_FragColor=vec4(k*a*vC.a,a*vC.a);return;}
        else{vec2 q=vec2(abs(p.x),p.y);float w=step(q.y,.35-q.x*.25+.22*sin(q.x*9.))*step(-.12-.34*abs(sin(q.x*7.5))*(1.-q.x),q.y)*step(q.x,.95);float h=1.-step(.22,length(vec2(q.x,q.y-.12)));float e=step(abs(q.x-.12),.07)*step(.2,q.y)*step(q.y,.46);a=clamp(w+h+e,0.,1.);gl_FragColor=vec4(vC.rgb*a*vC.a,a*vC.a);return;}
        a=clamp(a,0.,1.)*vC.a;gl_FragColor=vec4(vC.rgb*a,a*(1.-add));}`,
    });
    this.m = new THREE.Points(g, this.mat); this.m.frustumCulled = false; this.m.renderOrder = 5;
  }
  /** kind: 0 glow, 1 star, 2 puff, 3 envelope, 4 ring, 5 wrapped sweet, 6 bat */
  emit(o) {
    let n = o.n ?? 1; const less = Save.o.dots / 100; if (less < 1 && !o.keep) n = n > 1 ? Math.ceil(n * less) : Math.random() < less ? 1 : 0;
    for (let i = 0; i < n; i++) {
      const p = this.p[this.i = (this.i + 1) % PMAX], a = Math.random() * TAU, e = Math.random() * 2 - 1, s = (o.sp ?? 3) * (.4 + .6 * Math.random()), r = Math.sqrt(1 - e * e);
      p.x = o.p.x + (Math.random() - .5) * (o.box ?? .2); p.y = o.p.y + (Math.random() - .5) * (o.box ?? .2); p.z = o.p.z + (Math.random() - .5) * (o.box ?? .2);
      p.vx = Math.cos(a) * r * s + (o.v?.x ?? 0); p.vy = (o.flat ? 0 : e * s) + (o.v?.y ?? 0); p.vz = Math.sin(a) * r * s + (o.v?.z ?? 0);
      p.l = p.L = (o.life ?? .7) * (.6 + .4 * Math.random()); p.z0 = o.size ?? .3; p.z1 = o.end ?? 0; p.g = o.g ?? 0; p.dr = o.drag ?? 1.5; p.k = o.kind ?? 0;
      const c = col.set(Array.isArray(o.c) ? o.c[Math.floor(Math.random() * o.c.length)] : o.c ?? 0xffffff), b = o.b ?? 1; p.r = c.r * b; p.gg = c.g * b; p.b = c.b * b; p.o = o.a ?? 1;
    }
  }
  update(dt) {
    const { a, c, s } = this; let j = 0;
    for (const p of this.p) {
      if (p.l <= 0) continue; p.l -= dt; const d = Math.exp(-p.dr * dt); p.vx *= d; p.vy = p.vy * d - p.g * dt; p.vz *= d; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const t = clamp(p.l / p.L); a[j * 3] = p.x; a[j * 3 + 1] = p.y; a[j * 3 + 2] = p.z; c[j * 4] = p.r; c[j * 4 + 1] = p.gg; c[j * 4 + 2] = p.b; c[j * 4 + 3] = p.o * Math.min(1, t * 2.2); s[j * 2] = lerp(p.z1, p.z0, t); s[j * 2 + 1] = p.k; j++;
    }
    this.g.setDrawRange(0, j); for (const k of ['position', 'pc', 'ps']) this.g.attributes[k].needsUpdate = true;
  }
}
const col = new THREE.Color();

/** Drifting motes that wrap around the camera: pollen, snow or embers. */
export function makeMotes(t) {
  const n = t.n, a = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) a[i] = Math.random();
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: t.snow ? THREE.NormalBlending : THREE.AdditiveBlending,
    uniforms: { ...U, uC: { value: new THREE.Color(t.c).multiplyScalar(t.b ?? 1) }, uV: { value: V(...t.v) }, uS: { value: t.s }, uH: { value: 900 } },
    vertexShader: `uniform float uTime,uS,uH;uniform vec3 uV;varying float vA;void main(){vec3 B=vec3(44.,22.,44.);vec3 w=position*B+uV*uTime+vec3(sin(uTime*.6+position.y*40.),cos(uTime*.5+position.x*40.),sin(uTime*.4+position.z*50.))*.6;
      vec3 o=cameraPosition-B*.5+vec3(0.,0.,-14.);w=mod(w-o,B)+o;vec4 m=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*m;float r=fract(position.x*91.7);gl_PointSize=uS*(.5+r)*uH/max(1.,-m.z);vA=${t.snow ? '.85' : '(.35+.65*sin(uTime*(1.+r*2.)+r*40.))'}*smoothstep(1.,3.,-m.z)*smoothstep(38.,20.,-m.z);}`,
    fragmentShader: 'uniform vec3 uC;varying float vA;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(uC,smoothstep(1.,.2,r)*max(vA,0.));}',
  })); m.frustumCulled = false; m.renderOrder = 6; return m;
}

// ---------- colour blindness ----------
// Work out what each kind of colour blindness loses (Machado, Oliveira and Fernandes, 2009) and move it into colours that can be seen.
const LOSS = {
  protan: [.152286, 1.052583, -.204868, .114503, .786281, .099216, -.003882, -.048116, 1.051998],
  deutan: [.367322, .860646, -.227968, .280085, .672501, .047413, -.01182, .04294, .968881],
  tritan: [1.255528, -.076749, -.178779, -.078411, .930809, .147602, .004733, .691367, .3039],
};
export function colourHelp(k) {
  const m = new THREE.Matrix3(); if (!LOSS[k]) return m; const S = LOSS[k], E = k === 'tritan' ? [1, 0, .7, 0, 1, .7, 0, 0, 0] : [0, 0, 0, .7, 1, 0, .7, 0, 1], out = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { let v = r === c ? 1 : 0; for (let j = 0; j < 3; j++) v += E[r * 3 + j] * ((j === c ? 1 : 0) - S[j * 3 + c]); out.push(v); } return m.set(...out);
}

// ---------- renderer ----------
const PRE = {
  low: { h: 720, sh: 1024, bloom: false, rays: 0, fol: .4, aa: 0, sd: 26 }, medium: { h: 1080, sh: 2048, bloom: true, rays: 0, fol: .7, aa: 2, sd: 32 },
  high: { h: 1440, sh: 2048, bloom: true, rays: 1, fol: 1, aa: 4, sd: 38 }, ultra: { h: 2160, sh: 4096, bloom: true, rays: 1, fol: 1, aa: 4, sd: 46 },
};
export class Gfx {
  constructor(canvas) {
    const r = this.r = this.open(canvas);
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NoToneMapping; r.info.autoReset = false;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(52, 1, .15, 900); this.scale = 1; this.ft = 16; this.ftT = 0;
    this.pm = new THREE.PMREMGenerator(r);
    this.sun = new THREE.DirectionalLight(0xffffff, 3); this.sun.castShadow = true; this.sun.shadow.bias = -.0004; this.sun.shadow.normalBias = .045; this.sun.shadow.radius = 2.5;
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1); this.fill = new THREE.PointLight(GAME.fill, 0, 9, 1.6);
    this.lamps = Array.from({ length: 4 }, () => new THREE.PointLight(0xffb45a, 0, 16, 1.7)); this.lampPos = [];
    this.coarse = matchMedia?.('(pointer:coarse)').matches;
    this.post = { uniforms: { tDiffuse: { value: null }, uExp: { value: 1 }, uSat: { value: 1.1 }, uTint: { value: new THREE.Color(1, 1, 1) }, uLift: { value: new THREE.Color(0, 0, 0) }, uIris: { value: 2.6 }, uIC: { value: new THREE.Vector2(.5, .5) }, uAsp: { value: 1.77 }, uRays: { value: 0 }, uSP: { value: new THREE.Vector3() }, uRC: { value: new THREE.Color() }, uFlash: { value: 0 }, uHurt: { value: 0 }, uTime: U.uTime, uSpeed: { value: 0 }, uCon: { value: 1 }, uCB: { value: new THREE.Matrix3() } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 vUv;uniform sampler2D tDiffuse;uniform float uExp,uSat,uIris,uAsp,uRays,uFlash,uHurt,uTime,uSpeed;uniform vec3 uTint,uLift,uSP,uRC;uniform vec2 uIC;uniform float uCon;uniform mat3 uCB;
        vec3 aces(vec3 x){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(b*x,0.,1.);}
        void main(){vec2 q=vUv-.5;vec3 c;if(uSpeed>.01){c=vec3(0.);float w=dot(q,q)*uSpeed;for(int i=0;i<6;i++){c+=texture2D(tDiffuse,.5+q*(1.-w*float(i)*.05)).rgb;}c/=6.;}else c=texture2D(tDiffuse,vUv).rgb;
        if(uRays>0.&&uSP.z>0.){vec2 dl=(uSP.xy-vUv)*.045;float dt=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));vec2 p=vUv+dl*dt;float s=0.;float w=1.;for(int i=0;i<14;i++){vec3 t=texture2D(tDiffuse,p).rgb;s+=max(0.,dot(t,vec3(.3,.5,.2))-1.)*w;p+=dl;w*=.93;}c+=uRC*min(s,10.)*.035*uRays*uSP.z;}
        c*=uExp*uTint;c=aces(c*1.55);c=c+uLift*(1.-c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);c=mix(c,c*c*(3.-2.*c),.22);
        float v=1.-dot(q,q)*.62;c*=v;c=mix(c,vec3(1.),uFlash);c=mix(c,vec3(.85,.1,.2),uHurt*dot(q,q)*1.8);
        c=clamp(uCB*c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c=clamp((c-.5)*uCon+.5,0.,1.);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/255.;
        vec2 ip=(vUv-uIC)*vec2(uAsp,1.);float d=length(ip);c=mix(c,vec3(.075,.05,.13),smoothstep(uIris-.004,uIris+.004,d));c=mix(c,vec3(1.,.36,.36),smoothstep(.012,.008,abs(d-uIris-.012))*step(uIris,2.4));
        gl_FragColor=vec4(c,1.);}` };
    addEventListener('resize', () => this.size());
  }
  /** Ask for the fast graphics card first, then settle for whatever the browser will give. */
  open(canvas) {
    let err; for (const o of [{ powerPreference: 'high-performance' }, {}, { precision: 'mediump' }]) try { return new THREE.WebGLRenderer({ canvas, antialias: false, stencil: false, ...o }); } catch (e) { err = e; const c = canvas.cloneNode(); canvas.replaceWith(c); canvas = c; }
    throw Object.assign(err, { webgl: true });
  }
  /** Is the picture blank? Reads a few pixels straight after a frame. */
  blank() { const g = this.r.getContext(), [w, h] = this.res, b = new Uint8Array(4); let m = 0; for (let i = 1; i < 6; i++) for (let j = 1; j < 5; j++) { g.readPixels(Math.floor(w * i / 6), Math.floor(h * j / 5), 1, 1, g.RGBA, g.UNSIGNED_BYTE, b); m = Math.max(m, b[0], b[1], b[2]); } return m < 6; }
  /** Drop the effects a graphics card is most likely to refuse. Returns false when there is nothing left to drop. */
  simplify() { this.plain = (this.plain ?? 0) + 1; if (this.plain > 2) return false; this.setQuality(this.q); return true; }
  setQuality(q) {
    this.q = q; const mob = this.coarse; this.pre = { ...PRE[q === 'auto' ? (mob ? 'medium' : 'high') : q] }; if (q === 'auto') { this.pre.h = Math.min(mob ? 900 : 1440, Math.round(innerHeight * (devicePixelRatio || 1))); if (mob) { this.pre.fol = .45; this.pre.aa = 2; this.pre.sh = 1024; } }
    if (this.plain) { this.pre.aa = 0; this.pre.bloom = false; this.pre.rays = 0; } this.scale = 1; const sh = this.sun.shadow; sh.mapSize.set(this.pre.sh, this.pre.sh); sh.map?.dispose(); sh.map = null;
    const c = sh.camera, d = this.pre.sd; c.left = c.bottom = -d; c.right = c.top = d; c.near = 1; c.far = 140; c.updateProjectionMatrix(); this.build();
  }
  dims() { const a = innerWidth / Math.max(1, innerHeight); let h = this.pre.h * this.scale; let w = h * a; const cap = this.pre.h * 16 / 9 * 1.35; if (w > cap) { w = cap; h = w / a; } return [Math.max(2, Math.round(w)), Math.max(2, Math.round(h))]; }
  build() {
    this.comp?.dispose(); const [w, h] = this.dims();
    const rt = new THREE.WebGLRenderTarget(w, h, { type: this.plain > 1 ? THREE.UnsignedByteType : THREE.HalfFloatType, samples: this.pre.aa });
    const c = this.comp = new EffectComposer(this.r, rt); c.setPixelRatio(1); c.addPass(new RenderPass(this.scene, this.cam));
    if (this.pre.bloom) { const b = this.bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), .35, .6, 1); c.addPass(b); } else this.bloom = null;
    this.fin = new ShaderPass(this.post); this.fin.uniforms.uTime = U.uTime; for (const k in this.keep || {}) this.fin.uniforms[k].value = this.keep[k]; c.addPass(this.fin); this.size();
  }
  size() { if (!this.comp) return; const [w, h] = this.dims(); this.r.setPixelRatio(1); this.r.setSize(w, h, false); this.comp.setSize(w, h); this.cam.aspect = innerWidth / Math.max(1, innerHeight); this.cam.updateProjectionMatrix(); this.fin.uniforms.uAsp.value = this.cam.aspect; this.res = [w, h]; }
  set(k, v) { const u = this.fin.uniforms[k]; if (u.value?.copy && v?.isColor) u.value.copy(v); else u.value = v; (this.keep ??= {})[k] = u.value; }
  /** Load a theme: sky, sun, fog, reflections, colour grade. */
  theme(t) {
    this.t = t; const s = this.scene; s.clear(); this.lampPos = [];
    U.uSun.value.set(...t.sun).normalize(); U.uSunCol.value.set(t.sunCol).multiplyScalar(t.sunGlow ?? 1); U.uFogCol.value.set(t.fog); U.uFogSun.value.set(t.fogSun); U.uFogD.value = t.fogD; U.uFogY.value = t.fogY ?? -5; U.uFogH.value = t.fogH ?? 5; U.uFogLow.value = t.fogLow ?? .5; U.uRim.value.set(t.rim).multiplyScalar(t.rimI ?? .5);
    this.sky = makeSky(t); s.add(this.sky);
    this.env?.dispose(); const es = new THREE.Scene(); es.add(makeSky({ ...t, stars: 0 })); this.env = this.pm.fromScene(es, .03, .1, 1000); s.environment = this.env.texture; s.environmentIntensity = t.envI ?? .7;
    this.sun.color.set(t.sunCol); this.sun.intensity = t.sunI; this.hemi.color.set(t.hemi[0]); this.hemi.groundColor.set(t.hemi[1]); this.hemi.intensity = t.hemiI; this.fill.intensity = 0;
    s.add(this.sun, this.sun.target, this.hemi, this.fill, ...this.lamps); this.lamps.forEach(l => { l.intensity = 0; l.color.set(t.lamp ?? 0xffb45a); });
    this.motes = t.motes && makeMotes({ ...t.motes, n: Math.round(t.motes.n * this.pre.fol) }); if (this.motes) s.add(this.motes);
    G.fx = new Fx(); s.add(G.fx.m); this.set('uExp', t.exp ?? 1); this.set('uSat', t.sat ?? 1.1); this.set('uTint', new THREE.Color(...(t.tint ?? [1, 1, 1]))); this.set('uLift', new THREE.Color(...(t.lift ?? [0, 0, 0]))); this.set('uRC', new THREE.Color(t.sunCol));
  }
  render(dt, focus) {
    const c = this.cam; U.uTime.value = G.time; U.uP.value.copy(focus);
    const d = this.pre.sd, tx = d * 2 / this.pre.sh * 8, f = V(Math.round(focus.x / tx) * tx, Math.round(focus.y / tx) * tx, Math.round((focus.z - d * .42) / tx) * tx);
    this.sun.target.position.copy(f); this.sun.position.copy(f).addScaledVector(U.uSun.value, 70);
    if (this.lampPos.length) { const L = this.lampPos.map(p => [p.distanceToSquared(focus), p]).sort((a, b) => a[0] - b[0]); this.lamps.forEach((l, i) => { const q = L[i]; if (q) { l.position.copy(q[1]); l.intensity = (this.t.lampI ?? 30) * clamp(1.4 - Math.sqrt(q[0]) / 30); } }); }
    const sp = V().copy(c.position).addScaledVector(U.uSun.value, 100).project(c), on = this.pre.rays && sp.z < 1 ? clamp(1.6 - Math.max(Math.abs(sp.x), Math.abs(sp.y))) : 0;
    this.fin.uniforms.uSP.value.set(sp.x * .5 + .5, sp.y * .5 + .5, on); this.fin.uniforms.uRays.value = on > 0 ? (this.t.rays ?? 1) : 0;
    const o = Save.o, u = this.fin.uniforms; u.uCon.value = o.con / 100; u.uSat.value = (this.t.sat ?? 1.1) * o.sat / 100; if (this.cb !== o.filter) { this.cb = o.filter; u.uCB.value.copy(colourHelp(o.filter)); } U.uFogD.value = this.t.fogD * o.haze / 100; this.fin.uniforms.uExp.value = (this.t.exp ?? 1) * o.bright / 100; this.fin.uniforms.uFlash.value = G.flash * (o.soft ? .2 : 1); G.flash = damp(G.flash, 0, 5, dt); if (this.bloom) this.bloom.strength = (this.t.bloom ?? .35) * o.glow / 100;
    const ph = this.res[1] / (2 * Math.tan(c.fov * Math.PI / 360)) * 2; G.fx.mat.uniforms.uH.value = ph; if (this.motes) this.motes.material.uniforms.uH.value = ph;
    this.r.info.reset(); this.comp.render(dt);
  }
  adapt(ms) {
    if (this.q !== 'auto' || document.hidden || ms > 900) return; ms = Math.min(ms, 200); this.ft = lerp(this.ft, ms, .06); this.ftT += ms; if (this.ftT < 2200) return; this.ftT = 0;
    let s = this.scale; if (this.ft > 21) s = Math.max(.42, s * clamp(Math.sqrt(17 / this.ft), .62, .93)); else if (this.ft < 12 && s < 1) s = Math.min(1, s * 1.12); else return; this.scale = s; this.size();
    if (s <= .5 && this.ft > 26 && this.pre.rays) { this.pre.rays = 0; this.pre.aa = 0; this.build(); }
  }
  project(p) { const v = V().copy(p).project(this.cam); return [(v.x * .5 + .5) * innerWidth, (-v.y * .5 + .5) * innerHeight, v.z < 1]; }
}
