(async()=>{const T=__T,w=ms=>new Promise(r=>setTimeout(r,ms));document.querySelector('#spl')&&document.querySelector('#spl').click();T.visitLib(-1);await w(2500);
const r={};T.openTBOS(2);await w(500);r.icons=document.querySelectorAll('.os .ic[data-i]').length;r.tip=document.querySelector('.os .ic[data-i="0"]').title.slice(0,80);
const t0=performance.now();await T.tbLoadAll();r.loadAll=Math.round(performance.now()-t0);
let bad=0,tot=0,figs=0;for(const id of Object.keys(T.TBK.cache)){const b=T.TBK.cache[id];for(const s of b.x){try{const h=T.renderMd(s[2],b);tot++;figs+=(h.match(/<img/g)||[]).length}catch(e){bad++;r.err=(r.err||'')+id+':'+e.message}}}r.render=[tot,bad,figs];
await T.tbRead(9,12);r.music=document.querySelectorAll('#osc img').length;r.title=document.querySelector('#ost').textContent;
await T.tbRead(2,40);r.m1=document.querySelector('#osc').innerText.slice(0,60);r.ans=document.querySelectorAll('#osc details').length;r.xr=document.querySelectorAll('#osc .xr').length;r.fr=document.querySelectorAll('#osc .fr').length;
document.querySelector('.os .tabs button[data-t=gl]').click();await w(300);r.gl=document.querySelectorAll('#osnl div').length;
await T.tbRead(7,10);r.qz=getComputedStyle(document.querySelector('#osqz')).display;document.querySelector('#osqz').click();r.qzbtn=document.querySelectorAll('.qz button').length;
document.querySelector('#osbm').click();await w(400);r.bm=document.querySelector('#osbm').className;
document.querySelector('#osst').click();r.set=document.querySelectorAll('#ospop select').length;
await T.tbSearchAll();await w(300);const q=document.querySelector('#osq');q.value='energy';q.dispatchEvent(new Event('input'));await w(600);r.all=document.querySelectorAll('#osnl .sr').length;
return r})()
