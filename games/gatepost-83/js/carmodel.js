// The Corvane 240R, a made-up 1983 rear-drive rally coupe, with its cockpit and crew. Local axes: x right, y up, z back; y=0 is the road.
import * as THREE from 'three';
import {clamp,lerp,smooth,noise} from './track.js';
import {Geo} from './world.js';
import {signTexture} from './tex.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),up=V(0,1,0);
const cyl=(g,a,b,ra,rb,c=1,s=14,caps=true)=>{const d=b.clone().sub(a),l=d.length(),cg=new THREE.CylinderGeometry(rb,ra,l,s,1,!caps);g.add(cg,new THREE.Matrix4().compose(a.clone().lerp(b,.5),new THREE.Quaternion().setFromUnitVectors(up,d.normalize()),V(1,1,1)),c);return g};
const T4=(x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(sx,sy,sz));
// rounded box
function rbox(w,h,d,r,seg=3){const g=new THREE.BoxGeometry(w,h,d,seg*2,seg*2,seg*2),P=g.attributes.position,N=g.attributes.normal,p=V(),q=V();const hx=w/2-r,hy=h/2-r,hz=d/2-r;
  for(let i=0;i<P.count;i++){p.fromBufferAttribute(P,i);const f=(v,H,hh)=>{const t=v/H;return Math.abs(t)>.99?v:v};q.set(clamp(p.x,-hx,hx),clamp(p.y,-hy,hy),clamp(p.z,-hz,hz));
    // spread the grid so the rounded corners get the vertices
    const sp=(v,H,hh)=>{const t=clamp(v/H,-1,1),a=Math.abs(t);return Math.sign(t)*(a<.5?a*2*hh:hh+(a-.5)*2*(H-hh))};p.set(sp(p.x,w/2,hx),sp(p.y,h/2,hy),sp(p.z,d/2,hz));q.set(clamp(p.x,-hx,hx),clamp(p.y,-hy,hy),clamp(p.z,-hz,hz));p.sub(q);if(p.lengthSq()<1e-9)p.fromBufferAttribute(N,i);p.normalize();N.setXYZ(i,p.x,p.y,p.z);p.multiplyScalar(r).add(q);P.setXYZ(i,p.x,p.y,p.z)}return g}

const arch=z=>{let y=.21+.15*smooth(1.66,1.78,Math.abs(z));for(const a of[-1.27,1.25]){const d=z-a;if(Math.abs(d)<.375)y=Math.max(y,.31+Math.sqrt(.375*.375-d*d))}return y};
const flare=z=>{let f=0;for(const a of[-1.27,1.25])f=Math.max(f,1-smooth(.385,.60,Math.abs(z-a)));return f};
const topY=z=>z<-.62?lerp(.735,.905,Math.pow(clamp((z+2.12)/1.5,0,1),.72)):z<1.22?.93:lerp(.955,.915,(z-1.22)/.9);
const halfW=z=>.805-.05*smooth(-1.2,-2.12,z)*1-.045*smooth(1.3,2.12,z);

function bodyGeo(){const g=new Geo(),zs=[];for(let z=-2.12;z<=2.1201;z+=.04)zs.push(z);const rows=[];
  for(const z of zs){const b=arch(z),w=halfW(z),f=flare(z),t=topY(z),end=1-.0*z;const wf=w+.065*f,nose=smooth(-2.0,-2.12,z)*.03+smooth(2.0,2.12,z)*.025;
    // from sill, up the side, over the shoulder to the middle of the bonnet
    const pts=[[wf-.05,Math.min(b,.72)],[wf,Math.min(b+.015,.735)],[wf,Math.max(b+.02,Math.min(.60,t-.13))],[lerp(w,wf,.55),Math.max(b+.03,.665)],[w-.004,Math.max(b+.035,t-.115)],[w-.022,t-.05],[w-.040,t-.022],[w-.085,t-.004],[w-.16,t+.004],[w*.55,t+.016],[w*.28,t+.021],[0,t+.022]];
    for(let i=1;i<pts.length;i++)pts[i][1]=Math.max(pts[i][1],pts[i-1][1]+(i<8?.0005:-1));
    rows.push(pts.map(([x,y])=>[Math.max(0,x-nose),y-nose*.5,z]))}
  const K=rows[0].length,N=rows.length;
  for(const s of[1,-1]){const b=g.p.length/3;for(let a=0;a<N;a++)for(let k=0;k<K;k++){const P=rows[a][k];g.v(V(P[0]*s,P[1],P[2]),up,P[2],P[1])}
    for(let a=0;a<N-1;a++)for(let k=0;k<K-1;k++){const z=(zs[a]+zs[a+1])/2;if(k>=8&&z>-.62&&z<1.20)continue;const o=b+a*K+k;s>0?g.q(o,o+1,o+K+1,o+K):g.q(o,o+K,o+K+1,o+1)}}
  const o=g.geo();o.computeVertexNormals();
  // weld normals along the centre line
  return o}

export function buildCar(M,F){
  const ext=new THREE.Group(),out={ext},P=(c,ro,me=0,env=1,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:ro,metalness:me,envMapIntensity:env,vertexColors:true,...o});
  const paint=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.42,metalness:0,clearcoat:.9,clearcoatRoughness:.06,envMapIntensity:.9});
  paint.userData.u={dirt:{value:.35}};
  paint.onBeforeCompile=s=>{s.uniforms.tN={value:M.noise.map};s.uniforms.dirt=paint.userData.u.dirt;s.vertexShader='varying vec3 vL,vLn;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;vLn=normal;');
    s.fragmentShader='uniform sampler2D tN;uniform float dirt;varying vec3 vL,vLn;float drt;\n'+s.fragmentShader.replace('#include <map_fragment>',`
     vec3 c=vec3(.80,.79,.76),red=vec3(.52,.030,.022),blu=vec3(.018,.050,.20);float ax=abs(vL.x);
     float topf=step(.5,vLn.y);
     // bonnet and boot: broad red band with a blue edge; flanks: rising red wedge over a blue sill
     c=mix(c,red,topf*step(ax,.20));c=mix(c,blu,topf*step(.235,ax)*step(ax,.275));
     float l=vL.y-(.50+.055*vL.z);float sd=1.-topf;c=mix(c,red,sd*smoothstep(-.105,-.103,l)*smoothstep(.003,.0,l));c=mix(c,blu,sd*smoothstep(-.132,-.130,l)*smoothstep(-.116,-.118,l));c=mix(c,blu,sd*step(vL.y,.265)*step(abs(vL.z),1.6));
     // shut lines
     float g=0.;float sidef=sd*step(.6,ax);g=max(g,sidef*(1.-smoothstep(.003,.006,abs(vL.z+.50)))*step(.24,vL.y));g=max(g,sidef*(1.-smoothstep(.003,.006,abs(vL.z-.62)))*step(.24,vL.y));
     g=max(g,topf*(1.-smoothstep(.003,.006,abs(ax-.655)))*step(vL.z,-.66));g=max(g,topf*(1.-smoothstep(.003,.006,abs(vL.z+.665)))*step(ax,.655));g=max(g,topf*(1.-smoothstep(.003,.006,abs(ax-.62)))*step(1.28,vL.z));
     c*=1.-.86*g;
     vec3 nn=texture2D(tN,vec2(vL.z*.42+vL.x*.3,vL.y*.9+vL.x*.2)).rgb;float n2=texture2D(tN,vL.zy*vec2(3.,2.)+vL.x).r;
     drt=dirt*clamp(smoothstep(.66,.20,vL.y+(nn.r-.5)*.5)*1.15+smoothstep(.52,.72,nn.g)*.25+.05,0.,1.)*(.55+.9*n2);
     c=mix(c,vec3(.115,.092,.062),clamp(drt,0.,.93));diffuseColor.rgb=c;`)
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.95,clamp(drt*1.6,0.,1.));')
     .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat*=1.-clamp(drt*1.8,0.,1.);')};
  const bg=bodyGeo();out.body=new THREE.Mesh(bg,paint);ext.add(out.body);out.rest=bg.attributes.position.array.slice();
  const black=P(0x0c0d0e,.72,0,.5),rub=P(0x111213,.9,0,.25),chrome=P(0xb9bdc0,.22,.9,1),lens=P(0xe8ecec,.06,.1,1.6),red=P(0x8c0f0a,.25,0,1),amber=P(0xc96a10,.25,0,1),blackin=P(0x070808,.95,0,.1,{side:THREE.DoubleSide});
  const B=new Geo(),C=new Geo(),L=new Geo(),D=new Geo(),RR=new Geo(),A=new Geo(),I=new Geo(),PN=new Geo();
  // nose
  I.box(1.42,.42,.02,0,.46,-2.06,.8);B.add(rbox(1.60,.17,.16,.05),T4(0,.375,-2.12));B.add(rbox(1.54,.07,.22,.02),T4(0,.235,-2.13));B.box(1.42,.19,.02,0,.565,-2.112,.9);for(let i=0;i<6;i++)B.box(1.40,.010,.03,0,.49+i*.03,-2.122,1.8);
  for(const s of[-1,1]){L.add(rbox(.30,.145,.04,.02),T4(s*.56,.575,-2.118));C.add(rbox(.33,.17,.03,.015),T4(s*.56,.575,-2.112));A.add(rbox(.12,.07,.03,.012),T4(s*.62,.375,-2.20));
    for(const x of[.17,.47]){const c0=V(s*x,.70,-2.17),c1=V(s*x,.70,-2.27);cyl(B,c0,c1,.055,.098,1,26);cyl(L,c1,c1.clone().add(V(0,0,-.006)),.092,.090,1,26);C.add(new THREE.TorusGeometry(.094,.008,8,26),T4(s*x,.70,-2.272));B.box(.02,.1,.02,s*x,.63,-2.20)}
    // mirrors
    B.add(rbox(.115,.085,.08,.03),T4(s*.86,.995,-.42));B.box(.10,.02,.03,s*.79,.965,-.42);
    // side skirts, exhaust, tail
    B.add(rbox(.05,.10,1.72,.02),T4(s*.80,.205,-.01));RR.add(rbox(.36,.12,.03,.015),T4(s*.50,.735,2.118));A.add(rbox(.10,.12,.032,.012),T4(s*.725,.735,2.112))}
  B.add(rbox(1.58,.155,.14,.05),T4(0,.425,2.10));B.box(.64,.12,.02,0,.735,2.116,.8);PN.box(1.50,.46,.02,0,.66,2.100,1);I.box(1.4,.4,.02,0,.42,2.04,.7);cyl(C,V(-.46,.25,1.9),V(-.46,.25,2.2),.036,.036,1,16,false);
  // boot spoiler
  B.add(rbox(1.42,.028,.24,.012),T4(0,1.075,2.02,1,1,1,-.13));for(const s of[-1,1])B.box(.03,.14,.2,s*.6,1.0,2.0);
  // under-floor and wheel housings, so nothing shows through
  I.box(1.02,.02,4.0,0,.30,0,.5);for(const z of[-1.27,1.25])for(const s of[-1,1]){I.box(.02,.42,.80,s*.50,.50,z,.4);I.box(.26,.02,.70,s*.62,.695,z,.4);for(const q of[-.39,.39])I.box(.25,.40,.02,s*.62,.46,z+q,.4)}
  // mud flaps
  for(const s of[-1,1])B.box(.22,.22,.008,s*.735,.235,-.83,1.2);
  for(const[g,m]of[[PN,P(0xcbc9c3,.4,0,.8)],[B,black],[C,chrome],[L,lens],[RR,red],[A,amber],[I,blackin]]){const q=g.mesh(m);q.castShadow=true;ext.add(q)}
  // greenhouse
  const gh=new THREE.Group();out.greenhouse=gh;ext.add(gh);
  {const roof=new Geo(),RZ=[[-.05,1.292,.545],[.0,1.306,.553],[.2,1.322,.562],[.5,1.325,.562],[.75,1.314,.555],[.84,1.300,.548]],X=[-1,-.94,-.8,-.4,0,.4,.8,.94,1];for(const[z,y,w]of RZ)for(const x of X)roof.v(V(x*w,y-.030*Math.pow(Math.abs(x),6)-.012*x*x,z),up,0,0);
    for(let a=0;a<RZ.length-1;a++)for(let b=0;b<8;b++){const o=a*9+b;roof.q(o,o+9,o+10,o+1)}const g=roof.geo();g.computeVertexNormals();const m=new THREE.Mesh(g,paint);m.castShadow=true;gh.add(m);
    const pil=new Geo();for(const s of[-1,1]){const pr=(a,b,w1,w2,d)=>{const A0=V(...a),B0=V(...b);A0.x*=s;B0.x*=s;const m=[V(0,0,-w1/2),V(0,0,w1/2),V(0,0,w2/2),V(0,0,-w2/2)],q=[A0.clone().add(m[0]),A0.clone().add(m[1]),B0.clone().add(m[2]),B0.clone().add(m[3])];const n=V(s,.35,0).normalize();const i=q.map(p=>pil.v(p,n,0,0)),k=q.map(p=>pil.v(p.clone().add(V(-s*d,0,0)),V(-s,0,0),0,0));s>0?pil.q(i[0],i[3],i[2],i[1]):pil.q(...i);for(let e=0;e<4;e++){const f=(e+1)%4;s<0?pil.q(i[f],i[e],k[e],k[f]):pil.q(i[e],i[f],k[f],k[e])}};
      pr([.715,.92,-.60],[.548,1.288,-.02],.075,.06,.04);pr([.735,.92,.60],[.556,1.30,.56],.07,.05,.03);pr([.725,.92,1.16],[.550,1.29,.79],.30,.12,.04)}
    const pm=pil.mesh(paint);paint.side=THREE.DoubleSide;pm.castShadow=true;gh.add(pm);
    const gl=new Geo(),quad=(a,b,c,d)=>{const v=[a,b,c,d].map(p=>V(...p)),n=v[1].clone().sub(v[0]).cross(v[3].clone().sub(v[0])).normalize();gl.q(...v.map(p=>gl.v(p,n,0,0)))};
    quad([-.70,.925,-.60],[.70,.925,-.60],[.54,1.285,-.03],[-.54,1.285,-.03]);quad([.70,.94,1.20],[-.70,.94,1.20],[-.54,1.285,.84],[.54,1.285,.84]);for(const s of[-1,1]){const a=[s*.728,.93,-.56],b=[s*.728,.93,.57],c=[s*.555,1.285,.54],d=[s*.548,1.28,0],e=[s*.728,.93,.63],f=[s*.728,.93,1.05],h=[s*.55,1.28,.74],k=[s*.555,1.285,.58];s<0?(quad(a,b,c,d),quad(e,f,h,k)):(quad(b,a,d,c),quad(f,e,k,h))}
    const gm=new THREE.MeshPhysicalMaterial({color:0x0a1013,roughness:.05,metalness:0,transparent:true,opacity:.42,envMapIntensity:1.5,side:THREE.DoubleSide,vertexColors:true,depthWrite:false});const gq=gl.mesh(gm);gq.renderOrder=3;gh.add(gq);
    // crew and seats seen from outside
    const s0=new Geo(),h0=new Geo(),t0=new Geo();for(const x of[-.36,.36]){s0.add(rbox(.46,.70,.14,.05),T4(x,.78,.62,1,1,1,.2));s0.add(new THREE.SphereGeometry(1,14,10),T4(x,.80,.42,.21,.27,.15),1.2);h0.add(new THREE.SphereGeometry(.142,20,14),T4(x,1.13,.36,1,1.05,1.12));t0.add(new THREE.SphereGeometry(.1465,24,8,4.712-1.12,2.24,1.24,.60),T4(x,1.13,.36,1,1.05,1.12))}
    s0.box(1.36,.03,2.0,0,.52,.3,.6);s0.add(rbox(1.38,.30,.28,.05),T4(0,.78,-.40));for(const s of[-1,1]){cyl(s0,V(s*.62,.5,-.42),V(s*.52,1.24,.02),.02,.02,1.6);cyl(s0,V(s*.52,1.24,.02),V(s*.52,1.25,.78),.02,.02,1.6);cyl(s0,V(s*.52,1.25,.72),V(s*.60,.5,.80),.02,.02,1.6)}cyl(s0,V(-.52,1.25,.72),V(.52,1.25,.72),.02,.02,1.6);
    gh.add(s0.mesh(P(0x14161a,.9,0,.3)),h0.mesh(P(0xe4e2dc,.25,0,1)),t0.mesh(P(0x0b0c0e,.1,0,1.5)))}
  // door plates
  const plate=signTexture(512,384,(g,w,h)=>{g.fillStyle='#f3f1ea';g.fillRect(0,0,w,h);g.fillStyle='#131313';g.fillRect(0,0,w,84);g.fillStyle='#f3f1ea';g.font='800 50px "Barlow Condensed",Arial Narrow,sans-serif';g.textAlign='center';g.fillText('MANANNAN TROPHY 1983',w/2,60,w-30);g.fillStyle='#111';g.font='800 270px "Barlow Condensed",Arial Narrow,sans-serif';g.fillText('17',w/2,316);g.font='600 34px "Barlow Condensed",sans-serif';g.fillText('CORVANE 240R',w/2,366)});
  for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.50,.375),new THREE.MeshStandardMaterial({map:plate,roughness:.5,envMapIntensity:.5,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(s*.8085,.655,.10);m.rotation.y=s*Math.PI/2;ext.add(m)}
  // wheels
  out.wheels=[];{const ty=new THREE.LatheGeometry([[.205,-.095],[.245,-.108],[.285,-.105],[.303,-.09],[.310,-.07],[.311,0],[.310,.07],[.303,.09],[.285,.105],[.245,.108],[.205,.095]].map(p=>new THREE.Vector2(...p)),48);ty.rotateZ(Math.PI/2);
    const rim=new Geo();const lg=new THREE.LatheGeometry([[.205,-.098],[.212,-.09],[.195,-.075],[.185,.02],[.19,.098],[.21,.1]].map(p=>new THREE.Vector2(...p)),40);lg.rotateZ(Math.PI/2);rim.add(lg,new THREE.Matrix4(),.9);for(let i=0;i<8;i++){const a=i/8*6.2832;rim.add(rbox(.045,.15,.042,.014,2),new THREE.Matrix4().makeRotationX(a).multiply(T4(-.055,.125,0,1,1,1,0,0,-.10)))}
    const hub=new THREE.CylinderGeometry(.068,.075,.06,20);hub.rotateZ(Math.PI/2);rim.add(hub,T4(-.055,0,0));for(let i=0;i<4;i++){const a=i/4*6.28+.4,n=new THREE.CylinderGeometry(.009,.009,.02,8);n.rotateZ(Math.PI/2);rim.add(n,T4(-.09,Math.sin(a)*.045,Math.cos(a)*.045),.35)}
    const disc=new THREE.CylinderGeometry(.135,.135,.022,28);disc.rotateZ(Math.PI/2);
    const tm=new THREE.MeshStandardMaterial({color:0x121314,roughness:.93,envMapIntensity:.3}),rm=P(0xc9b26a,.42,.35,.8,{side:THREE.DoubleSide}),dm=new THREE.MeshStandardMaterial({color:0x59595b,roughness:.45,metalness:.8,envMapIntensity:.7});const rg=rim.geo();
    for(let i=0;i<4;i++){const g=new THREE.Group(),sp=new THREE.Group();const inner=new THREE.Group();inner.add(new THREE.Mesh(ty,tm),new THREE.Mesh(rg,rm));if(i%2)inner.rotation.y=Math.PI;sp.add(inner);const d=new THREE.Mesh(disc,dm);d.position.x=(i%2?-1:1)*.01;sp.add(d);g.add(sp);g.traverse(o=>o.castShadow=true);ext.add(g);out.wheels.push({g,sp})}}
  const bl=new THREE.MeshBasicMaterial({color:0xff2a14});out.brake=new THREE.Group();for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.17,.09),bl);m.position.set(s*.45,.735,2.136);out.brake.add(m)}ext.add(out.brake);
  {const m=new THREE.Mesh(new THREE.PlaneGeometry(3.4,6.0),new THREE.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{k:{value:1}},vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 p;uniform float k;void main(){vec2 d=max(abs(p)-vec2(.62,1.85),0.);float a=.90*exp(-dot(d,d)*13.);for(int i=0;i<4;i++){vec2 w=vec2(i<2?-.735:.735,mod(float(i),2.)<.5?1.27:-1.25);vec2 e=(p-w)/vec2(.17,.26);a=max(a,.96*exp(-dot(e,e)*1.1));}float ed=smoothstep(3.0,2.5,abs(p.y))*smoothstep(1.7,1.35,abs(p.x));gl_FragColor=vec4(.006,.007,.008,a*k*ed);}'}));m.rotation.x=-Math.PI/2;m.renderOrder=1;ext.add(m);out.shadow=m}
  out.cockpit=buildCockpit(M,out);return out}

// ----------------------------------------------------------------- cockpit
function buildCockpit(M,car){
  const G=new THREE.Group(),o={g:G},P=(c,ro,me=0,env=.5,x={})=>new THREE.MeshStandardMaterial({color:c,roughness:ro,metalness:me,envMapIntensity:env,vertexColors:true,...x});
  const cl=(c)=>new THREE.MeshStandardMaterial({color:c,map:M.cloth.map,normalMap:M.cloth.nrm,normalScale:new THREE.Vector2(1.1,1.1),roughness:.95,envMapIntensity:.35,vertexColors:true});
  const trim=P(0x1d1c1a,.82),trim2=P(0x121110,.94,0,.25),metal=P(0x9a9da0,.35,.8,.8),cage=P(0x1c1e20,.5,.2,.6),white=P(0xd9d7cf,.6),dkm=P(0x2a2c2e,.55,.3,.6);
  const D=new Geo(),H=new Geo(),W=new Geo(),C=new Geo(),MT=new Geo(),K=new Geo();
  // dash: a flat-topped slab, as plain as they came
  D.add(rbox(1.42,.035,.40,.015),T4(0,.905,-.44));D.add(rbox(1.40,.24,.10,.03),T4(0,.775,-.295,1,1,1,-.10));D.add(rbox(1.40,.05,.05,.024),T4(0,.898,-.262));D.add(rbox(.42,.20,.05,.03),T4(-.36,.80,-.232,1,1,1,-.12));D.add(rbox(.44,.17,.03,.012),T4(.0,.775,-.243,1,1,1,-.10),1.15);D.add(rbox(.5,.09,.18,.03),T4(.42,.655,-.32),.8);
  H.box(1.44,.7,.02,0,.38,-.42,.5);H.box(1.46,.02,1.9,0,.30,.4,.7);
  // tunnel and lever gaiter
  H.add(rbox(.26,.24,1.5,.06),T4(0,.40,.35),.9);
  // headliner, visors, header rail
  H.add(rbox(1.16,.03,1.0,.012),T4(0,1.276,.46),.8);H.add(rbox(1.14,.055,.07,.02),T4(0,1.262,-.005),.75);for(const s of[-1,1])H.add(rbox(.46,.125,.022,.01),T4(s*.31,1.218,.045,1,1,1,.42),1.0);H.add(rbox(.17,.05,.03,.014),T4(0,1.225,.03),1.3);
  // A-pillars, doors
  for(const s of[-1,1]){const a=V(s*.70,.90,-.60),b=V(s*.545,1.275,-.03);cyl(H,a,b,.032,.030,.8);cyl(C,V(s*.655,.35,-.36),V(s*.645,.90,-.40),.020,.020);cyl(C,V(s*.645,.90,-.40),V(s*.525,1.235,.03),.020,.020);cyl(C,V(s*.525,1.235,.03),V(s*.53,1.24,.95),.020,.020);
    H.add(rbox(.05,.62,1.5,.02),T4(s*.735,.60,.25),.8);H.add(rbox(.225,.035,1.82,.015),T4(s*.722,.944,.30),.9);H.box(.16,.02,.5,s*.72,.925,-.42,.8);D.add(rbox(.045,.10,.9,.02),T4(s*.70,.70,.28),1.1);cyl(C,V(s*.66,.42,-.34),V(s*.66,.70,.9),.018,.018)}
  cyl(C,V(-.525,1.235,.03),V(.525,1.235,.03),.020,.020);
  // switches with white label plates
  for(let i=0;i<6;i++){const x=-.105+i*.040;W.box(.030,.022,.004,x,.735,-.2225,1,-.10);cyl(MT,V(x,.762,-.226),V(x,.768+(i%3?0:.004),-.205),.004,.0055,1,8)}
  W.box(.024,.030,.005,-.142,.738,-.2225,.95,-.1);for(const x of[-.10,.13])cyl(K,V(x,.70,-.228),V(x,.70,-.212),.012,.011,1,14);
  // trip computer and clocks in front of the co-driver
  D.add(rbox(.20,.085,.09,.012),T4(.335,.838,-.235),1.5);D.add(rbox(.15,.062,.06,.01),T4(.36,.735,-.225),1.6);
  o.trip=signTexture(256,96,()=>{});o.trip.userData.last='';const led=new THREE.Mesh(new THREE.PlaneGeometry(.165,.055),new THREE.MeshBasicMaterial({map:o.trip}));led.position.set(.335,.840,-.189);G.add(led);
  {const t=signTexture(256,96,(g,w,h)=>{g.fillStyle='#d9d7cd';g.fillRect(0,0,w,h);for(let i=0;i<3;i++){g.fillStyle='#17181a';g.beginPath();g.arc(44+i*84,48,34,0,7);g.fill();g.fillStyle='#e9e7dd';g.beginPath();g.arc(44+i*84,48,29,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=3;for(let a=0;a<12;a++){const q=a/12*6.283;g.beginPath();g.moveTo(44+i*84+Math.cos(q)*23,48+Math.sin(q)*23);g.lineTo(44+i*84+Math.cos(q)*28,48+Math.sin(q)*28);g.stroke()}g.beginPath();g.moveTo(44+i*84,48);g.lineTo(44+i*84+15*Math.sin(i*2+1),48-20*Math.cos(i*2+1));g.stroke()}});const m=new THREE.Mesh(new THREE.PlaneGeometry(.135,.05),new THREE.MeshStandardMaterial({map:t,roughness:.4}));m.position.set(.36,.736,-.194);G.add(m)}
  // gauges
  const dial=(x,y,z,r,max,num,red,lab,tilt=-.12)=>{const t=signTexture(256,256,(g)=>{g.fillStyle='#0b0c0d';g.beginPath();g.arc(128,128,127,0,7);g.fill();g.translate(128,128);const A=v=>(-225+270*v/max)*Math.PI/180;if(red){g.strokeStyle='#d0321e';g.lineWidth=12;g.beginPath();g.arc(0,0,104,A(red),A(max));g.stroke()}g.strokeStyle='#eceae0';g.fillStyle='#eceae0';g.font='700 28px "Barlow Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';const st=max/num;for(let i=0;i<=num*2;i++){const a=A(i*st/2),q=i%2?96:88;g.lineWidth=i%2?3:6;g.beginPath();g.moveTo(Math.cos(a)*q,Math.sin(a)*q);g.lineTo(Math.cos(a)*112,Math.sin(a)*112);g.stroke();if(!(i%2)&&num<12)g.fillText(String(Math.round(i*st/2)),Math.cos(a)*68,Math.sin(a)*68)}g.font='600 20px "Barlow Condensed",sans-serif';g.fillText(lab,0,56)});
    const d=new THREE.Group();d.add(new THREE.Mesh(new THREE.CircleGeometry(r,36),new THREE.MeshStandardMaterial({map:t,roughness:.35,emissiveMap:t,emissive:0x555550,envMapIntensity:.6})));const ring=new THREE.Mesh(new THREE.TorusGeometry(r,r*.07,8,36),trim2);d.add(ring);const n=new THREE.Mesh(new THREE.PlaneGeometry(r*.06,r*.95),new THREE.MeshBasicMaterial({color:0xe8e2cf}));n.geometry.translate(0,r*.33,0);n.position.z=.004;d.add(n);d.position.set(x,y,z);d.rotation.x=tilt;G.add(d);return v=>{n.rotation.z=(135-270*clamp(v/max,0,1.03))*Math.PI/180}};
  o.rev=dial(-.415,.822,-.204,.052,9,9,7.5,'x1000');o.spd=dial(-.300,.822,-.204,.052,220,11,0,'km/h');const g1=dial(-.045,.812,-.226,.026,10,5,0,'OIL',-.1),g2=dial(.022,.812,-.226,.026,120,4,105,'°C',-.1);g1(6.2);g2(74);
  G.add(D.mesh(trim),H.mesh(trim2),W.mesh(white),C.mesh(cage),MT.mesh(metal),K.mesh(dkm));
  // ---- wheel
  const sw=new THREE.Group();sw.position.set(-.36,.775,-.085);sw.rotation.x=-.36;const SR=.172;const S=new Geo(),S2=new Geo();S.add(new THREE.TorusGeometry(SR,.0145,14,56),new THREE.Matrix4());for(const a of[0,Math.PI,-Math.PI/2]){S2.add(rbox(.145,.030,.006,.0028),new THREE.Matrix4().makeRotationZ(a).multiply(T4(.095,0,-.012,1,1,1,0,.10)),1)}S2.add(new THREE.CylinderGeometry(.036,.040,.02,26),T4(0,0,-.008,1,1,1,Math.PI/2));
  const rimM=P(0x141414,.78,0,.4),spk=P(0x3a3c3e,.45,.6,.7);const turn=new THREE.Group();turn.add(S.mesh(rimM),S2.mesh(spk));{const h=new THREE.Mesh(new THREE.CircleGeometry(.017,20),P(0xc9c7bd,.5));h.geometry.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(66).fill(1),3));h.position.z=.0032;turn.add(h)}sw.add(turn);G.add(sw);o.turn=turn;o.sw=sw;{const c=new Geo();cyl(c,V(-.36,.775,-.10),V(-.36,.72,-.27),.026,.03);G.add(c.mesh(trim2))}
  // ---- gear lever
  const lev=new THREE.Group();lev.position.set(-.02,.50,.10);{const l=new Geo();cyl(l,V(0,0,0),V(0,.20,-.015),.007,.006);G.add(lev);lev.add(l.mesh(metal));const k=new Geo();k.add(new THREE.SphereGeometry(.024,16,12),T4(0,.215,-.016));k.add(new THREE.CylinderGeometry(.018,.07,.09,18),T4(0,.03,0));lev.add(k.mesh(P(0x101112,.5)))}o.lev=lev;
  // ---- crew
  const red=new THREE.MeshStandardMaterial({color:0xd62a20,roughness:.9,envMapIntensity:.35,vertexColors:true,normalMap:M.cloth.nrm,normalScale:new THREE.Vector2(.5,.5)}),blue=cl(0x3458b0),grey=cl(0xc9c8c2),skin=P(0xc08a6c,.62,0,.4),redc=cl(0xb52a2a);
  // gloves: fingers wrapped round a bar lying along local x; wrist leaves along +z (towards the driver) and slightly down
  const glove=(mir)=>{const g=new Geo();const R=.0145+.0095,fr=.0098;for(let f=0;f<4;f++){const x=(f-1.5)*.0205;let pr=null;for(let k=0;k<=6;k++){const a=lerp(1.25,-2.7,k/6),q=V(x,Math.sin(a)*R*(k===0?1.5:1),Math.cos(a)*R*(k===0?1.35:1));const rr=fr*(f===3?.88:1)*(k>4?.93:1);g.add(new THREE.SphereGeometry(rr,10,8),T4(q.x,q.y,q.z),.8+.2*Math.sin(a*.5+1));if(pr)cyl(g,pr,q,rr,rr,.88,10,false);pr=q}g.add(new THREE.SphereGeometry(fr*1.12,10,8),T4(x,Math.sin(1.25)*R*1.5+.002,Math.cos(1.25)*R*1.4+.003))}
    // back of the hand, thumb, cuff
    g.add(rbox(.088,.030,.075,.0145),T4(0,.026,.050,1,1,1,.42));g.add(rbox(.078,.036,.05,.017),T4(0,.008,.082,1,1,1,.42));const t0=V(mir*.044,.012,.060),t1=V(mir*.052,.018,.026),t2=V(mir*.040,.022,-.004),t3=V(mir*.022,.018,-.018);cyl(g,t0,t1,.0145,.0125,.95,10);cyl(g,t1,t2,.0125,.0112,.95,10);cyl(g,t2,t3,.0112,.0095,.95,10);for(const[t,r]of[[t0,.0145],[t1,.0125],[t2,.0112],[t3,.0096]])g.add(new THREE.SphereGeometry(r,10,8),T4(t.x,t.y,t.z));
    cyl(g,V(0,-.002,.090),V(0,-.036,.150),.031,.037,1,18);g.add(new THREE.TorusGeometry(.037,.0045,8,20),T4(0,-.036,.150,1,1,1,.52),.8);const m=g.mesh(red);const G2=new THREE.Group();G2.add(m);return G2};
  o.hl=glove(1);o.hr=glove(-1);G.add(o.hl,o.hr);
  const limb=(r0,r1,mat)=>{const g=new THREE.CylinderGeometry(r1,r0,1,22,14,false),Q=g.attributes.position;for(let i=0;i<Q.count;i++){const y=Q.getY(i),k=1+.10*noise(y*9+r0*90,Math.atan2(Q.getX(i),Q.getZ(i))*1.4)+.05*noise(y*24,Q.getX(i)*50);Q.setX(i,Q.getX(i)*k);Q.setZ(i,Q.getZ(i)*k)}g.computeVertexNormals();g.translate(0,.5,0);const c=new Float32Array(Q.count*3).fill(1);g.setAttribute('color',new THREE.BufferAttribute(c,3));const m=new THREE.Mesh(g,mat);G.add(m);return m};
  const ball=(r,mat)=>{const g=new THREE.SphereGeometry(r,20,14);g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));const m=new THREE.Mesh(g,mat);G.add(m);return m};
  o.arms=[-1,1].map(s=>({s,sh:V(-.37+s*.175,.885,.42),u:limb(.062,.052,s<0?blue:blue),f:limb(.050,.036,blue),e:ball(.0525,blue),hand:s<0?o.hl:o.hr}));
  // legs, torsos, helmet edge
  const st=(a,b,r0,r1,m)=>{const q=limb(r0,r1,m);aim(q,a,b);return q};
  for(const s of[-1,1]){st(V(-.36+s*.09,.50,.42),V(-.36+s*.13,.60,-.02),.088,.066,blue);const k=ball(.068,blue);k.position.set(-.36+s*.13,.60,-.02);st(V(-.36+s*.13,.60,-.02),V(-.36+s*.09,.34,-.36),.064,.05,blue);
    st(V(.38+s*.09,.48,.42),V(.38+s*.10,.565,-.02),.086,.066,blue);const k2=ball(.068,blue);k2.position.set(.38+s*.10,.565,-.02);st(V(.38+s*.10,.565,-.02),V(.38+s*.09,.33,-.38),.064,.05,blue)}
  {const g=new Geo();g.add(new THREE.SphereGeometry(1,26,20),T4(-.40,.80,.475,.205,.27,.125));const m=g.mesh(grey);G.add(m);for(const s of[-1,1]){const q=ball(.070,grey);q.position.set(-.37+s*.165,.90,.43)}}
  o.helm=new THREE.Group();{const g=new Geo();g.add(new THREE.SphereGeometry(.150,34,24),T4(0,0,0,1,1.04,1.12));const m=g.mesh(P(0xe9e7e0,.22,0,.9));o.helm.add(m);const v=new Geo();v.add(rbox(.255,.10,.12,.04),T4(0,.0,-.112));v.add(new THREE.CylinderGeometry(.04,.04,.31,22),T4(0,-.02,.01,1,1,1,0,0,Math.PI/2));o.helm.add(v.mesh(P(0x121315,.35)));o.helm.position.set(-.40,1.125,.36);G.add(o.helm)}
  // ---- pace notes
  const book=new THREE.Group();book.position.set(.375,.665,.115);book.rotation.set(-.98,.0,-.10,'YXZ');o.book=book;{
    o.page=signTexture(512,680,()=>{});const pg=new THREE.Mesh(new THREE.PlaneGeometry(.175,.232,6,6),new THREE.MeshStandardMaterial({map:o.page,roughness:.9,envMapIntensity:.5}));{const q=pg.geometry.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,.012*Math.sin((q.getX(i)/.175+.5)*2.6)+.004*Math.sin(q.getY(i)*20));pg.geometry.computeVertexNormals()}
    const b=new Geo();b.add(rbox(.180,.238,.010,.003),T4(0,0,-.010),1);book.add(pg,b.mesh(white));const w=new Geo();for(let i=0;i<17;i++)w.add(new THREE.TorusGeometry(.0085,.0014,6,14),T4(-.090,-.108+i*.0135,0,1,1,1,Math.PI/2+.12));book.add(w.mesh(trim2));
    // the co-driver's bare hands holding it
    const hand=(m)=>{const g=new Geo();for(let f=0;f<4;f++){const y=-.028+f*.020;cyl(g,V(m*.058,y,-.018),V(m*.020,y+.004,-.020),.0098,.0088,.95,10);g.add(new THREE.SphereGeometry(.0088,9,7),T4(m*.020,y+.004,-.020))}g.add(rbox(.050,.088,.030,.0145),T4(m*.072,-.004,-.012,1,1,1,0,0,m*.12));const a=V(m*.074,-.022,.004),b2=V(m*.050,.012,.018),c=V(m*.026,.030,.016);cyl(g,a,b2,.0135,.0115,1,10);cyl(g,b2,c,.0115,.0095,1,10);for(const[t,r]of[[a,.0135],[b2,.0115],[c,.0097]])g.add(new THREE.SphereGeometry(r,10,8),T4(t.x,t.y,t.z));cyl(g,V(m*.078,-.036,-.012),V(m*.098,-.098,-.018),.024,.029,1,16);const q=g.mesh(skin);return q};
    const R=hand(1),L=hand(-1);R.position.set(.032,-.030,0);L.position.set(-.028,-.088,0);book.add(R,L);const sl=new Geo();cyl(sl,V(.118,-.118,-.018),V(.23,-.33,.03),.040,.056,1,18);cyl(sl,V(-.112,-.182,-.018),V(-.19,-.33,.05),.036,.05,1,18);book.add(sl.mesh(redc));G.add(book)}
  // ---- windscreen: dirt, a ghost of the dash, rain
  {const g=new THREE.BufferGeometry();const N=16,p=[],u=[],id=[];for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const a=i/N*2-1,b=j/N,w=lerp(.70,.545,b);p.push(a*w,lerp(.925,1.272,b),lerp(-.60,-.045,b)-.05*(1-a*a));u.push(i/N,b);if(i<N&&j<N){const o=i+j*(N+1);id.push(o,o+1,o+N+2,o,o+N+2,o+N+1)}}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(id);
    const m=o.screen=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:{value:0},rain:{value:0},wipe:{value:0},crack:{value:0},sky:{value:new THREE.Color(1,1,1)},tN:{value:M.noise.map},sp:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec2 u;uniform float t,rain,wipe,crack,sp;uniform vec3 sky;uniform sampler2D tN;
       float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
       vec2 drops(vec2 q,float n,float life,float keep){vec2 g=q*vec2(n*1.9,n),id=floor(g);float ph=h(id+3.3),k=t/life+ph;float cy=floor(k),f=fract(k);vec2 o=vec2(h(id+cy*7.1),h(id+cy*3.7+9.));vec2 d=fract(g)-(.25+.5*o);float r=(.10+.20*h(id+cy))*smoothstep(0.,.06,f)*step(h(id+cy*1.7),keep);d.y*=.8;float l=length(d)/max(r,.001);return vec2(smoothstep(1.,.75,l),d.y/max(r,.001));}
       void main(){vec4 n=texture2D(tN,u*vec2(1.2,.7));float a=.020+.05*smoothstep(.5,.75,n.r)+.09*smoothstep(.10,.0,u.y)+.05*smoothstep(.0,.05,u.x)*smoothstep(.10,.05,u.x);
        // arcs left by the wipers
        float arc=0.,clr=0.;for(int i=0;i<2;i++){vec2 c=vec2(i==0?.20:.62,-.04);vec2 d=(u-c)*vec2(1.28,.66);float R=length(d),A=atan(d.y,-d.x);if(R>.10&&R<.56&&A>.10&&A<2.75){float w=wipe*2.65+.08;arc=max(arc,smoothstep(.02,.0,abs(R-.55))*.035);clr=max(clr,1.);}}
        vec3 col=sky*.8;a+=arc;
        if(rain>0.){float cyc=fract(t*.95);float since=clr>.5?cyc*1.05:3.;vec2 s=vec2(0);float keep=rain*mix(1.,clamp(since*.9,.05,1.),clr);s=max(s,drops(u,16.,1.9,keep*.75));s=max(s,drops(u+.37,30.,1.3,keep*.7));vec2 s2=drops(u+.11,52.,.9,keep*.6);s=s2.x>s.x?s2:s;
          float rim=s.x*(.16+.5*smoothstep(-.1,-.9,s.y));col=mix(col,mix(vec3(.02),sky*1.15,smoothstep(.35,-.8,s.y)),s.x);a=max(a,rim+.10*s.x);a+=rain*.03*(1.-clr*.7);}
        if(crack>0.){vec2 c=vec2(.66,.34),d=(u-c)*vec2(1.7,1.);float an=atan(d.y,d.x),r=length(d);float cr=0.;for(int i=0;i<9;i++){float b=float(i)*.698+h(vec2(float(i),2.))*.5-3.14;float da=abs(an-b-(texture2D(tN,vec2(r*2.,float(i)*.13)).r-.5)*.35);cr=max(cr,smoothstep(.010/max(r,.06),.0,da)*step(r,crack*(.25+.6*h(vec2(float(i),5.)))));}cr=max(cr,smoothstep(.006,.0,abs(r-.05-.01*sin(an*5.)))*.8);col=mix(col,sky*1.2,cr);a=max(a,cr*.55);}
        gl_FragColor=vec4(col,clamp(a,0.,.9));}`});
    const q=new THREE.Mesh(g,m);q.renderOrder=5;G.add(q)}
  // wipers live outside, on the cowl
  o.wip=[-.42,.17].map(x=>{const g=new THREE.Group();g.position.set(x,.925,-.665);const w=new Geo();cyl(w,V(0,0,0),V(.40,.012,.0),.006,.004);w.box(.44,.012,.010,.28,.004,.004,.6);const m=w.mesh(P(0x0a0b0c,.6));g.add(m);G.add(g);const inc=new THREE.Quaternion().setFromAxisAngle(V(1,0,0),-1.02);g.userData={inc,m};g.quaternion.copy(inc);return g});
  // the cabin is lit through its windows: darker low down and on faces turned away from the glass
  o.inv={value:new THREE.Matrix4()};const seen=new Set();
  G.traverse(q=>{if(!q.isMesh)return;q.castShadow=false;q.receiveShadow=false;const m=q.material;if(!m.isMeshStandardMaterial||seen.has(m))return;seen.add(m);m.onBeforeCompile=s=>{s.uniforms.cInv=o.inv;s.vertexShader='uniform mat4 cInv;varying vec3 cP,cN;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ncP=(cInv*modelMatrix*vec4(transformed,1.)).xyz;cN=mat3(cInv)*mat3(modelMatrix)*objectNormal;');
    s.fragmentShader='varying vec3 cP,cN;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`{vec3 n=normalize(cN);float k=.30+.62*max(0.,-n.z)+.34*max(0.,n.y)+.30*abs(n.x);float hgt=mix(.22,1.,smoothstep(.42,.90,cP.y))*mix(1.,.45,smoothstep(1.16,1.27,cP.y));float inb=smoothstep(-.62,-.45,cP.z);outgoingLight*=mix(1.,k*hgt*1.18,inb);}
     #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'cab'+(m.map?1:0)+(m.normalMap?1:0)});
  o.pose={shift:0,l:V(),r:V()};o.lean=0;o.steerVis=0;
  const tmp=V(),el=V(),ax=V();
  o.update=(c,dt,st)=>{ // c: car state, st: {rain,time,trip}
    const tq=1-Math.exp(-dt*22);const ang=clamp(c.steer*7.2,-3.6,3.6);o.steerVis+=(ang-o.steerVis)*tq;const a=o.steerVis;turn.rotation.z=-a;
    o.rev(c.rpm/1000);o.spd(Math.abs(c.speed)*3.6);
    // hands: hold near ten-to-three, move with the rim, slide back once the wheel is well over
    const sh=c.shift>0||st.shiftHold>0?1:0;o.pose.shift+=(sh-o.pose.shift)*(1-Math.exp(-dt*(sh?26:13)));const s=smooth(0,1,o.pose.shift);
    const lim=(v)=>1.25*Math.tanh(v/1.25);
    const place=(arm,base)=>{const th=base-(arm.s<0?lim(a):lim(a)),p=tmp.set(Math.cos(th)*SR,Math.sin(th)*SR,0).applyQuaternion(sw.quaternion).add(sw.position);const H=arm.hand;H.position.copy(p);
      const tang=V(-Math.sin(th),Math.cos(th),0).applyQuaternion(sw.quaternion),rad=V(Math.cos(th),Math.sin(th),0).applyQuaternion(sw.quaternion);
      // bar axis = tangent, wrist towards the driver and outwards
      const z=V(0,0,1).applyQuaternion(sw.quaternion).multiplyScalar(.80).addScaledVector(rad,.62).addScaledVector(up,-.12).normalize();const x=tang.clone().multiplyScalar(arm.s<0?-1:1);if(arm.s<0)x.negate();x.addScaledVector(z,-x.dot(z)).normalize();const y=z.clone().cross(x);if(y.dot(rad)<0){x.negate();y.negate()}H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z))};
    place(o.arms[0],Math.PI-.10);place(o.arms[1],.06);
    // gear change: right hand to the lever and back
    const gx=[0,-1,-1,0,0,1][Math.max(0,c.gear)]*.028,gz=(c.gear===-1?1:c.gear%2?-1:1)*.040;lev.rotation.z+=(-gx*4.5-lev.rotation.z)*(1-Math.exp(-dt*28));lev.rotation.x+=(gz*4.2-lev.rotation.x)*(1-Math.exp(-dt*28));
    if(s>.001){const H=o.arms[1].hand;tmp.set(0,.232,-.012).applyEuler(lev.rotation).add(lev.position);H.position.lerp(tmp,s);H.quaternion.slerp(_kn,s);H.position.z+=.03*Math.sin(s*3.14)}
    for(const A of o.arms){const w=tmp.set(0,-.036,.150).applyQuaternion(A.hand.quaternion).add(A.hand.position).clone();const L1=.285,L2=.235;ax.subVectors(w,A.sh);let d=ax.length();const dd=Math.min(d,(L1+L2)*.999);ax.normalize();const h=Math.acos(clamp((L1*L1+dd*dd-L2*L2)/(2*L1*dd),-1,1));const pole=V(A.s*.75,-1,.15);pole.addScaledVector(ax,-pole.dot(ax)).normalize();el.copy(A.sh).addScaledVector(ax,Math.cos(h)*L1).addScaledVector(pole,Math.sin(h)*L1);aim(A.u,A.sh,el);aim(A.f,el,w);A.e.position.copy(el)}
    // bodies sway with the car
    o.lean+=(clamp(-c.lat*.0045,-.05,.05)-o.lean)*(1-Math.exp(-dt*6));o.helm.position.x=-.40+o.lean;o.helm.rotation.y=clamp(-c.steer*.7,-.35,.35);o.helm.rotation.z=-o.lean*1.5;book.position.x=.375+o.lean*.8;book.position.y=.665+st.jolt*.006;book.rotation.x=-.98+st.jolt*.03;
    const ra=st.rain;let wa=0;if(ra>0){const f=(st.time*.95)%1;wa=f<.5?smooth(0,.5,f):1-smooth(.5,1,f)}o.screen.uniforms.t.value=st.time;o.screen.uniforms.rain.value=ra;o.screen.uniforms.wipe.value=wa;
    for(const w of o.wip)w.userData.m.rotation.z=wa*2.2;
    const tr=(Math.max(0,st.trip)/1000).toFixed(2);if(tr!==o.trip.userData.last){o.trip.userData.last=tr;const g=o.trip.userData.g;g.fillStyle='#120403';g.fillRect(0,0,256,96);g.fillStyle='#ff3b22';g.font='700 78px "Barlow Condensed",monospace';g.textAlign='right';g.textBaseline='middle';g.fillText(tr.padStart(5,'0'),236,52);o.trip.needsUpdate=true}};
  o.writeNotes=(notes,cur)=>{const g=o.page.userData.g;g.setTransform(1,0,0,1,0,0);g.fillStyle='#f4f2ea';g.fillRect(0,0,512,680);g.strokeStyle='rgba(90,130,170,.35)';g.lineWidth=2;for(let y=64;y<680;y+=62){g.beginPath();g.moveTo(0,y);g.lineTo(512,y);g.stroke()}const p=Math.floor(cur/9)*9;g.font='700 54px Caveat,"Segoe Print","Bradley Hand",cursive';g.textBaseline='alphabetic';
    for(let i=p;i<Math.min(notes.length,p+10);i++){const q=notes[i],y=54+(i-p)*62;g.fillStyle=q.t==='gate'?'#b3201a':'#1c2a55';g.save();g.translate(74+((i*37)%17),y);g.rotate(((i*53)%7-3)*.006);const s=(q.dist?q.dist+'  ':'')+q.pen;g.fillText(s,0,0);if(q.t==='gate'){g.strokeStyle='#b3201a';g.lineWidth=4;g.beginPath();g.moveTo(-6,10);g.lineTo(g.measureText(s).width+8,7);g.stroke()}g.restore();if(i<cur){g.strokeStyle='rgba(28,42,85,.55)';g.lineWidth=3;g.beginPath();g.moveTo(66,y-16);g.lineTo(100+g.measureText(s).width,y-20);g.stroke()}}
    o.page.needsUpdate=true};
  const _kn=new THREE.Quaternion().setFromEuler(new THREE.Euler(.35,.35,0));
  return o}
const _d=V();
function aim(m,a,b){_d.subVectors(b,a);const l=_d.length();m.position.copy(a);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(up,_d.multiplyScalar(1/l))}

export function dent(car,P,n,k){ // push body panels in around a hit; P,n in car space
  const g=car.body.geometry,p=g.attributes.position,R=.42;let c=0;for(let i=0;i<p.count;i++){const dx=p.getX(i)-P.x,dy=p.getY(i)-P.y,dz=p.getZ(i)-P.z,d=Math.sqrt(dx*dx+dy*dy*.6+dz*dz);if(d>R)continue;const j=i*3,ox=p.getX(i)-car.rest[j],oz=p.getZ(i)-car.rest[j+2];if(Math.hypot(ox,oz)>.13)continue;const f=(1-d/R)**1.5*k*(.7+.6*noise(p.getZ(i)*9,p.getY(i)*11));p.setXYZ(i,p.getX(i)+n.x*f,p.getY(i)-Math.abs(f)*.15,p.getZ(i)+n.z*f);c++}
  if(c){p.needsUpdate=true;g.computeVertexNormals()}}
export function undent(car){const p=car.body.geometry.attributes.position;p.array.set(car.rest);p.needsUpdate=true;car.body.geometry.computeVertexNormals()}
