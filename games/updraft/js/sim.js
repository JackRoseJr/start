// The match itself: movement, ball flight, rules and computer players. Knows nothing about graphics.
const {hypot,min,max,abs,sin,cos,atan2,sqrt,PI,random,exp}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,G=11.5,BG=9.81;
export const HX=11.75,RIM=3.05,VENTS=[[-6,-3.6],[-6,3.6],[6,-3.6],[6,3.6],[0,0]];
const gauss=()=>(random()+random()+random()-1.5)*1.15,ang=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a};
export const DIFF=[
  {n:'Easy',react:.42,steal:.14,check:.03,block:.28,err:.15,turbo:.45,iq:.35,adapt:0,bite:.75},
  {n:'Medium',react:.28,steal:.3,check:.07,block:.46,err:.095,turbo:.7,iq:.65,adapt:.45,bite:.5},
  {n:'Hard',react:.2,steal:.44,check:.11,block:.6,err:.07,turbo:.85,iq:.82,adapt:.75,bite:.34},
  {n:'Legend',react:.06,steal:.66,check:.15,block:.92,err:.015,turbo:1,iq:1,adapt:1,bite:.08}];
const EVEN={three:1,drive:1,lob:1,vent:1,pass:1,steal:1,check:1,press:1};
export const PLAYS=['iso','screen','lob','vent','kick'];

export class Sim{
  constructor(crews,{len=90,diff=1,rounds=4,diffs}={}){
    this.crews=crews;this.len=len;this.rounds=rounds;this.DT=(diffs||[diff,diff]).map(d=>DIFF[d]);this.diff=diff;this.sty=crews.map(c=>({...EVEN,...c.sty}));
    this.book=[0,1].map(()=>({three:0,mid:0,rim:0,vent:0,lob:0,fake:0,side:0}));this.told=['',''];this.mem=[0,1].map(()=>Object.fromEntries(PLAYS.map(k=>[k,{n:2,v:2.2}])));this.run=null;this.log={};this.score=[0,0];this.lift=[0,0];this.tail=[0,0];this.round=1;this.clock=len;this.t=0;this.ev=[];this.over=false;
    this.p=[];for(let t=0;t<2;t++)for(let i=0;i<2;i++){const c=crews[t].players[i];
      this.p.push({id:t*2+i,team:t,i,c,st:c.st,x:0,z:0,y:0,vx:0,vz:0,vy:0,th:0,s:'move',t:0,turbo:1,cd:0,inv:0,ai:{t:0,lane:0,spot:0,lx:0,lz:0,lvx:0,lvz:0,bit:0,sp:0,hold:0,re:0},box:{pts:0,fgm:0,fga:0,dunk:0,stl:0,blk:0,ast:0,reb:0}})}
    this.ball={x:0,y:1,z:0,vx:0,vy:0,vz:0,s:'loose',h:null,spin:0};
    this.vent=VENTS.map(([x,z],i)=>({x,z,r:i===4?1.15:.95,ph:i===4?5:[0,5,2.5,7.5][i],on:false,warn:0}));
    this.control=[null,null];this.human=[false,false];this.startRound();
  }
  e(k,o={}){this.ev.push({k,...o})}
  hoop(t){return t?-HX:HX}
  mate(p){return this.p[p.id^1]} foes(p){return p.team?[this.p[0],this.p[1]]:[this.p[2],this.p[3]]}
  dh(p){return hypot(this.hoop(p.team)-p.x,p.z)}
  startRound(){
    const s=[[-1.7,.1],[-6,2.6],[1.7,-.1],[6,-2.6]];
    this.p.forEach((p,i)=>{Object.assign(p,{x:s[i][0],z:s[i][1],y:0,vx:0,vz:0,vy:0,s:'move',t:0,turbo:1,inv:0,cd:0});p.th=p.team?-PI/2:PI/2});
    Object.assign(this.ball,{x:0,z:0,y:.14,vx:0,vy:0,vz:0,s:'tip',h:null});this.phase='tip';this.pt=0;this.shot=14;this.dead=null;this.live=null;this.lastPass=null;this.poss=-1;
    this.control=[this.human[0]?this.p[0]:null,this.human[1]?this.p[2]:null];this.run=null;this.p.forEach(p=>{p.ai.lx=p.x;p.ai.lz=p.z});this.e('round',{n:this.round});
  }
  give(p,how){const b=this.ball,was=this.poss;b.s='held';b.h=p;b.dr=0;this.poss=p.team;this.live=null;
    if(was!==p.team||how==='inb'){if(was!==p.team&&was>=0)this.settle(was,0);this.run=null;if(how!=='inb')this.call(p,how);this.shot=14;this.p.forEach(q=>{q.ai.t=random()*.2;q.ai.lane=random()*2-1;q.ai.hold=0})}
    if(this.human[p.team])this.control[p.team]=p;if(was!==p.team&&this.human[1-p.team])this.nearest(1-p.team);p.got=this.t;p.catchT=this.t;this.e('catch',{p,how})}
  nearest(t){const b=this.ball,a=this.p[t*2],c=this.p[t*2+1],d=q=>hypot(q.x-b.x,q.z-b.z)+(q.s==='down'?4:0);this.control[t]=d(a)<=d(c)?a:c}
  swap(t){if(this.ball.h!==this.control[t])this.control[t]=this.mate(this.control[t]);this.e('swap',{p:this.control[t]})}
  addLift(t,n){if(this.tail[t]>0)return;this.lift[t]=min(100,this.lift[t]+n*.62);if(this.lift[t]>=100){this.lift[t]=0;this.tail[t]=12;this.e('tail',{team:t})}}
  loose(vx,vy,vz,from){const b=this.ball;b.s='loose';b.h=null;b.vx=vx;b.vy=vy;b.vz=vz;b.from=from;b.ft=this.t;b.val=0;if(this.human[0])this.nearest(0);if(this.human[1])this.nearest(1)}
  ventAt(p){return this.vent.find(v=>(v.on||this.tail[p.team]>0)&&hypot(p.x-v.x,p.z-v.z)<v.r+.15)}

  step(dt,inp){
    this.t+=dt;const b=this.ball;
    for(let t=0;t<2;t++){if(this.tail[t]>0){this.tail[t]-=dt;if(this.tail[t]<=0){this.tail[t]=0;this.e('tailend',{team:t})}}}
    this.vent.forEach(v=>{const c=(this.t+v.ph)%10,on=c<2.8;if(on&&!v.on)this.e('vent',{v});v.on=on;v.warn=c>9?1:0});
    if(this.phase==='tip'){this.pt+=dt;if(this.pt>1.1&&b.s==='tip'){b.s='loose';b.vy=9.6;b.vx=gauss()*.35;b.vz=gauss()*.35;b.from=null;b.ft=this.t;b.tip=1;this.e('horn')}if(b.s==='held')this.phase='live'}
    if(this.phase==='end'){this.pt+=dt;if(this.pt>(this.round===2?4.6:3.2)&&!this.over){this.round++;this.clock=this.len;this.startRound()}}
    if(this.phase==='live'){
      if(!this.dead)this.clock-=dt;if(!this.dead&&b.s!=='loose')this.shot-=dt;
      if(this.clock<=0){this.clock=0;const air=b.s==='shot'||(b.h&&(b.h.s==='dunk'||b.h.s==='shoot'));if(!air||this.dead){this.endRound()}}
      else if(this.shot<=0&&b.s==='held'&&b.h.s==='move'){const p=b.h;this.e('violation');b.x=p.x;b.z=p.z;b.y=.6;this.loose(0,1,0,p);this.dead={team:1-p.team,t:0};this.poss=-1;this.shot=14}
    }
    const out=[];this.p.forEach((p,i)=>{let q=null;const u=this.control[p.team]===p?inp[p.team]:null;if(u&&!(this.dead&&this.dead.team===p.team&&b.s!=='held'&&false))q=u;out[i]=q||this.think(p,dt)});
    if(this.phase==='tip'&&this.pt<1.1)out.forEach((q,i)=>{if(this.p[i].i===0||1)Object.assign(q=out[i]={...q},{mx:0,mz:0,shootP:false,passP:false})});
    if(this.phase==='end')out.forEach((q,i)=>{out[i]={mx:0,mz:0}});
    this.p.forEach((p,i)=>this.act(p,out[i],dt));this.bump();this.fly(dt);
    if(this.dead){this.dead.t+=dt}
  }
  endRound(){const [a,b]=this.score;this.phase='end';this.pt=0;this.e('horn');if(this.round>=this.rounds&&a!==b){this.over=true;this.e('over',{win:a>b?0:1})}else this.e('roundend',{n:this.round})}

  /* ---- player actions ---- */
  act(p,u,dt){
    const b=this.ball,has=b.h===p,tail=this.tail[p.team]>0;p.t+=dt;p.cd=max(0,p.cd-dt);p.inv=max(0,p.inv-dt);p.u=u;
    const mag=min(1,hypot(u.mx||0,u.mz||0)),ground=p.y<=0&&p.s==='move',tu=!!u.turbo&&p.turbo>.02&&mag>.1&&p.s==='move';
    p.tu=tu;if(tail)p.turbo=min(1,p.turbo+dt);else if(tu)p.turbo=max(0,p.turbo-dt*.3);else p.turbo=min(1,p.turbo+dt*(mag>.1?.17:.3));
    if(p.s==='move'){
      let v=(5.2+p.st.speed*.14)*(tu||(tail&&u.turbo)?1.36:1)*(has?.95:1)*(tail?1.07:1);const k=1-exp(-dt*(tu?7:10));
      const n=mag>.05?1/hypot(u.mx,u.mz)*mag:0;p.vx+=((u.mx||0)*n*v-p.vx)*k;p.vz+=((u.mz||0)*n*v-p.vz)*k;
      let face=p.th;const sp=hypot(p.vx,p.vz),hx=this.hoop(p.team);
      if(sp>.6&&(has||tu||b.s==='loose'||b.h?.team===p.team))face=atan2(p.vx,p.vz);else if(has)face=atan2(hx-p.x,-p.z);else if(!tu)face=atan2(b.x-p.x,b.z-p.z);
      p.th+=ang(face-p.th)*(1-exp(-dt*13));
      if(has&&this.phase!=='end'){
        if(u.shootP&&this.t-p.got>.12)this.shootStart(p,u);
        else if(u.passP)this.pass(p,u);else if(u.jukeP&&p.cd<=0)this.juke(p,u)}
      else if(this.phase!=='end'){
        if(u.shootP)this.jump(p,u);else if(u.passP&&p.cd<=0){if(u.turbo&&p.turbo>.18)this.check(p);else this.steal(p)}}
    }else if(p.s==='shoot'){
      const f=atan2(this.hoop(p.team)-p.x,-p.z);p.th+=ang(f-p.th)*(1-exp(-dt*16));
      if(p.t<.11){p.vx*=exp(-dt*6);p.vz*=exp(-dt*6)}else{if(!p.up){p.up=1;p.vy=p.sky?7.6:4.75;if(p.sky)this.e('launch',{p})}
        p.apex=.11+(p.sky?7.6:4.75)/G;const e=p.t-p.apex;
        if(has&&((p.t>.22&&!u.shoot)||e>.2))this.release(p,e);p.vx*=exp(-dt*.9);p.vz*=exp(-dt*.9)}
      if(p.y<=0&&p.t>.3)this.set(p,'move')
    }else if(p.s==='juke'){p.vx=p.jx;p.vz=p.jz;p.th+=ang(atan2(p.jx,p.jz)-p.th)*(1-exp(-dt*6));if(p.t>.34)this.set(p,'move')
    }else if(p.s==='fake'){p.vx*=exp(-dt*9);p.vz*=exp(-dt*9);const f=atan2(this.hoop(p.team)-p.x,-p.z);p.th+=ang(f-p.th)*(1-exp(-dt*16));if(p.t>.36)this.set(p,'move')
    }else if(p.s==='stagger'){p.vx*=exp(-dt*4);p.vz*=exp(-dt*4);if(p.t>.55)this.set(p,'move')
    }else if(p.s==='jump'){if(p.y<=0&&p.t>.12)this.set(p,'land');else{p.vx+=((u.mx||0)*4-p.vx)*dt*1.6;p.vz+=((u.mz||0)*4-p.vz)*dt*1.6}
    }else if(p.s==='land'){p.vx*=exp(-dt*9);p.vz*=exp(-dt*9);if(p.t>.13)this.set(p,'move')
    }else if(p.s==='steal'){p.vx*=exp(-dt*5);p.vz*=exp(-dt*5);if(!p.hit&&p.t>.09){p.hit=1;this.trySteal(p)}if(p.t>.34)this.set(p,'move')
    }else if(p.s==='check'){p.vx*=exp(-dt*3.5);p.vz*=exp(-dt*3.5);if(!p.hit&&p.t>.1&&p.t<.3)this.tryCheck(p);if(p.t>.42)this.set(p,'move')
    }else if(p.s==='down'){p.vx*=exp(-dt*3.2);p.vz*=exp(-dt*3.2);if(p.t>1.35){this.set(p,'move');p.inv=2}
    }else if(p.s==='dunk'||p.s==='oop')this.dunkStep(p,dt);
    else if(p.s==='hang'){if(p.t>p.hangT){this.set(p,'jump');p.vy=0}}
    else if(p.s==='pass'){p.vx*=exp(-dt*5);p.vz*=exp(-dt*5);if(p.t>.24&&p.y<=0)this.set(p,'move')}
    if(p.s!=='dunk'&&p.s!=='hang'&&p.s!=='oop'){
      p.x+=p.vx*dt;p.z+=p.vz*dt;if(p.y>0||p.vy>0){p.vy-=G*dt;p.y=max(0,p.y+p.vy*dt);if(p.y===0)p.vy=0}
      p.x=clamp(p.x,-14.6,14.6);p.z=clamp(p.z,-7.7,7.7);
      for(const s of[-1,1]){const dx=p.x-s*14.85,dz=p.z,d=hypot(dx,dz);if(d<.95&&d>0){p.x+=dx/d*(.95-d);p.z+=dz/d*(.95-d)}}
    }
  }
  set(p,s){p.s=s;p.t=0;p.hit=0;p.up=0}
  // spin past a defender on the move, or show a fake from a standstill
  juke(p,u){const sp=hypot(p.vx,p.vz);p.cd=.8;
    if(sp<1.6){this.set(p,'fake');p.t0f=-1;this.note(p.team,'fake');this.e('fake',{p});return}
    if(p.turbo<.12&&this.tail[p.team]<=0){p.cd=.2;return}
    let nd=null,nq=2.4;for(const q of this.foes(p)){const d=hypot(q.x-p.x,q.z-p.z);if(d<nq&&q.s!=='down'){nq=d;nd=q}}
    const fx=p.vx/sp,fz=p.vz/sp;let sd=random()<.5?1:-1;if(nd){const c=fx*(nd.z-p.z)-fz*(nd.x-p.x);sd=c>0?-1:1}if(p.z*(fx*sd)>5.6)sd=-sd;
    p.jx=fx*5.4-fz*sd*3.9;p.jz=fz*5.4+fx*sd*3.9;p.jd=sd;this.set(p,'juke');p.turbo=max(0,p.turbo-.17);this.e('juke',{p});
    if(nd&&nq<1.75&&nd.s==='move'){const D=this.DT[nd.team],c=this.control[nd.team]===nd?.3:.2+D.bite*.6;if(random()<c+.03*(p.st.speed-nd.st.def)){this.set(nd,'stagger');nd.vx=-p.jx*.35;nd.vz=-p.jz*.35;this.e('shook',{p,on:nd})}}}
  jump(p,u){const v=this.ventAt(p);p.vy=v?8:4.75+p.st.def*.06+(u.turbo&&p.turbo>.15?.45:0);if(u.turbo)p.turbo=max(0,p.turbo-.1);p.y=.001;this.set(p,'jump');p.sky=!!v;if(v)this.e('launch',{p});else this.e('hop',{p})}
  dunkRange(p,turbo){return turbo?2.9+p.st.dunk*.19:1.5+p.st.dunk*.05}
  lane(p){const s=p.team?-1:1;return (HX-s*p.x)>-.35} // not behind the board
  shootStart(p,u){
    const d=this.dh(p),v=this.ventAt(p),tu=(u.turbo&&p.turbo>.06)||this.tail[p.team]>0;
    if(this.lane(p)&&((v&&d<9.2&&(tu||d<7.2))||d<this.dunkRange(p,tu)))return this.dunkStart(p,!!v);
    this.set(p,'shoot');p.sky=!!v;p.close=d<2.9;
  }
  dunkStart(p,sky,oop){
    const h=this.hoop(p.team),dx=p.x-h,dz=p.z,d=max(.01,hypot(dx,dz)),off=.46;let ux=dx/d,uz=dz/d;const s=p.team?1:-1;if(ux*s<.25){ux=.25*s;uz=Math.sign(uz||1)*sqrt(1-ux*ux)}
    this.set(p,oop?'oop':'dunk');p.sky=sky;this.note(p.team,sky?'vent':oop?'lob':'rim',p.z);Object.assign(p,{sx:p.x,sz:p.z,ex:h+ux*off,ez:uz*off,T:clamp(d/(sky?6.2:7.2),.52,1.02)+(sky?.42:.08),H:(sky?1.7:.45)+min(.5,d*.07),blk:0,yE:RIM+.16-2.47*p.c.h/1.97});
    const n=sky||oop?5:p.st.dunk>7?4:3;p.style=oop?(random()<.5?0:1):(random()*n)|0;p.turbo=max(0,p.turbo-.18);this.e(sky?'launch':'leap',{p,sky})
  }
  dunkStep(p,dt){
    const u=min(1,p.t/p.T),b=this.ball,e=u<.1?u*u*5+u*.5:u;p.x=p.sx+(p.ex-p.sx)*u;p.z=p.sz+(p.ez-p.sz)*u;p.y=p.yE*u+4*p.H*u*(1-u);p.th+=ang(atan2(this.hoop(p.team)-p.x+.001,-p.z)-p.th)*(1-exp(-dt*12));p.u01=u;
    if(p.s==='oop'){if(b.h===p){}else if(b.s!=='pass'&&u<.95){this.set(p,'jump');p.vy=1;p.vx=(p.ex-p.sx)/p.T;p.vz=(p.ez-p.sz)/p.T;return}}
    if(b.h===p&&u>.45&&u<.96)for(const q of this.foes(p))if(q.s==='jump'&&!(p.blk>>q.id&1)&&hypot(q.x-p.x,q.z-p.z)<1.15&&q.y>.35){p.blk|=1<<q.id;
      if(random()<(.3+.05*(q.st.def-p.st.dunk)+(this.tail[p.team]>0?-.15:0))*(p.sky&&!q.sky?.35+.75*this.habit(p.team,'vent'):1)){q.box.blk++;this.addLift(q.team,18);this.e('block',{p:q,on:p,big:1});b.x=p.x;b.z=p.z;b.y=p.y+2.4;const a=atan2(p.x-this.hoop(p.team),p.z)+gauss()*.6;this.loose(sin(a)*5,2.5,cos(a)*5,p);this.set(p,'jump');p.vy=0;p.vx=sin(a)*2;p.vz=cos(a)*2;return}}
    if(u>=1){const has=b.h===p;this.set(p,'hang');p.hangT=p.sky?.62:.4;p.vx=p.vz=0;if(has){const s=p.team?0:1;b.h=null;b.x=this.hoop(p.team);b.z=0;b.y=RIM-.05;b.vx=0;b.vz=0;b.vy=-6;b.s='loose';b.ft=this.t;b.from=p;p.box.fga++;this.basket(p,p.sky?3:2,p.alley?'oop':'dunk')}p.alley=0}
  }
  odds(p,d){return .88-.055*d-max(0,d-7.4)*.1+(p.st.range-5)*(d>4?.032:.012)}
  release(p,e){
    const b=this.ball,d=this.dh(p),h=this.hoop(p.team),ae=abs(e),_=0;let pr=this.odds(p,d);
    const g=ae<.045?2:ae<.1?1:0;pr+=g===2?.24:g?.06:-min(.4,(ae-.1)*1.6);if(p.sky)pr+=.08;if(this.tail[p.team]>0)pr+=.2;if(p.close)pr=max(pr,.62);
    let ct=0;for(const q of this.foes(p)){const D=hypot(q.x-p.x,q.z-p.z);if(D<1.9&&q.s!=='down')ct=max(ct,(1-D/2.1)*(q.y>.15?1:.5))}
    pr-=ct*.38*(p.sky?.4:1);if(this.score[1-p.team]-this.score[p.team]>7)pr+=.05;
    b.x=p.x+sin(p.th)*.3;b.z=p.z+cos(p.th)*.3;b.y=p.y+2.38;p.box.fga++;
    for(const q of this.foes(p))if(q.s==='jump'&&q.y>.28&&hypot(q.x-p.x,q.z-p.z)<1.25&&random()<.42+.05*(q.st.def-5)-(p.sky?.35:0)-(q.sky?-.3:0)){
      q.box.blk++;this.addLift(q.team,18);this.e('block',{p:q,on:p});const a=atan2(p.x-q.x,p.z-q.z);this.loose(-sin(a)*-5.5+q.vx*.3,3.2,cos(a)*5.5,p);b.from=p;return}
    const made=random()<clamp(pr,.02,.97);this.shotTo(p,made);b.val=d>6.6||(abs(p.z)>6.05&&d>6.2)?3:2;this.note(p.team,b.val===3?'three':'mid');b.by=p;b.made=made;b.rel=this.t;this.live={p,val:b.val};
    this.e('shot',{p,g,early:e<0,ct,three:b.val===3})
  }
  shotTo(p,made){const b=this.ball,h=this.hoop(p.team);let tx=h,tz=0;if(made){tx+=gauss()*.035;tz+=gauss()*.035}else{const a=random()*2*PI,r=.21+random()*.1;tx+=cos(a)*r;tz+=sin(a)*r}
    const d=hypot(tx-b.x,tz-b.z),top=max(b.y,RIM)+.55+d*.13,vy=sqrt(2*BG*(top-b.y)),T=vy/BG+sqrt(2*(top-RIM)/BG);b.s='shot';b.h=null;b.vx=(tx-b.x)/T;b.vz=(tz-b.z)/T;b.vy=vy;b.T=T;b.from=p;b.ft=this.t;b.rimmed=0}
  pass(p,u){
    const m=this.mate(p),b=this.ball;if(m.s==='down')return;this.lastPass=null;
    const dm=this.dh(m),v=this.ventAt(m),oop=u.turbo&&this.lane(m)&&m.s==='move'&&(dm<5.6||(v&&dm<9.2))&&dm>1&&hypot(m.x-p.x,m.z-p.z)>1.8;
    b.x=p.x+sin(p.th)*.4;b.z=p.z+cos(p.th)*.4;b.y=1.35;b.s='pass';b.h=null;b.from=p;b.to=m;b.tried=0;b.t0=this.t;b.sx=b.x;b.sy=b.y;b.sz=b.z;b.oop=!!oop;
    if(oop){this.dunkStart(m,!!v,true);m.alley=1;b.T=max(.42,m.T*.72);const k=b.T/m.T;b.ex=m.sx+(m.ex-m.sx)*k;b.ez=m.sz+(m.ez-m.sz)*k;b.ey=m.yE*k+4*m.H*k*(1-k)+2.35;b.arc=1.5}
    else{const d=hypot(m.x-p.x,m.z-p.z);b.T=clamp(d/14.5,.14,.9);b.ex=m.x+m.vx*b.T;b.ez=m.z+m.vz*b.T;b.ey=1.35;b.arc=d*.035}
    p.th=atan2(b.ex-p.x,b.ez-p.z);this.set(p,'pass');this.lastPass={p,t:this.t};if(this.human[p.team])this.control[p.team]=m;this.e(oop?'lob':'pass',{p,to:m})
  }
  steal(p){this.set(p,'steal');p.cd=.55;p.vx+=sin(p.th)*1.6;p.vz+=cos(p.th)*1.6;this.e('swipe',{p})}
  trySteal(p){const b=this.ball,h=b.h;if(!h||h.team===p.team||h.s==='juke'||h.s==='dunk'||h.s==='oop'||h.y>.3||h.inv>0&&this.inb)return;const D=hypot(h.x-p.x,h.z-p.z);if(D>1.55)return;
    const behind=cos(ang(atan2(p.x-h.x,p.z-h.z)-h.th))<-.3,c=.15+.04*(p.st.def-5)-(behind?.1:0)+(h.tu?.04:0)-(this.tail[h.team]>0?.1:0);
    if(random()<c){p.box.stl++;this.addLift(p.team,14);this.e('steal',{p,on:h});h.cd=.6;if(random()<.6)this.give(p,'steal');else{b.x=h.x;b.z=h.z;b.y=.7;const a=p.th+gauss()*1.2;this.loose(sin(a)*-4,2,cos(a)*-4,h)}}}
  check(p){this.set(p,'check');p.cd=.8;p.turbo=max(0,p.turbo-.3);p.vx+=sin(p.th)*3;p.vz+=cos(p.th)*3;this.e('swipe',{p})}
  tryCheck(p){for(const q of this.foes(p)){const dx=q.x-p.x,dz=q.z-p.z,D=hypot(dx,dz);if(D<1.35&&cos(ang(atan2(dx,dz)-p.th))>.2&&q.inv<=0&&q.y<.5&&q.s!=='down'&&q.s!=='dunk'){p.hit=1;const w=this.ball.h===q;
      if(random()<.74+.03*(p.st.dunk-q.st.dunk)-(this.tail[q.team]>0?.3:0)){this.knock(q,p.th,4.4);this.e('check',{p,on:q});if(w){const b=this.ball;b.x=q.x;b.z=q.z;b.y=1;const a=p.th+gauss();this.loose(sin(a)*3,3,cos(a)*3,q)}}return}}}
  knock(q,a,v){this.set(q,'down');q.vx=sin(a)*v;q.vz=cos(a)*v;q.y=0;q.vy=0;q.th=a+PI}
  bump(){for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=this.p[i],b=this.p[j];if(a.y>.6||b.y>.6||a.s==='juke'||b.s==='juke'||a.s==='down'||b.s==='down'||a.s==='hang'||b.s==='hang')continue;const dx=b.x-a.x,dz=b.z-a.z,d=hypot(dx,dz),R=.78;
      if(d<R&&d>1e-4){const k=(R-d)/d*.5,ha=this.ball.h===a?.6:1,hb=this.ball.h===b?.6:1;if(a.s!=='dunk'){a.x-=dx*k*ha;a.z-=dz*k*ha}if(b.s!=='dunk'){b.x+=dx*k*hb;b.z+=dz*k*hb}
        if(a.team!==b.team){const h=this.ball.h===a?a:this.ball.h===b?b:null;if(h&&h.s==='move'){const o=h===a?b:a,vx=o.x-h.x,vz=o.z-h.z,l=hypot(vx,vz)||1,vn=(h.vx*vx+h.vz*vz)/l;if(vn>0){h.vx-=vx/l*vn*.75;h.vz-=vz/l*vn*.75}}}}}}

  /* ---- ball ---- */
  basket(p,val,how){
    const b=this.ball,t=p.team;this.settle(t,val);this.score[t]+=val;p.box.pts+=val;p.box.fgm++;if(how!=='shot')p.box.dunk++;let as=null;if(this.lastPass&&this.lastPass.p.team===t&&this.lastPass.p!==p&&this.t-this.lastPass.t<3.2){as=this.lastPass.p;as.box.ast++}
    this.addLift(t,(how==='shot'?(val===3?20:10):p.sky?32:20)+(as?8:0));this.dead={team:1-t,t:0};this.live=null;this.lastPass=null;this.poss=-1;this.shot=14;this.e('score',{p,val,how,as,sky:p.sky,style:p.style});
  }
  fly(dt){
    const b=this.ball;if(b.s==='tip')return;
    if(b.s==='held'){const h=b.h;b.x=h.x+sin(h.th)*.35;b.z=h.z+cos(h.th)*.35;b.y=h.y+1.1;b.vx=h.vx;b.vz=h.vz;return}
    if(b.s==='pass'){const u=(this.t-b.t0)/b.T,m=b.to;if(!b.oop&&u<.98){b.ex+=(m.x-b.ex)*min(1,dt*9);b.ez+=(m.z-b.ez)*min(1,dt*9)}
      b.x=b.sx+(b.ex-b.sx)*u;b.z=b.sz+(b.ez-b.sz)*u;b.y=b.sy+(b.ey-b.sy)*u+4*b.arc*u*(1-u);
      if(u>.12&&u<.95&&!this.inb)for(const q of this.foes(m)){if(b.tried>>q.id&1||q.s==='down')continue;if(hypot(q.x-b.x,q.z-b.z)<.62&&b.y<q.y+2.35){b.tried|=1<<q.id;const act=q.s==='steal'||q.s==='jump';if(random()<(act?.6:b.oop?.24:.1)+.018*q.st.def){q.box.stl++;this.addLift(q.team,14);this.e('steal',{p:q,on:b.from,pick:1});return this.give(q,'steal')}}}
      if(u>=1){if(b.oop&&m.s!=='oop'){return this.loose((b.ex-b.sx)/b.T*.6,1,(b.ez-b.sz)/b.T*.6,null)}this.inb=false;this.give(m,'pass')}return}
    // free flight with rim, board, floor and net contacts
    const n=2,h=dt/n;for(let k=0;k<n;k++){const py=b.y;b.vy-=BG*h;b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;
      for(const s of[-1,1]){const hx=s*HX,dx=b.x-hx,r=hypot(dx,b.z);
        if(py>=RIM&&b.y<RIM&&r<.2&&this.live){const L=this.live,ok=(L.p.team?-1:1)===s;if(ok){b.vx*=.12;b.vz*=.12;b.vy=max(b.vy*.45,-3.2);this.basket(L.p,L.val,'shot');continue}}
        if(!(b.made&&b.s==='shot')&&r>1e-3){const q=.238/r,rx=dx-dx*q,rz=b.z-b.z*q,ry=b.y-RIM,D=hypot(rx,ry,rz);if(D<.135){const nx=rx/D,ny=ry/D,nz=rz/D,vn=b.vx*nx+b.vy*ny+b.vz*nz;b.x+=nx*(.135-D);b.y+=ny*(.135-D);b.z+=nz*(.135-D);if(vn<0){b.vx-=1.62*vn*nx;b.vy-=1.62*vn*ny;b.vz-=1.62*vn*nz;b.vx+=gauss()*.3;b.vz+=gauss()*.4;if(vn<-.8)this.e('rim',{s:s>0?1:0,v:-vn});if(b.s==='shot'){b.rimmed++;if(b.rimmed===1){this.shot=14;this.e('brick')}}}}}
        const bx=hx+s*.4;if(abs(b.z)<.95&&b.y>2.9&&b.y<4.08&&abs(b.x-bx)<.14&&!(b.made&&b.s==='shot')){const sd=(b.x-bx)*s<0?-1:1;b.x=bx+s*sd*.14;if(b.vx*s*sd<0){b.vx*=-.68;this.e('glass')}}}
      if(b.y<.121){b.y=.121;if(b.vy<-.6){this.e('bounce',{v:-b.vy});b.vy*=this.dead?-.42:-.7;b.vx*=.82;b.vz*=.82;if(b.s==='shot'){b.s='loose'}}else{b.vy=0;b.vx*=1-h*1.4;b.vz*=1-h*1.4}}
      if(abs(b.x)>15.9){b.x=15.9*Math.sign(b.x);b.vx*=-.5}if(abs(b.z)>8.7){b.z=8.7*Math.sign(b.z);b.vz*=-.5}}
    if(this.phase==='end')return;
    // goaltend-free contest: a leaping defender can still swat a rising shot
    if(b.s==='shot'&&b.vy>0&&this.t-b.rel<.3)for(const q of this.foes(b.by))if(q.s==='jump'&&q!==b.sw&&hypot(q.x-b.x,q.z-b.z)<.5&&b.y<q.y+2.62){b.sw=q;if(random()<.45){q.box.blk++;this.addLift(q.team,18);this.e('block',{p:q,on:b.by});this.live=null;return this.loose(-b.vx*.7,2.5,-b.vz*.7,null)}}
    const free=b.s==='loose'||(b.s==='shot'&&b.rimmed);if(!free)return;if(b.tip&&b.vy>1.5)return;
    let best=null,bd=9;for(const p of this.p){if(this.dead&&p.team!==this.dead.team)continue;if(!['move','jump','land'].includes(p.s)||(p===b.from&&this.t-b.ft<.4))continue;if(this.dead&&b.y>1.5)continue;
      const d=hypot(p.x-b.x,p.z-b.z),R=(this.dead?.95:.72)+p.st.def*.012;if(d<R&&b.y<p.y+2.45&&d<bd){best=p;bd=d}}
    if(best){const reb=b.s==='shot'||(b.rimmed&&this.t-b.ft<4);if(reb)best.box.reb++;b.rimmed=0;b.tip=0;b.s='loose';const inb=!!this.dead;this.dead=null;this.give(best,inb?'inb':reb?'reb':'loose');if(inb){this.inb=true;best.inv=1.1;best.inbT=this.t}}
  }

  /* ---- computer players ----
     Three layers. The crew picks a play and remembers which ones pay off. It keeps a book on how
     the other side likes to score and shifts its defence to match. Each player then acts on what
     they last noticed, so quick cuts, spins and fakes can beat a slow reader. */
  note(t,k,z){const b=this.book[t];if(k!=='fake'){for(const q of['three','mid','rim','vent','lob'])b[q]*=.86;if(z!==undefined)b.side=b.side*.8+Math.sign(z)*.2}else b.fake=min(4,b.fake+1);b[k]+=k==='fake'?0:1;
    if(k!=='fake'){b.fake*=.9;let top='',v=.3;for(const q of['three','rim','vent','lob']){const x=this.habit(t,q);if(x>v){v=x;top=q}}if(top&&top!==this.told[t]){this.told[t]=top;this.e('adapt',{team:1-t,what:top})}}}
  habit(t,k){const b=this.book[t],n=b.three+b.mid+b.rim+b.vent+b.lob;return n<2.4?0:this.DT[1-t].adapt*clamp((b[k]/n-.3)*2.4,0,1)}
  settle(t,pts){const R=this.run;if(!R||R.t!==t)return;const m=this.mem[t][R.play];if(m){m.n=m.n*.9+1;m.v=m.v*.9+pts;const l=this.log[R.play]??=[0,0];l[0]++;l[1]+=pts}this.run=null}
  call(p,how){ // choose a play for this trip
    const t=p.team,s=t?-1:1,S=this.sty[t],M=this.mem[t],D=this.DT[t],ahead=this.foes(p).filter(f=>f.s!=='down'&&(f.x-p.x)*s>-.3).length,m=this.mate(p);let play='iso';
    if(how!=='inb'&&how!=='go'&&ahead<2&&this.dh(p)>5)play='break';
    else{const late=this.round>=this.rounds&&this.clock<35,df=this.score[t]-this.score[1-t],sh=max(p.st.range,m.st.range),dk=max(p.st.dunk,m.st.dunk);
      const w={iso:.8*S.drive*(.5+p.st.speed*.07),screen:.9*S.drive*(.6+dk*.05),lob:.55*S.lob*(.3+m.st.dunk*.09),vent:.6*S.vent*(.4+dk*.08),kick:.8*S.three*(.2+sh*.1)*(late&&df<-2?2.6:1)};let sum=0;
      for(const k of PLAYS){const v=M[k].v/M[k].n;w[k]*=1+D.iq*(clamp(v/1.1,.35,1.9)-1);sum+=w[k]}let q=random()*sum;for(const k of PLAYS){q-=w[k];if(q<=0){play=k;break}}}
    this.run={t,play,t0:this.t,go:false,side:random()<.5?-1:1,star:play==='vent'?(p.st.dunk>=m.st.dunk?p:m):play==='kick'?(p.st.range>m.st.range?m:p):p};return this.run}
  nextVent(s,x){let bst=null,bt=99;for(const v of this.vent){if(v.x*s<1)continue;const c=(this.t+v.ph)%10,w=c<2.2?0:10-c;if(w<bt){bt=w;bst=v}}return{v:bst,w:bt}}

  think(p,dt){
    const b=this.ball,A=p.ai,cpu=!this.human[p.team],D=cpu?this.DT[p.team]:DIFF[max(1,this.diff)],Y=cpu?this.sty[p.team]:EVEN,u={mx:0,mz:0,turbo:false,shoot:false,shootP:false,passP:false,jukeP:false};A.t-=dt;
    const go=(x,z,tu,stop=.18)=>{const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz);if(d>stop){const k=min(1,d/.7);u.mx=dx/d*k;u.mz=dz/d*k;u.turbo=!!tu&&d>1.3&&p.turbo>.12}return d};
    if(p.s==='shoot'&&b.h===p){u.shoot=p.t<(p.apex||.52)+(A.err||0);return u}
    if(this.phase==='tip'){if(p.i===0){go(b.x,b.z,false,.5);if(b.s==='loose'&&b.vy<.5&&b.y<4.4&&b.y>2.3&&hypot(b.x-p.x,b.z-p.z)<1.2&&random()<dt*(cpu?3+D.iq*4:4))u.shootP=true}else go((p.team?1:-1)*4,p.team?-2:2,false);if(b.s==='loose'&&b.y<2.2)go(b.x,b.z,true,.1);return u}
    const s=p.team?-1:1,hx=s*HX,foes=this.foes(p),m=this.mate(p);
    if(b.h===p)return this.onBall(p,m,foes,u,go,D,Y,cpu,s,hx);
    if(b.s==='loose'||(b.s==='shot'&&(b.rimmed||b.vy<0))){
      if(this.dead){if(p.team===this.dead.team){const fetch=this.human[p.team]?p!==this.control[p.team]:p.i===(this.dead.f??=(hypot(this.p[p.team*2].x-b.x,this.p[p.team*2].z-b.z)<hypot(this.p[p.team*2+1].x-b.x,this.p[p.team*2+1].z-b.z)?0:1));
          if(fetch)go(b.x,b.z,true,.1);else go(-s*5.4,p.z>0?2.8:-2.8,true)}
        else{const pr=Y.press>1.2&&D.iq>.5;go(-s*(pr?-2.5+p.i*4:7.2-p.i*1.8),p.i?1.8:-1.4,true)}return u}
      const tx=b.x+b.vx*.35*D.iq,tz=b.z+b.vz*.35*D.iq,dm=hypot(p.x-tx,p.z-tz),dn=hypot(m.x-tx,m.z-tz);
      if(dm<=dn||m.s==='down'||(this.control[p.team]===m&&dm<4)){const d=go(clamp(tx,-15,15),clamp(tz,-8,8),true,.12);if(b.y>2.4&&b.y<4&&b.vy<0&&d<1.1&&random()<dt*(3+D.iq*6))u.shootP=true}
      else{ // seal a rival off the rebound, or leak out
        const f=foes.reduce((a,q)=>hypot(q.x-b.x,q.z-b.z)<hypot(a.x-b.x,a.z-b.z)?q:a);if(D.iq>.6&&abs(b.x)>8)go(f.x+(b.x-f.x)*.35,f.z+(b.z-f.z)*.35,false);else go(p.x*.4+hx*(this.poss===p.team?.4:-.3),p.z*.7,false)}
      return u}
    const off=b.h?b.h.team===p.team:b.s==='pass'?b.from.team===p.team:this.poss===p.team;
    return off?this.offBall(p,m,foes,u,go,D,Y,cpu,s,hx,dt):this.guard(p,m,foes,u,go,D,Y,cpu,s,hx,dt)}

  onBall(p,m,foes,u,go,D,Y,cpu,s,hx){
    const A=p.ai,d=this.dh(p),near=q=>foes.reduce((a,f)=>f.s==='down'||f.s==='stagger'?a:min(a,hypot(f.x-q.x,f.z-q.z)),9),open=near(p),mo=near(m),hot=this.tail[p.team]>0,md=this.dh(m),gapM=hypot(m.x-p.x,m.z-p.z);
    if(this.inb&&p.inbT){if(this.t-p.inbT>.22&&m.s==='move'){u.passP=true;p.inbT=0;return u}go(p.x+s*3,p.z*.8);return u}
    if(!cpu&&this.t-p.got<.25)return u;
    if(p.s!=='move')return u;
    const R=this.run&&this.run.t===p.team?this.run:this.call(p,'go'),age=this.t-R.t0,ahead=foes.filter(f=>f.s!=='down'&&(f.x-p.x)*s>-.2),wall=ahead.some(f=>hypot(f.x-p.x,f.z-p.z)<1.15),last=this.clock<13&&this.score[p.team]>=this.score[1-p.team]&&D.iq>.6&&this.clock>4.2&&R.play!=='break',late=this.shot<3.4||this.clock<1.8;
    let gx=hx-s*.6,gz=A.lane*1.1,tu=false;const wing=()=>{gx=hx-s*7.7;gz=R.side*3.4};
    if(p.x*s<1.5&&R.play!=='break'){gx=hx-s*7.7;gz=R.side*3;tu=p.x*s<-3}
    else if(last){wing();gz=R.side*(3+sin(this.t*1.7)*2)}
    else if(late||R.play==='break'){tu=true;gz=R.play==='break'?p.z*.35:gz}
    else if(R.play==='iso'){if(!R.go){wing();if(d<8.6&&age>1.2+(1-D.iq))R.go=true}else{tu=true;const f=ahead[0];if(f)gz=f.z>p.z-.1?-2.2:2.2}}
    else if(R.play==='screen'){if(!R.go){gx=hx-s*7.4;gz=R.side*2.6;if(R.set&&this.t-R.set>.22||age>4.2)R.go=true}else{tu=true;gz=R.side*-2.4*clamp((d-3)/4,0,1)}}
    else if(R.play==='lob'){gx=hx-s*6.9;gz=R.side*3.2;if(age>4.6)R.play='iso',R.go=true}
    else if(R.play==='vent'){const n=this.nextVent(s);if(n.w>3.4||!n.v||this.shot-n.w<1.5){R.play='iso';wing()}else if(R.star===p){gx=n.v.x;gz=n.v.z;tu=n.w<1}else{gx=hx-s*7.6;gz=-Math.sign(n.v.z)*2.4}}
    else if(R.play==='kick'){if(d>8.8&&!R.go)wing();else{R.go=true;tu=true;gz=-R.side*1.6;if(d<4.6&&mo<2)gx=hx-s*3.4}}
    for(const f of foes){if(f.s==='down'||f.s==='stagger')continue;const dx=f.x-p.x,dz=f.z-p.z,q=hypot(dx,dz);if(q<2.4&&dx*s>-.3)gz+=(dz>0?-1:1)*(2.5-q)*(1.3+D.iq)}
    go(gx,clamp(gz,-6.2,6.2),(tu||open<1.5)&&p.turbo>.16&&random()<D.turbo+.35);
    if(A.t>0)return u;A.t=D.react*(.45+random()*.6);A.err=gauss()*D.err;
    if(this.lane(p)&&!last){
      const at=this.ventAt(p);if(at&&d<9&&p.turbo>.08&&random()<.35+D.iq*.6){u.turbo=u.shootP=true;return u}
      if(d<this.dunkRange(p,p.turbo>.1)){const guard=foes.filter(f=>f.s!=='down'&&f.s!=='stagger'&&hypot(f.x-hx,f.z)<2.4&&f!==p).length;if(!guard||p.st.dunk+random()*5>8.5||late){u.turbo=u.shootP=true;return u}
        if(mo>2&&gapM>2.2&&random()<D.iq){u.passP=true;return u}}}
    // lob when the partner is loose near the rim or standing in the wind
    const mv=this.ventAt(m);if(m.s==='move'&&!last&&(md<5.4||(mv&&md<9))&&md>1.2&&gapM>2&&this.lane(m)&&mo>1.05&&random()<(R.play==='lob'||(R.play==='vent'&&mv)||(R.play==='screen'&&R.go)?.5:.05)*(.4+D.iq*.6)*Y.lob){u.turbo=u.passP=true;return u}
    // weigh this shot against what the clock says a good one is worth
    const v3=d>6.6||(abs(p.z)>6.05&&d>6.2),ct=max(0,1-open/2.1)*.7,ev=(this.odds(p,d)+.05-ct*.38+(hot?.2:0))*(v3?3:2)*(v3?.86+.14*Y.three:.9),bar=1.02+this.shot*.036+(R.play==='kick'&&R.star!==p?-.32:0)+(random()-.5)*(1-D.iq)*1.3;
    if(d>2.4&&d<10.5&&!last&&age>.3&&(ev>bar||(late&&d<11))){u.shootP=true;return u}
    if(open<1.5&&p.cd<=0&&p.turbo>.3&&random()<.03+.11*D.iq*Y.drive){u.jukeP=true;return u} // spin, or fake if set
    if(m.s==='move'&&gapM>2.2&&!last){const evm=(this.odds(m,md)+.05-max(0,1-mo/2.1)*.27)*(md>6.6?3:2);
      if((R.play==='kick'&&R.go&&mo>1.9&&R.star!==p)||(open<1.2&&mo>1.8)||(evm>ev+.35&&mo>2.2)||(wall&&mo>2.6)){if(random()<(.25+.6*D.iq)*Y.pass){u.passP=true;return u}}}
    if(random()<.1)A.lane=random()*2-1;return u}

  offBall(p,m,foes,u,go,D,Y,cpu,s,hx,dt){
    const b=this.ball,A=p.ai,R=cpu&&this.run&&this.run.t===p.team?this.run:null,h=b.h||b.to||m;
    if(R){const c=R.side*-1;
      if(R.play==='break'){go(hx-s*1.8,(h.z>0?-1:1)*2.4,true);return u}
      if(R.play==='iso'){go(hx-s*(A.spot%2?5.3:.9),(h.z>0?-1:1)*(A.spot%2?4.7:6.3),false,.3);return u}
      if(R.play==='screen'){const g=foes.reduce((a,q)=>hypot(q.x-h.x,q.z-h.z)<hypot(a.x-h.x,a.z-h.z)?q:a);
        if(!R.go&&h.x*s>2){const d=go(g.x+s*.25,g.z-R.side*.85,true,.25);if(d<.7&&!R.set)R.set=this.t}else if(R.go)go(hx-s*1.7,R.side*1.4,true);else go(hx-s*6.4,R.side*.8,false);return u}
      if(R.play==='lob'){const w=(this.t-R.t0)%3;go(hx-s*(w<1.5?4.7:1.8),c*(w<1.5?4:1.2),w>=1.5,.2);return u}
      if(R.play==='vent'){const n=this.nextVent(s);if(R.star===p&&n.v){go(n.v.x,n.v.z,true,.15);return u}go(hx-s*1.1,-(n.v?Math.sign(n.v.z):1)*6.2,false,.3);return u}
      if(R.play==='kick'){const k=A.spot%3,q=k?[hx-s*5.5,c*4.6]:[hx-s*.9,c*6.35],f=foes.some(f=>hypot(f.x-q[0],f.z-q[1])<1.4);go(q[0]-(f?s*.9:0),q[1]+(f?-c*1.1:0),true,.25);return u}}
    A.sp-=dt;if(A.sp<=0){A.sp=1.3+random()*1.7;A.spot=(random()*6)|0}
    const v=this.vent.find(v=>(v.on||v.warn)&&v.x*s>1&&(!b.h||hypot(v.x-b.h.x,v.z-b.h.z)>2.4)),side=b.z>0?-1:1;
    const S=[[hx-s*5.6,side*4.9],[hx-s*.9,side*6.2],[hx-s*2.4,side*2.4],[hx-s*6.9,side*2.6],[hx-s*3.6,side*3.4],[hx-s*1.9,side*1.9]][A.spot];
    if(v&&A.spot>2)go(v.x,v.z,true,.2);else go(S[0],S[1],b.x*s<0||A.spot===5,.3);return u}

  guard(p,m,foes,u,go,D,Y,cpu,s,hx,dt){
    const b=this.ball,A=p.ai,h=b.h||b.to||b.by||foes[0],T=h.team,own=-hx,my=this.man(p,h),ball=my===h,H=k=>cpu?this.habit(T,k):0;
    // what this defender believes: a delayed read of position and speed
    const lag=max(.03,D.react*.5),k=1-exp(-dt/lag);if(A.mk!==my.id){A.mk=my.id;A.lx=my.x;A.lz=my.z;A.lvx=my.vx;A.lvz=my.vz}A.lx+=(my.x-A.lx)*k;A.lz+=(my.z-A.lz)*k;A.lvx+=(my.vx-A.lvx)*k;A.lvz+=(my.vz-A.lvz)*k;
    const px=A.lx+A.lvx*(lag+.1),pz=A.lz+A.lvz*(lag+.1),dx=own-px,dz=-pz,dl=hypot(dx,dz)||1,md=hypot(my.x-p.x,my.z-p.z),hd=hypot(h.x-own,h.z);
    const df=this.score[p.team]-this.score[T],push=this.round>=this.rounds&&this.clock<40&&df<0?1.5:1;
    let gap=ball?(1.08+.75*H('rim')*(dl>5.5?1:0)-.3*H('three'))/(.8+.2*Y.press):min(3.2,dl*.45)*(1-.6*H('lob'))*(1-.4*H('three'));if(ball)gap=min(gap,dl*.5);
    let tx=px+dx/dl*gap,tz=pz+dz/dl*gap+(ball&&dl>4?this.book[T].side*.4*D.adapt*(cpu?1:0):0);
    if(!ball&&-h.x*s>4.5&&hd<4.6&&D.iq>.3){tx=own+s*1.3;tz=h.z*.45} // help at the rim
    if(!ball&&H('vent')>.2&&this.vent.some(v=>(v.on||v.warn)&&hypot(v.x-h.x,v.z-h.z)<3)){tx=own+s*.9;tz=h.z*.15} // wait at the rim for the flight
    // stand on the vent a rival is waiting for
    const wv=this.vent.find(v=>(v.on||v.warn)&&-v.x*s>1&&hypot(v.x-my.x,v.z-my.z)<2.6);if(wv&&D.iq>.5&&random()<.55+H('vent')){tx=wv.x+(own-wv.x)*.05;tz=wv.z*.96}
    else if(ball&&H('vent')>.3){const n=this.nextVent(-s);if(n.v&&n.w<1.6&&hypot(n.v.x-my.x,n.v.z-my.z)<4.4){tx=n.v.x;tz=n.v.z}}
    // trap along the sideline, or when time is short
    if(!ball&&b.h===h&&(Y.press*push>1.25)&&D.iq>.5&&abs(h.z)>3.4&&hd>4&&hypot(my.x-own,my.z)>5){tx=h.x+(own-h.x)*.05;tz=h.z-Math.sign(h.z)*.95}
    go(tx,tz,(md>2.4||hypot(tx-p.x,tz-p.z)>1.5)&&p.turbo>.12&&random()<D.turbo+.3,.14);
    if(p.s!=='move')return u;const q=hypot(h.x-p.x,h.z-p.z),rate=D.block*(cpu?1:.8);
    if(h.s==='fake'&&q<2&&h.t>D.react*.3){if(A.bit!==h.t0f){A.bit=h.t0f=this.t;if(random()<D.bite*(1-min(.7,this.book[T].fake*.18*D.adapt))){u.shootP=true;return u}}return u}
    if(h.s==='shoot'&&q<2.1&&h.t>D.react*.6&&h.t<.5){if(random()<rate*(1+.6*H('three'))*dt*8)u.shootP=true}
    else if((h.s==='dunk'||h.s==='oop')&&h.u01>.3&&h.u01<.8&&hypot(p.x-own,p.z)<2.7){if(random()<rate*dt*(4.2+2*H('rim')+2*H('lob')+4*H('vent')))u.shootP=true}
    else if(b.h===h&&q<1.5&&p.cd<=0&&h.inv<=0&&h.s==='move'){const front=cos(ang(atan2(p.x-h.x,p.z-h.z)-h.th))>-.2,r=random(),st=D.steal*Y.steal*push*(front?1.15:.35)*dt*(cpu?1:.6);if(r<st)u.passP=true;else if(cpu&&r<st+D.check*Y.check*push*dt&&p.turbo>.45)u.passP=u.turbo=true}
    else if(cpu&&!ball&&md<1.35&&p.cd<=0&&my.inv<=0&&p.turbo>.5&&random()<D.check*Y.check*1.3*dt*(1+2*H('lob')+2*H('vent')))u.passP=u.turbo=true; // knock a cutter off their path
    return u}
  man(p,h){const m=this.mate(p),d=(a,b)=>hypot(a.x-b.x,a.z-b.z),o=this.p[h.id^1];const human=this.control[p.team]===m&&this.human[p.team];
    if(human)return d(m,h)<3.4?o:(d(p,h)+.6<d(m,h)?h:o);const a=d(p,h)+d(m,o),b=d(p,o)+d(m,h);p.mk=a<b-(p.mk===h.id?-.8:.8)?h.id:o.id;const k=m.mk;if(p.id>m.id&&k===p.mk)p.mk=k===h.id?o.id:h.id;return this.p[p.mk]}
}
