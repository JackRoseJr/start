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
    this.next=c.currentTime+18}
  set(g,v,t=.25){if(g)g.gain.setTargetAtTime(v,this.c.currentTime,t)}
  update(s){if(!this.c)return;const R=s.rain,v=s.village;
    this.set(this.master,this.muted||s.paused?0:this.vol*1.25,.12);
    this.set(this.rain,R*(v?.10:.065)+.004);this.set(this.body,R*R*.045);this.set(this.pat,R*.36);this.set(this.plip,.05+.22*(1-Math.abs(R-.45)));
    const w=v?0:clamp(1.15-s.river/11,.25,1);
    this.set(this.river,v?R*.05:.55*w*(.75+.5*s.rapid));this.set(this.rush,v?0:.10*w*(.5+s.rapid));this.set(this.gur,v?.05*R:.42*w);
    this.set(this.roof,v?R*.75*s.roof:R*.10);this.set(this.pour,v?R*.07*s.roof:0);
    if(this.pan.pan)this.pan.pan.setTargetAtTime(v?0:clamp(s.side*.65,-.8,.8),this.c.currentTime,.1);
    if(this.c.currentTime>this.next){this.next=this.c.currentTime+35+Math.random()*70;if(R>.7&&!s.paused&&!this.muted){this.thunder();s.onThunder&&s.onThunder()}}}
  thunder(){const c=this.c,t=c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.white;s.loop=true;s.playbackRate.value=.35;f.type='lowpass';f.frequency.setValueAtTime(240,t);f.frequency.exponentialRampToValueAtTime(55,t+6);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.30,t+.7);g.gain.linearRampToValueAtTime(.12,t+1.5);g.gain.linearRampToValueAtTime(.26,t+2.3);g.gain.exponentialRampToValueAtTime(.001,t+7);s.connect(f);f.connect(g);g.connect(this.master);s.start(t);s.stop(t+7.2)}
  // wet: 0 firm clay or asphalt, 1 ankle-deep
  step(wet,hard,foot){if(!this.c||this.muted)return;const c=this.c,t=c.currentTime,P=c.createStereoPanner?c.createStereoPanner():c.createGain();if(P.pan)P.pan.value=foot*.16;P.connect(this.master);
    const hit=(d,type,f,q,a,len,rate=1)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.white;s.playbackRate.value=rate;b.type=type;b.frequency.value=f*(.85+Math.random()*.3);b.Q.value=q;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(a,t+d+.008);g.gain.exponentialRampToValueAtTime(.0006,t+d+len);s.connect(b);b.connect(g);g.connect(P);s.start(t+d,Math.random()*3);s.stop(t+d+len+.02)};
    hit(0,'lowpass',hard?210:150,.8,.42,.10,.6);hit(.012,'bandpass',hard?1900:1250,.7,hard?.10:.13,.09);
    if(!hard)for(let i=0;i<4;i++)hit(.02+Math.random()*.10,'bandpass',2600+Math.random()*2200,3,.07,.03);
    if(wet>.05){hit(.02,'bandpass',900,.9,.26*wet,.22);hit(.09,'highpass',2600,.6,.09*wet,.24);
      const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(190,t+.05);o.frequency.exponentialRampToValueAtTime(520+Math.random()*200,t+.13);g.gain.setValueAtTime(0,t+.05);g.gain.linearRampToValueAtTime(.05*wet,t+.08);g.gain.exponentialRampToValueAtTime(.0005,t+.17);o.connect(g);g.connect(P);o.start(t+.05);o.stop(t+.19)}}
}
