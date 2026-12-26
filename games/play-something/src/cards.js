/* Solitaire, card and casino-card games: the illustrated house deck, real tables, and cards that glide. Needs deck.js. */
(function(){
var A=window.__deckart;if(window.__pscards||!A||!document.body)return;
var W=window,D=document,H=D.documentElement,cur=W.__cur||'',$=function(i){return D.getElementById(i)};
var SOL='klondike freecell golf spider yukon thieves scorpion bakers canfield eightoff castle calc simon'.split(' '),SM='acesup gin oldmaid gofish war'.split(' '),
 KT='hearts sevens cheat crazy8 colorrush thirty1 beggar slapjack snap memory hilo accordion pyramid tripeaks clock vpoker deuces baccarat tcpoker caribbean letitride casinowar reddog'.split(' '),PK='holdem omaha draw stud slots blackjack'.split(' ');
var fam=SOL.indexOf(cur)>=0?'sol':SM.indexOf(cur)>=0?'sm':KT.indexOf(cur)>=0?'kit':PK.indexOf(cur)>=0?'pk':'';if(!fam)return;
W.__pscards=1;H.classList.add('ps-cards','pc-'+fam,'ps-g-'+cur,'gx-cl','gx-bd');
var st=D.createElement('style');st.id='pscardcss';st.textContent=__CARDCSS__;D.body.appendChild(st);
try{var sl=W.parent!==W&&W.parent.document.getElementById('psslab');if(sl&&!$('psslab')){var s2=D.createElement('style');s2.id='psslab';s2.textContent=sl.textContent;D.head.appendChild(s2)}}catch(e){}
var dyn=D.createElement('style');D.body.appendChild(dyn);var sheet=dyn.sheet;
function LG(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function LSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function calm(){try{return matchMedia('(prefers-reduced-motion:reduce)').matches||!!(JSON.parse(localStorage.getItem('deck.x')||'{}')||{}).rm}catch(e){return false}}
function wide(){return innerWidth>=560}
function low(){return innerHeight<500&&innerWidth>innerHeight}
function lowC(){H.classList.toggle('pc-low',low())}lowC();addEventListener('resize',lowC);
/* ---- pictures, made once each and kept as style rules (the 3D table asks for the same pictures as textures) ---- */
var A3=W.__deck3,T3=W.__t3,S4='SHDC',made={},SRC={},uri=function(s){return 'data:image/svg+xml,'+encodeURIComponent(s).replace(/%20/g,' ').replace(/%3D/g,'=').replace(/%3A/g,':').replace(/%2F/g,'/').replace(/%22/g,"'")};
function casino(){return !!A3&&A3.ready()&&LG('deck.face','casino')!=='art'}
function svgOf(k){var m=/^([SHDC])(\d+)(full|classic|hand|big)([01])$/.exec(k);return m?(casino()?A3:A).face(m[1],+m[2],m[3],+m[4]):SRC[k]||''}
function rule(key,svg){if(svg)SRC[key]=svg;if(made[key])return;made[key]=1;if(T3&&T3.on)return;try{sheet.insertRule('html.ps-cards.gx-cl.gxm [data-f="'+key+'"][data-f]{background:#fffaf0 url("'+uri(svg||svgOf(key))+'") center/100% 100% no-repeat!important}',sheet.cssRules.length)}catch(e){}}
function faces(){if(W.__ring)W.__ring();else if(W.__redrawCards)W.__redrawCards()}
function rerule(){made={};while(sheet.cssRules.length)sheet.deleteRule(0);[].forEach.call(D.querySelectorAll('[data-f]'),function(e){rule(e.getAttribute('data-f'))});backs()}
var bigN=LG('deck.bignum','0')==='1';
/* ---- the player's deck and table from "More decks and backgrounds": same drawings, same 3D table, that deck's colours ---- */
function deckId(){return W.__deck&&W.__deck.t||'classic'}
function deckOf(){var t=deckId(),L=W.__deckTH||[],i;for(i=0;i<L.length;i++)if(L[i][0]===t)return L[i][2]||null;return null}
function tableOf(){var b=W.__deck&&W.__deck.bg,L=W.__deckBG||[],i;if(!b||b==='default')return null;for(i=0;i<L.length;i++)if(L[i][0]===b)return L[i];return null}
function skin(){var t=deckOf();A3&&A3.skin&&A3.skin(t);A.skin&&A.skin(t)}
skin();
function fkey(s,r,kind){if(bigN&&kind!=='hand')kind='big';var f=D.body.classList.contains('four')?1:0,k=S4[s]+r+kind+f;rule(k);return k}
/* six engraved casino backs, then the six illustrated ones */
var BACKS=(A3?A3.backs.map(function(b){return [b[0],b[1]]}):[]).concat(A.backs);
function backKey(){if(A3&&A3.skin&&deckOf()&&LG('deck.backfor','classic')!==deckId())return'own';return LG('deck.back',A3?'red':'fans')}
function backSvg(b){return A3&&A3.ready()&&b==='own'?A3.back(b):A3&&A3.ready()&&A3.backs.some(function(x){return x[0]===b})?A3.back(b):A.back(b)}
function backs(){if(cur==='colorrush'&&A.rushBack)H.style.setProperty('--ps-back','url("'+uri(A.rushBack())+'")');else H.style.setProperty('--ps-back','url("'+uri(backSvg(backKey()))+'")')}
backs();
/* ---- the table: cloth colour is the player's choice, otherwise each room keeps its own ---- */
var CLOTH={jade:['#2f8573','#1f5f53','#12392f'],green:['#2c8452','#1b6139','#0d3a22'],ruby:['#8d2f3b','#66202b','#360f16'],night:['#335089','#213661','#111d38'],plum:['#6d3f78','#4c2856','#2a1431'],slate:['#5b616b','#3e434c','#20242a'],amber:['#b0762c','#85551b','#4b2e0d']},
 HOUSE=(/^(sol)$/.test(fam)||cur==='acesup'||/^(accordion|pyramid|tripeaks|clock)$/.test(cur))?'jade':cur==='blackjack'?'green':(fam==='pk'||/^(vpoker|deuces|baccarat|tcpoker|caribbean|letitride|casinowar|reddog)$/.test(cur))?'ruby':'green';
/* cloth colours: the player's own choice, else a table from the backgrounds sheet, else the casino "Table look", else the house cloth */
var LOOK=null;function shade(h,t){return hexmix(h,'#000000',t)}
function clothOf(){var k=LG('deck.cloth','house'),b;if(CLOTH[k])return CLOTH[k];b=tableOf();if(b)return[b[2],hexmix(b[2],b[3],.5),b[3]];return LOOK||CLOTH[HOUSE]}
function cloth(){var c=clothOf();H.style.setProperty('--c1',c[0]);H.style.setProperty('--c2',c[1]);H.style.setProperty('--c3',c[2])}
cloth();
if(fam==='pk'){var room=function(){var g=$('game');if(!g)return;var v=g.style.getPropertyValue('background')||g.style.getPropertyValue('background-image')||'',own=!v||/gx-noise|29,\s*122,\s*74|#1d7a4a/i.test(v);if(v.indexOf('ps-room')>=0)return;var q=own?[]:(v.match(/#[0-9a-f]{6}\b|rgba?\([^)]*\)/ig)||[]).map(function(x){if(x.charAt(0)==='#')return x;var p=x.match(/[\d.]+/g);return p&&(p[3]==null||+p[3]>.6)?'#'+p.slice(0,3).map(function(n){return('0'+Math.min(255,Math.round(+n)).toString(16)).slice(-2)}).join(''):null}).filter(Boolean);LOOK=q.length?[q[0],q.length>2?q[1]:hexmix(q[0],q[q.length-1],.5),q[q.length-1]]:null;g.style.setProperty('background','var(--ps-room)','important');cloth();if(T3&&T3.on)T3.restyle()};
 room();var gm=$('game');if(gm)new MutationObserver(room).observe(gm,{attributes:true,attributeFilter:['style']})}
/* ---- put the art on cards that other code creates ---- */
var RV={A:1,J:11,Q:12,K:13},SV={'♠':0,'♥':1,'♦':2,'♣':3};
function num(t){t=(t||'').trim();return RV[t]||+t||0}
function kindFor(w,e){
 if(fam==='sol')return w>=74?'full':'big';
 if(cur==='war')return w>=70?'classic':'big';if(cur==='acesup')return w>=74?'full':'big';
 if(fam==='sm')return 'hand';
 if(e.parentNode&&e.parentNode.classList&&e.parentNode.classList.contains('stack'))return 'hand';
 return w>=70?'classic':w>=52?'hand':'big'}
function dress(e){var f,s,r;
 if(e.classList.contains('card')){f=e.querySelector('.face');if(!f||e.classList.contains('joker'))return;var m=/\bs([0-3])\b/.exec(f.className),b=f.querySelector('b');if(!m||!b)return;s=+m[1];r=num(b.textContent)}
 else{f=e;if(e.classList.contains('dn')||e.classList.contains('jk')){e.removeAttribute('data-f');return}var q=e.querySelector('.rk'),u=e.querySelector('.su');if(!q||!u)return;r=num(q.textContent);s=SV[u.textContent.trim().charAt(0)]}
 if(!r||s==null)return;var w=e.offsetWidth||60,k=fkey(s,r,kindFor(w,e));if(f.getAttribute('data-f')!==k)f.setAttribute('data-f',k)}
function dressAll(){[].forEach.call(D.querySelectorAll('#table .card,#game .pc,#felt .pc'),dress)}
function turn(e,dl){if(calm()||T3&&T3.on)return;var f=e.querySelector('.face');if(!f||!f.animate)return;f.animate([{transform:'perspective(9em) rotateY(92deg) scale(1.04)',filter:'brightness(.7)'},{transform:'perspective(9em) rotateY(0) scale(1.04)',filter:'none',offset:.75},{transform:'none'}],{duration:260,delay:dl||0,fill:'backwards',easing:'ease-out'})}
if(fam!=='kit'){
 var root=$('table')||$('felt')||$('game');
 if(fam==='pk')root=$('game')||root;
 if(root){new MutationObserver(function(L){L.forEach(function(m){
   if(m.type==='attributes'){var t=m.target;if(t.classList.contains('card')&&/\bdown\b/.test(m.oldValue||'')&&!t.classList.contains('down')){dress(t);turn(t,parseFloat(t.style.transitionDelay)||0)}return}
   [].forEach.call(m.addedNodes,function(n){if(n.nodeType!==1)return;if(n.classList.contains('card')||n.classList.contains('pc'))dress(n);else if(n.querySelectorAll)[].forEach.call(n.querySelectorAll('.card,.pc'),dress)})})}).observe(root,{childList:true,subtree:true,attributes:fam==='sol'||fam==='sm',attributeFilter:fam==='sol'||fam==='sm'?['class']:undefined,attributeOldValue:fam==='sol'||fam==='sm'?true:undefined});
  dressAll();addEventListener('resize',function(){clearTimeout(dressAll.t);dressAll.t=setTimeout(dressAll,180)});setTimeout(dressAll,500)}}
/* ---- cards & table chooser ---- */
(function(){var pop=null;
 function draw(){var b0=backKey(),c0=LG('deck.cloth','house'),names={house:'House',jade:'Jade',green:'Green',ruby:'Ruby',night:'Night',plum:'Plum',slate:'Slate',amber:'Amber'};
  pop.innerHTML='<div class="pcp" role="dialog" aria-label="Cards and table"><div class="pch"><b>Cards and table</b><button type="button" data-x="1" aria-label="Close">✕</button></div>'+(A3?'<h4>Card faces</h4><div class="pcs">'+[['casino','Casino'],['art','Illustrated']].map(function(x){var on=LG('deck.face','casino')===x[0];return '<button type="button" data-s="'+x[0]+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+x[1]+'</button>'}).join('')+'</div>':'')+'<h4>Card back</h4><div class="pcb">'+(deckOf()&&A3&&A3.ready()?[['own','This deck’s own']]:[]).concat(BACKS).map(function(b){return '<button type="button" data-b="'+b[0]+'" class="'+(b[0]===b0?'on':'')+'" aria-label="'+b[1]+'" aria-pressed="'+(b[0]===b0)+'"><i style="background-image:url(&quot;'+uri(backSvg(b[0]))+'&quot;)"></i>'+b[1]+'</button>'}).join('')+'</div><h4>Table cloth</h4><div class="pcc">'+Object.keys(names).map(function(k){var c=CLOTH[k]||(k==='house'&&LG('deck.cloth','house')==='house'?clothOf():CLOTH[HOUSE]);return '<button type="button" data-t="'+k+'" class="'+(k===c0?'on':'')+'" aria-pressed="'+(k===c0)+'"><i style="background:radial-gradient(circle at 40% 30%,'+c[0]+','+c[1]+' 60%,'+c[2]+')"></i>'+names[k]+'</button>'}).join('')+'</div><label class="pcn"><input type="checkbox"'+(bigN?' checked':'')+'> Extra large numbers</label>'+(T3?'<label class="pcn"><input type="checkbox" data-k="t3"'+(LG('deck.t3','on')!=='off'?' checked':'')+'> 3D table</label>':'')+(W.__pstap?'<label class="pcn"><input type="checkbox" data-k="tap"'+(W.__pstap.on()?' checked':'')+'> Tap to move (off: click and drag)</label>':'')+($('deckbtn')?'<button type="button" class="pcm" data-m="1">More decks and backgrounds</button>':'')+'</div>'}
 function open(){if(pop){shut();return}pop=D.createElement('div');pop.id='pscpop';D.body.appendChild(pop);draw();
  pop.addEventListener('click',function(e){e.stopPropagation();var t=e.target.closest('button');if(e.target===pop||t&&t.dataset.x){shut();return}if(!t)return;
   if(t.dataset.b){LSet('deck.back',t.dataset.b);LSet('deck.backfor',deckId());backs();draw();T3&&T3.on&&T3.restyle()}else if(t.dataset.s){LSet('deck.face',t.dataset.s);if(T3&&T3.on)T3.fresh();else rerule();draw();faces()}else if(t.dataset.t){LSet('deck.cloth',t.dataset.t);cloth();draw();T3&&T3.on&&T3.restyle()}else if(t.dataset.m){shut();$('deckbtn').click()}});
  pop.addEventListener('change',function(e){if(e.target.dataset.k==='tap'){W.__pstap.put(e.target.checked);return}if(e.target.dataset.k==='t3'){LSet('deck.t3',e.target.checked?'on':'off');if(e.target.checked)go3();else if(T3.on)T3.stop('choice');return}bigN=e.target.checked;LSet('deck.bignum',bigN?'1':'0');if(fam==='kit')redraw();else dressAll()});
  var f=pop.querySelector('button.on');f&&f.focus()}
 function shut(){if(pop){pop.remove();pop=null;var b=$('pscardb');b&&b.focus()}}
 D.addEventListener('keydown',function(e){if(e.key==='Escape'&&pop){e.stopPropagation();shut()}},true);
 function btn(){var nav=D.querySelector('#homebar .nav');if(!nav||$('pscardb'))return;var b=D.createElement('button');b.type='button';b.id='pscardb';b.title='Cards and table';b.setAttribute('aria-label','Cards and table style');b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="9" y="4" width="11" height="15.4" rx="2" transform="rotate(9 14 12)"/><path d="M7.6 5.6L4.4 6.4A1.8 1.8 0 0 0 3.1 8.6L6 19.4A1.8 1.8 0 0 0 8.2 20.7L9.4 20.4"/><path d="M14.6 8.6L17 12L13.9 15L11.7 11.4Z" fill="currentColor" stroke="none"/></svg>';b.addEventListener('click',function(e){e.stopPropagation();open()});nav.insertBefore(b,nav.querySelector('#msv')||nav.querySelector('#toolsb')||null)}
 btn();var k=0,iv=setInterval(function(){btn();if(++k>20)clearInterval(iv)},400)})();
/* ---- the 3D table ---- */
var RAIL={sol:['#5a3a22',1],sm:['#5a3a22',1],kit:['#3a2116',0],pk:['#2b1712',0]},CASINO=/^(vpoker|deuces|baccarat|tcpoker|caribbean|letitride|casinowar|reddog)$/;
function hexmix(a,b,t){function q(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}var x=q(a),y=q(b);return '#'+x.map(function(v,i){return ('0'+Math.round(v+(y[i]-v)*t).toString(16)).slice(-2)}).join('')}
function rootEl(){return fam==='pk'?$('felt'):$('table')}
function bjWords(){if(cur!=='blackjack')return null;var m=-1;try{m=W.eval('ST.mode')}catch(e){}return [m===2?'BLACKJACK PAYS 6 TO 5':m===3?'BLACKJACK PAYS 1 TO 1':'BLACKJACK PAYS 3 TO 2',m===6?'Dealer must hit soft 17':'Dealer must stand on all 17s']}
/* what is printed on the cloth: suits worked into the speed cloth, a betting line, the blackjack arcs */
function cloth3(q,t){var p=A3&&A3.ready()&&A3.path,x=t.x,y=t.y,w=t.w,h=t.h,i,j;
 if((fam==='pk'||CASINO.test(cur))&&p){var P=S4.split('').map(function(s){return new Path2D(A3.path(s))}),st=34;q.save();q.fillStyle='rgba(0,0,0,.085)';for(j=0;j*st<h;j++)for(i=0;i*st<w;i++){q.save();q.translate(x+i*st+(j%2?st/2:0)+8,y+j*st+14);q.scale(.0125,.0125);q.fill(P[(i+j*3)%4]);q.restore()}q.restore()}
 if(fam==='pk'&&cur!=='slots'&&cur!=='blackjack'){var r=Math.max(20,t.rad-10),m=w<700?7:Math.min(w,h)*.045+8;[[m,2,.42],[m+6,1,.26]].forEach(function(z){q.strokeStyle='rgba(255,226,158,'+z[2]+')';q.lineWidth=z[1];q.beginPath();if(q.roundRect)q.roundRect(x+z[0],y+z[0],w-2*z[0],h-2*z[0],r);else q.rect(x+z[0],y+z[0],w-2*z[0],h-2*z[0]);q.stroke()})}
 if(cur==='blackjack'){var ws=bjWords(),R=Math.max(w*1.5,h*1.7),cx=x+w/2,fs=Math.max(14,Math.min(30,w*.0215)),line=function(tx,yy,f,al){var rad=R,cy=yy-R,sp=f*.12,W0=0,k;q.save();q.font='700 '+f+'px "PS Domine",Georgia,serif';q.fillStyle='rgba(255,226,158,'+al+')';q.textAlign='center';q.textBaseline='middle';for(k=0;k<tx.length;k++)W0+=q.measureText(tx[k]).width+sp;var a=W0/2/rad;for(k=0;k<tx.length;k++){var cw=q.measureText(tx[k]).width+sp;a-=cw/2/rad;q.save();q.translate(cx+Math.sin(-a)*rad,cy+Math.cos(a)*rad);q.rotate(a);q.fillText(tx[k],0,0);q.restore();a-=cw/2/rad}q.restore();return W0},arc=function(yy,al,lw,cut){var sp=Math.min(.6,w*.44/R);q.strokeStyle='rgba(255,226,158,'+al+')';q.lineWidth=lw;[[Math.PI/2-sp,Math.PI/2-(cut||0)],[Math.PI/2+(cut||0),Math.PI/2+sp]].forEach(function(z){q.beginPath();q.arc(cx,yy-R,R,z[0],z[1]);q.stroke()})};
  var y1=y+h*.428,y2=y+h*.560,W1=line(ws[0],y1,fs,.80);if(h>640&&w>700)line(ws[1],y2,fs*.60,.50);arc(y1,.42,1.6,(W1/2+22)/R);arc(y1+6,.24,.9,(W1/2+22)/R);arc(y1-6,.24,.9,(W1/2+22)/R)}}
function okTheme(){return true}
/* another deck or table was picked: print it and carry on, whatever the game is doing */
var DK0=deckId()+'|'+(W.__deck&&W.__deck.bg);
function redeck(){var k=deckId()+'|'+(W.__deck&&W.__deck.bg);if(k===DK0)return;if(k.split('|')[1]!==DK0.split('|')[1])LSet('deck.cloth','house');DK0=k;H.classList.add('gx-cl','gx-bd');skin();cloth();rerule();if(T3&&T3.on){T3.fresh();T3.restyle()}faces()}
(function(){var s=$('decksty');if(s)new MutationObserver(redeck).observe(s,{childList:true,characterData:true,subtree:true});D.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#decksheet'))setTimeout(redeck,30)});setInterval(redeck,1500)})();
function go3(){H.classList.remove('t3w');if(!T3||T3.on||LG('deck.t3','on')==='off'||!okTheme())return;
 var k=T3.start({fam:fam,cur:cur,root:rootEl,table:rootEl,host:function(){return $('game')||D.body},svg:svgOf,back:function(){return cur==='colorrush'&&A.rushBack?A.rushBack():backSvg(backKey())},path:function(s){return A3&&A3.ready()?A3.path(s):''},words:bjWords,pattern:cloth3,
  look:function(){var c=clothOf(),r=RAIL[fam];return {cloth:hexmix(c[1],c[0],.42),rail:CASINO.test(cur)?'#2b1712':r[0],wood:!!r[1]&&!CASINO.test(cur),seed:(cur.length*7+cur.charCodeAt(0))%19/19}},
  shoe:function(){var r=rootEl().getBoundingClientRect();return {x:r.left+r.width*.80,y:r.top-30}},noDeal:function(){try{return W.eval('typeof ST!=="undefined"&&ST.dealfx==="off"')}catch(e){return false}},
  off:function(why){if(why!=='theme')rerule();else backs()}});
 if(k){while(sheet.cssRules.length)sheet.deleteRule(0)}else{rerule();/* refused a surface? ask again */if(W.WebGL2RenderingContext&&(go3.n=(go3.n||0)+1)<8)setTimeout(go3,700*go3.n)}faces()}
if(T3){if(LG('deck.t3','on')!=='off'&&okTheme()){H.classList.add('t3w');setTimeout(function(){H.classList.remove('t3w')},3500)}
 (A3?A3.load:function(f){f()})(function(){if(LG('deck.t3','on')==='off'||!okTheme()){H.classList.remove('t3w');rerule();faces();return}go3()});
 new MutationObserver(function(){if(T3.on&&!okTheme())T3.stop('theme');else if(!T3.on&&T3.why==='theme'&&okTheme()){T3.why='';go3()}}).observe(H,{attributes:true,attributeFilter:['class']})}
else if(A3)A3.load(function(){rerule()});
/* ---- solitaire: the winning cards tumble off the piles ---- */
var IM={};function img(s,r,k){var q=s+'_'+r;if(!IM[q]){IM[q]=new Image();IM[q].src=uri(svgOf(S4[s]+r+(k||'classic')+'0'))}return IM[q]}
function cascade(){if(calm()||$('pscas'))return false;if(T3&&T3.on){var fr=[].slice.call(D.querySelectorAll('#table .slot.f')).map(function(e){return e.getBoundingClientRect()}).filter(function(r){return r.width}),ks=[];for(var a=13;a>0;a--)for(var b=0;b<4;b++)ks.push(fkey(b,a,'classic'));if(!fr.length)for(b=0;b<4;b++)fr.push({left:innerWidth*(.2+.18*b),top:130,width:90,height:126});
 var v=D.createElement('div');v.id='pscas';if(T3.win(fr,ks,function(){W.__cascading=0;v.remove()})){W.__cascading=1;W.__casT=Date.now();D.body.appendChild(v);v.addEventListener('click',function(){T3.endWin()});return true}}
 var c=D.createElement('canvas'),g,d=Math.min(2,W.devicePixelRatio||1);c.id='pscas';c.width=innerWidth*d;c.height=innerHeight*d;D.body.appendChild(c);g=c.getContext('2d');g.scale(d,d);g.imageSmoothingQuality='high';
 var fs=[].slice.call(D.querySelectorAll('#table .slot.f')).map(function(e){return e.getBoundingClientRect()}).filter(function(r){return r.width});if(!fs.length){for(var i=0;i<4;i++)fs.push({left:innerWidth*(.2+.18*i),top:90,width:Math.min(100,innerWidth*.2)})}
 var w=Math.max(46,Math.min(110,fs[0].width)),h=w*1.4,P=[],n=0,t0=performance.now(),last=t0,G=2300,every=innerWidth>760?95:120;
 for(var r=13;r>0;r--)for(var s=0;s<4;s++)img(s,r);
 W.__cascading=1;W.__casT=Date.now();
 (function f(now){now=performance.now();var dt=Math.min(.03,(now-last)/1000);last=now;
  while(n<52&&now-t0>n*every){var q=fs[n%fs.length],dir=Math.random()<.5?-1:1;P.push({m:img(n%4,13-(n>>2)),x:q.left,y:q.top,vx:dir*(110+Math.random()*330),vy:-Math.random()*420});n++}
  var sub=2;for(var k=0;k<sub;k++)P=P.filter(function(p){var e=dt/sub;p.vy+=G*e;p.x+=p.vx*e;p.y+=p.vy*e;if(p.y+h>innerHeight){p.y=innerHeight-h;p.vy*=-.8}if(p.m.complete){g.save();g.beginPath();if(g.roundRect)g.roundRect(p.x,p.y,w,h,w*.075);else g.rect(p.x,p.y,w,h);g.clip();try{g.drawImage(p.m,p.x,p.y,w,h)}catch(x){}g.restore();g.lineWidth=.8;g.strokeStyle='rgba(30,18,10,.45)';g.beginPath();if(g.roundRect)g.roundRect(p.x,p.y,w,h,w*.075);else g.rect(p.x,p.y,w,h);g.stroke()}return p.x>-w&&p.x<innerWidth+w});
  if((P.length||n<52)&&c.isConnected&&now-t0<14000)requestAnimationFrame(f);else{c.style.opacity=0;W.__cascading=0;setTimeout(function(){c.remove()},700)}})();
 c.addEventListener('click',function(){c.remove()});return true}
W.__cascade=cascade;
if(fam==='sol'){D.addEventListener('pointerdown',function(){var c=$('pscas');if(c&&!($('modal')&&$('modal').classList.contains('on'))){T3&&T3.on&&T3.endWin();c.remove()}},true);
 var hookW=function(){var o=W.__fxw;if(typeof o!=='function'||o.__cas)return;var f=function(fx,a){var c=!a||a==='random'||a==='bounce';return o.call(this,c&&cascade()?{win:function(){}}:fx,a)};f.__cas=1;W.__fxw=f};hookW();setInterval(hookW,900);
 var mo=$('modal'),cat=0;if(mo)new MutationObserver(function(){if(mo.classList.contains('on')&&/you win|you won|solved|complete!|cleared/i.test((mo.querySelector('h2')||mo).textContent)&&Date.now()-cat>15000){cat=Date.now();if(!W.__casT||Date.now()-W.__casT>15000)cascade()}}).observe(mo,{attributes:true,attributeFilter:['class']});
 var tb0=$('table');if(tb0)new MutationObserver(function(L){var f=L.some(function(m){return m.type==='childList'&&m.removedNodes.length>20});if(f){var c=$('pscas');if(c){T3&&T3.on&&T3.endWin();c.remove()}}}).observe(tb0,{childList:true})}
/* ---- poker: people sit round the table ---- */
if(fam==='pk'){var FACE={Luna:'S12',Mia:'H12',Ava:'D12',Ivy:'C12',Leo:'H13',Kai:'D11',Jax:'H11',Rex:'C13',Max:'S11',Zoe:'C12',Sam:'S13',Eli:'H13',Finn:'C11',Nia:'D12',Gus:'D13'},pool=['S12','H11','D13','C12','H13','D11','S11','C13','D12','H12','S13','C11'],pics={};
 var CAST=['ava','max','luna','rex','zoe','kai','ivy','jax','mia','leo'];var por=function(nm){if(casino()){var q=nm.toLowerCase(),j=0;if(CAST.indexOf(q)<0){for(var z=0;z<q.length;z++)j=j*31+q.charCodeAt(z)|0;q=CAST[Math.abs(j)%10]}return 'real/p-'+q+'.webp'}if(pics[nm])return pics[nm];var k=FACE[nm];if(!k){var h=0;for(var i=0;i<nm.length;i++)h=h*31+nm.charCodeAt(i)|0;k=pool[Math.abs(h)%12]}return pics[nm]=uri(A.portrait(k.charAt(0),+k.slice(1)))};
 var ring=function(){var s=$('seats');if(!s)return;var q=s.children,n=q.length,big=innerWidth>=900&&innerHeight>=600;H.classList.toggle('pc-ring',big);H.classList.toggle('pc-full',big&&n>5);
  [].forEach.call(q,function(e,i){var nm=e.querySelector('.nm span');if(nm&&!e.querySelector('.por')){var p=D.createElement('i');p.className='por';p.className='por'+(casino()?' real':'');p.style.backgroundImage='url("'+por(nm.textContent.trim())+'")'+(casino()?',radial-gradient(circle at 42% 30%,#8a6244,#3b2418 62%,#1d110b)':'');e.insertBefore(p,e.firstChild)}
   if(!big){e.style.left=e.style.top='';return}var a=(n<2?90:n===2?145-i*110:196-i*212/(n-1))*Math.PI/180,cs=Math.cos(a),x=50+(cs<0?-1:1)*Math.pow(Math.abs(cs),.72)*(n>6?42.5:41.5),y=(n>5?50:52)-Math.sin(a)*(n>5?37:39);e.style.left=x.toFixed(1)+'%';e.style.top=y.toFixed(1)+'%'})};
 W.__ring=function(){[].forEach.call(D.querySelectorAll('#seats .por'),function(e){e.remove()});ring()};var se=$('seats');if(se){new MutationObserver(ring).observe(se,{childList:true});addEventListener('resize',ring);ring()}}
/* small tables: War's piles sit beside the duel */
W.__px=function(){try{var w=tdim().W;return Math.max(8,Math.round(w/2-cw*2.7))}catch(e){return 8}};
if(fam==='sm'&&typeof W.layout==='function'){var rl=function(){try{if(G&&!($('menu')&&$('menu').classList.contains('on')))layout()}catch(e){}};addEventListener('resize',rl)}
if(fam!=='kit')return;

/* =====================================================================
   Kit games: every table laid out for the space it really has
   ===================================================================== */
if(typeof W.K_set!=='function'||typeof W.render!=='function')return;
W.__cfit=1;
var set0=W.K_set;
function T(){var t=$('table'),c=getComputedStyle(t);return{w:t.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),h:(t.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom))*F}}
function mid(e){var r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:e.offsetWidth,b:e.classList.contains('back')}}
var F=1,html=null,want=0;
W.K_set=function(h){html=h;if(!want)place(1)};
function place(k){var t=$('table'),old={},srcs={},q=calm();
 if(!q)[].forEach.call(t.querySelectorAll('[data-k]'),function(e){old[e.getAttribute('data-k')]=mid(e)});
 for(var i=0;i<5;i++){set0(html);if(k||!own)break;var need=0,c=t.children,j,cs=getComputedStyle(t),av=t.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);for(j=0;j<c.length;j++)if(getComputedStyle(c[j]).position!=='absolute')need+=c[j].offsetHeight+(wide()?8:4);
  if(need<=av+1||F<.45)break;F*=Math.max(.8,Math.min(.97,1-(need-av)/av*1.25));occ={};own()}
 if(q)return;
 [].forEach.call(t.querySelectorAll('[data-k]'),function(e){if(!e.animate)return;var k=e.getAttribute('data-k'),o=old[k],n=mid(e),flip=false,dl=0;
  if(!o){var f=e.getAttribute('data-from');if(!f)return;if(!(f in srcs)){var s=null;try{s=t.querySelector(f)}catch(x){}srcs[f]=s?mid(s):null}o=srcs[f];if(!o)return;o={x:o.x,y:o.y,w:Math.min(o.w,n.w*1.1),b:1};dl=(+e.getAttribute('data-dl')||0)*90;flip=!n.b&&e.hasAttribute('data-turn')}
  else flip=o.b&&!n.b;
  var dx=o.x-n.x,dy=o.y-n.y,s=o.w/(n.w||1);
  if(T3&&T3.on)flip=false;
  if(flip)e.animate([{transform:'translate('+dx+'px,'+dy+'px) perspective(500px) rotateY(90deg) scale('+s+')'},{transform:'translate('+dx*.25+'px,'+dy*.25+'px) perspective(500px) rotateY(0deg) scale('+(1+(s-1)*.25)*1.05+')',offset:.6},{transform:'none'}],{duration:380,delay:dl,fill:'backwards',easing:'cubic-bezier(.25,.7,.3,1)'});
  else if(Math.abs(dx)+Math.abs(dy)>3||Math.abs(s-1)>.05)e.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+s+')'},{transform:'none'}],{duration:300,delay:dl,fill:'backwards',easing:'cubic-bezier(.22,.8,.25,1)'})})}
/* one card */
var occ={};
function key(c){var k=c.s+'-'+c.r,n=occ[k]=(occ[k]||0)+1;return n>1?k+'-'+n:k}
function C(c,w,o){o=o||{};var has=!!c&&!o.back&&!o.empty,k=o.kind||(w>=70?'classic':w>=50?'hand':'big'),nm=has?RK[c.r]+SU[c.s]:'';
 return '<div class="cd'+(has&&(c.s===1||c.s===2)?' red':'')+(o.back?' back':'')+(o.empty?' empty':'')+(o.cls?' '+o.cls:'')+'"'+(c&&!o.nk?' data-k="'+key(c)+'"':'')+(has?' data-f="'+fkey(c.s,c.r,k)+'"':'')+(o.from?' data-from="'+o.from+'"':'')+(o.dl?' data-dl="'+o.dl+'"':'')+(o.turn?' data-turn=""':'')+(o.d?' '+o.d:'')+' style="--w:'+Math.round(w*10)/10+'px;'+(o.st||'')+'">'+(has?'<b>'+RK[c.r]+'</b><i>'+SU[c.s]+'</i>':'')+'</div>'}
/* older drawing code still calls this one (previews and small details) */
W.cardH=function(c,o){o=o||{};var m=/--w:([\d.]+)px/.exec(o.st||''),w=m?+m[1]:60;return C(o.back?0:c,w,{back:o.back,empty:/empty/.test(o.cls||''),cls:(o.sel?'sel ':'')+(o.dim?'dim ':'')+(o.cls||'').replace('empty',''),d:o.d,st:(o.st||'').replace(/--w:[\d.]+px;?/,''),nk:1})};
function pack(n,w,o){o=o||{};if(!n)return C(0,w,{empty:1,d:o.d,cls:o.cls});var L=Math.max(1,Math.min(8,Math.ceil(n/6))),s=[];for(var i=1;i<=L;i++)s.push('0 '+i*1.5+'px 0 '+(i%2?'#c9bb9d':'#fff8ea'));s.push('0 '+(L*1.5+3)+'px 6px rgba(0,0,0,.45)');return C(0,w,{back:1,d:(o.d||'')+' data-n="'+n+'"',cls:'pack '+(o.cls||''),st:'box-shadow:'+s.join(',')+'!important;margin-bottom:'+L*1.5+'px'})}
function msg(){return '<div id="kmsg">'+S.msg+'</div>'}
function lab(t,c){return '<div class="plab'+(c?' '+c:'')+'">'+t+'</div>'}
/* an opponent: a robot, a name, and the cards it holds */
var bots={};
function bot(i){return casino()?'real/p-'+['robo','pixel','turbo','bolt'][(i-1)%4]+'.webp':bots[i]||(bots[i]=uri(A.bot(i)))}
function seat(i,o){o=o||{};var n=o.n==null?S.h[i].length:o.n,m=Math.min(n,o.max||7),f='',w=o.w||(wide()?46:26),q;for(q=0;q<m;q++)f+=o.cards?C(o.cards[q],w,{back:!o.show,from:o.from,kind:w<50?'big':0}):C(0,w,{back:1,st:'rotate:'+((q-(m-1)/2)*5).toFixed(1)+'deg;translate:0 '+Math.abs(q-(m-1)/2).toFixed(1)+'px;'+(q?'margin-left:'+(-w*.62).toFixed(1)+'px':'')});
 return '<div class="pseat'+(o.act?' act':'')+(o.off?' off':'')+'" data-seat="'+i+'"><img src="'+bot(i)+'" alt=""><div class="pst"><b>'+(o.name||NM[i])+'</b><span>'+(o.sub!=null?o.sub:n+' cards')+'</span></div><div class="pbk'+(o.cards?' row':'')+'">'+f+'</div></div>'}
/* on a wide screen the others sit down both sides, which leaves the middle of the table free */
function seats(h,top){if(!wide())return '<div class="pseats">'+h+'</div>';var p=h.split('<div class="pseat').slice(1).map(function(x){return '<div class="pseat'+x}),n=p.length;
 if(top)return '<div class="pside l">'+p[0]+'</div><div class="pside r">'+p[2]+'</div><div class="pseats">'+p[1]+'</div>';
 var l=n<3?1:2;return '<div class="pside l">'+p.slice(0,l).join('')+'</div>'+(n>1?'<div class="pside r">'+p.slice(l).join('')+'</div>':'')}
/* the player's hand, held in a fan; long hands take two rows on a narrow screen */
function hand(cs,HH,fn,o){o=o||{};var t=T(),wmax=Math.min(t.w-(wide()?40:22),o.wide||980),n=cs.length,rows=1,w=Math.min(o.max||124,HH/1.62),st;
 function step(k){return k<2?0:Math.min(w*(o.gap||.7),(wmax-w)/(k-1))}
 if(!wide()&&n>1&&step(n)<31&&n>7){rows=2;w=Math.min(w,HH/2.45)}
 if(!wide())w=Math.min(w,Math.max(58,wmax/5));
 if(low()){w=Math.min(74,t.w/7);rows=1}var per=Math.ceil(n/rows),out='',drop=0;
 for(var r=0;r<rows;r++){var part=cs.slice(r*per,(r+1)*per);st=step(part.length);out+='<div class="pfan"'+(r?' style="margin-top:'+(-w*.62).toFixed(1)+'px"':'')+'>'+part.map(function(c,k){var i=r*per+k,q=k-(part.length-1)/2,arc=rows>1||o.flat?0:Math.min(2.4,26/Math.max(6,part.length)),x=fn(c,i)||{};drop=Math.max(drop,q*q*arc*st*.0088+Math.abs(Math.sin(q*arc*.01745))*w*.5);x.st='rotate:'+(q*arc).toFixed(2)+'deg;translate:0 '+(q*q*arc*st*.0088).toFixed(1)+'px;'+(k?'margin-left:'+(st-w).toFixed(1)+'px;':'')+(x.st||'');x.kind='hand';return o.make?o.make(c,w,x):C(c,w,x)}).join('')+'</div>'}
 return '<div class="phand" style="'+(low()?'padding-top:8px;height:'+Math.round(w*.92)+'px':'padding-bottom:'+Math.round(drop+5)+'px')+'">'+out+'</div>'}
function you(t,act){return '<div class="pyou'+(act?' act':'')+'">'+t+'</div>'}
function hearts(n){n=Math.max(0,n);return '<span class="plives" aria-label="'+n+' lives">'+new Array(n+1).join('<i></i>')+'</span>'}
function chip(v,o){o=o||{};return '<span class="pchip v'+v+(o.on?' on':'')+'"'+(o.d?' '+o.d+' role="button" tabindex="0"':'')+'>'+(o.t||v)+'</span>'}
function spot(t,sub,on,d,bet){return '<div class="pspot'+(on?' on':'')+'"'+(d?' '+d+' role="button" tabindex="0"':'')+'><b>'+t+'</b><small>'+sub+'</small>'+(bet?'<em>'+chip(bet)+'</em>':'')+'</div>'}
var lastT=-1,nowT=-1;function turnFrom(){if(S.turn!==nowT){lastT=nowT;nowT=S.turn}return lastT>0?'[data-seat=\''+lastT+'\']':'.pfan'}
function pileTop(list,w,from){return '<div class="ppile" style="--w:'+w+'px">'+list.map(function(c,i){var last=i===list.length-1;return C(c,w,{from:last?from:null,turn:last,st:'rotate:'+[-7,5,-2][(c.r*3+c.s)%3]+'deg;',cls:last?'':'under'})}).join('')+'</div>'}
var R={},own=null;
R.hearts=function(){var t=T(),h=msg(),ph=!wide(),hh=ph?t.h*.33:t.h*.32,sh=ph?70:88,ch=t.h-34-sh-hh-(ph?44:54),w=low()?50:Math.max(46,Math.min(112,ch/2.35,t.w/4.6)),i;
 h+=seats([1,2,3].map(function(i){return seat(i,{act:S.turn===i,sub:S.sc[i]+(S.sc[i]===1?' point':' points'),max:low()?0:ph?5:7,w:!ph&&i===2?32:0})}).join(''),1);
 h+='<div class="ptrick" style="width:'+w*3.5+'px;height:'+w*2.3+'px">'+S.tr.map(function(q){var P={0:[1.25,.86,-2],1:[.3,.44,-9],2:[1.25,.02,3],3:[2.2,.44,8]}[q.p];return C(q.c,w,{from:q.p?'[data-seat=\''+q.p+'\']':'.pfan',turn:1,st:'position:absolute;left:'+P[0]*w+'px;top:'+P[1]*w+'px;rotate:'+P[2]+'deg;z-index:'+(S.tr.indexOf(q)+1)})}).join('')+'</div>';
 var lg=S.turn===0&&!S.busy?legal(0):[],me=S.turn===0&&!S.busy;
 h+=you(S.sc[0]+(S.sc[0]===1?' point':' points'),S.turn===0)+hand(S.h[0],hh,function(c,i){var ok=lg.indexOf(c)>=0;return{d:'data-a="p" data-i="'+i+'"',cls:me?(ok?'can':'dim'):''}});
 K_set(h);K_hud([['You',S.sc[0]],['Others',S.sc.slice(1).join(' / ')],['Trick',S.n+1]]);K_ctl([])};
R.sevens=function(){var t=T(),ph=!wide(),hh=ph?t.h*.33:t.h*.29,bh=t.h-34-hh-(ph?104:46),w=Math.min((t.w-(ph?8:430))/13.9,bh/5.75,86),h=msg(),s,r;
 h+=seats([1,2,3,4].filter(function(i){return i<S.n}).map(function(i){return seat(i,{act:S.turn===i,max:ph?5:7})}).join(''));
 h+='<div class="psev">';for(s=0;s<4;s++){h+='<div>';for(r=1;r<=13;r++){var on=S.lo[s]&&r>=S.lo[s]&&r<=S.hi[s];h+=on?C({r:r,s:s},w,{from:turnFrom(),turn:1,kind:w>=74?'classic':'big'}):'<div class="cd empty'+(r===7?' key':'')+'" style="--w:'+w+'px"><u class="'+(s===1||s===2?'r':'')+'">'+(w>34?RK[r]:'')+SU[s]+'</u></div>'}h+='</div>'}h+='</div>';
 var lg=S.turn===0?can(0):[];
 h+=you(S.turn===0?(lg.length?'Play a raised card':'Nothing fits, so pass'):'Your hand',S.turn===0)+hand(S.h[0],hh,function(c,i){var ok=lg.indexOf(c)>=0;return{d:'data-a="p" data-i="'+i+'"',cls:S.turn===0?(ok?'can':'dim'):''}});
 K_set(h);K_hud([['Cards',S.h[0].length],['Others',S.h.slice(1).map(function(x){return x.length}).join(' / ')],['Turn',NM[S.turn]]]);K_ctl([['pass','⏭','Pass',!(S.turn===0&&!S.busy&&!lg.length),1]])};
R.cheat=function(){var t=T(),ph=!wide(),hh=ph?t.h*.36:t.h*.34,w=Math.max(low()?44:54,Math.min(low()?56:110,(t.h-hh-(ph?190:104))/1.7)),h=msg(),n=S.pile.length,p='',i;
 h+=seats([1,2,3,4].filter(function(i){return i<S.n}).map(function(i){return seat(i,{act:S.turn===i,max:ph?5:8})}).join(''));
 for(i=0;i<Math.min(9,n);i++)p+=C(0,w,{back:1,st:'position:absolute;left:'+(w*.45+((i*37)%19-9)*w*.028)+'px;top:'+(w*.12+((i*53)%17-8)*w*.02)+'px;rotate:'+((i*47)%60-30)+'deg'});
 h+='<div class="prow"><div class="pmess" data-src style="width:'+w*1.9+'px;height:'+w*1.7+'px">'+(p||C(0,w,{empty:1,st:'position:absolute;left:'+w*.45+'px;top:'+w*.14+'px'}))+'</div><div class="pinfo"><small>Everyone must play</small><b class="prank">'+({1:'Aces',11:'Jacks',12:'Queens',13:'Kings'}[S.rank]||RK[S.rank]+'s')+'</b><span>'+(S.last?NM[S.last.p]+' claimed '+S.last.n+' × '+RK[S.last.r]:n?n+' cards in the pile':'The pile is empty')+'</span></div></div>';
 h+=you(S.turn===0?'Pick up to four cards, then play them':'Your hand',S.turn===0)+hand(S.h[0],hh,function(c,i){return{d:'data-a="p" data-i="'+i+'"',cls:S.sel.indexOf(i)>=0?'sel':S.turn===0&&c.r===S.rank?'can':'',from:'.pmess'}});
 K_set(h);K_hud([['Cards',S.h[0].length],['Pile',n],['Need',RK[S.rank]]]);K_ctl([['play','🃏','Play '+S.sel.length,!(S.turn===0&&S.sel.length>0&&!S.busy),1]])};
R.crazy8=function(){var t=T(),ph=!wide(),hh=ph?t.h*.33:t.h*.33,w=Math.max(low()?44:56,Math.min(low()?64:ph?122:150,(t.h-hh-(ph?200:128))/1.45)),h=msg(),red=S.su===1||S.su===2,me=S.turn===0;
 h+=seats([1,2,3,4].filter(function(i){return i<S.n}).map(function(i){return seat(i,{act:S.turn===i,max:ph?5:8})}).join(''));
 h+='<div class="prow"><div class="pcol">'+pack(S.dr.length,w,{d:'data-a="draw" data-stock',cls:me?'tap':''})+'<span class="chip">'+S.dr.length+' left</span></div><div class="pcol">'+pileTop((S.di||[tp()]).slice(-3),w,turnFrom())+'<span class="chip">Suit <em class="psu'+(red?' r':'')+'">'+SU[S.su]+'</em></span></div></div>';
 h+=you(me?'Match the suit or the number':'Your hand',me)+hand(S.h[0],hh,function(c,i){var k=ok(c);return{d:'data-a="p" data-i="'+i+'"',cls:me?(k?'can':'dim'):'',from:'[data-stock]',turn:1}});
 K_set(h);K_hud([['Cards',S.h[0].length],['Others',S.h.slice(1).map(function(x){return x.length}).join(' / ')],['Turn',NM[S.turn]]]);K_ctl([['draw','🂠','Draw',!me,1],['pass','⏭','Pass',!(me&&!S.dr.length&&!S.h[0].some(ok))]])};
/* Color Rush */
var ulab=function(c){return sym(c)};
function U(c,w,o){o=o||{};var col=c.col&&'RYGB'.indexOf(c.col)>=0?c.col:'W',l=String(ulab(c)).replace(/<[^>]*>/g,'').trim(),k='u'+col+l,kk;if(!made[k])rule(k,A.rush(col,l));kk='u-'+col+c.k+c.v;var n=occ[kk]=(occ[kk]||0)+1;
 return '<div class="cd uc'+(o.cls?' '+o.cls:'')+'" data-k="'+kk+'-'+n+'" data-f="'+k+'"'+(o.from?' data-from="'+o.from+'"':'')+(o.turn?' data-turn=""':'')+(o.d?' '+o.d:'')+' style="--w:'+w+'px;'+(o.st||'')+'"><b>'+l+'</b></div>'}
R.colorrush=function(){if(!made.ub){made.ub=1;backs()}
 var t=T(),ph=!wide(),hh=ph?t.h*.33:t.h*.33,w=Math.max(low()?44:56,Math.min(low()?64:ph?122:150,(t.h-hh-(ph?200:128))/1.45)),h=msg(),me=S.turn===0,q={R:'#e4563f',Y:'#f0bb3a',G:'#3bab64',B:'#3f82e2'};
 h=h.replace(/UNO/g,'Last card');
 h+=seats([1,2,3,4].filter(function(i){return i<S.n}).map(function(i){return seat(i,{act:S.turn===i,max:ph?5:8,sub:S.h[i].length===1?'Last card!':null})}).join(''));
 h+='<div class="prow" style="--glow:'+(q[S.col]||'#fff')+'"><div class="pcol">'+pack(S.dr.length,w,{d:'data-a="draw" data-stock',cls:me&&!S.drew?'tap':''})+'<span class="chip">'+S.dr.length+' left</span></div><div class="pcol pglow">'+U({col:S.col,k:tp().k,v:tp().v},w,{from:turnFrom(),turn:1})+'<span class="chip"><i class="pdot"></i>'+CN[S.col]+', going '+(S.dir>0?'right':'left')+'</span></div></div>';
 h+=you(me?(S.h[0].length===1?'Your last card!':'Match the color or the number'):'Your hand',me)+hand(S.h[0],hh,function(c,i){var k=ok(c);return{d:'data-a="p" data-i="'+i+'"',cls:me?(k?'can':'dim'):'',from:'[data-stock]',turn:1}},{make:U});
 K_set(h);K_hud([['Cards',S.h[0].length],['Others',S.h.slice(1).map(function(x){return x.length}).join(' / ')],['Turn',NM[S.turn]]]);K_ctl([['draw','🂠','Draw',!me||S.drew,1],['pass','⏭','Pass',!(me&&S.drew)]])};
R.thirty1=function(){var t=T(),ph=!wide(),hh=ph?t.h*.3:t.h*.34,w=Math.max(low()?44:56,Math.min(low()?64:ph?118:150,(t.h-hh-(ph?230:128))/1.45)),h=msg(),me=S.turn===0,i;
 h+=seats([1,2,3,4].filter(function(i){return i<S.n}).map(function(i){return seat(i,{act:S.turn===i,off:!alive(i),cards:S.h[i],show:S.rev,w:ph?32:46,from:'[data-stock]',sub:hearts(S.lives[i])+(S.knock===i?' Knocked':'')+(S.rev&&S.h[i].length?' '+sc(S.h[i]):'')})}).join(''));
 h+='<div class="prow"><div class="pcol">'+pack(S.dk.length,w,{d:'data-a="deck" data-stock',cls:me&&S.phase==='draw'?'tap':''})+'<span class="chip">'+S.dk.length+' left</span></div><div class="pcol" '+(S.di.length?'data-a="disc"':'')+'>'+(S.di.length?pileTop(S.di.slice(-3),w,turnFrom()):C(0,w,{empty:1}))+'<span class="chip">Discards</span></div></div>';
 h+=you((S.h[0].length?'You have '+sc(S.h[0]):'You are out')+(S.knock===0?', knocked':'')+hearts(S.lives[0]),me)+hand(S.h[0],hh,function(c,i){return{d:'data-a="d" data-i="'+i+'"',cls:me&&S.phase==='disc'?'can':'',from:'[data-stock]',turn:1}},{gap:.86,max:130});
 K_set(h);K_hud([['Score',S.h[0].length?sc(S.h[0]):0],['Lives',S.lives[0]],['Turn',NM[S.turn]]]);K_ctl([['knock','🔔','Knock',!(me&&S.phase==='draw'&&S.knock<0&&!S.rev),1]])};
/* two players, one pile */
function duel(o){var t=T(),ph=!wide(),bt=o.btn?(ph?92:104):0;if(low())bt=0;var w=Math.max(low()?50:60,Math.min(170,(t.h-bt-(low()?92:110))/1.75,(t.w-30)/(ph?3.5:4.4))),sw=w*(ph?.8:.82);
 var pile=o.cards.length?o.cards.map(function(c,i){var l=i===o.cards.length-1;return C(c,w,{from:l?o.from:null,turn:l,cls:l?'':'under',st:'rotate:'+(l?((c.r+c.s)%5-2):[-9,8,-4][(c.r*3+c.s)%3])+'deg'})}).join(''):C(0,w,{empty:1});
 return '<div class="pduel"><div class="pcol pk1"><img class="pav" src="'+bot(1)+'" alt=""><b>Robo</b>'+pack(o.them,sw,{cls:o.act===1?'act':''})+'<span class="chip">'+o.them+'</span></div><div class="pcol"><div class="ppile" style="--w:'+w+'px">'+pile+'</div><span class="chip">'+(o.n?o.n+' in the pile':'Pile')+'</span>'+(o.note||'')+'</div><div class="pcol pk0"><span class="pav me">You</span><b>Your pack</b>'+pack(o.me,sw,{cls:o.act===0?'act':''})+'<span class="chip">'+o.me+'</span></div></div>'+(o.btn||'')}
var pl0=0,frm='.pk0 .pack';
function pileFrom(me,them){var f=frm;if(W.__dm!=null){if(them<W.__dm[1])f='.pk1 .pack';else if(me<W.__dm[0])f='.pk0 .pack'}W.__dm=[me,them];return frm=f}
R.beggar=function(){var f=pileFrom(S.h[0].length,S.h[1].length);K_set(msg()+duel({cards:S.pile.slice(-3),n:S.pile.length,them:S.h[1].length,me:S.h[0].length,act:S.turn,from:f,note:S.owe?'<span class="chip powe">'+(S.turn===0?'You owe ':'Robo owes ')+S.owe+'</span>':''}));
 K_hud([['You',S.h[0].length],['Pile',S.pile.length],['Robo',S.h[1].length]]);K_ctl([['play','🃏','Play',ST.auto==='auto'||S.busy,1]])};
R.slapjack=function(){var f=pileFrom(S.me.length,S.cp.length);K_set(msg()+duel({cards:S.pile.slice(-3),n:S.pile.length,them:S.cp.length,me:S.me.length,from:f,btn:'<div class="prow"><button class="pslam" data-a="slap">Slap!</button></div>'}));K_hud([['You',S.me.length],['Pile',S.pile.length],['Robo',S.cp.length]]);K_ctl([])};
R.snap=function(){var f=pileFrom(S.me.length,S.cp.length);K_set(msg()+duel({cards:S.pile.slice(-3),n:S.pile.length,them:S.cp.length,me:S.me.length,from:f,btn:'<div class="prow"><button class="pslam" data-a="snap">Snap!</button></div>'}));K_hud([['You',S.me.length],['Pile',S.pile.length],['Robo',S.cp.length]]);K_ctl([])};
R.memory=function(){var n=S.c.length,t=T(),b=0,co=4,q;for(q=3;q<=12;q++){if(n%q&&q*Math.ceil(n/q)-n>q/2)continue;var rw=Math.ceil(n/q),w=Math.min(150,(t.w-16-(q-1)*9)/q,(t.h-52-(rw-1)*9)/rw/1.4);if(w>b+.5){b=w;co=q}}
 var h=msg()+'<div class="pmem" style="grid-template-columns:repeat('+co+',auto)">';
 S.c.forEach(function(c,i){var open=S.up.indexOf(i)>=0||S.done[i];h+='<div class="cd'+(open?' pic':' back tap')+(S.done[i]?' got':'')+'" data-k="m'+i+'" data-a="f" data-i="'+i+'" style="--w:'+b.toFixed(1)+'px;font-size:'+(b*.58).toFixed(1)+'px">'+(open?'<span>'+c.e+'</span>':'')+'</div>'});
 K_set(h+'</div>');K_hud(ST.mode==='cpu'?[['You',S.sc[0]],['Robo',S.sc[1]],['Turn',S.turn?'Robo':'You']]:[['Moves',S.moves],['Pairs',Object.keys(S.done).length/2+'/'+ST.pairs],['Best',K.stats.best||'-']]);K_ctl([])};
R.hilo=function(){var t=T(),ph=!wide(),w=Math.max(low()?58:90,Math.min(220,(t.h-(low()?140:210))/1.45,t.w*(ph?.35:.4))),pv=S.prev.slice(-3),h=msg();
 h+='<div class="prow phl"><div class="ptrail">'+pv.map(function(c,i){return C(c,w*.62,{kind:'classic',cls:'under',st:'rotate:'+(i-3)*4+'deg;'+(i?'margin-left:'+(-w*.34)+'px':'')})}).join('')+'</div>'+C(S.cur,w,{from:'[data-stock]',turn:1})+'<div class="pcol pdk">'+pack(S.dk.length,w*.62,{d:'data-stock'})+'<span class="chip">'+S.dk.length+' left</span></div></div>';
 h+='<div class="prow"><span class="chip big">Streak '+S.st+'</span>'+hearts(S.lives)+'</div><div class="prow phlb"><button class="pgo up" data-a="hi"><svg viewBox="0 0 24 24"><path d="M12 4L21 15H3Z"/></svg>Higher</button><button class="pgo dn" data-a="lo"><svg viewBox="0 0 24 24"><path d="M12 20L3 9H21Z"/></svg>Lower</button></div>';
 K_set(h);K_hud([['Streak',S.st],['Best',S.best],['Cards',S.dk.length]]);K_ctl([])};
R.accordion=function(){var tg=S.sel>=0?targets(S.sel):[],t=T(),n=Math.max(S.p.length,1),w=112,g=5,h=msg();for(;w>30;w-=1){var per=Math.floor((t.w-8+g)/(w+g));if(Math.ceil(n/per)*(w*1.4+g)<=t.h-46)break}
 h+='<div class="pacc" style="gap:'+g+'px">';S.p.forEach(function(a,i){var c=topc(i),hl=tg.indexOf(i)>=0;h+='<div class="pap">'+C(c,w,{kind:w>=74?'full':'big',d:'data-a="p" data-i="'+i+'"',cls:(i===S.sel?'sel':'')+(hl?' hint':'')+(ST.hint&&S.sel<0&&targets(i).length?' ok':'')})+(a.length>1?'<span class="pn">'+a.length+'</span>':'')+'</div>'});
 K_set(h+'</div>');K_hud([['Piles',S.p.length],['Moves',S.hist.length],['Left',S.p.length-1]]);K_ctl([['undo','↩️','Undo',!S.hist.length]])};
R.pyramid=function(){var t=T(),w=Math.min((t.w-10)/7.55,(t.h-60)/(1.4+6*.7),124),h=msg(),dy=Math.min(w*1.02,(t.h-60-w*1.4)/6),bw=w*7.4;
 h+='<div class="pabs" style="width:'+bw+'px;height:'+(w*1.4+6*dy)+'px">';
 S.py.forEach(function(row,r){row.forEach(function(c,i){if(!c)return;var x=(r*-.5+i+3)*w*1.06+w*.02,y=r*dy,f=free(r,i),sl=S.sel&&S.sel.r===r&&S.sel.i===i;h+=C(c,w,{kind:w>=74?'full':'big',d:'data-a="c" data-r="'+r+'" data-i="'+i+'"',cls:(f?'':'shade ')+(sl?'sel':''),st:'position:absolute;left:'+x.toFixed(1)+'px;top:'+y.toFixed(1)+'px;'})})});
 h+='<div class="pcol" style="position:absolute;left:0;top:0">'+pack(S.st.length,w,{d:'data-a="stock" data-stock',cls:'tap'})+'<span class="chip">'+(S.st.length?S.st.length+' left':S.rec?'Go again':'Empty')+'</span></div>';
 h+='<div class="pcol" style="position:absolute;right:0;top:0">'+(S.w.length?C(S.w[S.w.length-1],w,{kind:w>=74?'full':'big',d:'data-a="w"',from:'[data-stock]',turn:1,cls:S.sel&&S.sel.w?'sel':''}):C(0,w,{empty:1}))+'<span class="chip">Waste</span></div></div>';
 K_set(h);K_hud([['Left',S.py.reduce(function(a,r){return a+r.filter(Boolean).length},0)],['Stock',S.st.length],['Recycles',S.rec]]);K_ctl([])};
R.tripeaks=function(){var t=T(),w=Math.min((t.w-6)/10.1,(t.h-100)/(1.4+3*.77+1.6),118),Hh=w*1.4,dy=Hh*.55,h=msg(),pw=wide()?w*1.15:Math.max(w,72);
 h+='<div class="pabs" style="width:'+w*10+'px;height:'+(Hh+3*dy)+'px">';
 S.t.forEach(function(q,i){if(!q.on)return;var cv=covered(q),go=!cv&&adj(q.c.r,S.w[S.w.length-1].r);h+=C(q.c,w-2,{kind:w>=74?'full':'big',back:cv,d:'data-a="t" data-i="'+i+'"',cls:go?'hint':'',st:'position:absolute;left:'+(q.x*w+1).toFixed(1)+'px;top:'+(q.r*dy).toFixed(1)+'px;'})});
 h+='</div><div class="prow"><div class="pcol">'+pack(S.st.length,pw,{d:'data-a="stock" data-stock',cls:'tap'})+'<span class="chip">'+S.st.length+' left</span></div>'+'<div class="pcol">'+C(S.w[S.w.length-1],pw,{kind:pw>=70?'classic':'big',from:'[data-stock]',turn:1})+'<span class="chip">Streak '+S.streak+'</span></div></div>';
 K_set(h);K_hud([['Left',S.t.filter(function(t){return t.on}).length],['Stock',S.st.length],['Streak',S.streak]]);K_ctl([])};
R.clock=function(){var t=T(),bh=t.h-40,bw=Math.min(t.w-6,bh*1.5,900),w=Math.min(bh/7.3,bw/6.3,104),Rx=bw/2-w*.62,Ry=bh/2-w*.86,cx=bw/2,cy=bh/2,h=msg()+'<div class="pabs pclk" style="width:'+bw+'px;height:'+bh+'px"><i style="left:'+(cx-Rx)+'px;top:'+(cy-Ry)+'px;width:'+2*Rx+'px;height:'+2*Ry+'px"></i>';
 S.p.forEach(function(q,i){var a=i===0?0:i/12*2*Math.PI,x=i===0?cx:cx+Rx*Math.sin(a),y=i===0?cy:cy-Ry*Math.cos(a),top=q.up[q.up.length-1],on=S.cur===i;
  h+='<div class="pcp12'+(on?' on':'')+'" style="left:'+(x-w/2)+'px;top:'+(y-w*.72)+'px;width:'+w+'px" data-a="pile" data-i="'+i+'">'+(q.up.length&&!q.dn.length||q.up.length&&!on?C(top,w,{kind:w>=70?'classic':'big'}):q.dn.length?pack(q.dn.length*6,w,{cls:on?'hint':''}):C(0,w,{empty:1}))+'<span class="pn'+(q.dn.length?'':' z')+'">'+LB[i]+'</span></div>'});
 K_set(h+'</div>');K_hud([['Turned',S.turned],['Kings',S.kings+'/4'],['Left',52-S.turned]]);K_ctl([['flip','👆','Flip',S.over||ST.auto==='auto',1]])};
/* video poker machine */
function vp(name){var t=T(),ph=!wide(),w=Math.min(170,(t.w-(ph?26:90))/5.35,(t.h-(ph?330:240))/1.4),h=msg();w=low()?Math.min(96,(t.h-84)/1.4,(t.w-330)/5.35):Math.max(w,ph?58:80);
 h+='<div class="pmach"><div class="ppay">'+PT.map(function(p,i){return '<div class="'+(S.win===i?'on':'')+'"><span>'+p[0]+'</span><b>'+p[1]*ST.bet+'</b></div>'}).join('')+'</div><div class="pvp">';
 for(var i=0;i<5;i++){var c=S.h[i];h+='<div class="pcol">'+(c?C(c,w,{kind:w>=74?'classic':'big',from:'.pvp',turn:1,dl:i,d:'data-a="h" data-i="'+i+'"',cls:(S.hold[i]?'held ':'')+(name==='deuces'&&c.r===2?'wild':'')}):C(0,w,{back:1}))+'<span class="phold'+(c&&S.hold[i]&&S.ph===1?' on':'')+'">'+(c&&S.hold[i]&&S.ph===1?'Held':S.ph===1?'Tap to hold':'')+'</span></div>'}
 K_set(h+'</div></div>');K_hud([['Credits',S.cr],['Bet',ST.bet],['Peak',K.stats.best||S.peak||S.cr]]);K_ctl([[S.ph===0?'deal':'draw',S.ph===0?'🃏':'✋',S.ph===0?'Deal':'Draw',false,1]])}
R.vpoker=function(){vp('vpoker')};R.deuces=function(){vp('deuces')};
/* casino tables: empty places are printed on the cloth, so the table reads before the deal */
function row(cs,n,w,o){o=o||{};var h='<div class="pline" style="gap:'+(o.gap==null?8:o.gap)+'px">',i;for(i=0;i<Math.max(n,cs.length);i++){var c=cs[i];h+=c?C(c,w,{back:o.back&&o.back(i),from:'.pshoe',turn:1,dl:i+(o.dl||0),kind:w>=70?'classic':'hand',cls:o.cls?o.cls(c,i):'',st:o.st?o.st(i):''}):C(0,w,{empty:1,st:o.st?o.st(i):''})}return h+'</div>'}
function an(n){n=String(n).toLowerCase();return /^high/.test(n)?'only a high card':/^(pair|straight|flush|full|royal|mini)/.test(n)?'a '+n:n}
function shoe(){return '<div class="pshoe" aria-hidden="true">'+C(0,wide()?64:40,{back:1,cls:'pack',d:'data-n="52"'})+'</div>'}
R.baccarat=function(){var t=T(),ph=!wide(),w=ph?Math.min(66,(t.w-152)/3.8):Math.min(140,(t.h-(low()?128:250))/1.5,(t.w-120)/6.6),h=msg()+shoe();
 function side(cs,n,on){return '<div class="pbac'+(on?' on':'')+'"><b>'+n+'</b>'+row(cs,2,w,{gap:ph?5:8,st:function(i){return i===2?'rotate:90deg;margin:0 '+(w*.22)+'px 0 '+(w*.24)+'px':''}})+'<span class="ptot">'+(cs.length?tot(cs):'')+'</span></div>'}
 h+='<div class="pbacs">'+side(S.p,'Player',S.side==='P')+side(S.b,'Banker',S.side==='B')+'</div><div class="prow pspots">';
 [['P','Player','1 to 1'],['T','Tie','8 to 1'],['B','Banker','0.95 to 1']].forEach(function(x){h+=spot(x[1],x[2],S.side===x[0],'data-a="side" data-s="'+x[0]+'"',S.side===x[0]?S.chip:0)});
 h+='</div><div class="prow">'+[10,50,100,500].map(function(c){return chip(c,{on:S.chip===c,d:'data-a="chip" data-c="'+c+'"'})}).join('')+'</div>';
 K_set(h);K_hud([['Chips',S.bank],['Bet',S.chip],['Side',{P:'Player',B:'Banker',T:'Tie'}[S.side]]]);K_ctl([['deal','🃏','Deal',S.busy,1]])};
function versus(o){var t=T(),ph=!wide(),n=o.n,w=low()?Math.min(96,(t.h-118)/1.45,(t.w-60)/(2.3*n)):Math.max(48,Math.min(o.max||132,(t.w-(ph?20:140))/(n+.12*(n-1)),(t.h-(o.x||0)-150)/2.86)),h=msg()+shoe();
 return h+'<div class="pvs"><div class="pcol">'+lab(o.dl||'Dealer')+row(o.d,n,w,{gap:w*.1,back:o.hide})+'</div>'+(o.mid||'')+'<div class="pcol">'+lab(o.pl||'You','me')+row(o.p,n,w,{gap:w*.1,dl:n})+'</div></div>'+(o.end||'')}
R.tcpoker=function(){K_set(versus({n:3,max:150,x:70,d:S.d,p:S.p,hide:function(){return S.ph===1},pl:S.p.length&&S.ph>=1?'You have '+an(HN[ev(S.p)[0]]):'You',end:'<div class="prow pspots">'+spot('Ante','pays 1 to 1',1,'',ST.ante)+spot('Pair plus',S.pp?'side bet on':'tap to add',S.pp,S.ph===0?'data-a="pp"':'',S.pp?ST.ante:0)+'</div>'}));
 K_hud([['Chips',S.bank],['Ante',ST.ante],['Peak',K.stats.best||S.bank]]);K_ctl(S.ph===1?[['play','✅','Play '+ST.ante,false,1],['fold','🏳️','Fold']]:[['deal','🃏','Deal',S.ph===2,1]])};
R.caribbean=function(){K_set(versus({n:5,max:128,x:70,d:S.d,p:S.p,hide:function(i){return S.ph===1&&i>0},pl:S.p.length?'You have '+an(H5[ev5(S.p)[0]]):'You',end:'<div class="prow pspots">'+spot('Ante','pays 1 to 1',1,'',ST.ante)+spot('Raise','twice the ante',S.ph===2,'',S.ph===2?ST.ante*2:0)+'</div>'}));
 K_hud([['Chips',S.bank],['Ante',ST.ante],['Peak',K.stats.best||S.bank]]);K_ctl(S.ph===1?[['raise','⬆️','Raise '+ST.ante*2,false,1],['fold','🏳️','Fold']]:[['deal','🃏','Deal',S.busy,1]])};
R.letitride=function(){var t=T(),w=low()?Math.min(96,(t.h-118)/1.45):Math.max(54,Math.min(136,(t.h-250)/2.9,(t.w-40)/3.3)),h=msg()+shoe(),cs=[0,1].map(function(i){return S.ph>=1?S.c[i]:null}),q=S.ph>=3?2:S.ph>=2?1:0;
 h+='<div class="pvs"><div class="pcol">'+lab('Shared cards')+row(cs,2,w,{gap:w*.1,back:function(i){return i>=q}})+'</div><div class="pcol">'+lab(S.ph>=3?'You have '+an(H5[ev5(S.hand.concat(S.c))[0]]):'Your hand','me')+row(S.hand,3,w,{gap:w*.1,dl:2})+'</div></div><div class="prow pspots">'+[1,2,3].map(function(i){return spot(i===3?'Always in':'Bet '+i,i<=S.bets?'riding':'pulled back',i<=S.bets,'',i<=S.bets?ST.bet:0)}).join('')+'</div>';
 K_set(h);K_hud([['Chips',S.bank],['In play',S.bets*ST.bet],['Peak',K.stats.best||S.bank]]);K_ctl(S.ph===1||S.ph===2?[['ride','🏇','Let it ride',false,1],['pull','↩️','Pull back']]:[['deal','🃏','Deal',S.busy,1]])};
R.casinowar=function(){var t=T(),w=Math.max(low()?60:90,Math.min(210,(t.h-(low()?122:190))/1.45,(t.w-60)/2.5)),h=msg()+shoe();
 h+='<div class="prow pwar">'+[['Dealer',S.d,''],['You',S.p,'me']].map(function(x,i){return '<div class="pcol">'+lab(x[0],x[2])+(x[1]?C(x[1],w,{from:'.pshoe',turn:1,dl:i}):C(0,w,{empty:1}))+'</div>'}).join('<span class="pver">vs</span>')+'</div><div class="prow pspots">'+spot('Bet','high card wins',1,'',ST.bet)+'</div>';
 K_set(h);K_hud([['Chips',S.bank],['Bet',ST.bet],['Peak',K.stats.best||S.bank]]);K_ctl(S.ph===1?[['war','⚔️','War! +'+ST.bet,false,1],['sur','🏳️','Surrender']]:[['deal','🃏','Deal',S.busy,1]])};
R.reddog=function(){var t=T(),w=Math.max(low()?56:84,Math.min(180,(t.h-(low()?140:230))/1.45,(t.w-40)/3.4)),c=S.c,sp=c.length>1?Math.abs(c[0].r-c[1].r)-1:0,h=msg()+shoe();
 function one(i,dl){return c[i]?C(c[i],w,{from:'.pshoe',turn:1,dl:dl}):C(0,w,{empty:1})}
 h+='<div class="prow pwar">'+one(0,0)+'<div class="pcol pbet3">'+one(2,0)+'</div>'+one(1,1)+'</div><div class="prow"><span class="chip big">'+(S.ph===1?(c[0].r===c[1].r?'A pair: a third match wins':sp+(sp===1?' rank':' ranks')+' in between'):c.length?'Did it land in between?':'Will the third card land in between?')+'</span></div><div class="prow pspots">'+spot('Ante','wins if it lands between',1,'',ST.bet)+'</div>';
 K_set(h);K_hud([['Chips',S.bank],['Ante',ST.bet],['Peak',K.stats.best||S.bank]]);K_ctl(S.ph===1?[['raise','⬆️','Raise +'+ST.bet,false,1],['call','▶️','No raise']]:[['deal','🃏','Deal',S.busy,1]])};
var gidF=null;own=R[cur];var r0=W.render;
function draw(){if(!(S&&S.id===gidF)){gidF=S&&S.id;F=1}occ={};want=1;try{own();place()}catch(e){want=0;W.__cardErr=e;if(W.console)console.error(e);occ={};r0()}want=0}
W.render=draw;
function redraw(){try{if(K.started&&$('menu')&&!$('menu').classList.contains('on')&&S)draw()}catch(e){}}
W.__redrawCards=redraw;
addEventListener('resize',function(){clearTimeout(redraw.t);redraw.t=setTimeout(function(){F=1;redraw()},140)});
/* spots and chips work from the keyboard too */
$('table').addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=button]')){e.preventDefault();e.target.click()}});
})();
