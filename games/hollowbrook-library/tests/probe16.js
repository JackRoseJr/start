(async()=>{const T=__T,w=ms=>new Promise(r=>setTimeout(r,ms));document.querySelector('#spl')&&document.querySelector('#spl').click();T.visitLib(0);await w(3000);
const r={fl:T.P.floor};const f=T.FLR[T.P.floor];const ps=f.px.filter(p=>p.userData.type==='wshelf');r.n=ps.length;r.sk=ps.filter(p=>p.userData.sk).length;r.spr=Object.keys(T.SPR).length;
let ok=0,tried=0,sample=null;
for(const p of ps.slice(0,30)){const d=p.userData;const c=Math.cos(d.sry),s=Math.sin(d.sry);
 for(let a=-.8;a<=.8;a+=.1)for(let y=.4;y<1.9;y+=.1){tried++;const lx=a*(d.sw-.1)/2,nz=d.sd/2+.2;const pt={x:d.sx+lx*c+Math.sin(d.sry)*nz,y:d.sy+.05+y,z:d.sz-lx*s+Math.cos(d.sry)*nz};const sl=T.shelfSlot(Object.assign({},d,{pt}));if(sl){ok++;if(!sample)sample={t:sl.w.title,pos:sl.pos,bw:sl.bw,bh:sl.bh}}}}
r.slots=[ok,tried];r.sample=sample;
/* full path via extraPrompt/extraInteract */
const p0=ps.find(p=>p.userData.sk);const d=p0.userData;let found=null;
for(let a=-.9;a<=.9&&!found;a+=.02)for(let y=.3;y<1.9&&!found;y+=.04){const lx=a*(d.sw-.1)/2,nz=d.sd/2+.2;const c=Math.cos(d.sry),s=Math.sin(d.sry);const pt={x:d.sx+lx*c+Math.sin(d.sry)*nz,y:d.sy+.05+y,z:d.sz-lx*s+Math.cos(d.sry)*nz};const h=Object.assign({},d,{type:'wshelf',pt});const pr=T.extraPrompt(h);if(h.sb){found={pr,h}}}
if(found){r.prompt=found.pr.replace(/<[^>]*>/g,' ').slice(0,160);r.box=T.hoverBox.visible;const n0=T.P.inv.length;const ret=T.extraInteract(found.h);r.take=[ret,n0,T.P.inv.length]}
return r})()
