// All sound is synthesised: engine loops rendered from firing pulses, everything else from noise. The co-driver uses the browser's speech voice.
import {clamp,lerp,smooth} from './track.js';
const SR=44100;
class BQ{constructor(t,f,q,g=0){const w=2*Math.PI*f/SR,s=Math.sin(w),c=Math.cos(w),a=s/(2*q);let b0,b1,b2,a0,a1,a2;if(t==='bp'){b0=a;b1=0;b2=-a;a0=1+a;a1=-2*c;a2=1-a}else if(t==='lp'){b0=(1-c)/2;b1=1-c;b2=b0;a0=1+a;a1=-2*c;a2=1-a}else{b0=(1+c)/2;b1=-(1+c);b2=b0;a0=1+a;a1=-2*c;a2=1-a}this.k=[b0/a0,b1/a0,b2/a0,a1/a0,a2/a0];this.x1=this.x2=this.y1=this.y2=0}
  f(x){const k=this.k,y=k[0]*x+k[1]*this.x1+k[2]*this.x2-k[3]*this.y1-k[4]*this.y2;this.x2=this.x1;this.x1=x;this.y2=this.y1;this.y1=y;return y}}
const ANCH=[1100,2000,3000,4000,5000,6000,7000,7900];
function engineLoop(rpm,load,seed){
  let sd=seed;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  const cyc=120/rpm,nC=Math.max(8,Math.round(1.1/cyc)),N=Math.round(nC*cyc*SR),src=new Float32Array(N),ns=new Float32Array(N),amp=[1,.86,.95,.80],tm=[0,.006,-.004,.008];
  const w=SR*(load?.0026:.0036)*Math.pow(3000/rpm,.35);
  for(let c=0;c<nC;c++)for(let k=0;k<4;k++){const t0=((c+(k/4)+tm[k])*cyc+rnd()*(load?.00012:.0004))*SR,a=amp[k]*(load?1+.10*(rnd()-.5):.55+.6*(rnd()-.4));for(let j=0;j<w*9;j++){const x=j/w,i=Math.floor(t0+j+N)%N;src[i]+=a*(x*Math.exp(1-x)-.42*(x*.45)*Math.exp(1-x*.45));ns[i]+=a*Math.exp(-x*.8)*(rnd()*2-1)}}
  const res=load?[[95,1.1,1.0],[210,1.6,1.2],[430,2.2,1.1],[820,2.4,.95],[1500,2.2,.62],[2700,1.8,.42],[4300,1.5,.2]]:[[90,1.1,1.2],[190,1.6,1.1],[380,2.4,.8],[720,2.5,.42],[1300,2.4,.2],[2600,2,.08]];
  const fs=res.map(r=>[new BQ('bp',r[0],r[1]),r[2]]),hp=new BQ('hp',55,.7),lp=new BQ('lp',load?6800:3600,.6),out=new Float32Array(N);let pk=0;
  for(let p=0;p<2;p++)for(let i=0;i<N;i++){const x=src[i]+ns[i]*(load?.30:.10);let y=x*.22;for(const f of fs)y+=f[0].f(x)*f[1];y=lp.f(hp.f(y));if(p)out[i]=y}
  let r=0;for(let i=0;i<N;i++)r+=out[i]*out[i];r=Math.sqrt(r/N);for(let i=0;i<N;i++)out[i]=Math.tanh(out[i]/r*.42*(load?1.35:1))*.62;return out}

export class Sound{
  constructor(){this.vol=.8;this.voice=true;this.q=[]}
  start(){if(this.ac){this.ac.resume();return}
    const ac=this.ac=new (window.AudioContext||window.webkitAudioContext)();const M=this.master=ac.createGain();M.gain.value=this.vol;const cp=ac.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=4;cp.attack.value=.004;M.connect(cp);cp.connect(ac.destination);
    // cabin colouring: boom and muffle inside, open outside
    this.cab=ac.createBiquadFilter();this.cab.type='lowpass';this.cab.frequency.value=5200;this.boom=ac.createBiquadFilter();this.boom.type='peaking';this.boom.frequency.value=165;this.boom.gain.value=6;this.boom.Q.value=1.1;this.cab.connect(this.boom);this.boom.connect(M);
    this.eng=[];ANCH.forEach((r,i)=>{for(const l of[1,0]){const d=engineLoop(r,l,97+i*7+l),b=ac.createBuffer(1,d.length,SR);b.copyToChannel(d,0);const s=ac.createBufferSource();s.buffer=b;s.loop=true;const g=ac.createGain();g.gain.value=0;s.connect(g);g.connect(this.cab);s.start(0,Math.random()*.5);this.eng.push({r,l,s,g})}});
    const nb=this.nb=ac.createBuffer(1,SR*3,SR),d=nb.getChannelData(0);let b=0;for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const pb=ac.createBuffer(1,SR*3,SR),e=pb.getChannelData(0);for(let i=0;i<e.length;i++){b=b*.985+(Math.random()*2-1)*.12;e[i]=b}
    const loop=(buf,f,type,Q,to=M)=>{const s=ac.createBufferSource();s.buffer=buf;s.loop=true;const q=ac.createBiquadFilter();q.type=type;q.frequency.value=f;q.Q.value=Q;const g=ac.createGain();g.gain.value=0;s.connect(q);q.connect(g);g.connect(to);s.start(0,Math.random()*2);return{s,q,g}};
    this.road=loop(pb,320,'lowpass',.6);this.wind=loop(nb,900,'bandpass',.5);this.sq1=loop(nb,820,'bandpass',14);this.sq2=loop(nb,1240,'bandpass',18);this.dirt=loop(nb,1500,'bandpass',.6);this.scr=loop(nb,2600,'bandpass',1.2);this.rain=loop(nb,3800,'highpass',.4);
    // straight-cut gears
    this.wh=[1,2.01].map((m,i)=>{const o=ac.createOscillator();o.type=i?'sine':'triangle';const g=ac.createGain();g.gain.value=0;o.connect(g);g.connect(this.cab);o.start();return{o,g,m}})}
  mute(m){if(this.ac)this.master.gain.setTargetAtTime(m?0:this.vol,this.ac.currentTime,.05)}
  setVol(v){this.vol=v;this.mute(false)}
  burst(f,q,g,t,type='bandpass',at=0){if(!this.ac)return;const a=this.ac,s=a.createBufferSource();s.buffer=this.nb;const b=a.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;const G=a.createGain(),n=a.currentTime+at;G.gain.setValueAtTime(g,n);G.gain.exponentialRampToValueAtTime(.0008,n+t);s.connect(b);b.connect(G);G.connect(this.master);s.start(n,Math.random()*2,t+.05)}
  thud(g){if(!this.ac)return;const a=this.ac,o=a.createOscillator(),G=a.createGain(),n=a.currentTime;o.frequency.setValueAtTime(120,n);o.frequency.exponentialRampToValueAtTime(38,n+.16);G.gain.setValueAtTime(g,n);G.gain.exponentialRampToValueAtTime(.001,n+.26);o.connect(G);G.connect(this.master);o.start();o.stop(n+.3)}
  hit(k,v){const g=clamp(v/9,0,1);this.thud(.9*g);this.burst(700,.7,.7*g,.20);this.burst(2600,1.4,.45*g,.32);if(v>4)this.burst(4600,3,.3*g,.5,'bandpass',.03)}
  beep(f,t,g=.2){if(!this.ac)return;const a=this.ac,o=a.createOscillator(),G=a.createGain(),n=a.currentTime;o.frequency.value=f;G.gain.setValueAtTime(g,n);G.gain.setTargetAtTime(0,n+t,.02);o.connect(G);G.connect(this.master);o.start();o.stop(n+t+.15)}
  update(c,dt,st){if(!this.ac)return;const t=this.ac.currentTime,k=.028,set=(p,v)=>p.setTargetAtTime(v,t,k),inside=st.inside;
    const r=clamp(c.rpm,900,8100);let i=0;while(i<ANCH.length-2&&r>ANCH[i+1])i++;const f=clamp((r-ANCH[i])/(ANCH[i+1]-ANCH[i]),0,1);const ld=this.ld=lerp(this.ld||0,c.load>.05?.25+.75*c.load:0,1-Math.exp(-dt*24)),lv=(.34+.30*smooth(1500,7200,r))*(inside?1:.9)*(c.cut>0?.35:1);
    for(const e of this.eng){const a=ANCH.indexOf(e.r),w=a===i?Math.cos(f*1.5708):a===i+1?Math.sin(f*1.5708):0;e.s.playbackRate.setTargetAtTime(r/e.r,t,.012);set(e.g.gain,w*lv*(e.l?Math.sqrt(ld):Math.sqrt(1-ld)*.72))}
    set(this.cab.frequency,inside?4300:9500);set(this.boom.gain,inside?7:1);
    const v=Math.abs(c.speed);let slip=0,dirt=0,on=0;for(const w of c.wh){if(!w.on)continue;on++;const s=Math.min(2,w.slip)*Math.min(1,w.N/2500);if(w.road&&!st.surf)slip+=s;else dirt+=w.road?(st.surf===2?.10:.21)+s*.24:.25+s*.3}
    set(this.road.g.gain,on?clamp(v/45,0,1)*.55*(inside?1:.55):.02);set(this.road.q.frequency,180+v*13);set(this.wind.g.gain,Math.pow(clamp(v/55,0,1),2)*(inside?.10:.17));
    const wet=st.wet?.15:1;set(this.sq1.g.gain,clamp(slip*.55,0,1)*.62*wet);set(this.sq2.g.gain,clamp(slip*.4-.1,0,1)*.42*wet);set(this.sq1.q.frequency,700+v*5+slip*60);set(this.sq2.q.frequency,1080+v*7);
    set(this.dirt.g.gain,clamp(dirt*.3,0,1)*clamp(v/14,0,1)*.42+(st.wet?clamp(v/50,0,1)*.16:0));set(this.rain.g.gain,st.wet?.035:0);set(this.dirt.q.frequency,st.surf===2?620:st.surf?1150+v*14:1500);if(st.surf===1&&on&&Math.random()<dt*v*.42)this.burst(1900+Math.random()*3800,7,.03+Math.random()*.11*(inside?1:.4),.035);
    set(this.scr.g.gain,clamp(st.scrape,0,1)*.5);
    const gz=Math.abs(c.wh[2].om+c.wh[3].om)/2;for(const w of this.wh){w.o.frequency.setTargetAtTime(clamp(gz*4.62*23/6.283*.34*w.m,20,6000),t,.02);set(w.g.gain,(inside?.030:.008)*clamp(v/20,0,1)*(.35+.65*ld)/w.m)}
    if(c.shifted){c.shifted=false;this.burst(420,2,.32,.05);this.burst(1700,3,.12,.04,'bandpass',.05)}
    this.popT=(this.popT||0)-dt;if(c.load<.05&&r>4300&&v>8&&this.popT<=0&&Math.random()<dt*7){this.popT=.05;this.burst(260,1.2,.45,.07);this.burst(900,1,.3,.05);st.pop=true}}
  // ---- co-driver
  pick(){const v=window.speechSynthesis?.getVoices?.()||[];const s=x=>(/Moira|Daniel|Oliver|Arthur|Ryan|Thomas|George|UK English Male/i.test(x.name)?5:0)+(/en[-_]IE/i.test(x.lang)?4:/en[-_]GB/i.test(x.lang)?3:/^en/i.test(x.lang)?1:-9);return v.slice().sort((a,b)=>s(b)-s(a))[0]}
  say(t,o={}){if(!this.voice||!window.speechSynthesis)return;try{const S=speechSynthesis;if(o.cut)S.cancel();const u=new SpeechSynthesisUtterance(t);this.vc=this.vc||this.pick();if(this.vc){u.voice=this.vc;u.lang=this.vc.lang}u.rate=o.rate||1.28;u.pitch=o.pitch||.95;u.volume=clamp(this.vol*1.25,0,1);S.speak(u)}catch(e){}}
  hush(){try{speechSynthesis?.cancel()}catch(e){}}
}
