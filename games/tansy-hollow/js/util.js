// Small maths helpers, seeded randomness, and the Geo builder that every model in the game is made with.
import * as T from '../vendor/three.bundle.min.js';
export {T};
export const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
export const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
export const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
export const dampAngle=(a,b,k,dt)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return a+d*(1-Math.exp(-k*dt))};
export function rng(s){s=(s|0)||1;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export const pick=(a,r=Math.random)=>a[r()*a.length|0];
const h2=(x,y)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
export function noise(x,y){const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);
  return lerp(lerp(h2(i,j),h2(i+1,j),u),lerp(h2(i,j+1),h2(i+1,j+1),u),v)}
export const fbm=(x,y,o=4)=>{let s=0,a=.5,n=0;for(;o--;){s+=noise(x,y)*a;n+=a;a*=.5;x=x*2.03+17;y=y*2.03+9}return s/n};
export function segDist(px,pz,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,t=clamp(((px-ax)*dx+(pz-az)*dz)/(dx*dx+dz*dz||1));return Math.hypot(px-ax-dx*t,pz-az-dz*t)}

// ---- primitive shapes, cached so repeated parts share the same source arrays
const cache=new Map(),C=(k,f)=>{let g=cache.get(k);if(!g)cache.set(k,g=f());return g};
export const box=(w,h,d)=>C('b'+[w,h,d],()=>new T.BoxGeometry(w,h,d));
export const sph=(r=1,w=14,h=10)=>C('s'+[r,w,h],()=>new T.SphereGeometry(r,w,h));
export const cyl=(a,b,h,n=10,open=false)=>C('c'+[a,b,h,n,open],()=>new T.CylinderGeometry(a,b,h,n,1,open));
export const cone=(r,h,n=10)=>C('k'+[r,h,n],()=>new T.ConeGeometry(r,h,n));
export const cap=(r,l,n=10)=>C('p'+[r,l,n],()=>new T.CapsuleGeometry(r,l,4,n));
export const tor=(r,t,n=20,a=Math.PI*2,m=8)=>C('t'+[r,t,n,a,m],()=>new T.TorusGeometry(r,t,m,n,a));
export const ico=(r,d=1)=>C('i'+[r,d],()=>new T.IcosahedronGeometry(r,d));
export const lathe=(pts,n=16)=>C('l'+pts+n,()=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),n));
// box with softened edges: bevel, one step
export const rbox=(w,h,d,r=.04)=>C('r'+[w,h,d,r],()=>{
  r=Math.min(r,w/2.01,h/2.01,d/2.01);const g=new T.BoxGeometry(1,1,1,3,3,3),p=g.attributes.position,n=g.attributes.normal,H=[w/2,h/2,d/2],v=new T.Vector3();
  for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)],nn=[n.getX(i),n.getY(i),n.getZ(i)],o=[0,0,0];
    const c=q.map((a,k)=>Math.abs(a)>.4?Math.sign(a)*(H[k]-(Math.abs(nn[k])>.5?0:0)):Math.sign(a)*(H[k]-r));
    // corner and edge vertices are pulled in along the two axes that are not the face's own
    const e=q.map(a=>Math.abs(a)>.4);const cnt=e.filter(Boolean).length;
    if(cnt>1)for(let k=0;k<3;k++)if(e[k]){c[k]=Math.sign(q[k])*(H[k]-r*(cnt===2?.29:.42));o[k]=Math.sign(q[k])}
    p.setXYZ(i,...c);if(cnt>1){v.set(...o).normalize();n.setXYZ(i,v.x,v.y,v.z)}}
  return g});
// tapered tube through points [[x,y,z,r],...]
export function tube(pts,n=8,cap0=true){
  const P=pts.map(p=>new T.Vector3(p[0],p[1],p[2])),pos=[],nor=[],idx=[],t=new T.Vector3(),u=new T.Vector3(),w=new T.Vector3(),ref=new T.Vector3(.31,.12,.94).normalize();
  for(let i=0;i<P.length;i++){t.copy(P[Math.min(i+1,P.length-1)]).sub(P[Math.max(i-1,0)]).normalize();u.crossVectors(t,ref).normalize();w.crossVectors(t,u);
    for(let k=0;k<=n;k++){const a=k/n*6.28319,c=Math.cos(a),s=Math.sin(a),nx=u.x*c+w.x*s,ny=u.y*c+w.y*s,nz=u.z*c+w.z*s,r=pts[i][3];pos.push(P[i].x+nx*r,P[i].y+ny*r,P[i].z+nz*r);nor.push(nx,ny,nz)}}
  for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++){const a=i*(n+1)+k,b=a+n+1;idx.push(a,a+1,b,b,a+1,b+1)}
  if(cap0){const e=(P.length-1)*(n+1),c=pos.length/3;pos.push(P.at(-1).x,P.at(-1).y,P.at(-1).z);nor.push(t.x,t.y,t.z);for(let k=0;k<n;k++)idx.push(e+k,e+k+1,c)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);return g}
// a curved leaf lying along +z, base at the origin. bend lifts then drops the tip, fold creases the middle
export const leaf=(len=1,wid=.3,bend=.3,fold=.15,seg=5)=>C('f'+[len,wid,bend,fold,seg],()=>{
  const pos=[],idx=[];for(let i=0;i<=seg;i++){const t=i/seg,w=wid*.5*Math.pow(Math.sin(Math.PI*Math.pow(t*.94+.03,.72)),.85),y=bend*len*(t*1.6-t*t*1.7);
    for(const s of[-1,0,1])pos.push(s*w,y+Math.abs(s)*fold*w*2,t*len)}
  for(let i=0;i<seg;i++)for(let k=0;k<2;k++){const a=i*3+k,b=a+3;idx.push(a,b,a+1,a+1,b,b+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g});

const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_p=new T.Vector3(),_s=new T.Vector3(),_c=new T.Color(),_c2=new T.Color(),_n=new T.Matrix3(),_v=new T.Vector3();
export const mat=(p,r,s)=>{p=p||[0,0,0];r=r||[0,0,0];s=s||1;return new T.Matrix4().compose(new T.Vector3(...p),new T.Quaternion().setFromEuler(new T.Euler(...r)),Array.isArray(s)?new T.Vector3(...s):new T.Vector3(s,s,s))};
// Geo collects coloured parts and merges them into one geometry with position, normal, colour (and skin data for people)
export class Geo{
  constructor(){this.pos=[];this.nor=[];this.col=[];this.idx=[];this.si=null;this.sw=null;this.base=null;this.bone=0}
  skinned(){this.si=[];this.sw=[];return this}
  // o: {v: colour jitter, top: colour at the top of the part, m: extra matrix, w: skin weight function}
  a(geo,color,p,r,s,o={}){
    _e.set(...(r||[0,0,0]));_q.setFromEuler(_e);_p.set(...(p||[0,0,0]));Array.isArray(s)?_s.set(...s):_s.setScalar(s||1);_m.compose(_p,_q,_s);
    if(o.m)_m.premultiply(o.m);if(this.base)_m.premultiply(this.base);_n.getNormalMatrix(_m);
    const P=geo.attributes.position,N=geo.attributes.normal,K=o.keep&&geo.attributes.color,start=this.pos.length/3,flip=_m.determinant()<0;_c.set(color);
    if(o.v){const k=1+(Math.random()*2-1)*o.v;_c.multiplyScalar(k);_c.r*=1+(Math.random()-.5)*o.v*.4}
    let y0=0,y1=1;if(o.top!==undefined){_c2.set(o.top);geo.boundingBox||geo.computeBoundingBox();y0=geo.boundingBox.min.y;y1=geo.boundingBox.max.y}
    for(let i=0;i<P.count;i++){const oy=P.getY(i);
      _v.fromBufferAttribute(P,i).applyMatrix4(_m);this.pos.push(_v.x,_v.y,_v.z);
      if(this.si){const w=o.w?o.w(_v):[this.bone,0,1];this.si.push(w[0],w[1],0,0);this.sw.push(w[2],1-w[2],0,0)}
      _v.fromBufferAttribute(N,i).applyMatrix3(_n).normalize();this.nor.push(_v.x,_v.y,_v.z);
      if(K)this.col.push(K.getX(i),K.getY(i),K.getZ(i));else if(o.top!==undefined){const t=(oy-y0)/(y1-y0||1);this.col.push(lerp(_c.r,_c2.r,t),lerp(_c.g,_c2.g,t),lerp(_c.b,_c2.b,t))}else this.col.push(_c.r,_c.g,_c.b)}
    const I=geo.index,n=I?I.count:P.count;for(let i=0;i<n;i+=3){const a=start+(I?I.getX(i):i),b=start+(I?I.getX(i+1):i+1),c=start+(I?I.getX(i+2):i+2);flip?this.idx.push(a,c,b):this.idx.push(a,b,c)}
    return this}
  add(other,p,r,s){const m=mat(p,r,s),nm=new T.Matrix3().getNormalMatrix(m),st=this.pos.length/3;
    for(let i=0;i<other.pos.length;i+=3){_v.set(other.pos[i],other.pos[i+1],other.pos[i+2]).applyMatrix4(m);if(this.base)_v.applyMatrix4(this.base);this.pos.push(_v.x,_v.y,_v.z);
      _v.set(other.nor[i],other.nor[i+1],other.nor[i+2]).applyMatrix3(nm).normalize();if(this.base)_v.transformDirection(this.base);this.nor.push(_v.x,_v.y,_v.z);this.col.push(other.col[i],other.col[i+1],other.col[i+2])
      if(this.si){this.si.push(this.bone,0,0,0);this.sw.push(1,0,0,0)}}
    for(const k of other.idx)this.idx.push(st+k);return this}
  // darken everything towards the ground: cheap ambient occlusion baked into the colours
  ground(y0=0,y1=.8,k=.6){for(let i=0;i<this.pos.length;i+=3){const f=lerp(k,1,smooth(y0,y1,this.pos[i+1]));this.col[i]*=f;this.col[i+1]*=f;this.col[i+2]*=f}return this}
  get empty(){return !this.idx.length}
  build(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.nor,3));g.setAttribute('color',new T.Float32BufferAttribute(this.col,3));
    if(this.si){g.setAttribute('skinIndex',new T.Uint16BufferAttribute(this.si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(this.sw,4))}
    g.setIndex(this.idx);g.computeBoundingSphere();return g}
}
export const sleepMs=ms=>new Promise(r=>setTimeout(r,ms));
