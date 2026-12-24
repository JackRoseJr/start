// Digital clay. A creature is a list of soft shapes hung on bones; this blends
// them into one smooth skinned mesh, paints it, and can grow fur on it.
import * as THREE from 'three';
import {NOISE_GLSL} from './util.js';
import {SU,SURF_GLSL,L} from './surf.js';

/* ---- shape list helpers ---- */
export class Clay{
  constructor(){this.bones=[];this.p=[];this.eyes=[];this.tint=null;this.scale=1;this.bump=0;this.fur=0;this.height=1;}
  bone(name,parent,pos){this.bones.push({name,parent,pos});
    if(name.endsWith('L')){this.bones.push({name:name.slice(0,-1)+'R',parent:parent&&parent.endsWith('L')?parent.slice(0,-1)+'R':parent,pos:[-pos[0],pos[1],pos[2]]});}
    return this;}
  add(o){const c=new THREE.Color(o.col);o.c=[c.r,c.g,c.b];this.p.push(o);
    if(o.m){const q={...o,m:0,a:[-o.a[0],o.a[1],o.a[2]]};if(o.b)q.b=[-o.b[0],o.b[1],o.b[2]];
      if(o.rot)q.rot=[o.rot[0],-o.rot[1],-o.rot[2]];
      if(o.bone.endsWith('L'))q.bone=o.bone.slice(0,-1)+'R';this.p.push(q);}
    return this;}
  // ball / ellipsoid
  S(bone,a,r,col,o={}){return this.add({t:0,bone,a,r:Array.isArray(r)?r:[r,r,r],col,...o});}
  // tapered limb
  C(bone,a,b,ra,rb,col,o={}){return this.add({t:1,bone,a,b,ra,rb,col,...o});}
  eye(bone,pos,r,o={}){this.eyes.push({bone,pos,r,...o});return this;}
}

/* ---- meshing ---- */
const M4=new THREE.Matrix4(),E=new THREE.Euler();
function compile(cl){
  const idx={};cl.bones.forEach((b,i)=>idx[b.name]=i);
  return cl.p.map(o=>{const q={t:o.t,bi:idx[o.bone]??0,a:o.a,b:o.b,r:o.r,ra:o.ra,rb:o.rb,k:o.k??.06,c:o.c,
      gl:o.g||0,fu:o.f??1,ro:o.ro??.62,me:o.me||0,mode:o.paint?1:o.sub?2:0,soft:o.soft??.012,inv:null};
    if(o.rot){E.set(o.rot[0],o.rot[1],o.rot[2]);M4.makeRotationFromEuler(E).invert();q.inv=M4.elements.slice();}
    if(o.t===1){q.ba=[o.b[0]-o.a[0],o.b[1]-o.a[1],o.b[2]-o.a[2]];q.l2=q.ba[0]**2+q.ba[1]**2+q.ba[2]**2||1e-6;}
    return q;});
}
function pd(q,x,y,z){
  x-=q.a[0];y-=q.a[1];z-=q.a[2];
  if(q.t===0){if(q.inv){const e=q.inv,X=e[0]*x+e[4]*y+e[8]*z,Y=e[1]*x+e[5]*y+e[9]*z;z=e[2]*x+e[6]*y+e[10]*z;x=X;y=Y;}
    const r=q.r,ax=x/r[0],ay=y/r[1],az=z/r[2],k0=Math.sqrt(ax*ax+ay*ay+az*az);
    if(k0<1e-4)return -Math.min(r[0],r[1],r[2]);
    const bx=ax/r[0],by=ay/r[1],bz=az/r[2];return k0*(k0-1)/Math.sqrt(bx*bx+by*by+bz*bz);}
  const b=q.ba;let t=(x*b[0]+y*b[1]+z*b[2])/q.l2;t=t<0?0:t>1?1:t;
  x-=b[0]*t;y-=b[1]*t;z-=b[2]*t;return Math.sqrt(x*x+y*y+z*z)-(q.ra+(q.rb-q.ra)*t);
}
function field(Q,x,y,z){let d=1e3;
  for(let i=0;i<Q.length;i++){const q=Q[i];if(q.mode===1)continue;const e=pd(q,x,y,z),k=q.k;
    if(q.mode===2){const h=k-Math.abs(d+e);d=Math.max(d,-e);if(h>0)d+=h*h/(4*k);continue;}
    const h=k-Math.abs(d-e);d=d<e?d:e;if(h>0)d-=h*h/(4*k);}
  return d;}
const cache=new Map();
export function sculpt(key,make,res=72){
  const ck=key+'@'+res;if(cache.has(ck))return cache.get(ck);
  const cl=make(),Q=compile(cl),B=cl.bump;
  const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];
  for(const q of Q){if(q.mode)continue;const R=q.t?Math.max(q.ra,q.rb):Math.max(...q.r);
    for(const p of q.t?[q.a,q.b]:[q.a])for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],p[i]-R);hi[i]=Math.max(hi[i],p[i]+R);}}
  const cell=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/res,pad=cell*3;
  const n=[0,1,2].map(i=>{lo[i]-=pad;return Math.ceil((hi[i]+pad-lo[i])/cell)+1;});
  for(const q of Q)if(!q.mode){if(q.t){q.ra=Math.max(q.ra,cell*.55);q.rb=Math.max(q.rb,cell*.42);}else q.r=q.r.map(v=>Math.max(v,cell*.85));}
  const [nx,ny,nz]=n,F=new Float32Array(nx*ny*nz).fill(9),bump=B?(x,y,z)=>B*(Math.sin(x*11+y*7)*Math.sin(y*13-z*9)*Math.sin(z*12+x*5)):null;
  const f=bump?(x,y,z)=>field(Q,x,y,z)+bump(x,y,z):(x,y,z)=>field(Q,x,y,z);
  const st=4,far=cell*st*1.25+.05;
  for(let k=0;k<nz;k+=st)for(let j=0;j<ny;j+=st)for(let i=0;i<nx;i+=st){
    const c=f(lo[0]+(i+st/2)*cell,lo[1]+(j+st/2)*cell,lo[2]+(k+st/2)*cell);
    if(Math.abs(c)>far){if(c<0)for(let c2=k;c2<Math.min(k+st,nz);c2++)for(let b=j;b<Math.min(j+st,ny);b++)for(let a=i;a<Math.min(i+st,nx);a++)F[a+nx*(b+ny*c2)]=-9;continue;}
    for(let c2=k;c2<Math.min(k+st,nz);c2++)for(let b=j;b<Math.min(j+st,ny);b++)for(let a=i;a<Math.min(i+st,nx);a++)
      F[a+nx*(b+ny*c2)]=f(lo[0]+a*cell,lo[1]+b*cell,lo[2]+c2*cell);}
  // surface nets
  const vi=new Int32Array(nx*ny*nz).fill(-1),pos=[],ind=[];
  const ce=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];const g=new Float32Array(8);
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    const o=i+nx*(j+ny*k);let m=0;
    for(let c=0;c<8;c++){g[c]=F[o+(c&1)+(c>>1&1)*nx+(c>>2)*nx*ny];if(g[c]<0)m|=1<<c;}
    if(m===0||m===255)continue;let sx=0,sy=0,sz=0,ct=0;
    for(const [a,b] of ce){if((g[a]<0)===(g[b]<0))continue;const t=g[a]/(g[a]-g[b]);
      sx+=(a&1)+((b&1)-(a&1))*t;sy+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;sz+=(a>>2)+((b>>2)-(a>>2))*t;ct++;}
    vi[o]=pos.length/3;pos.push(lo[0]+(i+sx/ct)*cell,lo[1]+(j+sy/ct)*cell,lo[2]+(k+sz/ct)*cell);}
  const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?ind.push(a,c,b,a,d,c):ind.push(a,b,c,a,c,d);};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const o=i+nx*(j+ny*k),s=F[o]<0;
    if(s!==(F[o+1]<0))quad(vi[o],vi[o-nx],vi[o-nx-nx*ny],vi[o-nx*ny],!s);
    if(s!==(F[o+nx]<0))quad(vi[o],vi[o-nx*ny],vi[o-1-nx*ny],vi[o-1],!s);
    if(s!==(F[o+nx*ny]<0))quad(vi[o],vi[o-1],vi[o-1-nx],vi[o-nx],!s);}
  // attributes
  const V=pos.length/3,nor=new Float32Array(V*3),col=new Float32Array(V*3),mat=new Float32Array(V*4),si=new Uint16Array(V*4),sw=new Float32Array(V*4);
  const hb=cl.bones.findIndex(b=>b.name==='head'),Hy=hi[1],bd=new Float32Array(cl.bones.length),e=cell*.6;
  for(let v=0;v<V;v++){let x=pos[v*3],y=pos[v*3+1],z=pos[v*3+2];
    let gx=f(x+e,y,z)-f(x-e,y,z),gy=f(x,y+e,z)-f(x,y-e,z),gz=f(x,y,z+e)-f(x,y,z-e),l=Math.hypot(gx,gy,gz)||1;gx/=l;gy/=l;gz/=l;
    const d0=f(x,y,z);x-=gx*d0*.8;y-=gy*d0*.8;z-=gz*d0*.8;pos[v*3]=x;pos[v*3+1]=y;pos[v*3+2]=z;
    nor[v*3]=gx;nor[v*3+1]=gy;nor[v*3+2]=gz;
    let W=0,r=0,gg=0,b=0,gl=0,fu=0,ro=0,me=0;bd.fill(9);let dm=9;const D=[];
    for(let i=0;i<Q.length;i++){const q=Q[i];if(q.mode)continue;const d=pd(q,x,y,z);D[i]=d;if(d<dm)dm=d;if(d<bd[q.bi])bd[q.bi]=d;}
    for(let i=0;i<Q.length;i++){const q=Q[i];if(q.mode)continue;const w=Math.exp(-(D[i]-dm)/q.soft);if(w<1e-3)continue;
      W+=w;r+=q.c[0]*w;gg+=q.c[1]*w;b+=q.c[2]*w;gl+=q.gl*w;fu+=q.fu*w;ro+=q.ro*w;me+=q.me*w;}
    let c=[r/W,gg/W,b/W,gl/W,fu/W,ro/W,me/W];
    for(const q of Q)if(q.mode===1){const s=q.soft,d=pd(q,x,y,z);if(d<s){const t=d<-s?1:(s-d)/(2*s),u=t*t*(3-2*t);
      c[0]+=(q.c[0]-c[0])*u;c[1]+=(q.c[1]-c[1])*u;c[2]+=(q.c[2]-c[2])*u;c[3]+=(q.gl-c[3])*u;c[4]+=(q.fu-c[4])*u;c[5]+=(q.ro-c[5])*u;}}
    for(const e2 of cl.eyes){const r2=e2.r*.86,dx=Math.abs(x)-Math.abs(e2.pos[0]),d=Math.hypot(e2.one?x:dx,y-e2.pos[1],z-e2.pos[2])/r2,q=d<1.15?0:d>2.3?1:(d-1.15)/1.15;c[4]*=q;if(d<1.5&&cl.fur){const u=.5*(1-Math.max(0,(d-1)/.5));c[0]*=1-u;c[1]*=1-u;c[2]*=1-u;}}
    if(cl.fur){if(!cl.float){const u=Math.max(0,Math.min(1,(y/Hy-.04)/.34));c[4]*=.3+.7*u*u*(3-2*u);}if(hb>=0){const u=Math.max(0,Math.min(1,(bd[hb]-dm)/.06));c[4]*=(cl.headF??.5)+(1-(cl.headF??.5))*u;}}
    if(cl.tint)cl.tint(x,y,z,c,gx,gy,gz);
    col[v*3]=c[0];col[v*3+1]=c[1];col[v*3+2]=c[2];mat[v*4]=c[3];mat[v*4+1]=c[4];mat[v*4+2]=c[5];mat[v*4+3]=c[6];
    const s=cl.skin??.05,ord=[...bd.keys()].sort((a,b2)=>bd[a]-bd[b2]).slice(0,4);let tw=0;const w=ord.map(i=>{const u=Math.exp(-(bd[i]-bd[ord[0]])/s);tw+=u;return u;});
    ord.forEach((i,j)=>{si[v*4+j]=i;sw[v*4+j]=w[j]/tw;});}
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('rest',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('normal',new THREE.BufferAttribute(nor,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3));
  geo.setAttribute('mat',new THREE.BufferAttribute(mat,4));geo.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));geo.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));
  geo.setIndex(ind);geo.computeBoundingSphere();geo.computeBoundingBox();
  const out={geo,cl,lo:geo.boundingBox.min,hi:geo.boundingBox.max};cache.set(ck,out);return out;
}

/* ---- hide, fur, scale and stone: scanned surfaces and strand fur over the vertex paint ---- */
export const clayTime={value:0};
export function clayMaterial({kind=0,shell=0,shells=1,furLen=0,density=70,kindScale=1}={}){
  const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:0});
  m.userData.u={uFlash:{value:new THREE.Color(0,0,0)},uDis:{value:0},uShell:{value:shell},uFur:{value:furLen},uDen:{value:density},uT:clayTime,uKS:{value:kindScale}};
  const furry=furLen>0;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.userData.u,SU);
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
      attribute vec4 mat;attribute vec3 rest;varying vec4 vMat;varying vec3 vRest,vRn;uniform float uShell,uFur,uT;`)
      .replace('#include <begin_vertex>',`vec3 transformed=position;vMat=mat;vRest=rest;vRn=normal;
      ${shell?`vec3 lay=vec3(sin(uT*1.7+rest.y*3.)*.08,-.75,-1.05);lay-=normal*dot(lay,normal);transformed+=normal*uFur*uShell*mat.y*.92+lay*uFur*uShell*uShell*mat.y;`:''}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec4 vMat;varying vec3 vRest,vRn;uniform vec3 uFlash;uniform float uDis,uShell,uDen,uT,uKS;${NOISE_GLSL}${SURF_GLSL}vec3 kN;float kR;`)
      .replace('#include <color_fragment>',`#include <color_fragment>
      if(uDis>0.&&vn3(vRest*14.)<uDis*1.1)discard;
      vec3 rn=normalize(vRn);kN=vec3(0.);kR=0.;
      {// dyes to pigments, darker along the back, paler under the belly, uneven like a real coat
       vec3 q=diffuseColor.rgb;float l=dot(q,vec3(.3,.59,.11));float g1=vn3(vRest*3.1+2.),g2=vn3(vRest*9.+5.);q=mix(vec3(l),q,mix(.55,.85,min(vMat.x,1.)));q*=vec3(1.05,1.,.92);q*=.74+.34*g1+.2*(g2-.5);q=mix(q,q*q*1.1+q*.18,smoothstep(.1,.95,rn.y)*.55);q=mix(q,mix(q,vec3(.52,.47,.39),.28),smoothstep(-.2,-.9,rn.y)*(1.-min(vMat.x,1.)));q=q/(1.+.5*q);diffuseColor.rgb=q;}
      ${shell?`if(vMat.y<.06)discard;vec3 fp=mat3(.76,.41,-.5,-.6,.72,-.32,.23,.55,.8)*vRest*uDen*1.75;float fw=length(fwidth(fp))*1.7,aa=smoothstep(.8,3.,fw);fp/=exp2(floor(max(0.,log2(max(fw,1.)))+.35));fp+=(vec3(vn3(vRest*7.),vn3(vRest*7.+9.),vn3(vRest*7.+17.))-.5)*5.*uShell;vec3 fc=floor(fp);float fh=h13(fc+3.),lk=vn3(vRest*vec3(17.,17.,11.));float fr=length(fract(fp)-.5-.24*(vec3(h13(fc+7.),h13(fc+13.),h13(fc+19.))-.5));
        if(fr>.66*(1.-uShell*(.55+.45*fh))||uShell>(.3+.5*fh+.35*lk)*smoothstep(.04,.55,vMat.y))discard;
        float band=smoothstep(.55,.75,uShell+.2*fh);diffuseColor.rgb*=mix(mix(.3,.62,aa),1.12,pow(uShell,.75))*mix(.72+.5*fh,.97,aa*.75);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.25+.018,band*step(.45,fh)*(1.-aa*.8));`
      :kind===1?`vec3 a,a2,n,n2;float r,r2;tri(vRest*uKS,rn,${L.lichen},.55,1.,a,n,r);tri(vRest*uKS,rn,${L.rock},1.3,1.,a2,n2,r2);float k=smoothstep(.4,.65,vn3(vRest*2.3));vec3 c0=diffuseColor.rgb;diffuseColor.rgb=mix(tone(a2,${L.rock},c0*.8,.25),tone(a,${L.lichen},c0*.9,.45),k);kN=(mix(n2,n,k)-rn)*1.5;kR=mix(r2,r,k);`
      :kind===2?`vec3 sq=vRest*30.*uKS;vec2 su=abs(rn.y)>.75?sq.xz:vec2(abs(rn.x)>.6?sq.z:sq.x,sq.y);su.x+=step(1.,mod(su.y,2.))*.5;vec2 si=floor(su),sf=fract(su)-.5;float sd=length(sf*vec2(1.05,.9)+vec2(0.,-.12)),sh=h12(si);float se=smoothstep(.6,.36,sd);diffuseColor.rgb*=(.5+.5*se)*(.8+.34*sh);kN=vec3(sf.x,sf.y,sf.x*.6)*se*.9;kR=mix(.75,.34+.2*sh,se);`
      :`float w1=vn3(vRest*vec3(30.,46.,30.)*uKS),w2=vn3(vRest*85.*uKS),po=vn3(vRest*150.*uKS);diffuseColor.rgb*=.7+.3*w1+.2*w2;kR=.42+.3*w2;float e=.006;vec3 qq=vRest*58.*uKS;float n0=vn3(qq);kN=-vec3(vn3(qq+vec3(.4,0,0))-n0,vn3(qq+vec3(0,.4,0))-n0,vn3(qq+vec3(0,0,.4))-n0)*.55;${furry?'diffuseColor.rgb*=mix(1.,mix(.42,.8,smoothstep(.002,.012,length(fwidth(vRest)))),smoothstep(0.,.4,vMat.y));':''}`}
      `)
      .replace('#include <roughnessmap_fragment>',`float roughnessFactor=${shell?'.62':'clamp(mix(vMat.z,kR,.65),.08,1.)'};`)
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=vMat.w;')
      .replace('#include <normal_fragment_maps>',shell?'normal=normalize(normal+(viewMatrix*vec4(0.,.25,0.,0.)).xyz);':'normal=normalize(normal+(viewMatrix*vec4(kN,0.)).xyz);')
      .replace('#include <emissivemap_fragment>',`totalEmissiveRadiance+=diffuseColor.rgb*vMat.x*(.75+.12*sin(uT*2.2+vRest.y*4.))+uFlash;
        ${furry?'{float rm=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=diffuseColor.rgb*rm*.12;}':''}`);
  };
  m.customProgramCacheKey=()=>'hide'+kind+(shell?'s':'')+(furry?'f':'');
  return m;
}

/* ---- eyes: wet cornea over a fibred iris ---- */
const eyeGeo=new THREE.SphereGeometry(1,32,24);{const p=eyeGeo.attributes.position,u=eyeGeo.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)*.5+.5,p.getY(i)*.5+.5);}
const eyeMats=new Map();
function eyeMat(iris,style){const k=iris+style;if(eyeMats.has(k))return eyeMats.get(k);
  const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),I=new THREE.Color(iris),hs={};I.getHSL(hs);const at=(l,s=.75)=>'#'+new THREE.Color().setHSL(hs.h,Math.min(1,hs.s*s),l).getHexString();
  const W=style==='white',G=style==='glow';x.fillStyle=W?'#b9ada0':'#0d0907';x.fillRect(0,0,512,512);const R=W?120:206;
  const g=x.createRadialGradient(256,256,20,256,256,R);g.addColorStop(0,at(Math.min(.55,hs.l*1.15)));g.addColorStop(.6,at(hs.l*.75));g.addColorStop(.9,at(hs.l*.34));g.addColorStop(1,'#080504');x.fillStyle=g;x.beginPath();x.arc(256,256,R,0,7);x.fill();
  let q=1;const rn=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<320;i++){const a=rn()*6.283,r0=R*(.38+rn()*.12),r1=R*(.6+rn()*.33);x.strokeStyle=rn()<.5?at(Math.min(.7,hs.l*1.5),.8):at(hs.l*.3);x.globalAlpha=.16+rn()*.25;x.lineWidth=1+rn()*2.4;x.beginPath();x.moveTo(256+Math.cos(a)*r0,256+Math.sin(a)*r0);x.lineTo(256+Math.cos(a+.05*(rn()-.5))*r1,256+Math.sin(a+.05*(rn()-.5))*r1);x.stroke();}x.globalAlpha=1;
  x.filter='blur(3px)';x.fillStyle='#030202';x.beginPath();if(style==='slit')x.ellipse(256,256,24,R*.78,0,0,7);else x.arc(256,256,R*.47,0,7);x.fill();x.filter='none';
  const s=x.createLinearGradient(0,40,0,256);s.addColorStop(0,'rgba(0,0,0,.75)');s.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=s;x.fillRect(0,0,512,512);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  const m=new THREE.MeshPhysicalMaterial({map:t,roughness:.35,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.2});if(G){m.emissive.set(0xffffff);m.emissiveMap=t;m.emissiveIntensity=.8;}eyeMats.set(k,m);return m;}

/* ---- live, posable figure ---- */
export class Figure extends THREE.Group{
  constructor(key,make,{res=72,shells=0,kind}={}){super();
    const s=sculpt(key,make,res),cl=s.cl;this.cl=cl;this.b={};this.rest={};this.eyesM=[];
    const list=cl.bones.map(b=>{const o=new THREE.Bone();o.name=b.name;this.b[b.name]=o;return o;});
    const at={};cl.bones.forEach(b=>at[b.name]=b.pos);
    cl.bones.forEach((b,i)=>{const o=list[i],pp=b.parent?at[b.parent]:[0,0,0];o.position.set(b.pos[0]-pp[0],b.pos[1]-pp[1],b.pos[2]-pp[2]);
      if(b.parent)this.b[b.parent].add(o);this.rest[b.name]=o.position.clone();});
    this.body=new THREE.Group();this.add(this.body);
    const kd=kind??cl.kind??0,fl=shells&&cl.fur?cl.fur:0;
    this.mats=[clayMaterial({kind:kd,furLen:fl,kindScale:cl.ks||1})];
    const mesh=new THREE.SkinnedMesh(s.geo,this.mats[0]);list.filter((b,i)=>!cl.bones[i].parent).forEach(b=>mesh.add(b));mesh.updateMatrixWorld(true);const sk=new THREE.Skeleton(list);mesh.bind(sk,new THREE.Matrix4());
    mesh.castShadow=mesh.receiveShadow=true;mesh.frustumCulled=false;this.body.add(mesh);this.mesh=mesh;
    for(let i=1;i<=(fl?shells:0);i++){const m=clayMaterial({shell:i/shells,furLen:fl,density:cl.den||70});this.mats.push(m);
      const f=new THREE.SkinnedMesh(s.geo,m);f.bind(sk,new THREE.Matrix4());f.frustumCulled=false;f.receiveShadow=true;this.body.add(f);}
    for(const e of cl.eyes)for(const sd of e.one?[1]:[1,-1]){const o=new THREE.Mesh(eyeGeo,eyeMat(e.iris||'#6b3a1a',e.style||''));const bp=at[e.bone];
      {const ry=e.ry??.45,ou=e.r*.4;o.position.set((e.pos[0]+Math.sin(ry)*ou)*sd-bp[0],e.pos[1]-bp[1],e.pos[2]+Math.cos(ry)*ou-bp[2]);}const er=e.r*(cl.eyeK||1.18)*.74;o.scale.set(er*(e.sx||.92),er*(e.sy||1.08),er*.62);o.rotation.set(e.rx||0,(e.ry??.45)*sd,(e.rz||0)*sd);
      this.b[e.bone].add(o);o.userData.sy=o.scale.y;this.eyesM.push(o);}
    {const k=cl.headK||.84;if(this.b.head&&!cl.float)this.b.head.scale.setScalar(k);}this.height=s.hi.y*cl.scale;this.len=s.hi.z*cl.scale;this.body.scale.setScalar(cl.scale);this.t=Math.random()*9;this.blink=2;this.state='idle';this.st=0;this.speed=0;this.look=0;
  }
  flash(r,g,b){for(const m of this.mats)m.userData.u.uFlash.value.setRGB(r,g,b);}
  dissolve(v){for(const m of this.mats)m.userData.u.uDis.value=v;this.eyesM.forEach(e=>e.visible=v<.5);}
  play(s){this.state=s;this.st=0;}
  // one animator for every body: it moves whichever bones exist
  tick(dt){this.t+=dt;this.st+=dt;const t=this.t,b=this.b,R=this.rest,k=this.cl,sp=this.speed,w=Math.min(1,sp),st=this.st;
    const rate=(k.rate||1)*(6+sp*1.6),c=t*rate,sn=Math.sin,rot=(n,x,y,z)=>{const o=b[n];if(o)o.rotation.set(x,y||0,z||0);};
    this.blink-=dt;if(this.blink<-.12)this.blink=1.5+Math.random()*4;const bl=this.blink<0||this.state==='faint'||this.state==='sleep'?.08:1;for(const e of this.eyesM)e.scale.y=e.userData.sy*bl;
    const br=sn(t*2.1);let y=0,pitch=0,roll=0,z=0,sq=1;
    if(this.state==='attack'){const u=Math.min(1,st/.55);z=u<.35?-u*.9:u<.6?-.32+(u-.35)*5:.93*(1-(u-.6)/.4);y=sn(Math.min(1,u)*3.14)*.25;pitch=u<.35?-.25*u/.35:u<.6?.3:.3*(1-(u-.6)/.4);if(u>=1)this.play('idle');}
    if(this.state==='cast'){const u=Math.min(1,st/.7);y=sn(u*3.14)*.12;pitch=-.28*sn(u*3.14);sq=1+.08*sn(u*9);if(u>=1)this.play('idle');}
    if(this.state==='hurt'){const u=Math.min(1,st/.5);z=-.35*sn(u*3.14);roll=sn(st*46)*.09*(1-u);pitch=-.22*(1-u);if(u>=1)this.play('idle');}
    if(this.state==='happy'){y=Math.abs(sn(st*8))*.32;roll=sn(st*8)*.1;if(st>1.55)this.play('idle');}
    if(this.state==='faint'){const u=Math.min(1,st/.9);roll=u*u*1.35;y=-.05*u;sq=1-.12*u;}
    if(k.float){y+=k.float+sn(t*1.8)*.09;pitch+=w*.25;roll+=sn(t*1.1)*.05;}
    else if(k.hop&&w>.05){y+=Math.abs(sn(c*.5))*.28*w;pitch+=sn(c)*.12*w;}
    else y+=Math.abs(sn(c))*.045*w;
    this.body.position.set(0,y*k.scale,z);this.body.rotation.set(pitch,0,roll);this.body.scale.set(k.scale*(2-sq),k.scale*sq,k.scale*(2-sq));
    if(b.chest){const s=1+br*.018;b.chest.scale.set(s,s,s);}
    const amp=.62*w;
    rot('legFL',sn(c)*amp);rot('legFR',-sn(c)*amp);rot('legBL',-sn(c+.4)*amp);rot('legBR',sn(c+.4)*amp);
    rot('legL',sn(c)*amp*1.1);rot('legR',-sn(c)*amp*1.1);
    rot('shinFL',Math.max(0,-sn(c+1.2))*amp);rot('shinFR',Math.max(0,sn(c+1.2))*amp);rot('shinBL',Math.max(0,sn(c+1.6))*amp);rot('shinBR',Math.max(0,-sn(c+1.6))*amp);
    rot('shinL',Math.max(0,-sn(c+1.1))*amp*1.3);rot('shinR',Math.max(0,sn(c+1.1))*amp*1.3);
    const sw=k.armOut||0,cast=this.state==='cast'?Math.sin(Math.min(1,st/.7)*3.14):0,wav=this.state==='wave'?1:0;
    rot('armL',-sn(c)*amp*.8+sn(t*2.1)*.04-cast*1.9,0,sw+br*.03);rot('armR',sn(c)*amp*.8+sn(t*2.1+.5)*.04-cast*1.9-wav*2.5,0,-sw-br*.03+wav*sn(t*9)*.35);
    rot('foreL',-.18-w*.55);rot('foreR',-.18-w*.55-wav*.3);
    const hd=sn(t*.7)*.12*(1-w);rot('neck',br*.025+w*.05,hd*.5);rot('head',br*.035-w*.06+(this.state==='sleep'?.4:0),hd+this.look,sn(t*.53)*.05*(1-w));
    rot('jaw',this.state==='attack'||this.state==='cast'?.45:Math.max(0,sn(t*.9)-.92)*2);
    const tw=k.wag||1;for(let i=1;i<9;i++){const n='tail'+i;if(!b[n])break;rot(n,sn(t*1.6-i*.7)*.09*tw,sn(t*2.3*(1+w)-i*.75)*.2*tw);}
    for(let i=1;i<12;i++){const n='seg'+i;if(!b[n])break;rot(n,k.wave==='y'?sn(t*2-i*.8)*.13:0,k.wave==='y'?sn(t*1.4-i*.6)*.14:sn(t*2.2*(1+w)-i*.85)*.16);}
    const fl=k.flap||0;if(fl){const f=sn(t*fl*(1+w*.3));rot('wingL',0,-f*.1,f*(k.flapA||.75)+.12);rot('wingR',0,f*.1,-f*(k.flapA||.75)-.12);const g=sn(t*fl*(1+w*.3)-.9);rot('tipL',0,0,g*.55);rot('tipR',0,0,-g*.55);}
    else{const fo=k.fold||0,f=sn(t*1.3)*.05+w*.12+cast*.9-fo*(1-cast);rot('wingL',0,fo*.5*(1-cast),f);rot('wingR',0,-fo*.5*(1-cast),-f);rot('tipL',0,fo*.5,0);rot('tipR',0,-fo*.5,0);}
    const er=sn(t*1.9)*.06+Math.max(0,sn(t*.61)-.93)*5*sn(t*22)*.3;rot('earL',w*-.25+er,0,er);rot('earR',w*-.25-er*.6,0,-er);
    for(let i=1;i<9;i++){const n='fr'+i;if(!b[n])break;rot(n,sn(t*2-i*1.3)*.16+w*.25,0,cosn(t*1.7+i)*.14);}
    if(k.tick)k.tick(this,t,dt);
  }
  dispose(){for(const m of this.mats)m.dispose();this.removeFromParent();}
}
const cosn=Math.cos;
