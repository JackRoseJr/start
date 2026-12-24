'use strict';
/* Weather. Rain, sleet, snow, fog, smoke, sunbeams, glowing motes and lightning, each where it belongs.
   Rain leaves the ground dark and shining, snow settles on whatever faces the sky. */
const Wx = { list: new Map() };
{
  /* drop: [how many, length, width, fall, wind x, wind z, look (0 streak, 1 flake, 2 pellet), colour, strength, sway]
     bank: [how many, strength, colour, lowest, highest, rise, wind]   mote: [how many, size, colour, rise]
     ray: [strength, colour]   bolt: seconds between strokes   dim: how much light is left   snd: [rain, wind] */
  const K = {
    shine: { ray: [.3, '#ffd9a0'], mote: [16, .05, '#fff0c0', .1] },
    drizzle: { drop: [300, .5, .03, 11, -1.4, .8, 0, '#c8dcf4', .4, 0], wet: .55, bank: [6, .1, '#b8c8dc', .2, 1.8, 0, .35], dim: .92, snd: [.35, .05] },
    rain: { drop: [620, .75, .034, 15, -2.6, 1.6, 0, '#c4d8f4', .5, 0], wet: .95, bank: [8, .13, '#a8b8d0', .1, 1.8, 0, .5], dim: .92, snd: [.75, .12] },
    storm: { drop: [760, .95, .038, 18, -5.5, 3.2, 0, '#bcd0f0', .55, 0], wet: 1, bank: [10, .17, '#8c9cbc', .2, 2.6, 0, 1.1], dim: .84, bolt: 7, snd: [1, .5] },
    sleet: { drop: [560, .3, .05, 13, -3.4, 2, 2, '#e4f0ff', .6, .1], wet: .7, snow: .22, bank: [8, .13, '#b4c4dc', .1, 2, 0, .7], dim: .82, snd: [.6, .3] },
    snow: { drop: [420, .085, .085, 1.35, -.5, .3, 1, '#ffffff', .85, .5], snow: .72, bank: [6, .1, '#d8e4f8', .1, 1.4, 0, .25], dim: .95, snd: [0, .16] },
    blizzard: { drop: [760, .095, .085, 2.8, -4.4, 2.4, 1, '#ffffff', .85, .4], snow: .92, bank: [12, .2, '#c8d8f0', .2, 2.8, 0, 1.6], dim: .84, snd: [0, .7] },
    mist: { bank: [11, .17, '#c4d4ec', .05, 1.1, 0, .3] },
    fog: { bank: [16, .26, '#aebcd4', .1, 1.9, 0, .32], dim: .93, snd: [0, .08] },
    spray: { bank: [11, .2, '#d8ecff', .1, 1.9, .1, .3], drop: [120, .1, .03, 2.4, -.5, .4, 1, '#e4f6ff', .5, .6], wet: .6, ray: [.16, '#d8f0ff'], snd: [.25, .05] },
    smoke: { bank: [11, .2, '#94848a', .5, 3.6, .35, .3], mote: [22, .06, '#ff9a4a', .7] },
    ash: { bank: [13, .22, '#9a6a5c', .4, 4, .4, .45], drop: [150, .06, .06, .8, -.6, .4, 1, '#8a7c80', .75, .7], mote: [38, .07, '#ff7a2a', .9], bolt: 13, snd: [0, .3] },
    sand: { drop: [300, .5, .035, .7, -8, 4.4, 0, '#f0d09a', .3, .2], bank: [9, .15, '#e0b878', .1, 1.3, 0, 1.5], ray: [.18, '#ffdca0'], snd: [0, .35] },
    glow: { mote: [30, .14, '#8affd8', .09], bank: [7, .11, '#8ab8c8', .05, 1, 0, .2] },
    steam: { bank: [9, .13, '#c8b8b0', .3, 3, .3, .25] },
    beams: { ray: [.24, '#ffdca8'], mote: [18, .035, '#fff0d0', .05] },
    none: {}
  };
  const mixW = (a, b) => ({ ...K[a], ...b });
  /* what each kind of place is like when a level does not say */
  const BY = { hedge: 'shine', village: 'shine', city: 'shine', dusk: 'rain', slip: 'mist', keep: 'beams', drains: mixW('steam', { bank: [9, .13, '#5aa090', .05, 1.4, .05, .2] }), falls: 'spray', hive: mixW('shine', { mote: [30, .09, '#ffc83a', .12] }), bramble: 'mist', thistle: 'mist', wood: mixW('glow', { bank: [12, .17, '#7aa8a0', .05, 1.5, 0, .22] }), tube: 'steam', isle: 'shine', kiln: 'smoke', mine: 'smoke', pass: 'snow', play: 'beams', roof: 'rain', hill: 'sand', opera: 'beams', field: mixW('glow', { mote: [34, .13, '#c8b8ff', .12], bank: [12, .15, '#8a94d8', .05, 1.2, 0, .3] }), cockle: 'shine', cave: mixW('mist', { mote: [22, .1, '#8ae0ff', .14], ray: [.14, '#a8e0ff'] }), wreck: 'fog', cliff: 'drizzle', dune: 'sand', temple: 'beams', oddment: 'glow', topiary: 'shine', lamp: mixW('glow', { mote: [30, .12, '#ffe07a', .1], bank: [10, .16, '#c8b8f0', -.4, .8, 0, .3] }), palace: mixW('beams', { mote: [24, .08, '#ffd87a', .08] }), volcano: 'ash', void: mixW('glow', { mote: [22, .1, '#ff9ae0', .1], bank: [11, .16, '#6a5a9a', -.4, 1, 0, .4] }), count: 'steam', inside: 'beams' };
  /* the forecast, call by call: level.room */
  const ON = { '1.0': 'fog', '3.1': 'drizzle', '5.0': 'mist', '5.1': 'rain', '6.0': 'rain', '6.1': 'rain', '10.0': 'drizzle', '10.1': 'storm', '11.0': 'fog', '17.0': 'snow', '18.0': 'drizzle', '18.4': 'storm', '18.5': 'storm', '19.1': 'shine', '20.0': 'rain', '21.2': 'fog', '26.0': 'storm', '26.1': 'rain', '27.0': 'rain', '27.1': 'sleet', '29.1': 'sleet', '30.1': 'drizzle', '30.2': mixW('shine', { wet: .6 }), '31.0': 'snow', '31.4': 'snow', '33.0': 'snow', '33.1': 'snow', '34.0': 'blizzard', '38.0': mixW('snow', { mote: [30, .13, '#c8b8ff', .12] }), '38.1': 'blizzard' };
  const get = k => typeof k === 'string' ? K[k] : k || K.none, OUT = th => { const t = TH[th]; return t && t.sur !== 'room' && t.sur !== 'void'; };
  Wx.at = (n, ri, th) => { const k = ON[n + '.' + ri]; if (k && OUT(th)) return get(k); return get(BY[th]); };
  Wx.name = (n, ri) => { const k = ON[n + '.' + ri]; return typeof k === 'string' ? k : ''; };

  /* ---------- drawing it ---------- */
  const quad = (n, w) => { const g = new T3.InstancedBufferGeometry(), r = rng(w * 97 + 5), s = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) s[i] = r(); g.setAttribute('position', new T3.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0], 3)); g.setIndex([0, 1, 2, 2, 1, 3]); g.setAttribute('sd', new T3.InstancedBufferAttribute(s, 3)); return g; };
  const blend = (m, glow) => { m.transparent = true; m.depthWrite = false; m.blending = T3.CustomBlending; m.blendSrc = T3.SrcAlphaFactor; m.blendDst = T3.OneMinusSrcAlphaFactor; m.blendSrcAlpha = T3.ZeroFactor; m.blendDstAlpha = glow ? T3.OneMinusSrcAlphaFactor : T3.OneFactor; return m; }, END = '\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n';
  const dropMat = glow => blend(new T3.ShaderMaterial({ side: T3.DoubleSide, uniforms: { uT: FXU.uT, uWx: FXU.uWx, c0: { value: new T3.Vector3() }, box: { value: new T3.Vector3(22, 12, 22) }, vel: { value: new T3.Vector3() }, dim: { value: new T3.Vector4() }, col: { value: new T3.Color() }, al: { value: 1 }, up: { value: 3.4 }, gl: { value: glow ? 1 : 0 } },
    vertexShader: 'attribute vec3 sd;uniform float uT,up;uniform vec3 c0,box,vel;uniform vec4 dim;varying vec2 q;varying float a;void main(){float k=.75+.5*sd.x;vec3 V=vel*k,p=sd*box+V*uT;p.x+=sin(uT*(.6+sd.y)+sd.z*40.)*dim.w;p.z+=cos(uT*(.5+sd.x)+sd.x*40.)*dim.w;vec3 b=c0+vec3(0.,up,0.);p=mod(p-b+box*.5,box)-box*.5+b;vec3 e=abs(p-b)/box*2.;a=(1.-smoothstep(.7,1.,max(e.x,e.z)))*(1.-smoothstep(.82,1.,e.y))*(.55+.45*sd.z);vec4 m=viewMatrix*vec4(p,1.);q=position.xy;if(dim.z<.5){vec2 d=normalize((viewMatrix*vec4(V,0.)).xy+vec2(0.,-.0001));m.xy+=d*position.y*dim.x*k+vec2(-d.y,d.x)*position.x*dim.y;}else m.xy+=position.xy*dim.x*(.55+.9*sd.y);gl_Position=projectionMatrix*m;}',
    fragmentShader: 'uniform vec3 col;uniform vec4 dim,uWx;uniform float al,gl,uT;varying vec2 q;varying float a;void main(){float r=length(q),f;if(dim.z<.5)f=(1.-abs(q.x))*(1.-smoothstep(.2,1.,abs(q.y)));else if(dim.z<1.5)f=gl>.5?exp(-r*r*5.)*(1.-smoothstep(.7,1.,r)):1.-smoothstep(.25,1.,r);else f=1.-smoothstep(.55,.8,r);f*=a*al;if(f<.012)discard;gl_FragColor=vec4(col*(1.5+gl*2.+uWx.z*.6),f);' + END + '}' }), glow);
  const bankMat = () => blend(new T3.ShaderMaterial({ uniforms: { uT: FXU.uT, uN: FXU.uN, uWx: FXU.uWx, c0: { value: new T3.Vector3() }, box: { value: new T3.Vector3(30, 1, 30) }, y: { value: new T3.Vector3() }, col: { value: new T3.Color() }, al: { value: 1 }, w: { value: .3 }, big: { value: 1 } },
    vertexShader: 'attribute vec3 sd;uniform float uT,w,big;uniform vec3 c0,box,y;varying vec2 q;varying float a,s;void main(){vec3 p=sd*box;float h=fract(sd.y+uT*y.z*(.05+.05*sd.x));p.x+=-uT*w*(.6+.8*sd.y);p.z+=uT*w*.55*(.6+.8*sd.x);vec2 b=c0.xz;p.xz=mod(p.xz-b+box.xz*.5,box.xz)-box.xz*.5+b;p.y=c0.y-1.+mix(y.x,y.y,h);vec2 e=abs(p.xz-b)/box.xz*2.;a=(1.-smoothstep(.55,1.,max(e.x,e.y)))*(y.z>0.?smoothstep(0.,.2,h)*(1.-smoothstep(.6,1.,h)):1.);s=sd.x*9.;vec4 m=viewMatrix*vec4(p,1.);q=position.xy;vec2 z=vec2(4.6+3.*sd.z,1.35+.9*sd.y+y.z*1.4)*big;m.xy+=position.xy*z;m.z+=.5-position.y*z.y*1.54;gl_Position=projectionMatrix*m;}',
    fragmentShader: 'uniform sampler2D uN;uniform vec3 col;uniform vec4 uWx;uniform float al,uT;varying vec2 q;varying float a,s;void main(){float r=1.-smoothstep(.0,1.,length(q));float n=texture2D(uN,q*vec2(.09,.05)+vec2(s-uT*.006,s*.37+uT*.004)).r*1.1+texture2D(uN,q*vec2(.2,.11)-vec2(uT*.01,s)).r*.6-.35;float f=r*r*clamp(n,0.,1.4)*a*al*4.6;if(f<.004)discard;gl_FragColor=vec4(col*(1.1+uWx.z),min(f,.85));' + END + '}' }), false);
  const rayMat = () => { const m = new T3.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: T3.CustomBlending, blendSrc: T3.OneFactor, blendDst: T3.OneFactor, blendSrcAlpha: T3.ZeroFactor, blendDstAlpha: T3.OneFactor, uniforms: { uT: FXU.uT, uN: FXU.uN, col: { value: new T3.Color() }, al: { value: 0 }, asp: { value: 1.7 } }, vertexShader: 'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D uN;uniform vec3 col;uniform float uT,al,asp;varying vec2 v;void main(){vec2 p=vec2(v.x*asp,v.y)-vec2(-.12*asp,1.42);float g=atan(p.y,p.x),d=length(p);float n=texture2D(uN,vec2(g*.55+uT*.0022,.31)).r,k=texture2D(uN,vec2(g*1.7-uT*.0035,.77)).r;float f=smoothstep(.5,.78,n*.75+k*.35)*(1.-smoothstep(.35,1.55+.35*asp,d))*smoothstep(.15,.6,d);gl_FragColor=vec4(col*f*al,0.);}' }); return m; };
  const ringMat = new T3.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, blending: T3.CustomBlending, blendSrc: T3.OneFactor, blendDst: T3.OneFactor, blendSrcAlpha: T3.ZeroFactor, blendDstAlpha: T3.OneFactor });
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, M0 = new T3.Matrix4(), C0 = new T3.Color();

  function rig(scene) {
    const R = { scene, k: K.none, flash: 0, next: 5, sp: [], root: new T3.Group() }, add = (g, m, o) => { const q = new T3.Mesh(g, m); q.frustumCulled = false; q.visible = false; q.renderOrder = o; R.root.add(q); return q; };
    R.drop = add(quad(760, 1), dropMat(false), 6); R.mote = add(quad(40, 2), dropMat(true), 6); R.bank = add(quad(16, 3), bankMat(), 5); R.ray = add(new T3.PlaneGeometry(2, 2), rayMat(), 8);
    const rg = new T3.RingGeometry(.72, 1, 14); rg.rotateX(-Math.PI / 2); R.ring = new T3.InstancedMesh(rg, ringMat, 34); R.ring.frustumCulled = false; R.ring.visible = false; R.ring.renderOrder = 4; for (let i = 0; i < 34; i++) { R.sp.push({ t: Math.random(), x: 0, y: -99, z: 0 }); R.ring.setColorAt(i, C0.setRGB(0, 0, 0)); } R.root.add(R.ring);
    scene.add(R.root); const U = scene.userData, p0 = U.prep; U.prep = (cam, H, pr) => { step(R, U); p0(cam, H, pr); }; return R;
  }
  function apply(scene, k) {
    if (Bot || !scene) return; let R = Wx.list.get(scene); if (!R) Wx.list.set(scene, R = rig(scene)); R.want = k; const lvl = Opt.wx == null ? 2 : Opt.wx, U = scene.userData, slim = (lvl === 1 ? .5 : 1) * (Post.lvl < 1 ? .45 : isTouch ? .6 : 1); if (!lvl) k = K.none; R.k = k;
    const put = (q, a, box) => { q.visible = !!a; if (!a) return; const u = q.material.uniforms; q.geometry.instanceCount = Math.max(4, Math.round(a[0] * slim)); return u; };
    let u = put(R.drop, k.drop); if (u) { const d = k.drop; u.dim.value.set(d[1] / 2, d[2] / 2, d[6], d[9]); if (d[6]) u.dim.value.x = d[6] > 1 ? d[2] : d[1] / 1.6; u.vel.value.set(d[4], -d[3], d[5]); u.col.value.copy(lin(d[7])); u.al.value = d[8]; }
    u = put(R.mote, k.mote); if (u) { const d = k.mote; u.dim.value.set(d[1] * 1.7, d[1], 1, .8); u.vel.value.set(.08, d[3], -.05); u.box.value.set(20, 6, 20); u.up.value = 1.4; u.col.value.copy(lin(d[2])); u.al.value = .9; }
    u = put(R.bank, k.bank); if (u) { const d = k.bank; u.al.value = d[1] * (lvl === 1 ? .6 : 1); u.col.value.copy(lin(d[2])); u.y.value.set(d[3], d[4], d[5]); u.w.value = d[6]; }
    R.ray.visible = !!k.ray && Post.lvl > 0; if (k.ray) { R.ray.material.uniforms.al.value = k.ray[0] * 2.1; R.ray.material.uniforms.col.value.copy(lin(k.ray[1])); }
    R.ring.visible = !!(k.wet && k.drop && k.drop[6] !== 1); const b = U.i0 && (U.i0.was || U.i0); if (b) { const d = k.dim || 1, n = [b[0] * (.5 + d / 2), b[1] * d]; n.was = b; U.i0 = n; U.hemi.intensity = n[0]; U.sun.intensity = n[1]; }
    R.next = 2.5 + Math.random() * 3; R.flash = 0; R.last = FXU.uT.value;
  }
  function step(R, U) { // once for each picture drawn
    const k = R.k, dt = clamp(FXU.uT.value - (R.last || 0), 0, .1), W0 = FXU.uWx.value; R.last = FXU.uT.value; for (const q of [R.drop, R.mote, R.bank]) if (q.visible) q.material.uniforms.c0.value.set(Cam.x, Cam.y, Cam.z); if (R.ray.visible) R.ray.material.uniforms.asp.value = Cam.W / Math.max(1, Cam.H);
    if (k.bolt && dt) { R.next -= dt; if (R.next < 0) { R.next = k.bolt * (.6 + Math.random() * .9); strike1(R); } } if (R.flash > 0) R.flash = Math.max(0, R.flash - dt); const f = R.flash > 0 ? (R.flash > .34 ? 1 : R.flash > .27 ? .15 : .75 * R.flash / .27) : 0; W0.set(k.snow || 0, k.wet || 0, f * 1.5, 0);
    if (R.boltM) { R.boltM.visible = R.flash > .16 && f > .3; if (R.flash <= 0) { R.root.remove(R.boltM); R.boltM.geometry.dispose(); R.boltM = null; } }
    if (R.ring.visible && dt) { const tone = .16 * (k.wet || 0); R.sp.forEach((s, i) => { s.t += dt * 2.6; if (s.t > 1) { s.t = Math.random() * .25; s.x = Cam.x + (Math.random() - .5) * 15; s.z = Cam.z + (Math.random() - .5) * 15; s.y = R.scene === W.scene && W.g ? W.hold(s.x, s.z) : R.scene === Bt.scene ? 0 : -99; if (!(s.y > -50)) s.y = -99; } const r = .05 + s.t * .2; M0.makeScale(r, 1, r); M0.setPosition(s.x, s.y + .035, s.z); R.ring.setMatrixAt(i, M0); const c = tone * (1 - s.t) * (1 - s.t); R.ring.setColorAt(i, C0.setRGB(c, c * 1.1, c * 1.25)); }); R.ring.instanceMatrix.needsUpdate = true; R.ring.instanceColor.needsUpdate = true; }
    const quiet = Demo.on || Mode === 'title' || Clock.stopped, s = !quiet && Opt.wx !== 0 && k.snd || [0, 0]; if (Wx.s0 !== s[0] || Wx.s1 !== s[1]) { if (Snd.weather(s[0], s[1])) { Wx.s0 = s[0]; Wx.s1 = s[1]; } }
  }
  /* a forked stroke somewhere behind, a flicker over everything, and then the noise */
  function strike1(R) {
    const [bx, bz] = flat((Math.random() - .5) * 13, 4 + Math.random() * 3), x0 = Cam.x + bx, z0 = Cam.z + bz, p = [], ix = [], seg = (a, b, w) => { const o = p.length / 3, r = [RT * w, 0, -RT * w]; p.push(a[0] - r[0], a[1], a[2] - r[2], a[0] + r[0], a[1], a[2] + r[2], b[0] - r[0] * .8, b[1], b[2] - r[2] * .8, b[0] + r[0] * .8, b[1], b[2] + r[2] * .8); ix.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); }, run = (a, n, w, dy) => { for (let i = 0; i < n; i++) { const j = (Math.random() - .5) * 1.7, b = [a[0] + j * RT, a[1] - dy * (.7 + Math.random() * .6), a[2] - j * RT]; seg(a, b, w * (1 - i / n * .6)); if (w > .05 && Math.random() < .3) run(b, 4, w * .4, dy * .6); a = b; } };
    if (!calm && Opt.wx !== 1) { run([x0, Cam.y + 13, z0], 12, .07, 1.25); const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); g.setIndex(ix); R.boltM = new T3.Mesh(g, Wx.boltMat || (Wx.boltMat = (() => { const m = new T3.MeshBasicMaterial({ side: T3.DoubleSide }); m.color.setRGB(4, 4.4, 5.4); m.customProgramCacheKey = () => 'glow'; m.onBeforeCompile = MatG.onBeforeCompile; return m; })())); R.boltM.frustumCulled = false; R.root.add(R.boltM); R.flash = .42; }
    if (!Demo.on && Mode !== 'title') Snd.thunder(.35 + Math.random() * 1.1);
  }
  Wx.apply = apply; Wx.strike = s => { const R = Wx.list.get(s); if (R) strike1(R); }; Wx.refresh = () => { for (const [s, R] of Wx.list) apply(s, R.want || K.none); };

  /* ---------- where it is asked for ---------- */
  if (!Bot) {
    const b0 = W.build; W.build = (lv, ri) => { const r = b0(lv, ri); apply(W.scene, lv.n ? Wx.at(lv.n, ri, W.room.th) : mixW('glow', { mote: [24, .09, '#ffd87a', .1], bank: [9, .15, '#6a84c8', .05, 1.3, 0, .3] })); return r; };
    const a0 = Bt.arena; Bt.arena = (th, seed) => { a0(th, seed); const own = W.room && W.lv && th === (W.room.bth || W.room.th) && OUT(th); apply(Bt.scene, own ? Wx.at(W.lv.n, W.ri, OUT(W.room.th) ? W.room.th : th) : get(BY[th])); };
    const m0 = enterMini; enterMini = async (th, half) => { const r = await m0(th, half); const key = Object.keys(TH).find(k => TH[k] === th) || (W.room && W.room.th); apply(Mi.scene, W.lv ? Wx.at(W.lv.n, W.ri, key) : get(BY[key])); return r; };
    /* on the map every call has its own small sky */
    Wx.map = (scene, node, max) => {
      apply(scene, { bank: [8, .1, '#a8bce0', -.4, .7, 0, .35], ray: [.14, '#ffe0b0'], mote: [10, .05, '#fff0c0', .08] }); if (Wx.mapped) return; Wx.mapped = true; const g = quad(46, 7), cg = quad(9, 9);
      for (let n = 1; n <= 38; n++) { const th = LEVELS[n].rooms[0] && LEVELS[n].rooms[0].th, all = LEVELS[n].rooms.map((r, i) => Wx.name(n, i)).filter(k => k && K[k].drop), k = all[0] ? K[all.includes('storm') ? 'storm' : all[0]] : th === 'volcano' ? K.ash : th === 'kiln' || th === 'mine' ? K.smoke : th === 'dusk' ? K.rain : null; if (!k) continue; const p = node(n), G0 = new T3.Group(), mk = (geo, m, o, c) => { const q = new T3.Mesh(geo.clone(), m); q.geometry.instanceCount = c; q.frustumCulled = false; q.renderOrder = o; G0.add(q); return m.uniforms; };
        if (k.drop) { const d = k.drop, u = mk(g, dropMat(false), 6, d[6] === 1 ? 34 : 46); u.box.value.set(1.5, 2.1, 1.5); u.c0.value.set(p[0] - .5, p[1], p[2] - .5); u.up.value = 1.05; u.vel.value.set(d[4] * .14, -d[3] * .32, d[5] * .14); u.dim.value.set(d[6] ? .06 : .16, .02, d[6] ? 1 : 0, d[9] * .3); u.col.value.copy(lin(d[7])); u.al.value = Math.min(.95, d[8] * 1.9); }
        if (k.drop && k !== K.ash) { const a = LIVE.clouds({ n: 1, w: .01, c: k.snow ? '#ffffff' : k.bolt ? '#7480a0' : '#b4bfd4' }); a.o.children[0].position.set(0, 0, 0); a.o.children[0].scale.setScalar(.95); a.o.position.set(p[0] - .5, p[1] + 2.15, p[2] - .5); a.o.userData.y = a.o.position.y; G0.add(a.o); G0.userData.puff = a.o; } else { const c = mk(cg, bankMat(), 7, 9); c.box.value.set(2.5, 1, 2.5); c.c0.value.set(p[0] - .5, p[1] + 2.9, p[2] - .5); c.y.value.set(0, .5, k === K.smoke || k === K.ash ? .3 : 0); c.w.value = .05; c.big.value = .3; c.col.value.copy(lin(k.snow ? '#e4ecfa' : k.bolt && k.wet ? '#6a7694' : k.bank[2])); c.al.value = 1.2; } G0.userData.at = p; G0.visible = false; scene.add(G0); (Wx.local = Wx.local || []).push(G0); }
      const U = scene.userData, p0 = U.prep; U.prep = (...a) => { const on = Opt.wx !== 0 && Post.lvl > 0; for (const g of Wx.local) g.visible = on && Math.abs(g.userData.at[0] - Cam.x) + Math.abs(g.userData.at[2] - Cam.z) < 26; if (on) for (const g of Wx.local) if (g.userData.puff) { const q = g.userData.puff, w = FXU.uT.value * .5 + g.userData.at[0]; q.position.y = q.userData.y + Math.sin(w) * .07; } p0(...a); }; };
  }
}
