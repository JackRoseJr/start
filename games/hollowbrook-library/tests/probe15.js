(async()=>{const T=__T,w=ms=>new Promise(r=>setTimeout(r,ms));document.querySelector('#spl')&&document.querySelector('#spl').click();T.visitLib(-1);await w(2500);
const r={};const f=T.FLR[7];r.tw=T.TWF[7];r.spots=T.TBK.spots;r.pos=T.TBD.map(a=>a.join(','));
r.desks=T.TBD.length;r.px=f.px.filter(p=>p.userData.type==='tbpc').length;
/* overlaps with other collision boxes */
const mine=T.TBD.map(([x,z])=>[x-1.25,x+1.25,z-.6,z+.6]);const ov=[];f.col.forEach(c=>{mine.forEach((m,i)=>{if(!(c[1]<=m[0]||c[0]>=m[1]||c[3]<=m[2]||c[2]>=m[3])){const same=Math.abs((c[1]-c[0])-2.5)<.01&&Math.abs((c[3]-c[2])-1.2)<.01;if(!same)ov.push([i,c.map(v=>+v.toFixed(1))])}})});r.ov=ov;
const t0=performance.now();await T.tbLoad();r.load=Math.round(performance.now()-t0);r.books=T.TBK.books.map(b=>b.id+':'+b.x.length);
let bad=0,tot=0,len=0;const t1=performance.now();for(const b of T.TBK.books)for(const s of b.x){try{const h=T.renderMd(s[2]);len+=h.length;tot++;if(/\$[^$]*\\[a-z]+/.test(h.replace(/<[^>]*>/g,''))&&bad<3){}}catch(e){bad++;r.err=(r.err||'')+b.id+':'+s[0]+':'+e.message+'|'}}r.render=[tot,bad,Math.round(performance.now()-t1)];
T.openTBOS(2);await w(1500);r.icons=document.querySelectorAll('.os .ic').length;document.querySelectorAll('.os .ic')[3].click();await w(300);r.txt=document.querySelector('#osc').innerText.slice(0,120);r.nav=document.querySelectorAll('#osnl div').length;
const q=document.querySelector('#osq');q.value='energy';q.dispatchEvent(new Event('input'));await w(500);r.sr=document.querySelectorAll('#osnl div').length;
document.querySelector('#osn').click();await w(200);r.next=document.querySelector('#ost').textContent;
return r})()
