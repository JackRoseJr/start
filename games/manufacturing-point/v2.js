// Produced by Jack Orville Rose Jr.
/* Manufacturing Point 2.0: folds the view settings away in the left menu, steps graphics down on slow computers, and adds the way back to a game library. */
(function(){'use strict';
const S=window.SIM,$=q=>document.querySelector(q);if(!S)return;
let lib=/[?&]library\b/.test(location.search);try{if(lib)sessionStorage.setItem('mp.lib','1');else lib=sessionStorage.getItem('mp.lib')==='1';}catch(e){}
if(lib){const st=$('#kp-start');if(st){const inFrame=parent!==window,a=document.createElement('a');a.id='v2-lib';a.href='../../';a.textContent='← Library';a.onclick=e=>{if(inFrame){e.preventDefault();parent.postMessage({type:'library:exit'},location.origin);}};st.appendChild(a);}
 /* the library's own floating Back button would sit on top of the game's menus */
 if(parent!==window)try{parent.postMessage({type:'library:back',show:false},location.origin);}catch(e){}}
function fold(){const nav=$('#nav');if(!nav||$('#v2-view'))return;const h=[...nav.querySelectorAll('h5')].find(x=>x.textContent.trim()==='Plants');if(!h)return;const d=document.createElement('details');d.id='v2-view';d.innerHTML='<summary>View and tools</summary>';let o=false;try{o=localStorage.getItem('mp.v2.view')==='1';}catch(e){}d.open=o;d.ontoggle=()=>{try{localStorage.setItem('mp.v2.view',d.open?'1':'0');}catch(e){}};
 while(nav.firstChild&&nav.firstChild!==h)d.appendChild(nav.firstChild);nav.insertBefore(d,h);}
/* the weather and camera extras are added a little later by another script: fold those in too */
const more=()=>{const nav=$('#nav'),d=$('#v2-view');if(!nav||!d)return;const w=[...nav.querySelectorAll('h5')].find(h=>/^Weather/.test(h.textContent.trim())&&!d.contains(h));if(!w)return;let n=w;while(n.parentNode!==nav)n=n.parentNode;const one=n!==w,h=n;do{const x=n.nextSibling;d.appendChild(n);n=x;}while(!one&&n&&n.tagName!=='H5'&&n.id!=='navPlants');};
/* sound buttons join the other small controls instead of floating over the panels */
function dock(){const c=$('#mp-uictl'),m=$('#mp-snd'),k=$('#kpn-btn');if(!c)return;if(k&&k.parentNode!==c)c.prepend(k);if(m&&m.parentNode!==c)c.prepend(m);}dock();
setTimeout(()=>{fold();more();dock();},900);if(window.MPLoad&&MPLoad.learn)Promise.resolve(document.readyState).then(()=>{const t=setInterval(()=>{if($('#kpn-btn')){dock();clearInterval(t);}},700);});[2500,6000,12000].forEach(t=>setTimeout(more,t));
/* graphics start at a level chosen for this computer; if it stays slow, step down once or twice. A level the player picks is never touched. */
let low=0,n=0,last=0,picked=false;document.addEventListener('change',e=>{if(e.target.id==='qSel')picked=true;},true);document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-act="quality"],[data-sb="qual"]'))picked=true;},true);
(function tick(t){requestAnimationFrame(tick);n++;if(!last)last=t;if(t-last<3000)return;const fps=n*1000/(t-last);n=0;last=t;
 if(picked||document.hidden||!S.view||!$('#loader').classList.contains('done')||(!$('#kp-start').hidden)||S.gfxKept)return;
 low=fps<24?low+1:0;if(low>=3){const L=['potato','low','high','ultra'],i=L.indexOf(S.quality);low=-3;if(i>0){S.view.setQuality(L[i-1]);S.toast('Graphics lowered to keep things smooth. You can change them under View and tools.');}}})(0);
})();
