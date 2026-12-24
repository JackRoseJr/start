/* Photo surfaces: puts photographed stone, sand, brick, wood and metal on any MeshStandardMaterial without needing texture coordinates,
   plus moving sunlight for things under water and shafts of light for the water itself. Produced by Jack Orville Rose Jr.
   photo(material, 'rock', { scale, mix, nor, rough, own, caustic }) returns the material. `own: true` fixes the picture to a moving object. */
import * as THREE from 'three';
const base = new URL('./surf/', import.meta.url).href, L = new THREE.TextureLoader(), C = {};
export const photoTime = { value: 0 };
export function surf(n) { return C[n] || (C[n] = ['_c', '_n'].map((k, i) => { const t = L.load(base + n + k + '.webp'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 6; if (!i) t.colorSpace = THREE.SRGBColorSpace; return t; })); }
const CAUS = `float phH(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float phN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(phH(i),phH(i+vec2(1,0)),f.x),mix(phH(i+vec2(0,1)),phH(i+vec2(1,1)),f.x),f.y);}
float phCau(vec2 p,float t){vec2 w=vec2(phN(p*.7+t*.22),phN(p*.7+7.-t*.19))*1.5;float a=1.-abs(phN(p+w+t*.13)*2.-1.),b=1.-abs(phN(p*1.37-w+11.-t*.17)*2.-1.);return pow(a*b,5.)*2.2;}`;
export { CAUS };
export function photo(m, name, o = {}) {
  o = { scale: .25, mix: 1, nor: 1, rough: .35, own: false, caustic: 0, sun: null, hue: .3, ...o }; const [c, n] = surf(name), was = m.onBeforeCompile, key = [name, o.scale, o.mix, o.nor, o.rough, o.own, o.caustic, o.hue, was && was.toString().length].join();
  const U = m.userData.photo = { phC: { value: c }, phNm: { value: n }, phT: photoTime, phS: { value: o.scale }, phSun: { value: new THREE.Color(o.sun == null ? 0xdffcf4 : o.sun) }, phK: { value: o.caustic } };
  m.onBeforeCompile = (s, r) => { was && was.call(m, s, r); Object.assign(s.uniforms, U);
    s.vertexShader = 'varying vec3 vPhP,vPhN,vPhW;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
{vec4 phQ=vec4(transformed,1.);vec3 phM=normal;
#ifdef USE_INSTANCING
phQ=instanceMatrix*phQ;phM=mat3(instanceMatrix)*phM;
#endif
vPhW=(modelMatrix*phQ).xyz;vPhN=normalize(mat3(modelMatrix)*phM);${o.own ? 'vec3 phZ=vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));\n#ifdef USE_INSTANCING\nphZ*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));\n#endif\nvPhP=position*phZ;\n#ifdef USE_INSTANCING\nvPhP+=instanceMatrix[3].xyz;\n#endif\n' : 'vPhP=vPhW;'}}`);
    if (o.own) s.vertexShader = s.vertexShader.replace('varying vec3 vPhP', 'varying vec3 vPhO;varying vec3 vPhP').replace('vPhP=position*phZ;\n#ifdef USE_INSTANCING\nvPhP+=instanceMatrix[3].xyz;\n#endif\n', 'vPhP=position*phZ;vPhO=normal;');
    s.fragmentShader = `varying vec3 vPhP,vPhN,vPhW;${o.own ? 'varying vec3 vPhO;' : ''}uniform sampler2D phC,phNm;uniform float phT,phS,phK;uniform vec3 phSun;vec3 phWt;${CAUS}\n` + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
{phWt=pow(abs(normalize(${o.own ? 'vPhO' : 'vPhN'})),vec3(4.));phWt/=phWt.x+phWt.y+phWt.z;vec3 q=vPhP*phS;vec3 t=texture2D(phC,q.zy).rgb*phWt.x+texture2D(phC,q.xz).rgb*phWt.y+texture2D(phC,q.xy).rgb*phWt.z;vec3 f=texture2D(phC,q.xz*.137+.31,1.).rgb;vec3 av=max(texture2D(phC,vec2(.5),9.).rgb,vec3(.004));av=mix(av,vec3(dot(av,vec3(.3,.59,.11))),${(+o.hue).toFixed(3)});t=t/av*mix(vec3(1.),f/av,.35);diffuseColor.rgb*=mix(vec3(1.),clamp(t,0.,3.),${(+o.mix).toFixed(3)});}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n{float l=dot(texture2D(phC,vPhP.xz*phS).rgb+texture2D(phC,vPhP.zy*phS).rgb,vec3(.16));roughnessFactor=clamp(roughnessFactor*(1.+(.5-l)*${(+o.rough).toFixed(3)}),.04,1.);}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${o.nor ? `{vec3 q=vPhP*phS,a=texture2D(phNm,q.zy).xyz*2.-1.,b=texture2D(phNm,q.xz).xyz*2.-1.,c=texture2D(phNm,q.xy).xyz*2.-1.;vec3 d=vec3(0.,a.y,a.x)*phWt.x+vec3(b.x,0.,b.y)*phWt.y+vec3(c.x,c.y,0.)*phWt.z;normal=normalize(normal+(viewMatrix*vec4(d,0.)).xyz*${(+o.nor).toFixed(3)});}` : ''}`)
      .replace('#include <opaque_fragment>', `${o.caustic ? 'outgoingLight+=diffuseColor.rgb*phSun*phK*phCau(vPhW.xz*.36+vPhW.y*vec2(.11,.07),phT)*smoothstep(-.15,.8,vPhN.y);' : ''}\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => key; m.needsUpdate = true; return m;
}
/* shafts of light through water or fog: a picture in front of the camera that marches along each line of sight */
export function shafts({ color = 0xcffff4, dir = [.35, 1, .2], power = .5, size = .16, far = 60, speed = .25, steps = 14 } = {}) {
  const m = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false, uniforms: { c: { value: new THREE.Color(color) }, s: { value: new THREE.Vector3(...dir).normalize() }, k: { value: power }, z: { value: size }, f: { value: far }, t: photoTime, v: { value: speed }, iv: { value: new THREE.Matrix4() }, ip: { value: new THREE.Matrix4() }, cp: { value: new THREE.Vector3() }, top: { value: 1e4 } },
    vertexShader: 'varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `${CAUS}uniform vec3 c,s,cp;uniform float k,z,f,t,v;uniform mat4 iv,ip;varying vec2 u;void main(){vec4 q=ip*vec4(u,1.,1.);vec3 d=normalize((iv*vec4(q.xyz/q.w,0.)).xyz),a=normalize(cross(s,vec3(0.,0.,1.))),b=cross(s,a);float o=0.,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));for(int i=0;i<${steps};i++){float e=(float(i)+j)/${steps}.;e*=e;vec3 p=cp+d*e*f;vec2 w=vec2(dot(p,a),dot(p,b))*z;float n=phN(w+t*v*.3)*phN(w*2.3-t*v*.5);o+=smoothstep(.2,.62,n)*exp(-e*2.4)*(.4+e);}float g=pow(max(dot(d,s)*.5+.5,0.),2.2);gl_FragColor=vec4(c*o/${steps}.*k*(.18+g*1.6),1.);}` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = 999; q.onBeforeRender = (r, sc, cam) => { m.uniforms.iv.value.copy(cam.matrixWorld); m.uniforms.ip.value.copy(cam.projectionMatrixInverse); m.uniforms.cp.value.setFromMatrixPosition(cam.matrixWorld); }; q.power = m.uniforms.k; q.color = m.uniforms.c.value; return q;
}
