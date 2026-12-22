/* ================= PART 5N: iPHONE-STYLE PAUSE MENU (Esc, pointer-lock release, controller Start) =================
   Produced by Jack Orville Rose Jr. Square corners everywhere. */
(function(){const st=document.createElement('style');st.textContent=`#panel.ios{background:rgba(0,0,0,.55);backdrop-filter:blur(6px)}
#panel.ios .card{background:#000;border:1px solid #2c2c2e;width:min(480px,100%);max-height:92vh;font-family:Figtree,-apple-system,Arial,sans-serif;color:#fff}
#panel.ios .ph{border-bottom:0;padding:18px 20px 6px;background:#000}#panel.ios .ph h2{font:800 32px/1.1 Figtree,Arial,sans-serif;color:#fff}
#panel.ios #pclose{background:#2c2c2e;border:0;color:#0a84ff;width:44px;height:34px}
#panel.ios #pbody{padding:6px 16px 18px;background:#000}
.ios-g{background:#1c1c1e;margin:0 0 18px}.ios-t{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#8e8e93;margin:14px 6px 6px}
.ir{display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:48px;padding:11px 16px;background:#1c1c1e;color:#fff;border:0;border-bottom:1px solid #2c2c2e;font:500 16px Figtree,Arial,sans-serif;text-align:left;cursor:pointer}
.ir:last-child{border-bottom:0}.ir:hover,.ir:focus-visible{background:#2c2c2e;outline:none}.ir i{font-style:normal;color:#636366;font-size:20px}.ir.pri{justify-content:center;background:#0a84ff;font-weight:700;border:0}.ir.pri:hover{background:#3b9dff}.ir.red{color:#ff453a}.ir small{color:#8e8e93;font-size:13px}
.ir input[type=range]{width:46%;accent-color:#0a84ff}
.ir input.sw{appearance:none;-webkit-appearance:none;width:52px;height:30px;background:#39393d;border:0;position:relative;cursor:pointer;flex:none;margin:0}
.ir input.sw::after{content:'';position:absolute;top:3px;left:3px;width:24px;height:24px;background:#fff;transition:left .15s}.ir input.sw:checked{background:#30d158}.ir input.sw:checked::after{left:25px}
.ios-f{font-size:12px;color:#8e8e93;margin:4px 6px 0;line-height:1.5;text-align:center}`;document.head.appendChild(st)})();
const panelEl=()=>document.getElementById('panel');
const _opN=openPanel;openPanel=function(k,t,h,w){panelEl().classList.remove('ios');CG.classList.remove('on');return _opN(k,t,h,w)};
const _cpN=closePanel;closePanel=function(r){panelEl().classList.remove('ios');return _cpN(r)};
openPauseMenu=function(){if(!started)return;use('pause');
 const row=(id,l,extra)=>`<button class="ir ${extra||''}" id="${id}"><span>${l}</span><i>›</i></button>`;
 openPanel('pause','Paused',`<button class="ir pri" id="pmres">Resume</button><div class="ios-t" style="margin-top:18px">Library</div><div class="ios-g">${row('pmlib','Choose a different library')}${row('pmmap','Map')}${row('pmgoal','Daily goals')}${row('pmach','Achievements')}${row('pmstat','Stats and bookmarks')}</div>
 <div class="ios-t">Display and sound</div><div class="ios-g">${row('pmgfx','Graphics settings')}${row('pmopt','Game options')}
 <label class="ir"><span>Mouse sensitivity</span><input type="range" id="pmsens" min=".3" max="2.5" step=".1" value="${settings.sens}"></label>
 <label class="ir"><span>Volume</span><input type="range" id="pmvol" min="0" max="1" step=".05" value="${vol}"></label>
 <label class="ir"><span>Mini-map</span><input class="sw" type="checkbox" id="pmmini" ${settings.mini?'checked':''}></label>
 <label class="ir"><span>Shadows</span><input class="sw" type="checkbox" id="pmshad" ${settings.shadows?'checked':''}></label></div>
 <div class="ios-t">Game</div><div class="ios-g">${row('pmhelp','Controls')}<button class="ir red" id="pmwel"><span>Back to the Welcome screen</span></button><button class="ir red" id="pmrst"><span>Reset all progress</span></button></div>
 <div class="ios-f">${esc(FNAME[P.floor]||'')} · Day ${G.day} · ${fmtClock()}<br>Press Esc or Start to resume<br>Produced by Jack Orville Rose Jr.</div>`);
 panelEl().classList.add('ios');
 $('#pmres').onclick=()=>closePanel(true);
 $('#pmlib').onclick=()=>showSelect(true);
 $('#pmmap').onclick=()=>{closePanel(false);openMap()};
 $('#pmgoal').onclick=()=>openQuests();$('#pmach').onclick=()=>openAch();$('#pmstat').onclick=()=>openStats();$('#pmopt').onclick=()=>openOpts();$('#pmhelp').onclick=()=>openHelp();
 $('#pmgfx').onclick=()=>openGfx();
 $('#pmsens').oninput=e=>{settings.sens=+e.target.value;save()};
 $('#pmvol').oninput=e=>{vol=+e.target.value};
 $('#pmmini').onchange=e=>{settings.mini=e.target.checked;applySettings();save()};
 $('#pmshad').onchange=e=>{settings.shadows=e.target.checked;applySettings();save()};
 $('#pmwel').onclick=()=>location.reload();
 $('#pmrst').onclick=e=>{const b=e.currentTarget;if(b.dataset.c){try{localStorage.removeItem(SKEY);localStorage.removeItem(PK)}catch(x){}location.reload()}else{b.dataset.c=1;b.firstChild.textContent='Tap again to erase everything'}}};
let escWas=null;document.addEventListener('keydown',e=>{escWas=panelKind},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&started&&!escWas&&!panelKind&&!(e.target.matches&&e.target.matches('input,textarea,select')))openPauseMenu()});
/* Esc while the menu is open, plus the Pause key and controller Start */
document.addEventListener('keydown',e=>{if(e.code==='Pause'&&started){e.preventDefault();if(panelKind==='pause')closePanel(true);else if(!panelKind)openPauseMenu()}});
let startHeld=false;
extraUpdate=(o=>(dt,t)=>{o(dt,t);if(!started||!navigator.getGamepads)return;let on=false;try{for(const g of navigator.getGamepads()){if(g&&g.buttons&&g.buttons[9]&&g.buttons[9].pressed)on=true}}catch(x){}
 if(on&&!startHeld){if(panelKind==='pause')closePanel(true);else if(!panelKind)openPauseMenu()}startHeld=on})(extraUpdate);
['iPhone-style dark pause menu with grouped rows and switches','Pause menu reaches goals, achievements, stats and options','Controller Start button pauses and resumes','Pause key pauses and resumes'].forEach(G5);
