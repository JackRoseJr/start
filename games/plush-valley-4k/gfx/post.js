/* Plush Valley 4K: the camera and darkroom. HDR render, contact shading, bloom, focus and film grading. Produced by Jack Orville Rose Jr. */
import { THREE, U, Q, clamp } from './kit.js';
const VS = 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const pass = (fs, un) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: un, depthTest: false, depthWrite: false, toneMapped: false });
const v = x => ({ value: x });
export class Post {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance', stencil: false });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.outputColorSpace = THREE.SRGBColorSpace; r.info.autoReset = true; r.setPixelRatio(1); r.debug.checkShaderErrors = /[?&]debug/.test(location.search);
    Q.aniso = Math.min(Q.tier === 'low' ? 2 : 8, r.capabilities.getMaxAnisotropy()); Q.maxTex = r.capabilities.maxTextureSize;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.q = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)), null); this.q.frustumCulled = false; this.w = this.h = 0; this.levels = 6;
    this.g = { sat: v(1), exp: v(1), tint: v(new THREE.Vector3(1, 1, 1)), vig: v(.25), flash: v(0), grain: v(.035), focus: v(20), range: v(6), dof: v(1), ao: v(1), bloom: v(.055), contrast: v(1.06), T: U.uT, warm: v(0) };
    this.mAO = pass(`varying vec2 u;uniform sampler2D d;uniform mat4 ip,p;uniform vec2 px;uniform float R;
vec3 vp(vec2 c){float z=texture2D(d,c).x;vec4 q=ip*vec4(c*2.-1.,z*2.-1.,1.);return q.xyz/q.w;}
void main(){float z0=texture2D(d,u).x;if(z0>=.99999){gl_FragColor=vec4(1.,0.,0.,1.);return;}vec3 c=vp(u);vec3 l=c-vp(u-vec2(px.x,0.)),r=vp(u+vec2(px.x,0.))-c,b=c-vp(u-vec2(0.,px.y)),t=vp(u+vec2(0.,px.y))-c;
vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));float s=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;float k=R*p[1][1]*.5/-c.z;float o=0.;
for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,a=s+float(i)*2.4;vec2 q=u+vec2(cos(a)*px.x/px.y,sin(a))*k*f;vec3 w=vp(q)-c;float vv=dot(w,w);float e=max(0.,dot(w,n)-.012-.0008*-c.z);o+=e/(vv+.012)*step(vv,R*R*1.6);}
gl_FragColor=vec4(clamp(1.-o*.115,0.,1.),-c.z,0.,1.);}`, { d: v(null), ip: v(new THREE.Matrix4()), p: v(new THREE.Matrix4()), px: v(new THREE.Vector2()), R: v(.62) });
    this.mBl = pass(`varying vec2 u;uniform sampler2D t;uniform vec2 px;void main(){vec2 c=texture2D(t,u).xy;float s=c.x,w=1.;for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){if(x==0&&y==0)continue;vec2 q=texture2D(t,u+vec2(float(x),float(y))*px).xy;float k=exp(-abs(q.y-c.y)*3.);s+=q.x*k;w+=k;}gl_FragColor=vec4(s/w,c.y,0.,1.);}`, { t: v(null), px: v(new THREE.Vector2()) });
    this.mDn = pass(`varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 s=vec3(0.);float W=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 o=vec2(float(x),float(y));float w=(2.-abs(o.x))*(2.-abs(o.y));vec3 c=texture2D(t,u+o*px).rgb;if(first>.5){c=min(c,vec3(24.));w/=1.+max(c.r,max(c.g,c.b))*.5;}s+=c*w;W+=w;}gl_FragColor=vec4(s/W,1.);}`, { t: v(null), px: v(new THREE.Vector2()), first: v(0) });
    this.mUp = pass(`varying vec2 u;uniform sampler2D t,b;uniform vec2 px;void main(){vec3 s=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 o=vec2(float(x),float(y));s+=texture2D(t,u+o*px).rgb*(2.-abs(o.x))*(2.-abs(o.y));}gl_FragColor=vec4(mix(texture2D(b,u).rgb,s/16.,.62),1.);}`, { t: v(null), b: v(null), px: v(new THREE.Vector2()) });
    this.mF = pass(`varying vec2 u;uniform sampler2D c,a,d1,d2,bl,dp;uniform vec2 px,nf;uniform vec3 tint;uniform float sat,exp0,vig,flash,grain,focus,range,dof,ao,bloom,contrast,T,warm;
float lz(float z){return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}
vec3 agx(vec3 v){v=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*v;v=clamp((log2(max(v,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);vec3 x2=v*v,x4=x2*x2;v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.26));l=dot(v,vec3(.2126,.7152,.0722));v=l+1.34*(v-l);v=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*v;return v;}
void main(){vec3 k=texture2D(c,u).rgb;float z=lz(texture2D(dp,u).x);float co=clamp((abs(z-focus)-range)/(range*2.2),0.,1.)*dof;if(co>.01){vec3 q1=texture2D(d1,u).rgb,q2=vec3(0.);for(int i=0;i<6;i++){float g=float(i)*1.0472;q2+=texture2D(d1,u+vec2(cos(g),sin(g))*px*(2.+4.5*co)).rgb;}q2=(q2/6.+texture2D(d2,u).rgb)*.5;vec3 q=mix(q1,q2,smoothstep(.35,1.,co));k=mix(k,q,smoothstep(0.,.45,co));}
k*=mix(1.,texture2D(a,u).x,ao);k=mix(k,texture2D(bl,u).rgb,bloom);k*=exp0*tint;k=agx(k);k=clamp(k,0.,1.);
float l=dot(k,vec3(.2126,.7152,.0722));k=mix(vec3(l),k,sat);k=(k-.42)*contrast+.42;vec2 q=(u-.5)*vec2(1.,.86);k*=1.-vig*smoothstep(.18,.62,dot(q,q)*1.9);k=mix(k,vec3(1.,.72,.42)*(l+.08),warm);
float n=fract(sin(dot(gl_FragCoord.xy+fract(T)*61.,vec2(12.9898,78.233)))*43758.5453)-.5;k+=n*grain*(1.-l*.6);k=mix(k,vec3(1.),flash);gl_FragColor=vec4(clamp(k,0.,1.),1.);}`,
      Object.assign({ c: v(null), a: v(null), d1: v(null), d2: v(null), bl: v(null), dp: v(null), px: v(new THREE.Vector2()), nf: v(new THREE.Vector2()), exp0: this.g.exp }, this.g));
    const b = this.black = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); b.needsUpdate = true;
  }
  size(w, h) {
    w = Math.max(16, w | 0); h = Math.max(16, h | 0); if (w === this.w && h === this.h && this.tier === Q.tier) return; this.w = w; this.h = h; this.tier = Q.tier; this.r.setSize(w, h, false); this.free();
    const T = (a, b, o) => new THREE.WebGLRenderTarget(Math.max(1, a | 0), Math.max(1, b | 0), Object.assign({ type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }, o));
    this.rt = T(w, h, { depthBuffer: true, samples: Q.tier === 'high' ? 4 : Q.tier === 'medium' ? 2 : 0 }); this.rt.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    this.a = T(w / 2, h / 2); this.b = T(w / 2, h / 2); this.D = []; this.Up = []; for (let i = 1; i <= this.levels; i++) { this.D.push(T(w >> i, h >> i)); if (i < this.levels) this.Up.push(T(w >> i, h >> i)); }
  }
  free() { if (!this.rt) return; this.rt.depthTexture.dispose(); for (const t of [this.rt, this.a, this.b, ...this.D, ...this.Up]) t.dispose(); }
  draw(m, t) { this.q.material = m; this.r.setRenderTarget(t || null); this.r.render(this.q, this.cam); }
  render(scene, cam) {
    const r = this.r, g = this.g; U.uRes.value.set(this.w, this.h); r.toneMapping = THREE.NoToneMapping; r.setRenderTarget(this.rt); r.setClearColor(scene.userData.clear || 0x000000, 1); r.clear(); r.render(scene, cam); r.autoClear = false;
    const low = Q.tier === 'low';
    if (!low) { const u = this.mAO.uniforms; u.d.value = this.rt.depthTexture; u.ip.value.copy(cam.projectionMatrixInverse); u.p.value.copy(cam.projectionMatrix); u.px.value.set(2 / this.w, 2 / this.h); this.draw(this.mAO, this.a); this.mBl.uniforms.t.value = this.a.texture; this.mBl.uniforms.px.value.set(2 / this.w, 2 / this.h); this.draw(this.mBl, this.b); }
    let src = this.rt.texture, sw = this.w, sh = this.h; for (let i = 0; i < this.levels; i++) { const u = this.mDn.uniforms; u.t.value = src; u.px.value.set(1 / sw, 1 / sh); u.first.value = i ? 0 : 1; this.draw(this.mDn, this.D[i]); src = this.D[i].texture; sw = this.D[i].width; sh = this.D[i].height; }
    let up = this.D[this.levels - 1]; for (let i = this.levels - 2; i >= 0; i--) { const u = this.mUp.uniforms; u.t.value = up.texture; u.b.value = this.D[i].texture; u.px.value.set(1 / up.width, 1 / up.height); this.draw(this.mUp, this.Up[i]); up = this.Up[i]; }
    const f = this.mF.uniforms; f.c.value = this.rt.texture; f.a.value = low ? this.black : this.b.texture; f.d1.value = this.D[0].texture; f.d2.value = this.D[1].texture; f.bl.value = up.texture; f.dp.value = this.rt.depthTexture; f.px.value.set(1 / this.w, 1 / this.h); f.nf.value.set(cam.near, cam.far); this.draw(this.mF, null); r.autoClear = true;
  }
  /* small pictures for the menus: drawn into a corner of the canvas and copied into the 2D layer straight away */
  snap(scene, cam, w, h, ctx, dx, dy, dw, dh) {
    const r = this.r; w = Math.min(w | 0, this.w); h = Math.min(h | 0, this.h); const rs = U.uRes.value.clone(), fz = U.uFade.value.z; U.uRes.value.set(w, h); U.uFade.value.z = 0; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1; r.setRenderTarget(null); r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true); r.setClearColor(0, 0); r.clear(); const am = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.render(scene, cam); r.shadowMap.autoUpdate = am;
    ctx.drawImage(r.domElement, 0, this.h - h, w, h, dx, dy, dw, dh); r.setScissorTest(false); r.setViewport(0, 0, this.w, this.h); U.uRes.value.copy(rs); U.uFade.value.z = fz;
  }
}
