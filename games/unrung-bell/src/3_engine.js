// ---------- game state ----------
const G={mode:'title',S:null,t:0,shake:0,flash:0,ripples:[],parts:[],msgs:[],floats:[],headless:false,opt:{gentle:false,shake:true,mus:6,sfx:8,rec:true}};
let R=null,P=null;
const TOOLS={bell:'Handbell',sling:'Slingbow',pot:'Blast pots',frost:'Frost Reed',shell:'Echo Shell',mallet:'Mallet',hook:'Line and Hook',ember:'Ember Rod',block:'Block Reed',cloak:'Grey Cloak',thorn:'Thorn Staff',pipe:'Reed Pipe',fire:'Fire Chord',sky:'Sky Chord',ground:'Ground Chord'};
const TORDER=Object.keys(TOOLS);
function newState(){return{v:1,hp:12,mhp:12,mp:100,coins:0,pots:0,maxPots:10,bolts:0,maxBolts:30,shards:0,fork:0,shield:0,coat:0,gloves:0,notes:0,
  has:{},f:{},tiles:{},seen:{},slots:[null,null,null,null],flasks:0,full:0,key:{},great:{},room:'in/home',x:9*T,y:7*T,cp:null,time:0,falls:{},stage:0,beat:{}}}
const F=k=>!!G.S.f[k], setF=(k,v=1)=>{G.S.f[k]=v};
const tc=v=>(v+.5)*T;

// ---------- tiles ----------
const SOLID=new Set('#okHXcrwfJGt'.split(''));
function tile(x,y){return x<0||y<0||x>=RW||y>=RH?(x<0||x>=RW?(R.g[clamp(y,0,RH-1)][clamp(x,0,RW-1)]):R.g[clamp(y,0,RH-1)][clamp(x,0,RW-1)]):R.g[y][x]}
const water=()=>G.S.f.d7water|0;
function cls(c){ // what a tile does: solid, pit, water, lava, spike, ice, floor
  if(SOLID.has(c)||c==='h')return'solid';
  if(c==='O')return R.chime?'floor':'solid';if(c==='B')return R.chime?'solid':'floor';
  if(c==='_')return'pit';if(c==='U')return R.star?'floor':'pit';if(c==='u')return R.star?'pit':'floor';
  if(c==='~')return'water';if(c==='1')return water()>=1?'water':'solid';if(c==='2')return water()>=2?'water':'solid';
  if(c==='L'||c==='R'||c==='S')return'lava';if(c==='^')return'spike';if(c==='i')return'ice';return'floor'}
function setTile(x,y,c,keep=true){R.g[y][x]=c;R.dirty=true;if(keep){(G.S.tiles[R.key]=G.S.tiles[R.key]||{})[y*RW+x]=c}}
function blocked(x,y,hw,hh,who){ // is a box centred on x,y blocked for this mover
  const x0=floor((x-hw)/T),x1=floor((x+hw)/T),y0=floor((y-hh)/T),y1=floor((y+hh)/T);
  for(let b=y0;b<=y1;b++)for(let a=x0;a<=x1;a++){
    const c=cls(tile(a,b));
    if(c==='solid')return true;
    if(who!=='shot'&&R.occ[b*RW+a]&&a>=0&&a<RW)return true;
    if(who==='shot'&&R.occ[b*RW+a]===2)return true;
    if(who==='hero'){if(c==='water'&&!G.S.has.fins)return true}
    else if(who==='foe'){if(c!=='floor'&&c!=='ice'&&c!=='spike')return true;if(a<1||b<1||a>=RW-1||b>=RH-1)return true}
  }
  if(who==='hero'||who==='foe')for(const k in R.doors){const d=R.doors[k];if(!d.open&&x+hw>d.x*T&&x-hw<(d.x+d.w)*T&&y+hh>d.y*T&&y-hh<(d.y+d.h)*T)return true}
  return false}
function moveBox(e,dx,dy,hw,hh,who){let hit=0;
  const n=max(1,Math.ceil(max(abs(dx),abs(dy))/12));dx/=n;dy/=n;
  for(let i=0;i<n;i++){
    if(dx&&!blocked(e.x+dx,e.y,hw,hh,who))e.x+=dx;else if(dx){hit|=1;if(who==='hero'&&!dy)slideAssist(e,dx,0,hw,hh)}
    if(dy&&!blocked(e.x,e.y+dy,hw,hh,who))e.y+=dy;else if(dy){hit|=2;if(who==='hero'&&!dx)slideAssist(e,0,dy,hw,hh)}}
  return hit}
function slideAssist(e,dx,dy,hw,hh){for(const s of [8,16,22])for(const q of [-1,1]){
  if(dx&&!blocked(e.x+dx,e.y+q*s,hw,hh,'hero')&&!blocked(e.x,e.y+q*1.6,hw,hh,'hero')){e.y+=q*1.6;return}
  if(dy&&!blocked(e.x+q*s,e.y+dy,hw,hh,'hero')&&!blocked(e.x+q*1.6,e.y,hw,hh,'hero')){e.x+=q*1.6;return}}}

// ---------- rooms ----------
function loadRoom(key,x,y){
  const d=ROOMS[key];if(!d){console.error('no room',key);return}
  const A=AREAS[d.area],S=G.S;
  R={key,def:d,A,opt:d.opt,g:[],ents:[],shots:[],doors:{},occ:{},t:0,dirty:true,hush:!!A.hush||S.f.finalHush,dark:!!d.opt.dark,
     chime:S.f[d.area+'chime']|0,star:0,over:A.over,solved:F(key+'#s'),name:d.opt.name?PRETTY(d.opt.name):A.name,fall:d.opt.fall,boss:null,rideT:0};
  for(let j=0;j<RH;j++){R.g[j]=[];for(let i=0;i<RW;i++)R.g[j][i]=(i===0||j===0||i===RW-1||j===RH-1)?'#':'.'}
  for(const [c,a,b,w,h] of d.tiles)for(let j=b;j<min(RH,b+h);j++)for(let i=a;i<min(RW,a+w);i++)R.g[j][i]=c;
  for(const k in d.doors){const q=d.doors[k];
    if(A.over){const c=q.ty.length===1?q.ty:'.';const put=(i,j,ii,jj)=>{R.g[j][i]=c!=='.'?c:R.g[jj][ii]==='~'?'~':'.'};
      if(k==='n')for(let i=8;i<12;i++)put(i,0,i,1);if(k==='s')for(let i=8;i<12;i++)put(i,RH-1,i,RH-2);
      if(k==='w')for(let j=4;j<7;j++)put(0,j,1,j);if(k==='e')for(let j=4;j<7;j++)put(RW-1,j,RW-2,j)}
    else{const b=k==='n'?[9,0,2,1]:k==='s'?[9,RH-1,2,1]:k==='w'?[0,5,1,1]:[RW-1,5,1,1];
      for(let j=b[1];j<b[1]+b[3];j++)for(let i=b[0];i<b[0]+b[2];i++)R.g[j][i]='.';
      const dk=[key,q.to].sort().join('|');R.doors[k]={k,x:b[0],y:b[1],w:b[2],h:b[3],ty:q.ty,to:q.to,id:dk,own:q.own,open:true,an:1};}}
  if(d.opt.exit||(A.inside&&!d.opt.noexit)){R.exit=true;R.g[RH-1][9]=R.g[RH-1][10]='.'}
  const st=S.tiles[key];if(st)for(const i in st)R.g[floor(i/RW)][i%RW]=st[i];
  let sol=d.opt.solve;const hasBoss=d.ents.some(e=>e.t==='boss');
  if(!sol)sol=hasBoss?'boss':(Object.values(d.doors).some(q=>q.ty==='shut'&&q.own)?'kill':null);
  R.solve=sol==='none'?null:sol;
  for(const e of d.ents)spawnDef(e);
  for(const e of R.ents.slice())if(e.K.init&&!e.ini)e.K.init(e);
  R.ents=R.ents.filter(e=>!e.dead);
  if(x!==undefined){P.x=x;P.y=y}
  P.ex=P.x;P.ey=P.y;P.safe=[P.x,P.y];
  S.room=key;S.x=P.x;S.y=P.y;S.seen[key]=1;
  if(R.boss){R.lock=true;}
  updDoors(true);
  if(A.dun){if(d.opt.exit||hasBoss||Object.values(d.doors).some(q=>q.ty==='boss'))S.cp={room:key,x:P.x,y:P.y}}else if(!A.inside||!S.cp||/^d/.test(S.cp.room))S.cp={room:key,x:P.x,y:P.y};
  if(G.fol){G.fol.x=P.x;G.fol.y=P.y;G.fol.h=[]}
  Snd.play(R.boss?(A.n>=13?'final':'boss'):S.f.ended?'end':A.over&&!A.hush&&!S.f.dawn?'storm':d.area==='in'?(d.opt.cave?'dunA':'town'):A.song,tune());
  Tape.near([...Object.values(d.doors).map(q=>tune(q.to)),...(R.boss?['end/victory','end/gameover']:[])]);
  if(G.lastArea!==d.area||A.over){if(R.name&&!(A.dun&&G.lastArea===d.area)){G.banner={t:0,s:A.dun?'Level '+A.n:A.hush&&A.over?'The Hush':'',n:A.dun?A.name:R.name}}}
  G.lastArea=d.area;
  if(STORY.enter[key])STORY.enter[key]();
  save()}
function spawnDef(e){const K=KIND[e.t]||FOES[e.t];if(!K){console.error('unknown thing',e.t,R.key);return}
  const id=R.key+'#'+e.i;
  if(FOES[e.t]&&R.solved&&K.foe!==false&&!R.over)return;
  const o={t:e.t,K,id,tx:e.tx,ty:e.ty,x:tc(e.tx),y:tc(e.ty),arg:e.arg,hid:e.hid&&!R.solved,r:16,st:0,tm:rnd(1),vx:0,vy:0,hp:K.hp||1,mhp:K.hp||1,dir:0,hurt:0,ph:rnd(9),foe:!!FOES[e.t]&&K.foe!==false};
  if(K.solid&&!o.hid)occupy(o);
  R.ents.push(o);return o}
function occupy(o,v){const s=o.K.solid,put=(a,b)=>{R.occ[b*RW+a]=v===undefined?(o.K.tall?2:1):v};
  if(Array.isArray(s)){const[x0,y0,x1,y1]=s;for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)if(!(o.K.gate&&i===0&&j===0))put(o.tx+i,o.ty+j)}else put(o.tx,o.ty)}
function addFoe(t,x,y,x2={}){const K=FOES[t]||KIND[t],o=Object.assign({t,K,id:'',tx:floor(x/T),ty:floor(y/T),x,y,r:16,st:0,tm:rnd(1),vx:0,vy:0,hp:K.hp||1,mhp:K.hp||1,dir:0,hurt:0,ph:rnd(9),foe:!!FOES[t]&&K.foe!==false},x2);o.ini=1;R.ents.push(o);if(K.init)K.init(o);return o}
function doorOpen(d){const S=G.S;if(R.lock)return false;if(d.ty==='open')return true;
  if(d.ty==='shut')return F((d.own?R.key:d.to)+'#s');if(d.ty.startsWith('f='))return F(d.ty.slice(2));
  return F('door:'+d.id)}
function updDoors(snap){for(const k in R.doors){const d=R.doors[k],o=doorOpen(d);if(o!==d.open){d.open=o;if(!snap){Snd.fx('door')}}if(snap)d.an=o?1:0}}
function solveRoom(){if(R.solved)return;R.solved=true;setF(R.key+'#s');Snd.fx('solve');
  for(const e of R.ents)if(e.hid){e.hid=false;if(e.K.solid)occupy(e);puff(e.x,e.y,'#ffe9a8',14)}
  updDoors();save()}
function foesLeft(){return R.ents.some(e=>e.foe&&!e.dead&&!e.K.inv)}
function checkSolve(){if(!R.solve||R.solved)return;const s=R.solve;let ok=false;
  if(s==='kill')ok=!foesLeft();
  else if(s==='torch'){const t=R.ents.filter(e=>e.t==='torch');ok=t.length&&t.every(e=>e.lit)}
  else if(s==='dt'){const t=G.S.dt||{},now=G.S.time;ok=['d11/13#0','d11/13#1','d11/12#0','d11/12#1'].every(i=>(t[i]||-1)>now)}
  else if(s==='eye'){const t=R.ents.filter(e=>e.t==='eye');ok=t.every(e=>e.lit)}
  else if(s==='switch')ok=R.ents.some(e=>e.t==='switch'&&e.dn);
  else if(s.startsWith('flag:'))ok=F(s.slice(5));
  if(ok)solveRoom()}

// ---------- moving between rooms ----------
function go(key,x,y,o={}){ if(G.trans)return;
  if(o.slide&&!G.headless){const old=G.bgSnap&&G.bgSnap();loadRoom(key,x,y);G.trans={t:0,d:.42,slide:o.slide,old,px:x,py:y}}
  else if(G.headless){loadRoom(key,x,y);if(o.dir!==undefined)P.dir=o.dir;if(o.cb)o.cb()}
  else G.trans={t:0,d:.5,fade:1,key,x,y,o}}
function goOut(){const o=OUT[R.key];if(!o){console.error('no way out of',R.key);return}
  go(o.room,tc(o.x),tc(o.y),{dir:0})}
function parseDest(a){const m=a.split(':'),k=m[0]+'/'+m[1];if(m[2]){const p=m[2].split(',');return[k,tc(+p[0]),tc(+p[1])]}
  const d=ROOMS[k];return[k,d.area==='in'||d.opt.exit?10*T:9.5*T,tc(9)-4]}
function edges(){ const lim=6;let d=null;
  if(P.y<lim)d='n';else if(P.y>RH*T-lim)d='s';else if(P.x<lim)d='w';else if(P.x>RW*T-lim)d='e';if(!d)return;
  if(d==='s'&&R.exit){goOut();return}
  const q=R.def.doors[d];if(!q){P.x=clamp(P.x,lim+1,RW*T-lim-1);P.y=clamp(P.y,lim+1,RH*T-lim-1);return}
  let x=P.x,y=P.y;if(d==='n')y=RH*T-20;if(d==='s')y=20;if(d==='w')x=RW*T-20;if(d==='e')x=20;
  if(R.over&&!F('dawn')&&!['vale/31','vale/32'].includes(q.to)){hint('storm','The storm is too thick that way.');P.x=clamp(P.x,lim+2,RW*T-lim-2);P.y=clamp(P.y,lim+2,RH*T-lim-2);return}
  P.dash=0;go(q.to,x,y,{slide:d});
  if(R.over){const op={n:'s',s:'n',e:'w',w:'e'}[d];for(let i=0;i<RW;i++)for(let j=0;j<RH;j++)if((op==='n'&&j===0||op==='s'&&j===RH-1||op==='w'&&i===0||op==='e'&&i===RW-1)&&R.g[j][i]==='k')setTile(i,j,'q')}}

// ---------- effects ----------
function ripple(x,y,r,c){G.ripples.push({x,y,r:6,m:r,t:0,c});if(G.ripples.length>14)G.ripples.shift()}
function noise(x,y,r){ // a sound. In the Hush it takes shape and wakes things.
  if(R.hush||r>200)ripple(x,y,r);
  for(const e of R.ents)if(e.K.hear&&hypot(e.x-x,e.y-y)<r)e.K.hear(e,r)}
function puff(x,y,c,n=8,v=90){if(G.headless)return;for(let i=0;i<n;i++){const a=rnd(TAU),s=rnd(.3,1)*v;G.parts.push({x,y,vx:cos(a)*s,vy:sin(a)*s-20,t:0,d:rnd(.3,.7),c,s:rnd(2,6)})}if(G.parts.length>240)G.parts.splice(0,60)}
function float(x,y,s,c='#fff3cf'){G.floats.push({x,y,s,c,t:0})}
function quake(a){if(G.opt.shake)G.shake=max(G.shake,a)}
function dropAt(x,y,k){const o=addFoe('drop',x,y,{arg:k,vz:120,z:1});return o}
function loot(x,y,rich){const S=G.S,r=rnd();
  if(S.hp<=S.mhp*.35&&r<.45)return dropAt(x,y,'hp');
  if(r<.24)dropAt(x,y,'coin1');else if(r<(rich?.42:.32))dropAt(x,y,'coin5');else if(r<.5&&S.has.pot)dropAt(x,y,'pots');else if(r<.62&&S.has.sling)dropAt(x,y,'bolts');else if(r<.72)dropAt(x,y,'mp');else if(r<.84)dropAt(x,y,'hp')}

// ---------- player ----------
function newPlayer(){P={x:0,y:0,dir:0,w:0,inv:0,sw:0,ch:0,roll:0,dash:0,kx:0,ky:0,vx:0,vy:0,fall:0,cd:0,hold:null,cloak:0,thorn:0,anim:0,pull:null,ride:null,mv:0}}
function heal(n){G.S.hp=min(G.S.mhp,G.S.hp+n)}
function hurt(n,fx,fy,o={}){ const S=G.S;if(P.inv>0||P.roll>0&&!o.sure||P.thorn>0||G.mode!=='play'||P.pull||P.god)return false;
  if(P.cloak>0&&!o.sure)return false;
  let d=n;if(G.opt.gentle)d*=.5;d*=[1,.6,.4][S.coat];d=max(1,round(d));
  S.hp-=d;P.inv=1.1;P.ch=0;P.dash=0;Snd.fx('hurt');quake(6);G.flash=.18;puff(P.x,P.y-14,'#e2573f',8);
  if(fx!==undefined){const a=atan2(P.y-fy,P.x-fx);P.kx=cos(a)*330;P.ky=sin(a)*330}
  if(S.hp<=0){if(S.full>0){S.full--;S.hp=min(S.mhp,28);say(['|The tonic flask bursts open. Warmth runs back into your hands.'])}else die()}
  return true}
function die(){G.S.hp=0;const n=R.A.n||0;G.S.falls[n]=(G.S.falls[n]||0)+1;G.mode='dead';G.deadT=0;Snd.fx('die');Snd.play('quiet','end/gameover')}
function respawn(){if(G.practice){endPractice();return}const S=G.S;S.hp=max(12,floor(S.mhp*.6/4)*4);S.mp=max(S.mp,50);const c=S.cp;G.mode='play';if(G.fol&&/keg|mira/.test(G.fol.w)){if(G.fol.w==='mira')S.f.mira=0;setFollower(null)}P.inv=1.5;P.fall=0;P.ride=null;P.pull=null;
  loadRoom(c.room,c.x,c.y)}
const FORKD=[1,1,2,3,5];
function cost(n){const S=G.S;n=F('half')?n/2:n;if(S.mp<n){Snd.fx('bad');float(P.x,P.y-50,'Not enough magic','#9fd0ff');return false}S.mp-=n;return true}
function front(d=34){return[P.x+DX[P.dir]*d,P.y+DY[P.dir]*d]}
function hitArea(x,y,r,dmg,kind,dir){let n=0;for(const e of R.ents.slice()){if(e.dead||e.hid)continue;const er=e.r+(e.K.big||0);
    if(hypot(e.x-x,(e.y-(e.K.oy||0))-y)<r+er){if(hitEnt(e,dmg,kind,x,y,dir))n++}}return n}
function hitEnt(e,dmg,kind,x,y,dir){const K=e.K;
  if(K.hit){const h=K.hit(e,dmg,kind,x,y,dir);if(h===false)return false;if(h===true)return true;if(typeof h==='number')dmg=h}
  if(!e.foe||K.inv)return false;if(e.hurt>0&&kind!=='pot')return false;
  if(kind==='bell'){e.stun=2.2;return true}if(kind==='hook'){e.stun=1.2;Snd.fx('clang');return true}
  if(kind==='frost'&&!K.boss){e.stun=3.4;e.ice=3.4;dmg=1}
  e.hp-=dmg;e.hurt=.28;e.stun=max(e.stun||0,.18);const a=atan2(e.y-P.y,e.x-P.x);if(!K.big){e.kx=cos(a)*260;e.ky=sin(a)*260}
  Snd.fx('hit');puff(e.x,e.y-12,K.blood||'#d9c8ff',6);
  if(e.hp<=0){if(e===R.boss){bossDown(e);return true}if(K.die)K.die(e);killEnt(e)}return true}
function killEnt(e){if(e.dead)return;e.dead=true;if(e.t==='moth'&&G.S.has.net&&G.S.full<G.S.flasks){G.S.full++;float(e.x,e.y-30,'Glow-moth in a flask','#ffe9a8')}Snd.fx('die');puff(e.x,e.y-10,'#f7e7b0',16,150);if(!e.K.boss&&e.K.foe!==false&&!e.noloot)loot(e.x,e.y,R.A.n>5)}
function swing(){P.sw=.26;P.swHit=new Set();Snd.fx('swing');noise(P.x,P.y,120);strike(1)}
function strike(m,spin){ const S=G.S,dmg=FORKD[S.fork]*m;
  for(const e of R.ents.slice()){if(e.dead||e.hid||P.swHit&&P.swHit.has(e))continue;const er=e.r+(e.K.big||0),dx=e.x-P.x,dy=e.y-(e.K.oy||0)-P.y,d=hypot(dx,dy)-er;
    if(d>46+(spin?10:0))continue;const fr=dx*DX[P.dir]+dy*DY[P.dir];if(!spin&&fr<-6&&d>4)continue;if(!spin&&d>10&&fr<hypot(dx,dy)*.35)continue;
    if(P.swHit)P.swHit.add(e);hitEnt(e,dmg,'fork',P.x,P.y,P.dir)}
  for(const s of R.shots)if(s.foe&&s.refl&&!s.back){const dx=s.x-P.x,dy=s.y-P.y;if(hypot(dx,dy)<74&&(dx*DX[P.dir]+dy*DY[P.dir]>-10||spin)){s.back=true;s.vx*=-1.5;s.vy*=-1.5;s.aim=1;s.t=0;Snd.fx('clang');noise(s.x,s.y,160);quake(3)}}
  const [fx,fy]=front(38);cutAt(fx,fy);const px=DX[P.dir]?0:22,py=DX[P.dir]?22:0;cutAt(fx+px,fy+py);cutAt(fx-px,fy-py);if(spin)for(let a=0;a<8;a++)cutAt(P.x+cos(a*TAU/8)*44,P.y+sin(a*TAU/8)*44);
  // shove a torch alight
  for(const e of R.ents)if((e.t==='torch'||e.t==='dtorch'||e.t==='lamp')&&!e.lit&&G.S.has.lantern&&hypot(e.x-fx,e.y-fy)<52)e.K.light(e)}
function cutAt(x,y){const a=floor(x/T),b=floor(y/T);if(a<0||b<0||a>=RW||b>=RH)return;if(R.g[b][a]==='t'){setTile(a,b,'.',false);Snd.fx('hit',1.4);puff(tc(a),tc(b),R.over?'#c8792f':'#b98d5a',10);if(rnd()<.8)loot(tc(a),tc(b))}}
function eachTileNear(x,y,r,f){for(let b=floor((y-r)/T);b<=floor((y+r)/T);b++)for(let a=floor((x-r)/T);a<=floor((x+r)/T);a++)if(a>=0&&b>=0&&a<RW&&b<RH&&hypot(clamp(x,a*T,a*T+T)-x,clamp(y,b*T,b*T+T)-y)<r)f(a,b,R.g[b][a])}
function boom(x,y,r=88,big){Snd.fx(big?'boom':'pot');quake(big?18:9);noise(x,y,420);puff(x,y,'#ffb454',22,260);puff(x,y,'#6b5a52',14,140);G.booms=G.booms||[];G.booms.push({x,y,r,t:0});
  hitArea(x,y,r-18,big?12:4,'pot');eachTileNear(x,y,r,(a,b,c)=>{if(c==='c'){setTile(a,b,'.');puff(tc(a),tc(b),'#9c8f86',8)}if(c==='t')cutAt(tc(a),tc(b))});
  for(const k in R.doors){const d=R.doors[k];if(d.ty==='crack'&&!d.open&&hypot((d.x+d.w/2)*T-x,(d.y+d.h/2)*T-y)<r+30){setF('door:'+d.id);updDoors();Snd.fx('solve')}}
  if(hypot(P.x-x,P.y-y)<r-14)hurt(4,x,y)}
function useTool(k){const S=G.S;if(!k||!S.has[k]&&k!=='pot')return;const[fx,fy]=front(30);
  if(P.swim&&!'pipe shell'.includes(k)){Snd.fx('bad');return}
  ({bell(){P.cd=.45;P.anim=.3;P.an='bell';Snd.fx('bell');const r=240+S.has.bell*30;noise(P.x,P.y,r);ripple(P.x,P.y,r,'#ffd66b');
      for(const e of R.ents)if(e.foe&&!e.dead&&dist(e,P)<r&&!(e.K.hear))hitEnt(e,0,'bell',P.x,P.y);
      for(const e of R.ents)if(e.K.rung)e.K.rung(e)},
    sling(){if(S.bolts<=0){Snd.fx('bad');float(P.x,P.y-50,'No bolts');return}S.bolts--;P.cd=.3;P.anim=.2;P.an='sling';Snd.fx('bow');noise(P.x,P.y,90);
      shot(fx,fy-8,DX[P.dir]*620,DY[P.dir]*620,{k:'bolt',mine:1,dmg:S.has.bright?8:2+(S.fork>2?1:0),bright:S.has.bright,r:8})},
    pot(){if(S.pots<=0){Snd.fx('bad');float(P.x,P.y-50,'No blast pots');return}if(R.ents.some(e=>e.t==='bomb'))return;S.pots--;P.cd=.3;addFoe('bomb',fx,fy,{tm:0});Snd.fx('ui',.6)},
    frost(){if(!cost(10))return;P.cd=.4;P.anim=.3;P.an='rod';Snd.fx('frost');noise(P.x,P.y,120);shot(fx,fy-8,DX[P.dir]*430,DY[P.dir]*430,{k:'frost',mine:1,dmg:2,r:12})},
    ember(){if(!cost(10))return;P.cd=.4;P.anim=.3;P.an='rod';Snd.fx('ember');noise(P.x,P.y,120);shot(fx,fy-8,DX[P.dir]*430,DY[P.dir]*430,{k:'ember',mine:1,dmg:5,r:12})},
    mallet(){P.cd=.5;P.anim=.34;P.an='mallet';setT(.14,()=>{Snd.fx('mallet');quake(4);noise(fx,fy,220);const[a,b]=[floor(front(40)[0]/T),floor(front(40)[1]/T)];
        eachTileNear(front(36)[0],front(36)[1],20,(i,j,c)=>{if(c==='k'){setTile(i,j,'q');puff(tc(i),tc(j),'#caa06a',6)}});hitArea(front(38)[0],front(38)[1],22,4,'mallet')})},
    hook(){P.cd=.3;P.hk={x:P.x,y:P.y-8,t:0,out:1,dir:P.dir};Snd.fx('hook')},
    block(){for(const e of R.ents)if(e.t==='made'){e.dead=true;puff(e.x,e.y,'#8fd3c1',10);Snd.fx('ui',.7);return}
      if(!cost(8))return;P.cd=.3;P.anim=.3;P.an='rod';let a=floor(front(44)[0]/T),b=floor(front(44)[1]/T);
      const q=R.g[b]&&R.g[b][a];if(railAt(a,b)&&onRailStart()){startRide(a,b);return}
      if(cls(tile(a,b))!=='floor'&&cls(tile(a,b))!=='ice'||R.occ[b*RW+a]||a<1||b<1||a>RW-2||b>RH-2){Snd.fx('bad');S.mp=min(100,S.mp+4);return}
      Snd.fx('chest',1);puff(tc(a),tc(b),'#8fd3c1',12);addFoe('made',tc(a),tc(b))},
    cloak(){if(P.cloak>0){P.cloak=0;return}if(cost(4)){P.cloak=99;Snd.fx('roll')}},
    thorn(){if(P.thorn>0){P.thorn=0;return}if(cost(6)){P.thorn=99;Snd.fx('frost')}},
    shell(){if(!R.over){say(['|The shell only hisses here. It wants open sky.']);return}
      if(!R.hush){say(['|You hear the Vale in it, just as it is. The shell works from the other side.']);return}
      const k=R.def.id;if(!ROOMS['vale/'+k])return;Snd.fx('pipe');S.f.back={room:R.key,x:P.x,y:P.y};G.flash=.5;warpTo('vale/'+k,P.x,P.y)},
    pipe(){Snd.fx('pipe');noise(P.x,P.y,260);
      const st=R.ents.find(e=>e.t==='npc'&&e.arg==='stump');if(st&&dist(st,P)<190){STORY.stump(st);return}
      const v=R.ents.find(e=>e.t==='wvane');if(v&&!F('heron')&&dist(v,P)<240){setF('heron');puff(v.x,v.y-40,'#dfe8ff',30,200);say(['|The weathervane shivers. The iron heron on top opens its wings and steps down as a real one.','|Play the pipe under open sky to fly to places you have been.']);return}
      if(F('heron')&&R.over)openFly();},
    sky(){if(!cost(30))return;P.cd=1;chord('sky')},ground(){if(!cost(30))return;P.cd=1;chord('ground')},fire(){if(!cost(30))return;P.cd=1;chord('fire')}}[k]||(()=>{}))()}
function chord(k){const c={sky:'#bfe3ff',ground:'#e8c27a',fire:'#ff8a4a'}[k];G.flash=.35;G.flashC=c;quake(k==='ground'?20:8);Snd.fx(k==='sky'?'shock':k==='ground'?'boom':'ember');ripple(P.x,P.y,900,c);
  const s=R.ents.find(e=>e.t==='sign'&&e.arg===k);if(s&&dist(s,P)<60){STORY.sign(k);return}
  for(const e of R.ents.slice())if(e.foe&&!e.dead&&!e.K.boss)hitEnt(e,k==='fire'?8:6,k,P.x,P.y);
  if(k==='sky')G.lit=3;if(k==='fire')eachTileNear(P.x,P.y,900,(a,b,q)=>{if(q==='r')setTile(a,b,'.')})}
function shot(x,y,vx,vy,o){const s=Object.assign({x,y,vx,vy,t:0,r:8,dmg:2,k:'orb'},o);R.shots.push(s);return s}
function setT(d,f){G.timers=G.timers||[];G.timers.push({d,f,room:R})}
function warpTo(key,x,y){ // find the nearest free tile to land on
  const old=R;loadRoom(key,x,y);let best=null,bd=1e9;for(let b=1;b<RH-1;b++)for(let a=1;a<RW-1;a++){const c=cls(R.g[b][a]);if((c==='floor'||c==='ice')&&!R.occ[b*RW+a]&&reachOK(a,b)){const d=hypot(tc(a)-x,tc(b)-y);if(d<bd){bd=d;best=[a,b]}}}
  if(!best)for(let b=1;b<RH-1&&!best;b++)for(let a=1;a<RW-1;a++)if(cls(R.g[b][a])==='floor'&&!R.occ[b*RW+a]){best=[a,b];break}
  P.x=tc(best[0]);P.y=tc(best[1]);P.ex=P.x;P.ey=P.y;P.safe=[P.x,P.y];G.S.x=P.x;G.S.y=P.y;noise(P.x,P.y,400);ripple(P.x,P.y,700,'#bfe3ff');P.warp=1;
  if(!R.hush&&G.S.f.back)addFoe('ringback',P.x,P.y);save()}
function reachOK(a,b){ // avoid landing in a sealed pocket: tile must reach a screen edge or a door
  const seen=new Set([b*RW+a]),q=[[a,b]];while(q.length){const[x,y]=q.pop();if(x===0||y===0||x===RW-1||y===RH-1)return true;
    for(let d=0;d<4;d++){const i=x+DX[d],j=y+DY[d];if(i<0||j<0||i>=RW||j>=RH)continue;const k=j*RW+i;if(seen.has(k))continue;const c=cls(R.g[j][i]);if(R.occ[k]||!(c==='floor'||c==='ice'||c==='water'&&G.S.has.fins))continue;seen.add(k);q.push([i,j])}}return false}

// rail rides (level 12): a made block becomes a platform that follows the track
const railAt=(a,b)=>'RS'.includes(tile(a,b));
const onRailStart=()=>true;
function startRide(a,b){Snd.fx('solve');P.ride={x:a,y:b,d:P.dir,t:0,fx:P.x,fy:P.y};P.x=tc(a);P.y=tc(b)}
function updRide(dt){const r=P.ride;r.t+=dt*3.6;const nx=r.x+DX[r.d],ny=r.y+DY[r.d];
  if(r.t<1&&(railAt(nx,ny))){P.x=lerp(tc(r.x),tc(nx),r.t);P.y=lerp(tc(r.y),tc(ny),r.t);return}
  if(railAt(nx,ny)){r.x=nx;r.y=ny;r.t=0;P.x=tc(nx);P.y=tc(ny);Snd.fx('step');
    const v=In.vec(),want=(v[0]||v[1])?dirOf(v[0],v[1]):-1;if(want>=0&&want!==(r.d+2)%4&&railAt(r.x+DX[want],r.y+DY[want]))r.d=want;
    else if(!railAt(r.x+DX[r.d],r.y+DY[r.d])){ // end of line: step off, or turn a corner
      const off=[r.d,(r.d+1)%4,(r.d+3)%4].find(d=>{const c=cls(tile(r.x+DX[d],r.y+DY[d]));return c==='floor'||c==='ice'});
      const turn=[(r.d+1)%4,(r.d+3)%4].find(d=>railAt(r.x+DX[d],r.y+DY[d]));
      if(turn!==undefined)r.d=turn;else endRide(off===undefined?r.d:off)}}
  else endRide(r.d)}
function endRide(d){const r=P.ride;P.ride=null;for(const q of [d,0,1,2,3]){const a=r.x+DX[q],b=r.y+DY[q],c=cls(tile(a,b));if(c==='floor'||c==='ice'){P.x=tc(a);P.y=tc(b);break}}P.safe=[P.x,P.y];Snd.fx('ui')}

function updHook(dt){const h=P.hk;if(P.pull){const p=P.pull,a=atan2(p.y-P.y,p.x-P.x),d=hypot(p.x-P.x,p.y-P.y),s=640*dt;if(d<=s){P.x=p.x;P.y=p.y;P.pull=null;P.hk=null;P.safe=[P.x,P.y]}else{P.x+=cos(a)*s;P.y+=sin(a)*s}return}
  const v=720*dt;h.t+=dt;
  if(h.out){for(let i=0;i<3;i++){h.x+=DX[h.dir]*v/3;h.y+=DY[h.dir]*v/3;const a=floor(h.x/T),b=floor((h.y+8)/T),c=(a<0||b<0||a>=RW||b>=RH)?'#':R.g[b][a];
      if(c==='h'){Snd.fx('clang');P.pull={x:tc(a-DX[h.dir]),y:tc(b-DY[h.dir])};if(DX[h.dir])P.pull.y=P.y;else P.pull.x=P.x;P.pull.y=clamp(P.pull.y,20,RH*T-20);return}
      const e=R.ents.find(e=>!e.dead&&!e.hid&&hypot(e.x-h.x,e.y-(e.K.oy||0)-h.y)<e.r+14&&(e.foe||e.t==='drop'||e.K.hooked));
      if(e){if(e.K.hooked){e.K.hooked(e)}else if(e.t==='drop')h.grab=e;else hitEnt(e,0,'hook',P.x,P.y);h.out=0;return}
      if(cls(c)==='solid'||R.occ[b*RW+a]){h.out=0;Snd.fx('hit',.7);return}}
    if(h.t>.62)h.out=0}
  else{const a=atan2(P.y-8-h.y,P.x-h.x),d=hypot(P.x-h.x,P.y-8-h.y);if(d<v*1.4){P.hk=null}else{h.x+=cos(a)*v*1.3;h.y+=sin(a)*v*1.3;if(h.grab){h.grab.x=h.x;h.grab.y=h.y}}}}

function updPlayer(dt){const S=G.S;
  P.inv=max(0,P.inv-dt);P.cd=max(0,P.cd-dt);P.anim=max(0,P.anim-dt);S.mp=min(100,S.mp+dt*2.2);
  if(P.warp&&!R.ents.some(e=>!e.dead&&/^ring/.test(e.t)&&hypot(e.x-P.x,e.y-P.y)<34))P.warp=0;
  P.rg=(P.rg||0)+dt;if(P.rg>7){P.rg=0;if(S.has.pot&&S.pots<1)S.pots++;if(S.has.sling&&S.bolts<3)S.bolts++}
  if(P.cloak>0||P.thorn>0){S.mp-=dt*(P.cloak>0?9:14)*(F('half')?.5:1)+dt*2.2;if(S.mp<=0){S.mp=0;P.cloak=P.thorn=0}}
  if(P.fall>0){P.fall-=dt;if(P.fall<=0){P.fall=0;if(P.dest){const d=P.dest;P.dest=null;go(d[0],d[1],d[2],{dir:0});return}
      if(R.fall&&P.pit){const f=R.fall.split(':'),p=f[1]?f[1].split(','):null,A=R.def.area;go(A+'/'+f[0],p?tc(+p[0]):P.x,p?tc(+p[1]):P.y,{dir:0});return}
      P.x=P.safe[0];P.y=P.safe[1];P.kx=P.ky=0;P.inv=0;hurt(2,undefined,undefined,{sure:1})}return}
  if(P.ride){updRide(dt);return}
  if(P.hk||P.pull){updHook(dt);if(P.pull||P.hk)return}
  const c=cls(tile(floor(P.x/T),floor(P.y/T))),raw=tile(floor(P.x/T),floor(P.y/T));P.swim=c==='water';
  let[vx,vy]=In.vec();const mv=vx||vy;P.mv=mv?1:0;
  if(mv&&!P.sw&&!P.ch){const nd=dirOf(vx,vy);if(!(abs(vx)>.3&&abs(vy)>.3&&(DX[P.dir]&&sign(vx)===DX[P.dir]||DY[P.dir]&&sign(vy)===DY[P.dir])))P.dir=nd}
  let sp=P.swim?130:P.sw>0?70:P.ch>.2?95:172;
  if(P.roll>0){P.roll-=dt;vx=P.rx;vy=P.ry;sp=P.dash?0:360;if(P.roll<=0&&In.held.roll&&S.has.boots&&!P.swim){P.dash=.001;Snd.fx('roll')}}
  if(P.dash){P.dash+=dt;if(!In.held.roll||P.swim){P.dash=0}else{vx=DX[P.dir];vy=DY[P.dir];sp=P.dash<.18?0:400;if(floor(P.dash*12)!==floor((P.dash-dt)*12)){puff(P.x,P.y+8,'#e6d6b0',2,40);noise(P.x,P.y,130);Snd.fx('step')}
      if(P.dash>.18){hitArea(front(26)[0],front(26)[1]-4,14,FORKD[S.fork]*2,'fork');for(const e of R.ents)if(e.K.bash&&hypot(e.x-P.x,e.y-P.y)<(e.K.br||62))e.K.bash(e)}}}
  if(c==='ice'&&!P.roll){P.vx=lerp(P.vx,vx*sp,dt*2.4);P.vy=lerp(P.vy,vy*sp,dt*2.4)}else{P.vx=vx*sp;P.vy=vy*sp}
  let mx=P.vx+P.kx,my=P.vy+P.ky;const wind=R.wind;if(wind){mx+=wind[0];my+=wind[1]}
  const cv={'<':[-90,0],'>':[90,0],A:[0,-90],V:[0,90]}[R.conv||raw];if(cv){mx+=cv[0];my+=cv[1]}
  P.kx*=1-min(1,dt*9);P.ky*=1-min(1,dt*9);
  const h=moveBox(P,mx*dt,my*dt,13,10,'hero');
  if(h&&P.dash>.25){const[ax,ay]=front(30);P.dash=0;P.roll=0;P.kx=-DX[P.dir]*220;P.ky=-DY[P.dir]*220;quake(8);Snd.fx('mallet');noise(P.x,P.y,300);cutAt(ax,ay)}
  if(mv&&!P.roll){P.w+=dt*(P.swim?6:10);if(R.hush&&!P.swim&&floor(P.w/PI)!==floor((P.w-dt*10)/PI))noise(P.x,P.y+8,46)}else if(!mv)P.w=0;
  // blocks and heavy things: push, lift, unlock
  if(mv&&!P.roll){pushCheck(dt);doorCheck()}
  if(c==='pit'&&!P.roll||c==='lava'&&!P.roll){P.pit=c==='pit';const a=floor(P.x/T),b=floor(P.y/T);P.x=lerp(P.x,tc(a),.5);P.y=lerp(P.y,tc(b),.5);P.fall=.55;P.dash=0;P.ch=0;Snd.fx(c==='pit'?'fall':'ember');return}
  if(c==='spike'&&!P.roll)hurt(4,undefined,undefined);
  if((c==='floor'||c==='ice')&&!P.roll&&raw!=='U'&&raw!=='u'){let ok=true;for(const q of [-12,12])for(const z of [-9,9]){const k=cls(tile(floor((P.x+q)/T),floor((P.y+z)/T)));if(k==='pit'||k==='lava')ok=false}if(ok)P.safe=[P.x,P.y]}
  // actions
  if(P.sw>0){P.sw-=dt;strike(1);if(P.sw<=0){P.sw=0;P.ch=In.held.atk?.01:0}}
  else if(P.ch>0){if(In.held.atk){P.ch+=dt;if(P.ch>.7&&P.ch-dt<=.7)Snd.fx('ui',1.6)}else{if(P.ch>.7){P.spin=.35;P.swHit=new Set();Snd.fx('swing',.6);Snd.fx('clang',.6);noise(P.x,P.y,240)}P.ch=0}}
  if(P.spin>0){P.spin-=dt;strike(2,true)}
  if(!P.swim&&!P.roll&&!P.dash){
    if(In.hit.atk&&!P.sw&&!P.spin){if(S.fork)swing()}
    else if(In.hit.roll){const d=mv?[vx,vy]:[DX[P.dir],DY[P.dir]],l=hypot(d[0],d[1]);P.rx=d[0]/l;P.ry=d[1]/l;P.roll=.26;Snd.fx('roll');noise(P.x,P.y,70)}}
  if(!P.cd&&!P.sw&&!P.roll&&!P.dash)for(let i=0;i<4;i++)if(In.hit['t'+(i+1)]){useTool(S.slots[i]);break}
  if(In.hit.tonic)drinkTonic();
  if(In.hit.act)interact();
  if(!G.trans&&G.mode==='play'){touchThings();edges()}}
function drinkTonic(){const S=G.S;if(S.full>0&&S.hp<S.mhp){S.full--;heal(28);S.mp=100;Snd.fx('heart');float(P.x,P.y-50,'Tonic','#ffb3a0')}else if(!S.full)float(P.x,P.y-50,S.flasks?'Flasks are empty':'No flask')}
function pushCheck(dt){const[fx,fy]=front(28);const e=R.ents.find(e=>e.K.push&&!e.dead&&hypot(e.x-fx,e.y-fy)<30);
  if(e&&blocked(P.x+DX[P.dir]*4,P.y+DY[P.dir]*4,13,10,'hero')){P.push=(P.push||0)+dt;if(P.push>.28&&!e.mv){const nx=e.tx+DX[P.dir],ny=e.ty+DY[P.dir],c=cls(tile(nx,ny));if(!R.occ[ny*RW+nx]&&(c==='floor'||c==='pit'||c==='ice')&&nx>0&&ny>0&&nx<RW-1&&ny<RH-1){occupy(e,0);e.tx=nx;e.ty=ny;e.mv=1;Snd.fx('door');noise(e.x,e.y,150);R.occ[ny*RW+nx]=1}P.push=0}}else P.push=0}
function doorCheck(){for(const k in R.doors){const d=R.doors[k];if(d.open||R.lock)continue;const cx=(d.x+d.w/2)*T,cy=(d.y+d.h/2)*T;if(abs(P.x-cx)>d.w*T/2+16||abs(P.y-cy)>d.h*T/2+16)continue;
    const A=R.def.area,S=G.S;if(d.ty==='key'){if(S.key[A]>0){S.key[A]--;setF('door:'+d.id);updDoors();Snd.fx('key')}else hint('locked','A small key would open this.')}
    else if(d.ty==='boss'){if(S.great[A]){setF('door:'+d.id);updDoors();Snd.fx('key')}else hint('great','This lock needs the Great Key.')}
    else if(d.ty==='crack')hint('crack','The bricks are cracked and hollow.')}}
function hint(k,s){if((G.hints=G.hints||{})[k]>G.t)return;G.hints[k]=G.t+3;float(P.x,P.y-54,s);Snd.fx('bad')}
function interact(){ // nearest thing you can use
  if(R.digT>0&&digHere())return;const e=nearAct();if(e){e.K.act(e);return}
  const[fx,fy]=front(36),a=floor(fx/T),b=floor(fy/T),c=tile(a,b),S=G.S;
  if(c==='H'||c==='X'){const need=c==='H'?1:2;if(S.gloves>=need){setTile(a,b,'.');Snd.fx('mallet');puff(tc(a),tc(b),'#b7ab9c',14);noise(tc(a),tc(b),180);shot(tc(a),tc(b)-20,DX[P.dir]*380,DY[P.dir]*380,{k:'rock',mine:1,dmg:4,r:16,big:c==='X'})}
    else hint('heavy',c==='H'?'Too heavy for bare hands.':'Far too heavy, even with gloves.')}}
function digHere(){const[fx,fy]=front(20);for(const[a,b]of[[floor(fx/T),floor(fy/T)],[floor(P.x/T),floor(P.y/T)]])if(tile(a,b)==='s'){setTile(a,b,':',false);Snd.fx('hit',.6);puff(tc(a),tc(b),'#8a7a5a',8);R.dug=(R.dug||0)+1;if(R.dug===9&&!F('moleshard')){setF('moleshard');get('shard')}else if(rnd()<.6)dropAt(tc(a),tc(b),pick(['coin1','coin5','coin5','pots','bolts']));return true}return false}
function nearAct(){let b=null,bd=1e9;for(const e of R.ents){if(e.dead||e.hid||!e.K.act||(e.K.can&&!e.K.can(e)))continue;const d=hypot(e.x-P.x-DX[P.dir]*14,e.y-P.y-DY[P.dir]*14);if(d<(e.K.reach||58)&&d<bd){bd=d;b=e}}return b}
function touchThings(){for(const e of R.ents){if(e.dead||e.hid||!e.K.touch)continue;const w=e.K.tw||18;if(abs(e.x-P.x)<w&&abs(e.y-P.y)<(e.K.th||w))if(e.K.touch(e))return}}
function setFollower(w){G.S.fol=w||null;G.fol=w?{w,x:P.x,y:P.y,h:[],dir:0,m:0}:null}

// ---------- shots ----------
function updShots(dt){for(const s of R.shots){s.t+=dt;
    if(s.home&&!s.back){const a=atan2(P.y-10-s.y,P.x-s.x),v=hypot(s.vx,s.vy);s.vx=lerp(s.vx,cos(a)*v,dt*s.home);s.vy=lerp(s.vy,sin(a)*v,dt*s.home)}
    if(s.back&&s.aim&&R.boss){const b=s.src&&!s.src.dead?s.src:R.boss,a=atan2(b.y-20-s.y,b.x-s.x),v=hypot(s.vx,s.vy);s.vx=lerp(s.vx,cos(a)*v,dt*5);s.vy=lerp(s.vy,sin(a)*v,dt*5)}
    s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.x<-20||s.y<-30||s.x>W+20||s.y>RH*T+20||s.t>(s.life||4)){s.dead=1;continue}
    const a=floor(s.x/T),b=floor((s.y+6)/T);
    if(s.mine||s.back){
      for(const e of R.ents.slice()){if(e.dead||e.hid||e===s.owner)continue;const er=e.r+(e.K.big||0);if(!(e.foe||e.K.hit))continue;
        if(hypot(e.x-s.x,e.y-(e.K.oy||0)-s.y)<er+s.r){if(s.hits&&s.hits.has(e))continue;const h=hitEnt(e,s.back?4:s.dmg,s.back?'reflect':s.k,s.x-s.vx*.05,s.y-s.vy*.05,dirOf(s.vx,s.vy));
          if(h){if(!s.pierce){s.dead=1}(s.hits=s.hits||new Set()).add(e);break}else if(e.foe&&!e.K.ghost){Snd.fx('clang');s.dead=1;break}}}
      if(s.k==='ember'&&a>=0&&b>=0&&a<RW&&b<RH){for(const[i,j]of[[a,b],[floor((s.x+sign(s.vx)*18)/T),floor((s.y+6+sign(s.vy)*18)/T)]])if(tile(i,j)==='r'){const q=[[i,j]];while(q.length){const[x,y]=q.pop();if(x<0||y<0||x>=RW||y>=RH||R.g[y][x]!=='r')continue;setTile(x,y,'.');puff(tc(x),tc(y),'#ff9a4a',10);for(let d=0;d<4;d++)q.push([x+DX[d],y+DY[d]])}Snd.fx('solve');s.dead=1}}
      if(s.k==='frost'&&tile(a,b)==='L'&&!s.froze){}
    }else if(hypot(P.x-s.x,P.y-12-s.y)<s.r+13&&G.mode==='play'&&!P.fall){
      const face=(-s.vx*DX[P.dir]-s.vy*DY[P.dir])/hypot(s.vx,s.vy)>.6,lv=s.lv||1;
      if(face&&!P.sw&&!P.ch&&G.S.shield>=lv&&!s.pass){Snd.fx('clang',1.3);puff(s.x,s.y,'#ffe9a8',5);s.dead=1}
      else if(hurt(s.dmg,s.x-s.vx*.1,s.y-s.vy*.1))s.dead=1;else if(P.inv<=0)s.dead=1}
    if(!s.pass&&a>=0&&a<RW&&b>=0&&b<RH&&(cls(R.g[b][a])==='solid'&&R.g[b][a]!=='h'&&R.g[b][a]!=='J'||R.occ[b*RW+a]===2)){s.dead=1;puff(s.x,s.y,s.k==='ember'?'#ffb066':'#fff1c9',4);if(s.k==='rock')Snd.fx('hit',.6)}
    if(s.dead&&s.end)s.end(s)}
  R.shots=R.shots.filter(s=>!s.dead)}

// ---------- the main step ----------
function step(dt){G.t+=dt;const S=G.S;
  G.shake*=1-min(1,dt*7);G.flash=max(0,G.flash-dt);if(G.lit)G.lit=max(0,G.lit-dt);
  for(const r of G.ripples){r.t+=dt;r.r=lerp(r.r,r.m,dt*3.2)}G.ripples=G.ripples.filter(r=>r.t<1.3);
  for(const p of G.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=160*dt;p.vx*=1-dt*2}G.parts=G.parts.filter(p=>p.t<p.d);
  for(const f of G.floats){f.t+=dt;f.y-=dt*22}G.floats=G.floats.filter(f=>f.t<1.7);
  if(G.booms){for(const b of G.booms)b.t+=dt;G.booms=G.booms.filter(b=>b.t<.4)}
  if(G.banner){G.banner.t+=dt;if(G.banner.t>3.4)G.banner=null}
  if(G.trans){const q=G.trans;q.t+=dt;if(q.slide){if(q.t>=q.d)G.trans=null}else if(!q.sw&&q.t>=q.d/2){q.sw=1;const tr=G.trans;G.trans=null;loadRoom(q.key,q.x,q.y);if(q.o.dir!==undefined)P.dir=q.o.dir;if(!G.trans)G.trans=tr;if(q.o.cb)q.o.cb()}else if(q.t>=q.d)G.trans=null;In.clear();return}
  if(UI.step(dt)){In.clear();return}
  if(G.mode==='dead'){G.deadT+=dt;if(G.deadT>2)respawn();In.clear();return}
  if(G.mode!=='play'){In.clear();return}
  S.time+=dt;R.t+=dt;
  if(G.timers){for(const t of G.timers){t.d-=dt;if(t.d<=0&&t.room===R)t.f()}G.timers=G.timers.filter(t=>t.d>0&&t.room===R)}
  if(R.race>0){R.race-=dt;if(R.race<=0){R.race=0;Snd.fx('bad');say(['Runner|Time! So close. Or not close, I was not watching.'])}}
  if(R.digT>0){R.digT-=dt;if(R.digT<=0){R.digT=0;say(['Mole|Time! Out of my field, please.'])}}
  STORY.keg();if(G.mode!=='play')return;
  const r0=R;updPlayer(dt);if(R!==r0||G.trans){In.clear();return}
  updEnts(dt);if(R!==r0){In.clear();return}updShots(dt);checkSolve();
  for(const k in R.doors){const d=R.doors[k];d.an=clamp(d.an+(d.open?1:-1)*dt*4,0,1)}
  if(G.fol){const f=G.fol;f.h.push([P.x,P.y,P.dir]);if(f.h.length>22){const q=f.h.shift();f.m=(q[0]!==f.x||q[1]!==f.y);if(f.m)f.w2=(f.w2||0)+dt*10;f.x=q[0];f.y=q[1];f.dir=q[2]}else f.m=0}
  if(floor(S.time/20)!==floor((S.time-dt)/20))save();
  In.clear()}
function updEnts(dt){ const seen=P.cloak<=0;
  for(const e of R.ents.slice()){if(e.dead||e.hid)continue;e.tm+=dt;e.hurt=max(0,(e.hurt||0)-dt);
    if(e.kx||e.ky){moveBox(e,(e.kx||0)*dt,(e.ky||0)*dt,12,9,e.K.fly?'fly':'foe');e.kx*=1-min(1,dt*9);e.ky*=1-min(1,dt*9);if(abs(e.kx)+abs(e.ky)<8)e.kx=e.ky=0}
    if(e.ice)e.ice=max(0,e.ice-dt);
    if(e.stun>0){e.stun-=dt;if(!e.K.boss)continue}
    if(e.K.upd)e.K.upd(e,dt,seen);
    if(!R||G.mode!=='play'||G.trans)return;
    if(e.foe&&e.K.dmg&&!e.dead&&!e.under&&!(e.stun>0)&&!e.calm){const rr=e.r+(e.K.big||0)*.8+9;if(hypot(e.x-P.x,(e.y-(e.K.oy||0)*.5)-P.y)<rr&&!P.fall){if(P.thorn>0)hitEnt(e,2,'thorn',P.x,P.y);else hurt(e.dmg||e.K.dmg,e.x,e.y)}}}
  R.ents=R.ents.filter(e=>!e.dead)}

// ---------- saving ----------
function save(){if(G.practice||G.headless||!G.S||G.S.nosave)return;try{localStorage.setItem('unrung-bell-1',JSON.stringify(G.S))}catch(e){}G.memSave=JSON.stringify(G.S);try{window.claude?.hot?.snapshot(()=>({s:G.memSave}))}catch(e){}}
function readSave(){try{const s=localStorage.getItem('unrung-bell-1');if(s)return JSON.parse(s)}catch(e){}return G.memSave?JSON.parse(G.memSave):null}

// boss practice: borrow the save, fight, then hand it back exactly as it was
const BOSSROOM={gorse:'d1/71',choir:'d2/20',plough:'d3/21',cock:'d4/61',vane:'d5/20',pend:'d6/20',eel:'d7/20',quilt:'d8/20',under:'d9/20',king:'d10/80',gutter:'d11/30',kiln:'d12/11',vane2:'d13/80',quiet:'d14/00'};
function practice(k){G.practice=JSON.stringify(G.S);const S=G.S,r=BOSSROOM[k];delete S.f[r+'#s'];S.hp=S.mhp;S.mp=100;S.f.d9light=1;S.fol=k==='under'?'mira':null;S.cp={room:r,x:tc(9.5),y:tc(8)};G.fol=S.fol?{w:'mira',x:0,y:0,h:[]}:null;loadRoom(r,tc(9.5),tc(k==='kiln'?7:8));P.dir=2;G.mode='play'}
function endPractice(){G.S=JSON.parse(G.practice);G.practice=null;G.mode='play';G.timers=[];resume()}
function resume(){const S=G.S;newPlayer();G.fol=null;if(S.fol)G.fol={w:S.fol,x:S.x,y:S.y,h:[],dir:0,m:0};const c=/^d/.test(S.room)&&S.cp?{room:S.cp.room,x:S.cp.x,y:S.cp.y}:S;loadRoom(c.room,c.x,c.y)}
