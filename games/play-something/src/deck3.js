/* The casino deck: traditional English court cards, printed in real ink colours, and engraved backs.
   Court drawings by Adrian Kennard (RevK), public domain (CC0). Numbers in Domine Bold (OFL).
   window.__deck3.load(cb), .face('S',13,'classic',four), .back('red') -> svg markup, 100 x 140, square corners (the 3D card rounds them). */
(function(){
if(window.__deck3)return;
var GL=__INDEX3__,C=null,PAPER='#fdfbf5',INK={S:'#18151a',C:'#18151a',H:'#b9131c',D:'#b9131c'},FOUR={S:'#18151a',H:'#b9131c',D:'#1b4a9e',C:'#0f6a3c'},
 PR={Y:'#e2a92f',R:'#b9131c',B:'#21357f',K:'#18151a',W:PAPER},RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
function n(v){return Math.round(v*100)/100}
/* ---- one deck's colours: paper, ink, red, back.  Every deck prints the same drawings, so they all stay sharp and work alike ---- */
var SK=null,DEF={PAPER:PAPER,S:INK.S,H:INK.H,D:FOUR.D,C:FOUR.C,PR:Object.assign({},PR)};
function hx(h){h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');return[0,2,4].map(function(i){return parseInt(h.substr(i,2),16)})}
function mixc(a,b,t){var x=hx(a),y=hx(b);return'#'+x.map(function(v,i){return('0'+Math.round(v+(y[i]-v)*t).toString(16)).slice(-2)}).join('')}
function lum(h){var c=hx(h);return(c[0]*.299+c[1]*.587+c[2]*.114)/255}
function skin(t){SK=null;if(!t){PAPER=DEF.PAPER;INK.S=INK.C=FOUR.S=DEF.S;INK.H=INK.D=FOUR.H=DEF.H;FOUR.D=DEF.D;FOUR.C=DEF.C;Object.assign(PR,DEF.PR);return}
 var g=t.f.match(/#[0-9a-fA-F]{3,6}/g)||[DEF.PAPER,DEF.PAPER],k=t.k.match(/#[0-9a-fA-F]{3,6}/g)||['#1b4aa0','#2c68cf'],p=mixc(g[0],g[1]||g[0],.5),dark=lum(p)<.45;PAPER=p;INK.S=INK.C=FOUR.S=t.i;INK.H=INK.D=FOUR.H=t.r;FOUR.D=dark?'#7fb4ff':'#1b4a9e';FOUR.C=dark?'#6fdc9a':'#0f6a3c';
 var a=k[0],b=k[1]||k[0];if(lum(a)>lum(b)){var q=a;a=b;b=q}if(lum(b)-lum(a)<.28){b=mixc(b,'#ffffff',.45);a=mixc(a,'#000000',.25)}
 /* court cards: on dark paper the picture keeps a pale ground, tinted by the ink */
 PR.K=dark?mixc(p,'#000000',.25):mixc(t.i,'#000000',.15);PR.W=dark?mixc(t.i,'#ffffff',.35):mixc(p,'#ffffff',.35);PR.R=dark?mixc(t.r,'#7a0010',.35):t.r;PR.B=mixc(a,'#1b2a6b',.20);PR.Y=mixc('#e2a92f',b,.22);
 SK={g:g,a:a,b:b,k:t.k,kb:t.kb,line:t.b,dark:dark}}
function ground(){return SK?'<defs><linearGradient id="pp" x2="0" y2="1"><stop stop-color="'+SK.g[0]+'"/><stop offset="1" stop-color="'+(SK.g[1]||SK.g[0])+'"/></linearGradient></defs><rect width="100" height="140" fill="url(#pp)"/><rect x="1.5" y="1.5" width="97" height="137" rx="5" fill="none" stroke="'+SK.line+'" stroke-width=".7" stroke-opacity=".75"/>':'<rect width="100" height="140" fill="'+PAPER+'"/>'}
/* a suit mark h units tall, centred on x,y */
function pip(s,x,y,h,col,flip){var k=h/1000;return '<path d="'+C.pip[s]+'" fill="'+col+'" transform="translate('+n(x)+' '+n(y)+') scale('+n(k*1000)/1000+' '+n((flip?-k:k)*1000)/1000+')"/>'}
function width(r,h,mw){var b=GL[RN[r]][1];return Math.min(mw||99,(b[2]-b[0])*h/780)}
function rank(r,x,y,h,mw,col){var g=GL[RN[r]],b=g[1],k=h/780,w=(b[2]-b[0])*k,kx=mw&&w>mw?k*mw/w:k;return '<path d="'+g[0]+'" fill="'+col+'" transform="translate('+n(x-b[0]*kx)+' '+n(y+h)+') scale('+kx.toFixed(4)+' '+k.toFixed(4)+')"/>'}
/* the picture: 100 : 158, both ends drawn, inside its printed frame */
function court(s,r,x,y,w,h,col){var c=C.c[s+r],o='<svg x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" viewBox="-82.4 -130.4 164.8 260.8" preserveAspectRatio="none"><defs><symbol id="a" viewBox="-600 -600 1200 1200"><path d="'+C.pip[s]+'"'+(INK[s]===INK.H?' fill="'+PR.R+'"':'')+'/></symbol>',u='';
 c[0].forEach(function(l,i){o+='<symbol id="l'+i+'" preserveAspectRatio="none" viewBox="0 0 1300 2000">'+l.replace(/\{(\w)\}/g,function(_,k){return PR[k]})+'</symbol>';var a='width="164.8" height="260.8" x="-82.4" y="-130.4" href="#l'+i+'" xlink:href="#l'+i+'"/>';u+='<use '+a+'<use transform="rotate(180)" '+a});
 var p=55.68/1.2,px=c[1]+27.84,q=pip(s,px,-132.16+27.84,p,SK&&SK.dark?(INK[s]===INK.H?PR.R:PR.K):col);
 return o+'</defs><rect x="-82.4" y="-130.4" width="164.8" height="260.8" fill="'+(SK?PR.W:PAPER)+'"/>'+u+q+'<g transform="rotate(180)">'+q+'</g><rect x="-81.9" y="-129.9" width="163.8" height="259.8" fill="none" stroke="'+PR.B+'" stroke-width="1.1"/></svg>'}
var PC={2:[[1,0],[1,4]],3:[[1,0],[1,2],[1,4]],4:[[0,0],[2,0],[0,4],[2,4]],5:[[0,0],[2,0],[1,2],[0,4],[2,4]],6:[[0,0],[2,0],[0,2],[2,2],[0,4],[2,4]],7:[[0,0],[2,0],[1,1],[0,2],[2,2],[0,4],[2,4]],8:[[0,0],[2,0],[1,1],[0,2],[2,2],[1,3],[0,4],[2,4]],9:[[0,0],[2,0],[0,1.333],[2,1.333],[1,2],[0,2.667],[2,2.667],[0,4],[2,4]],10:[[0,0],[2,0],[1,.667],[0,1.333],[2,1.333],[0,2.667],[2,2.667],[1,3.333],[0,4],[2,4]]};
function pips(s,r,x0,dx,y0,dy,h,col){return PC[r].map(function(q){return pip(s,x0+q[0]*dx,y0+q[1]*dy,h,col,q[1]>2)}).join('')}
/* rose lines, for the ace of spades and the backs */
function rose(R,a,k,ph,m){var d='',N=m||k*18,i;for(i=0;i<=N;i++){var t=i/N*2*Math.PI,q=R*(1+a*Math.cos(k*t+ph));d+=(i?'L':'M')+n(q*Math.cos(t))+' '+n(q*Math.sin(t))}return d+'Z'}
function ace(s,x,y,h,col){if(s!=='S')return pip(s,x,y,h*.62,col);
 var o='<g transform="translate('+n(x)+' '+n(y)+') scale('+n(h/100*1000)/1000+')">',k,w=PAPER;
 o+='<clipPath id="as"><path d="'+C.pip.S+'" transform="scale(.1)"/></clipPath><path d="'+C.pip.S+'" transform="scale(.1)" fill="'+col+'"/><g clip-path="url(#as)" fill="none" stroke="'+w+'"><path d="'+C.pip.S+'" transform="translate(0 -1.2) scale(.088 .087)" stroke-width="7"/><path d="'+C.pip.S+'" transform="translate(0 -1.8) scale(.081 .08)" stroke-width="3"/>';
 o+='<g transform="translate(0 7)" stroke-width=".3">';for(k=0;k<6;k++)o+='<path d="'+rose(13.4,.32,8,k*Math.PI/6)+'"/>';
 o+='<circle r="19.6" stroke-width=".7"/><circle r="20.8" stroke-width=".3"/><circle r="5.6" fill="'+col+'" stroke-width=".6"/></g></g><g transform="translate(0 7)">'+pip('S',0,0,7.4,w)+'</g>';
 return o+'<path d="M0-41C1.6-35 4.4-31 8-27M0-41C-1.6-35-4.4-31-8-27M0-34V-19" fill="none" stroke="'+w+'" stroke-width=".55" stroke-linecap="round"/></g>'}
function face(s,r,kind,four){var col=(four?FOUR:INK)[s],o=ground(),ix,w,mw;
 if(kind==='classic'){ /* lying flat: a number at both ends */
  mw=14.6;w=width(r,17.5,mw);ix=rank(r,10.4-w/2,5.6,r===12?16.4:17.5,mw,col)+pip(s,10.4,r===12?34:32.8,13.6,col);
  o+=r>10?court(s,r,19.4,15.5,61.2,109,col):r===1?ace(s,50,70,s==='S'?70:62,col):pips(s,r,31.6,18.4,25.5,22.25,r>8?20.5:21.5,col);
  o+=ix+'<g transform="rotate(180 50 70)">'+ix+'</g>';
 }else if(kind==='full'){ /* solitaire columns: number and suit side by side along the top edge */
  w=width(r,21,25);o+=rank(r,5.4,5.4,21,25,col)+pip(s,5.4+w+11.6,16.2,19,col);
  if(r>10)o+=court(s,r,18,31.5,64,104,col);else if(r===1)o+=ace(s,50,84,s==='S'?66:58,col);else o+=pips(s,r,25,20.5,46,19.4,r>8?18.6:20,col);
  if(r<11){w=width(r,12,13);o+='<g transform="rotate(180 50 70)">'+rank(r,4.6,5.4,11,12,col)+pip(s,4.6+w+5.6,10.9,8.6,col)+'</g>'}
 }else if(kind==='hand'){ /* held in a fan: everything you need is on the left edge */
  mw=20.5;w=width(r,25,mw);o+=rank(r,13.6-w/2,6.4,25,mw,col)+pip(s,13.6,44.6,19.4,col);
  if(r>10)o+=court(s,r,28,9,66,122,col);else if(r===1)o+=ace(s,60,78,s==='S'?66:62,col);else o+=pips(s,r,39,21,27,21.5,r>8?20.5:22,col);
 }else{ /* small cards on a phone */
  w=width(r,34,39);o+=rank(r,6.4,6.6,34,39,col)+pip(s,80,23.6,29,col);
  if(r>10)o+='<clipPath id="b"><rect x="10" y="46" width="80" height="88"/></clipPath><g clip-path="url(#b)">'+court(s,r,10,46,80,127,col)+'</g><path d="M10.4 134V46.4H89.6V134Z" fill="none" stroke="'+PR.B+'" stroke-width=".7"/>';
  else o+=r===1?ace(s,50,90,s==='S'?84:92,col):pip(s,50,91,64,col)}
 return svg(o)}
function svg(o){return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 100 140" width="600" height="840">'+o+'</svg>'}
/* ---- engraved backs: one ink on white card, every line drawn ---- */
var BK=[['red','Classic red','#a00f19'],['blue','Classic blue','#1c3a86'],['black','Black','#1b181c'],['green','Green','#0d5a39'],['violet','Violet','#4b2378'],['bronze','Bronze','#7b4a12']];
/* the field of a deck's own back: its stripes, rings, checks or dots, engraved */
function field(){var k=SK.k,a=SK.a,b=SK.b,o='<rect width="100" height="140" fill="'+a+'"/>',i,j,m,t='';
 if(/^repeating-linear/.test(k)){m=/gradient\((-?[\d.]+)deg/.exec(k);var g=(m?+m[1]:45)-90;for(i=-24;i<=24;i++){t+='M-120 '+n(i*5.2)+'H120V'+n(i*5.2+2.5)+'H-120Z';j=i*5.2+3.85;o+=''}o+='<g transform="translate(50 70) rotate('+g+')"><path d="'+t+'" fill="'+b+'"/>';t='';for(i=-24;i<=24;i++)t+='M-120 '+n(i*5.2+3.85)+'H120M-120 '+n(i*5.2+.5)+'H120M-120 '+n(i*5.2+2)+'H120';o+='<path d="'+t+'" stroke="'+mixc(a,b,.5)+'" stroke-width=".22" fill="none"/></g>'}
 else if(/^repeating-radial/.test(k)){m=/at (-?[\d.]+)% (-?[\d.]+)%/.exec(k);var x=m?+m[1]:50,y=(m?+m[2]:50)*1.4;for(i=1;i<44;i++){o+='<circle cx="'+x+'" cy="'+y+'" r="'+n(i*5+1.2)+'" fill="none" stroke="'+b+'" stroke-width="2.3"/>';t+='<circle cx="'+x+'" cy="'+y+'" r="'+n(i*5+3.7)+'"/><circle cx="'+x+'" cy="'+y+'" r="'+n(i*5+1.2)+'"/>'}o+='<g fill="none" stroke="'+mixc(a,b,.5)+'" stroke-width=".22">'+t+'</g>'}
 else if(/^conic/.test(k)){for(j=0;j<24;j++)for(i=0;i<17;i++){var X=i*6.1-.8,Y=j*6.1-.8;if((i+j)%2)t+='M'+n(X)+' '+n(Y)+'h6.1v6.1h-6.1Z';else o+='<path d="M'+n(X+3.05)+' '+n(Y+.9)+'l2.15 2.15l-2.15 2.15l-2.15-2.15Z" fill="none" stroke="'+mixc(a,b,.6)+'" stroke-width=".3"/>'}o+='<path d="'+t+'" fill="'+b+'"/>';t='';for(j=0;j<24;j++)for(i=0;i<17;i++)if((i+j)%2)t+='<circle cx="'+n(i*6.1+2.25)+'" cy="'+n(j*6.1+2.25)+'" r="1.7"/>';o+='<g fill="none" stroke="'+mixc(a,b,.55)+'" stroke-width=".3">'+t+'</g>'}
 else for(j=0;j<30;j++)for(i=0;i<21;i++){var U=i*5.1+(j%2?2.55:0)-1,V=j*4.9;o+='<circle cx="'+n(U)+'" cy="'+n(V)+'" r="1.25" fill="'+b+'"/><circle cx="'+n(U)+'" cy="'+n(V)+'" r="2.05" fill="none" stroke="'+b+'" stroke-width=".2"/>'}
 return o}
function back(k){var X,Y,own=k==='own'&&SK,b=BK.filter(function(x){return x[0]===k})[0]||BK[0],c=own?SK.a:b[2],w=own?SK.b:DEF.PAPER,o='<rect width="100" height="140" fill="'+w+'"/><defs><clipPath id="p"><rect x="6.5" y="6.5" width="87" height="127" rx="3.4"/></clipPath><clipPath id="q"><rect x="13.4" y="13.4" width="73.2" height="113.2" rx="1.6"/></clipPath></defs>',i,j,t='';
 if(own)o=o.replace('fill="'+w+'"/><defs>','fill="'+SK.kb+'"/><defs>');
 o+='<g clip-path="url(#p)"><rect x="6.5" y="6.5" width="87" height="127" fill="'+c+'"/>';if(own)o+='<g clip-path="url(#q)">'+field()+'</g>';else{o+='<g clip-path="url(#q)" fill="none" stroke="'+w+'" stroke-width=".25">';
 /* a lattice of interlocking rings */
 for(j=0;j<=21;j++)for(i=0;i<=13;i++){X=13.4+i*5.63;Y=13.4+j*5.66;t+='<circle cx="'+n(X)+'" cy="'+n(Y)+'" r="5.63"/>'}
 o+=t+'</g>';for(j=0;j<21;j++)for(i=0;i<=13;i++){X=13.4+i*5.63;Y=16.23+j*5.66;o+='<path d="M'+n(X)+' '+n(Y-1.15)+'l.62 1.15l-.62 1.15l-.62-1.15Z" fill="'+w+'"/>'}}
 /* border: a chain of rings between two rules */
 var ch='';for(i=0;i<=26;i++)ch+='<circle cx="'+n(10+i*80/26)+'" cy="10" r="1.72"/><circle cx="'+n(10+i*80/26)+'" cy="130" r="1.72"/>';for(i=1;i<39;i++)ch+='<circle cx="10" cy="'+n(10+i*120/39)+'" r="1.72"/><circle cx="90" cy="'+n(10+i*120/39)+'" r="1.72"/>';
 o+='<path d="M6 6H94V134H6ZM13.4 13.4V126.6H86.6V13.4Z" fill="'+c+'" fill-rule="evenodd"/><g fill="none" stroke="'+w+'" stroke-width=".38">'+ch+'<rect x="13" y="13" width="74" height="114" rx="1.8" stroke-width=".7"/><rect x="7.6" y="7.6" width="84.8" height="124.8" rx="2.6" stroke-width=".55"/></g>';
 /* corner fans */
 [[13.4,13.4],[86.6,13.4],[13.4,126.6],[86.6,126.6]].forEach(function(q){o+='<g clip-path="url(#q)"><g transform="translate('+q[0]+' '+q[1]+')"><circle r="17.4" fill="'+c+'"/><g fill="none" stroke="'+w+'" stroke-width=".28">';for(var a=0;a<5;a++)o+='<path d="'+rose(11.4,.3,12,a*Math.PI/5)+'"/>';o+='<circle r="17.4" stroke-width=".75"/><circle r="15.9"/><circle r="6.6" stroke-width=".6"/></g><circle r="4.9" fill="'+w+'"/></g></g>'});
 /* the medallion */
 o+='<g transform="translate(50 70)"><circle r="28.6" fill="'+c+'"/><g fill="none" stroke="'+w+'" stroke-width=".27">';
 for(i=0;i<8;i++)o+='<path d="'+rose(20.4,.17,16,i*Math.PI/8)+'"/>';for(i=0;i<6;i++)o+='<path d="'+rose(10.6,.3,8,i*Math.PI/6)+'"/>';
 o+='<circle r="28.6" stroke-width=".95"/><circle r="26.8" stroke-width=".4"/><circle r="15.6" stroke-width=".7"/><circle r="16.6" stroke-width=".3"/></g><circle r="6.3" fill="'+w+'"/><circle r="5.5" fill="'+c+'"/>';
 ['S','H','C','D'].forEach(function(s,i){o+='<g transform="rotate('+i*90+')">'+pip(s,0,-2.75,3.3,w)+'</g>'});
 for(i=0;i<24;i++)o+='<circle cx="'+n(Math.cos(i*Math.PI/12)*26.8)+'" cy="'+n(Math.sin(i*Math.PI/12)*26.8)+'" r=".72" fill="'+w+'"/>';
 return svg(o+'</g></g><rect x="6.5" y="6.5" width="87" height="127" rx="3.4" fill="none" stroke="'+c+'" stroke-width=".5"/>')}
var wait=[],busy=0;
function load(cb){if(C){cb(true);return}wait.push(cb);if(busy)return;busy=1;fetch('real/courts.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){C=j;fin(true)}).catch(function(){busy=0;if((load.n=(load.n||0)+1)<4){setTimeout(function(){load(function(){})},500*load.n);return}load.n=0;fin(false)})}
function fin(k){var q=wait;wait=[];q.forEach(function(f){try{f(k)}catch(e){console.error(e)}})}
window.__deck3={load:load,face:face,back:back,backs:BK,ready:function(){return !!C},pip:function(s,x,y,h,col){return C?pip(s,x,y,h,col):''},path:function(s){return C?C.pip[s]:''},rose:rose,INK:INK,skin:skin,get dark(){return!!SK&&SK.dark}};
})();
