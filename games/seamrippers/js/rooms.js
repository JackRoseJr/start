// Room builder: a 10 x 8 floor of 7-unit squares, pieces that snap to it, and seven styles of room.
import { LEVELS } from './levels.js';
import { LEVELS2 } from './levels2.js';
import { LEVELS3 } from './levels3.js';
import { LEVELS4 } from './levels4.js';
export const CELL=7, GW=10, GH=8;
const Q=Math.PI/2; const sky=id=>[...LEVELS,...LEVELS2,...LEVELS3,...LEVELS4].find(l=>l.id===id).sky;
// floor, wall, ramp material and colour, trim
export const THEMES=[
 {n:'Attic',sky:'attic',f:['attic',0xffffff],w:['attic',0xa89b90],r:['card',0xffffff,0xd8c8b4],t:['steel',0xffffff]},
 {n:'Toy shop',sky:'toyshop',f:['birch',0xd8b48a],w:['paper',0x7f8fa6],r:['plastic',0x2f86d8,0x235f9c],t:['plastic',0xffd23f]},
 {n:'Snowy garden',sky:'snow',f:['snow',0xffffff],w:['snow',0xffffff],r:['snow',0xffffff,0xd8e4f4],t:['plastic',0xbfe4ff]},
 {n:'Playground',sky:'playground',f:['rubber',0xb8674a],w:['walnut',0xd8b898],r:['birch',0xffffff,0xd8c0a0],t:['enamel',0xe0503a]},
 {n:'Launderette',sky:'laundry',f:['tile',0xd8e4e6],w:['tile',0x9fd0d8],r:['enamel',0xf4f6f6,0xb8c8cc],t:['steel',0xffffff]},
 {n:'Cake window',sky:'bakery',f:['canvas',0xf4eee4],w:['paper',0xf4d8dc],r:['plastic',0xf6c8d4,0xc87a92],t:['plastic',0xffffff]},
 {n:'Dining car',sky:'train',f:['felt',0x7a2436],w:['walnut',0xf0c8a0],r:['walnut',0xffd8b0,0xc8a080],t:['brass',0xffffff]},
 {n:'Clouds',sky:'cloud',f:['cloud',0xf4f0fa],w:['cloud',0xffffff],r:['ticking',0xffffff,0xd8dcec],t:['felt',0x4a68a8]},
 {n:'Moon, half gravity',sky:'moon',grav:.52,f:['moon',0xffffff],w:['moon',0xe0e0e4],r:['steel',0xc8d4e8,0x6a7690],t:['gold',0xffffff]},
 {n:'Under the sea',sky:'deep',f:['sand',0xd8e4d0],w:['walnut',0x9ab0a0],r:['porcelain',0xffd0d8,0xd8a8b0],t:['lacquer',0xff7a8a]},
 {n:'High street, raining',sky:'high',wet:1,f:['rubber',0x74787e],w:['brick',0xd8a890],r:['corr',0xf4f0e6,0x8a8078],t:['enamel',0xe8402c]}];
// each piece is drawn around the middle of its square, facing local -z
export const PIECES=[
 {id:'quarter',n:'Quarter pipe',b:(b,t)=>b.quarter(0,0,1.1,7,3.6,{m:t.r[0],c:t.r[1],cs:t.r[2],deck:1,cm:t.t[0],cc:t.t[1]})},
 {id:'big',n:'Big quarter',b:(b,t)=>b.quarter(0,0,1.9,7,4.8,{m:t.r[0],c:t.r[1],cs:t.r[2],deck:.6,cm:t.t[0],cc:t.t[1]})},
 {id:'kicker',n:'Kicker',b:(b,t)=>b.fun(0,0,2,5,1.4,4,.2,0,{m:t.r[0],c:t.r[1],cs:t.r[2],name:'Kicker'})},
 {id:'table',n:'Table ramp',b:(b,t)=>b.fun(0,0,3.5,6,1.3,2.4,2.2,2.4,{m:t.r[0],c:t.r[1],cs:t.r[2],name:'Table ramp',rail:true})},
 {id:'spine',n:'Spine',b:(b,t)=>b.spine(0,0,0,7,2.6,{m:t.r[0],c:t.r[1],cm:t.t[0],cc:t.t[1]})},
 {id:'bowl',n:'Sunken pool',hole:1,b:(b,t)=>b.bowl(0,-2.6,0,.9,.9,.85,2.4,{frame:[3.5,3.5],vert:.2,m:t.r[0]==='snow'?'plastic':t.r[0],c:t.r[0]==='snow'?0xb8e2f4:t.r[1],md:t.f[0],cd:t.f[1],cm:t.t[0],cc:t.t[1],name:'Pool'})},
 {id:'rail',n:'Rail',b:(b,t)=>b.rail([[0,1,3.4],[0,1,-3.4]],{m:t.t[0],c:t.t[1],r:.1,name:'Rail'})},
 {id:'curve',n:'Curved rail',b:(b,t)=>{const p=[];for(let i=0;i<=10;i++){const a=i/10*Q;p.push([3.5-3.5*Math.cos(a),1,3.5-3.5*Math.sin(a)]);}b.rail(p,{m:t.t[0],c:t.t[1],r:.1,name:'Curved rail'});}},
 {id:'ledge',n:'Ledge',b:(b,t)=>b.box(0,0,0,1.6,.8,6.8,{m:'concrete',rail:'z',name:'Ledge'})},
 {id:'books',n:'Book steps',b:b=>{b.book(0,0,0,6,.55,5,{c:0x274b7a,name:'Atlas'});b.book(0,.55,-.7,4.6,.55,3.6,{c:0x8c2f39,name:'Cookbook'});}},
 {id:'case',n:'Suitcase',b:b=>b.suitcase(0,0,0,5,1.3,3.4,0xa8553a,{})},
 {id:'umbrella',n:'Umbrella',b:b=>b.umbrella([0,1.1,3],[0,1.1,-3.2],0xe8b13a,{c2:0x24447a})},
 {id:'spool',n:'Thread spool',b:b=>b.spool(0,0,0,2.2,1.3,0xe0445a,{})},
 {id:'gift',n:'Present',b:b=>b.gift(0,0,0,4,1.1,4,0x2f7f5a,0xf4d27a,{rail:true,bow:false})},
 {id:'belt',n:'Moving belt',b:b=>b.belt(0,0,0,4.4,7,{sp:4.5})},
 {id:'pipe',n:'Full pipe',b:(b,t)=>b.pipe(0,0,0,3.4,7,{m:'enamel',c:0xf4f0e6,mo:t.r[0],co:t.r[1]})},
 {id:'bumper',n:'Bumper',b:b=>b.bumper(0,0,1.7,0xff4a6a,{})},
 {id:'tramp',n:'Trampoline',b:(b,t)=>b.tramp(0,0,0,5,5,{})},
 {id:'fan',n:'Updraft',b:b=>b.fan(0,0,2.6,9,40,{})},
 {id:'gear',n:'Turning gear',b:b=>b.gear(0,0,0,3,.8,.7,{})},
 {id:'zip',n:'Washing line',b:b=>b.zip([[0,3.9,3.3],[0,3.4,-3.3]],{})},
 {id:'block',n:'Toy block',b:b=>b.block(0,0,0,3,0x4f9d73,{rail:true,name:'Toy block'})},
 {id:'lamp',n:'Lamp',b:b=>{b.lathe(0,0,0,[[1.1,0],[1.2,.3],[.3,.7],[.25,5]],{m:'brass',cr:.8});b.lathe(0,4.8,0,[[2,0],[1.1,2]],{m:'canvas',c:0xffe2b0,solid:false});b.bulb(0,5.4,0,.5,0xffd09a,6);}},
 {id:'start',n:'Start here',b:b=>{b.box(0,0,0,2.4,.02,3.4,{m:'plastic',c:0xd8233e,bevel:0,solid:false});b.box(0,.02,-1.2,1.2,.02,.6,{m:'plastic',c:0xffffff,bevel:0,solid:false});}}];
export const pieceOf=id=>PIECES.find(p=>p.id===id);
export const at=(x,z)=>[(x-GW/2+.5)*CELL,(z-GH/2+.5)*CELL];
export const blankRoom=i=>({n:'Room '+(i+1),t:i%THEMES.length,c:[]});
export const sampleRooms=()=>[{n:'First night',t:0,c:[[0,2,'quarter',1],[0,3,'quarter',1],[0,4,'quarter',1],[0,5,'quarter',1],[9,2,'quarter',3],[9,3,'quarter',3],[9,4,'quarter',3],[9,5,'quarter',3],[4,0,'big',0],[5,0,'big',0],[4,3,'bowl',0],[2,5,'rail',1],[6,5,'table',1],[7,2,'books',0],[2,2,'umbrella',1],[5,7,'quarter',2],[4,7,'quarter',2],[2,3,'start',3]]},blankRoom(1),blankRoom(2)];
export function roomDef(r,i){ const t=THEMES[r.t]||THEMES[0],X=GW*CELL/2,Z=GH*CELL/2; return {id:'room'+i,name:r.n,where:'Built by you',kind:'room',need:0,time:120,hue:'#7a6ab0',par:12000,tip:'',sky:sky(t.sky),grav:t.grav?[t.grav,t.grav]:null,wx:t.wet?{a:LEVELS4[3].wx.a}:null,
  build(b){ b.bounds=[-X+.3,-Z+.3,X-.3,Z-.3]; const holes=r.c.filter(c=>pieceOf(c[2])?.hole).map(c=>{const [x,z]=at(c[0],c[1]);return [x-3.5,z-3.5,x+3.5,z+3.5];}); b.floor(-X,-Z,X,Z,0,holes,{m:t.f[0],c:t.f[1]}); const out=!!sky(t.sky).dome||!!sky(t.sky).snow; if(out){for(const [x,z,w,d] of [[0,-Z-.5,X*2+2,1],[0,Z+.5,X*2+2,1],[-X-.5,0,1,Z*2],[X+.5,0,1,Z*2]])b.box(x,0,z,w,1.6,d,{m:t.w[0],c:t.w[1]});b.floor(-120,-120,120,120,-.4,[[-X,-Z,X,Z]],{m:t.sky==='playground'?'turf':t.f[0],c:t.f[1],solid:false});}else b.walls(-X,-Z,X,Z,0,20,{m:t.w[0],c:t.w[1]});
    let st=null; for(const [x,z,id,ro] of r.c){ const p=pieceOf(id); if(!p)continue; const [px,pz]=at(x,z); b.at(px,0,pz,ro*Q,()=>p.b(b,t)); if(id==='start')st=[px,pz,ro*Q+Math.PI]; }
    if(st)b.start(st[0],0,st[1],st[2]); else b.start(0,0,0,0); b.start((st?st[0]:0)+2.4,0,st?st[1]:0,st?st[2]:0); b.cams=[[-X*.7,11,Z*.8],[X*.7,11,-Z*.7],[0,12,Z*.9],[0,9,0]]; } }; }
// keep pasted or saved rooms to things the builder can really make
export const cleanRoom=(r,i)=>{ const o=blankRoom(i); if(!r||!Array.isArray(r.c))return o; o.n=String(r.n||o.n).replace(/[^\p{L}\p{N} '!-]/gu,'').slice(0,18)||o.n; o.t=Math.max(0,Math.min(THEMES.length-1,r.t|0)); const seen={}; for(const c of r.c.slice(0,80)){ if(!Array.isArray(c))continue; const x=c[0]|0,z=c[1]|0; if(x<0||z<0||x>=GW||z>=GH||!pieceOf(c[2])||seen[x+','+z])continue; seen[x+','+z]=1; o.c.push([x,z,c[2],(c[3]|0)&3]); } return o; };
