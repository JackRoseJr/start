// Cinderglaze - thumbs on glass: a stick that comes to the left thumb, buttons laid round the right one, and the rest of the picture to look with
// each button: what it does, its word, how far in from the corner and up from the bottom (in thumb widths), how big, and when it shows (f on foot, v at the helm)
const B=[['fire','Fire',1.55,1.78,1.6,'fv'],['jump','Jump',.68,.62,1.08,'f'],['crouch','Slide',1.98,.55,1,'f'],['hook','Hook',2.98,1.36,1.14,'f'],['aim','Aim',2.66,2.62,1.06,'f'],['jar','Jar',1.52,3.24,.96,'f'],['reload','Load',.52,2.98,.92,'f'],['swap','Swap',.52,4.02,.92,'f'],['melee','Hit',3.68,.52,.94,'f'],['use','Use',3.86,2.34,1.06,'f'],['lamp','Lamp',1.52,4.26,.88,'f'],
 ['gust','Gust',2.98,1.36,1.2,'v'],['brake','Brake',1.98,.55,1.06,'v'],['use','Get out',.62,3.1,.98,'v']];
export class Touch{
 constructor(I){this.I=I;this.b={};this.mx=this.my=this.lx=this.ly=0;this.run=false;this.F=new Map();this.speed=1;this.aimTap=true;this.size=1;this.flip=false;
  const c=this.c=document.getElementById('tc');this.st=document.getElementById('stick');this.nub=this.st.firstElementChild;this.el={};
  for(const[n,w,x,y,s,m]of B){const e=document.createElement('button');e.type='button';e.tabIndex=-1;e.className='tb'+(m==='v'?' tv':m==='f'?' tf':'');e.dataset.b=n;e.textContent=w;e.style.cssText=`--x:${x};--y:${y};--s:${s}`;c.append(e);this.el[n+(m==='v'?'V':'')]=e}
  if(matchMedia('(any-pointer:coarse)').matches)document.body.classList.add('hastouch');this.layout();addEventListener('resize',()=>this.layout());
  const o={passive:false},skip=t=>t.target.closest&&t.target.closest('.scr,select,input,#lost');
  addEventListener('touchstart',e=>{I.touchT=performance.now();document.body.classList.add('hastouch');I.setDev('touch');this.sweep(e);if(I.phoneView)return;for(const t of e.changedTouches)if(!skip(t))this.down(t);if(I.enabled&&e.cancelable&&![...e.changedTouches].some(skip))e.preventDefault()},o);
  addEventListener('touchmove',e=>{I.touchT=performance.now();if(I.phoneView)return;for(const t of e.changedTouches)this.move(t);if(I.enabled&&e.cancelable)e.preventDefault()},o);
  const up=e=>{I.touchT=performance.now();for(const t of e.changedTouches)this.up(t.identifier)};addEventListener('touchend',up,{passive:true});addEventListener('touchcancel',up,{passive:true});
  for(const n of['gesturestart','gesturechange','dblclick'])document.addEventListener(n,e=>{if(I.enabled)e.preventDefault()},o)}
 layout(){const m=Math.min(innerWidth,innerHeight),u=Math.max(46,Math.min(78,m*.145))*this.size;this.u=Math.min(u,innerWidth/7.2);document.body.style.setProperty('--u',this.u+'px');this.R=this.u*.98;this.c.classList.toggle('flip',this.flip);document.body.classList.toggle('flip',this.flip)}
 // a finger the browser forgot to report as lifted
 sweep(e){const on=new Set([...e.touches].map(t=>t.identifier));for(const id of[...this.F.keys()])if(!on.has(id))this.up(id)}
 down(t){const I=this.I;if(!I.enabled)return;const b=t.target.closest&&t.target.closest('[data-b]');const f={x:t.clientX,y:t.clientY,t:performance.now()};
  if(b){const n=b.dataset.b;f.k='b';f.n=n;f.e=b;if(n==='aim'&&this.aimTap)this.b.aim=!this.b.aim;else this.b[n]=true;b.classList.toggle('on',!!this.b[n]);I.hit['T'+n]=true;f.look=n!=='pause'&&n!=='skip';if(I.vib&&navigator.vibrate)try{navigator.vibrate(8)}catch(e){}}
  else{const left=this.flip?t.clientX>innerWidth*.55:t.clientX<innerWidth*.45;if(left&&![...this.F.values()].some(q=>q.k==='m')){f.k='m';f.ox=Math.max(this.R*.6,Math.min(innerWidth-this.R*.6,f.x));f.oy=Math.min(innerHeight-this.R*.6,f.y);this.st.style.left=f.ox+'px';this.st.style.top=f.oy+'px';this.st.classList.add('on')}else{f.k='l';f.look=true}}
  this.F.set(t.identifier,f)}
 move(t){const f=this.F.get(t.identifier);if(!f)return;
  if(f.k==='m'){let x=(t.clientX-f.ox)/this.R,y=(t.clientY-f.oy)/this.R;const l=Math.hypot(x,y);const r=this.run;this.run=y<-1.18&&-y>Math.abs(x)*.9||this.run&&y<-.8;if(this.run&&!r)this.aimOff();this.st.classList.toggle('run',this.run);const k=l>1?1/l:1;x*=k;y*=k;this.nub.style.transform=`translate(${x*this.R*.62}px,${y*this.R*.62}px)`;const z=Math.min(1,l),q=z<.14?0:(z-.14)/.86/z;this.mx=x*q;this.my=y*q;return}
  if(f.look){const n=performance.now(),dt=Math.max(4,n-f.t),dx=t.clientX-f.x,dy=t.clientY-f.y;f.x=t.clientX;f.y=t.clientY;f.t=n;const v=Math.hypot(dx,dy)/dt,k=.0046*this.speed*(1+Math.min(.9,v*.55));this.lx+=dx*k;this.ly+=dy*k*.85}}
 up(id){const f=this.F.get(id);if(!f)return;this.F.delete(id);if(f.k==='m'){this.mx=this.my=0;this.run=false;this.nub.style.transform='';this.st.classList.remove('on','run');this.st.style.left=this.st.style.top=''}else if(f.k==='b'&&!(f.n==='aim'&&this.aimTap)){this.b[f.n]=false;f.e.classList.remove('on')}}
 reset(){if(!this.F)return;for(const id of[...this.F.keys()])this.up(id);this.b={};this.lx=this.ly=0;for(const n in this.el)this.el[n].classList.remove('on')}
 aimOff(){if(this.b.aim){this.b.aim=false;this.el.aim.classList.remove('on')}}
 // show only what can be used right now
 sync(G){const P=G.player,c=this.c;if(P.veh||P.dead)this.aimOff();const set=(e,k,v)=>{if(e['_'+k]!==v){e['_'+k]=v;e.classList.toggle(k,v)}};set(c,'veh',!!P.veh);set(c,'bare',!!P.noTools&&!P.veh);set(this.el.use,'show',!!G.near);set(this.el.hook,'glow',!!P.hookT||!!P.ride);set(this.el.hook,'off',!!P.noHook);set(this.el.lamp,'show',!!(G.level&&G.level.dark));set(this.el.useV,'off',!!G.lockVeh);set(this.el.jar,'off',P.jars<=0);const o=P.own&&P.own[P.cur];set(this.el.reload,'glow',!!o&&o.r>0&&o.m<=G.lowMag(P.cur));set(this.el.swap,'off',!P.own||Object.keys(P.own).length<2)}
}
