// Models: reads the packs made in Blender and gives every surface one shared material, so a whole room is drawn in a handful of calls.
import { THREE, BASE, gz, noise3, T, clamp } from './kit.js';
export const LAYERS = [['oak', 1.2], ['walnut', 1], ['pine', 1.2], ['weather', 1.6], ['marble', 1.2], ['stone', 1.4], ['rock', 1.6], ['brick', 1], ['plaster', 1.6], ['bark', 1], ['fabric', .3], ['leather', .5], ['brushed', .7], ['rust', 1.2], ['corr', 1.4], ['moss', .6], ['straw', .6], ['kraft', .8], ['clay', 1], ['snow', 1.2], ['quilt', .8], ['velvet', .4], ['worn', 1], ['sandst', 1.4]];
const LX = {}; LAYERS.forEach(([n], i) => LX[n] = i);
// family: roughness, metalness, picture layer, kind (0 plain 1 food 2 bread 3 cloth 4 creamy 5 brushed 6 wet), bucket
const FAM = {
  paint: [.52, 0, -1, 0], gloss: [.13, 0, -1, 0], plastic: [.34, 0, -1, 0], rubber: [.42, 0, -1, 4], paper: [.86, 0, -1, 0], card: [.9, 0, 'kraft', 0],
  steel: [.30, 1, 'brushed', 5], chrome: [.07, 1, -1, 0], brass: [.24, 1, 'brushed', 5], gold: [.18, 1, -1, 0], copper: [.24, 1, 'brushed', 5], foil: [.26, 1, -1, 1], iron: [.62, .55, 'worn', 0], rust: [.86, .35, 'rust', 0], worn: [.55, .8, 'worn', 0], corr: [.6, .5, 'corr', 0],
  oak: [.55, 0, 'oak', 0], walnut: [.42, 0, 'walnut', 0], pine: [.62, 0, 'pine', 0], weather: [.86, 0, 'weather', 0], bark: [.95, 0, 'bark', 0],
  marble: [.16, 0, 'marble', 0], stone: [.82, 0, 'stone', 0], rock: [.9, 0, 'rock', 0], brick: [.9, 0, 'brick', 0], plaster: [.92, 0, 'plaster', 0], clay: [.84, 0, 'clay', 0], sandst: [.92, 0, 'sandst', 0], snow: [.75, 0, 'snow', 4], moss: [.98, 0, 'moss', 0], straw: [.96, 0, 'straw', 0],
  fabric: [.94, 0, 'fabric', 3], velvet: [.8, 0, 'velvet', 3], leather: [.46, 0, 'leather', 0], quilt: [.9, 0, 'quilt', 3],
  food: [.74, 0, -1, 1], bread: [.80, 0, -1, 2], wet: [.24, 0, -1, 6], cream: [.42, 0, -1, 4], dough: [.52, 0, -1, 4], glaze: [.10, 0, -1, 6],
  leaf: [.52, 0, -1, 7, 'leaf'], glass: [.03, 0, -1, 0, 'glass'], glassd: [.06, 0, -1, 0, 'glassd'], syrup: [.06, 0, -1, 0, 'syrup'], ice: [.08, 0, -1, 1, 'ice'], emit: [1, 0, -1, 0, 'emit'], water: [.05, 0, -1, 0, 'water'], jelly: [.05, 0, -1, 4, 'jelly']
};
export const U = { pC: { value: null }, pN: { value: null }, uN3: { value: null }, tT: T, uEx: { value: 1 } };
const img = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(u)); i.src = BASE + u; });
async function array(url, srgb) { const i = await img(url), S = i.width, N = i.height / S, c = document.createElement('canvas'); c.width = S; c.height = i.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, S, i.height).data; const t = new THREE.DataArrayTexture(new Uint8Array(d.buffer), S, S, N); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; return t; }
export async function loadSheet() { const [a, b] = await Promise.all([array('tex/props_c.webp', true), array('tex/props_n.webp', false)]); U.pC.value = a; U.pN.value = b; U.uN3.value = noise3(); }
const WRAP = THREE.ShaderChunk.lights_physical_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );', 'float dotNL = saturate( (dot( geometryNormal, directLight.direction )+wrapK)/(1.+wrapK) );').replace('reflectedLight.directSpecular += irradiance * BRDF_GGX', 'reflectedLight.directSpecular += saturate(dot(geometryNormal,directLight.direction))*directLight.color * BRDF_GGX');
const mats = {};
export function mat(b = 'solid') {
  if (mats[b]) return mats[b]; const see = b === 'glass' || b === 'ice' || b === 'syrup' || b === 'water' || b === 'glassd' || b === 'jelly';
  const m = new THREE.MeshStandardMaterial({ side: b === 'leaf' ? THREE.DoubleSide : THREE.FrontSide, transparent: see, depthWrite: !see || b === 'syrup' || b === 'glassd' || b === 'jelly', envMapIntensity: b === 'glass' ? 1.5 : 1 });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = 'attribute vec4 aCo,aM;attribute vec2 aUv;varying vec4 vCo,vMt;varying vec2 vU;varying vec3 vOp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCo=aCo;vMt=aM;vU=aUv;vOp=position;');
    s.fragmentShader = `precision highp sampler2DArray;uniform sampler2DArray pC,pN;uniform highp sampler3D uN3;uniform float tT,uEx;varying vec4 vCo,vMt;varying vec2 vU;varying vec3 vOp;float wrapK=0.;vec3 gNt;float gHt;
vec3 bumpN(vec3 N,vec3 V,float h){vec3 sx=dFdx(V),sy=dFdy(V),r1=cross(sy,N),r2=cross(N,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*N-g+1e-12);}
vec3 uvN(vec3 N,vec3 V,vec2 uv,vec3 t){vec3 q0=dFdx(V),q1=dFdy(V);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 a=cross(q1,N),b=cross(N,q0),T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y;float d=max(dot(T,T),dot(B,B)),k=d==0.?0.:inversesqrt(d);return normalize(T*k*t.x+B*k*t.y+N*t.z);}
` + s.fragmentShader.replace('#include <lights_physical_pars_fragment>', WRAP).replace('#include <color_fragment>', `
vec3 vc=pow(max(vCo.rgb,0.),vec3(2.2));float ao=vCo.a;float kd=floor(vMt.w*255./16.+.5),ly=floor(vMt.z*255.+.5);float rAdd=0.;gNt=vec3(0.,0.,1.);gHt=0.;
if(ly<200.){vec4 p=texture(pC,vec3(vU,ly));vec4 n=texture(pN,vec3(vU,ly));vc*=min(p.rgb*2.5,vec3(2.6));gNt=vec3((n.xy*2.-1.)*vec2(1.,-1.),1.);gNt.z=sqrt(max(.05,1.-dot(gNt.xy,gNt.xy)));gNt=vec3(gNt.xy*1.0,gNt.z);rAdd=(n.b-.5)*-.22;gNt.x=-gNt.x;gNt.x*=-1.;}
vec4 n0=texture(uN3,vOp*2.3),n1=texture(uN3,vOp*11.);
if(kd==1.||kd==2.||kd==6.){vc*=.88+.24*n0.b;gHt=(n1.a*.6+n0.a*.4)*(kd==2.?.0075:kd==6.?.0011:.0038)-(kd==2.?.003*smoothstep(.2,.05,n1.r):0.);if(kd==2.)vc*=.86+.28*n1.a;wrapK=kd==6.?.22:.12;rAdd+=(n1.a-.5)*(kd==6.?.10:.12);}
else if(kd==4.){vc*=.95+.10*n0.b;gHt=n0.a*.0012;wrapK=.42;}
else if(kd==3.){wrapK=.16;}
else if(kd==0.&&ly>200.){vc*=.94+.12*n0.b;rAdd+=(n0.a-.5)*.10+(n1.b-.5)*.05;}
else if(kd==5.){rAdd+=(n0.b-.5)*.14;}
${b === 'leaf' ? 'vc*=.80+.4*n0.b;wrapK=.35;' : ''}
diffuseColor.rgb=vc;
${b === 'glass' ? 'diffuseColor.a=.10;' : b === 'ice' ? 'diffuseColor.a=.62;' : b === 'syrup' ? 'diffuseColor.a=.93;' : b === 'glassd' ? 'diffuseColor.a=.90;' : b === 'jelly' ? 'diffuseColor.a=.80;' : b === 'water' ? 'diffuseColor.a=.72;' : ''}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(vMt.x+rAdd,.03,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vMt.y;')
      .replace('#include <normal_fragment_maps>', `if(ly<200.)normal=uvN(normal,-vViewPosition,vU,gNt);if(gHt!=0.)normal=bumpN(normal,-vViewPosition,gHt);`)
      .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse*=ao;reflectedLight.directDiffuse*=mix(1.,ao,.45);float aS=mix(1.,ao,.85);reflectedLight.indirectSpecular*=aS*aS;${b === 'leaf' ? 'reflectedLight.indirectDiffuse*=1.25;' : ''}`)
      .replace('#include <opaque_fragment>', `${b === 'glass' ? 'float sp=max(max(reflectedLight.directSpecular.r,reflectedLight.indirectSpecular.r),max(reflectedLight.directSpecular.g,reflectedLight.indirectSpecular.g));float fr=pow(1.-saturate(abs(dot(normalize(vViewPosition),normal))),3.);diffuseColor.a=clamp(.08+sp*.9+fr*.42,0.,1.);' : b === 'ice' ? 'float fr=pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.);diffuseColor.a=clamp(.5+fr*.4,0.,1.);outgoingLight+=vc*.10;' : ''}${b === 'emit' ? 'outgoingLight=vc*6.*uEx;' : ''}
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'prop-' + b; m.name = b; return mats[b] = m;
}
/* ---------- packs ---------- */
const P = {}, load = {};
// fetch the models that are not here yet
export const need = names => Promise.all([...new Set(names)].map(n => P[n] ? 0 : load[n] || (load[n] = gz('data/m/' + n + '.bin').then(b => { const h = new DataView(b).getUint32(0, true); P[n] = { ...JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, h))), b, o: 4 + h }; }).catch(e => { delete load[n]; throw e; }))));
export const has = k => !!P[k];
export const size = k => { const p = P[k]; return [p.hi[0] - p.lo[0], p.hi[2] - p.lo[2], p.hi[1] - p.lo[1]]; };
export const ext = k => { const p = P[k]; return p.e || (p.e = { lo: [p.lo[0], p.lo[2], -p.hi[1]], hi: [p.hi[0], p.hi[2], -p.lo[1]] }); };
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b].map(v => clamp(Math.pow(v, 1 / 2.2), 0, 1) * 255); };
// unpacked pieces: arrays per bucket
function pieces(k) {
  const p = P[k]; if (!p) throw new Error('no model ' + k); if (p.pc) return p.pc; const S = [0, 1, 2].map(a => (p.hi[a] - p.lo[a]) / 65535);
  p.pc = p.m.map(m => { const n = m.n, f = FAM[m.f] || FAM.paint, L = f[2] === -1 ? 255 : LX[f[2]], sc = L < 255 ? 1 / LAYERS[L][1] : 1, V = new Uint16Array(p.b, p.o + m.p, n * 3), N = new Int8Array(p.b, p.o + m.r, n * 3), C = new Uint8Array(p.b, p.o + m.c, n * 3), A = new Uint8Array(p.b, p.o + m.a, n), X = new Uint8Array(p.b, p.o + m.ax, n), I = m.w ? new Uint32Array(p.b, p.o + m.i, m.t) : new Uint16Array(p.b, p.o + m.i, m.t);
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), co = new Uint8Array(n * 4), am = new Uint8Array(n * 4), uv = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) { const x = p.lo[0] + V[i] * S[0], y = p.lo[1] + V[n + i] * S[1], z = p.lo[2] + V[2 * n + i] * S[2]; pos[i * 3] = x; pos[i * 3 + 1] = z; pos[i * 3 + 2] = -y; nor[i * 3] = N[i] / 127; nor[i * 3 + 1] = N[2 * n + i] / 127; nor[i * 3 + 2] = -N[n + i] / 127;
      co[i * 4] = C[i]; co[i * 4 + 1] = C[n + i]; co[i * 4 + 2] = C[2 * n + i]; co[i * 4 + 3] = A[i]; am[i * 4] = f[0] * 255; am[i * 4 + 1] = f[1] * 255; am[i * 4 + 2] = L; am[i * 4 + 3] = f[3] * 16;
      const ax = X[i], u = ax === 0 ? y : x, v = ax === 2 ? y : z; uv[i * 2] = (f[2] === 'oak' || f[2] === 'walnut' || f[2] === 'pine' || f[2] === 'brushed' ? u : u) * sc; uv[i * 2 + 1] = v * sc; }
    return { fam: m.f, b: f[4] || 'solid', n, pos, nor, co, am, uv, I }; }); return p.pc;
}
const v = new THREE.Vector3(), nm = new THREE.Matrix3();
// gathers many placed models and joins them by material
export class Batch {
  constructor() { this.b = {}; this.tris = 0; }
  // dye: { 'family#hex' or family or '*': '#hex' } replaces a colour; tint: multiplies
  add(k, mx = new THREE.Matrix4(), o = {}) {
    nm.getNormalMatrix(mx); const flip = mx.determinant() < 0;
    for (const q of pieces(k)) { const B = this.b[q.b] || (this.b[q.b] = { n: 0, i: 0, l: [] }); const dye = o.dye && (o.dye[q.fam] || o.dye['*']); B.l.push({ q, mx: mx.clone(), nm: nm.clone(), dye: dye ? lin(dye) : null, tint: o.tint || null, flip, uo: o.uo || 0 }); B.n += q.n; B.i += q.I.length; this.tris += q.I.length / 3; }
    return this;
  }
  build(o = {}) {
    const G = new THREE.Group();
    for (const k in this.b) { const B = this.b[k], g = new THREE.BufferGeometry(), pos = new Float32Array(B.n * 3), nor = new Int8Array(B.n * 4), co = new Uint8Array(B.n * 4), am = new Uint8Array(B.n * 4), uv = new Float32Array(B.n * 2), I = B.n > 65535 ? new Uint32Array(B.i) : new Uint16Array(B.i); let a = 0, c = 0;
      for (const { q, mx, nm, dye, tint, flip, uo } of B.l) { const e = mx.elements, f = nm.elements; 
        // a dyed part keeps its own light and dark
        let mean = 0; if (dye) { for (let i = 0; i < q.n; i++) mean += q.co[i * 4] + q.co[i * 4 + 1] + q.co[i * 4 + 2]; mean = Math.max(1, mean / q.n / 3); }
        for (let i = 0; i < q.n; i++) { const x = q.pos[i * 3], y = q.pos[i * 3 + 1], z = q.pos[i * 3 + 2], j = a + i; pos[j * 3] = e[0] * x + e[4] * y + e[8] * z + e[12]; pos[j * 3 + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; pos[j * 3 + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
          const p = q.nor[i * 3], r = q.nor[i * 3 + 1], s = q.nor[i * 3 + 2]; v.set(f[0] * p + f[3] * r + f[6] * s, f[1] * p + f[4] * r + f[7] * s, f[2] * p + f[5] * r + f[8] * s).normalize(); nor[j * 4] = v.x * 127; nor[j * 4 + 1] = v.y * 127; nor[j * 4 + 2] = v.z * 127;
          for (let h = 0; h < 3; h++) { let w = q.co[i * 4 + h]; if (dye) w = dye[h] * clamp((q.co[i * 4] + q.co[i * 4 + 1] + q.co[i * 4 + 2]) / 3 / mean, .35, 1.6); if (tint) w *= tint[h]; co[j * 4 + h] = clamp(w, 0, 255); } co[j * 4 + 3] = q.co[i * 4 + 3];
          am.set(q.am.subarray(i * 4, i * 4 + 4), j * 4); uv[j * 2] = q.uv[i * 2] + uo; uv[j * 2 + 1] = q.uv[i * 2 + 1] + uo * .37; }
        const J = q.I; for (let i = 0; i < J.length; i += 3) { I[c] = a + J[i]; I[c + 1] = a + J[i + (flip ? 2 : 1)]; I[c + 2] = a + J[i + (flip ? 1 : 2)]; c += 3; } a += q.n; }
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(nor, 4), 3, 0, true)); g.setAttribute('aCo', new THREE.BufferAttribute(co, 4, true)); g.setAttribute('aM', new THREE.BufferAttribute(am, 4, true)); g.setAttribute('aUv', new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(I, 1)); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, mat(k)); m.name = k; m.castShadow = k !== 'glass' && k !== 'emit' && k !== 'water'; m.receiveShadow = k !== 'emit' && k !== 'glass'; if (k === 'glass' || k === 'ice' || k === 'water') m.renderOrder = k === 'water' ? 2 : 4; G.add(m); }
    return G;
  }
}
const geos = {};
// one model on its own, for things that move
export function make(k, o = {}) { const id = k + JSON.stringify(o); let g = geos[id]; if (!g) g = geos[id] = new Batch().add(k, new THREE.Matrix4(), o).build(); const c = new THREE.Group(); for (const m of g.children) { const x = new THREE.Mesh(m.geometry, m.material); x.name = m.name; x.castShadow = m.castShadow; x.receiveShadow = m.receiveShadow; x.renderOrder = m.renderOrder; c.add(x); } c.name = k; return c; }
