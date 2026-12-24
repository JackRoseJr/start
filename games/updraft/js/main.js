/* Updraft. Produced by Jack Orville Rose Jr */
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {World} from './world.js';import {loadBodies} from './body.js';import {Sim,HX,RIM,DIFF} from './sim.js';import {Actor,makeBall,Trail,Fx,marker,blob} from './view.js';import {CREWS,COURTS} from './roster.js';import {sound} from './audio.js';
const $=i=>document.getElementById(i),{min,max,abs,sin,cos,exp,PI,hypot,round}=Math,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,sp0=ms=>new Promise(r=>setTimeout(r,ms));
/* ---- saved choices ---- */
const KEY='updraft-v1',cfg={crew:0,foe:1,court:0,diff:1,len:90,mode:'quick',cam:0,music:true,sfx:true,slow:!still,q:'auto',rung:0,title:0};
try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch{}};
const NC=CREWS.length;cfg.crew=clamp(cfg.crew|0,0,NC-1);cfg.foe=clamp(cfg.foe|0,0,NC-1);cfg.rung=clamp(cfg.rung|0,0,NC-2);cfg.diff=clamp(cfg.diff|0,0,3);
/* ---- renderer ---- */
let R;try{R=new THREE.WebGLRenderer({canvas:$('gl'),antialias:false,powerPreference:'high-performance'})}catch{$('load').innerHTML='<p>This game needs WebGL, which is turned off or missing in this browser. Try a recent version of Chrome, Edge, Firefox or Safari.</p>';throw 0}
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(36,1,.1,1600),W=new World(S,R);
const comp=new EffectComposer(R,new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4}));comp.addPass(new RenderPass(S,cam));comp.addPass(new ShaderPass({uniforms:{tDiffuse:{value:null}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D tDiffuse;varying vec2 u;void main(){vec3 c=texture2D(tDiffuse,u).rgb;if(!(c.r+c.g+c.b<1e4))c=vec3(0.);gl_FragColor=vec4(max(c,0.),1.);}'})); // stops one bad pixel spreading through the glow
const bloom=new UnrealBloomPass(new THREE.Vector2(4,4),.2,.55,1);comp.addPass(bloom);comp.addPass(new OutputPass());
const grade=new ShaderPass({uniforms:{tDiffuse:{value:null},v:{value:.62},f:{value:0},s:{value:1.12}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D tDiffuse;uniform float v,f,s;varying vec2 u;void main(){vec2 d=u-.5;float r=dot(d,d);vec3 c;c.r=texture2D(tDiffuse,u-d*r*.02*f).r;c.g=texture2D(tDiffuse,u).g;c.b=texture2D(tDiffuse,u+d*r*.02*f).b;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,s);c=mix(c,c*c*(3.-2.*c),.42);c*=1.-r*v*1.6;gl_FragColor=vec4(c,1.);}'});comp.addPass(grade);
let lvl=2;const QN=['low','medium','high'];
function quality(l){lvl=l;const d=devicePixelRatio||1;R.setPixelRatio(min(d,[.85,1.15,1.75][l]));comp.setPixelRatio(R.getPixelRatio());W.sun.shadow.mapSize.setScalar([1024,1536,2048][l]);W.sun.shadow.map?.dispose();W.sun.shadow.map=null;if(W.refl)W.refl.visible=l===2;resize()}
function resize(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);comp.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
addEventListener('resize',resize);
/* ---- stage ---- */
const bar=async(v,t)=>{$('bar').style.width=v+'%';$('lt').textContent=t;await sp0(16)};
let actors=[],ballM,ballS,trail,auras=[],fx,mk=[],sim=null,mode='title',paused=false,ts=1,hold=0,slow=0,over=0,tt=0,cele=null,snap=true,fpsT=0,fpsN=0,flash=0,shake=0;
const ballV=new THREE.Vector3(),bp=new THREE.Vector3(),cp=new THREE.Vector3(0,6,16),cl=new THREE.Vector3(0,1.5,0);let fov=36;
const inp=[{},{}];
async function boot(){
  await bar(6,'Inflating the ball');try{await Promise.race([Promise.all([document.fonts.load('800 40px "Big Shoulders Display"'),document.fonts.load('500 16px "Barlow"')]),sp0(2500)])}catch{}
  await bar(9,'Warming up the players');await loadBodies();
  await bar(14,'Raising the rooftop');W.set(COURTS[cfg.court].id);
  const small=min(innerWidth,innerHeight)<620;let n=0;for(const c of CREWS){const a=[];for(const p of c.players){a.push(new Actor(S,p,c));await bar(20+(++n)*4.6,'Lacing up '+p.first+' '+p.last)}actors.push(a)}
  ballM=makeBall();S.add(ballM);trail=new Trail(S,22,.1);for(let i=0;i<4;i++)auras.push(new Trail(S,20,.24));fx=new Fx(S);mk=[marker(S),marker(S)];ballS=blob(S);
  await bar(96,'Catching the breeze');quality(cfg.q==='auto'?(small?1:2):QN.indexOf(cfg.q));W.score(CREWS[0],CREWS[1],0,0,'0:00','');sound.set('music',cfg.music);sound.set('sfx',cfg.sfx);
  title();$('load').classList.add('gone');setTimeout(()=>$('load').remove(),500);last=performance.now();requestAnimationFrame(loop)
}
function field(a,b){actors.forEach((c,i)=>c.forEach(x=>x.g.visible=i===a||i===b))}
let A=0,B2=1; // crews on the floor
const wind=i=>CREWS[i].id==='foxes'?CREWS[i].b:CREWS[i].a;
const act=p=>actors[p.team?B2:A][p.i];
function court(i){if(W.id!==COURTS[i].id){W.set(COURTS[i].id);if(W.refl)W.refl.visible=lvl===2}R.toneMappingExposure=W.T.exp;bloom.strength=W.T.bloom;bloom.threshold=W.T.lights?.9:1}
/* ---- screens ---- */
const INLIB=/[?&]library/.test(location.search)&&parent!==window,tell=m=>{if(INLIB)parent.postMessage(m,location.origin)};$('lib').hidden=!INLIB;
const show=id=>{tell({type:'library:back',show:!!id});for(const e of document.querySelectorAll('.scr'))e.hidden=e.id!==id;document.body.dataset.scr=id||'play';const f=id&&$(id).querySelector('[data-focus]');f&&f.focus({preventScroll:true})};
function demo(){A=cfg.crew;B2=cfg.foe===A?(A+1)%NC:cfg.foe;field(A,B2);sim=new Sim([CREWS[A],CREWS[B2]],{len:600,diff:2});for(const c of actors)for(const x of c)x.mood=0}
function title(){mode='title';paused=false;court(cfg.court);demo();show('title');hud(false);sound.heat(0);$('go').textContent=cfg.rung?'Play':'Play'}
function setup(){mode='setup';sim=null;hud(false);show('setup');draw()}
const LADDER=['glass','lanterns','kites','tide','foxes','ferry','boiler','storm'].map(id=>CREWS.findIndex(c=>c.id===id)),LAD=c=>LADDER.filter(i=>i!==c),RUNGS=NC-1,LDIFF=[0,0,1,1,2,2,3];
function draw(){
  const L=cfg.mode==='ladder';if(L){cfg.foe=LAD(cfg.crew)[cfg.rung];}if(cfg.foe===cfg.crew)cfg.foe=(cfg.crew+1)%NC;A=cfg.crew;B2=cfg.foe;field(A,B2);court(L?cfg.rung%3:cfg.court);
  const card=(c,el,lab)=>{const t=CREWS[c];el.style.setProperty('--a',t.a);el.querySelector('small').textContent=lab;el.querySelector('h2').textContent=t.name;el.querySelector('p').textContent=el.id==='cb'&&cfg.mode!=='two'?t.scout:t.line;el.querySelector('.sty').textContent=t.style;
    el.querySelector('.st').innerHTML=t.players.map(p=>`<div><b>${p.first} ${p.last}</b>${['speed','range','dunk','def'].map(k=>`<span><i>${{speed:'Speed',range:'Range',dunk:'Dunks',def:'Defense'}[k]}</i><u><s style="width:${p.st[k]*10}%"></s></u></span>`).join('')}</div>`).join('')};
  card(A,$('ca'),cfg.mode==='two'?'Player 1':'Your crew');card(B2,$('cb'),L?`Ladder ${cfg.rung+1} of ${RUNGS}, ${DIFF[LDIFF[cfg.rung]].n}`:cfg.mode==='two'?'Player 2':'Opponent');
  for(const b of document.querySelectorAll('#setup [data-set]')){const[k,v]=b.dataset.set.split(':');b.setAttribute('aria-pressed',String(cfg[k])===v)}
  $('cb').querySelectorAll('.ar').forEach(b=>b.hidden=L);$('ocourt').hidden=$('odiff').hidden=L;$('odiff').hidden=L||cfg.mode==='two';save()
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sound.start();sound.play('ui');
  if(b.dataset.set){let[k,v]=b.dataset.set.split(':');cfg[k]=isNaN(v)?v:+v;if(k==='mode'&&v==='ladder'&&cfg.rung>=RUNGS)cfg.rung=0;draw()}
  if(b.dataset.step){const[k,d]=b.dataset.step.split(':');let v=cfg[k];do{v=(v+ +d+NC)%NC}while(k==='foe'&&v===cfg.crew);if(k==='crew'&&v===cfg.foe&&cfg.mode!=='ladder')cfg.foe=cfg.crew;if(k==='crew'&&cfg.mode==='ladder')cfg.rung=0;cfg[k]=v;draw()}
  const a=b.dataset.act;if(a)({library:()=>tell({type:'library:exit'}),play:setup,home:title,start:tip,how:()=>{prev=document.body.dataset.scr;show('how')},back:()=>show(prev==='how'?'title':prev),resume:()=>pause(false),restart:tip,next:()=>{if(cfg.mode==='ladder')setup();else tip()},pause:()=>pause(true),
    cam:()=>{cfg.cam^=1;opts()},music:()=>{cfg.music=!cfg.music;sound.set('music',cfg.music);opts()},sfx:()=>{cfg.sfx=!cfg.sfx;sound.set('sfx',cfg.sfx);opts()},slow:()=>{cfg.slow=!cfg.slow;opts()},
    q:()=>{const o=['auto','low','medium','high'];cfg.q=o[(o.indexOf(cfg.q)+1)%4];quality(cfg.q==='auto'?2:QN.indexOf(cfg.q));opts()}})[a]?.()});
let prev='title';
function opts(){$('ocam').textContent=cfg.cam?'Camera: chase':'Camera: broadcast';$('omus').textContent='Music: '+(cfg.music?'on':'off');$('osfx').textContent='Effects: '+(cfg.sfx?'on':'off');$('oslow').textContent='Dunk slow motion: '+(cfg.slow?'on':'off');$('oq').textContent='Graphics: '+cfg.q;save()}
function pause(p){if(mode!=='play'||over)return;paused=p;sound.pause(p);if(p){opts();show('pause')}else{show('');$('gl').focus()}}
function tip(){mode='play';paused=false;over=0;show('');sound.start();sound.play('go');const L=cfg.mode==='ladder';draw();for(const c of actors)for(const x of c)x.mood=0;
  sim=new Sim([CREWS[A],CREWS[B2]],{len:cfg.len,diff:L?LDIFF[cfg.rung]:cfg.mode==='two'?1:cfg.diff});sim.human=[true,cfg.mode==='two'];sim.startRound();snap=true;ts=1;slow=0;hud(true);
  for(const[i,c]of[[0,A],[1,B2]]){const t=CREWS[c];$('t'+i).style.setProperty('--a',t.a);$('t'+i).style.setProperty('--b',t.b);$('n'+i).textContent=innerWidth<560?t.short:t.name}
  document.body.classList.toggle('two',cfg.mode==='two');$('gl').focus();hint(document.body.classList.contains('touch')?'Hold turbo and shoot near the hoop to dunk':cfg.mode==='two'?'Player 1: WASD, F, G, left shift. Player 2: arrows, K, L, right shift':'J pass or steal, K shoot or jump, Q spin, Shift turbo',5)}
function finish(){const s=sim,w=s.score[0]>s.score[1],L=cfg.mode==='ladder';$('rt').textContent=cfg.mode==='two'?CREWS[w?A:B2].name+' win':w?(L&&cfg.rung===RUNGS-1?'Ladder champions':'You win'):'Beaten this time';
  $('rs').innerHTML=`<b style="--a:${CREWS[A].a}">${s.score[0]}</b><b style="--a:${CREWS[B2].a}">${s.score[1]}</b>`;
  $('rb').innerHTML='<tr><th>Player</th><th>Points</th><th>Shots</th><th>Dunks</th><th>Assists</th><th>Steals</th><th>Blocks</th></tr>'+s.p.map(p=>`<tr style="--a:${CREWS[p.team?B2:A].a}"><td>${p.c.first} ${p.c.last}</td><td>${p.box.pts}</td><td>${p.box.fgm}/${p.box.fga}</td><td>${p.box.dunk}</td><td>${p.box.ast}</td><td>${p.box.stl}</td><td>${p.box.blk}</td></tr>`).join('');
  let n='Rematch';if(L){if(w){n=cfg.rung===RUNGS-1?'Climb again':'Next crew';cfg.rung=(cfg.rung+1)%RUNGS}else n='Try again'}$('rn').textContent=n;save();hud(false);show('result')}
/* ---- on-screen display ---- */
const hud=v=>{$('hud').hidden=!v};let ht=0,ct=0;
function hint(t,s=3){$('hint').textContent=t;$('hint').classList.add('on');ht=s}
function call(t,sub,c){const e=$('call');e.innerHTML='<b></b><span></span>';e.firstChild.textContent=t;e.lastChild.textContent=sub||'';e.style.setProperty('--c',c||'#ff5f27');if(c==='#2c2f36')e.style.setProperty('--c','#5c7a12');e.classList.remove('on');void e.offsetWidth;e.classList.add('on');ct=1.7}
const clk=t=>t>=60?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):t>=10?'0:'+Math.floor(t):t.toFixed(1);let sig='';
function panel(){const s=sim,c=clk(s.clock),pr=s.round>4?'Overtime':'Quarter '+s.round;$('s0').textContent=s.score[0];$('s1').textContent=s.score[1];$('ck').textContent=c;$('rd').textContent=pr;const sh=max(0,Math.ceil(s.shot));$('sc').textContent=s.dead||s.phase!=='live'?'':sh;$('sc').className=sh<=4?'hot':'';
  for(const t of[0,1]){const w=s.tail[t]>0;$('l'+t).style.width=(w?s.tail[t]/12*100:s.lift[t])+'%';$('t'+t).classList.toggle('tw',w)}
  const k=s.score+c+pr;if(k!==sig){sig=k;W.score(CREWS[A],CREWS[B2],s.score[0],s.score[1],c,pr)}}
/* ---- events from the match ---- */
const near=(p)=>clamp(1.2-hypot(p.x-cl.x,p.z)/22,.25,1);
function events(){for(const e of sim.ev){const live=mode==='play',C=t=>CREWS[t?B2:A],pl=e.p;switch(e.k){
  case'round':if(live)call(e.n>4?'Overtime':'Quarter '+e.n,'Tip-off rides the centre vent',C(0).a);break;
  case'horn':if(live)sound.play('horn');W.vent[4]&&(W.vent[4].a=1);break;
  case'catch':sound.play('catch',.8);break;case'bounce':sound.play('dribble',clamp(e.v/6,.2,1));break;case'pass':sound.play('pass');break;case'lob':sound.play('pass');if(live&&sim.human[pl.team])flash=.3;break;
  case'hop':sound.play('hop');break;case'leap':sound.play('squeak');sound.play('hop');break;
  case'launch':sound.play('launch');fx.ring(pl.x,.05,pl.z,C(pl.team).a,2.6);W.hypeT=max(W.hypeT,.45);sound.crowd(.35);break;
  case'swipe':sound.play('swipe');break;case'vent':if(live&&abs(e.v.x-cl.x)<9)sound.play('vent');break;
  case'rim':sound.play('rim',clamp(e.v/5,.3,1.2));W.shake(e.s,.35);break;case'glass':sound.play('glass');break;
  case'violation':if(live){sound.play('whistle');call('Shot clock','Turnover')}break;
  case'steal':sound.play('swipe');sound.crowd(.4);W.hypeT=.5;if(live)call(e.pick?'Picked off':'Swiped',pl.c.first,C(pl.team).a);break;
  case'juke':sound.play('squeak');sound.play('swipe',.6);break;case'fake':sound.play('squeak');break;
  case'shook':sound.crowd(.45);W.hypeT=max(W.hypeT,.5);if(live&&sim.human[pl.team])hint(e.on.c.first+' is off balance. Go!',1.3);break;
  case'adapt':if(live&&!sim.human[e.team]){const n=C(e.team).name;hint({three:n+' are chasing you off the three-point line',rim:n+' are packing the paint',vent:n+' are guarding the vents',lob:n+' are sitting on your lobs'}[e.what],3.2)}break;
  case'check':sound.play('hit');hold=.07;shake=.35;fx.ring(e.on.x,.05,e.on.z,'#ffffff',1.7);W.hypeT=.5;sound.crowd(.4);break;
  case'block':sound.play('block');hold=.09;shake=.4;W.hypeT=.9;sound.crowd(.7);if(live)call(e.big?'Denied at the rim':'Swatted',pl.c.first,C(pl.team).a);fx.burst(ballV.x,ballV.y,ballV.z,['#fff',C(pl.team).a],16,3.4);break;
  case'shot':meter(e);break;
  case'tail':sound.play('tail');if(live)call('Tailwind',C(e.team).name+' have the wind for 12 seconds',C(e.team).a);W.hypeT=1;sound.crowd(.8);break;
  case'score':{const t=pl.team,s=t?0:1,big=e.how!=='shot',c=C(t);W.swish(s,big?1.5:1);act(pl).cel=1.5;if(big){W.shake(s,e.sky?2.2:1.4);sound.play('dunk');hold=e.sky?.1:.06;shake=e.sky?.9:.55;flash=e.sky?1:.5;fx.ring(t?-HX:HX,RIM,0,c.a,e.sky?3.4:2.2);fx.burst(t?-HX:HX,RIM-.2,0,[c.a,c.b,c.c],e.sky?70:34,e.sky?6:4)}else{sound.play('swish');fx.burst(t?-HX:HX,RIM-.45,0,[c.a,c.c],e.val===3?26:9,2.4)}
    const h=big?(e.sky?1:.75):e.val===3?.7:.35;W.hypeT=h;sound.crowd(h);
    if(live){const N=['Tomahawk','Two-hand slam','Windmill','Full turn slam','Starfall'];const w=e.how==='oop'?(e.sky?'Sky lob':'Lob finish'):big?(e.sky?'Sky '+N[e.style].toLowerCase():N[e.style]):e.val===3?'Three':'';if(w)call(w,`${pl.c.first} ${pl.c.last}, ${e.val} points`+(e.as?`, from ${e.as.c.first}`:''),c.a);else if(e.as)hint(e.as.c.first+' to '+pl.c.first,1.4)}}break;
  case'roundend':if(live){const top=sim.p.reduce((a,p)=>p.box.pts>a.box.pts?p:a);call(e.n===2?'Halftime':e.n>3?'All square':'End of quarter '+e.n,`${sim.score[0]} to ${sim.score[1]}. ${top.c.first} ${top.c.last} leads with ${top.box.pts}`)};break;
  case'over':if(live){over=1e-3;sound.crowd(1);W.hypeT=1;call(CREWS[e.win?B2:A].name+' win',`${sim.score[0]} to ${sim.score[1]}`,CREWS[e.win?B2:A].a);sim.p.forEach(p=>act(p).mood=p.team===e.win?1:-1);fx.burst(0,5,0,[C(e.win).a,C(e.win).b,'#fff'],160,7)}break;
}}sim.ev.length=0}
let mt=0;function meter(e){if(mode!=='play'||!sim.human[e.p.team])return;const m=$('mt');m.dataset.g=e.g;$('mw').textContent=e.g===2?'Perfect':e.g===1?'Good':e.early?'Early':'Late';mt=.75;if(e.g===2)sound.play('good')}
const scr=new THREE.Vector3(),toS=(x,y,z)=>{scr.set(x,y,z).project(cam);return[(scr.x*.5+.5)*innerWidth,(-scr.y*.5+.5)*innerHeight]};
/* ---- input ---- */
const key={},tap=new Set();const GAME=/^(Arrow|Space|Key[WASDJKLIQFGRO]|Shift|Enter|Tab)/;
addEventListener('keydown',e=>{if(mode==='play'&&!paused&&!over){if(GAME.test(e.code))e.preventDefault();if(!e.repeat){tap.add(e.code);key[e.code]=1;if(e.code==='KeyC'){cfg.cam^=1;snap=true;save();hint(cfg.cam?'Chase camera':'Broadcast camera',1.5)}if(e.code==='KeyP'||e.code==='Escape')pause(true)}}else if(paused&&(e.code==='KeyP'||e.code==='Escape')&&!e.repeat)pause(false)});
addEventListener('keyup',e=>{key[e.code]=0});addEventListener('blur',()=>{for(const k in key)key[k]=0;if(mode==='play'&&!paused&&!over&&!window.TEST)pause(true)});
const th={x:0,y:0,s:0,p:0,t:0,q:0,sp:0,pp:0};
{const j=$('joy'),n=$('nub');let id=null,ox,oy;const mv=e=>{let x=(e.clientX-ox)/46,y=(e.clientY-oy)/46;const l=hypot(x,y);if(l>1){x/=l;y/=l}th.x=x;th.y=y;n.style.transform=`translate(${x*40}px,${y*40}px)`};
 j.addEventListener('pointerdown',e=>{id=e.pointerId;j.setPointerCapture(id);const r=j.getBoundingClientRect();ox=r.left+r.width/2;oy=r.top+r.height/2;mv(e);e.preventDefault()});j.addEventListener('pointermove',e=>e.pointerId===id&&mv(e));for(const k of['pointerup','pointercancel'])j.addEventListener(k,()=>{id=null;th.x=th.y=0;n.style.transform=''});
 for(const b of document.querySelectorAll('[data-t]')){const k=b.dataset.t;b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(k==='t'){th.t=1}else{th[k]=1;th[k+'p']=1}b.classList.add('dn')});for(const v of['pointerup','pointercancel'])b.addEventListener(v,()=>{th[k]=0;b.classList.remove('dn')})}
 const T=()=>document.body.classList.add('touch');if(matchMedia('(pointer:coarse)').matches)T();addEventListener('touchstart',T,{once:true,passive:true})}
const pad=[{},{}];
// move the highlight to the nearest button in the direction pushed
function steer(dx,dy){document.body.classList.add('gp');const L=[...document.querySelectorAll('.scr:not([hidden]) button')].filter(b=>b.offsetParent),c=L.includes(document.activeElement)?document.activeElement:null;if(!c){L[0]?.focus();return}
  const q=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},[x,y]=q(c);let best=null,bd=1e9;for(const b of L){if(b===c)continue;const[u,v]=q(b),a=(u-x)*dx+(v-y)*dy,o=abs((u-x)*dy)+abs((v-y)*dx);if(a<6)continue;const d=a+o*2.4;if(d<bd){bd=d;best=b}}best?.focus()}
function pads(){const g=navigator.getGamepads?.()||[];let i=0;for(const p of g){if(!p||i>1)continue;const o=pad[i],b=n=>!!p.buttons[n]?.pressed,ax=p.axes[0]||0,ay=p.axes[1]||0,n={x:abs(ax)>.18?ax:b(15)-b(14),y:abs(ay)>.18?ay:b(13)-b(12),s:b(0)||b(2),p:b(1)||b(3),t:b(7)||b(5),q:b(4),st:b(9)};n.sE=n.s&&!o.s;n.pE=n.p&&!o.p;n.qE=n.q&&!o.q;if(n.st&&!o.st){if(mode==='play')pause(!paused)}const menu=mode!=='play'||paused;if(menu&&!i){n.dx=abs(n.x)>.5?Math.sign(n.x):0;n.dy=abs(n.y)>.5?Math.sign(n.y):0;if((n.dx||n.dy)&&(n.dx!==(o.dx||0)||n.dy!==(o.dy||0)))steer(n.dx,n.dy);if(n.sE)document.activeElement?.click?.();if(n.pE){if(paused)pause(false);else document.querySelector('.scr:not([hidden]) [data-act=back],.scr:not([hidden]) [data-act=home]')?.click()}n.sE=n.pE=false}pad[i]=n;i++}}
function read(i){const two=cfg.mode==='two',k=c=>key[c]?1:0,t=c=>tap.has(c),g=pad[i]||{};let x=0,y=0,s,p,u,sE,pE,q;
  if(!two){x=k('KeyD')+k('ArrowRight')-k('KeyA')-k('ArrowLeft');y=k('KeyS')+k('ArrowDown')-k('KeyW')-k('ArrowUp');s=k('KeyK')||k('Space');sE=t('KeyK')||t('Space');p=k('KeyJ');pE=t('KeyJ');u=k('ShiftLeft')||k('ShiftRight')||k('KeyL');q=t('KeyI')||t('KeyQ')||t('Tab')}
  else if(!i){x=k('KeyD')-k('KeyA');y=k('KeyS')-k('KeyW');s=k('KeyG');sE=t('KeyG');pE=t('KeyF');u=k('ShiftLeft');q=t('KeyR')}
  else{x=k('ArrowRight')-k('ArrowLeft');y=k('ArrowDown')-k('ArrowUp');s=k('KeyL');sE=t('KeyL');pE=t('KeyK');u=k('ShiftRight')||k('Enter');q=t('KeyO')}
  if(!i){x+=th.x;y+=th.y;s=s||th.s;sE=sE||th.sp;pE=pE||th.pp;u=u||th.t;q=q||th.qp;th.sp=th.pp=th.qp=0}
  x+=g.x||0;y+=g.y||0;s=s||g.s;sE=sE||g.sE;pE=pE||g.pE;u=u||g.t;q=q||g.qE;const l=hypot(x,y);if(l>1){x/=l;y/=l}
  let mx=x,mz=y;if(cfg.cam&&!two){mx=-y;mz=x}
  return{mx,mz,turbo:!!u,shoot:!!s,shootP:!!sE,passP:!!pE,q}}
/* ---- camera ---- */
const wp=new THREE.Vector3(),wl=new THREE.Vector3();
function camera(dt){
  const a=cam.aspect,nar=clamp((1.75-a)/1.2,0,1);let k=4.5,f=29.5+nar*17;
  if(mode==='title'){const t=tt*.07+.5,b=sim.ball;wp.set(sin(t)*13+b.x*.25,4.2+sin(tt*.13)*1.2,cos(t)*5.5+8.6);wl.set(b.x*.55,2.1-(a<1?-1.2:0),0);f=40+nar*14;k=1.6}
  else if(mode==='setup'){const w=a<1;wp.set(sin(tt*.22)*.7,1.75,w?9.6:6.7);wl.set(0,w?.1:.72,0);f=w?46:36;k=3}
  else{const s=sim,b=ballV,h=s.ball.h,sl=slow>0&&h;
    if(over>1.2){wp.set(sin(tt*.35)*8,3,9);const w=s.score[0]>s.score[1]?0:2,p=s.p[w];wl.set(p.x*.6,1.7,p.z*.6);k=1.6}
    else if(sl&&cfg.slow){const x=h.team?-HX:HX,q=h.team?-1:1;const hy=max(2.75,h.y+1.35);wp.set(x-q*6.2,2.5+hy*.16,6.4);wl.set(lerp(x,h.x,.5),hy,h.z*.4);k=6.5;f=42+nar*8}
    else if(cfg.cam&&cfg.mode!=='two'){const p=s.control[0]||s.p[0];wp.set(clamp(p.x-6.6,-15.6,9),3.7,p.z*.72);wl.set(p.x+4.5,1.7,p.z*.3);f=48+nar*16;k=5}
    else{const x=clamp(b.x*.94,-10.6,10.6);wp.set(x*.97,4.15+nar*2.2,15.2+nar*2.8);wl.set(x,1.72+clamp((b.y-3.2)*.16,0,.5),clamp(b.z*.1,-.5,.6));f=26.5+nar*19;k=4.6}}
  const e=snap?1:1-exp(-dt*k);cp.lerp(wp,e);cl.lerp(wl,snap?1:1-exp(-dt*k*1.25));fov+=(f-fov)*e;snap=false;cam.position.copy(cp);shake=max(0,shake-dt*2.2);if(!still&&shake>0){const q=shake*shake*.22;cam.position.x+=sin(tt*71)*q;cam.position.y+=sin(tt*93+1)*q}
  if(abs(cam.fov-fov)>.01){cam.fov=fov;cam.updateProjectionMatrix()}cam.lookAt(cl)}
/* ---- frame ---- */
function advance(dt){
  tt+=dt;pads();const vs=[];
  if(sim){
    const h=sim.ball.h,big=h&&(h.s==='dunk'||h.s==='oop')&&(h.sky||h.alley)&&h.u01>.52;if(big&&cfg.slow&&mode==='play')slow=.22;else slow=max(0,slow-dt);
    hold=max(0,hold-dt);const want=hold>0?.04:slow>0?.36:1;ts+=(want-ts)*(want<ts?1:min(1,dt*9));
    const sd=dt*ts,n=max(1,Math.ceil(sd*100));const I=[null,null];if(mode==='play'&&!over){for(const t of[0,1])if(sim.human[t]){I[t]=read(t);if(I[t].q){if(sim.ball.h===sim.control[t])I[t].jukeP=true;else sim.swap(t)}}}
    // presses made during hit-stop are kept until time moves again
    for(let i=0;i<n;i++){sim.step(sd/n,I);for(const q of I)if(q)q.shootP=q.passP=q.jukeP=false}tap.clear();events();
    if(over){over+=dt;if(over>4.6&&mode==='play'){mode='done';finish()}}
    const s=sim,b=s.ball;let own=false;s.p.forEach((p,i)=>{const a=act(p);if(a.update(p,s,sd,bp))own=true;const w=s.tail[p.team]>0,v=hypot(p.vx,p.vz)+abs(p.vy);auras[i].add(p.x-sin(p.th)*.2,p.y+1.15,p.z-cos(p.th)*.2,cam.position,wind(p.team?B2:A),(w&&v>2)||(p.sky&&p.y>.5),dt)});
    if(!own)bp.set(b.x,b.y,b.z);if(own!==ballM.userData.o){ballM.userData.o=own;ballM.userData.d=ballV.clone().sub(bp)}const D=ballM.userData.d;if(D){D.multiplyScalar(exp(-sd*22));if(D.length()>1.6)D.setLength(1.6);ballV.copy(bp).add(D)}else ballV.copy(bp);
    ballM.position.copy(ballV);ballM.visible=true;const sv=b.s==='held'?9:hypot(b.vx||0,b.vz||0)+3;ballM.rotation.x+=sd*sv*(b.s==='shot'?-1.4:1);ballM.rotation.y+=sd*1.3;
    trail.add(ballV.x,ballV.y,ballV.z,cam.position,b.s==='shot'&&b.by?CREWS[b.by.team?B2:A].a:'#ffffff',b.s==='shot'||(b.s==='pass'&&b.oop)||(h&&h.s==='dunk'&&h.sky),dt);
    s.vent.forEach((v,i)=>{const w=s.tail[0]>0?0:s.tail[1]>0?1:-1,tip=i===4&&s.phase==='tip';vs.push({a:v.on||w>=0||(tip&&s.pt>.9)?1:0,warn:v.warn||(tip?1:0),c:w>=0?wind(w?B2:A):W.T.lights?'#e6fff2':'#ff7a3c'})});
    ballS.visible=true;ballS.position.set(ballV.x,.012,ballV.z);const sz=.34+ballV.y*.09;ballS.scale.set(sz,sz,1);ballS.material.opacity=max(.12,.55-ballV.y*.08);
    for(const t of[0,1]){const m=mk[t],p=mode==='play'&&s.human[t]&&s.control[t];m.m.visible=!!p;const tg=$('g'+t);tg.hidden=!p||over>0;if(p){m.m.position.set(p.x,.018,p.z);m.u.c.value.set(CREWS[t?B2:A].a);m.u.t.value=p.turbo;m.u.time.value=tt;const mm=s.mate(p),ready=h===p&&s.lane(mm)&&(s.dh(mm)<5.6||(s.ventAt(mm)&&s.dh(mm)<9.2));m.u.k.value=s.ventAt(p)&&s.dh(p)<9.2?1:0;
        const[x,y]=toS(p.x,p.y+p.c.h+.42,p.z);tg.style.transform=`translate(-50%,-100%) translate(${clamp(x,34,innerWidth-34)}px,${max(96,y)}px)`;tg.firstChild.textContent=(s.human[1]?`P${t+1} `:'')+p.c.first;tg.classList.toggle('lob',!!ready);
        if(t===0){$('bs').textContent=h===p?'Shoot':'Jump';$('bp').textContent=h===p?'Pass':'Steal';$('bq').textContent=h===p?'Spin':'Switch'}}}
    const sh=mode==='play'&&s.p.find(p=>p.s==='shoot'&&b.h===p&&s.human[p.team]);if(sh){$('mt').dataset.g='';$('mw').textContent='';mt=.4;$('mf').style.height=clamp(sh.t/(sh.apex||.52),0,1.35)/1.35*100+'%'}mt-=dt;$('mt').hidden=mt<=0||mode!=='play';if(mt>0&&sh){const[x,y]=toS(sh.x,sh.y+1.9,sh.z);$('mt').style.transform=`translate(${x+34}px,${y-40}px)`}
    if(mode==='play')panel();sound.heat(s.tail[0]>0||s.tail[1]>0||(s.round>=4&&s.clock<20)?1:.2);
  }else{ // crew line-up
    actors[A].forEach((x,i)=>x.idle(dt,-2.75+i*1.25,i?-.35:.2,.34,i,ballV));actors[B2].forEach((x,i)=>x.idle(dt,2.75-i*1.25,i?-.35:.2,-.34,1));ballM.position.copy(ballV);trail.o.visible=false;auras.forEach(a=>a.o.visible=false);mk.forEach(m=>m.m.visible=false);ballS.visible=false;for(let i=0;i<5;i++)vs.push({a:i===4?.55:0,warn:0,c:'#ffffff'})}
  fx.update(dt*(ts<.9?.5:1));W.update(dt,tt,vs);camera(dt);flash=max(0,flash-dt*2.4);grade.uniforms.f.value=still?0:flash;
  if(ht>0&&(ht-=dt)<=0)$('hint').classList.remove('on');if(ct>0&&(ct-=dt)<=0)$('call').classList.remove('on');
}
function render(){if(lvl===0)R.render(S,cam);else comp.render()}
let last=0;function loop(t){requestAnimationFrame(loop);if(window.TEST)return;const raw=(t-last)/1e3;last=t;if(paused){pads();return}const dt=min(.05,max(.001,raw));advance(dt);render();
  if(cfg.q==='auto'&&raw<2&&lvl>0&&!document.hidden){fpsT+=raw;fpsN++;if(fpsT>2.2){if(fpsT/fpsN>.0245)quality(lvl-1);fpsT=fpsN=0}}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause(true)});
window.DBG={advance,render,key,tap,get sim(){return sim},cfg,quality,setup,title,tip,finish,THREE,cam,actors,W,over:v=>over=v};
boot();
