// The shape of the land: one height field for the whole world, carved from the road map.
import {clamp,lerp,smooth,fbm,noise2} from './util.js';
import {TOWNS,ROUTES,BIOMES,HALF} from './data.js';
import * as THREE from 'three';
export const STEP=2,N=HALF+1;
export const H=new Float32Array(N*N),D=new Float32Array(N*N),PATH=new Float32Array(N*N),TALL=new Float32Array(N*N),SEA=new Float32Array(N*N),TOWNF=new Float32Array(N*N),BIO=new Uint8Array(N*N);
export const COL=new Float32Array(N*N*3),FOG=new Float32Array(N*N*3);
export const BN=Object.keys(BIOMES);
const segD=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz));return[Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t),a[2]+(b[2]-a[2])*t];};
const ell=(x,z,cx,cz,rx,rz)=>{const u=(x-cx)/rx,v=(z-cz)/rz;return (1-Math.sqrt(u*u+v*v))*Math.min(rx,rz);};
export const VOLC=[66,352];
export const BRIDGES=[{a:[52,-128],b:[57,-175],w:3.2,y:4.6}];
export function build(){
  const riv=[[-130,-178],[-20,-152],[54,-151],[140,-166],[235,-150]];
  const segs=[];for(const r of ROUTES)for(let i=0;i<r.p.length-1;i++)segs.push([r.p[i],r.p[i+1],r.w,BN.indexOf(r.b),r.id]);
  const towns=Object.values(TOWNS).map(t=>[t.p,t.r,BN.indexOf(t.biome)]);
  const bc=BN.map(b=>{const B=BIOMES[b];return{g:new THREE.Color(B.g),g2:new THREE.Color(B.g2),f:new THREE.Color(B.fog),r:B.rise};});
  const bw=new Float32Array(BN.length);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){
    const o=i+j*N,x=i*STEP-HALF,z=j*STEP-HALF,wob=(noise2(x*.07,z*.07)-.5)*6+(noise2(x*.21+9,z*.21)-.5)*2.4;
    let d=1e9,hw=0,hs=0,pd=1e9,rb=false;bw.fill(0);
    for(const [a,b,w,bi,id] of segs){const [e,y]=segD(x,z,a,b);if(e>260)continue;const q=1/((e+1)**4);hw+=q;hs+=q*y;bw[bi]+=1/((e+6)**4);if(e-w<d){d=e-w;rb=id==='rb';}pd=Math.min(pd,e);}
    let td=1e9,plz=0;for(const [p,r,bi] of towns){const e=Math.hypot(x-p[0],z-p[1]),q=(r*r*.4)/((Math.max(0,e-r*.7)+1)**4);hw+=q;hs+=q*p[2];bw[bi]+=30/((Math.max(0,e-r*.6)+6)**4);d=Math.min(d,e-r);td=Math.min(td,e-r);plz=Math.max(plz,smooth(r*.31,r*.25,e+wob*.55));}
    d+=wob*(td<-6?0:.55);let bs=0,A1=0,A2=0,best=0;for(let k=0;k<bw.length;k++){bs+=bw[k];A1+=bw[k]*bc[k].r[0];A2+=bw[k]*bc[k].r[1];if(bw[k]>bw[best])best=k;}
    A1/=bs;A2/=bs;let h=hs/hw;const n=fbm(x*.018,z*.018,4),rid=1-Math.abs(2*fbm(x*.011+40,z*.011,4)-1);
    h+=(noise2(x*.05,z*.05)-.5)*1.1*smooth(2,14,pd)*(td<0?.25:1);
    h+=smooth(.3,7,d)*A1*(.7+.6*n)+smooth(6,60,d)*A2*(rid*rid*1.35+.1)+smooth(40,120,d)*A2*.5*rid;
    // the two mountains with caves through them, and the edge of the world
    h+=26*smooth(48,6,Math.hypot(x+84,z+62))*smooth(1,16,d);h+=40*smooth(66,8,Math.hypot(x+345,z+12))*smooth(1,16,d);
    const edge=Math.max(Math.abs(x),Math.abs(z));
    // sea, lake, river
    let s=Math.max(ell(x,z,10,252,176,106),ell(x,z,20,390,236,142),z>300&&x>-150?z-300:-99)+wob*.8;
    const lake=ell(x,z,-22,-14,38,30)+wob*.5;let land=smooth(5,-1.5,d);
    const cut=smooth(-6,12,s);SEA[o]=cut;h=lerp(h,lerp(-1.2-6*smooth(4,40,s),h,land),cut);if(cut>.5&&d<8&&d>-3)h=Math.min(h,lerp(1.7,-1.6,smooth(-3,7,d)));
    const lc=smooth(-3,8,lake);h=lerp(h,lerp(-1-2.4*smooth(2,16,lake),h,land),lc);SEA[o]=Math.max(SEA[o],lc>.9&&land<.2?.35:0);
    let rd=1e9;for(let k=0;k<4;k++)rd=Math.min(rd,segD(x,z,[...riv[k],0],[...riv[k+1],0])[0]);rd+=wob*.5;const rc=smooth(19,9,rd)*(rb||d>2?1:0);h=lerp(h,-2.6,rc);
    if(edge>HALF-26&&s<5)h+=smooth(HALF-26,HALF,edge)*30;
    const v=Math.hypot(x-VOLC[0],z-VOLC[1]),vc=smooth(46,5,v);h=Math.max(h,-6+vc*46*(.94+.12*n)-smooth(9,3,v)*9);
    H[o]=h;D[o]=v<40?Math.max(d,2.5+(40-v)*.1):d;BIO[o]=best;TOWNF[o]=smooth(2,-6,td);
    // trodden paths and plazas
    let p=smooth(3.1,1.7,pd+wob*.16);p=Math.max(p,plz);PATH[o]=p*(h>.1?1:0);
    const tn=noise2(x*.085+3,z*.085+7)*.7+noise2(x*.2,z*.2)*.3;TALL[o]=smooth(.5,.58,tn)*smooth(-.4,-1.6,d)*smooth(4,5.4,pd)*(td>1?1:0)*(h>.9?1:0);
    let cr=0,cg=0,cb=0,fr=0,fg=0,fb=0;const mx=smooth(.35,.65,fbm(x*.03+5,z*.03,3));for(let k=0;k<bw.length;k++){const q=bw[k]/bs,B=bc[k];if(q<.002)continue;cr+=q*lerp(B.g.r,B.g2.r,mx);cg+=q*lerp(B.g.g,B.g2.g,mx);cb+=q*lerp(B.g.b,B.g2.b,mx);fr+=q*B.f.r;fg+=q*B.f.g;fb+=q*B.f.b;}
    COL[o*3]=cr;COL[o*3+1]=cg;COL[o*3+2]=cb;FOG[o*3]=fr;FOG[o*3+1]=fg;FOG[o*3+2]=fb;
  }
}
const samp=(A,x,z)=>{const u=clamp((x+HALF)/STEP,0,N-1.001),v=clamp((z+HALF)/STEP,0,N-1.001),i=u|0,j=v|0,a=u-i,b=v-j,o=i+j*N;return (A[o]*(1-a)+A[o+1]*a)*(1-b)+(A[o+N]*(1-a)+A[o+N+1]*a)*b;};
export const terrainY=(x,z)=>samp(H,x,z),edgeD=(x,z)=>samp(D,x,z),tallAt=(x,z)=>samp(TALL,x,z),seaAt=(x,z)=>samp(SEA,x,z),pathAt=(x,z)=>samp(PATH,x,z),townAt=(x,z)=>samp(TOWNF,x,z);
export const biomeAt=(x,z)=>BN[BIO[clamp(Math.round((x+HALF)/STEP),0,N-1)+N*clamp(Math.round((z+HALF)/STEP),0,N-1)]];
export function fogAt(x,z,c){const o=3*(clamp(Math.round((x+HALF)/STEP),0,N-1)+N*clamp(Math.round((z+HALF)/STEP),0,N-1));return c.setRGB(FOG[o],FOG[o+1],FOG[o+2]);}
export function bridgeY(x,z){for(const b of BRIDGES){const [d]=segD(x,z,[...b.a,0],[...b.b,0]);const dx=b.b[0]-b.a[0],dz=b.b[1]-b.a[1],t=((x-b.a[0])*dx+(z-b.a[1])*dz)/(dx*dx+dz*dz);if(d<b.w&&t>-.02&&t<1.02)return b.y+Math.sin(clamp(t)*Math.PI)*.9;}return null;}
export function groundY(x,z){const b=bridgeY(x,z),h=terrainY(x,z);return b!==null&&b>h-1.2?b:h;}
// a place on a road: t is 0 to 1 along it, s metres to its side
export function onRoute(id,t,s=0){const p=ROUTES.find(r=>r.id===id).p;let L=[],T=0;for(let i=0;i<p.length-1;i++){const l=Math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]);L.push(l);T+=l;}let u=t*T;
  for(let i=0;i<L.length;i++){if(u<=L[i]||i===L.length-1){const k=u/L[i],a=p[i],b=p[i+1],dx=(b[0]-a[0])/L[i],dz=(b[1]-a[1])/L[i];return{x:a[0]+dx*u-dz*s,z:a[1]+dz*u+dx*s,dx,dz};}u-=L[i];}}
export function routeAt(x,z){let b=null,m=1e9;for(const r of ROUTES)for(let i=0;i<r.p.length-1;i++){const e=segD(x,z,r.p[i],r.p[i+1])[0]-r.w;if(e<m){m=e;b=r;}}
  for(const k in TOWNS){const t=TOWNS[k],e=Math.hypot(x-t.p[0],z-t.p[1])-t.r;if(e<-3||(e<m&&e<0))return{town:k};}if(m>6&&seaAt(x,z)>.5)return{id:'sea'};return b;}
