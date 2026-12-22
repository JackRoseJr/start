/** Phones and tablets: left thumb walks, right side of the screen looks, a few buttons do the rest. */
export function touchControls(g){
  const T=document.getElementById('touch'),key=(c,up)=>window.dispatchEvent(new KeyboardEvent(up?'keyup':'keydown',{code:c,bubbles:true,cancelable:true})),tap=c=>{key(c);key(c,true);};let on=false,L=null,R=null;
  const st=document.createElement('div');st.id='stick';st.innerHTML='<i></i>';T.appendChild(st);const nub=st.firstChild;
  const btn=(t,pos,fn,cls)=>{const b=document.createElement('button');b.className='tb '+(cls||'');b.textContent=t;Object.assign(b.style,pos);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fn(b);});T.appendChild(b);return b;};
  const use=btn('Use',{right:'22px',bottom:'96px'},()=>tap('KeyE'),'big');btn('Here',{right:'122px',bottom:'88px'},()=>tap('KeyG'));const run=btn('Run',{right:'30px',bottom:'196px'},b=>{const o=!b.classList.contains('sel');b.classList.toggle('sel',o);key('ShiftLeft',!o);});
  btn('Phone',{right:'14px',bottom:'16px'},()=>tap('Escape'));btn('Bag',{right:'84px',bottom:'16px'},()=>tap('Tab'));btn('Map',{right:'154px',bottom:'16px'},()=>tap('KeyM'));btn('Go',{left:'24px',bottom:'16px'},()=>tap('KeyF'));
  const c=g.canvas,play=()=>g.mode==='play'&&!g.ui.blocking();
  const enable=()=>{if(on)return;on=true;document.body.classList.add('touch');g.touch=true;};
  window.addEventListener('touchstart',enable,{passive:true,once:true});
  c.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;enable();g.audio.start();if(!play())return;e.preventDefault();c.setPointerCapture(e.pointerId);
    if(g.ride){if(!g.sim.s.activity)g.ride.ff=true;return;}if(e.clientX<innerWidth*.42&&!L){L={id:e.pointerId,x:e.clientX,y:e.clientY};st.style.left=e.clientX-64+'px';st.style.top=e.clientY-64+'px';st.style.bottom='auto';}else if(!R)R={id:e.pointerId,x:e.clientX,y:e.clientY};});
  c.addEventListener('pointermove',e=>{if(L&&e.pointerId===L.id){let x=(e.clientX-L.x)/52,y=(e.clientY-L.y)/52;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}g.stick.x=x;g.stick.y=y;nub.style.transform=`translate(${x*40}px,${y*40}px)`;}else if(R&&e.pointerId===R.id&&play()){g.player.look((e.clientX-R.x)*2.1,(e.clientY-R.y)*1.7,g.settings);R.x=e.clientX;R.y=e.clientY;}});
  const end=e=>{if(L&&e.pointerId===L.id){L=null;g.stick.x=g.stick.y=0;nub.style.transform='';}if(R&&e.pointerId===R.id)R=null;};c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
  return {update(){if(on)use.style.opacity=g.near||(g.sim&&g.sim.s.activity)||g.ride?1:.45;}};
}
