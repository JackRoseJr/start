/* ================= PART 5I: PAUSE / ESCAPE MENU ================= Produced by Jack Orville Rose Jr. Square edges only. */
function openPauseMenu(){if(!started)return;
 openPanel('pause','Paused',`<button class="btn pri" id="pmres">Resume</button>
 <button class="btn" id="pmlib">Choose a different library</button>
 <button class="btn" id="pmmap">Map</button>
 <button class="btn" id="pmgfx">Graphics settings</button>
 <label class="set">Mouse sensitivity<input type="range" id="pmsens" min=".3" max="2.5" step=".1" value="${settings.sens}"></label>
 <label class="set">Volume<input type="range" id="pmvol" min="0" max="1" step=".05" value="${vol}"></label>
 <label class="set">Mini-map<input type="checkbox" id="pmmini" ${settings.mini?'checked':''}></label>
 <label class="set">Shadows<input type="checkbox" id="pmshad" ${settings.shadows?'checked':''}></label>
 <div class="mut" style="margin:10px 0">You are on ${FNAME[P.floor]||''}. Press Esc to resume.</div>
 <button class="btn" id="pmwel">Back to the Welcome screen</button>`);
 $('#pmres').onclick=()=>closePanel(true);
 $('#pmlib').onclick=()=>showSelect(true);
 $('#pmmap').onclick=()=>{closePanel(false);openMap()};
 $('#pmgfx').onclick=()=>openGfx();
 $('#pmsens').oninput=e=>{settings.sens=+e.target.value;save()};
 $('#pmvol').oninput=e=>{vol=+e.target.value};
 $('#pmmini').onchange=e=>{settings.mini=e.target.checked;applySettings();save()};
 $('#pmshad').onchange=e=>{settings.shadows=e.target.checked;applySettings();save()};
 $('#pmwel').onclick=()=>location.reload()}
/* Esc handling lives in p5n.js */
