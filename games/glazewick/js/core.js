'use strict';
// Glazewick core: helpers, settings, sound effects, storage, dialogs, mode switching
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(x,a,b)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0], TAU=Math.PI*2;
const el=(tag,props={},...kids)=>{const e=document.createElement(tag);for(const k in props){if(k==='class')e.className=props[k];else if(k.startsWith('on'))e.addEventListener(k.slice(2),props[k]);else if(k in e&&k!=='list')e[k]=props[k];else e.setAttribute(k,props[k])}for(const c of kids)e.append(c);return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const images={};
const img=n=>images[n]??=new Promise((ok,no)=>{const i=new Image;i.onload=()=>{i.decode?i.decode().then(()=>ok(i),()=>ok(i)):ok(i)};i.onerror=()=>no(Error('Could not load '+n));i.src='img/'+n+'.webp'});
const store={get(k,d){try{const v=localStorage.getItem('glazewick.'+k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem('glazewick.'+k,JSON.stringify(v))}catch{}}};
const settings=Object.assign({hand:1,music:.6,sfx:.8,steady:1},store.get('settings',{}));

// ---------- big saves live in IndexedDB
const vault={db:null,open(){return this.db??=new Promise((ok,no)=>{const r=indexedDB.open('glazewick',1);r.onupgradeneeded=()=>r.result.createObjectStore('works');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})},
 async tx(mode,f){const d=await this.open();return new Promise((ok,no)=>{const t=d.transaction('works',mode),q=f(t.objectStore('works'));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error||Error('Storage refused'))})},
 put(k,v){return this.tx('readwrite',s=>s.put(v,k))},get(k){return this.tx('readonly',s=>s.get(k))},del(k){return this.tx('readwrite',s=>s.delete(k))}};
const squash=async bytes=>new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'))).blob();
const unsquash=async blob=>new Uint8Array(await new Response(blob.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());

// ---------- audio graph and instruments, all synthesised
const snd={ctx:null,on(){if(this.ctx){this.ctx.state==='suspended'&&this.ctx.resume();return this.ctx}
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;const c=this.ctx=new C;
  this.out=c.createDynamicsCompressor();this.out.threshold.value=-14;this.out.ratio.value=5;this.out.connect(c.destination);
  this.mus=c.createGain();this.fx=c.createGain();this.level();const len=c.sampleRate*1.9|0,ir=c.createBuffer(2,len,c.sampleRate);
  for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2)}
  const rv=c.createConvolver();rv.buffer=ir;const wet=c.createGain();wet.gain.value=.22;for(const g of[this.mus,this.fx]){g.connect(this.out);g.connect(rv)}rv.connect(wet);wet.connect(this.out);
  const nb=this.noise=c.createBuffer(1,c.sampleRate,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;return c},
 level(){if(this.ctx){this.mus.gain.value=settings.music;this.fx.gain.value=settings.sfx}},
 osc(type,f,t,a,d,v,to,o={}){const c=this.ctx,g=c.createGain(),n=c.createOscillator();n.type=type;n.frequency.setValueAtTime(f,t);if(o.slide)n.frequency.exponentialRampToValueAtTime(f*o.slide,t+(o.st||d));if(o.det)n.detune.value=o.det;
  if(o.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=o.vr||5.4;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*o.vib,t+.25);l.connect(lg);lg.connect(n.frequency);l.start(t);l.stop(t+a+d+.05)}
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);if(o.hold){g.gain.setValueAtTime(v,t+a+o.hold);g.gain.linearRampToValueAtTime(.0001,t+a+d)}else g.gain.exponentialRampToValueAtTime(.0001,t+a+d);let x=n;
  if(o.lp){const q=c.createBiquadFilter();q.type='lowpass';q.frequency.setValueAtTime(o.lp,t);if(o.lpe)q.frequency.exponentialRampToValueAtTime(o.lpe,t+d);q.Q.value=o.q||.7;n.connect(q);x=q}
  if(o.bp)for(const[bf,bg]of o.bp){const q=c.createBiquadFilter(),z=c.createGain();q.type='bandpass';q.frequency.value=bf;q.Q.value=7;z.gain.value=bg;n.connect(q);q.connect(z);z.connect(g)}else x.connect(g);
  g.connect(to);n.start(t);n.stop(t+a+d+.06)},
 hiss(t,d,v,f,to,o={}){const c=this.ctx,s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=this.noise;s.loop=true;q.type=o.type||'bandpass';q.frequency.setValueAtTime(f,t);if(o.slide)q.frequency.exponentialRampToValueAtTime(f*o.slide,t+d);q.Q.value=o.q||1.2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.004));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q);q.connect(g);g.connect(to);s.start(t,Math.random()*.8);s.stop(t+d+.03)}};
const hz=m=>440*2**((m-69)/12);
const VOICES=[
 {name:'Music box',f(s,m,t,v,o){const f=hz(m+12);s.osc('sine',f,t,.002,1.3,.26*v,o);s.osc('sine',f*3.01,t,.002,.5,.08*v,o);s.osc('sine',f*5.4,t,.001,.16,.05*v,o)}},
 {name:'Marimba',f(s,m,t,v,o){const f=hz(m);s.osc('sine',f,t,.003,.42,.5*v,o);s.osc('sine',f*3.93,t,.001,.09,.16*v,o)}},
 {name:'Harp',f(s,m,t,v,o){const f=hz(m);s.osc('sawtooth',f,t,.002,1.1,.2*v,o,{lp:f*7,lpe:f*1.2});s.osc('triangle',f,t,.002,1.2,.24*v,o)}},
 {name:'Hum',f(s,m,t,v,o){const f=hz(m);s.osc('sawtooth',f,t,.05,.5,.5*v,o,{hold:.25,vib:.007,bp:[[520,1],[1150,.45],[2500,.12]]})}},
 {name:'Kalimba',f(s,m,t,v,o){const f=hz(m);s.osc('sine',f,t,.002,.8,.42*v,o);s.osc('triangle',f*2.76,t,.001,.12,.1*v,o);s.hiss(t,.03,.12*v,2400,o)}},
 {name:'Flute',f(s,m,t,v,o){const f=hz(m+12);s.osc('sine',f,t,.045,.42,.24*v,o,{hold:.22,vib:.006});s.osc('triangle',f*2,t,.05,.34,.04*v,o,{hold:.18});s.hiss(t,.16,.04*v,f*2,o,{a:.02,q:3})}},
 {name:'Glass',f(s,m,t,v,o){const f=hz(m+12);for(const[r,g,d]of[[1,.2,1.7],[2.32,.1,1.2],[4.25,.06,.7],[6.63,.03,.4]])s.osc('sine',f*r,t,.003,d,g*v,o)}},
 {name:'Strings',f(s,m,t,v,o){const f=hz(m);for(const d of[-7,6])s.osc('sawtooth',f,t,.07,.6,.11*v,o,{det:d,hold:.32,lp:f*4+600,vib:.004})}},
 {name:'Kettle',f(s,m,t,v,o){const f=hz(m+12);s.osc('sine',f*.72,t,.03,.34,.2*v,o,{slide:1/.72,st:.14,hold:.15,vib:.02,vr:17});s.hiss(t,.3,.07*v,f*1.5,o,{a:.04,q:5})}},
 {name:'Bass',f(s,m,t,v,o){const f=hz(m-24);s.osc('triangle',f,t,.004,.6,.62*v,o);s.osc('sawtooth',f,t,.004,.35,.17*v,o,{lp:f*6,lpe:f*1.5})}},
 {name:'Drum',f(s,m,t,v,o){const f=hz(m-24);s.osc('sine',f*2.6,t,.001,.34,.75*v,o,{slide:.36,st:.09});s.hiss(t,.05,.2*v,900,o)}},
 {name:'Shaker',f(s,m,t,v,o){s.hiss(t,.085,.4*v,2000+(m-48)*170,o,{q:.8,a:.008})}}];
const play=(i,m,t=0,v=1,to)=>{const c=snd.on();if(!c)return;VOICES[i].f(snd,m,Math.max(t||0,c.currentTime),v,to||snd.fx)};
const sfx=(n,a=0)=>{const c=snd.on();if(!c||!settings.sfx)return;const t=c.currentTime,o=snd.fx;({
 tap(){snd.osc('sine',760,t,.002,.07,.12,o,{slide:.7});snd.hiss(t,.02,.08,3200,o)},
 tick(){snd.hiss(t,.022,.14,4200,o,{q:4})},
 pop(){snd.osc('sine',300+a*60,t,.002,.13,.28,o,{slide:2.4})},
 stamp(){snd.osc('sine',150,t,.001,.13,.5,o,{slide:.45});snd.hiss(t,.05,.18,1300,o)},
 pour(){for(let i=0;i<9;i++)snd.osc('sine',rnd(320,620),t+i*.055,.004,.09,.09,o,{slide:1.7})},
 wipe(){snd.hiss(t,1.1,.18,700,o,{a:.2,slide:3,q:.7})},
 undo(){snd.osc('triangle',660,t,.003,.1,.14,o,{slide:.6})},
 chime(){VOICES[6].f(snd,60+[0,2,4,7,9,12,14,16,19][a%9],t,.8,o)},
 squeak(){snd.osc('sine',900,t,.01,.18,.16,o,{slide:1.9,vib:.03,vr:26})},
 tock(){for(let i=0;i<4;i++)snd.hiss(t+i*.08,.03,.25,i%2?2600:1900,o,{q:9})},
 rustle(){for(let i=0;i<6;i++)snd.hiss(t+i*.035,.05,.12,rnd(2500,6000),o)},
 snap(){snd.hiss(t,.16,.35,2600,o,{slide:.3});snd.osc('sawtooth',320,t,.002,.22,.16,o,{slide:.3,lp:1800})},
 catch(){for(let i=0;i<Math.min(a,8);i++)VOICES[0].f(snd,64+[0,4,7,12,16,19,24,28][i],t+i*.06,.7,o)},
 hit(){snd.osc('square',150,t,.002,.3,.16,o,{slide:.4,lp:900});snd.osc('sine',90,t,.001,.4,.5,o,{slide:.5})},
 hurt(){snd.osc('sawtooth',420,t,.004,.42,.18,o,{slide:.3,lp:1600});snd.hiss(t,.3,.2,800,o,{slide:.4})},
 win(){[60,64,67,72,76,79,84].forEach((m,i)=>VOICES[i%2?6:0].f(snd,m,t+i*.1,.8,o))},
 lose(){[67,63,60,55].forEach((m,i)=>VOICES[7].f(snd,m,t+i*.22,.8,o))},
 fire(){snd.hiss(t,2.2,.22,240,o,{a:.7,slide:2.2,q:.5})}}[n]||(()=>{}))()};

// ---------- toasts, dialogs
let toastT;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)};
const dialog=(title,body,cls='')=>{const d=$('#dlg');d.className=cls;$('#dlgT').textContent=title;$('#dlgB').replaceChildren(...[body].flat());if(!d.open)d.showModal();sfx('tap');return d};
const closeDlg=()=>$('#dlg').open&&$('#dlg').close();
const seg=(items,val,on,label)=>{const w=el('div',{class:'seg',role:'group','aria-label':label||''});items.forEach(([v,t])=>w.append(el('button',{type:'button','aria-pressed':String(v===val),onclick(e){[...w.children].forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget)));sfx('tick');on(v)}},t)));return w};
const slider=(id,label,min,max,step,val,on,fmt=v=>v)=>{const o=el('output',{},String(fmt(val)));const i=el('input',{type:'range',id,min,max,step,value:val,oninput(){o.textContent=fmt(+i.value);on(+i.value)}});return el('label',{class:'sl'},el('span',{},label),i,o)};
const btn=(t,on,cls='',ttl)=>el('button',{type:'button',class:cls,title:ttl||'',onclick:e=>{sfx('tap');on(e)}},t);
const icon=(n,t,on,cls='')=>{const b=el('button',{type:'button',class:'ic '+cls,title:t,'aria-label':t,onclick:on},el('img',{src:'img/'+n+'.webp',alt:'',draggable:false}),el('span',{},t));return b};

// ---------- the library this game sits in, when there is one
const library={here:parent!==self&&new URLSearchParams(location.search).has('library'),tell(m){if(this.here)parent.postMessage(m,location.origin)},back(show){this.tell({type:'library:back',show})},exit(){this.tell({type:'library:exit'})}};
// ---------- modes
const modes={};let mode=null;
const go=async n=>{if(mode===n)return;modes[mode]?.leave?.();mode=n;document.body.dataset.mode=n;$$('[data-view]').forEach(v=>v.hidden=v.dataset.view!==n);$$('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.go===n?'page':'false'));store.set('mode',n);library.back(n==='title'||n==='boot');await modes[n]?.enter?.()};

// ---------- keyboard hand: arrow keys move a cursor over the active canvas, space presses it. Three speeds.
const hand={x:.5,y:.5,down:false,keys:new Set,cv:null,shown:false,speed:()=>[260,560,1100][settings.hand],
 fire(type){const r=this.cv.getBoundingClientRect();this.cv.dispatchEvent(new PointerEvent(type,{clientX:r.left+this.x*r.width,clientY:r.top+this.y*r.height,pointerId:77,pointerType:'keyboard',buttons:this.down?1:0,button:0,pressure:.6,bubbles:true,cancelable:true}))},
 step(dt){if(!this.cv||!this.keys.size)return;const r=this.cv.getBoundingClientRect(),k=this.speed()*dt,h=x=>this.keys.has(x);const dx=(h('ArrowRight')-h('ArrowLeft'))*k,dy=(h('ArrowDown')-h('ArrowUp'))*k;if(dx||dy){this.x=clamp(this.x+dx/r.width,0,1);this.y=clamp(this.y+dy/r.height,0,1);this.fire('pointermove')}}};
addEventListener('keydown',e=>{if(!hand.cv||$('#dlg').open||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&e.target.type!=='range'||e.target.type==='range')return;
 if(e.key.startsWith('Arrow')){hand.keys.add(e.key);e.preventDefault()}else if(e.key===' '&&(!e.isTrusted||document.activeElement===document.body||document.activeElement===hand.cv)){e.preventDefault();if(!hand.down){hand.down=true;hand.fire('pointerdown')}}});
addEventListener('keyup',e=>{hand.keys.delete(e.key);if(e.key===' '&&hand.down){hand.down=false;hand.fire('pointerup')}});
addEventListener('blur',()=>hand.keys.clear());
let lastT=performance.now();const tick=t=>{const dt=Math.min(.05,(t-lastT)/1000);lastT=t;hand.step(dt);modes[mode]?.frame?.(dt,t/1000);requestAnimationFrame(tick)};
const saveFile=async(filename,data)=>{const a=el('a',{href:URL.createObjectURL(data),download:filename});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);toast('Saved '+filename);return true};
