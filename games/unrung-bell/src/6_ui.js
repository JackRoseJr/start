// ---------- interface ----------
const INK='#1b1524', PAPER='#f3e4c3', BRASS='#dca53c', RUST='#c04a2b', PLUM='#2b2140', PALE='#b9acd0';
const FT=(s,b)=>round(s*1.14)+"px 'Jersey 15', 'Courier New', monospace", FH=s=>round(s*1.22)+"px 'Jersey 15', monospace";
let TQ=[]; // words are kept aside and set crisply on top of the small picture
function say(lines,cb){G.msgs.push({lines,cb});if(G.mode==='play'||G.mode==='say'){G.mode='say'}}
function ask(line,opts,cb){G.msgs.push({lines:[line],opts,cb});G.mode='say'}
let C=null; // drawing context
const wrapCache={};
function wrap(s,w,font){const k=font+w+s;if(wrapCache[k])return wrapCache[k];C.font=font;const out=[];let l='';for(const q of s.split(' ')){const t=l?l+' '+q:q;if(C.measureText(t).width>w&&l){out.push(l);l=q}else l=t}out.push(l);return wrapCache[k]=out}
function text(s,x,y,o={}){const m=C.getTransform();TQ.push({s,o,x:(m.a*x+m.c*y+m.e)/HK,y:(m.b*x+m.d*y+m.f)/HK,k:hypot(m.a,m.b)/HK,al:C.globalAlpha})}
function drawWords(g,K){g.setTransform(K,0,0,K,0,0);g.textBaseline='middle';for(const t of TQ){const o=t.o,z=(o.s||20)*t.k,q=o.h&&z>40?6:3;g.font=o.h?FH(z):FT(z,o.b);g.textAlign=o.a||'left';g.globalAlpha=t.al;const x=round(t.x),y=round(t.y)+1;if(o.o){g.fillStyle=o.o;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(i||j)g.fillText(t.s,x+i*q,y+j*q);if(q>3)g.fillText(t.s,x,y+q*2)}g.fillStyle=o.c||PAPER;g.fillText(t.s,x,y);if(o.b&&!o.o){g.fillText(t.s,x+.8,y)}}g.globalAlpha=1;TQ=[]}
const hideWords=(x,y,w,h)=>{TQ=TQ.filter(t=>t.x<x-60||t.x>x+w+60||t.y<y-6||t.y>y+h+6)};
let rr=function(x,y,w,h,r){C.beginPath();C.moveTo(x+r,y);C.arcTo(x+w,y,x+w,y+h,r);C.arcTo(x+w,y+h,x,y+h,r);C.arcTo(x,y+h,x,y,r);C.arcTo(x,y,x+w,y,r);C.closePath()}
function panel(x,y,w,h,c=PAPER,b=INK){if(G.mode!=='menu')hideWords(x,y,w,h);rr(x,y,w,h,9);C.fillStyle=c;C.fill();C.lineWidth=6;C.strokeStyle=b;C.stroke();rr(x+6,y+6,w-12,h-12,6);C.lineWidth=3;C.strokeStyle=c===PAPER?'#b9925a':'#6a578f';C.stroke()}
function btn(x,y,w,h,f){G.btns.push({x,y,w,h,f})}
const FLY=[['31','Carrow Keep'],['51','Ochre Stair'],['02','Little Carrow'],['33','The Weir'],['04','Buried Granary'],['40','High Ridge'],['43','Wishing Pool'],['00','Barrow Wood']];
function flyList(){const w=R.hush?'hush/':'vale/';return FLY.filter(p=>G.S.seen[w+p[0]]&&ROOMS[w+p[0]]).map(p=>({k:w+p[0],n:R.hush?PRETTY(ROOMS[w+p[0]].opt.name):p[1]}))}
function openFly(){const l=flyList();if(!l.length)return;G.fly={l,i:0};G.mode='fly'}
const UI={tab:'gear',cur:0,opt:0,
 open(t){this.tab=t;G.mode='menu';this.world=R.hush?'hush':'vale';Snd.fx('ui')},
 close(){G.mode='play';Snd.fx('ui',.8)},
 step(dt){const h=In.hit,m=G.mode;
  if(P&&P.hold){P.hold.t+=dt;if(P.hold.q&&P.hold.t>1.3)P.hold=null}
  if(m==='title'){this.tt=(this.tt||0)+dt;this.titleKeys();return true}
  if(m==='end'){this.endStep(dt);return true}
  if(m==='say'){const q=G.msgs[0];if(!q){G.mode='play';return true}q.i=q.i||0;q.c=(q.c||0)+dt*(G.headless?9e9:58);const L=q.lines[q.i],body=L.slice(L.indexOf('|')+1);
    if(floor(q.c/3)!==floor((q.c-dt*58)/3)&&q.c<body.length&&!G.headless)Snd.fx('talk',.8+(hash(L.split('|')[0])%7)/8);
    if(q.opts&&q.c>=body.length){q.s=q.s||0;if(h.up){q.s=(q.s+q.opts.length-1)%q.opts.length;Snd.fx('ui')}if(h.down){q.s=(q.s+1)%q.opts.length;Snd.fx('ui')}
      if(h.act||h.atk){this.pick(q.s)}if(h.roll||h.pause)this.pick(q.opts.length-1);return true}
    if(h.act||h.atk||h.roll){if(q.c<body.length)q.c=9e9;else this.next()}return true}
  if(m==='fly'){const f=G.fly;if(h.up||h.left)f.i=(f.i+f.l.length-1)%f.l.length;if(h.down||h.right)f.i=(f.i+1)%f.l.length;if(h.act||h.atk)this.flyGo();if(h.roll||h.pause)G.mode='play';return true}
  if(m==='menu'){this.menuKeys(h);return true}
  if(m==='play'){if(h.gear){this.open('gear');return true}if(h.map){this.open('map');return true}if(h.pause){this.open('options');return true}}
  return false},
 next(){const q=G.msgs[0];q.i++;q.c=0;Snd.fx('ui',.9);if(q.i>=q.lines.length){G.msgs.shift();G.mode=G.msgs.length?'say':'play';if(q.cb)q.cb()}},
 pick(i){const q=G.msgs.shift();G.mode=G.msgs.length?'say':'play';Snd.fx('ui');q.cb(i)},
 flyGo(){const p=G.fly.l[G.fly.i];G.mode='play';G.flash=.5;Snd.fx('roll');if(p.k===R.key)return;const o=ROOMS[p.k];warpTo(p.k,10*T,7*T)},
 menuKeys(h){const tabs=['gear','map','journal','options'];if(h.pause||h.gear&&this.tab==='gear'||h.map&&this.tab==='map'){this.close();return}
  if(h.tonic||h.roll){this.tab=tabs[(tabs.indexOf(this.tab)+1)%4];Snd.fx('ui');return}if(h.gear)this.tab='gear';if(h.map)this.tab='map';
  if(this.tab==='gear'){const n=TORDER.length;if(h.left)this.cur=(this.cur+n-1)%n;if(h.right)this.cur=(this.cur+1)%n;if(h.up)this.cur=(this.cur+n-5)%n;if(h.down)this.cur=(this.cur+5)%n;
    for(let i=0;i<4;i++)if(h['t'+(i+1)])this.assign(i);if(h.act||h.atk){const s=G.S.slots,i=s.indexOf(null);this.assign(i>=0?i:(this.ls=((this.ls||0)+1)%4))}}
  if(this.tab==='map'&&(h.act||h.atk||h.left||h.right)&&G.S.f.L5)this.world=this.world==='vale'?'hush':'vale';
  if(this.tab==='options'){const o=this.opts();if(h.up)this.opt=(this.opt+o.length-1)%o.length;if(h.down)this.opt=(this.opt+1)%o.length;if(h.act||h.atk)o[this.opt][2](1);if(h.right)o[this.opt][2](1);if(h.left)o[this.opt][2](-1)}},
 assign(i){const k=TORDER[this.cur],s=G.S.slots;if(!G.S.has[k]){Snd.fx('bad');return}const j=s.indexOf(k);if(j>=0)s[j]=s[i];s[i]=k;Snd.fx('clang',1.4);save()},
 opts(){const b=v=>v?'On':'Off',O=G.opt,sv=()=>{Snd.mus=O.mus/10;Snd.sfx=O.sfx/10;Snd.vol();Tape.set(O.rec);try{localStorage.setItem('unrung-bell-opt',JSON.stringify(O))}catch(e){}};
  const l=[['Gentle damage',b(O.gentle),()=>{O.gentle=!O.gentle;sv()}],['Music',O.mus,d=>{O.mus=clamp(O.mus+d,0,10);sv()}],['Soundtrack',O.rec?'Recorded':'Made in code',()=>{O.rec=!O.rec;sv()}],['Sounds',O.sfx,d=>{O.sfx=clamp(O.sfx+d,0,10);sv();Snd.fx('ui')}],['Screen shake',b(O.shake),()=>{O.shake=!O.shake;sv()}],['Art style',LOOKS[look].n,d=>nextLook(d)]];
  if(G.practice)l.push(['End practice','',()=>{endPractice()}]);else{const bs=Object.keys(BOSSROOM).filter(k=>G.S.beat[k]);if(bs.length){this.bp=clamp(this.bp|0,0,bs.length-1);l.push(['Practice boss: '+FOES[bs[this.bp]].name,'Next ▸',d=>{this.bp=(this.bp+1)%bs.length}]);l.push(['Start practice fight','',()=>practice(bs[this.bp])])}
    l.push(['Restart from last checkpoint','',()=>{G.mode='play';G.trans=null;respawn()}]);l.push(['Save and go to title','',()=>{save();G.mode='title';this.tt=0;Snd.play('title')}])}
  if(LIB)l.push(['Back to library','',toLibrary]);l.push(['Close','',()=>this.close()]);return l},
 titleOpts(){const s=readSave(),l=[];if(s)l.push(['Continue',()=>{G.S=s;G.mode='play';resume()}]);l.push([s?'New game':'Begin',()=>{if(s&&!this.sure){this.sure=1;return}this.start()}]);l.push(['How to play',()=>{this.help=!this.help}]);if(LIB)l.push(['Back to library',toLibrary]);return l},
 start(){this.sure=0;G.S=newState();newPlayer();G.fol=null;G.msgs=[];G.lastArea='';G.mode='play';loadRoom('in/home',tc(5),tc(6));P.dir=2},
 titleKeys(){const h=In.hit,l=this.titleOpts();if(this.help){if(Object.keys(h).length)this.help=false;return}this.ti=clamp(this.ti|0,0,l.length-1);if(h.up){this.ti=(this.ti+l.length-1)%l.length;this.sure=0}if(h.down){this.ti=(this.ti+1)%l.length;this.sure=0}if(h.act||h.atk){Snd.start();l[this.ti][1]()}},
 // ----- the ending -----
 end(){G.mode='end';this.e={t:0,s:0};Snd.play('quiet');R.hush=true},
 tour:[['vale/31','Carrow Keep opens its gates. Nobody has cloth on their boots.'],['in/forge','Bram and Odile argue about the bellows, in tune.'],['in/nessa','Nessa is allowed up. She has a list.'],['vale/02','The bells of Little Carrow ring the hour, and the hour is right.'],['vale/13',"A fiddler's daughter comes home to find a man on her step, picking bark out of his hair."],['vale/50','Mother Eel complains about the noise. She has never been happier.'],['vale/04','The desert hums at night.'],['in/wayhouse','Ada teaches seven people one tune. It has eight notes.'],['vale/00','And the First Fork goes back to Barrow Wood, where anyone can hear it.']],
 endStep(dt){const e=this.e;e.t+=dt;const skip=In.hit.act||In.hit.atk;
  if(e.s===0){for(let i=0;i<8;i++){const q=1+i*.55;if(e.t>q&&e.t-dt<=q){Snd.note(i,i===7?.9:.5);if(i===7){Snd.fx('boom');G.flash=1;quake(16)}}}if(e.t>9||skip&&e.t>6){e.s=1;e.t=0;e.i=0;Snd.play('end');this.show()}}
  else if(e.s===1){if(e.t>5.6||skip&&e.t>.6){e.i++;e.t=0;if(e.i>=this.tour.length){e.s=2;e.t=0}else this.show()}}
  else if(e.s===2){if(e.t>46||(skip&&e.t>4)){const S=G.S;G.mode='play';G.msgs=[];S.f.back=0;newPlayer();loadRoom('vale/21',tc(9),tc(6));say(['|The bells are ringing. You can go wherever you like.'])}}},
 show(){const[k]=this.tour[this.e.i];G.fol=null;loadRoom(k,-400,-400);G.mode='end';G.msgs=[];G.banner=null;R.ents=R.ents.filter(e=>!e.foe);if(k==='vale/00'){for(const o of R.ents)if(o.t==='fork')o.took=0}},
};
// ----- drawing the interface -----
function drawHUD(){const S=G.S;C.fillStyle='#1d1630';C.fillRect(0,0,W,HUD);C.fillStyle='#120d1f';C.fillRect(0,HUD-3,W,3);C.fillStyle=BRASS;if(Z===1)for(let i=0;i<40;i++)C.fillRect(i*24,HUD-6+(!LOOKS[look].straight&&hsh(i,4,2)<.34?-3:0),24,3);else{C.beginPath();for(let i=0;i<=80;i++)C.lineTo(i*12,HUD-5+(vn(i*.42,3,2)-.5)*4);C.strokeStyle=BRASS;C.lineWidth=2.4;C.stroke()}
  const n=S.mhp/4;for(let i=0;i<n;i++)heart(24+(i%10)*21,n>10?15+floor(i/10)*18:20,clamp(S.hp-i*4,0,4)/4);
  const y=n>10?52:46;rr(14,y-6,204,12,6);C.fillStyle='#0f0a1a';C.fill();if(S.mp>2){rr(16,y-4,200*S.mp/100,8,4);C.fillStyle=F('half')?'#7fd3c4':'#5fa8d8';C.fill()}
  const A=R.def.area,cn=(x,yy,ic,v)=>{icon(ic,x,yy,.42);text(String(v),x+15,yy+1,{s:19,b:1})};
  cn(246,20,'coin',S.coins);cn(246,48,'bolts',S.bolts);cn(318,20,'pots',S.pots);if(R.A.dun)cn(318,48,'key',S.key[A]||0);else if(S.flasks)cn(318,48,'flask',S.full+'/'+S.flasks);
  if(R.A.dun&&S.great[A])icon('great',372,48,.42);if(R.A.dun&&S.flasks)cn(372,20,'flask',S.full);
  const g=goal(),ls=wrap(g.t,268,FT(17));text(g.g,428,16,{s:15,c:BRASS,b:1});ls.slice(0,2).forEach((l,i)=>text(l,428,34+i*17,{s:17,c:'#e9dcc0'}));
  for(let i=0;i<4;i++){const x=714+i*61,k=S.slots[i];rr(x,8,54,52,8);C.fillStyle='#0f0a1a';C.fill();C.lineWidth=2;C.strokeStyle=k?BRASS:'#4c3d6b';C.stroke();if(k)icon(k,x+27,33,.8);text(String(i+1),x+8,18,{s:14,c:PALE,b:1});btn(x,8,54,52,()=>{if(G.mode==='play')In.hit['t'+(i+1)]=1})}
  if(R.boss&&!R.boss.dead){const b=R.boss,w=420,x=(W-w)/2,yy=H-26;rr(x-4,yy-6,w+8,16,8);C.fillStyle='#120d1fdd';C.fill();rr(x,yy-2,max(8,w*HB(b)),8,4);C.fillStyle=RUST;C.fill();text(b.K.name,W/2,yy-19,{a:'center',h:1,s:26,o:INK})}
  if(R.race>0||R.digT>0)text((R.race||R.digT).toFixed(1),W/2,HUD+38,{a:'center',h:1,s:46,o:INK});
  if(R.key==='d1/30'&&!R.solved){const o=[2,0,3,1],cs=['#e07a4a','#e6c04e','#7fc6a4','#8fb3e8'];text('Ada hums:',330,HUD+26,{s:19,o:INK});o.forEach((q,i)=>{const on=floor(G.t*2)%6===i;C.beginPath();C.arc(430+i*40,HUD+40-q*8,on?12:8,0,TAU);C.fillStyle=cs[q];C.fill();C.lineWidth=2.5;C.strokeStyle=INK;C.stroke();C.beginPath();C.moveTo(430+i*40+(on?11:7),HUD+40-q*8);C.lineTo(430+i*40+(on?11:7),HUD+14-q*8);C.stroke()})}
  if(G.practice)text('Practice fight',12,HUD+18,{s:18,o:INK})}
let heart=function(x,y,f){const p=()=>{C.beginPath();C.moveTo(x,y+7);C.bezierCurveTo(x-13,y-2,x-7,y-11,x,y-4);C.bezierCurveTo(x+7,y-11,x+13,y-2,x,y+7)};p();C.fillStyle='#3d2c4f';C.fill();if(f>0){C.save();C.beginPath();C.rect(x-10,y-12,20*f,24);C.clip();p();C.fillStyle='#e2573f';C.fill();C.restore();C.fillStyle='#ffc9b0';C.fillRect(x-5,y-5,3,3)}p();C.lineWidth=1.6;C.strokeStyle='#0f0a1a';C.stroke()}
function drawSay(){const q=G.msgs[0];if(!q||q.i>=q.lines.length)return;const L=q.lines[q.i||0],c=L.indexOf('|');let nm=L.slice(0,c),body=L.slice(c+1).slice(0,floor(q.c||0));const it=nm[0]==='*',nar=!nm;if(it)nm=nm.slice(1);
  const x=110,w=W-220,h=q.opts?96+q.opts.length*30:128,y=P&&P.y>RH*T*.62&&!it?HUD+14:H-h-16;
  panel(x,y,w,h,nar?PLUM:PAPER);const col=nar?PAPER:INK;let ty=y+30;
  if(nm){if(it)text(nm,x+w/2,y+34,{a:'center',h:1,s:36,c:RUST});else{C.font=FH(24);const tw=C.measureText(nm).width+32;rr(x+22,y-17,tw,34,8);C.fillStyle=RUST;C.fill();C.lineWidth=3;C.strokeStyle=INK;C.stroke();text(nm,x+38,y,{h:1,s:24,c:'#fff2d8'})}ty=y+(it?66:36)}
  const full=wrap(L.slice(c+1),w-64,FT(23));let k=0;for(const l of full){const s=body.slice(k,k+l.length);if(s)text(s,it?x+w/2:x+32,ty,{s:23,c:col,a:it?'center':'left'});k+=l.length+1;ty+=27}
  if(q.opts){if((q.c||0)>=L.length-c-1)q.opts.forEach((o,i)=>{const yy=y+h-20-(q.opts.length-1-i)*30,on=i===(q.s||0);if(on){rr(x+26,yy-14,w-52,28,6);C.fillStyle=nar?'#4b3b72':'#e2c78d';C.fill()}text(o,x+44,yy+1,{s:22,c:col,b:on});btn(x+26,yy-14,w-52,28,()=>UI.pick(i))})}
  else{if((q.c||0)>=L.length-c-1){const b=sin(G.t*7)*3;C.beginPath();C.moveTo(x+w-40,y+h-26+b);C.lineTo(x+w-24,y+h-26+b);C.lineTo(x+w-32,y+h-16+b);C.fillStyle=nar?BRASS:RUST;C.fill()}btn(0,0,W,H,()=>{In.hit.act=1})}}
function drawMenu(){TQ=[];C.fillStyle='#120c1ee8';C.fillRect(0,0,W,H);const tabs=[['gear','Gear'],['map','Map'],['journal','Journal'],['options','Options']];
  tabs.forEach(([k,n],i)=>{const on=UI.tab===k,x=40+i*160;rr(x,14,148,44,10);C.fillStyle=on?RUST:'#33284c';C.fill();text(n,x+74,37,{a:'center',h:1,s:27,c:on?'#fff2d8':PALE});btn(x,14,148,44,()=>{UI.tab=k;Snd.fx('ui')})});
  rr(W-190,14,150,44,10);C.fillStyle='#33284c';C.fill();text('Back to game',W-115,37,{a:'center',s:21});btn(W-190,14,150,44,()=>UI.close());
  ({gear:drawGear,map:drawMap,journal:drawJournal,options:drawOptions})[UI.tab]()}
function drawGear(){const S=G.S;TORDER.forEach((k,i)=>{const x=40+(i%5)*92,y=78+floor(i/5)*92,on=UI.cur===i,h=S.has[k]||k==='pot'&&S.has.pot;rr(x,y,82,82,10);C.fillStyle=on?'#4b3b72':'#241a38';C.fill();C.lineWidth=on?3.5:1.5;C.strokeStyle=on?BRASS:'#4c3d6b';C.stroke();
    if(h)icon(k,x+41,y+42,1.25);const s=S.slots.indexOf(k);if(s>=0){C.beginPath();C.arc(x+68,y+14,11,0,TAU);C.fillStyle=RUST;C.fill();text(String(s+1),x+68,y+15,{a:'center',s:17,b:1})}btn(x,y,82,82,()=>{UI.cur=i;Snd.fx('ui')})});
  const k=TORDER[UI.cur],h=S.has[k];panel(40,362,450,128,PLUM);text(h?TOOLS[k]:'Not found yet',64,390,{h:1,s:30,c:h?BRASS:PALE});if(h)wrap(k==='pot'?'Set one down, step back. Opens cracked walls.':ITEMS[k][1],400,FT(20)).forEach((l,i)=>text(l,64,420+i*23,{s:20}));
  text('Put it on button',40,522,{s:20,c:PALE});for(let i=0;i<4;i++){const x=186+i*76;rr(x,502,66,42,8);C.fillStyle='#33284c';C.fill();C.strokeStyle=BRASS;C.lineWidth=2;C.stroke();text(String(i+1),x+33,524,{a:'center',s:24,b:1});btn(x,502,66,42,()=>UI.assign(i))}
  text('or press 1, 2, 3 or 4',40,568,{s:17,c:PALE});
  // worn things
  const px=530;panel(px,78,390,206,PLUM);text('Worn and carried',px+24,104,{h:1,s:26,c:BRASS});const eq=[['Fork',['None','Fork-staff','First Fork','Tempered','Golden'][S.fork]],['Shield',['None','Buckler','Bright','Ringing'][S.shield]],['Coat',['Apron','Wool Coat','Red Coat'][S.coat]],['Gloves',['None','Hauling','Iron Haulers'][S.gloves]]];
  eq.forEach(([a,b],i)=>{const x=px+24+(i%2)*184,y=134+floor(i/2)*26;text(a,x,y,{s:17,c:PALE});text(b,x+56,y,{s:20,b:1})});
  const ex=['boots','fins','wax','net','oak','brass','glass','primer'].filter(q=>S.has[q]);ex.forEach((q,i)=>icon(q,px+44+i*43,206,.8));
  text('Heart shards '+(S.shards%4)+' of 4',px+24,252,{s:20});for(let i=0;i<4;i++)heart(px+206+i*24,250,i<S.shards%4?1:0);
  // the melody
  panel(px,300,390,190,PAPER);text('The melody',px+24,326,{h:1,s:26,c:RUST});C.strokeStyle='#8f7650';C.lineWidth=1.4;for(let i=0;i<5;i++){C.beginPath();C.moveTo(px+24,366+i*14);C.lineTo(px+366,366+i*14);C.stroke()}
  for(let i=0;i<8;i++){const x=px+52+i*42,y=429-i*7,g=i<S.notes||i===7&&F('ended');C.globalAlpha=g?1:.22;C.save();C.translate(x,y);C.rotate(-.35);C.beginPath();C.ellipse(0,0,9,6.5,0,0,TAU);C.fillStyle=INK;C.fill();C.restore();C.lineWidth=2.4;C.strokeStyle=INK;C.beginPath();C.moveTo(x+8,y-2);C.lineTo(x+8,y-38);C.stroke();text(g?NN[i]:'?',x,458,{a:'center',s:18,c:INK,b:1});C.globalAlpha=1;if(g)btn(x-20,350,40,120,()=>Snd.note(i))}
  rr(px,502,390,42,8);C.fillStyle=S.full?RUST:'#33284c';C.fill();text(S.flasks?'Drink a tonic ('+S.full+' of '+S.flasks+' full)':'No flask yet',px+195,524,{a:'center',s:21});btn(px,502,390,42,()=>drinkTonic())}
const BIO={wood:'#8f5a2c',rock:'#7d7686',water:'#4d8f9c',field:'#a8a04a',ochre:'#c98f3f',town:'#b98a5a',sand:'#dcb872',marsh:'#7d8a52'},BIOH={wood:'#453a5e',rock:'#4a4760',water:'#34506b',field:'#55527a',ochre:'#665a80',town:'#5a4f74',sand:'#6d6788',marsh:'#444a66'};
function drawMap(){const S=G.S,g=goal();if(R.A.dun){text('Level '+R.A.n+': '+R.A.name,W/2,92,{a:'center',h:1,s:36,c:BRASS});const rs=Object.values(ROOMS).filter(r=>r.area===R.def.area);const xs=rs.map(r=>r.rx),ys=rs.map(r=>r.ry),x0=min(...xs),x1=max(...xs),y0=min(...ys),y1=max(...ys),cw=min(110,840/(x1-x0+1)),chh=min(76,400/(y1-y0+1)),ox=W/2-(x1-x0+1)*cw/2,oy=140;
    if(R.A.n===5)text('Nobody ever drew a map of this place.',W/2,320,{a:'center',s:24,c:PALE});else for(const r of rs){const x=ox+(r.rx-x0)*cw,y=oy+(r.ry-y0)*chh,sn=S.seen[r.key];if(!sn&&!S.great[r.area])continue;rr(x+4,y+4,cw-8,chh-8,6);C.fillStyle=sn?'#5a4a86':'#2a2042';C.fill();C.lineWidth=2;C.strokeStyle=r.key===R.key?BRASS:'#8674b8';C.stroke();for(const k in r.doors){C.fillStyle=sn?'#8674b8':'#443763';const c=[x+cw/2,y+chh/2],d={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]}[k];C.fillRect(c[0]+d[0]*(cw/2-3)-5,c[1]+d[1]*(chh/2-3)-5,10,10)}
      if(r.ents.some(e=>e.t==='boss'))text(F(r.key+'#s')?'✓':'☠',x+cw/2,y+chh/2,{a:'center',s:26});if(r.key===R.key){C.beginPath();C.arc(x+cw/2+P.x/W*cw*.6-cw*.3,y+chh/2+P.y/528*chh*.6-chh*.3,6+sin(G.t*6),0,TAU);C.fillStyle=BRASS;C.fill()}}
    text('Goal: '+g.t,W/2,570,{a:'center',s:21});return}
  const w=UI.world;text(w==='hush'?'The Hush':'Carrow Vale',W/2,90,{a:'center',h:1,s:36,c:BRASS});const cw=136,ch=84,ox=(W-cw*6)/2,oy=116;
  for(let y=0;y<5;y++)for(let x=0;x<6;x++){const k=w+'/'+x+y,r=ROOMS[k],X=ox+x*cw,Y=oy+y*ch,sn=S.seen[k];C.fillStyle=sn?(w==='hush'?BIOH:BIO)[r.opt.b]:'#231a36';rr(X+2,Y+2,cw-4,ch-4,3);C.fill();
    if(sn){wrap(PRETTY(r.opt.name),cw-16,FT(16)).slice(0,2).forEach((l,i)=>text(l,X+8,Y+17+i*17,{s:16,c:w==='hush'?PAPER:INK,b:1}));if(r.ents.some(e=>/^d\d/.test(e.arg||''))){const n=AREAS[r.ents.find(e=>/^d\d/.test(e.arg||'')).arg.split(':')[0]].n;C.beginPath();C.arc(X+cw-20,Y+ch-20,13,0,TAU);C.fillStyle=INK;C.fill();text(String(n),X+cw-20,Y+ch-19,{a:'center',s:17,b:1})}}
    if(g.pin===k){const b=abs(sin(G.t*4))*5;C.beginPath();C.moveTo(X+24,Y+ch-10-b);C.lineTo(X+14,Y+ch-30-b);C.arc(X+24,Y+ch-32-b,10,PI,0);C.closePath();C.fillStyle=RUST;C.fill();C.lineWidth=2;C.strokeStyle='#fff2d8';C.stroke()}
    const here=(R.over&&k===R.key)||(!R.over&&OUT[R.key]&&OUT[R.key].room===k);if(here){C.lineWidth=4;C.strokeStyle='#fff2d8';rr(X+5,Y+5,cw-10,ch-10,3);C.stroke()}}
  text('Goal: '+g.t,W/2,558,{a:'center',s:21});if(S.f.L5){text('Tap the map or press Space to see the other world',W/2,582,{a:'center',s:17,c:PALE});btn(ox,oy,cw*6,ch*5,()=>{UI.world=w==='vale'?'hush':'vale'})}}
function drawJournal(){const l=journal();text(l[0]?l[0].g:'',40,96,{h:1,s:36,c:BRASS});let y=140;for(const s of l){if(y>570)break;const c=s.done?'#8b7ea8':s.main?'#fff2d8':'#e2d3b4';rr(42,y-12,24,24,5);C.lineWidth=2;C.strokeStyle=s.done?'#6fae8f':s.main?BRASS:'#8674b8';C.stroke();if(s.done){C.beginPath();C.moveTo(47,y);C.lineTo(53,y+6);C.lineTo(62,y-7);C.lineWidth=3;C.stroke()}
    text(s.t,80,y+1,{s:23,c,b:s.main});const p=s.pin.startsWith('vale')||s.pin.startsWith('hush')?PRETTY(ROOMS[s.pin].opt.name)+(s.pin[0]==='h'?' (Hush)':''):'';text(s.main?'Main goal':(s.opt&&!s.done?'Optional: ':'')+p,W-40,y+1,{s:18,c:s.main?BRASS:'#9a8bbd',a:'right'});y+=36}}
function drawOptions(){const o=UI.opts();const gap=min(46,(H-120)/(o.length-1));o.forEach(([n,v,f],i)=>{const y=92+i*gap,on=UI.opt===i;rr(40,y-19,560,40,8);C.fillStyle=on?'#4b3b72':'#241a38';C.fill();text(n,60,y+1,{s:23,b:on});text(String(v),580,y+1,{s:22,a:'right',c:BRASS});btn(40,y-19,560,40,()=>{UI.opt=i;f(1)});if(typeof v==='number'){rr(612,y-19,44,40,8);C.fillStyle='#241a38';C.fill();text('−',634,y,{a:'center',s:26});btn(612,y-19,44,40,()=>f(-1))}});
  drawHelp(676,78,254)}
function drawHelp(x,y,w){const l=[['Move','WASD or arrows'],['Strike','Space or J'],['Spin','Hold strike, let go'],['Roll, dash','Shift or K'],['Talk, lift, open','E or L'],['Tools','1 2 3 4'],['Tonic','Q'],['Gear','G or Tab'],['Map','M'],['Options','Esc'],['Art style','F']];text('Controls',x,y+12,{h:1,s:28,c:BRASS});l.forEach(([a,b],i)=>{text(a,x,y+44+i*42,{s:18,c:PALE});text(b,x,y+63+i*42,{s:20,b:1})})}
function drawFly(){const f=G.fly;C.fillStyle='#120c1ecc';C.fillRect(0,0,W,H);panel(280,90,400,60+f.l.length*44,PLUM);text('Fly to',480,122,{a:'center',h:1,s:32,c:BRASS});f.l.forEach((p,i)=>{const y=166+i*44;if(i===f.i){rr(300,y-18,360,38,7);C.fillStyle='#4b3b72';C.fill()}text(p.n,480,y+1,{a:'center',s:24,b:i===f.i});btn(300,y-18,360,38,()=>{f.i=i;UI.flyGo()})})}
function drawEnd(){const e=UI.e;if(e.s===0){C.fillStyle='#0f0a1a';C.fillRect(0,0,W,H);const n=clamp(floor((e.t-1)/.55)+1,0,8);bigBell(W/2,390,1.5,n>=8?1:0,false);for(let i=0;i<n;i++){C.beginPath();C.arc(W/2,300,60+i*52+(e.t-1-i*.55)*60,0,TAU);C.lineWidth=5;C.strokeStyle='rgba(220,165,60,'+clamp(1-(e.t-1-i*.55)*.4,0,1)+')';C.stroke()}
    if(n)text(NN.slice(0,n).join('  '),W/2,540,{a:'center',h:1,s:44,c:BRASS});return}
  if(e.s===1){const a=clamp(e.t/.7,0,1)*clamp((5.6-e.t)/.6,0,1);C.fillStyle='#0f0a1a';C.fillRect(0,0,W,HUD);C.fillStyle='rgba(15,10,26,'+(1-a)+')';C.fillRect(0,0,W,H);C.globalAlpha=a;const ls=wrap(UI.tour[e.i][1],760,FT(27));C.fillStyle='#1b1524e6';C.fillRect(0,H-52-ls.length*32,W,52+ls.length*32);ls.forEach((l,i)=>text(l,W/2,H-32-(ls.length-1-i)*32,{a:'center',s:27}));C.globalAlpha=1;return}
  C.fillStyle='#1a1230';C.fillRect(0,0,W,H);bigBell(W/2,H+40,1.2,1,false);const S=G.S,y0=H+40-e.t*36,L=[['The Unrung Bell',60,BRASS],['',20],['Produced by Jack Orville Rose Jr',34,PAPER],['',40],['Falls',30,BRASS]];for(let i=1;i<=14;i++)L.push([AREAS['d'+i].name+':  '+(S.falls[i]||0),24,PAPER]);L.push(['Out in the world:  '+(S.falls[0]||0),24,PAPER],['',20],['Heart shards found: '+S.shards,24,PAPER],['Time: '+floor(S.time/3600)+' h '+floor(S.time/60%60)+' min',24,PAPER],['',50],['Thank you for listening',44,BRASS]);
  let y=y0;for(const[s,z,c]of L){if(s&&y>-40&&y<H+40)text(s,W/2,y,{a:'center',h:z>28,s:z,c,o:'#1a1230'});y+=z+16}}
function drawTitle(){const t=UI.tt||0;titleArt(t);put(C,titleLetters(),W/2-uw(titleLetters())*1.5,30);
  if(UI.help){TQ=[];C.fillStyle='#120c1ef2';C.fillRect(0,0,W,H);const l=[['Move','WASD or arrows'],['Strike','Space or J. Hold and let go to spin'],['Roll','Shift or K. Later, hold it to dash'],['Talk, open, lift','E, L or Enter'],['Use a tool','1, 2, 3, 4'],['Drink a tonic','Q'],['Gear, map, options','G, M, Esc'],['On a phone','Drag on the left, buttons on the right'],['Change art style','F, or R1 and R2 on a controller'],['Controller','A use, B roll, X strike, Y tonic'],['Controller tools','L1, L2, then click the sticks']];text('How to play',W/2,70,{a:'center',h:1,s:50,c:BRASS});l.forEach(([a,b],i)=>{text(a,300,132+i*40,{a:'right',s:24,c:PALE});text(b,330,132+i*40,{s:24,b:1})});btn(0,0,W,H,()=>UI.help=false);return}
  const l=UI.titleOpts();l.forEach(([n,f],i)=>{const tight=l.length>3,y=tight?438+i*39:446+i*49,bh=tight?35:44,on=i===(UI.ti|0);let s=n;if(n==='New game'&&UI.sure)s='Erase the old game and begin?';C.font=FT(27,1);const w=max(230,C.measureText(s).width+50);rr(W/2-w/2,y-bh/2,w,bh,9);C.fillStyle=on?RUST:'#2b2140e6';C.fill();C.lineWidth=2;C.strokeStyle=on?'#ffe3a6':'#6a578f';C.stroke();text(s,W/2,y+2,{a:'center',s:tight?24:27,b:1});btn(W/2-w/2,y-bh/2,w,bh,()=>{Snd.start();Snd.play('title');UI.ti=i;f()})});
  text('Produced by Jack Orville Rose Jr',W/2,584,{a:'center',s:18,c:'#d6c6ee',o:'#1a1230',ow:4})}
