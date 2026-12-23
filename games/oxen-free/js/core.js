// core.js: maths helpers, tileable noise, procedural textures, shared lighting shader, materials
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt)), TAU=Math.PI*2;
function RNG(s){let a=s>>>0||1;const f=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  f.r=(a,b)=>a+(b-a)*f();f.i=(a,b)=>Math.floor(f.r(a,b+1));f.pick=l=>l[Math.floor(f()*l.length)];f.shuffle=l=>{for(let i=l.length-1;i>0;i--){const j=Math.floor(f()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};return f}

/* ---------- tileable noise tables ---------- */
const NS=512,NM=511;
function tileNoise(per,oct,seed){const r=RNG(seed),out=new Float32Array(NS*NS);let amp=1,tot=0;
  for(let o=0;o<oct;o++){const p=per<<o;if(p>NS)break;const t=new Float32Array(p*p);for(let i=0;i<t.length;i++)t[i]=r();const s=NS/p;
    for(let y=0;y<NS;y++){const fy=y/s,iy=fy|0,ty=fy-iy,uy=ty*ty*(3-2*ty),a=iy*p,b=((iy+1)%p)*p;
      for(let x=0;x<NS;x++){const fx=x/s,ix=fx|0,tx=fx-ix,ux=tx*tx*(3-2*tx),jx=(ix+1)%p;
        const A=t[a+ix]+(t[a+jx]-t[a+ix])*ux,B=t[b+ix]+(t[b+jx]-t[b+ix])*ux;out[y*NS+x]+=(A+(B-A)*uy)*amp}}
    tot+=amp;amp*=.5}
  for(let i=0;i<out.length;i++)out[i]/=tot;return out}
let NA,NB,NC; // broad, medium, fine
const nA=(x,y)=>NA[(y&NM)*NS+(x&NM)],nB=(x,y)=>NB[(y&NM)*NS+(x&NM)],nC=(x,y)=>NC[(y&NM)*NS+(x&NM)];

function texFrom(data,n,srgb){const t=new THREE.DataTexture(data,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;
  t.generateMipmaps=true;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t}
function makeTex(n,str,fn){const c=new Uint8Array(n*n*4),h=new Float32Array(n*n),o={r:0,g:0,b:0,h:0};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){fn(x,y,o);const i=y*n+x;c[i*4]=clamp(o.r,0,255);c[i*4+1]=clamp(o.g,0,255);c[i*4+2]=clamp(o.b,0,255);c[i*4+3]=255;h[i]=o.h}
  const m=new Uint8Array(n*n*4),k=n-1;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=(h[y*n+((x+1)&k)]-h[y*n+((x-1)&k)])*str,dy=(h[((y+1)&k)*n+x]-h[((y-1)&k)*n+x])*str,l=1/Math.hypot(dx,dy,1),i=(y*n+x)*4;
    m[i]=(-dx*l*.5+.5)*255;m[i+1]=(-dy*l*.5+.5)*255;m[i+2]=(l*.5+.5)*255;m[i+3]=255}
  return{map:texFrom(c,n,true),normalMap:texFrom(m,n,false)}}

const TX={};
const TEXJOBS=[
 ['noise',()=>{NA=tileNoise(4,6,11);NB=tileNoise(16,5,23);NC=tileNoise(128,3,37);
   const d=new Uint8Array(NS*NS*4);for(let i=0;i<NS*NS;i++){d[i*4]=NA[i]*255;d[i*4+1]=NB[i]*255;d[i*4+2]=NC[i]*255;d[i*4+3]=NA[(i*7+99)%(NS*NS)]*255}TX.noise=texFrom(d,NS,false)}],
 // the yellow paper. v covers the full 3 m wall, skirting board included
 ['yellow',()=>{TX.yellow=makeTex(1024,3.2,(x,y,o)=>{const m=x&63,d=Math.abs(m-32),q=(y+d*.9)%46,a=nA(x>>1,y>>1),b=nB(x,y),f=nC(x,y>>1);
   let v=1,h=f*.35;if(d<19&&q<5){v=.87;h+=.25}if(d>28.5){v*=.93;h-=.1}if(d<2&&(y%46)>20&&(y%46)<27)v*=.8;
   const seam=(x&255);if(seam<1)v*=.7;v*=.86+.2*b+.08*f;
   const st=smooth(.56,.72,nA(x>>1,(y>>2)+190)),drip=smooth(.52,.8,nB(x*2,y>>4))*smooth(1024,560,y)*.35;v*=1-st*.2-drip*.35;
   o.r=206*v;o.g=(184-st*16)*v;o.b=(98-st*26)*v;o.h=h;
   if(y<37){const k=y>31?.7:1,g=.8+.25*b;o.r=172*g*k;o.g=154*g*k;o.b=104*g*k;o.h=y>33?.2:3+(y<30&&y>25?-.7:0)}else if(y<41){o.r*=.55;o.g*=.55;o.b*=.5}
   if(y>1010){o.r*=.78;o.g*=.78;o.b*=.75;o.h=1.4}})}],
 ['carpet',()=>{TX.carpet=makeTex(512,5,(x,y,o)=>{const f=nC(x*3,y*3),g=nC(x*5+90,y*2),b=nB(x,y),a=nA(x,y),v=.5+.55*f+.25*g-.2+.2*b,w=smooth(.55,.75,a);
   o.r=176*v*(1-w*.3);o.g=154*v*(1-w*.33);o.b=94*v*(1-w*.3);o.h=f*1.2+g*.6})}],
 ['ceil',()=>{TX.ceil=makeTex(512,4,(x,y,o)=>{const m=x&255,n=y&255,e=Math.min(m,255-m,n,255-n),b=nB(x,y),f=nC(x*2,y*2);let v=.88+.1*b,h=1;
   const hole=f>.66||nC(x*3+7,y*3)>.74;if(hole){v*=.72;h=.4}
   const st=smooth(.62,.74,nA(x,y+77));o.r=214*v;o.g=(206-st*22)*v;o.b=(168-st*60)*v;if(st>.05&&st<.5){o.r*=.93;o.g*=.86;o.b*=.74}
   if(e<6){const k=.86+.1*b;o.r=205*k;o.g=199*k;o.b=172*k;h=1.6}else if(e<9){o.r*=.5;o.g*=.5;o.b*=.5;h=.1}o.h=h})}],
 ['concrete',()=>{TX.concrete=makeTex(1024,3,(x,y,o)=>{const a=nA(x>>1,y>>1),b=nB(x,y),f=nC(x,y),s=nB(x*2,y>>4);let v=.62+.35*a+.12*b+.08*f,h=f*.5+b*.8;
   const pit=nC(x+50,y+50)>.8?1:0;v*=1-pit*.25;h-=pit*.9;const L=y%341,M=x%512;if(L<4||M<4){v*=.62;h-=1.2}
   const dx=(x%256)-128,dy=(y%341)-170,q=dx*dx+dy*dy;if(q<90){v*=.45;h-=2}
   v*=1-smooth(.5,.8,s)*.34*smooth(100,900,y);const damp_=smooth(330,20,y+a*140);
   let r=138,g=136,B=128;if(y<400){r=104;g=116;B=100;if(b>.6&&f>.45){r=140;g=136;B=126;h-=.6}}if(y>=400&&y<412){r=60;g=62;B=56}
   v*=1-damp_*.45;o.r=r*v;o.g=g*v;o.b=B*v;o.h=h})}],
 ['slab',()=>{TX.slab=makeTex(512,3,(x,y,o)=>{const a=nA(x,y),b=nB(x,y),f=nC(x*2,y*2),cr=Math.abs(nA(x+200,y+60)-.5);let v=.55+.35*a+.16*b+.1*f,h=f*.4+b*.4;if(cr<.0022){v*=.6;h-=1.6}
   o.r=118*v;o.g=115*v;o.b=108*v;o.h=h})}],
 ['tile',()=>{const r=RNG(5),tint=Array.from({length:400},()=>r.r(.93,1.03));TX.tile=makeTex(1024,2.4,(x,y,o)=>{const s=1024/20,i=Math.floor(x/s),j=Math.floor(y/s),m=x-i*s,n=y-j*s,e=Math.min(m,s-m,n,s-n),b=nB(x,y),a=nA(x,y);
   let v=tint[j*20+i]*(.95+.06*b),h=smooth(1.5,6,e)*2;if(e<2.2){v=.55+.18*a;o.r=196*v;o.g=202*v;o.b=184*v}else{o.r=214*v;o.g=226*v;o.b=220*v}
   const al=smooth(.6,.8,a);o.r*=1-al*.16;o.g*=1-al*.05;o.b*=1-al*.14;o.h=h})}],
 ['wood',()=>{TX.wood=makeTex(512,2.4,(x,y,o)=>{const p=Math.floor(x/128),m=x%128,off=p*131,g=nB((x*3)+off,(y>>3)+off),w=nA(x+off,(y>>2)+off),k=Math.sin((w*26+g*4))*.5+.5;let v=.62+.3*k+.2*g+(p%2)*.06,h=g*.6;
   if(m<2){v*=.4;h-=1.5}o.r=182*v;o.g=140*v;o.b=100*v;o.h=h})}],
 ['house',()=>{TX.house=makeTex(1024,2.6,(x,y,o)=>{const a=nA(x>>1,y>>1),b=nB(x,y),f=nC(x,y);
   if(y<330){const m=x%205,e=Math.min(m,205-m),pn=y>70&&y<290&&e>26,edge=y>70&&y<290&&e>20&&e<=26;let v=.82+.16*b,h=pn?0:1;if(edge||(pn&&(y<76||y>284))){v*=.7}if(y<44)h=2.4;if(y>=44&&y<48)v*=.6;if(y>312){h=3;}if(y>308&&y<=312)v*=.6;
     o.r=198*v;o.g=192*v;o.b=174*v;o.h=h*1.4;return}
   let v=.8+.2*b+.08*f,h=f*.4;const X=x%128,Y=(y+(Math.floor(x/128)%2)*64)%128,dx=X-64,dy=Y-58;
   let boat=0;if(dy>-10&&dy<0&&Math.abs(dx)<22+dy*.8)boat=1;if(dy>=3&&dy<30&&dx>1&&dx<20-dy*.6)boat=1;if(dy>=3&&dy<24&&dx<-2&&dx>-14+dy*.5)boat=1;if(dy>=-1&&dy<34&&Math.abs(dx)<1)boat=1;if(dy<-13&&dy>-16&&Math.abs(dx)<28)boat=(x>>3)%2;
   const st=smooth(.58,.76,a);if(boat){o.r=196*v;o.g=196*v;o.b=184*v;h+=.3}else{o.r=112*v;o.g=136*v;o.b=146*v}o.r*=1-st*.12;o.g*=1-st*.2;o.b*=1-st*.32;o.h=h})}],
 ['plaster',()=>{TX.plaster=makeTex(512,3,(x,y,o)=>{const a=nA(x,y),b=nB(x,y),f=nC(x,y);const v=.78+.14*a+.1*f;const st=smooth(.62,.78,nA(x+140,y));o.r=205*v;o.g=(200-st*20)*v;o.b=(186-st*46)*v;o.h=b*1.5+f*.6})}],
 ['skin',()=>{TX.skin=makeTex(512,3.4,(x,y,o)=>{const a=nA(x,y),b=nB(x,y*2),f=nC(x,y),vein=Math.abs(nA(x*2+30,y+200)-.5);let v=.66+.3*a+.14*f,h=b*1.4+f*.6;let r=196,g=186,B=172;if(vein<.012){r=168;g=156;B=156;h+=.8}
   const br=smooth(.56,.75,nA(x+77,y+301));o.r=(r-br*50)*v;o.g=(g-br*70)*v;o.b=(B-br*46)*v;o.h=h})}],
];

/* ---------- shared grid lighting ----------
   Every level bakes its lamps, with real occlusion, into one top-down texture. Each channel is a group of lamps
   that can flicker by itself, so hundreds of lamps cost four texture reads. uSk darkens the lamps near the Seeker. */
const U={tL:{value:null},tA:{value:null},tN:{value:null},uSz:{value:new THREE.Vector2(1,1)},uC:{value:[0,1,2,3].map(()=>new THREE.Vector3())},uSk:{value:new THREE.Vector4(0,0,0,9)},uDk:{value:1},uDz:{value:new THREE.Vector4(0,0,1,1)},
  uT:{value:0},uH:{value:3},uAmb:{value:new THREE.Vector3()},uFog:{value:new THREE.Vector3(1,1,1)},uFd:{value:.03},uCaus:{value:0},uFP:{value:new THREE.Vector3()},uFD:{value:new THREE.Vector3(0,0,-1)},uFI:{value:0}};
const GLSL=`
uniform sampler2D tL,tA,tN;uniform vec2 uSz;uniform vec3 uC[4];uniform vec4 uSk,uDz;uniform float uDk,uT,uH,uFd,uCaus;uniform vec3 uAmb,uFog;
vec3 gl0(vec2 p){vec4 s=texture2D(tL,p/uSz);return uC[0]*s.r+uC[1]*s.g+uC[2]*s.b+uC[3]*s.a;}
float glum(vec2 p){return dot(gl0(p),vec3(.3333));}
float skd(vec2 p){return mix(uDk,1.,smoothstep(1.2,uSk.w,distance(p,uSk.xz)))*mix(uDz.w,1.,smoothstep(uDz.z*.55,uDz.z,distance(p,uDz.xy)));}
float caus(vec2 p){vec2 q=p;float c=0.;for(int i=0;i<3;i++){float t=uT*(.55+float(i)*.17);q=p*1.5+vec2(cos(t-q.x)+sin(t+q.y),sin(t-q.y)+cos(t+q.x));c+=1./length(vec2(p.x*1.5/(sin(q.x+t)*3.+.01),p.y*1.5/(cos(q.y+t)*3.+.01))+.0001);}return clamp(pow(abs(1.1-pow(c/3.*6.,.5)*.55),5.),0.,1.);}
vec3 fogit(vec3 c,vec3 w){float d=distance(w,cameraPosition)*uFd;float f=1.-exp(-d*d);return mix(c,uFog*(glum(w.xz)*skd(w.xz)*.55+.004),f);}
`;
function patch(m,opt={}){const gr=m.userData.grime={value:opt.grime??.35};m.defines=m.defines||{};
  if(opt.caus)m.defines.CAUS=1;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.uniforms.uGrime=gr;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>',`#include <project_vertex>
      {vec4 w0=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      w0=instanceMatrix*w0;
      #endif
      vWP=(modelMatrix*w0).xyz;}`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;uniform float uGrime;\n'+GLSL)
    .replace('#include <color_fragment>',`#include <color_fragment>
      {vec3 nz=texture2D(tN,(vWP.xz+vWP.yy*vec2(.7,.4))*.061).rgb;float gr=smoothstep(.36,.66,nz.r*.7+nz.g*.3);diffuseColor.rgb*=mix(1.-uGrime,1.,gr);}`)
    .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
      {vec3 wn=inverseTransformDirection(normal,viewMatrix),gn=inverseTransformDirection(nonPerturbedNormal,viewMatrix);
      vec2 p=vWP.xz+gn.xz*.24;vec3 L=gl0(p);float l0=dot(L,vec3(.3333))+.02,e=.45;
      vec2 g=vec2(glum(p+vec2(e,0.))-glum(p-vec2(e,0.)),glum(p+vec2(0.,e))-glum(p-vec2(0.,e)))/l0;
      vec3 dir=normalize(vec3(g.x*2.2,.75,g.y*2.2));float nd=dot(wn,dir);
      float df=.40+.72*max(nd,0.)+.10*max(-wn.y,0.);
      float A=texture2D(tA,p/uSz).r,wall=1.-abs(gn.y),ao=mix(1.-.95*A,min(1.,(1.-.8*A)/.6),wall);
      ao*=mix(1.,mix(.52,1.,smoothstep(0.,.55,vWP.y))*mix(.66,1.,smoothstep(0.,.4,uH-vWP.y)),wall);
      L=L*skd(p);
      #ifdef CAUS
      L*=1.+uCaus*(caus(vWP.xz*.8+vWP.y*.6)*2.2-.15);
      #endif
      reflectedLight.indirectDiffuse+=(L*df+uAmb)*ao*diffuseColor.rgb;
      vec3 vd=normalize(cameraPosition-vWP),hv=normalize(dir+vd);float sm=1.-material.roughness;
      reflectedLight.indirectSpecular+=L*ao*pow(max(dot(wn,hv),0.),mix(6.,120.,sm*sm))*sm*sm*1.5;}`)
    .replace('#include <opaque_fragment>',`#include <opaque_fragment>
      gl_FragColor.rgb=fogit(gl_FragColor.rgb,vWP);`)};
  m.customProgramCacheKey=()=>'grid'+(opt.caus?1:0);return m}
const MAT={};
function stdMat(tex,o={}){const p={roughness:o.rough??.9,metalness:o.metal??0,color:o.color??0xffffff};if(tex){p.map=tex.map;p.normalMap=tex.normalMap}
  if(o.vc)p.vertexColors=true;if(o.trans){p.transparent=true;p.depthWrite=false;p.polygonOffset=true;p.polygonOffsetFactor=-2}
  if(o.emissive)p.emissive=o.emissive;const m=new THREE.MeshStandardMaterial(p);if(o.nrm)m.normalScale.set(o.nrm,o.nrm);return patch(m,o)}
function buildMats(){U.tN.value=TX.noise;
  MAT.yellow=stdMat(TX.yellow,{nrm:.9});MAT.carpet=stdMat(TX.carpet,{rough:.97,grime:.2,color:0xffffff});MAT.ceil=stdMat(TX.ceil,{grime:.2});
  MAT.concrete=stdMat(TX.concrete,{rough:.82});MAT.slab=stdMat(TX.slab,{rough:.62,grime:.5});MAT.slabC=stdMat(TX.slab,{color:0x9a978e});
  MAT.tile=stdMat(TX.tile,{rough:.24,grime:.12,caus:1});MAT.tileF=stdMat(TX.tile,{rough:.3,grime:.15,caus:1,color:0xd6ece8});
  MAT.house=stdMat(TX.house,{grime:.3});MAT.plank=stdMat(TX.wood,{rough:.55,color:0xb08a6c});MAT.plaster=stdMat(TX.plaster,{grime:.25});
  MAT.store=stdMat(TX.plaster,{color:0xc9b8a0});MAT.storeF=stdMat(TX.carpet,{color:0x8d93a8,rough:.98});
  MAT.wood=stdMat(TX.wood,{vc:1,rough:.6});MAT.cloth=stdMat(TX.carpet,{vc:1,rough:.95,nrm:.6});MAT.plain=stdMat(null,{vc:1,rough:.5,grime:.4});MAT.metal=stdMat(null,{vc:1,rough:.42,metal:.35,grime:.5});
  MAT.skin=stdMat(TX.skin,{vc:1,rough:.52,grime:.25});MAT.black=stdMat(null,{color:0x060504,rough:1})}

/* ---------- geometry helpers ---------- */
class Geo{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}
  quad(a,b,c,d,n,uv){const k=this.p.length/3;for(const v of[a,b,c,d])this.p.push(...v);for(let j=0;j<4;j++)this.n.push(...n);this.u.push(...uv);this.i.push(k,k+1,k+2,k,k+2,k+3)}
  add(g,m,col){const P=g.attributes.position,N=g.attributes.normal,T=g.attributes.uv,k=this.p.length/3,v=new THREE.Vector3(),nm=new THREE.Matrix3().getNormalMatrix(m);
    for(let j=0;j<P.count;j++){v.fromBufferAttribute(P,j).applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,j).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);this.u.push(T?T.getX(j):0,T?T.getY(j):0);this.c.push(col.r,col.g,col.b)}
    if(g.index)for(let j=0;j<g.index.count;j++)this.i.push(k+g.index.getX(j));else for(let j=0;j<P.count;j++)this.i.push(k+j)}
  build(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));
    if(this.c.length)g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return g}}
// the same, split by place, so that only the parts of a map in view are drawn
class Chunks{constructor(){this.m=new Map()}at(x,z){const k=Math.floor(x/18)+','+Math.floor(z/18);let g=this.m.get(k);if(!g)this.m.set(k,g=new Geo());return g}
 quad(a,...r){this.at(a[0],a[2]).quad(a,...r)}add(g,m,c){this.at(m.elements[12],m.elements[14]).add(g,m,c)}}
// box with softened edges; uv in metres
function rbox(w,h,d,r=.02){r=Math.min(r,w/2,h/2,d/2);const sg=r<.03?3:5,g=new THREE.BoxGeometry(1,1,1,sg,sg,sg),P=g.attributes.position,N=g.attributes.normal,T=g.attributes.uv;
  const mp=(t,H)=>{const i=Math.round((t+.5)*sg);if(sg===3)return[-H,-H+r,H-r,H][i];return[-H,-H+r*.35,-H+r,H-r,H-r*.35,H][i]},hw=w/2,hh=h/2,hd=d/2;
  for(let i=0;i<P.count;i++){const x=mp(P.getX(i),hw),y=mp(P.getY(i),hh),z=mp(P.getZ(i),hd),ix=clamp(x,-hw+r,hw-r),iy=clamp(y,-hh+r,hh-r),iz=clamp(z,-hd+r,hd-r);let dx=x-ix,dy=y-iy,dz=z-iz;const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l;
    const ax=Math.abs(N.getX(i)),ay=Math.abs(N.getY(i));if(ax>.5)T.setXY(i,z,y);else if(ay>.5)T.setXY(i,x,z);else T.setXY(i,x,y);
    P.setXYZ(i,ix+dx*r,iy+dy*r,iz+dz*r);N.setXYZ(i,dx,dy,dz)}return g}
const M4=(x=0,y=0,z=0,ry=0,rx=0,rz=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),new THREE.Vector3(s,s,s));
