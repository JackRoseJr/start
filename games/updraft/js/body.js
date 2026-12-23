// Sculpts players from smooth distance fields, then rigs them. No model files.
import * as THREE from 'three';
const {min,max,sin,cos,abs,sqrt,atan2,ceil,PI}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);

/* ---------- distance field primitives ---------- */
// tapered capsule from a to b; sz flattens it front to back; op 1 carves it away
const C=(ax,ay,az,bx,by,bz,r1,r2=r1,o={})=>{
  const sz=o.sz||1,sx=o.sx||1,dx=(bx-ax)/sx,dy=by-ay,dz=(bz-az)/sz;
  return {ax,ay,az,dx,dy,dz,L:max(dx*dx+dy*dy+dz*dz,1e-9),r1,dr:r2-r1,k:.03,op:0,...o,sz,sx};
};
const both=(ax,ay,az,bx,by,bz,r1,r2,o)=>[C(ax,ay,az,bx,by,bz,r1,r2,o),C(-ax,ay,az,-bx,by,bz,r1,r2,o)];
function field(P,x,y,z){
  let d=9;
  for(let i=0;i<P.length;i++){
    const p=P[i],X=(x-p.ax)/p.sx,Y=y-p.ay,Z=(z-p.az)/p.sz;
    let t=(X*p.dx+Y*p.dy+Z*p.dz)/p.L;t=t<0?0:t>1?1:t;
    const a=X-t*p.dx,b=Y-t*p.dy,c=Z-t*p.dz,e=sqrt(a*a+b*b+c*c)-p.r1-t*p.dr,k=p.k;
    if(p.op){const h=max(k-abs(d+e),0)/k;d=max(d,-e)+h*h*k*.25}
    else{const h=max(k-abs(d-e),0)/k;d=min(d,e)-h*h*k*.25}
  }
  return d;
}
/* ---------- surface nets mesher ---------- */
export function mesh(f,lo,hi,h){
  const n=[0,1,2].map(i=>ceil((hi[i]-lo[i])/h)+1),[nx,ny,nz]=n,g=new Float32Array(nx*ny*nz),B=4;
  const at=(i,j,k)=>i+nx*(j+ny*k),lim=B*h*.87*2.1;
  for(let k=0;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B){
    const d=f(lo[0]+(i+1.5)*h,lo[1]+(j+1.5)*h,lo[2]+(k+1.5)*h),far=abs(d)>lim;
    for(let c=k;c<min(k+B,nz);c++)for(let b=j;b<min(j+B,ny);b++)for(let a=i;a<min(i+B,nx);a++)
      g[at(a,b,c)]=far?d:f(lo[0]+a*h,lo[1]+b*h,lo[2]+c*h);
  }
  const vid=new Int32Array(nx*ny*nz).fill(-1),pos=[],idx=[],c8=new Float32Array(8);
  const E=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    let m=0;for(let q=0;q<8;q++){c8[q]=g[at(i+(q&1),j+(q>>1&1),k+(q>>2))];if(c8[q]<0)m|=1<<q}
    if(!m||m===255)continue;
    let x=0,y=0,z=0,c=0;
    for(let e=0;e<24;e+=2){const a=E[e],b=E[e+1],da=c8[a],db=c8[b];if(da<0===db<0)continue;
      const t=da/(da-db);x+=(a&1)+t*((b&1)-(a&1));y+=(a>>1&1)+t*((b>>1&1)-(a>>1&1));z+=(a>>2)+t*((b>>2)-(a>>2));c++}
    vid[at(i,j,k)]=pos.length/3;pos.push(lo[0]+(i+x/c)*h,lo[1]+(j+y/c)*h,lo[2]+(k+z/c)*h);
  }
  const quad=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return;flip?idx.push(a,c,b,a,d,c):idx.push(a,b,c,a,c,d)};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){
    const s=g[at(i,j,k)]<0;
    if(s!==g[at(i+1,j,k)]<0)quad(vid[at(i,j-1,k-1)],vid[at(i,j,k-1)],vid[at(i,j,k)],vid[at(i,j-1,k)],!s);
    if(s!==g[at(i,j+1,k)]<0)quad(vid[at(i-1,j,k-1)],vid[at(i-1,j,k)],vid[at(i,j,k)],vid[at(i,j,k-1)],!s);
    if(s!==g[at(i,j,k+1)]<0)quad(vid[at(i-1,j-1,k)],vid[at(i,j-1,k)],vid[at(i,j,k)],vid[at(i-1,j,k)],!s);
  }
  const nor=new Float32Array(pos.length),e=h*.6;
  for(let v=0;v<pos.length;v+=3)for(let pass=0;pass<2;pass++){
    const x=pos[v],y=pos[v+1],z=pos[v+2];
    let a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e);const l=sqrt(a*a+b*b+c*c)||1;
    a/=l;b/=l;c/=l;nor[v]=a;nor[v+1]=b;nor[v+2]=c;
    if(!pass){const d=clamp(f(x,y,z)*min(1,2*e/l),-h*.5,h*.5);pos[v]-=a*d;pos[v+1]-=b*d;pos[v+2]-=c*d}
  }
  const G=new THREE.BufferGeometry();
  G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setIndex(idx);
  return G;
}
function paint(G,fn){const p=G.attributes.position,c=new Float32Array(p.count*3),q=new THREE.Color();
  for(let i=0;i<p.count;i++){q.set(fn(p.getX(i),p.getY(i),p.getZ(i)));c.set([q.r,q.g,q.b],i*3)}
  G.setAttribute('color',new THREE.BufferAttribute(c,3));return G}

/* ---------- skeleton ---------- */
const S2=Math.SQRT1_2;
export function joints(b){
  const sx=.185*b.w,sy=1.53;
  const e=[sx+.29*S2,sy-.29*S2],w=[e[0]+.27*S2,e[1]-.27*S2];
  return {hips:[0,1.02,0],spine:[0,1.15,0],chest:[0,1.34,0],neck:[0,1.6,-.005],head:[0,1.672,.008],
    ua:[sx,sy,-.005],fa:[e[0],e[1],-.005],ha:[w[0],w[1],-.005],th:[.095,.97,0],sh:[.122,.525,.012],ft:[.135,.095,-.012]};
}
const NAMES=['hips','spine','chest','neck','head','ua','fa','ha','ua','fa','ha','th','sh','ft','th','sh','ft'];
const PAR=[-1,0,1,2,3,2,5,6,2,8,9,0,11,12,0,14,15],SIDE=[1,1,1,1,1,1,1,1,-1,-1,-1,1,1,1,-1,-1,-1];
export const B={hips:0,spine:1,chest:2,neck:3,head:4,uaL:5,faL:6,haL:7,uaR:8,faR:9,haR:10,thL:11,shL:12,ftL:13,thR:14,shR:15,ftR:16};

function weigh(G,J,allow){
  const seg=[],add=(b,a,c,r)=>allow.includes(b)&&seg.push([b,a,c,r]);
  add(0,[0,.98,0],[0,1.08,0],.15);add(1,[0,1.14,0],[0,1.28,0],.15);add(2,[0,1.36,0],[0,1.52,0],.17);add(3,[0,1.61,0],[0,1.7,0],.06);
  for(const s of[1,-1]){const m=p=>[p[0]*s,p[1],p[2]],o=s>0?0:3;
    add(5+o,m([J.ua[0]+.03,J.ua[1]-.03,0]),m(J.fa),.055);add(6+o,m(J.fa),m(J.ha),.045);
    add(11+o,m(J.th),m(J.sh),.095);add(12+o,m(J.sh),m(J.ft),.056)}
  const p=G.attributes.position,si=new Uint16Array(p.count*4),sw=new Float32Array(p.count*4);
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=[];
    for(const[b,a,c,r]of seg){const dx=c[0]-a[0],dy=c[1]-a[1],dz=c[2]-a[2],X=x-a[0],Y=y-a[1],Z=z-a[2];
      const t=clamp((X*dx+Y*dy+Z*dz)/(dx*dx+dy*dy+dz*dz),0,1),d=Math.hypot(X-t*dx,Y-t*dy,Z-t*dz)/r;
      w.push([b,1/(d*d*d*d*d+.002)])}
    w.sort((a,b)=>b[1]-a[1]);let s=0;for(let k=0;k<4&&k<w.length;k++)s+=w[k][1];
    for(let k=0;k<4&&k<w.length;k++){si[i*4+k]=w[k][0];sw[i*4+k]=w[k][1]/s}
  }
  G.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));G.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));
  return G;
}

/* ---------- sculpts ---------- */
const cache={};
function bodyMeshes(b,q){
  const key=[b.w,b.m,b.f,q].join();if(cache[key])return cache[key];
  const J=joints(b),m=b.m,sx=J.ua[0],F=b.f?1:0,[ex,ey]=J.fa,[wx,wy]=J.ha;
  const skin=[
    C(-.07*b.w,1.42,0,.07*b.w,1.42,0,.108,.108,{sz:.72}),C(0,1.36,0,0,1.05,0,.095,.1,{sz:.8}),
    C(0,1.54,-.012,0,1.74,.012,.052*sqrt(m),.05*sqrt(m)),
    ...both(.02,1.615,-.022,sx,1.545,-.012,.036,.046*m),
    ...both(.03,1.53,.045,sx-.04,1.56,.025,.02,.022),
    ...both(sx+.004,1.525,-.004,sx+.075,1.44,-.004,.061*m,.05*m),
    ...both(sx,1.53,-.004,ex,ey,-.004,.047*m,.036*m),
    ...both(sx+.095,1.45,.014,ex-.05,ey+.05,.012,.034*m,.03*m,{k:.025}),
    ...both(sx+.07,1.45,-.022,ex-.05,ey+.045,-.018,.034*m,.027*m,{k:.025}),
    ...both(ex,ey,-.004,wx,wy,0,.036*m,.025*sqrt(m)),
    ...both(ex+.03,ey-.012,.008,ex+.1,ey-.1,.004,.034*m,.026*m,{k:.025}),
    C(0,.99,0,0,1.02,0,.1),
    ...both(.095,.9,0,.122,.56,.01,.068*m,.053*m),...both(.115,.66,.028,.122,.58,.03,.044*m,.038*m),
    ...both(.122,.525,.026,.122,.505,.026,.041,.038),
    ...both(.122,.51,.006,.135,.08,-.012,.045*sqrt(m),.032),
    ...both(.128,.42,-.022,.132,.3,-.022,.043*m,.03*m,{k:.04}),...both(.105,.4,-.012,.116,.32,-.012,.033*m,.026*m),
  ];
  const jr=[
    C(-.085*b.w,1.42,0,.085*b.w,1.42,0,.133-F*.008,.133-F*.008,{sz:.76}),
    ...both(.062*b.w,1.425,.052,.03,1.39,.055,F?.062:.056*m,.05,{k:.05}),
    ...both(.09*b.w,1.4,-.04,.05,1.25,-.03,.07,.06,{k:.06}),
    C(0,1.3,0,0,1.14,0,.15-F*.022,.148-F*.014,{sz:.82,k:.08}),
    C(-.04,1.0,0,.04,1.0,0,.15,.15,{sz:.92,k:.07}),
  ];
  const torso=skin.slice(0,7),ax=sx+.045;
  const sh=[
    C(-.045,.98,0,.045,.98,0,.128+F*.004,.128+F*.004,{sz:.88}),
    ...both(.07,.93,-.03,.085,.86,-.03,.105,.1,{k:.05}),
    ...both(.092,.95,0,.142,.55,.004,.108,.119*sqrt(m),{k:.022}),
  ];
  const fold=(x,y,z,n,ph)=>sin(atan2(z,x)*n+ph+y*9)*.6+sin(atan2(z,x)*(n*1.7)+y*23+ph)*.4;
  const smin2=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin2(-a,-b,k);
  const oval=(x,y,rx,ry)=>(Math.hypot(x/rx,y/ry)-1)*min(rx,ry);
  const jf=(x,y,z)=>{let d=field(jr,x,y,z)+fold(x,y,z,7,1)*.0045*clamp((1.38-y)*3,0,1);
    if(y>1.3)d=smin2(d,field(torso,x,y,z)-.0125,.02);
    d=smax(d,-oval(abs(x)-ax,y-1.535,.078,.165),.01);d=smax(d,-oval(x,y-1.665,.078,z>0?.15:.085),.01);
    return smax(d,.925-y,.008)};
  const sf=(x,y,z)=>{const s=x<0?-1:1,a=clamp((.93-y)*3.2,0,1);
    return smax(smax(field(sh,x,y,z)+fold(x-s*.125,y,z,6,s)*.0065*a,.545+abs(z)*.03-y,.008),y-1.06,.01)};
  const h=q;
  const R={J,
    skin:weigh(mesh((x,y,z)=>field(skin,x,y,z),[-.72,.05,-.17],[.72,1.78,.17],h),J,[0,1,2,3,5,6,8,9,11,12,14,15]),
    jersey:weigh(mesh(jf,[-.34,.9,-.22],[.34,1.7,.22],h),J,[0,1,2]),
    shorts:weigh(mesh(sf,[-.34,.52,-.22],[.34,1.1,.22],h),J,[0,11,14]),
  };
  return cache[key]=R;
}
function handMesh(){ // left hand, wrist at origin, fingers along (1,-1)
  if(cache.hand)return cache.hand;
  const d=[S2,-S2],n=[S2,S2],p=(u,v,z)=>[d[0]*u+n[0]*v,d[1]*u+n[1]*v,z],P=[];
  const cap=(a,b,r1,r2,o)=>P.push(C(...a,...b,r1,r2,o));
  cap(p(-.05,0,0),p(.02,0,0),.024,.025);cap(p(.03,0,-.018),p(.075,0,-.024),.024,.02);cap(p(.03,0,.018),p(.075,0,.026),.024,.02);
  [[-.034,.055],[-.012,.066],[.011,.063],[.033,.052]].forEach(([z,l])=>{const a=p(.09,0,z),b=p(.09+l*.62,-.006,z*1.18),c=p(.09+l*1.15,-.024,z*1.25);
    cap(a,b,.0118,.0108,{k:.012});cap(b,c,.0108,.0092,{k:.01})});
  cap(p(.025,-.006,.03),p(.062,-.012,.062),.0155,.0135,{k:.02});cap(p(.062,-.012,.062),p(.092,-.02,.074),.0132,.0108,{k:.01});
  return cache.hand=mesh((x,y,z)=>field(P,x,y,z),[-.06,-.17,-.07],[.17,.06,.11],.0068);
}
function shoeMesh(c){ // ankle at origin
  const P=[C(0,-.02,-.012,0,.045,-.022,.052,.05),C(0,-.035,-.035,0,-.045,.12,.05,.04,{sx:.95,k:.05}),C(-.006,-.058,.1,-.006,-.06,.165,.043,.037,{sx:1.12,k:.04}),
    C(0,-.03,-.05,0,.01,-.056,.036,.03,{k:.04}),C(0,.075,-.02,0,.12,-.02,.036,.036,{op:1,k:.012})];
  const so=[C(0,-.078,-.045,-.004,-.078,.165,.047,.049,{sx:1.02})];
  const f=(x,y,z)=>{const up=max(field(P,x,y,z),-.074-y),s=max(field(so,x,y,z),-.095-y,y+.066-.012*clamp((z-.1)*9,0,1));return min(up,s)};
  const G=mesh(f,[-.075,-.105,-.12],[.075,.11,.24],.0075),col=new THREE.Color();
  return paint(G,(x,y,z)=>{if(y<-.064+.012*clamp((z-.1)*9,0,1))return y<-.088?c.b:'#f7f6f2';
    const sw=abs(y+.02-(z+.02)*.32);if(sw<.011&&z<.12&&z>-.075&&abs(x)>.018)return c.b;
    if(z>.02&&z<.11&&abs(x)<.017)return '#ffffff';if(y>.045||z<-.075)return c.b;return c.a});
}
function headMesh(b,skinCol){
  const F=b.f?1:0,j=b.jaw||1;
  const P=[C(0,.155,-.018,0,.165,.012,.094,.09,{sx:.9,k:.05}),C(0,.085,.02,0,.055,.05,.062*j,.036*j,{sx:.98,k:.06}),
    ...both(.04*j,.075,.01,.022*j,.048,.05,.03,.024,{k:.045}),...both(.045,.108,.052,.05,.108,.045,.024,.024,{k:.035}),
    ...both(.018,.155,.083,.05,.156,.066,.014-F*.004,.012,{k:.025}),
    ...both(.034,.133,.104,.036,.133,.103,.017,.017,{op:1,k:.022}),
    C(0,.146,.088,0,.107,.108,.0085,.0135,{k:.018}),...both(.012,.1,.1,.013,.1,.098,.0095,.009,{k:.014}),
    ...both(0,.0725,.0875,.02,.0745,.079,.0082,.006,{k:.014}),...both(0,.0615,.086,.015,.0635,.079,.0092,.007,{k:.014}),
    ...both(0,.0668,.098,.029,.0715,.086,.0028,.0024,{op:1,k:.004,sz:2.4}),
    ...both(.086,.14,-.008,.084,.108,-.002,.017,.012,{sx:.55,k:.012}),...both(.096,.132,.004,.094,.12,.004,.007,.006,{op:1,k:.008}),
    C(0,-.12,-.012,0,.05,-.01,.047,.05,{k:.05})];
  const G=mesh((x,y,z)=>field(P,x,y,z),[-.125,-.07,-.135],[.125,.275,.14],.0062);
  return G;
}
const HAIR={ // extra shapes on top of a skullcap; n is curl strength
  fade:b=>({P:[C(0,.185,-.02,0,.19,.02,.086,.082,{sx:.92})],cut:.168,n:.0022,f:160}),
  afro:b=>({P:[C(0,.215,-.035,0,.215,-.005,.135,.13,{sx:1.02})],cut:.1,n:.007,f:95}),
  puffs:b=>({P:[C(0,.17,-.022,0,.178,.014,.092,.088,{sx:.92}),...both(.085,.25,-.03,.09,.255,-.03,.066,.066)],cut:.14,n:.0045,f:110}),
  locs:b=>{const P=[C(0,.172,-.024,0,.182,.012,.095,.09,{sx:.94})];
    for(let i=0;i<15;i++){const a=PI*(.62+i/14*1.76),r=.09,x=sin(a+PI)*r*.95,z=cos(a+PI)*-r-.012,l=.12+.035*sin(i*2.7);if(z>.055)continue;
      P.push(C(x*.8,.21,z*.8,x*1.14,.13,z*1.2-.005,.0155,.016,{k:.008}),C(x*1.14,.13,z*1.2-.005,x*1.2,.13-l,z*1.25-.012,.016,.0105,{k:.004}))}
    return {P,cut:.13,n:.0016,f:210,low:1}},
  bun:b=>({P:[C(0,.17,-.024,0,.178,.012,.0945,.09,{sx:.93}),C(0,.272,-.055,0,.285,-.06,.038,.036,{k:.012})],cut:.13,n:.0012,f:260}),
  pony:b=>({P:[C(0,.17,-.024,0,.178,.014,.0955,.091,{sx:.93}),C(0,.205,-.11,0,.18,-.165,.024,.036,{k:.02}),C(0,.18,-.165,0,.0,-.17,.036,.012,{k:.02})],cut:.128,n:.0012,f:260,low:1}),
  swoop:b=>({P:[C(0,.175,-.028,0,.183,.004,.093,.09,{sx:.93}),C(-.045,.235,.052,.05,.25,.03,.036,.042,{k:.03}),C(-.02,.255,0,.02,.258,-.04,.045,.04,{k:.03})],cut:.145,n:.002,f:130}),
  flat:b=>({P:[C(0,.18,-.022,0,.185,.012,.09,.087,{sx:.93}),C(-.03,.265,-.02,.03,.265,-.02,.062,.062,{k:.02,sz:1.35})],cut:.155,n:.003,f:140,top:.298}),
};
function hairMesh(b){
  const H=HAIR[b.style](b),hx=(x,y,z)=>{
    let d=field(H.P,x,y,z)+H.n*(sin(x*H.f)*sin(y*H.f*1.1+1)*sin(z*H.f));
    if(H.top)d=max(d,y-H.top);
    const line=H.cut+clamp((z-.01)*.95,-.055,.075)-(abs(x)>.07&&z>0?.02:0); // hairline: high in front, low at the nape
    const cut=line-y;
    if(!H.low)return max(d,cut);
    const front=max(cut,0-(-.02-z)*3);return max(d,min(cut,max(z-.03,-.2)))};
  return mesh(hx,[-.2,-.07,-.24],[.2,.37,.18],.0078);
}

/* ---------- materials ---------- */
const noiseGLSL=`
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
function restMat(M,uni,code,rim){ // paints by rest-pose position so trims stay razor sharp
  M.onBeforeCompile=s=>{Object.assign(s.uniforms,uni);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRest;varying vec3 vRN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRest=position;vRN=normal;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vRest;varying vec3 vRN;'+Object.keys(uni).map(k=>`uniform ${uni[k].value.isTexture?'sampler2D':uni[k].value.isColor?'vec3':'float'} ${k};`).join('')+noiseGLSL)
      .replace('#include <color_fragment>','#include <color_fragment>\n{vec3 p=vRest;vec3 c=diffuseColor.rgb;'+code+'diffuseColor.rgb=c;}');
    if(rim)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float fr=pow(clamp(1.-dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=diffuseColor.rgb*vec3(${rim})*fr;\n#include <opaque_fragment>`)};
  M.customProgramCacheKey=()=>code+rim;return M;
}
function decal(pl,team){
  const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');g.textAlign='center';g.fillStyle='#fff';
  const fit=(t,x,y,s,w)=>{g.font=`800 ${s}px "Big Shoulders Display",Impact,sans-serif`;const k=min(1,w/g.measureText(t).width);g.font=`800 ${s*k}px "Big Shoulders Display",Impact,sans-serif`;g.fillText(t,x,y)};
  fit(team.short.toUpperCase(),256,150,104,330);fit(String(pl.no),256,400,270,400);
  fit(pl.last.toUpperCase(),768,130,84,330);fit(String(pl.no),768,440,330,420);
  const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t;
}
const col=c=>({value:new THREE.Color(c)}),num=v=>({value:v});

/* ---------- the rig ---------- */
const PF=['hy','hx','hz','pitch','yaw','roll','sp','sy','sr','np','ny','lhx','lhy','lhz','rhx','rhy','rhz','lfx','lfy','lfz','rfx','rfy','rfz','lfp','rfp','lw','rw'];
export const P={};PF.forEach((k,i)=>P[k]=i);
export const newPose=()=>{const a=new Float32Array(PF.length);return rest(a)};
export function rest(a){a.fill(0);a[P.hy]=.97;a[P.lhx]=.29;a[P.lhy]=.98;a[P.lhz]=.1;a[P.rhx]=-.29;a[P.rhy]=.98;a[P.rhz]=.1;a[P.lfx]=.16;a[P.rfx]=-.16;return a}
const q0=new THREE.Quaternion(),q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),qi=new THREE.Quaternion(),eu=new THREE.Euler();
const t0=V(),t1=V(),t2=V(),t3=V(),t4=V(),hp=V();

export class Rig{
  constructor(pl,team,q=.0145){
    this.pl=pl;const b={w:1,m:1,f:0,...pl.build},Q=bodyMeshes(b,q),J=this.J=Q.J;this.scale=pl.h/1.97;
    const G=this.group=new THREE.Group(),bones=this.bones=NAMES.map((n,i)=>{const o=new THREE.Bone(),j=J[n];o.userData.r=V(j[0]*SIDE[i],j[1],j[2]);return o});
    bones.forEach((o,i)=>{const p=PAR[i];o.position.copy(o.userData.r);if(p>=0){o.position.sub(bones[p].userData.r);bones[p].add(o)}});
    G.add(bones[0]);G.updateMatrixWorld(true);const sk=new THREE.Skeleton(bones);G.scale.setScalar(this.scale);
    const cA=team.a,cB=team.b,cC=team.c;
    const skinM=o=>new THREE.MeshPhysicalMaterial({color:o.vc?'#fff':pl.skin,vertexColors:!!o.vc,roughness:.52,clearcoat:.18,clearcoatRoughness:.45,envMapIntensity:.7});
    const sM=restMat(skinM({}),{uA:col(cA),uB:col(cB),uSleeve:num(pl.sleeve||0),uPad:num(pl.pad||0),uS:num(J.ua[0])},`
      c*=.95+.1*n3(p*38.);float s=p.x>0.?1.:-1.;float t=dot(vec2(abs(p.x)-uS,p.y-1.53),vec2(.7071,-.7071));
      if(p.y>.7&&abs(p.x)>uS+.02){if(uSleeve*s>.5&&t>.13&&t<.535){c=uA*(.9+.1*n3(p*300.));if(t<.15)c=uB;}
        if(uSleeve*s<-.5&&t>.47&&t<.53)c=uB;if(abs(uSleeve)>1.5&&t>.47&&t<.535)c=uB;}
      if(p.y<.6){if(uPad*s>.5&&p.y>.44&&p.y<.575)c=uA*(.85+.15*n3(p*260.));
        if(p.y<.27){c=vec3(.93,.93,.91)*(.93+.07*sin(atan(p.z+.012,abs(p.x)-.13)*46.));if(p.y>.225&&p.y<.245)c=uA;}}`,'.75,.5,.4');
    const cloth=()=>new THREE.MeshPhysicalMaterial({color:'#fff',roughness:.72,sheen:.6,sheenRoughness:.5,sheenColor:new THREE.Color(cC),envMapIntensity:.75,side:THREE.DoubleSide});
    const jM=restMat(cloth(),{uA:col(cA),uB:col(cB),uC:col(cC),tN:{value:decal(pl,team)}},`
      float wv=.94+.08*n3(p*70.);c=uA;
      float side=abs(p.x)-(.142+.03*sin((p.y-.95)*5.));float an=abs(atan(p.z*1.25,abs(p.x)));if(p.y<1.4){if(an<.42)c=uB;else if(an<.5)c=uC;}
      float gst=p.y-1.03-.045*sin(p.x*13.+1.2);if(abs(gst)<.013)c=uC;if(abs(gst-.034)<.007)c=uB;
      if(p.y<.948)c=uB;
      float nk=length(vec2(p.x/.078,(p.y-1.665)/(p.z>0.?.15:.085)));if(p.y>1.45&&nk<(p.z>0.?1.13:1.2))c=uC;
      float am=length(vec2((abs(p.x)-uS2)/.078,(p.y-1.535)/.165));if(p.y>1.36&&am<1.14)c=uC;
      bool fr2=p.z>0.;vec2 u=vec2((fr2?p.x:-p.x)/.36+.5,(p.y-1.09)/.4);
      if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.&&an>.5){float a=texture2D(tN,vec2(u.x*.5+(fr2?0.:.5),u.y)).a;c=mix(c,uC,a);}
      c*=wv;`.replace('uS2',(J.ua[0]+.045).toFixed(3)),'.5,.52,.55');
    const hM=restMat(cloth(),{uA:col(cA),uB:col(cB),uC:col(cC)},`
      c=uA;float o=abs(atan(p.z,abs(p.x)-.075)),oz=.62-(1.-smoothstep(.6,1.,p.y))*.25;if(o<oz)c=uB;else if(o<oz+.09)c=uC;
      float hem=p.y-.575-.02*sin(p.x*22.);if(hem<0.)c=uB;else if(hem<.012)c=uC;if(p.y>1.015)c=uB;if(vRN.y<-.8&&p.y<.57)c*=.25;
      c*=.94+.08*n3(p*70.);`,'.5,.52,.55');
    this.skinned=[[Q.skin,sM],[Q.jersey,jM],[Q.shorts,hM]].map(([g,m])=>{const o=new THREE.SkinnedMesh(g,m);o.bind(sk,new THREE.Matrix4());o.frustumCulled=false;G.add(o);return o});
    const rig=(bone,g,m)=>{const o=new THREE.Mesh(g,m);bones[bone].add(o);return o};
    bones[B.head].scale.setScalar(1.13);const base=new THREE.Color(pl.skin);
    const fM=restMat(skinM({}),{uLip:{value:base.clone().lerp(new THREE.Color(b.f?'#b8404a':'#8c3f3a'),b.f?.5:.3)},uHair:col(b.hair),uBeard:num(b.beard?1:0)},`
      c*=.97+.06*n3(p*60.);float ax=abs(p.x),fz=smoothstep(.05,.075,p.z),ml=.0668+p.x*p.x*5.6,e=ax/.031;
      c=mix(c,c*vec3(1.12,.82,.78),.45*fz*(1.-smoothstep(.006,.03,length(vec2(ax-.05,p.y-.1)))));
      float up=smoothstep(.0832-e*e*.008,.0815-e*e*.008,p.y)*step(ml,p.y),lo=smoothstep(.051+e*e*.0155,.0535+e*e*.0155,p.y)*step(p.y,ml);
      float bd=uBeard*smoothstep(.104,.09,p.y+abs(p.z-.06)*.2)*smoothstep(-.02,.012,p.z)*smoothstep(.054+ax*1.05,.044+ax*.95,p.y-step(.0,ax)*.0);
      c=mix(c,uHair*(.8+.5*n3(p*420.)),bd*.72);
      c=mix(c,uLip,max(up,lo)*fz*step(e,1.));c=mix(c,vec3(.035,.012,.012),fz*smoothstep(.0021,.0009,abs(p.y-ml))*smoothstep(1.02,.9,e));`,'.75,.5,.4');
    const head=rig(B.head,headMesh(b,pl.skin),fM);
    const hairM=new THREE.MeshStandardMaterial({color:pl.build.hair,roughness:.78});
    rig(B.head,hairMesh(b),hairM);
    const white=new THREE.MeshPhysicalMaterial({color:'#f6f3ee',roughness:.4,clearcoat:.5,envMapIntensity:.45}),iris=new THREE.MeshPhysicalMaterial({color:pl.eye||'#3c2415',roughness:.15,clearcoat:1}),blk=new THREE.MeshPhysicalMaterial({color:'#060505',roughness:.1,clearcoat:1});
    const glint=new THREE.MeshBasicMaterial({color:'#fff'});const lid=new THREE.MeshPhysicalMaterial({color:new THREE.Color(pl.skin).multiplyScalar(.82),roughness:.5});this.lids=[];
    for(const s of[1,-1]){const e=new THREE.Group();e.position.set(.0345*s,.1325,.0775);bones[B.head].add(e);
      const add=(g,m,z)=>{const o=new THREE.Mesh(g,m);o.position.z=z;e.add(o);return o};
      add(new THREE.SphereGeometry(.0175,20,14),white,0);
      const c=add(new THREE.SphereGeometry(.0112,18,12),iris,.0098);c.scale.z=.78;const k=add(new THREE.SphereGeometry(.0062,14,10),blk,.0142);k.scale.z=.66;const gl=add(new THREE.SphereGeometry(.0021,8,6),glint,.0178);gl.position.x=.0035;gl.position.y=.004;
      const l=add(new THREE.SphereGeometry(.0189,18,10,0,PI*2,0,PI*.5),lid,0);l.rotation.x=.1;this.lids.push(l);
      const bw=new THREE.Mesh(new THREE.CapsuleGeometry(b.f?.0036:.005,.03,4,8),hairM);bw.position.set(.037*s,.1655,.0935);bw.rotation.set(0,.45*s,PI/2-.16*s);bones[B.head].add(bw)}
    if(pl.band){const t=new THREE.Mesh(new THREE.TorusGeometry(.0935,.0125,10,40),new THREE.MeshStandardMaterial({color:cB,roughness:.85}));t.position.set(0,.193,-.003);t.rotation.x=PI/2-.12;t.scale.set(.93,1.08,1.7);bones[B.head].add(t)}
    const hg=handMesh(),hm=skinM({});rig(B.haL,hg,hm);
    const hr=hg.clone().scale(-1,1,1);const ix=hr.index.array.slice();for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}hr.setIndex(new THREE.BufferAttribute(ix,1));
    rig(B.haR,hr,hm);
    const sg=shoeMesh({a:pl.shoe||cC,b:cB}),shoeM=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.42,clearcoat:.35,clearcoatRoughness:.3});rig(B.ftL,sg,shoeM);rig(B.ftR,sg,shoeM);
    G.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.layers.enable(1)}});
    // rest directions and lengths for the solver
    const r=n=>bones[n].userData.r,mk=(a,b,c)=>({d1:r(b).clone().sub(r(a)).normalize(),l1:r(b).distanceTo(r(a)),d2:r(c).clone().sub(r(b)).normalize(),l2:r(c).distanceTo(r(b))});
    this.limb={armL:mk(5,6,7),armR:mk(8,9,10),legL:mk(11,12,13),legR:mk(14,15,16)};
    this.pose=newPose();this.hand={L:V(),R:V()};this.blink=Math.random()*4;
  }
  // two-bone solve in root space. par: parent quaternion, o: joint origin
  solve(L,i,par,o,tx,ty,tz,pole){
    const {l1,l2,d1,d2}=L,b=this.bones;t0.set(tx,ty,tz).sub(o);let d=t0.length();const D=clamp(d,.12,l1+l2-.004);t0.multiplyScalar(1/(d||1));
    const a=(l1*l1-l2*l2+D*D)/(2*D),h=sqrt(max(0,l1*l1-a*a));
    t1.copy(pole).addScaledVector(t0,-pole.dot(t0)).normalize();
    t2.copy(t0).multiplyScalar(a).addScaledVector(t1,h);t3.copy(t0).multiplyScalar(D).sub(t2).normalize();t2.normalize();
    qi.copy(par).invert();t4.copy(t2).applyQuaternion(qi);b[i].quaternion.setFromUnitVectors(d1,t4);
    q1.copy(par).multiply(b[i].quaternion);qi.copy(q1).invert();t4.copy(t3).applyQuaternion(qi);b[i+1].quaternion.setFromUnitVectors(d2,t4);
    q1.multiply(b[i+1].quaternion);return t0.multiplyScalar(D).add(o); // end point; q1 is the forearm or shin frame
  }
  apply(dt=0){
    const p=this.pose,b=this.bones,r=n=>b[n].userData.r;
    b[0].position.set(p[P.hx],p[P.hy],p[P.hz]);b[0].quaternion.setFromEuler(eu.set(p[P.pitch],p[P.yaw],p[P.roll],'YXZ'));
    b[1].quaternion.setFromEuler(eu.set(p[P.sp]*.45,p[P.sy]*.4,p[P.sr]*.5,'YXZ'));b[2].quaternion.setFromEuler(eu.set(p[P.sp]*.55,p[P.sy]*.6,p[P.sr]*.5,'YXZ'));
    b[3].quaternion.setFromEuler(eu.set(p[P.np]*.4,p[P.ny]*.4,0,'YXZ'));b[4].quaternion.setFromEuler(eu.set(p[P.np]*.6,p[P.ny]*.6,0,'YXZ'));
    q0.copy(b[0].quaternion); // hips frame
    for(const[s,i,L]of[[1,11,this.limb.legL],[-1,14,this.limb.legR]]){
      const f=s>0?P.lfx:P.rfx,j=hp.copy(r(i)).sub(r(0)).applyQuaternion(q0).add(b[0].position);
      const pole=V(.12*s,0,1).applyQuaternion(q0);
      this.solve(L,i,q0,j,p[f],p[f+1]+.095,p[f+2]-.012,pole);
      q2.setFromEuler(eu.set(p[s>0?P.lfp:P.rfp],p[P.yaw]*.6+.14*s,0,'YXZ'));b[i+2].quaternion.copy(qi.copy(q1).invert()).multiply(q2);
    }
    // chest frame
    q0.copy(b[0].quaternion);const c=V().copy(r(1)).sub(r(0)).applyQuaternion(q0).add(b[0].position);
    q0.multiply(b[1].quaternion);c.add(V().copy(r(2)).sub(r(1)).applyQuaternion(q0));q0.multiply(b[2].quaternion);
    for(const[s,i,L]of[[1,5,this.limb.armL],[-1,8,this.limb.armR]]){
      const f=s>0?P.lhx:P.rhx,j=hp.copy(r(i)).sub(r(2)).applyQuaternion(q0).add(c);
      const up=clamp((p[f+1]-1.5)*2,0,1),pole=V(s*(.75+.3*up),-.55+.35*up,-.75+up*.9).applyQuaternion(q0);
      const e=this.solve(L,i,q0,j,p[f],p[f+1],p[f+2],pole);(s>0?this.hand.L:this.hand.R).copy(e);
      const w=p[s>0?P.lw:P.rw];b[i+2].quaternion.setFromAxisAngle(t4.set(S2,s*S2,0),w*s*-1);
    }
    this.blink-=dt;if(this.blink<-.12)this.blink=1.5+Math.random()*4;const cl=this.blink<0?1:0;for(const l of this.lids)l.rotation.x=.1+cl*1.3;
  }
  handWorld(side,out){return this.bones[side>0?B.haL:B.haR].getWorldPosition(out)}
}

/* ---------- crowd ---------- */
export function fanGeometry(up){
  const y=.0,sh=[C(-.09,1.33,0,.09,1.33,0,.12,.12,{sz:.75}),C(0,1.25,0,0,.95,0,.14,.15,{sz:.8})],pa=[...both(.08,.92,0,.11,.08,0,.085,.06)],sk=[C(0,1.45,0,0,1.55,0,.05),C(0,1.66,0,0,1.72,.01,.1,.095)];
  const sl=up?both(.17,1.42,0,.3,1.62,.05,.055,.05):both(.18,1.4,0,.26,1.16,.05,.055,.05),ar=up?both(.3,1.62,.05,.24,1.95,.1,.04,.045):both(.26,1.16,.05,.1,1.1,.26,.038,.045),ha=[C(0,1.73,-.02,0,1.75,0,.108,.1)];
  const all=[...sh,...pa,...sk,...sl,...ar],G=mesh((x,y,z)=>field(all,x,y,z),[-.45,-.02,-.25],[.45,2.05,.4],.05);
  return paint(G,(x,y,z)=>{const d=[field([...sh,...sl],x,y,z),field(pa,x,y,z),field([...sk,...ar],x,y,z)],i=d.indexOf(min(...d));if(y>1.7&&abs(x)<.13&&(z<.035||y>1.78))return '#000000';return ['#ff0000','#00ff00','#0000ff'][i]});
}
