// ---------- pixel art: the world is painted small dot by dot with a fixed set of colours (see 7d_sharp.js for the fine detail) ----------
const PAL=('2b1b2b 43293a 120c1e 1d1630 241a38 3a3150 51466a 6d6388 8f86a8 b3abc4 d8d0e0 4a2b26 6b4030 8a5a38 ab7646 cc9a5e e4bd80 f2dcae fbf0d0 fffaec 8d5a3f b87a52 d99c70 f0c196 '+
 '3f5a34 56763a 6f9342 8fb04e afc864 cfdd86 7a2e22 a8402a cc5e2c e6883a f2b04a f8d472 8a2433 c03a36 e2573f f28a6a a87422 d69a32 f0c04e ffe08a 1f4a5c 2f7484 4a9ca4 7cc4c0 b8e6dc '+
 '27386a 3f5f9c 5f8fcc 94bfe8 cfe9f5 2a2448 3c3566 544e86 7470a8 9a98c8 c2c2e2 6a2f5c 9c4a80 c98bd8 e8bcd8 2f5a4a 5a8f6a 8fd0a8 c99a58 dfb872 eed394 7a5f50 9a7d68 bda088 6f7350 85885c 5f5558 857a78 a39a96 82a549 9abb56 b0957a cbb096 e6ca88 f5e0ac 9a8b52 48673a 453b5d 5f5479 7e7498 a198b6 c6bdd2 d4491d ffd66b 33241f 5b3a28 000000 4c4038').split(' ').map(h=>[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4),16)]);
const makeLUT=(()=>{const lab=(r,g,b)=>{const f=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4};r=f(r);g=f(g);b=f(b);const l=Math.cbrt(.4122*r+.5363*g+.0515*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),s=Math.cbrt(.0883*r+.2817*g+.63*b);return[.2105*l+.7936*m-.0041*s,1.978*l-2.4286*m+.4506*s,.0259*l+.7828*m-.8087*s]};
  return extra=>{const PAL2=PAL.concat(extra),P=PAL2.map(c=>lab(...c)),t=new Uint32Array(32768);for(let i=0;i<32768;i++){const r=(i>>10)*8+4,g=(i>>5&31)*8+4,b=(i&31)*8+4,q=lab(r,g,b);let bi=0,bd=9;for(let k=0;k<P.length;k++){const d=(P[k][0]-q[0])**2+1.4*((P[k][1]-q[1])**2+(P[k][2]-q[2])**2);if(d<bd){bd=d;bi=k}}t[i]=255<<24|PAL2[bi][2]<<16|PAL2[bi][1]<<8|PAL2[bi][0]}return t}})();
let LUT=makeLUT([]);const LUT0=LUT,LUTS={};
function snap(g,w,h){const im=g.getImageData(0,0,w,h),d=new Uint32Array(im.data.buffer);for(let i=0;i<d.length;i++){const c=d[i];if(c>>>24<128){d[i]=0;continue}d[i]=LUT[(c&248)<<7|(c>>>11&31)<<5|c>>>19&31]}g.putImageData(im,0,0)}
function snapPart(g,x,y,w,h){const im=g.getImageData(x,y,w,h),d=new Uint32Array(im.data.buffer);for(let i=0;i<d.length;i++){const c=d[i];d[i]=LUT[(c&248)<<7|(c>>>11&31)<<5|c>>>19&31]}g.putImageData(im,x,y)}
// the Hush: every colour becomes a step on one lavender ramp
const RAMPV='1d1630 2a2448 3a3150 453b5d 51466a 5f5479 6d6388 7e7498 8f86a8 a198b6 b3abc4 c6bdd2'.split(' ').map(h=>[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4),16)]);
// each level adds its own few shades to the colour set, so its stone stays clean
const rampOf=t=>{const c=mix(t[0],'#6d6388',.45),o=[];for(let i=0;i<12;i++)o.push(hx(i<5.5?mix('#191028',c,i/5.5):mix(c,'#e8def2',(i-5.5)/5.5)));return o};
function roomColours(){if(R.over){LUT=LUT0;return}const t=th(),k=(R.A.theme||(R.opt.cave?'cave':'house'))+(R.hush?1:0);if(!LUTS[k]){const e=[];for(const d of[.12,.24])e.push(hx(dk(t[0],d)));for(const l of[0,.08,.16])e.push(hx(lt(t[0],l)));e.push(hx(t[1]),hx(t[2]),hx(lt(t[2],.12)),hx(lt(t[2],.3)),hx(t[3]),hx(dk(t[3],.1)),hx(dk(t[3],.3)),hx(lt(t[3],.12)),hx(lt(t[3],.25)));if(R.hush)e.push(...rampOf(t));LUTS[k]=makeLUT(e)}LUT=LUTS[k]}
function hushTone(g,w,h,RAMP=RAMPV){const im=g.getImageData(0,0,w,h),d=im.data;for(let i=0;i<d.length;i+=4){const l=(d[i]*.3+d[i+1]*.55+d[i+2]*.15)/255,c=RAMP[clamp(floor(l*11.5-1.2),0,11)];d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]}g.putImageData(im,0,0)}
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)], mix=(a,b,t)=>{const p=hx(a),q=hx(b);return'#'+p.map((v,i)=>round(lerp(v,q[i],t)).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.25)=>mix(c,'#2b1b3b',t), lt=(c,t=.25)=>mix(c,'#fff2d0',t);
// smooth noise for ground and leaves
const hsh=(x,y,s=0)=>{let h=(x*374761393+y*668265263+s*982451653)|0;h=(h^h>>>13)*1274126177|0;return((h^h>>>16)>>>0)/4294967296};
function vn(x,y,s){const a=floor(x),b=floor(y),u=x-a,v=y-b,f=t=>t*t*(3-2*t);return lerp(lerp(hsh(a,b,s),hsh(a+1,b,s),f(u)),lerp(hsh(a,b+1,s),hsh(a+1,b+1,s),f(u)),f(v))}
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16-.47);

// ----- sprites drawn by hand, one letter per pixel -----
function spr(rows,pal,flip){const h=rows.length,w=max(...rows.map(r=>r.length)),c=mk(w,h),g=c.getContext('2d');rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const k=pal[r[x]];if(k){g.fillStyle=k;g.fillRect(flip?w-1-x:x,y,1,1)}}});return c}
// dots per art unit, sizes in art units, and snapping to whole dots
const uw=c=>c.width/(c.d||1),uh=c=>c.height/(c.d||1),sn=v=>round(v*HK)/HK;
// whole-number sizes stay dot-sharp, anything else is scaled smoothly
const smooth=(g,r)=>{g.imageSmoothingEnabled=abs(r-round(r))>.02||r<.5};
let put=function(g,c,x,y,s=1){const k=g===C?HK:SC;smooth(g,3*s*k/(c.d||1));g.drawImage(c,round(x*k)/k,round(y*k)/k,uw(c)*3*s,uh(c)*3*s)}
const HEAD={
 front:['....oo.oo.oo....','...ohhohhohho...','..ohhHhhHhhhho..','..ohHhhhhhhhho..','.ohhhhhhhhhhhho.','.ohhshhsshhshho.','.ohsssssssssSho.','.ohssessssessho.','.oSssessssessSo.','..obssssssssbo..','..oSssssssssSo..','...oSSssssSSo...','....oooooooo....'],
 side:['....oo.oo.oo....','...ohhohhohho...','..ohHhhHhhhhho..','.ohhhhhhhhhhho..','.ohhhhhhhhhsso..','.ohhhhhhshssso..','.ohhhhhsssesso..','.ohhhhSsssesso..','..ohhsSssssbsso.','..oohSsssssssо..','...ooSSssssso...','....ooooooooo...','................'],
 back:['....oo.oo.oo....','...ohhohhohho...','..ohhHhhHhhhho..','..ohHhhhhhhhho..','.ohhhhhhhhhhhho.','.ohhHhhhhhHhhho.','.ohhhhhhhhhhhho.','.ohhhhhhhhhhhho.','.ohhhdhhhhdhhho.','..ohhhdhhdhhho..','..ohdhhhhhhdho..','...ohddhhddho...','....oooooooo....']};
const SMOOTH=['....oooooooo....','...ohhhhhhhho...','..ohhHHHhhhhho..','..ohHhhhhhhhho..'];
const HOODF=['.ohhhhhhhhhhhho.','.ohhsssssssshho.','.ohhsesssseshho.','.ohhsesssseshho.','..ohttttttttho..','..ohhtttttthho..','...ohhhhhhhho...'];
const HOODS=['.ohhhhhhhhhhho..','.ohhhhhhsssso...','.ohhhhhhssesо...','.ohhhhhhssesо...','..ohhhhttttto...','..ohhhhttttо....','...ohhhhhhо.....'];
const BONEF=['.ohsssssssssSho.','.ohsoossssoosho.','.ohsoossssoosho.','.oSssssoossssSo.','..ossssssssssо..','..oSsosososSSo..','...oSssssssSo...'];
const BODY={
 front:['...orrrrrrrro...','..ocrRRRRRRrco..','.ottcaaaaaactto.','.ottcaaaaaactto.','.ossoaaaaaaosso.','..oocaaaaaacoo..','...occcccccco...','...ollloolllo...','...okkkookkko...','...oooo..oooo...'],
 side:['..orrrrrrrro....','.orRooRRRRro....','..oroccttcao....','...occcttcao....','...occcttcao....','...occcssoao....','...occcoocco....','....ollllllo....','....okkkkkko....','....oooooooo....'],
 back:['...orrrrrrrro...','..ocrRRRRRRrco..','.ottccaccaccto..','.ottcccaacccto..','.ossocccccco sso','..ooccaccaccoo..','...occcccccco...','...ollloolllo...','...okkkookkko...','...oooo..oooo...']};
BODY.back[2]='.ottcaccccactto.';BODY.back[3]='.ottccaccacctto.';BODY.back[4]='.ossoccaaccosso.';
const STEP={front:[['...olllookkko...','...okkko.oooo...','...oooo.........'],['...okkkoolllo...','...oooo.okkko...','.........oooo...']],side:[['...olllolllo....','..okkko.okkko...','..oooo...oooo...'],['....ollllllo....','....okkkkko.....','....ooooooo.....']]};STEP.back=STEP.front;
const ROBE={
 front:['...otttttttto...','..occcttttccco..','.occcccttccccco.','.occcccttccccco.','.ossoccccccosso.','..ooccccccccoo..','..odccccccccdo..','..odccdccdccdo..','.oddccdccdccddo.','.oooooooooooooo.'],
 side:['....otttttto....','...occccttco....','...occcttcco....','...occcttcco....','...occcssoco....','...occcoocco....','..odcccccccdo...','..odccdccdcdo...','.oddccdccdcddo..','.ooooooooooooo..'],
 back:['...otttttttto...','..occccccccccо..','.occcccccccccco.','.occcccccccccco.','.ossoccccccosso.','..ooccccccccoo..','..odccccccccdo..','..odccdccdccdo..','.oddccdccdccddo.','.oooooooooooooo.']};
for(const S of[HEAD,BODY,ROBE])for(const k in S)S[k]=S[k].map(r=>r.replace(/о/g,'o'));for(const A of[HOODF,HOODS,BONEF])A.forEach((r,i)=>A[i]=r.replace(/о/g,'o'));
const pcache={};
function pSprite(L,dir,fr,coat){const k=[L.id||(L.id=++pSprite.n),dir,fr,coat|0].join();if(pcache[k])return pcache[k];
  const v=dir===2?'back':dir===0?'front':'side',c0=L.coat,o=L.stone?dk(L.coat,.6):'#2b1b2b';
  const pal={o,h:L.hair,H:lt(L.hair,.3),d:0,s:L.skin,S:dk(L.skin,.22),e:'#2c1b2c',b:mix(L.skin,'#e2573f',.35),r:L.scarf||L.trim,R:L.scarf?lt(L.scarf,.25):L.trim,c:c0,a:L===LOOK.hero||L.base?(coat?c0:'#6b4030'):lt(c0,.12),t:L.trim,l:L.legs||'#43293a',k:dk(L.legs||'#43293a',.45),w:'#fffaec'};
  let head=HEAD[v].slice();if(!L.mess)head.splice(0,4,...SMOOTH);
  if(L.hood){head.splice(0,4,...SMOOTH);if(v==='front')head.splice(5,7,...HOODF);if(v==='side')head.splice(5,7,...HOODS)}
  if(L.skull&&v!=='back')head.splice(5,7,...BONEF);
  let body=(L.skirt?ROBE:BODY)[v].slice();if(fr&&!L.skirt)body.splice(7,3,...STEP[v][fr-1]);if(L.skirt&&fr===1){body[9]=body[9].replace('.oo','..o')}
  const W1=22,H1=36,cv=mk(W1,H1),g=cv.getContext('2d'),f=dir===1,oy=H1-22+(fr===1?0:0),hb=fr===1?1:0;
  const layer=(rows,y,p)=>rows.forEach((r,j)=>{for(let x=0;x<r.length;x++){const q=p[r[x]];if(q){g.fillStyle=q;g.fillRect((f?15-x:x)+3,y+j,1,1)}}});
  const pb=Object.assign({},pal,{d:dk(c0,.28)}),ph=Object.assign({},pal,{d:dk(L.hair,.3)});
  layer(body,oy+12,pb);layer(head,oy+hb-(fr?1:0),ph);
  const hy=oy+hb-(fr?1:0);
  if(L.bun)layer(v==='side'?['..ooo...........','.ohHho..........','.ohhho..........','..ooo...........']:['......oooo......','.....ohHhho.....','.....ohhhho.....'],hy-(v==='side'?-1:2),ph);
  if(L.beard&&v!=='back')layer(v==='front'?['..oghhssgghgo..','..oghhhhhhhgo...','...ohhhhhhho....']&&['..ohhsoosshho...'.padEnd(16,'.')].concat(['..ohhhhhhhhhho..','..ohHhhhhhhhho..','...ohhhhhhhho...','....oohhhhoo....']).slice(1):['.....ohhhhhho...','......ohhhhho...','.......ohhho....'],hy+(v==='front'?10:9),ph);
  if(L.tallhat)layer(['....oooooooo....','....oxXxxxxo....','....oxXxxxxo....','....oxxxxxxo....','....ottttttо....'.replace('о','o'),'..oxxxxxxxxxxo..','...oooooooooo...'],hy-5,Object.assign({},ph,{x:'#2a2448',X:'#544e86'}));
  if(L.wrap)layer(['...ttt.....tt...','................','.....tttttt.....','................','................','................','................','.tt.tt..tt.tt...','................','..tt..tttt..t...'],oy+6,{t:dk(c0,.45)});
  return pcache[k]=fine(cv,L)}
pSprite.n=0;
LOOK.hero.mess=1;for(const k of['wendel','bram','gorse','red','blue'])LOOK[k].mess=k==='red';
const HCP=HC;HCP.forEach(l=>{l.base=1});
person=function(g,x,y,L,o={}){if(L.kettle||L.keg)return personV(g,x,y,L,o);const s=L.big&&L.big>=1.4?L.big/1.0:1,fr=o.w?[1,0,2,0][floor(o.w/1.6)%4]:0,c=pSprite(L,o.dir||0,fr,o.coat);
  if(!o.noshadow){g.beginPath();g.ellipse(sn(x),sn(y)-1,23*s,6*s,0,0,TAU);fillc(g,'rgba(43,27,59,.38)')}
  const px=sn(x),py=sn(y-(o.z||0));
  if(o.behind){g.save();g.translate(px,py-3);o.behind(g);g.restore()}
  const S2=s>1?s:L.big&&L.big<.9?.82:1,wd=sn(uw(c)*S2*3),ht=sn(uh(c)*S2*3),_=smooth(g,wd*HK/c.width);g.drawImage(c,sn(px-wd/2),py-ht+3,wd,ht);
  if(L.spear&&!o.nospear){const f=o.dir===1?-1:1,sx=px+f*24;box(g,sx-1,py-60,3,57,0,'#8a5a38');box(g,sx+2,py-60,2,57,0,'#4a2b26');g.fillStyle='#2b1b2b';g.fillRect(sx-4,py-75,12,18);g.fillStyle='#d8d0e0';g.fillRect(sx-1,py-75,6,15);g.fillStyle='#fffaec';g.fillRect(sx-1,py-72,3,9)}
  if(o.sleep){g.fillStyle='#2b1b2b'}
  if(o.front){g.save();g.translate(px,py-3);o.front(g);g.restore()}};

// ----- trees and bushes: lumps of leaves lit from the upper left -----
const LEAFP=[['#7a2e22','#a8402a','#cc5e2c','#e6883a','#f2b04a'],['#a8402a','#cc5e2c','#e6883a','#f2b04a','#f8d472'],['#5b2430','#8a2433','#c03a36','#e2573f','#f28a6a'],['#3f5a34','#56763a','#6f9342','#8fb04e','#afc864'],['#8a5a38','#a87422','#d69a32','#f0c04e','#ffe08a']];
tree=function(g,x,y,s,q){const c=leafy('tree',[0,1,2,4,1,0,3][floor(q()*7)],floor(q()*5));g.beginPath();g.ellipse(x,y,35,9,0,0,TAU);fillc(g,SHD());put(g,c,x-48,y-108)};
const SHD=()=>R.hush?'rgba(43,27,59,.35)':({sand:'#cc9a5e',ochre:'#c99a58',rock:'#9a7d68',marsh:'#6f7350',wood:'#48673a'}[R.opt.b]||'#6f9342');
// ----- small things -----
const ROCKS=['.....oooooo....','...oolllllmoo..','..ollwwllmmmmo.','.ollwwlllmmmmdo','.olllllmmmmmddo','olllllmmmmmmddo','ollllmmmmmmdddo','olllmmmmmdmdddo','olmmmmmmddddddo','ommmmmdddddddeo','.omdddddddeeeo.','..ooeeeeeeooo..','....ooooooo....'];
const POTS=['....oooooo....','...ohkkkkho...','...oooooooo...','..ollmmmmmdo..','.ollwmmmmmmdo.','.olwwmmmmmmdo.','ollwmmmmmmmddo','ozzyzzzzzyzzeo','olmmmmmmmmmddo','olmmmmmmmmdddo','.ommmmmmmdddo.','..ommmmdddeo..','...oooooooo...'];
const CHESTC=['..oooooooooooo..','.ollllllllllllo.','ollmmmmmmmmmmddo','olmzmmzmmzmmzddo','olmmmmmggmmmmddo','oggggggGGggggggo','oooooooGkooooooo','olmmmmmGkmmmmddo','olmmmmmggmmmmddo','omzmmzmmmzmmzddo','ommmmmmmmmmmdddo','oggggggggggggggo','oooooooooooooooo'];
const CHESTO=['..oooooooooooo..','.omddddddddddmo.','omddddddddddddmo','oggggggggggggggo','okkkkkkkkkkkkkko','okkkkkkkkkkkkkko','oggggggggggggggo','olmmmmmggmmmmddo','olmmmmmggmmmmddo','omzmmzmmmzmmzddo','ommmmmmmmmmmdddo','oggggggggggggggo','oooooooooooooooo'];
const CH={o:'#2b1b2b',l:'#e4bd80',m:'#cc9a5e',d:'#8a5a38',z:'#ab7646',g:'#d69a32',G:'#ffe08a',k:'#33241f'};
const SP={};let S_=(n,f)=>SP[n]||(SP[n]=f());
rock=function(g,X,Y,c){const k=c[0];put(g,S_('rock'+k,()=>spr(ROCKS,{o:'#2b1b2b',l:c[1],w:lt(c[1],.5),m:c[0],d:mix(c[0],c[2],.6),e:c[2]})),X+3,Y+6)};
const DV={chest:DRAW.chest};
DRAW.chest=function(e){box(C,e.x-24,e.y+3,48,6,0,'rgba(43,27,59,.35)');put(C,S_(e.open?'co':'cc',()=>spr(e.open?CHESTO:CHESTC,CH)),e.x-24,e.y-33)};
const BIGP=Object.assign({},CH,{l:'#f28a6a',m:'#c03a36',d:'#8a2433',z:'#a8402a'});
DRAW.big=function(e){box(C,e.x-42,e.y+3,84,6,0,'rgba(43,27,59,.35)');const c=S_(e.open?'bo':'bc',()=>{const s=spr(e.open?CHESTO:CHESTC,BIGP),w=mk(26,18),g=w.getContext('2d');const row=(sx,sy,sw,sh,dx,dy,dw,dh)=>g.drawImage(s,sx,sy,sw,sh,dx,dy,dw,dh);g.imageSmoothingEnabled=false;row(0,0,5,13,0,0,5,13);for(let i=0;i<8;i++)row(3,0,1,13,5+i,0,1,13);row(6,0,4,13,11,0,4,13);for(let i=0;i<8;i++)row(3,0,1,13,15+i-0,0,1,13);row(11,0,5,13,21,0,5,13);const u=mk(26,18),q=u.getContext('2d');q.drawImage(w,0,0,26,6,0,0,26,6);q.drawImage(w,0,1,26,3,0,3,26,3);q.drawImage(w,0,4,26,5,0,6,26,5);q.drawImage(w,0,7,26,3,0,11,26,3);q.drawImage(w,0,9,26,4,0,14,26,4);return u});put(C,c,e.x-39,e.y-45)};
const tallV=tall;
tall=function(g,c,X,Y,q,x,y){
  if(c==='t'){if(R.over){const s=R.opt.b==='sand'?3:R.opt.b==='marsh'?3:[4,0,1,2][(x*3+y)%4];box(g,X+3,Y+39,42,6,0,SHD());put(g,leafy('bush',s,(x+y)%4),X-3,Y-3)}else{box(g,X+6,Y+39,39,6,0,'rgba(43,27,59,.35)');put(g,S_('pot',()=>spr(POTS,{o:'#2b1b2b',h:'#cc9a5e',k:'#33241f',l:'#f28a6a',w:'#f0c196',m:'#cc5e2c',d:'#a8402a',e:'#7a2e22',z:'#f2dcae',y:'#e4bd80'})),X+3,Y+3)}return}
  if(c==='o'&&!R.over){const t=th();blockP(g,X,Y,t[3],t[2]);return}
  if(c==='O'||c==='B'){const up=cls(c)==='solid',k=c==='O'?['#e6883a','#f8d472','#a8402a']:['#5f8fcc','#cfe9f5','#27386a'];if(up)blockP(g,X,Y,k[2],k[0],k[1]);else{px(g,X,Y,2,4,12,9,'#2b1b2b');px(g,X,Y,3,5,10,7,k[2]);px(g,X,Y,4,6,8,5,k[0]);px(g,X,Y,4,6,8,1,k[1])}return}
  if(c==='G'){box(g,X+6,Y+39,39,6,0,SHD());put(g,S_('grave',()=>spr(['...oooooo...','..ollllmmo..','.ollmmmmmdo.','ollmmmmmmddo','olmddddmmddo','olmmmmmmmddo','olmdddmmmddo','olmmmmmmmddo','olmddddmmddo','olmmmmmmmddo','olmmmmgmmddo','ogmmmmggmdgo','oggooooogggo'],{o:'#2b1b2b',l:'#d8d0e0',m:'#b3abc4',d:'#8f86a8',g:'#6f9342'})),X+6,Y+3);return}
  tallV(g,c,X,Y,q,x,y)};
const px=(g,X,Y,x,y,w,h,c)=>{const q=Z>1?2/3:1;if(h===1&&w>2){h=q;if(y>=14)y+=1-q}else if(w===1&&h>2){w=q;if(x>=14)x+=1-q}g.fillStyle=c;g.fillRect(X+x*3,Y+y*3,w*3,h*3)};
let blockP=function(g,X,Y,face,topc,hi){px(g,X,Y,2,14,14,2,'rgba(43,27,59,.35)');px(g,X,Y,0,-2,16,17,'#2b1b2b');px(g,X,Y,1,9,14,5,face);px(g,X,Y,1,9,14,1,lt(face,.2));px(g,X,Y,1,13,14,1,dk(face,.3));px(g,X,Y,7,10,1,3,dk(face,.3));px(g,X,Y,1,-1,14,9,topc);px(g,X,Y,1,-1,14,1,hi||lt(topc,.3));px(g,X,Y,1,-1,1,9,hi||lt(topc,.3));px(g,X,Y,14,0,1,8,dk(topc,.3));px(g,X,Y,2,7,13,1,dk(topc,.3));px(g,X,Y,4,2,8,3,lt(topc,.12))}
// ----- ground outside, pixel by pixel -----
const GP={wood:['#6f9342','#5f8239','#82a549','#cc9a5e','#8a5a38','#e4bd80'],field:['#8fb04e','#82a549','#9abb56','#e4bd80','#ab7646','#f2dcae'],town:['#8fb04e','#82a549','#9abb56','#dfb872','#ab7646','#f2dcae'],marsh:['#85885c','#6f7350','#6f9342','#bda088','#7a5f50','#d8c0a0'],rock:['#bda088','#b0957a','#cbb096','#e4bd80','#9a7d68','#f2dcae'],water:['#8fb04e','#82a549','#9abb56','#dfb872','#ab7646','#eed394'],sand:['#eed394','#e6ca88','#f5e0ac','#fbf0d0','#dfb872','#fffaec'],ochre:['#dfb872','#c99a58','#eed394','#f2dcae','#ab7646','#fbf0d0']};
const TUFT=[['.a.a.','aabaa','.bbb.'],['a..a','.ab.','.bb.'],['..a..','a.a.a','.bab.'],['.a.','aba']];
groundOver=function(g,q){const b=R.opt.b||'field';Z===1?groundPix(g,q):groundFine(g,b);
  tilesUnder(g,q);
  for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const t=R.g[y][x],X=x*T,Y=y*T;if((t==='#'||t==='w')&&/rock|sand|ochre/.test(b)){if(b==='rock')cliffP(g,X,Y,q,x,y,['#9a7d68','#bda088','#7a5f50','#4a2b26','#d8c0a8']);else cliffP(g,X,Y,q,x,y,b==='sand'?['#cc9a5e','#e4bd80','#ab7646','#6b4030','#f2dcae']:['#c99a58','#dfb872','#8a5a38','#4a2b26','#eed394'])}}
  inkOver(g,2.1,11,.8);
  for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const t=R.g[y][x],X=x*T,Y=y*T;if(t==='#'||t==='w'){if(!/rock|sand|ochre/.test(b))tree(g,X+T/2+(q()-.5)*12,Y+T+(q()-.5)*9,1,q)}else tall(g,t,X,Y,q,x,y)}};
function cliffP(g,X,Y,q,x,y,c){const low=!isW(x,y+1),s=x*31+y*17;px(g,X,Y,0,0,16,16,c[0]);for(let i=0;i<7;i++){const a=floor(hsh(s,i,1)*14),b=floor(hsh(s,i,2)*14);px(g,X,Y,a,b,2+floor(hsh(s,i,4)*3),1,hsh(s,i,3)<.5?c[1]:c[2])}
  if(low){px(g,X,Y,0,4,16,12,c[2]);for(let i=0;i<16;i++){const n=hsh(x*16+i,y,5),h=3+floor(n*8);if(i%4===floor(n*3))px(g,X,Y,i,5,1,h+2,c[3]);else if(n>.6)px(g,X,Y,i,5+floor(n*4),1,4,c[0])}px(g,X,Y,0,2,16,1,c[4]);px(g,X,Y,0,3,16,1,c[1]);px(g,X,Y,0,14,16,2,c[3])}
  if(!isW(x,y-1)&&y>0){px(g,X,Y,0,0,16,1,'#2b1b2b');px(g,X,Y,0,1,16,1,c[4])}if(!isW(x-1,y)&&x>0)px(g,X,Y,0,0,1,16,'#2b1b2b');if(!isW(x+1,y)&&x<RW-1)px(g,X,Y,15,0,1,16,'#2b1b2b')}
// ----- floors and walls inside -----
groundDun=function(g,q){const t=th(),p=t[4],a=t[0],b=t[1],D1=dk(a,.24),D2=dk(a,.12),L1=lt(a,.16);
  for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const X=x*T,Y=y*T,s=x*57+y*131,r=i=>hsh(s,i,R.key.length+hash(R.key)%50);px(g,X,Y,0,0,16,16,a);
    if(p==='flag'){const o=y%2?8:0;for(const[sx,sy,sw]of[[o-16,0,16],[o,0,16]]){const x0=max(0,sx),x1=min(16,sx+sw);if(x1<=x0)continue;const tn=hsh(x*2+(sx>=0?1:0)+(o?1:0),y,3);px(g,X,Y,x0,0,x1-x0,16,tn<.25?D2:tn>.82?lt(a,.07):a)}px(g,X,Y,0,0,16,1,D1);px(g,X,Y,o||0,0,1,16,D1);px(g,X,Y,0,1,16,1,L1);px(g,X,Y,(o||0)+1,1,1,14,L1);if(r(1)<.14)for(let i=0;i<5;i++)px(g,X,Y,4+i,5+floor(i*r(2)*1.6),1,1,D1);if(r(5)<.12){for(let i=0;i<6;i++)line(g,i%2?'#6f9342':'#8fb04e',1.6,X+6+i*2.2,Y+45,X+4+i*3,Y+38-(i%3)*3)}}
    else if(p==='plank'){for(let i=0;i<3;i++){const h=i===2?6:5,yy=i*5,tn=hsh(floor((x+i*2)/3),y*3+i,8);px(g,X,Y,0,yy,16,h,tn<.3?D2:tn>.75?lt(a,.08):a);px(g,X,Y,0,yy,16,1,L1);px(g,X,Y,0,yy+h-1,16,1,D1);if((x+i*2)%3===0){px(g,X,Y,0,yy,1,h,D1);px(g,X,Y,2,yy+2,1,1,D1)}if(r(i)<.5)px(g,X,Y,3+floor(r(i+3)*8),yy+2,4,1,D2)}}
    else if(p==='brick'){for(let i=0;i<4;i++)for(let j=-1;j<2;j++){const xx=j*8+(i%2?4:0),x0=max(0,xx),x1=min(16,xx+8);if(x1<=x0)continue;const tn=hsh(x*2+j,y*4+i,4);px(g,X,Y,x0,i*4,x1-x0,4,tn<.25?D2:tn>.8?lt(a,.1):a);if(xx>=0)px(g,X,Y,xx,i*4,1,4,D1);px(g,X,Y,x0,i*4+3,x1-x0,1,D1)}}
    else if(p==='check'){const c0=(x+y)%2?b:lt(a,.1);px(g,X,Y,0,0,16,16,c0);px(g,X,Y,0,0,16,1,lt(c0,.22));px(g,X,Y,0,0,1,16,lt(c0,.22));px(g,X,Y,0,15,16,1,dk(c0,.2));px(g,X,Y,15,0,1,16,dk(c0,.2));if(r(1)<.5){px(g,X,Y,4,4,2,1,lt(c0,.3));px(g,X,Y,3,5,1,1,lt(c0,.3))}}
    else if(p==='sand'){for(let i=0;i<5;i++){const u=floor(r(i)*11),v=floor(r(i+9)*15);px(g,X,Y,u,v,4,1,i%2?D2:lt(a,.2));px(g,X,Y,u+4,v+1,1,1,D2)}}
    else if(p==='earth'){for(let i=0;i<7;i++)px(g,X,Y,floor(r(i)*15),floor(r(i+9)*15),1+(i%2),1,i%3?D2:lt(a,.15));if(r(20)<.22){px(g,X,Y,5,6,4,3,D1);px(g,X,Y,5,6,3,2,lt(a,.2))}}
    else if(p==='cloth'){for(let i=0;i<4;i++){px(g,X,Y,i*4,0,1,16,D2);px(g,X,Y,i*4+2,0,1,16,L1)}px(g,X,Y,0,15,16,1,D2)}
    else if(p==='bell'){for(let v=0;v<16;v+=1/Z)for(let u=0;u<16;u+=1/Z){const k=hypot((X/3+u-160)/1.75,Y/3+v-88);if(k%14<.7)px(g,X,Y,u,v,1/Z,1/Z,L1);else if(k%14<1.4)px(g,X,Y,u,v,1/Z,1/Z,D1);else if(k%14>7&&k%14<7.4)px(g,X,Y,u,v,1/Z,1/Z,D2)}}}
  if(Z>1)grain(g,p,a,D1,D2,L1);tilesUnder(g,q);for(let i=0;i<8;i++){g.fillStyle='rgba(30,18,46,'+(.42-i*.05)+')';for(let x=T;x<W-T;x+=T)if('#h'.includes(R.g[0][x/T]))g.fillRect(x,T+i*3,T,3)}
  for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const c=R.g[y][x],X=x*T,Y=y*T;if(c==='#'||c==='h')wallP(g,X,Y,x,y,t)}
  inkOver(g,2.7,13,.9);for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const c=R.g[y][x];if(c!=='#')tall(g,c,x*T,y*T,q,x,y)}};
function inkOver(g,a,s,f){if(LOOKS[look].straight)return;g.save();g.setTransform(1,0,0,1,0,0);g.canvas.keep=1;wobble(g.canvas,a,s,hash(R.key)%90,f);g.restore()}
function wallP(g,X,Y,x,y,t){const w=(a,b)=>{const c=tile(a,b);return c==='#'||c==='h'},low=!w(x,y+1)&&y<RH-1,tp=t[2],f=t[3],F1=dk(f,.3),F2=lt(f,.25);px(g,X,Y,0,0,16,16,tp);
  if(low){px(g,X,Y,0,2,16,2,lt(tp,.3));px(g,X,Y,0,4,16,12,f);
    if(t[4]==='plank'){px(g,X,Y,0,4,16,1,'#2b1b2b');for(let i=0;i<4;i++){px(g,X,Y,i*4,5,1,11,F1);px(g,X,Y,i*4+1,5,1,11,F2)}px(g,X,Y,0,13,16,3,dk(f,.5));px(g,X,Y,0,13,16,1,F1)}
    else if(t[4]==='cloth'){for(let i=0;i<4;i++){px(g,X,Y,i*4,4,1,12,F1);px(g,X,Y,i*4+2,4,1,12,F2)}for(let i=0;i<4;i++)px(g,X,Y,i*4+1,14,2,2,F1)}
    else for(let i=0;i<3;i++){const o=(i+y)%2?4:0;for(let j=-1;j<2;j++){const xx=j*8+o,x0=max(0,xx),x1=min(16,xx+8);if(x1<=x0)continue;const tn=hsh(x*2+j,y*3+i,6);px(g,X,Y,x0,4+i*4,x1-x0,4,tn<.3?dk(f,.1):tn>.78?lt(f,.12):f);px(g,X,Y,x0,4+i*4,x1-x0,1,F2);px(g,X,Y,x0,7+i*4,x1-x0,1,F1);if(xx>=0)px(g,X,Y,xx,4+i*4,1,4,F1)}}
    if(Z>1)wallGrain(g,X,Y,x,y,f,t[4]);px(g,X,Y,0,15,16,1,'#2b1b2b')}
  else{if(!w(x,y-1)&&y>0){px(g,X,Y,0,0,16,1,'#2b1b2b');px(g,X,Y,0,1,16,1,lt(tp,.3))}if(!w(x+1,y)&&x<RW-1){px(g,X,Y,14,0,1,16,lt(tp,.3));px(g,X,Y,15,0,1,16,'#2b1b2b')}if(!w(x-1,y)&&x>0){px(g,X,Y,1,0,1,16,lt(tp,.3));px(g,X,Y,0,0,1,16,'#2b1b2b')}if(hsh(x,y,2)<.35)px(g,X,Y,4+floor(hsh(x,y,3)*7),5+floor(hsh(x,y,4)*7),3,1,lt(tp,.12))}}
// ----- houses with shingles, timber, flower boxes and ivy -----
function housePix(v){if(Z===1)return housePixP(v);return S_('house'+v,()=>{const c=mk(54*Z,58*Z),g=c.getContext('2d');c.d=Z;g.scale(Z,Z);const P=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)},I='#2b1b2b',R0=[['#7a2e22','#a8402a','#cc5e2c','#e6883a'],['#27505c','#2f7484','#4a9ca4','#7cc4c0'],['#8a5a38','#ab7646','#cc9a5e','#e4bd80'],['#4a2f5c','#6a4a80','#8f6fa8','#b89cc8']][v],wl=['#f2dcae','#f2dcae','#fbf0d0','#f2dcae'][v];
  P(38,1,8,14,I);P(39,2,6,13,'#9a7d68');P(39,2,6,2,'#bda088');P(41,6,3,1,'#7a5f50');P(39,9,3,1,'#7a5f50');
  P(5,34,44,22,I);P(6,34,42,21,wl);for(const x of[6,16,36,46])P(x,34,2,21,'#6b4030'),P(x,34,1,21,'#8a5a38');P(6,41,42,1,'#6b4030');
  for(let i=0;i<11;i++){const x=6+i*4;if(x>19&&x<34)continue;P(x,51,4,4,i%2?'#9a7d68':'#bda088');P(x,51,3,1,'#d8c0a8');P(x+3,51,1,4,'#7a5f50')}
  for(const x of[9,39]){P(x-1,42,8,8,I);P(x,43,6,6,'#ffe08a');P(x,43,6,1,'#f0c04e');P(x+3,43,1,6,'#6b4030');P(x,46,6,1,'#6b4030');P(x-1,50,8,3,'#8a5a38');P(x-1,52,8,1,'#6b4030');for(let i=0;i<4;i++){P(x-1+i*2,49,1,1,['#e2573f','#ffe08a','#c98bd8','#e2573f'][i]);P(x+i*2,50,1,1,'#6f9342')}}
  P(21,38,12,18,I);P(22,37,10,2,I);P(22,40,10,16,'#8a5a38');P(23,39,8,1,'#8a5a38');for(const x of[25,28])P(x,39,1,17,'#6b4030');P(22,40,1,16,'#ab7646');P(30,47,1,2,'#ffe08a');P(20,55,14,2,'#bda088');P(20,57,14,1,'#7a5f50');
  shingles(P,R0,I,v);
  P(9,4,36,3,I);P(10,5,34,1,R0[3]);P(0,34,54,1,I);P(6,35,42,2,'rgba(43,27,59,.35)');
  houseBits(g,P,v,wl);return c})}
house=function(e){C.beginPath();C.ellipse(e.x+2,e.y+17,92,13,0,0,TAU);fillc(C,SHD());put(C,housePix({inn:0,nessa:2,herb:1,library:3,forge:0,wayhouse:3,home:2,pick:3,kegs:1,shed:2}[e.arg.split(':')[1]]??1),e.x-81,e.y-150);if(!R.hush)for(let i=0;i<3;i++){const k=(G.t*.25+i/3)%1,s=4+k*7;C.globalAlpha=.6*(1-k);el(C,e.x+49+sin(k*6)*8,e.y-152-k*42,s,s*.85,'#fbf0d0');C.globalAlpha=1}};
DRAW.house=house;

// ----- cave mouths and root mounds: heaped lumps with moss, a dark arch and a lintel -----
function mound(kind){return S_('mound'+kind,()=>{const w=58,h=50,E=1/Z,c=mk(w*Z,h*Z),g=c.getContext('2d'),q=seeded(kind==='root'?5:11),P=(x,y,k)=>{g.fillStyle=k;g.fillRect(x,y,E,E)};c.d=Z;g.scale(Z,Z);
  const L=kind==='root'?['#33241f','#4a2b26','#6b4030','#8a5a38','#ab7646']:['#4a3a40','#5f5558','#857a78','#a39a96','#cbb096'],G2=['#48673a','#6f9342','#8fb04e'];
  const B=[[29,17,15],[14,26,12],[44,26,12],[8,38,9],[50,38,9],[20,40,11],[38,40,11],[29,32,14],[21,12,8],[38,13,8]];B.forEach(b=>{b[0]+=(q()-.5)*3;b[1]+=(q()-.5)*2});
  const top=(x,y)=>{let r=-1;if(y>47)return-1;for(let i=0;i<B.length;i++){const b=B[i];if(max(abs(x+.5-b[0])*.92,hypot(x+.5-b[0],y+.5-b[1])*.96)<b[2]+(vn(x*.7,y*.7,3)-.5)*1.4)r=i}return r};
  for(let y=0;y<h;y+=E)for(let x=0;x<w;x+=E){const i=top(x,y);if(i<0){if(top(x-.6,y)>=0||top(x+.6,y)>=0||top(x,y-.6)>=0||top(x,y+.6)>=0)P(x,y,'#2b1b2b');continue}const b=B[i],nx=(x+.5-b[0])/b[2],ny=(y+.5-b[1])/b[2];let t=2.2-(nx*.8+ny*1.3)*1.4+(hsh(x*1.5,y*2.2,8)-.5)*.9+(vn(x*.9,y*1.3,14)-.5);const n=top(x,y+.6),r=top(x+.6,y);if((n>=0&&n!==i)||(r>=0&&r!==i))t=0;if(kind==='root'&&((x+sin(y*.3+i)*3+20)%4<.7))t-=1.2;const ms=vn(x/4,y/3,21);P(x,y,ny<-.45&&ms>.45?G2[ms>.7?2:1]:ny<-.3&&ms>.62?G2[0]:L[clamp(round(t),0,4)])}
  for(let y=26;y<49;y+=E)for(let x=19;x<39;x+=E){const d=y<35?hypot(x+.5-29,y-35):abs(x+.5-29);if(d<7.5)P(x,y,'#120c1e');else if(d<9.6)P(x,y,d<8.1?'#2b1b2b':y<35?((atan2(y-35,x-29)*4+20)%1<.16?'#4a3a40':d>9.2?'#a39a96':'#d8c0a8'):(y%3<.5?'#4a3a40':d>9.2?'#a39a96':'#d8c0a8'))}
  return c})}
facade=function(e,b){const lvl=/^d/.test(e.arg||''),st=b==='ochre'||b==='sand';C.beginPath();C.ellipse(e.x,e.y+16,94,13,0,0,TAU);fillc(C,SHD());if(st)put(C,temple(b),e.x-90,e.y-126);else put(C,mound(b==='wood'||b==='marsh'?'root':'rock'),e.x-87,e.y-123);
  if(lvl){const n=AREAS[e.arg.split(':')[0]].n,y=e.y-(st?66:75);px(C,e.x-21,y-21,2,0,10,14,'#2b1b2b');px(C,e.x-21,y-21,0,2,14,10,'#2b1b2b');px(C,e.x-21,y-21,2,1,10,12,'#d69a32');px(C,e.x-21,y-21,1,2,12,10,'#d69a32');px(C,e.x-21,y-21,2,2,10,10,'#2a2448');text(String(n),e.x,y+1,{a:'center',s:26,c:'#ffe08a'})}};
function temple(b){return S_('temple'+b,()=>{const E=1/Z,c=mk(60*Z,50*Z),g=c.getContext('2d');c.d=Z;g.scale(Z,Z);const P=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)},K=b==='sand'?['#8a5a38','#ab7646','#cc9a5e','#e4bd80','#f2dcae']:['#8a5a38','#a87422','#d69a32','#dfb872','#ffe08a'];
  [[0,34,60,15],[5,22,50,13],[11,11,38,12],[17,2,26,10]].forEach(([x,y,w,h],k)=>{P(x,y,w,h,'#2b1b2b');P(x+1,y+1,w-2,h-2,K[2]);P(x+1,y+1,w-2,.7,K[4]);P(x+1,y+2,w-2,1,K[3]);P(x+1,y+h-3,w-2,2,K[1]);for(let r=0;r<2;r++)for(let i=0;i<w-2;i+=7){const X=x+1+i+(r+k)%2*3;if(X<x+w-1)P(X,y+4+r*4,.6,4,K[1])}for(let i=0;i<w/3;i++){const X=x+2+floor(hsh(i,k,4)*(w-5)),Y=y+3+floor(hsh(i,k,5)*(h-6));P(X,Y,2,.4,hsh(i,k,6)<.5?K[3]:K[1]);P(X+3,Y+1,.5,.5,K[1])}});
  for(const x of[8,46]){P(x-1,35,8,11,'#2b1b2b');P(x,36,6,9,K[3]);P(x,36,6,1,K[4]);P(x+1,39,1,2,'#2b1b2b');P(x+4,39,1,2,'#2b1b2b');P(x+2,42,2,2,'#2b1b2b')}
  for(let y=26;y<49;y+=E)for(let x=19;x<41;x+=E){const d=y<35?hypot(x+.5-30,y-35):abs(x+.5-30);if(d<7.5)P(x,y,E,E,'#120c1e');else if(d<9.6)P(x,y,E,E,d<8.1?'#2b1b2b':y<35&&(atan2(y-35,x-30)*4+20)%1<.14||y>=35&&y%3<.4?K[1]:K[4])}return c})}

// ----- small creatures -----
const THUMPS=['.....oooo.....','...oollHHoo...','..olHHmmmmdo..','.olHmmmmmmmdo.','.olmmwwwwmmdo.','olmmwwwwwwmmdo','olmmwwkkwwmmdo','olmmwwkkwwmmdo','olmmmwwwwmmmdo','omzmmmmmmmmzdo','omzzmzzmzzmzdo','.oddddddddddo.','..oo.oooo.oo..'];
const MOTHS=[['..oo........oo..','.obbo..oo..obbo.','obrbbo.oo.obbrbo','obbbbbokkobbbbbo','.obbbbokkobbbbo.','..oobbokkobboo..','.obbbo.kk.obbbo.','.obbo..oo..obbo.','..oo........oo..'],['......oooo......','.....obbbbo.....','....obrkkrbo....','....obbkkbbo....','....obbkkbbo....','.....obkkbo.....','......okko......','.......oo.......']];
const RATS=['....ooooo.opoo..','..oollmmmoommmo.','.olmmmmmmmmmkmo.','.omdmmmmmmmmmmpo','todddmmmdddmmoo.','t.oooooooooooo..','.ttt.o.o...o.o..'];
FD.thump=FD.thump2=function(e){const z=e.z||0,h=e.t==='thump2';shad(e,16);const c=S_('th'+h,()=>spr(THUMPS,{o:'#2b1b2b',l:h?'#94bfe8':'#e8bcd8',H:h?'#5f8fcc':'#c98bd8',m:h?'#3f5f9c':'#9c4a80',d:h?'#27386a':'#6a2f5c',z:h?'#5f8fcc':'#c98bd8',w:'#fffaec',k:'#2b1b2b'})),sq=z<1&&sin(e.tm*7)>.3;if(sq){C.imageSmoothingEnabled=true;C.drawImage(c,round((e.x-21)/3)*3,round((e.y-33)/3)*3+3,42,36)}else put(C,c,e.x-21,e.y-33-z)};
FD.moth=function(e){const f=floor(e.tm*9)%2,y=e.y-36+sin(e.tm*4)*4;el(C,e.x,e.y+4,8,3,'rgba(43,27,59,.35)');put(C,S_('mo'+f+R.dark,()=>spr(MOTHS[f],{o:'#2b1b2b',b:R.dark?'#ffe08a':'#e4bd80',r:'#c03a36',k:'#6b4030'})),e.x-24,y)};
FD.rat=function(e){shad(e,14);const l=e.dir===1;put(C,S_('rat'+l,()=>spr(RATS,{o:'#2b1b2b',l:'#b3abc4',m:'#8f86a8',d:'#6d6388',k:'#2b1b2b',p:'#f28a6a',t:'#d99c70'},l)),e.x-24,e.y-15-(floor(e.tm*10)%2)*3)};
const HEARTS=['.oo.oo.','owrorro','orrrrro','orrrrdo','.orrdo.','..odo..','...o...'];
heart=function(x,y,f){const a=S_('hf',()=>spr(HEARTS,{o:'#120c1e',w:'#ffd0b8',r:'#e2573f',d:'#c03a36'})),b=S_('he',()=>spr(HEARTS,{o:'#120c1e',w:'#51466a',r:'#3a3150',d:'#2a2448'}));put(C,b,x-10,y-10);if(f>0){const w=max(2,round(7*f)),X=sn(x-10),Y=sn(y-10);smooth(C,3*HK/Z);C.drawImage(a,0,0,w*Z,7*Z,X,Y,w*3,21)}};
// a sturdier staff-fork that reads at this size
forkArt=function(g,l,s=1){g.save();g.scale(s,s);const c=FORKC[l]||'#aeb4bf',d=dk(c,.35),b=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};b(-6,-27,12,39,'#2b1b2b');b(-15,-60,9,33,'#2b1b2b');b(6,-60,9,33,'#2b1b2b');b(-15,-36,30,12,'#2b1b2b');b(-3,-30,3,39,'#cc9a5e');b(0,-30,3,39,'#8a5a38');b(-12,-57,3,27,lt(c,.4));b(9,-57,3,27,c);b(-12,-33,24,6,c);b(-12,-33,24,2,lt(c,.4));g.restore()};

// ----- lettering for the title, drawn by hand -----
const GLY={T:['############','############','#...####...#',...Array(10).fill('....####....'),'...######...'],h:['###......',...Array(4).fill('.##......'),'.##.###..','.#######.','.###..##.',...Array(5).fill('.##...##.'),'####.####'],e:['..####..','.##..##.','##....##','########','########','##......','##....##','.##..##.','..####..'],U:['#####..#####',...Array(10).fill('.###....###.'),'..###..###..','...######...','....####....'],n:['###.###..','.#######.','.###..##.',...Array(5).fill('.##...##.'),'####.####'],r:['###.###','.######','.###.##',...Array(5).fill('.##....'),'####...'],u:['###..###.',...Array(6).fill('.##...##.'),'.##..###.','..###.###'],g:['..###.###','.##..###.',...Array(5).fill('.##...##.'),'.##..###.','..####.#.','......##.','.##..##..','..####...'],B:['#########..','.###...###.','.###...###.','.###...###.','.###...###.','.###..###..','.########..','.###...###.','.###....###','.###....###','.###....###','.###....###','.###...###.','#########..'],l:['###..',...Array(12).fill('.##..'),'####.']};
function titleLetters(){return S_('title',()=>{const s='The Unrung Bell',m=mk(150,22),g=m.getContext('2d');let x=2;for(const ch of s){if(ch===' '){x+=5;continue}const r=GLY[ch],y0=2+14-(ch==='g'?9:r.length);r.forEach((l,y)=>{for(let i=0;i<l.length;i++)if(l[i]==='#'){g.fillStyle=['#fffaec','#ffe08a','#f0c04e','#d69a32'][min(3,floor((y0+y-2)/4))];g.fillRect(x+i,y0+y,1,1)}});x+=r[0].length+1}
  const w=x+1,o=mk(w*2,44),q=o.getContext('2d');q.imageSmoothingEnabled=false;const im=g.getImageData(0,0,w,22).data,on=(a,b)=>a>=0&&b>=0&&a<w&&b<22&&im[(b*w+a)*4+3]>0;q.fillStyle='#6a2f5c';for(let b=0;b<22;b++)for(let a=0;a<w;a++)if(on(a,b-1)||on(a-1,b-1))q.fillRect(a*2,b*2+2,3,3);q.fillStyle='#1d1630';for(let b=0;b<22;b++)for(let a=0;a<w;a++)if(on(a,b))q.fillRect(a*2-2,b*2-2,6,6);q.drawImage(m,0,0,w,22,0,0,w*2,44);
  q.fillStyle='#fffaec';for(let b=0;b<22;b++)for(let a=0;a<w;a++)if(on(a,b)&&!on(a,b-1))q.fillRect(a*2,b*2,2,1);return o})}
// ----- things that make a house a home -----
const PLANTS=['.....gg...gg..','..ggGGgggGGg..','.gGGgGGGgGggg.','.gGggGGgGGgGg.','..gGGgGGGggGg.','.ggGgGgGgGGg..','..gg.gGGg.gg..','....oggggo....','...orrrrrro...','...oRRRRRdo...','....orrrdo....','....orrrdo....','....oooooo....'];
const BARREL=['...oooooooo...','..ollmmmmddo..','.olmmmmmmmmdo.','.oooooooooooo.','ohhhhhhhhhhhho','olmzmmzmmzmddo','olmzmmzmmzmddo','olmzmmzmmzmddo','ohhhhhhhhhhhho','olmzmmzmmzmddo','olmzmmzmmzmddo','.ohhhhhhhhhho.','..oooooooooo..'];
const WIN=['oooooooooooooo','ollllllllllllo','olsssssosssslo','olswsssosswslo','olwssssoswsslo','olsssssosssslo','olooooooooooo.','olsssssosssslo','olssssgogssslo','olssggggggsslo','ollllllllllllo','oooooooooooooo'].map(r=>r.replace('oo.','oolo').slice(0,14));
DRAW.plant=e=>{shad(e,15);put(C,S_('plant',()=>spr(PLANTS,{o:'#2b1b2b',g:'#3f5a34',G:'#8fb04e',r:'#cc5e2c',R:'#f28a6a',d:'#a8402a'})),e.x-21,e.y-33)};
DRAW.barrel=e=>{shad(e,17);put(C,S_('barrel',()=>spr(BARREL,{o:'#2b1b2b',l:'#cc9a5e',m:'#ab7646',d:'#6b4030',z:'#8a5a38',h:'#8f86a8'})),e.x-21,e.y-30)};
DRAW.win=e=>{const n=!F('dawn');put(C,S_('win'+n,()=>spr(WIN,{o:'#4a2b26',l:'#cc9a5e',s:n?'#27386a':'#94bfe8',w:n?'#3f5f9c':'#fffaec',g:n?'#2f5a4a':'#8fb04e'})),e.x-21,e.y-12)};
DRAW.rug=DRAW.rug2=e=>{const w=e.t==='rug2'?42:40,h=e.t==='rug2'?26:28;put(C,S_('rug'+e.t,()=>{const c=mk(w,h),g=c.getContext('2d'),P=(x,y,a,b,k)=>{g.fillStyle=k;g.fillRect(x,y,a,b)},A=e.t==='rug2'?['#8a2433','#c03a36','#f0c04e','#2f7484']:['#27386a','#3f5f9c','#f0c04e','#8a2433'];P(0,1,w,h-2,'#2b1b2b');P(1,2,w-2,h-4,A[0]);P(3,4,w-6,h-8,A[2]);P(4,5,w-8,h-10,A[1]);for(let x=0;x<w;x+=2){P(x,0,1,1,'#f2dcae');P(x,h-1,1,1,'#f2dcae')}for(let i=0;i<4;i++){const cx=8+i*floor((w-16)/3),cy=h/2;for(let d=0;d<4;d++)P(cx-d,cy-3+d,d*2+1,1,d%2?A[2]:A[3]),P(cx-d,cy+3-d,d*2+1,1,d%2?A[2]:A[3])}return c}),e.x-w*1.5,e.y-h*1.5+4)};
DRAW.table=e=>{shad(e,22);put(C,S_('table',()=>{const c=mk(20,16),g=c.getContext('2d'),P=(x,y,a,b,k)=>{g.fillStyle=k;g.fillRect(x,y,a,b)};P(2,10,4,6,'#2b1b2b');P(14,10,4,6,'#2b1b2b');P(3,10,2,5,'#6b4030');P(15,10,2,5,'#6b4030');P(1,1,18,10,'#2b1b2b');P(0,2,20,8,'#2b1b2b');P(1,2,18,7,'#cc9a5e');P(1,2,18,1,'#e4bd80');P(1,8,18,1,'#8a5a38');P(4,5,6,1,'#ab7646');P(11,6,5,1,'#ab7646');P(4,2,4,4,'#2b1b2b');P(5,2,2,3,'#fbf0d0');P(12,3,4,3,'#2b1b2b');P(13,3,2,2,'#5f8fcc');return c}),e.x-30,e.y-33)};
