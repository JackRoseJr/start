// Stage geometry: centreline, terrain height, walls, gates and pace notes. No rendering in here.
export const clamp=(x,a,b)=>x<a?a:x>b?b:x;
export const lerp=(a,b,t)=>a+(b-a)*t;
export const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
export function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
const P=new Float32Array(65536);{const r=rng(7);for(let i=0;i<65536;i++)P[i]=r()*2-1}
export function noise(x,y){const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*u*(u*(u*6-15)+10);v=v*v*v*(v*(v*6-15)+10);
  const h=(a,b)=>P[((a&255)|((b&255)<<8))];
  const a=h(i,j),b=h(i+1,j),c=h(i,j+1),d=h(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
export const fbm=(x,y,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*noise(x,y);x=x*2.03+17.1;y=y*2.03+9.7;a*=.5}return s};

function blur(a,sig){const n=a.length,r=Math.ceil(sig*2.6),w=[];let t=0;for(let i=-r;i<=r;i++){const g=Math.exp(-i*i/(2*sig*sig));w.push(g);t+=g}
  const o=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let j=-r;j<=r;j++)s+=a[clamp(i+j,0,n-1)]*w[j+r];o[i]=s/t}return o}

export {STAGES,REGIONS,PICK,stageLength,setSurface,WORKS} from './stages.js';

export function buildTrack(def,reverse=false){
  const T={def,ds:1};
  let seg=def.seg.map(s=>s.slice());
  if(reverse)seg=seg.reverse().map(([l,a,o])=>[l,-a,o]);
  const LEAD=70,TAIL=140;                      // run-up behind the start line, slowing-down room after the finish
  const cur=[],events=[];let at=LEAD;
  for(let i=0;i<LEAD;i++)cur.push(0);
  for(const [l,a,o] of seg){const k=a*Math.PI/180/l;for(let i=0;i<l;i++)cur.push(k);if(o)events.push({s:at+l/2,...o});at+=l}
  for(let i=0;i<TAIL;i++)cur.push(0);
  const n=cur.length;T.n=n;T.start=LEAD;T.finish=n-TAIL;T.length=T.finish-T.start;
  const side=reverse?-def.side:def.side;       // side of the road the hill is on: +1 right
  const wR=reverse?def.wallL:def.wallR,wL=reverse?def.wallR:def.wallL;
  let k=blur(new Float32Array(cur),7);
  // lanes are never perfectly straight
  for(let i=0;i<n;i++)k[i]+=noise(i/47,def.seed*3.1)*.0022*smooth(30,120,i);
  const px=new Float32Array(n),pz=new Float32Array(n),th=new Float32Array(n);let t=0,x=0,z=0;
  for(let i=0;i<n;i++){th[i]=t;px[i]=x;pz[i]=z;x+=Math.sin(t);z-=Math.cos(t);t+=k[i]}
  Object.assign(T,{k,px,pz,th,side});
  // --- broad valley, from a heavily smoothed copy of the road shifted towards the stream
  const EXT=1100,ax=[],az=[],as=[];
  {const sx=blur(px,150),sz=blur(pz,150),st=16,off=-side*(def.moor?90:def.region.sea?20:46);
   const pts=[];for(let i=0;i<n;i+=st)pts.push([sx[i],sz[i],i]);
   const a=pts[0],b=pts[4],c=pts[pts.length-1],d=pts[pts.length-5];
   const da=Math.hypot(b[0]-a[0],b[1]-a[1]),dc=Math.hypot(c[0]-d[0],c[1]-d[1]);
   const pre=[],post=[];for(let q=st;q<EXT;q+=st){pre.unshift([a[0]-(b[0]-a[0])/da*q,a[1]-(b[1]-a[1])/da*q,-q]);post.push([c[0]+(c[0]-d[0])/dc*q,c[1]+(c[1]-d[1])/dc*q,n+q])}
   const all=[...pre,...pts,...post];
   for(let i=0;i<all.length;i++){const p=all[Math.max(0,i-1)],q=all[Math.min(all.length-1,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;
     const tx=(q[0]-p[0])/l,tz=(q[1]-p[1])/l;ax.push(all[i][0]-tz*off);az.push(all[i][1]+tx*off);as.push(all[i][2])}}
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<n;i++){x0=Math.min(x0,px[i]);x1=Math.max(x1,px[i]);z0=Math.min(z0,pz[i]);z1=Math.max(z1,pz[i])}
  const M=960,C=20;x0-=M;x1+=M;z0-=M;z1+=M;const gw=Math.ceil((x1-x0)/C)+1,gh=Math.ceil((z1-z0)/C)+1;
  let G=new Float32Array(gw*gh),LAT=new Float32Array(gw*gh);
  const sd=def.seed*13.7,sea=def.region.sea,berm=def.region.berm||0,rough=1+(def.rough||0)*1.3;
  for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const X=x0+i*C,Z=z0+j*C;let bd=1e18,bi=0;
    for(let q=0;q<ax.length;q++){const dx=X-ax[q],dz=Z-az[q],d=dx*dx+dz*dz;if(d<bd){bd=d;bi=q}}
    const p=Math.max(0,bi-1),q=Math.min(ax.length-1,bi+1);const tx=ax[q]-ax[p],tz=az[q]-az[p],l=Math.hypot(tx,tz)||1;
    const lat=((X-ax[bi])*-tz+(Z-az[bi])*tx)/l*side, d=Math.sqrt(bd), s=as[bi];   // lat>0 = hill side
    const f=clamp(s/n,-.3,1.3);let h=def.climb*(f*.85+.12*Math.sin(f*7+sd))+(def.base||0);
    if(def.moor){h+=def.hillR*smooth(60,620,d)*(lat>0?1:-.25)*(.7+.6*fbm(s/420,3.3+sd,2))+fbm(X/260+sd,Z/260,4)*46+fbm(X/90,Z/90+sd,3)*9;}
    else{const A=(lat>0?def.hillR:def.hillL)*(1+.75*fbm(s/330+(lat>0?0:50),sd,3)),e=Math.max(0,d-(lat>0?14:(def.valley||64)));if(def.drop&&lat<0)h-=def.drop*smooth(0,190,d);
      h+=A*(1-Math.exp(-Math.pow(e/((lat>0?170:230)*(def.soft||1)),1.35)))+(lat>0?smooth(0,40,d)*7:smooth(20,64,d)*3);
      h+=fbm(X/240+sd,Z/240,4)*70*smooth(50,320,d)+fbm(X/70,Z/70+sd,3)*13*smooth(14,150,d);
      if(sea){h=Math.max(h,def.base*.6);if(lat<0){const c=4+30*(.5+noise(s/130,sd+4));h=lerp(h,-26,smooth(c,c+58,d))}}}
    if(def.ch&&!sea){const b=Math.min(X-x0,x1-X,Z-z0,z1-Z);h=lerp(Math.min(h,(def.base||0)*.4),h,smooth(20,430,b))}   // land falls away before the edge of the map
    G[i+j*gw]=h;LAT[i+j*gw]=lat>0?d:-d}
  for(let r=0;r<2;r++){const o=G.slice();for(let j=1;j<gh-1;j++)for(let i=1;i<gw-1;i++){const q=i+j*gw;G[q]=(o[q]*4+2*(o[q-1]+o[q+1]+o[q-gw]+o[q+gw])+o[q-gw-1]+o[q-gw+1]+o[q+gw-1]+o[q+gw+1])/16}}
  T.bounds={x0,x1,z0,z1};
  const bs=(t,o)=>{const u=1-t;o[0]=u*u*u/6;o[1]=(3*t*t*t-6*t*t+4)/6;o[2]=(-3*t*t*t+3*t*t+3*t+1)/6;o[3]=t*t*t/6};
  const bx=[0,0,0,0],bz=[0,0,0,0];
  const grid=(A,X,Z)=>{let u=clamp((X-x0)/C,1.001,gw-3.001),v=clamp((Z-z0)/C,1.001,gh-3.001);const i=u|0,j=v|0;bs(u-i,bx);bs(v-j,bz);let s=0;
    for(let b=0;b<4;b++){const r=(j+b-1)*gw+i-1;s+=bz[b]*(A[r]*bx[0]+A[r+1]*bx[1]+A[r+2]*bx[2]+A[r+3]*bx[3])}return s};
  const H=T.H=(X,Z)=>grid(G,X,Z);T.lat=(X,Z)=>grid(LAT,X,Z);
  // --- road height
  let y=new Float32Array(n);for(let i=0;i<n;i++)y[i]=H(px[i],pz[i]);
  y=blur(y,def.moor?40:75);
  // a real road is graded: keep smoothing until nothing is steeper than about one in seven
  if(def.ch)for(let q=0;q<14;q++){let g=0;for(let i=12;i<n;i++)g=Math.max(g,Math.abs(y[i]-y[i-12])/12);if(g<.135)break;y=blur(y,60+q*14)}
  // pull the hillside to the road so the lane sits on it rather than in a trench
  {const df=new Float32Array(n);for(let i=0;i<n;i++)df[i]=y[i]-H(px[i],pz[i]);const D=blur(df,10),RR=def.region.id==='pass'?300:170;
   const a=new Float32Array(gw*gh).fill(1e9),v=new Float32Array(gw*gh),rc=Math.ceil(RR/C);
   for(let i=0;i<n;i+=6){const ci=Math.round((px[i]-x0)/C),cj=Math.round((pz[i]-z0)/C);for(let j=cj-rc;j<=cj+rc;j++)for(let q=ci-rc;q<=ci+rc;q++){const g=q+j*gw,dx=x0+q*C-px[i],dz=z0+j*C-pz[i],d=dx*dx+dz*dz;if(d<a[g]){a[g]=d;v[g]=D[i]}}}
   for(let g=0;g<G.length;g++)if(a[g]<RR*RR)G[g]+=v[g]*(1-smooth(30,RR,Math.sqrt(a[g])))}
  for(let i=0;i<n;i++)y[i]+=noise(i/38,sd)*.32+noise(i/17,sd+5)*.07;
  const crests=[];
  for(const e of events)if(e.c){crests.push(e);for(let i=Math.max(0,e.s-60|0);i<Math.min(n,e.s+60);i++){const q=i-e.s;y[i]+=e.c*(q<0?Math.exp(-q*q/(2*17*17)):Math.exp(-q*q/(2*12*12)))}}
  y=blur(y,2.2);T.py=y;
  // --- width, gates
  const hw=new Float32Array(n);for(let i=0;i<n;i++)hw[i]=2.75-(def.narrow||0)+noise(i/60,sd+9)*.28+clamp(Math.abs(k[i])*14,0,.45);
  const gates=T.gates=[];
  for(const e of events)if(e.g){const i=Math.round(e.s);gates.push({i,gap:e.g});for(let j=i-34;j<=i+26;j++){const w=j<i?smooth(-34,-3,j-i):1-smooth(3,26,j-i);hw[j]=lerp(hw[j],e.g/2,w)}}
  T.hw=hw;
  // --- walls (offset of the inner face from the centreline; 0 = none)
  const wl=T.wallL=new Float32Array(n),wr=T.wallR=new Float32Array(n);
  const mask=(a,p,o)=>{for(let i=0;i<n;i++)a[i]=(noise(i/85,sd+o)*.5+.5+noise(i/31,sd+o+3)*.12)<p*1.0?1:0;
    for(const g of gates)for(let j=g.i-32;j<=g.i+20;j++)a[j]=1;
    let run=0;for(let i=0;i<=n;i++){if(i<n&&a[i]===(a[i-run]??a[i]))run++;else{if(run<16){const v=a[i-run]?0:1;for(let j=i-run;j<i;j++)if(!gates.some(g=>j>=g.i-32&&j<=g.i+20))a[j]=v}run=1}}
    for(let i=0;i<n;i++){let gm=0;for(const g of gates){const q=i-g.i;gm=Math.max(gm,q<0?smooth(-30,-2,q):1-smooth(2,20,q))}if(a[i])a[i]=hw[i]+lerp(.62+noise(i/22,o)*.12,.1,gm)}};
  mask(wl,wL,20);mask(wr,wR,40);
  // --- trees, bare rock, cottages
  const wood=T.wood=new Float32Array(n);for(let i=0;i<n;i++)wood[i]=smooth(1-def.wood-.12,1-def.wood+.12,noise(i/140,sd+70)*.62+.5);
  const cots=T.cottages=[];
  for(const e of events)if(e.cot){const s=(reverse?-e.cot:e.cot);cots.push({i:Math.round(e.s),side:s});for(let j=Math.max(0,e.s-24|0);j<e.s+24;j++){wood[j]*=.25;if(Math.abs(j-e.s)<9)(s>0?wr:wl)[j]=0}}
  T.bank=(i,sg)=>{const m=sg===side?1:0;if(m===0)return Math.max(0,noise(i/26,sd+90))*.5;
    let b=(.6+noise(i/44,sd+100)*1.0+noise(i/13,sd+101)*.35)*(def.moor?.7:2.1);for(const c of cots)if(c.side===sg)b*=smooth(14,34,Math.abs(i-c.i));return Math.max(.1,b)};
  // --- spatial hash for nearest-road lookups
  const HC=24,hash=new Map(),key=(a,b)=>a*73856093^b*19349663;
  for(let i=0;i<n;i+=2){const q=key(Math.floor(px[i]/HC),Math.floor(pz[i]/HC));(hash.get(q)||hash.set(q,[]).get(q)).push(i)}
  const R=T.R={i:0,f:0,s:0,d:0,e:0,y:0,road:false,ok:false};
  T.nearest=(X,Z,hint=-1)=>{let bi=-1,bd=1e9;
    if(hint>=0){const a=Math.max(0,hint-14),b=Math.min(n-1,hint+14);for(let i=a;i<=b;i++){const dx=X-px[i],dz=Z-pz[i],d=dx*dx+dz*dz;if(d<bd){bd=d;bi=i}}}
    else{const cx=Math.floor(X/HC),cz=Math.floor(Z/HC);for(let r=1;r<=2&&bi<0;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const L=hash.get(key(cx+a,cz+b));if(L)for(const i of L){const dx=X-px[i],dz=Z-pz[i],d=dx*dx+dz*dz;if(d<bd){bd=d;bi=i}}}}
    if(bi<0){R.ok=false;R.i=-1;return R}
    const s=Math.sin(th[bi]),c=Math.cos(th[bi]),dx=X-px[bi],dz=Z-pz[bi];let f=dx*s-dz*c;                   // distance along
    let i=bi,u=clamp(f,-1,1);if(u<0){i=Math.max(0,bi-1);u=bi>0?1+u:0}if(i>=n-1){i=n-2;u=1}
    const qx=lerp(px[i],px[i+1],u),qz=lerp(pz[i],pz[i+1],u),tt=lerp(th[i],th[i+1],u);
    R.i=i;R.f=u;R.s=i+u;R.d=(X-qx)*Math.cos(tt)+(Z-qz)*Math.sin(tt);R.ok=true;return R};
  // --- the one ground function that meshes and physics share
  const cam=blur(k,9);T.cam=cam;
  T.ground=(X,Z,hint=-1)=>{T.nearest(X,Z,hint);if(!R.ok){R.y=H(X,Z);R.road=false;R.e=99;return R}
    const i=R.i,f=R.f,w=lerp(hw[i],hw[i+1],f),d=R.d,a=Math.abs(d),e=a-w;R.e=e;
    const ry=lerp(y[i],y[i+1],f),sup=clamp(cam[i]*2.2,-.055,.055);
    if(e<=0){R.road=true;const q=d/w;R.y=ry-d*sup+.045*(1-q*q)+noise(R.s*.55,d*.8)*.009*rough+noise(R.s*.13,d*.45+7)*.02;return R}
    R.road=false;const sg=d>0?1:-1,ed=ry-w*sg*sup+noise(R.s*.13,sg*w*.45+7)*.02;
    if(e>46){R.y=H(X,Z);return R}
    const wall=(sg>0?wr:wl)[i],b=T.bank(R.s,sg)*smooth(wall?1.1:.55,wall?4.4:3.6,e)*(1-smooth(9,36,e));
    R.y=lerp(ed+.055*smooth(0,.22,e),H(X,Z),smooth(.7,16,e))+b+(berm?berm*smooth(.05,.55,e)*(1-smooth(1.0,3.2,e))*(.75+.5*noise(R.s/7,sg*3)):0)+(noise(X*.45,Z*.45)*.16+noise(X*1.3,Z*1.3)*.05)*smooth(.3,3,e);
    return R};
  // --- solid things (circles) for collisions: gate posts, trees and poles get pushed in by the scenery
  T.solids=[];T.addSolid=(X,Z,r,h,kind)=>T.solids.push({x:X,z:Z,r,h,kind,i:T.nearest(X,Z).i});
  T.at=(i,d)=>{i=clamp(i,0,n-1);const a=i|0,b=Math.min(n-1,a+1),f=i-a,t=lerp(th[a],th[b],f);return{x:lerp(px[a],px[b],f)+Math.cos(t)*d,z:lerp(pz[a],pz[b],f)+Math.sin(t)*d,th:t,y:lerp(y[a],y[b],f)}};
  for(const g of gates)for(const s of[-1,1]){const p=T.at(g.i,s*(g.gap/2+.27));T.addSolid(p.x,p.z,.27,1.7,'post')}
  T.finalize=()=>{T.solids.sort((a,b)=>a.i-b.i);const f=T.solidAt=new Int32Array(n+1);let q=0;for(let i=0;i<=n;i++){while(q<T.solids.length&&T.solids[q].i<i)q++;f[i]=q}};
  T.notes=makeNotes(T,crests);
  return T}

function makeNotes(T,crests){
  const {k,n}=T,items=[];let i=T.start+5;const min=1/260;
  while(i<T.finish-5){if(Math.abs(k[i])<min){i++;continue}
    const s=Math.sign(k[i]);let j=i,ang=0,pk=0,pi=i;while(j<n-1&&k[j]*s>min*.8){ang+=Math.abs(k[j]);if(Math.abs(k[j])>pk){pk=Math.abs(k[j]);pi=j}j++}
    const deg=ang*57.3;if(deg>7){const r=1/pk;const g=r<19?1:r<33?2:r<52?3:r<84?4:r<140?5:6;
      const a=k[i+((j-i)*.25|0)]*s,b=k[i+((j-i)*.72|0)]*s;
      items.push({t:'turn',i,j,dir:s,g,deg,long:deg>48&&j-i>62,tight:b>a*1.5&&g<5,r})}
    i=j+1}
  for(const c of crests)items.push({t:'crest',i:Math.round(c.s-8),j:Math.round(c.s+8),big:c.c>1.35});
  for(const g of T.gates)items.push({t:'gate',i:g.i,j:g.i+1,gap:g.gap});
  items.push({t:'finish',i:T.finish,j:T.finish});
  items.sort((a,b)=>a.i-b.i);
  const W=['','hairpin','two','three','four','five','six'];
  let prev=T.start;
  for(const q of items){const gap=q.i-prev;q.dist=gap>=25?Math.round(Math.min(gap,400)/(gap>90?50:10))*(gap>90?50:10):0;prev=q.j;
    if(q.t==='turn'){const D=q.dir>0?'right':'left';q.say=(q.g===1?`hairpin ${D}`:`${D} ${W[q.g]}`)+(q.long?', long':'')+(q.tight?', tightens':'');q.pen=(q.dir>0?'R':'L')+(q.g===1?'HP':q.g)+(q.long?' lg':'')+(q.tight?' >':'')}
    if(q.t==='crest'){q.say=q.big?'jump, keep it straight':'over crest';q.pen=q.big?'JUMP!':'crest'}
    if(q.t==='gate'){q.say=q.gap<2.3?'caution! Gate, very narrow!':'caution, narrow gate!';q.pen='!! GATE !!'}
    if(q.t==='finish'){q.say='to finish';q.pen='FINISH'}}
  return items}
