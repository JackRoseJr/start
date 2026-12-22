{
const $=i=>document.getElementById(i),cv=$('view'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fail=m=>{$('note').hidden=false;$('note').textContent=m;$('start').hidden=true;$('hud').hidden=true};

// ---------- settings ----------
const DEF={place:'river',light:'day',rain:.72,mist:.5,pace:1.25,vol:.7,quality:'auto',lens:true,bob:!calm,muted:false};
let set={...DEF};try{Object.assign(set,JSON.parse(localStorage.getItem('rainwalk')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('rainwalk',JSON.stringify(set))}catch(e){}};

// ---------- light, in linear colour ----------
const LIGHT={
  river:{morning:{sky:[.74,.88,.90],lo:[.120,.200,.180],hi:[.56,.71,.75],gnd:[.075,.095,.055],deep:[.030,.165,.160],exp:.92,torch:0,sat:1.02,fog:1.5},
    day:{sky:[.86,.93,.90],lo:[.085,.135,.112],hi:[.55,.655,.68],gnd:[.045,.058,.028],deep:[.026,.135,.130],exp:1.24,torch:0,sat:1.08,fog:1},
    dusk:{sky:[.40,.41,.52],lo:[.045,.058,.070],hi:[.25,.27,.35],gnd:[.040,.043,.038],deep:[.030,.070,.085],exp:.95,torch:0,sat:.95,fog:1},
    night:{sky:[.030,.038,.056],lo:[.0045,.0070,.0090],hi:[.014,.019,.028],gnd:[.004,.005,.005],deep:[.006,.022,.026],exp:1.15,torch:1,sat:1,fog:.9}},
  village:{morning:{sky:[.88,.93,.95],lo:[.44,.50,.51],hi:[.76,.81,.83],gnd:[.20,.21,.20],deep:[0,0,0],exp:.95,torch:0,sat:1.05,fog:1.8},
    day:{sky:[1.05,1.08,1.09],lo:[.46,.50,.50],hi:[1.0,1.04,1.06],gnd:[.24,.24,.22],deep:[0,0,0],exp:.98,torch:0,sat:1.16,fog:1},
    dusk:{sky:[.36,.38,.52],lo:[.105,.115,.155],hi:[.27,.28,.38],gnd:[.065,.065,.07],deep:[0,0,0],exp:.95,torch:0,sat:1.05,fog:1.1,glow:.55},
    night:{sky:[.036,.044,.070],lo:[.010,.013,.020],hi:[.024,.029,.044],gnd:[.007,.007,.008],deep:[0,0,0],exp:1.1,torch:.35,sat:1.05,fog:1.1,glow:1}}};

let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',stencil:false,depth:false})}catch(e){}
if(!renderer||!renderer.capabilities.isWebGL2){fail('This walk needs WebGL 2, and this browser has it turned off. Try a current version of Chrome, Edge, Firefox or Safari.')}else{
renderer.autoClear=false;renderer.info.autoReset=false;

const U={uTime:{value:0},uRain:{value:.7},uFog:{value:.03},uTorch:{value:0},uWet:{value:1},uGlow:{value:0},uOpen:{value:0},uCam:{value:V3()},uFwd:{value:V3(0,0,-1)},uSky:{value:V3()},uFogLo:{value:V3()},uFogHi:{value:V3()},uGnd:{value:V3()},uDeep:{value:V3()},uVel:{value:V3()},uAspect:{value:1},uNoise:{value:null},uNrm:{value:null},uAtlas:{value:null},uClay:{value:null},uFloor:{value:null},uClayN:{value:null},uFloorN:{value:null},
  uLamp:{value:[0,1,2].map(()=>new THREE.Vector4(0,-99,0,0))}};

// ---------- screen passes ----------
const quadS=new THREE.Scene,quadC=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);quad.frustumCulled=false;quadS.add(quad);
const screenMat=(f,u)=>new THREE.ShaderMaterial({vertexShader:GLSL.bakeV,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
const pass=(m,t)=>{quad.material=m;renderer.setRenderTarget(t);renderer.render(quadS,quadC)};
function bake(f,size,u={}){const t=new THREE.WebGLRenderTarget(size,size,{depthBuffer:false,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,anisotropy:8});const m=screenMat(f,u);pass(m,t);renderer.setRenderTarget(null);m.dispose();return t.texture}

// ---------- scene ----------
const scene=new THREE.Scene;scene.matrixWorldAutoUpdate=true;
const camera=new THREE.PerspectiveCamera(72,1,.07,170);camera.rotation.order='YXZ';
const mat=(v,f,o={})=>new THREE.ShaderMaterial({vertexShader:v.replaceAll(',rough*5.)',')'),fragmentShader:f,uniforms:U,...o});
const M={ground:mat(GLSL.groundV,GLSL.groundF),rock:mat(GLSL.rockV,GLSL.rockF),leaf:mat(GLSL.leafV,GLSL.leafF,{side:THREE.DoubleSide,alphaToCoverage:true,defines:{A2C:1}}),river:mat(GLSL.riverV,GLSL.riverF,{transparent:true,depthWrite:false})};
if(GLSL.streetF){M.street=mat(GLSL.streetV,GLSL.streetF);M.solid=mat(GLSL.solidV,GLSL.solidF,{side:THREE.DoubleSide});M.runoff=mat(GLSL.runoffV,GLSL.runoffF,{transparent:true,depthWrite:false,side:THREE.DoubleSide})}
const dome=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),mat(GLSL.domeV,GLSL.domeF,{side:THREE.BackSide,depthWrite:false}));dome.frustumCulled=false;dome.renderOrder=1;scene.add(dome);

const RAIN=9000,SPL=520;
function streaks(){const g=new THREE.InstancedBufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);const a=new Float32Array(RAIN*4);for(let i=0;i<a.length;i++)a[i]=Math.random();g.setAttribute('aS',new THREE.InstancedBufferAttribute(a,4));return g}
const rainG=streaks(),rain=new THREE.Mesh(rainG,mat(GLSL.rainV,GLSL.rainF,{transparent:true,depthWrite:false,side:THREE.DoubleSide}));rain.frustumCulled=false;rain.renderOrder=5;scene.add(rain);
const spG=new THREE.InstancedBufferGeometry;spG.setAttribute('position',new THREE.Float32BufferAttribute([-1.3,-.25,0,1.3,-.25,0,1.3,1.3,0,-1.3,1.3,0],3));spG.setIndex([0,1,2,0,2,3]);const spA=new THREE.InstancedBufferAttribute(new Float32Array(SPL*4).fill(-99),4);spA.setUsage(THREE.DynamicDrawUsage);spG.setAttribute('aP',spA);
spG.instanceCount=SPL;const splash=new THREE.Mesh(spG,mat(GLSL.splashV,GLSL.splashF,{transparent:true,depthWrite:false,side:THREE.DoubleSide}));splash.frustumCulled=false;splash.renderOrder=4;scene.add(splash);

// ---------- render targets ----------
let RT=null,scale=1,W=1,H=1,hq=true;
const PU={tA:{value:null},tAO:{value:null},tB:{value:null},tDepth:{value:null},uPI:{value:camera.projectionMatrixInverse},uRes:{value:new THREE.Vector2},uTime:U.uTime,uLens:{value:0},uAO:{value:1},uExp:{value:1},uSpeed:{value:0},uTorch:U.uTorch,uSat:{value:1}};
const finalM=screenMat(GLSL.finalF,PU),aoM=screenMat(GLSL.aoF,{tDepth:PU.tDepth,uPI:PU.uPI,uRes:{value:new THREE.Vector2},uScale:{value:1}}),brM=screenMat(GLSL.brightF,{tA:PU.tA,uRes:{value:new THREE.Vector2}}),blM=screenMat(GLSL.blurF,{tA:{value:null},uDir:{value:new THREE.Vector2}});
function targets(){if(RT){RT.s.depthTexture.dispose();for(const k in RT)RT[k].dispose()}
  const o={type:THREE.HalfFloatType,depthBuffer:false},q=[Math.max(2,W>>2),Math.max(2,H>>2)];
  const s=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,samples:hq?4:0});s.depthTexture=new THREE.DepthTexture(W,H,THREE.UnsignedIntType);
  RT={s,a:new THREE.WebGLRenderTarget(Math.max(2,W>>1),Math.max(2,H>>1),{depthBuffer:false}),b:new THREE.WebGLRenderTarget(...q,o),c:new THREE.WebGLRenderTarget(...q,o)};
  PU.tA.value=s.texture;PU.tDepth.value=s.depthTexture;PU.tAO.value=RT.a.texture;PU.tB.value=RT.b.texture;PU.uRes.value.set(W,H);aoM.uniforms.uRes.value.set(W>>1,H>>1);brM.uniforms.uRes.value.set(W,H)}
function resize(){const w=Math.max(1,cv.clientWidth),h=Math.max(1,cv.clientHeight),dpr=Math.min(devicePixelRatio||1,2);let k=Math.min(dpr,Math.sqrt((hq?2.6e6:1.1e6)/(w*h)))*scale;
  const nw=Math.max(2,Math.round(w*k)),nh=Math.max(2,Math.round(h*k));camera.aspect=w/h;camera.fov=w>h?70:lerp(70,88,clamp((1-w/h)/.5,0,1));camera.updateProjectionMatrix();U.uAspect.value=w/h;aoM.uniforms.uScale.value=.5/Math.tan(camera.fov*Math.PI/360);
  if(nw==W&&nh==H&&RT)return;W=nw;H=nh;renderer.setPixelRatio(1);renderer.setSize(W,H,false);targets()}
function quality(q){const was=hq;hq=q!='low';scale=q=='low'?.85:1;M.leaf.alphaToCoverage=hq;if(hq)M.leaf.defines.A2C=1;else delete M.leaf.defines.A2C;M.leaf.needsUpdate=true;PU.uAO.value=hq?1:0;if(was!=hq&&RT){targets()}resize()}
function draw(){renderer.info.reset();
  renderer.setRenderTarget(RT.s);renderer.clear();renderer.render(scene,camera);
  if(hq)pass(aoM,RT.a);
  pass(brM,RT.b);for(let i=1;i<3;i++){blM.uniforms.tA.value=RT.b.texture;blM.uniforms.uDir.value.set(i*1.3/(W>>2),0);pass(blM,RT.c);blM.uniforms.tA.value=RT.c.texture;blM.uniforms.uDir.value.set(0,i*1.3/(H>>2));pass(blM,RT.b)}
  pass(finalM,null)}

// ---------- the walker ----------
const me={x:0,t:8,eye:1.62,y:0,yaw:0,pitch:-.13,v:0,phase:0,dist:0,foot:1,auto:true,bobA:0,lookYaw:0};
let place=null,world=null,worlds={},started=false,paused=false,plants=null;
const PLACES={river:River};if(typeof Village!='undefined')PLACES.village=Village;
if(!PLACES[set.place])set.place='river';
const snd=new Sound;
const heading=t=>Math.atan2(place.x(t+1.2)-place.x(t-1.2),2.4);       // + is a bend to the right
const keys={},stick={x:0,y:0},pad={mx:0,my:0,lx:0,ly:0,run:0};
let drag=null,yawTo=0,pitchTo=-.13;
function look(dx,dy){yawTo-=dx;pitchTo=clamp(pitchTo-dy,-1.35,1.25)}

function move(dt){
  let f=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-stick.y-pad.my,r=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+stick.x+pad.mx;
  const l=Math.hypot(f,r);if(l>1){f/=l;r/=l}
  if(l>.12&&me.auto&&(f<-.2||Math.abs(r)>.35||f>.2)){setAuto(false)}
  const run=(keys.shift?1.9:1)*(1+pad.run*1.1),top=set.pace*run;
  me.yaw+=(yawTo-me.yaw)*(1-Math.exp(-dt*16));me.pitch+=(pitchTo-me.pitch)*(1-Math.exp(-dt*16));
  let dx=0,dt_=0;
  if(me.auto&&started){const h0=heading(me.t);me.v+=(top-me.v)*(1-Math.exp(-dt*2.4));const s=me.v*dt;
    const h=heading(me.t+1.6),want=place.x(me.t+1.2)+.22*Math.sin(me.t*.31);const a=clamp(Math.atan2(want-me.x,1.2),-.9,.9);
    dx=Math.sin(a)*s;dt_=Math.cos(a)*s;const turn=heading(me.t+dt_)-h0;yawTo-=turn;me.yaw-=turn}
  else{const w=l>.12?top*Math.min(1,l)*(f<0?.75:1):0;me.v+=(w-me.v)*(1-Math.exp(-dt*7));if(l>.12){me.dx=(Math.sin(-me.yaw)*f+Math.cos(me.yaw)*r)/Math.min(1,l);me.dt=(Math.cos(me.yaw)*f+Math.sin(me.yaw)*r)/Math.min(1,l)}
    dx=(me.dx||0)*me.v*dt;dt_=(me.dt||0)*me.v*dt}
  const ox=me.x,ot=me.t;me.x+=dx;me.t+=dt_;
  for(const[a,b,R]of world.blockers(me.t)){const u=me.x-a,v=me.t-b,D=Math.hypot(u,v),m=R*.85+.24;if(D<m&&D>.001){const k=m/D;const nx=a+u*k,nt=b+v*k;
      if(me.auto){me.x=nx;me.t+=Math.max(0,.15*dt)}else{me.x=nx;me.t=nt}}}
  const c=place.x(me.t),hi=place.maxD??(place.shore(me.t)+.75);me.x=clamp(me.x,c+place.minD,c+hi);
  const go=Math.hypot(me.x-ox,me.t-ot);me.dist+=go;
  const gy=place.height(me.x,me.t)*.4+place.height(me.x+.25,me.t+.2)*.2+place.height(me.x-.25,me.t+.2)*.2+place.height(me.x,me.t-.3)*.2;
  me.y+=(gy-me.y)*(1-Math.exp(-dt*(started?9:30)));
  const stride=.70+.10*Math.max(0,me.v-1);me.phase+=go/stride*Math.PI;
  me.bobA+=((set.bob?Math.min(1,me.v/1.1):0)-me.bobA)*(1-Math.exp(-dt*5));
  const n=Math.floor(me.phase/Math.PI+.5);if(n!=me.n){if(me.n!=null&&started&&go>0){me.foot=-me.foot;const d=me.x-c;const dep=place.river?clamp((.10-me.y)*5,0,1):0;snd.step(Math.max(dep,.18+.35*set.rain*(place.river?n2(me.x*.9,me.t*.9):.8)),!place.river,me.foot);if(dep>.2)for(let i=0;i<8;i++)hitAt(me.x+(Math.random()-.5)*.5,me.t+.3*Math.random())}me.n=n}
  const b=me.bobA,p=me.phase,T=U.uTime.value,hand=set.bob?1:0;
  camera.position.set(me.x+Math.sin(p)*.020*b*Math.cos(me.yaw),me.y+me.eye-Math.abs(Math.cos(p))*.042*b+.02*b+Math.sin(T*.9)*.006*hand,-me.t);
  camera.rotation.set(me.pitch+Math.sin(p*2+.6)*.0045*b+Math.sin(T*.61)*.004*hand,me.yaw+Math.sin(p+.4)*.006*b+Math.sin(T*.43)*.005*hand,Math.sin(p)*.0055*b+Math.sin(T*.37)*.003*hand);
  camera.updateMatrixWorld();
  U.uVel.value.set(dx/Math.max(dt,.001),0,-dt_/Math.max(dt,.001)).clampLength(0,6);PU.uSpeed.value=calm?0:Math.min(1.6,me.v/1.25)*(.5+.5*set.pace/2)}

// ---------- splashes ----------
let spI=0,spDebt=0;
function hitAt(x,t){const y=place.surface?place.surface(x,t):Math.max(place.height(x,t),0);spA.setXYZW(spI,x,y+.012,-t,U.uTime.value-Math.random()*.05);spI=(spI+1)%SPL}
function splashes(dt){spDebt+=dt*set.rain*set.rain*1900;let n=Math.min(spDebt|0,120);spDebt-=spDebt|0;const h=me.yaw;for(;n-->0;){const r=.6+Math.pow(Math.random(),.7)*7.5,a=-h+(Math.random()-.5)*2;if(Math.random()<.4&&!place.river){const c=world.chunks.get(Math.floor(me.t/CL)+(Math.random()*2|0)),d=c&&c.drips&&c.drips[Math.random()*c.drips.length|0];if(d){const u=Math.random();hitAt(lerp(d[0],d[2],u),lerp(d[1],d[3],u));continue}}hitAt(me.x+Math.sin(a)*r,me.t+Math.cos(a)*r)}spA.needsUpdate=true}

// ---------- weather ----------
const now={};function weather(dt){const L=LIGHT[set.place][set.light],k=dt>1?1:1-Math.exp(-dt*1.6);
  for(const n of['sky','lo','hi','gnd','deep']){now[n]=now[n]||[...L[n]];for(let i=0;i<3;i++)now[n][i]+=(L[n][i]-now[n][i])*k}
  for(const[n,v]of Object.entries({exp:L.exp,torch:L.torch,sat:L.sat,glow:L.glow||0,fog:L.fog*lerp(.35,2.0,set.mist)*(1+.3*set.rain),rain:set.rain,wet:.55+.45*smooth(0,.35,set.rain)}))now[n]=now[n]==null?v:now[n]+(v-now[n])*k;
  U.uSky.value.set(...now.sky);U.uFogLo.value.set(...now.lo);U.uFogHi.value.set(...now.hi);U.uGnd.value.set(...now.gnd);U.uDeep.value.set(...now.deep);
  U.uTorch.value=now.torch;U.uGlow.value=now.glow;U.uFog.value=(place.river?.021:.0135)*now.fog;U.uRain.value=now.rain;U.uWet.value=now.wet;U.uOpen.value=place.river?0:.42;
  PU.uExp.value=now.exp;PU.uSat.value=now.sat;PU.uLens.value+=((set.lens?set.rain*(.25+.75*smooth(-.35,.5,me.pitch)):0)-PU.uLens.value)*k;
  rainG.instanceCount=Math.round(RAIN*(set.rain<.01?0:.06+.94*Math.pow(set.rain,1.3))*(hq?1:.6));
  const lamps=place.lamps?place.lamps(me.t):[];for(let i=0;i<3;i++){const l=lamps[i];U.uLamp.value[i].set(l?l[0]:0,l?l[1]:-99,l?l[2]:0,l?now.glow*l[3]:0)}}

// ---------- frame ----------
let last=0,slow=0,avg=16,cool=0;
function tick(dt){U.uTime.value=(U.uTime.value+dt)%3600;move(dt);weather(dt);if(set.rain>.01)splashes(dt);
  U.uCam.value.copy(camera.position);camera.getWorldDirection(U.uFwd.value);
  if(!world.step(me.t)&&Math.abs(me.t-(world.at??-99))>1){world.at=me.t;world.thin(me.t)}
  const side=Math.cos(me.yaw);snd.update({rain:set.rain,village:!place.river,river:place.river?place.shore(me.t)-(me.x-place.x(me.t)):0,rapid:place.river?place.rapid(me.t):0,side,roof:place.roof?place.roof(me.t):0,paused:paused||!started,onThunder:()=>rumble(.35,.15,1400)});
  if(started)$('dist').textContent=me.dist<1000?Math.floor(me.dist)+' m':(me.dist/1000).toFixed(2)+' km'}
function loop(ms){requestAnimationFrame(loop);readPad((ms-last)/1000);if(document.hidden||held){last=ms;return}
  const raw=ms-last;last=ms;const dt=Math.min(.05,Math.max(.001,raw/1000));tick(dt);draw();
  if(set.quality=='auto'&&started&&raw<3000){avg=avg*.95+Math.min(raw,250)*.05;if(--cool<0){if(avg>25){if(scale>.5){scale=Math.max(.45,scale*.85);resize()}else if(hq){quality('low');scale=.7;resize()}cool=70}else if(avg<13.5&&scale<1&&hq){scale=Math.min(1,scale*1.08);resize();cool=160}}}}
let held=false;

// ---------- places ----------
function enter(name,keep){place=PLACES[name];set.place=name;if(world)for(const c of world.chunks.values())c.group.visible=false;
  if(!worlds[name]){plants=plants||buildPlants(M);worlds[name]=new World(scene,M,name=='river'?plants:place.plants(plants,M),place)}
  world=worlds[name];for(const c of world.chunks.values())c.group.visible=true;
  if(!keep){me.t=place.start??8;me.dist=0}me.x=place.x(me.t);me.y=place.height(me.x,me.t);me.yaw=yawTo=-heading(me.t)+(place.gaze||0);me.pitch=pitchTo=place.gaze?-.08:-.13;me.v=0;now.sky=null;for(const k in now)delete now[k]}
async function grow(name,bar){enter(name);const n=9*7;let i=0;while(world.step(me.t)){i++;if(i%3==0){bar&&bar(Math.min(1,i/n));await new Promise(r=>setTimeout(r))}}}
async function go(name){if(name==set.place||held)return;const n=$('note');n.hidden=false;n.textContent=PLACES[name].arriving;held=true;await new Promise(r=>setTimeout(r,60));await grow(name);held=false;n.hidden=true;ui();save()}

// ---------- controls ----------
function setAuto(v){me.auto=v;$('walk').setAttribute('aria-pressed',v);$('walkText').textContent=v?'Walking':'On foot'}
function ui(){for(const k of['rain','mist','pace','vol'])$(k).value=set[k];$('lens').checked=set.lens;$('bob').checked=set.bob;
  for(const id of['light','quality','place','place0'])if($(id))for(const b of $(id).children)b.setAttribute('aria-pressed',b.dataset.v==set[id.replace('0','')]);
  $('mute').textContent=set.muted?'Sound off':'Sound on';$('mute').setAttribute('aria-pressed',set.muted);snd.muted=set.muted;snd.vol=set.vol;
  const p=PLACES[set.place];if($('blurb'))$('blurb').textContent=p.blurb||''}
for(const k of['rain','mist','pace','vol'])$(k).oninput=e=>{set[k]=+e.target.value;ui();save()};
for(const k of['lens','bob'])$(k).onchange=e=>{set[k]=e.target.checked;save()};
$('light').onclick=e=>{if(e.target.dataset.v){set.light=e.target.dataset.v;ui();save()}};
$('quality').onclick=e=>{if(e.target.dataset.v){set.quality=e.target.dataset.v;quality(set.quality);ui();save()}};
for(const id of['place','place0'])if($(id))$(id).onclick=e=>{if(e.target.dataset.v)go(e.target.dataset.v)};
$('walk').onclick=()=>setAuto(!me.auto);
const toggleMute=()=>{set.muted=!set.muted;ui();save()};$('mute').onclick=toggleMute;
// inside Jack's game library the page is framed and opened with ?library
const inLib=/[?&]library/.test(location.search)&&parent!==self,tell=m=>{if(inLib)parent.postMessage(m,location.origin)};
if(inLib){$('leave').hidden=false;$('leave').onclick=()=>tell({type:'library:exit'})}
const panel=v=>{$('panel').hidden=!v;tell({type:'library:back',show:v});$('set').setAttribute('aria-expanded',v);if(v&&document.pointerLockElement)document.exitPointerLock()};
$('set').onclick=()=>panel($('panel').hidden);
$('full').onclick=()=>{try{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p&&p.catch&&p.catch(()=>{$('full').textContent='Full screen is blocked here'})}catch(e){$('full').textContent='Full screen is blocked here'}};
function begin(){if(started||$('go').disabled)return;started=true;tell({type:'library:back',show:false});snd.start();$('start').classList.add('gone');$('hud').classList.remove('off');$('stick').hidden=!touch;cv.focus({preventScroll:true})}
$('go').onclick=begin;
const touch=matchMedia('(pointer:coarse)').matches;
$('keys').textContent=touch?'You walk on your own. Drag to look around, or use the round pad to steer.':'You walk on your own. Drag to look around. WASD or arrows to steer, Shift to hurry, Space to stop or go. A game controller works too.';
cv.onpointerdown=e=>{if(!$('panel').hidden){panel(false)}drag={id:e.pointerId,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(_){}};
cv.onpointermove=e=>{if(!drag||drag.id!=e.pointerId)return;const k=(e.pointerType=='touch'?.0052:.0038);look(-(e.clientX-drag.x)*k,-(e.clientY-drag.y)*k);drag.x=e.clientX;drag.y=e.clientY};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
addEventListener('keydown',e=>{const k=e.key.toLowerCase(),inUi=e.target.closest&&e.target.closest('#panel,button,input');
  if(k=='escape')return panel(false);if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(!started){if(k=='enter'&&!inUi)begin();return}
  if(inUi&&(k==' '||k=='enter'||k.startsWith('arrow')))return;
  if(k==' '){e.preventDefault();if(me.auto){me.v=0;me.dx=me.dt=0}setAuto(!me.auto);return}
  if(k=='m')toggleMute();if(k=='h')$('hud').classList.toggle('off');if(k.startsWith('arrow'))e.preventDefault();keys[k]=true});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
{const s=$('stick'),n=s.firstElementChild;let id=null;const at=e=>{const b=s.getBoundingClientRect(),x=(e.clientX-b.left-b.width/2)/44,y=(e.clientY-b.top-b.height/2)/44,l=Math.max(1,Math.hypot(x,y));stick.x=x/l;stick.y=y/l;n.style.transform=`translate(${stick.x*36}px,${stick.y*36}px)`};
 s.onpointerdown=e=>{id=e.pointerId;s.setPointerCapture(id);at(e)};s.onpointermove=e=>{if(e.pointerId==id)at(e)};s.onpointerup=s.onpointercancel=()=>{id=null;stick.x=stick.y=0;n.style.transform=''}}

// ---------- game controller (standard mapping) ----------
let padWas=[],padSeen=false,padLive=null,repeat=0;
const dead=v=>{const a=Math.abs(v);return a<.14?0:Math.sign(v)*Math.pow((a-.14)/.86,1.5)};
function rumble(strong,weak,ms){try{const a=padLive&&padLive.vibrationActuator;if(a&&!calm)a.playEffect('dual-rumble',{duration:ms,strongMagnitude:strong,weakMagnitude:weak}).catch(()=>{})}catch(e){}}
const fields=()=>[...$('panel').querySelectorAll('button:not(:disabled),input')].filter(e=>e.offsetParent);
function readPad(dt){let g=null;try{for(const p of navigator.getGamepads?navigator.getGamepads():[])if(p&&p.connected&&(p.mapping=='standard'||p.axes.length>=4)){g=p;if(p.buttons.some(b=>b.pressed))break}}catch(e){}
  padLive=g;if(!g){if(padSeen){pad.mx=pad.my=pad.lx=pad.ly=pad.run=0;padSeen=false}return}
  if(!padSeen){padSeen=true;padHelp()}
  dt=Math.min(dt,.05);const ax=g.axes,B=g.buttons.map(b=>b.pressed),hit=i=>B[i]&&!padWas[i],open=!$('panel').hidden;
  pad.mx=dead(ax[0]||0);pad.my=dead(ax[1]||0);look(dead(ax[2]||0)*2.5*dt,dead(ax[3]||0)*1.7*dt);pad.run=g.buttons[7]?g.buttons[7].value:0;
  if(!started){if(hit(0)||hit(9))begin();if((hit(14)||hit(15))&&PLACES.village)go(set.place=='river'?'village':'river')}
  else{
    if(hit(9)&&!B[8]){panel(!open);if(!open)fields()[0]?.focus()}
    else if(open){const f=fields(),i=f.indexOf(document.activeElement);if(hit(1))panel(false);if(hit(0)&&i>=0&&f[i].type!='range')f[i].click();
      if(hit(12)||hit(13)){const e=f[(Math.max(i,0)+(hit(13)?1:-1)+f.length)%f.length];e.focus();e.scrollIntoView({block:'nearest'})}
      repeat-=dt;const lr=(B[15]?1:0)-(B[14]?1:0);if(lr&&i>=0&&(hit(14)||hit(15)||repeat<0)){repeat=hit(14)||hit(15)?.35:.06;const e=f[i];if(e.type=='range'){e.value=+e.value+lr*(e.max-e.min)/25;e.dispatchEvent(new Event('input'))}else if((hit(14)||hit(15))&&f[i+lr])f[i+lr].focus()}}
    else{if(hit(0)){if(me.auto){me.v=0;me.dx=me.dt=0}setAuto(!me.auto)}
      if(hit(2))toggleMute();if(hit(3)){const l=['morning','day','dusk','night'];set.light=l[(l.indexOf(set.light)+1)%4];ui();save()}
      if(hit(11)){yawTo=-heading(me.t);pitchTo=-.13}
      const r=(B[5]||B[15]?1:0)-(B[4]||B[14]?1:0),m=(B[12]?1:0)-(B[13]?1:0);if(r||m){set.rain=clamp(set.rain+r*dt*.5,0,1);set.mist=clamp(set.mist+m*dt*.5,0,1);ui();save()}}}
  padWas=B}
function padHelp(){$('keys').textContent='Controller ready. Left stick to walk, right stick to look, A to stop or go, right trigger to hurry, bumpers for rain, Y for the light, Menu for everything else.'}
addEventListener('gamepadconnected',padHelp);

// ---------- start ----------
addEventListener('resize',resize);document.addEventListener('visibilitychange',()=>{paused=document.hidden;if(snd.c)paused?snd.c.suspend():started&&snd.c.resume()});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('The graphics driver stopped. Reload the page to walk on.')});
(async()=>{const bar=p=>$('go').style.setProperty('--p',p),rest=()=>new Promise(r=>setTimeout(r,16));await rest();
  U.uNoise.value=bake(GLSL.bakeNoise,512);bar(.04);await rest();U.uNrm.value=bake(GLSL.bakeNormal,1024);
  for(const[k,m]of[['uClay',0],['uFloor',1],['uClayN',2],['uFloorN',3]]){U[k].value=bake(GLSL.bakeGround,1024,{uMode:{value:m}});await rest()}bar(.14);
  U.uAtlas.value=paintAtlas();bar(.28);await rest();
  plants=buildPlants(M);bar(.4);await rest();quality(set.quality);
  await grow(set.place,p=>bar(.4+.55*p));ui();weather(9);tick(.016);renderer.compile(scene,camera);
  $('goText').textContent='Start walking';$('go').disabled=false;bar(1);
  if(!window.__still)requestAnimationFrame(m=>{last=m;loop(m)})
})().catch(e=>{console.error(e);fail('The forest failed to grow: '+e.message)});
window.rainwalk={me,pad:readPad,set,U,PU,tick,draw,begin,go,enter,weather,look,get world(){return world},renderer,scene,camera,size:(w,h,l)=>{hq=l!==0;W=0;scale=1;resize()},jump(t,yaw,pitch){me.t=t;me.x=place.x(t);me.y=place.height(me.x,t);yawTo=me.yaw=-heading(t)+(yaw||0);pitchTo=me.pitch=pitch??-.13;while(world.step(t));world.thin(t)}};
}}
