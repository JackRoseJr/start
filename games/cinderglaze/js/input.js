// Cinderglaze - input: keyboard, mouse, controller, touch
import {Touch} from './touch.js';
const HYP=Math.hypot,clamp=(x,a,b)=>x<a?a:x>b?b:x;
// what each controller button does.  numbers are the standard order: A B X Y LB RB LT RT View Menu L3 R3 up down left right
const STD={jump:0,crouch:1,use:2,reload:2,swap:3,hook:4,jar:5,aim:6,fire:7,ping:8,pause:9,sprint:10,melee:11,up:12,lamp:13,prev:14,next:15};
export const PADS={std:STD,jump:{...STD,jump:4,hook:0},bump:{...STD,fire:5,aim:4,jar:7,hook:6}};
const FACE={xbox:['A','B','X','Y','LB','RB','LT','RT','View','Menu','L3','R3'],ps:['Cross','Circle','Square','Triangle','L1','R1','L2','R2','Create','Options','L3','R3'],nin:['B','A','Y','X','L','R','ZL','ZR','Minus','Plus','L3','R3']};
const DP=['D-pad up','D-pad down','D-pad left','D-pad right'];
const KEYS={use:'E',hook:'F',jump:'Space',pause:'Esc',sprint:'Shift',lamp:'T'},WORDS={use:'Use',hook:'Hook',jump:'Jump',pause:'Pause',sprint:'Run',lamp:'Lamp'};
const isPhonePad=g=>/^Phone controls/.test(g&&g.id||'');
const brand=id=>/054c|dualsense|dualshock|playstation|sony|^wireless controller/i.test(id)?'ps':/057e|nintendo|joy-?con|switch|pro controller/i.test(id)?'nin':'xbox';
const hat=v=>{if(v===undefined||v>1.05||v<-1.05)return[0,0,0,0];const k=Math.round((v+1)*3.5);return[k===7||k===0||k===1?1:0,k>=3&&k<=5?1:0,k>=5&&k<=7?1:0,k>=1&&k<=3?1:0]};
const REST={};// some browsers report a trigger as a stick that rests at -1, but says 0 until it is first touched
const trig=(g,i)=>{const v=g.axes[i],k=g.index+':'+i;if(REST[k]===undefined){if(v===0)return 0;REST[k]=1}return(v+1)/2};
// every controller, whatever the browser makes of it, as four axes and sixteen buttons
export function read(g){const v=i=>{const b=g.buttons[i];return b?Math.max(b.value||0,b.pressed?1:0):0},n=g.buttons.length,a=g.axes;
 if(g.mapping!=='standard'&&a.length>=8&&n<16){const s=n>=13;const o=s?[0,1,3,2,4,5,-1,-1,8,9,11,12]:[0,1,2,3,4,5,-1,-1,6,7,9,10];const b=o.map(i=>i<0?0:v(i));b[6]=Math.max(trig(g,2),s?v(6):0);b[7]=Math.max(trig(g,5),s?v(7):0);b.push(a[7]<-.5?1:0,a[7]>.5?1:0,a[6]<-.5?1:0,a[6]>.5?1:0);return{x:[a[0],a[1],a[3],a[4]],b}}
 const b=[];for(let i=0;i<16;i++)b.push(v(i));if(g.mapping!=='standard'&&n<16&&a.length>=10)hat(a[9]).forEach((q,i)=>{if(q)b[12+i]=1});return{x:[a[0]||0,a[1]||0,a[2]||0,a[3]||0],b}}
export class Input{
 constructor(el){this.el=el;this.k={};this.hit={};this.mx=0;this.my=0;this.wheel=0;this.lock=false;this.noLock=false;this.pad=null;this.padI=-1;this.kind='xbox';this.pb=[];this.pbHit={};this.pv=[];this.ax=[0,0,0,0];this.raw=[0,0,0,0];this.failN=0;this.unT=0;this.dev='kb';this.enabled=false;this.latch=false;this.boost=0;this.touchT=-1e9;
  // settings, filled in by the game
  this.sens=1;this.invert=false;this.psens=1;this.dz=.15;this.vib=true;this.layout='std';this.south=false;
  this.phoneView=document.documentElement.classList.contains('phone-view');if(this.phoneView)document.body.classList.add('touch');
  addEventListener('keydown',e=>{if(e.repeat){if(this.enabled)e.preventDefault();return}this.k[e.code]=true;this.hit[e.code]=true;this.setDev('kb');if(this.enabled&&(['Space','Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyF','KeyG','KeyR','KeyE','KeyS','KeyD','KeyC'].includes(e.code))&&!e.ctrlKey&&!e.metaKey)e.preventDefault()});
  addEventListener('keyup',e=>{this.k[e.code]=false});addEventListener('blur',()=>{this.k={};this.mb=0;this.touch.reset()});this.mb=0;
  // a browser follows every tap with a pretend mouse click: that one must not fire the gun
  const ghost=()=>performance.now()-this.touchT<900;
  el.addEventListener('mousedown',e=>{e.preventDefault();if(ghost())return;this.setDev('kb');if(this.enabled&&!this.lock&&!this.noLock)this.grab(true);this.mb|=1<<e.button;this.hit['M'+e.button]=true});addEventListener('mouseup',e=>{this.mb&=~(1<<e.button)});
  addEventListener('mousemove',e=>{if(ghost())return;if(HYP(e.movementX||0,e.movementY||0)>2)this.setDev('kb');if(this.lock||this.noLock&&this.enabled){const c=v=>clamp(v,-260,260);this.mx+=c(e.movementX||0);this.my+=c(e.movementY||0)}if(this.noLock){this.ex=e.clientX/innerWidth;this.ey=e.clientY/innerHeight}});
  el.addEventListener('contextmenu',e=>e.preventDefault());el.addEventListener('wheel',e=>{this.wheel+=Math.sign(e.deltaY);e.preventDefault()},{passive:false});
  document.addEventListener('pointerlockchange',()=>{const was=this.lock;this.lock=document.pointerLockElement===el;if(this.lock)this.failN=0;else this.unT=performance.now();if(was&&!this.lock&&this.enabled&&this.dev==='kb'&&this.onUnlock)this.onUnlock()});this.fail=()=>{if(this.clicked&&performance.now()-this.unT>1600&&++this.failN>=2)this.noLock=true;this.clicked=false};document.addEventListener('pointerlockerror',()=>this.fail());
  addEventListener('gamepadconnected',e=>{if(!isPhonePad(e.gamepad)&&this.onPad)this.onPad(true)});
  addEventListener('gamepaddisconnected',e=>{if(isPhonePad(e.gamepad))return;if(this.padI===e.gamepad.index||this.padI<0){const used=this.dev==='pad';this.padI=-1;this.ax=[0,0,0,0];this.pb=[];if(this.onPad)this.onPad(false,used)}});
  this.touch=new Touch(this);document.body.dataset.dev='kb';if(matchMedia('(pointer:coarse)').matches&&!this.phoneView)this.setDev('touch')}
 // the last thing the player touched decides which buttons the screen talks about
 setDev(d){if(d===this.dev&&document.body.dataset.dev===d)return;if(d==='touch'&&this.phoneView)return;this.dev=d;document.body.dataset.dev=d;document.body.classList.toggle('touch',d==='touch'||this.phoneView);if(d!=='touch')this.touch.reset();if(this.onDev)this.onDev(d)}
 // is a real controller, or the library's own on-screen one, in charge?
 get thumbs(){return this.dev==='touch'||this.phoneView&&(!this.pad||isPhonePad(this.pad))}
 get menuPad(){return this.dev==='pad'&&!this.thumbs}
 grab(c){if(this.dev!=='kb'||this.lock)return;this.clicked=!!c;try{const p=this.el.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){this.fail()}}
 release(){if(document.pointerLockElement)document.exitPointerLock();this.touch.reset();this.latch=false}
 // the name of a button, as the player's own controls call it
 label(a){return this.thumbs?WORDS[a]:this.dev==='kb'?KEYS[a]:this.padName(a)}
 padName(a,kind=this.kind){const i=(PADS[this.layout]||STD)[a];return i>11?DP[i-12]:FACE[kind][i]}
 poll(){let L=[];try{L=navigator.getGamepads?[...navigator.getGamepads()].filter(g=>g&&g.connected&&g.buttons.length>=8&&g.axes.length>=2):[]}catch(e){}
  let cur=null,alt=null;for(const g of L){const r=read(g);r.g=g;if(g.index===this.padI)cur=r;else if(r.b.some(v=>v>.5)||r.x.some(v=>Math.abs(v)>.6))alt=r}
  const busy=cur&&(cur.b.some(v=>v>.3)||cur.x.some(v=>Math.abs(v)>.3));if(alt&&!busy)cur=alt;if(!cur&&L.length===1){cur=read(L[0]);cur.g=L[0]}
  if(!cur){this.pad=null;this.ax=[0,0,0,0];this.pb=[];this.pv=[];return}
  if(cur.g.index!==this.padI){this.padI=cur.g.index;this.pb=cur.b.map(v=>v>.3&&cur!==alt)}this.pad=cur.g;const ph=isPhonePad(cur.g);this.kind=brand(cur.g.id);
  const st=(x,y)=>{const l=HYP(x,y),z=ph?.06:this.dz;if(l<z)return[0,0];const k=Math.min(1,(l-z)/(.96-z))/l;return[x*k,y*k]};let a=st(cur.x[0],cur.x[1]),b=st(cur.x[2],cur.x[3]);if(this.south&&!ph)[a,b]=[b,a];this.raw=[a[0],a[1],b[0],b[1]];
  const l=HYP(b[0],b[1]),c=l?Math.pow(l,ph?1.1:1.7)/l:0;this.ax=[a[0],a[1],b[0]*c,b[1]*c];
  cur.b.forEach((v,i)=>{const p=v>(this.pb[i]?.22:.35);if(p&&!this.pb[i]){this.pbHit[i]=true;this.setDev('pad')}this.pb[i]=p});this.pv=cur.b;if(l>.25||HYP(a[0],a[1])>.25)this.setDev('pad')}
 // unified state for one frame
 state(dt){const k=this.k,h=this.hit,T=this.touch,tb=T.b,ph=this.phoneView&&isPhonePad(this.pad),A=ph?STD:PADS[this.layout]||STD,P=n=>!!this.pb[A[n]],H=n=>!!this.pbHit[A[n]],q=this.pbHit;
  let x=(k.KeyD||k.ArrowRight?1:0)-(k.KeyA||k.ArrowLeft?1:0)+this.ax[0]+T.mx,y=(k.KeyS||k.ArrowDown?1:0)-(k.KeyW||k.ArrowUp?1:0)+this.ax[1]+T.my;const l=HYP(x,y);if(l>1){x/=l;y/=l}
  // one press of the stick runs until the stick is let go
  if(H('sprint'))this.latch=!this.latch;if(this.ax[1]>-.45||P('crouch'))this.latch=false;
  // a stick held right over turns faster and faster, up to a point
  const full=HYP(this.raw[2],this.raw[3])>.93&&!ph&&!P('aim');this.boost=full?Math.min(1,this.boost+dt*2.6):Math.max(0,this.boost-dt*8);const ps=(ph?1.2:1)*this.psens*(1+this.boost*.75)*dt;
  let lx=this.mx*.0021*this.sens+T.lx+this.ax[2]*2.7*ps,ly=this.my*.0021*this.sens+T.ly+this.ax[3]*1.95*ps;if(this.noLock&&this.ex!==undefined&&this.dev==='kb'){const e=.10;if(this.ex<e)lx-=(e-this.ex)/e*2.4*dt;if(this.ex>1-e)lx+=(this.ex-1+e)/e*2.4*dt}if(this.invert)ly=-ly;
  const s={x,y,lx,ly,dev:this.dev,padLook:!!(this.ax[2]||this.ax[3]||T.lx||T.ly),fire:!!(this.mb&1||P('fire')||tb.fire),fireHit:!!(h.M0||H('fire')||h.Tfire),aim:!!(this.mb&2||P('aim')||tb.aim),jump:!!(h.Space||H('jump')||h.Tjump),jumpHeld:!!(k.Space||P('jump')||tb.jump||tb.brake),sprint:!!(k.ShiftLeft||k.ShiftRight||this.latch||T.run),gust:!!(k.ShiftLeft||k.ShiftRight||H('sprint')||H('hook')||h.Tgust),crouch:!!(k.KeyC||P('crouch')||tb.crouch),crouchHit:!!(h.KeyC||H('crouch')||h.Tcrouch),reload:!!(h.KeyR||H('reload')||h.Treload),use:!!(h.KeyE||H('use')||h.Tuse),useHeld:!!(k.KeyE||P('use')||tb.use),hook:!!(h.KeyF||H('hook')||h.Thook||h.M1),jar:!!(h.KeyG||H('jar')||h.Tjar),melee:!!(h.KeyQ||h.KeyV||H('melee')||h.Tmelee),next:!!(this.wheel>0||H('swap')||H('next')||h.Tswap),prev:!!(this.wheel<0||H('prev')),slot:[1,2,3,4,5].find(n=>h['Digit'+n])||0,pause:!!(h.Escape||h.KeyP||q[9]||h.Tpause),ping:!!(h.Tab||H('ping')||H('up')),lamp:!!(h.KeyT||H('lamp')||h.Tlamp),skip:!!(h.Space||h.Enter||h.M0||q[0]||q[9]||h.Tskip),
   // menus
   up:!!(h.ArrowUp||q[12]),down:!!(h.ArrowDown||q[13]),left:!!(h.ArrowLeft||q[14]),right:!!(h.ArrowRight||q[15]),ok:!!q[0],back:!!q[1],lb:!!q[4],rb:!!q[5]};
  s.shared=!!(H('use')&&A.use===A.reload);// one controller button both uses and loads
  this.hit={};this.pbHit={};this.mx=this.my=this.wheel=0;T.lx=T.ly=0;return s}
 rumble(a,ms){if(!this.vib)return;try{if(this.dev==='pad'&&this.pad){const v=this.pad.vibrationActuator,h=this.pad.hapticActuators;if(v&&v.playEffect)v.playEffect('dual-rumble',{duration:ms,strongMagnitude:Math.min(1,a),weakMagnitude:Math.min(1,a*.6)}).catch(()=>{});else if(h&&h[0]&&h[0].pulse)h[0].pulse(Math.min(1,a),ms)}else if(this.dev==='touch'&&a>=.3&&navigator.vibrate)navigator.vibrate(Math.min(60,Math.round(ms*a)))}catch(e){}}
}
