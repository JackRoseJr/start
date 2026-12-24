// Vesperine — collision: oriented boxes and cylinders in an x-bucket grid; spheres and rays against them.
import {Vector3 as V3,Quaternion,Euler,MathUtils} from '../lib/three.js';
export const CS=4; const a=new V3,b=new V3,d=new V3;
export class World{
  constructor(){this.g=new Map();this.dyn=[];this.all=[];}
  box(x,y,z,w,h,dp,o={}){ // (x,y,z) centre of the base
    const c={k:0,c:new V3(x,y+h/2,z),h:new V3(w/2,h/2,dp/2),on:true,...o};c.q=new Quaternion().setFromEuler(new Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ'));if(o.rz&&!o.mid){const off=new V3(0,h/2,0).applyQuaternion(c.q);c.c.set(x,y,z).add(off);}this.axes(c);return this.put(c);}
  cyl(x,y,z,r,h,o={}){const c={k:1,c:new V3(x,y+h/2,z),r,h:new V3(r,h/2,r),on:true,...o};return this.put(c);}
  axes(c){c.ax=new V3(1,0,0).applyQuaternion(c.q);c.ay=new V3(0,1,0).applyQuaternion(c.q);c.az=new V3(0,0,1).applyQuaternion(c.q);c.e=new V3(Math.abs(c.ax.x)*c.h.x+Math.abs(c.ay.x)*c.h.y+Math.abs(c.az.x)*c.h.z,Math.abs(c.ax.y)*c.h.x+Math.abs(c.ay.y)*c.h.y+Math.abs(c.az.y)*c.h.z,Math.abs(c.ax.z)*c.h.x+Math.abs(c.ay.z)*c.h.y+Math.abs(c.az.z)*c.h.z);}
  put(c){this.all.push(c);c.e=c.e||c.h;if(c.dyn){this.dyn.push(c);return c;}for(let i=Math.floor((c.c.x-c.e.x-.6)/CS);i<=Math.floor((c.c.x+c.e.x+.6)/CS);i++){if(!this.g.has(i))this.g.set(i,[]);this.g.get(i).push(c);}return c;}
  near(x0,x1,out=[]){const s=this._s=(this._s||0)+1;for(let i=Math.floor(x0/CS);i<=Math.floor(x1/CS);i++){const l=this.g.get(i);if(l)for(const c of l)if(c._s!==s&&c.on){c._s=s;out.push(c);}}for(const c of this.dyn)if(c.on&&c.c.x+c.e.x>x0-.6&&c.c.x-c.e.x<x1+.6)out.push(c);return out;}
  // push a sphere out of everything; calls hit(c,normal,depth)
  sphere(p,r,hit,skip){const l=this.near(p.x-r,p.x+r,this._l||(this._l=[]));let any=false;for(let it=0;it<4;it++){let moved=false;for(const c of l){if(c===skip||c.ghost)continue;const n=close(c,p,r);if(n){p.addScaledVector(n,n.dep+1e-4);hit&&hit(c,n,n.dep);moved=any=true;}}if(!moved)break;}l.length=0;return any;}
  overlap(p,r,skip){const l=this.near(p.x-r,p.x+r);for(const c of l)if(c!==skip&&!c.ghost&&close(c,p,r))return c;return null;}
  ray(o,dir,len,f){const x0=Math.min(o.x,o.x+dir.x*len),x1=Math.max(o.x,o.x+dir.x*len);const l=this.near(x0,x1);let best=len,res=null;for(const c of l){if(f&&!f(c))continue;const t=cast(c,o,dir,best);if(t!==null&&t<best){best=t;res=c;_n.copy(_tn);}}return res?{t:best,c:res,n:_n.clone(),p:o.clone().addScaledVector(dir,best)}:null;}
}
const _n=new V3,_tn=new V3,out=new V3;
function close(c,p,r){d.subVectors(p,c.c);
  if(c.k===1){const y=MathUtils.clamp(d.y,-c.h.y,c.h.y),l=Math.hypot(d.x,d.z);if(l>c.r+r||Math.abs(d.y)>c.h.y+r)return null;const k=l>c.r?c.r/l:1;a.set(d.x*k,y,d.z*k);b.subVectors(d,a);const q=b.length();if(q>=r)return null;if(q>1e-5){out.copy(b).divideScalar(q);out.dep=r-q;return out;}const s=c.r-l,t=c.h.y-Math.abs(d.y);if(t<s){out.set(0,Math.sign(d.y)||1,0);out.dep=t+r;}else{out.set(d.x/(l||1),0,d.z/(l||1));out.dep=s+r;}return out;}
  if(Math.abs(d.x)>c.e.x+r||Math.abs(d.y)>c.e.y+r||Math.abs(d.z)>c.e.z+r)return null;
  const x=d.dot(c.ax),y=d.dot(c.ay),z=d.dot(c.az),cx=MathUtils.clamp(x,-c.h.x,c.h.x),cy=MathUtils.clamp(y,-c.h.y,c.h.y),cz=MathUtils.clamp(z,-c.h.z,c.h.z);const ex=x-cx,ey=y-cy,ez=z-cz,q=Math.hypot(ex,ey,ez);if(q>=r)return null;
  if(q>1e-5){out.set(0,0,0).addScaledVector(c.ax,ex/q).addScaledVector(c.ay,ey/q).addScaledVector(c.az,ez/q);out.dep=r-q;return out;}
  const px=c.h.x-Math.abs(x),py=c.h.y-Math.abs(y),pz=c.h.z-Math.abs(z);if(py<=px&&py<=pz){out.copy(c.ay).multiplyScalar(Math.sign(y)||1);out.dep=py+r;}else if(px<=pz){out.copy(c.ax).multiplyScalar(Math.sign(x)||1);out.dep=px+r;}else{out.copy(c.az).multiplyScalar(Math.sign(z)||1);out.dep=pz+r;}return out;}
function cast(c,o,dir,max){d.subVectors(o,c.c);
  if(c.k===1){let t0=0,t1=max,nx=0,ny=0,nz=0;if(Math.abs(dir.y)<1e-7){if(Math.abs(d.y)>c.h.y)return null;}else{let u=(-c.h.y-d.y)/dir.y,v=(c.h.y-d.y)/dir.y,s=-1;if(u>v){[u,v]=[v,u];s=1;}if(u>t0){t0=u;ny=s;}t1=Math.min(t1,v);if(t0>t1)return null;}const A=dir.x*dir.x+dir.z*dir.z,B=d.x*dir.x+d.z*dir.z,C=d.x*d.x+d.z*d.z-c.r*c.r;if(A<1e-9){if(C>0)return null;}else{const D=B*B-A*C;if(D<0)return null;const q=Math.sqrt(D),u=(-B-q)/A,v=(-B+q)/A;if(u>t0){t0=u;ny=0;nx=(d.x+dir.x*u)/c.r;nz=(d.z+dir.z*u)/c.r;}t1=Math.min(t1,v);if(t0>t1)return null;}if(t0<=0)return null;_tn.set(nx,ny,nz);return t0;}
  let t0=0,t1=max,ax=-1,sg=0;const A=[c.ax,c.ay,c.az],H=[c.h.x,c.h.y,c.h.z];for(let i=0;i<3;i++){const e=d.dot(A[i]),f=dir.dot(A[i]);if(Math.abs(f)<1e-7){if(Math.abs(e)>H[i])return null;continue;}let u=(-H[i]-e)/f,v=(H[i]-e)/f,s=-1;if(u>v){const w=u;u=v;v=w;s=1;}if(u>t0){t0=u;ax=i;sg=s;}if(v<t1)t1=v;if(t0>t1)return null;}if(ax<0)return null;_tn.copy(A[ax]).multiplyScalar(sg);return t0;}
