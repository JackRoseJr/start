// Stage data and the parser that turns it into ground, platforms and things.
// Tokens (numbers: distances in px, heights are UP-positive, relative to the cursor):
// f W flat | u W,DY slope | h W,H hill (negative = dip) | s DY vertical step | g W,DY gap
// p DX,DY,W platform | y DX,DY,W crumbling platform | m DX,DY,W,AX,AY,T moving | w DX,DY,W,LEN,T swinging
// c DX,DY,N row of sparks | a DX,DY,N,W arc of sparks | e KIND,DX,DY enemy | k DX coil checkpoint
// x DX,W spikes | j DX spring | t DX,DY,GX terminal + gate | b DX,DY,PART crate | o DX,DY spool
// i DX,DY icicle | v DX,H,T,PHASE timed electric arc | n DX,TEXTINDEX sign | z DX lightning rod (goal)
var G = globalThis.G = globalThis.G || {};
G.SIGNS = [
 'Arrow keys to run. Space to jump, and hold it to jump higher.',
 'X throws a limb. It comes back on its thread.',
 'Hold Up while you throw to aim high. V throws his head, which hits twice as hard.',
 'A copper socket needs a hand. Throw one in and the gate stays open until it flies home.',
 'Thirty sparks fill the heart. Press C and nothing can touch you.',
 'Spare parts! Anything sewn on lasts a short while.',
 'These planks will not hold you for long.',
 'Ice. Start stopping early.',
 'Wait for the arc to die, then go.',
];
G.WORLDS = [
 {name:'Ingolstadt roofs', piece:'her voice'},
 {name:'The Rhine woods', piece:'her hands'},
 {name:'The Sea of Ice', piece:'her eyes'},
 {name:'The far north', piece:'her heart'},
];
G.STAGES = [
{w:0,v:0,name:'Slates and gutters',d:`
 n200,0 c420,40,5 f620
 h360,60 c40,44,4 f200 e candle,140,0 n40,1 f320
 u200,70 f160 u200,-70 a0,60,5,130 g130 e candle,240,0 f380
 s60 c20,40,4 f200 s60 f160 e bat,120,110 s-120 f200
 o110,205 p60,110,110 c70,140,3 f260 k80 f200
 a0,60,5,150 g150,30 e bat,200,120 f300 n60,2 e bat,220,190 f340
 h420,90 c100,120,5 e candle,300,0 f240 j60 p150,190,140 c165,225,3 p360,250,150 b425,250,wings n120,5 f560
 p60,20,110 c70,50,3 p270,60,110 c280,90,3 p480,20,110 o530,150 g660 k60 f260
 u240,90 e pot,120,0 f260 s-90 f120 e candle,60,0 u200,40 f140
 n30,3 t260,120,420 f640
 e bat,200,120 e bat,420,150 h500,100 c80,130,6 s70 f140 s70 c10,40,3 f180 o40,190 p20,110,70 u280,-140
 a0,60,5,160 g160 e candle,200,0 e candle,300,0 f420 n60,4 c100,40,8 f460
 e pot,160,0 f260 m30,10,110,150,0,240 c80,80,6 g400 f200 e bat,60,130 h300,-50 f160 z200 f520`},
{w:0,v:1,name:'Bell tower row',d:`
 c300,40,5 f500 e candle,200,0 u260,110 f140 e bat,40,120 u260,-110 n40,6 f200
 y40,0,90 c50,36,3 y190,20,90 c200,56,3 y340,0,90 g470 e pot,200,0 f340
 s80 f120 s80 f120 s80 c10,40,4 f220 e bat,100,110 o-190,130 f60 s-240 f160 k60 f180
 p60,90,100 p220,180,100 p60,270,100 p220,360,100 o270,395 c70,300,3 b110,270,cannon f420
 e candle,40,0 e candle,160,0 e candle,280,0 e bat,300,120 f460 a0,60,5,160 g160,40 e pot,150,0 f300
 m40,0,110,0,190,200 g200,190 c20,40,5 f260 e bat,100,130 a0,70,5,150 g150,-20 f180
 t200,190,430 p140,100,120 f600 k40 f140
 h260,80 h260,-60 h260,80 c60,110,14 e bat,200,170 e bat,380,170 f200
 y30,20,80 y170,50,80 y310,80,80 y450,50,80 c40,90,2 c320,150,2 o350,215 g590 e candle,160,0 e pot,280,0 f420
 j50 f110 s200 c20,40,4 f300 e candle,160,0 u300,-120 e bat,60,140 f160 u200,-80 f120
 m30,0,110,170,60,260 c100,120,5 g420,30 e bat,120,120 e candle,250,0 f420 k60 f160
 w100,20,110,220,220 a0,70,6,300 g300 f200 e pot,60,0 s70 f140 s-70 c40,40,6 f200 z220 f560`},
{w:0,v:2,boss:'cock',name:'The Weathercock',d:`f220 p60,110,150 f700 p-60,110,150 f320`},

{w:1,v:0,name:'Under the black pines',d:`
 c260,40,5 f460 e mush,260,0 h420,80 f160 e mole,160,0 f300
 h360,-60 c80,20,6 e raven,260,190 f260 a0,60,5,150 g150 f240 e mush,60,0 s50 f160
 w90,10,110,230,200 a10,60,6,260 g290,10 e mole,140,0 f280 k40 f160
 u320,140 c60,40,6 e mush,200,0 f200 u320,-140 e raven,100,180 f200
 x120,120 a100,70,5,160 f380 x60,120 p80,100,90 o125,215 e mole,300,0 f460
 w80,20,110,220,210 w330,40,110,240,230 c60,60,3 c310,80,3 g540,20 f200 b110,0,cannon f220
 e mush,60,0 e mush,180,0 e mush,300,0 e raven,240,190 f480 h300,100 h300,-70 c80,20,12 f140
 t140,150,420 e mole,280,0 f580 k40 f180
 p60,90,90 p200,180,90 p340,270,200 c350,310,5 o520,310 e raven,300,320 f560
 a0,60,5,160 g160,20 e mush,120,0 f260 a0,60,5,160 g160,20 e mole,130,0 f280 a0,60,5,160 g160,-40
 h500,120 c100,140,8 e raven,250,230 f240 x80,200 m60,80,100,130,0,230 f420
 e mush,120,0 e mole,260,0 o200,120 f420 z200 f520`},
{w:1,v:1,name:'Hollow churchyard',d:`
 c240,40,6 f420 e mole,120,0 e mole,300,0 f440 s60 f120 e mush,40,0 s60 f200 s-120 f120
 e wisp,240,120 h400,100 f140 y30,0,90 y170,-20,90 y310,0,90 c40,40,8 g430,10 f200 k40 f160
 x100,80 x280,80 x460,80 a80,70,4,120 a260,70,4,120 a440,70,4,120 e raven,420,200 f660
 u260,-120 c30,36,6 e mush,140,0 f260 o40,190 p0,100,80 e wisp,200,110 u260,120 f160
 j60 p130,200,120 p320,260,120 p510,200,120 c140,240,3 c330,300,3 b570,200,magnet e raven,420,330 f720
 w90,10,100,240,190 w300,10,100,240,190 w510,10,100,240,190 a30,60,14,600 g690 f220 k60 f160
 t60,240,520 p40,110,110 p190,190,100 e mole,360,0 f700
 h240,90 h240,-90 h240,90 e wisp,160,150 e wisp,460,130 c60,60,16 f180
 s80 f120 s80 f120 s80 f200 e mush,60,0 o140,150 a0,60,4,130 g140,-100 f160 e pot,60,0 a0,60,4,130 g140,-140 f200
 m40,0,100,0,220,220 g180,220 c20,40,6 e mush,150,0 f320 e raven,200,190 u360,-180 c40,40,8 f180
 e mole,120,0 e mole,240,0 e mush,360,0 f520 o60,-150 x0,0 g140 f140 k30 f120 x60,140 y80,80,100 f320 z200 f520`},
{w:1,v:2,boss:'oak',name:'Old Grudge',d:`f1240`},

{w:2,v:0,ice:1,name:'The Sea of Ice',d:`
 n220,7 c300,40,6 f560 e puff,200,0 h400,70 u500,-160 c40,36,11 f200 e puff,100,0 f200
 a0,60,5,140 g140,-20 f260 e urchin,160,0 s60 f200 e urchin,100,0 s60 f220 u260,-120 f120 k40 f160
 i160,260 i300,260 i440,260 c140,40,9 f600 a0,60,5,150 g150 e puff,160,0 f300
 m40,0,110,180,0,230 a40,60,8,360 g430 f200 e raven,120,190 h360,-90 c60,10,7 h360,90 f140
 j80 p180,190,130 c190,230,3 p380,280,130 o440,315 b200,190,wings f500
 p100,-10,90 c110,30,3 p330,30,90 c340,70,3 p560,70,90 c570,110,3 p790,20,90 o690,230 g960 f220 k40 f160
 e urchin,160,0 e urchin,320,0 e puff,440,0 f560 t180,130,460 i300,280 f620
 u600,-240 c50,36,14 f140 a0,60,5,170 g160,20 f200 e puff,80,0 u300,120 e raven,200,190 u300,120 f160
 p60,100,100 p230,180,100 o280,330 c70,140,2 e puff,260,0 f400 i60,250 i180,250 i300,250 f420
 a0,60,5,150 g150 e urchin,180,0 f320 z200 f540`},
{w:2,v:1,ice:1,name:'The blue crevasse',d:`
 c240,40,6 f420 u320,-140 e urchin,200,0 f160 i40,280 i140,280 f220 a0,60,4,130 g130,-40 e puff,150,0 f260
 y40,10,90 y180,30,90 y320,50,90 y460,30,90 c50,80,12 g600,10 f220 k40 f160
 x80,120 x300,120 a70,70,4,140 a290,70,4,140 e raven,200,200 f520 s80 f140 e puff,40,0 s80 f160 s80 f220 o60,130
 e wisp,140,120 u500,-240 c40,36,12 f120 a0,60,5,170 g160,0 f220
 m60,0,100,0,170,210 m260,170,100,170,0,240 c280,220,7 g560,120 e urchin,180,0 f340 k40 f140
 t240,220,560 p100,100,100 p240,150,60 e puff,360,0 f720
 h300,-80 h300,80 h300,-80 c40,30,22 e urchin,300,0 e wisp,500,130 f200 b120,0,magnet f240
 w100,10,100,250,200 i340,250 w400,20,100,250,220 a40,60,10,480 g590,10 f200 e raven,60,200 e puff,120,0 f240
 j50 f110 s220 e urchin,110,0 j210 f270 s220 c20,40,6 f320 o240,140 e wisp,160,130 u700,-300 c60,36,17 f140
 a0,60,5,150 g150,-40 f200 k40 f120 o190,130 x80,300 m90,90,100,180,0,220 c100,140,7 f500 e puff,100,0 e urchin,240,0 f360 z200 f540`},
{w:2,v:2,ice:1,boss:'snow',name:'The Avalanche',d:`f240 p0,120,130 f660 p-30,120,130 f340`},

{w:3,v:0,name:'The frozen ship',d:`
 c240,40,6 f440 e jar,200,0 u200,60 f140 e coil,80,0 f200 u200,-60 n60,8 f200 v60,170,150,0 c140,40,4 f300 v40,170,150,75 f240
 a0,60,5,150 g150,20 e jar,160,0 f320 m40,0,110,0,200,220 g200,200 e coil,160,0 c20,40,5 f280
 s-100 f140 s-100 f200 k40 f160 y30,0,90 y170,20,90 m320,20,100,160,0,220 y630,20,90 c40,60,16 g760,20 f200
 e jar,80,0 e jar,220,0 e wisp,300,130 f460 v0,170,140,0 f160 v0,170,140,47 f160 v0,170,140,94 f220
 j60 p150,200,120 p320,290,120 o375,325 b190,200,cannon p500,200,120 e coil,420,0 e jar,540,0 f720
 h360,110 c60,140,6 e wisp,160,220 f180 k40 f140 t300,160,520 e jar,200,0 f680
 w90,20,100,240,190 m300,20,100,0,150,200 w520,150,100,250,200 c60,60,3 c310,200,2 g720,140 e coil,140,0 f300
 e jar,60,0 u300,-140 o150,170 f200 x40,110 v210,170,150,0 f400 a0,60,5,160 g160,40 e wisp,140,120 f240 a0,60,5,160 g160,40 e jar,130,0 f260 s-80 f200
 e coil,60,0 e jar,220,0 o330,125 f380 z200 f540`},
{w:3,v:1,name:'The island laboratory',d:`
 c220,40,6 f400 v60,170,130,0 v220,170,130,65 e jar,340,0 f460 s70 f110 s70 f110 e coil,40,0 s70 f240 e wisp,120,130 s-210 f160
 m40,-10,100,150,0,200 m330,-10,100,0,160,220 g480,150 c20,40,6 f260 e jar,120,0 f160 k40 f140
 t100,250,560 p40,100,100 p190,190,100 v380,170,150,0 e jar,300,0 f740
 y30,0,80 y160,30,80 y290,60,80 y420,90,80 y550,60,80 c40,80,17 o460,240 g680,30 e coil,160,0 f320
 e wisp,100,120 e wisp,300,150 h300,90 h300,-90 h300,90 c60,60,18 f160 k40 f140
 b80,0,wings p200,60,80 p430,100,80 p680,60,80 p900,140,80 c210,100,2 c440,140,2 c690,100,2 o800,270 f200 g860,40 f240
 x40,90 v200,170,140,0 x280,90 v440,170,140,70 a30,70,4,120 a270,70,4,120 f560 k40 f120
 j50 f110 s210 e coil,90,0 j190 f250 s210 e jar,160,0 f260 o200,150 m30,0,100,180,-120,240 c60,40,8 g420,-200 f200
 w100,0,100,240,170 w320,0,100,240,170 w540,0,100,240,170 a40,60,14,620 g720,20 e jar,120,0 e coil,260,0 f380
 u300,120 e urchin,150,0 e urchin,260,0 u300,-120 f120 k40 f120 v60,170,120,0 v180,170,120,40 v300,170,120,80 c80,40,8 f420 e jar,100,0 e wisp,220,120 f320 z200 f540`},
{w:3,v:2,boss:'draft',name:'The First Draft',d:`f200 p40,115,140 f760 p-80,115,140 f280`},
];
G.parse = function(st){
 const q=v=>Math.round(v/4)*4, H=[], L={st,w:st.w,ice:!!st.ice,plats:[],sparks:[],foes:[],coils:[],spikes:[],springs:[],gates:[],crates:[],spools:[],icicles:[],arcs:[],signs:[],goal:null,caps:[]};
 let x=0,y=420; const late=[];
 const put=(w,fn)=>{const n=q(w)/4;for(let i=0;i<n;i++)H.push(fn((i)/n));x+=n*4};
 const rel=(dx,dy,add)=>{const X=x+dx,Y=y;late.push(()=>{const g=G.ground(L,X);add(X,(isFinite(g)?g:Y)-dy)})};
 const toks=st.d.trim().replace(/e (\w+),/g,'e$1,').split(/\s+/);
 // run-in wall
 for(const t of toks){
  const k=t[0]; let a=t.slice(1).split(','); let kind; if(k==='e'){kind=a.shift()} if(k==='b')kind=a.pop();
  a=a.map(Number); const [A,B,C,D,E,F]=a, X=x+A, Y=y-(B||0);
  if(a.some(isNaN))throw Error('bad token '+t+' in '+st.name);
  if(k==='f')put(A,()=>y);
  else if(k==='u'){const y0=y;put(A,p=>y0-B*(p*p*(3-2*p)*.5+p*.5));y=y0-B}
  else if(k==='h'){const y0=y;put(A,p=>y0-B*(1-Math.cos(p*6.2832))/2)}
  else if(k==='s')y-=A;
  else if(k==='g'){put(A,()=>NaN);y-=B||0}
  else if(k==='p')L.plats.push({k:'p',x:X,y:Y,w:C});
  else if(k==='y')L.plats.push({k:'y',x:X,y:Y,w:C,t:0});
  else if(k==='m')L.plats.push({k:'m',x:X,y:Y,w:C,ax:D,ay:E,T:F});
  else if(k==='w')L.plats.push({k:'w',x:X,y:Y,w:C,len:D,T:E});
  else if(k==='c')for(let i=0;i<C;i++)rel(A+i*36,B,(x,y)=>L.sparks.push({x,y}));
  else if(k==='a'){const y0=y;for(let i=0;i<C;i++){const p=(i+.5)/C;L.sparks.push({x:X+p*D,y:y0-B-60*Math.sin(p*3.1416)})}}
  else if(k==='e')rel(A,B,(x,y)=>L.foes.push({k:kind,x,y,x0:x,y0:y}));
  else if(k==='k')rel(A,0,(x,y)=>L.coils.push({x,y}));
  else if(k==='x'){if(B)rel(A,0,(x,y)=>L.spikes.push({x,y,w:B}))}
  else if(k==='j')rel(A,0,(x,y)=>L.springs.push({x,y,t:0}));
  else if(k==='t'){const o={open:0};rel(A,B,(x,y)=>{o.tx=x;o.ty=y});rel(C,0,(x,y)=>{o.x=x;o.y=y});L.gates.push(o)}
  else if(k==='b'){const X0=x+A,Y0=y-B-34;L.crates.push({x:X0,y:Y0,part:kind})}
  else if(k==='o')rel(A,B,(x,y)=>L.spools.push({x,y}));
  else if(k==='i'){const X0=x+A,Y0=y-B;L.icicles.push({x:X0,y:Y0,y0:Y0,s:0})}
  else if(k==='v')rel(A,0,(x,y)=>L.arcs.push({x,y,h:B,T:C,ph:D}));
  else if(k==='n')rel(A,0,(x,y)=>L.signs.push({x,y,i:B}));
  else if(k==='z')rel(A,0,(x,y)=>L.goal={x,y});
  else throw Error('unknown '+t);
 }
 L.H=H;L.W=x;late.forEach(f=>f());
 // contiguous ground runs for drawing
 L.runs=[];let run=null;
 for(let i=0;i<H.length;i++){if(isFinite(H[i])){if(!run)L.runs.push(run=[]);run.push([i*4,H[i]])}else run=null}
 return L};
G.ground=function(L,x){
 const H=L.H,i=Math.floor(x/4); if(i<0)return H[0]; if(i>=H.length)return H[H.length-1];
 const a=H[i],b=H[i+1]; if(!isFinite(a))return Infinity;
 return isFinite(b)&&Math.abs(b-a)<=12?a+(b-a)*(x/4-i):a};
G.platPos=function(p,t){
 if(p.k==='m'){const s=(1-Math.cos(t/p.T*6.2832))/2;return [p.x+p.ax*s,p.y-p.ay*s]}
 if(p.k==='w'){const a=Math.sin(t/p.T*6.2832)*.62;return [p.x+Math.sin(a)*p.len,p.y-p.len+Math.cos(a)*p.len]}
 return [p.x,p.y]};
G.JUMP=13.2;G.GRAV=.62;
// Advances the hero one frame. Pure apart from p, so the stage checker can run it too.
G.move=function(p,inp,L,t){
 const legs=p.legs??2, top=(legs==2?5.2:legs==1?4.4:3.3)*(p.zap?1.22:1);
 const ice=L.ice&&p.on&&p.pl<0, acc=p.on?(ice?.2:.62):.42, fr=p.on?(ice?.05:.7):.12;
 const d=(inp.r?1:0)-(inp.l?1:0);
 if(p.stun>0){p.stun--}else if(d){p.face=d;if(p.vx*d<top)p.vx=Math.max(-top,Math.min(top,p.vx+acc*d*(p.vx*d<0&&!ice?1.6:1)))}
 if(!d||Math.abs(p.vx)>top)p.vx=Math.abs(p.vx)<fr?0:p.vx-Math.sign(p.vx)*fr;
 let cx=0,cy=0;
 if(p.on&&p.pl>=0){const q=L.plats[p.pl],a=G.platPos(q,t-1),b=G.platPos(q,t);cx=b[0]-a[0];cy=b[1]-a[1]}
 p.coy=p.on?6:Math.max(0,p.coy-1); p.buf=inp.j?7:Math.max(0,p.buf-1);
 if(p.buf&&p.coy){p.vy=-(legs==2?G.JUMP:legs==1?12.2:9.6);p.on=false;p.pl=-1;p.coy=p.buf=0;p.jumped=1;p.rise=1;cy=0}
 else if(p.wings&&inp.j&&!p.on){p.vy=-9.4;p.flap=8;p.buf=0;p.rise=0}
 if(!p.on&&p.rise&&!inp.jh&&p.vy<-5){p.vy=-5;p.rise=0} if(p.vy>=0)p.rise=0;
 p.vy=Math.min(p.vy+G.GRAV*(p.wings&&p.vy>0?.6:1),p.wings?6:14);
 // sideways, with walls and shut gates
 const y0=p.y; let nx=p.x+p.vx+cx; const s=Math.sign(p.vx+cx);
 if(s){const g=G.ground(L,nx+s*13); if(g<p.y-24||nx<20||nx>L.W-20){nx=p.x;p.vx=0;p.wall=s}else p.wall=0;
  for(const q of L.gates)if(!q.open&&Math.abs(nx-q.x)<28&&Math.abs(nx-q.x)<Math.abs(p.x-q.x)){nx=p.x;p.vx=0}}
 p.x=nx; p.y+=p.vy+cy;
 const was=p.on; p.on=false; const wasPl=p.pl; p.pl=-1;
 if(p.vy>=0){
  for(let i=0;i<L.plats.length;i++){const q=L.plats[i];if(q.gone)continue;const a=G.platPos(q,t);if(p.x<a[0]-10||p.x>a[0]+q.w+10)continue;
   const pa=G.platPos(q,t-1);
   if(p.y>=a[1]&&(y0<=pa[1]+2||(was&&wasPl===i))){p.y=a[1];p.vy=0;p.on=true;p.pl=i;break}}
  if(!p.on){let g=Infinity;for(const o of [-8,0,8]){const h=G.ground(L,p.x+o);if(h<g&&y0<=h+12+Math.abs(p.vx)*1.5)g=h}
   if(p.y>=g||(was&&wasPl<0&&g-p.y<14)){p.y=g;p.vy=0;p.on=true}}
 }
 if(p.on)for(const q of L.springs)if(Math.abs(p.x-q.x)<26&&Math.abs(p.y-q.y)<14){p.vy=-19.2;p.on=false;p.pl=-1;p.rise=0;q.t=14;p.sprung=1}
 return p};
