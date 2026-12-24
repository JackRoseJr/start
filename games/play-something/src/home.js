/* Games cupboard: home screen, deal-me-three, daily quests and player level. Reads the saves the games already write. */
(function(){
if(window.__ps2||!window.__GAMES||!window.__cover)return;window.__ps2=1;
var D=document,H=D.documentElement,GA=window.__GAMES,byId={},bySlug={},room={};
GA.forEach(function(g){byId[g.id]=g;g.slug=g.url.slice(1);bySlug[g.slug]=g});
var ROOMS=window.__CATS.map(function(c,i){var n=c[0].replace('&amp;','&');c[2].forEach(function(id){room[id]=n});return{n:n,i:i,g:c[2].map(function(id){return byId[id]}).filter(Boolean)}});
var ORDER=['Solitaire','Arcade','Brain Teasers','Board Games','Card Games','Poker & Casino','Dice & Luck','Word Games','Reflex & Focus','Quiz Arcade','Memory Lab','Math Gym'];
/* three rooms hold only one or two games: they share a shelf */
var small=ROOMS.filter(function(r){return r.g.length<3});
var SH=ORDER.map(function(n){return ROOMS.filter(function(r){return r.n===n})[0]}).filter(Boolean);
if(small.length)SH.splice(1,0,{n:'Sudoku, tiles & jewels',g:[].concat.apply([],small.map(function(r){return r.g}))});
ROOMS.forEach(function(r){if(r.g.length>=3&&SH.indexOf(r)<0)SH.push(r)});
function LS(k,d){try{var v=localStorage.getItem(k);if(v==null)return d;try{return JSON.parse(v)}catch(e){return v}}catch(e){return d}}
function SV(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dkey(t){var d=new Date(t||Date.now());return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function hash(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function motion(){return !(matchMedia('(prefers-reduced-motion:reduce)').matches||H.classList.contains('impnm'))}

/* ---- progress, worked out from existing saves ---- */
function stat(g){var s=LS('deck.s.'+g.slug,null)||{},a=LS('arc.'+g.slug,null)||{},p=LS('imp.p',null)||{};
 return{plays:Math.max((p.plays||{})[g.id]||0,s.plays||0),wins:(s.wins||0)+(a.wins||0),time:(s.time||0)+(a.time||0),last:(p.last||{})[g.id]||0}}
function totals(){var o={plays:0,wins:0,time:0,tried:0,rooms:{},by:{}};GA.forEach(function(g){var s=stat(g);o.by[g.id]=s;o.plays+=s.plays;o.wins+=s.wins;o.time+=s.time;if(s.plays)o.tried++;if(s.last&&dkey(s.last)===dkey())o.rooms[room[g.id]]=1});return o}
var RANK=['Newcomer','Regular','Card dealer','Puzzle hand','Table captain','High roller','Grand master','Keeper of the cupboard'];
function level(T){var ach=Object.keys((LS('imp.p',{})||{}).ach||{}).length,q=LS('ps.q',null)||{},xp=T.plays*5+T.wins*20+Math.floor(T.time/60)*2+ach*40+T.tried*8+(q.sum||0)*30,l=1,need=100,at=0;
 while(xp>=at+need){at+=need;l++;need=Math.round(100*Math.pow(l,1.25))}
 return{xp:xp,l:l,p:Math.round((xp-at)/need*100),left:at+need-xp,rank:RANK[Math.min(RANK.length-1,Math.floor((l-1)/4))]}}

/* ---- daily game and quests ---- */
function daily(){var k=new Date().toISOString().slice(0,10),h=0;for(var i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;return GA[h%GA.length]}
function quests(T){
 var q=LS('ps.q',null),k=dkey(),h=hash(k);
 if(!q||q.d!==k){q={d:k,sum:q&&q.sum||0,done:{},w:{},t:T.time,tr:T.tried,win:T.wins};SH.forEach(function(r){q.w[r.n]=wins(r,T)});SV('ps.q',q)}
 var pool=SH.filter(function(r){return r.g.length>5}),r=pool[h%pool.length],dg=daily();
 var L=[['day','Play today’s game',T.by[dg.id].last&&dkey(T.by[dg.id].last)===k?1:0,1],
  h%2?['win','Win once in '+r.n,Math.min(1,Math.max(0,wins(r,T)-(q.w[r.n]||0))),1]:['win2','Win any 2 games',Math.min(2,Math.max(0,T.wins-q.win)),2],
  h%3===0?['new','Try 2 games you have never played',Math.min(2,Math.max(0,T.tried-q.tr)),2]:h%3===1?['rooms','Play in 3 different rooms',Math.min(3,Object.keys(T.rooms).length),3]:['time','Play for 15 minutes',Math.min(15,Math.floor(Math.max(0,T.time-q.t)/60)),15]];
 var fresh=[];L.forEach(function(x){if(x[2]>=x[3]&&!q.done[x[0]]){q.done[x[0]]=1;q.sum++;fresh.push(x[1])}if(q.done[x[0]])x[2]=x[3]});
 if(fresh.length){SV('ps.q',q);fresh.forEach(function(t,i){setTimeout(function(){note('30',t,'Quest done, 30 points earned')},600+i*3400)})}
 return L}
function wins(r,T){return r.g.reduce(function(a,g){return a+T.by[g.id].wins},0)}
var nt=0;function note(b,t,s){var e=D.getElementById('pstoast');if(!e){e=D.createElement('div');e.id='pstoast';e.setAttribute('role','status');D.body.appendChild(e)}e.innerHTML='<i>'+esc(b)+'</i><span>'+esc(t)+'<small>'+esc(s)+'</small></span>';void e.offsetWidth;e.classList.add('on');clearTimeout(nt);nt=setTimeout(function(){e.classList.remove('on')},3000)}

/* ---- pieces ---- */
function tile(g,badge){var k=window.__coverInk(g.slug);return '<button type="button" class="psg" data-id="'+g.id+'" style="--rc:'+k[0]+'"><span class="lb" data-cv="'+g.slug+'"></span><span class="nm">'+esc(g.name)+'</span>'+(badge?'<span class="st">'+badge+'</span>':'')+'</button>'}
var io=window.IntersectionObserver?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){paint(e.target);io.unobserve(e.target)}})},{rootMargin:'500px'}):null;
function paint(e){e.innerHTML=window.__cover(e.dataset.cv);e.removeAttribute('data-cv')}
function watch(r){r.querySelectorAll('[data-cv]').forEach(function(e){io?io.observe(e):paint(e)})}
var MOOD=[['any','Anything',null],['quick','Quick',['Reflex & Focus','Math Gym','Quiz Arcade','Memory Lab','Dice & Luck']],['think','Thinky',['Brain Teasers','Sudoku','Board Games','Word Games']],['luck','Lucky',['Poker & Casino','Dice & Luck','Card Games']],['calm','Relaxing',['Solitaire','Mahjong','Jewels','Word Search']],['act','Action',['Arcade','Reflex & Focus']],['two','Two players','2']];
var mood=LS('ps.mood','any'),hand=[],busy=0;
if(!MOOD.some(function(m){return m[0]===mood}))mood='any';
var BACK='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#a32520" stroke="#ffde96" stroke-width="3"/><path transform="translate(50 50) scale(6)" d="M0-5.5C5.2-1 5.6 2.8 2.8 2.8 1.5 2.8.7 2.2.5 1.5L1.7 5.3H-1.7L-.5 1.5C-.7 2.2-1.5 2.8-2.8 2.8-5.6 2.8-5.2-1 0-5.5Z" fill="#ffde96"/></svg>';

var root=D.createElement('main');root.id='ps2';
root.innerHTML='<section class="psmat" aria-labelledby="psh"><div><h1 id="psh">What shall we play?</h1><p>Pick a mood and I’ll deal you three games from the cupboard.</p><div style="margin:0 0 14px;font:500 13.5px/1.3 var(--sans);color:#d5e6d6">Produced by Jack Orville Rose Jr</div><div class="psmood" role="group" aria-label="Mood"></div><button type="button" class="psgo">Deal me three</button></div><div class="pshand" aria-live="polite"></div></section>'+
 '<section class="psday" aria-label="Today"></section>'+
 '<div class="psfind"><div class="pssr"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg><input type="search" id="pss" placeholder="Search 263 games" aria-label="Search all games" autocomplete="off" spellcheck="false" enterkeyhint="go"><button type="button" aria-label="Clear search">✕</button></div><nav class="psrooms" aria-label="Rooms"></nav></div>'+
 '<div class="pslist"></div>'+
 '<div class="psextra"><button type="button" class="ad"><b>Adventure mode</b><span>46 adventures with 500 levels each, plus save codes</span></button><button type="button" class="bt"><b>Board tour</b><span>432 boards of Klondike, FreeCell, Golf, Jewels and Word Search, all unlocked</span></button></div>'+
 '<div class="psfoot"><button type="button" data-f="stats">Stats and backup</button><button type="button" data-f="edit">Edit my shelf</button><div class="pscr"></div></div>';
var wrap=D.querySelector('.wrap');wrap.insertBefore(root,wrap.firstChild);H.classList.add('ps2');
wrap.removeAttribute('role');
var $=function(s){return root.querySelector(s)};
$('#pss').placeholder='Search '+GA.length+' games';
/* the older "everything has square corners" rule is retired on the home screen too */
[].forEach.call(D.styleSheets,function(s){try{for(var i=s.cssRules.length-1;i>=0;i--){var r=s.cssRules[i];if(r.selectorText&&/^html \*|^#tdd \*/.test(r.selectorText)&&/border-radius/.test(r.cssText)&&r.style.length<9)s.deleteRule(i)}}catch(e){}});
var cr=D.getElementById('jorj-credit'),up=D.getElementById('lastUpdateStamp');
$('.pscr').textContent=[cr?cr.textContent.trim():'',up?up.textContent.trim():''].filter(Boolean).join('. ');

/* ---- deal ---- */
function drawMood(){$('.psmood').innerHTML=MOOD.map(function(m){return '<button type="button" data-m="'+m[0]+'" aria-pressed="'+(m[0]===mood)+'">'+m[1]+'</button>'}).join('')}
function pool(){var m=MOOD.filter(function(x){return x[0]===mood})[0][2];if(!m)return GA.slice();if(m==='2')return GA.filter(function(g){return (g.chips||[]).some(function(c){return /2 players|2–6 players/i.test(c)})});return GA.filter(function(g){return m.indexOf(room[g.id])>=0})}
function choose(){var P=pool(),T=totals(),out=[],used={};
 /* spread the hand: different rooms where possible, and lean towards games not tried yet */
 for(var t=0;t<200&&out.length<3;t++){var g=P[Math.floor(Math.random()*P.length)],r=room[g.id];if(out.indexOf(g)>=0||hand.indexOf(g)>=0)continue;if(mood==='any'&&used[r])continue;if(T.by[g.id].plays&&Math.random()<.45&&t<120)continue;used[r]=1;out.push(g)}
 return out}
function cards(up,fly){$('.pshand').innerHTML=[0,1,2].map(function(i){var g=hand[i];return '<button type="button" class="psdc'+(fly?' fly':'')+(up?' up':'')+'" data-i="'+i+'" style="--r:'+[-3,0,3][i]+'deg;--fx:'+[120,0,-120][i]+'px;animation-delay:'+i*90+'ms" aria-label="'+(g&&up?esc(g.name):'Face-down card '+(i+1))+'"><span class="psbk">'+BACK+'</span><span class="psfr">'+(g?front(g):'')+'</span></button>'}).join('')}
function front(g){return window.__cover(g.slug)+'<b>'+esc(g.name)+'</b><i>'+esc(g.tag||'')+'</i><u>'+esc(room[g.id])+'</u>'}
function snd(f,t,d,type,v){try{if(window.__muted)return;var c=snd.c||(snd.c=new (window.AudioContext||window.webkitAudioContext)());if(c.state==='suspended')c.resume();var n=c.currentTime+t,o=c.createOscillator(),g=c.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v||.07,n+.008);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(c.destination);o.start(n);o.stop(n+d+.02)}catch(e){}}
function flick(t){try{if(window.__muted)return;var c=snd.c||(snd.c=new (window.AudioContext||window.webkitAudioContext)()),n=c.currentTime+t,L=Math.floor(c.sampleRate*.05),b=c.createBuffer(1,L,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3);var s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();f.type='bandpass';f.frequency.value=2600;g.gain.value=.4;s.buffer=b;s.connect(f);f.connect(g);g.connect(c.destination);s.start(n)}catch(e){}}
function deal(){if(busy)return;busy=1;hand=choose();var m=motion();cards(!m,m);$('.psgo').textContent='Deal again';
 if(!m){busy=0;return}
 [0,1,2].forEach(function(i){flick(i*.09);setTimeout(function(){flip(i,1);if(i===2)busy=0},560+i*190)})}
function flip(i,s){var c=$('.pshand').children[i],g=hand[i];if(!c||!g)return;c.classList.remove('fly');void c.offsetWidth;c.classList.add('up');c.setAttribute('aria-label',g.name);if(s)snd([523,659,784][i],.12,.28)}
drawMood();cards(false,false);
$('.psgo').onclick=deal;
$('.psmood').onclick=function(e){var b=e.target.closest('button');if(!b)return;mood=b.dataset.m;SV('ps.mood',mood);drawMood();var n=$('.psmood [data-m="'+mood+'"]');n&&n.focus({preventScroll:true});deal()};
$('.pshand').onclick=function(e){var b=e.target.closest('.psdc');if(!b||busy)return;if(!hand.length){deal();return}window.__sheet(hand[+b.dataset.i],false)};

/* ---- shelves ---- */
var open={},q='';
function cols(){var w=$('.pslist').clientWidth||1200;return innerWidth<=640?3:Math.max(3,Math.floor((w+13)/149))}
function shelf(id,title,list,o){o=o||{};var c=cols(),max=o.all||open[id]?list.length:c*(innerWidth<=640?3:2),T=o.T,h='<section class="pssec" id="r-'+id+'"><header><h2>'+esc(title)+'</h2>'+(o.sub?'<span>'+o.sub+'</span>':'');
 if(o.btn)h+='<button type="button" data-f="'+o.btn[0]+'">'+o.btn[1]+'</button>';else if(list.length>max||open[id])h+='<button type="button" data-more="'+id+'">'+(open[id]?'Show fewer':'Show all '+list.length)+'</button>';
 return h+'</header><div class="psgr">'+list.slice(0,max).map(function(g){var s=T&&T.by[g.id];return tile(g,s&&s.wins?s.wins+(s.wins>1?' wins':' win'):'')}).join('')+'</div></section>'}
function mine(){var v=LS('imp.vis',{})||{},f=LS('hub.fav',[])||[],ids=[].concat(Array.isArray(f)?f:[],v.ids||[]),seen={},out=[];ids.forEach(function(i){var g=byId[i]||bySlug[i];if(g&&!seen[g.id]){seen[g.id]=1;out.push(g)}});return out}
function list(){var T=totals(),h='';
 if(q){var w=q.toLowerCase().split(/\s+/),R=GA.map(function(g){var n=g.name.toLowerCase(),a=(n+' '+room[g.id]+' '+(g.tag||'')+' '+(g.chips||[]).join(' ')).toLowerCase();return w.every(function(x){return a.indexOf(x)>=0})?[n.indexOf(q.toLowerCase())===0?0:n.indexOf(q.toLowerCase())>0?1:2,g]:0}).filter(Boolean).sort(function(a,b){return a[0]-b[0]}).map(function(x){return x[1]});
  h=R.length?shelf('find',R.length+(R.length===1?' game':' games')+' found',R,{all:1,T:T}):'<p class="psno">Nothing in the cupboard matches “'+esc(q)+'”. Try a shorter word, or deal three at random above.</p>'}
 else{var rec=GA.filter(function(g){return T.by[g.id].last}).sort(function(a,b){return T.by[b.id].last-T.by[a.id].last}).slice(0,cols());
  if(rec.length>1)h+=shelf('recent','Played lately',rec,{all:1,T:T});
  var M=mine();if(M.length)h+=shelf('mine','My shelf',M,{all:M.length<=cols()*2,T:T,btn:['edit','Edit shelf']});
  SH.forEach(function(r,i){h+=shelf('s'+i,r.n,r.g,{T:T,sub:r.g.length+' games'})})}
 var L=$('.pslist');L.innerHTML=h;watch(L);nav()}
function nav(){$('.psrooms').innerHTML=SH.map(function(r,i){var k=window.__coverInk(r.g[0].slug);return '<button type="button" data-r="s'+i+'" style="--rc:'+(r.n==='Arcade'?'#3a3fa8':k[0])+';--ri:'+(r.n==='Brain Teasers'||r.n==='Math Gym'?'#1c120b':'#fff6e3')+'">'+esc(r.n)+'</button>'}).join('');spy()}
function spy(){var cur='';if(!q)root.querySelectorAll('.pssec').forEach(function(s){if(s.getBoundingClientRect().top<200)cur=s.id.slice(2)});var ch=0;root.querySelectorAll('.psrooms button').forEach(function(b){var on=b.dataset.r===cur;if(on!==b.classList.contains('on')){b.classList.toggle('on',on);if(on)ch=b}});if(ch){var n=ch.parentNode;n.scrollTo({left:ch.offsetLeft-n.offsetLeft-60,behavior:motion()?'smooth':'auto'})}}
function today(){var T=totals(),dg=daily(),lv=level(T),Q=quests(T),p=LS('imp.p',{})||{},last=GA.filter(function(g){return T.by[g.id].last}).sort(function(a,b){return T.by[b.id].last-T.by[a.id].last})[0];
 var L=last||bySlug.klondike,dn=Q.filter(function(x){return x[2]>=x[3]}).length;
 $('.psday').innerHTML='<button type="button" class="psbx" data-go2="'+L.slug+'">'+window.__cover(L.slug)+'<span><em>'+(last?'Carry on with':'Start with a classic')+'</em><strong>'+esc(L.name)+'</strong></span></button>'+
  '<button type="button" class="psbx" data-id="'+dg.id+'">'+window.__cover(dg.slug)+'<span><em>Today’s game</em><strong>'+esc(dg.name)+'</strong></span></button>'+
  '<div class="psbx"><div class="pshd"><strong style="margin:0">Today’s quests</strong><em>'+(dn===3?'All done, back tomorrow':'30 points each')+'</em></div><ul class="psq">'+Q.map(function(x){var ok=x[2]>=x[3];return '<li class="'+(ok?'ok':'')+'">'+esc(x[1])+'<span>'+(ok?'Done':x[3]>1?x[2]+' of '+x[3]:'')+'</span></li>'}).join('')+'</ul></div>';
 var hb=D.getElementById('hubbar'),b=D.getElementById('pslv');
 if(hb&&!b){b=D.createElement('button');b.id='pslv';b.type='button';b.onclick=function(){var g=D.getElementById('impgear');if(g)g.click()};hb.insertBefore(b,D.getElementById('toolsb'))}
 if(b){b.innerHTML='<span class="rg" style="--p:'+lv.p+'">'+lv.l+'</span><span class="tx">'+lv.rank+'<small>'+lv.left+' points to level '+(lv.l+1)+'</small></span>';b.setAttribute('aria-label','Level '+lv.l+', '+lv.rank+', '+lv.left+' points to the next level. Open stats')}
 var seen=LS('ps.lv',0);if(seen&&lv.l>seen)setTimeout(function(){note(lv.l,'Level '+lv.l+' reached',lv.rank);[523,659,784,1047].forEach(function(f,i){snd(f,i*.1,.3)})},400);if(lv.l!==seen)SV('ps.lv',lv.l)}
function all(){var y=scrollY;today();list();if(Math.abs(scrollY-y)>2)scrollTo(0,y)}
function edit(){var b=D.getElementById('impsg');if(b)b.click()}
root.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset;
 if(b.classList.contains('ad')){window.__advOpen&&window.__advOpen();return}if(b.classList.contains('bt')){window.__tourOpen&&window.__tourOpen();return}
 if(d.go2){window.__goF?window.__goF(d.go2):window.__sheet(bySlug[d.go2],false);return}
 if(d.id){window.__sheet(byId[d.id],false);return}
 if(d.more){open[d.more]=!open[d.more];list();if(!open[d.more]){var s=D.getElementById('r-'+d.more);if(s&&s.getBoundingClientRect().top<0)s.scrollIntoView()}var nb=root.querySelector('[data-more="'+d.more+'"]');nb&&nb.focus({preventScroll:true});return}
 if(d.f==='edit'){edit();return}if(d.f==='stats'){var g=D.getElementById('impgear');if(g)g.click();return}
 if(d.r){if(q){q='';$('#pss').value='';$('.pssr').classList.remove('has');list()}var t=D.getElementById('r-'+d.r);t&&t.scrollIntoView({behavior:motion()?'smooth':'auto'})}});
var inp=$('#pss'),qt=0;
function find(){q=inp.value.trim();$('.pssr').classList.toggle('has',!!inp.value);list();var f=$('.psfind');if(q&&f.getBoundingClientRect().top>70)scrollTo(0,f.offsetTop-60)}
inp.addEventListener('input',function(){clearTimeout(qt);qt=setTimeout(find,90)});
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){clearTimeout(qt);find();var r=q&&root.querySelector('.pslist .psg');if(r){inp.blur();r.click()}}if(e.key==='Escape'){inp.value='';find()}});
$('.pssr button').onclick=function(){inp.value='';find();inp.focus()};
D.addEventListener('keydown',function(e){if(e.key==='/'&&!location.hash.slice(1)&&!/INPUT|TEXTAREA|SELECT/.test(D.activeElement.tagName)&&!D.querySelector('#sheet.on,#impvp.on,#imppn.on')){e.preventDefault();e.stopPropagation();inp.focus()}if(e.key==='Escape'){var s=D.getElementById('sheet');if(s&&s.classList.contains('on'))s.classList.remove('on')}},true);
/* the game sheet gets the cover in place of the emoji */
var sh=D.getElementById('sheet');
new MutationObserver(function(){var p=sh.querySelector('.pic'),g=window.__curSheet;if(p&&g&&!p.querySelector('.pscv'))p.innerHTML=window.__cover(g.url.slice(1));var a=sh.querySelector('#play');if(a&&/▶/.test(a.textContent))a.textContent='Play now';var r=sh.querySelector('#roll')}).observe(sh,{childList:true,subtree:true});
D.addEventListener('click',function(e){var t=e.target;if(t.id==='impvd'||t.closest&&t.closest('#sheet'))setTimeout(function(){if(!location.hash.slice(1))all()},60)});
var sc=0;addEventListener('scroll',function(){if(!sc)sc=requestAnimationFrame(function(){sc=0;spy()})},{passive:true});
var lastC=cols();addEventListener('resize',function(){var c=cols();if(c!==lastC){lastC=c;if(!q||1)list()}});
var hs=location.hash;setInterval(function(){if(location.hash!==hs){hs=location.hash;H.classList.toggle('psin',!!hs.slice(1));tell();handOver(0);if(!hs.slice(1))all()}},300);
H.classList.toggle('psin',!!hs.slice(1));
/* hand the keyboard to the game as soon as it opens (it used to need a click first) */
function handOver(n){if(!location.hash.slice(1))return;var f=[].filter.call(D.querySelectorAll('iframe'),function(x){return x.id!=='hfr'&&x.style.display!=='none'&&x.offsetWidth>200}).pop(),ok=false;
 try{ok=f&&f.contentDocument.readyState==='complete'&&f.contentWindow.__cur}catch(e){}
 if(ok&&D.activeElement!==f&&!D.querySelector('#sheet.on,#imppn.on,#impvp.on'))f.contentWindow.focus();
 if(n<14)setTimeout(function(){handOver(n+1)},ok?400:200)}
/* inside a game library: its Back button would cover the controls, so it is only shown on the home screen */
function tell(){if(parent!==window&&/[?&]library\b/.test(location.search))try{parent.postMessage({type:'library:back',show:!location.hash.slice(1)},location.origin)}catch(e){}}
tell();handOver(0);
all();
/* quicker start for people who have been here before */
if(LS('lch.seen',0)&&window.__implt0)window.__implt0-=1500;
/* the old welcome pop-up described buttons this screen no longer has */
SV('lch.seen',1);
})();
