/* ================= PART 4D: DETAIL PASS FOR EVERY HOLLOWBROOK FLOOR =================
   Produced by Jack Orville Rose Jr. Moldings, wainscot, beams, sconces, art, rugs, plants, lamps, benches, carts. */
const DET={n:0,per:{}};
const DART=[0,1,2,3,4,5].map(k=>canvasTex(128,96,(g,w,h)=>{const R=rng(k*31+5),pal=[['#e8dcc0','#c9a24a','#2f5b45','#8a3a2a'],['#1d2a44','#e0b13d','#c0504a','#e8e0cc'],['#2a2a2a','#d9d9d9','#8a8a8a','#f0c040'],['#7aa0a8','#e8dcc0','#2f4a58','#c97a4a'],['#3a2a1a','#c9a24a','#8a5a2a','#e8dcc0'],['#2f5b45','#e8dcc0','#1d3a2e','#d9b45f']][k];g.fillStyle=pal[0];g.fillRect(0,0,w,h);for(let i=0;i<9;i++){g.fillStyle=pal[1+Math.floor(R()*3)];g.globalAlpha=.55+R()*.4;g.fillRect(R()*w*.8,R()*h*.8,14+R()*58,10+R()*40)}g.globalAlpha=1;g.strokeStyle=pal[3];g.lineWidth=3;g.strokeRect(10,10,w-20,h-20)}));
const RUGT=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#6a2a28';g.fillRect(0,0,w,h);g.strokeStyle='#c9a24a';g.lineWidth=4;g.strokeRect(8,8,w-16,h-16);g.strokeRect(20,20,w-40,h-40);g.fillStyle='#8a3a30';for(let a=0;a<4;a++)for(let b=0;b<4;b++)if((a+b)%2===0)g.fillRect(32+a*16,32+b*16,16,16)});
const RUGT2=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#1d3a52';g.fillRect(0,0,w,h);g.strokeStyle='#d9b45f';g.lineWidth=4;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#2f5a7a';g.fillRect(24,24,w-48,h-48);g.fillStyle='#d9b45f';g.fillRect(w/2-10,h/2-10,20,20)});
function detailFloor(f){const id=f.id,R=rng(id*97+13),H=spHeight(f),tr=(f.o&&f.o.trim)||0x2a1e15,wl=(f.o&&f.o.wall)||0x4a423a,dark=(id===4||id===5),before=DET.n;
 const B=(m,x,y,z,sx,sy,sz,ry)=>{f.box(m,x,y,z,sx,sy,sz,ry||0);DET.n++},PL=(w,h,mat,x,y,z,ry,rx)=>{f.plane(w,h,mat,x,y,z,ry||0,rx||0);DET.n++};
 const placed=[],TW=TWF[id],twB=(x,z,r)=>Math.abs(x-TW.x)<4.2+r&&Math.abs(z-TW.z)<4.2+r,elB=(x,z,r)=>x>20.5-r&&z>11.0-r;
 const free=(x,z,w,d,sep)=>{if(Math.abs(x)>28||Math.abs(z)>20.5)return false;if(twB(x,z,Math.max(w,d)/2)||elB(x,z,Math.max(w,d)/2))return false;for(let a=-w/2-sep;a<=w/2+sep;a+=.6)for(let b=-d/2-sep;b<=d/2+sep;b+=.6)if(blocked(x+a,z+b,id))return false;return !placed.some(p=>Math.abs(p[0]-x)<(p[2]+w)/2+.6&&Math.abs(p[1]-z)<(p[3]+d)/2+.6)};
 const spot=(w,d,sep=.9)=>{for(let t=0;t<220;t++){const x=(R()-.5)*54,z=(R()-.5)*38;if(free(x,z,w,d,sep)){placed.push([x,z,w,d]);return[x,z]}}return null};
 /* ----- perimeter: moldings, wainscot, baseboards, inlay ----- */
 const walls=[[0,-21.98,0,60],[0,21.98,Math.PI,60],[-29.98,0,Math.PI/2,44],[29.98,0,-Math.PI/2,44]];
 walls.forEach(([x,z,ry,L])=>{const horiz=ry===0||ry===Math.PI,ix=horiz?0:(ry>0?1:-1),iz=horiz?(ry===0?1:-1):0,sx=horiz?L:.1,sz=horiz?.1:L;
  B(tr,x+ix*.06,H-.1,z+iz*.06,horiz?L:.14,.2,horiz?.14:L);B(tr,x+ix*.12,H-.24,z+iz*.12,horiz?L:.1,.08,horiz?.1:L);
  B('woodD',x+ix*.04,.5,z+iz*.04,horiz?L:.06,1.0,horiz?.06:L);B('brass',x+ix*.08,1.02,z+iz*.08,horiz?L:.05,.05,horiz?.05:L);B('woodL',x+ix*.06,.09,z+iz*.06,horiz?L:.08,.18,horiz?.08:L);
  for(let t=-L/2+3;t<L/2-2;t+=3)B('woodL',x+ix*.07,.52,z+iz*.07,horiz?1.6:.03,.7,horiz?.03:1.6,0)});
 for(let k=0;k<2;k++){B(0xc9a24a,0,.012,-21.2+k*.0,57.6,.012,.1);B(0xc9a24a,0,.012,21.2,57.6,.012,.1);B(0xc9a24a,-29.2,.012,0,.1,.012,41.6);B(0xc9a24a,29.2,.012,0,.1,.012,41.6)}
 /* ----- ceiling beams and grilles ----- */
 if(!dark&&H<12){for(let x=-24;x<=24;x+=8){B(tr,x,H-.22,0,.34,.3,43.6)}for(let z=-15;z<=15;z+=10)B(tr,0,H-.16,z,59.6,.22,.26);for(let x=-20;x<=20;x+=10)for(let z=-12;z<=12;z+=12){PL(.8,.8,basic({map:elGrille}),x+4,H-.02,z+6,0,Math.PI/2)}}
 /* ----- wall pieces: sconces, art, radiators, notice, extinguishers ----- */
 const wallOk=(w,t,len)=>{const [x,z,ry]=w,horiz=ry===0||ry===Math.PI,ix=horiz?0:(ry>0?1:-1),iz=horiz?(ry===0?1:-1):0,px=horiz?t:x,pz=horiz?z:t;if(twB(px,pz,1)||elB(px+ix*1.3,pz+iz*1.3,1.3))return null;for(const d of [.5,1.0,1.6,2.2])for(const s of [-len/2,0,len/2]){const qx=px+ix*d+(horiz?s:0),qz=pz+iz*d+(horiz?0:s);if(blocked(qx,qz,id))return null}return [px,pz,ix,iz]};
 let ai=0;walls.forEach((w,wi)=>{const [x,z,ry,L]=w;for(let t=-L/2+2.5;t<L/2-2;t+=4.4){const p=wallOk(w,t,1.8);if(!p)continue;const [px,pz,ix,iz]=p,k=Math.floor(R()*3);
   if(k<2){const m=basic({map:DART[(ai++)%6]});PL(1.5,1.1,m,px+ix*.1,2.05,pz+iz*.1,ry);B('trim',px+ix*.06,2.05,pz+iz*.06,1.7,1.3,.05,ry-0);B('brass',px+ix*.075,2.05,pz+iz*.075,1.62,1.22,.03,ry)}
   else{B(0x8a6a3a,px+ix*.1,1.9,pz+iz*.1,1.5,1.0,.05,ry);[[-.5,.2],[.1,-.1],[.5,.25]].forEach(([a,b],q)=>{const nx=px+ix*.14+(iz?a:0),nz=pz+iz*.14+(ix?a:0);B([0xf4ecd8,0xcfe6d8,0xf3d9a0][q],nx,1.9+b,nz,.34,.4,.02,ry)})}
  }});
 walls.forEach((w,wi)=>{const [x,z,ry,L]=w;for(let t=-L/2+5;t<L/2-3;t+=7.5){const p=wallOk(w,t,1.0);if(!p)continue;const [px,pz,ix,iz]=p;B('dark',px+ix*.1,2.6,pz+iz*.1,.24,.36,.14,ry);PL(.2,.28,basic({color:0xffe4a8}),px+ix*.18,2.6,pz+iz*.18,ry);B('brass',px+ix*.06,2.82,pz+iz*.06,.3,.05,.12,ry);B('brass',px+ix*.06,2.38,pz+iz*.06,.3,.05,.12,ry)}});
 walls.forEach((w,wi)=>{const [x,z,ry,L]=w;let c=0;for(let t=-L/2+7;t<L/2-4&&c<2;t+=11){const p=wallOk(w,t,1.4);if(!p)continue;c++;const [px,pz,ix,iz]=p;B(0x3a3a40,px+ix*.12,.45,pz+iz*.12,1.2,.7,.14,ry);for(let q=0;q<9;q++){const o=-.52+q*.13;B(0x55555c,px+ix*.2+(iz?o:0),.45,pz+iz*.2+(ix?o:0),iz?.06:.04,.62,ix?.06:.04,ry)}}});
 walls.forEach((w,wi)=>{const [x,z,ry,L]=w,p=wallOk(w,-L/2+9+wi*3,.7);if(!p)return;const [px,pz,ix,iz]=p;B(0xb02020,px+ix*.1,1.3,pz+iz*.1,.32,.6,.14,ry);PL(.22,.14,basic({map:elTxt('FIRE',96,64,'#d03030','#fff',26)}),px+ix*.18,1.5,pz+iz*.18,ry)});
 /* ----- free-standing: rugs, plants, lamps, benches, carts ----- */
 for(let k=0;k<4;k++){const s=spot(5.2,3.4,.2);if(!s)break;PL(5,3.2,basic({map:k%2?RUGT2:RUGT}),s[0],.014,s[1],0,-Math.PI/2);B(0xc9a24a,s[0],.016,s[1]-1.62,5,.008,.05);B(0xc9a24a,s[0],.016,s[1]+1.62,5,.008,.05)}
 for(let k=0;k<7;k++){const s=spot(.9,.9,.7);if(!s)break;const [x,z]=s;B('pot',x,.3,z,.6,.6,.6);B('brass',x,.62,z,.66,.05,.66);B('leaf',x,1.0,z,.5,.7,.5);B('leaf',x+.08,1.5,z-.04,.34,.5,.34);B('leaf',x-.1,1.85,z+.05,.2,.34,.2);f.colBox(x,z,.65,.65)}
 for(let k=0;k<5;k++){const s=spot(.6,.6,.7);if(!s)break;const [x,z]=s;B('dark',x,.04,z,.4,.08,.4);B('brass',x,.9,z,.05,1.7,.05);B('brass',x,1.78,z,.18,.05,.18);B(0xf0e2b8,x,1.98,z,.44,.34,.44);PL(.36,.28,basic({color:0xffeab0}),x,1.98,z+.23,0);if(k<2)f.light(x,1.9,z,0xffd9a0,.28,6);f.colBox(x,z,.45,.45)}
 for(let k=0;k<4;k++){const s=spot(1.9,.7,.8);if(!s)break;const [x,z]=s;B('woodD',x,.42,z,1.8,.08,.5);B('woodL',x,.7,z-.22,1.8,.5,.06);[-.8,.8].forEach(o=>B('dark',x+o,.2,z,.08,.4,.46));f.colBox(x,z,1.9,.6)}
 for(let k=0;k<4;k++){const s=spot(1.2,.7,.8);if(!s)break;const [x,z]=s;B('woodD',x,.5,z,1.1,.05,.55);B('woodD',x,.95,z,1.1,.05,.55);B('woodD',x,.25,z-.26,1.1,.5,.03);B('woodD',x-.55,.5,z,.04,1.0,.55);B('woodD',x+.55,.5,z,.04,1.0,.55);for(let b=0;b<9;b++){B(pick(R,[0x8a3a2a,0x2f5b45,0x24364f,0xc9a24a,0x6b4428]),x-.46+b*.115,.62+(b%3)*.02,z,.09,.22+(b%3)*.04,.3)}for(let b=0;b<8;b++)B(pick(R,[0x8a3a2a,0x2f5b45,0x24364f,0xc9a24a]),x-.42+b*.12,1.07,z,.09,.24,.3);[-.5,.5].forEach(o=>B('dark',x+o,.06,z+.25,.07,.12,.07));f.colBox(x,z,1.2,.7)}
 DET.per[id]=DET.n-before;f.flush()}
towerFlors.forEach(i=>detailFloor(FLR[i]));
