/* Real surfaces. Photographed brick, concrete, wood, tile, steel and cloth, laid on every wall and floor in metres so nothing is stretched,
   plus the fine scuffs, dents and sheen that sit on everything painted or cast. Scans: Poly Haven and ambientCG (CC0). */
'use strict';
const SURF={asphalt:[2.4,1,0,[.100,.101,.092]],
 brick:[0.9,1.1,0,[.415,.195,.102]],
 brick2:[1.65,1,0,[.212,.212,.211]],
 brick3:[1.75,1.1,0,[.386,.139,.073]],
 brickw:[1.8,1.2,0,[.391,.332,.273]],
 canvas:[0.16,0.55,0,[.630,.630,.614]],
 ceil:[1.2,0.9,0,[.525,.509,.443]],
 concrete:[2.4,1.2,0,[.412,.376,.336]],
 concrete2:[2.2,0.8,0,[.254,.220,.166]],
 corrug:[1.05,0.9,0.55,[.246,.250,.252]],
 floorc:[2.6,1.5,0,[.091,.043,.018]],
 grass:[1.5,1,0,[.094,.120,.022]],
 greyoak:[0.8,3,0,[.619,.484,.374]],
 herring:[1.7,2.5,0,[.300,.165,.073]],
 leather:[0.45,1.2,0,[.081,.023,.003]],
 linen:[0.4,1.3,0,[.288,.417,.619]],
 marble:[1.6,1.2,0,[.286,.242,.187]],
 metal:[1.7,1,0.75,[.160,.157,.149]],
 mosaic:[0.62,0.6,0,[.523,.552,.551]],
 oak:[1.1,3,0,[.371,.183,.087]],
 oakw:[1.2,1.2,0,[.285,.196,.124]],
 paving:[1.7,1,0,[.352,.177,.130]],
 plaster:[2.4,1.3,0,[.276,.250,.200]],
 plate:[0.44,0.9,0.8,[.155,.161,.168]],
 rust:[1.7,2,0.35,[.088,.050,.038]],
 stone:[2.2,1.6,0,[.449,.346,.197]],
 subway:[0.66,0.55,0,[.591,.590,.545]],
 tile:[1.7,1.3,0,[.417,.327,.242]],
 velvet:[0.6,1.2,0,[.430,.022,.060]],
 vinyl:[0.8,0.5,0,[.425,.400,.351]],
 walnut:[1.5,1.3,0,[.086,.067,.046]],
 walnutw:[1.2,1.2,0,[.260,.144,.080]],
 wool:[0.8,1.2,0,[.195,.182,.166]]};
const MDLS={},MDL=(k,h,b)=>{MDLS[k]=[h,b]};
const Real={on:1,T:{},wait:new Set(),
 px(r,g,b,a=255){const t=new THREE.DataTexture(new Uint8Array([r,g,b,a]),1,1);t.needsUpdate=true;return t},
 img(url,srgb,ph){const u={value:ph};const p=new Promise(ok=>{const i=new Image();i.onload=()=>{const t=new THREE.Texture(i);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=View.mobile?2:8;t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.needsUpdate=true;u.value=t;ok()};i.onerror=()=>ok();i.src=url});this.wait.add(p);p.then(()=>this.wait.delete(p));return u},
 set(n){return this.T[n]||=(()=>{this.n0||=this.px(128,128,255);this.g0||=this.px(170,170,170);return{c:this.img('tx/'+n+'_c.webp',1,this.g0),n:this.img('tx/'+n+'_n.webp',0,this.n0),r:this.img('tx/'+n+'_r.webp',0,this.g0)}})()},
 get W(){return this._w||=this.img('tx/wear.webp',0,this.px(128,128,128))},
 /* everything a venue asked for is on the card before the bell */
 ready(ms=9000){return Promise.race([Promise.all([...this.wait]),new Promise(r=>setTimeout(r,ms))])},
 lin:c=>new THREE.Color(c),
 /* ---------- a scanned surface. o: tint, tint2 + split (metres), stripe, amt, k, s, dirt, rough, metal, wet, chk, obj, map */
 mat(n,o={}){const S=SURF[n],T=this.set(n),W=this.W,D={R_ON:''};if(o.obj)D.R_OB='';if(o.split)D.R_SP='';if(o.chk)D.R_CK='';if(o.wet)D.R_WET='';if(o.rot)D.R_RO='';if(o.map)D.R_MAP='';if(o.wall)D.R_WA='';
  const L=new THREE.Color().setRGB(...S[3],THREE.LinearSRGBColorSpace),lum=L.r*.3+L.g*.6+L.b*.1,t=this.lin(o.tint||'#ffffff'),t2=this.lin(o.tint2||o.tint||'#ffffff'),t3=this.lin(o.stripe||o.tint2||o.tint||'#ffffff');
  const U={rC:T.c,rN:T.n,rR:T.r,rW:W,rS:{value:new THREE.Vector4(1/(o.s||S[0]),(o.k??1)*S[1],o.tint||o.map?(o.amt??1):0,o.dirt??.5)},rL:{value:lum},r1:{value:t},r2:{value:t2},r3:{value:t3},rX:{value:new THREE.Vector4(o.split||0,o.chk||1,o.rough??1,o.wet||0)}};
  const m=new THREE.MeshStandardMaterial(Object.assign({color:o.color||'#ffffff',roughness:1,metalness:o.metal??S[2],map:o.map||null},o.o));m.defines=Object.assign(m.defines||{},D);m.userData.real=U;m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
varying vec3 rP,rG;`).replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef R_OB
rP=position;rG=normal;
#else
rP=(modelMatrix*vec4(position,1.)).xyz;rG=mat3(modelMatrix)*normal;
#endif`);
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D rC,rN,rR,rW;uniform vec4 rS,rX;uniform float rL;uniform vec3 r1,r2,r3;uniform mat3 normalMatrix;varying vec3 rP,rG;vec2 rU;vec3 rTa,rBi;vec3 rw;float rwt;float rlum(vec3 c){return dot(c,vec3(.3,.6,.1));}`)
   .replace('#include <map_fragment>',`{vec3 a=abs(rG),s=vec3(rG.x<0.?-1.:1.,rG.y<0.?-1.:1.,rG.z<0.?-1.:1.);
 if(a.y>=a.x&&a.y>=a.z){rU=vec2(rP.x,-rP.z*s.y);rTa=vec3(1.,0.,0.);rBi=vec3(0.,0.,-s.y);}else if(a.x>=a.z){rU=vec2(-s.x*rP.z,rP.y);rTa=vec3(0.,0.,-s.x);rBi=vec3(0.,1.,0.);}else{rU=vec2(s.z*rP.x,rP.y);rTa=vec3(s.z,0.,0.);rBi=vec3(0.,1.,0.);}
 #ifdef R_RO
 rU=vec2(rU.y,-rU.x);vec3 rq=rTa;rTa=rBi;rBi=-rq;
 #endif
 vec3 c=texture2D(rC,rU*rS.x).rgb;rw=texture2D(rW,rU*.31+.17).rgb;float big=texture2D(rW,rU*.083).b;vec3 t=r1;
 #ifdef R_MAP
 t=texture2D(map,vMapUv).rgb;
 #endif
 #ifdef R_CK
 vec2 ck=floor(rU/rX.y+.0001);t=mix(r1,r2,mod(ck.x+ck.y,2.));
 #endif
 #ifdef R_SP
 float sb=smoothstep(rX.x-.004,rX.x+.004,rP.y);t=mix(r2,r1,sb);t=mix(t,r3,step(abs(rP.y-rX.x-.02),.045));
 #endif
 c=mix(c,rlum(c)/rL*t,rS.z);c*=.80+.40*big;
 float g=smoothstep(.46,.80,rw.b*.55+big*.5);
 #ifdef R_WA
 float lo=exp(-max(rP.y,0.)*5.);g=clamp(g*.7+lo*(.55+.6*rw.b),0.,1.);
 #endif
 c=mix(c,c*vec3(.42,.37,.31),g*rS.w);rwt=0.;
 #ifdef R_WET
 rwt=smoothstep(.62-rX.w*.22,.74-rX.w*.22,big*.7+rw.b*.3);c*=1.-.45*rwt;
 #endif
 diffuseColor.rgb*=c;}`)
   .replace('#include <roughnessmap_fragment>',`float roughnessFactor=clamp(texture2D(rR,rU*rS.x).g*rX.z*roughness+(rw.b-.5)*.22,.05,1.);roughnessFactor=mix(roughnessFactor,.045,rwt*.94);`)
   .replace('#include <normal_fragment_maps>',`{vec3 q=texture2D(rN,rU*rS.x).xyz*2.-1.;q.xy*=rS.y*(1.-rwt*.92);vec3 g=normalize(rG),T=normalize(rTa-g*dot(rTa,g)),B=normalize(rBi-g*dot(rBi,g));vec3 w=normalize(T*q.x+B*q.y+g*q.z);
 #ifdef R_OB
 normal=normalize(normalMatrix*w);
 #else
 normal=normalize(mat3(viewMatrix)*w);
 #endif
 #ifdef DOUBLE_SIDED
 normal*=faceDirection;
 #endif
 }`)};return m},
 /* ---------- fine wear on anything plain: every painted, moulded or cast thing gets scuffs and uneven sheen */
 wear(m){if(!this.on||m.transparent||m.roughness<.09)return m;const W=this.W;m.onBeforeCompile=WEARFN;m.userData.W=W;return m},
 /* brown and dull is timber, brown and shiny is rust, very matt is cloth */
 pick(c,r,m){const h=this.lin(c).getHSL({});const br=h.h>.03&&h.h<.115&&h.s>.18&&h.s<.80&&h.l<.40;const k=c+'|'+r+'|'+m,P=this.pk||=new Map();if(P.has(k))return P.get(k);let q=null;if(br&&m<.15&&r>=.3)q=this.mat('oakw',{obj:1,tint:c,amt:.9,s:.9,rough:r*1.35,dirt:.35});else if(br&&m>=.45)q=this.mat('rust',{obj:1,tint:c,amt:.55,s:1.1,dirt:.3});else if(r>=.93&&!m)q=this.mat('linen',{obj:1,tint:c,amt:1,dirt:.35});P.set(k,q);return q},
 /* ---------- scanned furniture */
 load(k){return this['m_'+k]||=new Promise((ok)=>{const s=document.createElement('script');s.src='md/'+k+'.js';s.onload=()=>ok(this.unpack(k));s.onerror=()=>ok(null);document.head.appendChild(s)})},
 unpack(k){const r=MDLS[k];if(!r)return null;delete MDLS[k];const[h,b]=r,bin=atob(b),A=new Uint8Array(bin.length);for(let i=0;i<A.length;i++)A[i]=bin.charCodeAt(i);let o=0;const take=(C,n)=>{const v=new C(A.buffer,o,n);o+=v.byteLength;o+=(4-o%4)%4;return v};
  const parts=h.p.map(p=>{const q=take(Uint16Array,p.c*3),n=take(Int8Array,p.c*3),u=take(Uint16Array,p.c*2),ix=take(p.w===4?Uint32Array:Uint16Array,p.i),P=new Float32Array(p.c*3),V=new Float32Array(p.c*2);for(let i=0;i<P.length;i++){const a=i%3;P[i]=h.lo[a]+q[i]/65535*(h.hi[a]-h.lo[a])}for(let i=0;i<V.length;i++){const a=i%2;V[i]=p.u0[a]+u[i]/65535*(p.u1[a]-p.u0[a])}
   const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(n,3,true));G.setAttribute('uv',new THREE.BufferAttribute(V,2));G.setIndex(new THREE.BufferAttribute(ix,1));
   const t=(c,s)=>{const x=new THREE.TextureLoader().load('md/'+k+'_'+p.m+'_'+c+'.webp');x.flipY=false;x.wrapS=x.wrapT=THREE.RepeatWrapping;x.colorSpace=s?THREE.SRGBColorSpace:THREE.NoColorSpace;x.anisotropy=4;return x};
   const nr=k==='books'&&p.m===1;if(p.g)return{G,M:new THREE.MeshStandardMaterial({color:'#dfe8ea',roughness:.1,transparent:true,opacity:.18,depthWrite:false}),g:1};const rt=nr?null:t('r');return{G,M:new THREE.MeshStandardMaterial({map:t('c',1),normalMap:t('n'),roughnessMap:rt,metalnessMap:rt,metalness:nr||!/stool|steelshelf|stackchair|pendant/.test(k)?0:1,roughness:nr?.9:1,alphaTest:p.a==='M'||p.a==='B'?.45:0,side:p.a==='M'?2:0})}});return{h,parts}},
 /* puts one in the world: at x,y,z facing ry, h metres tall (or its own size) */
 put(k,to,o={}){const g=new THREE.Group();g.position.set(o.x||0,o.y||0,o.z||0);g.rotation.y=o.ry||0;to.add(g);const p=this.load(k).then(M=>{if(!M)return;const H=M.h.hi[1]-M.h.lo[1],s=o.h?o.h/H:o.s||1;for(const q of M.parts){const m=new THREE.Mesh(q.G,o.tint?(()=>{const c=q.M.clone();c.color.set(o.tint);return c})():q.M);m.userData.keep=1;m.castShadow=!q.g;m.receiveShadow=true;m.scale.setScalar(s);g.add(m)}});this.wait.add(p);p.then(()=>this.wait.delete(p));return g},
 /* joins plain geometries: [geo,x,y,z,rx,ry,rz] */
 merge(L){let n=0,m=0;for(const[g]of L){n+=g.attributes.position.count;m+=g.index.count}const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),I=new Uint32Array(m),M4=new THREE.Matrix4(),E=new THREE.Euler();let o=0,k=0;for(const[g0,x,y,z,rx=0,ry=0,rz=0]of L){const g=g0.clone();g.applyMatrix4(M4.makeRotationFromEuler(E.set(rx,ry,rz)).setPosition(x,y,z));P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(g.attributes.uv)U.set(g.attributes.uv.array,o*2);const q=g.index.array;for(let i=0;i<q.length;i++)I[k++]=q[i]+o;o+=g.attributes.position.count}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('uv',new THREE.BufferAttribute(U,2));G.setIndex(new THREE.BufferAttribute(I,1));return G},
 cy:(r,h,n=8)=>new THREE.CylinderGeometry(r,r,h,n),
 /* a steel crowd barrier: bent tube frame, upright bars, flat feet */
 rack(){if(this.rk)return this.rk;const L=[],W=1.94,H=1.06;for(const s of[-1,1]){L.push([this.cy(.021,H-.16,10),s*W/2,.10+(H-.16)/2,0]);L.push([new THREE.TorusGeometry(.07,.021,8,8,Math.PI/2),s*(W/2-.07),H-.07,0,0,s>0?0:Math.PI,0]);L.push([new THREE.BoxGeometry(.05,.012,.56),s*(W/2-.12),.007,0]);L.push([new THREE.BoxGeometry(.035,.10,.035),s*(W/2-.12),.06,0])}for(const y of[H,.17])L.push([this.cy(.021,W-(y===H?.14:0),10),0,y,0,0,0,Math.PI/2]);for(let i=0;i<14;i++)L.push([this.cy(.0085,H-.19,6),-W/2+(i+1)*W/15,.17+(H-.19)/2,0]);return this.rk=this.merge(L)},
 /* ---------- a box with its edges knocked off, same faces and same uvs as a plain one */
 box(w,h,d){const m=Math.min(w,h,d),r=Math.min(.014,m*.2);if(m<.012||w>14||d>14||h>9)return new THREE.BoxGeometry(w,h,d);const G=new THREE.BoxGeometry(w,h,d),P=G.attributes.position,N=G.attributes.normal,E=[w/2,h/2,d/2],V=[];for(let i=0;i<24;i++){const p=[P.getX(i),P.getY(i),P.getZ(i)],n=[N.getX(i),N.getY(i),N.getZ(i)];V.push(p.map(v=>v>0?1:0).join(''));for(let a=0;a<3;a++)if(!n[a])p[a]-=Math.sign(p[a])*r;P.setXYZ(i,...p)}
  const I=[...G.index.array],fc=i=>i>>2,by={};V.forEach((k,i)=>(by[k]||=[]).push(i));const tri=(a,b,c)=>{const A=[a,b,c].map(i=>new V3(P.getX(i),P.getY(i),P.getZ(i)));const n=A[1].clone().sub(A[0]).cross(A[2].clone().sub(A[0])),q=A[0].clone().add(A[1]).add(A[2]);return n.dot(q)>0?[a,b,c]:[a,c,b]};const X=[[],[],[],[],[],[]];
  for(const k in by)X[fc(by[k][0])].push(...tri(...by[k]));const ks=Object.keys(by);for(let i=0;i<8;i++)for(let a=0;a<3;a++){const k=ks[i];if(k[a]==='1')continue;const j=k.slice(0,a)+'1'+k.slice(a+1),A=by[k],B=by[j];const f=A.map(fc).filter(q=>B.some(z=>fc(z)===q));const[a0,a1]=f.map(q=>A.find(z=>fc(z)===q)),[b0,b1]=f.map(q=>B.find(z=>fc(z)===q));X[f[0]].push(...tri(a0,a1,b0),...tri(a1,b1,b0))}
  const O=[];G.clearGroups();for(let f=0;f<6;f++){const s=O.length;O.push(...I.slice(f*6,f*6+6),...X[f]);G.addGroup(s,O.length-s,f)}G.setIndex(O);G.computeBoundingSphere();return G},
 /* ---------- what a venue's own light looks like in anything shiny: photographed from the middle of the room */
 cap(x=0,y=1.7,z=0,k=1){const R=View.R,S=View.S,g=World.g;if(!g||window.NOCAP)return;const P=this.pm||=new THREE.PMREMGenerator(R),bg=S.background;S.environment=null;const hid=[];S.children.forEach(o=>{if(o!==g&&o.visible&&!o.isLight){hid.push(o);o.visible=false}});g.position.set(-x,-y,-z);g.updateMatrixWorld(true);const sh=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;const f=S.fog;S.fog=null;let t=null;try{t=P.fromScene(S,.02,.1,80)}catch(e){console.warn('cap',e.message)}S.fog=f;R.shadowMap.autoUpdate=sh;g.position.set(0,0,0);g.updateMatrixWorld(true);hid.forEach(o=>o.visible=true);S.background=bg;if(t){this.et?.dispose();this.et=t;S.environment=World.envR=t.texture}R.setRenderTarget(null)}
};
/* small moving fires borrow from two lights that are always there, so nothing has to be rebuilt when one turns up mid-match */
const VL=(c,i,d,k)=>{const o=new THREE.Object3D();o.vl={c:new THREE.Color(c),i,d,k};(World.vls||(World.vls=[])).push(o);return o};
Object.assign(Real,{
 pool(){const n=View.mobile?1:2;World.pl=[];for(let i=0;i<n;i++){const l=new THREE.PointLight('#ff7a2a',0,6,1.7);l.position.set(0,-9,0);World.g.add(l);World.pl.push(l)}
  /* round the number of lights up, so different rooms share the same compiled shaders */
  let p=0,s=0;World.g.traverse(o=>{if(o.isPointLight)p++;else if(o.isSpotLight)s++});const up=(n,L)=>L.find(q=>q>=n)??n;for(let i=up(p,[3,6,9,12]);p<i;p++){const l=new THREE.PointLight('#000',0,.1);l.position.y=-50;World.g.add(l)}for(let i=up(s,[2,4,7,9]);s<i;s++){const l=new THREE.SpotLight('#000',0,.1,.1);l.position.y=-50;World.g.add(l)}},
 glow(){const P=World.pl,V=World.vls;if(!P||!V)return;const c=Game.cam,L=[];for(const o of V){let q=o,on=o.visible;while(on&&q.parent){q=q.parent;on=q.visible}if(!on||q!==View.S)continue;o.getWorldPosition(T1);L.push([Math.hypot(T1.x-c.tx,T1.z-c.tz),T1.x,T1.y,T1.z,o.vl])}L.sort((a,b)=>a[0]-b[0]);P.forEach((l,i)=>{const q=L[i];if(!q){l.intensity=0;return}l.position.set(q[1],q[2],q[3]);l.color.copy(q[4].c);l.distance=q[4].d;l.decay=q[4].k;l.intensity=q[4].i*(.8+.2*Math.sin(World.t*17+i*2)+.15*Math.random())});if(V.length>60)World.vls=V.filter(o=>{let q=o;while(q.parent)q=q.parent;return q===View.S})},
 /* pictures painted for one venue leave the card with it */
 free(g){const K=['map','emissiveMap','normalMap','roughnessMap','bumpMap','alphaMap'];g.traverse(o=>{if(!o.material||o.userData.keep)return;for(const m of Array.isArray(o.material)?o.material:[o.material])for(const k of K){const t=m[k];if(t&&t.dispose&&!t.isRenderTargetTexture)t.dispose()}})}
});
const WEARFN=function(s){s.uniforms.rW=Real.W;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 rP,rG;').replace('#include <begin_vertex>','#include <begin_vertex>\nrP=position;rG=normal;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D rW;uniform mat3 normalMatrix;varying vec3 rP,rG;vec3 rw;vec3 rTa,rBi;')
 .replace('#include <map_fragment>',`#include <map_fragment>
{vec3 a=abs(rG);vec2 u;if(a.y>=a.x&&a.y>=a.z){u=rP.xz;rTa=vec3(1.,0.,0.);rBi=vec3(0.,0.,1.);}else if(a.x>=a.z){u=rP.zy;rTa=vec3(0.,0.,1.);rBi=vec3(0.,1.,0.);}else{u=rP.xy;rTa=vec3(1.,0.,0.);rBi=vec3(0.,1.,0.);}rw=texture2D(rW,u*1.15+.3).rgb;float b=texture2D(rW,u*.27).b;diffuseColor.rgb*=(.78+.44*b)*(1.-.30*smoothstep(.62,.95,rw.b));}`)
 .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(rw.b-.45)*(.12+.45*smoothstep(.12,.5,roughness)),.06,1.);`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec2 q=(rw.rg*2.-1.)*(.05+.30*smoothstep(.12,.5,roughness));normal=normalize(normal+normalize(normalMatrix*rTa)*q.x+normalize(normalMatrix*rBi)*q.y);}`)};
