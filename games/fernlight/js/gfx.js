// Renderer, sun shadows, atmosphere, lens and film. Produced by Jack Orville Rose Jr
import { T, clamp, lerp, tex } from './util.js';
export const QUAL = {
  low: { pr: 1, max: 1600, msaa: 0, sh: [1024, 1024, 1024], ao: 0, fog: 10, dof: 28, veg: .38, vd: .6, aniso: 2, half: 1 },
  medium: { pr: 1.25, max: 1920, msaa: 2, sh: [2048, 1024, 2048], ao: 8, fog: 14, dof: 45, veg: .62, vd: .8, aniso: 4 },
  high: { pr: 2, max: 2560, msaa: 4, sh: [2048, 2048, 2048], ao: 10, fog: 20, dof: 70, veg: 1, vd: 1, aniso: 8 },
  ultra: { ss: 1, pr: 3, max: 3840, msaa: 4, sh: [4096, 4096, 4096], ao: 14, fog: 28, dof: 110, veg: 1.25, vd: 1.25, aniso: 16 }
};
export const U = { // uniforms shared by every lit material
  uTime: { value: 0 }, uWind: { value: new T.Vector4(1, 0, .35, .5) }, uSunDir: { value: new T.Vector3(0, 1, 0) }, uSunView: { value: new T.Vector3() }, uSunCol: { value: new T.Vector3(3, 3, 3) },
  uSh0: { value: null }, uSh1: { value: null }, uSh2: { value: null }, uShM: { value: [new T.Matrix4(), new T.Matrix4(), new T.Matrix4()] }, uShT: { value: new T.Vector3(.01, .05, .3) }, uShOn: { value: 0 },
  uCan: { value: null }, uCanR: { value: new T.Vector4(0, 0, 1, 1) }, uAmb: { value: 1 }, uCloud: { value: 0 }, uWet: { value: 0 }, uSnow: { value: 0 }, uCam: { value: new T.Vector3() },
  uLampP: { value: new T.Vector3() }, uLampD: { value: new T.Vector3(0, 0, -1) }, uLampC: { value: new T.Vector4(0, 0, 0, .9) }, uNoise: { value: null }, uVInv: { value: new T.Matrix4() }
};
export const SHARED = `
uniform float uTime,uAmb,uCloud,uWet,uSnow,uShOn; uniform vec3 uSunDir,uSunView,uSunCol,uShT,uCam,uLampP,uLampD; uniform vec4 uCanR,uLampC; uniform sampler2D uSh0,uSh1,uSh2,uCan,uNoise; uniform mat4 uShM[3];
#ifndef FL_PACK
#define FL_PACK
const vec4 fUF=vec4(1.,1./256.,1./65536.,1./16777216.)*(255./256.);
float fUnp(vec4 v){return dot(v,fUF);}
#endif
float fIgn(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float shTap(sampler2D m,vec2 uv,float z){return step(z,fUnp(texture2D(m,uv)));}
float shTapL(sampler2D m,vec2 uv,float z,float n){vec2 p=uv*n-.5,f=fract(p),b=(floor(p)+.5)/n;float e=1./n;return mix(mix(shTap(m,b,z),shTap(m,b+vec2(e,0.),z),f.x),mix(shTap(m,b+vec2(0.,e),z),shTap(m,b+e,z),f.x),f.y);}
float shPcf(sampler2D m,vec3 c,float r,float a){float s=0.;for(int i=0;i<SHN;i++){float k=sqrt((float(i)+.5)/float(SHN)),t=float(i)*2.39996+a;s+=shTap(m,c.xy+vec2(cos(t),sin(t))*k*r,c.z);}return s/float(SHN);}
bool shIn(vec3 c){return all(greaterThan(c.xy,vec2(.015)))&&all(lessThan(c.xy,vec2(.985)))&&c.z<1.;}
float cloudSh(vec3 p){if(uCloud<=0.)return 1.;vec2 q=(p.xz+uSunDir.xz*(120.-p.y)/max(uSunDir.y,.15))*.0021+uTime*.0016;float n=texture2D(uNoise,q).r*.65+texture2D(uNoise,q*2.7+.3).r*.35;return mix(1.,smoothstep(.36,.60,n),uCloud);}
float sunShadow(vec3 p,vec3 n,vec2 fc){if(uShOn<.5)return 1.;float a=fIgn(fc)*6.2832;vec3 c=(uShM[0]*vec4(p+n*uShT.x*2.2,1.)).xyz;float s;
 if(shIn(c))s=shPcf(uSh0,vec3(c.xy,c.z-.0002),.0011,a);else{c=(uShM[1]*vec4(p+n*uShT.y*2.4,1.)).xyz;if(shIn(c))s=shPcf(uSh1,vec3(c.xy,c.z-.0003),.0011,a);else{c=(uShM[2]*vec4(p+n*uShT.z*2.,1.)).xyz;s=shIn(c)?shPcf(uSh2,vec3(c.xy,c.z-.0006),.0009,a):1.;}}
 return s*cloudSh(p);}
vec2 canopy(vec3 p){vec2 u=(p.xz-uCanR.xy)*uCanR.zw;vec4 c=texture2D(uCan,clamp(u,.002,.998));float h=c.g*40.;return vec2(mix(1.,mix(1.-c.r*.78,1.,smoothstep(h*.25,h*1.02+.01,p.y-c.b*80.+20.)),step(.001,c.r)),c.r);}
`;
export function lit(mat, o = {}) { // o: vpars, vpos(after begin_vertex), vend, fpars, fnormal, fmap, frough, fend, defs, uni, ao(expr), trans(expr vec3), wrap(vec3)
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, o.uni || {}); mat.userData.shader = s;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;\n' + (o.vuni || 'uniform float uTime; uniform vec4 uWind; uniform vec3 uCam;') + (o.vpars || '')).replace('#include <shadowmap_pars_vertex>', '').replace('#include <shadowmap_vertex>', '')
      .replace('#include <beginnormal_vertex>', o.vnormal || '#include <beginnormal_vertex>').replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.vpos || '')).replace('#include <project_vertex>', (o.vproj || `vec4 wp_=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwp_=instanceMatrix*wp_;\n#endif\nwp_=modelMatrix*wp_;\n${o.vworld || ''}\nvWP=wp_.xyz;vec4 mvPosition=viewMatrix*wp_;gl_Position=projectionMatrix*mvPosition;`) + (o.vend || ''));
    let f = s.fragmentShader; f = f.replace('#include <common>', '#include <common>\nvarying vec3 vWP;\n' + SHARED + 'uniform mat4 uVInv;\n' + (o.fpars || '')).replace('#include <shadowmap_pars_fragment>', '');
    if (o.fmap) f = f.replace('#include <map_fragment>', o.fmap); if (o.falpha) f = f.replace('#include <alphatest_fragment>', o.falpha); if (o.frough) f = f.replace('#include <roughnessmap_fragment>', o.frough);
    if (o.fnormal) f = f.replace('#include <normal_fragment_maps>', o.fnormal);
    f = f.replace('#include <lights_fragment_begin>', `
vec3 geometryPosition=-vViewPosition;vec3 geometryNormal=normal;vec3 geometryViewDir=normalize(vViewPosition);vec3 geometryClearcoatNormal=vec3(0.);IncidentLight directLight;
vec3 wN=normalize((uVInv*vec4(normal,0.)).xyz);float sunS=sunShadow(vWP,${o.shn || 'wN'},gl_FragCoord.xy);vec2 can=canopy(vWP);float occ=${o.ao || '1.'};
directLight.direction=uSunView;directLight.color=uSunCol*sunS*mix(1.,occ,.35);directLight.visible=true;RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
${o.trans ? `{float bk=clamp(dot(-normal,uSunView)*.6+.4,0.,1.)*(.35+.65*pow(clamp(dot(-geometryViewDir,uSunView)*.5+.5,0.,1.),2.));reflectedLight.directDiffuse+=${o.trans}*uSunCol*sunS*bk*RECIPROCAL_PI;}` : ''}
${o.wrap ? `{float nl=dot(normal,uSunView);vec3 w=${o.wrap};reflectedLight.directDiffuse+=diffuseColor.rgb*uSunCol*mix(sunS,1.,.12)*RECIPROCAL_PI*max(clamp((nl+w)/(1.+w),0.,1.)-max(nl,0.),0.)*w*2.;}` : ''}
if(uLampC.a>0.&&dot(uLampC.rgb,vec3(1.))>0.){vec3 lv=uLampP-vWP;float ld=length(lv);vec3 ln=lv/ld;float cone=smoothstep(uLampC.a,mix(uLampC.a,1.,.45),dot(-ln,uLampD));if(cone>0.){directLight.direction=normalize((viewMatrix*vec4(ln,0.)).xyz);directLight.color=uLampC.rgb*cone/(1.+ld*ld*.02);RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}}
#if defined( RE_IndirectDiffuse )
vec3 iblIrradiance=vec3(0.);vec3 irradiance=vec3(0.);
#endif
#if defined( RE_IndirectSpecular )
vec3 radiance=vec3(0.);vec3 clearcoatRadiance=vec3(0.);
#endif
`).replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
{float gv=can.x*uAmb;vec3 bounce=uSunCol*.045*(1.-can.y*.8)*clamp(.5-wN.y*.5,0.,1.)*vec3(.9,.85,.65);iblIrradiance=iblIrradiance*gv*occ+bounce*occ*PI;radiance*=gv*clamp(occ*occ+.15,0.,1.);${o.fambient || ''}}`);
    f = f.replace('#include <opaque_fragment>', (o.fend || '') + '\n#include <opaque_fragment>'); s.fragmentShader = f;
  };
  mat.defines = Object.assign(mat.defines || {}, { SHN: G.q.msaa >= 4 ? 10 : 6 }, o.defs || {}); const k = (o.key || '') + JSON.stringify(mat.defines); mat.customProgramCacheKey = () => k; mat.envMapIntensity = 1; return mat;
}
const FV = 'varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const tri = new T.BufferGeometry(); tri.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); tri.boundingSphere = new T.Sphere(new T.Vector3(), 1e9);
const fsMesh = new T.Mesh(tri), fsScene = new T.Scene(); fsMesh.frustumCulled = false; fsScene.add(fsMesh); fsScene.matrixWorldAutoUpdate = false; const fsCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
export const pass = (fs, uni, defs = {}) => new T.ShaderMaterial({ vertexShader: FV, fragmentShader: fs, uniforms: uni, defines: defs, depthTest: false, depthWrite: false, toneMapped: false });
const RT = (w, h, o = {}) => new T.WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), Object.assign({ type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, generateMipmaps: false }, o));
const DEP = `uniform sampler2D tD;uniform vec4 uNF;uniform mat4 uPI,uVI;float vz(float d){return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x));}
vec3 vpos(vec2 uv,float d){vec4 p=uPI*vec4(uv*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}`;
export const FOGF = `uniform vec4 uFog,uFog2;uniform vec3 uFogAmb;uniform float uAur;
float fInt(vec3 o,vec3 d,float t){float k=1./uFog.y;float h0=(o.y-uFog.z)*k;float dy=d.y*k;float a=abs(dy*t)<.001?t:(1.-exp(-dy*t))/dy;return uFog.x*exp(-clamp(h0,-3.,40.))*a+uFog.w*t;}
float hg(float m,float g){return (1.-g*g)/pow(1.+g*g-2.*g*m,1.5)*.0796;}`;
class Gfx {
  constructor() { this.q = QUAL.high; this.qn = 'high'; this.scale = 1; this.lens = { f: 35, N: 5.6, focus: 12 }; this.exp = 1; this.post = { sat: 1, con: 1, tint: new T.Vector3(1, 1, 1), vig: 1, grain: 1, bloom: 1, fade: 1, flash: 0 }; }
  init(canvas) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false }); r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = T.BasicShadowMap; r.autoClear = false; r.info.autoReset = false; r.setPixelRatio(1);
    this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(50, 1.6, .12, 2600); this.over = new T.Scene(); this.L = [0, 1, 2].map(i => { const l = new T.DirectionalLight(0xffffff, 1); l.castShadow = true; l.shadow.autoUpdate = i < 2; l.shadow.camera.near = 1; this.scene.add(l, l.target); const um = l.shadow.updateMatrices.bind(l.shadow); l.shadow.updateMatrices = q => { um(q); this.phase?.(i); }; return l; }); this.scene.onBeforeRender = () => this.phase?.(-1);
    this.maxAn = r.capabilities.getMaxAnisotropy(); this._mk();
  }
  setQuality(n) { this.qn = n; this.q = QUAL[n]; if (this.L) this.L.forEach((l, i) => { l.shadow.mapSize.set(this.q.sh[i], this.q.sh[i]); if (l.shadow.map) { l.shadow.map.dispose(); l.shadow.map = null; } l.shadow.needsUpdate = true; }); this.dirtyFar = 2; }
  _mk() {
    const nf = { value: new T.Vector4() }, pi = { value: new T.Matrix4() }, vi = { value: new T.Matrix4() }, td = { value: null }; this.cu = { uNF: nf, uPI: pi, uVI: vi, tD: td };
    this.fu = { uFog: { value: new T.Vector4(.01, 20, 0, .0003) }, uFog2: { value: new T.Vector4(90, .72, 1, 0) }, uFogAmb: { value: new T.Vector3(.3, .4, .5) }, uAur: { value: 0 } };
    const res = { value: new T.Vector2() }; this.res = res;
    this.mAO = pass(DEP + `varying vec2 vUv;uniform vec2 uRes;uniform mat4 uP;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){float d=texture2D(tD,vUv).r;if(d>=1.){gl_FragColor=vec4(1.);return;}vec3 p=vpos(vUv,d);vec2 e=1./uRes;vec3 px=vpos(vUv+vec2(e.x,0.),texture2D(tD,vUv+vec2(e.x,0.)).r)-p,mx=p-vpos(vUv-vec2(e.x,0.),texture2D(tD,vUv-vec2(e.x,0.)).r);vec3 py=vpos(vUv+vec2(0.,e.y),texture2D(tD,vUv+vec2(0.,e.y)).r)-p,my=p-vpos(vUv-vec2(0.,e.y),texture2D(tD,vUv-vec2(0.,e.y)).r);
vec3 n=normalize(cross(abs(px.z)<abs(mx.z)?px:mx,abs(py.z)<abs(my.z)?py:my));float a=ign(gl_FragCoord.xy)*6.2832,R=clamp(-p.z*.05,.25,1.6),o=0.;for(int i=0;i<AON;i++){float f=(float(i)+.5)/float(AON);float t=a+float(i)*2.39996;vec2 s=vec2(cos(t),sin(t))*f*R*vec2(uP[0][0],uP[1][1])/(-p.z)*.5;vec3 q=vpos(vUv+s,texture2D(tD,vUv+s).r)-p;float l=length(q);o+=max(dot(n,q)/(l+1e-4)-.06,0.)*smoothstep(R*1.6,R*.2,l);}
gl_FragColor=vec4(clamp(1.-o*2.1/float(AON),0.,1.),-p.z,0.,1.);}`, { ...this.cu, uRes: { value: new T.Vector2() }, uP: { value: new T.Matrix4() } }, { AON: 10 });
    this.mAOb = pass(`varying vec2 vUv;uniform sampler2D t;uniform vec2 uE;void main(){vec4 c=texture2D(t,vUv);float s=c.r,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec4 q=texture2D(t,vUv+uE*float(i));float k=exp(-abs(q.g-c.g)*(12./(1.+c.g*.35)));s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`, { t: { value: null }, uE: { value: new T.Vector2() } });
    this.mFog = pass(`#define SHN 1\n` + SHARED + DEP + FOGF + `varying vec2 vUv;void main(){float d=texture2D(tD,vUv).r;vec3 vp=vpos(vUv,d);float dist=d>=1.?2400.:length(vp);vec3 dir=normalize((uVI*vec4(vp,0.)).xyz),o=uCam;float mu=dot(dir,uSunDir);float ph=hg(mu,uFog2.y)*.8+hg(mu,.2)*.2;
float far=min(dist,uFog2.x),j=fIgn(gl_FragCoord.xy+fract(uTime)*61.),Tr=1.,lt=0.;vec3 S=vec3(0.);float pt=0.;
for(int i=0;i<FGN;i++){float t=far*pow((float(i)+j)/float(FGN),1.5);float dt=t-pt;float od=fInt(o+dir*pt,dir,dt);vec3 p=o+dir*(pt+dt*.5);pt=t;float n=.55+.9*texture2D(uNoise,p.xz*.013+vec2(uTime*.004,p.y*.03)).r;od*=mix(1.,n,uFog2.w);
vec3 c=(uShM[1]*vec4(p,1.)).xyz;float s;if(shIn(c))s=shTap(uSh1,c.xy,c.z-.0004);else{c=(uShM[2]*vec4(p,1.)).xyz;s=shIn(c)?shTap(uSh2,c.xy,c.z-.0008):1.;}s*=cloudSh(p);float k=exp(-od);S+=Tr*(1.-k)*(uSunCol*s*ph*uFog2.z+uFogAmb);Tr*=k;lt+=s;}
float od=fInt(o+dir*pt,dir,max(dist-pt,0.));float k=exp(-od);S+=Tr*(1.-k)*(uSunCol*ph*uFog2.z*mix(lt/float(FGN),1.,.6)+uFogAmb);Tr*=k;gl_FragColor=vec4(S,Tr);}`, { ...U, ...this.cu, ...this.fu }, { FGN: 20 });
    this.mComp = pass(DEP + `varying vec2 vUv;uniform sampler2D tC,tAO,tF;uniform vec2 uHE;uniform float uAOs;void main(){vec3 c=texture2D(tC,vUv).rgb;if(any(isnan(c))||any(isinf(c)))c=vec3(.05);c=clamp(c,0.,120.);float d=texture2D(tD,vUv).r,z=vz(d);float ao=1.;if(uAOs>0.){float s=0.,w=0.;for(int i=0;i<4;i++){vec2 o=(vec2(float(i%2),float(i/2))-.5)*uHE;vec2 q=texture2D(tAO,vUv+o).rg;float k=exp(-abs(q.g-z)*(8./(1.+z*.3)))+1e-3;s+=q.r*k;w+=k;}ao=mix(1.,s/w,uAOs*step(d,.99999));}
vec4 f=vec4(0.);float fw=0.;vec2 hp=vUv/uHE,hb=floor(hp)+.5;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 hc=hb+vec2(float(x),float(y)),hu=hc*uHE,hd=abs(hc-hp);float hz=vz(texture2D(tD,hu).r);float k=max(1.5-hd.x,0.)*max(1.5-hd.y,0.)*(exp(-abs(hz-z)*(9./(1.+z*.35)))+1e-4);f+=texture2D(tF,hu)*k;fw+=k;}f/=fw;
gl_FragColor=vec4(c*ao*f.a+f.rgb,1.);}`, { ...this.cu, tC: { value: null }, tAO: { value: null }, tF: { value: null }, uHE: { value: new T.Vector2() }, uAOs: { value: .85 } });
    const COC = `uniform vec4 uLens;float coc(float z){return clamp(uLens.x*(z-uLens.y)/z,-1.,1.)*uLens.z;}`; // x scale, y focus, z max radius px
    this.mPre = pass(DEP + COC + `varying vec2 vUv;uniform sampler2D tC;uniform vec2 uE;void main(){vec3 c=vec3(0.);float w=0.,m=0.,ma=0.;for(int i=0;i<4;i++){vec2 u=vUv+(vec2(float(i%2),float(i/2))-.5)*uE;float k=coc(vz(texture2D(tD,u).r));vec3 q=texture2D(tC,u).rgb;float l=1./(1.+max(q.r,max(q.g,q.b))*.12);c+=q*l;w+=l;m+=k*.25;}gl_FragColor=vec4(c/w,m);}`, { ...this.cu, tC: { value: null }, uE: { value: new T.Vector2() }, uLens: { value: new T.Vector4() } });
    this.mDof = pass(`varying vec2 vUv;uniform sampler2D tC;uniform vec2 uE;uniform float uMax,uSc;float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}void main(){vec4 c0=texture2D(tC,vUv);float cs=abs(c0.a);vec3 c=c0.rgb;float t=1.,r=uSc,a=ign(gl_FragCoord.xy)*6.2832,mx=cs;for(int i=0;i<DFN;i++){if(r>uMax)break;vec2 o=vec2(cos(a),sin(a));o*=r*(.93+.07*cos(6.*a));vec4 q=texture2D(tC,vUv+o*uE);float s=abs(q.a);if(q.a>c0.a)s=min(s,cs*1.6);float m=smoothstep(r-1.,r+1.,s);c+=mix(c/t,q.rgb,m);t+=1.;if(q.a<0.)mx=max(mx,s*m);a+=2.39996323;r+=uSc*uSc*.8/r;}gl_FragColor=vec4(c/t,mx);}`, { tC: { value: null }, uE: { value: new T.Vector2() }, uMax: { value: 20 }, uSc: { value: 2 } }, { DFN: 70 });
    this.mDofC = pass(`varying vec2 vUv;uniform sampler2D tC,tB;uniform vec2 uE;void main(){vec4 b=texture2D(tB,vUv);b+=texture2D(tB,vUv+uE*vec2(1.,.3))+texture2D(tB,vUv+uE*vec2(-.3,1.))+texture2D(tB,vUv+uE*vec2(-1.,-.3))+texture2D(tB,vUv+uE*vec2(.3,-1.));b*=.2;gl_FragColor=vec4(mix(texture2D(tC,vUv).rgb,b.rgb,smoothstep(.35,1.4,b.a)),1.);}`, { tC: { value: null }, tB: { value: null }, uE: { value: new T.Vector2() } });
    this.mDn = pass(`varying vec2 vUv;uniform sampler2D t;uniform vec2 uE;uniform float uK;void main(){vec3 a=texture2D(t,vUv).rgb*4.;a+=texture2D(t,vUv+uE*vec2(-1.,-1.)).rgb+texture2D(t,vUv+uE*vec2(1.,-1.)).rgb+texture2D(t,vUv+uE*vec2(-1.,1.)).rgb+texture2D(t,vUv+uE).rgb;a*=.125;if(uK>0.)a=min(a,vec3(40.))*a/(a+uK);gl_FragColor=vec4(max(a,0.),1.);}`, { t: { value: null }, uE: { value: new T.Vector2() }, uK: { value: 0 } });
    this.mUp = pass(`varying vec2 vUv;uniform sampler2D t,t2;uniform vec2 uE;uniform float uR;void main(){vec3 c=texture2D(t,vUv).rgb*4.;for(int i=0;i<4;i++){float a=float(i)*1.5708;c+=texture2D(t,vUv+uE*vec2(cos(a),sin(a))*1.2).rgb*2.;c+=texture2D(t,vUv+uE*vec2(cos(a+.785),sin(a+.785))*1.5).rgb;}gl_FragColor=vec4(texture2D(t2,vUv).rgb+c/16.*uR,1.);}`, { t: { value: null }, t2: { value: null }, uE: { value: new T.Vector2() }, uR: { value: .8 } });
    this.mLum = pass(`varying vec2 vUv;uniform sampler2D t,tP;uniform float uK;void main(){float s=0.,w=0.;for(int j=0;j<9;j++)for(int i=0;i<12;i++){vec2 u=(vec2(float(i),float(j))+.5)/vec2(12.,9.);float k=exp(-dot(u-.5,u-.5)*3.5);float l=dot(texture2D(t,u).rgb,vec3(.2126,.7152,.0722));s+=log(max(l,1e-4))*k;w+=k;}float L=exp(s/w);float p=texture2D(tP,vec2(.5)).r;gl_FragColor=vec4(p>0.&&p<1e3?mix(p,L,uK):L,0.,0.,1.);}`, { t: { value: null }, tP: { value: null }, uK: { value: .05 } });
    this.mOut = pass(`varying vec2 vUv;uniform sampler2D tC,tBl,tL;uniform float uRef,uExp,uAuto,uSat,uCon,uVig,uGr,uBl,uFade,uFlash,uT,uAsp,uKey;uniform vec3 uTint;uniform vec2 uE;
float h(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
vec3 agxC(vec3 x){vec3 x2=x*x,x4=x2*x2;return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;}
vec3 agx(vec3 v){const mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=A*max(v,1e-7);v=clamp((log2(v)+12.47393)/16.5,0.,1.);v=agxC(v);
 float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.14*uCon));l=dot(v,vec3(.2126,.7152,.0722));v=l+(v-l)*1.22*uSat;const mat3 B=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);return clamp(B*v,0.,1.);}
void main(){vec2 q=vUv-.5;vec2 ca=q*dot(q,q)*.0035;vec3 c=vec3(texture2D(tC,vUv+ca).r,texture2D(tC,vUv).g,texture2D(tC,vUv-ca).b);
#ifdef SHARP
vec3 n1=texture2D(tC,vUv+vec2(uE.x,0.)).rgb,n2=texture2D(tC,vUv-vec2(uE.x,0.)).rgb,n3=texture2D(tC,vUv+vec2(0.,uE.y)).rgb,n4=texture2D(tC,vUv-vec2(0.,uE.y)).rgb;vec3 lo=min(min(n1,n2),min(n3,n4)),hi=max(max(n1,n2),max(n3,n4));c=clamp(c+(c-(n1+n2+n3+n4)*.25)*.55,min(lo,c),max(hi,c));
#endif
c+=(texture2D(tBl,vUv).rgb)*.055*uBl;float L=texture2D(tL,vec2(.5)).r;float e=uExp*uKey*exp2(-mix(log2(uRef),log2(clamp(L,uRef*.02,uRef*50.)),uAuto));c*=e*uTint;c*=mix(1.,1.-smoothstep(.25,1.1,length(q*vec2(uAsp*.75,1.)))*.55,uVig);c=agx(c);float g=(h(vUv*913.+fract(uT))+h(vUv*517.-fract(uT*1.7))-1.)*.028*uGr;c+=g*(1.-c)*sqrt(c+.02);c=mix(c,vec3(1.),uFlash)*uFade;gl_FragColor=vec4(c+(h(vUv*vec2(1771.,997.))-.5)/255.,1.);}`,
      { tC: { value: null }, tBl: { value: null }, tL: { value: null }, uRef: { value: 1 }, uExp: { value: 1 }, uAuto: { value: .75 }, uKey: { value: .16 }, uSat: { value: 1 }, uCon: { value: 1 }, uVig: { value: 1 }, uGr: { value: 1 }, uBl: { value: 1 }, uFade: { value: 1 }, uFlash: { value: 0 }, uT: { value: 0 }, uAsp: { value: 1.6 }, uTint: { value: new T.Vector3(1, 1, 1) }, uE: { value: new T.Vector2() } }, { SHARP: 1 });
    this.mCopy = pass(`varying vec2 vUv;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,vUv);}`, { t: { value: null } });
    this.lum = [RT(1, 1, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }), RT(1, 1, { minFilter: T.NearestFilter, magFilter: T.NearestFilter })];
  }
  fs(m, t) { fsMesh.material = m; this.r.setRenderTarget(t); this.r.render(fsScene, fsCam); }
  chain(w, h, ms) { // a full set of buffers for one output size
    const c = { w, h, hw: w >> 1, hh: h >> 1 }; const dt = new T.DepthTexture(w, h, T.UnsignedIntType); dt.minFilter = dt.magFilter = T.NearestFilter; c.A = RT(w, h, { samples: ms, depthBuffer: true, depthTexture: dt }); c.B = RT(w, h); c.C = RT(w, h); c.ao = RT(c.hw, c.hh); c.ao2 = RT(c.hw, c.hh); c.fog = RT(c.hw, c.hh); c.d0 = RT(c.hw, c.hh); c.d1 = RT(c.hw, c.hh); c.bl = []; c.bu = []; let a = c.hw, b = c.hh; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); c.bl.push(RT(a, b)); c.bu.push(RT(a, b)); }
    c.dispose = () => { [c.A, c.B, c.C, c.ao, c.ao2, c.fog, c.d0, c.d1, ...c.bl, ...c.bu].forEach(x => x.dispose()); dt.dispose(); }; return c;
  }
  resize() {
    const w = innerWidth, h = innerHeight, pr = this.q.ss ? this.q.max / Math.max(w, h) : Math.min(devicePixelRatio || 1, this.q.pr); let W = w * pr, H = h * pr; const m = Math.max(W, H) / this.q.max; if (m > 1) { W /= m; H /= m; } this.r.setSize(Math.round(W), Math.round(H), false); this.full = [Math.round(W), Math.round(H)];
    W = Math.round(W * this.scale) & ~1; H = Math.round(H * this.scale) & ~1; if (this.main && this.main.w === W && this.main.h === H && this.main.ms === this.q.msaa) return; this.main?.dispose(); this.main = this.chain(W, H, this.q.msaa); this.main.ms = this.q.msaa; this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
  }
  // ---- sun and shadows
  sun(dir, col) { U.uSunDir.value.copy(dir).normalize(); U.uSunCol.value.set(...col); this.dirtyFar = 2; }
  shadows(cam, focus) {
    const s = U.uSunDir.value, fw = new T.Vector3(); cam.getWorldDirection(fw); const tele = clamp((40 - cam.fov) / 34); const near = 13 + tele * 6, mid = 58;
    const c0 = cam.position.clone().addScaledVector(fw, lerp(9, clamp(focus, 9, 140), clamp(tele * 1.6))), c1 = cam.position.clone().addScaledVector(fw, lerp(44, clamp(focus, 44, 170), tele)); const set = (l, c, R, i) => {
      const sh = l.shadow, k = sh.camera; k.left = k.bottom = -R; k.right = k.top = R; k.far = i === 2 ? 1500 : 420; k.updateProjectionMatrix(); const tx = 2 * R / sh.mapSize.x; const m = new T.Matrix4().lookAt(s, new T.Vector3(), new T.Vector3(0, 1, 0)), x = new T.Vector3().setFromMatrixColumn(m, 0), y = new T.Vector3().setFromMatrixColumn(m, 1); const a = c.dot(x), b = c.dot(y); c.addScaledVector(x, Math.round(a / tx) * tx - a).addScaledVector(y, Math.round(b / tx) * tx - b); l.target.position.copy(c); l.position.copy(c).addScaledVector(s, i === 2 ? 700 : 200); l.updateMatrixWorld(); l.target.updateMatrixWorld(); U.uShT.value.setComponent(i, tx); (this.sc ||= [])[i] = [l.target.position.x, l.target.position.z, R];
    };
    set(this.L[0], c0, near, 0); set(this.L[1], c1, mid, 1); if (this.dirtyFar > 0) { set(this.L[2], this.farC || new T.Vector3(), this.farR || 380, 2); this.L[2].shadow.needsUpdate = true; this.dirtyFar--; }
  }
  bindSh() { this.L.forEach((l, i) => { if (l.shadow.map) { U['uSh' + i].value = l.shadow.map.texture; U.uShM.value[i].copy(l.shadow.matrix); } }); U.uShOn.value = this.L.every(l => l.shadow.map) ? 1 : 0; }
  // ---- one full frame into a chain, finished to target (null = screen)
  frame(c, cam, out, o = {}) {
    const r = this.r, q = this.q; cam.updateMatrixWorld(); U.uCam.value.setFromMatrixPosition(cam.matrixWorld); U.uVInv.value.copy(cam.matrixWorld); U.uSunView.value.copy(U.uSunDir.value).transformDirection(cam.matrixWorldInverse); this.cu.uNF.value.set(cam.near, cam.far, 0, 0); this.cu.uPI.value.copy(cam.projectionMatrixInverse); this.cu.uVI.value.copy(cam.matrixWorld); this.cu.tD.value = c.A.depthTexture;
    if (!o.noShadow) this.shadows(cam, this.lens.focus); r.shadowMap.autoUpdate = !o.noShadow; this.pre?.(cam); this.bindSh(); r.setRenderTarget(c.A); r.clear(true, true, false); r.render(this.scene, cam); this.bindSh();
    if (q.ao) { this.mAO.uniforms.uRes.value.set(c.hw, c.hh); this.mAO.uniforms.uP.value.copy(cam.projectionMatrix); if (this.mAO.defines.AON !== q.ao) { this.mAO.defines.AON = q.ao; this.mAO.needsUpdate = true; } this.fs(this.mAO, c.ao); const b = this.mAOb.uniforms; b.t.value = c.ao.texture; b.uE.value.set(1 / c.hw, 0); this.fs(this.mAOb, c.ao2); b.t.value = c.ao2.texture; b.uE.value.set(0, 1 / c.hh); this.fs(this.mAOb, c.ao); }
    if (this.mFog.defines.FGN !== q.fog) { this.mFog.defines.FGN = q.fog; this.mFog.needsUpdate = true; } this.fs(this.mFog, c.fog);
    let u = this.mComp.uniforms; u.tC.value = c.A.texture; u.tAO.value = c.ao.texture; u.tF.value = c.fog.texture; u.uHE.value.set(1 / c.hw, 1 / c.hh); u.uAOs.value = q.ao ? .9 : 0; this.fs(this.mComp, c.B); this.cur = c;
    r.setRenderTarget(c.B); if (this.over.children.length) { this.onOver?.(c, cam); r.render(this.over, cam); }
    let img = c.B; const L = this.lens, s = L.focus, f = L.f / 1000, sc = (f * f / L.N) / Math.max(s - f, .05) / .036 * c.w * .5 * (o.bokeh ?? 1), maxR = c.hh * .042; // circle of confusion radius in half-res pixels
    if (sc > .5 && !o.noDof) { u = this.mPre.uniforms; u.tC.value = img.texture; u.uE.value.set(1 / c.w, 1 / c.h); u.uLens.value.set(sc / maxR * .5, s, maxR, 0); this.fs(this.mPre, c.d0); u = this.mDof.uniforms; u.tC.value = c.d0.texture; u.uE.value.set(1 / c.hw, 1 / c.hh); const n = o.dof || q.dof; u.uMax.value = maxR; u.uSc.value = maxR / Math.sqrt(n * 1.6) * 1.0; if (this.mDof.defines.DFN !== n) { this.mDof.defines.DFN = n; this.mDof.needsUpdate = true; } this.fs(this.mDof, c.d1); u = this.mDofC.uniforms; u.tC.value = img.texture; u.tB.value = c.d1.texture; u.uE.value.set(.7 / c.hw, .7 / c.hh); this.fs(this.mDofC, c.C); img = c.C; }
    u = this.mDn.uniforms; let src = img, sw = c.w, sh = c.h; for (let i = 0; i < 6; i++) { u.t.value = src.texture; u.uE.value.set(1 / sw, 1 / sh); u.uK.value = i ? 0 : 1.2; this.fs(this.mDn, c.bl[i]); src = c.bl[i]; sw = src.width; sh = src.height; } u = this.mUp.uniforms; let up = c.bl[5]; for (let i = 4; i >= 0; i--) { u.t.value = up.texture; u.t2.value = c.bl[i].texture; u.uE.value.set(1 / up.width, 1 / up.height); u.uR.value = .85; this.fs(this.mUp, c.bu[i]); up = c.bu[i]; }
    if (!o.holdExp) { u = this.mLum.uniforms; u.t.value = c.bl[3].texture; u.tP.value = this.lum[0].texture; u.uK.value = o.snapExp ? 1 : clamp((o.dt ?? .016) * 1.8); this.fs(this.mLum, this.lum[1]); this.lum.reverse(); }
    u = this.mOut.uniforms; const P = this.post; u.tC.value = img.texture; u.tBl.value = up.texture; u.tL.value = this.lum[0].texture; u.uExp.value = this.exp; u.uRef.value = P.ref ?? 1; u.uSat.value = P.sat; u.uCon.value = P.con; u.uVig.value = P.vig; u.uGr.value = o.grain ?? P.grain; u.uBl.value = P.bloom; u.uFade.value = o.fade ?? P.fade; u.uFlash.value = P.flash; u.uT.value = U.uTime.value; u.uAsp.value = c.w / c.h; u.uTint.value.copy(P.tint); u.uE.value.set(1 / c.w, 1 / c.h); u.uAuto.value = P.auto ?? .75; u.uKey.value = P.key ?? .16; this.fs(this.mOut, out); r.setRenderTarget(null);
  }
  render(dt) { this.r.info.reset(); this.frame(this.main, this.cam, null, { dt, snapExp: this.snap > 0 }); if (this.snap > 0) this.snap--; }
}
export const G = new Gfx();
// ---- sky dome and image based light
export class Sky {
  constructor() {
    this.u = { tS: { value: null }, uGain: { value: 1 }, uGround: { value: new T.Vector3(.1, .09, .06) }, uSd: { value: new T.Vector3() }, uSc: { value: new T.Vector3() }, uNight: { value: 0 }, uT: U.uTime, uEnv: { value: 0 }, uHz: { value: new T.Vector3() }, tN: U.uNoise };
    const fs = `varying vec3 vD;uniform sampler2D tS,tN;uniform float uGain,uNight,uT,uEnv;uniform vec3 uGround,uSd,uSc,uHz;
float h3(vec3 p){p=fract(p*vec3(443.897,441.423,437.195));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
vec3 stars(vec3 d){vec3 c=vec3(0.);for(int k=0;k<2;k++){float s=k==0?170.:330.;vec3 p=d*s,i=floor(p),f=fract(p)-.5;float r=h3(i);if(r>.988){vec3 o=(vec3(h3(i+1.),h3(i+2.),h3(i+3.))-.5)*.6;float a=exp(-dot(f-o,f-o)*(k==0?60.:45.));c+=a*mix(vec3(1.,.8,.62),vec3(.7,.82,1.),h3(i+4.))*(k==0?1.1:.35)*pow(h3(i+5.),2.);}}float mw=pow(clamp(1.-abs(dot(d,normalize(vec3(.4,.35,.85))))*2.4,0.,1.),2.);float n=texture2D(tN,d.xz*.6+d.y).r*texture2D(tN,d.zy*1.9).r;c+=vec3(.05,.06,.09)*mw*(.25+n*2.2);return c;}
vec3 aurora(vec3 d){if(d.y<.02)return vec3(0.);vec3 c=vec3(0.);float st=.9,jt=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));for(int i=0;i<34;i++){float a=(float(i)+jt)/34.,h=.55+a*1.43;vec2 p=d.xz/(d.y+.12)*h;float wv=texture2D(tN,p*.045+vec2(uT*.0009,uT*.0004)).r;vec2 q=p+vec2(wv*5.,wv*3.);float band=abs(sin(q.x*.55+q.y*.95+wv*7.+uT*.02));float cur=smoothstep(.085,.0,band*.5)*(.4+.6*texture2D(tN,vec2(q.x*.5+q.y*.21,uT*.004)).r);c+=cur*st*mix(vec3(.10,.95,.42),vec3(.42,.16,.78),smoothstep(.25,1.,a))*exp(-a*2.2);st*=.969;}return c*.125*smoothstep(.02,.22,d.y);}
void main(){vec3 d=normalize(vD);float e=asin(clamp(d.y,-1.,1.))/1.5707963;float v=pow(clamp((e+.02)/1.02,0.,1.),1./1.6);vec2 uv=vec2(atan(d.z,d.x)/6.2831853+.5,clamp(v,.004,.996));vec3 c;
if(uNight<.5){vec3 t=texture2D(tS,uv).rgb;t=pow(t,vec3(2.2));c=t/(1.-min(t,vec3(.985)))*uGain;float m=dot(d,uSd);float disc=smoothstep(.99994,.99997,m);if(uEnv<.5)c+=uSc*disc*18.;}else{c=vec3(.0035,.0058,.0125)*(1.+1.6*pow(1.-clamp(d.y,0.,1.),4.));c+=stars(d)*(1.-uEnv*.5)+aurora(d);float m=dot(d,uSd);float mo=smoothstep(.99985,.99990,m);float n=texture2D(tN,d.xy*9.).r;c+=uSc*(mo*1.6*(.6+.5*n)*(1.-uEnv)+pow(max(m,0.),600.)*.035+pow(max(m,0.),12.)*.006);}
if(uEnv>.5){float g=smoothstep(.0,-.10,d.y);c=mix(c,uGround,g);}else if(d.y<0.)c=mix(c,uHz,smoothstep(0.,-.05,d.y)*.0);gl_FragColor=vec4(c,1.);}`;
    const m = new T.ShaderMaterial({ vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader: fs, uniforms: this.u, side: T.BackSide, depthWrite: false, depthFunc: T.LessEqualDepth });
    this.mesh = new T.Mesh(new T.SphereGeometry(10, 48, 32), m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 1000; G.scene.add(this.mesh);
    this.es = new T.Scene(); const m2 = m.clone(); m2.uniforms = { ...this.u, uEnv: { value: 1 } }; m2.depthFunc = T.AlwaysDepth; this.es.add(new T.Mesh(new T.SphereGeometry(10, 48, 32), m2)); this.pm = new T.PMREMGenerator(G.r);
  }
  async set(name, info, o) { // o: gain, sun (intensity), ground, night
    this.u.uNight.value = o.night ? 1 : 0; if (!o.night) { this.tx?.dispose(); this.tx = this.u.tS.value = await tex('assets/sky/' + name + '.jpg', { clamp: 0, an: 4 }); this.tx.wrapT = T.ClampToEdgeWrapping; this.tx.generateMipmaps = false; this.tx.minFilter = T.LinearFilter; this.tx.needsUpdate = true; }
    const az = info.az * Math.PI / 180, el = info.el * Math.PI / 180, d = new T.Vector3(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)); this.u.uSd.value.copy(d); this.u.uGain.value = o.gain; const sc = info.sun.map((x, i) => x * o.sun * (o.sunTint?.[i] ?? 1)); this.u.uSc.value.set(...sc); G.sun(d, sc); this.u.uGround.value.set(...o.ground); this.dir = d; this.env();
  }
  env() { this.rt?.dispose(); this.rt = this.pm.fromScene(this.es, 0, .1, 100); G.scene.environment = this.rt.texture; }
}
