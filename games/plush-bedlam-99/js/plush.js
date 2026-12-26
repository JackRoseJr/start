/* Plush brawlers: how a look becomes a soft toy, the fur and cloth that cover it, and how it bends, stretches, blinks and frays. */
'use strict';
const PK=PlushSculpt.K;
/* ---------- a person's moves on a toy's body ---------- */
const Toy={DROP:.35,KL:.52,ARM:1.55,LEG:1.40,
 /* standing toys are lower than people. lying ones are not */
 hip(v){const y=v[1],up=Math.cos(v[3]*D2R)*Math.cos(v[5]*D2R);return y-this.DROP*clamp((y-.16)/.77)*(up<0?1+.8*up:1)},
 up(y){return y-this.DROP*clamp((y-.16)/.77)},
 place(r,F,c,sg,arm,sh,out,v,s,P,Q0,q2,qr,yq,rp){
  if(arm){if(F==='c')return out.set((c[0]<0?c[0]*1.3:c[0])*sg*s,c[1]*s*.95,c[2]*s*1.06).applyQuaternion(q2).add(sh);
   if(F==='r')return out.set(c[0]*sg*s,this.up(c[1])*s,c[2]*s).applyQuaternion(qr).add(rp);
   if(F==='g'){out.set(c[0]*sg*s,0,c[2]*s).applyQuaternion(yq);out.x+=P.x;out.z+=P.z;out.y=rp.y+this.up(c[1])*s;return out}return null}
  const k=this.KL;if(F==='p')return out.set(c[0]*sg*s*.75,c[1]*s*k,c[2]*s*k).applyQuaternion(Q0).add(sh);
  if(F==='r')out.set(c[0]*sg*s,(c[1]+.092)*s,c[2]*s).applyQuaternion(qr).add(rp);else if(F==='g'){out.set(c[0]*sg*s,0,c[2]*s).applyQuaternion(yq);out.x+=P.x;out.z+=P.z;out.y=rp.y+(c[1]+.092)*s}else return null;
  const H=_tA.set(sg*.102*s,-.045*s,0).applyQuaternion(Q0).add(P);H.y+=(v[1]-this.hip(v))*s;const on=1-smooth(clamp(c[1]/.24)),fy=out.y;out.sub(H);const kx=lerp(k,.62,on);out.x*=kx;out.z*=kx;out.y*=k;out.add(sh);out.y=lerp(out.y,fy,on);return out},
 /* ears and tails hang off springs */
 flop(r,Q,P,q4,p4,dt){const s=r.s,E=r.earD||_eU;for(let i=0;i<3;i++){const n=i===0?'earL':i===1?'earR':'tail',q=i<2?q4:Q,p=i<2?p4:P,b=_tA.copy(r.o[n]).applyQuaternion(q).add(p);const L=i<2?_tB.set(i?-E.x:E.x,E.y,E.z):_tB.set(0,.10,-.30);L.multiplyScalar(s).applyQuaternion(q);const S=(r.flp||(r.flp=[0,1,2].map(()=>({p:_v(),v:_v(),ok:0}))))[i];_tC.copy(b).add(L);if(!S.ok||!(dt>0)||S.p.distanceToSquared(_tC)>.7){S.p.copy(_tC);S.v.set(0,0,0);S.ok=1}
   const n0=Math.ceil(dt/.011),h=dt/n0,k=E.k&&i<2?E.k:i<2?230:150,c=i<2?9:7;for(let j=0;j<n0;j++){S.v.x+=((_tC.x-S.p.x)*k-S.v.x*c)*h;S.v.y+=((_tC.y-S.p.y)*k-S.v.y*c)*h;S.v.z+=((_tC.z-S.p.z)*k-S.v.z*c)*h;S.p.addScaledVector(S.v,h)}
   L.normalize();_tC.copy(S.p).sub(b).normalize();if(_tC.dot(L)<.55)_tC.lerp(L,.5).normalize();r.set(n,b,_qA.setFromUnitVectors(L,_tC).multiply(q))}},
 /* rubber arms and legs: the limb gets longer and thinner, and the trunk squashes when it lands */
 stretch(r){const S=(b,d,k,p)=>{if(!b)return;const m=k-p;_mS.set(p+m*d.x*d.x,m*d.x*d.y,m*d.x*d.z,0,m*d.y*d.x,p+m*d.y*d.y,m*d.y*d.z,0,m*d.z*d.x,m*d.z*d.y,p+m*d.z*d.z,0,0,0,0,1);b.matrixWorld.multiply(_mS)};
  for(let i=0;i<4;i++){const a=i<2?r.arm[i]:r.legs[i-2],k=a.k||1;if(k<1.004)continue;const p=1/Math.sqrt(k),A=r.bones[BI[(i<2?'uarm':'thigh')+a.c]],B=r.bones[BI[(i<2?'farm':'shin')+a.c]];S(A,a.d0,k,p);S(B,i<2?a.d0:a.d2,k,p)}
  const q=clamp(((r.sp&&r.sp.x[8])||0)*1.5+(r.squash||0),-.24,.16);if(Math.abs(q)>.004){const w=1/Math.sqrt(1+q);for(const n of _sqB)S(r.bones[BI[n]],_yU,1+q,w)}}};
const _tA=new V3(),_tB=new V3(),_tC=new V3(),_qA=new Q4(),_mS=new THREE.Matrix4(),_eU={x:.08,y:.25,z:0},_yU=new V3(0,1,0),_sqB=['hips','spine','chest','head'];
/* ---------- fur: thin shells over the body, each one a slice through every hair. ring gear is dyed straight into it ---------- */
const PATN={refstripe:15,plain:0,none:0,stripe:1,piping:1,checkside:13,hazard:2,dots:3,sequins:3,damask:3,hearts:14,plaid:4,patches:4,zebra:5,gradient:6,stars:7,bolt:10,chevron:10,flames:10,camo:9,splatter:9,cracks:9,deadstatic:9,feather:8,wraps:8,ribs:8,number:0,collar:0,digits:12,circuit:12,net:12,webs:12,barcode:15,pinstripe:15,checks:11};
const CLOTH=`
uniform vec4 uLow,uTopS,uBoot,uArm;uniform vec3 uLowC,uLowC2,uTopC,uTopC2,uBootC,uBootC2,uWrC,uGlC,uMkC,uMkC2;uniform vec4 uMk;uniform float uBelt;
float cBand(float x,float a,float b){return step(a,x)*step(x,b);}
float cHem(vec3 p){float ax=abs(p.x);return uLow.w>.5?.285+ax*.62:uLow.y;}
float cNeck(vec3 p){float ax=abs(p.x);return uTopS.x<1.5?mix(uTopS.y-.15,uTopS.y+.02,smoothstep(.055,.10,ax)):uTopS.y;}
float cLow(vec3 p,vec3 z){return z.x*step(.001,uLow.x)*step(p.y,uLow.x)*step(cHem(p),p.y);}
float cTop(vec3 p,vec3 z){float o=uTopS.x>3.5&&p.z>0.?step(.05+.08*smoothstep(.6,.78,p.y),abs(p.x)):1.;return max(z.x*step(.5,uTopS.x)*step(p.y,cNeck(p))*step(uTopS.z,p.y)*o,z.y*step(abs(p.x),uTopS.w)*step(.5,uTopS.x));}
float cBoot(vec3 p,vec3 z){return z.x*step(p.y,uBoot.x);}
float cArm(vec3 p,vec3 z){float ax=abs(p.x);return z.y*max(cBand(ax,uArm.x,uArm.y),step(uArm.z,ax));}
float cMaskD(vec3 p){float ax=abs(p.x),dx=ax-uMk.y,dy=p.y-uMk.z,a=atan(dy,dx),m=uMk.x;float k=m>3.5&&m<4.5?1.+.17*sin(a*7.):m>5.5?1.+.22*sin(a*5.+.6):1.;float d=length(vec2(dx/.102,(dy-.22*dx)/.074))/k;float br=max(abs(dy+.004)/.028,step(uMk.y,ax)*9.);return min(d,br);}
float cMask(vec3 p,vec3 z){float m=uMk.x;if(m<.5||z.z<.5)return 0.;float f=step(-.02,p.z);if(m>1.5&&m<2.5)return step(uMk.z-.072,p.y);if(m>2.5&&m<3.5)return step(0.,p.x);if(m>4.5&&m<5.5)return max(step(abs(p.x),.045)*step(uMk.z-.02,p.y),step(cMaskD(p),1.)*f*step(0.,p.x));return step(cMaskD(p),1.)*f;}
float cCover(vec3 p,vec3 z){return max(max(max(cLow(p,z),cTop(p,z)),max(cBoot(p,z),cArm(p,z))),cMask(p,z));}`;
const CLOTHF=`
float pStar(vec2 q){float a=atan(q.x,q.y),r=length(q);float k=cos(floor(.5+a/1.2566)*1.2566-a)*r;return step(k,.17)+step(r,.0);}
vec3 cPat(float id,vec3 p,vec3 a,vec3 b){float t=0.,ax=abs(p.x);vec2 q=vec2(atan(p.x,p.z)*.19,p.y);if(id<.5)return a;
 if(id<1.5)t=step(abs(p.z+.01),.034)*step(.06,ax);else if(id<2.5)t=step(.5,fract((q.x+q.y)*11.));else if(id<3.5)t=step(length(fract(q*vec2(17.,17.))-.5),.27);else if(id<4.5)t=.5*step(.55,fract(q.x*13.))+.5*step(.55,fract(q.y*13.));else if(id<5.5)t=step(.12,sin(q.y*62.+sin(q.x*34.)*2.2));else if(id<6.5)t=smoothstep(.5,.18,p.y);
 else if(id<7.5)t=pStar(fract(q*vec2(12.,12.))-.5);else if(id<8.5)t=step(.5,fract(q.y*17.));else if(id<9.5)t=step(.18,sin(q.x*41.+sin(q.y*33.)*2.)*sin(q.y*37.+sin(q.x*27.)*1.7));else if(id<10.5)t=step(.5,fract(q.y*9.-abs(fract(q.x*8.)-.5)*1.6));else if(id<11.5)t=mod(floor(q.x*17.)+floor(q.y*17.),2.);else if(id<12.5)t=max(step(.86,fract(q.x*15.)),step(.86,fract(q.y*15.)));else if(id<13.5)t=step(abs(p.z+.01),.05)*step(.06,ax)*mod(floor(p.z*42.)+floor(q.y*42.),2.);else if(id<14.5){vec2 h=(fract(q*12.)-.5)*3.;h.y=h.y*1.1-.2*sqrt(abs(h.x))+.1;t=step(length(h),.72);}else t=step(.62,fract(q.x*26.));
 return mix(a,b,t);}
vec4 cDress(vec3 p,vec3 z){vec4 o=vec4(0.);float ax=abs(p.x);
 if(cTop(p,z)>.5){o=vec4(cPat(uTopP,p,uTopC,uTopC2),1.);float e=min(abs(p.y-cNeck(p)),abs(ax-uTopS.w)*step(.5,z.y)+step(z.y,.5));if(e<.014)o.rgb=uTopC2;if(uTopS.x>3.5&&p.z>0.&&ax<.066+.08*smoothstep(.6,.78,p.y))o.rgb=uTopC2;}
 if(cLow(p,z)>.5){o=vec4(cPat(uLow.z,p,uLowC,uLowC2),1.);if(uLow.w>.5&&p.y<cHem(p)+.013)o.rgb=uLowC2;if(p.y>uLow.x-.032)o.rgb=uBelt>.5?vec3(.03,.026,.026):uLowC2;if(uBelt>.5&&p.y>uLow.x-.04&&ax<.032&&p.z>0.)o.rgb=vec3(.75,.55,.18);}
 if(cBoot(p,z)>.5){o=vec4(uBootC,1.);if(p.y>uBoot.x-.026)o.rgb=uBootC2;if(p.y<.030)o.rgb=mix(uBootC2,vec3(.9),.25)*.8;if(p.z>.05&&p.y>.07&&p.y<uBoot.x-.03&&ax>.09&&ax<.165&&fract(p.y*36.)<.42)o.rgb=uBootC2;}
 if(cArm(p,z)>.5){o=vec4(ax>uArm.z?uGlC:uWrC,1.);if(ax<=uArm.z&&min(abs(ax-uArm.x),abs(ax-uArm.y))<.007)o.rgb*=.72;}
 if(cMask(p,z)>.5){float d=cMaskD(p),f=step(-.02,p.z);o=vec4(uMkC,1.);if(d>.80&&d<1.&&f>.5)o.rgb=uMkC2;if(uMk.x>1.5&&uMk.x<3.5&&d<1.&&f>.5)o.rgb=uMkC2;if(uMk.x>1.5&&uMk.x<2.5&&p.y<uMk.z-.058)o.rgb=uMkC2;}
 return o;}`;
function furMaterial(u,yarn){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,metalness:0});m.envMapIntensity=.9;m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float furLen;attribute vec3 zn;uniform float uLen,uFluff,uN,uIK;uniform vec3 uBend;varying vec3 vRest,vZn;varying float vS;'+CLOTH).replace('#include <begin_vertex>','#include <begin_vertex>\n vec3 rp=position*uIK;float sh=uN<.5?0.:pow(float(gl_InstanceID)/uN,.85);float cv=cCover(rp,step(.5,zn));float fl=uLen*furLen*uFluff*(1.-cv);vec3 bd=uBend-objectNormal*dot(uBend,objectNormal);transformed+=objectNormal*(sh*fl+cv*uLen*.42)+bd*sh*sh*fl*1.4+vec3(0.,-1.,0.)*sh*sh*fl*.35;vRest=rp;vZn=zn;vS=sh;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform float uDens,uCurl,uWorn,uTopP,uFlash;uniform vec3 uGlow;varying vec3 vRest,vZn;varying float vS;float gCl;
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}`+CLOTH+CLOTHF).replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 zz=step(.5,vZn);vec4 cd=cDress(vRest,zz);gCl=cd.a;if(cd.a>.5){if(vS>.001)discard;float wv=sin(vRest.y*820.)*sin((vRest.x+vRest.z)*820.);vec3 n0=h33(floor(vRest*420.));diffuseColor.rgb=cd.rgb*(.90+.10*n0.x+.05*wv);}else{
 vec3 q=vRest*uDens;q+=vec3(sin(q.y*.55+vS*4.),sin(q.z*.5+vS*3.6),sin(q.x*.6+vS*4.2))*vS*uCurl*.55;vec3 fq=fwidth(vRest*uDens);float far=smoothstep(.55,1.7,length(fq)*.62);vec3 ce=floor(q),rn=mix(h33(ce),vec3(.5),far*.75),f=fract(q)-.5-(rn-.5)*.45;float d=length(f)*(1.-far*.6),L=.45+.55*rn.x,tuft=h33(floor(vRest*uDens*.16)+7.).x;L*=.78+.3*tuft;vec3 wr=h33(floor(vRest*13.)+3.);L*=1.-uWorn*smoothstep(.35,.85,wr.x)*.75;
 if(vS>.001){if(vS>L||d>.60*(1.-pow(vS/L,1.3)*.74))discard;}
 float occ=mix(.50,1.16,pow(clamp(vS*1.05,0.,1.),.75));diffuseColor.rgb*=occ*(.80+.36*rn.y)*(.88+.22*tuft);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.10,1.02,.90),rn.z*.6);}}`).replace('#include <opaque_fragment>',`{float ndv=1.-abs(dot(normalize(vViewPosition),normal));float ff=1.-gCl*.7;outgoingLight+=diffuseColor.rgb*.035;outgoingLight+=diffuseColor.rgb*(pow(ndv,2.6)*(.35+.65*vS))*(reflectedLight.indirectDiffuse*1.4+reflectedLight.directDiffuse*.8)*ff;{float mx=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(mx>.55)outgoingLight*=(.55+(1.-exp(-(mx-.55)*1.25))*.42)/mx;}outgoingLight+=uGlow*diffuseColor.rgb+vec3(uFlash*.3);}
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'plushfur4';return m}
/* felt, knitting, plastic, glass and tin, all in one mesh: roughness, metal and stitch ride along with every corner */
function bitsMaterial(u){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:0,side:THREE.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uIK:u.uIK,uGlow:u.uGlow,uFlash:u.uFlash,uEye:u.uEye});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 mt;uniform float uIK;varying vec3 vM,vR3;').replace('#include <begin_vertex>','#include <begin_vertex>\n vM=mt;vR3=position*uIK;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uGlow,uEye;uniform float uFlash;varying vec3 vM,vR3;float bh(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}').replace('#include <color_fragment>','#include <color_fragment>\n if(vM.z>.75){float r=sin((atan(vR3.x,vR3.z)+vR3.y*.2)*78.),q=sin(vR3.y*300.+r*1.2);diffuseColor.rgb*=.78+.22*smoothstep(-.8,.7,r)*(.75+.25*q);}else if(vM.z>.2)diffuseColor.rgb*=.86+.20*bh(floor(vR3*330.));').replace('#include <roughnessmap_fragment>','float roughnessFactor=vM.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vM.y;').replace('#include <opaque_fragment>','{float mx=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(mx>.55)outgoingLight*=(.55+(1.-exp(-(mx-.55)*1.25))*.42)/mx;}if(vM.z<-.5)outgoingLight=diffuseColor.rgb*1.0+uEye;outgoingLight+=uGlow*diffuseColor.rgb+vec3(uFlash*.3);\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'plushbits4';return m}
/* ---------- from a brawler's look to a toy ---------- */
const _lum=PlushSculpt.lum,_mix=PlushSculpt.mix;
const lift=c=>_lum(c)<.13?_mix(c,'#6a6472',.30):_lum(c)>.96?_mix(c,'#e8e0d4',.35):c;
const HATCUT=new Set(['none','ears','batears','mane','gills','spiderlegs']),FRINGE=new Set(['bandit','patch','beak','snout','filter','tusks']);
function toyOf(l){const seam=l.toy&&l.toy[0]==='@'?l.toy.slice(1):null,q={kind:seam?null:l.toy||'bear',look:seam,m:lift(l.fur||l.maskC||'#a5713f')};if(l.fur==='natural')delete q.m;
 if(!seam&&q.m){const c2=l.fur2||(_lum(l.maskC2||'#ffffff')>.52?l.maskC2:_mix(q.m,'#fff6e6',.62));q.l=c2;if(l.fur3)q.d=l.fur3;if(l.pat)q.pat=l.pat;if(l.stripes)q.stripe=l.stripes}if(l.patn&&l.patn!=='none'){if(l.patn==='stripe')q.stripe=[l.patC,30];else q.pat=[l.patn,l.patC]}
 q.fat=+(.95+.27*(+l.fat||0)+.05*((+l.mus||1)-1)).toFixed(3);q.limb=+(.96+.30*((+l.mus||1)-1)*.6+.12*(+l.fat||0)).toFixed(3);if(seam&&l.fat==null)q.fat=1;
 const w=[];if(l.nk&&l.nk!=='none')w.push([l.nk,l.nkC||'#c8323c',l.nkC2||'#f2e6cc']);if(l.hat&&!HATCUT.has(l.hat)){const c2=l.hatC2||(l.maskC2&&l.maskC2!==l.hatC?l.maskC2:'#f2ede2');if(l.hat==='horns'||l.hat==='bullhorns')q.horn='bull';else if(l.hat==='ramhorns')q.horn='ram';else if(l.hat==='bandana')w.push(['band',l.hatC,c2]);else w.push([l.hat,l.hatC||'#8e1b1f',c2])}if(l.gear&&l.gear!=='none'&&!FRINGE.has(l.gear))w.push([l.gear,l.gearC||'#141416',l.gear==='goggles'||l.gear==='visor'?l.pyro||'#7fd0ff':'#f2ede2']);if(l.gear==='tusks')q.kind=q.kind==='pig'?'boar':q.kind;
 if(!seam||w.length||l.own===0)q.wear=w;
 if(l.furLen!=null&&l.furLen!=='')q.len=+l.furLen;if(l.furCurl!=null&&l.furCurl!=='')q.curl=+l.furCurl;if(l.eyeP&&l.eyeP!=='none')q.eye=l.eyeP;if(l.odd)q.odd=1;if(l.oneeye)q.oneeye=1;if(l.pit)q.pit=1;if(l.fang)q.fang=1;if(l.horn&&l.horn!=='none')q.horn=l.horn;
 if(l.boots!=='bare')q.boot=1;if(!['none','suspenders','harness','bandeau'].includes(l.top))q.top=1;if(l.low==='skirt'||l.low==='kilt')q.skirt=[l.lowC,l.lowC2];if(l.logo&&l.logo!=='none')q.badge=/back/.test(l.logoAt||'')?'back':l.logoAt==='thigh'?'low':'front';return q}
const MSK={none:0,luchador:2,split:3,halfmask:3,boltface:4,burst:4,burning:4,claws:4,tigermask:4,starface:6,sunface:6,gilded:2,goalie:2,cross:5,checks:1,web:2,racer:5,visor:1,shark:1,bat:6,bird:4,owl:6,mothmask:6,robot:1,wave:5,waves:4,drips:4,heartmask:1,thirdeye:5,crackmask:3,steps:1,petals:6,clownmask:6,plaidmask:1,grille:1};
function dressUp(l,u){const C=(k,c)=>u[k].value.set(c||'#17171a'),bare=l.nude;const lo={trunks:[.515,0,1],longtrunks:[.515,.262,0],shorts:[.515,.215,0],tights:[.515,.075,0],pants:[.52,.07,0],jeans:[.52,.07,0],cargo:[.52,.09,0],skirt:[.515,0,1],kilt:[.515,.262,0]}[l.low]||[0,0,0];
 u.uLow.value.set(lo[0],lo[1],PATN[l.lowPat]||0,lo[2]);C('uLowC',l.lowC);C('uLowC2',l.lowC2);u.uBelt.value=l.belt||l.low==='jeans'?1:0;
 const tp={singlet:[1,.79,.49,0],bib:[1,.76,.49,0],suspenders:[1,.76,.49,0],harness:[1,.74,.60,0],tank:[1,.80,.49,0],bandeau:[2,.72,.60,0],croptop:[2,.80,.60,.25],tee:[2,.81,.49,.29],polo:[2,.82,.49,.29],jersey:[2,.81,.47,.31],mesh:[2,.80,.49,.3],hoodie:[2,.83,.47,.47],longsleeve:[2,.82,.49,.47],turtleneck:[2,.86,.49,.47],waistcoat:[4,.80,.47,0],vest:[4,.80,.47,0]}[l.top]||[0,0,0,0];
 u.uTopS.value.set(...tp);u.uTopP.value=PATN[l.topPat]||0;C('uTopC',l.topC);C('uTopC2',l.topC2);const bt={tall:.195,work:.165,sneaker:.105,kick:.235,western:.205}[l.boots]||0;u.uBoot.value.set(bt,0,0,0);C('uBootC',l.bootC);C('uBootC2',l.bootC2);
 const wr=l.wrist==='tape'||l.wrist==='band'?[.425,.478]:l.wrist==='long'?[.36,.478]:[9,9];u.uArm.value.set(wr[0],wr[1],l.glove==='full'?.478:9,0);C('uWrC',l.wristC);C('uGlC',l.gloveC);
 u.uMk.value.set(l.mk!=null?+l.mk:l.toy&&l.toy[0]==='@'||l.nomask?0:l.mask&&l.mask!=='none'?MSK[l.mask]??1:0,.095,1.02,0);let a=l.mkC||l.maskC2||'#17171a',b=l.mkC2||l.maskC||'#f0b429';const fur=l.fur&&l.fur!=='natural'?l.fur:l.maskC||'#a5713f',near=(x,y)=>{const p=hx(x),q=hx(y);return Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])+Math.abs(p[2]-q[2])<120};if(near(a,fur))a=near('#17171a',fur)?'#f2ede2':'#17171a';if(near(b,a))b=near(l.lowC2||'#f0b429',a)?'#f2ede2':l.lowC2;C('uMkC',a);C('uMkC2',b)}
/* where an ear points, so floppy ones swing down and tall ones wag */
const EARD={elephant:{x:.26,y:-.03,z:0,k:120},mammoth:{x:.26,y:-.03,z:0,k:120},dog:{x:.06,y:-.30,z:0,k:110},lop:{x:.06,y:-.34,z:0,k:100},rabbit:{x:.03,y:.42,z:0,k:130},'@waffles':{x:.06,y:-.30,z:0,k:110},'@clover':{x:.06,y:-.34,z:0,k:100},'@tuba':{x:.26,y:-.03,z:0,k:120},'@moth':{x:.12,y:.22,z:.04,k:150}};
/* ---------- one toy in the world ---------- */
class Body{
 static part(op,l,q){const p=toyOf(l),k=JSON.stringify(p)+l.h+'|'+q,M=Forge.C||=new Map();let r=M.get(k);if(r){M.delete(k);M.set(k,r);return r}r=Forge.run('toy',p,q);M.set(k,r);r.then(()=>r.ok=1,()=>M.delete(k));if(M.size>(View.mobile?10:28))M.delete(M.keys().next().value);return r}
 static coat(){return false}
 static async make(l,q=1){return new Body(l,await Body.part('toy',l,q),q>1.9)}
 static async quick(l){return new Body(l,await Body.part('toy',l,1),false)}
 dress(){}tuck(){}
 constructor(l,r,plain){this.look=l;const s=this.s=lookScale(l),S=s*PK;this.fat=r.meta.fat;this.rig=new Rig(r.J,s);this.rig.earD=EARD[l.toy];this.rig.cap=r.capsB||(r.capsB=Body.caps(r,this.rig));this.group=new THREE.Group();this.mats=[];this.tex={late:0};this.plain=plain;
  const c=()=>({value:new THREE.Color()}),v4=()=>({value:new THREE.Vector4()});this.u={uLen:{value:r.meta.len*S},uFluff:{value:1},uBend:{value:new V3()},uDens:{value:118},uCurl:{value:r.meta.curl},uWorn:{value:0},uN:{value:0},uIK:{value:1/S},uFlash:{value:0},uGlow:c(),uEye:c(),uBelt:{value:0},uTopP:{value:0},uLow:v4(),uTopS:v4(),uBoot:v4(),uArm:v4(),uMk:v4()};for(const k of['uLowC','uLowC2','uTopC','uTopC2','uBootC','uBootC2','uWrC','uGlC','uMkC','uMkC2'])this.u[k]=c();dressUp(l,this.u);this.u.uMk.value.z=r.meta.eyeY;if(l.glow)this.u.uEye.value.set(l.glow).multiplyScalar(1.6);
  /* bodies share their shapes: the arrays belong to the sculpt, the buffers to this one */
  const B=r.body,A=(a,n,N=THREE.BufferAttribute)=>new N(a,n),big=B.big||(B.big=scaleTo(B.pos,S)),g=new THREE.InstancedBufferGeometry(),zn=B.zn||(B.zn=(()=>{const o=new Uint8Array(B.zone.length*3);B.zone.forEach((z,i)=>{if(z)o[i*3+(z===1?0:z===2?1:2)]=255});return o})());
  g.setAttribute('position',A(big,3));g.setAttribute('normal',A(B.nor,3));g.setAttribute('color',A(B.col,3));g.setAttribute('furLen',A(B.fur,1));g.setAttribute('zn',new THREE.BufferAttribute(zn,3,true));g.setAttribute('skinIndex',A(B.si,4));g.setAttribute('skinWeight',A(B.sw,4));g.setIndex(A(B.idx,1));this.ig=g;
  this.mat=furMaterial(this.u);this.mesh=this.add(g,this.mat,0);this.shells(plain?5:View.mobile?8:16);
  if(!plain){const sh=new THREE.BufferGeometry();for(const k of['position','normal','skinIndex','skinWeight'])sh.setAttribute(k,g.attributes[k]);sh.setIndex(g.index);this.sh=this.add(sh,shadowOnly(),1);this.sh.receiveShadow=false;this.shG=sh}
  const bm=this.bm=bitsMaterial(this.u);this.trim=this.add(bitGeo(r.trim,S),bm,1);this.eye={};for(const k of['open','shut','dizzy','shout']){const m=this.eye[k]=this.add(bitGeo(r.eyes[k],S),bm,0);m.visible=k==='open'}
  if(r.badge&&!plain){const b=r.badge,G=new THREE.BufferGeometry(),n=b.pos.length/3,bi=BI[l.logoAt==='thigh'?'hips':'chest'],si=new Uint16Array(n*4),sw=new Float32Array(n*4);for(let i=0;i<n;i++){si[i*4]=bi;sw[i*4]=1}G.setAttribute('position',A(b.big||(b.big=scaleTo(b.pos,S)),3));G.setAttribute('normal',A(b.nor,3));G.setAttribute('uv',A(b.uv,2));G.setAttribute('skinIndex',A(si,4));G.setAttribute('skinWeight',A(sw,4));G.setIndex(A(b.idx,1));const t=badgeTex(l);this.badge=this.add(G,new THREE.MeshStandardMaterial({map:t,roughness:.9,alphaTest:.5,side:THREE.DoubleSide}),0);this.badge.material.userData.t=t}
  if(['cape','robe','duster','tails'].includes(l.over)){this.cape=new Cape(l,this.rig);this.group.add(this.cape.m);this.over=this.cape.m}
  this.fx={cur:-1,t:0,bl:1+Math.random()*3,talk:0,jaw:0};this.rig.after=(dt,fl)=>{if(this.cape&&this.cape.m.visible)this.cape.step(dt,fl);this.tick(dt)};this.wear(l.overOn==='match')}
 add(g,mat,cast){const k=new THREE.SkinnedMesh(g,mat);k.bindMode='detached';k.bind(this.rig.skel,new THREE.Matrix4());k.frustumCulled=false;k.castShadow=!!cast;k.receiveShadow=true;k.matrixAutoUpdate=false;this.group.add(k);this.mats.push(mat);return k}
 static caps(r,rig){const D={},E=(a,b)=>rig.rest[BI[b]].clone().sub(rig.rest[BI[a]]).divideScalar(rig.s),N={uarmL:'farmL',uarmR:'farmR',farmL:'handL',farmR:'handR',thighL:'shinL',thighR:'shinR',shinL:'footL',shinR:'footR',handL:'f1L',handR:'f1R'};for(const c of r.caps)D[c.a]={b:BI[c.a],e:Array.isArray(c.e)?new V3(...c.e):E(c.a,N[c.a]),r:c.r,k:c.k};return D}
 shells(n){n=Math.round(n);if(n===this.nS)return;this.nS=n;this.ig.instanceCount=n+1;this.u.uN.value=n}
 wear(v){if(this.over)this.over.visible=!!v;this.worn=!!v}
 face(n){this.want=n}
 tick(dt){const f=this.fx,u=this.u,r=this.rig;if(!this.plain&&r.ok&&View.C){/* fewer hairs far away, or when the ring is full */const n=Game&&Game.ws?Game.ws.length:1,C=View.C,p=r.pos[2],d=Math.max(.6,Math.hypot(p.x-C.position.x,p.y-C.position.y,p.z-C.position.z)),px=(View.H||innerHeight)*this.s/(d*Math.tan(C.fov*Math.PI/360)*2),mx=View.mobile?(n>4?6:n>2?9:12):(n>6?10:n>4?14:n>2?20:26);this.shells(clamp(px/26,4,mx))}
  if(r.ok&&dt>0){const v=r.mo.vP;u.uBend.value.lerp(MT.set(-v.x*.10,-v.y*.07,-v.z*.10).clampLength(0,.75),Math.min(1,dt*9))}
  f.bl-=dt;let e=this.want==='out'?'dizzy':this.want==='hurt'?'shut':'open';if(e==='open'&&f.bl<0){e='shut';if(f.bl<-.12)f.bl=1.4+Math.random()*3.6}for(const k of['open','shut','dizzy'])this.eye[k].visible=k===e;
  let j=this.want==='shout'?1:this.want==='out'?.6:0;if(f.talk>0){f.talk-=dt;f.tp=(f.tp||0)+dt*13;j=Math.sin(f.tp)*Math.sin(f.tp*.37+1)>-.1?1:0}this.eye.shout.visible=j>.3;f.jaw=j}
 dispose(){this.gone=1;this.group.removeFromParent();if(this.bl){this.bl.removeFromParent();this.bl=null}this.group.children.slice().forEach(m=>{if(m.isMesh){m.geometry.dispose();m.material.userData.t?.dispose();m.material.map?.dispose()}});this.rig.skel.dispose()}}
let _so;const shadowOnly=()=>_so||(_so=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}));
const scaleTo=(p,k)=>{const o=new Float32Array(p.length);for(let i=0;i<p.length;i++)o[i]=p[i]*k;return o};
function bitGeo(b,S){const g=new THREE.BufferGeometry(),n=b.pos.length/3,A=(a,k)=>new THREE.BufferAttribute(a,k);if(!b.big){b.big=scaleTo(b.pos,S);b.si=new Uint16Array(n*4);b.sw=new Float32Array(n*4);for(let i=0;i<n;i++){b.si[i*4]=b.bone[i];b.sw[i*4]=1}}g.setAttribute('position',A(b.big,3));g.setAttribute('normal',A(b.nor,3));g.setAttribute('color',A(b.col,3));g.setAttribute('mt',A(b.mat,3));g.setAttribute('skinIndex',A(b.si,4));g.setAttribute('skinWeight',A(b.sw,4));g.setIndex(A(b.idx,1));return g}
/* a round felt patch with the brawler's mark, stitched round the edge */
function badgeTex(l){const N=256,c=cv(N,N),x=c.getContext('2d'),a=l.logoBg||l.lowC||'#17171a';let b=l.logoC&&l.logoC!==a?l.logoC:l.lowC2||'#f2ede2';x.fillStyle=a;x.beginPath();x.arc(N/2,N/2,N*.47,0,7);x.fill();const r=rng(5);for(let i=0;i<2600;i++){x.fillStyle=r()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.07)';x.fillRect(r()*N,r()*N,3,1.4)}x.globalCompositeOperation='destination-in';x.beginPath();x.arc(N/2,N/2,N*.47,0,7);x.fill();x.globalCompositeOperation='source-over';x.strokeStyle=b;x.lineWidth=5;x.setLineDash([13,9]);x.beginPath();x.arc(N/2,N/2,N*.42,0,7);x.stroke();x.setLineDash([]);const c2=cv(N,N),y=c2.getContext('2d');logo(y,l.logo,b,N/2,N/2,N*.255,l);x.drawImage(c2,0,0);return ctex(c)}
