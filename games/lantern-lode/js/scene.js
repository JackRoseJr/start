/* ---------- The mine: textures, materials, props ---------- */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const V = (x,y,z) => new THREE.Vector3(x,y,z), C = h => new THREE.Color(h);
const clamp = (v,a,b) => Math.max(a, Math.min(b, v)), mix = (a,b,t) => a + (b-a)*t;
const GEM = [0x7a2ff0, 0xffa000, 0x05b46c, 0xe8123a, 0x1c9dff, 0xdfe6ff, 0xffd9f2];   // amethyst, citrine, emerald, garnet, aquamarine, moonstone, opal

/* Surface textures are grown from noise, so nothing has to download */
const Tex = (() => {
  const r = LL.rng(77), perm = new Float32Array(65536).map(() => r());
  const n2 = (x,y,p) => { const xi=Math.floor(x), yi=Math.floor(y), fx=x-xi, fy=y-yi, u=fx*fx*(3-2*fx), v=fy*fy*(3-2*fy); const h=(a,b)=>perm[(((a%p)+p)%p)*131+(((b%p)+p)%p)*7919&65535]; return mix(mix(h(xi,yi),h(xi+1,yi),u),mix(h(xi,yi+1),h(xi+1,yi+1),u),v); };
  const fbm = (x,y,p,o=5) => { let s=0,a=.5,q=p; for (let i=0;i<o;i++) { s+=a*n2(x*q,y*q,q); q*=2; a*=.5; } return s; };
  const make = (w,h,fn,ramp,bump,rep=[1,1],rough) => {
    const f = new Float32Array(w*h); for (let y=0;y<h;y++) for (let x=0;x<w;x++) f[y*w+x]=fn(x/w,y/h);
    const mk = put => { const c=document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d'), im=g.createImageData(w,h); for (let y=0;y<h;y++) for (let x=0;x<w;x++) { const i=y*w+x; put(im.data,i*4,x,y,f[i]); im.data[i*4+3]=255; } g.putImageData(im,0,0); const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy=8; return t; };
    const map = mk((d,i,x,y,v) => { const q=ramp(clamp(v,0,1),x/w,y/h); d[i]=q[0]; d[i+1]=q[1]; d[i+2]=q[2]; }); map.colorSpace = THREE.SRGBColorSpace;
    const normalMap = mk((d,i,x,y) => { const a=f[y*w+(x+1)%w]-f[y*w+(x+w-1)%w], b=f[((y+1)%h)*w+x]-f[((y+h-1)%h)*w+x]; const nx=-a*bump, ny=b*bump, l=Math.hypot(nx,ny,1); d[i]=(nx/l*.5+.5)*255; d[i+1]=(ny/l*.5+.5)*255; d[i+2]=(1/l*.5+.5)*255; });
    const roughnessMap = rough && mk((d,i,x,y,v) => { d[i]=0; d[i+1]=255*rough(v,x/w,y/h); d[i+2]=255; });
    return roughnessMap ? { map, normalMap, roughnessMap } : { map, normalMap };
  };
  const ramp = (a,b,c) => v => v<.5 ? a.map((q,i)=>mix(q,b[i],v*2)) : b.map((q,i)=>mix(q,c[i],v*2-1));
  return { fbm, make, ramp };
})();
const ridge = (x,y,p) => { let s=0,a=.55,q=p; for (let i=0;i<5;i++) { s+=a*(1-Math.abs(Tex.fbm(x+i*.13,y+i*.37,q,2)*2.66-1)); q*=2; a*=.5; } return s; };
/* Hewn rock: every chisel facet is a tilted plane, with fine grain and dark seams between */
const hew = (() => { const h=LL.rng(31), R=new Float32Array(4096*4).map(()=>h()); return (x,y,p) => { const X=x*p, Y=y*p, xi=Math.floor(X), yi=Math.floor(Y); let a=9,b=9,v=0; for (let j=-1;j<2;j++) for (let i=-1;i<2;i++) { const cx=((xi+i)%p+p)%p, cy=((yi+j)%p+p)%p, k=((cx*57+cy*131+p*17)&4095)*4, dx=xi+i+R[k]-X, dy=yi+j+R[k+1]-Y, d=dx*dx+dy*dy; if (d<a) { b=a; a=d; v=.5+(R[k+2]-.5)*.7+(dx*(R[k+3]-.5)+dy*(R[k]-.5))*1.5; } else if (d<b) b=d; } return [clamp(v,0,1), Math.sqrt(b)-Math.sqrt(a)]; }; })();
const rockF = (x,y) => { const wx=x+Tex.fbm(x,y,6,3)*.05, wy=y+Tex.fbm(y,x,6,3)*.05, A=hew(wx,wy,5), B=hew(wx+.3,wy+.1,14); return A[0]*.42+B[0]*.24+Tex.fbm(x,y,24,5)*.36-(A[1]<.06?(.06-A[1])*2.4:0)-(B[1]<.07?(.07-B[1])*1.1:0); };
const rockT = Tex.make(768,768,rockF, (v,x,y)=>{ const k=.42+v*.95, t=Tex.fbm(x,y,5,4), rust=clamp((t-.5)*4,0,1), wet=clamp((Tex.fbm(y,x,7,3)-.5)*5,0,1); return [(128+34*rust)*k*(1-wet*.3),(120+6*rust)*k*(1-wet*.25),(112-18*rust)*k*(1-wet*.2)].map(q=>clamp(q,8,235)); }, 9, [7,6], (v,x,y)=>clamp(.93-clamp((Tex.fbm(y,x,7,3)-.5)*5,0,1)*.5,.3,.95));
/* Weathered mine timber: grain bent round knots, drying cracks, grime */
const KN=[[.3,.22,.05],[.74,.55,.065],[.2,.82,.04]];
const grain=(x,y)=>{ let u=x+(Tex.fbm(x,y*.5,4,3)-.5)*.06, kn=0; for (const [a,b,q] of KN) { const dx=x-a, dy=(y-b)*.42, d=Math.hypot(dx,dy); u+=Math.sign(dx||1)*q*Math.exp(-d*d/(q*q*2.2))*.55; kn=Math.max(kn,clamp(1.15-d/q*1.4,0,1)); } return [u,kn]; };
const woodT = Tex.make(512,1024,(x,y)=>{ const [u,kn]=grain(x,y); const fib=Tex.fbm(u,y*.045,72,3), ring=.5+.5*Math.sin(u*74+Tex.fbm(u,y*.12,5,3)*11); const ck=Tex.fbm(u+.4,y*.03,38,2); return clamp(fib*.55+ring*.2+.12-(ck>.6?(ck-.6)*3.4:0)-kn*.3,0,1); }, (v,x,y)=>{ const kn=grain(x,y)[1], g=Tex.fbm(x,y*.4,5,4), k=(.28+v*1.05)*(1-kn*.45)*(.72+g*.56); const grey=clamp((g-.42)*2.2,0,.55); return [mix(150,128,grey)*k,mix(104,116,grey)*k,mix(66,102,grey)*k]; }, 7, [1,1], v=>clamp(1.02-.3*v,.6,1));
const copperT = Tex.make(512,512,(x,y)=>Tex.fbm(x,y,9,5)*.6+hew(x,y,16)[0]*.12+(Tex.fbm(x,y*.15,60,2)>.6?.2:0),(v,x,y)=>{ const p=clamp((Tex.fbm(x+.2,y,5,5)-.5)*5.5-(y>.2?.35:0),0,1), k=.62+v*.6; return [mix(236,84,p)*k,mix(150,150,p)*k,mix(112,128,p)*k].map(q=>clamp(q,0,255)); },2.2,[2,1],(v,x,y)=>clamp(.34+v*.35+clamp((Tex.fbm(x+.2,y,5,5)-.5)*5,0,1)*.4,.2,.95));
const metalT = Tex.make(256,256,(x,y)=>Tex.fbm(x,y,6,5)*.7+Tex.fbm(x*.2,y,64,2)*.25, Tex.ramp([120,112,104],[205,200,194],[255,252,246]), 1.6, [1,1], v=>clamp(.95-v*1.0,.22,.9));

/* A small painted room that all shiny surfaces reflect */
function envMap(renderer, tint) {
  const s = new THREE.Scene(), g = new THREE.BoxGeometry(1,1,1);
  const add = (c,i,p,z) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color:C(c).multiplyScalar(i) })); m.position.set(...p); m.scale.set(...z); s.add(m); };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(30,24,16), new THREE.MeshBasicMaterial({ color:C(tint).multiplyScalar(.16), side:THREE.BackSide })));
  add(0xffe2b8, 16, [-9,8,9], [3,5,1]); add(0xffc98a, 9, [10,3,8], [1.6,4,1]); add(tint, 5, [0,13,-2], [14,.5,5]); add(0xdfeaff, 7, [3,10,14], [6,1.2,1]);
  add(tint, 2.4, [-13,0,-6], [1,9,5]); add(0x20160e, 1, [0,-12,0], [26,1,26]); add(0xffffff, 12, [-3,3,16], [.7,5,.5]); add(0xffffff, 8, [6,-2,15], [.5,2,.5]);
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, .015).texture; p.dispose(); return t;
}

/* ---------- Geometry helpers ---------- */
const at = (g,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1) => { const m=new THREE.Matrix4().compose(V(x,y,z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)), Array.isArray(s)?V(...s):V(s,s,s)); return g.applyMatrix4(m); };
const paint = (g,c) => { g = g.index ? g.toNonIndexed() : g; const k=C(c), n=g.attributes.position.count, a=new Float32Array(n*3); for (let i=0;i<n;i++) k.toArray(a,i*3); g.setAttribute('color', new THREE.BufferAttribute(a,3)); return g; };
const join = a => mergeGeometries(a.map(g => { g = g.index ? g.toNonIndexed() : g; if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2)); return g; }));
const facet = g => { g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); return g; };
function cut(n, rings) {                              // a faceted stone from rings of [radius, z, twist]
  const p=[], pt=(r,i)=>{ const a=(i+r[2])/n*Math.PI*2; return [Math.cos(a)*r[0],Math.sin(a)*r[0],r[1]]; };
  for (let k=0;k<rings.length-1;k++) for (let i=0;i<n;i++) { const A=rings[k],B=rings[k+1]; const a=pt(A,i),b=pt(A,i+1),c=pt(B,i),d=pt(B,i+1); if (A[2]>B[2]) p.push(...a,...c,...d,...a,...d,...b); else p.push(...a,...c,...b,...b,...c,...d); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(p.length/3*2),2)); g.computeVertexNormals(); return g;
}
const shift = (g,sx,sy,dy) => { g.scale(sx,sy,1); g.translate(0,dy,0); g.computeVertexNormals(); return g; };
const pear = () => { const g=new THREE.SphereGeometry(.44,40,28), p=g.attributes.position; for (let i=0;i<p.count;i++) { const y=p.getY(i)/.44; p.setXYZ(i,p.getX(i)*(1.02-.42*Math.max(0,y)**1.4-.05*y),p.getY(i)*1.08-.02,p.getZ(i)*.8); } g.computeVertexNormals(); return g; };
const GEOS = [
  cut(6, [[0,.33,0],[.24,.33,0],[.37,.24,.5],[.475,.08,0],[.475,-.06,0],[.27,-.28,.5],[0,-.4,0]]),
  cut(4, [[0,.31,.5],[.36,.31,.5],[.47,.24,.5],[.575,.1,.5],[.6,-.04,.5],[.42,-.24,.5],[0,-.38,.5]]),
  cut(12,[[0,.32,0],[.25,.32,0],[.36,.24,.5],[.465,.08,0],[.465,-.05,0],[.2,-.3,.5],[0,-.4,0]]),
  shift(cut(3, [[0,.32,.75],[.3,.32,.75],[.47,.22,.75],[.6,.08,.75],[.6,-.05,.75],[.3,-.26,.75],[0,-.38,.75]]),.93,.93,-.13),
  shift(cut(4, [[0,.32,0],[.26,.32,0],[.4,.23,0],[.52,.08,0],[.52,-.05,0],[.26,-.27,0],[0,-.38,0]]),.8,.98,0),
  shift(cut(5, [[0,.32,.25],[.27,.32,.25],[.36,.24,.75],[.5,.08,.25],[.5,-.05,.25],[.24,-.28,.75],[0,-.38,.25]]),.98,.98,-.03),
  pear() ];
/* The same stones as bounding planes, so light can be followed as it bounces around inside */
function planes(n, tw, R, sx=1, sy=1, dy=0) {
  const out=[], a=R*Math.cos(Math.PI/n), add=(x,y,z,d)=>{ x/=sx; y/=sy; const l=Math.hypot(x,y,z); out.push(new THREE.Vector4(x/l,y/l,z/l,(d+y*dy)/l)); };
  add(0,0,1,.32); const ring=(k,off,z,r)=>{ for (let i=0;i<n;i++) { const t=(i+tw+off)/n*Math.PI*2, c=Math.cos(k), s=Math.sin(k); add(Math.cos(t)*c,Math.sin(t)*c,s,r*c+z*s); } };
  ring(0,.5,0,a); ring(.86,.5,.08,a); ring(-.8,.5,-.05,a); ring(1.12,0,.12,R*.9); ring(-.98,0,-.12,R*.86); return out;
}
const PLANES = [planes(6,0,.475),planes(4,.5,.59),planes(8,0,.48),planes(3,.75,.6,.93,.93,-.13),planes(4,0,.52,.8,.98,0),planes(5,.25,.5,.98,.98,-.03)];

/* Ray-traced stone: light bends in through the crown, bounces off the pavilion, is tinted by the depth it
   crosses, and splits slightly by colour on the way out. The lights are a small painted studio. */
const GEMU = { uTint:{ value:new THREE.Color(0xffb877) }, uT:{ value:0 } };
const STUDIO = `
uniform vec3 uTint; uniform float uT;
float box(vec3 d, vec3 c, float w, float h){ vec3 u=normalize(cross(vec3(0.,1.,.001),c)), v=cross(c,u); float f=dot(d,c); vec2 q=vec2(dot(d,u),dot(d,v))/max(f,.001); return step(0.,f)*smoothstep(w,w*.72,abs(q.x))*smoothstep(h,h*.72,abs(q.y)); }
vec3 studio(vec3 d){
  vec3 c = mix(vec3(.012,.012,.014), uTint*.17+.05, smoothstep(-.5,.9,d.y+.35*d.z));
  c += vec3(1.,.93,.8)*4.6*box(d,normalize(vec3(-.45,.62,.65)),.30,.24) + vec3(1.,.78,.5)*2.4*box(d,normalize(vec3(.75,.12,.65)),.16,.42);
  c += uTint*1.9*box(d,normalize(vec3(-.8,-.1,.55)),.14,.46) + vec3(.85,.93,1.)*2.6*box(d,normalize(vec3(.22,.88,.38)),.5,.13) + uTint*.9*box(d,normalize(vec3(.1,-.75,.65)),.5,.16);
  vec3 g=normalize(d)*5.2; float cell=sin(g.x*2.1+1.)*sin(g.y*2.4+.5)*sin(g.z*2.3+2.); c=c*(.62+.75*smoothstep(-.12,.2,cell))+(uTint*.35+.45)*smoothstep(.22,.5,cell)*1.15;
  return c + vec3(1.)*7.*(smoothstep(.9965,.9985,dot(d,normalize(vec3(.12,.3,.94))))+smoothstep(.997,.9988,dot(d,normalize(vec3(-.35,-.2,.9)))));
}`;
function stoneMat(kind, star) {
  const hex=GEM[kind], opal=kind===6, col=C(hex), milk=kind===5?.32:0;
  const m=new THREE.MeshPhysicalMaterial({ color:opal?C(0xb9b2bd):col.clone().multiplyScalar(milk?.2:.05), roughness:opal?.18:.07, metalness:0, ior:1.7, clearcoat:1, clearcoatRoughness:.04, envMapIntensity:opal?.7:.85 });
  m.onBeforeCompile=s=>{
    Object.assign(s.uniforms,GEMU,{ uGem:{ value:col } }); if (!opal) s.uniforms.uP={ value:PLANES[kind] };
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO; varying vec3 vN; varying vec3 vD; varying float vS;').replace('#include <project_vertex>',`#include <project_vertex>
      mat4 mm=modelMatrix;
      #ifdef USE_INSTANCING
        mm=mm*instanceMatrix;
      #endif
      vO=position; vN=normal; vec3 w=(mm*vec4(position,1.)).xyz-cameraPosition; vD=transpose(mat3(mm))*w; vS=mm[3].x*3.1+mm[3].y*1.7;`);
    const body=opal?`
      vec3 V=normalize(vD), N=normalize(vN); vec3 q=vO*6.5+V*.55; vec3 ip=floor(q), fp=fract(q); float b1=9.; vec3 id=vec3(0.);
      for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z); vec3 h=fract(sin(vec3(dot(ip+g,vec3(127.1,311.7,74.7)),dot(ip+g,vec3(269.5,183.3,246.1)),dot(ip+g,vec3(113.5,271.9,124.6))))*43758.5453); float e=length(g+h-fp); if(e<b1){b1=e;id=h;} }
      float a=dot(normalize(id-.5),reflect(V,N)); float hue=id.x+a*.7+uT*.03+vS*.1; vec3 fire=clamp(abs(fract(hue+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);
      totalEmissiveRadiance+=fire*fire*pow(clamp(.5+.5*sin(a*9.+id.y*6.3+uT*.5),0.,1.),2.2)*(1.1-b1)*1.25+vec3(.10,.09,.12);`:`
      vec3 N=normalize(vN), d=refract(normalize(vD),N,1./1.72), p=vO, sum=vec3(0.), through=vec3(1.); float len=0.;
      vec3 absorb=-log(clamp(uGem,.02,.97))*${milk?'.9':kind===1?'.95':'1.25'};
      for(int b=0;b<BOUNCE;b++){
        float t=9.; vec3 Q=N; for(int i=0;i<NP;i++){ float k=dot(uP[i].xyz,d); if(k>1e-4){ float u=(uP[i].w-dot(uP[i].xyz,p))/k; if(u<t){ t=u; Q=uP[i].xyz; } } }
        t=max(t,.002); p+=d*t; len+=t; float c=dot(d,Q); vec3 o=refract(d,-Q,1.72); vec3 tint=exp(-absorb*len);
        if(dot(o,o)>.01){ float F=.07+.93*pow(1.-clamp(c,0.,1.),5.); vec3 oR=refract(d,-Q,1.69), oB=refract(d,-Q,1.75); if(dot(oB,oB)<.01) oB=o; vec3 L=vec3(studio(oR).r,studio(o).g,studio(oB).b); sum+=through*(1.-F)*L*tint; through*=F; }
        d=reflect(d,-Q);
      }
      sum+=through*studio(d)*exp(-absorb*len)*.75;
      vec3 V=normalize(vD); float face=clamp(dot(-V,N),0.,1.);
      sum=sum*1.15+uGem*(.10+.08*face)+uGem*uGem*.08;
      ${milk?`float ad=exp(-9.*length(vO.xy-vec2(-V.x,-V.y)*.9-vec2(.06*sin(uT*.6+vS),.05)))*1.5; sum=mix(sum,vec3(.42,.47,.60),${milk})+vec3(.45,.62,1.)*ad;`:''}
      ${star?`vec2 sp=vO.xy-vec2(-V.x,-V.y)*.6-vec2(.05*sin(uT*.9+vS),.04*cos(uT*.7+vS))${kind===3?'+vec2(0.,.1)':''}; float an=atan(sp.y,sp.x)+.3, rr=length(sp); float ray=exp(-abs(sin(an*3.))*rr*46.)*smoothstep(.42,.02,rr); ${kind===5?`sum=mix(sum*.8,vec3(.02,.12,.95),clamp(ray*1.5+exp(-rr*20.),0.,1.));`:`sum+=(vec3(1.)*.75+uGem*.5)*ray*(1.9+.5*sin(uT*3.+vS))+vec3(1.4)*exp(-rr*26.);`}`:''}
      totalEmissiveRadiance+=sum;`;
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\n#define NP ${opal?1:PLANES[kind].length}\n#define BOUNCE ${World.bounce}\nvarying vec3 vO; varying vec3 vN; varying vec3 vD; varying float vS; uniform vec3 uGem; ${opal?'':'uniform vec4 uP[NP];'}${STUDIO}`)
      .replace('#include <emissivemap_fragment>',`{ ${body} }`).replace('#include <opaque_fragment>','outgoingLight=min(outgoingLight,vec3(2.1));\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey=()=>`stone${kind}${star?'s':''}${World.bounce}`; return m;
}

/* Critter shells: a cheaper stone, with painted inner facets instead of traced ones */
function gemMat(hex, o = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color:C(hex).multiplyScalar(.42), roughness:.12, metalness:0, ior:1.75, clearcoat:1, clearcoatRoughness:.08, envMapIntensity:1.0, ...o });
  m.onBeforeCompile = s => {
    s.uniforms.uGem = { value:C(hex) }; s.uniforms.uGlow = m.userData.glow = { value:1 };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vObj; uniform vec3 uGem; uniform float uGlow;')
      .replace('#include <emissivemap_fragment>', `
      { vec3 Vw = normalize(vViewPosition); vec3 Rf = refract(-Vw, normalize(normal), .56);
        vec3 q = vObj*3.1 + Rf*1.9; float f = 0.;
        for (int i=0;i<3;i++) { q = abs(fract(q*.5+.5)*2.-1.); q = q.zxy*1.18 + Rf*.35; }
        float facet = smoothstep(.25,1.25,q.x+q.y*.5);
        float spark = pow(clamp(1.-abs(q.z-.62)*2.2,0.,1.),14.);
        float core = pow(clamp(dot(-Rf, Vw),0.,1.),2.);
        vec3 deep = uGem*uGem*.22, lit = uGem*1.05 + .05;
        totalEmissiveRadiance += (mix(deep, lit, facet*.62+core*.16) + (uGem*.6+.5)*spark*.8) * uGlow * .62; }`)
      .replace('#include <opaque_fragment>', 'outgoingLight = min(outgoingLight, vec3(1.7));\n#include <opaque_fragment>');
  };
  return m;
}

/* ---------- Critters: gem shells on real little bodies ---------- */
const BUGS = (() => {
  const sph = (r,a=14,b=10) => new THREE.SphereGeometry(r,a,b), limb = (x1,y1,z1,x2,y2,z2,r=.03) => { const a=V(x1,y1,z1), b=V(x2,y2,z2), g=new THREE.CylinderGeometry(r*.65,r,a.distanceTo(b),6); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0), b.clone().sub(a).normalize())); return g.translate((x1+x2)/2,(y1+y2)/2,(z1+z2)/2); };
  const eye = (x,y,z,r=.075) => [paint(at(sph(r),x,y,z),0xf4efe2), paint(at(sph(r*.62),x,y,z+r*.55),0x080808), paint(at(sph(r*.2,6,5),x+r*.2,y+r*.25,z+r*1.1),0xffffff)];
  const crabShell = facet(at(new THREE.IcosahedronGeometry(.36,1),0,.0,.04,.3,.2,0,[1.05,.74,.72]));
  const claw = s => [paint(limb(s*.26,-.1,.1,s*.4,.12,.16,.045),0x4d2a5c), paint(at(sph(.13),s*.38,.25,.16,0,0,s*.3,[.85,1.15,.7]),0x8a52b8), paint(at(new THREE.ConeGeometry(.055,.17,7),s*.45,.38,.16,0,0,s*-.15),0xe7d9f2), paint(at(new THREE.ConeGeometry(.045,.13,7),s*.32,.37,.16,0,0,s*.25),0xe7d9f2)];
  const crab = { shell:crabShell, body:join([...claw(1),...claw(-1),paint(at(sph(.25),0,-.12,.06,0,0,0,[1.1,.6,.8]),0x3b2147),...eye(.12,.2,.3),...eye(-.12,.2,.3),paint(limb(.07,.05,.2,.12,.2,.28),0x4d2a5c),paint(limb(-.07,.05,.2,-.12,.2,.28),0x4d2a5c)]),
    legs:join([-1,1].flatMap(s=>[0,1,2].flatMap(i=>[paint(limb(s*.24,-.1,.02,s*(.42-i*.05),-.12-i*.08,.1,.032),0x4d2a5c),paint(limb(s*(.42-i*.05),-.12-i*.08,.1,s*(.44-i*.09),-.3-i*.05,.05,.026),0x2d1737)]))) };
  const half = s => { const g=new THREE.SphereGeometry(.36,7,6,s>0?-Math.PI/2:Math.PI/2,Math.PI); return at(g,s*.018,-.06,.02,0,0,s*.05,[.95,1.12,.72]); };
  const beetle = { shell:facet(join([half(1),half(-1)])),
    body:join([paint(at(sph(.21),0,.3,.05,0,0,0,[1.15,.66,.8]),0x2a1a0c),paint(at(sph(.34),0,-.06,-.04,0,0,0,[1,1.1,.6]),0x20140a),...eye(.12,.34,.2,.068),...eye(-.12,.34,.2,.068),paint(limb(.05,.42,.08,.16,.52,.14,.018),0x5a3a18),paint(limb(-.05,.42,.08,-.16,.52,.14,.018),0x5a3a18)]),
    legs:join([-1,1].flatMap(s=>[0,1,2].flatMap(i=>[paint(limb(s*.26,.14-i*.2,.0,s*.43,.2-i*.24,.08,.032),0x3a260f),paint(limb(s*.43,.2-i*.24,.08,s*.46,.06-i*.22,.02,.024),0x20140a)]))),
    plate:join([at(new THREE.TorusGeometry(.35,.05,6,20),0,-.06,.07,0,0,0,[.98,1.12,1]),at(new THREE.BoxGeometry(.72,.13,.07),0,-.06,.27),at(new THREE.BoxGeometry(.13,.74,.07),0,-.06,.265),...[[0,-.06,.32],[.25,-.06,.32],[-.25,-.06,.32],[0,.18,.32],[0,-.3,.32]].map(p=>at(sph(.05,8,6),...p))]) };
  const pts=[]; for (let i=0;i<=54;i++) { const t=i/54, a=t*Math.PI*4.3, r=.29*Math.pow(1-t,.9)+.0; pts.push(V(Math.cos(a)*r*.92+.05,Math.sin(a)*r*.92+.06,t*.2)); }
  const tube=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),46,.135,7), tp=tube.attributes.position; for (let i=0;i<=46;i++) for (let j=0;j<=7;j++) { const k=i*8+j, c=new THREE.CatmullRomCurve3(pts).getPointAt(i/46), s=1.05-.62*i/46; tp.setXYZ(k,mix(c.x,tp.getX(k),s),mix(c.y,tp.getY(k),s),mix(c.z,tp.getZ(k),s)); }
  const snail = { shell:facet(tube),
    body:join([paint(at(sph(.2),.02,-.3,.06,0,0,0,[2.0,.52,.9]),0xb9ad86),paint(at(sph(.14),-.34,-.16,.1,0,0,.25,[.85,1.35,.85]),0xc9be98),paint(limb(-.3,-.04,.12,-.25,.16,.2,.03),0xc9be98),paint(limb(-.39,-.04,.12,-.44,.14,.2,.03),0xc9be98),...eye(-.24,.19,.22,.07),...eye(-.45,.17,.22,.07)]),
    legs:join([paint(at(sph(.16),.3,-.35,.05,0,0,0,[1.1,.34,.7]),0xa99d78),paint(at(sph(.15),-.12,-.36,.09,0,0,0,[1.6,.3,.7]),0xa99d78)]) };
  const ball=(x,y,z,q,c)=>paint(at(sph(q,10,8),x,y,z),c), gemBall=(x,y,z,s,rz=0)=>at(new THREE.IcosahedronGeometry(1,1),x,y,z,0,0,rz,s);
  const tail=[[.16,-.3,.02],[.3,-.24,.06],[.38,-.09,.1],[.38,.07,.15],[.31,.2,.2]];
  const scorpion={ shell:facet(join([gemBall(0,.1,.05,[.23,.17,.16]),gemBall(0,-.08,.04,[.21,.14,.15]),gemBall(.03,-.23,.03,[.16,.11,.12]),...tail.map((q,i)=>gemBall(...q,[.1-i*.008,.1-i*.008,.09]))])),
    body:join([paint(at(new THREE.ConeGeometry(.055,.2,8),.2,.27,.24,0,0,1.0),0x1c0507),...[1,-1].flatMap(s=>[paint(limb(s*.17,.18,.06,s*.33,.27,.12,.042),0x5a0f18),ball(s*.35,.36,.12,.09,0x8d1a28),paint(at(new THREE.ConeGeometry(.04,.16,7),s*.4,.46,.12,0,0,s*-.1),0x2b070b),paint(at(new THREE.ConeGeometry(.035,.14,7),s*.31,.46,.12,0,0,s*.2),0x2b070b)]),...eye(.09,.27,.16,.062),...eye(-.09,.27,.16,.062)]),
    legs:join([-1,1].flatMap(s=>[0,1,2].flatMap(i=>[paint(limb(s*.17,.06-i*.11,.02,s*.34,.08-i*.15,.1,.026),0x5a0f18),paint(limb(s*.34,.08-i*.15,.1,s*(.42-i*.02),-.04-i*.17,.02,.02),0x2b070b)]))) };
  const wing=(s,x,y,a,q)=>at(new THREE.IcosahedronGeometry(1,1),s*x,y,.03,0,s*.28,s*a,q);
  const moth={ shell:facet(join([1,-1].flatMap(s=>[wing(s,.25,.12,.55,[.25,.17,.05]),wing(s,.2,-.18,-.55,[.2,.14,.045])]))),
    body:join([ball(0,.1,.08,.13,0x4a5563),ball(0,-.02,.08,.115,0x6d7b8b),ball(0,-.14,.07,.1,0x4a5563),ball(0,-.25,.06,.075,0x6d7b8b),ball(0,.24,.1,.1,0x8a99aa),...eye(.07,.27,.17,.06),...eye(-.07,.27,.17,.06)]),
    legs:join([1,-1].flatMap(s=>[paint(limb(s*.04,.32,.1,s*.17,.46,.14,.016),0x39424d),...[0,1,2,3].map(i=>paint(limb(s*(.07+i*.03),.35+i*.032,.115,s*(.14+i*.03),.33+i*.035,.14,.009),0x8a99aa))])) };
  const spider={ shell:facet(at(new THREE.IcosahedronGeometry(1,1),0,-.12,.06,0,.2,0,[.25,.27,.2])),
    body:join([ball(0,.16,.08,.155,0x3a3d48),...eye(.075,.2,.2,.07),...eye(-.075,.2,.2,.07),ball(.15,.27,.15,.028,0x090909),ball(-.15,.27,.15,.028,0x090909),paint(limb(.04,.06,.2,.05,-.02,.22,.022),0xd8d2c4),paint(limb(-.04,.06,.2,-.05,-.02,.22,.022),0xd8d2c4)]),
    legs:join([-1,1].flatMap(s=>[0,1,2,3].flatMap(i=>{ const a=.75-i*.52, kx=s*(.13+Math.cos(a)*.21), ky=.1+Math.sin(a)*.24; return [paint(limb(s*.1,.12-i*.02,.05,kx,ky+.05,.16,.026),0x3a3d48),paint(limb(kx,ky+.05,.16,s*(.14+Math.cos(a)*.31),ky+(i<2?.1:-.16),.0,.019),0x1f2129),ball(kx,ky+.05,.16,.03,0xaab0c4)]; }))) };
  return [crab, beetle, snail, scorpion, moth, spider];
})();

class Pool {                                          // one instanced mesh refilled each frame
  constructor(scene, geo, mat, max, shadow = true) { this.m = new THREE.InstancedMesh(geo, mat, max); this.m.frustumCulled = false; this.m.castShadow = shadow; this.m.receiveShadow = shadow; this.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.n = 0; this.max = max; scene.add(this.m); }
  add(mx) { if (this.n < this.max) this.m.setMatrixAt(this.n++, mx); }
  end() { this.m.count = this.n; this.m.visible = this.n > 0; this.m.instanceMatrix.needsUpdate = true; this.n = 0; }
}

/* ---------- Region looks ---------- */
const LOOK = [
  { rock:0x8a7a68, fog:0x1b1512, tint:0xffb877, key:0xffdfb4, k:2.6, far:0xffc27a, hemi:0x8c7a66, floor:0x6d5d4e, slate:0xffffff },
  { rock:0x5e7a80, fog:0x0c1c21, tint:0x7fd0dc, key:0xeaf6ff, k:2.4, far:0x66d6e6, hemi:0x5f8a94, floor:0x3f5a5e, slate:0xc9e2e6 },
  { rock:0xe6cfc8, fog:0x3a2a2b, tint:0xffd9cf, key:0xfff1e6, k:2.3, far:0xffe6dc, hemi:0xb89a98, floor:0xcdb4ad, slate:0xffeae2 },
  { rock:0x5d5570, fog:0x120f20, tint:0x8fa0ff, key:0xe8e6ff, k:2.1, far:0x67f0c8, hemi:0x5c5f92, floor:0x4a4560, slate:0xd6d2f0 },
  { rock:0x59403a, fog:0x1f0b07, tint:0xff7a3c, key:0xffd2a6, k:2.5, far:0xff5a1c, hemi:0x8a4a36, floor:0x46302b, slate:0xf0d2c6 } ];

class World {
  static bounce = 4;
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias:false, powerPreference:'high-performance' });
    this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.05; this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.s = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(26,1,1,220); this.s.fog = new THREE.Fog(0,40,110); this.s.background = C(0);
    this.time = 0; this.shake = 0; this.pt = { x:0, y:0 }; this.boards = []; this.envs = {}; this.quality = 2;
    const M = this.M = {
      wood:new THREE.MeshStandardMaterial({ ...woodT, normalScale:new THREE.Vector2(1.1,1.1) }),
      iron:new THREE.MeshStandardMaterial({ ...metalT, color:0x5a5f63, metalness:.92, roughness:1 }),
      rust:new THREE.MeshStandardMaterial({ ...metalT, color:0x8a5236, metalness:.6, roughness:1.3 }),
      copper:new THREE.MeshStandardMaterial({ ...copperT, color:0xffc9a8, metalness:.95, roughness:.95 }),
      brass:new THREE.MeshStandardMaterial({ ...metalT, color:0xe2b566, metalness:1, roughness:.55 }),
      rock:new THREE.MeshStandardMaterial({ ...rockT, normalScale:new THREE.Vector2(1.6,1.6) }),
      floor:new THREE.MeshStandardMaterial({ ...rockT, normalScale:new THREE.Vector2(1.2,1.2) }),
      stone:new THREE.MeshStandardMaterial({ map:rockT.map.clone(), normalMap:rockT.normalMap.clone(), color:0xb4aaa0, roughness:.92 }),
      body:new THREE.MeshPhysicalMaterial({ vertexColors:true, roughness:.42, clearcoat:.55, clearcoatRoughness:.3, normalMap:rockT.normalMap.clone(), normalScale:new THREE.Vector2(.28,.28) }),
      plate:new THREE.MeshStandardMaterial({ color:0x9aa4ac, metalness:1, roughness:.34 }),
      flame:new THREE.MeshBasicMaterial({ color:C(0xffb45a).multiplyScalar(5) }),
      glass:new THREE.MeshPhysicalMaterial({ color:0x000000, transparent:true, opacity:.05, roughness:.06, depthWrite:false, envMapIntensity:.5 }),
      stick:new THREE.MeshStandardMaterial({ color:0xc22f22, roughness:.7 }),
      gem:GEM.map((h,i) => stoneMat(i)), star:GEM.slice(0,6).map((h,i) => stoneMat(i, true)), shell:GEM.slice(0,6).map(h => gemMat(h, { roughness:.12 })),
      ghost:GEM.map(h => new THREE.MeshBasicMaterial({ color:C(h), transparent:true, opacity:.42, depthWrite:false, blending:THREE.AdditiveBlending })) };
    M.stone.map.repeat.set(.6,.6); M.stone.normalMap.repeat.set(.6,.6); M.body.normalMap.repeat.set(2,2);
    this.lights(); this.cave(); this.props(); for (const k of [1,2,3]) this.sets[k].traverse(o=>{ o.castShadow=false; }); this.fx(); this.tamper = this.automaton(); this.look(0, true); this.post();
  }
  mesh(g, m, x=0, y=0, z=0, p=this.s, sh=true) { const o=new THREE.Mesh(g,m); o.position.set(x,y,z); o.castShadow=o.receiveShadow=sh; p.add(o); return o; }
  beam(w, h, d, x, y, z, p=this.s, rz=0, m=this.M.wood) { const g=new RoundedBoxGeometry(w,h,d,2,Math.min(w,d)*.07), u=g.attributes.uv; const o=Math.abs(x*.37+y*.11+z*.07); for (let i=0;i<u.count;i++) u.setXY(i, u.getX(i)*Math.max(.35,w/2)+o, u.getY(i)*h/6+o); const b=this.mesh(g,m,x,y,z,p); b.rotation.z=rz; return b; }
  lights() {
    const k = this.key = new THREE.SpotLight(0xffffff, 2.4, 0, .5, .55, 0); k.position.set(-13,25,30); k.target.position.set(1,7,0); k.castShadow = true; k.shadow.mapSize.set(2048,2048); k.shadow.camera.near = 12; k.shadow.camera.far = 75; k.shadow.bias = -.0006; k.shadow.normalBias = .035; k.shadow.radius = 4;
    this.s.add(k, k.target); this.hemi = new THREE.HemisphereLight(0xffffff, 0x18110c, .8); this.s.add(this.hemi);
    this.lampL = new THREE.PointLight(0xffa552, 60, 40, 1.6); this.lampR = new THREE.PointLight(0xffa552, 40, 40, 1.6); this.farL = new THREE.PointLight(0xffc27a, 420, 70, 1.5); this.farL.position.set(0,7,-34); this.s.add(this.lampL, this.lampR, this.farL);
  }
  cave() {
    const g = new THREE.CylinderGeometry(17.5,17.5,96,150,120,true); g.rotateX(Math.PI/2); const p=g.attributes.position;
    for (let i=0;i<p.count;i++) { const x=p.getX(i), y=p.getY(i), z=p.getZ(i), a=Math.atan2(y,x)/(Math.PI*2)+.5; const b=(z+48)/96, n=Tex.fbm(a,b,5,3)-.45, m=hew(a+Tex.fbm(a,b,9,2)*.04,b,17)[0]-.5, f=hew(a,b+.2,41)[0]-.5; const k=1-n*.5-m*.17-f*.05; p.setXYZ(i,x*k,y*k*.86,z); }
    g.computeVertexNormals(); const t=this.M.rock.clone(); t.side=THREE.BackSide; this.M.cave=t; const c=this.caveM=this.mesh(g,t,0,8,-18); c.castShadow=false;
    const f = new THREE.PlaneGeometry(60,110,70,90); f.rotateX(-Math.PI/2); const q=f.attributes.position; for (let i=0;i<q.count;i++) q.setY(i,(Tex.fbm(q.getX(i)/60+.5,q.getZ(i)/110+.5,14,4)-.47)*1.1); f.computeVertexNormals(); this.floor=this.mesh(f,this.M.floor,0,-1.75,-20); this.floor.castShadow=false;
    for (const z of [-7,-17,-28,-40]) { const G=new THREE.Group(); this.s.add(G); (this.frames ||= []).push(G); this.beam(1.3,18,1.3,-12.3,7,z,G,.05); this.beam(1.3,18,1.3,12.3,7,z,G,-.05); this.beam(1.4,27,1.4,0,16.2,z,G,Math.PI/2); this.beam(.8,6,.8,-10,13.4,z,G,-.8); this.beam(.8,6,.8,10,13.4,z,G,.8); if (z<-10) (this.deep ||= []).push(this.lantern(z%2?6:-6,12.6,z,G,1)); }
    for (const x of [-7.6,-10.4]) this.beam(.16,90,.22,x,-1.3,-20,this.s,0,this.M.iron).rotation.set(Math.PI/2,0,0);
    for (let z=16;z>-55;z-=2.2) this.beam(.6,4.6,.34,-9,-1.5,z,this.s,Math.PI/2);
  }
  lantern(x, y, z, p, hang = 1.4) {
    const G=new THREE.Group(); G.position.set(x,y,z); p.add(G); const {iron,brass,flame,glass}=this.M;
    this.mesh(new THREE.CylinderGeometry(.42,.5,.28,20),brass,0,-.62,0,G); this.mesh(new THREE.CylinderGeometry(.34,.34,.9,20,1,true),glass,0,-.05,0,G,false); this.mesh(new THREE.LatheGeometry([[.4,0],[.44,.08],[.26,.3],[.14,.42],[.16,.52],[0,.55]].map(a=>new THREE.Vector2(...a)),20),brass,0,.4,0,G);
    for (let i=0;i<4;i++) { const a=i*Math.PI/2+.78; this.mesh(new THREE.CylinderGeometry(.025,.025,1,6),iron,Math.cos(a)*.39,-.05,Math.sin(a)*.39,G); }
    const f=this.mesh(new THREE.SphereGeometry(.13,12,10),flame,0,-.12,0,G,false); f.scale.y=1.8; this.mesh(new THREE.TorusGeometry(.2,.025,6,18),iron,0,1.1,0,G); if (hang) this.mesh(new THREE.CylinderGeometry(.025,.025,hang,5),iron,0,1.3+hang/2,0,G); G.userData.f=f; (this.flames ||= []).push(f); return G;
  }
  props() {
    const {iron,rust,gem,stone}=this.M, set=this.sets=[0,1,2,3,4].map(()=>{ const g=new THREE.Group(); this.s.add(g); return g; }), r=LL.rng(9), S=this.s;
    const cart=this.cart=new THREE.Group(); cart.position.set(-9,-1.1,-1.5); S.add(cart);
    const tub=new THREE.CylinderGeometry(1.9,1.35,2,4,1,true); tub.rotateY(Math.PI/4); const tm=rust.clone(); tm.side=THREE.DoubleSide; this.mesh(tub,tm,0,1.7,0,cart).scale.set(1,1,1.35); this.beam(.2,3,.24,-1.36,2.72,0,cart,0,iron).rotation.x=Math.PI/2; this.beam(.2,3.8,.24,1.36,2.72,0,cart,0,iron).rotation.x=Math.PI/2; this.beam(.2,2.9,.24,0,2.72,1.84,cart,Math.PI/2,iron);
    for (const x of [-1.4,1.4]) for (const z of [-1,1]) { const w=this.mesh(new THREE.CylinderGeometry(.5,.5,.18,20),iron,x,.35,z,cart); w.rotation.z=Math.PI/2; }
    const heap=this.heap=new THREE.Group(); cart.add(heap); this.cartP=[]; GEM.forEach((h,c)=>{ const P=new Pool(heap,GEOS[c],gem[c],40), o=new THREE.Object3D(); for (let i=0;i<(c>5?5:15);i++) { const a=r()*6.28,d=Math.sqrt(r())*1.15; o.position.set(Math.cos(a)*d,2.45+(1.15-d)*.75+r()*.18,Math.sin(a)*d*1.3); o.rotation.set(r()*6,r()*6,r()*6); o.scale.setScalar(.8+r()*.4); o.updateMatrix(); P.add(o.matrix); } P.end(); this.cartP.push([P.m,P.m.count]); });
    this.pals=BUGS.map((b,i)=>[new Pool(S,b.shell,this.M.shell[i],6),new Pool(S,b.body,this.M.body,6),new Pool(S,b.legs,this.M.body,6)]); this.friends=[];
    this.rocks=new THREE.Group(); S.add(this.rocks); for (let i=0;i<34;i++) { const x=(r()<.5?-1:1)*(7+r()*8), s=.3+r()*r()*1.6; const g=new THREE.IcosahedronGeometry(s,1), p=g.attributes.position; const m=this.mesh(g,stone,x,-1.5+s*.3,6-r()*34,this.rocks); m.scale.set(1+r()*.5,.7+r()*.3,1); m.rotation.set(r()*6,r()*6,0); }
    { const g=new THREE.IcosahedronGeometry(.2,0), P=new Pool(S,facet(g),stone,900,true), o=new THREE.Object3D(); P.m.castShadow=false; for (let i=0;i<900;i++) { const x=(r()-.5)*34, z=7-r()*36; o.position.set(x,-1.72+(Tex.fbm(x/60+.5,(z+20)/110+.5,14,4)-.47)*1.1,z); o.rotation.set(r()*6,r()*6,r()*6); o.scale.set(.3+r()*r()*1.7,.3+r()*.7,.3+r()*r()*1.7); o.updateMatrix(); P.add(o.matrix); } P.end(); this.peb=P.m; }
    this.lampLG=this.lantern(-6.9,11.2,1.6,S,0); this.lampRG=this.lantern(6.9,8.4,1.6,S,0); this.brL=this.beam(.16,1.5,.16,-6.3,12.55,1.3,S,Math.PI/2,iron); this.brR=this.beam(.16,1.5,.16,6.3,9.75,1.3,S,Math.PI/2,iron);
    for (let i=0;i<3;i++) { const b=this.beam(2.2,2.2,2.2,9+i*2.3-(i===2?3.4:0),(i===2?1.6:-.5),-6-i*.3,set[0]); b.rotation.y=.3*i; }
    const water=this.water=this.mesh(new THREE.PlaneGeometry(70,110),new THREE.MeshPhysicalMaterial({ color:0x0b2f36, roughness:.3, metalness:0, specularIntensity:.45, normalMap:rockT.normalMap.clone(), normalScale:new THREE.Vector2(.16,.16), envMapIntensity:.9 }),0,-1.25,-20,set[1],false); water.rotation.x=-Math.PI/2; water.material.normalMap.repeat.set(5,8);
    const salt=gemMat(0xf2cfc6,{ roughness:.3, flatShading:true }); for (let i=0;i<46;i++) { const h=1+r()*5, side=r()<.5?-1:1, up=r()<.35, g=new THREE.LatheGeometry([[0,h/2],[.09+h*.045,h*.34],[.16+h*.075,-h/2]].map(q=>new THREE.Vector2(...q)),6); const m=this.mesh(g,salt,side*(8.5+r()*6),up?15.5-h/2:-1.7+h/2,1-r()*30,set[2]); m.rotation.set((r()-.5)*.6+(up?Math.PI:0),r()*6,(r()-.5)*.6); }
    const caps=[0x3ff0c0,0x7a9bff,0xe07bff].map(c=>new THREE.MeshStandardMaterial({ color:c, emissive:c, emissiveIntensity:1.5, roughness:.5 })), stalk=new THREE.MeshStandardMaterial({ color:0xd9d2ea, roughness:.6, emissive:0x5a62a8, emissiveIntensity:.35 }); const capG=new THREE.LatheGeometry([[0,.5],[.3,.46],[.62,.28],[.8,0],[.74,-.06],[.2,.06],[0,.08]].map(a=>new THREE.Vector2(...a)),20);
    for (let i=0;i<44;i++) { const h=.6+r()*r()*5, s=.35+h*.26, x=(r()<.5?-1:1)*(7.4+r()*7.5), z=3-r()*30; this.mesh(new THREE.CylinderGeometry(.08+h*.03,.13+h*.05,h,8),stalk,x,-1.7+h/2,z,set[3]); const c=this.mesh(capG,caps[i%3],x,-1.7+h,z,set[3]); c.scale.setScalar(s); c.rotation.z=(r()-.5)*.4; }
    const lavaT=Tex.make(256,256,(x,y)=>ridge(x,y,4), v=>{ const q=Math.pow(clamp((v-.74)*3.6,0,1),1.4); return [255*Math.min(1,q*1.9),150*q,28*q*q]; },1,[3,6]).map; this.lava=new THREE.MeshStandardMaterial({ color:0x140a08, roughness:.8, emissive:0xffffff, emissiveMap:lavaT, emissiveIntensity:2.6 }); const lf=new THREE.Mesh(this.floor.geometry,this.lava); lf.position.set(0,-1.7,-20); set[4].add(lf);
    this.wallLava=lavaT.clone(); this.wallLava.repeat.set(5,3); this.M.cave.emissive.set(0xffffff); this.M.cave.emissiveMap=this.wallLava; this.M.cave.emissiveIntensity=0;
  }
  automaton() {                                       // Tamper: a copper boiler whose pressure gauge is his face
    const G=new THREE.Group(), {copper,brass,iron,flame,wood}=this.M; G.position.set(9.6,-1.6,.6); G.rotation.y=-.42; this.s.add(G); const B=new THREE.Group(); G.add(B); const lathe=(a,m,x,y,z,p)=>this.mesh(new THREE.LatheGeometry(a.map(q=>new THREE.Vector2(...q)),40),m,x,y,z,p);
    lathe([[0,0],[1.35,.05],[1.7,.45],[1.82,1.2],[1.78,2.3],[1.55,3.2],[1.05,3.85],[.55,4.1],[.5,4.35],[0,4.4]],copper,0,1.3,0,B);
    for (const [y,r] of [[1.85,1.8],[3.65,1.73]]) { this.mesh(new THREE.TorusGeometry(r,.07,8,48),brass,0,y,0,B).rotation.x=Math.PI/2; for (let i=0;i<22;i++) { const a=i/22*6.283; this.mesh(new THREE.SphereGeometry(.075,8,6),brass,Math.cos(a)*(r+.03),y+.2,Math.sin(a)*(r+.03),B); } }
    const face=this.mesh(new THREE.CylinderGeometry(1.12,1.18,.34,44),brass,0,3.0,1.62,B); face.rotation.x=Math.PI/2;
    const cv=document.createElement('canvas'); cv.width=cv.height=512; const g=cv.getContext('2d'); g.fillStyle='#f2ead8'; g.fillRect(0,0,512,512); g.translate(256,256); const arc=(a,b,c)=>{ g.beginPath(); g.arc(0,0,196,a,b); g.strokeStyle=c; g.lineWidth=30; g.stroke(); }; arc(2.45,4.3,'#2f8f6b'); arc(4.3,5.5,'#e0a12c'); arc(5.5,6.98,'#c8321f'); g.strokeStyle='#241c16'; for (let i=0;i<=20;i++) { const a=2.45+i/20*4.53, l=i%5?16:32; g.lineWidth=i%5?4:8; g.beginPath(); g.moveTo(Math.cos(a)*180,Math.sin(a)*180); g.lineTo(Math.cos(a)*(180-l),Math.sin(a)*(180-l)); g.stroke(); }
    g.fillStyle='#241c16'; g.font='600 34px sans-serif'; g.textAlign='center'; g.fillText('TAMPER',0,150); for (const x of [-72,72]) { g.beginPath(); g.ellipse(x,-18,26,38,0,0,7); g.fill(); } g.fillStyle='#fff'; for (const x of [-64,80]) { g.beginPath(); g.arc(x,-32,9,0,7); g.fill(); }
    const dt=new THREE.CanvasTexture(cv); dt.colorSpace=THREE.SRGBColorSpace; this.mesh(new THREE.CircleGeometry(1.0,44),new THREE.MeshPhysicalMaterial({ map:dt, roughness:.5, clearcoat:1, clearcoatRoughness:.04 }),0,3.0,1.81,B,false);
    const needle=new THREE.Group(); needle.position.set(0,3.0,1.86); B.add(needle); this.mesh(new THREE.BoxGeometry(.7,.055,.03),this.M.stick,.27,0,0,needle); this.mesh(new THREE.CylinderGeometry(.11,.11,.07,16),brass,0,0,0,needle).rotation.x=Math.PI/2;
    const lamp=this.mesh(new THREE.CylinderGeometry(.5,.36,.5,24),brass,0,5.65,.45,B); lamp.rotation.x=1.45; this.headMat=new THREE.MeshBasicMaterial({ color:0xffffff }); const bulb=this.mesh(new THREE.CircleGeometry(.42,24),this.headMat,0,5.62,.72,B,false); bulb.rotation.x=-.12; this.mesh(new THREE.CylinderGeometry(.13,.2,.6,12),iron,0,5.4,.1,B);
    const pipe=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-1.2,3.6,-1),V(-1.6,4.6,-1.2),V(-1.5,5.6,-1.1),V(-1.5,6.3,-1.1)]),20,.17,10); this.mesh(pipe,copper,0,0,0,B); this.steamAt=V(-1.5,6.4,-1.1);
    for (const x of [-.8,.8]) { this.mesh(new THREE.CylinderGeometry(.28,.34,1.3,14),iron,x,.75,0,G); this.mesh(new RoundedBoxGeometry(.95,.5,1.5,3,.18),brass,x,.25,.25,G); }
    const arm=s=>{ const A=new THREE.Group(); A.position.set(s*1.72,3.4,.1); B.add(A); this.mesh(new THREE.SphereGeometry(.42,18,14),brass,0,0,0,A); const u=this.mesh(new THREE.CapsuleGeometry(.2,1.1,6,12),iron,s*.35,-.7,.1,A); u.rotation.z=s*.45; const F=new THREE.Group(); F.position.set(s*.68,-1.35,.15); A.add(F); this.mesh(new THREE.SphereGeometry(.27,14,10),brass,0,0,0,F); const l=this.mesh(new THREE.CapsuleGeometry(.23,.9,6,12),copper,0,-.2,.55,F); l.rotation.x=1.15; this.mesh(new THREE.SphereGeometry(.34,14,12),brass,0,-.42,1.1,F); A.userData.F=F; return A; };
    const aL=arm(-1), aR=arm(1), pick=new THREE.Group(); pick.position.set(0,-.42,1.1); aR.userData.F.add(pick); this.mesh(new THREE.CylinderGeometry(.09,.11,3.6,10),wood,0,.7,0,pick); const ph=new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(0,2.0,-1.25),V(0,2.75,0),V(0,2.0,1.25)),18,.13,8); this.mesh(ph,iron,0,0,0,pick); this.mesh(new THREE.BoxGeometry(.3,.4,.34),iron,0,2.36,0,pick);
    return { G, B, needle, aL, aR, joy:0, fear:0, press:0 };
  }
  fx() {
    const g=new THREE.TetrahedronGeometry(.15); this.shards=new THREE.InstancedMesh(facet(g),new THREE.MeshPhysicalMaterial({ roughness:.1, clearcoat:1, emissiveIntensity:1, envMapIntensity:1.6 }),420); this.shards.frustumCulled=false; this.shards.castShadow=true; this.s.add(this.shards); this.bits=[]; for (let i=0;i<420;i++) this.shards.setColorAt(i,C(0xffffff)); this.shards.count=0;
    const cv=document.createElement('canvas'); cv.width=cv.height=64; const q=cv.getContext('2d'), gr=q.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.3,'rgba(255,255,255,.45)'); gr.addColorStop(1,'rgba(255,255,255,0)'); q.fillStyle=gr; q.fillRect(0,0,64,64); this.soft=new THREE.CanvasTexture(cv);
    const pts=(n,size,op,blend)=>{ const b=new THREE.BufferGeometry(); b.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3)); b.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3),3)); const p=new THREE.Points(b,new THREE.PointsMaterial({ size, map:this.soft, transparent:true, opacity:op, depthWrite:false, vertexColors:true, blending:blend, fog:false })); p.frustumCulled=false; this.s.add(p); return p; };
    this.dust=pts(260,.16,.5,THREE.AdditiveBlending); this.dustD=[...Array(260)].map((_,i)=>[Math.random()*36-18,Math.random()*19-1,Math.random()*22-14,Math.random()*6.28]);
    this.spark=pts(340,.42,1,THREE.AdditiveBlending); this.sp=[]; this.steam=pts(40,2.2,.16,THREE.NormalBlending); this.st=[];
    this.rings=[...Array(10)].map(()=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({ map:this.soft, transparent:true, opacity:0, depthWrite:false, blending:THREE.AdditiveBlending, fog:false })); m.visible=false; this.s.add(m); return { m, t:1 }; });
  }
  burst(x, y, hex, n = 9, pow = 1) { for (let i=0;i<n&&this.bits.length<420;i++) this.bits.push({ p:V(x+(Math.random()-.5)*.5,y+(Math.random()-.5)*.5,Math.random()*.4), v:V((Math.random()-.5)*9*pow,(Math.random()*8+1)*pow,(Math.random()*8+2)*pow), r:V(Math.random()*6,Math.random()*6,0), w:Math.random()*14-7, s:.4+Math.random()*1.1, t:0, c:C(hex) }); this.sparks(x,y,hex,5,pow); }
  sparks(x, y, hex, n, pow = 1) { const c=C(hex).lerp(C(0xffffff),.35); for (let i=0;i<n&&this.sp.length<340;i++) { const a=Math.random()*6.283, v=(2+Math.random()*6)*pow; this.sp.push({ x, y, z:.9, vx:Math.cos(a)*v, vy:Math.sin(a)*v, vz:Math.random()*3, t:0, l:.35+Math.random()*.5, c }); } }
  flash(x, y, hex, size, wide) { const f=this.rings.find(f=>f.t>=1); if (!f) return; f.t=0; f.size=size; f.wide=wide; f.m.position.set(x,y,1.1); f.m.material.color=C(hex).multiplyScalar(1.6); f.m.visible=true; }
  look(i, now) { const L=LOOK[i], k=now?1:0; this.region=i; const M=this.M; this.s.environment=this.envs[i] ||= envMap(this.r,L.tint); this.s.environmentIntensity=.62; this.s.fog.color.set(L.fog); this.s.background.set(L.fog); M.cave.color.set(L.rock); M.floor.color.set(L.floor); M.cave.emissiveIntensity=i===4?.36:0; this.key.color.set(L.key); this.key.intensity=L.k; this.farL.color.set(L.far); this.farL.intensity=i===1?170:420; this.hemi.color.set(L.hemi); this.sets.forEach((s,j)=>s.visible=j===i); this.floor.visible=i!==4; this.peb.visible=i!==1; GEMU.uTint.value.set(L.tint); for (const b of this.boards) b.slate.color.set(L.slate); }
  /* The mine changes as levels are beaten: rock shifts toward the next region, deep lamps come on,
     growth and water spread, the cart fills, and freed critters stay to watch */
  dress(lv, beaten = lv % 6) {
    const i=Math.floor(lv/6), j=lv%6, A=LOOK[i], B=LOOK[Math.min(4,i+1)], f=j/6*.6, M=this.M, mx=(a,b)=>C(a).lerp(C(b),f); this.look(i,true);
    M.cave.color.copy(mx(A.rock,B.rock)); M.floor.color.copy(mx(A.floor,B.floor)); this.farL.color.copy(mx(A.far,B.far)); this.s.fog.color.copy(mx(A.fog,B.fog)); this.s.background.copy(this.s.fog.color); this.farL.intensity*=.68+beaten*.11;
    this.caveM.rotation.set(0,j&1?Math.PI:0,j&2?Math.PI:0); this.rocks.position.z=-j*2.3; this.frames.forEach((g,k)=>g.position.z=-((j*2+k)%3)*1.3);
    this.deep.forEach((g,k)=>g.userData.f.visible=beaten>=k*2+1); const c=this.sets[i].children; c.forEach((o,k)=>o.visible=c.length<2||(k>>1)/(c.length/2)<.22+.78*beaten/6); this.water.position.y=-1.55+beaten*.1; this.lavaK=.55+beaten*.09;
    const fill=Math.min(1,(i*6+beaten)/30); this.cartP.forEach(([m,n])=>{ m.count=Math.ceil(n*(.25+.75*fill)); }); { const k=.62+.2*fill; this.heap.scale.set(k,1,k); this.heap.position.y=-.95*(1-fill)-.12; }
    const spot=[[-6.5,.7],[6.5,.7],[-12.2,-.4],[12.9,-.4],[-13.9,-1.2],[14.6,-1.2]]; this.friends=spot.slice(0,beaten).map(([x,z],k)=>({ x, z, c:LL.SETS[i*6+k][k%3], p:k*1.7 }));
  }
  post() {
    const rt=new THREE.WebGLRenderTarget(8,8,{ type:THREE.HalfFloatType, samples:4 }); this.c=new EffectComposer(this.r,rt); this.c.addPass(new RenderPass(this.s,this.cam));
    const ao=this.ao=new GTAOPass(this.s,this.cam,8,8); ao.updateGtaoMaterial({ radius:1.1, distanceExponent:1.4, thickness:1.6, scale:1.35, samples:12, distanceFallOff:1, screenSpaceRadius:false }); ao.updatePdMaterial({ lumaPhi:10, depthPhi:2, normalPhi:3, radius:5, radiusExponent:1.5, rings:2, samples:12 }); ao.blendIntensity=1; this.c.addPass(ao);
    this.bloom=new UnrealBloomPass(new THREE.Vector2(256,256),.3,.6,.95); this.c.addPass(this.bloom); this.c.addPass(new OutputPass());
    this.film=new ShaderPass({ uniforms:{ tDiffuse:{ value:null }, t:{ value:0 } }, vertexShader:'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }', fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse; uniform float t;
      void main(){ vec2 q=u-.5; float r2=dot(q,q); vec3 c=vec3(texture2D(tDiffuse,u-q*r2*.006).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u+q*r2*.006).b);
        float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.04); c=mix(c,c*c*(3.-2.*c),.32); c+=vec3(-.004,.002,.008)*(1.-l);
        float g=fract(sin(dot(gl_FragCoord.xy+t*61.,vec2(12.9898,78.233)))*43758.5453)-.5; c+=g*.028*(1.-l*.6); gl_FragColor=vec4(c,1.); }` }); this.c.addPass(this.film);
  }
  setQuality(q) { this.quality=q; this.bloom.enabled=q>0; this.ao.enabled=q>1; const n=q>1?2048:1024; if (this.key.shadow.mapSize.x!==n) { this.key.shadow.mapSize.set(n,n); this.key.shadow.map?.dispose(); this.key.shadow.map=null; } const b=q>1?4:q>0?3:2; if (World.bounce!==b) { World.bounce=b; for (const m of [...this.M.gem,...this.M.star]) m.needsUpdate=true; } this.size(); }
  size() { const w=innerWidth||800,h=innerHeight||600,d=Math.min(devicePixelRatio||1,[1,1.4,2][this.quality]); this.r.setPixelRatio(d); this.r.setSize(w,h,false); this.c.setPixelRatio(d); this.c.setSize(w,h); this.cam.aspect=w/h; this.goal && this.frame(this.goal,this.pad,true); }
  frame(box, pad, now) {                              // fit a world box [x0,x1,y0,y1] into the screen minus padding
    this.goal=box; this.pad=pad; const w=innerWidth||800,h=innerHeight||600, uw=Math.max(80,w-pad.l-pad.r), uh=Math.max(80,h-pad.t-pad.b), k=Math.min(uw/(box[1]-box[0]),uh/(box[3]-box[2]));
    const vis=h/k, d=vis/2/Math.tan(13*Math.PI/180); this.to={ d, x:(box[0]+box[1])/2-((pad.l+uw/2)-w/2)/k, y:(box[2]+box[3])/2+((pad.t+uh/2)-h/2)/k }; if (now||!this.cp) this.cp={ ...this.to };
  }
  update(dt) {
    const t=this.time+=dt, cp=this.cp, to=this.to, e=1-Math.exp(-dt*3.2); if (cp) { for (const k of ['d','x','y']) cp[k]+=(to[k]-cp[k])*e; const sx=Math.sin(t*.23)*.5+this.pt.x*1.3, sy=Math.sin(t*.31)*.25+this.pt.y*.7, q=this.shake; this.shake=Math.max(0,q-dt*2.4); this.cam.position.set(cp.x+sx+(Math.random()-.5)*q*.5,cp.y+sy+(Math.random()-.5)*q*.5,cp.d); this.cam.lookAt(cp.x+sx*.02,cp.y+sy*.02,0); this.cam.updateProjectionMatrix(); this.s.fog.near=cp.d+6; this.s.fog.far=cp.d+62; }
    const fl=.86+.09*Math.sin(t*9.1)+.07*Math.sin(t*23.7+1); this.lampL.intensity=62*fl; this.lampR.intensity=46*(1.72-fl); this.flames.forEach((f,i)=>f.scale.set(1,1.8+.35*Math.sin(t*11+i*2.1),1));
    if (this.region===1) this.water.material.normalMap.offset.set(t*.012,t*.02); if (this.region===4) { this.lava.emissiveIntensity=(2.4+.6*Math.sin(t*1.3))*(this.lavaK||1); this.M.cave.emissiveIntensity=.36+.1*Math.sin(t*1.3); };
    const o=this._o ||= new THREE.Object3D(); this.bits=this.bits.filter(b=>(b.t+=dt)<1.5); this.bits.forEach((b,i)=>{ b.v.y-=22*dt; b.p.addScaledVector(b.v,dt); if (b.p.y<-1.3) { b.p.y=-1.3; b.v.multiplyScalar(.45); b.v.y=Math.abs(b.v.y); } o.position.copy(b.p); o.rotation.set(b.r.x+b.w*b.t,b.r.y+b.w*b.t,0); o.scale.setScalar(b.s*Math.min(1,(1.5-b.t)*2)); o.updateMatrix(); this.shards.setMatrixAt(i,o.matrix); this.shards.setColorAt(i,b.c); }); this.shards.count=this.bits.length; this.shards.instanceMatrix.needsUpdate=true; this.shards.instanceColor.needsUpdate=true;
    const fill=(P,n,fn)=>{ const a=P.geometry.attributes.position, c=P.geometry.attributes.color; for (let i=0;i<a.count;i++) { if (i<n) fn(i,a,c); else a.setXYZ(i,0,-99,0); } a.needsUpdate=c.needsUpdate=true; };
    const lk=C(LOOK[this.region].tint); fill(this.dust,260,(i,a,c)=>{ const d=this.dustD[i]; d[1]+=dt*(this.region===4?.9:.12); if (d[1]>18) d[1]=-1; a.setXYZ(i,d[0]+Math.sin(t*.3+d[3])*.8,d[1],d[2]); const b=.35+.35*Math.sin(t*1.1+d[3]*3); c.setXYZ(i,lk.r*b,lk.g*b,lk.b*b); });
    this.sp=this.sp.filter(s=>(s.t+=dt)<s.l); fill(this.spark,this.sp.length,(i,a,c)=>{ const s=this.sp[i]; s.vy-=9*dt; s.x+=s.vx*dt; s.y+=s.vy*dt; s.z+=s.vz*dt; a.setXYZ(i,s.x,s.y,s.z); const b=(1-s.t/s.l)*2; c.setXYZ(i,s.c.r*b,s.c.g*b,s.c.b*b); });
    if (Math.random()<dt*7) this.st.push({ t:0, x:(Math.random()-.5)*.2 }); const sw=this.steamAt.clone(); this.tamper.B.localToWorld(sw); this.st=this.st.filter(s=>(s.t+=dt)<2.6); fill(this.steam,Math.min(40,this.st.length),(i,a,c)=>{ const s=this.st[i]; a.setXYZ(i,sw.x+s.x+s.t*.35*Math.sin(s.t*2+s.x*20),sw.y+s.t*1.5,sw.z); const b=.85*(1-s.t/2.6); c.setXYZ(i,b,b,b); });
    for (const f of this.rings) if (f.t<1) { f.t+=dt*2.6; const k=Math.max(0,1-f.t); if (f.wide) f.m.scale.set(24,1.5*(1-f.t)+.2,1); else f.m.scale.setScalar(f.size*(.4+f.t*.9)); f.m.material.opacity=k*k; f.m.visible=f.t<1; }
    if (!this.boards[1]?.G.visible) this.friends.forEach(q=>{ const hop=this.tamper.joy>0?Math.abs(Math.sin(t*9+q.p))*.5:Math.max(0,Math.sin(t*1.7+q.p*2)-.93)*3; o.position.set(q.x,-.55+hop,q.z); o.rotation.set(-.12,-q.x*.03+Math.sin(t*.8+q.p)*.18,Math.sin(t*2.1+q.p)*.05); o.scale.setScalar(1.45); o.updateMatrix(); this.pals[q.c].forEach(P=>P.add(o.matrix)); }); this.pals.forEach(a=>a.forEach(P=>P.end()));
    const T=this.tamper; T.joy=Math.max(0,T.joy-dt); const hop=T.joy>0?Math.abs(Math.sin(T.joy*9))*.55:0; T.B.position.y=Math.sin(t*1.9)*.045+hop; T.G.rotation.z=Math.sin(t*.9)*.012; T.needle.rotation.z=-(2.45+clamp(T.press+Math.sin(t*13)*.008*(1+T.press*4),0,1)*4.53); const w=T.joy>0; T.aL.rotation.x=mix(T.aL.rotation.x,w?-2.5+Math.sin(t*16)*.3:Math.sin(t*1.9)*.06-.1,1-Math.exp(-dt*9)); T.aR.rotation.x=mix(T.aR.rotation.x,w?-1.0+Math.sin(t*16)*.35:Math.sin(t*1.9+1)*.05,1-Math.exp(-dt*9)); T.B.rotation.y=Math.sin(t*.6)*.05-(T.press>.75?Math.sin(t*30)*.02:0); const L=.6+(T.charge||0)*4+((T.charge||0)>=1?Math.sin(t*8)*1.2:0); this.headMat.color.setRGB(L,L*.88,L*.6);
  }
  render() { GEMU.uT.value=this.time; this.film.uniforms.t.value=this.time%7; this.c.render(); }
}

/* ---------- One shaft: timber frame, glass, stones and critters ---------- */
class BoardView {
  constructor(world, x0) {
    this.w=world; this.x0=x0; const G=this.G=new THREE.Group(); G.position.x=x0; world.s.add(G); const {wood,iron,brass,glass,gem,star,shell,body,plate,stone,ghost,stick,flame}=world.M, W=LL.W, H=LL.H;
    for (const s of [-1,1]) { world.beam(1.05,21.2,1.9,s*5.06,9,0,G); for (const y of [.2,5.1,10,14.9]) { world.beam(1.17,.42,2.02,s*5.06,y,0,G,0,iron); for (const z of [-.28,.28]) world.mesh(new THREE.SphereGeometry(.09,10,8),brass,s*5.06+z,y,1.02,G); } }
    world.beam(1.1,11.2,2,0,-.62,0,G,Math.PI/2); world.beam(1.0,12.6,2.1,0,19.1,0,G,Math.PI/2); world.beam(.12,9.1,.12,0,.02,.82,G,Math.PI/2,brass); world.beam(.12,9.1,.12,0,15.02,.82,G,Math.PI/2,iron);
    const slate=Tex.slate ||= Tex.make(576,960,(x,y)=>{ const gx=Math.abs(((x*W)%1)-.5)*2, gy=Math.abs(((y*H)%1)-.5)*2, e=Math.max(gx,gy); return .5+(Tex.fbm(x,y,8,5)-.45)*.5-clamp((e-.93)*14,0,1)*.42; }, (v,x,y)=>{ const q=.55+v*.75; return [30*q,34*q,38*q]; },4,[1,1],v=>.95-v*.45);
    this.slate=new THREE.MeshStandardMaterial({ ...slate, metalness:.05 }); const bk=world.mesh(new THREE.PlaneGeometry(W,H),this.slate,0,H/2,-.62,G); bk.castShadow=false; world.mesh(new THREE.PlaneGeometry(W,3.6),new THREE.MeshStandardMaterial({ ...woodT, color:0x6a5a4c }),0,16.8,-.8,G).castShadow=false;
    const gl=world.mesh(new THREE.PlaneGeometry(W,H),glass,0,H/2,.8,G,false); gl.renderOrder=5; world.mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshStandardMaterial({ map:Tex.grime ||= (()=>{ const c=document.createElement('canvas'); c.width=180; c.height=300; const g=c.getContext('2d'), im=g.createImageData(180,300); for (let y=0;y<300;y++) for (let x=0;x<180;x++) { const i=(y*180+x)*4, e=Math.max(0,1-Math.min(x,179-x,y*.7,299-y)/26), n=Tex.fbm(x/180,y/300,7,5); im.data[i]=206; im.data[i+1]=188; im.data[i+2]=160; im.data[i+3]=clamp((e*e*e*.7+(n>.6?(n-.6)*.35:0))*n*70,0,40); } g.putImageData(im,0,0); return new THREE.CanvasTexture(c); })(), transparent:true, depthWrite:false, roughness:1 }),0,H/2,.79,G,false).renderOrder=4;
    this.P={ gem:gem.map((m,i)=>new Pool(G,GEOS[i],m,LL.W*LL.TOP)), star:star.map((m,i)=>new Pool(G,GEOS[i],m,24)), caustic:GEM.map(h=>{ const q=new Pool(G,new THREE.PlaneGeometry(1.5,1.5),new THREE.MeshBasicMaterial({ map:world.soft, color:C(h).multiplyScalar(.5), transparent:true, opacity:.34, depthWrite:false, blending:THREE.AdditiveBlending }),LL.W*LL.TOP,false); return q; }), shell:shell.map((m,i)=>new Pool(G,BUGS[i].shell,m,64)), body:BUGS.map(b=>new Pool(G,b.body,body,64)), legs:BUGS.map(b=>new Pool(G,b.legs,body,64)), plate:new Pool(G,BUGS[1].plate,plate,64), ghost:ghost.map((m,i)=>new Pool(G,GEOS[i],m,4,false)),
      band:new Pool(G,join([at(new THREE.CylinderGeometry(.17,.17,.36,18)),at(new THREE.TorusGeometry(.2,.055,8,20),0,.13,0,Math.PI/2),at(new THREE.TorusGeometry(.2,.055,8,20),0,-.13,0,Math.PI/2)]),brass,90), rock:new Pool(G,this.boulder(),stone,90), stick:new Pool(G,join([0,1,2].map(i=>at(new THREE.CylinderGeometry(.17,.17,.86,14),Math.cos(i*2.09)*.18,0,Math.sin(i*2.09)*.18))),stick,4), fuse:new Pool(G,new THREE.SphereGeometry(.09,8,6),flame,4,false) };
    const label=(t,x)=>{ const c=document.createElement('canvas'); c.width=256; c.height=72; const g=c.getContext('2d'); g.fillStyle='#d9b06a'; g.fillRect(0,0,256,72); g.strokeStyle='#5b3f18'; g.lineWidth=5; g.strokeRect(8,8,240,56); g.fillStyle='#2c1c08'; g.font='700 40px "Barlow Semi Condensed",sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(t,128,39); const m=new THREE.CanvasTexture(c); m.colorSpace=THREE.SRGBColorSpace; const p=world.mesh(new THREE.BoxGeometry(1.7,.48,.08),[brass,brass,brass,brass,new THREE.MeshStandardMaterial({ map:m, metalness:.35, roughness:.45 }),brass],x,18.02,.6,G); return p; };
    label('Stash',-3); label('Next',.5); label('Then',3.4);
    for (const [x,s] of [[-3,1],[.5,1.05],[3.4,.72]]) { world.mesh(new THREE.TorusGeometry(.95*s,.055,8,40),iron,x,16.55,-.15,G); for (const q of [-1,1]) world.beam(.05,1.3,.05,x+q*.75*s,17.75,-.15,G,0,iron); }
    this.a={ x:4, y:14, r:0, id:0 }; this.time=Math.random()*9;
  }
  boulder() { const g=new THREE.IcosahedronGeometry(.47,2), p=g.attributes.position; for (let i=0;i<p.count;i++) { const v=V(p.getX(i),p.getY(i),p.getZ(i)); const n=Math.sin(v.x*9+1)*Math.cos(v.y*8)*.06+Math.sin(v.z*11)*.03; v.multiplyScalar(1+n); p.setXYZ(i,clamp(v.x*1.08,-.47,.47),clamp(v.y*1.05,-.47,.47),v.z*.85); } return facet(g); }
  sync(s, dt) {
    const t=this.time+=dt, o=this._o ||= new THREE.Object3D(), P=this.P, X=c=>c-4; const put=(pool,x,y,z=0,rx=0,ry=0,rz=0,sc=1)=>{ o.position.set(x,y,z); o.rotation.set(rx,ry,rz); o.scale.setScalar(sc); o.updateMatrix(); pool.add(o.matrix); };
    const stone=(v,x,y,k=1,z=0)=>{ const c=v%10; if (y<15.2) put(P.caustic[c],x+.2,y-.24,-.6,0,0,0,k); put(v>=10?P.star[c]:P.gem[c],x,y,z,Math.sin(t*1.3+x*.8+y*.5)*.1,Math.cos(t*1.1+x*.6-y*.7)*.13,0,k); };
    if (s) {
      for (const c of s.g) { if (!c) continue; const x=X(c.x)+(c.sx||0), y=c.y+.5+(c.dy||0), k=c.dying?Math.max(.01,s.t/.36)*(1+.35*Math.sin((1-s.t/.36)*3.1)):1;
        if (c.k==='gem') { stone(c.c+(c.star?10:0),x,y,k); if (c.link&&!c.dying) { const l=s.find(c.link); if (l&&l.id>c.id) { const h=l.y===c.y; put(P.band,X((c.x+l.x)/2),(c.y+l.y)/2+.5+(c.dy||0),0,0,0,h?Math.PI/2:0,1); } } }
        else if (c.k==='rock') put(P.rock,x,y-(c.born||0)*.4,0,0,c.id*1.7,c.id%4*1.57,k*(1-(c.born||0)*.7));
        else { const f=c.id*1.31, w=Math.sin(t*2.3+f), sh=c.shook?Math.sin(c.shook*40)*.08:0, tz=w*.07+sh, by=y+Math.sin(t*2+f)*.02, tw=Math.sin(t*7+f)*.09*(Math.sin(t*.7+f)>.2?1:.15); const K=k*1.14; put(P.shell[c.c],x+sh,by,-.02,w*.06,w*.16,tz,K); put(P.body[c.c],x+sh,by,-.02,w*.06,w*.16,tz,K); put(P.legs[c.c],x+sh,by,-.02,0,w*.1,tz+tw,K); if (c.armor) put(P.plate,x+sh,by,-.01,w*.06,w*.16,tz,K); } }
      const p=s.p, A=this.a;
      if (p) { if (A.id!==p.id) { A.id=p.id; A.x=p.x; A.y=p.y+1.3; A.r=0; } const e=1-Math.exp(-dt*26); A.x+=(p.x-A.x)*e; A.y+=(p.y-A.y)*(1-Math.exp(-dt*20)); const R=(p.turns||0)*Math.PI/2; A.r+=(R-A.r)*(1-Math.exp(-dt*24)); const cx=Math.cos(A.r), sy=Math.sin(A.r), ax=X(A.x), ay=A.y+.5;
        const [dx,dy]=LL.DIRS[p.o], gy=s.landing();
        if (p.blast) { for (const [bx,byy] of [[ax,ay],[ax+cx,ay+sy]]) { put(P.stick,bx,byy,0,0,t*2,0,1); put(P.fuse,bx,byy+.55,0,0,0,0,1+Math.sin(t*40)*.4); if (Math.random()<.4) this.w.sparks(this.x0+bx,byy+.6,0xffb050,1,.4); } }
        else { stone(p.c[0],ax,ay,1,.05); stone(p.c[1],ax+cx,ay+sy,1,.05); put(P.band,ax+cx/2,ay+sy/2,.05,0,0,A.r+Math.PI/2,1); if (gy<p.y) { put(P.ghost[p.c[0]%10],X(p.x),gy+.5,-.1,0,0,0,.92); put(P.ghost[p.c[1]%10],X(p.x+dx),gy+dy+.5,-.1,0,0,0,.92); } } }
      const pair=(c,x,k)=>{ if (!c) return; const y=16.55, d=.5*k; stone(c[0],x-d,y,k,.1); stone(c[1],x+d,y,k,.1); put(P.band,x,y,.1,0,0,Math.PI/2,k); }; pair(s.held,-3,.86); pair(s.next[0],.5,.92); pair(s.next[1],3.4,.6);
    }
    for (const q of Object.values(P)) (Array.isArray(q)?q:[q]).forEach(v=>v.end());
  }
}

export { THREE, World, BoardView, GEM };
