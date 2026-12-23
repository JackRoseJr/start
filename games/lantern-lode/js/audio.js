/* ---------- Sound: everything is synthesised, music included ---------- */
const Snd = (() => {
  let ac, sfx, mus, verb, noise, timer, step = 0, nextT = 0; const S = { sfx:.8, music:.55, track:0 };
  const TRACKS = [
    { name:'Lamp Oil', bpm:104, root:45, scale:[0,2,3,5,7,9,10], swing:.16, chords:[0,0,3,3,5,4,0,4],
      mel:[4,null,6,7,null,6,4,null, 2,null,3,4,null,null,1,null, 5,null,7,8,null,7,5,4, 3,null,5,null,4,null,null,null, 7,null,6,null,4,2,null,4, 6,5,null,3,null,1,null,null, 0,null,2,4,null,3,2,null, 1,null,null,-1,0,null,null,null] },
    { name:'Drip Line', bpm:84, root:50, scale:[0,2,4,7,9], swing:0, chords:[0,3,1,4,0,3,2,0],
      mel:[5,null,null,7,null,null,6,null, 4,null,null,null,3,null,null,null, 6,null,null,8,null,7,null,null, 5,null,4,null,null,null,2,null, 3,null,null,5,null,null,7,null, 9,null,null,8,null,null,6,null, 5,null,3,null,4,null,null,null, 2,null,null,null,null,null,null,null] },
    { name:'Deep Shift', bpm:132, root:40, scale:[0,1,3,5,7,8,10], swing:0, chords:[0,0,5,5,3,3,1,4],
      mel:[7,null,7,null,8,null,7,5, null,4,null,5,null,null,4,null, 5,null,5,null,7,null,5,4, null,2,null,4,null,null,null,null, 9,null,null,8,null,7,null,5, 7,null,null,5,null,4,null,2, 1,null,1,2,null,4,null,1, 3,null,2,null,4,null,null,null] }];
  function init() {
    if (ac) { ac.resume?.(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A();
    const comp = ac.createDynamicsCompressor(); comp.connect(ac.destination); sfx = ac.createGain(); mus = ac.createGain(); sfx.connect(comp); mus.connect(comp);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i=0;i<d.length;i++) d[i] = Math.random()*2-1;
    const ir = ac.createBuffer(2, ac.sampleRate*2.2, ac.sampleRate); for (let c=0;c<2;c++) { const q=ir.getChannelData(c); for (let i=0;i<q.length;i++) q[i]=(Math.random()*2-1)*Math.pow(1-i/q.length,3.2); }
    verb = ac.createConvolver(); verb.buffer = ir; const vg = ac.createGain(); vg.gain.value = .32; verb.connect(vg); vg.connect(comp); const s1=ac.createGain(), s2=ac.createGain(); s1.gain.value=.5; s2.gain.value=.4; sfx.connect(s1); s1.connect(verb); mus.connect(s2); s2.connect(verb);
    vol(); nextT = ac.currentTime + .1; timer = setInterval(tick, 60);
  }
  const vol = () => { if (ac) { sfx.gain.value = S.sfx*.9; mus.gain.value = S.track < 0 ? 0 : S.music*.42; } };
  const tone = (f,t,d,v,type='sine',to=sfx,slide) => { const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.setValueAtTime(f,t); if (slide) o.frequency.exponentialRampToValueAtTime(slide,t+d); g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(v,t+.004); g.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(g); g.connect(to); o.start(t); o.stop(t+d+.02); };
  const hiss = (t,d,v,f,q=1,type='bandpass',to=sfx) => { const s=ac.createBufferSource(), b=ac.createBiquadFilter(), g=ac.createGain(); s.buffer=noise; b.type=type; b.frequency.value=f; b.Q.value=q; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0001,t+d); s.connect(b); b.connect(g); g.connect(to); s.start(t,Math.random()*.5,d+.05); };
  const hz = m => 440*Math.pow(2,(m-69)/12);
  const note = (T,d,o=0) => { const n=T.scale.length; return T.root+12*(o+Math.floor(d/n))+T.scale[((d%n)+n)%n]; };
  function tick() {
    if (!ac || ac.state !== 'running') { if (ac) nextT = Math.max(nextT, ac.currentTime+.05); return; }
    if (S.track < 0) { nextT = ac.currentTime + .1; return; }
    const T = TRACKS[S.track], e = 30/T.bpm;           // one step is an eighth note
    if (nextT < ac.currentTime) nextT = ac.currentTime + .05;
    while (nextT < ac.currentTime + .22) {
      const i = step % 64, bar = (step >> 3) % 8, b = step % 8, t = nextT + (b % 2 ? e*T.swing : 0), ch = T.chords[bar], lap = Math.floor(step/64) % 4;
      const m = T.mel[i]; if (m !== null && lap !== 3) { const f=hz(note(T,m,2)); tone(f,t,.55,.2,'triangle',mus); tone(f*2,t,.18,.06,'sine',mus); tone(f*4.01,t,.06,.03,'sine',mus); }
      if (b % 4 === 0 || (b === 3 && T.bpm > 100)) { tone(hz(note(T,ch,0)),t,e*2.6,.34,'triangle',mus); tone(hz(note(T,ch,0)),t,e*1.5,.09,'square',mus); }
      if (b === 2 || b === 6 || (lap === 3 && b % 2)) [0,2,4].forEach((k,j)=>tone(hz(note(T,ch+k,1)),t+j*.012,.32,.07,'triangle',mus));
      if (T.bpm > 100) { if (b === 0 || b === 5) tone(96,t,.16,.42,'sine',mus,42); if (b === 4) { hiss(t,.11,.16,1900,.8,'bandpass',mus); tone(420,t,.05,.06,'square',mus,240); } hiss(t,.035,b%2?.035:.06,8200,1,'highpass',mus); } else if (b === 0 || b === 5) tone(1500+Math.random()*900,t,.07,.05,'sine',mus,2900);
      nextT += e; step++;
    }
  }
  const go = fn => (...a) => { if (ac && ac.state === 'running' && S.sfx > 0) fn(ac.currentTime+.002, ...a); };
  return { S, TRACKS, init, vol, pause:p=>{ if (ac) p ? ac.suspend() : ac.resume(); },
    move:go(t=>{ hiss(t,.03,.16,2600,3); tone(520,t,.03,.05,'sine'); }), rotate:go(t=>{ tone(1250,t,.05,.08,'triangle',sfx,1650); hiss(t,.03,.1,4200,3); }), tick:go(t=>hiss(t,.015,.05,3000,4)),
    lock:go((t,h)=>{ const k=h?1.5:1; tone(170,t,.13,.32*k,'sine',sfx,70); hiss(t,.05,.24*k,1500,1.2); tone(2300+Math.random()*500,t,.05,.05,'sine'); }), land:go(t=>{ hiss(t,.05,.14,1100,1.4); tone(240,t,.06,.1,'sine',sfx,130); }),
    clear:go((t,chain,bugs)=>{ const base=72+Math.min(9,chain-1)*2; [0,4,7,12].forEach((n,i)=>{ tone(hz(base+n),t+i*.045,.6,.15,'sine'); tone(hz(base+n)*2.76,t+i*.045,.22,.04,'sine'); }); for (let i=0;i<7;i++) tone(2400+Math.random()*4200,t+Math.random()*.16,.12+Math.random()*.2,.035,'sine'); hiss(t,.22,.2,5200,.8); if (bugs) tone(620+chain*60,t+.1,.16,.1,'square',sfx,1100+chain*70); }),
    clang:go(t=>{ [523,1318,2093,3331].forEach((f,i)=>tone(f,t,.5-i*.08,.1,i?'sine':'triangle')); hiss(t,.05,.2,3400,1); }), creep:go(t=>{ tone(210,t,.22,.09,'sine',sfx,330); hiss(t,.2,.06,700,2); }), kick:go(t=>{ tone(120,t,.2,.3,'sine',sfx,55); hiss(t,.18,.26,700,.8); }), rubble:go(t=>{ for (let i=0;i<4;i++) { hiss(t+i*.07,.2,.25,500+i*160,.8); tone(110-i*9,t+i*.07,.16,.2,'sine',sfx,50); } }),
    stash:go(t=>{ tone(880,t,.09,.09,'triangle',sfx,1320); hiss(t+.05,.06,.14,3000,3); }), flare:go(t=>{ hiss(t,.6,.2,4800,.6,'highpass'); tone(200,t,.4,.12,'sawtooth',sfx,700); }), blast:go(t=>{ tone(110,t,.8,.7,'sine',sfx,28); hiss(t,.9,.6,420,.5,'lowpass'); hiss(t,.25,.35,2200,.6); }),
    beam:go(t=>{ [0,7,12,19,24].forEach((n,i)=>tone(hz(79+n),t+i*.03,.5,.09,'sine')); hiss(t,.4,.16,7000,.7,'highpass'); }), won:go(t=>[0,4,7,11,14,19].forEach((n,i)=>{ tone(hz(67+n),t+i*.1,.9,.16,'triangle'); tone(hz(67+n)*2,t+i*.1,.5,.05); })), lost:go(t=>[0,-3,-7,-12].forEach((n,i)=>tone(hz(57+n),t+i*.2,.7,.2,'triangle'))), ui:go(t=>{ tone(700,t,.05,.08,'triangle',sfx,950); }), go:go(t=>{ tone(523,t,.12,.12,'triangle'); tone(784,t+.1,.25,.12,'triangle'); }) };
})();
