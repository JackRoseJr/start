/** Building fronts. Each style is a few hand-painted bays (ground floor, upper floor, a variation) packed in a texture array with relief,
 *  repeated at real size over every wall, with an actual room drawn behind each pane of glass. */
import * as THREE from 'three';
import {RNG,hash3} from './core.js';
import {patch,GU} from './gfx.js';

const S=512;
/** One bay of wall being painted: colour, height and a mask (red = takes the building's paint, green = glass, blue = roughness). */
class Bay{
  constructor(seed){const c=()=>{const k=document.createElement('canvas');k.width=k.height=S;return k.getContext('2d',{willReadFrequently:true});};this.c=c();this.h=c();this.m=c();this.r=new RNG(seed);}
  rect(x,y,w,h,col,ht,o={}){const g=this.c;g.fillStyle=col;g.fillRect(x,y,w,h);if(ht!==undefined&&ht!==null){this.h.fillStyle='rgb('+ht+','+ht+','+ht+')';this.h.fillRect(x,y,w,h);}
    this.m.fillStyle='rgb('+(o.t?255:0)+','+(o.g?255:0)+','+(o.rough===undefined?210:o.rough)+')';this.m.fillRect(x,y,w,h);}
  shade(x,y,w,h,a,b,horiz){const g=this.c,gr=horiz?g.createLinearGradient(x,0,x+w,0):g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(1,'rgba(0,0,0,'+b+')');g.fillStyle=gr;g.fillRect(x,y,w,h);}
  bricks(x,y,w,h,bw,bh,o={}){const r=this.r;this.rect(x,y,w,h,o.mortar||'#b5aea2',118,{t:0});let row=0;
    for(let yy=y;yy<y+h-1;yy+=bh,row++)for(let xx=x+(row%2?-bw/2:0);xx<x+w;xx+=bw){const l=(o.l||208)+r.range(-26,26),a=Math.max(x,xx+1),b=Math.min(x+w,xx+bw-1);if(b-a<2)continue;const q=r.next()<.07?.72:1;
      this.rect(a,yy+1,b-a,Math.min(bh-2,y+h-yy-1),'rgb('+(l*q|0)+','+((l-4)*q|0)+','+((l-8)*q|0)+')',150+r.range(-8,8)|0,{t:1,rough:225});}}
  ashlar(x,y,w,h,bw,bh,o={}){const r=this.r;this.rect(x,y,w,h,'#8f897d',112,{t:1});let row=0;for(let yy=y;yy<y+h-1;yy+=bh,row++)for(let xx=x+(row%2?-bw/2:0);xx<x+w;xx+=bw){const l=222+r.range(-12,10)|0,a=Math.max(x,xx+1.5),b=Math.min(x+w,xx+bw-1.5);if(b-a<2)continue;this.rect(a,yy+1.5,b-a,Math.min(bh-3,y+h-yy-1.5),'rgb('+l+','+(l-3)+','+(l-9)+')',(o.ht||150)+r.range(-5,5)|0,{t:1,rough:205});}this.speck(x,y,w,h,900,.05);}
  plain(x,y,w,h,l,ht,o={}){this.rect(x,y,w,h,'rgb('+l+','+l+','+(l-4)+')',ht,Object.assign({t:1},o));this.speck(x,y,w,h,w*h/260|0,o.sp||.05);}
  boards(x,y,w,h,st,o={}){const r=this.r;for(let yy=y;yy<y+h;yy+=st){const l=222+r.range(-10,8)|0;for(let k=0;k<st;k++){const ht=118+k/st*50|0;this.rect(x,yy+k,w,1,'rgb('+l+','+l+','+(l-3)+')',ht,{t:o.t===undefined?1:o.t,rough:185});}this.c.fillStyle='rgba(0,0,0,.34)';this.c.fillRect(x,yy,w,2);}this.speck(x,y,w,h,500,.05);}
  planks(x,y,w,h,st,col,o={}){const r=this.r;for(let xx=x;xx<x+w;xx+=st){const l=r.range(.82,1.08);this.rect(xx,y,st,h,mul(col,l),146,{t:o.t||0,rough:215});this.rect(xx,y,2,h,mul(col,.4),104,{t:o.t||0});for(let i=0;i<9;i++){this.c.fillStyle='rgba(0,0,0,'+r.range(.03,.12)+')';this.c.fillRect(xx+3+r.next()*(st-5),y+r.next()*h,1.2,r.range(20,120));}}}
  speck(x,y,w,h,n,a){const g=this.c,r=this.r;for(let i=0;i<n;i++){g.fillStyle='rgba('+(r.next()<.5?'0,0,0':'255,255,255')+','+(r.next()*a)+')';const q=1+r.next()*2.4;g.fillRect(x+r.next()*w,y+r.next()*h,q,q);}}
  streaks(n,a){const g=this.c,r=this.r;for(let i=0;i<n;i++){const x=r.next()*S,y=r.next()*S*.6,l=r.range(60,280),gr=g.createLinearGradient(0,y,0,y+l);gr.addColorStop(0,'rgba(40,34,24,'+a+')');gr.addColorStop(1,'rgba(40,34,24,0)');g.fillStyle=gr;g.fillRect(x,y,r.range(2,9),l);}}
  /** A window: reveal, frame, glass with glazing bars. o: {f frame colour, fw, nx, ny, sash, sill, lintel} */
  win(x,y,w,h,o={}){const f=o.f||'#e9e5da',fw=o.fw||9;this.rect(x-5,y-5,w+10,h+10,'#1f1d1b',60,{});this.rect(x,y,w,h,f,96,{rough:120});
    this.rect(x+fw,y+fw,w-2*fw,h-2*fw,'#1b2228',52,{g:1,rough:18});const nx=o.nx||1,ny=o.ny||1,b=o.b||5;
    for(let i=1;i<nx;i++)this.rect(x+fw+(w-2*fw)*i/nx-b/2,y+fw,b,h-2*fw,f,84,{rough:120});for(let i=1;i<ny;i++)this.rect(x+fw,y+fw+(h-2*fw)*i/ny-b/2,w-2*fw,b,f,84,{rough:120});
    if(o.sash)this.rect(x+fw,y+h*.5-5,w-2*fw,10,f,100,{rough:120});this.shade(x-5,y-5,w+10,20,.6,0);
    if(o.sill){this.rect(x-14,y+h+5,w+28,o.sill,o.sc||'#cfc8b8',205,{rough:200});this.shade(x-14,y+h+5+o.sill,w+28,14,.42,0);}
    if(o.lintel){this.rect(x-12,y-5-o.lintel,w+24,o.lintel,o.sc||'#cfc8b8',182,{rough:200});}}
}
function mul(hex,k){const n=parseInt(hex.slice(1),16);return 'rgb('+[(n>>16)&255,(n>>8)&255,n&255].map(v=>Math.min(255,v*k|0)).join(',')+')';}
const acUnit=(b,x,y)=>{b.rect(x,y,96,58,'#c9c9c4',228,{rough:140});for(let i=0;i<7;i++)b.rect(x+8,y+9+i*6,80,2.5,'#77787a',205,{});b.shade(x,y+58,96,30,.5,0);b.rect(x+2,y+52,92,6,'#9a9a96',228,{});};
const shopfront=(b,y,o={})=>{const f=o.f||'#2b2d30';b.rect(0,y,S,S-y,f,120,{rough:110});b.rect(12,y+14,S-24,S-y-74,'#1b2228',60,{g:1,rough:14});b.rect(S/2-5,y+14,10,S-y-74,f,112,{rough:100});b.rect(12,y+76,S-24,8,f,108,{rough:100});b.rect(0,S-60,S,60,o.base||'#3a3835',150,{rough:170});b.rect(0,S-62,S,6,o.f||'#565a5e',165,{});b.shade(12,y+14,S-24,26,.55,0);};

/** The styles. size: [bay width, floor height, ground-floor height] in metres. paint: [ground, upper, variation]. */
const STYLES={
  tenement:{size:[3.3,3.35,4],paint:[
    b=>{b.ashlar(0,0,S,S,170,64);b.win(120,90,272,318,{nx:2,ny:2,f:'#3a4a44',fw:12,sill:18,lintel:26});b.rect(0,0,S,34,'#cfc6b4',208,{rough:190});b.shade(0,34,S,30,.5,0);b.rect(0,S-46,S,46,'#6d675d',170,{});b.streaks(6,.2);},
    b=>{b.bricks(0,0,S,S,43,15);b.win(146,112,220,300,{nx:1,ny:1,sash:1,f:'#e4dfd2',fw:12,sill:20,lintel:30});b.streaks(9,.17);},
    b=>{b.bricks(0,0,S,S,43,15);b.win(146,112,220,300,{nx:1,ny:1,sash:1,f:'#e4dfd2',fw:12,sill:20,lintel:30});acUnit(b,208,354);b.streaks(14,.2);}]},
  stone:{size:[3.6,3.5,4.4],paint:[
    b=>{b.ashlar(0,0,S,S,256,86,{ht:172});b.win(112,76,288,360,{nx:2,ny:3,f:'#28303a',fw:14,lintel:34,sc:'#d6cfbf'});b.rect(0,0,S,28,'#d2cbbb',214,{t:1});b.shade(0,28,S,34,.5,0);b.streaks(6,.18);},
    b=>{b.ashlar(0,0,S,S,170,72);b.rect(122,60,268,404,'#d9d2c2',176,{t:1});b.win(150,88,212,336,{nx:2,ny:3,f:'#e8e3d6',fw:11,sill:24,sc:'#d9d2c2'});b.rect(110,40,292,24,'#ddd6c6',222,{t:1});b.shade(110,64,292,22,.45,0);b.streaks(8,.16);},
    b=>{b.ashlar(0,0,S,S,170,72);b.rect(122,60,268,404,'#d9d2c2',176,{t:1});b.win(150,88,212,336,{nx:2,ny:3,f:'#e8e3d6',fw:11});b.rect(110,40,292,24,'#ddd6c6',222,{t:1});b.rect(96,424,320,22,'#cfc8b8',232,{t:1});for(let i=0;i<11;i++)b.rect(104+i*29,330,7,96,'#22242a',215,{rough:120});b.rect(98,322,316,9,'#22242a',222,{rough:120});b.streaks(8,.16);}]},
  modern:{size:[4.2,3.3,4],paint:[
    b=>{b.plain(0,0,S,S,205,140);shopfront(b,70,{f:'#4a4e53'});b.rect(0,0,60,S,'#c5c3bc',190,{t:1});b.streaks(5,.2);},
    b=>{b.plain(0,0,S,S,214,150);for(const y of [0,330])b.rect(0,y,S,3,'#6c6a64',100,{t:1});b.rect(0,0,3,S,'#6c6a64',100,{t:1});b.win(14,120,484,206,{nx:3,ny:1,f:'#54585d',fw:10,b:8,sill:12,sc:'#b9b7b0'});b.streaks(12,.2);},
    b=>{b.plain(0,0,S,S,214,150);for(const y of [0,330])b.rect(0,y,S,3,'#6c6a64',100,{t:1});b.win(14,120,300,206,{nx:2,ny:1,f:'#54585d',fw:10,b:8,sill:12,sc:'#b9b7b0'});b.rect(330,70,168,390,'#1f2226',60,{});b.win(342,82,144,366,{nx:1,ny:1,f:'#54585d',fw:9});b.rect(318,452,194,26,'#b2b0a8',235,{t:1});for(let i=0;i<9;i++)b.rect(324+i*21,340,6,112,'#3a3d42',218,{});b.rect(318,332,190,9,'#3a3d42',226,{});b.streaks(12,.2);}]},
  loft:{size:[4.4,3.9,4.4],paint:[
    b=>{b.bricks(0,0,S,S,43,15,{l:190});b.win(70,70,372,372,{nx:4,ny:4,f:'#23262a',fw:10,b:6,lintel:26,sc:'#8d867a'});b.rect(0,S-44,S,44,'#5b564e',172,{});b.streaks(10,.24);},
    b=>{b.bricks(0,0,S,S,43,15,{l:190});b.win(56,86,400,350,{nx:5,ny:4,f:'#23262a',fw:9,b:6,sill:20,lintel:24,sc:'#8d867a'});b.streaks(14,.22);},
    b=>{b.bricks(0,0,S,S,43,15,{l:190});b.win(56,86,400,350,{nx:5,ny:4,f:'#5a4a3c',fw:9,b:6,sill:20,lintel:24,sc:'#8d867a'});b.rect(236,90,180,150,'#77808a',70,{rough:90});b.streaks(16,.25);}]},
  glass:{size:[3,3.6,5.2],paint:[
    b=>{b.rect(0,0,S,S,'#2a2e33',120,{rough:80});b.rect(10,52,S-20,S-76,'#1b2228',70,{g:1,rough:8});b.rect(S/2-4,52,8,S-76,'#8c949c',150,{rough:70});b.rect(0,0,S,46,'#a8b0b8',190,{rough:80});b.shade(10,52,S-20,30,.5,0);b.rect(10,190,S-20,7,'#8c949c',140,{rough:70});},
    b=>{b.rect(0,0,S,S,'#8b949d',150,{t:1,rough:60});b.rect(9,96,S-18,S-104,'#1b2228',90,{g:1,rough:8});b.rect(9,8,S-18,80,'#56626d',96,{t:1,rough:40});b.rect(S/2-3,96,6,S-104,'#8b949d',140,{t:1,rough:60});},
    b=>{b.rect(0,0,S,S,'#8b949d',150,{t:1,rough:60});b.rect(9,96,S-18,S-104,'#1b2228',90,{g:1,rough:8});b.rect(9,8,S-18,80,'#56626d',96,{t:1,rough:40});b.rect(S/2-3,96,6,S-104,'#8b949d',140,{t:1,rough:60});b.rect(12,96,S/2-18,150,'#cfccc2',96,{rough:200});}]},
  pier:{size:[3.4,3.5,5],paint:[
    b=>{b.ashlar(0,0,S,S,256,100,{ht:176});b.win(104,80,304,372,{nx:3,ny:3,f:'#6d5a34',fw:12,b:7});b.rect(0,0,S,36,'#d8d0be',218,{t:1});b.shade(0,36,S,34,.5,0);},
    b=>{b.plain(0,0,S,S,218,186);b.rect(112,0,288,S,'#5d5a55',96,{t:1,rough:180});b.win(134,96,244,296,{nx:2,ny:1,sash:1,f:'#3b3a38',fw:10});b.rect(134,410,244,70,'#6a665f',118,{t:1});for(let i=0;i<5;i++)b.rect(150+i*46,418,18,54,'#4d4a45',98,{t:1});for(const x of [40,64,436,460])b.rect(x,0,6,S,'#a39d90',160,{t:1});b.streaks(6,.15);},
    b=>{b.plain(0,0,S,S,218,186);b.rect(112,0,288,S,'#5d5a55',96,{t:1,rough:180});b.win(134,96,244,296,{nx:2,ny:1,sash:1,f:'#3b3a38',fw:10});b.rect(144,106,224,110,'#d8d2c2',62,{rough:210});b.rect(134,410,244,70,'#6a665f',118,{t:1});for(const x of [40,64,436,460])b.rect(x,0,6,S,'#a39d90',160,{t:1});b.streaks(6,.15);}]},
  siding:{size:[4,2.9,3],paint:[
    b=>{b.boards(0,0,S,S,26);b.rect(84,96,44,266,'#33433f',176,{rough:170});b.rect(384,96,44,266,'#33433f',176,{rough:170});for(let i=0;i<14;i++)for(const x of [88,388])b.rect(x,104+i*18,36,3,'#1f2a27',150,{});b.win(146,96,220,266,{nx:2,ny:2,f:'#f1ede2',fw:14,b:7,sill:16,sc:'#f1ede2'});b.rect(0,S-58,S,58,'#8a8378',166,{});b.streaks(4,.12);},
    b=>{b.boards(0,0,S,S,26);b.win(156,104,200,244,{nx:2,ny:2,f:'#f1ede2',fw:14,b:7,sill:16,sc:'#f1ede2'});b.streaks(4,.12);},
    b=>{b.boards(0,0,S,S,26);b.win(96,104,320,220,{nx:3,ny:2,f:'#f1ede2',fw:14,b:7,sill:16,sc:'#f1ede2'});b.streaks(5,.12);}]},
  ware:{size:[6,4.4,4.6],paint:[
    b=>{for(let x=0;x<S;x+=16){b.rect(x,0,8,S,'#cfcdc7',170,{t:1,rough:150});b.rect(x+8,0,8,S,'#a9a7a1',118,{t:1,rough:150});}b.rect(0,S-110,S,110,'#8b867c',170,{});b.speck(0,S-110,S,110,900,.12);b.streaks(26,.32);const g=b.c;g.fillStyle='rgba(130,64,28,.24)';for(let i=0;i<16;i++)g.fillRect(b.r.next()*S,b.r.next()*200,5,b.r.range(60,260));},
    b=>{for(let x=0;x<S;x+=16){b.rect(x,0,8,S,'#cfcdc7',170,{t:1,rough:150});b.rect(x+8,0,8,S,'#a9a7a1',118,{t:1,rough:150});}b.win(60,120,392,150,{nx:6,ny:2,f:'#4a4d50',fw:8,b:5});b.streaks(24,.3);},
    b=>{for(let x=0;x<S;x+=16){b.rect(x,0,8,S,'#cfcdc7',170,{t:1,rough:150});b.rect(x+8,0,8,S,'#a9a7a1',118,{t:1,rough:150});}for(let i=0;i<9;i++)b.rect(150,150+i*14,212,8,'#6b6d6f',190,{});b.streaks(30,.34);}]},
  // ---- the other five towns
  weather:{size:[3.5,3.1,3.4],paint:[
    b=>{b.boards(0,0,S,S,24);b.win(120,70,272,330,{nx:3,ny:3,f:'#f6f4ec',fw:14,b:7,sill:18,sc:'#f6f4ec'});b.rect(0,S-70,S,70,'#7f8078',178,{});b.speck(0,S-70,S,70,600,.18);b.streaks(6,.2);},
    b=>{b.boards(0,0,S,S,24);b.win(152,104,208,284,{nx:2,ny:2,sash:1,f:'#f6f4ec',fw:15,b:6,sill:18,lintel:20,sc:'#f6f4ec'});b.streaks(8,.2);},
    b=>{b.boards(0,0,S,S,24);b.win(152,104,208,284,{nx:2,ny:2,sash:1,f:'#f6f4ec',fw:15,b:6,lintel:20,sc:'#f6f4ec'});b.rect(140,404,232,38,'#7a5a3c',226,{});for(let i=0;i<16;i++){b.c.fillStyle=['#d8432e','#f2c63a','#e8648a','#4e8a3c'][i%4];b.c.beginPath();b.c.arc(150+i*14,398+b.r.range(-7,7),9,0,7);b.c.fill();}b.streaks(6,.2);}]},
  adobe:{size:[4.2,3.4,3.7],paint:[
    b=>{b.plain(0,0,S,S,226,150,{sp:.09});b.win(156,130,200,232,{nx:2,ny:2,f:'#2f8f8c',fw:15,b:7,sill:22,lintel:28,sc:'#6b4a2e'});b.c.fillStyle='rgba(120,66,34,.25)';b.c.fillRect(0,S-60,S,60);b.streaks(5,.12);},
    b=>{b.plain(0,0,S,S,226,150,{sp:.09});for(const x of [64,192,320,448]){b.rect(x-14,40,28,28,'#6a4629',240,{});b.shade(x-10,68,24,70,.4,0);}b.win(172,170,168,190,{nx:2,ny:2,f:'#2f8f8c',fw:14,b:6,sill:18,lintel:26,sc:'#6b4a2e'});b.streaks(5,.14);},
    b=>{b.plain(0,0,S,S,226,150,{sp:.09});for(const x of [64,192,320,448]){b.rect(x-14,40,28,28,'#6a4629',240,{});b.shade(x-10,68,24,70,.4,0);}b.streaks(8,.14);}]},
  chalet:{size:[3.8,3,3.3],paint:[
    b=>{b.plain(0,0,S,S,232,150);b.win(128,86,256,280,{nx:2,ny:3,f:'#5a3a22',fw:15,b:7,sill:18,lintel:24,sc:'#5a3a22'});b.rect(0,S-110,S,110,'#85878a',160,{});for(let y=S-110,k=0;y<S;y+=37,k++)for(let x=k%2?-40:0;x<S;x+=82)b.rect(x+2,y+2,78,33,mul('#9a9c9f',b.r.range(.8,1.1)),180+b.r.range(-12,12)|0,{});},
    b=>{b.planks(0,0,S,S,34,'#80552f');b.rect(92,100,50,250,'#2f5a3c',188,{});b.rect(370,100,50,250,'#2f5a3c',188,{});b.win(152,100,208,250,{nx:2,ny:2,f:'#f3eee0',fw:14,b:6});b.rect(130,372,252,42,'#5d3c22',232,{});for(let i=0;i<18;i++){b.c.fillStyle=['#d8302a','#f0c020','#e84a8a','#4e8a3c'][i%4];b.c.beginPath();b.c.arc(138+i*14,366+b.r.range(-8,8),9,0,7);b.c.fill();}},
    b=>{b.planks(0,0,S,S,34,'#80552f');b.rect(120,60,272,452,'#1d1a18',60,{});b.win(132,72,248,430,{nx:2,ny:3,f:'#f3eee0',fw:13,b:6});b.rect(0,392,S,14,'#5d3c22',240,{});for(let i=0;i<16;i++)b.rect(6+i*33,406,16,96,'#6e4727',222,{});b.rect(0,496,S,16,'#4a2f1a',236,{});}]},
  timber:{size:[3.6,2.9,3.2],paint:[
    b=>{b.bricks(0,0,S,S,43,15,{l:200});b.win(136,96,240,270,{nx:3,ny:3,f:'#f2ede0',fw:13,b:6,sill:18,lintel:22,sc:'#d6ccb6'});b.c.fillStyle='rgba(60,92,42,.5)';for(let i=0;i<60;i++){b.c.beginPath();b.c.arc(b.r.next()*70,b.r.range(150,512),b.r.range(5,14),0,7);b.c.fill();}},
    b=>{b.plain(0,0,S,S,236,140);const T='#3b2c20',q={rough:220};b.rect(0,0,S,34,T,192,q);b.rect(0,S-30,S,30,T,192,q);b.rect(0,0,30,S,T,196,q);b.rect(110,0,24,S,T,190,q);b.rect(378,0,24,S,T,190,q);b.rect(0,250,112,22,T,188,q);b.rect(400,250,112,22,T,188,q);b.win(146,96,220,276,{nx:3,ny:3,f:'#f2ede0',fw:12,b:5,sill:16,sc:T});},
    b=>{b.plain(0,0,S,S,236,140);const T='#3b2c20',q={rough:220};b.rect(0,0,S,34,T,192,q);b.rect(0,S-30,S,30,T,192,q);b.rect(0,0,30,S,T,196,q);b.rect(244,0,24,S,T,190,q);for(const c of [b.c,b.h,b.m]){c.strokeStyle=c===b.c?T:c===b.h?'rgb(188,188,188)':'rgb(0,0,220)';c.lineWidth=24;c.beginPath();c.moveTo(20,500);c.lineTo(250,20);c.moveTo(500,500);c.lineTo(262,20);c.stroke();}}]},
  stucco:{size:[4.4,3.3,4.2],paint:[
    b=>{b.plain(0,0,S,S,226,150);b.rect(0,0,S,104,'#e9e4d8',206,{t:0});b.shade(0,104,S,28,.45,0);shopfront(b,120,{f:'#c9ccd0',base:'#b9b2a4'});},
    b=>{b.plain(0,0,S,S,226,150,{sp:.07});b.win(66,120,380,220,{nx:3,ny:1,f:'#d8dadc',fw:12,b:8,sill:16,sc:'#d6cfc0'});b.streaks(5,.13);},
    b=>{b.plain(0,0,S,S,226,150,{sp:.07});b.win(66,120,380,220,{nx:3,ny:1,f:'#d8dadc',fw:12,b:8,sill:16,sc:'#d6cfc0'});acUnit(b,330,300);b.streaks(8,.16);}]},
  barn:{size:[5,4,4.2],paint:[
    b=>{b.planks(0,0,S,S,40,'#cfcac2',{t:1});b.rect(0,S-70,S,70,'#8b867c',172,{});b.streaks(9,.2);},
    b=>{b.planks(0,0,S,S,40,'#cfcac2',{t:1});b.win(170,150,172,180,{nx:2,ny:2,f:'#f4f0e4',fw:14,b:8});b.streaks(9,.2);},
    b=>{b.planks(0,0,S,S,40,'#cfcac2',{t:1});b.streaks(12,.22);}]}
};
/** Which styles a town uses for each size of building, with wall paints where the district does not set them. */
const KIT={
  city:{tower:[['glass',[0x9fb4c4,0x8ea6b8,0x7f97a4,0xa8b4b8,0x6f8a9c]],['pier',[0xcabfa8,0xb8ae9c,0xd4cab6,0xa89a88]],['stone',[0xd2c6ae,0xc2b8a4,0xb8ad9a]],['modern',[0xc6c2b8,0xb4b2aa,0xa8aaa8]]],
    mid:[['tenement',[0x9c5a44,0x8a4b3a,0xae7052,0x7c5044,0xb8886a,0x94654c]],['stone',[0xcfc2aa,0xbdb29c,0xd6ccb8]],['loft',[0x8e4c3a,0x7a4a3e,0x9c6248,0x6e5a50]],['modern',[0xbdb9ae,0xc9c2b2,0xa6a8a4]]],
    low:[['tenement',[0x9c5a44,0x8a4b3a,0xae7052,0x7c5044,0xc09070,0xa85f48]],['loft',[0x8e4c3a,0x7a4a3e,0x9c6248]],['modern',[0xc8c2b4,0xb6b4aa]],['stone',[0xcabda4,0xb8ad98]]],
    house:[['siding',[0xe6e0d0,0xb8c6cc,0xd8c9a0,0x9fb09a,0xc48c74,0xcfd4d4,0x8fa3b4,0xe0d2b8]],['tenement',[0xa8654c,0x94573f,0xb87c5e]]],
    ware:[['ware',[0x9aa3a6,0x8a8f88,0xa89a86,0x7d8c94,0x9c8272]],['loft',[0x7e4a3a,0x6e4a40,0x8a5a46]]]},
  port:{tower:[['weather']],mid:[['weather'],['stone',[0xb8bcbc,0xa8aeb0]]],low:[['weather']],house:[['weather']],ware:[['ware'],['stone',[0xa8a8a0,0x98988e]]]},
  desert:{tower:[['adobe']],mid:[['adobe']],low:[['adobe']],house:[['adobe']],ware:[['ware']]},
  mountain:{tower:[['chalet']],mid:[['chalet']],low:[['chalet']],house:[['chalet']],ware:[['barn',[0x8a6238,0x7a5530]]]},
  rural:{tower:[['timber']],mid:[['tenement',[0xb0684c,0xa05a40]]],low:[['timber'],['tenement',[0xb0684c,0xa05a40]]],house:[['timber']],ware:[['barn',[0xb0402e,0x9c3626,0x8e3a2c]]]},
  sprawl:{tower:[['stucco']],mid:[['stucco'],['glass',[0x9fb4c4,0x8ea6b8]]],low:[['stucco']],house:[['siding',[0xf0e6d2,0xdcd0bc,0xe4d8cc,0xcfd4d0]]],ware:[['ware',[0xd8d6ce,0xc4c8ca]]]}
};
/** Pick a style and wall colour for a building. Same building, same answer. */
export function dressBuilding(kit,b,tints,seed){
  const L=kit[b.cls]||kit.low,h=hash3(seed,b.bi,811)/4294967296,k=h<.46?0:h<.72?Math.min(1,L.length-1):h<.88?Math.min(2,L.length-1):L.length-1,[name,pal]=L[k],P=pal||tints;return {name,col:P[Math.floor(b.tint*P.length)%P.length]};
}

const cache={};
function atlas(scene,q){
  const key=scene+q;if(cache[key])return cache[key];
  const names=[...new Set(Object.values(KIT[scene]).flat().map(a=>a[0]))],n=names.length*3,s=q?512:256,A=new Uint8Array(s*s*4*n),N=new Uint8Array(s*s*4*n),size=[];
  names.forEach((nm,i)=>{size.push(new THREE.Vector4(...STYLES[nm].size,0));STYLES[nm].paint.forEach((fn,j)=>{
    const b=new Bay(hash3(i+1,j+3,nm.length*7));fn(b);
    const get=ctx=>{if(s===S)return ctx.getImageData(0,0,S,S).data;const c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d');g.drawImage(ctx.canvas,0,0,s,s);return g.getImageData(0,0,s,s).data;};
    const c=get(b.c),h=get(b.h),m=get(b.m),o=(i*3+j)*s*s*4,k=s/512*2.2;
    for(let y=0;y<s;y++){const sy=s-1-y;for(let x=0;x<s;x++){const p=(sy*s+x)*4,q2=o+(y*s+x)*4,l=h[(sy*s+(x+s-1)%s)*4],r=h[(sy*s+(x+1)%s)*4],u=h[(((sy+s-1)%s)*s+x)*4],d=h[(((sy+1)%s)*s+x)*4];
      A[q2]=c[p];A[q2+1]=c[p+1];A[q2+2]=c[p+2];A[q2+3]=m[p+1];
      N[q2]=Math.max(0,Math.min(255,128+(l-r)*k*.5));N[q2+1]=Math.max(0,Math.min(255,128+(d-u)*k*.5));N[q2+2]=m[p];N[q2+3]=m[p+2];}}
  });});
  const tx=(d,srgb)=>{const t=new THREE.DataArrayTexture(d,s,s,n);t.format=THREE.RGBAFormat;t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t;};
  while(size.length<8)size.push(new THREE.Vector4(3,3,3,0));
  return cache[key]={names,A:tx(A,true),N:tx(N,false),size};
}
export {KIT};
/** The wall material for a town. Needs an instanced attribute aSty = [style index, seed, ground-floor kind (0 plain, 1 lit shop), 0]. */
export function facadeMaterial(scene,high){
  const at=atlas(scene,high),m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9});m.userData.names=at.names;
  const U={uFA:{value:at.A},uFN:{value:at.N},uFS:{value:at.size}};
  patch(m,'facade'+(high?1:0),sh=>{
    Object.assign(sh.uniforms,U,{uTime_:GU.uTime});
    sh.vertexShader='attribute vec4 aSty;varying vec4 vFU;flat varying vec4 vSty;varying vec3 vFT;varying vec3 vFW;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      { vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vFT=abs(normal.x)>.5?vec3(0.,0.,-normal.x):vec3(normal.z,0.,0.);float w=dot(abs(vFT),sc);
        vFU=vec4((dot(position,vFT)+.5)*w,(position.y+.5)*sc.y,w,sc.y);vSty=vec4(aSty.xy,aSty.z,normal.x*3.1+normal.z*7.7);vFW=(instanceMatrix*vec4(position,1.)).xyz; }`);
    sh.fragmentShader=`precision highp sampler2DArray;uniform sampler2DArray uFA,uFN;uniform vec4 uFS[8];uniform float uWin,uShop,uTime_,uDetail;varying vec4 vFU;flat varying vec4 vSty;varying vec3 vFT;varying vec3 vFW;
float fh1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 fGlow;float fGlass;vec4 fN;
`+sh.fragmentShader.replace('#include <map_fragment>',`
    { int st=int(vSty.x+.5);vec4 sz=uFS[st];float W=vFU.z,H=vFU.w,u=vFU.x,v=vFU.y;
      float nb=max(1.,floor(W/sz.x+.5)),bw=W/nb,gh=min(sz.z,H),nf=max(1.,floor((H-gh)/sz.y+.5)),fh=(H-gh)/nf;if(H-gh<1.4){gh=H;fh=H;nf=1.;}
      float bx=u/bw,bi=floor(bx),fx=bx-bi,fi=0.,fy=v/gh,cellH=gh;
      if(v>gh){float t=(v-gh)/fh;fi=1.+floor(t);fy=fract(t);cellH=fh;}
      float h0=fh1(vec2(bi+vSty.y*91.,fi*7.+vSty.w)),h1=fh1(vec2(bi*3.+17.,fi+vSty.y*53.+vSty.w)),h2=fh1(vec2(bi+5.*fi+3.,vSty.y*71.+vSty.w));
      float lay=float(st*3)+(fi<.5?0.:h0<.2?2.:1.);
      vec2 uc=vec2(u/bw,v/cellH);vec2 gx=dFdx(uc),gy=dFdy(uc);if(length(fwidth(vec2(bi,fi)))>.0){gx=dFdx(vec2(u,v))/vec2(bw,cellH);gy=dFdy(vec2(u,v))/vec2(bw,cellH);}
      vec4 A=textureGrad(uFA,vec3(fx,fy,lay),gx,gy);fN=textureGrad(uFN,vec3(fx,fy,lay),gx,gy);
      vec3 wall=mix(A.rgb,A.rgb*diffuseColor.rgb*1.12,fN.b);
      float g=smoothstep(.35,.65,A.a);fGlass=g;fGlow=vec3(0.);
      if(g>.01){
        float lit=fi<.5&&vSty.z>.5?uShop:step(h1,uWin*(.55+.75*fh1(vec2(fi,vSty.y*37.))));
        vec3 lc=h2<.62?vec3(1.,.70,.38):h2<.84?vec3(1.,.86,.66):h2<.94?vec3(.72,.86,1.):vec3(.5,.62,1.)*(.7+.3*sin(uTime_*7.+h1*60.));
        vec3 N=normalize(cross(vFT,vec3(0.,1.,0.))),V=vFW-cameraPosition;float dist=length(V);V/=dist;vec3 d=vec3(dot(V,vFT),V.y,-dot(V,N));
        vec3 room;float depth=fi<.5&&vSty.z>.5?7.:4.2;
        vec3 wc=h2<.33?vec3(.62,.56,.45):h2<.6?vec3(.45,.52,.5):h2<.8?vec3(.62,.42,.34):vec3(.6,.6,.62);
        if(dist<uDetail&&d.z>.02){
          vec3 p=vec3(fx*bw,fy*cellH,0.),t=vec3(((d.x>0.?bw:0.)-p.x)/d.x,((d.y>0.?cellH:0.)-p.y)/d.y,depth/d.z);
          float tm=min(t.x,min(t.y,t.z));vec3 q=p+d*tm;
          if(tm==t.z){room=wc*.9;vec2 k=vec2(q.x/bw,q.y/cellH);
            float pic=step(.18,k.x)*step(k.x,.46)*step(.5,k.y)*step(k.y,.74);room=mix(room,vec3(.25,.3,.34)+.3*fh1(floor(k*9.)+h1),pic*step(h0,.6));
            float dr=step(.62,k.x)*step(k.x,.86)*step(k.y,.66);room=mix(room,wc*.45,dr*step(.35,h0));
            float sh=step(.34,h1)*step(k.y,.34)*step(.08,k.x)*step(k.x,.56);room=mix(room,vec3(.22,.15,.1)*(1.+h2),sh);
            if(depth>5.){float r=fract(k.y*5.);room=mix(vec3(.2,.17,.14),mix(vec3(.7,.3,.2),vec3(.3,.55,.6),fh1(floor(vec2(k.x*16.,k.y*5.))))*(.5+.6*fh1(floor(vec2(k.x*31.,k.y*5.)))),step(.18,r));}}
          else if(tm==t.y)room=d.y>0.?wc*1.15+.1*step(.4,fract(q.z*.5)):vec3(.3,.22,.15);
          else room=wc*.72;
          room*=.62+.62*q.y/cellH;vec2 kk=abs(vec2(q.x/bw,q.y/cellH)-.5)*2.;room*=1.-.11*q.z*(1.-.4*lit);room*=1.-.38*pow(max(kk.x*step(.5,abs(tm-t.x)*9.),kk.y*step(.5,abs(tm-t.y)*9.)),5.);
          if(depth>5.){   // goods and people in the shop window
            float z1=1.1/d.z;if(z1<tm){vec3 w=p+d*z1;float cx=w.x/bw*5.+h1*7.,ci=floor(cx),r1=fh1(vec2(ci,vSty.y*31.+bi)),hh=.35+r1*1.25,ww=.36+.12*fh1(vec2(ci,5.));float bx1=abs(fract(cx)-.5);
              if(w.y<hh&&bx1<ww){vec3 g1=mix(vec3(.55,.2,.16),mix(vec3(.18,.36,.42),vec3(.72,.6,.3),fh1(vec2(ci,9.))),fh1(vec2(ci,3.)));room=g1*(.35+.5*step(.12,fract(w.y*3.+r1)))*(.7+.3*w.y/hh);}}
            float z2=3.4/d.z;if(z2<tm&&fh1(vec2(bi,vSty.y*17.))<.45){vec3 w=p+d*z2;vec2 m=vec2(w.x-bw*(.3+.4*h1),w.y);float hd=length((m-vec2(0.,1.62))*vec2(1.,.85)),bd=abs(m.x)-.2+.05*sin(m.y*4.);if(hd<.12||(m.y<1.47&&bd<0.))room=hd<.12?vec3(.42,.28,.2):vec3(.12,.14,.2)+.2*fh1(vec2(bi,2.));}
          }
          float cu=h0*.42;float drape=step(fx,.27+cu*.32)+step(1.-cu*.32-.27,fx);
          if(fi>.5&&h1<.82){float f=.72+.28*sin(fx*bw*46.);vec3 cc=mix(vec3(.78,.74,.66),vec3(.5,.24,.2),step(.66,h2))*f;room=mix(room,cc*(lit>.5?.85:.7),min(1.,drape)*step(.3,h2));}
          if(fi>.5&&h2<.3&&fy>.36+h0*.6)room=vec3(.72,.7,.64)*(.68+.32*step(.35,fract(fy*cellH*17.)));
        }else room=wc*(.62+.3*h0);
        fGlow=room*lc*lit*mix(1.15,1.5,step(.5,vSty.z)*step(fi,.5))*g;
        room*=.05;wall=mix(wall,room*.8,g);
      }
      diffuseColor.rgb=wall; }`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(fN.a,.045,fGlass);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=fGlass*.0;')
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      { vec2 nn=(fN.rg*2.-1.)*(1.-fGlass);vec3 wn=normalize(cross(vFT,vec3(0.,1.,0.)));float w1=(fh1(vec2(floor(vFU.x*.7),floor(vFU.y*.55)))-.5)*.03*fGlass;normal=normalize((viewMatrix*vec4(normalize(wn+vFT*(nn.x+w1)+vec3(0.,nn.y+w1*.5,0.)),0.)).xyz); }`)
    .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=fGlow;')
    .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor=mix(material.specularColor,vec3(.22,.25,.28),fGlass);');
  });
  return m;
}
