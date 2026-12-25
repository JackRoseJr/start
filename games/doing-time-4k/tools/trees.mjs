globalThis.document={createElementNS:()=>({addEventListener(){},removeEventListener(){},set src(v){}}),createElement:()=>({getContext:()=>null})}; globalThis.self=globalThis;
const { Tree, TreePreset } = await import('@dgreenheck/ez-tree'); import fs from 'fs';
console.log(Object.keys(TreePreset));
const out=[],bufs=[];let off=0;
const add=(a)=>{const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength);const p=(4-b.length%4)%4;bufs.push(b,Buffer.alloc(p));const o=off;off+=b.length+p;return [o,a.length];};
for(const [name,preset,seed,H] of [['oak','Oak Medium',11,1],['ash','Ash Medium',27,1],['aspen','Aspen Medium',5,1]]){
 const t=new Tree(); t.loadPreset(preset); t.options.seed=seed; const o=t.options; for(const k in o.branch.sections){o.branch.sections[k]=Math.max(3,Math.round(o.branch.sections[k]*0.55));} for(const k in o.branch.segments)o.branch.segments[k]=Math.max(3,Math.round(o.branch.segments[k]*(k==0?.9:.6))); t.generate();
 const e={name}; for(const [k,m] of [['b',t.branchesMesh],['l',t.leavesMesh]]){const g=m.geometry,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,I=g.index; g.computeBoundingBox(); const bb=g.boundingBox; if(k=='b')e.h=bb.max.y; e[k]={bb:[...bb.min.toArray(),...bb.max.toArray()]};
  const n=P.count,pp=new Int16Array(n*4),nn=new Int8Array(n*4),uu=new Int16Array(n*2); const s=32000/80; for(let i=0;i<n;i++){pp[i*4]=P.getX(i)*s;pp[i*4+1]=P.getY(i)*s;pp[i*4+2]=P.getZ(i)*s;nn[i*4]=N.getX(i)*127;nn[i*4+1]=N.getY(i)*127;nn[i*4+2]=N.getZ(i)*127;uu[i*2]=Math.max(-32000,Math.min(32000,U.getX(i)*1024));uu[i*2+1]=Math.max(-32000,Math.min(32000,U.getY(i)*1024));}
  e[k].p=add(pp);e[k].n=add(nn);e[k].u=add(uu);e[k].i=add(n>65535?new Uint32Array(I.array):new Uint16Array(I.array));e[k].w=n>65535?4:2;console.log(name,k,n,I.count/3,e[k].bb.map(v=>v.toFixed(1)).join(' '));}
 out.push(e);}
import zlib from 'zlib'; const h=Buffer.from(JSON.stringify(out)); const pad=Buffer.alloc((4-(h.length)%4)%4,32); const hl=Buffer.alloc(4); hl.writeUInt32LE(h.length+pad.length); const z=zlib.gzipSync(Buffer.concat([hl,h,pad,...bufs]),{level:9}); fs.writeFileSync('trees.bin',z); console.log(z.length);
