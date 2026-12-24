// Original score and sound effects, all synthesised in the page.
var G = globalThis.G = globalThis.G || {};
{
let A,master,mus,sfx,rev,noiseB,timer=null,cur=null,step=0,next=0;
const N={c:0,d:2,e:4,f:5,g:7,a:9,b:11},hz=m=>440*Math.pow(2,(m-69)/12);
const note=s=>{let m=N[s[0]],i=1;if(s[1]==='#'){m++;i=2}else if(s[1]==='_'){m--;i=2}return m+12*(+s.slice(i)+1)};
const CH={m:[0,3,7],M:[0,4,7],d:[0,3,6],7:[0,4,10]};
const chord=s=>{const q=s.slice(-1),r=s.slice(0,-1);return{r:note(r+'3'),t:CH[q]}};
const lead=s=>{const o=[];let t=0;for(const k of s.trim().split(/[\s|]+/)){const[n,l]=k.split(':');if(n!=='-')o.push({t,m:note(n),l:+l});t+=+l}return{o,len:t}};
const TU={
 title:{st:.21,bar:6,ch:'am am fM eM am dm e7 am fM gM cM am dm am eM am',ld:'a4:2 c5:1 e5:3|d5:2 c5:1 b4:3|a4:2 f4:1 c5:3|b4:5 -:1|e5:2 a5:1 g5:3|f5:2 e5:1 d5:3|e5:2 g#4:1 b4:3|a4:5 -:1|c5:2 f5:1 a5:3|g5:2 f5:1 d5:3|e5:2 c5:1 g4:3|a4:3 c5:3|d5:2 f5:1 a4:3|c5:2 b4:1 a4:3|g#4:3 b4:3|a4:5 -:1',v:'saw',ac:'pluck',dr:'x..o.o',bs:'0..7.7'},
 w0:{st:.172,bar:8,ch:'am am gM fM am gM eM am fM gM cM am dm am e7 am',ld:'a4:1 b4:1 c5:2 a4:1 c5:1 e5:2|d5:1 c5:1 b4:1 c5:1 a4:4|g4:1 a4:1 b4:2 d5:2 g5:2|f5:2 e5:1 d5:1 c5:4|a5:2 e5:1 a5:1 g5:1 e5:1 c5:2|b4:1 d5:1 g5:2 f5:1 d5:1 b4:2|g#4:1 b4:1 e5:2 d5:1 b4:1 g#4:2|a4:3 e4:1 a4:4|c5:1 f5:1 a5:2 g5:1 f5:1 c5:2|b4:1 d5:1 g5:2 f5:1 d5:1 b4:2|e5:2 g5:1 e5:1 c5:2 g4:2|a4:2 c5:2 e5:4|f5:2 d5:1 f5:1 a5:4|e5:2 c5:1 e5:1 a4:4|d5:1 b4:1 g#4:1 b4:1 e5:4|a4:6 -:2',v:'fid',ac:'pluck',dr:'x.o.x.oo',bs:'0.7.0.7.'},
 w1:{st:.176,bar:6,ch:'dm dm cM dm b_M cM am dm gm dm b_M a7 gm dm aM dm',ld:'d5:3 f5:2 e5:1|d5:2 a4:1 f4:3|e4:2 g4:1 c5:3|a4:2 f4:1 d4:3|f5:2 d5:1 b_4:3|e5:2 c5:1 g4:3|c5:2 e5:1 a5:3|f5:3 d5:3|g5:2 b_5:1 a5:1 g5:1 f5:1|e5:2 f5:1 d5:3|d5:2 c5:1 b_4:3|a4:2 c#5:1 e5:3|g5:3 d5:2 e5:1|f5:2 e5:1 d5:3|c#5:2 e5:1 a4:3|d5:5 -:1',v:'reed',ac:'pluck',dr:'x..o.o',bs:'0.07.7'},
 w2:{st:.165,bar:8,ch:'eM c#m aM bM eM g#m aM bM aM eM f#m c#m aM bM eM eM',ld:'e5:2 g#5:1 b5:3 a5:1 g#5:1|e5:2 c#5:2 g#5:4|c#5:1 e5:1 a5:2 g#5:1 e5:1 c#5:2|d#5:3 f#5:1 b4:4|b5:2 g#5:1 e5:1 f#5:2 g#5:2|d#5:2 b4:2 g#4:4|a4:1 c#5:1 e5:2 a5:2 e5:2|f#5:6 -:2|a5:2 e5:1 a5:1 c#6:2 b5:2|g#5:2 e5:1 g#5:1 b5:4|a5:1 g#5:1 f#5:2 c#5:4|e5:2 g#5:2 c#5:4|c#5:1 e5:1 a5:1 g#5:1 f#5:1 e5:1 c#5:2|d#5:2 f#5:2 b5:4|g#5:2 f#5:1 g#5:1 e5:4|-:8',v:'bell',ac:'bell',dr:'x...o.x.',bs:'0...7...'},
 w3:{st:.158,bar:8,ch:'cm cm a_M gM cm b_M a_M g7 fm cm a_M e_M fm cm gM cm',ld:'c5:3 e_5:3 g5:2|f5:2 e_5:1 d5:1 c5:4|e_5:3 c5:3 a_4:2|b4:2 d5:2 g5:4|c6:3 g5:3 e_5:2|d5:3 f5:3 b_5:2|a_5:2 g5:1 f5:1 e_5:2 c5:2|b4:3 d5:1 f5:4|a_5:3 f5:3 c5:2|g5:3 e_5:3 c5:2|e_5:1 f5:1 g5:2 a_5:4|g5:3 b_5:1 e_5:4|f5:1 g5:1 a_5:1 f5:1 c6:4|g5:1 f5:1 e_5:1 d5:1 c5:4|d5:2 b4:2 g4:4|c5:6 -:2',v:'ther',ac:'pluck',dr:'x.xox.xo',bs:'00.0.03.'},
 boss:{st:.132,bar:8,ch:'em fM em fM gM fM dm em em fM em fM am gM f#d bM',ld:'e5:2 e5:1 f5:1 e5:2 b4:2|a5:2 g5:1 f5:1 c5:4|e5:2 g5:1 b5:1 a5:1 g5:1 e5:2|f5:2 c5:1 f5:1 a5:4|b5:2 g5:1 d5:1 g5:4|a5:2 f5:1 c5:1 f5:4|d5:1 f5:1 a5:1 f5:1 d5:2 a4:2|b4:2 e5:2 g5:4|e5:1 e5:1 b5:2 e5:1 e5:1 a5:2|f5:1 f5:1 c6:2 b5:2 a5:2|g5:1 f#5:1 e5:2 b4:4|c5:2 f5:2 a5:4|c6:2 b5:1 a5:1 e5:4|b5:2 a5:1 g5:1 d5:4|c5:2 f#5:2 a5:4|b5:3 d#5:1 f#5:4',v:'saw',ac:'pluck',dr:'x.oxx.oo',bs:'0010.017'},
};
for(const k in TU){const t=TU[k];t.L=lead(t.ld);t.C=t.ch.split(' ').map(chord);t.n=t.C.length*t.bar}
const env=(g,t,a,d,v)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0006,t+a+d)};
const osc=(ty,f,t,d,g,dt=0)=>{const o=A.createOscillator();o.type=ty;o.frequency.value=f;o.detune.value=dt;o.connect(g);o.start(t);o.stop(t+d);return o};
const voice=(v,m,t,d,vol)=>{const g=A.createGain(),f=A.createBiquadFilter();f.type='lowpass';g.connect(f);f.connect(mus);f.connect(rev);const h=hz(m);
 if(v==='pluck'){f.frequency.setValueAtTime(5200,t);f.frequency.exponentialRampToValueAtTime(700,t+.25);env(g,t,.003,.32,vol);osc('sawtooth',h,t,.4,g);osc('square',h*2,t,.4,g,4)}
 else if(v==='bell'){f.frequency.value=9000;env(g,t,.002,Math.max(.7,d*1.6),vol*1.1);const md=A.createGain();md.gain.setValueAtTime(h*2.2,t);md.gain.exponentialRampToValueAtTime(1,t+.5);const c=osc('sine',h,t,d+1.4,g);osc('sine',h*3.01,t,d+1.4,md);md.connect(c.frequency)}
 else{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.03);g.gain.setValueAtTime(vol*.85,t+d*.75);g.gain.linearRampToValueAtTime(0,t+d*.98+.04);const e=d+.08,lf=A.createOscillator(),lg=A.createGain();lf.frequency.value=5.6;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(v==='ther'?28:11,t+.18);lf.connect(lg);lf.start(t);lf.stop(t+e);const os=v==='fid'?[['sawtooth',1,0],['sawtooth',1,7]]:v==='reed'?[['square',1,0],['sine',2,0]]:v==='ther'?[['sine',1,0],['triangle',1,3]]:[['sawtooth',1,-6],['sawtooth',1,6],['square',.5,0]];f.frequency.value=v==='fid'?2600:v==='reed'?1700:v==='ther'?4000:2400;for(const[ty,k,dt]of os){const o=osc(ty,h*k,t,e,g,dt);lg.connect(o.detune);if(v==='ther'){o.frequency.setValueAtTime(h*.94,t);o.frequency.exponentialRampToValueAtTime(h,t+.07)}}}};
const drum=(k,t)=>{const g=A.createGain();g.connect(mus);if(k==='x'){env(g,t,.002,.16,.5);const o=osc('sine',130,t,.2,g);o.frequency.exponentialRampToValueAtTime(44,t+.13)}else{const s=A.createBufferSource(),f=A.createBiquadFilter();s.buffer=noiseB;f.type='highpass';f.frequency.value=k==='o'?2200:6000;s.connect(f);f.connect(g);env(g,t,.001,.07,.13);s.start(t,Math.random());s.stop(t+.1)}};
const sched=()=>{if(!cur||!A)return;const T=TU[cur];while(next<A.currentTime+.18){const s=step%T.n,b=Math.floor(s/T.bar),k=s%T.bar,c=T.C[b],t=next;
  for(const n of T.L.o)if(n.t===s)voice(T.v,n.m,t,n.l*T.st,T.v==='bell'?.2:T.v==='ther'?.17:.09);
  const bs=T.bs[k];if(bs!=='.'){const g=A.createGain();g.connect(mus);env(g,t,.006,T.st*1.9,.3);osc('triangle',hz(c.r-12+(+bs)),t,T.st*2.2,g);osc('sine',hz(c.r-12+(+bs)),t,T.st*2.2,g)}
  if(T.bar===6?k%3:k%2){for(const x of c.t)voice(T.ac,c.r+12+x,t,.2,.032)}else if(Math.floor(step/T.n)%2)voice(T.ac,c.r+24+c.t[(k+b)%3],t,.2,.04);
  const d=T.dr[k];if(d!=='.')drum(d,t);
  next+=T.st;step++}};
G.audio={on:{m:1,s:1},
 init(){if(A){A.resume&&A.resume().catch(()=>{});return}try{A=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  master=A.createDynamicsCompressor();master.threshold.value=-14;master.connect(A.destination);mus=A.createGain();sfx=A.createGain();mus.connect(master);sfx.connect(master);noiseB=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  rev=A.createConvolver();const L=A.sampleRate*1.8,ib=A.createBuffer(2,L,A.sampleRate);for(let c=0;c<2;c++){const q=ib.getChannelData(c);for(let i=0;i<L;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/L,3)}rev.buffer=ib;const rg=A.createGain();rg.gain.value=.22;rev.connect(rg);rg.connect(mus);this.vol();timer=setInterval(sched,40)},
 vol(){if(!A)return;mus.gain.value=this.on.m?.62:0;sfx.gain.value=this.on.s?.8:0},
 play(k){if(cur===k)return;cur=k;step=0;if(A)next=A.currentTime+.12},
 pause(p){if(A)p?A.suspend().catch(()=>{}):A.resume().catch(()=>{})},
 fx(k,v=1){if(!A||!this.on.s||A.state!=='running')return;const t=A.currentTime,g=A.createGain();g.connect(sfx);
  const sw=(ty,a,b,d,vol)=>{env(g,t,.004,d,vol*v);const o=osc(ty,a,t,d+.05,g);o.frequency.exponentialRampToValueAtTime(b,t+d)};
  const nz=(f,f2,d,vol,ty='bandpass',q=1)=>{const s=A.createBufferSource(),fl=A.createBiquadFilter(),h=A.createGain();s.buffer=noiseB;fl.type=ty;fl.Q.value=q;fl.frequency.setValueAtTime(f,t);fl.frequency.exponentialRampToValueAtTime(f2,t+d);s.connect(fl);fl.connect(h);h.connect(sfx);env(h,t,.003,d,vol*v);s.start(t,Math.random());s.stop(t+d+.05)};
  const seq=(ns,d,ty,vol)=>ns.forEach((m,i)=>{const h=A.createGain();h.connect(sfx);h.connect(rev);env(h,t+i*d,.004,d*2.6,vol*v);osc(ty,hz(m),t+i*d,d*3,h)});
  switch(k){case'jump':sw('triangle',210,520,.16,.3);break;case'flap':nz(700,250,.16,.4);break;case'throw':nz(900,2600,.13,.35);sw('square',300,160,.08,.06);break;case'catch':sw('triangle',520,330,.07,.25);break;
  case'spark':seq([84+(v>1?5:0),91],.045,'sine',.14/v);break;case'hit':nz(1500,300,.12,.6);sw('square',240,70,.12,.16);break;case'pop':nz(2400,300,.2,.55);sw('triangle',420,60,.2,.35);break;case'hurt':sw('sawtooth',330,80,.32,.26);nz(500,120,.25,.4);break;
  case'coil':seq([69,76,81,88],.07,'triangle',.2);nz(5000,900,.35,.25,'highpass');break;case'gate':nz(300,120,.6,.6);sw('square',70,110,.5,.12);break;case'spring':sw('triangle',150,900,.24,.4);break;case'zap':nz(7000,700,.6,.5,'highpass');seq([64,71,76,83,88],.05,'sawtooth',.09);break;
  case'arc':nz(6000,1500,.18,.16,'highpass');break;case'slam':nz(260,50,.5,1.2,'lowpass');sw('sine',100,32,.45,.7);break;case'spool':seq([76,79,83,88,91],.07,'triangle',.2);break;case'part':seq([60,67,72,76],.06,'square',.08);break;case'shoot':sw('square',190,70,.16,.16);nz(800,200,.14,.3);break;case'break':nz(1600,200,.3,.6);break;case'warn':seq([57,57],.12,'square',.07);break;
  case'win':seq([69,72,76,81,84,88,93],.1,'triangle',.24);nz(9000,300,1.2,.8,'lowpass');break;case'dead':seq([64,60,57,52],.16,'triangle',.24);break;case'ui':seq([76],.05,'triangle',.12);break}},
};
}
