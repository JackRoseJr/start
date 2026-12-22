// Everything drawn as a page over the 3D view: the bars, bag, shops, journal, talk box, title. Also 3D icons for items.
import {T,Geo} from './util.js';
import {M} from './gfx.js';
import {itemGeo} from './models.js';
import {Person} from './people.js';
import {ITEMS,QUAL,FOLK} from './data.js';
import * as snd from './sound.js';
import {I} from './input.js';
export const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),fmt=n=>Math.round(n).toLocaleString('en-US');
// ---- icons: each item's own 3D model, photographed once
let R,rt,sc,cam,mesh,key;const icons=new Map(),LUT=new Uint8Array(4096);for(let i=0;i<4096;i++){const v=i/4095;LUT[i]=255*(v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055)}
function lab(r){R=r;sc=new T.Scene();cam=new T.PerspectiveCamera(26,1,.1,20);sc.add(new T.HemisphereLight('#ffffff','#b9a98a',2.5));key=new T.DirectionalLight('#fff4e0',3.1);key.position.set(-1.2,2.4,2);sc.add(key);const b=new T.DirectionalLight('#cfe4ff',1.2);b.position.set(2,1,-2);sc.add(b);mesh=new T.Mesh(new T.BufferGeometry(),M.item);sc.add(mesh)}
function shoot(n){rt?.width===n||(rt?.dispose(),rt=new T.WebGLRenderTarget(n,n,{samples:4,type:T.HalfFloatType}));const o=R.getRenderTarget(),c0=new T.Color(),a0=R.getClearAlpha();R.getClearColor(c0);const sh=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.render(sc,cam);const b=new Uint16Array(n*n*4);R.readRenderTargetPixels(rt,0,0,n,n,b);R.setRenderTarget(o);R.setClearColor(c0,a0);R.shadowMap.autoUpdate=sh;
  const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),im=x.createImageData(n,n),h=T.DataUtils.fromHalfFloat;for(let y=0;y<n;y++)for(let i=0;i<n;i++){const p=((n-1-y)*n+i)*4,q=(y*n+i)*4,a=Math.min(1,h(b[p+3]));if(a<=0)continue;for(let k=0;k<3;k++)im.data[q+k]=LUT[Math.min(4095,Math.max(0,h(b[p+k])/a)*4095|0)];im.data[q+3]=a*255}x.putImageData(im,0,0);return c.toDataURL()}
export function icon(id,tier=0){const k=id+tier;let u=icons.get(k);if(u)return u;const g=itemGeo(id,tier);g.computeBoundingSphere();const s=g.boundingSphere,t=ITEMS[id].t;mesh.visible=true;mesh.geometry=g;mesh.scale.set(t==='tool'&&id!=='can'?1.25:1,1,t==='tool'&&id!=='can'?1.25:1);mesh.rotation.set(ITEMS[id].f?.k==='rug'?.5:0,t==='tool'?(id==='can'?.25:id==='rod'?.4:1.15):t==='fish'?.25:t==='seed'?.3:id==='b_snail'?1.25:t==='bug'?2.75:-.5,t==='tool'&&id!=='can'?-.72:0);mesh.updateMatrixWorld();const c=s.center.clone().applyMatrix4(mesh.matrixWorld),d=s.radius/Math.sin(13*Math.PI/180)*(t==='tool'?(id==='can'?.88:id==='rod'?.86:.8):.93);cam.position.set(c.x,c.y+d*(t==='dish'?.62:id==='b_snail'?.38:t==='bug'?.92:.38),c.z+d*(t==='dish'?.8:id==='b_snail'?.92:t==='bug'?.4:.92));cam.lookAt(c);u=shoot(112);icons.set(k,u);return u}
const faces=new Map();export const clearFaces=()=>faces.clear();export function face(id,look){const k=id+(look?JSON.stringify(look):'');let u=faces.get(k);if(u)return u;const p=new Person(look||FOLK[id].look,sc);p.g.rotation.y=p.yaw=.22;for(let i=0;i<5;i++){p.blink=2;p.update(.02)}mesh.visible=false;const kd=(p.k.tall||1)<.85,H=1.435*(p.k.tall||1);cam.position.set(0,H+.02,p.k.hat?1.72:kd?1.5:1.6);cam.lookAt(0,H-.01,0);p.g.updateMatrixWorld(true);u=shoot(260);sc.remove(p.g);mesh.visible=true;faces.set(k,u);return u}
export const initIcons=r=>lab(r);

// ---- small helpers for the page
export const img=(id,t)=>`<img src="${icon(id,t)}" alt="">`,coin='<i class="coin"></i>',price=n=>`<span class="pr">${coin}${fmt(n)}</span>`;
export const slot=(it,o={})=>{const S=o.S;return`<button class="slot${o.on?' on':''}${o.up?' up':''}" ${o.at||''} aria-label="${it?esc((it.q?QUAL[it.q]+' ':'')+ITEMS[it.id].n):'Empty'}">${it?img(it.id,S&&ITEMS[it.id].t==='tool'?S.tools[it.id]:0):''}${it&&it.n>1?`<span class="n">${it.n}</span>`:''}${it&&it.q?`<i class="q q${it.q}"></i>`:''}${o.k!==undefined?`<span class="k">${o.k}</span>`:''}</button>`};
export function toast(txt,id,tier){if(!txt)return;const t=document.createElement('div');t.className='toast'+(id?'':' plain');t.innerHTML=(id?img(id,tier||0):'')+'<span></span>';t.lastChild.textContent=txt;$('toast').append(t);while($('toast').children.length>5)$('toast').firstChild.remove();setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),420)},id?2300:4200)}
let bt;export function big(h,p,ms=3200){const b=$('big');b.children[0].textContent=h;b.children[1].textContent=p||'';b.classList.add('on');clearTimeout(bt);bt=setTimeout(()=>b.classList.remove('on'),ms)}
export const fade=(on,ms=650)=>new Promise(r=>{$('fade').classList.toggle('on',on);setTimeout(r,ms)});
// ---- panels. open(html, handlers) draws one; anything with data-a calls handlers[a](value, element)
let H=null,closer=null,last=null;export const isOpen=()=>!$('panel').hidden||!$('talk').hidden||!$('title').hidden||!$('make').hidden;
export function open(html,h={},o={}){const p=$('panel');H=h;closer=o.close===undefined?close:o.close;const keep=!p.hidden&&o.keep?p.querySelector('.body')?.scrollTop:0,foc=o.keep&&document.activeElement?.dataset?.a?[document.activeElement.dataset.a,document.activeElement.dataset.v]:null;p.innerHTML=html;p.hidden=false;const b=p.querySelector('.body');if(b&&keep)b.scrollTop=keep;let f=foc&&[...p.querySelectorAll('[data-a]')].find(e=>e.dataset.a===foc[0]&&e.dataset.v===foc[1]);f=f||p.querySelector('[data-f]')||(p.querySelector('.body [data-a]')||p.querySelector('[data-a]'));f&&f.focus({preventScroll:!!foc,focusVisible:I.mode!=='key'||undefined});if(!o.keep)snd.play('ok')}
export const press=(a,v)=>H&&H[a]&&H[a](v);
export function close(){if($('panel').hidden)return;$('panel').hidden=true;$('panel').innerHTML='';H=null;snd.play('no');const c=last;last=null;$('c').focus({preventScroll:true});c&&c()}
export const onClose=f=>last=f;
export const back=()=>{if(!$('talk').hidden){talkBack?.();return}if(!$('panel').hidden&&closer)closer()};
$('panel').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&H){const f=H[b.dataset.a];f&&f(b.dataset.v,b,e)}else if(e.target===$('panel')&&closer)closer()});
$('panel').addEventListener('input',e=>{const a=e.target.dataset.i;if(a&&H&&H[a])H[a](e.target.value,e.target)});
export const card=(title,body,o={})=>`<div class="card ${o.cls||''}" style="${o.c?'--hc:'+o.c:''}"><header><h2>${title}${o.sub?`<p style="font-family:Cabin">${o.sub}</p>`:''}</h2>${o.gold!==undefined?`<div class="pill">${coin}<span>${fmt(o.gold)}</span></div>`:''}${o.nox?'':'<button class="x" data-a="x" aria-label="Close">×</button>'}</header>${o.tabs?`<div class="tabs">${o.tabs.map(([k,n])=>`<button data-a="tab" data-v="${k}" class="${k===o.tab?'on':''}">${n}</button>`).join('')}</div>`:''}<div class="body">${body}</div></div>`;
// ---- talking. say({id,name,text,opts:[[label,fn]],lv}) resolves when finished
let talkBack=null,typ=null,SP=24;export const speed=v=>{SP=+v===0?1:+v===2?10:24};
export function say(o){return new Promise(res=>{const t=$('talk'),done=v=>{clearInterval(typ);t.hidden=true;talkBack=null;$('c').focus({preventScroll:true});res(v)};const ops=o.opts||[['Go on',0]];
  t.innerHTML=`${(o.pic||o.id)&&!o.bare?`<div class="pic"><img alt="" src="${o.pic||face(o.id)}"></div>`:'<div></div>'}<div class="tx"><h3>${o.lv!==undefined?`<span class="lv">${[0,1,2,3,4].map(i=>`<i class="lf ${i<o.lv?'y':''}"></i>`).join('')}</span>`:''}${esc(o.name||'')}</h3><p ${o.bare?'hidden':''}></p><div class="op">${ops.map((q,i)=>`<button class="btn ${i&&i===ops.length-1?'alt':''}" data-i="${i}">${esc(q[0])}</button>`).join('')}</div></div>`;t.hidden=false;
  const p=t.querySelector('p');let n=0;clearInterval(typ);typ=setInterval(()=>{n+=SP===1?999:2;p.textContent=o.text.slice(0,n);if(n%6===0&&o.id)snd.play('talk',FOLK[o.id]?.look.tall<.9?1.5:1);if(n>=o.text.length)clearInterval(typ)},SP);
  const born=performance.now();t.onclick=e=>{const b=e.target.closest('[data-i]');if(n<o.text.length&&(!b||performance.now()-born<350)){n=o.text.length;p.textContent=o.text;return}if(b)done(ops[b.dataset.i][1])};talkBack=()=>done(ops.at(-1)[1]);t.querySelector('.btn').focus({preventScroll:true,focusVisible:I.mode!=='key'||undefined})})}
// ---- arrow keys and controller move between buttons by where they are on screen
const roots=()=>!$('talk').hidden?$('talk'):!$('panel').hidden?$('panel'):!$('make').hidden?$('make'):!$('title').hidden?$('title'):null;
export function nav(k,v){const r=roots();if(!r)return;if(k==='scroll'){const b=r.querySelector('.body');if(b)b.scrollTop+=v*900;return}if(k==='back'){back();return}
  const L=[...r.querySelectorAll('button:not(:disabled),input,select')].filter(e=>e.offsetParent!==null),a=L.includes(document.activeElement)?document.activeElement:null;
  if(k==='ok'){if(a&&a.tagName==='SELECT'){a.selectedIndex=(a.selectedIndex+1)%a.options.length;a.dispatchEvent(new Event('input',{bubbles:true}));return}(a||L[0])?.click();return}
  if(k==='lb'||k==='rb'){const t=[...r.querySelectorAll('.tabs button')],i=t.findIndex(e=>e.classList.contains('on'));if(t.length)t[(i+(k==='rb'?1:-1)+t.length)%t.length].click();return}
  if(!['up','down','left','right'].includes(k))return;if(!a){L[0]?.focus({focusVisible:true});return}
  if(a.type==='range'&&(k==='left'||k==='right')){a.value=+a.value+(k==='right'?1:-1)*(+a.step||1);a.dispatchEvent(new Event('input',{bubbles:true}));return}
  const q=a.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2;let bs=null,bd=1e9;for(const e of L){if(e===a)continue;const s=e.getBoundingClientRect(),x=s.left+s.width/2-cx,y=s.top+s.height/2-cy,[m,o]=k==='up'?[-y,x]:k==='down'?[y,x]:k==='left'?[-x,y]:[x,y];if(m<6)continue;const ov=k==='up'||k==='down'?Math.max(0,Math.abs(o)-(s.width+q.width)/2):Math.max(0,Math.abs(o)-(s.height+q.height)/2);const d=m+ov*3+Math.abs(o)*.2;if(d<bd){bd=d;bs=e}}
  if(bs){bs.focus({focusVisible:true});bs.scrollIntoView({block:'nearest'});snd.play('move')}}
