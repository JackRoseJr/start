/** Controllers, built in: play, menus and the photo camera. Uses the standard layout, polled once a frame. */
export class Pad{
  constructor(g){this.g=g;this.was=[];this.rep=0;this.seen=false;this.leave=0;this.keys=new Set();}
  key(code,up){const e=new KeyboardEvent(up?'keyup':'keydown',{code,bubbles:true,cancelable:true});window.dispatchEvent(e);}
  hold(code,on){if(on===this.keys.has(code))return;if(on){this.keys.add(code);this.key(code);}else{this.keys.delete(code);this.key(code,true);}}
  release(){for(const k of [...this.keys])this.hold(k,false);}
  buzz(a=.4,ms=90){const p=this.cur;try{if(p&&p.vibrationActuator)p.vibrationActuator.playEffect('dual-rumble',{duration:ms,strongMagnitude:a,weakMagnitude:a*.6}).catch(()=>{});}catch(e){}}
  items(){const r=[document.getElementById('dlg'),document.getElementById('panel')].find(x=>x.classList.contains('on'));return r?[...r.querySelectorAll('button:not(:disabled),input,select')].filter(e=>e.offsetParent&&!e.classList.contains('x')):[];}
  nav(dx,dy){const L=this.items();if(!L.length)return;const a=document.activeElement;if(!L.includes(a)){L[0].focus();return;}
    if(dx&&(a.type==='range'||a.tagName==='SELECT')){if(a.type==='range'){a.value=Number(a.value)+dx*Number(a.step||1)*2;a.dispatchEvent(new Event('input'));}else{a.selectedIndex=Math.max(0,Math.min(a.options.length-1,a.selectedIndex+dx));a.dispatchEvent(new Event('change'));}return;}
    const R=a.getBoundingClientRect(),cx=R.left+R.width/2,cy=R.top+R.height/2;let b=null,bd=1e9;for(const e of L){if(e===a)continue;const q=e.getBoundingClientRect(),x=q.left+q.width/2-cx,y=q.top+q.height/2-cy,f=dx?x*dx:y*dy,s=dx?Math.abs(y):Math.abs(x);if(f<4)continue;const d=f+s*2.2;if(d<bd){bd=d;b=e;}}
    if(b){b.focus();b.scrollIntoView({block:'nearest'});this.g.audio.tone(420,.03,.02,'triangle');}}
  update(dt){
    const g=this.g,L=navigator.getGamepads?navigator.getGamepads():[];let p=null;for(const q of L)if(q&&q.connected&&q.buttons.length>=10){p=q;break;}if(!p){if(this.cur)this.release();this.cur=null;return;}this.cur=p;
    const B=i=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.4)),hit=i=>B(i)&&!this.was[i],ax=i=>{const v=p.axes[i]||0;return Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84;};
    if(!this.seen&&(p.buttons.some(b=>b.pressed)||p.axes.some(a=>Math.abs(a)>.5))){this.seen=true;g.usingPad=true;g.audio.start();}
    if(p.buttons.some(b=>b.pressed)||Math.abs(ax(0))+Math.abs(ax(1))>.2)g.usingPad=true;
    if(B(8)&&B(9)){this.leave+=dt;if(this.leave>.9&&g.lib){this.leave=0;g.lib.exit();}}else this.leave=0;
    const x=ax(0),y=ax(1),rx=ax(2),ry=ax(3),ui=g.ui;
    if(g.photo&&g.photo.on){this.release();g.photo.pad(dt,x,y,rx,ry,B(7)-B(6));if(hit(0))g.photo.save();if(hit(1))g.photo.close();if(hit(4))g.photo.filter(-1);if(hit(5))g.photo.filter(1);}
    else if(ui.cardOn){this.release();if(hit(0)||hit(1)||hit(2))ui.nextCard();}
    else if(ui.kind){this.release();
      if(ui.kind==='busk'||ui.kind==='mini'){if(hit(0)||hit(2))this.tap('Space');for(let i=0;i<4;i++);}
      const dx=(B(15)||x>.5)-(B(14)||x<-.5),dy=(B(13)||y>.5)-(B(12)||y<-.5);if(dx||dy){this.rep-=dt;if(this.rep<=0){this.nav(dy?0:dx,dy);this.rep=this.held?.13:.34;this.held=true;}}else{this.rep=0;this.held=false;}
      if(hit(0)&&ui.kind!=='busk'){const a=document.activeElement;if(this.items().includes(a))a.click();else this.nav(0,1);}if(hit(1)||(hit(9)&&g.mode==='play'))this.tap('Escape');
      const s=document.getElementById('panel');if(Math.abs(ry)>.1)(s.querySelector('.ph-body,.ttw,.cside')||s).scrollTop+=ry*900*dt;
    }else if(g.mode==='play'){
      const act=g.sim.s.activity,ride=g.ride;
      if(!act&&!ride){g.stick.x=x;g.stick.y=y;this.hold('ShiftLeft',B(7)||B(10));if((rx||ry)&&g.player)g.player.look(rx*Math.abs(rx)*1050*dt,ry*Math.abs(ry)*640*dt,g.settings);}else{g.stick.x=g.stick.y=0;this.hold('ShiftLeft',false);}
      this.hold('Space',(act||ride||g.auto.on)&&(B(2)||B(7)));
      if(hit(0))this.tap('KeyE');if(hit(1))this.tap(act?'Escape':g.auto.on?'KeyF':'KeyX');if(hit(2)&&!act&&!ride&&!g.auto.on)this.tap('KeyG');if(hit(3))this.tap('Tab');if(hit(4))this.tap('KeyJ');if(hit(5))this.tap('KeyM');if(hit(12))this.tap('KeyH');if(hit(14))this.tap('KeyB');if(hit(15))this.tap('KeyF');if(hit(13))g.player.zoom=(g.player.zoom+1)%3;if(hit(11))this.tap('KeyC');if(hit(9)&&!B(8))this.tap('Escape');
    }
    this.was=p.buttons.map((b,i)=>B(i));
  }
  tap(c){this.key(c);this.key(c,true);}
}
