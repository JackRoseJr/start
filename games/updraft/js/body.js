// Players use the CC0 MakeHuman body, shaped per player by tools/build_bodies.py and stored in bodies.json.
// Hair and shoes are sculpted here from smooth distance fields.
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
const NAMES=['hips','spine','chest','neck','head','ua','fa','ha','ua','fa','ha','th','sh','ft','th','sh','ft','cl','cl'];
const PAR=[-1,0,1,2,3,17,5,6,18,8,9,0,11,12,0,14,15,2,2],SIDE=[1,1,1,1,1,1,1,1,-1,-1,-1,1,1,1,-1,-1,-1,1,-1];
export const B={hips:0,spine:1,chest:2,neck:3,head:4,uaL:5,faL:6,haL:7,uaR:8,faR:9,haR:10,thL:11,shL:12,ftL:13,thR:14,shR:15,ftR:16,clL:17,clR:18};
/* ---------- body data ---------- */
let D=null;
async function un(b){const r=atob(b),u=new Uint8Array(r.length);for(let i=0;i<u.length;i++)u[i]=r.charCodeAt(i);return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())}
async function unpack(b){const u=await un(b),n=u.length/2,o=new Int16Array(n);for(let i=0;i<n;i++)o[i]=u[i]|u[n+i]<<8;const v=n/3;for(let k=0;k<3;k++)for(let i=1;i<v;i++)o[k*v+i]+=o[k*v+i-1];return o}
export async function loadBodies(){
  const L=await(await fetch(new URL('./bodies.json',import.meta.url))).json(),s=L[0],N=s.n[0]+s.n[1]+s.n[2],mean=await unpack(s.mean),i16=new Int16Array((await un(s.idx)).buffer),ix=new Uint16Array(i16.length);let a=0;for(let i=0;i<i16.length;i++){a=(a+i16[i])&65535;ix[i]=a}
  const si=await un(s.si),sw=await un(s.sw),mk=await un(s.mask),rg=new Uint16Array((await un(s.reg)).buffer);
  const aos=(u,C)=>{const o=new C(N*4);for(let i=0;i<N;i++)for(let k=0;k<4;k++)o[i*4+k]=u[k*N+i];return o},S=aos(si,Uint16Array),K=aos(sw,Uint8Array),M=aos(mk,Uint8Array);
  D={who:{},fans:[]};let v0=0,t0=0;const parts=s.n.map((n,k)=>{const r={v0,n,ix:ix.slice(t0,t0+s.tris[k])};v0+=n;t0+=s.tris[k];return r});
  for(const p of L.slice(1)){if(p.id==='fans'){for(const f of p.m){const q=new Int16Array((await un(f.p)).buffer),c=await un(f.c),g=new THREE.BufferGeometry(),pos=new Float32Array(q.length),col=new Float32Array(q.length);for(let i=0;i<q.length;i++)pos[i]=q[i]/32767*1.5+(i%3===1?1:0);c.forEach((k,i)=>{if(k<3)col[i*3+k]=1});
      g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(new THREE.BufferAttribute(new Uint16Array((await un(f.i)).buffer),1));g.computeVertexNormals();D.fans.push(g)}continue}
    const d=await unpack(p.p);const G=parts.map(({v0,n,ix})=>{const pos=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++){const j=k*N+v0+i;pos[i*3+k]=(d[j]+mean[j])/32767*1.1+(k===1?1:0)}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setIndex(new THREE.BufferAttribute(ix,1));g.computeVertexNormals();
      g.setAttribute('skinIndex',new THREE.BufferAttribute(S.subarray(v0*4,(v0+n)*4),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(K.subarray(v0*4,(v0+n)*4),4,true));g.setAttribute('aMask',new THREE.BufferAttribute(M.subarray(v0*4,(v0+n)*4),4,true));
      const r=new Float32Array(n);for(let i=0;i<n;i++)r[i]=rg[v0+i]/2500;g.setAttribute('aReg',new THREE.BufferAttribute(r,1));return g});
    D.who[p.id]={...p,p:null,G}}
}
export const fanBodies=()=>D.fans.map(g=>g.clone());
const cache={};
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
    let d=field(H.P,x,y,z)+H.n*.62*(sin(x*H.f+1.9*sin(y*H.f*.63+z*41.))*sin(y*H.f*1.1+1.7*sin(z*H.f*.57+x*37.))*sin(z*H.f*.93+1.6*sin(x*H.f*.71))+.5*sin(x*H.f*2.1+z*60.)*sin(y*H.f*1.9-x*50.)*sin(z*H.f*2.2));
    if(H.top)d=max(d,y-H.top);
    const line=H.cut+clamp((z-.01)*.95,-.055,.075)-(abs(x)>.07&&z>0?.02:0); // hairline: high in front, low at the nape
    const cut=line-y;
    if(!H.low)return max(d,cut);
    const front=max(cut,0-(-.02-z)*3);return max(d,min(cut,max(z-.03,-.2)))};
  return mesh(hx,[-.2,-.07,-.24],[.2,.37,.18],.0078);
}
function skullFit(w){const[wd,top,bk,fr]=w.skull,e=w.eye[1],sy=(top+.004-e)/(.257-.1325),sz=(fr-bk+.012)/.205;return new THREE.Matrix4().compose(new THREE.Vector3(0,e-.1325*sy,bk-.005+.112*sz),new THREE.Quaternion(),new THREE.Vector3(wd/.0815,sy,sz))}

/* ---------- materials ---------- */
function body(M,f){ // baked shading and region data on top of the painted materials
  const o=M.onBeforeCompile;M.onBeforeCompile=s=>{o(s);s.vertexShader=s.vertexShader.replace('#include <common>','attribute vec4 aMask;attribute float aReg;varying vec4 vM;varying float vG;\n#include <common>').replace('#include <begin_vertex>','#include <begin_vertex>\nvM=aMask;vG=aReg;');
    s.fragmentShader='varying vec4 vM;varying float vG;\n'+s.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>\n{float ao=${f?'vM.z':'vM.w'};vec3 k=mix(vec3(ao),pow(vec3(ao),vec3(.72,1.05,1.12)),.8);reflectedLight.indirectDiffuse*=k;reflectedLight.directDiffuse*=mix(vec3(1.),k,.45);reflectedLight.indirectSpecular*=ao*ao;reflectedLight.directSpecular*=mix(1.,ao,.7);}`)};
  const key=M.customProgramCacheKey();M.customProgramCacheKey=()=>key+'b'+f;return M}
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
const m4=new THREE.Matrix4(),fx=V(),qc=new THREE.Quaternion(),frame=(d,n,q)=>q.setFromRotationMatrix(m4.makeBasis(d,n,fx.copy(d).cross(n)));
const t0=V(),t1=V(),t2=V(),t3=V(),t4=V(),hp=V();

export class Rig{
  constructor(pl,team){
    this.pl=pl;const b={f:0,...pl.build},Q=D.who[pl.first],J=this.J=Q.J;this.scale=pl.h/1.97;
    const G=this.group=new THREE.Group(),bones=this.bones=NAMES.map((n,i)=>{const o=new THREE.Bone(),j=J[n];o.userData.r=V(j[0]*SIDE[i],j[1],j[2]);return o});
    bones.forEach((o,i)=>{const p=PAR[i];o.position.copy(o.userData.r);if(p>=0){o.position.sub(bones[p].userData.r);bones[p].add(o)}});
    G.add(bones[0]);G.updateMatrixWorld(true);const sk=new THREE.Skeleton(bones);G.scale.setScalar(this.scale);
    const cA=team.a,cB=team.b,cC=team.c,base=new THREE.Color(pl.skin),v3=(x,y,z)=>({value:new THREE.Color().setRGB(x,y,z)}); // colours double as plain vec3 uniforms
    const E=[Q.eye[0],J.head[1]+Q.eye[1],J.head[2]+Q.eye[2]],LP=[J.head[1]+Q.lip[0],J.head[2]+Q.lip[1],Q.lip[2]];
    const skinM=()=>new THREE.MeshPhysicalMaterial({color:pl.skin,roughness:.5,clearcoat:.16,clearcoatRoughness:.46,envMapIntensity:.7});
    const sM=body(restMat(skinM(),{uA:col(cA),uB:col(cB),uSleeve:num(pl.sleeve||0),uPad:num(pl.pad||0),uEye:v3(...E),uER:num(Q.eye[3]),uLP:v3(...LP),uLip:{value:base.clone().lerp(new THREE.Color(b.f?'#a83c48':'#8c4540'),b.f?.42:.3).multiplyScalar(.92)},uHair:col(b.hair),uBeard:num(b.beard?1:0),uFade:num(b.style==='fade'||b.style==='flat'?1:0),uFem:num(b.f?1:0),uHd:num(J.head[1])},`
      float s=p.x>0.?1.:-1.,ax=abs(p.x);c*=.93+.1*n3(p*34.)+.05*n3(p*190.);
      if(p.y>uHd-.12){
        c=mix(c,c*vec3(1.13,.84,.8),.5*smoothstep(.034,.008,length(vec3(ax-uEye.x-.012,p.y-uEye.y+.034,(p.z-uLP.y)*.5))));
        float bn=n3(vec3(p.x*430.,p.y*260.,p.z*430.));
        float be=ax-uEye.x,arch=uEye.y+.0225+.17*be-7.*max(be-.008,0.)*max(be-.008,0.)+uFem*.0015,th=(uFem>.5?.0031:.0046)*smoothstep(-.027,-.012,be)*smoothstep(.031,.006,be);
        float br=smoothstep(th+.0016,th-.001,abs(p.y-arch))*step(.001,th)*step(uEye.z-.03,p.z);c=mix(c,uHair*.7,br*(.62+.38*bn));
        float ed=length(vec3(ax-uEye.x,p.y-uEye.y,p.z-uEye.z))/uER;c=mix(c,vec3(.03,.018,.015),smoothstep(1.2,1.06,ed)*(.55+.4*step(uEye.y,p.y)));
        c=mix(c,uLip,vM.x*.85);c=mix(c,uLip*.25,vM.x*smoothstep(.0022,.0004,abs(p.y-uLP.x-.0006-ax*ax*2.))*step(ax,uLP.z));
        float jaw=smoothstep(uLP.x+.004+max(ax-.03,0.)*1.5,uLP.x-.006+max(ax-.03,0.)*1.5,p.y)*smoothstep(uLP.x-.105,uLP.x-.06,p.y)*smoothstep(uLP.y-.12,uLP.y-.085,p.z);
        float mo=smoothstep(uLP.x+.021,uLP.x+.017,p.y)*smoothstep(uLP.x+.004,uLP.x+.009,p.y)*smoothstep(.036,.028,ax);
        c=mix(c,uHair*(.7+.5*bn),max(jaw,mo)*(1.-vM.x)*(uBeard*.82+(1.-uBeard)*(1.-uFem)*.1));
        float sc=smoothstep(.3,.72,vM.y+(bn-.5)*.22);sc*=mix(1.,smoothstep(uEye.y-.05,uEye.y+.055,p.y)*.75+.25,uFade);c=mix(c,uHair*(.75+.45*bn),sc);
      }else if(vG<9.){float t=vG;
        if(uSleeve*s>.5&&t>.45&&t<1.93)c=(t<.52||t>1.88?uB:uA)*(.9+.12*n3(p*300.));
        if(uSleeve*s<-.5&&t>1.78&&t<1.96)c=uB;if(abs(uSleeve)>1.5&&t>1.78&&t<1.96)c=uB;
      }else{float t=vG;if(uPad*s>.5&&t>10.86&&t<11.16)c=(t<10.89||t>11.13?uB:uA)*(.85+.15*n3(p*260.));
        if(t>11.56){c=vec3(.9,.9,.88)*(.9+.1*sin(p.x*620.)*sin(p.z*620.));if(t>11.6&&t<11.64)c=uA;if(t>11.66&&t<11.68)c=uB;}}`,'.62,.42,.34'),b.f);
    const cloth=()=>new THREE.MeshPhysicalMaterial({color:'#fff',roughness:.74,sheen:.6,sheenRoughness:.5,sheenColor:new THREE.Color(cC),envMapIntensity:.75,side:THREE.DoubleSide});
    const U=[J.ua[0],J.ua[1],J.neck[1]],cuts=`float nr=length(vec2(p.x/.083,(p.y-uU.z-.035)/(p.z>.0?.15:.075))),ar=length(vec2((abs(p.x)-uU.x-.034)/.066,(p.y-uU.y+.035)/.145));
      if(p.y>uU.z+.035&&abs(p.x)<.083)discard;if(nr<1.||ar<1.||(abs(p.x)>uU.x+.034&&p.y>uU.y-.12))discard;`;
    const jM=body(restMat(cloth(),{uA:col(cA),uB:col(cB),uC:col(cC),uU:v3(...U),uT:num(J.th[1]),tN:{value:decal(pl,team)}},`${cuts}
      float h=p.y-uT+.03-.006*sin(atan(p.z,p.x)*3.);if(h<0.)discard;c=uA;float an=abs(atan(p.z*1.2+.012,abs(p.x)));if(p.y<uU.y-.16){if(an<.42)c=uB;else if(an<.5)c=uC;}
      float gst=h-.085-.04*sin(p.x*13.+1.2);if(abs(gst)<.012)c=uC;if(abs(gst-.032)<.0065)c=uB;if(h<.02)c=uB;
      if(nr<(p.z>0.?1.12:1.2)||ar<1.13)c=uC;
      bool fr2=p.z>0.;vec2 u=vec2((fr2?p.x:-p.x)/.35+.5,(p.y-uU.y+.45)/.39);
      if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.&&an>.5){float a=texture2D(tN,vec2(u.x*.5+(fr2?0.:.5),u.y)).a;c=mix(c,uC,a);}
      c*=.94+.08*n3(p*70.);if(!gl_FrontFacing)c*=.35;`,'.5,.52,.55'),b.f);
    const hM=body(restMat(cloth(),{uA:col(cA),uB:col(cB),uC:col(cC),uT:num(J.th[1]),uK:num(J.sh[1]),uX:num((J.th[0]+J.sh[0])/2)},`
      float hem=p.y-uK-.085-.01*sin(p.x*22.);if(hem<0.)discard;c=uA;float o=abs(atan(p.z-.015,abs(p.x)-uX+.02)),oz=.62-(1.-smoothstep(uK+.1,uT+.05,p.y))*.2;if(o<oz)c=uB;else if(o<oz+.09)c=uC;
      if(hem<.02)c=uB;else if(hem<.031)c=uC;c*=.94+.08*n3(p*70.);if(!gl_FrontFacing)c*=.3;`,'.5,.52,.55'),b.f);
    this.skinned=[sM,jM,hM].map((m,i)=>{const o=new THREE.SkinnedMesh(Q.G[i],m);o.bind(sk,new THREE.Matrix4());o.frustumCulled=false;G.add(o);return o});
    const rig=(bone,g,m)=>{const o=new THREE.Mesh(g,m);bones[bone].add(o);return o},fit=skullFit(Q);
    const hairM=new THREE.MeshStandardMaterial({color:b.hair,roughness:.8});if(b.style!=='fade')rig(B.head,hairMesh(b).applyMatrix4(fit),hairM);
    const white=new THREE.MeshPhysicalMaterial({color:'#e9e4dc',roughness:.35,clearcoat:.7,envMapIntensity:.4}),iris=new THREE.MeshPhysicalMaterial({color:pl.eye||'#3c2415',roughness:.15,clearcoat:1}),blk=new THREE.MeshPhysicalMaterial({color:'#060505',roughness:.1,clearcoat:1});
    const glint=new THREE.MeshBasicMaterial({color:'#fff'}),lid=new THREE.MeshPhysicalMaterial({color:base.clone().multiplyScalar(.8),roughness:.55});this.lids=[];
    for(const s of[1,-1]){const e=new THREE.Group();e.position.set(Q.eye[0]*s,Q.eye[1],Q.eye[2]);e.scale.setScalar(Q.eye[3]/.0175);bones[B.head].add(e);
      const add=(g,m,z)=>{const o=new THREE.Mesh(g,m);o.position.z=z;e.add(o);return o};
      add(new THREE.SphereGeometry(.0171,22,16),white,0);
      const c=add(new THREE.SphereGeometry(.0089,20,14),iris,.0116);c.scale.z=.68;const k=add(new THREE.SphereGeometry(.0044,14,10),blk,.0152);k.scale.z=.6;const gl=add(new THREE.SphereGeometry(.0014,8,6),glint,.0175);gl.position.x=.003;gl.position.y=.0035;
      const l=add(new THREE.SphereGeometry(.0181,18,10,0,PI*2,0,PI*.5),lid,0);l.rotation.x=-.25;this.lids.push(l)}
    if(pl.band){const t=new THREE.TorusGeometry(.0885,.0062,10,48);t.scale(.93,1.08,3.1).rotateX(PI/2-.12).translate(0,.197,-.003);rig(B.head,t.applyMatrix4(fit),new THREE.MeshStandardMaterial({color:cB,roughness:.85}))}
    const sg=shoeMesh({a:pl.shoe||cC,b:cB}).translate(0,.095-J.ft[1],-.018),shoeM=new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.42,clearcoat:.35,clearcoatRoughness:.3});sg.scale(1.04,1,1);rig(B.ftL,sg,shoeM);rig(B.ftR,sg,shoeM);
    G.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.layers.enable(1)}});
    // rest directions, hinge axes and lengths for the solver
    const r=n=>bones[n].userData.r,mk=(a,b,c)=>{const d1=r(b).clone().sub(r(a)).normalize(),d2=r(c).clone().sub(r(b)).normalize(),n=d1.clone().cross(d2).normalize();return{l1:r(b).distanceTo(r(a)),l2:r(c).distanceTo(r(b)),q1:frame(d1,n,new THREE.Quaternion()).invert(),q2:frame(d2,n,new THREE.Quaternion()).invert()}};
    this.limb={armL:mk(5,6,7),armR:mk(8,9,10),legL:mk(11,12,13),legR:mk(14,15,16)};
    this.dy=this.limb.legL.l1+this.limb.legL.l2+.095+.045-.975;this.palm=V(...Q.palm);
    this.pose=newPose();this.hand={L:V(),R:V()};this.blink=Math.random()*4;
  }
  // two-bone solve in root space. par: parent quaternion, o: joint origin. Hinges stay anatomical.
  solve(L,i,par,o,tx,ty,tz,pole){
    const {l1,l2}=L,b=this.bones;t0.set(tx,ty,tz).sub(o);let d=t0.length();const D=clamp(d,.14,(l1+l2)*.996);t0.multiplyScalar(1/(d||1));
    const a=(l1*l1-l2*l2+D*D)/(2*D),h=sqrt(max(0,l1*l1-a*a));
    t1.copy(pole).addScaledVector(t0,-pole.dot(t0)).normalize();t4.copy(t1).cross(t0).normalize();
    t2.copy(t0).multiplyScalar(a).addScaledVector(t1,h);t3.copy(t0).multiplyScalar(D).sub(t2).normalize();t2.normalize();
    frame(t2,t4,q1).multiply(L.q1);qi.copy(par).invert();b[i].quaternion.copy(qi).multiply(q1);
    qi.copy(q1).invert();frame(t3,t4,q1).multiply(L.q2);b[i+1].quaternion.copy(qi).multiply(q1);
    return t0.multiplyScalar(D).add(o); // end point; q1 is the forearm or shin frame
  }
  apply(dt=0){
    const p=this.pose,b=this.bones,r=n=>b[n].userData.r;
    b[0].position.set(p[P.hx],p[P.hy]+this.dy,p[P.hz]);b[0].quaternion.setFromEuler(eu.set(p[P.pitch],p[P.yaw],p[P.roll],'YXZ'));
    b[1].quaternion.setFromEuler(eu.set(p[P.sp]*.45,p[P.sy]*.4,p[P.sr]*.5,'YXZ'));b[2].quaternion.setFromEuler(eu.set(p[P.sp]*.55,p[P.sy]*.6,p[P.sr]*.5,'YXZ'));
    b[3].quaternion.setFromEuler(eu.set(p[P.np]*.5,p[P.ny]*.45,0,'YXZ'));b[4].quaternion.setFromEuler(eu.set(p[P.np]*.5,p[P.ny]*.55,0,'YXZ'));
    q0.copy(b[0].quaternion); // hips frame
    for(const[s,i,L]of[[1,11,this.limb.legL],[-1,14,this.limb.legR]]){
      const f=s>0?P.lfx:P.rfx,j=hp.copy(r(i)).sub(r(0)).applyQuaternion(q0).add(b[0].position);
      const pole=V(.14*s,0,1).applyQuaternion(q0);
      this.solve(L,i,q0,j,p[f],p[f+1]+r(13).y,p[f+2]-.012,pole);
      q2.setFromEuler(eu.set(p[s>0?P.lfp:P.rfp],p[P.yaw]*.6+.16*s,0,'YXZ'));b[i+2].quaternion.copy(qi.copy(q1).invert()).multiply(q2);
    }
    // chest frame, then collarbones that rise with the arms
    q0.copy(b[0].quaternion);const c=V().copy(r(1)).sub(r(0)).applyQuaternion(q0).add(b[0].position);
    q0.multiply(b[1].quaternion);c.add(V().copy(r(2)).sub(r(1)).applyQuaternion(q0));q0.multiply(b[2].quaternion);
    for(const[s,i,k,L]of[[1,5,17,this.limb.armL],[-1,8,18,this.limb.armR]]){
      const f=s>0?P.lhx:P.rhx,up=clamp((p[f+1]-1.35)*1.4,0,1),fw=clamp(p[f+2]-.15,0,.5);
      b[k].quaternion.setFromEuler(eu.set(0,-s*fw*.5,s*up*.44,'YXZ'));
      const j=hp.copy(r(k)).sub(r(2)).applyQuaternion(q0).add(c);qc.copy(q0).multiply(b[k].quaternion);j.add(t2.copy(r(i)).sub(r(k)).applyQuaternion(qc));
      const u2=clamp((p[f+1]-1.5)*2,0,1),pole=V(s*(.75+.3*u2),-.55+.35*u2,-.75+u2*.9).applyQuaternion(q0);
      const e=this.solve(L,i,qc,j,p[f],p[f+1],p[f+2],pole);(s>0?this.hand.L:this.hand.R).copy(e);
      const w=p[s>0?P.lw:P.rw],m=this.palm;b[i+2].quaternion.setFromAxisAngle(t4.set(m.x,s*m.y,s*m.z),w*.8);
    }
    this.blink-=dt;if(this.blink<-.12)this.blink=1.5+Math.random()*4;const cl=this.blink<0?1:0;for(const l of this.lids)l.rotation.x=-.25+cl*1.6;
  }
  handWorld(side,out){return this.bones[side>0?B.haL:B.haR].getWorldPosition(out)}
}

