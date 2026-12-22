/** Builds and animates the 3D city: ground, buildings, props, sky, weather, crowd, traffic, named people. */
import * as THREE from 'three';
import {GU,bakeLamps,makeSky,patch} from './gfx.js';
import {KIT,dressBuilding,facadeMaterial} from './facade.js';
import {streetTex,crossTex,crisp,groundMaterial} from './surfaces.js';
import {carGeos,treeGeos,crowdGeos,twigGeo} from './props.js';
import {RNG,clamp,lerp,clampi} from './core.js';
import {SERVICES,NPCS,DISTRICTS} from './data.js';
import {districtAt} from './citygen.js';
import {buildTerrain} from './terrain.js';
import {makeFigure} from './figures.js';
import {buildDetail} from './citydetail.js';
import {Life} from './life.js';
import {Culler} from './cull.js';
import {loft,ball,box,tube,rbox,paint,merge} from './shapes.js';

/** A ridge tent with a door flap. */
function tentGeo(){const P=[],g=new THREE.BufferGeometry(),q=(a,b,c,d)=>P.push(...a,...b,...c,...a,...c,...d),t=(a,b,c)=>P.push(...a,...b,...c),h=1.35,n=6;for(let i=0;i<n;i++){const z0=-1.25+2.5*i/n,z1=-1.25+2.5*(i+1)/n,s0=h-.12*Math.sin(Math.PI*i/n),s1=h-.12*Math.sin(Math.PI*(i+1)/n);for(const s of [-1,1]){const m0=[s*.62,s0*.46,z0],m1=[s*.62,s1*.46,z1];q([0,s0,z0],[0,s1,z1],m1,m0);q(m0,m1,[s*1.12,0,z1],[s*1.12,0,z0]);}}t([0,h,-1.25],[1.12,0,-1.25],[-1.12,0,-1.25]);t([0,h,1.25],[-1.12,0,1.25],[-.1,0,1.25]);t([0,h,1.25],[.55,0,1.35],[1.12,0,1.25]);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return merge([paint(g,1),paint(box(1.7,.05,2.2,0,.04,0),.22)]);}

function canvasTex(w,h,draw,srgb=true){
  const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;
}
/** Which map's building kit to draw: city, port, desert, mountain, rural or sprawl. Set when a world is built. */
let STYLE='city';
/** Road surface for the other maps. cross: the square where two roads meet. The strip is 16 m wide: 3 m of pavement or verge each side. */
function styledRoad(cross){
  const S=STYLE,P={port:{road:'#5c5a54',pave:'#8c8678',edge:24},desert:{road:'#66615a',pave:'#b89868',edge:22,line:'#d0b858',side:'#e4dccc'},mountain:{road:'#494b50',pave:'#eef2f5',edge:26,line:'#c8b050'},rural:{road:'#585650',pave:'#5a6a44',edge:38},sprawl:{road:'#2c2d31',pave:'#bab8b0',edge:22,line:'#e6c63c',lanes:1}}[S];
  return crisp((g,w,h)=>{
    const r=new RNG(3+S.length),e=P.edge;g.fillStyle=P.road;g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle='rgba(255,255,255,'+(r.next()*.05)+')';g.fillRect(r.next()*w,r.next()*h,2,2);}
    if(S==='port'){g.strokeStyle='rgba(20,20,20,.45)';g.lineWidth=1;for(let y=0;y<h;y+=8)for(let x=(y%16?5:0);x<w;x+=10)g.strokeRect(x,y,10,8);}
    g.fillStyle=P.pave;if(cross){for(const [x,y] of [[0,0],[w-e,0],[0,h-e],[w-e,h-e]])g.fillRect(x,y,e,e);}else{g.fillRect(0,0,e,h);g.fillRect(w-e,0,e,h);}
    if(S==='port'&&!cross){g.strokeStyle='rgba(40,40,40,.4)';for(let y=0;y<h;y+=16){g.strokeRect(0,y,e,16);g.strokeRect(w-e,y,e,16);}}
    if(S==='mountain'||S==='rural'||S==='desert'){g.fillStyle=P.pave;for(let i=0;i<70;i++){const y=r.next()*h,d=r.next()*7;if(!cross){g.fillRect(e-1,y,d,3+r.next()*5);g.fillRect(w-e-d+1,y,d,3+r.next()*5);}}}
    if(S==='rural'){g.fillStyle='rgba(40,70,30,.35)';for(let i=0;i<160;i++){const x=r.next()<.5?r.next()*e:w-r.next()*e,y=r.next()*h;if(!cross||((x<e||x>w-e)&&(y<e||y>h-e)))g.fillRect(x,y,1.5,4);}g.fillStyle='rgba(120,100,70,.3)';if(!cross){g.fillRect(52,0,5,h);g.fillRect(72,0,5,h);}}
    if(!cross){
      if(P.line&&!P.lanes){g.fillStyle=P.line;g.fillRect(62,0,3,58);}
      if(P.side){g.fillStyle=P.side;g.fillRect(e+2,0,2,h);g.fillRect(w-e-4,0,2,h);}
      if(P.lanes){g.fillStyle=P.line;g.fillRect(60,0,2.5,h);g.fillRect(65.5,0,2.5,h);g.fillStyle='#e8e6dc';g.fillRect(42,0,2,56);g.fillRect(84,0,2,56);g.fillStyle='#8a8880';g.fillRect(e-2,0,2,h);g.fillRect(w-e,0,2,h);}
    }else if(P.lanes){g.fillStyle='#e8e6dc';for(let i=e+4;i<w-e-4;i+=10){g.fillRect(i,e+1,5,12);g.fillRect(i,h-e-13,5,12);g.fillRect(e+1,i,12,5);g.fillRect(w-e-13,i,12,5);}}
  },S==='rural'?(cross?2:1):0);
}
function signTex(text,col){
  return canvasTex(512,96,(g,w,h)=>{g.fillStyle=col;g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,h-8,w,8);g.fillStyle='#f3ecdc';g.font='bold 44px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,h/2-2,w-30);});
}

class Quads{
  constructor(){this.p=[];this.u=[];this.c=[];this.i=[];}
  add(x0,z0,x1,z1,y,u0,v0,u1,v1,col,swap){
    const n=this.p.length/3;this.p.push(x0,y,z0,x1,y,z0,x1,y,z1,x0,y,z1);
    if(swap)this.u.push(u0,v0,u0,v1,u1,v1,u1,v0);else this.u.push(u0,v0,u1,v0,u1,v1,u0,v1);
    if(col)for(let k=0;k<4;k++)this.c.push(col.r,col.g,col.b);
    this.i.push(n,n+2,n+1,n,n+3,n+2);
  }
  mesh(mat){
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));
    if(this.c.length)g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setIndex(this.i);g.computeVertexNormals();
    const m=new THREE.Mesh(g,mat);m.receiveShadow=true;return m;
  }
}

const traffic=hr=>hr<5?.06:hr<7?.3:hr<10?1:hr<16?.7:hr<19?1:hr<23?.4:.12;

export class World{
  constructor(scene,city,shadows=true,detail=true,rich=true){
    this.rich=rich;
    STYLE=city.map.scene||'city';
    this.scene=scene;this.city=city;this.shadows=shadows;this.t=0;this.snow=0;this.lampT=0;this.vr=new RNG(city.seed^0x5bd1e995);
    this.cur={cloud:.5,fog:.002,rain:0,snowf:0,wet:0};this.tmp=new THREE.Color();this.cTop=new THREE.Color();this.cHor=new THREE.Color();
    this.dm=new THREE.Object3D();this.dm.rotation.order='YXZ';this.dir=new THREE.Vector3();this.npcs={};this.svcLamps={};
    this.buildGround();this.buildBuildings();this.buildProps();this.buildSky();this.buildWeather();this.buildActors();this.buildBuses();
    this.terrain=buildTerrain(this);
    this.detail=detail?buildDetail(this):null;this.life=new Life(this);this.bake();
    for(const m of this.crownsA)m.userData.R=this.city.trees.length>1500?380:620;this.lampHead.userData.R=620;this.walls.userData.R=1e5;this.cull=new Culler();this.cull.adopt(scene);
  }
  /** Gather every light in the town and bake them into the shared light map. */
  bake(){
    const c=this.city,L=[],off=this.lampOff||new Set(),lin=h=>{const k=new THREE.Color(h);return [k.r,k.g,k.b];},warm=lin(0xffab5e),white=lin(0xffd9a8);
    c.lights.forEach((l,i)=>{if(!off.has(i))L.push({x:l.x,z:l.z,r:l.mast?46:17,k:l.mast?1.5:1.05,c:l.mast?white:warm});});
    for(const b of c.buildings){const D=b.door;if(b.kind==='shop'){const fw=D.nx?b.d:b.w;for(const s of [-1,1]){const o=Math.min(8,fw*.3)*s;L.push({x:D.x+D.nx*.6-D.nz*o,z:D.z+D.nz*.6+D.nx*o,r:11,k:.34,c:lin([0xffd9a0,0xfff0d0,0xffc890][b.bi%3]),nx:D.nx,nz:D.nz});}if(b.neon)L.push({x:D.x+D.nx*1,z:D.z+D.nz*1,r:13,k:.7,c:lin(b.neon),nx:D.nx,nz:D.nz});}}
    for(const id in c.services){const s=c.services[id];L.push({x:s.dx+s.face*1.2,z:s.dz,r:12,k:.5,c:lin(0xffe2b8),nx:s.face,nz:0});}
    bakeLamps(L,this.rich?2048:1024);
  }
  inst(geo,mat,n,shadow){const m=new THREE.InstancedMesh(geo,mat,n);m.frustumCulled=false;m.castShadow=!!shadow;m.receiveShadow=true;this.scene.add(m);return m;}
  /** Like put, with a tilt (rx) as well as a turn. */
  put2(m,i,x,y,z,ry=0,rx=0,sx=1,sy=1,sz=1){const d=this.dm;d.position.set(x,y,z);d.rotation.set(rx,ry,0);d.scale.set(sx,sy,sz);d.updateMatrix();m.setMatrixAt(i,d.matrix);}
  /** Build one instanced mesh from a list of [x,y,z,ry,sx,sy,sz,rx,colour]. */
  batch(geo,mat,items,shadow){
    const m=this.inst(geo,mat,Math.max(1,items.length),shadow),col=new THREE.Color();let any=false;if(!items.length)this.put(m,0,0,-50,0,0,0,0,0);
    items.forEach((it,i)=>{this.put2(m,i,it[0],it[1],it[2],it[3]||0,it[7]||0,it[4]===undefined?1:it[4],it[5]===undefined?1:it[5],it[6]===undefined?1:it[6]);if(it[8]!==undefined){col.setHex(it[8]);m.setColorAt(i,col);any=true;}});
    m.instanceMatrix.needsUpdate=true;if(any)m.instanceColor.needsUpdate=true;return m;
  }
  /** Position a tree's three leaf clusters, pushed sideways by the wind. */
  placeTree(t,sway){const s=t.s,i=t.i,A=this.crownsA;
    if(this.treeKind==='pine'){this.put(A[0],i,t.x+sway*.3,2.9*s,t.z,i,1.9*s,2.6*s,1.9*s);this.put(A[1],i,t.x+sway*.6,4.4*s,t.z,i*2,1.45*s,2.2*s,1.45*s);this.put(A[2],i,t.x+sway,5.8*s,t.z,i*3,1*s,1.9*s,1*s);return;}
    if(this.treeKind==='palm'){for(let k=0;k<3;k++)this.put2(A[k],i,t.x+sway,(6.35+k*.12)*s,t.z,i+k*.42,(k-1)*.1,1.35*s,(1.25+k*.3)*s,1.35*s);return;}
    this.put(A[0],i,t.x+sway,4.5*s,t.z+sway*.4,i,1.95*s,1.9*s,1.95*s);this.put(A[1],i,t.x+1.15*s+sway*.8,3.75*s,t.z+.55*s,i*2,1.45*s,1.3*s,1.45*s);this.put(A[2],i,t.x-.95*s+sway*.9,3.85*s,t.z-.8*s,i*3,1.5*s,1.4*s,1.5*s);}
  /** Seasons: buds, full leaf, autumn colour, bare. Trees near you sway in the wind. */
  treeUpdate(env,focus){
    const se=env.season,w=env.weather,amp=w==='wind'?.28:w==='heavyrain'?.16:.035;
    const ev=this.evergreen;for(const m of this.crownsA)m.visible=ev||se!==1;this.branches.visible=!ev&&(se===1||se===0);if(!ev)this.crownMat.color.setHex([0xd0803a,0x7a9a58,0xa8d084,0x6a9a4a][se]);
    GU.uWind.value=amp;
  }
  put(m,i,x,y,z,ry=0,sx=1,sy=1,sz=1){const d=this.dm;d.position.set(x,y,z);d.rotation.set(0,ry,0);d.scale.set(sx,sy,sz);d.updateMatrix();m.setMatrixAt(i,d.matrix);}

  buildGround(){
    const c=this.city,N=16,C=125,v=new Quads(),hq=new Quads(),xs=new Quads(),bl=new Quads(),col=new THREE.Color(),R=new RNG(c.seed+5);
    const sn=new Quads();
    for(let g=0;g<=N;g++){
      const X=(g-8)*C;
      for(let k=0;k<N;k++){const A=(k-8)*C,B=A+C;
        if(c.rv[g][k])v.add(X-8,A,X+8,B,.02,0,A/10,1,B/10);
        if(c.rh[g][k])hq.add(A,X-8,B,X+8,.03,0,A/10,1,B/10,null,true);}
      for(let k=0;k<=N;k++)if(c.nodeOn(g,k)){const Z=(k-8)*C;xs.add(X-8,Z-8,X+8,Z+8,.04,0,0,1,1);}
    }
    for(let bz=0;bz<N;bz++)for(let bx=0;bx<N;bx++){
      const d=districtAt(bx,bz);if(d==='river')continue;const cx=(bx-8)*C+C/2,cz=(bz-8)*C+C/2,hw=d==='wild'?62.5:54.5;
      col.setHex(DISTRICTS[d].ground).multiplyScalar(R.range(.9,1.08));bl.add(cx-hw,cz-hw,cx+hw,cz+hw,0,(cx-hw)/7,(cz-hw)/7,(cx+hw)/7,(cz+hw)/7,col);
      sn.add(cx-62.5,cz-62.5,cx+62.5,cz+62.5,.012,0,0,1,1);
    }
    const rp=STYLE==='city'?streetTex():styledRoad(false),xp=STYLE==='city'?crossTex():styledRoad(true);
    this.roadMat=new THREE.MeshStandardMaterial({map:rp[0],bumpMap:rp[1],bumpScale:2.2,roughness:.93,defines:{ROAD_SURF:''}});this.xMat=new THREE.MeshStandardMaterial({map:xp[0],bumpMap:xp[1],bumpScale:2.2,roughness:.93,defines:{ROAD_SURF:''}});
    this.roadMat.defines.STANDARD=this.xMat.defines.STANDARD='';this.blockMat=groundMaterial();
    this.scene.add(v.mesh(this.roadMat),hq.mesh(this.roadMat),xs.mesh(this.xMat),bl.mesh(this.blockMat));
    const rz=(c.river.z0+c.river.z1)/2,rd=c.river.z1-c.river.z0;
    this.water=new THREE.Mesh(new THREE.PlaneGeometry(2100,rd+2),(()=>{const B=c.map.barrier;this.waterTex=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);const r=new RNG(77);for(let i=0;i<260;i++){g.fillStyle='rgba('+(r.next()<.5?'255,255,255':'0,0,0')+','+(r.next()*.25)+')';g.fillRect(r.next()*w,r.next()*h,8+r.next()*26,1.5);}},false);this.waterTex.repeat.set(60,4);return new THREE.MeshStandardMaterial({color:B.color,roughness:B.water?.22:.95,metalness:B.water?.4:0,bumpMap:B.water?this.waterTex:null,bumpScale:.6});})());
    this.water.rotation.x=-Math.PI/2;this.water.position.set(0,-1.1,rz);this.scene.add(this.water);
    const bank=new THREE.MeshStandardMaterial({color:0x55524c,roughness:1});
    for(const z of [c.river.z0,c.river.z1]){const m=new THREE.Mesh(new THREE.BoxGeometry(2100,1.4,.6),bank);m.position.set(0,-.7,z);this.scene.add(m);}
    for(const bx of c.bridges){for(const s of [-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(.4,1.1,rd),bank);m.position.set(bx+s*8.2,.55,rz);m.castShadow=true;this.scene.add(m);}
      const deck=new THREE.Mesh(new THREE.BoxGeometry(16.8,.6,rd),bank);deck.position.set(bx,-.3,rz);this.scene.add(deck);}
  }

  buildBuildings(){
    const c=this.city,cube=new THREE.BoxGeometry(1,1,1),col=new THREE.Color(),kit=KIT[STYLE]||KIT.city,arr=c.buildings,n=arr.length;
    const side=this.wallMat=facadeMaterial(KIT[STYLE]?STYLE:'city',this.rich),names=side.userData.names,roof=patch(new THREE.MeshStandardMaterial({color:0x5c5b59,roughness:1}),'flatroof',sh=>{sh.vertexShader='varying vec3 vRW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRW=(instanceMatrix*vec4(position,1.)).xyz;');sh.fragmentShader='#define HAS_NOISE\nuniform sampler2D uNoise;varying vec3 vRW;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{ vec4 n=texture2D(uNoise,vRW.xz*.05),m=texture2D(uNoise,vRW.xz*.9);diffuseColor.rgb=vec3(.115,.112,.108)*(.55+.9*n.r)*(.75+.5*m.a);diffuseColor.rgb*=1.-.45*step(.97,fract(vRW.x*.22)); }');});
    const sty=new Float32Array(n*4),im=this.inst(cube,[side,side,roof,roof,side,side],n,true);
    arr.forEach((b,i)=>{this.put(im,i,b.x,b.h/2,b.z,0,b.w,b.h,b.d);const D=dressBuilding(kit,b,DISTRICTS[b.district].tints,c.seed);col.setHex(D.col);im.setColorAt(i,col);
      b.style=D.name;sty[i*4]=names.indexOf(D.name);sty[i*4+1]=((i*0.61803)%1);sty[i*4+2]=b.kind==='shop'||(b.kind==='svc'&&b.cls!=='house')?1:0;});
    cube.setAttribute('aSty',new THREE.InstancedBufferAttribute(sty,4));im.instanceMatrix.needsUpdate=im.instanceColor.needsUpdate=true;this.walls=im;
    const door=new THREE.MeshStandardMaterial({color:0x2a2622,roughness:.8});
    // a front door on every other building, awnings over shops, boards over empty ones
    const leafG=(w,h)=>merge([paint(box(.10,h,w,0,0,0),1),paint(box(.24,h+.12,.10,.0,.03,-w/2-.05),.32),paint(box(.24,h+.12,.10,.0,.03,w/2+.05),.32),paint(box(.24,.12,w+.3,.0,h/2+.06,0),.32),...[-1,1].map(q=>paint(box(.12,h*.36,w*.36,0,h*.22,q*w*.22),.12)),...[-1,1].map(q=>paint(box(.125,h*.26,w*.34,0,-h*.26,q*w*.22),.8)),paint(box(.2,.26,.035,0,-.05,w*.40),2.4),paint(box(.5,.06,w+.3,.1,-h/2+.03,0),.55)]),doorM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5,vertexColors:true});
    const gen=c.buildings.filter(b=>b.kind!=='svc'),dm=this.inst(leafG(1.15,2.2),doorM,gen.length,false);
    const shops=gen.filter(b=>b.kind==='shop'),aw=this.inst(new THREE.BoxGeometry(1.1,.12,3.2),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9}),Math.max(1,shops.length),true);
    const AWC={cafe:0x7a4a3a,bakery:0xb08a4a,thrift:0x5a6a8a,hardware:0x4a5a3a,pharmacy:0x3a7a6a,barber:0x8a3a3a,bar:0x3a2a2a,books:0x4a3a5a,takeaway:0xa06a2a,grocer:0x4a7a3a};
    gen.forEach((b,i)=>{const D=b.door,ry=D.nz?Math.PI/2:0;this.put(dm,i,D.x+D.nx*.13,1.13,D.z+D.nz*.13,ry);
      col.setHex(b.kind==='aband'||b.kind==='vacant'?0x8a7a5a:b.kind==='office'?0x5a6a78:[0x8a2f2a,0x2f5a4a,0x2f4a78,0x6a4028,0x3a3a40,0xb08a3a,0x5a3a5a][b.bi%7]);dm.setColorAt(i,col);});
    shops.forEach((b,i)=>{const D=b.door;this.put(aw,i,D.x+D.nx*.55,3.05,D.z+D.nz*.55,D.nz?Math.PI/2:0);col.setHex(AWC[b.sub]||0x555555);aw.setColorAt(i,col);});
    this.awn=aw;this.awnShops=shops;
    for(const m of [dm,aw]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}
    // landmarks
    const stoneM=new THREE.MeshStandardMaterial({color:0x9a958a,roughness:.9}),darkM=new THREE.MeshStandardMaterial({color:0x4a4f55,roughness:.7});
    this.clockMat=new THREE.MeshStandardMaterial({color:0xf2ead6,emissive:0xffe8b0,emissiveIntensity:0,roughness:.6});
    for(const L of c.landmarks){
      if(L.kind==='clock'){const g=new THREE.Group(),base=new THREE.Mesh(new THREE.BoxGeometry(8,36,8),stoneM);base.position.y=18;base.castShadow=true;g.add(base);
        const top=new THREE.Mesh(new THREE.BoxGeometry(9,7,9),stoneM);top.position.y=39.5;top.castShadow=true;g.add(top);
        for(let k=0;k<4;k++){const pv=new THREE.Group(),f=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,.2,24),this.clockMat);f.rotation.x=Math.PI/2;f.position.set(0,40,4.55);pv.rotation.y=k*Math.PI/2;pv.add(f);g.add(pv);}
        const sp=new THREE.Mesh(new THREE.ConeGeometry(6.4,12,4),darkM);sp.position.y=49;sp.rotation.y=Math.PI/4;sp.castShadow=true;g.add(sp);g.position.set(L.x,0,L.z);this.scene.add(g);}
      if(L.kind==='water'){const g=new THREE.Group(),rust=new THREE.MeshStandardMaterial({color:0x8a5a40,roughness:.85});
        const tank=new THREE.Mesh(new THREE.CylinderGeometry(5,5,7,16),rust);tank.position.y=24;tank.castShadow=true;g.add(tank);
        const cap=new THREE.Mesh(new THREE.ConeGeometry(5.4,2.6,16),rust);cap.position.y=28.8;g.add(cap);
        for(const [x,z] of [[-3.5,-3.5],[3.5,-3.5],[-3.5,3.5],[3.5,3.5]]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.25,.3,21,6),darkM);l.position.set(x,10.5,z);l.castShadow=true;g.add(l);}
        const fence=new THREE.Mesh(new THREE.BoxGeometry(11,1.8,11),new THREE.MeshStandardMaterial({color:0x7a7f84,wireframe:true}));fence.position.y=.9;g.add(fence);
        g.position.set(L.x,0,L.z);this.scene.add(g);}
    }
    this.svcSigns=[];const svcDoor=leafG(1.5,2.36);
    for(const id in c.services){
      const s=c.services[id],S=SERVICES[id],ry=s.face<0?-Math.PI/2:Math.PI/2;
      const sign=new THREE.Mesh(new THREE.PlaneGeometry(8,1.5),new THREE.MeshStandardMaterial({map:signTex(S.name,S.col),roughness:.8,emissive:0xffffff,emissiveMap:signTex(S.name,S.col),emissiveIntensity:.0}));this.svcSigns.push(sign.material);
      sign.position.set(s.dx+s.face*.12,3.7,s.dz);sign.rotation.y=ry;this.scene.add(sign);
      const d=new THREE.Mesh(svcDoor,new THREE.MeshStandardMaterial({color:new THREE.Color(S.col).multiplyScalar(.75),roughness:.45,vertexColors:true}));d.position.set(s.dx+s.face*.10,1.22,s.dz);this.scene.add(d);
      const lamp=new THREE.Mesh(new THREE.BoxGeometry(.2,.2,.5),new THREE.MeshBasicMaterial({color:0x66cc88}));lamp.position.set(s.dx+s.face*.15,2.65,s.dz);this.scene.add(lamp);this.svcLamps[id]=lamp.material;
    }
  }

  buildProps(){
    const c=this.city,S=m=>new THREE.MeshStandardMaterial(m),col=new THREE.Color();
    // fill the gaps between the planned street lights so no pavement is pitch dark for long
    if(!c.lit){c.lit=true;const hash=new Map(),K=(x,z)=>Math.floor(x/20)+','+Math.floor(z/20),add=l=>{const k=K(l.x,l.z);(hash.get(k)||hash.set(k,[]).get(k)).push(l);},near=(x,z)=>{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const l of hash.get(K(x+a*20,z+b*20))||[])if((l.x-x)**2+(l.z-z)**2<19*19)return true;return false;};c.lights.forEach(add);
      const town=STYLE==='city'||STYLE==='sprawl',st=town?27:42;for(let g=0;g<=16;g++)for(let k=0;k<16;k++)for(const v of [true,false]){if(!(v?c.rv:c.rh)[g][k]||k===c.band&&v)continue;const L=(g-8)*125;for(let q=0,s=(k-8)*125+17;s<(k-7)*125-12;s+=st,q++){const o=(q+g+k)%2?7.2:-7.2,x=v?L+o:s,z=v?s:L+o;if(!near(x,z)&&Math.hypot(x-c.spawn.x,z-c.spawn.z)>9){const l={x,z};c.lights.push(l);add(l);}}}}
    // street lights
    const n=c.lights.length,pole=this.inst(new THREE.CylinderGeometry(.055,.095,5.6,8),S({color:0x2c3034,roughness:.55,metalness:.4}),n,true);
    this.headMat=S({color:0x222222,emissive:0xffb060,emissiveIntensity:0});const head=this.inst(new THREE.BoxGeometry(.5,.16,.9),this.headMat,n,false);
    const glow=canvasTex(64,64,(g,w,h)=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);});
    this.poolMat=new THREE.MeshBasicMaterial({map:glow,color:0xffa850,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
    this.poolMat.visible=false;const pg=new THREE.PlaneGeometry(15,15);pg.rotateX(-Math.PI/2);const pool=this.inst(pg,this.poolMat,n,false);pool.receiveShadow=false;pool.renderOrder=2;
    c.lights.forEach((l,i)=>{if(l.mast){this.put(pole,i,l.x,5.5,l.z,0,2,1.96,2);this.put(head,i,l.x,11,l.z,0,3,1.5,3);this.put(pool,i,l.x,.07,l.z,0,3,1,3);}else{this.put(pole,i,l.x,2.8,l.z);this.put(head,i,l.x,5.6,l.z);this.put(pool,i,l.x,.07,l.z);}});this.lampPool=pool;this.lampHead=head;this.glowTex=glow;
    // street trees along the pavements of built-up blocks; you bump into the trunks (Player reads city.posts)
    if(!c.posts){c.posts=new Map();const kinds={city:.62,port:.3,sprawl:.35,rural:.3}[STYLE]||0,R=new RNG(c.seed^0x7e3e),clear=(x,z)=>{for(const l of c.lights)if((l.x-x)**2+(l.z-z)**2<9)return false;for(const s of c.stops)if((s.x-x)**2+(s.z-z)**2<60)return false;for(const id in c.services){const s=c.services[id];if((s.dx-x)**2+(s.dz-z)**2<90)return false;}for(const b of c.benches)if((b.x-x)**2+(b.z-z)**2<9)return false;return true;};
      if(kinds)for(let g=1;g<16;g++)for(let k=0;k<16;k++)for(const v of [true,false]){if(!(v?c.rv:c.rh)[g][k]||(v&&k===c.band)||!R.chance(kinds))continue;const L=(g-8)*125;for(const sd of [-1,1])for(let s=(k-8)*125+22+R.range(0,5);s<(k-7)*125-18;s+=R.range(13,19)){const o=L+sd*5.75,x=v?o:s,z=v?s:o;if(R.chance(.78)&&clear(x,z)){const t={x,z,s:R.range(.85,1.25),street:1};c.trees.push(t);const key=Math.floor(x/10)+','+Math.floor(z/10);(c.posts.get(key)||c.posts.set(key,[]).get(key)).push(t);}}}}
    // trees: trunk, three leaf clusters that sway, and bare branches for winter
    const TK=this.treeKind=c.map.tree||'round',TG=treeGeos(TK),bark={round:0x5a4836,pine:0x4a3628,palm:0x8a7454}[TK],tn=c.trees.length,trunk=this.inst(TG.trunk,S({color:bark,roughness:1}),tn,true);
    this.crownMat=S({color:0x6a8a4a,roughness:.9,map:TG.tex,alphaTest:.42,side:THREE.DoubleSide});patch(this.crownMat,'leaf',sh=>{sh.vertexShader='uniform float uTime,uWind;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{ vec2 q=instanceMatrix[3].xz;float w=sin(uTime*1.7+q.x*.3+q.y*.2)+.4*sin(uTime*4.1+q.y+position.y*3.);transformed.x+=w*uWind*.5*(.4+.6*position.y);transformed.z+=w*uWind*.25; }');sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;').replace('#include <lights_fragment_maps>','#include <lights_fragment_maps>\nirradiance+=diffuseColor.rgb*pow(max(dot(-geometryViewDir,normalize((viewMatrix*vec4(uSunDir,0.)).xyz)),0.),3.)*uSunBack;');sh.fragmentShader='uniform vec3 uSunBack;\n'+sh.fragmentShader;sh.uniforms.uSunBack=GU.uSunCol;});
    this.evergreen=TK!=='round';if(TK==='pine')this.crownMat.color.setHex(0x3a6a44);if(TK==='palm')this.crownMat.color.setHex(0x5f8f3f);
    this.crownsA=[0,1,2].map(k=>this.inst(TG.crown,this.crownMat,tn,tn<1500||k===0));this.crowns=this.crownsA[0];
    this.branches=this.inst(twigGeo(),S({color:bark,roughness:1}),tn*3,true);this.treeCells={};
    c.trees.forEach((t,i)=>{if(TK==='palm')this.put(trunk,i,t.x,3.2*t.s,t.z,0,.8*t.s,2.15*t.s,.8*t.s);else this.put(trunk,i,t.x,1.5*t.s,t.z,0,t.s,t.s,t.s);t.i=i;this.placeTree(t,0);
      for(let k=0;k<3;k++){const a=k*2.1+i;this.put2(this.branches,i*3+k,t.x+Math.sin(a)*.5*t.s,3.5*t.s,t.z+Math.cos(a)*.5*t.s,a,.6,t.s,t.s,t.s);}
      const key=Math.floor((t.x+1000)/125)+','+Math.floor((t.z+1000)/125);(this.treeCells[key]=this.treeCells[key]||[]).push(t);
      col.setScalar(.78+((i*37)%30)/100);for(const m of this.crownsA)m.setColorAt(i,col);});
    for(const m of this.crownsA){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;}this.branches.instanceMatrix.needsUpdate=true;
    // benches, bins, dumpsters, tents
    const bench=merge([...[-.2,-.07,.06,.19].map(z=>paint(box(1.9,.045,.11,0,.46,z),1)),...[-.8,.8].flatMap(x=>[paint(box(.06,.44,.07,x,.22,-.2),.25),paint(box(.06,.44,.07,x,.22,.2),.25),paint(box(.06,.05,.5,x,.42,0),.25)])]);
    const bn=this.inst(bench,S({color:0x9a7450,roughness:.8,vertexColors:true}),c.benches.length,true);
    c.benches.forEach((b,i)=>this.put(bn,i,b.x,0,b.z,b.horiz?0:Math.PI/2));
    const bins=this.inst(merge([paint(tube(.25,.29,.86,0,-.02,0,14),1),paint(tube(.31,.31,.06,0,.40,0,14),.6),...[0,1,2,3,4,5,6].map(i=>{const g=box(.03,.8,.02,0,-.02,.285);g.rotateY(i*.9);return paint(g,.55);})]),S({color:0x35564a,roughness:.6,vertexColors:true}),c.bins.length,true);
    c.bins.forEach((b,i)=>this.put(bins,i,b.x,.45,b.z));
    const dm=this.inst(merge([paint(loft([[-.56,.98,.50,0,0,9],[.42,1.14,.60,0,0,9],[.46,1.18,.64,0,0,9],[.52,1.18,.64,0,0,9]],24),1),paint(box(2.3,.05,1.24,0,.56,0),.35),paint(box(.06,.07,1.2,0,.60,0),.2),...[-.75,-.25,.25,.75].map(x=>paint(box(.07,.9,.05,x,-.05,.585),.8)),paint(box(.3,.16,.12,-1.2,.1,.2),.7),paint(box(.3,.16,.12,1.2,.1,.2),.7),...[[-.8,-.4],[.8,-.4],[-.8,.4],[.8,.4]].map(([x,z])=>paint(tube(.09,.09,.12,x,-.62,z,8),.1))]),S({color:0x3a7056,roughness:.65,metalness:.2,vertexColors:true}),c.dumpsters.length,true);
    c.dumpsters.forEach((b,i)=>this.put(dm,i,b.x,.68,b.z,(b.id%2)*Math.PI/2));
    const tents=this.inst(tentGeo(),S({color:0xffffff,roughness:.85,vertexColors:true,side:THREE.DoubleSide}),c.tents.length,true);
    c.tents.forEach((t,i)=>{this.put(tents,i,t.x,0,t.z,t.r);col.setHex([0x4f7fa8,0xc08a3a,0x4f8a68,0xb0503f][Math.floor(t.c*4)]);tents.setColorAt(i,col);});
    for(const m of [pole,head,pool,trunk,bn,bins,dm,tents]){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}
    // campfire
    const stones=new THREE.Mesh(new THREE.CylinderGeometry(.7,.75,.04,14),S({color:0x1c1916,roughness:1}));stones.position.set(c.fire.x,.02,c.fire.z);this.scene.add(stones);
    this.flame=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.1),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,uniforms:{t:GU.uTime,n:GU.uNoise},
      vertexShader:'varying vec2 vU;void main(){vU=uv;vec4 p=modelMatrix*vec4(0.,0.,0.,1.);vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));p.xyz+=r*position.x+vec3(0.,1.,0.)*position.y;gl_Position=projectionMatrix*viewMatrix*p;}',
      fragmentShader:'uniform float t;uniform sampler2D n;varying vec2 vU;void main(){vec2 u=vU;float a=texture2D(n,vec2(u.x*.55,u.y*.42-t*.55)).r,b=texture2D(n,vec2(u.x*1.3+.4,u.y*.9-t*1.05)).g;float x=(u.x-.5)*2.+(a-.5)*.9*u.y;float w=.62*(1.-u.y)*(.45+.55*smoothstep(0.,.18,u.y))+.02;float f=smoothstep(w,w*.12,abs(x))*smoothstep(1.,.35,u.y+(b-.5)*.75)*smoothstep(0.,.06,u.y);vec3 c=mix(vec3(1.,.16,.02),vec3(1.,.62,.16),smoothstep(.12,.6,f));c=mix(c,vec3(1.,.92,.62),smoothstep(.6,1.,f));gl_FragColor=vec4(c*f*f*2.3,f);}'}));this.flame.renderOrder=4;
    {const lg=merge([0,1,2,3,4].map(i=>{const q=loft([[-.55,.055,.055],[-.5,.075,.075],[.5,.065,.065],[.55,.05,.05]],7);q.rotateZ(1.05);q.translate(.18,.26,0);q.rotateY(i*1.257);return paint(q,i%2?.5:.8);})),m=new THREE.Mesh(lg,S({color:0x4a3424,roughness:1,vertexColors:true}));m.position.set(c.fire.x,0,c.fire.z);m.castShadow=true;this.scene.add(m);const st=merge([0,1,2,3,4,5,6,7,8].map(i=>paint(ball(.15,.11,.13,Math.cos(i*.698)*.74,.07,Math.sin(i*.698)*.74,7,5),.7+.3*(i%3)/2)));const r=new THREE.Mesh(st,S({color:0x77736a,roughness:1,vertexColors:true}));r.position.copy(m.position);r.castShadow=r.receiveShadow=true;this.scene.add(r);}
    this.flame.position.set(c.fire.x,1.12,c.fire.z);this.scene.add(this.flame);
    this.fireAt=new THREE.Vector3(c.fire.x,1.1,c.fire.z);
    // fountain and bandstand
    const stone=S({color:0x8a8880,roughness:.9}),f=c.fountain;
    const basin=new THREE.Mesh(new THREE.CylinderGeometry(.9,1,.7,12),stone);basin.position.set(f.x+1.6,.35,f.z);this.scene.add(basin);
    const roofM=new THREE.Mesh(new THREE.ConeGeometry(5,1.6,8),S({color:0x5a4a40,roughness:1,flatShading:true}));roofM.position.set(f.x+12,4,f.z);this.scene.add(roofM);
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2,p=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,3.2,6),stone);p.position.set(f.x+12+Math.cos(a)*4.2,1.6,f.z+Math.sin(a)*4.2);this.scene.add(p);}
    // bridge shelters
    const conc=S({color:0x77756f,roughness:1});
    for(const k of c.canopies){const slab=new THREE.Mesh(new THREE.BoxGeometry(9,.45,7),conc);slab.position.set(k.x,3.2,k.z);slab.castShadow=true;this.scene.add(slab);
      for(const [ox,oz] of [[-4,-3],[4,-3],[-4,3],[4,3]]){const p=new THREE.Mesh(new THREE.BoxGeometry(.5,3.2,.5),conc);p.position.set(k.x+ox,1.6,k.z+oz);this.scene.add(p);}}
    // Lucía's car
    const KG=carGeos(),car=new THREE.Group(),cb=new THREE.Mesh(KG.body,S({color:0x5f7f95,roughness:.55,metalness:.2,vertexColors:true})),cc=new THREE.Mesh(KG.glass,S({color:0x2a3238,roughness:.2}));for(const [x,z] of [[-.86,1.32],[.86,1.32],[-.86,-1.32],[.86,-1.32]]){const q=new THREE.Mesh(KG.wheel,S({color:0xffffff,roughness:.7,vertexColors:true}));q.position.set(x,.335,z);car.add(q);}
    cb.castShadow=true;car.add(cb,cc);car.position.set(c.car.x,0,c.car.z);this.scene.add(car);
  }

  buildSky(){
    const sc=this.scene;sc.fog=new THREE.FogExp2(0x9aa7b3,.002);
    this.dome=makeSky();this.skyMat=this.dome.material;sc.add(this.dome);
    this.hemi=new THREE.HemisphereLight(0xbcd0e8,0x4a463e,1);sc.add(this.hemi);
    this.sun=new THREE.DirectionalLight(0xfff0dd,2.5);sc.add(this.sun,this.sun.target);
    if(this.shadows){const s=this.sun.shadow;this.sun.castShadow=true;s.mapSize.set(2048,2048);const R0=this.rich?64:52;s.camera.left=-R0;s.camera.right=R0;s.camera.top=R0;s.camera.bottom=-R0;s.camera.near=10;s.camera.far=420;s.bias=-.0004;s.normalBias=.09;s.radius=2.2;}
  }

  buildWeather(){
    const n=1400;this.rainN=n;this.rainP=new Float32Array(n*6);this.rainB=new Float32Array(n*3);
    for(let i=0;i<n;i++){this.rainB[i*3]=this.vr.range(-24,24);this.rainB[i*3+1]=this.vr.range(0,22);this.rainB[i*3+2]=this.vr.range(-24,24);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(this.rainP,3));
    this.rain=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xaab8c8,transparent:true,opacity:.45}));this.rain.frustumCulled=false;this.rain.visible=false;this.scene.add(this.rain);
    const m=1200;this.snowN=m;this.snowP=new Float32Array(m*3);for(let i=0;i<m;i++){this.snowP[i*3]=this.vr.range(-26,26);this.snowP[i*3+1]=this.vr.range(0,20);this.snowP[i*3+2]=this.vr.range(-26,26);}
    const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(this.snowP,3));
    this.flakes=new THREE.Points(sg,new THREE.PointsMaterial({map:this.glowTex,color:0xffffff,size:.13,transparent:true,opacity:.9,depthWrite:false}));this.flakes.frustumCulled=false;this.flakes.visible=false;this.scene.add(this.flakes);
  }

  buildActors(){
    const c=this.city,col=new THREE.Color(),S=m=>new THREE.MeshStandardMaterial(m),R=this.vr,wm=()=>S({color:0xffffff,roughness:.9});
    for(const id in c.npc){const f=makeFigure(NPCS[id].look);f.g.position.set(c.npc[id].x,0,c.npc[id].z);this.scene.add(f.g);this.npcs[id]={fig:f,on:true,x:c.npc[id].x,z:c.npc[id].z};}
    // the crowd: torso, two swinging legs, round head, hair, something carried, and an umbrella for rain
    const PN=this.PN=110,KG=crowdGeos(),vm=r=>{const m=S({color:0xffffff,roughness:r,vertexColors:true});m.defines.NO_WEATHER='';return m;},cm=vm(.88),lm=vm(.9),sm=vm(.65),hm=vm(.8);
    this.pedT=this.inst(KG.coat,cm,PN,true);this.pedAL=this.inst(KG.arm,cm,PN,true);this.pedAR=this.inst(KG.arm,cm,PN,true);
    this.pedLL=this.inst(KG.thigh,lm,PN,true);this.pedLR=this.inst(KG.thigh,lm,PN,true);this.pedSL=this.inst(KG.shin,lm,PN,true);this.pedSR=this.inst(KG.shin,lm,PN,true);
    this.pedH=this.inst(KG.head,sm,PN,true);this.pedHair=this.inst(KG.hair,hm,PN,false);this.pedHairL=this.inst(KG.hairL,hm,PN,false);
    this.pedAcc=this.inst(new THREE.BoxGeometry(1,1,1),vm(.7),PN,false);this.pedAcc.geometry=merge([paint(rbox(1,1,1,0,0,0,.12),1)]);this.pedUmb=this.inst(KG.umb,vm(.6),PN,true);
    this.pedM=[this.pedT,this.pedAL,this.pedAR,this.pedLL,this.pedLR,this.pedSL,this.pedSR,this.pedH,this.pedHair,this.pedHairL,this.pedAcc,this.pedUmb];this.peds=[];
    const coats=[0x3a4250,0x5a4a44,0x44524a,0x6a6258,0x2f3640,0x7a5a4a,0x505a6a,0x9a8a76,0x8a3444,0x2f5a7e,0xb8925a,0x6a7a5a,0x202428],skins=[0xe0b896,0xc49a7a,0x9a6a48,0x6b4a3a,0xd8a888],hairs=[0x1c1612,0x3a2a1c,0x6a4a2a,0x9a7a4a,0x7a2a1a],trs=[0x2a3040,0x3a3a44,0x33362e,0x4a4038,0x5a5f66];
    for(let i=0;i<PN;i++){
      const age=R.next(),kid=age<.1,old=age>.82;   // children, adults and older people each move differently
      this.peds.push({on:false,h:kid?R.range(.6,.76):R.range(.92,1.08),b:R.range(.85,1.2),cad:old?.78:kid?1.3:R.range(.9,1.15),bob:R.range(.03,.07),lean:old?.12:R.range(-.03,.06),acc:kid?0:R.int(0,3),slow:old?.7:1,long:R.chance(.45)});
      col.setHex(R.pick(coats));for(const m of [this.pedT,this.pedAL,this.pedAR])m.setColorAt(i,col);col.setHex(R.pick(trs));for(const m of [this.pedLL,this.pedLR,this.pedSL,this.pedSR])m.setColorAt(i,col);
      col.setHex(R.pick(skins));this.pedH.setColorAt(i,col);col.setHex(old?R.pick([0x9a9a9a,0xd8d8d0]):R.pick(hairs));this.pedHair.setColorAt(i,col);this.pedHairL.setColorAt(i,col);
      col.setHex(R.pick([0x6a4a2a,0x2a2a2e,0xe8e4d8,0x8a2a2a]));this.pedAcc.setColorAt(i,col);col.setHex(R.pick([0x1a1a1e,0x8a2a2a,0x2a4a7a,0x3a6a4a,0xc8a030]));this.pedUmb.setColorAt(i,col);
    }
    for(const m of this.pedM)m.instanceColor.needsUpdate=true;
    // vehicles: body, cabin, four wheels, head- and tail-lights, a roof bar for taxis and emergency vehicles, and a headlight pool
    const CN=28,CG=carGeos(),bar=rbox(.9,.13,.3,0,1.52,-.3,.04),bm=new THREE.PlaneGeometry(4.6,13);bm.rotateX(-Math.PI/2);bm.translate(0,.09,8.6);this.carGeo=CG;
    const pm=()=>S({color:0xffffff,roughness:.28,metalness:.35,vertexColors:true}),gm=()=>{const m=S({color:0x10151a,roughness:.05,metalness:.0});m.defines.NO_WEATHER='';return m;};this.carPaint=pm();this.carGlassM=gm();
    this.carBody=this.inst(CG.body,this.carPaint,CN,true);this.carCab=this.inst(CG.glass,this.carGlassM,CN,true);this.vanBody=this.inst(CG.vbody,this.carPaint,CN,true);this.vanCab=this.inst(CG.vglass,this.carGlassM,CN,false);
    this.carWheel=this.inst(CG.wheel,S({color:0xffffff,roughness:.6,metalness:.2,vertexColors:true}),CN*4,true);this.carLightMat=new THREE.MeshBasicMaterial({color:0xfff2c0});this.carLights=this.inst(CG.head,this.carLightMat,CN,false);this.vanLights=this.inst(CG.vhead,this.carLightMat,CN,false);
    this.carTailMat=new THREE.MeshBasicMaterial({color:0xb01818});this.carTail=this.inst(CG.tail,this.carTailMat,CN,false);this.vanTail=this.inst(CG.vtail,this.carTailMat,CN,false);this.carBar=this.inst(bar,new THREE.MeshBasicMaterial({color:0xffffff}),CN,false);
    this.beamMat=new THREE.MeshBasicMaterial({map:this.glowTex,color:0xfff0c8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});this.carBeam=this.inst(bm,this.beamMat,CN,false);this.carBeam.receiveShadow=false;this.carBeam.renderOrder=2;
    this.carM=[this.carBody,this.carCab,this.vanBody,this.vanCab,this.carLights,this.vanLights,this.carTail,this.vanTail,this.carBar,this.carBeam];this.cars=[];
    for(let i=0;i<CN;i++){this.cars.push({on:false});col.setHex(0x888888);this.carBody.setColorAt(i,col);this.vanBody.setColorAt(i,col);this.carBar.setColorAt(i,col);}
    this.vanBody.instanceColor.needsUpdate=this.carBody.instanceColor.needsUpdate=this.carBar.instanceColor.needsUpdate=true;
  }
  /** Give a car a type and paint when it (re)appears. */
  carType(o,i){
    const R=this.vr,r=R.next(),col=this.tmp;
    const T=r<.58?['sedan',1,1,1,1,0]:r<.72?['van',1,1,1,0,0]:r<.83?['taxi',1,1,1,1,0xffc83a]:r<.91?['truck',1.12,1.24,1.28,0,0]:r<.96?['police',1,1,1,1,0x3050ff]:['ambulance',1.02,1.08,1.1,0,0xff3030];
    o.type=T[0];o.sx=T[1];o.sy=T[2];o.sz=T[3];o.cab=T[4];o.bar=T[5];
    col.setHex(o.type==='taxi'?0xe8b820:o.type==='police'||o.type==='ambulance'?0xf0f0f0:o.type==='truck'?R.pick([0xe8e4d8,0x3a5a8a,0x8a3a2a]):R.pick([0x7a2f2a,0x2f3f5a,0xb8b8b4,0x2a2c30,0x6a7a6a,0x8a8f96,0x4a2a3a,0x2a5a4a]));
    this.carBody.setColorAt(i,col);this.vanBody.setColorAt(i,col);this.carBody.instanceColor.needsUpdate=this.vanBody.instanceColor.needsUpdate=true;
    if(o.bar){col.setHex(o.bar);this.carBar.setColorAt(i,col);this.carBar.instanceColor.needsUpdate=true;}
  }
  buildBuses(){
    const c=this.city,S=m=>new THREE.MeshStandardMaterial(m),n=c.stops.length;this.busObjs=[];
    const roof=this.inst(new THREE.BoxGeometry(3,.12,1.5),S({color:0x2f3f5a,roughness:.6}),n,true);
    const back=this.inst(new THREE.BoxGeometry(3,2.2,.06),S({color:0x9fb4c4,roughness:.15,metalness:.1,transparent:true,opacity:.45}),n,false);
    const seat=this.inst(new THREE.BoxGeometry(2.4,.12,.45),S({color:0x55595f,roughness:.7}),n,true);
    const pole=this.inst(new THREE.CylinderGeometry(.05,.05,2.9,6),S({color:0x33363a}),n,false);
    const signTx=canvasTex(64,64,(g,w,h)=>{g.fillStyle='#2d5fa0';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='bold 40px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('B',w/2,h/2+2);});
    const sign=this.inst(new THREE.BoxGeometry(.55,.55,.06),S({map:signTx,emissive:0xffffff,emissiveMap:signTx,emissiveIntensity:.35}),n,false);
    c.stops.forEach((st,i)=>{const r=st.ry,f=(dx,dz)=>[st.x+dx*Math.cos(r)+dz*Math.sin(r),st.z-dx*Math.sin(r)+dz*Math.cos(r)];
      let p=f(0,0);this.put(roof,i,p[0],2.4,p[1],r);p=f(0,-.7);this.put(back,i,p[0],1.3,p[1],r);p=f(0,-.45);this.put(seat,i,p[0],.5,p[1],r);
      p=f(1.8,.5);this.put(pole,i,p[0],1.45,p[1],r);this.put(sign,i,p[0],2.6,p[1],r);});
    for(const m of [roof,back,seat,pole,sign]){m.instanceMatrix.needsUpdate=true;this.busObjs.push(m);}
    // buses: every line's fleet; positions come from the timetable (buses.js); body colour = line colour
    const NB=this.NB=140,bg=this.carGeo.bus,wg=this.carGeo.bglass;
    this.busBody=this.inst(bg,S({color:0xffffff,roughness:.35,metalness:.2,vertexColors:true}),NB,true);this.busWinMat=S({color:0x141a1f,emissive:0xffcf8a,emissiveIntensity:0,roughness:.06});
    this.busWin=this.inst(wg,this.busWinMat,NB,false);
    const dg=new THREE.BoxGeometry(.07,2.05,1.15);dg.translate(1.27,1.22,3.2);this.busDoor=this.inst(dg,S({color:0x14181c,roughness:.3}),NB,false);
    const hw=merge([-1,1].map(s=>{const g=this.carGeo.wheel.clone();g.scale(1.2,1.52,1.52);g.translate(s*1.14,0,0);return g;}));this.busWheel=this.inst(hw,S({color:0xffffff,roughness:.7,vertexColors:true}),NB*2,false);
    this.busObjs.push(this.busBody,this.busWin,this.busDoor,this.busWheel);
    // a readable destination sign for every line and direction
    const sg=new THREE.BoxGeometry(2.2,.44,.06);sg.translate(0,2.98,5.53);this.busSigns=c.lines.map(L=>[0,1].map(dir=>{
      const dest=c.stops[dir===0?L.stops[L.stops.length-1]:L.stops[0]].name.replace(/^(St\.|The|Central|Public|Old Town|Union) /,''),tx=canvasTex(256,52,(g,w,h)=>{g.fillStyle='#0c0c0e';g.fillRect(0,0,w,h);g.fillStyle='#ffb040';g.font='bold 30px system-ui,sans-serif';g.textBaseline='middle';g.textAlign='left';g.fillText(String(L.id),8,h/2+1);g.font='bold 22px system-ui,sans-serif';g.fillText(dest,40,h/2+1,w-46);});
      tx.wrapS=tx.wrapT=THREE.ClampToEdgeWrapping;const m=this.inst(sg,new THREE.MeshBasicMaterial({map:tx,color:new THREE.Color(2.2,2.2,2.2)}),40,false);this.busObjs.push(m);return m;}));
    for(let i=0;i<NB;i++)for(const m of [this.busBody,this.busWin,this.busDoor])this.put(m,i,0,-50,0,0,0,0,0);
    for(let i=0;i<NB*2;i++)this.put(this.busWheel,i,0,-50,0,0,0,0,0);
    for(const pr of this.busSigns)for(const m of pr)for(let k=0;k<40;k++)this.put(m,k,0,-50,0,0,0,0,0);
    c.lines.forEach((L,li)=>{const lc=new THREE.Color(L.col);for(let k=0;k<40&&li*40+k<NB;k++)this.busBody.setColorAt(li*40+k,lc);});
    this.busBody.instanceColor.needsUpdate=true;this.busesOn=true;
  }
  setBuses(on){this.busesOn=!!on;for(const m of this.busObjs)m.visible=this.busesOn;}
  /** Place every bus in service from the timetable. ride = the bus you are on, always shown. Slot = line*40 + k. Doors slide open at stops. */
  updateBuses(net,t,ride){
    if(!this.busesOn||!net)return;
    net.lines.forEach((L,li)=>{for(let k=0;k<40;k++){const i=li*40+k;if(i>=this.NB)return;
      const mine=ride&&ride.li===li&&ride.k===k,S0=this.busSigns[li][0],S1=this.busSigns[li][1];
      if(k>=L.N||(!mine&&!net.running(li,k,t))){for(const m of [this.busBody,this.busWin,this.busDoor,S0,S1])this.put(m,m===S0||m===S1?k:i,0,-50,0,0,0,0,0);this.put(this.busWheel,i*2,0,-50,0,0,0,0,0);this.put(this.busWheel,i*2+1,0,-50,0,0,0,0,0);continue;}
      const P=net.pos(li,k,t),open=P.at!==null?1.15:0;
      this.put(this.busBody,i,P.x,0,P.z,P.ry);this.put(this.busWin,i,P.x,0,P.z,P.ry);this.put(this.busDoor,i,P.x-P.fx*open,0,P.z-P.fz*open,P.ry);
      this.put(this.busWheel,i*2,P.x+P.fx*3.4,.5,P.z+P.fz*3.4,P.ry);this.put(this.busWheel,i*2+1,P.x-P.fx*3.2,.5,P.z-P.fz*3.2,P.ry);
      const on=P.dir===0?S0:S1,off=P.dir===0?S1:S0;this.put(on,k,P.x,0,P.z,P.ry);this.put(off,k,0,-50,0,0,0,0,0);}});
    for(const m of this.busObjs)if(m.instanceMatrix)m.instanceMatrix.needsUpdate=true;
  }

  spawn(o,f,lat){
    const R=this.vr;o.v=R.chance(.5);const li=clampi(Math.round(((o.v?f.x:f.z)+1000)/125)+R.int(-1,1),0,16);
    o.line=(li-8)*125;o.dir=R.chance(.5)?1:-1;o.side=lat?(o.v?-o.dir:o.dir)*lat:(R.chance(.5)?1:-1)*6.5;
    o.s=(o.v?f.z:f.x)+(R.chance(.5)?1:-1)*(lat||this.t>2.5?R.range(55,160):R.range(6,150));o.bridge=this.city.bridges.includes(o.line);o.ph=R.range(0,6);o.on=true;
    o.li=li;if(!this.city.segOn(o.v,li,o.s)){o.on=false;o.s=9999;}   // nothing to walk or drive on here: try again next frame
  }
  /** Traffic lights: is the light green for traffic running north–south (v) or east–west? 24-second cycle. */
  green(v){const c=this.t%24;return v?c<10:(c>=12&&c<22);}
  amber(v){const c=this.t%24;return v?(c>=10&&c<12):c>=22;}
  moveActors(dt,f,hr,w){
    const rain=w==='heavyrain'?.3:w==='rain'?.55:1,wet=w==='rain'||w==='heavyrain',tr=traffic(hr),wantP=Math.round(this.peds.length*clamp(tr*rain,0,1)),wantC=Math.round(this.cars.length*clamp(tr,.08,1));
    const step=(o,sp,lat,i)=>{
      const px=o.v?o.line+o.side:o.s,pz=o.v?o.s:o.line+o.side;
      if(!o.on||Math.abs(o.s)>992||Math.hypot(px-f.x,pz-f.z)>185){this.spawn(o,f,lat);o.sp=sp();if(lat)this.carType(o,i);}
      if(lat){const nx=o.dir>0?Math.ceil((o.s+.01)/125)*125:Math.floor((o.s-.01)/125)*125,d=Math.abs(nx-o.s);o.stop=d>8.5&&d<13&&!this.green(o.v);if(o.stop)return;}   // cars wait at red lights
      o.s+=o.dir*o.sp*dt;o.ph+=dt*o.sp*2.2*(o.cad||1);
      if(Math.abs(o.s)<=992&&!this.city.segOn(o.v,o.li,o.s)){if(lat)o.on=false;else{o.dir=-o.dir;o.s+=o.dir*o.sp*dt*2;}}
    };
    for(let i=0;i<this.peds.length;i++){const o=this.peds[i];
      if(i>=wantP){o.on=false;for(const m of this.pedM)this.put(m,i,0,-50,0,0,0,0,0);continue;}
      step(o,()=>this.vr.range(2.6,4.4)*o.slow,0,i);
      const x=o.v?o.line+o.side:o.s,z=o.v?o.s:o.line+o.side,ry=o.v?(o.dir>0?0:Math.PI):(o.dir>0?Math.PI/2:-Math.PI/2),y=Math.abs(Math.sin(o.ph))*o.bob,h=o.h,b=o.b*h,sw=Math.sin(o.ph)*.55,cx=Math.cos(ry),sx=Math.sin(ry);
      const fz=cx,fx=sx,rx=cx,rz=-sx,P2=(m,ox,oy,oz,r,s)=>this.put2(m,i,x+(rx*ox+fx*oz)*h,y+oy*h,z+(rz*ox+fz*oz)*h,ry,r,s||h,s||h,s||h);   // place a part: right, up, forward
      P2(this.pedT,0,0,0,o.lean);this.put2(this.pedT,i,x,y,z,ry,o.lean,b,h,b);P2(this.pedH,0,0,o.lean*1.4,0);P2(o.long?this.pedHairL:this.pedHair,0,0,o.lean*1.4,0);this.put(o.long?this.pedHair:this.pedHairL,i,0,-50,0,0,0,0,0);
      const co=Math.cos(o.ph),kl=.95*Math.max(0,co)+.06,kr=.95*Math.max(0,-co)+.06,um=wet&&i%4!==0&&o.acc!==0||w==='snow'&&i%3===0;
      P2(this.pedLL,-.092,.88,0,sw);P2(this.pedLR,.092,.88,0,-sw);
      P2(this.pedSL,-.092,.88-.43*Math.cos(sw),-.43*Math.sin(sw),sw+kl);P2(this.pedSR,.092,.88-.43*Math.cos(sw),.43*Math.sin(sw),-sw+kr);
      P2(this.pedAL,-.205*o.b,1.385,o.lean*.5,-sw*.62);P2(this.pedAR,.205*o.b,1.385,o.lean*.5,um?-1.9:o.acc===2?-2.3:o.acc===3?-.9:sw*.62);
      if(o.acc===1)this.put2(this.pedAcc,i,x+cx*.27*h,y+.92*h,z-sx*.27*h,ry,sw*.2,.12,.30,.34);            // shoulder bag
      else if(o.acc===2)this.put2(this.pedAcc,i,x+cx*.2*h+sx*.10,y+1.66*h,z-sx*.2*h+cx*.10,ry,0,.02,.13,.07);   // phone to the ear
      else if(o.acc===3)this.put2(this.pedAcc,i,x+cx*.23*h+sx*.52,y+1.10*h,z-sx*.23*h+cx*.52,ry,0,.07,.12,.07);  // coffee
      else this.put(this.pedAcc,i,0,-50,0,0,0,0,0);
      if(um)this.put2(this.pedUmb,i,x+cx*.16*h+sx*.22,y,z-sx*.16*h+cx*.22,ry,.06,h,h,h);else this.put(this.pedUmb,i,0,-50,0,0,0,0,0);}
    const flash=Math.floor(this.t*5)%2,col=this.tmp;
    for(let i=0;i<this.cars.length;i++){const o=this.cars[i];
      if(i>=wantC){o.on=false;for(const m of this.carM)this.put(m,i,0,-50,0,0,0,0,0);for(let k=0;k<4;k++)this.put(this.carWheel,i*4+k,0,-50,0,0,0,0,0);continue;}
      step(o,()=>this.vr.range(9,14),2.2,i);
      const x=o.v?o.line+o.side:o.s,z=o.v?o.s:o.line+o.side,ry=o.v?(o.dir>0?0:Math.PI):(o.dir>0?Math.PI/2:-Math.PI/2),fx=Math.sin(ry),fz=Math.cos(ry);
      {const van=!o.cab;for(const m of [this.carBody,this.carCab,this.carLights,this.carTail])van?this.put(m,i,0,-50,0,0,0,0,0):this.put(m,i,x,0,z,ry);for(const m of [this.vanBody,this.vanCab,this.vanLights,this.vanTail])van?this.put(m,i,x,0,z,ry,o.sx,o.sy,o.sz):this.put(m,i,0,-50,0,0,0,0,0);}this.put(this.carBeam,i,x,0,z,ry);
      if(o.bar){this.put(this.carBar,i,x,o.cab?0:.62*o.sy,z,ry);if(o.type!=='taxi'){col.setHex(flash?0xff2020:0x2040ff);this.carBar.setColorAt(i,col);this.carBar.instanceColor.needsUpdate=true;}}else this.put(this.carBar,i,0,-50,0,0,0,0,0);
      for(let k=0;k<4;k++){const vn=!o.cab,q=vn?1.2:1,a=(k<2?1:-1)*(vn?1.45:1.32)*o.sz,s=(k%2?1:-1)*(vn?.90:.84)*o.sx;this.put2(this.carWheel,i*4+k,x+fx*a+fz*s,.335*q,z+fz*a-fx*s,ry,o.ph*1.4,1,q,q);}
      o.x=x;o.z=z;o.fx=fx;o.fz=fz;}
    for(const m of this.pedM)m.instanceMatrix.needsUpdate=true;for(const m of this.carM)m.instanceMatrix.needsUpdate=true;this.carWheel.instanceMatrix.needsUpdate=true;
  }
  /** env: {hour,weather,season,temp,isOpen?(id)}; cam: camera; focus: Vector3 the world centres on. */
  update(dt,env,cam,focus){
    this.t+=dt;const hr=env.hour,w=env.weather,c=this.cur,MU=THREE.MathUtils;
    const el=Math.sin((hr-6)/12*Math.PI),dayF=MU.smoothstep(el,-.12,.22),nightF=1-dayF;this.dayF=dayF;this.nightF=nightF;this.el=el;
    const T={cloud:{clear:.05,overcast:.65,rain:.8,heavyrain:.92,wind:.3,fog:.7,snow:.75}[w],fog:{clear:.0012,overcast:.0018,rain:.0032,heavyrain:.0055,wind:.0012,fog:.013,snow:.0045}[w]+nightF*.0006,rain:w==='rain'?.55:w==='heavyrain'?1:0,snowf:w==='snow'?1:0,wet:w==='rain'||w==='heavyrain'?1:0};
    const k=Math.min(1,dt*.5);for(const key in T)c[key]+=(T[key]-c[key])*(key==='wet'?Math.min(1,dt*.1):k);
    const top=this.cTop.setHex(0x0a1226).lerp(this.tmp.setHex(0x3f7cc4),dayF),hor=this.cHor.setHex(0x1a2438).lerp(this.tmp.setHex(0xc2d6e4),dayF);
    const dusk=(1-MU.smoothstep(Math.abs(el),0,.34))*(el>-.24?1:0),dawn=hr<12;this.dusk=dusk*(1-c.cloud);
    hor.lerp(this.tmp.setHex(dawn?0xf2a58c:0xf08a4a),dusk*.85*(1-c.cloud*.9));top.lerp(this.tmp.setHex(dawn?0x6a7cb8:0x5a5a9a),dusk*.55*(1-c.cloud));
    this.tmp.setHex(0x9aa3ac).multiplyScalar(.05+.95*dayF);top.lerp(this.tmp,c.cloud*.88);hor.lerp(this.tmp.multiplyScalar(1.12),c.cloud*.75);
    if(env.season===1)hor.lerp(this.tmp.setHex(0xb8cce4).multiplyScalar(.12+.88*dayF),.3);
    const SK=this.city.map.sky,B=this.city.map.barrier;if(SK){const kk=SK.mix*(1-c.cloud*.6)*(1-dusk*.6);top.lerp(this.tmp.setHex(SK.top).multiplyScalar(.06+.94*dayF),kk);hor.lerp(this.tmp.setHex(SK.hor).multiplyScalar(.06+.94*dayF),kk);}
    top.multiplyScalar(1+.35*dayF);hor.multiplyScalar(1+.25*dayF);
    GU.uSkyTop.value.copy(top);GU.uSkyHor.value.copy(hor);this.scene.fog.color.copy(hor).multiplyScalar(.92);
    this.scene.fog.density=c.fog*(SK&&SK.fog||1)*(1+(B.water&&this.city.band!==null?.9*clamp(1-Math.abs(focus.z-(this.city.river.z0+this.city.river.z1)/2)/260,0,1):0));
    if(this.terrain)this.terrain.update(dt,env,focus,cam);
    const ang=(hr-6)/12*Math.PI,dir=this.dir.set(Math.cos(ang),Math.sin(ang),.35).normalize();
    const sunUp=el>-.06,moonK=clamp(-el*2.2,0,1)*(1-c.cloud*.8);GU.uSunDir.value.copy(dir);this.mdir=(this.mdir||new THREE.Vector3()).set(-dir.x,-dir.y,.42).normalize();GU.uMoonDir.value.copy(this.mdir);
    const sunC=GU.uSunCol.value.setHex(0xff9448).lerp(this.tmp.setHex(0xfff1dc),clamp(el*1.9,0,1)).multiplyScalar(MU.smoothstep(el,-.10,.10));
    if(sunUp){this.sun.color.setHex(0xff8a3c).lerp(this.tmp.setHex(0xfff0da),clamp(el*2.1,0,1));this.sun.intensity=8.4*MU.smoothstep(el,-.03,.22)*(1-c.cloud*.86);this.sun.position.copy(focus).addScaledVector(dir,170);}
    else{this.sun.color.setHex(0x9db8ee);this.sun.intensity=1.5*moonK;this.sun.position.copy(focus).addScaledVector(this.mdir,170);}
    if(this.sun.intensity<.02)this.sun.position.set(focus.x+20,170,focus.z+20);
    // keep the shadow grid still while you walk, so edges do not crawl
    {const q=(this.rich?128:104)/2048*4,ox=Math.round(focus.x/q)*q-focus.x,oz=Math.round(focus.z/q)*q-focus.z;this.sun.position.x+=ox;this.sun.position.z+=oz;this.sun.target.position.set(focus.x+ox,0,focus.z+oz);}
    if(this.shadows)this.sun.castShadow=this.sun.intensity>.05;
    this.hemi.intensity=6.5*nightF+dayF*(4.0+.9*c.cloud);this.hemi.color.copy(top).lerp(hor,.45).lerp(this.tmp.setHex(0xffffff),.25*dayF).lerp(this.tmp.setHex(0x3a4a72),nightF*.6);this.hemi.groundColor.setHex(0x6a6256).multiplyScalar(.12+.88*dayF);
    GU.uFogSun.value.copy(sunC).multiplyScalar(.30*(1-c.cloud)*clamp(1.3-el,0.25,1));GU.uNight.value=nightF;GU.uCloud.value=c.cloud;GU.uTime.value=this.t;GU.uWet.value=c.wet;GU.uOut.value=1;GU.uMe.value.copy(focus);
    this.skyMat.uniforms.phase.value=(((env.day||3)%8)/8)*2-1+.06;
    // street lamps come on at dusk; windows fill through the evening and empty through the night
    const lampK=MU.smoothstep(-el,-.12,.05);this.lampK=lampK;GU.uLampOn.value=lampK*12;
    const h2=(hr+12)%24,eve=clamp((h2-4.6)/1.4,0,1),late=clamp((11.6-h2)/2.2,0,1),mor=clamp((h2-16.6)/1.2,0,1)*clamp((20-h2)/1.2,0,1);
    GU.uWin.value=Math.max(.10*nightF,Math.max(eve*(.12+.88*late)*.72,mor*.5)*(nightF>.05||c.cloud>.6?1:.25)+c.cloud*.12*dayF);GU.uShop.value=hr>=7&&hr<23?1:.18;
    this.clockMat.emissiveIntensity=nightF*1.6;
    this.headMat.emissiveIntensity=lampK*7;for(const m of this.svcSigns)m.emissiveIntensity=.03+lampK*.55;
    this.lampT-=dt;if(this.lampT<=0){this.lampT=.4;
      if(env.isOpen)for(const id in this.svcLamps)this.svcLamps[id].color.setHex(env.isOpen(id)?0x66cc88:0xaa4a3a);}
    this.snow=clamp(this.snow+(c.snowf>.5?dt*.02:-dt*(env.temp>2?.012:.002)),0,1);GU.uSnow.value=Math.max(this.snow,this.city.map.snow?this.city.map.snow[env.season]:0);
    this.treeUpdate(env,focus);
    const lit=hr>=17||hr<2;this.flame.visible=lit;const fk=(this.fireAt.x-focus.x)**2+(this.fireAt.z-focus.z)**2<9000;GU.uFire.value.set(this.fireAt.x,this.fireAt.y,this.fireAt.z,lit&&fk?(9+34*nightF)*(.8+.2*Math.sin(this.t*11)+.1*Math.sin(this.t*23)):0);
    this.waterTex.offset.x+=dt*.012;this.waterTex.offset.y+=dt*.02;this.carLightMat.color.setRGB(.7+lampK*6,.68+lampK*5.4,.6+lampK*4.2);this.carTailMat.color.setRGB(.35+lampK*2.4,.02,.015);this.beamMat.opacity=lampK*.42;
    // rain and snow follow the camera
    this.rain.visible=c.rain>.03;
    if(this.rain.visible){const P=this.rainP,B=this.rainB,n=Math.floor(this.rainN*c.rain);for(let i=0;i<n;i++){B[i*3+1]-=30*dt;if(B[i*3+1]<0)B[i*3+1]+=22;const x=B[i*3],y=B[i*3+1],z=B[i*3+2];P[i*6]=x;P[i*6+1]=y;P[i*6+2]=z;P[i*6+3]=x+(w==='heavyrain'?1.1:w==='wind'?.8:.22);P[i*6+4]=y+.9;P[i*6+5]=z;}
      this.rain.geometry.setDrawRange(0,n*2);this.rain.geometry.attributes.position.needsUpdate=true;this.rain.position.set(cam.position.x,Math.max(0,cam.position.y-8),cam.position.z);}
    this.flakes.visible=c.snowf>.03;
    if(this.flakes.visible){const P=this.snowP,n=Math.floor(this.snowN*c.snowf);for(let i=0;i<n;i++){P[i*3+1]-=1.8*dt;P[i*3]+=Math.sin(this.t+i)*.4*dt;if(P[i*3+1]<0)P[i*3+1]+=20;}
      this.flakes.geometry.setDrawRange(0,n);this.flakes.geometry.attributes.position.needsUpdate=true;this.flakes.position.set(cam.position.x,Math.max(0,cam.position.y-6),cam.position.z);}
    for(const id in this.npcs){const N=this.npcs[id],H=NPCS[id].hours;N.on=H[0]<H[1]?hr>=H[0]&&hr<H[1]:hr>=H[0]||hr<H[1];N.fig.g.visible=N.on;
      if(N.on){const dx=focus.x-N.x,dz=focus.z-N.z;if(dx*dx+dz*dz<64)N.fig.g.rotation.y=Math.atan2(dx,dz);N.fig.aL.rotation.x=Math.sin(this.t*.8+N.x)*.06;N.fig.aR.rotation.x=-N.fig.aL.rotation.x;N.fig.aL.rotation.z=-.07;N.fig.aR.rotation.z=.07;N.fig.eL.rotation.x=N.fig.eR.rotation.x=-.18;N.fig.torso.rotation.x=.012*Math.sin(this.t*1.6+N.x);}}
    this.moveActors(dt,focus,hr,w);
    this.busWinMat.emissiveIntensity=lampK*.75+.03;this.updateBuses(env.net,env.t,env.ride);
    if(this.detail)this.detail.update(dt,env,cam,focus);this.life.update(dt,env,cam,focus);this.cull.update(cam,focus,dt);
  }

  dispose(){this.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;if(m)for(const x of Array.isArray(m)?m:[m]){for(const e of x.userData.extra||[])e.dispose();for(const k of ['map','emissiveMap','bumpMap'])if(x[k])x[k].dispose();x.dispose();}});}
}
