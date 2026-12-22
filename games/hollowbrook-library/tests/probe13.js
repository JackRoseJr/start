(async()=>{const T=__T,e=[];const w=ms=>new Promise(r=>setTimeout(r,ms));
document.querySelector('#spl')&&document.querySelector('#spl').click();
for(const f of ['openStats','openTravel','openQuests','openAch','openHelp','openLog','openOpts']){try{T[f]();const t=document.querySelector('#pbody').innerText.length;T.closePanel(false);e.push(f+':'+t)}catch(x){e.push(f+' ERR '+x.message)}}
await w(1500);
let b=T.BKM[0];let before=Object.keys(T.S2.coll).length;try{T.pickBkm(b.px)}catch(x){e.push('pick '+x.message)}
return {n4:T.J4.length,list:T.J4.join('|').length,n:T.J5.length,bk:T.BKM.length,coll:[before,Object.keys(T.S2.coll).length],ach:T.ACH.length,dist:T.S2.dist,e}})()
