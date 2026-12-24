// Input (keys, mouse, controller, touch) and every panel drawn over the world.
import {play} from './audio.js';
import {wait} from './util.js';
export const $=s=>document.querySelector(s);
export const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e;};
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const pic=(k,c='currentColor')=>({cake:`<path d="M4 13c0-5 4-8 8-8s8 3 8 8v5H4z" fill="${c}"/><path d="M4 13c2 2 3-1 5 1s3-1 5 1 4-1 6-2" stroke="#fff" stroke-width="2" fill="none"/>`,jar:`<path d="M8 3h8v3H8z" fill="#8a5a3a"/><path d="M7 7h10l2 5v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7z" fill="${c}"/><path d="M8 12v6" stroke="#fff" stroke-width="2" opacity=".7"/>`,bell:`<path d="M12 3c4 0 6 3 6 7v4l2 3H4l2-3v-4c0-4 2-7 6-7z" fill="${c}"/><circle cx="12" cy="19.5" r="2" fill="#5a4030"/>`,whistle:`<path d="M3 9h13a5 5 0 1 1-5 5H3z" fill="${c}"/><circle cx="16" cy="14" r="2" fill="#4a3020"/>`,book:`<path d="M5 3h13v18H5z" fill="${c}"/><path d="M8 3v18" stroke="#0003" stroke-width="2"/><path d="M11 8h5M11 11h5" stroke="#fff" stroke-width="1.6"/>`,lens:`<circle cx="10" cy="10" r="6" fill="${c}" stroke="#d9a441" stroke-width="2.4"/><path d="M15 15l6 6" stroke="#8a5a3a" stroke-width="3"/>`,boat:`<path d="M3 14h18l-3 5H6z" fill="${c}"/><path d="M12 3v10M13 4l6 8h-6z" fill="#fff" stroke="#6b4b36"/>`,coin:`<circle cx="12" cy="12" r="8" fill="#ffd75e"/><circle cx="12" cy="12" r="5" fill="none" stroke="#c8902a" stroke-width="1.6"/>`}[k]||'').replace(/^(.*)$/s,`<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">$1</svg>`);
/* ---- input ---- */
export const In={x:0,y:0,cx:0,cy:0,zoom:0,run:false,keys:{},pad:false,touch:false,lock:0,q:[]};
const MAP={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',ShiftLeft:'run',ShiftRight:'run',KeyE:'a',Space:'a',Enter:'a',KeyZ:'a',Escape:'b',Backspace:'b',KeyX:'b',Tab:'m',KeyM:'m',KeyQ:'cl',KeyR:'cr'};
const press=k=>{for(let i=stack.length-1;i>=0;i--){const s=stack[i];if(s.on(k)!==false)return;}In.q.push(k);};
addEventListener('keydown',e=>{const k=MAP[e.code];if(document.activeElement?.tagName==='INPUT'&&!['Enter','Escape'].includes(e.code))return;if(!k)return;e.preventDefault();if(e.repeat&&!'udlr'.includes(k))return;const f=!In.keys[k];In.keys[k]=1;In.pad=In.touch=false;if(f||stack.length)press(k);hints();},{capture:true});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)In.keys[k]=0;});addEventListener('blur',()=>{In.keys={};});
let ds=null;export function bindPointer(c){c.addEventListener('contextmenu',e=>e.preventDefault());const P=new Map();
  c.addEventListener('pointerdown',e=>{if(stack.length){press('a');return;}P.set(e.pointerId,[e.clientX,e.clientY]);if(e.pointerType==='touch'){In.touch=true;hints();}try{c.setPointerCapture(e.pointerId);}catch(_){}});
  c.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];if(P.size===2){const [a,b]=[...P.values()],o=Math.hypot(a[0]-b[0],a[1]-b[1]);P.set(e.pointerId,[e.clientX,e.clientY]);const [c1,d]=[...P.values()];In.zoom+=(o-Math.hypot(c1[0]-d[0],c1[1]-d[1]))*.03;return;}In.cx-=dx*.0055;In.cy-=dy*.004;P.set(e.pointerId,[e.clientX,e.clientY]);});
  for(const t of ['pointerup','pointercancel'])c.addEventListener(t,e=>P.delete(e.pointerId));c.addEventListener('wheel',e=>{e.preventDefault();In.zoom+=e.deltaY*.006;},{passive:false});
  const st=$('#stick'),kn=st.firstElementChild;const mv=e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2),l=Math.max(1,Math.hypot(x,y));ds=[x/l,y/l];kn.style.transform=`translate(${ds[0]*34}px,${ds[1]*34}px)`;};
  st.addEventListener('pointerdown',e=>{In.touch=true;st.setPointerCapture(e.pointerId);mv(e);});st.addEventListener('pointermove',e=>{if(ds)mv(e);});for(const t of ['pointerup','pointercancel'])st.addEventListener(t,()=>{ds=null;kn.style.transform='';});
  document.querySelectorAll('#touch button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();press(b.dataset.k);}));if(matchMedia('(pointer:coarse)').matches){In.touch=true;hints();}}
let pb={},rep=0;
export function poll(dt){let x=(In.keys.r?1:0)-(In.keys.l?1:0),y=(In.keys.d?1:0)-(In.keys.u?1:0);In.run=!!In.keys.run;if(In.keys.cl)In.cx+=dt*2.2;if(In.keys.cr)In.cx-=dt*2.2;
  if(ds){x=ds[0];y=ds[1];In.run=Math.hypot(x,y)>.86;}
  const g=[...(navigator.getGamepads?.()||[])].find(p=>p&&p.connected);if(g){const dz=v=>Math.abs(v)<.18?0:v,ax=dz(g.axes[0]||0),ay=dz(g.axes[1]||0);if(ax||ay){x=ax;y=ay;In.pad=true;In.touch=false;In.run=g.buttons[5]?.pressed||g.buttons[7]?.pressed;}In.cx-=dz(g.axes[2]||0)*dt*2.6;In.cy-=dz(g.axes[3]||0)*dt*1.5;
    const B={0:'a',1:'b',2:'x',3:'m',9:'m',12:'u',13:'d',14:'l',15:'r',4:'pl',5:'pr'};for(const i in B){const p=g.buttons[i]?.pressed;if(p&&!pb[i]){In.pad=true;In.touch=false;hints();press(B[i]);}pb[i]=p;}
    if(!stack.length){if(g.buttons[12]?.pressed)y=-1;if(g.buttons[13]?.pressed)y=1;if(g.buttons[14]?.pressed)x=-1;if(g.buttons[15]?.pressed)x=1;}
    if(stack.length){const k=ay<-.6?'u':ay>.6?'d':ax<-.6?'l':ax>.6?'r':null;rep-=dt;if(k&&rep<=0){press(k);rep=.2;}if(!k)rep=0;}}
  const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}In.x=x;In.y=y;}
export const take=k=>{const i=In.q.indexOf(k);if(i<0)return false;In.q.splice(i,1);return true;};
export const drain=()=>{In.q.length=0;};
export function hints(){document.body.dataset.in=In.pad?'pad':In.touch?'touch':'key';}
export const key=k=>In.pad?{a:'A',b:'B',m:'Y',run:'RB'}[k]:In.touch?{a:'A',b:'B',m:'Menu',run:'stick'}[k]:{a:'E',b:'Esc',m:'Tab',run:'Shift'}[k];
/* ---- focus stack: arrows, d-pad and mouse all work on every panel ---- */
const stack=[];export const clearLayers=()=>{stack.length=0;};export const busy=()=>stack.length>0;
export function layer(on){const s={on};stack.push(s);return()=>{const i=stack.indexOf(s);if(i>=0)stack.splice(i,1);};}
export function nav(root,{back,first,keys}={}){const B=()=>[...root.querySelectorAll('button:not([disabled]),input,[tabindex="0"]')].filter(b=>b.offsetParent!==null);let cur=null;const set=(b,q)=>{if(!b)return;cur=b;root.querySelectorAll('.on').forEach(e=>e.classList.remove('on'));b.classList.add('on');b.focus({preventScroll:true});b.scrollIntoView({block:'nearest',inline:'nearest'});if(!q)play('move');b.dispatchEvent(new CustomEvent('on'));};
  root.addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b&&b!==cur&&!b.disabled&&e.pointerType==='mouse')set(b,1);});
  const off=layer(k=>{if(!cur||!cur.isConnected||cur.disabled||cur.offsetParent===null)set(B()[0],1);if(keys&&keys(k)===true)return;if('udlr'.includes(k)&&cur){if(cur.type==='range'&&'lr'.includes(k)){cur.value=+cur.value+(k==='l'?-1:1)*(+cur.step||1);cur.dispatchEvent(new Event('input'));return;}const r=cur.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let best=null,bs=1e9;for(const b of B()){if(b===cur)continue;const q=b.getBoundingClientRect(),dx=q.left+q.width/2-cx,dy=q.top+q.height/2-cy,[f,s]=k==='u'?[-dy,dx]:k==='d'?[dy,dx]:k==='l'?[-dx,dy]:[dx,dy];if(f<4)continue;const sc=f+Math.abs(s)*2.4;if(sc<bs){bs=sc;best=b;}}set(best);}
    else if(k==='a'){if(cur){play('ok');cur.click();}}else if(k==='b'){if(back){play('back');back();}}});
  setTimeout(()=>set(first?root.querySelector(first)||B()[0]:B()[0],1),0);return{off,set,refresh:()=>set(B().includes(cur)?cur:B()[0],1)};}
/* ---- talking ---- */
let fast=1;export const setText=v=>fast=v;
export const talking={on:0};
export async function say(name,lines,o={}){const d=$('#dlg'),n=d.querySelector('b'),p=d.querySelector('p');d.hidden=false;for(const L of [].concat(lines)){n.textContent=name||'';n.hidden=!name;let done=false,skip=false,res;const pr=new Promise(r=>res=r);const off=layer(k=>{if(k==='a'||k==='b'){if(done)res();else skip=true;}});const click=()=>{if(done)res();else skip=true;};d.addEventListener('click',click);p.textContent='';d.classList.remove('more');
    const parts=L.split(/(\s+)/);p.innerHTML=parts.map(w=>`<i>${esc(w)}</i>`).join('');const I=[...p.children];talking.on=name?1:0;for(let i=0;i<I.length;i++){I[i].className='s';if(!skip&&parts[i].trim()){if(i%4===0)play('text');await wait([42,24,0][fast]);}}
    talking.on=0;done=true;d.classList.add('more');if(o.auto)await wait(o.auto);else await pr;off();d.removeEventListener('click',click);}
  if(!o.keep)d.hidden=true;drain();}
export async function choose(name,q,opts,{cancel=-1}={}){const d=$('#dlg'),c=$('#choice');if(q){d.hidden=false;d.classList.remove('more');d.querySelector('b').textContent=name||'';d.querySelector('b').hidden=!name;d.querySelector('p').textContent=q;}c.innerHTML='';c.hidden=false;return new Promise(r=>{let N;const end=i=>{N.off();c.hidden=true;d.hidden=true;drain();r(i);};opts.forEach((o,i)=>{const b=el('button','',esc(o));b.onclick=()=>end(i);c.append(b);});N=nav(c,{back:cancel===null?null:()=>end(cancel)});});}
export function toast(h,ms=2600){const t=el('div','toast',h);$('#toasts').append(t);setTimeout(()=>t.classList.add('out'),ms);setTimeout(()=>t.remove(),ms+500);}
export function banner(a,b){const e=$('#area');e.innerHTML=`<h2>${esc(a)}</h2><p>${esc(b||'')}</p>`;e.classList.remove('go');void e.offsetWidth;e.classList.add('go');}
// a ring closes on a circle: press on the beat. Resolves to 2 perfect, 1 good, 0 missed
export function beat(x,y,ms=720,col='#ffd75e',cls=''){return new Promise(r=>{const e=el('div','beat '+cls,'<i></i><u></u>');e.style.left=x*100+'%';e.style.top=y*100+'%';e.style.setProperty('--c',col);e.style.setProperty('--ms',ms+'ms');$('#ui').append(e);const t0=performance.now();let dn=false;const fin=v=>{if(dn)return;dn=true;off();clearTimeout(to);removeEventListener('pointerdown',pd,true);e.classList.add(v===2?'pf':v?'gd':'ms');play(v?'beat':'miss');setTimeout(()=>e.remove(),380);r(v);};const hit=()=>{const d=Math.abs(performance.now()-t0-ms);fin(d<95?2:d<190?1:0);};const off=layer(k=>{if(k==='a')hit();});const pd=ev=>{ev.preventDefault();ev.stopPropagation();hit();};addEventListener('pointerdown',pd,true);const to=setTimeout(()=>fin(0),ms+200);});}
