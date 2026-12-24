/* Rain Walk. Produced by Jack Orville Rose Jr */
{
const $=i=>document.getElementById(i),cv=$('view'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fail=(m,fix)=>{const n=$('note'),d=document.createElement('div'),h=document.createElement('h2'),p=document.createElement('p'),b=document.createElement('button');h.textContent=m;p.textContent=fix;b.className='arm';b.textContent='Load it again';b.onclick=()=>location.reload();d.append(h,p,b);n.replaceChildren(d);n.hidden=false;$('start').hidden=true;$('hud').hidden=true;b.focus()};

// ---------- settings ----------
const DEF={place:'river',light:'day',rain:.72,mist:.5,umb:'off',pace:1.25,vol:.7,quality:'auto',lens:true,bob:!calm,muted:false,mem:{}};
let set={...DEF};try{Object.assign(set,JSON.parse(localStorage.getItem('rainwalk')||'{}'))}catch(e){}
try{const q=new URLSearchParams(location.hash.slice(1));if(q.get('place')){set.place=q.get('place');set.mem={...set.mem,[set.place]:{...(set.mem[set.place]||{}),light:['morning','day','dusk','night'].includes(q.get('light'))?q.get('light'):undefined,rain:q.has('rain')?Math.min(1,Math.max(0,+q.get('rain')||0)):undefined,mist:q.has('mist')?Math.min(1,Math.max(0,+q.get('mist')||0)):undefined}}}}catch(e){}
let entered=false; // nothing is written down until the first place has given its own weather
const save=()=>{if(entered)set.mem[set.place]={light:set.light,rain:set.rain,mist:set.mist,umb:set.umb};try{localStorage.setItem('rainwalk',JSON.stringify(set))}catch(e){}};

// ---------- light, in linear colour ----------
const LIGHT={
  river:{morning:{sky:[.74,.88,.90],lo:[.120,.200,.180],hi:[.56,.71,.75],gnd:[.075,.095,.055],deep:[.030,.165,.160],exp:.92,torch:0,sat:1.02,fog:1.5},
    day:{sky:[.86,.93,.90],lo:[.085,.135,.112],hi:[.55,.655,.68],gnd:[.045,.058,.028],deep:[.026,.135,.130],exp:1.24,torch:0,sat:1.08,fog:1},
    dusk:{sky:[.40,.41,.52],lo:[.045,.058,.070],hi:[.25,.27,.35],gnd:[.040,.043,.038],deep:[.030,.070,.085],exp:.95,torch:0,sat:.95,fog:1},
    night:{sky:[.030,.038,.056],lo:[.0045,.0070,.0090],hi:[.014,.019,.028],gnd:[.004,.005,.005],deep:[.006,.022,.026],exp:1.15,torch:1,sat:1,fog:.9}},
  village:{morning:{sky:[.88,.93,.95],lo:[.44,.50,.51],hi:[.76,.81,.83],gnd:[.20,.21,.20],deep:[0,0,0],exp:.95,torch:0,sat:1.05,fog:1.8},
    day:{sky:[1.05,1.08,1.09],lo:[.46,.50,.50],hi:[1.0,1.04,1.06],gnd:[.24,.24,.22],deep:[0,0,0],exp:.98,torch:0,sat:1.16,fog:1},
    dusk:{sky:[.36,.38,.52],lo:[.105,.115,.155],hi:[.27,.28,.38],gnd:[.065,.065,.07],deep:[0,0,0],exp:.95,torch:0,sat:1.05,fog:1.1,glow:.55},
    night:{sky:[.036,.044,.070],lo:[.010,.013,.020],hi:[.024,.029,.044],gnd:[.007,.007,.008],deep:[0,0,0],exp:1.1,torch:.35,sat:1.05,fog:1.1,glow:1}}};

let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',stencil:false,depth:false})}catch(e){}
if(!renderer||!renderer.capabilities.isWebGL2){fail('This browser cannot draw the walk','It needs WebGL 2, which is switched off or missing here. Turn on hardware acceleration in the browser settings, or open the page in a current Chrome, Edge, Firefox or Safari.')}else{
renderer.autoClear=false;renderer.info.autoReset=false;

const U={uWind:{value:1},uClean:{value:0},uAlien:{value:0},uTime:{value:0},uRain:{value:.7},uFog:{value:.03},uTorch:{value:0},uWet:{value:1},uGlow:{value:0},uOpen:{value:0},uCam:{value:V3()},uFwd:{value:V3(0,0,-1)},uSky:{value:V3()},uFogLo:{value:V3()},uFogHi:{value:V3()},uGnd:{value:V3()},uDeep:{value:V3()},uVel:{value:V3()},uAspect:{value:1},uNoise:{value:null},uNrm:{value:null},uAtlas:{value:null},uClay:{value:null},uFloor:{value:null},uClayN:{value:null},uFloorN:{value:null},
  uLamp:{value:Array.from({length:6},()=>new THREE.Vector4(0,-99,0,0))},uLampC:{value:Array.from({length:6},()=>V3(1,.66,.34))},
  uSnow:{value:0},uFarK:{value:.13},uCaus:{value:0},uLava:{value:0},uStrata:{value:0},uLow:{value:-99},uGlowSea:{value:0},uPaveC:{value:V3(1,1,1)},uSand:{value:0},uSea:{value:0},uAurora:{value:0},uFlakeC:{value:new THREE.Vector4(0,0,0,0)},uDap:{value:0},uRidge:{value:0},uReflOn:{value:0},uUmb:{value:0},uAir:{value:1},uDapK:{value:1},uShadow:{value:null},uShM:{value:new THREE.Matrix4},uShP:{value:new THREE.Vector4(0,0,0,1)},uSunD:{value:V3(0,1,0)},uSunC:{value:V3()},uReflM:{value:new THREE.Matrix4},uRefl:{value:null},uPathC:{value:new THREE.Vector4(1,1,1,1)},uFloorC:{value:new THREE.Vector4(1,1,1,1)},uRockC:{value:new THREE.Vector4(0,0,0,0)},uLeafy:{value:0},uGrass:{value:0},uStill:{value:0},uMurk:{value:1},uMud:{value:V3(.205,.150,.098)},uCloud:{value:0},uLine:{value:0},uStars:{value:0},uBlue:{value:V3()},uPave:{value:1},uFlake:{value:0},uUmbC:{value:V3(.02,.02,.025)}};

// ---------- screen passes ----------
const quadS=new THREE.Scene,quadC=new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);quad.frustumCulled=false;quadS.add(quad);
const screenMat=(f,u)=>new THREE.ShaderMaterial({vertexShader:GLSL.bakeV,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
const pass=(m,t)=>{quad.material=m;renderer.setRenderTarget(t);renderer.render(quadS,quadC)};
function bake(f,size,u={}){const t=new THREE.WebGLRenderTarget(size,size,{depthBuffer:false,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,anisotropy:16});const m=screenMat(f,{uPx:{value:size},...u});pass(m,t);renderer.setRenderTarget(null);m.dispose();return t.texture}

// ---------- scene ----------
const scene=new THREE.Scene;scene.matrixWorldAutoUpdate=true;
const camera=new THREE.PerspectiveCamera(72,1,.07,640);camera.rotation.order='YXZ';
const mat=(v,f,o={})=>new THREE.ShaderMaterial({vertexShader:v.replaceAll(',rough*5.)',')'),fragmentShader:'#define FRAG\n'+f,uniforms:U,...o});
const M={ground:mat(GLSL.groundV,GLSL.groundF),rock:mat(GLSL.rockV,GLSL.rockF),leaf:mat(GLSL.leafV,GLSL.leafF,{side:THREE.DoubleSide,alphaToCoverage:true,defines:{A2C:1}}),river:mat(GLSL.riverV,GLSL.riverF,{transparent:true,depthWrite:false,side:THREE.DoubleSide})};
if(GLSL.streetF){M.street=mat(GLSL.streetV,GLSL.streetF);M.solid=mat(GLSL.solidV,GLSL.solidF,{side:THREE.DoubleSide});M.runoff=mat(GLSL.runoffV,GLSL.runoffF,{transparent:true,depthWrite:false,side:THREE.DoubleSide})}
M.pave=mat(GLSL.streetV,GLSL.paveF);M.fall=mat(GLSL.runoffV,GLSL.fallF,{transparent:true,depthWrite:false,side:THREE.DoubleSide});
M.fire=mat(GLSL.fireV,GLSL.fireF,{transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});
const dome=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),mat(GLSL.domeV,GLSL.domeF,{side:THREE.BackSide,depthWrite:false}));dome.frustumCulled=false;dome.renderOrder=1;dome.layers.enable(1);scene.add(dome);

const RAIN=9000,SPL=520;
function streaks(){const g=new THREE.InstancedBufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);const a=new Float32Array(RAIN*4);for(let i=0;i<a.length;i++)a[i]=Math.random();g.setAttribute('aS',new THREE.InstancedBufferAttribute(a,4));return g}
const rainG=streaks(),rain=new THREE.Mesh(rainG,mat(GLSL.rainV,GLSL.rainF,{transparent:true,depthWrite:false,side:THREE.DoubleSide}));rain.frustumCulled=false;rain.renderOrder=5;scene.add(rain);
const FLAKES=3800,flakeG=(()=>{const g=new THREE.InstancedBufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);const a=new Float32Array(FLAKES*4);for(let i=0;i<a.length;i++)a[i]=Math.random();g.setAttribute('aS',new THREE.InstancedBufferAttribute(a,4));return g})();
const flakes=new THREE.Mesh(flakeG,mat(GLSL.flakeV,GLSL.flakeF,{transparent:true,depthWrite:false,side:THREE.DoubleSide}));flakes.frustumCulled=false;flakes.renderOrder=5;scene.add(flakes);
// umbrella held just overhead, seen from below; drops string off its rim
const brolly=new THREE.Group;brolly.visible=false;scene.add(brolly);
{const p=[],n=[],u=[],id=[],rim=[],N=8,A=7,B=8,at=(k,a,v)=>{const w=a/A,an=(k+w)/N*TAU,sag=Math.sin(w*Math.PI),r=.70*Math.sin(v*1.18)/Math.sin(1.18)*(1-.055*sag*v),y=.30*(Math.cos(v*1.18)-Math.cos(1.18))/(1-Math.cos(1.18))+.018*sag*v*v;return[Math.cos(an)*r,y,Math.sin(an)*r]};
 for(let k=0;k<N;k++)for(let j=0;j<B;j++)for(let a=0;a<A;a++){const q=[[a,j],[a+1,j],[a+1,j+1],[a,j+1]].map(([x,y])=>[at(k,x,y/B),x/A,y/B]),b=p.length/3;for(const[P,U1,V1]of q){p.push(...P);n.push(-P[0],-.6,-P[2]);u.push(U1,V1)}id.push(b,b+1,b+2,b,b+2,b+3);if(j==B-1)rim.push([q[3][0],q[2][0],(k*A+a)*.14])}
 const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(id);const m=new THREE.Mesh(g,mat(GLSL.umbV,GLSL.umbF,{side:THREE.DoubleSide}));m.frustumCulled=false;brolly.add(m);
 const q=[],t=[],i2=[];for(const[a,b,s]of rim){const k=q.length/3;q.push(a[0],a[1],a[2],b[0],b[1],b[2],b[0]*1.03,b[1]-1.5,b[2]*1.03,a[0]*1.03,a[1]-1.5,a[2]*1.03);t.push(s,0,1.5,.4,s+.14,0,1.5,.4,s+.14,1.5,1.5,.4,s,1.5,1.5,.4);i2.push(k,k+1,k+2,k,k+2,k+3)}
 const w=new THREE.BufferGeometry;w.setAttribute('position',new THREE.Float32BufferAttribute(q,3));w.setAttribute('aT',new THREE.Float32BufferAttribute(t,4));w.setIndex(i2);const d=new THREE.Mesh(w,M.runoff);d.frustumCulled=false;d.renderOrder=6;brolly.add(d)}
const spG=new THREE.InstancedBufferGeometry;spG.setAttribute('position',new THREE.Float32BufferAttribute([-1.3,-.25,0,1.3,-.25,0,1.3,1.3,0,-1.3,1.3,0],3));spG.setIndex([0,1,2,0,2,3]);const spA=new THREE.InstancedBufferAttribute(new Float32Array(SPL*4).fill(-99),4);spA.setUsage(THREE.DynamicDrawUsage);spG.setAttribute('aP',spA);
spG.instanceCount=SPL;const splash=new THREE.Mesh(spG,mat(GLSL.splashV,GLSL.splashF,{transparent:true,depthWrite:false,side:THREE.DoubleSide}));splash.frustumCulled=false;splash.renderOrder=4;scene.add(splash);

// ---------- grass: a map of the ground from above, and blades that read it ----------
const PLOT=72,plotRT=new THREE.WebGLRenderTarget(512,512,{type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false}),plotCam=new THREE.OrthographicCamera(-PLOT/2,PLOT/2,PLOT/2,-PLOT/2,1,400),plotM=mat(GLSL.plotV,GLSL.plotF);plotCam.layers.set(3);
Object.assign(U,{uPlot:{value:plotRT.texture},uPlotC:{value:V3(0,PLOT,0)},uLawn:{value:new THREE.Vector4(.26,.011,1,0)},uLawnC:{value:V3(.030,.065,.012)},uLawnT:{value:V3(.15,.25,.045)}});
const lawns=[[14,118,16,3,0],[34,104,10,2,1]].map(([R0,N,n,seg,far])=>{const p=[],a=[],id=[],q=rng(77+far);for(let i=0;i<n;i++){const A=q(),B=q(),b=p.length/3;for(let k=0;k<=seg;k++)for(const s of k==seg?[0]:[-1,1]){p.push(0,0,0);a.push(s,k/seg,A,B)}for(let k=0;k<seg;k++){const o=b+k*2;if(k==seg-1)id.push(o,o+1,o+2);else id.push(o,o+1,o+3,o,o+3,o+2)}}
  const g=new THREE.InstancedBufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('aB',new THREE.Float32BufferAttribute(a,4));g.setIndex(id);g.instanceCount=N*N;const m=new THREE.Mesh(g,mat(GLSL.bladeV,GLSL.bladeF,{uniforms:{...U,uR:{value:R0},uN:{value:N},uFar:{value:far}},side:THREE.DoubleSide}));m.frustumCulled=false;m.visible=false;scene.add(m);return m});
let plotAt=null;
function lawn(){const on=hq&&place.land=='ground'&&!place.snow&&!place.indoor&&place.lawn!==0&&!(place.u.sand||place.u.lava||place.u.strata||place.u.caus);for(const m of lawns)m.visible=on&&!(m==lawns[1]&&scale<.72);if(!on){plotAt=null;return}
  const w=world,n=w.chunks.size+':'+[...w.chunks.values()].filter(c=>c.group.visible).length+place.key;const cx=Math.round(me.x/6)*6,cz=Math.round(-(me.t+13)/6)*6,k=n+cx+','+cz;if(k==plotAt)return;plotAt=k;
  plotCam.position.set(cx,300,cz);plotCam.up.set(0,0,-1);plotCam.lookAt(cx,0,cz);plotCam.updateMatrixWorld();U.uPlotC.value.set(cx,PLOT,cz);const kept=[];for(const c of w.chunks.values())if(c.group.visible){c.land.layers.enable(3);kept.push(c.land,c.land.material);c.land.material=plotM}
  renderer.setRenderTarget(plotRT);renderer.setClearColor(0,0);renderer.clear();renderer.render(scene,plotCam);renderer.setRenderTarget(null);for(let i=0;i<kept.length;i+=2)kept[i].material=kept[i+1]}
// ---------- render targets ----------
const touch=matchMedia('(pointer:coarse)').matches,UHD=3840*2160; // 3840 by 2160
const big=!touch&&renderer.capabilities.maxTextureSize>=8192&&(navigator.deviceMemory??8)>=8; // room for double-size textures
let RT=null,scale=1,W=1,H=1,hq=true,ultra=false,ceil=9;
const PU={uStyle:{value:0},uFx:{value:new THREE.Vector4(0,0,0,0)},uDof:{value:new THREE.Vector4(8,0,0,0)},uMono:{value:new THREE.Vector4(1,1,1,0)},tV:{value:null},uVolOn:{value:0},uClear:{value:.30},uGlowK:{value:1},uWarm:{value:0},uCon:{value:.34},uLook:{value:new THREE.Vector4(.16,0,0,0)},uTintA:{value:V3(.94,.99,1.05)},uTintB:{value:V3(1.04,1.01,.95)},tA:{value:null},tAO:{value:null},tB:{value:null},tDepth:{value:null},uPI:{value:camera.projectionMatrixInverse},uRes:{value:new THREE.Vector2},uTime:U.uTime,uLens:{value:0},uAO:{value:1},uExp:{value:1},uSpeed:{value:0},uTorch:U.uTorch,uSat:{value:1},uSharp:{value:0},tR:{value:null},uRay:{value:0}};
const volM=screenMat('#define FRAG\n'+GLSL.volF,{...U,tDepth:PU.tDepth,uPI:PU.uPI,uCW:{value:camera.matrixWorld},uVol:{value:1}});
const finalM=screenMat(GLSL.finalF,PU),aoM=screenMat(GLSL.aoF,{tDepth:PU.tDepth,uPI:PU.uPI,uRes:{value:new THREE.Vector2},uScale:{value:1}}),brM=screenMat(GLSL.brightF,{tA:PU.tA,uRes:{value:new THREE.Vector2}}),raM=screenMat(GLSL.raysF,{tA:PU.tA,uSun:{value:new THREE.Vector2}}),blM=screenMat(GLSL.blurF,{tA:{value:null},uDir:{value:new THREE.Vector2}});
function targets(){if(RT){RT.s.depthTexture.dispose();for(const k in RT)RT[k].dispose()}
  const o={type:THREE.HalfFloatType,depthBuffer:false},q=[Math.max(2,W>>2),Math.max(2,H>>2)];
  const s=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,samples:hq?(W*H>6.5e6?2:4):0});s.depthTexture=new THREE.DepthTexture(W,H,THREE.UnsignedIntType);
  RT={s,a:new THREE.WebGLRenderTarget(Math.max(2,W>>1),Math.max(2,H>>1),{depthBuffer:false}),b:new THREE.WebGLRenderTarget(...q,o),c:new THREE.WebGLRenderTarget(...q,o),r:new THREE.WebGLRenderTarget(...q,o),v:new THREE.WebGLRenderTarget(Math.max(2,W>>1),Math.max(2,H>>1),o),g:new THREE.WebGLRenderTarget(...q,{...o,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter}),m:new THREE.WebGLRenderTarget(Math.max(2,W>>1),Math.max(2,H>>1),{type:THREE.HalfFloatType})};PU.tR.value=RT.r.texture;U.uRefl.value=RT.m.texture;
  PU.tA.value=s.texture;PU.tDepth.value=s.depthTexture;PU.tAO.value=RT.a.texture;PU.tB.value=RT.g.texture;PU.tV.value=RT.v.texture;PU.uRes.value.set(W,H);aoM.uniforms.uRes.value.set(W>>1,H>>1);brM.uniforms.uRes.value.set(W,H)}
// while the board is up, the path is centred in the part of the window it leaves clear
const phone=matchMedia('(max-width:860px) and (orientation:portrait),(max-width:600px)'),small=()=>phone.matches,slide={x:0,y:0};let boardL=null;
function lean(dt){const gone=$('start').classList.contains('gone');if(!gone&&!small()&&boardL==null)boardL=$('post').offsetWidth/innerWidth;const[a,b]=gone?[0,0]:!small()?[.5-boardL/2,0]:[0,.26],k=calm||dt>1?1:1-Math.exp(-dt*7);if(Math.abs(a-slide.x)+Math.abs(b-slide.y)<.0004&&k<1)return;slide.x+=(a-slide.x)*k;slide.y+=(b-slide.y)*k;aim()}
function aim(){const w=cv.clientWidth,h=cv.clientHeight;if(Math.abs(slide.x)+Math.abs(slide.y)<.001)camera.clearViewOffset();else camera.setViewOffset(w,h,slide.x*w,slide.y*h,w,h)}
function resize(){boardL=null;const w=Math.max(1,cv.clientWidth),h=Math.max(1,cv.clientHeight),dpr=devicePixelRatio||1,cap=n=>Math.sqrt(n/(w*h));
  // 4K draws 3840 by 2160 worth of pixels whatever the screen; High and Auto start at the screen's own resolution, and Auto climbs from there
  let k=ultra?Math.min(4,cap(UHD)):!hq?Math.min(dpr,2,cap(1.1e6))*scale:Math.min(Math.min(Math.max(dpr,touch?1:1.25),cap(touch?1.9e6:3.7e6))*scale,cap(UHD),Math.max(dpr,2));
  const nw=Math.max(2,Math.round(w*k)),nh=Math.max(2,Math.round(h*k));camera.aspect=w/h;camera.fov=w>h?70:lerp(70,88,clamp((1-w/h)/.5,0,1));aim();camera.updateProjectionMatrix();U.uAspect.value=w/h;aoM.uniforms.uScale.value=.5/Math.tan(camera.fov*Math.PI/360);
  if(nw==W&&nh==H&&RT)return;W=nw;H=nh;$('res').textContent=W+' × '+H;renderer.setPixelRatio(1);renderer.setSize(W,H,false);targets()}
function quality(q){const was=hq;hq=q!='low';if(q!='low')weak=false;ultra=q=='4k';ceil=9;scale=q=='low'?.85:1;PU.uSharp.value=hq?.55:0;M.leaf.alphaToCoverage=hq;if(hq)M.leaf.defines.A2C=1;else delete M.leaf.defines.A2C;M.leaf.needsUpdate=true;PU.uAO.value=hq?1:0;if(was!=hq&&RT){targets()}resize()}
// a second, upside-down look at the world for ponds and wet streets lying at height zero
const mirCam=new THREE.PerspectiveCamera;mirCam.layers.set(1);const mirP=new THREE.Plane,mirV=new THREE.Vector4,mirQ=new THREE.Vector4,look3=V3(),bias=new THREE.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);
function reflect_(){const p=camera.position;camera.getWorldDirection(look3);mirCam.position.set(p.x,-p.y,p.z);mirCam.up.set(0,1,0).applyQuaternion(camera.quaternion);mirCam.up.y*=-1;mirCam.up.negate();mirCam.lookAt(p.x+look3.x,-(p.y+look3.y),p.z+look3.z);
  mirCam.projectionMatrix.copy(camera.projectionMatrix);mirCam.updateMatrixWorld();mirCam.matrixWorldInverse.copy(mirCam.matrixWorld).invert();
  U.uReflM.value.copy(bias).multiply(camera.projectionMatrix).multiply(mirCam.matrixWorldInverse);
  mirP.set(V3(0,1,0),-.03).applyMatrix4(mirCam.matrixWorldInverse);const e=mirCam.projectionMatrix.elements;mirV.set(mirP.normal.x,mirP.normal.y,mirP.normal.z,mirP.constant);mirQ.set((Math.sign(mirV.x)+e[8])/e[0],(Math.sign(mirV.y)+e[9])/e[5],-1,(1+e[10])/e[14]);mirV.multiplyScalar(2/mirV.dot(mirQ));e[2]=mirV.x;e[6]=mirV.y;e[10]=mirV.z+1;e[14]=mirV.w;
  U.uReflOn.value=0;U.uCam.value.copy(mirCam.position);renderer.setRenderTarget(RT.m);renderer.clear();renderer.render(scene,mirCam);U.uCam.value.copy(p);U.uReflOn.value=1}
const sunP=V3();
// ---------- shadows ----------
const SH={cam:new THREE.OrthographicCamera(-1,1,1,-1,1,260),rt:null,n:0,skip:0,dir:V3(),swap:new Map([[M.leaf,mat(GLSL.leafV,GLSL.castLeafF,{side:THREE.DoubleSide})],[M.rock,mat(GLSL.rockV,GLSL.castF)],[M.solid,mat(GLSL.solidV,'varying vec4 vT;void main(){float k=floor(vT.z+.5);if(k>15.5&&k<16.5)discard;gl_FragColor=vec4(1.);}',{side:THREE.DoubleSide})]])};
SH.cam.layers.set(2);for(const m of SH.swap.values()){m.polygonOffset=true;m.polygonOffsetFactor=1.5;m.polygonOffsetUnits=3}
function shadowMap(n){if(SH.n==n)return;if(SH.rt){SH.rt.depthTexture.dispose();SH.rt.dispose()}SH.n=n;const d=new THREE.DepthTexture(n,n,THREE.UnsignedIntType);d.compareFunction=THREE.LessEqualCompare;d.minFilter=d.magFilter=THREE.LinearFilter;SH.rt=new THREE.WebGLRenderTarget(n,n,{format:THREE.RedFormat,generateMipmaps:false,depthTexture:d});renderer.setRenderTarget(SH.rt);renderer.clear();renderer.setRenderTarget(null);U.uShadow.value=d}
shadowMap(16);
const shR=V3(),shU=V3(),shC=V3();
function castShadows(){const sun=U.uSunC.value.x>.02,P=U.uShP.value,on=hq&&(!place.indoor||place.sunroom)&&place.key!='cave';U.uDapK.value=on&&sun?.45:1;if(!on){P.x=P.y=0;return}
  const y=U.uSunD.value.y;P.x=sun?lerp(.55,.93,smooth(.12,.42,y)):0;P.y=sun?.12:place.flat&&place.reflect?.42:.50;
  const n=ultra&&big?4096:touch?1536:big?3072:2048,fresh=SH.n!=n||SH.key!=place.key||SH.sun!=sun;shadowMap(n);if(!fresh&&(SH.skip=(SH.skip+1)%2))return;SH.key=place.key;SH.sun=sun;
  const E=sun?32:30,D=SH.dir;sun?D.copy(U.uSunD.value):D.set(.16,.97,-.12).normalize();if(D.y<.16){D.y=.16;D.normalize()}
  camera.getWorldDirection(look3);look3.y=0;look3.normalize();shC.copy(camera.position).addScaledVector(look3,E*.62);shC.y=me.y;
  // slide in whole texels, so edges stay put as you walk
  shR.set(D.z,0,-D.x);if(shR.lengthSq()<1e-5)shR.set(1,0,0);shR.normalize();shU.crossVectors(D,shR).normalize();const tx=2*E/n,a=shC.dot(shR),b=shC.dot(shU);shC.addScaledVector(shR,Math.round(a/tx)*tx-a).addScaledVector(shU,Math.round(b/tx)*tx-b);
  const c=SH.cam;c.left=c.bottom=-E;c.right=c.top=E;c.updateProjectionMatrix();c.position.copy(shC).addScaledVector(D,130);c.up.copy(shU);c.lookAt(shC);c.updateMatrixWorld();c.matrixWorldInverse.copy(c.matrixWorld).invert();U.uShM.value.copy(bias).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);P.z=1/n;P.w=sun?lerp(3.4,1.7,smooth(.2,.7,y)):1;
  const list=[];if(horizon)horizon.visible=false;scene.traverse(o=>{const s=o.isMesh&&SH.swap.get(o.material);if(s){list.push(o,o.material);o.material=s;o.layers.enable(2)}});
  renderer.setRenderTarget(SH.rt);renderer.clear();renderer.render(scene,c);for(let i=0;i<list.length;i+=2)list[i].material=list[i+1];if(horizon)horizon.visible=true}
function draw(dt=9){lean(dt);lawn();castShadows();renderer.info.reset();U.uReflOn.value=0;if(place.reflect&&hq)reflect_();
  renderer.setRenderTarget(RT.s);renderer.clear();renderer.render(scene,camera);
  if(hq)pass(aoM,RT.a);
  PU.uRay.value=0;if(U.uSunC.value.x>.01&&place.rays&&!calm){sunP.copy(U.uSunD.value).multiplyScalar(100).add(camera.position).project(camera);const f=camera.getWorldDirection(look3).dot(U.uSunD.value);if(f>.05){raM.uniforms.uSun.value.set(clamp(sunP.x*.5+.5,-.6,1.6),clamp(sunP.y*.5+.5,-.6,1.8));pass(raM,RT.r);for(const k of[1.6,.9]){blM.uniforms.tA.value=RT.r.texture;blM.uniforms.uDir.value.set(k/(W>>2),0);pass(blM,RT.c);blM.uniforms.tA.value=RT.c.texture;blM.uniforms.uDir.value.set(0,k/(H>>2));pass(blM,RT.r)}PU.uRay.value=.85*place.rays*smooth(.05,.5,f)}}
  pass(brM,RT.b);for(let i=1;i<3;i++){blM.uniforms.tA.value=RT.b.texture;blM.uniforms.uDir.value.set(i*1.3/(W>>2),0);pass(blM,RT.c);blM.uniforms.tA.value=RT.c.texture;blM.uniforms.uDir.value.set(0,i*1.3/(H>>2));pass(blM,i==2?RT.g:RT.b)}
  const sc=U.uSunC.value;PU.uVolOn.value=hq&&U.uShP.value.x>.01&&sc.x>.03?1:0;if(PU.uVolOn.value){volM.uniforms.uVol.value=place.vol??1;pass(volM,RT.v)}
  pass(finalM,null)}

// ---------- the walker ----------
const me={x:0,t:8,eye:1.62,y:0,yaw:0,pitch:-.13,v:0,phase:0,dist:0,foot:1,auto:true,bobA:0,lookYaw:0};
let place=null,world=null,worlds={},started=false,paused=false,plants=null;
const PLACES={river:River,village:Village,oldtown:Old,road:Road,park:Park,gorge:Gorge,wood:Wood,snow:Snow,board:Board,steps:Steps,jungle:Jungle,york:York,sing:Sing,camp:Camp,...WORLDS};
Object.assign(River,{name:'River trail',def:{rain:.72,mist:.5,light:'day',umb:'off'},damp:.5,edge:.75,sound:{water:1,foot:'mud'},u:{}});
Object.assign(Village,{name:'Mountain village',def:{rain:.72,mist:.5,light:'day',umb:'off'},damp:.5,sound:{roof:.85,hard:1},u:{open:.42,ridge:1}});
for(const k in PLACES){const p=PLACES[k];p.key=k;p.light=p.light||LIGHT[k]}
// a soft sun behind the cloud wherever a place had none, so mist has something to glow with
for(const k in PLACES){const p=PLACES[k],u=p.u=p.u||{};if(p.indoor||p.dry||p.nosun||u.caus||u.farK<.0001||['cave','crystal','icecave','slot'].includes(k))continue;if(!u.sun)u.sun=[[-.46,.42,-.78],[.40,.50,-.77],[-.62,.38,-.68],[.55,.36,-.75]][(k.length*7+k.charCodeAt(0))%4];
  for(const[n,g,t]of[['morning',.95,[1.12,.92,.70]],['day',.80,[1.05,1,.88]],['dusk',.70,[1.7,.80,.42]]]){const L=p.light[n];if(!L||L.sun&&Math.max(...L.sun)>.30)continue;const m=(L.sky[0]+L.sky[1]+L.sky[2])/3;if(m<.10)continue;p.light[n]={...L,sun:t.map(v=>v*m*g)}}}
if(!PLACES[set.place])set.place='river';
const snd=new Sound;
const heading=t=>Math.atan2(place.x(t+1.2)-place.x(t-1.2),2.4);       // + is a bend to the right
const keys={},stick={x:0,y:0},pad={mx:0,my:0,lx:0,ly:0,run:0};
let drag=null,yawTo=0,pitchTo=-.13;
function look(dx,dy){const k=more?more.lookK():1;yawTo-=dx*k;pitchTo=clamp(pitchTo-dy*k*(more?more.invert():1),-1.35,1.25)}

function move(dt){
  let f=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-stick.y-pad.my,r=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+stick.x+pad.mx;
  const l=Math.hypot(f,r);if(l>1){f/=l;r/=l}
  if(l>.12&&me.auto&&(f<-.2||Math.abs(r)>.35||f>.2)){setAuto(false)}
  const D=me.dir||1,run=(keys.shift?1.9:1)*(1+pad.run*1.1),top=set.pace*run*(more?more.speed():1);
  me.yaw+=(yawTo-me.yaw)*(1-Math.exp(-dt*16));me.pitch+=(pitchTo-me.pitch)*(1-Math.exp(-dt*16));
  let dx=0,dt_=0;
  if(me.auto&&started){const h0=heading(me.t);me.v+=(top-me.v)*(1-Math.exp(-dt*2.4));const s=me.v*dt;
    const h=heading(me.t+1.6*D),want=place.x(me.t+1.2*D)+.22*Math.sin(me.t*.31);const a=clamp(Math.atan2(want-me.x,1.2),-.9,.9);
    dx=Math.sin(a)*s;dt_=D*Math.cos(a)*s;const turn=heading(me.t+dt_)-h0;yawTo-=turn;me.yaw-=turn}
  else{const w=l>.12?top*Math.min(1,l)*(f<0?.75:1):0;me.v+=(w-me.v)*(1-Math.exp(-dt*7));if(l>.12){me.dx=(Math.sin(-me.yaw)*f+Math.cos(me.yaw)*r)/Math.min(1,l);me.dt=(Math.cos(me.yaw)*f+Math.sin(me.yaw)*r)/Math.min(1,l)}
    dx=(me.dx||0)*me.v*dt;dt_=(me.dt||0)*me.v*dt}
  const ox=me.x,ot=me.t;me.x+=dx;me.t+=dt_;
  if(!(me.lift>2.5))for(const[a,b,R]of world.blockers(me.t)){const u=me.x-a,v=me.t-b,D=Math.hypot(u,v),m=R*.85+.24;if(D<m&&D>.001){const k=m/D;const nx=a+u*k,nt=b+v*k;
      if(me.auto){me.x=nx;me.t+=Math.max(0,.15*dt)}else{me.x=nx;me.t=nt}}}
  const c=place.x(me.t),hi=place.maxD??(place.shore(me.t)+(place.edge??-.35));me.x=more&&more.free()?clamp(me.x,c-26,c+26):clamp(me.x,c+place.minD,c+hi);
  const go=Math.hypot(me.x-ox,me.t-ot);me.dist+=go;
  const gy=place.floor?place.floor(me.x,me.t):place.height(me.x,me.t)*.4+place.height(me.x+.25,me.t+.2)*.2+place.height(me.x-.25,me.t+.2)*.2+place.height(me.x,me.t-.3)*.2;
  me.y+=(gy-me.y)*(1-Math.exp(-dt*(started?9:30)));
  const stride=.70+.10*Math.max(0,me.v-1);me.phase+=go/stride*Math.PI;
  me.bobA+=((set.bob&&!(more&&more.smooth())?Math.min(1,me.v/1.1):0)-me.bobA)*(1-Math.exp(-dt*5));
  const n=Math.floor(me.phase/Math.PI+.5);if(n!=me.n){if(me.n!=null&&started&&go>0&&!(more&&more.smooth())){me.foot=-me.foot;more&&more.stepped();const d=me.x-c;const sp=place.sound,dep=place.river&&!place.still?clamp((.10-me.y)*5,0,1):place==Jungle&&Math.abs(me.t-Jungle.fallAt(me.t))<1.5?.8:0,rn=place.snow?0:set.rain;snd.step(Math.max(dep,(place.damp?.18:0)+.40*rn*(sp.hard?.8:n2(me.x*.9,me.t*.9))),sp.foot||(sp.hard?'hard':'mud'),me.foot);if(dep>.2)for(let i=0;i<8;i++)hitAt(me.x+(Math.random()-.5)*.5,me.t+.3*Math.random())}me.n=n}
  const b=me.bobA,p=me.phase,T=U.uTime.value,hand=set.bob?1:0;
  camera.position.set(me.x+Math.sin(p)*.020*b*Math.cos(me.yaw),me.y+me.eye+(me.lift||0)-Math.abs(Math.cos(p))*.042*b+.02*b+Math.sin(T*.9)*.006*hand,-me.t);
  camera.rotation.set(me.pitch+Math.sin(p*2+.6)*.0045*b+Math.sin(T*.61)*.004*hand,me.yaw+Math.sin(p+.4)*.006*b+Math.sin(T*.43)*.005*hand,Math.sin(p)*.0055*b+Math.sin(T*.37)*.003*hand+(more?more.roll():0)+(calm||more&&more.steady()?0:(place.sway||0)*(Math.sin(T*.55)+.4*Math.sin(T*.83+1))));
  camera.updateMatrixWorld();
  U.uVel.value.set(dx/Math.max(dt,.001),0,-dt_/Math.max(dt,.001)).clampLength(0,6);PU.uSpeed.value=calm?0:Math.min(1.6,me.v/1.25)*(.5+.5*set.pace/2)}

// ---------- splashes ----------
let spI=0,spDebt=0;
function hitAt(x,t){const y=place.floor&&Math.abs(x-place.x(t))<.62?place.floor(x,t):place.river?Math.max(place.height(x,t),0):place.height(x,t);spA.setXYZW(spI,x,y+.012,-t,U.uTime.value-Math.random()*.05);spI=(spI+1)%SPL}
function splashes(dt){spDebt+=dt*set.rain*set.rain*1900;let n=Math.min(spDebt|0,120);spDebt-=spDebt|0;const h=me.yaw;for(;n-->0;){const r=.6+Math.pow(Math.random(),.7)*7.5,a=-h+(Math.random()-.5)*2;if(Math.random()<.4&&!place.river){const c=world.chunks.get(Math.floor(me.t/CL)+(Math.random()*2|0)),d=c&&c.drips&&c.drips[Math.random()*c.drips.length|0];if(d){const u=Math.random();hitAt(lerp(d[0],d[2],u),lerp(d[1],d[3],u));continue}}hitAt(me.x+Math.sin(a)*r,me.t+Math.cos(a)*r)}spA.needsUpdate=true}

// ---------- weather ----------
const OFF=[0,0,0];const now={};function weather(dt){const L=more?more.light(place):place.light[set.light],k=dt>1?1:1-Math.exp(-dt*1.6);
  for(const n of['sky','lo','hi','gnd','deep','sun','blue']){const v=L[n]||OFF;now[n]=now[n]||[...v];for(let i=0;i<3;i++)now[n][i]+=(v[i]-now[n][i])*k}
  const wetR=place.snow||place.indoor?0:set.rain;
  for(const[n,v]of Object.entries({exp:L.exp,torch:L.torch,sat:L.sat,glow:L.glow||0,fog:L.fog*lerp(.35,2.0,set.mist)*(1+.3*wetR),rain:wetR,wet:lerp(place.damp??(place.snow?.25:.14),1,smooth(0,.35,wetR))}))now[n]=now[n]==null?v:now[n]+(v-now[n])*k;
  U.uSky.value.set(...now.sky);U.uFogLo.value.set(...now.lo);U.uFogHi.value.set(...now.hi);U.uGnd.value.set(...now.gnd);U.uDeep.value.set(...now.deep);
  U.uTorch.value=more?more.torch(now.torch):now.torch;U.uGlow.value=now.glow;U.uFog.value=(place==Village||place.paved?.0135:.021)*now.fog;U.uRain.value=now.rain;U.uWet.value=now.wet;U.uSunC.value.set(...now.sun).multiplyScalar(1-.62*smooth(.1,.6,wetR));U.uBlue.value.set(...now.blue).multiplyScalar(1-smooth(.1,.5,wetR));
  PU.uExp.value=now.exp;PU.uSat.value=now.sat;PU.uLens.value+=((set.lens&&set.umb=='off'?wetR*(.25+.75*smooth(-.35,.5,me.pitch)):0)-PU.uLens.value)*k;
  rainG.instanceCount=Math.round(RAIN*(wetR<.01?0:.06+.94*Math.pow(wetR,1.3))*(hq?1:.6));rain.visible=wetR>.01;
  flakes.visible=!!(place.snow||place.flake);flakeG.instanceCount=place.snow?Math.round(FLAKES*Math.pow(set.rain,1.2)):place.flakes||46;U.uFlake.value=!place.flake||place.flake=='dust'?0:place.flake=='fly'?.5:1;
  const um=set.umb!='off';brolly.visible=um;U.uUmb.value=um?1:0;U.uUmbC.value.set(...(UMB[set.umb]||UMB.black));more&&more.falls();
  // the six lights that matter most from here, fading at the edge of the list
  let ls=[];if(place.lamps)ls=place.lamps(me.t).map(l=>[l[0],l[1],l[2],l[3],[1,.66,.34]]);else if(world&&now.glow>.01){const z=-me.t,fx=U.uFwd.value.x,fz=U.uFwd.value.z;for(const[ci,c]of world.chunks)if(c.lights)for(const l of c.lights){const wz=l[2]-ci*CL,dx=l[0]-me.x,dz=wz-z,D=Math.hypot(dx,dz),ah=(dx*fx+dz*fz)/Math.max(D,.1);if(D<70)ls.push([l[0],l[1],wz,l[3]*(l[5]?.80+.12*Math.sin(U.uTime.value*7.3+Math.sin(U.uTime.value*3.1)*2)+.10*Math.sin(U.uTime.value*17.7+1):1),l[4],D*(ah<-.3?2.2:1)/(l[3]+.35)])}
    ls.sort((a,b)=>a[5]-b[5]);const cut=ls[6]?ls[6][5]:1e9;ls=ls.slice(0,6);for(const l of ls)l[3]*=clamp((cut-l[5])/(cut*.12+.01),0,1)}
  const own=more&&more.lamp();if(own){ls=ls.slice(0,5);ls.unshift(own)}
  for(let i=0;i<6;i++){const l=ls[i],u=U.uLamp.value[i];if(l){u.set(l[0],l[1],l[2],now.glow*l[3]);U.uLampC.value[i].set(...l[4])}else u.set(0,-99,0,0)}}

// ---------- frame ----------
let last=0,slow=0,avg=16,cool=0;
function tick(dt){U.uTime.value=(U.uTime.value+dt)%3600;more&&more.tick(dt);move(dt);weather(dt);if(set.rain>.01&&!place.snow&&!place.indoor)splashes(dt);far(dt);more&&more.late(dt);
  U.uCam.value.copy(camera.position);camera.getWorldDirection(U.uFwd.value);
  if(!world.step(me.t)&&Math.abs(me.t-(world.at??-99))>1){world.at=me.t;world.thin(me.t)}
  const sp=place.sound,num=v=>typeof v=='function'?v(me.t):v||0;let water=num(sp.water);if(place==River||place==Gorge)water*=clamp(1.15-(place.shore(me.t)-(me.x-place.x(me.t)))/11,.25,1);
  const trees=/woods/.test(place.is||'')||(sp.foot=='leaves'&&place!=PLACES.cliffs)||['river','steps','jungle','bamboo','cherry','bayou','mangrove'].includes(set.place);
  const heard={key:set.place,still:!!place.still,snow:!!place.snow,indoor:!!place.indoor,trees,rain:place.snow?0:set.rain*(place.indoor?.45:1),water,rapid:place.rapid?place.rapid(me.t):.5,side:Math.cos(me.yaw),roof:num(sp.roof),wind:(sp.wind||0)*(place.snow?.6+.8*set.rain:1),birds:(sp.birds||0)*(set.light=='night'?0:set.light=='dusk'?.35:1)*(1-.8*set.rain),crickets:(sp.crickets||(set.light=='night'&&!sp.hard&&!place.snow?.5:0))*(1-.8*set.rain),city:sp.city||0,fire:sp.fire?Math.exp(-((place.fireNear?place.fireNear.bind(place):(()=>1))(me.t)**2)/60):0,umb:set.umb!='off',hush:sp.hush||0,surf:sp.surf||0,drip:sp.drip||0,hard:sp.hard,paused:paused||!started,onThunder:()=>rumble(.35,.15,1400)};more&&more.sound(heard);snd.update(heard);
  if(started)$('dist').textContent=more?more.far(me.dist):Math.floor(me.dist)+' m'}
function loop(ms){requestAnimationFrame(loop);readPad((ms-last)/1000);if(document.hidden||held){last=ms;return}
  const raw=ms-last;last=ms;const dt=Math.min(.05,Math.max(.001,raw/1000));tick(dt);draw(dt);
  tune(raw)}
// Auto: hold a smooth frame rate, and spend whatever is spare on more pixels, up to 4K
let rest=0,stall=0,weak=false;
function tune(raw){if(set.quality!='auto'||!started)return;if(raw>=2500){if(++stall>1&&hq){weak=true;quality('low');scale=.7;resize()}return}stall=0;avg=avg*.95+Math.min(raw,250)*.05;rest--;if(--cool>=0)return;
  if(avg>25||avg>20.5&&scale>1){ceil=scale*.95;if(scale>.5){scale=Math.max(.45,scale*.85);resize()}else if(hq){weak=true;quality('low');scale=.7;resize()}cool=70;rest=240}
  else if(avg<17.6&&hq&&rest<0&&scale*1.12<=ceil){const a=W*H,b=scale;scale*=1.12;resize();if(W*H==a){scale=b;rest=900}cool=70;rest=Math.max(rest,150)}
  else if(ceil<9&&rest<-1500){ceil*=1.12;rest=0}}
let held=false,horizon=null,cars=[],more=null;
const UMB={black:[.016,.018,.026],yellow:[.86,.56,.012],red:[.62,.030,.020],blue:[.035,.16,.52],green:[.035,.26,.09],pink:[.80,.22,.36],plum:[.24,.05,.30],white:[.78,.78,.74]};const AX={x:V3(1,0,0),y:V3(0,1,0),z:V3(0,0,1)};
// a storm lights the cloud now and then: one slow swell, never a strobe, and none under reduced motion
let flash=0,flashNext=14;
function storm(dt){if(!place.storm||calm||set.rain<.35){flash=0;return}flashNext-=dt;if(flashNext<0){flashNext=16+Math.random()*26;flash=1;setTimeout(()=>{if(snd.c&&!snd.muted&&!paused&&started)snd.thunder()},900+Math.random()*2200)}flash*=Math.exp(-dt*2.2);const k=1+flash*(set.light=='night'?5:1.1)*(1-Math.exp(-(1-flash)*9));U.uSky.value.multiplyScalar(k);U.uFogHi.value.multiplyScalar(k);U.uFogLo.value.multiplyScalar(1+(k-1)*.5)}
function far(dt){storm(dt);if(horizon)horizon.position.z=-me.t;for(const m of cars){const u=m.userData;
  if(u.fly){const T=U.uTime.value,h=u.ph||0,per=u.per||165;let t=u.b+(u.v||0)*T;t+=Math.round((me.t+(u.off??30)-t)/per)*per;const rs=u.rise?(T*u.rise+h*31)%u.top:0;m.visible=!u.top||rs<u.top*.985;m.position.set((u.abs?0:place.x(t))+(u.dx||0)+Math.sin(T*(u.wx||.2)+h)*(u.ax||0),(u.y||0)+(u.gy?place.y(t):0)+rs+Math.sin(T*(u.wy||.3)+h)*(u.ay||0),-t);m.rotation.set(0,(u.yaw||0)+Math.sin(T*.21+h)*(u.ry||0)+(u.turn||0)*T,Math.sin(T*(u.wz||.5)+h)*(u.rz||0));if(u.loc)m.scale.y=1.0005;if(u.ride){const Y=q=>place.y(0)+coasterY(q,u.lane),e=.6;m.position.set(place.x(t)+(u.lane?-7.4:6.6),Y(t)+.1,-t);m.rotation.set(Math.atan2(Y(t+e)-Y(t-e),2*e),0,0)}continue}
  if(u.spin){const t=Math.round((me.t+(u.off??18)-u.b)/u.per)*u.per+u.b,x=place.x(t)+u.dx;m.position.set(x,(u.flat?place.y(t):place.height(x,t))+u.y,-t);m.rotation.set(0,u.yaw||0,0);m.rotateOnAxis(AX[u.axis||'z'],(U.uTime.value*u.spin+(u.ph||0))%TAU);continue}u.p+=u.v*dt;let q=u.p-me.t;if(q>125)u.p-=165;if(q<-40)u.p+=165;m.position.set(u.d,-.14,-u.p)}
  if(brolly.visible){const c=camera.position,y=me.yaw,sw=Math.sin(me.phase)*.010*me.bobA;brolly.position.set(c.x+Math.cos(y)*(.10+sw)-Math.sin(y)*.10,c.y+.235+Math.abs(sw),c.z-Math.sin(y)*.10-Math.cos(y)*.10);brolly.rotation.set(-.05+me.pitch*.30,y+.22,.05+sw,'YXZ')}}

// ---------- places ----------
const U0={path:[1,1,1,1],floor:[1,1,1,1],rock:[0,0,0,0],leafy:0,grass:0,murk:1,mud:[.205,.150,.098],open:0,ridge:0,cloud:0,line:0,stars:0,dap:0,farK:.06,caus:0,lava:0,strata:0,low:-99,glowSea:0,paveC:[1,1,1],sand:0,sea:0,aurora:0,flake:[0,0,0,0],pave:1,sun:[0,1,0]};
function enter(name,keep){if(set.quality=='auto'){ceil=9;if(!hq&&!weak)quality('auto')}entered=true;place=PLACES[name];set.place=name;U.uAlien.value=place.alien||0;U.uClean.value=place.clean??(place.indoor&&place.land=='ground'?.6:0);const mm=set.mem[name]||place.def;for(const k of['light','rain','mist','umb'])set[k]=mm[k]??place.def[k];
  // let go of the last place's memory; plant shapes stay for a return visit
  if(world&&world.place!=place){for(const c of[...world.chunks.values(),...world.free]){c.group.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.geometry)o.geometry.dispose()});scene.remove(c.group)}world=null}
  if(!world)world=new World(scene,M,name=='river'?(plants=plants||buildPlants(M)):place.plants(name=='village'?(plants=plants||buildPlants(M)):null,M),place);
  if(horizon){scene.remove(horizon);horizon.traverse(o=>o.geometry&&o.geometry.dispose());horizon=null}for(const m of cars){scene.remove(m);m.geometry.dispose()}cars=[];
  if(place.horizon){horizon=place.horizon(M);horizon.traverse(o=>{if(!o.userData.sea)o.layers.enable(1)});scene.add(horizon)}if(place.traffic){cars=place.traffic(M);for(const m of cars)scene.add(m)}
  const u={...U0,...place.u};U.uPathC.value.set(...u.path);U.uFloorC.value.set(...u.floor);U.uRockC.value.set(...u.rock);U.uLeafy.value=u.leafy;U.uGrass.value=u.grass;U.uMurk.value=u.murk;U.uMud.value.set(...u.mud);U.uOpen.value=u.open;U.uAir.value=u.open>.2?0:1;U.uRidge.value=u.ridge;U.uCloud.value=u.cloud;U.uLine.value=u.line;U.uStars.value=u.stars;U.uDap.value=u.dap;U.uFarK.value=u.farK;U.uCaus.value=u.caus;U.uLava.value=u.lava;U.uStrata.value=u.strata;U.uLow.value=u.low;U.uGlowSea.value=u.glowSea;U.uPaveC.value.set(...u.paveC);U.uSand.value=u.sand;U.uSea.value=u.sea;U.uAurora.value=u.aurora;U.uFlakeC.value.set(...u.flake);U.uPave.value=u.pave;U.uSunD.value.set(...u.sun).normalize();U.uSnow.value=place.snow?1:0;{const w=place.lawn||{};U.uLawn.value.set(w.h??lerp(.17,.30,u.grass),w.w??.0105,1,0);U.uLawnC.value.set(...(w.c||[.030,.060,.012]));U.uLawnT.value.set(...(w.t||[lerp(.13,.19,u.grass),lerp(.215,.29,u.grass),.050]))}plotAt=null;U.uStill.value=place.still?1:0;
  if(!keep){me.t=place.start||8;me.dist=0}for(const m of cars)m.userData.p+=me.t;me.x=place.x(me.t);me.y=place.floor?place.floor(me.x,me.t):place.height(me.x,me.t);me.dir=1;me.yaw=yawTo=-heading(me.t)+(place.gaze||0);me.pitch=pitchTo=place.pitch??(place.gaze!=null?-.08:-.13);me.v=0;me.dx=me.dt=0;setAuto(place.def.auto!==false);for(const k in now)delete now[k];more&&more.entered()}
async function grow(name,bar){enter(name);const n=9*7;let i=0;while(world.step(me.t)){i++;if(i%3==0){bar&&bar(Math.min(1,i/n));await new Promise(r=>setTimeout(r))}}world.thin(me.t)}
// the big arm shows the way there filling up; the last view stays put until the new place has grown
async function go(name){if(held||name==set.place)return;save();held=true;const g=$('go'),was=document.activeElement;g.disabled=true;g.style.setProperty('--p',0);mark(name);$('goName').textContent=PLACES[name].name;$('goText').textContent=PLACES[name].arriving;await new Promise(r=>setTimeout(r,60));
  try{await grow(name,p=>g.style.setProperty('--p',p))}finally{held=false;g.disabled=false}
  $('goText').textContent=goWord();tick(.016);ui();save();if(was==g)g.focus()}
const goWord=()=>started?'Walk on from here':'Start walking';
const pics=()=>[...$('picks').querySelectorAll('button')],mark=k=>{for(const b of pics())b.setAttribute('aria-pressed',b.dataset.v==k)};

// ---------- controls ----------
function setAuto(v){me.auto=v;$('walkText').textContent=v?'Stop':'Walk on'}
// what a dial reads, in the words a walker would use
const WORDS={rain:[[.02,'Dry'],[.2,'Drizzle'],[.45,'Light rain'],[.68,'Steady rain'],[.88,'Heavy rain'],[9,'Downpour']],snow:[[.02,'None falling'],[.2,'A few flakes'],[.45,'Light snow'],[.68,'Steady snow'],[.88,'Heavy snow'],[9,'Blizzard']],
  mist:[[.08,'Clear'],[.3,'Haze'],[.55,'Misty'],[.82,'Thick mist'],[9,'Fog']],pace:[[.85,'Dawdle'],[1.15,'Amble'],[1.55,'Walk'],[2.05,'Brisk'],[9,'March']],vol:[[.01,'Silent'],[.35,'Quiet'],[.75,'Middling'],[9,'Loud']]};
const SUNX={morning:[46,64],day:[139,24],dusk:[232,62],night:[326,30]};
{let h='';for(let i=0;i<44;i++){const x=(i*83)%372,y=(i*47)%112;h+=`<path data-i="${i}" d="M${x} ${y}l-3 11"/>`}$('wet').innerHTML=h}
function ui(){const p=PLACES[set.place],dry=!!p.dry;
  for(const k of['rain','mist','pace','vol']){const e=$(k),v=set[k],w=WORDS[k=='rain'&&p.snow?'snow':k].find(a=>v<a[0])[1];e.value=v;e.closest('.dial').style.setProperty('--v',(v-e.min)/(e.max-e.min));$(k+'Say').textContent=w;e.setAttribute('aria-valuetext',w)}
  $('lens').checked=set.lens;$('bob').checked=set.bob;
  for(const id of['light','quality','umb'])for(const b of $(id).children)b.setAttribute('aria-pressed',b.dataset.v==set[id]);
  $('sky').className='sky-'+set.light;$('sun').style.transform=`translate(${SUNX[set.light][0]}px,${SUNX[set.light][1]}px)`;for(const v of document.querySelectorAll('.veil'))v.setAttribute('opacity',(set.mist*.62).toFixed(2));
  const wet=dry?0:Math.round(set.rain*44);for(const e of $('wet').children)e.setAttribute('opacity',+e.dataset.i<wet?(p.snow?.95:.75):0);$('wet').setAttribute('stroke-width',p.snow?3.4:1.5);$('wet').setAttribute('stroke-dasharray',p.snow?'.1 30':'none');
  mark(set.place);$('rainName').textContent=p.snow?'Snow':'Rain';const g=$('rain').closest('label');g.classList.toggle('snow',!!p.snow);g.hidden=$('umb').parentNode.hidden=dry;
  $('here').textContent=$('where').textContent=$('goName').textContent=p.name;$('blurb').textContent=p.blurb||'';
  $('mute').textContent=set.muted?'Unmute':'Mute';snd.muted=set.muted;snd.vol=set.vol}
for(const k of['rain','mist','pace','vol'])$(k).oninput=e=>{set[k]=+e.target.value;ui();save()};
for(const k of['lens','bob'])$(k).onchange=e=>{set[k]=e.target.checked;save()};
$('light').onclick=e=>{const b=e.target.closest('button');if(b){set.light=b.dataset.v;ui();save()}};
$('quality').onclick=e=>{const b=e.target.closest('button');if(b){set.quality=b.dataset.v;quality(set.quality);ui();save()}};
$('umb').onclick=e=>{const b=e.target.closest('button');if(b){set.umb=b.dataset.v;ui();save()}};
const KIND={indoors:'library subway glasshouse terminus aquarium arcade station cave crystal icecave',ancient:'moor temple marble castle cloister aqueduct pyramids ghost churchyard gates oldtown',moving:'railway seapier towpath station rooftops containers highway terminus',story:'toadstool treehouses canopy funfair pumpkin wisteria maze',space:'mars moon icemoon station rocketpad observatory crystal',woods:'river wood snow board steps jungle camp bamboo redwood birches bluebells fireflies gates railway',water:'park beach cliffs cherry bayou salt fjord mangrove oasis glow canalcity harbour island seafloor',open:'gorge canyon dunes alps lava glacier savanna moor saguaro clouds cave aurora moon road',fields:'lavender rice wheat tulips sunflowers vineyard tea',towns:'village oldtown york sing alley canalcity harbour terrace island medina neon winter'};
for(const k in PLACES)if(PLACES[k].is)for(const g of PLACES[k].is.split(' '))KIND[g]+=' '+k;
const GROUPS=[['all','Every place'],['woods','Woods'],['water','Water'],['open','Wild and far'],['fields','Fields'],['towns','Towns'],['indoors','Indoors'],['ancient','Long ago'],['moving','On the move'],['story','Storybook'],['space','Other worlds']],inKind={};
for(const[k]of GROUPS)inKind[k]=new Set(k=='all'?Object.keys(PLACES):KIND[k].split(' '));
$('sift').innerHTML=GROUPS.map(([k,n])=>`<button class="arm" data-k="${k}" aria-pressed="${k=='all'}"><span>${n}</span><b>${inKind[k].size}</b></button>`).join('');
{const home=k=>PLACES[k].is?PLACES[k].is.split(' ')[0]:GROUPS.slice(1).find(([g])=>inKind[g].has(k))[0];$('picks').innerHTML=GROUPS.slice(1).map(([g,n])=>{const L=Object.keys(PLACES).filter(k=>home(k)==g);return`<section data-g="${g}"><h2>${n}</h2><div class="sheet">${L.map(k=>`<button data-v="${k}"><img src="thumbs/${k}.jpg" alt="" width="528" height="352" loading="lazy" decoding="async"><span>${PLACES[k].name}</span></button>`).join('')}</div></section>`}).join('')}
let kindNow='all';
const narrow=v=>{kindNow=v;const S=inKind[v],raw=$('seek').value.trim(),q=raw.toLowerCase();let n=0;for(const b of pics()){const p=PLACES[b.dataset.v];b.hidden=!S.has(b.dataset.v)||more&&!more.shows(b.dataset.v)||!!q&&!(p.name+' '+p.blurb+' '+(p.is||'')).toLowerCase().includes(q);n+=!b.hidden}
  const secs=GROUPS.slice(1).map(([g])=>$('picks').querySelector(`[data-g=${g}]`));if(v!='all'||secs[0]!=$('picks').firstChild){secs.sort((a,b)=>(b.dataset.g==v)-(a.dataset.g==v));$('picks').append(...secs)}
  $('picks').classList.toggle('one',v!='all'||!!q);$('none').hidden=n>0;$('lost').textContent='\u201c'+raw+'\u201d';$('tally').textContent=q?n+(n==1?' place':' places'):'';
  for(const b of $('sift').children)b.setAttribute('aria-pressed',b.dataset.k==v);$('picks').scrollTop=0;const s=$('start');if(small()&&s.scrollTop>$('find').offsetTop-52)s.scrollTop=$('find').offsetTop-52};

$('sift').onclick=e=>{const b=e.target.closest('button');if(b){$('seek').value='';narrow(b.dataset.k);if(small())b.scrollIntoView({inline:'center',block:'nearest'})}};
$('seek').oninput=()=>narrow($('seek').value.trim()?'all':kindNow);
$('all').onclick=()=>{$('seek').value='';narrow('all');$('seek').focus()};
$('lucky').onclick=async()=>{const a=pics().filter(b=>!b.hidden&&b.dataset.v!=set.place);if(!a.length||held)return;await go(a[Math.random()*a.length|0].dataset.v);begin()};
$('picks').onclick=async e=>{const b=e.target.closest('button');if(!b||held)return;const again=b.dataset.v==set.place;await go(b.dataset.v);if(started&&!again||again&&started)begin()};
// the picture wall doubles as the start screen and the "somewhere else" screen
const wall=()=>{panel(false);$('goText').textContent=goWord();$('start').classList.remove('gone');$('hud').classList.add('off');$('stick').hidden=true;($('picks').querySelector('[aria-pressed=true]')||$('go')).focus()};
const wallOpen=()=>!$('start').classList.contains('gone');$('other').onclick=$('places').onclick=wall;
$('walk').onclick=()=>setAuto(!me.auto);
const toggleMute=()=>{set.muted=!set.muted;ui();save()};$('mute').onclick=toggleMute;
// inside Jack's game library the page is framed and opened with ?library
const inLib=/[?&]library/.test(location.search)&&parent!==self,tell=m=>{if(inLib)parent.postMessage(m,location.origin)};
if(inLib){$('leave').hidden=false;$('leave').onclick=()=>tell({type:'library:exit'})}
const panel=v=>{$('panel').hidden=!v;tell({type:'library:back',show:v});$('set').setAttribute('aria-expanded',v);if(v&&document.pointerLockElement)document.exitPointerLock()};
$('set').onclick=()=>panel($('panel').hidden);
$('full').onclick=()=>{try{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();p&&p.catch&&p.catch(()=>{$('full').textContent='Filling the screen is blocked here'})}catch(e){$('full').textContent='Filling the screen is blocked here'}};
function begin(){if($('go').disabled||held||started&&!wallOpen())return;started=true;tell({type:'library:back',show:false});snd.start();$('start').classList.add('gone');$('hud').classList.remove('off');$('stick').hidden=!touch;cv.focus({preventScroll:true})}
$('go').onclick=begin;

$('keys').textContent=touch?'You walk on your own. Drag to look round, or steer with the round pad.':'You walk on your own. Drag to look round, W A S D to steer, P to come back to this board.';
$('every').tBodies[0].innerHTML=[['Steer','W A S D or arrows','Left stick'],['Look round','Drag the mouse','Right stick'],['Hurry','Shift','Right trigger'],['Stop, walk on','Space','A'],['Places','P','View'],['Your kit','O, or 1 to 8','Menu'],['Time of day','Y','Y'],['Rain','[ and ]','Bumpers'],['Mist','− and =','D-pad up, down'],['Umbrella','U','X'],['Look ahead','R','Right stick, press'],['Look closer','Z, or the wheel',''],['Take a picture','K','Left stick, press'],['Turn round','T','B'],['Jump','J',''],['Sit, stand','C',''],['How you go','V',''],['Up and down, flying','E and Q',''],['Next friend','B',''],['Whistle','G','Left trigger'],['Something to carry','I',''],['Next film','L',''],['Music','N',''],['Favourite','F',''],['Mute','M',''],['Hide these signs','H','']].map(r=>`<tr><th scope="row">${r[0]}</th><td>${r[1]||'On this board'}</td><td>${r[2]||'On this board'}</td></tr>`).join('').replaceAll('<td>On this board</td>','<td>On this board</td>');
// the signs step back when nothing has been touched for a while, and return at the first move
let stir=0;const awake=()=>{stir=performance.now();$('hud').classList.remove('idle')};for(const n of['pointermove','pointerdown','keydown'])addEventListener(n,awake,{passive:true});
setInterval(()=>{if(started&&!wallOpen()&&$('panel').hidden&&more.hud()&&performance.now()-stir>more.hud()*1000)$('hud').classList.add('idle')},1000);
cv.onpointerdown=e=>{if(!$('panel').hidden){panel(false)}drag={id:e.pointerId,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(_){}};
cv.onpointermove=e=>{if(!drag||drag.id!=e.pointerId)return;const k=(e.pointerType=='touch'?.0052:.0038);look(-(e.clientX-drag.x)*k,-(e.clientY-drag.y)*k);drag.x=e.clientX;drag.y=e.clientY};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
addEventListener('keydown',e=>{const k=e.key.toLowerCase(),inUi=e.target.closest&&e.target.closest('#panel,button,input,summary');
  if(k=='escape'){if(started&&wallOpen())begin();return panel(false)}if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(wallOpen()){if(e.target.id=='seek')return;if(k=='enter'&&!inUi)begin();if(started&&k=='p')begin();return}
  if(k=='p')return wall();if(k=='u'){const o=['off',...Object.keys(UMB)];set.umb=o[(o.indexOf(set.umb)+1)%o.length];ui();save();return}
  if(e.target.matches&&e.target.matches('textarea,input:not([type=range]):not([type=checkbox])'))return;if(inUi&&(k==' '||k=='enter'||k.startsWith('arrow')))return;if(more.key(k,e))return;
  if(k==' '){e.preventDefault();if(me.auto){me.v=0;me.dx=me.dt=0}setAuto(!me.auto);return}
  if(k=='m')toggleMute();if(k=='h')$('hud').classList.toggle('off');if(k.startsWith('arrow'))e.preventDefault();keys[k]=true});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
{const s=$('stick'),n=s.firstElementChild;let id=null;const at=e=>{const b=s.getBoundingClientRect(),x=(e.clientX-b.left-b.width/2)/44,y=(e.clientY-b.top-b.height/2)/44,l=Math.max(1,Math.hypot(x,y));stick.x=x/l;stick.y=y/l;n.style.transform=`translate(${stick.x*36}px,${stick.y*36}px)`};
 s.onpointerdown=e=>{id=e.pointerId;s.setPointerCapture(id);at(e)};s.onpointermove=e=>{if(e.pointerId==id)at(e)};s.onpointerup=s.onpointercancel=()=>{id=null;stick.x=stick.y=0;n.style.transform=''}}

// ---------- game controller (standard mapping) ----------
let padWas=[],padSeen=false,padLive=null,repeat=0;
const dead=v=>{const a=Math.abs(v);return a<.14?0:Math.sign(v)*Math.pow((a-.14)/.86,1.5)};
function rumble(strong,weak,ms){try{const a=padLive&&padLive.vibrationActuator;if(a&&!calm)a.playEffect('dual-rumble',{duration:ms,strongMagnitude:strong,weakMagnitude:weak}).catch(()=>{})}catch(e){}}
const fields=()=>[...$('panel').querySelectorAll('button:not(:disabled),input,summary')].filter(e=>e.offsetParent);
function readPad(dt){let g=null;try{for(const p of navigator.getGamepads?navigator.getGamepads():[])if(p&&p.connected&&(p.mapping=='standard'||p.axes.length>=4)){g=p;if(p.buttons.some(b=>b.pressed))break}}catch(e){}
  padLive=g;if(!g){if(padSeen){pad.mx=pad.my=pad.lx=pad.ly=pad.run=0;padSeen=false}return}
  if(!padSeen){padSeen=true;padHelp()}if(g.buttons.some(b=>b.pressed)||g.axes.some(a=>Math.abs(a)>.3))awake();
  dt=Math.min(dt,.05);const ax=g.axes,B=g.buttons.map(b=>b.pressed),hit=i=>B[i]&&!padWas[i],open=!$('panel').hidden;
  pad.mx=dead(ax[0]||0);pad.my=dead(ax[1]||0);look(dead(ax[2]||0)*2.5*dt,dead(ax[3]||0)*1.7*dt);pad.run=g.buttons[7]?g.buttons[7].value:0;
  if(wallOpen()){if(hit(4)||hit(5)){const F=[...$('sift').querySelectorAll('button')],q=F.findIndex(b=>b.getAttribute('aria-pressed')=='true');F[(q+(hit(5)?1:-1)+F.length)%F.length].click()}if(hit(3))$('lucky').click();
    const P=pics().filter(b=>!b.hidden),i=P.indexOf(document.activeElement);if(hit(0)||hit(9)){if(i>=0&&P[i].dataset.v!=set.place&&hit(0))P[i].click();else begin()}else if(hit(1)&&started)begin();
    const h=(hit(15)?1:0)-(hit(14)?1:0),v=(hit(13)?1:0)-(hit(12)?1:0);if((h||v)&&P.length){let q;if(i<0)q=P.find(b=>b.dataset.v==set.place)||P[0];else if(h)q=P[clamp(i+h,0,P.length-1)];
      else{const a=P[i].getBoundingClientRect(),y=a.top;let best=1e9;q=P[i];for(const b of P){const c=b.getBoundingClientRect(),d=(c.top-y)*v;if(d<8)continue;const w=d*4+Math.abs(c.left-a.left);if(w<best){best=w;q=b}}}q.focus();q.scrollIntoView({block:'nearest'})}}
  else{
    if(hit(8)&&!B[9]&&!open){wall()}
    else if(hit(9)&&!B[8]){panel(!open);if(!open)fields()[0]?.focus()}
    else if(open){const f=fields(),i=f.indexOf(document.activeElement);if(hit(1))panel(false);if(hit(0)&&i>=0&&f[i].type!='range')f[i].click();
      if(hit(12)||hit(13)){const e=f[(Math.max(i,0)+(hit(13)?1:-1)+f.length)%f.length];e.focus();e.scrollIntoView({block:'nearest'})}
      repeat-=dt;const lr=(B[15]?1:0)-(B[14]?1:0);if(lr&&i>=0&&(hit(14)||hit(15)||repeat<0)){repeat=hit(14)||hit(15)?.35:.06;const e=f[i];if(e.type=='range'){e.value=+e.value+lr*(e.max-e.min)/25;e.dispatchEvent(new Event('input'))}else if((hit(14)||hit(15))&&f[i+lr])f[i+lr].focus()}}
    else{if(hit(0)){if(me.auto){me.v=0;me.dx=me.dt=0}setAuto(!me.auto)}
      if(hit(2)){const o=['off',...Object.keys(UMB)];set.umb=o[(o.indexOf(set.umb)+1)%o.length];ui();save()}if(hit(3)){const l=['morning','day','dusk','night'];set.light=l[(l.indexOf(set.light)+1)%4];ui();save()}
      if(hit(10))more.snap();if(hit(1))more.key('t');if(hit(6))more.key('g');if(hit(11)){yawTo=-heading(me.t);pitchTo=-.13}
      const r=(B[5]||B[15]?1:0)-(B[4]||B[14]?1:0),m=(B[12]?1:0)-(B[13]?1:0);if(r||m){set.rain=clamp(set.rain+r*dt*.5,0,1);set.mist=clamp(set.mist+m*dt*.5,0,1);ui();save()}}}
  padWas=B}
function padHelp(){$('keys').textContent='Controller ready. Left stick steers, right stick looks, A stops or goes, and View brings you back to this board.'}
addEventListener('gamepadconnected',padHelp);

// ---------- everything else you can take on a walk: more.js ----------
more=More({$,U,PU,M,me,set,keys,save,ui,snd,scene,camera,renderer,cv,PLACES,UMB,KIND:inKind,GROUPS,calm,touch,AX,go,panel,wall,wallOpen,begin,draw,setAuto,awake,narrow,rumble,flakes,flakeG,goWord,look,heading,GONE:()=>$('start').classList.contains('gone'),
  get place(){return place},get world(){return world},get started(){return started},get held(){return held},get W(){return W},get H(){return H},get kindNow(){return kindNow},get cars(){return cars},storm:()=>{flash=1;flashNext=20},turn(a){yawTo+=a},aimPitch(p){pitchTo=p},get yawTo(){return yawTo},sharp(f){const u=ultra,s=scale,a=[W,H];ultra=true;resize();try{f()}finally{ultra=u;scale=s;resize()}}});
// ---------- start ----------
addEventListener('resize',resize);document.addEventListener('visibilitychange',()=>{paused=document.hidden;if(snd.c)paused?snd.hold(true):started&&snd.hold(false)});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('The graphics card stopped','Your settings are saved. Load the page again, and if it keeps happening set Picture to Low.')});
(async()=>{const bar=p=>$('go').style.setProperty('--p',p),rest=()=>new Promise(r=>setTimeout(r,16));await rest();
  const T2=big?2:1;U.uNoise.value=bake(GLSL.bakeNoise,512*T2);bar(.04);await rest();U.uNrm.value=bake(GLSL.bakeNormal,1024*T2);
  for(const[k,m]of[['uClay',0],['uFloor',1],['uClayN',2],['uFloorN',3]]){U[k].value=bake(GLSL.bakeGround,1024*T2,{uMode:{value:m}});await rest()}bar(.14);
  U.uAtlas.value=paintAtlas(T2);bar(.28);await rest();
  bar(.4);await rest();quality(set.quality);
  mark(set.place);$('goName').textContent=PLACES[set.place].name;$('blurb').textContent=PLACES[set.place].blurb;$('goText').textContent=PLACES[set.place].arriving;await grow(set.place,p=>bar(.4+.55*p));ui();weather(9);tick(.016);renderer.compile(scene,camera);
  $('goText').textContent='Start walking';$('go').disabled=false;bar(1);{const b=pics().find(b=>b.dataset.v==set.place);if(b&&!small())$('picks').scrollTop=Math.max(0,b.getBoundingClientRect().top-$('picks').getBoundingClientRect().top-innerHeight*.3)}
  if(!window.__still)requestAnimationFrame(m=>{last=m;loop(m)})
})().catch(e=>{console.error(e);fail('The forest did not grow','Something went wrong while building this place ('+e.message+'). Loading it again usually fixes it.')});
window.rainwalk={me,pad:readPad,set,U,PU,tick,draw,begin,go,enter,weather,look,get world(){return world},renderer,scene,camera,frame:tune,hi:()=>[W,H,hq,ultra,scale,SH.n,big],size:(w,h,l)=>{hq=l!==0;W=0;scale=1;resize()},jump(t,yaw,pitch){me.t=t;me.x=place.x(t);me.y=place.height(me.x,t);if(place.floor)me.y=place.floor(me.x,t);yawTo=me.yaw=-heading(t)+(yaw||0);pitchTo=me.pitch=pitch??-.13;while(world.step(t));world.thin(t)}};
}}
