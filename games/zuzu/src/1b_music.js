// ---------- recorded music ----------
// 108 recordings in music/: l/ is a level by its number, b/ a boss, m/ a part of a map. If one cannot be fetched (offline, or
// opened as a plain file) the music made in code in 9_ui.js plays instead, and Options can switch to that on purpose.
// Each file runs on for a tenth of a second past both ends of its loop, so the join is silent whatever padding a browser leaves in an MP3.
// samples at 32,000 a second, then the pieces with a loop of that length
const TUNES={
 l:'1295422:215 1344000:13,107,205 1361013:4 1378460:209 1433600:224 1439999:12 1535998:111 1558262:9,23,206,222 1581175:220 1604775:216 1629089:17,102,106,212 1667369:20 1680000:217 1706665:2,15,218 1734194:1,202,221 1760001:211 1762622:113,225 1787585:115 1792000:101 1822374:8,18,24,114 1836522:226 1836523:19 1853792:3,22,105,214 1898429:25 1919999:14,104,109,112 1964650:213 1991113:5,6,219 2011429:7,208 2028680:108 2035664:103 2067692:16,204 2073600:110 2108234:210 2112000:203 2150400:11 2184826:201 2240000:26 2283241:207 2337392:10 2443636:21 2521790:227 2560001:223',
 b:'1592197:bullfrog,liz 1740800:sting 1813335:bertram 1865141:magpie,periwinkle 1875348:jolly 1920001:clang 1948656:magnus 1978180:grindle 2067690:vespa 2122106:thimble 2140327:mercury 2179457:umbra',
 m:'1853792:7,8,9,10,11,12 1991113:0,1,2,3 2337392:4,5,6',
 '':'516267:win 638172:over 1123903:bonus2 1212632:bonus1 1329231:pulled 1396362:bonus3 1920000:intro1,intro3 1991113:title 2133332:intro2 3017141:end3 3291430:end2 3379200:end1'};
const TLEN={},TPAD=.1;for(const a in TUNES)for(const s of TUNES[a].split(' ')){const[n,r]=s.split(':');for(const k of r.split(','))TLEN[(a?a+'/':'')+k]=n/32000}
const Tape={on:true,want:undefined,cur:null,next:null,wait:null,synth:false,files:new Map(),bufs:new Map(),got:new Set(),pos:{},gone:{},dk:1,
 once:k=>k==='win'||k==='over',
 fam:k=>k[0]==='m'&&k[1]==='/'?'m'+TLEN[k]:k, // the parts of one map keep their place in the tune
 init(a){this.g=a.createGain();this.g.connect(a.destination);this.vol();this.on=!!OPT.rec;const k=this.want;this.want=undefined;if(k!==undefined)this.ask(k)},
 level(){return pow(OPT.mus/10,1.6)*.72*this.dk},
 vol(){if(this.g)this.g.gain.value=this.level()},
 duck(v){this.dk=v;if(this.g)this.g.gain.setTargetAtTime(this.level(),Snd.ac.currentTime,.15)},
 hold(){return this.on&&!this.synth&&this.want!==undefined},
 file(k){let p=this.files.get(k);if(!p){p=fetch('music/'+k+'.mp3').then(r=>{if(!r.ok)throw Error(k+' '+r.status);return r.arrayBuffer()});p.catch(()=>this.files.delete(k));this.files.set(k,p);if(this.files.size>14)this.files.delete(this.files.keys().next().value)}return p},
 decode(b){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,go=c=>new Promise((y,n)=>{const p=c.decodeAudioData(b.slice(0),y,n);if(p&&p.then)p.then(y,n)});let c;try{c=new O(2,1,32000)}catch(e){}return c?go(c).catch(()=>go(Snd.ac)):go(Snd.ac)},
 load(k){let p=this.bufs.get(k);if(p){this.bufs.delete(k);this.bufs.set(k,p);return p}
  p=this.file(k).then(b=>this.decode(b));p.then(()=>this.got.add(k),()=>this.bufs.delete(k));this.bufs.set(k,p);
  for(const o of[...this.bufs.keys()]){if(this.bufs.size<=5)break;if(o!==k&&o!=='win'&&o!==this.want&&!(this.cur&&this.cur.k===o)){this.bufs.delete(o);this.got.delete(o)}}return p},
 ready(k){return this.on&&!!Snd.ac&&this.bufs.has(k)&&this.got.has(k)},
 at(){const c=this.cur;return c?(Snd.ac.currentTime-c.t+c.off)%c.len:0},
 // k is a recording, or '' for silence. queue: let a fanfare that is playing finish first.
 ask(k,queue){if(!Snd.ac||!this.on){this.want=k;return}
  if(queue&&this.once(this.want)&&(this.wait===this.want||this.cur&&this.cur.k===this.want)){this.next=k;return}
  this.next=null;if(k===this.want&&!this.synth)return;
  this.want=k;this.synth=false;if(!k){this.stop(.6);return}
  if(this.cur&&this.cur.k===k)return;
  if(performance.now()-(this.gone[k]||-1e9)<2e4){this.fail(k);return}
  if(this.cur&&(k[0]==='b'&&k[1]==='/'||this.once(k)))this.stop(this.once(k)?.25:.7);
  this.wait=k;this.load(k).then(b=>{if(this.wait===k)this.wait=null;if(this.want===k&&this.on&&!(this.cur&&this.cur.k===k))this.play(k,b)},()=>{if(this.wait===k)this.wait=null;this.gone[k]=performance.now();if(this.want===k)this.fail(k)})},
 fail(k){if(this.next!==null){const n=this.next;this.next=null;this.want=undefined;this.ask(n);return}this.stop(.5);if(k!=='win'){this.synth=true;Snd.next=Snd.ac.currentTime+.1}},
 play(k,b){const a=Snd.ac,t=a.currentTime+.03,s=a.createBufferSource(),g=a.createGain(),len=TLEN[k],o=this.once(k),c=this.cur;
  const same=c&&!o&&this.fam(c.k)===this.fam(k),off=o?0:same?(this.at()+.03)%len:this.pos[this.fam(k)]||0,up=same?.5:off?.5:.02;delete this.pos[this.fam(k)];
  this.stop(same?.5:.8);s.buffer=b;if(!o){s.loop=true;s.loopStart=TPAD;s.loopEnd=TPAD+len}
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(1,t+up);s.connect(g);g.connect(this.g);s.start(t,TPAD+off);const me=this.cur={k,s,g,t,off,len};
  if(o)s.onended=()=>{if(this.cur===me){this.cur=null;const n=this.next;this.next=null;if(n!==null){this.want=undefined;this.ask(n)}}}},
 stop(d){const c=this.cur;if(!c)return;const t=Snd.ac.currentTime;this.cur=null;const g=c.g.gain,v=g.value;g.cancelScheduledValues(t);g.setValueAtTime(v,t);g.linearRampToValueAtTime(0,t+d);try{c.s.stop(t+d+.05)}catch(e){}},
 keep(){const c=this.cur;if(c&&!this.once(c.k))this.pos[this.fam(c.k)]=this.at()}, // come back to the same bar later
 set(v){if(this.on===v)return;this.on=v;const k=this.want;if(!Snd.ac)return;if(v){this.synth=false;this.want=undefined;if(k!==undefined)this.ask(k)}else{this.next=null;this.stop(.4);Snd.next=Snd.ac.currentTime+.3}},
 near(keys,win){clearTimeout(this.nt);if(!this.on||!Snd.ac||OPT.mus===0||navigator.connection&&navigator.connection.saveData)return;this.nt=setTimeout(()=>{if(win&&!this.bufs.has('win'))this.load('win').catch(()=>{});for(const k of new Set(keys))if(k&&!this.bufs.has(k))this.file(k).catch(()=>{})},2500)}};
// which recording belongs to a level (or its bonus round), and to a stop on a map
const gameNo=d=>d.g3?3:d.g2?2:1,tuneOf=(d,bonus)=>bonus?'bonus'+gameNo(d):d.boss?'b/'+d.boss:'l/'+d.id,tuneMap=i=>'m/'+LV[i].isle;
