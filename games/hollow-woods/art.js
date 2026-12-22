/* Hollow Woods 3: painted backgrounds. Each world is a sky, a light in it, and four layers of silhouettes
   drawn once into pictures and slid past at different speeds, with moving mist between them. */
const TILE=1700,BGH=760,BGY=130;            // layer picture size; BGY is how far its top sits above the screen
const hexRGB=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)),mixC=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k)),rgb=(c,a)=>a===undefined?'rgb('+c+')':'rgba('+c+','+a+')';
/* sky top, sky glow at the horizon, mist, far silhouettes, near silhouettes, the light's colour, and where it hangs */
const PAL=[
 {top:'#20262b',mid:'#7f8b8e',low:'#c9cdc6',mist:'#b9c0bc',far:'#7d8886',near:'#1a1f20',sun:'#f4f1e2',sx:.68,sy:.3,sr:46},
 {top:'#0b0f1c',mid:'#2d3a5c',low:'#5c7196',mist:'#4a5c80',far:'#34415f',near:'#0a0d16',sun:'#ffcf8a',sx:.3,sy:.62,sr:0},
 {top:'#161f16',mid:'#556a4a',low:'#a9b98c',mist:'#8d9f78',far:'#5f7356',near:'#121a11',sun:'#e9efc4',sx:.34,sy:.36,sr:30},
 {top:'#180a07',mid:'#6d3018',low:'#d98447',mist:'#a85c34',far:'#6e3a22',near:'#140806',sun:'#ffbf73',sx:.6,sy:.66,sr:0},
 {top:'#5d6480',mid:'#b3b6cc',low:'#eeebf0',mist:'#d8d8e4',far:'#a2a5bd',near:'#2c2e40',sun:'#ffffff',sx:.36,sy:.2,sr:38},
 {top:'#04181d',mid:'#14555c',low:'#58b3a8',mist:'#3b8f8c',far:'#226468',near:'#04161a',sun:'#c8fff2',sx:.55,sy:-.05,sr:0},
 {top:'#3a1d0e',mid:'#b5672c',low:'#f6cb86',mist:'#dd9d58',far:'#a5632f',near:'#2a1408',sun:'#fff0c4',sx:.7,sy:.42,sr:66},
 {top:'#071425',mid:'#23507a',low:'#a9d9ee',mist:'#86bcd8',far:'#4f86aa',near:'#0b2135',sun:'#e9fbff',sx:.26,sy:.24,sr:26},
 {top:'#120304',mid:'#5a1410',low:'#e0502a',mist:'#8f2c1c',far:'#571a14',near:'#110303',sun:'#ff9a5a',sx:.5,sy:.7,sr:0},
 {top:'#04040c',mid:'#241f4e',low:'#6d5fae',mist:'#443a80',far:'#2f2962',near:'#05050f',sun:'#d6ccff',sx:.62,sy:.33,sr:54}];
const P3=PAL.map(p=>{const o={};for(const k in p)o[k]=typeof p[k]=='string'?hexRGB(p[k]):p[k];return o});

/* ---------- shapes ---------- */
function branch(c,x,y,a,l,w,d,r,curl){ // one limb, then smaller limbs from its end
 const n=3;let px=x,py=y;c.lineCap='round';
 for(let k=1;k<=n;k++){a+=(r()-.5)*.34+curl*.06;const nx=px+Math.sin(a)*l/n,ny=py-Math.cos(a)*l/n;c.lineWidth=Math.max(.7,w*(1-.28*k/n));c.beginPath();c.moveTo(px,py);c.lineTo(nx,ny);c.stroke();px=nx;py=ny;
  if(d>0&&k<n&&r()<.55)branch(c,px,py,a+(r()<.5?-1:1)*(.5+r()*.7),l*(.4+r()*.22),w*.42,d-2,r,curl)}
 if(d<=0)return;const m=r()<.35?3:2;for(let k=0;k<m;k++)branch(c,px,py,a+(k-(m-1)/2)*(.62+r()*.5)+(r()-.5)*.3,l*(.62+r()*.2),w*.62,d-1,r,curl)}
function trunk(c,x,b,h,w,r){const l=(r()-.5)*h*.12;c.beginPath();c.moveTo(x-w*1.5,b);c.quadraticCurveTo(x-w*.55,b-h*.12,x-w*.5+l*.4,b-h*.5);c.lineTo(x-w*.3+l,b-h);c.lineTo(x+w*.3+l,b-h);c.lineTo(x+w*.5+l*.4,b-h*.5);c.quadraticCurveTo(x+w*.55,b-h*.12,x+w*1.6,b);c.fill();return l}
function tree(c,x,b,h,w,r,d=5,curl=0){const l=trunk(c,x,b,h*.42,w,r);const s=c.lineWidth;for(let k=0;k<3;k++)branch(c,x+l,b-h*.42+2,(k-1)*.5+(r()-.5)*.25,h*.22,w*.62,d-(k==1?0:1),r,curl);
 for(let k=0;k<3;k++){const q=.18+r()*.2;branch(c,x+l*q,b-h*q,(r()<.5?-1:1)*(1+r()*.5),h*.12,w*.22,2,r,curl)}c.lineWidth=s}
function ridge(c,b,h,step,r,rough){c.beginPath();c.moveTo(-50,BGH+10);let y=b-h*(.3+r()*.5);const y0=y;for(let x=-50;x<=TILE+50;x+=step){const e=Math.min(1,Math.max(0,(x-TILE*.86)/(TILE*.14)));c.lineTo(x,y*(1-e)+y0*e);y+=(r()-.5)*rough;y=Math.max(b-h,Math.min(b,y))}c.lineTo(TILE+50,BGH+10);c.fill()}
function hills(c,b,h,r){const p=[r()*6,r()*6];c.beginPath();c.moveTo(0,BGH+10);for(let x=0;x<=TILE;x+=10){const a=x/TILE*6.2832;c.lineTo(x,b-h*(.5+.3*Math.sin(a*2+p[0])+.2*Math.sin(a*5+p[1])))}c.lineTo(TILE,BGH+10);c.fill()}
function glowDot(c,x,y,R,col,a){const q=c.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,rgb(col,a));q.addColorStop(.25,rgb(col,a*.45));q.addColorStop(1,rgb(col,0));const f=c.fillStyle;c.fillStyle=q;c.fillRect(x-R,y-R,R*2,R*2);c.fillStyle=f}
/* one thing standing in layer z (0 far, 1 near) of world w */
function stand(c,w,x,b,z,r,P){const S=.6+z*.7,warm=[255,206,130];
 if(w==0)tree(c,x,b,(230+r()*190)*S,(9+r()*13)*S,r,5);
 else if(w==1){const h=(130+r()*170)*S;if(r()<.5){const q=16*S;c.fillRect(x-60*S,b-h,q*.6,h);c.fillRect(x+60*S,b-h,q*.6,h);c.fillRect(x-74*S,b-h-q*.6,152*S,q*.8);c.lineWidth=5*S;c.beginPath();c.moveTo(x-56*S,b-h*.7);c.lineTo(x-22*S,b-h);c.moveTo(x+66*S,b-h*.7);c.lineTo(x+30*S,b-h);c.stroke();
   c.lineWidth=1.4;c.beginPath();c.moveTo(x+4*S,b-h);c.lineTo(x+4*S,b-h+34*S);c.stroke();c.fillRect(x-1*S,b-h+34*S,10*S,13*S);glowDot(c,x+4*S,b-h+41*S,70*S,warm,.75)}
  else{c.beginPath();c.moveTo(x-46*S,b);c.quadraticCurveTo(x-12*S,b-h*.5,x-3,b-h);c.quadraticCurveTo(x+14*S,b-h*.4,x+50*S,b);c.fill()}
  const sx=x+90*S,sh=(120+r()*230)*S;c.beginPath();c.moveTo(sx-40*S,0);c.quadraticCurveTo(sx-9*S,sh*.6,sx,BGY*.4+sh);c.quadraticCurveTo(sx+9*S,sh*.5,sx+36*S,0);c.fill()}
 else if(w==2){if(r()<.62){const h=(210+r()*150)*S,l=trunk(c,x,b,h,(10+r()*9)*S,r);c.lineWidth=1.2;for(let k=0;k<8;k++)branch(c,x+l,b-h*(.8+r()*.2),(k-3.5)*.42,h*.2,6*S,1,r,k<4?-1.6:1.6);c.globalAlpha=.85;for(let k=0;k<46;k++){const q=(r()-.5)*h*1.05,y0=b-h*1.12+Math.abs(q)*.42+r()*24,len=(50+r()*110)*S;c.lineWidth=.8+r();c.beginPath();c.moveTo(x+l+q,y0);c.quadraticCurveTo(x+l+q*1.1,y0+len*.5,x+l+q*1.06+(r()-.5)*8,y0+len);c.stroke()}c.globalAlpha=1}
  else{const h=90*S,q=x;c.lineWidth=4*S;c.beginPath();for(const k of[-34,-10,14,36]){c.moveTo(q+k*S,b);c.lineTo(q+k*S*.9,b-h)}c.moveTo(q-34*S,b-h*.5);c.lineTo(q+36*S,b-h*.62);c.stroke();c.fillRect(q-46*S,b-h-62*S,92*S,64*S);c.beginPath();c.moveTo(q-62*S,b-h-56*S);c.lineTo(q-6*S,b-h-116*S);c.lineTo(q+62*S,b-h-58*S);c.fill();c.save();c.fillStyle=rgb(warm,.9);c.fillRect(q-18*S,b-h-44*S,15*S,19*S);c.restore();glowDot(c,q-10*S,b-h-34*S,60*S,warm,.6)}
  c.lineWidth=1.4*S;for(let k=0;k<26;k++){const q=x+(r()-.5)*230*S,h=(26+r()*62)*S;c.beginPath();c.moveTo(q,b);c.quadraticCurveTo(q+3,b-h*.6,q+(r()-.3)*14,b-h);c.stroke();if(r()<.3){c.beginPath();c.ellipse(q+(r()-.3)*8,b-h,2*S,8*S,.1,0,7);c.fill()}}}
 else if(w==3){const q=r();if(q<.45){const h=(240+r()*200)*S,a=(16+r()*14)*S;c.beginPath();c.moveTo(x-a,b);c.lineTo(x-a*.66,b-h);c.lineTo(x+a*.66,b-h);c.lineTo(x+a,b);c.fill();c.fillRect(x-a*.9,b-h-7*S,a*1.8,9*S);c.fillRect(x-a*.86,b-h*.8,a*1.7,5*S);glowDot(c,x,b-h,46*S,[255,140,70],.5)}
  else if(q<.75){const ww=(120+r()*90)*S,h=(120+r()*90)*S;c.fillRect(x-ww/2,b-h,ww,h);for(let k=0;k<3;k++){const a=x-ww/2+k*ww/3;c.beginPath();c.moveTo(a,b-h+1);c.lineTo(a,b-h-34*S);c.lineTo(a+ww/3,b-h+1);c.fill()}c.save();c.fillStyle='rgba(255,176,90,.85)';for(let k=0;k<4;k++)if(r()<.7)c.fillRect(x-ww/2+(12+k*27)*S,b-h+30*S,13*S,21*S);c.restore();glowDot(c,x,b-h+38*S,90*S,[255,140,60],.35)}
  else{const h=(170+r()*70)*S,R=(34+r()*22)*S;c.fillRect(x-6*S,b-h,12*S,h);c.save();c.translate(x,b-h);c.beginPath();for(let k=0;k<48;k++){const a=k/48*6.2832,o=(k%4<2)?R:R*.84;c.lineTo(Math.cos(a)*o,Math.sin(a)*o)}c.closePath();c.arc(0,0,R*.55,0,6.3,true);c.fill('evenodd');c.fillRect(-R*.7,-3*S,R*1.4,6*S);c.fillRect(-3*S,-R*.7,6*S,R*1.4);c.restore()}
  c.lineWidth=7*S;c.beginPath();c.moveTo(x,b-70*S);c.lineTo(x+120*S,b-70*S);c.lineTo(x+120*S,b-130*S);c.lineTo(x+210*S,b-130*S);c.stroke()}
 else if(w==4){const h=(230+r()*230)*S,a=(20+r()*20)*S;c.fillRect(x-a,b-h,a*2,h);c.beginPath();c.moveTo(x-a*1.25,b-h);c.lineTo(x,b-h-(90+r()*100)*S);c.lineTo(x+a*1.25,b-h);c.fill();for(let k=-2;k<=2;k++)c.fillRect(x+k*a*.52-a*.14,b-h-9*S,a*.28,10*S);
  c.beginPath();const y=b-(110+r()*50)*S;c.rect(x,y,190*S,15*S);c.fill();c.beginPath();for(let k=0;k<3;k++){const q=x+(24+k*62)*S;c.moveTo(q-4*S,b);c.lineTo(q-4*S,y);c.lineTo(q+60*S,y);c.lineTo(q+60*S,b);c.lineTo(q+52*S,b);c.lineTo(q+52*S,y+46*S);c.arc(q+27*S,y+46*S,25*S,0,Math.PI,true);c.lineTo(q+2*S,b)}c.fill();
  c.save();c.fillStyle='rgba(255,255,255,.55)';for(let k=0;k<3;k++)if(r()<.75)c.fillRect(x-1.5*S,b-h+(26+k*48)*S,3*S,15*S);c.restore()}
 else if(w==5){if(r()<.6)for(let k=0;k<6;k++){const q=x+(k-3)*24*S,h=(170+r()*300)*S,f=r()*6;c.beginPath();c.moveTo(q-5*S,b);for(let j=0;j<=16;j++){const y=j/16;c.lineTo(q+Math.sin(f+y*5)*16*S*y-4*S*(1-y),b-h*y)}for(let j=16;j>=0;j--){const y=j/16;c.lineTo(q+Math.sin(f+y*5)*16*S*y+5*S*(1-y),b-h*y)}c.fill();for(let j=2;j<14;j++){const y=j/15,s=j%2?1:-1;c.beginPath();c.ellipse(q+Math.sin(f+y*5)*16*S*y+s*9*S,b-h*y,12*S,3.4*S,s*-.5,0,7);c.fill()}}
  else{const h=(90+r()*110)*S;for(let k=0;k<5;k++)branch(c,x+(k-2)*7*S,b,(k-2)*.3,h*.42,11*S,3,r,0);c.beginPath();c.ellipse(x+80*S,b,70*S,46*S,0,Math.PI,0);c.fill()}}
 else if(w==6){const q=r();if(q<.35){const h=(150+r()*160)*S;c.beginPath();c.moveTo(x-h*.95,b);c.lineTo(x,b-h);c.lineTo(x+h*.95,b);c.fill();c.save();c.fillStyle='rgba(0,0,0,.16)';c.beginPath();c.moveTo(x,b-h);c.lineTo(x+h*.95,b);c.lineTo(x+h*.2,b);c.fill();c.restore()}
  else if(q<.72){for(let k=0;k<4;k++){const h=(k==1?.5:.75+r()*.35)*170*S,a=x+k*52*S;c.fillRect(a-9*S,b-h,18*S,h);if(k!=1){c.fillRect(a-15*S,b-h-8*S,30*S,9*S)}c.fillRect(a-14*S,b-9*S,28*S,9*S)}c.fillRect(x+96*S,b-168*S,82*S,14*S)}
  else{const h=(90+r()*60)*S,v=11*S;c.lineWidth=v*1.6;c.beginPath();c.moveTo(x,b);c.lineTo(x,b-h);c.stroke();c.lineWidth=v;c.beginPath();c.moveTo(x,b-h*.4);c.lineTo(x-26*S,b-h*.45);c.lineTo(x-26*S,b-h*.8);c.moveTo(x,b-h*.5);c.lineTo(x+27*S,b-h*.55);c.lineTo(x+27*S,b-h*.95);c.stroke()}}
 else if(w==7){if(r()<.5){const h=(210+r()*170)*S;c.fillRect(x-4*S,b-h*.3,8*S,h*.3);for(let k=0;k<7;k++){const y=b-h*(.12+k*.125),a=(1-k/7)*h*.21+5;c.beginPath();c.moveTo(x-a,y);c.quadraticCurveTo(x-a*.4,y-h*.05,x,y-h*.2);c.quadraticCurveTo(x+a*.4,y-h*.05,x+a,y);c.quadraticCurveTo(x,y-h*.03,x-a,y);c.fill()}}
  else for(let k=0;k<5;k++){const q=x+(k-2)*34*S,h=(90+r()*230)*S*(1-Math.abs(k-2)*.2),a=(18+r()*14)*S;c.beginPath();c.moveTo(q-a,b);c.lineTo(q+(r()-.5)*16,b-h);c.lineTo(q+a,b);c.fill();c.save();c.fillStyle='rgba(255,255,255,'+(.05+.09*z)+')';c.beginPath();c.moveTo(q-a,b);c.lineTo(q,b-h);c.lineTo(q-a*.1,b);c.fill();c.restore()}}
 else if(w==8){if(r()<.45){const h=(150+r()*150)*S;tree(c,x,b,h*1.4,(8+r()*8)*S,r,3,.6)}else{const h=(110+r()*190)*S;c.beginPath();c.moveTo(x-90*S,b);let q=x-90*S;for(let k=0;k<9;k++){q+=20*S;c.lineTo(q,b-h*(1-Math.abs(k-4)/5.2)*(.75+r()*.4))}c.lineTo(x+100*S,b);c.fill();c.save();c.strokeStyle='rgba(255,120,50,.8)';c.lineWidth=2.2*S;c.beginPath();c.moveTo(x-6*S,b-h*.72);c.lineTo(x+7*S,b-h*.5);c.lineTo(x-9*S,b-h*.28);c.lineTo(x+3*S,b);c.stroke();c.restore();glowDot(c,x,b-h*.3,80*S,[255,90,30],.4)}}
 else{const y=b-(70+r()*330)*S,a=(26+r()*52)*S,h=(16+r()*24)*S;c.save();c.translate(x,y);c.rotate((r()-.5)*.24);const q=r();
  if(q<.4){c.fillRect(-a,-h/2,a*2,h);c.beginPath();c.moveTo(-a*.8,h/2);c.lineTo(-a*.2,h*2.6);c.lineTo(a*.1,h*1.1);c.lineTo(a*.5,h*2.1);c.lineTo(a*.85,h/2);c.fill();c.fillRect(-a*.6,-h*2.6,a*.16,h*2.2);c.fillRect(a*.35,-h*3.2,a*.16,h*2.8);c.fillRect(-a*.75,-h*3.4,a*1.4,h*.4)}
  else if(q<.7){for(let k=0;k<7;k++)c.fillRect(-a+k*a*.3,-k*h*.55,a*.34,h*.55+k*h*.55)}
  else{c.fillRect(-a*.35,-a*1.4,a*.7,a*2.8)}
  c.restore();c.lineWidth=1.2;c.setLineDash([5,4]);c.beginPath();c.moveTo(x-a*.5,y);c.lineTo(x-a*.5,0);c.stroke();c.setLineDash([])}}

/* ---------- layers ---------- */
const LAY=[{par:.05,z:0,gap:250,b:.7},{par:.13,z:.34,gap:290,b:.8},{par:.28,z:.68,gap:330,b:.92},{par:.5,z:1,gap:430,b:1.06}],BGC={};let BGS=1.25;
function paintLayer(w,k){const Y=LAY[k],P=P3[w],r=rn(w*131+k*17+5),c0=document.createElement('canvas');c0.width=TILE*BGS|0;c0.height=BGH*BGS|0;const c=c0.getContext('2d');c.scale(BGS,BGS);
 const col=mixC(mixC(P.far,P.mist,.35),P.near,Math.pow(k/3,.8)),b=BGY+H*Y.b;c.fillStyle=c.strokeStyle=rgb(col);
 // things near the seam are drawn twice, once at each end, so the picture repeats without a join
 const put=(x,s)=>{for(const o of[0,-TILE,TILE]){const X=x+o;if(X<-520||X>TILE+520)continue;c.fillStyle=c.strokeStyle=rgb(col);stand(c,w,X,b,Y.z,rn(s),P)}};
 if(k==0&&w!=9){c.fillStyle=rgb(mixC(col,P.mist,.4));w==4||w==5?hills(c,b-40,70,r):hills(c,b-30,w==6?90:150,r);c.fillStyle=rgb(col)}
 if(w!=9){hills(c,b+6,k<2?46:30,r);c.fillRect(0,b+20,TILE,BGH)}
 for(let x=r()*80;x<TILE;x+=Y.gap*(.55+r()*.8))put(x,1+(r()*1e6|0));
 if(w==0||w==2){c.strokeStyle=rgb(col);for(let x=0;x<TILE;x+=5){const h=(5+r()*15)*(.5+Y.z);c.lineWidth=1.3;c.beginPath();c.moveTo(x,b+4);c.lineTo(x+(r()-.5)*7,b-h);c.stroke()}}
 // mist rises from the foot of every layer and washes its shapes out
 c.globalCompositeOperation='source-atop';const m=c.createLinearGradient(0,b-250,0,b+60);m.addColorStop(0,rgb(P.mist,0));m.addColorStop(.75,rgb(P.mist,.62-.13*k));m.addColorStop(1,rgb(P.mist,.8-.16*k));c.fillStyle=m;c.fillRect(0,0,TILE,BGH);
 c0.top=0;{const t2=document.createElement('canvas');t2.width=64;t2.height=BGH>>2;const x=t2.getContext('2d');x.drawImage(c0,0,0,64,t2.height);const d=x.getImageData(0,0,64,t2.height).data;let i=3;while(i<d.length&&!d[i])i+=4;c0.top=Math.max(0,((i>>2)/64|0)*4-8)}return c0}
function getBG(w){if(BGC[w])return BGC[w];const o={l:LAY.map((_,k)=>paintLayer(w,k))};const ks=Object.keys(BGC);if(ks.length>1)delete BGC[ks[0]];return BGC[w]=o}
const puff=(()=>{const c=document.createElement('canvas');c.width=512;c.height=160;const x=c.getContext('2d'),r=rn(77);for(let i=0;i<60;i++){const px=60+r()*392,py=60+r()*50,R=26+r()*50,q=x.createRadialGradient(px,py,0,px,py,R);q.addColorStop(0,'rgba(255,255,255,.12)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(px-R,py-R,R*2,R*2)}return c})();
const PUFFC={};function puffC(w){if(PUFFC[w])return PUFFC[w];const c=document.createElement('canvas');c.width=512;c.height=160;const x=c.getContext('2d');x.drawImage(puff,0,0);x.globalCompositeOperation='source-in';x.fillStyle=rgb(P3[w].mist);x.fillRect(0,0,512,160);return PUFFC[w]=c}
const GLS={};function glowPic(col){const k=col.join();if(GLS[k])return GLS[k];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,rgb(col,1));q.addColorStop(.16,rgb(col,.62));q.addColorStop(.45,rgb(col,.17));q.addColorStop(1,rgb(col,0));x.fillStyle=q;x.fillRect(0,0,128,128);return GLS[k]=c}
/* soft light added on top of whatever is there */
function glow(x,y,R,col,a){glowOn(g,x,y,R,col,a)}
function glowOn(g,x,y,R,col,a){if(a<=.004)return;const o=g.globalCompositeOperation,al=g.globalAlpha;g.globalCompositeOperation='lighter';g.globalAlpha=al*Math.min(1,a);g.drawImage(glowPic(col),x-R,y-R,R*2,R*2);g.globalCompositeOperation=o;g.globalAlpha=al}
const WARM=[255,226,160],COLD=[225,238,255];
/* The sky, the far shapes and the shafts of light are painted small, every second frame, and stretched: they are soft anyway,
   and it saves most of the drawing. The two nearer layers go straight onto the screen. */
let skyC=null,skyK='',farN=0,farK='';const FAR=document.createElement('canvas'),FX=FAR.getContext('2d',{alpha:false}),FS=.7;
function backdrop(w,cx0,cy0,T){const k=w+'/'+W;if(k!==farK||farN++%2==0){if(FAR.width!==Math.ceil(W*FS)){FAR.width=Math.ceil(W*FS);FAR.height=Math.ceil(H*FS)}farK=k;FX.setTransform(FS,0,0,FS,0,0);farSky(FX,w,cx0,cy0,T)}
 g.drawImage(FAR,0,0,Math.ceil(W*FS)/FS,H);band(g,w,2,cx0,cy0,T);band(g,w,3,cx0,cy0,T)}
function band(g,w,k,cx0,cy0,T){const Y=LAY[k],im=getBG(w).l[k],top=im.top,off=((cx0*Y.par)%TILE+TILE)%TILE,y=-BGY-Math.max(-60,Math.min(70,cy0*Y.par*.28));
 const y0=Math.max(top,-y),y1=Math.min(BGH,H-y);if(y1>y0)for(let x=-off;x<W;x+=TILE){const a=Math.max(0,-x),b=Math.min(TILE,W-x);if(b>a)g.drawImage(im,a*BGS,y0*BGS,(b-a)*BGS,(y1-y0)*BGS,x+a,y+y0,b-a,y1-y0)}
 if(k<3){const pc=puffC(w);g.globalAlpha=.5-.08*k;for(let i=0;i<4;i++){const x=(((i*430+k*190+T*(.14+.1*k)-cx0*Y.par*1.3)%(W+700))+W+700)%(W+700)-600;if(x<W&&x>-640)g.drawImage(pc,x,H*(Y.b-.27)+Math.sin(T*.006+i+k)*10,640,210)}g.globalAlpha=1}}
function farSky(g,w,cx0,cy0,T){const glow=(x,y,R,c,a)=>glowOn(g,x,y,R,c,a),P=P3[w],key=w+'/'+W;
 if(skyK!==key){skyK=key;skyC=g.createLinearGradient(0,0,0,H);skyC.addColorStop(0,rgb(P.top));skyC.addColorStop(.42,rgb(P.mid));skyC.addColorStop(.8,rgb(P.low))}
 g.fillStyle=skyC;g.fillRect(0,0,W,H);
 const sx=W*P.sx-cx0*.012%W,sy=H*P.sy-cy0*.02;
 glow(sx,sy,w==4||w==6?420:330,P.sun,w==1||w==3||w==8?.5:.62);
 if(P.sr){g.fillStyle=rgb(P.sun);g.beginPath();g.arc(sx,sy,P.sr,0,7);g.fill();
  if(w==9){g.fillStyle=rgb(P.top);g.beginPath();g.arc(sx,sy,P.sr-5,0,7);g.fill()}
  else if(w!=6&&w!=4){g.fillStyle=rgb(mixC(P.sun,P.mid,.35),.35);for(const[a,b,c]of[[-.3,-.2,.24],[.28,.12,.34],[-.12,.42,.18]]){g.beginPath();g.arc(sx+a*P.sr,sy+b*P.sr,c*P.sr,0,7);g.fill()}}}
 if(w==7||w==9){g.save();g.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const y=70+k*34;g.beginPath();for(let x=0;x<=W;x+=24)g.lineTo(x,y+Math.sin(x*.007+T*.006+k*1.4)*30);for(let x=W;x>=0;x-=24)g.lineTo(x,y+110+Math.sin(x*.009+T*.004+k)*40);const q=g.createLinearGradient(0,y-30,0,y+130);const cc=w==7?[90,255,200]:[150,110,255];q.addColorStop(0,rgb(cc,0));q.addColorStop(.35,rgb(cc,.13));q.addColorStop(1,rgb(cc,0));g.fillStyle=q;g.fill()}g.restore()}
 if(w==9||w==7||w==1){g.fillStyle='#fff';for(let k=0;k<46;k++){const a=Math.abs(Math.sin(k*91.7)),b2=Math.abs(Math.sin(k*37.3));g.globalAlpha=(.15+.5*Math.max(0,Math.sin(T*.02+k)))*(w==1?.25:1);g.fillRect(a*W,b2*H*.5,1.6,1.6)}g.globalAlpha=1}
 for(let k=0;k<2;k++){band(g,w,k,cx0,cy0,T);
  if(k==1){ // shafts of light, between the far shapes and the near ones
   g.save();g.globalCompositeOperation='lighter';const n=w==5?7:5,ox=w==5?W*.5:sx,oy=w==5?-160:sy;for(let i=0;i<n;i++){const a=(w==5?(i-3)*.17:.5+i*.44)+Math.sin(T*.003+i*2)*.05,l=720,wd=.05+.03*Math.abs(Math.sin(i*5.1)),al=(.075+.05*Math.sin(T*.009+i*1.9))*(w==1||w==8?.55:1);if(al<=0)continue;const A=w==5?Math.PI/2-a:a;
    const q=g.createLinearGradient(ox,oy,ox+Math.cos(A)*l,oy+Math.sin(A)*l);q.addColorStop(0,rgb(P.sun,0));q.addColorStop(.14,rgb(P.sun,al*.36));q.addColorStop(1,rgb(P.sun,0));g.fillStyle=q;for(let j=0;j<5;j++){const v=wd*(2.3-j*.42);g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+Math.cos(A-v)*l,oy+Math.sin(A-v)*l);g.lineTo(ox+Math.cos(A+v)*l,oy+Math.sin(A+v)*l);g.fill()}}g.restore()}}}
/* close to the camera: shapes hanging in from above and a dark fringe along the bottom edge. Nothing crosses the path. */
const NEARC={};function nearPic(w){if(NEARC[w])return NEARC[w];const c0=document.createElement('canvas');c0.width=1400;c0.height=360;const c=c0.getContext('2d'),r=rn(w*53+11);c.fillStyle=c.strokeStyle=rgb(mixC(P3[w].near,[0,0,0],.7));c.lineCap='round';
 for(let k=0;k<3;k++){const x=180+k*440+r()*160;if(w==0||w==2||w==8){for(let q=0;q<4;q++)branch(c,x+q*34-50,-34,Math.PI+(q-1.5)*.5,62+r()*34,15-q*2,3,r,w==2?.4:0);if(w==2){c.lineWidth=1.6;for(let q=0;q<26;q++){const a=x+(r()-.5)*250;c.beginPath();c.moveTo(a,-5);c.quadraticCurveTo(a+5,50,a+(r()-.5)*14,50+r()*110);c.stroke()}}}
  else if(w==1||w==7){for(let q=0;q<6;q++){const a=x+(q-3)*34+r()*20,h=40+r()*110;c.beginPath();c.moveTo(a-20,-5);c.quadraticCurveTo(a-4,h*.6,a,h);c.quadraticCurveTo(a+4,h*.5,a+20,-5);c.fill()}}
  else if(w==3){c.fillRect(x-160,14,330,16);c.fillRect(x+80,0,14,70);c.fillRect(x-60,0,9,22);c.beginPath();c.arc(x+87,82,20,0,7);c.fill();c.lineWidth=3;for(let q=0;q<7;q++){c.beginPath();c.ellipse(x-56,34+q*14,4,8,0,0,7);c.stroke()}}
  else if(w==4||w==9){c.beginPath();c.moveTo(x-150,-5);c.lineTo(x-150,26);c.arc(x-60,30,70,Math.PI,0,true);c.lineTo(x+60,24);c.arc(x+120,28,46,Math.PI,0,true);c.lineTo(x+190,-5);c.fill()}
  else if(w==5){c.lineWidth=5;for(let q=0;q<8;q++){const a=x+(q-4)*22;c.beginPath();c.moveTo(a,-5);c.quadraticCurveTo(a+22,50,a-4+r()*20,60+r()*130);c.stroke()}}
  else{c.beginPath();c.moveTo(x-130,-5);for(let q=0;q<9;q++)c.lineTo(x-120+q*30,12+r()*40);c.lineTo(x+160,-5);c.fill()}}
 c.globalCompositeOperation='destination-in';const m=c.createLinearGradient(0,0,0,360);m.addColorStop(0,'#000');m.addColorStop(.42,'#000');m.addColorStop(.66,'rgba(0,0,0,.0)');m.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=m;c.fillRect(0,0,1400,360);return NEARC[w]=c0}
function nearLayer(w,cx0,T){const o=((cx0*1.35)%1400+1400)%1400;for(let x=-o;x<W;x+=1400)g.drawImage(nearPic(w),x,Math.sin(T*.01)*3-10);const q=g.createLinearGradient(0,H-70,0,H);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=q;g.fillRect(0,H-70,W,70)}
