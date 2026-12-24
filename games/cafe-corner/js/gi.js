// Baked light. Blender traced the room once for each kind of light (sky, low morning sun, low evening sun, bar lamps, table
// lamps). Here those are mixed for the time of day: a light map for walls and floor, and a grid of small light samples for
// everything that moves. Reflections come from a picture of the room itself, lined up with its walls.
import * as THREE from 'three';
import {ROOM} from './plan.js';
export const GROUPS=['sky','am','pm','bar','pend'];
const one=new THREE.DataTexture(new Uint8Array([90,90,90,255]),1,1);one.needsUpdate=true;
export const GI={uLM:{value:one},uVol:{value:null},uPO:{value:new THREE.Vector3()},uPS:{value:new THREE.Vector3(1,1,1)},uPN:{value:new THREE.Vector3(1,1,1)},uB0:{value:new THREE.Vector3(ROOM.x0,0,ROOM.z0)},uB1:{value:new THREE.Vector3(ROOM.x1,ROOM.h,ROOM.z1)},uEP:{value:new THREE.Vector3(-1.2,1.55,1.3)},uAvg:{value:1},uSkyA:{value:new THREE.Color(1,1,1)},uGndA:{value:new THREE.Color(.3,.3,.3)},uT:{value:0},uFire:{value:new THREE.Vector4(-7,.35,-1.5,0)}};
const C=THREE.ShaderChunk;

C.envmap_physical_pars_fragment=C.envmap_physical_pars_fragment.replace('reflectVec = inverseTransformDirection( reflectVec, viewMatrix );',`reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
#ifdef CAFE_GI
if(all(greaterThan(vGp,uB0-.3))&&all(lessThan(vGp,uB1+.3))){vec3 rv=reflectVec+vec3(1e-5),a=(uB1-vGp)/rv,b=(uB0-vGp)/rv,f=max(a,b);float t=max(min(min(f.x,f.y),f.z),.02);reflectVec=normalize(vGp+rv*t-uEP);}
#endif`);
C.lights_fragment_maps=`#ifdef CAFE_GI
{vec3 gN=inverseTransformDirection(geometryNormal,viewMatrix);
#ifdef CAFE_LM
 vec3 gE=texture2D(uLM,vLm).rgb;
#else
 vec3 gE=giAmbient(vGp,gN);
#endif
 vec3 fd=uFire.xyz-vGp;float f2=dot(fd,fd);gE+=vec3(1.,.42,.12)*uFire.w*(max(dot(gN,normalize(fd)),0.)*.8+.2)/(f2+.25);
 iblIrradiance+=gE*vAo;
 #if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
 float gO=clamp(dot(gE,vec3(.3,.6,.1))/uAvg,.12,1.25)*mix(vAo,1.,.25);
 radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness)*gO;
 #ifdef USE_CLEARCOAT
 clearcoatRadiance+=getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness)*gO;
 #endif
 #endif
}
#else
`+C.lights_fragment_maps+'\n#endif';
C.project_vertex=C.project_vertex+`
#ifdef CAFE_GI
{vec4 gp=vec4(transformed,1.);
#ifdef USE_INSTANCING
gp=instanceMatrix*gp;
#endif
vGp=(modelMatrix*gp).xyz;
#ifdef CAFE_AO
vAo=ao;
#else
vAo=1.;
#endif
#ifdef CAFE_LM
vLm=lmuv;
#endif
}
#endif`;
C.common=C.common+`
#ifndef CAFE_VERT
#ifdef CAFE_GI
varying vec3 vGp;varying float vAo;uniform sampler2D uLM;uniform highp sampler3D uVol;uniform vec3 uPO,uPS,uPN,uB0,uB1,uEP,uSkyA,uGndA;uniform float uAvg;uniform vec4 uFire;
#ifdef CAFE_LM
varying vec2 vLm;
#endif
vec3 giCube(vec3 p,vec3 n){vec3 q=(p-uPO)/uPS;vec2 h=(vec2(q.x,q.z)+.5)/vec2(uPN.x,uPN.z);float l=clamp(q.y,0.,uPN.y-1.)+.5,k=uPN.y*6.;vec3 m=n*n;ivec3 s=ivec3(n.x<0.?1:0,n.y<0.?3:2,n.z<0.?5:4);
  return m.x*texture(uVol,vec3(h,(float(s.x)*uPN.y+l)/k)).rgb+m.y*texture(uVol,vec3(h,(float(s.y)*uPN.y+l)/k)).rgb+m.z*texture(uVol,vec3(h,(float(s.z)*uPN.y+l)/k)).rgb;}
vec3 giAmbient(vec3 p,vec3 n){float o=max(max(uB0.x-.05-p.x,p.z-uB1.z-.05),max(p.x-uB1.x,uB0.z-p.z));vec3 a=mix(uGndA,uSkyA,n.y*.5+.5);return o>.5?a:mix(giCube(p,n),a,smoothstep(.0,.5,o));}
#endif
#endif
#ifdef CAFE_VERT
#ifdef CAFE_GI
varying vec3 vGp;varying float vAo;
#ifdef CAFE_AO
attribute float ao;
#endif
#ifdef CAFE_LM
attribute vec2 lmuv;varying vec2 vLm;
#endif
#endif
#endif`;
// give a material the room's light. lm: it has light-map coordinates; ao: it has baked corner shade
export function gi(m,{lm=false,ao=false}={}){
  m.defines={...(m.defines||{}),CAFE_GI:1};if(lm)m.defines.CAFE_LM=1;if(ao)m.defines.CAFE_AO=1;
  const was=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=(s,r)=>{was.call(m,s,r);Object.assign(s.uniforms,GI);s.vertexShader='#define CAFE_VERT\n'+s.vertexShader;};
  m.customProgramCacheKey=()=>key+'|gi'+(lm?'l':'')+(ao?'a':'');m.userData.gi=true;return m;
}
const half=THREE.DataUtils.fromHalfFloat,toHalf=THREE.DataUtils.toHalfFloat;
export class Light{
  constructor(renderer){this.r=renderer;this.w=GROUPS.map(()=>new THREE.Color(0,0,0));}
  async load(url,tex){const d=await(await fetch(url+'light.json')).json();this.d=d;const P=d.n,n=P[0]*P[1]*P[2]*6;
    this.src=GROUPS.map(g=>{const b=atob(d.probes[g]),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);const h=new Uint16Array(u.buffer),f=new Float32Array(h.length);for(let i=0;i<f.length;i++)f[i]=half(h[i]);return f;});
    this.vol=new Uint16Array(n*4);const t=new THREE.Data3DTexture(this.vol,P[0],P[2],P[1]*6);t.format=THREE.RGBAFormat;t.type=THREE.HalfFloatType;t.minFilter=t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=t.wrapR=THREE.ClampToEdgeWrapping;t.unpackAlignment=1;GI.uVol.value=t;GI.uPO.value.fromArray(d.o);GI.uPS.value.fromArray(d.s);GI.uPN.value.fromArray(P);
    this.maps=await Promise.all(GROUPS.map(g=>tex(url+'light_'+g+'.webp')));for(const m of this.maps){m.colorSpace=THREE.NoColorSpace;m.generateMipmaps=false;m.minFilter=m.magFilter=THREE.LinearFilter;m.flipY=true;m.needsUpdate=true;}
    this.rt=new THREE.WebGLRenderTarget(d.w,d.h,{type:THREE.HalfFloatType,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});GI.uLM.value=this.rt.texture;
    const u={};GROUPS.forEach((g,i)=>{u['t'+i]={value:this.maps[i]};u['w'+i]={value:new THREE.Vector3()};});
    this.mix=new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;'+GROUPS.map((g,i)=>`uniform sampler2D t${i};uniform vec3 w${i};`).join('')+'void main(){vec3 c=vec3(0.),q;'+GROUPS.map((g,i)=>`q=texture2D(t${i},u).rgb;c+=q*q*w${i};`).join('')+'gl_FragColor=vec4(c,1.);}'});
    this.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.mix);this.q.frustumCulled=false;this.qs=new THREE.Scene();this.qs.add(this.q);this.cam=new THREE.Camera();return this;}
  // weights: one colour per group
  set(w){let ch=false;w.forEach((c,i)=>{if(Math.abs(c.r-this.w[i].r)+Math.abs(c.g-this.w[i].g)+Math.abs(c.b-this.w[i].b)>.012*(1+c.r)){this.w[i].copy(c);ch=true;}});if(!ch)return false;
    const P=this.d.n,X=P[0],Y=P[1],Z=P[2],o=this.vol,k=Math.PI;let avg=0;for(let f=0;f<6;f++)for(let y=0;y<Y;y++)for(let z=0;z<Z;z++)for(let x=0;x<X;x++){const s=((y*Z+z)*X*6+x*6+f)*3,t=((f*Y+y)*X*Z+z*X+x)*4;let r=0,g=0,b=0;for(let i=0;i<5;i++){const S=this.src[i],W=this.w[i];r+=S[s]*W.r;g+=S[s+1]*W.g;b+=S[s+2]*W.b;}o[t]=toHalf(r*k);o[t+1]=toHalf(g*k);o[t+2]=toHalf(b*k);o[t+3]=15360;avg+=(r*.3+g*.6+b*.1)*k;}
    GI.uAvg.value=avg/(6*X*Y*Z);GI.uVol.value.needsUpdate=true;
    GROUPS.forEach((g,i)=>{const m=this.d.max[g]*k,W=this.w[i];this.mix.uniforms['w'+i].value.set(W.r*m,W.g*m,W.b*m);});const R=this.r,was=R.getRenderTarget();R.setRenderTarget(this.rt);R.render(this.qs,this.cam);R.setRenderTarget(was);return true;}
}
