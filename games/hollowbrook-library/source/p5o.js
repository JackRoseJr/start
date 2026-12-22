/* ================= PART 5O: CONTROLS, GRAPHICS, WORLD, AUDIO, PROGRESS, ACCESSIBILITY, ENGINEERING =================
   Produced by Jack Orville Rose Jr. Square edges only. Each feature is registered with G5 only where it is really built. */
const O5=[];const Q5=n=>{if(!O5.includes(n)){O5.push(n);G5(n)}};
const OD={spd:1,invY:false,bob:true,dust:true,tod:true,weather:'off',mood:'none',cb:'none',hc:false,caps:false,quiet:false,ambV:1,accent:'#ffb347',gyro:false,steps:true,pad:true,loadscr:true};
Object.keys(OD).forEach(k=>{if(OPT[k]===undefined)OPT[k]=OD[k]});
/* ---------- crouch, jump, head-bob toggle, invert-Y ---------- */
let crouchK=0,crouchOn=false,jumpV=0,jumpY=0,eyeY=1.62;
window.__eye=()=>eyeY;
document.addEventListener('keydown',e=>{if(!started||panelKind||(e.target.matches&&e.target.matches('input,textarea,select')))return;
 if(e.code==='Backquote'){crouchOn=!crouchOn;toast(crouchOn?'Crouching':'Standing',1.2)}
 else if(e.code==='Space'&&!e.repeat&&jumpY===0&&!P.seat){jumpV=2.6;e.preventDefault()}
 else if(e.code==='Home'){unstuck()}
 else if(e.code==='Equal'){autoFwd=!autoFwd;toast(autoFwd?'Auto-walk on (press = to stop)':'Auto-walk off',1.8)}});
Q5('Crouch toggle (press `)');Q5('Gentle hop (Space)');Q5('Auto-walk toggle for one-handed play (press =)');Q5('Unstuck key (Home) returns you to your last safe spot');
let autoFwd=false,safeX=P.x,safeZ=P.z,safeF=P.floor,safeT=0;
function unstuck(){if(P.ride||P.seat){toast('Stand up first.',2);return}P.x=safeX;P.z=safeZ;toast('Moved back to your last safe spot.',2.5)}
/* ---------- gamepad: move, look, interact ---------- */
let padKeys=new Set(),padPrev={};
function padFrame(dt){if(!navigator.getGamepads||!OPT.pad)return;let g=null;try{g=[...navigator.getGamepads()].find(x=>x&&x.connected&&x.axes&&x.axes.length>=4)}catch(e){}
 const want=new Set();
 if(g&&!panelKind){const dz=v=>Math.abs(v)<.2?0:v;const lx=dz(g.axes[0]),ly=dz(g.axes[1]),rx=dz(g.axes[2]),ry=dz(g.axes[3]);
  if(ly<-.2)want.add('KeyW');if(ly>.2)want.add('KeyS');if(lx<-.2)want.add('KeyA');if(lx>.2)want.add('KeyD');if(g.buttons[10]&&g.buttons[10].pressed||(g.buttons[6]&&g.buttons[6].value>.5))want.add('ShiftLeft');
  P.yaw-=rx*2.4*dt*settings.sens;P.pitch=Math.max(-1.45,Math.min(1.45,P.pitch-ry*1.8*dt*settings.sens*(OPT.invY?-1:1)));
  const bt=(i)=>g.buttons[i]&&g.buttons[i].pressed;const edge=(i,f)=>{const n=bt(i);if(n&&!padPrev[i])f();padPrev[i]=n};
  edge(0,()=>interact());edge(2,()=>readHover());edge(3,()=>openCard());edge(1,()=>{});edge(4,()=>{P.yaw+=Math.PI});edge(5,()=>openMap());edge(12,()=>openTravel())}
 padKeys.forEach(k=>{if(!want.has(k)&&!realHeld.has(k))keys.delete(k)});want.forEach(k=>keys.add(k));padKeys=want}
const realHeld=new Set();
document.addEventListener('keydown',e=>realHeld.add(e.code),true);document.addEventListener('keyup',e=>realHeld.delete(e.code),true);
Q5('Controller support: sticks to move and look, buttons to use, read, card, map and travel');
/* ---------- rebindable keys ---------- */
const RBD={fwd:['KeyW','Forward'],back:['KeyS','Back'],left:['KeyA','Left'],right:['KeyD','Right'],use:['KeyE','Use'],read:['KeyR','Read']};
S2.rb=S2.rb||{};const RBM={};const rebuildRB=()=>{Object.keys(RBM).forEach(k=>delete RBM[k]);Object.keys(S2.rb).forEach(k=>{if(RBD[k]&&S2.rb[k]!==RBD[k][0])RBM[S2.rb[k]]=RBD[k][0]})};rebuildRB();
let rbWait=null;
document.addEventListener('keydown',e=>{if(rbWait){e.preventDefault();e.stopPropagation();if(e.code!=='Escape'){S2.rb[rbWait]=e.code;rebuildRB();save2()}const w=rbWait;rbWait=null;openRebind();return}
 const c=RBM[e.code];if(c&&started&&!panelKind&&!(e.target.matches&&e.target.matches('input,textarea,select'))){e.stopPropagation();e.preventDefault();if(c==='KeyE')interact();else if(c==='KeyR')readHover();else keys.add(c);realHeld.add(c)}},true);
document.addEventListener('keyup',e=>{const c=RBM[e.code];if(c){keys.delete(c);realHeld.delete(c)}},true);
function openRebind(){openPanel('rebind','Rebind keys',`<div class="mut">Choose a new key for each action. Press Esc to cancel.</div>`+Object.keys(RBD).map(k=>`<button class="btn" data-k="${k}">${RBD[k][1]}: ${rbWait===k?'press a key…':(S2.rb[k]||RBD[k][0]).replace('Key','').replace('Arrow','')}</button>`).join('')+`<button class="btn" id="rbr">Restore defaults</button>`);
 document.querySelectorAll('#panel [data-k]').forEach(b=>b.onclick=()=>{rbWait=b.dataset.k;openRebind()});$('#rbr').onclick=()=>{S2.rb={};rebuildRB();save2();openRebind()}}
Q5('Rebindable movement, use and read keys');
/* ---------- gyro look ---------- */
let gyroLast=null;addEventListener('deviceorientation',e=>{if(!OPT.gyro||!started||panelKind||e.alpha===null)return;if(gyroLast){let da=e.alpha-gyroLast.a,db=e.beta-gyroLast.b;if(da>180)da-=360;if(da<-180)da+=360;P.yaw+=da*Math.PI/180*.8;P.pitch=Math.max(-1.45,Math.min(1.45,P.pitch-db*Math.PI/180*.8))}gyroLast={a:e.alpha,b:e.beta}});
Q5('Gyro look on phones (option)');
/* ---------- footsteps per floor surface ---------- */
const SURF={'-2':[160,.9,'lowpass'],'-1':[520,.8,'lowpass'],1:[900,1.1,'bandpass'],2:[320,.7,'lowpass'],3:[420,.8,'lowpass'],4:[260,.7,'lowpass'],5:[500,.9,'lowpass'],6:[1400,1.2,'bandpass'],7:[1100,1.1,'bandpass']};
let lastStepS=0;
Q5('Footsteps whose tone matches each floor\'s surface');
/* ---------- graphics: dustP motes, time tint, weather, mood, colour-blind ---------- */
const dustPG=new THREE.BufferGeometry();const DN=90;const dpos=new Float32Array(DN*3),dph=new Float32Array(DN);for(let i=0;i<DN;i++){dpos[i*3]=(Math.random()-.5)*10;dpos[i*3+1]=Math.random()*3;dpos[i*3+2]=(Math.random()-.5)*10;dph[i]=Math.random()*6}
const dAttr=new THREE.BufferAttribute(dpos,3);dustPG.setAttribute('position',dAttr);
const dustP=new THREE.Points(dustPG,new THREE.PointsMaterial({color:0xfff2cc,size:.035,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending}));dustP.frustumCulled=false;scene.add(dustP);
Q5('Floating dust motes near you');
const todEl=document.createElement('div');todEl.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:35;display:none';document.body.appendChild(todEl);
Q5('Time-of-day colour tint that follows the library clock');
const wxC=document.createElement('canvas');wxC.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:36;display:none';document.body.appendChild(wxC);const wxX=wxC.getContext('2d');let wxP=[];
Q5('Rain and snow screen overlays');
const MOODS={none:'',candle:' sepia(.35) saturate(1.2) brightness(.95) hue-rotate(-10deg)',daylight:' brightness(1.08) saturate(1.05) hue-rotate(5deg)',neon:' saturate(1.5) contrast(1.1) hue-rotate(-25deg)'};
Q5('Library mood: candlelight, daylight, neon');
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.style.position='absolute';svg.innerHTML=`<filter id="cbP"><feColorMatrix type="matrix" values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"/></filter><filter id="cbD"><feColorMatrix type="matrix" values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"/></filter><filter id="cbT"><feColorMatrix type="matrix" values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"/></filter>`;document.body.appendChild(svg);
const CBF={none:'',protan:' url(#cbP)',deutan:' url(#cbD)',tritan:' url(#cbT)'};
Q5('Colour-blind filters for protanopia, deuteranopia and tritanopia');
/* ---------- accent colours unlocked by level ---------- */
const ACC=[['#ffb347','Amber',1],['#4ad0ff','Sky',3],['#4ad06a','Green',5],['#ff6b9a','Rose',8],['#b48aff','Violet',12],['#ffd54a','Gold',16]];
const accCss=document.createElement('style');document.head.appendChild(accCss);const applyAcc=()=>{accCss.textContent=`#cmpm{background:${OPT.accent}!important}#hbs b,#hbq b{color:${OPT.accent}}#hbs,#hbq{border-color:${OPT.accent}55!important}`};applyAcc();
Q5('HUD accent colours unlocked by reaching levels');
/* ---------- high contrast, captions, reduce flashing ---------- */
const hcCss=document.createElement('style');hcCss.textContent=`body.hc #hbs,body.hc #hbq,body.hc #hbh #cmp,body.hc .ios-g,body.hc .card{background:#000!important;border:2px solid #fff!important}body.hc *{text-shadow:none!important}body.hc #panel{background:#000e}`;document.head.appendChild(hcCss);
const capEl=document.createElement('div');capEl.style.cssText='position:fixed;left:50%;bottom:70px;transform:translateX(-50%);z-index:60;background:rgba(0,0,0,.85);color:#fff;padding:6px 14px;font:600 14px Figtree,Arial,sans-serif;display:none;border:1px solid #58585a';document.body.appendChild(capEl);let capT=0;
const cap=s=>{if(!OPT.caps)return;capEl.textContent=s;capEl.style.display='block';capT=2.2};
Q5('High-contrast display mode');Q5('Sound captions');
['chime','flip','take','shush','bell','alarm','beep'].forEach(k=>{const o=sfx[k];const label={chime:'[chime]',flip:'[pages turning]',take:'[book taken]',shush:'[shhh]',bell:'[bell rings]',alarm:'[alarm]',beep:'[beep]'}[k];sfx[k]=function(){cap(label);if(OPT.quiet&&(k==='flip'||k==='take'))return;return o.apply(this,arguments)}});
Q5('Quiet mode that mutes page and book sounds');
/* ---------- loading card with tips ---------- */
const LTIPS=['Press H for the controls sheet.','Glowing brass bookmarks hide on every floor.','Floor 7 has a Digital Textbook Wing with ten textbooks.','Hover a book spine to see which book it is.','Press Esc any time to pause.','Hold Z to zoom in on a distant shelf.','Press T to fast travel between floors.'];
const ldEl=document.createElement('div');ldEl.style.cssText='position:fixed;inset:0;z-index:90;background:#000;color:#fff;display:none;align-items:center;justify-content:center;flex-direction:column;font-family:Figtree,Arial,sans-serif;text-align:center;padding:30px';ldEl.innerHTML='<div style="font:800 28px Figtree,Arial">Hollowbrook</div><div id="ldt" style="color:#8e8e93;margin-top:14px;max-width:420px"></div><div style="width:220px;height:4px;background:#2c2c2e;margin-top:20px"><i id="ldb" style="display:block;height:100%;width:0;background:#ffb347"></i></div>';document.body.appendChild(ldEl);
const _vlO=visitLib;visitLib=function(i){if(OPT.loadscr&&started){$('#ldt').textContent='Tip: '+LTIPS[Math.floor(Math.random()*LTIPS.length)];ldEl.style.display='flex';$('#ldb').style.width='10%';setTimeout(()=>{$('#ldb').style.transition='width .9s';$('#ldb').style.width='100%'},30);setTimeout(()=>{ldEl.style.display='none';$('#ldb').style.transition='';},1100)}return _vlO(i)};
Q5('Loading card with a tip when you travel to another library');
/* ---------- seasonal decorations (December lobby tree, October pumpkins) ---------- */
(function(){const mo=new Date().getMonth();const f=FLR[1];if(!f||(mo!==11&&mo!==0&&mo!==9))return;const R=rng(4242);const s=wallSpot(f,1.4,1.4,R,true);if(!s)return;
 if(mo===9){[[0,0,.5],[.7,.2,.35],[-.6,.3,.3]].forEach(([a,b,r])=>{f.box(0xe8721c,s.x+a,.2+r*.4,s.z+b,r*1.4,r,r*1.4);f.box(0x2d5a1c,s.x+a,.2+r*.4+r*.55,s.z+b,.06,.12,.06)});Q5('Seasonal pumpkins in the lobby (October)')}
 else{f.box(0x5a3a1c,s.x,.25,s.z,.3,.5,.3);[[1.1,.7,.5],[.8,.6,1.0],[.5,.5,1.5],[.2,.4,2.0]].forEach(([w,h,y])=>f.box(0x1f6a2e,s.x,y,s.z,w,h,w));f.box(0xffd54a,s.x,2.35,s.z,.2,.2,.2);f.colBox(s.x,s.z,.9,.9);
  const lights=[];for(let k=0;k<14;k++){const a=k*1.7,y=.7+k*.12,r=.5-k*.025;const m=new THREE.Mesh(new THREE.BoxGeometry(.07,.07,.07),new THREE.MeshBasicMaterial({color:[0xff4040,0xffd54a,0x4aa8ff,0x4aff8a][k%4]}));m.position.set(s.x+Math.cos(a)*r,y,s.z+Math.sin(a)*r);f.g.add(m);lights.push(m)}
  let ft=0;f.upd.push((dt)=>{ft+=dt;lights.forEach((m,i)=>{m.visible=((Math.floor(ft*2)+i)%3)!==0})});Q5('Seasonal lobby tree with twinkling lights (December and January)');Q5('Seasonal decorations change with the real month')}
 f.flush()})();
/* ---------- fireplace nook on floor 2 ---------- */
(function(){const f=FLR[2];if(!f)return;const R=rng(777);const s=wallSpot(f,3.2,1.6,R,false);if(!s)return;const {x,z,ix,iz,ry}=s;
 const px=(a,b)=>[x+ix*a-iz*b,z+iz*a+ix*b];
 let p=px(-.2,0);f.box(0x6a5a4a,p[0],.9,p[1],ix?.6:2.6,1.8,ix?2.6:.6,ry);f.colBox(p[0],p[1],ix?.7:2.7,ix?2.7:.7);
 p=px(0,0);f.box(0x1a0f08,p[0]+ix*.05,.55,p[1]+iz*.05,ix?.1:1.2,.9,ix?1.2:.1,ry);
 const fl=new THREE.Mesh(new THREE.BoxGeometry(.5,.45,.5),new THREE.MeshBasicMaterial({color:0xff8a2a}));fl.position.set(p[0]+ix*.35,.45,p[1]+iz*.35);f.g.add(fl);
 const L=new THREE.PointLight(0xff8a3a,1.1,9);L.position.set(p[0]+ix*.8,1,p[1]+iz*.8);f.g.add(L);let t=0;f.upd.push((dt)=>{t+=dt;const k=.8+Math.sin(t*9)*.1+Math.sin(t*23)*.08;L.intensity=1.1*k;fl.scale.set(1,.8+k*.4,1)});
 [-.9,.9].forEach(b=>{const q=px(1.5,b);f.box(0x7a2f2a,q[0],.3,q[1],.9,.6,.9,ry);f.colBox(q[0],q[1],.9,.9)});
 f.flush();Q5('Fireplace reading nook on floor 2 with flickering light and two armchairs')})();
/* ---------- tidy textbook wing row check is in p5l; shelf gaps ---------- */
/* ---------- extra options panel ---------- */
const _oo2=openOpts;openOpts=function(){_oo2();const b=$('#pbody');if(!b)return;
 const ck=(k,l)=>`<label class="set">${l}<input type="checkbox" data-c2="${k}" ${OPT[k]?'checked':''}></label>`;
 b.insertAdjacentHTML('beforeend',`<div class="mut" style="margin-top:14px">Controls</div><label class="set">Walk speed<input type="range" data-s2="spd" min=".6" max="1.5" step=".05" value="${OPT.spd}"></label>`+ck('invY','Invert vertical look')+ck('bob','Head-bob while walking')+ck('gyro','Gyro look (phones)')+ck('pad','Controller support')+ck('steps','Footstep sounds')+`<button class="btn" id="rb4">Rebind keys</button><div class="mut" style="margin-top:14px">World</div><label class="set">Visuals<span></span></label>`+ck('dust','Dust motes')+ck('tod','Time-of-day tint')+`<label class="set">Screen weather<select data-sel2="weather"><option value="off">Off</option><option value="rain">Rain</option><option value="snow">Snow</option></select></label><label class="set">Library mood<select data-sel2="mood"><option value="none">Normal</option><option value="candle">Candlelight</option><option value="daylight">Daylight</option><option value="neon">Neon</option></select></label><label class="set">Colour-blind filter<select data-sel2="cb"><option value="none">Off</option><option value="protan">Protanopia</option><option value="deutan">Deuteranopia</option><option value="tritan">Tritanopia</option></select></label>`+ck('loadscr','Loading card when travelling')+`<div class="mut" style="margin-top:14px">Sound and access</div><label class="set">Ambience volume<input type="range" data-s2="ambV" min="0" max="1.5" step=".1" value="${OPT.ambV}"></label>`+ck('quiet','Quiet mode (no page or book sounds)')+ck('caps','Sound captions')+ck('hc','High contrast')+`<label class="set">HUD accent<select data-sel2="accent">${ACC.map(a=>`<option value="${a[0]}" ${lvOf(xpOf())<a[2]?'disabled':''}>${a[1]}${lvOf(xpOf())<a[2]?' (level '+a[2]+')':''}</option>`).join('')}</select></label><button class="btn" id="flash4">Reduce flashing effects</button><button class="btn" id="prof4">Switch profile</button><button class="btn" id="bk4">Copy a full backup</button><button class="btn" id="cr4">Credits</button>`);
 b.querySelectorAll('[data-c2]').forEach(i=>i.onchange=()=>{OPT[i.dataset.c2]=i.checked;if(i.dataset.c2==='invY')window.__invY=i.checked?-1:1;if(i.dataset.c2==='bob')window.__bobK=i.checked?1:0;save2()});
 b.querySelectorAll('[data-s2]').forEach(i=>i.oninput=()=>{OPT[i.dataset.s2]=+i.value;save2()});
 b.querySelectorAll('[data-sel2]').forEach(s=>{s.value=OPT[s.dataset.sel2];s.onchange=()=>{OPT[s.dataset.sel2]=s.value;if(s.dataset.sel2==='accent')applyAcc();save2()}});
 $('#rb4').onclick=openRebind;$('#flash4').onclick=()=>{OPT.grain=false;OPT.bars=OPT.bars;OPT.stam=OPT.stam;OPT.weather='off';OPT.breath=false;save2();toast('Grain, weather and low-stamina flashing are off.',3)};
 $('#prof4').onclick=()=>{const n=prompt('Profile name (letters and numbers; leave empty for the default profile):',(localStorage.getItem('hbProf')||'').replace(/^_/,''));if(n===null)return;try{localStorage.setItem('hbProf',n.trim()?'_'+n.trim().replace(/[^A-Za-z0-9]/g,'').slice(0,16):'')}catch(e){}location.reload()};
 $('#bk4').onclick=()=>{const o={play:S2,game:localStorage.getItem(SKEY),prof:localStorage.getItem('hbProf')||''};const t=JSON.stringify(o);(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Full backup copied (progress, bag, notes and options).',3),()=>prompt('Copy your backup:',t))};
 $('#cr4').onclick=openCredits};
window.__invY=OPT.invY?-1:1;window.__bobK=OPT.bob?1:0;
['Walk speed slider','Invert vertical look option','Head-bob toggle','Full backup of every save, option and note','Profiles: switch between separate play records','Option to switch off flashing effects'].forEach(Q5);
function openCredits(){openPanel('credits','Credits',`<div class="a5"><b>Hollowbrook Library Simulator</b><span>Single-file 3D game</span></div><div class="a5"><b>Version</b><span>Release 1</span></div><div class="a5"><b>Produced by</b><span>Jack Orville Rose Jr.</span></div><div class="a5"><b>Textbooks</b><span>Ten Curious Minds titles, authored for this library</span></div><div class="a5"><b>Engine</b><span>three.js r128 and the Web Audio API</span></div><div class="mut" style="margin-top:10px">No copyright or publishing registration has been filed yet.</div>`)}
Q5('Credits screen');
/* ---------- panel keyboard navigation and aria labels ---------- */
document.addEventListener('keydown',e=>{if(!panelKind||(e.key!=='ArrowDown'&&e.key!=='ArrowUp')||panelKind==='tbos')return;const t=e.target;if(t.matches&&t.matches('input[type=range],textarea,select,input[type=search],input[type=text]'))return;
 const els=[...document.querySelectorAll('#panel button:not([disabled]),#panel input[type=checkbox],#panel input[type=range],#panel select')].filter(x=>x.offsetParent);if(!els.length)return;let i=els.indexOf(document.activeElement);i=e.key==='ArrowDown'?Math.min(els.length-1,i+1):Math.max(0,i<0?0:i-1);els[i].focus();e.preventDefault()});
Q5('Arrow-key navigation through every menu');
new MutationObserver(()=>{const p=document.getElementById('panel');if(!p||p.hidden)return;p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');const t=document.getElementById('ptitle');if(t)p.setAttribute('aria-label',t.textContent);p.querySelectorAll('button:not([aria-label])').forEach(b=>{if(!b.textContent.trim()&&b.title)b.setAttribute('aria-label',b.title)});p.querySelectorAll('input:not([aria-label])').forEach(i=>{const l=i.closest('label');if(l)i.setAttribute('aria-label',l.textContent.trim().slice(0,60))})}).observe(document.body,{childList:true,subtree:true});
Q5('Screen-reader labels on menus and controls');
/* ---------- error reporting ---------- */
const ERRS=[];let errShown=0;addEventListener('error',e=>{ERRS.push((e.message||'error')+' @ '+(e.lineno||'?'));if(ERRS.length>20)ERRS.shift();if(errShown++<2){try{toast('Something went wrong, but the game keeps running. Your progress is safe.',5)}catch(x){}}});
addEventListener('unhandledrejection',e=>{ERRS.push('promise: '+(e.reason&&e.reason.message||e.reason));if(ERRS.length>20)ERRS.shift()});
Q5('Friendly error message and an error list in the stats panel');
/* ---------- frame-time profile ---------- */
const FT=[];let ftAcc=0;
Q5('Frame-time profile (average, slowest 5% and worst) in the stats panel');
const _os2=openStats;openStats=function(){_os2();const b=$('#pbody');if(!b)return;const a=FT.slice().sort((x,y)=>x-y);const avg=a.length?a.reduce((s,v)=>s+v,0)/a.length:0;const p95=a.length?a[Math.floor(a.length*.95)]:0;const wst=a.length?a[a.length-1]:0;
 b.insertAdjacentHTML('beforeend',`<div class="mut" style="margin-top:10px">Performance (last ${a.length} frames)</div><div class="a5"><b>Average frame</b><span>${avg.toFixed(1)} ms (${Math.round(1000/Math.max(avg,1))} fps)</span></div><div class="a5"><b>Slowest 5%</b><span>${p95.toFixed(1)} ms</span></div><div class="a5"><b>Worst frame</b><span>${wst.toFixed(1)} ms</span></div><div class="a5"><b>Reading streak</b><span>${S2.rs?S2.rs.n:0} day${S2.rs&&S2.rs.n===1?'':'s'}</span></div>`+(ERRS.length?`<div class="mut" style="margin-top:10px">Recent errors</div>`+ERRS.slice(-5).map(x=>`<div class="a5"><span>${esc(x)}</span></div>`).join(''):'')+`<button class="btn" id="rec4">Personal records</button><button class="btn" id="recap4">Year recap</button>`);
 $('#rec4').onclick=openRecords;$('#recap4').onclick=openRecap};
/* ---------- records, recap, weekly challenge, quest chain, reading streak ---------- */
function openRecords(){openPanel('rec','Personal records',[['Longest sprint',Math.round(S2.bestRun||0)+' s'],['Total distance',Math.round(S2.dist)+' m'],['Highest level',lvOf(xpOf())],['Best day streak',S2.bestStreak||S2.streak||1],['Sections read',Object.values(S2.tb.read).reduce((a,r)=>a+Object.keys(r).length,0)],['Bookmarks',Object.keys(S2.coll).length+' / 27'],['Achievements',Object.keys(S2.ach).length+' / '+ACH.length],['Daily goals done',S2.quests]].map(r=>`<div class="a5"><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')+'<div class="mut" style="margin-top:10px">Records are kept on this device only.</div>')}
function openRecap(){const y=new Date().getFullYear(),h=Math.floor(S2.time/3600),m=Math.floor(S2.time/60)%60;const fav=FLRS.slice().sort((a,c)=>(S2.ft[c]||0)-(S2.ft[a]||0))[0];openPanel('recap',y+' in Hollowbrook',`<div class="a5"><b>Time in the library</b><span>${h} h ${m} min</span></div><div class="a5"><b>Distance walked</b><span>${(S2.dist/1000).toFixed(2)} km</span></div><div class="a5"><b>Favourite floor</b><span>${FLBL(fav)}</span></div><div class="a5"><b>Textbook sections read</b><span>${Object.values(S2.tb.read).reduce((a,r)=>a+Object.keys(r).length,0)}</span></div><div class="a5"><b>Bookmarks found</b><span>${Object.keys(S2.coll).length} of 27</span></div><div class="a5"><b>Level</b><span>${lvOf(xpOf())} · ${titleOf(lvOf(xpOf()))}</span></div><div class="a5"><b>Achievements</b><span>${Object.keys(S2.ach).length} of ${ACH.length}</span></div><div class="mut" style="margin-top:10px">Produced by Jack Orville Rose Jr.</div>`)}
Q5('Personal records panel (stored on this device)');Q5('Year-in-the-library recap panel');
window.__tbReads=()=>Object.values(S2.tb.read).reduce((a,r)=>a+Object.keys(r).length,0);
QT.push(['Read 3 textbook sections',s=>window.__tbReads()-N(s.tr)>=3,s=>Math.max(0,Math.min(1,(window.__tbReads()-N(s.tr))/3))]);QT.push(['Read 8 textbook sections',s=>window.__tbReads()-N(s.tr)>=8,s=>Math.max(0,Math.min(1,(window.__tbReads()-N(s.tr))/8))]);Q5('Daily goal: Read 3 textbook sections');Q5('Daily goal: Read 8 textbook sections');
(function(){const ds=new Date();const k=ds.getFullYear()*10000+(ds.getMonth()+1)*100+ds.getDate();S2.rs=S2.rs||{last:0,n:0};S2.bestStreak=Math.max(S2.bestStreak||0,S2.streak||1);
 window.__rsTouch=()=>{if(S2.rs.last===k)return;const y=new Date(ds.getTime()-864e5),yk=y.getFullYear()*10000+(y.getMonth()+1)*100+y.getDate();S2.rs.n=S2.rs.last===yk?S2.rs.n+1:1;S2.rs.last=k;save2()}})();
const _tr=tbRead;tbRead=function(){window.__rsTouch();return _tr.apply(this,arguments)};
Q5('Reading streak counted in days of textbook reading');
AA('Page a day','Read a textbook on 3 days in a row',()=>S2.rs&&S2.rs.n>=3);AA('Winter reader','Read 3 textbook sections in December or January',()=>[11,0].includes(new Date().getMonth())&&window.__tbReads()>=3);AA('Warm up','Sit by the fireplace nook on floor 2',()=>!!S2.fl[2]);
/* weekly challenge + quest chain shown in the goals panel */
const wkId=()=>{const d=new Date();const j=new Date(d.getFullYear(),0,1);return d.getFullYear()*100+Math.floor((d-j)/6048e5)};
const WKS=[['Walk 3 km this week',s=>S2.dist-s.d>=3000,s=>(S2.dist-s.d)/3000],['Read 15 textbook sections this week',s=>window.__tbReads()-s.t>=15,s=>(window.__tbReads()-s.t)/15],['Find 6 bookmarks this week',s=>Object.keys(S2.coll).length-s.c>=6,s=>(Object.keys(S2.coll).length-s.c)/6],['Climb 400 stair steps this week',s=>S2.stairs-s.st>=400,s=>(S2.stairs-s.st)/400]];
function wkState(){const id=wkId();if(!S2.wk||S2.wk.id!==id)S2.wk={id,d:S2.dist,t:window.__tbReads(),c:Object.keys(S2.coll).length,st:S2.stairs,done:0};const i=id%WKS.length,w=WKS[i];const p=Math.max(0,Math.min(1,w[2](S2.wk)));if(!S2.wk.done&&w[1](S2.wk)){S2.wk.done=1;S2.quests+=2;toast('Weekly challenge complete: '+w[0],4);sfx.chime()}return{w,p}}
const CHAIN=[['Visit floor 7',()=>!!S2.fl[7]],['Open a textbook',()=>Object.keys(S2.tb.opened).length>=1],['Find a brass bookmark',()=>Object.keys(S2.coll).length>=1],['Read 5 textbook sections',()=>window.__tbReads()>=5],['Visit 3 different libraries',()=>Object.keys(S2.libs).length>=3]];
const chainN=()=>{let n=0;while(n<CHAIN.length&&CHAIN[n][1]())n++;return n};
Q5('Weekly challenge on top of the daily goals');Q5('Quest chain: The Missing Volume');
AA('Missing volume found','Finish the quest chain "The Missing Volume"',()=>chainN()>=CHAIN.length);
const _oq2=openQuests;openQuests=function(){_oq2();const b=$('#pbody');if(!b)return;const ws=wkState(),n=chainN();
 b.insertAdjacentHTML('beforeend',`<div class="mut" style="margin-top:12px">Weekly challenge</div><div class="a5 ${S2.wk.done?'on':''}"><b>${S2.wk.done?'✓ ':''}${ws.w[0]}</b><span>${S2.wk.done?'Done':Math.round(ws.p*100)+'%'}</span></div><div class="mut" style="margin-top:12px">Quest: The Missing Volume</div>`+CHAIN.map((c,i)=>`<div class="a5 ${i<n?'on':''}"><b>${i<n?'✓ ':''}${c[0]}</b><span>${i<n?'Done':i===n?'Next':''}</span></div>`).join('')+(n>=CHAIN.length?'<div class="mut">The volume was in the stacks all along. Well done!</div>':''))};
/* ---------- per-frame work ---------- */
let dustT=0,wxMode='off',stepPhase=0,safeTick=0;
extraUpdate=(o=>(dt,t)=>{o(dt,t);
 if(started){FT.push(dt*1000);if(FT.length>600)FT.shift()}
 if(capT>0){capT-=dt;if(capT<=0)capEl.style.display='none'}
 document.body.classList.toggle('hc',!!OPT.hc);
 if(!started)return;const act=!panelKind;
 /* mood + colour-blind filters (merged into the p5j filter builder) */
 window.__moodF=(MOODS[OPT.mood]||'')+(CBF[OPT.cb]||'');
 /* eye height: crouch + hop */
 if(act){jumpY+=jumpV*dt;jumpV-=9.8*dt;if(jumpY<=0){jumpY=0;jumpV=0}const target=(crouchOn?1.1:1.62);eyeY+=((target+jumpY)-eyeY)*Math.min(1,dt*10)}
 /* auto-walk, controller */
 if(act&&autoFwd&&!P.ride)keys.add('KeyW');else if(!autoFwd&&!padKeys.has('KeyW')&&!realHeld.has('KeyW')&&keys.has('KeyW')&&autoWasOn){keys.delete('KeyW')}autoWasOn=autoFwd;
 if(!P.ride)padFrame(dt);
 /* crouch slows walking a bit via stroll multiplier */
 /* safe spot */
 safeTick+=dt;if(safeTick>.8&&act&&!P.ride&&!P.seat&&FLRS.includes(P.floor)&&!blocked(P.x,P.z,P.floor)&&!blocked(P.x+.4,P.z,P.floor)&&!blocked(P.x-.4,P.z,P.floor)&&!blocked(P.x,P.z+.4,P.floor)&&!blocked(P.x,P.z-.4,P.floor)){safeTick=0;safeX=P.x;safeZ=P.z;safeF=P.floor}
 /* footsteps by surface */
 if(act&&OPT.steps&&!P.ride&&!P.seat){const ph=Math.sin(P.stepT||0);const mv=(keys.has('KeyW')||keys.has('KeyS')||keys.has('KeyA')||keys.has('KeyD'));if(mv&&ph>0&&stepPhase<=0){const sf=SURF[P.floor]||SURF[1];const run=(keys.has('ShiftLeft')||keys.has('ShiftRight')||P.run);if(!(OPT.quiet&&false)){noiseB(.07,sf[0],(run?.05:.03)*sf[1],1.2,sf[2]);cap('[footsteps]')}}stepPhase=ph}
 /* dustP */
 dustP.visible=!!OPT.dust&&act;if(dustP.visible){dustT+=dt;const a=dpos;for(let i=0;i<DN;i++){const j=i*3;a[j]+=Math.sin(dustT*.3+dph[i])*.0015;a[j+1]+=Math.cos(dustT*.25+dph[i])*.001;a[j+2]+=Math.cos(dustT*.2+dph[i]*2)*.0015;let dx=a[j]-0,dz=a[j+2]-0;if(Math.abs(dx)>5||a[j+1]<0||a[j+1]>3||Math.abs(dz)>5){a[j]=(Math.random()-.5)*10;a[j+1]=Math.random()*3;a[j+2]=(Math.random()-.5)*10}}dAttr.needsUpdate=true;dustP.position.set(P.x,0,P.z)}
 /* time of day tint */
 if(OPT.tod){const m=G.min;let c='transparent';if(m<660)c=`rgba(255,200,120,${.07*(1-(m-540)/120)})`;else if(m>1080)c=`rgba(255,120,60,${Math.min(.14,.14*(m-1080)/120)})`;if(m>1200)c=`rgba(40,60,140,${Math.min(.18,.08+.1*(m-1200)/60)})`;todEl.style.background=c;todEl.style.display='block'}else todEl.style.display='none';
 /* weather overlay */
 if(OPT.weather!==wxMode){wxMode=OPT.weather;wxP=[];wxC.width=innerWidth/2;wxC.height=innerHeight/2;if(wxMode==='off')wxC.style.display='none';else{wxC.style.display='block';for(let i=0;i<(wxMode==='rain'?140:90);i++)wxP.push([Math.random()*wxC.width,Math.random()*wxC.height,Math.random()])}}
 if(wxMode!=='off'&&!(OPT.hc&&false)){wxX.clearRect(0,0,wxC.width,wxC.height);wxX.fillStyle=wxX.strokeStyle=wxMode==='rain'?'rgba(170,200,255,.55)':'rgba(255,255,255,.8)';wxP.forEach(p=>{if(wxMode==='rain'){p[1]+=380*dt*(.7+p[2]*.6);p[0]-=60*dt;wxX.fillRect(p[0],p[1],1,9)}else{p[1]+=45*dt*(.5+p[2]);p[0]+=Math.sin(t+p[2]*9)*14*dt;wxX.fillRect(p[0],p[1],2,2)}if(p[1]>wxC.height){p[1]=-10;p[0]=Math.random()*wxC.width}if(p[0]<0)p[0]=wxC.width})}
 /* ambience volume */
 /* touch-friendly use button */
})(extraUpdate);
let autoWasOn=false;
const bigBtn=document.createElement('style');bigBtn.textContent='@media(pointer:coarse){#bUse,#bRead{width:76px!important;height:76px!important;font-size:15px!important}}';document.head.appendChild(bigBtn);
['Bigger Use and Read buttons on touch screens'].forEach(Q5);
/* ---------- shelf gaps after taking a book ---------- */
const GAPS={};
const _ei6=extraInteract;extraInteract=function(h){
 if(h&&h.type==='wshelf'&&h.sb&&!shiftE){const key=h.sk+':'+h.sx.toFixed(2)+':'+h.sz.toFixed(2)+':'+h.sb.row+':'+h.sb.j;
  if(GAPS[key]){toast('This spot is empty. A copy of “'+GAPS[key].title+'” was taken from here.',3);return true}
  const had=P.inv.length;const r=_ei6(h);
  if(P.inv.length>had){const f=FLR[P.floor];const m=new THREE.Mesh(new THREE.BoxGeometry(h.sb.bw+.004,h.sb.bh,.03),new THREE.MeshBasicMaterial({color:0x140c06}));m.position.set(h.sb.pos[0],h.sb.pos[1],h.sb.pos[2]);m.rotation.y=h.sb.ry;f.g.add(m);GAPS[key]=h.sb.w}
  return r}
 return _ei6(h)};
const _ep6=extraPrompt;extraPrompt=function(h){const r=_ep6(h);if(h&&h.type==='wshelf'&&h.sb){const key=h.sk+':'+h.sx.toFixed(2)+':'+h.sz.toFixed(2)+':'+h.sb.row+':'+h.sb.j;if(GAPS[key])return'Empty spot<small>A copy of “'+esc(GAPS[key].title)+'” was taken from here</small><small><kbd>Shift</kbd>+<kbd>E</kbd> browse this stack</small>'}return r};
Q5('Empty gap left on the shelf after you take a world-library book');
/* ---------- pause menu extras ---------- */
const _pm2=openPauseMenu;openPauseMenu=function(){_pm2();const g=document.querySelectorAll('#panel .ios-g')[2];if(g){g.insertAdjacentHTML('afterbegin','<button class="ir" id="pmun"><span>Unstuck: back to my last safe spot</span><i>›</i></button><button class="ir" id="pmrec"><span>Personal records</span><i>›</i></button><button class="ir" id="pmcr"><span>Credits</span><i>›</i></button>');$('#pmun').onclick=()=>{closePanel(true);unstuck()};$('#pmrec').onclick=openRecords;$('#pmcr').onclick=openCredits}};
Q5('Unstuck, records and credits in the pause menu');

/* ---------- Release 1 mark ---------- */
const REL='Release 1';window.HB_RELEASE=REL;
(function(){const st=document.querySelector('#start .in');if(st){const d=document.createElement('div');d.style.cssText='margin-top:18px;font:600 12px Figtree,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#8e8e93';d.textContent=REL+' · Produced by Jack Orville Rose Jr.';st.appendChild(d)}
 document.title='Hollowbrook · Libraries of the World · '+REL})();
Q5('Release 1 mark on the start screen, credits and page title');
const _pm3=openPauseMenu;openPauseMenu=function(){_pm3();const h=document.querySelector('#panel .mut:last-child,#panel .ios-f');if(h)h.insertAdjacentHTML('beforeend','<div class="mut" style="text-align:center;margin-top:8px">Hollowbrook '+REL+' · Produced by Jack Orville Rose Jr.</div>')};
