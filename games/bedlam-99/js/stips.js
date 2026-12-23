/* Fifty-odd match types. Each one is a set of rules the engine enforces, not just a name. */
'use strict';
const V2='1v1',ST=(id,g,n,d,R={},o={})=>({id,g,n,d,R,n0:o.n||2,teams:o.teams||null,type:o.type||V2,venue:o.venue||null,rules:o.rules||'normal',cage:R.cage});
const STIPL=[
 // against the clock
 ST('iron5','Clock','Iron Shift: 5 minutes','Most falls when the clock hits zero. A tie goes to the next fall.',{timed:{t:300,mode:'falls'}}),
 ST('iron10','Clock','Iron Shift: 10 minutes','The long version. Pace yourself.',{timed:{t:600,mode:'falls'}}),
 ST('bo3','Clock','Best of three','First to two falls. You both get up and go again.',{falls:2}),
 ST('bo5','Clock','Best of five','First to three falls.',{falls:3}),
 ST('beat','Clock','Beat the Bell','Win inside two minutes, or the second brawler takes it.',{timed:{t:120,mode:'def'}}),
 ST('cards','Clock','Judges\' Scorecards','Three minutes. Every bit of damage is a point, and falls are worth twenty five.',{timed:{t:180,mode:'pts'},pts:1}),
 ST('minute','Clock','Golden Minute','Sixty seconds. Whoever dishes out the most damage wins.',{timed:{t:60,mode:'pts'},pts:1,hc:true}),
 ST('rounds','Clock','Five Rounds','Five one-minute rounds with a breather between them. Points decide it.',{timed:{t:300,mode:'pts'},pts:1,rounds:60}),
 ST('lastfall','Clock','Last Fall Counts','Four minutes. Only the final fall matters.',{timed:{t:240,mode:'last'}}),
 ST('shift','Clock','Graveyard Shift','Five minutes, three brawlers, falls count anywhere, last one to score wins.',{timed:{t:300,mode:'last'},hc:true},{n:3,type:'3',venue:'bk:any'}),
 // how it ends
 ST('standing','Finish','Last One Standing','No pins. Keep them down for a count of ten.',{noPin:1,noTap:1,ko10:1,hc:true}),
 ST('tap','Finish','Submission Only','Holds end it. Nothing else does.',{noPin:1,tapOnly:1}),
 ST('knockout','Finish','Knockout','Empty the health bar to win. No pins, no holds.',{noPin:1,noTap:1,hp:100}),
 ST('finonly','Finish','Finish It Properly','A pin only counts right after a finisher.',{finPin:1,noTap:1,start:1}),
 ST('firstfin','Finish','First Finisher Wins','Land one and the match is over.',{noPin:1,noTap:1,firstFin:1}),
 ST('sumo','Finish','First to the Floor','Throw them over the top. Touch the floor and you lose.',{noPin:1,noTap:1,dumps:1,floor:1,noCross:1}),
 ST('hill','Finish','King of the Furnace','Stand alone in the circle for thirty seconds in all.',{noPin:1,noTap:1,hill:30}),
 ST('keep','Finish','Keep Away','Wear the belt for forty seconds. Slam the wearer to take it.',{noPin:1,noTap:1,keep:40}),
 ST('onecount','Finish','One Count','The referee has somewhere to be. One is enough.',{cnt:1}),
 ST('quit','Finish','Iron Will','A submission or a ten count. Pins mean nothing.',{noPin:1,tapOnly:1,ko10:1,hc:true}),
 // the ring itself is the problem
 ST('livewire','Danger','Live Wire','The ropes are electrified. Do not touch them.',{elec:1}),
 ST('noropes','Danger','No Ropes','They took the ropes away. Run too far and you fall off.',{noropes:1}),
 ST('dynamite','Danger','Dynamite Corners','Every corner is wired. Whip somebody into one.',{corners:1,hc:true}),
 ST('inferno','Danger','Inferno','The ring is on fire. First one thrown into it loses.',{noPin:1,noTap:1,dumps:1,floor:1,noCross:1,fire:1}),
 ST('bomb','Danger','Ticking Ring','The whole ring goes off every minute. Be somewhere else, or be lucky.',{bomb:60}),
 ST('blackout','Danger','Blackout','One spotlight, and it only follows the fight.',{dark:1}),
 ST('fog','Danger','Fog Night','You can see about two arms\' lengths.',{fog:1}),
 ST('frozen','Danger','Frozen Mat','The furnace is off. Nobody can stop or turn.',{ice:1}),
 ST('powder','Danger','Powder Keg Tables','The tables explode.',{tables:true,blast:1,hc:true},{rules:'tables'}),
 ST('junkcage','Danger','Cage Full of Junk','A steel cage with a yard sale inside it.',{cage:true,hc:true,arms:['chair','pipe','sign','plank','bin']},{rules:'cage'}),
 ST('hotcage','Danger','Hot Cage','The cage is live. Climb between the jolts.',{cage:true,elec:1,hc:true},{rules:'cage'}),
 ST('sink','Danger','Everything and the Sink','Ladders, tables, chairs, and a belt over the ring.',{ladder:true,hc:true,arms:['chair','chair','pipe','plank'],xtables:1},{rules:'ladder'}),
 // bring something
 ST('chairs','Weapons','Musical Chairs','Chairs everywhere. Everything hurts more with one.',{hc:true,arms:['chair','chair','chair','chair','chair'],armsx:1.4}),
 ST('pipes','Weapons','Plumbers\' Convention','Lead pipes and nothing else.',{hc:true,arms:['pipe','pipe','pipe','pipe'],armsx:1.4}),
 ST('signs','Weapons','Road Works','Expect delays. Expect signs.',{hc:true,arms:['sign','sign','sign','sign'],armsx:1.4}),
 ST('trash','Weapons','Trash Night','It is collection day at the Foundry.',{hc:true,arms:['bin','bin','bin','bin'],armsx:1.4}),
 ST('lumber','Weapons','Lumber Yard','Planks and tables. They all break.',{hc:true,arms:['plank','plank','plank','plank','plank','plank'],armsx:1.3,xtables:1}),
 ST('drill','Weapons','Fire Drill','Extinguishers for everyone.',{hc:true,arms:['ext','ext','ext','ext'],armsx:1.2}),
 // rules with an attitude
 ST('fists','House rules','Bar Fight','No throws, no holds. Punch and kick in the lounge until somebody drops.',{noPin:1,noTap:1,fists:1,hp:100,hc:true},{venue:'bk:lounge'}),
 ST('mat','House rules','Mat Rules','No striking. Throws, holds and pins only.',{noStrike:1}),
 ST('counter','House rules','Counter Culture','Everybody reverses everything.',{ctr:3}),
 ST('frenzy','House rules','Finisher Frenzy','Finishers recharge every few seconds.',{fins:7}),
 ST('fast','House rules','Fast Forward','The same match, a third faster.',{speed:1.35}),
 ST('slow','House rules','Molasses','Everything takes longer, including the pain.',{speed:.72,ctr:1.5}),
 ST('minis','House rules','Small Packages','Everyone is four feet tall and furious.',{scale:1.24}),
 ST('giants','House rules','Giants\' Night','Everyone is seven feet tall.',{scale:2.14}),
 ST('wheel','House rules','Wheel of Misfortune','A new rule every twenty five seconds.',{wheel:25,hc:true}),
 // numbers
 ST('h12','Numbers','Handicap: one on two','One brawler against two, all in at once.',{hc:true},{n:3,type:'tag',teams:[0,1,1]}),
 ST('h13','Numbers','Handicap: one on three','Bad odds.',{hc:true},{n:4,type:'tag',teams:[0,1,1,1]}),
 ST('h23','Numbers','Handicap: two on three','You have a friend. They have two.',{hc:true},{n:5,type:'tag',teams:[0,1,0,1,1]}),
 ST('trios','Numbers','Trios Brawl','Three on three, no tags, no waiting.',{hc:true},{n:6,type:'tag',teams:[0,1,0,1,0,1]}),
 ST('six','Numbers','Six-Pack Elimination','Six in, one out at a time.',{elim:true},{n:6,type:'6',teams:[0,1,2,3,4,5],rules:'elim'}),
 ST('gauntlet','Numbers','The Gauntlet','Beat five opponents, one after another.',{elim:true,queue:4,qteam:1,hc:true},{rules:'elim'}),
 ST('survival','Numbers','Survival','They keep coming until you lose. How many can you beat?',{elim:true,queue:99,qteam:1,endless:1,hc:true},{rules:'elim'}),
 ST('rum10','Numbers','Ten-Man Pile-Up','Ten entrants, over the top rope, a new one every fifteen seconds.',{royal:true,queue:6,every:15},{n:4,type:'royal',teams:[0,1,2,3],rules:'royal'}),
 ST('rum20','Numbers','Twenty-Man Pile-Up','Twenty entrants. Bring a sandwich.',{royal:true,queue:16,every:12},{n:4,type:'royal',teams:[0,1,2,3],rules:'royal'}),
 ST('rum30','Numbers','Thirty-Man Pile-Up','Thirty entrants. The whole locker room, and then some.',{royal:true,queue:26,every:10},{n:4,type:'royal',teams:[0,1,2,3],rules:'royal'}),
 ST('jacks','Numbers','Lumberjacks','Four brawlers guard the floor. Fall out and they throw you back in.',{jacks:4,hc:true},{n:6,type:'jacks',teams:[0,1,-5,-5,-5,-5]}),
 ST('relay','Numbers','Relay Tag','Partners swap every twenty five seconds, ready or not.',{relay:25,team:true},{n:4,type:'team',teams:[0,1,0,1]}),
],STIPS=Object.fromEntries(STIPL.map(s=>[s.id,s]));
const WHEEL=[['Live ropes',{elec:1}],['Frozen mat',{ice:1}],['Finisher frenzy',{fins:6}],['Fast forward',{speed:1.35}],['Molasses',{speed:.75}],['One count',{cnt:1}],['No throws',{fists:1}],['No strikes',{noStrike:1}],['Counter culture',{ctr:3}],['Dynamite corners',{corners:1}],['Blackout',{dark:1}]];
const iceOn=v=>{const m=World.matTop;if(!m||World.kind!=='ring')return;m.color.set(v?'#a8dcf0':'#ffffff');m.roughness=v?.07:.82;m.envMapIntensity=v?1.4:1;m.needsUpdate=true};
const G0={canPin:Game.canPin,fall:Game.fall,modeStep:Game.modeStep,brain:Game.brain,damage:Game.damage,counterOdds:Game.counterOdds,grapple:Game.grapple,attack:Game.attack,pick:Game.pick,impact:Game.impact,action:Game.action,end:Game.end,holdIt:Game.holdIt,weaponHit:Game.weaponHit,eliminate:Game.eliminate,refStep:Game.refStep};
Object.assign(Game,{queue:[],
 canPin(a,v){const R=this.R;return!R.noPin&&!a.jack&&!v.jack&&(!R.finPin||v.finT&&this.time-v.finT<9)&&G0.canPin.call(this,a,v)},
 canTap(a,v){const R=this.R;return R.tapOnly?true:!R.noTap&&this.canPin(a,v)},
 end(){this.queue=[];this.busySpawn=0;this.R=this.R||{};UI.score?.('');G0.end.call(this)},
 /* ---- build the hazard ---- */
 dress(o){const R=this.R,g=World.g;this.queue=[];this.fires=[];this.bT=0;this.wT=0;this.lastFall=null;if(!this.stip)return;
  if(R.scale)o.picks=o.picks.map(l=>Object.assign({},l,{h:R.scale*(1+(l.h-1.86)*.35),hd:R.scale<1.5?1:-.6,hn:R.scale<1.5?.8:l.hn,ft:R.scale<1.5?.8:l.ft}));
  if(R.arms){const ring=World.kind==='ring',L=ring?RI-.7:2.6;R.arms.forEach((k,i)=>{const a=i/R.arms.length*6.283+.5;World.weapon(k,Math.sin(a)*L*.8,Math.cos(a)*L*.8)})}
  if(R.xtables){World.table(-1.6,-1.7,.1);World.table(1.6,1.6,.3)}
  if(R.noropes&&World.ropes){const G=new Set(World.ropes.map(r=>r.G));g.traverse(m=>{if(m.isMesh&&G.has(m.geometry))m.visible=false})}
  if(R.dark)this.lightsOut(true);
  if(R.fog){View.S.fog=new THREE.Fog('#8a8f98',2.2,9.5);const q=View.S.background=new THREE.Color('#8a8f98');World.crowdM?.uniforms.Z?.value.set(q.r,q.g,q.b,.9)}
  if(R.ice)iceOn(1);
  if(R.fire||R.elec)this.edge();if(R.corners)this.charges();
  if(R.hill){const m=World.add(new THREE.RingGeometry(1.18,1.34,48),new THREE.MeshBasicMaterial({color:new THREE.Color(3,1.1,.3),toneMapped:false,transparent:true,opacity:.85,depthWrite:false}),0,(World.kind==='ring'?RH:0)+.012,0,{rx:-Math.PI/2,cast:false,recv:false});World.anim.push(()=>{m.material.opacity=.55+.3*Math.sin(World.t*4);return 1})}
  if(R.queue){const used=new Set(o.picks.map(l=>l.id)),pool=ROSTER.filter(l=>!used.has(l.id)&&(!R.masked||l.lucha)).sort(()=>Math.random()-.5),n=R.endless?40:R.queue;for(let i=0;i<n;i++)this.queue.push({l:pool[i]||UI.all()[Math.random()*UI.all().length|0],team:R.qteam??(10+i)})}},
 lightsOut(on){const g=World.g;if(on){if(this.dim)return;this.dim=[];View.S.environment=View.envB;World.crowdM?.uniforms.Z?.value.set(.004,.004,.008,.88);g.traverse(l=>{if(l.isLight&&l!==World.lamp0){this.dim.push([l,l.intensity]);l.userData.dim=l.intensity;l.intensity*=.07}});const s=this.lamp=World.lamp0||World.spot('#fff4e0',110,0,7,0,0,0,0,.24,.6);s.intensity=110;World.anim.push(()=>{if(!s.parent||this.lamp!==s)return 0;const c=this.cam;s.position.set(c.tx+.5,World.kind==='ring'?8.4:5.4,c.tz+.6);s.target.position.set(c.tx,0,c.tz);for(const[l,v]of this.dim||[])l.intensity=Math.min(l.intensity,v*.07);return 1})}else if(this.dim){View.S.environment=World.envR||View.envT;World.crowdM?.uniforms.Z?.value.set(0,0,0,0);for(const[l,v]of this.dim)l.intensity=v;this.dim=null;if(this.lamp===World.lamp0){if(this.lamp)this.lamp.intensity=0}else this.lamp?.removeFromParent();this.lamp=null}},
 flames(){const m=new THREE.ShaderMaterial({uniforms:{T:{value:0}},vertexShader:'varying vec2 v;varying float d;void main(){v=vec2(position.x+position.z*1.7,uv.y);d=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform float T;float h(vec2 p){return fract(sin(dot(p,vec2(41.,289.)))*45758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec2 p=vec2(v.x*2.6,v.y*1.9-T*2.1);float a=n(p)*.55+n(p*2.1+vec2(3.,-T*.9))*.3+n(p*4.3+vec2(0.,-T*1.6))*.15;float e=a+.50-v.y*1.12;float k=smoothstep(.42,.80,e);if(k<.01)discard;vec3 c=mix(vec3(1.6,.16,.02),vec3(3.6,1.35,.18),smoothstep(.45,.75,e));c=mix(c,vec3(4.6,3.4,1.5),smoothstep(.78,1.05,e));gl_FragColor=vec4(c*k,k*.55);}`,transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});
  const E=RI*1.17,H=1.25;for(const o of[0,.16])for(let i=0;i<4;i++){const g=new THREE.PlaneGeometry((E+o)*2,H,1,1);g.translate(0,H/2-.02,E+o);g.rotateY(i*Math.PI/2);const f=new THREE.Mesh(g,m);f.position.y=RH-.22-o*1.4;f.frustumCulled=false;World.g.add(f)}
  for(const s of[-1,1]){const l=new THREE.PointLight('#ff7a2a',16,9,1.6);l.position.set(s*E,RH+.5,s*E*.4);World.g.add(l);World.anim.push(()=>{if(!l.parent)return 0;l.intensity=13+Math.sin(m.uniforms.T.value*11+s)*3+Math.random()*3;return 1})}
  World.anim.push(dt=>{m.uniforms.T.value+=dt;return this.R.fire?1:0})},
 edge(){const R=this.R;if(World.kind!=='ring'&&!World.caged)return;if(R.fire)this.flames();const E=World.caged?World.CG:RI;World.anim.push(dt=>{if(!this.R.fire&&!this.R.elec)return 0;const n=this.R.fire?70:14;for(let i=0;i<n*dt+Math.random();i++){const s=Math.random()*4|0,u=(Math.random()*2-1)*E,x=s<2?u:(s===2?E:-E),z=s<2?(s?E:-E):u;if(this.R.fire)FX.p(x*1.16,RH-.05,z*1.16,(Math.random()-.5)*.3,1.2+Math.random()*1.4,(Math.random()-.5)*.3,{c:[4.4,1.5,.3],s:.20,g:.9,L:.7,gr:-1,a:.5});else FX.p(x,RH+[.5,.86,1.22][Math.random()*3|0],z,(Math.random()-.5)*2,Math.random()*1.4,(Math.random()-.5)*2,{c:[1.4,3,6],s:.014,k:-1,g:-5,L:.3})}return 1})},
 charges(){if(this.cb||World.kind!=='ring')return;this.cb=World.corners.map(c=>{const g=new THREE.Group();World.box(.24,.34,.24,std('#b8201a',.5),0,0,0,{to:g});World.box(.26,.05,.26,std('#17130f',.6),0,.05,0,{to:g});const b=World.add(new THREE.SphereGeometry(.045,10,8),glow('#ff3a1f',5),0,.22,0,{to:g,cast:false});g.position.set(c.x*1.02,RH+.62,c.z*1.02);World.g.add(g);return{c,g,b,up:1}});World.anim.push(()=>{for(const q of this.cb||[])q.b.visible=q.up&&Math.sin(World.t*9)>0;return this.cb?1:0})},
 /* ---- things going off ---- */
 boom(x,y,z,r,d,by,own){const P={x,y:y+.4,z,f:y};for(let i=0;i<60;i++)FX.p(x+(Math.random()-.5)*.5,y+.3,z+(Math.random()-.5)*.5,(Math.random()-.5)*5,1+Math.random()*4,(Math.random()-.5)*5,{c:[5,2,.5],s:.26,g:-1,L:.7,gr:-.6,a:.6});FX.sparks(P,60);FX.dust(P,2.4);Snd.pyro();this.shake(.34);View.U.flash.value=.55;this.pop(1.1);for(const w of this.ws){if(GONE.includes(w.state)||w.state==='apron'||Math.hypot(w.pos.x-x,w.pos.z-z)>r||Math.abs((w.gy||0)-y)>.6)continue;if(w.pair||w===own)continue;this.damage(w,d,'body',by&&by!==w?by:undefined);if(w.up||w.state==='free'){w.whipped=false;if(w.weapon)this.dropW(w);w.yaw=Math.atan2(x-w.pos.x,z-w.pos.z);w.play(CL.flip,'react',.04)}}},
 shock(w,d=7){if(w.zT>this.time)return;w.zT=this.time+2.4;const P=w.rig.pos[BI.chest];FX.sparks(P,70,[1.6,3.4,6.5]);Snd.metal(.5);if(Snd.ok()){const t=Snd.A.currentTime;Snd.noise(t,.35,'bandpass',3200,2,.9);Snd.tone(t,.35,120,90,.6,'square')}w.b.u.uFlash.value=1.4;this.shake(.08);UI.tag(w,this.R.fire?'Burned':'Zapped');this.damage(w,d,'body',w.foe||undefined);w.whipped=false;w.vx=w.vz=0;if(w.weapon)this.dropW(w);const k=RI-.75;w.pos.x=clamp(w.pos.x,-k,k);w.pos.z=clamp(w.pos.z,-k,k);w.play(CL.stagger,'react',.05);w.after='stun';w.stT=1.5;this.pop(.6)},
 /* ---- scoring ---- */
 addScore(team,n){this.sc=this.sc||{};this.sc[team]=(this.sc[team]||0)+n;this.board()},
 board(){const R=this.R,t=[...new Set(this.ws.filter(w=>!w.jack).map(w=>w.team))],S=this.sc||{};if(R.falls||R.timed&&R.timed.mode!=='def'||R.hill||R.keep)UI.score(t.length===2?t.map(i=>Math.floor(S[i]||0)).join(' to '):t.map(i=>Math.floor(S[i]||0)).join(' / '));else if(this.queue.length)UI.score(R.endless?(this.beat||0)+' beaten':this.queue.length+' still to come')},
 arm(){this.sc={};this.cb0=null;this.beat=0;this.eT=this.R.every||0;this.rlT=this.R.relay||0;this.rdN=1;const R=this.R;for(const w of this.ws){if(R.start)w.stock=1;if(R.fins)w.stock=1}
  if(R.jacks){const H=[[-4.6,0],[4.6,0],[0,4.7],[0,-4.6]];this.ws.slice(2).forEach((w,i)=>{w.jack=1;w.team=-5;w.legal=false;w.home=H[i];w.pos.set(H[i][0],0,H[i][1]);w.yaw=Math.atan2(-H[i][0],-H[i][1])});this.ws.slice(0,2).forEach((w,i)=>{w.pos.set(i?1.25:-1.25,0,0);w.yaw=i?-Math.PI/2:Math.PI/2})}
  if(R.keep){this.keeper=null}},
 fall(a,how,v){const R=this.R;if(this.over)return;if(!R.falls&&!(R.timed&&(R.timed.mode==='falls'||R.timed.mode==='last'||R.timed.mode==='pts')))return G0.fall.call(this,a,how,v);
  if(R.timed?.mode==='pts'&&R.pts){this.addScore(a.team,25)}else this.addScore(a.team,1);this.lastFall=a;Snd.bell(1);this.pop(1);this.mark(2.2);if(R.falls&&this.sc[a.team]>=R.falls||this.sudden)return this.win(a,this.sudden?'the deciding fall':this.sc[a.team]+' falls',v);
  UI.call(R.timed?.mode==='last'?a.l.name+' leads!':'Fall!',1);this.say(LINE('elim2',a.l.name),3);if(this.ref){this.ref.count=0;this.ref.goto=null}UI.count(0);if(a.state==='pinA')a.play(CL.rolloff,'react',.15);for(const w of this.ws){w.dmg*=.62;w.beat=0;w.finT=0}if(v){v.lie(.6);v.faceUp=true;v.fresh=this.time+2}},
 timeUp(){const R=this.R,T=R.timed;if(T.mode==='def'){UI.call('Time!',1);return this.win(this.ws[1],'surviving the bell')}const L=[...new Set(this.ws.map(w=>w.team))].sort((a,b)=>(this.sc[b]||0)-(this.sc[a]||0));
  if(T.mode==='last'){if(this.lastFall)return this.win(this.lastFall,'scoring the last fall')}else if((this.sc[L[0]]||0)>(this.sc[L[1]]||0)+(T.mode==='pts'?.5:0)){const w=this.ws.filter(q=>q.team===L[0]).sort((a,b)=>(b.up?1:0)-(a.up?1:0))[0];if(w.pair){const p=w.pair;this.unpair(p);p.a.free();p.v.lie(2)}return this.win(w,T.mode==='pts'?Math.floor(this.sc[L[0]])+' points to '+Math.floor(this.sc[L[1]]||0):this.sc[L[0]]+' falls to '+(this.sc[L[1]]||0))}
  if(!this.sudden){this.sudden=1;UI.call('Sudden death!',1.4);this.say('No winner yet! The next fall takes it!',4);this.R={...R,noPin:0,noTap:0}}},
 damage(w,d,part,by){const R=this.R||{};if(by&&R.armsx&&by.move?.kind!=='weapon')d*=.82;const r=G0.damage.call(this,w,d,part,by);if(by&&R.pts&&by.team!==w.team)this.addScore(by.team,r);if(R.hp&&w.dmg>=R.hp&&!this.over&&this.fight&&by&&by.team!==w.team&&!w.koed){w.koed=1;setTimeout(()=>{if(this.live&&!this.over){this.pop(1.2);this.mark(3);this.fall(by,'knockout',w)}},260)}return r},
 weaponHit(w,v){const q=w.weapon,k=this.R.armsx;if(k&&q&&!q.x2){q.x2=1;q.dmg*=k}return G0.weaponHit.call(this,w,v)},
 counterOdds(v,a,b){return G0.counterOdds.call(this,v,a,b)*(this.R.ctr||1)},
 grapple(w,f,d,r){if(this.R.fists||w.jack){UI.tag(w,'No grappling');return w.play(CL.counter,'react',.08)}return G0.grapple.call(this,w,f,d,r)},
 holdIt(a,v,id){if(this.R.fists)return;return G0.holdIt.call(this,a,v,id)},
 attack(w,f,d){if(this.R.noStrike&&!w.weapon){UI.tag(w,'No strikes');return w.play(CL.counter,'react',.08)}return G0.attack.call(this,w,f,d)},
 impact(p,ev){const R=this.R,v=p.v,a=p.a;G0.impact.call(this,p,ev);if(this.over)return;if(ev[1]==='slam'){if(R.firstFin&&p.m.fin)return this.fall(a,'the first finisher',v);if(R.keep&&this.keeper===v){this.take(a)}else if(R.keep&&!this.keeper)this.take(a)}},
 take(w){if(this.keeper)this.keeper.b.belt(null);this.keeper=w;w.b.belt(this.o.belt||'world');UI.tag(w,'Has the belt');this.pop(.6);Snd.bell(1)},
 action(w,f){if(w.jack)return;if(this.R.noCross&&w.gy>1&&World.kind==='ring'){const n=Math.abs(w.pos.x)>RI-.75||Math.abs(w.pos.z)>RI-.75,c=World.corners.some(c=>Math.hypot(c.x-w.pos.x,c.z-w.pos.z)<1.15);if(n&&!c&&!(f&&f.state==='down'&&w.dist(f)<1.7))return}return G0.action.call(this,w,f)},
 pick(w){if(w.jack){let b=null,d=1e9;for(const o of this.ws)if(!o.jack&&(o.gy??1)<.5&&!GONE.includes(o.state)&&!o.pair&&w.dist(o)<d){d=w.dist(o);b=o}return b}if(this.R?.jacks){return this.ws.find(o=>o!==w&&!o.jack)||null}return G0.pick.call(this,w)},
 eliminate(v,by,how){if(this.over||GONE.includes(v.state))return;if(this.R.endless&&v.team!==1){v.state='free';return this.win(this.ws.find(w=>w.team===1&&!GONE.includes(w.state)),`stopping a run of ${this.beat||0}`,v)}if(this.R.floor&&by)return this.win(by,this.R.fire?'feeding the fire':'sending them to the floor',v);if(v.team===this.R.qteam)this.beat=(this.beat||0)+1;G0.eliminate.call(this,v,by,how);this.board();if(!this.over&&this.queue.length&&!this.R.every)this.spT=1.6},
 /* ---- fresh arrivals ---- */
 async spawn(){if(this.busySpawn||!this.queue.length||this.over)return;const alive=this.ws.filter(w=>!GONE.includes(w.state)).length;if(alive>=6)return;let i=this.ws.findIndex(w=>w.state==='gone'&&w.ctl==='cpu');if(i<0){if(this.ws.length>=6){i=this.ws.findIndex(w=>w.state==='gone');if(i<0)return}else i=this.ws.length}
  this.busySpawn=1;const q=this.queue.shift(),game=this.ws;try{const b=await Body.make(q.l,1.35);if(!this.live||this.over||this.ws!==game){b.dispose();this.busySpawn=0;return}const old=this.ws[i];if(old)old.b.dispose();const w=new W(q.l,b,q.team,'cpu');if(!POR.has(pkey(q.l)))Menu.snapP(q.l,b);View.S.add(b.group);w.legal=true;b.wear(q.l.overOn==='match');this.ws[i]=w;const s=Math.random()>.5?1:-1;if(World.kind==='ring'){w.pos.set(s*(RI-.7),0,-(RI-.7));w.gy=w.py=RH}else{const c=World.clampPt(World.exits?0:-12,-1.6);w.pos.set(c[0]+s*2,0,c[1])}w.yaw=Math.atan2(-w.pos.x,-w.pos.z);w.foe=this.pick(w);if(this.R.fins)w.stock=1;w.gy=World.floorAt(w.pos.x,w.pos.z);UI.hud(this.ws);UI.showHud(1);UI.call(q.l.name+'!',1);this.say(LINE('enter',q.l.name),3);Snd.bell(1);Snd.pyro();FX.pyro({x:w.pos.x,y:w.gy+.2,z:w.pos.z},q.l.pyro,5);this.pop(.9)}catch(e){console.error(e)}this.busySpawn=0;this.board()},
 /* ---- every tick ---- */
 modeStep(dt){G0.modeStep.call(this,dt);if(!this.fight||this.over||!this.stip)return;const R=this.R,L=this.ws.filter(w=>!GONE.includes(w.state));
  if(R.timed&&this.clock>=R.timed.t&&!this.sudden)return this.timeUp();if(R.timed&&!this.sudden){const s=Math.ceil(R.timed.t-this.clock);if(s<=5&&s!==this.tk){this.tk=s;UI.count(s,1);Snd.ui('move')}}
  if(R.rounds){const n=Math.floor(this.clock/R.rounds)+1;if(n>this.rdN&&n<=5){this.rdN=n;Snd.bell(2);if(this.pin)this.endPin(0);for(const p of this.pairs.slice())this.unpair(p);UI.meter(null);this.ws.forEach((w,i)=>{w.free();w.over=null;w.air=null;w.fallH=null;w.pos.set(i?1.6:-1.6,0,0);w.yaw=i?-Math.PI/2:Math.PI/2;w.dmg=Math.max(0,w.dmg-22);w.stam=1;w.wasIn=undefined;w.vx=w.vz=0});UI.call('Round '+n,1.2);this.cam.snap=1}}
  if(R.hill){const cy=World.kind==='ring'?RH:0,inn=L.filter(w=>!w.lying&&!w.pair&&Math.hypot(w.pos.x,w.pos.z)<1.3&&Math.abs((w.gy||0)-cy)<.3);if(inn.length===1){this.addScore(inn[0].team,dt);if(this.sc[inn[0].team]>=R.hill)return this.win(inn[0],'holding the circle')}}
  if(R.keep&&this.keeper){const k=this.keeper;if(!k.lying){this.addScore(k.team,dt);if(this.sc[k.team]>=R.keep)return this.win(k,'keeping the belt')}}
  if(R.ko10)for(const w of L){const low=w.lying||w.state==='down'||w.state==='react'&&w.gettingUp&&w.t<.6;if(low&&!w.pair&&w.dmg>45){w.kd=(w.kd||0)+dt*(1+.012*Math.max(0,w.dmg-80));const n=Math.floor(w.kd-1.2);if(n>0&&n!==w.kn){w.kn=n;UI.count(n,1);if(n>3)Snd.count(1);if(n>=10)return this.fall(w.foe||L.find(q=>q.team!==w.team),'a ten count',w)}}else if(!low&&!w.pair){w.kd=0;w.kn=0}}
  if(R.floor)for(const w of L)if(!w.pair&&World.kind==='ring'&&(w.gy??RH)<.35&&w.state!=='cross'){if(R.fire){FX.pyro({x:w.pos.x,y:.2,z:w.pos.z},'#ff5a1f',6);Snd.pyro()}return this.win(this.ws.find(q=>q!==w&&q.team!==w.team),R.fire?'feeding the fire':'sending them to the floor',w)}
  if((R.elec||R.fire)&&World.kind==='ring')for(const w of L){if(w.pair||w.lying)continue;if(w.state==='cage'){if((w.zt=(w.zt||1.4+Math.random())-dt)<0){w.zt=1.3+Math.random()*1.6;if(Math.random()<.42){FX.sparks(w.rig.pos[BI.chest],70,[1.6,3.4,6.5]);this.drop(w);Snd.metal(1)}}continue}if((w.gy||0)<1||!['free','run','react','stun'].includes(w.state))continue;const e=RI-.17;if(Math.abs(w.pos.x)>e||Math.abs(w.pos.z)>e||w.reb&&!w._rb)this.shock(w,R.fire?6:8);w._rb=w.reb}
  if(R.corners)for(const w of L){if(w.state!=='corner'){w._bm=0;continue}if(w._bm)continue;w._bm=1;const q=(this.cb||[]).slice().sort((a,b)=>Math.hypot(a.c.x-w.pos.x,a.c.z-w.pos.z)-Math.hypot(b.c.x-w.pos.x,b.c.z-w.pos.z))[0];if(q&&q.up){q.up=0;q.g.visible=false;q.t=this.time+22;this.mark(3);UI.call('Boom!',.8);this.boom(q.c.x*.92,RH,q.c.z*.92,1.5,19,w.foe);if(w.state==='corner'){w.ct=0;w.play(CL.flip,'react',.04)}}}
  for(const q of this.cb||[])if(!q.up&&this.time>q.t){q.up=1;q.g.visible=true}
  if(R.bomb){this.bT+=dt;const s=Math.ceil(R.bomb-this.bT);if(s<=10&&s!==this.bs){this.bs=s;UI.count(s,1);if(s===10)UI.warn('The ring is about to blow!');Snd.ui('move')}if(this.bT>=R.bomb){this.bT=0;this.bs=0;this.mark(3.4);UI.call('BOOM!',1.2);for(const p of this.pairs.slice())this.unpair(p),p.a.free(),p.v.free();for(const c of World.corners)this.boom(c.x,RH,c.z,0,0);this.boom(0,RH,0,5,26);this.slow=.6}}
  if(R.fins)for(const w of L){w.fcT=(w.fcT||R.fins)-dt;if(w.fcT<=0){w.fcT=R.fins;if(w.stock<1){w.stock=1;UI.tag(w,'Finisher ready')}}}
  if(R.relay){this.rlT-=dt;if(this.rlT<=0&&!this.pin){const T=L.filter(w=>w.legal&&w.mate&&w.mate.state==='apron');if(T.length&&T.every(w=>w.state==='free'||w.state==='down'||w.state==='stun')){this.rlT=R.relay;UI.call('Switch!',.8);for(const w of T){w.lying=false;w.pos.x=w.home.x*.8;w.pos.z=w.home.z;this.tag(w)}}}}
  if(R.wheel){this.wT-=dt;if(this.wT<=0){this.wT=R.wheel;const W0=WHEEL[Math.random()*WHEEL.length|0];if(this.wk)for(const k in this.wk)delete this.R[k];if(this.wk?.dark)this.lightsOut(false);if(this.wk?.corners){for(const q of this.cb||[])q.g.visible=false;this.cb=null}if(this.wk?.ice)iceOn(0);this.wk=W0[1];Object.assign(this.R,W0[1]);if(W0[1].dark)this.lightsOut(true);if(W0[1].elec)this.edge();if(W0[1].corners)this.charges();if(W0[1].ice)iceOn(1);UI.call(W0[0]+'!',1.3);UI.score(W0[0]);Snd.bell(1);this.pop(.7)}}
  if(R.jacks)for(const w of L)if(!w.jack&&(w.gy??1)<.5&&!w.pair){w.flT=(w.flT||0)+dt;if(w.flT>2.6&&w.state==='free'&&this.ws.some(j=>j.jack&&j.dist(w)<1.9)){w.flT=0;UI.tag(w,'Thrown back in');this.cross(w,0)}}else if(!w.jack)w.flT=0;
  if(this.queue.length){if(R.every){this.eT-=dt;if(this.eT<=0||L.length<3){this.eT=R.every;this.spawn()}}else if(this.spT>0){this.spT-=dt;if(this.spT<=0)this.spawn()}else if(L.length<2)this.spawn()}
  else if(!this.busySpawn&&this.aliveTeams()<=1&&L.length&&(R.queue)){this.win(L[0],R.royal?'outlasting everyone':'running the gauntlet')}},
 /* ---- the computer learns the house rules ---- */
 brain(w,P,dt){const R=this.R,f=w.foe;if(w.jack){for(const k in P.q)P.q[k]-=dt;P.run=false;const A=w.ai;A.t-=dt;const T=f?[f.pos.x,f.pos.z]:w.home,x=T[0]-w.pos.x,z=T[1]-w.pos.z,d=Math.hypot(x,z);if(f&&d<1.25&&f.up){P.x=P.y=0;if(A.t<0){A.t=.9+Math.random();P.hit('strike')}return}if(d<.4){P.x=P.y=0;return}let ax=x/d,az=z/d;const e=RA+.75;if(Math.abs(w.pos.x+ax*.7)<e&&Math.abs(w.pos.z+az*.7)<e){if(Math.abs(w.pos.x)>Math.abs(w.pos.z)){ax=0;az=Math.sign(z||1)}else{az=0;ax=Math.sign(x||1)}}P.x=ax;P.y=az;return}
  if(w.gho>0)w.gho-=dt;if(World.kind!=='ring'&&f&&w.state==='free'){const p=w._a||(w._a=[1e9,0,0]);if(Math.hypot(w.pos.x-p[0],w.pos.z-p[1])>.8||w.dist(f)<1.1){p[0]=w.pos.x;p[1]=w.pos.z;p[2]=0}else if((p[2]+=dt)>2.6){if(!this.unstick(w)&&(w._gs=(w._gs||0)+1)>3){w.gho=.8;w._gs=0}p[0]=1e9}p[3]=w.dist(f)<1.4?0:(p[3]||0)+dt;const n=w._n||(w._n=[w.pos.x,w.pos.z,0]);if(Math.hypot(w.pos.x-n[0],w.pos.z-n[1])>1.8||w.dist(f)<1.4){n[0]=w.pos.x;n[1]=w.pos.z;n[2]=0}else if((n[2]+=dt)>26&&f.state==='free'){n[2]=0;const c=World.clampPt?World.clampPt(f.pos.x+Math.sign(w.pos.x-f.pos.x||1)*1.15,f.pos.z):[f.pos.x+1.1,f.pos.z];w.pos.x=c[0];w.pos.z=c[1];FX.dust({x:c[0],y:.1,z:c[1]},1.5)}if(p[3]>16&&p[2]>1.6){w.gho=1.2;w.ghA=1;p[3]=8}else if(!(w.gho>0))w.ghA=0}
  if(!this.stip||!f)return G0.brain.call(this,w,P,dt);const A=w.ai;
  if(R.hill&&w.state==='free'&&Math.hypot(w.pos.x,w.pos.z)>1.0&&(f.lying||w.dist(f)>2)&&(World.kind!=='ring'||(w.gy||0)>.9)){for(const k in P.q)P.q[k]-=dt;const d=Math.hypot(w.pos.x,w.pos.z);P.x=-w.pos.x/d;P.y=-w.pos.z/d;P.run=false;return}
  if(R.ko10&&f.state==='down'&&f.dmg>80&&w.state==='free'&&(A.wa??(A.wa=Math.random()))<.75){for(const k in P.q)P.q[k]-=dt;P.run=false;const d=w.dist(f)||1;if(d<1.8){P.x=(w.pos.x-f.pos.x)/d;P.y=(w.pos.z-f.pos.z)/d}else{P.x=P.y=0;A.t-=dt;if(A.t<0){A.t=3;if(Math.random()<.4)P.hit('taunt')}}return}else if(f.state!=='down')A.wa=null;
  G0.brain.call(this,w,P,dt);
  if(R.fists&&P.has('grapple')){P.take('grapple');P.run=false;P.hit('strike')}if(R.noStrike&&P.has('strike')&&w.state==='free'&&!w.weapon){P.take('strike');P.hit('grapple')}
  if(R.tapOnly&&f.state==='down'&&P.has('strike')&&w.state==='free'&&w.dist(f)<1.6&&f.dmg>40&&!(this.time<(f.hcd||0))){P.take('strike');const d=w.dist(f)||1;P.x=(f.pos.x-w.pos.x)/d;P.y=(f.pos.z-w.pos.z)/d;P.hit('grapple')}
  if(R.tapOnly&&f.hcd>this.time+7)f.hcd=this.time+7;
  if(R.dumps&&w.state==='free'&&f.up&&w.dist(f)<1.5&&(this.nearRope(f,f.state==='stun'?1.5:.95))&&f.dmg>18&&!(A.dm>this.time)){A.dm=this.time+.9;P.run=false;P.hit('grapple')}
  if(R.corners&&f.state==='stun'&&w.state==='free'&&w.dist(f)<1.5&&!(A.dm>this.time)){A.dm=this.time+2;P.run=true;const c=World.corners[Math.random()*4|0],x=c.x-f.pos.x,z=c.z-f.pos.z,d=Math.hypot(x,z)||1;P.x=x/d;P.y=z/d;w.mx=P.x;w.mz=P.y;P.hit('grapple')}
  if(R.firstFin&&w.stock>0&&f.up&&w.state==='free'&&w.dist(f)<1.6&&Math.random()<dt*2)P.hit('fin')},
});
Object.assign(CALLS,{enter:['Here comes {a}!','{a} is in this thing now!','Look who it is! {a}!'],elim2:['One for {a}! Shake it off and go again!','{a} takes the fall! We are not finished!','That is one on the board for {a}!']});
const END0=Game.setup;Game.setup=async function(o){this.sudden=0;this.cb=null;this.wk=null;this.dim=null;this.keeper=null;this.tk=null;this.bs=0;this.spT=0;const st=o.stip&&STIPS[o.stip];if(st){o={...o,picks:o.picks.slice(0,st.n0),type:st.type,rules:st.rules,teams:st.teams||o.picks.slice(0,st.n0).map((_,i)=>i),ctl:o.ctl.slice(0,st.n0)};if(st.venue)o.venue=st.venue==='bk:any'?'bk:'+ROOMS[Math.random()*ROOMS.length|0].id:st.venue;else if(o.venue!=='ring'&&!String(o.venue).startsWith('ar:')&&ringOnly(st))o.venue='ring';o.title=st.n.replace(/:.*/,'');}return END0.call(this,o)};
const ringOnly=s=>!!(s.ro||s.R.cage||s.R.ladder||s.R.elec||s.R.noropes||s.R.corners||s.R.fire||s.R.floor||s.R.bomb||s.R.ice||s.R.royal||s.R.jacks||s.R.team||s.R.wheel);
const begin0=Game.begin;Game.begin=function(){begin0.call(this);this.board();if(this.stip){UI.hintText(this.stip.d);if(this.R.jacks)[2,3,4,5].forEach(i=>{const e=document.getElementById('pl'+i);if(e)e.style.display='none'})}};
