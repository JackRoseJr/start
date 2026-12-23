// ---------- things you find, open, pull and push ----------
const got=e=>F(e.id), setGot=e=>setF(e.id);
const toP=e=>atan2(P.y-e.y,P.x-e.x), near=(e,r)=>dist(e,P)<r;
const KIND={
 door:{solid:[-1,-2,1,0],gate:1,tall:1,touch(e){const d=parseDest(e.arg);Snd.fx('door');go(d[0],d[1],d[2],{dir:2});return true}},
 house:{solid:[-1,-2,1,0],gate:1,tall:1,touch(e){const d=parseDest(e.arg);Snd.fx('door');go(d[0],d[1],d[2],{dir:2});return true}},
 keep:{solid:[-4,-3,4,0],gate:1,tall:1,touch(e){const d=parseDest(e.arg);go(d[0],d[1],d[2],{dir:2});return true}},
 hole:{touch(e){if(P.fall)return;const d=parseDest(e.arg);P.x=e.x;P.y=e.y;P.fall=.5;P.dest=d;Snd.fx('fall');return true},tw:14},
 stair:{touch(e){const d=parseDest(e.arg);Snd.fx('step');go(d[0],d[1],d[2],{dir:0});return true},tw:16},
 exitat:{touch(e){goOut();return true},tw:18},
 tree:{solid:[-1,-2,1,0],gate:1,tall:1,init(e){if(got(e))e.open=1;else occupy(Object.assign({},e,{K:{solid:[0,0,0,0]}}))},br:78,bash(e){if(e.open)return;e.open=1;setGot(e);R.occ[e.ty*RW+e.tx]=0;quake(10);Snd.fx('solve');puff(e.x,e.y-60,'#c8792f',40,220)},touch(e){if(!e.open)return;const d=parseDest(e.arg);go(d[0],d[1],d[2],{dir:2});return true}},
 chest:{solid:1,can:e=>!e.open,init(e){e.open=got(e)},act(e){if(e.open)return;e.open=true;setGot(e);Snd.fx('chest');get(e.arg,{from:e})}},
 big:{solid:[0,0,0,0],can:e=>!e.open,init(e){e.open=got(e)},act(e){if(e.open)return;if(!G.S.great[R.def.area]){hint('great','The big chest needs the Great Key.');return}e.open=true;setGot(e);Snd.fx('chest');G.S.cp={room:R.key,x:P.x,y:P.y};get(e.arg,{from:e})}},
 torch:{solid:1,light(e){e.lit=true;Snd.fx('ember');noise(e.x,e.y,120)},init(e){if(R.solved)e.lit=true},hit(e,d,k){if(k==='ember'||k==='fire'){if(!e.lit)this.light(e);return true}return false}},
 dtorch:{solid:1,light(e){(G.S.dt=G.S.dt||{})[e.id]=G.S.time+(R.solved?1e6:45);Snd.fx('ember');e.lit=true},init(e){if(R.solved)e.lit=true},upd(e){e.lit=R.solved||((G.S.dt||{})[e.id]||-1)>G.S.time},hit(e,d,k){if(k==='ember'||k==='fire'){this.light(e);return true}return false}},
 lamp:{solid:1,light(e){e.lit=true;Snd.fx('ember')},init(e){e.lit=true},hit(e,d,k){if(k==='ember'){e.lit=true;return true}return false}},
 lever:{solid:1,can:e=>!e.on,init(e){e.on=got(e)||F(e.arg)},act(e){if(e.on)return;
   if(e.arg==='weir2'){if(!G.S.has.mallet){hint('rust','Rusted solid. Something heavy might shift it.');return}hint('rust','Rusted solid. Hit it with the Mallet.');return}this.pull(e)},
   hit(e,d,k){if(!e.on&&k==='mallet'){this.pull(e);return true}return false},
   pull(e){e.on=true;setGot(e);Snd.fx('door');noise(e.x,e.y,260);quake(6);STORY.lever(e.arg,e)}},
 switch:{init(e){e.dn=0},upd(e){const w=R.ents.some(o=>(o.t==='made'||o.t==='block')&&!o.dead&&o.tx===e.tx&&o.ty===e.ty)||(e.arg&&F(e.arg));const d=w?2:hypot(P.x-e.x,P.y-e.y)<22?1:0;if(d&&!e.dn)Snd.fx('ui',.8);
     if(d===1&&!R.solved&&e.on!==1){float(e.x,e.y-40,'It needs a weight left on it');e.on=1}if(!d)e.on=0;e.dn=d===2}},
 block:{solid:1,push:1,upd(e,dt){if(!e.mv)return;const x=tc(e.tx),y=tc(e.ty),a=atan2(y-e.y,x-e.x),d=hypot(x-e.x,y-e.y),s=150*dt;if(d<=s){e.x=x;e.y=y;e.mv=0;if(cls(tile(e.tx,e.ty))==='pit'){occupy(e,0);e.dead=true;Snd.fx('fall');if(e.arg){setF(e.arg);float(e.x,e.y-20,'It lands on something below');Snd.fx('solve')}}}else{e.x+=cos(a)*s;e.y+=sin(a)*s}},init(e){if(e.arg&&F(e.arg))e.dead=true}},
 made:{push:1,solid:1,init(e){e.x=tc(e.tx);e.y=tc(e.ty);R.occ[e.ty*RW+e.tx]=1},upd(e,dt){KIND.block.upd(e,dt)}},
 eye:{hit(e,d,k){if(e.lit||(k!=='bolt'))return false;e.lit=true;Snd.fx('clang');puff(e.x,e.y,'#ffd66b',14);return true},init(e){e.lit=R.solved;e.r=20}},
 sign:{solid:1,act(e){STORY.sign(e.arg,1)}},
 npc:{solid:1,reach:66,init(e){const v=STORY.vis[e.arg];if(v&&!v()){e.dead=true;occupy(e,0)}},act(e){e.dir=dirOf(P.x-e.x,P.y-e.y);STORY.npc[e.arg](e)},upd(e){if(near(e,120))e.dir=dirOf(P.x-e.x,P.y-e.y)},rung(e){if(near(e,260))float(e.x,e.y-60,pick(['?','!','Lovely tone.']))}},
 star:{solid:1,hit(e,d,k){if(e.cd>R.t)return false;e.cd=R.t+.5;R.star^=1;R.dirty=true;Snd.fx('clang');puff(e.x,e.y-10,'#ffe9a8',12);return true}},
 chime:{solid:1,hit(e){if(e.cd>R.t)return false;e.cd=R.t+.45;R.chime^=1;G.S.f[R.def.area+'chime']=R.chime;R.dirty=true;Snd.fx('bell');noise(e.x,e.y,260);e.sh=.5;unstick();return true},upd(e,dt){e.sh=max(0,(e.sh||0)-dt)}},
 pipe:{solid:1,reach:52,act(e){const p=e.arg.split(',');Snd.fx('door');puff(P.x,P.y,'#ffe0b0',8);go(R.key,tc(+p[0]),tc(+p[1]),{dir:0})}},
 rope:{solid:1,act(e){STORY.rope(e)},upd(e,dt){e.sw=max(0,(e.sw||0)-dt)}},
 ring:{tw:16,init(e){if(!F(e.arg))e.dead=true},touch(e){if(P.warp||P.wt>R.t)return;const o=(R.hush?'vale/':'hush/')+R.def.id;G.flash=.5;Snd.fx('pipe');warpTo(o,P.x,P.y);return true}},
 ringback:{tw:16,touch(e){if(P.warp)return;const b=G.S.f.back;if(!b)return;G.S.f.back=0;G.flash=.5;Snd.fx('pipe');warpTo(b.room,b.x,b.y);return true}},
 boss:{init(e){e.dead=true;const gt=STORY.gate[e.arg];if(!R.solved&&gt&&!gt())return;if(R.solved){if(!R.def.opt.noexit&&!/choir3|plough2|cock2|gorse|vane/.test(e.arg))addFoe('portal',tc(9.5),tc(6));return}
   const b=addFoe(e.arg,e.x,e.y,{home:[e.x,e.y]});R.boss=b;b.id=e.id}},
 portal:{tw:16,touch(e){const o=OUT[R.def.area+'/24']||OUT[R.def.area+'/25'];G.flash=.4;Snd.fx('pipe');if(o)go(o.room,tc(o.x),tc(o.y),{dir:0});return true}},
 drop:{tw:26,upd(e,dt){e.age=(e.age||0)+dt;if(e.vz!==undefined){e.z=(e.z||0)+e.vz*dt;e.vz-=500*dt;if(e.z<=0){e.z=0;e.vz=e.vz<-80?-e.vz*.4:undefined}}if(e.age>14&&e.arg!=='heart'&&e.arg!=='key')e.dead=true},
   touch(e){if(e.age<.15)return;e.dead=true;const S=G.S,k=e.arg;if(k==='hp'){heal(4);Snd.fx('heart')}else if(k==='coin1'){S.coins+=1;Snd.fx('coin')}else if(k==='coin5'){S.coins+=5;Snd.fx('coin',1.2)}else if(k==='pots'){S.pots=min(S.maxPots,S.pots+3);Snd.fx('ui')}else if(k==='bolts'){S.bolts=min(S.maxBolts,S.bolts+5);Snd.fx('ui')}else if(k==='mp'){S.mp=min(100,S.mp+25);Snd.fx('ui',1.4)}else if(k==='key'){get('key')}else if(k==='heart'){get('heart')}else if(k==='moth'){}}},
 bomb:{upd(e,dt){if(floor(e.tm*8)!==floor((e.tm-dt)*8))Snd.fx('fuse');if(e.tm>1.5){e.dead=true;boom(e.x,e.y)}}},
 weak:{init(e){if(F(e.id+'x'))this.open(e,1);e.r=40},hit(e,d,k){if(k!=='pot'||e.op)return false;this.open(e);return true},open(e,q){e.op=1;setF(e.id+'x');if(e.arg)setF(e.arg);for(let b=e.ty-1;b<=e.ty+1;b++)for(let a=e.tx-1;a<=e.tx+1;a++)setTile(a,b,'_',false);if(!q){Snd.fx('solve');quake(12);if(e.arg==='d9light')say(['|The floor gives way. Daylight from the attic window pours into a room below.'])}e.dead=true}},
 torchkey:{solid:1,init(e){if(got(e))e.took=1;e.lit=true},br:66,bash(e){if(e.took)return;e.took=1;setGot(e);Snd.fx('clang');dropAt(e.x,e.y+44,'key')}},
 bed:{solid:1},anvil:{solid:1},forge:{solid:1},bench:{solid:1},candle:{solid:1},table:{solid:1},shelf:{solid:[0,0,1,0]},rug:{},rug2:{},win:{},plant:{solid:1},barrel:{solid:1},rockfall:{solid:1},statue:{solid:1},window:{},flag:{tw:22,touch(e){STORY.flag(e)}},
 shelfb:{solid:[0,0,1,0],br:80,bash(e){if(F('primer'))return;Snd.fx('solve');get('primer')},act(e){if(!F('primer'))say(['|One book sits on the very top shelf. A hard knock might bring it down.'])}},
 lantern:{solid:1,init(e){if(G.S.has.lantern){e.dead=true;occupy(e,0)}},act(e){e.dead=true;occupy(e,0);get('lantern')}},
 forkwall:{act(e){STORY.wall()},reach:70},
 glow:{init(e){if(F('glow'))e.dead=true},act(e){e.dead=true;setF('glow');Snd.fx('tool');say(['|You pick a glowcap. It hums very softly, like a finger on a glass.','|The herbalist in Little Carrow would want this.'])}},
 fork:{solid:1,init(e){if(G.S.fork>=2)e.took=1},act(e){STORY.pedestal(e)}},
 fake:{act(e){if(!e.t2){e.t2=1;Snd.fx('clang',.5);say(['|You strike it. A dull clunk. This fork is painted lead.'])}}},
 tablet:{solid:1,act(e){STORY.tablet(e.arg)}},
 pegpad:{init(e){if(F('pegpad')){e.dead=true;addFoe('ring',e.x,e.y,{arg:'pegpad'})}},upd(e){if(R.g[5][12]==='q'&&R.g[5][16]==='q'&&R.g[7][14]==='q'){setF('pegpad');e.dead=true;Snd.fx('solve');puff(e.x,e.y,'#bfe3ff',20);addFoe('ring',e.x,e.y,{arg:'pegpad'})}}},
 pool:{solid:1,reach:74,act(e){STORY.pool(e.arg)}},
 barrier:{solid:1,init(e){if(F('barrier'))this.gone(e)},gone(e){e.dead=true;occupy(e,0)},hit(e,d,k){if(k!=='fork')return false;if(G.S.fork<2){hurt(2,e.x,e.y);hint('bar','The hum of it hurts your teeth.');return true}setF('barrier');this.gone(e);Snd.fx('solve');quake(12);puff(e.x,e.y,'#c69cff',30,220);return true}},
 culvert:{solid:1,touch(e){},init(e){if(F('dawn'))e.shut=1},act(e){if(e.shut)say(['|The culvert is flooded to the roof.']);else go('d1/44',9.5*T,tc(9),{dir:2})}},
 wvane:{solid:1,act(e){say(F('heron')?['|The pole is bare. The heron has better things to do.']:['|An iron heron on a pole. Its beak is open, as if it is waiting for a tune.'])}},
 dig:{init(e){if(F('pipedug'))e.dead=true},act(e){if(!G.S.has.spade){say(['|The earth here is soft, and nothing grows on it.']);return}if(F('pipedug'))return;setF('pipedug');e.dead=true;puff(e.x,e.y,'#8a5a34',20);get('pipe')}},
 slab:{solid:1,init(e){if(F('slab')){e.dead=true;occupy(e,0)}},open(e){setF('slab');e.dead=true;occupy(e,0);Snd.fx('boom');quake(12)}},
 seal:{solid:1,init(e){if(F('sealopen')){e.dead=true;occupy(e,0)}},act(e){STORY.seal(e)}},
 kilnlid:{solid:1,init(e){if(F('kilnopen')){e.dead=true;occupy(e,0)}}},rainlid:{solid:1,init(e){if(F('rainopen')){e.dead=true;occupy(e,0)}}},
 crowgate:{solid:1,init(e){if(F('crow')){e.dead=true;occupy(e,0)}}},
 basin:{solid:[0,0,2,1],init(e){if(F('weir2')){e.dead=true;occupy(e,0);for(let a=0;a<3;a++)for(let b=0;b<2;b++)R.g[e.ty+b][e.tx+a]='~'}},reach:90,act(e){say(['|A dry stone basin, far too deep to climb out of. In the Vale, this is the weir pond.'])}},
 bell:{solid:[-3,-2,4,0],tall:1,reach:110,act(e){STORY.bigbell(e)}},
 kettle:{solid:1,init(e){if(F('odile')){e.dead=true;occupy(e,0)}},act(e){STORY.kettle(e)}},
 stones:{act(e){STORY.stones(e)},reach:70},
 altar:{solid:1,act(e){STORY.altar(e)}},
 pickc:{solid:1,can:e=>!e.open,act(e){STORY.pickc(e)}},
 shop:{solid:1,act(e){STORY.shop(e.arg,e)}},
 wendelout:{tw:20,touch(e){STORY.wendelOut(e)}},
 padunder:{init(e){if(R.g[e.ty][e.tx]!=='X'){e.dead=true;setF('padunder');addFoe('ring',e.x,e.y,{arg:'padunder'})}},upd(e){if(R.g[e.ty][e.tx]!=='X'){setF('padunder');e.dead=true;Snd.fx('solve');addFoe('ring',e.x,e.y,{arg:'padunder'})}}},
 // hazards that cannot be killed
 ball:{dmg:4,init(e){e.v=e.tx<9?150:-150;e.r=20},upd(e,dt){e.x+=e.v*dt;if(e.x<T*1.5||e.x>W-T*1.5){e.v*=-1;e.x=clamp(e.x,T*1.5,W-T*1.5);Snd.fx('hit',.4)}hazard(e,24,4)}},
 trap:{init(e){e.hx=e.x;e.hy=e.y},upd(e,dt){if(e.st===0){for(let d=0;d<4;d++){const ax=P.x-e.x,ay=P.y-e.y;if(DX[d]?abs(ay)<26&&sign(ax)===DX[d]:abs(ax)<26&&sign(ay)===DY[d]){if(hypot(ax,ay)<430){e.st=1;e.d=d;e.sp=0;break}}}}
   else if(e.st===1){e.sp=min(430,e.sp+dt*1200);const x=e.x+DX[e.d]*e.sp*dt,y=e.y+DY[e.d]*e.sp*dt;if(blocked(x,y,18,16,'foe')||hypot(x-e.hx,y-e.hy)>9*T){e.st=2;Snd.fx('clang',.6)}else{e.x=x;e.y=y}}
   else{const a=atan2(e.hy-e.y,e.hx-e.x),d=hypot(e.hy-e.y,e.hx-e.x);if(d<90*dt+1){e.x=e.hx;e.y=e.hy;e.st=0}else{e.x+=cos(a)*90*dt;e.y+=sin(a)*90*dt}}hazard(e,22,4)}},
 bar:{upd(e,dt){e.a=(e.a||0)+dt*1.5*(e.tx%2?1:-1);for(let i=1;i<=4;i++)if(hypot(e.x+cos(e.a)*i*24-P.x,e.y+sin(e.a)*i*24-P.y)<20)hurt(4,e.x,e.y)}},
 beam:{init(e){e.y+=8},upd(e){const dy=abs(P.y-6-e.y);if(dy<16&&!P.fall){if(G.S.shield>=3&&!P.sw){const want=e.arg==='r'?1:3;if(!P.sp3||P.sp3<R.t){puff(P.x-DX[want]*18,P.y-12,'#ffe9a8',2);P.sp3=R.t+.07}}else if(!P.cloak)hurt(9,P.x+(e.arg==='r'?-20:20),P.y)}}},
 tilesq:{init(e){if(R.solved)e.dead=true;e.n=0;e.tm=-1.2},upd(e){if(e.tm>.75&&e.n<20){e.tm=0;e.n++;let a,b;do{a=2+floor(rnd(16));b=2+floor(rnd(7))}while(hypot(tc(a)-P.x,tc(b)-P.y)<120);addFoe('flytile',tc(a),tc(b));Snd.fx('ui',.5)}if(e.n>=20&&!R.ents.some(o=>o.t==='flytile')){e.dead=true;solveRoom()}}},
};
function hazard(e,r,d){if(hypot(e.x-P.x,e.y-P.y)<r+12&&!P.fall)hurt(d,e.x,e.y)}
function unstick(){const c=cls(tile(floor(P.x/T),floor(P.y/T)));if(c==='solid'){const a=floor(P.x/T),b=floor(P.y/T);for(let r=1;r<4;r++)for(let d=0;d<4;d++){const x=a+DX[d]*r,y=b+DY[d]*r;if(cls(tile(x,y))==='floor'&&!R.occ[y*RW+x]){P.x=tc(x);P.y=tc(y);return}}}}

// ---------- items ----------
const ITEMS={
 lantern:['Lantern','Lights dark rooms. Strike a cold torch to light it.'],fork1:['Fork-staff and buckler','Strike with it. Hold the strike to charge a spin. The buckler blocks what you face.'],
 bell:['Handbell','Ring it to stun anyone awake. It wakes anyone asleep.'],sling:['Slingbow','Shoots bolts straight ahead. Some targets only open for a moment.'],gloves:['Hauling Gloves','Lift pale stones out of your way.'],
 wax:['Wax Charm','Stops your ears so the Hush cannot take your shape.'],mallet:['Mallet','Pounds pegs flat, flips shelled things and cracks casings.'],hook:['Line and Hook','Catches iron rings and pulls you across gaps.'],
 ember:['Ember Rod','Throws fire. Burns roots, melts ice, lights torches from afar.'],iron:['Iron Haulers','Lift even the dark stones.'],coat:['Wool Coat','You take much less damage.'],block:['Block Reed','One note makes one solid block. Play again to unmake it.'],
 shield3:['Ringing Shield','Face a beam and it bounces.'],redcoat:['Red Coat','The best armor in either world.'],frost:['Frost Reed','A thin cold note that freezes what it touches.'],boots:['Quickstep Boots','Hold roll to dash. Dash into things to knock them loose.'],
 primer:["Carver's Primer",'It turns old carvings into plain words.'],fins:['Swim-fins','Deep water is a road now.'],shell:['Echo Shell','In the Hush, it sends you back to the same spot in the Vale.'],cloak:['Grey Cloak','Nothing sees or touches you while it drinks your magic.'],
 thorn:['Thorn Staff','A ring of thorns guards you while it drinks your magic.'],pipe:['Reed Pipe','Someone in the Hush lost this. It still knows his tune.'],spade:['Spade','Digs soft ground.'],net:['Moth net','Catch glow-moths in empty flasks. They work like tonic.'],
 sky:['Sky Chord','Calls lightning on everything in sight.'],ground:['Ground Chord','Shakes the earth.'],fire:['Fire Chord','Burns everything in sight.'],
 oak:['Oak Key','The first Tuning Key.'],brass:['Brass Key','The second Tuning Key.'],glass:['Glass Key','The third Tuning Key.'],flask:['Flask','The herbalist can fill it with tonic. It saves you once when you fall.']};
function autoSlot(k){const s=G.S.slots;if(s.includes(k))return;const i=s.indexOf(null);if(i>=0)s[i]=k;else s[3]=k}
function get(a,o={}){const S=G.S,[k,n]=a.split(':'),A=R.def.area;
  const show=(t,x,ic)=>{P.hold={k:ic||k,t:0};say(['*'+t+'|'+x],()=>{P.hold=null;o.cb&&o.cb()})};
  if(k==='key'){S.key[A]=(S.key[A]||0)+1;Snd.fx('key');float(P.x,P.y-56,'Small key');P.hold={k:'key',t:.6,q:1};save();return}
  if(k==='great'){S.great[A]=1;Snd.fx('tool');show('Great Key','Opens the big chest and the last door of this level.');save();return}
  if(k==='coins'){S.coins+=+n;Snd.fx('coin');float(P.x,P.y-56,n+' coins');save();return}
  if(k==='pots'){S.has.pot=1;S.pots=min(S.maxPots,S.pots+ +n);autoSlot('pot');Snd.fx('key');float(P.x,P.y-56,n+' blast pots');save();return}
  if(k==='bolts'){S.bolts=min(S.maxBolts,S.bolts+ +n);Snd.fx('key');float(P.x,P.y-56,n+' bolts');save();return}
  if(k==='shard'){S.shards++;Snd.fx('heart');if(S.shards%4===0){S.mhp+=4;S.hp=S.mhp;show('Heart shard','Four shards make a whole heart. You feel stronger.')}else show('Heart shard',(4-S.shards%4)+' more to make a new heart.');save();return}
  if(k==='heart'){S.mhp+=4;S.hp=S.mhp;Snd.fx('tool');save();float(P.x,P.y-60,'A new heart');return}
  if(k==='flask'){S.flasks++;Snd.fx('tool');show(...ITEMS.flask);save();return}
  const it=ITEMS[k];if(!it){console.error('no item',k);return}
  if(k==='fork1'){S.fork=1;S.shield=max(1,S.shield)}else if(k==='gloves')S.gloves=1;else if(k==='iron')S.gloves=2;else if(k==='coat')S.coat=1;else if(k==='redcoat')S.coat=2;else if(k==='shield3')S.shield=3;
  else if(k==='primer')setF('primer');
  S.has[k]=S.has[k]||1;if(k==='sling')S.bolts=max(S.bolts,20);
  if(TOOLS[k])autoSlot(k);Snd.fx('tool');if(R.hush||k==='bell')noise(P.x,P.y,360);show(it[0],it[1]+(TOOLS[k]&&S.slots.includes(k)?' It is on button '+(S.slots.indexOf(k)+1)+'.':''));save()}

// ---------- enemies ----------
function walk(e,a,v,dt){return moveBox(e,cos(a)*v*dt,sin(a)*v*dt,13,10,'foe')}
function wander(e,dt,v){if(e.wt===undefined||e.wt<0){e.wt=rnd(.6,1.8);e.wa=rnd()<.3?null:floor(rnd(4))*PI/2}e.wt-=dt;if(e.wa!==null){if(walk(e,e.wa,v,dt))e.wt=0;e.dir=dirOf(cos(e.wa),sin(e.wa));e.w=(e.w||0)+dt*8}}
const FOES={
 guard:{hp:2,dmg:2,sp:86,see:250,blood:'#e2a05f',hear(e){e.al=3},upd(e,dt,see){e.al=max(0,(e.al||0)-dt);const d=dist(e,P);if(see&&(d<this.see&&(R.dark?d<170:1)||e.al>0)){const a=toP(e);if(!e.lu){e.dir=dirOf(cos(a),sin(a));walk(e,a,this.sp,dt);e.w=(e.w||0)+dt*11;if(d<100&&e.tm>1.5){e.lu=.75;e.la=a;e.tm=0}}else{e.lu-=dt;if(e.lu<.35)walk(e,e.la,260,dt);if(e.lu<=0)e.lu=0}}else wander(e,dt,42)}},
 charger:{hp:5,dmg:4,upd(e,dt){if(e.st===0){e.dir=P.y>e.y?0:2;if(e.tm>.7&&abs(P.x-e.x)<60){e.st=1;e.v=P.y>e.y?1:-1}else e.x=lerp(e.x,clamp(P.x,T*8.4,T*11.6),dt*1.2)}else{e.w=(e.w||0)+dt*16;if(moveBox(e,0,e.v*270*dt,13,10,'foe')||e.tm>3){e.st=0;e.tm=0}}}},
 sleeper:{hp:2,dmg:2,init(e){e.calm=1},hear(e,r){if(e.calm&&r>130){e.calm=0;float(e.x,e.y-50,'!','#ff8a6a');e.al=6}},hit(e){if(e.calm){e.calm=0;e.al=6;return 4}},upd(e,dt,s){if(!e.calm)FOES.guard.upd.call(FOES.guard2,e,dt,s)}},
 rat:{hp:1,dmg:2,r:10,upd(e,dt){if(!e.wt||e.wt<0){e.wt=rnd(.25,.8);e.wa=near(e,200)&&rnd()<.6?toP(e)+rnd(-.6,.6):rnd(TAU)}e.wt-=dt;e.dir=cos(e.wa)<0?1:3;if(e.wt>.12&&walk(e,e.wa,150,dt))e.wt=0}},
 thump:{hp:2,dmg:2,upd(e,dt,see){e.z=max(0,sin(clamp((e.tm-.7)/.42,0,1)*PI))*22;if(e.tm>.7){if(!e.j){e.j=1;e.ja=see&&near(e,260)?toP(e)+rnd(-.35,.35):rnd(TAU)}walk(e,e.ja,150,dt)}if(e.tm>1.12){e.tm=rnd(-.3,.1);e.j=0;if(R.hush)noise(e.x,e.y,70)}}},
 moth:{hp:1,dmg:2,r:12,fly:1,upd(e,dt,see){e.a=(e.a||rnd(TAU))+rnd(-4,4)*dt;if(see&&near(e,230)){const t=toP(e);e.a+=atan2(sin(t-e.a),cos(t-e.a))*dt*1.6}e.x=clamp(e.x+cos(e.a)*88*dt,T*1.3,W-T*1.3);e.y=clamp(e.y+sin(e.a)*88*dt+sin(e.tm*9)*40*dt,T*1.3,RH*T-T*1.3);if(e.x<=T*1.3||e.x>=W-T*1.3||e.y<=T*1.3||e.y>=RH*T-T*1.3)e.a+=PI*.7}},
 bone:{hp:3,dmg:2,upd(e,dt,see){if(P.sw>.2&&near(e,120)&&!e.lp){e.lp=.4;e.la=toP(e)+PI}if(e.lp>0){e.lp-=dt;e.z=sin(clamp(e.lp/.4,0,1)*PI)*30;walk(e,e.la,240,dt);if(e.lp<=0)e.lp=0;return}if(see&&near(e,300)){const d=dist(e,P);walk(e,toP(e)+(d<150?PI:0),44,dt);e.w=(e.w||0)+dt*7;if(e.tm>2){e.tm=rnd(.5);const a=toP(e);shot(e.x,e.y-20,cos(a)*230,sin(a)*230,{foe:1,k:'bone',dmg:2,lv:1})}}else wander(e,dt,40)}},
 waker:{hp:3,dmg:2,init(e){e.calm=1;R.occ[e.ty*RW+e.tx]=1},wake(e){if(!e.calm)return;e.calm=0;R.occ[e.ty*RW+e.tx]=0;Snd.fx('door');puff(e.x,e.y,'#c9b38a',10)},hear(e,r){if(r>200)this.wake(e)},hit(e){if(e.calm){this.wake(e);return true}},upd(e,dt,s){if(e.calm){if(s&&near(e,86))this.wake(e)}else FOES.thump.upd(e,dt,s)}},
 ear:{hp:1,dmg:2,init(e){R.occ[e.ty*RW+e.tx]=1},hit(e,d,k){if(k==='bolt'&&e.op)return 9;if(k==='pot'&&e.op)return 9;Snd.fx('clang',.7);return true},upd(e,dt){e.op=e.tm%2.8>1.5;const p=e.tm%2.8;if(p>2.1&&p-dt<=2.1){const a=toP(e);shot(e.x,e.y+10,cos(a)*250,sin(a)*250,{foe:1,k:'orb',dmg:2,lv:2,r:10});Snd.fx('ember',1)}}},
 burrow:{hp:3,dmg:2,init(e){e.under=1;e.tm=rnd(1)},hit(e){if(e.under)return false},hear(e){e.ht=1},upd(e,dt,see){if(e.under){if(e.tm>1.1&&see&&near(e,260)){e.under=0;e.tm=0;e.a=toP(e);puff(e.x,e.y,'#e0bf7a',12);Snd.fx('hit',.5)}else if(near(e,300))walk(e,toP(e),52,dt)}else{e.z=sin(clamp(e.tm/.9,0,1)*PI)*26;walk(e,e.a,175,dt);if(e.tm>.9){e.under=1;e.tm=0;puff(e.x,e.y,'#e0bf7a',10)}}}},
 turret:{foe:false,inv:1,init(e){R.occ[e.ty*RW+e.tx]=1},upd(e,dt){e.a=(e.a||e.ph)+dt*.8;const a=toP(e),d=atan2(sin(a-e.a),cos(a-e.a));if(abs(d)<.1&&near(e,420)&&e.tm>1.3&&P.cloak<=0){e.tm=0;shot(e.x+cos(e.a)*26,e.y-14+sin(e.a)*26,cos(e.a)*400,sin(e.a)*400,{foe:1,k:'ray',dmg:3,lv:3,r:7});Snd.fx('shock',1)}}},
 shell:{hp:4,dmg:3,hit(e,d,k){if(e.st===1)return d;if(k==='mallet'){e.st=1;e.fl=4;Snd.fx('mallet');return true}if(k==='pot'||k==='sky'||k==='ground'||k==='fire'||k==='ember')return d;Snd.fx('clang',.6);const a=toP(e);P.kx=cos(a)*160;P.ky=sin(a)*160;return true},upd(e,dt){if(e.st===1){e.calm=1;e.fl-=dt;if(e.fl<=0){e.st=0;e.calm=0}}else{const a=near(e,300)?toP(e):null;if(a!==null)walk(e,a,56,dt);else wander(e,dt,30);e.w=(e.w||0)+dt*6}}},
 wraith:{hp:6,dmg:4,fly:1,ghost:1,hit(e){if(e.al<.4)return false},init(e){e.al=1},upd(e,dt){const p=e.tm%4.2;e.al=p<.6?p/.6:p<2.6?1:p<3.2?1-(p-2.6)/.6:0;e.calm=e.al<.5;if(p>=3.2&&!e.mvd){e.mvd=1;for(let i=0;i<20;i++){const a=rnd(TAU),r=rnd(120,230),x=P.x+cos(a)*r,y=P.y+sin(a)*r;if(!blocked(x,y,14,12,'foe')){e.x=x;e.y=y;break}}}if(p<1)e.mvd=0;if(p>1.2&&p-dt<=1.2){const a=toP(e);for(const q of [-.3,0,.3])shot(e.x,e.y-20,cos(a+q)*210,sin(a+q)*210,{foe:1,k:'orb',dmg:3,lv:2,r:9})}}},
 peng:{hp:6,dmg:3,upd(e,dt){if(e.st===0){e.w=(e.w||0)+dt*8;wander(e,dt,40);if(e.tm>1&&near(e,330)&&P.cloak<=0){e.st=1;e.tm=0;e.a=toP(e);e.dir=cos(e.a)<0?1:3}}else{if(walk(e,e.a,330*(1-e.tm/1.6),dt)||e.tm>1.5){e.st=0;e.tm=0}}}},
 wrap:{hp:12,dmg:4,hit(e,d,k){if(k==='ember'||k==='fire')return 12},upd(e,dt){if(near(e,340)&&P.cloak<=0)walk(e,toP(e),34,dt);else wander(e,dt,22);e.w=(e.w||0)+dt*3}},
 spit:{hp:4,dmg:3,init(e){R.occ[e.ty*RW+e.tx]=0},upd(e){if(e.tm>2.2&&near(e,380)&&P.cloak<=0){e.tm=rnd(.5);e.op=.3;const a=toP(e);for(const q of[-.22,.22])shot(e.x,e.y-14,cos(a+q)*190,sin(a+q)*190,{foe:1,k:'seed',dmg:2,lv:1,r:9})}if(e.op)e.op=max(0,e.op-.02)}},
 flytile:{foe:false,hp:1,hit(e){e.dead=true;puff(e.x,e.y,'#b9dfe8',10);Snd.fx('hit',1.3);return true},upd(e,dt){if(e.tm<1){e.z=min(26,e.tm*40);e.sp=(e.sp||0)+dt*14}else{if(e.a===undefined){e.a=toP(e);Snd.fx('swing',.7)}e.x+=cos(e.a)*380*dt;e.y+=sin(e.a)*380*dt;if(hypot(e.x-P.x,e.y-P.y)<24){hurt(2,e.x,e.y);this.hit(e)}else if(e.x<40||e.y<40||e.x>W-40||e.y>RH*T-40)this.hit(e)}}},
};
const vary=(b,o)=>{const f=Object.assign({},FOES[b],o);return f};
FOES.guard2=vary('guard',{hp:6,dmg:3,sp:104,see:290});FOES.thump2=vary('thump',{hp:5,dmg:3});FOES.bone2=vary('bone',{hp:9,dmg:4});

// ---------- bosses ----------
const HB=(e)=>max(0,e.hp/e.mhp);
function bossDown(e){ // every boss ends here
  R.shots=[];for(const o of R.ents)if(o.add){o.dead=true;if(o.t==='spout')R.occ[o.ty*RW+o.tx]=0}R.wind=null;R.conv=null;R.quiet=0;Snd.fx('boom');quake(18);Snd.play('quiet',e.t==='quiet'?'':'end/victory');
  for(let i=0;i<5;i++)setT(i*.12,()=>puff(e.x+rnd(-40,40),e.y+rnd(-50,20),'#ffe2a0',20,240));e.dead=true;R.boss=null;R.lock=false;solveRoom();G.S.beat[e.t]=1;
  if(G.practice){setT(1.4,endPractice);return}
  setT(.9,()=>{const A=R.A;Snd.play(A.song,/^(vane|quiet)/.test(e.t)?'':tune(),1);if(STORY.win[e.t])STORY.win[e.t](e);else{dropAt(e.home?e.home[0]:e.x,(e.home?e.home[1]:e.y)+T,'hp')}})}
const orbs=(e,n,v,o={},a0)=>{const a=a0===undefined?toP(e):a0;for(let i=0;i<n;i++){const b=a+(i-(n-1)/2)*(o.sp||.35);shot(e.x,e.y-(o.up||24),cos(b)*v,sin(b)*v,Object.assign({foe:1,k:'orb',dmg:3,lv:2,r:10},o))}};
Object.assign(FOES,{
 // 1. swings a chained anchor; the handbell makes him tangle himself
 gorse:{boss:1,big:10,hp:12,dmg:3,name:'Jailer Gorse',hit(e,d,k){if(k==='bell'){if(e.st===1){e.st=2;e.tm=0;Snd.fx('clang',.5);float(e.x,e.y-80,'Tangled!');return true}return true}if(k==='fork'||k==='pot')return e.st===2?d*2:e.st===1?false:d},
  upd(e,dt){e.a=(e.a||0)+dt*(e.st===1?6.5:2);if(e.st===0){e.w=(e.w||0)+dt*7;walk(e,toP(e),58,dt);e.rad=lerp(e.rad||40,46,dt*4);if(e.tm>2.4){e.st=1;e.tm=0}}else if(e.st===1){e.rad=lerp(e.rad,125,dt*2.4);walk(e,toP(e),36,dt);if(floor(e.a/TAU)!==floor((e.a-dt*6.5)/TAU))Snd.fx('swing',.5);if(e.tm>4){e.st=0;e.tm=0}}else{e.rad=lerp(e.rad,16,dt*6);if(e.tm>2.8){e.st=0;e.tm=0}}
   if(e.st<2&&hypot(e.x+cos(e.a)*e.rad-P.x,e.y-20+sin(e.a)*e.rad*.7-P.y)<30)hurt(3,e.x,e.y)}},
 // 2. six singers; only the one off key can be broken
 choir:{boss:1,inv:0,ghost:1,hp:6,dmg:0,name:'The Choir of Six',n:6,init(e){e.r=0;e.x=tc(9.5);e.y=tc(5);const n=this.n;e.s=[];for(let i=0;i<n;i++)e.s.push(addFoe('singer',e.x,e.y,{add:1,own:e,k:i,hp:R.A.n>5?14:3,mhp:3}));e.off=0;e.a=0;e.hp=e.mhp=n},hit(){return false},
  upd(e,dt){const L=e.s.filter(s=>!s.dead);e.hp=L.length;if(!L.length){bossDown(e);return}if(L.length===1&&!L[0].rage){L[0].rage=1;L[0].tm=0;Snd.fx('roar')}
   e.a+=dt*.7;const ph=e.tm%5;if(!L.includes(e.cur)||ph<dt){e.cur=pick(L);}
   if(L.length>1)L.forEach((s,i)=>{const n=L.length,sl=ph>3.4&&ph<4.4,R2=sl?lerp(150,60,sin((ph-3.4)*PI)):150;let tx=e.x+cos(e.a+i*TAU/n)*R2*1.35,ty=e.y+sin(e.a+i*TAU/n)*R2*.85;s.x=lerp(s.x,tx,dt*5);s.y=lerp(s.y,ty,dt*5);s.off=s===e.cur;s.z=abs(sin(e.tm*4+i))*8});
   if(floor(e.tm*2)!==floor((e.tm-dt)*2)&&L.length>1)Snd.fx('talk',L.indexOf(e.cur)>=0?1.06*2:2)}},
 singer:{boss:1,big:4,hp:3,dmg:2,hit(e,d,k){if(!e.off&&!e.rage){Snd.fx('clang',.8);return true}if(k==='bell'||k==='hook')return true;e.stun=0;return k==='bolt'?max(d,2):d},die(e){Snd.fx('roar');puff(e.x,e.y,'#d9b36a',24,220)},
  upd(e,dt){if(!e.rage)return;const p=e.tm%1.5;if(p<dt)e.t0=[e.x,e.y,P.x,P.y];if(!e.t0)return;const k=clamp((p-.4)/.6,0,1);e.x=lerp(e.t0[0],e.t0[2],k);e.y=lerp(e.t0[1],e.t0[3],k);e.z=sin(k*PI)*120;e.calm=k>0&&k<.9;if(p>1&&p-dt<=1){quake(9);Snd.fx('mallet');noise(e.x,e.y,200);R.wind=null}}},
 // 3. burrowers that hunt footsteps; stand still and they come up to look
 plough:{boss:1,ghost:1,hp:15,dmg:0,name:'The Plough Twins',init(e){e.r=0;e.s=[0,1].map(i=>addFoe('worm',tc(5+i*9),tc(3),{add:1,own:e,hp:R.A.n>5?24:6}));e.tot=e.s[0].hp*3;e.mhp=e.tot;this.sum(e)},hit(){return false},sum(e){e.hp=e.s.reduce((a,s)=>a+max(0,s.dead?0:s.hp),0)+(e.s.length<3?e.tot/3:0)},
  upd(e){this.sum(e);if(e.s.length<3&&e.hp<=e.tot*.68){e.s.push(addFoe('worm',tc(9.5),tc(8),{add:1,own:e,hp:e.tot/3}));Snd.fx('roar')}if(e.s.every(s=>s.dead))bossDown(e)}},
 worm:{boss:1,big:6,hp:6,dmg:3,init(e){e.under=1;e.tr=[];e.tm=-rnd(1)},hit(e,d,k){if(e.under||k==='bell'||k==='hook')return false;if(k==='frost')d=3},die(e){puff(e.x,e.y,'#e0bf7a',30,240)},
  upd(e,dt){e.tr.unshift([e.x,e.y,e.z||0]);if(e.tr.length>40)e.tr.pop();
   if(e.st===0){if(P.mv||P.dash){walk(e,toP(e),116,dt);e.q=0;if(floor(e.tm*6)!==floor((e.tm-dt)*6))puff(e.x,e.y,'#e0bf7a',2,40)}else e.q=(e.q||0)+dt;
     if(e.tm>1.6&&(near(e,60)||e.q>.7)){if(e.q>.7){const a=rnd(TAU);for(let i=0;i<14;i++){const b=a+i*.45,x=P.x+cos(b)*92,y=P.y+sin(b)*70;if(!blocked(x,y,16,14,'foe')){e.x=x;e.y=y;break}}e.st=2}else e.st=1;e.tm=0;e.under=0;e.a=rnd(TAU);e.tr=[];puff(e.x,e.y,'#e0bf7a',20,200);Snd.fx('boom',1);quake(6)}}
   else if(e.st===1){e.z=sin(clamp(e.tm/1.1,0,1)*PI)*60;walk(e,e.a,190,dt);if(e.tm>1.1){e.st=0;e.tm=0;e.under=1;e.z=0;puff(e.x,e.y,'#e0bf7a',14)}}
   else{e.z=10+sin(e.tm*7)*6;e.calm=e.tm<1.5;if(e.tm>1.9){e.st=0;e.tm=0;e.under=1;e.z=0;puff(e.x,e.y,'#e0bf7a',14)}}}},
 // 4. an iron bird on a narrow roof
 cock:{boss:1,big:14,oy:14,hp:12,dmg:3,name:'The Weathercock',init(e){if(R.A.n>5)e.hp=e.mhp=40;e.a=0},hit(e,d,k){if(k==='bell'){if(e.st===1){e.st=2;e.tm=0;R.wind=null;Snd.fx('clang',.5);float(e.x,e.y-90,'It turns!')}return true}if(k==='hook')return true;if(e.st!==2){Snd.fx('clang',.7);return true}e.stun=0;return d},
  upd(e,dt){const c=[tc(9.5),tc(4.7)];if(e.st===0){e.a+=dt*.9;const x=c[0]+cos(e.a)*250,y=c[1]+sin(e.a*2)*95;e.x=lerp(e.x,x,dt*2);e.y=lerp(e.y,y,dt*2);R.wind=null;if(e.tm>3){e.st=1;e.tm=0}}
   else if(e.st===1){e.x=lerp(e.x,c[0],dt*3);e.y=lerp(e.y,c[1],dt*3);if(e.tm>.7){const a=toP(e),q=e.tm>.7&&e.tm<3?150:0;R.wind=[cos(a)*q,sin(a)*q];if(floor(e.tm*5)!==floor((e.tm-dt)*5)){Snd.fx('swing',.35);puff(e.x+cos(a)*40,e.y+sin(a)*40,'#dff3f7',3,160)}}if(e.tm>3){R.wind=null;e.st=3;e.tm=0;e.ca=toP(e)}}
   else if(e.st===2){if(e.tm>2.6){e.st=0;e.tm=0}}else{e.x=clamp(e.x+cos(e.ca)*330*dt,T*3,W-T*3);e.y=clamp(e.y+sin(e.ca)*330*dt,T*2.6,RH*T-T*2.6);if(e.tm>1){e.st=0;e.tm=0}}}},
 // 5. throws balls of silence; strike them back
 vane:{boss:1,big:6,oy:10,hp:20,dmg:3,name:'Chancellor Vane',hit(e,d,k){if(k!=='reflect'){if(!e.gone)Snd.fx('clang',.7);return true}if(e.gone)return false;return R.A.n>12?6:4},init(e){if(R.A.n>12)e.hp=e.mhp=42;e.sp=[[9.5,2.6],[4,3],[15,3],[4,7],[15,7]]},
  upd(e,dt){const p=e.tm;if(e.gone){if(p>.6){const c=pick(e.sp);e.x=tc(c[0]);e.y=tc(c[1]);e.gone=0;e.tm=0;puff(e.x,e.y-20,'#b98cff',16)}return}e.dir=dirOf(P.x-e.x,P.y-e.y);
   const n=(e.cy=(e.cy||0));if(p>.7&&!e.shot){e.shot=1;Snd.fx('shock',1);if(n%4===3)orbs(e,HB(e)<.5?7:5,200,{k:'split',r:9,sp:.4,lv:3});else shot(e.x,e.y-20,cos(toP(e))*250,sin(toP(e))*250,{foe:1,k:'hushorb',refl:1,dmg:4,lv:9,r:15,home:.6,src:e})}
   if(p>(HB(e)<.5?1.5:2.1)&&(!R.shots.some(s=>s.refl)||p>3.6)){e.gone=1;e.tm=0;e.shot=0;e.cy++;puff(e.x,e.y-20,'#b98cff',12)}}},
 // 6. a beast in a clock case
 pend:{boss:1,big:26,oy:18,hp:26,dmg:4,name:'Old Pendulum',init(e){e.case=4;e.x=tc(9.5);e.a=0},hit(e,d,k){if(e.case>0){if(k==='mallet'||k==='pot'){e.case--;e.hurt=.3;quake(8);puff(e.x,e.y-20,'#b07a3a',20,200);Snd.fx('mallet');if(!e.case){Snd.fx('roar');float(e.x,e.y-110,'The case splits!')}return true}Snd.fx('clang',.6);return true}if(k==='bell'||k==='hook')return true;return d},
  upd(e,dt){e.a=sin(e.tm*(e.case?1.5:2.1))*1.15;const L=230,bx=e.x+sin(e.a)*L*1.5,by=e.y+20+cos(e.a)*L*.62;e.bx=bx;e.by=by;if(hypot(bx-P.x,by-P.y)<44)hurt(4,bx,by-20);if(abs(e.a)>1.13&&!e.tk){e.tk=1;Snd.fx('talk',.7);noise(bx,by,140)}if(abs(e.a)<.6)e.tk=0;
   if(!e.case){walkFree(e,toP(e),30,dt);if((e.s2=(e.s2||0)+dt)>2.2){e.s2=0;orbs(e,HB(e)<.5?5:3,220,{k:'cog'})}}}},
 // 7. an eel coiled in a mill wheel; hook a paddle
 eel:{boss:1,big:12,oy:4,hp:30,dmg:4,name:'The Millwheel Eel',hooked:null,init(e){e.x=tc(9.5);e.y=tc(4);e.a=0;e.wx=e.x;e.wy=e.y;e.wh=addFoe('paddle',e.x,e.y,{add:1,own:e})},hit(e,d,k){if(k==='bell'||k==='hook')return true;if(e.ph2!==1&&e.stop<=0){Snd.fx('clang',.6);return true}return d},
  upd(e,dt){e.stop=max(0,(e.stop||0)-dt);if(HB(e)<=.5&&e.ph2!==1){e.ph2=1;e.wh.dead=true;Snd.fx('roar');quake(14);puff(e.wx,e.wy,'#8a5a34',50,260);e.st=0;e.tm=0}
   if(e.ph2!==1){if(e.stop<=0)e.a+=dt*1.4;e.x=e.wx+cos(e.a)*112;e.y=e.wy+sin(e.a)*88;e.wh.a=e.a;if(e.stop<=0&&e.tm>1.7){e.tm=0;orbs(e,3,210,{k:'drip',up:8})}}
   else{if(e.st===0){if(e.tm>.7){e.st=1;e.tm=0;e.ca=toP(e)}}else if(e.st===1){walkFree(e,e.ca,340,dt);if(e.tm>.9){e.st=0;e.tm=0;if(rnd()<.5)orbs(e,6,170,{k:'drip',sp:TAU/6})}}}
   (e.tr=e.tr||[]).unshift([e.x,e.y]);if(e.tr.length>46)e.tr.pop()}},
 paddle:{boss:1,foe:false,big:0,hp:1,init(e){e.r=0},upd(e){const o=e.own;e.r=22;const a=o.a+PI*.75;e.x=o.wx+cos(a)*112;e.y=o.wy+sin(a)*88},hooked(e){const o=e.own;o.stop=3.6;Snd.fx('clang');quake(8);float(o.wx,o.wy-80,'The wheel jams!')},hit(e,d,k){return false}},
 // 8. a moth swarm wearing a quilt over a sliding floor
 quilt:{boss:1,big:44,oy:20,fly:1,hp:34,dmg:4,name:'The Quilt',init(e){e.co=4},hit(e,d,k){if(e.co>0){if(k==='ember'||k==='fire'){e.co--;e.hurt=.3;puff(e.x,e.y-20,'#ff9a4a',24,200);Snd.fx('ember');if(!e.co){Snd.fx('roar');float(e.x,e.y-100,'The swarm is bare!')}return true}Snd.fx('hit',.4);return true}if(k==='bell'||k==='hook')return true;return k==='ember'?d*1.5:d},
  upd(e,dt){if(!e.ct||e.ct<0){e.ct=rnd(2.6,4);R.conv=pick(['<','>','A','V']);R.dirty=true}e.ct-=dt;e.a=(e.a||0)+dt*.8;const x=tc(9.5)+cos(e.a)*260,y=tc(4.6)+sin(e.a*1.7)*120;e.x=lerp(e.x,x,dt*1.6);e.y=lerp(e.y,y,dt*1.6);if(e.tm>1.9){e.tm=0;orbs(e,HB(e)<.5?6:4,190,{k:'dust',sp:e.co?.3:TAU/6})}
   for(const q of[[1,5],[18,5]])if(P.x<T*1.6||P.x>W-T*1.6)hurt(3,W/2,P.y)}},
 // 9. an impostor whose heads come loose
 under:{boss:1,big:14,oy:20,hp:36,dmg:4,name:'The Understudy',init(e){e.n=0},hit(e,d,k){if(k==='bell'||k==='hook')return true;return d},
  upd(e,dt){e.a=(e.a||0)+dt;const v=70+e.n*22;walkFree(e,e.a*1.3+sin(e.a*2),v,dt);const w=floor((1-HB(e))*3.4);if(w>e.n&&e.n<3){e.n++;addFoe('head',e.x,e.y-40,{add:1,a:rnd(TAU)});Snd.fx('roar');float(e.x,e.y-100,'A head comes loose!')}if(e.tm>1.8-e.n*.25){e.tm=0;orbs(e,3,230,{k:'mask',up:44})}}},
 head:{foe:false,inv:1,fly:1,upd(e,dt){e.x+=cos(e.a)*130*dt;e.y+=sin(e.a)*130*dt;if(e.x<70||e.x>W-70)e.a=PI-e.a;if(e.y<70||e.y>RH*T-60)e.a=-e.a;e.x=clamp(e.x,70,W-70);e.y=clamp(e.y,70,RH*T-60);if(e.tm>2.6){e.tm=0;orbs(e,1,210,{k:'mask',up:0})}hazard(e,20,3)}},
 // 10. frozen monarch: melt, then three pieces
 king:{boss:1,big:30,oy:20,hp:30,dmg:4,name:'The Preserved King',init(e){e.iceb=5;e.x=tc(9.5)},hit(e,d,k){if(e.split)return false;if(k==='ember'||k==='fire'){e.iceb--;e.hurt=.3;Snd.fx('ember');puff(e.x,e.y-20,'#bfeaff',20,180);if(e.iceb<=0){e.split=1;e.r=0;Snd.fx('roar');quake(14);e.s=[0,1,2].map(i=>addFoe('piece',e.x+(i-1)*50,e.y,{add:1,hp:10,mhp:10,a:rnd(TAU)}))}return true}if(k==='bell'||k==='hook')return true;Snd.fx('clang',1.3);return true},
  upd(e,dt){e.hp=e.split?e.s.reduce((a,s)=>a+(s.dead?0:max(0,s.hp)),0):30;e.calm=e.split;if((e.ic=(e.ic||0)+dt)>(e.split?1:1.5)){e.ic=0;addFoe('icicle',clamp(P.x+rnd(-70,70),T*1.5,W-T*1.5),clamp(P.y+rnd(-50,50),T*1.5,RH*T-T*1.5),{add:1})}if(e.split&&e.s.every(s=>s.dead))bossDown(e)}},
 piece:{boss:1,big:8,oy:8,hp:10,dmg:4,fly:1,hit(e,d,k){if(k==='bell'||k==='hook')return true;return k==='ember'?6:d},upd(e,dt){e.x+=cos(e.a)*120*dt;e.y+=sin(e.a)*120*dt;if(e.x<80||e.x>W-80)e.a=PI-e.a;if(e.y<80||e.y>RH*T-70)e.a=-e.a;e.x=clamp(e.x,80,W-80);e.y=clamp(e.y,80,RH*T-70);if(e.tm>2.4){e.tm=0;e.a=toP(e)}}},
 icicle:{foe:false,inv:1,init(e){e.tm=0},upd(e){if(e.tm>.9){if(hypot(e.x-P.x,e.y-P.y)<34)hurt(4,e.x,e.y-20);puff(e.x,e.y,'#d9f3ff',10);Snd.fx('hit',1.6);e.dead=true}}},
 // 11. drain faces sing in order; answer in the same order
 gutter:{boss:1,big:34,oy:6,hp:4,dmg:4,name:'The Gutter Choir',init(e){e.x=tc(9.5);e.y=tc(1.7);e.s=[[4,3],[6.5,5],[9.5,6.2],[12.5,5],[15,3]].map((p,i)=>addFoe('spout',tc(p[0]),tc(p[1]),{add:1,own:e,k:i}));e.rd=0;this.sing(e)},sing(e){e.q=[];const n=3+min(1,e.rd);let l=-1;while(e.q.length<n){const k=floor(rnd(5));if(k!==l){e.q.push(k);l=k}}e.p=0;e.st=0;e.tm=-.5;e.si=-1},
  hit(e,d,k){if(e.st!==2||k==='bell'||k==='hook')return k==='bell'||k==='hook'||(Snd.fx('clang',.6),true);if(e.took)return true;e.took=(e.took||0)+1;e.hurt=.4;e.hp--;Snd.fx('hit');quake(8);if(e.hp<=0){bossDown(e);return true}e.rd++;e.x=tc(9.5);e.y=tc(1.7);e.took=0;this.sing(e);return true},
  note(e,i){if(e.st!==1)return;if(e.q[e.p]===i){e.p++;Snd.note([0,2,3,4,6][i]);if(e.p>=e.q.length){e.st=2;e.tm=0;e.lx=null;Snd.fx('roar');float(e.x,e.y+60,'It lunges!')}}else{Snd.fx('bad');float(e.s[i].x,e.s[i].y-50,'Wrong order','#ff9a8a');hurt(3,e.s[i].x,e.s[i].y);e.p=0;e.st=0;e.tm=-.6;e.si=-1}},
  upd(e,dt){e.calm=e.st!==2||e.tm<.6;if(e.st===0){const i=floor(e.tm/.62);if(e.tm>0&&i!==e.si&&i<e.q.length){e.si=i;const s=e.s[e.q[i]];s.lit=.5;Snd.note([0,2,3,4,6][e.q[i]]);ripple(s.x,s.y,120,'#ffd66b')}if(i>=e.q.length){e.st=1;e.tm=0}}
   else if(e.st===1){if(e.tm>9){e.st=0;e.tm=-.5;e.p=0;e.si=-1}if((e.sh=(e.sh||0)+dt)>1.8){e.sh=0;orbs(e,2,200,{k:'drip',up:-20,sp:.5})}}
   else{if(!e.lx)e.lx=[clamp(P.x,T*3,W-T*3),clamp(P.y-20,T*3,RH*T-T*2)];if(e.tm>.6){e.x=lerp(e.x,e.lx[0],dt*5);e.y=lerp(e.y,e.lx[1],dt*5)}if(e.tm>4){e.x=tc(9.5);e.y=tc(1.7);this.sing(e)}}}},
 spout:{boss:1,ghost:1,foe:false,big:6,hp:1,init(e){R.occ[e.ty*RW+e.tx]=1},upd(e,dt){e.lit=max(0,(e.lit||0)-dt);e.cd=max(0,(e.cd||0)-dt)},hit(e,d,k){if(!'fork mallet bolt frost ember'.includes(k)||e.cd>0)return false;e.cd=.45;e.lit=.3;FOES.gutter.note(e.own,e.k);return true}},
 // 12. three mouths: hot, cold and the bellows
 kiln:{boss:1,big:36,oy:16,hp:44,dmg:5,name:'The Three-Throated Kiln',init(e){e.x=tc(9.5);e.y=tc(2.6);e.hot=addFoe('throat',tc(4.5),tc(2.5),{add:1,own:e,w:'hot'});e.cold=addFoe('throat',tc(14.5),tc(2.5),{add:1,own:e,w:'cold'})},hit(e,d,k){if(k==='bell'||k==='hook')return true;if(!e.hot.dead||!e.cold.dead){Snd.fx('clang',.5);return true}return d},
  upd(e,dt){const free=e.hot.dead&&e.cold.dead;if(free){e.a=(e.a||0)+dt;e.x=lerp(e.x,tc(9.5)+sin(e.a)*240,dt*2);e.y=lerp(e.y,tc(3.6)+sin(e.a*1.7)*60,dt*2);if(e.tm>1.7){e.tm=0;const w=rnd()<.5;orbs(e,HB(e)<.5?7:5,210,{k:w?'cog':'orb',sp:.32})}if(floor(R.t/5)%2)R.wind=[0,-70];else R.wind=null}else R.wind=null}},
 throat:{boss:1,big:16,oy:10,hp:4,dmg:5,hit(e,d,k){const ok=e.w==='hot'?k==='frost':k==='ember';if(!ok){if(k!=='bell'&&k!=='hook')Snd.fx('clang',.7);return true}e.hp--;e.hurt=.35;Snd.fx(k);puff(e.x,e.y,e.w==='hot'?'#bfeaff':'#ff9a4a',22,200);if(e.hp<=0){e.dead=true;Snd.fx('roar');quake(12)}return true},
  init(e){e.x0=e.x;e.y0=e.y;e.tm=e.w==='hot'?0:1.1},upd(e,dt){e.x=e.x0+sin(R.t*1.1+(e.w==='hot'?0:2))*60;e.y=e.y0+cos(R.t*.9)*26;if(e.tm>2.2){e.tm=0;const a=toP(e);orbs(e,3,220,{k:e.w==='hot'?'fire':'icy',sp:.24,r:12})}}},
 // 14. what lived inside him
 quiet:{boss:1,big:22,oy:30,hp:60,dmg:5,name:'The Long Quiet',init(e){e.fz=1},hit(e,d,k){if(k==='bell'||k==='hook')return true;if(e.fz===4){if(e.froz>0&&k==='bolt'){e.froz=0;e.hits=(e.hits||0)+1;Snd.note(7);quake(12);e.hp=max(0,e.hp-6);puff(e.x,e.y-30,'#ffe9a8',30,260);if(e.hp<=0)bossDown(e);else{e.tm=0;STORY.bellsReset()}return true}Snd.fx('clang',.5);return true}if(e.fly2)return false;const n=min(d,5);return n},
  upd(e,dt){const h=HB(e);if(e.fz===1&&h<.75){e.fz=2;e.tm=0;R.quiet=1;Snd.fx('roar')}if(e.fz===2&&h<.5){e.fz=3;e.tm=0;R.quiet=2;Snd.fx('roar');quake(16);dropRing(1)}if(e.fz===3&&h<=.32){e.fz=4;e.tm=0;R.quiet=3;Snd.fx('boom');quake(20);Snd.play('quiet');for(const l of R.ents)if(l.t==='lamp')l.lit=false;STORY.quiet4()}
   if(e.fz===1){walkFree(e,toP(e),52,dt);e.ca=(e.ca||0)+dt*5;e.cr=60+max(0,sin(e.tm*1.2))*120;const x=e.x+cos(e.ca)*e.cr,y=e.y-20+sin(e.ca)*e.cr*.75;e.cx=x;e.cy=y;if(hypot(x-P.x,y-P.y)<30)hurt(5,x,y)}
   else if(e.fz===2){e.cx=null;const c=[tc(9.5),tc(5)];e.a=(e.a||0)+dt*1.5;e.x=lerp(e.x,c[0]+cos(e.a)*250,dt*2.4);e.y=lerp(e.y,c[1]+sin(e.a)*140,dt*2.4);if(e.tm>1.3){e.tm=0;orbs(e,5,180,{k:'fire',sp:.42})}}
   else if(e.fz===3){const p=e.tm%3;if(p<1.6){walkFree(e,toP(e),74,dt);e.z=0}else if(p<2.3){e.z=sin((p-1.6)/.7*PI)*110;e.up=1}else if(e.up){e.up=0;e.z=0;quake(16);Snd.fx('boom');noise(e.x,e.y,400);orbs(e,10,220,{k:'orb',sp:TAU/10,up:0})}}
   else{e.z=0;e.froz=max(0,(e.froz||0)-dt);if(e.froz<=0&&!R.wait){walkFree(e,toP(e),40,dt);if(e.tm>2.4){e.tm=0;orbs(e,4,170,{k:'orb',sp:.5})}}}}},
 bell7:{foe:false,ghost:1,boss:1,big:4,init(e){},hit(e,d,k){if(!'fork mallet bolt'.includes(k)||e.on||e.cd>0)return false;e.cd=.4;STORY.bell7(e);return true},upd(e,dt){e.cd=max(0,(e.cd||0)-dt)}},
});
function dropRing(){for(let b=1;b<RH-1;b++)for(let a=1;a<RW-1;a++)if(a<3||a>16||b<2||b>8){const c=R.occ[b*RW+a];if(!c)setTile(a,b,'_',false)}P.x=clamp(P.x,T*3.5,W-T*3.5);P.y=clamp(P.y,T*2.6,RH*T-T*2.6)}
function walkFree(e,a,v,dt){e.x=clamp(e.x+cos(a)*v*dt,T*1.8,W-T*1.8);e.y=clamp(e.y+sin(a)*v*dt,T*2,RH*T-T*1.5);e.w=(e.w||0)+dt*7}
FOES.choir3=Object.assign({},FOES.choir,{n:3,name:'The Choir, again'});FOES.plough2=Object.assign({},FOES.plough,{name:'The Plough Twins, again'});FOES.cock2=Object.assign({},FOES.cock,{name:'The Weathercock, again'});
// 13. Vane with two echoes: only the real one makes footsteps
FOES.vane2=Object.assign({},FOES.vane,{name:'Vane and his echoes',init(e){FOES.vane.init(e);e.ec=[1,2].map(i=>addFoe('echo',e.x,e.y,{add:1,own:e,k:i}))},
 upd(e,dt){FOES.vane.upd.call(FOES.vane,e,dt);if(e.gone&&e.ec){e.mixed=0}if(!e.gone&&!e.mixed){e.mixed=1;const c=e.sp.slice().sort(()=>rnd()-.5);[e,...e.ec].forEach((o,i)=>{o.x=tc(c[i][0]);o.y=tc(c[i][1])})}
  if(!e.gone){e.x+=sin(e.tm*4)*50*dt;if(floor(e.tm*3)!==floor((e.tm-dt)*3)){ripple(e.x,e.y+6,60,'#ffd66b');Snd.fx('step');puff(e.x,e.y+8,'#cbbfe0',2,30)}}for(const o of e.ec){o.gone=e.gone;o.dir=dirOf(P.x-o.x,P.y-o.y);if(!e.gone){o.x+=sin(e.tm*4)*50*dt;if(e.shot&&!o.shot){shot(o.x,o.y-20,cos(toP(o))*230,sin(toP(o))*230,{foe:1,k:'split',dmg:3,lv:3,r:9})}o.shot=e.shot}}}});
FOES.echo={foe:false,ghost:1,boss:1,hit(){return false}};
