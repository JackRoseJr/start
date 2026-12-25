// Rendering engine: shared uniforms, material patching, sky, clouds, shadows, HDR post-processing.
import * as THREE from 'three';

export const U = {
  uTime: { value: 0 }, uWind: { value: new THREE.Vector4(1, 0, .4, 0) },
  uSnow: { value: new THREE.Vector4(0, 420, 0, 0) },          // cover, snowline altitude, falling, ice
  uWet: { value: 0 }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 1, 1) },
  uLightDir: { value: new THREE.Vector3(0, 1, 0) }, uSky: { value: null },
  uFog: { value: new THREE.Vector4(.0002, .03, 0, 1 / 9000) }, uCover: { value: .3 }, uCloudOff: { value: new THREE.Vector2() },
  uCab: { value: new THREE.Vector4(0, 0, 1, 0) }, uCabB: { value: new THREE.Vector4(2.6, 0, 2.1, 3) },
  uWin: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
  uPIn: { value: [1, 0, .5] }, uNoise: { value: null }, uCanopy: { value: null }, uEnvI: { value: 1 },
  uGrassA: { value: new THREE.Color() }, uGrassB: { value: new THREE.Color() }, uDry: { value: 0 }, uLeaf: { value: new THREE.Color() }, uLeafAmt: { value: 1 }, uGreen: { value: new THREE.Color(1, 1, 1) },
};

const COMMON = /* glsl */`
uniform float uTime,uWet,uCover,uEnvI; uniform vec4 uWind,uSnow,uFog,uCab,uCabB,uWin[3]; uniform vec3 uSunDir,uSunCol,uLightDir; uniform vec2 uCloudOff; uniform sampler2D uSky,uNoise,uCanopy; uniform float uPIn[3];
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec2 skyUV(vec3 d){float e=asin(clamp(d.y,-1.,1.))/1.5707963;return vec2(atan(d.x,-d.z)/6.2831853+.5,.5+.5*sign(e)*sqrt(abs(e)));}
float inCab(vec3 p){vec2 q=p.xz-uCab.xy;q=vec2(uCab.z*q.x-uCab.w*q.y,uCab.w*q.x+uCab.z*q.y);vec2 e=uCabB.xz-abs(q);return smoothstep(-.04,.04,min(e.x,e.y))*step(uCabB.y-.6,p.y)*step(p.y,uCabB.w-(q.y>0.?.17:.36)*abs(q.y));}
float shel(vec3 p){vec2 q=p.xz-uCab.xy;q=vec2(uCab.z*q.x-uCab.w*q.y,uCab.w*q.x+uCab.z*q.y);return step(abs(q.x),2.42)*step(-2.42,q.y)*step(q.y,4.20)*step(p.y,uCabB.w-.012-(q.y>0.?.17:.36)*abs(q.y))*step(uCabB.y-.6,p.y);}
float cabAmb(vec3 p){vec2 q=p.xz-uCab.xy;q=vec2(uCab.z*q.x-uCab.w*q.y,uCab.w*q.x+uCab.z*q.y);vec3 l=vec3(q.x,p.y-uCabB.y,q.y);float a=.045;for(int i=0;i<3;i++){vec3 r=l-uWin[i].xyz;a+=uWin[i].w*exp(-dot(r,r)*.42);}return a;}
float cloudShade(vec3 p){vec2 q=(p.xz+uLightDir.xz/max(uLightDir.y,.15)*1500.)/5200.+uCloudOff*.35;float n=texture(uNoise,q).r*.7+texture(uNoise,q*3.1).r*.3;float c=smoothstep(.62-uCover*.42,.78-uCover*.36,n)*smoothstep(.02,.25,uCover);return 1.-c*.82;}
vec3 fogIt(vec3 c,vec3 p){vec3 d=p-cameraPosition;float L=length(d);d/=max(L,1e-4);float b=uFog.y,h=exp(-b*max(cameraPosition.y-uFog.z,-20.)),t=d.y*b*L;float I=h*L*(abs(t)>1e-3?(1.-exp(-t))/t:1.);
 vec3 T=exp(-(uFog.x*I+uFog.w*L*vec3(.62,.86,1.22)));vec3 s=texture(uSky,skyUV(normalize(vec3(d.x,max(d.y,0.)+.035,d.z)))).rgb;
 float g=max(dot(d,uLightDir),0.);s+=uSunCol*.05*pow(g,8.)*(1.-T.g);return c*T+s*(1.-T);}
`;
export { COMMON };

const LB = THREE.ShaderChunk.lights_fragment_begin
  .replace('getPointLightInfo( pointLight, geometryPosition, directLight );', 'getPointLightInfo( pointLight, geometryPosition, directLight ); directLight.color*=mix(1.-insideF,insideF,uPIn[ i ]);')
  .replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=cloudF;');
const RP = THREE.ShaderChunk.lights_physical_pars_fragment;
const RPF = RP.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );',
  'float ndl=dot(geometryNormal,directLight.direction);float dotNL=saturate(ndl);float dW=saturate((ndl+.45)/1.45)*.82;float dT=uTrans*(.22+1.5*pow(saturate(dot(-geometryViewDir,directLight.direction)),4.))*saturate(.65-ndl*.6);')
  .replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n}', '{vec3 al=material.diffuseColor;float gm=max(al.g,.02);reflectedLight.directDiffuse += directLight.color * BRDF_Lambert( al*dW+al*(al/gm)*vec3(.95,1.05,.62)*dT );}\n}');

export function patch(m, o = {}) {
  const key = o.key || Math.random().toString(36);
  m.customProgramCacheKey = () => key; m.userData.o = o;
  m.onBeforeCompile = sh => {
    for (const k in U) sh.uniforms[k] = U[k];
    if (o.uniforms) Object.assign(sh.uniforms, o.uniforms);
    if (o.foliage !== undefined) sh.uniforms.uTrans = { value: o.foliage };
    if (o.fade) sh.uniforms.uLod = { value: o.fade };
    let v = sh.vertexShader, f = sh.fragmentShader;
    v = v.replace('#include <common>', '#include <common>\n' + COMMON + 'varying vec3 vWP;' + (o.fade ? 'varying float vLodD;' : '') + (o.vpars || ''));
    if (o.vnormal) v = v.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + o.vnormal);
    v = v.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.vmain || ''));
    v = v.replace('#include <project_vertex>', `vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;
#endif
mvPosition=modelMatrix*mvPosition;${o.vworld || ''}
vWP=mvPosition.xyz;${o.fade ? `
#ifdef USE_INSTANCING
vLodD=distance(instanceMatrix[3].xz,cameraPosition.xz);
#else
vLodD=0.;
#endif` : ''}
mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`);
    f = f.replace('#include <common>', '#include <common>\n' + COMMON + 'varying vec3 vWP;' + (o.fade ? 'varying float vLodD;uniform vec4 uLod;' : '') + (o.foliage !== undefined ? 'uniform float uTrans;' : '') + (o.fpars || ''));
    f = f.replace('#include <clipping_planes_fragment>', (o.fade ? `{float g=ign(gl_FragCoord.xy);if(uLod.y>0.&&g>smoothstep(uLod.x,uLod.y,vLodD))discard;if(g<=smoothstep(uLod.z,uLod.w,vLodD))discard;}` : '') + '\nfloat insideF=inCab(vWP);float cloudF=cloudShade(vWP);float aoF=1.;');
    if (o.fcolor) f = f.replace('#include <alphamap_fragment>', o.fcolor + '\n#include <alphamap_fragment>');
    if (o.foliage !== undefined) f = f.replace('#include <lights_physical_pars_fragment>', RPF);
    if (o.flatNormal) f = f.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');
    const snow = o.snow === undefined ? 1 : o.snow;
    f = f.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (o.fnormal || '') + (snow ? `
{vec3 wN=inverseTransformDirection(normal,viewMatrix);float n=${o.foliage !== undefined ? 'texture2D(uNoise,vWP.xz*.83+vWP.y*.61).g*1.15-(gl_FrontFacing?0.:.55)' : 'texture2D(uNoise,vWP.xz*.21+vWP.y*.13).r'};float s=clamp(uSnow.x,0.,1.)*${snow.toFixed(2)};
float k=smoothstep(1.-s,1.35-s,wN.y*.75+n*.35)*(1.-max(insideF,shel(vWP)*.94))*step(.001,s);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.86,.90),k);roughnessFactor=mix(roughnessFactor,.72,k);metalnessFactor*=1.-k;
float w=uWet*(1.-max(insideF,shel(vWP)*.8))*(1.-k);diffuseColor.rgb*=1.-.38*w;roughnessFactor=mix(roughnessFactor,.32,w*.7*clamp(wN.y+.35,0.,1.));}` : ''));
    f = f.replace('#include <lights_fragment_begin>', LB);
    f = f.replace('#include <aomap_fragment>', `#include <aomap_fragment>
{float a=mix(uEnvI,cabAmb(vWP),insideF)*aoF;${o.canopy ? `vec4 cn=texture2D(uCanopy,vWP.xz/1024.+.5);a*=1.-.62*cn.r;reflectedLight.directDiffuse*=1.-smoothstep(45.,75.,distance(vWP.xz,cameraPosition.xz))*cn.r*.75;` : ''}
reflectedLight.indirectDiffuse*=a;reflectedLight.indirectSpecular*=a*mix(1.,.5,insideF);${o.foliage !== undefined ? 'reflectedLight.indirectSpecular*=.10;reflectedLight.directSpecular=min(reflectedLight.directSpecular*.22,uSunCol*.02+vec3(.02));' : ''}}` + (o.flight || ''));
    f = f.replace('#include <fog_fragment>', 'gl_FragColor.rgb=min(fogIt(gl_FragColor.rgb,vWP),vec3(60.));');
    if (o.post) [v, f] = o.post(v, f);
    sh.vertexShader = v; sh.fragmentShader = f;
  };
  return m;
}

// ------------------------------------------------------------------ fullscreen helper
const quad = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)));
quad.frustumCulled = false; const qs = new THREE.Scene(); qs.add(quad); const qc = new THREE.Camera();
export function pass(frag, uniforms, extra = {}) {
  return new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms, ...extra,
    vertexShader: 'in vec3 position;out vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: 'precision highp float;precision highp int;precision highp sampler3D;in vec2 vUv;layout(location=0) out vec4 o;\n' + frag });
}
export function blit(r, mat, target) { quad.material = mat; r.setRenderTarget(target); r.render(qs, qc); }
const RT = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, ...o });
export { RT };

// ------------------------------------------------------------------ atmosphere
const BR = [5.8e-6, 13.5e-6, 33.1e-6], BO = [.65e-6, 1.88e-6, .085e-6];
export function sunTransmit(elev, haze = 1) { // colour of sunlight after the atmosphere, JS mirror of the shader
  const s = Math.max(Math.sin(elev), -.02), z = Math.acos(Math.min(1, Math.max(-1, s))) * 180 / Math.PI, m = 1 / (Math.max(s, 0) + .50572 * Math.pow(Math.max(96.07995 - z, 1), -1.6364));
  return [0, 1, 2].map(i => Math.exp(-(BR[i] * 8000 + BO[i] * 15000 + 6e-6 * haze * 1200) * m));
}
const ATM = /* glsl */`
const float RE=6360e3,RA=6430e3;const vec3 bR=vec3(5.8e-6,13.5e-6,33.1e-6),bO=vec3(.65e-6,1.88e-6,.085e-6);
float atmo(vec3 p,vec3 d,float R){float b=dot(p,d),c=dot(p,p)-R*R,h=b*b-c;return h<0.?-1.:-b+sqrt(h);}
vec3 dens(float h){return vec3(exp(-h/8000.),exp(-h/1200.),max(0.,1.-abs(h-25e3)/15e3));}
vec3 light(vec3 ro,vec3 rd,vec3 L,float haze){float T=atmo(ro,rd,RA);float g=atmo(ro,rd,RE);float bb=dot(ro,rd),cc=dot(ro,ro)-RE*RE,hh=bb*bb-cc;if(bb<0.&&hh>0.)T=min(T,-bb-sqrt(hh));
 vec3 od=vec3(0.),sR=vec3(0.),sM=vec3(0.);float bM=6e-6*haze;float mu=dot(rd,L);
 for(int i=0;i<20;i++){float a=float(i)/20.,b=float(i+1)/20.;a*=a;b*=b;float dt=(b-a)*T;vec3 p=ro+rd*(a+b)*.5*T;float h=length(p)-RE;vec3 dn=dens(max(h,0.))*dt;od+=dn;
  float Tl=atmo(p,L,RA);vec3 ol=vec3(0.);for(int j=0;j<6;j++){float c=float(j)/6.,e=float(j+1)/6.;c*=c;e*=e;ol+=dens(max(length(p+L*(c+e)*.5*Tl)-RE,0.))*(e-c)*Tl;}
  float bl=dot(p,L),cl=dot(p,p)-RE*RE,hl=bl*bl-cl;float sh=(bl<0.&&hl>0.)?exp(-sqrt(hl)/90e3):1.;
  vec3 t=exp(-(bR*(od.x+ol.x)+bM*1.1*(od.y+ol.y)+bO*(od.z+ol.z)));sR+=dn.x*t*sh;sM+=dn.y*t*sh;}
 float g1=.76;float pR=.0597*(1.+mu*mu);float pM=.1194*((1.-g1*g1)*(1.+mu*mu))/((2.+g1*g1)*pow(1.+g1*g1-2.*g1*mu,1.5));
 return sR*bR*(pR+.028)+sM*bM*(pM+.02);}`;
export class Sky {
  constructor(r, noise, cloudData) {
    this.r = r; this.lut = RT(256, 128, { wrapS: THREE.RepeatWrapping }); U.uSky.value = this.lut.texture;
    this.lutMat = pass(ATM + `uniform vec3 uS,uM;uniform vec2 uP;uniform vec3 uGround,uMoonC,uAv;
void main(){float az=(vUv.x-.5)*6.2831853,e=vUv.y*2.-1.;e=sign(e)*e*e*1.5707963;vec3 d=vec3(sin(az)*cos(e),sin(e),-cos(az)*cos(e));float down=d.y;d.y=abs(d.y)+.0008;d=normalize(d);
 vec3 ro=vec3(0.,RE+900.,0.);vec3 c=light(ro,d,uS,uP.y)*34.;c+=light(ro,d,uM,uP.y)*uMoonC;c+=vec3(.0018,.0027,.0052)*(.7+.6*(1.-d.y));
 float l=dot(c,vec3(.25,.6,.15));vec3 ov=uAv*(.80+.38*d.y)+vec3(.9,.98,1.08)*min(l,1.5)*.10;c=mix(c,ov,uP.x);if(down<0.)c=mix(c*.55,uGround,smoothstep(0.,-.25,down));o=vec4(c,1.);}`,
      { uS: { value: new THREE.Vector3() }, uM: { value: new THREE.Vector3() }, uP: { value: new THREE.Vector2(0, 1) }, uGround: { value: new THREE.Color() }, uMoonC: { value: new THREE.Color() }, uAv: { value: new THREE.Color() } });
    const t3 = new THREE.Data3DTexture(cloudData, 64, 64, 64); t3.format = THREE.RGFormat; t3.minFilter = THREE.LinearFilter; t3.magFilter = THREE.LinearFilter; t3.wrapS = t3.wrapT = t3.wrapR = THREE.RepeatWrapping; t3.needsUpdate = true; t3.unpackAlignment = 1;
    this.N = 1024; this.c = [0, 1, 2, 3].map(() => RT(this.N, this.N)); this.blurM = pass('uniform sampler2D uT;void main(){vec4 c=vec4(0.);float w=0.;for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){float k=exp(-float(x*x+y*y)*.42);c+=textureLod(uT,vUv+vec2(x,y)/1024.,0.)*k;w+=k;}o=c/w;}', { uT: { value: null } }); this.tile = 0; this.TILES = 32; this.mix = 1;
    this.cloudMat = pass(`uniform sampler3D uC;uniform vec3 uL;uniform vec4 uQ;uniform vec2 uOff;uniform float uSeed;
float D(vec3 p,bool hi){float h=(p.y-1500.)/uQ.y;if(h<0.||h>1.)return 0.;vec3 q=p+vec3(uOff.x,0.,uOff.y);float w=textureLod(uC,vec3(q.x,p.y*.6,q.z)/15000.,0.).r*.55+textureLod(uC,q/5200.,0.).r*.45;
 float cov=uQ.x;float g=smoothstep(0.,.12,h)*smoothstep(1.,.35,h);float b=smoothstep(1.02-cov*.92,1.22-cov*.62,w*g+.30*g);if(b<=0.)return 0.;if(hi){float e=textureLod(uC,q/1250.,0.).g*.65+textureLod(uC,q/480.,0.).g*.35;b=clamp(b-e*.62*(1.-b*.75)*mix(1.,.55,cov),0.,1.);}return b;}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
void main(){vec2 u=(vUv*2.-1.)*1.04;float r2=dot(u,u);if(r2>1.06){o=vec4(0,0,0,1);return;}vec3 d=normalize(vec3(2.*u.x,1.-r2,2.*u.y));d.y=max(d.y,.012);d=normalize(d);
 float y=d.y+.018;float t0=1500./y,t1=(1500.+uQ.y)/y;t1=min(t1,t0+9000.);float n=36.;float dt=(t1-t0)/n;float j=hs(gl_FragCoord.xy+uSeed);float T=1.,S=0.,A=0.;
 for(float i=0.;i<n;i++){vec3 p=d*(t0+dt*(i+j));float a=D(p,true);if(a>.002){float od=0.;float ls=70.;vec3 q=p;for(int k=0;k<5;k++){q+=uL*ls;od+=D(q,k<2)*ls;ls*=1.75;}
   float ex=uQ.z;float be=exp(-od*ex)*.75+exp(-od*ex*.22)*.25;float pw=1.-exp(-a*dt*ex*1.6-.25);float h=(p.y-1500.)/uQ.y;float ab=1.-exp(-a*dt*ex);S+=T*ab*be*mix(.75,1.15,pw);A+=T*ab*mix(.42,1.,h)*(1.-.4*a);T*=1.-ab;if(T<.01)break;}}
 float fd=smoothstep(.018,.16,d.y);o=vec4(S*fd,A*fd,0.,mix(1.,T,fd));}`,
      { uC: { value: t3 }, uL: { value: new THREE.Vector3(0, 1, 0) }, uQ: { value: new THREE.Vector4(.3, 1500, .0035, 0) }, uOff: { value: new THREE.Vector2() }, uSeed: { value: 0 } });
    const vs = 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}';
    this.su = { uSky: U.uSky, uNoise: U.uNoise, uA: { value: null }, uB: { value: null }, uMix: { value: 1 }, uSunDir: U.uSunDir, uSunC: { value: new THREE.Color() }, uAmbC: { value: new THREE.Color() }, uMoonDir: { value: new THREE.Vector3() }, uMoonP: { value: new THREE.Vector3(1, 0, 0) }, uStar: { value: 0 }, uTime: U.uTime, uDisc: { value: 1 }, uCi: { value: .3 }, uCloudOff: U.uCloudOff, uFogV: { value: 0 }, uRot: { value: 0 } };
    const fs = `varying vec3 vD;uniform sampler2D uSky,uNoise,uA,uB;uniform float uMix,uStar,uTime,uDisc,uCi,uFogV,uRot;uniform vec3 uSunDir,uSunC,uAmbC,uMoonDir,uMoonP;uniform vec2 uCloudOff;
vec2 skyUV(vec3 d){float e=asin(clamp(d.y,-1.,1.))/1.5707963;return vec2(atan(d.x,-d.z)/6.2831853+.5,.5+.5*sign(e)*sqrt(abs(e)));}
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
vec3 stars(vec3 d){vec3 c=vec3(0.);float cr=cos(uRot),sr=sin(uRot);vec3 ax=normalize(vec3(0.,.70,-.72));d=d*cr+cross(ax,d)*sr+ax*dot(ax,d)*(1.-cr);for(int i=0;i<2;i++){float s=i==0?90.:190.;vec3 g=floor(d*s),f=fract(d*s)-.5;float h=h3(g);if(h>(i==0?.985:.978)){vec3 o=vec3(h3(g+3.),h3(g+7.),h3(g+11.))-.5;float r=length(f-o*.6);float m=pow(h3(g+5.),7.)*1.8+.10;float tw=.8+.2*sin(uTime*(3.+4.*h3(g+2.))+h*90.);c+=mix(vec3(1.,.82,.66),vec3(.75,.86,1.),h3(g+13.))*m*tw*smoothstep(.13,.02,r);}}
 float mw=exp(-pow(dot(d,normalize(vec3(.5,.35,.6)))/.20,2.));float n=textureLod(uNoise,d.xz*.9+d.y*.4,0.).r*textureLod(uNoise,d.zy*1.7,0.).g;c+=mw*n*vec3(.050,.052,.068);return c;}
void main(){vec3 d=normalize(vD);vec3 c=textureLod(uSky,skyUV(d),0.).rgb;float up=smoothstep(-.01,.05,d.y);
 float ms=dot(d,uMoonDir);vec3 mo=vec3(0.);if(ms>.99988){vec3 u=normalize(cross(uMoonDir,vec3(0.,1.,.01))),v=cross(u,uMoonDir);vec2 q=vec2(dot(d,u),dot(d,v))/.01549;float z=sqrt(max(0.,1.-dot(q,q)));vec3 n=vec3(q,z);vec3 L=vec3(sin(uMoonP.x),0.,-cos(uMoonP.x));float l=smoothstep(-.05,.25,dot(n,L));float tx=.62+.55*textureLod(uNoise,q*.11+.3,0.).r-.35*smoothstep(.45,.62,textureLod(uNoise,q*.05+.7,0.).r);mo=vec3(1.,.96,.88)*l*tx*smoothstep(0.,.12,z);}
 vec3 st=(uStar>0.&&d.y>-.02)?stars(d)*uStar*up*(1.-step(.99988,ms)):vec3(0.);
 vec3 sc=vec3(0.);float sd=dot(d,uSunDir);if(uDisc>0.)sc=uSunC*(smoothstep(.999935,.999975,sd)*160.+.35*exp((sd-1.)*2600.)*4.+.06*exp((sd-1.)*180.));
 c+=st+(mo*1.4+sc)*up;
 if(d.y>0.){vec2 cp=d.xz/(d.y+.22);float ci=textureLod(uNoise,vec2(cp.x*.09+cp.y*.05,cp.y*.30)+uCloudOff*.15,0.).r*.6+textureLod(uNoise,cp*.33+uCloudOff*.2,0.).r*.4;ci=smoothstep(.74-uCi*.34,.98-uCi*.12,ci)*smoothstep(.02,.35,d.y)*uCi;c=mix(c,uSunC*.075+uAmbC*1.1,ci*.62);
  vec2 q=d.xz/(1.+d.y);vec2 w=(textureLod(uNoise,q*5.+uCloudOff,0.).rg-.5)*.010;q=(q+w)/1.04*.5+.5;vec4 k=vec4(0.);for(int i=0;i<4;i++){vec2 o=(vec2(i&1,i>>1)-.5)*.0021;k+=mix(textureLod(uA,q+o,0.),textureLod(uB,q+o,0.),uMix)*.25;}
  float ph=.55+.9*pow(max(sd,0.),6.)+1.6*pow(max(sd,0.),40.)*k.a;vec3 cc=uSunC*k.r*ph*.95+uAmbC*k.g*1.8;float hz=smoothstep(.02,.20,d.y);vec3 hc=textureLod(uSky,skyUV(normalize(vec3(d.x,.03,d.z))),0.).rgb;c=c*k.a+mix(hc*(1.-k.a),cc,mix(.25,1.,hz));}
 if(uFogV>0.){vec3 hc=textureLod(uSky,skyUV(normalize(vec3(d.x,max(d.y,0.)+.035,d.z))),0.).rgb;c=mix(c,hc,uFogV*(1.-smoothstep(0.,.75,d.y)*.55));}
 gl_FragColor=vec4(min(c,vec3(60.)),1.);}`;
    const mk = u => new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms: u, side: THREE.BackSide, depthWrite: false }));
    this.dome = mk(this.su); this.dome.frustumCulled = false; this.dome.renderOrder = 900;
    this.eu = { ...this.su, uDisc: { value: 0 }, uStar: { value: 0 }, uMoonDir: { value: new THREE.Vector3(0, -1, 0) } }; this.envScene = new THREE.Scene(); const ed = mk(this.eu); ed.frustumCulled = false; this.envScene.add(ed);
    this.pm = new THREE.PMREMGenerator(r); this.env = null; this.envT = 99; this.first = 1;
  }
  renderLut() { blit(this.r, this.lutMat, this.lut); }
  cloudStep(k = 1) { // progressive cloud map
    const r = this.r, N = this.N, T = this.TILES;
    while (k-- > 0) {
      const y = Math.floor(this.tile * N / T); const t = this.c[2]; t.scissorTest = true; t.scissor.set(0, y, N, Math.ceil(N / T)); this.cloudMat.uniforms.uSeed.value = this.tile * 7.1; blit(r, this.cloudMat, t);
      this.tile++; this.mix = this.tile / T;
      if (this.tile >= T) { this.tile = 0; this.blurM.uniforms.uT.value = this.c[2].texture; blit(r, this.blurM, this.c[3]); this.c = [this.c[1], this.c[3], this.c[2], this.c[0]]; for (const q of this.c) q.scissorTest = false; this.mix = 0; }
    }
    this.su.uA.value = this.c[0].texture; this.su.uB.value = this.c[1].texture; this.su.uMix.value = this.mix;
  }
  updateEnv(scene) { const old = this.env; const ae = this.r.autoClear; this.r.autoClear = true; this.env = this.pm.fromScene(this.envScene, 0, .1, 10); this.r.autoClear = ae; scene.environment = this.env.texture; if (old) old.dispose(); }
}

// ------------------------------------------------------------------ post
export class Post {
  constructor(r) {
    this.r = r; this.scale = 1; this.msaa = 4; this.ao = true; this.rays = true;
    this.expo = [RT(1, 1), RT(1, 1)]; this.t = 0;
    const DU = { uD: { value: null }, uPI: { value: new THREE.Matrix4() }, uPx: { value: new THREE.Vector2() }, uNF: { value: new THREE.Vector2() } }; this.DU = DU;
    const LZ = `uniform sampler2D uD;uniform vec2 uNF,uPx;float lz(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}`;
    this.aoM = pass(LZ + `uniform vec2 uTan;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 P(vec2 u){float z=lz(textureLod(uD,u,0.).r);return vec3((u*2.-1.)*uTan*z,-z);}
void main(){vec3 p=P(vUv);if(-p.z>220.){o=vec4(1.,1.,0.,1.);return;}vec3 a=P(vUv+vec2(uPx.x,0.))-p,b=p-P(vUv-vec2(uPx.x,0.)),c=P(vUv+vec2(0.,uPx.y))-p,d=p-P(vUv-vec2(0.,uPx.y));vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(d.z)?c:d;vec3 n=normalize(cross(dx,dy));
 float an=ign(gl_FragCoord.xy)*6.2831,s=0.;float R=mix(.55,1.6,smoothstep(3.,40.,-p.z));float rp=clamp(R/(-p.z*uTan.y)*.5,uPx.y*3.,.16);
 for(int i=0;i<12;i++){float f=(float(i)+.6)/12.;float t=an+float(i)*2.39996;vec2 u=vUv+vec2(cos(t)*uTan.y/uTan.x,sin(t))*rp*sqrt(f)*1.;vec3 v=P(u)-p;float vv=dot(v,v);float w=max(0.,1.-vv/(R*R));s+=max(0.,dot(v,n)-.025-.0012*-p.z)/(sqrt(vv)+.03)*w;}
 o=vec4(pow(clamp(1.-s/12.*2.1,0.,1.),1.35),-p.z/220.,0.,1.);}`, { ...DU, uTan: { value: new THREE.Vector2() } });
    this.aoB = pass(`uniform sampler2D uT;uniform vec2 uS;void main(){vec2 c=textureLod(uT,vUv,0.).rg;float s=c.r,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 q=textureLod(uT,vUv+uS*float(i),0.).rg;float k=exp(-abs(q.g-c.g)/(c.g*.03+.0004))*(1.-abs(float(i))*.18);s+=q.r*k;w+=k;}o=vec4(s/w,c.g,0.,1.);}`, { uT: { value: null }, uS: { value: new THREE.Vector2() } });
    this.dn = pass(`uniform sampler2D uT;uniform vec2 uS;uniform float uF;void main(){vec3 c=vec3(0.);float W=0.;vec2 k[5]=vec2[5](vec2(0.),vec2(-1.,-1.),vec2(1.,-1.),vec2(-1.,1.),vec2(1.,1.));for(int i=0;i<5;i++){vec3 s=min(textureLod(uT,vUv+k[i]*uS,0.).rgb,vec3(60.));float w=(i==0?2.:1.);if(uF>0.)w/=1.+max(s.r,max(s.g,s.b));c+=s*w;W+=w;}o=vec4(c/W,1.);}`, { uT: { value: null }, uS: { value: new THREE.Vector2() }, uF: { value: 0 } });
    this.up = pass(`uniform sampler2D uT,uB;uniform vec2 uS;uniform float uK;void main(){vec3 c=textureLod(uT,vUv,0.).rgb*4.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){if(x==0&&y==0)continue;c+=textureLod(uT,vUv+vec2(x,y)*uS,0.).rgb*(x*y==0?2.:1.);}o=vec4(mix(textureLod(uB,vUv,0.).rgb,c/16.,uK),1.);}`, { uT: { value: null }, uB: { value: null }, uS: { value: new THREE.Vector2() }, uK: { value: .6 } });
    this.ray = pass(`uniform sampler2D uT,uD;uniform vec2 uSun;uniform float uI,uAs;void main(){vec3 c=vec3(0.);if(uI>0.){vec2 d=(uSun-vUv)/36.;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec2 u=vUv+d*j;float w=1.;for(int i=0;i<30;i++){if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;float z=textureLod(uD,u,0.).r;if(z>=.99999){vec2 q=(u-uSun)*vec2(uAs,1.);c+=min(textureLod(uT,u,0.).rgb,vec3(12.))*w*exp(-dot(q,q)*5.);}w*=.965;u+=d;}c*=uI/30.;}o=vec4(c,1.);}`, { uT: { value: null }, uD: { value: null }, uSun: { value: new THREE.Vector2() }, uI: { value: 0 }, uAs: { value: 1.7 } });
    this.exM = pass(`uniform sampler2D uT,uP;uniform vec3 uR;void main(){float s=0.,w=0.;for(int x=0;x<8;x++)for(int y=0;y<8;y++){vec2 u=(vec2(x,y)+.5)/8.;float k=1.3-length(u-vec2(.5,.45));vec3 c=textureLod(uT,u,0.).rgb;s+=log(max(dot(c,vec3(.25,.6,.15)),1e-4))*k;w+=k;}float L=exp(s/w);float e=uR.y*1.58/pow(clamp(L,uR.x,4.),.62);float p=textureLod(uP,vec2(.5),0.).r;if(!(p>0.))p=e;o=vec4(mix(p,e,uR.z),L,0.,1.);}`, { uT: { value: null }, uP: { value: null }, uR: { value: new THREE.Vector3(.0055, .22, 1) } });
    this.fin = pass(`#define saturate(a) clamp(a,0.,1.)
uniform sampler2D uT,uAO,uBl,uRy,uE,uNoise;uniform vec2 uPx;uniform float uTime,uAoI,uFrost,uHurt,uDes,uSharp,uGrain,uFade,uWarm,uBlur;uniform vec3 uTint;
vec3 agxC(vec3 x){vec3 a=x*x,b=a*a;return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;}
vec3 agx(vec3 c){const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956);const mat3 I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);const mat3 B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
 c=I*(A*c);c=clamp((log2(max(c,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);c=agxC(c);c=pow(max(c,0.),vec3(1.27));float l=dot(c,vec3(.2126,.7152,.0722));c=l+(c-l)*1.26;c=O*c;c=pow(max(c,0.),vec3(2.2));return clamp(B*c,0.,1.);}
vec3 S(vec2 u){vec3 c=min(textureLod(uT,u,0.).rgb,vec3(60.));return c/(1.+max(c.r,max(c.g,c.b)));}
void main(){vec2 u=vUv;vec2 q=u-.5;if(uFrost>0.){vec4 n=texture(uNoise,u*vec2(1.7,1.)*1.5);float f=smoothstep(.55,1.15,length(q*vec2(1.25,1.1))*1.45+n.r*.5-.25)*uFrost;u+=(n.gb-.5)*f*.035;}
 vec3 c=S(u);if(uBlur>0.){for(int i=0;i<12;i++){float a=float(i)*2.4;c+=S(u+vec2(cos(a),sin(a)*1.6)*sqrt(float(i)+.5)*uBlur*.0035);}c/=13.;}
 vec3 n1=S(u+vec2(uPx.x,0.)),n2=S(u-vec2(uPx.x,0.)),n3=S(u+vec2(0.,uPx.y)),n4=S(u-vec2(0.,uPx.y));vec3 mn=min(c,min(min(n1,n2),min(n3,n4))),mx=max(c,max(max(n1,n2),max(n3,n4)));c=clamp(c+(c*4.-n1-n2-n3-n4)*uSharp,mn*.9,mx*1.08);c=c/max(1.-max(c.r,max(c.g,c.b)),1e-3);
 float ao=mix(1.,textureLod(uAO,u,0.).r,uAoI);c*=mix(ao,1.,.30*saturate(dot(c,vec3(.33))));
 c=mix(c,textureLod(uBl,u,0.).rgb,.055)+textureLod(uRy,u,0.).rgb;float e=textureLod(uE,vec2(.5),0.).r;c*=e*uTint;
 c=agx(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(c,vec3(l),uDes);c=mix(c,c*vec3(1.03,1.,.965),uWarm);
 float v=dot(q,q);c*=1.-v*.38;
 if(uFrost>0.){vec4 n=texture(uNoise,vUv*vec2(1.7,1.)*1.1);vec4 m=texture(uNoise,vUv*vec2(1.7,1.)*4.3);float f=smoothstep(.62,1.2,length(q*vec2(1.2,1.15))*1.5+n.r*.55+m.g*.25-.42)*uFrost;c=mix(c,vec3(.80,.87,.94)*(.55+.5*m.b),f*.82);}
 if(uHurt>0.)c=mix(c,vec3(.28,.012,.008)*(.4+l),smoothstep(.12,.55,v+texture(uNoise,vUv).r*.12)*uHurt);
 c=mix(c*12.92,1.055*pow(max(c,0.),vec3(.41666))-.055,step(.0031308,c));
 float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*91.,vec2(12.9898,78.233)))*43758.5453)-.5;c+=g*uGrain*(1.-l*.6);o=vec4(c*uFade,1.);}`,
      { uT: { value: null }, uAO: { value: null }, uBl: { value: null }, uRy: { value: null }, uE: { value: null }, uNoise: U.uNoise, uPx: { value: new THREE.Vector2() }, uTime: U.uTime, uAoI: { value: 1 }, uFrost: { value: 0 }, uHurt: { value: 0 }, uDes: { value: 0 }, uSharp: { value: .22 }, uGrain: { value: .022 }, uFade: { value: 1 }, uWarm: { value: 1 }, uBlur: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) } });
  }
  resize(w, h) {
    this.W = w; this.H = h; const s = this.scale, W = Math.max(8, Math.round(w * s)), H = Math.max(8, Math.round(h * s)); this.w = W; this.h = H;
    for (const k of ['main', 'a1', 'a2', 'ry']) this[k]?.dispose(); this.b?.forEach(x => x.dispose());
    this.main = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: this.msaa, depthBuffer: true, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    const d = new THREE.DepthTexture(W, H, THREE.UnsignedIntType); d.format = THREE.DepthFormat; this.main.depthTexture = d;
    const hw = W >> 1, hh = H >> 1; this.a1 = RT(hw, hh, { type: THREE.HalfFloatType, format: THREE.RGFormat }); this.a2 = this.a1.clone(); this.ry = RT(W >> 2, H >> 2);
    this.b = []; let bw = hw, bh = hh; for (let i = 0; i < 6; i++) { this.b.push(RT(Math.max(2, bw), Math.max(2, bh))); bw >>= 1; bh >>= 1; } this.u = this.b.slice(0, 5).map(x => RT(x.width, x.height));
  }
  render(scene, cam, dt, sunS, sunI) {
    const r = this.r, { main, a1, a2, b, u } = this; r.setRenderTarget(main); r.clear(); r.render(scene, cam); this.info = { calls: r.info.render.calls, tris: r.info.render.triangles };
    const T = Math.tan(cam.fov * Math.PI / 360), D = this.DU; D.uD.value = main.depthTexture; D.uNF.value.set(cam.near, cam.far);
    if (this.ao) {
      const m = this.aoM.uniforms; m.uTan.value.set(T * cam.aspect, T); D.uPx.value.set(1 / a1.width, 1 / a1.height); blit(r, this.aoM, a1); const q = this.aoB.uniforms;
      q.uT.value = a1.texture; q.uS.value.set(1 / a1.width, 0); blit(r, this.aoB, a2); q.uT.value = a2.texture; q.uS.value.set(0, 1 / a1.height); blit(r, this.aoB, a1);
    }
    const dn = this.dn.uniforms; let src = main; for (let i = 0; i < b.length; i++) { dn.uT.value = src.texture; dn.uS.value.set(1 / src.width, 1 / src.height); dn.uF.value = i === 0 ? 1 : 0; blit(r, this.dn, b[i]); src = b[i]; }
    const ex = this.exM.uniforms; ex.uT.value = b[4].texture; ex.uP.value = this.expo[0].texture; ex.uR.value.z = this.t++ < 3 ? 1 : 1 - Math.exp(-dt * 1.6); blit(r, this.exM, this.expo[1]); this.expo.reverse();
    const U2 = this.up.uniforms; src = b[5]; for (let i = 4; i >= 0; i--) { U2.uT.value = src.texture; U2.uB.value = b[i].texture; U2.uS.value.set(1 / src.width, 1 / src.height); blit(r, this.up, u[i]); src = u[i]; }
    const ry = this.ray.uniforms; ry.uT.value = b[1].texture; ry.uD.value = main.depthTexture; ry.uSun.value.copy(sunS); ry.uI.value = this.rays ? sunI : 0; ry.uAs.value = cam.aspect; blit(r, this.ray, this.ry);
    const f = this.fin.uniforms; f.uT.value = main.texture; f.uAO.value = a1.texture; f.uAoI.value = this.ao ? 1 : 0; f.uBl.value = u[0].texture; f.uRy.value = this.ry.texture; f.uE.value = this.expo[0].texture; f.uPx.value.set(1 / main.width, 1 / main.height); blit(r, this.fin, null);
  }
}
