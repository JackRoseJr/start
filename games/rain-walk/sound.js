// Real field recordings, one MP3 each in sounds/. Who recorded them is in sounds/CREDITS.md.
// A place only fetches the recordings it uses, and lets go of them again after you leave.
const TROPIC=new Set('jungle bayou mangrove canopy cloudforest island oasis lagoon temple glasshouse karst drowned baobabs savanna'.split(' ')),UNDER=new Set(['seafloor','wreck','aquarium']);
class Sound{
  constructor(){this.on=false;this.vol=.7;this.muted=false;this.dir='sounds/';this.v={};this.b={};this.last={};this.held=false}
  start(){if(this.c){this.c.resume();return}
    const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const c=this.c=new A;this.on=true;
    const m=this.master=c.createGain();m.gain.value=0;const cp=c.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=3;m.connect(cp);cp.connect(c.destination);
    this.pan=c.createStereoPanner?c.createStereoPanner():c.createGain();this.pan.connect(m);
    this.dull=c.createBiquadFilter();this.dull.type='lowpass';this.dull.frequency.value=16000;this.dull.connect(m);
    // opened straight from disk, a page may play its files but not read them
    this.tags=location.protocol=='file:';this.next=c.currentTime+18}
  // ---------- getting the recordings ----------
  get(name){return this.b[name]||(this.b[name]=fetch(this.dir+name+'.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(a=>{this.got=true;return a})
    .then(a=>new Promise((ok,no)=>{const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let d=this.c;if(!/^step/.test(name))try{d=new O(2,1,32000)}catch(e){}const p=d.decodeAudioData(a,ok,no);p&&p.catch&&p.catch(no)}))
    .catch(e=>{if(e instanceof TypeError&&!this.got&&!this.tags){this.tags=true;for(const k in this.v){this.v[k].gain.disconnect();delete this.v[k]}}const n=this.miss=(this.miss||0)+1;setTimeout(()=>delete this.b[name],Math.min(60,4*n)*1e3);throw e}))}
  // blend the last two seconds into the first two, so the join can't be heard whatever padding the encoder added
  loop(b){const r=b.sampleRate,cut=r*.08|0,x=Math.min(2,b.duration/5)*r|0,n=b.length-2*cut-x,o=this.c.createBuffer(b.numberOfChannels,n,r);
    for(let k=0;k<b.numberOfChannels;k++){const s=b.getChannelData(k),d=o.getChannelData(k);d.set(s.subarray(cut,cut+n));for(let i=0;i<x;i++){const t=i/x*Math.PI/2;d[i]=s[cut+i]*Math.sin(t)+s[cut+n+i]*Math.cos(t)}}return o}
  // ---------- one looping recording ----------
  play(name,g,out=this.master,t=.6){let v=this.v[name];const now=this.c.currentTime;
    if(!v){if(g<.003||this.muted)return;v=this.v[name]={g:-1,seen:now};
      if(this.tags){v.e=[0,1].map(()=>{const a=new Audio(this.dir+name+'.mp3');a.preload='auto';return a});v.i=0;v.k=0}
      else{v.gain=this.c.createGain();v.gain.gain.value=0;v.gain.connect(out);
        this.get(name).then(b=>{if(this.v[name]!=v)return;const s=v.src=this.c.createBufferSource();s.buffer=v.buf=this.loop(b);delete this.b[name];s.loop=true;s.connect(v.gain);s.start(0,Math.random()*s.buffer.duration*.9)}).catch(()=>{if(this.v[name]==v)setTimeout(()=>{if(this.v[name]==v){v.gain.disconnect();delete this.v[name]}},8e3)})}}
    if(g>=.003)v.seen=now;else if(now-v.seen>12){this.drop(name);return}
    if(this.tags){v.g=g;return this.tag(v)}
    if(Math.abs(g-v.g)>.004+.02*v.g||(g==0&&v.g>0)){v.g=g;v.gain.gain.setTargetAtTime(g,now,t)}}
  drop(name){const v=this.v[name];if(v.src)v.src.stop();if(v.gain)v.gain.disconnect();if(v.e)v.e.forEach(a=>{a.pause();a.removeAttribute('src')});delete this.v[name]}
  // from disk: two players per recording, each handing over to the other before it ends
  tag(v){const a=v.e[v.i],D=a.duration||0;v.k+=(v.g-v.k)*.04;if(a.paused&&!this.held&&v.k>.001){a.play().catch(()=>{})}
    const m=this.held||this.quiet?0:this.vol*1.4,left=D?D-a.currentTime:9,f=clamp(left/2,0,1),o=v.e[1-v.i];
    a.volume=clamp(v.k*m*Math.sqrt(f),0,1);if(left<2){if(o.paused){o.currentTime=0;o.play().catch(()=>{})}o.volume=clamp(v.k*m*Math.sqrt(1-f),0,1)}if(D&&(left<.12||a.ended)){a.pause();v.i=1-v.i}}
  // ---------- one-off sounds ----------
  shot(name,{at=0,len,gain=1,rate=1,side=0,late=0}={}){
    if(this.tags){const L=this.shots||(this.shots={}),p=L[name]||(L[name]=[0,1,2].map(()=>new Audio(this.dir+name+'.mp3'))),a=p.unshift(p.pop())&&p[0];a.volume=clamp(gain*this.vol*1.4,0,1);a.playbackRate=rate;clearTimeout(a.stop);try{a.currentTime=at}catch(e){}a.play().catch(()=>{});if(len)a.stop=setTimeout(()=>a.pause(),len*1e3/rate);return}
    this.get(name).then(b=>{const c=this.c,s=c.createBufferSource(),g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():c.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=gain;if(p.pan)p.pan.value=side;s.connect(g);g.connect(p);p.connect(this.master);
      const t=c.currentTime+late;len?s.start(t,at,len):s.start(t,at)}).catch(()=>{})}
  thunder(){let n;do n=1+Math.random()*3|0;while(n==this.clap);this.clap=n;this.shot('thunder-'+n,{gain:.55+.4*Math.random(),rate:.84+.26*Math.random(),side:(Math.random()-.5)*.7})}
  // each footstep file holds one step a second; find where this one starts, then play it
  foot(name,takes,gain,side,late){let n;do n=Math.random()*takes|0;while(n==this.last[name]);this.last[name]=n;const rate=.94+Math.random()*.12;
    if(this.tags)return this.shot(name,{at:n+.12,len:.8,gain,rate});
    this.get(name).then(b=>{const on=b.on||(b.on=Array.from({length:takes},(_,k)=>{const d=b.getChannelData(0),r=b.sampleRate,a=k*r,e=Math.min(d.length,a+r*.95|0);let m=0;for(let i=a;i<e;i++)m=Math.max(m,Math.abs(d[i]));for(let i=a;i<e;i++)if(Math.abs(d[i])>m*.06)return Math.max(0,i/r-.006);return k+.15}));this.shot(name,{at:on[n],len:.8,gain,rate,side,late})}).catch(()=>{})}
  // wet: 0 dry ... 1 ankle-deep; kind: mud, hard, gravel, leaves, snow, wood
  step(wet,kind,foot){if(!this.c||this.muted)return;const s=foot*.14,l=(.85+Math.random()*.3)*((this.mix||{}).steps??1),[f,n,g]=kind=='snow'?['snow',10,.62]:kind=='wood'?['boards',10,.72]:kind=='leaves'?['leaves',8,.60]:kind=='gravel'?['gravel',10,.58]:kind=='hard'?(wet>.22?['rock',10,.62]:['road',10,.60]):Math.random()<.45?['dirt',4,.5]:['grass',10,.62];
    this.foot('step-'+f,n,g*l*(1-.45*wet),s,0);if(wet>.08)this.foot('step-water',4,.75*Math.min(1,wet)*l,s,.015)}
  // ---------- the mix, once a frame ----------
  update(s){if(!this.c||this.held)return;const c=this.c,ct=c.currentTime,R=s.rain,W=s.water,under=UNDER.has(s.key),gust=.5+.5*Math.sin(ct*.19)*Math.sin(ct*.071+1),q=this.quiet=this.muted||!!s.paused,M=q?0:this.vol*1.95;
    if(M!=this.m){this.m=M;this.master.gain.setTargetAtTime(M,ct,.12)}
    const open=under?0:s.umb?.62:1,mx=this.mix||{},GR=n=>/^rain/.test(n)?'rain':/^wind/.test(n)?'wind':/^birds/.test(n)?'birds':n=='crickets'||n=='city'||n=='fire'?n:'water',P=(n,g,o,t)=>this.play(n,g*(mx[GR(n)]??1),o,t);
    P('rain-light',R>.01?open*.80*Math.pow(R,.55)*(1-.55*R):0);P('rain-heavy',open*1.05*Math.pow(R,1.8));P('rain-puddles',R>.01?open*(s.hard?.42:.30)*Math.pow(R,.7)*(1-.4*R):0);
    P('rain-roof',under?0:s.roof*R*.95);P('rain-umbrella',s.umb&&!under?.95*Math.pow(R,.8):0);
    const w=Math.min(1.25,Math.pow(W,.85)),r=s.rapid,flow=!s.surf&&!s.still&&!under;
    P('underwater',under?.9:0);P('waves',s.surf&&!under?.95*w:0,this.pan);P('lake',s.still&&!under?1.1*w:0,this.pan);
    P('stream',flow?w*(1-.62*r):0,this.pan);P('rapids',flow?.95*w*r:0,this.pan);P('waterfall',flow?.5*Math.max(0,W-.85)*r:0,this.pan);
    const wind=Math.min(1.3,s.wind*(.58+.42*gust))*(under?0:1)*(s.indoor?.5:1),kind=s.snow?'wind-snow':s.trees?'wind-trees':'wind-open';for(const k of['wind-snow','wind-trees','wind-open'])P(k,k==kind?wind:0,undefined,1.2);
    const bird=TROPIC.has(s.key)?'birds-tropical':s.trees?'birds-wood':'birds-meadow';for(const k of['birds-tropical','birds-wood','birds-meadow'])P(k,k==bird?s.birds*.62:0,undefined,1);
    P('crickets',s.crickets*.42,undefined,1);P('fire',s.fire*1.7);P('drips',s.drip*.6);P('city',s.city*.72,this.dull,1);
    this.dull.frequency.setTargetAtTime(s.indoor?650:16000,ct,.3);
    if(this.pan.pan){const x=clamp(s.side*.55*Math.min(1,W*2),-.7,.7)*(s.still?.5:1);if(Math.abs(x-(this.px??9))>.01){this.px=x;this.pan.pan.setTargetAtTime(x,ct,.1)}}
    if(ct>this.next){this.next=ct+35+Math.random()*70;if(R>.7&&!q&&!s.indoor&&!under&&!this.noThunder){this.thunder();s.onThunder&&s.onThunder()}}}
  // the tab was hidden or shown again
  hold(on){this.held=on;if(!this.c)return;on?this.c.suspend():this.c.resume();if(this.tags)for(const n in this.v)this.v[n].e.forEach((a,i)=>on?a.pause():i==this.v[n].i&&a.play().catch(()=>{}))}
}
