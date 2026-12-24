// Renderer, sky light, atmosphere, weather-aware materials and post-processing.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

const TL = new THREE.TextureLoader();
// uniforms shared by every material in the world
export const G = {
  uTime: { value: 0 }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uFogSun: { value: new THREE.Color(0, 0, 0) },
  uWet: { value: 0 }, uSnow: { value: 0 }, uNoise: { value: null }, uWind: { value: .5 }, uRipple: { value: null }, uFogH: { value: .0 }, uNight: { value: 0 }, loading: []
};

// atmosphere: distance haze that thickens low down and glows towards the sun
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFogV;\n#endif';
THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\n vFogV = mvPosition.xyz;\n#endif';
THREE.ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG
 uniform vec3 fogColor; varying vec3 vFogV; uniform vec3 uSunDir; uniform vec3 uFogSun; uniform float uFogH;
 #ifdef FOG_EXP2
 uniform float fogDensity;
 #else
 uniform float fogNear; uniform float fogFar;
 #endif
#endif`;
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
 { float d_ = length( vFogV ); vec3 dir_ = inverseTransformDirection( vFogV / max( d_, .001 ), viewMatrix );
 #ifdef FOG_EXP2
 float low_ = exp( - max( cameraPosition.y + dir_.y * d_, 0. ) * uFogH );
 float f_ = 1. - exp( - pow( d_ * fogDensity * mix( .55, 1., low_ ), 1.25 ) );
 #else
 float f_ = smoothstep( fogNear, fogFar, d_ );
 #endif
 float s_ = pow( max( dot( dir_, uSunDir ), 0. ), 5. );
 gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor + uFogSun * s_, f_ ); }
#endif`;

const PACKED = /* normal in rg, roughness in b */ `
#ifdef USE_NORMALMAP_TANGENTSPACE
 vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz; mapN.xy = mapN.xy * 2. - 1.; mapN.xy *= normalScale; mapN.z = sqrt( max( 1. - dot( mapN.xy, mapN.xy ), .04 ) );
 normal = normalize( tbn * mapN );
#endif`;

// relief: march the height map along the view ray so joints and courses have real depth
const POM = `vec2 pUv = vMapUv; float pAO = 1.; {
  vec3 N_ = normalize( vNormal ), q0 = dFdx( - vViewPosition ), q1 = dFdy( - vViewPosition ), V_ = normalize( - vViewPosition ); vec2 s0 = dFdx( vMapUv ), s1 = dFdy( vMapUv ); float dist = length( vViewPosition ), fade = smoothstep( 24., 9., dist );
  if ( fade > .01 ) { vec3 a = cross( q1, N_ ), b = cross( N_, q0 ); float det = dot( q0, a ); vec3 gu = ( a * s0.x + b * s1.x ) / det, gv = ( a * s0.y + b * s1.y ) / det; float ct = max( - dot( V_, N_ ), .22 ); vec3 off = ( V_ + N_ * ct ) / ct * uPom * fade; vec2 dU = vec2( dot( gu, off ), dot( gv, off ) ); float n = mix( 20., 9., ct ), st = 1. / n, k = 0., h = 0., ph = 0.; 
    for ( int i = 0; i < 20; i ++ ) { h = 1. - textureGrad( uHgt, vMapUv + dU * k, s0, s1 ).r; if ( h <= k || k > 1. ) break; ph = h - k; k += st; } float o = k - h; k -= st * clamp( o / max( o + ph, 1e-4 ), 0., 1. ); pUv = vMapUv + dU * k; pAO = mix( 1., 1. - .55 * k, fade ); } }`;
// rooms behind window panes: ray-box interior, curtains, lamps, shop shelves. colour = ( seed, 0 dark | .5 lit | 1 shop, pane rows )
const ROOM = `{ vec2 lu = vGu; vec3 N_ = normalize( vNormal ), q0 = dFdx( - vViewPosition ), q1 = dFdy( - vViewPosition ), V_ = normalize( - vViewPosition ); vec2 s0 = dFdx( lu ), s1 = dFdy( lu ); vec3 a = cross( q1, N_ ), b = cross( N_, q0 ); float det = dot( q0, a ); vec3 gu = ( a * s0.x + b * s1.x ) / det, gv = ( a * s0.y + b * s1.y ) / det; float w = 1. / length( gu ), h = 1. / length( gv );
  vec3 rd = vec3( dot( V_, gu ) * w, dot( V_, gv ) * h, max( - dot( V_, N_ ), .05 ) ); float sd = floor( vColor.r * 997. + .5 ), shop = step( .75, vColor.g ), lit = step( .25, vColor.g ) ; vec3 p0 = vec3( lu.x * w, lu.y * h, 0. );
  #define H1( k ) fract( sin( sd * 12.9898 + k * 78.233 ) * 43758.5453 )
  float mx = mix( .5 + H1( 1. ), .05, shop ), D = mix( 2.6 + 1.8 * H1( 2. ), 1.5, shop ), lo = mix( - .85, - .1, shop ), hi = h + .45; vec3 t3 = vec3( ( ( rd.x > 0. ? w + mx : - mx ) - p0.x ) / rd.x, ( ( rd.y > 0. ? hi : lo ) - p0.y ) / rd.y, D / rd.z ); float t = min( t3.x, min( t3.y, t3.z ) ); vec3 p = p0 + rd * t;
  vec3 wallC = mix( vec3( .46, .40, .31 ), mix( vec3( .30, .36, .36 ), vec3( .50, .34, .26 ), H1( 3. ) ), H1( 4. ) ), c;
  if ( t == t3.z ) { c = wallC; vec2 q = vec2( ( p.x + mx ) / ( w + 2. * mx ), ( p.y - lo ) / ( hi - lo ) );
    if ( shop > .5 ) { float row = floor( p.y / .42 ), fy = fract( p.y / .42 ), ix = floor( p.x / .13 ), n = fract( sin( ix * 41.3 + row * 17.1 + sd ) * 4375.5 ); c = mix( vec3( .24, .16, .10 ), .5 + .45 * cos( 6.28 * ( n * 1.7 + vec3( .02, .22, .45 ) ) ) * vec3( .8, .65, .5 ), step( fy, .30 + .45 * n ) * step( .08, fract( p.x / .13 ) ) * step( .1, fy ) ); c *= .34 + .3 * smoothstep( 0., .1, fy ); }
    else { float f0 = .18 + .5 * H1( 5. ); if ( abs( q.x - f0 ) < .07 && abs( q.y - .60 ) < .085 ) c = mix( vec3( .10, .07, .05 ), .35 + .3 * cos( vec3( 0., 1., 2.2 ) + sd + q.x * 26. ), step( abs( q.x - f0 ), .055 ) * step( abs( q.y - .60 ), .068 ) ); float f1 = .85 - .45 * H1( 6. ); if ( abs( q.x - f1 ) < .13 && q.y < .55 ) { c = vec3( .17, .10, .06 ) * ( .8 + .4 * step( .5, fract( q.y * 9. ) ) ); } if ( abs( q.x - .5 + .3 * H1( 7. ) ) < .17 && q.y < .28 ) c = mix( vec3( .32, .16, .12 ), vec3( .16, .24, .26 ), H1( 8. ) ); } }
  else if ( t == t3.x ) c = wallC * .72; else c = rd.y > 0. ? vec3( .62, .60, .55 ) : vec3( .24, .15, .09 ) * ( .85 + .3 * step( .5, fract( p.x * 6. ) ) );
  float day = exp( - p.z * .62 ) * .85 + .10; vec3 lamp = vec3( w * .5 + ( H1( 9. ) - .5 ) * w, h * .72, D * .6 ); float ld = distance( p, lamp ); vec3 em = c * lit * vec3( 1.25, .74, .36 ) * ( .35 + 1.5 / ( 1. + ld * ld * 1.4 ) ) * mix( 1., 1.5, shop ); c *= day * .40;
  vec3 pc = p0 + rd * ( .10 / rd.z ); float op = .10 + .24 * H1( 10. ), xx = pc.x / w; float cur = ( 1. - shop ) * step( .22, H1( 11. ) ) * ( step( xx, op ) + step( 1. - op, xx ) ); float fold = .55 + .45 * sin( pc.x * 95. + sin( pc.y * 3. + sd ) * 1.3 ); vec3 cc = mix( vec3( .66, .62, .54 ), mix( vec3( .42, .20, .16 ), vec3( .27, .35, .38 ), step( .5, H1( 12. ) ) ), step( .55, H1( 13. ) ) ); 
  c = mix( c, cc * ( .16 + .36 * fold ), cur ); em = mix( em, em * .0 + cc * lit * vec3( .75, .42, .2 ) * ( .25 + .5 * fold ) , cur );
  float net = ( 1. - shop ) * step( .62, H1( 14. ) ) * step( pc.y, h * .5 ) * ( 1. - cur ); c = mix( c, vec3( .40, .40, .38 ) * ( .75 + .25 * sin( pc.x * 60. ) ), net * .62 ); em *= 1. - .35 * net; float bl = ( 1. - shop ) * step( .86, H1( 15. ) ) * step( h * ( .45 + .4 * H1( 16. ) ), pc.y ); c = mix( c, vec3( .42, .385, .30 ), bl ); 
  diffuseColor.rgb = c; rEm = em; vec2 pi = floor( lu * vec2( 2., max( 1., vColor.b * 4. ) ) ); pTilt = vec3( fract( sin( dot( pi + sd, vec2( 12.99, 78.2 ) ) ) * 43758.5 ) - .5, fract( sin( dot( pi + sd, vec2( 39.3, 11.1 ) ) ) * 43758.5 ) - .5, 0. ) * .035; }`;

/** Hooks a material into fog, wetness, snow and wind. kind: 'ground' | 'wall' | 'leaf' | 'grass' | 'plain' */
export function patch(m, kind = 'wall') {
  const prev = m.onBeforeCompile, prevKey = m.customProgramCacheKey ? m.customProgramCacheKey() : '';
  const pom = m.userData.pom, gr = kind === 'ground' || kind === 'both', wl = kind === 'wall' || kind === 'both', world = gr || wl, leafy = kind === 'leaf' || kind === 'grass';
  m.onBeforeCompile = (s, r) => {
    if (prev) prev.call(m, s, r);
    Object.assign(s.uniforms, { uSunDir: G.uSunDir, uFogSun: G.uFogSun, uFogH: G.uFogH });
    if (kind === 'glass') { s.uniforms.uNoise = G.uNoise; s.vertexShader = 'varying vec2 vGu; varying vec3 vWp;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vGu = uv; vWp = ( modelMatrix * vec4( transformed, 1. ) ).xyz;'); s.fragmentShader = 'varying vec2 vGu; varying vec3 vWp; uniform sampler2D uNoise;\n' + s.fragmentShader.replace('#include <map_fragment>', 'vec3 rEm = vec3( 0. ), pTilt = vec3( 0. );\n' + ROOM).replace('#include <color_fragment>', '').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance = rEm;').replace('#include <clearcoat_normal_fragment_begin>', '#include <clearcoat_normal_fragment_begin>\n { vec3 nz = texture2D( uNoise, vWp.xy * .55 + vWp.zx * .55 ).rgb - .5; clearcoatNormal = normalize( clearcoatNormal + pTilt + ( nz.g * .07 + nz.b * .05 ) * vec3( 1., .6, 0. ) ); }'); return; }
    if (kind === 'plain') return;
    if (pom) { s.uniforms.uHgt = { value: pom.h }; s.uniforms.uPom = { value: pom.d }; }
    Object.assign(s.uniforms, { uTime: G.uTime, uWet: G.uWet, uSnow: G.uSnow, uNoise: G.uNoise, uWind: G.uWind, uRipple: G.uRipple });
    s.vertexShader = 'varying vec3 vWp; varying vec3 vWn; uniform float uTime, uWind;\n' + s.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (leafy ? `
        { vec4 w0 = vec4( position, 1. );
        #ifdef USE_INSTANCING
          w0 = instanceMatrix * w0;
        #endif
          w0 = modelMatrix * w0; float bend = ${kind === 'grass' ? 'uv.y * uv.y * .16' : 'min( position.y * position.y * .0016, .22 )'} * uWind;
          float g1 = sin( uTime * 1.3 + w0.x * .22 + w0.z * .17 ) + .5 * sin( uTime * 2.9 + w0.x * .6 );
          transformed.x += bend * g1; transformed.z += bend * .6 * cos( uTime * 1.1 + w0.z * .3 );
          ${kind === 'leaf' ? 'transformed += .022 * uWind * sin( uTime * 5.5 + position.yzx * 7. + w0.x ) * step( .001, color.r );' : ''} }` : ''))
      .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 w_ = vec4( transformed, 1. ); vec3 n_ = objectNormal;
        #ifdef USE_INSTANCING
          w_ = instanceMatrix * w_; n_ = mat3( instanceMatrix ) * n_;
        #endif
          vWp = ( modelMatrix * w_ ).xyz; vWn = normalize( mat3( modelMatrix ) * n_ ); }`);
    let f = 'varying vec3 vWp; varying vec3 vWn; uniform float uTime, uWet, uSnow; uniform sampler2D uNoise, uRipple;\n' + s.fragmentShader;
    if (pom && G.relief) f = 'uniform sampler2D uHgt; uniform float uPom;\n' + f.replace('#include <map_fragment>', POM + '\n' + THREE.ShaderChunk.map_fragment.replace('vMapUv', 'pUv') + '\n diffuseColor.rgb *= pAO;');
    const nuv = pom && G.relief ? 'pUv' : 'vNormalMapUv';
    if (m.userData.packed) f = f.replace('#include <normal_fragment_maps>', PACKED.replace('vNormalMapUv', nuv)).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor *= texture2D( normalMap, ' + nuv + ' ).b;');
    f = f.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { vec3 upV = normalize( ( viewMatrix * vec4( 0., 1., 0., 0. ) ).xyz ); vec3 nW = inverseTransformDirection( normal, viewMatrix );
        vec2 wuv = abs( vWn.y ) > .6 ? vWp.xz : vec2( vWp.x * vWn.z - vWp.z * vWn.x, vWp.y ); vec3 nz = texture2D( uNoise, wuv * .017 ).rgb; vec3 nf = texture2D( uNoise, wuv * .11 ).rgb;
        ${world ? 'diffuseColor.rgb *= .80 + .40 * nz.b;' : ''}
        ${wl ? 'float vert_ = 1. - smoothstep( .3, .6, abs( vWn.y ) ); float drip = texture2D( uNoise, vec2( wuv.x * .31, wuv.y * .022 ) ).g; diffuseColor.rgb *= mix( vec3( 1. ), vec3( .70, .675, .61 ), smoothstep( .50, .74, drip * .6 + nf.g * .4 ) * ' + (m.userData.clean ? '.16' : '.60') + ' * vert_ ); diffuseColor.rgb *= mix( vec3( 1. ), vec3( .86, .86, .80 ), smoothstep( .5, .75, nz.g ) * .5 );' : ''}
        if ( uWet > 0. ) {
          diffuseColor.rgb *= mix( 1., ${gr ? '.50' : '.72'}, uWet ); roughnessFactor = mix( roughnessFactor, roughnessFactor * ${gr ? '.34' : '.62'}, uWet );
          ${gr ? `float pud = smoothstep( .50, .60, nz.g * .5 + nz.b * .5 + ( nf.g - .5 ) * .12 ) * uWet * smoothstep( .8, .95, vWn.y );
          vec2 rp = ( texture2D( uRipple, vWp.xz * .9 + uTime * vec2( .05, .09 ) ).xy + texture2D( uRipple, vWp.xz * 1.3 - uTime * vec2( .08, .03 ) ).xy - 1. );
          normal = normalize( mix( normal, upV + ( viewMatrix * vec4( rp.x, 0., rp.y, 0. ) ).xyz * .10, pud * .96 ) ); roughnessFactor = mix( roughnessFactor, .035, pud ); diffuseColor.rgb *= mix( 1., .45, pud );` : ''}
        }
        if ( uSnow > 0. ) {
          float sn = smoothstep( ${gr ? '.22, 1.02' : '.30, .60'}, nW.y * .75 + vWn.y * .25 + ( nf.g - .5 ) * ${m.userData.trodden ? '.55' : '.8'} ${gr && m.userData.trodden ? '- .20 - .16 * smoothstep( .3, .7, nz.g )' : ''} ) * uSnow;
          diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .80, .83, .88 ) * ( .93 + .14 * nf.r ), sn ); roughnessFactor = mix( roughnessFactor, .62 + .2 * nf.g, sn ); normal = normalize( mix( normal, normalize( ( viewMatrix * vec4( vWn, 0. ) ).xyz * ( gl_FrontFacing ? 1. : -1. ) ), sn * .55 ) );
        } }`);
    if (leafy) f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
      { float back = pow( clamp( dot( normalize( vViewPosition ), - directionalLights[ 0 ].direction ), 0., 1. ), 3. ); float tr = .30 * clamp( - dot( normal, directionalLights[ 0 ].direction ) * .5 + .5, 0., 1. ) + .55 * back;
        float sh = 1.;
        #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
        sh = receiveShadow ? getShadow( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, directionalLightShadows[ 0 ].shadowIntensity, directionalLightShadows[ 0 ].shadowBias, directionalLightShadows[ 0 ].shadowRadius, vDirectionalShadowCoord[ 0 ] ) : 1.;
        #endif
        reflectedLight.directDiffuse += directionalLights[ 0 ].color * diffuseColor.rgb * vec3( 1.05, 1.1, .55 ) * tr * ( .25 + .75 * sh ) * RECIPROCAL_PI; }
      #endif`);
    s.fragmentShader = f;
  };
  const key = () => kind + (pom && G.relief ? 'r' : '') + (m.userData.packed ? 'p' : '') + (m.userData.trodden ? 't' : '') + (m.userData.clean ? 'c' : '') + prevKey;
  m.customProgramCacheKey = key;
  return m;
}

export function loadTex(url, { srgb = false, rep = 0, aniso = 8 } = {}) {
  let ok; G.loading.push(new Promise(r => ok = r)); const t = TL.load(url, ok, undefined, ok); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep, rep); t.anisotropy = aniso; return t;
}

/** Decodes the log-encoded sky photo to linear light and wraps it as a dome plus image-based lighting. */
export class Sky {
  constructor(renderer, scene) {
    this.r = renderer; this.scene = scene; this.pm = new THREE.PMREMGenerator(renderer);
    this.u = { map: { value: null }, uSunDir: G.uSunDir, uSunCol: { value: new THREE.Color() }, uGround: { value: new THREE.Color() }, uRot: { value: 0 }, uGain: { value: 1 }, uHaze: { value: new THREE.Color() }, uDisc: { value: 1 } };
    const mat = new THREE.ShaderMaterial({ uniforms: this.u, side: THREE.BackSide, depthWrite: false, fog: false,
      vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4( mat3( modelViewMatrix ) ) * vec4( position, 1. ); gl_Position = p.xyww; }',
      fragmentShader: `varying vec3 d; uniform sampler2D map; uniform vec3 uSunDir, uSunCol, uGround, uHaze; uniform float uRot, uGain, uDisc;
        void main(){ vec3 v = normalize( d ); float a = atan( v.x, v.z ) / 6.2831853 + .5 + uRot; float e = asin( clamp( v.y, 0., 1. ) ) / 1.5707963;
        vec2 uv = vec2( a, .004 + e * .99 ); vec2 dx = dFdx( uv ), dy = dFdy( uv ); dx.x -= floor( dx.x + .5 ); dy.x -= floor( dy.x + .5 );
        vec3 c = ( exp2( textureGrad( map, uv, dx, dy ).rgb * log2( 257. ) ) - 1. ) / 8. * uGain;
        float s = max( dot( v, uSunDir ), 0. ); c = mix( c, uHaze + uSunCol * .02 * pow( s, 8. ), exp( - max( v.y, 0. ) * 16. ) * .75 );
        c += uSunCol * ( smoothstep( .99994, .99998, s ) * 60. * uDisc + pow( s, 2600. ) * 3.2 * uDisc + pow( s, 260. ) * .42 * uDisc + pow( s, 40. ) * .12 + pow( s, 9. ) * .035 );
        if ( v.y < 0. ) c = mix( c, uGround, smoothstep( 0., - .06, v.y ) );
        gl_FragColor = vec4( c, 1. ); 
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }` });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(2200, 48, 32), mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = -10;
    
    scene.add(this.mesh);
  }
  async set(o) {
    const t = await TL.loadAsync(o.map); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8;
    this.u.map.value?.dispose(); const u = this.u; u.map.value = t; u.uRot.value = o.rot || 0; u.uGain.value = o.gain || 1; u.uGround.value.set(o.ground); u.uSunCol.value.set(o.sun).multiplyScalar(o.sunI / 4); u.uHaze.value.set(o.fog).multiplyScalar(o.fogGain || 1); u.uDisc.value = o.disc ?? 1;
    const s = new THREE.Scene(), m = this.mesh.clone(); m.position.set(0, 0, 0); m.scale.setScalar(.001); const d0 = u.uDisc.value; u.uDisc.value = 0; s.add(m); this.rt?.dispose(); this.rt = this.pm.fromScene(s, 0, .1, 10); u.uDisc.value = d0; u.uGain.value = (o.gain || 1) * (o.show ?? .6); u.uHaze.value.multiplyScalar(.82);
    this.scene.environment = this.rt.texture; this.scene.environmentIntensity = ( o.env || 1 ) * 1.25;
  }
}

const Grade = {
  uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uSpeed: { value: 0 }, uVig: { value: .28 }, uRes: { value: new THREE.Vector2(1, 1) }, uWarm: { value: new THREE.Vector3(1, 1, 1) }, uSat: { value: 1.2 }, uFade: { value: 0 } },
  vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4( position.xy, 0., 1. ); }',
  fragmentShader: `varying vec2 v; uniform sampler2D tDiffuse; uniform float uT, uSpeed, uVig, uSat, uFade; uniform vec2 uRes; uniform vec3 uWarm;
    float h( vec2 p ){ return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
    void main(){ vec2 c = v - .5; float r2 = dot( c, c ); vec3 a = vec3( 0. );
      if ( uSpeed > .01 ) { float j = h( v * uRes + uT ); for ( int i = 0; i < 6; i++ ) { float k = ( float( i ) + j ) / 6.; a += texture2D( tDiffuse, .5 + c * ( 1. - uSpeed * r2 * k * .16 ) ).rgb; } a /= 6.; } else a = texture2D( tDiffuse, v ).rgb;
      vec2 px = 1. / uRes; vec3 b = ( texture2D( tDiffuse, v + vec2( px.x, 0. ) ).rgb + texture2D( tDiffuse, v - vec2( px.x, 0. ) ).rgb + texture2D( tDiffuse, v + vec2( 0., px.y ) ).rgb + texture2D( tDiffuse, v - vec2( 0., px.y ) ).rgb ) * .25; a += clamp( a - b, -.08, .08 ) * .35;
      a *= uWarm; float l = dot( a, vec3( .2126, .7152, .0722 ) ); a = mix( vec3( l ), a, uSat ); a = pow( max( a, 0. ), vec3( 1.06 ) ); a = mix( a, a * a * ( 3. - 2. * a ), .55 );
      a *= 1. - uVig * smoothstep( .12, .62, r2 ); a += ( h( v * uRes + fract( uT ) * 61. ) - .5 ) * .016; gl_FragColor = vec4( a * ( 1. - uFade ), 1. ); }`
};

export class Engine {
  constructor(canvas) {
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    r.toneMapping = THREE.AgXToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.info.autoReset = false;
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(52, 1, .12, 2600); this.sky = new Sky(r, this.scene);
    const sun = this.sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.bias = -.0005; sun.shadow.normalBias = .085; sun.shadow.radius = 2.2; this.scene.add(sun, sun.target);
    this.pool = Array.from({ length: 5 }, () => { const l = new THREE.PointLight('#ffb46a', 0, 17, 1.7); l.visible = false; this.scene.add(l); return l; }); G.uNoise.value = loadTex('assets/noise.jpg'); G.uRipple.value = loadTex('assets/ripple.jpg');
    this.q = { name: 'high', scale: 1, ao: true, bloom: true, shadow: 2048, range: 46, msaa: 4, density: 1, k4: false };
  }
  quality(name) {
    const P = { low: { ao: false, bloom: false, shadow: 1024, range: 34, msaa: 0, density: .45, max: 1.0 }, medium: { ao: false, bloom: true, shadow: 2048, range: 40, msaa: 2, density: .75, max: 1.25 }, high: { ao: true, bloom: true, shadow: 4096, range: 48, msaa: 4, density: .85, max: 2 }, ultra: { ao: true, bloom: true, shadow: 4096, range: 48, msaa: 4, density: 1.35, k4: true, max: 4 } };
    this.q = { name, scale: 1, k4: false, ...P[name] }; const rel = name === 'high' || name === 'ultra'; if (G.relief !== undefined && G.relief !== rel) this.scene.traverse(o => { if (o.material) o.material.needsUpdate = true; }); G.relief = rel; const s = this.sun.shadow; s.mapSize.set(this.q.shadow, this.q.shadow); s.map?.dispose(); s.map = null; const R = this.q.range; Object.assign(s.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: 260 }); s.camera.updateProjectionMatrix(); this.build();
  }
  build() {
    this.composer?.dispose(); const w = innerWidth, h = innerHeight, r = this.renderer;
    const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: this.q.msaa }); const c = this.composer = new EffectComposer(r, rt);
    c.addPass(new RenderPass(this.scene, this.camera));
    if (this.q.ao) { const a = this.ao = new GTAOPass(this.scene, this.camera, w, h); a.updateGtaoMaterial({ radius: .8, distanceExponent: 1.5, thickness: 1.2, scale: 1.15, samples: 12, distanceFallOff: 1, screenSpaceRadius: false }); a.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, radiusExponent: 1.4, rings: 2, samples: 12 }); a.blendIntensity = .9; const ov = a._overrideVisibility.bind(a); a._overrideVisibility = () => { ov(); this.scene.traverse(o => { if (o.isMesh && o.visible && (o.material.alphaTest > 0 || o.material.transparent || o.userData.noAO)) { a._visibilityCache.push(o); o.visible = false; } }); }; c.addPass(a); }
    if (this.q.bloom) c.addPass(this.bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), .10, .6, 2.2));
    c.addPass(new OutputPass()); const old = this.grade?.uniforms; this.grade = new ShaderPass(Grade); if (old) for (const k of ['uWarm', 'uSat', 'uVig']) this.grade.uniforms[k].value = old[k].value; c.addPass(this.grade); this.resize();
  }
  resize() {
    const w = innerWidth, h = innerHeight; let pr = Math.min(devicePixelRatio || 1, this.q.max) * this.q.scale; if (this.q.k4) pr = 3840 / Math.max(w, h) * this.q.scale; this.pr = pr;
    this.renderer.setPixelRatio(pr); this.renderer.setSize(w, h, false); this.composer.setPixelRatio(pr); this.composer.setSize(w, h); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.grade.uniforms.uRes.value.set(w * pr, h * pr);
  }
  async mood(o) {
    G.uSunDir.value.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - o.el), THREE.MathUtils.degToRad(o.az)); G.uFogSun.value.set(o.sun).multiplyScalar(o.fogSun ?? .22); G.uFogH.value = o.fogH ?? .02; G.uWet.value = o.wet || 0; G.uSnow.value = o.snow || 0; G.uWind.value = o.wind ?? .6; G.uNight.value = o.night || 0;
    await this.sky.set(o); this.scene.fog = new THREE.FogExp2(new THREE.Color(o.fog).multiplyScalar(o.fogGain || 1), o.density); this.sun.color.set(o.sun); this.sun.intensity = o.sunI; this.renderer.toneMappingExposure = ( o.exposure || 1 ) * 1.42; const g = this.grade.uniforms; g.uWarm.value.fromArray(o.warm || [1, 1, 1]); g.uSat.value = ( o.sat || 1.08 ) * .98; g.uVig.value = o.vig ?? .28;
  }
  /** keep the shadow map centred on the action, snapped to texels so edges do not crawl */
  follow(p, f) {
    const R = this.q.range, S = this.q.shadow, d = G.uSunDir.value; const c = new THREE.Vector3(p.x + f.x * R * .62, p.y, p.z + f.z * R * .62); const t = 2 * R / S;
    const m = new THREE.Matrix4().lookAt(d, new THREE.Vector3(), new THREE.Vector3(0, 1, 0)), inv = m.clone().invert(); c.applyMatrix4(inv); c.x = Math.round(c.x / t) * t; c.y = Math.round(c.y / t) * t; c.applyMatrix4(m);
    this.sun.target.position.copy(c); this.sun.position.copy(c).addScaledVector(d, 130);
  }
  /** at night a few real lights jump between the street lamps nearest the rider */
  lamps(list, p, f) { const on = list && list.length; for (const l of this.pool) l.visible = !!on; if (!this.head) { this.head = new THREE.SpotLight('#fff0d0', 160, 34, .42, .7, 1.6); this.scene.add(this.head, this.head.target); } this.head.visible = !!on; if (!on) return; this.head.position.copy(p).addScaledVector(f, .75).add(new THREE.Vector3(0, .95, 0)); this.head.target.position.copy(p).addScaledVector(f, 14); const L = list.map(q => ({ q, d: q.p.distanceTo(p) - 5 * f.dot(new THREE.Vector3().subVectors(q.p, p).normalize()) })).sort((a, b) => a.d - b.d); this.pool.forEach((l, i) => { const o = L[i]; if (!o) { l.intensity = 0; return; } l.position.copy(o.q.p); l.color.set(o.q.c); l.intensity = (o.q.i || 60) * Math.min(1, Math.max(0, (40 - o.d) / 12)); }); }
  render(dt) { this.sky.mesh.position.copy(this.camera.position); G.uTime.value += dt; this.grade.uniforms.uT.value = (this.grade.uniforms.uT.value + dt) % 100; this.renderer.info.reset(); this.composer.render(dt); }
}
