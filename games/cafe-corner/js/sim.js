// One day of service: guests, orders, machines and staff. No drawing here, so it can also be run on its own for testing.
import {RULES as R,ITEM,STATIONS,STAFF,GUEST,dayPlan,openMenu,priceFeel,clamp,cents} from './data.js';
import {STAND,TABLES,SEAT,DOOR,BIN,HOMES,QUEUE,ROOM,solids} from './plan.js';
const M=.0125*1.2;          // the 2D game's units to metres, a touch quicker because people now walk round the furniture
const {hypot,abs,min,max,floor,round}=Math;

// ---------------------------------------------------------------- walking round things
export class Nav{
  constructor(boxes,pad=.20){this.c=.13;this.x0=ROOM.x0-3;this.z0=ROOM.z0;this.w=Math.ceil((ROOM.x1-this.x0)/this.c);this.h=Math.ceil((ROOM.z1-this.z0)/this.c);this.g=new Uint8Array(this.w*this.h);this.memo=new Map();
    for(let j=0;j<this.h;j++)for(let i=0;i<this.w;i++){const x=this.x0+(i+.5)*this.c,z=this.z0+(j+.5)*this.c;let b=x>ROOM.x1-pad||z>ROOM.z1-pad||z<ROOM.z0+pad;
      if(abs(x-DOOR.x)<.30&&abs(z-DOOR.z)>.32)b=true;for(const q of boxes)if(x>q[0]-pad&&x<q[2]+pad&&z>q[1]-pad&&z<q[3]+pad){b=true;break;}this.g[j*this.w+i]=b?1:0;}}
  cell(x,z){return[clamp(floor((x-this.x0)/this.c),0,this.w-1),clamp(floor((z-this.z0)/this.c),0,this.h-1)];}
  free(x,z){const[i,j]=this.cell(x,z);return!this.g[j*this.w+i];}
  near(i,j){if(!this.g[j*this.w+i])return[i,j];for(let r=1;r<14;r++){let best=null,bd=1e9;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++){if(max(abs(a),abs(b))!==r)continue;const x=i+a,y=j+b;if(x<0||y<0||x>=this.w||y>=this.h||this.g[y*this.w+x])continue;const d=a*a+b*b;if(d<bd){bd=d;best=[x,y];}}if(best)return best;}return[i,j];}
  sight(a,b){const d=hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/(this.c*.5));for(let k=1;k<n;k++){const t=k/n;if(!this.free(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))return false;}return true;}
  path(ax,az,bx,bz){
    const A=this.near(...this.cell(ax,az)),B=this.near(...this.cell(bx,bz)),key=A+'|'+B;let P=this.memo.get(key);
    if(!P){const W=this.w,H=this.h,g=this.g,N=W*H,cost=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),s=A[1]*W+A[0],t=B[1]*W+B[0],heap=[];
      const push=(f,n)=>{let i=heap.length;heap.push([f,n]);while(i){const p=(i-1)>>1;if(heap[p][0]<=f)break;heap[i]=heap[p];i=p;}heap[i]=[f,n];};
      const pop=()=>{const r=heap[0],l=heap.pop();if(heap.length){let i=0;for(;;){let c=2*i+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[c][0]>=l[0])break;heap[i]=heap[c];i=c;}heap[i]=l;}return r;};
      cost[s]=0;push(0,s);while(heap.length){const[,n]=pop();if(n===t)break;const x=n%W,y=(n/W)|0,c=cost[n];
        for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){if(!a&&!b)continue;const u=x+a,v=y+b;if(u<0||v<0||u>=W||v>=H)continue;const m=v*W+u;if(g[m]||(a&&b&&(g[y*W+u]||g[v*W+x])))continue;const k=c+(a&&b?1.414:1);if(k<cost[m]-1e-6){cost[m]=k;from[m]=n;push(k+hypot(u-B[0],v-B[1]),m);}}}
      P=[];if(from[t]>=0||s===t)for(let n=t;n>=0;n=from[n])P.push([this.x0+(n%W+.5)*this.c,this.z0+(((n/W)|0)+.5)*this.c]);P.reverse();if(this.memo.size>4000)this.memo.clear();this.memo.set(key,P);}
    // pull the string tight
    const pts=[[ax,az],...P,[bx,bz]],o=[];let i=0;while(i<pts.length-1){let j=pts.length-1;while(j>i+1&&!this.sight(pts[i],pts[j]))j--;o.push(pts[j]);i=j;}return o;}
}
// step along a path; true on arrival
function walk(o,nav,x,z,speed,dt){
  const k=x.toFixed(2)+','+z.toFixed(2);if(o.goal!==k){o.goal=k;o.path=nav?nav.path(o.x,o.z,x,z):[[x,z]];}
  let s=speed*dt;o.moving=true;while(o.path.length){const[p,q]=o.path[0],dx=p-o.x,dz=q-o.z,d=hypot(dx,dz);if(d>1e-4)o.yaw=Math.atan2(dx,dz);if(d<=s){o.x=p;o.z=q;s-=d;o.path.shift();}else{o.x+=dx/d*s;o.z+=dz/d*s;return false;}}
  o.moving=false;o.goal=null;return true;
}
export class Service{
  constructor(save,{rng=Math.random,autopilot=false}={}){
    this.s=save;this.rng=rng;this.autopilot=autopilot;this.cfg=dayPlan(save);this.menu=openMenu(save);this.priceOf=Object.fromEntries(this.menu.map(m=>[m.item.id,m]));
    this.time=0;this.closing=false;this.done=false;this.nextId=1;this.rep=save.reputation;this.fx=[];this.nav=new Nav(solids(save));this.navP=new Nav(solids(save),.17);
    this.tables=TABLES.slice(0,save.tables).map(t=>({...t,customer:null,dirty:false,resClean:null}));
    this.stations=STATIONS.filter(d=>save.stations[d.id]).map(d=>({id:d.id,def:d,x:STAND[d.id].x,z:STAND[d.id].z,level:save.stations[d.id],job:null,ready:[],resStart:null,resPick:null}));
    this.stationById=Object.fromEntries(this.stations.map(s=>[s.id,s]));
    this.agents=[];const p=this.player=this.addAgent('player','player',HOMES.player[0],1);p.speed=R.playerSpeed*M*(1+R.shoeBonus*save.up.shoes);p.cap=R.playerCarry+save.up.tray;p.cleanTime=R.act.clean*this.cfg.cleanMult;
    for(const r of STAFF){const q=save.staff[r.id];for(let i=0;i<q.count;i++)this.addAgent(r.id+i,r.id,HOMES[r.id][i],q.level);}
    this.customers=[];this.waitQ=[];this.nextSpawn=1.5;this.vipAt=this.cfg.event.special?this.cfg.dayLength*.3:-1;
    this.stats={spawned:0,served:0,walkouts:0,revenue:0,tips:0,costs:0,satSum:0,satCount:0,items:{},tags:{},vipSat:{critic:null,influencer:null},streak:0,bestStreak:0,wasted:0};
  }
  addAgent(id,role,home,level){const a={id,role,level,x:home[0],z:home[1],home,yaw:role==='player'?0:role==='host'?-2.2:role==='musician'?-2.4:0,moving:false,path:[],goal:null,speed:(R.staffSpeedBase+R.staffSpeedPerLevel*level)*M,
      cap:role==='waiter'?R.waiterCarry[level-1]:role==='runner'?R.runnerCarry[level-1]:0,prepMult:role==='barista'?R.baristaPrep[level-1]:role==='chef'?R.chefPrep[level-1]:1,cleanTime:(role==='busser'?R.busserClean[level-1]:R.act.clean)*this.cfg.cleanMult,
      passive:role==='host'||role==='musician',carry:[],queue:[],action:null};this.agents.push(a);return a;}
  get cash(){return cents(this.s.money+this.stats.revenue+this.stats.tips-this.stats.costs);}
  get clock(){return clamp(this.time/this.cfg.dayLength);}
  // ---- the player's list of jobs
  command(c){const q=this.player.queue;if(q.length>=R.queueLen)return false;const l=q[q.length-1];if(l&&l.kind===c.kind&&l.id===c.id)return false;q.push(c);return true;}
  cancel(){this.player.queue.length=0;}
  drive(dx,dz,dt){ // walking by hand
    const p=this.player;p.queue.length=0;p.goal=null;const l=hypot(dx,dz);if(p.action){p.moving=false;return;}if(l<.05){p.moving=false;p.hand=0;return;}
    const v=p.speed*min(1,l)*dt,ux=dx/l,uz=dz/l;let nx=p.x+ux*v,nz=p.z+uz*v;const f=(x,z)=>x>ROOM.x0+.2&&this.navP.free(x,z);if(!f(p.x,p.z)){p.x=nx;p.z=nz;const[i,j]=this.navP.near(...this.navP.cell(p.x,p.z));p.x+=(this.navP.x0+(i+.5)*this.navP.c-p.x)*.3;p.z+=(this.navP.z0+(j+.5)*this.navP.c-p.z)*.3;}
    else if(f(nx,nz)){p.x=nx;p.z=nz;}else if(f(nx,p.z))p.x=nx;else if(f(p.x,nz))p.z=nz;p.yaw=Math.atan2(dx,dz);p.moving=true;p.hand=min(1,l);}
  update(dt){if(this.done)return;this.time+=dt;if(!this.closing&&this.time>=this.cfg.dayLength){this.closing=true;this.fx.push({type:'closing'});}
    if(!this.closing){if(this.time>=this.nextSpawn){this.spawn();this.nextSpawn=this.time+this.cfg.spawnInterval*(.65+.7*this.rng());}if(this.vipAt>0&&this.time>=this.vipAt){this.spawn(this.cfg.event.special);this.vipAt=-1;}}
    for(const s of this.stations)if(s.job&&(s.job.t+=dt)>=s.job.total){s.ready.push(s.job.item);s.job=null;this.fx.push({type:'ready',x:s.x,z:s.z,station:s.id});}
    for(const c of this.customers)this.updateGuest(c,dt);for(const a of this.agents)this.updateAgent(a,dt);this.elbowRoom(dt);
    this.customers=this.customers.filter(c=>c.state!=='gone');const inside=this.customers.some(c=>c.state!=='out');if((this.closing&&!inside)||this.time>this.cfg.dayLength+75)this.finish();}
  finish(){if(this.done)return;this.done=true;for(const s of this.stations)this.stats.wasted+=s.ready.length+(s.job?1:0);for(const a of this.agents)this.stats.wasted+=a.carry.length;}
  closeEarly(){if(!this.closing){this.closing=true;this.fx.push({type:'closing'});}}
  // people drift apart instead of walking through each other
  elbowRoom(dt){const L=this._l||(this._l=[]);L.length=0;for(const a of this.agents)if(!a.passive)L.push(a);for(const c of this.customers){if(c.seated)continue;L.push(c);if(c.pal&&!c.pal.seated)L.push(c.pal);}
    for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.x-a.x,dz=b.z-a.z,d=hypot(dx,dz);if(d>.52||d<1e-3)continue;const k=(.52-d)*2.2*dt/d;for(const[o,s]of[[a,-1],[b,1]]){if(!o.moving||o.hand)continue;const px=-Math.cos(o.yaw)*.6,pz=Math.sin(o.yaw)*.6,side=(dx*s*px+dz*s*pz)>=0?1:-1,x=o.x+(dx*s*.5+px*side*.6)*k,z=o.z+(dz*s*.5+pz*side*.6)*k;if(this.nav.free(x,z)){o.x=x;o.z=z;}}}}
  // ---------------------------------------------------------------- guests
  spawn(vip){let t=vip;if(!t){const w=this.cfg.typeWeights;let r=this.rng()*w.reduce((a,q)=>a+q.w,0);t=w[w.length-1].id;for(const q of w)if((r-=q.w)<=0){t=q.id;break;}}
    const def=GUEST[t],up=this.rng()<.5?-1:1,c={id:this.nextId++,type:t,def,variant:floor(this.rng()*997),x:DOOR.out[0]-.7-this.rng()*.6,z:DOOR.z+up*(4.2+this.rng()*1.2),yaw:0,moving:true,path:[],goal:null,state:'enter',leg:0,table:null,patience:1,order:[],samples:[],t:0,sat:0,mood:null,resOrder:null,seated:false};
    // someone who will order two things brings a friend to share them with
    c.two=this.rng()<def.two*this.cfg.twoMult;if(c.two)c.pal={x:c.x+.1,z:c.z+up*.7,yaw:0,moving:true,path:[],goal:null,seated:false,variant:floor(this.rng()*997),leg:0};
    this.stats.spawned++;this.customers.push(c);this.fx.push({type:'arrive',vip:def.repWeight?t:null});return c;}
  freeTable(){return this.tables.find(t=>!t.customer&&!t.dirty);}
  seat(c,t){t.customer=c;c.table=t;c.state='toTable';c.leg=0;if(c.pal)c.pal.leg=0;c.patience=min(1,c.patience+this.cfg.seatBoost);}
  drain(c,rate,dt){const k=c.state==='queue'?this.cfg.queueDrain:1/this.cfg.seatedPatience;c.patience-=dt*rate*k/(c.def.patience*this.cfg.patienceMult);if(c.patience<=0){c.patience=0;this.walkout(c);return true;}return false;}
  hop(o,pts,sp,dt){const p=pts[o.leg];if(!p)return true;if(walk(o,p[2]?null:this.nav,p[0],p[1],sp,dt))o.leg++;return o.leg>=pts.length;}
  updateGuest(c,dt){const sp=R.guestSpeed*M*(c.gait||(c.gait=.92+.16*((c.variant%17)/17)))*(c.def.patience>1.4?.86:1),pal=c.pal;
    const IN=[[DOOR.out[0],DOOR.z,1],[DOOR.in[0],DOOR.in[1],1]];
    if(pal&&(c.state==='enter'||c.state==='queue')){const b=.62,tx=c.x-Math.sin(c.yaw)*b+(c.state==='queue'?0:Math.cos(c.yaw)*.12),tz=c.z-Math.cos(c.yaw)*b+(c.state==='queue'?.34:0),d=hypot(tx-pal.x,tz-pal.z);
      if(d>.12){const s=min(d,sp*1.12*dt*min(1.3,d/.4));pal.x+=(tx-pal.x)/d*s;pal.z+=(tz-pal.z)/d*s;pal.yaw=Math.atan2(tx-pal.x,tz-pal.z);pal.moving=d>.2||c.moving;if(pal.x<ROOM.x0+.25&&pal.x>ROOM.x0-.45)pal.z+=(DOOR.z-pal.z)*min(1,6*dt);}else pal.moving=false;if(!c.moving)pal.yaw=c.yaw;}
    switch(c.state){
      case'enter':if(this.hop(c,IN,sp,dt)){c.leg=0;const t=this.freeTable();if(!c.rang){c.rang=1;this.fx.push({type:'bell'});}if(t&&!this.waitQ.length)this.seat(c,t);else if(this.waitQ.length<R.queueMax){c.state='queue';this.waitQ.push(c);}else this.turnAway(c);}break;
      case'queue':{const i=this.waitQ.indexOf(c),q=QUEUE(i);if(walk(c,this.nav,q[0],q[1],sp,dt))c.yaw=Math.PI/2;if(i===0){const t=this.freeTable();if(t){this.waitQ.shift();this.seat(c,t);break;}}this.drain(c,R.drain.queue,dt);break;}
      case'toTable':{const t=c.table,a=c.seated||this.hop(c,[[t.x+.46,t.z-.70],[t.x,t.z+SEAT.dz,1]],sp,dt);if(a&&!c.seated){c.seated=true;c.yaw=0;c.moving=false;}
        let b=true;if(pal&&!pal.seated){b=this.hop(pal,[[t.x-.72,t.z+.46],[t.x+SEAT.palx,t.z,1]],sp,dt);if(b){pal.seated=true;pal.yaw=Math.PI/2;pal.moving=false;}}
        if(a&&(b||(c.wait=(c.wait||0)+dt)>1.6)){c.state='deciding';c.t=R.decideMin+(R.decideMax-R.decideMin)*this.rng();}break;}
      case'deciding':case'wantOrder':case'waitFood':case'eating':
        if(pal&&!pal.seated){const t=c.table;if(this.hop(pal,[[t.x-.72,t.z+.46],[t.x+SEAT.palx,t.z,1]],sp,dt)){pal.seated=true;pal.yaw=Math.PI/2;pal.moving=false;}}
        if(c.state==='deciding'){if((c.t-=dt)<=0){c.order=this.chooseOrder(c);c.state='wantOrder';this.fx.push({type:'want',x:c.x,z:c.z});}}
        else if(c.state==='wantOrder')this.drain(c,R.drain.order,dt);else if(c.state==='waitFood')this.drain(c,R.drain.food,dt);else if((c.t-=dt)<=0)this.checkout(c);break;
      case'leaving':case'out':{const mv=(o,lag)=>{if(o.wait2===undefined){o.wait2=lag;o.leg=0;o.goal=null;if(o.seated&&o.table0)o.leg=0;}if((o.wait2-=dt)>0){o.moving=false;return false;}const out=o.x>-7.9;const L=[...(o.from?[[...o.from,1]]:[]),[DOOR.in[0],DOOR.in[1]],[DOOR.out[0],DOOR.z,1],[DOOR.out[0]-.8,DOOR.z+(c.variant%2?7:-7),1]];o.seated=false;const r=this.hop(o,L,sp*1.12,dt);return r;};
        const a=mv(c,.05),b=pal?mv(pal,.55):true;if(c.state==='leaving'&&c.x<ROOM.x0-.35&&(!pal||pal.x<ROOM.x0-.35))c.state='out';if(a&&b)c.state='gone';break;}
    }}
  getUp(c){const t=c.table;if(!t)return;c.from=c.seated?[t.x+.46,t.z-.66]:null;if(c.pal)c.pal.from=c.pal.seated?[t.x-.72,t.z+.46]:null;c.leg=0;c.wait2=undefined;if(c.pal){c.pal.leg=0;c.pal.wait2=undefined;}}
  chooseOrder(c){const ev=this.cfg.event,w=m=>{let k=m.item.appeal*Math.exp(-R.priceChoiceSlope*(m.ratio-1));for(const t of m.item.tags)k*=(ev.bias[t]||1)*(c.def.like[t]||1);return k;},pick=a=>{let r=this.rng()*a.reduce((s,m)=>s+w(m),0);for(const m of a)if((r-=w(m))<=0)return m;return a[a.length-1];};
    const a=pick(this.menu),o=[{item:a.item.id,delivered:false}],rest=this.menu.filter(m=>m.item.cat!==a.item.cat);if(c.two){const p=rest.length?rest:null;if(p)o.push({item:pick(p).item.id,delivered:false});}return o;}
  takeOrder(c){c.samples.push(c.patience);c.patience=min(1,c.patience+R.boostOrder);c.state='waitFood';c.resOrder=null;this.fx.push({type:'order',x:c.x,z:c.z,id:c.id});}
  deliver(a,c){let any=false;for(const o of c.order){if(o.delivered)continue;const i=a.carry.indexOf(o.item);if(i<0)continue;a.carry.splice(i,1);o.delivered=any=true;c.samples.push(c.patience);c.patience=min(1,c.patience+R.boostDeliver);this.stats.items[o.item]=(this.stats.items[o.item]||0)+1;const m=ITEM[o.item];for(const t of[...m.tags,m.cat])this.stats.tags[t]=(this.stats.tags[t]||0)+1;}
    if(any)this.fx.push({type:'deliver',x:c.x,z:c.z});if(c.order.every(o=>o.delivered)){c.state='eating';c.t0=c.t=R.eatBase+R.eatPerItem*c.order.length;}}
  bill(c){return c.order.reduce((s,o)=>s+(o.delivered?this.priceOf[o.item].price:0),0);}
  satisfaction(c){const p=c.samples.length?c.samples.reduce((a,b)=>a+b,0)/c.samples.length:0,v=c.order.length?c.order.reduce((a,o)=>a+priceFeel(this.priceOf[o.item].ratio),0)/c.order.length:.5;return clamp(1+R.satScale*(R.satPatience*p+R.satPrice*v+R.satAmbience*this.cfg.ambScore),1,5);}
  rate(c,v){c.sat=v;this.stats.satSum+=v;this.stats.satCount++;this.rep=clamp(this.rep+(v-this.rep)*min(.5,R.repAlpha*(c.def.repWeight||1)),0,5);if(c.type in this.stats.vipSat)this.stats.vipSat[c.type]=v;}
  checkout(c){const amt=this.bill(c),sat=this.satisfaction(c),S=this.stats;S.streak=sat>=4?S.streak+1:0;S.bestStreak=max(S.bestStreak,S.streak);
    let tip=amt*R.tipRate*c.def.tip*clamp((sat-2.5)/2.5)*(1+min(S.streak,R.streakMax)*R.streakStep)*(1+this.cfg.ambScore*R.tipAmbience)*this.cfg.tipMult;tip=round(tip*20)/20;S.revenue=cents(S.revenue+amt);S.tips=cents(S.tips+tip);S.served++;this.rate(c,sat);c.mood=sat>=4?'happy':sat>=3?'ok':'meh';this.getUp(c);c.table.dirty=true;c.table.customer=null;c.table=null;c.state='leaving';this.fx.push({type:'pay',x:c.x,z:c.z,amount:amt,tip,sat,vip:c.def.repWeight?c.type:null});}
  walkout(c){const S=this.stats,i=this.waitQ.indexOf(c);if(i>=0)this.waitQ.splice(i,1);let amt=0;this.getUp(c);if(c.table){amt=this.bill(c);if(c.order.some(o=>o.delivered))c.table.dirty=true;c.table.customer=null;c.table=null;}S.revenue=cents(S.revenue+amt);S.walkouts++;S.streak=0;this.rate(c,1);c.mood='angry';c.state='leaving';c.leg=0;c.resOrder=null;this.fx.push({type:'walkout',x:c.x,z:c.z,amount:amt,vip:c.def.repWeight?c.type:null});}
  turnAway(c){this.stats.walkouts++;this.stats.streak=0;this.rate(c,1.5);c.mood='angry';c.state='leaving';c.leg=0;this.fx.push({type:'walkout',x:c.x,z:c.z,amount:0});}
  // ---------------------------------------------------------------- what still needs making, and by whom
  unmet(){const have={},add=k=>have[k]=(have[k]||0)+1;for(const s of this.stations){if(s.job)add(s.job.item);s.ready.forEach(add);}for(const a of this.agents)a.carry.forEach(add);const o=[];for(const c of this.customers)if(c.state==='waitFood')for(const q of c.order)if(!q.delivered){if(have[q.item]>0)have[q.item]--;else o.push({c,item:q.item});}return o;}
  wanted(){const w={};for(const c of this.customers)if(c.state==='waitFood')for(const q of c.order)if(!q.delivered)w[q.item]=(w[q.item]||0)+1;return w;}
  openDemand(){const w=this.wanted();for(const a of this.agents)for(const k of a.carry)w[k]=(w[k]||0)-1;return w;}
  nextItemFor(s,a){if(s.job||s.ready.length>=R.stationReadyMax)return null;const chef=a&&a.role==='chef',u=this.unmet().find(q=>ITEM[q.item].station===s.id&&(!chef||ITEM[q.item].cat==='food'));return u?u.item:null;}
  can(a,k){const r=a.role;return r==='player'?true:r==='barista'||r==='chef'?k==='start':r==='waiter'?k==='order'||k==='deliver'||k==='pickup':r==='runner'?k==='deliver'||k==='pickup':r==='busser'&&k==='clean';}
  spot(c,a){if(c.kind==='table'){const t=this.tables[c.id];return[t.x+.64,t.z+.10,-Math.PI/2-.15];}if(c.kind==='station'){const s=STAND[c.id],o=a.role==='barista'||a.role==='chef'?-.30:a.role==='player'?0:.30;return s.side?[s.at[0],s.at[1]+o,s.face]:[s.at[0]+o,s.at[1],s.face];}return[...BIN.at,BIN.face];}
  release(a){for(const s of this.stations){if(s.resStart===a.id)s.resStart=null;if(s.resPick===a.id)s.resPick=null;}for(const t of this.tables)if(t.resClean===a.id)t.resClean=null;for(const c of this.customers)if(c.resOrder===a.id)c.resOrder=null;}
  updateAgent(a,dt){
    if(a.action){a.moving=false;if((a.action.t+=dt)>=a.action.total)this.complete(a);return;}
    if(a.passive){a.moving=false;return;}
    if(!a.queue.length&&(a.role!=='player'||this.autopilot)){const t=this.pickTask(a);if(t)a.queue.push(t);}
    if(a.queue.length){const q=a.queue[0],p=this.spot(q,a);if(walk(a,this.nav,p[0],p[1],a.speed,dt)){a.yaw=p[2];a.queue.shift();this.interact(a,q);}}
    else if(a.role==='player'){if(!a.hand)a.moving=false;}
    else if(walk(a,this.nav,a.home[0],a.home[1],a.speed*.6,dt)&&!a.idle)a.yaw=0;}
  begin(a,type,total,target){a.action={type,t:0,total,target};return true;}
  // what would happen if this agent used that thing right now
  offer(a,c){if(c.kind==='table'){const t=this.tables[c.id],g=t&&t.customer;if(!t)return null;if(g&&g.state==='wantOrder'&&this.can(a,'order'))return'order';if(g&&g.state==='waitFood'&&this.can(a,'deliver')&&g.order.some(o=>!o.delivered&&a.carry.includes(o.item)))return'deliver';if(!g&&t.dirty&&this.can(a,'clean'))return'clean';}
    else if(c.kind==='station'){const s=this.stationById[c.id];if(s){const w=this.openDemand();if((this.can(a,'pickup')&&a.carry.length<a.cap&&s.ready.some(k=>w[k]>0))||(this.can(a,'start')&&this.nextItemFor(s,a)))return'station';}}
    else if(a.carry.length)return'bin';return null;}
  interact(a,c){this.release(a);const o=this.offer(a,c);if(o==='order')return this.begin(a,'order',R.act.order,c);if(o==='deliver')return this.begin(a,'deliver',R.act.deliver,c);if(o==='clean')return this.begin(a,'clean',a.cleanTime,c);if(o==='station')return this.begin(a,'station',R.act.station,c);
    if(o==='bin'){this.stats.wasted+=a.carry.length;a.carry.length=0;this.fx.push({type:'trash',x:BIN.x,z:BIN.z});return true;}if(a.role==='player')this.fx.push({type:'nope',x:a.x,z:a.z,target:c});return false;}
  complete(a){const{type,target}=a.action;a.action=null;
    if(type==='order'){const c=this.tables[target.id].customer;if(c&&c.state==='wantOrder')this.takeOrder(c);}
    else if(type==='deliver'){const c=this.tables[target.id].customer;if(c&&c.state==='waitFood')this.deliver(a,c);}
    else if(type==='clean'){const t=this.tables[target.id];t.dirty=false;t.resClean=null;this.fx.push({type:'clean',x:t.x,z:t.z});}
    else if(type==='station'){const s=this.stationById[target.id];
      if(this.can(a,'pickup')){const w=this.openDemand();let got=false;for(let i=0;i<s.ready.length&&a.carry.length<a.cap;){const k=s.ready[i];if(w[k]>0){a.carry.push(k);s.ready.splice(i,1);w[k]--;got=true;}else i++;}if(got)this.fx.push({type:'pickup',x:s.x,z:s.z});}
      if(this.can(a,'start')){const k=this.nextItemFor(s,a);if(k){const m=ITEM[k];s.job={item:k,t:0,total:m.prep*R.stationSpeed[s.level-1]*a.prepMult};this.stats.costs=cents(this.stats.costs+m.cost);this.fx.push({type:'start',x:s.x,z:s.z,station:s.id});}}}}
  pickTask(a){const me=a.role==='player',w=a.role==='waiter'||a.role==='runner';
    if(me||w){if(a.carry.length){const c=this.customers.find(q=>q.state==='waitFood'&&q.order.some(o=>!o.delivered&&a.carry.includes(o.item)));return c?{kind:'table',id:c.table.id}:{kind:'bin',id:0};}
      if(a.carry.length<a.cap){const d=this.openDemand(),s=this.stations.find(q=>!q.resPick&&q.ready.some(k=>d[k]>0));if(s){s.resPick=a.id;return{kind:'station',id:s.id};}}}
    if(me||a.role==='barista'||a.role==='chef')for(const u of this.unmet()){if(a.role==='chef'&&ITEM[u.item].cat!=='food')continue;const s=this.stationById[ITEM[u.item].station];if(s&&!s.job&&!s.resStart&&s.ready.length<R.stationReadyMax){s.resStart=a.id;return{kind:'station',id:s.id};}}
    if(me||a.role==='waiter'){const c=this.customers.find(q=>q.state==='wantOrder'&&!q.resOrder);if(c){c.resOrder=a.id;return{kind:'table',id:c.table.id};}}
    if(me||a.role==='busser'){const t=this.tables.find(q=>q.dirty&&!q.customer&&!q.resClean);if(t){t.resClean=a.id;return{kind:'table',id:t.id};}}
    return null;}
}
