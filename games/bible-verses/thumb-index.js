// The thumb index: the notches cut into the edge of a printed Bible, so a thumb can open it at the right part.
// Each one opens a part of the Bible and lists its books; choosing a book uses the same picker as before. Produced by Jack Orville Rose Jr.
const PARTS=[['Law',5],['History',12],['Poetry',5,'Poetry and Wisdom'],['Prophets',5,'The Major Prophets'],['The Twelve',12,'The Twelve Minor Prophets'],['Gospels',4,'The Gospels'],['Acts',1],['Paul',13,'The Letters of Paul'],['Letters',8,'The Other Letters'],['Revelation',1]];
const pick=document.querySelector('#book-select'),browse=document.querySelector('.browse');
function build(){
  const books=[...pick.options].filter(o=>o.value).map(o=>o.value).slice(0,66);if(books[0]!=='Genesis'||books[65]!=='Revelation'||document.querySelector('#thumbs'))return;
  const nav=document.createElement('nav');nav.id='thumbs';nav.setAttribute('aria-label','Parts of the Bible');
  const list=document.createElement('div');list.id='thumb-books';list.hidden=true;list.setAttribute('role','group');
  let at=0;const parts=PARTS.map(([name,n,long])=>{const p={name,long:long||(n>1?'Books of '+name:name),books:books.slice(at,at+=n)};
    const b=p.b=document.createElement('button');b.type='button';b.textContent=name;if(n>1)b.setAttribute('aria-expanded','false');b.onclick=()=>n>1?toggle(p):open(p.books[0]);nav.append(b);return p});
  let cur=null;
  const close=back=>{if(!cur)return;cur.b.setAttribute('aria-expanded','false');if(back)cur.b.focus();cur=null;list.hidden=true};
  const open=v=>{close();pick.value=v;pick.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('.reading')?.scrollIntoView({block:'start'})};
  function toggle(p){if(cur===p)return close(true);close();cur=p;p.b.setAttribute('aria-expanded','true');list.setAttribute('aria-label',p.long);list.replaceChildren();
    const h=document.createElement('h3');h.textContent=p.long;list.append(h);for(const v of p.books){const b=document.createElement('button');b.type='button';b.textContent=v;if(v===pick.value)b.setAttribute('aria-current','true');b.onclick=()=>open(v);list.append(b)}
    list.hidden=false;const r=p.b.getBoundingClientRect(),n=nav.getBoundingClientRect(),h2=list.offsetHeight;list.style.top=list.style.left='';
    if(getComputedStyle(nav).position==='fixed'){list.style.top=Math.max(12,Math.min(innerHeight-h2-12,r.top+r.height/2-h2/2))+'px';list.style.left=n.left-list.offsetWidth-10+'px'}else{list.style.top=r.bottom+scrollY+8+'px';list.style.left=Math.max(10,Math.min(innerWidth-list.offsetWidth-10,r.left))+'px'}
    list.querySelector('[aria-current]')?.focus()||list.querySelector('button').focus()}
  document.addEventListener('keydown',e=>{if(!cur)return;if(e.key==='Escape')close(true);const d=e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0;if(d&&list.contains(document.activeElement)){e.preventDefault();const L=[...list.querySelectorAll('button')];L[(L.indexOf(document.activeElement)+d+L.length)%L.length].focus()}});
  document.addEventListener('pointerdown',e=>{if(cur&&!list.contains(e.target)&&!nav.contains(e.target))close()});
  addEventListener('resize',()=>close());
  const mark=()=>parts.forEach(p=>p.b.classList.toggle('here',p.books.includes(pick.value)));pick.addEventListener('change',()=>setTimeout(mark));new MutationObserver(mark).observe(document.querySelector('#selected-chapter'),{childList:true,subtree:true});mark();
  browse.before(nav);document.body.append(list)}
build();new MutationObserver(build).observe(pick,{childList:true,subtree:true});
