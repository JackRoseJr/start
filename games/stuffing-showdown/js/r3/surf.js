// Big surfaces: floors, walls, ground, water and skies. One shader draws every tile, board, paper and stone from real photographs plus a pattern in the room's own two colours.
import { THREE, BASE, noise3, T, TAU } from './kit.js';
import { U as PU } from './props.js';
export const MEAN = { oak: [.3445, .1734, .0831], planks: [.5091, .3876, .2461], plankd: [.1051, .0662, .0354], boards: [.1451, .106, .0772], herring: [.347, .1742, .0847], terracotta: [.508, .1729, .0843], marble: [.7219, .7037, .6878], slab: [.7231, .7048, .6888], concrete: [.3455, .3382, .3184], asphalt: [.0398, .0392, .0424], cobble: [.2243, .2267, .2157], pavers: [.3036, .2641, .1962], paving: [.3435, .1758, .1299], sand: [.4878, .4621, .4173], grass: [.1461, .1791, .0403], dirt: [.2738, .2464, .1931], mud: [.0307, .018, .0096], gravel: [.1248, .0728, .0489], leaves: [.0802, .0355, .014], moss: [.0528, .085, .0111], snow: [.6685, .6811, .7084], ice: [.4929, .5387, .5737], flag: [.2839, .27, .2389], greytile: [.24, .2199, .1795], monastery: [.1367, .0953, .0658], medieval: [.3764, .2448, .1364], lava: [.0513, .043, .0341], basalt: [.0516, .0416, .0346], sandstone: [.6424, .3616, .1773], tread: [.1541, .1605, .165], plate: [.4107, .4101, .3966], gunmetal: [.1335, .1349, .1385], rusty: [.1071, .0738, .0554], terrazzo: [.4369, .3837, .3205], mosaic: [.2791, .2375, .1833], pattile: [.2341, .2119, .1487], carpet: [.3058, .306, .3042], quilt: [.6442, .6304, .6188], plaster: [.8399, .8399, .8399], oldplaster: [.4316, .3996, .2742], brickr: [.4081, .1932, .1026], brick: [.3051, .1489, .0943], brickw: [.3823, .3276, .2668], brickd: [.1068, .0418, .0291], slates: [.278, .2309, .1524], stonewall: [.2102, .1956, .1668], rockface: [.2321, .1461, .0839], darkrock: [.0836, .082, .0673], corr: [.4642, .4474, .4357], adobe: [.4149, .2142, .1055], hedge: [.0179, .05, .0079], bark: [.2798, .2591, .2198], moon: [.0685, .0534, .0418], coir: [.3069, .1541, .0484], kraft: [.5466, .325, .1471], velvet: [.422, .0267, .0625], zellige: [.0775, .2425, .1886], shingle: [.2331, .0662, .0213], crackle: [.4393, .3645, .2972], pine: [.2774, .1433, .0494], walnut: [.2055, .0803, .0331], oakp: [.3631, .1813, .0887] };
// metres covered by one picture
const SIZE = { oak: 2.2, planks: 2.4, plankd: 2.6, boards: 2.4, herring: 2, terracotta: 2, marble: 2.6, slab: 2.6, concrete: 3, asphalt: 2.6, cobble: 2, pavers: 2.2, paving: 2, sand: 3, grass: 2.6, dirt: 2.8, mud: 2.8, gravel: 2.2, leaves: 2.4, moss: 2, snow: 3.2, ice: 3.4, flag: 2.6, greytile: 2.2, monastery: 2.6, medieval: 2.8, lava: 3, basalt: 2.6, sandstone: 2.6, tread: 1.6, plate: 2.4, gunmetal: 2.4, rusty: 2.4, terrazzo: 1.8, mosaic: 1.6, pattile: 1.8, carpet: 1.4, quilt: 1.3, plaster: 2.6, oldplaster: 2.6, brickr: 2, brick: 2, brickw: 2.2, brickd: 2.2, slates: 2.2, stonewall: 2.4, rockface: 3, darkrock: 3, corr: 2, adobe: 2.6, hedge: 1.6, bark: 1.4, moon: 3.2, coir: 1.2, kraft: 2, velvet: 1.4, zellige: 1.2, shingle: 1.8, crackle: 2, pine: 1.6, walnut: 1.2, oakp: 1.6 };
const TL = new THREE.TextureLoader(), tx = {}, wait = [];
export let aniso = { v: 8 };
export function tex(n, k) { const id = n + '_' + k; if (tx[id]) return tx[id]; let ok; wait.push(new Promise(r => ok = r)); const t = tx[id] = TL.load(BASE + 'tex/' + id + '.webp', () => ok(), undefined, () => ok()); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso.v; t.colorSpace = k === 'c' ? THREE.SRGBColorSpace : THREE.NoColorSpace; return t; }
export const texReady = () => Promise.all(wait.splice(0));
export function texFree(keep) { for (const id in tx) if (!keep.has(id.slice(0, -2))) { tx[id].dispose(); delete tx[id]; } }
const PATS = { raw: 0, check: 1, diamond: 2, stripe: 3, dots: 4, tile: 5, hex: 6, rows: 7, light: 8, rainbow: 9, paper: 10, polka: 11, diag: 12, plain: 13, metro: 14, log: 15, bead: 16, tent: 17, square: 18, damask: 19 };
const lc = h => new THREE.Color(h);
export const BOX = { min: { value: new THREE.Vector3(-6.8, 0, -3.4) }, max: { value: new THREE.Vector3(6.8, 4, 6) }, pos: { value: new THREE.Vector3(0, 1.2, .3) }, on: { value: 0 } };
export const RF = { tR: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, on: { value: 0 } };
// o: p pattern, t picture, s picture size, z tile size, a b colours, g joint colour, w joint width, r roughness, m metal, n relief, k how much of the picture's own colour to keep (0..1), tint, mix second picture, mz its scale, ma how much
export function surf(o) {
  const t = o.t || 'plaster', P = PATS[o.p || 'raw'], raw = o.k ?? (P === 0 ? 1 : 0), M = MEAN[t];
  const U = { tC: { value: tex(t, 'c') }, tN: { value: tex(t, 'n') }, uM: { value: new THREE.Vector3(...M) }, cA: { value: lc(o.a || '#ffffff') }, cB: { value: lc(o.b || o.a || '#ffffff') }, cG: { value: lc(o.g || '#8a8278') }, uS: { value: new THREE.Vector4(1 / (o.s || SIZE[t]), o.z || .5, o.w ?? .006, o.n ?? 1) }, uR: { value: new THREE.Vector4(o.r ?? .6, o.rv ?? .18, o.m || 0, raw) }, uTi: { value: lc(o.tint || '#ffffff') }, uN3: { value: noise3() }, tT: T, uDirt: { value: o.dirt ?? .16 }, bMin: BOX.min, bMax: BOX.max, bPos: BOX.pos, bOn: BOX.on, tR: RF.tR, uRes: RF.uRes, rOn: RF.on, uEm: { value: o.em || 0 }, uSun: { value: o.sun || [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] }, uSunC: { value: lc(o.sunC || '#000000') }, uEx: PU.uEx };
  if (o.mix) { U.tC2 = { value: tex(o.mix, 'c') }; U.tN2 = { value: tex(o.mix, 'n') }; U.uX = { value: new THREE.Vector4(1 / (o.mz || SIZE[o.mix]), o.ma ?? .5, o.mf || .16, 0) }; }
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: o.m || 0, side: o.side || THREE.FrontSide }); m.userData.U = U;
  m.defines = { PAT: P, ...(o.mix ? { MIX: 1 } : {}), ...(o.floor ? { FLR: 1 } : {}), ...(o.wet ? { WET: 1 } : {}), ...(P === 3 && /oakp|pine|walnut/.test(t) ? { SWP: 1 } : {}) };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = 'varying vec2 vU;varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvU=uv;vW=(modelMatrix*vec4(position,1.)).xyz;').replace('#include <common>', '#include <common>');
    s.fragmentShader = `uniform sampler2D tC,tN;uniform vec3 uM,cA,cB,cG,uTi,bMin,bMax,bPos;uniform vec4 uS,uR;uniform float tT,uDirt,bOn,uEm,rOn,uEx;uniform highp sampler3D uN3;uniform sampler2D tR;uniform vec2 uRes;uniform vec4 uSun[3];uniform vec3 uSunC;varying vec2 vU;varying vec3 vW;
#ifdef MIX
uniform sampler2D tC2,tN2;uniform vec4 uX;
#endif
float hh=0.;vec3 gN=vec3(0.,0.,1.);float gR=0.,gA=1.;vec3 gE=vec3(0.);
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}vec2 h2(vec2 p){return vec2(h1(p),h1(p+37.7));}
vec3 bumpN(vec3 N,vec3 V,float h){vec3 sx=dFdx(V),sy=dFdy(V),r1=cross(sy,N),r2=cross(N,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*N-g+1e-12);}
vec3 uvN(vec3 N,vec3 V,vec2 uv,vec3 t){vec3 q0=dFdx(V),q1=dFdy(V);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 a=cross(q1,N),b=cross(N,q0),T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y;float d=max(dot(T,T),dot(B,B)),k=d==0.?0.:inversesqrt(d);return normalize(T*k*t.x+B*k*t.y+N*t.z);}
` + s.fragmentShader.replace('#include <color_fragment>', `
vec2 p=vU,fw=max(fwidth(p),vec2(1e-5));float px=max(fw.x,fw.y);vec4 mac=texture(uN3,vec3(p*.11,.37)),mic=texture(uN3,vec3(p*.9,.71));vec3 A=cA;vec2 off=vec2(0.);float j=0.,ed=9.,cel=0.;float ts=uS.y,gw=uS.z;
#if PAT==1||PAT==2||PAT==5||PAT==8||PAT==18
vec2 q=p;
#if PAT==2
q=vec2(q.x+q.y,q.y-q.x)*.70710678;
#endif
q/=ts;vec2 c=floor(q),f=fract(q);cel=h1(c);vec2 e2=min(f,1.-f)*ts;ed=min(e2.x,e2.y);float ck=mod(c.x+c.y,2.);
#if PAT==5
A=mix(cA,cB,step(.8,h1(c+3.1)));
#elif PAT==18
A=cA;
#else
A=mix(cB,cA,ck);
#endif
off=h2(c)*7.;
#elif PAT==3
vec2 q=vec2(p.x/ts,p.y/(ts*3.));q.y+=h1(vec2(floor(q.x),2.))*3.;vec2 c=floor(q),f=fract(q);cel=h1(c);vec2 e2=min(f,1.-f)*vec2(ts,ts*3.);ed=min(e2.x,e2.y);A=mix(cB,cA,mod(c.x,2.));off=vec2(0.,h1(c)*7.);
#elif PAT==4
vec2 q=p/ts;vec2 c=floor(q+.5),d=q-c;float r=abs(d.x)+abs(d.y);float k=.27;vec2 c2=floor(q),f=fract(q);vec2 e2=min(f,1.-f)*ts;float dd=(r-k)*ts*.7071;bool in_=dd<0.;ed=in_?-dd:min(min(e2.x,e2.y),dd);A=in_?cB:cA;cel=in_?h1(c+9.):h1(c2);off=(in_?h2(c+9.):h2(c2))*7.;
#elif PAT==6
vec2 q=p/ts;const vec2 s6=vec2(1.,1.7320508);vec4 hc=floor(vec4(q,q-vec2(.5,1.))/s6.xyxy)+.5;vec4 h=vec4(q-hc.xy*s6,q-(hc.zw+.5)*s6);vec2 d=dot(h.xy,h.xy)<dot(h.zw,h.zw)?h.xy:h.zw,c=dot(h.xy,h.xy)<dot(h.zw,h.zw)?hc.xy:hc.zw+.5;d=abs(d);ed=(.5-max(dot(d,s6*.5),d.x))*ts;cel=h1(c);A=mix(cA,cB,step(.7,h1(c+5.)));off=h2(c)*7.;
#elif PAT==7
vec2 q=vec2(p.x/(ts*7.),p.y/ts);q.x+=h1(vec2(floor(q.y),4.))*5.;vec2 c=floor(q),f=fract(q);cel=h1(c);vec2 e2=min(f,1.-f)*vec2(ts*7.,ts);ed=min(e2.x,e2.y);A=mix(cA,cB,step(.5,h1(c+1.)));off=h2(c)*7.;
#elif PAT==9
vec2 q=vec2(p.x/1.4,(p.y+2.86)/ts);q.x+=h1(vec2(floor(q.y),4.))*5.;vec2 c=floor(q),f=fract(q);cel=h1(c);vec2 e2=min(f,1.-f)*vec2(1.4,ts);ed=min(e2.x,e2.y);float r_=clamp(c.y,0.,6.);A=r_<.5?vec3(.50,.12,.62):r_<1.5?vec3(.10,.22,.72):r_<2.5?vec3(.06,.52,.74):r_<3.5?vec3(.12,.56,.16):r_<4.5?vec3(.90,.70,.08):r_<5.5?vec3(.90,.32,.05):vec3(.80,.06,.08);A=mix(A,vec3(1.),.10);off=h2(c)*7.;
#elif PAT==10
float x=fract(p.x/ts),w=px/ts;float a=smoothstep(.5-w,.5+w,x)-smoothstep(1.-w,1.,x);A=mix(cA,cB,a);float l=min(abs(x-.06),abs(x-.44))*ts;A=mix(A,cB*.85,(1.-smoothstep(.003,.003+px,l))*.7);
#elif PAT==11
vec2 q=p/ts;q.x+=mod(floor(q.y),2.)*.5;vec2 f=fract(q)-.5;float r=length(f),a=atan(f.y,f.x),pe=.17+.085*cos(a*5.+1.57);float w=px/ts*1.4;float k=1.-smoothstep(pe-w,pe+w,r);A=mix(cA,cB*.88,k);A=mix(A,cA*1.25+.05,(1.-smoothstep(.055-w,.055+w,r)));float lf=1.-smoothstep(.028-w,.028+w,abs(length(f-vec2(.27,-.2))-.0));A=mix(A,cB*.8,lf);
#elif PAT==12
vec2 q=vec2(p.x+p.y,p.x-p.y)/ts;vec2 f=abs(fract(q)-.5);float w=px/ts*1.6;float l=min(f.x,f.y);A=mix(cB*.85,cA,smoothstep(.018-w,.018+w,l));float dt=length(fract(q+.5)-.5);A=mix(cB*.7,A,smoothstep(.055-w,.055+w,dt));
#elif PAT==14
vec2 q=vec2(p.x/ts,p.y/(ts*.5));q.x+=mod(floor(q.y),2.)*.5;vec2 c=floor(q),f=fract(q);cel=h1(c);vec2 e2=min(f,1.-f)*vec2(ts,ts*.5);ed=min(e2.x,e2.y);off=h2(c)*7.;A=mix(cA,cB,step(.86,h1(c+2.))*.8);
#elif PAT==15
float y=p.y/ts,ly=floor(y),fy=fract(y)*2.-1.;hh=sqrt(max(0.,1.-fy*fy*.96))*ts*.42;gA=mix(.32,1.,smoothstep(0.,.5,1.-abs(fy)));off=vec2(h1(vec2(ly,1.))*9.,h1(vec2(ly,2.))*9.);A=mix(cA,cB,h1(vec2(ly,7.)));
#elif PAT==16
float x=p.x/ts,lx=floor(x),fx=fract(x);ed=min(fx,1.-fx)*ts;off=h2(vec2(lx,3.))*9.;cel=h1(vec2(lx,4.));A=mix(cA,cB,h1(vec2(lx,5.))*.6);
#elif PAT==17
float x=fract(p.x/ts),w=px/ts;A=mix(cA,cB,smoothstep(.5-w,.5+w,x)-smoothstep(1.-w,1.,x));hh=sin(p.x/ts*6.2832)*.05;gA=.82+.18*sin(p.x/ts*6.2832);
#elif PAT==19
vec2 q=p/ts;q.y+=mod(floor(q.x),2.)*.5;vec2 f=fract(q)-.5;f.x=abs(f.x);float r=length(f*vec2(1.5,1.)),w=px/ts*1.6;float o=abs(r-.40+.06*cos(atan(f.y,f.x)*6.));float b=length((f-vec2(0.,.05))*vec2(1.9,1.))-.16*(1.+.35*cos(atan(f.y-.05,f.x)*7.));float k=max(1.-smoothstep(.022-w,.022+w,o),1.-smoothstep(-w,w,b));A=mix(cA,cB*.8,k);gR=k*-.12;
#endif
vec2 uv=p*uS.x;
#if PAT==16||defined(SWP)
uv=p.yx*uS.x;
#endif
uv+=off;vec2 dx=dFdx(p)*uS.x,dy=dFdy(p)*uS.x;
#if PAT==16||defined(SWP)
dx=dx.yx;dy=dy.yx;
#endif
vec3 tc=textureGrad(tC,uv,dx,dy).rgb;vec3 nn=textureGrad(tN,uv,dx,dy).xyz*2.-1.;
#if PAT==0&&!defined(MIX)
{vec2 u2=mat2(.82,.57,-.57,.82)*uv*.77+.37;float k=smoothstep(.44,.60,texture(uN3,vec3(p*.17,.11)).b);
#ifdef FREE
tc=mix(tc,texture2D(tC,u2).rgb,k);
#endif
}
#endif
#ifdef MIX
{float k=texture(uN3,vec3(p*uX.z,.21)).b*.65+texture(uN3,vec3(p*uX.z*3.1,.55)).a*.35;float l=dot(tc,vec3(.33))/dot(uM,vec3(.33));k=smoothstep(.62-uX.y*.5,.72-uX.y*.5,k+(1.-l)*.07);vec3 c2=texture2D(tC2,p*uX.x).rgb,n2=texture2D(tN2,p*uX.x).xyz*2.-1.;tc=mix(tc,c2,k);nn=normalize(mix(nn,n2,k));}
#endif
float lum=dot(tc,vec3(.3,.6,.1))/max(.001,dot(uM,vec3(.3,.6,.1)));if(uR.w<.01){float l2=pow(max(lum,.02),.6);tc*=l2/max(lum,.02);lum=l2;}vec3 dy_=A*mix(vec3(lum),tc/uM,.45);vec3 vc=mix(dy_,tc*A,uR.w)*uTi;
#if PAT==0
vc=mix(cA*tc/uM*uM,tc*cA,1.)*uTi;
if(uR.w<.99)vc=mix(cA*mix(vec3(lum),tc/uM,.5),tc,uR.w)*uTi;
#endif
if(ed<9.){vc*=.90+.20*cel;float gk=1.-smoothstep(gw*.5,gw*.5+max(px,.0012),ed);hh+=min(smoothstep(gw*.5,gw*.5+.007,ed),1.)*.0022+(cel-.5)*.0;vc=mix(vc,cG*(.75+.5*mic.b),gk*.92);gR+=gk*.5;gA*=mix(1.,.8,gk);nn.xy*=1.-gk;gR+=(cel-.5)*.10;nn.xy+=(vec2(h1(vec2(cel,1.)),h1(vec2(cel,2.)))-.5)*.022;}
vc*=1.-uDirt*(.35+smoothstep(.42,.72,mac.b))*.9+uDirt*.35;gR+=(mac.b-.5)*uR.y*1.4+(mic.a-.5)*uR.y;gN=normalize(vec3(nn.xy*uS.w,max(nn.z,.2)));gR-=(lum-1.)*.05;
#if PAT==8
{float st=floor(tT*1.4+cel*2.),h=fract(sin(st*12.9+cel*78.2)*437.5);vec3 hu=h<.26?vec3(1.,.08,.42):h<.5?vec3(.30,.06,1.):h<.72?vec3(.02,.46,1.):h<.86?vec3(.02,.9,.72):vec3(1.,.42,.06);float on=step(.34,fract(h*7.3)),k=smoothstep(gw,gw+.02,ed),gl=.35+.65*smoothstep(0.,ts*.5,ed);float fl=.75+.25*sin(tT*5.+cel*30.);gE=hu*(on*gl*fl*.75+.03)*k*uEm*uEx*(.8+.4*mic.b);vc=mix(vec3(.015),hu*.05+.02,k);gR+=(mic.a-.5)*.10;}
#endif
#ifdef WET
{float k=smoothstep(.47,.60,texture(uN3,vec3(p*.17,.83)).b+(mic.a-.5)*.05);vc*=1.-.24*k;gR-=k*.42;gN=normalize(mix(gN,vec3(0.,0.,1.),k*.92));}
#endif
#ifdef FLR
if(bOn>.5){float d=min(vW.z-bMin.z,min(vW.x-bMin.x,bMax.x-vW.x));gA*=mix(.55,1.,smoothstep(0.,.95,d));}
{float s=0.;for(int i=0;i<3;i++){vec4 w=uSun[i];if(w.z>0.){vec2 d=vW.xz-w.xy;d.x+=d.y*.42;vec2 g=abs(d)/w.zw;float pa=smoothstep(1.,.93,g.x)*smoothstep(1.,.90,g.y);vec2 b=abs(fract(d/w.zw*vec2(1.,1.)+vec2(0.))-0.);float bx=min(abs(d.x),1.),by=min(abs(d.y),1.);pa*=smoothstep(.02,.06,bx)*smoothstep(.02,.06,by);s+=pa;}}gE+=vc*uSunC*s;}
#else
gA*=mix(.6,1.,smoothstep(0.,.5,vW.y));
#endif
diffuseColor.rgb=max(vc,0.);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(uR.x+gR,.04,1.);')
      .replace('#include <normal_fragment_maps>', 'normal=uvN(normal,-vViewPosition,vU,gN);if(hh!=0.)normal=bumpN(normal,-vViewPosition,hh);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=gE;')
      .replace('#include <envmap_physical_pars_fragment>', THREE.ShaderChunk.envmap_physical_pars_fragment.replace('reflectVec = inverseTransformDirection( reflectVec, viewMatrix );', 'reflectVec = inverseTransformDirection( reflectVec, viewMatrix );\nif(bOn>.5){vec3 iv=1./reflectVec,a_=(bMax-vW)*iv,b_=(bMin-vW)*iv,t_=max(a_,b_);float d_=min(min(t_.x,t_.y),t_.z);reflectVec=normalize(vW+reflectVec*d_-bPos);}'))
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
#ifdef FLR
if(rOn>.5){vec2 su=gl_FragCoord.xy/uRes+normal.xz*vec2(.0)+(gN.xy)*.012;float lod=clamp(material.roughness*7.5,0.,5.);vec4 r=textureLod(tR,vec2(su.x,su.y),lod);radiance=mix(radiance,r.rgb/max(r.a,.05),clamp(r.a*1.15,0.,1.));}
#endif`)
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=gA;reflectedLight.directDiffuse*=mix(1.,gA,.4);reflectedLight.indirectSpecular*=gA;');
  };
  if (o.free) m.defines.FREE = 1; m.customProgramCacheKey = () => 'surf' + P + (o.mix ? 'x' : '') + (o.floor ? 'f' : '') + (o.wet ? 'w' : '') + (o.free ? 'r' : '') + (m.defines.SWP ? 's' : ''); return m;
}
// flat pieces with their own size in metres written in the uv
export function plane(w, d, x = 0, z = 0, seg = 1) { const g = new THREE.PlaneGeometry(w, d, seg, seg); g.rotateX(-Math.PI / 2); const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { p.setX(i, p.getX(i) + x); p.setZ(i, p.getZ(i) + z); u.setXY(i, p.getX(i), p.getZ(i)); } return g; }
export function wallGeo(w, h) { const g = new THREE.PlaneGeometry(w, h); const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { p.setY(i, p.getY(i) + h / 2); u.setXY(i, p.getX(i), p.getY(i)); } return g; }
export function boxGeo(w, h, d, off = 0) { const g = new THREE.BoxGeometry(w, h, d), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)); u.setXY(i, ax > .5 ? z + off : x + off, ay > .5 ? z : y); } return g; }
/* ---------- what is outside a window ---------- */
const skies = {};
export function skyCard(kind) {
  if (skies[kind]) return skies[kind]; const K = { day: 0, night: 1, dusk: 2, space: 3, sea: 4, snow: 5, spooky: 6, city: 7 }[kind] ?? 0;
  const m = new THREE.ShaderMaterial({ uniforms: { tT: T, uN3: { value: noise3() }, k: PU.uEx }, defines: { K }, vertexShader: 'varying vec2 u;varying vec3 w;void main(){u=uv;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: `varying vec2 u;varying vec3 w;uniform float tT,k;uniform highp sampler3D uN3;float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float stars(vec2 p,float d){vec2 c=floor(p),f=fract(p)-.5;float h=h1(c);vec2 o=(vec2(h1(c+1.),h1(c+2.))-.5)*.7;return h>d?smoothstep(.11*(h-d)/(1.-d)+.03,0.,length(f-o))*(.6+.4*sin(tT*2.+h*60.)):0.;}
void main(){vec2 p=vec2(w.x+w.z,w.y);float n=texture(uN3,vec3(p.x*.10+tT*.004,p.y*.22,.3)).b,n2=texture(uN3,vec3(p.x*.34+tT*.008,p.y*.6,.6)).a;vec3 c;
#if K==0
c=mix(vec3(.62,.80,.98),vec3(.20,.44,.86),u.y)*1.9;c=mix(c,vec3(2.6),smoothstep(.50,.72,n*.7+n2*.35));float hl=.20+.07*texture(uN3,vec3(p.x*.12,.2,.1)).b*3.+.015*n2;c=mix(c,vec3(.16,.34,.09)*(.6+.8*n2),smoothstep(hl+.01,hl-.01,u.y));
#elif K==1||K==6
c=mix(vec3(.06,.09,.20),vec3(.012,.018,.055),u.y)*1.5;c+=stars(p*9.,.90)*1.6;vec2 mo=vec2(${kind === 'spooky' ? '.5' : '.68'},.66);vec2 d=(u-mo)*vec2(1.6,1.);float r=length(d);c+=vec3(1.,.93,.74)*(smoothstep(.125,.115,r)*3.4*(.75+.5*texture(uN3,vec3(d*3.,.4)).b)+.16*exp(-r*6.));c=mix(c,vec3(.05,.06,.11),smoothstep(.52,.75,n)*.6);float hl=.16+.10*texture(uN3,vec3(p.x*.2,.2,.1)).b*2.;c=mix(c,vec3(.006,.008,.016),smoothstep(hl+.01,hl-.01,u.y));
#if K==6
c*=vec3(1.1,.85,1.25);
#endif
#elif K==2
c=mix(vec3(1.9,.80,.28),vec3(.34,.24,.62),smoothstep(.1,.95,u.y))*1.3;c=mix(c,vec3(2.1,.86,.62),smoothstep(.5,.74,n*.7+n2*.3)*.7);float r=length((u-vec2(.4,.30))*vec2(1.6,1.));c+=vec3(2.4,1.4,.6)*smoothstep(.10,.085,r)+vec3(.8,.4,.15)*exp(-r*5.);float hl=.18+.06*texture(uN3,vec3(p.x*.14,.2,.1)).b*3.;c=mix(c,vec3(.05,.03,.05),smoothstep(hl+.01,hl-.01,u.y));
#elif K==3
c=vec3(.004,.005,.014)+stars(p*7.,.86)*2.2+stars(p*17.,.88)*.9;c+=(vec3(.10,.05,.20)*smoothstep(.4,.8,n)+vec3(.02,.10,.16)*smoothstep(.45,.85,n2))*.9;
#elif K==4
c=mix(vec3(.02,.22,.32),vec3(.06,.52,.62),u.y)*(1.+.5*n2);c+=vec3(.4,.8,.8)*pow(max(0.,sin(p.x*3.+n*6.+tT*.5)),8.)*u.y*.35;
#elif K==5
c=mix(vec3(.86,.93,1.),vec3(.55,.70,.90),u.y)*1.5;for(int i=0;i<3;i++){float s=5.+float(i)*4.;vec2 q=p*s+vec2(sin(tT*.6+float(i))*.7,tT*(1.6+float(i)));vec2 cc=floor(q),f=fract(q)-.5;c+=smoothstep(.16,.02,length(f-(vec2(h1(cc),h1(cc+3.))-.5)*.6))*step(.55,h1(cc+7.))*1.1;}float hl=.22+.10*texture(uN3,vec3(p.x*.12,.2,.1)).b*2.;c=mix(c,vec3(1.3,1.4,1.55),smoothstep(hl+.01,hl-.01,u.y));
#else
c=mix(vec3(.16,.12,.26),vec3(.02,.03,.09),u.y);vec2 q=vec2(p.x*3.2,p.y*3.2);float bx=floor(q.x*.7),bh=.30+.55*h1(vec2(bx,3.));float b=step(u.y,bh);vec2 wn=fract(q*vec2(2.1,2.6));float lit=step(.55,h1(floor(q*vec2(2.1,2.6))));c=mix(c,vec3(.02,.022,.04)+lit*step(.3,wn.x)*step(.35,wn.y)*vec3(1.5,1.05,.5)*1.2,b);
#endif
gl_FragColor=vec4(c*k,1.);}` });
  return skies[kind] = m;
}
/* ---------- liquids that fill the world around a floor ---------- */
export function liquid(kind) {
  const K = { water: 0, sea: 1, lava: 2, choc: 3, swamp: 4, alien: 5, cloud: 6, deep: 7 }[kind] || 0, lav = K === 2;
  const m = new THREE.MeshStandardMaterial({ roughness: lav ? .7 : K === 6 ? 1 : K === 3 ? .13 : .07, metalness: 0, color: { 0: '#2f8a94', 1: '#1c4a5e', 2: '#1a0c08', 3: '#3a170a', 4: '#2c3512', 5: '#0f5a48', 6: '#ffffff', 7: '#0c3f5a' }[K] }); m.defines = { K };
  m.onBeforeCompile = s => { s.uniforms.tT = T; s.uniforms.uEx = PU.uEx; s.uniforms.uN3 = { value: noise3() };
    s.vertexShader = 'varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = 'uniform float tT,uEx;uniform highp sampler3D uN3;varying vec3 vW;float hq;float lh;vec3 bumpN(vec3 N,vec3 V,float h){vec3 sx=dFdx(V),sy=dFdy(V),r1=cross(sy,N),r2=cross(N,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*N-g+1e-12);}\n' + s.fragmentShader.replace('#include <color_fragment>', `vec2 p=vW.xz;float t=tT;
#if K==2
vec2 w=vec2(texture(uN3,vec3(p*.10,t*.012)).b,texture(uN3,vec3(p*.10+.5,t*.012)).b)-.5;float a=texture(uN3,vec3(p*.16+w*.5+vec2(t*.006,0.),t*.01)).b,b=texture(uN3,vec3(p*.5+w*1.2,.3+t*.02)).a;lh=smoothstep(.13,.0,abs(a-.5)-.03+b*.07);lh=max(lh,smoothstep(.62,.80,a)*.85);diffuseColor.rgb*=.7+b;hq=(1.-lh)*(.05+.05*b);
#elif K==6
float a=texture(uN3,vec3(p*.07+t*.003,.2)).b,b=texture(uN3,vec3(p*.19+t*.006,.6)).b;hq=smoothstep(.25,.75,a)*1.1+smoothstep(.2,.8,b)*.42;diffuseColor.rgb=mix(vec3(.60,.76,.98),vec3(1.),smoothstep(.32,.62,a*.6+b*.4));
#else
float s=${K === 1 ? '.7' : K === 3 ? '.35' : '1.'};float a=texture(uN3,vec3(p*.22*s+vec2(t*.013,t*.009),t*.03)).b,b=texture(uN3,vec3(p*.6*s-vec2(t*.02,0.),t*.05+.4)).a,c=texture(uN3,vec3(p*1.5*s+vec2(0.,t*.03),t*.07)).a;hq=(a*.10+b*.035+c*.010)*${K === 1 ? '3.' : K === 3 ? '.9' : K === 4 ? '.35' : '.9'};
#if K==1
{float d=texture(uN3,vec3(p*2.1+vec2(t*.05,0.),.2)).a,e=abs(texture(uN3,vec3(p*.34*s+vec2(t*.02,-t*.015),t*.02)).b-.5);float f=smoothstep(.055,.0,e)*smoothstep(.42,.66,a*.5+b*.5+d*.12);diffuseColor.rgb=mix(diffuseColor.rgb*(.7+.7*a),vec3(.80,.88,.90),clamp(f*(.4+d),0.,1.)*.8);}
#elif K==4
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.19,.02),smoothstep(.47,.56,a));
#elif K==0||K==7
diffuseColor.rgb*=.90+.2*a;
#elif K==3
diffuseColor.rgb*=.8+.5*a;
#endif
#endif`).replace('#include <normal_fragment_maps>', 'normal=bumpN(normal,-vViewPosition,hq);').replace('#include <emissivemap_fragment>', K === 2 ? 'totalEmissiveRadiance+=mix(vec3(.10,.008,0.),vec3(3.0,.60,.05),lh*lh)*(.55+lh*1.7)*uEx;' : K === 5 ? 'totalEmissiveRadiance+=vec3(.05,.7,.45)*smoothstep(.5,.75,a)*.5*uEx;' : K === 0 || K === 7 ? '{float e1=abs(texture(uN3,vec3(p*.62+vec2(t*.030,t*.012),t*.05)).b-.5),e2=abs(texture(uN3,vec3(p*.80-vec2(t*.022,-t*.02),t*.04+.4)).b-.5);float ca=exp(-e1*34.)+exp(-e2*34.)*.8;totalEmissiveRadiance+=vec3(.22,.62,.62)*ca*ca*.34*uEx;}' : '')
      .replace('#include <roughnessmap_fragment>', K === 2 ? 'float roughnessFactor=.75;' : K === 4 ? 'float roughnessFactor=mix(.06,.7,smoothstep(.47,.56,a));' : '#include <roughnessmap_fragment>'); };
  m.customProgramCacheKey = () => 'liq' + K; m.userData.liq = 1; return m;
}
