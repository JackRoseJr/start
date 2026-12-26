/* What makes it a toy box and not a wrestling show: squeaks for grunts, stuffing for sweat, and moves named after the toys that do them. */
'use strict';
{
/* ---------- sound: a fwump under every hit, and a squeaker inside everybody ---------- */
const H=Snd.hit,G=Snd.grunt,M=Snd.mat;
Object.assign(Snd,{
 squeak(k=1,p=1){if(!this.ok())return;const A=this.A,t=A.currentTime,n=Math.random()<.35?2:1;for(let i=0;i<n;i++){const o=A.createOscillator(),v=A.createGain(),b=A.createBiquadFilter(),q=t+i*.13,f=(760+Math.random()*320)*p;o.type='triangle';o.frequency.setValueAtTime(f*.72,q);o.frequency.exponentialRampToValueAtTime(f*1.35,q+.05);o.frequency.exponentialRampToValueAtTime(f*.82,q+.13);b.type='bandpass';b.frequency.value=f*1.5;b.Q.value=2.4;v.gain.setValueAtTime(.0001,q);v.gain.linearRampToValueAtTime(.34*k,q+.018);v.gain.exponentialRampToValueAtTime(.001,q+.15);o.connect(b).connect(v).connect(this.fx);o.start(q);o.stop(q+.17);this.noise(q,.10,'bandpass',2400*p,3,.10*k)}},
 fwump(k=1){if(!this.ok())return;const t=this.A.currentTime;this.noise(t,.16,'lowpass',520,.6,1.0*k);this.noise(t+.01,.22,'bandpass',300,.8,.6*k,null,140);this.tone(t,.14,120,52,.5*k)},
 hit(k=1){if(!this.ok())return;H.call(this,k*.42);this.fwump(k*.9);if(Math.random()<.30)this.squeak(.5+.3*Math.min(1,k),.9+Math.random()*.4)},
 mat(k=1,ring=true){M.call(this,k*.7,ring);this.fwump(k)},
 grunt(fem){this.squeak(.9,fem?1.25:.85+Math.random()*.2)}});
/* ---------- stuffing ---------- */
const fluff=(P,n,v=2.2)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,s=(.3+Math.random())*v,w=.86+Math.random()*.1;FX.p(P.x+(Math.random()-.5)*.25,P.y+(Math.random()-.5)*.25,P.z+(Math.random()-.5)*.25,Math.cos(a)*s,.8+Math.random()*v,Math.sin(a)*s,{c:[w,w*.985,w*.95],a:.85,add:0,k:1,s:.018+Math.random()*.045,gr:.25,g:-1.9,L:1.1+Math.random()*1.3,dr:2.6})}};
const T0=Game.damage;Game.damage=function(w,d,part,by){const a=w.dmg,r=T0.call(this,w,d,part,by),k=w.dmg-a;if(k>1.2&&w.rig&&w.rig.ok&&by){const P=w.rig.pos[part==='head'?BI.head:part==='leg'?BI.shinL:BI.chest];fluff(P,Math.min(34,2+k*1.5+(w.dmg>70?6:0)|0),1.6+Math.min(2,k*.09));if(k>5)w.rig.squash=-.16}return r};
const S0=Game.step;Game.step=function(dt){for(const w of this.ws)if(w.rig.squash)w.rig.squash*=Math.exp(-7*dt);return S0.call(this,dt)};
/* ---------- the Toy Box's own finishers ---------- */
const N={rook:['headon','Bear Collision','fin_rook','Unstuffed'],hollis:['jackknifed','The Trunk Call','fin_hollis','Last Exit, Trunk First'],voltage:['blackout','Belly Slide','fin_voltage','Cold Snap'],voss:['going','Sly, Slyer, Slam','fin_voss','The Foxhole'],grimm:['undertow','Snowed Under','fin_grimm','The Big Thaw'],colibri:['nectar','Hop Drop','fin_colibri','Four Leaf Driver'],mercy:['jambreaker','Off the Shelf','fin_mercy','Hairball'],brannigan:['detention','Loose Thread','fin_brannigan','Hand Me Down'],kodiak:['timber','Roll Over','fin_kodiak','Bamboo Snap'],zero:['rollover','Nap Time','fin_zero','Lights Out, Sleepyhead'],titan:['moneyback','Tucked In','fin_titan','Thread Count'],boom:['shortfuse','Pins and Needles','fin_boom','The Whole Packet'],moth:['lightsout','Lampshade','fin_moth','Dust to Dust'],tank:['catchday','Steamed Bun','fin_tank','Second Helping'],deadair:['signoff','Water Off a Duck','fin_deadair','Bath Bomb'],gordie:['major','Good Boy','fin_gordie','Fetch'],vandal:['wetpaint','Leapfrog','fin_vandal','Splash Zone'],cobalt:['cavein','Shell Game','fin_cobalt','Patchwork Press'],velvet:['curtain','Curtain Call','fin_velvet','Pride Before a Fall'],calamity:['safety','Round the World','fin_calamity','Walk the Dog'],quarry:['rockslide','Stampede','fin_quarry','Sack of Potatoes'],meridian:['badfortune','Night Stitch','fin_meridian','Who, Me?']};
for(const k in N){const q=N[k];if(MV[q[0]])MV[q[0]].n=q[1];if(MV[q[2]])MV[q[2]].n=q[3]}
}
/* ---------- every toy's own moves, from the title screen, the fight card and the pause menu ---------- */
{
const css=document.createElement('style');css.textContent='#moves .pan{max-width:860px}#mvw{display:flex;gap:12px;align-items:center;margin:6px 0 10px}#mvw img{width:72px;height:72px;object-fit:cover}#mvw select{flex:1;min-height:44px}#mvl{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:0 26px}#mvl h3{grid-column:1/-1;margin:12px 0 4px;font-size:22px;color:var(--brass)}#mvl div{display:grid;grid-template-columns:1fr auto;gap:10px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.12)}#mvl span{color:var(--dim)}#mvl b{text-align:right}';document.head.append(css);
const sec=document.createElement('section');sec.className='scr sheet';sec.id='moves';sec.innerHTML='<div class="pan"><h2>Moves</h2><div id="mvw"><img alt="" id="mvi"><select id="mvs" aria-label="Whose moves"></select></div><div id="mvl"></div><div class="rowb" style="margin-top:14px"><button class="b pri" data-back>Back</button></div></div>';document.querySelector('#help').after(sec);
const nm=m=>COMBON[m]||(MV[m]&&MV[m].n)||'',K=(k,p)=>UI.touch?k[2]||k[0]:k[0]+'  /  '+k[1];
const J=['J','X','Strike'],G=['K','B','Grapple'],SP=['Space','L1','Finish'];
const list=l=>{const m=l.moves||{},A=ALTM=>0,R=[];const row=(how,b,id)=>{if(id&&nm(id))R.push(`<div><span>${how}<br>${K(b)}</span><b>${esc(nm(id))}</b></div>`)},h=t=>R.push(`<h3>${t}</h3>`);
 h('Finishers');row('Bar full, up close',SP,l.fin);const own=MV['fin_'+l.id]?'fin_'+l.id:null;if(own&&own!==l.fin)row('Bar full, the other one',SP,own);const ok=MV['ok_'+l.id]?'ok_'+l.id:null;if(ok)row('Three marks: Overkill',SP,ok);
 h('Strikes');row('Tap, tap, tap',J,m.str);row('Hold away or to the side',J,m.pw);row('While running',J,m.run);row('From the top corner',J,m.top);
 h('Grapples, face to face');row('Toward them',G,m.f);row('Away',G,m.b);row('To the side',G,m.s);row('No direction',G,m.u);
 h('Grapples on a dizzy rival');row('Toward them',G,m.wf);row('To the side',G,m.ws);row('Away',G,m.wb);
 h('From behind, and on the run');row('Behind, toward',G,m.rf);row('Behind, to the side',G,m.rs);row('Running',G,m.runG);row('In the corner',J,m.cor);
 h('When they are down');row('With a direction',J,m.gU);row('At the legs',G,m.gL);if(m.slp)row('Special hold',G,m.slp);
 h('Taunts');const T=tauntIds(l);T.slice(0,10).forEach((t,i)=>{const q=(l.ct&&/^ct/.test(t)?l.ct[+t.slice(2)]?.n:TAUNT[t]&&TAUNT[t].n);if(q)R.push(`<div><span>${['Straight','Up','Down','Left','Right'][i%5]}<br>${UI.touch?'Taunt':(i<5?'U':'O')+'  /  Select'}</span><b>${esc(q)}</b></div>`)});return R.join('')};
const draw=id=>{const l=UI.find(id);document.querySelector('#mvl').innerHTML=list(l);const p=POR.get(pkey(l)),i=document.querySelector('#mvi');i.style.visibility=p?'visible':'hidden';if(p)i.src=p};
document.querySelector('#mvs').onchange=e=>draw(e.target.value);
UI.moves=function(){const S=document.querySelector('#mvs'),w=Game.live&&!Demo.on?Game.ws.filter(q=>q.ctl!=='cpu').concat(Game.ws.filter(q=>q.ctl==='cpu')):[],on=w.map(q=>q.l.id),cur=on[0]||UI.picks?.[UI.slot||0]||'rook';S.innerHTML=(on.length?'<optgroup label="In this match">'+[...new Set(on)].map(i=>`<option value="${esc(i)}">${esc(UI.find(i).name)}</option>`).join('')+'</optgroup>':'')+'<optgroup label="Everybody">'+UI.all().map(l=>`<option value="${esc(l.id)}">${esc(l.name)}</option>`).join('')+'</optgroup>';S.value=cur;draw(cur);UI.back=UI.cur;UI.show('moves')};
/* on a controller or the arrow keys: up and down scroll the list, left and right change the toy */
const N0=UI.nav;UI.nav=function(d){if(this.cur!=='moves')return N0.call(this,d);if(d[1]){for(const q of['#moves','#moves .pan'])document.querySelector(q).scrollBy({top:d[1]*220,behavior:'smooth'})}else{const S=document.querySelector('#mvs'),n=S.options.length;S.selectedIndex=(S.selectedIndex+d[0]+n)%n;draw(S.value)}};
const btn=(t,c='b')=>{const b=document.createElement('button');b.className=c;b.textContent=t;b.onclick=e=>{e.stopPropagation();Snd.ui('go');UI.moves()};return b};
document.querySelector('#pause [data-go=help]').before(btn('Moves'));document.querySelector('#menu [data-go=help]').before(btn('Moves'));
const B0=UI.bio;UI.bio=function(l){B0.call(this,l);const b=btn('See all moves');b.style.cssText='margin-top:8px;min-height:36px;padding:4px 14px;font-size:16px;pointer-events:auto';document.querySelector('#bio').append(b)};
}
/* ---------- a way back when it was opened from Seamrippers ---------- */
{let back=null;try{back=sessionStorage.getItem('seam-back')}catch(e){}const inside=parent!==window&&window.name==='seam';if(inside||back){const b=document.createElement('button');b.className='b';b.textContent='Back to Seamrippers';b.onclick=e=>{e.stopPropagation();Snd.ui('back');if(inside)parent.postMessage({type:'seam:back'},'*');else location.href=back};document.querySelector('#menu').append(b)}}
