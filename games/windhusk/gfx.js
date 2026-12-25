// Renderer, photo materials and the camera-style finishing pass.
import { bytes } from './data.js';
import * as THREE from './lib/three.module.min.js';
import { GLTFLoader } from './lib/GLTFLoader.js';
import { MeshoptDecoder } from './lib/meshopt_decoder.module.js';
import { MeshoptSimplifier } from './lib/meshopt_simplifier.module.js';
export { THREE };

export const Q = { level: 2, scale: 1, msaa: 4, ao: 1, rays: 1, dof: 1, shadow: 2048, flora: 1, shells: 14, max4k: 0 };
export function setQuality(n) { // 0 light, 1 balanced, 2 high, 3 full 4K
  Q.level = n; Object.assign(Q, [{ msaa: 0, ao: 0, rays: 0, dof: 0, shadow: 1024, flora: .45, shells: 7, max4k: 0, cap: 1280 }, { msaa: 2, ao: 0, rays: 1, dof: 1, shadow: 2048, flora: .75, shells: 10, max4k: 0, cap: 1920 }, { msaa: 4, ao: 1, rays: 1, dof: 1, shadow: 2048, flora: 1, shells: 14, max4k: 0, cap: 2560 }, { msaa: 4, ao: 1, rays: 1, dof: 1, shadow: 4096, flora: 1.15, shells: 18, max4k: 1, cap: 3840 }][n]);
}
const LD = new THREE.TextureLoader(), cache = new Map(), glb = new GLTFLoader(); glb.setMeshoptDecoder(MeshoptDecoder);
export const prog = { n: 0, d: 0 };
const track = p => { prog.n++; return p.then(r => { prog.d++; return r; }, e => { prog.d++; throw e; }); };
let R, maxAniso = 8;
export function tex(url, o = {}) {
  const k = url + (o.k || ''); if (cache.has(k)) return cache.get(k);
  const half = o.atlas && Q.level < 2; const src = o.atlas ? fetch(url).then(r => { if (!r.ok) throw new Error(url); return r.blob(); }).then(async b => { const im = await createImageBitmap(b, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); const bm = half ? await createImageBitmap(im, { resizeWidth: im.width >> 1, resizeHeight: im.height >> 1, resizeQuality: 'medium', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }) : im; const t = new THREE.Texture(bm); t.flipY = false; t.needsUpdate = true; if (o.fmt) t.format = o.fmt; return t; }) : LD.loadAsync(url); const p = track(src).then(t => { t.colorSpace = o.srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; if (!o.clamp) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = Math.min(maxAniso, o.an ?? 8); return t; }); cache.set(k, p); return p;
}
export function model(name) { const k = 'm:' + name; if (cache.has(k)) return cache.get(k); const p = track(bytes(`m/${name}.json`).then(b => glb.parseAsync(b, ''))).then(g => { g.scene.updateMatrixWorld(true); const parts = []; g.scene.traverse(o => { if (o.isMesh) { const q = o.geometry.clone(); fixQuant(q); q.applyMatrix4(o.matrixWorld); q.computeBoundingBox(); q.computeBoundingSphere(); const m = o.material; for (const t of [m.map, m.normalMap, m.roughnessMap]) if (t) t.anisotropy = 4; m.envMapIntensity = 1; parts.push({ g: q, m, name: o.name }); } }); return parts; }); cache.set(k, p); return p; }
export async function shape(name) { // a scanned stone: shape only, its surface comes from the photo materials
  const k = 'g:' + name; if (cache.has(k)) return cache.get(k); const p = track(bytes(`m/g_${name}.json`)).then(buf => { const hl = new DataView(buf).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))); let o = 4 + hl; return H.map((q, z) => { const v = new Uint16Array(buf, o, q.nv * 3); o += q.nv * 6; o += (4 - o % 4) % 4; const ix = new Uint16Array(buf, o, q.ni); o += q.ni * 2; o += (4 - o % 4) % 4; const P = new Float32Array(q.nv * 3); for (let i = 0; i < P.length; i++) P[i] = q.o[i % 3] + v[i] / 65535 * q.e[i % 3]; const a = new THREE.BufferGeometry(); a.setAttribute('position', new THREE.BufferAttribute(P, 3)); a.setIndex(new THREE.BufferAttribute(ix.slice(), 1)); a.computeVertexNormals(); a.computeBoundingBox(); a.computeBoundingSphere(); const M = new Float32Array(q.nv * 3), N = a.attributes.normal; for (let i = 0; i < q.nv; i++) M[i * 3 + 1] = (.5 + .5 * Math.min(1, v[i * 3 + 1] / 65535 * 1.6)) * (.7 + .3 * Math.max(0, N.getY(i) * .5 + .5)); a.setAttribute('aM', new THREE.BufferAttribute(M, 3)); return { g: a, name: name + z }; }); }); cache.set(k, p); return p; }
function fixQuant(g) { // un-quantise so that parts can be scaled, merged and instanced freely
  for (const k of ['position', 'normal', 'uv']) { const a = g.attributes[k]; if (!a) continue; const n = a.count, s = a.itemSize, f = new Float32Array(n * s); for (let i = 0; i < n; i++) for (let j = 0; j < s; j++) f[i * s + j] = a.getComponent(i, j); if (k == 'normal') for (let i = 0; i < n; i++) { const l = Math.hypot(f[i * 3], f[i * 3 + 1], f[i * 3 + 2]) || 1; f[i * 3] /= l; f[i * 3 + 1] /= l; f[i * 3 + 2] /= l; } g.setAttribute(k, new THREE.BufferAttribute(f, s)); }
  g.computeBoundingBox(); g.computeBoundingSphere();
}

export async function lod(g, tris) { // far copies keep the shape, not the detail
  g.userData.lod = g.userData.lod || {}; if (g.userData.lod[tris]) return g.userData.lod[tris]; await MeshoptSimplifier.ready; const ix = new Uint32Array(g.index.array), n = Math.min(ix.length, tris * 3); if (ix.length <= n) return g; const [r] = MeshoptSimplifier.simplify(ix, g.attributes.position.array, 3, n, .35, []); const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(new THREE.BufferAttribute(new Uint32Array(r), 1)); q.boundingBox = g.boundingBox; q.boundingSphere = g.boundingSphere; return g.userData.lod[tris] = q; }

// ---------- terrain: three photo materials, projected from the two best-facing sides ----------
export const TU = { uT: { value: 0 }, uWindA: { value: 1 }, uPl: { value: new THREE.Vector3() } };
export async function terrainMaterial(d) {
  const L = await Promise.all([d.top, d.side, d.mix].flatMap(n => [tex(`t/${n}_c.webp`, { srgb: 1 }), tex(`t/${n}_n.webp`)]));
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 }); const U = { tTc: { value: L[0] }, tTn: { value: L[1] }, tSc: { value: L[2] }, tSn: { value: L[3] }, tMc: { value: L[4] }, tMn: { value: L[5] }, uS: { value: new THREE.Vector3(...(d.scale || [.36, .3, .4])) }, uGt: { value: new THREE.Color(...(d.gTop || [1, 1, 1])) }, uGs: { value: new THREE.Color(...(d.gSide || [1, 1, 1])) }, uGm: { value: new THREE.Color(...(d.gMix || [1, 1, 1])) }, uP: { value: new THREE.Vector4(d.cover ?? .62, d.wet ?? 0, d.mixAmt ?? .5, d.nrm ?? 1) }, uFlat: { value: d.flat || 0 } };
  m.userData.U = U; m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, TU);
    s.vertexShader = 'attribute vec3 aM;varying vec3 vM,vW,vN;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aM;'+(d.local?'vW=position*'+(d.local).toFixed(2)+';vN=normal;':'vec4 wq=vec4(position,1.);vN=normal;\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;vN=mat3(instanceMatrix)*vN;\n#endif\nvW=(modelMatrix*wq).xyz;vN=normalize(mat3(modelMatrix)*vN);'));
    s.fragmentShader = (Q.level < 1 ? '#define CHEAP\n' : '') + (d.local?'uniform mat3 normalMatrix;\n':'')+`varying vec3 vM,vW,vN;uniform sampler2D tTc,tTn,tSc,tSn,tMc,tMn;uniform vec3 uS,uGt,uGs,uGm;uniform vec4 uP;uniform float uFlat;
      float hash2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
      float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x),f.y);}
      struct Lay{vec3 c;vec3 n;float r;};
      Lay bi(sampler2D C,sampler2D N,vec3 p,vec3 n,vec3 w,vec3 px,vec3 py){Lay L;L.c=vec3(0.);L.n=vec3(0.);L.r=0.;float s=0.;
        for(int k=0;k<3;k++){float a=w[k];if(a<.02)continue;vec2 u=k==0?p.zy:k==1?p.xz:p.xy,dx=k==0?px.zy:k==1?px.xz:px.xy,dy=k==0?py.zy:k==1?py.xz:py.xy;if(k==0)u+=17.3;
          vec3 c=textureGrad(C,u,dx,dy).rgb,t=textureGrad(N,u,dx,dy).rgb;vec2 q=(t.rg*2.-1.)*uP.w;float z=sqrt(max(.05,1.-dot(q,q)));vec3 v=k==0?vec3(z*sign(n.x),q.y,q.x):k==1?vec3(q.x,z*sign(n.y),-q.y):vec3(q.x,q.y,z*sign(n.z));
          L.c+=c*a;L.n+=v*a;L.r+=t.b*a;s+=a;}L.c/=s;L.n=normalize(L.n+n*.35);L.r/=s;return L;}
      ` + s.fragmentShader.replace('#include <color_fragment>', `
      vec3 gn=normalize(vN);vec3 w=pow(abs(gn),vec3(5.));w/=w.x+w.y+w.z;w=max(w-.12,0.);w/=w.x+w.y+w.z;vec3 px=dFdx(vW),py=dFdy(vW);
      float big=vn(vW.xz*.11+vW.y*.09)*.6+vn(vW.xy*.31+7.)*.4;
      vec3 wp=vW+vec3(vn(vW.xy*.35)-.5,vn(vW.yx*.31+4.)-.5,0.)*.9*(1.-uFlat);Lay S=bi(tSc,tSn,wp*uS.y,gn,w,px*uS.y,py*uS.y);
#ifndef CHEAP
if(uFlat<.5){float sk=smoothstep(.35,.65,vn(vW.xy*.27+11.));if(sk>.01){Lay S2=bi(tSc,tSn,wp.yxz*uS.y*.62+3.7,gn.yxz,w.yxz,px.yxz*uS.y*.62,py.yxz*uS.y*.62);S2.n=S2.n.yxz;S.c=mix(S.c,S2.c,sk);S.n=normalize(mix(S.n,S2.n,sk));S.r=mix(S.r,S2.r,sk);}}
#endif
S.c*=uGs*(.72+.56*big);
      float sl=dot(S.c,vec3(.33));float up=smoothstep(uP.x-.16,uP.x+.14,gn.y+(sl-.1)*.5+(big-.5)*.3);up*=mix(.3,1.,smoothstep(0.,.25,vM.x+uFlat));up=max(up,smoothstep(.15,.95,vM.x+(big-.5)*.7+(sl-.08)*1.4));
      vec3 nn=S.n;vec3 alb=S.c;float ro=S.r;
      float mx=uP.z*smoothstep(.42,.72,vn(vW.xz*.23+vW.y*.17+3.)+(gn.y-.4)*.25)*(1.-up*.35);
      if(mx>.01){Lay M=bi(tMc,tMn,vW*uS.z,gn,w,px*uS.z,py*uS.z);alb=mix(alb,M.c*uGm*(.8+.4*big),mx);nn=mix(nn,M.n,mx);ro=mix(ro,M.r,mx);}
      if(up>.01){Lay T=bi(tTc,tTn,vW*uS.x,gn,w,px*uS.x,py*uS.x);
#ifndef CHEAP
float fr=smoothstep(16.,60.,length(vViewPosition))*.75;if(fr>.01&&uFlat<.5){vec3 q=vec3(vW.x*.8+vW.z*.6,vW.y,vW.z*.8-vW.x*.6)*uS.x*.21,qx=vec3(px.x*.8+px.z*.6,px.y,px.z*.8-px.x*.6)*uS.x*.21,qy=vec3(py.x*.8+py.z*.6,py.y,py.z*.8-py.x*.6)*uS.x*.21;Lay T2=bi(tTc,tTn,q,gn,w,qx,qy);T.c=mix(T.c,T2.c*(.7+.6*vn(vW.xz*.05+9.)),fr);T.n=normalize(mix(T.n,gn,fr*.6));}
#else
float fr=smoothstep(14.,46.,length(vViewPosition))*.88;T.c=mix(T.c,textureLod(tTc,vW.xz*uS.x*.13,3.5).rgb*(.72+.56*vn(vW.xz*.09+9.)),fr);T.n=normalize(mix(T.n,gn,fr*.8));
#endif
float k=clamp(up*1.6-.3+(.5-dot(T.c,vec3(.33)))*.5*(1.-up),0.,1.);k*=1.-mx*.55;alb=mix(alb,T.c*uGt*(.74+.52*big),k);nn=mix(nn,T.n,k);ro=mix(ro,T.r,k);}
      float wet=uP.y*smoothstep(.35,.7,big);alb*=1.-.45*wet;ro=mix(ro,.22,wet*.8);
      diffuseColor.rgb=alb*(.3+.7*vM.y);float gAO=vM.y;vec3 gN=normalize(nn);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(ro,.12,1.);')
      .replace('#include <normal_fragment_maps>', (d.local?'normal=normalize(normalMatrix*gN);':'normal=normalize((viewMatrix*vec4(gN,0.)).xyz);'))
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=gAO;float sk=mix(.28,1.,smoothstep(.6,.2,ro));reflectedLight.indirectSpecular*=gAO*gAO*sk;reflectedLight.directSpecular*=sk;');
  }; m.customProgramCacheKey = () => 'terr' + (d.local || 0) + (Q.level < 1); return m;
}

// ---------- plants: photo cut-outs with their own normals, light through the leaves, and wind ----------
export async function floraMaterial(atlas, o = {}) {
  const [c, n, a] = await Promise.all([tex(`t/${atlas}_c.webp`, { srgb: 1, clamp: 1, an: 4, atlas: 1 }), tex(`t/${atlas}_n.webp`, { clamp: 1, an: 2, atlas: 1, fmt: THREE.RGFormat }), tex(`t/${atlas}_a.webp`, { clamp: 1, an: 4, atlas: 1, fmt: THREE.RedFormat })]);
  const U = { tC: { value: c }, tN: { value: n }, tA: { value: a }, uTr: { value: o.trans ?? .55 }, uGain: { value: o.gain ?? 1.5 }, uSway: { value: o.sway ?? .06 }, uCut: { value: .42 }, uTintA: { value: new THREE.Color(1, 1, 1) } };
  const V = `attribute vec4 aR;attribute vec4 aT;varying vec2 vU;varying vec3 vTt;varying float vH;uniform float uT,uWindA,uSway;uniform vec3 uPl;`;
  const VB = `vec3 transformed=position;vU=mix(aR.xy,aR.zw,vec2(aT.w<0.?1.-uv.x:uv.x,uv.y));vTt=aT.rgb;vH=uv.y;
    vec4 wp0=modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float sy=length(instanceMatrix[1].xyz);float ph=wp0.x*.6+wp0.z*.4;float gu=.5+.5*sin(uT*.7+wp0.x*.12);
    float sw=(sin(uT*1.7+ph)+.5*sin(uT*3.9+ph*2.3)+.8*gu)*uSway*uWindA*uv.y*uv.y*abs(aT.w);
    #ifdef PUSH
    vec2 dd=wp0.xy-uPl.xy;float pu=exp(-dot(dd,dd)*2.2)*step(abs(wp0.z),1.6);sw+=pu*sign(dd.x+.01)*.45*uv.y;
    #endif
    transformed.x+=sw/max(.001,length(instanceMatrix[0].xyz))*sy;transformed.y-=abs(sw)*.12;`;
  const m = new THREE.MeshStandardMaterial({ roughness: .85, side: THREE.DoubleSide, alphaTest: .4 }); m.defines = { ...(o.push ? { PUSH: 1 } : {}) }; m.userData.U = U;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, TU); s.vertexShader = V + '\n' + s.vertexShader.replace('#include <begin_vertex>', VB);
    s.fragmentShader = 'varying vec2 vU;varying vec3 vTt;varying float vH;uniform sampler2D tC,tN,tA;uniform float uTr,uGain,uCut;uniform vec3 uTintA;\n' + s.fragmentShader.replace('#include <color_fragment>', `float al=texture2D(tA,vU).r;vec2 ts=vec2(textureSize(tA,0));vec2 dx=dFdx(vU)*ts,dy=dFdy(vU)*ts;float lod=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));al*=1.+lod*.28;
      #ifdef ALPHA_TO_COVERAGE
      al=clamp((al-uCut)/max(fwidth(al),.0001)+.5,0.,1.);if(al<.02)discard;
      #else
      if(al<uCut)discard;al=1.;
      #endif
      diffuseColor.rgb=texture2D(tC,vU).rgb*vTt*uGain*uTintA*mix(.62,1.,smoothstep(0.,.35,vH));diffuseColor.a=al;`)
      .replace('#include <alphatest_fragment>', '')
      .replace('#include <normal_fragment_maps>', `vec2 fn=texture2D(tN,vU).rg*2.-1.;normal=normalize(vec3(fn.x*.85,fn.y*.85+.3,.75));`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS>0
      {vec3 lc=directionalLights[0].color;float bk=clamp(-directionalLights[0].direction.z*.6+.55,0.,1.);reflectedLight.directDiffuse+=diffuseColor.rgb*lc*uTr*bk*.16;}
      #endif
      reflectedLight.indirectSpecular*=.12;reflectedLight.directSpecular*=.25;float oc=mix(.55,1.,smoothstep(0.,.6,vH));reflectedLight.indirectDiffuse*=oc;`);
  };
  const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide, alphaTest: .4 }); dm.onBeforeCompile = s => { Object.assign(s.uniforms, U, TU); s.vertexShader = V + '\n' + s.vertexShader.replace('#include <begin_vertex>', VB); s.fragmentShader = 'varying vec2 vU;uniform sampler2D tA;\n' + s.fragmentShader.replace('#include <alphatest_fragment>', 'if(texture2D(tA,vU).r<.4)discard;'); };
  m.userData.depth = dm; return m;
}

// ---------- liquids ----------
const NOISE = `float h1(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float vn2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;
export function waterMaterial(o = {}) {
  const m = new THREE.MeshStandardMaterial({ color: new THREE.Color(...(o.color || [.03, .09, .1])), roughness: .06, metalness: 0, transparent: true, opacity: o.opacity ?? .86, envMapIntensity: 1.5 }); m.onBeforeCompile = s => { Object.assign(s.uniforms, TU); s.vertexShader = 'varying vec3 vW;varying float vF;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;vF=(mat3(modelMatrix)*normal).z;'); s.fragmentShader = 'varying vec3 vW;varying float vF;uniform float uT;\n' + NOISE + '\n' + s.fragmentShader.replace('#include <normal_fragment_maps>', `vec2 p=vF>.7?vW.xy*vec2(1.,1.4):vW.xz;float e=.06;
    #define WH(q) (fb((q)*.9+vec2(uT*.25,uT*.1))+.5*fb((q)*2.3-vec2(uT*.3,-uT*.21)))
    float a=WH(p),b=WH(p+vec2(e,0.)),c=WH(p+vec2(0.,e));vec3 wn=normalize(vec3((a-b)*1.1,.32,(a-c)*1.1));if(vF>.7)wn=normalize(vec3((a-b)*.5,(a-c)*.5,1.));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);`)
    .replace('#include <opaque_fragment>', 'float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);diffuseColor.a=mix(diffuseColor.a,1.,fr*.8);\n#include <opaque_fragment>'); }; return m;
}
export function lavaMaterial() { return new THREE.ShaderMaterial({ uniforms: { ...TU, uSide: { value: 0 } }, vertexShader: 'varying vec3 vW;varying vec3 vN2;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;vN2=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}', fragmentShader: `varying vec3 vW;varying vec3 vN2;uniform float uT;${NOISE}void main(){vec2 p=(vN2.z>.7?vW.xy*vec2(1.,1.3)+vec2(0.,uT*.12):vW.xz);vec2 q=p*.42+vec2(uT*.05,uT*.03);float a=fb(q+fb(q*2.+uT*.05)*1.2);float cr=smoothstep(.42,.62,a);float vein=pow(1.-abs(a-.5)*2.,9.);float h=fb(p*2.6-uT*.1);vec3 hot=mix(vec3(1.05,.13,.01),vec3(3.4,1.05,.13),clamp(vein+h*.45-.12,0.,1.));vec3 crust=vec3(.045,.02,.015)*(.4+h);float cc=smoothstep(.36,.5,a)*(.7+.3*smoothstep(.3,.6,h));vec3 c=mix(hot,crust,cc*.95);c+=vec3(1.5,.28,.03)*vein*.55;if(vN2.z>.7)c*=.72;gl_FragColor=vec4(c,1.);}` }); }

// ---------- finishing ----------
const FS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(), qc = new THREE.Camera(); quad.frustumCulled = false; qs.add(quad);
const pass = (f, u) => new THREE.ShaderMaterial({ vertexShader: FS, fragmentShader: 'precision highp float;varying vec2 v;' + f, uniforms: u, depthTest: false, depthWrite: false });
export class Gfx {
  constructor(canvas) {
    const r = this.r = R = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, preserveDrawingBuffer: /shot/.test(location.search) }); maxAniso = r.capabilities.getMaxAnisotropy(); r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.info.autoReset = false;
    this.pm = new THREE.PMREMGenerator(r); this.dyn = 1;
    this.look = { exp: 1, sat: 1, con: 1, tint: [1, 1, 1], lift: [0, 0, 0], bloom: .06, vig: .32, rays: .3, water: 0, dof: 1, near: 20, haze: 0 }; this.fx = { flash: 0, dark: 0, iris: 0, dmg: 0 };
    const T = { value: null };
    this.mDown = pass('uniform sampler2D t;uniform vec2 p;uniform float first;void main(){vec3 s=vec3(0.);float w=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 o=vec2(x,y);float k=(x==0?2.:1.)*(y==0?2.:1.);vec3 c=texture2D(t,v+o*p).rgb;if(first>.5){c=min(c,vec3(14.));k/=1.+dot(c,vec3(.2,.6,.2))*.35;}s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}', { t: { value: null }, p: { value: new THREE.Vector2() }, first: { value: 0 } });
    this.mUp = pass('uniform sampler2D t,b;uniform vec2 p;uniform float k;void main(){vec3 s=texture2D(t,v).rgb*4.;s+=(texture2D(t,v+vec2(p.x,0.)).rgb+texture2D(t,v-vec2(p.x,0.)).rgb+texture2D(t,v+vec2(0.,p.y)).rgb+texture2D(t,v-vec2(0.,p.y)).rgb)*2.;s+=texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(mix(texture2D(b,v).rgb,s/16.,k),1.);}', { t: { value: null }, b: { value: null }, p: { value: new THREE.Vector2() }, k: { value: .6 } });
    this.mAO = pass(`uniform sampler2D d;uniform vec2 px;uniform vec4 pr;uniform float t;float Z(vec2 u){float z=texture2D(d,u).r*2.-1.;return pr.w/(z+pr.z);}vec3 P(vec2 u){float z=Z(u);return vec3((u*2.-1.)*pr.xy*z,-z);}
      void main(){float dz=texture2D(d,v).r;if(dz>.9999){gl_FragColor=vec4(1.);return;}vec3 p=P(v);if(-p.z>60.){gl_FragColor=vec4(1.);return;}vec3 a=P(v+vec2(px.x,0.))-p,b=p-P(v-vec2(px.x,0.)),c=P(v+vec2(0.,px.y))-p,e=p-P(v-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
      float r=.95,rs=r/(-p.z*pr.y)*.5;float an=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))*6.283,o=0.;for(int i=0;i<12;i++){float f=(float(i)+.5)/12.;float q=an+float(i)*2.399;vec2 u=v+vec2(cos(q)*pr.y/pr.x,sin(q))*rs*sqrt(f);vec3 s=P(u)-p;float l=length(s);o+=max(0.,dot(n,s)/max(l,.001)-.12)*smoothstep(r*1.6,r*.3,l);}
      gl_FragColor=vec4(vec3(clamp(1.-o/12.*2.1,0.,1.)),1.);}`, { d: { value: null }, px: { value: new THREE.Vector2() }, pr: { value: new THREE.Vector4() }, t: { value: 0 } });
    this.mBl = pass('uniform sampler2D t,d;uniform vec2 p;uniform vec4 pr;float Z(vec2 u){return pr.w/(texture2D(d,u).r*2.-1.+pr.z);}void main(){float z=Z(v),s=0.,w=0.;for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){vec2 u=v+vec2(x,y)*p;float k=exp(-abs(Z(u)-z)*1.6);s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}', { t: { value: null }, d: { value: null }, p: { value: new THREE.Vector2() }, pr: { value: new THREE.Vector4() } });
    this.mRay = pass('uniform sampler2D t,d;uniform vec2 s;void main(){vec2 q=(s-v)/22.;vec2 u=v+q*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));vec3 a=vec3(0.);float w=1.;for(int i=0;i<22;i++){u+=q*.85;vec2 c=clamp(u,.002,.998);float k=step(.99985,texture2D(d,c).r);a+=clamp(texture2D(t,c).rgb-.75,0.,2.)*k*w;w*=.95;}gl_FragColor=vec4(a/22.,1.);}', { t: { value: null }, d: { value: null }, s: { value: new THREE.Vector2() } });
    this.mOut = pass(`uniform sampler2D t,d,ao,b1,b2,ry;uniform vec4 pr,e,g;uniform vec3 tint,lift;uniform vec4 k;uniform vec4 fx;uniform vec2 res,foc;uniform float T,uw,haze,aa;uniform vec3 uwc;
      float Z(vec2 u){return pr.w/(texture2D(d,u).r*2.-1.+pr.z);}
      vec3 agx(vec3 c){c=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*c;c=clamp((log2(max(c,1e-6))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;return c;}
      vec3 agxo(vec3 c){c=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*c;return pow(max(c,0.),vec3(2.2));}
      void main(){vec2 u=v;if(uw>.01)u+=vec2(sin(v.y*24.+T*1.7),cos(v.x*19.+T*1.3))*.0011*uw;if(haze>.01)u+=vec2(sin(v.y*70.-T*5.),cos(v.x*50.+T*4.))*.0007*haze*smoothstep(.75,.1,v.y);
      vec3 c=texture2D(t,u).rgb;
      if(aa>.5){vec2 q=1./res;vec3 n=texture2D(t,u+vec2(0.,q.y)).rgb,s=texture2D(t,u-vec2(0.,q.y)).rgb,ea=texture2D(t,u+vec2(q.x,0.)).rgb,we=texture2D(t,u-vec2(q.x,0.)).rgb;const vec3 l=vec3(.3,.6,.1);float L=dot(c,l),a=dot(n,l),b=dot(s,l),x=dot(ea,l),y=dot(we,l);float mx=max(L,max(max(a,b),max(x,y))),mn=min(L,min(min(a,b),min(x,y)));float ct=(mx-mn)/(mx+.1);c=mix(c,(n+s+ea+we)*.25,smoothstep(.2,.6,ct)*.42);}
      float z=Z(u);c*=mix(1.,texture2D(ao,u).r,g.x);
      float co=g.y*(smoothstep(foc.x+8.,foc.x+75.,z)*.7+smoothstep(foc.x-2.4,foc.x-9.,z));vec3 bl=texture2D(b1,u).rgb;c=mix(c,bl,clamp(co,0.,.95));
      c=mix(c,texture2D(b2,u).rgb,e.w);c+=texture2D(ry,u).rgb*g.z;
      if(uw>.01){float f=1.-exp(-max(0.,z-foc.x+4.)*.028);c=mix(c*vec3(.66,.92,.96),uwc,f*uw);float sx=u.x*res.x/res.y*7.+u.y*2.6;float sh=(sin(sx+T*.35)*.5+.5)*(sin(sx*2.3-T*.5+1.)*.5+.5)*(sin(sx*.7+T*.2+2.)*.5+.5);c+=uwc*sh*pow(u.y,1.6)*3.6*uw;vec2 cq=vec2(u.x*res.x/res.y,u.y)*11.;float ca=abs(sin(cq.x*1.7+sin(cq.y*2.1+T)*1.3+T*.6)+sin(cq.y*2.4+sin(cq.x*1.3-T*.8)*1.5));c*=1.+.5*pow(max(0.,1.-ca),5.)*(1.-f)*uw;}
      c*=e.x*tint;c=agx(c);c=pow(max(c+lift*(1.-c),0.),vec3(e.z*1.3))*1.06;float l=dot(c,vec3(.2126,.7152,.0722));c=l+(c-l)*e.y*1.24;c=agxo(clamp(c,0.,1.));
      float dst=length((v-.5)*vec2(1.05,1.));c*=1.-g.w*smoothstep(.3,.85,dst);c+=vec3(.6,.03,.01)*fx.w*smoothstep(.25,.8,dst);c=mix(c,vec3(1.,.96,.88),fx.x);
      if(fx.z>0.){float r=distance((v-k.xy)*vec2(res.x/res.y,1.),vec2(0.));c*=1.-smoothstep(fx.z-.08,fx.z,r);}c*=1.-fx.y;
      c=mix(12.92*c,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));float n=fract(sin(dot(gl_FragCoord.xy+T*61.,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.014;gl_FragColor=vec4(c,1.);}`,
      { t: { value: null }, d: { value: null }, ao: { value: null }, b1: { value: null }, b2: { value: null }, ry: { value: null }, pr: { value: new THREE.Vector4() }, e: { value: new THREE.Vector4() }, g: { value: new THREE.Vector4() }, k: { value: new THREE.Vector4() }, tint: { value: new THREE.Vector3() }, lift: { value: new THREE.Vector3() }, fx: { value: new THREE.Vector4() }, res: { value: new THREE.Vector2() }, foc: { value: new THREE.Vector2(26, 0) }, T: { value: 0 }, uw: { value: 0 }, haze: { value: 0 }, aa: { value: 0 }, uwc: { value: new THREE.Vector3(.03, .16, .2) } });
    this.white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); this.white.needsUpdate = true; this.black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.black.needsUpdate = true; this.resize();
  }
  resize() {
    const cw = innerWidth, ch = innerHeight; let w = cw * devicePixelRatio, h = ch * devicePixelRatio; if (Q.max4k) { const k = 3840 / w; w *= k; h *= k; } const cap = Q.cap || 2560; if (w > cap) { h *= cap / w; w = cap; } if (h > cap) { w *= cap / h; h = cap; } w = Math.max(320, Math.round(w * this.dyn)); h = Math.max(200, Math.round(h * this.dyn)); if (this.w == w && this.h == h && this.ms == Q.msaa) return;
    this.w = w; this.h = h; this.ms = Q.msaa; this.r.setPixelRatio(1); this.r.setSize(w, h, false); for (const t of this.all || []) t.dispose(); const F = { type: THREE.HalfFloatType, depthBuffer: false, magFilter: THREE.LinearFilter, minFilter: THREE.LinearFilter };
    this.main = new THREE.WebGLRenderTarget(w, h, { ...F, depthBuffer: true, samples: Q.msaa }); this.main.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); this.dn = []; this.up = []; let a = w, b = h; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.dn.push(new THREE.WebGLRenderTarget(a, b, F)); if (i < 5) this.up.push(new THREE.WebGLRenderTarget(a, b, F)); }
    const h2 = { depthBuffer: false }; this.ao1 = new THREE.WebGLRenderTarget(w >> 1, h >> 1, h2); this.ao2 = new THREE.WebGLRenderTarget(w >> 1, h >> 1, h2); this.ray = new THREE.WebGLRenderTarget(w >> 2, h >> 2, F); this.all = [this.main, ...this.dn, ...this.up, this.ao1, this.ao2, this.ray];
  }
  q(m, t) { quad.material = m; this.r.setRenderTarget(t); this.r.render(qs, qc); }
  async sky(name) { const t = await tex(`s/${name}_e.webp`, { clamp: 1, k: 'e' }); const k = 'env:' + name; if (cache.has(k)) return cache.get(k); const m = pass('uniform sampler2D t;void main(){vec3 c=pow(texture2D(t,v).rgb,vec3(2.2));c=c/max(1.-c,vec3(.04));gl_FragColor=vec4(c,1.);}', { t: { value: t } }); const rt = new THREE.WebGLRenderTarget(256, 128, { type: THREE.HalfFloatType, depthBuffer: false }); this.q(m, rt); this.r.setRenderTarget(null); rt.texture.mapping = THREE.EquirectangularReflectionMapping; const e = this.pm.fromEquirectangular(rt.texture).texture; cache.set(k, e); return e; }
  render(scene, cam, o = {}) {
    const r = this.r, L = this.look; r.info.reset(); r.setRenderTarget(this.main); r.clear(); r.render(scene, cam); const n = cam.near, f = cam.far, P = [Math.tan(cam.fov * Math.PI / 360) * cam.aspect, Math.tan(cam.fov * Math.PI / 360), -(f + n) / (f - n), -2 * f * n / (f - n)]; const pr = m => m.uniforms.pr.value.set(...P);
    let s = this.main.texture, w = this.w, h = this.h; for (let i = 0; i < 6; i++) { this.mDown.uniforms.t.value = s; this.mDown.uniforms.p.value.set(1 / w, 1 / h); this.mDown.uniforms.first.value = i == 0 ? 1 : 0; this.q(this.mDown, this.dn[i]); s = this.dn[i].texture; w = this.dn[i].width; h = this.dn[i].height; }
    for (let i = 4; i >= 0; i--) { const src = i == 4 ? this.dn[5] : this.up[i + 1]; this.mUp.uniforms.t.value = src.texture; this.mUp.uniforms.b.value = this.dn[i].texture; this.mUp.uniforms.p.value.set(1 / src.width, 1 / src.height); this.mUp.uniforms.k.value = .62; this.q(this.mUp, this.up[i]); }
    let ao = this.white; if (Q.ao) { pr(this.mAO); this.mAO.uniforms.d.value = this.main.depthTexture; this.mAO.uniforms.px.value.set(2 / this.w, 2 / this.h); this.q(this.mAO, this.ao1); pr(this.mBl); this.mBl.uniforms.t.value = this.ao1.texture; this.mBl.uniforms.d.value = this.main.depthTexture; this.mBl.uniforms.p.value.set(2 / this.w, 2 / this.h); this.q(this.mBl, this.ao2); ao = this.ao2.texture; }
    let ry = this.black; if (Q.rays && L.rays > 0 && o.sun) { this.mRay.uniforms.t.value = this.dn[1].texture; this.mRay.uniforms.d.value = this.main.depthTexture; this.mRay.uniforms.s.value.copy(o.sun); this.q(this.mRay, this.ray); ry = this.ray.texture; }
    const u = this.mOut.uniforms; pr(this.mOut); u.t.value = this.main.texture; u.d.value = this.main.depthTexture; u.ao.value = ao; u.b1.value = this.up[1].texture; u.b2.value = this.up[0].texture; u.ry.value = ry; u.e.value.set(L.exp, L.sat, L.con, L.bloom); u.g.value.set(Q.ao ? 1 : 0, Q.dof ? L.dof : 0, L.rays, L.vig); u.tint.value.set(...L.tint); u.lift.value.set(...L.lift); u.fx.value.set(this.fx.flash, this.fx.dark, this.fx.iris, this.fx.dmg); u.k.value.set(...(this.fx.at || [.5, .5]), 0, 0); u.res.value.set(this.w, this.h); u.foc.value.set(o.focus || 26, 0); u.T.value = TU.uT.value % 100; u.uw.value = L.water; u.haze.value = L.haze; u.aa.value = Q.msaa ? 0 : 1; if (L.uwc) u.uwc.value.set(...L.uwc); this.q(this.mOut, null);
  }
}
