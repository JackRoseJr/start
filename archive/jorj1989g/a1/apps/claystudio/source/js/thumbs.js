// 3D pictures for the model and brick pickers. Each stock model is built with the real clay
// materials and drawn by a small second renderer, a few at a time, only when its tile scrolls into view.
import { THREE } from './three-loader.js';
import { buildModel, stockDef, ensureStock } from './models.js';

const PX = 160;
const cache = new Map();
const queue = [];
let R = null, scene = null, cam = null, io = null, busy = false;

function setup() {
  const c = document.createElement('canvas');
  c.width = c.height = PX;
  R = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true });
  R.setPixelRatio(1);
  R.setSize(PX, PX, false);
  R.toneMapping = THREE.ACESFilmicToneMapping;
  R.toneMappingExposure = 1.1;
  R.outputColorSpace = THREE.SRGBColorSpace;
  scene = new THREE.Scene();
  scene.background = new THREE.Color('#eceef2');
  scene.add(new THREE.HemisphereLight(0xf4f8ff, 0xb09a80, 1.5));
  const key = new THREE.DirectionalLight(0xfff1de, 2.6); key.position.set(-3, 5, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xcfe2ff, 1.3); rim.position.set(4, 3, -4); scene.add(rim);
  cam = new THREE.PerspectiveCamera(30, 1, 0.05, 400);
}

function render(id) {
  if (!R) setup();
  const obj = buildModel(stockDef(id));
  scene.add(obj);
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj);
  const c = box.getCenter(new THREE.Vector3());
  const r = Math.max(0.2, box.getSize(new THREE.Vector3()).length() / 2);
  const d = r / Math.sin(THREE.MathUtils.degToRad(15)) * 0.92;
  cam.position.set(c.x + d * 0.5, c.y + d * 0.3, c.z + d * 0.81);
  cam.lookAt(c);
  R.render(scene, cam);
  const url = R.domElement.toDataURL('image/jpeg', 0.86);
  scene.remove(obj);
  return url;
}

function show(tile, url) {
  const i = tile.querySelector('i');
  if (!i) return;
  const im = new Image(); im.alt = ''; im.className = 'thumb3d'; im.src = url;
  i.replaceWith(im);
  tile.classList.add('has3d');
}

function run() {
  if (busy || !queue.length) return;
  busy = true;
  setTimeout(async () => {
    for (let n = 0; n < 6 && queue.length; n++) {
      const [id, tile] = queue.shift();
      if (!tile.isConnected) continue;
      let url = cache.get(id);
      if (!url) {
        try { await ensureStock(id); url = render(id); cache.set(id, url); } catch (e) { continue; }
      }
      show(tile, url);
    }
    busy = false;
    if (queue.length) run();
  }, 20);
}

/** Give a picker tile a 3D picture of stock model `id` (keeps the emoji until it is ready). */
export function wantThumb(tile, id) {
  if (!id) return;
  const url = cache.get(id);
  if (url) { show(tile, url); return; }
  if (!('IntersectionObserver' in window)) return;
  if (!io) io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); queue.push([e.target._thumbId, e.target]); }
    run();
  }, { rootMargin: '160px' });
  tile._thumbId = id;
  io.observe(tile);
}
