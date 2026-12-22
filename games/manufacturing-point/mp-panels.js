// Produced by Jack Orville Rose Jr.
// Manufacturing Point — PANELS: every on-screen panel, alarm bar and text box in every mode can be moved, detached
// (floated), docked to an edge, collapsed, resized (shrunk) and faded. Point at the top edge of a panel (or turn on
// "Arrange") to get its toolbar. Layout is saved in localStorage (mp.panels). The "Hide UI" button hides every
// non-game menu, text and option so only the 3D view is left.
(function(){'use strict';
var PANELS=[
 ['#top','Top bar'],['#nav','Menu'],['#panel','Details panel'],['#alarmBar','Alarms'],['#caption','Caption'],['#hud','Steps / HUD'],['#ackCard','Alarm card'],
 ['#kp-ctl','Run controls'],['#kp-guide','Floor guide'],['#kp-story','Story'],['#kp-llbar','Campus bar'],['#qu-pl','Course box'],['#ll-cap','Case caption'],
 ['#ll-bar','Case controls'],['#ll-list','Case list'],['#ll-out','Case text'],['#ty-left','Tycoon left panel'],['#ty-panel','Tycoon panel'],['#ty-top','Tycoon top bar'],
 ['#ty-nav','Tycoon menu'],['#ty-msg','Tycoon messages'],['#kpn-sub','Subtitles'],['#kp-host','Host'],['#toasts','Messages'],['#viewName','View name'],
 ['#walkHint','Walk help'],['#mp-pipcap','Picture caption'],['#kp-tbtns','Tour buttons'],['#kp-ride','Ride box'],['#mini','Mini map']];
var SEL=PANELS.map(function(p){return p[0];}).join(',');
var NAME={};PANELS.forEach(function(p){NAME[p[0].slice(1)]=p[1];});
var HIDE=SEL+',#panelT,#hideHint,#kpn-btn,#kp-hudtog,#kp-modebtn,#mp-grip,#ty-tip,#ll-tip,#tip,#ll-scrub,#kp-rec,#kp-tbtns,#kp-joy,#mp-photo,#mp-nav,#ll-toast,#kpn-toast,#modeSeg';
var K='mp.panels',S={};try{S=JSON.parse(localStorage.getItem(K)||'{}')||{};}catch(e){S={};}
function save(){try{localStorage.setItem(K,JSON.stringify(S));}catch(e){}}
var PROPS=['position','left','top','right','bottom','width','height','max-width','max-height','min-width','min-height','overflow','opacity','transform','margin','z-index','columns'];
function clear(el){PROPS.forEach(function(p){el.style.removeProperty(p);});el.classList.remove('mpw-col','mpw-mod');}
function imp(el,p,v){if(el.style.getPropertyValue(p)!==String(v)||el.style.getPropertyPriority(p)!=='important')el.style.setProperty(p,v,'important');}
function apply(el){var st=S[el.id];if(!st)return;el.classList.add('mpw-mod');
 if(st.d){imp(el,'position','fixed');imp(el,'z-index','720');imp(el,'margin','0');
  var m={L:['8px','64px','auto','auto','none'],R:['auto','64px','8px','auto','none'],T:['50%','6px','auto','auto','translateX(-50%)'],B:['50%','auto','auto','8px','translateX(-50%)']}[st.d];
  if(st.d==='F'){imp(el,'left',st.x+'px');imp(el,'top',st.y+'px');imp(el,'right','auto');imp(el,'bottom','auto');imp(el,'transform','none');}
  else if(m){imp(el,'left',m[0]);imp(el,'top',m[1]);imp(el,'right',m[2]);imp(el,'bottom',m[3]);imp(el,'transform',m[4]);imp(el,'max-height','calc(100vh - 80px)');imp(el,'overflow','auto');}}
 if(st.w){imp(el,'width',st.w+'px');imp(el,'max-width','none');imp(el,'min-width','0');}
 if(st.h){imp(el,'height',st.h+'px');imp(el,'max-height','none');imp(el,'min-height','0');imp(el,'overflow','auto');}
 if(st.a!=null&&st.a<1)imp(el,'opacity',st.a);else el.style.removeProperty('opacity');
 el.classList.toggle('mpw-col',!!st.c);}
function applyAll(){for(var id in S){var el=document.getElementById(id);if(el)apply(el);}}
setInterval(applyAll,1000);
// ---------- toolbar ----------
var bar=null,cur=null,arrange=false,hideT=0;
function mkBar(){bar=document.createElement('div');bar.id='mpw-bar';bar.hidden=true;bar.setAttribute('role','toolbar');
 bar.innerHTML='<span class="mpw-n"></span><button type="button" data-w="move" title="Drag to move (detaches the panel)" aria-label="Move">✥</button>'+
 '<button type="button" data-w="col" title="Collapse / expand" aria-label="Collapse">▁</button><button type="button" data-w="size" title="Drag to resize (shrink or grow)" aria-label="Resize">⇲</button>'+
 '<button type="button" data-w="dock" title="Dock: float → left → right → top → bottom → default" aria-label="Dock">⧉</button>'+
 '<input type="range" min="15" max="100" step="5" data-w="op" title="Opacity" aria-label="Panel opacity"><button type="button" data-w="reset" title="Put this panel back" aria-label="Reset panel">↺</button>';
 document.body.appendChild(bar);
 bar.addEventListener('pointerenter',function(){clearTimeout(hideT);});bar.addEventListener('pointerleave',function(){soonHide();});
 bar.querySelector('[data-w=op]').addEventListener('input',function(e){if(!cur)return;st(cur).a=+e.target.value/100;apply(cur);save();});
 bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!cur)return;var w=b.dataset.w,s=st(cur);
  if(w==='col'){s.c=!s.c;}
  else if(w==='dock'){var order=['F','L','R','T','B',''];var i=order.indexOf(s.d||'');var nx=order[(i+1)%order.length];if(nx==='F'){var r=cur.getBoundingClientRect();s.x=Math.round(r.left);s.y=Math.round(r.top);}
   if(!nx){clear(cur);delete s.d;}else{clear(cur);s.d=nx;}toast('⧉ '+NAME[cur.id]+': '+({F:'floating',L:'docked left',R:'docked right',T:'docked top',B:'docked bottom'}[nx]||'back in its place'));}
  else if(w==='reset'){clear(cur);delete S[cur.id];save();place();return;}
  apply(cur);save();place();});
 bar.addEventListener('pointerdown',function(e){var b=e.target.closest('[data-w=move],[data-w=size]');if(!b||!cur)return;e.preventDefault();var el=cur,s=st(el),r=el.getBoundingClientRect(),x0=e.clientX,y0=e.clientY,mv=b.dataset.w==='move';
  if(mv&&s.d!=='F'){clear(el);s.d='F';s.x=Math.round(r.left);s.y=Math.round(r.top);if(s.w==null&&r.width)s.w=Math.round(r.width);apply(el);r=el.getBoundingClientRect();}
  var sx=s.x,sy=s.y,sw=r.width,sh=r.height;try{b.setPointerCapture(e.pointerId);}catch(x){}
  function mvF(ev){var dx=ev.clientX-x0,dy=ev.clientY-y0;if(mv){s.x=Math.round(Math.max(-sw+60,Math.min(innerWidth-60,sx+dx)));s.y=Math.round(Math.max(0,Math.min(innerHeight-30,sy+dy)));}
   else{s.w=Math.round(Math.max(120,sw+dx));s.h=Math.round(Math.max(36,sh+dy));}apply(el);place();}
  function up(){b.removeEventListener('pointermove',mvF);b.removeEventListener('pointerup',up);b.removeEventListener('pointercancel',up);save();}
  b.addEventListener('pointermove',mvF);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);});}
function st(el){return S[el.id]||(S[el.id]={a:1});}
function vis(el){if(!el||el.hidden)return false;var r=el.getBoundingClientRect();return r.width>8&&r.height>8&&getComputedStyle(el).visibility!=='hidden';}
function place(){if(!cur||!vis(cur)){bar.hidden=true;return;}var r=cur.getBoundingClientRect();bar.hidden=false;var bw=bar.offsetWidth||250;
 bar.style.left=Math.max(4,Math.min(innerWidth-bw-4,r.right-bw))+'px';bar.style.top=Math.max(2,Math.min(innerHeight-34,r.top-30<2?r.top+2:r.top-30))+'px';
 bar.querySelector('.mpw-n').textContent=NAME[cur.id]||cur.id;var s=S[cur.id];bar.querySelector('[data-w=op]').value=Math.round(((s&&s.a!=null)?s.a:1)*100);
 bar.querySelector('[data-w=col]').textContent=s&&s.c?'▔':'▁';}
function soonHide(){clearTimeout(hideT);hideT=setTimeout(function(){if(!arrange){bar.hidden=true;cur=null;}},900);}
var raf=0,lx=0,ly=0;
addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;lx=e.clientX;ly=e.clientY;if(raf)return;raf=requestAnimationFrame(function(){raf=0;hover(lx,ly,false);});},{passive:true});
addEventListener('pointerdown',function(e){if(arrange&&!e.target.closest('#mpw-bar,#mp-uictl'))hover(e.clientX,e.clientY,true);},true);
function hover(x,y,tap){if(!bar)return;if(document.body.classList.contains('mp-noui'))return;if(bar.contains(document.elementFromPoint(x,y)))return;
 var els=document.elementsFromPoint(x,y),hit=null;for(var i=0;i<els.length;i++){var c=els[i].closest&&els[i].closest(SEL);if(c){hit=c;break;}}
 if(hit){var r=hit.getBoundingClientRect();if(arrange||tap||y-r.top<26){clearTimeout(hideT);if(cur!==hit){cur=hit;}place();return;}}
 if(cur&&!bar.hidden)soonHide();}
// ---------- Hide UI / Arrange / Reset cluster ----------
var ctl=null;
function mkCtl(){ctl=document.createElement('div');ctl.id='mp-uictl';ctl.innerHTML='<button type="button" data-u="hide" title="Hide every menu, text box and option — only the game stays on screen (click again to show)">👁 Hide UI</button>'+
 '<button type="button" data-u="arr" title="Arrange: tap or point at any panel to move, dock, collapse, resize or fade it">✥ Arrange</button><button type="button" data-u="reset" title="Put every panel back where it started">↺ Layout</button>';
 document.body.appendChild(ctl);
 ctl.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var u=b.dataset.u;
  if(u==='hide'){var on=!document.body.classList.contains('mp-noui');document.body.classList.toggle('mp-noui',on);b.textContent=on?'👁 Show UI':'👁 Hide UI';b.setAttribute('aria-pressed',on);if(on&&bar){bar.hidden=true;}}
  else if(u==='arr'){arrange=!arrange;document.body.classList.toggle('mpw-arr',arrange);b.classList.toggle('on',arrange);b.setAttribute('aria-pressed',arrange);if(!arrange&&bar){bar.hidden=true;cur=null;}else toast('✥ Arrange on — tap or point at a panel for its toolbar');}
  else if(u==='reset'){for(var id in S){var el=document.getElementById(id);if(el)clear(el);}S={};save();if(bar)bar.hidden=true;toast('↺ All panels are back in their places');}});}
function toast(t){try{if(window.SIM&&SIM.toast)SIM.toast(t);}catch(e){}}
window.MPPanels={reset:function(){S={};save();},state:function(){return S;},hideUI:function(on){document.body.classList.toggle('mp-noui',on!==false);}};
function init(){mkBar();mkCtl();applyAll();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
// CSS for the hide-all class, built from the same panel list
var css=document.createElement('style');css.textContent='body.mp-noui :is('+HIDE+'),body.mp-noui .lbl,body.mp-noui #ll-cap,body.mp-noui #qu-pl{display:none!important}';document.head.appendChild(css);
})();
