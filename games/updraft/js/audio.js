// Every sound is synthesised, including the original groove.
let A=null,out,mus,sfx,crowdG,crowdF,nb,on={music:true,sfx:true},seq=null,step=0,nextT=0,heat=0;
const N=(d)=>{const s=A.createBufferSource();s.buffer=nb;s.loop=true;s.start(A.currentTime,Math.random()*1.5);s.stop(A.currentTime+d+.05);return s};
const env=(g,t,a,p,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
const F=(type,f,q=1)=>{const n=A.createBiquadFilter();n.type=type;n.frequency.value=f;n.Q.value=q;return n};
function tone(f0,f1,d,v,type='sine',t=A.currentTime,dst=sfx,a=.003){const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);env(g,t,a,v,d);o.connect(g).connect(dst);o.start(t);o.stop(t+d+a+.05)}
function noise(d,v,type,f0,f1,q=1,a=.004,dst=sfx,t=A.currentTime){const s=N(d+a+(t-A.currentTime)),g=A.createGain(),f=F(type,f0,q);f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);env(g,t,a,v,d);s.connect(f).connect(g).connect(dst)}
export const sound={
  start(){if(A){A.resume?.();return}try{A=new(window.AudioContext||window.webkitAudioContext)()}catch{return}
    const c=A.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=5;c.connect(A.destination);out=A.createGain();out.gain.value=.85;out.connect(c);mus=A.createGain();mus.gain.value=on.music?.34:0;mus.connect(out);sfx=A.createGain();sfx.gain.value=on.sfx?.9:0;sfx.connect(out);
    nb=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    crowdG=A.createGain();crowdG.gain.value=.03;for(const[f,q,v]of[[420,.7,1],[950,1.1,.6],[1900,1.4,.22]]){const s=A.createBufferSource();s.buffer=nb;s.loop=true;s.playbackRate.value=.7+Math.random()*.4;const b=F('bandpass',f,q),g=A.createGain();g.gain.value=v;s.connect(b).connect(g).connect(crowdG);s.start()}crowdG.connect(sfx);
    const w=A.createBufferSource();w.buffer=nb;w.loop=true;const wf=F('lowpass',260),wg=A.createGain();wg.gain.value=.05;w.connect(wf).connect(wg).connect(sfx);w.start();
    nextT=A.currentTime+.1;seq=setInterval(tick,60)},
  set(k,v){on[k]=v;if(A)(k==='music'?mus:sfx).gain.setTargetAtTime(v?(k==='music'?.34:.9):0,A.currentTime,.05)},
  pause(p){if(A)p?A.suspend():A.resume()},
  heat(v){heat=v},
  crowd(v){if(!A)return;const g=crowdG.gain,t=A.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(.03+v*.32,t,.07);g.setTargetAtTime(.035,t+.5+v*1.1,.9)},
  play(k,v=1){if(!A||!on.sfx)return;const r=.94+Math.random()*.12;({
    dribble:()=>{tone(150*r,58,.11,.42*v);noise(.03,.12*v,'lowpass',1400,500)},
    swish:()=>{noise(.2,.42,'bandpass',4200,1500,1.2,.02);noise(.12,.2,'highpass',5200,3000,1,.05)},
    rim:()=>{for(const f of[523,1187,1741,2630])tone(f*r,f*r*.985,.24,.07*v,'triangle');noise(.05,.16*v,'bandpass',1800,900)},
    glass:()=>{tone(210,130,.13,.36);noise(.08,.2,'lowpass',900,300)},
    dunk:()=>{tone(95,34,.42,.95);noise(.22,.6,'lowpass',2400,180);for(const f of[311,466,933,1480])tone(f*r,f*.98,.6,.075,'triangle');noise(.3,.3,'bandpass',3600,1300,1,.03)},
    launch:()=>{noise(.75,.55,'bandpass',260,2400,.9,.12);tone(90,330,.5,.16,'sine')},
    vent:()=>noise(.9,.1,'bandpass',180,620,.8,.3),
    hop:()=>noise(.09,.12,'bandpass',900,2200,1),squeak:()=>tone(1500*r,2300*r,.06,.035,'triangle'),
    pass:()=>noise(.13,.2,'bandpass',900,2600,1,.02),catch:()=>{noise(.04,.24,'lowpass',1300,400);tone(170,90,.05,.2)},
    swipe:()=>noise(.12,.16,'bandpass',1600,700,1.2,.02),hit:()=>{tone(120,42,.2,.7);noise(.1,.42,'lowpass',1400,240)},
    block:()=>{tone(260,70,.16,.6,'triangle');noise(.09,.55,'lowpass',3000,400)},
    good:()=>{tone(784,790,.09,.1,'triangle');tone(1175,1180,.16,.1,'triangle',A.currentTime+.07)},
    tail:()=>{[392,494,587,784,988].forEach((f,i)=>tone(f,f*1.004,.28,.13,'sawtooth',A.currentTime+i*.065));noise(1.1,.35,'bandpass',300,3800,.8,.3)},
    horn:()=>{for(const f of[233,294,349])tone(f,f*.995,.95,.12,'sawtooth',A.currentTime,sfx,.02)},
    whistle:()=>{tone(2300,2250,.3,.1,'square')},ui:()=>tone(660,880,.05,.09,'triangle'),go:()=>{tone(440,445,.09,.12,'triangle');tone(660,668,.09,.12,'triangle',A.currentTime+.08);tone(990,1000,.2,.12,'triangle',A.currentTime+.16)}
  })[k]?.()}
};
// sixteen-step pattern in D dorian, 104 bpm with a light swing
const K='x..x..x...x..x..',S='....x.......x..x',H='x.xxx.xxx.xxx.xx',root=[38,38,43,41],bass=[0,-9,12,-9,0,-9,-9,7,-9,10,-9,0,12,-9,7,5],chords=[[62,65,69,72],[62,65,67,72],[59,62,67,71],[60,65,69,72]];
const mt=n=>440*2**((n-69)/12);
function tick(){if(!A||A.state!=='running')return;while(nextT<A.currentTime+.16){if(on.music)beat(step,nextT);const s=60/104/4;nextT+=step%2?s*.88:s*1.12;step=(step+1)%128}}
function beat(n,t){const i=n%16,b=(n>>4)%4,sec=n>>6;
  if(K[i]==='x')tone(140,42,.2,.85,'sine',t,mus);if(S[i]==='x'){noise(.13,.5,'bandpass',1900,1300,.8,.002,mus,t);tone(210,150,.07,.24,'triangle',t,mus)}
  if(H[i]==='x')noise(i%4===2?.09:.03,.13,'highpass',8200,7600,1,.001,mus,t);
  if(bass[i]>-9){const f=mt(root[b]+bass[i]),o=A.createOscillator(),g=A.createGain(),q=F('lowpass',1100+heat*900,6);o.type='sawtooth';o.frequency.value=f;q.frequency.setValueAtTime(1000+heat*1400,t);q.frequency.exponentialRampToValueAtTime(180,t+.2);env(g,t,.004,.42,.2);o.connect(q).connect(g).connect(mus);o.start(t);o.stop(t+.3)}
  if([2,6,11].includes(i))for(const c of chords[b])tone(mt(c),mt(c),.12,.075,'square',t,mus);
  if(sec&&[0,3,6,10,12].includes(i)){const m=[74,77,79,81,84,79,77,72][(i+b*3+sec)%8];tone(mt(m),mt(m)*1.003,.22,.085,'triangle',t,mus)}
  if(heat>.5&&i%2===0)noise(.05,.16,'bandpass',5200,4200,2,.001,mus,t)}
