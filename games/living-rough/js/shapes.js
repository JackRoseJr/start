/** Small modelling kit: lofted tubes with rounded-square sections, balls, merging, vertex colours. */
import * as THREE from 'three';
/** rings: [along, rx, rz, cx=0, cz=0, squareness=2]. axis 'y' (default) or 'z'. Closed at both ends. Smooth normals. */
export function loft(rings,seg=14,axis='y',a0=0,a1=Math.PI*2){
  if(rings[rings.length-1][0]<rings[0][0])rings=rings.slice().reverse();
  const P=[],I=[],full=a1-a0>6.28,n=full?seg:seg+1,R=rings.length;
  for(const [t,rx,rz,cx=0,cz=0,e=2] of rings)for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/seg,c=Math.cos(a),s=Math.sin(a),k=2/e,x=Math.sign(s)*Math.abs(s)**k*rx+cx,z=Math.sign(c)*Math.abs(c)**k*rz+cz;axis==='y'?P.push(x,t,z):P.push(x,z,t);}
  const m=full?n:n-1;
  for(let r=0;r<R-1;r++)for(let i=0;i<m;i++){const a=r*n+i,b=r*n+(i+1)%n,c=a+n,d=b+n;if(axis==='y')I.push(a,b,d,a,d,c);else I.push(a,d,b,a,c,d);}
  if(full)for(const r of [0,R-1]){const [t,,,cx=0,cz=0]=rings[r],k=P.length/3;axis==='y'?P.push(cx,t,cz):P.push(cx,cz,t);for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n,up=(r===0)===(axis==='y');if(up)I.push(k,b,a);else I.push(k,a,b);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;
}
export function ball(rx,ry,rz,x=0,y=0,z=0,a=12,b=9){const g=new THREE.SphereGeometry(1,a,b);g.scale(rx,ry,rz);g.translate(x,y,z);g.deleteAttribute('uv');g.computeVertexNormals();return g;}
export function box(w,h,d,x=0,y=0,z=0){const g=new THREE.BoxGeometry(w,h,d);g.translate(x,y,z);g.deleteAttribute('uv');return g;}
export function tube(r0,r1,h,x=0,y=0,z=0,s=10){const g=new THREE.CylinderGeometry(r1,r0,h,s);g.translate(x,y,z);g.deleteAttribute('uv');return g;}
/** A box with rounded edges, w × h × d. */
export function rbox(w,h,d,x=0,y=0,z=0,r=.06,e=5){const a=w/2,b=d/2,q=Math.min(r,h/2.2);const g=loft([[-h/2,a-q,b-q,0,0,e],[-h/2+q*.35,a-q*.3,b-q*.3,0,0,e],[-h/2+q,a,b,0,0,e],[h/2-q,a,b,0,0,e],[h/2-q*.35,a-q*.3,b-q*.3,0,0,e],[h/2,a-q,b-q,0,0,e]],20);g.translate(x,y,z);return g;}
const T=new THREE.Color();
/** Paint a whole geometry one colour (hex, or a grey level 0..1 that multiplies an instance colour). fn(x,y,z) may override per vertex. */
export function paint(g,c,fn){const p=g.attributes.position,C=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const q=fn?fn(p.getX(i),p.getY(i),p.getZ(i)):undefined,v=q===undefined||q===null?c:q;if(v<=4)T.setRGB(v,v,v);else T.setHex(v);C[i*3]=T.r;C[i*3+1]=T.g;C[i*3+2]=T.b;}g.setAttribute('color',new THREE.BufferAttribute(C,3));return g;}
/** Join geometries (position, normal, optional colour) into one. */
export function merge(list){
  let n=0,m=0;for(const g of list){n+=g.attributes.position.count;m+=g.index?g.index.count:g.attributes.position.count;}
  const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3).fill(1),U=new Float32Array(n*2),I=new Uint32Array(m);let o=0,q=0,uv=false;
  for(const g of list){const k=g.attributes.position.count;P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(g.attributes.color)C.set(g.attributes.color.array,o*3);if(g.attributes.uv){U.set(g.attributes.uv.array,o*2);uv=true;}
    if(g.index)for(let i=0;i<g.index.count;i++)I[q++]=g.index.array[i]+o;else for(let i=0;i<k;i++)I[q++]=o+i;o+=k;}
  const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.BufferAttribute(P,3));r.setAttribute('normal',new THREE.BufferAttribute(N,3));r.setAttribute('color',new THREE.BufferAttribute(C,3));if(uv)r.setAttribute('uv',new THREE.BufferAttribute(U,2));r.setIndex(new THREE.BufferAttribute(I,1));return r;
}
