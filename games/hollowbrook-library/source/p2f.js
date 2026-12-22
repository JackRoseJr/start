/* ================= PART 2F: MUSIC, CATALOG CABINET, GUIDE LINE, LIBRARIAN VISITS ================= */
g1.add(targetBox);g1.add(beacon);g1.add(hoverBox);

/* ---------- 50 ORIGINAL COOL JAZZ SONGS, 64 BARS EACH ---------- */
const SONGT=['Velvet Elevator','Low Tide Lounge','Marble Hallway','Cardigan Weather','Smoke Without Fire','Slow Lemonade','The Quiet Quarter','Amber Crosswalk','Brushed Steel Blues','Late Bus to Nowhere','Rooftop Radiator','Paperback Rain','Soft Landing','Two Sugars','Foggy Bottom Stroll','Corner Booth','Mondays in Blue Ink','Cool Water Table','Window Seat','Lantern Row','Satin Sidewalk','Half-Moon Diner','Nightcap Etude','Dust on the Piano','Honey and Static','Snow on the Awning','A Quiet Parking Lot','Terrace at Ten','Understudy','Coffee Ring','Turning Pages Slowly','Streetlight Ledger','The Long Corridor','Moth Around a Lamp','Pocket Watch Blues','Gray Umbrella','Third Floor Shuffle','Glass Door Bossa','Between Stations','Linen and Smoke','Dimmer Switch','Rain Check','Old Radio Weather','Cufflink Waltz','Last Train Tuesday','Somewhere Past Eleven','Chalk Dust Ballad','Quiet Avenue','Minor Detour','Last Call at the Library'];
const KN=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
const INST=[{n:'Alto Sax',k:'wind',w:'sawtooth',cut:2600,q:1.4,vib:5.4,vd:.007,att:.035,rel:.12,br:.05,lo:57,hi:81,gain:.5},
{n:'Tenor Sax',k:'wind',w:'sawtooth',cut:1800,q:1.2,vib:5,vd:.008,att:.04,rel:.14,br:.06,lo:48,hi:74,gain:.55},
{n:'Soprano Sax',k:'wind',w:'sawtooth',cut:3400,q:1.6,vib:5.8,vd:.006,att:.03,rel:.1,br:.04,lo:64,hi:88,gain:.42},
{n:'Muted Trumpet',k:'wind',w:'square',cut:2200,q:6,vib:5.2,vd:.005,att:.02,rel:.08,br:.02,lo:60,hi:84,gain:.3},
{n:'Flugelhorn',k:'wind',w:'triangle',cut:1500,q:1,vib:5,vd:.007,att:.05,rel:.14,br:.03,lo:57,hi:80,gain:.8},
{n:'Clarinet',k:'wind',w:'square',cut:1300,q:.8,vib:4.8,vd:.004,att:.03,rel:.1,br:.03,lo:55,hi:86,gain:.36},
{n:'Flute',k:'wind',w:'sine',cut:5000,q:.5,vib:5.5,vd:.008,att:.06,rel:.12,br:.09,lo:67,hi:94,gain:.85},
{n:'Trombone',k:'wind',w:'sawtooth',cut:1100,q:1,vib:4.6,vd:.006,att:.05,rel:.14,br:.04,lo:46,hi:72,gain:.5},
{n:'Vibraphone',k:'vib',lo:60,hi:89,gain:.8},{n:'Piano',k:'pno',lo:48,hi:84,gain:.8},{n:'Electric Piano',k:'ep',lo:50,hi:84,gain:.8},
{n:'Nylon Guitar',k:'gtr',lo:50,hi:82,gain:.7},{n:'Upright Bass',k:'bass',lo:36,hi:62,gain:.95}];
const QS={maj7:{iv:[0,4,7,11],sc:[0,2,4,6,7,9,11]},m7:{iv:[0,3,7,10],sc:[0,2,3,5,7,9,10]},'7':{iv:[0,4,7,10],sc:[0,2,4,5,7,9,10]},m7b5:{iv:[0,3,6,10],sc:[0,2,3,5,6,8,10]}};
const PJ={A:[[0,'maj7'],[9,'m7'],[2,'m7'],[7,'7'],[0,'maj7'],[5,'maj7'],[2,'m7'],[7,'7']],B:[[4,'7'],[4,'7'],[9,'7'],[9,'7'],[2,'7'],[2,'7'],[7,'7'],[7,'7']]};
const PMN={A:[[0,'m7'],[5,'m7'],[2,'m7b5'],[7,'7'],[0,'m7'],[8,'maj7'],[2,'m7b5'],[7,'7']],B:[[3,'maj7'],[8,'maj7'],[2,'m7b5'],[7,'7'],[0,'m7'],[5,'m7'],[2,'m7b5'],[7,'7']]};
const CELLS=[[[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1]],[[0,2],[2,1],[3,1],[4,2],[6,1],[7,1]],[[1,1],[2,1],[3,2],[5,1],[6,2]],[[0,3],[3,1],[4,1],[5,1],[6,2]],[[0,1],[1,1],[2,2],[4,1],[5,1],[6,2]],[[0,4],[4,2],[6,1],[7,1]],[[2,1],[3,1],[4,1],[5,3]],[[0,2],[2,2],[4,2],[6,2]],[[0,1],[1,2],[3,1],[4,1],[5,1],[6,1],[7,1]],[[0,6]],[[1,2],[3,1],[4,1],[5,1],[6,1]]];
const songCache={};
function composeSong(i){if(songCache[i])return songCache[i];
  const r=rng(31337+i*911),I=INST[i%13],key=(i*7+5)%12,minor=i%3===1,bpm=84+((i*13)%46),swing=bpm>112?.6:.667,P=minor?PMN:PJ,secs=['A','A','B','A'],bars=[];
  for(let b=0;b<64;b++){const fb=b%32,ch=P[secs[fb>>3]][fb&7];bars.push({root:(key+ch[0])%12,q:QS[ch[1]],sec:secs[fb>>3]})}
  const lo=I.lo,hi=I.hi,dm=(m,b)=>((m-b.root)%12+12)%12;
  const sList=b=>{const a=[];for(let m=lo;m<=hi;m++)if(b.q.sc.includes(dm(m,b)))a.push(m);return a};
  const tList=b=>{const a=[];for(let m=lo;m<=hi;m++)if(b.q.iv.includes(dm(m,b)))a.push(m);return a};
  const tgt=[];let cur=(lo+hi)>>1;
  for(let b=0;b<64;b++){const ts=tList(bars[b]),pr=ts.filter(m=>dm(m,bars[b])===bars[b].q.iv[1]||dm(m,bars[b])===bars[b].q.iv[3]),pool=pr.length?pr:ts;let best=pool[0];pool.forEach(m=>{if(Math.abs(m-cur)<Math.abs(best-cur))best=m});tgt.push(best);cur=best}
  const notes=[];cur=tgt[0];let dir=1;const bt=e=>Math.floor(e/2)+(e%2?swing:0);
  for(let b=0;b<64;b++){const bar=bars[b],sl=sList(bar),pe=b%4===3,br=b%8===7||r()<.1;
    const ci=br?(r()<.5?9:5):pe?[5,7,9,1,10][Math.floor(r()*5)]:Math.floor(r()*9),cell=CELLS[ci];
    cell.forEach(([on,len],n)=>{let m;
      if(n===0&&on<=1)m=tgt[b];
      else if(n===cell.length-1&&b<63&&len===1&&r()<.4)m=tgt[b+1]+(r()<.5?-1:1);
      else{let ix=0,bd=99;sl.forEach((x,k)=>{const dd=Math.abs(x-cur);if(dd<bd){bd=dd;ix=k}});if(r()<.14)dir=-dir;const p=r(),s=p<.55?1:p<.8?2:p<.93?3:4;ix+=dir*s;if(ix<0){ix=Math.min(1,sl.length-1);dir=1}if(ix>=sl.length){ix=Math.max(0,sl.length-2);dir=-1}m=sl[ix]}
      cur=m;const es=b*8+on,ee=es+len,st=bt(es),du=(bt(ee)-st)*(len===1?.78:.93),vel=.55+(on%2?.14:0)+r()*.1+(bar.sec==='B'?.06:0)+(b>=32?.06:0);
      notes.push([st,Math.max(.12,du),m,Math.min(1,vel)])})}
  notes.sort((a,b)=>a[0]-b[0]);
  return songCache[i]={notes,bpm,I,meta:{i,title:SONGT[i],key:KN[key]+(minor?' minor':' major'),inst:I.n,bpm}}}

const MUS={on:true,song:null,q:[],last:-1,dk:1,tape:false,started:false,meta:null,
  start(){if(this.started||!AC)return;this.started=true;const A=AC;this.mg=A.createGain();this.mg.gain.value=0;this.dkG=A.createGain();this.tone=A.createBiquadFilter();this.tone.type='lowpass';this.tone.frequency.value=18000;
    this.tone.connect(this.dkG);this.dkG.connect(this.mg);this.mg.connect(A.destination);
    const len=A.sampleRate*2.2,buf=A.createBuffer(2,len,A.sampleRate);for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let k=0;k<len;k++)d[k]=(Math.random()*2-1)*Math.pow(1-k/len,2.4)}
    const cv=A.createConvolver();cv.buffer=buf;const rg=A.createGain();rg.gain.value=.3;this.mg.connect(cv);cv.connect(rg);rg.connect(A.destination);
    const nb=A.createBuffer(1,A.sampleRate,A.sampleRate),nd=nb.getChannelData(0);for(let k=0;k<nd.length;k++)nd[k]=Math.random()*2-1;this.nz=nb;
    setInterval(()=>this.tick(),110);this.next()},
  duck(x){this.dk=x;if(this.dkG)this.dkG.gain.setTargetAtTime(x,AC.currentTime,.4)},
  setTape(on){this.tape=on;if(this.tone){this.tone.frequency.setTargetAtTime(on?2300:18000,AC.currentTime,.1)}},
  pause(on){this.on=!on},
  next(){if(!this.q.length){const a=[...Array(50).keys()];for(let k=49;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}if(a[0]===this.last)a.push(a.shift());this.q=a}this.play(this.q.shift())},
  play(i){if(!AC||!this.started)return;const old=this.song;if(old){const t=AC.currentTime;old.bus.gain.cancelScheduledValues(t);old.bus.gain.setTargetAtTime(0,t,.12);setTimeout(()=>{try{old.bus.disconnect()}catch(e){}},900)}
    const s=composeSong(i),bus=AC.createGain();bus.connect(this.tone);this.song={notes:s.notes,i:0,bpm:s.bpm,inst:s.I,bus,t0:AC.currentTime+.25,end:s.notes[s.notes.length-1][0]+4};this.last=i;this.meta=s.meta;this.on=true;
    const m=$('#music');if(m)m.innerHTML=`<b>♪</b> ${esc(s.meta.title)}<small>${esc(s.meta.inst)} · ${esc(s.meta.key)} · ${s.meta.bpm} bpm</small>`;if(typeof onSong==='function')onSong()},
  tick(){if(!AC)return;const now=AC.currentTime;this.mg.gain.setTargetAtTime(this.on?.34*vol:0,now,.15);const s=this.song;if(!s||!this.on)return;const spb=60/s.bpm,hz=now+.5;
    while(s.i<s.notes.length){const n=s.notes[s.i],T=s.t0+n[0]*spb;if(T>hz)break;if(T>now-.08)voice(s.inst,n[2],Math.max(T,now),n[1]*spb,n[3],s.bus);s.i++}
    if(s.i>=s.notes.length&&now>s.t0+s.end*spb+1.2)this.next()}};
function nzBurst(t,f,d,v,out){const n=AC.createBufferSource();n.buffer=MUS.nz;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=.8;const g=AC.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);n.connect(bp);bp.connect(g);g.connect(out);n.start(t);n.stop(t+d+.02)}
function voice(I,m,t,d,v,out){const A=AC,f=440*Math.pow(2,(m-69)/12),g0=A.createGain();g0.connect(out);const ends=[];const osc=(type,fr,det)=>{const o=A.createOscillator();o.type=type;o.frequency.value=fr;if(det)o.detune.value=det;ends.push(o);return o};
  let stop;
  if(I.k==='wind'){const o=osc(I.w,f),o2=osc(I.w,f,7),fl=A.createBiquadFilter(),lf=osc('sine',I.vib),lg=A.createGain();fl.type='lowpass';fl.Q.value=I.q;fl.frequency.setValueAtTime(I.cut*.55,t);fl.frequency.linearRampToValueAtTime(I.cut*(.7+v*.6),t+I.att+.05);
    lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*I.vd,t+Math.min(.45,d));lf.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);
    g0.gain.setValueAtTime(0,t);g0.gain.linearRampToValueAtTime(v*I.gain*.34,t+I.att);g0.gain.setTargetAtTime(v*I.gain*.26,t+I.att,.12);g0.gain.setTargetAtTime(0,t+d,I.rel*.5);o.connect(fl);o2.connect(fl);fl.connect(g0);stop=t+d+I.rel*3;if(I.br)nzBurst(t,f*2.5,.14,I.br*v*.6,g0)}
  else if(I.k==='vib'){const o=osc('sine',f),o2=osc('sine',f*4),lf=osc('sine',5.2),lg=A.createGain(),tg=A.createGain();lg.gain.value=.25;tg.gain.value=.75;lf.connect(lg);lg.connect(tg.gain);const g2=A.createGain();g2.gain.setValueAtTime(.18*v,t);g2.gain.exponentialRampToValueAtTime(.0005,t+.35);o.connect(tg);o2.connect(g2);g2.connect(g0);tg.connect(g0);
    g0.gain.setValueAtTime(0,t);g0.gain.linearRampToValueAtTime(v*.3,t+.004);g0.gain.setTargetAtTime(0,t+.01,Math.max(.35,Math.min(1.4,d*.7)));stop=t+d+2.2}
  else if(I.k==='pno'){const o=osc('triangle',f),o2=osc('sine',f*2),o3=osc('sine',f*3),a2=A.createGain(),a3=A.createGain(),fl=A.createBiquadFilter();a2.gain.value=.35;a3.gain.value=.12;fl.type='lowpass';fl.frequency.value=Math.min(9000,f*7);o.connect(fl);o2.connect(a2);a2.connect(fl);o3.connect(a3);a3.connect(fl);fl.connect(g0);
    g0.gain.setValueAtTime(0,t);g0.gain.linearRampToValueAtTime(v*.32,t+.004);g0.gain.setTargetAtTime(0,t+.01,Math.max(.22,.55-(m-48)*.008));stop=t+2.5}
  else if(I.k==='ep'){const o=osc('sine',f),o2=osc('sine',f*2),a2=A.createGain();a2.gain.setValueAtTime(.45*v,t);a2.gain.exponentialRampToValueAtTime(.001,t+.45);o2.connect(a2);a2.connect(g0);o.connect(g0);const lf=osc('sine',4.6),lg=A.createGain();lg.gain.value=.12;lf.connect(lg);lg.connect(g0.gain);
    g0.gain.setValueAtTime(0,t);g0.gain.linearRampToValueAtTime(v*.3,t+.006);g0.gain.setTargetAtTime(0,t+.01,.5);stop=t+2.4}
  else if(I.k==='gtr'){const o=osc('sawtooth',f),o2=osc('triangle',f*2),fl=A.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(3400,t);fl.frequency.exponentialRampToValueAtTime(650,t+.28);o.connect(fl);o2.connect(fl);fl.connect(g0);g0.gain.setValueAtTime(0,t);g0.gain.linearRampToValueAtTime(v*.22,t+.004);g0.gain.setTargetAtTime(0,t+.01,.32);stop=t+1.8;nzBurst(t,2200,.05,.05*v,g0)}
  else{const o=osc('triangle',f),o2=osc('sine',f*2),a2=A.createGain(),fl=A.createBiquadFilter();a2.gain.value=.3;fl.type='lowpass';fl.frequency.value=900;o.connect(fl);o2.connect(a2);a2.connect(fl);fl.connect(g0);g0.gain.setValueAtTime(0,t);g0.gain.linearRampToValueAtTime(v*.5,t+.012);g0.gain.setTargetAtTime(0,t+.02,Math.max(.25,Math.min(.6,d*.7)));stop=t+2;nzBurst(t,300,.04,.07*v,g0)}
  ends.forEach(o=>{o.start(t);o.stop(stop)})}

/* ---------- CARD CATALOG CABINET ---------- */
const cabHi=new THREE.Mesh(new THREE.PlaneGeometry(.3,.42),basic({color:0xfff2b0,transparent:true,opacity:.28,depthWrite:false}));cabHi.position.set(-4.2,1.15,9.312);cabHi.visible=false;g1.add(cabHi);
const letterOf=t=>{const c=t.trim()[0].toUpperCase();return/[A-Z]/.test(c)?c:/[0-9]/.test(c)?'#':'@'};
const drawerWorks=l=>works.filter(w=>letterOf(w.title)===l).sort((a,b)=>a.title.localeCompare(b.title,undefined,{numeric:true,sensitivity:'base'}));
function cabDrawer(pt){const col=Math.max(0,Math.min(6,Math.floor((pt.x-(-4.2-1.15))/(2.3/7)))),row=Math.max(0,Math.min(3,Math.floor((2.05-pt.y)/.45)));return row*7+col}
function cardHTML(w){const id=w.copies.length?w.copies[0]:-1,av=w.copies.filter(c=>B.st[c]===0).length;return`<div class="idx"><div class="ic">${esc(w.call)}</div><div class="ib">${esc(w.author)}.<br>${esc(w.title)} / ${esc(w.author)}. — ${ord(w.ed)} ed.<br>Hollowbrook Press.<br>${300+w.id%400} p. : ill. ; 26 cm.<br><br>1. ${esc(w.topic)}. 2. ${esc(SUBJ[w.s].n)} — Textbooks.</div><div class="ie"><b>Shelved:</b> ${id>=0?esc(loc(id)):'on order'}<br>${av} of ${w.copies.length} cop${w.copies.length===1?'y':'ies'} on the shelf</div></div>`}
function cardActions(w,back){const av=bestCopy(w)>=0;return`<div class="rrow"><button class="btn pri" id="kg" ${av?'':'disabled'}>Guide me</button><button class="btn" id="kp">Preview</button><button class="btn" id="kr">Random card</button><span class="sp"></span><button class="btn" id="kb">Back</button></div>`}
function openCardDetail(w,l,list){openPanel('cab',`Card · ${l}`,`${cardHTML(w)}${cardActions(w)}`,true);const id=bestCopy(w);
  $('#kg').onclick=()=>{if(id<0)return;setGuide(id);closePanel(true);if(P.floor!==1)toast('Take the elevator to the ground floor.',4);else toast('Follow the green line to the aisle.',4)};
  $('#kp').onclick=()=>openReader(id>=0?id:w.copies[0],id>=0);
  $('#kr').onclick=()=>{const pool=list&&list.length>1?list:works,w2=pick(Math.random,pool);openCardDetail(w2,letterOf(w2.title),list);noiseB(.2,600,.2)};
  $('#kb').onclick=()=>openDrawer(l)}
function openDrawer(l){const list=drawerWorks(l),nm=l==='#'?'Numbers':l==='@'?'Symbols':'Letter '+l;
  openPanel('drawer',`Drawer ${l}`,`<div class="mut">${nm} · ${list.length} card${list.length===1?'':'s'}. Every card shows where the book sits on the shelves.</div><div class="rrow"><button class="btn" id="dr">Random card</button><button class="btn" id="dl">Shelf locator</button><button class="btn" id="dc">Full catalog</button></div><div id="dlist"></div>`,true);
  $('#dlist').innerHTML=list.length?list.map(w=>`<button class="row" data-w="${w.id}"><span class="sw2" style="background:#${w.col.getHexString()}"></span><span class="rt">${esc(w.title)}<small>${esc(w.author)} · ${esc(w.call)} · ${w.copies.length?esc(loc(w.copies[0])):'on order'}</small></span><span class="chev">›</span></button>`).join(''):'<p class="mut">Nothing is filed under this letter yet. Real books will appear here as the digital catalog grows.</p>';
  $('#dlist').onclick=e=>{const b=e.target.closest('[data-w]');if(b)openCardDetail(works[+b.dataset.w],l,list)};
  $('#dr').onclick=()=>{const w=pick(Math.random,list.length?list:works);openCardDetail(w,letterOf(w.title),list)};
  $('#dl').onclick=openLocator;$('#dc').onclick=()=>openCatalog()}
function openLocator(){openPanel('loc','Shelf locator',`<div class="mut">Tap a subject and a green line leads you to its aisle.</div><div id="llist"></div>`);
  $('#llist').innerHTML=SUBJ.map((S,s)=>{const us=units.filter(u=>u.s===s),u=us[0];return`<button class="row" data-s="${s}"><span class="sw2" style="background:hsl(${S.hue},45%,45%)"></span><span class="rt">${esc(S.n)}<small>${aisleName(u)} · call numbers ${S.base}–${S.base+S.t.length-1} · ${subjWorks[s].length} titles</small></span><span class="chev">›</span></button>`}).join('');
  $('#llist').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const s=+b.dataset.s,u=units.find(x=>x.s===s);closePanel(true);setGuideT(u.cx,u.cz+1.25,1,SUBJ[s].n);toast(`Follow the green line to ${aisleName(u)} · ${SUBJ[s].n}.`,4)}}

/* ---------- GREEN GUIDE LINE ---------- */
let GT=null;const GR={dist:null,key:'',t:0,lx:1e9,lz:1e9,pts:[],tex:null,off:0};
const gtc=document.createElement('canvas');gtc.width=16;gtc.height=64;const gg=gtc.getContext('2d');const grd=gg.createLinearGradient(0,0,16,0);grd.addColorStop(0,'rgba(120,255,160,0)');grd.addColorStop(.5,'rgba(120,255,160,1)');grd.addColorStop(1,'rgba(120,255,160,0)');gg.fillStyle=grd;gg.fillRect(0,6,16,36);
GR.tex=new THREE.CanvasTexture(gtc);GR.tex.wrapS=GR.tex.wrapT=THREE.RepeatWrapping;
const GMAX=500,gGeo=new THREE.BufferGeometry(),gPos=new Float32Array(GMAX*6),gUv=new Float32Array(GMAX*4),gIdx=[];for(let i=0;i<GMAX-1;i++){const a=i*2;gIdx.push(a,a+1,a+2,a+1,a+3,a+2)}
gGeo.setAttribute('position',new THREE.BufferAttribute(gPos,3));gGeo.setAttribute('uv',new THREE.BufferAttribute(gUv,2));gGeo.setIndex(gIdx);gGeo.setDrawRange(0,0);
const gMesh=new THREE.Mesh(gGeo,new THREE.MeshBasicMaterial({map:GR.tex,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide,color:0x9dffb6}));gMesh.frustumCulled=false;gMesh.visible=false;gMesh.renderOrder=2;scene.add(gMesh);
const gRing=new THREE.Mesh(new THREE.RingGeometry(.5,.62,32),basic({color:0x9dffb6,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide}));gRing.rotation.x=-Math.PI/2;gRing.visible=false;
function setGuideT(x,z,fl,label,box){GT={x,z,floor:fl,label,box};GR.key='';GR.lx=1e9;if(gRing.parent)gRing.parent.remove(gRing);FLR[fl].g.add(gRing);gRing.position.set(x,(FLR[fl].gy?FLR[fl].gy(x,z):0)+.04,z);const sc=box?Math.max(box.w,2)/1.2:1.3;gRing.scale.set(sc,sc,sc)}
function glineHide(){GT=null;gMesh.visible=false;gRing.visible=false;gGeo.setDrawRange(0,0)}
const CW=121,CH=89,gcb=(f,c,r)=>blocked(c/2-30,r/2-22,f);
function bfsField(f,tx,tz){const key=f+':'+Math.round(tx*2)+':'+Math.round(tz*2);if(GR.key===key&&GR.dist)return GR.dist;
  const D=new Int16Array(CW*CH).fill(-1),bl=new Uint8Array(CW*CH).fill(2),isB=(c,r)=>{if(c<0||r<0||c>=CW||r>=CH)return true;const k=r*CW+c;if(bl[k]===2)bl[k]=gcb(f,c,r)?1:0;return bl[k]===1};
  let c0=Math.max(0,Math.min(CW-1,Math.round((tx+30)*2))),r0=Math.max(0,Math.min(CH-1,Math.round((tz+22)*2)));
  if(isB(c0,r0)){let ok=false;for(let R=1;R<8&&!ok;R++)for(let dc=-R;dc<=R&&!ok;dc++)for(let dr=-R;dr<=R&&!ok;dr++)if(!isB(c0+dc,r0+dr)){c0+=dc;r0+=dr;ok=true}}
  const q=new Int32Array(CW*CH);let h=0,t=0;q[t++]=r0*CW+c0;D[r0*CW+c0]=0;
  while(h<t){const k=q[h++],c=k%CW,r=(k/CW)|0,d=D[k];for(let dc=-1;dc<=1;dc++)for(let dr=-1;dr<=1;dr++){if(!dc&&!dr)continue;const nc=c+dc,nr=r+dr;if(isB(nc,nr)||D[nr*CW+nc]>=0)continue;if(dc&&dr&&(isB(c+dc,r)||isB(c,r+dr)))continue;D[nr*CW+nc]=d+1;q[t++]=nr*CW+nc}}
  D.bl=bl;GR.key=key;GR.dist=D;return D}
function fieldPath(D,f,x,z){let c=Math.max(0,Math.min(CW-1,Math.round((x+30)*2))),r=Math.max(0,Math.min(CH-1,Math.round((z+22)*2)));if(D[r*CW+c]<0){let ok=false;for(let R=1;R<6&&!ok;R++)for(let dc=-R;dc<=R&&!ok;dc++)for(let dr=-R;dr<=R&&!ok;dr++){const nc=c+dc,nr=r+dr;if(nc>=0&&nr>=0&&nc<CW&&nr<CH&&D[nr*CW+nc]>=0){c=nc;r=nr;ok=true}}if(!ok)return[]}
  const pts=[[x,z]];for(let s=0;s<700;s++){const d=D[r*CW+c];if(d<=0)break;let bc=c,br=r,bd=d;for(let dc=-1;dc<=1;dc++)for(let dr=-1;dr<=1;dr++){const nc=c+dc,nr=r+dr;if(nc<0||nr<0||nc>=CW||nr>=CH)continue;const v=D[nr*CW+nc];if(v>=0&&v<bd){bd=v;bc=nc;br=nr}}if(bc===c&&br===r)break;c=bc;r=br;pts.push([c/2-30,r/2-22])}
  return pts}
function los(f,a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.25);for(let i=1;i<n;i++){const t=i/n;if(blocked(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,f))return false}return true}
function pullString(f,p){if(p.length<3)return p;const o=[p[0]];let a=0;while(a<p.length-1){let j=p.length-1;while(j>a+1&&!los(f,p[a],p[j]))j--;o.push(p[j]);a=j}return o}
function updateGuideLine(){if(!GT){gMesh.visible=false;return}
  const f=FLR[P.floor];let tx=GT.x,tz=GT.z;if(GT.floor!==P.floor){tx=26.2;tz=17.75}
  gRing.visible=GT.floor===P.floor;
  const D=bfsField(P.floor,tx,tz);let pts=fieldPath(D,P.floor,P.x,P.z);if(pts.length<2){gMesh.visible=false;return}
  pts=pullString(P.floor,pts);pts.push([tx,tz]);GR.pts=pts;
  const sm=[];let acc=0;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(d/.4));for(let k=0;k<n;k++){const t=k/n;sm.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}sm.push(pts[pts.length-1]);
  const N=Math.min(sm.length,GMAX);let cum=0;
  for(let i=0;i<N;i++){const a=sm[Math.max(0,i-1)],b=sm[Math.min(N-1,i+1)];let dx=b[0]-a[0],dz=b[1]-a[1];const m=Math.hypot(dx,dz)||1;dx/=m;dz/=m;const px=-dz*.075,pz=dx*.075,y=(f.gy?f.gy(sm[i][0],sm[i][1]):0)+.05;if(i)cum+=Math.hypot(sm[i][0]-sm[i-1][0],sm[i][1]-sm[i-1][1]);
    gPos.set([sm[i][0]-px,y,sm[i][1]-pz,sm[i][0]+px,y,sm[i][1]+pz],i*6);gUv.set([0,cum/.9,1,cum/.9],i*4)}
  gGeo.attributes.position.needsUpdate=true;gGeo.attributes.uv.needsUpdate=true;gGeo.setDrawRange(0,Math.max(0,(N-1)*6));gMesh.visible=true;GR.d=GR.pts.reduce((s,p,i)=>i?s+Math.hypot(p[0]-GR.pts[i-1][0],p[1]-GR.pts[i-1][1]):0,0)}

/* ---------- LIBRARIAN VISITS (running / too much chatter) ---------- */
function libVisit(kind){const L=LIB;if(L.mv||L.talk||(L.cool||0)>0||!started)return;L.cool=30;L.kind=kind;
  cartQ=L.carry.concat(cartQ);L.carry=[];L.task=null;L.path=[];updateCart();
  if(L.floor!==P.floor){FLR[P.floor].g.add(L.p.g);L.floor=P.floor;if(FLR[P.floor].world){const sp=spotNear(P.floor,9);L.x=sp[0];L.z=sp[1]}else{L.x=25.4;L.z=17.75}if(typeof sfx.chime==='function')sfx.chime()}
  L.state='chase';L.mv=true;L.t=0;L.stuck=0;L.fx=0}
function libMove(dt,t){const L=LIB,p=L.p;L.mvWalk=false;L.t+=dt;const dx=P.x-L.x,dz=P.z-L.z,d=Math.hypot(dx,dz);
  if(L.floor!==P.floor&&L.state!=='gone'){L.state='leave'}
  if(L.state==='chase'){
    if(d>2.2){L.fx-=dt;if(L.fx<=0||!L.field){L.fx=.7;L.field=bfsField.call(null,L.floor,P.x,P.z);L.fkey=GR.key;GR.key=''}
      let nx=P.x,nz=P.z;if(!los(L.floor,[L.x,L.z],[P.x,P.z])&&L.field){const pp=fieldPath(L.field,L.floor,L.x,L.z);if(pp.length>1){nx=pp[Math.min(2,pp.length-1)][0];nz=pp[Math.min(2,pp.length-1)][1]}}
      const ex=nx-L.x,ez=nz-L.z,ed=Math.hypot(ex,ez)||1,sp=1.45*dt;let mx=L.x+ex/ed*sp,mz=L.z+ez/ed*sp,moved=false;
      if(!blocked(mx,L.z,L.floor)){L.x=mx;moved=true}if(!blocked(L.x,mz,L.floor)){L.z=mz;moved=true}
      L.face=Math.atan2(ex,ez);L.walkT+=dt*7;L.mvWalk=true;if(!moved){L.stuck+=dt;if(L.stuck>1){L.stuck=0;L.x=P.x-Math.sin(P.yaw)*-2.4;L.z=P.z-Math.cos(P.yaw)*-2.4;if(blocked(L.x,L.z,L.floor)){L.x=P.x;L.z=P.z+2}}}else L.stuck=0;
      if(L.t>50)L.state='leave'}
    else{L.state='scold';L.t=0;const s=libScript(L.kind);say(s,9);notify('Ms. Calloway',s);S.shush++}}
  else if(L.state==='scold'){L.face=Math.atan2(dx,dz);p.armR.rotation.x=-1.1+Math.sin(t*4)*.12;if(d>3.4&&L.t<5){L.state='chase';L.fx=0}if(L.t>7){p.armR.rotation.x=0;L.state='leave';L.t=0}}
  else if(L.state==='leave'){
    if(FLR[L.floor]&&FLR[L.floor].world){L.mv=false;L.state='idle';L.path=[];return}
    if(L.floor===1){L.mv=false;L.path=route(0,0,true);L.state='toDesk';return}
    const D=bfsField(L.floor,26.3,17.75);GR.key='';const pp=fieldPath(D,L.floor,L.x,L.z);
    if(pp.length>2){const n=pp[2],ex=n[0]-L.x,ez=n[1]-L.z,ed=Math.hypot(ex,ez)||1;L.x+=ex/ed*1.6*dt;L.z+=ez/ed*1.6*dt;L.face=Math.atan2(ex,ez);L.walkT+=dt*7;L.mvWalk=true}
    else{FLR[1].g.add(p.g);L.floor=1;L.x=-14;L.z=17.4;L.mv=false;L.state='desk';L.face=Math.PI;L.timer=10;L.path=[]}}}

function spotNear(fl,d){const f=FLR[fl];reachSet(f);let b=null,bd=1e9;for(const p of f.reachPts){const k=Math.abs(Math.hypot(p[0]-P.x,p[1]-P.z)-d);if(k<bd){bd=k;b=p}}return b||[P.x+d,P.z]}
