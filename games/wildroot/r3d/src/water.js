// Water: refracted bed, absorption by depth, reflected sky and shore, moving wavelets, foam at the edge, rings from rain. Produced by Jack Orville Rose Jr.
import { THREE, U, NOISE, AIR } from './env.js';
export const WU = { uCol: { value: null }, uDep: { value: null }, uRes: { value: new THREE.Vector2() }, uNF: { value: new THREE.Vector2(.1, 1000) }, uDeep: { value: new THREE.Vector3(.01, .05, .06) }, uAbs: { value: new THREE.Vector3(.55, .16, .12) }, uSSR: { value: 1 }, uPV: { value: new THREE.Matrix4() }, uIV: { value: new THREE.Matrix4() }, uIce: { value: 0 }, uWave: { value: 1 }, uShC: { value: 1 }, uRip: { value: Array.from({ length: 12 }, () => new THREE.Vector4(0, 0, 0, -1)) }, uSwell: { value: 0 }, uIceT: { value: null } };
const g = new THREE.PlaneGeometry(2800, 2800, 1, 1); g.rotateX(-Math.PI / 2); g.translate(100, 0, 100);
export const water = new THREE.Mesh(g, new THREE.ShaderMaterial({
  depthTest: false, depthWrite: false, uniforms: Object.assign({}, U, WU), side: THREE.DoubleSide,
  vertexShader: 'varying vec3 vW;varying vec4 vC;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;vC=projectionMatrix*viewMatrix*vec4(vW,1.);gl_Position=vC;}',
  fragmentShader: `varying vec3 vW;varying vec4 vC;uniform sampler2D uCol,uDep;uniform vec2 uRes,uNF;uniform vec3 uDeep,uAbs;uniform float uSSR,uIce,uWave,uShC,uSwell;uniform mat4 uPV,uIV;uniform vec4 uRip[12];${NOISE}${AIR}
  float lz(float z){float n=z*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-n*(uNF.y-uNF.x));}
  vec3 wpos(vec2 uv){float z=texture(uDep,uv).r;vec4 p=uIV*vec4(vec3(uv,z)*2.-1.,1.);return p.xyz/p.w;}
  float wh(vec2 p){float t=uT;vec2 w=uWind.xy;float a=texture(uNz,p*.045+w*t*.012).r,b=texture(uNz,p*.12-vec2(w.y,-w.x)*t*.017+.3).r,c=texture(uNz,p*.33+w*t*.05+.7).b;return a*.55+b*.3+c*.16*(.5+uWind.z);}
  void main(){vec2 uv=vC.xy/vC.w*.5+.5;if(vC.w<0.)discard;float sz=texture(uDep,uv).r,me=vC.w,sl=lz(sz);if(sl<me-.0015*me)discard;
    vec3 V=normalize(uEye-vW);float dist=length(uEye-vW);
    vec2 p=vW.xz;float e=.05+dist*.004,h0=wh(p),hx=wh(p+vec2(e,0.)),hy=wh(p+vec2(0.,e));float amp=(.42+uWind.z*.9)*uWave*mix(1.,.45,smoothstep(20.,160.,dist));vec2 gr=vec2(hx-h0,hy-h0)/e*amp;
    for(int i=0;i<12;i++){vec4 r=uRip[i];if(r.w<0.)continue;float d=length(p-r.xy);float R=r.w*1.15,k=exp(-abs(d-R)*7.)*exp(-r.w*1.8)*r.z;gr+=normalize(p-r.xy+1e-4)*sin((d-R)*26.)*k*.55;}
    if(uWet>.02&&uIce<.5){vec2 q=p*2.2;for(int l=0;l<2;l++){vec2 i=floor(q);vec2 f=fract(q);float h=h12(i+float(l)*17.);float t=fract(uT*1.3+h*7.);vec2 c=vec2(h12(i+3.1),h12(i+9.7))*.6+.2;float d=length(f-c);gr+=normalize(f-c+1e-4)*sin((d-t*.45)*48.)*smoothstep(.10,.0,abs(d-t*.45))*(1.-t)*uWet*.5*smoothstep(38.,10.,dist);q=q*1.7+5.3;}}
    if(uIce>.5)gr*=.05;
    vec3 N=normalize(vec3(-gr.x,1.,-gr.y));if(uEye.y<0.)N=-N;
    vec3 bed=wpos(uv);float dep=max(0.,vW.y-bed.y),thick=max(0.,sl-me);
    vec2 ru=uv+N.xz*.045*clamp(thick*.6,0.,1.)/(1.+dist*.05);float rl=lz(texture(uDep,ru).r);if(rl<me)ru=uv;vec3 rb=wpos(ru);thick=length(rb-vW);dep=max(0.,vW.y-rb.y);
    vec3 under=texture(uCol,ru).rgb;float cs=cloudShade(vW);
    vec3 T=exp(-uAbs*(min(thick,30.)*.55+dep*.65));vec3 amb=skyRad(vec3(0.,1.,0.));vec3 scat=uDeep*(uSunC*max(uSunD.y,0.)*.42*cs+amb*1.7);
    vec3 body=under*T+scat*(1.-T);
    // light through the wave crests
    float sss=pow(max(dot(-V,uSunD),0.),4.)*h0*.35;body+=uDeep*uSunC*sss*2.5*cs;
    // reflection: march the picture, fall back to the sky
    vec3 Rf=reflect(-V,N);Rf.y=abs(Rf.y)+.002;Rf=normalize(Rf);vec3 rc=skyRad(Rf);
    if(uMode<.5&&uCld.x>.05){vec2 cp=vW.xz+Rf.xz/(Rf.y+.055)*520.;float c=smoothstep(1.-uCld.x*.62,1.22-uCld.x*.62,cloudN(cp)+.38);rc=mix(rc,(uSunC*.3+amb*.9),c*.75*smoothstep(.01,.12,Rf.y));}
    if(uSSR>.5){float t=.25+ign(gl_FragCoord.xy)*.5;float hit=0.;vec2 hu;vec3 pr=vW;for(int i=0;i<22;i++){vec3 q=vW+Rf*t;vec4 c=uPV*vec4(q,1.);if(c.w<=0.)break;vec2 s=c.xy/c.w*.5+.5;if(s.x<0.||s.x>1.||s.y>1.||s.y<0.)break;float d=lz(texture(uDep,s).r);if(d<c.w-.02&&c.w-d<.6+t*.35){vec3 a=pr,b=q;for(int j=0;j<4;j++){vec3 m=(a+b)*.5;vec4 cm=uPV*vec4(m,1.);vec2 sm=cm.xy/cm.w*.5+.5;if(lz(texture(uDep,sm).r)<cm.w)b=m;else a=m;s=sm;}hu=s;hit=1.;break;}pr=q;t*=1.33;}
      if(hit>.5){vec2 ed=smoothstep(vec2(0.),vec2(.09),hu)*smoothstep(vec2(1.),vec2(.93),hu);vec3 w=wpos(hu);if(w.y>.02)rc=mix(rc,texture(uCol,hu).rgb,ed.x*ed.y);}}
    float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);F=min(F,.92);if(uEye.y<0.)F*=.25;
    vec3 Hh=normalize(V+uSunD);float rough=.0016+.004*uWind.z;float nh=max(dot(N,Hh),0.);float sp=pow(nh,1.2/rough)*.55/rough*.02;rc+=uSunC*min(sp,40.)*cs*uShC;
    vec3 c=mix(body,rc,F);
    // foam where waves meet the shore
    float fo=0.;if(uIce<.5){float n=texture(uNz,p*.35+gr*.06).g*.55+texture(uNz,p*1.3-uT*.02).b*.45;float w=sin(dep*9.-uT*1.5+texture(uNz,p*.03).r*9.)*.5+.5;fo=smoothstep(.30,.0,dep)*smoothstep(.42,.62,n+w*.22*uWave)*smoothstep(.0,.03,dep);fo+=uSwell*smoothstep(.9,.0,dep)*smoothstep(.55,.72,n+w*.35)*.8;fo=clamp(fo,0.,1.)*mix(.35,.85,uWave);c=mix(c,vec3(.82)*(uSunC*max(uSunD.y,0.)*.3*cs+amb*1.1),fo);}
    if(uIce>.5){float cr=smoothstep(.035,.0,abs(texture(uNz,p*.021).r-.5))+smoothstep(.02,.0,abs(texture(uNz,p*.063+.3).r-.5))*.7;float fr=texture(uNz,p*.09).r*.6+texture(uNz,p*.6).b*.4;vec3 L=(uSunC*max(uSunD.y,0.)*.3*cs+amb*1.05);vec3 ic=mix(vec3(.13,.30,.38),vec3(.72,.82,.88),smoothstep(.40,.72,fr));ic=mix(ic,vec3(.86,.93,.97),clamp(cr,0.,1.)*.75);c=mix(ic*L,rc,F*.55*(1.-smoothstep(.45,.7,fr)*.7));}
    c=airFog(c,vW);float edge=uIce>.5?1.:smoothstep(.0,.05,dep+thick*.02);gl_FragColor=vec4(mix(texture(uCol,uv).rgb,c,edge),1.);}`
})); water.frustumCulled = false; water.name = 'water';
let ri = 0; export function ripple(x, z, a = 1) { WU.uRip.value[ri].set(x, z, a, 0); ri = (ri + 1) % 12; } export const stepRip = dt => { for (const r of WU.uRip.value) if (r.w >= 0) { r.w += dt; if (r.w > 3) r.w = -1; } };
