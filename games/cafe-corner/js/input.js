// Keyboard, controller, mouse and touch. Menus and tables are all ordinary buttons, so one highlight can move over everything.
import {audio} from './audio.js';
const KEYS={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',Enter:'confirm',NumpadEnter:'confirm',Space:'confirm',Escape:'back',Backspace:'back',KeyP:'pause',KeyQ:'prev',KeyE:'next',PageUp:'prev',PageDown:'next',KeyX:'alt',Delete:'alt',KeyV:'view',KeyF:'photo',KeyR:'reset'};
for(let i=0;i<10;i++){KEYS['Digit'+i]='num'+i;KEYS['Numpad'+i]='num'+i;}
const PAD={0:'confirm',1:'back',2:'alt',3:'reset',4:'prev',5:'next',9:'pause',12:'up',13:'down',14:'left',15:'right'},DIRS=['up','down','left','right'];
class Input{
  constructor(){this.device='pointer';this.keys=new Set();this.move={x:0,y:0};this.look={x:0,y:0};this.pad={x:0,y:0,lx:0,ly:0};this.on=()=>{};this.walk=()=>false;this.held={};this.set={vibration:true,ring:false};this.touch=matchMedia('(pointer:coarse)').matches;
    addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.target.tagName==='INPUT')return;const a=KEYS[e.code];if(!a)return;e.preventDefault();this.dev('keys');if(this.walk()&&/^(Key[WASD]|Arrow)/.test(e.code)){this.keys.add(e.code);return;}if(e.repeat&&!DIRS.includes(a))return;if(this.walk()&&e.code==='KeyE'){this.on('confirm');return;}this.on(a);});
    addEventListener('keyup',e=>this.keys.delete(e.code));addEventListener('blur',()=>this.keys.clear());addEventListener('pointerdown',()=>this.dev('pointer'),true);addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&Math.abs(e.movementX)+Math.abs(e.movementY)>2)this.dev('pointer');},true);}
  dev(d){if(this.device===d)return;this.device=d;document.body.classList.toggle('keys',d!=='pointer');}
  poll(now){const K=this.keys,has=(...k)=>k.some(x=>K.has(x))?1:0;let x=has('KeyD','ArrowRight')-has('KeyA','ArrowLeft'),y=has('KeyS','ArrowDown')-has('KeyW','ArrowUp');const n={};let lx=0,ly=0,rx=0,ry=0;let P=[];try{P=navigator.getGamepads?navigator.getGamepads():[];}catch{}
    for(const g of P){if(!g||!g.connected)continue;g.buttons.forEach((b,i)=>{if(b.pressed&&PAD[i])n[PAD[i]]=1;});const sel=g.buttons[8]?.pressed,st=g.buttons[9]?.pressed;if(sel&&st)this._both=1;if(this._sel&&!sel&&!this._both){this.dev('pad');this.on('view');}if(!sel&&!st)this._both=0;this._sel=sel;if(sel)delete n.pause;const z=v=>Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84;lx=z(g.axes[0]||0);ly=z(g.axes[1]||0);rx=z(g.axes[2]||0);ry=z(g.axes[3]||0);}
    const w=this.walk();if(!w){if(lx<-.45)n.left=1;if(lx>.45)n.right=1;if(ly<-.45)n.up=1;if(ly>.45)n.down=1;}else{x+=lx;y+=ly;}if(Math.abs(lx)+Math.abs(ly)+Math.abs(rx)+Math.abs(ry)>.2)this.dev('pad');
    for(const k of new Set([...Object.keys(n),...Object.keys(this.held)])){const h=this.held[k];if(n[k]&&!h){this.held[k]=now+380;this.dev('pad');this.on(k);}else if(n[k]&&h&&DIRS.includes(k)&&now>=h){this.held[k]=now+140;this.on(k);}else if(!n[k]&&h)delete this.held[k];}
    if(this.stick){x+=this.stick.x;y+=this.stick.y;}const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}this.move.x=x;this.move.y=y;this.look.x=rx;this.look.y=ry;}
  rumble(ms=40,s=.5){if(!this.set.vibration)return;try{if(this.device==='pad')for(const g of navigator.getGamepads())g?.vibrationActuator?.playEffect?.('dual-rumble',{duration:ms,strongMagnitude:s,weakMagnitude:s});else if(this.touch&&this.device==='pointer')navigator.vibrate?.(Math.min(ms,30));}catch{}}
  // ---- the highlight
  top(){const o=document.getElementById('over');return o.lastElementChild?[o.lastElementChild]:[document.getElementById('ui'),document.getElementById('tags')];}
  list(){const a=[];for(const r of this.top())for(const b of r.querySelectorAll('button'))if(!b.disabled&&b.offsetParent!==null&&b.style.visibility!=='hidden')a.push(b);return a;}
  focus(b,quiet){if(!b)return;b.focus({preventScroll:false});b.scrollIntoView?.({block:'nearest',inline:'nearest'});if(!quiet)audio.play('move');}
  first(){const L=this.list(),d=this.top()[0].querySelector('[data-first]:not(:disabled)');this.focus(d||L[0],true);}
  go(dir){const L=this.list(),c=document.activeElement;if(!L.includes(c)){this.first();return;}const R=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,r};},A=R(c),h=dir==='left'||dir==='right',s=dir==='left'||dir==='up'?-1:1;let best=null,bs=1e9;
    for(const e of L){if(e===c)continue;const B=R(e),m=(h?B.x-A.x:B.y-A.y)*s,o=h?Math.max(0,Math.max(A.r.top,B.r.top)-Math.min(A.r.bottom,B.r.bottom)):Math.max(0,Math.max(A.r.left,B.r.left)-Math.min(A.r.right,B.r.right)),q=Math.abs(h?B.y-A.y:B.x-A.x);if(m<=4)continue;const v=m+o*2.6+q*.25;if(v<bs){bs=v;best=e;}}if(best)this.focus(best);}
}
export const input=new Input();
