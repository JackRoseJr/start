// Film: the picture's last step, on the graphics card. Water that mirrors the scene, bloom, sun shafts, haze and a gentle film grade, at the screen's own resolution up to 4K.
// Produced by Jack Orville Rose Jr.
const Film = (() => {
  'use strict';
  const F = { ok: false, on: true };
  try { F.on = localStorage.getItem('glowfx') !== 'off'; } catch (e) { }
  let gl, cv, src, P = {}, S, MT, WT, B = [], bw = 0, bh = 0, sw = 0, sh = 0, mver = -1, wver = -1;
  const V = '#version 300 es\nconst vec2 P[3]=vec2[3](vec2(-1,-1),vec2(3,-1),vec2(-1,3));out vec2 u;void main(){u=P[gl_VertexID]*.5+.5;gl_Position=vec4(P[gl_VertexID],0,1);}';
  const H = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D a,b,c,d,e;uniform vec2 px;uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,k=.5;for(int i=0;i<4;i++){s+=k*n(p);p=p*2.1+3.;k*=.5;}return s;}
`;
  const FX = {
    bright: `uniform float k;void main(){vec3 s=vec3(0);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)s+=texture(a,u+vec2(x,y)*px*1.3).rgb;s/=9.;float m=max(s.r,max(s.g,s.b));o=vec4(s*smoothstep(k,k+.22,m),1.);}`,
    blur: `uniform vec2 dir;void main(){vec3 s=texture(a,u).rgb*.227;float w[4]=float[4](.1945,.1216,.054,.0162);for(int i=1;i<5;i++){vec2 q=dir*px*float(i)*1.35;s+=(texture(a,u+q).rgb+texture(a,u-q).rgb)*w[i-1];}o=vec4(s,1.);}`,
    ray: `uniform vec2 s;void main(){vec2 q=u,dl=(s-u)/28.;vec3 r=vec3(0);float w=1.;for(int i=0;i<28;i++){q+=dl;r+=texture(a,clamp(q,vec2(0),vec2(1))).rgb*w;w*=.95;}o=vec4(r/14.,1.);}`,
    // a scene, b bloom small, c bloom wide, d rays, e reveal mask, w tiles
    fin: `uniform sampler2D w;uniform vec2 cam,lvl;uniform float water,surf,tide,bloom,rays,vig,grain,sat,look,masked,haze;uniform vec3 deep,wtint,hz,lift;
const vec2 VS=vec2(1280.,720.);
vec3 sc(vec2 p){return texture(a,vec2(p.x/VS.x,1.-p.y/VS.y)).rgb;}
float wt(vec2 q){ivec2 k=ivec2(floor(q/48.));if(k.x<0||k.y<0||k.x>=int(lvl.x)||k.y>=int(lvl.y))return 0.;return texelFetch(w,k,0).r;}
float wave(float x,float s){return sin(x*.031+t*1.5+s)*2.1+sin(x*.083-t*2.2)*1.1+sin(x*.017+t*.6)*1.5;}
vec3 pool(vec2 p,vec2 W,float s,vec3 base,vec3 dc,float shine){
  float d=W.y-s,r1=n(vec2(W.x*.018+t*.30,d*.30-t*.9)),r2=n(vec2(W.x*.045-t*.4,d*.62+t*1.1));float rp=(r1-.5)*(2.6+d*.075)+(r2-.5)*(1.6+d*.045);
  vec2 q=vec2(p.x+rp*1.7,p.y-d*2.02-3.+rp*1.1);q.y=abs(q.y);vec3 rf=sc(clamp(q,vec2(1.),VS-1.));
  float f=mix(.72,.20,smoothstep(0.,120.,d));vec3 b=mix(sc(clamp(p+vec2(rp*.8,0.),vec2(1.),VS-1.)),dc,clamp(.45+d*.011,0.,.96));
  vec3 k=mix(b,rf*.94,f*shine);float g=smoothstep(.66,.92,n(vec2(W.x*.052+t*.9,d*.55-t*.8))*.62+n(vec2(W.x*.13-t*1.2,d*.9))*.5);k+=(rf*.5+vec3(.28))*g*.34*smoothstep(90.,4.,d);
  k=mix(k,vec3(.93,.96,.97),(1.-smoothstep(.7,2.6,d))*.62);return k;}
void main(){vec2 p=vec2(u.x,1.-u.y)*VS,W=p+cam;vec3 k=texture(a,u).rgb;float rv=masked>.5?texture(e,W/(lvl*48.)).a:1.;rv=smoothstep(.25,.75,rv);
 if(water>.5){float s=surf+wave(W.x,0.);
  if(W.y>s-1.&&wt(vec2(W.x,surf+30.))>.9&&W.y<surf+200.){vec3 q=pool(p,W,s,k,deep,1.);k=mix(k,q,rv*smoothstep(-1.,.6,W.y-s));}
  float z=wt(W);if(z>.3&&z<.8){float tp=wt(W-vec2(0,48.));float ed=(tp>.3&&tp<.8)?99.:mod(W.y,48.)-4.-wave(W.x,2.)*.8;if(ed>0.){vec2 r=vec2(sin(W.y*.09+t*2.)+sin(W.y*.21-t*2.7)*.5,cos(W.x*.08+t*1.7))*2.2;vec3 b=sc(clamp(p+r,vec2(1.),VS-1.));float c1=n(W*.045+vec2(t*.5,t*.35)),c2=n(W*.05-vec2(t*.42,-t*.3)+9.);float ca=pow(max(0.,1.-abs(c1-c2)*1.9),9.);b=b*wtint+vec3(.0,.035,.055);b+=vec3(.55,.85,.9)*ca*.17;b=mix(b,vec3(.92,.98,1.),(1.-smoothstep(.6,2.8,ed))*.75);k=mix(k,b,max(rv,.55));}}}
 if(tide>0.){float s=tide+wave(W.x,4.)*1.5;if(W.y>s-1.){vec3 q=pool(p,W,s,k,vec3(.018,.012,.045),.62);k=mix(k,q,smoothstep(-1.,.6,W.y-s));}}
 vec3 b1=texture(b,u).rgb,b2=texture(c,u).rgb;k+=(1.-k)*(b1*.55+b2*.75)*bloom;
 if(rays>0.)k+=(1.-k)*texture(d,u).rgb*rays*(.7+.6*fb(vec2(u.x*3.-t*.04,u.y*2.+t*.02)));
 if(haze>0.){float f=fb(vec2((u.x+cam.x*.0002)*2.4-t*.02,u.y*3.2)+fb(u*3.+t*.015));k=mix(k,hz,haze*smoothstep(.35,.85,f)*rv*smoothstep(.05,.45,u.y)*smoothstep(1.,.55,u.y));}
 float l=dot(k,vec3(.3,.59,.11));k=mix(vec3(l),k,mix(1.,sat,rv));k=mix(k,k*k*(3.-2.*k),.16*rv);k+=lift*(1.-l)*rv;vec2 v=u-.5;k*=1.-vig*smoothstep(.10,.62,dot(v,v)*1.3);k+=(h(u*911.+fract(t)*73.)-.5)*grain;o=vec4(k,1.);}` };
  const shader = (ty, s) => { const x = gl.createShader(ty); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
  const prog = f => { const p = gl.createProgram(); gl.attachShader(p, shader(gl.VERTEX_SHADER, V)); gl.attachShader(p, shader(gl.FRAGMENT_SHADER, H + f)); gl.linkProgram(p); const c = {}; p.u = k => k in c ? c[k] : c[k] = gl.getUniformLocation(p, k); return p; };
  const tex = (w, hh, near) => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); if (w) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, hh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); const f = near ? gl.NEAREST : gl.LINEAR; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return x; };
  const fbo = (w, hh) => { const x = tex(w, hh), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); return { x, f, w, h: hh }; };
  const pass = (p, to, inp, un) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : cv.width, to ? to.h : cv.height); gl.useProgram(p);
    let i = 0; for (const k in inp) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, inp[k]); gl.uniform1i(p.u(k), i++); }
    for (const k in un) { const v = un[k]; Array.isArray(v) ? v.length === 2 ? gl.uniform2f(p.u(k), v[0], v[1]) : gl.uniform3f(p.u(k), v[0], v[1], v[2]) : gl.uniform1f(p.u(k), v); }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const upload = (t, s) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); };
  F.init = (source, view) => {
    src = source; cv = view;
    try {
      gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!F.keep }); if (!gl) return false;
      for (const k in FX) P[k] = prog(FX[k]); S = tex(); MT = tex(1, 1); WT = tex(1, 1, true); F.ok = true;
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); F.ok = false; cv.style.display = 'none'; });
    } catch (e) { console.warn('Film off:', e); F.ok = false; }
    return F.ok;
  };
  // q: per-frame settings. q.level = {mask, maskVer, tiles:{data,w,h}, tilesVer} when inside a level
  F.draw = q => {
    if (!F.ok || !F.on || gl.isContextLost()) { cv.style.display = 'none'; return false; } cv.style.display = 'block';
    if (src.width !== sw || src.height !== sh) { sw = src.width; sh = src.height; }
    const w = 480, hh = 270; if (!B.length) B = [fbo(w, hh), fbo(w, hh), fbo(w >> 2, hh >> 2), fbo(w >> 2, hh >> 2), fbo(w >> 1, hh >> 1)];
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); upload(S, src); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    const L = q.level; if (L) { if (L.maskVer !== mver) { upload(MT, L.mask); mver = L.maskVer; } if (L.tilesVer !== wver) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, WT); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, L.tiles.w, L.tiles.h, 0, gl.RED, gl.UNSIGNED_BYTE, L.tiles.data); wver = L.tilesVer; } }
    const hi = q.fx !== 0; if (hi) {
      pass(P.bright, B[0], { a: S }, { px: [1 / w, 1 / hh], k: q.knee ?? .86 }); pass(P.blur, B[1], { a: B[0].x }, { px: [1 / w, 1 / hh], dir: [1, 0] }); pass(P.blur, B[0], { a: B[1].x }, { px: [1 / w, 1 / hh], dir: [0, 1] });
      pass(P.blur, B[2], { a: B[0].x }, { px: [1 / B[2].w, 1 / B[2].h], dir: [1, 0] }); pass(P.blur, B[3], { a: B[2].x }, { px: [1 / B[2].w, 1 / B[2].h], dir: [0, 1] });
      if (q.rays && q.sun) pass(P.ray, B[4], { a: B[0].x }, { s: [q.sun[0], 1 - q.sun[1]] });
    }
    pass(P.fin, null, { a: S, b: B[0].x, c: B[3].x, d: B[4].x, e: MT, w: WT }, {
      t: (q.t || 0) % 997, cam: q.cam || [0, 0], lvl: L ? [L.tiles.w, L.tiles.h] : [1, 1], water: L ? 1 : 0, surf: q.surf ?? 1e6, tide: q.tide || 0, masked: L ? 1 : 0, deep: q.deep || [.03, .1, .12], wtint: q.wtint || [.55, .86, .95],
      bloom: hi ? q.bloom ?? .3 : 0, rays: hi && q.sun ? q.rays || 0 : 0, haze: hi ? q.haze || 0 : 0, hz: q.hz || [1, 1, 1], lift: q.lift || [0, 0, 0], vig: q.vig ?? .26, grain: q.grain ?? .022, sat: q.sat ?? 1.05, look: 0 });
    return true;
  };
  F.size = (w, hh) => { if (cv && (cv.width !== w || cv.height !== hh)) { cv.width = w; cv.height = hh; } };
  return F;
})();
