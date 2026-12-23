// Turns a stage from track.js into scenery.
import * as THREE from 'three';
import {clamp,lerp,smooth,rng,noise,fbm} from './track.js';
import {signTexture} from './tex.js';

export const U={time:{value:0},wind:{value:1},wet:{value:0},sunDir:{value:new THREE.Vector3(.3,.8,.2)},sunCol:{value:new THREE.Color(1,1,1)},trans:{value:.25},snow:{value:0}};
const C3=(a,d=[1,1,1])=>({value:new THREE.Vector3(...(a||d))});
const up=new THREE.Vector3(0,1,0),V=(x,y,z)=>new THREE.Vector3(x,y,z);

export class Geo{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}
  v(p,n,u,v,c=1){this.p.push(p.x,p.y,p.z);this.n.push(n.x,n.y,n.z);this.u.push(u,v);if(typeof c==='number')this.c.push(c,c,c);else this.c.push(c.r,c.g,c.b);return this.p.length/3-1}
  q(a,b,c,d){this.i.push(a,b,c,a,c,d)}
  add(g,m,col=1){g=g.index?g:g.clone();const nm=new THREE.Matrix3().getNormalMatrix(m),P=g.attributes.position,N=g.attributes.normal,T=g.attributes.uv,b=this.p.length/3,p=V(),n=V();
    for(let i=0;i<P.count;i++){p.fromBufferAttribute(P,i).applyMatrix4(m);n.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();this.v(p,n,T?T.getX(i):0,T?T.getY(i):0,col)}
    if(g.index)for(let i=0;i<g.index.count;i++)this.i.push(b+g.index.getX(i));else for(let i=0;i<P.count;i++)this.i.push(b+i);return this}
  box(w,h,d,x,y,z,col=1,rx=0,ry=0,rz=0){const m=new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(1,1,1));return this.add(new THREE.BoxGeometry(w,h,d),m,col)}
  mesh(mat){return new THREE.Mesh(this.geo(),mat)}
  geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setIndex(this.i);return g}}

function foliageMat(tex,{sway=.05,at=.42,a2c=true}={}){
  const m=new THREE.MeshLambertMaterial({map:tex,alphaTest:at,side:THREE.DoubleSide,vertexColors:true,alphaToCoverage:a2c});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTime:U.time,uWind:U.wind,uSun:U.sunDir,uSunC:U.sunCol,uTr:U.trans,uSn:U.snow});
    s.vertexShader='uniform float uTime,uWind;varying vec3 vWn;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      #ifdef USE_INSTANCING
      vec3 ip=instanceMatrix[3].xyz;float hh=max(0.,position.y);
      transformed.x+=(sin(uTime*1.7+ip.x*.31+ip.z*.17)+.5*sin(uTime*4.3+position.x*2.1+ip.z))*${sway.toFixed(3)}*uWind*hh;
      transformed.z+=sin(uTime*2.1+ip.z*.27+position.z*1.7)*${(sway*.7).toFixed(3)}*uWind*hh;
      vWn=normalize(mat3(instanceMatrix)*normal);
      #else
      vWn=normal;
      #endif`);
    s.fragmentShader='uniform vec3 uSun,uSunC;uniform float uTr,uSn;varying vec3 vWn;\n'+s.fragmentShader
     .replace('#include <color_fragment>',`#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.79,.87)*(.55+.5*vColor.g),uSn*smoothstep(.30,.80,normalize(vWn).y+(vMapUv.x*7.3-floor(vMapUv.x*7.3)-.5)*.35));`)
     .replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
     .replace('#include <opaque_fragment>',`outgoingLight+=diffuseColor.rgb*uSunC*uTr*(.35+.65*max(0.,-dot(normalize(vWn),uSun)));
      #include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>'fol'+sway;
  m.userData.depth=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tex,alphaTest:at,side:THREE.DoubleSide});
  return m}

function terrainMat(M,def){const moor=def.moor,g=def.region;
  const m=new THREE.MeshStandardMaterial({roughness:1,metalness:0,vertexColors:true,envMapIntensity:.25});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tG:{value:M.grass.map},tH:{value:M.heath.map},tR:{value:M.rock.map},tN:{value:M.noise.map},uMoor:{value:moor},uWet:U.wet,cG:C3(g.grass),cH:C3(g.heath||g.grass),cR:C3(g.rock),uSnow:{value:g.snow||0},uSnowY:{value:def.snowY||g.snowY||1e5},uSea:{value:g.sea||0},uT:U.time});
    s.vertexShader='varying vec3 vW,vWN;attribute float near;varying float vNear;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;vWN=normal;vNear=near;');
    s.fragmentShader='uniform sampler2D tG,tH,tR,tN;uniform float uMoor,uWet,uSnow,uSnowY,uSea,uT;uniform vec3 cG,cH,cR;varying vec3 vW,vWN;varying float vNear;float tHt;\n'+s.fragmentShader.replace('#include <map_fragment>',`
     vec2 p=vW.xz;float sl=1.-normalize(vWN).y;
     vec3 ma=texture2D(tN,p/900.).rgb,mb=texture2D(tN,p/173.+.31).rgb,mc=texture2D(tN,p/31.+.7).rgb;
     vec3 an=abs(normalize(vWN));an=pow(an,vec3(5.));an.y*=1.6;an/=an.x+an.y+an.z;
     #define TRI(t,s) (texture2D(t,vW.zy/s)*an.x+texture2D(t,p/s)*an.y+texture2D(t,vW.xy/s)*an.z)
     vec4 g=TRI(tG,2.7),g2=TRI(tG,19.);vec4 h=TRI(tH,7.5),h2=TRI(tH,41.);
     vec3 grass=g.rgb*cG*(.35+3.6*g2.g);grass=mix(grass,grass*vec3(1.28,1.08,.72),smoothstep(.42,.62,mb.g));
     vec3 heath=h.rgb*cH*(.42+5.2*h2.g);heath=mix(heath,heath*vec3(1.22,.92,.86),smoothstep(.45,.65,ma.b)*(.35+.65*uMoor));
     float br=smoothstep(.40,.60,mb.r*.62+ma.g*.38+sl*.75+uMoor*.10-.03+(mc.r-.5)*.35);
     br*=1.-.92*smoothstep(3.,.3,vNear);
     vec3 col=mix(grass,heath,br);tHt=mix(g.a,h.a*1.6,br);
          vec4 r=texture2D(tR,vW.zy/3.6)*an.x+texture2D(tR,p/3.6)*an.y+texture2D(tR,vW.xy/3.6)*an.z;
     float rk=smoothstep(.34,.50,sl+(mc.g-.5)*.55+(r.a-.5)*.25);rk*=smoothstep(.5,1.6,vNear);
     col=mix(col,r.rgb*cR,rk);
     if(uSea>0.){float wl=vW.y+(mc.g-.5)*1.6;vec3 sh=mix(vec3(.30,.27,.22),vec3(.10,.10,.095),smoothstep(1.6,.3,wl))*(.6+.8*g.a);col=mix(col,sh,smoothstep(3.4,2.0,wl)*(1.-rk*.75));float sw=.55+.40*sin(uT*.55+vW.x*.045+vW.z*.032)+(mb.r-.5)*.9;col=mix(col,vec3(.82,.86,.87),smoothstep(.55,.05,abs(vW.y-sw))*smoothstep(.36,.58,mc.r+.12));}
     float snw=max(uSnow*smoothstep(.62,.34,sl+(mc.g-.5)*.30),smoothstep(-14.,26.,vW.y-uSnowY+(mb.g-.5)*150.+(mc.r-.5)*40.)*smoothstep(.60,.34,sl+(mc.g-.5)*.34));
     col=mix(col,vec3(.76,.81,.89)*(.90+.14*mb.r+.05*g.a),snw);tHt=mix(tHt,r.a*2.2,rk);
     tHt=mix(tHt,mc.b*.5,snw);float dirt=smoothstep(.34,.02,vNear+(mc.b-.5)*.35)*(1.-snw);col=mix(col,vec3(.085,.068,.046)*(.6+.9*g.a),dirt*.8);
     col*=.82+.36*mc.r;col*=mix(1.,.62,uWet);
     diffuseColor.rgb*=col;`)
     .replace('#include <normal_fragment_maps>',`{vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);float fd=length(vViewPosition);float k=.05*smoothstep(55.,3.,fd);
       vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(dFdx(tHt)*r1+dFdy(tHt)*r2);normal=normalize(abs(det)*normal-k*gr);}`)};
  return m}

function roadMat(M,def){if(def.surface)return looseMat(M,def);
  const m=new THREE.MeshStandardMaterial({map:M.asphalt.map,normalMap:M.asphalt.nrm,normalScale:new THREE.Vector2(.9,.9),roughness:.9,metalness:0,envMapIntensity:.6,vertexColors:true});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tN:{value:M.noise.map},tG:{value:M.grass.map},uWet:U.wet});
    s.vertexShader='attribute vec3 rd;varying vec3 vR;varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvR=rd;vW=position;');
    s.fragmentShader='uniform sampler2D tN,tG;uniform float uWet;varying vec3 vR,vW;float pud;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
     vec3 n1=texture2D(tN,vR.xy/vec2(5.3,9.1)).rgb,n2=texture2D(tN,vR.xy/vec2(1.3,1.7)).rgb,n3=texture2D(tN,vec2(vR.x/9.,vR.y/61.)).rgb;
     float ad=abs(vR.x);
     float trk=exp(-pow((ad-.80)/.34,2.));
     diffuseColor.rgb*=.86+.30*n3.r;diffuseColor.rgb*=1.+.16*trk;
     float ctr=exp(-pow(vR.x/.30,2.))*smoothstep(.44,.66,n1.g*.7+n2.r*.3);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.082,.095,.040),ctr*.55);
     // skid marks and tar seams
     float seam=smoothstep(.022,.0,abs(vR.x-.12-(n3.g-.5)*.5))*step(.5,n3.b);diffuseColor.rgb*=1.-.5*seam;
     float ej=vR.z+(n2.g-.5)*.34+(n1.r-.5)*.5;float dirt=smoothstep(.36,.02,ej);
     vec4 gg=texture2D(tG,vW.xz/2.7);
     diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.115,.092,.062)*(.5+.9*n2.b),gg.rgb*.9,smoothstep(.12,-.06,ej)),dirt);
     pud=uWet*smoothstep(.53,.68,n3.g*.45+n1.b*.55+trk*.06)*.92*(1.-dirt);
     diffuseColor.rgb*=mix(1.,.50,uWet);diffuseColor.rgb*=1.-.35*pud;`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.90,.46,uWet);roughnessFactor=mix(roughnessFactor,.045,pud);')
     .replace('#include <normal_fragment_maps>','vec3 nb=normal;\n#include <normal_fragment_maps>\nnormal=normalize(mix(normal,nb,max(pud,smoothstep(20.,90.,length(vViewPosition))*.7)));')};
  return m}

// gravel and packed snow: two worn ruts, a loose crown between them, soft edges
function looseMat(M,def){
  const g=def.region,sn=def.surface===2?1:0,m=new THREE.MeshStandardMaterial({map:M.gravel.map,normalMap:M.gravel.nrm,normalScale:new THREE.Vector2(sn?.25:1,sn?.25:1),roughness:.95,envMapIntensity:sn?.7:.35,vertexColors:true});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tN:{value:M.noise.map},tG:{value:M.grass.map},uWet:U.wet,cB:C3(g.road),cG:C3(g.grass)});
    s.vertexShader='attribute vec3 rd;varying vec3 vR;varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvR=rd;vW=position;');
    s.fragmentShader='uniform sampler2D tN,tG;uniform float uWet;uniform vec3 cB,cG;varying vec3 vR,vW;float pud,ruts;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
     vec3 n1=texture2D(tN,vR.xy/vec2(5.3,9.1)).rgb,n2=texture2D(tN,vR.xy/vec2(1.3,1.7)).rgb,n3=texture2D(tN,vec2(vR.x/9.,vR.y/61.)).rgb;
     float ad=abs(vR.x+(n3.r-.5)*.7);ruts=exp(-pow((ad-.80)/.36,2.));float crown=exp(-pow((ad)/.30,2.))+smoothstep(1.35,2.1,ad);
     vec4 gg=texture2D(tG,vW.xz/2.7);float ej=vR.z+(n2.g-.5)*.40+(n1.r-.5)*.6;
     ${sn?`
     float tx=dot(diffuseColor.rgb,vec3(.33))*1.4;vec3 c=cB*(.86+.16*n1.r+.10*tx);
     c=mix(c,vec3(.27,.31,.37)*(.75+.5*n2.r),ruts*smoothstep(.30,.56,n3.g*.6+n1.g*.4)*.9);c=mix(c,vec3(.26,.235,.20),smoothstep(.56,.70,n2.g*.5+n1.b*.5)*.45);
     float fine=smoothstep(.45,.6,abs(fract(vR.x*9.+n2.r*.6)-.5)*1.4)*ruts;c*=1.-.10*fine;
     c=mix(c,vec3(.68,.73,.81),crown*.45);diffuseColor.rgb=mix(c,vec3(.78,.83,.90),smoothstep(.5,.0,ej));pud=0.;`:`
     vec3 c=diffuseColor.rgb*cB*2.5;c*=.82+.36*n3.r;c=mix(c,cB*(.62+.5*n2.r)*.92,ruts*.72);c*=1.+.10*crown;
     c=mix(c,gg.rgb*cG*1.1,smoothstep(.50,.66,n1.g*.65+n2.b*.35)*exp(-pow(ad/.26,2.))*.75);
     c=mix(c,mix(cB*.55*(.6+.8*n2.b),gg.rgb*cG,smoothstep(.16,-.06,ej)),smoothstep(.46,.02,ej));
     pud=uWet*smoothstep(.54,.68,n3.g*.45+n1.b*.55+ruts*.09)*smoothstep(.2,.5,ej)*.9;c*=mix(1.,.52,uWet)*(1.-.4*pud);diffuseColor.rgb=c;`}`)
     .replace('#include <roughnessmap_fragment>',`float roughnessFactor=${sn?'mix(.80,.34,ruts*.8)':'mix(mix(.96,.62,uWet),.05,pud)'};`)
     .replace('#include <normal_fragment_maps>','vec3 nb=normal;\n#include <normal_fragment_maps>\nnormal=normalize(mix(normal,nb,max(max(pud,ruts*.45),smoothstep(20.,90.,length(vViewPosition))*.7)));')};
  m.customProgramCacheKey=()=>'loose'+sn;return m}

function stoneMat(M,moss=1,tint){
  const m=new THREE.MeshStandardMaterial({map:M.stone.map,normalMap:M.stone.nrm,normalScale:new THREE.Vector2(1.25,1.25),roughness:.95,vertexColors:true,envMapIntensity:.3});if(tint)m.color.setRGB(...tint);
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tN:{value:M.noise.map},uWet:U.wet,uSn:U.snow});
    s.vertexShader='varying vec3 vW,vSn;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 wq=vec4(transformed,1.);vSn=objectNormal;\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;vSn=mat3(instanceMatrix)*vSn;\n#endif\nvW=wq.xyz;');
    s.fragmentShader='uniform sampler2D tN;uniform float uWet,uSn;varying vec3 vW,vSn;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
     vec3 nn=texture2D(tN,(vW.xz+vW.y*.7)/13.).rgb;diffuseColor.rgb*=.66+.72*nn.r;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.10,.03),smoothstep(.54,.68,nn.g)*${(.55*moss).toFixed(2)});diffuseColor.rgb*=mix(1.,.6,uWet);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.83,.90),uSn*smoothstep(.15,.55,normalize(vSn).y+(nn.b-.5)*.5));`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.95,.42,uWet);')};
  m.customProgramCacheKey=()=>'stone'+moss;
  return m}

// ---------- plants
function treeGeo(r,atlas,h){
  const w=new Geo(),L=new Geo(),tips=[];
  const tube=(pts,rad)=>{const K=pts.length,S=7;const base=w.p.length/3;let acc=0;for(let i=0;i<K;i++){const d=pts[Math.min(K-1,i+1)].clone().sub(pts[Math.max(0,i-1)]).normalize(),a=V(.31,.2,.93).cross(d).normalize(),b=d.clone().cross(a);if(i)acc+=pts[i].distanceTo(pts[i-1]);
      for(let j=0;j<=S;j++){const t=j/S*6.2832,n=a.clone().multiplyScalar(Math.cos(t)).addScaledVector(b,Math.sin(t));w.v(pts[i].clone().addScaledVector(n,rad[i]),n,j/S*1,acc*.6,.75)}}
    for(let i=0;i<K-1;i++)for(let j=0;j<S;j++){const q=base+i*(S+1)+j;w.q(q,q+1,q+S+2,q+S+1)}};
  const br=(p,d,len,rad,dep)=>{const pts=[p.clone()],rs=[rad],K=dep===0?5:4;let q=p.clone(),dd=d.clone();
    for(let i=1;i<=K;i++){dd.add(V((r()-.5)*.42,(r()-.35)*.3,(r()-.5)*.42)).normalize();q=q.clone().addScaledVector(dd,len/K);pts.push(q);rs.push(rad*(1-.62*i/K));
      if(dep<3&&i>=(dep===0?2:1)){const m=dep===0?2:(r()<.75?1:2);for(let c=0;c<m;c++){const a=r()*6.283,sp=.75+r()*.5;const nd=dd.clone().multiplyScalar(.75).add(V(Math.cos(a)*sp,.28,Math.sin(a)*sp)).normalize();br(q,nd,len*(.52+.22*r()),rad*(1-.62*i/K)*.52,dep+1)}}
      if(dep>=2)tips.push(q)}
    if(dep<3)tube(pts,rs);tips.push(q)};
  br(V(0,-.4,0),V((r()-.5)*.25,1,(r()-.5)*.25).normalize(),h*.62,h*.022,0);
  const c=V();tips.forEach(t=>c.add(t));c.multiplyScalar(1/tips.length);let ext=0;tips.forEach(t=>ext=Math.max(ext,t.distanceTo(c)));
  const want=Math.min(tips.length,190);for(let i=tips.length-1;i>0;i--){const j=r()*(i+1)|0;[tips[i],tips[j]]=[tips[j],tips[i]]}
  for(let i=0;i<want;i++)card(L,tips[i].clone().add(V((r()-.5)*.7,(r()-.5)*.5,(r()-.5)*.7)),1.25+r()*.75,atlas,c,ext,r);
  return{wood:w.geo(),leaf:L.geo()}}
function card(L,p,s,atlas,c,ext,r,ao0=.50){
  const e=new THREE.Euler(r()*6.3,r()*6.3,r()*6.3),x=V(1,0,0).applyEuler(e).multiplyScalar(s*.5),y=V(0,1,0).applyEuler(e).multiplyScalar(s*.5);
  const u0=(atlas%2)*.5+.004,v0=(atlas>>1)*.5+.004,W=.492,id=[];
  for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=p.clone().addScaledVector(x,a).addScaledVector(y,b);const o=q.clone().sub(c).multiplyScalar(1/ext),n=o.clone().normalize().multiplyScalar(.8).add(V(0,.42,0)).normalize();
    const ao=ao0+(1.06-ao0)*clamp(o.length()*.62+o.y*.5+.18,0,1);id.push(L.v(q,n,u0+(a*.5+.5)*W,v0+(b*.5+.5)*W,ao))}
  L.q(...id)}
// firs: tiers of drooping sprays round a straight trunk.  cypress: the same idea, pulled up tight.
function firGeo(r,h,wd){const w=new Geo(),L=new Geo(),S=8;for(let j=0;j<=4;j++)for(let i=0;i<=S;i++){const a=i/S*6.2832,R=h*.017*(1-j/4*.9),n=V(Math.cos(a),.05,Math.sin(a));w.v(V(n.x*R,-.4+j/4*h*.97,n.z*R),n,i/S,j*1.4,.7)}for(let j=0;j<4;j++)for(let i=0;i<S;i++){const o=j*(S+1)+i;w.q(o,o+S+1,o+S+2,o+1)}
  const N=23,b0=.10+r()*.10;for(let t=0;t<N;t++){const f=t/(N-1),y=h*(b0+(1-b0)*Math.pow(f,.92)),R=h*wd*Math.pow(1-f*.97,.88)*(.86+r()*.28)+.12,K=f>.85?5:f>.5?7:9,o=r()*6.3;
    for(let k=0;k<K;k++){const a=o+k/K*6.283+(r()-.5)*.4,c=Math.cos(a),s=Math.sin(a),l=R*(.8+r()*.4),d=l*(.20+.30*(1-f))+(r()-.5)*.12*l,W=l*.46,tw=(r()-.5)*.5;const n=V(c*.55,.75,s*.55).normalize(),px=-s*Math.cos(tw),pz=c*Math.cos(tw),py=Math.sin(tw);
      const id=[[0,-1],[1,-1],[1,1],[0,1]].map(([u,v])=>L.v(V(c*l*u+px*W*v,y-d*u*u+.06*l+py*W*v,s*l*u+pz*W*v),n,.01+u*.98,v*.5+.5,u?1.02:.34));L.q(...id)}}
  return{wood:w.geo(),leaf:L.geo()}}
function cypressGeo(r,h){const w=new Geo(),L=new Geo();cylT(w,.10,.05,h*.5);const c=V(0,h*.5,0);for(let i=0;i<230;i++){const f=Math.pow(r(),1.15),y=.25+f*h*.95,R=h*.088*Math.pow(Math.sin(Math.PI*Math.min(1,.12+f*.90)),.7)*(.6+.4*r()),a=r()*6.283;card(L,V(Math.cos(a)*R,y,Math.sin(a)*R),.78+r()*.4,2,V(0,y-.2,0),R+.3,r,.46)}return{wood:w.geo(),leaf:L.geo()}}
function cylT(w,a,b,h){const g=new THREE.CylinderGeometry(b,a,h,7);w.add(g,new THREE.Matrix4().makeTranslation(0,h/2-.3,0),.8)}
function bushGeo(r,atlas,n,rad,hy){const L=new Geo(),c=V(0,hy*.25,0);for(let i=0;i<n;i++){const a=r()*6.283,b=Math.acos(1-r()*1.15),R=.55+.45*Math.sqrt(r());card(L,V(Math.cos(a)*Math.sin(b)*rad*R,hy*.12+Math.cos(b)*hy*R*.86+.1,Math.sin(a)*Math.sin(b)*rad*R),.75+.5*r(),atlas,c,Math.max(rad,hy),r,.40)}return L.geo()}
function fernGeo(r){const L=new Geo();for(let k=0;k<8;k++){const a=k/8*6.283+r()*.6,len=.75+.45*r(),lift=.75+r()*.5,w=.17+.05*r(),cx=Math.cos(a),cz=Math.sin(a);let prev=null;
    for(let i=0;i<=3;i++){const t=i/3,R=len*t*(.55+.35*t),y=len*lift*(t-.52*t*t)*1.15;const n=V(cx*.35,1,cz*.35).normalize(),ao=.34+.72*t,row=[-1,1].map(s=>L.v(V(cx*R-cz*s*w,y,cz*R+cx*s*w),n,s*.5+.5,1-t*.98,ao));if(prev)L.q(prev[0],prev[1],row[1],row[0]);prev=row}}return L.geo()}
function tuftGeo(r,half){const L=new Geo();for(let k=0;k<3;k++){const a=k/3*3.1416+r()*.4,c=Math.cos(a)*.5,s=Math.sin(a)*.5,lx=(r()-.5)*.16,lz=(r()-.5)*.16,h=.40;const n=V(lx,1,lz).normalize();
    const b=[L.v(V(-c,-.03,-s),n,half*.5+.01,1,.62),L.v(V(c,-.03,s),n,half*.5+.49,1,.62),L.v(V(c+lx,h,s+lz),n,half*.5+.49,.01,1.12),L.v(V(-c+lx,h,-s+lz),n,half*.5+.01,.01,1.12)];L.q(...b)}return L.geo()}
function stoneGeo(r,det=1){const g=new THREE.IcosahedronGeometry(1,det),P=g.attributes.position,sd=r()*90;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=1+.32*noise(x*1.7+sd,y*1.7+z*1.3)+.1*noise(x*4+sd,z*4+y*3);const b=.78;P.setXYZ(i,clamp(x*k,-b,b),clamp(y*k,-b,b),clamp(z*k,-b,b))}
  g.computeVertexNormals();const n=P.count,c=new Float32Array(n*3).fill(1);g.setAttribute('color',new THREE.BufferAttribute(c,3));const u=g.attributes.uv;for(let i=0;i<n;i++)u.setXY(i,.20*P.getX(i)+.13*P.getZ(i)+sd*.37,.18*P.getY(i)+.11*P.getZ(i)+sd*.21);return g}

export function buildWorld(T,M,F,q){
  const root=new THREE.Group(),r=rng(T.def.seed*97+3),n=T.n,def=T.def;const chunks=[],CH=60;
  for(let i=0;i<n;i+=CH){const j=Math.min(n-1,i+CH/2),g=new THREE.Group();root.add(g);chunks.push({x:T.px[j],z:T.pz[j],g,items:[],inst:{}})}
  const chunkAt=(X,Z,i)=>{if(i<0){let b=0,bd=1e18;for(let c=0;c<chunks.length;c++){const d=(chunks[c].x-X)**2+(chunks[c].z-Z)**2;if(d<bd){bd=d;b=c}}return chunks[b]}return chunks[Math.min(chunks.length-1,i/CH|0)]};
  // ---- canopy shade map
  const B=T.bounds,SC=3,sw=Math.ceil((B.x1-B.x0)/SC),sh=Math.ceil((B.z1-B.z0)/SC),shade=new Float32Array(sw*sh).fill(1);
  const darken=(X,Z,R,k)=>{const cx=(X-B.x0)/SC,cz=(Z-B.z0)/SC,rc=Math.ceil(R/SC);for(let b=-rc;b<=rc;b++)for(let a=-rc;a<=rc;a++){const i=cx+a|0,j=cz+b|0;if(i<0||j<0||i>=sw||j>=sh)continue;const d=Math.hypot(i+.5-cx,j+.5-cz)*SC/R;if(d<1)shade[i+j*sw]*=1-k*(1-d*d)}};
  const shd=(X,Z)=>{const u=clamp((X-B.x0)/SC-.5,0,sw-2),v=clamp((Z-B.z0)/SC-.5,0,sh-2),i=u|0,j=v|0,f=u-i,g=v-j,o=i+j*sw;return Math.max(.36,lerp(lerp(shade[o],shade[o+1],f),lerp(shade[o+sw],shade[o+sw+1],f),g))};
  // ---- instances
  const Q=new THREE.Quaternion(),E=new THREE.Euler(),mat=new THREE.Matrix4(),pv=V(),sv=V(),nq=V(),Q2=new THREE.Quaternion();
  const put=(kind,X,Y,Z,s,ry,c,i=-1,sy=s,tx=0,tz=0,sz=s)=>{const ck=chunkAt(X,Z,i);const a=ck.inst[kind]||(ck.inst[kind]={m:[],c:[]});E.set(tx,ry,tz,'YXZ');Q.setFromEuler(E);mat.compose(pv.set(X,Y,Z),Q,sv.set(s,sy,sz));for(let k=0;k<16;k++)a.m.push(mat.elements[k]);a.c.push(c[0],c[1],c[2])};
  const place3=(kind,X,Y,Z,s,sy,tl,ry,c,i)=>{const a=chunkAt(X,Z,i).inst,o=a[kind]||(a[kind]={m:[],c:[]});nq.set(-tl[0],1,-tl[1]).normalize();Q.setFromUnitVectors(up,nq);Q2.setFromAxisAngle(up,ry);Q.multiply(Q2);mat.compose(pv.set(X,Y,Z),Q,sv.set(s,sy,s));for(let k=0;k<16;k++)o.m.push(mat.elements[k]);o.c.push(c[0],c[1],c[2])};
  const free=(X,Z,m)=>{for(const c of T.cottages){const p=T.at(c.i,c.side*(T.hw[c.i]+7.2));if(Math.hypot(p.x-X,p.z-Z)<m)return false}return true};
  const tint=(X,Z,a=.2)=>{const w=noise(X/21,Z/21)*a,k=1+(r()-.5)*.34;return[k*(1+w),k,k*(1-w*.6)]};
  const TREES=4;T.trees=[];const rg=def.region,LF=def.leaf||rg.leaf||[1,1,1],GT=rg.grass||[1,1,1],mul=(a,b)=>[a[0]*b[0],a[1]*b[1],a[2]*b[2]],mix=Object.entries(rg.trees);const kind=()=>{let x=r();for(const[k,p]of mix)if((x-=p)<=0)return k;return mix[0][0]};
  const plant=(X,Z,s,i,solid)=>{if(!free(X,Z,9))return;const y=T.ground(X,Z,i).y,kd=kind(),k=r()*TREES|0;let tc=tint(X,Z,.3),nm='tree'+k,q=s;if(kd==='fir'){nm='fir'+(k%3);const g=.56+r()*.28;tc=[g,g*(1+r()*.05),g*1.02];if(def.leaf)tc=mul([g,g,g],[def.leaf[0]*1.6,def.leaf[1]*1.5,def.leaf[2]])}else if(kd==='cypress'){nm='cyp'+(k%2);tc=[.55*tc[0],.60*tc[1],.62]}else if(kd==='olive'){q=s*.52;tc=mul(tc,[1.05,1.02,1.65])}else if(kd==='bare')nm='bare'+k;else tc=mul(tc,LF);put(nm,X,y-.15,Z,q,r()*6.3,tc,i);const wd=kd==='fir'?3.6:kd==='cypress'?1.6:kd==='olive'?3.2:kd==='bare'?0:5.2;if(wd)darken(X,Z,wd*s,kd==='fir'?.40:.46);T.trees.push([X,Z,s,0]);if(solid)T.addSolid(X,Z,.24*s,5,'tree')};
  for(let i=8;i<n;i++)for(const sg of[-1,1]){const w=T.wood[i];
    const thick=rg.trees.fir>.5;for(let q=0;q<(thick?2:1);q++)if(r()<w*(thick?.21:.15)){const e=2.1+Math.pow(r(),1.6)*(thick?34:20),p=T.at(i,sg*(T.hw[i]+e));if(T.nearest(p.x,p.z).e===undefined);const R=T.ground(p.x,p.z);if(R.e>1.9)plant(p.x,p.z,.68+r()*.55,R.i,R.e<6)}
    if(r()<.012*(1-def.moor*.8)){const e=22+r()*90,p=T.at(i,sg*e);if(T.nearest(p.x,p.z).i<0||Math.abs(T.R.d)>16)plant(p.x,p.z,.7+r()*.6,-1,false)}}
  // tree line along the stream and copses on the hills
  for(let c=0;c<(def.moor?14:rg.trees.fir>.5?(def.wood>.5?170:80):60);c++){const i=r()*n|0,p=T.at(i,(r()<.5?-1:1)*(120+r()*260));for(let k=0;k<5+r()*9;k++){const X=p.x+(r()-.5)*70,Z=p.z+(r()-.5)*70;T.nearest(X,Z);if((!T.R.ok||Math.abs(T.R.d)>20)&&!(rg.sea&&T.H(X,Z)<5)&&T.H(X,Z)<(def.snowY||rg.snowY||1e5)+30)plant(X,Z,.7+r()*.55,-1,false)}}
  // bushes
  const bT=rg.id==='costa'?[1.35,1.12,1.0]:[1,1,1],gT=rg.id==='costa'?[1.2,.98]:[1,1],gF=rg.snow?.10:rg.id==='forest'?.75:1,fF=rg.snow||rg.id==='costa'?0:rg.id==='pass'?.35:rg.sea?.6:1;
  for(let i=4;i<n;i++)for(const sg of[-1,1]){const w=T.wood[i],wall=(sg>0?T.wallR:T.wallL)[i],hill=sg===T.side;
    let pr=(rg.snow?.35:1)*(.10+.42*w+(hill?.16:.04)*def.gorse*2)*(def.moor?.35:1);if(r()<pr){const e=(wall?2.0:1.75)+Math.pow(r(),1.8)*16,p=T.at(i,sg*(T.hw[i]+e)),R=T.ground(p.x,p.z);if(R.e>1.6&&free(p.x,p.z,7.5)){const g=r()<def.gorse*(hill?.75:.35)*(1-w*.7)?'gorse':'bush',s=(.55+r()*.65)*(R.e<2.6?.72:1);T.trees.push([p.x,p.z,s,1]);put(g+(r()*2|0),p.x,R.y-.12,p.z,s,r()*6.3,mul(tint(p.x,p.z,.25),bT),R.i,s*(.8+r()*.45));darken(p.x,p.z,1.7*s,.3)}}
    if(r()<.55*(.4+def.gorse)){const d=sg*(18+Math.pow(r(),1.5)*230),p=T.at(i,d),R=T.ground(p.x,p.z);if((R.e>16)&&!(rg.sea&&R.y<4)&&!(rg.snow&&r()<.6)&&fbm(p.x/60,p.z/60,2)>-.12){const s=.7+r()*1.3;put((r()<def.gorse*.6?'gorse':'bush')+(r()*2|0),p.x,R.y-.15,p.z,s,r()*6.3,mul(tint(p.x,p.z,.3),bT),-1,s*.8)}}}
  // ---- road ribbon
  const eL=[0,.12,.3,.6,1.05,1.6,2.3,3.2,4.4,6,8,10.5,13.2,16],rq=[-1,-.965,-.86,-.6,-.3,0,.3,.6,.86,.965,1];
  const st=2,rows=Math.floor((n-1)/st)+1,cL=eL.length,cR=rq.length,cols=cL*2+cR;
  const RP=new Float32Array(rows*cols*3),RE=new Float32Array(rows*cols),RD=new Float32Array(rows*cols),SH=new Float32Array(rows*cols);
  for(let a=0;a<rows;a++){const i=Math.min(n-1,a*st),w=T.hw[i];let kk=0;for(let j=Math.max(0,i-8);j<=Math.min(n-1,i+8);j+=2)if(Math.abs(T.k[j])>Math.abs(kk))kk=T.k[j];const lim=Math.abs(kk)>.012?.92/Math.abs(kk):99;
    for(let c=0;c<cols;c++){let d,e;if(c<cL){e=eL[cL-1-c];d=-(w+e)}else if(c<cL+cR){d=rq[c-cL]*w;e=0}else{e=eL[c-cL-cR];d=w+e}
      if(d*kk>0&&Math.abs(d)>lim)d=Math.sign(d)*lim;
      const p=T.at(i,d),q=(a*cols+c)*3;const G=T.ground(p.x,p.z,i);RP[q]=p.x;RP[q+1]=G.y-(e>=16?.35:0);RP[q+2]=p.z;RE[a*cols+c]=c>=cL&&c<cL+cR?w-Math.abs(d):Math.max(e,.001);RD[a*cols+c]=d;SH[a*cols+c]=shd(p.x,p.z)}}
  const RN=new Float32Array(rows*cols*3);{const a=V(),b=V(),c=V();for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const g=(yy,xx,o)=>o.fromArray(RP,(clamp(yy,0,rows-1)*cols+clamp(xx,0,cols-1))*3);
      const dup=x===cL-1||x===cL+cR-1;const x1=dup?x+2:x+1,x0=(x===cL||x===cL+cR)?x-2:x-1;g(y,x1,a).sub(g(y,x0,c));g(y+1,x,b).sub(g(y-1,x,c));const m=a.clone().cross(b).normalize();if(m.y<0)m.negate();if(!isFinite(m.x)||m.lengthSq()<.5)m.set(0,1,0);m.toArray(RN,(y*cols+x)*3)}}
  const tm=terrainMat(M,def),rm=roadMat(M,def);
  const strip=(y0,y1,c0,c1,road)=>{const g=new THREE.BufferGeometry(),W=c1-c0+1,Hh=y1-y0+1,p=new Float32Array(W*Hh*3),nn=new Float32Array(W*Hh*3),uv=new Float32Array(W*Hh*2),x=new Float32Array(W*Hh*(road?3:1)),co=new Float32Array(W*Hh*3),id=[];
    for(let y=0;y<Hh;y++)for(let c=0;c<W;c++){const s=(y0+y)*cols+c0+c,o=y*W+c;for(let k=0;k<3;k++){p[o*3+k]=RP[s*3+k];nn[o*3+k]=RN[s*3+k]}
      const S=(y0+y)*st,d=RD[s];uv[o*2]=d/3.4;uv[o*2+1]=S/3.4;let sh=SH[s];const e=RE[s];if(road){x[o*3]=d;x[o*3+1]=S;x[o*3+2]=e;sh*=lerp(.8,1,smooth(0,.6,e))}else{x[o]=e;const wall=(d>0?T.wallR:T.wallL)[Math.min(n-1,S)];if(wall)sh*=lerp(.5,1,smooth(.05,.9,Math.abs(Math.abs(d)-wall-.2)))}
      co[o*3]=co[o*3+1]=co[o*3+2]=sh;
      if(y<Hh-1&&c<W-1)id.push(o,o+1,o+W+1,o,o+W+1,o+W)}
    g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(nn,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute(road?'rd':'near',new THREE.BufferAttribute(x,road?3:1));g.setAttribute('color',new THREE.BufferAttribute(co,3));g.setIndex(id);
    const m=new THREE.Mesh(g,road?rm:tm);m.receiveShadow=true;return m};
  for(let c=0;c<chunks.length;c++){const y0=c*CH/st,y1=Math.min(rows-1,y0+CH/st);if(y1<=y0)continue;const g=chunks[c].g;const rd=strip(y0,y1,cL,cL+cR-1,true);
    for(const m of[rd,strip(y0,y1,0,cL-1,false),strip(y0,y1,cL+cR,cols-1,false)]){g.add(m);chunks[c].items.push([m,900])}}
  // ---- hills
  const TS=160,tx=Math.ceil((B.x1-B.x0)/TS),tz=Math.ceil((B.z1-B.z0)/TS),nearT=new Set();
  for(let i=0;i<n;i+=8)for(const a of[-110,0,110])for(const b of[-110,0,110])nearT.add(((T.px[i]+a-B.x0)/TS|0)+((T.pz[i]+b-B.z0)/TS|0)*tx);
  for(let b=0;b<tz;b++)for(let a=0;a<tx;a++){const near=nearT.has(a+b*tx),N=near?40:8,c=TS/N,W=N+3,X0=B.x0+a*TS,Z0=B.z0+b*TS;
    const h=new Float32Array(W*W),ne=new Float32Array(W*W);for(let j=0;j<W;j++)for(let i=0;i<W;i++){const X=X0+(i-1)*c,Z=Z0+(j-1)*c;if(near){const R=T.ground(X,Z);h[i+j*W]=R.y;ne[i+j*W]=R.e}else{h[i+j*W]=T.H(X,Z);ne[i+j*W]=99}}
    const S=N+1,p=[],nn=[],nr=[],co=[],id=[];const vtx=(i,j,dy)=>{const o=i+1+(j+1)*W,X=X0+i*c,Z=Z0+j*c,e=ne[o];p.push(X,h[o]+dy-1.3*(1-smooth(8.5,12.5,e)),Z);const l=V(h[o-1]-h[o+1],2*c,h[o-W]-h[o+W]).normalize();nn.push(l.x,l.y,l.z);nr.push(Math.max(e,2));const s=shd(X,Z);co.push(s,s,s)};
    for(let j=0;j<S;j++)for(let i=0;i<S;i++)vtx(i,j,0);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const o=i+j*S;id.push(o,o+S,o+S+1,o,o+S+1,o+1)}
    const edge=[];for(let i=0;i<N;i++)edge.push([i,0]);for(let i=0;i<N;i++)edge.push([N,i]);for(let i=N;i>0;i--)edge.push([i,N]);for(let i=N;i>0;i--)edge.push([0,i]);
    const b0=p.length/3;for(const[i,j]of edge)vtx(i,j,-6);for(let k=0;k<edge.length;k++){const k2=(k+1)%edge.length,o=edge[k][0]+edge[k][1]*S,o2=edge[k2][0]+edge[k2][1]*S;id.push(o,o2,b0+k2,o,b0+k2,b0+k)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));g.setAttribute('near',new THREE.Float32BufferAttribute(nr,1));g.setAttribute('color',new THREE.Float32BufferAttribute(co,3));g.setIndex(id);
    const m=new THREE.Mesh(g,tm);m.receiveShadow=near;root.add(m)}
  // ---- dry-stone walls
  const mossy=def.region.wall||def.region.snow?(def.surface===1&&!def.region.clear?1:.15):1,sm=stoneMat(M,mossy,def.region.wall);
  for(const[arr,sg]of[[T.wallL,-1],[T.wallR,1]]){let i=0;while(i<n){if(!arr[i]){i++;continue}let j=i;while(j<n-1&&arr[j+1])j++;
      for(let c0=i;c0<j;){const cc=c0/CH|0,c1=Math.min(j,(cc+1)*CH);const g=new Geo(),R2=.5,K=Math.max(1,Math.round((c1-c0)/R2));
        const pr=[[0,-.25],[0,.14],[.02,.42],[.045,.72],[.07,1],[.40,1],[.44,.6],[.50,-.3]];
        for(let a=0;a<=K;a++){const s=c0+(c1-c0)*a/K,ii=Math.min(n-2,s|0),f=s-ii,A=arr[ii],Bb=arr[ii+1]||A,off=lerp(A,Bb,f),end=Math.min(s-i,j-s),ht=(1.02+noise(s/9,sg*5)*.14+noise(s/1.3,sg*9)*.05)*lerp(.45,1,smooth(0,3.5,end));
          const pp=T.at(s,sg*(off+.25)),gy=Math.min(T.ground(pp.x,pp.z,ii).y,T.at(s,0).y+.5),t=pp.th,nx=Math.cos(t)*sg,nz=Math.sin(t)*sg;const ds=shd(pp.x,pp.z);
          for(let b=0;b<8;b++){const o=pr[b],jt=noise(s*1.9+b*7.3,sg*3+b*2.1)*.045,d=sg*(off+o[0]+jt),q=T.at(s,d),y=gy+(o[1]>0?o[1]*ht:o[1])+(b===4||b===5?noise(s*2.3,b)*.05:0);
            const N=b<4?V(-nx,.1,-nz):b<6?V(b===4?-nx*.6:nx*.6,.8,b===4?-nz*.6:nz*.6):V(nx,.1,nz);g.v(V(q.x,y,q.z),N.normalize(),s/2.6,b<5?o[1]*ht*.42:.42+(b-4)*.16,ds*lerp(.42,1,smooth(-.1,.5,o[1])))}
          if(a<K&&end>.6&&a%1===0){const s2=s+r()*.1,q=T.at(s2,sg*(off+.23));for(const oo of[0,.27]){const z2=T.at(s2+oo,sg*(off+.23)),k=.9+r()*.3;put('cope'+(r()*2|0),z2.x,gy+ht+.06*k,z2.z,.17*k*(.8+r()*.4),-t+(r()-.5)*.35,(q=>[q,q*.985,q*.94])(ds*(.75+r()*.6)),Math.min(ii,(cc+1)*CH-1),.165*k*(.75+r()*.5),(r()-.5)*.3,(r()-.5)*.35,.30*k)}}}
        for(let a=0;a<K;a++)for(let b=0;b<7;b++){const o=a*8+b;sg<0?g.q(o,o+8,o+9,o+1):g.q(o,o+1,o+9,o+8)}
        const m=g.mesh(sm);m.castShadow=m.receiveShadow=true;const ck=chunks[Math.min(chunks.length-1,cc)];ck.g.add(m);ck.items.push([m,700]);c0=c1}
      i=j+1}}
  // ---- grass, bracken, rocks
  const SY=def.snowY||rg.snowY||1e5,bare=(X,Y,Z)=>Y>SY-6+noise(X/40,Z/40)*46;const dens=q.grass;const tilt=(X,Z,i,y,k)=>{const a=T.ground(X+.35,Z,i).y-y,b=T.ground(X,Z+.35,i).y-y;return[clamp(Math.atan(a/.35),-.9,.9)*k,clamp(Math.atan(b/.35),-.9,.9)*k]};
  for(let i=0;i<n;i++)for(const sg of[-1,1]){const wall=(sg>0?T.wallR:T.wallL)[i],hill=sg===T.side;
    const gN=17*dens*gF;for(let k=0;k<gN;k++){if(k>=(gN|0)&&r()>gN%1)break;let e=-.06+Math.pow(r(),1.5)*(k%3?2.6:8);const p=T.at(i+r(),sg*(T.hw[i]+e)),R=T.ground(p.x,p.z,i);if(wall){const x=Math.abs(R.d)-wall;if(x>-.02&&x<.5)continue}if(R.e<-.12)continue;if(!free(p.x,p.z,5.2))continue;if(bare(p.x,R.y,p.z)&&r()<.88)continue;
      const s=(R.e<.35?.36:.62)+r()*.45,sh=shd(p.x,p.z),t=tint(p.x,p.z,.3);const y=R.y,tl=R.e>1.2?tilt(p.x,p.z,i,y,.85):[0,0];place3('grass'+(r()*2|0),p.x,y-.02,p.z,s*1.2,s*(.6+r()*.65),tl,r()*6.3,rg.snow?[1.5*sh,1.3*sh,1.0*sh]:[t[0]*sh*GT[0]*gT[0],t[1]*sh*GT[1]*gT[1],t[2]*sh*GT[2]],i)}
    const fN=fF*(hill?3.6:1.3)*dens*(def.moor?.7:1)*(1+T.wood[i]*.3);for(let k=0;k<fN;k++){if(k>=(fN|0)&&r()>fN%1)break;const e=.65+Math.pow(r(),1.3)*(hill?17:8),p=T.at(i+r(),sg*(T.hw[i]+e)),R=T.ground(p.x,p.z,i);if(wall){const x=Math.abs(R.d)-wall;if(x>-.45&&x<.75)continue}if(R.e<.6||noise(p.x/9,p.z/9)<-.32||!free(p.x,p.z,6))continue;
      const s=.6+r()*.6,sh=shd(p.x,p.z),t=tint(p.x,p.z,.35),dead=r()<.09;const y=R.y,tl=tilt(p.x,p.z,i,y,.7);if(Math.hypot(tl[0],tl[1])>.60||bare(p.x,y,p.z))continue;place3('fern',p.x,y-.05,p.z,s,s*(.8+r()*.4),tl,r()*6.3,dead?[1.7*sh,1.0*sh,.55*sh]:[t[0]*sh,t[1]*sh,t[2]*sh],i)}
    if(r()<(hill?.10:.03)){const e=1+Math.pow(r(),1.5)*14,p=T.at(i,sg*(T.hw[i]+e)),R=T.ground(p.x,p.z,i);if(!wall||Math.abs(R.d)>wall+.9){const s=.12+Math.pow(r(),3)*.75;const c=.7+r()*.5;put('rock',p.x,R.y+s*.05,p.z,s,r()*6.3,[c,c,c],i,s*.7,r(),r())}}}
  // ---- geometry library and instanced meshes
  const K={};const tr=rng(5);const barkM=new THREE.MeshStandardMaterial({map:M.bark.map,normalMap:M.bark.nrm,roughness:1,vertexColors:true,envMapIntensity:.2});
  const leafM=foliageMat(F.leaf,{sway:.012,a2c:q.msaa>0}),bushM=foliageMat(F.leaf,{sway:.022,a2c:q.msaa>0}),fernM=foliageMat(F.fern,{sway:.07,a2c:q.msaa>0}),grassM=foliageMat(F.grass,{sway:.13,a2c:q.msaa>0,at:.36}),stM=stoneMat({...M,stone:M.rock},.6*mossy,def.region.rock||def.region.wall);
  for(let i=0;i<TREES;i++){const t=treeGeo(tr,i%2,8.2+i*.5);K['tree'+i]=[[t.wood,barkM,1000,1],[t.leaf,leafM,1500,1]]}
  for(let i=0;i<2;i++){K['bush'+i]=[[bushGeo(tr,2,34,1.25,1.7),bushM,620,1]];K['gorse'+i]=[[bushGeo(tr,3,32,1.15,1.35),bushM,620,1]];K['grass'+i]=[[tuftGeo(tr,i),grassM,115*q.dist,0]];K['cope'+i]=[[stoneGeo(tr,1),stM,230,0]]}
  const wBark=barkM.clone();wBark.color.setRGB(2.6,2.6,2.5);const firM=foliageMat(F.fir,{sway:.010,a2c:q.msaa>0,at:.40});if(rg.trees.fir)for(let i=0;i<3;i++){const t=firGeo(tr,10+i*2.2,.20+.02*i);K['fir'+i]=[[t.wood,barkM,700,1],[t.leaf,firM,1500,1]]}if(rg.trees.cypress)for(let i=0;i<2;i++){const t=cypressGeo(tr,8+i*2);K['cyp'+i]=[[t.wood,barkM,500,1],[t.leaf,bushM,1500,1]]}if(rg.trees.bare)for(let i=0;i<TREES;i++){const t=treeGeo(tr,0,9);t.leaf.dispose();K['bare'+i]=[[t.wood,wBark,700,1]]}
  K.fern=[[fernGeo(tr),fernM,170*q.dist,0]];K.rock=[[stoneGeo(tr,1),stM,260,0]];
  const inst=(ck,kind,a)=>{for(const[g,m,range,cast]of K[kind]){const N=a.m.length/16,im=new THREE.InstancedMesh(g,m,N);im.instanceMatrix.array.set(a.m);im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(a.c),3);if(m===barkM||m===wBark)im.instanceColor=null;im.castShadow=!!cast;im.receiveShadow=true;if(m.userData.depth)im.customDepthMaterial=m.userData.depth;im.computeBoundingSphere();ck.g.add(im);ck.items.push([im,range])}};
  for(const ck of chunks){for(const k in ck.inst)inst(ck,k,ck.inst[k]);ck.inst=null}
  if(rg.sea){const m=new THREE.MeshStandardMaterial({color:0x0b2a33,roughness:.16,metalness:0,envMapIntensity:1.15});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:U.time,tN:{value:M.noise.map}});s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
      s.fragmentShader='uniform float uT;uniform sampler2D tN;varying vec3 vW;float wv(vec2 p){return texture2D(tN,p/43.+uT*vec2(.010,.006)).r+.55*texture2D(tN,p/17.-uT*vec2(.012,.017)).g+.30*texture2D(tN,p/6.1+uT*vec2(.03,-.02)).b;}\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`{float d=length(vViewPosition),e=.35+d*.004,a=wv(vW.xz);vec3 nw=normalize(vec3((a-wv(vW.xz+vec2(e,0.)))*.9/e,1.,(a-wv(vW.xz+vec2(0.,e)))*.9/e)*vec3(smoothstep(1400.,60.,d),1.,smoothstep(1400.,60.,d)));normal=normalize((viewMatrix*vec4(nw,0.)).xyz);}`).replace('#include <map_fragment>',`float cr=wv(vW.xz);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.17,.18),smoothstep(.85,1.15,cr)*.55);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.8,.8),smoothstep(1.20,1.30,cr)*.7);`)};
    const g=new THREE.PlaneGeometry(6400,6400);g.rotateX(-Math.PI/2);const s=new THREE.Mesh(g,m);s.position.set((B.x0+B.x1)/2,0,(B.z0+B.z1)/2);root.add(s)}
  U.snow.value=rg.snow||0;
  props(T,M,chunks,sm,r,put,free,shd);
  T.finalize();
  const upd=(cx,cz)=>{for(const c of chunks){const d=Math.hypot(c.x-cx,c.z-cz)-32;for(const it of c.items)it[0].visible=d<it[1]}};
  return{root,update:upd,dispose(){root.traverse(o=>{if(o.isMesh||o.isLine){o.geometry.dispose();o.dispose?.();for(const m of[].concat(o.material)){if(m.map?.userData?.g)m.map.dispose();m.dispose()}}})}}}

function props(T,M,chunks,sm,r){
  const at=(i)=>chunks[Math.min(chunks.length-1,Math.max(0,i/60|0))],n=T.n;
  const add=(i,m,range=700)=>{m.castShadow=m.receiveShadow=true;const c=at(i);c.g.add(m);c.items.push([m,range]);return m};
  const paint=(c,ro=.6)=>new THREE.MeshStandardMaterial({color:c,roughness:ro,vertexColors:true,envMapIntensity:.4});
  const white=new THREE.MeshStandardMaterial({map:M.plaster.map,normalMap:M.plaster.nrm,roughness:.95,vertexColors:true,envMapIntensity:.35}),slate=new THREE.MeshStandardMaterial({map:M.slate.map,normalMap:M.slate.nrm,roughness:.6,vertexColors:true,envMapIntensity:.5}),wood=paint(0x6d675c,.9),steel=paint(0x8d9291,.5),glass=new THREE.MeshStandardMaterial({color:0x07090b,roughness:.12,metalness:0,vertexColors:true,envMapIntensity:.55});
  const rg=T.def.region,tn=(m,c)=>{if(!c)return m;const k=m.clone();k.color.setRGB(...c);return k},hWall=tn(white,rg.house),hRoof=tn(slate,rg.roof);
  const place=(m,i,d,dy=0,ry=0)=>{const p=T.at(i,d);m.position.set(p.x,T.ground(p.x,p.z).y+dy,p.z);m.rotation.y=-p.th+ry;return m};
  // gates: two whitewashed stone pillars and a field gate swung back against the wall
  for(const g of T.gates){for(const s of[-1,1]){const G=new Geo();G.box(.54,1.75,.54,0,.6,0,.92);G.box(.64,.12,.64,0,1.52,0,.95);const cap=new THREE.ConeGeometry(.42,.26,4,1);cap.rotateY(Math.PI/4);G.add(cap,new THREE.Matrix4().makeTranslation(0,1.71,0),.95);
      for(let q=0;q<G.p.length;q+=3){G.p[q]+=noise(G.p[q+1]*3,G.p[q+2]*3)*.03;G.p[q+2]+=noise(G.p[q]*3,G.p[q+1]*3)*.03}
      add(g.i,place(G.mesh(white),g.i,s*(g.gap/2+.27)));
      const h=new Geo();for(const y of[.45,1.15])h.box(.1,.05,.05,-s*.28,y,.18,.4);add(g.i,place(h.mesh(steel),g.i,s*(g.gap/2+.27)),150)}
    const s=T.side,G=new Geo(),L=2.7;for(const y of[.18,.42,.66,.90,1.16])G.box(.035,.075,L,0,y,L/2,.95);G.box(.06,1.15,.08,0,.68,.04,.9);G.box(.06,1.15,.08,0,.68,L,.9);G.box(.03,.07,Math.hypot(L,.98),0.03,.67,L/2,.85,Math.atan2(.98,L));
    add(g.i,place(G.mesh(steel),g.i-1,s*(g.gap/2+.02),0,-s*.10))}
  // cottages
  for(const c of T.cottages){const W=6.2+r()*1.6,L=10+r()*3,Hh=4.3,d=c.side*(T.hw[c.i]+3.3+W/2),p=T.at(c.i,d);let y=1e9;for(const a of[-1,1])for(const b of[-1,1]){const q=T.at(c.i+a*L/2,d+b*W/2);y=Math.min(y,T.ground(q.x,q.z).y)}y=Math.max(y,p.y-.5);
    const G=new THREE.Group();G.position.set(p.x,y,p.z);G.rotation.y=-p.th;
    const w=new Geo();const wall=(x,z,ry,len,gable)=>{const m=new THREE.Matrix4().makeRotationY(ry).setPosition(x,0,z);const v=(a,b)=>w.v(V(a,b,0).applyMatrix4(m),V(0,0,1).transformDirection(m),a/3.2,b/3.2,lerp(.55,1,smooth(-1,1,b)));const a=v(-len/2,-1.6),b=v(len/2,-1.6),cc=v(len/2,Hh),e=v(-len/2,Hh);w.q(a,b,cc,e);if(gable){const t=v(0,Hh+W*.42);w.i.push(e,cc,t)}};
    wall(W/2,0,Math.PI/2,L);wall(-W/2,0,-Math.PI/2,L);wall(0,L/2,0,W,1);wall(0,-L/2,Math.PI,W,1);
    for(const z of[-L/2+.45,L/2-.45])w.box(.95,1.5,.8,0,Hh+W*.42+.35,z,.95);G.add(w.mesh(hWall));
    const ro=new Geo(),sl=Math.hypot(W/2+.25,(W/2+.25)*.84);for(const s of[-1,1]){const A=Math.atan2(.84,1);const m=new THREE.Matrix4().makeRotationZ(-s*A).setPosition(s*(W/4+.06),Hh+W*.21+.02,0);const g=new THREE.BoxGeometry(sl,.09,L+.35);const u=g.attributes.uv,P=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,P.getZ(i)/3.4,-s*P.getX(i)/3.4);ro.add(g,m,1)}ro.box(.22,.12,L+.35,0,Hh+W*.42+.10,0,.7);G.add(ro.mesh(hRoof));
    const gl=new Geo(),fr=new Geo(),col=[0x9b2a24,0x2c5a43,0x274a78][r()*3|0],dr=new Geo();
    for(const s of[-1,1]){const x=s*W/2;
      [[-L*.32,1.35],[L*.32,1.35],[-L*.32,3.45],[0,3.45],[L*.32,3.45]].forEach(([z,yy])=>{const h=yy>2?.95:1.25;gl.box(.08,h,.85,x-s*.02,yy,z);fr.box(.12,.09,1.1,x+s*.03,yy-h/2-.03,z,.9);for(const q of[-.42,0,.42])fr.box(.11,h,.06,x,yy,z+q,1);for(const q of[-h/2,0,h/2])fr.box(.11,.06,.9,x,yy+q,z,1)});
      dr.box(.12,2.05,.95,x,1.0,0);fr.box(.16,.1,1.2,x,2.08,0,.95)}
    G.add(gl.mesh(glass),fr.mesh(paint(0xe8e6de)),dr.mesh(paint(col,.45)));
    const pots=new Geo();for(const z of[-L/2+.45,L/2-.45])for(const q of[-.22,.22])pots.add(new THREE.CylinderGeometry(.11,.14,.45,10),new THREE.Matrix4().makeTranslation(q,Hh+W*.42+1.3,z),1);G.add(pots.mesh(paint(0x9a5a3c,.9)));
    G.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});const ck=at(c.i);ck.g.add(G);ck.items.push([G,1100]);
    for(let a=-L/2;a<=L/2;a+=1.1){const q=T.at(c.i,0),t=p.th,fx=Math.sin(t),fz=-Math.cos(t),rx=Math.cos(t),rz=Math.sin(t);const nx=-c.side*(W/2-.55);T.addSolid(p.x+fx*a+rx*nx,p.z+fz*a+rz*nx,.55,5,'house')}}
  // stacked timber beside the forest roads
  if(rg.logs||rg.snow){const cg=new THREE.CylinderGeometry(.19,.19,4.2,9);cg.rotateX(Math.PI/2);const end=paint(0xb98f5c,.9),bk=new THREE.MeshStandardMaterial({map:M.bark.map,roughness:1,vertexColors:true,envMapIntensity:.2});for(let i=90;i<n-60;i+=130+r()*170|0){const sg=r()<.5?-1:1;if((sg>0?T.wallR:T.wallL)[i]||T.gates.some(g=>Math.abs(g.i-i)<45)||T.cottages.some(c=>Math.abs(c.i-i)<30))continue;const A=new Geo(),E2=new Geo(),d=sg*(T.hw[i]+3.1);let ok=true;for(let a=-2;a<=2;a++)if(Math.abs(T.k[clamp(i+a*3,0,n-1)])>.012)ok=false;if(!ok)continue;
      for(let row=0;row<4;row++)for(let k=0;k<5-row;k++){const x=(k-(4-row)/2)*.39+(r()-.5)*.03,y=.17+row*.335,z=(r()-.5)*.4;A.add(cg,new THREE.Matrix4().makeTranslation(x,y,z),.8+r()*.4);for(const e of[-1,1]){const c=new THREE.CircleGeometry(.175,9);if(e<0)c.rotateY(Math.PI);E2.add(c,new THREE.Matrix4().makeTranslation(x,y,z+e*2.105),.8+r()*.4)}}
      const R0=T.at(i,d),y0=T.ground(R0.x,R0.z).y;for(const m of[A.mesh(bk),E2.mesh(end)]){add(i,m,420);m.position.set(R0.x,y0-.08,R0.z);m.rotation.y=-R0.th}for(const a of[-1.6,0,1.6]){const p=T.at(i+a,d);T.addSolid(p.x,p.z,.95,2,'tree')}}}
  // telegraph poles and wires on the down-hill side
  {let prev=null;const pg=new Geo();pg.add(new THREE.CylinderGeometry(.09,.13,7.6,8),new THREE.Matrix4().makeTranslation(0,3.3,0),.8);pg.box(1.3,.09,.09,0,6.75,0,.8);for(const x of[-.55,-.2,.2,.55])pg.add(new THREE.CylinderGeometry(.03,.04,.12,6),new THREE.Matrix4().makeTranslation(x,6.86,0),1.8);const pgeo=pg.geo(),wl=new THREE.LineBasicMaterial({color:0x15171a,transparent:true,opacity:.75});
   for(let i=40;i<n-20;i+=46){const sg=-T.side,d=sg*(T.hw[i]+2.6),p=T.at(i,d);if(T.wood[i]>.8||T.cottages.some(c=>Math.abs(c.i-i)<12)){prev=null;continue}const m=add(i,new THREE.Mesh(pgeo,wood),800);place(m,i,d);m.rotation.z=(r()-.5)*.05;T.addSolid(p.x,p.z,.14,6,'pole');m.updateMatrix();
     const e=[-.55,-.2,.2,.55].map(x=>V(x,6.9,0).applyMatrix4(m.matrix));if(prev){const pt=[];for(let k=0;k<4;k++)for(let a=0;a<10;a++)for(const b of[a,a+1]){const t=b/10,q=prev[k].clone().lerp(e[k],t);q.y-=1.1*4*t*(1-t);pt.push(q)}const l=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pt),wl);const c=at(i);c.g.add(l);c.items.push([l,320])}prev=e}}
  // period boards
  const board=(i,d,draw,w=.9,h=.9)=>{const t=signTexture(256,256*h/w|0,draw),G=new THREE.Group(),b=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.7,side:THREE.DoubleSide,envMapIntensity:.4}));b.position.y=1.35;const P=new Geo();P.box(.05,1.9,.04,-w*.38,.8,-.03);P.box(.05,1.9,.04,w*.38,.8,-.03);G.add(b,P.mesh(wood));place(G,i,d);G.traverse(o=>{o.castShadow=true});const c=at(i);c.g.add(G);c.items.push([G,400])};
  const clock=(g,w,h)=>{g.strokeStyle='#111';g.lineWidth=12;g.beginPath();g.arc(w/2,h/2,w*.3,0,7);g.stroke();g.beginPath();g.moveTo(w/2,h/2);g.lineTo(w/2,h*.3);g.moveTo(w/2,h/2);g.lineTo(w*.64,h*.56);g.stroke()};
  const flag=(bg)=>(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);const s=w*.13;for(let a=0;a<4;a++)for(let b=0;b<4;b++){g.fillStyle=(a+b)%2?'#fff':'#111';g.fillRect(w*.24+a*s,h*.24+b*s,s,s)}};
  const e=1.0;board(T.start-22,T.hw[T.start]+e,(g,w,h)=>{g.fillStyle='#e8c21a';g.fillRect(0,0,w,h);clock(g,w,h)});board(T.start,T.hw[T.start]+e,(g,w,h)=>{g.fillStyle='#c22a1f';g.fillRect(0,0,w,h);clock(g,w,h)});board(T.start,-T.hw[T.start]-e,(g,w,h)=>{g.fillStyle='#c22a1f';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='bold 66px sans-serif';g.textAlign='center';g.fillText('START',w/2,h/2+24)});
  board(T.finish-100,T.hw[T.finish-100]+e,flag('#e8c21a'));for(const s of[-1,1])board(T.finish,s*(T.hw[T.finish]+e),flag('#c22a1f'));board(T.finish+90,T.hw[T.finish+90]+e,(g,w,h)=>{g.fillStyle='#c22a1f';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='bold 78px sans-serif';g.textAlign='center';g.fillText('STOP',w/2,h/2+28)});
  // arrows on the slow corners
  for(const q of T.notes)if(q.t==='turn'&&q.g<=3)board(Math.min(n-2,q.i+((q.j-q.i)*.35|0)),-q.dir*(T.hw[q.i]+1.9),(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);g.strokeStyle='#eee';g.lineWidth=26;const s=q.dir;for(const o of[-60,30]){g.beginPath();g.moveTo(w/2+s*(o-25),h*.2);g.lineTo(w/2+s*(o+35),h*.5);g.lineTo(w/2+s*(o-25),h*.8);g.stroke()}},1.1,.6);
  // spectators and sheep
  const person=()=>{const legs=new Geo(),top=new Geo(),head=new Geo(),hair=new Geo();const cap=(g,a,b,ra,rb,c=1)=>{const d=b.clone().sub(a),l=d.length(),cg=new THREE.CylinderGeometry(rb,ra,l,9,3);const m=new THREE.Matrix4().compose(a.clone().lerp(b,.5),new THREE.Quaternion().setFromUnitVectors(up,d.normalize()),V(1,1,1));g.add(cg,m,c);g.add(new THREE.SphereGeometry(rb,9,6),new THREE.Matrix4().makeTranslation(b.x,b.y,b.z),c)};
    cap(legs,V(-.1,0,0),V(-.09,.82,0),.065,.095);cap(legs,V(.11,0,.03),V(.09,.82,0),.065,.095);
    const tor=new THREE.SphereGeometry(1,12,9);top.add(tor,new THREE.Matrix4().compose(V(0,1.14,0),new THREE.Quaternion(),V(.215,.37,.145)),1);cap(top,V(-.2,1.36,0),V(-.29,1.08,.03),.062,.055);cap(top,V(-.29,1.08,.03),V(-.16,.98,-.18),.055,.045);cap(top,V(.2,1.36,0),V(.29,1.08,.03),.062,.055);cap(top,V(.29,1.08,.03),V(.12,1.02,-.2),.055,.045);
    head.add(new THREE.SphereGeometry(.094,12,10),new THREE.Matrix4().makeScale(.9,1.15,1).setPosition(0,1.63,0));head.add(new THREE.CylinderGeometry(.05,.055,.12,8),new THREE.Matrix4().makeTranslation(0,1.5,0));for(const x of[-.16,.12])head.add(new THREE.SphereGeometry(.045,7,6),new THREE.Matrix4().makeTranslation(x,1.0,-.21));
    hair.add(new THREE.SphereGeometry(.102,12,8,0,6.3,0,1.6),new THREE.Matrix4().makeRotationX(.35).setPosition(0,1.65,.012));return[legs,top,head,hair].map(g=>g.geo())};
  const PG=person(),mk=()=>new THREE.MeshStandardMaterial({roughness:.9,envMapIntensity:.3,vertexColors:true}),PM=[mk(),mk(),mk(),mk()];
  const pal=[[0x26324a,0x3a3f45,0x4b4034,0x20242a],[0xb5452c,0x2f5f8f,0xd9b33a,0x3f6b46,0x7d2f3a,0xd8d4c8,0x38424f,0x8a8f55,0xe07a2a],[0xc99a7c,0xb98668,0xd8ab8e],[0x2b2018,0x55402a,0x191512,0x8a6a40,0x3b3f46]];
  const crowd=(i,sg,N,span)=>{const L=[];for(let k=0;k<N;k++){const s=i+(r()-.5)*span,ii=clamp(s,2,n-3)|0,w=(sg>0?T.wallR:T.wallL)[ii],d=sg*((w?w+.95:T.hw[ii]+2.2)+r()*2.4),p=T.at(s,d);const R=T.ground(p.x,p.z);if(R.e<1.4)continue;L.push([p.x,R.y,p.z,-p.th+(sg>0?1:-1)*(Math.PI/2)*(.75+r()*.5)])}
    if(!L.length)return;const q=new THREE.Quaternion(),m=new THREE.Matrix4();PG.forEach((g,a)=>{const im=new THREE.InstancedMesh(g,PM[a],L.length);L.forEach((l,k)=>{const s=.93+((k*7)%10)*.014;m.compose(V(l[0],l[1],l[2]),q.setFromAxisAngle(up,l[3]),V(s,s,s));im.setMatrixAt(k,m);im.setColorAt(k,new THREE.Color(pal[a][(k*[1,7,3,3][a]+(k*k>>2)+a+i)%pal[a].length]))});im.computeBoundingSphere();im.castShadow=true;const c=at(i);c.g.add(im);c.items.push([im,380])})};
  for(const g of T.gates){crowd(g.i-5,-T.side,9,16);crowd(g.i+9,T.side,5,10)}crowd(T.start,T.side,7,18);crowd(T.finish+4,-T.side,8,20);for(const q of T.notes)if((q.t==='turn'&&q.g<=3)||(q.t==='crest'&&q.big))crowd((q.i+q.j)/2|0,q.t==='turn'?-q.dir:T.side,4+r()*5|0,16);
  {const s=new Geo(),b=new THREE.SphereGeometry(1,12,9);s.add(b,new THREE.Matrix4().makeScale(.27,.27,.5).setPosition(0,.62,0),1);s.add(b,new THREE.Matrix4().makeScale(.1,.12,.17).setPosition(0,.78,-.56),.22);for(const x of[-.13,.13])for(const z of[-.28,.28])s.box(.06,.45,.06,x,.22,z,.2);const sg=s.geo(),mt=new THREE.MeshStandardMaterial({color:0xcfc8b6,roughness:1,vertexColors:true,envMapIntensity:.3}),L=[];
   for(let k=0;k<(T.def.moor?110:70);k++){const i=r()*n|0,p=T.at(i,(T.def.moor?(r()<.5?1:-1):-T.side)*(16+r()*120));const R=T.ground(p.x,p.z);if(R.e>12&&!(rg.sea&&R.y<5))L.push([p.x,R.y,p.z])}
   if(rg.snow||rg.id==='forest')L.length=0;if(!L.length)return;
   const im=new THREE.InstancedMesh(sg,mt,L.length),q=new THREE.Quaternion(),m=new THREE.Matrix4();L.forEach((l,k)=>{m.compose(V(...l),q.setFromAxisAngle(up,r()*6.3),V(1,1,1));im.setMatrixAt(k,m)});im.computeBoundingSphere();chunks[0].g.parent.add(im)}
}

// ---------- sky: one shader for the dome and for the reflections
export function makeSky(){
  const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{zen:{value:new THREE.Color()},hor:{value:new THREE.Color()},cl:{value:new THREE.Color()},dk:{value:new THREE.Color()},cov:{value:.9},sd:U.sunDir,sc:{value:new THREE.Color()},t:U.time,gnd:{value:new THREE.Color(.10,.11,.06)}},
   vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
   fragmentShader:`varying vec3 d;uniform vec3 zen,hor,cl,dk,sd,sc,gnd;uniform float cov,t;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n(p);p=p*2.03+vec2(3.1,1.7);a*=.5;}return s;}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,zen,pow(y,.55));float s=max(0.,dot(v,normalize(sd)));
     vec2 q=v.xz/(v.y+.16)*1.25+t*.004;float a=fb(q+fb(q*.7)*.8),b=fb(q*2.1+7.);float m=smoothstep(1.-cov,1.25-cov*.72,a*.75+b*.25);
     vec3 cc=mix(dk,cl,smoothstep(.25,.75,1.-a*.6+b*.35-.18));cc+=sc*pow(s,6.)*.25*(1.-m*.6);
     c=mix(c,cc,m*smoothstep(-.02,.22,v.y));c+=sc*(pow(s,900.)*18.+pow(s,24.)*.22)*(1.-m*.88);
     c=mix(c,gnd,smoothstep(.0,-.12,v.y));gl_FragColor=vec4(c,1.);}`});
  const mesh=new THREE.Mesh(new THREE.SphereGeometry(10,40,24),m);mesh.frustumCulled=false;mesh.renderOrder=-10;return mesh}
