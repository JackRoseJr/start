(async()=>{const T=__T,w=ms=>new Promise(r=>setTimeout(r,ms));document.querySelector('#spl')&&document.querySelector('#spl').click();T.visitLib(-1);await w(2500);
const r={},P=()=>document.getElementById('panel').textContent;
r.o5=T.O5.length;
T.openRebind();r.rebind=document.querySelectorAll('#panel [data-k]').length;
T.openRecords();r.rec=P().slice(0,60);
T.openRecap();r.recap=P().slice(0,60);
T.openCredits();r.cred=P().slice(0,50);
T.openOpts();r.opts=document.querySelectorAll('#panel [data-c2],#panel [data-sel2]').length;
T.openStats();r.stats=/Average frame/.test(P());
T.openQuests();r.quests=/Missing Volume/.test(P());
T.openPauseMenu();r.pause=/Unstuck/.test(P());
return r})()
