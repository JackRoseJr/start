// ---------- the looks: every art style this game has had, switchable while you play ----------
const ART_HAND={el,box,line,rr,person,tree,rock,tall,groundOver,groundDun,house,facade,heart,forkArt,put,S_,blockP,D:{...DRAW},F:{...FD}};
// big = painted small and shown in big dots; straight = no wobble; plain = original colours, unlimited
function setLook(i,quiet){look=(i%LOOKS.length+LOOKS.length)%LOOKS.length;const a=LOOKS[look].art(),s={...ART_HAND,...a};({el,box,line,rr,person,tree,rock,tall,groundOver,groundDun,house,facade,heart,forkArt,put,S_,blockP}=s);Object.assign(DRAW,ART_HAND.D,a.D);Object.assign(FD,ART_HAND.F,a.F);Z=0;fit();if(quiet)return;lookAt=performance.now();G.opt.look=look;try{localStorage.setItem('unrung-bell-opt',JSON.stringify(G.opt))}catch(e){}Snd.fx('ui')}
const nextLook=d=>setLook(look+(d||1));
// ----- the big-dot versions of the leaves, ground and cottages -----
const leafyP=(()=>{const mem={};const f=(kind,ci,sd)=>{const k=kind+ci+','+sd;if(mem[k])return mem[k];const L=LEAFP[ci],q=seeded(sd*31+7),big=kind==='tree';const w=big?32:18,h=big?38:16,c=mk(w,h),g=c.getContext('2d'),P2=(x,y,col)=>{g.fillStyle=col;g.fillRect(x,y,1,1)};
  const B=big?[[16,9,8],[8,14,7],[24,14,7],[16,15,8],[6,20,5.5],[26,20,5.5],[12,22,6.5],[20,22,6.5]]:[[9,5.5,5],[4.5,9.5,4],[13.5,9.5,4],[9,10,5]];
  B.forEach(b=>{b[0]+=(q()-.5)*1.6;b[1]+=(q()-.5)*1.6});
  if(big){for(let y=25;y<36;y++)for(let x=12;x<20;x++){const e=y>33?1:0;if(x>=13-e&&x<=18+e)P2(x,y,x===13-e||x===18+e?'#33241f':x<15?'#ab7646':x<17?'#8a5a38':'#6b4030')}for(const x of[11,12,14,17,19,20])P2(x,36,'#33241f')}
  const top=(x,y)=>{let r=-1;for(let i=0;i<B.length;i++){const b=B[i],wob=.9*(hsh(x>>1,y>>1,sd)-.5);if(hypot(x+.5-b[0],(y+.5-b[1])*1.06)<b[2]+wob)r=i}return r};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=top(x,y);if(i<0){if(top(x-1,y)>=0||top(x+1,y)>=0||top(x,y-1)>=0||top(x,y+1)>=0)P2(x,y,'#2b1b2b');continue}
    const b=B[i],nx=(x+.5-b[0])/b[2],ny=(y+.5-b[1])/b[2];let t=2.1-(nx*.8+ny*1.25)*1.35;const d=hsh((x+((y>>1)&1))>>1,y>>1,sd+9);t+=(d-.5)*1.7;const n=top(x,y+1),r=top(x+1,y);if(n>=0&&n!==i&&n>i)t=min(t,.4);if(big&&y>22)t-=.7;P2(x,y,L[clamp(round(t),0,4)])}
  if(kind==='bush'&&ci!==3)for(let i=0;i<3;i++){const x=4+floor(q()*10),y=5+floor(q()*6);P2(x,y,'#fbf0d0');P2(x+1,y,'#e4bd80')}
  return mem[k]=c};f.mem=mem;return f})();
function groundPix(g,q){const b=R.opt.b||'field',c=GP[b].map(hx),w=320,h=176,im=g.createImageData(w,h),d=im.data,sd=hash(R.key)%997;
  const pts=[];const op=k=>R.def.doors[k]&&R.def.doors[k].ty.length!==1,M=[W/2/3+(q()-.5)*20,96],ends=[];if(op('n'))ends.push([160,-4]);if(op('s'))ends.push([160,180]);if(op('w'))ends.push([-4,88]);if(op('e'))ends.push([324,88]);
  for(const e of ends)for(let t=0;t<=1;t+=.02){const mx=(e[0]+M[0])/2+(e[0]===160?7:0),my=(e[1]+M[1])/2+(e[1]===88?6:0);pts.push([(1-t)**2*e[0]+2*t*(1-t)*mx+t*t*M[0],(1-t)**2*e[1]+2*t*(1-t)*my+t*t*M[1]])}
  for(let y=0;y<RH;y++)for(let x=0;x<RW;x++)if(R.g[y][x]===':')pts.push([x*16+8,y*16+4],[x*16+8,y*16+12]);
  const D=new Float32Array(w*h).fill(99);for(const p of pts)for(let y=max(0,floor(p[1]-13));y<min(h,p[1]+13);y++)for(let x=max(0,floor(p[0]-13));x<min(w,p[0]+13);x++){const v=hypot(x-p[0],y-p[1]),i=y*w+x;if(v<D[i])D[i]=v}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,ba=BAY[(y&3)*4+(x&3)],n=vn(x/26,y/20,sd)*.65+vn(x/9,y/8,sd+3)*.35+ba*.045;let k=n>.62?2:n<.37?1:0;
    const r=8.6+(vn(x/5,y/5,sd+7)-.5)*4.4;if(D[i]<r){const m=vn(x/7,y/6,sd+11)+ba*.12;k=D[i]>r-1.4?4:m>.72?5:m<.2&&b!=='sand'?4:3;if(k===4&&D[i]<=r-1.4&&(x+y)&1)k=3}const o=c[k];d[i*4]=o[0];d[i*4+1]=o[1];d[i*4+2]=o[2];d[i*4+3]=255}
  g.save();g.setTransform(1,0,0,1,0,0);g.putImageData(im,0,0);
  const free=(x,y)=>x>1&&y>1&&x<w-4&&y<h-4&&D[floor(y)*w+floor(x)]>10&&cls(tile(floor(x/16),floor(y/16)))==='floor',dot=(x,y,o)=>{g.fillStyle=o;g.fillRect(floor(x),floor(y),1,1)};
  const dA={rock:'#9a7d68',sand:'#dfb872',ochre:'#c99a58',marsh:'#6f7350',wood:'#48673a'}[b]||'#6f9342',lA={wood:'#8fb04e',rock:'#d8c0a8'}[b]||'#afc864';
  for(let i=0;i<150;i++){const x=q()*w,y=q()*h;if(!free(x,y))continue;const u=q();
    if(b==='sand'||b==='ochre'){for(let j=0;j<4+q()*5;j++)dot(x+j,y+(j>3?1:0),dA);if(u<.12){dot(x,y+2,'#ab7646');dot(x+1,y+2,'#cc9a5e')}continue}
    if(b==='rock'){dot(x,y,dA);dot(x+1,y,dA);if(u<.4){dot(x,y-1,lA);dot(x+1,y-1,lA)}continue}
    const t=TUFT[floor(q()*4)];t.forEach((r,j)=>{for(let a=0;a<r.length;a++)if(r[a]!=='.')dot(x+a,y+j,r[a]==='a'?lA:dA)});
    if(u<.2){const f=['#e2573f','#fbf0d0','#ffe08a','#c98bd8','#94bfe8'][floor(q()*5)];for(let m=0;m<2+q()*3;m++){const X=x+q()*12-4,Y=y+q()*8-3;if(!free(X,Y))continue;dot(X,Y-1,f);dot(X-1,Y,f);dot(X+1,Y,f);dot(X,Y+1,f);dot(X,Y,'#d69a32')}}
    else if(u<.42&&b!=='marsh'){const f=LEAFP[[0,1,2,4][floor(q()*4)]];dot(x,y+3,f[2]);dot(x+1,y+3,f[3]);dot(x+1,y+2,f[1])}}
  for(let i=0;i<40;i++){const p=pts[floor(q()*pts.length)];if(!p)break;const x=p[0]+q()*14-7,y=p[1]+q()*14-7;dot(x,y,GP[b][4]);dot(x+1,y,GP[b][4]);dot(x,y-1,GP[b][5])}
  g.restore()}
function housePixP(v){return S_('house'+v,()=>{const c=mk(54,58),g=c.getContext('2d'),P=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)},I='#2b1b2b',R0=[['#7a2e22','#a8402a','#cc5e2c','#e6883a'],['#27505c','#2f7484','#4a9ca4','#7cc4c0'],['#8a5a38','#ab7646','#cc9a5e','#e4bd80'],['#4a2f5c','#6a4a80','#8f6fa8','#b89cc8']][v],wl=['#f2dcae','#f2dcae','#fbf0d0','#f2dcae'][v];
  P(38,1,8,14,I);P(39,2,6,13,'#9a7d68');P(39,2,6,2,'#bda088');P(41,6,3,1,'#7a5f50');P(39,9,3,1,'#7a5f50');
  P(5,34,44,22,I);P(6,34,42,21,wl);for(const x of[6,16,36,46])P(x,34,2,21,'#6b4030'),P(x,34,1,21,'#8a5a38');P(6,41,42,1,'#6b4030');
  for(let i=0;i<11;i++){const x=6+i*4;if(x>19&&x<34)continue;P(x,51,4,4,i%2?'#9a7d68':'#bda088');P(x,51,3,1,'#d8c0a8');P(x+3,51,1,4,'#7a5f50')}
  for(const x of[9,39]){P(x-1,42,8,8,I);P(x,43,6,6,'#ffe08a');P(x,43,6,1,'#f0c04e');P(x+3,43,1,6,'#6b4030');P(x,46,6,1,'#6b4030');P(x-1,50,8,3,'#8a5a38');P(x-1,52,8,1,'#6b4030');for(let i=0;i<4;i++){P(x-1+i*2,49,1,1,['#e2573f','#ffe08a','#c98bd8','#e2573f'][i]);P(x+i*2,50,1,1,'#6f9342')}}
  P(21,38,12,18,I);P(22,37,10,2,I);P(22,40,10,16,'#8a5a38');P(23,39,8,1,'#8a5a38');for(const x of[25,28])P(x,39,1,17,'#6b4030');P(22,40,1,16,'#ab7646');P(30,47,1,2,'#ffe08a');P(20,55,14,2,'#bda088');P(20,57,14,1,'#7a5f50');
  for(let y=6;y<35;y++){const k=(y-6)/28,x0=round(lerp(9,0,k)),x1=round(lerp(45,54,k));for(let x=x0;x<x1;x++){const ry=(y-6)%5,rw=floor((y-6)/5),u=(x+rw*3)%6;let q=u===0?0:ry===4?0:ry===0?3:ry===1?2:1+((x*7+rw*3)%5===0?1:0);if(ry===3&&(u===1||u===5))q=0;P(x,y,1,1,R0[q])}P(x0,y,1,1,I);P(x1-1,y,1,1,I)}
  P(9,4,36,3,I);P(10,5,34,1,R0[3]);P(0,34,54,1,I);P(6,35,42,2,'rgba(43,27,59,.35)');
  if(v%2===0)for(let i=0;i<26;i++){const x=44+floor(hsh(i,v,1)*6),y=22+floor(hsh(i,v,2)*30);P(x,y,2,2,['#3f5a34','#56763a','#6f9342'][i%3]);P(x,y,1,1,'#8fb04e')}return c})}
