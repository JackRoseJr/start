/* The house deck: every face and back drawn as vectors. window.__deckart.face('S',13,'full') -> svg markup.
   Suits S H D C, ranks 1-13. Shapes: full (big cards), big (small cards), hand (index stacked in the corner, for fans). */
(function(){
if(window.__deckart)return;
var GL=__GLYPHS__,K='#1b1420',PAPER='#fffaf0';
var INK={S:'#1b1722',H:'#c4211d',D:'#c4211d',C:'#1b1722'},FOUR={S:'#1b1722',H:'#c4211d',D:'#1c5fb4',C:'#157347'};
var SP={H:'M0 9.6C-3 5.8-10 1.4-10-3.8C-10-7.8-7.2-9.6-4.9-9.6C-2.6-9.6-.8-8.2 0-6.1C.8-8.2 2.6-9.6 4.9-9.6C7.2-9.6 10-7.8 10-3.8C10 1.4 3 5.8 0 9.6Z',
 D:'M0-10.6C2-6.6 4.9-2.7 7.9 0C4.9 2.7 2 6.6 0 10.6C-2 6.6-4.9 2.7-7.9 0C-4.9-2.7-2-6.6 0-10.6Z',
 S:'M0-10.2C2.2-6.2 9.7-2.2 9.7 3.1C9.7 6.3 7.3 7.9 5.1 7.9C3.3 7.9 1.8 7.1 1 5.8C1.2 8 2.1 9.5 3.6 10.3L-3.6 10.3C-2.1 9.5-1.2 8-1 5.8C-1.8 7.1-3.3 7.9-5.1 7.9C-7.3 7.9-9.7 6.3-9.7 3.1C-9.7-2.2-2.2-6.2 0-10.2Z',
 C:'M0-10.2C2.7-10.2 4.6-8.2 4.6-5.7C4.6-4.2 3.9-2.9 2.7-1.9C3.4-2.3 4.3-2.6 5.2-2.6C7.8-2.6 9.8-.6 9.8 2C9.8 4.7 7.7 6.7 5.2 6.7C3.4 6.7 1.8 5.8 1 4.4C1.1 7.2 2 9.3 3.6 10.3L-3.6 10.3C-2 9.3-1.1 7.2-1 4.4C-1.8 5.8-3.4 6.7-5.2 6.7C-7.7 6.7-9.8 4.7-9.8 2C-9.8-.6-7.8-2.6-5.2-2.6C-4.3-2.6-3.4-2.3-2.7-1.9C-3.9-2.9-4.6-4.2-4.6-5.7C-4.6-8.2-2.7-10.2 0-10.2Z'};
var RN=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'];
function n(v){return Math.round(v*100)/100}
function suit(s,x,y,h,fill,flip,extra){var k=h/20.4;return '<path d="'+SP[s]+'" fill="'+fill+'" transform="translate('+n(x)+' '+n(y)+') scale('+n(k)+' '+n(flip?-k:k)+')"'+(extra||'')+'/>'}
/* a rank glyph with its top-left corner at x,y */
function rank(r,x,y,h,maxw,fill){var g=GL[RN[r]],b=g[1],gh=792,k=h/gh,w=(b[2]-b[0])*k,kx=w>maxw?k*maxw/w:k;return '<path d="'+g[0]+'" fill="'+fill+'" transform="translate('+n(x-b[0]*kx)+' '+n(y+780*k)+') scale('+kx.toFixed(4)+' '+k.toFixed(4)+')"/>'}
function rankW(r,h,maxw){var b=GL[RN[r]][1];return Math.min(maxw,(b[2]-b[0])*h/792)}
/* ---- the court ---- */
var CO={ /* panel, ray, robe, robe trim, second, skin, shade, hair, metal */
 S:{p:'#24406e',r:'#2e4f86',a:'#e2a93b',b:'#8f2230',c:'#f6ead2',k:'#e9b48c',q:'#d2956c',h:'#2b2430',g:'#f2c14e'},
 H:{p:'#b8352d',r:'#cb4a3b',a:'#1f3b66',b:'#e9b445',c:'#f6ead2',k:'#f2c7a0',q:'#dda277',h:'#a4501f',g:'#f2c14e'},
 D:{p:'#e0982c',r:'#ebab45',a:'#7d2148',b:'#1f6f69',c:'#f9eeda',k:'#8d5a3c',q:'#74462c',h:'#231a1c',g:'#fbd873'},
 C:{p:'#1f6350',r:'#2a7761',a:'#c23a2c',b:'#f0c661',c:'#f6ead2',k:'#d79a6b',q:'#bb7d50',h:'#e4d3b0',g:'#f2c14e'}};
function P(d,f,w,x){return '<path d="'+d+'" fill="'+f+'"'+(w===0?'':' stroke="'+K+'" stroke-width="'+(w||1.5)+'"')+(x||'')+'/>'}
function L(d,w,c){return '<path d="'+d+'" fill="none" stroke="'+(c||K)+'" stroke-width="'+(w||1.4)+'"/>'}
function O(x,y,r,f,w){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(w===0?'':' stroke="'+K+'" stroke-width="'+(w||1.2)+'"')+'/>'}
function eyes(c,y,dx,lash,look){var o='';[-1,1].forEach(function(s){var x=50+s*dx;
 o+=P('M'+(x-4.6)+' '+y+'Q'+x+' '+(y-4.4)+' '+(x+4.6)+' '+y+'Q'+x+' '+(y+3.6)+' '+(x-4.6)+' '+y+'Z','#fffdf6',1)+O(x+(look||0),y-.3,1.95,K,0)+O(x+(look||0)+.7,y-1,.6,'#fff',0);
 if(lash)o+=L('M'+(x-s*4.6)+' '+(y+.2)+'Q'+x+' '+(y-5.4)+' '+(x+s*6.4)+' '+(y-2.4),1.8)});return o}
function king(s){var c=CO[s],o='',fn={S:0,H:1,D:2,C:3}[s];
 o+=P('M2 116C5 90 24 80 50 80C76 80 95 90 98 116Z',c.a);
 o+=P('M12 97L24 116H12Z',c.b,1)+P('M88 97L76 116H88Z',c.b,1)+P('M34 88L50 116H31L24 92Z',c.b,1.2)+P('M66 88L50 116H69L76 92Z',c.b,1.2);
 /* ermine */
 o+=P('M19 86C27 76 73 76 81 86C82 95 70 103 50 105C30 103 18 95 19 86Z',c.c);
 [[27,90],[36,97],[64,97],[73,90],[43,101],[57,101]].forEach(function(q){o+=P('M'+q[0]+' '+(q[1]-2.6)+'L'+(q[0]+1.7)+' '+(q[1]+2.4)+'H'+(q[0]-1.7)+'Z',K,0)});
 /* hair */
 o+=[P('M27 34H73V64C76 72 72 78 66 78H34C28 78 24 72 27 64Z',c.h),
  P('M26 34H74L77 58C82 66 74 78 66 74H34C26 78 18 66 23 58Z',c.h),
  P('M29 34H71V66C71 72 68 74 64 74H36C32 74 29 72 29 66Z',c.h),
  P('M26 34H74V72C80 78 72 86 66 82H34C28 86 20 78 26 72Z',c.h)][fn];
 o+=P('M33 36H67V56C67 71 59 80 50 80C41 80 33 71 33 56Z',c.k);
 o+=P('M50 40V60L45.4 61.4L48 42Z',c.q,0);
 /* beard */
 o+=[P('M33 54C35 62 41 62 50 62C59 62 65 62 67 54V68C67 84 58 95 50 99C42 95 33 84 33 68Z',c.h),
  P('M33 53C35 62 41 62 50 62C59 62 65 62 67 53C71 66 70 82 63 92C60 88 56 88 54 94C52 90 48 90 46 94C44 88 40 88 37 92C30 82 29 66 33 53Z',c.h),
  P('M33 56C36 63 42 62 50 62C58 62 64 63 67 56V66C67 77 59 86 50 86C41 86 33 77 33 66Z',c.h),
  P('M32 53C35 62 41 62 50 62C59 62 65 62 68 53C73 70 68 90 50 103C32 90 27 70 32 53Z',c.h)][fn];
 var bl=fn===3?'#b49c70':fn===1?'#7c3913':'#4c4450';
 o+=[L('M42 74L46 90M50 74V94M58 74L54 90',1,bl),L('M40 72C38 80 40 86 40 88M60 72C62 80 60 86 60 88M50 74V88',1,bl),L('M41 72L44 81M50 73V83M59 72L56 81',1,bl),L('M40 72C38 82 44 90 46 95M60 72C62 82 56 90 54 95M50 74V98',1,bl)][fn];
 o+=P('M50 60C45 57 37 60 34 66C40 69 47 68 50 64C53 68 60 69 66 66C63 60 55 57 50 60Z',fn===2?c.h:c.h,1.2);
 o+=P('M45.6 69.6Q50 72.6 54.4 69.6Q50 75.4 45.6 69.6Z','#a33226',.9);
 o+=L('M50 47V57.4Q50 60 46.4 59.4',1.4);
 o+=eyes(c,48.6,9)+L('M34.6 43.6Q40 40 46 43.4M54 43.4Q60 40 65.4 43.6',2.6,c.h==='#e4d3b0'?'#8f7845':c.h);
 /* crown */
 var g=c.g,cap=c.b;
 if(fn===0)o+=P('M27 36L20 9L35 21L50 2L65 21L80 9L73 36Z',g)+O(20,8,3,c.c)+O(50,2.6,3.4,'#c23a2c')+O(80,8,3,c.c)+P('M35 21L41 30H29Z','#d79b2b',0);
 if(fn===1)o+=P('M31 32C18 20 32 4 50 12C68 4 82 20 69 32Z',cap==='#e9b445'?'#8f2230':cap)+P('M46.6 32V10C46.6 6 53.4 6 53.4 10V32Z',g)+P('M26 36C22 22 28 14 34 12C31 20 33 28 36 34M74 36C78 22 72 14 66 12C69 20 67 28 64 34',g)+O(50,5.4,3.6,g)+L('M50 -3V2M47.6 -.8H52.4',1.8,g);
 if(fn===2)o+=P('M27 36V14L36 20L41 8L50 17L59 8L64 20L73 14V36Z',g)+O(41,7.4,2.6,'#1f6f69')+O(59,7.4,2.6,'#1f6f69')+P('M50 17L55 25L50 33L45 25Z','#c23a2c',1);
 if(fn===3)o+=P('M28 36L22 15C28 20 33 20 36 12C40 20 46 18 50 6C54 18 60 20 64 12C67 20 72 20 78 15L72 36Z',g)+suit('C',50,20,11,K);
 o+=P('M26 30C40 26.4 60 26.4 74 30V38.6C60 35 40 35 26 38.6Z',g)+O(34,33.6,1.9,'#1f6f69',.8)+O(42,32.4,1.9,'#c23a2c',.8)+O(50,32,2.2,'#24406e',.8)+O(58,32.4,1.9,'#c23a2c',.8)+O(66,33.6,1.9,'#1f6f69',.8);
 /* seal */
 if(fn!==3)o+=O(50,108,7.4,g,1.4)+suit(s,50,108,8.6,INK[s]);
 /* sceptre or sword */
 if(fn===0||fn===2)o+=P('M86 116L84.6 52H89.4L91 116Z',fn?'#fbd873':'#e8e6ea',1.2)+(fn?O(87,47,5.6,'#c23a2c')+O(87,47,2.2,'#fbd873',.8):P('M80 92H96V96.4H80Z',g,1.2)+P('M84.6 53L87 43L89.4 53Z','#e8e6ea',1.2));
 if(fn===1)o+=P('M85 116V56H89V116Z','#7a4a22',1.2)+P('M87 58C76 60 74 48 78 42C81 47 85 48 87 47C89 48 93 47 96 42C100 48 98 60 87 58Z','#dfe3ea',1.2);
 return o}
function queen(s){var c=CO[s],o='',fn={S:0,H:1,D:2,C:3}[s];
 /* hair behind */
 o+=[P('M50 18C26 18 24 40 25 58C26 76 20 84 22 94H78C80 84 74 76 75 58C76 40 74 18 50 18Z',c.h),
  P('M50 18C28 18 24 36 27 50C14 58 18 72 27 74C20 82 26 94 36 92H64C74 94 80 82 73 74C82 72 86 58 73 50C76 36 72 18 50 18Z',c.h),
  P('M50 16C22 14 14 40 22 56C16 72 28 82 38 80H62C72 82 84 72 78 56C86 40 78 14 50 16Z',c.h),
  P('M50 20C30 20 27 38 28 54C28 64 26 70 22 74H78C74 70 72 64 72 54C73 38 70 20 50 20Z',c.h)][fn];
 /* gown */
 o+=P('M4 116C6 98 22 90 40 87C44 92 56 92 60 87C78 90 94 98 96 116Z',c.a);
 o+=P('M43 70H57V86C60 89 64 90 68 91C64 100 58 104 50 106C42 104 36 100 32 91C36 90 40 89 43 86Z',c.k);
 o+=P('M43 73C46 78 54 78 57 73V80C53 83 47 83 43 80Z',c.q,0);
 o+=P('M32 91C36 101 42 105 50 107C58 105 64 101 68 91L75 93C70 106 60 112 50 114C40 112 30 106 25 93Z',c.c,1.3);
 o+=L('M31 100L27 103M38 107L35 111M62 107L65 111M69 100L73 103M50 110V113.6',1);
 o+=P('M14 101L22 97L19 116H10Z',c.b,1.1)+P('M86 101L78 97L81 116H90Z',c.b,1.1);
 /* face */
 o+=P('M33.6 42C33.6 26 66.4 26 66.4 42C67 58 60 73.6 50 73.6C40 73.6 33 58 33.6 42Z',c.k);
 o+=O(38.6,57,3.4,'#e0684f',0).replace('/>',' opacity=".38"/>')+O(61.4,57,3.4,'#e0684f',0).replace('/>',' opacity=".38"/>');
 /* front hair */
 o+=[P('M50 27C42 27 36 36 34 52C28 48 28 24 50 22C72 24 72 48 66 52C64 36 58 27 50 27Z',c.h),
  P('M50 26C46 36 38 40 33 50C27 36 34 20 50 20C66 20 73 36 67 50C62 40 54 36 50 26Z',c.h),
  P('M33 46C30 28 40 20 50 20C60 20 70 28 67 46C64 38 60 34 57 36C55 31 45 31 43 36C40 34 36 38 33 46Z',c.h),
  P('M36 48C40 38 56 36 64 28C67 34 67 42 66 50C74 40 70 20 50 20C30 20 27 38 33 50Z',c.h)][fn];
 if(fn===1)o+=L('M27 58C24 62 26 68 30 68M73 58C76 62 74 68 70 68M34 80C30 82 32 88 36 87M66 80C70 82 68 88 64 87',1.3,'#6d2f0f');
 if(fn===0)o+=L('M30 56C31 70 27 80 28 91M70 56C69 70 73 80 72 91',1.2,'#574b60');
 if(fn===3)o+=L('M31 44C31 58 30 64 27 72M69 44C69 58 70 64 73 72',1.2,'#a88f5d');
 if(fn===2)[[26,34],[22,48],[27,62],[74,34],[78,48],[73,62],[36,24],[64,24]].forEach(function(q){o+=L('M'+(q[0]-3)+' '+q[1]+'a3 3 0 1 1 3 3',1.1,'#5b4545')});
 o+=eyes(c,49,8.4,1,s==='S'||s==='D'?-1:1)+L('M36.6 42.6Q41 39.4 46 42M54 42Q59 39.4 63.4 42.6',1.7,fn===3?'#8f7845':K);
 o+=L('M50.6 48V56.2Q50 58.2 47.4 57.4',1.2);
 o+=P('M43.8 63.8C46 61.6 48.6 61.8 50 62.8C51.4 61.8 54 61.6 56.2 63.8C54 67.6 46 67.6 43.8 63.8Z','#b3261f',.9)+L('M44.4 63.9Q50 65 55.6 63.9',.8,'#6b1512');
 if(fn===0)o+=O(59,60,.9,K,0);
 /* jewels */
 o+=O(33.4,62,2.2,c.g,1)+O(66.6,62,2.2,c.g,1);
 for(var i=0;i<7;i++){var a=(i-3)/3;o+=O(n(50+a*12),n(92-a*a*7+(fn%2)),1.7,fn%2?c.g:'#fffdf6',.8)}
 o+=P('M50 94L53 98.6L50 103L47 98.6Z','#c23a2c',1);
 /* tiaras */
 var g=c.g;
 if(fn===0)o+=P('M30 27L27 8L38 17L50 0L62 17L73 8L70 27C58 20.6 42 20.6 30 27Z',g)+O(27,7.6,2.4,'#fffdf6')+O(73,7.6,2.4,'#fffdf6')+O(50,1.6,2.8,'#c23a2c')+suit('S',50,14.6,8,K);
 if(fn===1)o+=P('M29 28C28 16 36 14 38 8C41 13 45 12 50 2C55 12 59 13 62 8C64 14 72 16 71 28C58 21 42 21 29 28Z',g)+suit('H',50,14.6,8.4,'#c23a2c')+O(38,16.6,1.7,'#fffdf6',.8)+O(62,16.6,1.7,'#fffdf6',.8);
 if(fn===2)o+=P('M28 26C34 18 42 16 50 16C58 16 66 18 72 26L69 30C60 22.6 40 22.6 31 30Z',g)+P('M50 0L56 10L50 20L44 10Z','#c23a2c')+P('M35 8L39 14.6L35 21L31 14.6Z','#1f6f69',1.2)+P('M65 8L69 14.6L65 21L61 14.6Z','#1f6f69',1.2);
 if(fn===3){o+=P('M29 28C40 20.6 60 20.6 71 28L70 23C60 15.6 40 15.6 30 23Z',g);[[32,20],[41,14.6],[50,12],[59,14.6],[68,20]].forEach(function(q,i){for(var a=0;a<5;a++)o+=O(n(q[0]+Math.sin(a*1.257)*3),n(q[1]-Math.cos(a*1.257)*3),2.1,i%2?'#fffdf6':'#e7604c',.8);o+=O(q[0],q[1],1.7,g,.8)})}
 /* a flower in hand */
 o+=L('M86 116C88 100 84 92 86 78',2,'#2f7d4a')+P('M86 96C92 94 95 88 94 84C88 85 86 90 86 96Z','#2f8f55',1);
 o+=[O(86,70,9,'#fffdf6',1.3)+suit('S',86,70,11,INK.S),O(86,70,9,'#f7c8bd',1.3)+suit('H',86,70,11,INK.H),O(86,70,9,'#fbe3a6',1.3)+suit('D',86,70,12,INK.D),O(86,70,9,'#d5ecd4',1.3)+suit('C',86,70,11,INK.C)][fn];
 return o}
function jack(s){var c=CO[s],o='',fn={S:0,H:1,D:2,C:3}[s];
 /* doublet */
 o+=P('M4 116C6 96 24 86 50 86C76 86 94 96 96 116Z',c.a);
 for(var i=0;i<5;i++){var x=14+i*18;if(i!==2)o+=P('M'+x+' '+(i===0||i===4?103:94)+'L'+(x+6)+' '+(i===0||i===4?100:92)+'L'+(x+5+(i-2))+' 116H'+(x-2+(i-2))+'Z',c.b,1)}
 o+=O(50,104,2.3,c.g,1)+O(50,112,2.3,c.g,1);
 /* hair */
 o+=[P('M29 34H71C74 48 76 62 72 72C66 76 62 72 60 68H40C38 72 34 76 28 72C24 62 26 48 29 34Z',c.h),
  P('M28 36H72C76 44 74 50 76 56C80 64 70 72 64 68H36C30 72 20 64 24 56C26 50 24 44 28 36Z',c.h),
  P('M30 32H70V58C70 64 66 66 62 66H38C34 66 30 64 30 58Z',c.h),
  P('M28 34H72V64L66 72L62 66H38L34 72L28 64Z',c.h)][fn];
 /* ruff */
 var r='';for(i=0;i<9;i++){var a=(i-4)/4;r+=P('M50 80L'+n(50+a*27-4)+' '+n(94-a*a*7)+'Q'+n(50+a*29)+' '+n(99-a*a*8)+' '+n(50+a*27+4)+' '+n(94-a*a*7)+'Z',i%2?'#e6d8bb':c.c,1)}
 o+=P('M43 68H57V84H43Z',c.q,1.2)+r;
 /* face */
 o+=P('M33.6 40H66.4V54C66.4 67 59 76.6 50 76.6C41 76.6 33.6 67 33.6 54Z',c.k);
 o+=P('M50 42V58L45.8 59.4L48.4 44Z',c.q,0)+O(39,60,3.2,'#e0684f',0).replace('/>',' opacity=".32"/>')+O(61,60,3.2,'#e0684f',0).replace('/>',' opacity=".32"/>');
 o+=eyes(c,49.4,8.6,0,fn%2?1.2:-1.2)+L('M35.4 43.4Q40.6 40.6 45.6 43.8M54.4 43.8Q59.4 40.6 64.6 43.4',2.1,fn===3?'#8f7845':c.h);
 o+=L('M50.4 48V57.4Q50 59.8 46.8 59',1.3);
 o+=[L('M44 66.4Q51 70.4 57 65',1.6),P('M43.6 65C47 66.6 53 66.6 56.4 65C55 70.4 45 70.4 43.6 65Z','#fffdf6',1.2),L('M44.4 67Q50 69.6 55.6 67',1.6)+L('M41 63.4Q46 60.6 50 62.6Q54 60.6 59 63.4',2,c.h),L('M44 67.4Q48 69 56.4 65',1.6)][fn];
 /* hats */
 if(fn===0)o+=P('M62 22C70 2 90 0 95 8C86 8 78 16 72 30Z','#fffdf6',1.3)+L('M66 26C72 14 80 8 90 6',1,'#b7a98c')+P('M22 34C14 20 30 8 50 10C74 10 84 22 78 34C64 28 36 28 22 34Z',c.b)+P('M26 33C40 28 60 28 74 33V40C60 35.4 40 35.4 26 40Z',c.g);
 if(fn===1)o+=P('M28 24C10 18 10 4 20 0C20 8 28 12 38 18Z',c.b,1.3)+P('M27 38L20 22C34 8 66 6 82 20L73 38C60 31 40 31 27 38Z',c.a)+P('M20 22C34 14 66 12 82 20L79 28C64 20 38 22 24 30Z',c.b,1.2)+O(33,24,3.4,'#c23a2c',1.1);
 if(fn===2)o+=P('M30 36C28 14 40 6 50 6C60 6 72 14 70 36C60 31 40 31 30 36Z',c.b)+P('M27 32C40 26 60 26 73 32V40C60 34.6 40 34.6 27 40Z','#fffdf6')+L('M34 30.6L32 38M42 28.6L41 36M50 28V35.6M58 28.6L59 36M66 30.6L68 38',1.1)+P('M50 8C46 0 54 -6 58 -2C56 0 56 4 54 8Z',c.g,1.2)+O(50,18,4.6,c.g,1.1)+suit('D',50,18,6.4,INK.D);
 if(fn===3)o+=P('M26 36C22 26 28 16 40 14L88 6C86 18 78 26 74 36C62 30 38 30 26 36Z','#2f8f55')+P('M26 30C40 25 60 25 75 29L73 38C60 33 40 33 27 38Z','#7a4a22')+P('M34 28C26 14 32 2 42 -2C44 8 42 18 38 27Z','#c23a2c',1.3)+L('M37 25C34 16 36 8 41 2',1,'#7c1d14');
 /* staff, with his suit on the pennant */
 o+=P('M85.4 116V44H88.6V116Z','#7a4a22',1.1)+P('M87 47H66V68L71 63.6L76 68L81 63.6L87 68Z'.replace(/66/g,'70'),fn===3?'#f0c661':c.c,1.2)+P('M84 44L87 34L90 44Z',c.g,1.1)+suit(s,78.6,55,9,INK[s]);
 return o}
/* ---- faces ---- */
var PC={2:[[1,0],[1,4]],3:[[1,0],[1,2],[1,4]],4:[[0,0],[2,0],[0,4],[2,4]],5:[[0,0],[2,0],[1,2],[0,4],[2,4]],6:[[0,0],[2,0],[0,2],[2,2],[0,4],[2,4]],7:[[0,0],[2,0],[1,1],[0,2],[2,2],[0,4],[2,4]],8:[[0,0],[2,0],[1,1],[0,2],[2,2],[1,3],[0,4],[2,4]],9:[[0,0],[2,0],[0,1.333],[2,1.333],[1,2],[0,2.667],[2,2.667],[0,4],[2,4]],10:[[0,0],[2,0],[1,.667],[0,1.333],[2,1.333],[0,2.667],[2,2.667],[1,3.333],[0,4],[2,4]]};
function ace(s,x,y,h,col){var o='',g='#d9a441';
 for(var i=0;i<16;i++){var a=i*Math.PI/8,r1=h*.6,r2=h*(i%2?.69:.75);o+='<path d="M'+n(x+Math.cos(a)*r1)+' '+n(y+Math.sin(a)*r1)+'L'+n(x+Math.cos(a)*r2)+' '+n(y+Math.sin(a)*r2)+'" stroke="'+g+'" stroke-width="1.5" stroke-linecap="round"/>'}
 o+=suit(s,x,y,h,col)+suit(s,x,y,h*.8,'none',0,' stroke="'+PAPER+'" stroke-width=".55"');
 var e={S:1.4,H:-2,D:0,C:.6}[s]*h/20;
 return o+'<g transform="translate('+n(x)+' '+n(y+e)+') scale('+n(h/62)+')"><path d="M0-9L2.6-2.6L9 0L2.6 2.6L0 9L-2.6 2.6L-9 0L-2.6-2.6Z" fill="'+PAPER+'"/><circle r="2" fill="'+col+'"/></g>'}
function court(s,r,x,y,w,h,id){var c=CO[s],o='',cx=x+w/2,k=w/100*(h/w>1.5?1.22:1),i;
 /* window with rays; the head-dress stands proud of it */
 o+='<clipPath id="'+id+'w"><path d="M'+x+' '+(y+h)+'V'+(y+w*.2)+'Q'+x+' '+y+' '+(x+w*.2)+' '+y+'H'+(x+w*.8)+'Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+w*.2)+'V'+(y+h)+'Z"/></clipPath><clipPath id="'+id+'b"><path d="M-5 -30H110V'+n(y+h*.42)+'H'+(x+w)+'V'+(y+h)+'H'+x+'V'+n(y+h*.42)+'H-5Z"/></clipPath>';
 o+='<g clip-path="url(#'+id+'w)"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c.p+'"/>';
 for(i=0;i<12;i++){var a=i*Math.PI/6,b=a+Math.PI/12,R=170;o+='<path d="M'+cx+' '+n(y+h*.45)+'L'+n(cx+Math.cos(a)*R)+' '+n(y+h*.45+Math.sin(a)*R)+'L'+n(cx+Math.cos(b)*R)+' '+n(y+h*.45+Math.sin(b)*R)+'Z" fill="'+c.r+'"/>'}
 o+='</g>';
 var bust=(r===13?king:r===12?queen:jack)(s);
 o+='<g clip-path="url(#'+id+'b)"><g transform="translate('+n(cx-50*k)+' '+n(y+h-114*k)+') scale('+n(k)+')" stroke-linejoin="round" stroke-linecap="round">'+bust+'</g></g>';
 o+='<path d="M'+x+' '+(y+h)+'V'+(y+w*.2)+'Q'+x+' '+y+' '+(x+w*.2)+' '+y+'M'+(x+w*.8)+' '+y+'Q'+(x+w)+' '+y+' '+(x+w)+' '+(y+w*.2)+'V'+(y+h)+'H'+x+'" fill="none" stroke="'+K+'" stroke-width="1.1"/>';
 return o}
var SK=null,DEF=[PAPER,INK.S,INK.H,FOUR.D,FOUR.C];
function skin(t){SK=t||null;var g=t&&t.f.match(/#[0-9a-fA-F]{3,6}/g);PAPER=t?g[0]:DEF[0];INK.S=INK.C=FOUR.S=t?t.i:DEF[1];INK.H=INK.D=FOUR.H=t?t.r:DEF[2];var h=PAPER.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');var d=t&&parseInt(h.substr(2,2),16)<110;FOUR.D=d?'#7fb4ff':DEF[3];FOUR.C=d?'#6fdc9a':DEF[4]}
function face(s,r,kind,four){var col=(four?FOUR:INK)[s],o='',id='c'+s+r+kind[0],i;
 if(SK){var g=SK.f.match(/#[0-9a-fA-F]{3,6}/g);o+='<defs><linearGradient id="pp" x2="0" y2="1"><stop stop-color="'+g[0]+'"/><stop offset="1" stop-color="'+(g[1]||g[0])+'"/></linearGradient></defs><rect width="100" height="140" fill="url(#pp)"/><rect x="1.5" y="1.5" width="97" height="137" rx="5" fill="none" stroke="'+SK.b+'" stroke-width=".7" stroke-opacity=".75"/>'}
 else o+='<rect width="100" height="140" fill="'+PAPER+'"/>';
 if(kind==='hand'){
  var mw=r>10?20:25,tw=rankW(r,25,mw),ic=r>10?15.5:18.5;
  if(r>10){o+=court(s,r,30,12,64,122,id)}
  else if(r===1)o+=ace(s,56,76,50,col);
  else o+=suit(s,60,88,r?56:0,col);
  o+=rank(r,ic-tw/2,7,25,mw,col)+suit(s,ic,47,r>10?18:20,col);
 }else if(kind==='classic'){ /* corner index both ends, for cards that lie flat on the table */
  if(r>10)o+=court(s,r,25,10,69,124,id);
  else if(r===1)o+=ace(s,53,72,52,col);
  else PC[r].forEach(function(q){o+=suit(s,33+q[0]*17,24+q[1]*23,r>8?16:17.5,col,q[1]>2)});
  var ix=rank(r,5+(17-rankW(r,19,17))/2,7,19,17,col)+suit(s,13.5,36.5,13.5,col);
  o+=ix+(r>10?'':'<g transform="rotate(180 50 70)">'+ix+'</g>');
 }else if(kind==='full'){ /* index along the top edge, so stacked columns stay readable */
  if(r>10)o+=court(s,r,16,37,78,97,id);
  else if(r===1)o+=ace(s,50,84,54,col);
  else PC[r].forEach(function(q){o+=suit(s,27+q[0]*23,48+q[1]*19,r>8?17:18.5,col,q[1]>2)});
  o+=rank(r,7,6.5,24,30,col)+suit(s,7+rankW(r,24,30)+13,18.6,21,col);
 }else{ /* big: phone-sized cards */
  if(r>10)o+=court(s,r,10,42,84,92,id);
  else if(r===1)o+=ace(s,50,90,46,col);
  else o+=suit(s,50,90,64,col);
  o+=rank(r,6,6,32,38,col)+suit(s,82,21.6,26,col);
 }
 return svg(o)}
function svg(o){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140" width="300" height="420">'+o+'</svg>'}
/* ---- backs ---- */
var BACKS=[
 ['fans','Brass fans',function(){var o='',y,x;for(y=0;y<12;y++)for(x=-1;x<6;x++){var X=x*20+(y%2?10:0),Y=8+y*11.5;o+='<g transform="translate('+X+' '+Y+')"><circle r="10" fill="#8a2030" stroke="#e7bd68" stroke-width=".9"/><circle r="6.6" fill="none" stroke="#e7bd68" stroke-width=".7"/><circle r="3.2" fill="#e7bd68"/></g>'}return ['#741828',o,'#e7bd68','#741828']}],
 ['peacock','Peacock',function(){var o='',y,x;for(y=0;y<9;y++)for(x=-1;x<7;x++){var X=x*17+(y%2?8.5:0),Y=6+y*16;o+='<g transform="translate('+X+' '+Y+')"><path d="M0-12C9-4 9 8 0 13C-9 8-9-4 0-12Z" fill="#12706e" stroke="#7fd6c2" stroke-width=".7"/><circle cy="3" r="4.6" fill="#e3b34e"/><circle cy="3.6" r="3" fill="#173f7a"/><circle cy="4.2" r="1.4" fill="#bfeee2"/></g>'}return ['#0c4f52',o,'#e3b34e','#0c4f52']}],
 ['stars','Night sky',function(){var o='',i,q=[[14,20,3],[30,12,1.6],[48,24,2.4],[70,14,3],[88,26,1.8],[20,44,2],[82,48,2.6],[10,66,1.8],[90,72,2],[16,92,2.6],[84,96,2],[30,116,3],[50,126,1.8],[72,118,2.6],[90,124,1.6],[10,122,1.6],[34,34,1.3],[66,34,1.3],[34,106,1.3],[66,106,1.3]];q.forEach(function(p){var r=p[2]*1.5;o+='<path transform="translate('+p[0]+' '+p[1]+')" d="M0-'+r+'L'+r*.28+'-'+r*.28+'L'+r+' 0L'+r*.28+' '+r*.28+'L0 '+r+'L-'+r*.28+' '+r*.28+'L-'+r+' 0L-'+r*.28+'-'+r*.28+'Z" fill="#f6dc9a"/>'});return ['#1b2a5c',o,'#f1c767','#16224c','moon']}],
 ['sun','Sunburst',function(){var o='',i;for(i=0;i<24;i++){var a=i*Math.PI/12,b=a+Math.PI/24;o+='<path d="M50 70L'+n(50+Math.cos(a)*120)+' '+n(70+Math.sin(a)*120)+'L'+n(50+Math.cos(b)*120)+' '+n(70+Math.sin(b)*120)+'Z" fill="#f0a23a"/>'}return ['#d9552b',o,'#fff0cf','#b83b1d']}],
 ['weave','Ink weave',function(){var o='',y,x;for(y=0;y<15;y++)for(x=0;x<11;x++){o+=(x+y)%2?'<path d="M'+x*10+' '+(y*10+2)+'h10v2.6h-10zM'+x*10+' '+(y*10+6)+'h10v2.6h-10z" fill="#efe3c8"/>':'<path d="M'+(x*10+2)+' '+y*10+'h2.6v10h-2.6zM'+(x*10+6)+' '+y*10+'h2.6v10h-2.6z" fill="#efe3c8"/>'}return ['#2a2430',o,'#efe3c8','#2a2430']}],
 ['garden','Garden',function(){var o='',y,x;for(y=0;y<8;y++)for(x=0;x<6;x++){var X=x*20+(y%2?10:0),Y=y*20;o+='<g transform="translate('+X+' '+Y+')"><path d="M0 0C6-9 14-9 18-18M0 0C-6 9-14 9-18 18" fill="none" stroke="#9fd08a" stroke-width="1.1"/><path d="M8-8C4-14 8-17 12-16C13-12 12-9 8-8ZM-8 8C-4 14-8 17-12 16C-13 12-12 9-8 8Z" fill="#6fb56a"/>';for(var i=0;i<5;i++)o+='<circle cx="'+n(Math.sin(i*1.257)*3.4)+'" cy="'+n(-Math.cos(i*1.257)*3.4)+'" r="2.5" fill="'+((x+y)%2?'#ffd9d2':'#ffc861')+'"/>';o+='<circle r="1.8" fill="#c4421d"/></g>'}return ['#1c5138',o,'#ffd98a','#1c5138']}]];
function back(k){var b=BACKS.filter(function(x){return x[0]===k})[0]||BACKS[0],q=b[2](),o='';
 o+='<defs><clipPath id="k"><rect x="6" y="6" width="88" height="128" rx="6"/></clipPath></defs><rect width="100" height="140" fill="#fffaf0"/><g clip-path="url(#k)"><rect width="100" height="140" fill="'+q[0]+'"/>'+q[1]+'</g>';
 o+='<rect x="6" y="6" width="88" height="128" rx="6" fill="none" stroke="'+q[3]+'" stroke-width="1"/><rect x="9.4" y="9.4" width="81.2" height="121.2" rx="3.6" fill="none" stroke="'+q[2]+'" stroke-width="1"/>';
 o+='<g transform="translate(50 70)"><circle r="22" fill="'+q[3]+'"/><circle r="22" fill="none" stroke="'+q[2]+'" stroke-width="1.4"/><circle r="18.6" fill="none" stroke="'+q[2]+'" stroke-width=".6"/>';
 if(q[4]==='moon')o+='<path d="M5-12.4A13 13 0 1 0 5 12.4A10 10 0 0 1 5-12.4Z" fill="'+q[2]+'"/><path transform="translate(6.4 0)" d="M0-5.4L1.5-1.5L5.4 0L1.5 1.5L0 5.4L-1.5 1.5L-5.4 0L-1.5-1.5Z" fill="#fff6dd"/>';
 else['S','H','C','D'].forEach(function(s,i){var a=i*Math.PI/2;o+='<g transform="rotate('+i*90+')">'+suit(s,0,-10.2,9.4,q[2])+'</g>'});
 return svg(o+(q[4]?'':'<circle r="2" fill="'+q[2]+'"/>')+'</g>')}
/* ---- Color Rush ---- */
var CR={R:['#d6402f','#a92a1d'],G:['#2f9a55','#1f7340'],B:['#2c6fd0','#1d50a0'],Y:['#eeb32b','#c98a10']};
function rush(col,label){var o='<rect width="100" height="140" fill="#fffaf0"/>',q=CR[col],i,ds={'0':0};
 if(q){o+='<rect x="6" y="6" width="88" height="128" rx="7" fill="'+q[0]+'"/><path d="M6 96L94 44V127A7 7 0 0 1 87 134H13A7 7 0 0 1 6 127Z" fill="'+q[1]+'"/>'}
 else{o+='<clipPath id="r"><rect x="6" y="6" width="88" height="128" rx="7"/></clipPath><g clip-path="url(#r)">';['R','Y','G','B'].forEach(function(c,i){for(var j=0;j<2;j++){var a=(i+j*4)*Math.PI/4-.4,b=a+Math.PI/4;o+='<path d="M50 70L'+n(50+Math.cos(a)*130)+' '+n(70+Math.sin(a)*130)+'L'+n(50+Math.cos(b)*130)+' '+n(70+Math.sin(b)*130)+'Z" fill="'+CR[c][0]+'"/>'}});o+='</g>'}
 var ink=q?q[1]:'#1b1420';
 o+='<circle cx="50" cy="70" r="30" fill="#fffaf0"/>';
 function sym(x,y,h,f){if(/^\d$/.test(label)){if(label==='0')return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+h*.3+'" ry="'+h*.4+'" fill="none" stroke="'+f+'" stroke-width="'+h*.2+'"/>';var r=label==='1'?0:+label;if(!r)return '<path transform="translate('+x+' '+y+') scale('+h/40+')" d="M-9-11L2-20H7V13H13V20H-11V13H-3V-9L-9-5Z" fill="'+f+'"/>';return rank(r,x-rankW(r,h,99)/2,y-h/2,h,99,f)}
  var k=h/40,g='<g transform="translate('+x+' '+y+') scale('+n(k)+')" fill="none" stroke="'+f+'" stroke-width="6.4" stroke-linejoin="round">';
  if(label==='⊘')return g+'<circle r="15"/><path d="M-10 10L10-10"/></g>';
  if(label==='⇄'||label==='⟲'||label==='↻'||label==='⇆')return g+'<path d="M-15-4V-9H10M3-17L11-9L3-1M15 4V9H-10M-3 17L-11 9L-3 1"/></g>';
  if(/^\+\d$/.test(label))return '<g transform="translate('+(x-h*.36)+' '+y+') scale('+n(k)+')"><path d="M-3.6-12H3.6V-3.6H12V3.6H3.6V12H-3.6V3.6H-12V-3.6H-3.6Z" fill="'+f+'"/></g>'+rank(+label[1],x-h*.04,y-h*.42,h*.84,99,f);
  return g+'</g><path transform="translate('+x+' '+y+') scale('+n(k)+')" d="M0-20L5.6-6.6L20-5.4L9 4L12.4 18L0 10.4L-12.4 18L-9 4L-20-5.4L-5.6-6.6Z" fill="'+f+'"/>'}
 var pl=/^\+/.test(label),lx=pl?24:20,lh=pl?17:20;o+=sym(50,70,pl?34:42,ink)+sym(lx,22,lh,'#fffaf0')+'<g transform="rotate(180 50 70)">'+sym(lx,22,lh,'#fffaf0')+'</g>';
 return svg(o)}
function rushBack(){var o='<clipPath id="r"><rect x="6" y="6" width="88" height="128" rx="7"/></clipPath><rect width="100" height="140" fill="#fffaf0"/><g clip-path="url(#r)"><rect width="100" height="140" fill="#221a2b"/>',i,C=['#d6402f','#eeb32b','#2f9a55','#2c6fd0'];
 for(i=0;i<9;i++)o+='<path d="M-20 '+(i*20-20)+'L50 '+(i*20+16)+'L120 '+(i*20-20)+'" fill="none" stroke="'+C[i%4]+'" stroke-width="7"/>';
 o+='</g><circle cx="50" cy="70" r="19" fill="#221a2b" stroke="#fffaf0" stroke-width="2.4"/>';C.forEach(function(c,i){o+='<circle cx="'+(50+(i%2?6.4:-6.4))+'" cy="'+(70+(i>1?6.4:-6.4))+'" r="5" fill="'+c+'"/>'});return svg(o)}
/* ---- little robot opponents ---- */
function bot(i){var C=[['#e7b04a','#7d4d12'],['#5fc7b0','#17574b'],['#ef7f63','#7d2616'],['#8fa7ef','#28387f']][(i-1)%4],o='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">';
 o+='<g stroke="'+K+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">';
 o+=[ '<path d="M30 14V6" fill="none"/><circle cx="30" cy="5.4" r="3.4" fill="#c4211d"/>','<path d="M18 16L13 6M42 16L47 6" fill="none"/><circle cx="13" cy="6" r="3" fill="#fff"/><circle cx="47" cy="6" r="3" fill="#fff"/>','<path d="M20 15C20 6 40 6 40 15" fill="#fff"/>','<path d="M30 14L30 7M24 7H36" fill="none"/>'][(i-1)%4];
 o+='<path d="M6 30H12V42H6ZM48 30H54V42H48Z" fill="'+C[1]+'"/><rect x="11" y="14" width="38" height="36" rx="'+[9,17,6,12][(i-1)%4]+'" fill="'+C[0]+'"/><rect x="16.5" y="23" width="27" height="13" rx="6.5" fill="#1d1a24"/></g>';
 o+='<circle cx="24" cy="29.5" r="3.2" fill="#9ff3e2"/><circle cx="36" cy="29.5" r="3.2" fill="#9ff3e2"/>';
 o+=['<path d="M24 42.6Q30 46.6 36 42.6" fill="none" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/>','<path d="M25 43H35" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/>','<path d="M24 41.6H36V45.6H24ZM28 41.6V45.6M32 41.6V45.6" fill="#fff" stroke="'+K+'" stroke-width="1.6"/>','<path d="M25 44Q30 41 35 44" fill="none" stroke="'+K+'" stroke-width="2.4" stroke-linecap="round"/>'][(i-1)%4];
 return o+'</svg>'}
/* head and shoulders only, for the poker seats */
function portrait(s,r){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 2 84 84" width="168" height="168"><rect x="0" y="0" width="100" height="100" fill="'+CO[s].p+'"/><g stroke-linejoin="round" stroke-linecap="round">'+(r===13?king:r===12?queen:jack)(s)+'</g></svg>'}
window.__deckart={portrait:portrait,face:face,back:back,backs:BACKS.map(function(b){return [b[0],b[1]]}),rush:rush,rushBack:rushBack,bot:bot,suit:SP,ink:INK,skin:skin};
})();
