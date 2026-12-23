// soft.js: draws the game without a graphics card. Used when the browser will not give out WebGL.
// It reads the same scene three.js would draw and works out which triangles are in view. The pixels are then drawn by
// paint.js, in bands, on as many processor cores as the computer has. Two frames can be on the go at once.
class Soft{
 constructor(cv){this.cv=cv;this.cx=cv.getContext('2d',{alpha:false,willReadFrequently:true});if(!this.cx)throw new Error('no 2D canvas');this.W=this.H=0;this.ms=0;this.fr=0;this.gen=0;this.id=0;this.shown=0;this.fly=new Map();
  this.geo=new WeakMap();this.tex=new WeakMap();this.byId=new Map();this.tid=0;this.cap=0;this.grow(20000);this.mats=[];this.P=new Float32Array(16);
  // leave one core for the game itself and one for the browser
  const c=navigator.hardwareConcurrency||2,n=(navigator.deviceMemory||8)<4?Math.min(2,c-1):c>4?Math.min(8,c-2):Math.max(1,c-1);this.ws=[];this.sent=new Set();
  try{const u=[...document.scripts].find(q=>/js\/paint\.js/.test(q.src))?.src;for(let i=0;i<n;i++){const w=new Worker(u);w.onmessage=e=>this.got(e.data);w.onerror=e=>{e.preventDefault?.();this.alone()};this.ws.push(w)}}catch(e){this.alone()}
  this.lv=n>=5?3:n>=3?5:n>1?7:8;this.lv0=this.lv}
 // no workers here: do all of it in the page
 alone(){if(this.me)return;for(const w of this.ws)w.terminate();this.ws=[];this.me=new Paint();this.fly?.clear();this.sent.clear();this.lvl=null;this.gen++;this.lv=this.lv0=9}
 grow(n){const o=this.T,m=this.Ya,k=this.Yb;this.cap=n;this.T=new Float32Array(n*TS);this.Ya=new Float32Array(n);this.Yb=new Float32Array(n);if(o){this.T.set(o);this.Ya.set(m);this.Yb.set(k)}}
 /* ---------- picture size: as sharp as this computer can manage ---------- */
 size(w,h,q){this.vw=w;this.vh=h;if(q!==this.q){this.q=q;this.lv=q==='high'?Math.min(1,this.lv0):q==='low'?Math.max(8,this.lv0):this.lv0;this.back=0}const B=[2100000,1600000,1150000,810000,570000,400000,280000,190000,130000,92000,62000,42000][this.lv],k=Math.min(1,Math.sqrt(B/(w*h))),W=Math.max(32,Math.round(w*k)),H=Math.max(32,Math.round(h*k));if(W===this.W&&H===this.H)return;this.W=W;this.H=H;this.gen++;this.fly.clear();this.nW=null;
  this.bs=W>900?3:2;this.bw=(W>>this.bs)+1;this.bh=(H>>this.bs)+1;this.B=new Float32Array(this.bw*this.bh*3);this.B1=new Float32Array(this.B.length);
  // bands line up with the coarse grid the glow is kept in
  const n=this.me?1:this.ws.length,g=8;this.bd=[];for(let i=0;i<n;i++){const a=i?this.bd[i-1][1]:0,b=i===n-1?H:Math.round(H*(i+1)/n/g)*g;this.bd.push([a,b])}this.bd=this.bd.filter(b=>b[1]>b[0])}
 // called once a frame while playing. The first moments of a chapter do not count: things are still being prepared.
 // After a step down it waits before trying a sharper picture again, longer each time
 auto(){if(this.q!=='auto')return;if(this.lvl!==this.aL){this.aL=this.lvl;this.skip=50}if(this.skip>0){if(--this.skip===0){this.fr=0;this.ms=0}return}if(++this.fr<30||!this.ms)return;const m=this.ms,t=performance.now();this.fr=0;
  if(m>30&&this.lv<11){this.lv+=m>60?2:1;this.lv=Math.min(11,this.lv);this.back=Math.min(60000,(this.back||4000)*2);this.dn=t}else if(m<16&&this.lv>0&&this.W*this.H<this.vw*this.vh*.98&&t-(this.dn||-1e9)>(this.back||0))this.lv--;else return;this.ms=0;this.size(this.vw,this.vh,this.q)}
 /* ---------- textures and shapes, converted once ---------- */
 texOf(t,nm){let o=this.tex.get(t);if(o&&o.ver===t.version)return o;const I=t.image;let w=I.width,h=I.height,d;
  if(I.data)d=I.data;else{const p=v=>2**Math.min(9,Math.round(Math.log2(v))),c=document.createElement('canvas');c.width=p(w);c.height=p(h);const x=c.getContext('2d',{willReadFrequently:true});x.translate(0,c.height);x.scale(1,-1);x.drawImage(I,0,0,c.width,c.height);w=c.width;h=c.height;d=x.getImageData(0,0,w,h).data}
  let a=new Uint32Array(w*h);const N=nm?.image?.data;for(let i=0;i<w*h;i++){const j=i*4,k=N&&N.length===d.length?clamp(1+(N[j+1]-128)*.0032+(N[j]-128)*.0015,.6,1.4):1;a[i]=Math.min(255,d[j]*k)|Math.min(255,d[j+1]*k)<<8|Math.min(255,d[j+2]*k)<<16|d[j+3]<<24}
  const m=[a],W=[w],H=[h];while(w>1||h>1){const u=Math.max(1,w>>1),v=Math.max(1,h>>1),b=new Uint32Array(u*v),sx=w>1?1:0,sy=h>1?w:0,fx=w>1?2:1,fy=h>1?2:1;for(let y=0;y<v;y++)for(let x=0;x<u;x++){const i=y*fy*w+x*fx,p=a[i],q=a[i+sx],r=a[i+sy],s=a[i+sx+sy];let e=0;for(let c=0;c<32;c+=8)e|=(((p>>>c&255)+(q>>>c&255)+(r>>>c&255)+(s>>>c&255)+2)>>2)<<c;b[y*u+x]=e}a=b;w=u;h=v;m.push(a);W.push(w);H.push(h)}
  this.tex.set(t,o={m,W,H,w:W[0],h:H[0],n:m.length-1,id:++this.tid,ver:t.version});return o}
 geoOf(g){let o=this.geo.get(g);if(o)return o;const A=g.attributes,n=A.position.count;let ix=g.index?.array;if(!ix){ix=new Uint32Array(n);for(let i=0;i<n;i++)ix[i]=i}if(!g.boundingSphere)g.computeBoundingSphere();
  this.geo.set(g,o={p:A.position.array,n:A.normal?.array,u:A.uv?.array,c:A.color?.array,G:A.aG?.array,ix,nv:n,v:new Float32Array(n*3),s:new Int32Array(n).fill(-1),b:g.boundingSphere,cells:null});return o}
 // sort a piece of the map by the cell each triangle faces, so hidden rooms cost nothing
 cellsOf(o,L){const n=o.ix.length/3,k=new Int32Array(n),p=o.p,I=o.ix,N=o.n;for(let t=0;t<n;t++){const a=I[t*3]*3,b=I[t*3+1]*3,c=I[t*3+2]*3,x=(p[a]+p[b]+p[c])/3+N[a]*.05,z=(p[a+2]+p[b+2]+p[c+2])/3+N[a+2]*.05,e=Math.max(Math.abs(p[a]-p[b]),Math.abs(p[b]-p[c]),Math.abs(p[c]-p[a]),Math.abs(p[a+2]-p[b+2]),Math.abs(p[b+2]-p[c+2]),Math.abs(p[c+2]-p[a+2]));const X=Math.floor(x/CS),Z=Math.floor(z/CS);k[t]=e>CS*1.6||X<0||Z<0||X>=L.W||Z>=L.Hn?-1:Z*L.W+X}
  const od=Array.from({length:n},(_,i)=>i).sort((a,b)=>k[a]-k[b]),J=new Uint32Array(I.length),R=[];od.forEach((t,i)=>{J[i*3]=I[t*3];J[i*3+1]=I[t*3+1];J[i*3+2]=I[t*3+2];if(!i||k[t]!==R[R.length-3])R.push(k[t],i*3,0);R[R.length-1]=i*3+3});o.ix=J;o.cells=Int32Array.from(R)}
 /* ---------- what can be seen from here ---------- */
 look(L,cam,far){const n=L.W*L.Hn;if(this.sn!==n){this.sn=n;this.seen=new Uint8Array(n);this.sv=new Uint8Array(n)}const s=this.seen,v=this.sv;s.fill(0);v.fill(0);const W=L.W,H=L.Hn,e=cam.matrixWorld.elements,px=e[12]/CS,pz=e[14]/CS,fx=-e[8],fz=-e[10],fl=Math.hypot(fx,fz),out=e[13]>L.h-.05||e[13]<.05||px<0||pz<0||px>=W||pz>=H||L.g[(pz|0)*W+(px|0)]===1,open=L.S.open;let hf=Math.atan(Math.tan(cam.fov*Math.PI/360)*Math.hypot(cam.aspect,.6))+.12;if(fl<.75)hf=Math.PI;const a0=Math.atan2(fx,fz),R=Math.ceil(hf*far/CS*2.6),mx=far/CS;
  if(this.rk!==L){this.rk=L;this.stop=new Uint8Array(n);for(let i=0;i<n;i++)this.stop[i]=L.g[i]===1&&!open&&!(L.S.round&&L.isCol(i%W,i/W|0))?1:0}const st=this.stop;
  if(out){const c=(far/CS)**2;for(let z=0;z<H;z++)for(let x=0;x<W;x++){const a=x+.5-px,b=z+.5-pz,d=a*a+b*b;if(d<c&&(d<30||fl<.5||(a*fx+b*fz)/fl>-.05*Math.sqrt(d)))v[z*W+x]=1}return}
  for(let i=0;i<=R;i++){const a=a0-hf+2*hf*i/R,dx=Math.sin(a),dz=Math.cos(a),sx=dx>0?1:-1,sz=dz>0?1:-1,tx=Math.abs(1/(dx||1e-9)),tz=Math.abs(1/(dz||1e-9));let X=Math.floor(px),Z=Math.floor(pz),ax=(dx>0?X+1-px:px-X)*tx,az=(dz>0?Z+1-pz:pz-Z)*tz;for(let q=0;q<150;q++){if(X<0||Z<0||X>=W||Z>=H)break;const c=Z*W+X;s[c]=1;if(q&&st[c])break;if(Math.min(ax,az)>mx)break;if(ax<az){X+=sx;ax+=tx}else{Z+=sz;az+=tz}}}
  for(let z=0;z<H;z++)for(let x=0;x<W;x++)if(s[z*W+x])for(let b=Math.max(0,z-1);b<=Math.min(H-1,z+1);b++)for(let a=Math.max(0,x-1);a<=Math.min(W-1,x+1);a++)v[b*W+a]=1}
 /* ---------- triangles ---------- */
 matOf(m){const s=m.userData.soft,i=this.mats.length,o={k:0,t:null,r:1,g:1,b:1,gr:0,ca:0,dbl:m.side===2,back:m.side===1,dec:false,vc:!!m.vertexColors,er:0,eg:0,eb:0,et:null,m:1,o:null};
  if(s){o.k={fix:2,shade:3,tv:4,scr:5,bulb:6}[s.k]||0;o.o=s;o.vc=s.k==='scr';if(s.c){o.r=s.c.r;o.g=s.c.g;o.b=s.c.b}if(!o.k)return -1}
  else if(m.isShaderMaterial||m.isPointsMaterial)return -1;
  else{o.r=m.color.r;o.g=m.color.g;o.b=m.color.b;if(m.map?.image)o.t=this.texOf(m.map,m.normalMap);if(m.isMeshBasicMaterial)o.k=1;else{o.dec=m.transparent;o.gr=m.userData.grime?.value??0;o.ca=m.defines?.CAUS&&U.uCaus.value?1:0;o.m=1-(m.metalness||0);const I=m.emissiveIntensity;if(I>0&&(m.emissive.r||m.emissive.g||m.emissive.b)){o.er=m.emissive.r*I;o.eg=m.emissive.g*I;o.eb=m.emissive.b*I;if(m.emissiveMap?.image)o.et=this.texOf(m.emissiveMap)}}}
  this.mats.push(o);return i}
 // draw one shape. e: where it stands. mi: its material. cr..cb: an extra tint. grp: lamp group
 mesh(o,e,mi,cr=1,cg=1,cb=1,grp=0){const V=this.V,m=this.mats[mi],v=o.v,s=o.s,st=++this.stamp,p=o.p,N=o.n,uv=o.u,col=m.vc?o.c:null,I=o.ix;
  const a0=V[0]*e[0]+V[1]*e[1]+V[2]*e[2],a1=V[0]*e[4]+V[1]*e[5]+V[2]*e[6],a2=V[0]*e[8]+V[1]*e[9]+V[2]*e[10],a3=V[0]*e[12]+V[1]*e[13]+V[2]*e[14]+V[3],b0=V[4]*e[0]+V[5]*e[1]+V[6]*e[2],b1=V[4]*e[4]+V[5]*e[5]+V[6]*e[6],b2=V[4]*e[8]+V[5]*e[9]+V[6]*e[10],b3=V[4]*e[12]+V[5]*e[13]+V[6]*e[14]+V[7],c0=V[8]*e[0]+V[9]*e[1]+V[10]*e[2],c1=V[8]*e[4]+V[9]*e[5]+V[10]*e[6],c2=V[8]*e[8]+V[9]*e[9]+V[10]*e[10],c3=V[8]*e[12]+V[9]*e[13]+V[10]*e[14]+V[11];
  const det=e[0]*(e[5]*e[10]-e[6]*e[9])-e[4]*(e[1]*e[10]-e[2]*e[9])+e[8]*(e[1]*e[6]-e[2]*e[5]),flip=(det<0?-1:1)*(m.back?-1:1),fx=this.fx,fy=this.fy,X0=this.W/2,Y0=this.H/2,far=this.far,NR=.04,P=this.P,lx=X0/fx,ly=Y0/fy,S=TS,tex=m.t||m.et,tw=tex?tex.w*tex.h:0,R=o.cells,rn=R?R.length:3,sv=this.sv;
  for(let r=0;r<rn;r+=3){let i=0,E=I.length;if(R){if(R[r]>=0&&!sv[R[r]])continue;i=R[r+1];E=R[r+2]}
   for(;i<E;i+=3){const ia=I[i],ib=I[i+1],ic=I[i+2];for(let k=0;k<3;k++){const j=k===0?ia:k===1?ib:ic;if(s[j]!==st){s[j]=st;const q=j*3,x=p[q],y=p[q+1],z=p[q+2];v[q]=a0*x+a1*y+a2*z+a3;v[q+1]=b0*x+b1*y+b2*z+b3;v[q+2]=-(c0*x+c1*y+c2*z+c3)}}
    const A=ia*3,B=ib*3,C=ic*3,ax=v[A],ay=v[A+1],az=v[A+2],bx=v[B],by=v[B+1],bz=v[B+2],cx=v[C],cy=v[C+1],cz=v[C+2];
    if(az<NR&&bz<NR&&cz<NR||az>far&&bz>far&&cz>far||ax>lx*az&&bx>lx*bz&&cx>lx*cz||-ax>lx*az&&-bx>lx*bz&&-cx>lx*cz||ay>ly*az&&by>ly*bz&&cy>ly*cz||-ay>ly*az&&-by>ly*bz&&-cy>ly*cz)continue;
    // the three cross products give the facing and every quantity's slope across the screen at once
    const ux=by*cz-bz*cy,uy=bz*cx-bx*cz,uz=bx*cy-by*cx,D=ax*ux+ay*uy+az*uz;let back=D*flip<=0;if(back&&!m.dbl||Math.abs(D)<1e-12)continue;
    const wx=cy*az-cz*ay,wy=cz*ax-cx*az,wz=cx*ay-cy*ax,qx=ay*bz-az*by,qy=az*bx-ax*bz,qz=ax*by-ay*bx,iD=1/D,gx=1/fx,gy=-1/fy,ox=(.5-X0)/fx,oy=(Y0-.5)/fy;
    let t=this.nt;if(t+1>=this.cap)this.grow(this.cap*2);const T=this.T,f=t*S;let kx=(ux+wx+qx)*iD,ky=(uy+wy+qy)*iD,kz=(uz+wz+qz)*iD;T[f]=kx*gx;T[f+1]=ky*gy;T[f+2]=kz+kx*ox+ky*oy;
    // outline, cut at the lens when part of it is behind
    let n=3;if(az>=NR&&bz>=NR&&cz>=NR){P[0]=X0+ax*fx/az;P[1]=Y0-ay*fy/az;P[2]=X0+bx*fx/bz;P[3]=Y0-by*fy/bz;P[4]=X0+cx*fx/cz;P[5]=Y0-cy*fy/cz;
     const mnx=Math.min(P[0],P[2],P[4]),mxx=Math.max(P[0],P[2],P[4]),mny=Math.min(P[1],P[3],P[5]),mxy=Math.max(P[1],P[3],P[5]);if(Math.ceil(mnx-.5)>=Math.ceil(mxx-.5)||Math.ceil(mny-.5)>=Math.ceil(mxy-.5))continue}
    else{n=0;let hx=cx,hy=cy,hz=cz;for(let k=0;k<3;k++){const x=k===0?ax:k===1?bx:cx,y=k===0?ay:k===1?by:cy,z=k===0?az:k===1?bz:cz;if((z>=NR)!==(hz>=NR)){const w=(NR-hz)/(z-hz);P[n*2]=X0+(hx+(x-hx)*w)*fx/NR;P[n*2+1]=Y0-(hy+(y-hy)*w)*fy/NR;n++}if(z>=NR){P[n*2]=X0+x*fx/z;P[n*2+1]=Y0-y*fy/z;n++}hx=x;hy=y;hz=z}}
    this.nt=t+1;T[f+32]=mi;
    if(uv){let a=uv[ia*2],b=uv[ib*2],c=uv[ic*2];const a_=uv[ia*2+1],b_=uv[ib*2+1],c_=uv[ic*2+1];if(tw){const wa=Math.hypot((by-ay)*(cz-az)-(bz-az)*(cy-ay),(bz-az)*(cx-ax)-(bx-ax)*(cz-az),(bx-ax)*(cy-ay)-(by-ay)*(cx-ax))||1e-9,ua=Math.abs((b-a)*(c_-a_)-(c-a)*(b_-a_));T[f+9]=ua*tw/wa/(fx*fx)/Math.max(.01,Math.abs(D)/wa)}
     kx=(a*ux+b*wx+c*qx)*iD;ky=(a*uy+b*wy+c*qy)*iD;kz=(a*uz+b*wz+c*qz)*iD;T[f+3]=kx*gx;T[f+4]=ky*gy;T[f+5]=kz+kx*ox+ky*oy;a=a_;b=b_;c=c_;kx=(a*ux+b*wx+c*qx)*iD;ky=(a*uy+b*wy+c*qy)*iD;kz=(a*uz+b*wz+c*qz)*iD;T[f+6]=kx*gx;T[f+7]=ky*gy;T[f+8]=kz+kx*ox+ky*oy}else T.fill(0,f+3,f+10);
    if(col){T[f+10]=(col[A]+col[B]+col[C])/3*m.r*cr;T[f+11]=(col[A+1]+col[B+1]+col[C+1])/3*m.g*cg;T[f+12]=(col[A+2]+col[B+2]+col[C+2])/3*m.b*cb}else{T[f+10]=m.r*cr;T[f+11]=m.g*cg;T[f+12]=m.b*cb}
    if(m.k)T[f+13]=grp;else{const sg=back?-1:1,F=(q,k)=>(e[k]*N[q]+e[k+4]*N[q+1]+e[k+8]*N[q+2])*sg,flat=N[A]*N[B]+N[A+1]*N[B+1]+N[A+2]*N[B+2]>.995&&N[A]*N[C]+N[A+1]*N[C+1]+N[A+2]*N[C+2]>.995;T[f+13]=flat?0:1;
     if(flat){let x=F(A,0),y=F(A,1),z=F(A,2);const l=1/(Math.hypot(x,y,z)||1);T[f+14]=x*l;T[f+15]=y*l;T[f+16]=z*l}else for(let k=0;k<3;k++){const a=F(A,k),b=F(B,k),c=F(C,k);kx=(a*ux+b*wx+c*qx)*iD;ky=(a*uy+b*wy+c*qy)*iD;kz=(a*uz+b*wz+c*qz)*iD;T[f+14+k*3]=kx*gx;T[f+15+k*3]=ky*gy;T[f+16+k*3]=kz+kx*ox+ky*oy}}
    T[f+23]=m.dec?-n:n;let ya=1e9,yb=-1e9;for(let k=0;k<n*2;k++){const q=T[f+24+k]=P[k];if(k&1){if(q<ya)ya=q;if(q>yb)yb=q}}this.Ya[t]=ya;this.Yb[t]=yb}}}
 ball(b,e){const V=this.V,x=b.center.x,y=b.center.y,z=b.center.z,X=e[0]*x+e[4]*y+e[8]*z+e[12],Y=e[1]*x+e[5]*y+e[9]*z+e[13],Z=e[2]*x+e[6]*y+e[10]*z+e[14],r=b.radius*Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10])),d=-(V[8]*X+V[9]*Y+V[10]*Z+V[11]);if(r<=0||d<-r||d-r>this.far)return false;const a=Math.abs(V[0]*X+V[1]*Y+V[2]*Z+V[3]),h=Math.abs(V[4]*X+V[5]*Y+V[6]*Z+V[7]),lx=this.W/2/this.fx,ly=this.H/2/this.fy;return(a-lx*d)/Math.hypot(1,lx)<r&&(h-ly*d)/Math.hypot(1,ly)<r}
 skin(m){const g=m.geometry,o=this.geoOf(g),A=g.attributes,si=A.skinIndex.array,sw=A.skinWeight.array;let w=o.w;if(!w)w=o.w={...o,p:new Float32Array(o.p.length),n:new Float32Array(o.n.length),src:o};m.skeleton.update();const B=m.skeleton.boneMatrices,p=o.p,n=o.n,P=w.p,N=w.n;for(let i=0;i<o.nv;i++){const q=i*3,x=p[q],y=p[q+1],z=p[q+2],a=n[q],b=n[q+1],c=n[q+2];let X=0,Y=0,Z=0,E=0,F=0,H=0;for(let k=0;k<4;k++){const s=sw[i*4+k];if(!s)continue;const j=si[i*4+k]*16;X+=s*(B[j]*x+B[j+4]*y+B[j+8]*z+B[j+12]);Y+=s*(B[j+1]*x+B[j+5]*y+B[j+9]*z+B[j+13]);Z+=s*(B[j+2]*x+B[j+6]*y+B[j+10]*z+B[j+14]);E+=s*(B[j]*a+B[j+4]*b+B[j+8]*c);F+=s*(B[j+1]*a+B[j+5]*b+B[j+9]*c);H+=s*(B[j+2]*a+B[j+6]*b+B[j+10]*c)}P[q]=X;P[q+1]=Y;P[q+2]=Z;N[q]=E;N[q+1]=F;N[q+2]=H}return w}
 /* ---------- one frame ---------- */
 // hand over the parts of a map that stay the same while you are in it
 setLevel(L){this.lvl=L;this.sent.clear();const o={W:L.W,Hn:L.Hn,lm:L.lm,A:L.tA.image.data,k:KIND[L.kind].lc.map(c=>(c[0]+c[1]+c[2])/3),tG:L.wu?.tG.value.image.data||null};if(this.me){this.me.NT=TX.noise.image.data;this.me.level(o)}else for(const w of this.ws){if(!w.n){w.n=1;w.postMessage({noise:TX.noise.image.data})}w.postMessage({level:o})}}
 // convert and send every surface before the first look, so nothing hitches later
 warm(scene){if(this.lvl!==G.level)this.setLevel(G.level);this.mats.length=0;scene.traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material))this.matOf(o.material)});this.need();this.mats.length=0}
 need(){if(this.me)return;for(const m of this.mats)for(const t of[m.t,m.et])if(t&&!this.sent.has(t.id)){this.sent.add(t.id);for(const w of this.ws)w.postMessage({tex:t,id:t.id})}}
 draw(scene,cam,u){const L=G.level,t0=performance.now();if(!L||!L.lm||this.fly.size>1)return;if(this.lvl!==L)this.setLevel(L);const W=this.W,H=this.H;scene.updateMatrixWorld();cam.updateMatrixWorld();const E=cam.matrixWorld.elements,V=this.V??=new Float32Array(12);
  for(let k=0;k<3;k++){V[k*4]=E[k*4];V[k*4+1]=E[k*4+1];V[k*4+2]=E[k*4+2];V[k*4+3]=-(E[k*4]*E[12]+E[k*4+1]*E[13]+E[k*4+2]*E[14])}
  this.fy=H/2/Math.tan(cam.fov*Math.PI/360)/(cam.zoom||1);this.fx=this.fy*(cam.aspect*H/W)**-1;this.far=L.S.open?50:Math.min(cam.far,1.75/U.uFd.value);this.nt=1;this.stamp??=1;this.mats.length=0;this.look(L,cam,this.far);this.sky=false;
  const mm=new Map(),mat=m=>{let i=mm.get(m);if(i===undefined)mm.set(m,i=this.matOf(m));return i},late=[],I4=this.I4??=new THREE.Matrix4().elements,_m=this._m??=new THREE.Matrix4(),one=(o,e,mi,...r)=>{this.mats[mi].dec?late.push([o,e.slice(),mi]):this.mesh(o,e,mi,...r)};
  const go=o=>{if(!o.visible)return;if(o.isMesh&&o.geometry.attributes.position){if(o.material.userData.soft?.k==='sky')this.sky=true;const mi=mat(o.material);if(mi>=0){if(o.isSkinnedMesh){const b=o.matrixWorld.elements,w=Math.hypot(b[12]-E[12],b[14]-E[14]);if(w<this.far+2)this.mesh(this.skin(o),I4,mi)}else{const g=this.geoOf(o.geometry),e=o.matrixWorld.elements;
     if(o.isInstancedMesh){const A=o.instanceMatrix.array,ic=o.instanceColor?.array;for(let i=0;i<o.count;i++){_m.fromArray(A,i*16).premultiply(o.matrixWorld);const q=_m.elements,X=Math.floor(q[12]/CS),Z=Math.floor(q[14]/CS);if(X>=0&&Z>=0&&X<L.W&&Z<L.Hn&&!this.sv[Z*L.W+X]||!this.ball(g.b,q))continue;ic?this.mesh(g,q,mi,ic[i*3],ic[i*3+1],ic[i*3+2]):this.mesh(g,q,mi,1,1,1,g.G?g.G[i]:0)}}
     else if(this.ball(g.b,e)){if(!g.cells&&g.nv>60&&o.parent===L.group&&g.n&&e[0]===1&&e[12]===0&&e[14]===0&&!g.no){if(this.mats[mi].k===0)this.cellsOf(g,L);else g.no=1}if(!g.cells){const X=Math.floor(e[12]/CS),Z=Math.floor(e[14]/CS);if(g.b.radius<2&&(e[12]||e[14])&&X>=0&&Z>=0&&X<L.W&&Z<L.Hn&&!this.sv[Z*L.W+X])return}one(g,e,mi)}}}}for(const c of o.children)go(c)};
  go(scene);for(const[o,e,mi]of late)this.mesh(o,e,mi);
  // tape smear fades out when the camera moves, so nothing is seen twice
  const Z=this.Z??=new Float32Array(12);let mo=0;for(let i=0;i<12;i++){mo+=Math.abs(V[i]-Z[i])*((i&3)===3?.3:1);Z[i]=V[i]}
  const val=k=>({value:U[k].value}),wu=L.wu,F={W,H,E:Array.from(E),fx:this.fx,fy:this.fy,far:this.far,sky:this.sky,mats:this.mats,sv:this.sv,ro:Math.random()*65536|0,kp:G.mode==='dying'?0:.34*(1-clamp(mo*14)),bs:this.bs,bw:this.bw,bh:this.bh,bl:this.B,
   U:{uC:{value:U.uC.value.map(c=>({x:c.x,y:c.y,z:c.z}))},uSk:val('uSk'),uDz:val('uDz'),uDk:val('uDk'),uAmb:val('uAmb'),uFog:val('uFog'),uFd:val('uFd'),uH:val('uH'),uFP:val('uFP'),uFD:val('uFD'),uFI:val('uFI')},G:{time:G.time},
   spot:{visible:spot.visible,intensity:spot.intensity,position:{x:spot.position.x,y:spot.position.y,z:spot.position.z},color:{r:spot.color.r,g:spot.color.g,b:spot.color.b}},
   L:{W:L.W,Hn:L.Hn,S:{open:L.S.open},wu:wu&&{uPud:{value:wu.uPud.value},uWC:{value:wu.uWC.value},uWall:{value:wu.uWall.value},uRip:{value:wu.uRip.value},uSky:{value:wu.uSky.value},uLW:{value:wu.uLW.value},uLH:{value:wu.uLH.value}}},wy:L.water?.visible?L.water.position.y:null,
   u:{ex:u.ex.value,fade:u.fade.value,red:u.red.value,gl:u.gl.value,grain:u.grain.value,st:u.st.value,hid:u.hid.value,T:u.T.value}};
  const id=++this.id,bd=this.bd;
  if(this.me){const im=this.nW??=this.cx.createImageData(W,H),q=new Float32Array(this.B.length);F.y0=0;F.y1=H;F.T=this.T;F.nt=this.nt;this.me.draw(F,new Uint32Array(im.data.buffer),q);this.glow([{q,y0:0}]);this.fit();this.cx.putImageData(im,0,0);this.time(performance.now()-t0);return}
  this.need();const job={n:bd.length,p:[],t0};this.fly.set(id,job);F.mats=this.mats.map(m=>({...m,t:m.t?.id||0,et:m.et?.id||0,o:m.o?{k:m.o.k,p:m.o.p,g:m.o.g}:null}));
  // each band only gets the triangles that reach it
  const nt=this.nt,Ya=this.Ya,Yb=this.Yb,T=this.T;bd.forEach(([y0,y1],i)=>{let c=1;const ix=this.ix&&this.ix.length>=nt?this.ix:this.ix=new Int32Array(this.cap);for(let t=1;t<nt;t++)if(Yb[t]>=y0&&Ya[t]<=y1)ix[c++]=t;const w=this.ws[i];let b=w.T;w.T=null;if(!b||b.length<c*TS)b=new Float32Array(Math.ceil(c*1.3)*TS);for(let k=1;k<c;k++){const a=ix[k]*TS,d=k*TS;for(let j=0;j<TS;j++)b[d+j]=T[a+j]}
   const px=w.px;w.px=null;w.postMessage({id,gen:this.gen,i,px,F:{...F,y0,y1,T:b,nt:c}},px?[b.buffer,px]:[b.buffer])});this.main=performance.now()-t0}
 // a band has come back. The picture changes when the whole frame is in
 got(d){const w=this.ws[d.i];if(!w)return;w.T=d.T;if(d.gen!==this.gen)return;const j=this.fly.get(d.id);if(!j)return;j.p[d.i]=d;if(--j.n)return;this.fly.delete(d.id);const bd=this.bd;this.glow(j.p.map((q,i)=>({q:q.q,y0:bd[i][0]})));this.fit();j.p.forEach((q,i)=>{const h=bd[i][1]-bd[i][0];this.cx.putImageData(new ImageData(new Uint8ClampedArray(q.px),this.W,h),0,bd[i][0]);this.ws[i].px=q.px});let m=0;for(const q of j.p)m=Math.max(m,q.ms);this.shown++;this.time(Math.max(m,this.main))}
 // the canvas changes size only when there is a frame to fill it, so it never blinks
 fit(){const c=this.cv;if(c.width!==this.W||c.height!==this.H){c.width=this.W;c.height=this.H}}
 time(d){this.ms=this.ms?this.ms*.9+d*.1:d;this.last=d}
 // soft light around lamps. It is blurred here once and used by every band of the next frame
 glow(P){const B=this.B,s=this.B1,bw=this.bw,bh=this.bh;B.fill(0);for(const p of P){const o=(p.y0>>this.bs)*bw*3;for(let i=0;i<p.q.length&&o+i<B.length;i++)B[o+i]+=p.q[i]}const R=Math.max(2,bw/26|0),blur=(a,b,n,m,dn,dm)=>{for(let j=0;j<m;j++)for(let k=0;k<3;k++){let v=0,o=j*dm*3+k;for(let i=-R;i<=R;i++)v+=a[o+clamp(i,0,n-1)*dn*3];for(let i=0;i<n;i++){b[o+i*dn*3]=v/(2*R+1);v+=a[o+Math.min(n-1,i+R+1)*dn*3]-a[o+Math.max(0,i-R)*dn*3]}}};for(let i=0;i<2;i++){blur(B,s,bw,bh,1,bw);blur(s,B,bh,bw,bw,1)}}
}
