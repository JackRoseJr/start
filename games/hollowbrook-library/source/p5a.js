/* ================= PART 5A: SHARED HELPERS + STAIR MAP MARKERS =================
   Produced by Jack Orville Rose Jr. Square edges only. */
const SPF=[];const F2=n=>{if(!SPF.includes(n))SPF.push(n)};
MAT.led=basic({color:0xffd9a0});MAT.ledR=basic({color:0xff3a2a});MAT.ledG=basic({color:0x40e070});MAT.glow=basic({color:0xbfe0ff});MAT.runner=lam(0x7a1f1f);MAT.mat=lam(0x18181a);MAT.cream=lam(0xe9e0c8);
const TXC={};const tx=(k,w,h,fn)=>TXC[k]||(TXC[k]=canvasTex(w,h,fn));
const txt=(t,w=256,h=64,bg='#1d3a2e',fg='#ecd18c',px=30)=>tx('t|'+t+'|'+bg+fg+px+w+h,w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=`700 ${px}px Figtree,Arial,sans-serif`;g.textAlign='center';g.fillText(t,w/2,h/2+px/3)});
const arrowTx=(deg,bg='#1d3a2e',fg='#ffd24a')=>tx('a|'+deg+bg+fg,128,128,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.save();g.translate(64,64);g.rotate(deg*Math.PI/180);g.fillStyle=fg;g.beginPath();g.moveTo(0,-46);g.lineTo(38,-4);g.lineTo(14,-4);g.lineTo(14,44);g.lineTo(-14,44);g.lineTo(-14,-4);g.lineTo(-38,-4);g.closePath();g.fill();g.restore()});
/* map markers for the stair tower */
function mapStairs(g,sc,big){const t=TWF[P.floor];if(!t)return;const X=x=>(x+30)*sc,Z=z=>(z+22)*sc;g.strokeStyle='#ffb347';g.lineWidth=big?2:1;g.strokeRect(X(t.x-3.5),Z(t.z-3.5),7*sc,7*sc);g.fillStyle='rgba(255,179,71,.25)';g.fillRect(X(t.x-3.5),Z(t.z-3.5),7*sc,7*sc);if(big){g.fillStyle='#ffb347';g.font='600 13px Figtree, sans-serif';g.textAlign='center';g.fillText('Stairs',X(t.x),Z(t.z)+4)}}
F2('Stairs marked on the floor plan and mini-map');
const _dmF=drawMapF;drawMapF=function(g,sc,big){_dmF(g,sc,big);mapStairs(g,sc,big)};
const _dm=drawMap;drawMap=function(g,sc,big){_dm(g,sc,big);if(P.floor===1)mapStairs(g,sc,big)};
