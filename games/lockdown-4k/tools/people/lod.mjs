// node lod.mjs in.json : simplifies index lists with uv/normal-aware error, keeps vertices
import {MeshoptSimplifier as S} from 'meshoptimizer';import fs from 'fs';await S.ready;
const j=JSON.parse(fs.readFileSync(process.argv[2])),b=fs.readFileSync(j.bin),ab=b.buffer.slice(b.byteOffset,b.byteOffset+b.length);
const P=new Float32Array(ab,0,j.n*3),A=new Float32Array(ab,j.n*12,j.n*5);let o=j.n*32;const out=[];
for(const p of j.parts){const I=new Uint32Array(ab,o,p.count);o+=p.count*4;const r=[];for(const t of p.targets){let idx=I;if(t<I.length){const lock=null;[idx]=S.simplifyWithAttributes(I,P,3,A,5,[.35,.35,.35,p.uw??1.2,p.uw??1.2],lock,Math.floor(t/3)*3,p.err??.08,p.border?['LockBorder']:[]);if(idx.length>t*1.6&&p.sloppy!==false){try{const[q]=S.simplifySloppy(I,P,3,null,Math.floor(t/3)*3,.2);if(q.length>=t*.4)idx=q}catch(e){}}}r.push(Array.from(idx))}out.push(r)}
fs.writeFileSync(j.out,JSON.stringify(out));
