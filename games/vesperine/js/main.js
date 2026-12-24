// Vesperine — a wall-climbing hide-and-grow adventure. Produced by Jack Orville Rose Jr.
import * as T from '../lib/three.js';
import * as gfx from './gfx.js';
import {G,time,render,makeEnv,setQuality,Q} from './gfx.js';
import {env,load} from './mats.js';
import {World} from './phys.js';
import {I,poll} from './input.js';
import {Fig,Decoy,Hatchling,loadFig,R} from './fig.js';
import {loadKeepers} from './keeper.js';
import {Room} from './world.js';
import {game} from './state.js';
import {fx,init as fxInit} from './fx.js';
import * as au from './audio.js';
import * as ui from './ui.js';
import {CH} from './levels.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=T.MathUtils.clamp,damp=T.MathUtils.damp;
const KEY='vesperine-save';let save={ch:0,room:0,far:0,babies:{},best:null,splits:null,bestCh:{},done:false,opt:{q:null,res:'auto',m:.7,s:.9,br:1,shake:1,hints:1}};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)save={...save,...s,opt:{...save.opt,...s.opt}};}catch{}
export const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(save));}catch{}};game.save=save;game.persist=persist;
game.sfx=(n,p,v,r)=>au.sfx(n,p,v,r);game.fx=fx;game.banks=[];game.waters=[];game.CH=CH;
let rooms=[],ch=-1,ri=0,fig,camP=V(),camT=V(),cs=null,state='load',fade=1,fadeT=0,after=null,cine=null,dead=0,titleT=0;
const run={on:false,t:0,ch:0,splits:[]};game.run=run;
game.water=x=>{let y=-1e9;for(const w of game.waters)if(x>w.x0&&x<w.x1)y=Math.max(y,w.y);return y;};
game.smoke=(a,b)=>{for(const k of game.banks){const d=V().subVectors(b,a),l=d.length();d.divideScalar(l);const t=cl(V().subVectors(k.p,a).dot(d),0,l),q=a.clone().addScaledVector(d,t);if(Math.hypot(q.x-k.p.x,(q.y-k.p.y-1)*.6,q.z-k.p.z)<k.r*.92)return true;}return false;};
game.noise=(p,r)=>{for(const k of game.keepers)if(k.room&&Math.abs(k.room.i-ri)<2)k.hear(p,r);};
game.kill=k=>{if(fig.dead||state!=='play'||cine||game.god)return;fig.dead=true;game.deaths++;dead=k==='water'?.55:.35;fig.frozen=true;if(k==='water'){game.sfx('splash',fig.p,1);fx.splash(fig.p);fig.root.visible=false;}else if(k==='bees'){game.sfx('sting',fig.p,1);}else if(k==='press'){game.sfx('squash',fig.p,1);fig.root.scale.y=.15;}else if(k==='cold'){game.sfx('freeze',null,1);dead=1.1;}else game.sfx('fall',null,.6);I.rumble(.8,250);};
game.caught=k=>{if(fig.dead||fig.caught===1||game.god)return;fig.caught=1;fig.by=k;fig.dead=true;fig.mode='held';fig.frozen=true;fig.carry&&dropItem();game.deaths++;dead=1.5;game.sfx('caught',null,1);G.look.flash=.16;game.shake(.5);I.rumble(1,500);};
game.freed=id=>{save.babies[id]=1;persist();fx.sparkle(fig.p.clone().add(V(0,.6,0)),[1,.6,.25],40,1.2);const n=Object.keys(save.babies).filter(k=>k.startsWith(ch+'-')).length;ui.toast(`Hatchling freed · ${n} of ${game.total(ch)}`);};
game.total=c=>c===ch?rooms.reduce((a,r)=>a+r.babies.length,0):(CH[c].babies||5);
function dropItem(){const it=fig.carry;if(!it)return;it.held=false;fig.carry=null;it.v.set(fig.fwd.x*2.2,2.2,fig.fwd.z*2.2);it.p.copy(fig.p).addScaledVector(fig.fwd,.55).setY(fig.p.y+.35);if(game.W.overlap(it.p,.22))it.p.copy(fig.p).setY(fig.p.y+.5);game.sfx('drop',it.p,.6);}
// ---- building a chapter
export async function loadChapter(c,r=0){
  state='load';ui.loading(true,CH[c]);await new Promise(r=>setTimeout(r,30));for(const q of rooms)q.dispose();rooms=[];game.keepers=[];game.waters=[];game.sig={};game.banks=[];fx.clear();game.W=new World();ch=c;game.ch=c;const D=CH[c];
  await loadKeepers(D.keepers||[]);let x=0,y=0;const defs=D.rooms;for(let i=0;i<defs.length;i++){const d=defs[i];if(d.y!=null)y=d.y;const q=new Room(c,i,d,x,y,game.W);q.q=Q[G.q].plants;d.build(q);const wm=['walnut','brick','stone','pine','plaster','stone'][c];if(i===0){q.solid(wm,-13.2,-14,-.6,24,52,10.2,{b:.1,sh:0,c:[.8,.8,.8]});if(c!==2)q.b.box(wm,-.5,-14,-6.1,2.6,52,1.2,{sh:0,c:[.8,.8,.8]});}if(i===defs.length-1&&!d.noExit){q.floor(d.w,d.w+5,d.rise||0,{m:wm==='pine'?'plank':wm==='brick'?'stone':wm==='plaster'?'tile':wm==='walnut'?'plank':'tile'});q.solid(wm,d.w+15,(d.rise||0)-14,-.6,20,60,10.2,{b:.1,sh:0,c:[.6,.6,.6]});}q.finish();rooms.push(q);x+=d.w;y+=(d.rise||0);if(i%2===1){ui.progress(.3+.6*i/defs.length);await new Promise(r=>setTimeout(r,0));}}
  game.rooms=rooms;look(D);if(!fig){fig=game.fig=new Fig();game.decoy=new Decoy();}game.decoy.on=0;game.decoy.root.visible=false;
  const L0=performance.now();while(load.p<1&&performance.now()-L0<15000){ui.progress(.9+.1*load.p);await new Promise(r=>setTimeout(r,50));}
  enter(Math.min(r,rooms.length-1),true);camSnap();G.r.compile(G.scene,G.cam);ui.loading(false);au.music(D.music);au.ambience(D.amb);fade=1;fadeT=0;state='play';
}
function look(D){const L=D.look,g=G.look;G.sun.color.set(L.sun);G.sun.intensity=L.sunI;game.sunDir=V(...L.dir).normalize();G.hemi.color.set(L.hemiT);G.hemi.groundColor.set(L.hemiB);G.hemi.intensity=L.hemi;G.scene.environment?.dispose?.();G.scene.environment=makeEnv(L.envT,L.envM,L.envB,L.sun,L.dir,L.envK??1);G.scene.environmentIntensity=L.env??1;
  g.fog.set(L.fog);g.fogD=L.fogD;g.vol=L.vol;g.volD=L.volD;g.exp=L.exp??1;g.lift.set(...(L.lift||[0,0,0]));g.gain.set(...(L.gain||[1,1,1]));g.sat=L.sat??1;g.vig=L.vig??.55;g.ap=L.ap??.8;g.bloom=L.bloom??.048;g.heat=L.heat||0;g.fogTop=L.top??18;env.moss.value=L.moss??0;game.lampK=L.lamp||2.6;env.wet.value=L.wet??0;env.snow.value=L.snow??0;env.wind.value=L.wind??1;fx.setAir(L.air);fx.setRain(L.rain||0);fx.setSky(L.sky);fx.light(new T.Color(L.sun).lerp(new T.Color(1,1,1),.5).multiplyScalar(L.puff??.6));}
function enter(i,first){ri=i;const r=game.room=rooms[i];if(first){for(const q of rooms)q.reset();fig.reset(r.spawnP,r.dir);fig.root.scale.setScalar(1);fig.frozen=false;}save.ch=ch;save.room=i;save.far=Math.max(save.far,ch);if(state!=='bot')persist();if(r.def.enter)r.def.enter(r);}
export function respawn(){const r=rooms[ri];r.reset();if(rooms[ri+1])rooms[ri+1].reset();game.decoy.on=0;game.decoy.root.visible=false;fig.reset(r.spawnP,r.dir);fig.root.scale.setScalar(1);fig.frozen=false;dead=0;camSnap();G.look.danger=0;}
// ---- camera
const dz=d=>d<18.6?d*.80:d*.97;
const cc={d:15,h:3.4,y:1.9,x:0,fov:33};
function camWant(){const r=rooms[ri],x=fig.p.x-r.x0;let c=r.cams[0];for(const q of r.cams)if(x>=q.x0&&x<q.x1)c=q;return c;}
function camSnap(){const c=camWant();for(const k in cc)cc[k]=k==='d'?dz(c[k]):c[k];camT.set(fig.p.x+cc.x,fig.p.y+cc.y,fig.p.z*.35);camP.copy(camT).add(V(0,cc.h-cc.y,cc.d));}
let kz=0;function camera(dt){let c=camWant();{let w=0;for(const k of game.keepers)if(k.room&&k.room.i===ri&&k.active&&!k.off&&k.root.visible){const d=Math.abs(k.p.x-fig.p.x);w=Math.max(w,cl((17-d)/6,0,1));}kz=damp(kz,w,1.6,dt);if(kz>.01){const t=dz(c.d)*(1+.34*kz);c={...c,d:t>=18.6?t/.97:t/.80>=18.6?t/.97:t/.80,y:c.y+2.0*kz,h:c.h+1.4*kz};if(dz(c.d)!==t)c.raw=t;}}const pt=innerWidth/innerHeight<1?1.35:1;for(const k in cc)cc[k]=damp(cc[k],(k==='d'?(c.raw||dz(c[k]))*pt:c[k]),1.7,dt);const lead=cl(fig.v.x*.22,-1.6,1.6);const ty=c.fy!=null?rooms[ri].y+c.fy:fig.p.y-R+cc.y;camT.x=damp(camT.x,fig.p.x+cc.x+lead,3.4,dt);camT.y=damp(camT.y,ty,fig.mode==='air'?2.2:3.6,dt);camT.z=damp(camT.z,fig.p.z*.35,3,dt);
  const t=time.value,sk=game.shakeA*save.opt.shake;game.shakeA=damp(game.shakeA,0,5,dt);const s=Math.sin;camP.set(camT.x+s(t*.31)*.12+s(t*47)*sk*.5,camT.y+cc.h-cc.y*.0+s(t*.43)*.07+s(t*53+1)*sk*.5,camT.z+cc.d);G.cam.fov=cc.fov;G.cam.updateProjectionMatrix();G.cam.position.copy(camP);G.cam.lookAt(camT.x+s(t*.31)*.05,camT.y+s(t*39)*sk*.2,camT.z*.5);}
// ---- lights follow the camera target
const slots=[];function lights(dt){const c=cine&&cine.t?cine.t:camT;const all=[];for(const r of rooms)if(Math.abs(r.i-ri)<2)for(const l of r.lamps){if(l.on&&!game.on(l.on))continue;const d=Math.hypot(l.p.x-c.x,l.p.y-c.y);if(d<34)all.push([d,l]);}all.sort((a,b)=>a[0]-b[0]);const want=all.slice(0,5).map(a=>a[1]);G.pts.forEach((p,i)=>{let l=slots[i];if(l&&!want.includes(l)){p.userData.k=damp(p.userData.k||0,0,9,dt);if(p.userData.k<.03)l=slots[i]=null;}if(!l){l=slots[i]=want.find(q=>!slots.includes(q))||null;p.userData.k=0;}if(l){if(want.includes(l))p.userData.k=damp(p.userData.k||0,1,5,dt);p.position.copy(l.p);p.color.copy(l.c);p.distance=l.d;p.intensity=l.i*(game.lampK||2.6)*p.userData.k*(l.fl?1-l.fl*Math.max(0,Math.sin(time.value*13)*Math.sin(time.value*7.3)):1);}else p.intensity=0;});
  const s=G.sun,d=game.sunDir,q=G.sun.shadow.camera;const st=.12;const cx=Math.round(c.x/st)*st,cy=Math.round(c.y/st)*st;s.target.position.set(cx,cy,-1);s.position.copy(s.target.position).addScaledVector(d,62);s.target.updateMatrixWorld();
  const sp=rooms[ri].def.spot,S=G.spot;if(sp&&game.on(sp.on)){S.position.copy(rooms[ri].L(...sp.p));S.target.position.copy(rooms[ri].L(...sp.t));if(sp.anim)sp.anim(S,game.t,rooms[ri]);S.target.updateMatrixWorld();S.color.set(sp.c||'#ffd9a0');S.intensity=damp(S.intensity,sp.i||600,3,dt);S.angle=sp.a||.5;S.penumbra=.65;S.distance=sp.d||40;}else S.intensity=damp(S.intensity,0,3,dt);if(S.intensity<1)S.intensity=0;S.castShadow=S.intensity>0;}
// ---- interaction
let near=null;function interact(){near=null;if(fig.dead||fig.frozen)return;let b=1e9;const o=fig.p.clone();for(const r of rooms)if(Math.abs(r.i-ri)<2)for(const a of r.acts){if(!a.can(fig))continue;const p=a.p(),d=Math.hypot(p.x-o.x,p.y-o.y,(p.z-o.z)*.8);if(d<a.r&&d-(a.pri||0)<b){b=d-(a.pri||0);near=a;}}if(I.pa){if(near){near.do(fig);}else if(fig.carry)dropItem();}
  if(I.pt&&fig.hasTail&&(fig.mode==='ground'||fig.mode==='air')&&game.decoy.on<=0){fig.setTail(false);game.decoy.drop(fig.p.clone(),fig.fwd);fig.regrow=0;game.sfx('tail',fig.p,1);fx.sparkle(fig.p,[1,.45,.2],10,.6);const h=game.W.ray(fig.p,V(0,-1,0),12);if(h){game.decoy.p.y=h.p.y+R;game.decoy.root.position.y=h.p.y;}}
  else if(I.pt&&!fig.hasTail)ui.toast('Your tail is still growing back');}
let acc=0;
export function tick(dt,h=0){ // one simulated frame
  game.t+=dt;time.value=game.t;game.banks.length=0;game.buzz=0;if(h)poll();
  if(cine){cine.run(dt);I.x=I.z=0;I.jump=I.act=I.sneak=false;I.pj=I.pa=I.pt=0;}
  fig.hiddenF=fig.shelterF=false;fig.slow=fig.slowF||1;fig.slowF=0;const r=rooms[ri],lx=fig.p.x-r.x0;fig.frozenT=Math.max(0,(fig.frozenT||0)-dt);
  interact();fig.ev.length=0;fig.dragging=Math.max(0,(fig.dragging||0)-dt);
  if(fig.frozenT>0){I.x=I.z=0;}acc+=dt;const st=1/120;let n=0;while(acc>=st&&n<8){fig.step(st,game.W);I.pj=0;acc-=st;n++;}if(n>=8)acc=0;
  for(const e of fig.ev){if(e[0]==='jump'){game.sfx('jump',fig.p,.5);fx.dust(fig.p.clone().setY(fig.p.y-R),4,undefined,.7);}else if(e[0]==='land'){if(e[1]>5){game.sfx('land_'+(fig.surf==='soil'||fig.surf==='moss'||fig.surf==='leaf'?'soft':'hard'),fig.p,cl(e[1]/18,.2,.9));fx.dust(fig.p.clone().setY(fig.p.y-R),cl(e[1]*.5,3,12)|0);}if(e[1]>15)game.noise(fig.p,7);}else if(e[0]==='foot'){game.sfx('foot_'+(fig.mode==='climb'||fig.surf==='leaf'||fig.surf==='moss'||fig.surf==='soil'?'leaf':fig.surf==='brass'||fig.surf==='iron'||fig.surf==='copper'?'metal':fig.surf==='tile'||fig.surf==='stone'||fig.surf==='terracotta'||fig.surf==='brick'?'tile':'wood'),fig.p,I.sneak?.07:.17);}else if(e[0]==='noise')game.noise(fig.p,e[1]*(r.def.loud||1));else if(e[0]==='bounce'){game.sfx('bounce',fig.p,.9);fx.sparkle(fig.p,[1,.5,.25],8,.6);}else if(e[0]==='cling')game.sfx('cling',fig.p,.4);else if(e[0]==='step')game.sfx('step',fig.p,.25);}
  for(const q of rooms)if(Math.abs(q.i-ri)<2)for(const e of q.ents)e.update&&e.update(dt);
  fig.hidden=fig.hiddenF?1:0;fig.shelter=fig.shelterF?1:0;game.decoy.update(dt);let dg=0;
  for(const k of game.keepers)if(!k.room||Math.abs(k.room.i-ri)>=2)k.root.visible=false;else{k.update(dt);k.root.visible=!k.off&&Math.abs(k.p.x-camT.x)<46;if(k.room.i===ri||k.st==='chase')dg=Math.max(dg,k.st==='chase'?1:k.see*.7);}
  game.dg=damp(game.dg||0,dg,dg>(game.dg||0)?5:1.4,dt);
  if(!fig.hasTail){fig.regrow+=dt;if(fig.regrow>16&&game.decoy.on<=0){fig.setTail(true);for(let i=0;i<9;i++){fig.tail[i].copy(fig.p);fig.tp[i].copy(fig.p);}game.sfx('regrow',fig.p,.5);}}
  if(r.cold){let w=false;for(const s of r.warms){const on=s.test?s.test():game.on(s.on);const p=s.ent?s.ent.c2.c:s.p;if(on&&Math.hypot(p.x-fig.p.x,(p.y-fig.p.y)*.7,p.z-fig.p.z)<s.r)w=true;}fig.warmth=cl(fig.warmth+(w?dt*.75:-dt/(r.def.coldT||13)),0,1);if(fig.warmth<=0&&!fig.dead)game.kill('cold');}else fig.warmth=Math.min(1,fig.warmth+dt);
  for(const t of r.trigs)if(!t.done&&lx>t.x0&&lx<t.x1&&(t.y0==null||fig.p.y-r.y>t.y0)&&!fig.dead){t.done=true;t.fn(r);}
  if(fig.p.y<r.y-(r.def.floorless||9)&&!fig.dead)game.kill('fall');
  if(!fig.dead&&!cine){if(lx>r.w&&ri<rooms.length-1)enter(ri+1);else if(lx>r.w-.4&&ri===rooms.length-1&&!r.def.noExit)finish();else if(lx<-1.2&&ri>0)fig.p.x=Math.max(fig.p.x,r.x0-1.2);else if(lx<.3&&ri===0)fig.p.x=Math.max(fig.p.x,r.x0+.3);}
  if(dead>0){dead-=dt;if(dead<=.32)fadeT=1;if(dead<=0){dead=0;respawn();fade=1;fadeT=0;}}
  if(run.on&&!cine&&state==='play')run.t+=dt;}
let fin=false;async function finish(){if(game.onFinish){game.onFinish();return;}if(fin||state!=='play')return;fin=true;fadeT=1;if(run.on){run.splits.push(run.t);}save.bestCh[ch]=1;const D=CH[ch];game.sfx('chapter',null,.8);await wait(1000);fin=false;if(ch<CH.length-1){await loadChapter(ch+1,0);card();}else{fadeT=0;ending();}}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function card(){const D=CH[ch];ui.card(ch+1,D.name,D.line);}
// ---- cutscenes
game.cine=(steps,o={})=>{let i=0,t=0;const c={t:null,run(dt){const s=steps[i];if(!s){cine=null;ui.bars(false);ui.caption('');camSnap2();if(game.after){const f=game.after;game.after=null;f();}o.end&&o.end();return;}if(t===0){s.start&&s.start();ui.caption(s.text||'');}t+=dt;const e=cl(t/s.d,0,1),k=e*e*(3-2*e);if(s.p0){c.t=V(...s.t0).lerp(V(...(s.t1||s.t0)),k);G.cam.position.copy(V(...s.p0).lerp(V(...(s.p1||s.p0)),k));G.cam.fov=s.fov||32;G.cam.updateProjectionMatrix();G.cam.lookAt(c.t);}s.tick&&s.tick(k,dt);if(t>=s.d||(I.skip&&t>.4)){I.skip=0;i++;t=0;}}};cine=c;ui.bars(true);return c;};
const camSnap2=()=>{camT.set(fig.p.x+cc.x,fig.p.y+cc.y,fig.p.z*.35);};
async function ending(){state='end';const t=run.t;if(run.on){if(!save.best||t<save.best){save.best=t;save.splits=[...run.splits];}run.on=false;run.done=t;}save.done=true;save.ch=0;save.room=0;persist();au.music('ending');ui.credits(save,run.done,()=>toTitle());}
export async function toTitle(){ui.hud(false);run.on=false;await loadChapter(0,0);state='title';titleT=0;au.music('title');ui.title(save);fig.p.copy(rooms[0].L(24.5,2.7+R,.9));fig.fwd.set(-.75,0,.66);fig.snap=true;fig.mode='ground';fig.frozen=true;fade=1;fadeT=0;}
export async function start(c,r=0,speed=false){ui.closeAll();fadeT=1;await wait(450);if(speed){run.on=true;run.t=0;run.splits=[];}if(ch!==c)await loadChapter(c,r);else{enter(r,true);camSnap();}state='play';ui.hud(true);au.music(CH[c].music);au.ambience(CH[c].amb);fade=1;fadeT=0;if(r===0){if(CH[c].intro&&!speed){game.after=card;CH[c].intro(rooms,game);}else card();}}
export function pause(on){if(on&&state==='play'){state='pause';ui.pause(true,save,ch,ri);}else if(!on&&state==='pause'){state='play';ui.pause(false);}}
export function restart(){pause(false);respawn();}
export function applyOpt(){const o=save.opt;if(o.q&&o.q!==G.q)setQuality(o.q);G.res=o.res;G.bright=o.br;au.vol.m=o.m;au.vol.s=o.s;au.setVol();gfx.size(true);persist();}
// ---- frame
let lt=0,ema=16,slowT=0,fastT=0;function frame(t){requestAnimationFrame(frame);if(game.manual)return;const raw=t-lt;lt=t;let dt=Math.min(.05,Math.max(.001,raw/1000));poll();ui.nav(I,state);
  if(document.hidden)return;if(raw<200){ema+=(raw-ema)*.05;if(G.res==='auto'){if(ema>21)slowT+=dt;else slowT=Math.max(0,slowT-dt);if(ema<14)fastT+=dt;else fastT=0;if(slowT>1.4&&G.scale>.5){G.scale=Math.max(.5,G.scale-.12);slowT=0;}else if(fastT>5&&G.scale<1){G.scale=Math.min(1,G.scale+.08);fastT=0;}}else G.scale=1;}
  if(state==='load')return;if(I.pause&&state==='play'&&!cine)pause(true);if(cine&&(I.ok||I.pause))I.skip=1;
  frameStep(dt,state);render();}
export function frameStep(dt,st=state){
  if(st==='play'){tick(dt);}else if(st==='title'){titleT+=dt;game.t+=dt;time.value=game.t;game.banks.length=0;for(const e of rooms[0].ents)e.update&&e.update(dt);fig.lookAt=V(fig.p.x-2+Math.sin(titleT*.4)*3,fig.p.y+.6+Math.sin(titleT*.6),6);}else if(st==='end'){game.t+=dt;time.value=game.t;for(const e of rooms[ri].ents)e.update&&e.update(dt);}
  if(st!=='pause'){fig.pose(st==='play'||st==='title'||st==='end'?dt:0,game.W);if(st==='title'){const e=titleT;G.cam.fov=30;G.cam.updateProjectionMatrix();const p=fig.p;const nw=innerWidth<innerHeight?0:1;camT.set(p.x,p.y+1,0);G.cam.position.set(p.x-1.5*nw+Math.sin(e*.12)*.5,p.y+1.15+Math.sin(e*.17)*.2,nw?7.2:9);G.cam.lookAt(p.x-1.15*nw,p.y+(nw?.55:-1.75),0);}else if(st==='end'){endCam&&endCam(dt);}else if(!cine)camera(dt);lights(dt);fx.update(dt,cine&&cine.t?cine.t:camT);}
  const L=G.look;fade=damp(fade,fadeT,fadeT>fade?7:3,dt);L.fade=fade<.004?0:fade;L.danger=damp(L.danger,(game.dg||0)>.35?((game.dg-.35)/.65)*(.55+.45*Math.sin(game.t*5.5)):0,6,dt);L.flash=damp(L.flash,0,5,dt);L.frost=damp(L.frost,rooms[ri]?.cold?cl((1-fig.warmth)*1.05-.12,0,1):0,4,dt);L.focus=G.cam.position.distanceTo(cine&&cine.f?cine.f:cine&&cine.t?cine.t:fig.p);
  for(const r of rooms){const v=r.x0-30<camT.x&&r.x0+r.w+30>camT.x&&Math.abs(r.i-ri)<2;r.g.visible=v||!!r.far;}
  au.listen(camT);au.danger(cl(((game.dg||0)-.3)/.6,0,1));au.buzz(game.buzz||0);ui.tick(dt,{near:st==='play'&&!cine?near:null,fig,room:rooms[ri],run,ch,ri,keepers:game.keepers,cam:G.cam,I,opt:save.opt,cine});}
let endCam=null;game.setLook=L=>look({look:L});game.gather=r=>{const n=Math.min(9,Object.keys(save.babies).length),f=fig.p;for(let i=0;i<n;i++){const h=new Hatchling(),s=i%2?1:-1,k=1+(i>>1);h.root.position.set(f.x+s*k*.85,f.y-R,f.z-.4+((i*37)%5)*.35);if(h.root.position.x>r.x0+23.6)h.root.position.x=r.x0+23.6-(i*.3);h.root.rotation.y=.6+((i*53)%7)*.25;r.ent({update(dt){h.update(dt);},dispose(){G.scene.remove(h.root);}});}};game.setEnd=f=>{endCam=f;};game.finish=finish;game.fade=v=>{fadeT=v;};
async function boot(){
  const cv=document.getElementById('c');if(!save.opt.q){const m=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);save.opt.q=m?'low':'high';}G.q=save.opt.q;G.res=save.opt.res;G.bright=save.opt.br;au.vol.m=save.opt.m;au.vol.s=save.opt.s;
  try{gfx.init(cv);}catch(e){ui.fail();return;}fxInit();ui.init({save,start,toTitle,pause,restart,applyOpt,persist,au,CH,game});ui.progress(.1);await loadFig();ui.progress(.25);
  const go=()=>{au.init().then(()=>au.resume());};addEventListener('pointerdown',go);addEventListener('keydown',go);addEventListener('gamepadconnected',go);document.addEventListener('visibilitychange',()=>{if(document.hidden){au.suspend();if(state==='play'&&!cine)pause(true);}else au.resume();});addEventListener('resize',()=>gfx.size());
  if(!window.__noboot)await toTitle();requestAnimationFrame(frame);}
Object.assign(window,{__v:{G,game,I,CH,rooms:()=>rooms,get state(){return state},set state(v){state=v},get ri(){return ri},get ch(){return ch},loadChapter,tick,frameStep,render,enter,respawn,camSnap,start,fig:()=>fig,cc,setFade(a,b){fade=a;fadeT=b;},get cine(){return cine},run,poll,T,save}});
boot();
