// Tiny WebGL2 clay renderer: one clay shader, a soft shadow map, a sky gradient.
import { V, M } from './math.js';
import { computeNormals } from './shapes.js';

const NOISE = `
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const VS = `#version 300 es
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor;
uniform mat4 uVP,uM,uSVP; uniform vec3 uSize; uniform float uSeed,uLump,uId;
out vec3 vW,vN,vO; out vec4 vS;
${NOISE}
void main(){
  vec3 lp=aPos*uSize+uId; vO=lp;
  vec4 w=uM*vec4(aPos,1.);
  vec3 n=normalize(mat3(transpose(inverse(uM)))*aNor);
  float d=(n3(lp*2.6)-.5)*.05+(n3(lp*5.+uSeed*3.7)-.5)*.022;
  w.xyz+=n*d*uLump;
  vW=w.xyz; vN=n; vS=uSVP*w; gl_Position=uVP*w;
}`;
const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vW,vN,vO; in vec4 vS;
uniform vec3 uColor,uLight,uLCol,uAmb,uEye,uFog; uniform vec2 uFogD; uniform float uAlpha,uGlow; uniform sampler2DShadow uSh;
out vec4 o;
${NOISE}
float fp(vec3 q){return n3(q)*.6+.2*sin((q.x+q.y*.6+n3(q*.5)*4.)*6.);}
void main(){
  vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N;
  vec3 q=vO*9.; float e=.06,b=fp(q);
  vec3 g=vec3(fp(q+vec3(e,0,0))-b,fp(q+vec3(0,e,0))-b,fp(q+vec3(0,0,e))-b)/e;
  g-=N*dot(g,N); N=normalize(N-g*.07);
  vec3 sc=vS.xyz/vS.w*.5+.5; float sh=1.;
  if(sc.x>0.&&sc.x<1.&&sc.y>0.&&sc.y<1.&&sc.z<1.){
    sh=0.; float t=1./2048.;
    for(int i=0;i<9;i++){vec2 of=vec2(float(i%3)-1.,float(i/3)-1.)*t*1.7; sh+=texture(uSh,vec3(sc.xy+of,sc.z-.0026));}
    sh*=1./9.;
  }
  // studio clay look: wrapped diffuse, warm light bleeding at the shadow edge, soft sheen, rim light, filmic tone
  float nl=dot(N,uLight), wrap=clamp(nl*.55+.45,0.,1.);
  vec3 c=pow(uColor,vec3(2.2))*(.9+.2*n3(vO*5.));
  vec3 Vd=normalize(uEye-vW);
  float hemi=.5+.5*N.y, lit=mix(.3,1.,sh);
  vec3 col=c*(uAmb*mix(vec3(.82,.78,.74),vec3(1.04,1.06,1.12),hemi)*(.62+.38*hemi)+uLCol*wrap*lit);
  col+=c*uLCol*vec3(1.,.5,.36)*pow(clamp(1.-abs(nl),0.,1.),3.)*.2*lit;
  col+=uLCol*pow(max(dot(N,normalize(uLight+Vd)),0.),18.)*.07*sh;
  float rim=pow(1.-max(dot(N,Vd),0.),3.);
  col+=c*(uAmb*1.2+uLCol*.4)*rim*.3;
  col+=uGlow*vec3(.55,.45,.12)*(.06+1.1*pow(1.-max(dot(N,Vd),0.),2.));
  col*=1.04; col=clamp((col*(2.51*col+.03))/(col*(2.43*col+.59)+.14),0.,1.);
  float lu=dot(col,vec3(.2126,.7152,.0722)); col=clamp(mix(vec3(lu),col,1.18),0.,1.);
  col=pow(col,vec3(1./2.2));
  float fd=length(vW.xz); col=mix(col,uFog,smoothstep(uFogD.x,uFogD.y,fd));
  o=vec4(col,uAlpha);
}`;
const SVS = `#version 300 es
layout(location=0) in vec3 aPos; uniform mat4 uSVP,uM; void main(){gl_Position=uSVP*uM*vec4(aPos,1.);}`;
const SFS = `#version 300 es
precision mediump float; void main(){}`;
const BVS = `#version 300 es
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,.9999,1.);}`;
const BFS = `#version 300 es
precision mediump float; uniform vec3 uTop,uBot; uniform float uH; out vec4 o;
void main(){float t=gl_FragCoord.y/uH; float d=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; o=vec4(mix(uBot,uTop,smoothstep(.25,1.,t))+d/255.,1.);}`;

const OVS = `#version 300 es
uniform vec4 uR; out vec2 vUv; void main(){vec2 p=vec2(float(gl_VertexID&1),float((gl_VertexID>>1)&1));vUv=p;gl_Position=vec4(uR.xy+(p-.5)*uR.zw,0.,1.);}`;
const OFS = `#version 300 es
precision mediump float; in vec2 vUv; uniform sampler2D uT; out vec4 o; void main(){o=texture(uT,vUv);}`;

export const hex = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];

export class Mesh {
  constructor(gl, pos, idx, nor) {
    this.gl = gl; this.pos = pos; this.idx = idx; this.nor = nor || computeNormals(pos, idx);
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    this.pb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    this.nb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.nb); gl.bufferData(gl.ARRAY_BUFFER, this.nor, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    this.ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    gl.bindVertexArray(null); this.bound();
  }
  bound() { let r = 0; const p = this.pos; for (let i = 0; i < p.length; i += 3) r = Math.max(r, p[i] * p[i] + p[i + 1] * p[i + 1] + p[i + 2] * p[i + 2]); this.r = Math.sqrt(r); }
  update() {
    const gl = this.gl; computeNormals(this.pos, this.idx, this.nor); this.bound();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.pos);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.nb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.nor);
  }
  free() { const gl = this.gl; gl.deleteBuffer(this.pb); gl.deleteBuffer(this.nb); gl.deleteBuffer(this.ib); gl.deleteVertexArray(this.vao); }
}

function prog(gl, vs, fs) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
    gl.attachShader(p, sh);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i).name; u[nm] = gl.getUniformLocation(p, nm); }
  return { p, u };
}

export class Renderer {
  constructor(canvas) {
    const gl = this.gl = canvas.getContext('webgl2', { antialias: true, alpha: false, preserveDrawingBuffer: true });
    if (!gl) throw new Error('no webgl2');
    this.canvas = canvas; this.main = prog(gl, VS, FS); this.shadow = prog(gl, SVS, SFS); this.sky = prog(gl, BVS, BFS);
    const S = this.SH = 2048;
    this.shTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.shTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, S, S, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    this.fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.shTex, 0);
    gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.emptyVao = gl.createVertexArray(); this.over = prog(gl, OVS, OFS);
  }
  texture(source) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  // flat picture on top of the scene; x, y, w, h in 0..1 screen units (y down), x/y are the center
  overlay(tex, x, y, w, h) {
    const gl = this.gl; gl.useProgram(this.over.p); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(this.over.u.uT, 0); gl.uniform4f(this.over.u.uR, x * 2 - 1, 1 - y * 2, w * 2, h * 2);
    gl.bindVertexArray(this.emptyVao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.bindVertexArray(null); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
  }
  // items: [{mesh, M, size, color:[r,g,b], id, lump, glow}], ghosts drawn see-through on top
  render(items, ghosts, cam, env, seed) {
    const gl = this.gl, c = this.canvas, W = c.width, H = c.height;
    const L = V.norm(env.light), ctr = [cam.target[0], 0, cam.target[2]];
    const svp = M.mul(M.ortho(-16, 16, -16, 16, 1, 90), M.look(V.add(ctr, V.mul(L, 45)), ctr, [0, 1, 0.01]));
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.viewport(0, 0, this.SH, this.SH); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(this.shadow.p); gl.uniformMatrix4fv(this.shadow.u.uSVP, false, svp);
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4);
    for (const it of items) {
      if (it.noShadow) continue;
      gl.uniformMatrix4fv(this.shadow.u.uM, false, it.M); gl.bindVertexArray(it.mesh.vao);
      gl.drawElements(gl.TRIANGLES, it.mesh.idx.length, gl.UNSIGNED_INT, 0);
    }
    gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.sky.p); gl.depthMask(false); gl.bindVertexArray(this.emptyVao);
    gl.uniform3fv(this.sky.u.uTop, env.skyTop); gl.uniform3fv(this.sky.u.uBot, env.skyBot); gl.uniform1f(this.sky.u.uH, H);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthMask(true);
    const u = this.main.u; gl.useProgram(this.main.p);
    this.vp = M.mul(M.persp(cam.fov, W / H, 0.2, 200), M.look(cam.eye, cam.target, [0, 1, 0]));
    gl.uniformMatrix4fv(u.uVP, false, this.vp); gl.uniformMatrix4fv(u.uSVP, false, svp);
    gl.uniform3fv(u.uLight, L); gl.uniform3fv(u.uLCol, env.lcol); gl.uniform3fv(u.uAmb, env.amb);
    gl.uniform3fv(u.uEye, cam.eye); gl.uniform3fv(u.uFog, env.skyBot); gl.uniform2fv(u.uFogD, env.fogD || [18, 34]); gl.uniform1f(u.uSeed, seed);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.shTex); gl.uniform1i(u.uSh, 0);
    const draw = (it, alpha) => {
      gl.uniformMatrix4fv(u.uM, false, it.M); gl.uniform3fv(u.uSize, it.size || [1, 1, 1]); gl.uniform3fv(u.uColor, it.color);
      gl.uniform1f(u.uAlpha, alpha); gl.uniform1f(u.uGlow, it.glow || 0); gl.uniform1f(u.uLump, it.lump == null ? 1 : it.lump); gl.uniform1f(u.uId, it.id || 0);
      gl.bindVertexArray(it.mesh.vao); gl.drawElements(gl.TRIANGLES, it.mesh.idx.length, gl.UNSIGNED_INT, 0);
    };
    for (const it of items) draw(it, 1);
    if (ghosts && ghosts.length) {
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      for (const it of ghosts) draw(it, 0.3);
      gl.depthMask(true); gl.disable(gl.BLEND);
    }
    gl.bindVertexArray(null);
  }
  // screen pixel (canvas css coords, 0..1) -> world ray
  ray(nx, ny) {
    const inv = M.inv(this.vp), a = M.pt(inv, [nx * 2 - 1, 1 - ny * 2, -1]), b = M.pt(inv, [nx * 2 - 1, 1 - ny * 2, 1]);
    return { o: a, d: V.norm(V.sub(b, a)) };
  }
  project(p) { const q = M.pt(this.vp, p); return [(q[0] + 1) / 2, (1 - q[1]) / 2]; }
}

// Ray vs mesh in the mesh's own space. Returns nearest {t, p, n} or null.
export function rayMesh(o, d, pos, idx) {
  let best = null;
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3;
    const e1x = pos[b] - pos[a], e1y = pos[b + 1] - pos[a + 1], e1z = pos[b + 2] - pos[a + 2];
    const e2x = pos[c] - pos[a], e2y = pos[c + 1] - pos[a + 1], e2z = pos[c + 2] - pos[a + 2];
    const px = d[1] * e2z - d[2] * e2y, py = d[2] * e2x - d[0] * e2z, pz = d[0] * e2y - d[1] * e2x;
    const det = e1x * px + e1y * py + e1z * pz; if (det > -1e-10 && det < 1e-10) continue;
    const f = 1 / det, sx = o[0] - pos[a], sy = o[1] - pos[a + 1], sz = o[2] - pos[a + 2];
    const u = f * (sx * px + sy * py + sz * pz); if (u < 0 || u > 1) continue;
    const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x;
    const v = f * (d[0] * qx + d[1] * qy + d[2] * qz); if (v < 0 || u + v > 1) continue;
    const t = f * (e2x * qx + e2y * qy + e2z * qz);
    if (t > 1e-5 && (!best || t < best.t)) best = { t, n: V.norm([e1y * e2z - e1z * e2y, e1z * e2x - e1x * e2z, e1x * e2y - e1y * e2x]) };
  }
  if (best) best.p = [o[0] + d[0] * best.t, o[1] + d[1] * best.t, o[2] + d[2] * best.t];
  return best;
}
