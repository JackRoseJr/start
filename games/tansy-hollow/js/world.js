// The hollow: land, water, paths, plants, buildings, and what blocks your way.
import {T,Geo,rng,clamp,lerp,smooth,noise,fbm,segDist,mat,cyl,sph,rbox,tube,leaf,cone,box,ico} from './util.js';
import {U,M,V,col,patch,leafMat,crown,day} from './gfx.js';
import * as Mo from './models.js';
const PI=Math.PI;
export const X0=-124,Z0=-114,GW=248,GD=224;                // land grid, one metre per cell
export const FIELD={x:-46,z:0,w:26,h:18},WATER=-.72,BOUND={x0:-72,x1:82,z0:-64,z1:70};
export const riverX=z=>22+5*Math.sin(z*.05)+2*Math.sin(z*.13+1);
const LAKE=[33,56,17,12],BR={x0:15.6,x1:30.6,z:-2,w:3.2,arch:1.05},DOCK={x:9.5,z:55,len:10,w:2.2,y:.02},OAK=[-3,-50];
export {BR,DOCK,OAK,LAKE};
// indoors the same functions answer for the room you are in. Rooms are built far to the east of the hollow
export const ROOM={on:null,solids:[],b:[0,0,1,1]};export const ORCH=[68,47],MINE=[62,-52.6];
// ---- paths double as the walking routes of the townsfolk
export const N={home:[-38.3,-3.4],mail:[-31,-2.5],gate:[-17,-2.5],coop:[-11,-4],barn:[-2.5,-3.2],cross:[9,-2.2],bw:[15.4,-2],be:[30.8,-2],plazaW:[43,-2],plaza:[50,-1.2],plazaN:[50,-6],shop:[42,-7.4],forge:[58,-7.6],square:[53.5,2.6],plazaE:[59,-1],wagon:[66,.8],hall:[49.9,-8.6],stable:[-46,-5],milestone:[73.2,-26.6],
  bakeE:[51,8],bake:[45.6,19.2],road:[52,20.5],ranch:[62,18.4],ranchE:[69,19],n1:[66,-12],n2:[68,-26],quarry:[62,-41],o1:[8,-16],o2:[4.5,-30],o3:[-1,-40],oak:[-2.5,-44.4],s1:[9.5,16],s2:[6,34],dock:[8,54.5],shack:[1.8,48.6],w1:[-17.5,21],w2:[-25,31],hut:[-39,39.4],woods:[-54,30],hutS:[-32,44],or1:[70,29],orch:[68,37.6],obs:[68,45.4]};
export const EDGES=[['home','mail'],['mail','gate'],['gate','coop'],['coop','barn'],['barn','cross'],['cross','bw'],['bw','be'],['be','plazaW'],['plazaW','plaza'],['plazaW','shop'],['shop','plazaN'],['plazaN','hall'],['home','stable'],['n2','milestone'],['plazaN','plaza'],['plazaN','forge'],['plaza','plazaE'],['plaza','square'],['square','plazaE'],['plazaE','forge'],['plazaE','wagon'],['square','bakeE'],['bakeE','road'],['bake','road'],['road','ranch'],['ranch','ranchE'],['forge','n1'],['n1','n2'],['n2','quarry'],['cross','o1'],['o1','o2'],['o2','o3'],['o3','oak'],['cross','s1'],['s1','s2'],['s2','dock'],['s2','shack'],['shack','dock'],['gate','w1'],['w1','w2'],['w2','hut'],['hut','woods'],['hut','hutS'],['ranchE','or1'],['or1','orch'],['orch','obs']];
export function route(a,b){const D={[a]:0},P={},Q=new Set(Object.keys(N));while(Q.size){let u=null;for(const k of Q)if(D[k]!==undefined&&(u===null||D[k]<D[u]))u=k;if(u===null||u===b)break;Q.delete(u);for(const[p,q]of EDGES)for(const[s,t]of[[p,q],[q,p]])if(s===u){const d=D[u]+Math.hypot(N[s][0]-N[t][0],N[s][1]-N[t][1]);if(D[t]===undefined||d<D[t]){D[t]=d;P[t]=u}}}const o=[b];while(o[0]!==a&&P[o[0]])o.unshift(P[o[0]]);return o}
export const nearNode=(x,z)=>Object.keys(N).reduce((b,k)=>Math.hypot(N[k][0]-x,N[k][1]-z)<Math.hypot(N[b][0]-x,N[b][1]-z)?k:b,'plaza');

// ---- shape of the land
const rectD=(x,z,a,b,c,d)=>Math.hypot(Math.max(a-x,0,x-c),Math.max(b-z,0,z-d));
const lakeD=(x,z)=>{const a=Math.atan2(z-LAKE[1],x-LAKE[0]),w=1+.1*Math.sin(a*3+1)+.05*Math.sin(a*5);return(Math.hypot((x-LAKE[0])/LAKE[2],(z-LAKE[1])/LAKE[3])/w-1)*LAKE[3]};
const flat=(x,z)=>Math.min(rectD(x,z,-49,-14,5,20),rectD(x,z,36,-18,72,26),Math.max(0,Math.hypot(x+41,z-35)-8),Math.max(0,Math.hypot(x-1,z-46)-6),Math.max(0,Math.hypot(x-62,z+44)-9),Math.max(0,Math.hypot(x-ORCH[0],z-ORCH[1])-12.5),Math.max(0,Math.hypot(x+60,z-20)-5),Math.max(0,Math.hypot(x-73,z+27)-3));
function landH(x,z){let h=(fbm(x*.045+3,z*.045+8,3)-.45)*2.6*smooth(0,14,flat(x,z));
  const od=Math.hypot(x-OAK[0],(z-OAK[1])*1.1);h+=5.2*smooth(20,4.5,od);
  const e=rectD(x,z,BOUND.x0+2,BOUND.z0+2,BOUND.x1-2,BOUND.z1-2);h+=smooth(0,34,e)*(8+fbm(x*.04,z*.04,4)*17)+smooth(0,7,e)*1.8;
  h+=smooth(12,0,rectD(x,z,48,-66,78,-54))*5*(.6+noise(x*.3,z*.3)*.8);
  const rd=Math.abs(x-riverX(z))-3.5,ld=lakeD(x,z),wd=Math.min(rd,ld);h=lerp(-2.1-.5*noise(x*.2,z*.2),h,smooth(-2.2,3.4,wd));if(wd<3.4&&wd>-1)h=Math.min(h,Math.max(h*.6,-.2));return wd>3.4?Math.max(h,-.4):h}
const HG=new Float32Array((GW+1)*(GD+1));for(let j=0;j<=GD;j++)for(let i=0;i<=GW;i++)HG[j*(GW+1)+i]=landH(X0+i,Z0+j);
export function height(x,z){if(x>500)return ROOM.h?ROOM.h(x,z):0;const u=clamp(x-X0,0,GW-.001),v=clamp(z-Z0,0,GD-.001),i=u|0,j=v|0,a=u-i,b=v-j,w=GW+1,q=j*w+i;return a+b<1?HG[q]+(HG[q+1]-HG[q])*a+(HG[q+w]-HG[q])*b:HG[q+w+1]+(HG[q+w]-HG[q+w+1])*(1-a)+(HG[q+1]-HG[q+w+1])*(1-b)}
export const bridgeAt=(x,z)=>onBridge(x,z);const onBridge=(x,z)=>x>BR.x0&&x<BR.x1&&Math.abs(z-BR.z)<BR.w/2-.12,onDock=(x,z)=>x>DOCK.x-.3&&x<DOCK.x+DOCK.len-.1&&Math.abs(z-DOCK.z)<DOCK.w/2-.08;
export function ground(x,z){const h=height(x,z);if(onBridge(x,z))return Math.max(h,Math.sin((x-BR.x0)/(BR.x1-BR.x0)*PI)*BR.arch+.03);if(onDock(x,z))return Math.max(h,DOCK.y+.05);return h}
export const wet=(x,z)=>height(x,z)<WATER+.1&&!onBridge(x,z)&&!onDock(x,z);
export const waterKind=(x,z)=>x>500?(ROOM.sea&&ROOM.sea(x,z)?'s':null):height(x,z)<WATER-.1?(lakeD(x,z)<1?'l':'r'):null;
export const inField=(x,z)=>x>=FIELD.x&&x<FIELD.x+FIELD.w&&z>=FIELD.z&&z<FIELD.z+FIELD.h;
const pathD=(x,z)=>{let d=1e9;for(const[a,b]of EDGES){if(a==='bw'&&b==='be')continue;const A=N[a],B=N[b];if(Math.min(A[0],B[0])-6>x||Math.max(A[0],B[0])+6<x||Math.min(A[1],B[1])-6>z||Math.max(A[1],B[1])+6<z)continue;d=Math.min(d,segDist(x,z,A[0],A[1],B[0],B[1]))}return d};

// ---- colliders: circles {x,z,r} and boxes {x0,z0,x1,z1}
export const solids=[];const circ=(x,z,r,o)=>{const s={x,z,r,...o};solids.push(s);return s},rect=(x0,z0,x1,z1,o)=>{const s={x0,z0,x1,z1,...o};solids.push(s);return s};
export function collide(p,r=.3){const L=p.x>500?ROOM.solids:solids,B=ROOM.b; // p: {x,z}, pushed out of whatever it overlaps
  for(let k=0;k<2;k++)for(const s of L){if(s.off)continue;if(s.r!==undefined){const dx=p.x-s.x,dz=p.z-s.z,d=dx*dx+dz*dz,m=s.r+r;if(d<m*m&&d>1e-6){const q=Math.sqrt(d);p.x=s.x+dx/q*m;p.z=s.z+dz/q*m}}
    else if(p.x>s.x0-r&&p.x<s.x1+r&&p.z>s.z0-r&&p.z<s.z1+r){const a=p.x-(s.x0-r),b=s.x1+r-p.x,c=p.z-(s.z0-r),d=s.z1+r-p.z,m=Math.min(a,b,c,d);if(m===a)p.x-=a;else if(m===b)p.x+=b;else if(m===c)p.z-=c;else p.z+=d}}
  if(p.x>500){p.x=clamp(p.x,B[0]+r,B[2]-r);p.z=clamp(p.z,B[1]+r,B[3]-.05)}else{p.x=clamp(p.x,BOUND.x0,BOUND.x1);p.z=clamp(p.z,BOUND.z0,BOUND.z1)}}

// ---- places things stand. name:[model,x,z,yaw, half width, half depth]
export const PLACES={house:['house',-38,-9,0,3.2,2.5],shop:['shop',42,-11.6,0,3.5,2.6],forge:['forge',57.2,-12,0,2.8,2.6],bakery:['bakery',44,15,0,3.3,2.5],ranch:['ranch',62.4,13.6,0,3.5,2.6],cottage:['cottage',.8,44.6,0,2.4,2.1],hut:['hut',-39,35,0,2.2,2],wagon:['wagon',66.5,-2.4,0,2.1,1.2],coop:['coop',-11,-8,0,1.9,1.5],barn:['barn',-2.4,-9.4,0,3.5,3],green:['green',-23.4,-9.8,0,3.1,2.4],obs:['obs',68,51,0,2.4,2.4],hall:['hall',49.9,-13.4,0,2.8,2.4],stable:['stable',-46.4,-8.8,0,2,1.8]};
export const DOORS={house:[-38.3,-5.0],shop:[42,-8.4],forge:[55.8,-8.9],bakery:[45.6,18],ranch:[62.2,16.8],cottage:[1.7,47.5],hut:[-39,37.8],wagon:[67.35,-.6],coop:[-11.7,-5.5],barn:[-2.4,-5.7],green:[-23.4,-6.7],obs:[68,54.2],mine:[62,-50.9],hall:[49.9,-10],stable:[-45.9,-6.4]};
export const PASTURE={x0:-14.5,z0:1,x1:4.5,z1:13.5};
export const SPOTS={mail:[-34.4,-4.3],ship:[-32.2,-6.2],board:[55.4,-5.6],well:[50,-1.2],coopSite:[-11,-6],barnSite:[-2.4,-5.4]};

const GLASS=new T.MeshStandardMaterial({color:'#dff4ee',transparent:true,opacity:.24,roughness:.1,side:T.DoubleSide,depthWrite:false});
export const MILE=[73.6,-27.2];
export class World{
  constructor(top){this.scene=new T.Group();top.add(this.scene);this.lamps=[];this.trees=[];this.benches=[];this.moving=[]}
  async build(step){const s=this.scene;await step('Shaping the hills');this.mask();this.land();this.water();
    await step('Raising the village');this.village();await step('Planting the forest');this.forest();await step('Growing the grass');this.grass();this.flowers();this.oak();this.far();}
  mask(){const S=4,w=GW*S,h=GD*S,d=new Uint8Array(w*h*4);this.mw=w;this.mh=h;this.md=d;this.ms=S;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=X0+i/S,z=Z0+j/S,q=(j*w+i)*4;if(x<BOUND.x0-12||x>BOUND.x1+12||z<BOUND.z0-12||z>BOUND.z1+12)continue;
      const n=noise(x*.9,z*.9)*.5+noise(x*2.3,z*2.3)*.3;let p=smooth(1.75,.75,pathD(x,z)+n-.35);
      p=Math.max(p,smooth(8.4,7,Math.hypot(x-50,(z+1.2)*1.08)+n));p=Math.max(p,smooth(1,0,rectD(x,z,-41,-6,-31,-3.4)+n-.4)*.9,smooth(3,1,Math.hypot(x-62,z+45)*.35+n)*.9,smooth(2.2,.6,Math.hypot(x+2.5,z+44.5)*.6+n*.6));
      d[q]=p*255;const f=rectD(x,z,FIELD.x,FIELD.z,FIELD.x+FIELD.w,FIELD.z+FIELD.h);d[q+1]=smooth(.9,.0,f+n*.8-.25)*255;
      const wd=Math.min(Math.abs(x-riverX(z))-3.5,lakeD(x,z));d[q+2]=smooth(2.6,.6,wd+n*1.3)*255;
      let bl=0;for(const k in PLACES){const b=PLACES[k];if(k==='coop'||k==='barn'||k==='green'||k==='stable')continue;bl=Math.max(bl,smooth(.7,0,rectD(x,z,b[1]-b[4],b[2]-b[5],b[1]+b[4],b[2]+b[5])))}d[q+3]=bl*255}
    const t=new T.DataTexture(d,w,h);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;U.uMask.value=t;
    const fd=new Uint8Array(FIELD.w*FIELD.h*4);this.fd=fd;const ft=new T.DataTexture(fd,FIELD.w,FIELD.h);ft.needsUpdate=true;U.uField.value=ft}
  maskAt(x,z,c){const i=(x-X0)*this.ms|0,j=(z-Z0)*this.ms|0;return i<0||j<0||i>=this.mw||j>=this.mh?0:this.md[(j*this.mw+i)*4+c]/255}
  land(){const n=(GW+1)*(GD+1),p=new Float32Array(n*3),N3=new Float32Array(n*3),idx=[];const v=V();for(let j=0;j<=GD;j++)for(let i=0;i<=GW;i++){const q=j*(GW+1)+i;p[q*3]=X0+i;p[q*3+1]=HG[q];p[q*3+2]=Z0+j;const g=(a,b)=>HG[clamp(j+b,0,GD)*(GW+1)+clamp(i+a,0,GW)];v.set(g(-1,0)-g(1,0),2,g(0,-1)-g(0,1)).normalize();v.toArray(N3,q*3);if(i<GW&&j<GD){const w=GW+1;idx.push(q,q+w,q+1,q+1,q+w,q+w+1)}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(N3,3));g.setIndex(idx);
    const m=new T.MeshStandardMaterial({roughness:.95});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='varying vec3 vP,vN3;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vN3=normal;');
      s.fragmentShader=`varying vec3 vP,vN3;uniform sampler2D uNoise,uMask;uniform vec3 uGA,uGB;uniform float uSnow,uWet;\n`+s.fragmentShader.replace('#include <color_fragment>',`
      vec2 q=vP.xz;vec4 a=texture2D(uNoise,q*.021),b=texture2D(uNoise,q*.093),c=texture2D(uNoise,q*.41);vec4 mk=texture2D(uMask,(q-vec2(${X0}.,${Z0}.))/vec2(${GW}.,${GD}.));
      float dt=c.b*.6+b.g*.4;vec3 gr=mix(uGB,uGA,clamp(a.r*.75+b.r*.35,0.,1.))*mix(.62,.92,dt);
      vec3 dirt=mix(vec3(.36,.235,.135),vec3(.60,.43,.265),clamp(b.g*.7+c.a*.45,0.,1.));float peb=smoothstep(.72,.8,texture2D(uNoise,q*.73).b);dirt=mix(dirt,vec3(.62,.56,.47),peb*.55);
      vec3 soil=mix(vec3(.235,.145,.085),vec3(.36,.235,.14),dt);vec3 sand=mix(vec3(.55,.45,.29),vec3(.78,.67,.46),dt)*mix(.55,1.,smoothstep(-1.1,-.35,vP.y));
      vec3 rock=mix(vec3(.30,.29,.28),vec3(.52,.50,.47),c.r*.6+b.b*.4);rock*=.8+.3*step(.5,fract(vP.y*.55+b.r*1.3));
      float e=(c.b-.5)*.5+(b.a-.5)*.25;float st=1.-normalize(vN3).y;vec3 g=gr;
      g=mix(g,sand,smoothstep(.35,.65,mk.b+e*.8));g=mix(g,mix(soil*1.25,gr*.95,smoothstep(.42,.66,a.g*.6+b.g*.5)*.6),smoothstep(.35,.65,mk.g+e*.6));g=mix(g,dirt,smoothstep(.4,.62,mk.r+e*.7));g=mix(g,vec3(.25,.19,.13),mk.a*.8);
      g=mix(g,rock,smoothstep(.2,.36,st+e*.16));
      float sn=uSnow*smoothstep(.55,.3,st)*smoothstep(-.75,-.45,vP.y)*smoothstep(.02,.4,uSnow*1.25-.25*mk.r-.3*mk.g+(b.g-.5)*.5);vec3 sc=mix(vec3(.66,.74,.88),vec3(.86,.9,.96),dt);g=mix(g,sc,sn);
      g*=1.-uWet*.28*(1.-sn);diffuseColor.rgb=g;`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.42,uWet*(.35+.5*mk.r));`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\n{float h0=c.b*.7+b.g*.5,hx=dFdx(h0),hy=dFdy(h0);vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt2=dot(sx,r1);vec3 gd=sign(dt2)*(hx*r1+hy*r2);normal=normalize(abs(dt2)*normal-gd*.02*mix(1.,.4,sn));}`)};
    const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;this.scene.add(mesh);this.landMesh=mesh}
  water(){const hd=new T.DataTexture(HG,GW+1,GD+1,T.RedFormat,T.FloatType);const half=new Uint16Array(HG.length);for(let i=0;i<HG.length;i++)half[i]=T.DataUtils.toHalfFloat(HG[i]);
    const t=new T.DataTexture(half,GW+1,GD+1,T.RedFormat,T.HalfFloatType);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;U.uHgt.value=t;hd.dispose();
    const m=new T.ShaderMaterial({transparent:true,uniforms:{...U,uFn:{value:60},uFf:{value:200}},vertexShader:'varying vec3 w;varying float d;void main(){w=position;vec4 v=viewMatrix*vec4(position,1.);d=-v.z;gl_Position=projectionMatrix*v;}',
      fragmentShader:`varying vec3 w;varying float d;uniform sampler2D uNoise,uHgt;uniform float uTime,uSnow,uNight,uWet,uFn,uFf;uniform vec3 uSunD,uSunC,uSkyC,uFogC;
      void main(){vec2 q=w.xz;float h=texture2D(uHgt,(q-vec2(${X0}.,${Z0}.)+.5)/vec2(${GW+1}.,${GD+1}.)).r;float dep=${WATER.toFixed(2)}-h;if(dep<-.03)discard;
      float lake=smoothstep(19.,12.,length((q-vec2(${LAKE[0]}.,${LAKE[1]}.))*vec2(.75,1.)));vec2 fl=mix(vec2(0.,uTime*.05),vec2(uTime*.008,uTime*.006),lake);
      vec2 u1=q*vec2(.11,.07)-fl,u2=q*vec2(.23,.17)-fl*1.7+vec2(uTime*.01,0.);vec2 e=vec2(.004,0.);
      #define HH(o) (texture2D(uNoise,u1+o).g*.6+texture2D(uNoise,u2+o).b*.4)
      float h0=HH(e.yy);vec3 n=normalize(vec3((h0-HH(e.xy))*mix(1.5,1.,lake),1.,(h0-HH(e.yx))*mix(1.5,1.,lake)));
      vec3 v=normalize(cameraPosition-w);float fr=pow(1.-max(dot(n,v),0.),4.);
      vec3 sh=vec3(.16,.46,.42),dp=vec3(.03,.17,.25);vec3 lit=(uSunC*.75+uSkyC*.45);vec3 c=mix(sh,dp,smoothstep(.0,1.25,dep))*lit;c=mix(c,uSkyC*.95,clamp(.12+fr*.85,0.,.9));
      vec3 hv=normalize(v+uSunD);float sp=pow(max(dot(n,hv),0.),220.);c+=uSunC*sp*2.2;c+=uSunC*smoothstep(.80,.9,texture2D(uNoise,u2*1.7).a*texture2D(uNoise,u1*2.3+.4).r*1.75)*.08;
      float fo=texture2D(uNoise,q*.19-fl*1.4).b*.6+texture2D(uNoise,q*.33+fl).a*.4;float ed=smoothstep(.42,.0,dep+ (fo-.5)*.35+sin(uTime*1.1+q.x*.6+q.y*.4)*.05);c=mix(c,vec3(.93,.97,1.)*(uSunC*.55+uSkyC*.45),ed*.75);
      float str=smoothstep(.71,.8,texture2D(uNoise,vec2(q.x*.35,q.y*.045-uTime*.06)).b)*(1.-lake)*.13;c=mix(c,vec3(.9)*(uSunC*.6+uSkyC*.4),str);
      float ice=uSnow*smoothstep(1.3,.1,dep+fo*.4);c=mix(c,vec3(.72,.84,.93)*lit,ice*.65);
      float al=mix(.62,.94,smoothstep(0.,.9,dep));al=max(al,ed*.9);c=mix(c,uFogC,smoothstep(uFn,uFf,d));gl_FragColor=vec4(c,al);}`});
    const g=new T.PlaneGeometry(GW,GD);g.rotateX(-PI/2);g.translate(X0+GW/2,WATER,Z0+GD/2);const w=new T.Mesh(g,m);w.renderOrder=2;this.scene.add(w);this.waterMat=m}
  // draw a set of parts as up to three meshes: solid, glass, lamp
  emit(fn,o={}){const g=new Geo(),gw=new Geo();gw.lamp=new Geo();fn(g,gw);const grp=new T.Group();for(const[b,m]of[[g,o.mat||M.still],[gw,M.glow],[gw.lamp,M.lamp]])if(!b.empty){const k=new T.Mesh(b.build(),m);k.castShadow=m!==M.lamp;k.receiveShadow=true;grp.add(k)}for(const[pw,ph,x,y,z,yaw,pit]of g.glass||[]){const k=new T.Mesh(new T.PlaneGeometry(pw,ph),GLASS);k.position.set(x,y,z);k.rotation.set(pit,yaw,0,'YXZ');k.renderOrder=3;grp.add(k)}return grp}
  place(name,opt){const[b,x,z,yaw,hw,hd]=PLACES[name];const grp=this.emit((g,gw)=>{Mo.B[b](g,gw,opt);g.ground(0,.9,.68)});grp.position.set(x,height(x,z),z);grp.rotation.y=yaw;this.scene.add(grp);return grp}
  lamp(x,y,z,i,c){const l={x,y,z,i,c};this.lamps.push(l);return l}
  village(){const S=this.scene;this.b={};
    for(const k of['house','shop','forge','bakery','ranch','cottage','hut','wagon','obs','hall']){this.b[k]=this.place(k);const p=PLACES[k];rect(p[1]-p[4],p[2]-p[5],p[1]+p[4],p[2]+p[5])}
    rect(60.2,-14.2,63.3,-9.7);rect(66,12,68.4,15.6);
    const L=(x,z,y=2,i=12,c)=>this.lamp(x,height(x,z)+y,z,i,c);L(-37.5,-5.4,1.9,12);L(43,-8.3,2.1,16);L(56.7,-8.8,2,12);L(46.7,18,2,14);L(63.2,16.8,2);L(2.3,47,1.9);L(-38.4,37.6,1.9);L(68,-1,2.1,12);L(61.7,-12.2,1.4,15,'#ff7a35');
    const kit=this.emit((g,gw)=>{const at=(f,x,z,yaw=0,s=1)=>{const m=mat([x,height(x,z),z],[0,yaw,0],s);g.base=m;gw.base=m;gw.lamp.base=m;f(g,gw);g.base=gw.base=gw.lamp.base=null};
      at(Mo.B.mail,...SPOTS.mail);circ(...SPOTS.mail,.2);at(Mo.B.ship,...SPOTS.ship);rect(-32.9,-6.8,-31.5,-5.6);at(Mo.B.board,...SPOTS.board);rect(54.5,-5.75,56.3,-5.45);at(Mo.B.well,...SPOTS.well);circ(...SPOTS.well,1.3);
      at(Mo.B.stall,45.2,3.6,0);rect(43.9,2.9,46.5,4.3);at(Mo.B.signpost,10.8,-4,0);circ(10.8,-4,.15);at(Mo.B.signpost,-15.6,-1,.6);circ(-15.6,-1,.15);
      for(const[x,z,a]of[[46.4,-6.6,.5],[54.6,4.4,-2.6],[58.5,2.4,-1.57],[47.2,6,PI-.4],[5.6,51,1.2],[-8,-46,.7],[3.2,-46,-.6]]){at(Mo.B.bench,x,z,a);circ(x,z,.62);this.benches.push([x,z,a])}
      for(const[x,z,a=0]of[[-29,-4.2],[-18.6,-4],[1.7,-4.2],[7.4,-3.9],[34.5,-4],[40.2,1.4],[56.8,-5.1],[59.6,4.6,PI],[49.4,18.8],[58,21.9],[10.8,12],[7.6,30],[9.3,-13],[5.9,-27.5],[70,-20],[6.6,53],[-19.4,18],[-28,33.4],[-34,37.5]]){at(Mo.B.post,x,z,a);circ(x,z,.18);const q=a?-1:1;L(x+.38*q,z,2.15,15)}
      at(Mo.B.boat,14,58.4,.5);
      const f=(ax,az,bx,bz)=>{g.base=null;Mo.fence(g,ax,az,bx,bz);rect(Math.min(ax,bx)-.08,Math.min(az,bz)-.08,Math.max(ax,bx)+.08,Math.max(az,bz)+.08)};
      const P=PASTURE;f(P.x0,P.z0,-6.2,P.z0);f(-4.2,P.z0,P.x1,P.z0);f(P.x0,P.z1,P.x1,P.z1);f(P.x0,P.z0,P.x0,P.z1);f(P.x1,P.z0,P.x1,P.z1);
      f(-47.2,-1.2,-39.6,-1.2);f(-37,-1.2,-18.8,-1.2);f(-47.2,-1.2,-47.2,19.2);f(-47.2,19.2,-31.5,19.2);f(-29.5,19.2,-18.8,19.2);f(-18.8,-1.2,-18.8,8);f(-18.8,10,-18.8,19.2);
      f(57,24.5,71,24.5);f(71,10,71,24.5);
      // trough
      g.base=mat([-11.5,height(-11.5,3),3]);g.a(rbox(2.2,.12,.7,.03),'#9a6b42',[0,.15,0]);for(const s of[-1,1]){g.a(rbox(2.2,.42,.08,.02),'#b07f4c',[0,.35,s*.33],[s*.15,0,0]);g.a(rbox(.08,.42,.66,.02),'#b07f4c',[s*1.08,.35,0])}g.a(box(2.05,.04,.55),'#3f86a0',[0,.45,0]);g.base=null;circ(-11.5,3,.8);
      at(q=>{q.a(rbox(.62,1.15,.3,.12),'#a8a298',[0,.52,0]);for(const y of[.75,.6])q.a(rbox(.36,.05,.02,.005),'#5a5448',[0,y,.16])},MILE[0],MILE[1]-.5,-.4);circ(MILE[0],MILE[1]-.5,.4);at(Mo.B.signpost,MILE[0]-1.7,MILE[1]-.7,-.3);circ(MILE[0]-1.7,MILE[1]-.7,.15);at(Mo.B.mine,MINE[0],MINE[1]);rect(MINE[0]-2.4,MINE[1]-2.5,MINE[0]-1,MINE[1]+.7);rect(MINE[0]+1,MINE[1]-2.5,MINE[0]+2.4,MINE[1]+.7);rect(MINE[0]-1,MINE[1]-2.5,MINE[0]+1,MINE[1]-.4);
      at(Mo.B.scope,73.4,44.6,2.6,1.15);circ(73.4,44.6,.7);at(Mo.B.bench,63,45,1.2);circ(63,45,.62);this.benches.push([63,45,1.2]);at(Mo.B.post,64.4,38.6);circ(64.4,38.6,.18);L(64.78,38.6,2.15,15);at(Mo.B.post,71.6,53.4,PI);circ(71.6,53.4,.18);L(71.2,53.4,2.15,15);at(Mo.B.post,-26.6,-6.4);circ(-26.6,-6.4,.18);L(-26.2,-6.4,2.15,13);
      // stepping stones up the oak hill, mossy boulders, reeds and lily pads
      const r=rng(21);for(let i=0;i<70;i++){const a=r()*6.283,k=r()<.45;let x,z;if(k){z=-60+r()*118;x=riverX(z)+(r()>.5?1:-1)*(3.6+r()*2)}else{x=LAKE[0]+Math.cos(a)*(LAKE[2]+1);z=LAKE[1]+Math.sin(a)*(LAKE[3]+1)}if(Math.abs(z-BR.z)<4||(x<22&&z>50&&z<60))continue;const h=height(x,z);if(h>.6)continue;if(r()<.4){Mo.rock(g,.3+r()*.5,r()>.5?'#8d918c':'#7f8580',i+3,[x,h+.1,z]);circ(x,z,.5)}else for(let j=0;j<9;j++){const px=x+(r()-.5)*1.1,pz=z+(r()-.5)*1.1,ph=Math.max(height(px,pz),-1.1),H=1.2+r()*.9;g.a(cyl(.012,.02,H,4),'#6f9a48',[px,ph+H/2,pz],[(r()-.5)*.25,0,(r()-.5)*.25]);if(j%2)g.a(cyl(.045,.045,.26,7),'#6e4528',[px,ph+H-.05,pz]);Mo.lf(g,H*.9,.06,.4,'#7fae52',[px,ph,pz],r()*6,1.1)}}
      for(let i=0;i<34;i++){const a=r()*6.283,q=.55+r()*.32,x=LAKE[0]+Math.cos(a)*LAKE[2]*q,z=LAKE[1]+Math.sin(a)*LAKE[3]*q;if(height(x,z)>WATER-.3||x<21)continue;g.a(new T.CylinderGeometry(.34,.34,.02,14,1,false,.3,5.7),r()>.5?'#5f9e48':'#79b558',[x,WATER+.03,z],[0,r()*6,0],.7+r()*.8);if(r()<.35)Mo.flower(g,9,.17,.09,r()>.5?'#fff':'#f7a8c4','#ffd23c',[x+.1,WATER+.06,z],.7,1,.04)}
      for(let i=0;i<46;i++){const x=50+r()*28,z=-62+r()*24;if(Math.hypot(x-64,z+42)<8||pathD(x,z)<2.4||Math.hypot(x-MINE[0],z-MINE[1])<4.4)continue;Mo.rock(g,.4+r()*1.3,r()>.5?'#8a8c8e':'#9a968e',i,[x,height(x,z)+.15,z]);circ(x,z,.9)}
    });S.add(kit);
    const br=this.emit((g,gw)=>Mo.bridge(g,gw,BR.x1-BR.x0,BR.w,BR.arch));br.position.set((BR.x0+BR.x1)/2,.03,BR.z);S.add(br);for(const x of[BR.x0,BR.x1])for(const s of[-1,1]){L(x,BR.z+s*1.6,1.6,10);circ(x,BR.z+s*(BR.w/2+.02),.2)}for(const s of[-1,1])rect(BR.x0,BR.z+s*(BR.w/2)-.08,BR.x1,BR.z+s*(BR.w/2)+.08);
    const dk=this.emit(g=>Mo.dock(g,DOCK.len,DOCK.w));dk.position.set(DOCK.x,DOCK.y,DOCK.z);S.add(dk);
    this.gate=this.emit(q=>{for(const a of[-1,1]){q.a(rbox(.2,1.5,.2,.04),'#6b4630',[a*1.35,.75,0]);q.a(cone(.16,.16,4),'#6b4630',[a*1.35,1.57,0],[0,PI/4,0])}for(const y of[.35,.7,1.05])q.a(rbox(2.5,.13,.07,.02),'#a5744a',[0,y,0]);q.a(rbox(2.7,.12,.06,.02),'#8a5c38',[0,.7,.05],[0,0,.32]);q.a(rbox(.6,.3,.04,.02),'#fff6e2',[0,.72,.1])},{mat:M.prop});this.gate.position.set(ORCH[0]+.1,height(ORCH[0],ORCH[1]-11.6),ORCH[1]-11.6);S.add(this.gate);this.gateSol=rect(ORCH[0]-1.4,ORCH[1]-11.8,ORCH[0]+1.6,ORCH[1]-11.4);
    // string lights over the square
    const g=new Geo(),b=new Geo(),poles=[[39.6,-5.4],[56.4,-6.6],[57.8,5.6],[43.2,5.2]];for(const[x,z]of poles){g.a(cyl(.06,.08,4.4,8),'#5a3c28',[x,height(x,z)+2.2,z]);g.a(sph(.11,8,6),'#e8b84a',[x,height(x,z)+4.45,z]);circ(x,z,.15)}const cs=['#ffd9a0','#ffb0a0','#ffe9a8','#b8e0d0'];
    for(const[a,c]of[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3]]){const p=[],n=16;for(let i=0;i<=n;i++){const t=i/n;p.push([lerp(poles[a][0],poles[c][0],t),4.35-Math.sin(t*PI)*.95,lerp(poles[a][1],poles[c][1],t),.012]);if(i%2)b.a(sph(.075,8,6),cs[(i>>1)%4],[p[i][0],p[i][1]-.1,p[i][2]])}g.a(tube(p,4),'#3a3a40')}
    const sm=new T.Mesh(g.build(),M.still);sm.castShadow=true;S.add(sm);S.add(new T.Mesh(b.build(),M.lamp));for(const[x,z]of[[47,-3],[53,-3.5],[53.5,2],[47,2]])this.lamp(x,3.4,z,13);
    this.smoke=[[ -35.8,-9.9,5.6],[39.6,-12.8,6],[61.7,-13.5,4.7],[41.7,15.2,6],[59.8,12.6,5.6],[-.7,43.9,5.4],[-37.5,34.2,5.6]].map(p=>({x:p[0],z:p[1],y:p[2]+height(p[0],p[1]),t:0}))}
  setBuilt(S){ // coop, barn, kitchen appear when bought
    for(const k of['coop','barn'])if(S.build[k]&&!this.b[k]){this.b[k]=this.place(k);const p=PLACES[k];rect(p[1]-p[4],p[2]-p[5],p[1]+p[4],p[2]+p[5]);if(k==='barn')this.lamp(p[1]+2.2,3,p[2]+3.4,12)}
    if(S.build.green&&!this.b.green){this.b.green=this.place('green');const p=PLACES.green;rect(p[1]-p[4],p[2]-p[5],p[1]+p[4],p[2]+p[5])}
    if(S.build.stable&&!this.b.stable){this.b.stable=this.place('stable');const p=PLACES.stable;rect(p[1]-p[4],p[2]-p[5],p[1]+p[4],p[2]+p[5]);this.lamp(-46.9,2,-6.6,10)}
    if(S.build.well&&!this.b.fwell){const g=this.emit((g,gw)=>Mo.B.fwell(g,gw));g.position.set(-28.3,height(-28.3,-5.5),-5.5);this.scene.add(g);this.b.fwell=g;circ(-28.3,-5.5,.75)}
    this.gate.visible=S.year<2;this.gateSol.off=S.year>1;
    if(S.build.kitchen&&!this.kitchen){this.kitchen=1;this.scene.remove(this.b.house);this.b.house=this.place('house',{kitchen:1});rect(-34.8,-10.6,-31.6,-6.9)}
    this.sites||=(()=>{const o={};for(const[k,x,z,w,d]of[['coop',-11,-8,3.8,3],['barn',-2.4,-9.4,7,6]]){const g=this.emit(q=>{const r=rng(x|0);for(const a of[-1,1])for(const b of[-1,1]){q.a(rbox(.1,.7,.1,.02),'#c08e5c',[a*w/2,.35,b*d/2])}for(const b of[-1,1])q.a(cyl(.012,.012,w,4),'#f0e6cc',[0,.55,b*d/2],[0,0,PI/2]);for(const a of[-1,1])q.a(cyl(.012,.012,d,4),'#f0e6cc',[a*w/2,.55,0],[PI/2,0,0]);for(let i=0;i<5;i++)q.a(rbox(1.6,.08,.24,.01),'#c99a64',[(r()-.5)*.2,.1+(i>2?.09:0),(i%3-1)*.27],[0,(r()-.5)*.1,0])},{mat:M.prop});g.position.set(x,height(x,z),z);this.scene.add(g);o[k]=g}return o})();for(const k in this.sites)this.sites[k].visible=!S.build[k]}
  forest(){const r=rng(99),S=this.scene,kinds={oak:[],birch:[],pine:[],far:[],farp:[]};
    const clear=(x,z)=>flat(x,z)>2.2&&pathD(x,z)>2.6&&Math.min(Math.abs(x-riverX(z))-3.5,lakeD(x,z))>2.4&&Math.hypot(x-OAK[0],z-OAK[1])>17&&rectD(x,z,-49,-16,8,21)>1.5&&!(x<21&&x>3&&z>50&&z<60)&&Math.hypot(x-ORCH[0],z-ORCH[1])>15.5&&Math.hypot(x-6,z-40)>10;
    const pts=[],ok=(x,z,d)=>pts.every(p=>(p[0]-x)**2+(p[1]-z)**2>d*d);
    for(let i=0;i<5200&&pts.length<430;i++){const x=-76+r()*162,z=-68+r()*142;const w=smooth(.42,.6,fbm(x*.05+40,z*.05,3)+(x<-20&&z>22?.2:0)+(x<-46?.16:0)+(z>58||z<-56?.12:0)-(x>30&&x<76&&z>-30&&z<34?.1:0));if(r()>w*.9||!clear(x,z)||!ok(x,z,2.9))continue;pts.push([x,z]);const n=fbm(x*.06,z*.06+30,2);kinds[z<-36||(x>74)||n>.6?'pine':n<.4?'birch':'oak'].push([x,z,.8+r()*.45,r()*6.28,r()])}
    for(let i=0;i<9000&&kinds.far.length+kinds.farp.length<620;i++){const x=-118+r()*236,z=-108+r()*212,e=rectD(x,z,BOUND.x0+1,BOUND.z0+1,BOUND.x1-1,BOUND.z1-1);if(e<.8||e>42||Math.abs(x-riverX(z))<7||r()<e/70||!ok(x,z,3.1))continue;pts.push([x,z]);(r()<.5+(z<-50?.35:0)?kinds.farp:kinds.far).push([x,z,1+r()*.6,r()*6.28,r()])}
    this.leaf={oak:leafMat('oak'),pine:leafMat('pine')};const d=new T.Object3D(),mk=(geo,m,n,sh)=>{const k=new T.InstancedMesh(geo,m,n);k.castShadow=sh;k.receiveShadow=true;k.frustumCulled=false;S.add(k);return k};
    const T1=Mo.trunk('oak',3),T2=Mo.trunk('birch',5),T3=Mo.trunk('pine');
    const Cr={oak:crown([[0,4.7,0,1.75],[1.2,3.9,.5,1.25],[-1.1,3.9,-.5,1.3],[.2,3.8,-1.3,1.15],[-.4,3.9,1.3,1.2]],190,1.15,4),birch:crown([[0,5.4,0,1.15],[.35,4.3,.3,1.15],[-.4,3.5,-.2,1.05]],120,.92,5),pine:(()=>{const b=[];for(let i=0;i<7;i++)b.push([0,1.2+i*.82,0,1.68*(1-i/8.2)]);return crown(b,250,1.25,6,{flat:.4,lay:1,even:1})})()};
    const farT=(c,h,a,b)=>{const g=new Geo();g.a(cyl(a,b,h,6,true),c,[0,h/2-.3,0]);return[g.build()]},FT=farT('#7a583e',4,.16,.3),FP=farT('#6b4a34',6.4,.04,.22),FC=crown([[0,4.7,0,1.75],[1.2,3.9,.5,1.25],[-1.1,3.9,-.5,1.3],[0,3.8,0,1.5]],80,1.75,4),FPC=(()=>{const b=[];for(let i=0;i<6;i++)b.push([0,1.3+i*.95,0,1.68*(1-i/7)]);return crown(b,110,1.8,6,{flat:.4,lay:1,even:1})})();
    this.tk={};for(const[k,l,t,c,lm,sh]of[['oak',kinds.oak,T1,Cr.oak,'oak',1],['birch',kinds.birch,T2,Cr.birch,'oak',1],['pine',kinds.pine,T3,Cr.pine,'pine',1],['far',kinds.far,FT,FC,'oak',0],['farp',kinds.farp,FP,FPC,'pine',0]]){if(!l.length)continue;const a=mk(t[0],M.still,l.length,!!sh),b=mk(c,this.leaf[lm],l.length,!!sh);this.tk[k]={list:l,a,b};
      l.forEach((p,i)=>{p.y=height(p[0],p[1])-.05;d.position.set(p[0],p.y,p[1]);d.rotation.set(0,p[3],0);d.scale.setScalar(p[2]);d.updateMatrix();a.setMatrixAt(i,d.matrix);b.setMatrixAt(i,d.matrix);b.setColorAt(i,col('#fff'));if(sh){const id=this.trees.length;this.trees.push({id,k,i,x:p[0],z:p[1],y:p.y,s:p[2],r:p[3],hue:p[4],up:true,sol:circ(p[0],p[1],k==='birch'?.28:.38)})}})}
    this.orchard();
    this.stumps=mk(Mo.stumpGeo(),M.prop,this.trees.length,true);this.hush=1;this.trees.forEach(t=>this.setTree(t,true));this.hush=0;this.drawStumps()}
  // the walled orchard: a round hedge, and eight fruit trees
  orchard(){const S=this.scene,d=new T.Object3D(),hg=crown([[0,.75,0,.95]],46,.75,9),pts=[];for(let i=0;i<74;i++){const a=i/74*PI*2,x=ORCH[0]+Math.sin(a)*12.2,z=ORCH[1]-Math.cos(a)*12.2;if(Math.abs(x-ORCH[0])<1.9&&z<ORCH[1])continue;pts.push([x,z]);circ(x,z,.62)}
    this.hedgeMat=leafMat('oak');this.hedge=new T.InstancedMesh(hg,this.hedgeMat,pts.length);pts.forEach((p,i)=>{d.position.set(p[0],height(p[0],p[1])-.1,p[1]);d.rotation.set(0,i*2.4,0);d.scale.set(1,1.05,1);d.updateMatrix();this.hedge.setMatrixAt(i,d.matrix)});this.hedge.castShadow=this.hedge.receiveShadow=true;S.add(this.hedge);
    this.fruit=[];const tr=Mo.trunk('oak',9)[0],cr=crown([[0,3.6,0,1.35],[.8,3.1,.4,1],[-.8,3.1,-.4,1],[.1,3.1,-.9,.95],[-.2,3.1,.9,.95]],150,1,12);this.fruitLeaf=leafMat('oak');for(let i=0;i<8;i++){const a=(i<4?-2.6+i*.62:.74+(i-4)*.62),x=ORCH[0]+Math.sin(a)*8.3,z=ORCH[1]+Math.cos(a)*8.3-.8,y=height(x,z);const g=new T.Group(),t=new T.Mesh(tr,M.still),c=new T.Mesh(cr,this.fruitLeaf);t.scale.set(.85,.78,.85);c.scale.setScalar(.92);t.castShadow=c.castShadow=true;t.receiveShadow=c.receiveShadow=true;g.add(t,c);g.position.set(x,y-.05,z);g.rotation.y=i*1.3;S.add(g);circ(x,z,.4);this.fruit.push({g,c,x,z,y,m:null})}}
  setFruit(st,of){this.fruit.forEach((f,i)=>{if(f.m){f.g.remove(f.m);f.m.geometry.dispose();f.m=null}const id=st.fruit[i]?null:of(st,i);f.id=id;f.c.visible=st.season!==3;if(id){const g=new Geo();for(let k=0;k<11;k++){const a=k*2.4,y=2.35+(k%4)*.42,q=1.35-(k%3)*.22;const t=new Geo();Mo.FOOD[id](t);g.add(t,[Math.cos(a)*q,y,Math.sin(a)*q],[0,a,0],.95)}f.m=new T.Mesh(g.build(),M.still);f.g.add(f.m)}})}
  setTree(t,up,tilt=0,dir=0,shake=0){const d=this._d||=new T.Object3D(),k=this.tk[t.k],bare=this.season===3&&t.k!=='pine';d.position.set(t.x,t.y,t.z);const q=new T.Quaternion().setFromAxisAngle(V(Math.cos(dir),0,-Math.sin(dir)),tilt+shake);d.quaternion.copy(q).multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),t.r));d.scale.setScalar(up||tilt?t.s:.0001);d.updateMatrix();k.a.setMatrixAt(t.i,d.matrix);if(bare)d.scale.setScalar(.0001);d.updateMatrix();k.b.setMatrixAt(t.i,d.matrix);k.a.instanceMatrix.needsUpdate=k.b.instanceMatrix.needsUpdate=true;
    const w=t.up;t.up=up;if(w!==up||this.stumpInit!==1)this.drawStumps()}
  drawStumps(){if(this.hush)return;const d=this._d||=new T.Object3D();this.stumpInit=1;let n=0;for(const t of this.trees)if(!t.up&&!t.falling){d.position.set(t.x,t.y,t.z);d.rotation.set(0,t.r,0);d.scale.setScalar(1);d.updateMatrix();this.stumps.setMatrixAt(n++,d.matrix)}this.stumps.count=n;this.stumps.instanceMatrix.needsUpdate=true}
  setSeason(s,trees){this.season=s;const P=[['#7fc04a','#a6d45c','#e9b3c4','#92cc58'],['#4f9a3a','#66ad42','#3f8a3c','#5aa03a'],['#e8892b','#d9512c','#f2bb38','#b8402c','#ee9f34'],['#8a7a5a','#8a7a5a']][s],pine=['#3f7a48','#356f45','#3a6a48','#3c6a55'][s],c=col('#fff');
    for(const k in this.tk){const t=this.tk[k];t.list.forEach((p,i)=>{if(k==='pine'||k==='farp')c.set(pine).offsetHSL((p[4]-.5)*.03,0,(p[4]-.5)*.06);else{const n=(p[4]*37.7)%1;c.set(P[s===0?(n>.86?2:n*2.99|0)%P.length:n*P.length|0]).offsetHSL((p[4]-.5)*.02,0,(p[4]-.5)*.06)}t.b.setColorAt(i,c);if(k==='far'){const d=this._d||=new T.Object3D();d.position.set(p[0],p.y,p[1]);d.rotation.set(0,p[3],0);d.scale.setScalar(s===3?.0001:p[2]);d.updateMatrix();t.b.setMatrixAt(i,d.matrix)}});t.b.instanceColor.needsUpdate=true;t.b.instanceMatrix.needsUpdate=true}
    this.hush=1;this.trees.forEach(t=>this.setTree(t,trees?!trees[t.id]?.gone:t.up));this.hush=0;this.drawStumps();
    const G=[['#8fae58','#63904a','#c9d883'],['#7a9c48','#4f7f42','#bccb72'],['#ae9850','#877f42','#dcc078'],['#8f9a72','#7d8a68','#dfe6ea']][s];U.uGA.value.set(G[0]);U.uGB.value.set(G[1]);U.uTip.value.set(G[2]);
    this.oakLeaf.color.set(['#a9d862','#6fb14a','#f0a73a','#c9d6c0'][s]);this.oakCrown.visible=true;this.fruitLeaf.color.set(['#e8c4d0','#6fae4a','#a8b44a','#8a7a5a'][s]);this.hedgeMat.color.set(['#6fa850','#5a9644','#a88a40','#7d8a70'][s]);
    this.fl.forEach((f,i)=>{f.visible=s!==3&&[[1,1,1,0,0],[1,0,1,1,1],[0,0,0,1,1]][s][i]===1});if(this.grassMat)this.grassMat.uniforms.uH.value=[.95,1.15,1,.42][s];
    this.tint=[col('#fff0e0'),col('#ffeec0'),col('#ffc88a'),col('#d8e8ff')][s]}
  grass(){const bl=[],nm=[],ix=[],r=rng(31);for(let b=0;b<7;b++){const a=r()*6.283,R=Math.sqrt(r())*.3,x=Math.cos(a)*R,z=Math.sin(a)*R,h=.25+r()*.21,w=.022+r()*.013,f=r()*6.283,l=.05+r()*.13,c=Math.cos(f),s=Math.sin(f),st=bl.length/3;for(const[t,k]of[[0,1],[.5,.75],[1,0]])for(const e of k?[-1,1]:[0]){bl.push(x+c*w*k*e-s*l*t*t,h*t,z+s*w*k*e+c*l*t*t);nm.push(t,b/7,0)}ix.push(st,st+1,st+2,st+1,st+3,st+2,st+2,st+3,st+4)}
    const m=new T.ShaderMaterial({side:T.DoubleSide,lights:true,fog:true,uniforms:T.UniformsUtils.merge([T.UniformsLib.lights,T.UniformsLib.fog,{uH:{value:1},uFar:{value:36}}]),
      vertexShader:`attribute vec4 ip;attribute vec2 ir;uniform float uTime,uWind,uH,uFar;uniform vec3 uPl;uniform sampler2D uField;varying vec3 vWP;varying float vT,vR;
      #include <common>
      #include <fog_pars_vertex>
      #include <shadowmap_pars_vertex>
      void main(){float t=normal.x;float s=sin(ir.x),c=cos(ir.x);vec3 p=position*vec3(1.15,uH,1.15)*ip.w;p.xz=mat2(c,s,-s,c)*p.xz;vec3 o=ip.xyz;
      float ds=distance(o.xz,uPl.xz);p*=1.-smoothstep(uFar-9.,uFar,ds+ir.y*4.);
      vec2 fu=(o.xz-vec2(${FIELD.x}.,${FIELD.z}.))/vec2(${FIELD.w}.,${FIELD.h}.);if(fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.&&texture2D(uField,fu).r>.5)p*=0.;
      float g=sin(uTime*1.5+o.x*.32+o.z*.21)*.6+sin(uTime*3.1+o.x*.9-o.z*.6)*.25;p.x+=(g*.11*uWind+.03)*t*t;p.z+=g*.05*uWind*t*t;vec2 d=o.xz+p.xz-uPl.xz;float dl=length(d);float pr=smoothstep(.8,.1,dl)*step(abs(o.y-uPl.y),1.);p.xz+=d/max(dl,.05)*pr*.28*t;p.y*=1.-pr*.55;
      vec4 worldPosition=vec4(o+p,1.);vWP=worldPosition.xyz;vT=t;vR=ir.y;vec3 transformedNormal=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));vec4 mvPosition=viewMatrix*worldPosition;gl_Position=projectionMatrix*mvPosition;
      #include <shadowmap_vertex>
      #include <fog_vertex>
      }`,
      fragmentShader:`uniform vec3 uGA,uGB,uTip,uSunC,uSunD;uniform sampler2D uNoise;uniform float uSnow,uWet;varying vec3 vWP;varying float vT,vR;
      #include <common>
      #include <packing>
      #include <fog_pars_fragment>
      #include <bsdfs>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      void main(){vec4 a=texture2D(uNoise,vWP.xz*.021),b=texture2D(uNoise,vWP.xz*.093);vec3 g=mix(uGB,uGA,clamp(a.r*.75+b.r*.35,0.,1.));vec3 c=mix(g*.55,mix(g*1.05,uTip,.25+.45*vR*b.g+.2*a.g),vT);c=mix(c,vec3(.84,.9,.97),uSnow*smoothstep(.35,.9,vT)*.8);c*=1.-uWet*.16;
      float sh=getShadowMask();vec3 sun=vec3(0.);
      #if NUM_DIR_LIGHTS>0
      sun=directionalLights[0].color*max(uSunD.y*.8+.2,0.)*sh;
      vec3 v=normalize(cameraPosition-vWP);sun+=directionalLights[0].color*pow(max(dot(-v,uSunD),0.),3.)*sh*vT*.5;
      #endif
      vec3 am=ambientLightColor;
      #if NUM_HEMI_LIGHTS>0
      am+=mix(hemisphereLights[0].groundColor,hemisphereLights[0].skyColor,.9);
      #endif
      #if NUM_POINT_LIGHTS>0
      for(int i=0;i<NUM_POINT_LIGHTS;i++){vec3 lp=(inverse(viewMatrix)*vec4(pointLights[i].position,1.)).xyz-vWP;float d=length(lp);am+=pointLights[i].color*getDistanceAttenuation(d,pointLights[i].distance,pointLights[i].decay)*.75;}
      #endif
      vec3 outgoingLight=c*(sun+am)*RECIPROCAL_PI;gl_FragColor=vec4(outgoingLight,1.);
      #include <fog_fragment>
      }`});Object.assign(m.uniforms,U,{});this.grassMat=m;
    const base=new T.BufferGeometry();base.setAttribute('position',new T.Float32BufferAttribute(bl,3));base.setAttribute('normal',new T.Float32BufferAttribute(nm,3));base.setIndex(ix);
    this.chunks=[];const C=14;for(let cz=BOUND.z0-10;cz<BOUND.z1+10;cz+=C)for(let cx=BOUND.x0-10;cx<BOUND.x1+10;cx+=C){const a=[],b=[];const st=.5;for(let z=cz;z<cz+C;z+=st)for(let x=cx;x<cx+C;x+=st){const px=x+r()*st,pz=z+r()*st,h=height(px,pz);if(h<-.35)continue;const p=this.maskAt(px,pz,0),f=this.maskAt(px,pz,1),s=this.maskAt(px,pz,2),bl=this.maskAt(px,pz,3);if(p>.42+r()*.3||s>.55+r()*.3||bl>.3)continue;let k=.8+r()*.55+noise(px*.2,pz*.2)*.5;if(f>.5){if(r()>.5)continue;k*=.62}const sl=Math.hypot(height(px+.5,pz)-height(px-.5,pz),height(px,pz+.5)-height(px,pz-.5));if(sl>.75)continue;a.push(px,h-.02,pz,k*(1-p*.6));b.push(r()*6.283,r())}
      if(!a.length)continue;const g=new T.InstancedBufferGeometry();g.index=base.index;g.attributes.position=base.attributes.position;g.attributes.normal=base.attributes.normal;g.setAttribute('ip',new T.InstancedBufferAttribute(new Float32Array(a),4));g.setAttribute('ir',new T.InstancedBufferAttribute(new Float32Array(b),2));g.instanceCount=a.length/4;g.boundingSphere=new T.Sphere(V(cx+C/2,1,cz+C/2),C*.75+4);const k=new T.Mesh(g,m);k.receiveShadow=true;k.n=a.length/4;this.scene.add(k);this.chunks.push({k,x:cx+C/2,z:cz+C/2})}}
  cullGrass(p,dens=1){const F=this.grassMat.uniforms.uFar.value+C2;for(const c of this.chunks){c.k.visible=Math.hypot(c.x-p.x,c.z-p.z)<F;c.k.geometry.instanceCount=c.k.n*dens|0}}
  flowers(){const r=rng(55),d=new T.Object3D();this.fl=[];for(let k=0;k<5;k++){const pts=[];for(let i=0;i<2600&&pts.length<230;i++){const x=BOUND.x0+r()*154,z=BOUND.z0+r()*134;if(fbm(x*.08+k*20,z*.08,2)<.54||height(x,z)<-.2||this.maskAt(x,z,0)>.2||this.maskAt(x,z,1)>.1||this.maskAt(x,z,2)>.3||this.maskAt(x,z,3)>.1)continue;pts.push([x,z])}
      const m=new T.InstancedMesh(Mo.flowerGeo(k),M.plant,pts.length);pts.forEach((p,i)=>{d.position.set(p[0],height(p[0],p[1]),p[1]);d.rotation.set(0,r()*6,0);d.scale.setScalar(1+r()*.6);d.updateMatrix();m.setMatrixAt(i,d.matrix)});m.receiveShadow=true;m.frustumCulled=false;this.scene.add(m);this.fl.push(m)}}
  oak(){const[x,z]=OAK,y=height(x,z),[g,tips]=Mo.oakTrunk(),t=new T.Mesh(g,M.still);t.position.set(x,y,z);t.castShadow=t.receiveShadow=true;this.scene.add(t);circ(x,z,2.5);
    const bl=[];const r=rng(4);for(let i=0;i<14;i++){const a=i*2.4,q=i<9?6.2:2.6;bl.push([Math.cos(a)*q,8.2+r()*1.4+(i>8?2.4:0),Math.sin(a)*q,2.9+r()*.6])}
    this.oakLeaf=leafMat('oak');this.oakCrown=new T.Mesh(crown(bl,1500,1.55,8),this.oakLeaf);this.oakCrown.position.copy(t.position);this.oakCrown.castShadow=true;this.oakCrown.receiveShadow=true;this.scene.add(this.oakCrown);
    this.oakLamps=tips.map(([a,b,c],i)=>{const L=1.5+(i%4)*.32,gg=new Geo(),gl=new Geo();gl.lamp=gl;gg.a(cyl(.012,.012,L,4),'#d8c49a',[0,-L/2,0]);Mo.lantern(gg,gl,mat([0,-L-.35,0],[0,0,0],1.9));const m=new T.MeshStandardMaterial({color:'#6b6256',emissive:'#ffb04a',emissiveIntensity:0,roughness:.5}),grp=new T.Group();grp.add(new T.Mesh(gg.build(),M.prop),new T.Mesh(gl.build(),m));grp.children[0].castShadow=true;grp.position.set(x+a,y+b,z+c);this.scene.add(grp);return{grp,m,on:false,lp:{x:x+a,y:y+b-L-.4,z:z+c,i:0},k:i}});for(const l of this.oakLamps)this.lamps.push(l.lp)}
  setOak(a){this.oakLamps.forEach((l,i)=>{l.on=!!a[i];l.lp.i=l.on?13:0;l.m.color.set(l.on?'#fff1cf':'#6b6256')})}
  far(){ // hazy ridges beyond the hollow
    const S=this.scene;for(let k=0;k<3;k++){const R=165+k*60,H=26+k*17,pos=[],idx=[],n=140,c=[];for(let i=0;i<=n;i++){const a=i/n*PI*2,h=H*(.45+fbm(Math.cos(a)*3+k*9+20,Math.sin(a)*3+20,4)*.95);pos.push(Math.cos(a)*R,-12,Math.sin(a)*R,Math.cos(a)*R,h,Math.sin(a)*R);if(i<n){const q=i*2;idx.push(q,q+1,q+2,q+2,q+1,q+3)}}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...U,uK:{value:.34+k*.24}},vertexShader:'varying float y;void main(){y=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'varying float y;uniform vec3 uFogC,uGB,uSkyC;uniform float uK,uSnow;void main(){vec3 c=mix(uGB*.55*(uSkyC+.1),uFogC,uK+(1.-smoothstep(0.,30.,y))*.25);c=mix(c,uSkyC,uSnow*.3);gl_FragColor=vec4(c,1.);}'});const me=new T.Mesh(g,m);me.renderOrder=-5;S.add(me)}}
  update(t,dt){const n=U.uNight.value;for(const l of this.oakLamps){l.grp.rotation.x=Math.sin(t*.9+l.k)*.05;l.grp.rotation.z=Math.cos(t*.7+l.k*2)*.05;l.m.emissiveIntensity=l.on?(.5+n*3.6)*(1+Math.sin(t*7+l.k*5)*.04):0}}
}
const C2=12;
