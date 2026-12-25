/* Effects and comfort layer added to every game: particles, streaks, dice, wheels, desktop sizing, keyboard answers. */
(function(){
if(window.__psfx||!document.body)return;window.__psfx=1;
try{if(window.frameElement&&window.frameElement.id==='hfr')return}catch(e){}
var W=window,D=document,H=D.documentElement,cur=W.__cur||'',$=function(i){return D.getElementById(i)};
var st=D.createElement('style');st.id='psfxcss';st.textContent=__FXCSS__;D.body.appendChild(st);
var isA=false,isB=false;try{isA=typeof A!=='undefined'&&!!A&&!!A.sfx&&!!A.win}catch(e){}try{isB=typeof B!=='undefined'&&!!B&&!!B.legalDots}catch(e){}
var kit=typeof W.K_run==='function',casino=typeof W.B_pay==='function';
var quiz=kit&&/^[zxmw]/.test(cur)&&cur!=='war'&&cur!=='memory'&&cur!=='mancala'&&cur!=='morris'&&cur!=='mines'&&cur!=='maze'&&cur!=='m24'&&cur!=='mirror'&&cur!=='mexico'&&cur!=='mathsp'&&cur!=='water'&&cur!=='whack';
if(cur==='mathsp'||cur==='bigger'||cur==='stroop'||cur==='anagram'||cur==='qcount')quiz=true;
if(cur)H.classList.add('ps-g-'+cur);if(isA)H.classList.add('ps-arc');if(isB)H.classList.add('ps-bg');if(casino&&!isB)H.classList.add('ps-cg');if(quiz)H.classList.add('ps-quiz');
function opt(){try{return JSON.parse(localStorage.getItem('deck.x')||'{}')||{}}catch(e){return {}}}
function calm(){return matchMedia('(prefers-reduced-motion:reduce)').matches||!!opt().rm}
/* ---- particles ---- */
var cv=null,cx,PT=[],raf=0,lt=0,INK=['#ffd98a','#ff7a5c','#5fd3b4','#7fb2ff','#fff3da','#e58bd0'];
function stage(){if(!cv){cv=D.createElement('canvas');cv.id='psfx';cv.setAttribute('aria-hidden','true');D.body.appendChild(cv);cx=cv.getContext('2d')}var r=Math.min(2,W.devicePixelRatio||1);if(cv.width!==Math.round(innerWidth*r)||cv.height!==Math.round(innerHeight*r)){cv.width=Math.round(innerWidth*r);cv.height=Math.round(innerHeight*r)}cv.style.display='block';cx.setTransform(r,0,0,r,0,0)}
function add(p){if(PT.length<420)PT.push(p)}
function run(){if(!raf){lt=performance.now();raf=requestAnimationFrame(step)}}
function step(t){raf=0;var dt=Math.min(.04,Math.max(.001,(t-lt)/1000));lt=t;cx.clearRect(0,0,innerWidth,innerHeight);
 PT=PT.filter(function(p){p.l-=dt;if(p.l<=0||p.y>innerHeight+30)return false;p.vy+=(p.g||0)*dt;p.vx*=1-(p.d||0)*dt;p.vy*=1-(p.d||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=(p.s||0)*dt;
  cx.globalAlpha=Math.min(1,p.l*2.4);cx.fillStyle=p.c;
  if(p.k==='ring'){var q=1-p.l/p.m;cx.strokeStyle=p.c;cx.lineWidth=4*(1-q)+.5;cx.beginPath();cx.arc(p.x,p.y,8+q*p.r,0,6.3);cx.stroke()}
  else{cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);if(p.k==='pap'){cx.scale(1,Math.cos(p.a*2.3));cx.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2)}else if(p.k==='coin'){cx.scale(Math.abs(Math.cos(p.a*1.7))+.12,1);cx.beginPath();cx.arc(0,0,p.r,0,6.3);cx.fill();cx.fillStyle='rgba(90,50,0,.35)';cx.beginPath();cx.arc(0,0,p.r*.6,0,6.3);cx.fill()}else{cx.beginPath();for(var i=0;i<8;i++){var a=i*Math.PI/4,r=i%2?p.r*.42:p.r;cx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}cx.fill()}cx.restore()}
  return true});cx.globalAlpha=1;if(PT.length)raf=requestAnimationFrame(step);else{cx.clearRect(0,0,innerWidth,innerHeight);cv.style.display='none'}}
function burst(x,y,n,k){if(calm()||opt().conf===0)return;stage();for(var i=0;i<n;i++){var a=Math.random()*6.3,v=90+Math.random()*250;add({k:k||'star',x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,g:520,d:1.4,a:a,s:(Math.random()-.5)*9,r:3+Math.random()*4,l:.5+Math.random()*.45,c:k==='coin'?['#ffd35c','#f0b030','#ffe9a6'][i%3]:INK[i%6]})}add({k:'ring',x:x,y:y,vx:0,vy:0,a:0,r:52,l:.4,m:.4,c:'#ffe7b0'});run()}
function cannon(){if(calm()||opt().conf===0)return;stage();var w=innerWidth,h=innerHeight;[0,260,620].forEach(function(t,q){setTimeout(function(){stage();[[0,1],[w,-1]].forEach(function(s){for(var i=0;i<46;i++){var a=(-58+(Math.random()-.5)*44)*Math.PI/180,v=h*(1.05+Math.random()*.75);add({k:i%5?'pap':'star',x:s[0],y:h*.92,vx:Math.cos(a)*v*s[1]*.62,vy:Math.sin(a)*v,g:h*.95,d:.75,a:Math.random()*6,s:(Math.random()-.5)*12,r:4+Math.random()*5,l:2.2+Math.random()*1.4,c:INK[(i+q)%6]})}});run()},t)})}
/* ---- where did the player just act? ---- */
var px=0,py=0,pt=0,lastBtn=null;
D.addEventListener('pointerdown',function(e){px=e.clientX;py=e.clientY;pt=Date.now();lastBtn=e.target.closest&&e.target.closest('.wbtn[data-a]')},true);
function spot(){if(Date.now()-pt<1500)return [px,py];var t=$('table')||D.body,r=t.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.4]}
/* ---- streaks ---- */
var run0=0,cb=null,gl=null,ct=0;
function combo(n){if(n<3)return;if(!cb){cb=D.createElement('div');cb.id='pscombo';cb.setAttribute('aria-hidden','true');D.body.appendChild(cb);gl=D.createElement('div');gl.id='psglow';D.body.appendChild(gl)}
 cb.innerHTML='<b>'+n+'</b>in a row';cb.classList.toggle('hot',n>=8);cb.classList.remove('on');void cb.offsetWidth;cb.classList.add('on');clearTimeout(ct);ct=setTimeout(function(){cb.classList.remove('on');gl.style.opacity=0},1100);
 if(n%5===0&&!calm()){gl.style.setProperty('--c',n>=10?'#ff6a3d':'#ffb52e');gl.style.opacity=.6;burst(innerWidth/2,150,26)}}
function mark(c){var b=lastBtn;if(!b||!b.isConnected||Date.now()-pt>900)return;b.classList.add(c)}
var streaky=quiz||['react','aim','whack','schulte','oddc','typing','chimp','nummem'].indexOf(cur)>=0;
W.__fxev=function(n){
 if(n==='good'){var s=spot();if(!isA)burst(s[0],s[1],streaky?10:14);mark('ps-ok');if(streaky)combo(++run0)}
 else if(n==='bad'){run0=0;mark('ps-no');if(!calm()&&!isA&&!isB){var t=$('table');if(t){t.classList.remove('ps-shake');void t.offsetWidth;t.classList.add('ps-shake');setTimeout(function(){t.classList.remove('ps-shake')},380)}}try{!opt().hap&&opt().hap!==undefined||navigator.vibrate&&navigator.vibrate([18,30,18])}catch(e){}}};
/* games without the sound-cue script: read the score line instead, and give them soft cues too */
if(!W.__sfx&&!isA&&!isB&&(kit||casino)){
 var ac=null,ding=function(f,t,d,ty,v){try{ac=ac||new (W.AudioContext||W.webkitAudioContext)();if(ac.state==='suspended')ac.resume();var n=ac.currentTime+t,o=ac.createOscillator(),g=ac.createGain();o.type=ty||'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v||.06,n+.01);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+d+.02)}catch(e){}};
 var UP=/^(score|correct|points?|solved|found|pairs|words|cleared|total|chips|credits|coins?|cash|bank)$/i,DN=/^(lives|hearts|tries|guesses left)$/i,BD=/^(misses|missed|mistakes?|wrong|errors?)$/i,was=null;
 var num=function(s){var m=/-?[\d,]+(\.\d+)?/.exec(s);return m?parseFloat(m[0].replace(/,/g,'')):(s.match(/♥|❤/g)||[]).length};
 setInterval(function(){var h=$('hud'),mn=$('menu');if(!h||mn&&mn.classList.contains('on')){was=null;return}var now={};[].forEach.call(h.querySelectorAll('.cell'),function(c){var a=c.querySelector('small'),b=c.querySelector('b');if(a&&b)now[a.textContent.trim()]=num(b.textContent)});
  if(was){var g=0,b=0;for(var k in now){if(!(k in was))continue;if(UP.test(k)&&now[k]>was[k])g=Math.max(g,now[k]-was[k]);if(DN.test(k)&&now[k]<was[k]||BD.test(k)&&now[k]>was[k])b=1}
   if(b){W.__fxev('bad');ding(190,0,.18,'sawtooth',.035)}else if(g){if(casino&&!quiz){burst(innerWidth/2,innerHeight*.42,Math.min(46,16+Math.round(Math.sqrt(g))*2),'coin');[988,1319,1568].forEach(function(f,i){ding(f,i*.07,.16)})}else{W.__fxev('good');ding(660,0,.1);ding(990,.08,.16)}}}
  was=now},170)}
/* ---- results: confetti plus the points this win adds to your level ---- */
var mo=$('modal');
if(mo){var on=false;new MutationObserver(function(){var o=mo.classList.contains('on');if(o===on)return;on=o;run0=0;if(!o)return;var hd=mo.querySelector('h2'),tx=mo.textContent||'',t=hd?hd.textContent:tx;
 var lose=/lose|lost|game over|bust|you.?re out|defeat|no moves|stuck|out of|computer wins|cpu wins/i.test(t+' '+(hd?'':tx)),win=/win|won|complete|congrat|cleared|solved|victory|you beat|well done|perfect|great|done!/i.test(tx)&&!lose;
 if(win){if(!W.__cascading&&!(H.classList.contains('pc-sol')&&!calm()))cannon();var p=mo.querySelector('.mb p');if(p&&!mo.querySelector('.psxp')){var x=D.createElement('div');x.className='psxp';x.textContent='20 points towards your level';p.parentNode.insertBefore(x,p.nextSibling)}}}).observe(mo,{attributes:true,attributeFilter:['class']})}
/* ---- dice ---- */
if(typeof W.die==='function'&&typeof W.K_run==='function'){
 var die0=W.die,rolling=0,landing=0,li=0;
 W.die=function(v,s,cls,at){var h;if(!(v>=1&&v<=6))return die0(0,s,(cls||'')+' blank',at);
  h=die0(v,s,(cls||'')+(v===1?' one':''),at);
  if(rolling)return h.replace('style="','style="transform:translate('+Math.round((Math.random()-.5)*10)+'px,'+Math.round(-Math.random()*16)+'px) rotate('+Math.round((Math.random()-.5)*80)+'deg);transition:none;');
  if(landing)return h.replace('class="die','class="die land').replace('style="','style="--a:'+(li%2?-16:14)+'deg;--w:'+(li++%6)*28+'ms;');
  return h};
 W.tumble=function(dice,mask,draw,done){var n=0,e=K.ep,m=calm()?1:9;K.busy=true;
  (function f(){if(e!==K.ep)return;dice.forEach(function(_,i){if(mask===true||mask[i])dice[i]=1+R(6)});if(++n<m){rolling=1;try{draw()}finally{rolling=0}setTimeout(f,42+n*n*1.6)}else{landing=calm()?0:1;li=0;K.busy=false;try{draw();done()}finally{landing=0}}})()};
 var L1=D.getElementsByClassName('land')}
/* casino dice drawn as type become real dice */
if(casino&&cur!=='tycoon'&&W.DIE&&W.DIE.length===7){var dc=D.createElement('style');dc.textContent='.psd{display:inline-grid!important;grid-template:repeat(3,1fr)/repeat(3,1fr);width:1em;height:1em;--d:1em;padding:.12em;box-sizing:border-box;vertical-align:middle;margin:0 .06em}.psd i{display:block;margin:auto;width:72%;height:72%}';D.head.appendChild(dc);
 var PP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};for(var q=1;q<7;q++){var h='';for(var i=0;i<9;i++)h+='<i'+(PP[q].indexOf(i)>=0?' class="p"':'')+'></i>';W.DIE[q]='<span class="die psd'+(q===1?' one':'')+'" aria-label="'+q+'">'+h+'</span>'}}
/* ---- roulette gets a real wheel ---- */
/* Anagram Rush: after a shuffle the tiles kept their old numbers, so a tap could pick up another letter than the one touched */
if(cur==='anagram'&&W.K&&K.G&&typeof W.draw==='function'){var an0=K.G.act;K.G.act=function(d){var r=an0.apply(this,arguments);if(d&&d.a==='shuf'&&P&&P.tiles){P.tiles.forEach(function(t,i){t.i=i});W.draw()}return r}}
if(cur==='roulette'&&typeof W.render==='function'&&typeof W.spin==='function'){(function(){
 var ORD=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],RD=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36],N=37,ns='';
 function pt(a,r){return (100+Math.sin(a)*r).toFixed(2)+' '+(100-Math.cos(a)*r).toFixed(2)}
 ORD.forEach(function(n,i){var a=(i-.5)/N*6.28319,b=(i+.5)/N*6.28319;ns+='<path d="M'+pt(a,86)+'A86 86 0 0 1 '+pt(b,86)+'L'+pt(b,58)+'A58 58 0 0 0 '+pt(a,58)+'Z" fill="'+(n===0?'#178a50':RD.indexOf(n)>=0?'#c62a22':'#1a1411')+'" stroke="#e0b563" stroke-width=".7"/><text transform="translate('+pt(i/N*6.28319,76).replace(' ',',')+') rotate('+(i/N*360).toFixed(1)+')" text-anchor="middle" font-size="8.4" font-weight="700" fill="#fff" y="3" font-family="DM Sans,Arial">'+n+'</text>'});
 var w=D.createElement('div');w.className='pswh';w.innerHTML='<svg viewBox="0 0 200 200" role="img" aria-label="Roulette wheel"><circle cx="100" cy="100" r="98" fill="#5a3418"/><circle cx="100" cy="100" r="98" fill="none" stroke="#e0b563" stroke-width="2"/><circle cx="100" cy="100" r="89" fill="#2b180b"/><g class="rt">'+ns+'<circle cx="100" cy="100" r="58" fill="#7a4a22"/><circle cx="100" cy="100" r="58" fill="none" stroke="#e0b563" stroke-width="1.4"/><path d="M100 48V152M48 100H152" stroke="#e0b563" stroke-width="3.4"/></g><circle class="bl" r="4.6" cx="100" cy="6" fill="#fffdf4" stroke="#8b7f6b" stroke-width=".6" style="display:none"/></svg><div class="num"></div>';
 var rt=w.querySelector('.rt'),bl=w.querySelector('.bl'),nm=w.querySelector('.num'),ang=0,r0=W.render;
 function show(){nm.textContent=S.res!=null&&!S.busy?S.res:'';nm.style.background=S.res!=null&&!S.busy?W.col(S.res):'#3a2414'}
 W.render=function(){r0.apply(this,arguments);var m=D.querySelector('#table .mid');if(!m)return;var o=m.firstElementChild;if(o)o.replaceWith(w);m.style.flexWrap='wrap';show()};
 function place(a,r){bl.setAttribute('cx',100+Math.sin(a)*r);bl.setAttribute('cy',100-Math.cos(a)*r);rt.setAttribute('transform','rotate('+(ang*57.29578).toFixed(2)+' 100 100)')}
 W.spin=async function(){if(S.busy)return;var my=S.id;S.busy=true;S.msg='No more bets';W.render();var n=Math.floor(Math.random()*37),k=ORD.indexOf(n),T=calm()?500:4600,a0=ang,wEnd=a0+6.28319*(calm()?0:2)+1.4,t0=performance.now(),rel=k/N*6.28319,b1=wEnd+rel,b0=b1+6.28319*(calm()?0:7);bl.style.display='';var lk=-1;
  await new Promise(function(ok){(function f(){var u=Math.min(1,(performance.now()-t0)/T),e=1-Math.pow(1-u,3);ang=a0+(wEnd-a0)*e;var b=b0+(b1-b0)*e,dr=u<.62?0:Math.min(1,(u-.62)/.3),bo=dr>0&&dr<1?Math.abs(Math.sin(dr*9.4))*6*(1-dr):0,r=94-dr*30+bo;place(b,r);var s=Math.floor(((b-ang)/6.28319*N%N+N)%N);if(s!==lk){lk=s;if(u>.35)tickS()}if(my!==S.id){ok();return}if(u<1)requestAnimationFrame(f);else ok()})()});
  if(my!==S.id){bl.style.display='none';return}S.res=n;S.hist.push(n);var win=0,t=W.tot();
  for(var q in S.bets){var b=S.bets[q],y=false,m=1;if(/^\d+$/.test(q)){y=(+q===n);m=35}else if(n>0){if(q==='red')y=RD.indexOf(n)>=0;else if(q==='black')y=RD.indexOf(n)<0;else if(q==='odd')y=n%2===1;else if(q==='even')y=n%2===0;else if(q==='low')y=n<=18;else if(q==='high')y=n>=19;else{y=Math.ceil(n/12)===+q[1];m=2}}if(y)win+=b*(m+1)}
  W.B_pay(S,win-t);S.msg='The ball landed on '+n+(win?(win>=t?'. You won '+(win-t):'. You got '+win+' back'):'. You lost '+t);S.bets={};S.busy=false;W.render();W.B_broke(S,1)};
 var tc=null;function tickS(){try{tc=tc||new (W.AudioContext||W.webkitAudioContext)();var o=tc.createOscillator(),g=tc.createGain();o.type='square';o.frequency.value=1900+Math.random()*500;g.gain.setValueAtTime(.02,tc.currentTime);g.gain.exponentialRampToValueAtTime(.0001,tc.currentTime+.025);o.connect(g);g.connect(tc.destination);o.start();o.stop(tc.currentTime+.03)}catch(e){}}
})()}
/* ---- "Play now" really starts the game (it used to stop at the settings page in most games) ---- */
if(W.__AUTOPLAY&&!isA)setTimeout(function(){if(!W.__AUTOPLAY)return;W.__AUTOPLAY=false;var m=$('menu'),s=$('mStart');if(!m||!m.classList.contains('on')||!s)return;if(W.__RANDMODE&&W.__rnd)W.__rnd();s=$('mStart');s&&s.click()},30);
/* ---- larger screens: grow small layouts to a comfortable size ---- */
var Z=1,NOZ={aim:1,dodge:1,stack:1,react:1,tycoon:1,tapspd:1,stopline:1,wrain:1,rhythm:1};
function grow(reset){var t=$('table');if(!t||isA||isB||!kit||W.__cfit||NOZ[cur]||t.querySelector('canvas:not(#fxc)'))return;
 if(innerWidth<760||innerHeight<560){if(Z!==1){Z=1;t.style.zoom=''}return}
 if($('menu')&&$('menu').classList.contains('on')&&!reset)return;
 if(reset){Z=1;t.style.zoom=''}
 var k=[].filter.call(t.children,function(c){var p=getComputedStyle(c);return p.position!=='absolute'&&p.position!=='fixed'&&p.display!=='none'&&c.offsetHeight});if(!k.length)return;
 var top=1e9,bot=0,wide=0;k.forEach(function(c){var r=c.getBoundingClientRect(),sc=c.scrollHeight>c.clientHeight+2?(c.scrollHeight-c.clientHeight)*Z:0;top=Math.min(top,r.top);bot=Math.max(bot,r.bottom+sc);
  [].forEach.call(c.children,function(x){var q=x.getBoundingClientRect();if(q.width<r.width-4)wide=Math.max(wide,q.width)});wide=Math.max(wide,Math.min(r.width,quiz?660*Z:casino?620*Z:0))});
 var T=t.getBoundingClientRect(),need=(bot-top)/Z,w=wide/Z||300,z=Math.min(1.75,T.height*.94/need,T.width*.96/w);z=Math.max(1,Math.floor(z*20)/20);
 if(reset?z>1.04:z<Z-.04){Z=z;t.style.zoom=z>1?z:'';}}
if(kit&&!isA&&!isB){var gt=0,wrapS=function(){var o=W.K_start;if(typeof o!=='function'||o.__ps)return;var f=function(){Z=1;var t=$('table'),h=$('hud');if(t)t.style.zoom='';/* reserve the score bar first: some games measure the table as they start */if(h&&!h.children.length)h.innerHTML='<div class="cell"><small>&nbsp;</small><b>0</b></div>';var c=$('ctl');if(c&&!c.offsetHeight&&typeof K_ctl==='function')K_ctl([]);var r=o.apply(this,arguments);setTimeout(function(){grow(1)},30);return r};f.__ps=1;W.K_start=f};wrapS();
 var tb=$('table');if(tb)new MutationObserver(function(){if(!gt)gt=setTimeout(function(){gt=0;grow()},90)}).observe(tb,{childList:true,subtree:true});
 addEventListener('resize',function(){clearTimeout(grow.t);grow.t=setTimeout(function(){grow(1)},160)});if(tb&&tb.children.length)grow(1)}
/* Property Tycoon: keep the whole board on screen */
if(cur==='tycoon'){var fitT=function(){var t=$('table'),c=t&&t.firstElementChild;if(!c)return;c.style.setProperty('transition','none','important');c.style.flexShrink='0';c.style.setProperty('max-width','none','important');var h=c.offsetHeight+(W.__cfit?46:8),z=Math.min(1,t.clientHeight/h,W.__cfit?t.clientWidth/(c.offsetWidth+26):1);z=z<.99?Math.max(.2,z):1;if(String(c.style.zoom||1)!==String(z))c.style.zoom=z;if(W.__cfit){var a=t.getBoundingClientRect(),b=c.getBoundingClientRect(),dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2;if(Math.abs(dx)>.6||Math.abs(dy)>.6){c.style.position='relative';c.style.left=((parseFloat(c.style.left)||0)+dx/z).toFixed(1)+'px';c.style.top=((parseFloat(c.style.top)||0)+dy/z).toFixed(1)+'px'}}};new MutationObserver(fitT).observe($('table'),{childList:true});addEventListener('resize',fitT);window.__fitT=fitT;fitT()}
/* ---- keyboard: numbers pick an answer, digits type on the number pad ---- */
if(kit){
 var num1=function(){var L=D.querySelectorAll('#table .wbtn[data-a=o]');H.classList.toggle('pskeys',L.length>1&&L.length<10);[].forEach.call(L,function(b,i){var s=String(i+1);if(b.getAttribute('data-n')!==s)b.setAttribute('data-n',s)})};
 if($('table'))new MutationObserver(num1).observe($('table'),{childList:true,subtree:true});num1();
 D.addEventListener('keydown',function(e){if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName))return;var m=$('menu');if(m&&m.classList.contains('on')||mo&&mo.classList.contains('on'))return;
  if(/^[1-9]$/.test(e.key)){var L=D.querySelectorAll('#table .wbtn[data-a=o]');if(L.length>1&&L.length<10&&L[e.key-1]){e.preventDefault();var b=L[e.key-1],r=b.getBoundingClientRect();px=r.left+r.width/2;py=r.top+r.height/2;pt=Date.now();lastBtn=b;b.click();return}}
  var v=e.key==='Backspace'?'back':e.key==='Enter'?'enter':/^[0-9.\-]$/.test(e.key)?e.key:'';if(!v)return;if((v==='back'||v==='enter')&&D.onkeydown)return;
  var p=D.querySelector('#table .kp button[data-v="'+v+'"]');if(p&&!p.disabled){e.preventDefault();p.click()}},false)}
/* arcade key guide */
if(isA){(function(){var c=$('ctl');if(!c)return;function put(){if(c.querySelector('.pskh')||!c.querySelector('.mid'))return;var d=!!c.querySelector('.dpad'),v=!!c.querySelector('.dpad .dv'),a=c.querySelector('.act.ka'),b=c.querySelector('.act.kb'),n=function(x){return (x.getAttribute('aria-label')||'').replace(/^[ab]$/,'')||'Action'};if(!d&&!a)return;var k=D.createElement('div');k.className='pskh';k.innerHTML=(d?'<span><kbd>'+(v?'Arrow keys':'Left')+'</kbd>'+(v?'':'<kbd>Right</kbd>')+'Move</span>':'')+(a?'<span><kbd>Space</kbd>'+n(a)+'</span>':'')+(b?'<span><kbd>X</kbd>'+n(b)+'</span>':'');c.insertBefore(k,c.firstChild)}
 put();new MutationObserver(put).observe(c,{childList:true})})()}
/* ---- last ten seconds ---- */
setInterval(function(){var h=$('hud');if(!h)return;[].forEach.call(h.querySelectorAll('.cell'),function(c){var a=c.querySelector('small'),b=c.querySelector('b');if(!a||!b)return;var m=/^(left|time left)$/i.test(a.textContent.trim())&&/^(?:0:)?(\d{1,2})(?:\.\d)?\s*s?$/.exec(b.textContent.trim());c.classList.toggle('ps-low',!!m&&+m[1]<=10&&+m[1]>0)})},250);
})();
