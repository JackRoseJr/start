// Shows the day's service: moves the people, lays plates and cups on tables and trays, and lets things steam.
import * as THREE from 'three';
import {person,carry,lookFor,friendFor,staffLook,PLAYERS} from './cast.js';
import {make,has} from './geo.js';
import {ITEM} from './data.js';
import {STAND,TABLES,COUNTER,ROOM,DOOR} from './plan.js';
const{sin,cos,PI,min,max,abs,hypot,atan2,exp,random}=Math,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
const angTo=(a,b,k)=>{let d=(b-a)%(PI*2);if(d>PI)d-=PI*2;if(d<-PI)d+=PI*2;return a+d*k;};
const V=new THREE.Vector3(),W=new THREE.Vector3();
const HOT=new Set(['espresso','latte','cappuccino','americano','mocha','hotchoc','chai','greentea','matcha','tomatosoup','pumpkinsoup','grilledcheese','panini','waffle','cinnamonroll','croissant']);
const GRIP={espresso:.045,latte:.055,cappuccino:.055,americano:.055,mocha:.055,hotchoc:.06,chai:.07,greentea:.05,matcha:.055,smoothie:.08,frappe:.08,icedlatte:.075,coldbrew:.075,orangejuice:.075,lemonade:.075};
export class Show{
  constructor(world,opts={}){this.w=world;this.g=new THREE.Group();world.scene.add(this.g);this.staff=new Map();this.guests=new Map();this.items=new Map();this.dirt=[];this.o=opts;this.t=0;this.puffT=0;this.walkers=[];world.people=[];}
  clear(){for(const m of[this.staff,this.guests]){for(const p of m.values()){p.h?.dispose();p.pal?.dispose();}m.clear();}for(const k of this.items.values())k.removeFromParent();this.items.clear();for(const d of this.dirt)d.removeFromParent();this.dirt.length=0;this.w.people=this.walkers.map(q=>q.h);this.sim=null;}
  begin(sim){this.clear();this.sim=sim;for(const a of sim.agents){const h=a.role==='player'?person(PLAYERS[this.o.player||0].look,0,'player'):person(staffLook(a.role,+a.id.slice(-1)),0,a.role);h.position.set(a.x,0,a.z);h.rotation.y=a.yaw;this.g.add(h);this.w.people.push(h);const p={h,a,x:a.x,z:a.z,seed:this.staff.size};if(a.role==='musician'){h.acts.seat=.735;h.acts.w.sit=h.acts.w.guitar=1;h.acts.set({sit:1,guitar:1});h.smile=.5;}if(a.role==='player')this.me=h;this.staff.set(a.id,p);}
    this.dirt=sim.tables.map(t=>{const g=make('dirty');g.position.set(t.x,.752,t.z);g.rotation.y=t.id*1.7;g.visible=false;this.g.add(g);return g;});}
  item(key,id){let g=this.items.get(key);if(g&&g.name!==id){g.removeFromParent();g=null;}if(!g){g=make(id);g.traverse(m=>{m.castShadow=false;});g.traverse(m=>{if(m.isMesh&&!/glass|ice/.test(m.name))m.castShadow=true;});this.items.set(key,g);}g.userData.on=this.t;return g;}
  // move one body toward where the rules say it is
  body(h,o,dt,sp){const dx=o.x-h.position.x,dz=o.z-h.position.z,k=1-exp(-22*dt);h.position.x+=dx*k;h.position.z+=dz*k;const v=dt>0?hypot(dx*k,dz*k)/dt:0;o._v=(o._v||0)+(v-(o._v||0))*(1-exp(-12*dt));h.speed=o.moving||o._v>.25?o._v:0;h.rotation.y=angTo(h.rotation.y,o.yaw,1-exp(-(o.moving?11:8)*dt));}
  sync(dt,cam,view){this.t+=dt;const S=this.sim,T=this.t;if(S){const w=this.w;let door=false;
      for(const p of this.staff.values()){const a=p.a,h=p.h,A=h.acts;this.body(h,a,dt);if(a.role!=='musician'){const act=a.action,to={};if(a.carry.length)to.tray=1;if(act){if(act.type==='order')to.order=1;else if(act.type==='clean')to.clean=1;else if(act.type==='deliver')to.give=1;else to.work=1;}if(a.role==='host'&&!a.moving){to.clasp=1;if(S.waitQ.length&&random()<dt*.12&&h.state==='idle')h.play('wave');}
          if(!act&&!a.moving&&!a.carry.length&&!a.queue.length&&a.role!=='player'&&a.role!=='host')to.clasp=(p.seed%2);A.set(to);h.smile=a.role==='host'?.8:.4;h.look=!act&&!a.moving?.35*sin(T*.23+p.seed*2):0;}
        h.visible=!(view==='first'&&a.role==='player');this.show(h,dt,cam);
        a.carry.forEach((id,i)=>{const n=a.carry.length,g=this.item(a.id+'|'+i,id),q=h.props?.tray;if(!q){g.visible=false;return;}if(g.parent!==q){q.add(g);}const R=n===1?0:n===2?.083:.092,an=i/n*PI*2+.5;g.position.set(R*cos(an),.007,R*sin(an));g.scale.setScalar(n>2?.82:.95);g.rotation.y=i*1.3;g.visible=view!=='first'||a.role!=='player';});}
      const seen=new Set();for(const c of S.customers){seen.add(c.id);let p=this.guests.get(c.id);if(!p){p={h:person(lookFor(c.type,c.variant),c.variant,null)};p.h.position.set(c.x,0,c.z);p.h.rotation.y=c.yaw;p.st=c.variant;this.g.add(p.h);w.people.push(p.h);if(c.pal&&this.o.pals!==false){const l=friendFor(c.type,c.pal.variant,lookFor(c.type,c.variant));p.pal=person(l,c.pal.variant,null);p.pal.position.set(c.pal.x,0,c.pal.z);this.g.add(p.pal);w.people.push(p.pal);}this.guests.set(c.id,p);}
        for(const[h,o,who]of[[p.h,c,0],[p.pal,c.pal,1]]){if(!h||!o)continue;if(abs(o.x-DOOR.x)<1.15&&abs(o.z-DOOR.z)<.9)door=true;const seated=o.seated&&c.state!=='leaving';this.body(h,o,dt);const A=h.acts,to={},s=(c.variant+who*5)%4,it=c.order[who]||null,all1=c.order.length===1||!c.pal;
          if(seated){to.sit=1;h.position.y=0;if(c.state==='deciding')to.menu=who?0:1,to.table=who?1:0;else if(c.state==='eating'){const id=(c.order[who]||c.order[0])?.item;if(who&&c.order.length<2)to.table=1;else{to.sip=1;A.food=ITEM[id]?.cat==='food';}}else{const imp=c.patience<.34;if(s===1&&!imp)to.phone=1;else if(s===2&&!imp)to.chin=1;else to.table=1;if(c.state==='wantOrder'&&!who)to.table=1,to.phone=0,to.chin=0;}
            h.talk=!!c.pal&&(c.state==='waitFood'||c.state==='eating'||c.state==='wantOrder')&&sin(T*.45+c.id)*(who?1:-1)>.15;h.look=c.pal?(who?-.55:.55)*(h.talk||sin(T*.3+c.id)>0?1:.2)*-1:.25*sin(T*.2+c.id);}
          else{if(c.state==='queue'&&!o.moving){if(s===1)to.phone=1;h.look=.3*sin(T*.4+c.id);}else h.look=0;}
          h.smile=c.mood==='happy'?.95:c.mood==='angry'?-.1:c.state==='eating'?.7:c.patience<.3?0:.3;if(c.mood==='happy'&&c.state==='leaving'&&!p.waved&&!who&&o.moving&&c.variant%3===0){p.waved=1;h.play('wave');}A.set(to);this.show(h,dt,cam);}
        // plates and cups
        if(c.table)c.order.forEach((q,i)=>{if(!q.delivered)return;const g=this.item('c'+c.id+'|'+i,q.item),who=c.pal&&i===1&&p.pal?1:0,t=c.table,h=who?p.pal:p.h,A=h.acts;if(g.parent!==this.g)this.g.add(g);let x,z;if(who){x=t.x-.17;z=t.z+.13;}else{x=t.x-.13+(i&&!who?.26:0);z=t.z-.17;}g.position.set(x,.752,z);g.rotation.set(0,(c.id*1.7+i*2)%6,0);g.scale.setScalar(1);const lead=who?1:0;
            if(c.state==='eating'&&i===lead&&!A.food&&A.held&&h.mv){const k=GRIP[q.item]||.05;V.copy(A.gripAt).applyAxisAngle(W.set(0,1,0),h.rotation.y).add(h.position);g.position.set(V.x,V.y-k,V.z);g.rotation.set(0,h.rotation.y,0);g.rotateX(-A.tilt*.42);}
            if(c.state==='eating'&&A.food&&i===lead){const e=1-cl(c.t/(c.t0||6));g.scale.setScalar(1);for(const m of g.children)if(m.name!=='white'&&m.name!=='ceramic'&&m.name!=='walnut'){m.scale.setScalar(1-.55*e);m.position.y=.004*e;}}});}
      for(const[k,p]of this.guests)if(!seen.has(k)){for(const h of[p.h,p.pal])if(h){h.dispose();const i=w.people.indexOf(h);if(i>=0)w.people.splice(i,1);}this.guests.delete(k);}
      // finished orders waiting on the counter
      for(const s of S.stations){const q=STAND[s.id];s.ready.forEach((id,i)=>{const g=this.item(s.id+'|'+i,id),o=(i-(s.ready.length-1)/2)*.25;if(g.parent!==this.g)this.g.add(g);if(q.side)g.position.set(4.955,COUNTER+.002,q.z+o);else g.position.set(q.x+o,COUNTER+.002,-1.545);g.scale.setScalar(1);g.rotation.set(0,i,0);});const G=w.stationG?.[s.id];if(G){const j=s.job?1:0;G.position.y=COUNTER+(j?.0012*sin(T*90):0);}}
      S.tables.forEach((t,i)=>{if(this.dirt[i])this.dirt[i].visible=t.dirty;});
      for(const[k,g]of this.items)if(g.userData.on!==this.t){g.removeFromParent();this.items.delete(k);}
      for(const q of this.walkers)if(abs(q.h.position.x+8)<1.2&&abs(q.h.position.z-2)<.8)door=true;w.doorOpen=door;
      // steam from hot plates and busy machines
      if((this.puffT-=dt)<0){this.puffT=.10;for(const[k,g]of this.items)if(HOT.has(g.name)&&random()<.30){g.getWorldPosition(V);w.puff(V.x+(random()-.5)*.04,V.y+.07,V.z+(random()-.5)*.04,{s:.025,g:.12,a:.16,v:.12,l:1.5});}
        for(const s of S.stations)if(s.job&&random()<.75){const q=STAND[s.id],k={espresso:[.18,.25,.12],oven:[0,.62,0],kettle:[-.10,.25,.03],grill:[-.12,.34,.0],waffle:[-.12,.25,.05],soup:[-.24,.28,0]}[s.id];if(k){const x=q.side?q.x-k[2]:q.x+k[0],z=q.side?q.z+k[0]:q.z+k[2];w.puff(x,COUNTER+k[1],z,{s:.05,g:.26,a:.26,v:.30,l:1.6});}}}
    }
    for(const q of this.walkers){const h=q.h;q.z+=q.d*q.v*dt;if(abs(q.z)>24){q.z=-q.d*24;q.wait=2+random()*14;}if(q.wait>0){q.wait-=dt;h.visible=false;q.z=-q.d*24;continue;}h.visible=true;h.position.set(q.x,0,q.z);h.rotation.y=q.d>0?0:PI;h.speed=q.v;this.show(h,dt,cam);}}
  show(h,dt,cam){if(!h.visible){h.position.y=0;return;}const d=h.position.distanceTo(cam.position)*Math.tan(cam.fov*.00873)*3.7;h.near(d<(this.o.near??4.2));const far=d>9&&this.o.half;h._sk=(h._sk||0)+dt;if(far&&(h._n=(h._n||0)+1)%2)return;h.tick(min(.1,h._sk));h._sk=0;carry(h);}
  // passers-by outside
  async street(n){while(this.walkers.length>n){const q=this.walkers.pop();q.h.dispose();}const L=['hiker','sage','corwin','woman','keep'];for(let i=this.walkers.length;i<n;i++){const h=person(L[i%5],3+i*7,null);h.visible=false;this.w.scene.add(h);this.walkers.push({h,x:-10.0-(i%3)*.45,z:-24,d:i%2?1:-1,v:1.15+.12*(i%4),wait:i*5+1});}this.w.people=[...this.w.people.filter(p=>!p.dead&&!this.walkers.some(q=>q.h===p)),...this.walkers.map(q=>q.h)];}
  headOf(h){return h.b?.head?h.b.head.getWorldPosition(V):V.copy(h.position).setY(1.6);}
}
