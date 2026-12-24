/* Covers for every game: a photograph of it being played (real/c/<id>.webp), with the drawn matchbox label
   behind it for when the photograph cannot be loaded. window.__cover(slug) -> SVG markup. */
(function(){
/* ---- printing inks per room: p paper, a ink, b second ink, w light ---- */
var PAL={
'Solitaire':['#0f6b4f','#f3c14b','#e8432e','#fff4dc'],'Mahjong':['#c4342d','#f6c667','#0f5c46','#fff4dc'],
'Sudoku':['#20418f','#f7b733','#ef5a3c','#fff8ea'],'Word Search':['#6b2f82','#ffce54','#2ec4b6','#fff4dc'],
'Brain Teasers':['#eaa71d','#1d2b53','#cf3227','#fff6df'],'Dice & Luck':['#d1352b','#ffd166','#1d2b53','#fff6e6'],
'Reflex & Focus':['#f0652a','#1c1f4a','#ffe27a','#fff6e6'],'Word Games':['#2b5fb8','#ffd95c','#f0503c','#fff8ea'],
'Quiz Arcade':['#11767f','#ffd166','#e94f37','#fff6e6'],'Memory Lab':['#b5426f','#ffe0a3','#2b2a68','#fff4ea'],
'Math Gym':['#f1dfb8','#1d3a6e','#d8432f','#ffffff'],'Jewels':['#3a1f6b','#ff9ec4','#39d0c4','#fff4fa'],
'Card Games':['#175c7a','#f4c95d','#e4533b','#fff6e6'],'Board Games':['#8a4b24','#f3cf8b','#1f3a3d','#fff4dc'],
'Arcade':['#15173d','#4fe0c0','#ff5d7a','#ffe66d'],'Poker & Casino':['#7c1226','#e9bd5b','#0f5a43','#fff4dc']};
var K='#17110e',c,A,B,Pp,Wh; /* current inks */
function R(x,y,w,h,f,r,ex){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(r?' rx="'+r+'"':'')+(ex||'')+'/>'}
function O(x,y,r,f,ex){return '<circle cx="'+n1(x)+'" cy="'+n1(y)+'" r="'+r+'" fill="'+f+'"'+(ex||'')+'/>'}
function P(d,f,ex){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(ex||'')+'/>'}
function S(d,col,w,ex){return P(d,'none',' stroke="'+col+'" stroke-width="'+(w||3)+'" stroke-linecap="round" stroke-linejoin="round"'+(ex||''))}
function T(s,x,y,z,f,ex){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+(f||Wh)+'" text-anchor="middle"'+(ex||'')+'>'+s+'</text>'}
function G(t,s){return '<g transform="'+t+'">'+s+'</g>'}
function n1(v){return Math.round(v*10)/10}
function map(n,f){var h='';for(var i=0;i<n;i++)h+=f(i);return h}
function big(s,z,f,y){z=z||44;return T(s,60,y||(45+z*.36),z,f||Wh,' stroke="'+K+'" stroke-width="'+(z>30?5:3.5)+'" paint-order="stroke" stroke-linejoin="round"')}
/* ---- suits, cards, dice, tiles ---- */
var SU={H:'M0 5C-7 0-6-5-2.7-5-1.2-5 0-3.8 0-2.6 0-3.8 1.2-5 2.7-5 6-5 7 0 0 5Z',D:'M0-5.5L4.3 0 0 5.5-4.3 0Z',S:'M0-5.5C5.2-1 5.6 2.8 2.8 2.8 1.5 2.8.7 2.2.5 1.5L1.7 5.3H-1.7L-.5 1.5C-.7 2.2-1.5 2.8-2.8 2.8-5.6 2.8-5.2-1 0-5.5Z',C:'M0-5.4A2.6 2.6 0 0 1 2.1-1.2 2.6 2.6 0 1 1 .6 2L1.7 5.3H-1.7L-.6 2A2.6 2.6 0 1 1-2.1-1.2 2.6 2.6 0 0 1 0-5.4Z'};
function suit(s,x,y,k,f){return G('translate('+n1(x)+' '+n1(y)+') scale('+k+')',P(SU[s],f||(s==='H'||s==='D'?'#c8281f':K)))}
function card(id,x,y,rot,k){k=k||1;var s=id&&id.slice(-1),r=id&&id.slice(0,-1),col=s==='H'||s==='D'?'#c8281f':K;
 return G('translate('+n1(x)+' '+n1(y)+') rotate('+(rot||0)+') scale('+k+')',R(-14,-20,28,40,'#fffaf0',3,' stroke="'+K+'" stroke-width="1.6"')+(id?'<text x="-7" y="-8" font-size="'+(r.length>1?9:11)+'" fill="'+col+'" text-anchor="middle">'+r+'</text>'+suit(s,3,6,1.55):R(-11,-17,22,34,B,2)+P('M-11-17L11 17M11-17L-11 17','none',' stroke="'+A+'" stroke-width="1.4"')+O(0,0,4,A)))}
function fan(L,k,y){L=L.split(' ');var n=L.length,sp=Math.min(15,44/n);return map(n,function(i){var a=(i-(n-1)/2)*sp;return G('rotate('+a+' 60 '+((y||48)+52)+')',card(L[i],60,y||48,0,k||1.15))})}
function row(L,y,k,st){L=L.split(' ');st=st||30;return map(L.length,function(i){return card(L[i]==='_'?'':L[i],60+(i-(L.length-1)/2)*st,y||45,0,k||1)})}
function casc(L,x,y,k,st){L=L.split(' ');return map(L.length,function(i){return card(L[i]==='_'?'':L[i],x,y+i*(st||11),0,k||.85)})}
function slot(x,y,k,s){return G('translate('+x+' '+y+') scale('+(k||.8)+')',R(-14,-20,28,40,'rgba(0,0,0,.18)',3,' stroke="'+A+'" stroke-width="1.6"'))+(s?suit(s,x,y,1.4*(k||.8),A):'')}
var PIP={0:[],1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function die(v,x,y,s,rot,f,p){return G('translate('+x+' '+y+') rotate('+(rot||0)+') scale('+s/30+')',R(-15,-15,30,30,f||'#fffaf0',6,' stroke="'+K+'" stroke-width="2"')+R(-15,9,30,6,'rgba(0,0,0,.13)',3)+PIP[v].map(function(i){return O((i%3-1)*8.5,(Math.floor(i/3)-1)*8.5,v===1?4.4:3.1,p||(v===1?'#c8281f':K))}).join(''))}
function dice(L,s){var n=L.length,q={1:[[60,45,-10]],2:[[42,49,-14],[79,41,12]],3:[[34,55,-12],[62,32,8],[88,57,16]],4:[[38,30,-12],[78,27,10],[42,63,8],[83,62,-10]],5:[[26,50,-14],[45,27,9],[60,59,-6],[78,28,14],[96,54,-10]],6:[[28,29,-10],[60,27,6],[92,30,14],[28,62,8],[60,63,-9],[92,61,-4]]}[n];return map(n,function(i){return die(L[i],q[i][0],q[i][1],s||[0,46,34,30,28,25,25][n],q[i][2])})}
var TC={g:'#2f9e5b',y:'#e2ab1f',r:'#d23b2e',k:'#2a2233',w:'#fffaf0'};
function tiles(w,cl,y,s,st){var n=w.length;s=s||Math.min(24,100/n-2);return map(n,function(i){var k=cl?cl[i%cl.length]:'w',x=60+(i-(n-1)/2)*(s+2)-s/2,yy=(y||45)-s/2+(st?(i%2?st:-st):0);return R(n1(x),n1(yy),s,s,k==='_'?'rgba(0,0,0,.25)':TC[k],3,' stroke="'+K+'" stroke-width="1.5"')+(k==='_'&&w[i]===' '?'':T(w[i],n1(x+s/2),n1(yy+s*.76),n1(s*.72),k==='w'?K:'#fff'))})}
function grid(rows,x,y,s,m,gap){rows=rows.split('/');gap=gap==null?1:gap;return rows.map(function(r,j){return r.split('').map(function(ch,i){var f=m[ch];return f?R(n1(x+i*s),n1(y+j*s),n1(s-gap),n1(s-gap),f,gap?1:0):''}).join('')}).join('')}
function pix(rows,k,m){var r=rows.split('/'),w=r[0].length,h=r.length;k=k||Math.min(80/w,60/h);return grid(rows,60-w*k/2,45-h*k/2,k,Object.assign({a:A,b:B,w:Wh,k:K,p:Pp},m||{}),-.3)}
function board(n,s,l,d){return R(60-n*s/2-3,45-n*s/2-3,n*s+6,n*s+6,K,2)+map(n*n,function(i){var r=Math.floor(i/n),q=i%n;return R(60-n*s/2+q*s,45-n*s/2+r*s,s,s,(r+q)%2?d:l)})}
function disc(x,y,r,f){return O(x,y,r,f,' stroke="'+K+'" stroke-width="1.5"')+O(x,y,r*.62,'none',' stroke="rgba(0,0,0,.25)" stroke-width="1.4"')}
function star(x,y,r,f,n,q){n=n||5;var d='';for(var i=0;i<n*2;i++){var a=Math.PI*i/n-Math.PI/2,u=i%2?r*(q||.42):r;d+=(i?'L':'M')+n1(x+Math.cos(a)*u)+' '+n1(y+Math.sin(a)*u)}return P(d+'Z',f,' stroke="'+K+'" stroke-width="1.6" stroke-linejoin="round"')}
function poly(x,y,r,n,f,rot){var d='';for(var i=0;i<n;i++){var a=Math.PI*2*i/n+(rot==null?-Math.PI/2:rot);d+=(i?'L':'M')+n1(x+Math.cos(a)*r)+' '+n1(y+Math.sin(a)*r)}return P(d+'Z',f,' stroke="'+K+'" stroke-width="1.8" stroke-linejoin="round"')}
function wheel(x,y,r,n,cols,lab){var h='';for(var i=0;i<n;i++){var a=Math.PI*2*i/n-Math.PI/2,b=Math.PI*2*(i+1)/n-Math.PI/2;h+=P('M'+x+' '+y+'L'+n1(x+Math.cos(a)*r)+' '+n1(y+Math.sin(a)*r)+'A'+r+' '+r+' 0 0 1 '+n1(x+Math.cos(b)*r)+' '+n1(y+Math.sin(b)*r)+'Z',cols[i%cols.length],' stroke="'+K+'" stroke-width=".8"')}return O(x,y,r+4,K)+O(x,y,r+3,A)+h+O(x,y,r*.34,A,' stroke="'+K+'" stroke-width="1.5"')+O(x,y,r*.13,K)}
function clock(h,m,x,y,r){x=x||60;y=y||45;r=r||30;var ha=((h%12)+m/60)*Math.PI/6,ma=m*Math.PI/30;return O(x,y,r+2,K)+O(x,y,r,'#fffaf0')+map(12,function(i){var a=i*Math.PI/6;return S('M'+n1(x+Math.sin(a)*r*.8)+' '+n1(y-Math.cos(a)*r*.8)+'L'+n1(x+Math.sin(a)*r*.92)+' '+n1(y-Math.cos(a)*r*.92),K,i%3?1.2:2.6)})+S('M'+x+' '+y+'L'+n1(x+Math.sin(ha)*r*.5)+' '+n1(y-Math.cos(ha)*r*.5),K,3.6)+S('M'+x+' '+y+'L'+n1(x+Math.sin(ma)*r*.76)+' '+n1(y-Math.cos(ma)*r*.76),B===K?A:'#c8281f',2.4)+O(x,y,2.4,K)}
function target(x,y,r){return O(x,y,r+1.5,K)+O(x,y,r,'#c8281f')+O(x,y,r*.76,'#fffaf0')+O(x,y,r*.52,'#c8281f')+O(x,y,r*.26,'#fffaf0')}
function bolt(x,y,k,f){return G('translate('+x+' '+y+') scale('+k+')',P('M4-26L-15 4H-2L-7 26 16-6H2L9-26Z',f,' stroke="'+K+'" stroke-width="'+n1(2.2/k)+'" stroke-linejoin="round"'))}
function gem(x,y,k,f){return G('translate('+x+' '+y+') scale('+k+')',P('M-14-6L-8-14H8L14-6 0 15Z',f,' stroke="'+K+'" stroke-width="1.8" stroke-linejoin="round"')+P('M-14-6H14M-8-14L-5-6 0 15 5-6 8-14M-5-6L0-14 5-6','none',' stroke="rgba(255,255,255,.75)" stroke-width="1.1"'))}
function mag(x,y,r){return S('M'+(x+r*.7)+' '+(y+r*.7)+'L'+(x+r*1.7)+' '+(y+r*1.7),K,r*.5)+S('M'+(x+r*.8)+' '+(y+r*.8)+'L'+(x+r*1.65)+' '+(y+r*1.65),A,r*.26)+O(x,y,r,'rgba(255,255,255,.28)',' stroke="'+K+'" stroke-width="6"')+O(x,y,r,'none',' stroke="'+A+'" stroke-width="3"')}
function bubble(s,x,y,w,h){return P('M'+(x-w/2+5)+' '+(y-h/2)+'h'+(w-10)+'q5 0 5 5v'+(h-10)+'q0 5-5 5h-'+(w-24)+'l-9 9v-9h0q-5 0-5-5v-'+(h-10)+'q0-5 5-5z','#fffaf0',' stroke="'+K+'" stroke-width="1.8" stroke-linejoin="round"')+T(s,x,y+6,17,K)}
function flask(x,y,cols){return map(cols.length,function(i){return R(x-7,y+22-(i+1)*11,14,11.4,cols[i],i?0:3)})+S('M'+(x-7.5)+' '+(y-26)+'V'+(y+16)+'q0 7 7.5 7t7.5-7V'+(y-26),K,2.4)}
function eye(x,y,w){return P('M'+(x-w)+' '+y+'Q'+x+' '+(y-w*.95)+' '+(x+w)+' '+y+'Q'+x+' '+(y+w*.95)+' '+(x-w)+' '+y+'Z','#fffaf0',' stroke="'+K+'" stroke-width="2.4"')+O(x,y,w*.36,B)+O(x,y,w*.17,K)+O(x-w*.1,y-w*.12,w*.08,'#fff')}
function arrow(x,y,d,f,k){return G('translate('+x+' '+y+') rotate('+d+') scale('+(k||1)+')',P('M0-14L12 0H5V13H-5V0H-12Z',f,' stroke="'+K+'" stroke-width="1.8" stroke-linejoin="round"'))}
function mount(){return P('M8 74L42 24 58 46 74 30 112 74Z',B,' stroke="'+K+'" stroke-width="1.8" stroke-linejoin="round"')+P('M42 24L33 37 40 41 46 36 51 37ZM74 30L66 39 73 43 80 38Z',Wh)}
function castle(f){return P('M30 74V34H26V22H34V28H41V22H49V34H46V46H54V38H50V28H56V34H64V28H70V38H66V46H74V34H71V22H79V28H86V22H94V34H90V74H68V62A8 8 0 0 0 52 62V74Z',f,' stroke="'+K+'" stroke-width="1.8" stroke-linejoin="round"')}
function face(x,y,r,f,m){return O(x,y,r,f,' stroke="'+K+'" stroke-width="1.8"')+O(x-r*.36,y-r*.2,r*.13,K)+O(x+r*.36,y-r*.2,r*.13,K)+S('M'+(x-r*.42)+' '+(y+r*.3)+'q'+r*.42+' '+(m||r*.42)+' '+r*.84+' 0',K,2)}
function marbles(L,r){return L.map(function(p){return O(p[0],p[1],r||7,p[2],' stroke="'+K+'" stroke-width="1.4"')+O(p[0]-(r||7)*.3,p[1]-(r||7)*.35,(r||7)*.24,'rgba(255,255,255,.8)')}).join('')}
function sum(a,op,b){return T(a,34,54,30,B)+T(op,60,53,28,A)+T(b,87,54,30,B)}
function eq(s,z){return T(s,60,45+(z||30)*.36,z||30,A)}
function chips(x,y,n,f){return map(n,function(i){return '<ellipse cx="'+x+'" cy="'+(y-i*5)+'" rx="13" ry="5.5" fill="'+f+'" stroke="'+K+'" stroke-width="1.4"/><path d="M'+(x-7)+' '+(y-i*5)+'h4M'+(x+3)+' '+(y-i*5)+'h4" stroke="#fffaf0" stroke-width="2"/>'})}
function note(x,y,k){return G('translate('+x+' '+y+') scale('+(k||1)+')','<ellipse cx="0" cy="0" rx="6.5" ry="5" transform="rotate(-20)" fill="'+K+'"/>'+S('M5.6-1.5V-24',K,2.2)+P('M5.6-24Q14-20 11-10 11-16 5.6-17Z',K))}
function brickw(x,y,w,h){return map(12,function(i){var r=Math.floor(i/4);return R(x+(i%4)*w+(r%2?w/2:0)-w/4,y+r*h,w-1.5,h-1.5,[B,A,Wh][r],1,' stroke="'+K+'" stroke-width=".8"')})}
/* ---- backgrounds ---- */
var BG={
 r:function(){var h='';for(var i=0;i<12;i++){var a=i*Math.PI/6,b=a+Math.PI/12;h+=P('M60 48L'+n1(60+Math.cos(a)*90)+' '+n1(48+Math.sin(a)*90)+'L'+n1(60+Math.cos(b)*90)+' '+n1(48+Math.sin(b)*90)+'Z','rgba(255,255,255,.13)')}return h},
 s:function(){return map(12,function(i){return P('M'+(i*22-70)+' 90L'+(i*22-10)+' 0h11L'+(i*22-59)+' 90Z','rgba(0,0,0,.1)')})},
 d:function(){return map(70,function(i){var r=Math.floor(i/10);return O((i%10)*13+(r%2?6.5:0),r*14+3,1.7,'rgba(255,255,255,.22)')})},
 h:function(){return O(60,45,37,'rgba(255,255,255,.16)')},
 k:function(){return O(60,45,37,'rgba(0,0,0,.18)')},
 b:function(){return R(0,62,120,30,'rgba(0,0,0,.22)')},
 w:function(){return map(5,function(i){return S('M0 '+(14+i*18)+'q10-8 20 0t20 0 20 0 20 0 20 0 20 0','rgba(255,255,255,.16)',2.4)})},
 c:function(){return map(48,function(i){var r=Math.floor(i/8);return (r+i)%2?R((i%8)*15,r*15,15,15,'rgba(0,0,0,.09)'):''})},
 n:function(){return ''}};
/* ---- one entry per game: [background, drawing] ---- */
var J=['#e5383b','#2f80ed','#27ae60','#f2b705','#9b51e0','#f2711c'];
var C={
golf:['b',function(){return card('8H',38,46,-10,1.1)+card('9S',62,48,4,1.1)+S('M92 72V20',K,3)+P('M92 20L74 28 92 36Z',B,' stroke="'+K+'" stroke-width="1.4"')}],
klondike:['r',function(){return casc('_ _ KH QS JD',36,28,.9,9)+casc('_ 9C 8H',66,28,.9,11)+slot(93,28,.75,'S')+slot(93,60,.75,'H')}],
freecell:['c',function(){return slot(27,28,.7)+slot(49,28,.7)+slot(71,28,.7)+card('AS',93,28,0,.7)+casc('QH JS',38,57,.75,9)+casc('10D 9C',80,57,.75,9)}],
acesup:['s',function(){return fan('AS AH AC AD',1.15)}],
spider:['h',function(){return S('M60 5V34',Wh,1.6)+S('M50 44Q34 30 26 42M50 48Q32 44 24 58M52 52Q38 56 34 70M70 44Q86 30 94 42M70 48Q88 44 96 58M68 52Q82 56 86 70',K,3)+O(60,48,13,K)+O(60,34,7,K)+suit('S',60,48,1.4,A)+O(57,33,1.6,B)+O(63,33,1.6,B)}],
yukon:['n',function(){return O(92,22,9,A)+mount()+card('KS',36,58,-8,.85)+card('QH',56,61,4,.85)}],
thieves:['s',function(){return fan('4H 0S 4D 0C',.9,46).replace(/>0</g,'>40<')+S('M24 70L96 20',K,6)+S('M34 63L94 21',Wh,3)+S('M27 58L37 70',A,5)}],
scorpion:['h',function(){return S('M44 60Q30 66 28 54M50 62Q42 74 36 72M66 62Q74 74 80 72M72 60Q86 66 88 54',K,3.4)+S('M58 56Q64 40 78 40 94 38 90 24 86 14 76 20',K,8)+S('M58 56Q64 40 78 40 94 38 90 24 86 14 76 20',B,4.6)+P('M78 14L66 22 78 26Z',A,' stroke="'+K+'" stroke-width="1.4"')+'<ellipse cx="57" cy="58" rx="16" ry="10" fill="'+B+'" stroke="'+K+'" stroke-width="2"/>'+suit('H',57,58,1.1,A)}],
bakers:['r',function(){return big('13',54,A)}],
canfield:['s',function(){return card('',34,46,-4,1.15)+card('KD',62,46,0,1.15)+card('AC',90,46,4,1.15)}],
eightoff:['d',function(){return big('8',62,A)+slot(24,45,.8)+slot(96,45,.8)}],
castle:['r',function(){return castle(A)+suit('H',60,55,1.3,B)}],
calc:['c',function(){return row('AH 2S 3D 4C',45,.95,25)}],
simon:['w',function(){return casc('KH QH JH 10H 9H',40,26,.85,9.5)+casc('KS QS JS',80,26,.85,9.5)}],
mahjong:['r',function(){return map(5,function(i){var x=[34,60,86,47,73][i],y=[56,56,56,34,34][i];return G('translate('+x+' '+y+')',R(-11,-14,24,32,'#0b3d2e',3)+R(-12,-16,24,31,'#fffaf0',3,' stroke="'+K+'" stroke-width="1.5"')+[O(0,0,6,'#c8281f')+O(0,0,2.4,'#fffaf0'),S('M-4-9V8M4-9V8','#1d7a4c',3),O(-4,-6,3,'#20418f')+O(4,6,3,'#c8281f'),S('M-6-7H6M0-11V9M-6 1H6','#c8281f',2.6),S('M-5-8H5V-1H-5ZM0-1V9','#1d7a4c',2.4)][i])})}],
sudoku:['h',function(){return R(31,16,58,58,'#fffaf0',2,' stroke="'+K+'" stroke-width="2.4"')+S('M50.3 16V74M69.6 16V74M31 35.3H89M31 54.6H89',K,1.8)+T('5',40.6,32,16,K)+T('3',60,51.5,16,B)+T('8',79.4,32,16,K)+T('1',40.6,70.5,16,B)+T('9',79.4,70.5,16,K)+T('7',40.6,51.5,16,K)}],
sudoku2:['c',function(){return poly(60,45,33,6,'#fffaf0',0)+S('M60 45L93 45M60 45L43.5 16.5M60 45L43.5 73.5',K,2)+T('4',72,37,18,B)+T('2',72,66,18,K)+T('6',41,51,18,K)}],
wordsearch:['n',function(){var L='PLAYQWORDSZKFUNEVXTILEBG'.split('');return map(24,function(i){return T(L[i],18+(i%6)*17,24+Math.floor(i/6)*18,13,'rgba(255,255,255,.62)')})+S('M18 19H69',B,14,' opacity=".85"')+['P','L','A','Y'].map(function(l,i){return T(l,18+i*17,24,14,Wh)}).join('')+mag(78,48,14)}],
jewel:['r',function(){return gem(34,34,1.25,J[0])+gem(62,28,1.1,J[3])+gem(88,36,1.25,J[2])+gem(46,62,1.1,J[1])+gem(76,62,1.25,J[4])}],
g2048:['h',function(){return [['2','#fff1d6',K],['16','#f59b4c','#fff'],['8','#f2b36b',K],['2048','#cf3227','#fff']].map(function(q,i){var x=33+(i%2)*28,y=18+Math.floor(i/2)*28;return R(x,y,26,26,q[1],4,' stroke="'+K+'" stroke-width="1.6"')+T(q[0],x+13,y+13+(i===3?3.6:5.6),i===3?10:16,q[2])}).join('')}],
mines:['c',function(){return O(60,47,21,A)+S('M60 17V77M30 47H90M39 26L81 68M81 26L39 68',A,5)+O(60,47,19,A)+O(53,40,5,'rgba(255,255,255,.75)')+S('M60 26q2-12 14-10',K,2.4)+star(77,17,7,B,8,.5)}],
lights:['k',function(){return map(9,function(i){var on='101010111'[i]==='1';return R(34+(i%3)*18,19+Math.floor(i/3)*18,16,16,on?'#fff3b0':A,4,' stroke="'+K+'" stroke-width="1.6"')+(on?O(42+(i%3)*18,27+Math.floor(i/3)*18,4,Pp):'')})}],
slide:['s',function(){return map(8,function(i){return R(33+(i%3)*18.5,17+Math.floor(i/3)*18.5,17,17,'#fffaf0',3,' stroke="'+K+'" stroke-width="1.6"')+T([1,2,3,4,5,6,7,8][i],41.5+(i%3)*18.5,31+Math.floor(i/3)*18.5,13,i===7?B:A)})+arrow(79,63,-90,B,.55)}],
hanoi:['b',function(){return S('M60 14V70M22 71H98',A,5)+map(4,function(i){return R(60-(14+i*7),32+i*9.4,(14+i*7)*2,8.4,[B,'#fffaf0','#2f80ed',B][i],4,' stroke="'+K+'" stroke-width="1.5"')})}],
echo:['r',function(){return R(24,24,72,44,'#fffaf0',3,' stroke="'+K+'" stroke-width="2"')+map(5,function(i){return S('M'+(36+i*12)+' 26V67',K,1.4)})+R(48,25,12,42,B)+map(5,function(i){return i===2?'':R(32+i*12,25,8,25,A,1)})}],
nono:['h',function(){return pix('..aa.aa../.aaaaaaa./.abaaaaa./.aaaaaaa./..aaaaa../...aaa.../....a....',6.8)}],
flood:['n',function(){return map(60,function(i){return R((i%10)*12,Math.floor(i/10)*15,12,15,['#cf3227','#2f80ed','#27ae60','#f7d046','#1d2b53'][(i*7+(i%4)*3+Math.floor(i/7))%5])})+P('M0 0H60L48 30 60 45 36 60 24 90H0Z','#cf3227')+S('M60 0L48 30 60 45 36 60 24 90',Wh,2.4)}],
code:['s',function(){return R(36,38,48,36,A,5,' stroke="'+K+'" stroke-width="2"')+S('M46 38V28a14 14 0 0 1 28 0V38',A,6)+marbles([[47,56,J[0]],[60,56,J[3]],[73,56,J[2]]],5.4)}],
water:['w',function(){return flask(34,46,[J[1],J[1],J[0]])+flask(60,46,[J[2],J[3],J[2]])+flask(86,46,[J[0],J[0],J[0],J[0]])}],
pipe:['c',function(){return S('M8 28H44V62H76V28H112',K,17)+S('M8 28H44V62H76V28H112',B,12)+S('M8 26H42M46 60H74M78 26H112','rgba(255,255,255,.5)',2.4)+R(38,40,12,8,A,2)+R(70,40,12,8,A,2)}],
peg:['h',function(){return O(60,45,32,A)+map(25,function(i){var x=i%5,y=Math.floor(i/5);if((x===0||x===4)&&(y===0||y===4))return'';return i===12?O(60,45,3.6,K):O(38+x*11,23+y*11,4.3,B,' stroke="'+K+'" stroke-width="1"')})}],
takuzu:['n',function(){return map(16,function(i){var b='0110100110010110'[i]==='1';return O(33+(i%4)*18,18+Math.floor(i/4)*18,7.4,b?A:'#fffaf0',' stroke="'+K+'" stroke-width="1.5"')})}],
futo:['s',function(){return tiles('3 1','w_w',45,28)+T('&gt;',60,56,32,B)}],
sky:['d',function(){return [[16,40,18],[36,22,16],[54,12,18],[74,32,14],[90,48,18]].map(function(q,i){return R(q[0],q[1],q[2],76-q[1],[A,B,A,'#fffaf0',A][i],0,' stroke="'+K+'" stroke-width="1.5"')+map(Math.floor((70-q[1])/10),function(k){return R(q[0]+4,q[1]+5+k*10,3,4,i===3?A:'#ffe27a')+R(q[0]+q[2]-7,q[1]+5+k*10,3,4,i===3?A:'#ffe27a')})}).join('')+R(8,75,104,3,K)}],
shik:['n',function(){return R(30,15,34,28,'#fffaf0',2,' stroke="'+K+'" stroke-width="2"')+R(66,15,24,44,B,2,' stroke="'+K+'" stroke-width="2"')+R(30,45,34,30,A,2,' stroke="'+K+'" stroke-width="2"')+R(66,61,24,14,'#fffaf0',2,' stroke="'+K+'" stroke-width="2"')+T('6',47,36,19,A)+T('8',78,44,19,'#fff')+T('9',47,67,19,'#fff')+T('2',78,73,12,A)}],
m24:['r',function(){return big('24',52)}],
ten:['d',function(){return O(40,45,20,A)+O(80,45,20,B)+T('3',40,54,26)+T('7',80,54,26)+S('M58 45h4',K,4)}],
maze:['n',function(){return S('M18 14H102V76H18V26M30 26V64H56M30 26H68V40H44V52M80 14V52H56M92 26V64H68V76',A,4)+O(24,20,3.6,B)+star(74,70,6,B)}],
queens:['c',function(){return P('M32 66L25 28 42 46 48 20 60 44 72 20 78 46 95 28 88 66Z',A,' stroke="'+K+'" stroke-width="2" stroke-linejoin="round"')+R(31,66,58,8,B,2,' stroke="'+K+'" stroke-width="1.6"')+[25,48,72,95].map(function(x,i){return O(x,[27,19,19,27][i],4,B,' stroke="'+K+'" stroke-width="1.4"')}).join('')}],
calcu:['s',function(){return R(28,18,64,54,'#fffaf0',3,' stroke="'+K+'" stroke-width="2"')+S('M60 18V72M28 45H92',K,2)+T('÷',44,41,22,B)+T('×',76,41,22,B)+T('+',44,68,22,A)+T('−',76,68,22,A)}],
soko:['b',function(){return R(48,30,36,36,A,2,' stroke="'+K+'" stroke-width="2"')+S('M52 34L80 62M80 34L52 62',Pp,3)+R(50,32,32,32,'none',0,' stroke="'+Pp+'" stroke-width="3"')+arrow(28,48,90,B,1.1)}],
twist:['h',function(){return map(4,function(i){return R(41+(i%2)*20,26+Math.floor(i/2)*20,18,18,[B,A,'#fffaf0',B][i],3,' stroke="'+K+'" stroke-width="1.6"')})+S('M86 26A33 33 0 0 1 86 64M34 64A33 33 0 0 1 34 26',A,4)+P('M80 68L92 68 86 58Z',A)+P('M28 22L40 22 34 32Z',A)}],
hitori:['n',function(){return map(16,function(i){var b='0100100000100001'[i]==='1';return R(31+(i%4)*15,16+Math.floor(i/4)*15,14,14,b?K:'#fffaf0',1)+T('4213314221341432'[i],38+(i%4)*15,27.5+Math.floor(i/4)*15,11,b?'#5b5048':A)})}],
fillpix:['d',function(){return pix('.bb...bb./bwbb.bbbb/bbbbbbbbb/.bbbbbbb./..bbbbb../...bbb.../....b....',7)}],
yacht:['w',function(){return dice([5,5,5,5,5],25)}],
farkle:['r',function(){return dice([1,1,5,5,1,3],24)}],
pig:['h',function(){return O(60,46,25,'#ff9eb0',' stroke="'+K+'" stroke-width="2"')+P('M40 30L36 14 52 22ZM80 30L84 14 68 22Z','#ff9eb0',' stroke="'+K+'" stroke-width="2" stroke-linejoin="round"')+'<ellipse cx="60" cy="52" rx="11" ry="8" fill="#ff7a93" stroke="'+K+'" stroke-width="1.8"/>'+O(56,52,2,K)+O(64,52,2,K)+O(50,39,2.6,K)+O(70,39,2.6,K)}],
shutbox:['s',function(){return R(16,26,88,40,B,3,' stroke="'+K+'" stroke-width="2"')+map(6,function(i){return R(20+i*13.6,i===2||i===4?46:30,12,i===2||i===4?14:30,A,2,' stroke="'+K+'" stroke-width="1.3"')+(i===2||i===4?'':T(i+1,26+i*13.6,51,14,K))})}],
liars:['s',function(){return P('M38 22H82L76 66H44Z',B,' stroke="'+K+'" stroke-width="2" stroke-linejoin="round"')+S('M40 32H80M42 56H78',A,3)+die(6,26,66,18,-12)+die(2,95,64,18,14)+'<ellipse cx="60" cy="22" rx="22" ry="5" fill="'+K+'"/>'}],
scc:['w',function(){return P('M26 56H94L84 72H36Z',B,' stroke="'+K+'" stroke-width="2" stroke-linejoin="round"')+S('M60 56V16',K,3)+P('M63 18Q88 30 86 50H63Z','#fffaf0',' stroke="'+K+'" stroke-width="1.8"')+P('M57 24Q40 34 38 50H57Z',A,' stroke="'+K+'" stroke-width="1.8"')}],
pokerd:['r',function(){return [['A',28,-12],['K',60,4],['Q',92,12]].map(function(q){return G('translate('+q[1]+' 45) rotate('+q[2]+')',R(-14,-14,28,28,'#fffaf0',5,' stroke="'+K+'" stroke-width="2"')+T(q[0],0,8,22,q[0]==='K'?'#c8281f':K))}).join('')}],
bunco:['d',function(){return dice([2,2,2],31)}],
beetle:['h',function(){return S('M36 34L46 42M34 50H46M38 68L47 58M84 34L74 42M86 50H74M82 68L73 58M54 24L48 14M66 24L72 14',K,3)+'<ellipse cx="60" cy="50" rx="17" ry="22" fill="'+B+'" stroke="'+K+'" stroke-width="2"/>'+O(60,28,8,K)+S('M60 30V71',A,2)+O(53,46,3,A)+O(67,46,3,A)+O(54,58,3,A)+O(66,58,3,A)}],
mexico:['r',function(){return P('M10 60Q60 84 110 60 92 54 80 54 78 24 60 24T40 54Q28 54 10 60Z',A,' stroke="'+K+'" stroke-width="2"')+S('M40 50Q60 58 80 50',B,5)+die(2,24,30,18,-12)+die(1,97,30,18,12)}],
lcr:['s',function(){return [['L',28],['C',60],['R',92]].map(function(q,i){return G('translate('+q[1]+' 45)',R(-14,-14,28,28,'#fffaf0',5,' stroke="'+K+'" stroke-width="2"')+T(q[0],0,8,22,[K,'#c8281f',B][i]))}).join('')}],
skunk:['h',function(){return P('M40 72Q26 40 52 38 50 12 78 14 100 18 90 44 84 28 72 34 84 50 78 72Z',K)+S('M48 70Q44 48 64 40 60 20 82 22','#fffaf0',6)+O(37,58,10,K)+S('M33 50L40 64','#fffaf0',3)+O(33,58,1.7,'#fffaf0')}],
golfd:['b',function(){return S('M78 70V14',K,3)+P('M78 14L104 23 78 33Z',A,' stroke="'+K+'" stroke-width="1.6"')+'<ellipse cx="78" cy="71" rx="13" ry="4" fill="'+K+'"/>'+die(4,40,56,28,-10)}],
qwixx:['n',function(){return [J[0],J[3],J[2],J[1]].map(function(f,i){return R(14,14+i*16,92,14,f,3,' stroke="'+K+'" stroke-width="1.4"')+map(7,function(k){return T(i>1?12-k:k+2,23+k*12.4,25+i*16,9,'#fff')})}).join('')+S('M18 18l9 8M27 18l-9 8M43 34l9 8M52 34l-9 8',K,2.4)}],
ludo:['n',function(){return R(28,13,64,64,'#fffaf0',3,' stroke="'+K+'" stroke-width="2"')+R(28,13,25,25,J[0],2)+R(67,13,25,25,J[2],2)+R(28,52,25,25,J[1],2)+R(67,52,25,25,J[3],2)+[[40,25],[80,25],[40,65],[80,65]].map(function(q){return O(q[0],q[1],7,'#fffaf0')}).join('')+poly(60,45,8,4,K)+R(58.5,16,3,21,J[2])+R(58.5,53,3,21,J[1])}],
threes:['s',function(){return dice([3],50)}],
chicago:['d',function(){return [[14,44,14],[30,30,16],[48,14,18],[68,26,14],[84,38,20]].map(function(q,i){return R(q[0],q[1],q[2],70-q[1],B,0,' stroke="'+K+'" stroke-width="1.4"')}).join('')+S('M53 14V6M61 14V6',B,2)+die(6,40,66,20,-8)+die(5,78,66,20,8)}],
dwar:['r',function(){return die(6,36,45,34,-12)+die(2,86,45,34,12,B,'#fffaf0')+T('v',61,52,18,A)}],
ceelo:['h',function(){return dice([4,5,6],30)}],
dmerge:['n',function(){return die(2,28,30,22,0)+die(2,28,60,22,0)+arrow(56,45,90,A,.9)+die(3,88,45,36,0,A)}],
tenzi:['c',function(){return map(10,function(i){return die(6,20+(i%5)*20,33+Math.floor(i/5)*25,17,[-8,6,-3,9,-6][i%5])})}],
knuckle:['s',function(){return S('M34 28L86 62',K,17)+S('M34 28L86 62','#fffaf0',13)+[[29,22],[24,32],[96,58],[90,69]].map(function(q){return O(q[0]+3,q[1]+2,8.5,'#fffaf0',' stroke="'+K+'" stroke-width="2"')}).join('')+S('M36 29L84 61','#fffaf0',11)+die(4,86,26,20,12)+die(4,32,66,20,-10)}],
dbingo:['n',function(){return R(28,13,64,64,'#fffaf0',3,' stroke="'+K+'" stroke-width="2"')+map(25,function(i){var on=i%6===0;return O(37+(i%5)*11.5,22+Math.floor(i/5)*11.5,4.6,on?Pp:'#e5d6b8')})+S('M34 19L86 71',B,3)}],
dice21:['r',function(){return big('21',50,A)}],
fifteens:['h',function(){return target(60,45,30)+T('15',60,52,20,K,' stroke="#fffaf0" stroke-width="4" paint-order="stroke"')}],
react:['r',function(){return bolt(60,45,1.25,B)}],
whack:['b',function(){return '<ellipse cx="50" cy="70" rx="28" ry="7" fill="'+K+'"/>'+P('M32 70V50a18 18 0 0 1 36 0V70Z','#a9714b',' stroke="'+K+'" stroke-width="2"')+O(44,48,2.4,K)+O(56,48,2.4,K)+O(50,55,4,'#ff9eb0',' stroke="'+K+'" stroke-width="1.2"')+G('rotate(28 88 30)',R(84,24,6,44,B,2,' stroke="'+K+'" stroke-width="1.6"')+R(72,12,30,18,A,4,' stroke="'+K+'" stroke-width="2"'))}],
aim:['k',function(){return target(60,45,27)+S('M60 8V24M60 66V82M23 45H39M81 45H97',A,3.4)}],
stroop:['n',function(){return T('RED',60,30,22,'#2456c9')+T('BLUE',60,53,22,'#1f8a4c')+T('GREEN',60,76,22,B)}],
oddc:['n',function(){return map(12,function(i){return R(23+(i%4)*19,17+Math.floor(i/3.99)*20,17,17,i===6?B:A,4)})}],
nummem:['h',function(){return big('8351',34,B)}],
chimp:['d',function(){return O(37,44,9,'#8a5a34',' stroke="'+K+'" stroke-width="2"')+O(83,44,9,'#8a5a34',' stroke="'+K+'" stroke-width="2"')+O(60,43,24,'#8a5a34',' stroke="'+K+'" stroke-width="2"')+P('M60 30Q44 24 46 42 42 62 60 63 78 62 74 42 76 24 60 30Z','#f2cc9d')+O(52,40,3,K)+O(68,40,3,K)+S('M51 53Q60 59 69 53',K,2.2)}],
typing:['s',function(){return R(18,24,84,46,'#fffaf0',5,' stroke="'+K+'" stroke-width="2"')+map(21,function(i){var r=Math.floor(i/7);return R(24+(i%7)*10.6,30+r*10.5,8.6,8.4,(i===9||i===4)?B:A,2)})+R(38,61,44,6,A,2)}],
tapspd:['h',function(){return O(60,34,20,'none',' stroke="'+B+'" stroke-width="3"')+O(60,34,11,'none',' stroke="'+B+'" stroke-width="3"')+P('M54 34a6 6 0 0 1 12 0V52l14 4q6 2 4 10L80 82H50L38 62q-2-6 5-6l11 5Z','#fffaf0',' stroke="'+K+'" stroke-width="2" stroke-linejoin="round"')}],
mathsp:['s',function(){return big('7+8',36,B)}],
schulte:['n',function(){return map(9,function(i){return R(33+(i%3)*18.4,17+Math.floor(i/3)*18.4,17,17,i===4?B:'#fffaf0',2,' stroke="'+K+'" stroke-width="1.4"')+T('712936584'[i],41.5+(i%3)*18.4,30.5+Math.floor(i/3)*18.4,13,A)})}],
rhythm:['r',function(){return S('M28 14L52 34M92 14L68 34',K,5)+S('M28 14L52 34M92 14L68 34','#fffaf0',2.6)+P('M30 40V62Q60 80 90 62V40Z',B,' stroke="'+K+'" stroke-width="2"')+'<ellipse cx="60" cy="40" rx="30" ry="10" fill="#fffaf0" stroke="'+K+'" stroke-width="2"/>'+S('M36 48L46 66 60 52 74 66 84 48',A,2)}],
stack:['b',function(){return [[24,68,72,A],[30,58,62,B],[36,48,54,'#fffaf0'],[36,38,44,A],[42,28,36,B],[60,14,36,'#fffaf0']].map(function(q){return R(q[0],q[1],q[2],10,q[3],1,' stroke="'+K+'" stroke-width="1.6"')}).join('')}],
stopline:['n',function(){return R(12,34,96,22,'#fffaf0',11,' stroke="'+K+'" stroke-width="2"')+R(50,35,20,20,'#27ae60')+R(36,35,14,20,B)+R(70,35,14,20,B)+S('M63 22V68',A,5)}],
mirror:['n',function(){return S('M60 12V78',A,2.4,' stroke-dasharray="4 5"')+P('M52 20H34V34H22V52H40V68H52Z',B,' stroke="'+K+'" stroke-width="2"')+P('M68 20H86V34H98V52H80V68H68Z','#fffaf0',' stroke="'+K+'" stroke-width="2"')}],
nback:['s',function(){return map(4,function(i){return R(14+i*24,34,21,24,i===0||i===2?B:'#fffaf0',4,' stroke="'+K+'" stroke-width="1.6"')})+S('M73 28Q48 6 26 27',A,3.4)+P('M20 24L32 20 29 33Z',A)}],
qcount:['n',function(){return marbles([[26,28,A],[48,20,B],[74,26,A],[96,36,B],[34,52,B],[58,46,A],[82,56,A],[48,70,A],[68,71,B],[98,66,A],[20,70,A]],7.5)}],
anagram:['h',function(){return tiles('RACE','wwyw',31,20,2)+tiles('CARE','gggg',62,20)}],
bigger:['s',function(){return O(38,46,24,B,' stroke="'+K+'" stroke-width="2"')+O(88,54,14,'#fffaf0',' stroke="'+K+'" stroke-width="2"')+T('9',38,56,28)+T('6',88,60,16,A)}],
dodge:['n',function(){return P('M34 90L48 0H72L86 90Z',A)+S('M60 4V20M60 32V50M60 64V84','#fffaf0',3)+G('translate(70 58)',R(-8,-14,16,28,B,5,' stroke="'+K+'" stroke-width="1.8"')+R(-5.5,-6,11,7,'#fffaf0',2))+G('translate(52 26) scale(.7)',R(-8,-14,16,28,'#fffaf0',5,' stroke="'+K+'" stroke-width="2"')+R(-5.5,2,11,7,A,2))}],
wguess:['n',function(){return tiles('CRANE','kyykk',22,17)+tiles('ROAST','yykyk',44,17)+tiles('SOLVE','ggggg',66,17)}],
wmulti:['n',function(){return map(4,function(i){return map(9,function(k){return R((i%2?66:18)+(k%3)*12,(i>1?48:12)+Math.floor(k/3)*10,11,9,['#fffaf0',TC.y,TC.g][(k*5+i*3+Math.floor(k/3)*2)%3],1.5,' stroke="'+K+'" stroke-width=".9"')})})}],
wjotto:['s',function(){return tiles('WORD','kkkk',58,22)+S('M48 40V30a12 12 0 0 1 24 0V40',A,6)+O(60,24,0,A)}],
whang:['b',function(){return S('M24 74H60M34 74V14H76V24',A,5)+S('M34 28L48 14',A,3)+O(76,31,7,'#fffaf0',' stroke="'+K+'" stroke-width="2"')+S('M76 38V56M76 43L66 50M76 43L86 50M76 56L69 68M76 56L83 68','#fffaf0',3)}],
wwheel:['r',function(){return wheel(60,46,30,10,[J[0],J[3],J[2],J[1],'#fffaf0'])+P('M54 6H66L60 18Z',B,' stroke="'+K+'" stroke-width="1.6"')}],
wcrypt:['c',function(){return T('X Q J',60,34,22,A)+S('M36 42V48M60 42V48M84 42V48',Wh,2.6)+tiles('A_E','w_w',64,22).replace(/>_</g,'>?<')}],
wladder:['n',function(){return S('M36 10V80M84 10V80',A,4)+tiles('COLD','kkkk',20,13)+tiles('CORD','kkgk',37,13)+tiles('WORD','gkkk',54,13)+tiles('WARM','gggg',71,13)}],
wpyr:['s',function(){return tiles('STONE','w',22,17)+tiles('NOTE','w',42,17)+tiles('TEN','y',62,17)}],
wboggle:['h',function(){return map(9,function(i){return R(32+(i%3)*19.4,16+Math.floor(i/3)*19.4,18,18,'#fffaf0',4,' stroke="'+K+'" stroke-width="1.5"')+T('PLAGAYMEW'[i],41+(i%3)*19.4,30+Math.floor(i/3)*19.4,13,K)})+S('M41 25L60.4 25 41 44.5 60.4 44.5',B,4,' opacity=".6"')}],
wbee:['n',function(){return [[60,45],[60,18],[60,72],[36.6,31.5],[83.4,31.5],[36.6,58.5],[83.4,58.5]].map(function(q,i){return poly(q[0],q[1],14.6,6,i?'#fffaf0':A,0)+T('HONEYBZ'[i],q[0],q[1]+6,16,K)}).join('')}],
wbuild:['b',function(){return tiles('FUN','www',25,19)+tiles('BUILD','gyrgy',46,19)+tiles('WORDS','wwwww',67,19)}],
wcount:['s',function(){return T('longest',60,38,25,A)+S('M18 52H102M18 46V58M102 46V58',Wh,3)+T('7',60,74,17,Wh)}],
wbomb:['r',function(){return O(56,52,25,K)+O(47,42,5,'rgba(255,255,255,.5)')+R(66,24,12,10,K,2,' transform="rotate(35 72 29)"')+S('M78 24Q86 10 98 18',A,3)+star(99,18,9,B,8,.45)+T('TH',56,60,22,A)}],
wchain:['s',function(){return map(4,function(i){return '<rect x="'+(12+i*24)+'" y="'+(i%2?36:33)+'" width="30" height="'+(i%2?18:24)+'" rx="10" fill="none" stroke="'+K+'" stroke-width="9"/><rect x="'+(12+i*24)+'" y="'+(i%2?36:33)+'" width="30" height="'+(i%2?18:24)+'" rx="10" fill="none" stroke="'+(i%2?B:A)+'" stroke-width="5.5"/>'})}],
wvowel:['c',function(){return tiles('V W L','w_w_w',45,20)}],
wgap:['h',function(){return tiles('G P','w_w',45,28)}],
whid:['n',function(){return ['XQHZKP','JWORDV','BNKFTG'].map(function(s,j){return s.split('').map(function(l,i){var on=j===1&&i>0&&i<5;return T(l,20+i*16,28+j*23,on?21:16,on?A:'rgba(255,255,255,.38)')}).join('')}).join('')+R(26,31,68,25,'none',12,' stroke="'+B+'" stroke-width="3.4"')}],
wspell:['s',function(){return T('recieve',60,34,21,'rgba(255,255,255,.7)')+S('M18 28H102',B,4)+T('receive',60,64,21,A)+S('M40 74l6 5 12-10',Wh,3.4)}],
wodd:['d',function(){return [['apple',22],['pear',42],['chair',62]].map(function(q,i){return R(26,q[1]-10,68,18,i===2?B:'#fffaf0',9,' stroke="'+K+'" stroke-width="1.6"')+T(q[0],60,q[1]+4,13,i===2?'#fff':K)}).join('')}],
wsort:['n',function(){return R(14,42,42,34,A,4,' stroke="'+K+'" stroke-width="2"')+R(64,42,42,34,B,4,' stroke="'+K+'" stroke-width="2"')+R(20,42,30,5,K)+R(70,42,30,5,K)+G('rotate(-8 42 24)',R(24,16,36,16,'#fffaf0',3,' stroke="'+K+'" stroke-width="1.5"')+T('blue',42,28,12,K))+S('M64 24Q80 22 82 34',Wh,3)}],
wrecall:['h',function(){return bubble('moon',60,38,64,34)+O(36,72,3,Wh)}],
wrain:['w',function(){return ['A','T','S','E','R','O'].map(function(l,i){var x=16+i*17.6,y=[26,50,20,64,38,58][i];return S('M'+x+' '+(y-22)+'V'+(y-14),A,2)+T(l,x,y+5,21,i%2?A:Wh)}).join('')}],
watoz:['r',function(){return T('A',30,56,36,A)+T('Z',90,56,36,A)+S('M50 45H70',Wh,4)+P('M66 38L76 45 66 52Z',Wh)}],
walpha:['s',function(){return [['ant',20],['bat',42],['cow',64]].map(function(q,i){return R(24+i*8,q[1]-9,58,18,'#fffaf0',3,' stroke="'+K+'" stroke-width="1.6"')+T(q[0],53+i*8,q[1]+5,14,[B,'#1f8a4c',K][i])}).join('')}],
whalv:['c',function(){return P('M16 28H56V38a7 7 0 0 1 0 14V62H16Z',A,' stroke="'+K+'" stroke-width="2"')+P('M64 28H104V62H64V52a7 7 0 0 0 0-14Z',B,' stroke="'+K+'" stroke-width="2"')+T('sun',35,51,15,K)+T('set',86,51,15,'#fff')}],
zcap:['r',function(){return P('M28 40L60 18 92 40Z',A,' stroke="'+K+'" stroke-width="2" stroke-linejoin="round"')+map(4,function(i){return R(34+i*15,43,7,22,'#fffaf0',0,' stroke="'+K+'" stroke-width="1.5"')})+R(27,66,66,7,A,0,' stroke="'+K+'" stroke-width="1.8"')+star(60,32,5,B)}],
zflag:['w',function(){return S('M30 12V80',K,4)+P('M32 16Q50 8 66 17T100 16V52Q82 60 66 52T32 53Z','#fffaf0',' stroke="'+K+'" stroke-width="2"')+P('M32 16Q50 8 66 17T100 16V28Q82 37 66 29T32 28Z',B)+P('M32 41Q50 33 66 41T100 41V52Q82 60 66 52T32 53Z',A)}],
zcont:['d',function(){return O(60,45,30,'#bfe6ea',' stroke="'+K+'" stroke-width="2.2"')+P('M42 24Q56 16 62 24 58 34 50 34 52 46 44 50 34 44 34 34ZM66 38Q84 30 88 44 82 62 72 66 66 56 68 50 60 46 66 38ZM48 60Q56 58 58 66 52 72 46 68Z',A,' stroke="'+K+'" stroke-width="1.3"')}],
zstate:['s',function(){return P('M20 30L40 26 72 28 80 34 96 24 100 30 88 46 86 58 80 60 84 70 78 68 72 60 60 62 56 70 48 60 28 56 20 44Z',A,' stroke="'+K+'" stroke-width="2" stroke-linejoin="round"')+star(54,44,9,B)}],
zelem:['c',function(){return R(36,14,48,62,'#fffaf0',3,' stroke="'+K+'" stroke-width="2.4"')+T('Au',60,56,28,B)+T('79',47,28,11,K)}],
zroman:['h',function(){return big('XIV',38,A)}],
zbase:['n',function(){return T('1011',60,36,28,A)+T('0110',60,66,28,'rgba(255,255,255,.55)')}],
zclock:['r',function(){return clock(10,10)}],
ztime:['s',function(){return clock(3,0,38,45,22)+T('+45',88,54,20,A)}],
zcal:['n',function(){return R(30,16,60,58,'#fffaf0',4,' stroke="'+K+'" stroke-width="2"')+R(30,16,60,15,B,4)+S('M44 12V20M76 12V20',K,3.4)+T('29',60,64,30,K)}],
zunit:['s',function(){return G('rotate(-14 60 45)',R(8,32,104,26,A,2,' stroke="'+K+'" stroke-width="2"')+map(13,function(i){return S('M'+(16+i*7.4)+' 33V'+(i%4?40:47),K,1.6)}))+T('cm',84,75,15,Wh)}],
zpct:['r',function(){return big('%',56,A)}],
zfrac:['h',function(){return O(60,45,29,'#fffaf0',' stroke="'+K+'" stroke-width="2.2"')+P('M60 45V16A29 29 0 1 1 31 45Z',B)+S('M60 16V74M31 45H89',K,2)+T('¾'.length?'3/4':'',100,80,0,K)}],
zprime:['d',function(){return big('17',50,Wh)}],
zseq:['s',function(){return map(4,function(i){return O(20+i*27,45,5+i*2.8,i===3?'none':A,' stroke="'+(i===3?A:K)+'" stroke-width="2"'+(i===3?' stroke-dasharray="4 4"':''))})+T('?',101,52,19,A)}],
zest:['w',function(){return target(66,48,22)+S('M22 18L64 46',K,4)+S('M22 18L62 45',A,2)+P('M22 18L14 20 20 10Z',B)}],
zcolor:['n',function(){return P('M60 14C88 14 98 34 92 48 88 58 76 50 70 56 64 64 74 74 60 76 38 76 26 62 26 45S40 14 60 14Z','#fffaf0',' stroke="'+K+'" stroke-width="2.2"')+[[44,32,J[0]],[62,25,J[3]],[80,36,J[1]],[38,50,J[2]],[48,64,J[4]]].map(function(q){return O(q[0],q[1],5.6,q[2])}).join('')}],
zemoji:['h',function(){return face(60,45,28,'#ffd43b')+S('M44 32q5-4 9 0M67 30q5-5 10-1',K,2.4)}],
zmorse:['n',function(){return [[1,1,1],[2,2,2],[1,1,1]].map(function(r,j){return r.map(function(v,i){return v===1?O(40+i*20,24+j*21,5,A):R(28+i*23,41,18,8,Wh,4)}).join('')}).join('')}],
znato:['s',function(){return tiles('ABC','w',28,20)+T('alfa bravo',60,60,16,A)+T('charlie',60,77,16,A)}],
zanim:['r',function(){return star(60,45,33,'#c9622a',12,.78)+O(60,46,19,'#f6c667',' stroke="'+K+'" stroke-width="1.8"')+O(53,41,2.4,K)+O(67,41,2.4,K)+P('M55 49H65L60 54Z',K)+S('M60 54V57Q55 62 51 58M60 57Q65 62 69 58',K,1.8)}],
zshape:['n',function(){return poly(30,32,15,3,B)+poly(62,30,15,5,A)+poly(94,32,15,6,'#fffaf0')+poly(46,63,14,4,'#fffaf0',Math.PI/4)+poly(78,63,14,8,B,Math.PI/8)}],
zcomp:['h',function(){return O(60,45,30,'#fffaf0',' stroke="'+K+'" stroke-width="2.4"')+T('N',60,26,10,K)+P('M60 22L67 45H53Z',B)+P('M60 70L67 45H53Z',K)+O(60,45,3.4,A)}],
zchange:['s',function(){return R(14,26,62,34,'#7fb685',3,' stroke="'+K+'" stroke-width="2"')+O(45,43,10,'#fffaf0')+T('5',45,50,17,K)+marbles([[84,34,A],[96,50,'#c9cdd3'],[80,62,'#c9824a']],10)}],
znote:['n',function(){return R(10,16,100,58,'#fffaf0',3,' stroke="'+K+'" stroke-width="1.8"')+map(5,function(i){return S('M12 '+(29+i*8)+'H108',K,1)})+note(34,57,1)+note(62,45,1)+note(90,53,1)}],
mdigit:['s',function(){return big('4 7 2',34,A)}],
mletter:['h',function(){return tiles('KRTB','wyww',45,22)}],
msimon:['n',function(){return O(60,45,34,K)+P('M58 43V14A31 31 0 0 0 29 43Z',J[2])+P('M62 43V14A31 31 0 0 1 91 43Z',J[0])+P('M58 47V76A31 31 0 0 1 29 47Z',J[3])+P('M62 47V76A31 31 0 0 0 91 47Z',J[1])+O(60,45,10,K)+O(60,45,6.5,'#fffaf0')}],
mflash:['n',function(){return map(16,function(i){var on='0100001010010010'[i]==='1';return R(30+(i%4)*15.4,15+Math.floor(i/4)*15.4,13.6,13.6,on?A:'rgba(0,0,0,.24)',3)})}],
mmirror:['s',function(){return grid('a.a/aa./a..',16,27,12,{a:A},1.4)+grid('a.a/.aa/..a',70,27,12,{a:Wh},1.4)+S('M60 14V76',B,3)}],
mpath:['n',function(){return map(12,function(i){return O(27+(i%4)*22,22+Math.floor(i/4)*23,5,'rgba(0,0,0,.28)')})+S('M27 68V45H71V22H93',A,5)+O(27,68,6.4,B)+O(93,22,6.4,Wh)}],
mmiss:['h',function(){return star(32,46,15,A)+gem(88,46,1,J[2])+R(48,31,24,30,'none',4,' stroke="'+Wh+'" stroke-width="2.4" stroke-dasharray="5 5"')+T('?',60,54,22,Wh)}],
mchange:['n',function(){return map(2,function(k){return R(12+k*50,18,46,54,'#fffaf0',3,' stroke="'+K+'" stroke-width="1.8"')+O(26+k*50,34,6.5,B)+R(38+k*50,27,13,13,k?A:B,1,k?' stroke="'+K+'" stroke-width="1"':'')+poly(26+k*50,57,8,3,Pp)+O(44+k*50,57,6.5,B)})+O(94,33,12,'none',' stroke="#d23b2e" stroke-width="2.6"')}],
memoji:['d',function(){return face(34,34,15,'#ffd43b')+face(84,34,15,'#7bd88f',-5)+face(59,60,15,'#ff9e7a')}],
mshop:['s',function(){return P('M34 34H86L80 72H40Z',A,' stroke="'+K+'" stroke-width="2" stroke-linejoin="round"')+S('M48 40V28a12 12 0 0 1 24 0V40',K,3)+S('M48 48l4 4 7-8M48 61l4 4 7-8',B,2.8)+S('M64 50H74M64 63H73',B,2.4)}],
mpos:['n',function(){return R(30,15,60,60,'rgba(0,0,0,.2)',3)+S('M50 15V75M70 15V75M30 35H90M30 55H90',A,2)+P('M60 62C46 46 48 28 60 28S74 46 60 62Z',B,' stroke="'+K+'" stroke-width="1.8"')+O(60,41,5,'#fffaf0')}],
mwhere:['c',function(){return map(9,function(i){return R(33+(i%3)*18.4,17+Math.floor(i/3)*18.4,17,17,i===5?A:B,3,' stroke="'+K+'" stroke-width="1.3"')+(i===5?star(33+36.8+8.5,17+18.4+8.5,6,'#d23b2e'):T('?',41.5+(i%3)*18.4,30.5+Math.floor(i/3)*18.4,12,'rgba(255,255,255,.5)'))})}],
mcount:['n',function(){return [[24,26],[50,20],[82,24],[100,48],[70,46],[40,50],[22,68],[58,70],[88,70]].map(function(q,i){return i%3?star(q[0],q[1],9,A):gem(q[0],q[1],.6,J[1])}).join('')}],
mtotal:['s',function(){return T('+3',26,34,20,A)+T('−1',58,50,20,Wh)+T('+6',90,34,20,A)+S('M20 62H100',A,3)+T('?',60,81,18,Wh)}],
mhilo:['r',function(){return fan('6C KH 2S',1.1)+O(96,20,11,B,' stroke="'+K+'" stroke-width="1.6"')+T('+1',96,24,11,'#fff')}],
mstream:['w',function(){return [0,1,0,0,1,0].map(function(v,i){return v?star(14+i*18.4,45,9.5,A):O(14+i*18.4,45,6.5,'rgba(255,255,255,.4)')}).join('')}],
mpair:['d',function(){return R(12,33,38,24,'#fffaf0',4,' stroke="'+K+'" stroke-width="1.8"')+R(70,33,38,24,A,4,' stroke="'+K+'" stroke-width="1.8"')+S('M50 45H70',B,4)+T('salt',31,50,14,K)+T('sea',89,50,14,K)}],
mname:['h',function(){return S('M60 6V24',B,4)+R(28,24,64,46,'#fffaf0',5,' stroke="'+K+'" stroke-width="2"')+R(28,24,64,15,'#d23b2e',5)+T('hello',60,36,11,'#fff')+T('Mia',60,62,22,B)}],
mcode:['n',function(){return [['1',star(28,28,11,A)],['2',gem(60,28,.8,J[1])],['3',O(92,28,9.5,'#d23b2e',' stroke="'+K+'" stroke-width="1.6"')]].map(function(q,i){return q[1]+S('M'+(28+i*32)+' 44V52',Wh,2)+T(q[0],28+i*32,73,20,Wh)}).join('')}],
mshade:['n',function(){return map(5,function(i){return R(12+i*19.4,20,18.6,50,'hsl(212 72% '+(28+i*12)+'%)',0)})+O(60,45,14,'none',' stroke="#fff" stroke-width="3"')}],
mcard:['s',function(){return row('7H KS 3D _',45,.95,25)}],
marrow:['h',function(){return arrow(26,45,0,A)+arrow(49,45,90,Wh)+arrow(72,45,180,A)+arrow(95,45,90,Wh)}],
mshape:['s',function(){return O(26,45,11,A,' stroke="'+K+'" stroke-width="1.8"')+R(43,34,22,22,Wh,2,' stroke="'+K+'" stroke-width="1.8"')+poly(82,47,14,3,A)+T('?',104,53,20,Wh)}],
mnback:['w',function(){return map(5,function(i){return O(16+i*22,46,9,i===1||i===4?A:'rgba(0,0,0,.25)',' stroke="'+K+'" stroke-width="1.4"')})+S('M104 33Q72 4 40 32',Wh,3)+P('M34 30L46 26 43 38Z',Wh)}],
mmatch:['r',function(){return map(4,function(i){var x=[38,82][i%2],up=i===0||i===3;return R(x-15,(i>1?48:12),30,31,up?'#fffaf0':B,4,' stroke="'+K+'" stroke-width="1.8"')+(up?star(x,(i>1?64:28),10,'#e0a11c'):T('?',x,(i>1?70:34),20,A))})}],
xadd:['h',function(){return big('+',74,B,71)}],xsub:['s',function(){return big('−',74,B,71)}],xmul:['r',function(){return big('7×8',36,B)}],xdiv:['c',function(){return big('÷',74,B,71)}],
xsq:['d',function(){return big('√49',34,B)}],xpow:['s',function(){return big('2³',50,B)}],
xneg:['w',function(){return R(50,10,20,48,'#fff',10,' stroke="'+K+'" stroke-width="2"')+O(60,64,15,B,' stroke="'+K+'" stroke-width="2"')+R(55,38,10,26,B)+S('M74 20H84M74 32H84M74 44H84',A,2.4)+T('−5',30,50,22,A)}],
xord:['n',function(){return eq('(4+2)×3',24)+S('M14 62H72',B,3.4)}],
xround:['h',function(){return S('M14 58H106M20 52V64M60 54V62M100 52V64',A,3)+T('70',22,80,13,A)+T('80',98,80,13,A)+O(82,58,5,B)+S('M82 48Q90 32 99 44',B,3)+T('78',78,36,18,B)}],
xplace:['s',function(){return tiles('352','wyw',42,28)+T('tens',60,76,14,B)}],
xcmp:['r',function(){return T('0.7',28,53,24,A)+T('&gt;',61,55,32,B)+T('⅔'.length&&'2/3',94,53,24,A)}],
xavg:['n',function(){return [38,56,26,48].map(function(h,i){return R(20+i*21,74-h,16,h,i%2?A:B,1,' stroke="'+K+'" stroke-width="1.6"')}).join('')+S('M12 32H108',K,2.4,' stroke-dasharray="6 5"')}],
xratio:['h',function(){return O(30,46,20,B,' stroke="'+K+'" stroke-width="2"')+O(92,34,11,A)+O(92,60,11,A)+T(':',64,56,34,K)}],
xalg:['s',function(){return big('2x=8',31,Wh)}],
xarea:['n',function(){return R(28,22,64,40,'rgba(216,67,47,.25)',0,' stroke="'+B+'" stroke-width="3.4"')+T('8',60,80,15,A)+T('5',104,48,15,A)+S('M28 30H92M28 38H92M28 46H92M28 54H92M36 22V62M44 22V62M52 22V62M60 22V62M68 22V62M76 22V62M84 22V62','rgba(216,67,47,.3)',1)}],
xangle:['d',function(){return S('M24 70H98M24 70L82 18',A,4)+S('M54 70A30 30 0 0 0 46 50',B,4)+T('42°',74,62,18,B)}],
xspeed:['w',function(){return S('M22 66A40 40 0 1 1 98 66',A,8)+S('M76 24A40 40 0 0 1 98 66',B,8)+S('M60 62L80 36',K,4)+O(60,62,6,K)}],
xfact:['s',function(){return T('12',60,30,24,B)+S('M52 36L36 50M68 36L84 50',A,3)+T('3',34,72,24,A)+T('4',86,72,24,A)}],
xgcd:['n',function(){return O(46,45,26,'rgba(29,58,110,.8)')+O(74,45,26,'rgba(216,67,47,.75)')+T('8',32,52,18,'#fff')+T('4',60,53,22,'#fff')+T('12',88,52,18,'#fff')}],
xdivis:['h',function(){return eq('462',36)+S('M34 70l7 6 14-14',"#27ae60",5)+T('÷3',80,78,18,B)}],
xop:['s',function(){return T('6',26,55,30,A)+R(44,30,30,30,B,5,' stroke="'+K+'" stroke-width="2"')+T('?',59,54,25,'#fff')+T('2',94,55,30,A)}],
xodd:['d',function(){return [['4',28],['8',60],['7',92]].map(function(q){return O(q[1],45,15,q[0]==='7'?B:'#fff',' stroke="'+K+'" stroke-width="2"')+T(q[0],q[1],53,22,q[0]==='7'?'#fff':A)}).join('')}],
xtarget:['r',function(){return target(60,45,31)+T('36',60,53,22,K,' stroke="#fffaf0" stroke-width="5" paint-order="stroke"')}],
xdec:['s',function(){return big('3.14',36,B)}],
xfrac:['h',function(){return P('M30 60A32 32 0 0 1 90 60Z',B,' stroke="'+K+'" stroke-width="2"')+S('M60 28V60M37 38L60 60 83 38',K,2)+T('1/4',60,80,15,A)}],
checkers:['n',function(){return board(6,11,'#f3dcae','#5b2c14')+[[0,1],[0,3],[0,5],[1,0],[1,2],[1,4],[4,1],[4,3],[4,5],[5,0],[5,2],[5,4]].map(function(q){return disc(32.5+q[1]*11,17.5+q[0]*11,4.3,q[0]<2?K:'#d23b2e')}).join('')}],
chess:['c',function(){return P('M42 74H82Q82 66 76 62 82 40 66 22L60 14 58 22Q42 28 36 44 34 50 40 52 46 52 50 48 56 50 58 46 58 56 48 62 42 66 42 74Z','#fffaf0',' stroke="'+K+'" stroke-width="2.4" stroke-linejoin="round"')+O(54,34,2.4,K)+S('M64 26Q76 42 71 60',K,2)}],
chinese:['h',function(){return star(60,45,36,'#f3dcae',6,.577)+marbles([[60,18,J[0]],[54,27,J[0]],[66,27,J[0]],[60,72,J[1]],[54,63,J[1]],[66,63,J[1]],[60,45,J[3]],[42,36,J[2]],[78,54,J[4]]],4.6)}],
hop:['n',function(){return R(0,60,120,30,'#27ae60')+R(0,0,120,22,'#2f80ed')+S('M8 41H112',A,2,' stroke-dasharray="8 7"')+O(60,50,17,'#7bd88f',' stroke="'+K+'" stroke-width="2"')+O(50,35,6.4,'#7bd88f',' stroke="'+K+'" stroke-width="2"')+O(70,35,6.4,'#7bd88f',' stroke="'+K+'" stroke-width="2"')+O(50,34,2.8,K)+O(70,34,2.8,K)+S('M52 52Q60 58 68 52',K,2.2)}],
invade:['d',function(){return pix('..a.....a../...a...a.../..aaaaaaa../.aa.aaa.aa./aaaaaaaaaaa/a.aaaaaaa.a/a.a.....a.a/...aa.aa...',6)}],
blocks:['n',function(){return grid('....aa..../...aa...../........../w.......bb/ww.kkkk.bb/wbbb.aa.kk/.b..aaakkk',15,10,9.1,{a:A,b:B,w:Wh,k:'#7c6cff'},1)}],
chomp:['n',function(){return R(8,16,104,58,'none',8,' stroke="#4d6bff" stroke-width="3"')+P('M42 45L62 32A24 24 0 1 0 62 58Z',Wh)+O(76,45,3.6,Wh)+O(89,45,3.6,Wh)+O(102,45,3.6,Wh)+O(44,32,2.8,K)}],
pong:['n',function(){return S('M60 8V82','rgba(255,255,255,.45)',3,' stroke-dasharray="6 7"')+R(14,24,7,30,A,2)+R(99,40,7,30,B,2)+R(72,34,8,8,Wh)+S('M44 56L68 41','rgba(255,230,109,.4)',2)}],
capsule:['c',function(){return G('rotate(-28 60 45)',P('M60 31H36a14 14 0 0 0 0 28H60Z',B,' stroke="'+K+'" stroke-width="2"')+P('M60 31H84a14 14 0 0 1 0 28H60Z',Wh,' stroke="'+K+'" stroke-width="2"')+S('M34 38H56','rgba(255,255,255,.6)',3))+face(24,24,9,A)+face(97,67,9,A,-3)}],
hopper:['b',function(){return P('M34 46Q34 16 60 16T86 46Q86 52 80 52H40Q34 52 34 46Z',B,' stroke="'+K+'" stroke-width="2"')+O(48,34,6,'#fff')+O(70,30,7,'#fff')+O(62,46,4,'#fff')+R(48,52,24,20,'#ffe9c9',4,' stroke="'+K+'" stroke-width="2"')+S('M55 58V63M65 58V63',K,2.4)}],
hopper2:['b',function(){return P('M60 78Q42 44 46 32 60 22 74 32 78 44 60 78Z','#ff8a3d',' stroke="'+K+'" stroke-width="2"')+S('M50 42H58M62 50H70M54 58H60',K,1.8)+P('M60 28Q46 20 48 8 58 12 60 22 62 8 74 8 74 22 60 28Z',A,' stroke="'+K+'" stroke-width="1.8"')}],
hopper3:['b',function(){return P('M34 70Q24 24 88 16 92 70 40 66Z',A,' stroke="'+K+'" stroke-width="2"')+S('M32 76Q52 42 80 26M52 50L50 36M62 41L74 45',K,2.4)}],
brick:['n',function(){return brickw(12,12,25,9)+O(66,56,5,Wh)+S('M52 70L63 59','rgba(255,230,109,.4)',2)+R(36,73,40,6,A,3)}],
rocks:['d',function(){return P('M22 26L38 16 54 24 52 40 36 48 22 40Z','none',' stroke="'+Wh+'" stroke-width="2.6"')+P('M84 54L98 50 106 62 96 74 82 68Z','none',' stroke="'+Wh+'" stroke-width="2.6"')+G('rotate(40 66 52)',P('M66 34L78 66 66 58 54 66Z','none',' stroke="'+A+'" stroke-width="3" stroke-linejoin="round"'))+O(84,30,2.4,B)+O(93,20,2.4,B)}],
snake:['c',function(){return S('M18 62H48V34H78V54',A,11)+S('M18 62H48V34H78V54','rgba(0,0,0,.18)',3,' stroke-dasharray="1 9"')+O(78,56,8,A)+O(75,57,1.8,K)+O(81,57,1.8,K)+S('M78 63V69',B,2)+O(100,68,6.4,B)+S('M100 62q1-5 5-6','#7bd88f',2.4)}],
guard:['d',function(){return P('M60 12L88 22Q90 58 60 78 30 58 32 22Z',A,' stroke="'+K+'" stroke-width="2.4"')+P('M60 12V78Q30 58 32 22Z','rgba(0,0,0,.18)')+star(60,42,14,Wh)}],
bubble:['n',function(){return marbles([[16,16,B],[34,16,A],[52,16,A],[70,16,Wh],[88,16,B],[106,16,'#7c6cff'],[25,31,Wh],[43,31,A],[61,31,B],[79,31,'#7c6cff'],[60,72,A]],8.6)+S('M60 60L48 44','rgba(255,255,255,.7)',2.4,' stroke-dasharray="3 5"')}],
duck:['w',function(){return P('M24 52Q40 50 48 42 44 20 62 18 78 18 78 34 78 42 72 46 88 48 98 38 98 70 64 70 34 70 24 52Z',Wh,' stroke="'+K+'" stroke-width="2.2" stroke-linejoin="round"')+P('M47 30L32 34 46 38Z','#ff8a3d',' stroke="'+K+'" stroke-width="1.6"')+O(58,29,2.8,K)+S('M58 56Q70 62 82 54',K,2.2)}],
ttt:['h',function(){return S('M49 18V72M71 18V72M33 34H87M33 56H87',A,3.6)+S('M36 21l10 10M46 21L36 31M55 40l10 10M65 40L55 50M74 60l10 10M84 60L74 70','#ff8f6b',4)+O(79,26,5.4,'none',' stroke="'+Wh+'" stroke-width="3.4"')+O(41,65,5.4,'none',' stroke="'+Wh+'" stroke-width="3.4"')}],
uttt:['n',function(){return map(9,function(i){var x=36+(i%3)*24,y=21+Math.floor(i/3)*24;return S('M'+(x-2.6)+' '+(y-8)+'V'+(y+8)+'M'+(x+2.6)+' '+(y-8)+'V'+(y+8)+'M'+(x-8)+' '+(y-2.6)+'H'+(x+8)+'M'+(x-8)+' '+(y+2.6)+'H'+(x+8),'rgba(255,255,255,.45)',1.1)+(i%4===0?S('M'+(x-7)+' '+(y-7)+'l14 14M'+(x+7)+' '+(y-7)+'l-14 14','#ff8f6b',4):i===2?O(x,y,7,'none',' stroke="'+Wh+'" stroke-width="3.6"'):'')})+S('M48 10V80M72 10V80M25 33H95M25 57H95',A,3)}],
c4:['n',function(){return R(22,14,76,62,'#2456c9',5,' stroke="'+K+'" stroke-width="2"')+map(20,function(i){var v='.....r..yryy.ryryryr'[i];return O(33+(i%5)*13.6,24+Math.floor(i/5)*14,5.4,v==='r'?'#e5383b':v==='y'?'#ffd43b':'#122a66')})}],
reversi:['n',function(){return R(28,13,64,64,'#1f7a4d',2,' stroke="'+K+'" stroke-width="2.4"')+S('M44 13V77M60 13V77M76 13V77M28 29H92M28 45H92M28 61H92',K,1)+[[52,37,0],[68,37,1],[52,53,1],[68,53,0],[36,53,0],[84,37,1]].map(function(q){return O(q[0],q[1],6.4,q[2]?K:'#fffaf0',' stroke="'+K+'" stroke-width="1"')}).join('')}],
gomoku:['n',function(){return R(24,10,72,70,'#e3b469',2,' stroke="'+K+'" stroke-width="2"')+map(5,function(i){return S('M'+(34+i*13)+' 12V78M26 '+(19+i*13)+'H94','rgba(0,0,0,.5)',1)})+map(5,function(i){return O(34+i*13,19+i*13,5.4,K)})+O(60,19,5.4,'#fff')+O(73,45,5.4,'#fff')+O(47,58,5.4,'#fff')+O(86,58,5.4,'#fff')}],
dots:['n',function(){return R(48.7,25.7,19,19,A)+R(68,45,19,19,'#ff8f6b')+S('M48.5 25.5H67.5V45H48.5ZM68 45H87V64H68ZM29 45H48M48 64V45',Wh,3)+map(16,function(i){return O(29.4+(i%4)*19.3,16+Math.floor(i/4)*19.3+(-10+10),3.4,Wh)})}],
mancala:['n',function(){return R(8,22,104,46,A,22,' stroke="'+K+'" stroke-width="2.2"')+map(8,function(i){return O(36+(i%4)*16,35+Math.floor(i/4)*20,6.8,Pp)})+R(14,31,11,28,Pp,5.5)+R(95,31,11,28,Pp,5.5)+marbles([[34,34,J[0]],[38,37,J[1]],[52,35,J[2]],[68,34,J[3]],[85,36,J[4]],[36,55,J[3]],[53,54,J[0]],[69,56,J[1]],[100,40,J[2]],[100,49,J[0]]],2.8)}],
morris:['h',function(){return S('M30 15H90V75H30ZM40 25H80V65H40ZM50 35H70V55H50ZM60 15V35M60 55V75M30 45H50M70 45H90',A,2.4)+[[30,15,1],[60,15,1],[90,15,1],[40,45,0],[80,65,0],[60,55,0],[70,45,1]].map(function(q){return O(q[0],q[1],5,q[2]?'#fffaf0':K,' stroke="'+K+'" stroke-width="1.2"')}).join('')}],
hex:['n',function(){return map(20,function(i){var r=Math.floor(i/5),x=22+(i%5)*15.6+r*7.8,y=22+r*14;return poly(n1(x),y,8.6,6,'rrbeebrreeebrbeeebrr'[i]==='r'?'#e5383b':'rrbeebrreeebrbeeebrr'[i]==='b'?'#2f80ed':'#f3dcae')})}],
break:['n',function(){return board(5,12.4,'#f3dcae','#5b2c14')+[36,60,84].map(function(x,i){return P('M'+(x-7)+' 74L'+(x-3)+' 60H'+(x+3)+'L'+(x+7)+' 74Z','#fffaf0',' stroke="'+K+'" stroke-width="1.4"')+O(x,56,5,'#fffaf0',' stroke="'+K+'" stroke-width="1.4"')}).join('')+arrow(60,32,0,'#ff8f6b',.9)}],
fox:['h',function(){return P('M28 18L46 28H74L92 18 90 46 60 76 30 46Z','#e8702a',' stroke="'+K+'" stroke-width="2.2" stroke-linejoin="round"')+P('M30 46L52 50 60 76ZM90 46L68 50 60 76Z','#fffaf0')+O(48,41,3,K)+O(72,41,3,K)+O(60,72,4.4,K)}],
snakes:['n',function(){return map(20,function(i){return R(16+(i%5)*18,9+Math.floor(i/5)*18,18,18,(i+Math.floor(i/5))%2?A:'#fffaf0',0)})+S('M30 76L46 14M44 78L60 16M33 66L46 69M37 51L50 54M41 35L54 38M45 21L58 24',K,3)+S('M94 16Q72 22 84 36T78 56 92 74','#27ae60',7)+O(94,16,5.4,'#27ae60')+O(95,15,1.6,K)}],
nim:['b',function(){return [[60,24],[50,38],[70,38],[40,53],[60,53],[80,53]].map(function(q,i){return '<ellipse cx="'+q[0]+'" cy="'+(q[1]+8)+'" rx="10" ry="7.4" fill="'+['#cfd3d6','#aab1b6','#8b949a'][i%3]+'" stroke="'+K+'" stroke-width="1.8"/>'}).join('')}],
konane:['d',function(){return map(5,function(i){return G('rotate('+i*72+' 60 45)','<ellipse cx="60" cy="27" rx="12" ry="17" fill="#ff6b8a" stroke="'+K+'" stroke-width="1.8"/>')})+O(60,45,8,'#ffd43b',' stroke="'+K+'" stroke-width="1.8"')+S('M60 45L78 30','#ffd43b',3)}],
pentago:['n',function(){return map(4,function(k){var x=k%2?62:28,y=k>1?47:13;return R(x,y,30,30,'#c9622a',4,' stroke="'+K+'" stroke-width="1.8"')+map(9,function(i){return O(x+6+(i%3)*9,y+6+Math.floor(i/3)*9,3.4,'wk.k.w.wk'[(i+k*2)%9]==='w'?'#fffaf0':'wk.k.w.wk'[(i+k*2)%9]==='k'?K:'#8a3d15')})})+S('M96 20A34 34 0 0 1 98 44',A,3.4)+P('M93 42L103 42 98 51Z',A)}],
tycoon:['r',function(){return P('M34 42L60 20 86 42V74H34Z','#e5383b',' stroke="'+K+'" stroke-width="2.2" stroke-linejoin="round"')+P('M28 44L60 16 92 44',"none",' stroke="'+K+'" stroke-width="5" stroke-linejoin="round"')+R(53,54,14,20,A)+T('$',60,51,16,A)}],
gin:['s',function(){return fan('4H 5H 6H 9S 9D',1.05)}],oldmaid:['h',function(){return R(36,8,48,74,'#fffaf0',5,' stroke="'+K+'" stroke-width="2.2"')+O(60,24,9,'#aab1b6',' stroke="'+K+'" stroke-width="1.6"')+O(60,42,15,'#ffd9b8',' stroke="'+K+'" stroke-width="1.8"')+P('M44 42Q44 24 60 25T76 42Q68 32 60 33T44 42Z','#aab1b6',' stroke="'+K+'" stroke-width="1.6"')+O(54,43,4.4,'none',' stroke="'+K+'" stroke-width="1.6"')+O(66,43,4.4,'none',' stroke="'+K+'" stroke-width="1.6"')+S('M55 51Q60 53 65 51',K,1.8)+P('M42 82Q44 60 60 60T78 82Z',B)}],
gofish:['w',function(){return P('M24 45Q46 18 76 40L96 26Q90 45 96 64L76 50Q46 72 24 45Z',B,' stroke="'+K+'" stroke-width="2.2" stroke-linejoin="round"')+O(40,42,3.4,K)+S('M52 34Q58 45 52 56',K,2)+suit('S',66,45,1,A)}],
war:['r',function(){return card('KS',40,45,-14,1.3)+card('KH',82,45,14,1.3)+bolt(60,45,.7,A)}],
colorrush:['n',function(){return [J[0],J[3],J[2],J[1]].map(function(f,i){return G('rotate('+(i*16-24)+' 60 100)',R(46,18,28,44,f,4,' stroke="'+K+'" stroke-width="2"')+'<ellipse cx="60" cy="40" rx="9" ry="14" fill="#fffaf0" transform="rotate(20 60 40)"/>'+T('7+24'[i],60,46,17,f))}).join('')}],
crazy8:['s',function(){return fan('8S 8H 8C',1.3)}],snap:['r',function(){return card('5D',46,50,-8,1.15)+card('5C',72,50,8,1.15)+star(60,24,20,B,11,.68)+T('snap',60,28,11,'#fff')}],
memory:['c',function(){return card('QH',30,45,0,1.05)+card('',60,45,0,1.05)+card('QD',90,45,0,1.05)}],
hilo:['h',function(){return card('9C',60,45,0,1.35)+arrow(24,45,0,'#27ae60',1.1)+arrow(96,45,180,B,1.1)}],
accordion:['s',function(){return map(7,function(i){return card(['3H','','7S','','JD','','KC'][i],24+i*12,45,0,1.05)})}],
pyramid:['r',function(){return map(6,function(i){var r=i<1?0:i<3?1:2,k=i-[0,1,3][r];return card(['KH','8S','5D','10C','3H','JS'][i],60+(k-r/2)*25,22+r*15,0,.8)})}],
tripeaks:['n',function(){return P('M4 78L26 30 44 60 60 18 78 60 96 30 116 78Z','rgba(255,255,255,.18)')+card('6D',26,48,0,.8)+card('7S',60,38,0,.8)+card('8H',96,48,0,.8)+card('',60,66,0,.7)}],
clock:['h',function(){return map(12,function(i){var a=i*Math.PI/6;return card(i%4===0?['12H','4S','8D'][i/4]:'',60+Math.sin(a)*34,45-Math.cos(a)*30,i*30,.42)})+card('KS',60,45,0,.75)}],
hearts:['d',function(){return suit('H',60,47,6,'#e5383b')+card('QS',60,45,8,.85)}],
cheat:['s',function(){return card('',44,50,-10,1.1)+card('AS',62,48,3,1.1)+eye(86,28,18)}],
thirty1:['r',function(){return big('31',52,A)}],beggar:['s',function(){return card('JC',38,50,-8,1.1)+P('M56 46Q84 34 104 46 100 72 80 74 60 72 56 46Z','#ffd9b8',' stroke="'+K+'" stroke-width="2"')+marbles([[74,46,A],[86,44,A],[80,38,A]],5)}],
slapjack:['r',function(){return card('JH',50,54,-6,1.2)+G('rotate(18 76 36)',P('M62 62V34q0-4 4-4t4 4V16q0-4 4-4t4 4V32 14q0-4 4-4t4 4V34 20q0-4 4-4t4 4V52q0 18-16 18Q66 70 62 62Z','#ffd9b8',' stroke="'+K+'" stroke-width="2" stroke-linejoin="round"'))}],
sevens:['c',function(){return ['S','H','C','D'].map(function(s,i){return card('7'+s,24+i*24,45,0,.95)}).join('')}],
blackjack:['r',function(){return card('AS',46,46,-10,1.4)+card('JH',76,46,10,1.4)}],
slots:['k',function(){return R(16,20,80,50,A,6,' stroke="'+K+'" stroke-width="2.4"')+map(3,function(i){return R(22+i*24,28,21,34,'#fffaf0',2,' stroke="'+K+'" stroke-width="1.6"')+T('7',32.5+i*24,54,24,'#c8281f')})+S('M100 58V26',Wh,4)+O(100,24,6,'#e5383b',' stroke="'+K+'" stroke-width="1.6"')}],
holdem:['h',function(){return row('10H JH QH',30,.8,24)+card('KH',48,64,-8,.95)+card('AH',72,64,8,.95)}],
omaha:['s',function(){return fan('KS KD QS QD',1.15)}],draw:['d',function(){return fan('9C 9H 9D KS KH',1.05)}],stud:['c',function(){return map(7,function(i){return card(['','','QC','8D','4S','AH',''][i],18+i*14,45,0,.95)})}],
vpoker:['k',function(){return R(20,12,80,58,'#173a8a',6,' stroke="'+K+'" stroke-width="2.4"')+row('AD KD QD JD 10D',42,.5,14.4)+R(44,70,32,7,A,1)}],
baccarat:['r',function(){return card('9D',44,42,-6,1.2)+card('KC',74,42,6,1.2)+chips(60,79,3,B)}],
tcpoker:['s',function(){return fan('JS QS KS',1.3)}],
roulette:['n',function(){return wheel(60,45,34,18,['#c8281f','#1b1512'])+O(84,24,3.6,'#fff',' stroke="'+K+'" stroke-width="1"')}],
craps:['s',function(){return die(4,42,48,36,-12,'#d23b2e','#fffaf0')+die(3,82,42,36,14,'#d23b2e','#fffaf0')}],
keno:['d',function(){return marbles([[32,32,J[0]],[60,28,J[3]],[88,34,J[2]],[46,58,J[1]],[76,60,J[4]]],14)+[['7',32,32],['23',60,28],['41',88,34],['58',46,58],['80',76,60]].map(function(q){return O(q[1],q[2],8.4,'#fffaf0')+T(q[0],q[1],q[2]+4.4,11,K)}).join('')}],
sicbo:['r',function(){return P('M22 66Q22 14 60 14T98 66Z','rgba(255,255,255,.25)',' stroke="'+A+'" stroke-width="2.4"')+R(16,66,88,9,A,2,' stroke="'+K+'" stroke-width="1.8"')+die(4,42,54,20,-8)+die(1,62,42,20,6)+die(6,80,55,20,10)}],
caribbean:['w',function(){return P('M20 72Q60 54 100 72Z',A)+S('M58 66Q56 42 66 26','#8a5a34',5)+P('M66 26Q48 12 34 26 52 22 66 26 58 6 78 8 72 16 66 26 86 14 98 30 82 22 66 26 78 36 76 48 66 38 66 26Z','#27ae60',' stroke="'+K+'" stroke-width="1.6"')+card('AD',30,52,-12,.75)}],
letitride:['s',function(){return P('M50 18Q28 30 32 58L42 70 48 66 42 56Q42 38 56 32 74 38 74 56L68 66 74 70 84 58Q90 28 64 18Z','#c9cdd3',' stroke="'+K+'" stroke-width="2.2"')+[[37,46],[42,33],[52,24],[66,24],[76,33],[80,46]].map(function(q){return O(q[0],q[1],1.8,K)}).join('')+suit('D',58,54,1.8,'#e5383b')}],
casinowar:['r',function(){return card('10S',38,45,-8,1.2)+card('AD',84,45,8,1.2)+T('v',61,52,20,A)}],
reddog:['h',function(){return card('4S',28,45,-6,1)+card('KS',94,45,6,1)+P('M46 26L52 36H70L76 26 78 50Q74 68 61 68T44 50Z','#c8281f',' stroke="'+K+'" stroke-width="2" stroke-linejoin="round"')+O(54,45,2.4,'#fff')+O(68,45,2.4,'#fff')+O(61,57,3.6,K)}],
bigsix:['r',function(){return wheel(60,46,32,12,[J[1],J[3],J[2],'#fffaf0'])+P('M54 4H66L60 17Z','#e5383b',' stroke="'+K+'" stroke-width="1.6"')}],
deuces:['d',function(){return fan('2S 2H 2C 2D',1.15)}],
scratch:['s',function(){return G('rotate(-6 60 45)',R(18,20,84,50,A,4,' stroke="'+K+'" stroke-width="2.2"')+T('lucky 7',60,35,14,Pp)+map(3,function(i){return R(24+i*25,41,22,22,i===1?'#fffaf0':'#aab1b6',3,' stroke="'+K+'" stroke-width="1.5"')+(i===1?T('7',35+i*25,58,18,'#c8281f'):S('M'+(28+i*25)+' 58l12-12','#fff',2.4))}))}],
bingo:['r',function(){return O(60,45,30,'#2f80ed',' stroke="'+K+'" stroke-width="2.4"')+O(60,45,19,'#fffaf0')+T('B',60,42,13,K)+T('9',60,59,19,K)}]
};
var inks={};(window.__CATS||[]).forEach(function(q){q[2].forEach(function(id){inks[id]=PAL[q[0].replace('&amp;','&')]})});
var bySlug={};(window.__GAMES||[]).forEach(function(g){bySlug[g.url.slice(1)]=g});
var cache={};
window.__cover=function(slug){
 if(cache[slug])return cache[slug];
 var g=bySlug[slug],q=C[slug];c=(g&&inks[g.id])||PAL['Card Games'];Pp=c[0];A=c[1];B=c[2];Wh=c[3];
 var art;try{art=q?q[1]():T(g?g.name[0]:'?',60,60,46,A)}catch(e){art=''}
 if(Array.isArray(art))art=art.join('');
 return cache[slug]='<svg class="pscv" viewBox="0 0 120 90" aria-hidden="true" focusable="false"><rect width="120" height="90" fill="'+Pp+'"/>'+'<g class="pscd">'+(BG[q?q[0]:'n']()||'')+art+'<rect x="4" y="4" width="112" height="82" fill="none" stroke="'+A+'" stroke-width="1.3" rx="2.5"/></g>'+'<image class="pscp" href="real/c/'+slug+'.webp" width="120" height="90" preserveAspectRatio="xMidYMid slice" onload="this.previousSibling.style.display=\'none\'" onerror="this.previousSibling.style.opacity=1;this.remove()"/></svg>'};
window.__coverInk=function(slug){var g=bySlug[slug];return (g&&inks[g.id])||PAL['Card Games']};
window.__coverList=Object.keys(C);
})();
