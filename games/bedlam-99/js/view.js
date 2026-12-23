/* Renderer, film-style post processing, particles and debris. */
'use strict';
const View={q:1,exc:0,
 init(canvas){const R=this.R=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.TEST});
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NoToneMapping;R.outputColorSpace=THREE.LinearSRGBColorSpace;R.info.autoReset=true;
  this.S=new THREE.Scene();this.C=new THREE.PerspectiveCamera(38,16/9,.08,140);this.mobile=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&innerWidth<1100);this.scale=this.mobile?.8:1;
  this.U={tD:{value:null},tB:{value:null},t:{value:0},flash:{value:0},ca:{value:0},vig:{value:1},sat:{value:1.06},tv:{value:0},dof:{value:0},exp:{value:1.0},res:{value:new THREE.Vector2()},grade:{value:new V3(1,1,1)},fade:{value:0}};
  const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';const mk=(u,f)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:f,depthTest:false,depthWrite:false,toneMapped:false});
  this.mB=mk({t:{value:null},p:{value:new THREE.Vector2()},th:{value:0}},'varying vec2 v;uniform sampler2D t;uniform vec2 p;uniform float th;void main(){vec3 c=vec3(0.);c+=texture2D(t,v+p*vec2(-1.,-1.)).rgb;c+=texture2D(t,v+p*vec2(1.,-1.)).rgb;c+=texture2D(t,v+p*vec2(-1.,1.)).rgb;c+=texture2D(t,v+p*vec2(1.,1.)).rgb;c=c*.17+texture2D(t,v).rgb*.32;c=min(c,vec3(14.));if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.2,l);}gl_FragColor=vec4(c,1.);}');
  this.mU=mk({t:{value:null},p:{value:new THREE.Vector2()},k:{value:1}},'varying vec2 v;uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 c=vec3(0.);c+=texture2D(t,v+p*vec2(-1.,0.)).rgb*2.;c+=texture2D(t,v+p*vec2(1.,0.)).rgb*2.;c+=texture2D(t,v+p*vec2(0.,1.)).rgb*2.;c+=texture2D(t,v+p*vec2(0.,-1.)).rgb*2.;c+=texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+p*vec2(1.,-1.)).rgb+texture2D(t,v+p*vec2(-1.,1.)).rgb;gl_FragColor=vec4(c/12.*k,1.);}');this.mU.blending=THREE.AdditiveBlending;this.mU.transparent=true;
  this.mF=mk(this.U,`varying vec2 v;uniform sampler2D tD,tB;uniform float t,flash,ca,vig,sat,tv,exp,fade;uniform vec2 res;uniform vec3 grade;
   vec3 aces(vec3 x){x*=.78;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec2 u=v;vec2 d=u-.5;if(tv>.5){u=.5+d*(1.+dot(d,d)*.10);}vec2 o=d*dot(d,d)*(.004+ca*.022+tv*.012);
    vec3 c=vec3(texture2D(tD,u+o).r,texture2D(tD,u).g,texture2D(tD,u-o).b);c=min(c,vec3(20.));c+=texture2D(tB,u).rgb*.62;c*=exp*grade;c+=flash*vec3(1.,.95,.88);
    c=aces(c);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat);c=mix(c,c*c*(3.-2.*c),.30);c=mix(c,c*vec3(.93,1.,1.07),(1.-l)*.4);
    c*=1.-vig*smoothstep(.30,.95,length(d*vec2(1.05,1.2)))*.62;c=pow(max(c,0.),vec3(1./2.2));c+=(h(u*res+fract(t)*91.)-.5)*(.028+tv*.03);
    if(tv>.5){c*=.90+.10*sin(u.y*480.*3.14159);c*=.97+.03*sin(u.y*8.-t*2.);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)c=vec3(0.);}
    gl_FragColor=vec4(c*(1.-fade),1.);}`);
  this.qs=new THREE.Scene();this.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.qm=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.mF);this.qm.frustumCulled=false;this.qs.add(this.qm);
  this.resize();addEventListener('resize',()=>this.resize());this.env();FX.init(this.S)},
 resize(){const w=innerWidth,h=innerHeight,p=Math.min(devicePixelRatio||1,this.mobile?1.6:1.75)*this.scale;this.R.setPixelRatio(1);const W=Math.max(320,Math.round(w*p)),H=Math.max(180,Math.round(h*p));this.R.setSize(W,H,false);this.W=W;this.H=H;this.C.aspect=w/h;this.C.updateProjectionMatrix();
  this.rt?.dispose();this.rt=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,samples:window.TEST?2:this.mobile?2:4});this.bl?.forEach(b=>b.dispose());this.bl=[];for(let i=1;i<=5;i++)this.bl.push(new THREE.WebGLRenderTarget(Math.max(2,W>>i),Math.max(2,H>>i),{type:THREE.HalfFloatType,depthBuffer:false}));this.U.res.value.set(W,H)},
 env(){const s=new THREE.Scene();s.background=new THREE.Color('#16120f');const b=(x,y,z,w,h,d,c,k)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)}));m.position.set(x,y,z);s.add(m)};
  for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)b(i*4,8,j*4,1.4,.1,1.4,'#fff2dc',16);b(-12,3,0,.2,5,16,'#ff7a30',2.2);b(12,3,0,.2,5,16,'#4a86c8',1.8);b(0,3,-12,16,5,.2,'#ffa050',1.4);b(0,-3,0,30,.2,30,'#4a453d',.7);
  const g=new THREE.PMREMGenerator(this.R);this.envT=g.fromScene(s,.03).texture;this.S.environment=this.envT;g.dispose()},
 pass(m,t){this.qm.material=m;this.R.setRenderTarget(t);this.R.render(this.qs,this.qc)},
 render(dt){const R=this.R,U=this.U;U.t.value+=dt;U.flash.value*=Math.exp(-7*dt);U.ca.value*=Math.exp(-5*dt);R.setRenderTarget(this.rt);R.render(this.S,this.C);
  let src=this.rt.texture;const B=this.mB.uniforms;for(let i=0;i<5;i++){B.t.value=src;B.th.value=i?0:1.15;B.p.value.set(1/(this.W>>i),1/(this.H>>i));this.pass(this.mB,this.bl[i]);src=this.bl[i].texture}
  const ac=R.autoClear;R.autoClear=false;const Q=this.mU.uniforms;for(let i=4;i>0;i--){Q.t.value=this.bl[i].texture;Q.p.value.set(1/(this.W>>(i+1)),1/(this.H>>(i+1)));Q.k.value=.9;this.pass(this.mU,this.bl[i-1])}R.autoClear=ac;
  U.tD.value=this.rt.texture;U.tB.value=this.bl[0].texture;this.pass(this.mF,null)},
 /* steps the resolution down when a device can't hold the frame rate */
 tune(dt){this.ft=(this.ft||.016)*.97+dt*.03;this.tc=(this.tc||0)+dt;if(this.tc>4){this.tc=0;if(this.ft>.030&&this.scale>.5){this.scale*=.82;this.resize();this.ft=.02}}}
};
/* ---------- particles and debris ---------- */
const FX={N:matchMedia('(pointer:coarse)').matches?1000:2200,P:[],D:[],
 init(S){const c=cv(128,64),x=c.getContext('2d');let g=x.createRadialGradient(32,32,0,32,32,30);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);const r=rng(4);for(let i=0;i<60;i++){g=x.createRadialGradient(96+(r()-.5)*26,32+(r()-.5)*26,0,96+(r()-.5)*4,32+(r()-.5)*4,8+r()*10);g.addColorStop(0,'rgba(255,255,255,.10)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(64,0,64,64)}
  const G=new THREE.InstancedBufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));G.setIndex([0,1,2,0,2,3]);const at=(n,k)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(this.N*k),k);a.setUsage(THREE.DynamicDrawUsage);G.setAttribute(n,a);return a};this.a=at('a',4);this.v=at('vel',4);this.c=at('col',4);this.G=G;
  this.m=new THREE.ShaderMaterial({uniforms:{t:{value:new THREE.CanvasTexture(c)}},transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
   vertexShader:`attribute vec4 a,vel,col;varying vec2 u;varying vec4 c;void main(){u=position.xy*.5+.5;u.x=u.x*.5+(vel.w>.5?.5:0.);c=col;vec4 m=viewMatrix*vec4(a.xyz,1.);vec2 q=position.xy*a.w;if(vel.w<-.5){vec3 vv=(viewMatrix*vec4(vel.xyz,0.)).xyz;float L=length(vv.xy)+.001;vec2 d=vv.xy/L;q=d*position.x*(a.w+L*.022)+vec2(-d.y,d.x)*position.y*a.w*.55;}m.xy+=q;gl_Position=projectionMatrix*m;}`,
   fragmentShader:'uniform sampler2D t;varying vec2 u;varying vec4 c;void main(){float a=texture2D(t,u).a*abs(c.a);gl_FragColor=vec4(c.rgb*a,c.a<0.?0.:a);}'});
  this.mesh=new THREE.Mesh(G,this.m);this.mesh.frustumCulled=false;this.mesh.renderOrder=20;S.add(this.mesh);
  this.dm=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({roughness:.6}),140);this.dm.castShadow=true;this.dm.frustumCulled=false;this.dm.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(420),3);this.dm.count=0;S.add(this.dm);this.M=new THREE.Matrix4()},
 /* k: additive glow, smoke flag via w */
 p(x,y,z,vx,vy,vz,o){if(this.P.length>=this.N)this.P.shift();this.P.push(Object.assign({x,y,z,vx,vy,vz,l:1,L:1,s:.03,g:-6,c:[1,1,1],a:1,add:1,k:0,dr:.6,gr:0},o))},
 burst(n,p,sp,o,up=1){for(let i=0;i<n;i++){const a=Math.random()*6.28,e=Math.random(),L=o.l||.6;this.p(p.x,p.y,p.z,Math.cos(a)*sp*e,Math.random()*sp*up,Math.sin(a)*sp*e,Object.assign({},o,{L:L*(.5+Math.random()*.6),l:1}))}},
 dust(p,k=1){this.burst(Math.round(9*k),p,1.6*k,{c:[.55,.50,.44],a:.16,add:0,k:1,s:.28*k,gr:.9,g:.1,l:1.1,dr:2.5},.25)},
 sweat(p){this.burst(16,p,2.6,{c:[.9,.95,1.0],a:.5,add:1,s:.011,k:-1,l:.45,g:-7})},
 star(p,k=1){this.p(p.x,p.y,p.z,0,0,0,{c:[2.2*k,1.7*k,1.1*k],a:.75,s:.16*k,gr:1.4,g:0,L:.13});this.burst(Math.round(7*k),p,3.2,{c:[2.4,1.6,.7],s:.010,k:-1,l:.28,a:1})},
 sparks(p,n=30,c=[5,2.6,.8]){this.burst(n,p,5,{c,s:.013,k:-1,l:.8,g:-9})},
 glass(p,n=40){this.burst(18,p,3.2,{c:[1.6,2,2.2],s:.014,l:.7,g:-9});for(let i=0;i<n;i++)this.chunk(p,[.012+Math.random()*.03,.004,.012+Math.random()*.03],[.65,.8,.82],3.4)},
 wood(p,col=[.45,.30,.17]){for(let i=0;i<34;i++)this.chunk(p,[.03+Math.random()*.30,.012+Math.random()*.02,.02+Math.random()*.07],col.map(v=>v*(.7+Math.random()*.6)),3.2);this.dust(p,1.6)},
 chunk(p,s,c,v){if(this.D.length>=140)this.D.shift();const r=()=>Math.random()-.5;this.D.push({p:new V3(p.x+r()*.9,p.y+Math.random()*.2,p.z+r()*.9),v:new V3(r()*v,1+Math.random()*v,r()*v),q:_q().setFromEuler(new THREE.Euler(r()*6,r()*6,r()*6)),w:new V3(r()*18,r()*18,r()*18),s,c,t:0,fl:p.f??0})},
 pyro(p,col,h=5){const c=new THREE.Color(col);for(let i=0;i<34;i++)this.p(p.x+(Math.random()-.5)*.3,p.y,p.z,(Math.random()-.5)*1.4,h*(.7+Math.random()*.7),(Math.random()-.5)*1.4,{c:[c.r*7+1,c.g*7+1,c.b*7+1],s:.035,k:-1,g:-4.5,L:.7+Math.random()*.7})},
 step(dt,floor){const A=this.a.array,V=this.v.array,C=this.c.array;let n=0;this.P=this.P.filter(q=>{q.l-=dt/q.L;if(q.l<=0)return 0;q.vy+=q.g*dt;const d=Math.exp(-q.dr*dt);q.vx*=d;q.vz*=d;q.vy*=d;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.s+=q.gr*dt*(q.s);const f=floor?floor(q.x,q.z):0;if(q.y<f+.01&&q.g<-1){q.y=f+.01;q.vy*=-.35;q.vx*=.6;q.vz*=.6}
    const i=n*4;A[i]=q.x;A[i+1]=q.y;A[i+2]=q.z;A[i+3]=q.s;V[i]=q.vx;V[i+1]=q.vy;V[i+2]=q.vz;V[i+3]=q.k;C[i]=q.c[0];C[i+1]=q.c[1];C[i+2]=q.c[2];const fa=Math.min(1,q.l*2.2)*(q.k===1?Math.min(1,(1-q.l)*8):1);C[i+3]=(q.add?-1:1)*Math.max(.0001,q.a*fa);n++;return 1});this.G.instanceCount=n;this.a.needsUpdate=this.v.needsUpdate=this.c.needsUpdate=true;
  this.D=this.D.filter(d=>(d.t+=dt)<16);this.D.forEach((d,i)=>{if(!d.z){d.v.y-=12*dt;d.p.addScaledVector(d.v,dt);const f=(floor?floor(d.p.x,d.p.z):0)+Math.min(...d.s)*.5+.004;if(d.p.y<f){d.p.y=f;if(Math.abs(d.v.y)<.8){d.z=1;const e=new THREE.Euler().setFromQuaternion(d.q,'YXZ');d.q.setFromEuler(e.set(0,e.y,0,'YXZ'))}d.v.y*=-.32;d.v.x*=.6;d.v.z*=.6;d.w.multiplyScalar(.5)}const w=d.w;d.q.premultiply(QB.setFromAxisAngle(T1.copy(w).normalize(),w.length()*dt))}
    const k=Math.min(1,(16-d.t));this.M.compose(d.p,d.q,T2.set(d.s[0]*k,d.s[1]*k,d.s[2]*k));this.dm.setMatrixAt(i,this.M);this.dm.setColorAt(i,TC.setRGB(...d.c))});this.dm.count=this.D.length;this.dm.instanceMatrix.needsUpdate=true;if(this.dm.instanceColor)this.dm.instanceColor.needsUpdate=true}};
const TC=new THREE.Color();
