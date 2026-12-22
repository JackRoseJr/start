/* Hollow Woods 3: save codes. One code carries progress, records, memories and settings between browsers; codes from version 2 still work. */
window.HWBackup=(()=>{const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const KEYS=['jorj','jorj-seen','jorj-fx','jorj-hw-opt','jorj-best','jorj-snd','jorj-mem','jorj-night','jorj-known'];
function fnv(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(16).padStart(8,'0')}
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const ub64=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
async function pipe(by,C,f){const s=new C(f),w=s.writable.getWriter();w.write(by);w.close();return new Uint8Array(await new Response(s.readable).arrayBuffer())}
async function mk(){const o={};for(const k of KEYS){const v=LS.get(k);if(v!=null)o[k]=v}const j=JSON.stringify({v:1,t:Date.now(),k:o}),raw=new TextEncoder().encode(j);let pre='HW1',body=raw;
 try{if(typeof CompressionStream!='undefined'){const z=await pipe(raw,CompressionStream,'deflate-raw');if(z.length<raw.length){pre='HW2';body=z}}}catch(e){}return pre+'.'+b64(body)+'.'+fnv(j)}
function ok(k,v){if(typeof v!='string'||v.length>20000)return false;if(k=='jorj')return /^\d{1,2}$/.test(v)&&+v<=NL;if(k=='jorj-seen'||k=='jorj-snd')return v=='0'||v=='1';if(k=='jorj-night')return /^\d{1,7}$/.test(v);if(k=='jorj-fx')return /^\d,\d$/.test(v);
 try{const o=JSON.parse(v);return !!o&&typeof o=='object'}catch(e){return false}}
async function parse(txt){const p=String(txt).replace(/\s+/g,'').split('.');if(p.length!==3||(p[0]!='HW1'&&p[0]!='HW2'))return{err:'That does not look like a backup code from this game.'};
 let by;try{by=ub64(p[1]);if(p[0]=='HW2')by=await pipe(by,DecompressionStream,'deflate-raw')}catch(e){return{err:'The code could not be read. It may be cut off.'}}
 const j=new TextDecoder().decode(by);if(fnv(j)!==p[2])return{err:'Checksum mismatch: the code is damaged or was edited.'};
 let o;try{o=JSON.parse(j)}catch(e){return{err:'The backup data is not valid.'}}if(!o||o.v!==1||!o.k)return{err:'The backup data is not valid.'};
 const ks=[];for(const k in o.k){if(KEYS.indexOf(k)<0)continue;if(!ok(k,o.k[k]))return{err:'"'+k+'" in this code is not valid, so nothing was changed.'};ks.push(k)}
 if(!ks.length)return{err:'This code contains no saves.'};return{ks,k:o.k}}
function apply(r){const pre={};for(const k of KEYS){const v=LS.get(k);if(v!=null)pre[k]=v}LS.set('jorj-prebackup',JSON.stringify(pre));for(const k of KEYS){if(r.ks.indexOf(k)>=0)LS.set(k,r.k[k]);else if(k!='jorj-snd')try{localStorage.removeItem(k)}catch(e){}}}
function undo(){try{const pre=JSON.parse(LS.get('jorj-prebackup'));if(!pre)return false;for(const k of KEYS)if(pre[k]!=null)LS.set(k,pre[k]);else try{localStorage.removeItem(k)}catch(e){}localStorage.removeItem('jorj-prebackup');return true}catch(e){return false}}
const $=i=>document.getElementById(i),md=$('hwm'),ta=$('hwta'),ms=$('hwms'),b1=$('hw1'),b2=$('hw2'),b4=$('hw4');
function close(){md.classList.remove('on');document.activeElement&&document.activeElement.blur()}
function open(mode){md.classList.add('on');ms.textContent='';b4.hidden=true;
 if(mode=='export'){$('hwt').textContent='Your save code';$('hwp').textContent='It holds your progress, records, memories and settings. Paste it into this game in any browser to carry on there.';ta.readOnly=true;ta.value='';b1.textContent='Copy';b2.textContent='I have a code';mk().then(c=>{ta.value=c});
  b1.onclick=async()=>{ta.select();try{await navigator.clipboard.writeText(ta.value)}catch(e){document.execCommand&&document.execCommand('copy')}ms.textContent='Copied.'};b2.onclick=()=>open('import')}
 else{$('hwt').textContent='Use a save code';$('hwp').textContent='Paste a code. It is checked first, and what you have now is kept so you can undo.';ta.readOnly=false;ta.value='';ta.focus();b1.textContent='Use this code';b2.textContent='Show my code';b4.hidden=!LS.get('jorj-prebackup');
  b1.onclick=async()=>{const r=await parse(ta.value);if(r.err){ms.textContent=r.err;return}apply(r);ms.textContent='Done. Reloading.';setTimeout(()=>location.reload(),500)};b2.onclick=()=>open('export');b4.onclick=()=>{if(undo()){ms.textContent='Put back. Reloading.';setTimeout(()=>location.reload(),500)}else ms.textContent='Nothing to undo.'}}
 $('hw3').onclick=close}
addEventListener('keydown',e=>{if(md.classList.contains('on')&&e.key=='Escape')close()});
return{make:mk,parse,apply,open}})();
