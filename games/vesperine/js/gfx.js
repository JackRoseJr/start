// Vesperine — renderer: HDR scene, soft shadows, light shafts, ambient occlusion, macro lens, bloom, grade.
import * as T from '../lib/three.js';
export const time={value:0};
export const Q={
  low:   {name:'Low',   ms:0,shadow:1024,ao:0,vol:10,dof:0,ani:2,plants:.45},
  medium:{name:'Medium',ms:2,shadow:2048,ao:1,vol:16,dof:0,ani:4,plants:.7},
  high:  {name:'High',  ms:4,shadow:3072,ao:1,vol:24,dof:1,ani:8,plants:1},
  ultra: {name:'Ultra', ms:4,shadow:4096,ao:1,vol:40,dof:1,ani:16,plants:1}};
export const RES={auto:0,p1080:1080,p1440:1440,p2160:2160};
export const G={q:'high',res:'auto',scale:1,bright:1,T};
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
let quad,qcam,qscene;
const pass=(fs,u,def={})=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,defines:def,depthTest:false,depthWrite:false,toneMapped:false});
const U=v=>({value:v});
export function init(canvas){
  const r=G.r=new T.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'high-performance',stencil:false});
  r.outputColorSpace=T.LinearSRGBColorSpace; r.toneMapping=T.NoToneMapping; r.shadowMap.enabled=true; r.shadowMap.type=T.PCFSoftShadowMap; r.info.autoReset=false; r.shadowMap.autoUpdate=true;
  G.scene=new T.Scene(); G.cam=new T.PerspectiveCamera(34,16/9,.3,260);
  const s=G.sun=new T.DirectionalLight(0xffffff,3); s.castShadow=true; s.shadow.bias=-.0006; s.shadow.normalBias=.035; s.shadow.radius=2.2; G.scene.add(s,s.target);
  const sc=s.shadow.camera; sc.left=sc.bottom=-20; sc.right=sc.top=20; sc.near=1; sc.far=130;
  const sp=G.spot=new T.SpotLight(0xffd9a0,0,40,.7,.6,1.6); sp.castShadow=true; sp.shadow.mapSize.set(1024,1024); sp.shadow.bias=-.0012; sp.shadow.normalBias=.03; sp.shadow.camera.near=.5; G.scene.add(sp,sp.target);
  G.pts=[]; for(let i=0;i<5;i++){const p=new T.PointLight(0xffaa66,0,18,1.7); G.pts.push(p); G.scene.add(p);}
  G.hemi=new T.HemisphereLight(0x9fb4c8,0x3a3022,.35); G.scene.add(G.hemi);
  quad=new T.Mesh(new T.PlaneGeometry(2,2)); quad.frustumCulled=false; qscene=new T.Scene(); qscene.add(quad); qcam=new T.OrthographicCamera(-1,1,1,-1,0,1);
  G.look={fog:new T.Color(.5,.6,.7),fogD:.012,volC:new T.Color(1,1,1),vol:1,exp:1,lift:new T.Vector3(0,0,0),gain:new T.Vector3(1,1,1),sat:1,vig:.5,focus:14,ap:1,frost:0,heat:0,fade:0,danger:0,flash:0,fogTop:20};
  const noise=G.noise=new T.TextureLoader().load('assets/tex/noise.jpg'); noise.wrapS=noise.wrapT=T.RepeatWrapping;
  G.frostTex=new T.TextureLoader().load('assets/tex/frost.jpg'); G.frostTex.wrapS=G.frostTex.wrapT=T.RepeatWrapping;
  mats(); setQuality(G.q); return G;
}
let M={},R={};
const DEPTH=`uniform sampler2D tD;uniform vec2 nf;uniform mat4 ip;float lin(float d){float z=d*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
vec3 vpos(vec2 u,float d){vec4 p=ip*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}`;
function mats(){
  const nf=G.nf=U(new T.Vector2(.3,260)),ip=G.ip=U(new T.Matrix4()),tD=G.tD=U(null),iv=G.iv=U(new T.Matrix4());
  M.ao=pass(`varying vec2 v;${DEPTH}uniform vec2 px;uniform float t;
    float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
    void main(){float d=texture2D(tD,v).x;if(d>.99999){gl_FragColor=vec4(1.);return;}vec3 p=vpos(v,d);vec3 a=vpos(v+vec2(px.x,0.),texture2D(tD,v+vec2(px.x,0.)).x)-p,a2=p-vpos(v-vec2(px.x,0.),texture2D(tD,v-vec2(px.x,0.)).x);
    vec3 b=vpos(v+vec2(0.,px.y),texture2D(tD,v+vec2(0.,px.y)).x)-p,b2=p-vpos(v-vec2(0.,px.y),texture2D(tD,v-vec2(0.,px.y)).x);if(abs(a2.z)<abs(a.z))a=a2;if(abs(b2.z)<abs(b.z))b=b2;vec3 n=normalize(cross(a,b));
    float r=1.15,sc=r/-p.z*ip[1][1];sc=1.15/(-p.z*ip[1][1])*.5;float o=0.,an=h(gl_FragCoord.xy)*6.283;
    for(int i=0;i<12;i++){float f=(float(i)+.5)/12.;float q=an+float(i)*2.39996;vec2 u=v+vec2(cos(q)*ip[1][1]/ip[0][0],sin(q))*sc*f*f*1.0+vec2(cos(q),sin(q))*px*1.5;vec3 s=vpos(u,texture2D(tD,u).x)-p;float l=length(s);o+=max(0.,dot(n,s)/(l+.02)-.12)*smoothstep(r*1.6,r*.2,l);}
    gl_FragColor=vec4(pow(clamp(1.-o/12.*2.3,0.,1.),1.35),-p.z,0.,1.);}`,{tD,nf,ip,px:U(new T.Vector2),t:time});
  M.aob=pass(`varying vec2 v;uniform sampler2D t0;uniform vec2 dir;void main(){vec2 c=texture2D(t0,v).xy;float s=c.x,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 q=texture2D(t0,v+dir*float(i)).xy;float k=exp(-abs(q.y-c.y)*3.)*exp(-float(i*i)*.12);s+=q.x*k;w+=k;}gl_FragColor=vec4(s/w,c.y,0.,1.);}`,{t0:U(null),dir:U(new T.Vector2)});
  M.vol=pass(`varying vec2 v;${DEPTH}
    #include <packing>
    uniform mat4 iv,sm,sm2;uniform sampler2D shT,shS,nz;uniform vec3 cp,sd,sc,spp,spd,spc,fogC;uniform float t,dens,cosA,cosB,spD,top;uniform vec4 pl[5];uniform vec3 pc[5];
    float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
    void main(){float d=texture2D(tD,v).x;vec3 p=vpos(v,d);float L=min(length(p),58.);vec3 rd=normalize((iv*vec4(normalize(p),0.)).xyz);float st=L/float(N),x=h(gl_FragCoord.xy+mod(t*60.,8.)*5.588)*st;float mu=dot(rd,-sd);float ph=.20+.95*pow(max(mu,0.),6.)+.25*mu*mu;
    vec3 c=vec3(0.);float tr=1.;for(int i=0;i<N;i++){vec3 q=cp+rd*x;vec2 nn=texture2D(nz,q.xy*.021+vec2(t*.006,t*.003)+q.z*.013).xy;float de=dens*(.35+1.3*nn.x*nn.y*2.)*(.45+.55*smoothstep(top,-2.,q.y));vec4 s=sm*vec4(q,1.);s.xyz/=s.w;float lit=1.;if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.)lit=step(s.z-.0012,unpackRGBAToDepth(texture2D(shT,s.xy)));
    vec3 e=sc*lit*ph;if(spc.x+spc.y+spc.z>0.){vec3 w=q-spp;float wl=length(w);float ca=dot(w/wl,spd);float sl=smoothstep(cosA,cosB,ca);if(sl>0.){vec4 s2=sm2*vec4(q,1.);s2.xyz/=s2.w;sl*=step(s2.z-.0006,unpackRGBAToDepth(texture2D(shS,s2.xy)));e+=spc*sl/(1.+wl*wl*.02)*smoothstep(spD,spD*.4,wl);}}
    for(int k=0;k<5;k++){vec3 w=q-pl[k].xyz;e+=pc[k]*smoothstep(pl[k].w,0.,length(w))/(1.+dot(w,w)*.9);}
    c+=e*de*st*tr;tr*=exp(-de*st*.35);x+=st;}gl_FragColor=vec4(c,tr);}`,{tD,nf,ip,iv,sm:U(new T.Matrix4),sm2:U(new T.Matrix4),shT:U(null),shS:U(null),nz:U(G.noise),cp:U(new T.Vector3),sd:U(new T.Vector3),sc:U(new T.Color),spp:U(new T.Vector3),spd:U(new T.Vector3),spc:U(new T.Color),fogC:U(new T.Color),t:time,dens:U(.02),cosA:U(.7),cosB:U(.8),spD:U(40),top:U(18),pl:U([0,1,2,3,4].map(()=>new T.Vector4)),pc:U([0,1,2,3,4].map(()=>new T.Color))},{N:24});
  M.volb=pass(`varying vec2 v;uniform sampler2D t0;uniform vec2 dir;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-3;i<=3;i++){float k=exp(-float(i*i)*.16);s+=texture2D(t0,v+dir*float(i))*k;w+=k;}gl_FragColor=s/w;}`,{t0:U(null),dir:U(new T.Vector2)});
  M.fog=pass(`varying vec2 v;${DEPTH}uniform sampler2D tC,tA,tV;uniform vec3 fog;uniform float fd,ao;void main(){vec3 c=texture2D(tC,v).rgb;float d=texture2D(tD,v).x;vec3 p=vpos(v,d);float l=length(p);if(ao>.5&&d<.99999)c*=mix(1.,texture2D(tA,v).x,.88);float f=1.-exp(-max(0.,l-12.)*fd*.7);if(d>.99999)f*=.25;c=mix(c,fog,f);vec4 q=texture2D(tV,v);c=c*q.a+q.rgb;c=min(c,vec3(40.));gl_FragColor=vec4(c,l);}`,{tD,nf,ip,tC:U(null),tA:U(null),tV:U(null),fog:U(new T.Color),fd:U(.01),ao:U(1)});
  M.dof=pass(`varying vec2 v;uniform sampler2D t0;uniform vec2 px;uniform float foc,ap,asp;float nh(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}float coc(float l){return clamp((l-foc)/(l+.01)*ap*(l<foc?1.5:1.),-1.,1.);}
    void main(){vec4 c=texture2D(t0,v);float cc=abs(coc(c.a));vec3 s=c.rgb;float w=1.;float ra=nh(gl_FragCoord.xy)*6.2832;for(int i=1;i<40;i++){float r=sqrt((float(i)-.5)/40.);float a=float(i)*2.39996+ra;vec2 o=vec2(cos(a),sin(a)*asp)*r*.0105;vec4 q=texture2D(t0,v+o);float k=abs(coc(q.a));if(q.a>c.a)k=min(k,cc*1.6);float m=smoothstep(r-.12,r+.02,k);s+=min(q.rgb,vec3(12.))*m;w+=m;}gl_FragColor=vec4(s/w,cc);}`,{t0:U(null),px:U(new T.Vector2),foc:U(14),ap:U(.5),asp:U(1.78)});
  M.down=pass(`varying vec2 v;uniform sampler2D t0;uniform vec2 px;uniform float k;void main(){vec3 a=texture2D(t0,v).rgb*4.;a+=texture2D(t0,v+px*vec2(1.,1.)).rgb+texture2D(t0,v+px*vec2(-1.,1.)).rgb+texture2D(t0,v+px*vec2(1.,-1.)).rgb+texture2D(t0,v+px*vec2(-1.,-1.)).rgb;a/=8.;if(k>.5)a/=1.+max(a.r,max(a.g,a.b))*.08;gl_FragColor=vec4(a,1.);}`,{t0:U(null),px:U(new T.Vector2),k:U(0)});
  M.up=pass(`varying vec2 v;uniform sampler2D t0,t1;uniform vec2 px;uniform float k;void main(){vec3 a=vec3(0.);for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){float w=(i==0?2.:1.)*(j==0?2.:1.);a+=texture2D(t1,v+vec2(float(i),float(j))*px).rgb*w;}gl_FragColor=vec4(mix(texture2D(t0,v).rgb,a/16.,k),1.);}`,{t0:U(null),t1:U(null),px:U(new T.Vector2),k:U(.6)});
  M.out=pass(`varying vec2 v;uniform sampler2D t0,tB,tD2,tF,nz;uniform vec2 px;uniform float exp_,bl,dof,sat,vig,t,frost,fade,danger,flash,br,heat;uniform vec3 lift,gain;
    vec3 tone(vec3 x){x*=mat3(.842479,.0423283,.0423756,.0784336,.878469,.0784336,.0792237,.0791661,.879142);x=clamp((log2(max(x,1e-10))+12.47393)/16.5,0.,1.);vec3 a=x*x,b=a*a;x=15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;
      float l=dot(x,vec3(.2126,.7152,.0722));x=pow(max(x,0.),vec3(1.46))*1.14;l=dot(x,vec3(.2126,.7152,.0722));x=l+(x-l)*1.30;x*=mat3(1.19687,-.0528968,-.0529716,-.0980208,1.1519,-.0980434,-.0990297,-.0989611,1.15107);return max(x,0.);}
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){vec2 u=v,q=v-.5;if(heat>0.)u+=vec2(sin(v.y*60.+t*3.),0.)*.0006*heat;vec3 c=texture2D(t0,u).rgb;vec3 e=texture2D(t0,u+vec2(px.x,0.)).rgb+texture2D(t0,u-vec2(px.x,0.)).rgb+texture2D(t0,u+vec2(0.,px.y)).rgb+texture2D(t0,u-vec2(0.,px.y)).rgb;vec3 lo=min(c,e*.25);c=max(c+(c-e*.25)*.32,lo*.6);
    if(dof>.5){vec2 hp=px*1.6;vec4 d=.25*(texture2D(tD2,u+hp)+texture2D(tD2,u-hp)+texture2D(tD2,u+vec2(hp.x,-hp.y))+texture2D(tD2,u+vec2(-hp.x,hp.y)));c=mix(c,d.rgb,smoothstep(.05,.24,d.a));}
    c=mix(c,texture2D(tB,u).rgb,bl);c*=exp_*br;float r2=dot(q*vec2(1.,.82),q*vec2(1.,.82));c*=mix(1.,smoothstep(.52,.05,r2),vig);
    if(frost>0.){float f=texture2D(tF,v*vec2(1.6,.9)).r;float m=smoothstep(.62-frost*.62,.95-frost*.4,length(q*vec2(1.12,1.25))*1.25+f*.35);c=mix(c,vec3(.55,.72,.86)*(.35+f*.9),m*(.30+.45*frost));}
    c=tone(c);c=pow(max(c*gain+lift*(1.-c),0.),vec3(1.));float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);
    if(danger>0.){float m=smoothstep(.12,.5,length(q))*danger;c=mix(c,vec3(l*.7+.02,l*.16,l*.2),m*.55);}c+=flash;
    c+=(h(v*917.+fract(t))-.5)*.022*(1.-l*.6);c*=1.-fade;gl_FragColor=vec4(c,1.);}`,{t0:U(null),tB:U(null),tD2:U(null),tF:U(G.frostTex),nz:U(G.noise),px:U(new T.Vector2),exp_:U(1),bl:U(.06),dof:U(1),sat:U(1),vig:U(.5),t:time,frost:U(0),fade:U(0),danger:U(0),flash:U(0),br:U(1),heat:U(0),lift:U(new T.Vector3),gain:U(new T.Vector3(1,1,1))});
}
const rt=(w,h,o={})=>new T.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),{type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,...o});
export function setQuality(q){G.q=q;const c=Q[q];G.sun.shadow.mapSize.set(c.shadow,c.shadow);if(G.sun.shadow.map){G.sun.shadow.map.dispose();G.sun.shadow.map=null;}M.vol.defines.N=c.vol;M.vol.needsUpdate=true;if(G.aniso)G.aniso(c.ani);size(true);}
let last='';
export function size(force){
  const el=G.r.domElement,cw=el.clientWidth||innerWidth,ch=el.clientHeight||innerHeight,dpr=Math.min(window.devicePixelRatio||1,3);
  let h=RES[G.res]||ch*Math.min(dpr,2); if(G.res!=='auto')h=Math.max(360,h); if(G.testH)h=G.testH; const w=Math.round(h*cw/ch); h=Math.round(h);
  const k=w+'x'+h+G.scale; if(!force&&k===last)return; last=k; G.r.setPixelRatio(1); G.r.setSize(w,h,false); G.w=w;G.h=h;
  const iw=Math.round(w*G.scale),ih=Math.round(h*G.scale); G.iw=iw;G.ih=ih; for(const a of Object.values(R))Array.isArray(a)?a.forEach(x=>x.dispose()):a.dispose();
  const c=Q[G.q]; R={}; R.s=rt(iw,ih,{depthBuffer:true,samples:c.ms}); R.s.depthTexture=new T.DepthTexture(iw,ih,T.UnsignedIntType); R.s.depthTexture.format=T.DepthFormat;
  R.f=rt(iw,ih); R.a=rt(iw/2,ih/2);R.a2=rt(iw/2,ih/2);R.v=rt(iw/3,ih/3);R.v2=rt(iw/3,ih/3);R.d=rt(iw/2,ih/2);R.b=[];let bw=iw/2,bh=ih/2;for(let i=0;i<6;i++){R.b.push(rt(bw,bh));bw/=2;bh/=2;}R.u=R.b.slice(0,5).map(b=>rt(b.width,b.height));
  G.cam.aspect=cw/ch; G.cam.updateProjectionMatrix();
}
function run(m,to){quad.material=m;G.r.setRenderTarget(to);G.r.render(qscene,qcam);}
const v3=new T.Vector3;
export function render(){
  const r=G.r,L=G.look,c=Q[G.q],cam=G.cam; size(); r.info.reset();
  r.setRenderTarget(R.s); r.setClearColor(0x000000,1); r.clear(); r.render(G.scene,cam);
  G.tD.value=R.s.depthTexture; G.nf.value.set(cam.near,cam.far); G.ip.value.copy(cam.projectionMatrixInverse); G.iv.value.copy(cam.matrixWorld);
  if(c.ao){M.ao.uniforms.px.value.set(1/R.a.width,1/R.a.height);run(M.ao,R.a);M.aob.uniforms.t0.value=R.a.texture;M.aob.uniforms.dir.value.set(1/R.a.width,0);run(M.aob,R.a2);M.aob.uniforms.t0.value=R.a2.texture;M.aob.uniforms.dir.value.set(0,1/R.a.height);run(M.aob,R.a);}
  const u=M.vol.uniforms; u.sm.value.copy(G.sun.shadow.matrix); u.shT.value=G.sun.shadow.map?.texture; u.cp.value.copy(cam.position); u.sd.value.copy(G.sun.target.position).sub(G.sun.position).normalize(); u.sd.value.negate().negate(); u.sc.value.copy(G.sun.color).multiply(L.volC).multiplyScalar(G.sun.intensity*L.vol*.105); u.dens.value=L.volD||.02; u.top.value=L.fogTop;
  const s=G.spot; if(s.intensity>0&&s.shadow.map){u.sm2.value.copy(s.shadow.matrix);u.shS.value=s.shadow.map.texture;u.spp.value.copy(s.position);u.spd.value.copy(s.target.position).sub(s.position).normalize();u.spc.value.copy(s.color).multiplyScalar(s.intensity*.02*(L.spotVol??1));u.cosA.value=Math.cos(s.angle);u.cosB.value=Math.cos(s.angle*(1-s.penumbra));u.spD.value=s.distance||40;}else{u.spc.value.setRGB(0,0,0);u.shS.value=u.shT.value;}
  G.pts.forEach((p,i)=>{u.pl.value[i].set(p.position.x,p.position.y,p.position.z,Math.min(9,p.distance*.6));u.pc.value[i].copy(p.color).multiplyScalar(p.intensity*.0065);});
  run(M.vol,R.v); M.volb.uniforms.t0.value=R.v.texture;M.volb.uniforms.dir.value.set(1/R.v.width,0);run(M.volb,R.v2);M.volb.uniforms.t0.value=R.v2.texture;M.volb.uniforms.dir.value.set(0,1/R.v.height);run(M.volb,R.v);
  const f=M.fog.uniforms;f.tC.value=R.s.texture;f.tA.value=R.a.texture;f.tV.value=R.v.texture;f.fog.value.copy(L.fog);f.fd.value=L.fogD;f.ao.value=c.ao;run(M.fog,R.f);
  if(c.dof){const d=M.dof.uniforms;d.t0.value=R.f.texture;d.foc.value=L.focus;d.ap.value=L.ap;d.asp.value=cam.aspect;run(M.dof,R.d);}
  let src=R.f; R.b.forEach((b,i)=>{const d=M.down.uniforms;d.t0.value=src.texture;d.px.value.set(1/src.width,1/src.height);d.k.value=i?0:1;run(M.down,b);src=b;});
  let up=R.b[5]; for(let i=4;i>=0;i--){const d=M.up.uniforms;d.t0.value=R.b[i].texture;d.t1.value=up.texture;d.px.value.set(1/up.width,1/up.height);d.k.value=.62;run(M.up,R.u[i]);up=R.u[i];}
  const o=M.out.uniforms;o.t0.value=R.f.texture;o.tB.value=up.texture;o.tD2.value=R.d.texture;o.px.value.set(1/G.iw,1/G.ih);o.exp_.value=L.exp;o.br.value=G.bright;o.bl.value=L.bloom??.048;o.dof.value=c.dof;o.sat.value=L.sat;o.vig.value=L.vig;o.frost.value=L.frost;o.fade.value=L.fade;o.danger.value=L.danger;o.flash.value=L.flash;o.heat.value=L.heat;o.lift.value.copy(L.lift);o.gain.value.copy(L.gain);
  run(M.out,null);
}
// image-based light: a tiny glasshouse sky baked per chapter
export function makeEnv(top,mid,low,sun,sunDir,k=1){
  const s=new T.Scene(),g=new T.SphereGeometry(20,32,24),m=new T.ShaderMaterial({side:T.BackSide,uniforms:{a:U(new T.Color(top)),b:U(new T.Color(mid)),c:U(new T.Color(low)),s:U(new T.Color(sun)),d:U(new T.Vector3(...sunDir).normalize()),k:U(k)},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 p;uniform vec3 a,b,c,s,d;uniform float k;void main(){vec3 q=normalize(p);vec3 x=q.y>0.?mix(b,a,pow(q.y,.6)):mix(b,c,pow(-q.y,.45));float bars=smoothstep(.02,.06,abs(fract(atan(q.x,q.z)*4.)-.5))*smoothstep(.02,.05,abs(fract(q.y*5.)-.5));if(q.y>0.)x*=.35+.75*bars;x+=s*pow(max(dot(q,d),0.),40.)*6.;gl_FragColor=vec4(x*k,1.);}'});
  s.add(new T.Mesh(g,m)); const p=new T.PMREMGenerator(G.r),t=p.fromScene(s,.03).texture; p.dispose(); g.dispose(); m.dispose(); return t;
}
