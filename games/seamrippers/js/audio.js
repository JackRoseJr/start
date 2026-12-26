// All sound is synthesised here: five original tracks and every effect.
const N=m=>440*Math.pow(2,(m-69)/12);
const TRACKS=[
 {n:'Loose thread',bpm:178,root:40,ch:[0,0,5,5,8,8,3,7],ld:[0,3,7,10,12,10,7,3, 5,8,12,8,7,5,3,2],dr:'punk',lead:'square'},
 {n:'Past bedtime',bpm:104,root:38,ch:[0,3,5,3,0,3,7,5],ld:[12,-1,10,-1,7,-1,10,7,5,-1,7,-1,3,-1,0,-1],dr:'funk',lead:'tri'},
 {n:'Button mash',bpm:166,root:43,ch:[0,7,9,5,0,7,5,7],ld:[7,7,9,7,12,-1,11,9,7,-1,4,5,7,-1,2,-1],dr:'ska',lead:'square'},
 {n:'Lint trap',bpm:92,root:36,ch:[0,0,1,0,0,0,6,5],ld:[0,-1,-1,1,0,-1,6,-1,5,-1,-1,1,0,-1,-1,-1],dr:'hop',lead:'saw'},
 {n:'Seam to seam',bpm:188,root:45,ch:[0,8,3,10,0,8,5,7],ld:[12,15,14,12,10,-1,7,-1,8,10,12,-1,15,14,10,-1],dr:'punk',lead:'tri'},
 {n:'Not on this carousel',bpm:172,root:42,ch:[0,5,3,7,0,5,10,7],ld:[7,10,12,-1,10,7,5,-1,3,5,7,-1,10,-1,5,3],dr:'punk',lead:'square',g:2},
 {n:'Left luggage',bpm:98,root:41,ch:[0,0,3,5,0,0,7,3],ld:[0,3,-1,7,-1,10,7,-1,12,-1,10,7,-1,5,3,-1],dr:'funk',lead:'tri',g:2},
 {n:'Mind the gap',bpm:88,root:39,ch:[0,3,0,1,0,3,6,1],ld:[12,-1,-1,10,-1,7,-1,-1,8,-1,7,-1,3,-1,-1,1],dr:'hop',lead:'saw',g:2},
 {n:'Last stop, home',bpm:160,root:43,ch:[0,9,5,7,0,4,5,7],ld:[4,7,12,11,9,-1,7,-1,5,9,12,14,16,-1,12,-1],dr:'ska',lead:'square',g:2},
 {n:'Forty winks',bpm:84,root:41,ch:[0,7,5,3,0,7,8,10],ld:[12,-1,-1,14,15,-1,12,-1,10,-1,-1,7,8,-1,7,-1],dr:'hop',lead:'tri',g:3},
 {n:'Sheep number nine',bpm:180,root:44,ch:[0,3,8,10,0,3,5,7],ld:[0,3,7,12,10,12,15,-1,14,12,10,7,8,-1,7,-1],dr:'punk',lead:'tri',g:3},
 {n:'Tick, tock, repeat',bpm:112,root:40,ch:[0,0,5,0,3,3,7,5],ld:[7,-1,7,10,-1,7,12,-1,10,-1,10,7,-1,5,3,-1],dr:'funk',lead:'square',g:3},
 {n:'Five more minutes',bpm:164,root:45,ch:[0,5,9,7,0,5,2,7],ld:[4,-1,7,9,12,-1,11,9,7,-1,4,-1,2,4,0,-1],dr:'ska',lead:'tri',g:3},
 {n:'Pegged out',bpm:176,root:43,ch:[0,5,8,3,0,5,10,8],ld:[12,10,7,-1,5,7,10,-1,12,15,14,12,10,-1,7,-1],dr:'punk',lead:'square',g:4},
 {n:'Drip dry',bpm:94,root:40,ch:[0,0,3,1,0,0,7,6],ld:[0,-1,3,-1,7,-1,-1,6,5,-1,3,-1,0,-1,-1,1],dr:'hop',lead:'tri',g:4},
 {n:'Puddle hop',bpm:108,root:42,ch:[0,3,5,3,8,7,5,3],ld:[7,-1,10,12,-1,10,7,-1,3,-1,5,7,-1,5,3,-1],dr:'funk',lead:'square',g:4},
 {n:'Warm from the cupboard',bpm:168,root:45,ch:[0,7,9,5,0,7,5,0],ld:[7,9,12,-1,14,12,9,-1,5,7,9,12,11,-1,7,-1],dr:'ska',lead:'tri',g:4},
 {n:'First chair',bpm:174,root:41,ch:[0,4,5,7,0,9,5,7],ld:[7,9,12,14,16,14,12,9,7,-1,9,12,11,9,7,-1],dr:'punk',lead:'square',g:5},
 {n:'Wool socks',bpm:102,root:40,ch:[0,5,3,5,0,5,10,7],ld:[7,-1,10,12,-1,15,12,-1,10,-1,7,5,-1,3,5,-1],dr:'funk',lead:'tri',g:5},
 {n:'Cocoa break',bpm:90,root:43,ch:[0,9,5,7,2,7,0,0],ld:[4,-1,-1,7,9,-1,7,-1,12,-1,-1,11,9,-1,7,-1],dr:'hop',lead:'tri',g:5},
 {n:'Powder day',bpm:182,root:38,ch:[0,3,8,10,0,3,10,5],ld:[12,10,12,15,-1,14,12,10,7,-1,8,10,12,-1,10,7],dr:'punk',lead:'tri',g:5},
 {n:'Eight abreast',bpm:168,root:40,ch:[0,7,9,5,0,7,5,7],ld:[12,-1,12,14,16,-1,14,12,9,7,9,12,-1,7,9,-1],dr:'punk',lead:'square',g:6},
 {n:'Cold paws',bpm:112,root:38,ch:[0,3,5,0,8,5,3,7],ld:[0,3,7,-1,10,7,-1,5,3,-1,5,7,-1,3,0,-1],dr:'funk',lead:'square',g:6},
 {n:'Timber stack',bpm:156,root:42,ch:[0,5,0,7,9,5,7,7],ld:[7,-1,9,11,12,-1,11,9,7,4,-1,7,9,-1,7,-1],dr:'punk',lead:'tri',g:6},
 {n:'Tin cup',bpm:96,root:45,ch:[0,8,3,10,0,8,5,7],ld:[7,-1,3,-1,8,7,-1,3,10,-1,8,7,-1,5,3,-1],dr:'hop',lead:'tri',g:6},
 {n:'Top of the hour',bpm:176,root:43,ch:[0,5,9,7,0,5,2,7],ld:[7,9,-1,12,14,12,-1,9,7,-1,5,7,9,-1,12,-1],dr:'punk',lead:'square',g:7},
 {n:'Between the flags',bpm:138,root:39,ch:[0,3,5,3,0,8,5,7],ld:[12,-1,10,7,-1,5,7,-1,12,-1,15,12,-1,10,7,-1],dr:'funk',lead:'tri',g:7},
 {n:'Kettle steam',bpm:104,root:36,ch:[0,8,5,7,0,3,8,7],ld:[0,-1,3,7,-1,8,7,-1,3,-1,0,-1,5,3,-1,-1],dr:'hop',lead:'square',g:7},
 {n:'Five peaks',bpm:186,root:41,ch:[0,7,9,4,5,0,5,7],ld:[12,11,9,7,-1,9,11,12,-1,14,12,11,9,-1,7,-1],dr:'punk',lead:'tri',g:7},
 {n:'Loose wheels',bpm:178,root:40,ch:[0,5,7,5,0,9,7,5],ld:[7,-1,9,12,-1,12,9,7,-1,4,7,-1,9,7,4,-1],dr:'punk',lead:'square',g:8},
 {n:'Harbour hill',bpm:148,root:45,ch:[0,4,9,5,0,4,5,7],ld:[12,11,-1,9,7,-1,4,7,9,-1,12,-1,14,12,-1,9],dr:'ska',lead:'square',g:8},
 {n:'Mind the gap',bpm:118,root:36,ch:[0,3,10,8,0,3,5,7],ld:[0,-1,3,5,-1,7,-1,10,-1,7,5,-1,3,-1,0,-1],dr:'funk',lead:'square',g:8},
 {n:'Tin whistle',bpm:170,root:43,ch:[0,7,5,7,0,9,5,7],ld:[7,9,11,12,14,-1,12,11,9,7,-1,9,11,-1,7,-1],dr:'punk',lead:'tri',g:8}];
export const trackNames=TRACKS.map(t=>t.n);
export const tracksOf=g=>TRACKS.map((t,i)=>i).filter(i=>(TRACKS[i].g||1)===g);
export class Sound{
  constructor(){ this.on=false; this.vm=.55; this.vs=.8; this.tr=0; this.loops={}; }
  start(){ if(this.on)return; try{ const C=window.AudioContext||window.webkitAudioContext; this.c=new C(); }catch(e){return;} const c=this.c; this.on=true; this.out=c.createDynamicsCompressor(); this.out.threshold.value=-14; this.out.connect(c.destination); this.m=c.createGain(); this.s=c.createGain(); this.m.connect(this.out); this.s.connect(this.out); this.vol(); const L=c.sampleRate*2; this.nb=c.createBuffer(1,L,c.sampleRate); const d=this.nb.getChannelData(0); for(let i=0;i<L;i++)d[i]=Math.random()*2-1;
    const ir=c.createBuffer(2,c.sampleRate*1.4,c.sampleRate); for(let k=0;k<2;k++){const q=ir.getChannelData(k);for(let i=0;i<q.length;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/q.length,3.2);} this.rv=c.createConvolver(); this.rv.buffer=ir; const rg=c.createGain(); rg.gain.value=.22; this.rv.connect(rg); rg.connect(this.s);
    const cv=new Float32Array(1024); for(let i=0;i<1024;i++){const x=i/512-1;cv[i]=Math.tanh(x*9)*.8;} this.dist=c.createWaveShaper(); this.dist.curve=cv; const lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=3300; const pk=c.createBiquadFilter(); pk.type='peaking'; pk.frequency.value=900; pk.gain.value=5; this.gg=c.createGain(); this.gg.gain.value=.115; this.dist.connect(pk); pk.connect(lp); lp.connect(this.gg); this.gg.connect(this.m); this.next=c.currentTime+.1; this.step=0; this.tm=setInterval(()=>this.tick(),60);
    this.loop('roll','bandpass',420,.8); this.loop('grind','bandpass',2600,3.2); this.loop('wind','lowpass',500,.4); this.loop('rain','highpass',2400,.3); this.loop('skid','bandpass',1300,1.1); }
  // phones suspend sound until a touch, and again after a call
  wake(){ this.start(); if(this.on&&this.c.state!=='running'&&!document.hidden)this.c.resume?.().catch(()=>{}); }
  sleep(){ if(this.on&&this.c.state==='running')this.c.suspend?.().catch(()=>{}); }
  vol(){ if(!this.on)return; this.m.gain.value=this.vm*.6; this.s.gain.value=this.vs*.9; }
  loop(n,t,f,q){ const c=this.c,s=c.createBufferSource(); s.buffer=this.nb; s.loop=true; const b=c.createBiquadFilter(); b.type=t; b.frequency.value=f; b.Q.value=q; const g=c.createGain(); g.gain.value=0; s.connect(b); b.connect(g); g.connect(this.s); s.start(0,Math.random()); this.loops[n]={g,b,s}; }
  set(n,g,f,r){ const l=this.loops[n]; if(!l)return; const t=this.c.currentTime; l.g.gain.setTargetAtTime(g,t,.04); if(f)l.b.frequency.setTargetAtTime(f,t,.05); if(r)l.s.playbackRate.setTargetAtTime(r,t,.05); }
  hush(){ for(const k in this.loops)this.set(k,0); }
  tone(f,t,d,v,type='sine',f2,dst,at=.004){ if(!this.on)return; const c=this.c,o=c.createOscillator(),g=c.createGain(); o.type=type; o.frequency.setValueAtTime(f,t); if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+at); g.gain.exponentialRampToValueAtTime(.0008,t+d); o.connect(g); g.connect(dst||this.s); o.start(t); o.stop(t+d+.05); return g; }
  nz(t,d,v,type,f,q=1,dst){ if(!this.on)return; const c=this.c,s=c.createBufferSource(); s.buffer=this.nb; const b=c.createBiquadFilter(); b.type=type; b.frequency.value=f; b.Q.value=q; const g=c.createGain(); g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0008,t+d); s.connect(b); b.connect(g); g.connect(dst||this.s); s.start(t,Math.random()*1.5,d+.05); return g; }
  tick(){ if(!this.on||this.c.state!=='running'){ if(this.on)this.next=this.c.currentTime+.1; return; } const T=TRACKS[this.tr]; const sp=60/T.bpm/4; if(this.next<this.c.currentTime-.3)this.next=this.c.currentTime+.05; while(this.next<this.c.currentTime+.18){ if(this.vm>0)this.beat(T,this.step,this.next,sp); this.step++; this.next+=sp; if(this.step>=16*48){this.step=0;this.tr=this.after();this.onTrack&&this.onTrack(this.tr);break;} } }
  after(){ const l=tracksOf(this.game||1); return l[(l.indexOf(this.tr)+1)%l.length]; }
  play(g){ this.game=g; if((TRACKS[this.tr].g||1)!==g){this.tr=tracksOf(g)[0];this.step=0;} }
  skip(){ this.tr=this.after(); this.step=0; this.onTrack&&this.onTrack(this.tr); }
  beat(T,s,t,sp){ const m=this.m,b=s%16,bar=Math.floor(s/16),cd=T.ch[bar%8],r=T.root+cd; const sec=Math.floor(bar/8)%6; const quiet=sec===0||sec===3; const k=v=>{this.tone(150,t,.16,v,'sine',42,m);this.nz(t,.02,v*.3,'highpass',2500,1,m);},sn=v=>{this.nz(t,.15,v,'bandpass',1900,.6,m);this.tone(210,t,.09,v*.6,'triangle',130,m);},hh=(v,d=.04)=>this.nz(t,d,v,'highpass',7800,1,m);
    const bass=(n,d)=>{const c=this.c,o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=N(n);f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(240,t+d);g.gain.setValueAtTime(.34,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(f);f.connect(g);g.connect(m);o.start(t);o.stop(t+d+.03);};
    const gt=(n,d,v=.3)=>{for(const i of [0,7,12]){const c=this.c,o=c.createOscillator(),g=c.createGain();o.type='sawtooth';o.frequency.value=N(n+i);o.detune.value=(i-6)*1.2;g.gain.setValueAtTime(v*.33,t);g.gain.setTargetAtTime(0,t+d*.8,.02);o.connect(g);g.connect(this.dist);o.start(t);o.stop(t+d+.15);}};
    if(T.dr==='punk'){ if(b%8===0||b===10)k(.7); if(b%8===4)sn(.36); if(b%2===0)hh(.09); if(b%2===0)bass(r,sp*1.8); if(!quiet&&b%2===0)gt(r+12,sp*(b%4===0?1.7:1.3)); if(quiet&&b===0)gt(r+12,sp*7,.2); if(bar%8===7&&b>=12)sn(.3); }
    if(T.dr==='funk'){ if([0,3,8,11].includes(b))k(.7); if(b===4||b===12)sn(.4); if(b===7||b===15)sn(.09); hh(b%4===2?.12:.05); if([0,3,6,8,11,14].includes(b))bass(r+(b===6||b===14?12:b===11?7:0),sp*1.4); if(!quiet&&[2,5,10,13].includes(b))gt(r+24,sp*.6,.16); }
    if(T.dr==='ska'){ if(b%8===0)k(.7); if(b%8===4)sn(.36); hh(b%4===2?.12:.04); if(b%4===0)bass(r+[0,4,7,4][b/4],sp*3); if(b%4===2)gt(r+24,sp*.8,quiet?.14:.24); }
    if(T.dr==='hop'){ if([0,6,10].includes(b))k(.85); if(b===4||b===12)sn(.42); if(b%2===0)hh(.09); if(b===14)hh(.12,.14); if([0,6,8,11].includes(b))bass(r-(b===11?-3:0),sp*2.4); if(!quiet&&b===0)gt(r+12,sp*5,.24); }
    if(sec>=2&&b%2===0){ const q=T.ld[(b/2+(bar%2)*8)%16]; if(q>=0)this.tone(N(T.root+24+q+(cd===1||cd===6?0:0)),t,sp*2.4,T.lead==='tri'?.13:.05,T.lead==='tri'?'triangle':T.lead==='saw'?'sawtooth':'square',null,m); } }
  // effects
  now(){ return this.on?this.c.currentTime:0; }
  fx(k,a=1,b=0){ if(!this.on)return; const t=this.now(); const S=this.s,R=this.rv;
    if(k==='ollie'){this.nz(t,.05,.55,'bandpass',1500,.8);this.tone(310,t,.07,.3,'triangle',150);}
    if(k==='land'){const v=Math.min(1,.2+a*.05);this.nz(t,.09,v*.8,'lowpass',900,.6);this.tone(120,t,.12,v*.6,'sine',58);this.nz(t+.012,.05,v*.3,'bandpass',2600,1);}
    if(k==='flip'){this.nz(t,.12,.2,'bandpass',3200,1.4);}
    if(k==='grab')this.nz(t,.07,.22,'lowpass',1100,.7);
    if(k==='grind'){this.nz(t,.14,.5,'bandpass',2900,3);this.tone(a==='wood'?230:1150,t,.12,.16,'square',a==='wood'?170:980);}
    if(k==='bump')this.tone(95,t,.13,.4,'sine',50);
    if(k==='clang'){for(const [f,g] of [[410,.12],[668,.09],[1130,.06],[1790,.035]])this.tone(f*(.97+Math.random()*.06),t,.55,g*(.5+a*.6),'triangle',f*.985);this.nz(t,.05,.2+.2*a,'bandpass',2600,2);}
    if(k==='thud'){this.nz(t,.14,.18+.3*a,'lowpass',420,.6);this.tone(88,t,.1,.22*a,'sine',46);}
    if(k==='snowland'){const v=Math.min(1,.15+a*.05);this.nz(t,.22,v*.55,'lowpass',620,.5);this.nz(t+.01,.3,v*.22,'bandpass',2100,.5);this.tone(86,t,.13,v*.4,'sine',44);}
    if(k==='puff'){this.nz(t,.55,.42,'bandpass',620,.5);this.nz(t+.03,.4,.2,'highpass',2200,.5);this.tone(150,t,.32,.16,'triangle',430);}
    if(k==='snowpop'){this.nz(t,.12,.34,'bandpass',900,.6);this.nz(t+.02,.18,.14,'highpass',2600,.5);}
    if(k==='go'){this.tone(880,t,.5,.3,'square');this.tone(1318,t,.5,.16,'square');}
    if(k==='clack'){for(const [q,v] of b?[[0,1],[b,.8]]:[[0,1]]){this.nz(t+q,.02,a*.7*v,'bandpass',1900,1.1);this.tone(185,t+q,.035,a*.4*v,'triangle',92);}}
    if(k==='slide'){this.nz(t,.16,.2,'bandpass',1700,.9);}
    if(k==='knock'){const w=b||'wood',v=.08+a*.3; if(w==='wood'){this.tone(300+Math.random()*160,t,.05,v,'triangle',190);this.nz(t,.03,v*.7,'bandpass',1500,1);} else if(w==='tin'){const f=1050+Math.random()*500;this.tone(f,t,.13,v*.35,'square',f*.97);this.tone(f*1.72,t,.09,v*.25,'sine');this.nz(t,.03,v*.4,'highpass',3000);} else if(w==='card')this.nz(t,.07,v*1.1,'lowpass',800,.8); else if(w==='soft')this.nz(t,.09,v*.8,'lowpass',380,.7); else if(w==='plastic'){this.tone(400+Math.random()*120,t,.06,v*.6,'triangle',260);this.nz(t,.05,v*.6,'bandpass',900,1);} else if(w==='pop'){this.tone(210,t,.12,v,'sine',130);this.nz(t,.03,v*.3,'lowpass',900);} else if(w==='glass'){this.tone(2500+Math.random()*700,t,.09,v*.5,'sine');this.tone(3900,t,.05,v*.2,'sine');} else if(w==='pot'){this.tone(700+Math.random()*180,t,.1,v*.7,'triangle',620);this.nz(t,.03,v*.5,'bandpass',2200);} else if(w==='squeak'){this.tone(820,t,.09,v*.5,'square',1350);this.tone(1200,t+.1,.1,v*.35,'square',760);} }
    if(k==='bail'){ // rubber squeaker, then a soft thump
      for(let i=0;i<2;i++){const q=t+i*.13,c=this.c,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(900+Math.random()*250,q);o.frequency.linearRampToValueAtTime(1750-i*300,q+.05);o.frequency.exponentialRampToValueAtTime(700,q+.15);g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(.24,q+.015);g.gain.exponentialRampToValueAtTime(.001,q+.16);o.connect(g);g.connect(S);g.connect(R);o.start(q);o.stop(q+.2);} this.nz(t,.22,.5,'lowpass',500,.5); }
    if(k==='button'){[84,91,96].forEach((n,i)=>{const g=this.tone(N(n),t+i*.06,.45,.16,'triangle');g.connect(R);});}
    if(k==='task'){[72,79,84,88].forEach((n,i)=>{const g=this.tone(N(n),t+i*.05,.5,.13,'triangle');g.connect(R);});}
    if(k==='goal'){[67,71,74,79,83,86].forEach((n,i)=>{const g=this.tone(N(n),t+i*.075,.7,.12,'square');g.connect(R);});}
    if(k==='special'){this.tone(180,t,.7,.16,'sawtooth',1500);this.nz(t,.7,.12,'bandpass',3000,1);}
    if(k==='bank'){const n=Math.min(12,a);for(let i=0;i<Math.min(4,1+n/3|0);i++)this.tone(N(76+i*4),t+i*.045,.18,.08,'triangle');}
    if(k==='lost')this.tone(260,t,.35,.12,'sawtooth',90);
    if(k==='bumper'){this.tone(880,t,.16,.2,'square',1760);this.tone(1320,t+.05,.2,.14,'triangle',660);this.nz(t,.06,.4,'bandpass',2400,2);}
    if(k==='bounce'){this.tone(150,t,.26,.4,'sine',430);this.tone(300,t+.02,.2,.16,'triangle',860);this.nz(t,.05,.25,'lowpass',700,.6);}
    if(k==='updraft')this.nz(t,.7,.26,'bandpass',900,.8); if(k==='glide'){this.nz(t,.35,.3,'bandpass',1500,.7);this.nz(t+.05,.12,.25,'lowpass',500,.6);}
    if(k==='revert'){this.nz(t,.16,.4,'bandpass',2100,1.6);this.tone(420,t,.1,.14,'square',260);}
    if(k==='thunder'){this.nz(t,2.6,.62,'lowpass',150,.5);this.nz(t+.05,.5,.4,'lowpass',420,.6);this.nz(t+.4,1.9,.34,'lowpass',95,.5);this.tone(52,t,1.8,.28,'sine',30);}
    if(k==='transfer'){this.nz(t,.3,.24,'bandpass',1200,.8);this.tone(300,t,.24,.16,'triangle',720);} if(k==='plant'){this.nz(t,.07,.5,'lowpass',1000,.7);this.tone(170,t,.12,.4,'sine',90);this.tone(420,t+.05,.12,.14,'triangle',760);}
    if(k==='rope'){this.nz(t,.22,.32,'bandpass',760,1.3);this.tone(140,t,.12,.2,'triangle',95);} if(k==='rank'){[60,67,72,76,79,84].forEach((n,i)=>{const g=this.tone(N(n),t+i*.09,.9,.13,'triangle');g.connect(R);});} if(k==='shutter'){this.nz(t,.03,.5,'highpass',3000,.8);this.nz(t+.09,.04,.4,'bandpass',2200,1);}
    if(k==='letter'){[79,83,86].forEach((n,i)=>{const g=this.tone(N(n),t+i*.05,.4,.14,'square');g.connect(R);});}
    if(k==='star'){[76,83,88,95].forEach((n,i)=>{const g=this.tone(N(n),t+i*.055,.6,.13,'triangle');g.connect(R);});}
    if(k==='dream'){[60,64,67,71,74,78,81,86].forEach((n,i)=>{const g=this.tone(N(n+12),t+i*.09,1.4,.10,'sine');g.connect(R);});this.nz(t,1.2,.14,'bandpass',2600,.6);this.tone(90,t,1.1,.2,'sine',260);}
    if(k==='coin'){this.tone(N(88),t,.09,.14,'triangle');const g=this.tone(N(95),t+.07,.32,.14,'triangle');g.connect(R);}
    if(k==='ui')this.tone(620,t,.05,.1,'triangle'); if(k==='ok'){this.tone(520,t,.07,.12,'triangle');this.tone(780,t+.05,.1,.12,'triangle');} if(k==='no')this.tone(180,t,.12,.14,'square',150);
    if(k==='tick')this.tone(1500,t,.03,.14,'square'); if(k==='end'){[60,55,48].forEach((n,i)=>this.tone(N(n),t+i*.16,.5,.2,'triangle'));}
    if(k==='splash'){this.nz(t,.4,.45,'bandpass',1400,.6);this.nz(t+.05,.3,.25,'highpass',3500,.6);} if(k==='tumble')for(let i=0;i<7;i++){const q=t+i*.05+Math.random()*.04;this.tone(500+Math.random()*700,q,.06,.16,'triangle');}
    if(k==='gap'){[79,86].forEach((n,i)=>{const g=this.tone(N(n),t+i*.07,.35,.12,'square');g.connect(R);});}
    if(k==='claps'){for(let i=0;i<70;i++)this.nz(t+Math.random()*1.8*(1-i/140),.03,.10,'bandpass',1000+Math.random()*1500,1);}
    if(k==='piano'){const f=N(48+a);[1,2,3,4.02].forEach((h,i)=>{const g=this.tone(f*h,t,1.5/(1+i*.7),.2/(1+i*1.8),'sine',null,S,.003);g.connect(R);});this.nz(t,.02,.05,'bandpass',2200,1);} }
}
