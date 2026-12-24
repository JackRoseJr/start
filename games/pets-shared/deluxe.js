/* Deluxe: a drop-in picture upgrade for the pet games that run on three.js r128.
   Soft contact shade, light bloom, a living sky, film colour and edge smoothing, on top of the game's own scene.
   Produced by Jack Orville Rose Jr.
   Deluxe.attach(renderer, { ao, aoR, bloom, knee, exposure, sat, warm, vig, sky, clouds, grain, logDepth, night:()=>0..1, sun:()=>Vector3, env }); Deluxe.on = false shows the plain picture. */
(function (g) {
  const T = g.THREE, D = g.Deluxe = { on: true, scale: 1 };
  const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const COM = `varying vec2 u;uniform sampler2D tC,tD,tA,tB,tB2;uniform vec2 px;uniform vec4 pr;uniform float nr,fr,lg;
  uniform float sr;float raw(vec2 p){return texture2D(tD,p).x;}
  float lin(float d){if(lg>.5)return exp2(d*log2(fr+1.))-1.;return nr*fr/(fr-d*(fr-nr));}
  vec3 vp(vec2 p,float z){return vec3((p*2.-1.)*pr.xy*z,-z);}`;
  const AO = COM + `uniform float R,S;float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
  void main(){float d=raw(u);if(d>.99999){gl_FragColor=vec4(1.,1.,0.,1.);return;}float z=lin(d);vec3 P=vp(u,z);
   vec2 e=px*1.;float zl=lin(raw(u-vec2(e.x,0.))),zr=lin(raw(u+vec2(e.x,0.))),zd=lin(raw(u-vec2(0.,e.y))),zu=lin(raw(u+vec2(0.,e.y)));
   vec3 dx=abs(zl-z)<abs(zr-z)?P-vp(u-vec2(e.x,0.),zl):vp(u+vec2(e.x,0.),zr)-P,dy=abs(zd-z)<abs(zu-z)?P-vp(u-vec2(0.,e.y),zd):vp(u+vec2(0.,e.y),zu)-P;
   vec3 N=normalize(cross(dx,dy));float a=h(gl_FragCoord.xy)*6.2832,o=0.;vec2 rs=vec2(R)/(pr.xy*z)*.5;rs=min(rs,vec2(.12,.2));
   for(int i=0;i<14;i++){float f=(float(i)+.5)/14.,t=a+float(i)*2.39996;vec2 q=u+vec2(cos(t),sin(t))*rs*sqrt(f)*f*1.4;float zz=lin(raw(q));vec3 v=vp(q,zz)-P;float l=length(v)+1e-5;o+=max(0.,dot(v/l,N)-.12)*(1.-smoothstep(R*.6,R*1.8,l));}
   gl_FragColor=vec4(clamp(1.-o/14.*S*2.3,0.,1.),clamp(z/fr,0.,1.),0.,1.);}`;
  const BL = COM + `uniform vec2 dir;void main(){vec2 c=texture2D(tA,u).xy;float s=c.x,w=1.;for(int i=1;i<4;i++)for(int k=-1;k<2;k+=2){vec2 q=texture2D(tA,u+dir*float(i*k)).xy;float g=exp(-abs(q.y-c.y)*fr*6./(c.y*fr*.12+.25))*(1.-float(i)*.2);s+=q.x*g;w+=g;}gl_FragColor=vec4(s/w,c.y,0.,1.);}`;
  const BR = COM + `uniform float knee;void main(){vec3 s=vec3(0.);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)s+=min(texture2D(tC,u+vec2(x,y)*px*1.6).rgb,vec3(12.));s/=9.;if(sr>.5)s=pow(s,vec3(2.2));float m=max(s.r,max(s.g,s.b));gl_FragColor=vec4(s*max(0.,m-knee)/max(m,1e-4),1.);}`;
  const GA = COM + `uniform vec2 dir;void main(){vec3 s=texture2D(tC,u).rgb*.227;s+=(texture2D(tC,u+dir*1.385).rgb+texture2D(tC,u-dir*1.385).rgb)*.316+(texture2D(tC,u+dir*3.231).rgb+texture2D(tC,u-dir*3.231).rgb)*.0703;gl_FragColor=vec4(s,1.);}`;
  const FN = COM + `uniform float ao,bloom,expo,sat,warm,vig,grain,sky,clouds,time,night;uniform mat4 cw;uniform vec3 hor,sund;uniform vec2 full;
  float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}
  vec3 skyc(vec2 q){vec3 v=normalize((cw*vec4(vp(q,1.),0.)).xyz);float y=max(v.y,0.);vec3 zen=mix(vec3(.13,.36,.78),vec3(.012,.02,.055),night),c=mix(hor,mix(hor,zen,.82),pow(y,.5));
   float s=max(dot(v,normalize(sund)),0.);c+=mix(vec3(1.,.72,.42)*(pow(s,10.)*.22+pow(s,700.)*6.),vec3(.75,.85,1.)*(pow(s,30.)*.08+smoothstep(.9993,.9997,s)*1.6),night);
   if(clouds>0.&&v.y>.015){vec2 p=v.xz/(v.y+.18)*1.15+time*.006;float n=fb(p),k=smoothstep(.62-clouds*.22,.86-clouds*.1,n),l=fb(p+normalize(sund.xz+1e-3)*.18);vec3 cc=mix(vec3(1.12,1.08,1.04),hor*.62,clamp(.42+(l-n)*-2.2+.25,0.,1.));cc=mix(cc,vec3(.05,.065,.11),night);c=mix(c,cc,k*smoothstep(.015,.2,v.y)*.94);}
   if(night>.3){vec2 st=vec2(atan(v.x,v.z)*70.,v.y*110.);float r=hh(floor(st));vec2 f=fract(st)-.5;c+=step(.972,r)*smoothstep(.22,.0,length(f))*(night-.3)*1.3*(.6+.4*sin(time*2.+r*90.));}
   return c;}
  vec3 at(vec2 q){vec3 c=min(texture2D(tC,q).rgb,vec3(20.));if(sr>.5)c=pow(c,vec3(2.2));float d=raw(q);if(sky>.5&&d>.99999)c=skyc(q);else c*=mix(1.,texture2D(tA,q).x,ao);return c;}
  vec3 tm(vec3 x){x*=expo;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  float lm(vec3 c){return dot(c,vec3(.299,.587,.114));}
  void main(){vec2 p=1./full;vec3 m=tm(at(u)),a=tm(at(u+p*vec2(-.5,-.5))),b=tm(at(u+p*vec2(.5,-.5))),c=tm(at(u+p*vec2(-.5,.5))),d=tm(at(u+p*vec2(.5,.5)));
   float la=lm(a),lb=lm(b),lc=lm(c),ld=lm(d),mn=min(lm(m),min(min(la,lb),min(lc,ld))),mx=max(lm(m),max(max(la,lb),max(lc,ld)));vec2 dr=vec2(-((la+lb)-(lc+ld)),(la+lc)-(lb+ld));float rd=max((la+lb+lc+ld)*.03,.008),rm=1./(min(abs(dr.x),abs(dr.y))+rd);dr=clamp(dr*rm,-6.,6.)*p;
   if(mx-mn>.04){vec3 r1=.5*(tm(at(u+dr*(-.1667)))+tm(at(u+dr*.1667))),r2=r1*.5+.25*(tm(at(u-dr*.5))+tm(at(u+dr*.5)));float l=lm(r2);m=(l<mn||l>mx)?r1:r2;}
   vec3 bl=(texture2D(tB,u).rgb*.6+texture2D(tB2,u).rgb*.8)*bloom*expo;m=1.-(1.-m)*(1.-clamp(bl/(1.+bl),0.,1.));
   m=pow(m,vec3(1./2.2));float l=lm(m);{float hi=max(m.r,max(m.g,m.b))-min(m.r,min(m.g,m.b));m=mix(vec3(l),m,sat*(1.-.24*smoothstep(.22,.85,hi)));}vec3 lo=pow(tm(texture2D(tB2,u).rgb+1e-4),vec3(1./2.2));m+=(l-clamp(lm(lo)+.32,0.,1.))*.07*(1.-abs(l*2.-1.));m*=mix(vec3(1.),vec3(1.045,1.,.93),warm);m=mix(m,m*m*(3.-2.*m),.27);
   vec2 q=u-.5;m*=1.-vig*smoothstep(.25,.95,length(q*vec2(1.1,1.))*1.25);m+=(hh(u*full+fract(time)*61.)-.5)*grain;gl_FragColor=vec4(m,1.);}`;
  D.attach = function (r, o) {
    if (!T || !r.capabilities.isWebGL2) return null;
    o = Object.assign({ ao: .9, aoR: .5, bloom: .5, knee: 1, exposure: 1, sat: 1.06, warm: .25, vig: .25, sky: 0, clouds: .5, grain: .012, logDepth: false }, o);
    const orig = r.render.bind(r), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(); quad.frustumCulled = false; qs.add(quad);
    const U = { tC: { value: null }, tD: { value: null }, tA: { value: null }, tB: { value: null }, tB2: { value: null }, px: { value: new T.Vector2 }, full: { value: new T.Vector2 }, pr: { value: new T.Vector4 }, nr: { value: 1 }, fr: { value: 1 }, lg: { value: o.logDepth ? 1 : 0 }, sr: { value: o.srgbIn ? 1 : 0 }, R: { value: o.aoR }, S: { value: 1 }, dir: { value: new T.Vector2 }, knee: { value: o.knee }, ao: { value: o.ao }, bloom: { value: o.bloom }, expo: { value: 1 }, sat: { value: o.sat }, warm: { value: o.warm }, vig: { value: o.vig }, grain: { value: o.grain }, sky: { value: o.sky ? 1 : 0 }, clouds: { value: o.clouds }, time: { value: 0 }, night: { value: 0 }, cw: { value: new T.Matrix4 }, hor: { value: new T.Color }, sund: { value: new T.Vector3(.5, .5, .4) } };
    const mk = f => new T.ShaderMaterial({ uniforms: U, vertexShader: VS, fragmentShader: f, depthTest: false, depthWrite: false, toneMapped: false }), M = { ao: mk(AO), bl: mk(BL), br: mk(BR), ga: mk(GA), fn: mk(FN) };
    const HF = { type: T.HalfFloatType, format: T.RGBAFormat, depthBuffer: false, stencilBuffer: false }; let R = null, W = 0, H = 0, failed = false;
    const size = new T.Vector2;
    function make() { r.getDrawingBufferSize(size); const w = Math.max(8, size.x | 0), h = Math.max(8, size.y | 0); if (R && w === W && h === H) return; W = w; H = h; if (R) Object.values(R).forEach(t => t.dispose());
      const h2 = (d) => new T.WebGLRenderTarget(Math.max(4, w / d | 0), Math.max(4, h / d | 0), HF); const main = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, format: T.RGBAFormat, stencilBuffer: false }); main.depthTexture = new T.DepthTexture(w, h); main.depthTexture.type = T.UnsignedIntType; R = { main, a: h2(2), b: h2(2), c1: h2(4), c2: h2(4), d1: h2(12), d2: h2(12) }; }
    const pass = (m, to) => { quad.material = m; r.setRenderTarget(to); orig(qs, cam); };
    const t0 = performance.now(); let busy = false;
    r.render = function (scene, camera) {
      if (!D.on || busy || failed || r.getRenderTarget() !== null || r.autoClear === false || camera.isOrthographicCamera || scene.userData.plain) return orig(scene, camera);
      busy = true; const tm = r.toneMapping, ex = r.toneMappingExposure, bg = scene.background, sh = r.shadowMap.autoUpdate, enc = r.outputEncoding;
      try {
        make(); const night = o.night ? o.night() : 0;
        r.toneMapping = T.NoToneMapping; r.outputEncoding = T.LinearEncoding; r.setRenderTarget(R.main); orig(scene, camera);
        r.shadowMap.autoUpdate = false; const ac = r.autoClear; r.autoClear = false;
        U.nr.value = camera.near; U.fr.value = camera.far; const e = camera.projectionMatrix.elements; U.pr.value.set(1 / e[0], 1 / e[5], 0, 0); U.time.value = (performance.now() - t0) / 1000; U.full.value.set(W, H); U.px.value.set(1 / W, 1 / H); U.tC.value = R.main.texture; U.tD.value = R.main.depthTexture;
        U.night.value = night; U.expo.value = ex * o.exposure * .78; U.cw.value.copy(camera.matrixWorld); if (o.sun) U.sund.value.copy(o.sun()); if (bg && bg.isColor) U.hor.value.copy(bg); else if (scene.fog) U.hor.value.copy(scene.fog.color); if (o.srgbIn) U.hor.value.convertSRGBToLinear(); if (o.hor) o.hor(U.hor.value); U.sky.value = (typeof o.sky === 'function' ? o.sky() : o.sky) ? 1 : 0; if (o.tick) o.tick(U, scene);
        if (U.ao.value > 0) { pass(M.ao, R.a); U.tA.value = R.a.texture; U.dir.value.set(2 / W, 0); pass(M.bl, R.b); U.tA.value = R.b.texture; U.dir.value.set(0, 2 / H); pass(M.bl, R.a); U.tA.value = R.a.texture; }
        pass(M.br, R.c1); const bl = (a, b, n, d) => { for (let i = 0; i < n; i++) { U.tC.value = a.texture; U.dir.value.set(d / W, 0); pass(M.ga, b); U.tC.value = b.texture; U.dir.value.set(0, d / H); pass(M.ga, a); } }; bl(R.c1, R.c2, 2, 4); U.tC.value = R.c1.texture; U.dir.value.set(0, 0); pass(M.ga, R.d1); bl(R.d1, R.d2, 2, 12);
        U.tB.value = R.c1.texture; U.tB2.value = R.d1.texture; U.tC.value = R.main.texture; r.setRenderTarget(null); pass(M.fn, null); r.autoClear = ac;
      } catch (err) { failed = true; console.warn('Deluxe off:', err); r.setRenderTarget(null); }
      r.toneMapping = tm; r.outputEncoding = enc; r.shadowMap.autoUpdate = sh; busy = false; if (failed) orig(scene, camera);
    };
    const od = r.dispose.bind(r); r.dispose = () => { if (R) Object.values(R).forEach(t => t.dispose()); R = null; od(); };
    return D.last = { o, U, stop() { r.render = orig; } };
  };
  /* soft light from every side: a little sky, wall and floor for shiny and matt surfaces to pick up */
  D.env = function (r, top, mid, low, k) { const s = new T.Scene(), m = new T.ShaderMaterial({ side: T.BackSide, uniforms: { a: { value: new T.Color(top) }, b: { value: new T.Color(mid) }, c: { value: new T.Color(low) }, k: { value: k || 1 } }, vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 v;uniform vec3 a,b,c;uniform float k;void main(){vec3 d=normalize(v);vec3 q=d.y>0.?mix(b,a,pow(d.y,.6)):mix(b,c,pow(-d.y,.5));q+=vec3(1.,.93,.8)*pow(max(dot(d,normalize(vec3(.5,.7,.4))),0.),24.)*3.;gl_FragColor=vec4(q*k,1.);}' }); s.add(new T.Mesh(new T.SphereGeometry(10, 24, 12), m)); s.userData.plain = true; const p = new T.PMREMGenerator(r), tm = r.toneMapping, on = D.on; r.toneMapping = T.NoToneMapping; D.on = false; const t = p.fromScene(s, .02).texture; D.on = on; r.toneMapping = tm; p.dispose(); return t; };
})(window);
