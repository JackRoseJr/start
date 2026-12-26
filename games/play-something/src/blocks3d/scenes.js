/* What lies on the table in each puzzle.  Every game still draws its own page: these functions read the page and the game's
   numbers after each change and say which objects should be where; engine.js glides them there.  The page's own drawing is hidden,
   but it keeps every tap, drag and key press, so rules, records and accessibility stay exactly as they were. */
(function(){
'use strict';
var W=window,D=document,H=D.documentElement,cur=W.__cur||'',$=function(i){return D.getElementById(i)},B=W.B3;if(!B||W.__puz3)return;
var host=null,area=null,T=[],hr=null,U=60,live=false,deal=true,els=[],opt={on:true,tb:'auto'},prev={},game=0,M=Math,PI=M.PI;
try{var o0=JSON.parse(localStorage.getItem('b3')||'null');if(o0)for(var k0 in o0)opt[k0]=o0[k0]}catch(e){}

/* ---- colours (sRGB in, linear out) ---- */
var LC={};function lin(s){if(LC[s])return LC[s];var a=[0,0,0],m;if(s[0]==='#'){for(var i=0;i<3;i++)a[i]=parseInt(s.substr(1+i*2,2),16)/255}else if((m=/hsl\((-?[\d.]+)[, ]+([\d.]+)%[, ]+([\d.]+)%/.exec(s))){var h=((+m[1]%360)+360)%360/30,S=m[2]/100,l=m[3]/100,q=S*M.min(l,1-l);a=[0,8,4].map(function(n){var k=(n+h)%12;return l-q*M.max(-1,M.min(k-3,9-k,1))})}else if((m=/rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(s)))a=[m[1]/255,m[2]/255,m[3]/255];return LC[s]=a.map(function(v){return M.pow(v,2.2)})}
function mul(c,k){return[c[0]*k,c[1]*k,c[2]*k]}function mx(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
var C={walnut:[.112,.049,.022],dark:[.040,.018,.009],oak:[.40,.225,.10],maple:[.60,.405,.215],pale:[.70,.53,.33],ebony:[.020,.015,.013],bone:[.76,.67,.50],cream:[.83,.76,.62],slate:[.050,.056,.066],coal:[.022,.024,.028],brass:[.80,.52,.19],steel:[.52,.54,.58],copper:[.84,.38,.20],iron:[.17,.18,.20],white:[.80,.79,.75],black:[.013,.013,.015],felt:[.02,.10,.07],red:[.55,.028,.022],gold:[.95,.62,.18]};
/* clear jewel colours for games that are sorted by colour */
var J=['#b81f2b','#2159b8','#1b8443','#dba21a','#6b3db0','#d9651c','#178f8a','#cf4c8c','#7eb032','#7d4c2e','#55627a','#d8d3c6'];

/* ---- reading the page ---- */
function rect(e){var r=e.getBoundingClientRect(),k=B.w/hr.width;return{x:B.wx((r.left-hr.left+r.width/2)*k),y:B.wy((r.top-hr.top+r.height/2)*k),w:r.width*k/U,h:r.height*k/U,px:r.width*k}}
function px(e){return e.getBoundingClientRect().width*B.w/hr.width}
function all(q,r){return[].slice.call((r||host).querySelectorAll(q))}
function add(k,o,e){o.k=k;T.push(o);if(e){e.__bk=k}return o}
function scene(s,o){o=o||{};o.S=s;U=s;if(opt.tb!=='auto'&&!/^(lawn|road|wall)$/.test(o.g||''))o.g=opt.tb;else if(!o.g)o.g='walnut';if(!o.k)o.k=.36;B.scene(o)}
/* the box round several elements */
function box(a){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;a.forEach(function(e){var r=e.x!=null&&e.w!=null&&!e.nodeType?e:rect(e);x0=M.min(x0,r.x-r.w/2);x1=M.max(x1,r.x+r.w/2);y0=M.min(y0,r.y-r.h/2);y1=M.max(y1,r.y+r.h/2)});return{x:(x0+x1)/2,y:(y0+y1)/2,w:x1-x0,h:y1-y0}}
/* a wooden tray round a board */
function tray(r,o){o=o||{};var m=o.m==null?.10:o.m,f=o.f||M.max(.17,M.min(.42,15/U)),h=o.h||.30,w=r.w+2*m,d=r.h+2*m,c=o.c||C.walnut;
 add('tb',{x:r.x,y:r.y,w:w+f,d:d+f,h:.05,R:.05,r:.01,m:o.bm==null?0:o.bm,c:o.bed||C.dark,s:.31});
 [[0,1],[0,-1],[1,0],[-1,0]].forEach(function(q,i){var v=q[0]!==0;add('tf'+i,{x:r.x+q[0]*(w+f)/2,y:r.y+q[1]*(d+f)/2,w:v?f:w+2*f,d:v?d+.02:f,h:h-(v?.004:0),R:v?.01:.09,r:.045,m:o.fm||0,c:c,s:v?.2:.41+i*.07,p:v?0:1})})}
/* a plain board */
function slab(r,o){o=o||{};var m=o.m==null?.16:o.m;add(o.k||'sl',{x:r.x,y:r.y,w:r.w+2*m,d:r.h+2*m,h:o.h||.12,R:o.R==null?.14:o.R,r:.035,m:o.mt||0,c:o.c||C.walnut,s:o.s||.37,p:1,z:o.z||0})}

/* ---- lettering ---- */
var LB={};function lab(t,c,f,fn){var k=t+'|'+c+'|'+(f||'num')+(fn?'*':'');return LB[k]||(LB[k]={t:String(t),f:f||'num',c:c||'#1b1410',fn:fn||null})}
function fit(q,f,s,t,x,y,w){q.font=f.replace('$',s);var m=q.measureText(t);if(w&&m.width>w){s*=w/m.width;q.font=f.replace('$',s);m=q.measureText(t)}q.fillText(t,x,y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);return m}
var SERIF='700 $px "B3 Serif",Georgia,serif',SANS='800 $px "DM Sans",Roboto,Arial,sans-serif';
/* pencil notes: small figures, each in its own place.  hot is the figure to pick out */
function notes(list,n,hot,c1,c2){var cols=n>9?4:n>4?3:2;return lab('n'+list.join(',')+'/'+n+'/'+hot,c1||'#3a2c20','num',function(q){var rows=M.ceil(n/cols),s=84/cols;list.forEach(function(v){var i=v[1],x=((i%cols)-(cols-1)/2)*s,y=(M.floor(i/cols)-(rows-1)/2)*s;q.fillStyle=v[0]===hot?(c2||'#b3121c'):(c1||'#3a2c20');fit(q,SANS,s*1.0,String(v[0]),x,y)})})}
function bits(m,n){var a=[];for(var i=1;i<=n;i++)if(m&(1<<i))a.push([i,i-1]);return a}
var INLAY=[.62,.36,.11],RED='#a80f18',INK='#1c1511',BLUE='#17408f',GREEN='#1c6a34';

/* ---- keys the games keep on the table: number keys, arrows, operators ---- */
function keys(q,o){o=o||{};all(q).forEach(function(b,i){var r=rect(b),t=b.textContent.trim();if(!r.w)return;var sel=b.classList.contains('sel');add('key'+i,{x:r.x,y:r.y,w:r.w*.97,d:r.h*.95,h:.20*M.min(1,r.h),R:.16*r.h,r:.055*r.h,m:o.m==null?1:o.m,c:o.c||C.bone,l:t?lab(t,o.ink||INK,'sans'):null,ls:.62*M.min(1,r.h/r.w)/M.min(1,r.h/r.w),g:sel?1:0,p:1},b)})}

/* the green or gold "this one" light used by hints */
function hinted(e){return e.classList.contains('hint')}
function bg(e){return e.style.backgroundColor||e.style.background}

/* ============================================================ the games */
var SC={},dir=null,mem={};
var cells=function(){return all('.tg>*')};

SC.g2048=function(){var c=cells(),n=P.n,s=px(c[0])+3;if(!c.length)return;scene(s,{k:.34});var R=c.map(rect);tray(box(R),{m:.05,h:.34,bed:[.030,.014,.008]});
 R.forEach(function(r,i){add('e'+i,{x:r.x,y:r.y,z:.05,w:.94,d:.94,h:.012,R:.13,r:.01,m:0,c:[.062,.030,.016],s:.2+i*.013})});
 /* follow each tile: slide it, and let equal ones melt into the next number */
 var o=mem.g,id=mem.id,old=o?o.slice():null,nid=[],gone=[],mrg={},sl=false;if(o&&o.length===n*n&&dir!=null&&P.moves===mem.mv+1){sl=true;for(var k=0;k<n;k++){var ix=[];for(var j=0;j<n;j++)ix.push(dir===0?k*n+j:dir===1?k*n+n-1-j:dir===2?j*n+k:(n-1-j)*n+k);var a=ix.filter(function(x){return o[x]}),w=0;for(j=0;j<a.length;j++){var to=ix[w++];if(j+1<a.length&&o[a[j]]===o[a[j+1]]){gone.push([id[a[j]],to],[id[a[j+1]],to]);nid[to]=mem.nx++;mrg[to]=1;j++}else nid[to]=id[a[j]]}}}
 else if(o&&o.length===n*n&&P.moves!==mem.mv){P.g.forEach(function(v,i){if(v)nid[i]=o[i]===v?id[i]:mem.nx++})}else if(o&&o.length===n*n&&o.join()===P.g.join())nid=id;
 if(!mem.nx)mem.nx=1;P.g.forEach(function(v,i){if(!v)return;var nw=nid[i]==null;if(nw)nid[i]=mem.nx++;var r=R[i],hi=v>=128,c1=lin({2:'#efe6d6',4:'#ead9b8',8:'#a8672c',16:'#a84a15',32:'#96301c',64:'#7c1812',128:'#e8c765',256:'#e6b94a',512:'#e2a72c',1024:'#dd9a18',2048:'#ffb81c',4096:'#2fae80',8192:'#2f86d0'}[v]||'#2a2a34');
  add('t'+nid[i],{x:r.x,y:r.y,z:.06,w:.93,d:.93,h:.27,R:.14,r:.06,m:v<=4?1:v>4096?3:hi&&v<4096?17:5,c:v>=4096?mul(c1,.8):hi?mul(c1,1.05):c1,s:.11+(nid[i]*.173)%.8,l:lab(v,v<=4?'#3f342a':hi&&v<4096?'#3a2106':'#fff6e6'),ls:.80,g:v>=2048?.35:0,slide:1,dur:.15,rate:22,in:'pop',wait:sl?(mrg[i]?.10:.13):null})});
 gone.forEach(function(q){var r=R[q[1]];if(!B.get('t'+q[0]))return;var ob=B.get('t'+q[0]);ob.out='to';ob.to={x:r.x,y:r.y,dur:.13}});mem.g=P.g.slice();mem.id=nid;mem.mv=P.moves;dir=null};

SC.mines=function(){var c=cells(),s=px(c[0])+3;scene(s,{k:.38});var R=c.map(rect),NC=['','#1b55b5','#1d7a37','#b3141c','#5a2a99','#8a3a10','#0f7272','#222222','#555555'];tray(box(R),{m:.05,h:.30,bed:[.09,.058,.034],bm:16});
 c.forEach(function(e,i){var r=R[i],o=P.o[i],m=o&&P.m&&P.m[i],n=o&&!m?P.cnt[i]:0;add('f'+i,{x:r.x,y:r.y,z:.05,w:.97,d:.97,h:o?.03:.02,R:.06,r:.012,m:16,c:m&&i===P.boom?[.42,.05,.02]:[.50,.38,.235],l:n?lab(n,NC[n]):null,ls:.74,flat:1,g:m&&i===P.boom?-.8:0},o?e:null);
  if(!o)add('c'+i,{x:r.x,y:r.y,z:.06,w:.95,d:.95,h:.26,R:.10,r:.055,m:0,c:mx(C.walnut,C.oak,.30+.16*((i*37%11)/11)),in:'drop',out:'lift'},e);
  if(P.f[i]&&!o){add('fp'+i,{x:r.x-.13,y:r.y+.02,z:.42,w:.055,d:.055,h:.62,R:.03,r:.02,ax:1,rx:.62,m:4,c:C.steel,sh:'d',in:'drop',fall:1.2,out:'out'});add('ff'+i,{x:r.x+.075,y:r.y+.20,z:.62,w:.36,d:.27,h:.035,R:.03,r:.015,rx:.42,t:-.05,m:5,c:C.red,in:'drop',fall:1.2,out:'out'});add('fb'+i,{x:r.x-.13,y:r.y-.23,z:.32,w:.24,d:.24,h:.05,R:.12,r:.02,m:4,c:C.brass,sh:'d',in:'pop',out:'out'})}
  if(m){add('m'+i,{x:r.x,y:r.y,z:.33,w:.27,sh:'s',m:5,c:[.018,.018,.022],in:'pop'});for(var k=0;k<8;k++){var a=k*PI/4;add('mk'+i+'_'+k,{x:r.x+M.cos(a)*.27,y:r.y+M.sin(a)*.27,z:.33,w:.055,sh:'s',m:17,c:C.iron,in:'pop'})}add('mt'+i,{x:r.x,y:r.y,z:.60,w:.075,sh:'s',m:17,c:i===P.boom?C.red:C.iron,in:'pop',em:i===P.boom?[1.4,.35,.08,.8]:null})}})};

SC.lights=function(){var c=cells(),s=px(c[0])+3;scene(s,{k:.34});var R=c.map(rect);tray(box(R),{m:.06,h:.34});
 c.forEach(function(e,i){var r=R[i],on=P.g[i],h=hinted(e);add('t'+i,{x:r.x,y:r.y,z:.05,w:.94,d:.94,h:.16,R:.13,r:.045,m:0,c:mx(C.walnut,C.oak,.16),g:h?1:0,in:'drop'},e);add('r'+i,{x:r.x,y:r.y,z:.20,w:.60,d:.60,h:.09,R:.30,r:.035,sh:'d',m:4,c:C.brass,g:h?.6:0,in:'drop'});
  add('b'+i,{x:r.x,y:r.y,z:.50,w:.335,sh:'s',m:10,c:[.5,.5,.5],g:on?1:0,rate:15,em:on?[1.05,.56,.19,.95]:null,in:'drop'})})};

SC.slide=function(){var c=cells(),n=P.n,s=px(c[0])+3;scene(s,{k:.34});var R=c.map(rect);tray(box(R),{m:.03,h:.32,bed:[.045,.02,.011]});var a=P.peek?P.g.map(function(v,i){return i<n*n-1?i+1:0}):P.g;
 a.forEach(function(v,i){if(!v)return;var r=R[i],col=ST.style!=='num',h=lin('hsl('+M.round((v-1)/(n*n)*300)+',62%,42%)');add('t'+v,{x:r.x,y:r.y,z:.05,w:.965,d:.965,h:.29,R:.09,r:.05,m:col?5:1,c:col?mul(h,.85):C.bone,s:.07+v*.031,l:ST.style==='grad'?null:lab(v,col?'#fffaf0':INK),ls:v>9?.72:.78,slide:1,dur:.13,in:'drop'},c[i])});
 c.forEach(function(e,i){if(!a[i])e.__bk=null})};

SC.hanoi=function(){var c=all('[data-a=peg]'),N=ST.discs,dh=.36,k=.80,tall=N*dh+.40,room=B.h-70,z=B.w/host.offsetWidth,s=M.min((B.w-34)/c.length/3.02,room/(2.8+k*tall+.5)),pw=M.floor(3.02*s/z)-6;c[0].parentNode.style.maxWidth='none';c.forEach(function(e){if(M.abs(e.offsetWidth-pw)>1)e.style.width=pw+'px'});scene(s,{k:k});var R=c.map(rect),bx=box(R),y0=B.wy(B.h-16-(room-(2.8+k*tall)*s)*.42)+1.42;
 slab({x:bx.x,y:y0,w:bx.w,h:2.7},{m:.14,h:.22,R:.30,c:C.walnut,k:'sl'});
 P.p.forEach(function(a,i){var x=R[i].x,hot=P.sel===i||P.hint&&P.hint[1]===i;add('p'+i,{x:x,y:y0,z:.2,w:.22,d:.22,h:tall,R:.11,r:.10,sh:'d',m:0,c:C.maple,s:.2,g:hot?.35:0});add('q'+i,{x:x,y:y0,z:.2,w:2.62,d:2.62,h:.03,R:1.31,r:.012,sh:'d',m:0,c:mul(C.walnut,.55),s:.3,g:hot?.8:0});
  a.forEach(function(d,j){var w=.86+1.72*(d/N),sel=P.sel===i&&j===a.length-1,hn=P.hint&&P.hint[0]===i&&j===a.length-1;add('d'+d,{x:x,y:y0,z:.23+j*dh+(sel?tall-j*dh+.06:0),w:w,d:w,h:dh-.02,R:w/2,r:.13,sh:'d',m:5,c:lin('hsl('+M.round((d-1)/M.max(1,N-1)*282)+',66%,'+(d%2?40:46)+'%)'),s:.1+d*.09,g:sel?.6:hn?.8:0,path:1,hop:1.1,dur:.40,in:'drop',wait:deal?(N-d)*.07:null})})});
 /* a lifted disc travels over the top of the pegs */
 };

SC.echo=function(){var c=all('.ep'),s=px(c[0]);scene(s*1.09,{k:.30});var R=c.map(rect);tray(box(R),{m:.10,f:.30,h:.34,c:C.ebony,fm:5,bed:C.black,bm:5});
 c.forEach(function(e,i){var r=R[i],on=/bright/.test(e.style.filter||''),col=lin(['#e0202c','#1c62e0','#12a548','#f0b000','#7d3fdc','#f26a0c','#0eaaa4','#ee4a9e','#8fa0b8'][i]);add('p'+i,{x:r.x,y:r.y,z:on?.06:.10,w:r.w*.985,d:r.h*.985,h:.30,R:.20,r:.11,m:9,c:col,g:on?1:0,rate:24,em:on?mul(col,2.6).concat(1.5):mul(col,.05).concat(1),in:'drop'},e)})};

SC.nono=function(){var g=$('ng'),c=all('.tl',g),s=px(c[0])+2;scene(s,{k:.34});var R=c.map(rect),b=box(R),w=box([].slice.call(g.children).filter(function(e){return e.textContent||e.dataset.a}));slab(w,{m:.24,h:.10,R:.16,c:mul(C.walnut,.86)});add('bd',{x:b.x,y:b.y,z:.08,w:b.w+.14,d:b.h+.14,h:.03,R:.05,r:.012,m:0,c:C.dark});
 c.forEach(function(e,i){var r=R[i],v=P.g[i],bad=v===1&&/ff5d6c|255, 93, 108/.test(e.getAttribute('style')||'');add('c'+i,{x:r.x,y:r.y,z:.10,w:r.w*.97,d:r.h*.97,h:v===1?.34:.12,R:.09,r:.04,m:v===1?5:0,c:bad?C.red:v===1?[.024,.045,.115]:mx(C.maple,C.oak,.12*(i*31%7)/7),l:v===2?lab('✕','#5a3014','sans'):null,ls:.60,rate:20,in:'drop'},e)})};

SC.flood=function(){var g=all('.tg>*'),n=P.n,s=px(g[0]);scene(s,{k:.30});var R=g.map(rect);tray(box(R),{m:.04,f:M.max(.26,18/s),h:M.max(.3,.2+6/s),bed:C.black,bm:2});var o=P.o,or=M.floor(o/n),oc=o%n;
 R.forEach(function(r,i){var d=M.hypot(M.floor(i/n)-or,i%n-oc);add('c'+i,{x:r.x,y:r.y,z:.05,w:.955,d:.955,h:.26,R:.09,r:.05,m:3,c:lin(J[P.g[i]]),l:i===o?lab('org','#fff3c8','num',function(q){q.lineWidth=9;q.beginPath();q.arc(0,0,25,0,7);q.stroke();q.beginPath();q.arc(0,0,8,0,7);q.fill()}):null,ls:.95,turn:1,wait:deal?null:d*.028,in:'drop'})});
 all('[data-a=col]').forEach(function(e,i){var r=rect(e),on=P.g[o]===i;add('kr'+i,{x:r.x,y:r.y,w:r.w*1.16,d:r.w*1.16,h:.10*r.w,R:r.w*.58,r:.04*r.w,sh:'d',m:4,c:on?C.gold:C.iron,g:on?.7:0});add('k'+i,{x:r.x,y:r.y,z:r.w*.50,w:r.w*.44,sh:'s',m:12,c:lin(J[i]),s:.13+i*.11,in:'drop'},e)})};

/* room for every guess from the start, so the board never moves */
var PRE={code:function(){var b=host.querySelector(':scope>div'),r=b&&b.children[0];if(!r)return;var h=r.offsetHeight*ST.tries+'px';if(b.style.minHeight!==h)b.style.minHeight=h}},EDGE={water:[62,64],code:[22,52],m24:[40,50]};
var pinN=function(e){var s=e.getAttribute('style')||'';return/#111|17, 17, 17/.test(s)?1:0};
SC.code=function(){var bx=host.querySelector(':scope>div'),rows=[].slice.call(bx?bx.children:[]),pal=all('[data-a=col]'),n=ST.len;if(!rows.length)return;var h0=rows[0].children[1].querySelector('span[style*="border-radius"]')||rows[0].children[1].firstElementChild,s=px(h0)+4;scene(s,{k:.32});
 var un=[];PRE.code();rows.forEach(function(w,k){var sp=w.children[1],now=!w.children[2].children.length&&K&&!K.over&&k===P.rows.length,h=all('span[style*="border-radius"]',sp);h.forEach(function(e,i){var r=rect(e),v=now?(P.cur[i]!=null?P.cur[i]:P.hint===i?P.c[i]:null):P.rows[k].g[i],id=k+'_'+i;un.push(r);add('h'+id,{x:r.x,y:r.y,z:.14,w:.86,d:.86,h:.012,R:.43,r:.006,sh:'d',m:18,c:now?C.oak:mul(C.walnut,1.5),g:now&&i===P.cur.length?.7:0});if(v!=null)add('m'+id,{x:r.x,y:r.y,z:.40,w:.355,sh:'s',m:12,c:lin(J[v]),s:.1+v*.09+i*.013,g:P.hint===i&&now&&P.cur[i]==null?.8:0,in:'drop',fall:1.3,out:'out'})});
  var pn=rect(w.children[2]),cols=M.ceil(n/2),st=.30;un.push({x:pn.x,y:pn.y,w:cols*st+.2,h:.8});for(var q=0;q<n;q++){var x=pn.x+((q%cols)-(cols-1)/2)*st,y=pn.y+(q<cols?.5:-.5)*st,f=!now&&w.children[2].children[q];add('n'+k+'_'+q,{x:x,y:y,z:.14,w:.20,d:.20,h:.01,R:.1,r:.004,sh:'d',m:0,c:C.black});if(f){var bl=pinN(f);add('u'+k+'_'+q,{x:x,y:y,z:.24,w:.115,sh:'s',m:bl?17:1,c:bl?[.62,.035,.03]:C.white,in:'drop',fall:1,wait:.25+q*.07})}}
  if(now){var rr=rect(sp);add('now',{x:rr.x,y:rr.y,z:.115,w:rr.w+.22,d:M.min(1.12,rect(w).h*1),h:.025,R:.3,r:.012,m:0,c:C.oak,p:1,s:.6})}});
 var r0=rows[0],ph=rect(r0).h,hx=all('span[style*="border-radius"]',r0.children[1]).map(rect),px0=rect(r0.children[2]);for(var f=rows.length;f<ST.tries;f++){hx.forEach(function(r,i){var y=r.y-f*ph;un.push({x:r.x,y:y,w:.9,h:.9});add('h'+f+'_'+i,{x:r.x,y:y,z:.14,w:.86,d:.86,h:.012,R:.43,r:.006,sh:'d',m:18,c:mul(C.walnut,1.5)})});for(var q=0,cl=M.ceil(n/2);q<n;q++)add('n'+f+'_'+q,{x:px0.x+((q%cl)-(cl-1)/2)*.30,y:px0.y-f*ph+(q<cl?.5:-.5)*.30,z:.14,w:.20,d:.20,h:.01,R:.1,r:.004,sh:'d',m:0,c:C.black})}
 var b=box(un),nm=rect(rows[0].children[0]);b=box([b,{x:nm.x,y:b.y,w:nm.w,h:b.h}]);slab(b,{m:.26,h:.14,R:.24,c:C.walnut});
 pal.forEach(function(e,i){var r=rect(e);add('kr'+i,{x:r.x,y:r.y,w:r.w*1.02,d:r.w*1.02,h:.10*r.w,R:r.w*.51,r:.03,sh:'d',m:0,c:C.walnut});add('k'+i,{x:r.x,y:r.y,z:r.w*.46,w:r.w*.42,sh:'s',m:12,c:lin(J[i]),s:.1+i*.09,in:'drop'},e)})};

SC.water=function(){var c=all('[data-a=tube]'),s=px(c[0]);scene(s,{k:.18});var R=c.map(rect),b=box(R),L0=R[0].h,cap=ST.cap,sg=(L0-.24)/cap;
 R.forEach(function(r){r.y=r.y0=r.y});var ys={};c.forEach(function(e,i){if(P.sel===i)R[i].y-=12/s});b=box(R);R.forEach(function(r){ys[r.y.toFixed(1)]=r.y});tray(b,{m:.28,f:.24,h:.40,bed:[.055,.026,.014]});
 /* the rack's two rails under each row of tubes */
 Object.keys(ys).forEach(function(k,j){[-.27,.30].forEach(function(o,q){add('ra'+j+q,{x:b.x,y:ys[k]+o*L0,z:.05,w:b.w+.5,d:.24,h:.16,R:.05,r:.04,m:0,c:C.oak,p:1,s:.6+q*.1})})});
 P.t.forEach(function(x,i){var r=R[i],up=P.sel===i,z=.22+(up?.55:0),y=r.y+(up?.18:0),bot=y-L0/2+.05;
  add('g'+i,{x:r.x,y:y,z:z,w:.92,d:L0,h:.74,R:.46,r:.37,m:14,c:[.8,.9,.95],a:.4,g:0,in:'none'},c[i]);add('l'+i,{x:r.x,y:y+L0/2-.05,z:z+.02,w:1.04,d:.11,h:.72,R:.055,r:.05,m:14,c:[.45,.52,.56],a:.4});
  x.forEach(function(v,k){var hid=ST.blind&&k!==x.length-1,h=k===0?sg+.10:sg,yy=k===0?bot+h/2:bot+.10+sg*k+sg/2;add('w'+i+'_'+k,{x:r.x,y:yy,z:z+.06,w:.80,d:h+.004,h:.58,R:.012,r:.01,m:13,c:hid?[.16,.16,.19]:lin(J[v]),l:hid?lab('?','#ffffff'):null,ls:.6,p:k===0?1:0,p2:k===x.length-1?1:0,g:up&&k===x.length-1?.25:0,rate:16,from:deal?null:{d:.01,y:yy-h/2,x:r.x,z:z+.06},out:'to',to:{d:.01,y:yy-h/2,dur:.16}})})})};

SC.pipe=function(){var c=cells(),n=P.n,s=px(c[0])+2;scene(s,{k:.34});var R=c.map(rect),F=W.flow?W.flow().s:{};tray(box(R),{m:.05,h:.34});if(!mem.m||mem.m.length!==P.m.length||deal){mem.m=P.m.slice();mem.a=P.m.map(function(){return 0});mem.b=P.m.slice()}
 P.m.forEach(function(m,i){var o=mem.m[i];if(o!==m){var k,ok=0;for(k=1;k<4;k++)if(W.rot(o,k)===m){ok=k;break}if(ok===3){mem.a[i]+=1;ok=-1}else mem.a[i]-=ok;mem.m[i]=m}
  var r=R[i],on=F[i],src=i===P.src,t=mem.a[i]*PI/2,z=.21,mc=on?C.copper:[.30,.32,.35];add('t'+i,{x:r.x,y:r.y,z:.05,w:.955,d:.955,h:.14,R:.08,r:.04,m:P.lk[i]?0:2,c:P.lk[i]?C.oak:mul(C.slate,.9),in:'drop'},c[i]);
  for(var d=0;d<4;d++)if(mem.b[i]&(1<<d)){var a=-d*PI/2;add('a'+i+'_'+d,{x:r.x,y:r.y,z:z,oy:.25,t:t+a,w:.21,d:.21,h:.48,R:.105,r:.012,ax:1,sh:'d',m:4,c:mc,rate:17,in:'drop'});add('e'+i+'_'+d,{x:r.x,y:r.y,z:z-.035,oy:.42,t:t+a,w:.30,d:.30,h:.11,R:.15,r:.035,ax:1,sh:'d',m:4,c:on?C.brass:C.iron,rate:17,in:'drop'})}
  add('b'+i,{x:r.x,y:r.y,z:z-.02,w:src?.56:.33,d:src?.56:.33,h:src?.36:.28,R:src?.28:.165,r:.07,sh:'d',m:4,c:src?C.gold:mc,g:src?.35:0,t:t,l:src?lab('src','#5a2a06','num',function(q){q.lineWidth=8;for(var k=0;k<6;k++){var a=k*PI/3;q.beginPath();q.moveTo(M.cos(a)*10,M.sin(a)*10);q.lineTo(M.cos(a)*34,M.sin(a)*34);q.stroke()}q.beginPath();q.arc(0,0,36,0,7);q.stroke()}):null,in:'drop'});
  if(on&&!src)add('w'+i,{x:r.x,y:r.y,z:z+.22,w:.105,sh:'s',m:9,c:[.05,.38,.95],g:.10,em:[.03,.15,.42,.42],in:'pop',out:'out'})})};

SC.peg=function(){var c=all('.tl'),s=px(c[0])+3;scene(s,{k:.32});var n=P.g.length,N=P.g[0].length,o=mem.g,ids=mem.id||{},nx=mem.nx||1,R={},now={},rem=[],ad=[];c.forEach(function(e){R[e.dataset.r+'_'+e.dataset.c]=[rect(e),e]});var keyz=Object.keys(R),b=box(keyz.map(function(k){return R[k][0]}));
 slab(b,{m:.22,h:.30,R:ST.board==='tri'?.5:b.w/2*.52,c:mx(C.walnut,C.oak,.25)});add('rim',{x:b.x,y:b.y,z:.29,w:b.w+.18,d:b.h+.18,h:.03,R:ST.board==='tri'?.4:b.w/2*.46,r:.014,m:0,c:mul(C.walnut,.85),p:1});
 keyz.forEach(function(k){var q=k.split('_'),v=P.g[q[0]][q[1]];if(v===1)now[k]=1;if(o&&!deal){if(ids[k]&&v!==1)rem.push(k);if(!ids[k]&&v===1)ad.push(k)}});if(!o||deal)ids={};
 if(rem.length===2&&ad.length===1){var a=ad[0].split('_').map(Number);rem.sort(function(x,y){function d(k){var p=k.split('_');return M.abs(p[0]-a[0])+M.abs(p[1]-a[1])}return d(y)-d(x)});ids[ad[0]]=ids[rem[0]];delete ids[rem[0]];delete ids[rem[1]];mem.jmp=ids[ad[0]]}else rem.forEach(function(k){delete ids[k]});
 keyz.forEach(function(k){var r=R[k][0],e=R[k][1],bs=e.style.boxShadow||'',can=/125, 255, 176|7dffb0/.test(bs),hn=/255, 215, 94|ffd75e/.test(bs),sel=P.sel&&P.sel.join('_')===k||e.firstElementChild&&/scale/.test(e.firstElementChild.style.transform);add('h'+k,{x:r.x,y:r.y,z:.315,w:.80,d:.80,h:.012,R:.40,r:.006,sh:'d',m:18,c:can?[.10,.42,.16]:mul(C.oak,.9),g:can?.7:hn&&!now[k]?.7:0},e);
  if(now[k]){if(!ids[k])ids[k]=nx++;var id=ids[k];add('m'+id,{x:r.x,y:r.y,z:sel?.98:.60,w:.375,sh:'s',m:12,c:lin(['#1f58c8','#c22a2a','#1d8a46','#d79a12','#6a3bb8','#c9552a','#1c8f93'][id%7]),s:(id*.137)%1,g:sel?.9:hn?.9:0,path:1,hop:.75,dur:.36,in:'drop',out:'lift'},e)}});mem.g=1;mem.id=ids;mem.nx=nx};

SC.takuzu=function(){var c=cells(),n=P.n,s=px(c[0])+3;scene(s,{k:.32});var R=c.map(rect),b=box(R);slab(b,{m:.16,h:.20,R:.14,c:mx(C.maple,C.oak,.7),s:.37});
 c.forEach(function(e,i){var r=R[i],rr=M.floor(i/n),cc=i%n,v=P.g[rr][cc],gv=P.gv[rr][cc],bad=e.classList.contains('bad'),h=hinted(e);add('p'+i,{x:r.x,y:r.y,z:.195,w:.97,d:.97,h:.018,R:.05,r:.008,m:0,c:gv?mul(C.oak,.50):mx(C.maple,C.oak,.55),g:h?.9:bad?-.7:0,s:.1+(i*.37)%.8},e);
  if(v>=0)add('s'+i,{x:r.x,y:r.y,z:.21,w:.80,d:.80,h:.25,R:.40,r:.124,sh:'d',m:v?2:1,c:v?[.026,.027,.031]:[.80,.785,.73],l:lab(v,bad?(v?'#ff6a5e':RED):v?'#d9b26a':'#5b4a38'),ls:.52,turn:1,in:'drop',fall:1.4,out:'out',g:bad?-.5:h?.6:0},e)})};

/* ---- number games: a wooden cell, and an ivory or dark tile once it holds a figure ---- */
function cellPad(k,r,e,o){add(k,Object.assign({x:r.x,y:r.y,z:.05,w:r.w*.96,d:r.h*.96,h:.07,R:.07,r:.022,m:0,c:mx(C.oak,C.maple,.35)},o),e)}
function numTile(k,r,e,v,o){add(k,Object.assign({x:r.x,y:r.y,z:.10,w:r.w*.90,d:r.h*.90,h:.22,R:.12,r:.05,m:1,c:C.bone,ls:.78,in:'drop',fall:1.4,out:'lift',l:v},o),e)}
var GIV=[.150,.066,.030],GTX='#f3dfb6';
function noted(e){var t=e.querySelector('span:last-child');return t&&/\.24|opacity/.test(t.getAttribute('style')||'')}
SC.futo=function(){var c=all('.tl'),n=P.n,s=px(c[0]);scene(s,{k:.32,g:'linen'});var R=c.map(rect),b=box(R),gap=n>1?R[1].x-R[0].x-R[0].w:.35;slab(b,{m:.20,h:.16,R:.2,c:C.walnut});
 c.forEach(function(e,i){var r=R[i],y=M.floor(i/n),x=i%n,v=P.g[y][x],gv=P.gv[y][x],q=P.ineq[i],sel=e.classList.contains('sel'),bad=e.classList.contains('bad'),h=hinted(e),nt=P.nt[y][x];cellPad('p'+i,r,e,{z:.14,g:sel?1:h?.8:bad?-.7:0,l:!v&&nt?notes(bits(nt,n),n):null,ls:.98});if(v)numTile('t'+i,r,e,lab(v,gv?GTX:bad?RED:BLUE),{z:.19,m:gv?0:1,c:gv?GIV:C.bone,g:sel?.8:h?.8:0});
  [[q[0],0],[q[1],1]].forEach(function(z){if(!z[0])return;var ho=z[1]===0,cx=r.x+(ho?.5+gap/2:0),cy=r.y-(ho?0:.5+gap/2),op=z[0]===1?1:-1,l=gap*.86;[1,-1].forEach(function(u){var a=ho?(u*op*.62):(PI/2+u*op*.62),ox=ho?0:u*l*.29,oy=ho?u*l*.29:0;add('q'+i+z[1]+u,{x:cx+ox,y:cy+oy,z:.15,t:ho?u*op*.62:PI/2-u*op*.62*1,w:l,d:l*.26,h:.13,R:l*.13,r:.03,m:4,c:C.brass})})})});keys('.dpad button')};

SC.sky=function(){var g=all('.tl'),n=P.n,s=px(g[0])+3;scene(s,{k:.34,g:'concrete'});var R=g.map(rect),b=box(R);add('gr',{x:b.x,y:b.y,w:b.w+.10,d:b.h+.10,h:.04,R:.05,r:.012,m:8,c:[.115,.115,.12]});
 g.forEach(function(e,i){var r=R[i],y=M.floor(i/n),x=i%n,v=P.g[y][x],gv=P.gv[y][x],sel=e.classList.contains('sel'),bad=e.classList.contains('bad'),h=hinted(e),nt=P.nt[y][x];add('p'+i,{x:r.x,y:r.y,z:.035,w:.93,d:.93,h:.05,R:.08,r:.02,m:16,c:[.075,.120,.036],g:sel?1:h?.8:bad?-.7:0,l:!v&&nt?notes(bits(nt,n),n,0,'#fff6dc'):null,ls:.98,flat:1},e);
  if(v)add('t'+i,{x:r.x,y:r.y,z:.08,w:.72,d:.72,h:.12+.21*v,R:.05,r:.025,m:15,c:bad?[.42,.06,.05]:gv?[.38,.33,.26]:lin('hsl('+(203+v*2)+',32%,'+(52-v*2.4)+'%)'),s:.05+v*.02+(i*.13)%.8,l:lab(v,gv?'#241a12':'#ffffff'),ls:.80,g:sel?.6:h?.7:0,in:'rise',out:'out',rate:9},e)});
 /* the numbers round the edge: enamel street signs */
 all('div[style*="font-weight:900"],div[style*="font-weight: 900"]').forEach(function(e,i){if(e.classList.contains('tl')||!e.textContent.trim()||e.children.length)return;var r=rect(e),st=e.style.color,ok=/125, 255, 176|7dffb0/.test(st),no=/255, 138, 138|ff8a8a/.test(st);add('q'+i,{x:r.x,y:r.y,w:.70,d:.70,h:.09,R:.35,r:.03,sh:'d',m:5,c:ok?[.04,.30,.10]:no?[.50,.04,.03]:[.035,.075,.20],l:lab(e.textContent.trim(),'#fff4dc','sans'),ls:.66})});keys('.dpad button')};

SC.shik=function(){var c=all('#sg>*'),n=P.n,s=px(c[0]);scene(s,{k:.30});var R=c.map(rect);tray(box(R),{m:.05,h:.28,bed:C.coal,bm:2});var ri={};
 c.forEach(function(e,i){var r=R[i];add('p'+i,{x:r.x,y:r.y,z:.045,w:.95,d:.95,h:.022,R:.05,r:.01,m:2,c:mul(C.slate,1.25),g:/125, 255, 176|7dffb0/.test(e.style.outlineColor+e.style.outline)?.9:0},e)});
 function at(q){var a=R[q[0]*n+q[1]],b=R[(q[0]+q[2]-1)*n+q[1]+q[3]-1];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,w:b.x-a.x+1,h:a.y-b.y+1}}
 P.rects.forEach(function(q,i){var r=at(q),bad=/255, 93, 108/.test(bg(c[q[0]*n+q[1]])||'')&&/0\.45/.test(bg(c[q[0]*n+q[1]])||'');add('r'+q.join('_'),{x:r.x,y:r.y,z:.06,w:r.w-.06,d:r.h-.06,h:.17,R:.10,r:.05,m:5,c:bad?[.45,.025,.02]:mul(lin(['#c8323c','#2f6fd0','#2f9a55','#d9a21c','#7d55c4','#d87828','#239a96','#c95590','#84a834','#94603c'][i%10]),.80),s:.1+i*.07,g:bad?-.5:0,in:'drop',fall:1.4,out:'lift'});ri[i]=1});
 var dr=c.filter(function(e){return/255, 215, 94, 0\.4|255,215,94,\.4/.test(e.getAttribute('style')||'')});if(dr.length){var b=box(dr);add('drag',{x:b.x,y:b.y,z:.24,w:b.w-.05,d:b.h-.05,h:.05,R:.10,r:.02,m:3,c:C.gold,a:.45,p:.35,rate:30,in:'none'})}
 P.nums.forEach(function(u,i){var r=R[u[0]*n+u[1]],on=P.rects.some(function(q){return u[0]>=q[0]&&u[0]<q[0]+q[2]&&u[1]>=q[1]&&u[1]<q[1]+q[3]});add('n'+i,{x:r.x,y:r.y,z:on?.225:.06,w:.68,d:.68,h:.10,R:.34,r:.04,sh:'d',m:1,c:C.bone,l:lab(u[2],INK),ls:.68,in:'drop'})})};

SC.m24=function(){var c=all('.tl'),s=c.length?px(c[0]):78;scene(s,{k:.34,g:'felt'});var sg=P.items.map(function(v){return String(W.fmt?W.fmt(v):v)}),cnt={};
 c.forEach(function(e,i){var r=rect(e),t=sg[i],k=t+'_'+(cnt[t]=(cnt[t]||0)+1),sel=e.classList.contains('sel');add('t'+(P.done||0)+'_'+k,{x:r.x,y:r.y,z:0,w:.97,d:.97,h:.30,R:.17,r:.075,m:1,c:C.bone,l:lab(e.textContent.trim(),INK),ls:.80,g:sel?1:0,slide:1,dur:.22,in:deal||c.length>=ST.cnt?'drop':'pop',out:'out'},e)});
 all('[data-a=op]').forEach(function(e,i){var r=rect(e),sel=/255, 215, 94|ffd75e/.test(bg(e));add('o'+i,{x:r.x,y:r.y,w:r.w,d:r.w,h:.20,R:r.w/2,r:.07,sh:'d',m:4,c:sel?C.gold:C.brass,l:lab(e.dataset.o,'#2c1706','sans'),ls:.72,g:sel?1:0,in:'drop'},e)})};

SC.ten=function(){var w=host.querySelector('div[style*="overflow"]'),c=all('.tl'),s=px(c[0])+3;scene(s,{k:.32});var v=rect(w);w.onscroll=function(){still=true;build()};
 c.forEach(function(e,i){var r=rect(e),t=P.g[i],sel=e.classList.contains('sel'),h=hinted(e);if(r.y>v.y+v.h/2-.42||r.y<v.y-v.h/2+.42){return}add('p'+i,{x:r.x,y:r.y,w:.95,d:.95,h:.025,R:.06,r:.01,m:0,c:mul(C.walnut,.8)});if(t)add('t'+i+'_'+t,{x:r.x,y:r.y,z:.02,w:.92,d:.92,h:.27,R:.12,r:.055,m:0,c:mx(C.maple,C.pale,(i*29%10)/12),l:lab(t,'#2e1608'),ls:.78,g:sel?1:h?.9:0,in:'drop',out:'lift'},e)})};

SC.maze=function(){var g=host.querySelector('div[style*="grid-template-columns"]'),c=[].slice.call(g.children),n=P.n,s=px(c[0]);scene(s,{k:.26});var R=c.map(rect),b=box(R),f=M.max(.26,12/s);tray(b,{m:.06,f:f,h:M.max(.42,.3+5/s),bed:mx(C.maple,C.oak,.25)});var fog=ST.fog!=='none';
 function hid(i){return fog&&!P.vis[i]}function wall(k,x0,y0,x1,y1){var h=x0!==x1,l=h?x1-x0:y1-y0;add(k,{x:(x0+x1)/2,y:(y0+y1)/2,z:.045,w:h?l+.14:.14,d:h?.14:l+.14,h:.34,R:.05,r:.035,m:0,c:C.walnut,s:h?.41:.2,p:h?1:0,in:fog&&!deal?'rise':'drop',fall:.9})}
 /* neighbouring walls become one strip of wood */
 var x0=b.x-b.w/2,y1=b.y+b.h/2,r,q,a;for(r=1;r<n;r++){a=-1;for(q=0;q<=n;q++){var on=q<n&&!(P.o[(r-1)*n+q]&4)&&!(hid((r-1)*n+q)&&hid(r*n+q));if(on&&a<0)a=q;if(!on&&a>=0){wall('h'+r+'_'+a+'_'+q,x0+a,y1-r,x0+q,y1-r);a=-1}}}
 for(q=1;q<n;q++){a=-1;for(r=0;r<=n;r++){on=r<n&&!(P.o[r*n+q-1]&2)&&!(hid(r*n+q-1)&&hid(r*n+q));if(on&&a<0)a=r;if(!on&&a>=0){wall('v'+q+'_'+a+'_'+r,x0+q,y1-r,x0+q,y1-a);a=-1}}}
 c.forEach(function(e,i){var r=R[i];if(hid(i)){add('x'+i,{x:r.x,y:r.y,z:.04,w:1,d:1,h:.24,R:.02,r:.01,m:2,c:mul(C.slate,.55),out:'out'});return}if(i===P.goal){add('gl',{x:r.x,y:r.y,z:.05,w:.80,d:.80,h:.03,R:.40,r:.012,sh:'d',m:17,c:C.gold,g:.8});add('gh',{x:r.x,y:r.y,z:.075,w:.52,d:.52,h:.01,R:.26,r:.004,sh:'d',m:2,c:C.black})}else if(P.hint[i]&&i!==P.p)add('hn'+i,{x:r.x,y:r.y,z:.12,w:.13,sh:'s',m:9,c:[.05,.7,.2],g:.7,em:[.04,.5,.15,.35],in:'pop',out:'out'});else if(ST.trail&&P.trail[i]&&i!==P.p)add('tr'+i,{x:r.x,y:r.y,z:.05,w:.20,d:.20,h:.012,R:.1,r:.004,sh:'d',m:17,c:mul(C.gold,.8),in:'pop',out:'out'})});
 var p=R[P.p];add('ball',{x:p.x,y:p.y,z:.05+.30,w:.30,sh:'s',m:17,c:[.80,.82,.86],rate:22});keys('[data-a=mv]')};

SC.queens=function(){var c=cells(),n=P.n,s=px(c[0])+(ST.rule==='region'?2:0);B.queen();scene(s,{k:.62});var R=c.map(rect),reg=ST.rule==='region';tray(box(R),{m:.05,h:.24});
 c.forEach(function(e,i){var r=R[i],v=P.g[i],y=M.floor(i/n),x=i%n,bad=/b3262d|179, 38, 45/.test(e.getAttribute('style')||''),h=P.hint===i,dot=!v&&e.textContent.trim()==='•',col=reg?mul(lin(['#cf5058','#4f8fd6','#4fa867','#e0b84a','#9a78d0','#de8a44','#45aca6','#d678ac','#9cc254','#a3754f','#78809c','#d8d4c8'][P.reg[i]%12]),.62):(x+y)%2?C.walnut:C.pale;add('c'+i,{x:r.x,y:r.y,z:.05,w:.965,d:.965,h:.12,R:.05,r:.03,m:reg?11:0,c:col,s:.05+(reg?P.reg[i]*.07:0)+(i*.017)%.6,g:bad?-.9:h?.9:0,l:v===1?lab('✕',reg?'#2a1a14':'#1c100a','sans'):dot?lab('dot','#1c120c','num',function(q){q.globalAlpha=.5;q.beginPath();q.arc(0,0,11,0,7);q.fill()}):null,ls:.6,flat:1,in:'drop'},e);
  if(v===2||v===3){if(W.__b3q)add('q'+i,{x:r.x,y:r.y,z:.17,w:.72,sh:'q',m:0,p2:3,p:1,c:v===3?C.pale:C.ebony,s:.33,g:bad?-.7:h?.5:0,in:'drop',fall:1.6,out:'lift'},e);else add('q'+i,{x:r.x,y:r.y,z:.42,w:.30,sh:'s',m:1,c:v===3?C.bone:C.black,in:'drop',out:'lift'},e)}})};

SC.calcu=function(){var c=all('[data-a=c]'),n=P.n,s=px(c[0]);scene(s,{k:.32,g:'linen'});var R=c.map(rect),b=box(R);slab(b,{m:.09,h:.12,R:.10,c:C.dark});var W0=[[.42,.27,.135],[.30,.150,.070],[.52,.38,.215],[.36,.185,.105],[.46,.325,.165],[.24,.125,.062]];
 var TNT=['#8c3b35','#3f6187','#4d7a4f','#a9822f','#715793','#a8652f'];
 P.cages.forEach(function(g,k){/* one plate of coloured wood under each cage */g.cells.forEach(function(i){var r=R[i],o={z:.11,w:.93,d:.93,h:.10,R:.07,r:.03,m:0,c:mul(mx(lin(TNT[k%6]),[.45,.30,.16],.34),.80),s:.1+k*.043,p:1};var e=c[i],y=M.floor(i/n),x=i%n,v=P.g[y][x],nt=P.nt[y][x],sel=/255, 215, 94|ffd75e/.test(e.style.outline+e.style.outlineColor),bad=/179, 38, 45/.test(bg(e)||''),h=P.hint===i,first=g.cells.slice().sort(function(a,b){return a-b})[0]===i,tt=first?g.t+g.op:'';
   o.g=sel?1:h?.8:bad?-.8:0;var nl=!v&&nt?bits(nt,n):[];o.l=tt||nl.length?lab('c'+tt+'/'+nl.join(),'#fff1d2','num',function(q){if(tt){q.textAlign='left';fit(q,SANS,29,tt,-43,-30,70)}q.textAlign='center';nl.forEach(function(u,j){fit(q,SANS,20,String(u[0]),((j%4)-1.5)*22,M.floor(j/4)*24-2)})}):null;o.ls=1;cellPad('p'+i,r,e,o);
   if(v)add('t'+i,{x:r.x+.10,y:r.y-.20,z:.20,w:.60,d:.60,h:.15,R:.10,r:.045,m:1,c:C.bone,l:lab(v,bad?RED:INK),ls:.86,g:sel?.7:h?.7:0,in:'drop',fall:1.4,out:'lift'},e);
   if(x<n-1&&P.cg[i+1]===P.cg[i])add('jx'+i,{x:r.x+.5,y:r.y,z:.11,w:.22,d:.925,h:.0985,R:.01,r:.006,m:0,c:o.c,s:o.s,p:1});if(y<n-1&&P.cg[i+n]===P.cg[i])add('jy'+i,{x:r.x,y:r.y-.5,z:.11,w:.925,d:.22,h:.0985,R:.01,r:.006,m:0,c:o.c,s:o.s,p:1})})});keys('.dpad button')};

SC.soko=function(){var g=host.querySelector('div[style*="grid-template-columns"]'),c=[].slice.call(g.children),n=P.n,s=px(c[0]);scene(s,{k:.40,g:'concrete'});var R=c.map(rect),b=box(R);add('gr',{x:b.x,y:b.y,w:b.w,d:b.h,h:.03,R:.02,r:.01,m:8,c:[.21,.195,.175]});
 var ids=mem.id||[],nx=mem.nx||0;if(deal||!mem.id||ids.length!==P.bx.length)ids=P.bx.map(function(){return nx++});
 for(var y=0;y<n;y++)for(var x=0;x<n;x++){var i=y*n+x,r=R[i];if(P.w[y][x]){add('w'+i,{x:r.x,y:r.y,z:0,w:1,d:1,h:.62,R:.015,r:.012,m:7,c:[.215,.062,.034],in:'none'})}
  else if(W.isT?W.isT(y,x):/◎/.test(c[i].textContent)){add('g'+i,{x:r.x,y:r.y,z:.025,w:.80,d:.80,h:.012,R:.10,r:.005,m:8,c:[.62,.42,.04],l:lab('goal','#2a1c06','num',function(q){q.lineWidth=9;q.beginPath();q.arc(0,0,26,0,7);q.stroke();q.beginPath();q.arc(0,0,9,0,7);q.fill()}),ls:.95,flat:1})}}
 P.bx.forEach(function(q,j){var r=R[q[0]*n+q[1]],on=W.isT&&W.isT(q[0],q[1]);add('b'+ids[j],{x:r.x,y:r.y,z:.035,w:.80,d:.80,h:.68,R:.03,r:.025,m:6,c:on?[.21,.36,.11]:[.50,.315,.155],s:.1+(ids[j]*.21)%.8,g:on?.35:0,slide:1,dur:.13,in:'drop'})});mem.id=ids;mem.nx=nx;
 /* the worker: boots, overalls, arms, face and a hard hat */
 var p=R[P.p[0]*n+P.p[1]],sl={slide:1,dur:.13};[['a',{dx:-.11,dy:-.03,z:.03,w:.17,d:.24,h:.26,R:.07,r:.03,m:2,c:[.03,.028,.03]}],['b',{dx:.11,dy:-.03,z:.03,w:.17,d:.24,h:.26,R:.07,r:.03,m:2,c:[.03,.028,.03]}],['c',{z:.24,w:.48,d:.32,h:.40,R:.15,r:.09,m:2,c:[.035,.095,.30]}],['v',{z:.36,w:.50,d:.34,h:.12,R:.16,r:.03,m:2,c:[.85,.38,.03]}],['d',{dx:-.28,dy:-.04,z:.28,w:.14,d:.20,h:.32,R:.07,r:.06,m:2,c:[.85,.38,.03]}],['e',{dx:.28,dy:-.04,z:.28,w:.14,d:.20,h:.32,R:.07,r:.06,m:2,c:[.85,.38,.03]}],['h',{z:.78,w:.165,sh:'s',m:1,c:[.72,.44,.29]}],['k',{dy:.01,z:.80,w:.44,d:.46,h:.035,R:.22,r:.015,sh:'d',m:5,c:[.90,.60,.02]}],['j',{dy:.02,z:.85,w:.178,sh:'s',m:5,c:[.92,.62,.02]}]].forEach(function(u){var o=u[1];o.x=p.x+(o.dx||0);o.y=p.y+(o.dy||0);delete o.dx;delete o.dy;add('me'+u[0],Object.assign(o,sl))});
 keys('[data-a=mv]')};

SC.twist=function(){var c=all('.tl'),n=P.n,s=px(c[0])+3;scene(s,{k:.32});var R=c.map(rect);tray(box(R),{m:.04,h:.34});var a=P.peek?P.g.map(function(_,i){return i+1}):P.g;
 a.forEach(function(v,i){var r=R[i],col=ST.look!=='num';add('t'+v,{x:r.x,y:r.y,z:.05,w:.955,d:.955,h:.25,R:.12,r:.055,m:col?5:1,c:col?lin('hsl('+M.round((v-1)/(n*n)*300)+',52%,35%)'):C.bone,s:.06+v*.027,l:ST.look==='col'?null:lab(v,col?'#fff8ea':INK),ls:n>4?.58:.66,slide:1,hop:0,dur:.24,in:'drop'},c[i])});
 all('[data-a=tw]').forEach(function(e,i){var r=rect(e),q=M.min(r.w*.98,n>4?.42:.50);add('b'+i,{x:r.x,y:r.y,z:.29,w:q,d:q,h:.13,R:q/2,r:.045,sh:'d',m:4,c:C.brass,l:lab(ST.dir==='ccw'?'turnl':'turn','#2c1706','num',function(g){if(ST.dir==='ccw')g.scale(-1,1);g.lineWidth=11;g.beginPath();g.arc(0,0,25,-2.2,2.5);g.stroke();g.beginPath();g.moveTo(-33,2);g.lineTo(-34,30);g.lineTo(-8,22);g.fill()}),ls:.92,in:'drop',wait:deal?.45:null},e)})};

SC.hitori=function(){var c=cells(),n=P.n,s=px(c[0])+2;scene(s,{k:.32});var R=c.map(rect);tray(box(R),{m:.05,h:.32});
 c.forEach(function(e,i){var r=R[i],v=P.s[M.floor(i/n)][i%n],t=P.g[M.floor(i/n)][i%n],st=e.getAttribute('style')||'',bad=/b3262d|179, 38, 45/.test(st),dup=/ff9a9a|255, 154, 154/.test(st),h=hinted(e),b=v===1;add('t'+i,{x:r.x,y:r.y,z:.05,w:.95,d:.95,h:.24,R:.11,r:.05,m:b?5:1,c:b?(bad?[.34,.02,.018]:C.black):v===2?mx(C.bone,[.30,.62,.30],.42):C.bone,s:.07+(i*.0731)%.8,l:lab(t,b?'#6b6058':dup?RED:INK),ls:.78,g:h?1:bad?-.7:0,turn:v===1||mem.v&&mem.v[i]===1?1:0,in:'drop'},e)});mem.v=P.s.flat()};

SC.fillpix=function(){var c=cells(),n=P.n,s=px(c[0])+1;scene(s,{k:.32});var R=c.map(rect);tray(box(R),{m:.05,f:M.max(.26,12/s),h:.30,bed:C.black});
 c.forEach(function(e,i){var r=R[i],v=P.g[i],q=P.cl[i],st=e.getAttribute('style')||'',bad=/ff8a8a|255, 138, 138|ffd0d0|255, 208, 208/.test(st),ok=/7dffb0|125, 255, 176|c8ffe0|200, 255, 224/.test(st),h=hinted(e),f=v===1;add('t'+i,{x:r.x,y:r.y,z:.04,w:.955,d:.955,h:f?.26:.12,R:.06,r:.035,m:f?11:v===2?0:2,c:f?[.74,.71,.64]:v===2?mul(C.walnut,.7):mul(C.slate,1.5),l:q>=0?lab(q,f?(bad?RED:ok?GREEN:INK):bad?'#ff8f84':ok?'#8fe6a6':'#f2ead6'):v===2?lab('✕','#8a6a4a','sans'):null,ls:q>=0?.78:.42,g:h?1:0,flat:f?0:1,turn:deal?0:1,in:'drop'},e)})};

/* ---- the two sudokus and the word search keep their boards in elements of their own ---- */
function has(e,c){return e.classList.contains(c)}
/* a colour theme chosen in the game's tools is painted onto the wood */
var STAIN={night:{pad:[.050,.075,.115],giv:[.010,.014,.024],gt:'#f2f6fb',own:[.085,.130,.215],ot:'#9fd0ff',n1:'#c3d3e8',bed:C.black},mint:{pad:[.40,.58,.43],giv:[.022,.085,.050],gt:'#dff3e6',own:[.70,.78,.68],ot:'#0c5f39'},sunset:{pad:[.66,.36,.20],giv:[.17,.040,.018],gt:'#ffe6d3',own:[.78,.63,.48],ot:'#a63206'},mono:{pad:[.62,.62,.62],giv:C.black,gt:'#ffffff',own:[.80,.80,.80],ot:'#0a2fae',n1:'#111111'},
 chalk:{tile:[.020,.060,.040],ink:'#eef7ee'},neon:{tile:[.014,.018,.060],ink:'#8ef6ff'},ocean:{tile:[.52,.68,.78],ink:'#083f68'},sun:{tile:[.80,.62,.30],ink:'#6a3200'},ink:{tile:[.80,.80,.79],ink:'#000000'}};
function theme(){var m=/\bth-(\w+)/.exec(D.body.className);return m&&STAIN[m[1]]||null}
function figure(){var c=D.body.classList;return c.contains('ds-s')?.66:c.contains('ds-l')?.94:.80}
function noteList(e,N){return all('i',e).map(function(q,i){return[q.textContent,i,q.className==='m']}).filter(function(q){return q[0]})}
/* which cells belong together: walk until a thick line, then give touching regions different woods */
function regions(sel,c,N){var L=all(sel+'>*'),at=L.map(function(e){return has(e,'q')?c.indexOf(e):-1}),id=c.map(function(){return -1}),pos=[],n=0,i,j;at.forEach(function(k,p){if(k>=0)pos[k]=p});for(i=0;i<c.length;i++){if(id[i]>=0)continue;var st=[i];id[i]=n;while(st.length){var k=st.pop(),p=pos[k],x=p%N;[[x<N-1&&!has(c[k],'tr'),p+1],[!has(c[k],'tb'),p+N],[x>0&&at[p-1]>=0&&!has(c[at[p-1]],'tr'),p-1],[p>=N&&at[p-N]>=0&&!has(c[at[p-N]],'tb'),p-N]].forEach(function(q){var j=q[0]?at[q[1]]:-1;if(j>=0&&id[j]<0){id[j]=n;st.push(j)}})}n++}
 var nb=[],t=[];for(i=0;i<n;i++)nb.push({});at.forEach(function(k,p){if(k<0)return;[(p+1)%N?at[p+1]:-1,at[p+N]].forEach(function(j){if(j>=0&&id[j]!==id[k]){nb[id[k]][id[j]]=1;nb[id[j]][id[k]]=1}})});for(i=0;i<n;i++){var u={};for(j in nb[i])if(t[j]!=null)u[t[j]]=1;for(j=0;j<3&&u[j];j++);t[i]=j}return id.map(function(r){return t[r]})}
function sud(sel,q){return function(){var c=all(sel+'>'+q);if(!c.length)return;
 if(q==='.q'){/* the page stops at 48 px a cell: use the room that a bigger screen has */var bd=$('board'),n0=M.round(M.sqrt(bd.children.length)),w0=M.floor(M.min(90,(host.clientWidth-26)/n0,(host.clientHeight-26)/n0));if(w0>48&&bd.style.getPropertyValue('--c')!==w0+'px'){bd.style.setProperty('--c',w0+'px');bd.style.fontSize=w0+'px'}}var s=px(c[0]);scene(s,{k:.30,g:'linen'});var R=c.map(rect),N=M.round(M.sqrt(all(sel+'>*').length)),th=theme(),fz=figure(),b=box(R);
 if(q==='.c')tray(b,{m:.05,f:.30,h:.30,bed:th&&th.bed||C.dark});
 var tone=q==='.c'?null:regions(sel,c,N);
 c.forEach(function(e,i){var r=R[i],v=e.querySelector('.v'),t=v?v.textContent:'',gv=has(e,'gv'),gh=has(e,'gh'),S1=has(e,'sel'),sm=has(e,'sm'),pe=has(e,'pe'),bad=has(e,'bad')||has(e,'conf'),h=has(e,'hint')||has(e,'hintc'),odd=has(e,'po'),ev=has(e,'pv')||has(e,'pev'),sh=has(e,'sh'),k=e.dataset.i,box3=tone?tone[i]:(M.floor(i%9/3)+M.floor(i/27))%2,pc=th?mul(th.pad,[.80,1,.62,1.22][box3]):[[.44,.262,.125],[.60,.42,.235],[.35,.180,.082],[.52,.30,.19]][box3];if(sh)pc=[.17,.21,.30];if(odd)pc=mx(pc,[.05,.16,.55],.55);if(ev)pc=mx(pc,[.55,.07,.20],.45);if(pe)pc=mx(pc,[.80,.66,.40],.42);if(S1||h)pc=mx(pc,h?[.15,.6,.2]:[.95,.70,.25],.5);
  var gc=th?th.giv:tone?mul(GIV,[1.12,.80,.62,1.4][box3]):GIV,oc=th?th.own:C.bone,nl=!t?noteList(e,N):[],hot=nl.filter(function(q){return q[2]})[0];
  if(q!=='.c')add('bk'+k,{x:r.x,y:r.y,w:r.w+.14,d:r.h+.14,h:.05,R:.05,r:.015,m:0,c:C.dark});
  add('p'+k,{x:r.x,y:r.y,z:.045,w:r.w*.955,d:r.h*.955,h:.065,R:.05,r:.02,m:0,c:pc,s:.05+(i*.0371)%.9,g:S1?1:h?.9:0,l:nl.length?notes(nl.map(function(q){return[q[0],q[1]]}),N,hot?hot[0]:'',th&&th.n1||'#2c1a0c',th&&th.n1?'#ffd36a':'#0d3fae'):null,ls:.99,flat:1},e);
  if(gh)add('t'+k,{x:r.x,y:r.y,z:.10,w:r.w*.89,d:r.h*.89,h:.20,R:.11,r:.05,m:0,c:gc,turn:1},e);
  if(t&&gv)add('t'+k,{x:r.x,y:r.y,z:.10,w:r.w*.89,d:r.h*.89,h:.20,R:.11,r:.05,m:0,c:sm?mul(gc,1.7):gc,s:.05+(i*.0613)%.9,l:lab(t,th?th.gt:GTX),ls:fz,g:S1?.8:sm?.42:h?.8:0,in:'drop',fall:1.5,out:'lift',turn:gh||mem.gh&&mem.gh[k]?1:0,rate:15},e);
  /* a number of your own is a block too: a lacquered box, taller than the walnut ones, with its figure on an ivory lid.  A wrong one turns red */
  if(t&&!gv){var wr=bad,bc=wr?[.46,.022,.020]:th?mul(th.own,.72):[.020,.085,.300],gg=S1?.8:wr?-.6:sm?.45:h?.8:0,fl={in:'drop',fall:1.6,out:'lift',rate:15};
   add('t'+k,Object.assign({x:r.x,y:r.y,z:.10,w:r.w*.90,d:r.h*.90,h:.33,R:.10,r:.055,m:5,c:bc,s:.05+(i*.0613)%.9,g:gg},fl),e);
   add('u'+k,Object.assign({x:r.x,y:r.y,z:.405,w:r.w*.72,d:r.h*.72,h:.050,R:.075,r:.022,m:th?5:1,c:sm?mx(oc,C.gold,.40):oc,s:.09+(i*.0413)%.8,l:lab(t,wr?(th&&th.n1&&th.gt==='#f2f6fb'?'#ff8a80':RED):th?th.ot:BLUE),ls:M.min(1.12,fz*1.24),g:S1?.35:0},fl),e)}if(!mem.gh)mem.gh={};mem.gh[k]=gh;
  /* a coloured pin for a marked square, a green one where only one number is left */
  var mk=/\bmk([1-4])\b/.exec(e.className),pz=t?gv?.31:.44:.12;if(mk)add('m'+k,{x:r.x-r.w*(t?.30:.36),y:r.y+r.h*(t?.28:.36),z:pz+.06,w:.085,sh:'s',m:5,c:lin(['#e02828','#1fae52','#2a6fe8','#f09a10'][mk[1]-1]),in:'pop',out:'out'});if(has(e,'sg'))add('o'+k,{x:r.x+r.w*.36,y:r.y+r.h*.36,z:.15,w:.065,sh:'s',m:5,c:lin('#1fae52'),in:'pop',out:'out'});
  /* thin brass between the regions */
  if(q==='.c'){if(has(e,'cb'))add('bx'+i,{x:r.x+r.w/2,y:r.y,z:.05,w:.075,d:1.04,h:.22,R:.02,r:.02,m:4,c:INLAY});if(has(e,'rb'))add('by'+i,{x:r.x,y:r.y-r.h/2,z:.05,w:1.04,d:.075,h:.219,R:.02,r:.02,m:4,c:INLAY})}
  else[['tl',-1,0],['tr',1,0],['tt',0,1],['tb',0,-1]].forEach(function(z){if(!has(e,z[0]))return;add('b'+z[0]+k,{x:r.x+z[1]*.5*r.w,y:r.y+z[2]*.5*r.h,z:.045,w:z[1]?.095:1.09,d:z[1]?1.09:.095,h:z[1]?.235:.234,R:.02,r:.022,m:4,c:INLAY})})});
 if($('nums')&&!0)0}}
SC.sudoku=sud('#board','.c');SC.sudoku2=sud('#board','.q');
SC.wordsearch=function(){var c=all('#grid>.c'),gb=$('gbox');if(!c.length)return;var s=px(c[0]);scene(s,{k:.30,g:'leather'});var R=c.map(rect),th=theme(),g=rect(gb),fz=D.body.classList.contains('ls-s')?.64:D.body.classList.contains('ls-l')?.95:.80,dim=D.body.classList.contains('dimf');if(!gb.classList.contains('shp'))tray(box(R),{m:.05,f:M.max(.26,12/s),h:.30,bed:C.dark});
 c.forEach(function(e,i){if(has(e,'x'))return;var r=R[i],a=has(e,'anc'),h=has(e,'hint'),f=has(e,'fd'),sp=has(e,'sp'),tc=th?th.tile:f?C.pale:mx(C.maple,C.pale,(i*37%13)/16);if(has(e,'fl'))tc=mx(tc,[.12,.55,.22],.45);if(has(e,'gx'))tc=mx(tc,[.10,.30,.70],.32);if(f&&dim)tc=mul(tc,.35);add('t'+i,{x:r.x,y:r.y,z:.05,w:.95,d:.95,h:.22,R:.10,r:.045,m:th?5:0,c:tc,s:.03+(i*.0617)%.9,l:lab(e.textContent.trim(),th?th.ink:'#2a1508'),ls:fz,g:a||h||sp?1:0,in:'drop'},e)});
 var cs=1,x0=g.x-g.w/2,y0=g.y+g.h/2;['under','over'].forEach(function(q,z){all('#'+q+' .cap').forEach(function(e,i){var S=e.style,k=1/(parseFloat(S.height)/.84),h=parseFloat(S.height)*k,w=parseFloat(S.width)*k,l=parseFloat(S.left)*k+h/2,t=parseFloat(S.top)*k+h/2,a=-(parseFloat((/rotate\((-?[\d.e-]+)rad/.exec(S.transform)||[0,0])[1])||0),L=(w-h)/2,col=has(e,'bad')?'#d8202a':z?'#1e6fe0':S.borderColor||'#2f80ed',hc=has(e,'hintcap');add((z?(hc?'hc':'sel')+(has(e,'bad')?'b':''):'cap')+(z?'':i),{x:x0+l+L*M.cos(a),y:y0-t+L*M.sin(a),t:a,z:.262+i*.002*(z?0:1),w:w,d:h*.94,h:.075,R:h*.47,r:.034,m:3,c:mul(lin(hc?'#e6a700':col),1.1),a:.50,rate:40,in:z?'none':'pop',out:'out'})})})};

/*BOARDS*/
/*DICE*/
/*REFLEX*/
/*WORDS*/
/*CASINO*/
/*MIND*/
/* ============================================================ running it */
var still=false,seenHint=0;
var CSS='html.b3on #HOST:not(#_):not(#__){position:relative;z-index:1;background:none!important;background-image:none!important}html.b3on #HOST:not(#_):not(#__)::before,html.b3on #HOST:not(#_):not(#__)::after{background:none!important}'
 +'HIDE{color:transparent!important;-webkit-text-fill-color:transparent!important;background:none!important;background-image:none!important;border-color:transparent!important;box-shadow:none!important;text-shadow:none!important;text-decoration-color:transparent!important;filter:none!important;opacity:1!important}'
 +'IMGS{visibility:hidden!important}FOCUS{outline:3px solid #ffd75e!important;outline-offset:-2px;border-radius:8px}NOFOCUS{outline:none!important}'
 +'html.b3on #kmsg:not(#_){color:#fff3d8!important;text-shadow:0 1px 2px #000,0 2px 8px #000,0 0 18px rgba(0,0,0,.8)!important}html.b3on [data-a=peg]{overflow:visible!important}html.b3on [data-a=peg]::after{content:"";position:absolute;inset:-22vh -3px -8vh}html.b3on #table #ng:not(#_) span,html.b3on #table #ng:not(#_)>div:not(.tl){color:#f6e3bd!important;-webkit-text-fill-color:#f6e3bd!important;text-shadow:0 1px 2px #000,0 0 5px rgba(0,0,0,.7)!important}'
 +'html.b3on #table b[style*="width:18px"],html.b3on #table b[style*="width: 18px"]{color:#f0dcb4!important;-webkit-text-fill-color:#f0dcb4!important;opacity:.85!important}'
 +'html.ps-kit #bcv{border-radius:9px}html.b3on #game>*:not(#bcv):not(#nums){text-shadow:0 1px 2px rgba(0,0,0,.9),0 0 7px rgba(0,0,0,.55)}@media(max-width:759px){html.b3on #ng{transform:scale(.90)}html.b3on.ps-g-water #table>div:not(#kmsg){transform:scale(.88)}html.b3on.ps-g-echo #table>.tg{transform:scale(.88)}}#b3cap{display:none}html.b3on #b3cap{display:block}#b3cap span,#b3cap i{position:fixed;z-index:2;pointer-events:none}#b3cap span{transform:translate(-50%,-50%);width:max-content;max-width:94vw;text-align:center;font-weight:700;color:#fff3d8;text-shadow:0 1px 2px #000,0 2px 8px #000,0 0 18px rgba(0,0,0,.8)}#b3cap i{display:none;height:5px;border-radius:3px}#b3cap .wp{background:#3f9fe0}#b3cap .wp u{display:block;height:100%;background:#e2505c;border-radius:3px 0 0 3px}html.b3on.ps-g-tycoon #table>div:not(#_),html.b3on.ps-g-tycoon #board:not(#_){background:none!important;box-shadow:none!important}html.b3on.ps-g-tycoon #board>div:not([data-a]){background:none!important}html.b3on #gwrap{margin:16px 17px!important}html.b3on #bwrap{margin:12px 5px!important}html.b3on.ps-g-sudoku #board:not(#_){grid-template-rows:repeat(9,minmax(0,1fr))!important}html.b3on #kmsg:not(#_){margin-bottom:21px!important;margin-top:-5px!important}html.b3on #nums button:not(#_){background:linear-gradient(180deg,#f7f1e4,#d9ccb2)!important;color:#2b2118!important;border:0!important;border-radius:9px!important;box-shadow:0 0 0 1px #6d5a3f,inset 0 2px 1px rgba(255,255,255,.9),inset 0 -4px 3px rgba(120,92,52,.35),0 4px 6px rgba(0,0,0,.55)!important}html.b3on #grid .c{transition:none!important;animation:none!important}html.b3on #board .c,html.b3on #board .q,html.b3on #table .tl{animation:none!important}html.b3on #board .c:before,html.b3on #board .c:after,html.b3on #board .q:before,html.b3on #board .q:after{display:none!important}html.b3on #wtiles{visibility:hidden}'
 +'html.b3on.ps-g-hanoi #kmsg:not(#_){position:absolute!important;top:12px;left:0;right:0;margin:0!important}'
 +'html.b3on #pad:not(#_){background:linear-gradient(180deg,rgba(120,72,40,.35),rgba(20,8,2,.35)),url(real/3-wood.webp) 0 0/300px!important;border:2px solid #2a1408!important;border-radius:12px;box-shadow:inset 0 1px 0 rgba(255,226,170,.35),0 14px 30px rgba(0,0,0,.7)!important}html.b3on #pad:not(#_) button:not(.fn):not(#_){background:linear-gradient(180deg,#f7f1e4,#d9ccb2)!important;color:#1d2f63!important;border-radius:8px!important;text-shadow:none!important;box-shadow:inset 0 2px 1px rgba(255,255,255,.9),inset 0 -4px 3px rgba(120,92,52,.35),0 3px 5px rgba(0,0,0,.5)!important}html.b3on #pad:not(#_) button.has:not(.fn):not(#_){background:linear-gradient(180deg,#ffdc8a,#d99a2e)!important}html.b3on #pad:not(#_) button.fn:not(.on):not(#_){background:linear-gradient(180deg,#6b5140,#352419)!important;border-radius:8px!important}html.b3on #pad:not(#_) button.fn.on:not(#_){border-radius:8px!important}'
 +'.b3seg{margin:10px 0}.b3seg h2{margin:14px 0 6px}';
function css(){var id=host.id,p='html.b3on #'+id+' ',hide=isCv?p+'#cv:not(#_)':isD?(DHIDE[cur]||['.b3none']).map(function(x){return p+x+':not(#_)'}).join():cur==='tycoon'?[p+'[data-a=cell]:not(#_)',p+'[data-a=cell]:not(#_) *',p+'.ty-die:not(#_)',p+'.ty-die:not(#_) *'].join():id==='table'?p+'*:not(#kmsg):not(#kmsg *):not(#_)'+(cur==='nono'?':not(#ng>div:not(.tl)):not(#ng>div:not(.tl) *)':''):[p+'#board:not(#_)',p+'#board *:not(#_)',p+'#gbox:not(#_)',p+'#gbox *:not(#_)'].join(),st=D.createElement('style');st.id='b3css';st.textContent=CSS.replace(/#HOST/g,'#'+id).replace('HIDE',hide).replace('IMGS',p+'svg,'+p+'#table img').replace('NOFOCUS',p+'*:not(:focus-visible)').replace('FOCUS',p+':focus-visible:not(#_)');if(isD)st.textContent+=DCSS;if(isR||isC)st.textContent+=rcss();if(isL)st.textContent+=LCSS;if(isK)st.textContent+=kcss();if(isC)st.textContent+=CCSS;if(isCv)st.textContent+=p+'#cv:not(#_){opacity:0!important}';D.body.appendChild(st)}
function ready(){if(isCv)return GB.s&&$('cv')&&$('cv').offsetWidth>8;if(cur==='tycoon')return W.K&&K.started&&W.S&&W.S.pl&&host.querySelector('#board');if(isC)return W.K&&K.started&&W.S&&S.bank!=null&&host.children.length;if(host.id==='table')return W.K&&K.started&&(W.P||W.NB)&&host.children.length;return host.querySelector('.c,.q')}
var busy=false,oops=0;
function build(quick){if(!live||busy||!B.on)return;if(!ready())return;busy=true;try{T=[];if(isD){tagD();dfit()}if((isR||isC)&&quick!==1)dfit();B.size();hr=area.getBoundingClientRect();if(hr.width>8){W.__b3q=!!B.hasQueen;SC[cur]();if(isK)inkGo();if(isCv)captions();var s=still;still=false;if(T.length)B.set(T,{still:s,gap:M.min(.02,.5/T.length)});deal=false}}catch(e){try{console.error('3D '+cur+': '+e.message+' '+(e.stack||'').split('\n')[1])}catch(x){}if(++oops>12)B.fail(cur+': '+e.message)}busy=false}
var q=0;function soon(){if(q)return;q=1;Promise.resolve().then(function(){q=0;build()})}
/* on larger screens: try a few sizes, keep the one that gives the largest cells and still fits */
var room='',fk=1,SELF=false;
function probe(){return isCv?$('cv'):cur==='tycoon'?$('board'):host.querySelector('.tg>*,#sg>*,#ng .tl,[data-a=tube],div[style*="grid-template-columns"]>[style*="width"],span[style*="border-radius"],.tl')}
function roomy(force){if(isD||isR||isC){dfit(force);return}if(!live||host.id!=='table'||!W.K||!K.started||!W.P||typeof W.render!=='function'||cur==='hanoi')return;var r=host.getBoundingClientRect(),k=[innerWidth,innerHeight,M.round(r.width/12),M.round(r.height/12),JSON.stringify(ST)].join();if(!force&&k===room)return;
 host.style.setProperty('transition','none','important');function put(z){if(SELF)fk=z;else host.style.zoom=z===1?'':z;try{W.render();PRE[cur]&&PRE[cur]()}catch(e){}}var eg=EDGE[cur]||[22,36];if(!SELF&&(innerWidth<760||innerHeight<560)){if(host.style.zoom)put(1);room=k;return}
 var best=0,bz=1;[1,1.08,1.15,1.22,1.3,1.4,1.5,1.62,1.75,2].forEach(function(z){put(z);var p=probe();if(!p)return;var h=host.getBoundingClientRect(),q=[].filter.call(host.children,function(c){return c.offsetHeight&&getComputedStyle(c).position!=='absolute'}).map(function(c){return c.getBoundingClientRect()}),t=M.min.apply(null,q.map(function(c){return c.top})),b=M.max.apply(null,q.map(function(c){return c.bottom})),w=0;[].forEach.call(host.querySelectorAll('[data-a],.tl'),function(c){var x=c.getBoundingClientRect();w=M.max(w,M.abs(x.left+x.width/2-h.left-h.width/2)+x.width/2)});
  var ok=z===1||b-t<=h.height-eg[1]&&w<=h.width/2-eg[0],s=p.getBoundingClientRect().width;if(ok&&s>best*1.02){best=s;bz=z}});put(bz);r=host.getBoundingClientRect();room=[innerWidth,innerHeight,M.round(r.width/12),M.round(r.height/12),JSON.stringify(ST)].join()}
/* the page can settle after a change (fonts, bars): follow it */
var pk='';setInterval(function(){if(!live||D.hidden||!ready())return;var p=isK?host.querySelector('.wbtn,.mcell,.kp,.qq,.tc:not(#kmsg)'):isL?host.querySelector('.kk,.wt,.wbtn,[data-a]'):isC?host.querySelector('[data-a]'):isR?host.querySelector('.kp,.tg,.big,[data-a],#cv,#at'):isD?host.querySelector('.drow,.tg,.die'):probe()||host.querySelector('.c,.q'),k='';if(p&&area){var a=p.getBoundingClientRect(),b=area.getBoundingClientRect();k=[a.left-b.left,a.top-b.top,a.width].map(function(v){return M.round(v*2)}).join()}if(k!==pk){pk=k;if(!isD&&!isR&&!isC)still=true;soon()}if(isR)hookR()},450);
function fresh(){B.clear();mem={};deal=true;dir=null}
function turn(on){live=on;W.__cfit=on?1:0;H.classList.toggle('b3on',on);W.__b3on=on;B.show(on);if(on){fresh();if(cur==='tycoon')dispatchEvent(new Event('resize'));roomy(1);soon()}else{if(isCv){$('cv').style.transform='';$('cv').__v=''}if(host.id==='table')host.style.zoom='';redraw();try{dispatchEvent(new Event('resize'))}catch(e){}}}
/* give the page its drawing back */
function redraw(){try{if(host.id==='table'&&W.K&&K.started&&typeof W.render==='function')W.render()}catch(e){}}
B.onfail=function(m){live=false;W.__cfit=0;if(isCv)$('cv').style.transform='';if(host&&host.id==='table')host.style.zoom='';H.classList.remove('b3on');W.__b3on=false;W.__b3why=m;redraw();menu()};
B.ready=function(){soon()};
function save(){try{localStorage.setItem('b3',JSON.stringify(opt))}catch(e){}}
/* the choice sits in each game's own menu */
var TB=[['auto','Suits the game'],['walnut','Walnut'],['linen','Linen'],['slate','Slate'],['leather','Leather'],['concrete','Concrete'],['felt','Felt']];
function menu(){var m=$('menu');if(!m)return;var w=m.querySelector('.mscroll .mwrap')||m.querySelector('.mscroll')||m,o=w.querySelector('.b3seg');if(o)o.remove();if(!m.classList.contains('on')||W.__b3why&&!B.on&&!W.__b3tried)return;var d=D.createElement('div');d.className='b3seg';function row(k,t,h,l){return '<div class="b3r"><div style="font-weight:800;margin:8px 0 4px">'+t+(h?' <small style="font-weight:400;opacity:.75">'+h+'</small>':'')+'</div><div class="seg" role="group" aria-label="'+t+'" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-start!important">'+l.map(function(v){var s=String(opt[k])===String(v[0]);return '<button type="button" data-b3="'+k+'" data-bv="'+v[0]+'" aria-pressed="'+s+'" class="'+(s?'sel':'')+'" style="flex:1 1 auto">'+v[1]+'</button>'}).join('')+'</div></div>'}
 d.innerHTML='<h2 class="oh">Look</h2>'+(B.why?'<p style="opacity:.8;margin:4px 0">This device cannot draw the real-life table, so the game uses its drawn look.</p>':row('on','Real-life 3D','every piece as a solid object',[[true,'On'],[false,'Off']])+row('tb','Table','',TB));var a=w.querySelector('.stats')||w.querySelector('details');if(a&&a.parentNode===w)w.insertBefore(d,a);else w.appendChild(d)}
D.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b3]');if(!b)return;e.stopPropagation();e.preventDefault();var k=b.dataset.b3,v=b.dataset.bv;opt[k]=k==='on'?v==='true':v;save();[].forEach.call(b.parentNode.children,function(x){var s=x===b;x.classList.toggle('sel',s);x.setAttribute('aria-pressed',s)});if(k==='on')begin();else soon()},true);
/* the lines of text that the page wrote on its canvas, and its two thin bars */
var capB=null;function captions(){if(!capB){capB=D.createElement('div');capB.id='b3cap';capB.setAttribute('aria-hidden','true');host.parentNode.insertBefore(capB,host.nextSibling)}var c=$('cv').getBoundingClientRect(),k=c.width/GM.W,h=CAPS.map(function(q){return '<span style="left:'+(c.left+c.width/2).toFixed(1)+'px;top:'+(c.top+q[1]*k).toFixed(1)+'px;font-size:'+M.max(12,M.min(24,q[2]*M.min(k,1.45))).toFixed(1)+'px">'+String(q[0]).replace(/[<&]/g,'')+'</span>'}).join('')+'<i class="ck"></i><i class="wp"><u></u></i>';if(capB.h!==h){capB.h=h;capB.innerHTML=h}B.filter(($('cv').style.filter||'none'))}
function bars(s){if(!capB)return;var a=capB.querySelector('.ck'),b=capB.querySelector('.wp');if(!a)return;var r=$('cv').getBoundingClientRect(),on=ST.clock&&!GM.simple&&GB.state==='play'&&!GB.over&&!GB.busy&&!W.menuOpen&&!W.modalOpen&&(ST.opp==='pvp'||s.turn===GB.hs),l=on?M.max(0,1-(GB.t-GB.lastT)/ST.clock):0;a.style.cssText=on?'display:block;left:'+r.left+'px;top:'+r.top+'px;width:'+(r.width*l)+'px;background:'+(l*ST.clock<5?'#ff4d5e':'#ffd166'):'';var w=ST.wpbar&&GB.wp!==null&&!GM.simple;b.style.cssText=w?'display:block;left:'+r.left+'px;top:'+(r.bottom-7)+'px;width:'+r.width+'px':'';if(w)b.firstChild.style.width=(GB.wp*100)+'%'}
/* these games redraw on every frame: only look again when something is different */
function watch(){var d0=GM.draw,ls=null,lk='',w0=null;GM.draw=function(c,s,ui,b){if(!live||!B.on)return d0.apply(GM,arguments);c.clearRect(0,0,GM.W,GM.H);var k=[JSON.stringify(ui),JSON.stringify(b.hintM),JSON.stringify(b.pend),b.movesN,!!b.over,b.busy,b.state,ST.hints,$('cv').style.filter].join('|');if(s!==ls||k!==lk){ls=s;lk=k;soon()}if(b.over!==w0){w0=b.over;if(w0&&w0.w>=0)setTimeout(function(){B.wave()},650)}bars(s)};var n0=GB.newGame;GB.newGame=function(){fresh();ls=null;return n0.apply(this,arguments)}}
/* a browser that refuses a surface now often grants one a moment later: ask again before settling for the drawn look */
var asks=0;function begin(){if(!opt.on){if(live)turn(false);return}if(!B.on&&!B.start(host,area)){menu();if(W.WebGL2RenderingContext&&++asks<8)setTimeout(function(){if(B.on||live)return;B.retry();begin()},700*asks);return}W.__b3why=null;if(!live)turn(true)}
function go(){if(!SC[cur])return;if(isCv)watch();if(isD)dicego();if(isR)reflgo();if(isC){reflgo();casgo()}host=$(cur==='wordsearch'?'gwrap':/^sudoku/.test(cur)?'bwrap':'table');if(!host||!host.parentNode)return;area=host.id==='table'?host:host.parentNode;css();
 if(W.mv&&cur==='g2048'){var m0=W.mv;W.mv=function(d){dir=d;m0(d)}}
 /* leave room for the tray's frame on narrow screens */
 if(W.K_fit){var f0=W.K_fit;W.K_fit=function(n,p,x){var s=f0(n,p,x);if(!live)return s;var w=host.clientWidth;return M.max(18,M.min(M.floor(s*fk),M.floor((w-(p||14)-(w<760?26:40)-3*(n-1))/n)))};SELF=/K_fit\(/.test(String(W.render))&&cur!=='echo'}
 if(W.K_end){var e0=W.K_end;W.K_end=function(a,b,win){if(live&&win)setTimeout(function(){B.wave()},120);return e0.apply(this,arguments)}}
 if(W.K_start){var k0=W.K_start;W.K_start=function(){fresh();if(isR)hookR();var r=k0.apply(this,arguments);roomy(1);return r}}
 var mo=new MutationObserver(function(l){if(!live)return;for(var i=0;i<l.length;i++){var t=l[i].target;if(t.id==='kmsg'||t.id==='mbar'||t.id==='bb'||t.id==='nbar'||t.id==='pad'||t.parentNode&&t.parentNode.id==='pad'||t.parentNode&&t.parentNode.className==='pbar')continue;if(isR&&FASTR[cur]&&l[i].type!=='childList')continue;/* a new sudoku or word grid: deal it out again */if(l[i].type==='childList'&&(t.id==='board'||t.id==='grid')&&l[i].removedNodes.length>9)fresh();soon();return}});mo.observe(host,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style'],characterData:true});
 if(W.ResizeObserver)new ResizeObserver(function(){if(live){still=true;soon()}}).observe(host);var rt=0;addEventListener('resize',function(){if(!live)return;still=true;soon();clearTimeout(rt);rt=setTimeout(function(){roomy(isD||isR||isC?1:0);still=true;soon()},140)});
 host.addEventListener('pointerdown',function(e){if(!live)return;var t=e.target;while(t&&t!==host){if(t.__bk){B.press(t.__bk);break}t=t.parentNode}},true);
 var mn=$('menu');if(mn)new MutationObserver(function(l){for(var i=0;i<l.length;i++){if(l[i].target.closest&&l[i].target.closest('.b3seg'))continue;if(l[i].type==='attributes'||[].some.call(l[i].addedNodes,function(n){return!(n.classList&&n.classList.contains('b3seg'))})){menu();return}}}).observe(mn,{childList:true,attributes:true,attributeFilter:['class']});menu();
 begin()}
W.__puz3={fresh:fresh,roomy:roomy,SC:SC,build:build,opt:opt,get live(){return live},go:go};
go();
})();
