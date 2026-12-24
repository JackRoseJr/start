// Vesperine — keyboard, controller and touch, folded into one state.
export const I={x:0,z:0,jump:false,act:false,tail:false,sneak:false,pj:0,pa:0,pt:0,pause:0,ok:0,back:0,nx:0,ny:0,dev:'keys',bot:null,rumble(a,ms){try{const g=navigator.getGamepads?.()[gi];g?.vibrationActuator?.playEffect('dual-rumble',{duration:ms,strongMagnitude:a,weakMagnitude:a*.6});}catch{}}};
const K={},down=new Set;let gi=0,prev={},rep=0;const T={on:false,x:0,z:0,jump:false,act:false,tail:false,sneak:false};
const map={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',Space:'jump',KeyE:'act',KeyF:'act',KeyQ:'tail',ShiftLeft:'sneak',ShiftRight:'sneak',KeyC:'sneak',Escape:'pause',KeyP:'pause',Enter:'ok',Backspace:'back'};
addEventListener('keydown',e=>{const m=map[e.code];if(m){I.dev='keys';if(!K[m])down.add(m);K[m]=1;if(/^(Arrow|Space)/.test(e.code))e.preventDefault();}});
addEventListener('keyup',e=>{const m=map[e.code];if(m)K[m]=0;});addEventListener('blur',()=>{for(const k in K)K[k]=0;});
const dz=v=>Math.abs(v)<.18?0:(v-Math.sign(v)*.18)/.82;
export function poll(){
  let x=(K.r?1:0)-(K.l?1:0),z=(K.d?1:0)-(K.u?1:0),j=!!K.jump,a=!!K.act,t=!!K.tail,s=!!K.sneak,p=down.has('pause'),ok=down.has('ok')||down.has('jump')||down.has('act'),bk=down.has('back')||down.has('pause'),nx=(down.has('r')?1:0)-(down.has('l')?1:0),ny=(down.has('d')?1:0)-(down.has('u')?1:0);
  let g=null;try{for(const q of navigator.getGamepads?.()||[])if(q&&q.connected){g=q;gi=q.index;break;}}catch{}
  if(g){const b=i=>!!g.buttons[i]?.pressed,gx=dz(g.axes[0]||0)+(b(15)?1:0)-(b(14)?1:0),gz=dz(g.axes[1]||0)+(b(13)?1:0)-(b(12)?1:0);if(gx||gz||g.buttons.some(q=>q.pressed))I.dev='pad';x+=gx;z+=gz;j=j||b(0);a=a||b(2);t=t||b(3);s=s||b(1)||b(4)||b(5)||b(6)||b(7);if(b(9)&&!prev.p)p=true;if(b(0)&&!prev.o)ok=true;if(b(1)&&!prev.b)bk=true;const mv=Math.abs(gx)>.5||Math.abs(gz)>.5;if(mv&&performance.now()>rep){rep=performance.now()+(prev.mv?150:340);if(Math.abs(gx)>Math.abs(gz))nx=Math.sign(gx);else ny=Math.sign(gz);}if(!mv)rep=0;prev.p=b(9);prev.o=b(0);prev.b=b(1);prev.mv=mv;}
  if(T.on){x+=T.x;z+=T.z;j=j||T.jump;a=a||T.act;t=t||T.tail;s=s||T.sneak;}
  if(I.bot){const q=I.bot;x=q.x||0;z=q.z||0;j=!!q.jump;a=!!q.act;t=!!q.tail;s=!!q.sneak;}
  const l=Math.hypot(x,z);if(l>1){x/=l;z/=l;}I.pj=j&&!I.jump;I.pa=a&&!I.act;I.pt=t&&!I.tail;I.x=x;I.z=z;I.jump=j;I.act=a;I.tail=t;I.sneak=s;I.pause=p;I.ok=ok;I.back=bk;I.nx=nx;I.ny=ny;down.clear();return I;}
export function touch(root){
  const st=root.querySelector('#stick'),kn=root.querySelector('#knob');let id=null,ox=0,oy=0;addEventListener('touchstart',()=>{if(!T.on){T.on=true;I.dev='touch';document.body.classList.add('touch');}},{passive:true});
  const mv=e=>{for(const q of e.changedTouches)if(q.identifier===id){const dx=q.clientX-ox,dy=q.clientY-oy,l=Math.hypot(dx,dy),k=Math.min(1,l/52);T.x=l?dx/l*k:0;T.z=l?dy/l*k:0;if(k<.18)T.x=T.z=0;kn.style.transform=`translate(${T.x*44}px,${T.z*44}px)`;}e.preventDefault();};
  st.addEventListener('touchstart',e=>{const q=e.changedTouches[0],b=st.getBoundingClientRect();id=q.identifier;ox=b.left+b.width/2;oy=b.top+b.height/2;mv(e);},{passive:false});st.addEventListener('touchmove',mv,{passive:false});const end=e=>{for(const q of e.changedTouches)if(q.identifier===id){id=null;T.x=T.z=0;kn.style.transform='';}};st.addEventListener('touchend',end);st.addEventListener('touchcancel',end);
  for(const b of root.querySelectorAll('[data-t]')){const k=b.dataset.t;b.addEventListener('touchstart',e=>{if(k==='sneak'){T.sneak=!T.sneak;b.classList.toggle('on',T.sneak);}else if(k==='pause')down.add('pause');else{T[k]=true;if(k!=='tail')down.add(k);}e.preventDefault();},{passive:false});b.addEventListener('touchend',e=>{if(k!=='sneak')T[k]=false;e.preventDefault();},{passive:false});}
}
