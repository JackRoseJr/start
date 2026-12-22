// Synthesised rain, river, runoff and footsteps. No recordings.
class Sound{
  constructor(){this.on=false;this.vol=.7;this.muted=false}
  start(){if(this.c){this.c.resume();return}
    const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A;this.on=true;
    const m=this.master=c.createGain();m.gain.value=0;const cp=c.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=3;m.connect(cp);cp.connect(c.destination);
    const sr=c.sampleRate,buf=(sec,f)=>{const b=c.createBuffer(2,sec*sr|0,sr);for(let k=0;k<2;k++)f(b.getChannelData(k),k);return b};
    // crossfade the ends so loops are seamless
    const seam=d=>{const n=sr*.25|0,L=d.length;for(let i=0;i<n;i++){const t=i/n;d[L-n+i]=d[L-n+i]*(1-t)+d[i]*t*0+d[Math.max(0,n-1-i)]*t}};
    this.white=buf(4,d=>{for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1});
    const brown=buf(6,d=>{let v=0;for(let i=0;i<d.length;i++){v=v*.985+(Math.random()*2-1)*.12;d[i]=v}seam(d)});
    const ping=(sec,n,f0,f1,t0,t1,chirp)=>buf(sec,d=>{for(let k=0;k<n;k++){const s=Math.random()*(d.length-sr*.2)|0,f=f0*Math.pow(f1/f0,Math.random()),t=t0+(t1-t0)*Math.random(),a=Math.pow(Math.random(),2.5)*.55,N=Math.min(t*7,.19)*sr|0;let ph=Math.random()*6;
      for(let i=0;i<N;i++){const u=i/sr;ph+=TAU*f*(1+chirp*u/t*.12)/sr;d[s+i]+=Math.sin(ph)*Math.exp(-u/t)*a*Math.min(1,i/18)}}});
    const patter=ping(7,3600,900,5200,.0012,.007,0),plips=ping(9,150,520,1500,.010,.030,1.6),gurgle=ping(8,520,170,640,.018,.06,1.1);
    const loop=(b,chain,rate=1)=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;s.playbackRate.value=rate;let n=s;for(const x of chain){n.connect(x);n=x}const g=c.createGain();g.gain.value=0;n.connect(g);s.start(0,Math.random()*3);return g};
    const F=(type,f,q=.7)=>{const b=c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b};
    this.rain=loop(this.white,[F('highpass',1100),F('lowpass',9000),F('peaking',4200,.6)]);this.rain.connect(m);
    this.body=loop(this.white,[F('bandpass',620,.5)]);this.body.connect(m);
    this.pat=loop(patter,[F('highpass',500)]);this.pat.connect(m);
    this.plip=loop(plips,[]);this.plip.connect(m);
    this.pan=c.createStereoPanner?c.createStereoPanner():c.createGain();this.pan.connect(m);
    this.river=loop(brown,[F('peaking',340,.6),F('lowpass',1500)]);this.river.connect(this.pan);
    this.rush=loop(this.white,[F('bandpass',900,.45),F('lowpass',2600)],.8);this.rush.connect(this.pan);
    this.gur=loop(gurgle,[]);this.gur.connect(this.pan);
    this.roof=loop(patter,[F('bandpass',1500,.8)],.62);this.roof.connect(m);
    this.pour=loop(this.white,[F('bandpass',2300,.5)],.9);this.pour.connect(m);
    this.wind=loop(brown,[F('bandpass',420,.35),F('lowpass',1700)],1.3);this.wind.connect(m);this.hiss=loop(this.white,[F('bandpass',3100,.35)],.5);this.hiss.connect(m);
    const chirps=buf(23,d=>{for(let k=0;k<26;k++){const s=Math.random()*(d.length-sr*1.6)|0,f0=2300+Math.random()*2700,n=2+Math.random()*6|0,g=.10+.30*Math.random()**2,gap=.07+Math.random()*.10,sw=(Math.random()-.4)*.5;for(let q=0;q<n;q++){const o=s+(q*gap*sr|0),L=(.035+Math.random()*.06)*sr|0;let ph=0;for(let i=0;i<L;i++){const u=i/L;ph+=TAU*f0*(1+sw*u+.05*Math.sin(u*30))/sr;d[o+i]+=Math.sin(ph)*Math.sin(Math.PI*u)**2*g*(1-q/n*.4)}}}});
    this.birds=loop(chirps,[]);this.birds.connect(m);
    const cric=buf(5,(d,k)=>{for(let v=0;v<5;v++){const f=3900+v*170+k*60,rt=11+v*1.7,g=.05+.05*Math.random(),p0=Math.random()*9;for(let i=0;i<d.length;i++){const u=i/sr,e=Math.max(0,Math.sin(u*TAU*rt+p0))**4*(Math.sin(u*TAU/2.5*(1+(v%3))+p0)>-.2?1:.1);d[i]+=Math.sin(u*TAU*f)*e*g}}});
    this.cric=loop(cric,[]);this.cric.connect(m);
    const crack=buf(11,d=>{for(let k=0;k<330;k++){const s=Math.random()*(d.length-sr*.1)|0,a=Math.random()**5*1.1+.03,L=(.0015+Math.random()*.010)*sr;for(let i=0;i<L*5;i++)d[s+i]+=(Math.random()*2-1)*Math.exp(-i/L)*a}});
    this.crack=loop(crack,[F('highpass',700)]);this.crack.connect(m);this.blaze=loop(brown,[F('bandpass',210,.5)],1.7);this.blaze.connect(m);
    this.hum=loop(brown,[F('lowpass',190)],.7);this.hum.connect(m);
    // tyres on a wet road, passing every few seconds
    const pass_=buf(17,(d,k)=>{for(let v=0;v<4;v++){const c0=(v+.5+Math.random()*.4)*d.length/4.4,wd=sr*(1.1+Math.random()*.8),g=.25+.3*Math.random();let l=0;for(let i=Math.max(0,c0-wd*3|0);i<Math.min(d.length,c0+wd*3);i++){const u=(i-c0)/wd,pn=.5+.5*Math.tanh(u*(k?1:-1)*1.2);l=l*.55+(Math.random()*2-1)*.45;d[i]+=l*g*Math.exp(-u*u*1.6)*pn*1.4}}});
    this.cars=loop(pass_,[F('bandpass',1500,.4)]);this.cars.connect(m);
    this.brol=loop(patter,[F('bandpass',780,.7)],.5);this.brol.connect(m);this.brolb=loop(this.white,[F('bandpass',420,.6)]);this.brolb.connect(m);
    this.next=c.currentTime+18}
  set(g,v,t=.25){if(g)g.gain.setTargetAtTime(v,this.c.currentTime,t)}
  update(s){if(!this.c)return;const R=s.rain,W=s.water,h=s.hard,sl=.5+.5*Math.sin(this.c.currentTime*.19)*Math.sin(this.c.currentTime*.071+1);
    this.set(this.master,this.muted||s.paused?0:this.vol*1.25,.12);
    this.set(this.rain,R*(h?.10:.065)+(R>.01?.004:0));this.set(this.body,R*R*.045);this.set(this.pat,R*.36*(s.umb?.6:1));this.set(this.plip,Math.max(s.drip*.5,R>.01?.05+.22*(1-Math.abs(R-.45)):0));
    const ct=this.c.currentTime,sw=s.surf?Math.pow(.5+.5*Math.sin(ct*.62+.7*Math.sin(ct*.13)),2.2):0,wv=s.surf?.35+1.5*sw:1;
    this.set(this.river,.55*W*(.75+.5*s.rapid)*wv+(h?R*.05:0),.5);this.set(this.rush,.10*W*(.5+s.rapid)*(s.surf?.3+3.2*sw:1),.4);this.set(this.gur,s.surf?0:.42*W+(h?R*.05:0));
    this.set(this.roof,s.roof?R*.88*s.roof:R*.10);this.set(this.pour,R*.08*s.roof);
    this.set(this.wind,s.wind*(.16+.22*sl),.8);this.set(this.hiss,s.wind*(.004+.014*sl)*(1-s.hush*.7),.8);this.set(this.birds,s.birds*.20,.8);this.set(this.cric,s.crickets*.17,.8);this.set(this.crack,s.fire*.85);this.set(this.blaze,s.fire*.42);
    this.set(this.hum,s.city*.30,.8);this.set(this.cars,s.city*(.22+.25*R),.5);this.set(this.brol,s.umb?R*1.35:0);this.set(this.brolb,s.umb?R*.05:0);
    if(this.pan.pan)this.pan.pan.setTargetAtTime(clamp(s.side*.65*Math.min(1,W*2),-.8,.8),this.c.currentTime,.1);
    if(this.c.currentTime>this.next){this.next=this.c.currentTime+35+Math.random()*70;if(R>.7&&!s.paused&&!this.muted){this.thunder();s.onThunder&&s.onThunder()}}}
  thunder(){const c=this.c,t=c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.white;s.loop=true;s.playbackRate.value=.35;f.type='lowpass';f.frequency.setValueAtTime(240,t);f.frequency.exponentialRampToValueAtTime(55,t+6);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.30,t+.7);g.gain.linearRampToValueAtTime(.12,t+1.5);g.gain.linearRampToValueAtTime(.26,t+2.3);g.gain.exponentialRampToValueAtTime(.001,t+7);s.connect(f);f.connect(g);g.connect(this.master);s.start(t);s.stop(t+7.2)}
  // wet: 0 dry ... 1 ankle-deep; kind: mud, hard, gravel, leaves, snow, wood
  step(wet,kind,foot){if(!this.c||this.muted)return;const c=this.c,t=c.currentTime,P=c.createStereoPanner?c.createStereoPanner():c.createGain();if(P.pan)P.pan.value=foot*.16;P.connect(this.master);
    const hit=(d,type,f,q,a,len,rate=1)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.white;s.playbackRate.value=rate;b.type=type;b.frequency.value=f*(.85+Math.random()*.3);b.Q.value=q;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(a,t+d+.008);g.gain.exponentialRampToValueAtTime(.0006,t+d+len);s.connect(b);b.connect(g);g.connect(P);s.start(t+d,Math.random()*3);s.stop(t+d+len+.02)};
    const scat=(n,sp,f0,f1,q,a,len)=>{for(let i=0;i<n;i++)hit(.01+Math.random()*sp,'bandpass',f0+Math.random()*(f1-f0),q,a*(.4+Math.random()),len)};
    if(kind=='snow'){hit(0,'lowpass',170,.8,.22,.12,.6);for(let i=0;i<9;i++)hit(i*.021+Math.random()*.008,'bandpass',1050+i*70,2.2,.085*Math.sin((i+1)/10*Math.PI),.035);hit(.02,'highpass',3200,.5,.030,.20)}
    else if(kind=='wood'){hit(0,'lowpass',240,1.2,.55,.10,.7);const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(128+Math.random()*30,t);o.frequency.exponentialRampToValueAtTime(82,t+.12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.26,t+.006);g.gain.exponentialRampToValueAtTime(.0006,t+.17);o.connect(g);g.connect(P);o.start(t);o.stop(t+.2);hit(.012,'bandpass',1500,.9,.08,.05);if(Math.random()<.12){const e=c.createOscillator(),k=c.createGain();e.type='sawtooth';e.frequency.setValueAtTime(310,t+.1);e.frequency.linearRampToValueAtTime(390,t+.32);k.gain.setValueAtTime(0,t+.1);k.gain.linearRampToValueAtTime(.012,t+.18);k.gain.linearRampToValueAtTime(0,t+.34);e.connect(k);k.connect(P);e.start(t+.1);e.stop(t+.35)}}
    else if(kind=='leaves'){hit(0,'lowpass',160,.8,.30,.10,.6);scat(11,.20,2400,6800,1.4,.075,.035);hit(.02,'highpass',2600,.5,.05,.20)}
    else if(kind=='gravel'){hit(0,'lowpass',170,.8,.32,.09,.6);scat(12,.14,1500,4800,2.6,.10,.022);hit(.01,'bandpass',2100,.7,.08,.11)}
    else{const hard=kind=='hard';hit(0,'lowpass',hard?210:150,.8,.42,.10,.6);hit(.012,'bandpass',hard?1900:1250,.7,hard?.10:.13,.09);if(!hard)scat(4,.10,2600,4800,3,.07,.03)}
    if(wet>.05){hit(.02,'bandpass',900,.9,.26*wet,.22);hit(.09,'highpass',2600,.6,.09*wet,.24);
      const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(190,t+.05);o.frequency.exponentialRampToValueAtTime(520+Math.random()*200,t+.13);g.gain.setValueAtTime(0,t+.05);g.gain.linearRampToValueAtTime(.05*wet,t+.08);g.gain.exponentialRampToValueAtTime(.0005,t+.17);o.connect(g);g.connect(P);o.start(t+.05);o.stop(t+.19)}}
}
