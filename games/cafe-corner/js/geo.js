// Unpacks the models: quantised positions, normals, colours and baked corner shade, one mesh per material.
import * as THREE from 'three';
import {mat} from './mats.js';
export const u8=s=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<a.length;i++)a[i]=b.charCodeAt(i);return a;};
const L={};
function unpack(p){return p.m.map(q=>{const n=q.n,g=new THREE.BufferGeometry(),P=new Uint16Array(u8(q.p).buffer),v=new Float32Array(n*3),U=new Uint16Array(u8(q.uv).buffer),t=new Float32Array(n*2);
    for(let i=0;i<n;i++){for(let k=0;k<3;k++)v[i*3+k]=p.lo[k]+P[i*3+k]/65535*(p.hi[k]-p.lo[k]);for(let k=0;k<2;k++)t[i*2+k]=q.ul[k]+U[i*2+k]/65535*(q.uh[k]-q.ul[k]);}
    g.setAttribute('position',new THREE.BufferAttribute(v,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(u8(q.nr).buffer),4,true));g.setAttribute('uv',new THREE.BufferAttribute(t,2));
    if(q.c){const c=u8(q.c),o=new Uint8Array(c.length);for(let i=0;i<c.length;i++)o[i]=Math.round(c[i]*c[i]/255);/* square-root coded */const f=new Float32Array(c.length);for(let i=0;i<c.length;i++)f[i]=(c[i]/255)**2;g.setAttribute('color',new THREE.BufferAttribute(f,3));}
    if(q.ao)g.setAttribute('ao',new THREE.BufferAttribute(u8(q.ao),1,true));const I=u8(q.i).buffer;g.setIndex(new THREE.BufferAttribute(q.w?new Uint32Array(I):new Uint16Array(I),1));g.computeBoundingSphere();g.computeBoundingBox();return{k:q.k,g,c:!!q.c,a:!!q.ao};});}
export async function load(f,url='assets/geo/'){const d=await(await fetch(url+f+'.json')).json();for(const k in d)if(k==='shell')L.shell=d.shell;else L[k]=d[k];return d;}
export const parts=k=>{if(!L[k])throw new Error('no model '+k);if(!Array.isArray(L[k]))L[k]=unpack(L[k]);return L[k];};
export const has=k=>!!L[k];
const NOCAST=/^(glass|water|emit|bulb|ice)/;
// a model as a group of meshes. swap: {material: replacement}
export function make(k,{zone='in',swap={},own={},cast=true,receive=true}={}){const G=new THREE.Group();G.name=k;for(const p of parts(k)){const n=swap[p.k]||p.k,m=new THREE.Mesh(p.g,mat(n,zone,p.c,p.a,own[p.k]||''));m.name=p.k;m.castShadow=cast&&!NOCAST.test(p.k);m.receiveShadow=receive&&!/^(emit|bulb)/.test(p.k);if(/^glass|^water|^ice/.test(p.k))m.renderOrder=p.k==='water'?3:4;G.add(m);}return G;}
// many copies at once
export function many(k,mats,{zone='in',swap={},cast=true,own={}}={}){const G=new THREE.Group();G.name=k;for(const p of parts(k)){const m=new THREE.InstancedMesh(p.g,mat(swap[p.k]||p.k,zone,p.c,p.a,own[p.k]||''),mats.length);mats.forEach((x,i)=>m.setMatrixAt(i,x));m.castShadow=cast&&!NOCAST.test(p.k);m.receiveShadow=true;m.frustumCulled=false;if(/^glass|^water|^ice/.test(p.k))m.renderOrder=4;G.add(m);}return G;}
export const at=(x,y,z,ry=0,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),ry),new THREE.Vector3(s,s,s));
export function shell(){const S=L.shell,G=new THREE.Group();for(const k in S){const d=S[k],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(d.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(d.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(d.uv,2));g.setAttribute('lmuv',new THREE.Float32BufferAttribute(d.lm,2));g.setIndex(d.i);const m=new THREE.Mesh(g,mat(k));m.name=k;m.receiveShadow=true;G.add(m);}return G;}
