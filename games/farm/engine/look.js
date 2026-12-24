'use strict';
/* Light, colour, materials, water, grass, weather and the finished picture. */
const T3 = THREE;
const lin = c => new T3.Color(c).convertSRGBToLinear();
/* Film curve: soft shoulder, rich mid tones. Used by every material. */
T3.ShaderChunk.tonemapping_pars_fragment = T3.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',
  'vec3 CustomToneMapping(vec3 x){x*=toneMappingExposure;vec3 c=clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);float l=dot(c,vec3(.3,.59,.11));return clamp(mix(vec3(l),c,1.02),0.,1.);}');

/* ---------- one small noise picture feeds every surface ----------
   r: soft clouds, g: fine grain, b: distance to the nearest pebble, a: distance to a crack */
const NoiseTex = (() => {
  const N = 256, d = new Uint8Array(N * N * 4), vn = (x, y, p, s) => { const a = Math.floor(x), b = Math.floor(y), u = x - a, v = y - b, f = u * u * (3 - 2 * u), g = v * v * (3 - 2 * v), h = (i, j) => hash(((i % p) + p) % p, ((j % p) + p) % p, s); return lerp(lerp(h(a, b), h(a + 1, b), f), lerp(h(a, b + 1), h(a + 1, b + 1), f), g); };
  const C = 16, px = [], py = []; for (let i = 0; i < C * C; i++) { px.push(hash(i, 3, 5)); py.push(hash(i, 9, 7)); }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i / 16, y = j / 16, k = (j * N + i) * 4; let f1 = 9, f2 = 9; const a = Math.floor(x), b = Math.floor(y);
    for (let q = -1; q < 2; q++) for (let r = -1; r < 2; r++) { const c = ((b + q + C) % C) * C + (a + r + C) % C, e = Math.hypot(a + r + px[c] * .86 + .07 - x, b + q + py[c] * .86 + .07 - y); if (e < f1) { f2 = f1; f1 = e; } else if (e < f2) f2 = e; }
    d[k] = 255 * (vn(x, y, 16, 1) * .56 + vn(x * 2, y * 2, 32, 2) * .28 + vn(x * 4, y * 4, 64, 3) * .16); d[k + 1] = 255 * (vn(x * 4, y * 4, 64, 4) * .6 + vn(x * 8, y * 8, 128, 6) * .4); d[k + 2] = 255 * Math.min(1, f1); d[k + 3] = 255 * Math.min(1, f2 - f1);
  }
  const t = new T3.DataTexture(d, N, N, T3.RGBAFormat); t.wrapS = t.wrapT = T3.RepeatWrapping; t.magFilter = T3.LinearFilter; t.minFilter = T3.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
})();
const FXU = { uT: { value: 0 }, uN: { value: NoiseTex }, uPl: { value: new T3.Vector3(0, -99, 0) }, uCl: { value: 0 }, uFogC: { value: new T3.Color() }, uFogY: { value: new T3.Vector2(-1.4, 6) }, uRim: { value: new T3.Color(.5, .5, .5) }, uWx: { value: new T3.Vector4() }, uTill: { value: null }, uTG: { value: new T3.Vector4(0, 0, 0, 0) } }; { const t = new T3.DataTexture(new Uint8Array(4), 1, 1, T3.RGBAFormat); t.needsUpdate = true; FXU.uTill.value = FXU.uTill0 = t; }
const GLSL = {
  common: 'uniform float uT,uCl;uniform sampler2D uN;uniform vec3 uPl,uFogC,uRim;uniform vec2 uFogY;uniform vec4 uWx;uniform sampler2D uTill;uniform vec4 uTG;vec4 tillAt(vec2 p){vec2 q=(p-uTG.xy)*uTG.zw;if(uTG.z<=0.||q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec4(0.);return texture2D(uTill,q);}varying vec4 vFx;varying vec3 vW;vec4 NN(vec2 p){return texture2D(uN,p);}float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}',
  bump: 'vec3 bumpN(vec3 n,vec3 p,float h,float k){vec3 a=dFdx(p),b=dFdy(p),r=cross(b,n),q=cross(n,a);float d=dot(a,r);return normalize(abs(d)*n-k*sign(d)*(dFdx(h)*r+dFdy(h)*q));}',
  tone: 'vec3 meadow(vec3 c,vec2 p){float a=NN(p*.021).r,b=NN(p*.083+.3).r,f=NN(p*.31).g;c*=.62+.36*a+.24*b;c=mix(c,c*vec3(1.24,1.1,.62),ss(.46,.72,a)*.36);c=mix(c,c*vec3(.68,.9,.92),ss(.5,.3,b)*.5);return c*(.9+.2*f);}',
  ground: `uniform sampler2D uMap;uniform vec4 uG;uniform vec3 uTop,uPath,uSide,uKind;varying vec3 vK;varying vec3 vL;varying vec3 vNg;
float ledge(float x,float a){return ss(0.,a,x)*ss(0.,a,1.-x);}`,
  paint: `
  float bh=0.,bk=1.,rg=.92;vec2 P=vL.xz;vec4 gm=texture2D(uMap,(P-uG.xy)*uG.zw);vec3 nw=vK.x<.5?normalize(vNg):normalize(cross(dFdx(vL),dFdy(vL)));float U=abs(nw.x)>abs(nw.z)?vL.z:vL.x;
  if(vK.x<.5){vec3 c=meadow(diffuseColor.rgb,P);float n=NN(P*.16).r,f=NN(P*.55).g,m=gm.r+(n-.5)*.34+(f-.5)*.16;float pt=ss(.47,.52,m);
    vec4 pb=NN(P*.19+.11);float pk=ss(.5,.58,NN(P*.043+.5).r);float st=ss(.33,.22,pb.b)*pk,sr=ss(.42,.32,pb.b)*pk*(1.-st);
    vec3 pc=uPath*(.72+.34*n+.16*f);pc*=1.-.3*sr;pc=mix(pc,uPath*1.18+.02,st*.75);
    c=mix(c,c*.62,ss(.40,.47,m)*(1.-pt));c=mix(c,pc,pt);
    float sl=ss(.86,.62,nw.y);c=mix(c,uSide*(.6+.6*NN(vec2(U*.05,vL.y*.22)).r),sl);float wt=ss(.55,.95,gm.b)*vK.z;c=mix(c,mix(uPath,vec3(.95,.82,.58),.4)*(.8+.3*f),wt*(1.-sl*.5));
    c*=gm.g;bh=(f*.03+n*.05)*(1.-pt)+pt*(f*.014+st*.022);rg=mix(.95,.86,pt);
    vec4 tl=tillAt(P);float yd=ss(.25,.6,tl.b);if(yd>0.){vec3 yc=vec3(.42,.27,.14)*(.72+.34*n+.22*f);yc=mix(yc,yc*1.35,ss(.42,.32,NN(P*.23).b)*.5);c=mix(c,yc*gm.g,yd*.86);bh=mix(bh,f*.02,yd);}
    float td=tl.r+(f-.5)*.24;float tm=ss(.42,.62,td);if(td>.24){float fr=.5+.5*sin((P.x+P.y*.0)*18.85);float cl=NN(P*.9).g;vec3 e=mix(vec3(.30,.155,.075),vec3(.44,.25,.13),fr*.75+cl*.35-.2);e*=.78+.4*NN(P*.33).r;e=mix(e,e*vec3(.44,.42,.5),ss(.3,.7,tl.g));c=mix(c*(1.-.45*ss(.24,.45,td)),e*gm.g,tm);bh=mix(bh,fr*.075+cl*.03,tm);rg=mix(rg,mix(.95,.5,ss(.3,.7,tl.g)),tm);}
    diffuseColor.rgb=c;
  }else if(vK.x<1.5){float y=vL.y,w=NN(vec2(U*.045,y*.03)).r;float la=NN(vec2(U*.03,y*.2+w*.22)).r;vec4 pb=NN(vec2(U,y)*.105+.2);float st=ss(.40,.26,pb.b),sr=ss(.50,.38,pb.b)*(1.-st);float big=ss(.48,.56,NN(vec2(U*.07,y*.09)+.3).r);
    vec3 c=diffuseColor.rgb*(.62+.72*la);c*=.93+.14*step(.5,fract(y*1.9+w*2.2));c*=1.-.42*sr*big;c=mix(c,uSide*(1.25+.3*w)+.02,st*big*.75);
    float L=.13+.2*NN(vec2(U*.14,.37)).r+.13*abs(sin(U*7.3+2.*sin(U*1.7)))*NN(vec2(U*.4,.1)).g;L*=vK.z;
    float g=1.-ss(L-.03,L+.03,vK.y);c*=mix(.42,1.,ss(.0,.3,vK.y-L));vec3 gr=meadow(uTop,P)*mix(1.06,.66,vK.y/max(L,.01));c=mix(c,gr,g);
    bh=la*.07+st*big*.03;diffuseColor.rgb=c;
  }else if(vK.x<2.5){vec3 c=diffuseColor.rgb;float f=NN(P*.4).g,n=NN(P*.06).r;
    if(uKind.x<.5){vec2 q=fract(P);float e=min(min(q.x,1.-q.x),min(q.y,1.-q.y));float r=NN(floor(P)*.173+.05).g;c*=.82+.3*r+.14*(n-.5);float cr=ss(.05,.02,NN(P*.045+r).a)*step(.55,r);c*=1.-.35*cr;c*=mix(.5,1.,ss(.015,.045,e));bh=ss(.0,.07,e)*.05-cr*.02+f*.006;rg=.42+.25*f+.2*n;}
    else if(uKind.x<1.5){float s=P.y*3.2,i=floor(s),q=fract(s),x=P.x*.34+hashf(i)*7.,j=floor(x),xx=fract(x);float r=hashf(i*3.1+j*17.7);float gr=NN(vec2(P.x*.05+r,P.y*.9)).g;c*=.7+.42*r+.26*(gr-.5);float e=min(min(q,1.-q)/3.2,min(xx,1.-xx)/.34);c*=mix(.42,1.,ss(.0,.025,e));bh=ss(.0,.05,e)*.04+gr*.012;rg=.38+.3*gr;}
    else{c*=.86+.18*n+.14*f;vec2 q=fract(P*.5);float e=min(min(q.x,1.-q.x),min(q.y,1.-q.y));c*=mix(.82,1.,ss(.0,.02,e));bh=f*.01;rg=.8;}
    if(uKind.z>.5){float m=gm.r+(NN(P*.9).g-.5)*.006,w=max(fwidth(gm.r),.004);float rg2=ss(.5-w,.5+w,m);if(rg2>0.){vec2 q=abs(fract(P*1.15)-.5);float dm=ss(.30,.27,q.x+q.y)-ss(.17,.14,q.x+q.y);vec3 rc=uTop*(.8+.28*NN(P*vec2(.9,.9)).g);rc=mix(rc,rc*1.55+.015,dm*ss(.72,.76,m)*.7);float bd=ss(.56,.57,m)-ss(.64,.65,m);rc=mix(rc,vec3(.72,.40,.10),bd);c=mix(c*(1.-.4*ss(.40,.5,m)),rc,rg2);rg=mix(rg,.95,rg2);bh=mix(bh,NN(P*1.7).g*.006,rg2);}}
    c*=gm.g;diffuseColor.rgb=c;
  }else if(vK.x<3.5){vec3 c=diffuseColor.rgb;float y=vL.y,f=NN(vec2(U,y)*.4).g,n=NN(vec2(U,y)*.05).r;
    if(uKind.y<.5){float s=y*3.4+.02,i=floor(s),q=fract(s),x=U*1.55+mod(i,2.)*.5,j=floor(x),xx=fract(x);float r=hashf(i*7.3+j*3.7);float e=min(min(q,1.-q)/3.4,min(xx,1.-xx)/1.55);c*=.74+.4*r+.16*(f-.5);c*=mix(.5,1.,ss(.008,.03,e));bh=ss(.0,.05,e)*.055+f*.012;rg=.82;}
    else if(uKind.y<1.5){float x=U*2.4,i=floor(x),q=fract(x),r=hashf(i*3.3);float gr=NN(vec2(U*.9,y*.05+r)).g;c*=.74+.34*r+.24*(gr-.5);float e=min(q,1.-q)/2.4;c*=mix(.45,1.,ss(.0,.025,e));bh=ss(.0,.05,e)*.04+gr*.012;rg=.6;}
    else if(uKind.y<2.5){float d=ss(.05,.0,abs(fract(U*1.4+.5*step(.5,fract(y*.7)))-.5)+abs(fract(y*1.4)-.5)-.12);c*=.95+.1*n;c=mix(c,c*1.22,d*.6);rg=.85;bh=f*.006;}
    else{vec4 pb=NN(vec2(U,y)*.07);c*=.62+.7*n+.2*(f-.5);bh=n*.22+pb.a*.12;rg=.85;}
    c*=mix(.62,1.,ss(0.,.5,vK.y));diffuseColor.rgb=c;
  }else if(vK.x<4.5){diffuseColor.rgb*=.8+.35*NN(P*.09).r;}
  else{float a=vK.z>.5?P.x:P.y,b=vK.z>.5?P.y:P.x,s=a*3.,i=floor(s),q=fract(s),r=hashf(i*5.1),gr=NN(vec2(a*.9,b*.07+r)).g;diffuseColor.rgb*=(.7+.4*r+.3*(gr-.5))*mix(.3,1.,ss(.0,.08,min(q,1.-q)));bh=ss(.0,.12,min(q,1.-q))*.05+gr*.012;rg=.7;}
`
};
/* Teach a standard material our tricks: glow, metal, wind, drifting cloud shade, rim light, depth haze. */
function dress(m, key, o = {}, uni = {}) {
  m.customProgramCacheKey = () => key; m.extensions = { derivatives: true };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, FXU, uni);
    let v = s.vertexShader, f = s.fragmentShader; const V = (a, b) => { v = v.replace(a, b); }, F = (a, b) => { f = f.replace(a, b); };
    V('#include <common>', '#include <common>\nattribute vec4 fx;varying vec4 vFx;varying vec3 vW;uniform float uT;uniform vec3 uPl;' + (o.ground ? 'attribute vec3 gk;varying vec3 vK;varying vec3 vL;varying vec3 vNg;' : '') + (o.grass ? 'attribute vec4 gi;attribute vec3 gc;varying vec3 vR;varying vec3 vGc;uniform sampler2D uTill;uniform vec4 uTG;' : ''));
    if (o.grass) { V('#include <beginnormal_vertex>', 'vec3 objectNormal=normalize(vec3(position.x*.8,1.,position.z*.8));');
      V('#include <begin_vertex>', `float ga=gi.w,gs=.62+.75*fract(ga*7.13);mat2 gr=mat2(cos(ga),sin(ga),-sin(ga),cos(ga));vec3 transformed=position*gs;transformed.xz=gr*transformed.xz;float gh=position.y*position.y*7.;
      float gw=sin(uT*1.7+gi.x*.7+gi.z*.5)+.5*sin(uT*3.3+gi.x*2.1-gi.z);transformed.xz+=vec2(.8,-.5)*gw*.05*gh;vec2 gd=gi.xz-uPl.xz;float gl=length(gd)+.001,gk2=(1.-smoothstep(.15,.7,gl))*step(abs(uPl.y-gi.y),.5);transformed.xz+=gd/gl*gk2*.24*gh;transformed.y*=1.-.5*gk2;vec2 tq=(gi.xz-uTG.xy)*uTG.zw;if(uTG.z>0.&&tq.x>0.&&tq.y>0.&&tq.x<1.&&tq.y<1.){vec4 tt=texture2D(uTill,tq);transformed*=1.-smoothstep(.05,.4,max(tt.r,tt.b));}transformed+=gi.xyz;vR=vec3(gi.xz,position.y);vGc=gc;`); }
    else V('#include <begin_vertex>', `vec3 transformed=vec3(position);
      if(fx.x>0.){vec2 wo=vec2(0.);\n#ifdef USE_INSTANCING\nwo=instanceMatrix[3].xz;\n#endif\nfloat wv=sin(uT*1.3+wo.x*.6+wo.y*.4)+.4*sin(uT*3.7+position.x*3.+wo.x);transformed.x+=wv*fx.x;transformed.z-=wv*fx.x*.6;transformed.y+=sin(uT*4.1+position.x*5.+position.z*4.)*fx.x*.25;}`);
    V('#include <project_vertex>', '#include <project_vertex>\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvW=(modelMatrix*wq).xyz;vFx=fx;' + (o.ground ? 'vK=gk;vL=transformed;vNg=objectNormal;' : ''));
    F('#include <common>', '#include <common>\n' + GLSL.common + LITE.head + GLSL.bump + GLSL.tone + (o.ground ? 'float hashf(float n){return fract(sin(n)*4371.77);}' + GLSL.ground : '') + (o.grass ? 'varying vec3 vR;varying vec3 vGc;' : ''));
    if (o.ground) F('#include <color_fragment>', '#include <color_fragment>\n' + GLSL.paint);
    if (o.grass) F('#include <color_fragment>', 'diffuseColor.rgb=meadow(vGc,vR.xy)*mix(.6,1.32,clamp(vR.z*2.9,0.,1.));');
    F('#include <roughnessmap_fragment>', o.ground ? 'float roughnessFactor=rg;' : o.grass ? 'float roughnessFactor=.85;' : 'float roughnessFactor=vFx.w;');
    F('#include <metalnessmap_fragment>', o.ground || o.grass ? 'float metalnessFactor=0.;' : 'float metalnessFactor=vFx.y;');
    if (o.grass) F('#include <normal_fragment_maps>', 'normal=normalize(vNormal);');
    if (o.ground) F('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=bumpN(normal,-vViewPosition,bh,bk);');
    F('#include <emissivemap_fragment>', o.ground || o.grass ? '' : 'float gz=vFx.z;totalEmissiveRadiance+=diffuseColor.rgb*gz*1.5;');
    F('vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;', `
      ${LITE.shade}float cs=(1.-uCl*ss(.46,.66,NN(vW.xz*.011+vec2(uT*.006,uT*.0035)).r))*gb;vec3 outgoingLight=(reflectedLight.directDiffuse+reflectedLight.directSpecular)*cs+reflectedLight.indirectDiffuse+reflectedLight.indirectSpecular+totalEmissiveRadiance;${LITE.add}
      ${o.rim ? 'float rm=pow(1.-clamp(normal.z,0.,1.),2.2);outgoingLight+=uRim*rm*(.35+.65*clamp(normal.y,0.,1.))*(.35+diffuseColor.rgb);' : ''}
      ${key === 'cast' ? '' : `if(uWx.x+uWx.y>0.){float up=dot(normal,vec3(0.,.839,.545)),nz=NN(vW.xz*.23).g;${o.ground || o.grass ? '' : 'up*=1.-min(1.,vFx.z*3.);'}
      if(uWx.y>0.){float wt=uWx.y*ss(.2,.8,up),pd=wt*ss(.52,.62,NN(vW.xz*.047+.2).r)*ss(.86,.97,up),rp=NN(vW.xz*.6+vec2(uT*.05,-uT*.04)).g*NN(vW.xz*.7-vec2(uT*.04,uT*.05)).g;outgoingLight*=1.-.3*wt;outgoingLight+=(uRim*.5+vec3(.03,.04,.06))*(wt*.12+pd*(.18+2.2*rp*rp));}
      if(uWx.x>0.){float sn=uWx.x*ss(.42,.78,up+(nz-.5)*.7);float lt=clamp(dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.07),0.,1.5);outgoingLight=mix(outgoingLight,vec3(.80,.87,1.)*lt*.82,sn);}}`}
      outgoingLight*=1.+uWx.z;
      float fg=ss(uFogY.x,uFogY.x-uFogY.y,vW.y);outgoingLight=mix(outgoingLight,uFogC,fg);`);
    F('#include <premultiplied_alpha_fragment>', '#include <premultiplied_alpha_fragment>\n' + (o.ground || o.grass ? '' : 'gl_FragColor.a=1.-clamp(gz,0.,1.)*.75;'));
    s.vertexShader = v; s.fragmentShader = f;
  }; return m;
}
const std = o => new T3.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, ...o });
const MatL = dress(std({ envMapIntensity: .8 }), 'prop'), MatC = dress(std({ envMapIntensity: .95 }), 'folk', { rim: 1 });
const MatG = new T3.MeshBasicMaterial({ vertexColors: true }); MatG.color.setScalar(1.5); MatG.customProgramCacheKey = () => 'glow';
MatG.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <premultiplied_alpha_fragment>', 'gl_FragColor.a=.25;'); };
const MatW = new T3.MeshBasicMaterial({ color: 0xffffff }); MatW.color.setScalar(3); MatW.customProgramCacheKey = () => 'glow'; MatW.onBeforeCompile = MatG.onBeforeCompile;
const MatO = new T3.MeshBasicMaterial({ vertexColors: true, side: T3.BackSide }); MatO.color.setRGB(.10, .07, .09); MatO.customProgramCacheKey = () => 'line';
MatO.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position+normalize(normal)*.014;'); };
function groundMat(map, uG, th) { const kind = new T3.Vector3(th.fl || 0, th.wl || 0, th.rug ? 1 : 0); return dress(std({ envMapIntensity: .55 }), 'ground', { ground: 1 }, { uMap: { value: map }, uG: { value: uG }, uTop: { value: lin(th.rug || th.top) }, uPath: { value: lin(th.path) }, uSide: { value: lin(th.side) }, uKind: { value: kind } }); }
const MatGrass = dress(std({ envMapIntensity: .5, side: T3.DoubleSide }), 'grass', { grass: 1 });

/* ---------- a tuft of grass, planted thousands of times ---------- */
const Tuft = (() => { const p = [], ix = [], r = rng(5); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + r() * .8, d = .03 + r() * .1, x = Math.cos(a) * d, z = Math.sin(a) * d, h = .2 + r() * .2, w = .026 + r() * .014, lx = Math.cos(a) * (.05 + r() * .1), lz = Math.sin(a) * (.05 + r() * .1), b = r() * TAU, wx = Math.cos(b) * w, wz = Math.sin(b) * w, o = p.length / 3; p.push(x - wx, 0, z - wz, x + wx, 0, z + wz, x + lx * .35 - wx * .8, h * .55, z + lz * .35 - wz * .8, x + lx * .35 + wx * .8, h * .55, z + lz * .35 + wz * .8, x + lx, h, z + lz); ix.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4); } return { p: new Float32Array(p), ix }; })();
function grassMesh(gi, gc) { if (!gi.length) return null; const g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(Tuft.p, 3)); g.setAttribute('normal', new T3.BufferAttribute(Tuft.p, 3)); g.setAttribute('color', new T3.BufferAttribute(new Float32Array(Tuft.p.length).fill(1), 3)); g.setIndex(Tuft.ix); g.setAttribute('gi', new T3.InstancedBufferAttribute(new Float32Array(gi), 4)); g.setAttribute('gc', new T3.InstancedBufferAttribute(new Float32Array(gc), 3)); g.instanceCount = gi.length / 4; const m = new T3.Mesh(g, MatGrass); m.frustumCulled = false; m.receiveShadow = true; m.userData.own = 1; return m; }

/* ---------- water, lava, cloud, mist and starry void ---------- */
const Liq = () => new T3.ShaderMaterial({
  uniforms: { t: { value: 0 }, uT: FXU.uT, uN: FXU.uN, a: { value: new T3.Color() }, b: { value: new T3.Color() }, m: { value: 0 }, uMap: { value: NoiseTex }, uG: { value: new T3.Vector4(0, 0, 0, 0) }, sun: { value: new T3.Color(1, 1, 1) }, lit: { value: 1 }, dim: { value: 1 }, uLit: FXU.uLit, uLitG: FXU.uLitG, uFlk: FXU.uFlk, uDP: FXU.uDP, uDC: FXU.uDC },
  vertexShader: 'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader: `varying vec3 w;uniform float uT,m,lit,dim,uFlk;uniform vec3 a,b,sun;uniform vec4 uLitG;uniform sampler2D uLit;uniform vec4 uDP[4];uniform vec3 uDC[4];uniform vec4 uG;uniform sampler2D uN,uMap;vec4 NN(vec2 p){return texture2D(uN,p);}float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
  void main(){vec2 p=w.xz;vec2 q=(p-uG.xy)*uG.zw;float sh=uG.z>0.&&q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.?texture2D(uMap,q).b:0.;vec3 c;float gl=0.;float t=uT;
  if(m<.5){vec2 k=p+1.1*(vec2(NN(p*.022+t*.004).r,NN(p*.022-t*.004+.4).r)-.5);float e1=NN(k*.034+vec2(t*.005,0.)).a,e2=NN(k*.047-vec2(.0,t*.006)+.37).a;float web=ss(.16,.0,e1)*.6+ss(.13,.0,e2)*.4;float sw=NN(p*.012+t*.003).r;
    c=mix(a*.62,a*1.15,ss(.3,.7,sw));c=mix(c,mix(a,b,.55),ss(.05,.75,sh));c+=b*web*(.10+.22*sh)*lit;float sp=NN(p*.21+vec2(t*.02,-t*.015)).g*NN(p*.17-vec2(t*.018,t*.01)+.6).g;float gs=ss(.47,.56,sp);c+=sun*gs*.9*lit;gl=gs*.6;
    float f=sh+(NN(p*.13+t*.004).r-.5)*.2;float fo=ss(.90,.95,f)*ss(.3,.52,NN(p*.09-t*.006).r)+ss(.09,.0,abs(fract(f*2.6-t*.13)-.5))*ss(.3,.62,f)*.55*ss(.35,.6,NN(p*.11).r+.12);c=mix(c,mix(b,vec3(1.),.7)*(.25+.75*lit),clamp(fo,0.,1.)*.85);}
  else if(m<1.5){vec2 k=p+.9*(vec2(NN(p*.03+t*.006).r,NN(p*.03-t*.005+.4).r)-.5);vec4 n=NN(k*.03+t*.0022);float cr=n.a+(NN(p*.12).g-.5)*.16;float h=1.-ss(.03,.34,cr);float pu=.8+.2*sin(t*1.1+p.x*.4+p.y*.3);c=mix(a*.10,mix(a,b,h*h*.8)*1.5*pu,ss(.05,.9,h));c+=a*.16*NN(p*.05-t*.004).r;gl=h*.8;}
  else if(m<2.5){float n=NN(p*.011+t*.0026).r*.6+NN(p*.026-t*.0032).r*.4;float h=ss(.36,.66,n);c=mix(a*.8,b,h);c*=.86+.3*ss(.5,.9,NN(p*.011+t*.0026+vec2(.012,.012)).r*.6+NN(p*.026-t*.0032+.02).r*.4+.12);float s=ss(.075,.02,NN(p*.045+.2).b)*step(.62,NN(floor(p*.72)*.131).g)*(1.-h);c+=vec3(1.)*s*step(dot(a,vec3(.33)),.14)*(.5+.5*sin(t*2.+p.x*9.));gl=s*.5*step(dot(a,vec3(.33)),.14);}
  else if(m<3.5){float n=NN(p*.014+t*.003).r*.6+NN(p*.033-t*.004).r*.4;c=mix(a,b,ss(.35,.7,n)*.7);}
  else{float n=NN(p*.012+t*.002).r;c=mix(a,b,ss(.42,.75,n)*.55);float s=ss(.08,.015,NN(p*.05).b)*step(.5,NN(floor(p*.8)*.171).g);float tw=.55+.45*sin(t*1.7+p.x*7.+p.y*3.);c+=mix(vec3(1.,.86,.6),vec3(.6,.95,1.),step(.5,fract(p.x*.37)))*s*tw*1.3;gl=s*tw*.7;}
  c*=mix(dim,1.,clamp(gl,0.,1.));vec3 lm=vec3(0.);vec2 lq=(p-uLitG.xy)*uLitG.zw;if(uLitG.z>0.&&lq.x>0.&&lq.y>0.&&lq.x<1.&&lq.y<1.){vec3 q3=texture2D(uLit,lq).rgb;lm=q3*q3*3.2*uFlk;}for(int i=0;i<4;i++){vec3 dl=uDP[i].xyz-w;float da=max(0.,1.-dot(dl,dl)/(uDP[i].w*uDP[i].w));lm+=uDC[i]*da*da*.6;}float rp=NN(p*.16+vec2(t*.013,-t*.009)).g;c+=lm*(m<.5?b*.16+vec3(.55)*ss(.52,.68,rp):c*.9);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
  gl_FragColor.a=1.-gl;}`
});

/* ---------- soft surroundings, so shapes catch the sky ---------- */
const Env = { c: {}, n: [] };
Env.of = th => {
  if (!R3 || Bot) return null; const id = th.sky + (th.amb || []).join() + (th.sun || []).join() + th.top; if (Env.c[id]) return Env.c[id];
  Env.pm = Env.pm || new T3.PMREMGenerator(R3); const s = new T3.Scene(), sky = lin(th.sky), am = lin((th.amb || ['#ffffff'])[0]), gr = lin(th.top), g = new T3.SphereGeometry(20, 24, 16), P = g.attributes.position, c = new Float32Array(P.count * 3), w = new T3.Color();
  for (let i = 0; i < P.count; i++) { const y = P.getY(i) / 20; if (y > 0) w.copy(am).lerp(sky, clamp(y * .4, 0, 1)).multiplyScalar(.42 + y * .3); else w.copy(am).multiplyScalar(.3).lerp(w.clone().copy(gr).multiplyScalar(.4), clamp(-y * 3, 0, 1)); c.set([w.r, w.g, w.b], i * 3); }
  g.setAttribute('color', new T3.BufferAttribute(c, 3)); s.add(new T3.Mesh(g, new T3.MeshBasicMaterial({ vertexColors: true, side: T3.BackSide })));
  const box = (x, y, z, r, col, k) => { const m = new T3.Mesh(new T3.SphereGeometry(r, 12, 8), new T3.MeshBasicMaterial()); m.material.color.copy(col).multiplyScalar(k); m.position.set(x, y, z); s.add(m); }; const sun = lin((th.sun || ['#fff0d8'])[0]); const sk = (th.sun || [0, .4])[1]; box(-8, 11, 9, 3.2, sun, 3 + sk * 8); box(12, 6, 3, 2.6, am, 1.5); box(3, 5, -13, 2.6, sun, .6 + sk * 3);
  const t = Env.pm.fromScene(s, .035); g.dispose(); Env.c[id] = t.texture; Env.n.push([id, t]); if (Env.n.length > 9) { const [k, o] = Env.n.shift(); delete Env.c[k]; o.dispose(); } return t.texture;
};

/* ---------- things in the air: pollen, leaves, fireflies, embers, snow, paper ---------- */
const AIR = { mail: ['#fff3e8', 54, .17, 2, -.42, .45, .12], pollen: ['#fff2b8', 70, .055, 0, .12, .25, .55], leaf: ['#e8b04a', 34, .15, 1, -.45, .5, 0], petal: ['#ffc2d4', 40, .12, 1, -.38, .5, 0], firefly: ['#d8ff8a', 46, .075, 0, .05, .22, 1], ember: ['#ff8a3a', 80, .065, 0, .9, .3, 1], dust: ['#ffe9c4', 60, .045, 0, .05, .12, .25], bubble: ['#c8fff4', 34, .12, 3, .5, .16, .1], snow: ['#ffffff', 80, .07, 0, -.6, .3, .1], paper: ['#fff3e8', 26, .17, 2, -.3, .5, 0], spark: ['#ffffff', 60, .06, 0, .1, .1, 1], sand: ['#ffe0a8', 70, .05, 0, -.04, 1.6, 0] };
function airPoints() {
  const n = 90, g = new T3.BufferGeometry(), s = new Float32Array(n * 3), r = rng(11); for (let i = 0; i < n * 3; i++) s[i] = r(); g.setAttribute('position', new T3.BufferAttribute(s, 3));
  const m = new T3.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: FXU.uT, c0: { value: new T3.Vector3() }, col: { value: new T3.Color() }, k: { value: new T3.Vector4() }, px: { value: 100 }, glow: { value: 0 } },
    vertexShader: `uniform float uT,px;uniform vec3 c0;uniform vec4 k;varying float al,rt;void main(){vec3 B=vec3(22.,8.,22.);vec3 s=position;vec3 q=s*B;q.y+=uT*k.z*(.6+.8*s.x);q.x+=uT*k.w*(.5+s.y)+sin(uT*.7+s.z*40.)*.5;q.z+=-uT*k.w*.5*(.4+s.x)+cos(uT*.6+s.x*40.)*.5;q=mod(q-c0+B*.5,B)-B*.5+c0;q.y+=1.8;float e=(q.y-c0.y-1.8)/B.y;al=1.-smoothstep(.34,.5,abs(e));if(k.y<.5&&k.z<.2&&k.z>.0)al*=.45+.55*sin(uT*(1.+s.x*2.)+s.y*30.);rt=uT*(1.+s.y)+s.x*9.;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);gl_PointSize=k.x*(.6+.8*s.z)*px;}`,
    fragmentShader: `uniform vec3 col;uniform vec4 k;uniform float glow;varying float al,rt;void main(){vec2 p=gl_PointCoord*2.-1.;float a;if(k.y<.5)a=1.-smoothstep(.1,1.,length(p));else{float c=cos(rt),s=sin(rt);p=mat2(c,s,-s,c)*p;p.y/=.35+.6*abs(sin(rt*1.3));if(k.y<1.5)a=1.-smoothstep(.75,.85,length(vec2(p.x,p.y*2.1)));else if(k.y<2.5)a=step(abs(p.x),.75)*step(abs(p.y),.5);else a=smoothstep(.5,.8,length(gl_PointCoord*2.-1.))*(1.-smoothstep(.85,.95,length(gl_PointCoord*2.-1.)));}a*=al;if(a<.01)discard;gl_FragColor=vec4(col*(1.+glow),a);
    #include <tonemapping_fragment>
    #include <encodings_fragment>
    }` });
  if (1) { m.blending = T3.CustomBlending; m.blendSrc = T3.SrcAlphaFactor; m.blendDst = T3.OneMinusSrcAlphaFactor; m.blendSrcAlpha = T3.ZeroFactor; m.blendDstAlpha = T3.OneMinusSrcAlphaFactor; }
  const p = new T3.Points(g, m); p.frustumCulled = false; p.visible = false; p.renderOrder = 5; return p;
}

/* ---------- the finished picture: soft glow, tilted focus, gentle grade ---------- */
const Post = { on: false, lvl: 3 };
Post.init = () => {
  const V = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', mk = (f, u) => new T3.ShaderMaterial({ uniforms: u, vertexShader: V, fragmentShader: 'varying vec2 v;' + f, depthTest: false, depthWrite: false, toneMapped: false });
  Post.q = new T3.Mesh(new T3.PlaneGeometry(2, 2)); Post.q.frustumCulled = false; Post.s = new T3.Scene(); Post.s.add(Post.q); Post.c = new T3.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  Post.down = mk('uniform sampler2D t;uniform vec2 d;void main(){vec4 a=texture2D(t,v+d*vec2(-.25,-.25))+texture2D(t,v+d*vec2(.25,-.25))+texture2D(t,v+d*vec2(-.25,.25))+texture2D(t,v+d*vec2(.25,.25));gl_FragColor=a*.25;}', { t: { value: null }, d: { value: new T3.Vector2() } });
  Post.pre = mk('uniform sampler2D t;void main(){vec4 a=texture2D(t,v);float l=max(a.r,max(a.g,a.b));gl_FragColor=vec4(a.rgb*clamp((1.-a.a)*1.25+smoothstep(.93,1.,l)*.22,0.,1.),1.);}', { t: { value: null } });
  Post.blur = mk('uniform sampler2D t;uniform vec2 d;void main(){vec4 a=texture2D(t,v)*.227;a+=(texture2D(t,v+d*1.385)+texture2D(t,v-d*1.385))*.316;a+=(texture2D(t,v+d*3.231)+texture2D(t,v-d*3.231))*.0703;gl_FragColor=a;}', { t: { value: null }, d: { value: new T3.Vector2() } });
  Post.mix = mk(`uniform sampler2D t,b,g;uniform float dof,vig,sat,iris,ex;uniform vec3 sh,hi;uniform vec2 r;void main(){vec4 s=texture2D(t,v);vec3 c=s.rgb;float k=smoothstep(.30,.56,abs(v.y-.47))*dof;c=mix(c,texture2D(b,v).rgb,k);vec3 G=texture2D(g,v).rgb;c*=ex;c=1.-(1.-c)*(1.-G*1.05);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c+=sh*(1.-l)*(1.-l)*l*2.2+hi*l*l*.5;c=mix(c,c*c*(3.-2.*c),.22);vec2 q=(v-vec2(.5,.48))*vec2(1.,.95);c*=1.-vig*smoothstep(.05,.60,dot(q,q)*1.5);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}`, { t: { value: null }, b: { value: null }, g: { value: null }, dof: { value: .85 }, vig: { value: GRADE.vig }, sat: { value: GRADE.sat }, iris: { value: 0 }, ex: { value: 1 }, sh: { value: new T3.Color(0, .02, .06) }, hi: { value: new T3.Color(.045, .02, -.015) }, r: { value: new T3.Vector2() } });
  Post.on = true;
};
Post.size = (w, h) => {
  if (!Post.on) return; for (const k of ['A', 'B1', 'B2', 'G1', 'G2']) if (Post[k]) Post[k].dispose(); const o = { minFilter: T3.LinearFilter, magFilter: T3.LinearFilter, format: T3.RGBAFormat }, gl2 = R3.capabilities.isWebGL2, mk = (a, b, q) => { const t = new T3.WebGLRenderTarget(Math.max(2, a | 0), Math.max(2, b | 0), { ...o, depthBuffer: false, stencilBuffer: false, ...q }); return t; };
  Post.A = gl2 && T3.WebGLMultisampleRenderTarget ? new T3.WebGLMultisampleRenderTarget(w, h, { ...o, stencilBuffer: false }) : new T3.WebGLRenderTarget(w, h, { ...o, stencilBuffer: false }); if (Post.A.samples) Post.A.samples = Post.lvl > 1 ? 4 : 2; Post.A.texture.encoding = T3.sRGBEncoding;
  Post.B1 = mk(w / 3, h / 3); Post.B2 = mk(w / 3, h / 3); Post.G1 = mk(w / 8, h / 8); Post.G2 = mk(w / 8, h / 8);
};
Post.pass = (m, to) => { Post.q.material = m; R3.setRenderTarget(to); R3.render(Post.s, Post.c); };
Post.draw = (s, cam) => {
  if (!Post.on) { R3.setRenderTarget(null); R3.render(s, cam); return; } const P = Post, sm = R3.shadowMap.autoUpdate; R3.setRenderTarget(P.A); R3.clear(); R3.render(s, cam); R3.shadowMap.autoUpdate = false; const U = P.mix.uniforms, L = s.userData.grade || {};
  const bl = (a, b, k) => { P.blur.uniforms.t.value = a.texture; P.blur.uniforms.d.value.set(k / a.width, 0); P.pass(P.blur, b); P.blur.uniforms.t.value = b.texture; P.blur.uniforms.d.value.set(0, k / a.height); P.pass(P.blur, a); };
  P.down.uniforms.t.value = P.A.texture; P.down.uniforms.d.value.set(3 / P.A.width, 3 / P.A.height); P.pass(P.down, P.B1); P.pre.uniforms.t.value = P.B1.texture; P.pass(P.pre, P.G1); bl(P.G1, P.G2, 1); bl(P.G1, P.G2, 2); if (P.lvl > 0) bl(P.B1, P.B2, 1);
  U.t.value = P.A.texture; U.b.value = P.B1.texture; U.g.value = P.G1.texture; U.dof.value = P.lvl > 0 ? (L.dof == null ? .85 : L.dof) : 0; U.sh.value.set(L.sh || '#04050f').convertSRGBToLinear(); if (L.shv) U.sh.value.setRGB(...L.shv); else U.sh.value.setRGB(-.012, .02, .075); U.ex.value = GRADE.ex[Opt.bright == null ? 1 : Opt.bright]; P.pass(P.mix, null); R3.shadowMap.autoUpdate = sm;
};
