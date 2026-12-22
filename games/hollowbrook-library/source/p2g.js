/* ================= PART 2G: UI APPS, HOOKS, INPUT ================= */
const lrow=(t,s,a='',lead='',tail='›')=>`<button class="row" ${a}>${lead}<span class="rt">${t}${s?`<small>${s}</small>`:''}</span><span class="chev">${tail}</span></button>`;
const songInfo=i=>({title:SONGT[i],inst:INST[i%13].n,key:KN[(i*7+5)%12]+(i%3===1?' minor':' major'),bpm:84+((i*13)%46)});
function hoverList(){const a=PROXS[P.floor]||[];return LIB.floor===P.floor?a.concat([libProxy]):a}

/* ---------- HOME / ELEVATOR ---------- */
function openHome(){
  const W=!!(FLR[P.floor]&&FLR[P.floor].world);
  const apps=W?[['Libraries','⌂','#0a84ff',()=>showSelect(true)],['Map','◎','#30d158',openMap],['Music','♪','#ff375f',()=>openMusic()],['Notes','✎','#ffd60a',openNotes],['Card','▭','#ff9f0a',openCard],['About','ⓘ','#8e8e93',openAbout],['Settings','⚙','#636366',openPause]]
  :[['Libraries','⌂','#0a84ff',()=>showSelect(true)],['Catalog','▤','#0a84ff',()=>openCatalog()],['Map','◎','#30d158',openMap],['Card','▭','#ff9f0a',openCard],['Notes','✎','#ffd60a',openNotes],['Music','♪','#ff375f',()=>openMusic()],['Elevator','⇅','#8e8e93',openElevator],['Dinosaurs','◈','#bf5af2',dinoIndex],['Shelves','▦','#64d2ff',openLocator],['Board','▣','#ff6961',openBoard],['About','ⓘ','#8e8e93',openAbout],['Settings','⚙','#636366',openPause]];
  const ms=MUS.meta;
  openPanel('home',W?'Libraries':'Hollowbrook',`<div class="wg"><div><small>Day ${G.day}</small><b>${fmt(G.min)}</b><span>${esc(FNAME[P.floor])}</span></div><div><small>Now playing</small><b>${ms?esc(ms.title):'Silence'}</b><span>${ms?esc(ms.inst)+' · '+esc(ms.key):''}</span></div></div>
   <div class="home">${apps.map((a,i)=>`<button class="app" data-a="${i}"><i style="background:${a[2]}">${a[1]}</i>${a[0]}</button>`).join('')}</div>
   <div class="rrow"><button class="btn pri" id="hres">Back to the library</button></div>`);
  $('#hres').onclick=()=>closePanel(true);
  document.querySelector('.home').onclick=e=>{const b=e.target.closest('[data-a]');if(b)apps[+b.dataset.a][3]()}}
function openElevator(){
  openPanel('elev','Elevator',`<div class="mut">You are on <b>${esc(FNAME[P.floor])}</b>. Choose a floor.</div><div id="elist" class="grp"></div>`);
  $('#elist').innerHTML=[...FLRS].reverse().map(id=>lrow(esc(FNAME[id].replace(/^[^·]*· /,'')),esc(FSUB[id]),`data-f="${id}"${id===P.floor?' disabled':''}`,`<span class="fl">${FLBL(id)}</span>`,id===P.floor?'here':'›')).join('');
  $('#elist').onclick=e=>{const b=e.target.closest('[data-f]');if(!b||b.disabled)return;closePanel(true);goFloor(+b.dataset.f)}}

/* ---------- MUSIC APP ---------- */
let musMode='';
function onSong(){if(panelKind==='music')renderMusic()}
function openMusic(mode){musMode=mode||'';openPanel('music',mode==='tape'?'Cassette deck':mode==='cd'?'CD player':'Music',`<div id="np"></div><div class="rrow"><button class="btn pri" id="mp"></button><button class="btn" id="ms">Skip</button><button class="btn" id="mt"></button></div><div class="mut">50 original cool-jazz tunes, 64 bars each, one instrument per tune. Pick any one.</div><div id="mlist" class="grp"></div>`);
  $('#mp').onclick=()=>{MUS.pause(MUS.on);renderMusic()};$('#ms').onclick=()=>MUS.next();$('#mt').onclick=()=>{MUS.setTape(!MUS.tape);renderMusic()};
  $('#mlist').innerHTML=SONGT.map((t,i)=>{const s=songInfo(i);return lrow(esc(s.title),`${esc(s.inst)} · ${esc(s.key)} · ${s.bpm} bpm`,`data-i="${i}"`,`<span class="fl sm">${i+1}</span>`)}).join('');
  $('#mlist').onclick=e=>{const b=e.target.closest('[data-i]');if(b){MUS.play(+b.dataset.i);if(musMode==='tape')MUS.setTape(true)}};
  if(mode==='tape')MUS.setTape(true);renderMusic()}
function renderMusic(){const m=MUS.meta;if(!$('#np'))return;$('#np').innerHTML=m?`<div class="npc"><small>NOW PLAYING</small><b>${esc(m.title)}</b><span>${esc(m.inst)} · ${esc(m.key)} · ${m.bpm} bpm</span></div>`:'<div class="npc"><b>Music starts when you enter.</b></div>';
  $('#mp').textContent=MUS.on?'Pause':'Play';$('#mt').textContent=MUS.tape?'Tape sound: on':'Tape sound: off';
  document.querySelectorAll('#mlist .row').forEach(r=>r.classList.toggle('cur',m&&+r.dataset.i===m.i))}

/* ---------- SEATS ---------- */
function sitGen(c){if(NPCS.some(n=>n.f===P.floor&&n.seat&&Math.hypot(n.x-c.x,n.z-c.z)<.55)){toast('Someone is already sitting there.');return}
  P.seat=c;P.x=c.x;P.z=c.z;P.yaw=c.yaw;P.pitch=c.pitch;toast(P.floor===5?'You recline. Look up. Press E to stand.':'You sit down. Press E to stand.',3.5)}
function cinemaSit(h){const i=Math.max(0,Math.min(11,Math.round((Math.abs(h.pt.x)-1.5)/.95))),x=h.sd*(1.5+.95*i);sitGen({x,z:h.zc,yaw:0,sx:x,sz:h.zc+.62,y:h.top,pitch:.02,fl:4})}

/* ---------- FLOOR APPS ---------- */
function openDisplay(k){const a=ARCH1[k];openPanel('disp',a[0],`<div class="say">${esc(a[1])}</div><div class="mut">Special collection ${k+1} of ${ARCH1.length}. Please look but do not touch.</div><div class="rrow"><button class="btn" id="a1">‹ Previous</button><button class="btn" id="a2">Next ›</button></div>`);$('#a1').onclick=()=>openDisplay((k+7)%8);$('#a2').onclick=()=>openDisplay((k+1)%8)}
function openArchNote(){openPanel('arch','Archivist’s note',`<div class="say">Welcome to the archive. Everything here is on loan from the town’s memory. Handle with clean hands.<br><br>The oldest drawers stick in damp weather. If you hear footsteps below the building at night, that is only the boiler. Probably.<br><br><i>— The Night Archivist</i></div>`)}
function openCafe(){openPanel('cafe','Tea & Quiet',`<div class="grp">${lrow('Pot of green tea','Served at the counter','data-d="Green tea. Warm hands and a calmer mind."')}${lrow('Earl Grey','Strong, with lemon','data-d="Earl Grey. It smells like a good chapter."')}${lrow('Peppermint tea','Caffeine-free','data-d="Peppermint. Your focus feels a little sharper."')}${lrow('Water','Cold, in a paper cup','data-d="Cold water. You are hydrated and ready."')}</div><div class="mut">Cups stay at the counter. No food near the books.</div><div id="cdr"></div>`);
  $('#pbody').querySelector('.grp').onclick=e=>{const b=e.target.closest('[data-d]');if(b){$('#cdr').innerHTML=`<div class="say">${esc(b.dataset.d)}</div>`;P.noise=Math.max(0,P.noise-30);sfx.click()}}}
function printerInfo(i){openPanel('prt','3D printer',`<div class="say">Printing: ${i?'a tiny bookend shaped like an open book':'a pencil cup with a spiral base'}.<br><br>Layer height 0.2 mm · PLA filament · about 3 hours remaining.</div><div class="mut">Please do not touch the print head. It is hot and very patient.</div>`)}
function openStation(i){const s=STN[i];
  const body=s[4]==='media'?`<div class="rrow"><button class="btn pri" id="sd">${i===0?'Preview a disc':i===1?'Play a CD':'Play a tape'}</button></div>`:`<div class="rrow"><button class="btn pri" id="sd">Play a demo</button></div>`;
  openPanel('stn',s[0],`<div class="stats"><div><b>${s[2]}</b><span>year</span></div><div><b style="font-size:15px">${esc(s[3])}</b><span>maker</span></div><div><b style="font-size:15px">${s[4]==='media'?'Media':s[8][0]+'×'+s[8][1]}</b><span>${s[4]==='media'?'format':'screen'}</span></div></div><div class="say"><b>${esc(s[1])}</b><br>${esc(s[5])}</div>${body}<div class="rrow"><button class="btn" id="sp">‹ Previous</button><button class="btn" id="sn">Next ›</button></div>`);
  $('#sp').onclick=()=>openStation((i+15)%16);$('#sn').onclick=()=>openStation((i+1)%16);
  $('#sd').onclick=()=>{if(i===0)dvdPreview();else if(i===1)openMusic('cd');else if(i===2)openMusic('tape');else playDemo(i)}}
function dvdPreview(){let k=0;openPanel('dvd','DVD player',`<canvas id="dvc" width="480" height="210"></canvas><div class="chips" id="dch">${FILMS.map((f,j)=>`<button class="chip${j?'':' on'}" data-k="${j}">${esc(f[0])}</button>`).join('')}</div><div class="mut">These short films also show on Floor 4, in the cinema.</div>`);
  const cv=$('#dvc'),g=cv.getContext('2d'),t0=performance.now();const loop=()=>{if(panelKind!=='dvd')return;drawFilm(g,480,210,(performance.now()-t0)/1000%40,k);requestAnimationFrame(loop)};loop();
  $('#dch').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;k=+b.dataset.k;document.querySelectorAll('#dch .chip').forEach(x=>x.classList.toggle('on',x===b))}}
const DK=new Set();
function playDemo(i){const s=STN[i],W=s[8][0],H=s[8][1],pal=s[6];
  openPanel('demo',s[0]+' demo',`<canvas id="dcv" width="${W}" height="${H}"></canvas><div class="mut">Arrow keys or WASD move you. Collect coins and dodge the blocks.</div><div class="pad"><button data-k="ArrowUp">▲</button><button data-k="ArrowLeft">◀</button><button data-k="ArrowDown">▼</button><button data-k="ArrowRight">▶</button></div><div class="rrow"><button class="btn" id="dbk">Back to the station</button></div>`);
  $('#dbk').onclick=()=>openStation(i);
  const pd=$('#pbody').querySelector('.pad');['pointerdown','pointerup','pointerleave','pointercancel'].forEach(ev=>pd.addEventListener(ev,e=>{const b=e.target.closest('[data-k]');if(!b)return;if(ev==='pointerdown')DK.add(b.dataset.k);else DK.delete(b.dataset.k)}));
  const cv=$('#dcv'),g=cv.getContext('2d'),u=Math.max(4,Math.round(W/20)),r=rng(i+99);let px=W/2,py=H/2,sc=0,life=3,en=[],coins=[],last=performance.now();
  for(let k=0;k<3;k++)en.push({x:r()*W,y:r()*H,vx:(r()<.5?-1:1)*(40+r()*30),vy:(r()<.5?-1:1)*(30+r()*30)});
  const coin=()=>({x:u+r()*(W-u*3),y:u*3+r()*(H-u*5)});for(let k=0;k<3;k++)coins.push(coin());
  const loop=now=>{if(panelKind!=='demo')return;const dt=Math.min(.05,(now-last)/1000);last=now;
    const sp=W*.45;let dx=(DK.has('ArrowRight')||DK.has('KeyD')?1:0)-(DK.has('ArrowLeft')||DK.has('KeyA')?1:0),dy=(DK.has('ArrowDown')||DK.has('KeyS')?1:0)-(DK.has('ArrowUp')||DK.has('KeyW')?1:0);px=Math.max(0,Math.min(W-u,px+dx*sp*dt));py=Math.max(u*2,Math.min(H-u,py+dy*sp*dt));
    en.forEach(e=>{e.x+=e.vx*dt*(1+sc*.04);e.y+=e.vy*dt*(1+sc*.04);if(e.x<0||e.x>W-u)e.vx*=-1;if(e.y<u*2||e.y>H-u)e.vy*=-1;if(Math.abs(e.x-px)<u*.9&&Math.abs(e.y-py)<u*.9){life--;tone(110,.2,'sawtooth',.08);e.x=r()*W;e.y=u*2+r()*(H-u*3);if(life<=0){life=3;sc=0}}});
    coins.forEach((c,k)=>{if(Math.abs(c.x-px)<u&&Math.abs(c.y-py)<u){sc++;tone(660+sc*20,.07,'square',.05);coins[k]=coin()}});
    g.fillStyle=pal[0];g.fillRect(0,0,W,H);g.fillStyle=pal[1];g.fillRect(0,0,W,u*1.6);g.fillRect(0,H-2,W,2);g.fillStyle=pal[3];g.font=`700 ${Math.round(u*1.1)}px monospace`;g.textBaseline='top';g.fillText('SCORE '+sc,u*.5,u*.25);g.textAlign='right';g.fillText('LIFE '+life,W-u*.5,u*.25);g.textAlign='left';
    g.fillStyle=pal[2];coins.forEach(c=>g.fillRect(c.x,c.y,u*.7,u*.7));g.fillStyle=pal[1];en.forEach(e=>g.fillRect(e.x,e.y,u,u));g.fillStyle=pal[3];g.fillRect(px,py,u,u);g.fillStyle=pal[0];g.fillRect(px+u*.2,py+u*.25,u*.2,u*.2);g.fillRect(px+u*.6,py+u*.25,u*.2,u*.2);
    requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function openTicket(){openPanel('tix','Now showing',`<div class="mut">${FS.on?'Now playing: '+esc(FILMS[FS.k][0])+'.':'The screen is waiting.'} Starting a film dims the lights.</div><div id="tl" class="grp"></div>${FS.on?'<div class="rrow"><button class="btn" id="tstop">Stop film · lights up</button></div>':''}`);
  $('#tl').innerHTML=FILMS.map((f,i)=>lrow(esc(f[0]),esc(f[1]),`data-k="${i}"`,`<span class="fl sm">${i+1}</span>`,FS.on&&FS.k===i?'▶':'›')).join('');
  $('#tl').onclick=e=>{const b=e.target.closest('[data-k]');if(b){playFilm(+b.dataset.k);closePanel(true)}};if($('#tstop'))$('#tstop').onclick=()=>{stopFilm();closePanel(true)}}
function openPlanet(){openPanel('pcon','Dome controls',`<div class="grp"><label class="set">Constellation lines<input type="checkbox" id="pc" ${PS.cons?'checked':''}></label><label class="set">Shooting stars<input type="checkbox" id="pm" ${PS.meteor?'checked':''}></label></div><div class="mut">Sky spin</div><div class="chips" id="psp">${[['Off',0],['Slow',.01],['Fast',.06]].map(a=>`<button class="chip${PS.spin===a[1]?' on':''}" data-v="${a[1]}">${a[0]}</button>`).join('')}</div><div class="mut">Where on Earth are you looking from?</div><div class="chips" id="plat">${[['Far north',.15],['Mid-north',.7],['Equator',1.5],['Mid-south',-.8]].map(a=>`<button class="chip${PS.lat===a[1]?' on':''}" data-v="${a[1]}">${a[0]}</button>`).join('')}</div><p class="mut">Recline in a seat and look up. The eight constellations are labelled when lines are on.</p>`);
  $('#pc').onchange=e=>PS.cons=e.target.checked;$('#pm').onchange=e=>PS.meteor=e.target.checked;
  $('#psp').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;PS.spin=+b.dataset.v;document.querySelectorAll('#psp .chip').forEach(x=>x.classList.toggle('on',x===b))};
  $('#plat').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;PS.lat=+b.dataset.v;document.querySelectorAll('#plat .chip').forEach(x=>x.classList.toggle('on',x===b))}}
function planetInfo(i){const p=PLN[i];openPanel('plan',p[0],`<div class="dh"><div class="dcol" style="background:${p[3]}"></div><div><div class="dsub">${esc(p[1])}</div><div class="dsub">Diameter about ${p[2].toLocaleString()} km</div></div></div><div class="say">${esc(p[5])}</div><div class="rrow"><button class="btn" id="a1">‹ Previous</button><button class="btn" id="a2">Next ›</button></div>`);$('#a1').onclick=()=>planetInfo((i+9)%10);$('#a2').onclick=()=>planetInfo((i+1)%10)}
function openArt(a){const A=ART[a];openPanel('art',A.t,`<canvas id="acv" width="560" height="420"></canvas><div class="stats"><div><b style="font-size:16px">${esc(A.by)}</b><span>artist</span></div><div><b style="font-size:16px">${A.yr}</b><span>year</span></div><div><b style="font-size:16px">${esc(A.k[0])}</b><span>style</span></div></div><div class="say">${esc(A.k[1])}<br><i>${esc(A.med)}.</i></div><div class="mut">All works here are original pieces generated in code for this library.</div><div class="rrow"><button class="btn" id="a1">‹ Previous</button><button class="btn" id="a2">Next ›</button></div>`,true);
  A.k[2]($('#acv').getContext('2d'),560,420,rng(A.seed));$('#a1').onclick=()=>openArt((a+23)%24);$('#a2').onclick=()=>openArt((a+1)%24)}
function openSculpt(i){const s=SCU[i];openPanel('scu',s[0],`<div class="say">${esc(s[1])}</div><div class="mut">Sculpture ${i+1} of ${SCU.length}. Please walk around it, not into it.</div>`)}
function openTerminal(){
  const F={'readme.txt':'Hollowbrook Computer Lab. Type help for commands.','hours.txt':'Open daily 9 AM to 9 PM.','todo.txt':'1. return books\n2. finish chapter 4\n3. ask Ms. Calloway what the song is called','idea.txt':'A library is a computer that runs on paper.'};
  const SEN=['The quick brown fox jumps over the lazy dog.','A library is a quiet place full of loud ideas.','Every great book begins with a single sentence.','Practice makes progress and progress makes sense.'];
  openPanel('term','Terminal',`<div class="term" id="tout">Hollowbrook Lab OS 7.0\nType help for commands.\n</div><div class="tline"><span>lab$</span><input id="tin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal input"></div>`,true);
  const out=s=>{const o=$('#tout');o.textContent+=s+'\n';$('#pbody').scrollTop=1e6};let tt=null;
  const run=c=>{const a=c.trim().split(/\s+/),cmd=a[0].toLowerCase();out('lab$ '+c);
    if(tt){const secs=(performance.now()-tt.t)/1000,w=c.trim().split(/\s+/).length,ok=[...c].filter((ch,k)=>ch===tt.s[k]).length,acc=Math.round(ok/Math.max(tt.s.length,c.length)*100);out(`${Math.round(w/(secs/60))} wpm · ${acc}% accuracy`);tt=null;return}
    if(!cmd)return;
    if(cmd==='help')out('help  ls  cat <file>  whoami  date  echo  clear  books  floors  jazz  fortune  matrix  type  neofetch');
    else if(cmd==='ls')out(Object.keys(F).join('  '));
    else if(cmd==='cat')out(F[a[1]]||'cat: no such file');
    else if(cmd==='whoami')out('visitor');
    else if(cmd==='date')out(`Day ${G.day}, ${fmt(G.min)}`);
    else if(cmd==='echo')out(a.slice(1).join(' '));
    else if(cmd==='clear')$('#tout').textContent='';
    else if(cmd==='books')out(`${NB.toLocaleString()} textbooks, ${works.length} titles, ${P.inv.length} in your bag.`);
    else if(cmd==='floors')out(FLRS.slice().reverse().map(id=>FLBL(id)+'  '+FNAME[id]).join('\n'));
    else if(cmd==='jazz')out(MUS.meta?`Now playing: ${MUS.meta.title} (${MUS.meta.inst}, ${MUS.meta.key}, ${MUS.meta.bpm} bpm)`:'No music right now.');
    else if(cmd==='fortune')out(pick(Math.random,['You will find the book you need on the third shelf.','A quiet hour is worth two loud ones.','Someone upstairs is humming your favourite song.','Return your books before the due date.','Chapter four is easier than it looks.']));
    else if(cmd==='matrix'){let s='';for(let k=0;k<10;k++){let l='';for(let j=0;j<42;j++)l+=Math.random()<.5?'01'[Math.floor(Math.random()*2)]:' ';s+=l+'\n'}out(s)}
    else if(cmd==='neofetch')out('lab-os 7.0\nCPU: 64 tiny librarians\nRAM: 640 K, enough for anyone\nShell: lab$');
    else if(cmd==='type'){const s=pick(Math.random,SEN);tt={s,t:performance.now()};out('Type this sentence and press Enter:\n'+s)}
    else out(cmd+': command not found');};
  const ti=$('#tin');ti.addEventListener('keydown',e=>{if(e.key==='Enter'){run(ti.value);ti.value=''}});if(!coarse)ti.focus()}

/* ---------- HOOKS FROM THE CORE ---------- */
function extraPrompt(h){const t=h.type;
  if(P.seat&&P.seat.fl!==undefined)return'<kbd>E</kbd>Stand up';
  switch(t){
    case'plaque':return`<kbd>E</kbd>Read the plaque<small>${esc(LIBS[h.i].n)}</small>`;
    case'kiosk':return'<kbd>E</kbd>Visitor kiosk<small>Choose another library</small>';
    case'wshelf':return'<kbd>E</kbd>Browse this stack<small>Read or take a book</small>';
    case'wcat':return'<kbd>E</kbd>Computer catalog';case'wcab':return'<kbd>E</kbd>Card catalog drawers';case'wmedia':return'<kbd>E</kbd>Media shelves<small>DVD · CD · cassette</small>';
    case'elev':return`<kbd>E</kbd>Use the elevator<small>${esc(FNAME[P.floor])}</small>`;
    case'npc':{const n=NPCS[h.n];return`<kbd>E</kbd>Talk to ${esc(n.name)}<small>${n.seat?'reading':'browsing'}</small>`}
    case'seat':return P.floor===5?'<kbd>E</kbd>Recline and look up':'<kbd>E</kbd>Sit down';
    case'cseat':return'<kbd>E</kbd>Take a seat';
    case'dino':return`<kbd>E</kbd>${esc(DINO[h.i][0])}<small>${esc(DINO[h.i][4])} · ${DINO[h.i][2]} m · ${esc(DINO[h.i][6])}</small>`;
    case'dkiosk':return'<kbd>E</kbd>Dinosaur guide';
    case'display':return`<kbd>E</kbd>${esc(ARCH1[h.k][0])}`;
    case'arch':return'<kbd>E</kbd>Archivist’s note';
    case'cafe':return'<kbd>E</kbd>Tea counter';
    case'station':{const s=STN[h.i];return`<kbd>E</kbd>${esc(s[0])} station<small>${s[2]} · ${esc(s[3])}</small>`}
    case'ticket':return'<kbd>E</kbd>Pick a film';
    case'pconsole':return'<kbd>E</kbd>Dome controls';
    case'planet':return`<kbd>E</kbd>${esc(PLN[h.p][0])}<small>${esc(PLN[h.p][1])}</small>`;
    case'art':return`<kbd>E</kbd>“${esc(ART[h.a].t)}”<small>${esc(ART[h.a].by)} · ${ART[h.a].yr}</small>`;
    case'sculpt':return`<kbd>E</kbd>${esc(SCU[h.s][0])}`;
    case'pc':return'<kbd>E</kbd>Use the terminal';
    case'printer':return'<kbd>E</kbd>3D printer';
    case'cab':{const l=LETS[cabDrawer(h.pt)];return`<kbd>E</kbd>Open drawer ${l}<small>${drawerWorks(l).length} cards · every card shows where the book is shelved</small>`}}
  return null}
function extraInteract(h){
  if(P.seat&&P.seat.fl!==undefined){stand();return true}
  if(!h)return false;
  switch(h.type){
    case'plaque':openPlaque(h.i);return true;case'kiosk':showSelect(true);return true;case'wshelf':openWShelf(h.i,h.k);return true;case'wcat':openWCatalog();return true;case'wcab':openWCabinet();return true;case'wmedia':openWMedia(h.i);return true;
    case'elev':openElevator();return true;case'npc':openNpc(h.n);return true;case'seat':sitGen(h.c);return true;case'cseat':cinemaSit(h);return true;
    case'dino':dinoSheet(h.i);return true;case'dkiosk':dinoIndex();return true;case'display':openDisplay(h.k);return true;case'arch':openArchNote();return true;
    case'cafe':openCafe();return true;case'station':openStation(h.i);return true;case'ticket':openTicket();return true;case'pconsole':openPlanet();return true;
    case'planet':planetInfo(h.p);return true;case'art':openArt(h.a);return true;case'sculpt':openSculpt(h.s);return true;case'pc':openTerminal();return true;
    case'printer':printerInfo(h.i);return true;case'cab':noiseB(.2,600,.25);openDrawer(LETS[cabDrawer(h.pt)]);return true}
  return false}
const HC={l:null},hcEl=$('#hcard'),guideEl=$('#guide');let gT2=0,gLX=1e9,gLZ=1e9;
function extraUpdate(dt,t){const f=FLR[P.floor],run=started&&!panelKind;
  f.upd.forEach(fn=>fn(dt,t));
  NPCS.forEach(n=>{if(n.f===P.floor)npcAnim(n,run?dt:0,t)});
  dOpen+=(dTarget-dOpen)*Math.min(1,dt*3.2);f.doors.forEach((d,i)=>d.position.z=17.75+(i?1:-1)*(.73+1.05*dOpen));
  const tg=P.seat?0:(f.gy?f.gy(P.x,P.z):0);P.gyS=(P.gyS||0)+(tg-(P.gyS||0))*Math.min(1,dt*9);
  if(run){LIB.cool=Math.max(0,(LIB.cool||0)-dt);if((P.runT||0)>5&&!LIB.mv&&!LIB.talk&&LIB.cool<=0){P.runT=0;libVisit('run')}}
  GR.tex.offset.y-=dt*.7;
  if(GT){gT2+=dt;if(gT2>.3||Math.hypot(P.x-gLX,P.z-gLZ)>.6){gT2=0;gLX=P.x;gLZ=P.z;updateGuideLine()}
    const same=GT.floor===P.floor,d=same?Math.hypot(GT.x-P.x,GT.z-P.z):GR.d||0;
    if(same&&d<1.7&&guide===null&&!GT.keep){toast(`You’ve arrived: ${GT.label}.`,3);glineHide()}
    else if(GT){let nx=GT.x,nz=GT.z;if(GR.pts.length>1){const k=GR.pts[Math.min(1,GR.pts.length-1)];nx=k[0];nz=k[1]}const rel=Math.atan2(-(nx-P.x),-(nz-P.z))-P.yaw;
      guideEl.style.display='flex';$('#garrow').style.transform=`rotate(${-rel}rad)`;$('#gtext').textContent=same?`${GT.label} · ${Math.round(d)} m`:`Elevator to Floor ${FLBL(GT.floor)} · ${GT.label}`}}
  else if(gMesh.visible)gMesh.visible=false;
  gRing.visible=!!GT&&GT.floor===P.floor;if(gRing.visible)gRing.material.opacity=.35+Math.sin(t*3)*.15;
  if(hover&&hover.type==='cab'&&hover.pt&&run){const idx=cabDrawer(hover.pt),l=LETS[idx],c=idx%7,r=(idx/7)|0;cabHi.position.x=-4.2-1.15+(c+.5)*(2.3/7);cabHi.position.y=2.05-(r+.5)*.45;cabHi.visible=true;
    if(HC.l!==l){HC.l=l;const list=drawerWorks(l);hcEl.innerHTML=list.length?`<small>DRAWER ${l} · ${list.length} cards · press E to open</small>${cardHTML(list[0])}`:`<small>DRAWER ${l}</small><div class="ib">No cards filed here yet. Real books will appear as the digital catalog grows.</div>`}hcEl.style.display='block'}
  else{cabHi.visible=false;HC.l=null;hcEl.style.display='none'}}
function drawMapF(g,sc,big){const f=FLR[P.floor],W=60*sc,H=44*sc,X=x=>(x+30)*sc,Z=z=>(z+22)*sc;g.fillStyle='#14110e';g.fillRect(0,0,W,H);g.fillStyle='#3a342c';(COLS[P.floor]||[]).forEach(c=>g.fillRect(X(c[0]),Z(c[2]),(c[1]-c[0])*sc,(c[3]-c[2])*sc));
  if(!f.world){g.fillStyle='#d9b45f';g.fillRect(X(26.7),Z(16.3),3.3*sc,2.9*sc)}
  NPCS.forEach(n=>{if(n.f===P.floor){g.fillStyle='#7fcf9a';g.beginPath();g.arc(X(n.x),Z(n.z),big?4:2.5,0,7);g.fill()}});
  if(LIB.floor===P.floor){g.fillStyle='#e8604c';g.beginPath();g.arc(X(LIB.x),Z(LIB.z),big?6:3.5,0,7);g.fill()}
  if(GT&&GT.floor===P.floor){g.fillStyle='#9dffb6';g.beginPath();g.arc(X(GT.x),Z(GT.z),big?7:4,0,7);g.fill()}
  if(big){g.fillStyle='#bba98a';g.font='600 14px Figtree, sans-serif';g.textAlign='center';g.fillText(f.name,W/2,22);g.fillText('Elevator',X(28.4),Z(15.8))}
  g.save();g.translate(X(P.x),Z(P.z));g.rotate(-P.yaw);g.fillStyle='#ffd66b';g.beginPath();const s=big?10:6;g.moveTo(0,-s);g.lineTo(s*.65,s*.7);g.lineTo(0,s*.35);g.lineTo(-s*.65,s*.7);g.closePath();g.fill();g.restore()}

/* ---------- ARROW-KEY LOOK (click stops it) ---------- */
const arrowSt=new Set();
function lookStep(dt){if(!arrowSt.size)return;const s=settings.sens,k=dt*1.9*s;if(arrowSt.has('ArrowLeft'))P.yaw+=k;if(arrowSt.has('ArrowRight'))P.yaw-=k;if(arrowSt.has('ArrowUp'))P.pitch=Math.min(1.45,P.pitch+k*.8);if(arrowSt.has('ArrowDown'))P.pitch=Math.max(-1.45,P.pitch-k*.8)}
addEventListener('keydown',e=>{if(e.target.matches&&e.target.matches('input,textarea'))return;if(/^Arrow/.test(e.code)){if(started&&!panelKind){e.preventDefault();if(!e.repeat)arrowSt.add(e.code)}}if(panelKind==='demo'&&/^(Arrow|Key[WASD])/.test(e.code)){e.preventDefault();DK.add(e.code)}},{passive:false});
addEventListener('keyup',e=>{arrowSt.delete(e.code);DK.delete(e.code)});
addEventListener('blur',()=>{arrowSt.clear();DK.clear()});
['mousedown','touchstart','pointerdown'].forEach(ev=>canvas.addEventListener(ev,()=>arrowSt.clear(),{passive:true}));
$('#hbar').onclick=()=>closePanel(true);
