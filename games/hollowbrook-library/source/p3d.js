/* ================= PART 3D: SPLASH, LIBRARY SELECT, VISITING, PLAQUES =================
   Hollowbrook Library Simulator · produced by Jack Orville Rose Jr. */
const FRONT={ever:false,mode:'list',sel:null,q:''};
const selEl=$('#sel'),selBody=$('#selbody'),splEl=$('#splash');
const THEME=['manuscripts','science','law','art','travel'];
const SHELFT={manuscripts:['Commentary on the Psalms, a copy','Book of Hours (leaf collection)','Chronicle of the Northern Abbeys','A Bestiary with Marginal Drawings','Lives of the Early Teachers','Herbal and Remedies, Vol. II','Letters of a Scribe','Rule for a Quiet House'],science:['Treatise on Optics and Lenses','Tables of the Tides, 1790','Elements of Natural Philosophy','The Mechanic’s Companion','Observations of the Southern Sky','A Study of Mineral Springs','On the Motion of Falling Bodies','Notes on Bridges and Arches'],law:['Digest of Charters and Statutes','Reports of Select Cases, Vol. 9','Register of Land and Titles','Commentaries on Common Custom','The Clerk’s Handbook of Forms','Proceedings of the Assembly','Laws of Trade and Harbours','Minutes of the Library Board'],art:['Catalogue of Engraved Portraits','A Grammar of Ornament and Pattern','Lives of Painters and Sculptors','Studies in Perspective Drawing','The Architect’s Pattern Book','Plates of Ancient Capitals','On Colour and Pigments','Sketchbook of a Traveller'],travel:['Atlas of the Known Coasts','Journey Through the Eastern Provinces','A Gazetteer of Rivers and Cities','Voyage Round the Inland Seas','Letters From a Mountain Pass','Pilot’s Guide to the Harbours','Maps of the Old Trade Roads','Notes of a Long Walk']};
const WTHEME={long:'manuscripts',octa:'law',grand:'science',stair:'art',vest:'manuscripts',celsus:'travel',modern:'travel'};
function ensureLib(i){const id='L'+(i+1);if(FLR[id])return FLR[id];const L=LIBS[i];const f=mkFloor(id,L.n,{shell:false});f.li=i;f.world=true;ENV[id]=L.o.env||[0x888888,40,90,.8,.2];FNAME[id]=L.n;FSUB[id]=L.pl;
  let sp=null;try{sp=BUILD[L.k](f,L.o,i)}catch(e){console.error('library build',L.n,e)}f.spawn=sp||[0,0,0];try{reachSet(f);addStacks(f);addMedia(f)}catch(e){console.error('stacks',L.n,e)}try{f.flush()}catch(e){}return f}
function hideAllFloors(){Object.keys(FLR).forEach(k=>{FLR[k].g.visible=false})}
function visitLib(i){
  audio();try{MUS.start()}catch(e){}
  const fd=$('#fade');fd.style.opacity=1;
  setTimeout(()=>{
    try{closePanel(false)}catch(e){}
    hideAllFloors();let f;
    if(i<0){f=FLR[1];P.floor=1;f.g.visible=true;setEnv(1);if(!FRONT.ever||FRONT.cur!==-1){P.x=0;P.z=20.6;P.yaw=0;P.pitch=-.05}}
    else{f=ensureLib(i);if(!(FRONT.ever&&FRONT.cur===i)){const s=f.spawn;P.x=s[0];P.z=s[1];P.yaw=s[2];P.pitch=0}P.floor=f.id;f.g.visible=true;setEnv(f.id)}
    P.seat=null;P.ride=false;try{placeTammy(i<0?1:f.id)}catch(e){console.error('tammy',e)}try{keys.clear()}catch(e){}if(typeof clearGuide==='function'){try{clearGuide()}catch(e){}}
    FRONT.cur=i;FRONT.ever=true;started=true;selEl.classList.remove('on');splEl.classList.add('out');renderHotbar();clickGate();
    fd.style.opacity=0;const L=i<0?null:LIBS[i];toast(L?`${L.n} · ${L.pl}`:'Hollowbrook Textbook Library',4.5);
    if(!FRONT.hint){FRONT.hint=1;setTimeout(()=>toast(coarse?'Left stick walks, drag to look, Use interacts.':'Click to look around. WASD walks. Press E on plaques, kiosks, shelves and people.',5),4800)}
  },420)}
function selRow(i,L){return `<button class="row" data-i="${i}"><span class="fl sm">${i<0?'H':i+1}</span><span class="rt">${esc(L.n)}<small>${esc(L.pl)}</small></span><span class="chev">›</span></button>`}
function selRender(){
  const q=FRONT.q.trim().toLowerCase(),HB={n:'Hollowbrook Textbook Library',pl:'Home library · textbooks, 9 floors, jazz'};
  if(FRONT.mode==='detail'){const i=FRONT.sel,L=i<0?{n:HB.n,pl:'Fictional · Hollowbrook',ar:'A warm green-lamp textbook library with a catalog cabinet, a librarian, nine floors, a cinema, a planetarium and a dinosaur museum.',sz:'Nine floors from the sub-basement to the 7th floor',it:'Textbooks across many subjects; real books will be added to the digital catalog later.'}:LIBS[i];
    selBody.innerHTML=`<div class="back"><button id="sback">‹ Libraries</button></div><h2 class="dt">${esc(L.n)}</h2><div class="sub">${esc(L.pl)}</div><div class="kv"><div><small>Architecture</small><span>${esc(L.ar)}</span></div><div><small>Size and rooms (approx.)</small><span>${esc(L.sz)}</span></div><div><small>Contents and notable items</small><span>${esc(L.it)}</span></div></div>
    <button class="go2" id="svis">${FRONT.ever&&FRONT.cur===i?'Resume your visit':'Visit this library'}</button><p class="note">${i<0?'':'An original procedural interpretation made for this simulator, not a survey-accurate model.'}</p>`;
    $('#sback').onclick=()=>{FRONT.mode='list';selRender()};$('#svis').onclick=()=>{visitLib(i)};selBody.scrollTop=0;return}
  const m=i=>!q||(LIBS[i].n+' '+LIBS[i].pl+' '+LIBS[i].ar).toLowerCase().includes(q);
  let h=`<input id="sq" type="search" placeholder="Search libraries" value="${esc(FRONT.q)}" autocomplete="off">`;
  if(FRONT.ever)h+=`<div class="grp"><button class="row cur" data-i="${FRONT.cur}" data-r="1"><span class="fl sm">▶</span><span class="rt">Resume your visit<small>${esc(FNAME[P.floor]||'')}</small></span><span class="chev">›</span></button></div>`;
  if(!q||'hollowbrook textbook home'.includes(q))h+=`<div class="gh">Home library</div><div class="grp">${selRow(-1,HB)}</div>`;
  const ids=LIBS.map((_,i)=>i).filter(m);h+=`<div class="gh">Libraries of the world · ${ids.length}</div><div class="grp">${ids.length?ids.map(i=>selRow(i,LIBS[i])).join(''):'<div class="none">No library matches.</div>'}</div><p class="cr">Hollowbrook Library Simulator<br>${esc(PRODUCED)}</p>`;
  selBody.innerHTML=h;const sq=$('#sq');sq.oninput=()=>{FRONT.q=sq.value;const p=sq.selectionStart;selRender();const n=$('#sq');n.focus();n.setSelectionRange(p,p)}}
selBody.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;if(b.dataset.r){visitLib(i);return}FRONT.mode='detail';FRONT.sel=i;selRender()});
function showSelect(fromGame){try{closePanel(false)}catch(e){}started=false;try{keys.clear()}catch(e){}try{document.exitPointerLock()}catch(e){}FRONT.mode='list';selEl.classList.add('on');selRender();$('#selt').textContent=fmt(G.min).replace(/ ?[AP]M/,'');selBody.scrollTop=0}
function openPlaque(i){const L=LIBS[i];openPanel('plaque',L.n,`<div class="sub2">${esc(L.pl)}</div><div class="kv"><div><small>Architecture</small><span>${esc(L.ar)}</span></div><div><small>Size and rooms (approx.)</small><span>${esc(L.sz)}</span></div><div><small>Contents and notable items</small><span>${esc(L.it)}</span></div></div><p class="mut">An original procedural interpretation made for this simulator, not a survey-accurate model. Shelf volumes are placeholders until real books are added to the digital catalog.</p><div class="rrow"><button class="btn pri" id="plk">Choose another library</button></div><p class="cr">Hollowbrook Library Simulator · ${esc(PRODUCED)}</p>`);$('#plk').onclick=()=>{closePanel(false);showSelect(true)}}
function openAbout(){openPanel('about','About',`<div class="kv"><div><small>Hollowbrook Library Simulator</small><span>A walk-through library world: a home textbook library, forty libraries of the world, a cinema, a planetarium, a dinosaur museum, jazz and a very patient librarian.</span></div><div><small>Produced by</small><span>${esc(PRODUCER)}</span></div><div><small>Status</small><span>Work in progress. No copyright registration or publishing has been filed yet.</span></div></div><div class="rrow"><button class="btn pri" id="abx">Done</button></div>`);$('#abx').onclick=()=>closePanel(true)}
function initFront(){
  const sp=$('#spl'),ready=()=>{sp.textContent=coarse?'Tap to begin':'Click or press any key to begin';splEl.classList.add('rdy')};ready();
  let gone=false;const next=()=>{if(gone)return;gone=true;audio();splEl.classList.add('out');setTimeout(()=>{splEl.style.display='none'},950);$('#start').style.display='flex';go.textContent='Library'};go.onclick=()=>{audio();$('#start').style.display='none';visitLib(-1)};
  splEl.addEventListener('click',next);addEventListener('keydown',function k(e){if(!gone&&splEl.style.display!=='none'){next();removeEventListener('keydown',k)}});
  }

/* click-to-begin gate: the first click captures the mouse so the camera is yours */
const CG=document.createElement('div');CG.id='clkgate';CG.innerHTML='<div><b>Click to control the camera</b><span>Click again any time to release it</span></div>';document.body.appendChild(CG);
(function(){const st=document.createElement('style');st.textContent='#clkgate{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.55);cursor:pointer;color:#fff;font-family:Figtree,-apple-system,system-ui,sans-serif;text-align:center}#clkgate.on{display:flex}#clkgate div{background:#000;border:1px solid #3a3a3e;padding:26px 38px}#clkgate b{display:block;font-size:22px;letter-spacing:-.01em}#clkgate span{display:block;margin-top:8px;font-size:13px;color:#8e8e93}';document.head.appendChild(st)})();
function clickGate(){if(coarse){lock();return}CG.classList.add('on')}
CG.addEventListener('click',e=>{e.stopPropagation();CG.classList.remove('on');lock()},true);
