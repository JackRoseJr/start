/** Procedural audio: ambience layers, footsteps, UI and voice blips, a soft pad score. Web Audio only, no files. */
const CHORDS=[[110,164.8,220,261.6],[87.3,130.8,174.6,261.6],[98,146.8,196,246.9],[130.8,164.8,196,293.7]];

/** Soundtrack files (music/*.mp3): by time of day, a menu track and an ending track. Each pool rotates when a track ends. */
const MUSIC_POOLS={menu:['goldenmean'],end:['eightynine'],morning:['shellwhorl','twentyoneleaves','artichokerows'],day:['cauliflowerflorets','sumoftwo','pisa1202'],evening:['fiftyfive','spiralstaircase','lucasnumbers'],night:['galaxyarms','evercloser','aloerosette']};

export class Sound{
  constructor(){this.ctx=null;this.vol=.7;this.chordT=0;this.chord=0;this.birdT=4;this.mEls=[];this.mGs=[];this.mCur=-1;this.mFile=null;this.mKey=null;this.mWt=0;this.mOff=0;this.mOk=false;this.mFail=false;this.mPlayed=0;this.mDuck=1;}
  /** Must be called from a user gesture. */
  start(){
    if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});return;}
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    try{
      const c=this.ctx=new C();this.master=c.createGain();this.master.gain.value=this.vol;this.master.connect(c.destination);
      const len=c.sampleRate*2,buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;this.noise=buf;
      const layer=(type,freq,q)=>{const s=c.createBufferSource();s.buffer=buf;s.loop=true;const f=c.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;const g=c.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(this.master);s.start();return g;};
      this.traffic=layer('lowpass',170,.4);this.fireG=layer('bandpass',900,.7);this.roomG=layer('lowpass',240,.5);this.chat=layer('bandpass',560,2.4);this.mBus=c.createGain();this.mBus.gain.value=this.musicVol===undefined?.7:this.musicVol;this.mBus.connect(this.master);this.rain=layer('bandpass',3200,.4);this.wind=layer('bandpass',420,1.2);
      this.pad=c.createGain();this.pad.gain.value=0;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;this.pad.connect(lp);lp.connect(this.master);
      this.osc=CHORDS[0].map((f,i)=>{const o=c.createOscillator();o.type=i%2?'triangle':'sine';o.frequency.value=f;o.detune.value=(i-1.5)*5;o.connect(this.pad);o.start();return o;});
      this.musInit();
    }catch(e){this.ctx=null;}
  }
  // ---- soundtrack files: two <audio> elements cross-fade into master, so the volume setting still applies ----
  musInit(){
    if(typeof location==='undefined'||location.protocol==='file:'){this.mFail=true;return;}
    try{const c=this.ctx;
      for(let i=0;i<2;i++){const a=new Audio();a.preload='auto';a.crossOrigin='anonymous';const g=c.createGain();g.gain.value=0;c.createMediaElementSource(a).connect(g);g.connect(this.mBus);this.mEls.push(a);this.mGs.push(g);
        a.addEventListener('ended',()=>{if(this.mEls[this.mCur]===a){this.mOff++;this.mFile=null;this.mWt=9;}});
        a.addEventListener('error',()=>{if(this.mEls[this.mCur]===a){this.mFail=true;this.mOk=false;}});}
      document.addEventListener('visibilitychange',()=>{const a=this.mEls[this.mCur];if(!a)return;if(document.hidden)a.pause();else if(this.mFile)a.play().catch(()=>{});});
    }catch(e){this.mFail=true;}
  }
  musGo(f,single){
    const c=this.ctx,t=c.currentTime,old=this.mCur,n=old<0?0:1-old,a=this.mEls[n];
    a.src='music/'+f+'.mp3';a.loop=!!single;a.currentTime=0;
    const p=a.play();if(p&&p.then)p.then(()=>{this.mOk=true;this.mFail=false;}).catch(()=>{this.mOk=false;this.mFile=null;});
    this.mGs[n].gain.cancelScheduledValues(t);this.mGs[n].gain.setTargetAtTime(this.mDuck,t,1.2);
    if(old>=0){this.mGs[old].gain.cancelScheduledValues(t);this.mGs[old].gain.setTargetAtTime(0,t,1.2);const o=this.mEls[old];setTimeout(()=>{if(this.mCur!==old)o.pause();},6000);}
    this.mCur=n;this.mFile=f;this.mFileKey=this.mKey;this.mPlayed=0;
  }
  /** key: 'menu' | 'end' | 'morning' | 'day' | 'evening' | 'night'; duck 0..1 (quieter indoors). Call every frame. */
  mus(dt,key,duck=1){
    const c=this.ctx;if(!c||c.state!=='running'||!this.mEls.length||this.mFail)return;
    if(duck!==this.mDuck){this.mDuck=duck;if(this.mCur>=0)this.mGs[this.mCur].gain.setTargetAtTime(duck,c.currentTime,.6);}
    this.mPlayed+=dt;
    const pool=MUSIC_POOLS[key],single=pool.length===1,want=pool[this.mOff%pool.length];
    if(key!==this.mKey){this.mKey=key;this.mWt=0;}else this.mWt+=dt;
    const wrongPool=this.mFile&&!pool.includes(this.mFile);
    const cur=this.mCur>=0?this.mEls[this.mCur]:null;
    if(this.mFile===null||(wrongPool&&(this.mWt>1.5)&&(key==='menu'||key==='end'||this.mFileKey==='menu'||this.mFileKey==='end'||this.mPlayed>75)))this.musGo(single||wrongPool?pool[this.mOff%pool.length]:want,single);
    else if(cur&&this.mFile&&cur.paused&&!document.hidden&&!cur.ended)cur.play().catch(()=>{});
  }
  setVolume(v,m){this.vol=v;if(m!==undefined)this.musicVol=m;if(this.master)this.master.gain.value=v;if(this.mBus&&m!==undefined)this.mBus.gain.value=m;}
  /** A small rising figure for something earned. */
  rise(big){[523,659,784,1047].slice(0,big?4:3).forEach((f,i)=>setTimeout(()=>{this.tone(f,.5,.05,'triangle');this.tone(f*2,.3,.015,'sine');},i*95));}
  bark(){const c=this.ctx;if(!c)return;for(const d of [0,.19]){this.tone(330,.10,.07,'sawtooth',-150);void d;}this.burst(900,.09,.12);}
  /** o: {traffic,rain,wind,music,dawn} each 0..1 */
  update(dt,o){
    const c=this.ctx;if(!c||c.state!=='running')return;const t=c.currentTime;
    this.traffic.gain.setTargetAtTime(o.traffic*.5,t,.8);this.rain.gain.setTargetAtTime(o.rain*.35,t,1.2);
    this.wind.gain.setTargetAtTime(o.wind*(.16+.08*Math.sin(t*.7)),t,.6);this.pad.gain.setTargetAtTime(this.mOk&&!this.mFail?0:o.music*.05,t,3);
    this.fireG.gain.setTargetAtTime((o.fire||0)*.10,t,.4);if(o.fire>.1&&Math.random()<dt*9*o.fire)this.burst(1800+Math.random()*3500,.03+Math.random()*.05,.05*o.fire*Math.random()+.01);
    this.roomG.gain.setTargetAtTime((o.room||0)*.06,t,.8);this.chat.gain.setTargetAtTime((o.chatter||0)*.055*(.6+.4*Math.sin(t*1.7)*Math.sin(t*2.9)),t,.25);
    if(o.crickets){this.crT=(this.crT||0)-dt;if(this.crT<=0){this.crT=.55+Math.random()*1.1;for(let i=0;i<4;i++)setTimeout(()=>this.tone(4300+Math.random()*120,.035,.010*o.crickets,'sine'),i*58);}}
    this.chordT-=dt;if(this.chordT<=0){this.chordT=11;this.chord=(this.chord+1)%CHORDS.length;CHORDS[this.chord].forEach((f,i)=>this.osc[i].frequency.setTargetAtTime(f,t,2.5));}
    if(o.dawn){this.birdT-=dt;if(this.birdT<=0){this.birdT=1+Math.random()*4;this.tone(2400+Math.random()*1400,.09,.03,'sine',600);}}
  }
  tone(freq,dur=.1,vol=.08,type='sine',slide=0){
    const c=this.ctx;if(!c||c.state!=='running')return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain();
    o.type=type;o.frequency.setValueAtTime(freq,t);if(slide)o.frequency.linearRampToValueAtTime(freq+slide,t+dur);
    g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(this.master);o.start(t);o.stop(t+dur+.02);
  }
  burst(freq,dur,vol){
    const c=this.ctx;if(!c||c.state!=='running')return;const t=c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
    s.buffer=this.noise;f.type='lowpass';f.frequency.value=freq;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
    s.connect(f);f.connect(g);g.connect(this.master);s.start(t,Math.random());s.stop(t+dur+.02);
  }
  step(wet){this.burst(wet?1800:700+Math.random()*300,.07,wet?.09:.06);}
  rustle(){this.burst(2600,.25,.07);}
  blip(){this.tone(520,.06,.05,'triangle');}
  coin(){this.tone(1200,.08,.05);setTimeout(()=>this.tone(1600,.1,.05),70);}
  voice(npc){let h=0;for(let i=0;i<npc.length;i++)h=(h*31+npc.charCodeAt(i))%97;const f=150+h*2;this.tone(f,.08,.06,'triangle',20);setTimeout(()=>this.tone(f*1.12,.07,.05,'triangle',-15),90);}
}
