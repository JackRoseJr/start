/* Puts Chess, Checkers and Chinese Checkers on the 3D table (stage.js).
   The rules, the computer player, undo and saved games stay in each page; this file reads the position after every
   change and moves the solid pieces to match.  The page's own squares lie unseen over the 3D board, so taps,
   keyboards and controllers work as before.  With 3D off, or without WebGL2, the drawn board shows. */
(function(){
var W=window,D=document,G3=GKEY;if(!W.S3||!{chess:1,checkers:1,chinese:1}[G3])return;
var on=false,P=[],first=true,A=null,hintT=0,ac=null;
function el(i){return D.getElementById(i)}
function r2(){try{return matchMedia('(prefers-reduced-motion:reduce)').matches||!!(JSON.parse(localStorage.getItem('deck.x')||'{}')||{}).rm}catch(e){return false}}
/* a wooden knock (or the click of glass) when a piece lands */
function knock(v,k){try{if(W.__muted||W.__sfx&&W.__sfx.isOn&&!W.__sfx.isOn())return;if(!ac){if(!knock.ok)return;ac=new (W.AudioContext||W.webkitAudioContext)()}if(ac.state==='suspended')ac.resume();var t=ac.currentTime+.005,g=G3==='chinese',F=g?[2350,3900,5600]:[310,690,1240],i;F.forEach(function(f,i){var o=ac.createOscillator(),a=ac.createGain();o.type='sine';o.frequency.value=f*(1+(k||0)*.10)*(.97+Math.random()*.06);a.gain.setValueAtTime(v*(g?.055:.20)/(i+1),t);a.gain.exponentialRampToValueAtTime(.0001,t+(g?.075:.085)/(1+i*.4));o.connect(a);a.connect(ac.destination);o.start(t);o.stop(t+.12)});
 var n=Math.floor(ac.sampleRate*.02),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);var s=ac.createBufferSource(),q=ac.createBiquadFilter(),a2=ac.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=g?5200:1500;q.Q.value=.9;a2.gain.value=v*(g?.10:.30);s.connect(q);q.connect(a2);a2.connect(ac.destination);s.start(t)}catch(e){}}
D.addEventListener('pointerdown',function(){knock.ok=1},true);
function near(list,o,f){var b=-1,bd=1e9;list.forEach(function(p,i){if(!f(p))return;var d=Math.hypot(p.o.x-o[0],p.o.y-o[1])+(p.at<0?40:0);if(d<bd){bd=d;b=i}});return b}
function take(list,i){return list.splice(i,1)[0]}
/* captured pieces keep their place in the tray in the order they fell */
function trays(cfg){var n=[0,0];P.filter(function(p){return p.at<0}).sort(function(a,b){return a.n-b.n}).forEach(function(p){var s=cfg.side(p),t=Object.assign({},cfg,{tray:n[s]++,side:s});if(p.o.a)p.o.a.p[p.o.a.p.length-1]=t;else if(p.o.tr){if(p.o.tr.tray!==t.tray||p.o.tr.side!==t.side||p.o.tr.row!==t.row)p.o.tr=t}})}
var seq=0;
function gone(p,wait,cfg){p.at=-1;p.n=++seq;p.o.lift=0;S3.go(p.o,[Object.assign({},cfg,{tray:0,side:cfg.side(p)})],{d:.56,h:.95,wait:wait})}
function side(c){return A.view()?c:1-c}

/* ------------------------------------------------ chess */
var chess={
 n:function(){return 8},view:function(){return flip},
 xy:function(i){return[(i&7)-3.5,3.5-(i>>3),0]},
 cell:function(x,y){var c=Math.floor(x+4),r=Math.floor(4-y);return c<0||r<0||c>7||r>7?-1:r*8+c},
 dom:function(i){return el('board').querySelector('.sq[data-i="'+i+'"]')},
 mine:function(i){return i>=0&&!!S.b[i]&&col(S.b[i])===S.t},ready:function(){return S&&!over&&!busy&&mine()},
 can:function(i){return legal(S).some(function(m){return m.f===i})},
 sel:function(){return sel},targets:function(){var t={};legal_for_sel().forEach(function(m){t[m.t]=1});return t},
 turnOf:function(t,c,i){return t==='N'?(c?1.99:1.15)*(i%2?1:.94):(Math.random()-.5)*(t==='K'||t==='B'?.10:.5)},
 make:function(ch,i,w){var t=ch.toUpperCase(),c=ch===t?0:1,q=chess.xy(i),p={ch:ch,at:i,n:0};p.o=S3.add({id:'c'+(++seq),t:t,c:c,x:q[0],y:q[1],z:w==null?0:3.2,s:1,rz:chess.turnOf(t,c,i),j:.05});if(w!=null)S3.go(p.o,[q],{d:.36,h:0,wait:w});P.push(p);return p},
 sync:function(){
  var b=S.b,at={},free=[],need=[],m=last,fresh=!mhist.length;P.forEach(function(p){if(p.at>=0&&b[p.at]===p.ch&&!at[p.at]&&!(m&&(p.at===m.t)&&chess.lm!==chess.key(m)))at[p.at]=p;else free.push(p)});
  for(var i=0;i<64;i++)if(b[i]&&!at[i])need.push(i);var cfg={side:function(p){return side(p.o.c)?0:1},gap:.80,per:8,row:cw()>0?13:13},w=0,mv=0;
  if(m)need.sort(function(a){return a===m.t?-1:1});
  need.forEach(function(i){var ch=b[i],q=chess.xy(i),k=-1,p,pr=null;
   if(m&&i===m.t){k=free.findIndex(function(p){return p.at===m.f});if(k>=0&&free[k].ch!==ch)pr=ch}
   if(k<0)k=near(free,q,function(p){return p.ch===ch});
   if(k<0&&!fresh){k=near(free,q,function(p){return p.ch.toLowerCase()==='p'&&p.at>=0&&(p.ch==='P')===(ch<'a')||ch.toLowerCase()==='p'&&p.at>=0&&(p.ch<'a')===(ch==='P')});if(k>=0)pr=ch}
   if(k<0){chess.make(ch,i,first||fresh?.012*((i&7)+(i>>3)*3):0);return}
   p=take(free,k);var from=p.at;p.at=i;p.o.lift=0;var ds=Math.hypot(p.o.x-q[0],p.o.y-q[1]),kn=p.o.t==='N',out=from<0;
   function turn(){if(!pr)return;p.ch=pr;p.o.t=pr.toUpperCase();p.o.rz=chess.turnOf(p.o.t,p.o.c,i);S3.stir()}
   if(pr)p.ch=pr;if(p.o.dr){p.o.dr=null;S3.go(p.o,[q],{d:.13,h:.02,end:turn})}else S3.go(p.o,[q],{d:Math.min(.62,(out||fresh?.50:.30)+ds*.030),h:out||fresh?.8+Math.random()*.4:kn?.95:.24+ds*.02+(m&&m.c&&p.o.t==='R'?.9:0),wait:fresh?.008*i:m&&m.c&&p.o.t==='R'?.18:0,end:turn});mv++});
  free.forEach(function(p){if(p.at<0&&!fresh)return;if(fresh){p.at=-2;p.o.st=0;P.splice(P.indexOf(p),1);return}gone(p,mv?.16:0,cfg)});trays(cfg);chess.lm=m?chess.key(m):'';
  P.forEach(function(p){if(!p.o.dr)p.o.lift=p.at===sel&&sel>=0?.20:0;if(p.o.rx&&!over){p.o.rx=0;p.o.tp=0}})},
 key:function(m){return m.f+'-'+m.t+'-'+mhist.length},
 flags:function(){var f=new Uint8Array(256),b=el('board'),L=b?b.querySelectorAll('.sq'):[],i,q;function at(i){return((7-(i>>3))*8+(i&7))*4}
  for(q=0;q<L.length;q++){var c=L[q].classList,v=0;i=+L[q].dataset.i;if(c.contains('lm'))v|=1;if(c.contains('sl'))v|=2;if(c.contains('ck'))v|=4;if(c.contains('tm'))v|=8;if(c.contains('tc'))v|=32;if(c.contains('hintsq'))v|=16;if(S.hill&&(i===27||i===28||i===35||i===36))v|=128;f[at(i)]=v}
  P.forEach(function(p){if(p.at>=0&&!p.o.a&&!p.o.dr)f[at(p.at)+1]=S3.types(p.o.t)});return[f,8,8]},
 look:function(){return{theme:ST.theme,set:ST.set||'ebony',coords:!!ST.coords}},
 mate:function(){if(!S||S.anti||!inCheck(S,S.t))return;var k=kingSq(S,S.t);P.forEach(function(p){if(p.at===k){p.o.fall=.45;S3.stir()}})}};
function cw(){var t=el('table');return t?t.clientWidth:0}

/* ------------------------------------------------ checkers */
var checkers={
 n:function(){return R?R.n:8},view:function(){return flipped()},
 xy:function(q){var h=(R.n-1)/2;return[q[1]-h,h-q[0],0]},
 cell:function(x,y){var c=Math.floor(x+R.n/2),r=Math.floor(R.n/2-y);return c<0||r<0||c>=R.n||r>=R.n?-1:r*R.n+c},
 dom:function(i){var n=R.n;return el('sqs').querySelector('.q[data-r="'+Math.floor(i/n)+'"][data-c="'+i%n+'"]')},
 mine:function(i){if(i<0)return false;var p=B[Math.floor(i/R.n)][i%R.n];return!!p&&p.s===turn},ready:function(){return B&&!over&&!busy&&mine()},
 can:function(i){return genMoves(B,turn).some(function(m){return m.from[0]*R.n+m.from[1]===i})},
 sel:function(){return sel?sel[0]*R.n+sel[1]:-1},targets:function(){var t={};if(sel)seqs.forEach(function(m){var x=m.path[prefix.length];if(x)t[x[0]*R.n+x[1]]=1});return t},
 crown:function(p,k,now){p.k=k;p.o.parts=k?[['D',0],['C',.205+(now?0:1.1)]]:[['D',0]];p.o.h=k?.42:.21;p.o.cr=k&&!now?1.1:0;S3.stir()},
 sync:function(){
  if(checkers.gid!==B&&!hist.length&&checkers.hl!==0){}
  var n=R.n,seen={},fresh=!hist.length&&!last,pt=last&&last.length>1?last:null,moved=null,i=0;S3.board(n);
  B.forEach(function(row,r){row.forEach(function(q,c){if(!q)return;seen[q.id]=1;var p=P.find(function(x){return x.id===q.id&&x.s===q.s}),xy=checkers.xy([r,c]),at=r*n+c;i++;
   if(!p){p={id:q.id,s:q.s,at:at,k:false,n:0};p.o=S3.add({id:'k'+q.s+'_'+q.id,t:'D',c:q.s,x:xy[0],y:xy[1],z:3,rz:Math.random()*6,j:.05,h:.21});P.push(p);checkers.crown(p,q.k,true);S3.go(p.o,[xy],{d:.36,h:0,wait:i*.016});return}
   if(p.at!==at){var from=p.at,path=[xy],hop=1;p.at=at;p.o.lift=0;if(pt&&from>=0&&pt[pt.length-1][0]===r&&pt[pt.length-1][1]===c&&pt[0][0]*n+pt[0][1]===from){path=pt.slice(1).filter(function(q,j,a){return j||q[0]!==pt[0][0]||q[1]!==pt[0][1]}).map(checkers.xy);hop=path.length;moved={p:p,path:pt}}
    var jump=moved&&moved.p===p&&Math.abs(pt[pt.length-1][0]-pt[0][0])+hop>2||hop>1,ds=Math.hypot(p.o.x-path[0][0],p.o.y-path[0][1]),cr=q.k&&!p.k;p.want=q.k;
    if(p.o.dr&&hop===1){p.o.dr=null;S3.go(p.o,path,{d:.12,h:.02,end:cr?function(){checkers.crown(p,true)}:null})}else{p.o.dr=null;S3.go(p.o,path,{d:from<0?.5:jump?.33:.26+ds*.02,h:from<0?.9:jump?.52:.20,end:cr?function(){checkers.crown(p,true)}:null})}
    if(p.k&&!q.k)checkers.crown(p,false);return}
   if(p.k!==q.k&&!p.o.a)checkers.crown(p,q.k,true)})});
  var cfg={side:function(p){return side(p.s)?0:1},gap:.98,per:4,row:9,pile:4};
  P.slice().forEach(function(p){if(seen[p.id]||p.at===-1)return;if(fresh){P.splice(P.indexOf(p),1);p.o.st=0;return}var w=.05;if(moved&&p.at>=0){var c=[Math.floor(p.at/n),p.at%n],a=moved.path.slice(1);for(var j=0;j<a.length-1;j++){var u=a[j],v=a[j+1],m=Math.max(Math.abs(v[0]-u[0]),1);for(var k=1;k<m;k++)if(u[0]+(v[0]-u[0])/m*k===c[0]&&u[1]+(v[1]-u[1])/m*k===c[1])w=.33*(j)+.20}}gone(p,w,cfg);if(p.k)checkers.crown(p,false)});
  if(fresh)P.filter(function(p){return p.at<0}).forEach(function(p){P.splice(P.indexOf(p),1);p.o.st=0});trays(cfg);
  var s=checkers.sel();P.forEach(function(p){if(!p.o.dr)p.o.lift=p.at===s&&s>=0?.16:0})},
 flags:function(){var n=R.n,f=new Uint8Array(n*n*4),q=el('sqs'),L=q?q.querySelectorAll('.q'):[],i;function at(r,c){return((n-1-r)*n+c)*4}
  for(i=0;i<L.length;i++){var c=L[i].classList,v=0,r=+L[i].dataset.r,k=+L[i].dataset.c;if(c.contains('lm'))v|=1;if(c.contains('sl'))v|=2;if(c.contains('tg'))v|=8;f[at(r,k)]=v}
  Object.keys(els).forEach(function(k){var e=els[k];var r=+e.dataset.r,c=+e.dataset.c;if(e.classList.contains('hint'))f[at(r,c)]|=16;if(e.classList.contains('mv')&&!sel)f[at(r,c)]|=64});
  P.forEach(function(p){if(p.at>=0&&!p.o.a&&!p.o.dr)f[at(Math.floor(p.at/n),p.at%n)+1]=S3.types('D')});return[f,n,n]},
 look:function(){return{theme:ST.theme,coords:false}},mate:function(){}};

/* ------------------------------------------------ Chinese checkers */
var REST=.279;
var chinese={
 n:function(){return 12},view:function(){return!flipV()},
 xy:function(i){return[H[i].x/2,(H[i].r-8)*.8660254,REST]},
 cell:function(x,y){var b=-1,bd=.42;H.forEach(function(h,i){var d=(h.x/2-x)*(h.x/2-x)+((h.r-8)*.8660254-y)*((h.r-8)*.8660254-y);if(d<bd){bd=d;b=i}});return b},
 dom:function(){return null},mine:function(i){return i>=0&&W.G.own[i]===W.G.turn},ready:function(){return W.G&&!over&&!busy&&mine()},
 can:function(){return true},sel:function(){return sel},targets:function(){return reach||{}},
 sync:function(){var g=W.G,own=g.own,at={},free=[],need=[],fresh=!hist.length,lp=lastPath,e=lp&&lp[lp.length-1];function kind(o){return o===99?6:g.ps[o]}
  P.forEach(function(p){if(own[p.at]!==-1&&own[p.at]!==undefined&&kind(own[p.at])===p.o.c&&!at[p.at])at[p.at]=p;else free.push(p)});own.forEach(function(o,i){if(o!==-1&&!at[i])need.push(i)});
  need.forEach(function(i,j){var c=kind(own[i]),q=chinese.xy(i),k=lp&&e===i?free.findIndex(function(p){return p.at===lp[0]&&p.o.c===c}):-1,p,path=[q],hop=1;if(k>=0&&lp.length>2){path=lp.slice(1).map(chinese.xy);hop=path.length}else if(k<0)k=near(free,q,function(p){return p.o.c===c});
   if(k<0){p={at:i,n:0,o:S3.add({id:'m'+(++seq),t:'M',c:c,x:q[0],y:q[1],z:3.4,s:1,rz:Math.random()*6,rx:Math.random()*6,j:0,roll:c!==6})};P.push(p);S3.go(p.o,[q],{d:.40,h:0,wait:j*.011});return}
   p=take(free,k);var ds=Math.hypot(p.o.x-path[0][0],p.o.y-path[0][1]);p.at=i;p.o.lift=0;if(p.o.dr){p.o.dr=null;S3.go(p.o,[q],{d:.13,h:.0});return}S3.go(p.o,path,{d:hop>1?.27:Math.min(.7,.26+ds*.04),h:fresh?1:ds<1.2&&hop<2?.42:.80,wait:fresh?j*.01:0})});
  free.forEach(function(p){P.splice(P.indexOf(p),1);p.o.st=0});P.forEach(function(p){if(!p.o.dr)p.o.lift=p.at===sel&&sel>=0?.42:0})},
 flags:function(){var f=new Uint8Array(25*17*4),g=W.G;function at(h){return(h.r*25+h.x+12)*4}H.forEach(function(h){f[at(h)]=1});if(lastPath)lastPath.forEach(function(i){f[at(H[i])+2]=2});if(reach)for(var j in reach)f[at(H[j])+2]=1;P.forEach(function(p){if(p.at>=0&&!p.o.a&&!p.o.dr&&!(p.at===sel))f[at(H[p.at])+1]=p.o.c+1});return[f,25,17]},
 look:function(){return{}},mate:function(){}};
A={chess:chess,checkers:checkers,chinese:chinese}[G3];

/* ------------------------------------------------ keeping up with the game */
var held=0;
function live(){return G3==='chess'?!!S:G3==='checkers'?!!B:!!W.G}
function sync(){if(!on||!live())return;S3.calm=r2();S3.turn(A.view()?Math.PI:0,first);A.sync();first=false;marks()}
function marks(){if(on&&live()){var f=A.flags();S3.flags(f[0],f[1],f[2])}}
function place(){if(!on)return;var b=el(G3==='chess'?'board':'sqs');if(b&&G3!=='chinese')b.style.setProperty('--lay',S3.lay(800))}
function view(){var t=el('table'),a=t.clientHeight/Math.max(1,t.clientWidth),k=Math.max(0,Math.min(1,(a-.55)/.65)),tall=a>.9,top=ST.view==='top';S3.view({el:top?1.47:(G3==='chinese'?1.02:G3==='chess'?.87:.93)+k*(G3==='chinese'?.14:G3==='chess'?.32:.30),d:G3==='chess'?24:G3==='checkers'?24*(R?R.n/8:1):36,ins:[G3==='chess'?38:28,tall?8:12,tall?34:12,tall?8:12]})}
var asks=0;function init(){if(on||ST.g3===false||!live())return;var t=el('table');if(!t||!t.clientWidth)return;if(!S3.start(t,G3)){/* refused a surface? ask again */S3.retry();if(window.WebGL2RenderingContext&&++asks<8)setTimeout(init,700*asks);return}S3.onfail=off;S3.onsize=place;S3.onland=function(o){knock(o.tr?.45:1,o.c&&G3==='chess'?-.8:0);marks()};S3.onhop=function(){knock(.75)};S3.onmove=place;on=true;D.body.classList.add('b3d');if(W.__sfx&&W.__sfx.flick){var f=W.__sfx.flick;W.__sfx.flick=function(){if(!on)f.apply(this,arguments)}}if(G3!=='chinese')S3.board(A.n());view();S3.look(A.look());S3.size();first=true;sync()}
function off(){on=false;D.body.classList.remove('b3d');P=[];if(live())redraw()}
function redraw(){if(G3==='chinese'){sizeC();draw()}else render()}
function wrap(n,f){var o=W[n];if(typeof o==='function')W[n]=function(){var r=o.apply(this,arguments);try{f()}catch(e){W.__b3Err=String(e&&e.stack||e);S3.on&&off()}return r}}
wrap(G3==='chinese'?'draw':'render',function(){if(!on)init();else{if(G3==='checkers'){S3.board(R.n);view()}S3.look(A.look());sync();place()}});
if(G3!=='chinese')wrap('finish',function(){if(on)A.mate()});
wrap('startGame',function(){if(ST.g3===false&&on){S3.hide&&S3.hide();on=false;D.body.classList.remove('b3d');S3.show(false)}else if(ST.g3!==false&&!on&&S3.on){on=true;D.body.classList.add('b3d');S3.show(true);first=true}else if(!on)init();if(on){view();S3.look(A.look());S3.size();sync()}else if(live())redraw()});
addEventListener('resize',function(){if(on){view();S3.size();sync()}});
var hb=el('bHint');if(hb)hb.addEventListener('click',function(){if(!on)return;marks();clearTimeout(hintT);hintT=setTimeout(marks,2700)});

/* ------------------------------------------------ taps and dragging.  A tap goes to the piece or the square it is closest to, whichever makes sense */
var tb=el('table'),dn=null;
function pt(e){var r=tb.getBoundingClientRect();return[e.clientX-r.left-tb.clientLeft,e.clientY-r.top-tb.clientTop]}
function gap(p,xy,z0,z1){var a=S3.toW(xy[0],xy[1]),b=S3.project(a[0],a[1],z0),c=S3.project(a[0],a[1],z1),u=S3.project(a[0]+.5,a[1],z0),s=Math.abs(u[0]-b[0])*2||1,ex=c[0]-b[0],ey=c[1]-b[1],l=ex*ex+ey*ey,t=l?Math.max(0,Math.min(1,((p[0]-b[0])*ex+(p[1]-b[1])*ey)/l)):0;return Math.hypot(p[0]-b[0]-ex*t,p[1]-b[1]-ey*t)/s}
function xyOf(i){return A===checkers?checkers.xy([Math.floor(i/R.n),i%R.n]):A.xy(i)}
function held3(i){return P.find(function(p){return p.at===i})}
function tall(p){return A===chess?{P:.62,N:.82,B:.95,R:.72,Q:1.15,K:1.3}[p.o.t]:A===checkers?.12:.05}
function aim(p){var h=S3.pick(p[0],p[1]),i=A.cell(h.x,h.y),o=h.o&&P.find(function(q){return q.o===h.o}),s=A.sel(),T=s>=0?A.targets():{},best=-1,bd=A===chinese?.62:.60,k,d,q;
 for(k in T){q=held3(+k);d=gap(p,xyOf(+k),A===chinese?0:0,q?tall(q):0);if(+k===i)d-=.12;if(d<bd){bd=d;best=+k}}
 if(o&&o.at>=0&&A.mine(o.at)){d=gap(p,xyOf(o.at),A===chinese?REST:0,(A===chinese?REST:0)+tall(o));if(best>=0&&bd<=d)return best;
  /* a tall piece that cannot move gives way to the one half hidden behind it */
  if(!A.can(o.at)){var c=-1,cd=.40;P.forEach(function(q){if(q===o||q.at<0||!A.mine(q.at))return;var g=gap(p,xyOf(q.at),0,tall(q));if(g<cd&&A.can(q.at)){cd=g;c=q.at}});if(c>=0)return c}return o.at}
 if(best>=0)return best;if(i>=0&&A.mine(i))return i;return o&&o.at>=0?o.at:i}
function send(i){if(A===chinese){if(!chinese.ready())return;if(i>=0&&W.G.own[i]===W.G.turn){sel=i;reach=moves(i);draw();return}if(sel>=0&&reach&&reach[i]){doMv({f:sel,t:i,p:reach[i]});return}sel=-1;reach=null;draw();return}
 var e=i>=0?A.dom(i):null;if(e)e.dispatchEvent(new MouseEvent('click',{bubbles:true}));else if(A===chess&&sel>=0){sel=-1;render()}}
var skip=0;
tb.addEventListener('click',function(e){if(!on||!e.isTrusted||e.target.closest&&e.target.closest('button,a,input'))return;e.stopImmediatePropagation();e.preventDefault();if(performance.now()<skip)return;if(menuOpen||modalOpen||over)return;send(aim(pt(e)))},true);
tb.addEventListener('pointerdown',function(e){if(!on||!e.isPrimary||e.button||menuOpen||modalOpen||!A.ready())return;var i=aim(pt(e));dn=A.mine(i)?{i:i,x:e.clientX,y:e.clientY,id:e.pointerId}:null});
addEventListener('pointermove',function(e){if(!on)return;if(dn&&e.pointerId===dn.id){if(!dn.p&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)>(e.pointerType==='touch'?12:6)){if(A.sel()!==dn.i)send(dn.i);if(A.sel()!==dn.i){dn=null;return}dn.p=held3(dn.i);if(!dn.p||dn.p.o.a){dn=null;return}try{tb.setPointerCapture(dn.id)}catch(x){}}
  if(dn.p){var p=pt(e),z=A===chinese?.6:.34,d=S3.ray(p[0],p[1]),E=S3._().E,q=S3.pick(p[0],p[1],z),w=S3.toW(q.x,q.y),m=(A===chinese?7.6:A.n()/2+.4);dn.p.o.dr=[Math.max(-m,Math.min(m,w[0])),Math.max(-m,Math.min(m,w[1]))];dn.p.o.lift=z;S3.stir();e.preventDefault()}return}
 if(e.pointerType==='mouse'&&!menuOpen){var r=tb.getBoundingClientRect(),c='';if(e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom&&live()&&A.ready()){var i=aim(pt(e));if(A.mine(i)||A.targets()[i])c='pointer'}if(tb.style.cursor!==c)tb.style.cursor=c}});
function up(e){if(!dn||e.pointerId!==dn.id)return;var a=dn;dn=null;if(!a.p)return;skip=performance.now()+60;var o=a.p.o,T=A.targets(),q=S3.toLoc(o.dr[0],o.dr[1]),i=A.cell(q[0],q[1]),b=.75,k;if(!T[i]){i=-1;for(k in T){var z=xyOf(+k),d=Math.hypot(z[0]-q[0],z[1]-q[1]);if(d<b){b=d;i=+k}}}
 if(e.type==='pointerup'&&i>=0&&T[i]&&A.sel()===a.i){o.x=q[0];o.y=q[1];send(i);if(o.dr){o.dr=null;home(a.p)}}else{o.dr=null;home(a.p)}}
function home(p){if(p.o.a||p.at<0)return;p.o.lift=0;S3.go(p.o,[xyOf(p.at)],{d:.22,h:.05,end:function(){sync()}})}
addEventListener('pointerup',up);addEventListener('pointercancel',up);
W.__b3={get on(){return on},get P(){return P},aim:aim,send:send,A:A,sync:sync,marks:marks,init:init};
})();
