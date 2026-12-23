// pad.js: controller support. Polled once a frame, in play and in every menu
const PAD={on:false,ps:false,p:[],mx:0,my:0,run:false,lrun:false,breath:false,rep:0,dir:'',sh:0,gp:null,blocked:false,lx:0,ly:0};
const BTN={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9,L3:10,R3:11,UP:12,DOWN:13,LEFT:14,RIGHT:15};
const GLY={use:['A','✕'],crouch:['B','○'],lamp:['X','□'],call:['Y','△'],breath:['LT','L2'],run:['RT','R2'],fly:['R3','R3'],pause:['Menu','Options']};
const KEYN={use:['E','USE'],crouch:['C','CROUCH'],lamp:['F','LIGHT'],call:['Q','CALL'],breath:['SPACE','BREATHE'],run:['Shift','RUN'],fly:['V','FLY'],pause:['P','II']};
// the name of a control on whatever the player is holding right now
const kn=a=>PAD.on?GLY[a][PAD.ps?1:0]:KEYN[a][TOUCH?1:0];
function padMode(v){if(PAD.on===v)return;PAD.on=v;document.body.classList.toggle('pad',v);$('pK').textContent=kn('use');if(v){for(const e of document.querySelectorAll('[data-pad]'))e.textContent=GLY[e.dataset.pad][PAD.ps?1:0];if(G.mode==='play')unlock2()}}
// letting go of the mouse must not count as pausing
function unlock2(){if(!document.pointerLockElement)return;G.freeze=true;unlock();setTimeout(()=>{if(G.mode==='play')G.freeze=false},400)}
function rumble(strong,weak,ms){const v=PAD.gp?.vibrationActuator;if(!PAD.on||!v||!SAVE.set.rum||SAVE.set.calm)return;try{v.playEffect?.('dual-rumble',{startDelay:0,duration:ms,strongMagnitude:clamp(strong),weakMagnitude:clamp(weak)})?.catch?.(()=>{})}catch(e){}}
const stick=(x,y,dz,pw)=>{const l=Math.hypot(x,y);if(l<dz)return[0,0];const k=Math.pow(clamp((l-dz)/(.97-dz)),pw)/l;return[x*k,y*k]};
const layer=()=>[...document.querySelectorAll('.lay.on')].filter(e=>e.id!=='boot'&&e.id!=='card').pop();
const items=l=>[...l.querySelectorAll('button,summary,input,select')].filter(e=>!e.disabled&&!e.hidden&&e.getClientRects().length&&!(e.type==='radio'&&false));
function padMove(l,d){const L=items(l);if(!L.length)return;const c=document.activeElement;if(!L.includes(c)){(l.querySelector('#mCont:not([hidden]),#mNew,#pR,#dR,#noteX,#ch1,#eM')||L[0]).focus();return}
 const R=e=>{const r=(e.type==='radio'||e.type==='checkbox'?e.closest('label')||e:e).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,l:r.left,r:r.right,t:r.top,b:r.bottom}},a=R(c);
 if((d==='left'||d==='right')&&(c.type==='range'||c.tagName==='SELECT')){const s=d==='left'?-1:1;if(c.type==='range'){c.value=+c.value+s*(c.max-c.min)/20;c.dispatchEvent(new Event('input',{bubbles:true}))}else{c.selectedIndex=clamp(c.selectedIndex+s,0,c.options.length-1);c.dispatchEvent(new Event('change',{bubbles:true}))}return}
 // rows of settings: up and down step through them one by one, since left and right belong to the sliders
 if((d==='up'||d==='down')&&(c.closest('.set')||(c.tagName==='SUMMARY'&&d==='down'))){const e=L[L.indexOf(c)+(d==='up'?-1:1)];if(e){e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'})}return}
 let b=null,bs=1e9;for(const e of L){if(e===c)continue;const q=R(e),dx=q.x-a.x,dy=q.y-a.y;const f=d==='up'?a.t-q.b:d==='down'?q.t-a.b:d==='left'?a.l-q.r:q.l-a.r;if(f<-6)continue;const side=d==='up'||d==='down'?Math.max(0,Math.max(q.l-a.r,a.l-q.r))+Math.abs(dx)*.12:Math.max(0,Math.max(q.t-a.b,a.t-q.b))*4+Math.abs(dy);const s=Math.max(0,f)+side*1.6;if(s<bs){bs=s;b=e}}
 if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'})}}
function padPoll(dt){let gp=null;if(!PAD.blocked)try{for(const p of navigator.getGamepads?.()||[])if(p&&p.connected&&(p.mapping==='standard'||p.buttons.length>=12)&&(!gp||(p.timestamp||0)>(gp.timestamp||0)))gp=p}catch(e){PAD.blocked=true;$('padS').textContent='This browser window is blocking controllers.'}
 if(!gp){if(PAD.gp){PAD.gp=null;PAD.mx=PAD.my=0;PAD.run=PAD.breath=false;if(PAD.on){padMode(false);if(G.mode==='play')pause()}$('padS').textContent='Controller disconnected.'}return}
 if(!PAD.gp){PAD.ps=/054c|sony|playstation|dualsense|dualshock/i.test(gp.id);PAD.p=gp.buttons.map(b=>b.value>.45||b.pressed);$('padS').textContent=(PAD.ps?'PlayStation':/xbox|045e|xinput/i.test(gp.id)?'Xbox':'Controller')+(PAD.ps||/xbox|045e|xinput/i.test(gp.id)?' controller':'')+' connected.'}PAD.gp=gp;
 const b=gp.buttons.map(q=>q.value>.45||q.pressed),dn=i=>b[i]&&!PAD.p[i],up=i=>!b[i]&&PAD.p[i],[lx,ly]=stick(gp.axes[0]||0,gp.axes[1]||0,.18,1.15),[rx,ry]=stick(gp.axes[2]||0,gp.axes[3]||0,.14,1.75);
 if(b.some((v,i)=>v&&!PAD.p[i])||Math.hypot(lx,ly)>.35||Math.hypot(rx,ry)>.35)padMode(true);
 if(PAD.on){if(G.mode==='play'){PAD.mx=lx;PAD.my=ly;const tg=G.tg&&!G.pl.hidden?.72:1,w=1230*dt*tg;look(rx*w,ry*w*.72*(SAVE.set.inv?-1:1));if(dn(BTN.L3))PAD.lrun=!PAD.lrun;if(Math.hypot(lx,ly)<.3)PAD.lrun=false;PAD.run=b[BTN.RT]||b[BTN.RB]||PAD.lrun;PAD.breath=b[BTN.LT]||b[BTN.LB];
   if(dn(BTN.A))useStart();if(up(BTN.A))G.useH=null;if(dn(BTN.X)||dn(BTN.UP))toggleLamp();if(dn(BTN.Y))listen();if(dn(BTN.R3))fly();if(dn(BTN.B)){if(G.pl.hidden)leaveHide();else if(!G.pl.fly)G.pl.crouch=!G.pl.crouch}if(dn(BTN.START)||dn(BTN.BACK))pause()}
  else{PAD.mx=PAD.my=0;PAD.run=PAD.breath=false;const l=layer();if(l&&!['load','boot','dying'].includes(G.mode)){PAD.fo=document.activeElement;if(!l.contains(document.activeElement)||document.activeElement===document.body)padMove(l,'');
    const ax=gp.axes[0]||0,ay=gp.axes[1]||0,d=b[BTN.UP]||ay<-.55?'up':b[BTN.DOWN]||ay>.55?'down':b[BTN.LEFT]||ax<-.55?'left':b[BTN.RIGHT]||ax>.55?'right':'';if(d!==PAD.dir){const nf=!items(l).includes(PAD.fo);PAD.dir=d;PAD.rep=.42;if(d&&!nf)padMove(l,d)}else if(d&&(PAD.rep-=dt)<=0){PAD.rep=.11;padMove(l,d)}
    const sc=G.mode==='note'?$('paper'):l.id==='book'?$('bookP'):l;if(Math.abs(ry)>.05)sc.scrollTop+=ry*900*dt;
    if(dn(BTN.A)){const e=document.activeElement;if(l.contains(e)&&e.type!=='range'&&e.tagName!=='SELECT')e.click()}
    else if(dn(BTN.B)){if(l.id==='book')closeBook();else if(G.mode==='note')closeNote();else if(G.mode==='pause')resume()}else if(dn(BTN.START)&&G.mode==='pause')resume()}}
  // shake that you see is shake that you feel
  if(G.shake>PAD.sh+.1&&['play','dying','choice'].includes(G.mode))rumble(G.shake*.8,G.shake*.5,G.mode==='dying'?260:120);PAD.sh=G.shake}
 PAD.p=b}
addEventListener('mousedown',()=>padMode(false),true);addEventListener('touchstart',()=>padMode(false),{capture:true,passive:true});addEventListener('keydown',e=>{if(!e.repeat&&e.isTrusted)padMode(false)},true);
// browsers start sound only after a click or key press, which some do not count a controller button as
for(const t of['pointerdown','keydown'])addEventListener(t,()=>{if(AU.ctx?.state==='suspended'&&G.mode!=='pause')AU.ctx.resume()},true);
