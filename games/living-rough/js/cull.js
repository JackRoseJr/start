/** Draw only what is near and in view. Every instanced mesh keeps its full list here; the graphics card gets a short, packed one. */
import * as THREE from 'three';
const CELL=50,O=26,NC=52;   // cells cover ±1300 m; anything further shares the edge cells
export class Culler{
  constructor(){this.L=[];this.fr=new THREE.Frustum();this.m=new THREE.Matrix4();this.s=new THREE.Sphere();this.p=new THREE.Vector3();this.d=new THREE.Vector3();this.lp=new THREE.Vector3(1e9,0,0);this.ld=new THREE.Vector3();this.t=0;}
  /** R: how far away it is still worth drawing. pad: size of one object. */
  add(mesh,R=320,pad=6){
    const n=mesh.count,M=mesh.instanceMatrix.array.slice(),C=mesh.instanceColor?mesh.instanceColor.array.slice():null,X=[];for(const k in mesh.geometry.attributes){const a=mesh.geometry.attributes[k];if(a.isInstancedBufferAttribute)X.push({a,src:a.array.slice(),k:a.itemSize});}
    const e={mesh,n,M,C,X,R,pad,dirty:true,cells:null,small:n<=700,want:mesh.visible,has:true};this.L.push(e);Object.defineProperty(mesh,'visible',{configurable:true,get:()=>e.want&&e.has,set:v=>{if(v&&!e.want){this.lp.set(1e9,0,0);}e.want=v;}});mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.setMatrixAt=(i,m)=>{m.toArray(e.M,i*16);e.dirty=true;};mesh.getMatrixAt=(i,m)=>m.fromArray(e.M,i*16);
    mesh.setColorAt=(i,c)=>{if(!e.C){e.C=new Float32Array(n*3).fill(1);mesh.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3),3);}c.toArray(e.C,i*3);e.dirty=true;};
    return e;
  }
  /** Take over every instanced mesh in a scene. How far each is drawn follows from its size unless userData.R says otherwise. */
  adopt(scene){const L=[];scene.traverse(o=>{if(o.isInstancedMesh)L.push(o);});for(const o of L){o.geometry.computeBoundingSphere();const g=o.geometry.boundingSphere.radius+o.geometry.boundingSphere.center.length(),M=o.instanceMatrix.array;let D=0;for(let i=0;i<o.count;i+=Math.max(1,Math.floor(o.count/400)))D=Math.max(D,Math.hypot(M[i*16],M[i*16+2]),Math.abs(M[i*16+5]),Math.hypot(M[i*16+8],M[i*16+10]));if(!D)D=1;D*=g*2;
    this.add(o,o.userData.R||(D<1.1?95:D<2.6?170:D<6?280:D<13?440:3000),Math.min(9,g+1));}}
  /** Sort a big static list by map cell so whole blocks can be copied at once. */
  bucket(e){
    const {n,M}=e,cell=i=>{const x=Math.max(0,Math.min(NC-1,Math.floor(M[i*16+12]/CELL)+O)),z=Math.max(0,Math.min(NC-1,Math.floor(M[i*16+14]/CELL)+O));return x*NC+z;},key=new Int32Array(n);let q=0;const order=[];for(let i=0;i<n;i++){key[i]=cell(i);if(M[i*16]!==0||M[i*16+5]!==0||M[i*16+10]!==0)order.push(i);}
    order.sort((a,b)=>key[a]-key[b]);const SM=new Float32Array(order.length*16),SC=e.C?new Float32Array(order.length*3):null,SX=e.X.map(x=>new Float32Array(order.length*x.k)),cells=[];let last=-1,c=null;
    for(const i of order){SM.set(M.subarray(i*16,i*16+16),q*16);if(SC)SC.set(e.C.subarray(i*3,i*3+3),q*3);e.X.forEach((x,k)=>SX[k].set(x.src.subarray(i*x.k,(i+1)*x.k),q*x.k));if(key[i]!==last){last=key[i];c={x:0,z:0,r:0,a:q,b:q,x0:1e9,x1:-1e9,z0:1e9,z1:-1e9,h:0};cells.push(c);}
      const x=M[i*16+12],y=M[i*16+13],z=M[i*16+14],sx=Math.hypot(M[i*16],M[i*16+1],M[i*16+2]),sy=Math.abs(M[i*16+5])+Math.abs(M[i*16+9]),sz=Math.hypot(M[i*16+8],M[i*16+10]),h=Math.max(sx,sz)*(e.unit||.5);c.x0=Math.min(c.x0,x-h);c.x1=Math.max(c.x1,x+h);c.z0=Math.min(c.z0,z-h);c.z1=Math.max(c.z1,z+h);c.h=Math.max(c.h,y+sy);q++;c.b=q;}
    for(const k of cells){k.x=(k.x0+k.x1)/2;k.z=(k.z0+k.z1)/2;k.r=Math.hypot(k.x1-k.x0,k.z1-k.z0,k.h)/2+e.pad;k.y=k.h/2;}
    Object.assign(e,{SM,SC,SX,cells});
  }
  push(e,q){const m=e.mesh;m.count=q;e.has=q>0;const u=(a,k)=>{a.clearUpdateRanges();a.addUpdateRange(0,q*k);a.needsUpdate=true;};if(q){u(m.instanceMatrix,16);if(e.C)u(m.instanceColor,3);for(const x of e.X)u(x.a,x.k);}}
  update(cam,focus,dt){
    cam.updateMatrixWorld();this.m.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.m);cam.getWorldDirection(this.d);const P=cam.position;
    this.t+=dt;const moved=this.lp.distanceToSquared(P)>6||this.ld.dot(this.d)<.9985||this.fov!==cam.fov||this.asp!==cam.aspect;if(moved){this.lp.copy(P);this.ld.copy(this.d);this.fov=cam.fov;this.asp=cam.aspect;}
    const s=this.s,fx=focus.x,fz=focus.z;
    for(const e of this.L){
      if(!e.want)continue;
      if(e.small&&(e.dirty||moved)){const {M,n,C}=e,O2=e.mesh.instanceMatrix.array,R2=e.R*e.R;let q=0;for(let i=0;i<n;i++){const o=i*16;if(M[o]===0&&M[o+5]===0&&M[o+10]===0)continue;const x=M[o+12],y=M[o+13],z=M[o+14],dx=x-P.x,dz=z-P.z,d=dx*dx+dz*dz;if(d>R2)continue;
          if((x-fx)**2+(z-fz)**2>5600){s.center.set(x,y,z);s.radius=e.pad+Math.max(Math.abs(M[o+5]),Math.hypot(M[o],M[o+2]),Math.hypot(M[o+8],M[o+10]));if(!this.fr.intersectsSphere(s))continue;}
          for(let k=0;k<16;k++)O2[q*16+k]=M[o+k];if(C)for(let k=0;k<3;k++)e.mesh.instanceColor.array[q*3+k]=C[i*3+k];for(const X of e.X)for(let k=0;k<X.k;k++)X.a.array[q*X.k+k]=X.src[i*X.k+k];q++;}
        e.dirty=false;this.push(e,q);continue;}
      if(e.small)continue;if(e.dirty){this.bucket(e);e.dirty=false;}else if(!moved)continue;
      let q=0;const O2=e.mesh.instanceMatrix.array,near=70;for(const c of e.cells){const d=Math.hypot(c.x-P.x,c.z-P.z);if(d-c.r>e.R)continue;if(Math.hypot(c.x-fx,c.z-fz)-c.r>near){s.center.set(c.x,c.y,c.z);s.radius=c.r;if(!this.fr.intersectsSphere(s))continue;}
        O2.set(e.SM.subarray(c.a*16,c.b*16),q*16);if(e.SC)e.mesh.instanceColor.array.set(e.SC.subarray(c.a*3,c.b*3),q*3);e.X.forEach((x,k)=>x.a.array.set(e.SX[k].subarray(c.a*x.k,c.b*x.k),q*x.k));q+=c.b-c.a;}
      this.push(e,q);
    }
  }
}
