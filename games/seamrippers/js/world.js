// Level builder: visual geometry merged per material, collision triangles in a grid, grindable rails.
import * as THREE from 'three';
import { tileOf } from './tex.js';
const V=THREE.Vector3, CELL=4;
const col=new THREE.Color();
export const v3=(x=0,y=0,z=0)=>new V(x,y,z);

class Buf{ constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[];} }

export class World{
  constructor(){ this.bufs={}; this.tp=[]; this.tn=[]; this.ts=[]; this.grid=new Map(); this.rails=[]; this.rgrid=new Map(); this.stamp=[]; this.sn=0;
    this.M=new THREE.Matrix4(); this.pieces=[]; this.cur=-1; this.gaps=[]; this.items=[]; this.movers=[]; this.lights=[]; this.spawns=[]; this.glow=[]; this.kill=-12; this.surf=0; this.keys=[]; this.extra=[]; this.cams=[]; }
  // --- transforms
  at(x,y,z,ry,fn){ const s=this.M; this.M=s.clone().multiply(new THREE.Matrix4().makeRotationY(ry||0).setPosition(x,y,z)); fn(); this.M=s; }
  P(x,y,z){ return new V(x,y,z).applyMatrix4(this.M); }
  D(x,y,z){ return new V(x,y,z).transformDirection(this.M); }
  buf(m){ return this.bufs[m]||(this.bufs[m]=new Buf()); }
  piece(name,fn){ const old=this.cur; this.cur=this.pieces.length; this.pieces.push({name,parts:[],owner:-1,best:0}); const marks={}; for(const k in this.bufs)marks[k]=this.bufs[k].c.length;
    fn(); const pc=this.pieces[this.cur]; for(const k in this.bufs){const a=marks[k]||0,b=this.bufs[k].c.length; if(b>a)pc.parts.push([k,a,b]);} this.cur=old; return pc; }
  // --- low level: polygon (convex) with per vertex normal
  poly(pts,nrm,o={}){ // pts: world space V[], nrm: V or V[]
    const m=o.m||'oak', b=this.buf(m), t=tileOf(m), base=b.p.length/3; col.set(o.c===undefined?0xffffff:o.c);
    const n0=Array.isArray(nrm)?nrm[0]:nrm; const ax=Math.abs(n0.x),ay=Math.abs(n0.y),az=Math.abs(n0.z);
    for(let k=0;k<pts.length;k++){ const q=pts[k],n=Array.isArray(nrm)?nrm[k]:nrm; b.p.push(q.x,q.y,q.z); b.n.push(n.x,n.y,n.z); b.c.push(col.r,col.g,col.b);
      let u,v; if(o.uv){u=o.uv[k][0]/t;v=o.uv[k][1]/t;} else if(ay>=ax&&ay>=az){u=q.x/t;v=q.z/t;} else if(ax>=az){u=q.z/t;v=q.y/t;} else {u=q.x/t;v=q.y/t;}
      if(o.rot){const w=u;u=v;v=w;} b.u.push(u,v); }
    // winding from geometric normal vs n0
    const g=new V().subVectors(pts[1],pts[0]).cross(new V().subVectors(pts[2],pts[0])); const flip=g.dot(n0)<0;
    for(let k=1;k<pts.length-1;k++){ if(flip)b.i.push(base,base+k+1,base+k);else b.i.push(base,base+k,base+k+1); }
    if(o.solid!==false)this.cpoly(pts,nrm,o.s); }
  cpoly(pts,nrm,s){ for(let k=1;k<pts.length-1;k++){ const N=Array.isArray(nrm)?nrm:null; this.tri(pts[0],pts[k],pts[k+1],N?N[0]:nrm,N?N[k]:nrm,N?N[k+1]:nrm,s); } }
  tri(a,b,c,na,nb,nc,s){ const g=new V().subVectors(b,a).cross(new V().subVectors(c,a)); if(g.lengthSq()<1e-9)return; if(g.dot(na)+g.dot(nb)+g.dot(nc)<0){let t=b;b=c;c=t;t=nb;nb=nc;nc=t;}
    const id=this.ts.length; this.tp.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z); this.tn.push(na.x,na.y,na.z,nb.x,nb.y,nb.z,nc.x,nc.y,nc.z); this.ts.push({s:s||this.surf,pc:this.cur}); this.stamp.push(0);
    const x0=Math.floor(Math.min(a.x,b.x,c.x)/CELL),x1=Math.floor(Math.max(a.x,b.x,c.x)/CELL),z0=Math.floor(Math.min(a.z,b.z,c.z)/CELL),z1=Math.floor(Math.max(a.z,b.z,c.z)/CELL);
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const k=x*4096+z;let l=this.grid.get(k);if(!l)this.grid.set(k,l=[]);l.push(id);} }
  // ray o + d*t, t in (0,max). d must be unit. Back faces are ignored.
  ray(ox,oy,oz,dx,dy,dz,max,out){ const S=++this.sn,tp=this.tp; let best=max,id=-1,bu=0,bv=0; const ex=ox+dx*max,ez=oz+dz*max;
    const x0=Math.floor(Math.min(ox,ex)/CELL),x1=Math.floor(Math.max(ox,ex)/CELL),z0=Math.floor(Math.min(oz,ez)/CELL),z1=Math.floor(Math.max(oz,ez)/CELL);
    for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){ const l=this.grid.get(x*4096+z); if(!l)continue; for(let q=0;q<l.length;q++){ const t=l[q]; if(this.stamp[t]===S)continue; this.stamp[t]=S; const i=t*9;
      const ax=tp[i],ay=tp[i+1],az=tp[i+2],e1x=tp[i+3]-ax,e1y=tp[i+4]-ay,e1z=tp[i+5]-az,e2x=tp[i+6]-ax,e2y=tp[i+7]-ay,e2z=tp[i+8]-az;
      const px=dy*e2z-dz*e2y,py=dz*e2x-dx*e2z,pz=dx*e2y-dy*e2x,det=e1x*px+e1y*py+e1z*pz; if(det<1e-7)continue; const inv=1/det;
      const tx=ox-ax,ty=oy-ay,tz=oz-az; const u=(tx*px+ty*py+tz*pz)*inv; if(u<-1e-4||u>1.0001)continue; const qx=ty*e1z-tz*e1y,qy=tz*e1x-tx*e1z,qz=tx*e1y-ty*e1x; const v=(dx*qx+dy*qy+dz*qz)*inv; if(v<-1e-4||u+v>1.0001)continue;
      const tt=(e2x*qx+e2y*qy+e2z*qz)*inv; if(tt>0&&tt<best){best=tt;id=t;bu=u;bv=v;} } }
    if(id<0)return null; const n=this.tn,i=id*9,w=1-bu-bv; out=out||{n:new V(),p:new V()}; out.t=best; out.id=id; out.s=this.ts[id].s; out.pc=this.ts[id].pc;
    out.n.set(n[i]*w+n[i+3]*bu+n[i+6]*bv,n[i+1]*w+n[i+4]*bu+n[i+7]*bv,n[i+2]*w+n[i+5]*bu+n[i+8]*bv).normalize(); out.p.set(ox+dx*best,oy+dy*best,oz+dz*best); return out; }
  // --- rails (local points). o.inn: interior direction for coping
  rail(pts,o={}){ const w=pts.map(p=>this.P(p[0],p[1],p[2])); this.railW(w,o,o.inn?this.D(...o.inn):null);
    if(o.tube!==false)this.tube(pts,o.r||.07,{m:o.m||'steel',c:o.c});
    if(o.posts!==false&&o.tube!==false){ const y0=o.base===undefined?0:o.base; for(let i=0;i<w.length;i++){const p=pts[i]; if(p[1]>y0+.15)this.tube([[p[0],y0,p[2]],[p[0],p[1],p[2]]],(o.r||.07)*.8,{m:o.m||'steel',c:o.c});} } }
  railW(w,o,inn){ const seg=[]; let L=0; for(let i=0;i<w.length-1;i++){const d=new V().subVectors(w[i+1],w[i]);const l=d.length(); if(l<1e-4)continue; seg.push({a:w[i],d:d.multiplyScalar(1/l),l,s:L});L+=l;}
    const r={seg,L,loop:!!o.loop,name:o.name,k:o.kind||'metal',inn,inns:o.inns,pc:this.cur,id:this.rails.length,tag:o.tag}; this.rails.push(r);
    seg.forEach((s,j)=>{ const b={x:s.a.x+s.d.x*s.l,z:s.a.z+s.d.z*s.l}; const x0=Math.floor((Math.min(s.a.x,b.x)-1)/CELL),x1=Math.floor((Math.max(s.a.x,b.x)+1)/CELL),z0=Math.floor((Math.min(s.a.z,b.z)-1)/CELL),z1=Math.floor((Math.max(s.a.z,b.z)+1)/CELL);
      for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const k=x*4096+z;let l=this.rgrid.get(k);if(!l)this.rgrid.set(k,l=[]);l.push([r,j]);} }); return r; }
  nearRail(p,maxd){ const l=this.rgrid.get(Math.floor(p.x/CELL)*4096+Math.floor(p.z/CELL)); if(!l)return null; let best=maxd,res=null;
    for(const [r,j] of l){ const s=r.seg[j]; const t=Math.max(0,Math.min(s.l,(p.x-s.a.x)*s.d.x+(p.y-s.a.y)*s.d.y+(p.z-s.a.z)*s.d.z)); const x=s.a.x+s.d.x*t,y=s.a.y+s.d.y*t,z=s.a.z+s.d.z*t; const dy=p.y-y; if(dy<-.75||dy>1.0)continue;
      const d=Math.hypot(p.x-x,(p.y-y)*.6,p.z-z); if(d<best){best=d;res={r,j,s:s.s+t,d};} } return res; }
  // --- shapes
  tube(pts,r,o={}){ const m=o.m||'steel',N=o.n||10; for(let i=0;i<pts.length-1;i++){ const a=this.P(...pts[i]),b=this.P(...pts[i+1]); const d=new V().subVectors(b,a).normalize(); const s=Math.abs(d.y)>.9?new V(1,0,0):new V(0,1,0); const u=new V().crossVectors(d,s).normalize(),w=new V().crossVectors(d,u); const L=a.distanceTo(b); let prev=null;
      const rr=Array.isArray(r)?r:[r,r]; for(let k=0;k<=N;k++){const t=k/N*Math.PI*2,n=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(w,Math.sin(t)); const A=a.clone().addScaledVector(n,rr[0]),B=b.clone().addScaledVector(n,rr[1]); const cur={A,B,n,u:t*rr[0]}; if(prev)this.poly([prev.A,A,B,prev.B],[prev.n,n,n,prev.n],{m,c:o.c,solid:false,uv:[[prev.u,0],[cur.u,0],[cur.u,L],[prev.u,L]]}); prev=cur;}
      if(o.caps!==false){ for(const [q,e] of [[pts[i],i===0?r:r],[pts[i+1],r]])if(!Array.isArray(e))this.ell(q[0],q[1],q[2],e,e,e,{m,c:o.c,n:8}); } } }
  ell(x,y,z,rx,ry,rz,o={}){ const N=o.n||20,K=Math.max(5,N>>1); const top=o.top===undefined?0:o.top; let prev=null; const c=this.M; const nm=new THREE.Matrix3().getNormalMatrix(c);
    for(let j=0;j<=K;j++){ const th=top+(Math.PI-top)*(j/K)*(o.cut||1); const row=[]; for(let i=0;i<=N;i++){const ph=i/N*Math.PI*2; const sx=Math.sin(th)*Math.cos(ph),sy=Math.cos(th),sz=Math.sin(th)*Math.sin(ph); const k=o.f?o.f(th,ph):1; row.push({p:this.P(x+rx*sx*k,y+ry*sy*k,z+rz*sz*k),n:new V(sx/rx,sy/ry,sz/rz).applyMatrix3(nm).normalize(),u:[ph*rx,th*ry]});}
      if(prev)for(let i=0;i<N;i++){const a=prev[i],b=prev[i+1],q=row[i+1],d=row[i]; if(j===1&&top===0)this.poly([a,q,d].map(t=>t.p),[a,q,d].map(t=>t.n),{...o,solid:false,uv:[a.u,q.u,d.u]}); else this.poly([a,b,q,d].map(t=>t.p),[a,b,q,d].map(t=>t.n),{...o,solid:false,uv:[a.u,b.u,q.u,d.u]});} prev=row; }
    if(o.solid)this.prism(x,y-ry,z,Math.max(rx,rz)*.8,ry*1.8,12); }
  // surface of revolution. pts: [r,y] from bottom to top
  lathe(x,y,z,pts,o={}){ const N=o.n||32; const nm=[]; for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)]; const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1; nm.push([dy/l,-dx/l]);} let len=0;
    for(let j=0;j<pts.length-1;j++){ const a=pts[j],b=pts[j+1]; const l=Math.hypot(b[0]-a[0],b[1]-a[1]); let na=nm[j],nb=nm[j+1]; if(o.flat||l>(o.hard||1e9)){const q=[(b[1]-a[1])/l,-(b[0]-a[0])/l];na=q;nb=q;}
      for(let i=0;i<N;i++){const t0=i/N*Math.PI*2,t1=(i+1)/N*Math.PI*2; const f=(q,t)=>this.P(x+q[0]*Math.cos(t),y+q[1],z+q[0]*Math.sin(t)),g=(q,t)=>this.D(q[0]*Math.cos(t),q[1],q[0]*Math.sin(t)); const R=Math.max(a[0],b[0]);
        const P=[f(a,t0),f(a,t1),f(b,t1),f(b,t0)],Q=[g(na,t0),g(na,t1),g(nb,t1),g(nb,t0)],U=[[t0*R,len],[t1*R,len],[t1*R,len+l],[t0*R,len+l]]; if(a[0]<1e-4)this.poly([P[0],P[2],P[3]],[Q[0],Q[2],Q[3]],{...o,solid:false,uv:[U[0],U[2],U[3]]});else if(b[0]<1e-4)this.poly([P[0],P[1],P[2]],[Q[0],Q[1],Q[2]],{...o,solid:false,uv:[U[0],U[1],U[2]]});else this.poly(P,Q,{...o,solid:false,uv:U}); } len+=l; }
    if(o.solid!==false){let R=0,H=0;for(const q of pts){R=Math.max(R,q[0]);H=Math.max(H,q[1]);}this.prism(x,y,z,o.cr||R,o.ch||H,16,o);} }
  prism(x,y,z,r,h,N=16,o={}){ const top=[]; for(let i=0;i<N;i++){const t0=i/N*Math.PI*2,t1=(i+1)/N*Math.PI*2; const p=(t,yy)=>this.P(x+r*Math.cos(t),yy,z+r*Math.sin(t)),n=t=>this.D(Math.cos(t),0,Math.sin(t)); this.cpoly([p(t0,y),p(t1,y),p(t1,y+h),p(t0,y+h)],[n(t0),n(t1),n(t1),n(t0)],o.s); top.push(p(t0,y+h));} this.cpoly(top,new V(0,1,0),o.s);
    if(o.rail){const w=top.concat([top[0]]);this.railW(w,{loop:true,name:o.rail===true?undefined:o.rail,kind:o.kind||'wood',tag:o.tag});} }
  cyl(x,y,z,r,h,o={}){ const b=Math.min(o.bevel===undefined?.05:o.bevel,h/3); this.lathe(x,y,z,[[0,0],[r,0],[r,h-b],[r-b*.3,h-b*.3],[r-b,h],[0,h]],{...o,hard:b*2}); }
  // box: base y, chamfered edges, optional rails. rail: 'x','z',true
  box(x,y,z,w,h,d,o={}){ const run=()=>{ const X=w/2,Z=d/2,b=Math.min(o.bevel===undefined?.05:o.bevel,h/3,w/3,d/3); const p=(a,q,c)=>this.P(a,q,c),n=(a,q,c)=>this.D(a,q,c); const mt=o.mt||o.m, q={...o,solid:false};
        const T={...q,m:mt,c:o.ct===undefined?o.c:o.ct}; const up=n(0,1,0);
        this.poly([p(-X+b,h,-Z+b),p(X-b,h,-Z+b),p(X-b,h,Z-b),p(-X+b,h,Z-b)],up,T);
        const S=[[0,1,X,Z],[0,-1,X,Z],[1,0,Z,X],[-1,0,Z,X]]; for(const [sx,sz,hw,hd] of S){ const nn=n(sx,0,sz); const e=(t,off,yy)=>sx?p(sx*off,yy,t):p(t,yy,sz*off); this.poly([e(-hw+b,hd,0),e(hw-b,hd,0),e(hw-b,hd,h-b),e(-hw+b,hd,h-b)],nn,q); if(b>0){ this.poly([e(-hw+b,hd,h-b),e(hw-b,hd,h-b),e(hw-b,hd-b,h),e(-hw+b,hd-b,h)],[nn,nn,up,up],q); } if(y>.01||o.under)0; }
        if(b>0)for(const [cx,cz] of [[1,1],[1,-1],[-1,1],[-1,-1]]){ const a=n(cx,0,0),c=n(0,0,cz); this.poly([p(cx*X,0,cz*(Z-b)),p(cx*(X-b),0,cz*Z),p(cx*(X-b),h-b,cz*Z),p(cx*X,h-b,cz*(Z-b))],[a,c,c,a],q); this.poly([p(cx*X,h-b,cz*(Z-b)),p(cx*(X-b),h-b,cz*Z),p(cx*(X-b),h,cz*(Z-b))],[a,c,up],q); }
        if(o.under)this.poly([p(-X,0,-Z),p(X,0,-Z),p(X,0,Z),p(-X,0,Z)],n(0,-1,0),q);
        if(o.solid!==false){ this.cpoly([p(-X,h,-Z),p(X,h,-Z),p(X,h,Z),p(-X,h,Z)],up,o.s); this.cpoly([p(-X,0,Z),p(X,0,Z),p(X,h,Z),p(-X,h,Z)],n(0,0,1),o.s); this.cpoly([p(-X,0,-Z),p(X,0,-Z),p(X,h,-Z),p(-X,h,-Z)],n(0,0,-1),o.s); this.cpoly([p(X,0,-Z),p(X,0,Z),p(X,h,Z),p(X,h,-Z)],n(1,0,0),o.s); this.cpoly([p(-X,0,-Z),p(-X,0,Z),p(-X,h,Z),p(-X,h,-Z)],n(-1,0,0),o.s); }
        const R={tube:false,name:o.name,kind:o.kind||'wood',tag:o.tag}; if(o.rail===true||o.rail==='x'){this.rail([[-X,h,Z],[X,h,Z]],R);this.rail([[-X,h,-Z],[X,h,-Z]],R);} if(o.rail===true||o.rail==='z'){this.rail([[X,h,-Z],[X,h,Z]],R);this.rail([[-X,h,-Z],[-X,h,Z]],R);} };
    this.at(x,y,z,o.ry||0,()=>o.rail?this.piece(o.name||'Ledge',run):run()); }
  // extruded profile: pts [z,y,(nz,ny)] ; closes sides down to y=0
  prof(w,pts,o={}){ const X=w/2; let len=0; const up=this.D(0,1,0); for(let i=0;i<pts.length-1;i++){ const a=pts[i],b=pts[i+1]; const l=Math.hypot(b[0]-a[0],b[1]-a[1]); if(l<1e-5)continue; let na,nb; if(a.length>2&&b.length>2){na=this.D(0,a[3],a[2]);nb=this.D(0,b[3],b[2]);}else{ let nz=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l; na=nb=this.D(0,ny,nz); }
      this.poly([this.P(-X,a[1],a[0]),this.P(X,a[1],a[0]),this.P(X,b[1],b[0]),this.P(-X,b[1],b[0])],[na,na,nb,nb],{...o,uv:[[-X,len],[X,len],[X,len+l],[-X,len+l]]}); len+=l; }
    if(o.sides!==false)this.sides(w,pts,{...o,m:o.ms||o.m,c:o.cs===undefined?o.c:o.cs}); }
  sides(w,pts,s){ const X=w/2; for(const sx of [1,-1]){ const n=this.D(sx,0,0); for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1]; if(Math.abs(a[0]-b[0])<1e-4)continue; const L=[this.P(sx*X,0,a[0]),this.P(sx*X,0,b[0])]; if(b[1]>1e-3)L.push(this.P(sx*X,b[1],b[0])); if(a[1]>1e-3)L.push(this.P(sx*X,a[1],a[0])); if(L.length>2)this.poly(L,n,s);} }
    const e=pts[pts.length-1]; if(e[1]>.01){const n=this.D(0,0,-1);this.poly([this.P(-X,0,e[0]),this.P(X,0,e[0]),this.P(X,e[1],e[0]),this.P(-X,e[1],e[0])],n,s);} }
  arc(r,h,vert=0,seg=18){ const mx=Math.acos(Math.max(-1,Math.min(1,1-h/r))),out=[]; const N=Math.max(4,Math.round(seg*mx/1.57)); for(let i=0;i<=N;i++){const t=mx*i/N;out.push([-r*Math.sin(t),r*(1-Math.cos(t)),Math.sin(t),Math.cos(t)]);} if(vert)out.push([-r*Math.sin(mx),h+vert,Math.sin(mx),Math.cos(mx)]); return out; }
  // quarter pipe: toe at local z=0, climbs toward -z
  quarter(x,y,z,w,r,o={}){ this.at(x,y,z,o.ry||0,()=>this.piece(o.name||'Quarter pipe',()=>{ const h=o.h||r,vt=o.vert||0; const a=this.arc(r,h,vt),e=a[a.length-1],H=h+vt,dk=o.deck===undefined?1.6:o.deck; this.prof(w,a,{...o,sides:false});
      this.sides(w,a.map(p=>[p[0],p[1]]).concat([[e[0]-dk,H]]),{...o,m:o.ms||o.m,c:o.cs===undefined?o.c:o.cs});
      const n=this.D(0,1,0); this.poly([this.P(-w/2,H,e[0]),this.P(w/2,H,e[0]),this.P(w/2,H,e[0]-dk),this.P(-w/2,H,e[0]-dk)],n,{...o,m:o.md||o.m,c:o.cd===undefined?o.c:o.cd});
      if(o.coping!==false){ this.rail([[-w/2,H,e[0]],[w/2,H,e[0]]],{inn:h>=r*.93?[0,0,1]:null,name:o.lip||'Coping',kind:'metal',tag:o.tag,posts:false,r:.06,m:o.cm||'steel',c:o.cc}); } })); }
  // ramp with straight or curved faces: up over `run`, flat for `top`, down over `run2`
  fun(x,y,z,w,h,run,top,run2,o={}){ this.at(x,y,z,o.ry||0,()=>this.piece(o.name||'Ramp',()=>{ const p=[[0,0],[-run,h]]; if(top>0)p.push([-run-top,h]); if(run2>0)p.push([-run-top-run2,0]); this.prof(w,p,o); if(o.rail){const R={tube:false,kind:o.kind||'wood',name:o.railName,tag:o.tag}; for(const s of [1,-1])this.rail(p.map(q=>[s*w/2,q[1]+.01,q[0]]),R);} })); }
  spine(x,y,z,w,r,o={}){ this.at(x,y,z,o.ry||0,()=>this.piece(o.name||'Spine',()=>{ const a=this.arc(r,r*.97); const e=a[a.length-1][0]; const sh=a.map(p=>[p[0]-e+.12,p[1],p[2],p[3]]); this.prof(w,sh,o); const b=sh.map(p=>[-p[0],p[1],-p[2],p[3]]).reverse(); this.prof(w,b,o); const H=r*.97; this.poly([this.P(-w/2,H,.12),this.P(w/2,H,.12),this.P(w/2,H,-.12),this.P(-w/2,H,-.12)],this.D(0,1,0),o); this.rail([[-w/2,H+.02,0],[w/2,H+.02,0]],{posts:false,r:.08,name:o.lip||'Spine coping',m:o.cm||'steel',c:o.cc}); })); }
  // round-cornered bowl. floor half extents a,b ; corner radius k ; transition r. rim sits at y+r. frame: [fx,fz] fills out to a rectangle at rim height
  bowl(x,y,z,a,b,k,r,o={}){ this.at(x,y,z,o.ry||0,()=>this.piece(o.name||'Bowl',()=>{ const path=[]; const C=[[a-k,b-k,0],[-(a-k),b-k,1],[-(a-k),-(b-k),2],[a-k,-(b-k),3]]; const KN=8; for(const [cx,cz,q] of C)for(let i=0;i<=KN;i++){const t=(q+i/KN)*Math.PI/2; path.push([cx+k*Math.cos(t),cz+k*Math.sin(t),Math.cos(t),Math.sin(t)]);}
      const sub=[]; for(let i=0;i<path.length;i++){const p=path[i],q=path[(i+1)%path.length];sub.push(p);const L=Math.hypot(q[0]-p[0],q[1]-p[1]);const n=Math.floor(L/6);for(let j=1;j<=n;j++){const t=j/(n+1);sub.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2],p[3]]);}} const N=sub.length,vt=o.vert||0,H=r+vt; const ar=this.arc(r,r,vt,16); let u=0;
      for(let i=0;i<N;i++){const p=sub[i],q=sub[(i+1)%N]; const L=Math.hypot(q[0]-p[0],q[1]-p[1])*1.4; let v=0; for(let j=0;j<ar.length-1;j++){const s=ar[j],e=ar[j+1]; const f=(w,g)=>this.P(w[0]+w[2]*-g[0],g[1],w[1]+w[3]*-g[0]),n=(w,g)=>this.D(-w[2]*g[2],g[3],-w[3]*g[2]); const l=Math.hypot(e[0]-s[0],e[1]-s[1]); this.poly([f(p,s),f(q,s),f(q,e),f(p,e)],[n(p,s),n(q,s),n(q,e),n(p,e)],{...o,uv:[[u,v],[u+L,v],[u+L,v+l],[u,v+l]]}); v+=l;} u+=L; }
      const up=this.D(0,1,0); this.poly(sub.map(p=>this.P(p[0],0,p[1])),up,o);
      const dk=o.deck||0; const rim=sub.map(p=>[p[0]+p[2]*r,p[1]+p[3]*r,p[2],p[3]]); const D={...o,m:o.md||o.m,c:o.cd===undefined?o.c:o.cd};
      const out=rim.map(p=>{ if(o.frame){ const [fx,fz]=o.frame; const t=Math.min(fx/Math.max(1e-4,Math.abs(p[0])),fz/Math.max(1e-4,Math.abs(p[1]))); return [p[0]*t,p[1]*t]; } return [p[0]+p[2]*dk,p[1]+p[3]*dk]; });
      for(let i=0;i<N;i++){const j=(i+1)%N; this.poly([this.P(rim[i][0],H,rim[i][1]),this.P(rim[j][0],H,rim[j][1]),this.P(out[j][0],H,out[j][1]),this.P(out[i][0],H,out[i][1])],up,D);
        if(o.frame){const [fx,fz]=o.frame; const A=out[i],B=out[j]; if(Math.abs(Math.abs(A[0])-fx)<1e-3!==Math.abs(Math.abs(B[0])-fx)<1e-3&&Math.abs(Math.abs(A[1])-fz)>1e-3!==Math.abs(Math.abs(B[1])-fz)>1e-3){const c=[Math.sign(A[0]+B[0])*fx,Math.sign(A[1]+B[1])*fz];this.poly([this.P(A[0],H,A[1]),this.P(c[0],H,c[1]),this.P(B[0],H,B[1])],up,D);}}
        else if(o.outer!==false){const n=[this.D(rim[i][2],0,rim[i][3]),this.D(rim[j][2],0,rim[j][3])]; const y0=o.y0||0; this.poly([this.P(out[i][0],y0,out[i][1]),this.P(out[j][0],y0,out[j][1]),this.P(out[j][0],H,out[j][1]),this.P(out[i][0],H,out[i][1])],[n[0],n[1],n[1],n[0]],{...D,m:o.mo||D.m,c:o.co===undefined?D.c:o.co});} }
      const rr=rim.map(p=>[p[0],H,p[1]]); rr.push(rr[0]); const w=rr.map(p=>this.P(...p)); const rl=this.railW(w,{loop:true,name:o.lip||'Bowl coping',kind:o.kind||'metal',tag:o.tag}); rl.inns=rim.map(p=>this.D(-p[2],0,-p[3])); if(o.coping!==false)this.tube(rr,.07,{m:o.cm||'steel',c:o.cc,caps:false}); })); }
  // lofted trough following a smooth path. path: [x,y,z,halfWidth?]; o.r side radius, o.a side angle
  chute(path,o={}){ this.piece(o.name||'Run',()=>{ const pts=path.map(p=>this.P(p[0],p[1],p[2])); const cv=new THREE.CatmullRomCurve3(pts,false,'centripetal'); const L=cv.getLength(),N=Math.max(8,Math.round(L/(o.step||1.6))); const r=o.r||2.4,ang=o.a===undefined?1.15:o.a,hw=o.w||3; const pf=[]; const K=7;
      for(let i=K;i>=1;i--){const t=ang*i/K;pf.push([-hw-r*Math.sin(t),r*(1-Math.cos(t)),Math.sin(t),Math.cos(t)]);} pf.push([-hw,0,0,1],[hw,0,0,1]); for(let i=1;i<=K;i++){const t=ang*i/K;pf.push([hw+r*Math.sin(t),r*(1-Math.cos(t)),-Math.sin(t),Math.cos(t)]);}
      let prev=null; const eL=[],eR=[]; let u=0; for(let i=0;i<=N;i++){ const c=cv.getPointAt(i/N),t=cv.getTangentAt(i/N); const s=new V().crossVectors(t,new V(0,1,0)).normalize(),up=new V().crossVectors(s,t).normalize(); const row=pf.map(q=>({p:c.clone().addScaledVector(s,q[0]).addScaledVector(up,q[1]),n:s.clone().multiplyScalar(q[2]).addScaledVector(up,q[3]).normalize()})); const low=pf.map((q,j)=>row[j].p.clone().addScaledVector(row[j].n,-.18));
        if(prev){ let v=0; const du=L/N; for(let j=0;j<pf.length-1;j++){const l=Math.hypot(pf[j+1][0]-pf[j][0],pf[j+1][1]-pf[j][1]); this.poly([prev.row[j].p,prev.row[j+1].p,row[j+1].p,row[j].p],[prev.row[j].n,prev.row[j+1].n,row[j+1].n,row[j].n],{...o,uv:[[v,u],[v+l,u],[v+l,u+du],[v,u+du]]}); this.poly([prev.low[j],prev.low[j+1],low[j+1],low[j]],[prev.row[j].n,prev.row[j+1].n,row[j+1].n,row[j].n].map(n=>n.clone().negate()),{...o,m:o.mo||o.m,c:o.co===undefined?o.c:o.co,solid:false,uv:[[v,u],[v+l,u],[v+l,u+du],[v,u+du]]}); v+=l;} u+=du; } prev={row,low}; eL.push(row[0].p);eR.push(row[row.length-1].p); }
      const sM=this.M; this.M=new THREE.Matrix4(); for(const e of [eL,eR]){ this.railW(e,{name:o.lip||'Gutter lip',kind:o.kind||'metal',tag:o.tag},null); if(o.lipTube!==false)this.tube(e.map(p=>[p.x,p.y,p.z]),.09,{m:o.cm||o.m,c:o.cc===undefined?o.c:o.cc,caps:false,n:8}); } this.M=sM; }); }
  // --- emissive bits, light shafts, pickups
  bulb(x,y,z,r,c,i=3){ const p=this.P(x,y,z); this.glow.push({p,r,c,i}); }
  pane(x,y,z,w,h,ry,c,i=2){ this.extra.push({t:'pane',p:this.P(x,y,z),w,h,ry,c,i}); }
  shaft(x,y,z,tx,ty,tz,r0,r1,c,a){ this.extra.push({t:'shaft',a:this.P(x,y,z),b:this.P(tx,ty,tz),r0,r1,c,o:a}); }
  item(k,x,y,z,o={}){ this.items.push({k,p:this.P(x,y,z),...o}); }
  start(x,y,z,a){ this.spawns.push({p:this.P(x,y,z),a}); }
  gap(n,pts,a,b,two=true){ this.gaps.push({n,pts,a,b,two}); }
  // --- household props
  book(x,y,z,w,h,d,o={}){ const run=()=>this.at(x,y,z,o.ry||0,()=>{ const c=o.c||0x8a2f2f,t=.07; this.box(0,0,0,w,t,d,{m:'leather',c,bevel:.02,solid:false}); this.box(0,h-t,0,w,t,d,{m:'leather',c,bevel:.02,solid:false}); this.box(0,0,-d/2+t/2,w,h,t,{m:'leather',c,bevel:.02,solid:false}); this.box(0,t,.03,w-.24,h-2*t,d-.2,{m:'pages',bevel:0,solid:false}); this.box(0,h-t*.2,-d*.18,w*.6,.035,d*.18,{m:'gold',bevel:0,solid:false});
      const X=w/2,Z=d/2,up=this.D(0,1,0),p=(a,q,e)=>this.P(a,q,e); this.cpoly([p(-X,h,-Z),p(X,h,-Z),p(X,h,Z),p(-X,h,Z)],up); this.cpoly([p(-X,0,Z),p(X,0,Z),p(X,h,Z),p(-X,h,Z)],this.D(0,0,1)); this.cpoly([p(-X,0,-Z),p(X,0,-Z),p(X,h,-Z),p(-X,h,-Z)],this.D(0,0,-1)); this.cpoly([p(X,0,-Z),p(X,0,Z),p(X,h,Z),p(X,h,-Z)],this.D(1,0,0)); this.cpoly([p(-X,0,-Z),p(-X,0,Z),p(-X,h,Z),p(-X,h,-Z)],this.D(-1,0,0));
      if(o.rail!==false){const R={tube:false,kind:'wood',name:o.name,tag:o.tag}; this.rail([[-X,h,Z],[X,h,Z]],R);this.rail([[-X,h,-Z],[X,h,-Z]],R);this.rail([[X,h,-Z],[X,h,Z]],R);this.rail([[-X,h,-Z],[-X,h,Z]],R);} }); o.rail===false?run():this.piece(o.name||'Book',run); }
  pencil(a,b,o={}){ this.piece(o.name||'Pencil',()=>{ const A=new V(...a),D=new V(...b),d=D.clone().sub(A).normalize(); const r=o.r||.17; const tip=D.clone().addScaledVector(d,.6),mid=D.clone(); this.tube([a,b],r,{m:'enamel',c:o.c||0xe8b02c,n:6,caps:false}); this.tube([mid.toArray(),tip.toArray()],[r,.02],{m:'birch',n:6,caps:false}); const e=A.clone().addScaledVector(d,-.35); this.tube([e.toArray(),a],r*1.04,{m:'steel',n:14,caps:false}); this.ell(e.x,e.y,e.z,r,r,r,{m:'felt',c:0xe88a90,n:12}); const off=r*.9; this.rail([[a[0],a[1]+off,a[2]],[b[0],b[1]+off,b[2]]],{tube:false,kind:'wood',name:o.name||'Pencil grind',tag:o.tag}); if(o.legs!==false){const g=o.base||0;for(const q of [A.clone().lerp(D,.08),A.clone().lerp(D,.92)])if(q.y>g+.4)this.cyl(q.x,g,q.z,.34,q.y-g-r,{m:o.legM||'birch',c:o.legC||0xffffff,solid:false,n:16});} }); }
  ruler(a,b,o={}){ this.piece('Ruler',()=>{ const A=new V(...a),D=new V(...b),L=A.distanceTo(D),ry=Math.atan2(D.x-A.x,D.z-A.z); this.at((A.x+D.x)/2,A.y,(A.z+D.z)/2,ry,()=>{ this.box(0,0,0,.9,.14,L,{m:'birch',c:0xffe3a0,bevel:.03,solid:false}); for(let i=1;i<L*3;i++)this.box(.36-(i%3?0:.1),.135,-L/2+i/3,i%3?.14:.34,.012,.035,{m:'plastic',c:0x222222,bevel:0,solid:false}); this.rail([[-.3,.15,-L/2],[-.3,.15,L/2]],{tube:false,kind:'wood',name:o.name||'Ruler slide',tag:o.tag}); this.rail([[.3,.15,-L/2],[.3,.15,L/2]],{tube:false,kind:'wood',name:o.name||'Ruler slide',tag:o.tag}); for(const e of [-1,1])this.box(0,-A.y+(o.base||0),e*(L/2-.6),.7,A.y-(o.base||0),.7,{m:'enamel',c:o.lc||0x3a78b8}); }); }); }
  spool(x,y,z,r,h,c,o={}){ this.piece('Spool',()=>{ const t=h*.12; this.cyl(x,y,z,r,t,{m:'birch',solid:false,bevel:.03}); this.cyl(x,y+h-t,z,r,t,{m:'birch',solid:false,bevel:.03}); this.lathe(x,y+t,z,[[r*.78,0],[r*.84,h*.2],[r*.84,h*.56],[r*.78,h-2*t]],{m:'canvas',c,solid:false}); this.prism(x,y,z,r,h,18,{rail:o.rail===false?0:(o.name||'Spool rim'),tag:o.tag}); }); }
  tin(x,y,z,r,h,c,o={}){ this.cyl(x,y,z,r,h,{m:'steel',bevel:.04,rail:o.rail,n:36}); this.lathe(x,y+h*.1,z,[[r*1.005,0],[r*1.005,h*.8]],{m:'enamel',c,solid:false}); this.lathe(x,y+h*.42,z,[[r*1.012,0],[r*1.012,h*.22]],{m:'enamel',c:o.b||0xf4efe2,solid:false}); }
  mug(x,y,z,s,c){ this.lathe(x,y,z,[[0,0],[.8*s,0],[.95*s,.12*s],[.98*s,2*s],[.93*s,2.05*s],[.86*s,2*s],[.84*s,.2*s],[0,.15*s]],{m:'porcelain',c}); const p=[];for(let i=0;i<=10;i++){const t=-1.3+2.6*i/10;p.push([x+.9*s+Math.cos(t)*.62*s,y+1.05*s+Math.sin(t)*.62*s,z]);}this.tube(p,.12*s,{m:'porcelain',c,caps:false}); }
  block(x,y,z,s,c,o={}){ this.box(x,y,z,s,s,s,{m:'enamel',c,bevel:.09*s,ry:o.ry,rail:o.rail,name:o.name}); }
  gift(x,y,z,w,h,d,c,rb,o={}){ this.box(x,y,z,w,h,d,{m:'enamel',c,bevel:.03,ry:o.ry,rail:o.rail,name:o.name||'Present'}); this.at(x,y,z,o.ry||0,()=>{ this.box(0,-.01,0,w+.03,h+.03,.5,{m:'felt',c:rb,bevel:.01,solid:false}); this.box(0,-.01,0,.5,h+.035,d+.03,{m:'felt',c:rb,bevel:.01,solid:false}); if(o.bow!==false)for(let i=0;i<6;i++){const t=i/6*6.283;this.ell(Math.cos(t)*.42,h+.24,Math.sin(t)*.42,.36,.2,.2,{m:'felt',c:rb,n:10});} }); }
  yarn(x,y,z,r,c){ this.ell(x,y+r,z,r,r,r,{m:'knit',c,n:28,solid:true,f:(t,p)=>1+.014*Math.sin(p*9+t*22)}); }
  frame(x,y,z,w,h,ry,c,pic){ this.at(x,y,z,ry,()=>{ for(const s of [-1,1]){this.box(s*w/2,-h/2,0,.5,h+.5,.35,{m:'walnut',c,bevel:.1,solid:false});} this.box(0,h/2-.25,0,w,.5,.35,{m:'walnut',c,bevel:.1,solid:false}); this.box(0,-h/2-.0,0,w,.5,.35,{m:'walnut',c,bevel:.1,solid:false}); this.box(0,-h/2+.2,-.05,w-.2,h-.4,.12,{m:'paper',c:pic,bevel:0,solid:false}); }); }
  // floor rectangle with rectangular holes
  floor(x0,z0,x1,z1,y,holes=[],o={}){ const xs=[x0,x1],zs=[z0,z1]; holes.forEach(h=>{xs.push(h[0],h[2]);zs.push(h[1],h[3]);}); const u=a=>[...new Set(a)].sort((p,q)=>p-q); const X=u(xs),Z=u(zs); const n=this.D(0,1,0);
    for(let i=0;i<X.length-1;i++)for(let j=0;j<Z.length-1;j++){const cx=(X[i]+X[i+1])/2,cz=(Z[j]+Z[j+1])/2; if(holes.some(h=>cx>h[0]&&cx<h[2]&&cz>h[1]&&cz<h[3]))continue; this.poly([this.P(X[i],y,Z[j]),this.P(X[i+1],y,Z[j]),this.P(X[i+1],y,Z[j+1]),this.P(X[i],y,Z[j+1])],n,o);} }
  // room: four inward walls
  walls(x0,z0,x1,z1,y,h,o={}){ const f=(a,b,n)=>this.poly([this.P(a[0],y,a[1]),this.P(b[0],y,b[1]),this.P(b[0],y+h,b[1]),this.P(a[0],y+h,a[1])],this.D(...n),o); f([x0,z0],[x1,z0],[0,0,1]);f([x0,z1],[x1,z1],[0,0,-1]);f([x0,z0],[x0,z1],[1,0,0]);f([x1,z0],[x1,z1],[-1,0,0]); }
  // --- finish: meshes
  meshes(tex){ const g=new THREE.Group(); this.meshOf={}; for(const m in this.bufs){ const b=this.bufs[m],geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3)); geo.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3)); geo.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2)); geo.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3)); geo.setIndex(b.i); const me=new THREE.Mesh(geo,tex.get(m)); me.castShadow=true; me.receiveShadow=true; me.name=m; g.add(me); this.meshOf[m]=me; } return g; }
  tint(pc,color){ const c=new THREE.Color(color); for(const [m,a,b] of pc.parts){ const at=this.meshOf[m].geometry.attributes.color,src=this.bufs[m].c; for(let i=a;i<b;i+=3){ const k=color===null?1:0; at.array[i]=k?src[i]:c.r*(.55+.45*src[i]); at.array[i+1]=k?src[i+1]:c.g*(.55+.45*src[i+1]); at.array[i+2]=k?src[i+2]:c.b*(.55+.45*src[i+2]); } at.needsUpdate=true; } }
}
