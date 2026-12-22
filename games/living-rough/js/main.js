/** Entry point: renderer, input, the frame loop, interiors, bus rides, saving and loading. */
import * as THREE from 'three';
import {GU,Post} from './gfx.js';
import {genCity,districtAtPos} from './citygen.js';
import {Sim,newState,migrate} from './sim.js';
import {World} from './world3d.js';
import {Player} from './player.js';
import {Sound} from './audio.js';
import {UI} from './ui.js';
import {NPCS,SERVICES,WAY,BARKS} from './data.js';
import {BACKSTORIES} from './backstories.js';
import {layoutFor,collideIn,blockedIn} from './interiors.js';
import {buildInterior} from './interior3d.js';
import {busNet} from './buses.js';
import {Stage} from './stage.js';
import {Markers} from './life.js';
import {gestureFor} from './staging.js';
import {DogPack,makeDog} from './dog3d.js';
import {AutoWalk} from './auto.js';
import {Pad} from './padctl.js';
import {touchControls} from './touch.js';
import {Photo} from './photo.js';
import {library} from './library.js';
import {makeFigure,setFace} from './figures.js';
import {pose} from './poses.js';

/** localStorage with an in-memory fallback, so the game still runs where storage is blocked. */
const store={mem:{},
  get(k){try{const v=localStorage.getItem(k);if(v!==null)return v;}catch(e){}return k in this.mem?this.mem[k]:null;},
  set(k,v){this.mem[k]=v;try{localStorage.setItem(k,v);}catch(e){}}};
const byId=id=>document.getElementById(id);

class Game{
  constructor(){
    this.canvas=byId('c');this.stick={x:0,y:0};this.lib=null;this.level='high';this.scale=1;this.ft=16;this.ftT=0;this.settings={dayLen:24,fov:60,sens:1,invertY:false,quality:'auto',vol:.7,music:.7,buses:true,tempUnit:'F',beacon:true};
    try{Object.assign(this.settings,JSON.parse(store.get('lr_settings')||'{}'));}catch(e){}
    try{this.renderer=new THREE.WebGLRenderer({canvas:this.canvas,antialias:true,powerPreference:'high-performance'});}
    catch(e){byId('fatal').style.display='flex';byId('boot').remove();return;}
    this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.0;this.post=new Post(this.renderer);this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    this.camera=new THREE.PerspectiveCamera(60,1,.15,2600);
    this.audio=new Sound();this.ui=new UI(this);this.keys=new Set();this.mode='menu';this.last=0;this.near=null;this.discT=0;this.menuT=0;this.sim=null;this.player=null;
    this.inside=null;this.ride=null;this.waiting=null;this.fading=false;this.stage=new Stage(this);this.markers=new Markers();this.marks=[];this.ff=false;this.lastSpot=null;this.camRide=new THREE.Vector3();this.tmpV=new THREE.Vector3();
    this.level=this.settings.quality==='auto'?this.guess():this.settings.quality;this.auto=new AutoWalk(this);this.pad=new Pad(this);this.photo=new Photo(this);this.touchUi=touchControls(this);this.lib=library(this);this.build(20261);this.applySettings();this.bind();this.resize();this.titleScene();this.ui.menu();if(this.lib)this.lib.show(false);
    requestAnimationFrame(()=>setTimeout(()=>{byId('boot').className='off';setTimeout(()=>byId('boot').remove(),1000);},60));
    this._f=t=>this.frame(t);requestAnimationFrame(this._f);
  }
  /** First guess at a picture level from the graphics chip; then the frame time decides. */
  guess(){try{const gl=this.renderer.getContext(),e=gl.getExtension('WEBGL_debug_renderer_info'),n=e?String(gl.getParameter(e.UNMASKED_RENDERER_WEBGL)):'';if(/swiftshader|llvmpipe|software/i.test(n))return 'low';if(/mali-[gt]?[1-6]|adreno \(tm\) [1-5]|powervr|hd graphics|uhd graphics [56]/i.test(n)||(matchMedia('(pointer:coarse)').matches&&!/apple/i.test(n)))return 'medium';}catch(e){}return 'high';}
  /** Keep it smooth: drop the resolution a little when frames run long, raise it again when there is room. */
  pace(dt){
    if(document.hidden||dt>.09&&this.ftT<1){this.ftT+=dt;return;}this.ft+=(dt*1000-this.ft)*.05;this.ftT+=dt;if(this.ftT<2.5)return;
    if(this.ft>24&&this.scale>.55){this.scale=Math.max(.55,this.scale-.12);this.ftT=0;this.size();}else if(this.ft<17.5&&this.scale<1){this.scale=Math.min(1,this.scale+.06);this.ftT=-4;this.size();}
    else if(this.ft>30&&this.scale<=.56&&this.settings.quality==='auto'&&this.level==='high'){this.level='medium';this.scale=.8;this.ftT=-3;this.applySettings();}
  }
  size(){const q=this.level;GU.uDetail.value=q==='low'?26:q==='medium'?70:130;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,q==='low'?1:q==='medium'?1.25:1.75)*this.scale);this.resize();}
  /** The people and places behind the title: a night by the fire, then the city at other hours. */
  titleScene(){
    const c=this.city,f=c.fire,S=this.titleG=new THREE.Group(),mk=(o,x,z,ps,face,y=0)=>{const F=makeFigure(o),r=pose(F,ps,1.3,.45);F.g.position.set(f.x+x,r.y+y,f.z+z);F.g.rotation.y=face===undefined?Math.atan2(-x,-z):face;setFace(F,'');S.add(F.g);return {F,ps,y,t:Math.random()*9};};
    this.titleF=[mk({skin:0xc9a07c,top:0x5b6470,legs:0x3a4250,hat:0x8a3a34,coat:true},-1.75,.55,'warm'),mk({skin:0x8a5f44,top:0x6a5a3a,legs:0x2f3640,hair:'curly',beard:true,hairCol:0x2a2420,coat:true},.75,1.75,'sitfloor'),mk({skin:0xe0b896,top:0x4a5a72,legs:0x4a4038,hair:'long',hairCol:0x9a9a96,extra:'scarf',extraCol:0xb8863a,coat:true},1.95,-.35,'sitfloor')];
    const d=this.titleDog=makeDog();d.g.position.set(f.x-.35,0,f.z+1.75);d.g.rotation.y=-2.2;S.add(d.g);this.scene.add(S);
  }
  build(seed,map){
    if(this.world)this.world.dispose();
    this.city=genCity(seed,map||'city');this.net=busNet(this.city);this.scene=new THREE.Scene();this.renderer.shadowMap.enabled=this.level!=='low';
    this.world=new World(this.scene,this.city,this.level!=='low',true,this.level==='high');this.dogs=new DogPack(this.world,this.city);this.world.setBuses(this.settings.buses);this.ui.buildMap(this.city);
    this.inter=this.city.inter.slice();for(const id in this.city.npc)this.inter.push({type:'npc',id,x:this.city.npc[id].x,z:this.city.npc[id].z});
  }
  applySettings(){
    const S=this.settings;store.set('lr_settings',JSON.stringify(S));
    this.camera.fov=S.fov;this.camera.updateProjectionMatrix();if(this.world)this.world.setBuses(S.buses);this.audio.setVolume(S.vol,S.music);if(S.quality!=='auto')this.level=S.quality;if(this.sim){this.sim.dayMinutes=S.dayLen;this.sim.unit=S.tempUnit;}
    const sh=this.level!=='low';if(this.renderer.shadowMap.enabled!==sh){this.renderer.shadowMap.enabled=sh;this.world.shadows=sh;this.world.sun.castShadow=sh;this.scene.traverse(o=>{if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])m.needsUpdate=true;});}
    this.size();
  }
  resize(){const w=window.innerWidth,h=window.innerHeight;this.renderer.setSize(w,h,false);this.camera.aspect=w/Math.max(1,h);this.camera.updateProjectionMatrix();if(this.ui.kind==='citymap'&&this.ui.mapResize)this.ui.mapResize();}
  unlock(){this.keys.clear();try{if(document.pointerLockElement)document.exitPointerLock();}catch(e){}}
  /** Where you are on the city map, even when inside a building. */
  where(){return this.inside?this.inside.out:this.player.pos;}

  // ---- starting, saving, loading ----
  begin(state){
    this.stage.reset();this.clearInside();this.ride=null;this.waiting=null;this.lastSpot=null;this.auto.stop();
    this.build(state.seed,state.map);this.sim=new Sim(this.city,state);this.sim.dayMinutes=this.settings.dayLen;this.sim.unit=this.settings.tempUnit;
    this.player=new Player(this.scene,this.city);this.player.stick=this.stick;const p=state.pos||{x:this.city.spawn.x,z:this.city.spawn.z,yaw:0,heading:0};
    this.player.pos.set(p.x,0,p.z);this.player.yaw=p.yaw||0;this.player.heading=state.pos?p.heading||0:Math.PI+(p.yaw||0);
    this.mode='play';document.body.classList.remove('menu');this.ui.close();this.audio.start();
    if(state.inside){try{this.enter(state.inside,true,state.inside.startsWith('x:')?{x:p.x,z:p.z,yaw:p.yaw||0,heading:p.heading||0}:null);}catch(e){console.warn('could not restore interior',e);state.inside=null;}}
    if(state.ride&&this.settings.buses&&state.ride.li!==undefined&&this.net.lines[state.ride.li]){this.ride=Object.assign({ff:false},state.ride);this.sim.env.inside={heated:true,warm:0};this.camRide.set(p.x,8,p.z);}
    if(state.ended)this.ui.ending(state.ended.id);
  }
  start(o){
    this.begin(newState(o));const b=BACKSTORIES[o.backstory];
    this.ui.card({sub:'How you got here · '+b.name,title:'The last night',text:b.line+' You kept '+b.keep+'.'});
    this.ui.card({sub:'Day 1 · Monday · Autumn',title:'Chapter 1 · '+WAY[0].title,text:this.city.map.name+'. 5:30 AM, '+this.city.map.intro+'. You have what is in your pockets, and a leaflet with four addresses on it: the shelter, the library, a soup kitchen, an outreach office.'});
    if(this.touch)this.sim.note('Left thumb walks, right side looks. Use does whatever the prompt says. Go walks you to your goal.');else if(this.usingPad)this.sim.note('Left stick walks, right stick looks. A uses. X: what can I do here. D-pad right walks you to your goal.');
    else{this.sim.note('W A S D to walk, mouse to look (click the view first). E uses what is in front of you. G: what can I do here.');this.sim.note('F walks you to your goal. J journal, M map, H what do I need most, Esc phone.');}
  }
  save(slot){
    const s=this.sim.s,p=this.player,w=this.where();
    s.pos=this.inside?{x:w.x,z:w.z,yaw:w.yaw,heading:w.heading}:{x:p.pos.x,z:p.pos.z,yaw:p.yaw,heading:p.heading};
    s.inside=this.inside?this.inside.key:null;s.ride=this.ride?{li:this.ride.li,k:this.ride.k,req:this.ride.req,sneak:this.ride.sneak,last:this.ride.last}:null;s.ts=Date.now();
    store.set('lr_save_'+slot,this.sim.serialize());if(slot!=='auto')this.ui.note('Saved to slot '+slot+'.','good');
  }
  load(slot){
    try{this.begin(migrate(JSON.parse(store.get('lr_save_'+slot))));this.ui.note('Loaded.','good');}
    catch(e){console.error(e);this.ui.note('That save could not be read.','bad');}
  }
  saveInfo(slot){try{const s=JSON.parse(store.get('lr_save_'+slot));return s?s.name+' · Day '+(Math.floor(s.t/1440)+1)+' · '+WAY[s.way.step].title:null;}catch(e){return null;}}
  latestSave(){let best=null;for(const slot of ['auto','1','2','3']){try{const s=JSON.parse(store.get('lr_save_'+slot));if(s&&(!best||(s.ts||0)>best.ts))best={slot,ts:s.ts||0,info:this.saveInfo(slot)};}catch(e){}}return best;}
  toMenu(){this.auto.stop();document.body.classList.remove('photo');this.stage.reset();this.clearInside();this.ride=null;if(this.player&&this.player.fig.g.parent)this.player.fig.g.parent.remove(this.player.fig.g);this.sim=null;this.player=null;this.mode='menu';document.body.classList.add('menu');this.unlock();this.ui.prompt('');byId('act').className='';byId('busbar').className='';this.canvas.style.filter='';this.ui.lastFilter='';this.markers.show(this.scene,[],0);this.build(20261);this.titleScene();this.menuT=0;this.ui.menu();}

  // ---- interiors ----
  fade(fn){if(this.fading)return;this.fading=true;byId('fade').className='on';setTimeout(()=>{try{fn();}finally{byId('fade').className='';this.fading=false;}},260);}
  /** Go inside: key is 'svc:<id>' or 'b:<building index>'. */
  enter(key,instant,outO){
    const go=()=>{
      const lay=layoutFor(this.city,key),I=buildInterior(lay),p=this.player,[kind,id]=key.split(':');
      let o=outO;if(o){}else if(kind==='svc'){const sv=this.city.services[id];o={x:sv.x+sv.face*.6,z:sv.z,nx:sv.face,nz:0};}else{const D=this.city.buildings[+id].door;o={x:D.x+D.nx*1.7,z:D.z+D.nz*1.7,nx:D.nx,nz:D.nz};}
      if(!outO){o.heading=Math.atan2(o.nx,o.nz);o.yaw=Math.atan2(-o.nx,-o.nz);}
      this.inside={key,lay,I,out:o,t0:this.sim.s.t};
      p.setSpace({collide:(q,r)=>collideIn(lay,q,r),blocked:(x,z)=>blockedIn(lay,x,z),ceil:lay.H,scene:I.scene});
      p.pos.set(lay.spawn.x,0,lay.spawn.z);p.vel.set(0,0,0);p.yaw=0;p.heading=Math.PI;p.pitch=.22;
      const s=this.sim.s;s.inside=key;this.sim.env.inside={heated:lay.heated,warm:lay.warm};this.sim.env.place=lay.name;this.near=null;this.ui.prompt('');
      if(lay.svc)s.known['svc_'+lay.svc]=1;
    };
    if(instant)go();else this.fade(go);
  }
  clearInside(){if(!this.inside)return;this.inside.I.dispose();this.inside=null;if(this.sim){this.sim.env.inside=null;this.sim.env.place='';this.sim.s.inside=null;}}
  leave(instant){
    if(!this.inside)return;
    const go=()=>{if(!this.inside)return;const o=this.inside.out,p=this.player;this.clearInside();p.setSpace(p.outdoor);p.pos.set(o.x,0,o.z);p.vel.set(0,0,0);p.yaw=o.yaw;p.heading=o.heading;p.pitch=.3;this.near=null;};
    if(instant)go();else this.fade(go);
  }
  /** Staff close up, guards move you on. Checked once a second while inside. */
  insideRules(){
    const I=this.inside,sim=this.sim,s=sim.s,L=I.lay;if(s.activity||this.ui.blocking()||this.fading||(!L.svc&&!L.b0))return;
    if(L.svc){if(!sim.isOpen(L.svc)&&!sim.svc(L.svc).actions.length){this.ui.note('"We are closing up now." Someone holds the door for you.','warn');this.leave();}return;}
    const b=L.b0;
    if(b.kind!=='house'&&b.kind!=='vacant'&&!sim.bOpen(b)){this.ui.note('"Closing time, sorry." The lights go off behind you.','warn');this.leave();return;}
    if(L.guard&&s.t-I.t0>L.guard){this.ui.note(sim.rng.pick(BARKS[b.kind==='office'?'guard':'worker']),'warn');this.leave();}
  }

  /** Play a short gesture for an instant action, so you see it happen. */
  gesture(label){
    if(!this.player||this.sim.s.activity||this.ride)return;const sp=gestureFor(label);
    this.stage.start(sp,null,1.3);this.keys.clear();if(this.inside&&sp.pose!=='search')this.inside.I.give(this.player.pos);
  }
  /** Work scenes (the building site, the restaurant kitchen): you come back out where you went in. */
  toScene(name){const p=this.player,out=this.inside?this.inside.out:{x:p.pos.x,z:p.pos.z,yaw:p.yaw,heading:p.heading,nx:0,nz:0};this.clearInside();this.enter('x:'+name,true,out);}
  fromScene(){this.leave(true);}

  // ---- buses ----
  busHere(st){for(const r of this.net.all(st.id,this.sim.s.t,1))if(r.arr[0]&&r.arr[0].here)return r.arr[0];return null;}
  nextBus(st){return this.net.all(st.id,this.sim.s.t,1).map(r=>r.arr[0]).filter(Boolean).sort((a,b)=>a.t-b.t)[0]||null;}
  lineName(li,dir){const L=this.net.lines[li];return 'Line '+L.id+' to '+this.city.stops[this.net.dest(li,dir)].name;}
  waitBus(st,a){this.waiting={sid:st.id,li:a.li,dir:a.dir,k:a.k};this.sim.act('wait',Math.max(.5,a.t-this.sim.s.t+.5),'Waiting for the '+this.sim.clockText(a.t)+' bus',{cover:true,rest:true,eff:{busHere:1}});}
  boardBus(st,a,sneak,sleep){
    const sim=this.sim;if(!sim.boardBus(sneak))return;
    this.ride={li:a.li,k:a.k,req:false,sneak,last:st.id,ff:false};sim.env.inside={heated:true,warm:0};
    const P=this.net.pos(a.li,a.k,sim.s.t);this.camRide.set(P.x-P.fx*16,8,P.z-P.fz*16);this.audio.tone(660,.12,.05);
    sim.note(sneak?'You step on behind someone else and keep walking. The driver does not look up. Yet.':'The reader beeps. You find a seat.');
    if(sleep)sim.sleepAt({type:'bus',name:'Night bus',indoors:true,q:.38,safe:.8,police:0});
  }
  pullCord(){
    const R=this.ride,sim=this.sim,P=this.net.pos(R.li,R.k,sim.s.t);
    if(P.at!==null){this.alight(P.at);return;}
    if(!R.req){R.req=true;this.audio.tone(880,.25,.07);setTimeout(()=>this.audio.tone(880,.3,.06),180);sim.note('Ding. "Stopping."');}
  }
  alight(sid){
    const st=this.city.stops[sid],sim=this.sim,p=this.player;if(sim.s.activity)sim.cancel();
    this.ride=null;sim.s.ride=null;sim.env.inside=null;p.pos.set(st.x,0,st.z);p.vel.set(0,0,0);p.yaw=st.ry+Math.PI;p.heading=st.ry;
    if(st.svc)sim.s.known['svc_'+st.svc]=1;sim.note('You get off at '+st.name+'.');
  }
  rideUpdate(dt){
    const R=this.ride,sim=this.sim,s=sim.s,blocked=this.ui.blocking();
    if(R.ff&&!s.activity&&!blocked&&!s.ended)sim.skip(3);
    const P=this.net.pos(R.li,R.k,s.t),asleep=s.activity&&s.activity.kind==='sleep';
    if(P.at===null)R.last=null;
    else if(P.at!==R.last){R.last=P.at;R.ff=false;
      if(R.sneak&&!s.activity&&sim.inspect()){this.alight(P.at);return;}
      if(R.req){this.alight(P.at);return;}
      if(P.end&&!asleep){sim.note('"End of the line." Everybody off.');this.alight(P.at);return;}
    }
    if(P.lay)R.ff=false;
    this.player.pos.set(P.x,0,P.z);this.player.heading=P.ry;this.player.fig.g.visible=false;
    this.tmpV.set(P.x-P.fx*16,8,P.z-P.fz*16);this.camRide.lerp(this.tmpV,Math.min(1,dt*2.5));
    this.camera.position.copy(this.camRide);this.camera.lookAt(P.x+P.fx*8,2,P.z+P.fz*8);
    const B=byId('busbar'),L=this.net.lines[R.li],next=this.city.stops[P.at!==null?P.at:P.next].name;
    B.className='on';B.innerHTML='';B.style.borderColor=L.col;
    const l0=document.createElement('div');l0.className='bb2';l0.textContent=P.lay?'Line '+L.id+' · laying over at the terminal':this.lineName(R.li,P.dir);B.appendChild(l0);
    const l1=document.createElement('div');l1.className='bb1';l1.textContent=P.at!==null?'Standing at '+next:'Next stop: '+next;B.appendChild(l1);
    const l2=document.createElement('div');l2.className='bb2';
    l2.textContent=s.activity&&s.activity.kind==='sleep'?'Asleep on the night bus':R.req?'Stop requested. You get off at the next stop.':P.at!==null?'E · Get off here      Click or Space · Skip ahead':'E · Pull the cord      Click or Space · Skip to the next stop';
    B.appendChild(l2);if(R.ff){const l3=document.createElement('div');l3.className='bb2';l3.textContent='Skipping ahead…';B.appendChild(l3);}
  }

  // ---- input ----
  bind(){
    window.addEventListener('resize',()=>this.resize());
    window.addEventListener('keydown',e=>{
      const tag=e.target&&e.target.tagName;if((tag==='INPUT'||tag==='SELECT')&&e.code!=='Escape')return;
      if(['Tab','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
      this.audio.start();if(e.repeat)return;
      if(this.ui.key(e.code))return;
      if(this.mode!=='play'||this.fading)return;
      const sim=this.sim;
      if(this.ride){
        if(e.code==='KeyE'&&!(sim.s.activity&&sim.s.activity.kind==='sleep'))this.pullCord();
        else if(e.code==='Space'&&!sim.s.activity)this.ride.ff=true;
        else if(e.code==='Escape'||e.code==='KeyP'){if(sim.s.activity)sim.cancel();else this.ui.pause();}
        else if(e.code==='Tab'||e.code==='KeyI')this.ui.inv();else if(e.code==='KeyJ')this.ui.journal();else if(e.code==='KeyM')this.ui.map();else if(e.code==='KeyB')this.ui.schedule(this.ride.li,this.net.state(this.ride.li,this.ride.k,sim.s.t).dir);else if(e.code==='KeyH')this.ui.note(sim.hint(),'info');
        return;
      }
      if(sim.s.activity){if(e.code==='Escape'||e.code==='KeyE')sim.cancel();else if(e.code==='Space')this.ff=true;return;}
      switch(e.code){
        case 'KeyE':this.interact();break;
        case 'Tab':case 'KeyI':this.ui.inv();break;
        case 'KeyM':this.ui.map();break;
        case 'KeyJ':this.ui.journal();break;
        case 'Escape':case 'KeyP':this.ui.pause();break;
        case 'KeyG':if(this.inside)this.ui.note('Not in here. Step outside first.');else this.ui.here(null);break;
        case 'KeyH':this.ui.note(sim.hint(),'info');break;
        case 'KeyB':if(this.settings.buses)this.ui.schedule();break;
        case 'KeyF':this.walkTo();break;case 'KeyR':this.ui.craft();break;case 'KeyO':this.photo.open();break;
        case 'Space':if(this.auto.on)this.ff=true;break;
        case 'KeyC':this.player.fp=!this.player.fp;this.player.pitch=Math.min(this.player.pitch,.6);break;
        case 'KeyX':this.player.slow=!this.player.slow;break;
        default:if(this.auto.on&&/^Key[WASD]$/.test(e.code))this.auto.stop();this.keys.add(e.code);
      }
    });
    window.addEventListener('keyup',e=>{this.keys.delete(e.code);if(e.code==='Space')this.ff=false;});
    window.addEventListener('blur',()=>{this.keys.clear();this.ff=false;});
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&this.mode==='play'&&!this.ui.blocking()&&!this.sim.s.ended)this.ui.pause();});
    this.canvas.addEventListener('mousedown',()=>{
      this.audio.start();if(this.mode!=='play'||this.ui.blocking())return;
      if(this.ride){if(!this.sim.s.activity)this.ride.ff=true;return;}
      try{const p=this.canvas.requestPointerLock();if(p&&p.catch)p.catch(()=>{});}catch(e){}
    });
    window.addEventListener('mousemove',e=>{
      if(this.mode!=='play'||this.ui.blocking()||this.ride)return;
      if(document.pointerLockElement===this.canvas||(e.buttons&1))this.player.look(e.movementX||0,e.movementY||0,this.settings);
    });
    this.canvas.addEventListener('wheel',e=>{if(this.mode==='play'&&!this.ui.blocking())this.player.zoom=Math.max(0,Math.min(2,this.player.zoom+(e.deltaY>0?1:-1)));},{passive:true});
  }
  label(it){
    const sim=this.sim,s=sim.s;
    switch(it.type){
      case 'door':return SERVICES[it.svc].name+(!sim.isOpen(it.svc)?' (closed)':it.svc==='restroom'&&sim.restroomState()==='locked'?' (locked)':'');
      case 'bdoor':{const b=it.ref;return b.kind==='house'?'Knock at '+b.addr:b.kind==='vacant'?'Empty house · '+b.addr:b.kind==='aband'?'Disused warehouse':b.name+(sim.bOpen(b)?'':' (closed)');}
      case 'cont':return it.ref.kind==='bin'?'Search the bin':'Search the dumpster';
      case 'stop':{const h=this.busHere(it.ref);if(h)return 'Board '+this.lineName(h.li,h.dir);
        const n=this.nextBus(it.ref);return this.city.transit.Noun+' stop · '+it.ref.name+(n?' · next: Line '+this.net.lines[n.li].id+' at '+sim.clockText(n.t):'');}
      case 'bench':return 'Bench';case 'spot':return it.ref.name;case 'fire':return 'Campfire';case 'fountain':return 'Drinking fountain';
      case 'dog':{const d=s.dog;return d&&d.with?d.name:'The stray dog';}
      case 'npc':return 'Talk to '+(s.known['npc_'+it.id]?NPCS[it.id].name:NPCS[it.id].short);
    }
    return it.label||'';
  }
  interact(){
    const n=this.near,sim=this.sim,s=sim.s;if(!n)return;
    switch(n.type){
      // outdoors
      case 'door':{const id=n.svc;if(id==='restroom'&&sim.isOpen(id)&&sim.restroomState()==='locked'){this.ui.note('Padlocked. A laminated sign says: Closed due to misuse. The gas station, the library and the bus station have taps.','warn');this.audio.tone(140,.1,.05);break;}
        if(sim.isOpen(id)||sim.svc(id).actions.length)this.enter('svc:'+id);else{this.ui.note(SERVICES[id].name+' is locked. '+SERVICES[id].hrs,'warn');this.audio.tone(140,.1,.05);}break;}
      case 'bdoor':{const b=n.ref;
        if(b.kind==='house'){this.ui.knock(b);break;}
        if(sim.boarded(b)){this.ui.note('Fresh plywood over the door, screwed tight. Not this week.','warn');break;}
        if(!sim.bOpen(b)){this.ui.note(b.name+' is closed. '+sim.hoursText(b)+'.','warn');this.audio.tone(140,.1,.05);break;}
        if(b.kind==='vacant')sim.note('The back door gives with a shove. Nobody has lived here for a while.');
        this.enter('b:'+b.bi);break;}
      case 'cont':sim.loot(n.ref);this.audio.rustle();this.gesture('search');break;
      case 'bench':case 'spot':this.ui.here(n.ref);break;
      case 'fire':this.ui.fire();break;
      case 'fountain':sim.fountain();this.gesture('drink');break;
      case 'stop':{const h=this.busHere(n.ref);if(h)this.ui.board(n.ref,h);else this.ui.stop(n.ref);break;}
      case 'npc':this.ui.talk(sim.talk(n.id));break;
      case 'dog':this.ui.dog();break;
      // inside
      case 'exit':this.leave();break;
      case 'svc':this.ui.service(n.svc);break;
      case 'talk':this.ui.talk(sim.talk(n.npc));break;
      case 'shop':this.ui.shop(this.inside.lay.b0);break;
      case 'seat':{const b=this.inside.lay.b0;
        if(n.need==='cust'&&s.flags['cust_'+b.bi]!==sim.day()){this.ui.note('"Tables are for customers, I\'m afraid."','warn');break;}
        if(n.need==='hyg'&&s.stats.hygiene<30){this.ui.note('The bartender catches your eye and shakes his head.','warn');break;}
        sim.act('do',n.min||30,n.label,{indoors:this.inside.lay.heated,cover:true,rest:true,warm:this.inside.lay.heated?0:this.inside.lay.warm,eff:{st:{morale:3}}});break;}
      case 'bunk':if(s.flags._bed&&s.t-s.flags._bed<960)sim.sleepAt({type:'bed',indoors:true,q:1,safe:1,bed:true});else this.ui.note('That is someone else\'s bunk. Beds go by the queue at the intake desk from 6 PM.','warn');break;
      case 'wash':sim.wash(this.inside.lay.b0,n.need);break;
      case 'water':sim.refill();this.gesture('drink');break;
      case 'sleep':sim.sleepAt(n.spot);break;
      case 'search':sim.stash(n.key);this.audio.rustle();this.gesture('search');break;
      case 'bark':this.ui.note(sim.rng.pick(BARKS[n.role]));break;
      case 'sched':if(this.settings.buses)this.ui.schedule();else this.ui.note('The board is dark. No buses are running.');break;
      case 'locker':if(s.flags.lockerUntil&&s.t<s.flags.lockerUntil)this.ui.locker();else this.ui.note(s.flags.lockerUntil?'Your key card flashes red. The rental has lapsed: pay at the front desk.':'Rows of lockers, none of them yours. Rent one at the front desk.','warn');break;
      case 'locked':this.ui.note(n.msg);this.audio.tone(140,.1,.05);break;
      case 'tea':sim.act('do',45,'A cup of tea',{indoors:true,rest:true,locked:true,eff:{st:{morale:16,hunger:14,thirst:25,warmth:10},talk:1,leave:1,note:sim.rng.pick(BARKS.host)+' An hour of ordinary conversation. At the door: "You look after yourself."'}});break;
    }
  }
  scanInside(){
    const p=this.player.pos,s=this.sim.s;let best=null,bd=2.1*2.1;
    for(const it of this.inside.lay.inter){const d=(it.x-p.x)**2+(it.z-p.z)**2;if(d<bd){best=it;bd=d;}}
    this.near=best;this.ui.prompt(best&&!s.activity?'E · '+best.label:'');this.player.lookAt=best;this.marks=this.inside.lay.inter.filter(it=>(it.x-p.x)**2+(it.z-p.z)**2<60).slice(0,8).map(it=>({x:it.x,z:it.z,type:it.type,y:2.15}));
  }
  scan(dt){
    const p=this.player.pos,sim=this.sim,s=sim.s,hr=sim.hour();let best=null,bd=2.7*2.7,cover=false;const mk=[];
    for(const it of this.inter){
      const dx=it.x-p.x,dz=it.z-p.z,d=dx*dx+dz*dz;
      if(d<170&&!(it.type==='npc'&&!this.world.npcs[it.id].on)&&!(it.type==='stop'&&!this.settings.buses))mk.push({d,x:it.x,z:it.z,type:it.type,y:it.type==='cont'||it.type==='bench'?1.6:it.type==='stop'?3:2.5});
      if(d<36&&it.type==='spot'&&it.ref.cover)cover=true;
      if(d>=bd||(it.type==='npc'&&!this.world.npcs[it.id].on)||(it.type==='stop'&&!this.settings.buses))continue;
      best=it;bd=d;
    }
    {const D=this.dogs,mine=s.dog&&s.dog.with,dx=D.x-p.x,dz=D.z-p.z,d=dx*dx+dz*dz;if(D.d.g.visible&&d<(mine?1.9:7)&&(!best||(!mine&&d<bd)))best={type:'dog',x:D.x,z:D.z};if(D.d.g.visible&&!mine&&d<170)mk.push({d,x:D.x,z:D.z,type:'dog',y:1.15});}
    this.near=best;this.ui.prompt(best&&!s.activity?'E · '+this.label(best):'');this.player.lookAt=best;this.marks=mk.sort((a,b)=>a.d-b.d).slice(0,8);
    sim.env.district=districtAtPos(p.x,p.z);sim.env.cover=cover;
    const f=this.city.fire;sim.env.fire=(hr>=17||hr<2)&&(f.x-p.x)**2+(f.z-p.z)**2<36;
    this.discT-=dt;if(this.discT>0)return;this.discT=1;
    for(const id in this.city.services){const sv=this.city.services[id];if(!s.known['svc_'+id]&&(sv.x-p.x)**2+(sv.z-p.z)**2<45*45){s.known['svc_'+id]=1;sim.note('Found: '+SERVICES[id].name+'. '+SERVICES[id].hrs);}}
    for(const sp of this.city.spots)if(!sp.group&&!s.known['spot_'+sp.id]&&sp.type!=='bench'&&(sp.x-p.x)**2+(sp.z-p.z)**2<14*14)s.known['spot_'+sp.id]=1;
  }

  // ---- the loop ----
  frame(t){
    requestAnimationFrame(this._f);const dt=Math.min(.1,Math.max(0,(t-this.last)/1000));this.last=t;
    try{this.pad.update(dt);if(this.photo.on){this.photo.update(dt);if(!this.inside)this.world.update(0,this.envNow(),this.camera,this.player.pos);}else if(this.mode==='play')this.play(dt);else this.idle(dt);this.renderFrame(dt);this.pace(dt);}
    catch(e){if(!this.crashed){this.crashed=true;console.error(e);if(this.sim){try{this.save('auto');}catch(x){}}this.ui.note('Something went wrong. Your game was autosaved; details are in the console.','bad');}}
  }
  /** Draw the frame through the post chain (or straight to the screen on Low). */
  renderFrame(dt){
    const sc=this.inside?this.inside.I.scene:this.scene,q=this.level;GU.uOut.value=this.inside?0:1;
    if(q==='low'){this.renderer.setRenderTarget(null);this.renderer.toneMappingExposure=this.inside?.8:1.05;this.renderer.render(sc,this.camera);return;}
    this.post.grade.exposure=this.inside?.68:({desert:.74,mountain:.84,port:.95}[this.city.map.scene]||1);this.post.setLevel(q==='high'?'high':'medium');this.post.comp.uniforms.water.value=!this.inside&&this.city.map.barrier.water?1:0;this.post.comp.uniforms.gloss.value=this.inside?this.inside.I.gloss:0;this.post.fade=this.mode==='menu'?(this.titleFade===undefined?1:this.titleFade):1;this.post.render(sc,this.camera);
  }
  idle(dt){
    this.audio.mus(dt,'menu',1);this.audio.update(dt,{traffic:.2,rain:this.shotN===1?.5:0,wind:.12,music:.4,fire:this.shotN===0||this.shotN===3?1:0,crickets:this.shotN===0?.5:0});
    const f=this.city.fire,T=this.menuT+=dt,V=(x,y,z)=>new THREE.Vector3(x,y,z),L=60*8.35;
    // a slow drift round the fire; every so often, somewhere else in the city
    const SH=this.shots||(this.shots=[
      {len:34,h:21.4,w:'clear',a:V(f.x-3.9,1.15,f.z+3.4),b:V(f.x-2.6,1.55,f.z+4.6),l:V(f.x-1.5,1.05,f.z-.2)},
      {len:15,h:19.6,w:'rain',a:V(131.6,1.6,-150),b:V(131.4,1.8,-170),l:V(122,2.6,-240)},
      {len:15,h:17.75,w:'clear',a:V(381.5,2.1,-262),b:V(381.5,6.5,-285),l:V(376,15,-420)},
      {len:15,h:7.1,w:'fog',a:V(f.x-26,2.2,f.z+22),b:V(f.x-18,2.8,f.z+25),l:V(f.x,3,f.z-14)},
      {len:15,h:18.35,w:'clear',a:V(-372,1.5,-150),b:V(-370,2.2,-168),l:V(-371,4,-260)}]);
    let n=0,t=T;const tot=SH.reduce((q,o)=>q+o.len,0);t%=tot;while(t>SH[n].len){t-=SH[n].len;n++;}const o=SH[n],k=t/o.len,e=k*k*(3-2*k)*.5+k*.5,c=this.camera;void L;
    if(this.shotN!==n){this.shotN=n;const q=this.world.cur;q.wet=o.w==='rain'?1:0;q.rain=o.w==='rain'?.55:0;q.cloud={clear:.12,rain:.8,fog:.6}[o.w];q.fog={clear:.0014,rain:.0034,fog:.012}[o.w];}
    c.position.lerpVectors(o.a,o.b,e);c.lookAt(o.l);if(c.aspect>1.2){c.rotateY(.17);}this.titleFade=Math.min(1,Math.min(t,o.len-t)/.9);if(T<1.2)this.titleFade=1;
    this.world.update(dt,{hour:o.h+t*.004,weather:o.w,season:0,temp:8,day:5,net:this.net,t:(o.h+1440/60*3)*60+t*2},c,this.tv||(this.tv=new THREE.Vector3()));this.tv.set(o.l.x*.4+c.position.x*.6,0,o.l.z*.4+c.position.z*.6);
    for(const q of this.titleF){q.t+=dt;const r=pose(q.F,q.ps,q.t,.45);q.F.g.position.y=r.y+q.y;q.F.head.rotation.y+=.22*Math.sin(q.t*.4+q.y);}this.titleDog.pose(dt,0,.2,true);const G=this.post.grade;G.sat=1.04;G.con=.12;G.vig=.36;G.cold=0;G.tint.setRGB(1.02,1,.97);
  }
  /** What the world needs to know about right now. */
  envNow(){const sim=this.sim,s=sim.s,p=this.player;return {hour:sim.hour(),weather:s.weather.type,season:sim.season(),temp:sim.temp(),isOpen:id=>sim.isOpen(id),net:this.settings.buses?this.net:null,t:s.t,ride:this.ride,day:sim.day(),me:this.ride?null:{x:p.pos.x,z:p.pos.z,h:p.heading,inside:false}};}
  /** F: walk to the goal, or to a place chosen from the journal. */
  walkTo(t){
    if(this.auto.on&&!t){this.auto.stop();return;}if(this.inside){this.ui.note('Step outside first.');return;}if(this.ride)return;
    const id=this.sim.goalTarget(),sv=this.city.services[id];t=t||(sv&&{x:sv.x,z:sv.z,name:SERVICES[id].name});if(!t)return;
    if(!this.auto.go(t))this.ui.note('No clear way from here. Walk to the nearest street and try again.','warn');
  }
  play(dt){
    const sim=this.sim,s=sim.s,p=this.player,blocked=this.ui.blocking()||this.fading;
    if(this.ride&&!this.settings.buses){const P=this.net.pos(this.ride.li,this.ride.k,s.t);this.alight(P.at!==null?P.at:P.next);}
    if(!blocked&&!s.ended){
      if(this.ride)this.near=null;else if(this.inside)this.scanInside();else this.scan(dt);
      sim.tick(dt*(s.activity?(this.ff?4:1)*(this.testSpeed||1):1));
    }
    this.stage.update(dt);
    if(this.ride)this.rideUpdate(dt);
    else{byId('busbar').className='';
      const A=this.auto,n=A.on&&this.ff&&!blocked&&!s.activity?3:1;if(A.on&&(blocked||this.inside||s.activity||Math.abs(this.stick.x)+Math.abs(this.stick.y)>.3))if(!blocked)A.stop();
      for(let i=0;i<n;i++){p.autoDir=A.on&&!blocked?A.steer(dt):null;if(p.autoDir&&p.autoDir.fail){p.autoDir=null;this.ui.note('Something is in the way. You stop.','warn');}if(i){sim.tick(dt);if(s.activity||s.choice)break;}p.update(dt,this.keys,sim,this.camera,this.audio,blocked||!!s.ended);}
      byId('auto').className=A.on?'on':'';if(A.on)byId('auto').textContent='Walking to '+A.name+(this.touch?'':'  ·  hold Space to pass the time');}
    if(this.inside){this.inside.I.update(dt,sim.hour(),p.pos);this.discT-=dt;if(this.discT<=0){this.discT=1;this.insideRules();}}
    else this.world.update(dt,this.envNow(),this.camera,p.pos);
    this.dogs.update(dt,sim,{x:p.pos.x,z:p.pos.z,heading:p.heading,v:p.speed},!!this.inside,this.inside&&this.inside.out,!!this.ride);this.ui.beacon(this.camera,dt);this.touchUi.update();if(this.lib)this.lib.show(!!s.ended);
    if(this.world.thunder){this.world.thunder=false;this.audio.burst(130,1.5,.3);}
    this.markers.show(this.inside?this.inside.I.scene:this.scene,blocked||s.activity||this.ride||s.ended?[]:this.marks,dt);
    for(const o of sim.out.splice(0)){
      if(o.type==='note')this.ui.note(o.text,o.kind);else if(o.type==='thought')this.ui.thought(o.text);else if(o.type==='card')this.ui.card(o);
      else if(o.type==='autosave')this.save('auto');
      else if(o.type==='victory')this.ui.victory(o);else if(o.type==='fanfare')this.audio.rise();
      else if(o.type==='teleport'){this.leave(true);this.ride=null;s.ride=null;sim.env.inside=null;p.pos.set(o.x,0,o.z);p.vel.set(0,0,0);}
      else if(o.type==='leave')this.leave();
      else if(o.type==='locker')this.ui.locker();
      else if(o.type==='mini')this.ui.minigame(o);
      else if(o.type==='busOff'){if(this.ride)this.ride.req=true;}
      else if(o.type==='busHere'){const W=this.waiting;this.waiting=null;if(W&&!this.inside&&!this.ride){const st=this.city.stops[W.sid],h=this.busHere(st);if(h)this.ui.board(st,h);else sim.note('The bus is running late. Check the times at the stop.');}}
      else if(o.type==='ending'){this.save('auto');this.ui.close();this.ui.ending(o.id);}
    }
    if(s.choice&&this.ui.kind!=='choice'&&!this.ui.cardOn)this.ui.choice(s.choice);
    this.ui.hud(dt);
    const hr=sim.hour(),w=s.weather.type,night=hr<6||hr>=21,D=sim.env.district,inside=!!(this.inside||this.ride||(s.activity&&s.activity.indoors));
    this.audio.mus(dt,s.ended?'end':hr>=5&&hr<11?'morning':hr>=11&&hr<17?'day':hr>=17&&hr<21?'evening':'night',inside?.6:1);
    this.audio.update(dt,{traffic:(inside?.15:1)*(night?.25:1)*(D==='downtown'?1:D==='park'||D==='industrial'?.35:.65),rain:(inside?.3:1)*(w==='heavyrain'?1:w==='rain'?.55:0),wind:(inside?.2:1)*(w==='wind'?1:w==='snow'||w==='heavyrain'?.5:.15),music:Math.max(.1,s.stats.morale/100)*(hr>=2&&hr<5?.3:1),dawn:hr>=5&&hr<8&&D!=='downtown'&&!inside,fire:!inside&&(hr>=17||hr<2)?Math.max(0,1-Math.hypot(this.city.fire.x-p.pos.x,this.city.fire.z-p.pos.z)/18):0,crickets:!inside&&(D==='park'||D==='wild'||D==='residential')&&(hr>=20||hr<5)&&sim.season()!==1&&w==='clear'?.6:0,room:this.inside?1:0,chatter:this.inside&&this.inside.lay.figs?Math.min(1,this.inside.lay.figs.length/7):0});
  }
}

window.__LR=new Game();
