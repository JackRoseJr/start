// Produced by Jack Orville Rose Jr.
// Manufacturing Point — QUALITY UNIVERSITY
// 103 narrated courses (qu-data-1/2/3.js). Each lesson is taught at a real place on campus: the floor guide walks (or rides the
// golf cart) to the station, the narrator reads the lesson, key points and "look for" cues are shown, then the guide moves on.
// Every course ends with a 10-question assessment (8 written questions + 2 on where each topic lives on campus), 80 % to pass,
// a downloadable certificate, and a training record you can export.
(function(){'use strict';
const S=window.SIM,D=window.SIMDATA;if(!S||!D)return;
const C=(window.QUC||[]).slice();if(!C.length)return;
const $=q=>document.querySelector(q);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const toast=(m,k)=>S.toast&&S.toast(m,k);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const TRACKS=[['p1','Valve Plant P1 — Quality & Safety','⭐'],['p2','Flange Plant P2 — Quality & Safety','⭐'],['p3','Fitting Plant P3 — Quality & Safety','⭐'],['p4','Meters Plant P4 — Quality & Safety','⭐'],['p5','HDPE Plant P5 — Quality & Safety','⭐'],['p6','Pipe Fabrication P6 — Quality & Safety','⭐'],['p7','Universal Plant P7 — Quality & Safety','⭐'],['p8','Fastener Plant P8 — Quality & Safety','⭐'],['p9','Pipe Coating Plant P9 — Quality & Safety','⭐'],['p10','Utility Plant P10 — Quality & Safety','⭐'],['p11','3D Printing Plant P11 — Quality & Safety','⭐'],['p12','Pipe Modification Plant P12 — Quality & Safety','⭐'],['p13','Ball Bearing Plant P13 — Quality & Safety','⭐'],['p14','Meter Testing Plant P14 — Quality & Safety','⭐'],['hq','Corporate HQ — Quality & Safety','⭐'],['so','Sales Office — Quality & Safety','⭐'],['found','Foundations','🏛'],['iso','ISO 9001:2026 clause by clause','📘'],['deep','Auditor deep-dives','🔎'],['audit','Internal auditing & registration','📋'],['docs','Documents & standards','🗂'],['insp','Inspection & measurement','📏'],['nc','Nonconformance & improvement','🛠'],['sup','Suppliers','🤝']];
const TRN=Object.fromEntries(TRACKS.map(t=>[t[0],t]));
const PASS=0.8;

// ---------- where each lesson is taught ----------
const plantBy=k=>D.PLANTS.find(p=>p.id===k)||D.PLANTS.find(p=>p.code===k);
function resolve(at){if(!at)return null;if(S.st&&S.st[at])return at;const p=plantBy(at);return p&&p.stations&&p.stations[0]?p.stations[0].id:null;}
const plantOfSt=id=>S.st[id]?S.st[id].plant:null;
function sites(){const s=new Set();C.forEach(c=>c.s.forEach(l=>{const r=resolve(l[1]);if(r&&plantOfSt(r))s.add(plantOfSt(r));}));return s;}
function onCampus(stId){if(!stId)return false;const pid=plantOfSt(stId);const K=window.KPC;if(K&&K.sel&&(K.mode==='campus'||K.mode==='llp'||K.mode==='campaign')&&!K.sel.has(pid))return false;return true;}
function placeName(stId){const s=S.st[stId];if(!s)return '';const p=S.plants[s.plant]&&S.plants[s.plant].def;return (p?p.code+' '+(p.short||p.name)+' — ':'')+s.def.n;}

// ---------- 'meanwhile' cut-aways: working lines elsewhere on campus that show what the lesson is about ----------
const BROLL=[[/valve|nameplate|gate|globe|ball valve|trim/,['V1','V5','V6','V4']],[/flange|gasket|bolt.?hole|forg/,['F3','F4','F6','F8']],[/pipe|stencil|bevel|wall thickness|mill|weld seam/,['PM3','PM4','PM6','PY1','PY2']],
 [/receiv|dock|bill of lading|unload|truck|inbound|goods-in/,['R1','D1','W21','R2']],[/warehouse|stock|put.?away|pick|bin|fifo|inventory|segregat/,['W22','W24','D2','D3']],
 [/calibrat|gauge|measur|micrometer|caliper|metrolog|tool/,['Q4','M5','I6','L2']],[/weld|special process/,['S4','PM4','S3']],[/hydro|pressure|leak|test report|functional/,['V6','PM7','S7','M4']],
 [/inspect|nde|ultrason|radiograph|first.?article|cmm|pmi/,['I3','I5','PM8','I6','F8']],[/supplier|purchas|external provider|scar|8d|aml|manufacturer/,['R1','A1','R2','X5']],
 [/customer|ship|deliver|complaint|return|rma|on.?time/,['D6','D3','D4','D9']],[/audit|evidence|sampl|trail/,['I6','V6','D9','S4']],[/document|record|revision|procedure|form|work instruction/,['V8','F8','V4','PM8']],
 [/design|engineer|verification|validation/,['E3','E6','A5','A8']],[/nonconform|ncr|hold|quarantine|disposition|concession/,['I8','D9','I1']],
 [/improve|pdca|kpi|objective|data|analys|trend|pareto/,['Q5','PM3','PM4','V5']],[/3d print|additive|opportunit|innovation/,['P11','PM3']],
 [/leader|policy|culture|ethic|management|strategy|context|interested part|scope|risk/,['V1','F3','PM4','D2','S4']]];
const BDEF=['V1','F3','PM4','S4','D2','PY1','W24','V6'];
function brollFor(l,here){const t=(l.t+' '+l.say).toLowerCase();const out=[];BROLL.forEach(([re,ids])=>{if(re.test(t))ids.forEach(x=>{const r=resolve(x);if(r&&!out.includes(r))out.push(r);});});
 BDEF.forEach(x=>{if(out.length<5){const r=resolve(x);if(r&&!out.includes(r))out.push(r);}});const ok=out.filter(x=>x!==here&&onCampus(x)&&S.st[x]);const other=ok.filter(x=>plantOfSt(x)!==plantOfSt(here));return (other.length>=2?other:ok).slice(0,5);}

// ---------- progress ----------
let prog=LS.get('qu.prog',{});const saveProg=()=>LS.set('qu.prog',prog);
const st=id=>prog[id]||{};
const doneCount=()=>C.filter(c=>st(c.id).passed).length;

// ---------- CSS ----------
const css=document.createElement('style');css.textContent=`
#qu-ov{position:fixed;inset:0;z-index:9000;background:#070b10e8;backdrop-filter:blur(6px);display:flex;align-items:stretch;justify-content:center;color:#e7ecef;font:15px/1.45 Barlow,system-ui,sans-serif}
#qu-ov[hidden]{display:none}
#qu-ov .box{width:min(1180px,100%);display:flex;flex-direction:column;margin:auto;max-height:100%;background:#0e141a;border:1px solid #26303a;border-radius:14px;overflow:hidden;box-shadow:0 20px 60px #000a}
#qu-ov header{display:flex;gap:12px;align-items:center;padding:14px 18px;border-bottom:1px solid #26303a;background:linear-gradient(90deg,#14202c,#0e141a)}
#qu-ov header h2{margin:0;font:700 26px 'Barlow Condensed',Barlow,sans-serif;color:#ffcf1f;letter-spacing:.02em}
#qu-ov header small{color:#8e9aa3}#qu-ov header .sp{flex:1}
#qu-ov .qbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:10px 18px;border-bottom:1px solid #1c252e}
#qu-ov input[type=search],#qu-ov input[type=text]{background:#0b1014;color:#e7ecef;border:1px solid #2b3744;border-radius:8px;padding:8px 10px;font:inherit;min-width:0}
#qu-ov button{font:600 14px Barlow,sans-serif;cursor:pointer;border:1px solid #2b3744;background:#151d25;color:#e7ecef;border-radius:8px;padding:8px 12px;min-height:38px;touch-action:manipulation}
#qu-ov button:hover,#qu-ov button:focus-visible{border-color:#ffcf1f;outline:none}
#qu-ov button.pri{background:#ffcf1f;color:#12161a;border-color:#ffcf1f}
#qu-ov button.on{border-color:#ffcf1f;color:#ffcf1f}
#qu-ov header,#qu-ov .qbar{flex:none}
#qu-ov .body{min-height:0;overflow:auto;padding:12px 18px 18px;flex:1;overscroll-behavior:contain}
#qu-ov h3.tr{margin:16px 0 8px;font:700 18px 'Barlow Condensed',Barlow,sans-serif;color:#9fd3ff;letter-spacing:.03em}
#qu-ov .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px}
#qu-ov .card{background:#121a22;border:1px solid #26303a;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:6px}
#qu-ov .card b{font-size:16px;line-height:1.25}#qu-ov .card .meta{color:#8e9aa3;font-size:13px}
#qu-ov .card .row{display:flex;gap:6px;margin-top:auto;flex-wrap:wrap}
#qu-ov .badge{display:inline-block;font-size:12px;font-weight:700;padding:2px 8px;border-radius:20px;background:#1d2833;color:#9fb0bd}
#qu-ov .badge.ok{background:#12351f;color:#5ee08a}#qu-ov .badge.go{background:#3a3112;color:#ffcf1f}
#qu-ov .sum{display:flex;gap:14px;flex-wrap:wrap;color:#b7c2ca;font-size:14px}
#qu-ov .q{background:#121a22;border:1px solid #26303a;border-radius:10px;padding:12px 14px;margin:10px 0}
#qu-ov .q h4{margin:0 0 8px;font-size:16px}#qu-ov .q .opts{display:grid;gap:6px}
#qu-ov .q button.opt{text-align:left;font-weight:500}
#qu-ov .q button.opt.sel{border-color:#ffcf1f;background:#2a2410}
#qu-ov .q button.opt.right{border-color:#2fbf71;background:#10301d}#qu-ov .q button.opt.wrong{border-color:#ef4136;background:#3a1412}
#qu-ov .q .why{color:#9fb0bd;font-size:14px;margin-top:6px}
#qu-ov .res{font:700 34px 'Barlow Condensed',Barlow,sans-serif}
#qu-ov canvas{max-width:100%;border-radius:8px;border:1px solid #26303a}
#qu-pl{position:fixed;left:50%;bottom:52px;transform:translateX(-50%);z-index:95;width:min(820px,96vw);background:#0e141af5;border:1px solid #26303a;border-top:3px solid #ffcf1f;border-radius:12px;color:#e7ecef;font:15px/1.45 Barlow,sans-serif;box-shadow:0 10px 30px #000b;padding:10px 14px 10px}
#qu-pl[hidden]{display:none}
#qu-pl .hd{display:flex;gap:8px;align-items:center;font-size:13px;color:#ffcf1f;font-weight:700;letter-spacing:.04em}
#qu-pl .hd span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#qu-pl .pb{height:4px;background:#1d2833;border-radius:3px;margin:6px 0;overflow:hidden}#qu-pl .pb i{display:block;height:100%;background:#ffcf1f;width:0;transition:width .3s}
#qu-pl h3{margin:2px 0;font:700 21px 'Barlow Condensed',Barlow,sans-serif}
#qu-pl .loc{color:#9fd3ff;font-size:13px}#qu-pl .loc em{color:#8e9aa3;font-style:normal}
#qu-pl .say{margin:6px 0;max-height:118px;overflow:auto;color:#d6dde2}
#qu-pl .pts{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0}#qu-pl .pts span{background:#17222c;border:1px solid #26303a;border-radius:20px;padding:2px 10px;font-size:13px}
#qu-pl .look{font-size:13px;color:#b7c2ca}#qu-pl .mw{font-size:12px;color:#ffcf1f;margin-top:2px}
#qu-pl .ctl{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;align-items:center}
#qu-pl button,#qu-pl select{font:600 14px Barlow,sans-serif;cursor:pointer;border:1px solid #2b3744;background:#151d25;color:#e7ecef;border-radius:8px;padding:6px 11px;min-height:36px;touch-action:manipulation}
#qu-pl button:hover,#qu-pl button:focus-visible,#qu-pl select:focus-visible{border-color:#ffcf1f;outline:none}
#qu-pl button.pri{background:#ffcf1f;color:#12161a;border-color:#ffcf1f}
#qu-pl.min .say,#qu-pl.min .pts,#qu-pl.min .look{display:none}
body.qu-on #kp-guide{display:none!important}
@media (max-width:700px){#qu-ov .qbar[role=tablist]{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}#qu-ov .qbar[role=tablist] button{flex:none}#qu-ov .qbar label{width:100%}#qu-ov header small{display:none}#qu-pl{bottom:4px;padding:8px 10px;font-size:14px}#qu-pl .say{max-height:72px}#qu-pl h3{font-size:18px}#qu-ov .box{border-radius:0}#qu-ov header h2{font-size:21px}}
`;document.head.appendChild(css);

// ---------- overlay (catalog, assessment, certificate) ----------
const ov=document.createElement('div');ov.id='qu-ov';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Quality University');document.body.appendChild(ov);
const UI={view:'cat',q:'',track:'all',quiz:null,cid:null};
let wasPaused=null;
function openOv(){if(ov.hidden){ov.hidden=false;if(S.speed!==undefined&&!QU.cur){wasPaused=S.paused;}}}
function closeOv(){ov.hidden=true;UI.quiz=null;}
function lessonsOf(c){return c.s.length;}
function card(c){const p=st(c.id);const tr=TRN[c.tr]||['','',''];const badge=p.passed?`<span class="badge ok">✓ Passed ${Math.round(p.best*100)}%</span>`:p.les?`<span class="badge go">${p.best!=null?'Last '+Math.round(p.best*100)+'% · ':''}${p.les}/${lessonsOf(c)} lessons</span>`:`<span class="badge">New</span>`;
 return `<div class="card"><div>${badge}</div><b>${esc(c.t)}</b><div class="meta">${tr[2]} ${esc(tr[1])} · ${lessonsOf(c)} lessons · ~${c.mins||12} min · 10-question assessment</div><div class="row"><button class="pri" data-qu="start" data-v="${c.id}">▶ ${p.les&&!p.passed?'Continue':'Start course'}</button><button data-qu="quiz" data-v="${c.id}">📝 Assessment</button></div></div>`;}
/* general courses first, then the ones about a single site */
const TRKS=TRACKS.slice().sort((a,b)=>/ — Quality & Safety$/.test(a[1])-/ — Quality & Safety$/.test(b[1]));
/* one clear way back in: the course that was started, or a good first one */
function quNext(){const go=C.find(c=>st(c.id).les&&!st(c.id).passed),n=doneCount(),c=go||C.find(c=>!/ — Quality & Safety$/.test((TRN[c.tr]||[])[1]||'')&&!st(c.id).passed)||C.find(c=>!st(c.id).passed);const bar=`<div class="qu-bar"><i style="width:${n/C.length*100}%"></i></div>`;if(!c)return bar;const p=st(c.id);
 return bar+`<div class="qu-nx"><div><small>${go?'Pick up where you left off':n?'Next course':'A good place to start'}</small><b>${esc(c.t)}</b><span>${go?`${p.les} of ${lessonsOf(c)} lessons done`:`${lessonsOf(c)} lessons, about ${c.mins||12} minutes`}</span></div><button class="pri" data-qu="start" data-v="${c.id}">▶ ${go?'Continue':'Start'}</button></div>`;}
function drawCat(){const f=UI.q.trim().toLowerCase();const name=LS.get('qu.name','');const n=doneCount();
 let body='';TRKS.forEach(([k,nm,ic])=>{if(UI.track!=='all'&&UI.track!==k)return;const cs=C.filter(c=>c.tr===k&&(!f||(c.t+' '+c.goal+' '+c.s.map(s=>s[0]).join(' ')).toLowerCase().includes(f)));if(!cs.length)return;body+=`<h3 class="tr">${ic} ${esc(nm)} <small style="color:#8e9aa3;font:500 13px Barlow">${cs.length} course${cs.length>1?'s':''}</small></h3><div class="grid">${cs.map(card).join('')}</div>`;});
 if(!body)body='<p style="color:#8e9aa3;padding:20px 0">No course matches that search.</p>';
 ov.innerHTML=`<div class="box"><header><div><h2>🎓 QUALITY UNIVERSITY</h2><small>${C.length} narrated courses · ${C.reduce((a,c)=>a+c.s.length,0)} lessons, each taught at a real place on campus</small></div><div class="sp"></div><button data-qu="close" aria-label="Close Quality University">✕ Close</button></header>
 <div class="qbar"><div class="sum"><span><b>${n}</b> of ${C.length} passed</span></div><input type="search" id="qu-q" placeholder="Search courses — e.g. flange, audit, clause 8" value="${esc(UI.q)}" aria-label="Search courses" style="flex:1;min-width:180px">
 <label style="display:flex;gap:6px;align-items:center;color:#8e9aa3;font-size:13px">Name on certificates <input type="text" id="qu-name" value="${esc(name)}" placeholder="Your name" style="width:160px"></label><button data-qu="csv" title="Download your training record as a CSV file">⬇ Training record</button></div>
 ${quNext()}<div class="qbar qu-tr" role="tablist">${(()=>{const sh=nm=>nm.replace(/ — Quality & Safety$/,''),isP=t=>/ — Quality & Safety$/.test(t[1]),b=([k,nm,ic])=>`<button class="${UI.track===k?'on':''}" data-qu="track" data-v="${k}" role="tab" aria-selected="${UI.track===k}">${ic} ${esc(nm)}</button>`,P=TRACKS.filter(isP),pk=P.find(t=>t[0]===UI.track);return b(['all','All courses','📚'])+TRACKS.filter(t=>!isP(t)).map(b).join('')+`<select id="qu-pl-sel" class="${pk?'on':''}" aria-label="Courses for one site"><option value="">Courses for one site</option>${P.map(t=>`<option value="${t[0]}" ${pk===t?'selected':''}>${esc(sh(t[1]))}</option>`).join('')}</select>`;})()}</div>
 <div class="body" id="qu-body">${body}</div></div>`;
 const ps=$('#qu-pl-sel');if(ps)ps.onchange=()=>{UI.track=ps.value||'all';drawCat();};const qi=$('#qu-q');qi.oninput=()=>{UI.q=qi.value;const pos=qi.selectionStart;drawCatBody();};const nm=$('#qu-name');nm.onchange=()=>LS.set('qu.name',nm.value.trim());}
function drawCatBody(){const f=UI.q.trim().toLowerCase();let body='';TRKS.forEach(([k,nm,ic])=>{if(UI.track!=='all'&&UI.track!==k)return;const cs=C.filter(c=>c.tr===k&&(!f||(c.t+' '+c.goal+' '+c.s.map(s=>s[0]).join(' ')).toLowerCase().includes(f)));if(!cs.length)return;body+=`<h3 class="tr">${ic} ${esc(nm)} <small style="color:#8e9aa3;font:500 13px Barlow">${cs.length} course${cs.length>1?'s':''}</small></h3><div class="grid">${cs.map(card).join('')}</div>`;});$('#qu-body').innerHTML=body||'<p style="color:#8e9aa3;padding:20px 0">No course matches that search.</p>';}

// ---------- assessment ----------
function locQs(c){const ls=c.s.map(l=>({t:l[0],st:resolve(l[1])})).filter(l=>l.st);const seen=new Set();const pick=shuffle(ls).filter(l=>{if(seen.has(l.st))return false;seen.add(l.st);return true;}).slice(0,2);
 const pool=[...new Set(C.flatMap(x=>x.s.map(l=>resolve(l[1]))).filter(Boolean))];
 return pick.map(l=>{const right=placeName(l.st);const wrong=shuffle(pool.filter(x=>x!==l.st&&placeName(x)!==right)).slice(0,3).map(placeName);return [`Where on campus was the lesson “${l.t}” taught?`,right,...wrong,`It was taught at ${right}.`];});}
function startQuiz(id){const c=C.find(x=>x.id===id);if(!c)return;const qs=c.q.concat(locQs(c)).slice(0,10).map(q=>{const opts=shuffle(q.slice(1,5));return {q:q[0],opts,a:opts.indexOf(q[1]),why:q[5]};});UI.quiz={c,qs,ans:[],done:false};UI.view='quiz';openOv();drawQuiz();}
function drawQuiz(){const z=UI.quiz,c=z.c;const n=z.qs.length;const answered=z.ans.filter(x=>x!=null).length;
 let res='';if(z.done){const sc=z.qs.filter((q,i)=>z.ans[i]===q.a).length;const pc=sc/n;const pass=pc>=PASS-1e-9;res=`<div class="q" style="border-color:${pass?'#2fbf71':'#ef4136'}"><div class="res" style="color:${pass?'#5ee08a':'#ff7b6b'}">${sc} / ${n} — ${Math.round(pc*100)}% · ${pass?'PASSED':'Not yet'}</div><p>${pass?'Well done. Your certificate is ready.':'You need 80 % to pass. The right answers and explanations are shown below — review the lessons, then try again.'}</p><div style="display:flex;gap:8px;flex-wrap:wrap">${pass?`<button class="pri" data-qu="cert" data-v="${c.id}">🏅 View certificate</button>`:`<button class="pri" data-qu="start" data-v="${c.id}">▶ Review the lessons</button><button data-qu="quiz" data-v="${c.id}">↺ Retake</button>`}<button data-qu="cat">📚 Back to catalog</button></div></div>`;}
 ov.innerHTML=`<div class="box"><header><div><h2>📝 ASSESSMENT</h2><small>${esc(c.t)} · ${n} questions · 80 % to pass</small></div><div class="sp"></div><button data-qu="cat">📚 Catalog</button><button data-qu="close" aria-label="Close">✕</button></header><div class="body" id="qu-body">${res}
 ${z.qs.map((q,i)=>`<div class="q"><h4>${i+1}. ${esc(q.q)}</h4><div class="opts">${q.opts.map((o,j)=>{let cl='opt';if(z.done){if(j===q.a)cl+=' right';else if(z.ans[i]===j)cl+=' wrong';}else if(z.ans[i]===j)cl+=' sel';return `<button class="${cl}" data-qu="ans" data-v="${i}:${j}" ${z.done?'disabled':''} aria-pressed="${z.ans[i]===j}">${String.fromCharCode(65+j)}. ${esc(o)}</button>`;}).join('')}</div>${z.done?`<div class="why">${z.ans[i]===q.a?'✓':'✗'} ${esc(q.why)}</div>`:''}</div>`).join('')}
 ${z.done?'':`<div style="display:flex;gap:8px;align-items:center;position:sticky;bottom:0;background:#0e141a;padding:10px 0"><button class="pri" data-qu="submit" ${answered<n?'disabled':''}>Submit answers</button><span style="color:#8e9aa3">${answered} of ${n} answered</span></div>`}</div></div>`;}
function submitQuiz(){const z=UI.quiz;z.done=true;const sc=z.qs.filter((q,i)=>z.ans[i]===q.a).length/z.qs.length;const p=prog[z.c.id]||(prog[z.c.id]={});p.best=Math.max(p.best||0,sc);p.last=sc;p.tries=(p.tries||0)+1;if(sc>=PASS-1e-9){p.passed=true;p.date=new Date().toISOString().slice(0,10);}saveProg();drawQuiz();const b=$('#qu-body');if(b)b.scrollTop=0;
 if(window.KPN&&KPN.on)KPN.say(sc>=PASS-1e-9?`Passed, with ${Math.round(sc*100)} percent. Well done.`:`${Math.round(sc*100)} percent. You need eighty percent to pass. Review the explanations and try again.`,true);}

// ---------- certificate ----------
function certCanvas(c){const p=st(c.id);const name=LS.get('qu.name','')||'Manufacturing Point trainee';const cv=document.createElement('canvas');cv.width=1600;cv.height=1130;const g=cv.getContext('2d');
 g.fillStyle='#fbf8ef';g.fillRect(0,0,1600,1130);g.strokeStyle='#14202c';g.lineWidth=18;g.strokeRect(30,30,1540,1070);g.strokeStyle='#d9a400';g.lineWidth=4;g.strokeRect(62,62,1476,1006);
 g.fillStyle='#14202c';g.textAlign='center';g.font='700 34px Barlow, sans-serif';g.fillText('MANUFACTURING POINT INDUSTRIES · QUALITY UNIVERSITY',800,160);
 g.font='700 86px "Barlow Condensed", Barlow, serif';g.fillStyle='#b8860b';g.fillText('Certificate of Completion',800,280);
 g.fillStyle='#333';g.font='400 34px Barlow, sans-serif';g.fillText('This certifies that',800,370);
 g.fillStyle='#14202c';g.font='700 72px Barlow, sans-serif';g.fillText(name,800,465);g.fillRect(400,490,800,3);
 g.fillStyle='#333';g.font='400 34px Barlow, sans-serif';g.fillText('has successfully completed the course',800,570);
 g.fillStyle='#14202c';g.font='700 50px Barlow, sans-serif';const words=c.t.split(' ');let line='',y=650;words.forEach(w=>{const t=line?line+' '+w:w;if(g.measureText(t).width>1300){g.fillText(line,800,y);y+=60;line=w;}else line=t;});g.fillText(line,800,y);
 g.font='400 30px Barlow, sans-serif';g.fillStyle='#333';g.fillText(`${c.s.length} lessons taught on campus · assessment score ${Math.round((p.best||0)*100)} % (pass mark 80 %)`,800,y+80);
 g.fillText('Date: '+(p.date||new Date().toISOString().slice(0,10)),800,y+130);g.font='italic 22px Barlow, sans-serif';g.fillStyle='#666';g.fillText('Awareness training in a simulation. Not an OSHA, ISO or third-party certification.',800,y+175);
 g.font='italic 22px Barlow, sans-serif';g.fillStyle='#666';g.fillText('Source script: '+c.src,800,1010);
 g.beginPath();g.arc(1360,880,90,0,Math.PI*2);g.fillStyle='#d9a400';g.fill();g.fillStyle='#fbf8ef';g.font='700 34px Barlow';g.fillText('QU',1360,872);g.font='700 22px Barlow';g.fillText('PASSED',1360,905);
 return cv;}
function drawCert(id){const c=C.find(x=>x.id===id);if(!c)return;UI.view='cert';openOv();ov.innerHTML=`<div class="box"><header><div><h2>🏅 CERTIFICATE</h2><small>${esc(c.t)}</small></div><div class="sp"></div><button data-qu="cat">📚 Catalog</button><button data-qu="close" aria-label="Close">✕</button></header><div class="body" id="qu-body"><p style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><label>Name on certificate <input type="text" id="qu-cname" value="${esc(LS.get('qu.name',''))}" placeholder="Your name"></label><button data-qu="certpng" data-v="${c.id}" class="pri">⬇ Download PNG</button><button data-qu="csv">⬇ Training record (CSV)</button></p><div id="qu-cv"></div><p style="color:#8e9aa3">Download the certificate and send it, with your training record, to Quality for your training file.</p></div></div>`;
 const put=()=>{const h=$('#qu-cv');h.innerHTML='';h.appendChild(certCanvas(c));};put();const ni=$('#qu-cname');ni.oninput=()=>{LS.set('qu.name',ni.value.trim());put();};}
function download(name,url){const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();}
function csv(){const name=LS.get('qu.name','');const rows=[['Name','Course ID','Course','Track','Source script','Lessons completed','Best score %','Passed','Date passed']].concat(C.map(c=>{const p=st(c.id);return [name,c.id,c.t,(TRN[c.tr]||[])[1]||'',c.src,(p.les||0)+'/'+c.s.length,p.best!=null?Math.round(p.best*100):'',p.passed?'Yes':'No',p.date||''];}));
 const t=rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\r\n');download('Quality University training record.csv',URL.createObjectURL(new Blob([t],{type:'text/csv'})));}

// ---------- overlay events (one delegated handler: no listeners lost on re-render) ----------
ov.addEventListener('click',e=>{const b=e.target.closest('[data-qu]');if(!b){if(e.target===ov)closeOv();return;}const k=b.dataset.qu,v=b.dataset.v;e.preventDefault();
 if(k==='close')closeOv();else if(k==='cat'){UI.view='cat';drawCat();}else if(k==='track'){UI.track=v;drawCat();}
 else if(k==='start'){closeOv();QU.start(v);}else if(k==='quiz')startQuiz(v);
 else if(k==='ans'){const [i,j]=v.split(':').map(Number);UI.quiz.ans[i]=j;const q=b.closest('.q');q.querySelectorAll('button.opt').forEach((x,xi)=>{x.classList.toggle('sel',xi===j);x.setAttribute('aria-pressed',xi===j);});const n=UI.quiz.qs.length,a=UI.quiz.ans.filter(x=>x!=null).length;const sb=ov.querySelector('[data-qu="submit"]');if(sb){sb.disabled=a<n;sb.nextElementSibling.textContent=a+' of '+n+' answered';}}
 else if(k==='submit')submitQuiz();else if(k==='cert')drawCert(v);
 else if(k==='certpng'){const c=C.find(x=>x.id===v);download('Certificate - '+c.t.replace(/[^\w\s.-]/g,'')+'.png',certCanvas(c).toDataURL('image/png'));}
 else if(k==='csv')csv();});
document.addEventListener('keydown',e=>{if(ov.hidden||e.key!=='Escape')return;e.stopPropagation();e.stopImmediatePropagation();e.preventDefault();closeOv();},true);

// ---------- course player ----------
const pl=document.createElement('div');pl.id='qu-pl';pl.hidden=true;pl.setAttribute('role','region');pl.setAttribute('aria-label','Quality University course player');document.body.appendChild(pl);
const QU=window.QU={courses:C,sites,cur:null,ovOpen:()=>!ov.hidden,open(view){UI.view='cat';openOv();drawCat();},start,stop,isOn:()=>!!QU.cur};
function words(t){return String(t).split(/\s+/).length;}
function lessonsFor(c){const L=[];const home=resolve('X7');const first=home||resolve(c.s[0][1]);
 L.push({t:'Welcome',at:first,say:`Welcome to ${c.t}. In this course you will learn ${c.goal}. There are ${c.s.length} lessons, and each one is taught at a real place on campus — follow the guide, listen, and watch the work. At the end there is a ten-question assessment; you need eighty percent to pass.`,pts:[c.s.length+' lessons','~'+(c.mins||12)+' minutes','80 % to pass'],look:'Corporate Quality — Quality University. Your guide drives you to each lesson by golf cart.'});
 c.s.forEach(l=>L.push({t:l[0],at:resolve(l[1]),say:l[2],pts:l[3]||[],look:l[4]||''}));
 L.push({t:'Course summary',at:home||L[L.length-1].at,say:`That completes the lessons for ${c.t}. Remember the key points: ${c.s.map(l=>l[0]).join('; ')}. When you are ready, take the assessment. Answer all ten questions, then submit. You can review the lessons and retake it as often as you need.`,pts:['Assessment next','10 questions','80 % to pass'],look:''});
 return L;}
function narrOn(){return !!(window.KPN&&KPN.on&&KPN.canSpeak&&KPN.canSpeak());}
function start(id,from){const c=C.find(x=>x.id===id);if(!c){toast('Course not found','warn');return;}
 if(!S.view||!S.guideStart){LS.set('qu.pending',{id,from:from||0});toast('The campus is still loading — the course will start as soon as it is ready');return;}
 {const K=window.KPC;const need=c.s.map(l=>resolve(l[1])).filter(x=>x&&!onCampus(x)).length;if(need&&K&&K.mode!=='god'&&K.name!=='Quality University campus'){LS.set('kp.campus','qu');toast('Opening the Quality University campus so every lesson has its place…');setTimeout(()=>{location.href=location.pathname+'?campus=qu&qu='+encodeURIComponent(id)+'&qf='+(from||0);},700);return;}}
 stop(true);const L=lessonsFor(c);const pref=LS.get('qu.prefs',{speed:1,travel:'ride',narr:true});
 const missing=L.filter(l=>l.at&&!onCampus(l.at)).length;
 QU.cur={c,L,i:Math.max(0,Math.min(L.length-1,from!=null?from:Math.min((st(c.id).les||0),L.length-1))),t:0,arr:false,arrT:0,play:true,speed:pref.speed||1,travel:pref.travel||'ride',shuttle0:S.kpShuttle,ended:false};
 document.body.classList.add('qu-on');
 if(pref.narr!==false&&window.KPN&&!KPN.on&&KPN.canSpeak&&KPN.canSpeak()){try{KPN.toggle();}catch(e){}}
 const list=L.map(l=>l.at&&onCampus(l.at)?l.at:null);QU.cur.list=list;const present=list.filter(Boolean);
 if(present.length){try{S.camForce&&S.camForce('chase');S.kpShuttle=QU.cur.travel==='ride';S.guideStart(0,present,'guide');S.guideHold&&S.guideHold(true);}catch(e){console.warn('QU guide',e);}}
 QU.cur.gi=L.map((l,i)=>list[i]?list.slice(0,i+1).filter(Boolean).length-1:-1);
 drawPlayer();go(QU.cur.i,true);
 if(missing){const n=new Set(L.filter(l=>l.at&&!onCampus(l.at)).map(l=>plantOfSt(l.at))).size;setTimeout(()=>toast(`${n} site${n>1?'s':''} in this course ${n>1?'are':'is'} not on this campus — those lessons are narrated without the walk. Open the Quality University campus from the start screen to visit every site.`,'warn'),900);}}
function stop(silent){const q=QU.cur;if(!q)return;QU.cur=null;try{S.guideCine&&S.guideCine(null);S.camForce&&S.camForce(null);S.kpCineInfo&&S.kpCineInfo(null);}catch(e){}try{window.KPN&&KPN.stop();}catch(e){}try{S.guideStop&&S.guideStop();}catch(e){}S.kpShuttle=q.shuttle0;document.body.classList.remove('qu-on');pl.hidden=true;if(QU._panelHid){document.body.classList.remove('panelOff');QU._panelHid=false;}if(!silent)toast('Course closed — your place is saved');}
function go(i,first){const q=QU.cur;if(!q)return;q.i=Math.max(0,Math.min(q.L.length-1,i));q.t=0;q.arrT=0;q.ended=false;const l=q.L[q.i];
 const p=prog[q.c.id]||(prog[q.c.id]={});p.les=Math.max(p.les||0,Math.min(q.c.s.length,q.i));saveProg();
 const gi=q.gi[q.i];q.arr=gi<0;if(gi>=0){try{if(S.guideIdx&&S.guideIdx()===gi&&first){q.arr=false;}S.guideGo(gi);}catch(e){q.arr=true;}}
 q.est=words(l.say)/(2.55*q.speed)+1.2;q.said=false;
 try{const prevPl=q.prevAt?plantOfSt(q.prevAt):null;const here=l.at&&onCampus(l.at)?l.at:null;q.prevAt=here;q.broll=here?brollFor(l,here):[];if(S.guideCine)S.guideCine(here?{newSite:plantOfSt(here)!==prevPl,broll:q.broll,seed:Math.random()*6}:null);
  [here].concat(q.broll).forEach(x=>{const pid=x&&plantOfSt(x);if(pid&&S.plants[pid]&&!S.plants[pid].running&&S.lineStart){const l1=S.log1;S.log1=()=>{};try{S.lineStart(pid);}catch(e){}S.log1=l1;}});}catch(e){console.warn('QU cine',e);}
 drawPlayer();}
function say(){const q=QU.cur;if(!q||q.said)return;q.said=true;const l=q.L[q.i];if(narrOn()){try{KPN.setRate&&KPN.setRate(q.speed*q.speed);KPN.say(l.t+'. '+l.say,true);}catch(e){}}q.saidAt=performance.now();}
// hook the floor-guide panel: track arrival, keep the guide's own panel hidden while a course runs
{const prev=S.kpGuideShow;S.kpGuideShow=function(id,i,n,moving,end){const q=QU.cur;if(q){const cur=q.list[q.i];if(id&&!moving&&id===cur&&!q.arr){q.arr=true;q.arrT=0;}upd();if(!id&&q){/* guide stopped externally */}return;}return prev&&prev.apply(this,arguments);};}
S.kpCineInfo=id=>{const e=$('#qu-mw');if(!e)return;if(!id){e.textContent='';e.hidden=true;return;}e.hidden=false;e.textContent='🎥 Meanwhile at '+placeName(id);};
function drawPlayer(){const q=QU.cur;if(!q)return;const l=q.L[q.i];pl.hidden=false;pl.classList.toggle('min',!!LS.get('qu.min',false));
 const loc=l.at?(onCampus(l.at)?placeName(l.at):placeName(l.at)):'';
 pl.innerHTML=`<div class="hd">🎓<span>QUALITY UNIVERSITY · ${esc(q.c.t)}</span>${opHTML()}<b id="qu-n">${q.i+1} / ${q.L.length}</b></div><div class="pb"><i id="qu-pb"></i></div>
 <h3>${esc(l.t)}</h3><div class="loc">📍 ${loc||'—'} <em id="qu-st"></em></div>
 <div class="mw" id="qu-mw" hidden></div><div class="say" id="qu-say">${esc(l.say)}</div><div class="pts">${(l.pts||[]).map(p=>`<span>${esc(p)}</span>`).join('')}</div>${l.look?`<div class="look">👀 ${esc(l.look)}</div>`:''}
 <div class="ctl"><button data-qp="prev" aria-label="Previous lesson">⏮</button><button data-qp="play" id="qu-play" aria-label="Pause or play">${q.play?'❚❚ Pause':'▶ Play'}</button><button data-qp="next" aria-label="Next lesson">⏭</button>
 <select data-qp="speed" aria-label="Course speed">${[1,1.25,1.5,2].map(s=>`<option value="${s}"${q.speed===s?' selected':''}>${s}×</option>`).join('')}</select>
 <button data-qp="narr" id="qu-narr" aria-label="Narration on or off">${narrOn()?'🔊':'🔇'}</button><button data-qp="travel" title="How the guide moves between sites">${q.travel==='ride'?'🛺 Ride':'⚡ Jump'}</button><button data-qp="skip" title="Skip the walk or ride">⏩ Skip travel</button>
 ${q.i>=q.L.length-1?`<button class="pri" data-qp="quiz">📝 Take the assessment</button>`:''}<button data-qp="min" aria-label="Collapse or expand">${LS.get('qu.min',false)?'▴':'▾'}</button><button data-qp="cat" title="Course catalog">📚</button><button data-qp="exit" aria-label="Exit course">✕</button></div>`;upd();}
let _fit='';
// the visible 3D area: between the left menu and the right inspector, whichever are showing
function gap(){const vw=innerWidth;let L=0,R=vw;const nav=document.getElementById('nav'),pan=document.getElementById('panel');
 if(vw>900){if(nav){const r=nav.getBoundingClientRect();if(r.width&&r.right>0&&r.left<vw/2)L=Math.max(L,r.right);}if(pan&&!document.body.classList.contains('panelOff')){const r=pan.getBoundingClientRect();if(r.width&&r.left<vw&&r.left>vw/2)R=Math.min(R,r.left);}}
 return {L,R,W:R-L};}
function fit(){const g=gap();const bar=document.getElementById('kp-llbar');const k=g.L+'|'+g.R+'|'+(pl.hidden?0:1)+'|'+(bar?1:0);if(k===_fit)return;_fit=k;
 if(bar){if(innerWidth>900){bar.style.left=Math.round(g.L+10)+'px';bar.style.maxWidth=Math.max(240,Math.round(g.W-20))+'px';}else{bar.style.left='';bar.style.maxWidth='';}}
 if(pl.hidden)return;if(document.body.classList.contains('qu-on')){pl.style.left='';pl.style.width='';return;}if(innerWidth<=900){pl.style.left='50%';pl.style.width='';return;}const w=Math.min(820,g.W-16);pl.style.left=Math.round(g.L+g.W/2)+'px';pl.style.width=Math.round(w)+'px';}
setInterval(fit,600);
addEventListener('resize',()=>{_fit='';fit();});
function upd(){const q=QU.cur;if(!q||!q.gi)return;fit();const s=$('#qu-st');if(s)s.textContent=q.gi[q.i]<0?'· narrated here (site not on this campus)':q.arr?'· you are here':q.gi[q.i]>=0?(q.travel==='ride'?'· on the way…':'· moving…'):'';const pb=$('#qu-pb');if(pb)pb.style.width=((q.i+Math.min(1,q.t/Math.max(1,q.est)))/q.L.length*100).toFixed(1)+'%';const pbt=$('#qu-play');if(pbt){const t=q.play?'❚❚ Pause':'▶ Play';if(pbt.textContent!==t)pbt.textContent=t;}const nb=$('#qu-narr');if(nb){const t=narrOn()?'🔊':'🔇';if(nb.textContent!==t)nb.textContent=t;}}
pl.addEventListener('click',e=>{const b=e.target.closest('[data-qp]');if(!b||b.tagName==='SELECT')return;const q=QU.cur;if(!q)return;const k=b.dataset.qp;e.preventDefault();
 if(k==='prev')go(q.i-1);else if(k==='next'){if(q.i<q.L.length-1)go(q.i+1);else{const id=q.c.id;stop(true);startQuiz(id);}}
 else if(k==='play'){q.play=!q.play;try{window.KPN&&KPN.pause&&KPN.pause(!q.play);}catch(x){}upd();}
 else if(k==='narr'){if(window.KPN&&KPN.toggle){KPN.toggle();const pr=LS.get('qu.prefs',{});pr.narr=!!KPN.on;LS.set('qu.prefs',pr);if(KPN.on){q.said=false;}}upd();}
 else if(k==='travel'){q.travel=q.travel==='ride'?'jump':'ride';S.kpShuttle=q.travel==='ride';const pr=LS.get('qu.prefs',{});pr.travel=q.travel;LS.set('qu.prefs',pr);drawPlayer();}
 else if(k==='skip'){const gi=q.gi[q.i];if(gi>=0){try{S.guideGo(gi);}catch(x){}}q.arr=true;upd();}
 else if(k==='quiz'){const id=q.c.id;stop(true);startQuiz(id);}
 else if(k==='min'){LS.set('qu.min',!LS.get('qu.min',false));drawPlayer();}
 else if(k==='cat'){QU.open();}
 else if(k==='exit')stop();});
pl.addEventListener('change',e=>{const b=e.target.closest('[data-qp="speed"]');if(!b||!QU.cur)return;const q=QU.cur;q.speed=+b.value;const pr=LS.get('qu.prefs',{});pr.speed=q.speed;LS.set('qu.prefs',pr);q.est=words(q.L[q.i].say)/(2.55*q.speed)+1.2;try{KPN.setRate&&KPN.setRate(q.speed*q.speed);}catch(x){}});
// tick: lessons advance when narration has finished (or the reading time has passed), the guide has arrived, and a short pause has elapsed
let last=performance.now();setInterval(()=>{const now=performance.now(),dt=Math.min(.5,(now-last)/1000);last=now;const q=QU.cur;if(!q||!q.play||!ov.hidden)return;
 if(!q.arr&&q.gi[q.i]>=0){q.wait=(q.wait||0)+dt;if(q.wait>(q.travel==='ride'?45:12)){q.arr=true;}}else q.wait=0;
 if(q.arr)q.arrT+=dt;if(!q.said&&(q.arr||q.arrT>0||q.t>0.6||q.gi[q.i]<0))say();
 if(q.said)q.t+=dt;const talking=narrOn()&&KPN.busy&&KPN.busy();
 const done=q.said&&q.arr&&q.arrT>1.6/q.speed&&(narrOn()?(!talking&&q.t>1.5)||q.t>q.est*2.2+8:q.t>q.est);
 upd();
 if(done){if(q.i<q.L.length-1)go(q.i+1);else if(!q.ended){q.ended=true;const p=prog[q.c.id]||(prog[q.c.id]={});p.les=q.c.s.length;saveProg();const id=q.c.id;setTimeout(()=>{if(QU.cur&&QU.cur.c.id===id&&QU.cur.ended){stop(true);startQuiz(id);}},1800);}}},200);
// keyboard: U opens the catalog; while a course runs, arrows step lessons and space pauses
document.addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test((document.activeElement||{}).tagName||''))return;if(!ov.hidden)return;const ph=document.getElementById('mp-phone');if(ph&&!ph.hidden)return;
 if((e.key==='u'||e.key==='U')&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();QU.open();return;}
 const q=QU.cur;if(!q)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();stop();}},true);
// pending start (course chosen before the campus finished loading, or from the start screen)
// the catalog opens at once over the loading screen (the campus keeps building underneath, out of sight)
let quLd=null;setInterval(()=>{const L=$('#loader');const busy=!!(L&&!L.classList.contains('done'))&&!ov.hidden;if(busy&&!quLd){quLd=document.createElement('div');quLd.id='qu-load';quLd.setAttribute('role','status');document.body.appendChild(quLd);}
 if(quLd){quLd.hidden=!busy;if(busy){const m=$('#lmsg'),b=$('#lbar');const t=((m&&m.textContent)||'').trim().slice(0,70)+(b&&b.style.width?' ('+parseInt(b.style.width)+' %)':'');quLd.textContent='⏳ The campus is loading behind this list'+(t?' — '+t:'')+'. Pick a course: it starts as soon as the campus is ready.';}}},400);
setInterval(()=>{const p=LS.get('qu.pending',null);if(!p)return;if(p.id==='__cat'&&ov.hidden&&!QU.cur){LS.set('qu.pending',null);try{localStorage.removeItem('qu.pending');}catch(e){}QU.open();return;}const L=$('#loader');if(!(L&&L.classList.contains('done')&&S.view&&S.guideStart))return;LS.set('qu.pending',null);try{localStorage.removeItem('qu.pending');}catch(e){}setTimeout(()=>{if(p.id==='__cat')QU.open();else start(p.id,p.from);},900);},500);

// ---------- corner box (course card and Make / Inspect box): resize from the bottom-left grip, background opacity slider ----------
const BOX={get(){const b=LS.get('mp.box',{});return {w:+b.w||380,h:+b.h||0,a:b.a!=null?+b.a:.96};},set(o){LS.set('mp.box',Object.assign(this.get(),o));this.apply();},
 apply(){const b=this.get(),st=document.body.style;st.setProperty('--mpw',b.w+'px');st.setProperty('--mpa',String(b.a));if(b.h){st.setProperty('--mph',b.h+'px');st.setProperty('--mphud',Math.max(120,b.h-86)+'px');st.setProperty('--mpsay',Math.max(60,b.h-190)+'px');}else{['--mph','--mphud','--mpsay'].forEach(k=>st.removeProperty(k));}document.querySelectorAll('.mp-op input').forEach(i=>{const v=Math.round(b.a*100);if(+i.value!==v)i.value=v;});}};
QU.box=BOX;BOX.apply();QU.opHTML=()=>opHTML();
const opHTML=()=>`<label class="mp-op" title="Box opacity">◐<input type="range" min="20" max="100" step="5" value="${Math.round(BOX.get().a*100)}" aria-label="Box opacity"></label>`;
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('.mp-op input');if(!i)return;BOX.set({a:(+i.value)/100});});
{const c=document.getElementById('kp-ctl');if(c&&!c.querySelector('.mp-op'))c.insertAdjacentHTML('beforeend',opHTML());}
const grip=document.createElement('div');grip.id='mp-grip';grip.title='Drag to resize · double-click to reset';grip.setAttribute('role','separator');grip.setAttribute('aria-label','Resize the lesson box');document.body.appendChild(grip);
const boxEl=()=>{const c=document.body.classList;if(c.contains('qu-on'))return pl;if(c.contains('kp-step'))return document.getElementById('hud');if(c.contains('ll-focus'))return document.getElementById('ll-cap');if(c.contains('mp-tour'))return document.getElementById('kp-host')&&!document.getElementById('kp-host').hidden?document.getElementById('kp-host'):document.getElementById('kp-guide');return null;};
function placeGrip(){const el=boxEl();if(!el||el.hidden){grip.style.display='';return;}const r=el.getBoundingClientRect();if(!r.width){return;}grip.style.left=Math.round(r.left)+'px';grip.style.top=Math.round(r.bottom-22)+'px';}
setInterval(()=>{const on=!!(S.guideOn&&S.guideOn())&&!QU.cur;document.body.classList.toggle('mp-tour',on);placeGrip();},150);addEventListener('resize',placeGrip);
grip.addEventListener('pointerdown',e=>{const el=boxEl();if(!el)return;e.preventDefault();grip.setPointerCapture(e.pointerId);const r=el.getBoundingClientRect();const top=document.body.classList.contains('kp-step')?10:r.top;const sx=e.clientX,sy=e.clientY,w0=r.width,h0=r.bottom-top;
 const mv=ev=>{const w=Math.max(260,Math.min(innerWidth-20,w0+(sx-ev.clientX))),h=Math.max(150,Math.min(innerHeight-20,h0+(ev.clientY-sy)));BOX.set({w:Math.round(w),h:Math.round(h)});placeGrip();};
 const up=()=>{grip.removeEventListener('pointermove',mv);grip.removeEventListener('pointerup',up);grip.removeEventListener('pointercancel',up);};grip.addEventListener('pointermove',mv);grip.addEventListener('pointerup',up);grip.addEventListener('pointercancel',up);});
grip.addEventListener('dblclick',()=>{LS.set('mp.box',{a:BOX.get().a});BOX.apply();placeGrip();});

// ---------- entry points ----------
S.P=S.P||null;
window.QU_TAB=()=>{const n=doneCount();return `<div class="sec"><h2>🎓 Quality University</h2><p>${C.length} narrated courses written from the Quality Training Portal scripts. A guide walks you to the real place on campus where each topic happens — receiving docks, the NCR cage, the metrology lab, the test benches, document control and the executive office — while the lesson is narrated. Each course ends with a ten-question assessment, a certificate and a training record.</p><p><b>${n}</b> of ${C.length} courses passed.</p><div class="row"><button class="btn pri" data-act="quOpen">📚 Open the course catalog</button>${(()=>{const last=C.find(c=>st(c.id).les&&!st(c.id).passed);return last?`<button class="btn" data-act="quStart" data-v="${last.id}">▶ Continue: ${esc(last.t)}</button>`:'';})()}</div>${TRACKS.map(([k,nm,ic])=>`<div class="sec"><h4>${ic} ${esc(nm)}</h4><div class="chips">${C.filter(c=>c.tr===k).map(c=>`<button class="chip btnchip" data-act="quStart" data-v="${c.id}">${st(c.id).passed?'✓ ':''}${esc(c.t)}</button>`).join('')}</div></div>`).join('')}</div>`;};
if(S.A){S.A.quOpen=()=>QU.open();S.A.quStart=v=>start(v);}
})();
