/* Brutal pace: every match, whatever the rules, is faster, meaner and full of weapons. */
'use strict';
function setPace(v){Object.assign(PACE,v?{on:1,sp:1.09,dmg:1.18,shake:1.45}:{on:0,sp:1,dmg:1,shake:1})}
(()=>{
const B0={};for(const k of['damage','bodyHit','impact','throwIt','brain','modeStep','dress','arm','react','gain','weaponHit','crash','pop','end'])B0[k]=Game[k];
const HEAVY={},big=()=>HEAVY.f||(HEAVY.f=GRAPPLES.filter(i=>MV[i]&&MV[i].kind==='throw'&&!MV[i].rear&&!MV[i].fin&&MV[i].dmg>=13),HEAVY.r=SLOTS.find(s=>s[0]==='rf')[2].filter(i=>MV[i]&&MV[i].dmg>=12),HEAVY.f);
const NASTY=['He felt that in his childhood!','Somebody check the ring. Somebody check him!','That is not a wrestling move, that is a demolition permit!','You could hear that from the parking lot!','Bodies are not built for this!','No brakes tonight!','That went straight through him!','The front row is backing up!'];
Object.assign(CALLS,{});
const line=()=>NASTY[Math.random()*NASTY.length|0];
Object.assign(Game,{
 damage(w,d,part,by){return B0.damage.call(this,w,by?d*PACE.dmg:d,part,by)},
 gain(w,g){return B0.gain.call(this,w,PACE.on?g*1.35:g)},
 /* big strikes send people sliding, and the hurt ones reel */
 shove(v,x,z,k){if(!PACE.on||v.pair)return;const d=Math.hypot(x,z)||1;v.kx=x/d*k;v.kz=z/d*k},
 bodyHit(a,v,m){const d=v.dmg,r=B0.bodyHit.call(this,a,v,m);if(PACE.on&&v.dmg>d+.01&&!this.over){const h=v.dmg-d,P=v.rig.pos[m.part==='head'?BI.head:BI.chest];this.stop=Math.max(this.stop,.035+h*.012);this.shake(.03+h*.012);FX.sweat({x:P.x,y:P.y,z:P.z});if(h>1.7||m.run){this.shove(v,v.pos.x-a.pos.x,v.pos.z-a.pos.z,1.4+h*.7);FX.star({x:P.x,y:P.y,z:P.z},1.25);Snd.hit(.7+h*.12)}if(v.up&&v.dmg>45&&h>2&&v.state==='react'&&!v.after&&Math.random()<.4){v.after='stun';v.stT=1.1}}return r},
 weaponHit(w,v){const d=v.dmg;B0.weaponHit.call(this,w,v);if(PACE.on&&v.dmg>d+.01&&!this.over){this.stop=.12;this.shake(.16);this.shove(v,v.pos.x-w.pos.x,v.pos.z-w.pos.z,3.2);if(Math.random()<.35)this.say(line(),2)}},
 /* the more somebody has taken, the nastier the throw */
 throwIt(a,v,id,o={}){if(PACE.on&&MV[id]&&MV[id].kind==='throw'&&!MV[id].fin&&!o.rev&&v.dmg>26&&!this.R.fists&&Math.random()<Math.min(.62,.15+v.dmg*.006)){const f=big(),m=MV[id];if(!m.rear&&m.dmg<13&&f.length&&!/superplex|mudhole|monkeyflip|backdrop|gutstop|legcatch/.test(id))id=f[Math.random()*f.length|0];else if(m.rear&&HEAVY.r.length&&m.dmg<12)id=HEAVY.r[Math.random()*HEAVY.r.length|0]}return B0.throwIt.call(this,a,v,id,o)},
 impact(p,ev){const v=p.v,d=v.dmg;B0.impact.call(this,p,ev);if(PACE.on&&ev[1]==='slam'&&!this.over){const h=v.dmg-d;this.stop=Math.max(this.stop,.06+h*.007);this.shake(.10+h*.014);const P=v.rig.pos[BI.chest],y=World.floorAt(P.x,P.z);FX.dust({x:P.x,y:y+.05,z:P.z},1.6+h*.12);if(h>4.5){this.slow=Math.max(this.slow,.22);View.U.ca.value=Math.max(View.U.ca.value,.7);for(let i=0;i<20;i++){const a=i*.314;FX.p(P.x+Math.cos(a)*.3,y+.06,P.z+Math.sin(a)*.3,Math.cos(a)*4.2,.35,Math.sin(a)*4.2,{c:[.75,.68,.58],a:.24,add:0,k:1,s:.13,gr:1.6,g:0,L:.5,dr:3})}if(World.kind==='ring'&&y>1)for(const r of World.ropes||[])r.v+=(Math.random()-.4)*2.6;if(Math.random()<.22)this.say(line(),2)}}},
 crash(q,v,P,k,by){B0.crash.call(this,q,v,P,k,by);if(PACE.on){this.slow=Math.max(this.slow,.4);this.shake(.3);View.U.ca.value=1}},
 dress(o){B0.dress.call(this,o);const R=this.R;this.mayhem=0;if(!PACE.on||R.noStrike&&R.fists)return;this.mayhem=R.fans?0:o.rules==='hardcore'?2:1;const N=Object.keys(WPN),W=()=>N[Math.random()*N.length|0];
  if(World.kind==='ring'&&!R.arms&&!R.cage&&!R.royal&&!R.ladder){const n=o.rules==='hardcore'?3:1;for(let i=0;i<n;i++){const a=Math.random()*6.283;World.weapon(W(),Math.sin(a)*2.0,Math.cos(a)*2.0)}if(!R.tables&&!R.ladder&&!World.props.some(p=>p.type==='table'&&p.y>.5))World.table(Math.random()>.5?1.65:-1.65,-1.75,.15)}
  if(o.rules==='hardcore'&&Math.random()<.6){const t=World.props.filter(p=>p.type==='table');if(t.length)[()=>this.lightTable(t[0]),()=>this.wireTable(t[0]),()=>this.glassTable(t[0])][Math.random()*3|0]()}},
 arm(){B0.arm.call(this);this.mayT=9+Math.random()*5;this.litT=22+Math.random()*16},
 modeStep(dt){B0.modeStep.call(this,dt);
  for(const w of this.ws)if(w.kx||w.kz){if(w.pair||!w.up&&w.state!=='react'||GONE.includes(w.state)||['climb','perch','ladder','cage','cross','dive','apron'].includes(w.state)){w.kx=w.kz=0;continue}w.pos.x+=w.kx*dt;w.pos.z+=w.kz*dt;const e=Math.exp(-7*dt);w.kx*=e;w.kz*=e;if(Math.abs(w.kx)+Math.abs(w.kz)<.05)w.kx=w.kz=0;if(World.kind==='ring'&&(w.gy||0)>1){const L=RI-.2;w.pos.x=clamp(w.pos.x,-L,L);w.pos.z=clamp(w.pos.z,-L,L)}}
  if(!PACE.on||!this.fight||this.over)return;
  if(this.mayhem&&(World.kind==='ring'||World.kind==='dock')&&!this.R.cage){this.mayT-=dt;if(this.mayT<=0){this.mayT=(this.mayhem===2?6:11)+Math.random()*5;if(World.kind==='ring'&&World.weapons.filter(q=>!q.held&&q.y>1).length<(this.mayhem===2?6:3)){const K=Object.keys(WPN);this.fanThrow(K[Math.random()*K.length|0])}}
   if(this.mayhem===2||this.clock>50){this.litT-=dt;if(this.litT<=0){this.litT=30+Math.random()*20;const t=World.props.find(p=>p.type==='table'&&!p.dead&&!p.fire&&p.y>.5);if(t){this.lightTable(t);this.say('Somebody set that table on fire!',3)}}}}},
 /* nobody stands around */
 brain(w,P,dt){return B0.brain.call(this,w,P,PACE.on?dt*1.4:dt)},
});
const lie0=W.prototype.lie;W.prototype.lie=function(e){lie0.call(this,e);if(PACE.on&&Game.R&&!Game.R.ko10&&!Game.R.ten&&!Game.R.ladder&&!Game.over)this.down*=.84};
const play0=W.prototype.play;W.prototype.play=function(c,s,f,o){play0.call(this,c,s,f,o);if(PACE.on&&s==='atk')this.spd*=1.1;return this};
})();
