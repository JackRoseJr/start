/** Turns an interior layout (interiors.js) into a lit Three.js scene. Each interior is its own scene, so entering one never costs outdoor frame time. */
import * as THREE from 'three';
import {RNG} from './core.js';
import {makeFigure} from './figures.js';
import {pose} from './poses.js';
import {GU,patch} from './gfx.js';
import {treeGeos} from './props.js';

const FACES=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
/** Merge axis-aligned boxes [x,y,z,w,h,d,colour] into one geometry with vertex colours (one draw call). */
function boxesGeo(list){
  const P=[],N=[],C=[],I=[],Q=[],Hh=[],col=new THREE.Color();
  for(const [x,y,z,w,h,d,c] of list){
    col.setHex(c);const H=[w/2,h/2,d/2];
    for(const n of FACES){
      const ax=n[0]?0:n[1]?1:2,pos=n[ax]>0;let u=ax===0?1:ax===1?2:0,v=ax===0?2:ax===1?0:1;if(!pos)[u,v]=[v,u];
      const base=P.length/3;
      for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[x,y,z];p[ax]+=n[ax]*H[ax];p[u]+=a*H[u];p[v]+=b*H[v];P.push(p[0],p[1],p[2]);Q.push(p[0]-x,p[1]-y,p[2]-z);Hh.push(H[0],H[1],H[2]);N.push(n[0],n[1],n[2]);C.push(col.r,col.g,col.b);}
      I.push(base,base+1,base+2,base,base+2,base+3);
    }
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('aL',new THREE.Float32BufferAttribute(Q,3));g.setAttribute('aH',new THREE.Float32BufferAttribute(Hh,3));g.setIndex(I);return g;
}
const WALLS={};
function wallTex(kind){
  if(WALLS[kind])return WALLS[kind];
  const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),r=new RNG(kind.length*17+3);g.scale(4,4);g.fillStyle='#fff';g.fillRect(0,0,128,128);
  if(kind==='paper'){for(let x=0;x<128;x+=16){g.fillStyle='rgba(0,0,0,.06)';g.fillRect(x,0,8,128);}g.fillStyle='rgba(0,0,0,.1)';for(let y=8;y<128;y+=32)for(let x=4;x<128;x+=32){g.beginPath();g.arc(x+(y%64?16:0),y,2.5,0,7);g.fill();}}
  else if(kind==='tile'){g.strokeStyle='rgba(0,0,0,.16)';g.lineWidth=1.5;for(let i=0;i<=128;i+=21.33){g.beginPath();g.moveTo(i,0);g.lineTo(i,128);g.moveTo(0,i);g.lineTo(128,i);g.stroke();}}
  else if(kind==='brick'){g.fillStyle='rgba(0,0,0,.14)';for(let y=0;y<128;y+=16){g.fillRect(0,y,128,2);for(let x=(y%32?16:0);x<128;x+=32)g.fillRect(x,y,2,16);}}
  else if(kind==='panel'){g.fillStyle='rgba(0,0,0,.1)';for(let x=0;x<128;x+=32)g.fillRect(x,0,2,128);g.fillStyle='rgba(0,0,0,.06)';g.fillRect(0,0,128,44);}
  else{g.fillStyle='rgba(0,0,0,.09)';g.fillRect(0,84,128,44);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,82,128,2);}
  for(let i=0;i<9000;i++){g.fillStyle=(i%2?'rgba(0,0,0,':'rgba(255,255,255,')+r.next()*.05+')';g.fillRect(r.next()*128,r.next()*128,.4+r.next()*.5,.4+r.next()*.5);}for(let i=0;i<16;i++){const x=r.next()*128,y=r.next()*128,q=8+r.next()*26,gr=g.createRadialGradient(x,y,0,x,y,q);gr.addColorStop(0,'rgba(60,48,30,.035)');gr.addColorStop(1,'rgba(60,48,30,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);}g.fillStyle='rgba(0,0,0,.07)';g.fillRect(0,120,128,8);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return WALLS[kind]=t;
}
const FLOORS={};
function floorTex(kind){
  if(FLOORS[kind])return FLOORS[kind];
  const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d'),r=new RNG(kind.length*31);g.scale(8,8);
  const fill=s=>{g.fillStyle=s;g.fillRect(0,0,128,128);};
  if(kind==='wood'){fill('#8a6a4a');for(let y=0;y<128;y+=16){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,y,128,1);const off=(y*37)%128;for(const [a,b] of [[off,off+64],[off+64,off+128]]){g.fillStyle='rgba('+(r.next()<.5?'40,20,5':'255,220,170')+','+r.next()*.2+')';g.fillRect(a,y+.6,b-a,15);g.fillRect(a-128,y+.6,b-a,15);}for(let k=0;k<90;k++){g.fillStyle='rgba(40,22,8,'+r.next()*.14+')';g.fillRect(r.next()*128,y+1+r.next()*14,6+r.next()*30,.22);}g.fillStyle='rgba(0,0,0,.45)';g.fillRect(off,y,.35,16);g.fillRect((off+64)%128,y,.35,16);g.fillRect(0,y,128,.35);}}
  else if(kind==='carpet'){fill('#5a6a7a');for(let i=0;i<1500;i++){g.fillStyle='rgba(255,255,255,'+r.next()*.07+')';g.fillRect(r.next()*128,r.next()*128,1,1);}}
  else if(kind==='checker'){for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#e8e4dc':'#2a2a2e';g.fillRect(x*32,y*32,32,32);}}
  else if(kind==='concrete'){fill('#7a7874');for(let i=0;i<900;i++){g.fillStyle='rgba(0,0,0,'+r.next()*.1+')';g.fillRect(r.next()*128,r.next()*128,2,2);}g.strokeStyle='rgba(0,0,0,.25)';g.beginPath();g.moveTo(0,64);g.lineTo(128,58);g.stroke();}
  else if(kind==='stone'){fill('#c8c4bc');g.strokeStyle='rgba(0,0,0,.12)';for(let i=0;i<=128;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,128);g.moveTo(0,i);g.lineTo(128,i);g.stroke();}}
  else if(kind==='lino'){fill('#b8b4a4');for(let i=0;i<500;i++){g.fillStyle='rgba(0,0,0,'+r.next()*.06+')';g.fillRect(r.next()*128,r.next()*128,3,1);}}
  else{fill('#d8d8d4');g.strokeStyle='rgba(0,0,0,.14)';for(let i=0;i<=128;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,128);g.moveTo(0,i);g.lineTo(128,i);g.stroke();}}
  for(let i=0;i<26000;i++){g.fillStyle=(i%2?'rgba(0,0,0,':'rgba(255,255,255,')+r.next()*.06+')';g.fillRect(r.next()*128,r.next()*128,.2+r.next()*.4,.2+r.next()*.4);}for(let i=0;i<14;i++){const x=r.next()*128,y=r.next()*128,q=10+r.next()*30,gr=g.createRadialGradient(x,y,0,x,y,q);gr.addColorStop(0,'rgba(20,16,10,.12)');gr.addColorStop(1,'rgba(20,16,10,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return FLOORS[kind]=t;
}

/** Furniture finish: edges catch the light as if rounded, wood shows grain, paint shows wear. */
function solidMat(){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72});return patch(m,'solid',sh=>{
  sh.vertexShader='attribute vec3 aL,aH;varying vec3 vL,vH,vNo;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL=aL;vH=aH;vNo=normal;');
  sh.fragmentShader='#define HAS_NOISE\nuniform sampler2D uNoise;varying vec3 vL,vH,vNo;float gEdge;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    { vec3 a=abs(vNo);vec2 p=a.x>.5?vL.zy:a.y>.5?vL.xz:vL.xy;vec2 s=a.x>.5?vH.zy:a.y>.5?vH.xz:vH.xy;if(s.y>s.x)p=p.yx;vec3 c=diffuseColor.rgb;
      float br=smoothstep(.12,.42,(c.r-c.b)/max(c.r,.02))*step(c.g,c.r)*smoothstep(.12,.0,abs(c.g/max(c.r,.02)-.62)-.18);vec2 o=vH.xy*7.3+vH.zz*3.1;
      float g=texture2D(uNoise,vec2(p.x*.22,p.y*3.1)+o).a*.6+texture2D(uNoise,vec2(p.x*.6,p.y*9.)+o).a*.4,n=texture2D(uNoise,p*.35+o).r;
      diffuseColor.rgb*=mix(.9+.2*n,.62+.72*g,br*.8);vec2 d=s-abs(vec2(s.y>s.x?p.yx:p.xy));float e=min(d.x,d.y);gEdge=smoothstep(.016,.0,e)*step(.03,min(s.x,s.y));diffuseColor.rgb*=1.+gEdge*.35; }`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    { vec3 d=vH-abs(vL),b=smoothstep(vec3(.022),vec3(0.),d)*(1.-abs(vNo))*step(.018,vH);vec3 wn=normalize(vNo+sign(vL)*b*.8);normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }`);
});}
/** Turn the plain layout boxes into furniture you would recognise. Only the drawing changes: collision and seats keep using the simple boxes. */
function furnish(k,scene){
  const out=[],r=new RNG(k.boxes.length*97+7),plants=[],near=(a,b)=>Math.abs(a-b)<.012,brown=c=>((c>>16)&255)>(c&255)+22,shade=(c,m)=>(Math.min(255,((c>>16)&255)*m)|0)<<16|(Math.min(255,((c>>8)&255)*m)|0)<<8|(Math.min(255,(c&255)*m)|0);
  const cases=k.boxes.filter(b=>b[4]>=1.2&&b[4]<=2.5&&near(b[1],b[4]/2)&&Math.min(b[3],b[5])>=.45&&Math.min(b[3],b[5])<=1.25);
  for(const b of k.boxes){const [x,y,z,w,h,d,c]=b,y0=y-h/2;
    const cs=near(h,.3)&&cases.find(q=>Math.abs(q[0]-x)<=q[3]/2+.03&&Math.abs(q[2]-z)<=q[5]/2+.03&&y0>.2&&y0<q[4]);
    if(cs){const ax=cs[3]>=cs[5],L=ax?w:d,D=(ax?cs[5]:cs[3])/2,bk=brown(cs[6])&&(k.svc==='library'||!k.b0||['books','cafe','bar','barber'].includes(k.b0.sub)||k.b0.kind==='house'||k.b0.kind==='vacant')&&!['store','foodbank','pawn','fridge'].includes(k.svc);let o=-L/2;
      while(o<L/2-.02){const t=Math.min(bk?r.range(.028,.062):r.range(.09,.17),L/2-o),hh=bk?r.range(.19,.29):r.range(.12,.28),cc=bk?r.pick([0x7a2e26,0x2c4a66,0x3f5a3a,0xc0a468,0x4a3550,0xb8b0a0,0x8a5a2e,0x22303a,0x9a4a3a,shade(c,.7)]):shade(c,r.range(.7,1.15)),e=bk?r.range(-.03,.0):0;
        for(const s of [-1,1])out.push(ax?[x+o+t/2,y0+hh/2,cs[2]+s*(D-.10+e),t*.94,hh,.2,cc]:[cs[0]+s*(D-.10+e),y0+hh/2,z+o+t/2,.2,hh,t*.94,cc]);o+=t+(r.next()<.08?.05:0);}
      continue;}
    if(cases.includes(b)){   // an open case: back panel, ends and shelves
      const ax=w>=d,T=.045,q=[x,y,z,ax?w:.05,h,ax?.05:d,c];out.push(q);for(const s of [-1,1])out.push(ax?[x+s*(w/2-T/2),y,z,T,h,d,c]:[x,y,z+s*(d/2-T/2),w,h,T,c]);for(const yy of [.06,.32,.82,1.32,1.72,h-.02])if(yy<h)out.push([x,yy,z,ax?w:w,yy<.1?.12:T,d,yy<.1?shade(c,.6):c]);continue;}
    if(near(h,.45)&&near(w,.45)&&near(d,.45)&&near(y0,0)){if(k.boxes.some(p=>near(p[0],x)&&near(p[2],z)&&near(p[4],.9)&&near(p[3],.7))){out.push([x,.2,z,.4,.4,.4,0x9a6a4a],[x,.42,z,.46,.07,.46,0xa87a58]);plants.push([x,z]);continue;}
      for(const [a,e] of [[-1,-1],[1,-1],[-1,1],[1,1]])out.push([x+a*.19,.21,z+e*.19,.045,.42,.045,shade(c,.75)]);out.push([x,.435,z,.45,.05,.45,c]);continue;}
    if(near(h,.9)&&near(w,.7)&&near(d,.7)&&near(y0,.45))continue;   // the leaves are drawn below
    if(h>=.68&&h<=.78&&w<=.4&&d<=.4&&near(y0,0)){out.push([x,.02,z,w*.95,.04,d*.95,0x8a8f96],[x,h/2,z,.06,h,.06,0xa8adb4],[x,h-.05,z,w,.1,d,c],[x,.24,z,w*.7,.025,d*.7,0x9aa0a8]);continue;}
    if(near(h,.14)&&near(w,.9)&&near(d,1.9)){out.push(b,[x,y+.1,z-.72,.6,.1,.34,0xf0ece2],[x,y+.075,z+.28,.94,.05,1.3,r.pick([0x5a6f8a,0x7a5a4a,0x5a7a68,0x8a7a5a])],[x,y+.105,z-.36,.94,.035,.22,0xe6e2d8]);continue;}
    if(near(h,.45)&&near(y0,0)&&near(d,.9)&&w>1.1){const n=Math.max(2,Math.round(w/.8));out.push([x,.17,z,w,.3,d,shade(c,.8)]);for(let i=0;i<n;i++)out.push([x-w/2+(i+.5)*w/n,.38,z,w/n-.02,.15,d-.06,c]);for(const s of [-1,1])out.push([x+s*(w/2-.07),.34,z,.14,.62,d,shade(c,.9)]);continue;}
    if(y0<.02&&h>.9&&h<1.1&&(w>1.4||d>1.4)&&Math.min(w,d)>.4&&Math.min(w,d)<1.6){out.push(b);const ax=w>=d,L=ax?w:d,n=Math.max(2,Math.round(L/.9));for(const s of [-1,1])for(let i=0;i<n;i++){const o=-L/2+(i+.5)*L/n;out.push(ax?[x+o,.54,z+s*(d/2+.006),L/n-.1,.74,.02,shade(c,1.14)]:[x+s*(w/2+.006),.54,z+o,.02,.74,L/n-.1,shade(c,1.14)]);}out.push([x,.05,z,w+.02,.1,d+.02,shade(c,.45)]);continue;}
    out.push(b);
  }
  if(plants.length){const T=treeGeos('round'),m=new THREE.MeshStandardMaterial({map:T.tex,color:0x6a9a58,alphaTest:.42,side:THREE.DoubleSide,roughness:.7});for(const [x,z] of plants)for(const [dx,y,dz,s] of [[0,.95,0,.36],[.12,.72,.1,.26],[-.12,.76,-.08,.28]]){const p=new THREE.Mesh(T.crown,m);p.position.set(x+dx,y,z+dz);p.scale.set(s,s*1.1,s);p.rotation.y=x+y;p.castShadow=true;scene.add(p);}}
  return out;
}
/** Build the scene for a layout. Returns {scene, update(dt,hour), dispose()}. */
export function buildInterior(k){
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0a0b0d);
  const solidM=solidMat(),glowM=new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false,color:new THREE.Color(1.9,1.9,1.9)});
  const bx=furnish(k,scene),low=bx.filter(b=>b[1]-b[4]/2<k.H-.6&&b[4]<k.H-.25),high=bx.filter(b=>!low.includes(b)),mesh=new THREE.Mesh(boxesGeo(low),solidM);mesh.receiveShadow=true;scene.add(mesh);if(high.length){const hm=new THREE.Mesh(boxesGeo(high),solidM);hm.receiveShadow=false;scene.add(hm);}
  if(k.glow.length)scene.add(new THREE.Mesh(boxesGeo(k.glow),glowM));
  const ft=floorTex(k.floor).clone();ft.needsUpdate=true;ft.repeat.set(k.W/2.5,k.D/2.5);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(k.W,k.D),new THREE.MeshStandardMaterial({map:ft,roughness:{wood:.45,checker:.3,tile:.32,stone:.35,lino:.5}[k.floor]||.85}));floor.rotation.x=-Math.PI/2;scene.add(floor);
  // wall finish: wallpaper, tiles, paint, brick or panelling, tinted with the room's wall colour
  const wt=wallTex(k.wallTex),wallM=new THREE.MeshStandardMaterial({map:wt,color:k.wallCol,roughness:.95});
  const wallP=(w,x,y,z,ry)=>{const g=new THREE.PlaneGeometry(w,k.H),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/2.4,uv.getY(i)*k.H/2.4);const m=new THREE.Mesh(g,wallM);m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;scene.add(m);};
  wallP(k.W,0,k.H/2,-k.D/2+.008,0);wallP(k.D,-k.W/2+.008,k.H/2,0,Math.PI/2);wallP(k.D,k.W/2-.008,k.H/2,0,-Math.PI/2);
  // windows show the sky outside: blue by day, orange at dusk, dark at night
  const winM=new THREE.MeshBasicMaterial({color:0xa8d0f0,toneMapped:false}),winK=1.6,wc0=new THREE.Color(),wc1=new THREE.Color();
  for(const [x,y,z,w,h] of k.wins){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),winM);m.position.set(x,y,z);m.rotation.y=x<0?Math.PI/2:-Math.PI/2;scene.add(m);}
  // the street door, on a hinge
  const hinge=new THREE.Group();hinge.position.set(k.door.x,0,k.door.z);const leaf=new THREE.Mesh(new THREE.BoxGeometry(k.door.w,2.32,.06),new THREE.MeshStandardMaterial({color:0x5a4030,roughness:.7}));leaf.position.set(k.door.w/2,1.16,0);hinge.add(leaf);
  const knob=new THREE.Mesh(new THREE.BoxGeometry(.06,.06,.14),new THREE.MeshStandardMaterial({color:0xc8b060,metalness:.6,roughness:.4}));knob.position.set(k.door.w-.14,1.05,0);hinge.add(knob);scene.add(hinge);hinge.rotation.y=1.6;
  const hemi=new THREE.HemisphereLight(0xfff6ea,0x6e6256,1.35*k.dim);scene.add(hemi);
  const span=Math.max(k.W,k.D),pts=k.lights.slice(0,3).map(L=>{const p=new THREE.PointLight(L.col,L.i*Math.min(11,3+k.W*k.D*.028),span*1.6,1.1);p.position.set(L.x,Math.min(L.y,k.H*.66),L.z);scene.add(p);return p;});
  // one soft overhead light that casts shadows, so furniture and people sit on the floor
  const key=new THREE.DirectionalLight(k.lights[0]?k.lights[0].col:0xfff0dc,1.25*k.dim);key.position.set(span*.16,k.H*3.2,span*.22);key.castShadow=true;{const S=key.shadow,q=span*.62;S.mapSize.set(1024,1024);S.camera.left=S.camera.bottom=-q;S.camera.right=S.camera.top=q;S.camera.near=.5;S.camera.far=span+k.H*5;S.bias=-.0006;S.normalBias=.03;S.radius=5;}scene.add(key,key.target);mesh.castShadow=true;floor.receiveShadow=true;
  for(const f of k.figs){
    const F=makeFigure(f.look);F.g.position.set(f.x,0,f.z);F.g.rotation.y=f.ry;F.hat.visible=!!f.look.hat;
    if(f.sit){const r=pose(F,'sit',0,.45);F.g.position.y=r.y*(f.look.height||1);}
    f.F=F;scene.add(F.g);
  }
  let t=0;const base=pts.map(p=>p.intensity),PI=Math.PI;
  const staff=k.figs.filter(f=>f.role&&!f.sit);for(const f of staff){f.cur=f.ry;f.gt=0;}
  // queues: people shuffle forward, the one at the front steps away, and a new one joins the back
  const queues=k.queues.map(q=>{
    const figs=q.looks.map(l=>{const F=makeFigure(l);F.hat.visible=!!l.hat;scene.add(F.g);return F;});
    const Q={n:q.n,hx:q.hx,hz:q.hz,ry:Math.atan2(-q.dx,-q.dz),t:0,j:null,
      slot(s){return {x:q.hx+q.dx*s,z:q.hz+q.dz*s};},
      ph(){return Q.j?[Math.min(Q.j.t/Q.j.dur,1)*q.n,.5]:[Q.t/4,.3];},
      f(){const [p,w]=Q.ph(),fr=p-Math.floor(p),u=Math.max(0,(fr-(1-w))/w);return u*u*(3-2*u);},
      moving(){const u=Q.f();return u>.02&&u<.98;},
      /** Where you stand while you are in this queue (0 = at the front). */
      playerSlot(){const [p]=Q.ph();return Math.max(0,q.n-Math.floor(p)-Q.f());},
      join(dur){Q.j={t:0,dur:Math.max(.5,dur)};},release(){Q.j=null;Q.t=0;},
      update(dt){
        if(Q.j)Q.j.t+=dt;else Q.t+=dt;const [p]=Q.ph(),bs=Math.floor(p),u=Q.f(),mv=Q.moving();
        figs.forEach((F,i)=>{const s=Q.j?i-bs-u:(((i-bs)%q.n)+q.n)%q.n-u;
          if(s<=-1){F.g.visible=false;return;}F.g.visible=true;
          const x=s<0?q.hx-q.dz*-s*1.5:q.hx+q.dx*s,z=s<0?q.hz+q.dx*-s*1.5:q.hz+q.dz*s;
          pose(F,mv?'walk':'queue',t+i*1.7);F.g.position.set(x,0,z);F.g.rotation.y=s<0?Q.ry+PI/2:Q.ry;});
      }};
    return Q;});
  return {scene,gloss:{wood:.30,checker:.55,tile:.5,stone:.5,lino:.28}[k.floor]||0,
    queues,
    /** The nearest member of staff reaches out, as if handing something over. */
    give(pp){let b=null,bd=25;for(const f of staff){const d=(f.x-pp.x)**2+(f.z-pp.z)**2;if(d<bd){bd=d;b=f;}}if(b)b.gt=1.1;},
    update(dt,hr,pp){
      t+=dt;const out=k.svc==='shelter'&&(hr>=22||hr<5.5);
      hemi.intensity=1.5*k.dim*(out?.22:1);key.intensity=1.25*k.dim*(out?.12:1);GU.uRoomEnv.value.copy(hemi.color).multiplyScalar(.42*k.dim*(out?.2:1));
      pts.forEach((p,i)=>{let v=base[i]*(out?.15:1);if(k.flicker&&i===0&&Math.sin(t*23)+Math.sin(t*7.3)>1.7)v*=.35;p.intensity=v;});
      for(const f of k.figs){if(f.sit)f.F.head.rotation.y=.35*Math.sin(t*.4+f.x*3);else f.F.aL.rotation.x=Math.sin(t*.9+f.x)*.06;}
      // staff turn to face you when you come close, and turn back when you leave
      for(const f of staff){let tg=f.ry;if(pp){const dx=pp.x-f.x,dz=pp.z-f.z;if(dx*dx+dz*dz<25)tg=Math.atan2(dx,dz);}
        let d=tg-f.cur;d=Math.atan2(Math.sin(d),Math.cos(d));f.cur+=d*Math.min(1,dt*5);f.F.g.rotation.y=f.cur;
        if(f.gt>0){f.gt-=dt;f.F.aR.rotation.x=-1.3*Math.sin(Math.max(0,1-f.gt/1.1)*PI);}else f.F.aR.rotation.x=0;}
      for(const Q of queues)Q.update(dt);
      // sky colour in the windows
      const el=Math.sin((hr-6)/12*Math.PI),dayK=Math.max(0,Math.min(1,(el+.1)/.3)),dusk=Math.max(0,1-Math.abs(el)*3.5);
      wc0.setHex(0x0c1424).lerp(wc1.setHex(0xa8d0f0),dayK).lerp(wc1.setHex(0xf0a060),dusk*.6);winM.color.copy(wc0).multiplyScalar(winK);
      // the door swings open as you come up to it, and closes behind you
      const near=pp&&(pp.x-(k.door.x+k.door.w/2))**2+(pp.z-k.door.z)**2<6.5,tgt=near||t<1.3?1.6:0;hinge.rotation.y+=(tgt-hinge.rotation.y)*Math.min(1,dt*5);
    },
    dispose(){scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&o.material!==solidM&&o.material!==glowM&&!o.isSprite)o.material.dispose();});solidM.dispose();glowM.dispose();ft.dispose();}
  };
}
