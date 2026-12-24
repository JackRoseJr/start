// Strand hair, from Wanderkith. Each guide strand becomes a thin ribbon that turns to face the camera and carries several finer hairs.
import * as THREE from 'three';
import {gi,GI} from './gi.js';
import {adopt} from './mats.js';
export const hairQ={k:1};
const NOISE_GLSL=`float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float h12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
export function strandGeometry(h,u8,at,bi){const P=new Uint16Array(u8(h.p).buffer),lay=u8(h.l),n=h.n,s=h.s,V=n*s*2,p=new Float32Array(V*3),t=new Float32Array(V*3),a=new Float32Array(V*4),j=new Uint8Array(V*4),w=new Uint8Array(V*4),I=new Uint32Array(n*(s-1)*6),q=new Float32Array(s*3);let k=0;
  const yn=at.neck[1]+.035,ys=at.neck[1]-.075,H=bi.head,N=bi.neck,C=bi.chest;let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<n;i++){for(let g=0;g<s*3;g++)q[g]=h.lo[g%3]+P[i*s*3+g]/65535*(h.hi[g%3]-h.lo[g%3]);const r=rnd();
    for(let g=0;g<s;g++){const u=Math.max(0,g-1)*3,v=Math.min(s-1,g+1)*3;let tx=q[v]-q[u],ty=q[v+1]-q[u+1],tz=q[v+2]-q[u+2],l=Math.hypot(tx,ty,tz)||1;const y=q[g*3+1],hd=Math.max(0,Math.min(1,(y-ys)/(yn-ys))),wh=Math.round(255*hd*hd*(3-2*hd)),wn=Math.round((255-wh)*.35),wc=255-wh-wn;
      for(let e=0;e<2;e++){const o=(i*s+g)*2+e;p[o*3]=q[g*3];p[o*3+1]=y;p[o*3+2]=q[g*3+2];t[o*3]=tx/l;t[o*3+1]=ty/l;t[o*3+2]=tz/l;a[o*4]=e?1:-1;a[o*4+1]=g/(s-1);a[o*4+2]=r;a[o*4+3]=lay[i]/255;j[o*4]=H;j[o*4+1]=N;j[o*4+2]=C;w[o*4]=wh;w[o*4+1]=wn;w[o*4+2]=wc;}
      if(g<s-1){const b=(i*s+g)*2;I[k++]=b;I[k++]=b+1;I[k++]=b+2;I[k++]=b+1;I[k++]=b+3;I[k++]=b+2;}}}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(p,3));G.setAttribute('normal',new THREE.BufferAttribute(t,3));G.setAttribute('hs',new THREE.BufferAttribute(a,4));G.setAttribute('skinIndex',new THREE.BufferAttribute(j,4));G.setAttribute('skinWeight',new THREE.BufferAttribute(w,4,true));G.setIndex(new THREE.BufferAttribute(I,1));G.userData={per:(s-1)*6,n,w:h.w};return G;}
const DECL=`attribute vec4 hs;varying vec4 vH;varying vec3 vRs,vC2;uniform float uHw,uT,uLen;`;
const SWAY=`#include <begin_vertex>\nvH=hs;vRs=position;{float q=max(0.,hs.y*uLen-.05);transformed+=vec3(sin(uT*2.1+position.y*9.+hs.z*2.),0.,cos(uT*1.7+position.x*11.))*q*.035;}`;
const FACE=(T)=>`#include <project_vertex>\n{vec3 T=${T};vec3 S=cross(T,normalize(mvPosition.xyz));S/=max(length(S),.25);float w=uHw*(.72+.56*hs.z)*mix(1.,.55,smoothstep(.55,1.,hs.y));mvPosition.xyz+=S*hs.x*w;gl_Position=projectionMatrix*mvPosition;}`;
const CARD=`float hx=(vH.x*.5+.5)*4.,ha,hi=floor(hx);{float j=h12(vec2(hi,floor(vH.z*997.))),fx=abs(fract(hx+sin(vH.y*7.+j*6.)*.16)-.5)*2.,fw=clamp(fwidth(hx)*1.3,0.,1.),end=.72+.3*j;ha=mix(smoothstep(1.,.35,fx*(1.+.5*vH.y)),.86,fw)*smoothstep(end,end-.16,vH.y)*smoothstep(-.02,.03,vH.y+.02);ha*=mix(1.,.8,step(.8,j)*(1.-fw));}`;
export function strandMaterials(L,col,len){const U={uFlash:{value:new THREE.Color(0,0,0)},uDis:{value:0},uHw:{value:.004},uT:GI.uT,uLen:{value:len},uHc:{value:col},uCap:{value:new THREE.Vector2(9,0)}};
  const m=new THREE.MeshStandardMaterial({color:'#fff',roughness:.5,side:THREE.DoubleSide,alphaTest:.33,alphaToCoverage:true});m.userData.u=U;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+DECL).replace('#include <begin_vertex>',SWAY).replace('#include <project_vertex>',FACE('normalize(transformedNormal)')+'\nvC2=(modelViewMatrix*skinMatrix*bindMatrix*vec4(0.,CY,CZ,1.)).xyz;').replace(/CY,CZ/,()=>L._hc.map(v=>v.toFixed(4)).join());
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec4 vH;varying vec3 vRs,vC2;uniform vec3 uFlash,uHc;uniform float uDis;uniform vec2 uCap;${NOISE_GLSL}`)
     .replace('#include <color_fragment>',`if(vRs.y+vRs.z*uCap.y>uCap.x)discard;if(uDis>0.&&vn3(vRs*14.)<uDis*1.1)discard;${CARD}
      vec3 hT=normalize(vNormal),hU=(viewMatrix*vec4(0.,1.,0.,0.)).xyz,hR=-vViewPosition-vC2;hR-=hU*min(dot(hR,hU)+.02,0.)*.92;hR=normalize(hR);float sh=h12(vec2(hi+3.,floor(vH.z*991.)));vec3 hc=uHc*mix(.62+.62*sh,.95,clamp(fwidth(hx)*1.2-.3,0.,.8))*mix(.55,1.18,vH.y);hc=mix(hc,hc*vec3(1.35,1.16,.92),.5*smoothstep(.5,1.,vH.y)*vH.w);float far=clamp(fwidth(hx)*1.2-.35,0.,1.);float oc=mix(1.,.66,far)*mix(.3,1.,smoothstep(0.,.75,vH.w))*mix(.55,1.,smoothstep(0.,.35,vH.y));diffuseColor.rgb=hc*oc;diffuseColor.a=ha;`)
     .replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(hR-hT*dot(hR,hT)*.55+hU*.12);vec3 nonPerturbedNormal=normal;')
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=.82;')
     .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS>0
      {vec3 V=normalize(vViewPosition),Ld=directionalLights[0].direction,H=normalize(V+Ld);float lit=clamp(dot(reflectedLight.directDiffuse,vec3(.33))/(dot(diffuseColor.rgb*directionalLights[0].color,vec3(.33))*.318*max(dot(normal,Ld),.05)+1e-4),0.,1.)*smoothstep(-.15,.35,dot(normal,Ld));
       vec3 t1=normalize(hT+normal*(.10+.1*(sh-.5))),t2=normalize(hT-normal*(.16+.12*(sh-.5)));float s1=sqrt(max(0.,1.-pow(dot(t1,H),2.))),s2=sqrt(max(0.,1.-pow(dot(t2,H),2.)));vec3 lc=directionalLights[0].color*lit;
       reflectedLight.directSpecular=lc*oc*(1.-.65*far)*(pow(s1,170.)*.03+pow(s2,40.)*.085*normalize(uHc+.02)*(.35+dot(uHc,vec3(.6))));reflectedLight.directDiffuse+=diffuseColor.rgb*lc*pow(max(dot(-V,Ld),0.),5.)*.28;}
      #endif`)
     .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=uFlash;');};
  m.customProgramCacheKey=()=>'strand'+L._hc.join();
  const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide,alphaTest:.45});d.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+DECL.replace(',vC2','')).replace('#include <begin_vertex>',SWAY).replace('#include <project_vertex>',FACE('normalize((modelViewMatrix*skinMatrix*vec4(normal,0.)).xyz)'));s.vertexShader=s.vertexShader.replace('#include <skinbase_vertex>','#include <skinbase_vertex>\nmat4 skinMatrix=mat4(0.);skinMatrix+=skinWeight.x*boneMatX;skinMatrix+=skinWeight.y*boneMatY;skinMatrix+=skinWeight.z*boneMatZ;skinMatrix=bindMatrixInverse*skinMatrix*bindMatrix;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec4 vH;varying vec3 vRs;uniform float uDis;${NOISE_GLSL}`).replace('#include <map_fragment>',`#include <map_fragment>\n${CARD}diffuseColor.a=ha;`);};d.customProgramCacheKey=()=>'strandD';
  gi(m);adopt(m);return{m,d,U};}
