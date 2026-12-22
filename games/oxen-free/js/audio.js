// audio.js: a formant speech synthesiser for the voices, plus every other sound, generated live
/* ---------- speech ---------- */
// phoneme: [F1,F2,F3, voice amp, aspiration, frication amp, frication Hz, frication width, ms]
const PH={IY:[290,2300,3010,1,0,0,0,0,130],IH:[400,2000,2550,1,0,0,0,0,85],EH:[550,1840,2480,1,0,0,0,0,110],AE:[680,1720,2410,1,0,0,0,0,140],AH:[640,1190,2390,1,0,0,0,0,95],AX:[500,1500,2450,.7,0,0,0,0,55],
 AA:[740,1120,2440,1,0,0,0,0,130],AO:[560,840,2410,1,0,0,0,0,140],UH:[440,1020,2240,1,0,0,0,0,90],UW:[310,900,2240,1,0,0,0,0,150],ER:[480,1350,1690,1,0,0,0,0,130],
 W:[290,640,2200,.8,0,0,0,0,70],R:[320,1080,1450,.8,0,0,0,0,65],L:[360,1050,2700,.8,0,0,0,0,65],Y:[270,2250,3000,.8,0,0,0,0,55],N:[260,1500,2500,.5,0,0,0,0,75],M:[250,1000,2200,.5,0,0,0,0,80],NG:[270,2000,2600,.45,0,0,0,0,80],
 V:[250,1100,2080,.45,0,.12,5200,4000,60],Z:[260,1700,2500,.35,0,.35,5600,2200,80],DH:[270,1300,2500,.5,0,.07,5000,4000,40],
 S:[320,1600,2600,0,0,.62,5900,2000,115],F:[320,1100,2200,0,0,.2,5000,6000,100],TH:[320,1400,2500,0,0,.17,5600,6000,95],HH:[0,0,0,0,.5,0,0,0,65],
 T0:[320,1750,2600,0,0,0,0,0,52],T1:[320,1750,2600,0,.12,.6,4800,3000,26],K0:[300,2000,2400,0,0,0,0,0,55],K1:[320,1900,2400,0,.2,.55,2000,1100,30],D0:[260,1700,2600,.18,0,0,0,0,38],D1:[300,1700,2600,.5,0,.35,4200,3000,14],
 B0:[220,900,2200,.18,0,0,0,0,45],B1:[250,1000,2200,.5,0,.1,900,1200,10],G0:[230,1900,2400,.18,0,0,0,0,45],G1:[260,1900,2400,.5,0,.25,1800,1200,16],_:[500,1500,2500,0,0,0,0,0,70]};
const WD={one:'W AH N',two:'T0 T1 UW',three:'TH R IY',four:'F AO R',five:'F AA IH V',six:'S IH K0 K1 S',seven:'S EH V AX N',eight:'EH IY T0 T1',nine:'N AA IH N',ten:'T0 T1 EH N',
 forty:'F AO R D0 T1 IY',fifty:'F IH F T0 T1 IY',sixty:'S IH K0 K1 S T0 T1 IY',seventy:'S EH V AX N T0 T1 IY',eighty:'EH IY D0 T1 IY',ninety:'N AA IH N T0 T1 IY',hundred:'HH AH N D1 R AX D0 D1',a:'AX',
 ready:'R EH D0 D1 IY',or:'AO R',not:'N AA T0 T1',here:'HH IY R',i:'AA IH',come:'K0 K1 AH M',found:'F AA UH N D0 D1',you:'Y UW',olly:'AA L IY',oxen:'AA K0 K1 S AX N',free:'F R IY',marnie:'M AA R N IY',where:'W EH R',are:'AA R',ha:'HH AH',hee:'HH IY',my:'M AA IH',turn:'T0 T1 ER N',still:'S T0 T1 IH L',counting:'K0 K1 AA UH N T0 T1 IH NG'};
const TENS=['','','','','forty','fifty','sixty','seventy','eighty','ninety'],ONES=['','one','two','three','four','five','six','seven','eight','nine'];
const numWords=n=>n>=100?'one hundred':n<10?ONES[n]:TENS[n/10|0]+(n%10?' '+ONES[n%10]:'');
function speak(text,{f0=225,rate=1,scale=1.14,breath=.12,sing=.16,sr=22050,seed=3}={}){
  const seq=[];const ws=text.toLowerCase().split(/\s+/);ws.forEach((w,i)=>{if(w==='_')seq.push('_','_');else seq.push(...(WD[w]||'AH').split(' '));if(i<ws.length-1&&w!=='_')seq.push('_s')});
  const segs=[];let t=0;seq.forEach((p,i)=>{let q=p==='_s'?PH._:PH[p],ms=p==='_s'?18:q[8];if(p==='HH'){const nx=PH[seq[i+1]];q=[nx[0],nx[1],nx[2],0,.5,0,0,0,65]}if(i>=seq.length-3&&q[3]>.6)ms*=1.35;ms/=rate;segs.push({q,t0:t,t1:t+ms/1000});t+=ms/1000});
  const N=((t+.14)*sr)|0,out=new Float32Array(N),rnd=RNG(seed),c=[500,1500,2500,0,0,0,3000,2000];let ph=0,k=0;
  const R=[0,0,0,0,0].map(()=>[0,0,0,0,0]),FR=[0,0],nyq=sr/2;let tilt=0,dc=0,asp=0;
  const setR=(r,f,b)=>{f=Math.min(f,nyq*.92);const C=-Math.exp(-TAU*b/sr),B=2*Math.exp(-Math.PI*b/sr)*Math.cos(TAU*f/sr);r[0]=1-B-C;r[1]=B;r[2]=C};
  const run=(r,x)=>{const y=r[0]*x+r[1]*r[3]+r[2]*r[4];r[4]=r[3];r[3]=y;return y};const fr=[0,0,0,0,0];
  for(let n=0;n<N;n++){const tt=n/sr;while(k<segs.length-1&&tt>segs[k].t1)k++;const s=segs[k].q,end=tt>segs[segs.length-1].t1,kf=1-Math.exp(-1/(sr*.018)),ka=1-Math.exp(-1/(sr*.006));
    for(let j=0;j<3;j++)if(s[j])c[j]+=(s[j]-c[j])*kf;c[3]+=((end?0:s[3])-c[3])*ka;c[4]+=((end?0:s[4])-c[4])*ka;c[5]+=((end?0:s[5])-c[5])*ka*1.6;if(s[6]){c[6]=s[6];c[7]=s[7]}
    if(n%16===0){setR(R[0],c[0]*scale,70);setR(R[1],c[1]*scale,95);setR(R[2],c[2]*scale,140);setR(R[3],3600*scale,240);setR(R[4],4600*scale,320);setR(fr,c[6],c[7])}
    const u=tt/t,f=f0*(1+sing*(Math.sin(Math.min(1,u)*Math.PI*1.1)-.35)*.9+.012*Math.sin(tt*34)+.01*(rnd()-.5));ph+=f/sr;if(ph>=1)ph-=1;
    const g=ph<.6?(3*(ph/.6)**2-2*(ph/.6)**3):ph<.78?1-((ph-.6)/.18)**2:0;const w=rnd()*2-1;
    let v=(g-.42)*c[3]+w*(c[4]*.32+c[3]*breath*(ph<.7?.5:.12));const src=v-tilt*.93;tilt=v;let y=src;for(let j=4;j>=0;j--)y=run(R[j],y);
    y+=run(fr,w)*c[5]*.55;out[n]=y}
  let mx=0;for(const v of out)mx=Math.max(mx,Math.abs(v));for(let n=0;n<N;n++)out[n]=Math.tanh(out[n]/mx*1.15)*.85*Math.min(1,(N-n)/300);return out}

/* ---------- engine ---------- */
const AU={ctx:null,buf:{},loops:{},vol:.8,
 init(){if(this.ctx)return;const C=this.ctx=new(window.AudioContext||window.webkitAudioContext)();
  this.master=C.createGain();this.master.gain.value=this.vol;const cp=C.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=5;cp.attack.value=.004;cp.release.value=.2;this.master.connect(cp);cp.connect(C.destination);
  this.dry=C.createGain();this.dry.connect(this.master);this.rev=C.createConvolver();this.revG=C.createGain();this.revG.gain.value=.5;this.rev.connect(this.revG);this.revG.connect(this.master);
  this.noise=this.mk(2,(t,i,r)=>r()*2-1);let b=0;this.brown=this.mk(4,(t,i,r)=>{b=(b+(r()*2-1)*.03)*.996;return b*5});
  this.setRoom(1.1,.4);this.humInit();this.musicInit()},
 mk(sec,fn){const C=this.ctx,n=(sec*C.sampleRate)|0,b=C.createBuffer(1,n,C.sampleRate),d=b.getChannelData(0),r=RNG(77);for(let i=0;i<n;i++)d[i]=fn(i/C.sampleRate,i,r);return b},
 setRoom(len,wet,bright=.5){const C=this.ctx;if(!C)return;const n=(len*C.sampleRate)|0,b=C.createBuffer(2,n,C.sampleRate),r=RNG(9);for(let c=0;c<2;c++){const d=b.getChannelData(c);let lp=0;for(let i=0;i<n;i++){const t=i/n,k=lerp(.05,.05+bright*.7,(1-t)**2);lp+=((r()*2-1)-lp)*k;d[i]=lp*(1-t)**3*(i<400?i/400:1)*1.6}}this.rev.buffer=b;this.revG.gain.value=wet},
 // one shot. o: vol, rate, pos, lp, wet, delay
 play(buf,o={}){const C=this.ctx;if(!C||!buf)return null;const s=C.createBufferSource();s.buffer=buf;s.playbackRate.value=o.rate??1;s.loop=!!o.loop;const g=C.createGain();g.gain.value=o.vol??1;let n=s;
  let f=null;if(o.lp||o.pos){f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=o.lp??18000;n.connect(f);n=f}n.connect(g);let p=null;
  if(o.pos){p=this.pan(o.pos,o.ref??1.8,o.roll??1.25);g.connect(p);p.connect(this.dry);const w=C.createGain();w.gain.value=o.wet??.55;p.connect(w);w.connect(this.rev)}else{g.connect(this.dry);if(o.wet){const w=C.createGain();w.gain.value=o.wet;g.connect(w);w.connect(this.rev)}}
  s.start(C.currentTime+(o.delay??0),o.off??0);return{s,g,f,p,stop(t=.15){try{g.gain.setTargetAtTime(0,C.currentTime,t/3);s.stop(C.currentTime+t*2)}catch(e){}},move(v){if(p){p.positionX.setTargetAtTime(v.x,C.currentTime,.04);p.positionY.setTargetAtTime(v.y,C.currentTime,.04);p.positionZ.setTargetAtTime(v.z,C.currentTime,.04)}}}},
 pan(v,ref,roll){const p=this.ctx.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=ref;p.rolloffFactor=roll;p.maxDistance=90;p.positionX.value=v.x;p.positionY.value=v.y;p.positionZ.value=v.z;return p},
 listen(pos,dir){const l=this.ctx?.listener;if(!l)return;const t=this.ctx.currentTime;if(l.positionX){l.positionX.setTargetAtTime(pos.x,t,.02);l.positionY.setTargetAtTime(pos.y,t,.02);l.positionZ.setTargetAtTime(pos.z,t,.02);l.forwardX.setTargetAtTime(dir.x,t,.02);l.forwardY.setTargetAtTime(dir.y,t,.02);l.forwardZ.setTargetAtTime(dir.z,t,.02);l.upX.value=0;l.upY.value=1;l.upZ.value=0}else{l.setPosition(pos.x,pos.y,pos.z);l.setOrientation(dir.x,dir.y,dir.z,0,1,0)}},
 // cached synthesised sounds
 get(name){if(!this.ctx)return null;if(this.buf[name])return this.buf[name];const f=SND[name];return this.buf[name]=f?f(this):null},
 say(text,o={}){if(!this.ctx)return null;const key='say:'+text+(o.f0||'')+(o.r||'');let b=this.buf[key];if(!b){const d=speak(text,{f0:o.f0??225,rate:o.r??1,scale:o.scale??1.14,breath:o.breath??.16,sing:o.sing??.16});b=this.ctx.createBuffer(1,d.length,22050);b.getChannelData(0).set(d);this.buf[key]=b}return this.play(b,o)},
 sfx(name,o={}){return this.play(this.get(name),o)},
 // the lamps' hum
 humInit(){const C=this.ctx;this.humG=C.createGain();this.humG.gain.value=0;const f=C.createBiquadFilter();f.type='bandpass';f.frequency.value=480;f.Q.value=.35;this.humG.connect(this.master);f.connect(this.humG);
  for(const[fr,g,ty]of[[60,.5,'sine'],[120,.42,'sawtooth'],[120.7,.25,'sawtooth'],[240.4,.12,'square'],[361,.05,'square']]){const o=C.createOscillator(),q=C.createGain();o.type=ty;o.frequency.value=fr;q.gain.value=g;o.connect(q);q.connect(ty==='sine'?this.humG:f);o.start()}
  this.airG=C.createGain();this.airG.gain.value=0;const a=C.createBufferSource();a.buffer=this.brown;a.loop=true;const l=this.airF=C.createBiquadFilter();l.type='lowpass';l.frequency.value=260;a.connect(l);l.connect(this.airG);this.airG.connect(this.master);a.start()},
 hum(v,air,af){if(!this.ctx)return;const t=this.ctx.currentTime;this.humG.gain.setTargetAtTime(v,t,.05);this.airG.gain.setTargetAtTime(air,t,.4);if(af)this.airF.frequency.setTargetAtTime(af,t,.6)},
 // dread: a slow cluster that tightens. chase: a pulse and scraped strings
 musicInit(){const C=this.ctx;this.dreadG=C.createGain();this.dreadG.gain.value=0;this.dreadG.connect(this.master);this.dreadG.connect(this.rev);const lf=this.dreadF=C.createBiquadFilter();lf.type='lowpass';lf.frequency.value=300;lf.connect(this.dreadG);
  for(const[f,g]of[[36.7,.5],[38.9,.4],[55.1,.3],[73.9,.2],[77.8,.18],[110.4,.08],[116.5,.08]]){const o=C.createOscillator(),q=C.createGain(),l=C.createOscillator(),lg=C.createGain();o.type='sawtooth';o.frequency.value=f;q.gain.value=g*.4;l.frequency.value=.05+f*.0013;lg.gain.value=g*.28;l.connect(lg);lg.connect(q.gain);o.connect(q);q.connect(lf);o.start();l.start()}
  this.chaseG=C.createGain();this.chaseG.gain.value=0;this.chaseG.connect(this.master);const bp=C.createBiquadFilter();bp.type='bandpass';bp.frequency.value=900;bp.Q.value=.7;const tr=C.createGain();tr.gain.value=.5;const tl=C.createOscillator(),tg=C.createGain();tl.type='square';tl.frequency.value=9.3;tg.gain.value=.42;tl.connect(tg);tg.connect(tr.gain);tl.start();bp.connect(tr);tr.connect(this.chaseG);
  this.chaseO=[466,493.9,523.3,698.5,740,1318].map((f,i)=>{const o=C.createOscillator(),q=C.createGain();o.type='sawtooth';o.frequency.value=f;q.gain.value=[.1,.1,.09,.06,.06,.03][i];o.connect(q);q.connect(bp);o.start();o.f0=f;return o});this.beatT=0},
 mood(dread,chase,dt){if(!this.ctx)return;const t=this.ctx.currentTime;this.dreadG.gain.setTargetAtTime(dread*.34,t,.5);this.dreadF.frequency.setTargetAtTime(120+dread*620,t,.5);this.chaseG.gain.setTargetAtTime(chase*.2,t,chase>.1?.06:.5);
  for(const o of this.chaseO)o.detune.setTargetAtTime(Math.sin(t*1.7+o.f0)*28+chase*60,t,.2);this.beatT-=dt;const h=Math.max(dread*.8,chase);if(h>.25&&this.beatT<=0){this.beatT=lerp(1.05,.4,h);this.sfx('heart',{vol:h*.95});rumble(h*.35,h*.5,70);if(chase>.3)this.sfx('drum',{vol:chase*.8})}}
};
const env=(t,a,d)=>t<a?t/a:Math.exp(-(t-a)/d);
const SND={
 heart:A=>A.mk(.5,t=>(Math.sin(TAU*(52*t-20*t*t))*env(t,.008,.06)+(t>.19?Math.sin(TAU*(46*(t-.19)))*env(t-.19,.008,.07)*.75:0))*.9),
 drum:A=>A.mk(.5,(t,i,r)=>Math.sin(TAU*(70*t-60*t*t))*env(t,.003,.1)+(r()*2-1)*env(t,.002,.02)*.3),
 step0:A=>A.stepBuf(700,.05,.5),step1:A=>A.stepBuf(2600,.028,.9),step3:A=>A.stepBuf(1300,.03,.8),
 step2:A=>{let l=0,b=0;return A.mk(.5,(t,i,r)=>{const n=r()*2-1,f=.06+.25*Math.abs(Math.sin(t*38+Math.sin(t*90)));l+=(n-l)*f;b+=(l-b)*.02;return(l-b)*env(t,.02,.11)*1.7+Math.sin(TAU*(420*t+900*t*t))*env(Math.max(0,t-.06),.02,.03)*.12*(t>.06)})},
 stomp:A=>{let l=0;return A.mk(.6,(t,i,r)=>{l+=((r()*2-1)-l)*.09;return Math.sin(TAU*(58*t-30*t*t))*env(t,.004,.07)*.9+l*env(t,.004,.05)*1.6+(r()*2-1)*.05*env(Math.max(0,t-.12),.06,.09)*(t>.12)})},
 growl:A=>{let l=0,p=0;return A.mk(1.8,(t,i,r)=>{p+=(62+22*Math.sin(t*5)+30*t)/A.ctx.sampleRate;l+=((r()*2-1)-l)*.2;return Math.tanh((((p%1)*2-1)*(1+.6*Math.sin(TAU*27*t))+l*1.6)*env(t,.15,.6)*1.4)*.8})},
 shriek:A=>{let p=0,q=0,l=0,m=0;return A.mk(1.7,(t,i,r)=>{const f=680+520*Math.min(1,t*9)+130*Math.sin(t*61)+90*Math.sin(t*143);p+=f/A.ctx.sampleRate;q+=(f*1.41+60*Math.sin(t*211))/A.ctx.sampleRate;const n=r()*2-1;l+=(n-l)*.55;m+=(l-m)*.12;return Math.tanh((((p%1)*2-1)*.8+((q%1)*2-1)*.7+(l-m)*2.2)*env(t,.006,.55)*2.6)*.95})},
 sting:A=>{const ph=[0,0,0,0,0];return A.mk(2.6,(t,i,r)=>{let s=0;[233,247,349,370,523].forEach((f,j)=>{ph[j]+=(f+Math.sin(t*31+j)*7)/A.ctx.sampleRate;s+=((ph[j]%1)*2-1)});return Math.tanh(s*.45*env(t,.015,.6)+Math.sin(TAU*(48*t))*env(t,.004,.4))*.8})},
 bell:A=>A.mk(.09,t=>0),
 ring:A=>A.mk(4,t=>{const on=t<.9||(t>1.15&&t<2.05);if(!on)return 0;const u=t%(1/22),e=Math.exp(-u*42);return(Math.sin(TAU*1330*t)+.7*Math.sin(TAU*1662*t)+.35*Math.sin(TAU*3310*t))*e*.3}),
 dial:A=>A.mk(2,t=>(Math.sin(TAU*350*t)+Math.sin(TAU*440*t))*.14),
 line:A=>{let l=0;return A.mk(3,(t,i,r)=>{const n=r()*2-1;l+=(n-l)*.3;return(l*.12+(r()>.9993?n:0)*.5+Math.sin(TAU*60*t)*.05)*Math.min(1,t*5)*Math.min(1,(3-t)*4)})},
 click:A=>A.mk(.06,(t,i,r)=>(r()*2-1)*env(t,.001,.006)*.9+Math.sin(TAU*1900*t)*env(t,.001,.004)*.4),
 paper:A=>{let l=0;return A.mk(.5,(t,i,r)=>{const n=r()*2-1;l+=(n-l)*.35;return(n-l)*(.25+.75*Math.abs(Math.sin(t*41)*Math.sin(t*23)))*env(t,.03,.13)*.6})},
 door:A=>{let l=0,p=0;return A.mk(1.4,(t,i,r)=>{l+=((r()*2-1)-l)*.12;p+=(190+80*Math.sin(t*7)+Math.sin(t*53)*30)/A.ctx.sampleRate;return Math.sin(TAU*70*t)*env(t,.003,.09)+l*env(t,.003,.09)*1.4+((p%1)*2-1)*.09*env(Math.max(0,t-.2),.25,.3)*(t>.2)})},
 creak:A=>{let p=0;return A.mk(1.1,t=>{p+=(140+260*t+60*Math.sin(t*19))/A.ctx.sampleRate;return(Math.pow(Math.abs(Math.sin(Math.PI*p)),18)*2-.4)*env(t,.1,.35)*.4})},
 breaker:A=>{let l=0;return A.mk(1.6,(t,i,r)=>{l+=((r()*2-1)-l)*.3;return Math.tanh(Math.sin(TAU*(64*t-20*t*t))*env(t,.002,.28)*1.6+l*env(t,.001,.05)*3)*.9+Math.sin(TAU*118*t)*.1*env(t,.2,.4)})},
 zap:A=>A.mk(.35,(t,i,r)=>(r()*2-1)*(Math.sin(t*700)>.2?1:0)*env(t,.002,.07)*.7),
 valve:A=>{let p=0,l=0;return A.mk(1.3,(t,i,r)=>{p+=(520+190*Math.sin(t*4.4)+40*Math.sin(t*77))/A.ctx.sampleRate;l+=((r()*2-1)-l)*.2;return(Math.pow(Math.abs(Math.sin(Math.PI*p)),9)*1.4-.35)*.4*env(t,.18,.5)+l*.35*env(t,.1,.5)})},
 drain:A=>{let l=0,b=0;return A.mk(5,(t,i,r)=>{l+=((r()*2-1)-l)*(.05+.03*Math.sin(t*9));b+=(l-b)*.005;return(l-b)*3*(.6+.4*Math.sin(t*13+3*Math.sin(t*5)))*Math.min(1,t*2)*Math.min(1,(5-t)*.8)})},
 drip:A=>A.mk(.25,t=>Math.sin(TAU*(700*t+2600*t*t))*env(t,.002,.03)*.5),
 fall:A=>{let l=0;return A.mk(3,(t,i,r)=>{l+=((r()*2-1)-l)*(.02+.12*t/3);return l*3*Math.min(1,t*1.4)*Math.min(1,(3-t)*4)+Math.sin(TAU*(220*t-34*t*t))*.12*Math.min(1,(3-t)*4)})},
 rip:A=>{let l=0;return A.mk(1.3,(t,i,r)=>{const n=Math.sin(Math.floor(t*(3000-1500*t))*12.9898)*43758.5;const c=(n-Math.floor(n))*2-1;l+=(c-l)*.6;return Math.tanh(l*1.8*env(t,.002,.4)+Math.sin(TAU*46*t)*env(t,.002,.3))*.8})},
 thud:A=>A.mk(.7,(t,i,r)=>Math.sin(TAU*(54*t-26*t*t))*env(t,.003,.13)*1.1+(r()*2-1)*env(t,.002,.02)*.3),
 breath:A=>{let l=0,b=0;return A.mk(1.7,(t,i,r)=>{const k=t<.7?.32:.2;l+=((r()*2-1)-l)*k;b+=(l-b)*.05;const e=t<.75?Math.sin(t/.75*Math.PI):Math.sin((t-.75)/.95*Math.PI)*.7;return(l-b)*e*.5})},
 gasp:A=>{let l=0,b=0;return A.mk(.7,(t,i,r)=>{l+=((r()*2-1)-l)*(.3+t*.4);b+=(l-b)*.08;return(l-b)*env(t,.18,.13)*.9})},
 lift:A=>{let l=0;return A.mk(4,(t,i,r)=>{l+=((r()*2-1)-l)*.06;return(Math.sin(TAU*49*t)*.4+Math.tanh(Math.sin(TAU*98.5*t)*2)*.18+l*.9*(1+.5*Math.sin(TAU*3*t)))*Math.min(1,t*4)*Math.min(1,(4-t)*4)*.7})},
 ding:A=>A.mk(2.2,t=>(Math.sin(TAU*1046*t)+.5*Math.sin(TAU*2093*t)+.25*Math.sin(TAU*3142*t))*env(t,.002,.45)*.4),
 whisper:A=>{let l=0,b=0;return A.mk(2.6,(t,i,r)=>{const n=r()*2-1,c=.18+.16*Math.sin(t*11+3*Math.sin(t*5.3));l+=(n-l)*c;b+=(l-b)*.1;const sy=Math.pow(Math.abs(Math.sin(t*6.2+Math.sin(t*3))),1.6);return(l-b)*sy*Math.min(1,t*2)*Math.min(1,(2.6-t)*2)*.9})},
 // Olly's tune: a small music box, slightly flat
 box:A=>{const seq=[[0,72],[.42,76],[.84,79],[1.26,76],[1.68,77],[2.1,74],[2.94,71],[3.36,74],[3.78,77],[4.2,74],[4.62,76],[5.04,72],[6.1,79],[6.6,78.6],[7.3,71]];return A.mk(9.5,t=>{let s=0;for(const[a,n]of seq){const u=t-a;if(u<0||u>2.4)continue;const f=440*2**((n-69)/12)*(1-.004*Math.sin(t*2.1));s+=(Math.sin(TAU*f*u)+.45*Math.sin(TAU*f*3.01*u)*Math.exp(-u*7)+.2*Math.sin(TAU*f*5.4*u)*Math.exp(-u*16))*Math.exp(-u*2.3)*Math.min(1,u*400)}return s*.24})},
};
AU.stepBuf=function(fc,d,hard){let l=0;const k=1-Math.exp(-TAU*fc/this.ctx.sampleRate);return this.mk(.22,(t,i,r)=>{l+=((r()*2-1)-l)*k;return Math.sin(TAU*(88*t-90*t*t))*env(t,.003,.03)*.5+l*env(t,.004,d)*hard*1.8+l*env(Math.max(0,t-.07),.004,d*.8)*.5*(t>.07)})};
