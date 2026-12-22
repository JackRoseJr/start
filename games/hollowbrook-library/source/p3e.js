/* ================= PART 3E: BOOK STACKS, COMPUTER + CARD CATALOGS, MEDIA, TAMMY IN EVERY LIBRARY =================
   Produced by Jack Orville Rose Jr. */
const wf=()=>FLR[P.floor];
function reachSet(f){if(f.reach)return f.reach;const sp=f.spawn0||(f.spawn||[0,0]),S=.7,key=(i,j)=>i*1000+j,seen=new Set(),q=[[Math.round(sp[0]/S),Math.round(sp[1]/S)]];seen.add(key(q[0][0],q[0][1]));const pts=[[sp[0],sp[1]]];
  while(q.length){const [i,j]=q.pop();[[1,0],[-1,0],[0,1],[0,-1]].forEach(d=>{const a=i+d[0],b=j+d[1],k=key(a,b);if(seen.has(k)||Math.abs(a*S)>29||Math.abs(b*S)>21)return;if(blocked(a*S,b*S,f.id))return;seen.add(k);pts.push([a*S,b*S]);q.push([a,b])})}
  f.reach=seen;f.reachPts=pts;f.reachS=S;return seen}
function freeSpot(f,w,d,minD=4,seed=1,mg=.8){const R=reachSet(f),S=f.reachS,sp=f.spawn0||[0,0],r=rng(f.li*57+seed*11),ok=(x,z)=>R.has(Math.round(x/S)*1000+Math.round(z/S))&&!blocked(x,z,f.id);
  for(let t=0;t<500;t++){const x=sp[0]+(r()-.5)*(t<250?30:56),z=sp[1]+(r()-.5)*(t<250?24:42);if(Math.hypot(x-sp[0],z-sp[1])<minD)continue;if(f.gy&&f.gy(x,z)>.01)continue;let good=true;for(let dx=-w/2-mg;dx<=w/2+mg&&good;dx+=.7)for(let dz=-d/2-mg;dz<=d/2+mg;dz+=.7)if(!ok(x+dx,z+dz)){good=false;break}if(good)return[x,z]}return mg>.1?freeSpot(f,w,d,Math.min(minD,2),seed,0):null}
function addStacks(f){const need=Math.max(0,Math.ceil((10-(f.zones||[]).length)/2));for(let k=0;k<need;k++){const s=freeSpot(f,3.2,1.2,4,k+1);if(!s)break;const pal=[LEATH,VELL,NAVY][k%3];
  shelf(f,s[0],s[1]+.24,3,2.6,0,{pal,wood:0x4a2e1a,y:0,seed:k+20,prox:true});shelf(f,s[0],s[1]-.24,3,2.6,Math.PI,{pal,wood:0x4a2e1a,y:0,seed:k+30,prox:true})}}
const DVDT=['The Quiet Reading Room','Atlas of the Night Sky','How Books Were Made','A Walk Through Old Cities','Lectures on Light and Lenses','The Map Makers','Voices of the Archive','Inside the Reading Room'],CDT=()=>[0,7,14,21,28,35,42,49].map(i=>SONGT[i%SONGT.length]),TAPT=['Calculus I, Lecture Series (1987)','Learn to Type in Ten Days','Oral History: The Town Library','Study Skills for Exams','Spanish for Travellers, Tape 1','Introductory Chemistry, Side A','Poetry Readings, Evening Hall','The Great Explorers, Part 3'];
function addMedia(f){const s=freeSpot(f,2.6,1.0,5,9);if(!s)return;const [x,z]=s,m=ph(tSpines(BRIGHT.concat(MONO),77),{sh:8});mB(f,2.4,2.0,.5,MC(0x2a2a30),x,1,z);[[1,0],[-1,Math.PI]].forEach(([q,ry])=>{const [ox,oz]=rot(ry,0,.27);mP(f,2.3,1.9,m,x+ox,1,z+oz,ry,0,2);mP(f,2.3,.4,bsm(signTex('MEDIA','DVD · CD · CASSETTE')),x+ox,2.25,z+oz,ry,0,1);f.proxy('wmedia',x+ox*1.5,1.1,z+oz*1.5,2.3,2,.6,{i:f.li})});f.colBox(x,z,2.4,.5)}
function catCorner(f,x,z,ry){const [tx,tz]=rot(ry,4.4,0),[cx,cz]=rot(ry,6.6,0),[ox,oz]=rot(ry,0,.1),[o2x,o2z]=rot(ry,0,.3);
  f.box(0x4a3020,x+tx,.38,z+tz,1.0,.76,.6,ry);f.box(0x1a1a20,x+tx,1.02,z+tz,.75,.5,.07,ry);const [sx,sz]=rot(ry,0,.045);mP(f,.66,.4,bsm(null,{c:0x7ab8ff,fog:false}),x+tx+sx,1.02,z+tz+sz,ry,0,1);f.box(0x2a2a30,x+tx,.8,z+tz,.5,.03,.18,ry);f.proxy('wcat',x+tx+ox*3,1.0,z+tz+oz*3,1.2,1.6,.9,{i:f.li});f.colBox(x+tx,z+tz,1,.8);
  mB(f,1.3,1.5,.55,MC(0x5a3a22),x+cx,.75,z+cz,ry);mP(f,1.2,1.4,bsm(wtex('cabT',256,256,(g,w,h)=>{g.fillStyle='#6a4426';g.fillRect(0,0,w,h);for(let a=0;a<4;a++)for(let b=0;b<7;b++){g.fillStyle='#5a3a20';g.fillRect(4+a*62,4+b*36,56,32);g.strokeStyle='#2a1a0c';g.strokeRect(4+a*62,4+b*36,56,32);g.fillStyle='#c9a24a';g.fillRect(24+a*62,14+b*36,16,5);g.fillStyle='#e8dcc0';g.fillRect(18+a*62,22+b*36,28,6)}},false),{}),x+cx+o2x,.75,z+cz+o2z,ry,0,1);f.proxy('wcab',x+cx+ox*3,.8,z+cz+oz*3,1.4,1.6,.9,{i:f.li});f.colBox(x+cx,z+cz,1.3,.8)}
/* ----- zone helpers ----- */
const zlabel=(f,k)=>{const z=(f.zones||[])[k]||[0,0];return `Stack ${k+1} · ${z[1]<-6?'north':z[1]>6?'south':'central'} ${z[0]<-10?'west':z[0]>10?'east':'middle'} area`};
const wzone=(f,w)=>(w.id*13+w.s*5)%Math.max(1,(f.zones||[]).length);
const wrow=w=>`<button class="row" data-w="${w.id}"><span class="sw2" style="background:#${w.col.getHexString()}"></span><span class="rt">${esc(w.title)}<small>${esc(w.author)} · ${esc(w.call)}</small></span><span class="chev">›</span></button>`;
function openWBook(w,back){const f=wf(),k=wzone(f,w),id=bestCopy(w),av=w.copies.filter(c=>B.st[c]===0).length,z=(f.zones||[])[k]||[0,0];
  openPanel('wbook',w.title,`<div class="kv"><div><small>Author · edition</small><span>${esc(w.author)} · ${ord(w.ed)} ed.</span></div><div><small>Call number · subject</small><span>${esc(w.call)} · ${esc(SUBJ[w.s].n)}</span></div><div><small>Where to find it here</small><span>${esc(zlabel(f,k))}</span></div><div><small>Copies</small><span>${av} of ${w.copies.length} available</span></div></div>
  <div class="rrow"><button class="btn pri" id="wbg">Guide me</button><button class="btn" id="wbr">Preview</button><button class="btn" id="wbt" ${id<0?'disabled':''}>Take a copy</button><button class="btn" id="wbb">Back</button></div>`);
  $('#wbg').onclick=()=>{closePanel(true);setGuideT(z[0],z[1],f.id,zlabel(f,k).split(' · ')[0]);toast(`Follow the green line to ${zlabel(f,k)}.`,5)};
  $('#wbr').onclick=()=>openReader(id>=0?id:w.copies[0],id>=0);
  $('#wbt').onclick=()=>{take(id);closePanel(true)};$('#wbb').onclick=()=>{back?back():closePanel(true)}}
function openWShelf(i,k){const f=wf(),list=works.filter(w=>wzone(f,w)===k).sort((a,b)=>a.call<b.call?-1:1).slice(0,70);
  openPanel('wshelf',`Stack ${k+1}`,`<div class="mut">${esc(LIBS[i].n)} · ${esc(zlabel(f,k))}. Tap a book to read it or take a copy.</div><div class="grp" id="wsl">${list.map(wrow).join('')}</div>`);
  $('#wsl').onclick=e=>{const b=e.target.closest('[data-w]');if(b)openWBook(works[+b.dataset.w],()=>openWShelf(i,k))}}
function openWCatalog(){let sub=-1;const f=wf();
  openPanel('wcat',`${LIBS[f.li].n.split(',')[0]} · computer catalog`,`<input type="search" id="q" placeholder="Search a title, topic, author or call number" autocomplete="off"><div class="chips" id="chips"><button class="chip on" data-s="-1">All</button>${SUBJ.map((S,i)=>`<button class="chip" data-s="${i}">${esc(S.n)}</button>`).join('')}</div><div class="grp" id="res"></div>`,true);
  const run=()=>{const q=$('#q').value.trim().toLowerCase();let l=works.filter(w=>(sub<0||w.s===sub)&&(!q||(w.title+' '+w.author+' '+w.call+' '+SUBJ[w.s].n).toLowerCase().includes(q))).slice(0,60);$('#res').innerHTML=l.length?l.map(wrow).join(''):'<div style="padding:16px;color:#8e8e93">No match. Try a broader word.</div>'};
  $('#q').addEventListener('input',run);$('#chips').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;sub=+c.dataset.s;document.querySelectorAll('#chips .chip').forEach(x=>x.classList.toggle('on',x===c));run()};
  $('#res').onclick=e=>{const b=e.target.closest('[data-w]');if(b)openWBook(works[+b.dataset.w],openWCatalog)};run()}
function openWCabinet(){openPanel('wcab','Card catalog',`<div class="mut">Pull a drawer. Every card says which stack holds the book.</div><div class="chips" id="dg">${LETS.map(l=>`<button class="chip" data-l="${l}" style="min-width:46px">${l}</button>`).join('')}</div>`);
  $('#dg').onclick=e=>{const b=e.target.closest('[data-l]');if(b)openWDrawer(b.dataset.l)}}
function openWDrawer(l){const list=drawerWorks(l);openPanel('wdr',`Drawer ${l}`,`<div class="mut">${list.length} card${list.length===1?'':'s'}</div><div class="grp" id="wdl">${list.length?list.slice(0,80).map(wrow).join(''):'<div style="padding:16px;color:#8e8e93">Nothing is filed here yet.</div>'}</div><div class="rrow"><button class="btn" id="wdb">Back to drawers</button></div>`);
  $('#wdl').onclick=e=>{const b=e.target.closest('[data-w]');if(b)openWBook(works[+b.dataset.w],()=>openWDrawer(l))};$('#wdb').onclick=openWCabinet}
function openWMedia(i){const sec=(t,a)=>`<div class="kv"><div><small>${t}</small><span>${a.map(esc).join('<br>')}</span></div></div>`;openPanel('wmedia','Media shelves',`<div class="mut">Placeholder listings until real media are added.</div>${sec('DVD',DVDT)}${sec('CD · cool jazz',CDT())}${sec('Cassette tapes',TAPT)}<div class="rrow"><button class="btn pri" id="wmx">Done</button></div>`);$('#wmx').onclick=()=>closePanel(true)}
/* ----- Tammy, the librarian of every library ----- */
function placeTammy(floorId){const L=LIB,f=FLR[floorId];f.g.add(L.p.g);L.floor=floorId;L.mv=false;L.talk=false;L.path=[];L.carry=L.carry||[];L.greeted=false;L.field=null;
  if(floorId===1){L.x=-14;L.z=17.4;L.state='desk';L.timer=10;L.face=Math.PI;return}
  reachSet(f);const sp=f.spawn0||[0,0];let best=null;
  for(const p of f.reachPts){const d=Math.hypot(p[0]-sp[0],p[1]-sp[1]);if(d>6&&d<9){best=p;break}}
  L.x=best?best[0]:sp[0]-6;L.z=best?best[1]:sp[1];L.state='idle';L.face=Math.atan2(sp[0]-L.x,sp[1]-L.z)}
