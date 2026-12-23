'use strict';
// EMBER SKY. Produced by Jack Orville Rose Jr.
// ---------- small tools ----------
const {PI,sin,cos,abs,min,max,floor,sqrt,atan2,hypot,sign,random,round,exp,asin,pow}=Math,TAU=PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sat=v=>v<0?0:v>1?1:v,ss=(a,b,v)=>{const t=sat((v-a)/(b-a));return t*t*(3-2*t)};
const wrap=a=>{a=(a+PI)%TAU;if(a<0)a+=TAU;return a-PI};
function rng(s){let a=s>>>0||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const V3=THREE.Vector3,$=id=>document.getElementById(id),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e};
const v3=(x=0,y=0,z=0)=>new V3(x,y,z),TMP=v3(),TMP2=v3(),TMP3=v3();
const dirOf=(yaw,pitch,o=v3())=>o.set(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch));
const d2=(a,b)=>hypot(a.x-b.x,a.z-b.z);
// value noise
function hash2(x,y,s){let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,2147483647)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function vnoise(x,y,s){const xi=floor(x),yi=floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);return lerp(lerp(hash2(xi,yi,s),hash2(xi+1,yi,s),u),lerp(hash2(xi,yi+1,s),hash2(xi+1,yi+1,s),u),v)}
function fbm(x,y,s,o=5){let a=.5,f=1,t=0;for(let i=0;i<o;i++){t+=a*vnoise(x*f,y*f,s+i*17);a*=.5;f*=2.03}return t}

// ---------- saved game and options ----------
const SAVE_KEY='ember-sky-1';
// inside the Game library page (opened with ?library) the game offers its own way back
const LIB=/[?&]library\b/.test(location.search)&&parent!==window,libSay=m=>{try{parent.postMessage(m,location.origin)}catch(e){}},libItem=()=>LIB?[{t:'Back to library',f:()=>{save();libSay({type:'library:exit'})}}]:[];
if(LIB)libSay({type:'library:back',show:false});
let SV={v:1,at:{},best:{},opt:{mus:6,sfx:8,sens:5,invert:false,diff:1,detail:0,shake:true}};
function load(){try{const r=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(r&&r.v===1){SV={...SV,...r,opt:{...SV.opt,...(r.opt||{})}}}}catch(e){}}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(SV))}catch(e){}}
const OPT=()=>SV.opt;

// ---------- input: keyboard, mouse, controller, touch, all into one state ----------
const In={k:{},hit:{},dx:0,dy:0,mb:0,lock:false,ts:{mx:0,mz:0,ax:0,ay:0,fire:0,alt:0,up:0},ramp:0,last:'key',
 I:{mx:0,mz:0,dyaw:0,dpitch:0,fire:0,alt:0,up:0},
 KEYS:{KeyW:'f',KeyS:'b',KeyA:'l',KeyD:'r',ArrowUp:'au',ArrowDown:'ad',ArrowLeft:'al',ArrowRight:'ar',Space:'fire',KeyJ:'fire',ShiftLeft:'alt',ShiftRight:'alt',KeyK:'alt',KeyE:'up',KeyQ:'dn',KeyR:'up',KeyF:'dn',Escape:'pause',KeyP:'pause',Enter:'ok',NumpadEnter:'ok',Backspace:'back'},
 init(cv){addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const a=this.KEYS[e.code];if(!a)return;e.preventDefault();if(!this.k[a])this.hit[a]=1;this.k[a]=1;this.last='key';Snd.on()});
  addEventListener('keyup',e=>{const a=this.KEYS[e.code];if(a)this.k[a]=0});addEventListener('blur',()=>{this.k={};this.mb=0});
  cv.addEventListener('mousedown',e=>{Snd.on();if(G.mode==='play'){this.mb|=e.button===2?2:1;if(!this.lock&&cv.requestPointerLock){try{const p=cv.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(x){}}}e.preventDefault()});
  addEventListener('mouseup',e=>{this.mb&=~(e.button===2?2:1)});cv.addEventListener('contextmenu',e=>e.preventDefault());
  document.addEventListener('pointerlockchange',()=>{this.lock=document.pointerLockElement===cv;if(!this.lock)this.mb=0});
  addEventListener('mousemove',e=>{if(this.lock||(this.mb&&G.mode==='play')){this.dx+=e.movementX;this.dy+=e.movementY;this.last='mouse'}})},
 pad(){const ps=navigator.getGamepads?navigator.getGamepads():[];for(const p of ps)if(p&&p.connected&&p.buttons.length>9)return p;return null},
 poll(dt){const I=this.I,k=this.k,o=OPT(),dz=v=>abs(v)<.16?0:(v-sign(v)*.16)/.84;let mx=(k.r?1:0)-(k.l?1:0),mz=(k.f?1:0)-(k.b?1:0),ax=(k.ar?1:0)-(k.al?1:0),ay=(k.au?1:0)-(k.ad?1:0),fire=k.fire||this.mb&1,alt=k.alt||this.mb&2,up=(k.up?1:0)-(k.dn?1:0);
  // held arrow keys start slow and speed up, so small corrections are possible
  if(ax||ay)this.ramp=min(1,this.ramp+dt*3.2);else this.ramp=0;const kr=.35+.65*this.ramp;ax*=kr;ay*=kr;
  const p=this.pad();if(p){const b=i=>p.buttons[i]&&p.buttons[i].pressed?1:0,lx=dz(p.axes[0]),ly=dz(p.axes[1]),rx=dz(p.axes[2]||0),ry=dz(p.axes[3]||0);if(lx||ly||rx||ry||b(7)||b(0))this.last='pad';
   mx+=lx+(b(15)-b(14));mz+=-ly+(b(12)-b(13))*(G.mode==='play'?1:0);ax+=rx*abs(rx);ay+=-ry*abs(ry);fire=fire||b(7)||b(0);alt=alt||b(6)||b(1);up+=b(5)-b(4);
   const edge=(n,i)=>{const d=b(i);if(d&&!this['p'+n])this.hit[n]=1;this['p'+n]=d};edge('pause',9);edge('ok',0);edge('back',1);edge('mu',12);edge('md',13);edge('ml',14);edge('mr',15)}
  const t=this.ts;mx+=t.mx;mz+=t.mz;ax+=t.ax;ay+=t.ay;fire=fire||t.fire;alt=alt||t.alt;up+=t.up;
  const sens=.5+o.sens*.14;I.mx=clamp(mx,-1,1);I.mz=clamp(mz,-1,1);I.dyaw=clamp(ax,-1,1)*sens*1.75*dt+this.dx*.0021*sens;I.dpitch=(clamp(ay,-1,1)*sens*1.25*dt-this.dy*.0021*sens)*(o.invert?-1:1);I.fire=fire?1:0;I.alt=alt?1:0;I.up=clamp(up,-1,1);this.dx=this.dy=0;return I},
 clear(){this.hit={}}};

// ---------- sound: everything is made here, there are no audio files ----------
const Snd={c:null,m:null,sfxG:null,musG:null,loops:{},
 on(){if(this.c){if(this.c.state==='suspended')this.c.resume();return}try{const c=this.c=new(window.AudioContext||window.webkitAudioContext)();this.m=c.createDynamicsCompressor();this.m.connect(c.destination);this.sfxG=c.createGain();this.musG=c.createGain();this.sfxG.connect(this.m);this.musG.connect(this.m);
   const n=c.createBuffer(1,c.sampleRate*1.5,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1;this.noise=n;this.vol();this.music()}catch(e){this.c=null}},
 vol(){if(!this.c)return;this.sfxG.gain.value=OPT().sfx/10*.9;this.musG.gain.value=OPT().mus/10*.32},
 tone(f,f2,d,type,g,when=0){const c=this.c,t=c.currentTime+when,o=c.createOscillator(),a=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(max(20,f2),t+d);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a);a.connect(this.sfxG);o.start(t);o.stop(t+d+.02)},
 hiss(d,f,q,g,f2,when=0,type='lowpass'){const c=this.c,t=c.currentTime+when,s=c.createBufferSource(),fl=c.createBiquadFilter(),a=c.createGain();s.buffer=this.noise;s.playbackRate.value=.6+random()*.8;fl.type=type;fl.Q.value=q;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fl);fl.connect(a);a.connect(this.sfxG);s.start(t,random()*.5);s.stop(t+d+.05)},
 fx(n,v=1){if(!this.c||OPT().sfx<=0||v<=.02)return;const T=this.c.currentTime;if(this['t_'+n]&&T-this['t_'+n]<(n==='gun'?.05:n==='hit'?.04:.03))return;this['t_'+n]=T;
  switch(n){case'gun':this.hiss(.07,2600,1,.3*v,700);this.tone(190,70,.06,'square',.1*v);break;case'cannon':this.hiss(.3,900,1,.55*v,120);this.tone(110,36,.25,'sawtooth',.3*v);break;
   case'rocket':this.hiss(.5,500,2,.35*v,2400,0,'bandpass');break;case'bolt':this.tone(900,220,.16,'sawtooth',.11*v);break;case'beam':this.tone(140,620,.5,'sawtooth',.2*v);this.hiss(.5,3000,6,.2*v,800,0,'bandpass');break;
   case'hit':this.hiss(.05,3200,2,.16*v);break;case'ouch':this.hiss(.18,700,1,.45*v,160);this.tone(90,45,.16,'square',.22*v);break;
   case'boom':this.hiss(.7,620,.7,.7*v,60);this.tone(80,28,.5,'sine',.5*v);break;case'bigboom':this.hiss(1.5,420,.6,.9*v,40);this.tone(64,22,1.1,'sine',.7*v);this.hiss(.4,2400,1,.3*v,300,.05);break;
   case'warp':this.tone(90,1300,.32,'sawtooth',.13*v);this.hiss(.5,1800,5,.3*v,300,.05,'bandpass');break;case'stomp':this.tone(70,24,.4,'sine',.8*v);this.hiss(.5,260,.7,.6*v,50);break;case'plasma':this.tone(520,130,.13,'square',.09*v);this.hiss(.09,3200,3,.16*v,900,0,'bandpass');break;case'emp':this.tone(60,900,.18,'sawtooth',.2*v);this.tone(900,40,.8,'sine',.35*v,.16);this.hiss(1,500,1,.5*v,80,.16);break;case'crumble':this.hiss(3.2,320,.6,.75*v,45,.15);this.hiss(2.2,1400,.5,.2*v,200,.3);this.tone(46,24,2.4,'sine',.4*v);break;case'ping':this.tone(1900+random()*900,900,.09,'triangle',.12*v);break;
   case'thunder':this.hiss(2.6,240,.5,.8*v,45);this.hiss(1.2,900,.6,.22*v,120,.05);break;case'alarm':this.tone(660,660,.14,'square',.1*v);this.tone(520,520,.14,'square',.1*v,.18);break;case'ok':this.tone(520,780,.09,'triangle',.18*v);break;case'move':this.tone(380,420,.04,'triangle',.12*v);break;
   case'win':[392,494,587,784].forEach((f,i)=>this.tone(f,f,.26,'triangle',.16*v,i*.11));break;case'fail':[330,262,196].forEach((f,i)=>this.tone(f,f*.97,.4,'sawtooth',.1*v,i*.2));break;
   case'pick':this.tone(440,880,.2,'sine',.2*v);this.tone(660,1320,.2,'sine',.12*v,.1);break;case'lock':this.tone(1200,1200,.05,'square',.06*v);break}},
 // an engine or rotor that follows the vehicle
 loop(n,on,rate=1,g=1){if(!this.c)return;let L=this.loops[n];if(!L){if(!on)return;const c=this.c,a=c.createGain(),fl=c.createBiquadFilter();a.gain.value=0;fl.type='lowpass';fl.frequency.value=600;fl.connect(a);a.connect(this.sfxG);let src;
    if(n==='rotor'){src=c.createBufferSource();src.buffer=this.noise;src.loop=true;const lfo=c.createOscillator(),lg=c.createGain(),am=c.createGain();lfo.frequency.value=13;lg.gain.value=.5;am.gain.value=.5;lfo.connect(lg);lg.connect(am.gain);src.connect(am);am.connect(fl);lfo.start();L={a,fl,src,lfo}}
    else{src=c.createOscillator();src.type='sawtooth';src.frequency.value=60;src.connect(fl);L={a,fl,src}}src.start();this.loops[n]=L}
  const t=this.c.currentTime;L.a.gain.setTargetAtTime(on?g*.16:0,t,.15);if(n==='rotor'){L.lfo.frequency.setTargetAtTime(11+rate*4,t,.2);L.fl.frequency.setTargetAtTime(500+rate*500,t,.2)}else{L.src.frequency.setTargetAtTime(n==='jet'?90+rate*70:44+rate*46,t,.15);L.fl.frequency.setTargetAtTime(n==='jet'?900+rate*1600:260+rate*500,t,.15)}},
 quiet(){for(const n in this.loops)this.loop(n,false)},
 // a slow pulse of music that tightens when there is fighting
 heat:0,music(){const c=this.c;let step=0;const S=[0,3,7,10,12,10,7,3],B=[0,0,-4,-4,-2,-2,-7,-7];const tick=()=>{if(!this.c)return;const t=c.currentTime+.06,h=this.heat,bar=floor(step/8)%8,root=110*pow(2,B[bar]/12);
   if(step%8===0){const o=c.createOscillator(),a=c.createGain(),f=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=root/2;f.type='lowpass';f.frequency.value=260+h*500;a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(.5,t+.4);a.gain.linearRampToValueAtTime(.0001,t+2.1);o.connect(f);f.connect(a);a.connect(this.musG);o.start(t);o.stop(t+2.2)}
   if(h>.15||step%2===0){const o=c.createOscillator(),a=c.createGain();o.type='triangle';o.frequency.value=root*2*pow(2,S[step%8]/12);a.gain.setValueAtTime(.16+h*.2,t);a.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(a);a.connect(this.musG);o.start(t);o.stop(t+.25)}
   if(h>.4&&step%4===0){const s=c.createBufferSource(),f=c.createBiquadFilter(),a=c.createGain();s.buffer=this.noise;f.type='lowpass';f.frequency.value=180;a.gain.setValueAtTime(.9,t);a.gain.exponentialRampToValueAtTime(.001,t+.16);s.connect(f);f.connect(a);a.connect(this.musG);s.start(t);s.stop(t+.2)}
   step++;setTimeout(tick,(.27-h*.07)*1000)};tick()}};
