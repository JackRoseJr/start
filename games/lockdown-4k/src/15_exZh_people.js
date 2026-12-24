/* ==========================================================================
   SECTION 51: LOCKDOWN 4K - PEOPLE
   Everyone is a real 3D figure: a MakeHuman body with clothes, painted skin
   and a face that blinks, talks, smiles and worries. The figures are posed
   from the same rig channels as before (stride, knees, elbows, lean, jaw),
   lit by the lamps around them, and drawn by a small WebGL renderer into
   pictures the 2D scene lays down like any other sprite.
   ========================================================================== */
const ART_BASE = 'gfx/';
const Folk = {
  gl: null, cv: null, bad: false, m: {}, want: 0, frame: 0, MPU: 1.76 / 46,        // metres per game unit
  BN: ['hips', 'spine', 'chest', 'neck', 'head', 'uaR', 'faR', 'haR', 'uaL', 'faL', 'haL', 'thR', 'shR', 'ftR', 'thL', 'shL', 'ftL'],
  VS: `attribute vec4 aP;attribute vec3 aN;attribute vec2 aT;attribute vec4 aJ;attribute vec4 aW;attribute vec3 m0;attribute vec3 m1;attribute vec3 m2;attribute vec3 m3;attribute vec3 m4;
uniform vec4 B[51];uniform mat4 V;uniform vec4 uM;uniform float uM4;varying vec2 T;varying vec3 N;varying float Z;varying vec3 P;
void main(){vec3 p=aP.xyz*1.3+vec3(0.,1.,0.);p+=(m0*uM.x+m1*uM.y+m2*uM.z+m3*uM.w+m4*uM4)*.04;vec4 h=vec4(p,1.);vec3 q=vec3(0.),n=vec3(0.);
for(int k=0;k<4;k++){float w=k==0?aW.x:k==1?aW.y:k==2?aW.z:aW.w;int j=int((k==0?aJ.x:k==1?aJ.y:k==2?aJ.z:aJ.w)+.5)*3;vec4 a=B[j],b=B[j+1],c=B[j+2];q+=w*vec3(dot(a,h),dot(b,h),dot(c,h));n+=w*vec3(dot(a.xyz,aN),dot(b.xyz,aN),dot(c.xyz,aN));}
T=aT;N=n;P=q;Z=floor(aP.w*32767.+.5);gl_Position=V*vec4(q,1.);}`,
  FS: `precision highp float;varying vec2 T;varying vec3 N;varying float Z;varying vec3 P;uniform sampler2D S;uniform vec3 aU,aD,d1,c1,d2,c2,E,uR;uniform float uSat,uSkin,uFlash;uniform vec4 tn[6];
void main(){vec4 t=texture2D(S,T);if(t.a<.32)discard;vec3 c=t.rgb;float z=Z;int k=int(z+.5);vec4 q=k==1?tn[0]:k==2?tn[1]:k==3?tn[2]:k==4?tn[3]:k==5?tn[4]:k==0?tn[5]:vec4(0.);
float l=dot(c,vec3(.3,.59,.11));if(q.a>0.)c=mix(c,(k==0||k==4)?c*q.rgb*1.6:q.a>1.?q.rgb*(l*.8+.46):q.rgb*l*1.45,min(q.a,1.));l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,k==0?max(uSat,uSkin):uSat);
c*=c;vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;float u=n.y*.5+.5;float a1=max(0.,(dot(n,d1)+.18)/1.18),a2=max(0.,(dot(n,d2)+.1)/1.1);
vec3 L=mix(aD,aU,u)+c1*a1+c2*a2;vec3 h=normalize(d1+E);float sp=pow(max(0.,dot(n,h)),k==0?18.:k==9?40.:10.)*(k==0?.10:k==9?.35:.035);float r=pow(1.-max(0.,dot(n,E)),3.);
vec3 o=c*L+c1*sp*a1+uR*r*(.35+.65*u);o=sqrt(max(o,0.))+uFlash;gl_FragColor=vec4(o*t.a,1.)*vec4(1.,1.,1.,t.a);}`,
  start() {
    if (this.gl || this.bad) return !!this.gl;
    try {
      const cv = this.cv = document.createElement('canvas'); cv.width = cv.height = 512;
      const gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' }) || cv.getContext('experimental-webgl');
      if (!gl) { this.bad = true; return false; }
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); this.gl = null; this.m = {}; });
      cv.addEventListener('webglcontextrestored', () => { this.start(); });
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, this.VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, this.FS));
      ['aP', 'aN', 'aT', 'aJ', 'aW', 'm0', 'm1', 'm2', 'm3', 'm4'].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
      const u = {}; for (const n of ['B', 'V', 'uM', 'uM4', 'S', 'aU', 'aD', 'd1', 'c1', 'd2', 'c2', 'E', 'uR', 'uSat', 'uSkin', 'uFlash', 'tn']) u[n] = gl.getUniformLocation(p, n);
      this.p = p; this.u = u; this.gl = gl; this.maxCv = Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE), gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)); gl.useProgram(p); gl.uniform1i(u.S, 0); gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    } catch (e) { if (DEBUG) console.warn('people', e); this.bad = true; this.gl = null; return false; }
    return true;
  },
  /* fetch a figure the first time it is needed; the older drawing stands in until it arrives */
  get(id) {
    const q = this.m[id]; if (q) return q.ok ? q : null;
    if (!this.start()) return null;
    const o = this.m[id] = { ok: false }; this.want++;
    const pic = new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = ART_BASE + 'p/' + id + '.webp'; });
    const bin = new Promise((res, rej) => { const x = new XMLHttpRequest(); x.open('GET', ART_BASE + 'p/' + id + '.bin'); x.responseType = 'arraybuffer'; x.onload = () => (x.response && x.response.byteLength > 1000 ? res(x.response) : rej(new Error('no figure ' + id))); x.onerror = rej; x.send(); });
    Promise.all([pic, bin]).then(([i, b]) => { this.build(o, i, b); }).catch(e => { o.fail = true; if (DEBUG) console.warn('figure', id, e && e.message); }).then(() => { this.want--; });
    return null;
  },
  ready(id) { return !!this.get(id); },
  build(o, img, b) {
    const gl = this.gl; if (!gl) return; const dv = new DataView(b), n = dv.getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); let q = 4 + n; const V = h.v, pad = x => (x + 3) & ~3, buf = (t, d) => { const g = gl.createBuffer(); gl.bindBuffer(t, g); gl.bufferData(t, d, gl.STATIC_DRAW); return g; };
    o.h = h; o.n = h.i; o.np = h.p; o.at = [];
    o.at.push([buf(gl.ARRAY_BUFFER, new Uint8Array(b, q, V * 8)), 4, gl.SHORT, true, 8, 0]); q += V * 8;
    o.at.push([buf(gl.ARRAY_BUFFER, new Uint8Array(b, q, V * 4)), 3, gl.BYTE, true, 4, 0]); q += V * 4;
    o.at.push([buf(gl.ARRAY_BUFFER, new Uint8Array(b, q, V * 4)), 2, gl.UNSIGNED_SHORT, true, 4, 0]); q += V * 4;
    const jw = buf(gl.ARRAY_BUFFER, new Uint8Array(b, q, V * 8)); o.at.push([jw, 4, gl.UNSIGNED_BYTE, false, 4, 0], [jw, 4, gl.UNSIGNED_BYTE, true, 4, V * 4]); q += V * 8;
    const mo = new Int8Array(V * h.nm * 4), src = new Int8Array(b, q, h.m * h.nm * 3); for (let i = 0; i < h.m; i++) for (let k = 0; k < h.nm; k++) for (let a = 0; a < 3; a++) mo[(k * V + i) * 4 + a] = src[(i * h.nm + k) * 3 + a]; q += pad(h.m * h.nm * 3);
    const mb = buf(gl.ARRAY_BUFFER, mo); for (let k = 0; k < 5; k++) o.at.push([mb, 3, gl.BYTE, true, 4, k * V * 4]);
    o.ib = buf(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(b, q, (h.i + h.p) * 2));
    const t = o.t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const ext = gl.getExtension('EXT_texture_filter_anisotropic'); if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    const J = {}; this.BN.forEach((k, i) => { J[k] = h.J[i]; }); o.J = J; o.leg = J.thR[1] - J.ftR[1]; o.L1 = Math.hypot(J.thR[1] - J.shR[1], J.thR[2] - J.shR[2]); o.L2 = Math.hypot(J.shR[1] - J.ftR[1], J.shR[2] - J.ftR[2]); o.arm = Math.hypot(J.uaR[0] - J.haR[0], J.uaR[1] - J.haR[1]); o.ank = J.ftR[1]; o.ok = true;
  },
  /* ---- small matrices: rows of 3x4 ---- */
  mul(a, b) { const o = new Array(12); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) o[r * 4 + c] = a[r * 4] * b[c] + a[r * 4 + 1] * b[4 + c] + a[r * 4 + 2] * b[8 + c] + (c === 3 ? a[r * 4 + 3] : 0); return o; },
  about(p, R) { const x = p[0], y = p[1], z = p[2]; return [R[0], R[1], R[2], x - R[0] * x - R[1] * y - R[2] * z, R[3], R[4], R[5], y - R[3] * x - R[4] * y - R[5] * z, R[6], R[7], R[8], z - R[6] * x - R[7] * y - R[8] * z]; },
  ax(x, y, z, a) { const c = Math.cos(a), s = Math.sin(a), t = 1 - c; return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c]; },
  m3(a, b) { const o = new Array(9); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) o[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c]; return o; },
  pt(m, p) { return [m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[3], m[4] * p[0] + m[5] * p[1] + m[6] * p[2] + m[7], m[8] * p[0] + m[9] * p[1] + m[10] * p[2] + m[11]]; },
  /* The figure looks along -z. A sagittal turn of +a swings a hanging limb forward: a turn about +x by -a in these axes. */
  bones(o, P, q) {
    const J = o.J, X = a => this.ax(1, 0, 0, a), A = this.about.bind(this), M = this.mul.bind(this), L = o.leg, out = {}, g = v => num(v);
    const sit = q && q.sit, cr = clamp(g(P.crouch), 0, 1), hipDrop = L * cr * 0.5 + (sit ? L * 0.46 : 0), bob = g(P.bob) * 0.012, sway = g(P.sway) * 0.008;
    const root = [1, 0, 0, sway, 0, 1, 0, -hipDrop + bob, 0, 0, 1, 0]; out.hips = M(root, A(J.hips, X(g(P.lean) * -0.35)));
    const lean = -(g(P.lean) * 0.65 + g(P.spine) * 0.5), br = g(P.breath) * 0.006;
    out.spine = M(out.hips, A(J.spine, X(lean * 0.5))); out.chest = M(out.spine, A(J.chest, X(lean * 0.5 - g(P.spine) * 0.35 - br))); out.chest[7] += g(P.shrug) * 0.008;
    const hd = -(g(P.head) + g(P.tilt)) + g(P.lookY) * -0.10; out.neck = M(out.chest, A(J.neck, X(hd * 0.4 + g(P.spine) * 0.3))); out.head = M(out.neck, A(J.head, this.m3(this.ax(0, 1, 0, g(q && q.look) * 0.35), X(hd * 0.6))));
    const arm = (S, sd, ang, elb, hand, reach) => {
      const a2 = ang + reach * 0.3, ph = Math.acos(clamp(1 - clamp(elb, 0, 1.9) * 0.33, 0.3, 1)), ab = 0.70 - 0.12 - Math.min(0.10, Math.abs(ang) * 0.05), Rz = this.ax(0, 0, 1, sd * ab), up = -(a2 - ph), R = this.m3(X(-up * 1), Rz);
      out['ua' + S] = M(out.chest, A(J['ua' + S], R)); const c = Math.cos(-sd * ab), s = Math.sin(-sd * ab), axr = [c, s, 0];
      out['fa' + S] = M(out['ua' + S], A(J['fa' + S], this.ax(axr[0], axr[1], 0, 2 * ph))); out['ha' + S] = M(out['fa' + S], A(J['ha' + S], this.ax(axr[0], axr[1], 0, hand >= 1.5 ? 0.35 : 0.12)));
    };
    // the front arm and leg (A) are on the side nearest the viewer; the model's right side has positive x
    const nr = q && q.flip ? 'L' : 'R', fr = q && q.flip ? 'R' : 'L', sN = nr === 'R' ? -1 : 1, sF = -sN;
    arm(nr, sN, g(P.armA), g(P.elbA), g(P.handA), g(P.reach)); arm(fr, sF, g(P.armB), g(P.elbB), g(P.handB), g(P.reach) * 0.6);
    const leg = (S, ang, knee, foot) => {
      const hy = L - hipDrop + bob; let tx, ty;
      if (sit) { const a1 = 1.45, a2 = 0.05 + ang * 0.1; out['th' + S] = M(root, A(J['th' + S], X(a1))); out['sh' + S] = M(out['th' + S], A(J['sh' + S], X(a2 - a1))); out['ft' + S] = M(out['sh' + S], A(J['ft' + S], X(foot - a2))); return; }
      tx = Math.sin(ang) * L; ty = Math.max(0, hy - Math.cos(ang) * L) + knee * L * 0.30; const dy = hy - ty, r = ik2(0, 0, tx, dy, o.L1, o.L2, 1), t1 = r.th, t2 = Math.atan2(r.ex - r.kx, r.ey - r.ky);
      out['th' + S] = M(root, A(J['th' + S], X(t1))); out['sh' + S] = M(out['th' + S], A(J['sh' + S], X(t2 - t1))); out['ft' + S] = M(out['sh' + S], A(J['ft' + S], X(foot * 0.8 - t2)));
    };
    leg(nr, g(P.legA), g(P.kneeA), g(P.footA)); leg(fr, g(P.legB), g(P.kneeB), g(P.footB)); return out;
  },
  /* one figure into the square (vx, vy, vs) of the drawing canvas; ppm = pixels per metre, cy = height at the middle of the square */
  figure(o, q, vx, vy, vs) {
    const gl = this.gl, u = this.u, ppm = q.ppm, k = 2 * ppm / vs, yaw = q.yaw, pt = q.pitch, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pt), sp = Math.sin(pt), mid = q.mid;
    // turn about the vertical, tip toward the camera, then flatten: x right, y up, z depth
    const R = [cy, 0, sy, sp * sy * -1 * -1 * 0 + 0, cp, 0, -sy, 0, cy]; const r00 = cy, r02 = sy, r20 = -sy, r22 = cy;     // yaw
    const a = [r00, 0, r02], c = [r20, 0, r22], b = [sp * -c[0], cp, sp * -c[2]], d = [cp * c[0], sp, cp * c[2]];          // rows after pitch
    const V = new Float32Array([k * a[0], k * b[0], -0.18 * d[0], 0, 0, k * b[1], -0.18 * d[1], 0, k * a[2], k * b[2], -0.18 * d[2], 0, 0, -k * mid * cp, 0, 1]); void R;
    const inv = v => [a[0] * v[0] + b[0] * v[1] + d[0] * v[2], a[1] * v[0] + b[1] * v[1] + d[1] * v[2], a[2] * v[0] + b[2] * v[1] + d[2] * v[2]];  // screen directions into the figure's own space
    const nrm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
    const M = this.bones(o, q.pose, q), F = new Float32Array(204); for (let i = 0; i < 17; i++) F.set(M[this.BN[i]], i * 12);
    gl.viewport(vx, vy, vs, vs); gl.scissor(vx, vy, vs, vs);
    gl.uniform4fv(u.B, F); gl.uniformMatrix4fv(u.V, false, V); const f = q.face || {}; gl.uniform4f(u.uM, clamp(num(f.blink), 0, 1), clamp(num(f.open), 0, 1), clamp(num(f.smile), 0, 1), clamp(num(f.sad), 0, 1)); gl.uniform1f(u.uM4, clamp(num(f.angry), 0, 1));
    const l = q.lit; gl.uniform3fv(u.aU, l.up); gl.uniform3fv(u.aD, l.dn); gl.uniform3fv(u.d1, inv(nrm(l.d1))); gl.uniform3fv(u.c1, l.c1); gl.uniform3fv(u.d2, inv(nrm(l.d2))); gl.uniform3fv(u.c2, l.c2); gl.uniform3fv(u.E, inv([0, 0, 1])); gl.uniform3fv(u.uR, l.rim || [0, 0, 0]);
    gl.uniform1f(u.uSat, q.sat == null ? 1 : q.sat); gl.uniform1f(u.uSkin, q.skinSat == null ? 0.55 : q.skinSat); gl.uniform1f(u.uFlash, num(q.flash)); const tn = new Float32Array(24); if (q.tint) for (let i = 0; i < 6; i++) if (q.tint[i]) tn.set(q.tint[i], i * 4); gl.uniform4fv(u.tn, tn);
    if (this.bound !== o) { this.bound = o; o.at.forEach((t, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, t[0]); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, t[1], t[2], t[3], t[4], t[5]); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, o.ib); gl.bindTexture(gl.TEXTURE_2D, o.t); }
    gl.drawElements(gl.TRIANGLES, o.n + (q.pack ? o.np : 0), gl.UNSIGNED_SHORT, 0);
    const scr = p => [a[0] * p[0] + a[2] * p[2], b[0] * p[0] + b[1] * p[1] + b[2] * p[2]], S = q.flip ? 'L' : 'R', S2 = q.flip ? 'R' : 'L', ha = o.J['ha' + S], tip = [ha[0] + (S === 'R' ? 0.05 : -0.05), ha[1] - 0.06, ha[2]];
    q.hand = scr(this.pt(M['ha' + S], tip)); q.elb = scr(this.pt(M['fa' + S], o.J['fa' + S])); q.hand2 = scr(this.pt(M['ha' + S2], [-tip[0], tip[1], tip[2]])); q.top = scr(this.pt(M.head, [0, o.h.h, 0])); q.nose = scr(this.pt(M.head, [0, o.h.eye - 0.05, -0.12]));
  },
  /* Lay many figures out on one sheet and keep the result as a plain picture. */
  sheet(list) {
    if (!list.length || !this.start()) return; const gl = this.gl; list.sort((p, q) => q.vs - p.vs); const max = this.maxCv; let W0 = 256, x = 0, y = 0, rh = 0; const area = list.reduce((n, q) => n + q.vs * q.vs, 0); while (W0 < max && (W0 * W0 < area * 1.25 || W0 < list[0].vs)) W0 *= 2;
    for (const q of list) { if (q.vs > W0) q.vs = W0; if (x + q.vs > W0) { x = 0; y += rh; rh = 0; } q.sx = x; q.sy = y; x += q.vs; rh = Math.max(rh, q.vs); } let H0 = Math.min(max, y + rh);
    if (this.cv.width !== W0 || this.cv.height !== H0) { this.cv.width = W0; this.cv.height = H0; } this.bound = null;
    gl.useProgram(this.p); gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.viewport(0, 0, W0, H0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST);
    for (const q of list) { if (q.sy + q.vs > H0) continue; this.figure(q.o, q, q.sx, H0 - q.sy - q.vs, q.vs); q.img = this.cv; }
    gl.flush();
  }
};

/* ---------- light on a figure: whatever lamps, windows and sky are around it ---------- */
const FolkLight = {
  menu: { up: [0.62, 0.64, 0.72], dn: [0.30, 0.27, 0.26], d1: [-0.55, 0.6, 0.75], c1: [0.95, 0.88, 0.78], d2: [0.9, 0.35, -0.35], c2: [0.30, 0.38, 0.55], rim: [0.10, 0.11, 0.14] },
  dark: { up: [0.05, 0.06, 0.09], dn: [0.02, 0.02, 0.03], d1: [-0.5, 0.6, 0.7], c1: [0.05, 0.06, 0.08], d2: [0.9, 0.3, -0.4], c2: [0.10, 0.13, 0.2], rim: [0.06, 0.08, 0.13] },
  col(s) { const c = this.cc || (this.cc = {}); return c[s] || (c[s] = s.split(',').map(v => Math.pow(v / 255, 2.0))); },
  world(w, x, y, own) {
    const L = w.L, list = w._lamps || [], am = w._amb || { in: [0.3, 0.33, 0.5], out: [0.6, 0.65, 0.85] }, roof = L.home && y < CFG.home.floorsY[0] + 4 || L.bg === 'open', a = roof ? am.out : am.in, lift = own ? 0.66 : 0.20;
    const base = a.map((v, i) => v * v * 1.05 + lift * [0.92, 0.96, 1.12][i]); let b1 = null, b2 = null, s1 = 0, s2 = 0;
    for (const q of list) {
      if (q.self === true) continue; const dx = q.x - x, dy = q.y - (y - 26), d = Math.hypot(dx, dy); if (d > q.r) continue; if (q.a0 != null) { let an = Math.atan2(-dy, -dx); const m = (q.a0 + q.a1) / 2; while (an - m > Math.PI) an -= TAU; while (an - m < -Math.PI) an += TAU; if (Math.abs(an - m) > (q.a1 - q.a0) / 2 + 0.05) continue; }
      if (q.p && d > 20 && !Real.inside(q.p, x, y - 26)) continue;
      const k = q.a * Math.pow(1 - d / q.r, 1.35) * 1.75, c = this.col(q.col), v = { d: [dx / Math.max(d, 1) * (d < 14 ? 0.3 : 1), -dy / Math.max(d, 1) + 0.12, 0.42 + 30 / (30 + d)], c: [c[0] * k, c[1] * k, c[2] * k] }, s = k * (c[0] + c[1] + c[2]);
      if (s > s1) { b2 = b1; s2 = s1; b1 = v; s1 = s; } else if (s > s2) { b2 = v; s2 = s; }
    }
    const day = L.home && !w.night, sky = day ? { d: [-1, 0.5, 0.35], c: [0.42 * a[0], 0.40 * a[1], 0.38 * a[2]] } : { d: [-0.8, 0.7, 0.2], c: [0.06, 0.08, 0.14] };
    if (!b1) { b1 = sky; b2 = b2 || { d: [0.8, 0.5, 0.3], c: [0.03, 0.03, 0.04] }; } else if (!b2) b2 = sky;
    return { up: base, dn: base.map(v => v * 0.45), d1: b1.d, c1: b1.c, d2: b2.d, c2: b2.c, rim: own ? [0.07, 0.09, 0.13] : [0.02, 0.03, 0.05] };
  }
};

/* ---------- who wears which figure ---------- */
const FolkCast = {
  npc(n) {
    const F = n.F, look = F ? F.look : '', id = F ? F.id : '';
    if (n.type === 'census') return 'census';
    if (n.type === 'patrol') { if (/captain|inspector/.test(id)) return 'gc_captain'; if (look === 'gasmask') return 'gc_mask'; if (look === 'fur') return 'gc_fur'; if (look === 'helmet2' || look === 'goggles' || look === 'headphones') return 'gc_helmet'; if (look) return 'gc_peak'; return ['gc_peak', 'gc_helmet', 'gc_fur'][Math.abs(num(n.id) | 0) % 3]; }
    if (n.type === 'scav' || n.type === 'raider') { if (/kid/.test(id)) return 'mg_kid'; if (/widow/.test(id)) return 'mg_widow'; if (look === 'feather' || look === 'crown') return 'mg_boss'; if (n.type === 'raider') return look === 'hood' ? 'mg_hood' : look === 'beanie' ? 'mg_beanie' : 'raider'; if (look === 'beanie' || look === 'bandana' || look === 'goggles' || look === 'lantern') return 'mg_beanie'; if (look === 'fur') return 'raider'; if (look) return 'mg_hood'; return ['mg_hood', 'mg_beanie', 'raider'][Math.abs(num(n.id) | 0) % 3]; }
    if (n.type === 'civ') return ['civ_man', 'civ_woman', 'civ_youth'][n.T && n.T.h < 0.95 ? 1 : Math.abs(num(n.id) | 0) % 3];
    return null;
  },
  P0: {},
  /* the same channels as the neighbours' rig, for everybody else */
  pose(n) {
    const p = n._fp || (n._fp = {}), mv = Math.abs(num(n.vx)), t = Game.time, sw = mv > 3 ? Math.sin(n.ph) : 0, cw = mv > 3 ? Math.cos(n.ph) : 0, run = mv > 95 || n.st === 'chase', T = {}, k = run ? 0.95 : 0.52, br = Math.sin(t * 2 + n.x * 0.1);
    T.legA = sw * k; T.legB = -sw * k; T.kneeA = Math.max(0, cw) * (run ? 1.2 : 0.7) + 0.05; T.kneeB = Math.max(0, -cw) * (run ? 1.2 : 0.7) + 0.05; T.footA = Math.max(0, sw) * 0.35 - Math.max(0, -sw) * 0.4; T.footB = Math.max(0, -sw) * 0.35 - Math.max(0, sw) * 0.4;
    T.armA = -sw * k * 0.8; T.armB = sw * k * 0.8; T.elbA = run ? 0.95 : 0.3; T.elbB = T.elbA; T.lean = n.st === 'chase' ? 0.2 : n.st === 'hostile' ? 0.28 : 0.03; T.bob = Math.abs(sw) * (run ? 2 : 1); T.breath = br * 0.7; T.sway = mv > 3 ? sw * 0.5 : Math.sin(t * 0.5 + n.x) * 0.6; T.tilt = 0; T.handA = 1; T.handB = 0.6; T.crouch = 0; T.spine = 0;
    if (n.type === 'patrol' && !run) { T.armA = 0.75 + br * 0.03; T.elbA = 0.75; T.handA = 2; }                               // a torch held out ahead
    if (n.type === 'patrol' && run) { T.armA = 1.15; T.elbA = 0.35; }
    if ((n.type === 'scav' || n.type === 'raider') && n.st === 'hostile') { T.armA = 1.6 + Math.sin(t * 9) * 0.7; T.elbA = 0.5; }
    if (n.st === 'search' || n.st === 'investigate') { T.tilt = Math.sin(t * 1.4 + n.x) * 0.10; T.lean += 0.06; }
    if (n.st === 'stun') { T.lean = -0.12 + Math.sin(t * 20) * 0.05; T.kneeA = 0.35; T.kneeB = 0.25; T.armA = 1.8; T.elbA = 1.5; T.tilt = 0.25; }
    if (n.mode === 'wounded') { T.crouch = 0.75; T.armA = 0.5; T.elbA = 1.3; T.lean = 0.22; T.tilt = 0.25; }
    if (n.st === 'beg' && n.type === 'civ') { T.armA = 0.95 + br * 0.05; T.elbA = 0.6; T.handA = 0; T.spine = 0.1; }
    const q = Math.min(1, num(Game.rdt, 0.016) * 14); for (const c in T) p[c] = p[c] == null || !Number.isFinite(p[c]) ? T[c] : p[c] + (T[c] - p[c]) * q; return p;
  },
  face(s) {
    const P = s.pose, f = {}, e = s.eyes, talk = s.bubble && s.bubble.t > s.bubble.max - 2.5 ? Math.max(0, Math.sin(Game.time * 13)) * 0.5 : 0;
    f.blink = e === 'closed' ? 1 : e === 'squint' ? 0.55 : e === 'tired' ? 0.45 : e === 'wide' ? 0 : s.blink < 0.12 ? 1 : 0.06; f.open = Math.max(num(P.jaw), s.mouth === 'o' ? 0.45 : 0, talk); f.smile = s.mouth === 'smile' ? 0.75 : 0; f.sad = s.mouth === 'worried' || e === 'teary' ? 0.85 : e === 'wide' ? 0.5 : 0; f.angry = s.mouth === 'grit' ? 0.8 : 0; return f;
  }
};
