/* The Unrung Bell. Produced by Jack Orville Rose Jr. */
"use strict";
// ---------- constants and helpers ----------
const T=48, RW=20, RH=11, W=960, HUD=72, H=HUD+RH*T;
const TAU=Math.PI*2, {sin,cos,abs,min,max,floor,hypot,atan2,sign,round,PI}=Math;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const pick=a=>a[floor(Math.random()*a.length)];
const dist=(a,b)=>hypot(a.x-b.x,a.y-b.y);
const DX=[0,-1,0,1], DY=[1,0,-1,0];               // 0 down, 1 left, 2 up, 3 right
const dirOf=(dx,dy)=>abs(dx)>abs(dy)?(dx<0?1:3):(dy<0?2:0);
function seeded(n){let s=n*7919+13;return()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff}}
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return abs(h)};

// ---------- input ----------
// inside the Game library page (opened with ?library) the game offers its own way back
const LIB=/[?&]library\b/.test(location.search)&&parent!==window,libSay=m=>{try{parent.postMessage(m,location.origin)}catch(e){}};
if(LIB)libSay({type:'library:back',show:false});
const toLibrary=()=>{if(G.mode!=='title')save();libSay({type:'library:exit'})};
const KEYS={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',
  Space:'atk',KeyJ:'atk',ShiftLeft:'roll',ShiftRight:'roll',KeyK:'roll',KeyE:'act',KeyL:'act',Enter:'act',
  Digit1:'t1',Digit2:'t2',Digit3:'t3',Digit4:'t4',KeyU:'t1',KeyI:'t2',KeyO:'t3',KeyP:'t4',
  KeyG:'gear',Tab:'gear',KeyM:'map',Escape:'pause',KeyQ:'tonic',KeyF:'look'};
const In={held:{},hit:{},ax:0,ay:0,
  down(a){if(a==='look'||a==='lookback'){nextLook(a==='look'?1:-1);return}if(!this.held[a])this.hit[a]=1;this.held[a]=1},
  up(a){this.held[a]=0},
  clear(){this.hit={}},
  vec(){let x=(this.held.right?1:0)-(this.held.left?1:0),y=(this.held.down?1:0)-(this.held.up?1:0);
    if(!x&&!y){x=this.ax;y=this.ay}
    const l=hypot(x,y);return l<.25?[0,0]:l>1?[x/l,y/l]:[x,y]}};

// ---------- audio ----------
const Snd={ac:null,mus:.6,sfx:.8,song:null,step:0,next:0,mute:false,
  start(){ if(this.ac){if(this.ac.state==='suspended')this.ac.resume();return}
    try{const A=window.AudioContext||window.webkitAudioContext;this.ac=new A()}catch(e){return}
    const a=this.ac;this.master=a.createGain();const c=a.createDynamicsCompressor();this.master.connect(c);c.connect(a.destination);
    this.mg=a.createGain();this.sg=a.createGain();this.mg.connect(this.master);this.sg.connect(this.master);
    // small generated echo so bells ring in a space
    const len=a.sampleRate*1.6,ir=a.createBuffer(2,len,a.sampleRate);
    for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
    this.rev=a.createConvolver();this.rev.buffer=ir;const rg=a.createGain();rg.gain.value=.22;this.rev.connect(rg);rg.connect(this.master);
    this.mg.connect(this.rev);this.sg.connect(this.rev);
    const nb=a.createBuffer(1,a.sampleRate,a.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;this.nb=nb;
    this.vol();this.next=a.currentTime+.1;Tape.init(a)},
  vol(){Tape.vol();if(!this.ac)return;this.mg.gain.value=this.mus*.5;this.sg.gain.value=this.sfx*.7},
  tone(f,t,d,v,type='sine',out,slide){const a=this.ac,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
    if(slide)o.frequency.exponentialRampToValueAtTime(max(20,slide),t+d);
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    o.connect(g);g.connect(out||this.sg);o.start(t);o.stop(t+d+.02)},
  noise(t,d,v,fq=2000,type='bandpass',out){const a=this.ac,s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=this.nb;s.loop=true;
    f.type=type;f.frequency.value=fq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    s.connect(f);f.connect(g);g.connect(out||this.sg);s.start(t,Math.random()*.5);s.stop(t+d+.02)},
  bell(f,t,v=.3,d=2.2,out){this.tone(f,t,d,v,'sine',out);this.tone(f*2.01,t,d*.6,v*.45,'sine',out);this.tone(f*2.76,t,d*.35,v*.3,'sine',out);this.tone(f*5.4,t,.12,v*.2,'sine',out)},
  pluck(f,t,v,out){this.tone(f,t,.42,v,'triangle',out);this.tone(f*2,t,.18,v*.3,'square',out)},
  fx(n,p=1){ if(!this.ac||G.headless)return;const t=this.ac.currentTime,s=this;
    ({swing(){s.noise(t,.12,.25,1800*p)},hit(){s.noise(t,.09,.5,900);s.tone(180,t,.1,.4,'square',0,70)},
      clang(){s.bell(900*p,t,.16,.35);s.noise(t,.05,.3,4000)},hurt(){s.tone(300,t,.22,.4,'sawtooth',0,90)},
      die(){s.noise(t,.25,.4,600);s.tone(420,t,.28,.25,'triangle',0,60)},coin(){s.bell(1320*p,t,.12,.25);s.bell(1760*p,t+.06,.12,.3)},
      heart(){s.bell(660,t,.18,.4);s.bell(990,t+.08,.18,.5)},key(){s.bell(880,t,.2,.4);s.bell(1175,t+.1,.2,.7)},
      door(){s.noise(t,.35,.4,300,'lowpass');s.tone(90,t,.3,.4,'triangle',0,50)},
      chest(){s.noise(t,.2,.25,500);[0,4,7,12].forEach((n,i)=>s.bell(440*2**(n/12),t+.1+i*.1,.2,.8))},
      tool(){[0,3,7,10,14,12].forEach((n,i)=>s.bell(294*2**(n/12),t+i*.13,.28,1.6))},
      solve(){[7,12,16].forEach((n,i)=>s.bell(392*2**(n/12),t+i*.09,.2,.8))},
      bad(){s.tone(140,t,.3,.35,'sawtooth',0,100)},bell(){s.bell(740,t,.4,1.4);s.bell(1108,t+.02,.18,1)},
      pot(){s.noise(t,.7,.9,240,'lowpass');s.tone(110,t,.5,.8,'sine',0,30)},fuse(){s.noise(t,.05,.12,5000)},
      bow(){s.tone(500,t,.12,.3,'triangle',0,180);s.noise(t,.05,.2,3000)},frost(){[0,5,9].forEach((n,i)=>s.tone(1400+n*160,t+i*.03,.22,.12,'sine'))},
      ember(){s.noise(t,.35,.4,700);s.tone(220,t,.3,.2,'sawtooth',0,90)},mallet(){s.tone(120,t,.18,.9,'sine',0,45);s.noise(t,.08,.5,500)},
      hook(){for(let i=0;i<4;i++)s.noise(t+i*.04,.03,.25,2600)},roll(){s.noise(t,.18,.2,500)},fall(){s.tone(600,t,.6,.3,'sine',0,80)},
      splash(){s.noise(t,.3,.35,1100)},talk(){s.tone(300*p,t,.045,.1,'triangle')},ui(){s.bell(700*p,t,.1,.18)},
      step(){s.noise(t,.04,.05,400)},boom(){s.noise(t,1.2,.9,160,'lowpass');s.tone(60,t,1.1,.9,'sine',0,24)},
      shock(){s.noise(t,.5,.5,3000);s.tone(80,t,.4,.4,'sawtooth',0,40)},pipe(){[0,3,7,5,10].forEach((n,i)=>s.tone(587*2**(n/12),t+i*.16,.3,.22,'triangle'))},
      roar(){s.tone(95,t,.9,.5,'sawtooth',0,42);s.noise(t,.8,.35,300)}}[n]||(()=>{}))()},
  note(i,v=.45){if(!this.ac||G.headless)return;this.bell(NOTES[i],this.ac.currentTime,v,2.8)},
  play(name,rec,queue){Tape.ask(rec===undefined?{title:'title',end:'end/ending'}[name]||'':rec,queue);if(this.song===name)return;this.song=name;this.step=0;if(this.ac)this.next=max(this.next,this.ac.currentTime+.08)},
  tick(){ const a=this.ac;if(!a||!this.song||this.mute)return;Tape.tick();if(Tape.hold())return;const s=SONGS[this.song];if(!s)return;
    if(this.next<a.currentTime-.3)this.next=a.currentTime+.05;
    while(this.next<a.currentTime+.18){this.seq(s,this.step,this.next);this.next+=60/s.bpm/4;this.step++}},
  seq(s,n,t){const o=this.mg,bar=floor(n/16),st=n%16,ch=s.prog[bar%s.prog.length],f=(d,oc=0)=>{const sc=s.sc||DOR,l=sc.length,i=((d%l)+l)%l;return s.root*2**((sc[i]+12*floor(d/l))/12+oc)};
    const lead=s.lead&&s.lead[floor(bar/2)%s.lead.length];
    if(lead&&(n%32)%2===0){const c=lead[(n%32)/2];if(c!=='.'&&c!==undefined){const d=parseInt(c,36)-3;s.bell?this.bell(f(d,1),t,.17*(s.lv||1),1.5,o):this.pluck(f(d,1),t,.2*(s.lv||1),o)}}
    if(s.arp){const p=s.arp[st%s.arp.length];if(p!=='.')this.pluck(f(ch+[0,2,4,7,9][+p],0),t,.085*(s.av||1),o)}
    if(s.bass){const p=s.bass[st];if(p!=='.')this.tone(f(ch+(p==='5'?4:p==='8'?7:0),-1),t,.32,.3,'triangle',o)}
    if(s.pad&&st===0)[0,2,4].forEach(k=>{this.tone(f(ch+k,0),t,60/s.bpm*4.2,.045*s.pad,'sawtooth',this.lp||(this.lp=this.mkLP()))});
    if(s.drum){const p=s.drum[st];if(p==='k')this.tone(130,t,.16,.5,'sine',o,38);if(p==='s')this.noise(t,.1,.18,1700,'bandpass',o);if(p==='h')this.noise(t,.03,.07,7000,'highpass',o)}
    if(s.hush){ // the Hush: the melody is only as long as the notes you have won back
      const got=G.S?G.S.notes:0,k=n%64;if(k%4===0){const i=[0,2,1,3,4,6,5,3,0,4,2,5,6,3,1,0][k/4];if(i<got)this.bell(NOTES[i],t,.15,2.4,o)}}},
  mkLP(){const f=this.ac.createBiquadFilter();f.type='lowpass';f.frequency.value=620;f.connect(this.mg);return f}};
const NOTES=[0,2,3,5,7,9,10,12].map(n=>293.66*2**(n/12)), NN=['D','E','F','G','A','B','C','D'];
const DOR=[0,2,3,5,7,9,10], AEO=[0,2,3,5,7,8,10], PHR=[0,1,3,5,7,8,10], LYD=[0,2,4,6,7,9,11], MAJ=[0,2,4,5,7,9,11];
// lead digits: scale degree + 3, in base 36. '.' rests.
const SONGS={
 title:{bpm:72,root:146.8,prog:[0,5,3,4],bell:1,lead:['3...7...a.9.7...','8...5...7.......','3...7...a.b.c...','a.......7.......'],arp:'0.1.2.1.',pad:1.2,av:.8},
 storm:{bpm:96,root:146.8,sc:AEO,prog:[0,0,5,4],arp:'0.2.1.2.',bass:'0...0...0...5...',pad:1,drum:'k.......k.k.....',lead:['7...6.5.3.......','5...4.3.2.......']},
 vale:{bpm:112,root:146.8,prog:[0,3,6,4,0,3,5,4],lead:['3.5.7.8.a...8.7.','6...9.8.7.......','3.5.7.8.a.c.b.a.','8.7.5.4.3.......'],arp:'0.2.1.2.',bass:'0.....0.5.....8.',drum:'k..hs..hk.khs..h',pad:.6},
 town:{bpm:100,root:174.6,sc:MAJ,prog:[0,3,4,0,5,3,4,4],lead:['5.7.8.7.5...3...','6.8.9.8.7.......','5.7.a.9.8...6...','7.6.4.5.3.......'],arp:'0.1.2.1.',bass:'0...5...0...5...',drum:'k..h..s.k..h..s.'},
 dunA:{bpm:92,root:130.8,sc:AEO,prog:[0,0,5,6],lead:['3...6...5.......','............7.6.','3...6...8.......','................'],arp:'0..2..1.0..2.1..',bass:'0.......0.....5.',pad:1,drum:'k.........h.....'},
 dunB:{bpm:104,root:123.5,sc:PHR,prog:[0,1,0,6],lead:['3.4.3...7.......','6.5.4...3.......'],arp:'0.1.2.1.0.2.1.2.',bass:'0..0..0.0..0..5.',pad:.9,drum:'k..h..k.s..h....'},
 hush:{bpm:80,root:146.8,prog:[0,0,3,0,5,5,4,4],arp:'0.......2.......',pad:1.3,hush:1,bass:'0...............',av:.7},
 boss:{bpm:152,root:146.8,sc:PHR,prog:[0,0,1,0,5,5,4,4],lead:['3.3.a.3.9.3.8.7.','3.3.a.3.b.a.9.8.'],bass:'0.00.00.0.00.5.8',arp:'2.1.0.1.',drum:'k.hsk.hsk.hsk.ss',pad:.6,lv:.8},
 final:{bpm:160,root:146.8,prog:[0,5,3,4,0,5,6,6],lead:['3.4.5.6.7.8.9.a.','a.7.5.3.8...7...','3.4.5.6.7.8.9.a.','c.b.a.9.a.......'],bass:'0.00.00.0.00.5.8',arp:'0.2.1.2.',drum:'k.hsk.hskkhsk.ss',pad:.9,bell:1},
 end:{bpm:84,root:146.8,prog:[0,3,5,4,0,3,6,0],bell:1,lead:['3...4...5...6...','7...8...9...a...','7...8...a...c...','a...............'],arp:'0.1.2.3.2.1.',bass:'0.......5.......',pad:1.4},
 quiet:{bpm:60,root:98,prog:[0],pad:.8}
};

// art styles, in the order R1 or F goes through them (see 7e_looks.js)
let look=0;const LOOKS=[{n:'Sharp hand-drawn',art:()=>ART_HAND},{n:'Pixel hand-drawn',art:()=>ART_HAND,big:1},{n:'Classic pixel',art:()=>ART_CLEAN,big:1,straight:1},{n:'Smooth picture book',art:()=>ART_FIRST,plain:1}];
