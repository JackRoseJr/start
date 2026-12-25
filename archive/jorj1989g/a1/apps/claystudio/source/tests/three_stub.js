// TEST ONLY: a do-nothing stand-in for Three.js so the UI can be exercised where the real
// library can't be downloaded. Every property/method returns another harmless stand-in.
const NUM = new Set(['x','y','z','w','r','g','b','count','length','width','height','opacity','intensity','aspect','fov','radius','far','near','emissiveIntensity','size']);
function wrap(store, fn) {
  let self;
  const h = {
    get(t, p) {
      if (p === Symbol.toPrimitive) return () => 0;
      if (p === Symbol.iterator) return function* () {};
      if (p === 'then' || p === 'toJSON') return undefined;
      if (p in store) return store[p];
      if (typeof p === 'symbol') return undefined;
      if (NUM.has(p)) return 0;
      if (p === 'toArray') return () => [0, 0, 0, 1];
      if (p === 'children') return (store.children = []);
      if (p === 'userData') return (store.userData = {});
      if (p === 'getHexString') return () => 'cccccc';
      if (p === 'filter' || p === 'map') return () => [];
      if (p === 'find') return () => undefined;
      if (p === 'intersectObject' || p === 'intersectObjects') return () => [];
      if (p === 'traverse') return (f) => { f(self); for (const c of store.children || []) c.traverse && c.traverse(f); };
      if (p === 'add' || p === 'attach') return (...o) => { (store.children = store.children || []).push(...o); return self; };
      if (p === 'remove') return (o) => { store.children = (store.children || []).filter((c) => c !== o); return self; };
      if (p === 'clear') return () => { store.children = []; return self; };
      const child = wrap({}, function () {}); store[p] = child; return child;
    },
    set(t, p, v) { store[p] = v; return true; },
    apply() { return wrap({}, function () {}); },
    construct() { return wrap({}, function () {}); },
  };
  self = new Proxy(fn, h);
  return self;
}
const C = () => wrap({}, function () {});
export const ACESFilmicToneMapping = C();
export const BackSide = C();
export const Box3 = C();
export const BoxGeometry = C();
export const BufferAttribute = C();
export const BufferGeometry = C();
export const CanvasTexture = C();
export const CapsuleGeometry = C();
export const Color = C();
export const CylinderGeometry = C();
export const DirectionalLight = C();
export const Euler = C();
export const Fog = C();
export const Group = C();
export const HemisphereLight = C();
export const LatheGeometry = C();
export const MathUtils = C();
export const Matrix3 = C();
export const Matrix4 = C();
export const Mesh = C();
export const MeshBasicMaterial = C();
export const MeshStandardMaterial = C();
export const PCFSoftShadowMap = C();
export const PerspectiveCamera = C();
export const Plane = C();
export const PlaneGeometry = C();
export const Points = C();
export const PointsMaterial = C();
export const Quaternion = C();
export const Raycaster = C();
export const SRGBColorSpace = C();
export const Scene = C();
export const ShaderMaterial = C();
export const SphereGeometry = C();
export const TorusGeometry = C();
export const Vector2 = C();
export const Vector3 = C();
export const WebGLRenderer = C();
export const Sprite = C();
export const SpriteMaterial = C();
