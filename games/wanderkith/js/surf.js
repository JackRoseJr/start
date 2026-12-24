// Photo-scanned surfaces and photographed skies (Poly Haven and ambientCG, CC0), shared by every material.
import * as THREE from 'three';
import {NOISE_GLSL} from './util.js';
export const LAYERS=['grass','soil','lichen','rock','sandstone','snow','bark','planks','floor','wood','fabric','metal'];
const AVG=[[.0793,.0565,.0119],[.1448,.095,.059],[.1335,.1273,.0813],[.1732,.1141,.0691],[.4225,.2397,.1185],[.7671,.8312,.8893],[.0751,.0613,.0368],[.2214,.1699,.1413],[.1144,.0737,.0404],[.047,.0125,.0021],[.1941,.0316,.0393],[.2956,.3061,.3221]];
export const L=Object.fromEntries(LAYERS.map((n,i)=>[n,i]));
export const SU={uA:{value:null},uN:{value:null}};
export const SKY={uS0:{value:null},uS1:{value:null},uS2:{value:null},uW:{value:new THREE.Vector4(1,0,0,0)},uRot:{value:0},uExp:{value:1},uSunD:{value:new THREE.Vector3(0,1,0)},uSunC:{value:new THREE.Color()},uHz:{value:new THREE.Color()},uGnd:{value:new THREE.Color('#5a5a40')}};
const img=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(new Error('could not load '+u));i.src=u;});
export async function loadSurfaces(prog,small){const S=small?512:1024,n=LAYERS.length,A=new Uint8Array(S*S*4*n),N=new Uint8Array(S*S*4*n),c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});let k=0;
  const get=async(u,D,i)=>{const m=await img('./surf/'+u+'.jpg');x.drawImage(m,0,0,S,S);D.set(x.getImageData(0,0,S,S).data,i*S*S*4);prog(++k/(n*2+5));};
  for(let i=0;i<n;i+=3)await Promise.all([0,1,2].flatMap(q=>i+q<n?[get(LAYERS[i+q],A,i+q),get(LAYERS[i+q]+'_n',N,i+q)]:[]));
  const mk=(d,srgb)=>{const t=new THREE.DataArrayTexture(d,S,S,n);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t;};SU.uA.value=mk(A,1);SU.uN.value=mk(N,0);
  const eq=async(f)=>{const t=new THREE.Texture(await img('./surf/'+f+'.jpg'));t.wrapS=THREE.RepeatWrapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;prog(++k/(n*2+5));return t;};[SKY.uS0.value,SKY.uS1.value,SKY.uS2.value,SKY.hall,SKY.den]=await Promise.all(['sky_day','sky_gold','sky_grey','env_hall','env_den'].map(eq));}
export const SURF_GLSL=`
uniform sampler2DArray uA,uN;
const vec3 AV[${LAYERS.length}]=vec3[](${AVG.map(a=>`vec3(${a.map(v=>v.toFixed(4)).join()})`).join()});
vec3 alb(vec2 u,int l){return texture(uA,vec3(u,float(l))).rgb;}
vec3 nrm(vec2 u,int l){vec3 t=texture(uN,vec3(u,float(l))).rgb;return vec3(t.x*2.-1.,1.-t.y*2.,t.z);}
// scan detail recoloured toward a chosen tone: keeps the photograph, moves the hue
vec3 tone(vec3 a,int l,vec3 c,float keep){vec3 v=AV[l];float d=dot(a,vec3(.33))/dot(v,vec3(.33));return mix(c*d,a*(dot(c,vec3(.33))/dot(v,vec3(.33))),keep);}
// projected from three sides, returns colour in a, world normal in n, roughness in r
void tri(vec3 p,vec3 N,int l,float s,float bump,out vec3 a,out vec3 n,out float r){vec3 w=pow(abs(N),vec3(5.));w/=w.x+w.y+w.z;p*=s;vec2 ux=vec2(p.z*sign(N.x),p.y),uy=vec2(p.x,p.z*-sign(N.y)),uz=vec2(p.x*-sign(N.z)*-1.,p.y);
 a=vec3(0.);r=0.;vec3 g=vec3(0.);
 if(w.x>.02){a+=w.x*alb(ux,l);vec3 t=nrm(ux,l);r+=w.x*t.z;g+=w.x*vec3(0.,t.y,t.x*-sign(N.x)*-1.);}
 if(w.y>.02){a+=w.y*alb(uy,l);vec3 t=nrm(uy,l);r+=w.y*t.z;g+=w.y*vec3(t.x,0.,-t.y*sign(N.y));}
 if(w.z>.02){a+=w.z*alb(uz,l);vec3 t=nrm(uz,l);r+=w.z*t.z;g+=w.z*vec3(t.x*sign(N.z),t.y,0.);}
 n=normalize(N+g*bump);}
`;
export const SKY_GLSL=`
uniform sampler2D uS0,uS1,uS2;uniform vec4 uW;uniform float uRot,uExp;uniform vec3 uSunD,uSunC,uHz,uGnd;
vec3 hd(sampler2D t,vec2 u){vec3 y=texture2D(t,u).rgb;y=y*y;return y/(1.004-y);}
vec3 skyC(vec3 d){float el=asin(clamp(d.y,0.,1.))/1.5708,az=atan(d.x,-d.z)/6.28318-uRot;vec2 u=vec2(fract(az),clamp(el,.004,.996));vec3 c=vec3(0.);if(uW.x>.003)c+=uW.x*hd(uS0,u);if(uW.y>.003)c+=uW.y*hd(uS1,u);if(uW.z>.003)c+=uW.z*hd(uS2,u);return c*uExp;}
`;
// drop the scans into a standard material. body fills: vec3 c (colour), vec3 wn (world normal), float ro, float me
export function surfaced(m,key,body,{inst=true,uniforms={},vert='',decl=''}={}){m.onBeforeCompile=s=>{Object.assign(s.uniforms,SU,uniforms);
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nvarying vec3 vW,vNw,vL;varying vec2 vU;`).replace('#include <begin_vertex>',`#include <begin_vertex>\n#ifdef USE_INSTANCING\nmat4 mm=modelMatrix*instanceMatrix;\n#else\nmat4 mm=modelMatrix;\n#endif\nvW=(mm*vec4(position,1.)).xyz;vNw=normalize(mat3(mm)*normal);vL=position;vU=uv;${vert}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vW,vNw,vL;varying vec2 vU;${NOISE_GLSL}${SURF_GLSL}${decl}\nvec3 sWn;float sRo,sMe;vec3 sEm;`)
     .replace('#include <color_fragment>',`#include <color_fragment>\n{vec3 c=diffuseColor.rgb,N=normalize(vNw),wn=N;float ro=.8,me=0.;vec3 em=vec3(0.);float dst=length(vViewPosition);${body}\ndiffuseColor.rgb=c;sWn=wn;sRo=ro;sMe=me;sEm=em;}`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=clamp(sRo,.04,1.);').replace('#include <metalnessmap_fragment>','float metalnessFactor=sMe;')
     .replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(sWn,0.)).xyz);').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=sEm;');};m.customProgramCacheKey=()=>'surf-'+key;return m;}
