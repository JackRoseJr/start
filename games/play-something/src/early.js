/* Runs in every game before its own code. */
(function(){
/* the 3D card table arrives on the house deck; an older deck or background choice is one tap away in Cards and table */
try{if(localStorage.getItem('deck.t3v')!=='1'){var dq=JSON.parse(localStorage.getItem('deck.v1')||'null');if(dq&&(dq.t!=='classic'||dq.bg!=='default')){dq.t='classic';dq.bg='default';dq.v6=1;localStorage.setItem('deck.v1',JSON.stringify(dq))}localStorage.setItem('deck.t3v','1')}}catch(x){}

if(window.__qaEarly)return;window.__qaEarly=1;
/* 3D stays 3D.  Ask for a fast surface first; when the browser only has a slow one (no graphics chip, or it has just been restarted)
   take that and let the engine draw smaller pictures, instead of going back to the old flat look.  A game that you leave stays loaded
   but hidden: it hands its graphics memory back until you return, so many open games no longer push each other off the chip. */
var GLS=[],now=function(){return performance.now()};
window.__ctx=function(cv,o){var g=null,k,a={};for(k in o)a[k]=o[k];a.failIfMajorPerformanceCaveat=true;try{g=cv.getContext('webgl2',a)}catch(e){}
 if(!g){a.failIfMajorPerformanceCaveat=false;try{g=cv.getContext('webgl2',a)}catch(e){}if(g)window.__softgl=1}
 if(g)GLS.push({c:cv,g:g,x:g.getExtension('WEBGL_lose_context'),z:0});return g};
function doze(){GLS=GLS.filter(function(q){return q.c.isConnected});GLS.forEach(function(q){if(!q.z&&q.x&&!q.g.isContextLost()){q.z=1;try{q.x.loseContext()}catch(e){}}})}
function rouse(){GLS.forEach(function(q){if(q.z){q.z=0;try{q.x.restoreContext()}catch(e){}}})}
var dz=0;['__hide','__show'].forEach(function(n,i){var f=window[n];window[n]=function(){clearTimeout(dz);if(i)rouse();else dz=setTimeout(doze,500);return f&&f.apply(this,arguments)}});
/* never pass a negative radius to canvas (crashed Chinese Checkers) */
var C=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;
if(C){var arc=C.arc;C.arc=function(x,y,r,a,b,c){return arc.call(this,x,y,r<0?0:r,a,b,c)};
 var rg=C.createRadialGradient;C.createRadialGradient=function(x0,y0,r0,x1,y1,r1){return rg.call(this,x0,y0,r0<0?0:r0,x1,y1,r1<0?0:r1)}}
/* biggest card a table may use: grows with the screen, never below the old size */
window.__cwx=function(n){if(innerWidth<760)return n;var h=innerHeight,c=window.__cur;if(h<480&&n<90)return Math.round(n*.72);return Math.max(n,Math.round(c==='war'?h*.165:c==='acesup'?h*.15:c==='gin'||c==='oldmaid'||c==='gofish'?h*.138:n===96?h*.17:h*.21))};
/* audio: remember contexts so they can sleep with the tab and wake on touch */
var list=window.__qaAudio=[];
['AudioContext','webkitAudioContext'].forEach(function(n){var A=window[n];if(!A||!window.Reflect)return;
 var W=function(o){var c=Reflect.construct(A,o===undefined?[]:[o],new.target||W);list.push(c);return c};
 W.prototype=A.prototype;Object.setPrototypeOf(W,A);window[n]=W;});
var P=(window.BaseAudioContext&&window.AudioContext)&&window.AudioContext.prototype;
if(P&&P.suspend){var s=P.suspend,r=P.resume;P.suspend=function(){this.__held=1;return s.call(this)};P.resume=function(){this.__held=0;return r.call(this)};
 var slept=[];
 document.addEventListener('visibilitychange',function(){
  if(document.hidden){list.forEach(function(c){if(c.state==='running'){slept.push(c);s.call(c)}})}
  else{slept.splice(0).forEach(function(c){if(!c.__held)r.call(c)})}});
 document.addEventListener('pointerdown',function(){list.forEach(function(c){if(c.state==='suspended'&&!c.__held)r.call(c)})},true);
}
})();
