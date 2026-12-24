// Sea surface: sky reflections from the environment map, two scrolling wave
// normal layers, depth tint and shore foam from the real seabed/shoreline.
import * as THREE from 'three';
import { U, GLSL_COMMON } from './terrain.js';

function waveNormalTexture(size = 256) {
  // tileable height field from integer-wavenumber cosines -> normal map
  const H = new Float32Array(size * size);
  let seed = 99; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const waves = [];
  for (let i = 0; i < 40; i++) {
    const kx = Math.round((r() * 2 - 1) * (2 + i * 0.6)), kz = Math.round((r() * 2 - 1) * (2 + i * 0.6));
    if (kx === 0 && kz === 0) continue;
    waves.push([kx, kz, 1 / Math.pow(Math.hypot(kx, kz), 1.3), r() * 6.28]);
  }
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    let h = 0; const u = i / size * 6.2831853, v = j / size * 6.2831853;
    for (const [kx, kz, a, p] of waves) h += a * Math.cos(kx * u + kz * v + p);
    H[j * size + i] = h;
  }
  const d = new Uint8Array(size * size * 4);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const l = H[j * size + (i + size - 1) % size], rr = H[j * size + (i + 1) % size];
    const u = H[((j + size - 1) % size) * size + i], b = H[((j + 1) % size) * size + i];
    let nx = -(rr - l) * 4, ny = -(b - u) * 4, nz = 1; const k = 1 / Math.hypot(nx, ny, nz);
    const o = (j * size + i) * 4;
    d[o] = (nx * k * 0.5 + 0.5) * 255; d[o + 1] = (ny * k * 0.5 + 0.5) * 255; d[o + 2] = (nz * k * 0.5 + 0.5) * 255; d[o + 3] = 255;
  }
  const t = new THREE.DataTexture(d, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  return t;
}

export function buildWater() {
  const g = new THREE.PlaneGeometry(400000, 400000, 1, 1);
  g.rotateX(-Math.PI / 2);
  const tex = waveNormalTexture();
  const m = new THREE.MeshPhysicalMaterial({ color: 0x0a2530, roughness: 0.05, metalness: 0, ior: 1.333, envMapIntensity: 1.0, specularIntensity: 1 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.uniforms.uWave = { value: tex };
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP;\nuniform sampler2D uWave;\n' + GLSL_COMMON)
      .replace('#include <color_fragment>', /* glsl */`
        float tSh = sunShadow(vWP);
        float dist = length(cameraPosition - vWP);
        float depth = max(-worldH(vWP.xz), 0.0);
        vec3 deep = vec3(0.012, 0.045, 0.06), shallow = vec3(0.05, 0.16, 0.16);
        diffuseColor.rgb = mix(shallow, deep, smoothstep(0.5, 18.0, depth));
        float foam = 0.0;
        if (dist < 4000.0) {
          float fn = vnoise(vWP.xz * 0.35 + uTime * 0.25) * 0.6 + vnoise(vWP.xz * 1.3 - uTime * 0.4) * 0.4;
          foam = smoothstep(1.6, 0.2, depth) * smoothstep(0.35, 0.75, fn + 0.25 * sin(uTime * 1.3 + depth * 3.0));
          foam *= 1.0 - smoothstep(1500.0, 4000.0, dist);
        }
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.85, 0.9, 0.93), foam);
      `)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(0.035, 0.6, foam);')
      .replace('#include <normal_fragment_begin>', /* glsl */`
        float faceDirection = 1.0;
        vec2 w1 = vWP.xz / 61.0 + uTime * vec2(0.010, 0.006);
        vec2 w2 = vWP.xz / 17.0 + uTime * vec2(-0.017, 0.012);
        vec2 w3 = vWP.xz / 4.3 + uTime * vec2(0.05, -0.04);
        vec3 a1 = texture2D(uWave, w1).xyz * 2.0 - 1.0, a2 = texture2D(uWave, w2).xyz * 2.0 - 1.0, a3 = texture2D(uWave, w3).xyz * 2.0 - 1.0;
        float k = mix(1.0, 0.18, smoothstep(30.0, 6000.0, dist));
        vec2 slope = (a1.xy * 0.55 + a2.xy * 0.35 + a3.xy * 0.25 * (1.0 - smoothstep(10.0, 300.0, dist))) * k * 0.55;
        vec3 nW = normalize(vec3(slope.x, 1.0, slope.y));
        vec3 normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);
        vec3 nonPerturbedNormal = normal;
      `)
      .replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\nreflectedLight.directDiffuse *= tSh; reflectedLight.directSpecular *= tSh;');
  };
  m.customProgramCacheKey = () => 'sea';
  const mesh = new THREE.Mesh(g, m);
  mesh.receiveShadow = true;
  mesh.renderOrder = -1;
  return mesh;
}
