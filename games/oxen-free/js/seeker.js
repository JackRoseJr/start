// seeker.js: the Seeker. Sculpted from distance fields, posed with IK, driven by a hide-and-seek state machine
const V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
/* ---------- distance-field sculpting (naive surface nets) ---------- */
function surfaceNet(f,mn,mx,s){const nx=Math.ceil((mx[0]-mn[0])/s)+1,ny=Math.ceil((mx[1]-mn[1])/s)+1,nz=Math.ceil((mx[2]-mn[2])/s)+1,D=new Float32Array(nx*ny*nz),id=(x,y,z)=>(z*ny+y)*nx+x;
  for(let z=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)D[id(x,y,z)]=f(mn[0]+x*s,mn[1]+y*s,mn[2]+z*s);
  const vi=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[],E=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
  for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){const c=[];let m=0;for(let k=0;k<8;k++){c[k]=D[id(x+(k&1),y+(k>>1&1),z+(k>>2))];if(c[k]<0)m|=1<<k}if(!m||m===255)continue;
    let a=0,b=0,d=0,n=0;for(const[i,j]of E){const p=c[i]<0,q=c[j]<0;if(p===q)continue;const t=c[i]/(c[i]-c[j]);a+=lerp(i&1,j&1,t);b+=lerp(i>>1&1,j>>1&1,t);d+=lerp(i>>2,j>>2,t);n++}
    vi[id(x,y,z)]=P.length/3;P.push(mn[0]+(x+a/n)*s,mn[1]+(y+b/n)*s,mn[2]+(z+d/n)*s)}
  const q=(a,b,c,d,fl)=>fl?I.push(a,c,b,a,d,c):I.push(a,b,c,a,c,d);
  for(let z=1;z<nz-1;z++)for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){const o=D[id(x,y,z)]<0;
    if(o!==D[id(x+1,y,z)]<0)q(vi[id(x,y-1,z-1)],vi[id(x,y,z-1)],vi[id(x,y,z)],vi[id(x,y-1,z)],!o);
    if(o!==D[id(x,y+1,z)]<0)q(vi[id(x-1,y,z-1)],vi[id(x-1,y,z)],vi[id(x,y,z)],vi[id(x,y,z-1)],!o);
    if(o!==D[id(x,y,z+1)]<0)q(vi[id(x-1,y-1,z)],vi[id(x,y-1,z)],vi[id(x,y,z)],vi[id(x-1,y,z)],!o)}
  const N=[];const e=s*.6;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2];const a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e),l=Math.hypot(a,b,c)||1;N.push(a/l,b/l,c/l)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setIndex(I);return g}
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
const cap=(x,y,z,a,b,ra,rb)=>{const ex=b[0]-a[0],ey=b[1]-a[1],ez=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],t=clamp((px*ex+py*ey+pz*ez)/(ex*ex+ey*ey+ez*ez));return Math.hypot(px-ex*t,py-ey*t,pz-ez*t)-(ra+(rb-ra)*t)};
const ell=(x,y,z,c,r)=>{const a=(x-c[0])/r[0],b=(y-c[1])/r[1],d=(z-c[2])/r[2],k0=Math.hypot(a,b,d),k1=Math.hypot(a/r[0],b/r[1],d/r[2]);return k1<1e-6?-Math.min(...r):k0*(k0-1)/k1};
function colorize(g,fn,uvs=1){const P=g.attributes.position,C=[],T=[];for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),c=fn(x,y,z);C.push(...c);T.push((Math.atan2(x,z)/TAU*2+.5)*uvs,y*uvs*1.3)}g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));return g}

const RJ={hip:[0,1.28,0],waist:[0,1.48,-.01],chest:[0,1.8,0],nb:[0,1.97,-.015],hd:[0,2.14,.02],sL:[.165,1.9,0],eL:[.3,1.37,0],wL:[.36,.84,.04],tL:[.09,1.24,0],kL:[.105,.67,.025],aL:[.105,.09,-.02],oL:[.115,.045,.15]};
for(const k of['s','e','w','t','k','a','o'])RJ[k+'R']=[-RJ[k+'L'][0],RJ[k+'L'][1],RJ[k+'L'][2]];
const BONES=[['hip','waist',.1,.085],['waist','nb',.085,.12],['nb','hd',.044,.04],['sL','eL',.043,.031],['eL','wL',.034,.021],['sR','eR',.043,.031],['eR','wR',.034,.021],['tL','kL',.068,.042],['kL','aL',.046,.026],['aL','oL',.034,.02],['tR','kR',.068,.042],['kR','aR',.046,.026],['aR','oR',.034,.02]];
const L1=Math.hypot(.135,.53),L2=Math.hypot(.06,.53,.04),T1=Math.hypot(.015,.57,.025),T2=Math.hypot(.58,.045);

function dressD(x,y,z){const th=Math.atan2(x,z),hem=.7+.05*Math.sin(th*3+1)+.035*Math.sin(th*7),t=clamp((1.5-y)/.8),r=lerp(.112,.235,t*t*.55+t*.45)+(.006+.02*t)*Math.sin(th*9+Math.sin(th*2)*1.5);return Math.max((Math.hypot(x,z*1.12)-r)*.85,hem-y,y-1.52)}
function buildBody(){const f=(x,y,z)=>{let d=9;for(let i=0;i<BONES.length;i++){const b=BONES[i];d=smin(d,cap(x,y,z,RJ[b[0]],RJ[b[1]],b[2],b[3]),i<3?.05:.03)}
    d=smin(d,ell(x,y,z,[0,1.78,.005],[.15,.2,.105]),.05);d=smin(d,cap(x,y,z,RJ.sL,RJ.sR,.046,.046),.05);
    for(const s of[1,-1]){d=smin(d,ell(x,y,z,[.3*s,1.37,0],[.036,.045,.036]),.02);d=smin(d,ell(x,y,z,[.105*s,.67,.035],[.048,.055,.046]),.02)}
    return smin(d,dressD(x,y,z),.018)};
  const g=surfaceNet(f,[-.44,.0,-.3],[.44,2.2,.3],.0165),P=g.attributes.position,SI=[],SW=[];
  colorize(g,(x,y,z)=>{const n=.75+.5*nB((x*900)|0,(y*900)|0);if(dressD(x,y,z)<.012){const th=Math.atan2(x,z),chk=(Math.sin(th*26)>0)!==(Math.sin(y*92)>0)?1:.68,dirt=smooth(.65,1.25,y+.12*Math.sin(th*4));return[.34*n*chk*lerp(.3,1,dirt),.2*n*chk*lerp(.3,1,dirt),.16*n*chk*lerp(.28,1,dirt)]}
    if(y>1.35&&y<2.02&&Math.abs(x)<.3&&!(y<1.42&&Math.abs(x)>.27)){return[.3*n,.055*n,.05*n]}
    const foot=smooth(.45,.03,y);return[lerp(.62,.1,foot)*n,lerp(.6,.085,foot)*n,lerp(.56,.07,foot)*n]});
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);let w;
    if(dressD(x,y,z)<.014){const p=smooth(.86,1.2,y),c=smooth(1.4,1.55,y),l=smooth(-.1,.1,x);w=[[0,p*(1-c)],[1,p*c],[7,(1-p)*l],[10,(1-p)*(1-l)]]}
    else{w=BONES.map((b,k)=>[k,1/Math.pow(Math.max(cap(x,y,z,RJ[b[0]],RJ[b[1]],b[2],b[3]),0)+.009,k>2?7:3.5)]);if(ell(x,y,z,[0,1.78,.005],[.15,.2,.105])<.01)w[1][1]*=4;w.sort((a,b)=>b[1]-a[1]);w=w.slice(0,4)}
    const s=w.reduce((a,b)=>a+b[1],0);for(let k=0;k<4;k++){SI.push(w[k][0]);SW.push(w[k][1]/s)}}
  g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(SI,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(SW,4));return g}
function buildHand(curl,spread){const segs=[];const F=[[-.036,.135],[-.012,.165],[.013,.17],[.036,.148]];
  F.forEach(([x,len],i)=>{let p=[x,-.095,0],a=.05,sx=(i-1.5)*spread;for(let j=0;j<3;j++){const l=len*[.42,.33,.25][j];a+=curl*[.7,1.1,.8][j];const q=[p[0]+sx*l,p[1]-Math.cos(a)*l,p[2]+Math.sin(a)*l];segs.push([p,q,[.0112,.0098,.0084][j],[.0098,.0084,.0052][j]]);p=q}});
  const t0=[-.036,-.03,.006],t1=[-.074,-.085,.02+curl*.02],t2=[-.086,-.135,.035+curl*.05];segs.push([t0,t1,.0145,.011],[t1,t2,.0108,.006]);
  const f=(x,y,z)=>{let d=smin(ell(x,y,z,[0,-.058,0],[.047,.058,.018]),cap(x,y,z,[0,.03,0],[0,-.03,0],.021,.023),.03);for(const s of segs)d=smin(d,cap(x,y,z,s[0],s[1],s[2],s[3]),.01);return d};
  return colorize(surfaceNet(f,[-.13,-.3,-.05],[.09,.06,.17],.0056),(x,y,z)=>{const k=lerp(.3,1,smooth(-.26,-.1,y)),n=.8+.3*nB((x*3000)|0,(y*3000)|0);return[.6*k*n,.57*k*n,.53*k*n]},2)}
function buildHead(){const hair=(x,y,z)=>{let d=ell(x,y,z,[0,.1,-.014],[.107,.137,.124]);const th=Math.atan2(y-.1,x);d+=.0022*Math.sin(th*46+z*70)+(Math.abs(x)<.004&&y>.1?.007:0);const face=Math.max(z*-1+.03-(y-.1)*.18-Math.abs(x)*.1,0)<=0&&y<.185-Math.abs(x)*.5?1:0;return face?.03:Math.max(d,-(y+.03))};
  const skull=(x,y,z)=>{let d=ell(x,y,z,[0,.095,0],[.094,.125,.112]);d=smin(d,ell(x,y,z,[0,-.012,.03],[.058,.098,.07]),.05);d=smin(d,cap(x,y,z,[0,-.02,-.02],[0,-.2,-.03],.042,.04),.04);
    for(const s of[1,-1]){d=smin(d,ell(x,y,z,[.056*s,.045,.07],[.026,.018,.028]),.025);d=smin(d,ell(x,y,z,[.095*s,.06,-.005],[.012,.03,.018]),.01)}
    d=smin(d,cap(x,y,z,[0,.085,.108],[0,.043,.124],.008,.0125),.018);
    for(const s of[1,-1]){const e=ell(x,y,z,[.039*s,.086,.106],[.031,.034,.034]);d=-smin(-d,e,.014)}
    const m=ell(x,y,z,[0,-.03,.1],[.03,.056,.066]);return-smin(-d,m,.012)};
  const g=surfaceNet((x,y,z)=>Math.min(skull(x,y,z),hair(x,y,z)),[-.13,-.22,-.16],[.13,.26,.16],.0062);
  return colorize(g,(x,y,z)=>{const n=.8+.3*nB((x*2400)|0,(y*2400)|0);if(hair(x,y,z)<skull(x,y,z)-.0005){const s=.7+.5*nC((Math.atan2(y-.1,x)*300)|0,(z*400)|0);return[.035*s,.026*s,.02*s]}
    let k=1;for(const s of[1,-1])k=Math.min(k,smooth(.0,.034,ell(x,y,z,[.039*s,.084,.106],[.026,.027,.03])));const m=ell(x,y,z,[0,-.03,.1],[.029,.055,.066]);
    if(m<.004)return[.07,.012,.012];const mk=smooth(.004,.035,m);return[lerp(.17,.66,k*.8+.2*mk)*lerp(.55,1,mk)*n,lerp(.1,.62,k)*lerp(.4,1,mk)*n,lerp(.12,.57,k)*lerp(.42,1,mk)*n]},2)}
function eyeTex(){const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');{const g=x.createRadialGradient(64,64,16,64,64,46);g.addColorStop(0,'#cfc6ac');g.addColorStop(.55,'#a8927a');g.addColorStop(1,'#5a2f28');x.fillStyle=g;x.fillRect(0,0,256,128)}x.strokeStyle='rgba(150,30,25,.5)';x.lineWidth=1;const r=RNG(4);for(let i=0;i<46;i++){let a=r.r(0,256),b=r.r(20,108);x.beginPath();x.moveTo(a,b);for(let j=0;j<5;j++){a+=r.r(-9,9);b+=r.r(-6,6);x.lineTo(a,b)}x.stroke()}
  x.fillStyle='#7f8a86';x.beginPath();x.ellipse(64,64,17,17,0,0,7);x.fill();x.strokeStyle='#2c322f';x.lineWidth=3;x.stroke();x.fillStyle='#000';x.beginPath();x.arc(64,64,5.5,0,7);x.fill();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}

const _memo={},once=(k,f)=>_memo[k]??=f();
class SeekerBody{
 constructor(){const root=this.root=new THREE.Group();const g=once('body',buildBody);this.bones=BONES.map(b=>{const o=new THREE.Bone();o.position.set(...RJ[b[0]]);return o});
  this.rest=BONES.map(b=>V3(...RJ[b[1]]).sub(V3(...RJ[b[0]])).normalize());
  const m=this.mesh=new THREE.SkinnedMesh(g,MAT.skin);this.bones.forEach(b=>m.add(b));const inv=BONES.map(b=>new THREE.Matrix4().makeTranslation(-RJ[b[0]][0],-RJ[b[0]][1],-RJ[b[0]][2]));
  m.bind(new THREE.Skeleton(this.bones,inv),new THREE.Matrix4());m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;root.add(m);
  const head=this.head=new THREE.Group(),hm=new THREE.Mesh(once('head',buildHead),MAT.skin);hm.castShadow=true;head.add(hm);root.add(head);
  const em=this.eyeMat=patch(new THREE.MeshStandardMaterial({map:once('eye',eyeTex),roughness:.12,emissive:0xffffff,emissiveIntensity:0}),{grime:0});em.emissiveMap=em.map;
  this.eyes=[1,-1].map(s=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.0265,24,16),em);e.position.set(.039*s,.086,.079);head.add(e);return e});
  const T=new Geo(),tc=new THREE.Color(.72,.66,.5);for(let r=0;r<2;r++)for(let i=0;i<7;i++){const a=(i-3)*.27;T.add(new THREE.SphereGeometry(1,8,6).scale(.0036,.0068,.003),M4(Math.sin(a)*.027,r?-.074:.013,.062+Math.cos(a)*.03-(r?.004:0),a),tc)}
  const tm=new THREE.Mesh(T.build(),MAT.plain);head.add(tm);
  const gc=once('hc',()=>buildHand(.13,.5)),gw=once('hw',()=>buildHand(.62,.9));this.hands=[1,-1].map(s=>{const h=new THREE.Group(),a=new THREE.Mesh(gc,MAT.skin),b=new THREE.Mesh(gw,MAT.skin);a.castShadow=b.castShadow=true;h.add(a,b);h.scale.x=s;h.a=a;h.b=b;root.add(h);return h});
  // braids: two hanging chains of plaited knots, each tied with a red ribbon
  const bg=new THREE.SphereGeometry(1,12,9);{const P=bg.attributes.position,C=[];for(let i=0;i<P.count;i++){const v=.75+.45*Math.sin(P.getX(i)*14+P.getY(i)*9);C.push(.045*v,.033*v,.025*v)}bg.setAttribute('color',new THREE.Float32BufferAttribute(C,3))}
  this.nk=20;this.br=new THREE.InstancedMesh(bg,MAT.cloth,this.nk*2);this.br.frustumCulled=false;this.br.castShadow=true;
  const rg=new Geo(),rc=new THREE.Color(.42,.02,.02);for(const s of[1,-1]){rg.add(new THREE.SphereGeometry(1,10,8).scale(.032,.018,.01),M4(.028*s,0,0,0,0,.45*s),rc);rg.add(new THREE.SphereGeometry(1,8,6).scale(.008,.05,.004),M4(.014*s,-.045,0,0,0,.25*s),rc)}
  const bow=rg.build();this.bows=[0,1].map(()=>{const b=new THREE.Mesh(bow,MAT.cloth);b.castShadow=true;return b});
  const jg=colorize(new THREE.SphereGeometry(.036,14,10),()=>[.5,.47,.43],3);const ht=new Geo();for(let i=0;i<6;i++)ht.add(new THREE.CylinderGeometry(.062*(1-(i+1)/6)+.001,.062*(1-i/6),.036,18,1,true),M4(0,.018+i*.035,0),new THREE.Color(i%2?'#cfa032':'#3f74a8'));this.hat=new THREE.Mesh(ht.build(),MAT.plain);this.hat.position.set(.015,.232,-.012);this.hat.rotation.set(-.08,0,-.14);this.hat.castShadow=true;this.hat.visible=false;head.add(this.hat);this.el=[0,1].map(()=>{const e=new THREE.Mesh(jg,MAT.skin);e.castShadow=true;root.add(e);return e});
  this.world=new THREE.Group();this.world.add(this.br,...this.bows);this.ch=[0,1].map(()=>Array.from({length:7},()=>({p:V3(),q:V3()})));this.chInit=false;
  this.p={cover:1,reach:0,bend:0,spd:0,tilt:0,nod:0,ph:0,look:0,lookY:0,run:0};this.t=0;this.acc=0}
 setBone(i,a,b,par){const o=this.bones[i];o.position.copy(a);_v1.copy(b).sub(a).normalize();if(par!=null){const pq=this.bones[par].quaternion;_v2.copy(this.rest[i]).applyQuaternion(pq);o.quaternion.setFromUnitVectors(_v2,_v1).multiply(pq)}else o.quaternion.setFromUnitVectors(this.rest[i],_v1)}
 ik(a,t,l1,l2,pole){const d=V3().copy(t).sub(a);let L=d.length();const m=(l1+l2)*.998;if(L>m){d.multiplyScalar(m/L);L=m;t.copy(a).add(d)}d.divideScalar(L);const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(l1*l1-x*x,0)),n=V3().copy(pole).addScaledVector(d,-pole.dot(d)).normalize();return V3().copy(a).addScaledVector(d,x).addScaledVector(n,h)}
 // p.* are the pose controls. The pose is refreshed at a low, uneven rate, so it moves like badly cut film
 pose(dt,force){this.t+=dt;const p=this.p;p.ph+=dt*p.spd/(p.run>.5?1.15:.78)*Math.PI;this.acc+=dt;if(!force&&this.acc<(p.run>.5?.045:.075))return this.hair(dt);this.acc=0;const t=this.t,ph=p.ph,mv=clamp(p.spd/1.2),st=lerp(.27,.52,p.run)*mv;
  const cr=p.crawl||0,lean=lerp(lerp(.05,.42,p.run*mv)+p.bend*1.12+p.cover*.10,1.36,cr),hipY=lerp(1.28-.035*mv-Math.abs(Math.sin(ph))*.035*mv-p.bend*.16-p.run*mv*.1,.70+.05*Math.sin(ph*2),cr);
  const hip=V3(Math.sin(ph)*.025*mv,hipY,-p.bend*.24),R=(y,z)=>{const c=Math.cos(lean),s=Math.sin(lean);return V3(0,y*c-z*s,y*s+z*c)};
  const tw=Math.sin(ph)*.12*mv+Math.sin(t*.7)*.02,j=(k,e=0)=>{const o=RJ[k],v=R(o[1]-1.28,o[2]);const x=o[0]*Math.cos(tw)+0,z=-o[0]*Math.sin(tw);return V3(x+hip.x,v.y+hip.y,v.z+hip.z+z+e)};
  const waist=j('waist'),nb=j('nb'),hd=V3().copy(nb).add(V3(p.tilt*.05,lerp(.165-.03*p.run-.05*p.bend,.085,cr),lerp(.035+lean*.05,.15,cr)));
  this.setBone(0,hip,waist);this.setBone(1,waist,nb);this.setBone(2,nb,hd);
  for(const s of[1,-1]){const L=s>0,q=ph+(L?0:Math.PI),A=j(L?'tL':'tR'),F=V3(.1*s+.02*s*p.bend+.2*s*cr,.09+Math.max(0,Math.sin(q))*lerp(lerp(.13,.3,p.run),.16,cr)*mv,Math.cos(q)*st*-lerp(1,.62,cr)-.02-.12*cr),K=this.ik(A,F,T1,T2,V3(.12*s,0,1).lerp(V3(1*s,.75,.3),cr)),i=L?7:10;
   this.setBone(i,A,K);this.setBone(i+1,K,F,i);this.setBone(i+2,F,V3(F.x+.01*s,F.y-.045+Math.max(0,-Math.sin(q))*0-.05*Math.max(0,Math.sin(q))*mv,F.z+.17));
   const S=j(L?'sL':'sR'),jit=Math.sin(t*23+s)*.012*p.reach;
   const W=V3(.33*s,.86+hip.y-1.28+.02*Math.sin(t*1.3+s),.06+Math.cos(q)*.2*mv+lean*.5);W.lerp(V3(.21*s+jit,nb.y-.12+Math.sin(q)*.12+jit,nb.z+.72+Math.cos(q)*.1),p.reach);W.lerp(V3(hd.x+.047*s,hd.y-.012,hd.z+.158),p.cover);W.lerp(V3(.4*s,.07+Math.max(0,-Math.sin(q))*.2*mv,nb.z+.26-Math.cos(q)*.36*mv),cr);
   const E=this.ik(S,W,L1,L2,V3().set(.9*s,-.6,.1-.9*(1-p.cover)).lerp(V3(1*s,-.9,-.05),p.cover).lerp(V3(1*s,.95,-.25),cr));const i2=L?3:5;this.setBone(i2,S,E);this.setBone(i2+1,E,W,i2);
   this.el[L?0:1].position.copy(E);const h=this.hands[L?0:1];h.a.visible=p.cover>.6;h.b.visible=!h.a.visible;h.position.copy(W);
   const fd=V3().copy(W).sub(E).normalize();let Y,Z;if(h.a.visible){Y=V3(.10*s,-1,.06).normalize();Z=V3(0,0,-1)}else if(cr>.5){Y=V3(-.25*s,.18,-1).normalize();Z=V3(0,-1,0)}else{Y=fd.negate();Z=p.reach>.4?V3(-.15*s,-1,.25):V3(-s,0,.25)}
   Z.addScaledVector(Y,-Z.dot(Y)).normalize();const X=V3().crossVectors(Y,Z);if(!h.a.visible||1){}_m.makeBasis(X,Y,Z);h.quaternion.setFromRotationMatrix(_m)}
  this.head.position.copy(hd);this.head.rotation.set(p.nod+.08*p.cover+p.lookY-p.run*.12+p.bend*.1,p.look,p.tilt+Math.sin(t*2.2)*.01,'YXZ');if(p.cover<.4&&Math.sin(t*1.7)*Math.sin(t*2.9)>.72)this.head.rotation.z+=Math.sin(t*50)*.09;
  this.hair(dt)}
 hair(dt){this.root.updateWorldMatrix(true,true);const sc=this.root.scale.x;for(let k=0;k<2;k++){const s=k?-1:1,c=this.ch[k],a=this.head.localToWorld(V3(.088*s,.03,-.035)),L=.115*sc;
   if(!this.chInit)c.forEach((n,i)=>{n.p.copy(a);n.p.y-=i*L;n.q.copy(n.p)});c[0].p.copy(a);const st=Math.min(dt,.033);
   for(let i=1;i<7;i++){const n=c[i];_v1.copy(n.p).sub(n.q).multiplyScalar(.965);n.q.copy(n.p);n.p.add(_v1);n.p.y-=9.8*st*st*1.3}
   const ax=_v2.copy(this.root.position);for(let it=0;it<5;it++)for(let i=1;i<7;i++){const n=c[i],q=c[i-1];_v1.copy(n.p).sub(q.p);const l=_v1.length()||1;_v1.multiplyScalar((l-L)/l);if(i===1)n.p.sub(_v1);else{n.p.addScaledVector(_v1,-.5);q.p.addScaledVector(_v1,.5)}
     const dx=n.p.x-ax.x,dz=n.p.z-ax.z,h=Math.hypot(dx,dz),r=.15*sc;if(h<r&&h>1e-4){n.p.x=ax.x+dx/h*r;n.p.z=ax.z+dz/h*r}}
   c[0].p.copy(a);for(let i=0;i<this.nk;i++){const u=i/(this.nk-1)*5.99,b=u|0,f=u-b,A=c[b].p,B=c[b+1].p;_v1.lerpVectors(A,B,f);_v3.copy(B).sub(A).normalize();_q.setFromUnitVectors(_dn,_v3);const w=lerp(.031,.016,i/this.nk)*sc;_m.compose(_v1,_q.multiply(_q2.setFromAxisAngle(_up,(i%2)*1.1)),_v4.set(w*1.15,.027*sc,w*.85));this.br.setMatrixAt(k*this.nk+i,_m)}
   this.bows[k].position.copy(c[6].p);this.bows[k].scale.setScalar(sc);this.bows[k].quaternion.copy(this.root.quaternion)}
  this.chInit=true;this.br.instanceMatrix.needsUpdate=true}
}
const _v1=V3(),_v2=V3(),_v3=V3(),_v4=V3(),_m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_up=V3(0,1,0),_dn=V3(0,-1,0);

/* ---------- behaviour ----------
   count: stands at a wall, hands over its eyes, counting. Harmless unless touched; running nearby makes it skip numbers.
   turn: "ready or not". roam / investigate / chase / search / check (a wardrobe): seeking. Then it counts again. */
class Seeker{
 constructor(){this.body=new SeekerBody();this.pos=this.body.root.position;this.yaw=0;this.state='off';this.tm=0;this.det=0;this.path=null;this.show(false);this.dir=V3();this.lastSeen=V3();this.speed=0;this.stepT=0;this.n=60;this.nT=0;this.seekT=0;this.wp=V3();this.fT=0;this.lostT=0;this.wander=null}
 show(v){this.body.root.visible=this.body.world.visible=v;this.vis=v}
 place(x,z,yaw){this.pos.set(x,G.level.floorY(x,z),z);this.yaw=yaw??this.yaw;this.body.root.rotation.y=this.yaw;this.body.chInit=false}
 off(){this.state='off';this.show(false);this.det=0;this.voice?.stop()}
 say(t,o={}){this.voice?.stop(.05);const occ=G.level.los(this.pos.x,this.pos.z,G.pl.pos.x,G.pl.pos.z)?9000:1500;this.voice=AU.say(t,{pos:V3(this.pos.x,1.9,this.pos.z),f0:o.f0??212,rate:o.rate??.86,r:o.r??1,lp:occ,vol:o.vol??1.5,wet:.8,ref:3,roll:.9,sing:.18})}
 // pick a wall far from the player and start counting
 startCount(from,near){const L=G.level,P=G.pl.pos,f=L.flow(P.x,P.z),c=L.wallSpots.filter(s=>{const d=f[s.i]*CS;return d>(near?.[0]??17)&&d<(near?.[1]??34)&&!L.blk[s.i]&&!L.los(s.x,s.z,P.x,P.z)});const s=(c.length?c:L.wallSpots.filter(s=>f[s.i]*CS>12&&f[s.i]<9999))[0+Math.floor(Math.random()*(c.length||1))]||L.wallSpots[0];
  this.place(s.x+s.nx*.42,s.z+s.nz*.42,Math.atan2(-s.nx,-s.nz));this.show(true);this.state='count';this.n=from;this.nT=0;this.tm=0;this.det=0;this.body.p.cover=1;this.body.p.reach=0;this.body.p.run=0;this.body.p.spd=0;this.speed=0;G.caption(null)}
 hear(x,z,r){if(this.state==='off'||this.state==='grab'||this.frozen||G.pl.fly)return;const d=Math.hypot(x-this.pos.x,z-this.pos.z);
  if(this.state==='count'){if(r>9&&d<r*1.1&&this.skipT<=0){this.skipT=5;const j=4+Math.floor(Math.random()*7);this.n=Math.min(98,this.n+j);G.hint('It heard you. It skipped ahead.',2.6)}return}
  if(['roam','investigate','search'].includes(this.state)){const L=G.level,f=this.ff;const pd=L.los(this.pos.x,this.pos.z,x,z)?d:d*1.45;if(pd<r){if(this.state!=='investigate')AU.sfx('growl',{pos:V3(this.pos.x,1.8,this.pos.z),vol:.5,rate:1.2});this.state='investigate';this.goal(x,z);this.tm=0}}}
 goal(x,z){this.gx=x;this.gz=z;this.ff=G.level.flow(x,z);this.fT=0;this.wpT=0}
 sees(){const P=G.pl,dx=P.pos.x-this.pos.x,dz=P.pos.z-this.pos.z,d=Math.hypot(dx,dz);if(P.hidden||unseen())return 0;const li=G.level.lightAt(P.pos.x,P.pos.z),R=(5.5+11*clamp(li*1.3)+(P.lamp?5:0))*(P.crouch?.62:1)*DIFF[G.diff].see;if(d>R)return 0;
  const a=Math.abs(angDiff(Math.atan2(dx,dz),this.yaw+this.body.p.look));if(a>(d<2.4?2.4:1.15))return 0;if(!G.level.los(this.pos.x,this.pos.z,P.pos.x,P.pos.z,P.crouch))return 0;return clamp(1.15-d/R,.15,1)}
 startSeek(){if(this.state==='turn'){this.visited=false;this.hideT=0;this.hideAt=6+Math.random()*9}this.state='roam';this.seekT=0;this.wander=null;this.ff=null}
 update(dt){const B=this.body,p=B.p,P=G.pl,L=G.level;if(this.state==='off')return;this.tm+=dt;this.skipT=(this.skipT||0)-dt;const dx=P.pos.x-this.pos.x,dz=P.pos.z-this.pos.z,dist=this.dist=Math.hypot(dx,dz),df=DIFF[G.diff];let sp=0,face=null,cover=0,reach=0,bend=0,run=0,look=0;
  if(this.frozen){this.anim(dt,this.fz||{});return}
  const seen=['count','turn','grab','check','scene'].includes(this.state)?0:this.sees();
  switch(this.state){
  case'scene':{const s=this.sc||{};this.anim(dt,s);return}
  case'count':{cover=1;this.nT-=dt;if(this.nT<=0){if(this.n>100){this.state='turn';this.tm=0;this.said=0;break}const k=Math.floor(this.n);this.say(numWords(k),{f0:205+(k%10)*2});G.caption(numWords(k)+'…',clamp(1.15-dist/40,.3,1));p.nod=.12;this.n++;this.nT=k===100?1.6:1.42*df.count}
   if(dist<1.05&&!P.hidden&&!unseen()){this.state='grab';G.caught('touched');return}break}
  case'turn':{cover=this.tm<1.5?1:0;if(!this.said&&this.tm>.25){this.said=1;this.say('ready or not',{f0:190,rate:.74,vol:1.9});G.caption('READY OR NOT',1)}if(this.said===1&&this.tm>2.1){this.said=2;this.say('here i come',{f0:170,rate:.7,vol:2});G.caption('HERE I COME',1);G.lampSurge()}
   if(this.tm>1.8)face=this.yaw+(this.tm>1.8&&this.tm<3?2.2*dt/.35*4:0);if(this.tm>3.6)this.startSeek();break}
  case'roam':{this.seekT+=dt;if((this.vt=(this.vt??5)-dt)<=0){this.vt=7+Math.random()*7;const w=['olly','where are you','sorry','marnie','come out','i hear you'][Math.random()*6|0];this.say(w,{f0:172,rate:.76,vol:1.25});if(dist<26)G.caption(w+(w==='where are you'?'?':'…'),clamp(.75-dist/34,.12,.6))}sp=df.roam*(1+G.ch*.022);if(!this.wander||L.dist(this.pos,this.wander)<1.2||this.tm>16){this.tm=0;const f=L.flow(P.pos.x,P.pos.z),bias=P.hidden?.35:.62,o=L.cells;let best=null,bs=-1e9;for(let i=0;i<26;i++){const c=o[Math.floor(Math.random()*o.length)],pd=f[c]*CS;if(pd>900)continue;const x=(c%L.W+.5)*CS,z=((c/L.W|0)+.5)*CS,s=-Math.abs(pd-lerp(16,5,bias*Math.min(1,this.seekT/40)))*bias+Math.random()*9-Math.hypot(x-this.pos.x,z-this.pos.z)*.12;if(s>bs){bs=s;best={x,z}}}if(best){this.wander=best;this.goal(best.x,best.z)}}
   look=Math.sin(this.tm*1.1)*.75;
   // stay hidden long enough and it comes to look in your part of the building
   if(P.hidden&&!this.visited&&(this.hideT=(this.hideT||0)+dt)>(this.hideAt||9)){this.visited=true;this.lastSeen.copy(P.pos);this.state='search';this.tm=-6;this.sN=0;this.pickCheck();break}
   if(this.seekT>df.seek){this.voice?.stop();G.hint('It has gone back to counting.',3);AU.sfx('zap',{vol:.3});this.startCount(df.from+Math.floor(Math.random()*6));return}break}
  case'investigate':{sp=df.roam*1.45;this.seekT+=dt;if(L.dist(this.pos,{x:this.gx,z:this.gz})<1.1||this.tm>14){this.state='search';this.tm=0;this.lastSeen.set(this.gx,0,this.gz);this.sN=0;this.pickCheck()}break}
  case'chase':{run=1;reach=clamp(1.6-dist*.28,.15,1);this.wind=(this.wind||0)-dt;sp=this.wind>0?0:(df.chase+G.ch*.032)*(dist>13?1.08:1)*(this.crw&&dist>3.4?1.05:1);const vis=!P.hidden&&L.los(this.pos.x,this.pos.z,P.pos.x,P.pos.z,P.crouch);
   if(vis){this.lostT=0;this.lastSeen.copy(P.pos);if(dist<7)this.direct=true;else{this.direct=false;if((this.fT-=dt)<=0){this.goal(P.pos.x,P.pos.z);this.fT=.35}}}
   else{this.direct=false;this.lostT+=dt;if(this.lostT<1.5&&!P.hidden)this.lastSeen.copy(P.pos);if((this.fT-=dt)<=0){this.goal(this.lastSeen.x,this.lastSeen.z);this.fT=.5}
    if(P.hidden&&P.sawHide){if(dist<1.7){this.state='grab';G.caught('dragged');return}this.lastSeen.copy(P.pos);this.lostT=0}
    if(this.lostT>df.lose||(this.lostT>1.5&&L.dist(this.pos,this.lastSeen)<1)){this.state='search';this.tm=0;this.sN=0;this.pickCheck();G.onLost()}}
   if(this.wind<=0&&dist<.95&&!P.hidden&&!unseen()){this.state='grab';G.caught('chase');return}if(unseen()&&this.lostT>1){this.startSeek()}break}
  case'search':{sp=df.roam*1.25;this.seekT+=dt*.6;look=Math.sin(this.tm*2.2)*1;if(this.chk){if(L.dist(this.pos,this.chk.stand)<.55){this.state='check';this.tm=0;this.bt=0;this.warned=0;break}}else if(!this.wander||L.dist(this.pos,this.wander)<1){const a=Math.random()*TAU,r=2+Math.random()*5,x=this.lastSeen.x+Math.cos(a)*r,z=this.lastSeen.z+Math.sin(a)*r;if(L.free(x,z)){this.wander={x,z};this.goal(x,z)}}
   if(this.tm>11){this.chk=null;this.startSeek()}break}
  case'check':{const w=this.chk;face=Math.atan2(w.x-this.pos.x,w.z-this.pos.z);bend=smooth(.6,1.8,this.tm)*smooth(5.4,4.6,this.tm)*(w.low?1.02:w.car?.85:.62);look=Math.sin(this.tm*3)*.12;const inside=P.hidden===w;if(!this.warned&&this.tm>.4){this.warned=1;AU.sfx('creak',{pos:V3(w.x,1.2,w.z),vol:.7});if(inside)G.hint('Hold '+kn('breath')+'. Do not breathe.',4)}
   if(inside&&this.tm>1.5&&this.tm<5){if(!P.breath)this.bt+=dt;if(this.bt>.75*df.mercy){this.state='grab';G.caught('breath');return}}
   if(this.tm>5.6){this.chk=null;this.state='search';this.tm=5;this.wander=null;if(inside)G.stat.close++}break}}
  // sight builds suspicion; suspicion becomes a chase
  if(seen&&this.state!=='chase'){this.det+=dt*seen*(dist<5?3:1.45)*df.see;if(this.det>=1){this.state='chase';this.crw=G.ch>=3&&Math.random()<.65;this.wind=.35+.55*df.mercy;this.det=1;this.lostT=0;this.fT=0;this.chk=null;this.lastSeen.copy(P.pos);AU.sfx('shriek',{pos:V3(this.pos.x,1.9,this.pos.z),vol:1.3,ref:4});AU.sfx('sting',{vol:.6});G.onChase()}}else if(this.state!=='chase')this.det=Math.max(0,this.det-dt*.35);
  if(this.state==='chase'&&this.wind>0){face=Math.atan2(dx,dz);reach=.55;run=.2}
  if(sp>0&&this.ff)this.move(sp,dt);else this.speed=damp(this.speed,0,8,dt);
  if(face!=null)this.yaw+=clamp(angDiff(face,this.yaw),-6*dt,6*dt);
  if((seen||this.state==='chase')&&dist<12)look=clamp(angDiff(Math.atan2(dx,dz),this.yaw),-1.1,1.1);
  const crawl=this.state==='chase'&&this.crw&&this.wind<=0&&dist>3.4?1:0;this.anim(dt,{cover,reach:crawl?0:reach,bend,run,look,crawl})}
 pickCheck(){const L=G.level,P=G.pl;this.wander=null;this.chk=null;const c=L.hides.map(h=>[h,Math.hypot(h.x-this.lastSeen.x,h.z-this.lastSeen.z)]).filter(a=>a[1]<9).sort((a,b)=>a[1]-b[1]);if(c.length&&Math.random()<DIFF[G.diff].check){const h=P.hidden&&Math.random()<.65&&c.find(a=>a[0]===P.hidden)?P.hidden:c[Math.floor(Math.random()*Math.min(2,c.length))][0];this.chk=h;this.goal(h.stand.x,h.stand.z)}}
 move(sp,dt){const L=G.level,P=G.pl;let tx,tz;if(this.state==='chase'&&this.direct){tx=P.pos.x;tz=P.pos.z}else{if((this.wpT-=dt)<=0||L.dist(this.pos,this.wp)<.25){this.wpT=.18;L.steer(this.pos,this.ff,this.wp,this.gx,this.gz)}tx=this.wp.x;tz=this.wp.z}
  const a=Math.atan2(tx-this.pos.x,tz-this.pos.z),da=angDiff(a,this.yaw),tr=(this.state==='chase'?8:4)*dt;this.yaw+=clamp(da,-tr,tr);const v=sp*clamp(1.25-Math.abs(da)*.5,.25,1);this.speed=damp(this.speed,v,this.state==='chase'?3.5:5,dt);
  const l=Math.hypot(tx-this.pos.x,tz-this.pos.z)||1,s=Math.min(this.speed*dt,l);this.pos.x+=(tx-this.pos.x)/l*s;this.pos.z+=(tz-this.pos.z)/l*s;L.collide(this.pos,.24,true);
  if(this.ox!=null&&Math.hypot(this.pos.x-this.ox,this.pos.z-this.oz)<sp*dt*.15){this.stk=(this.stk||0)+dt;if(this.stk>.9){this.stk=0;const c=L.nearOpen(this.pos.x,this.pos.z);this.pos.x=c.x;this.pos.z=c.z;this.wander=null;this.wpT=0}}else this.stk=0;this.ox=this.pos.x;this.oz=this.pos.z;
  this.stepT+=this.speed*dt;const sl=this.state==='chase'?(this.crw?.62:1.15):.78;if(this.stepT>sl){this.stepT-=sl;const occ=L.los(this.pos.x,this.pos.z,P.pos.x,P.pos.z)?6000:900;AU.sfx('stomp',{pos:V3(this.pos.x,.1,this.pos.z),vol:this.state==='chase'?1.25:.75,rate:.9+Math.random()*.2,lp:occ,ref:2.4});if(L.wet(this.pos.x,this.pos.z))AU.sfx('step2',{pos:V3(this.pos.x,.1,this.pos.z),vol:.7,rate:.7,lp:occ});if(this.dist<9)G.shake=Math.max(G.shake,(1-this.dist/9)*(this.state==='chase'?.5:.2))}}
 anim(dt,o){const p=this.body.p;const k=o.k??1;p.cover=damp(p.cover,o.cover||0,(o.cover?4:6)*k,dt);p.reach=damp(p.reach,o.reach||0,5,dt);p.bend=damp(p.bend,o.bend||0,4,dt);p.run=damp(p.run,o.run||0,5,dt);p.look=damp(p.look,o.look||0,5,dt);p.lookY=damp(p.lookY,o.lookY||0,5,dt);p.crawl=damp(p.crawl||0,o.crawl||0,5,dt);p.tilt=damp(p.tilt,o.tilt??(this.det>.1&&this.state!=='chase'?.42*this.det:0),3,dt);p.nod=damp(p.nod,0,4,dt);p.spd=o.spd??this.speed;
  const y=G.level.floorY(this.pos.x,this.pos.z);this.pos.y=damp(this.pos.y,y,10,dt);this.body.root.rotation.y=this.yaw;this.body.eyeMat.emissiveIntensity=(o.eye??(.12+(G.pl.lamp?.5:0)*(1-p.cover)))*.5;this.body.pose(dt)}
}
const angDiff=(a,b)=>{let d=(a-b)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
const DIFF={story:{see:.7,roam:1.35,chase:3.35,seek:34,lose:2.4,count:1.15,from:58,mercy:2.2,check:.4},standard:{see:1,roam:1.7,chase:3.95,seek:48,lose:3.6,count:1,from:69,mercy:1.2,check:.7},nightmare:{see:1.3,roam:2.1,chase:4.45,seek:75,lose:5,count:.85,from:80,mercy:.7,check:.95}};
