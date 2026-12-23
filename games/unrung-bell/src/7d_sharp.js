// ---------- the fine detail: every hand-placed dot becomes a small rounded brush mark, and the big things get real texture ----------
const fineW={},EYE=(255<<24|0x2c<<16|0x1b<<8|0x2c)>>>0;
// each new dot takes the colour that holds most of the ground around it, so stairs turn into curves
function fine(c,L){if(Z===1)return c;const w=c.width,h=c.height,s=new Uint32Array(c.getContext('2d').getImageData(0,0,w,h).data.buffer),n=Z,o=mk(w*n,h*n),g=o.getContext('2d'),im=g.createImageData(w*n,h*n),d=new Uint32Array(im.data.buffer),V=new Float32Array(9),K=new Uint32Array(9);
  const Q=fineW[n]=fineW[n]||(()=>{const t=[];for(let b=0;b<n;b++)for(let a=0;a<n;a++)for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)t.push(Math.exp(-((i+.5-(a+.5)/n)**2+(j+.5-(b+.5)/n)**2)/.6));return t})();
  const dark=c=>(c&255)+(c>>8&255)+(c>>16&255)<150&&c>>>24>200;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let same=1;const m=s[y*w+x];for(let j=-1;j<2&&same;j++)for(let i=-1;i<2;i++){const a=x+i,b=y+j,v=a<0||b<0||a>=w||b>=h?0:s[b*w+a];if(v!==m){same=0;break}}
    for(let b=0;b<n;b++)for(let a=0;a<n;a++){let q=m;if(!same){let k=0,t=(b*n+a)*9;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++,t++){const X=x+i,Y=y+j,v=X<0||Y<0||X>=w||Y>=h?0:s[Y*w+X],e=Q[t]*(v===EYE?1.7:dark(v)?1.1:1);let f=0;while(f<k&&K[f]!==v)f++;if(f===k){K[k]=v;V[k++]=0}V[f]+=e}let z=-1;for(let f=0;f<k;f++)if(V[f]>z){z=V[f];q=K[f]}}d[(y*n+b)*w*n+x*n+a]=q}}
  if(n>3)soften(d,w*n,h*n,n*.56,dark);
  // thin the outer line
  for(let k=0;k<round(n/3);k++)if(n>2){const W2=w*n,H2=h*n,r=d.slice();for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const i=y*W2+x;if(r[i]&&dark(r[i])&&(x&&!r[i-1]||x<W2-1&&!r[i+1]||y&&!r[i-W2]||y<H2-1&&!r[i+W2]))d[i]=0}}
  if(L)dress(d,w*n,h*n,L);g.putImageData(im,0,0);o.d=n;return o}
// every edge dot goes with the majority of a small round patch, which turns the last steps into curves
function soften(d,w,h,r,dark){const s=d.slice(),R0=Math.ceil(r),off=[];for(let j=-R0;j<=R0;j++)for(let i=-R0;i<=R0;i++)if(i*i+j*j<=r*r)off.push([i,j]);const K=new Uint32Array(40),V=new Float32Array(40);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const m=s[y*w+x];if((x<2||s[y*w+x-2]===m)&&(x>w-3||s[y*w+x+2]===m)&&(y<2||s[(y-2)*w+x]===m)&&(y>h-3||s[(y+2)*w+x]===m))continue;let k=0;for(const[i,j]of off){const a=x+i,b=y+j,v=a<0||b<0||a>=w||b>=h?0:s[b*w+a];let f=0;while(f<k&&K[f]!==v)f++;if(f===k){if(k>38)continue;K[k]=v;V[k++]=0}V[f]+=v===EYE?1.9:dark(v)?1.1:1}let z=-1,q=m;for(let f=0;f<k;f++)if(V[f]>z){z=V[f];q=K[f]}d[y*w+x]=q}}
// people: strands in the hair, folds and shade in the cloth, a glint in the eye
function dress(d,w,h,L){const n=Z,u=z=>{const v=hx(z);return(255<<24|v[2]<<16|v[1]<<8|v[0])>>>0},H=u(L.hair),Hd=u(dk(L.hair,.28)),Hl=u(lt(L.hair,.2)),E=u('#2c1b2c'),Wt=u('#fffaec'),sk=u(L.skin),sd=u(dk(L.skin,.13)),cl=new Map(),r=d.slice(),gl=Math.ceil(n/3);
  for(const z of[L.coat,lt(L.coat,.12),L.trim,L.legs||'#43293a','#6b4030','#8a5a38','#b98a4e'])if(z)cl.set(u(z),[u(dk(z,.17)),u(lt(z,.14))]);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,c=r[i],X=x/n,Y=y/n;
    if(c===E){if(r[i-gl]!==E&&r[i-gl*2*w]!==E)d[i]=Wt}
    else if(c===H){const v=vn(X*1.5+(X-11)*(Y-14)*.04,Y*.22,5);d[i]=v>.66?Hd:v<.27?Hl:c}
    else if(c===sk){if(r[i-gl*w]!==sk&&r[i-gl*w]!==E&&Y<26)d[i]=sd}
    else if(cl.has(c)){const k=cl.get(c),v=vn(X*1.1,Y*.3,9)+(X-11)*.055;d[i]=v>.78?k[0]:v<.2?k[1]:c}}}
// ----- trees and bushes: real leaves, laid on one at a time, lit from the upper left -----
const leafyF=(()=>{const mem={};const f=(kind,ci,sd)=>{const key=kind+ci+','+sd;if(mem[key])return mem[key];const L=LEAFP[ci],q=seeded(sd*31+7),big=kind==='tree',w=big?32:18,h=big?38:16,n=Z,W2=w*n,H2=h*n,c=mk(W2,H2),g=c.getContext('2d');c.d=n;
  const B=big?[[16,9,8],[8,14,7],[24,14,7],[16,15,8],[6,20,5.5],[26,20,5.5],[12,22,6.5],[20,22,6.5]]:[[9,5.5,5],[4.5,9.5,4],[13.5,9.5,4],[9,10,5]];
  B.forEach(b=>{b[0]+=(q()-.5)*1.6;b[1]+=(q()-.5)*1.6});
  const M=new Int8Array(W2*H2).fill(-1);for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const a=(x+.5)/n,b=(y+.5)/n,o=(vn(a*1.1,b*1.1,sd)-.5)*2.2+(vn(a*2.4,b*2.4,sd+4)-.5)*.9;for(let i=0;i<B.length;i++)if(hypot(a-B[i][0],(b-B[i][1])*1.06)<B[i][2]+o-.2)M[y*W2+x]=i}
  const at=(a,b)=>{const x=floor(a*n),y=floor(b*n);return x<0||y<0||x>=W2||y>=H2?-1:M[y*W2+x]};
  const tone=(a,b,i)=>{const o=B[i];let t=2.1-((a-o[0])/o[2]*.8+(b-o[1])/o[2]*1.25)*1.35;if(big&&b>22)t-=.7;return t};
  // crown
  const cr=mk(W2,H2),k=cr.getContext('2d'),im=k.createImageData(W2,H2),d=new Uint32Array(im.data.buffer),C5=L.map(z=>{const v=hx(z);return(255<<24|v[2]<<16|v[1]<<8|v[0])>>>0});
  for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const i=M[y*W2+x];if(i<0)continue;const a=(x+.5)/n,b=(y+.5)/n;let t=tone(a,b,i)-.55+(vn(a*.9,b*.9,sd+9)-.5)*1.3;const u=at(a,b+1.1);if(u>i)t=min(t,.3);d[y*W2+x]=C5[clamp(round(t),0,4)]}
  k.putImageData(im,0,0);k.scale(n,n);k.globalCompositeOperation='source-atop';
  const lv=[];for(let i=0;i<(big?620:190);i++){const a=q()*w,b=q()*h,m=at(a,b);if(m<0)continue;if(at(a,b+1)>m)continue;lv.push([a,b,tone(a,b,m)+(q()-.45)*1.5,q()])}
  for(const[a,b,t,r]of lv){k.beginPath();k.ellipse(a,b,.95+r*.35,.5,(r-.5)*2.6+.4,0,TAU);fillc(k,L[clamp(round(t),0,4)])}
  // trunk
  g.save();g.scale(n,n);if(big){const P=(x,y,a,b,z)=>{g.fillStyle=z;g.fillRect(x,y,a,b)};g.beginPath();g.moveTo(13,24);g.quadraticCurveTo(13.4,33,10.6,36.4);g.quadraticCurveTo(13.5,35.4,14.6,37);g.quadraticCurveTo(16,35.6,17.6,37);g.quadraticCurveTo(18.6,35.4,21.2,36.3);g.quadraticCurveTo(18.4,33,19,24);g.closePath();fillc(g,'#8a5a38');g.lineWidth=.7;g.strokeStyle='#33241f';g.lineJoin='round';g.stroke();P(17.2,24,1.3,11,'#6b4030');P(13.9,25,.9,10,'#ab7646');for(let i=0;i<7;i++)P(14.6+q()*3.2,25+q()*8,.35,1.2+q()*2,'#4a2b26')}
  else{g.beginPath();g.ellipse(9,14.4,6,1,0,0,TAU);fillc(g,'#33241f')}g.restore();
  // ink round the crown
  const r=n*.62,rr=Math.ceil(r),ik=g.getImageData(0,0,W2,H2),e=new Uint32Array(ik.data.buffer),INKC=(255<<24|0x2b<<16|0x1b<<8|0x2b)>>>0;for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){if(M[y*W2+x]>=0)continue;let hit=0;for(let j=-rr;j<=rr&&!hit;j++)for(let i=-rr;i<=rr;i++)if(i*i+j*j<=r*r&&x+i>=0&&y+j>=0&&x+i<W2&&y+j<H2&&M[(y+j)*W2+x+i]>=0){hit=1;break}if(hit)e[y*W2+x]=INKC}g.putImageData(ik,0,0);g.drawImage(cr,0,0);
  if(!big&&ci!==3){g.save();g.scale(n,n);for(let i=0;i<4;i++){const x=4+q()*10,y=5+q()*6;g.beginPath();g.arc(x,y,.75,0,TAU);fillc(g,'#e4bd80');g.beginPath();g.arc(x-.2,y-.2,.4,0,TAU);fillc(g,'#fbf0d0')}g.restore()}
  return mem[key]=c};f.mem=mem;return f})();
const leafy=(k,c,s)=>(Z===1?leafyP:leafyF)(k,c,s);
// ----- ground outside: soft-edged patches and paths, single blades of grass, petals, pebbles -----
const grounds=new Map();
function groundFine(G0,b){const key=R.key+Z,old=grounds.get(key),paste=c=>{G0.save();G0.setTransform(1,0,0,1,0,0);G0.drawImage(c,0,0);G0.restore()};if(old)return paste(old);const q=seeded(hash(R.key)+7),cv=mk(320*Z,176*Z),g=cv.getContext('2d');if(grounds.size>2)grounds.delete(grounds.keys().next().value);grounds.set(key,cv);const c=GP[b].map(hx).map(v=>(255<<24|v[2]<<16|v[1]<<8|v[0])>>>0),w=320,h=176,n=Z,W2=w*n,H2=h*n,sd=hash(R.key)%997,gw=w+2,gh=h+2;
  const pts=[],op=k=>R.def.doors[k]&&R.def.doors[k].ty.length!==1,M=[160+(q()-.5)*20,96],ends=[];if(op('n'))ends.push([160,-4]);if(op('s'))ends.push([160,180]);if(op('w'))ends.push([-4,88]);if(op('e'))ends.push([324,88]);
  for(const e of ends)for(let t=0;t<=1;t+=.02){const mx=(e[0]+M[0])/2+(e[0]===160?7:0),my=(e[1]+M[1])/2+(e[1]===88?6:0);pts.push([(1-t)**2*e[0]+2*t*(1-t)*mx+t*t*M[0],(1-t)**2*e[1]+2*t*(1-t)*my+t*t*M[1]])}
  for(let y=0;y<RH;y++)for(let x=0;x<RW;x++)if(R.g[y][x]===':')pts.push([x*16+8,y*16+4],[x*16+8,y*16+12]);
  const D=new Float32Array(gw*gh).fill(99),N=new Float32Array(gw*gh),E=new Float32Array(gw*gh),S=new Float32Array(gw*gh);
  for(const p of pts)for(let y=max(0,floor(p[1]-14));y<min(gh,p[1]+14);y++)for(let x=max(0,floor(p[0]-14));x<min(gw,p[0]+14);x++){const v=hypot(x-p[0],y-p[1]),i=y*gw+x;if(v<D[i])D[i]=v}
  for(let y=0,i=0;y<gh;y++)for(let x=0;x<gw;x++,i++){N[i]=vn(x/26,y/20,sd)*.65+vn(x/9,y/8,sd+3)*.35;E[i]=D[i]-8.6-(vn(x/5,y/5,sd+7)-.5)*4.4;S[i]=vn(x/7,y/6,sd+11)}
  const im=g.createImageData(W2,H2),d=new Uint32Array(im.data.buffer);
  for(let y=0;y<H2;y++){const Y=y/n,j=Y|0,v=Y-j;for(let x=0;x<W2;x++){const X=x/n,i=X|0,u=X-i,p=j*gw+i,m=p+gw,a0=(1-u)*(1-v),a1=u*(1-v),a2=(1-u)*v,a3=u*v,ba=BAY[(y&3)*4+(x&3)],e=E[p]*a0+E[p+1]*a1+E[m]*a2+E[m+1]*a3;let k;
    if(e<0){const s=S[p]*a0+S[p+1]*a1+S[m]*a2+S[m+1]*a3+ba*.1;k=e>-.75?4:s>.72?5:s<.2&&b!=='sand'?4:3;if(k===4&&e<=-.75&&(x+y)%3)k=3}
    else{const t=N[p]*a0+N[p+1]*a1+N[m]*a2+N[m+1]*a3+ba*.045;k=t>.62?2:t<.37?1:0}d[y*W2+x]=c[k]}}
  g.save();g.setTransform(1,0,0,1,0,0);g.putImageData(im,0,0);g.scale(n,n);g.lineCap='round';
  const free=(x,y)=>x>1&&y>1&&x<w-3&&y<h-3&&E[floor(y)*gw+floor(x)]>1.6&&cls(tile(floor(x/16),floor(y/16)))==='floor';
  const dA={rock:'#9a7d68',sand:'#dfb872',ochre:'#c99a58',marsh:'#6f7350',wood:'#48673a'}[b]||'#6f9342',lA={wood:'#8fb04e',rock:'#d8c0a8'}[b]||'#afc864',mA=GP[b][2];
  const st=(o,lw,x0,y0,cx,cy,x1,y1)=>{g.strokeStyle=o;g.lineWidth=lw;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(cx,cy,x1,y1);g.stroke()},bl=(x,y,a,e,o,r=0)=>{g.beginPath();g.ellipse(x,y,a,e,r,0,TAU);fillc(g,o)};
  for(let i=0;i<330;i++){const x=q()*w,y=q()*h;if(!free(x,y))continue;const u=q();
    if(b==='sand'||b==='ochre'){if(i%2)continue;const l=5+q()*9;st(dA,.45,x,y,x+l*.5,y-1.2,x+l,y+.4);if(u<.4)st(mA,.4,x+1,y+1,x+l*.5,y,x+l-1,y+1.3);if(u>.9){bl(x,y+3,1.1,.75,'#ab7646');bl(x-.2,y+2.8,.7,.4,'#e4bd80')}continue}
    if(b==='rock'){if(i%2)continue;bl(x,y,1+u,.6+u*.5,dA);bl(x-.25,y-.25,.7+u*.8,.4+u*.35,lA);if(u<.2)st('#9a7d68',.35,x+3,y,x+5,y+2,x+8,y+1);continue}
    const m=3+floor(q()*3);for(let a=0;a<m;a++){const X=x+(a-m/2)*.95+(q()-.5)*.5,t=(a-m/2)*.7+(q()-.5)*.8,H1=1.9+q()*1.9;st(a%2?dA:lA,.5,X,y+1,X,y-H1*.5,X+t,y+1-H1)}
    if(u<.1){const f=['#e2573f','#fbf0d0','#ffe08a','#c98bd8','#94bfe8'][floor(q()*5)];for(let m=0;m<2+q()*3;m++){const X=x+q()*12-4,Y=y+q()*8-3;if(!free(X,Y))continue;st(dA,.45,X,Y+2,X,Y+1,X,Y);for(let a=0;a<5;a++)bl(X+cos(a*TAU/5-1.57)*.95,Y+sin(a*TAU/5-1.57)*.85,.68,.62,f);bl(X,Y,.5,.5,'#d69a32')}}
    else if(u<.22&&b!=='marsh'){const f=LEAFP[[0,1,2,4][floor(q()*4)]],r=q()*3;bl(x,y+3.3,1.35,.75,f[1],r);bl(x,y+3,1.25,.65,f[3],r);st(f[1],.25,x-cos(r)*1.1,y+3-sin(r)*1.1,x,y+3,x+cos(r)*1.1,y+3+sin(r)*1.1)}}
  for(let i=0;i<75;i++){const p=pts[floor(q()*pts.length)];if(!p)break;const x=p[0]+q()*14-7,y=p[1]+q()*14-7,r=.45+q()*.65;bl(x,y+.3,r*1.25,r*.85,GP[b][4]);bl(x-.1,y,r,r*.6,GP[b][5])}
  g.restore();paste(cv)}
// ----- fine marks on stone, wood and cloth inside -----
function grain(g,p,a,D1,D2,L1){for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const X=x*T,Y=y*T,s=x*91+y*173,r=i=>hsh(s,i,77);
  if(p==='plank'){for(let i=0;i<3;i++){const yy=i*5;for(let k=0;k<2;k++){const u=r(i*5+k)*9,l=4+r(i*5+k+20)*7;px(g,X,Y,u,yy+1.6+k*1.3+r(i+k+40)*.6,min(l,16-u),.34,k?D2:L1)}if(r(i+60)<.12){px(g,X,Y,5+r(i)*6,yy+2,1.7,1.2,D1);px(g,X,Y,5.4+r(i)*6,yy+2.3,.9,.6,a)}}}
  else if(p==='cloth'){for(let i=0;i<16;i++)px(g,X,Y,r(i)*15,r(i+20)*15,.34,1,i%2?D2:L1)}
  else if(p==='sand'){for(let i=0;i<4;i++)px(g,X,Y,r(i)*11,r(i+9)*15,3+r(i+5)*2,.34,i%2?D2:L1)}
  else{for(let i=0;i<9;i++)px(g,X,Y,1+r(i)*14,1+r(i+20)*14,.4+r(i+7)*.5,.34+(i%3?0:.3),i%3?D2:L1);if(r(50)<.17){let u=3+r(51)*8,v=3+r(52)*5;for(let i=0;i<7;i++){px(g,X,Y,u,v,.8,.4,D1);u+=.3+r(53+i)*.7;v+=(r(60+i)-.2)*1.2}}}}}
function wallGrain(g,X,Y,x,y,f,p){const s=x*37+y*211,D=dk(f,.2),L=lt(f,.18);for(let i=0;i<9;i++){const u=1+hsh(s,i,5)*13,v=5+hsh(s,i,6)*9;if(p==='plank'||p==='cloth')px(g,X,Y,u,v,.34,1.5+hsh(s,i,7)*2,i%2?D:L);else px(g,X,Y,u,v,.5+hsh(s,i,7)*.8,.34,i%2?D:L)}}
// ----- cottage roof and trimmings -----
function shingles(P,R0,I,v){const E=1/Z;for(let y=6;y<35;y+=E){const k=(y-6)/28,x0=lerp(9,0,k),x1=min(54,lerp(45,54,k)),r=floor((y-6)/4.15),ry=(y-6)-r*4.15;for(let x=x0;x<x1;x+=E){const s=(x+(r%2)*2.6+60)/5.2,c=floor(s),u=(s-c)*2-1,edge=4.15-1.5*u*u*u*u-.25*u*u,t=hsh(c,r,v+3);let q;
    if(x<x0+.75||x>x1-.9||ry>edge-.55||abs(u)>.93)q=I;else if(ry<.7)q=R0[0];else if(ry>edge-1.15)q=R0[t>.6?3:2];else q=R0[t<.22?1:t>.8?2:(hsh(x*2.4,r,v)<.24?1:2)];P(x,y,E*1.05,E*1.05,q===I?(ry>edge-.55||abs(u)>.93)&&x>x0+.75&&x<x1-.9?dk(R0[0],.35):I:q)}}}
function houseBits(g,P,v,wl){const W3=dk(wl,.12);
  for(let i=0;i<34;i++){const x=8+hsh(i,v,31)*37,y=43+hsh(i,v,32)*7;if(x>19&&x<35||x>7&&x<18||x>37&&x<48)continue;P(x,y,.9,.34,W3)}
  for(const x of[6,16,36,46])for(let i=0;i<4;i++)P(x+.6+hsh(i,x,4)*.8,36+i*4.4,.34,2.6,'#4a2b26');
  for(const x of[9,39]){P(x+.5,43.6,.5,1.7,'#fffaec');P(x+1.2,43.6,.35,1,'#fffaec');P(x+3.9,46.8,.4,1.4,'#fff2c0')}
  for(let i=0;i<4;i++)P(23.2+i*2.3,40+hsh(i,v,8)*6,.34,5,'#6b4030');P(22.5,42,9,.6,'#4a2b26');P(22.5,51,9,.6,'#4a2b26');
  if(v%2===0)for(let i=0;i<70;i++){const x=44+hsh(i,v,1)*6.4,y=21+hsh(i,v,2)*32;g.beginPath();g.ellipse(x,y,1,.7,hsh(i,v,3)*3,0,TAU);fillc(g,['#3f5a34','#56763a','#6f9342','#8fb04e'][i%4])}}
