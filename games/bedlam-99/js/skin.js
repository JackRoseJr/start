/* Paints each brawler's skin, face and gear, and builds the body material. */
'use strict';
const V3=THREE.Vector3,Q4=THREE.Quaternion;
function rng(s){let a=s>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hx=c=>{c=c.replace('#','');if(c.length===3)c=c.replace(/./g,'$&$&');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]};
const mixc=(a,b,t)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const alpha=(c,a)=>{const h=hx(c);return`rgba(${h[0]},${h[1]},${h[2]},${a})`};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};

const COVERS=['singlet','tank','tee','polo','longsleeve','jersey','croptop','turtleneck','hoodie'];
/* the layers a look wears on its torso, inside out */
function topLayers(l){const u=+l.fem&&!COVERS.includes(l.top)&&!['tank','tee','bandeau'].includes(l.under||'none')?'bandeau':l.under||'none';const a=[];if(u!=='none')a.push(Object.assign({},l,{top:u,topC:l.underC||'#17171a',topC2:l.underC2||'#f2ede2',topPat:l.underPat||'plain'}));if(l.top!=='none')a.push(l);return a}
const lowOf=l=>({cargo:'pants',kilt:'longtrunks',skirt:'longtrunks'}[l.low]||l.low);
function bodyParams(l0){ // what the sculptor needs to know about a look
  const l=Object.assign({},l0,{low:lowOf(l0)});
  const g=[],a=(on,A,B,th,o={})=>g.push(Object.assign({on,a:A,b:B,th},o));
  const T={singlet:[.96,1.40,.004],tank:[.97,1.47,.007,{wr:.0025}],tee:[.97,1.53,.009,{slv:.15,wr:.004}],polo:[.97,1.54,.010,{slv:.16,wr:.003}],longsleeve:[.97,1.54,.003,{slv:.535}],waistcoat:[.96,1.47,.014,{open:.022}],vest:[.95,1.49,.017,{open:.075,wr:.002}],bib:[.97,1.36,.012,{wr:.002}],jersey:[.94,1.53,.014,{slv:.19,wr:.006}],croptop:[1.16,1.51,.009,{slv:.10,wr:.003}],turtleneck:[.97,1.57,.004,{slv:.535}],hoodie:[.95,1.555,.016,{slv:.53,wr:.006}],mesh:[.97,1.53,.0015,{slv:.30}],bandeau:[1.25,1.415,.005]};
  for(const q of topLayers(l)){const t=T[q.top];if(t)a('torso',t[0],t[1],t[2],t[3])}
  const L={trunks:[.90,1.045,.004],longtrunks:[.76,1.045,.004],shorts:[.60,1.05,.013,{wr:.005}],tights:[.10,1.05,.003],pants:[.075,1.05,.016,{wr:.008,puff:.018}],jeans:[.07,1.05,.010,{wr:.0055,puff:.012}]}[l.low];
  a('leg',L[0],L[1],L[2],L[3]);if(l.belt||l.low==='jeans')a('leg',1.018,1.052,L[2]+.007);
  const covered=l.low==='pants'||l.low==='jeans';
  const B={western:[-.1,.33,.013],tall:[-.1,.37,.009],work:[-.1,covered?.13:.25,.014],sneaker:[-.1,.105,.010],kick:[-.1,.47,.017]}[l.boots];if(B&&!(covered&&l.boots==='tall'))a('leg',B[0],B[1],B[2]);else if(B)a('leg',-.1,.12,.012);
  if(+l.knee)a('knee',0,0,.017);if(+l.elbow)a('arm',.225,.345,.012);
  if(l.wrist==='tape')a('arm',.47,.545,.0035);if(l.wrist==='band')a('arm',.475,.54,.010);if(l.wrist==='long')a('arm',.35,.545,.004);
  if(l.glove==='full')a('arm',.50,.80,.004);if(l.glove==='fingerless')a('arm',.505,.635,.0035);
  const masked=l.mask!=='none';
  return{mus:l.mus,fat:l.fat,sh:l.sh,hip:l.hip,fem:+l.fem,arm:l.arm,leg:l.leg,neck:l.neck,jaw:l.jaw,nose:l.nose,...Object.fromEntries(DNAK.filter(k=>+l[k]).map(k=>[k,+l[k]])),brow:l.brow,cheek:l.cheek,garments:g,hair:masked&&!l.mh||['rain','cowboy','tophat','helmet'].includes(l.hat)&&['short','flat','spikes','undercut','topknot','mohawk','ring'].includes(l.hair)?'none':l.hair,hatcut:['cap','rain','cowboy','beanie','hardhat','miner','tophat','helmet','bandana'].includes(l.hat),gear:l.gear||'none',over:l.over&&l.over!=='none'&&l.over!=='cape'?l.over:null,skirt:l0.low==='kilt'?'kilt':l0.low==='skirt'?'skirt':null,beard:masked&&!l.mh?0:+l.beard,stache:masked&&!l.mh?0:+l.stache,hat:l.hat==='none'?null:l.hat}}

/* ----- original logos, drawn in a -1..1 box ----- */
function logo(c,n,col,x,y,s,l){if(n==='none')return;c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.lineWidth=.12;
  const P=(p,f=1)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));if(f){c.closePath();c.fill()}else c.stroke()},O=(x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,7);f?c.fill():c.stroke()};
  switch(n){
  case'piston':c.fillRect(-.55,-.9,1.1,.62);c.save();c.globalCompositeOperation='destination-out';c.restore();P([[-.16,-.28],[.16,-.28],[.24,.5],[-.24,.5]]);O(0,.62,.3,1);for(const a of[-1,1])P([[a*.7,-.9],[a*1,-1],[a*.95,-.1],[a*.7,-.25]]);break;
  case'wheel':c.lineWidth=.3;O(0,0,.8);O(0,0,.28,1);for(let i=0;i<8;i++){const a=i*.785;O(Math.cos(a)*.48,Math.sin(a)*.48,.07,1)}break;
  case'plug':P([[-.5,-.2],[.5,-.2],[.42,.35],[.15,.6],[-.15,.6],[-.42,.35]]);c.lineWidth=.2;P([[-.25,-.25],[-.25,-.85]],0);P([[.25,-.25],[.25,-.85]],0);P([[0,.6],[.1,.8],[-.1,.9],[0,1.1]],0);break;
  case'gavel':c.rotate(-.6);c.fillRect(-.6,-.8,1.2,.55);c.fillRect(-.72,-.88,.2,.71);c.fillRect(.52,-.88,.2,.71);c.fillRect(-.1,-.3,.2,1.3);break;
  case'anchor':c.lineWidth=.18;O(0,-.75,.2);P([[0,-.5],[0,.8]],0);P([[-.4,-.25],[.4,-.25]],0);c.beginPath();c.arc(0,.1,.75,.25,2.9);c.stroke();P([[-.95,.1],[-.5,.3],[-.75,.55]]);P([[.95,.1],[.5,.3],[.75,.55]]);break;
  case'feather':for(let i=0;i<7;i++){const t=i/6;c.save();c.translate(-.6+t*1.1,.7-t*1.4);c.rotate(.75);c.beginPath();c.ellipse(0,0,.14,.55*(1-Math.abs(t-.5)),0,0,7);c.fill();c.restore()}P([[-.9,1],[.6,-.9]],0);break;
  case'wheelwing':c.lineWidth=.2;O(0,.15,.42);O(0,.15,.12,1);for(const a of[-1,1])for(let i=0;i<3;i++)P([[a*.5,-.1+i*.2],[a*(1.35-i*.22),-.5+i*.3],[a*.5,.1+i*.2]]);break;
  case'whistle':O(.25,.15,.5,1);c.fillRect(-.9,-.35,1.2,.4);c.lineWidth=.12;P([[.5,-.4],[.9,-.9]],0);break;
  case'axes':for(const a of[-1,1]){c.save();c.scale(a,1);c.rotate(.75);c.fillRect(-.07,-.9,.14,1.9);P([[.05,-.95],[.6,-1.05],[.68,-.6],[.6,-.2],[.05,-.42]]);c.restore()}break;
  case'zero':c.lineWidth=.26;c.beginPath();c.ellipse(0,0,.55,.85,0,0,7);c.stroke();P([[-.35,.6],[.35,-.6]],0);break;
  case'star':{const p=[];for(let i=0;i<16;i++){const r=i%2?.45:i%4?.8:1.05,a=i*Math.PI/8-Math.PI/2;p.push([Math.cos(a)*r,Math.sin(a)*r])}P(p);break}
  case'skull':O(0,-.15,.7,1);c.fillRect(-.42,.35,.84,.45);c.fillStyle=l.lowC||'#111';O(-.28,-.1,.18,1);O(.28,-.1,.18,1);P([[0,.12],[.09,.3],[-.09,.3]]);for(let i=-2;i<3;i++)c.fillRect(i*.16-.025,.45,.05,.35);break;
  case'crown':P([[-.9,.6],[-1,-.5],[-.45,0],[0,-.85],[.45,0],[1,-.5],[.9,.6]]);break;
  case'fist':for(let i=0;i<4;i++){c.beginPath();c.roundRect(-.7+i*.34,-.6,.31,.55,.1);c.fill()}c.beginPath();c.roundRect(-.7,0,1.33,.5,.12);c.fill();c.fillRect(-.45,.5,.85,.5);break;
  case'bomb':O(-.1,.2,.68,1);c.save();c.translate(.42,-.42);c.rotate(.78);c.fillRect(-.18,-.22,.36,.3);c.restore();c.lineWidth=.11;c.beginPath();c.moveTo(.5,-.5);c.quadraticCurveTo(.72,-.98,1,-.7);c.stroke();for(let i=0;i<5;i++){const a=i*1.257;P([[1+Math.cos(a)*.1,-.7+Math.sin(a)*.1],[1+Math.cos(a)*.27,-.7+Math.sin(a)*.27]],0)}break;
  case'moth':for(const a of[-1,1]){P([[a*.06,-.25],[a*1.05,-.75],[a*1.0,-.05],[a*.55,.22],[a*.06,.1]]);P([[a*.06,.1],[a*.62,.28],[a*.5,.85],[a*.14,.55]]);P([[a*.05,-.5],[a*.35,-1]],0)}c.beginPath();c.ellipse(0,.08,.1,.6,0,0,7);c.fill();break;
  case'fish':c.beginPath();c.ellipse(-.15,0,.75,.42,0,0,7);c.fill();P([[.45,0],[1.05,-.5],[.9,0],[1.05,.5]]);P([[-.1,-.35],[.25,-.8],[.35,-.25]]);c.globalCompositeOperation='destination-out';O(-.55,-.1,.09,1);break;
  case'mic':c.beginPath();c.roundRect(-.32,-1,.64,1.05,.32);c.fill();c.lineWidth=.13;c.beginPath();c.arc(0,-.25,.6,.1,3.04);c.stroke();P([[0,.35],[0,.85]],0);P([[-.4,.9],[.4,.9]],0);break;
  case'puck':P([[-.95,-.9],[-.72,-1],[.15,.55],[.8,.6],[.8,.85],[0,.85]]);P([[.95,-.9],[.72,-1],[-.15,.55],[-.8,.6],[-.8,.85],[0,.85]]);break;
  case'spray':c.fillRect(-.4,-.35,.8,1.3);c.fillRect(-.28,-.6,.56,.2);c.fillRect(-.12,-.85,.24,.24);for(let i=0;i<7;i++)O(-.45-i*.09,-.75+(i%3-1)*.16,.05+i*.006,1);break;
  case'pick':c.save();c.rotate(.6);c.fillRect(-.07,-.6,.14,1.6);c.beginPath();c.moveTo(-1,-.25);c.quadraticCurveTo(0,-1.15,1,-.25);c.quadraticCurveTo(0,-.78,-1,-.25);c.fill();c.restore();break;
  case'note':O(-.45,.62,.27,1);O(.5,.42,.27,1);c.lineWidth=.13;P([[-.24,.6],[-.24,-.7],[.71,-.9],[.71,.42]],0);P([[-.24,-.8],[.77,-1],[.77,-.65],[-.24,-.45]]);break;
  case'stone':P([[-.8,.7],[-.95,.05],[-.45,-.65],[.25,-.8],[.9,-.2],[.8,.7]]);c.globalCompositeOperation='destination-out';c.lineWidth=.08;P([[-.1,-.8],[.05,-.2],[-.3,.15],[0,.75]],0);P([[.05,-.2],[.6,.1]],0);break;
  case'eye':c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(0,-1,1,0);c.quadraticCurveTo(0,1,-1,0);c.fill();c.globalCompositeOperation='destination-out';O(0,0,.36,1);c.globalCompositeOperation='source-over';O(0,0,.17,1);c.lineWidth=.08;for(let i=-2;i<3;i++)P([[i*.32,-.72+Math.abs(i)*.1],[i*.42,-1.05+Math.abs(i)*.12]],0);break;
  case'flame':c.beginPath();c.moveTo(0,1);c.bezierCurveTo(-1,.8,-.8,-.1,-.3,-.4);c.bezierCurveTo(-.3,-.1,-.1,0,0,-.1);c.bezierCurveTo(-.2,-.6,.1,-.9,.25,-1.1);c.bezierCurveTo(.2,-.6,.9,-.2,.75,.4);c.bezierCurveTo(.7,.8,.4,1,0,1);c.fill();break;
  case'spade':P([[0,-1],[.85,.15],[.6,.55],[.15,.35],[.3,.95],[-.3,.95],[-.15,.35],[-.6,.55],[-.85,.15]]);break;
  case'initials':{c.font='900 1.5px Impact,sans-serif';c.save();c.scale(1/40,1/40);c.font='900 56px Anton,Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText((l.name||'?').split(/\s+/).map(w=>w[0]).join('').slice(0,3).toUpperCase(),0,4);c.restore()}}
  c.restore()}
/* ----- patterns fill whatever is clipped. units: metres, y down ----- */
function pattern(c,n,a,b,x0,y0,x1,y1,seed=1,hub=0){const r=rng(seed*97+3),w=x1-x0,h=y1-y0;if(n!=='net'){c.fillStyle=a;c.fillRect(x0,y0,w,h)}c.fillStyle=c.strokeStyle=n==='net'?a:b;
  const poly=p=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill()};
  switch(n){
  case'stripe':for(const s of[-1,1]){c.fillRect(s*(hub+.075)-.012,y0,.024,h);c.fillRect(s*(hub+.045)-.003,y0,.006,h)}break;
  case'hazard':for(let y=y0-.4;y<y1;y+=.09)poly([[x0,y],[x1,y+w*.6],[x1,y+w*.6+.045],[x0,y+.045]]);break;
  case'checkside':for(const s of[-1,1])for(let y=y0,i=0;y<y1;y+=.024,i++)for(let k=0;k<3;k++)if((i+k)%2)c.fillRect(s*(hub+.065)-.036+k*.024,y,.024,.024);break;
  case'bolt':for(const s of[-1,1]){c.save();c.translate(s*hub,0);c.scale(s,1);poly([[.05,y0+h*.05],[-.01,y0+h*.46],[.03,y0+h*.44],[-.04,y0+h*.95],[.08,y0+h*.36],[.035,y0+h*.38],[.09,y0+h*.05]]);c.restore()}break;
  case'damask':c.globalAlpha=.5;for(let y=y0,i=0;y<y1;y+=.045,i++)for(let x=x0+(i%2)*.0225;x<x1;x+=.045){c.beginPath();c.ellipse(x,y,.006,.014,0,0,7);c.fill();c.beginPath();c.ellipse(x,y+.004,.013,.004,0,0,7);c.fill()}c.globalAlpha=1;break;
  case'piping':c.lineWidth=.007;for(const s of[-1,1])for(const k of[.05,.068]){c.beginPath();c.moveTo(s*(hub+k),y0);c.quadraticCurveTo(s*(hub+k+.03),y0+h*.4,s*(hub+k-.02),y1);c.stroke()}break;
  case'feather':for(const s of[-1,1])for(let y=y0+.01,i=0;y<y1;y+=.026,i++){c.save();c.translate(s*(hub+.03+.03*Math.sin(i*.35)),y);c.rotate(s*(-.9));c.globalAlpha=.65+.35*(i%2);c.beginPath();c.ellipse(0,0,.012,.042,0,0,7);c.fill();c.restore()}c.globalAlpha=1;break;
  case'plaid':c.globalAlpha=.55;for(let x=x0;x<x1;x+=.052){c.fillRect(x,y0,.022,h);c.fillRect(x+.034,y0,.004,h)}for(let y=y0;y<y1;y+=.052){c.fillRect(x0,y,w,.022);c.fillRect(x0,y+.034,w,.004)}c.globalAlpha=1;break;
  case'zebra':for(let y=y0,i=0;y<y1;y+=.022,i++)for(let x=x0;x<x1;x+=.09){const o=(i%2)*.045+r()*.02,t=.004+r()*.006;poly([[x+o,y],[x+o+.028,y+.010-t],[x+o+.06,y+.002],[x+o+.028,y+.010+t]])}break;
  case'camo':for(let i=0;i<w*h*900;i++){c.fillStyle=[b,mixc(a,'#000000',.45),mixc(a,b,.5)][i%3];c.beginPath();const x=x0+r()*w,y=y0+r()*h;c.ellipse(x,y,.012+r()*.025,.008+r()*.014,r()*3,0,7);c.fill()}break;
  case'flames':for(let x=x0;x<x1;x+=.034){const t=(.35+.5*r())*h;poly([[x-.018,y1],[x-.012,y1-t*.5],[x+.006,y1-t],[x+.004,y1-t*.6],[x+.02,y1-t*.35],[x+.024,y1]])}break;
  case'digits':c.save();c.scale(1/1000,1/1000);c.font='700 22px monospace';for(let y=y0*1000;y<y1*1000;y+=24)for(let x=x0*1000;x<x1*1000;x+=19){c.globalAlpha=r()*.9;if(r()>.35)c.fillText(r()>.5?'0':'1',x,y)}c.restore();c.globalAlpha=1;break;
  case'net':c.lineWidth=.0022;for(let i=x0-h;i<x1+h;i+=.016){c.beginPath();c.moveTo(i,y0);c.lineTo(i+h,y1);c.moveTo(i,y0);c.lineTo(i-h,y1);c.stroke()}break;
  case'scales':c.lineWidth=.003;for(let y=y0,i=0;y<y1;y+=.017,i++)for(let x=x0+(i%2)*.014;x<x1;x+=.028){c.globalAlpha=.75;c.beginPath();c.arc(x,y,.0145,0,3.14);c.stroke();c.globalAlpha=.25;c.fill()}c.globalAlpha=1;break;
  case'pinstripe':for(let x=x0;x<x1;x+=.024)c.fillRect(x,y0,.0032,h);break;
  case'chevron':c.lineWidth=.016;for(let y=y0-.2;y<y1;y+=.062){c.beginPath();for(let x=-.4,k=0;x<=.41;x+=.05,k++)c.lineTo(x,y+(k%2?.04:0));c.stroke()}break;
  case'gradient':{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(x0,y0,w,h);break}
  case'sequins':for(let y=y0,i=0;y<y1;y+=.0085,i++)for(let x=x0+(i%2)*.0045;x<x1;x+=.009){c.globalAlpha=.15+r()*.85;c.beginPath();c.arc(x,y,.0037,0,7);c.fill()}c.globalAlpha=1;break;
  case'circuit':c.lineWidth=.0035;for(let i=0;i<w*h*170;i++){let x=x0+r()*w,y=y0+r()*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<3;k++){r()>.5?x+=(r()-.5)*.1:y+=(r()-.5)*.1;c.lineTo(x,y)}c.stroke();c.beginPath();c.arc(x,y,.006,0,7);c.fill()}break;
  case'hearts':for(let y=y0,i=0;y<y1;y+=.046,i++)for(let x=x0+(i%2)*.025;x<x1;x+=.05){c.beginPath();c.moveTo(x,y+.013);c.bezierCurveTo(x-.026,y-.006,x-.009,y-.018,x,y-.006);c.bezierCurveTo(x+.009,y-.018,x+.026,y-.006,x,y+.013);c.fill()}break;
  case'spades':for(let y=y0,i=0;y<y1;y+=.056,i++)for(let x=x0+(i%2)*.028;x<x1;x+=.056)logo(c,'spade',b,x,y,.015,{});break;
  case'dots':for(let y=y0,i=0;y<y1;y+=.034,i++)for(let x=x0+(i%2)*.017;x<x1;x+=.034){c.beginPath();c.arc(x,y,.0075,0,7);c.fill()}break;
  case'swirl':for(let i=0;i<26;i++){c.strokeStyle=i%2?b:mixc(a,b,.5);c.lineWidth=.011;c.beginPath();for(let q=0;q<40;q++){const A=q*.35+i,R=q*.012+i*.004;c.lineTo(Math.cos(A)*R+Math.sin(i)*.03,(y0+y1)/2+Math.sin(A)*R)}c.stroke()}break;
  case'halves':c.fillRect(0,y0,x1,h);break;
  case'cracks':c.lineWidth=.004;for(let i=0;i<w*h*90;i++){let x=x0+r()*w,y=y0+r()*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<5;k++){x+=(r()-.5)*.06;y+=(r()-.5)*.06;c.lineTo(x,y)}c.stroke()}break;
  case'refstripe':for(let x=-1;x<1;x+=.05)c.fillRect(x,y0,.025,h);break;
  case'barcode':for(let x=x0;x<x1;){const t=.002+r()*.009;if(Math.abs(x)<.13)c.fillRect(x,y0+h*.30,t,h*.22);x+=t+.003+r()*.008}break;
  case'number':c.save();c.scale(1/400,1/400);c.font='900 88px Anton,Impact,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('66',0,(y0+h*(1-.40))*400);c.restore();for(const s of[-1,1])c.fillRect(s*(.17)-.01,y0,.02,h);break;
  case'collar':c.fillRect(x0,y1-.022,w,.012);poly([[-.075,y0],[.075,y0],[.06,y0+.085],[.012,y0+.062],[0,y0+.12],[-.012,y0+.062],[-.06,y0+.085]]);break;
  case'stars':for(let i=0;i<w*h*260;i++)logo(c,'star',b,x0+r()*w,y0+r()*h,.010+r()*.012,{});break;
  case'splatter':for(let i=0;i<w*h*1300;i++){c.beginPath();c.arc(x0+r()*w,y0+r()*h,r()**4*.03+.001,0,7);c.fill()}break}}

let NOISE;function noiseTile(){if(NOISE)return NOISE;const c=cv(256,256),x=c.getContext('2d'),d=x.createImageData(256,256),r=rng(5);for(let i=0;i<65536;i++){const v=128+(r()-.5)*70+(r()-.5)*40;d.data.set([v,v,v,255],i*4)}x.putImageData(d,0,0);return NOISE=c}

const TS=1280,HS=640; // pixels per side for the body and the head
function paintBody(l0,J,tex){const l=Object.assign({},l0,{low:lowOf(l0)}),cargo=l0.low==='cargo',LAY=topLayers(l0);
  const c=tex.body.getContext('2d'),k=tex.mask.getContext('2d'),s=TS/1.6,ms=tex.mask.width/2/1.6,r=rng(l.name.length*31+7),sk=SKINS[l.skin],dk=mixc(sk,'#3a0f08',.45),low=mixc(sk,'#7a1a10',.25);
  const M={skin:'#8c0000',cloth:'#d8ff00',shiny:'#62ff00',leather:'#5a8000',metal:'#3a00ff',tape:'#e0c000'};
  for(let side=0;side<2;side++){
    const X=v=>side?-v:v,ox=side*TS;let clip=null;
    const setT=(q,z,o)=>q.setTransform(z,0,0,z,o+.8*z,0);
    const Y=y=>1.6-y;
    const both=(path,mat,fn)=>{ // paint into the colour sheet and the material sheet together
      for(const[q,z,o]of[[c,s,ox],[k,ms,side*tex.mask.width/2]]){q.save();q.setTransform(1,0,0,1,0,0);q.beginPath();q.rect(o,0,1.6*z,1.6*z);q.clip();setT(q,z,o);if(clip){q.beginPath();clip(q);q.clip()}q.beginPath();path(q);q.clip();if(q===c)fn(q);else{q.fillStyle=M[mat];q.fillRect(-.8,0,1.6,1.6)}q.restore()}};
    both(q=>q.rect(-.8,0,1.6,1.6),'skin',q=>{q.fillStyle=sk;q.fillRect(-.8,0,1.6,1.6)});
    c.save();c.beginPath();c.rect(ox,0,TS,TS);c.clip();setT(c,s,ox);
    const soft=(x,y,rx,ry,col,a)=>{c.save();c.translate(x,Y(y));c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,alpha(col,a));g.addColorStop(1,alpha(col,0));c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()};
    for(let i=0;i<170;i++)soft((r()-.5)*1.5,r()*1.55,.02+r()*.06,.02+r()*.06,r()>.5?low:mixc(sk,'#ffe9c8',.4),.05+r()*.05);
    const line=(p,w,col,a)=>{c.strokeStyle=alpha(col,a);c.lineWidth=w;c.lineCap='round';c.beginPath();p.forEach((q,i)=>i?c.quadraticCurveTo(q[0],Y(q[1]),q[2],Y(q[3])):c.moveTo(q[0],Y(q[1])));c.stroke()};
    for(const m of[-1,1]){
      if(!side){soft(m*.085,1.345,.022,.018,dk,.35);c.fillStyle=alpha(mixc(sk,'#6a1f18',.55),.8);if(!+l.fem&&l.top!=='bib'){c.beginPath();c.ellipse(m*.098,Y(1.342),.0115,.0095,0,0,7);c.fill()}
        for(const[w,a]of[[.03,.10],[.012,.16]])line([[m*.165,1.36],[m*.12,1.29,m*.02,1.305]],w,dk,a*l.mus);
        if(l.fat<.4)for(const y of[1.268,1.198,1.128])for(const[w,a]of[[.014,.10],[.004,.12]])line([[m*.008,y],[m*.04,y-.008,m*.07,y+.002]],w,dk,a*l.mus*(l.fem?.4:1));
        soft(m*J.knee[0],.51,.05,.05,low,.35)}
      else{line([[m*.03,1.45],[m*.10,1.40,m*.12,1.28]],.02,dk,.12*l.mus);soft(m*J.knee[0],.50,.05,.05,dk,.25)}
      soft(m*(J.el[0]),J.el[1],.05,.05,low,.4);soft(m*J.sh[0],J.sh[1]+.02,.07,.06,low,.25);soft(m*(J.kn[0]),J.kn[1],.05,.05,low,.45)}
    line([[0,1.44],[0,1.2,0,1.04]],.02,dk,.14*l.mus);line([[0,1.44],[0,1.2,0,1.04]],.005,dk,.15*l.mus);
    if(!side){c.fillStyle=alpha(dk,.85);c.beginPath();c.ellipse(0,Y(1.088),.0055,.009,0,0,7);c.fill()}
    // veins
    for(const m of[-1,1])for(let i=0;i<4;i++){let t=.30+r()*.05,n=(r()-.5)*.04;c.strokeStyle=alpha(mixc(sk,'#2a4a5a',.5),.16);c.lineWidth=.0028;c.beginPath();for(let q=0;q<7;q++){const x=J.sh[0]+.766*t-.643*-n*-1,y=J.sh[1]-.643*t+.766*n;c.lineTo(m*x,Y(y));t+=.035;n+=(r()-.5)*.016}c.stroke()}
    if(+l.chestHair&&!side){c.strokeStyle=alpha(l.hairC,.5);c.lineWidth=.0012;for(let i=0;i<1500;i++){const a=r()*6.3,q=Math.sqrt(r()),x=Math.cos(a)*q*.13,y=1.33+Math.sin(a)*q*.10;c.beginPath();c.moveTo(x,Y(y));c.lineTo(x+(r()-.5)*.012,Y(y-.012));c.stroke()}for(let i=0;i<300;i++){const x=(r()-.5)*.03,y=1.05+r()*.25;c.beginPath();c.moveTo(x,Y(y));c.lineTo(x*.5,Y(y-.01));c.stroke()}}
    if(+l.scars)for(let i=0;i<7;i++){const x=(r()-.5)*.5,y=1.05+r()*.4,a=r()*3,L=.02+r()*.04;c.strokeStyle=alpha('#f6d0c0',.45);c.lineWidth=.003;c.beginPath();c.moveTo(x,Y(y));c.lineTo(x+Math.cos(a)*L,Y(y)+Math.sin(a)*L);c.stroke()}
    /* ink */
    c.globalAlpha=.78;const ink=l.tatC;c.fillStyle=c.strokeStyle=ink;
    const onArm=(m,f)=>{c.save();c.translate(m*J.sh[0],Y(J.sh[1]));c.scale(m,1);c.rotate(Math.atan2(.643,.766));f();c.restore()};
    const armInk=(m)=>onArm(m,()=>{const a=l.tatArm;c.lineCap='round';
      if(a==='flames')for(let i=0;i<9;i++){const n=-.065+i*.016,t=.10+r()*.10;c.beginPath();c.moveTo(.30,n-.01);c.quadraticCurveTo(.2,n-.012,.30-t-.06,n+(r()-.5)*.02);c.quadraticCurveTo(.22,n+.004,.30,n+.010);c.fill()}
      if(a==='bands'){for(const t of[.10,.13,.185]){c.fillRect(t,-.1,.012,.2)}for(let n=-.08;n<.08;n+=.016){c.beginPath();c.moveTo(.15,n);c.lineTo(.178,n+.008);c.lineTo(.15,n+.016);c.fill()}}
      if(a==='rope')for(const t of[.09,.41])for(let n=-.1;n<.1;n+=.014){c.beginPath();c.ellipse(t,n,.013,.006,.7,0,7);c.fill()}
      if(a==='roses'||a==='sleeve')for(let i=0;i<(a==='sleeve'?26:7);i++){const t=(a==='sleeve'?.04+r()*.43:.07+r()*.17),n=(r()-.5)*.11,q=.012+r()*.010;c.lineWidth=.0022;for(let j=0;j<4;j++){c.beginPath();c.arc(t+(r()-.5)*.003,n,q*(1-j*.24),j,j+5);c.stroke()}c.beginPath();c.ellipse(t+q*1.5,n+q*.6,q*.7,q*.3,.6,0,7);c.fill()}
      if(a==='tribal')for(let i=0;i<7;i++){const t=.05+i*.03;c.beginPath();c.moveTo(t,-.075);c.quadraticCurveTo(t+.05,-.01,t+.01,.07);c.quadraticCurveTo(t+.025,-.01,t,-.075);c.fill()}});
    if(l.tatArm!=='none'){armInk(1);armInk(-1)}
    if(!side){
      if(l.tatChest==='lightning'){c.lineWidth=.0035;const go=(x,y,a,L,w)=>{if(L<.012||w<.0008)return;const X2=x+Math.cos(a)*L,Y2=y+Math.sin(a)*L;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X2,Y2);c.stroke();go(X2,Y2,a+(r()-.5)*1.1,L*.86,w*.8);if(r()>.35)go(X2,Y2,a+(r()>.5?.8:-.8),L*.7,w*.6)};go(.15,Y(1.44),2.2,.05,.0065);go(.15,Y(1.44),2.7,.045,.005)}
      if(l.tatChest==='wings')for(const m of[-1,1])for(let i=0;i<6;i++){c.beginPath();c.moveTo(m*.01,Y(1.39));c.quadraticCurveTo(m*.09,Y(1.45-i*.016),m*(.165-i*.012),Y(1.42-i*.022));c.quadraticCurveTo(m*.08,Y(1.41-i*.018),m*.01,Y(1.385));c.fill()}
      if(l.tatChest==='sun')logo(c,'star',ink,.0,Y(1.38),.07,l);
      if(l.tatChest==='script'){c.beginPath();c.moveTo(-.14,Y(1.43));c.quadraticCurveTo(0,Y(1.39),.14,Y(1.43));c.lineTo(.14,Y(1.40));c.quadraticCurveTo(0,Y(1.36),-.14,Y(1.40));c.fill()}}
    else{
      if(l.tatBack==='wings')for(const m of[-1,1])for(let i=0;i<9;i++){c.beginPath();c.moveTo(m*.015,Y(1.40-i*.01));c.quadraticCurveTo(m*.12,Y(1.47-i*.02),m*(.18-i*.010),Y(1.40-i*.036));c.quadraticCurveTo(m*.09,Y(1.41-i*.025),m*.015,Y(1.392-i*.01));c.fill()}
      if(l.tatBack==='anchor')logo(c,'anchor',ink,0,Y(1.32),.10,l);if(l.tatBack==='sun')logo(c,'star',ink,0,Y(1.34),.11,l);
      if(l.tatBack==='tiger')for(let i=0;i<4;i++){c.beginPath();c.moveTo(-.12+i*.06,Y(1.44));c.quadraticCurveTo(-.06+i*.06,Y(1.3),-.05+i*.05,Y(1.14));c.quadraticCurveTo(-.085+i*.06,Y(1.3),-.12+i*.06,Y(1.44));c.fill()}}
    c.globalAlpha=1;c.restore();
    /* gear */
    const Sx=J.sh[0];
    const torso=q=>{q.moveTo(-.06,Y(1.6));q.lineTo(.06,Y(1.6));const p=[[Sx-.02,1.56],[Sx+.018,1.47],[Sx+.03,1.38],[.315,1.27],[.35,1.0],[.35,.85],[-.35,.85]];p.forEach(v=>q.lineTo(v[0],Y(v[1])));[...p].slice(0,5).reverse().forEach(v=>q.lineTo(-v[0],Y(v[1])));q.closePath()};
    const legs=q=>q.rect(-.36,Y(1.12),.72,1.12);
    const armR=(a,b)=>q=>{for(const m of[-1,1]){const A=[J.sh[0]+.766*a,J.sh[1]-.643*a],B=[J.sh[0]+.766*b,J.sh[1]-.643*b],n=[.643*.16,.766*.16];const pts=[[A[0]+n[0],A[1]+n[1]],[B[0]+n[0],B[1]+n[1]],[B[0]-n[0],B[1]-n[1]],[A[0]-n[0],A[1]-n[1]]];pts.forEach((p,i)=>i?q.lineTo(m*p[0],Y(p[1])):q.moveTo(m*p[0],Y(p[1])));q.closePath()}};
    const folds=(q,x0,y0,x1,y1,n,a=.10)=>{for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0),w=.03+r()*.07;q.strokeStyle=r()>.4?`rgba(0,0,0,${a})`:`rgba(255,255,255,${a*.5})`;q.lineWidth=.003+r()*.006;q.beginPath();q.moveTo(x-w,y+(r()-.5)*.03);q.quadraticCurveTo(x,y+.014,x+w,y+(r()-.5)*.03);q.stroke()}};
    const seam=(q,y)=>{q.fillStyle='rgba(0,0,0,.35)';q.fillRect(-.8,Y(y)-.0015,1.6,.003)};
    // bottoms
    const L={trunks:[.86,1.045],longtrunks:[.76,1.045],shorts:[.60,1.05],tights:[.10,1.05],pants:[.075,1.05],jeans:[.07,1.05]}[l.low],hub=J.hip[0]+.02;clip=legs;
    const lp=q=>{if(l.low==='trunks'){q.moveTo(-.36,Y(1.045));q.lineTo(.36,Y(1.045));q.lineTo(.36,Y(side?.945:.985));q.quadraticCurveTo(.12,Y(side?.86:.945),.022,Y(.855));q.lineTo(-.022,Y(.855));q.quadraticCurveTo(-.12,Y(side?.86:.945),-.36,Y(side?.945:.985));q.closePath()}else q.rect(-.36,Y(L[1]),.72,L[1]-L[0])};
    both(lp,l.low==='jeans'||l.low==='pants'||l.low==='shorts'?'cloth':'shiny',q=>{const nm=l.low==='jeans'&&l.lowPat==='plain'?'plain':l.lowPat;pattern(q,nm,l.lowC,l.lowC2,-.36,Y(L[1]),.36,Y(L[0]),3,hub);
      if(l.low==='jeans'){for(let i=0;i<2600;i++){q.fillStyle=`rgba(255,255,255,${r()*.06})`;q.fillRect(-.36+r()*.72,Y(L[1])+r()*.98,.0016,.012)}for(const m of[-1,1]){const g=q.createLinearGradient(0,Y(.95),0,Y(.3));g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.16)');g.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=g;q.fillRect(m*hub-.035,Y(.95),.07,.65)}q.strokeStyle='rgba(214,160,80,.7)';q.lineWidth=.0018;if(side)for(const m of[-1,1]){q.strokeRect(m*.085-.045,Y(.985),.09,.085)}else for(const m of[-1,1]){q.beginPath();q.moveTo(m*.07,Y(1.02));q.quadraticCurveTo(m*.08,Y(.96),m*.17,Y(.95));q.stroke()}}
      if(cargo)for(const m of[-1,1]){q.fillStyle='rgba(0,0,0,.16)';q.fillRect(m*(hub+.055)-.042,Y(.70),.084,.105);q.strokeStyle='rgba(0,0,0,.45)';q.lineWidth=.003;q.strokeRect(m*(hub+.055)-.042,Y(.70),.084,.105);q.fillStyle='rgba(0,0,0,.20)';q.fillRect(m*(hub+.055)-.045,Y(.708),.09,.03)}
      if(l.low!=='trunks'&&l.low!=='tights')folds(q,-.3,Y(1.0),.3,Y(L[0]),70,.13);else{q.fillStyle='rgba(0,0,0,.28)';q.fillRect(-.36,Y(1.045),.72,.010)}
      q.fillStyle='rgba(0,0,0,.3)';q.fillRect(-.004,Y(.98),.008,.12);if(l.low==='pants'||l.low==='jeans'||l.low==='shorts')seam(q,L[0]+.02)});
    if(+l.belt||l.low==='jeans')both(q=>q.rect(-.36,Y(1.052),.72,.036),'leather',q=>{q.fillStyle='#241a14';q.fillRect(-.4,Y(1.06),.8,.05);if(+l.belt&&!side){q.fillStyle='#c9b27a';q.beginPath();q.ellipse(0,Y(1.034),.036,.024,0,0,7);q.fill();logo(q,l.logo==='none'?'star':l.logo,'#4a3a1a',0,Y(1.034),.016,l)}});
    // boots
    const cov=l.low==='pants'||l.low==='jeans',bt={western:cov?.13:.33,tall:cov?.12:.37,work:cov?.13:.25,sneaker:.105,kick:.47}[l.boots];
    if(bt)both(q=>q.rect(-.36,Y(bt),.72,bt),'leather',q=>{q.fillStyle=l.bootC;q.fillRect(-.4,Y(bt),.8,bt+.1);for(const m of[-1,1]){const cx=m*(J.ank[0]-.004);q.fillStyle=l.bootC2;
        if(l.boots==='kick'){q.beginPath();q.moveTo(cx-.055,Y(bt));q.lineTo(cx+.055,Y(bt));q.lineTo(cx+.03,Y(.08));q.lineTo(cx-.03,Y(.08));q.fill()}
        else if(l.boots==='western'){q.strokeStyle=l.bootC2;q.lineWidth=.005;for(const k of[.035,.018]){q.beginPath();q.moveTo(cx-k,Y(bt-.02));q.quadraticCurveTo(cx-k,Y(.13),cx,Y(.11));q.quadraticCurveTo(cx+k,Y(.13),cx+k,Y(bt-.02));q.stroke()}}else if(!side){q.globalAlpha=.9;q.fillRect(cx-.017,Y(bt-.01),.034,bt-.09);q.globalAlpha=1;q.strokeStyle='#e9e4d8';q.lineWidth=.0034;for(let y=.085;y<bt-.015;y+=.022){q.beginPath();q.moveTo(cx-.017,Y(y));q.lineTo(cx+.017,Y(y+.014));q.moveTo(cx+.017,Y(y));q.lineTo(cx-.017,Y(y+.014));q.stroke()}}
        else q.fillRect(cx-.006,Y(bt),.012,bt)}q.fillStyle=l.bootC2;q.fillRect(-.4,Y(bt),.8,.014);q.fillStyle=l.boots==='sneaker'?'#e8e4da':'#0c0b0a';q.fillRect(-.4,Y(.020),.8,.03)});
    if(+l.knee)both(q=>{for(const m of[-1,1]){q.moveTo(m*J.knee[0]+.082,Y(J.knee[1]));q.ellipse(m*J.knee[0],Y(J.knee[1]+.004),.082,.076,0,0,7)}},'cloth',q=>{q.fillStyle=l.kneeC;q.fillRect(-.4,0,.8,1.6);q.strokeStyle='rgba(255,255,255,.12)';q.lineWidth=.003;for(let y=.42;y<.6;y+=.013){q.beginPath();q.moveTo(-.3,Y(y));q.lineTo(.3,Y(y));q.stroke()}});
    clip=null;
    // tops
    let T;for(const l of LAY){T={turtleneck:[.97,1.6,.54],hoodie:[.95,1.6,.54],mesh:[.97,1.6,.30],bandeau:[1.25,1.6],suspenders:[.97,1.6],harness:[1.1,1.6],singlet:[.96,1.6],tank:[.97,1.6],tee:[.97,1.6,.15],polo:[.97,1.6,.16],longsleeve:[.97,1.6,.54],waistcoat:[.96,1.6],vest:[.95,1.6],bib:[.97,1.6],jersey:[.94,1.6,.19],croptop:[1.16,1.6,.10]}[l.top];
    if(T){
      const neck=l.top==='turtleneck'?.04:l.top==='polo'||l.top==='longsleeve'?.055:l.top==='jersey'?.085:.075,nd=side?1.515:{turtleneck:1.57,hoodie:1.50,mesh:1.46,tee:1.478,polo:1.50,longsleeve:1.52,jersey:1.42,croptop:1.45,tank:1.38,singlet:1.30,waistcoat:1.36,vest:1.5,bib:1.36}[l.top];
      const tp=q=>{const b=T[0];
        if(l.top==='singlet'||l.top==='tank'){const w=l.top==='tank'?.050:.034,sx=l.top==='tank'?.115:.105,a=side?1.33:nd;q.moveTo(-.36,Y(b));q.lineTo(-.36,Y(1.16));q.quadraticCurveTo(-.17,Y(1.24),-sx-w,Y(1.53));q.lineTo(-sx+w*.4,Y(1.56));q.quadraticCurveTo(-.075,Y(a),0,Y(a-.02));q.quadraticCurveTo(.075,Y(a),sx-w*.4,Y(1.56));q.lineTo(sx+w,Y(1.53));q.quadraticCurveTo(.17,Y(1.24),.36,Y(1.16));q.lineTo(.36,Y(b));q.closePath()}
        else if(l.top==='bandeau'){q.rect(-.36,Y(1.405),.72,.145);for(const m of[-1,1]){q.moveTo(m*.10,Y(1.39));q.lineTo(m*.118,Y(1.57));q.lineTo(m*.138,Y(1.57));q.lineTo(m*.125,Y(1.39));q.closePath()}}
        else if(l.top==='suspenders'){for(const m of[-1,1]){q.moveTo(m*(side?.02:.10),Y(.97));q.lineTo(m*.10,Y(1.57));q.lineTo(m*.137,Y(1.57));q.lineTo(m*(side?.06:.137),Y(.97));q.closePath()}}
        else if(l.top==='harness'){for(const m of[-1,1]){q.moveTo(m*.02,Y(1.27));q.lineTo(m*.118,Y(1.57));q.lineTo(m*.155,Y(1.57));q.lineTo(m*.045,Y(1.24));q.closePath()}q.rect(-.36,Y(1.275),.72,.042);q.moveTo(.032,Y(1.255));q.arc(0,Y(1.255),.032,0,7)}
        else if(l.top==='bib'){q.rect(-.36,Y(1.12),.72,1.12-b);if(!side)q.rect(-.125,Y(1.36),.25,.26);for(const m of[-1,1]){q.moveTo(m*.125,Y(1.36));if(side){q.moveTo(m*.02,Y(1.10));q.lineTo(m*.085,Y(1.10));q.lineTo(m*.14,Y(1.57));q.lineTo(m*.09,Y(1.57))}else{q.moveTo(m*.125,Y(1.30));q.lineTo(m*.14,Y(1.57));q.lineTo(m*.09,Y(1.57));q.lineTo(m*.075,Y(1.30))}q.closePath()}}
        else{torso(q)}};
      const cutNeck=q=>{};
      const sub=l.top==='waistcoat'&&!side?.022:l.top==='vest'&&!side?.075:0;
      const region=q=>{if(['singlet','tank','bib','bandeau','suspenders','harness'].includes(l.top)){tp(q);return}
        const e=.36;for(const m of[-1,1]){q.moveTo(m*sub,Y(T[0]));q.lineTo(m*e,Y(T[0]));q.lineTo(m*.33,Y(1.2));if(l.top==='waistcoat'||l.top==='vest'){q.quadraticCurveTo(m*(Sx-.005),Y(1.32),m*(Sx-.02),Y(1.56))}else{q.lineTo(m*(Sx+.03),Y(1.37));q.lineTo(m*(Sx+.02),Y(1.62))}q.lineTo(m*neck,Y(1.6));q.quadraticCurveTo(m*neck,Y(nd+.02),m*sub,Y(nd));q.closePath()}};
      const mat=['singlet','longsleeve','turtleneck','bandeau'].includes(l.top)?'shiny':['vest','harness','suspenders'].includes(l.top)?'leather':'cloth',PT=l.top==='mesh'?'net':l.topPat;
      const draw=q=>{pattern(q,PT,l.topC,l.topC2,-.4,Y(T[1]-.02),.4,Y(T[0]),5,.07);if(mat==='cloth')folds(q,-.25,Y(1.45),.25,Y(T[0]),46,.12);seam(q,T[0]+.012);
        if(l.top==='bib'&&!side)for(const m of[-1,1]){q.fillStyle='#d9d2b8';q.beginPath();q.arc(m*.105,Y(1.335),.011,0,7);q.fill()}
        if(l.top==='waistcoat'&&!side){q.fillStyle='#e0c060';for(let y=1.02;y<1.34;y+=.062){q.beginPath();q.arc(.036,Y(y),.0068,0,7);q.fill()}}
        if(l.top==='hoodie'&&!side){q.fillStyle='rgba(0,0,0,.25)';q.beginPath();q.moveTo(-.12,Y(1.0));q.lineTo(-.09,Y(1.13));q.lineTo(.09,Y(1.13));q.lineTo(.12,Y(1.0));q.fill();q.strokeStyle='#e8e2d4';q.lineWidth=.005;for(const m of[-1,1]){q.beginPath();q.moveTo(m*.03,Y(1.49));q.lineTo(m*.036,Y(1.38));q.stroke()}}if(l.top==='harness'){q.fillStyle='#c8ccd0';q.beginPath();q.arc(0,Y(1.255),.026,0,7);q.fill();q.fillStyle=l.topC;q.beginPath();q.arc(0,Y(1.255),.016,0,7);q.fill()}
        if(l.top==='vest'){q.strokeStyle='rgba(255,255,255,.25)';q.lineWidth=.002;for(const m of[-1,1]){q.strokeRect(m*.14-.035,Y(1.38),.07,.05)}}};
      both(region,mat,draw);
      if(T[2])both(q=>armR(-.03,T[2])(q),mat,q=>{q.save();pattern(q,['stripe','number','barcode','collar','bolt','piping'].includes(PT)?'plain':PT,l.topC,l.topC2,-.8,Y(1.6),.8,Y(.9),6,.07);q.restore();if(mat==='cloth')folds(q,-.5,Y(1.5),.5,Y(1.2),24,.12);for(const m of[-1,1]){q.save();q.translate(m*J.sh[0],Y(J.sh[1]));q.scale(m,1);q.rotate(Math.atan2(.643,.766));q.fillStyle=l.topC2;q.fillRect(T[2]-.016,-.15,.010,.3);if(l.top==='longsleeve'||l.top==='jersey')q.fillRect(0,-.055,T[2],.012);q.restore()}});
      if(l.topPat==='collar'&&!side)both(q=>{q.rect(-.09,Y(1.585),.18,.13)},mat,q=>{q.fillStyle=l.topC;q.fillRect(-.1,Y(1.6),.2,.16);q.fillStyle=l.topC2;for(const m of[-1,1]){q.beginPath();q.moveTo(0,Y(1.485));q.lineTo(m*.03,Y(1.455));q.lineTo(m*.10,Y(1.50));q.lineTo(m*.08,Y(1.6));q.lineTo(0,Y(1.6));q.fill()}q.fillStyle='rgba(0,0,0,.4)';q.fillRect(-.002,Y(1.5),.004,.05)})}}
    // arms
    const band=(a,b,col,mat,tr)=>both(armR(a,b),mat,q=>{q.fillStyle=col;q.fillRect(-.8,0,1.6,1.6);for(const m of[-1,1]){q.save();q.translate(m*J.sh[0],Y(J.sh[1]));q.scale(m,1);q.rotate(Math.atan2(.643,.766));if(mat==='tape'){q.strokeStyle='rgba(0,0,0,.22)';q.lineWidth=.0016;for(let t=a-.02;t<b+.03;t+=.0125){q.beginPath();q.moveTo(t,-.1);q.lineTo(t+.012,.1);q.stroke()}}if(tr){q.fillStyle=tr;q.fillRect(a,-.15,.008,.3);q.fillRect(b-.008,-.15,.008,.3)}q.restore()}});
    if(+l.elbow)band(.225,.345,l.elbowC,'cloth','rgba(255,255,255,.18)');
    if(l.wrist==='tape')band(.47,.548,l.wristC,'tape');if(l.wrist==='band')band(.475,.54,l.wristC,'cloth','rgba(255,255,255,.22)');if(l.wrist==='long')band(.35,.548,l.wristC,'tape');
    if(l.glove==='full')band(.50,.85,l.gloveC,'leather','rgba(0,0,0,.4)');if(l.glove==='fingerless')band(.505,.642,l.gloveC,'leather','rgba(0,0,0,.4)');
    // logo
    if(l.logo!=='none'){const at={lowback:[1,0,.965,.055],chest:[0,0,l.top==='polo'?1.385:1.30,l.top==='polo'?.026:.062],back:[1,0,1.33,.10],thigh:[0,hub,.80,.05]}[l.logoAt];if(at[0]===side){const x=l.logoAt==='chest'&&l.top==='polo'?.085:at[1];both(q=>q.rect(x-at[3]*1.5,Y(at[2])-at[3]*1.5,at[3]*3,at[3]*3),l.logoAt==='back'&&!T?'skin':'shiny',q=>{});c.save();c.beginPath();c.rect(ox,0,TS,TS);c.clip();setT(c,s,ox);logo(c,l.logo,l.logoC,x,Y(at[2]),at[3],l);c.restore()}}
  }
  c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='overlay';c.globalAlpha=.22;c.fillStyle=c.createPattern(noiseTile(),'repeat');c.fillRect(0,0,TS*2,TS);c.globalAlpha=1;c.globalCompositeOperation='source-over';}

/* eyes, brow angle and mouth for each face the brawlers can pull */
const EXPR={blink:{e:'shut',b:0,m:'closed'},hurt:{e:'pinch',b:.006,m:'grit'},grit:{e:'squint',b:.007,m:'grit'},shout:{e:'wide',b:.004,m:'open'},smug:{e:'squint',b:-.003,m:'smile'},out:{e:'shut',b:-.003,m:'slack'},lookL:{e:'open',b:0,m:'closed',g:.0040},lookR:{e:'open',b:0,m:'closed',g:-.0040},doubt:{e:'open',b:.002,m:'closed',r:1}},EXN=Object.keys(EXPR),FT=448;
function paintHead(l,cvs,ex,mk){const X0=ex?EXPR[ex]:{e:'open',b:0,m:'closed'},pain=X0.e==='pinch'||X0.e==='shut';
  const c=cvs.getContext('2d'),r=rng(l.name.length*17+3),sk=SKINS[l.skin],dk=mixc(sk,'#3a0f08',.5),low=mixc(sk,'#a02a1a',.3),s=HS/.34,km=mk&&mk.getContext('2d'),f=+l.fem;
  const Y=y=>1.88-y;
  for(let side=0;side<(ex?1:2);side++){
    c.setTransform(1,0,0,1,0,0);c.save();c.beginPath();c.rect(side*HS,0,HS,HS);c.clip();c.setTransform(s,0,0,s,side*HS+.17*s,0);
    c.fillStyle=sk;c.fillRect(-.17,0,.34,.34);
    const soft=(x,y,rx,ry,col,a)=>{c.save();c.translate(x,Y(y));c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,alpha(col,a));g.addColorStop(1,alpha(col,0));c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()};
    for(let i=0;i<60;i++)soft((r()-.5)*.3,1.56+r()*.3,.012+r()*.025,.012+r()*.025,r()>.5?low:mixc(sk,'#ffe9c8',.4),.03+r()*.04);
    const scalp=(a)=>{c.fillStyle=alpha(l.hairC,a);for(let i=0;i<5200;i++){const x=(r()-.5)*.26,y=1.60+r()*.27;const inHair=side?y>1.655:(y>1.80-(Math.abs(x)>.055?.07*((Math.abs(x)-.055)/.02):0)&&!(Math.abs(x)<.06&&y<1.80));if(inHair)c.fillRect(x,Y(y),.0016,.0022)}};
    if(l.mask==='none'){if(l.hair==='none')scalp(.16);else scalp(l.hair==='mohawk'?.45:.75)}
    const ell=(x,y,rx,ry,rot=0)=>{c.beginPath();c.ellipse(x,Y(y),rx,ry,rot,0,7);c.fill()};
    if(!side){
      const D=k=>+l[k]||0,hot=mixc(sk,'#d2452a',.55),lit=mixc(sk,'#fff0cf',.55),deep=mixc(sk,'#4a1408',.62);
      soft(0,1.79,.045,.026,lit,.30);soft(0,1.716,.007,.028,lit,.42);soft(0,1.690,.011,.008,lit,.38);soft(0,1.611,.016,.011,lit,.28);
      soft(0,1.690,.020,.013,hot,.22+.30*Math.max(0,D('bl')));
      for(const m of[-1,1]){soft(m*.047,1.700,.021,.013,lit,.26);soft(m*.046,1.690,.026,.019,hot,.24+.34*D('bl'));soft(m*.061,1.664,.017,.030,deep,.26);soft(m*.070,1.752,.014,.030,deep,.18);
        soft(m*.0315,1.7345,.0225,.0115,deep,.60);soft(m*.0125,1.7235,.0070,.0150,deep,.42);soft(m*.031,1.7125,.017,.0045,mixc(sk,'#5a2438',.6),.20+.22*Math.max(0,D('ag')));soft(m*.0145,1.688,.0045,.0095,deep,.36);
        const ln=.20+.34*Math.max(0,D('ag'));c.lineCap='round';c.strokeStyle=alpha(deep,ln);c.lineWidth=.0021;c.beginPath();c.moveTo(m*.0175,Y(1.684));c.quadraticCurveTo(m*.030,Y(1.672),m*.0325,Y(1.653));c.stroke();
        if(D('ag')>.05){c.lineWidth=.0013;c.strokeStyle=alpha(deep,.55*D('ag'));for(let i=0;i<3;i++){c.beginPath();c.moveTo(m*.050,Y(1.727-i*.0035));c.lineTo(m*(.058+.002*i),Y(1.7305-i*.0065));c.stroke()}c.beginPath();c.moveTo(m*.0035,Y(1.742));c.lineTo(m*.0045,Y(1.755));c.stroke()}
        c.fillStyle=alpha('#2a0a06',.88);ell(m*.0060,1.6796,.0038,.0021,m*.25)}
      soft(0,1.6790,.013,.0050,deep,.50);soft(0,1.6655,.0045,.0065,deep,.22);soft(0,1.6345,.0165,.0050,deep,.50);soft(0,1.592,.050,.014,deep,.45);
      if(D('ag')>.05){c.strokeStyle=alpha(deep,.50*D('ag'));c.lineWidth=.0017;for(const y of[1.768,1.779,1.790]){c.beginPath();c.moveTo(-.034,Y(y));c.quadraticCurveTo(-.012,Y(y+.0045),0,Y(y+.0015));c.quadraticCurveTo(.012,Y(y+.0045),.034,Y(y));c.stroke()}}
      if(D('fr')>.05){c.fillStyle=alpha(mixc(sk,'#8a3a14',.65),.62);for(let i=0;i<95*D('fr');i++){const m=r()>.5?1:-1,q=.0007+r()*.0011;ell(m*(.004+r()**.8*.050),1.703+(r()-.5)*.024,q,q*.9)}}
      // stubble
      if(l.stubble>0&&!f){c.fillStyle=alpha(mixc(l.beardC||l.hairC,'#1a1512',.5),.30*l.stubble);for(let i=0;i<5200*l.stubble;i++){const x=(r()-.5)*.17,y=1.585+r()*.10;const e=Math.abs(x);if(y<1.665-(e<.02&&y>1.655?.02:0)+(e>.045?.03:0)&&!(e<.024&&Math.abs(y-1.6503)<.007))c.fillRect(x,Y(y),.0011,.0017)}soft(0,1.622,.06,.03,mixc(l.hairC,'#20201e',.5),.28*l.stubble)}
      if(+l.beard){{const bc=l.beardC||l.hairC;for(let i=0;i<2600;i++){const x=(r()-.5)*.162,e=Math.abs(x),top=1.668+(e>.036?(e-.036)*.95:0),y=1.578+r()*(top+.006-1.578);if(e<.026&&Math.abs(y-1.6495)<.011||e<.010&&y>1.655&&y<1.664)continue;c.strokeStyle=mixc(bc,r()>.5?'#0a0604':'#ffffff',r()*.30);c.globalAlpha=.42+r()*.4;c.lineWidth=.0011;c.beginPath();c.moveTo(x,Y(y));c.lineTo(x+(x>0?1:-1)*.0010,Y(y-.0072));c.stroke()}c.globalAlpha=1}c.fillStyle=l.beardC||l.hairC;c.globalAlpha=.34;c.beginPath();c.moveTo(-.075,Y(1.70));c.quadraticCurveTo(-.05,Y(1.665),-.03,Y(1.672));c.lineTo(.03,Y(1.672));c.quadraticCurveTo(.05,Y(1.665),.075,Y(1.70));c.lineTo(.07,Y(1.58));c.lineTo(-.07,Y(1.58));c.fill();c.globalAlpha=1}
      // mouth
      const lip=mixc(sk,f?'#a8182c':'#93362a',f?.72:.30),lipD=mixc(lip,'#2a0608',.38),lipL=mixc(lip,'#ffd9c4',.30),ink='#210706',teeth='#f1e8d6';c.lineJoin='round';
      const sh=(pts,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(pts[0],Y(pts[1]));for(let i=2;i<pts.length;i+=4)c.quadraticCurveTo(pts[i],Y(pts[i+1]),pts[i+2],Y(pts[i+3]));c.closePath();c.fill()};
      if(X0.m==='open'){sh([-.0250,1.6500,-.018,1.6690,0,1.6660,.018,1.6690,.0250,1.6500,.022,1.6200,0,1.6190,-.022,1.6200,-.0250,1.6500],lip);sh([-.0212,1.6500,-.015,1.6635,0,1.6620,.015,1.6635,.0212,1.6500,.018,1.6235,0,1.6230,-.018,1.6235,-.0212,1.6500],ink);sh([-.0185,1.6545,-.013,1.6628,0,1.6612,.013,1.6628,.0185,1.6545,.009,1.6525,0,1.6525,-.009,1.6525,-.0185,1.6545],teeth);sh([-.0120,1.6310,0,1.6420,.0120,1.6310,0,1.6225,-.0120,1.6310],'#b4483f')}
      else if(X0.m==='slack'){sh([-.0200,1.6480,-.008,1.6600,0,1.6570,.008,1.6600,.0200,1.6480,.010,1.6340,0,1.6340,-.010,1.6340,-.0200,1.6480],lip);sh([-.0160,1.6485,0,1.6560,.0160,1.6485,0,1.6375,-.0160,1.6485],ink)}
      else if(X0.m==='smile'){sh([-.0270,1.6545,-.010,1.6600,0,1.6575,.012,1.6610,.0305,1.6600,.020,1.6310,-.002,1.6325,-.020,1.6350,-.0270,1.6545],lip);sh([-.0235,1.6530,0,1.6545,.0270,1.6580,.016,1.6355,-.002,1.6370,-.018,1.6385,-.0235,1.6530],ink);sh([-.0215,1.6525,0,1.6545,.0250,1.6570,.014,1.6415,-.002,1.6418,-.016,1.6425,-.0215,1.6525],teeth);c.strokeStyle=alpha(mixc(sk,'#4a1408',.62),.6);c.lineWidth=.0020;for(const m of[-1,1]){c.beginPath();c.moveTo(m*.0195,Y(1.683));c.quadraticCurveTo(m*.038,Y(1.675),m*.0365,Y(1.652));c.stroke()}}
      else if(X0.m==='grit'){sh([-.0260,1.6470,-.018,1.6650,0,1.6620,.018,1.6650,.0260,1.6470,.018,1.6310,0,1.6330,-.018,1.6310,-.0260,1.6470],lip);sh([-.0225,1.6470,-.015,1.6605,0,1.6585,.015,1.6605,.0225,1.6470,.015,1.6350,0,1.6365,-.015,1.6350,-.0225,1.6470],ink);sh([-.0205,1.6480,-.014,1.6590,0,1.6572,.014,1.6590,.0205,1.6480,.010,1.6478,0,1.6478,-.010,1.6478,-.0205,1.6480],teeth);sh([-.0195,1.6462,0,1.6464,.0195,1.6462,.012,1.6372,0,1.6380,-.012,1.6372,-.0195,1.6462],teeth);c.strokeStyle=alpha(ink,.55);c.lineWidth=.0008;for(let i=-3;i<4;i++){c.beginPath();c.moveTo(i*.0050,Y(1.6575));c.lineTo(i*.0050,Y(1.6385));c.stroke()}}
      else{sh([-.0240,1.6498,-.010,1.6580,-.0045,1.6592,-.002,1.6600,0,1.6572,.002,1.6600,.0045,1.6592,.010,1.6580,.0240,1.6500,0,1.6470,-.0240,1.6498],lipD);sh([-.0215,1.6496,0,1.6488,.0215,1.6498,.012,1.6372,0,1.6374,-.012,1.6372,-.0215,1.6496],lip);soft(0,1.6425,.0105,.0036,lipL,.75);c.strokeStyle=ink;c.lineCap='round';c.lineWidth=.0023;c.beginPath();c.moveTo(-.0238,Y(1.6502));c.quadraticCurveTo(-.010,Y(1.6484),0,Y(1.6497));c.quadraticCurveTo(.010,Y(1.6484),.0240,Y(1.6506));c.stroke();for(const m of[-1,1])soft(m*.0255,1.6500,.0042,.0042,ink,.55)}
    }
    // paint goes under the eyes
    const A=l.paintC,B=l.paintC2;c.fillStyle=A;
    if(l.mask==='none'&&!side){c.globalAlpha=.9;switch(l.paint){
      case'bolt':for(const m of[1]){c.beginPath();[[.052,1.80],[.018,1.745],[.036,1.742],[.012,1.665],[.055,1.725],[.038,1.73],[.070,1.785]].forEach((p,i)=>i?c.lineTo(p[0],Y(p[1])):c.moveTo(p[0],Y(p[1])));c.fill()}break;
      case'half':c.fillRect(0,0,.17,.30);c.fillStyle=B;c.fillRect(-.17,0,.17,.30);break;
      case'stripes':for(let i=0;i<3;i++)for(const m of[-1,1]){c.beginPath();c.moveTo(m*.02,Y(1.708-i*.013));c.lineTo(m*.075,Y(1.722-i*.016));c.lineTo(m*.075,Y(1.714-i*.016));c.lineTo(m*.02,Y(1.702-i*.013));c.fill()}break;
      case'skull':c.fillRect(-.17,0,.34,.30);c.fillStyle=B;for(const m of[-1,1]){ell(m*.031,1.728,.024,.021);c.beginPath();c.moveTo(m*.045,Y(1.70));c.quadraticCurveTo(m*.05,Y(1.67),m*.075,Y(1.64));c.lineTo(m*.09,Y(1.70));c.fill()}c.beginPath();c.moveTo(0,Y(1.705));c.lineTo(.012,Y(1.676));c.lineTo(-.012,Y(1.676));c.fill();for(let i=-5;i<6;i++)c.fillRect(i*.0065-.0008,Y(1.666),.0017,.032);break;
      case'eyeblack':c.fillStyle='#141212';for(const m of[-1,1]){c.beginPath();c.moveTo(m*.016,Y(1.711));c.lineTo(m*.058,Y(1.715));c.lineTo(m*.056,Y(1.703));c.lineTo(m*.018,Y(1.699));c.fill()}break;
      case'barcode':{let x=-.034;while(x<.034){const t=.001+r()*.004;c.fillRect(x,Y(1.822),t,.044);x+=t+.0014+r()*.003}c.fillRect(-.0235,Y(1.633),.0018,.03);c.fillRect(.0225,Y(1.633),.0018,.03);break}
      case'star':logo(c,'star',A,.031,Y(1.727),.040,l);break;
      case'cracks':c.fillRect(-.17,0,.34,.30);c.strokeStyle=B;c.lineWidth=.0016;for(let i=0;i<26;i++){let x=(r()-.5)*.16,y=1.60+r()*.22;c.beginPath();c.moveTo(x,Y(y));for(let q=0;q<4;q++){x+=(r()-.5)*.03;y+=(r()-.5)*.03;c.lineTo(x,Y(y))}c.stroke()}break;
      case'clown':c.fillStyle='#efeae0';c.fillRect(-.17,0,.34,.30);c.fillStyle=A;ell(0,1.690,.017,.014);c.beginPath();c.ellipse(0,Y(1.640),.040,.016,0,Math.PI,7);c.fill();c.fillStyle=B;for(const m of[-1,1])ell(m*.031,1.728,.012,.030);break}c.globalAlpha=1}
    if(l.mask!=='none'){const a=l.maskC,b=l.maskC2;c.fillStyle=a;
      if(l.mask==='ninja'&&!side){c.fillRect(-.17,Y(1.705),.34,.2)}else if(l.mask==='ninja'){c.fillRect(-.17,Y(1.72),.34,.2)}else c.fillRect(-.17,0,.34,.34);
      if(MASKP[l.mask])MASKP[l.mask](c,a,b,side,Y,r);
      if(!side&&l.mask!=='ninja'){for(const m of[-1,1]){ // eye openings
          c.fillStyle=b;if(l.mask==='bird'){for(let i=0;i<5;i++){c.save();c.translate(m*.034,Y(1.730));c.rotate(m*(-.2-i*.33));c.beginPath();c.ellipse(m*.03,-.006,.036-.003*i,.0062,0,0,7);c.fill();c.restore()}}
          if(l.mask==='luchador'){c.beginPath();c.ellipse(m*.032,Y(1.728),.031,.024,m*-.3,0,7);c.fill()}if(l.mask==='demon'){c.beginPath();c.moveTo(m*.010,Y(1.71));c.lineTo(m*.07,Y(1.775));c.lineTo(m*.06,Y(1.705));c.fill();c.beginPath();c.moveTo(m*.02,Y(1.79));c.quadraticCurveTo(m*.05,Y(1.80),m*.05,Y(1.85));c.quadraticCurveTo(m*.065,Y(1.81),m*.04,Y(1.775));c.fill()}
          if(l.mask==='robot'){c.strokeStyle=b;c.lineWidth=.002;for(let i=0;i<5;i++){c.beginPath();c.moveTo(m*(.02+i*.012),Y(1.84));c.lineTo(m*(.02+i*.012),Y(1.77+i*.006));c.lineTo(m*.08,Y(1.75-i*.012));c.stroke()}}
          c.fillStyle='#120c0a';c.beginPath();c.ellipse(m*.0315,Y(1.7265),.020,.0135,m*-.16,0,7);c.fill()}
        if(l.mask==='bird'){c.fillStyle='#f0b429';c.beginPath();c.moveTo(-.017,Y(1.742));c.quadraticCurveTo(0,Y(1.76),.017,Y(1.742));c.lineTo(.0065,Y(1.674));c.lineTo(-.0065,Y(1.674));c.fill()}
        c.fillStyle=b;ell(0,1.650,.036,.021);c.fillStyle=sk;ell(0,1.650,.029,.0155);c.fillStyle=mixc(sk,'#8a2f28',.45);ell(0,1.6495,.021,.0068);c.fillStyle=X0.m!=='closed'?'#250606':'rgba(40,8,6,.85)';ell(0,1.6502,.020,{open:.0150,grit:.006,slack:.0055,smile:.0035,closed:.0012}[X0.m])}
      if(side&&l.mask!=='ninja'){c.strokeStyle=b;c.lineWidth=.0035;for(let y=1.60;y<1.82;y+=.018){c.beginPath();c.moveTo(-.013,Y(y));c.lineTo(.013,Y(y+.012));c.moveTo(.013,Y(y));c.lineTo(-.013,Y(y+.012));c.stroke()}c.fillStyle=b;c.fillRect(-.022,Y(1.83),.003,.24);c.fillRect(.019,Y(1.83),.003,.24)}}
    if(!side){ // eyes and brows
      const D=k=>+l[k]||0,lid=1-.30*D('el'),lash='#160806',fold=mixc(sk,'#3a1008',.62),paintSk=l.mask==='none'&&['skull','cracks','clown','half'].includes(l.paint);
      for(const m of[-1,1]){const ex=m*.0312,ey=1.7265,a=.0148,I=[ex-m*a,ey-.0016],T=[ex+m*a,ey+.0014]; // inner corner, outer corner
        if(pain){const p=X0.e==='pinch';c.strokeStyle=lash;c.lineCap='round';c.lineWidth=.0034;c.beginPath();c.moveTo(I[0],Y(I[1]+(p?-.001:.001)));c.quadraticCurveTo(ex,Y(ey-(p?.0010:.0068)),T[0],Y(T[1]-(p?.002:0)));c.stroke();if(f){c.lineWidth=.0018;for(const q of[.55,.85]){c.beginPath();c.moveTo(ex+m*a*q,Y(ey-.003*(1-q)));c.lineTo(ex+m*(a*q+.0035),Y(ey-.0055));c.stroke()}}
          c.strokeStyle=alpha(fold,.75);c.lineWidth=.0015;for(let i=0;i<(p?3:1);i++){c.beginPath();if(p){c.moveTo(ex+m*.0165,Y(ey-.001));c.lineTo(ex+m*.0245,Y(ey+.0070-i*.0070))}else{c.moveTo(ex-m*.012,Y(ey+.0055));c.quadraticCurveTo(ex,Y(ey+.0085),ex+m*.0135,Y(ey+.0050))}c.stroke()}}
        else{const up={wide:.0158,squint:.0060*(.6+.4*lid),open:.0094*lid}[X0.e],dn={wide:.0128,squint:.0068,open:.0098}[X0.e],eye=()=>{c.beginPath();c.moveTo(I[0],Y(I[1]));c.bezierCurveTo(ex-m*.007,Y(ey+up*1.20),ex+m*.0065,Y(ey+up*1.28),T[0],Y(T[1]));c.bezierCurveTo(ex+m*.008,Y(ey-dn*.95),ex-m*.004,Y(ey-dn*1.05),I[0],Y(I[1]))};
          c.save();eye();c.clip();c.fillStyle='#efe7da';c.fillRect(ex-.02,Y(ey+.02),.04,.04);const ix=ex-m*.0006+(X0.g||0),iy=ey+(X0.e==='wide'?.0012:.0008),R0=.0077;
          c.fillStyle=mixc(l.eyeC,'#080606',.72);ell(ix,iy,R0,R0);c.fillStyle=l.eyeC;ell(ix,iy,R0*.80,R0*.80);c.save();c.beginPath();c.ellipse(ix,Y(iy),R0*.80,R0*.80,0,0,7);c.clip();soft(ix,iy-.0045,.0075,.0050,mixc(l.eyeC,'#ffffff',.55),.80);soft(ix,iy+.0062,.0085,.0050,'#080404',.75);c.restore();
          c.fillStyle='#070404';ell(ix,iy,.0035,.0035);soft(ex,ey+up*.95,.019,.0062,'#2a1210',.72);c.fillStyle='#ffffff';ell(ix+.0024,iy+.0030,.0019,.0019);c.fillStyle='rgba(255,255,255,.55)';ell(ix-.0024,iy-.0030,.0010,.0010);c.fillStyle=alpha('#c4695c',.7);ell(I[0]+m*.0012,I[1],.0017,.0014);c.restore();
          // tapered upper lash, thin lower lid, crease above
          const w=f?.0042:.0032;c.fillStyle=lash;c.beginPath();c.moveTo(I[0]-m*.0006,Y(I[1]-.0004));c.bezierCurveTo(ex-m*.007,Y(ey+up*1.20+w*.75),ex+m*.0065,Y(ey+up*1.28+w),T[0]+m*(f?.0052:.0014),Y(T[1]+(f?.0040:.0006)));c.lineTo(T[0],Y(T[1]-.0008));c.bezierCurveTo(ex+m*.0065,Y(ey+up*1.28-.0002),ex-m*.007,Y(ey+up*1.20-.0002),I[0],Y(I[1]));c.fill();
          c.strokeStyle=alpha(fold,.75);c.lineCap='round';c.lineWidth=.0015;c.beginPath();c.moveTo(ex-m*.0105,Y(ey-dn*.42));c.quadraticCurveTo(ex+m*.002,Y(ey-dn*.98),ex+m*.0128,Y(ey-dn*.34));c.stroke();c.strokeStyle=alpha(fold,.62);c.lineWidth=.0016;c.beginPath();c.moveTo(ex-m*.0128,Y(ey+up*.52+.0020));c.quadraticCurveTo(ex+m*.001,Y(ey+up*1.02+.0058),ex+m*.0150,Y(ey+up*.36+.0040));c.stroke()}
        if(l.brows>0&&l.mask==='none'||l.mask==='ninja'){const hc=mixc(l.hair==='none'&&!+l.beard?'#3a2a20':+l.beard&&l.hair==='none'?(l.beardC||l.hairC):l.hairC,'#140a08',.46),y0=1.7462+(X0.e==='wide'?.0055:X0.e==='squint'?-.0012:0),d=X0.b+.0010-(X0.r&&m>0?.0050:0),B=Math.min(1.35,l.brows)*(1+.45*D('bt')),t0=(f?.0040:.0062)*B,xi=m*.0092,xo=m*.0505,yi=y0-(f?.0020:.0046)-d,ym=y0+(f?.0062:.0044)+(X0.r&&m>0?.0050:0),yo=y0-.0012;
          c.globalAlpha=Math.min(1,.55+.5*l.brows)*(paintSk?.75:1);c.fillStyle=hc;c.beginPath();c.moveTo(xi,Y(yi+t0*.70));c.bezierCurveTo(m*.019,Y(yi+t0*.9+.0025),m*.029,Y(ym+t0*.72),m*.0365,Y(ym+t0*.40));c.quadraticCurveTo(m*.046,Y(ym-.0008),xo,Y(yo));c.quadraticCurveTo(m*.044,Y(ym-t0*.62),m*.035,Y(ym-t0*.48));c.bezierCurveTo(m*.028,Y(ym-t0*.45),m*.018,Y(yi-t0*.55+.0018),xi+m*.0006,Y(yi-t0*.72));c.closePath();c.fill();
          c.strokeStyle=hc;c.lineWidth=.0011;for(let i=0;i<46*B;i++){const t=r(),x=m*(.0098+t*.036),yy=yi+(ym-yi)*Math.sin(Math.min(1,t*1.45)*1.571)-(t>.72?(t-.72)*.016:0)+(r()-.5)*t0*1.5*(1-t*.5);c.beginPath();c.moveTo(x,Y(yy));c.lineTo(x+m*.0045,Y(yy+.0026-t*.0034));c.stroke()}c.globalAlpha=1}}}
    c.restore()}
  c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='overlay';c.globalAlpha=.11;c.fillStyle=c.createPattern(noiseTile(),'repeat');c.fillRect(0,0,HS*2,HS);c.globalAlpha=1;c.globalCompositeOperation='source-over';
  if(km){km.fillStyle=l.mask!=='none'?'#72ff00':'#a80000';km.fillRect(0,0,mk.width,mk.height)}}

/* fine surface detail shared by everything: r,g = skin pores slope, b,a = cloth weave slope */
let DETAIL;function detailTex(){if(DETAIL)return DETAIL;const n=256,h=new Float32Array(n*n),r=rng(9),d=new Uint8Array(n*n*4);
  for(let i=0;i<4200;i++){const x=r()*n,y=r()*n,q=1.2+r()*2.6,a=.4+r()*.6;for(let v=-4;v<=4;v++)for(let u=-4;u<=4;u++){const e=Math.hypot(u,v)/q;if(e<1)h[((y+v+n|0)%n)*n+((x+u+n|0)%n)]-=a*(1-e*e)}}
  const w=(x,y)=>Math.max(Math.abs(Math.sin(x*Math.PI/4)),Math.abs(Math.sin(y*Math.PI/4)))+((x>>3)+(y>>3)&1)*.2;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=(x+1)%n,b=(y+1)%n,i=(y*n+x)*4;d[i]=128+(h[y*n+a]-h[y*n+x])*70;d[i+1]=128+(h[b*n+x]-h[y*n+x])*70;d[i+2]=128+(w(a,y)-w(x,y))*90;d[i+3]=128+(w(x,b)-w(x,y))*90}
  const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return DETAIL=t}
function ctex(c,srgb=true){const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;return t}

/* clothing lag: loose cloth trails the body and ripples */
/* mask artwork, painted straight onto the head */
const MASKP=(()=>{const P=(c,p)=>{c.beginPath();p.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));c.closePath();c.fill()},E=(c,x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill()},R=(c,w)=>{c.lineWidth=w;c.lineCap=c.lineJoin='round'};
const both=f=>{for(const m of[-1,1])f(m)};
return{
 jaguar(c,a,b,sd,Y,r){c.fillStyle=b;for(let i=0;i<46;i++){const x=(r()-.5)*.20,y=1.58+r()*.27;if(!sd&&Math.abs(y-1.7265)<.024&&Math.abs(x)<.056)continue;E(c,x,Y(y),.0055+r()*.004,.0045+r()*.003,r()*3);c.fillStyle=mixc(a,b,.35);E(c,x,Y(y),.003,.0025);c.fillStyle=b}if(!sd)both(m=>P(c,[[m*.006,Y(1.712)],[m*.060,Y(1.758)],[m*.052,Y(1.716)],[m*.020,Y(1.700)]]))},
 bat(c,a,b,sd,Y){c.fillStyle=b;if(sd)return;both(m=>P(c,[[0,Y(1.752)],[m*.018,Y(1.778)],[m*.030,Y(1.756)],[m*.095,Y(1.800)],[m*.082,Y(1.735)],[m*.066,Y(1.712)],[m*.050,Y(1.724)],[m*.034,Y(1.700)],[m*.016,Y(1.716)],[0,Y(1.690)]]))},
 sunface(c,a,b,sd,Y){c.fillStyle=b;if(sd){E(c,0,Y(1.76),.035,.035);for(let i=0;i<12;i++){const t=i*.5236;P(c,[[Math.cos(t-.12)*.042,Y(1.76)+Math.sin(t-.12)*.042],[Math.cos(t)*.078,Y(1.76)+Math.sin(t)*.078],[Math.cos(t+.12)*.042,Y(1.76)+Math.sin(t+.12)*.042]])}return}both(m=>{for(let i=0;i<11;i++){const t=i*.571,x=m*.0315,y=Y(1.7265);P(c,[[x+Math.cos(t-.20)*.026,y+Math.sin(t-.20)*.020],[x+Math.cos(t)*.050,y+Math.sin(t)*.042],[x+Math.cos(t+.20)*.026,y+Math.sin(t+.20)*.020]])}E(c,m*.0315,Y(1.7265),.027,.021)});E(c,0,Y(1.800),.011,.011)},
 web(c,a,b,sd,Y){c.strokeStyle=b;R(c,.0026);const y0=Y(sd?1.75:1.712);for(let i=0;i<14;i++){const t=i*.4488;c.beginPath();c.moveTo(0,y0);c.lineTo(Math.cos(t)*.2,y0+Math.sin(t)*.2);c.stroke()}for(let q=1;q<8;q++){c.beginPath();for(let i=0;i<=14;i++){const t=i*.4488,L=q*.021;const x=Math.cos(t)*L,y=y0+Math.sin(t)*L;if(!i)c.moveTo(x,y);else{const u=t-.2244;c.quadraticCurveTo(Math.cos(u)*L*.86,y0+Math.sin(u)*L*.86,x,y)}}c.stroke()}if(!sd){c.fillStyle=b;both(m=>P(c,[[m*.008,Y(1.712)],[m*.030,Y(1.752)],[m*.072,Y(1.764)],[m*.060,Y(1.718)],[m*.034,Y(1.706)]]))}},
 boltface(c,a,b,sd,Y){c.fillStyle=b;if(sd){P(c,[[-.02,Y(1.84)],[.045,Y(1.84)],[.012,Y(1.765)],[.050,Y(1.765)],[-.035,Y(1.63)],[-.005,Y(1.735)],[-.048,Y(1.735)]]);return}both(m=>P(c,[[m*.008,Y(1.845)],[m*.050,Y(1.845)],[m*.030,Y(1.775)],[m*.066,Y(1.778)],[m*.052,Y(1.716)],[m*.090,Y(1.716)],[m*.040,Y(1.602)],[m*.050,Y(1.690)],[m*.008,Y(1.700)],[m*.020,Y(1.750)],[m*.002,Y(1.752)]]))},
 shark(c,a,b,sd,Y){if(sd){c.strokeStyle=b;R(c,.004);both(m=>{for(let i=0;i<3;i++){c.beginPath();c.moveTo(m*(.045+i*.013),Y(1.70));c.quadraticCurveTo(m*(.055+i*.013),Y(1.67),m*(.045+i*.013),Y(1.64));c.stroke()}});return}c.fillStyle='#1a0808';c.beginPath();c.ellipse(0,Y(1.652),.060,.036,0,0,7);c.fill();c.fillStyle=b;for(let i=-5;i<=5;i++){const x=i*.0105,k=Math.sqrt(1-(i/5.8)**2);P(c,[[x-.0055,Y(1.652+.036*k)],[x+.0055,Y(1.652+.036*k)],[x,Y(1.652+.036*k-.015)]]);P(c,[[x-.0055,Y(1.652-.036*k)],[x+.0055,Y(1.652-.036*k)],[x,Y(1.652-.036*k+.015)]])}both(m=>P(c,[[m*.006,Y(1.712)],[m*.024,Y(1.746)],[m*.064,Y(1.752)],[m*.056,Y(1.716)]]))},
 bones(c,a,b,sd,Y){c.fillStyle=b;if(sd){for(let i=0;i<6;i++)E(c,0,Y(1.62+i*.036),.020,.010);return}E(c,0,Y(1.772),.066,.070);both(m=>{E(c,m*.036,Y(1.700),.026,.022);c.fillStyle='#120c0a';E(c,m*.0315,Y(1.7265),.027,.023);c.fillStyle=b});c.fillStyle='#120c0a';P(c,[[0,Y(1.712)],[.010,Y(1.688)],[-.010,Y(1.688)]]);c.fillStyle=b;c.fillRect(-.040,Y(1.668),.080,.038);c.strokeStyle='#120c0a';R(c,.0022);for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(i*.0088,Y(1.668));c.lineTo(i*.0088,Y(1.630));c.stroke()}},
 owl(c,a,b,sd,Y){c.strokeStyle=b;c.fillStyle=b;R(c,.003);if(sd){for(let q=0;q<7;q++)for(let i=-3;i<=3;i++){c.beginPath();c.arc((i+(q%2)*.5)*.024,Y(1.83-q*.032),.012,0,3.14);c.stroke()}return}both(m=>{E(c,m*.034,Y(1.7265),.036,.036);c.strokeStyle=mixc(b,a,.55);for(let i=0;i<22;i++){const t=i*.2856;c.beginPath();c.moveTo(m*.034+Math.cos(t)*.022,Y(1.7265)+Math.sin(t)*.022);c.lineTo(m*.034+Math.cos(t)*.035,Y(1.7265)+Math.sin(t)*.035);c.stroke()}c.fillStyle='#e8a020';E(c,m*.0315,Y(1.7265),.024,.020);c.fillStyle=b});P(c,[[0,Y(1.775)],[.018,Y(1.810)],[.050,Y(1.838)],[0,Y(1.800)],[-.050,Y(1.838)],[-.018,Y(1.810)]]);c.fillStyle='#e8a020';P(c,[[-.012,Y(1.712)],[.012,Y(1.712)],[0,Y(1.676)]])},
 claws(c,a,b,sd,Y){c.fillStyle=b;if(sd){for(let i=-1;i<2;i++)P(c,[[i*.03-.008,Y(1.85)],[i*.03+.008,Y(1.85)],[i*.022,Y(1.66)]]);return}both(m=>{for(let i=0;i<3;i++)P(c,[[m*(.026+i*.030),Y(1.850)],[m*(.042+i*.030),Y(1.850)],[m*(.018+i*.018),Y(1.752-i*.012)]]);for(let i=0;i<3;i++)P(c,[[m*(.100),Y(1.672-i*.020)],[m*(.100),Y(1.660-i*.020)],[m*(.040),Y(1.676-i*.014)]]);P(c,[[m*.006,Y(1.708)],[m*.018,Y(1.746)],[m*.070,Y(1.766)],[m*.058,Y(1.716)]])})},
 split(c,a,b,sd,Y){c.fillStyle=b;c.fillRect(sd?-.17:0,0,.17,.34);c.fillStyle=a;if(!sd){c.beginPath();c.ellipse(.0315,Y(1.7265),.030,.024,-.2,0,7);c.fill();c.fillStyle=b;c.beginPath();c.ellipse(-.0315,Y(1.7265),.030,.024,.2,0,7);c.fill();c.strokeStyle='#120c0a';R(c,.0026);c.beginPath();c.moveTo(0,Y(1.86));c.lineTo(0,Y(1.672));c.stroke()}},
 burning(c,a,b,sd,Y){for(const[k,col]of[[1,b],[.62,mixc(b,'#ffe08a',.6)]]){c.fillStyle=col;c.beginPath();c.moveTo(-.12,Y(1.56));const n=9;for(let i=0;i<=n;i++){const x=-.11+i*.22/n,h=(sd?.16:.10+.09*Math.abs(i/n-.5)*2)*k*(i%2?1:.62);c.quadraticCurveTo(x-.010,Y(1.60+h*.4),x,Y(1.60+h));c.quadraticCurveTo(x+.004,Y(1.60+h*.35),x+.012,Y(1.60+h*.30))}c.lineTo(.12,Y(1.56));c.fill()}if(!sd){c.fillStyle=b;both(m=>P(c,[[m*.008,Y(1.708)],[m*.014,Y(1.740)],[m*.034,Y(1.775)],[m*.036,Y(1.752)],[m*.066,Y(1.782)],[m*.058,Y(1.716)]]))}},
 cross(c,a,b,sd,Y){c.fillStyle=b;c.save();c.translate(0,Y(1.735));c.rotate(.62);c.fillRect(-.2,-.010,.4,.020);c.rotate(-1.24);c.fillRect(-.2,-.010,.4,.020);c.restore();c.strokeStyle=mixc(a,'#17171a',.6);R(c,.0022);c.setLineDash([.006,.005]);c.beginPath();c.moveTo(-.2,Y(1.735+.143));c.lineTo(.2,Y(1.735-.143));c.moveTo(.2,Y(1.735+.143));c.lineTo(-.2,Y(1.735-.143));c.stroke();c.setLineDash([]);if(!sd)both(m=>{c.fillStyle=mixc(a,'#17171a',.6);E(c,m*.0315,Y(1.7265),.026,.0195)})},
 checks(c,a,b,sd,Y){c.fillStyle=b;for(let i=-7;i<7;i++)for(let j=0;j<18;j++){const y=1.56+j*.0165;if(!sd&&y<1.775&&y>1.60)continue;if((i+j)&1)c.fillRect(i*.0165,Y(y+.0165),.0166,.0166)}if(!sd){both(m=>P(c,[[m*.006,Y(1.710)],[m*.020,Y(1.752)],[m*.078,Y(1.756)],[m*.066,Y(1.708)]]));c.fillRect(-.007,Y(1.776),.014,.066)}},
 starface(c,a,b,sd,Y){c.fillStyle=b;const st=(x,y,R0,q=0)=>{c.beginPath();for(let i=0;i<10;i++){const t=-1.571+q+i*.6283,L=i%2?R0*.44:R0;c.lineTo(x+Math.cos(t)*L,y+Math.sin(t)*L)}c.closePath();c.fill()};if(sd)st(0,Y(1.75),.070);else{both(m=>st(m*.0330,Y(1.7265),.046,m*.15));st(0,Y(1.806),.022)}},
 steps(c,a,b,sd,Y){c.fillStyle=b;const row=(y,h,w,g)=>{for(let x=-.11;x<.11;x+=g)c.fillRect(x,Y(y),w,h)};row(1.822,.010,.013,.022);row(1.806,.010,.022,.022);c.fillRect(-.2,Y(1.794),.4,.007);if(sd){row(1.70,.010,.013,.022);row(1.684,.012,.022,.022);return}both(m=>{for(let i=0;i<4;i++)c.fillRect(m>0?.052+i*.010:-.066-i*.010+.004,Y(1.700-i*.013),.030,.0105);c.fillRect(m>0?.010:-.060,Y(1.756),.050,.010);c.fillRect(m>0?.052:-.062,Y(1.756),.010,.044);c.fillRect(m>0?.010:-.050,Y(1.708),.040,.007)});c.fillRect(-.006,Y(1.786),.012,.080)},
 visor(c,a,b,sd,Y){c.fillStyle=mixc(a,'#17171a',.55);for(let i=0;i<26;i++)E(c,(i%2?1:-1)*(.04+(i*.0137)%.06),Y(1.58+(i*.0531)%.27),.0035,.0035);if(sd)return;c.fillStyle='#120c0a';c.beginPath();c.roundRect(-.074,Y(1.752),.148,.050,.012);c.fill();c.strokeStyle=b;R(c,.005);c.stroke();c.fillStyle=b;for(let i=-2;i<3;i++)c.fillRect(i*.012-.002,Y(1.668),.004,.040)},
 petals(c,a,b,sd,Y){c.fillStyle=b;if(sd){for(let i=0;i<6;i++)E(c,Math.cos(i*1.047)*.034,Y(1.75)+Math.sin(i*1.047)*.034,.022,.014,i*1.047);return}both(m=>{for(let i=0;i<7;i++){const t=-.6+i*.55;E(c,m*.034+Math.cos(t)*m*.032,Y(1.7265)-Math.sin(t)*.028,.017,.0095,m*-t)}c.fillStyle=mixc(b,'#ffffff',.55);E(c,m*.0315,Y(1.7265),.0265,.0205);c.fillStyle=b;E(c,m*.050,Y(1.672),.011,.009)});E(c,0,Y(1.806),.010,.018)},
 racer(c,a,b,sd,Y){c.fillStyle=b;c.fillRect(-.024,0,.018,.34);c.fillRect(.006,0,.018,.34);c.fillStyle='#120c0a';for(let y=1.60;y<1.85;y+=.030)for(const x of[-.040,.040])E(c,x*(sd?1:1.6),Y(y),.0032,.0032);if(!sd){c.fillStyle=b;both(m=>P(c,[[m*.008,Y(1.706)],[m*.026,Y(1.752)],[m*.080,Y(1.766)],[m*.070,Y(1.742)],[m*.090,Y(1.738)],[m*.060,Y(1.712)]]))}},
 grille(c,a,b,sd,Y){c.fillStyle=b;if(sd){for(let i=0;i<5;i++)c.fillRect(-.05,Y(1.80-i*.034),.10,.012);return}c.fillStyle='#17171a';c.fillRect(-.052,Y(1.704),.104,.100);c.fillStyle=b;for(let i=-5;i<=5;i++)c.fillRect(i*.0095-.0022,Y(1.704),.0044,.100);c.fillRect(-.056,Y(1.710),.112,.008);c.fillRect(-.056,Y(1.612),.112,.008);both(m=>{c.fillStyle='#ffe9b0';E(c,m*.0335,Y(1.7265),.029,.023)});c.fillStyle=b;for(let i=-2;i<3;i++){c.fillStyle='#ffb02a';E(c,i*.020,Y(1.806),.0055,.004)}},
 gilded(c,a,b,sd,Y){c.strokeStyle=b;c.fillStyle=b;R(c,.003);const sw=(m,x,y,s)=>{c.beginPath();c.moveTo(m*x,Y(y));c.bezierCurveTo(m*(x+.03*s),Y(y+.03*s),m*(x+.05*s),Y(y-.01*s),m*(x+.026*s),Y(y-.006*s));c.stroke();c.beginPath();c.moveTo(m*x,Y(y));c.bezierCurveTo(m*(x+.01*s),Y(y-.04*s),m*(x+.05*s),Y(y-.04*s),m*(x+.036*s),Y(y-.018*s));c.stroke()};both(m=>{sw(m,.010,1.785,1.1);sw(m,.030,1.800,1);sw(m,.028,1.668,.9);sw(m,.012,1.625,.8);if(!sd){P(c,[[m*.006,Y(1.712)],[m*.028,Y(1.756)],[m*.084,Y(1.770)],[m*.060,Y(1.712)]])}});P(c,[[0,Y(1.835)],[.012,Y(1.812)],[0,Y(1.785)],[-.012,Y(1.812)]])},
 goalie(c,a,b,sd,Y){c.fillStyle=b;if(sd){c.fillRect(-.2,Y(1.79),.4,.014);c.fillRect(-.2,Y(1.68),.4,.014);return}P(c,[[0,Y(1.780)],[.020,Y(1.842)],[-.020,Y(1.842)]]);both(m=>{P(c,[[m*.034,Y(1.690)],[m*.050,Y(1.690)],[m*.046,Y(1.622)]]);c.fillStyle='#120c0a';for(let i=0;i<4;i++)for(let j=0;j<2;j++)E(c,m*(.060+j*.014),Y(1.690-i*.018),.0036,.0036);for(let i=0;i<3;i++)E(c,m*(.024+i*.018),Y(1.784+i*.004),.0036,.0036);E(c,m*.0315,Y(1.7265),.028,.022);c.fillStyle=b});c.fillStyle='#120c0a';for(let i=-2;i<3;i++)E(c,i*.013,Y(1.612),.0032,.0032)},
 mothmask(c,a,b,sd,Y){c.fillStyle=b;if(sd)return;both(m=>{c.beginPath();c.moveTo(m*.004,Y(1.700));c.bezierCurveTo(m*.03,Y(1.86),m*.12,Y(1.84),m*.095,Y(1.735));c.bezierCurveTo(m*.09,Y(1.70),m*.03,Y(1.72),m*.004,Y(1.700));c.fill();c.beginPath();c.moveTo(m*.004,Y(1.700));c.bezierCurveTo(m*.05,Y(1.71),m*.09,Y(1.68),m*.058,Y(1.638));c.bezierCurveTo(m*.03,Y(1.63),m*.02,Y(1.67),m*.004,Y(1.700));c.fill();c.fillStyle=a;E(c,m*.066,Y(1.782),.013,.013);E(c,m*.048,Y(1.668),.008,.008);c.fillStyle=mixc(a,'#17171a',.5);E(c,m*.066,Y(1.782),.007,.007);c.fillStyle=b})},
 tigermask(c,a,b,sd,Y){c.fillStyle=b;const st=(x0,y0,x1,y1,w)=>{c.beginPath();c.moveTo(x0,Y(y0+w));c.quadraticCurveTo((x0+x1)/2,Y((y0+y1)/2+w*.6),x1,Y(y1));c.quadraticCurveTo((x0+x1)/2,Y((y0+y1)/2-w*.6),x0,Y(y0-w));c.fill()};both(m=>{for(let i=0;i<4;i++)st(m*.108,1.82-i*.048,m*(.046+.008*i),1.806-i*.052,.008);if(sd)for(let i=0;i<4;i++)st(m*.10,1.80-i*.045,m*.008,1.79-i*.045,.008)});if(!sd){for(let i=0;i<3;i++)P(c,[[-.026+i*.008,Y(1.838-i*.020)],[.026-i*.008,Y(1.838-i*.020)],[0,Y(1.820-i*.020)]]);both(m=>P(c,[[m*.008,Y(1.710)],[m*.026,Y(1.748)],[m*.072,Y(1.756)],[m*.056,Y(1.714)]]))}},
 heartmask(c,a,b,sd,Y){c.fillStyle=b;const h=(x,y,s,q=0)=>{c.save();c.translate(x,y);c.rotate(q);c.scale(s,s);c.beginPath();c.moveTo(0,.9);c.bezierCurveTo(-1.5,-.1,-.8,-1.1,0,-.4);c.bezierCurveTo(.8,-1.1,1.5,-.1,0,.9);c.fill();c.restore()};if(sd){h(0,Y(1.75),.055);return}both(m=>h(m*.0335,Y(1.7265),.033,m*.18));h(0,Y(1.808),.016);both(m=>h(m*.052,Y(1.655),.010))},
 drips(c,a,b,sd,Y,r){for(const[k,col]of[[0,b],[1,mixc(b,'#d9d23a',.75)]]){c.fillStyle=col;c.beginPath();c.moveTo(-.2,0);for(let x=-.12;x<=.121;x+=.012){const h=.055+r()*.085-k*.035;c.lineTo(x-.003,Y(1.86-h));c.quadraticCurveTo(x+.001,Y(1.86-h-.010),x+.005,Y(1.86-h));c.lineTo(x+.006,Y(1.845-k*.01))}c.lineTo(.2,0);c.fill()}if(!sd){c.fillStyle=a;both(m=>E(c,m*.0315,Y(1.7265),.027,.021))}},
 wave(c,a,b,sd,Y){c.fillStyle=b;for(let i=-9;i<=9;i++){const h=.010+.034*Math.abs(Math.sin(i*1.7)*Math.cos(i*.6));c.fillRect(i*.0105-.0032,Y((sd?1.74:1.795)+h),.0064,h*2)}if(!sd){both(m=>P(c,[[m*.006,Y(1.710)],[m*.030,Y(1.750)],[m*.064,Y(1.744)],[m*.056,Y(1.712)]]));c.fillRect(-.050,Y(1.676),.100,.004)}},
 thirdeye(c,a,b,sd,Y){c.strokeStyle=c.fillStyle=b;R(c,.003);if(sd){for(let q=1;q<5;q++){c.beginPath();c.arc(0,Y(1.75),q*.018,0,7);c.stroke()}return}E(c,0,Y(1.800),.030,.017);c.fillStyle='#120c0a';E(c,0,Y(1.800),.013,.014);c.fillStyle='#7ad0ff';E(c,0,Y(1.800),.007,.008);c.fillStyle=b;for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(i*.0085,Y(1.820-Math.abs(i)*.0012));c.lineTo(i*.015,Y(1.846-Math.abs(i)*.004));c.stroke()}both(m=>{P(c,[[m*.007,Y(1.710)],[m*.030,Y(1.750)],[m*.082,Y(1.738)],[m*.050,Y(1.712)]]);for(let i=0;i<3;i++)E(c,m*(.040+i*.012),Y(1.690-i*.016),.0042,.0042)})},
 waves(c,a,b,sd,Y){c.strokeStyle=b;R(c,.006);for(let q=0;q<9;q++){const y=1.585+q*.032;if(!sd&&y>1.70&&y<1.755)continue;c.beginPath();for(let x=-.13;x<=.131;x+=.006)c.lineTo(x,Y(y+.007*Math.sin(x*150+q)));c.stroke()}if(!sd){c.fillStyle=b;both(m=>P(c,[[m*.006,Y(1.710)],[m*.022,Y(1.750)],[m*.078,Y(1.752)],[m*.060,Y(1.712)]]))}},
 plaidmask(c,a,b,sd,Y){c.save();c.globalAlpha=.75;c.fillStyle=b;for(let i=-4;i<=4;i++)c.fillRect(i*.032-.007,0,.014,.34);for(let y=1.56;y<1.87;y+=.032)c.fillRect(-.2,Y(y),.4,.014);c.fillStyle='#f2ede2';c.globalAlpha=.5;for(let i=-4;i<=4;i++)c.fillRect(i*.032+.012,0,.0024,.34);for(let y=1.56;y<1.87;y+=.032)c.fillRect(-.2,Y(y-.018),.4,.0024);c.restore();if(!sd){c.fillStyle=mixc(b,'#000000',.35);both(m=>E(c,m*.0330,Y(1.7265),.031,.024))}},
 burst(c,a,b,sd,Y){const s=(x,y,R1,R2,n,q=0)=>{c.beginPath();for(let i=0;i<n*2;i++){const t=q+i*Math.PI/n,L=i%2?R2:R1;c.lineTo(x+Math.cos(t)*L,y+Math.sin(t)*L)}c.closePath();c.fill()};c.fillStyle=b;s(0,Y(sd?1.75:1.735),.110,.066,13);c.fillStyle=mixc(b,'#fff0a0',.65);s(0,Y(sd?1.75:1.735),.078,.050,13,.2);if(!sd){c.fillStyle=a;both(m=>E(c,m*.0315,Y(1.7265),.027,.021))}},
 crackmask(c,a,b,sd,Y,r){c.fillStyle=mixc(a,'#000000',.18);for(let i=0;i<30;i++)E(c,(r()-.5)*.2,Y(1.58+r()*.27),.004+r()*.016,.003+r()*.010,r()*3);c.strokeStyle=b;R(c,.0024);for(let i=0;i<22;i++){let x=(r()-.5)*.20,y=1.60+r()*.25;c.beginPath();c.moveTo(x,Y(y));for(let k=0;k<5;k++){x+=(r()-.5)*.036;y-=r()*.022;c.lineTo(x,Y(y))}c.stroke()}if(!sd){c.fillStyle=b;both(m=>P(c,[[m*.006,Y(1.704)],[m*.012,Y(1.740)],[m*.060,Y(1.758)],[m*.066,Y(1.726)],[m*.044,Y(1.704)]]))}},
 officialmask(c,a,b,sd,Y){c.fillStyle=b;for(let i=-6;i<=6;i++)if(i&1)c.fillRect(i*.0165-.00825,0,.0165,.34);if(!sd){c.fillStyle=a;both(m=>E(c,m*.0325,Y(1.7265),.030,.023))}},
 clownmask(c,a,b,sd,Y){if(sd)return;c.fillStyle=b;both(m=>P(c,[[m*.0315,Y(1.800)],[m*.050,Y(1.7265)],[m*.0315,Y(1.655)],[m*.013,Y(1.7265)]]));c.fillStyle='#d8322a';E(c,0,Y(1.694),.0175,.0165);c.beginPath();c.moveTo(-.062,Y(1.640));c.quadraticCurveTo(0,Y(1.700),.062,Y(1.640));c.quadraticCurveTo(0,Y(1.612),-.062,Y(1.640));c.fill()},
}})();
const BAND='{float al=max(.03,dot(diffuseColor.rgb,vec3(.3,.59,.11))),rr=dot(outgoingLight,vec3(.3,.59,.11))/al,q=rr*2.6,s=(floor(q)+smoothstep(.30,.70,fract(q)))/2.6;outgoingLight*=mix(1.,(s+.05)/(rr+.05),.55*(1.-smoothstep(1.6,2.6,rr)));}';
/* an ink line round everyone: the same mesh, pushed out a little and drawn inside out */
const INK={on:true,m:null,all:new Set()};
function inkMaterial(rg,s,head){const m=new THREE.MeshBasicMaterial({color:new THREE.Color('#0d0605'),side:THREE.BackSide,toneMapped:false,fog:true});m.customProgramCacheKey=()=>'ink'+(rg?1:0)+(head?1:0);m.onBeforeCompile=q=>{q.uniforms.uJaw=head||{value:0};q.uniforms.uS={value:s};if(rg)swayVS(q,rg);q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\n'+(head?'attribute float part;attribute vec3 rest;':'')+'uniform float uJaw,uS;').replace('#include <begin_vertex>','#include <begin_vertex>\n'+(head?'if(part>.5){float jw=smoothstep(1.654,1.640,rest.y)*smoothstep(-.03,.05,rest.z)*smoothstep(1.575,1.60,rest.y);transformed.y-=uJaw*jw*.017*uS;transformed.z-=uJaw*jw*.005*uS;}':'')).replace('#include <project_vertex>','{float vd=-(modelViewMatrix*vec4(transformed,1.)).z;transformed+=normalize(objectNormal)*(.0012+.00105*clamp(vd,1.,9.))'+(head?'*(part>.5?.72:1.)':'')+';}\n#include <project_vertex>')};return m}
const swayVS=(s,rg)=>{if(!rg)return;Object.assign(s.uniforms,rg.sw);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float loose;uniform vec3 uSway;uniform float uFl,uTm;').replace('#include <skinning_vertex>','#include <skinning_vertex>\ntransformed+=loose*(uSway+vec3(sin(uTm*11.+position.y*24.+position.x*13.),0.,cos(uTm*9.+position.y*21.+position.z*15.))*uFl);')};
function bodyMaterial(tex,scale,rg){
  const u={tBody:{value:tex.tb},tMask:{value:tex.tm},tHead:{value:tex.th},tFace:{value:tex.tf},uFA:{value:-1},uFB:{value:-1},uFM:{value:0},uJaw:{value:0},tHM:{value:tex.thm},tDet:{value:detailTex()},uSweat:{value:.15},uHurt:{value:0},uS:{value:scale},uFlash:{value:0},uGlow:{value:new THREE.Color(0)}};
  const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.6,metalness:0,envMapIntensity:.55});m.userData.u=u;
  m.customProgramCacheKey=()=>'body'+(rg?1:0);m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);swayVS(s,rg);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao;attribute float part;attribute vec3 rest;varying vec3 vR;varying vec3 vRN;varying float vA;varying float vP;uniform float uS,uJaw;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=rest;vRN=normal;vA=ao;vP=part;if(part>.5){float jw=smoothstep(1.654,1.640,vR.y)*smoothstep(-.03,.05,vR.z)*smoothstep(1.575,1.60,vR.y);transformed.y-=uJaw*jw*.017*uS;transformed.z-=uJaw*jw*.005*uS;}');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D tBody,tMask,tHead,tFace,tHM,tDet;uniform float uFA,uFB,uFM,uSweat,uHurt,uFlash;uniform vec3 uGlow;varying vec3 vR;varying vec3 vRN;varying float vA;varying float vP;vec4 gM;\nvec3 face(float i,vec3 n,vec2 q){if(i<-.5)return n;vec2 u=(vec2(mod(i,3.),2.-floor(i/3.))+clamp(q,.004,.996))/vec2(3.,3.);return texture2D(tFace,u).rgb;}')
    .replace('#include <map_fragment>',`
      float fb=smoothstep(-.10,.10,normalize(vRN).z);vec3 C;
      if(vP<.5){vec2 a=vec2((vR.x+.8)/3.2,vR.y/1.6),b=vec2((-vR.x+.8)/3.2+.5,vR.y/1.6);
        C=mix(texture2D(tBody,b).rgb,texture2D(tBody,a).rgb,fb);gM=mix(texture2D(tMask,b),texture2D(tMask,a),fb);}
      else{vec2 a=vec2((vR.x+.17)/.68,(vR.y-1.54)/.34),b=vec2((-vR.x+.17)/.68+.5,(vR.y-1.54)/.34);fb=smoothstep(-.35,-.05,normalize(vRN).z);
        vec3 f=texture2D(tHead,a).rgb;{vec2 q=vec2((vR.x+.1)/.2,(vR.y-1.585)/.2);float in1=smoothstep(0.,.06,q.x)*smoothstep(1.,.94,q.x)*smoothstep(0.,.06,q.y)*smoothstep(1.,.94,q.y);f=mix(f,mix(face(uFA,f,q),face(uFB,f,q),uFM),in1);}C=mix(texture2D(tHead,b).rgb,f,fb);gM=texture2D(tHM,a);}
      float skin=1.-smoothstep(.1,.4,gM.g);
      float bruise=texture2D(tDet,vR.xy*.9+vR.z*.4).r*.6+texture2D(tDet,vR.xy*.23+.3).g*.7;
      C=mix(C,C*vec3(1.05,.52,.50),skin*uHurt*smoothstep(.55,.85,bruise));
      C*=mix(mix(vec3(.47,.46,.47),vec3(.40,.17,.13),skin),vec3(1.),smoothstep(.05,1.,vA));
      diffuseColor.rgb*=C;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(gM.r,gM.r*.62,uSweat*(1.-smoothstep(.1,.4,gM.g)));')
    .replace('#include <metalnessmap_fragment>','float metalnessFactor=gM.b*.8;')
    .replace('#include <opaque_fragment>',BAND+'\n#include <opaque_fragment>').replace('#include <normal_fragment_maps>',`{float ck=smoothstep(.75,1.,gM.g)*step(.6,gM.r);vec2 q=vec2(vR.x+vR.z*.8,vR.y+vR.z*.15);vec4 d=texture2D(tDet,q*9.)-.5;vec4 d2=texture2D(tDet,q*26.)-.5;
      vec3 T=normalize(cross(vec3(0.,1.,0.),normal)+vec3(1e-4,0.,0.)),B=cross(normal,T);float sk=1.-smoothstep(.1,.4,gM.g);
      vec2 g=d.xy*.17*sk*(1.-.6*step(.5,vP))+d2.zw*.75*ck;normal=normalize(normal+T*g.x+B*g.y);}`)
    .replace('#include <emissivemap_fragment>',`{float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);float sk=1.-smoothstep(.1,.4,gM.g);
      totalEmissiveRadiance+=diffuseColor.rgb*(vec3(.42,.20,.12)*fr+vec3(.055,.030,.020))*sk*vA+uGlow*fr*1.4+vec3(1.,.9,.8)*uFlash*fr;}`)};
  return m}
// a bandana: folded band, crossed creases, and a printed border of rings and drops
const PRINT=`{float a=atan(vR.x,vR.z+.02),h=vR.y-1.775;vec2 g=vec2(a*3.2,h*34.);vec2 c=fract(g+vec2(floor(g.y)*.5,0.))-.5;float d=length(c*vec2(1.,1.)),ink=smoothstep(.05,.0,abs(d-.27)-.045)+smoothstep(.13,.08,d);float sp=smoothstep(.10,.05,length(fract(g*2.+.5)-.5))*.6;
float dk=dot(diffuseColor.rgb,vec3(.33));vec3 pr=dk>.45?vec3(.10,.05,.05):vec3(.88,.86,.80);float band=smoothstep(.004,.0,h);diffuseColor.rgb=mix(diffuseColor.rgb,pr,clamp(ink+sp,0.,1.)*.72*(1.-band)*smoothstep(.098,.070,h));diffuseColor.rgb*=1.-.38*band*(.5+.5*sin(h*1500.+a*3.))-.30*smoothstep(.0025,.0,abs(h-.004));
float cr=sin(a*9.+h*70.)*.5+.5;diffuseColor.rgb*=1.-.22*pow(cr,7.);}`;
function hairMaterial(col,scale,hat,rough,cloth){const m=new THREE.MeshStandardMaterial({color:new THREE.Color(col),roughness:rough??(hat?.8:.64),envMapIntensity:rough?.6:.28});
  m.customProgramCacheKey=()=>'hair'+(hat?1:0)+(cloth?1:0);m.onBeforeCompile=s=>{s.uniforms.uS={value:scale};s.uniforms.tDet={value:detailTex()};
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float ao;varying float vA;varying vec3 vR;uniform float uS;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=ao;vR=position/uS;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vA;varying vec3 vR;uniform sampler2D tDet;')
    .replace('#include <map_fragment>',hat?'diffuseColor.rgb*=mix(.35,1.,vA);'+(cloth?PRINT:''):'float an=atan(vR.x,vR.z+.02);float st=texture2D(tDet,vec2(an*5.+vR.y*.6,vR.y*1.1)).r+texture2D(tDet,vec2(an*11.,vR.y*2.3+.4)).g;diffuseColor.rgb*=mix(.16,1.,vA)*mix(.60,1.42,smoothstep(.88,1.12,st));')
    .replace('#include <normal_fragment_maps>',hat?'{vec4 d=texture2D(tDet,vec2(vR.x+vR.z,vR.y)*22.)-.5;normal=normalize(normal+vec3(d.zw*.6,0.));}':'normal=normalize(normal+vec3((st-1.)*.8,0.,0.));').replace('#include <opaque_fragment>',BAND+'\n#include <opaque_fragment>')};return m}

function makeSkin(l,J,plain){const t={body:cv(TS*2,TS),mask:cv(1024,512),head:cv(HS*2,HS),hm:cv(8,8),face:cv(plain?6:FT*3,plain?6:FT*3)};
  paintBody(l,J,t);paintHead(l,t.head,null,t.hm);
  if(!plain){const w=cv(HS*2,HS),f=t.face.getContext('2d'),k=HS/.34,sx=.07*k,sy=(1.88-1.785)*k,n=.2*k;EXN.forEach((e,i)=>{paintHead(l,w,e);f.drawImage(w,sx,sy,n,n,i%3*FT,(i/3|0)*FT,FT,FT)})}
  t.tb=ctex(t.body);t.tm=ctex(t.mask,false);t.th=ctex(t.head);t.tf=ctex(t.face);t.thm=ctex(t.hm,false);return t}
/* coats, robes, kilts: a projected two-sided cloth material */
function layerMaterial(l,kind,s,rg){const kl=kind==='kilt'||kind==='skirt',W=512,c=cv(W*2,W),x=c.getContext('2d'),k=W/1.6,A=kl?l.lowC:l.overC,B=kl?l.lowC2:l.overC2,P=kl?l.lowPat:l.overPat,Y=y=>1.6-y,r=rng(5),lea=kind==='vest'||kind==='duster';
  for(let side=0;side<2;side++){x.setTransform(1,0,0,1,0,0);x.save();x.beginPath();x.rect(side*W,0,W,W);x.clip();x.setTransform(k,0,0,k,side*W+.8*k,0);pattern(x,P||'plain',A,B,-.8,0,.8,1.6,7,.08);for(let i=0;i<110;i++){const X=(r()-.5)*1.2,Z=r()*1.5,w=.04+r()*.08;x.strokeStyle=r()>.4?'rgba(0,0,0,.14)':'rgba(255,255,255,.07)';x.lineWidth=.004+r()*.007;x.beginPath();x.moveTo(X-w*.3,Z-w);x.quadraticCurveTo(X,Z,X+w*.2,Z+w);x.stroke()}
    if(kl){x.fillStyle='#1c1410';x.fillRect(-.8,Y(1.05),1.6,.04);x.fillStyle='rgba(0,0,0,.25)';for(let i=-14;i<15;i++)x.fillRect(i*.03,Y(1.0),.004,.6)}else{const L=Sculpt.LAYERS[kind],o=L.open;x.fillStyle=B;if(!side){for(const m of[-1,1]){x.fillRect(m>0?o:-o-.022,0,.022,1.6);if(L.vee){x.beginPath();x.moveTo(m*o,Y(1.18));x.lineTo(m*(o+.10),Y(1.42));x.lineTo(m*(o+.085),Y(1.56));x.lineTo(m*(o-.02),Y(1.56));x.fill()}}}x.fillRect(-.8,Y(L.hem+.022),1.6,.012);if(L.slv>.2)for(const m of[-1,1]){x.save();x.translate(m*.178,Y(1.468));x.scale(m,1);x.rotate(Math.atan2(.643,.766));x.fillRect(L.slv-.03,-.2,.018,.4);x.restore()}if(side&&l.overLogo&&l.overLogo!=='none')logo(x,l.overLogo,B,0,Y(1.27),.115,l)}x.restore()}
  x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='overlay';x.globalAlpha=.3;x.fillStyle=x.createPattern(noiseTile(),'repeat');x.fillRect(0,0,W*2,W);
  const t=ctex(c),shiny=kind==='robe',m=new THREE.MeshStandardMaterial({roughness:lea?.42:shiny?.36:.82,side:THREE.DoubleSide,envMapIntensity:.6});m.userData.t=t;
  m.customProgramCacheKey=()=>'layer'+(rg?1:0);m.onBeforeCompile=q=>{q.uniforms.uS={value:s};q.uniforms.tL={value:t};q.uniforms.tDet={value:detailTex()};swayVS(q,rg);q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute float ao;varying float vA;varying vec3 vR,vRN;uniform float uS;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=ao;vR=position/uS;vRN=normal;');
    q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying float vA;varying vec3 vR,vRN;uniform sampler2D tL,tDet;').replace('#include <map_fragment>','{float fb=smoothstep(-.1,.1,normalize(vRN).z);vec3 a=texture2D(tL,vec2((vR.x+.8)/3.2,vR.y/1.6)).rgb,b=texture2D(tL,vec2((-vR.x+.8)/3.2+.5,vR.y/1.6)).rgb;diffuseColor.rgb*=mix(b,a,fb)*mix(.3,1.,vA);if(!gl_FrontFacing)diffuseColor.rgb*=.35;}').replace('#include <normal_fragment_maps>','{vec4 d=texture2D(tDet,vec2(vR.x+vR.z,vR.y)*18.)-.5;normal=normalize(normal+vec3(d.zw*.45,0.));}')};return m}
/* a cape is real cloth: points joined by springs, pinned at the shoulders */
class Cape{constructor(l,rig){this.r=rig;const W=this.W=9,H=this.H=12,n=W*H;this.p=new Float32Array(n*3);this.o=new Float32Array(n*3);const g=this.g=new THREE.PlaneGeometry(1,1,W-1,H-1);const c=cv(256,320),x=c.getContext('2d');x.save();x.translate(128,0);x.scale(400,400);pattern(x,l.overPat||'plain',l.overC,l.overC2,-.33,0,.33,.82,4,.1);if(l.overLogo&&l.overLogo!=='none')logo(x,l.overLogo,l.overC2,0,.33,.15,l);x.restore();x.strokeStyle=l.overC2;x.lineWidth=12;x.strokeRect(4,-20,248,336);
    this.m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:ctex(c),roughness:.55,side:THREE.DoubleSide}));this.m.castShadow=true;this.m.frustumCulled=false;this.t=0}
  pin(i){const s=this.r.s,u=i/(this.W-1)*2-1;return this.r.bonePt('chest',_cp.set(u*.165,.255-u*u*.012,-.075+u*u*.05),new V3())}
  reset(){for(let i=0;i<this.W;i++){const q=this.pin(i);for(let j=0;j<this.H;j++){const k=(j*this.W+i)*3;this.p[k]=this.o[k]=q.x*(1+j*.0);this.p[k+1]=this.o[k+1]=q.y-j*.075*this.r.s;this.p[k+2]=this.o[k+2]=q.z;}}this.ok=1}
  step(dt,fl){if(!this.ok||!isFinite(this.p[5]))this.reset();const{W,H,p,o}=this,s=this.r.s,n=Math.min(3,Math.max(1,Math.round(dt/.012))),h=Math.min(.016,dt/n),lx=.052*s,ly=.076*s;const q0=this.pin(0);if(Math.hypot(q0.x-p[0],q0.y-p[1],q0.z-p[2])>.8)this.reset();this.t+=dt;
    const pn=[];for(let i=0;i<W;i++)pn.push(this.pin(i));const B=[[BI.hips,.150*s],[BI.spine,.140*s],[BI.chest,.165*s],[BI.shinL,.09*s],[BI.shinR,.09*s],[BI.uarmL,.075*s],[BI.uarmR,.075*s]].map(([b,r])=>[this.r.pos[b],r]);
    for(let e=0;e<n;e++){for(let k=W*3;k<p.length;k+=3)for(let a=0;a<3;a++){const v=(p[k+a]-o[k+a])*.985;o[k+a]=p[k+a];p[k+a]+=v+(a===1?-9.8*h*h:0)}
      for(let it=0;it<3;it++){for(let i=0;i<W;i++){p[i*3]=pn[i].x;p[i*3+1]=pn[i].y;p[i*3+2]=pn[i].z}
        const C=(a,b,L)=>{a*=3;b*=3;const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2],d=Math.sqrt(x*x+y*y+z*z)||1,k=(d-L)/d*.5,f=a<W*3?0:1;const ka=f*k*(b<W*3?0:1),kb=f?k:k*2;p[a]+=x*ka;p[a+1]+=y*ka;p[a+2]+=z*ka;p[b]-=x*kb;p[b+1]-=y*kb;p[b+2]-=z*kb};
        for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=j*W+i;if(j<H-1)C(q,q+W,ly);if(j&&i<W-1)C(q,q+1,lx*(1+j*.045))}
        for(let k=W*3;k<p.length;k+=3){for(const[c,r]of B){const x=p[k]-c.x,y=p[k+1]-c.y,z=p[k+2]-c.z,d=x*x+y*y+z*z;if(d<r*r){const m=r/Math.sqrt(d||1e-6);p[k]=c.x+x*m;p[k+1]=c.y+y*m;p[k+2]=c.z+z*m}}const f=(fl?fl(p[k],p[k+2]):0)+.02;if(p[k+1]<f){p[k+1]=f;o[k]=p[k];o[k+2]=p[k+2]}}}}
    this.g.attributes.position.array.set(p);this.g.attributes.position.needsUpdate=true;this.g.computeVertexNormals()}}
const _cp=new V3();
