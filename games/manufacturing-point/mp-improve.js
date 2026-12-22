/* Manufacturing Point — player tools, accessibility, progress, practice games and diagnostics (release r39).
   Produced by Jack Orville Rose Jr.
   Loaded last. Everything here sits on top of the existing simulator: it reads SIMDATA and SIM, wraps SIM.select and
   SIM.selectPlant, and adds its own buttons, modals and storage under the "mpx." prefix. It never changes plant data.
   Each numbered feature is listed in IMPROVEMENTS.md. */
(function(){
'use strict';
if(window.MPX)return;                                   // guard against double loading
const MPX=window.MPX={v:'r39'};
const BUILD=()=>window.MP_BUILD||'';

// ---------- storage with safe fallbacks ----------
let storageWarned=false;
const LS={
 get(k,d){try{const v=localStorage.getItem('mpx.'+k);if(v==null)return d;const j=JSON.parse(v);return j==null?d:j;}catch(e){return d;}},
 set(k,v){try{localStorage.setItem('mpx.'+k,JSON.stringify(v));return true;}catch(e){if(!storageWarned){storageWarned=true;toast('Could not save: browser storage is full or blocked. Your progress for this session is kept until you close the page.','warn');}return false;}},
 del(k){try{localStorage.removeItem('mpx.'+k);}catch(e){}}
};
MPX.LS=LS;

// ---------- small helpers ----------
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=(m,k)=>{try{if(window.SIM&&SIM.toast)SIM.toast(m,k);}catch(e){}};
const D=()=>window.SIMDATA||{PLANTS:[]};
const S=()=>window.SIM;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const rng=seed=>{let x=0;for(const c of String(seed))x=(x*31+c.charCodeAt(0))>>>0;x=x||1;return ()=>{x^=x<<13;x>>>=0;x^=x>>17;x^=x<<5;x>>>=0;return x/4294967296;};};
const shuffle=(a,r)=>{a=a.slice();r=r||Math.random;for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const overlayOpen=()=>['qu-ov','kp-story','ll','ty'].some(i=>{const o=document.getElementById(i);if(!o||o.hidden)return false;const cs=getComputedStyle(o);return cs.display!=='none'&&cs.visibility!=='hidden'&&o.getClientRects().length>0;});
const startShown=()=>{if(overlayOpen())return true;const k=document.getElementById('kp-start');if(!k||k.hidden)return false;const cs=getComputedStyle(k);return cs.display!=='none'&&cs.visibility!=='hidden'&&k.getClientRects().length>0;};
const typing=e=>{const t=e.target;return t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));};
const PPEN={hat:'Hard hat',glasses:'Safety glasses',ear:'Hearing protection',vest:'Hi-vis vest',boots:'Safety boots',gloves:'Cut / heat gloves',face:'Face shield',fr:'Flame-resistant clothing',resp:'Respirator',gas:'Personal gas monitor',lab:'ESD lab coat'};
const ppeName=c=>PPEN[c]||c;
const download=(name,text,type)=>{try{const b=new Blob([text],{type:type||'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}catch(e){toast('Download failed in this browser.','warn');}};
const copy=(text,ok)=>{const done=()=>toast(ok||'Copied to the clipboard.');try{if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done,()=>fallbackCopy(text,done));return;}}catch(e){}fallbackCopy(text,done);};
function fallbackCopy(text,done){try{const t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();const ok=document.execCommand('copy');t.remove();if(ok)done();else toast('Copy is blocked here. Select the text and copy it by hand.','warn');}catch(e){toast('Copy is blocked here. Select the text and copy it by hand.','warn');}}

// ---------- settings ----------
const SET_DEF={reduceMotion:false,spacing:false,underline:false,bigTargets:false,pauseHidden:false,fps:false,breakRemind:false,sounds:true,haptics:true,lowFpsAdvice:true};
const SET=Object.assign({},SET_DEF,LS.get('settings',{}));
const saveSet=()=>{LS.set('settings',SET);applySettings();};
function applySettings(){const b=document.body;if(!b)return;
 b.classList.toggle('mpx-rm',!!SET.reduceMotion);b.classList.toggle('mpx-spacing',!!SET.spacing);b.classList.toggle('mpx-und',!!SET.underline);b.classList.toggle('mpx-big',!!SET.bigTargets);
 fpsBox(!!SET.fps);breakTimer();}

// ---------- index of stations and plants (built lazily, once) ----------
let IDX=null;
function index(){if(IDX)return IDX;const st=[],pl=[],byId={};const live=S()&&S().st||{};
 for(const p of D().PLANTS||[]){const lvN={};(p.levels||[]).forEach(l=>lvN[l.id]=l.n);let n=0;
  for(const s of p.stations||[]){if(!live[s.id])continue;n++;const o={id:s.id,n:s.n||s.id,pid:p.id,pc:p.code||'',pn:p.name||p.id,lv:s.lv||'',lvn:s.lv?(lvN[s.lv]||s.lv):'',std:(s.std||[]).map(String),hz:(s.hz||[]).map(String).filter(h=>h&&h!=='Low'),ppe:(s.ppe||[]).slice(),seq:(s.seq||[]).slice(),d:s.d||''};
   o.key=(o.id+' '+o.n+' '+o.pc+' '+o.pn).toLowerCase();st.push(o);byId[s.id]=o;}
  if(n)pl.push({id:p.id,code:p.code||'',name:p.name||p.id,n,key:((p.code||'')+' '+p.name+' '+(p.short||'')).toLowerCase(),levels:(p.levels||[]).length});}
 IDX={st,pl,byId};return IDX;}
MPX.index=()=>{IDX=null;return index();};

// ---------- visited, recent, bookmarks, notes ----------
let visited=LS.get('visited',{});            // id -> first visit date
let recent=LS.get('recent',[]);              // newest first
let marks=LS.get('marks',[]);
let notes=LS.get('notes',{});
let hist=[],histPos=-1,histNav=false;
function onStation(id){const o=index().byId[id];if(!o)return;
 if(!visited[id]){visited[id]=today();LS.set('visited',visited);checkBadges();}
 recent=[id].concat(recent.filter(x=>x!==id)).slice(0,12);LS.set('recent',recent);
 if(!histNav){hist=hist.slice(0,histPos+1);if(hist[hist.length-1]!==id)hist.push(id);if(hist.length>50)hist.shift();histPos=hist.length-1;}histNav=false;
 setHash('st',id);setTitle(o.n+' · '+o.pc);announce('Selected '+o.n+', '+o.pn);visitDay();}
function onPlant(pid){const p=(D().PLANTS||[]).find(x=>x.id===pid);if(!p)return;setHash('plant',pid);setTitle(p.name);announce('Selected plant '+p.name);}
const isMarked=id=>marks.includes(id);
function toggleMark(id){if(isMarked(id))marks=marks.filter(x=>x!==id);else marks=[id].concat(marks).slice(0,100);LS.set('marks',marks);checkBadges();refreshBar();toast(isMarked(id)?'Bookmarked.':'Bookmark removed.');}

// ---------- title, hash deep links, screen reader announcements ----------
const BASE_TITLE=document.title||'Manufacturing Point';
function setTitle(t){try{document.title=t?t+' — Manufacturing Point':BASE_TITLE;}catch(e){}}
let hashLock=false;
function setHash(k,v){try{const h='#'+k+'='+encodeURIComponent(v);if(location.hash!==h){hashLock=true;history.replaceState(null,'',location.pathname+location.search+h);setTimeout(()=>hashLock=false,0);}}catch(e){}}
function readHash(){const m=/^#(st|plant)=([^&]+)/.exec(location.hash||'');if(!m)return null;return {k:m[1],v:decodeURIComponent(m[2])};}
function goHash(){const h=readHash();if(!h||!S())return false;if(h.k==='st'&&S().st&&S().st[h.v]){S().select(h.v);return true;}if(h.k==='plant'&&(D().PLANTS||[]).some(p=>p.id===h.v)){S().selectPlant(h.v);return true;}return false;}
window.addEventListener('hashchange',()=>{if(!hashLock)goHash();});
let live=null;function announce(t){if(!live){live=document.createElement('div');live.className='mpx-sr';live.setAttribute('aria-live','polite');live.setAttribute('role','status');document.body.appendChild(live);}live.textContent='';setTimeout(()=>{live.textContent=t;},30);}
const stationLink=id=>location.origin+location.pathname+location.search.replace(/([?&])b=[^&]*/,'$1').replace(/[?&]$/,'')+'#st='+encodeURIComponent(id);

// ---------- route helpers ----------
function routeOf(pid){const R=(D().ROUTE||{})[pid];return Array.isArray(R)?R:[];}
function routeStep(id,dir){const o=index().byId[id];if(!o)return null;const R=routeOf(o.pid).filter(r=>S().st[r[0]]);if(!R.length)return null;let i=R.findIndex(r=>r[0]===id);
 if(i<0)return dir>0?R[0][0]:R[R.length-1][0];let j=i+dir;while(j>=0&&j<R.length&&R[j][0]===id)j+=dir;return (j>=0&&j<R.length)?R[j][0]:null;}
function routeModal(pid){const p=(D().PLANTS||[]).find(x=>x.id===pid);const R=routeOf(pid);if(!p)return;
 if(!R.length){modal('Route — '+p.name,'<p class="muted">This site has no production route. Open its stations from the search (press /).</p>');return;}
 const mins=R.reduce((a,r)=>a+(+r[2]||0),0);
 const rows=R.map((r,i)=>{const o=index().byId[r[0]];return `<tr><td>${i+1}</td><td>${o?`<button class="mpx-link" data-mpx="go" data-id="${esc(r[0])}">${esc(r[0])} · ${esc(o.n)}</button>`:esc(r[0])}</td><td>${esc(r[1])}</td><td class="num">${esc(r[2])}</td><td>${esc(r[3]||'')}</td></tr>`;}).join('');
 modal('Route — '+p.name,`<p class="muted">${R.length} steps · ${mins.toLocaleString()} minutes of planned work time in total (simulation settings, not real cycle times).</p><div class="mpx-tw"><table class="mpx-t"><thead><tr><th>#</th><th>Station</th><th>Operation</th><th>Min</th><th>Check</th></tr></thead><tbody>${rows}</tbody></table></div>`,true);}

// ---------- modal (uses the simulator's modal box) ----------
let opener=null;
function modal(title,html,wide){opener=document.activeElement;if(S()&&S().modal)S().modal(title,html,wide);else alert(title);}
MPX.modal=modal;
const close=()=>{try{S().mclose();}catch(e){const m=$('#modal');if(m)m.hidden=true;}};

// ---------- station action bar inside the panel ----------
function barHTML(id){const o=index().byId[id];if(!o)return '';const prev=routeStep(id,-1),next=routeStep(id,1);const n=notes[id]&&notes[id].trim();
 return `<div class="mpx-bar" data-for="${esc(id)}" role="toolbar" aria-label="Station tools">
 <span class="mpx-chip" title="${esc(o.pn)}">${esc(o.pc)}${o.lvn?' · '+esc(o.lvn):''} · ${plantSeen(o.pid)}</span>
 <button class="mpx-b" data-mpx="plant" data-id="${esc(o.pid)}" title="Open the plant overview">Plant</button>
 <button class="mpx-b" data-mpx="route" data-id="${esc(id)}" data-d="-1" ${prev?'':'disabled'} title="Previous station on the production route (Alt+←)" aria-label="Previous station on route">◀ Prev</button>
 <button class="mpx-b" data-mpx="route" data-id="${esc(id)}" data-d="1" ${next?'':'disabled'} title="Next station on the production route (Alt+→)" aria-label="Next station on route">Next ▶</button>
 <button class="mpx-b" data-mpx="routemap" data-id="${esc(o.pid)}" title="Show the whole production route">Route</button>
 <button class="mpx-b" data-mpx="mark" data-id="${esc(id)}" aria-pressed="${isMarked(id)}" title="Bookmark this station (B)">${isMarked(id)?'★':'☆'}</button>
 <button class="mpx-b${n?' on':''}" data-mpx="note" data-id="${esc(id)}" title="Your notes on this station (N)">✎ Note${n?' •':''}</button>
 <button class="mpx-b" data-mpx="quizst" data-id="${esc(id)}" title="Quick question about this station">? Quiz</button>
 <button class="mpx-b" data-mpx="more" data-id="${esc(id)}" title="Copy, print, compare and share" aria-haspopup="true">⋯</button></div>`;}
function refreshBar(){const pb=$('#panelBody');if(!pb||!S())return;let host=$('#mpx-barhost');
 if(!host){host=document.createElement('div');host.id='mpx-barhost';pb.parentNode.insertBefore(host,pb);}
 const id=S().selSt;const show=S().tab==='station'&&id&&index().byId[id];
 if(!show){host.hidden=true;return;}host.hidden=false;const h=barHTML(id);if(host.dataset.h===h)return;
 const keep=document.activeElement&&host.contains(document.activeElement)?document.activeElement.dataset.mpx+'|'+(document.activeElement.dataset.d||''):null;
 host.innerHTML=h;host.dataset.h=h;if(keep){const [a,d]=keep.split('|');const b=[...host.querySelectorAll('button')].find(x=>x.dataset.mpx===a&&(x.dataset.d||'')===d);if(b&&!b.disabled)b.focus();}}
let barQueued=false;
function watchPanel(){const pb=$('#panelBody');if(!pb)return;new MutationObserver(()=>{if(barQueued)return;barQueued=true;requestAnimationFrame(()=>{barQueued=false;refreshBar();});}).observe(pb,{childList:true});refreshBar();}

function moreMenu(id){const o=index().byId[id];if(!o)return;
 modal(o.n,`<div class="mpx-grid2">
 <button class="btn" data-mpx="copylink" data-id="${esc(id)}">🔗 Copy link to this station</button>
 <button class="btn" data-mpx="copysum" data-id="${esc(id)}">📋 Copy station summary</button>
 <button class="btn" data-mpx="csvtags" data-id="${esc(id)}">⬇ Download tags as CSV</button>
 <button class="btn" data-mpx="print" data-id="${esc(id)}">🖨 Printable station sheet</button>
 <button class="btn" data-mpx="compare" data-id="${esc(id)}">⇆ Compare with another station</button>
 <button class="btn" data-mpx="plantcsv" data-id="${esc(o.pid)}">⬇ Plant station list (CSV)</button></div>`);}
function summary(id){const o=index().byId[id];if(!o)return '';return [`${o.id} — ${o.n}`,`Plant: ${o.pc} ${o.pn}${o.lvn?' ('+o.lvn+')':''}`,o.d,o.std.length?'Standards: '+o.std.join('; '):'',o.hz.length?'Hazards: '+o.hz.join('; '):'',o.ppe.length?'PPE: '+o.ppe.map(ppeName).join('; '):'',o.seq.length?'Steps: '+o.seq.join(' → '):'',notes[id]?'My notes: '+notes[id]:''].filter(Boolean).join('\n');}
const csvCell=v=>{const s=String(v==null?'':v);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;};
function tagsCSV(id){const p=(D().PLANTS||[]).find(x=>x.id===index().byId[id].pid);const s=p&&p.stations.find(x=>x.id===id);const live=S().st[id]||{};const tags=live.tags||[];
 const rows=[['Tag','Name','Unit','Live value','Low limit','High limit']];tags.forEach(t=>rows.push([t.tag||t.code||'',t.name||t.n||'',t.unit||t.u||'',t.pv!=null?(+t.pv).toFixed(3):'',t.lo!=null?t.lo:'',t.hi!=null?t.hi:'']));
 if(rows.length===1&&s)(s.t||[]).forEach(t=>{if(Array.isArray(t))rows.push([t[0],t[1],t[2],t[3],t[4]==null?'':t[4],t[5]==null?'':t[5]]);});
 return rows.map(r=>r.map(csvCell).join(',')).join('\n');}
function plantCSV(pid){const rows=[['Station','Name','Level','Standards','Hazards','PPE','Visited']];index().st.filter(o=>o.pid===pid).forEach(o=>rows.push([o.id,o.n,o.lvn,o.std.join('; '),o.hz.join('; '),o.ppe.map(ppeName).join('; '),visited[o.id]||'']));return rows.map(r=>r.map(csvCell).join(',')).join('\n');}
function printSheet(id){const o=index().byId[id];if(!o)return;const w=window.open('','_blank');if(!w){toast('The browser blocked the print window. Allow pop-ups for this site and try again.','warn');return;}
 w.document.write(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(o.id)} ${esc(o.n)}</title><style>body{font:14px/1.5 system-ui,sans-serif;margin:24px;color:#111}h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:16px 0 4px;text-transform:uppercase;letter-spacing:.05em}.m{color:#555}ul{margin:0;padding-left:20px}footer{margin-top:24px;color:#777;font-size:11px}</style></head><body>
 <h1>${esc(o.id)} · ${esc(o.n)}</h1><div class="m">${esc(o.pc)} ${esc(o.pn)}${o.lvn?' · '+esc(o.lvn):''}</div><p>${esc(o.d)}</p>
 ${o.seq.length?`<h2>Sequence</h2><ol>${o.seq.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}
 ${o.hz.length?`<h2>Hazards</h2><ul>${o.hz.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 ${o.ppe.length?`<h2>PPE</h2><ul>${o.ppe.map(x=>`<li>${esc(ppeName(x))}</li>`).join('')}</ul>`:''}
 ${o.std.length?`<h2>Standards named</h2><ul>${o.std.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 ${notes[id]?`<h2>My notes</h2><p>${esc(notes[id]).replace(/\n/g,'<br>')}</p>`:''}
 <footer>Manufacturing Point simulator ${esc(BUILD())} — training simulation, not a work instruction. Printed ${esc(new Date().toLocaleString())}.</footer>
 <script>setTimeout(function(){window.print()},300)<\/script></body></html>`);w.document.close();}
function compareModal(id,other){const a=index().byId[id];if(!a)return;
 if(!other){const opts=index().st.filter(o=>o.id!==id).slice(0,4000);modal('Compare '+a.n,`<label class="mpx-lbl">Second station <input id="mpx-cmpq" class="mpx-in" list="mpx-cmpl" placeholder="Type a station name or id" autocomplete="off"></label><datalist id="mpx-cmpl">${opts.map(o=>`<option value="${esc(o.id)}">${esc(o.n)} · ${esc(o.pc)}</option>`).join('')}</datalist><p><button class="btn" data-mpx="cmpgo" data-id="${esc(id)}">Compare</button></p>`);return;}
 const b=index().byId[other];if(!b){toast('No station with that id is on this campus.','warn');return;}
 const row=(k,f)=>`<tr><th>${k}</th><td>${f(a)}</td><td>${f(b)}</td></tr>`;const L=x=>x.length?x.map(esc).join('<br>'):'<span class="muted">—</span>';
 modal('Compare stations',`<div class="mpx-tw"><table class="mpx-t mpx-cmp"><thead><tr><th></th><th>${esc(a.id)} · ${esc(a.n)}</th><th>${esc(b.id)} · ${esc(b.n)}</th></tr></thead><tbody>
 ${row('Plant',o=>esc(o.pc+' '+o.pn))}${row('Level',o=>esc(o.lvn||'Ground floor'))}${row('Standards',o=>L(o.std))}${row('Hazards',o=>L(o.hz))}${row('PPE',o=>L(o.ppe.map(ppeName)))}${row('Steps',o=>L(o.seq))}
 </tbody></table></div><p class="muted">Shared standards: ${esc(a.std.filter(x=>b.std.includes(x)).join('; ')||'none')}.</p>`,true);}

// ---------- notes ----------
function noteModal(id){const o=index().byId[id];if(!o)return;
 modal('Notes — '+o.n,`<label class="mpx-lbl" for="mpx-note">Your notes are saved in this browser only.</label><textarea id="mpx-note" class="mpx-in mpx-ta" rows="8" maxlength="4000" data-id="${esc(id)}">${esc(notes[id]||'')}</textarea><p class="muted"><span id="mpx-notest">Saved automatically.</span> <span id="mpx-notec">${(notes[id]||'').length} / 4000 characters</span></p><p><button class="btn" data-mpx="allnotes">All my notes</button> ${notes[id]?`<button class="btn" data-mpx="delnote" data-id="${esc(id)}">Delete this note</button>`:''}</p>`);}
let noteT=null;
function saveNote(id,text){const cc=$('#mpx-notec');if(cc)cc.textContent=text.length+' / 4000 characters';if(text.trim())notes[id]=text;else delete notes[id];const ok=LS.set('notes',notes);const s=$('#mpx-notest');if(s)s.textContent=ok?'Saved.':'Not saved: storage is full or blocked.';clearTimeout(noteT);noteT=setTimeout(()=>{checkBadges();refreshBar();},400);}
function allNotes(q){const ids=Object.keys(notes).filter(id=>index().byId[id]);const f=(q||'').toLowerCase();const list=ids.filter(id=>!f||notes[id].toLowerCase().includes(f)||index().byId[id].key.includes(f));
 modal('My notes ('+ids.length+')',`<input id="mpx-nq" class="mpx-in" placeholder="Search notes" value="${esc(q||'')}" aria-label="Search notes"><div id="mpx-nl">${list.length?list.map(id=>{const o=index().byId[id];return `<div class="mpx-card"><button class="mpx-link" data-mpx="go" data-id="${esc(id)}">${esc(o.id)} · ${esc(o.n)} <span class="muted">${esc(o.pc)}</span></button><p>${esc(notes[id]).replace(/\n/g,'<br>')}</p></div>`;}).join(''):'<p class="muted">No notes yet. Open a station and press N, or use ✎ Note on the station panel.</p>'}</div>
 ${ids.length?`<p><button class="btn" data-mpx="exportnotes">⬇ Download notes as a text file</button></p>`:''}`);
 const qi=$('#mpx-nq');if(qi){qi.focus();qi.setSelectionRange(qi.value.length,qi.value.length);}}

// ---------- command palette / search ----------
const CMDS=[
 ['Open my progress','progress'],['Open practice games','games'],['Daily challenge','daily'],['Badges','badges'],['My notes','allnotes'],['My bookmarks','marks'],
 ['Glossary of plant terms','glossary'],['Unit converter','convert'],['Keyboard shortcuts','keys'],['More settings','settings'],['Toggle fullscreen','fs'],
 ['Diagnostics','diag'],["What's new in this release",'news'],['Random station','random'],['Next unvisited station','unvisited'],['Check for update','update'],['Help','help'],
 ['Standards index','stdindex'],['Hazards index','hzindex'],['PPE index','ppeindex'],['Session summary','session']];
let pal=null,palSel=0,palItems=[],palT=null;
function hl(text,q){const s=String(text);if(!q)return esc(s);const i=s.toLowerCase().indexOf(q);if(i<0)return esc(s);return esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+q.length))+'</mark>'+esc(s.slice(i+q.length));}
function search(raw){const I=index();let q=raw.trim().toLowerCase();let mode='all';
 const m=/^([psh]):\s*/.exec(q);if(m){mode={p:'plant',s:'std',h:'hz'}[m[1]];q=q.slice(m[0].length);}if(q.startsWith('>')){mode='cmd';q=q.slice(1).trim();}
 const out=[];if(!q&&mode==='all'){recent.filter(id=>I.byId[id]).slice(0,6).forEach(id=>out.push({t:'st',id,lab:'Recent'}));marks.filter(id=>I.byId[id]&&!recent.slice(0,6).includes(id)).slice(0,6).forEach(id=>out.push({t:'st',id,lab:'Bookmark'}));LS.get('searches',[]).forEach(t=>out.push({t:'past',s:t}));if(!out.length)CMDS.slice(0,8).forEach(c=>out.push({t:'cmd',c}));return {out,more:0,q};}
 if(mode==='cmd'||mode==='all'){CMDS.forEach(c=>{if(c[0].toLowerCase().includes(q))out.push({t:'cmd',c});});}
 if(mode==='all'||mode==='plant')I.pl.forEach(p=>{if(p.key.includes(q))out.push({t:'pl',p});});
 if(mode==='all'){const exact=I.byId[raw.trim().toUpperCase()]||I.byId[raw.trim()];if(exact)out.unshift({t:'st',id:exact.id,lab:'Id'});
  const words=q.split(/\s+/).filter(Boolean);I.st.forEach(o=>{if(exact&&o.id===exact.id)return;if(words.every(w=>o.key.includes(w)))out.push({t:'st',id:o.id});});
  GLOSS.forEach(g=>{if(g[0].toLowerCase().includes(q))out.push({t:'gl',g});});}
 if(mode==='std'||(mode==='all'&&/\d/.test(q)&&out.length<5)){const seen={};I.st.forEach(o=>o.std.forEach(s=>{if(s.toLowerCase().includes(q)){(seen[s]=seen[s]||[]).push(o.id);}}));Object.keys(seen).sort().forEach(s=>out.push({t:'std',s,ids:seen[s]}));}
 if(mode==='hz'){const seen={};I.st.forEach(o=>o.hz.forEach(h=>{if(h.toLowerCase().includes(q))(seen[h]=seen[h]||[]).push(o.id);}));Object.keys(seen).sort().forEach(h=>out.push({t:'hz',h,ids:seen[h]}));}
 const cap=60;return {out:out.slice(0,cap),more:Math.max(0,out.length-cap),q};}
function itemHTML(it,i,q){const sel=i===palSel?' sel':'';const I=index();
 if(it.t==='st'){const o=I.byId[it.id];return `<li id="mpx-pi${i}" class="mpx-pi${sel}" role="option" aria-selected="${i===palSel}" data-i="${i}"><span class="mpx-tag">${esc(it.lab||'Station')}</span><b>${hl(o.id,q)}</b> ${hl(o.n,q)} <span class="muted">${esc(o.pc)}${o.lvn?' · '+esc(o.lvn):''}</span>${visited[o.id]?'<span class="mpx-v" title="Visited">✓</span>':''}${isMarked(o.id)?' ★':''}${notes[o.id]?' ✎':''}</li>`;}
 if(it.t==='pl')return `<li id="mpx-pi${i}" class="mpx-pi${sel}" role="option" aria-selected="${i===palSel}" data-i="${i}"><span class="mpx-tag pl">Plant</span><b>${hl(it.p.code,q)}</b> ${hl(it.p.name,q)} <span class="muted">${it.p.n} stations · ${explored(it.p.id)}% explored</span></li>`;
 if(it.t==='cmd')return `<li id="mpx-pi${i}" class="mpx-pi${sel}" role="option" aria-selected="${i===palSel}" data-i="${i}"><span class="mpx-tag cmd">Action</span>${hl(it.c[0],q)}</li>`;
 if(it.t==='gl')return `<li id="mpx-pi${i}" class="mpx-pi${sel}" role="option" aria-selected="${i===palSel}" data-i="${i}"><span class="mpx-tag gl">Term</span><b>${hl(it.g[0],q)}</b> <span class="muted">${esc(it.g[1].slice(0,90))}…</span></li>`;
 if(it.t==='std')return `<li id="mpx-pi${i}" class="mpx-pi${sel}" role="option" aria-selected="${i===palSel}" data-i="${i}"><span class="mpx-tag std">Standard</span>${hl(it.s,q)} <span class="muted">named at ${it.ids.length} station${it.ids.length>1?'s':''}</span></li>`;
 if(it.t==='past')return `<li id="mpx-pi${i}" class="mpx-pi${sel}" role="option" aria-selected="${i===palSel}" data-i="${i}"><span class="mpx-tag">Searched</span>${esc(it.s)}</li>`;
 if(it.t==='hz')return `<li id="mpx-pi${i}" class="mpx-pi${sel}" role="option" aria-selected="${i===palSel}" data-i="${i}"><span class="mpx-tag hz">Hazard</span>${hl(it.h,q)} <span class="muted">at ${it.ids.length} station${it.ids.length>1?'s':''}</span></li>`;return '';}
function drawPal(){const qi=$('#mpx-palq');if(!qi)return;const r=search(qi.value);palItems=r.out;if(palSel>=palItems.length)palSel=Math.max(0,palItems.length-1);
 $('#mpx-pall').innerHTML=palItems.length?palItems.map((it,i)=>itemHTML(it,i,r.q)).join('')+(r.more?`<li class="mpx-more">${r.more} more — type more letters to narrow the list</li>`:''):`<li class="mpx-more">Nothing found. Try a station name, an id such as W15, a standard such as ISO 9001, or "h:" for hazards.</li>`;
 qi.setAttribute('aria-activedescendant',palItems.length?'mpx-pi'+palSel:'');const s=$('#mpx-pi'+palSel);if(s)s.scrollIntoView({block:'nearest'});}
function openPal(prefill){if(!S()||!S().st||startShown()){toast('Start the simulator first, then search.');return;}index();
 if(!pal){pal=document.createElement('div');pal.id='mpx-pal';pal.hidden=true;pal.innerHTML=`<div class="mpx-palbox" role="dialog" aria-modal="true" aria-label="Search"><input id="mpx-palq" class="mpx-in" type="search" role="combobox" aria-expanded="true" aria-controls="mpx-pall" aria-autocomplete="list" placeholder="Search stations, plants, standards, terms — or > for actions" autocomplete="off" spellcheck="false"><ul id="mpx-pall" role="listbox"></ul><div class="mpx-palhelp muted">↑↓ choose · Enter open · Esc close · p: plants · s: standards · h: hazards · > actions</div></div>`;document.body.appendChild(pal);
  pal.addEventListener('mousedown',e=>{if(e.target===pal)closePal();});
  const qi=$('#mpx-palq');qi.addEventListener('input',()=>{palSel=0;clearTimeout(palT);palT=setTimeout(drawPal,60);});
  qi.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){palSel=Math.min(palItems.length-1,palSel+1);drawPal();e.preventDefault();}else if(e.key==='ArrowUp'){palSel=Math.max(0,palSel-1);drawPal();e.preventDefault();}else if(e.key==='Enter'){pick(palItems[palSel]);e.preventDefault();}else if(e.key==='Escape'){closePal();e.preventDefault();e.stopPropagation();}else if(e.key==='Tab'){e.preventDefault();}});
  $('#mpx-pall').addEventListener('click',e=>{const li=e.target.closest('.mpx-pi');if(li)pick(palItems[+li.dataset.i]);});}
 opener=document.activeElement;pal.hidden=false;const qi=$('#mpx-palq');qi.value=prefill||'';palSel=0;drawPal();setTimeout(()=>qi.focus(),0);}
function closePal(){if(pal){pal.hidden=true;}try{if(opener&&opener.focus)opener.focus();}catch(e){}}
MPX.openPal=openPal;
function pick(it){if(!it)return;const qv=(($('#mpx-palq')||{}).value||'').trim();if(qv.length>1){const sh=LS.get('searches',[]);LS.set('searches',[qv].concat(sh.filter(x=>x!==qv)).slice(0,5));}closePal();
 if(it.t==='st')S().select(it.id);else if(it.t==='pl')S().selectPlant(it.p.id);else if(it.t==='cmd')run(it.c[1]);else if(it.t==='gl')glossary(it.g[0]);else if(it.t==='past'){openPal(it.s);return;}
 else if(it.t==='std'||it.t==='hz')listModal((it.t==='std'?'Standard: ':'Hazard: ')+(it.s||it.h),it.ids);}
function marksModal(){const ids=marks.filter(x=>index().byId[x]);modal('My bookmarks ('+ids.length+')',ids.length?`<ul class="mpx-ul">${ids.map(id=>{const o=index().byId[id];return `<li><button class="mpx-link" data-mpx="go" data-id="${esc(id)}">${esc(id)} · ${esc(o.n)}</button> <span class="muted">${esc(o.pc)}</span> <button class="mpx-b" data-mpx="unmark" data-id="${esc(id)}" aria-label="Remove bookmark ${esc(o.n)}">Remove</button></li>`;}).join('')}</ul><p><button class="btn" data-mpx="playmarks">🎯 Practise on my bookmarks</button></p>`:'<p class="muted">No bookmarks yet. Press B on a station, or use ☆ on the station tool bar.</p>');}
function listModal(title,ids){const I=index();modal(title,`<p class="muted">${ids.length} station${ids.length>1?'s':''} on this campus.</p><ul class="mpx-ul">${ids.slice(0,300).map(id=>{const o=I.byId[id];return `<li><button class="mpx-link" data-mpx="go" data-id="${esc(id)}">${esc(id)} · ${esc(o.n)}</button> <span class="muted">${esc(o.pc)} ${esc(o.pn)}</span></li>`;}).join('')}</ul>${ids.length>300?'<p class="muted">First 300 shown.</p>':''}`);}
function indexModal(kind){const I=index();const m={};I.st.forEach(o=>{const arr=kind==='std'?o.std:kind==='hz'?o.hz:o.ppe;arr.forEach(x=>{(m[x]=m[x]||[]).push(o.id);});});
 const keys=Object.keys(m).sort((a,b)=>m[b].length-m[a].length||a.localeCompare(b));const name=kind==='std'?'Standards':kind==='hz'?'Hazards':'PPE';
 modal(name+' index ('+keys.length+')',`<input id="mpx-ixq" class="mpx-in" placeholder="Filter" aria-label="Filter the index" data-kind="${kind}"><div class="mpx-tw"><table class="mpx-t" id="mpx-ixt"><thead><tr><th>${name==='PPE'?'Item':name.slice(0,-1)}</th><th class="num">Stations</th></tr></thead><tbody>${keys.map(k=>`<tr data-k="${esc(k.toLowerCase())}"><td><button class="mpx-link" data-mpx="ixgo" data-kind="${kind}" data-k="${esc(k)}">${esc(kind==='ppe'?ppeName(k):k)}</button></td><td class="num">${m[k].length}</td></tr>`).join('')}</tbody></table></div>`,true);
 MPX._ix=m;}

// ---------- progress, streaks, badges ----------
function plantSeen(pid){const all=index().st.filter(o=>o.pid===pid);return all.filter(o=>visited[o.id]).length+'/'+all.length+' seen';}
function explored(pid){const all=index().st.filter(o=>o.pid===pid);if(!all.length)return 0;return Math.round(100*all.filter(o=>visited[o.id]).length/all.length);}
function visitDay(){const d=today();const v=LS.get('days',{last:'',streak:0,best:0,total:0});if(v.last===d)return;const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');
 v.streak=v.last===ys?v.streak+1:1;v.best=Math.max(v.best,v.streak);v.total=(v.total||0)+1;v.last=d;LS.set('days',v);checkBadges();}
function quPassed(){try{const p=JSON.parse(localStorage.getItem('qu.prog')||'{}')||{};return Object.keys(p).filter(k=>p[k]&&p[k].passed).length;}catch(e){return 0;}}
const scores=()=>LS.get('scores',{});
const BADGES=[
 ['first','First look','Open your first station',s=>s.vis>=1],['v25','Walkabout','Visit 25 stations',s=>s.vis>=25],['v100','Plant rounds','Visit 100 stations',s=>s.vis>=100],['v500','Campus regular','Visit 500 stations',s=>s.vis>=500],['v1000','Know every corner','Visit 1,000 stations',s=>s.vis>=1000],
 ['plant100','Full survey','Visit every station in one plant',s=>s.fullPlants>=1],['plant5','Five-site auditor','Visit every station in five plants',s=>s.fullPlants>=5],
 ['mark1','Bookmarked','Bookmark a station',s=>s.marks>=1],['mark10','Favourites','Bookmark 10 stations',s=>s.marks>=10],['note1','Field notes','Write a note on a station',s=>s.notes>=1],['note10','Notebook','Write notes on 10 stations',s=>s.notes>=10],
 ['game1','Practice makes','Finish a practice game',s=>s.games>=1],['perfect','Clean sheet','Score 10 out of 10 in a practice game',s=>s.perfect>=1],['game10','Drill habit','Finish 10 practice games',s=>s.games>=10],
 ['daily1','Daily challenge','Finish a daily challenge',s=>s.daily>=1],['streak3','Three in a row','Use the simulator three days in a row',s=>s.streak>=3],['streak7','A full week','Use the simulator seven days in a row',s=>s.streak>=7],
 ['qu1','Graduate','Pass a Quality University course',s=>s.qu>=1],['qu10','Ten certificates','Pass 10 Quality University courses',s=>s.qu>=10],['qu50','Dean’s list','Pass 50 Quality University courses',s=>s.qu>=50]];
function stats(){const I=index();const vis=Object.keys(visited).filter(id=>I.byId[id]).length;const fullPlants=I.pl.filter(p=>explored(p.id)===100).length;const sc=scores();const d=LS.get('days',{streak:0,best:0});
 return {vis,fullPlants,marks:marks.length,notes:Object.keys(notes).length,games:sc._games||0,perfect:sc._perfect||0,daily:(LS.get('dailyDone',[])||[]).length,streak:Math.max(d.streak||0,d.best||0),qu:quPassed()};}
let badgeBusy=false;
function checkBadges(){if(badgeBusy||!S()||!S().st)return;badgeBusy=true;setTimeout(()=>{badgeBusy=false;const got=LS.get('badges',{});const s=stats();let n=0;
 BADGES.forEach(b=>{if(!got[b[0]]&&b[3](s)){got[b[0]]=today();n++;if(n<=2)toast('🏅 Badge earned: '+b[1]+' — '+b[2]+'.','ok');}});if(n){LS.set('badges',got);navBadges();}},400);}
function badgesModal(){const got=LS.get('badges',{});modal('Badges ('+Object.keys(got).length+' of '+BADGES.length+')',`<div class="mpx-badges">${BADGES.map(b=>`<div class="mpx-badge${got[b[0]]?' got':''}"><div class="mpx-bi" aria-hidden="true">${got[b[0]]?'🏅':'🔒'}</div><b>${esc(b[1])}</b><span>${esc(b[2])}</span>${got[b[0]]?`<small>Earned ${esc(got[b[0]])}</small>`:'<small>Not yet</small>'}</div>`).join('')}</div>`,true);}
function progressModal(){const I=index();const s=stats();const tot=I.st.length;const pct=tot?Math.round(100*s.vis/tot):0;const d=LS.get('days',{streak:0,best:0,total:0});const sc=scores();
 const rows=I.pl.map(p=>({p,e:explored(p.id)})).sort((a,b)=>b.e-a.e||a.p.name.localeCompare(b.p.name));
 const qtot=(window.QUC||[]).length;
 modal('My progress',`<div class="mpx-stats">
 <div><b>${s.vis.toLocaleString()}</b><span>of ${tot.toLocaleString()} stations visited (${pct}%)</span><i class="mpx-pb"><i style="width:${pct}%"></i></i></div>
 <div><b>${s.fullPlants}</b><span>of ${I.pl.length} sites fully explored</span></div>
 <div><b>${s.qu}</b><span>of ${qtot} Quality University courses passed</span></div>
 <div><b>${d.streak||0}</b><span>day streak · best ${d.best||0} · ${d.total||0} days in all</span></div>
 <div><b>${sc._games||0}</b><span>practice games finished · ${s.daily} daily challenges</span></div>
 <div><b>${Object.keys(LS.get('badges',{})).length}</b><span>of ${BADGES.length} badges</span></div></div>
 <p><button class="btn" data-mpx="badges">🏅 Badges</button> <button class="btn" data-mpx="unvisited">Next unvisited station</button> <button class="btn" data-mpx="export">⬇ Export progress</button> <button class="btn" data-mpx="import">⬆ Import progress</button> <button class="btn" data-mpx="resetask">Reset these tools</button></p>
 <h4>Sites</h4><input id="mpx-prq" class="mpx-in" placeholder="Filter sites" aria-label="Filter sites"><div class="mpx-tw"><table class="mpx-t" id="mpx-prt"><thead><tr><th>Site</th><th class="num">Stations</th><th>Explored</th></tr></thead><tbody>${rows.map(r=>`<tr data-k="${esc(r.p.key)}"><td><button class="mpx-link" data-mpx="plant" data-id="${esc(r.p.id)}">${esc(r.p.code)} ${esc(r.p.name)}</button></td><td class="num">${r.p.n}</td><td><i class="mpx-pb sm"><i style="width:${r.e}%"></i></i> ${r.e}%</td></tr>`).join('')}</tbody></table></div>`,true);}
function exportProgress(){const data={app:'Manufacturing Point',kind:'mpx-progress',v:1,build:BUILD(),at:new Date().toISOString(),visited,recent,marks,notes,badges:LS.get('badges',{}),scores:scores(),days:LS.get('days',{}),dailyDone:LS.get('dailyDone',[]),settings:SET};
 download('manufacturing-point-progress-'+today()+'.json',JSON.stringify(data,null,1),'application/json');}
function importProgress(){const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;if(f.size>5e6){toast('That file is too large to be a progress file.','warn');return;}
 const r=new FileReader();r.onload=()=>{let j;try{j=JSON.parse(r.result);}catch(e){toast('That file is not valid JSON.','warn');return;}
  if(!j||j.kind!=='mpx-progress'){toast('That file is not a Manufacturing Point progress file.','warn');return;}
  const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};const arr=x=>Array.isArray(x)?x.filter(v=>typeof v==='string').slice(0,500):[];
  visited=Object.assign({},obj(j.visited),visited);marks=[...new Set(arr(j.marks).concat(marks))].slice(0,100);const n=obj(j.notes);for(const k in n)if(typeof n[k]==='string'&&!notes[k])notes[k]=n[k].slice(0,4000);
  LS.set('visited',visited);LS.set('marks',marks);LS.set('notes',notes);LS.set('badges',Object.assign({},obj(j.badges),LS.get('badges',{})));
  const sc=scores(),js=obj(j.scores);for(const k in js)if(typeof js[k]==='number')sc[k]=Math.max(sc[k]||0,js[k]);LS.set('scores',sc);
  toast('Progress imported and merged with what was already here.','ok');progressModal();};r.onerror=()=>toast('Could not read that file.','warn');r.readAsText(f);};inp.click();}
function resetAll(){['visited','recent','marks','notes','badges','scores','days','dailyDone','seenNews'].forEach(LS.del);visited={};recent=[];marks=[];notes={};toast('Tool data cleared. Simulator saves and Quality University progress were not touched.');close();}

// ---------- practice games ----------
function poolHz(){return index().st.filter(o=>o.hz.length);}
function qHazard(r,o){const pool=poolHz();const right=o.hz[Math.floor(r()*o.hz.length)];const wrong=[];let guard=0;
 while(wrong.length<3&&guard++<400){const x=pool[Math.floor(r()*pool.length)];const h=x.hz[Math.floor(r()*x.hz.length)];if(!o.hz.some(y=>y.toLowerCase()===h.toLowerCase())&&!wrong.includes(h))wrong.push(h);}
 if(wrong.length<3)return null;return {q:`Which hazard is listed at ${o.n} (${o.pc})?`,a:right,w:wrong,id:o.id,why:`${o.n} lists: ${o.hz.join('; ')}.`};}
function qStd(r,o){if(!o.std.length)return null;const all=[...new Set(index().st.flatMap(x=>x.std))];const right=o.std[Math.floor(r()*o.std.length)];const wrong=shuffle(all.filter(s=>!o.std.includes(s)),r).slice(0,3);if(wrong.length<3)return null;
 return {q:`Which standard is named at ${o.n} (${o.pc})?`,a:right,w:wrong,id:o.id,why:`${o.n} names: ${o.std.join('; ')}.`};}
function qPpe(r,o){if(!o.ppe.length)return null;const right=o.ppe[Math.floor(r()*o.ppe.length)];const wrong=shuffle(Object.keys(PPEN).filter(k=>!o.ppe.includes(k)),r).slice(0,3);if(wrong.length<3)return null;
 return {q:`Which protective equipment is listed for ${o.n} (${o.pc})?`,a:ppeName(right),w:wrong.map(ppeName),id:o.id,why:`${o.n} lists: ${o.ppe.map(ppeName).join('; ')}.`};}
function qSeq(r,o){if(o.seq.length<4)return null;const uniq=[...new Set(o.seq)];if(uniq.length!==o.seq.length)return null;
 return {q:`At ${o.n} (${o.pc}), which step comes first?`,a:o.seq[0],w:shuffle(o.seq.slice(1),r).slice(0,3),id:o.id,why:`The listed order is: ${o.seq.join(' → ')}.`};}
function qPlant(r,o){const others=shuffle(index().pl.filter(p=>p.id!==o.pid&&!index().st.some(x=>x.pid===p.id&&x.n===o.n)),r).slice(0,3);if(others.length<3)return null;
 return {q:`Which site has a station called “${o.n}” (${o.id})?`,a:`${o.pc} ${o.pn}`,w:others.map(p=>`${p.code} ${p.name}`),id:o.id,why:`${o.id} ${o.n} is in ${o.pc} ${o.pn}.`};}
const GAMES={hz:['Hazard spotter','Pick the hazard that is listed at a station.',qHazard],std:['Standards match','Pick the standard that a station names.',qStd],ppe:['PPE check','Pick the protective equipment listed for a station.',qPpe],seq:['First step','Pick the first step of a station sequence.',qSeq],site:['Where is it?','Pick the site that has the named station.',qPlant],mix:['Mixed','A mix of all question types.',null]};
function makeQs(kind,seed,n,onlyId,poolIds){const r=seed?rng(seed):Math.random;const I=index();const fns=kind==='mix'||!GAMES[kind]?[qHazard,qStd,qPpe,qSeq,qPlant]:[GAMES[kind][2]];const qs=[];let guard=0;const used={};
 const pool=onlyId?[I.byId[onlyId]]:poolIds?poolIds.map(x=>I.byId[x]).filter(Boolean):I.st;while(qs.length<n&&guard++<n*60){const o=pool[Math.floor(r()*pool.length)];if(!o)break;const f=fns[Math.floor(r()*fns.length)];const q=f(r,o);if(!q)continue;const key=q.q+q.a;if(used[key])continue;used[key]=1;q.opts=shuffle([q.a].concat(q.w),r);qs.push(q);}return qs;}
let G=null;
function gamesModal(){const sc=scores();modal('Practice games',`<p class="muted">Questions are built from the station data in this simulator, so they test what the simulator shows. They are practice, not certification.</p><div class="mpx-grid2">${Object.keys(GAMES).map(k=>`<button class="btn mpx-game" data-mpx="play" data-k="${k}"><b>${esc(GAMES[k][0])}</b><span>${esc(GAMES[k][1])}</span><small>Best: ${sc[k]!=null?sc[k]+' / 10':'—'}</small></button>`).join('')}</div>
 <p><label class="mpx-chk"><input type="checkbox" id="mpx-timed" ${LS.get('timed',false)?'checked':''}> Timed mode (20 seconds a question)</label></p><p><button class="btn" data-mpx="daily">📅 Daily challenge</button> <button class="btn" data-mpx="playplant">🏭 Practise on this plant</button> <button class="btn" data-mpx="playmarks">★ Practise on my bookmarks</button></p>`);}
function startGame(kind,opts){opts=opts||{};const qs=opts.qs||makeQs(kind,opts.seed,opts.n||10,opts.onlyId,opts.pool);if(!qs.length){toast('Not enough station data on this campus for that game. Try the Master Campus.','warn');return;}
 G={kind,qs,i:0,score:0,answered:false,missed:[],pool:!!opts.pool,daily:!!opts.daily,timed:!opts.single&&LS.get('timed',false),t0:0,timer:null,single:!!opts.single};drawQ();}
function drawQ(){if(!G)return;const q=G.qs[G.i];clearInterval(G.timer);
 modal((G.daily?'Daily challenge':G.single?'Station question':GAMES[G.kind]?GAMES[G.kind][0]:'Practice')+(G.single?'':` — ${G.i+1} of ${G.qs.length}`),`<p class="mpx-q">${esc(q.q)}</p>${G.timed?'<div class="mpx-timer"><i id="mpx-tb"></i></div>':''}<div class="mpx-opts" role="group" aria-label="Answers">${q.opts.map((o,i)=>`<button class="mpx-opt" data-mpx="ans" data-i="${i}"><kbd>${i+1}</kbd> ${esc(o)}</button>`).join('')}</div><div id="mpx-why" aria-live="polite"></div><p class="muted">Score ${G.score} · press 1–4 to answer</p>`);
 if(G.timed){G.t0=Date.now();G.timer=setInterval(()=>{const f=(Date.now()-G.t0)/20000;const b=$('#mpx-tb');if(b)b.style.width=Math.max(0,100-f*100)+'%';if(f>=1){clearInterval(G.timer);answer(-1);}},100);}}
function answer(i){if(!G||G.answered)return;const q=G.qs[G.i];G.answered=true;clearInterval(G.timer);const ok=i>=0&&q.opts[i]===q.a;if(ok)G.score++;else G.missed.push(q);feedback(ok);
 $$('.mpx-opt').forEach((b,j)=>{b.disabled=true;if(q.opts[j]===q.a)b.classList.add('ok');else if(j===i)b.classList.add('bad');});
 const w=$('#mpx-why');if(w)w.innerHTML=`<p><b>${ok?'Correct.':i<0?'Time is up.':'Not quite.'}</b> ${esc(q.why)}</p><p><button class="btn" data-mpx="go" data-id="${esc(q.id)}">Go to the station</button> <button class="btn ok" data-mpx="nextq">${G.single||G.i+1>=G.qs.length?'Finish':'Next question'}</button></p>`;
 const n=$('[data-mpx="nextq"]');if(n)n.focus();}
function nextQ(){if(!G)return;G.answered=false;G.i++;if(G.single||G.i>=G.qs.length){finishGame();return;}drawQ();}
function finishGame(){const g=G;G=null;if(g.single){close();return;}const sc=scores();sc._games=(sc._games||0)+1;if(g.score===g.qs.length&&g.qs.length>=10)sc._perfect=(sc._perfect||0)+1;
 if(!g.daily&&!g.pool&&g.qs.length>=10)sc[g.kind]=Math.max(sc[g.kind]||0,g.score);LS.set('scores',sc);
 if(g.daily){const dd=LS.get('dailyDone',[]);if(!dd.includes(today())){dd.push(today());LS.set('dailyDone',dd.slice(-400));}LS.set('dailyScore_'+today(),g.score);}
 checkBadges();navBadges();modal('Result',`<p class="mpx-q">${g.score} of ${g.qs.length} correct.</p><p class="muted">${g.score===g.qs.length?'A clean sheet.':g.score>=g.qs.length*.8?'Well done.':'Open the stations you missed and try again.'}</p>${g.missed.length?`<h4>Review what you missed</h4><ul class="mpx-ul">${g.missed.map(q=>`<li>${esc(q.q)} <b>${esc(q.a)}</b> <button class="mpx-link" data-mpx="go" data-id="${esc(q.id)}">Go to the station</button></li>`).join('')}</ul>`:''}<p><button class="btn" data-mpx="games">More games</button> ${g.daily?'':`<button class="btn ok" data-mpx="play" data-k="${g.kind}">Play again</button>`}</p>`);}
function daily(){const d=today();const done=LS.get('dailyDone',[]).includes(d);if(done){const s=LS.get('dailyScore_'+d,null);modal('Daily challenge',`<p>You have finished today’s challenge${s!=null?` with ${s} of 5`:''}. A new one opens tomorrow.</p><p><button class="btn" data-mpx="games">Practice games</button></p>`);return;}
 startGame('mix',{seed:'daily-'+d,n:5,daily:true});}
function feedback(ok){if(SET.haptics&&navigator.vibrate){try{navigator.vibrate(ok?20:[30,40,30]);}catch(e){}}
 if(SET.sounds&&!(window.MPSound&&MPSound.on===false)){try{const C=MPX._ac||(MPX._ac=new (window.AudioContext||window.webkitAudioContext)());const o=C.createOscillator(),g=C.createGain();o.frequency.value=ok?880:220;g.gain.setValueAtTime(.06,C.currentTime);g.gain.exponentialRampToValueAtTime(.0001,C.currentTime+.25);o.connect(g).connect(C.destination);o.start();o.stop(C.currentTime+.26);}catch(e){}}}

// ---------- glossary (general definitions written for this simulator) ----------
const GLOSS=[
['8D','Eight Disciplines problem solving: a team method that contains a problem, finds its root cause, puts in permanent corrective action and prevents recurrence.'],
['Andon','A light or signal at a station that shows its state and calls for help when there is a problem.'],
['As-found / as-left','Calibration readings taken before adjustment (as-found) and after adjustment (as-left).'],
['Audit programme','The set of audits planned for a period, with their scope, schedule and resources.'],
['Calibration','Comparing an instrument with a reference of known accuracy and recording the difference.'],
['CAPA','Corrective and preventive action: steps that remove the cause of a problem and stop it happening again.'],
['Certificate of conformity','A document from a supplier stating that a product meets stated requirements.'],
['Concession','Written permission from an authorised person to use or release a product that does not meet requirements.'],
['Control chart','A chart of a measured value over time with limits that show when a process has changed.'],
['Cpk','A process capability index that compares the spread and centring of a process with its specification limits.'],
['Customer property','Items, data or tools that belong to a customer and are in the organization’s care.'],
['Documented information','Information an organization must control and keep, such as procedures and records.'],
['E-stop','Emergency stop: a control that stops hazardous motion quickly in an emergency.'],
['FIFO','First in, first out: using the oldest stock first.'],
['First article inspection','A full check of the first part made from a new set-up before production continues.'],
['Hazard','Something with the potential to cause harm.'],
['Heat number','An identifier for a batch of metal that links parts to the mill certificate.'],
['Interlock','A device that stops a machine when a guard or door is open.'],
['Internal audit','An independent check, carried out by or for the organization, of whether its system works as intended.'],
['ISA-18.2','A standard for managing alarms in process industries.'],
['Kaizen','Continuous improvement through small, regular changes.'],
['Lockout / tagout (LOTO)','Isolating energy sources and securing them with locks and tags before servicing equipment.'],
['Lot','A quantity of product made under the same conditions and tracked together.'],
['Management review','A planned review by top management of how well the management system is working.'],
['Measurement uncertainty','A range around a measured value within which the true value is expected to lie.'],
['MPE','Maximum permissible error: the largest error allowed for a measuring instrument.'],
['MTR / mill certificate','A document from a metal producer that reports the chemistry and properties of a heat.'],
['NCR','Nonconformance report: a record that a product or process did not meet a requirement.'],
['Nonconforming output','A product or service that does not meet its requirements.'],
['OEE','Overall equipment effectiveness: availability × performance × quality.'],
['Permit to work','A written authorisation for high-risk work, stating the hazards and controls.'],
['PPE','Personal protective equipment, such as safety glasses, gloves and hearing protection.'],
['Quarantine','Keeping suspect material apart so it cannot be used by mistake.'],
['Risk','The effect of uncertainty; in safety, the chance of harm combined with its severity.'],
['Root cause','The underlying reason a problem happened, which if removed stops it recurring.'],
['SCADA','Supervisory control and data acquisition: software that monitors and controls equipment.'],
['Set point','The target value a control loop tries to hold.'],
['SPC','Statistical process control: using statistics, such as control charts, to monitor a process.'],
['Traceability','The ability to follow a product’s history, use or location through records.'],
['Work instruction','A step-by-step document for carrying out a specific task.']];
function glossary(focus){modal('Glossary ('+GLOSS.length+' terms)',`<input id="mpx-gq" class="mpx-in" placeholder="Filter terms" aria-label="Filter glossary" value="${esc(focus||'')}"><dl class="mpx-dl" id="mpx-gl">${GLOSS.map(g=>`<div data-k="${esc((g[0]+' '+g[1]).toLowerCase())}"><dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd></div>`).join('')}</dl><p class="muted">Plain-language definitions written for this simulator. Standards give the formal wording.</p>`,true);if(focus)filterRows('#mpx-gl > div',focus);}
function filterRows(sel,q){const f=String(q||'').toLowerCase();$$(sel).forEach(r=>{r.hidden=!!f&&!(r.dataset.k||'').includes(f);});}

// ---------- unit converter ----------
const UNITS={Temperature:[['°C',v=>v,v=>v],['°F',v=>v*9/5+32,v=>(v-32)*5/9],['K',v=>v+273.15,v=>v-273.15]],Pressure:[['bar',v=>v,v=>v],['psi',v=>v*14.5037738,v=>v/14.5037738],['kPa',v=>v*100,v=>v/100],['MPa',v=>v/10,v=>v*10]],
 Length:[['mm',v=>v,v=>v],['in',v=>v/25.4,v=>v*25.4],['m',v=>v/1000,v=>v*1000],['ft',v=>v/304.8,v=>v*304.8]],Mass:[['kg',v=>v,v=>v],['lb',v=>v/0.45359237,v=>v*0.45359237],['t (metric)',v=>v/1000,v=>v*1000]],
 Flow:[['m³/h',v=>v,v=>v],['US gpm',v=>v*4.402867,v=>v/4.402867],['L/s',v=>v/3.6,v=>v*3.6]],Torque:[['N·m',v=>v,v=>v],['lbf·ft',v=>v/1.3558179,v=>v*1.3558179]]};
function convertModal(){modal('Unit converter',`<label class="mpx-lbl">Quantity <select id="mpx-cq" class="mpx-in">${Object.keys(UNITS).map(k=>`<option>${k}</option>`).join('')}</select></label><label class="mpx-lbl">Value <input id="mpx-cv" class="mpx-in" type="number" inputmode="decimal" value="100"></label><label class="mpx-lbl">From <select id="mpx-cf" class="mpx-in"></select></label><div id="mpx-cr" class="mpx-cr" aria-live="polite"></div><p><button class="btn" data-mpx="copyconv">Copy results</button></p><p class="muted">Exact conversion factors; results are rounded for display.</p>`);fillConv();}
function fillConv(){const q=$('#mpx-cq');if(!q)return;const f=$('#mpx-cf');const keep=f.value;f.innerHTML=UNITS[q.value].map((u,i)=>`<option value="${i}">${u[0]}</option>`).join('');if(keep&&+keep<UNITS[q.value].length)f.value=keep;doConv();}
function doConv(){const q=$('#mpx-cq'),v=$('#mpx-cv'),f=$('#mpx-cf'),r=$('#mpx-cr');if(!q||!r)return;const x=parseFloat(v.value);if(!isFinite(x)){r.textContent='Enter a number.';return;}const U=UNITS[q.value];const base=U[+f.value][2](x);
 r.innerHTML=U.map(u=>`<div><b>${(+u[1](base).toPrecision(6)).toLocaleString(undefined,{maximumFractionDigits:6})}</b> ${esc(u[0])}</div>`).join('');}

// ---------- settings, shortcuts, news, diagnostics, session ----------
function settingsModal(){const row=(k,t,d)=>`<label class="mpx-chk"><input type="checkbox" data-set="${k}" ${SET[k]?'checked':''}> <span><b>${t}</b><small>${d}</small></span></label>`;
 modal('More settings',`<p class="muted">These add to the settings in the gear menu. They are saved in this browser.</p>
 ${row('reduceMotion','Reduce motion','Turns off interface animations and transitions, whatever the system setting.')}
 ${row('spacing','Easier reading spacing','More space between letters, words and lines.')}
 ${row('underline','Underline links','Makes links easier to tell apart from text.')}
 ${row('bigTargets','Larger buttons','Makes buttons at least 44 pixels high for touch and motor access.')}
 ${row('pauseHidden','Pause when hidden','Pauses the simulation clock while this tab is hidden and resumes when you come back.')}
 ${row('fps','Show frame rate','Shows frames per second and memory use in the corner.')}
 ${row('lowFpsAdvice','Frame-rate advice','Suggests a lower render level if the frame rate stays low.')}
 ${row('breakRemind','Break reminder','A gentle reminder to rest your eyes every 45 minutes.')}
 ${row('sounds','Game sounds','Short tones for right and wrong answers in practice games.')}
 ${row('haptics','Vibration','A short vibration for answers on phones that support it.')}
 <p><button class="btn" data-mpx="resetset">Reset these settings</button></p>`);}
const KEYS=[['/ or Ctrl+K','Search stations, plants, standards, terms and actions'],['?','This list of shortcuts'],['F','Fullscreen on or off'],['B','Bookmark the open station'],['N','Notes for the open station'],['Alt+← / Alt+→','Previous / next station you looked at'],['[ and ]','Render quality down / up (existing)'],['Esc','Close a window'],['1–4','Answer in practice games'],['G','Practice games'],['M','My progress']];
function keysModal(){modal('Keyboard shortcuts',`<table class="mpx-t"><tbody>${KEYS.map(k=>`<tr><td><kbd>${esc(k[0])}</kbd></td><td>${esc(k[1])}</td></tr>`).join('')}</tbody></table><p class="muted">Walk mode keys (WASD, arrows, Shift) still work as before; these shortcuts are ignored while you type in a box or while the mouse is captured in walk mode.</p>`);}
const NEWS=['Search everything with / or Ctrl+K: stations, plants, standards, hazards, glossary terms and actions','Station tool bar: previous and next station on the route, route map, bookmark, notes, quick quiz, copy, print and compare','Links that open a chosen station or plant, and the page title shows where you are','My progress: stations visited, sites explored, Quality University courses passed, streaks','20 badges','Practice games built from station data, timed mode and a daily challenge','Glossary of 40 plant terms and a unit converter','Indexes of standards, hazards and PPE across the campus','More settings: reduce motion, reading spacing, underlined links, larger buttons, pause when hidden, frame-rate display and advice','Keyboard shortcuts list, fullscreen, better focus handling in windows, clicking outside a window closes it','Diagnostics window, error and connection messages, WebGL recovery message','Corporate HQ and Sales Office upgraded with new stations and courses'];
function newsModal(){modal("What's new — Release "+(window.MP_RELEASE||'1.0'),`<ul class="mpx-ul">${NEWS.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><p class="muted">The full numbered list is in IMPROVEMENTS.md in the project files.</p>`);LS.set('seenNews',BUILD());}
const ERR=[];function logErr(kind,msg){ERR.push({t:new Date().toISOString(),kind,msg:String(msg).slice(0,400)});if(ERR.length>50)ERR.shift();}
let errToastAt=0;function errToast(){const n=Date.now();if(n-errToastAt<30000)return;errToastAt=n;toast('Something went wrong in the page. It should keep running; details are in Diagnostics (search > diagnostics).','warn');}
window.addEventListener('error',e=>{if(!e||!e.message)return;if(/ResizeObserver loop/.test(e.message))return;logErr('error',e.message+(e.filename?' @ '+e.filename.split('/').pop()+':'+e.lineno:''));errToast();});
window.addEventListener('unhandledrejection',e=>{const r=e&&e.reason;logErr('promise',r&&r.message?r.message:String(r));});
function storageKB(){let n=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('mpx.'))n+=k.length+(localStorage.getItem(k)||'').length;}}catch(e){}return Math.round(n*2/1024);}
function gpuInfo(){try{const c=document.createElement('canvas');const g=c.getContext('webgl');if(!g)return 'WebGL not available';const x=g.getExtension('WEBGL_debug_renderer_info');return x?g.getParameter(x.UNMASKED_RENDERER_WEBGL):g.getParameter(g.RENDERER);}catch(e){return 'unknown';}}
function diagModal(){const mem=performance.memory?Math.round(performance.memory.usedJSHeapSize/1e6)+' MB':'not reported by this browser';const info=[['Release',(window.MP_RELEASE||'1.0')+' — produced by Jack Orville Rose Jr.'],['Build',BUILD()],['Browser',navigator.userAgent],['Screen',screen.width+'×'+screen.height+' @'+devicePixelRatio],['Graphics',gpuInfo()],['Memory in use',mem],['Online',navigator.onLine?'yes':'no'],['Stations on campus',index().st.length],['Errors this session',ERR.length],['Tool data stored',storageKB()+' kB']];
 const text=info.map(r=>r[0]+': '+r[1]).join('\n')+'\n\n'+(ERR.map(e=>e.t+' ['+e.kind+'] '+e.msg).join('\n')||'No errors recorded.');
 modal('Diagnostics',`<table class="mpx-t"><tbody>${info.map(r=>`<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table><h4>Errors this session</h4>${ERR.length?`<pre class="mpx-pre">${esc(ERR.map(e=>e.t.slice(11,19)+' ['+e.kind+'] '+e.msg).join('\n'))}</pre>`:'<p class="muted">None recorded.</p>'}<p><button class="btn" data-mpx="copydiag">Copy diagnostics</button> <button class="btn" data-mpx="update">Check for update</button></p>`);MPX._diag=text;}
async function checkUpdate(){try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error(r.status);const j=await r.json();if(j.build&&j.build!==BUILD())modal('Update available',`<p>A newer build (${esc(j.build)}) is on the server. You have ${esc(BUILD())}.</p><p><button class="btn ok" data-mpx="reload">Reload now</button></p>`);else toast('You have the latest build ('+BUILD()+').','ok');}catch(e){toast('Could not check for an update. You may be offline.','warn');}}
const T0=Date.now();
function sessionModal(){const mins=Math.round((Date.now()-T0)/60000);const seen=new Set(hist).size;modal('This session',`<p>Time in the simulator: <b>${mins} minute${mins===1?'':'s'}</b>.</p><p>Stations looked at this session: <b>${seen}</b>.</p><p>New stations visited today: <b>${Object.values(visited).filter(d=>d===today()).length}</b>.</p>${hist.length?`<h4>Stations this session</h4><ul class="mpx-ul">${[...new Set(hist)].slice(-30).reverse().map(id=>{const o=index().byId[id];return o?`<li><button class="mpx-link" data-mpx="go" data-id="${esc(id)}">${esc(id)} · ${esc(o.n)}</button></li>`:'';}).join('')}</ul>`:''}`);}
let brT=null;function breakTimer(){clearInterval(brT);if(!SET.breakRemind)return;brT=setInterval(()=>{if(!document.hidden)toast('Time for a short break: look away from the screen for a moment.');},45*60000);}

// ---------- fullscreen, fps box, low fps advice ----------
function fsToggle(){try{if(document.fullscreenElement){document.exitFullscreen();}else if(document.documentElement.requestFullscreen){document.documentElement.requestFullscreen().catch(()=>toast('Fullscreen is not allowed here.','warn'));}else toast('This browser does not support fullscreen.','warn');}catch(e){toast('Fullscreen is not allowed here.','warn');}}
let fpsEl=null,fpsRAF=0,fN=0,fT=performance.now(),lowSince=0,advised=false;
function fpsLoop(now){fN++;if(now-fT>=1000){const fps=fN*1000/(now-fT);fN=0;fT=now;if(fpsEl)fpsEl.textContent=Math.round(fps)+' fps'+(performance.memory?' · '+Math.round(performance.memory.usedJSHeapSize/1e6)+' MB':'');
  if(SET.lowFpsAdvice&&!advised&&!document.hidden&&S()&&S().st){if(fps<20){lowSince=lowSince||now;if(now-lowSince>15000){advised=true;const q=$('#qSel');const cur=q&&q.value;if(cur&&cur!=='potato'){toast('The frame rate has been low for a while. Try a lower render level in the Render menu, or press [.','warn');}}}else lowSince=0;}}
 fpsRAF=requestAnimationFrame(fpsLoop);}
function fpsBox(on){if(on&&!fpsEl){fpsEl=document.createElement('div');fpsEl.className='mpx-fps';fpsEl.setAttribute('aria-hidden','true');document.body.appendChild(fpsEl);}if(fpsEl)fpsEl.hidden=!on;}

// ---------- pause when hidden ----------
let hidPaused=null;
document.addEventListener('visibilitychange',()=>{const s=S();if(!s||!SET.pauseHidden)return;
 if(document.hidden){if(s.speed>0&&!s.paused){hidPaused=s.speed;s.speed=0;}}else if(hidPaused!=null){if(s.speed===0&&!s.paused)s.speed=hidPaused;hidPaused=null;toast('Welcome back — the simulation clock was paused while the tab was hidden.');}});

// ---------- connection and WebGL ----------
window.addEventListener('offline',()=>toast('You are offline. The simulator keeps running from its saved copy; new downloads wait until you are back.','warn'));
window.addEventListener('online',()=>toast('Back online.','ok'));
function watchGL(){const c=$('#view canvas');if(!c||c.dataset.mpxgl)return;c.dataset.mpxgl='1';
 let restored=false;
 c.addEventListener('webglcontextlost',()=>{restored=false;logErr('webgl','context lost');setTimeout(()=>{if(restored||!c.isConnected||!c.getClientRects().length)return;toast('The 3D graphics were interrupted by the browser. If the view stays blank, reload the page — your progress is kept.','warn');},4000);},false);
 c.addEventListener('webglcontextrestored',()=>{restored=true;logErr('webgl','context restored');toast('Graphics restored.','ok');},false);}

// ---------- modal behaviour: focus trap, return focus, click outside ----------
function focusables(root){return $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',root).filter(el=>el.offsetParent!==null||el===document.activeElement);}
document.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const m=$('#modal');if(!m||m.hidden)return;const f=focusables(m);if(!f.length)return;const a=f[0],z=f[f.length-1];
 if(!m.contains(document.activeElement)){a.focus();e.preventDefault();return;}if(e.shiftKey&&document.activeElement===a){z.focus();e.preventDefault();}else if(!e.shiftKey&&document.activeElement===z){a.focus();e.preventDefault();}},true);
function watchModal(){const m=$('#modal');if(!m)return;let was=m.hidden;new MutationObserver(()=>{if(m.hidden&&!was){if(G&&!G.answered){clearInterval(G.timer);}try{if(opener&&document.body.contains(opener)&&opener.focus)opener.focus();}catch(e){}}if(!m.hidden&&was&&!opener)opener=document.activeElement;was=m.hidden;}).observe(m,{attributes:true,attributeFilter:['hidden']});
 m.addEventListener('mousedown',e=>{if(e.target===m)close();});}

// ---------- tooltips for icon-only buttons ----------
function titleIcons(root){$$('button[aria-label]:not([title])',root||document).forEach(b=>{const t=(b.textContent||'').trim();if(t.length<=3)b.title=b.getAttribute('aria-label');});}

// ---------- actions ----------
function run(a,el){const id=el&&el.dataset.id;switch(a){
 case 'go':close();if(id&&S().st[id])S().select(id);break;
 case 'plant':close();S().selectPlant(id);break;
 case 'route':{const n=routeStep(id,+el.dataset.d);if(n)S().select(n);break;}
 case 'routemap':routeModal(id);break;
 case 'mark':toggleMark(id);break;
 case 'note':noteModal(id);break;
 case 'allnotes':allNotes();break;
 case 'exportnotes':download('manufacturing-point-notes-'+today()+'.txt',Object.keys(notes).filter(k=>index().byId[k]).map(k=>summary(k)).join('\n\n----\n\n'));break;
 case 'quizst':{const qs=makeQs('mix',null,1,id);if(!qs.length){toast('This station has too little data for a question.','warn');break;}startGame('mix',{qs,single:true});break;}
 case 'more':moreMenu(id);break;
 case 'copylink':copy(stationLink(id),'Link copied. It opens this station when the page loads.');break;
 case 'copysum':copy(summary(id),'Station summary copied.');break;
 case 'csvtags':download(id+'-tags.csv',tagsCSV(id),'text/csv');break;
 case 'plantcsv':download(id+'-stations.csv',plantCSV(id),'text/csv');break;
 case 'print':printSheet(id);break;
 case 'compare':compareModal(id);break;
 case 'cmpgo':{const v=($('#mpx-cmpq')||{}).value||'';compareModal(id,v.trim().split(/\s/)[0]);break;}
 case 'marks':marksModal();break;
 case 'unmark':marks=marks.filter(x=>x!==id);LS.set('marks',marks);refreshBar();marksModal();break;
 case 'delnote':delete notes[id];LS.set('notes',notes);refreshBar();toast('Note deleted.');noteModal(id);break;
 case 'playmarks':{const ids=marks.filter(x=>index().byId[x]);if(ids.length<2){toast('Bookmark at least two stations first (press B on a station).','warn');break;}startGame('mix',{pool:ids});break;}
 case 'playplant':{const cur=S().selSt&&index().byId[S().selSt];const pid=cur?cur.pid:S().selPlant;const ids=index().st.filter(o=>o.pid===pid).map(o=>o.id);if(ids.length<2){toast('Open a station or plant first.','warn');break;}startGame('mix',{pool:ids});break;}
 case 'copyconv':copy(($('#mpx-cr')||{}).innerText||'','Conversion copied.');break;
 case 'progress':progressModal();break;case 'badges':badgesModal();break;case 'export':exportProgress();break;case 'import':importProgress();break;
 case 'resetask':modal('Reset these tools?','<p>This clears visited stations, bookmarks, notes, badges, game scores and streaks kept by these tools. It does not touch simulator saves or Quality University progress.</p><p><button class="btn bad" data-mpx="reset">Clear tool data</button> <button class="btn" data-act="mclose">Cancel</button></p>');break;
 case 'reset':resetAll();break;
 case 'games':gamesModal();break;case 'play':startGame(el.dataset.k);break;case 'ans':answer(+el.dataset.i);break;case 'nextq':nextQ();break;case 'daily':daily();break;
 case 'glossary':glossary();break;case 'convert':convertModal();break;case 'keys':keysModal();break;case 'settings':settingsModal();break;
 case 'resetset':Object.assign(SET,SET_DEF);saveSet();settingsModal();toast('Settings reset.');break;
 case 'fs':fsToggle();break;case 'diag':diagModal();break;case 'copydiag':copy(MPX._diag||'','Diagnostics copied.');break;case 'news':newsModal();break;
 case 'update':checkUpdate();break;case 'reload':location.reload();break;case 'help':close();try{S().help();}catch(e){}break;case 'session':sessionModal();break;
 case 'random':{const I=index();const o=I.st[Math.floor(Math.random()*I.st.length)];if(o){close();S().select(o.id);}break;}
 case 'unvisited':{const I=index();const cur=S().selSt&&I.byId[S().selSt];const pool=I.st.filter(o=>!visited[o.id]);if(!pool.length){toast('You have visited every station on this campus.','ok');break;}const same=cur?pool.filter(o=>o.pid===cur.pid):[];const o=(same.length?same:pool)[0];close();S().select(o.id);break;}
 case 'stdindex':indexModal('std');break;case 'hzindex':indexModal('hz');break;case 'ppeindex':indexModal('ppe');break;
 case 'ixgo':{const m=MPX._ix||{};listModal(el.dataset.k,m[el.dataset.k]||[]);break;}
 case 'search':openPal();break;
 default:break;}}
MPX.run=run;
document.addEventListener('click',e=>{const tt=e.target.closest&&e.target.closest('#toasts .toast');if(tt){tt.remove();return;}const b=e.target.closest('[data-mpx]');if(!b||b.disabled)return;e.preventDefault();run(b.dataset.mpx,b);});
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.id)return;
 if(t.id==='mpx-note')saveNote(t.dataset.id,t.value);
 else if(t.id==='mpx-nq'){const v=t.value;clearTimeout(MPX._nqT);MPX._nqT=setTimeout(()=>allNotes(v),250);}
 else if(t.id==='mpx-gq')filterRows('#mpx-gl > div',t.value);
 else if(t.id==='mpx-prq')filterRows('#mpx-prt tbody tr',t.value);
 else if(t.id==='mpx-ixq')filterRows('#mpx-ixt tbody tr',t.value);
 else if(t.id==='mpx-cv')doConv();});
document.addEventListener('change',e=>{const t=e.target;if(!t)return;if(t.dataset&&t.dataset.set){SET[t.dataset.set]=t.checked;saveSet();}else if(t.id==='mpx-timed')LS.set('timed',t.checked);else if(t.id==='mpx-cq')fillConv();else if(t.id==='mpx-cf')doConv();});

// ---------- keyboard ----------
window.addEventListener('keydown',e=>{if(pal&&!pal.hidden&&e.key==='Escape'){closePal();e.preventDefault();e.stopPropagation();}},true);
document.addEventListener('keydown',e=>{if(e.defaultPrevented||startShown())return;
 if(G&&!G.answered&&/^[1-4]$/.test(e.key)&&!typing(e)){const m=$('#modal');if(m&&!m.hidden){answer(+e.key-1);e.preventDefault();return;}}
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&(e.key==='k'||e.key==='K')){e.preventDefault();openPal();return;}
 if(typing(e)||document.pointerLockElement||e.ctrlKey||e.metaKey)return;const m=$('#modal');const modalOpen=m&&!m.hidden;
 if(e.altKey&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){if(!hist.length)return;const d=e.key==='ArrowLeft'?-1:1;const p=histPos+d;if(p>=0&&p<hist.length){histPos=p;histNav=true;S().select(hist[p]);}e.preventDefault();return;}
 if(e.altKey)return;
 if(e.key==='/'&&!modalOpen){e.preventDefault();openPal();return;}
 if(e.key==='?'){e.preventDefault();keysModal();return;}
 if(modalOpen||(pal&&!pal.hidden))return;
 const id=S()&&S().selSt;
 if(e.key==='f'||e.key==='F'){if(!S()||!S().st)return;fsToggle();e.preventDefault();}
 else if((e.key==='b'||e.key==='B')&&id&&index().byId[id]){toggleMark(id);e.preventDefault();}
 else if((e.key==='n'||e.key==='N')&&id&&index().byId[id]){noteModal(id);e.preventDefault();}
 else if(e.key==='g'||e.key==='G'){if(S()&&S().st){gamesModal();e.preventDefault();}}
 else if(e.key==='m'||e.key==='M'){if(S()&&S().st){progressModal();e.preventDefault();}}});

// ---------- buttons in the plant menu and the start screen ----------
function addNavButtons(){const nb=$('#navBtns');if(!nb||$('#mpx-navb'))return;const w=document.createElement('span');w.id='mpx-navb';w.className='mpx-navb';
 w.innerHTML=`<button class="btn sm" data-mpx="search" title="Search (/ or Ctrl+K)">🔍 Search</button><button class="btn sm" data-mpx="progress" title="My progress (M)">📈 Progress</button><button class="btn sm" data-mpx="games" title="Practice games (G)">🎯 Practice</button><button class="btn sm" data-mpx="glossary">📖 Glossary</button><button class="btn sm" data-mpx="convert">⇄ Units</button><button class="btn sm" data-mpx="settings">⚙ More settings</button><button class="btn sm" data-mpx="keys" title="Keyboard shortcuts (?)">⌨ Keys</button><button class="btn sm" data-mpx="fs" title="Fullscreen (F)">⛶ Fullscreen</button>`;nb.appendChild(w);}
function skipLink(){if($('#mpx-skip'))return;const a=document.createElement('a');a.id='mpx-skip';a.href='#panel';a.className='mpx-skip';a.textContent='Skip to the information panel';a.addEventListener('click',e=>{e.preventDefault();const p=$('#panel');if(p){p.setAttribute('tabindex','-1');p.focus();}});document.body.prepend(a);}
function ariaTabs(){const t=$('#tabs');if(!t)return;const apply=()=>{$$('button',t).forEach(b=>{if(b.getAttribute('role')!=='tab')b.setAttribute('role','tab');const on=b.classList.contains('on')||b.getAttribute('aria-current')==='true';if(b.getAttribute('aria-selected')!==String(on))b.setAttribute('aria-selected',String(on));});$$('#tabs > *').forEach(g=>{if(g.querySelector('button')&&g.getAttribute('role')!=='tablist')g.setAttribute('role','tablist');});};apply();new MutationObserver(()=>requestAnimationFrame(apply)).observe(t,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});}
function navBadges(){const g=$('#mpx-navb [data-mpx=games]'),p=$('#mpx-navb [data-mpx=progress]');if(g){const due=!LS.get('dailyDone',[]).includes(today());g.classList.toggle('mpx-dot',due);g.title='Practice games (G)'+(due?' — today’s daily challenge is open':'');}
 if(p){const n=Object.keys(LS.get('badges',{})).length;p.textContent='📈 Progress'+(n?' · 🏅'+n:'');}}
function topSearch(){const c=$('#top .ctl');if(!c||$('#mpx-topq'))return;const b=document.createElement('button');b.id='mpx-topq';b.className='icon mpx-topq';b.setAttribute('aria-label','Search (/ or Ctrl+K)');b.title='Search (/ or Ctrl+K)';b.textContent='🔍';b.dataset.mpx='search';c.prepend(b);}
function brandBuild(){const s=$('#top .brand small');if(s&&!s.dataset.mpx){s.dataset.mpx='1';s.textContent='Release '+(window.MP_RELEASE||'1.0')+' · Industrial campus simulator';s.title='Release '+(window.MP_RELEASE||'1.0')+' · build '+BUILD()+' · produced by Jack Orville Rose Jr.';}}

// ---------- wrap selection and start up ----------
let wrapped=false,started=false;
function wrap(){const s=S();if(!s||wrapped||typeof s.select!=='function')return;wrapped=true;
 const sel=s.select,selP=s.selectPlant;
 s.select=function(id){const r=sel.apply(this,arguments);try{if(s.st&&s.st[id])onStation(id);refreshBar();}catch(e){logErr('mpx',e.message);}return r;};
 s.selectPlant=function(pid){const r=selP.apply(this,arguments);try{onPlant(pid);refreshBar();}catch(e){logErr('mpx',e.message);}return r;};
 const help=s.help;if(typeof help==='function')s.help=function(){const r=help.apply(this,arguments);try{const b=$('#mBody');if(b&&!$('.mpx-help',b)){const d=document.createElement('div');d.className='help mpx-help';d.innerHTML=`<h4>Tools in Release ${esc(window.MP_RELEASE||'1.0')}</h4><ul class="list"><li><b>Search</b>: press / or Ctrl+K to find any station, plant, standard, hazard, glossary term or action.</li><li><b>Station tool bar</b>: on the Station tab — previous and next on the route, the route map, bookmark (B), notes (N), a quick question, copy, print and compare.</li><li><b>Progress and badges</b> (M), <b>practice games</b> (G) and a <b>daily challenge</b>.</li><li><b>Glossary</b>, <b>unit converter</b>, <b>standards, hazards and PPE indexes</b>, <b>diagnostics</b> and <b>more settings</b> are in the search under “>”.</li><li>Press <kbd>?</kbd> for every shortcut.</li></ul><p><button class="btn" data-mpx="news">What's new</button> <button class="btn" data-mpx="keys">Keyboard shortcuts</button></p>`;b.appendChild(d);}}catch(e){}return r;};}
function boot(){wrap();applySettings();addNavButtons();skipLink();watchModal();titleIcons();
 const ready=()=>!!(S()&&S().st&&Object.keys(S().st).length&&$('#loader')&&$('#loader').classList.contains('done'));
 const t=setInterval(()=>{if(!ready())return;clearInterval(t);if(started)return;started=true;wrap();brandBuild();watchPanel();watchGL();titleIcons();index();ariaTabs();topSearch();navBadges();setInterval(navBadges,15000);
  const afterStart=()=>{if(startShown()){setTimeout(afterStart,500);return;}IDX=null;index();goHash();};afterStart();visitDay();checkBadges();requestAnimationFrame(fpsLoop);
  if(LS.get('seenNews','')!==BUILD()&&LS.get('everStarted',false))setTimeout(()=>{const m=$('#modal');if(m&&m.hidden&&!startShown())toast('New in '+BUILD()+': search with /, progress, practice games and more. Press ? for shortcuts.');LS.set('seenNews',BUILD());},4000);
  LS.set('everStarted',true);},500);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
MPX._test={search,makeQs,stats,routeStep,summary,tagsCSV,plantCSV,BADGES,GLOSS,UNITS,explored,hist:()=>hist,ERR};
})();
