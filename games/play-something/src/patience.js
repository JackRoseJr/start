/* Solitaire by hand: cards are clicked and dragged. A tap never plays a card unless "Tap to move" is switched on
   (in the game menu, or under Cards and table). Stock piles, face-down cards, keys and the controller work as before.
   The setting is kept in deck.tapmove: 'on' or 'off' (the default). */
(function(){
var W=window,D=document,cur=W.__cur||'',$=function(i){return D.getElementById(i)},T=null;
var OWN='klondike freecell'.split(' '),KIT='spider yukon thieves scorpion bakers canfield eightoff castle calc simon'.split(' '),CLICK='golf acesup pyramid tripeaks accordion'.split(' ');
var fam=OWN.indexOf(cur)>=0?'own':KIT.indexOf(cur)>=0?'kit':CLICK.indexOf(cur)>=0?'click':'';
T=$('table');if(!fam||!T||W.__pspat)return;W.__pspat=1;
function on(){try{return localStorage.getItem('deck.tapmove')==='on'}catch(e){return false}}
function put(v){try{localStorage.setItem('deck.tapmove',v?'on':'off')}catch(e){}apply()}
function apply(){var v=on();D.documentElement.classList.toggle('ps-drag',!v);
 var r=$('pstap');if(r)[].forEach.call(r.querySelectorAll('button'),function(b){var s=(b.dataset.tap==='1')===v;b.classList.toggle('sel',s);b.setAttribute('aria-pressed',s)});
 var k=$('menu')&&$('menu').querySelector('.seg[data-k=smart]');if(k)[].forEach.call(k.children,function(b){b.classList.toggle('sel',b.dataset.v===String(v))})}
W.__pstap={on:on,put:put};
function say(s){if(typeof W.toast==='function'){W.toast(s);return}var e=$('toast');if(!e)return;e.textContent=s;e.classList.add('on');clearTimeout(say.t);say.t=setTimeout(function(){e.classList.remove('on')},1700)}
var told=0;function tell(){if(told++<3)say('Click and drag the card to move it')}
function card(t){return t&&t.closest&&t.closest('.card,.cd')}
function busy(){return !!D.querySelector('#menu.on,#modal.on,#picker.on')}
/* may this card be played by hand? stock and face-down cards still answer to a tap, and so does every card while a wild card is being placed */
function playable(el){
 try{if(fam!=='click')return !el.classList.contains('down')&&!D.querySelector('#bWild.on');return !!pick(el)}catch(e){return false}}

/* ---- games that only knew taps ---- */
function box(e){var r=e.getBoundingClientRect();return{l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height}}
function onto(a,e,grow){if(!e)return 0;var b=box(e),g=(grow||.25)*b.w;b.l-=g;b.r+=g;b.t-=g;b.b+=g;var w=Math.min(a.r,b.r)-Math.max(a.l,b.l),h=Math.min(a.b,b.b)-Math.max(a.t,b.t);return w>0&&h>0?w*h/(a.w*a.h||1):0}
function best(a,L){var m=.22,r=null;L.forEach(function(x){var v=onto(a,x[0],.05);if(v>m){m=v;r=x}});return r}
function all(s){return[].slice.call(T.querySelectorAll(s))}
var PICK={
 golf:function(el){if(el.classList.contains('down')||el.classList.contains('covered')||!el.dataset.id)return null;var me=box(el);if(onto(me,$('wasteSlot'),0)>.3||onto(me,$('stockSlot'),0)>.3)return null;
  return{drop:function(a){if(onto(a,$('wasteSlot'))<.12)return false;var was=el.style.transform;el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));return el.style.transform!==was}}},
 acesup:function(el){var G=W.G,d=el.dataset;if(!G||G.over)return null;
  if(d.res!==''&&d.res!=null){var r=+d.res;return{drop:function(a){var L=all('.pile[data-slot]').filter(function(p){return !G.cols[+p.dataset.slot].length}),b=best(a,L.map(function(p){return[p]}));if(!b)return false;G.sel=-1;G.selR=r;W.tapCol(+b[0].dataset.slot);return true}}}
  if(d.col===''||d.col==null||d.top!=='1')return null;var i=+d.col;
  return{drop:function(a){var free=all('.pile[data-slot]').filter(function(p){return !G.cols[+p.dataset.slot].length}).concat(all('.pile[data-rs]').filter(function(p){return !G.res[+p.dataset.rs]})),b=best(a,free.map(function(p){return[p]}));
   if(b){G.selR=-1;G.sel=i;if(b[0].dataset.rs!=null)W.tapRes(+b[0].dataset.rs);else W.tapCol(+b[0].dataset.slot);return true}
   if(W.removable(i)){G.sel=G.selR=-1;W.tapCol(i);return true}
   say('That card can’t be removed');return false}}},
 pyramid:function(el){var S=W.S,d=el.dataset;if(!S||d.a!=='c'&&d.a!=='w'||/\b(dim|shade|empty)\b/.test(el.className))return null;
  return{drop:function(a,far){var me=d.a==='w'?S.w[S.w.length-1]:S.py[+d.r][+d.i],A=Object.assign({},d);
   if(me&&me.r===13){if(!far)return false;S.sel=null;W.K.G.act(A);return true}
   var b=best(a,all('.cd[data-a=c]:not(.dim):not(.shade),.cd[data-a=w]').filter(function(e){return e!==el}).map(function(e){return[e]}));if(!b)return false;var B=Object.assign({},b[0].dataset);S.sel=null;W.K.G.act(A);W.K.G.act(B);if(S.sel)W.K.G.act(A);return true}}},
 tripeaks:function(el){var d=el.dataset;if(d.a!=='t'||el.classList.contains('back'))return null;
  return{drop:function(a){var w=all('.cd:not(.back):not(.empty):not(.pack)').filter(function(e){return !e.dataset.a})[0];if(onto(a,w)<.12)return false;W.K.G.act(Object.assign({},d));return true}}},
 accordion:function(el){var S=W.S,d=el.dataset;if(d.a!=='p')return null;var i=+d.i;
  return{drop:function(a){var b=best(a,all('.cd[data-a=p]').filter(function(e){return e!==el}).map(function(e){return[e]}));if(!b)return false;var j=+b[0].dataset.i;if(W.targets(i).indexOf(j)<0){say('Only onto a match, one or three to the left');return false}S.sel=-1;W.K.G.act({a:'p',i:i});W.K.G.act({a:'p',i:j});return true}}}
};
function pick(el){return PICK[cur]?PICK[cur](el):null}

var d=null,hold=0;
D.addEventListener('pointerdown',function(e){
 d=null;if(on()||!e.isTrusted||e.button>0||busy())return;var el=card(e.target);if(!el||!T.contains(el)||!playable(el))return;
 d={el:el,x:e.clientX,y:e.clientY,id:e.pointerId,go:false};
 if(fam==='click'){d.job=pick(el);d.tr=el.style.transform;d.z=el.style.zIndex;d.pos=el.style.position;d.k=el.offsetWidth?el.getBoundingClientRect().width/el.offsetWidth:1}
},true);
D.addEventListener('pointermove',function(e){
 if(!d||e.pointerId!==d.id)return;var x=e.clientX-d.x,y=e.clientY-d.y;if(!d.go&&Math.hypot(x,y)<8)return;
 if(!d.go){d.go=true;if(fam==='click'){d.el.classList.add('drag');d.el.style.transition='none';d.el.style.zIndex=3000;if(getComputedStyle(d.el).position==='static')d.el.style.position='relative';try{T.setPointerCapture(d.id)}catch(z){}}}
 if(fam==='click'){e.preventDefault();var m=/translate\((-?[\d.]+)px, ?(-?[\d.]+)px\)/.exec(d.tr||'');d.el.style.transform='translate('+((m?+m[1]:0)+x/(d.k||1))+'px,'+((m?+m[2]:0)+y/(d.k||1))+'px)'}
},true);
function end(e){
 var k=d;if(!k||e.pointerId!==k.id)return;d=null;
 if(!k.go){if(e.type==='pointerup'){hold=Date.now();if(fam!=='click'){e.stopImmediatePropagation();T.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,pointerId:k.id}))}tell()}return}
 hold=Date.now();if(fam!=='click')return;
 var a=box(k.el),far=Math.hypot(e.clientX-k.x,e.clientY-k.y)>a.w*.8,ok=false;
 k.el.classList.remove('drag');if(e.type==='pointerup')try{ok=k.job.drop(a,far)}catch(z){}
 if(k.el.isConnected){k.el.style.transition='';k.el.style.zIndex=k.z;k.el.style.position=k.pos;if(!ok)k.el.style.transform=k.tr}
}
D.addEventListener('pointerup',end,true);D.addEventListener('pointercancel',end,true);
/* the click that follows a tap or a drag must not play the card */
D.addEventListener('click',function(e){if(fam==='click'&&e.isTrusted&&e.detail>0&&Date.now()-hold<400&&T.contains(e.target)){e.stopImmediatePropagation();e.preventDefault()}},true);

/* ---- the switch in the menu ---- */
var M=$('menu');
function row(){if(!M||!M.classList.contains('on')||fam==='kit'||$('pstap'))return;var w=M.querySelector('.mwrap');if(!w)return;
 var r=D.createElement('div');r.id='pstap';r.className='acc';r.innerHTML='<div class="row"><div class="lab"><b>Tap to move</b><small>Off: click and drag every card yourself. On: a tap plays it for you.</small></div><div class="seg"><button type="button" data-tap="1">On</button><button type="button" data-tap="0">Off</button></div></div>';
 r.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;e.stopPropagation();put(b.dataset.tap==='1')});
 var at=w.querySelector('.acc');if(!at){at=w.querySelector('.howbtn');at=at?at.nextSibling:w.querySelector('h2,.row')}while(at&&at.parentNode!==w)at=at.parentNode;w.insertBefore(r,at||null);apply()}
if(M){new MutationObserver(function(){row();if(fam==='kit')apply()}).observe(M,{childList:true,attributes:true,attributeFilter:['class']});row();
 /* the ten games that had this switch keep their own row; the game itself always stays ready to answer a tap */
 M.addEventListener('click',function(e){var b=e.target.closest('.seg[data-k=smart] button');if(!b)return;var v=b.dataset.v==='true';if(!v){e.stopPropagation();e.preventDefault()}put(v);setTimeout(apply,0)},true)}
apply();
})();
