// ---------- damage and collapse ----------
// A building is one mesh until it dies. Then its triangles are cut small, gathered into chunks, and each chunk falls,
// spins and comes to rest on its own. All of that motion is worked out in the vertex shader from one clock per building.
const XM=[];
// a copy of a shared surface with its own damage and collapse values; it reuses the same compiled program
function ownMat(base,u,brk){const m=new THREE.MeshStandardMaterial();const ud=base.userData;base.userData={};m.copy(base);base.userData=ud;m.userData={em:1};m.defines={...base.defines};if(brk)m.defines.BREAK='';patch(m,{...base._o,u:{...(base._o.u||{}),...u}});m._b=base;XM.push(m);return m}
const Ruin={L:[],W:[],J:[],cache:{},rings:[],
 // how each kind goes down. top: chunks that lean over as one piece before they break; T: seconds that takes
 K:{hangar:{T:0,sp:3,pop:2,heap:2.6,dly:.05,s:3.4},bunker:{T:0,sp:3.4,pop:3,heap:2.4,dly:.05,s:3},depot:{T:0,sp:17,pop:19,heap:1.2,dly:0,s:2.6,fire:1},tower:{T:2.5,sp:2.6,pop:2,heap:.6,dly:0,s:2.4,top:()=>1},
  radar:{T:2.1,sp:2.8,pop:3,heap:1.6,dly:.04,s:2.6,top:(x,y)=>y>5.6},satdish:{T:1.9,sp:2.8,pop:3,heap:1.2,dly:.04,s:2.3,top:(x,y)=>y>3.4},cooling:{T:0,sp:5,pop:1,heap:4.2,dly:.024,s:3.2},
  stack:{T:3.6,sp:3.4,pop:2,heap:2.4,dly:.05,s:3.2,hx:-2.5,top:(x,y)=>x<-.6&&x>-7.4||y>13},reactor:{T:0,sp:5.5,pop:7,heap:3.4,dly:.05,s:3.6,fire:1},barracks:{T:0,sp:3,pop:2,heap:2.4,dly:.07,s:2.8},
  workshop:{T:0,sp:4.5,pop:5,heap:1.5,dly:.04,s:2.8,fire:1},hall:{T:0,sp:4,pop:4,heap:3,dly:.055,s:3.6},shelter:{T:0,sp:9,pop:9,heap:.7,dly:0,s:1.5},gen:{T:0,sp:11,pop:11,heap:.5,dly:0,s:1.1,fire:1},truck:{T:0,sp:9,pop:10,heap:.7,dly:0,s:1.5,fire:1}},
 cut(e){const K=this.K[e.k],root=e.m;root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),out={},ck=root.getObjectByName('dish')||K.nc?null:e.k;if(ck&&this.cache[ck])return this.cache[ck];
  const A=v3(),B=v3(),C=v3(),nm=new THREE.Matrix3(),M=new THREE.Matrix4(),lim=K.s*1.15,cells=new Map();
  root.traverse(o=>{if(!o.isMesh||o.userData.ao)return;const base=o.material._b||o.material,key=base===MAT.conc||base===MAT.stone||base===MAT.wall?'conc':base===MAT.std||base===MAT.veh||base===MAT.air?'std':null;if(!key)return;M.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(M);const g=o.geometry,P0=g.attributes.position,N0=g.attributes.normal,C0=g.attributes.color,O=out[key]=out[key]||{base:base===MAT.wall?MAT.conc:base,p:[],n:[],c:[],id:[]};
   for(let i=0;i<P0.count;i+=3){A.fromBufferAttribute(P0,i).applyMatrix4(M);B.fromBufferAttribute(P0,i+1).applyMatrix4(M);C.fromBufferAttribute(P0,i+2).applyMatrix4(M);const n=v3(N0.getX(i),N0.getY(i),N0.getZ(i)).add(TMP.set(N0.getX(i+1),N0.getY(i+1),N0.getZ(i+1))).applyMatrix3(nm).normalize(),r=C0.getX(i),gg=C0.getY(i),b=C0.getZ(i);
    const st=[[A.x,A.y,A.z,B.x,B.y,B.z,C.x,C.y,C.z,0]];while(st.length){const t=st.pop(),d=(a,b)=>hypot(t[a]-t[b],t[a+1]-t[b+1],t[a+2]-t[b+2]),l0=d(0,3),l1=d(3,6),l2=d(6,0),mx=max(l0,l1,l2);
     if(mx>lim&&t[9]<7){const a=mx===l0?0:mx===l1?3:6,b2=(a+3)%9,c2=(a+6)%9,m=[(t[a]+t[b2])/2,(t[a+1]+t[b2+1])/2,(t[a+2]+t[b2+2])/2],V=q=>[t[q],t[q+1],t[q+2]];st.push([...V(a),...m,...V(c2),t[9]+1],[...m,...V(b2),...V(c2),t[9]+1]);continue}
     const x=(t[0]+t[3]+t[6])/3,y=(t[1]+t[4]+t[7])/3,z=(t[2]+t[5]+t[8])/3,s=K.s,k=floor(x/s+.4*sin(y*1.3+z*.7))+'|'+floor(y/s+.4*sin(x*1.1-z*.9))+'|'+floor(z/s+.4*sin(x*.8+y*1.6));let q=cells.get(k);if(!q)cells.set(k,q={x:0,y:0,z:0,n:0,r:[random(),random(),random()]});q.x+=x;q.y+=y;q.z+=z;q.n++;
     O.p.push(t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8]);for(let j=0;j<3;j++){O.n.push(n.x,n.y,n.z);O.c.push(r,gg,b)}O.id.push(q)}}});
  const res=[];for(const k in out){const O=out[k],n=O.p.length/3,pv=new Float32Array(n*3),rn=new Float32Array(n*4);O.id.forEach((q,i)=>{const x=q.x/q.n,y=q.y/q.n,z=q.z/q.n,w=K.top&&K.top(x,y,z)?1:0;for(let j=0;j<3;j++){const v=i*3+j;pv[v*3]=x;pv[v*3+1]=y;pv[v*3+2]=z;rn[v*4]=q.r[0];rn[v*4+1]=q.r[1];rn[v*4+2]=q.r[2];rn[v*4+3]=w}});
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(O.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(O.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(O.c,3));g.setAttribute('aPv',new THREE.BufferAttribute(pv,3));g.setAttribute('aRn',new THREE.BufferAttribute(rn,4));g.computeBoundingSphere();g.boundingSphere.radius*=2;res.push([O.base,g])}
  if(ck)this.cache[ck]=res;else for(const q of res)(this.tmp=this.tmp||[]).push(q[1]);return res},
 uni(){return{uDmg:{value:0},uBr:{value:0},uB0:{value:new THREE.Vector4()},uB1:{value:new THREE.Vector4(1,1,16,0)},uB2:{value:new THREE.Vector2()}}},
 depth(u){const m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});m.defines={BREAK:''};m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=BRK_V+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbrk(position);transformed=bP;')};m.customProgramCacheKey=()=>'emdep';return m},
 // soot and holes grow as a building or vehicle is worn down
 wound(e,d){if(!e.m)return;if(!e.ud){if(d<=0)return;e.ud=this.uni();e.m.traverse(o=>{if(o.isMesh&&o.material&&o.material._o&&!o.material._b)o.material=ownMat(o.material,e.ud)})}e.ud.uDmg.value=d},
 fall(e){const K=this.K[e.k]||this.K.bunker,parts=this.cut(e),u=this.uni(),a=random()*TAU,g=new THREE.Group();u.uDmg.value=e.ud?e.ud.uDmg.value:.3;u.uB0.value.set(K.T,a,K.sp,K.pop);u.uB1.value.set(max(4,e.r*1.1),K.heap,17,K.dly);u.uB2.value.set(K.hx||0,0);const dm=this.depth(u);
  for(const[base,geo]of parts){const q=new THREE.Mesh(geo,ownMat(base,u,1));q.castShadow=q.receiveShadow=true;q.customDepthMaterial=dm;g.add(q)}g.position.copy(e.m.position);g.rotation.copy(e.m.rotation);Gfx.scene.remove(e.m);e.m=g;Gfx.scene.add(g);
  const y=e.top||8,R={e,u,K,t:0,a:a+e.m.rotation.y,y,n:0,hit:0,pop:.12};
  if(e.d.bld&&e.r>6){const m=model('rubble');m.traverse(o=>{if(o.isMesh)o.material=MAT.burnt});m.scale.set(e.r*1.35,.01,e.r*1.35);g.add(m);R.rub=m}this.L.push(R);
  // the first blast: light, fire, glass and a ring of pressure over the ground
  const p=e.p.clone();Fx.boom(p.clone().setY(p.y+y*.35),K.fire?3.1:2.1);Fx.debris(p.clone().setY(p.y+y*.4),K.fire?3.2:2.2,'#7d766a');this.ring(p,e.r*(K.fire?6:4));for(let i=0;i<26;i++){const q=random()*TAU,s=e.r*.7;Fx.fire.emit(p.x+cos(q)*s,p.y+random()*y*.7,p.z+sin(q)*s,cos(q)*(6+random()*12),random()*9,sin(q)*(6+random()*12),.5+random()*.8,.14,.3,1.4,1.7,2,1,.6,16)}
  if(K.fire){for(let i=0;i<34;i++){const q=random()*TAU,s=random()*e.r*.8;Fx.fire.emit(p.x+cos(q)*s,p.y+2+random()*4,p.z+sin(q)*s,cos(q)*3,14+random()*24,sin(q)*3,1+random()*1.3,15,5,1.35,.5,.12,.55,.7,-3);Fx.smoke.emit(p.x+cos(q)*s,p.y+8,p.z+sin(q)*s,cos(q)*4,16+random()*18,sin(q)*4,3+random()*3,30,9,.035,.03,.03,.75,.5,-1)}Fx.light(p,34000)}
  Snd.fx('crumble',Fx.near(p)*1.2)},
 ring(p,r){let q=this.rings.find(q=>q.t>=1);if(!q){if(this.rings.length>5)return;const m=new THREE.Mesh(new THREE.RingGeometry(.72,1,48,1).rotateX(-HX),new THREE.ShaderMaterial({uniforms:{uA:{value:0},uC:{value:v3(1,.8,.6)}},vertexShader:'varying float v;void main(){v=length(position.xz);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float v;uniform float uA;uniform vec3 uC;void main(){float a=smoothstep(.72,.95,v)*smoothstep(1.,.96,v);gl_FragColor=vec4(uC*a*uA,a*uA*.5);}',transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor}));m.renderOrder=6;Gfx.scene.add(m);q={m,t:1};this.rings.push(q)}
  q.t=0;q.r=r;q.m.position.set(p.x,World.H(p.x,p.z)+.9,p.z);const c=World.T.dust;q.m.material.uniforms.uC.value.set(c[0]*1.7,c[1]*1.7,c[2]*1.7);q.m.visible=true},
 // dust rolling out along the ground
 wave(p,r,n=26){const c=World.T.dust;for(let i=0;i<n;i++){const a=i/n*TAU+random()*.3,v=r*(.7+random()*.7);Fx.smoke.emit(p.x+cos(a)*r*.4,p.y+1.2,p.z+sin(a)*r*.4,cos(a)*v,1.5+random()*3,sin(a)*v,2.4+random()*2.4,r*1.3+8,r*.35,c[0]*.85,c[1]*.85,c[2]*.85,.5,1.1,-.35)}},
 // aircraft that are shot down fall burning and blow up where they land
 drop(e,big){const w={m:e.m,p:e.p.clone(),v:e.v.clone(),r:e.r,big,t:0,sp:(random()<.5?-1:1)*(big?.35:4+random()*5),px:(random()-.5)*(big?.25:1.2),k:e.k};if(!big)w.v.y+=4;w.m.rotation.order='YXZ';this.W.push(w);return w},
 warm(){if(this.wm)return;const u=this.uni(),g=new THREE.BufferGeometry(),z=n=>new THREE.BufferAttribute(new Float32Array(n),n/3);for(const[k,n]of[['position',9],['normal',9],['color',9],['aPv',9],['aRn',12]])g.setAttribute(k,z(n));const G1=this.wm=new THREE.Group();for(const b of[MAT.std,MAT.conc]){const m=new THREE.Mesh(g,ownMat(b,u,1));m.castShadow=m.receiveShadow=true;m.customDepthMaterial=this.depth(u);m.frustumCulled=false;G1.add(m)}Gfx.scene.add(G1)},
 reset(){for(const w of this.J)Gfx.scene.remove(w.m);this.J=[];for(const w of this.W)Gfx.scene.remove(w.m);this.L=[];this.W=[];for(const g of this.tmp||[])g.dispose();this.tmp=[];Gfx.pip=null;for(const m of XM)if(!this.wm||!this.wm.children.some(c=>c.material===m))m.dispose();for(const q of this.rings){q.t=1;q.m.visible=false}const k=this.wm?this.wm.children.map(c=>c.material):[];XM.length=0;XM.push(...k)},
 step(dt){for(const q of this.rings)if(q.t<1){q.t=min(1,q.t+dt*1.1);const s=q.r*(1-pow(1-q.t,2.4));q.m.scale.set(s,1,s);q.m.material.uniforms.uA.value=.55*(1-q.t)*(1-q.t);if(q.t>=1)q.m.visible=false}
  for(let i=this.L.length-1;i>=0;i--){const R=this.L[i],e=R.e,p=e.p,K=R.K,o=R.t;R.t+=dt;R.u.uBr.value=R.t;R.u.uDmg.value=min(.86,R.u.uDmg.value+dt*.22);if(R.rub){const s=ss(.5,2.6,R.t-K.T*.6);R.rub.scale.y=max(.01,s*max(2.2,e.r*.36))}
   // follow-up bangs inside, then the moment the weight reaches the ground
   R.pop-=dt;if(R.pop<=0&&R.n<(K.fire?8:5)){R.n++;R.pop=.18+random()*.55+R.n*.16;const a=random()*TAU,s=e.r*.7*random();Fx.boom(v3(p.x+cos(a)*s,p.y+random()*R.y*.6*(1-R.t*.2),p.z+sin(a)*s),.7+random()*(K.fire?1.1:.6))}
   const h=K.T?K.T:.75;if(!R.hit&&R.t>=h){R.hit=1;const q=p.clone();if(K.T){q.x+=sin(R.a)*R.y*.55;q.z+=cos(R.a)*R.y*.55;this.wave(q,e.r*.9+R.y*.25,30);Fx.scorch(q,e.r)}this.wave(p,e.r*1.15,34);this.ring(p,e.r*3.4);const n=Fx.near(p);Fx.shake=max(Fx.shake,n*n*1.1);Snd.fx('bigboom',n*n*.8)}
   if(K.T&&R.t<K.T&&random()<dt*24){const k=R.t/K.T,y=R.y*random();Fx.spark(TMP.set(p.x+sin(R.a)*y*k,p.y+y*(1-k*k),p.z+cos(R.a)*y*k),[2.4,1.2,.4],2)}
   if(R.t<3.4&&random()<dt*20){const c=World.T.dust,a=random()*TAU,s=e.r*random();Fx.smoke.emit(p.x+cos(a)*s,p.y+1+random()*5,p.z+sin(a)*s,cos(a)*5,2+random()*5,sin(a)*5,2+random()*2,e.r*1.4+6,5,c[0]*.8,c[1]*.8,c[2]*.8,.42,.7,-.5)}
   if(R.t>9)this.L.splice(i,1)}
  for(let i=this.W.length-1;i>=0;i--){const w=this.W[i],v=w.v;w.t+=dt;v.y-=(w.big?7:15)*dt;v.x*=1-dt*.12;v.z*=1-dt*.12;w.p.addScaledVector(v,dt);w.m.position.copy(w.p);w.m.rotation.z+=w.sp*dt;w.m.rotation.x+=w.px*dt;const g=World.H(w.p.x,w.p.z);if(random()<dt*(w.big?46:34)){const s=w.r*.5;Fx.smoke.emit(w.p.x+(random()-.5)*s,w.p.y+(random()-.5)*s*.4,w.p.z+(random()-.5)*s,0,2,0,1.6+random()*1.6,5+w.r*.9,1.6,.05,.045,.045,.6,.4,-.7);Fx.fire.emit(w.p.x+(random()-.5)*s,w.p.y,w.p.z+(random()-.5)*s,v.x*.3,v.y*.3,v.z*.3,.35+random()*.3,1,2.6+w.r*.25,2.4,1,.3,.9,.4)}
   if(w.big&&random()<dt*2.6)Fx.boom(v3(w.p.x+(random()-.5)*w.r*1.4,w.p.y+(random()-.5)*4,w.p.z+(random()-.5)*w.r*1.4),.9+random());
   if(w.p.y<g+(w.big?2:1)||w.t>14){Gfx.scene.remove(w.m);this.W.splice(i,1);const p=w.p.clone().setY(max(g,World.sea>-1e5?World.sea:g)+1),s=w.big?3.4:1.15;if(World.town)World.town.blast(p,w.big?30:9,w.big?200:34,1);for(const q of G.ents)if(q.team===0&&!q.dead&&(q.d.bld||q.k==='truck')&&hypot(q.p.x-p.x,q.p.z-p.z)<q.r+(w.big?22:4))hurt(q,w.big?60:14);Fx.boom(p,s);Fx.debris(p,s*1.3,'#26313a',v3(v.x,0,v.z));Fx.dust(p,s*1.6,World.T.dust);Fx.scorch(p,w.r*(w.big?1.5:1.1));if(w.big){this.ring(p,w.r*7);this.wave(p,w.r*1.5,34)}}}}};
const BRK_V=`
#ifdef BREAK
attribute vec3 aPv;attribute vec4 aRn;uniform float uBr;uniform vec4 uB0,uB1;uniform vec2 uB2;vec3 bP;mat3 bR;
mat3 rotAx(vec3 a,float t){float s=sin(t),c=cos(t),k=1.-c;return mat3(c+a.x*a.x*k,a.y*a.x*k+a.z*s,a.z*a.x*k-a.y*s,a.x*a.y*k-a.z*s,c+a.y*a.y*k,a.z*a.y*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,c+a.z*a.z*k);}
void brk(vec3 p){vec3 c=aPv,c0=c;mat3 A=mat3(1.);float dl;
 if(aRn.w>.5&&uB0.x>.01){float k=clamp(uBr/uB0.x,0.,1.);A=rotAx(vec3(cos(uB0.y),0.,-sin(uB0.y)),1.53*k*k*k);vec3 h=vec3(uB2.x,0.,uB2.y);c0=h+A*(c-h);dl=uB0.x+aRn.x*.12;}
 else dl=uB0.x*.35+c.y*uB1.w+aRn.x*.3*step(.001,uB1.w);
 float u=max(0.,uBr-dl);vec2 o=(c0.xz-uB2)/uB1.x+(aRn.yz-.5)*.7+.001;o/=max(.35,length(o));float vy=uB0.w*aRn.x*(aRn.w>.5?.7:1.),sp=uB0.z*(.25+aRn.y),g=uB1.z;
 float ry=aRn.w>.5?.25+aRn.z*1.1:max(.15,uB1.y*aRn.z*(1.-min(1.,length(c0.xz)/uB1.x)*.75));ry=min(ry,max(c0.y,.1));float tl=(vy+sqrt(max(0.,vy*vy+2.*g*(c0.y-ry))))/g,te=min(u,tl);
 float y=c0.y+vy*te-.5*g*te*te,sl=1.-exp(-max(0.,u-tl)*3.);bR=rotAx(normalize(aRn.yzx-.5+vec3(.013,.007,.011)),te*(.5+2.4*aRn.z))*A;bP=bR*(p-c)+vec3(c0.x+o.x*sp*(te+sl*.3),y,c0.z+o.y*sp*(te+sl*.3));}
#endif
`;
