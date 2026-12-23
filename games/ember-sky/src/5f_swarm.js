// ---------- swarms ----------
// They arrive as one cloud. Hit them hard enough and the whole swarm breaks, the ones nearest the damage first, and pulls back out of
// your fire. They gather on a side you have not been shooting at, then come back together: some at you, the rest at what you are guarding.
const SWK={dart:'air',wraith:'air',hjet:'air',needle:'ndl',skimmer:'hov',lancer:'hov',mantis:'hov',hheli:'hov',crawler:'gnd',husk:'inf',brute:'inf'};
// see: how close they must be to count as under fire. back: how far they fall back. out, reg: longest time to leave and to gather. hit: where the swarm opens up into an attack
const SWP={air:{see:640,back:520,out:4.6,reg:4,hit:310,rad:40},ndl:{see:460,back:400,out:3.6,reg:3,hit:200,rad:24},hov:{see:400,back:190,out:6.5,reg:3,rad:44},gnd:{see:270,back:105,out:7,reg:2.2,rad:26},inf:{see:210,back:58,out:6.5,reg:2,rad:14}};
const Swarm={L:[],heat:{},cool:{},t:0,n:0,
 reset(){this.L=[];this.heat={};this.cool={};this.t=0;this.said=0;this.n=0},
 // every hit is felt by the rest of the swarm, and a loss more than a hit
 hit(e,d){const k=SWK[e.k];if(!k||e.sw)return;this.heat[k]=(this.heat[k]||0)+min(1,d/e.mhp)+(e.hp<=0?.5:0);(this.at||(this.at={}))[k]=e.p.clone()},
 free(e){e.sw=null;e.swT=null;e.d=ED[e.k];e.lz=0;if(SWK[e.k]==='air'||SWK[e.k]==='ndl')e.st=0;e.ct=0},
 // a place to gather: away from you, on a side where few of them have died, out of sight if there is one, and on dry open ground for walkers
 rally(c,k){const S=SWP[k],p=G.pl.p,a0=atan2(c.x-p.x,c.z-p.z),R0=hypot(c.x-p.x,c.z-p.z),air=k==='air'||k==='ndl';let b=null,bs=1e9;for(let i=0;i<16;i++){const a=a0+(random()-.5)*(air?3.6:1.9),R=air?S.back*(.9+random()*.3):R0+S.back*(.6+random()*.6),x=clamp(p.x+sin(a)*R,-1360,1360),z=clamp(p.z+cos(a)*R,-1360,1360),h=World.H(x,z);let s=Mind.loss[Mind.sec(x-p.x,z-p.z)]*22+random()*40+hypot(x-c.x,z-c.z)*(air?.04:.35);if(!air){if(World.wl&&World.wlAt(x,z)>-1e5)s+=k==='hov'?20:900;if(World.town&&WV.near(x,z,9,()=>1))s+=70;if(sees(p.x,p.y+4,p.z,x,h+3,z))s+=90}if(s<bs){bs=s;b=v3(x,h+(air?70+random()*60:0),z)}}return b},
 // start a swarm: 'out' to pull back, 'in' to arrive together
 make(k,m,ph,c){const S=SWP[k],s={k,m,ph,back:ph==='out',t:0,R:ph==='out'?this.rally(c,k):c.clone(),L:c.clone(),sp:random()*TAU};m.forEach((e,i)=>{e.sw=s;e.swi=i;e.swd=ph==='out'?min(.9,e.p.distanceTo(c)/170):0;const a=i*2.4,y=1-2*(i+.5)/m.length,q=sqrt(1-y*y);e.swo=v3(cos(a)*q,y*.55,sin(a)*q).multiplyScalar(S.rad*(m.length>4?1:.7));if(k==='gnd'||k==='inf')this.walk(e,s,2.1,ph==='out')});this.L.push(s);if(ph==='out')this.n++;return s},
 // walkers keep their own way of walking and are simply given somewhere else to be
 walk(e,s,f,go){e.d=Object.create(ED[e.k],{spd:{value:ED[e.k].spd*f},range:{value:go?0:ED[e.k].range}});e.swT=go?{p:v3(s.R.x+e.swo.x,0,s.R.z+e.swo.z),r:e.k==='crawler'?-22:-1,d:{},dead:false,safe:false}:null;e.cv=null;e.ct=go?20:0},
 step(dt){for(const k in this.heat)this.heat[k]=max(0,this.heat[k]-dt*.2);
  if(Mind.few>9||G.mode!=='play'&&G.mode!=='x'){for(const s of this.L)for(const e of s.m)if(!e.dead)this.free(e);this.L=[];return}
  this.t-=dt;if(this.t<=0){this.t=.2;const by={};for(const e of G.ents){const k=SWK[e.k];if(k&&e.team===1&&!e.dead&&!e.sw&&!e.fxa)(by[k]||(by[k]=[])).push(e)}
   for(const k in by){const S=SWP[k],p=G.pl.p;
    // near misses count too
    let nm=0;for(const q of G.shots)if(q.team===0&&nm<4)for(const e of by[k])if(q.p.distanceTo(e.p)<20){nm++;break}if(nm)this.heat[k]=(this.heat[k]||0)+nm*.018;
    const near=by[k].filter(e=>e.p.distanceTo(p)<S.see&&e.st!==(e.k==='lancer'?2:-1));
    if(near.length>1&&(this.heat[k]||0)>.55+.12*min(8,near.length)&&!(this.cool[k]>G.t)){const c=v3(...mid(near));this.make(k,near,'out',c);const at=this.at&&this.at[k];if(at)for(const e of near)e.swd=min(.9,e.p.distanceTo(at)/170);this.heat[k]=0;this.cool[k]=1e9;Snd.fx('warp',Fx.near(c)*.35);this.tell(['They are breaking off.','They are pulling back. Watch where they go.','That scattered them.'],0);continue}
    // a fresh wave that is still far out joins up on the way in
    if(k==='air'){const far=by[k].filter(e=>!e.sw1&&e.p.distanceTo(p)>560);if(far.length>2){const a=far[0],m=far.filter(e=>e.p.distanceTo(a.p)<420);for(const e of m)e.sw1=1;if(m.length>2&&random()<.65)this.make(k,m,'in',v3(...mid(m)))}}}}
  for(const s of this.L){s.t+=dt;s.sp+=dt*(s.ph==='reg'?1.5:.8);s.m=s.m.filter(e=>!e.dead&&e.sw===s);const S=SWP[s.k],n=s.m.length,p=G.pl.p,air=s.k==='air'||s.k==='ndl';if(!n){s.x=1;if(this.cool[s.k]>1e8)this.cool[s.k]=G.t+4;continue}
   if(s.ph==='out'){let k=0;for(const e of s.m)if(air?e.p.distanceTo(p)>S.back*.72:hypot(e.p.x-s.R.x,e.p.z-s.R.z)<S.rad+22)k++;if(s.t>1.2&&k>=n*.7||s.t>S.out){s.ph='reg';s.t=0}}
   else if(s.ph==='reg'){let k=0;for(const e of s.m)if(hypot(e.p.x-s.R.x,e.p.z-s.R.z)<S.rad+(air?75:24))k++;if(s.t>1&&k>=n*.7||s.t>S.reg){s.ph='in';s.t=0;s.L.copy(s.R);this.share(s);this.tell(n>3?['The swarm is coming back.','Here they come again, all of them.','They have regrouped. Stand by.']:['They are coming back.','Second pass. Watch the other side.'],1)}}
   else if(air){const g=s.g&&!s.g.dead?s.g.p:p,q=TMP3.set(g.x,World.H(clamp(g.x,-1490,1490),clamp(g.z,-1490,1490))+46,g.z),D=s.L.distanceTo(q),v=ED[s.m[0].k].spd*1.2;s.L.addScaledVector(q.sub(s.L).normalize(),min(D,v*dt));if(D<S.hit||s.t>16){this.loose(s)}}
   else{if(s.t>7)this.loose(s)}}
  this.L=this.L.filter(s=>!s.x)},
 // who goes for you and who goes for the base
 share(s){const base=!G.alien&&G.ph&&G.ph.site&&G.ents.some(q=>q.d.bld&&!q.dead&&q.site===G.ph.site);s.g=null;s.m.forEach((e,i)=>{e.tg=null;e.ag=0;if(e.aim==='convoy'){if(i%2)e.ag=G.t+9}else if(e.aim!=='acar'&&base)e.aim=i%2?'base':'pl';if(s.k==='gnd'||s.k==='inf')this.walk(e,s,1.55,false);if(s.k==='hov'){e.st=0;e.cd=.4+random()*.5;e.pt=null}});if(base&&G.focus&&!G.focus.dead&&random()<.5)s.g=G.focus},
 // the cloud opens and every one of them attacks at the same moment
 loose(s){for(const e of s.m){this.free(e);if(e.k!=='needle')e.bait=G.t+3.5;e.cd=min(e.cd,random()*.35)}s.x=1;this.cool[s.k]=G.t+(s.back?[13,10,8][OPT().diff]:2.5)},
 tell(L,w){if(G.mode!=='play'||G.alert&&G.alert.l>.5||this.said>G.t)return;this.said=G.t+(w?9:3);say(L[floor(random()*L.length)],2)},
 // moves one member. False means it is left to its own judgement
 move(e,dt){const s=e.sw;if(!s)return false;const S=SWP[s.k],p=G.pl.p,sp=ED[e.k].spd*(e.fast||1);if(s.ph==='out'&&s.t<e.swd)return false;e.cd-=dt;
  if(s.k==='air'||s.k==='ndl'){const T=TMP3,o=e.swo,c=cos(s.sp),q=sin(s.sp);let v=1.2;
   if(s.ph==='out'){if(e.swa===undefined||e.sws!==s){e.sws=s;e.swa=atan2(e.p.x-p.x,e.p.z-p.z)*0+atan2(s.R.x-p.x,s.R.z-p.z)+(e.swi/(s.m.length||1)-.5)*1.5+(random()-.5)*.3}const D=S.back*1.25;T.set(clamp(p.x+sin(e.swa)*D,-1390,1390),0,clamp(p.z+cos(e.swa)*D,-1390,1390));T.y=World.H(T.x,T.z)+(e.swi%2?28:135);v=1.36;
    // weaving hard while you can still reach them
    const w=sin(e.t*5.2+e.swi*2)*(e.p.distanceTo(p)<430?26:8);e.p.x+=cos(e.yaw)*w*dt;e.p.z-=sin(e.yaw)*w*dt;e.roll+=w*dt*.12}
   else{const C=s.ph==='reg'?s.R:s.L;T.set(C.x+o.x*c-o.z*q,C.y+o.y,C.z+o.x*q+o.z*c);T.y=max(T.y,World.H(clamp(T.x,-1490,1490),clamp(T.z,-1490,1490))+22);const D=e.p.distanceTo(T);v=s.ph==='reg'?1:clamp(.95+D/160,.95,1.55);if(s.ph==='in'&&D<26){T.addScaledVector(TMP.subVectors(s.g&&!s.g.dead?s.g.p:p,s.L).normalize(),70)}}
   steer(e,T,sp*v,s.ph==='out'?2.3:2,dt);const g=World.H(e.p.x,e.p.z)+7;if(e.p.y<g)e.p.y=g;return true}
  if(s.k==='hov'){if(s.ph==='in'){const D=e.p.distanceTo(p),tg=target(e),q=tg.p;if(hypot(q.x-e.p.x,q.z-e.p.z)<(e.k==='skimmer'?125:210)){this.free(e);return false}this.glide(e,q.x+e.swo.x,q.z+e.swo.z,sp*1.75,dt,q);return true}
   const o=e.swo;this.glide(e,s.R.x+o.x,s.R.z+o.z,sp*(s.ph==='out'?2:1),dt,p);
   // they keep you busy while they go
   if(e.cd<=0&&e.d.range&&e.p.distanceTo(p)<e.d.range){e.b=(e.b||0)+1;e.cd=e.b%3?.24:2.4+random();bolt(e,tpos(G.pl,TMP3),G.pl,.07,1.3)}return true}
  return false},
 glide(e,x,z,v,dt,f){const h=World.H(e.p.x+e.v.x*.6,e.p.z+e.v.z*.6),up={skimmer:2.6,lancer:26,mantis:12,hheli:30}[e.k];glide(e,x,max(World.H(e.p.x,e.p.z),h)+up,z,v,dt,f.x,f.z,2.4);if(e.k==='skimmer'){e.p.y+=(World.H(e.p.x,e.p.z)+2.6-e.p.y)*min(1,dt*6);if(random()<dt*12&&Gfx.cam.position.distanceTo(e.p)<400)Fx.dust(e.p,.6,World.T.dust)}if(e.k==='hheli')for(const[n,a,w]of[['rotor','y',38],['trotor','x',50]]){const m=e.m.getObjectByName(n);if(m)m.rotation[a]+=dt*w}if(e.k==='lancer'){e.st=0;e.ad=null;e.roll+=dt*1.5}}};
for(const k of['dart','needle','skimmer','lancer','mantis','hheli']){const f=AI[k];AI[k]=(e,dt)=>{if(!Swarm.move(e,dt))f(e,dt)}}
