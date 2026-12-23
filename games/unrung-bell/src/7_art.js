// ---------- art: everything is drawn in code ----------
const TH={keep:['#6d6684','#645d7a','#352e4a','#8a80a4','flag'],ochre:['#dcb670','#d3ab62','#8d5826','#eccf8f','flag'],sand:['#d2a862','#caa05a','#7d5130','#dcb27a','sand'],glass:['#93bac1','#89b0b8','#38596a','#bcdce0','check'],
 belfry:['#5e4d6c','#554562','#281d33','#84668a','plank'],lamp:['#5b5772','#534f69','#232036','#777295','flag'],mill:['#92714f','#896848','#432f22','#b08e68','plank'],root:['#6f5944','#66513d','#2c211b','#84654a','earth'],
 pawn:['#5f7057','#576750','#262e2a','#94865f','check'],ice:['#b3d3e6','#a8cae0','#5079a3','#dcf0fa','check'],rain:['#64877e','#5b7d75','#234040','#8db0a4','brick'],kiln:['#724739','#693f33','#2b1619','#a5614a','brick'],
 muffle:['#918a9f','#888196','#453f55','#b9b2c8','cloth'],bell:['#66532f','#5e4b2a','#211a13','#ab823b','bell'],house:['#bd8a5a','#b38152','#432a26','#ead5a8','plank'],cave:['#8d7a6b','#847163','#392e2a','#a69180','earth']};
const GR={wood:['#8d8a45','#7f7c3b','#a39a50'],field:['#a9a64f','#9b9845','#c0b65f'],town:['#b0a457','#a2964c','#c9b769'],marsh:['#7f8d58','#73814d','#95a067'],rock:['#a39384','#958576','#b7a796'],water:['#9da65a','#8f984f','#b3b869'],sand:['#e2c17f','#d8b571','#efd398'],ochre:['#d3a957','#c79c4b','#e2bd70']};
const LEAF=[['#c2572a','#e0793a','#8f3a1e'],['#d6912e','#f0b54a','#a1651c'],['#a83e2c','#ca5a3b','#782a20'],['#b9762b','#db9a43','#85501b']];
// Z = how many picture dots stand where the first version had one (3 = 960 x 600)
let Z=3,SC=Z/3; const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
let bgVer=0,BGS=[],bgi=0,bgRoom=null,LC=null;
// one shared colour set: any plain colour is swapped for its nearest neighbour in it
const qmem={};const qc=c=>!LOOKS[look].plain&&typeof c==='string'&&c.length===7&&c[0]==='#'?qmem[c]||(qmem[c]=(()=>{const v=hx(c),k=LUT0[(v[0]>>3)<<10|(v[1]>>3)<<5|v[2]>>3];if(abs((k&255)-v[0])+abs((k>>8&255)-v[1])+abs((k>>16&255)-v[2])>44)return c;return'#'+[k&255,k>>8&255,k>>16&255].map(z=>z.toString(16).padStart(2,'0')).join('')})()):c;
const fillc=(g,c)=>{g.fillStyle=qc(c);g.fill()};
function el(g,x,y,a,b,c,r=0){g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);if(c)fillc(g,c)}
function box(g,x,y,w,h,r,c){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);if(c)fillc(g,c)}
function line(g,c,w,...p){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()}
function out(g,w=2.5,c=INK){g.lineWidth=Z===1?max(3.2,w):max(2.4,w);g.strokeStyle=qc(c);g.lineJoin='round';g.stroke()}
function buildBg(){roomColours();
  if(bgRoom!==R){bgi^=1;bgRoom=R}const need=[320*Z,176*Z];
  for(let i=0;i<2;i++){if(!BGS[i]||BGS[i][0].width!==need[0])BGS[i]=[mk(need[0],need[1]),mk(need[0],need[1])]}
  const cv=BGS[bgi][0],g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.setTransform(SC,0,0,SC,0,0);g.clearRect(0,0,W,RH*T);
  const rr2=seeded(hash(R.key));if(R.over)groundOver(g,rr2);else groundDun(g,rr2);
  R.dirty=false;R.bg=cv;cv.ver=BGS[bgi][1].ver=++bgVer;if(!LOOKS[look].plain)snap(g,320*Z,176*Z);
  if(R.hush){const m=BGS[bgi][1],q=m.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.drawImage(cv,0,0);if(R.over)hushTone(q,320*Z,176*Z);else if(1)hushTone(q,320*Z,176*Z,rampOf(th()));else{q.globalCompositeOperation='saturation';q.fillStyle=R.over?'rgba(128,128,128,.86)':'rgba(128,128,128,.5)';q.fillRect(0,0,m.width,m.height);q.globalCompositeOperation='multiply';q.fillStyle=R.over?'#9696c8':'#bcb8e0';q.fillRect(0,0,m.width,m.height);q.globalCompositeOperation='source-over'}
    // things you must be able to read at a glance keep their colour
    for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const c=R.g[y][x];if((R.over?'L':'LRSOBrkhU').includes(c)){const t=c==='O'||c==='B'?7:0,s=SC;const u=t?2*Z:0;q.drawImage(cv,x*16*Z,y*16*Z-u,16*Z,16*Z+u,x*16*Z,y*16*Z-u,16*Z,16*Z+u)}}R.mute=m}}
const isW=(x,y)=>{const c=tile(x,y);return c==='#'||c==='w'};
let groundOver=function(g,q){const b=R.opt.b||'field',c=GR[b];g.fillStyle=c[0];g.fillRect(0,0,W,RH*T);
  for(let i=0;i<46;i++){el(g,q()*W,q()*528,30+q()*70,16+q()*30,q()<.5?c[1]:c[2]);g.globalAlpha=.35;}g.globalAlpha=1;
  // worn paths join the openings
  if(b!=='water'||1){const pts=[];const o=(k)=>R.def.doors[k]&&R.def.doors[k].ty.length!==1;if(o('n'))pts.push([W/2,-10]);if(o('s'))pts.push([W/2,540]);if(o('w'))pts.push([-10,264]);if(o('e'))pts.push([W+10,264]);
    const pc=b==='sand'?'#efd8a4':b==='rock'?'#c2b2a0':b==='marsh'?'#a39a6c':'#d8b877',mid=[W/2+(q()-.5)*60,290];for(const[w,col]of[[58,'rgba(80,50,30,.18)'],[48,pc]])for(const p of pts){g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo((p[0]+mid[0])/2+(p[0]===W/2?20:0),(p[1]+mid[1])/2+(p[1]===264?18:0),mid[0],mid[1]);g.lineWidth=w;g.lineCap='round';g.strokeStyle=col;g.stroke()}
    if(pts.length){el(g,mid[0],mid[1],40,28,pc)}}
  for(let i=0;i<70;i++){const x=q()*W,y=q()*528,k=cls(tile(floor(x/T),floor(y/T)));if(k!=='floor')continue;if(b==='sand'||b==='ochre'){line(g,'rgba(150,100,50,.35)',2,x,y,x+10+q()*14,y+q()*3)}else if(b==='rock'){el(g,x,y,3+q()*5,2+q()*3,'rgba(80,66,60,.35)')}else{line(g,c[2],2.2,x,y,x-3,y-8);line(g,c[1],2.2,x+3,y,x+5,y-9);if(q()<.22)el(g,x+9,y-5,3,3,['#e2573f','#f4e2b8','#dca53c','#8f6fc0'][floor(q()*4)]);else if(q()<.2){el(g,x,y,5,2.6,LEAF[floor(q()*4)][1],q()*3)}}}
  tilesUnder(g,q);
  for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const t=R.g[y][x],X=x*T,Y=y*T;if(t==='#'||t==='w'){if(b==='rock')cliff(g,X,Y,q,x,y);else if(b==='sand'||b==='ochre')mesa(g,X,Y,q,x,y,b);else tree(g,X+T/2+(q()-.5)*14,Y+T-4+(q()-.5)*8,.92+q()*.3,q)}else tall(g,t,X,Y,q,x,y)}}
let tree=function(g,x,y,s,q){const L=LEAF[floor(q()*4)];g.save();g.translate(x,y);g.scale(s,s);el(g,4,2,26,9,'rgba(40,25,30,.28)');box(g,-5,-20,10,22,3,'#5b3a2a');out(g,2);const bl=[[-15,-28,17],[15,-27,17],[0,-22,17],[0,-43,20]];g.beginPath();for(const[a,b,r]of bl){g.moveTo(a+r,b);g.arc(a,b,r,0,TAU)}out(g,5);for(const[a,b,r]of bl)el(g,a,b,r,r,L[2]);for(const[a,b,r]of bl)el(g,a-2,b-3,r*.84,r*.82,L[0]);for(const[a,b,r]of bl)el(g,a-5,b-8,r*.45,r*.36,L[1]);g.restore()}
function cliff(g,X,Y,q,x,y){const low=!isW(x,y+1);box(g,X-1,Y-1,T+2,T+2,0,'#7c6d68');if(low){box(g,X-1,Y+12,T+2,T-10,0,'#635552');for(let i=0;i<4;i++)line(g,'#4c403f',2,X+6+i*12+q()*4,Y+16,X+4+i*12+q()*6,Y+44);line(g,'#a3938a',4,X,Y+12,X+T,Y+12)}else if(q()<.5){el(g,X+q()*40,Y+q()*40,12,6,'#8b7b75')}if(!isW(x,y-1)&&y>0)line(g,INK,2.5,X,Y,X+T,Y);if(!isW(x-1,y)&&x>0)line(g,INK,2.5,X,Y,X,Y+T);if(!isW(x+1,y)&&x<RW-1)line(g,INK,2.5,X+T,Y,X+T,Y+T);if(low&&y<RH-1)line(g,INK,2.5,X,Y+T,X+T,Y+T)}
function mesa(g,X,Y,q,x,y,b){const low=!isW(x,y+1),c=b==='sand'?['#b97f48','#8f5b33','#d59b5e']:['#a9672d','#7d481f','#c9863f'];box(g,X-1,Y-1,T+2,T+2,0,c[0]);if(low){box(g,X-1,Y+14,T+2,T-12,0,c[1]);for(let i=0;i<3;i++)line(g,'rgba(50,25,15,.35)',2,X,Y+22+i*9,X+T,Y+22+i*9+q()*3);line(g,c[2],4,X,Y+13,X+T,Y+13)}else if(q()<.6)line(g,c[2],3,X+q()*20,Y+q()*44,X+22+q()*24,Y+q()*44);if(!isW(x,y-1)&&y>0)line(g,INK,2.5,X,Y,X+T,Y);if(!isW(x-1,y)&&x>0)line(g,INK,2.5,X,Y,X,Y+T);if(!isW(x+1,y)&&x<RW-1)line(g,INK,2.5,X+T,Y,X+T,Y+T);if(low&&y<RH-1)line(g,INK,2.5,X,Y+T,X+T,Y+T)}
function th(){return TH[R.A.inside?(R.opt.cave?'cave':'house'):R.A.theme]}
let groundDun=function(g,q){const t=th(),p=t[4];
  for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const X=x*T,Y=y*T;g.fillStyle=(x+y)%2&&p==='check'?t[1]:q()<.3?t[1]:t[0];g.fillRect(X,Y,T+1,T+1);const d='rgba(20,10,30,.16)',l='rgba(255,245,220,.09)';
    if(p==='flag'){const o=y%2?T/2:0;line(g,d,2,X,Y,X+T,Y);line(g,d,2,X+o,Y,X+o,Y+T);line(g,l,2,X+2,Y+3,X+T-2,Y+3)}
    if(p==='plank'){for(let i=0;i<3;i++)line(g,d,2,X,Y+i*16,X+T,Y+i*16);if(q()<.4){const a=X+q()*44;line(g,d,2,a,Y+16,a,Y+32)}}
    if(p==='brick')for(let i=0;i<2;i++){line(g,d,2,X,Y+i*24,X+T,Y+i*24);const a=X+((y*2+i)%2?12:36);line(g,d,2,a,Y+i*24,a,Y+i*24+24)}
    if(p==='check'){line(g,l,2,X+2,Y+2,X+T-3,Y+2);line(g,d,1.5,X,Y,X+T,Y);line(g,d,1.5,X,Y,X,Y+T)}
    if(p==='sand'&&q()<.6)line(g,'rgba(140,90,40,.3)',2,X+q()*20,Y+q()*44,X+20+q()*26,Y+q()*44);
    if(p==='earth'){if(q()<.5)el(g,X+q()*44,Y+q()*44,3+q()*6,2+q()*3,d);if(q()<.2)line(g,'rgba(40,25,15,.35)',3,X,Y+q()*40,X+24,Y+q()*44,X+48,Y+q()*40)}
    if(p==='cloth'){for(let i=0;i<3;i++)line(g,l,3,X+i*16+4,Y,X+i*16+10,Y+T)}
    if(p==='bell'){g.beginPath();g.arc(W/2,264,hypot(tc(x)-W/2,tc(y)-264),0,.001);line(g,d,2,X,Y,X+T,Y)}}
  if(p==='bell')for(let i=1;i<6;i++){g.beginPath();g.ellipse(W/2,264,i*85,i*46,0,0,TAU);out(g,3,'rgba(255,215,130,.13)')}
  tilesUnder(g,q);
  // soft shadow under the north wall
  const gr=g.createLinearGradient(0,T,0,T+34);gr.addColorStop(0,'rgba(15,8,25,.42)');gr.addColorStop(1,'rgba(15,8,25,0)');g.fillStyle=gr;g.fillRect(T,T,W-2*T,34);
  for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const c=R.g[y][x],X=x*T,Y=y*T;if(c==='#'||c==='h')wallTile(g,X,Y,x,y,t,q);if(c!=='#')tall(g,c,X,Y,q,x,y)}
  if(R.opt.sky){}}
function wallTile(g,X,Y,x,y,t,q){const W1=(a,b)=>{const c=tile(a,b);return c==='#'||c==='h'},low=!W1(x,y+1)&&y<RH-1;box(g,X-.5,Y-.5,T+1,T+1,0,t[2]);
  if(low){box(g,X-.5,Y+10,T+1,T-9,0,t[3]);if(t[4]==='cloth'){for(let i=0;i<4;i++)line(g,'rgba(40,30,60,.18)',4,X+6+i*12,Y+12,X+4+i*12,Y+46)}else if(t[4]==='plank'){for(let i=0;i<3;i++)line(g,'rgba(40,20,20,.18)',2,X+i*16,Y+12,X+i*16,Y+47);line(g,'rgba(40,20,20,.35)',5,X,Y+44,X+T,Y+44)}else for(let i=0;i<2;i++){line(g,'rgba(20,10,30,.2)',2,X,Y+28+i*18,X+T,Y+28+i*18);const a=X+((x+i)%2?14:34);line(g,'rgba(20,10,30,.2)',2,a,Y+11+i*18,a,Y+28+i*18)}line(g,'rgba(255,245,220,.35)',3,X,Y+12,X+T,Y+12);line(g,'rgba(15,8,25,.55)',2.5,X,Y+T-1,X+T,Y+T-1)}
  else{if(!W1(x,y-1)&&y>0)line(g,'rgba(255,245,220,.22)',3,X,Y+2,X+T,Y+2);if(!W1(x+1,y)&&x<RW-1)line(g,'rgba(255,245,220,.16)',3,X+T-2,Y,X+T-2,Y+T);if(!W1(x-1,y)&&x>0)line(g,'rgba(255,245,220,.16)',3,X+2,Y,X+2,Y+T);if(q()<.12)el(g,X+q()*T,Y+q()*T,6,4,'rgba(255,245,220,.05)')}}
function tilesUnder(g,q){for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const c=R.g[y][x],X=x*T,Y=y*T,k=cls(c),same=(a,b)=>cls(tile(a,b))===k;
    if(k==='water'){g.fillStyle='#3f8794';g.fillRect(X-.5,Y-.5,T+1,T+1);if(q()<.5)line(g,'rgba(190,235,230,.35)',2.5,X+8+q()*10,Y+q()*40+4,X+22+q()*18,Y+q()*40+4);if(!same(x,y-1)){g.fillStyle='rgba(20,40,60,.4)';g.fillRect(X,Y,T,10);line(g,'#d6ece2',3,X,Y+11,X+T,Y+11)}if(!same(x,y+1))line(g,'#d6ece2',3,X,Y+T-2,X+T,Y+T-2);if(!same(x-1,y))line(g,'#d6ece2',3,X+2,Y,X+2,Y+T);if(!same(x+1,y))line(g,'#d6ece2',3,X+T-2,Y,X+T-2,Y+T)}
    else if(c==='1'||c==='2'){g.fillStyle='#2b2430';g.fillRect(X,Y,T+1,T+1);line(g,'#4a4150',2,X+6,Y+36,X+20,Y+30,X+40,Y+38);if(tile(x,y-1)!==c){g.fillStyle='#5a4b52';g.fillRect(X,Y,T,14)}line(g,'#77686c',2,X,Y+T-1,X+T,Y+T-1)}
    else if(k==='pit'){g.fillStyle='#0c0815';g.fillRect(X-.5,Y-.5,T+1,T+1);if(!same(x,y-1)&&(!R.over&&y>0||R.over)){const t=R.over?['','','','#6d5a50']:th();g.fillStyle=t[3];g.fillRect(X,Y,T,13);g.fillStyle='rgba(12,8,21,.55)';g.fillRect(X,Y+7,T,6)}if(!same(x-1,y))line(g,'rgba(255,240,210,.3)',2,X+1,Y,X+1,Y+T);if(!same(x+1,y))line(g,'rgba(255,240,210,.3)',2,X+T-1,Y,X+T-1,Y+T);if(!same(x,y+1))line(g,'rgba(255,240,210,.45)',2.5,X,Y+T-1,X+T,Y+T-1)}
    else if(k==='lava'){g.fillStyle='#d4491d';g.fillRect(X-.5,Y-.5,T+1,T+1);if(q()<.6)el(g,X+10+q()*28,Y+10+q()*28,10+q()*8,6+q()*5,'#f08a2c');if(q()<.3)el(g,X+q()*44,Y+q()*44,5,3,'#ffd66b');if(!same(x,y-1)){g.fillStyle='rgba(40,10,10,.55)';g.fillRect(X,Y,T,10)}if('RS'.includes(c)){const h=railAt(x-1,y)||railAt(x+1,y),v=railAt(x,y-1)||railAt(x,y+1);if(h){line(g,'#2a1a1c',12,railAt(x-1,y)||tile(x-1,y)==='.'?X:X+24,Y+24,railAt(x+1,y)||tile(x+1,y)==='.'?X+T:X+24,Y+24);line(g,'#b79a86',3,X+(railAt(x-1,y)?0:14),Y+20,X+(railAt(x+1,y)?T:34),Y+20)}if(v||tile(x,y+1)==='Q'){line(g,'#2a1a1c',12,X+24,railAt(x,y-1)||y===1?Y:Y+24,X+24,Y+T);line(g,'#b79a86',3,X+20,Y,X+20,Y+T)}el(g,X+24,Y+24,7,7,c==='S'||h&&v?'#dca53c':'#6d5650')}}
    else if(k==='ice'){g.fillStyle='#cfe9f5';g.fillRect(X,Y,T+1,T+1);line(g,'#f4fdff',3,X+8,Y+30,X+26,Y+12);line(g,'#a9d2e6',2,X+24,Y+40,X+40,Y+24)}
    else if(k==='spike'){g.fillStyle='#3a3142';g.fillRect(X,Y,T+1,T+1);for(let i=0;i<4;i++){const a=X+12+(i%2)*24,b=Y+20+floor(i/2)*22;g.beginPath();g.moveTo(a-8,b);g.lineTo(a,b-17);g.lineTo(a+8,b);g.closePath();fillc(g,'#d5cfe0');out(g,1.6)}}
    else if('<>AV'.includes(c)){g.fillStyle='#4b4357';g.fillRect(X,Y,T+1,T+1);const a={'>':0,V:PI/2,'<':PI,A:-PI/2}[c];g.save();g.translate(X+24,Y+24);g.rotate(a);for(const i of[-10,8])line(g,'#8f84a5',4,i-6,-11,i+5,0,i-6,11);g.restore()}
    else if(c==='='){g.fillStyle='#8a5e3a';g.fillRect(X,Y,T+1,T+1);for(let i=0;i<4;i++)line(g,'rgba(40,20,15,.45)',2,X+i*12,Y,X+i*12,Y+T);if(tile(x,y-1)!=='=')line(g,'#5b3a26',6,X,Y+3,X+T,Y+3);if(tile(x,y+1)!=='=')line(g,'#5b3a26',6,X,Y+T-3,X+T,Y+T-3)}
    else if(c===':'&&R.over){}else if(c===':'){g.fillStyle='#d8b877';g.fillRect(X-1,Y-1,T+2,T+2)}
    else if(c==='s'){el(g,X+24,Y+26,25,23,'#7d6548');el(g,X+18,Y+20,7,4,'#96795a');el(g,X+32,Y+32,6,3,'#64503a')}
    else if(c==='Q'){el(g,X+24,Y+24,17,14,'#3a2628');out(g,2,'#dca53c')}
    else if(c==='U'||c==='u'){const t=th();line(g,'rgba(255,255,255,.4)',2,X+4,Y+4,X+T-4,Y+4,X+T-4,Y+T-4,X+4,Y+T-4,X+4,Y+4)}
    else if(c==='I'){g.fillStyle='#0c0815';g.fillRect(X-.5,Y-.5,T+1,T+1)}}}
let rock=function(g,X,Y,c,q){el(g,X+25,Y+40,22,8,'rgba(20,10,30,.3)');g.beginPath();g.moveTo(X+5,Y+36);g.quadraticCurveTo(X+3,Y+14,X+17,Y+7);g.quadraticCurveTo(X+34,Y+2,X+42,Y+16);g.quadraticCurveTo(X+48,Y+36,X+40,Y+42);g.quadraticCurveTo(X+20,Y+48,X+5,Y+36);fillc(g,c[0]);out(g);el(g,X+20,Y+17,10,6,c[1],-.4);line(g,c[2],2.5,X+28,Y+26,X+35,Y+32,X+33,Y+39)}
let tall=function(g,c,X,Y,q,x,y){const t=R.over?null:th();
  if(c==='o'){if(R.over){rock(g,X,Y,R.opt.b==='sand'||R.opt.b==='ochre'?['#b27a42','#d59b5e','#7d4d28']:['#867873','#a89a93','#5b4f4e'],q);return}el(g,X+26,Y+42,24,8,'rgba(15,8,25,.35)');box(g,X+3,Y+4,T-6,T-8,5,t[3]);out(g);box(g,X+3,Y-6,T-6,30,5,t[2]);out(g);box(g,X+9,Y-1,T-18,19,3,'rgba(255,245,220,.12)')}
  if(c==='k'){el(g,X+25,Y+36,15,6,'rgba(15,8,25,.3)');box(g,X+12,Y+6,24,32,5,'#a4713d');out(g);el(g,X+24,Y+8,12,7,'#cf9a58');out(g,2);el(g,X+24,Y+8,5,3,'#a4713d')}
  if(c==='q'){el(g,X+24,Y+30,12,7,'#cf9a58');out(g,2);line(g,'#8a5a2c',2,X+17,Y+30,X+31,Y+30)}
  if(c==='H')rock(g,X,Y,['#d6cdbd','#f3ecdd','#a4988a'],q);if(c==='X')rock(g,X,Y,['#4d4560','#6d638a','#2c2540'],q);
  if(c==='c'){const k=R.over?'#867873':t[3];box(g,X+1,Y+1,T-2,T-2,4,k);out(g);line(g,INK,3,X+24,Y+4,X+18,Y+18,X+30,Y+26,X+20,Y+44);line(g,INK,2,X+30,Y+26,X+44,Y+20);line(g,INK,2,X+18,Y+18,X+6,Y+24)}
  if(c==='r'){for(let i=0;i<5;i++){const a=X+4+i*10;g.beginPath();g.moveTo(a,Y+48);g.bezierCurveTo(a-12,Y+30,a+16,Y+20,a+(q()-.5)*16,Y);g.lineWidth=7;g.strokeStyle=INK;g.stroke();g.lineWidth=4;g.strokeStyle=R.A.theme==='ice'?'#cdeaf7':['#8a5a3c','#a06e46'][i%2];g.stroke()}}
  if(c==='O'||c==='B'){const up=cls(c)==='solid',k=c==='O'?['#d9702e','#f09a52','#96431a']:['#3f74b5','#74a6dd','#254a7c'];if(up){el(g,X+26,Y+42,24,8,'rgba(15,8,25,.3)');box(g,X+2,Y+2,T-4,T-4,4,k[2]);out(g);box(g,X+2,Y-6,T-4,34,4,k[0]);out(g);box(g,X+9,Y,T-18,20,3,k[1])}else{box(g,X+4,Y+6,T-8,T-12,4,k[2]);out(g,2);box(g,X+9,Y+11,T-18,T-22,3,k[0])}}
  if(c==='f'){box(g,X+20,Y+2,8,42,2,'#a87848');out(g,2);if(tile(x,y+1)==='f'||tile(x,y-1)==='f')line(g,'#8a5e3a',5,X+24,Y+14,X+24,Y+60);el(g,X+24,Y+4,6,4,'#c79560')}
  if(c==='J'){for(let i=0;i<3;i++){line(g,INK,8,X+8+i*16,Y-4,X+8+i*16,Y+46);line(g,'#8d93a3',4.5,X+8+i*16,Y-4,X+8+i*16,Y+46)}line(g,INK,8,X,Y+6,X+T,Y+6);line(g,'#8d93a3',4.5,X,Y+6,X+T,Y+6)}
  if(c==='G'){el(g,X+26,Y+42,20,7,'rgba(20,10,30,.3)');g.beginPath();g.moveTo(X+10,Y+42);g.lineTo(X+10,Y+18);g.arc(X+24,Y+18,14,PI,0);g.lineTo(X+38,Y+42);g.closePath();fillc(g,'#9c93a3');out(g);line(g,'#6f6678',3,X+18,Y+22,X+30,Y+22);line(g,'#6f6678',3,X+18,Y+29,X+27,Y+29)}
  if(c==='h'){const v=y===0?22:y===RH-1?24:24;el(g,X+24,Y+v,15,15,INK);g.beginPath();g.arc(X+24,Y+v,11,0,TAU);out(g,6,'#e9b84c');el(g,X+24,Y+v-11,5,5,'#fff0c0')}
  if(c==='t'){if(R.over){el(g,X+25,Y+40,19,7,'rgba(40,25,30,.28)');const L=R.opt.b==='sand'?['#7f8f4a','#9db05c','#566332']:LEAF[1+(x+y)%3];g.beginPath();for(const[a,b,r]of[[14,30,12],[34,30,12],[24,20,14]]){g.moveTo(X+a+r,Y+b);g.arc(X+a,Y+b,r,0,TAU)}out(g,5);for(const[a,b,r]of[[14,30,12],[34,30,12],[24,20,14]])el(g,X+a,Y+b,r,r,L[0]);el(g,X+19,Y+16,7,5,L[1])}
    else{el(g,X+25,Y+40,16,6,'rgba(15,8,25,.35)');g.beginPath();g.moveTo(X+13,Y+14);g.bezierCurveTo(X,Y+26,X+10,Y+44,X+24,Y+43);g.bezierCurveTo(X+38,Y+44,X+48,Y+26,X+35,Y+14);g.closePath();fillc(g,'#c98d5a');out(g);el(g,X+24,Y+13,12,5,'#7a4a32');out(g,2);line(g,'#e9b98a',3,X+14,Y+24,X+15,Y+33);line(g,'#8d5636',2.5,X+12,Y+30,X+37,Y+30)}}}

// ---------- people ----------
const LOOK={king:{skin:'#a9cbe0',hair:'#fffaec',coat:'#3f5f9c',trim:'#e9b84c',skirt:1,beard:1,big:1.6},hero:{skin:'#e3a97c',hair:'#3a2732',coat:'#8a5a38',trim:'#efe0c2',scarf:'#cf3f2c',legs:'#3f3a55',mess:1},ada:{skin:'#8d5a3f',hair:'#2a1d2c',coat:'#dca53c',trim:'#fff0cd',legs:'#5a3a2c',bun:1,skirt:1},bram:{skin:'#d99a72',hair:'#b9b2b6',coat:'#5d6b7c',trim:'#8a5a38',beard:1,big:1.12,legs:'#3a3040'},
 keeper:{skin:'#e0b08c',hair:'#dcd5cf',coat:'#7b4d74',trim:'#f0dcb2',skirt:1,bun:1},vane:{skin:'#d9cfe2',hair:'#1d1828',coat:'#3a2a5c',trim:'#b98cff',skirt:1,tallhat:1,big:1.15},guard:{skin:'#d7a184',hair:'#8f88a5',coat:'#8f88a5',trim:'#c6c0d6',hood:1,legs:'#4a4560',spear:1},guard2:{skin:'#c99678',hair:'#544a78',coat:'#544a78',trim:'#c04a2b',hood:1,legs:'#2c2644',spear:1,big:1.06},
 bone:{skin:'#fbf0d0',hair:'#f2dcae',coat:'#6a2f5c',trim:'#f2dcae',legs:'#e4bd80',skull:1},bone2:{skin:'#cfe6f0',hair:'#cfe6f0',coat:'#27386a',trim:'#cfe9f5',legs:'#94bfe8',skull:1},waker:{skin:'#c7ab7b',hair:'#b3955f',coat:'#b3955f',trim:'#dcc496',legs:'#8d7344',hood:1,stone:1},wrap:{skin:'#d8cbb0',hair:'#c6b797',coat:'#c6b797',trim:'#a3936f',legs:'#a3936f',wrap:1},
 gorse:{skin:'#c98b68',hair:'#5a3a2c',coat:'#5f4a3a',trim:'#c04a2b',legs:'#2c2430',beard:1,big:1.7},eelw:{skin:'#7fb09b',hair:'#3e6e6b',coat:'#3e6e6b',trim:'#e8d48a',skirt:1,big:1.2},wendel:{skin:'#e6b796',hair:'#e9e4da',coat:'#4e7a6c',trim:'#dca53c',beard:1,tallhat:0},mira:{skin:'#e8c4a8',hair:'#8f2f3f',coat:'#a89bb8',trim:'#efe6f4',skirt:1,bun:1},odile:{kettle:1},keg:{keg:1},
 red:{skin:'#d9a07c',hair:'#8f3a1e',coat:'#b0562f',trim:'#f0d9a8',legs:'#4a3228'},blue:{skin:'#a86f4e',hair:'#2a1d1c',coat:'#4a7a9c',trim:'#f0e2c2',legs:'#33304a'},green:{skin:'#e3b08c',hair:'#6a4a2c',coat:'#6f8a4a',trim:'#f0e2c2',skirt:1,bun:1},kid:{skin:'#c98b68',hair:'#2a1d1c',coat:'#d6912e',trim:'#fff0cd',legs:'#4a5a7a',big:.78,mess:1},kid2:{skin:'#eabf9c',hair:'#c2572a',coat:'#7b9cbd',trim:'#fff0cd',skirt:1,big:.78,bun:1}};
const WHO={bram:'bram',bramhome:'bram',smith:'bram',adacell:'ada',adaway:'ada',keeper0:'keeper',innkeep:'red',patron:'wendel',nessa:'kid2',nessamum:'green',girl:'kid2',boy:'kid',librarian:'blue',herb:'keeper',eel:'eelw',race:'red',camper:'blue',keeper:'green',pell:'wendel',wendel:'wendel',mira:'mira',kegman:'red',picker:'guard2',mole:'moleman',crow:'crowman',stump:'stump'};
let person=personV;
function personV(g,x,y,L,o={}){const dir=o.dir||0,w=o.w||0,s=(L.big||1),st=sin(w)*4,bob=abs(cos(w))*2*(o.w?1:0)+(o.w?0:sin(G.t*2.4+x)*.7);g.save();g.translate(x,y);if(!o.noshadow)el(g,0,2,15*s,6*s,'rgba(15,8,25,.35)');g.scale(s*(o.flip||1),s);g.translate(0,-(o.z||0));
  if(L.kettle){g.translate(0,-bob);el(g,0,-13,15,13,'#d59a3c');out(g);el(g,-5,-18,5,4,'#ffe0a0');line(g,INK,7,13,-16,22,-24);line(g,'#d59a3c',4,13,-16,22,-24);g.beginPath();g.arc(0,-24,10,PI,0);out(g,3.5);el(g,0,-26,5,3,'#a4713d');out(g,2);if(sin(G.t*3)>0)el(g,26,-30-((G.t*20)%14),4,3,'rgba(255,255,255,.5)');g.restore();return}
  if(L.keg){box(g,-15,-32,30,32,8,'#a4552f');out(g);line(g,'#3f3a55',4,-15,-24,15,-24);line(g,'#3f3a55',4,-15,-8,15,-8);line(g,'#efe0c2',3,0,-32,5,-41);el(g,5,-42,3+sin(G.t*20)*2,3+sin(G.t*20)*2,'#ffd66b');el(g,-5,-17,2,3,INK);el(g,5,-17,2,3,INK);g.restore();return}
  // legs
  if(L.skirt){}else{box(g,-9,-10-max(0,st),7,11+max(0,st)*.2,3,L.legs);out(g,2);box(g,2,-10-max(0,-st),7,11+max(0,-st)*.2,3,L.legs);out(g,2)}
  g.translate(0,-bob);
  const back=dir===2,side=dir===1||dir===3,fl=dir===1?-1:1;
  if(o.behind)o.behind(g);
  // scarf tail
  if(L.scarf&&!back){const q=sin(G.t*6)*3+st;g.beginPath();g.moveTo(-6*fl,-25);g.quadraticCurveTo(-17*fl,-24+q,-21*fl,-15+q);g.quadraticCurveTo(-13*fl,-17+q,-6*fl,-20);g.closePath();fillc(g,L.scarf);out(g,2)}
  // body
  g.beginPath();if(L.skirt){g.moveTo(-9,-27);g.lineTo(9,-27);g.quadraticCurveTo(13,-10,15+st*.3,0);g.lineTo(-15+st*.3,0);g.quadraticCurveTo(-13,-10,-9,-27)}else{g.moveTo(-10,-27);g.lineTo(10,-27);g.quadraticCurveTo(13,-14,12,-6);g.lineTo(-12,-6);g.quadraticCurveTo(-13,-14,-10,-27)}g.closePath();fillc(g,L.coat);out(g);
  if(L===LOOK.hero&&!o.coat){if(!back){box(g,side?-3+fl*3:-6,-23,side?9:12,16,2,'#5b3a28')}}else if(!back)line(g,L.trim,2.5,side?fl*5:0,-24,side?fl*6:0,-7);
  if(L.wrap)for(let i=0;i<4;i++)line(g,L.trim,2,-10,-22+i*5,10,-24+i*5);
  // arms
  const ax=side?0:11;if(!o.noarms){line(g,INK,8,-ax,-22,-ax-(side?0:2)+st*.4,-12);line(g,L.coat===LOOK.hero.coat&&!o.coat?L.trim:L.coat,4.5,-ax,-22,-ax-(side?0:2)+st*.4,-12);if(!side){line(g,INK,8,ax,-22,ax+2-st*.4,-12);line(g,L.coat===LOOK.hero.coat&&!o.coat?L.trim:L.coat,4.5,ax,-22,ax+2-st*.4,-12)}}
  if(L.spear&&!o.nospear){const sx=side?fl*8:14;line(g,INK,6,sx,-2,sx,-46);line(g,'#8a5e3a',3,sx,-2,sx,-46);g.beginPath();g.moveTo(sx-5,-45);g.lineTo(sx,-58);g.lineTo(sx+5,-45);g.closePath();fillc(g,'#cfd3dd');out(g,2)}
  if(L.scarf){box(g,-10,-30,20,7,3,L.scarf);out(g,2)}
  // head
  const hx=side?fl*1.5:0;el(g,hx,-38,12.5,12,L.skin);out(g);
  if(L.skull){el(g,hx+(side?fl*4:-4.5),-38,3.2,3.8,INK);if(!side)el(g,4.5,-38,3.2,3.8,INK);line(g,INK,1.6,hx-4,-31,hx+4,-31)}
  else{if(!back){const e=side?[[fl*6,-37]]:[[-4.5,-37],[4.5,-37]];const bl=(G.t+x)%3.7<.12;for(const[a,b]of e){if(bl||o.sleep)line(g,INK,2,a-2,b,a+2,b);else el(g,a,b,1.9,2.7,INK)}el(g,side?fl*9:-8,-33,2.6,1.6,'rgba(210,80,60,.35)');if(!side)el(g,8,-33,2.6,1.6,'rgba(210,80,60,.35)')}
   if(L.hood){g.beginPath();g.arc(hx,-39,13.5,back?0:PI*.95,back?TAU:PI*2.05);if(!back){g.quadraticCurveTo(hx,-46,hx-13,-37)}g.closePath();fillc(g,L.hair);out(g);if(!back&&!L.stone)line(g,L.trim,3,hx-12,-31,hx+12,-31)}
   else{g.beginPath();if(back)g.arc(hx,-39,13.5,0,TAU);else if(side){g.moveTo(hx+fl*11,-43);g.quadraticCurveTo(hx+fl*4,-54,hx-fl*8,-49);g.quadraticCurveTo(hx-fl*17,-40,hx-fl*11,-29);g.quadraticCurveTo(hx-fl*4,-34,hx-fl*2,-42);g.closePath()}else{g.moveTo(-13,-36);g.quadraticCurveTo(-15,-53,0,-52);g.quadraticCurveTo(15,-53,13,-36);g.quadraticCurveTo(8,-45,0,-44);g.quadraticCurveTo(-8,-45,-13,-36);g.closePath()}fillc(g,L.hair);out(g);
     if(L.mess){for(const[a,b,c,d]of[[-6,-50,-10,-57],[1,-51,2,-59],[7,-49,13,-55]])line(g,INK,6,hx+a,b,hx+c,d);for(const[a,b,c,d]of[[-6,-50,-10,-57],[1,-51,2,-59],[7,-49,13,-55]])line(g,L.hair,3.5,hx+a,b,hx+c,d)}
     if(L.bun){el(g,hx-(side?fl*10:0),side?-48:-54,6,6,L.hair);out(g,2)}}
   if(L.beard&&!back){g.beginPath();g.moveTo(hx-9,-33);g.quadraticCurveTo(hx,-18,hx+9,-33);g.quadraticCurveTo(hx,-29,hx-9,-33);fillc(g,L.hair);out(g,2)}
   if(L.tallhat){box(g,hx-15,-51,30,5,2,'#1d1828');out(g,2);box(g,hx-9,-70,18,20,3,'#2b2140');out(g,2);line(g,L.trim,3,hx-8,-54,hx+8,-54)}}
  if(o.front)o.front(g);g.restore()}

const FORKC=['','#aeb4bf','#e8bf55','#ffcf74','#fff0a0'];
let forkArt=function(g,l,s=1){g.save();g.scale(s,s);line(g,INK,7,0,8,0,-24);line(g,'#8a5a38',3.6,0,8,0,-24);const c=FORKC[l]||'#aeb4bf';for(const w of[[INK,7.5],[c,4]]){g.beginPath();g.moveTo(-6,-48);g.lineTo(-6,-32);g.quadraticCurveTo(-6,-25,0,-25);g.quadraticCurveTo(6,-25,6,-32);g.lineTo(6,-48);g.lineWidth=w[1];g.strokeStyle=w[0];g.lineCap='round';g.stroke()}g.restore()}
function drawHero(g){const S=G.S,p=P;if(p.fall>0){const k=clamp(p.fall/.55,0,1);g.save();g.translate(p.x,p.y);g.scale(k,k);g.rotate((1-k)*4);g.globalAlpha=k;person(g,0,14,heroLook(),{dir:0,noshadow:1});g.restore();return}
  if(p.inv>0&&floor(p.inv*14)%2&&G.mode==='play')g.globalAlpha=.45;if(p.cloak>0)g.globalAlpha=.32;
  if(p.ride){box(g,p.x-22,p.y-12,44,32,6,'#6fb8a5');out(g);box(g,p.x-15,p.y-6,30,20,4,'#a5e0d0')}
  if(p.swim){g.save();g.beginPath();g.rect(p.x-40,p.y-80,80,78);g.clip();person(g,p.x,p.y+16,heroLook(),{dir:p.dir,w:p.w,noshadow:1});g.restore();el(g,p.x,p.y-2,20+sin(G.t*5)*2,6);out(g,2.5,'#e3f5ee');g.globalAlpha=1;return}
  if(p.roll>0){g.save();g.translate(p.x,p.y-14);g.rotate((p.rx<0?-1:1)*(1-p.roll/.26)*TAU);el(g,0,0,17,16,heroLook().coat);out(g);el(g,5,-4,8,8,heroLook().hair);line(g,'#cf3f2c',6,-14,2,-4,10);g.restore();g.globalAlpha=1;return}
  const act=p.sw>0||p.spin>0||p.ch>.2||p.anim>0,k=p.sw>0?1-p.sw/.26:0;
  const wep=()=>{const base=[PI,-PI/2,0,PI/2][p.dir];g.save();g.translate(p.x,p.y-16);
    if(p.spin>0){g.rotate(base+(1-p.spin/.35)*TAU);g.translate(0,-14);forkArt(g,S.fork)}
    else if(p.sw>0){const a=base+lerp(-1.35,1.25,k*k*(3-2*k));g.rotate(a);g.translate(0,-12);forkArt(g,S.fork)}
    else if(p.ch>.2){g.rotate(base-1.5);g.translate(0,-8);forkArt(g,S.fork);if(p.ch>.7)el(g,0,-40,8+sin(G.t*20)*3,8+sin(G.t*20)*3,'rgba(255,230,150,.7)')}
    else if(p.anim>0&&p.an==='mallet'){const q=1-p.anim/.34;g.rotate(base+lerp(-1.8,.1,min(1,q*2.4)));g.translate(0,-10);line(g,INK,7,0,8,0,-24);line(g,'#8a5a38',3.6,0,8,0,-24);box(g,-14,-42,28,19,4,'#c79560');out(g)}
    else if(p.anim>0){g.rotate(base);g.translate(0,-26);icon(p.an==='bell'?'bell':p.an==='sling'?'sling':'ember',sin(G.t*40)*(p.an==='bell'?4:0),0,.75)}
    g.restore()};
  if(p.dir===2&&act)wep();
  const sh=S.shield?g=>{const d=p.dir,q=d===1?[-9,-14]:d===3?[7,-14]:d===0?[-12,-13]:[12,-15];if(d===2)return;const c=['','#a4713d','#c9d3de','#8fe0d6'][S.shield];el(g,q[0],q[1],d===1||d===3?6:9,10,c);out(g,2);el(g,q[0],q[1],3,4,'#dca53c')}:null;
  person(g,p.x,p.y+8,heroLook(),{dir:p.dir,w:p.mv?p.w:0,coat:S.coat,behind:p.dir!==2&&!act&&S.fork?g=>{g.save();g.translate(p.dir===1?6:p.dir===3?-6:8,-14);g.rotate(p.dir===1?.5:p.dir===3?-.5:.55);forkArt(g,S.fork,.8);g.restore()}:p.dir===2&&!act&&S.fork?null:null,front:p.hold?null:p.dir===2&&!act&&S.fork?g=>{g.save();g.translate(0,-16);g.rotate(.6);forkArt(g,S.fork,.8);g.restore()}:sh,noarms:0});
  if(p.dir!==2&&act)wep();
  if(p.sw>0||p.spin>0){const base=[PI/2,PI,-PI/2,0][p.dir],a0=p.spin>0?base:base-1.35,a1=p.spin>0?base+(1-p.spin/.35)*TAU:base+lerp(-1.35,1.25,k);g.beginPath();g.arc(p.x,p.y-14,52,a0,a1);g.lineWidth=13;g.strokeStyle='rgba(255,240,200,.32)';g.stroke();g.beginPath();g.arc(p.x,p.y-14,57,a0,a1);g.lineWidth=3;g.strokeStyle='rgba(255,250,230,.8)';g.stroke()}
  g.globalAlpha=1;
  if(p.thorn>0)for(let i=0;i<10;i++){const a=G.t*2+i*TAU/10;g.save();g.translate(p.x+cos(a)*34,p.y-12+sin(a)*24);g.rotate(a);g.beginPath();g.moveTo(-6,-5);g.lineTo(10,0);g.lineTo(-6,5);g.closePath();fillc(g,'#8fbf5a');out(g,2);g.restore()}
  if(p.hk){const h=p.hk;line(g,INK,4.5,p.x,p.y-10,h.x,h.y);line(g,'#e8d5a8',2,p.x,p.y-10,h.x,h.y);el(g,h.x,h.y,6,6,'#c9d3de');out(g,2)}
  if(p.hold){const b=min(1,p.hold.t*4);g.save();g.translate(p.x,p.y-72-b*8);if(!p.hold.q)for(let i=0;i<8;i++){const a=G.t+i*TAU/8;line(g,'rgba(255,225,140,.55)',3,cos(a)*26,sin(a)*26,cos(a)*38,sin(a)*38)}if(p.hold.k==='note'){el(g,0,0,20,20,PLUM);out(g,3,BRASS);G_text(g,NN[p.hold.n],0,1,30)}else icon(p.hold.k,0,0,1.15*b);g.restore()}}
function G_text(g,s,x,y,z,c=PAPER){if(g===C){text(s,x,y,{a:'center',s:z,c,b:1});return}g.font=FH(z);g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)}
const HC=[LOOK.hero,Object.assign({},LOOK.hero,{coat:'#4f79a8',trim:'#d8e6f0'}),Object.assign({},LOOK.hero,{coat:'#c0352b',trim:'#ffd98a',scarf:'#dca53c'})];
const heroLook=()=>HC[G.S?G.S.coat:0];

// ---------- icons ----------
function icon(k,x,y,s=1){const g=C;g.save();g.translate(x,y);g.scale(s,s);const L=(c,w,...p)=>{line(g,INK,w+4,...p);line(g,c,w,...p)},E=(x,y,a,b,c,r)=>{el(g,x,y,a,b,c,r);out(g,2.4)},B=(x,y,w,h,r,c)=>{box(g,x,y,w,h,r,c);out(g,2.4)};
  const rod=c=>{L('#8a5a38',4,-12,16,8,-8);E(11,-12,8,8,c);el(g,9,-15,3,2.5,'#fff')},ch=c=>{E(0,0,18,18,c);line(g,PAPER,3.5,-6,8,-6,-8,7,-11,7,5);el(g,-9,8,4,3.2,PAPER);el(g,4,5,4,3.2,PAPER)},key=c=>{L(c,5,0,-4,0,16);L(c,4,0,15,8,15);L(c,4,0,9,6,9);g.beginPath();g.arc(0,-9,8,0,TAU);out(g,9);out(g,4.5,c)};
  ({bell(){g.beginPath();g.moveTo(-14,8);g.quadraticCurveTo(-9,3,-9,-5);g.arc(0,-6,9,PI,0);g.quadraticCurveTo(9,3,14,8);g.closePath();fillc(g,'#e9b84c');out(g,2.6);E(0,11,4,4,'#a4713d');L('#8a5a38',4,0,-16,0,-21);el(g,-4,-4,2.5,6,'#fff0c0')},
   sling(){g.beginPath();g.arc(-4,0,17,-1.2,1.2);out(g,9);out(g,5,'#a4713d');line(g,'#efe0c2',2,2,-16,2,16);L('#c9d3de',3,-14,0,17,0);g.beginPath();g.moveTo(22,0);g.lineTo(13,-6);g.lineTo(13,6);g.closePath();fillc(g,'#c9d3de');out(g,2)},
   pot(){E(0,4,14,14,'#4a4560');el(g,-5,-1,4,3,'#8f88a5');B(-5,-13,10,6,2,'#8a5a38');L('#efe0c2',2.5,2,-13,9,-20);el(g,10,-21,4,4,'#ffb454')},
   frost(){rod('#a9dcf2')},ember(){rod('#ee7a35')},block(){rod('#7fd3c4');B(-18,-18,14,14,3,'#7fd3c4')},thorn(){rod('#8fbf5a')},
   shell(){g.beginPath();g.moveTo(-14,12);g.bezierCurveTo(-20,-10,0,-20,12,-14);g.bezierCurveTo(20,-6,14,12,-14,12);fillc(g,'#f2c9b0');out(g,2.6);for(let i=0;i<3;i++)line(g,'#c98a78',2,-8+i*6,10,-2+i*6,-12+i*2);el(g,5,3,5,4,'#a45a5a')},
   mallet(){L('#8a5a38',5,-10,16,6,-6);g.save();g.translate(7,-9);g.rotate(.6);B(-13,-9,26,18,4,'#c79560');line(g,'#8a5a38',2,-6,-8,-6,8);g.restore()},
   hook(){L('#8a5a38',5,-14,14,-2,2);line(g,'#efe0c2',2,-2,2,8,-8);g.beginPath();g.arc(9,-9,7,-2.4,1.6);out(g,8);out(g,4,'#c9d3de')},
   cloak(){g.beginPath();g.moveTo(0,-18);g.quadraticCurveTo(14,-14,16,16);g.quadraticCurveTo(8,11,0,16);g.quadraticCurveTo(-8,11,-16,16);g.quadraticCurveTo(-14,-14,0,-18);fillc(g,'#8d86a3');out(g,2.6);el(g,0,-6,6,7,INK)},
   pipe(){for(let i=0;i<5;i++)B(-15+i*6,-10,6,24-i*4,2,i%2?'#d8b066':'#c79a4c');L('#a4552f',3,-15,-2,15,-2)},
   fire(){ch('#c04a2b')},sky(){ch('#4a7fb0')},ground(){ch('#8a6a3c')},
   coin(){E(0,0,15,15,'#e9b84c');g.beginPath();g.arc(0,0,9,0,TAU);out(g,2.5,'#a8752a')},bolts(){for(const i of[-7,0,7])L('#c9d3de',3,i-5,14,i+5,-14)},pots(){icon0(g,'pot')},
   key(){key('#c9d3de')},great(){key('#e9b84c');E(0,-9,3,3,'#c04a2b')},oak(){key('#a4713d')},brass(){key('#dca53c')},glass(){key('#a9dcf2')},
   flask(){g.beginPath();g.moveTo(-4,-16);g.lineTo(-4,-6);g.quadraticCurveTo(-14,2,-12,12);g.quadraticCurveTo(0,20,12,12);g.quadraticCurveTo(14,2,4,-6);g.lineTo(4,-16);g.closePath();fillc(g,G.S&&G.S.full?'#e2573f':'#cfe0e6');out(g,2.6);B(-5,-20,10,6,2,'#a4713d')},
   lantern(){B(-9,-8,18,20,4,'#5b3a28');box(g,-5,-4,10,12,2,'#ffd66b');g.beginPath();g.arc(0,-10,8,PI,0);out(g,3)},fork1(){g.rotate(.7);forkArt(g,1,.8)},fork2(){g.rotate(.7);forkArt(g,2,.8)},fork3(){g.rotate(.7);forkArt(g,3,.8)},fork4(){g.rotate(.7);forkArt(g,4,.8)},
   gloves(){B(-12,-4,20,20,6,'#c79560');B(6,-2,9,12,4,'#c79560');for(let i=0;i<3;i++)B(-12+i*7,-16,7,16,3,'#c79560');box(g,-12,10,20,5,1,'#8a5a38')},iron(){B(-12,-4,20,20,6,'#8d93a3');B(6,-2,9,12,4,'#8d93a3');for(let i=0;i<3;i++)B(-12+i*7,-16,7,16,3,'#8d93a3');box(g,-12,10,20,5,1,'#4a4560')},
   wax(){E(0,4,11,13,'#f0dba0');el(g,-3,0,3,5,'#fff5d5');L('#c04a2b',2.5,-9,-14,0,-8,9,-14)},boots(){g.beginPath();g.moveTo(-9,-16);g.lineTo(3,-16);g.lineTo(3,2);g.quadraticCurveTo(16,3,15,14);g.lineTo(-10,14);g.closePath();fillc(g,'#c04a2b');out(g,2.6);line(g,'#ffd98a',3,-9,-9,3,-9)},
   fins(){g.beginPath();g.moveTo(-4,-14);g.quadraticCurveTo(4,-14,5,-4);g.lineTo(15,14);g.lineTo(-14,14);g.closePath();fillc(g,'#3e9a94');out(g,2.6);for(const i of[-5,1,7])line(g,'#1f5a5c',2,i*.4,-2,i,12)},
   net(){L('#8a5a38',4,-14,16,2,-2);g.beginPath();g.arc(6,-7,10,0,TAU);fillc(g,'rgba(240,240,250,.5)');out(g,3)},spade(){L('#8a5a38',4,6,-16,-3,4);g.beginPath();g.moveTo(-10,0);g.lineTo(5,6);g.quadraticCurveTo(0,18,-12,16);g.quadraticCurveTo(-14,6,-10,0);fillc(g,'#c9d3de');out(g,2.4)},
   primer(){B(-13,-16,26,32,3,'#3e6e6b');box(g,-8,-10,16,10,2,'#e8d48a');line(g,'#1f4a4a',3,-9,-16,-9,16)},coat(){coatIc(g,'#4f79a8')},redcoat(){coatIc(g,'#c0352b')},shield3(){E(0,0,15,17,'#8fe0d6');E(0,0,6,7,'#dca53c');el(g,-6,-7,3,5,'#fff')},shield2(){E(0,0,15,17,'#c9d3de');E(0,0,6,7,'#dca53c')},
   shard(){heart2(g,.5)},heart(){heart2(g,1)}}[k]||(()=>E(0,0,12,12,'#8f6fc0')))();g.restore()}
const icon0=(g,k)=>icon(k,0,0,1);
function coatIc(g,c){g.beginPath();g.moveTo(-7,-15);g.lineTo(7,-15);g.lineTo(17,0);g.lineTo(11,5);g.lineTo(10,16);g.lineTo(-10,16);g.lineTo(-11,5);g.lineTo(-17,0);g.closePath();fillc(g,c);out(g,2.6);line(g,'#ffe3a6',2.5,0,-14,0,15)}
function heart2(g,f){g.beginPath();g.moveTo(0,15);g.bezierCurveTo(-26,-4,-14,-22,0,-9);g.bezierCurveTo(14,-22,26,-4,0,15);fillc(g,f<1?'#5a3a5c':'#e2573f');if(f<1){g.save();g.clip();g.fillStyle='#e2573f';g.fillRect(-24,-24,24,24);g.restore();g.beginPath();g.moveTo(0,15);g.bezierCurveTo(-26,-4,-14,-22,0,-9);g.bezierCurveTo(14,-22,26,-4,0,15)}out(g,2.6)}

function bigBell(x,y,s,glow,up,crack,broke){const g=C;g.save();g.translate(x,y);g.scale(s,up?-s:s);const p=()=>{g.beginPath();g.moveTo(-150,0);g.quadraticCurveTo(-112,-34,-106,-110);g.bezierCurveTo(-98,-196,-52,-214,0,-214);g.bezierCurveTo(52,-214,98,-196,106,-110);g.quadraticCurveTo(112,-34,150,0);g.closePath()};
  p();const gr=g.createLinearGradient(-130,0,130,0);gr.addColorStop(0,glow?'#a87422':'#5a4a5e');gr.addColorStop(.35,glow?'#f7cf73':'#a08a7c');gr.addColorStop(1,glow?'#8a5a1c':'#3d3048');g.fillStyle=gr;g.fill();out(g,6);for(const yy of[-26,-44,-168]){g.beginPath();g.moveTo(-132+(-yy)*.28,yy);g.quadraticCurveTo(0,yy+16,132+yy*.28,yy);out(g,4,'rgba(30,18,40,.5)')}
  g.beginPath();g.ellipse(0,0,150,20,0,0,TAU);fillc(g,'#1a1024');out(g,6);if(crack)line(g,'#0c0815',12,-60,-20,-40,-70,-62,-110,-38,-150);if(broke){g.beginPath();g.moveTo(-60,-4);g.lineTo(-20,-30);g.lineTo(10,-6);g.lineTo(50,-26);g.lineTo(70,0);g.closePath();fillc(g,'#0c0815')}g.restore()}
let titleC=null;
function titleArt(t){const g=C;const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1a1238');gr.addColorStop(.55,'#4b2f6b');gr.addColorStop(.8,'#a5505a');gr.addColorStop(1,'#d98a4e');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const q=seeded(5);for(let i=0;i<60;i++){const x=q()*W,y=q()*300;el(g,x,y,1+q()*1.6,1+q()*1.6,'rgba(255,240,210,'+(.3+.5*abs(sin(t+i)))+')')}
  g.beginPath();{const a=atan2(-16,22),D=hypot(22,16),e=Math.acos((56*56+D*D-46*46)/(2*56*D)),f=Math.acos((46*46+D*D-56*56)/(2*46*D));g.arc(760,170,56,a+e,a-e+TAU);g.arc(782,154,46,a+PI+f,a+PI-f,true)}g.closePath();fillc(g,'#ffe9bd');
  for(const[y,c,a,f]of[[395,'#3a2559',46,.006],[450,'#2c1c48',34,.011]]){g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=20)g.lineTo(x,y+sin(x*f+y)*a+sin(x*f*2.7)*a*.4);g.lineTo(W,H);fillc(g,c)}
  for(let i=0;i<4;i++){const k=((t*.35+i/4)%1);g.beginPath();g.ellipse(W/2,250,160+k*420,40+k*130,0,0,TAU);g.lineWidth=5*(1-k);g.strokeStyle='rgba(255,214,120,'+.5*(1-k)+')';g.stroke()}
  bigBell(W/2,196,.98,1,true);el(g,W/2,520,430,96,'#1f1436');
  person(g,W/2-250,468,LOOK.hero,{dir:3,behind:g=>{g.save();g.translate(-8,-14);g.rotate(-.5);forkArt(g,2,.9);g.restore()}});person(g,W/2+246,470,LOOK.ada,{dir:1});
  for(let i=0;i<14;i++){const x=(i*83+t*26)%(W+60)-30,y=200+((i*57)%260)+sin(t*1.3+i)*24;el(g,x,y,6,3,LEAF[i%4][1],t+i)}}
