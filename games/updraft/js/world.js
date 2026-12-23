// Rooftop, skyline, court, hoops, vents and crowd. All drawn or modelled in code.
import * as THREE from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {fanBodies} from './body.js';
const {PI,sin,cos,random,floor,abs,max,min}=Math;
export const HX=11.75,RIM=3.05,VENTS=[[-6,-3.6],[-6,3.6],[6,-3.6],[6,3.6],[0,0]];
const WHITE=new THREE.Color('#fff'),rr=(a,b)=>a+random()*(b-a);
export const THEMES={
 noon:{top:'#0b1620',hor:'#4b5f6b',low:'#1d2a33',sun:[12,24,15],sunC:'#ffeed8',sunI:2.7,amb:.2,fog:'#2b3942',fd:.0042,cloud:1,cloudC:'#53636d',exp:.86,bloom:.34,crowd:.34,sunk:.12,
  line:'#f0dfc0',mir:.3,court:['#86694a','#9c3018','#12303f','#4a5f63'],deck:'#4a4c4b',bld:['#39444b','#2c3a43','#4a3d38','#33434d','#46302d'],glow:.9,env:.6,lights:1},
 dusk:{top:'#121530',hor:'#8c5648',low:'#33232e',sun:[-15,17,15],sunC:'#ffd2ae',sunI:2.7,amb:.3,fog:'#3b2c38',fd:.0055,cloud:.85,cloudC:'#8a4a48',exp:.86,bloom:.36,crowd:.36,sunk:.7,
  line:'#ffe2c0',mir:.32,court:['#41606f','#a8582a','#241a28','#2c4656'],deck:'#463a3c',bld:['#2f2a3c','#45303a','#262c42','#523436','#202640'],glow:.95,env:.55,water:'#6e3a40'},
 night:{top:'#010606',hor:'#0e3432',low:'#061516',sun:[9,22,13],sunC:'#dff5ee',sunI:2.1,amb:.2,fog:'#081d1f',fd:.006,cloud:.35,cloudC:'#1b4643',exp:.86,bloom:.5,crowd:.3,sunk:.08,star:1,
  line:'#d9efe6',mir:.38,court:['#47706a','#a83c1e','#071a1d','#2c524e'],deck:'#162427',bld:['#0f1c20','#132428','#0d181d','#182a2c','#0a1417'],glow:1.4,env:.7,lights:1},
};
function cv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c}
const tex=(c,o={})=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=16;return Object.assign(t,o)};

function courtCanvas(T){ // 32 x 18 m, the painted slab
  const W=4096,H=2304,k=W/32;const[main,key,out,deep]=T.court;
  return cv(W,H,(g)=>{
    const X=x=>(x+16)*k,Y=z=>(z+9)*k,rect=(x,z,w,h)=>g.fillRect(X(x),Y(z),w*k,h*k);
    g.fillStyle=out;g.fillRect(0,0,W,H);g.fillStyle=main;rect(-13,-7,26,14);
    g.save();g.beginPath();g.rect(X(-13),Y(-7),26*k,14*k);g.clip();
    // wind ribbons that rise out of the centre vent and wrap the court
    for(const s of[1,-1])for(let i=0;i<5;i++){g.strokeStyle=i%2?key:deep;g.globalAlpha=i%2?.9:.75;g.lineWidth=k*(i%2?.16:.62-.06*i);g.beginPath();
      for(let t=0;t<=1;t+=.01){const x=s*(t*14.5),z=s*(sin(t*3.6+i*.09)*(3.6-i*.75)*(1-t*.15)+(i-2)*.72*t);t?g.lineTo(X(x),Y(z)):g.moveTo(X(x),Y(z))}g.stroke()}
    g.globalAlpha=1;g.restore();
    g.fillStyle=key;for(const s of[1,-1]){rect(s>0?13-5.8:-13,-2.45,5.8,4.9)}
    g.strokeStyle=T.line;g.lineWidth=.075*k;const L=(...p)=>{g.beginPath();p.forEach(([x,z],i)=>i?g.lineTo(X(x),Y(z)):g.moveTo(X(x),Y(z)));g.stroke()};
    g.strokeRect(X(-13),Y(-7),26*k,14*k);L([0,-7],[0,7]);g.beginPath();g.arc(X(0),Y(0),1.8*k,0,7);g.stroke();
    for(const s of[1,-1]){const b=s*13,h=s*HX;L([b,-2.45],[b-s*5.8,-2.45],[b-s*5.8,2.45],[b,2.45]);
      g.beginPath();g.arc(X(b-s*5.8),Y(0),1.8*k,s>0?PI/2:-PI/2,s>0?PI*1.5:PI/2);g.stroke();
      const a=Math.asin(6.05/6.6),cx=h-s*6.6*cos(a);L([b,-6.05],[cx,-6.05]);L([b,6.05],[cx,6.05]);
      g.beginPath();s>0?g.arc(X(h),Y(0),6.6*k,PI-a,PI+a):g.arc(X(h),Y(0),6.6*k,-a,a);g.stroke();
      g.beginPath();s>0?g.arc(X(h),Y(0),1.2*k,PI/2,PI*1.5):g.arc(X(h),Y(0),1.2*k,-PI/2,PI/2);g.stroke()}
    g.fillStyle=main;g.textAlign='center';g.textBaseline='middle';
    for(const s of[1,-1]){g.save();g.translate(X(s*14.35),Y(0));g.rotate(s*PI/2*-1);g.font=`800 ${1.75*k}px "Big Shoulders Display",Impact,sans-serif`;g.fillText('UPDRAFT',0,.08*k);g.restore()}
    g.font=`800 ${.95*k}px "Big Shoulders Display",Impact,sans-serif`;g.fillText('RIDE THE WIND',X(-6.5),Y(7.95));g.fillText('TWO ON TWO',X(6.5),Y(7.95));
    // wear: scuffs, dust and hairline joints
    for(let i=0;i<3600;i++){g.globalAlpha=rr(.01,.035);g.fillStyle=random()<.5?'#fff':'#000';const x=random()*W,y=random()*H;g.beginPath();g.ellipse(x,y,rr(3,30),rr(1,6),rr(0,3),0,7);g.fill()}
    g.globalAlpha=.1;g.strokeStyle='#000';g.lineWidth=3;for(let i=1;i<8;i++){g.beginPath();g.moveTo(i*W/8,0);g.lineTo(i*W/8,H);g.stroke()}for(let i=1;i<4;i++){g.beginPath();g.moveTo(0,i*H/4);g.lineTo(W,i*H/4);g.stroke()}
  });
}
const skyFrag=`varying vec3 vP;uniform vec3 top,hor,low,cc,sc,sd;uniform float cl,time,star,sunk;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
void main(){vec3 d=normalize(vP);float y=d.y;vec3 c=mix(hor,top,pow(clamp(y,0.,1.),.55));c=mix(c,low,smoothstep(.0,-.25,y));
 float s=max(dot(d,sd),0.);c+=sc*(pow(s,900.)*22.+pow(s,60.)*.35+pow(s,6.)*.16)*sunk;
 if(y>.01){vec2 u=d.xz/(y+.16)*1.25+time*.006;float f=fb(u+fb(u*1.7)*.55),m=smoothstep(.5,.78,f)*cl*smoothstep(.01,.16,y);
  float l=clamp((f-fb(u+sd.xz*.12))*3.+.62,0.,1.);c=mix(c,mix(cc*.72+hor*.12,cc*1.08,l),m);
  if(star>.5){vec2 g=floor(d.xz/(y+.3)*190.);c+=step(.9965,h(g))*h(g+3.)*.9*(1.-m);}}
 gl_FragColor=vec4(c,1.);}`;

export class World{
  constructor(scene,renderer){this.s=scene;this.r=renderer;this.g=new THREE.Group();scene.add(this.g);this.time={value:0};this.hype={value:.06};this.hypeT=.06;this.fx=[];
    this.sun=new THREE.DirectionalLight();const c=this.sun.shadow.camera;Object.assign(c,{left:-19,right:19,top:14,bottom:-14,near:1,far:90});this.sun.castShadow=true;this.sun.shadow.mapSize.set(2048,2048);this.sun.shadow.bias=-.0004;this.sun.shadow.normalBias=.025;
    this.hemi=new THREE.HemisphereLight();scene.add(this.sun,this.sun.target,this.hemi);this.sun.layers.enable(1);this.hemi.layers.enable(1);
    this.board=cv(1024,256,()=>{});this.boardT=tex(this.board);
  }
  set(id){
    const T=this.T=THEMES[id];this.id=id;this.g.traverse(o=>{o.geometry?.dispose();if(o.material&&!Array.isArray(o.material)){o.material.map&&o.material.map!==this.boardT&&o.material.map.dispose();o.material.dispose()}});this.refl?.dispose?.();this.g.clear();this.fx=[];
    const s=this.s;s.fog=new THREE.FogExp2(T.fog,T.fd);
    this.sun.color.set(T.sunC);this.sun.intensity=T.sunI;this.sun.position.set(...T.sun);this.hemi.color.set(T.hor);this.hemi.groundColor.set(T.court[0]).multiplyScalar(.6);this.hemi.intensity=T.amb;
    const C=c=>({value:new THREE.Color(c)});
    const sky=new THREE.Mesh(new THREE.SphereGeometry(900,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:C(T.top),hor:C(T.hor),low:C(T.low),cc:C(T.cloudC),sc:C(T.sunC),sd:{value:new THREE.Vector3(...T.sun).normalize()},cl:{value:T.cloud},time:this.time,star:{value:T.star||0},sunk:{value:T.sunk}},
      vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:skyFrag}));
    sky.layers.enable(1);sky.renderOrder=-10;
    const es=new THREE.Scene();es.add(sky);if(T.lights){for(const[x,z]of[[-9,-6],[9,-6],[-9,8],[9,8]]){const m=new THREE.Mesh(new THREE.SphereGeometry(1.6),new THREE.MeshBasicMaterial({color:new THREE.Color(14,15,13)}));m.position.set(x,12,z);es.add(m)}}
    const fl=new THREE.Mesh(new THREE.CircleGeometry(60,24),new THREE.MeshBasicMaterial({color:new THREE.Color(T.court[0]).multiplyScalar(T.lights?.3:.6)}));fl.rotation.x=-PI/2;fl.position.y=-2;es.add(fl);
    this.pm??=new THREE.PMREMGenerator(this.r);this.env?.dispose();this.env=this.pm.fromScene(es,.02,.1,1000);s.environment=this.env.texture;this.g.add(sky);
    this.court(T);this.hoops(T);this.vents(T);this.roof(T);this.city(T);this.stands(T);
  }
  add(geo,mat,x=0,y=0,z=0,o={}){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(o.r)m.rotation.set(...o.r);m.castShadow=o.c!==0;m.receiveShadow=o.v!==0;if(o.l)m.layers.enable(1);(o.p||this.g).add(m);return m}
  court(T){
    const rough=cv(1024,576,(g,w,h)=>{g.fillStyle='#6a6a6a';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${random()<.5?'255,255,255':'0,0,0'},${rr(.02,.09)})`;g.beginPath();g.ellipse(random()*w,random()*h,rr(2,26),rr(1,9),rr(0,3),0,7);g.fill()}});
    const rt=new THREE.CanvasTexture(rough);
    this.add(new THREE.PlaneGeometry(32,18),new THREE.MeshPhysicalMaterial({map:tex(courtCanvas(T)),roughness:.95,roughnessMap:rt,clearcoat:T.lights?.3:.5,clearcoatRoughness:T.lights?.4:.24,envMapIntensity:T.env*.6}),0,0,0,{r:[-PI/2,0,0],c:0});
    // a soft mirror of the players and hoops laid over the clear coat
    const R=this.refl=new Reflector(new THREE.PlaneGeometry(32,18),{textureWidth:1024,textureHeight:576,clipBias:.002,multisample:0,shader:{name:'wet',uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},k:{value:T.mir}},
      vertexShader:'uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;void main(){vUv=textureMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`uniform sampler2D tDiffuse;uniform float k;varying vec4 vUv;varying vec3 vW;
       void main(){vec2 u=vUv.xy/vUv.w;vec3 c=vec3(0.);for(int i=-2;i<=2;i++)for(int j=-1;j<=1;j++)c+=texture2D(tDiffuse,u+vec2(float(j)*.0016,float(i)*.0028)).rgb;c/=15.;
       float f=1.-abs(normalize(cameraPosition-vW).y);gl_FragColor=vec4(min(c,vec3(4.)),clamp(k*(.25+1.2*f*f*f),0.,.8));}`}});
    R.material.transparent=true;R.material.depthWrite=false;R.rotation.x=-PI/2;R.position.y=.004;R.camera.layers.set(1);this.g.add(R);
  }
  hoops(T){
    this.nets=[];this.rims=[];const metal=new THREE.MeshStandardMaterial({color:'#c96f3b',metalness:1,roughness:.32}),dark=new THREE.MeshStandardMaterial({color:'#22313a',metalness:.6,roughness:.45}),pad=new THREE.MeshPhysicalMaterial({color:T.court[1],roughness:.55,clearcoat:.4});
    const rim=new THREE.MeshPhysicalMaterial({color:'#ff4a14',metalness:.4,roughness:.3,clearcoat:1,emissive:'#ff3a00',emissiveIntensity:T.lights?.6:.15});
    const glass=new THREE.MeshPhysicalMaterial({color:'#dff3fa',transparent:true,opacity:.24,roughness:.04,metalness:0,clearcoat:1,envMapIntensity:1.6,side:THREE.DoubleSide,depthWrite:false});
    const net=cv(512,512,(g,w)=>{g.strokeStyle='#fff';g.lineWidth=13;const n=8;for(let i=-n;i<=n*2;i++){g.beginPath();g.moveTo(i*w/n,0);g.lineTo((i+4)*w/n,w);g.moveTo(i*w/n,0);g.lineTo((i-4)*w/n,w);g.stroke()}});
    const nt=tex(net);nt.wrapS=THREE.RepeatWrapping;
    for(const s of[-1,1]){const G=new THREE.Group();G.position.x=s*HX;G.scale.x=s;this.g.add(G);const o={p:G,l:1};
      const tube=(pts,r,m)=>this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),40,r,14),m,0,0,0,o);
      // a bent copper duct doubles as the stanchion
      tube([[3.1,0,0],[3.1,1.6,0],[2.9,3.0,0],[2,3.62,0],[.55,3.5,0]],.17,metal);tube([[2.75,2.2,.0],[1.8,2.75,0],[.6,3.15,0]],.06,dark);
      for(const y of[.5,1.5])this.add(new THREE.TorusGeometry(.19,.035,10,28),dark,3.1,y,0,{...o,r:[PI/2,0,0]});
      this.add(new THREE.CylinderGeometry(.42,.5,.28,28),dark,3.1,.14,0,o);this.add(new THREE.CapsuleGeometry(.27,1.35,6,20),pad,3.08,1.12,0,o);
      const B=new THREE.Group();G.add(B);const bo={p:B,l:1};
      const g=this.add(new THREE.BoxGeometry(.035,1.07,1.8),glass,.42,3.47,0,{...bo,c:0});g.renderOrder=4;
      for(const z of[-.92,.92])this.add(new THREE.BoxGeometry(.07,1.2,.06),dark,.42,3.47,z,bo);for(const y of[2.91,4.03])this.add(new THREE.BoxGeometry(.07,.06,1.9),dark,.42,y,0,bo);
      const wm=new THREE.MeshBasicMaterial({color:'#fff'});for(const[y,z,h,w]of[[3.2,0,.045,.6],[3.62,0,.045,.6],[3.41,.3,.46,.045],[3.41,-.3,.46,.045]])this.add(new THREE.BoxGeometry(.012,h,w),wm,.396,y,z,{...bo,c:0});
      this.add(new THREE.TorusGeometry(.238,.013,12,48),rim,0,RIM,0,{...bo,r:[PI/2,0,0]});this.add(new THREE.BoxGeometry(.16,.03,.16),rim,.315,RIM-.01,0,bo);this.add(new THREE.BoxGeometry(.05,.16,.2),rim,.39,RIM-.05,0,bo);
      const pts=[];for(let i=0;i<=14;i++){const t=i/14;pts.push(new THREE.Vector2(.236-.095*Math.pow(t,.7)+.012*t*t,-.46*t))}
      const nu={sw:{value:0},px:{value:0},pz:{value:0}};const nm=new THREE.MeshStandardMaterial({map:nt.clone(),alphaTest:.4,transparent:false,side:THREE.DoubleSide,roughness:.9,color:'#fff'});nm.map.repeat.set(1.5,1);nm.map.needsUpdate=true;
      nm.onBeforeCompile=q=>{Object.assign(q.uniforms,nu);q.vertexShader='uniform float sw,px,pz;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat t=-position.y/.46;transformed.xz*=1.+sw*.55*sin(t*3.1)*(1.-.3*t);transformed.y+=sw*.17*t*t;transformed.x+=px*t*t;transformed.z+=pz*t*t;')};
      this.add(new THREE.LatheGeometry(pts,36),nm,0,RIM-.01,0,bo);this.nets.push({u:nu,v:0,sw:0,wx:0,wz:0,vx:0,vz:0});this.rims.push({g:B,a:0,v:0});
    }
  }
  vents(T){
    this.vent=[];const grille=tex(cv(512,512,(g,w)=>{const c=w/2;g.fillStyle='#0c1418';g.beginPath();g.arc(c,c,c,0,7);g.fill()}));
    const steel=new THREE.MeshStandardMaterial({color:'#8d989c',metalness:.95,roughness:.35}),dk=new THREE.MeshStandardMaterial({color:'#38474d',metalness:.9,roughness:.4});
    for(const[i,[x,z]]of VENTS.entries()){const r=i===4?1.15:.95,G=new THREE.Group();G.position.set(x,.008,z);this.g.add(G);const o={p:G,l:1,c:0};
      this.add(new THREE.CircleGeometry(r,48),new THREE.MeshStandardMaterial({map:grille,roughness:.6}),0,0,0,{...o,r:[-PI/2,0,0]});
      const fan=new THREE.Group();G.add(fan);for(let b=0;b<7;b++){const m=this.add(new THREE.PlaneGeometry(r*.78,.24),dk,0,0,0,{...o,p:fan});m.geometry.rotateX(-PI/2+.35);m.geometry.translate(r*.47,.006,0);m.rotation.y=b/7*PI*2}
      for(let q=1;q<=4;q++)this.add(new THREE.TorusGeometry(r*q/4.3,.011,6,48),steel,0,.016,0,{...o,r:[PI/2,0,0]});for(let q=0;q<6;q++){this.add(new THREE.BoxGeometry(r*1.9,.012,.02),steel,0,.014,0,{...o,r:[0,q*PI/6,0]})}
      const ring=new THREE.MeshStandardMaterial({color:'#e8edf0',emissive:'#ffffff',emissiveIntensity:0,roughness:.4});this.add(new THREE.TorusGeometry(r,.045,10,64),ring,0,.012,0,{...o,r:[PI/2,0,0]});
      const u={a:{value:0},time:this.time,col:{value:new THREE.Color('#fff')}};
      const col=new THREE.Mesh(new THREE.CylinderGeometry(r*1.12,r*.92,4.6,40,1,true),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:T.id==='night'?THREE.AdditiveBlending:THREE.NormalBlending,uniforms:u,
        vertexShader:'varying vec2 u;varying float fr;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);fr=abs(dot(n,normalize(-m.xyz)));gl_Position=projectionMatrix*m;}',
        fragmentShader:`varying vec2 u;varying float fr;uniform float a,time;uniform vec3 col;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
         float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
         void main(){float x=u.x*26.;float s=n(vec2(x+sin(u.y*5.-time*3.)*.7,u.y*2.2-time*4.2));s=smoothstep(.52,.95,s);float v=pow(clamp(1.-u.y,0.,1.),1.5);gl_FragColor=vec4(col*1.25,a*v*(s*.75+.07)*smoothstep(0.,.35,fr));
         #include <colorspace_fragment>
         }`.replace('#include <colorspace_fragment>','')}));
      col.position.y=2.3;col.renderOrder=6;G.add(col);
      const n=46,pg=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.011,.16,3,6),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.75,depthWrite:false}),n);pg.frustumCulled=false;pg.renderOrder=7;G.add(pg);
      this.vent.push({u,ring,fan,pg,r,sp:1,a:0,bits:Array.from({length:n},()=>({a:rr(0,7),r:Math.sqrt(random())*r*.9,y:rr(0,5),v:rr(4,8)}))});
    }
  }
  roof(T){
    const tiles=tex(cv(1024,1024,(g,w)=>{g.fillStyle=T.deck;g.fillRect(0,0,w,w);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=`rgba(${random()<.5?'0,0,0':'255,255,255'},${rr(0,.09)})`;g.fillRect(i*256+4,j*256+4,248,248)}g.fillStyle='rgba(0,0,0,.28)';for(let i=0;i<4;i++){g.fillRect(i*256,0,5,w);g.fillRect(0,i*256,w,5)}for(let i=0;i<900;i++){g.fillStyle=`rgba(0,0,0,${rr(.01,.07)})`;g.beginPath();g.ellipse(random()*w,random()*w,rr(2,60),rr(2,24),rr(0,3),0,7);g.fill()}}));
    tiles.wrapS=tiles.wrapT=THREE.RepeatWrapping;tiles.repeat.set(9,7);
    this.add(new THREE.PlaneGeometry(54,42),new THREE.MeshStandardMaterial({map:tiles,roughness:.82}),0,-.03,0,{r:[-PI/2,0,0],c:0});
    const conc=new THREE.MeshStandardMaterial({color:new THREE.Color(T.deck).multiplyScalar(.82),roughness:.9}),dark=new THREE.MeshStandardMaterial({color:'#25343c',metalness:.55,roughness:.5}),copper=new THREE.MeshStandardMaterial({color:'#c4734a',metalness:1,roughness:.36}),white=new THREE.MeshStandardMaterial({color:'#e8e6de',roughness:.6}),acc=new THREE.MeshPhysicalMaterial({color:T.court[1],roughness:.5,clearcoat:.4});
    this.add(new THREE.BoxGeometry(54,60,42),conc,0,-30.05,0,{c:0});
    for(const[x,z,w,d]of[[0,-21,54,.6],[0,21,54,.6],[-27,0,.6,42],[27,0,.6,42]])this.add(new THREE.BoxGeometry(w,1.1,d),conc,x,.5,z);
    // turbine housings at both ends, turning in the wind
    for(const s of[-1,1])for(const z of[-6.2,6.2]){const G=new THREE.Group();G.position.set(s*20.2,2.55,z);G.rotation.y=-s*PI/2;this.g.add(G);const o={p:G};
      this.add(new THREE.TorusGeometry(2.25,.26,16,56),acc,0,0,0,o);this.add(new THREE.CylinderGeometry(2.3,2.5,1.3,48,1,true),dark,0,0,-.5,{...o,r:[PI/2,0,0]});dark.side=THREE.DoubleSide;
      const F=new THREE.Group();G.add(F);for(let b=0;b<9;b++){const m=this.add(new THREE.BoxGeometry(.62,1.85,.05),white,0,0,0,{p:F});m.geometry.rotateY(.6);m.geometry.translate(0,1.15,0);m.rotation.z=b/9*PI*2}this.add(new THREE.SphereGeometry(.42,24,16),copper,0,0,.05,{p:F});this.fx.push(t=>F.rotation.z=t*(2.4+z*.06)*s);
      this.add(new THREE.BoxGeometry(3.8,.5,2),conc,0,-2.4,-.4,o)}
    // copper pipe runs and plant
    const pipe=(pts,r,m=copper)=>this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)),false,'catmullrom',.12),80,r,12),m);
    pipe([[-26,.5,-19],[-22,.5,-19],[-22,3.6,-19],[-17,3.6,-19.4],[-17,.6,-19.6],[-13,.6,-19.8]],.2);pipe([[26,.4,-18.5],[21.5,.4,-18.5],[21.5,4.4,-18.7],[17.5,4.4,-19],[17.5,-.1,-19]],.26);pipe([[-26,1.1,12],[-23,1.1,12],[-23,.3,16],[-23,.3,20]],.2);
    for(const[x,z,h]of[[-23.6,-13,2.1],[23.8,-12.5,2.6],[-23.6,14.4,1.8],[23.6,14.8,2]]){this.add(new THREE.BoxGeometry(3.2,h,3),white,x,h/2,z);this.add(new THREE.CylinderGeometry(1.05,1.05,.16,32),dark,x,h+.08,z);for(let i=0;i<6;i++)this.add(new THREE.BoxGeometry(3.24,.05,2.6),dark,x,.35+i*(h-.6)/6,z)}
    const tk=new THREE.Group();tk.position.set(24,0,-18);this.g.add(tk);this.add(new THREE.CylinderGeometry(1.9,1.9,3.4,36),new THREE.MeshStandardMaterial({color:'#8d5a3c',roughness:.8}),0,5.2,0,{p:tk});this.add(new THREE.ConeGeometry(2.1,1.3,36),dark,0,7.5,0,{p:tk});for(let a=0;a<4;a++)this.add(new THREE.CylinderGeometry(.1,.1,3.6),dark,cos(a*PI/2+.8)*1.5,1.75,sin(a*PI/2+.8)*1.5,{p:tk});for(const y of[4,5.2,6.4])this.add(new THREE.TorusGeometry(1.92,.05,8,40),copper,0,y,0,{p:tk,r:[PI/2,0,0]});
    // windsocks
    for(const[x,z]of[[-16.8,-9.4],[16.8,-9.4],[-16.8,9.8],[16.8,9.8]]){this.add(new THREE.CylinderGeometry(.06,.09,7.4,14),white,x,3.7,z);const st=tex(cv(512,8,(g)=>{for(let i=0;i<5;i++){g.fillStyle=i%2?'#fffaf0':T.court[1];g.fillRect(i*102.4,0,103,8)}}));
      const geo=new THREE.CylinderGeometry(.42,.2,3,22,30,true);geo.rotateZ(PI/2);geo.translate(1.5,0,0);{const u=geo.attributes.uv,p=geo.attributes.position;for(let i=0;i<u.count;i++)u.setX(i,p.getX(i)/3)}
      const sm=new THREE.MeshStandardMaterial({map:st,side:THREE.DoubleSide,roughness:.8,emissive:T.lights?'#333':'#000'});sm.onBeforeCompile=q=>{q.uniforms.tt=this.time;q.vertexShader='uniform float tt;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\nfloat w=position.x/3.;transformed.y+=w*w*-.55+sin(tt*5.+w*5.+${x.toFixed(1)})*.16*w;transformed.z+=sin(tt*3.7+w*4.+${z.toFixed(1)})*.42*w;`)};
      this.add(geo,sm,x,7.2,z,{r:[0,.35,0]})}
    // safety net around the slab
    const nt=tex(cv(128,128,(g)=>{g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(0,0);g.lineTo(128,128);g.moveTo(128,0);g.lineTo(0,128);g.stroke()}));nt.wrapS=nt.wrapT=THREE.RepeatWrapping;
    const nm=(w,h)=>{const t=nt.clone();t.repeat.set(w*3.2,h*3.2);t.needsUpdate=true;return new THREE.MeshStandardMaterial({map:t,transparent:true,opacity:.34,side:THREE.DoubleSide,depthWrite:false,color:T.lights?'#9fd8cf':'#ffffff'})};
    for(const s of[-1,1]){this.add(new THREE.PlaneGeometry(18,4.2),nm(18,4.2),s*16.3,2.1,0,{r:[0,PI/2,0],c:0,v:0});for(let z=-9;z<=9;z+=4.5)this.add(new THREE.CylinderGeometry(.05,.05,4.4,10),dark,s*16.3,2.2,z)}
    this.add(new THREE.PlaneGeometry(32.6,1.3),nm(32.6,1.3),0,.65,-9.1,{c:0,v:0});this.add(new THREE.CylinderGeometry(.04,.04,32.6,8),acc,0,1.32,-9.1,{r:[0,0,PI/2]});
    if(T.lights||T.glow>.4){ // bulbs on wires, and floodlights at night
      const bm=new THREE.MeshBasicMaterial({color:new THREE.Color(T.lights?'#fff3c4':'#ffe2b0').multiplyScalar(T.lights?3:1.8)}),n=26,inst=new THREE.InstancedMesh(new THREE.SphereGeometry(.075,10,8),bm,n*3),M=new THREE.Matrix4();let i=0;
      for(const[a,b]of[[[-16.8,7,-9.4],[16.8,7,-9.4]],[[-16.8,7,-9.4],[-16.8,7,9.8]],[[16.8,7,-9.4],[16.8,7,9.8]]]){const P=t=>new THREE.Vector3(a[0]+(b[0]-a[0])*t,a[1]-1.5*sin(PI*t),a[2]+(b[2]-a[2])*t);for(let k=0;k<n;k++){const p=P((k+.5)/n);inst.setMatrixAt(i++,M.makeTranslation(p.x,p.y-.1,p.z))}this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({length:12},(_,q)=>P(q/11))),40,.014,5),dark)}this.g.add(inst)}
    if(T.lights)for(const[x,z]of[[-18.4,-11],[18.4,-11]]){this.add(new THREE.CylinderGeometry(.14,.2,11,14),dark,x,5.5,z);const P=new THREE.Group();P.position.set(x,11,z);P.lookAt(0,0,0);this.g.add(P);this.add(new THREE.BoxGeometry(2.6,1.5,.25),dark,0,0,0,{p:P});for(let a=-1;a<=1;a++)for(let b=0;b<2;b++)this.add(new THREE.CircleGeometry(.3,24),new THREE.MeshBasicMaterial({color:new THREE.Color(6,6.5,5.6)}),a*.8,b*.66-.33,.14,{p:P,c:0});
      const sp=new THREE.SpotLight('#e9fff6',120,46,.62,.7,1.6);sp.position.set(x,11,z);sp.target.position.set(x*.25,0,0);sp.layers.enable(1);this.g.add(sp,sp.target)}
  }
  city(T){
    const N=T.water?300:440,geo=new THREE.BoxGeometry(1,1,1);geo.translate(0,-.5,0);
    const m=new THREE.MeshStandardMaterial({color:'#fff',roughness:.7,metalness:.1,envMapIntensity:.7});
    m.onBeforeCompile=q=>{q.uniforms.gl={value:T.glow};
      q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN2;varying float vS;').replace('#include <begin_vertex>','#include <begin_vertex>\n{vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vW=w.xyz;vN2=normalize(mat3(instanceMatrix)*normal);vS=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9,78.2)))*4375.5);}');
      q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN2;varying float vS;uniform float gl;float h1(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.5);}float wm;')
       .replace('#include <color_fragment>',`#include <color_fragment>\nwm=0.;vec2 u=vec2(abs(vN2.x)>.5?vW.z:vW.x,vW.y);float fw=max(fwidth(u.x),fwidth(u.y));vec2 cs=vec2(1.8+vS*2.2,3.1);vec2 c=floor(u/cs),f=fract(u/cs);
        if(abs(vN2.y)<.5){float bx=vS>.62?step(.12,f.y)*step(f.y,.78):step(.2,f.x)*step(f.x,.8)*step(.25,f.y)*step(f.y,.8);bx=mix(bx,.4,smoothstep(.6,2.4,fw));wm=bx;diffuseColor.rgb*=mix(1.,.34,bx);}
        float lit=wm*step(.56,h1(vec3(c,floor(vS*99.))));`)
       .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.12,wm);')
       .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=lit*gl*mix(vec3(1.,.72,.38),vec3(.75,.95,1.),step(.75,h1(vec3(c.yx,vS))))*(.35+.65*h1(vec3(c,2.)));')};
    const I=new THREE.InstancedMesh(geo,m,N),M=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color();
    for(let i=0;i<N;i++){let x,z,d;do{const a=rr(0,PI*2);d=34+Math.pow(random(),1.35)*330;x=cos(a)*d;z=sin(a)*d}while((abs(x)<42&&abs(z)<36)||(T.water&&z<-60&&abs(x)<250&&random()<.86));
      const near=d<75,w=rr(9,24),front=z<0&&abs(x)<150&&d<170,h=near?rr(-20,-3):front?rr(-16,random()<.12?24:7):random()<.16?rr(28,78):rr(-14,26);M.compose(new THREE.Vector3(x,h,z),q.setFromAxisAngle(new THREE.Vector3(0,1,0),random()<.3?rr(0,1.5):0),new THREE.Vector3(w,h+80,rr(9,24)));I.setMatrixAt(i,M);I.setColorAt(i,c.set(T.bld[i%T.bld.length]).multiplyScalar(rr(.8,1.1)))}
    I.layers.enable(1);this.g.add(I);
    if(T.water){const w=new THREE.Mesh(new THREE.PlaneGeometry(1600,1600,1,1),new THREE.MeshPhysicalMaterial({color:'#243a55',roughness:.16,metalness:.3,envMapIntensity:1.5}));w.rotation.x=-PI/2;w.position.y=-58;this.g.add(w);
      const mt=new THREE.MeshStandardMaterial({color:'#7e2f33',roughness:.7});for(const[x,z]of[[-70,-150],[25,-185],[110,-160]]){const g=new THREE.Group();g.position.set(x,-58,z);this.g.add(g);for(const a of[-9,9])for(const b of[-5,5])this.add(new THREE.BoxGeometry(1.6,64,1.6),mt,a,32,b,{p:g,c:0});this.add(new THREE.BoxGeometry(64,3,4),mt,12,65,0,{p:g,c:0});this.add(new THREE.BoxGeometry(2,18,2),mt,0,74,0,{p:g,c:0});this.add(new THREE.BoxGeometry(21,3,13),mt,0,30,0,{p:g,c:0})}}
    // kites and an airship drift over the skyline
    const kc=[T.court[1],'#ffffff',T.court[0],'#f4d35e'];for(let i=0;i<9;i++){const k=new THREE.Group(),s=rr(1.2,2.4),sh=new THREE.Shape();sh.moveTo(0,1.3);sh.lineTo(.85,.25);sh.lineTo(0,-1.3);sh.lineTo(-.85,.25);const km=new THREE.MeshStandardMaterial({color:kc[i%4],side:THREE.DoubleSide,roughness:.8,emissive:kc[i%4],emissiveIntensity:T.lights?.35:.12});this.add(new THREE.ShapeGeometry(sh),km,0,0,0,{p:k,c:0});
      this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([0,1,2,3,4].map(t=>new THREE.Vector3(sin(t*2)*.3,-1.3-t*.8,0))),20,.035,5),km,0,0,0,{p:k,c:0});k.scale.setScalar(s);const x=rr(-46,46),y=rr(17,32),z=rr(-75,-38),p=rr(0,7);this.g.add(k);this.fx.push(t=>{k.position.set(x+sin(t*.31+p)*3,y+sin(t*.5+p)*1.6,z);k.rotation.set(-.25,sin(t*.4+p)*.5,sin(t*.8+p)*.28)})}
    const A=new THREE.Group();const hull=this.add(new THREE.SphereGeometry(1,40,24),new THREE.MeshPhysicalMaterial({color:T.court[1],roughness:.45,clearcoat:.5}),0,0,0,{p:A,c:0});hull.scale.set(15,4.6,4.6);for(const r of[0,PI/2,PI,-PI/2]){const f=this.add(new THREE.BoxGeometry(4.5,3.6,.25),new THREE.MeshStandardMaterial({color:'#fffaf0'}),-13,cos(r)*4,sin(r)*4,{p:A,c:0});f.rotation.x=r}this.add(new THREE.BoxGeometry(6,1.7,1.9),new THREE.MeshStandardMaterial({color:'#25343c',roughness:.4}),1,-5,0,{p:A,c:0});this.g.add(A);this.fx.push(t=>{A.position.set(((t*1.6+70)%300)-150,40+sin(t*.2)*1.5,-120)});
  }
  stands(T){
    const seat=new THREE.MeshStandardMaterial({color:new THREE.Color(T.court[3]),roughness:.75}),step=new THREE.MeshStandardMaterial({color:new THREE.Color(T.deck).multiplyScalar(.7),roughness:.9});
    const spots=[],rows=6;for(let r=0;r<rows;r++){const y=.35+r*.52,z=-10.9-r*1.0;this.add(new THREE.BoxGeometry(31,y,1),step,0,y/2,z);this.add(new THREE.BoxGeometry(31,.07,.42),seat,0,y+.42,z-.22);for(let x=-15;x<=15;x+=.66)if(random()<.93&&abs(abs(x)-5.2)>.45)spots.push([x+rr(-.09,.09),y,z+rr(-.05,.1),0])}
    for(const s of[-1,1])for(let r=0;r<2;r++){const y=.25+r*.5,x=s*(17.4+r);if(r<2)this.add(new THREE.BoxGeometry(1,y,7.4),step,x,y/2,0);for(let z=-3.3;z<=3.3;z+=.68)if(random()<.9)spots.push([x,y,z,-s*PI/2])}
    const shirts=[T.court[1],T.court[0],'#fff6e6','#f2b63c','#d9514e','#3d8fb5','#2f4858','#8fc1b5','#f28f6b','#6b4c7a'],skins=['#5b3724','#8a5636','#a96f47','#c68a5e','#d7a37b','#e3b792'],hairs=['#1a100d','#2a1610','#4d2f1c','#8a5a2c','#111','#6b6b6b'];
    this.fans=[];const M=new THREE.Matrix4(),c=new THREE.Color();
    fanBodies().forEach((g,fi)=>{const list=spots.filter((_,i)=>[0,1,2,1,0,3,0,1,3,2][i*7%10]===fi),n=list.length,sh=new Float32Array(n*3),sk=new Float32Array(n*3),ha=new Float32Array(n*3),ph=new Float32Array(n);
      const m=new THREE.MeshStandardMaterial({roughness:.85,color:new THREE.Color(T.crowd,T.crowd,T.crowd*1.08),envMapIntensity:.5});m.vertexColors=true;m.onBeforeCompile=q=>{q.uniforms.tt=this.time;q.uniforms.hy=this.hype;
        q.vertexShader='uniform float tt,hy;attribute vec3 iS,iK,iH;attribute float iP;\n'+q.vertexShader.replace('#include <color_vertex>','vec3 pants=vec3(.05,.07,.1)+iP*.05;vColor=color.r*iS+color.g*pants+color.b*iK+(1.-min(1.,color.r+color.g+color.b))*iH;')
         .replace('#include <begin_vertex>','#include <begin_vertex>\nfloat e=(.25+.75*fract(iP*7.13));float j=abs(sin(tt*(4.+fract(iP*3.7)*2.4)+iP*6.283));transformed.y+=j*(.03+hy*.34*e);transformed.x+=sin(tt*1.7+iP*20.)*.05*position.y;float ar=smoothstep(.17,.26,abs(position.x))*step(1.05,position.y);transformed.y+=ar*sin(tt*9.+iP*30.)*(.02+.1*hy);')};
      const I=new THREE.InstancedMesh(g,m,n);list.forEach(([x,y,z,r],i)=>{const s=rr(.86,1.02);M.makeRotationY(r+rr(-.25,.25)).scale(new THREE.Vector3(s,s,s)).setPosition(x,y,z);I.setMatrixAt(i,M);c.set(shirts[floor(random()*shirts.length)]);sh.set([c.r,c.g,c.b],i*3);c.set(skins[floor(random()*6)]);sk.set([c.r,c.g,c.b],i*3);c.set(hairs[floor(random()*6)]);ha.set([c.r,c.g,c.b],i*3);ph[i]=random()});
      for(const[k,a,z]of[['iS',sh,3],['iK',sk,3],['iH',ha,3],['iP',ph,1]])g.setAttribute(k,new THREE.InstancedBufferAttribute(a,z));I.receiveShadow=true;I.frustumCulled=false;I.layers.enable(1);this.g.add(I);this.fans.push(I)});
    // scoreboard over the far stand
    const dk=new THREE.MeshStandardMaterial({color:'#1d2a30',metalness:.5,roughness:.5});this.add(new THREE.BoxGeometry(10.6,3,.4),dk,0,6.4,-18.3);for(const x of[-4.4,4.4])this.add(new THREE.CylinderGeometry(.14,.14,6,12),dk,x,3,-18.4);
    this.add(new THREE.PlaneGeometry(10.2,2.55),new THREE.MeshBasicMaterial({map:this.boardT,toneMapped:false,color:new THREE.Color(1.15,1.15,1.15)}),0,6.4,-18.08,{c:0,v:0}).layers.enable(1);
  }
  score(a,b,sa,sb,clock,per){const g=this.board.getContext('2d');g.fillStyle='#071015';g.fillRect(0,0,1024,256);g.textAlign='center';const f=(s,t,x,y,c)=>{g.font=`800 ${s}px "Big Shoulders Display",Impact,sans-serif`;g.fillStyle=c;g.fillText(t,x,y)};
    g.fillStyle=a.a;g.fillRect(0,0,340,64);g.fillStyle=b.a;g.fillRect(684,0,340,64);f(50,a.name,170,49,'#fff');f(50,b.name,854,49,'#fff');f(190,sa,170,228,'#fff');f(190,sb,854,228,'#fff');f(120,clock,512,150,'#ffd9a0');f(44,per,512,216,'#9fc4c9');
    g.fillStyle='rgba(0,0,0,.16)';for(let y=0;y<256;y+=4)g.fillRect(0,y,1024,1.4);this.boardT.needsUpdate=true}
  update(dt,t,vs){ // vs: per-vent strength 0..1 and owner colour
    this.time.value=t;for(const f of this.fx)f(t);this.hype.value+=(this.hypeT-this.hype.value)*min(1,dt*3);this.hypeT=max(.06,(this.hypeT||0)-dt*.28);
    const M=new THREE.Matrix4();this.vent.forEach((v,i)=>{const w=vs?.[i]||{a:0,c:'#fff',warn:0};v.a+=(w.a-v.a)*min(1,dt*7);v.sp+=((w.a?26:2+w.warn*14)-v.sp)*min(1,dt*3);v.fan.rotation.y+=v.sp*dt;v.u.a.value=v.a*.42;v.u.col.value.set(w.c).lerp(WHITE,.35);v.ring.emissive.set(w.c);v.ring.emissiveIntensity=v.a*1.7+w.warn*(.5+.5*sin(t*22))*1.4;v.ring.color.set(w.a||w.warn?w.c:'#e8edf0');
      v.pg.visible=v.a>.03;if(v.pg.visible){v.pg.material.color.set(w.c).lerp(new THREE.Color('#fff'),.5);v.bits.forEach((b,k)=>{b.y+=b.v*dt;if(b.y>4.6)b.y=0;b.a+=dt*1.6;const s=v.a*(1-b.y/4.6);M.makeScale(s,s*(1+b.v*.2),s).setPosition(cos(b.a)*b.r,b.y,sin(b.a)*b.r);v.pg.setMatrixAt(k,M)});v.pg.instanceMatrix.needsUpdate=true}});
    this.nets.forEach(n=>{n.v+=(-n.sw*190-n.v*9)*dt;n.sw+=n.v*dt;n.vx+=(-n.wx*120-n.vx*5)*dt;n.wx+=n.vx*dt;n.vz+=(-n.wz*120-n.vz*5)*dt;n.wz+=n.vz*dt;n.u.sw.value=max(-.8,min(1.2,n.sw));n.u.px.value=n.wx;n.u.pz.value=n.wz});
    this.rims.forEach(r=>{r.v+=(-r.a*260-r.v*7)*dt;r.a+=r.v*dt;r.g.rotation.z=r.a;r.g.position.set(3.0*(1-cos(r.a)),0,0)});
  }
  swish(i,k=1){this.nets[i].v+=9*k;this.nets[i].vz+=rr(-.8,.8)}
  shake(i,k=1){this.rims[i].v+=-.55*k;this.nets[i].vx+=rr(-1.5,1.5)*k}
}
