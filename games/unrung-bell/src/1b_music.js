// ---------- recorded music ----------
// 120 recordings in music/, named after the rooms they belong to. If one cannot be fetched (offline, or opened as a plain file)
// the music made in code in 1_core.js plays instead. The Options tab can switch to that on purpose.
// Each file runs on for a tenth of a second past both ends of its loop, so the join is silent whatever padding a browser leaves in an MP3.
// samples at 32,000 a second, then the rooms with a loop of that length
const TUNES={
 vale:'1607441:11 1715745:34,43,44,50,54 1734194:21,22,31,32,41,42,52 1772307:02,12 1919999:20,30,40,53 2048001:23,24,33 2108234:00,01,10,13 2150400:03,04,14,51 2681902:all',
 hush:'1570909:02,12 2032941:11 2122106:34,43,44,50,54 2337392:21,22,31,32,41,42,52 2443636:04,14,20,30,40,53 2490811:23,24,33 2688000:00,01,03,10,13,51 2764800:all',
 "in":'1562035:pick 1607441:inn 1645713:herb 1728000:well 1780871:altar 1843200:forge 1950474:kegs 2003479:summit 2067692:checker,home 2094545:library 2150400:tunnel2 2194284:spikes 2194287:five,hollow,nessa,shed 2240000:four,tunnel,weir 2337392:floating 2559999:bellpool,icecave 2792728:wayhouse 2829475:cistern 2972903:tomb',
 level:'1891342:07 2063283:12 2337392:08 2383447:11 2468570:05,09 2500464:10 2521790:01 2710587:03 2816000:13 2863731:04 2905947:06 2941277:02 3468387:14',
 boss:'1260000:eel 1673844:kiln 1695583:vane2 1717895:plough 1740800:cock,quilt 1788494:vane 1813335:pend 1865141:choir 1892176:gorse 1978180:king 2072379:under 2150400:quiet 2251033:gutter',
 "":'1920000:title',
 end:'312209:victory 787782:gameover 3468800:ending'};
const TLEN={};for(const a in TUNES)for(const s of TUNES[a].split(' ')){const [n,r]=s.split(':');for(const k of r.split(','))TLEN[(a?a+'/':'')+k]=n/32000}
const TPAD=.1, TNOTE=[1100,1500,2000,2700,3600,5000,8000,20000]; // the Hush sounds clearer with every note you win back
const Tape={on:true,want:undefined,cur:null,next:null,wait:null,synth:false,files:new Map(),bufs:new Map(),pos:{},gone:{},
  once:k=>!!k&&k.startsWith('end/'),
  fam(k){const a=k.split('/')[0];return /^(vale|hush)$/.test(a)&&!/all$/.test(k)?a+TLEN[k]:k}, // screens of one region keep their place in the tune
  init(a){this.g=a.createGain();this.g.connect(a.destination);this.vol();const k=this.want;this.want=undefined;if(k!==undefined)this.ask(k)},
  vol(){if(this.g)this.g.gain.value=Snd.mus},
  hold(){return this.on&&!this.synth&&this.want!==undefined},
  file(k){let p=this.files.get(k);if(!p){p=fetch('music/'+k+'.mp3').then(r=>{if(!r.ok)throw Error(k+' '+r.status);return r.arrayBuffer()});p.catch(()=>this.files.delete(k));this.files.set(k,p);if(this.files.size>14)this.files.delete(this.files.keys().next().value)}return p},
  decode(b){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,go=c=>new Promise((y,n)=>{const p=c.decodeAudioData(b.slice(0),y,n);if(p&&p.then)p.then(y,n)});let c;try{c=new O(2,1,32000)}catch(e){}return c?go(c).catch(()=>go(Snd.ac)):go(Snd.ac)},
  load(k){let p=this.bufs.get(k);if(p){this.bufs.delete(k);this.bufs.set(k,p);return p}
    p=this.file(k).then(b=>this.decode(b));p.catch(()=>this.bufs.delete(k));this.bufs.set(k,p);
    for(const o of [...this.bufs.keys()]){if(this.bufs.size<=4)break;if(o!==k&&o!==this.want&&!(this.cur&&this.cur.k===o))this.bufs.delete(o)}return p},
  at(){const c=this.cur;return c?(Snd.ac.currentTime-c.t+c.off)%c.len:0},
  // k is a recording, or '' for silence. queue: let a fanfare that is playing finish first.
  ask(k,queue){ if(G.headless)return;if(!Snd.ac||!this.on){this.want=k;return}
    if(queue&&this.once(this.want)&&(this.wait===this.want||this.cur&&this.cur.k===this.want)){this.next=k;return}
    this.next=null;if(k===this.want&&!this.synth)return;
    this.want=k;this.synth=false;if(!k){this.stop(.6);return}
    if(this.cur&&this.cur.k===k)return;
    if(G.t-(this.gone[k]||-99)<20){this.fail(k);return}
    if(this.cur&&(k.startsWith('boss/')||this.once(k)))this.stop(.7);
    this.wait=k;this.load(k).then(b=>{if(this.wait===k)this.wait=null;if(this.want===k&&this.on&&!(this.cur&&this.cur.k===k))this.play(k,b)},()=>{if(this.wait===k)this.wait=null;this.gone[k]=G.t;if(this.want===k)this.fail(k)})},
  fail(k){if(this.next!==null){const n=this.next;this.next=null;this.want=undefined;this.ask(n);return}this.stop(.5);if(!this.once(k)||k==='end/ending'){this.synth=true;Snd.next=Snd.ac.currentTime+.1}},
  play(k,b){const a=Snd.ac,t=a.currentTime+.03,s=a.createBufferSource(),g=a.createGain(),f=a.createBiquadFilter(),len=TLEN[k],o=this.once(k),c=this.cur;
    const same=c&&!o&&this.fam(c.k)===this.fam(k),off=o?0:same?(this.at()+.03)%len:/^(vale|hush|level)/.test(k)&&this.pos[this.fam(k)]||0,up=same?.5:off?.5:.03;
    this.stop(same?.5:.8);s.buffer=b;if(!o){s.loop=true;s.loopStart=TPAD;s.loopEnd=TPAD+len}
    f.type='lowpass';f.Q.value=.3;f.frequency.value=this.tone(k);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+up);
    s.connect(f);f.connect(g);g.connect(this.g);s.start(t,TPAD+off);const me=this.cur={k,s,g,f,t,off,len};
    if(o)s.onended=()=>{if(this.cur===me){this.cur=null;const n=this.next;this.next=null;if(n!==null){this.want=undefined;this.ask(n)}}}},
  stop(d){const c=this.cur;if(!c)return;const t=Snd.ac.currentTime;if(!this.once(c.k))this.pos[this.fam(c.k)]=this.at();this.cur=null;
    const g=c.g.gain,v=g.value;g.cancelScheduledValues(t);g.setValueAtTime(v,t);g.linearRampToValueAtTime(0,t+d);try{c.s.stop(t+d+.05)}catch(e){}},
  tone(k){if(!k.startsWith('hush/')||!G.S)return 20000;const f=TNOTE[clamp(G.S.notes|0,0,7)];return G.ripples.length?max(f,9000):f}, // and for a moment when you strike the fork
  tick(){const c=this.cur;if(c&&c.k.startsWith('hush/')){const f=this.tone(c.k);if(f!==c.hz){c.hz=f;c.f.frequency.setTargetAtTime(f,Snd.ac.currentTime,G.ripples.length?.12:.7)}}},
  set(v){if(this.on===v)return;this.on=v;const k=this.want;if(!Snd.ac)return;if(v){this.synth=false;this.want=undefined;if(k!==undefined)this.ask(k)}else{this.stop(.4);Snd.next=Snd.ac.currentTime+.3}},
  near(keys){clearTimeout(this.nt);if(!this.on||!Snd.ac||navigator.connection&&navigator.connection.saveData)return;this.nt=setTimeout(()=>{for(const k of new Set(keys))if(k&&!this.bufs.has(k))this.file(k).catch(()=>{})},2500)}};
// which recording belongs to a room
const REMATCH={choir3:'choir',plough2:'plough',cock2:'cock'};
function tune(key=R.key){const d=ROOMS[key],A=AREAS[d.area],f=G.S.f,b=d.ents.find(e=>e.t==='boss');
  if(G.mode==='end')return 'end/ending';
  if(b&&(key===R.key?R.boss:!F(key+'#s')))return b.arg==='quiet'?'level/14':'boss/'+(REMATCH[b.arg]||b.arg);
  if(A.over&&!A.hush)return !f.dawn?'level/01':f.ended?'vale/all':f.finalHush?'hush/'+d.id:key;
  if(key==='hush/31'&&!f.h1)return 'hush/all';
  return A.dun?'level/'+String(A.n).padStart(2,'0'):key}
