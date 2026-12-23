/* The title screen is the game being played: two brawlers going at it somewhere backstage, a new room and a new pair every half minute. */
'use strict';
const Demo={on:0,n:0,t:0,len:27,last:[],job:null,ok:id=>['title','help','opt','goals'].includes(id),
 pickRoom(){const L=ROOMS.map(r=>r.id).filter(i=>!this.last.includes(i)),k=L[Math.random()*L.length|0];this.last.push(k);if(this.last.length>18)this.last.shift();return k},
 pair(){const L=ROSTER,a=L[Math.random()*L.length|0];let b=a;for(let i=0;i<30&&(b===a||Math.abs(b.h-a.h)>.34);i++)b=L[Math.random()*L.length|0];return[a,b]},
 async start(first){if(window.NODEMO||this.on)return;this.on=1;this.first=!!first;document.body.classList.add('demo');const n=++this.n;await this.next(n)},
 async next(n=this.n){if(!this.on||n!==this.n||this.making)return;this.making=1;const p=this.pair(),room=this.pickRoom();
  try{if(!this.first){await Promise.all(p.map(l=>Body.part('body',l,1).catch(()=>{})));this.out=1;await new Promise(r=>setTimeout(r,View.U.fade.value>.9?0:420))}
   if(!this.on||n!==this.n)throw 'off';View.U.fade.value=1;Menu.off();this.up=0;await(this.job=Game.setup({picks:p,ctl:['cpu','cpu'],teams:[0,1],type:'1v1',venue:'bk:'+room,rules:'hardcore',entr:false,demo:n}));
   this.t=0;this.out=0;this.up=1;Game.heat=.5;for(const w of Game.ws)w.mom=40+Math.random()*50;this.sound()}
  catch(e){if(e!=='off'&&e?.message!=='off')console.error(e.stack||e)}
  this.job=null;this.making=0;this.first=false},
 sound(){const S=Snd,k=this.on?.22:1;if(S.fx)S.fx.gain.value=S.vol.fx*k;if(S.cr)S.cr.gain.value=S.vol.crowd*(this.on?0:1)},
 /* hands the stage back; anything half built is thrown away first */
 async stop(){if(!this.on)return;this.on=0;this.n++;document.body.classList.remove('demo');const j=this.job;if(j)await j.catch(()=>{});Game.end();UI.showHud(0);View.C.clearViewOffset();View.U.fade.value=0;this.out=this.up=0;Voice.stop();$('#tags').innerHTML='';this.sound()},
 step(dt){if(!this.on)return;const f=View.U.fade;if(this.out)f.value=Math.min(1,f.value+dt*3);else if(this.up&&f.value>0)f.value=Math.max(0,f.value-dt*1.3);if(!Game.live||this.making)return;this.t+=dt;if(this.t>this.len)this.next();
  const C=View.C,w=innerWidth,h=innerHeight;if(w>h*1.15)C.setViewOffset(w,h,-w*.17,0,w,h);else C.setViewOffset(w,h,0,h*.20,w,h)}};
{const S0=UI.load,C0=UI.call,Y0=UI.say,W0=UI.warn,G0=UI.go,F0=UI.fight,Q0=UI.quit,L0=UI.lower,M0=UI.meter,P0=UI.pause,H0=UI.hint,T0=UI.tag,V0=Game.win,X0=Game.press,N0=UI.count,U0=Snd.init;const q=f=>function(...a){if(Demo.on)return;return f.apply(this,a)};
 const O0=UI.show;Object.assign(UI,{show(id){if(Demo.on&&id==='')return;return O0.call(this,id)},load(...a){if(Demo.on&&!Demo.first)return;return S0.apply(this,a)},call:q(C0),say:q(Y0),warn:q(W0),lower:q(L0),meter:q(M0),pause:q(P0),hint:q(H0),tag:q(T0),count:q(N0),
  async fight(o){this.busy=1;await Demo.stop();return F0.call(this,o)},
  go(id){if(Demo.on&&!Demo.ok(id)){this.show(id);return Demo.stop().then(()=>{Menu.on();G0.call(this,id)})}if(Demo.ok(id)&&!window.NODEMO){this.show(id);if(!Demo.on){View.U.fade.value=1;Demo.start()}return}return G0.call(this,id)}});
 Object.assign(Game,{win(...a){if(Demo.on){this.pin=null;Demo.next();return}return V0.apply(this,a)},press(c){if(Demo.on)return;return X0.call(this,c)}});
 Snd.init=function(...a){const r=U0.apply(this,a);Demo.sound();return r}}
