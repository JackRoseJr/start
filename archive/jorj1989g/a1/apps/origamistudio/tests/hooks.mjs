// Lets Node resolve the same bare imports as the import map in index.html.
import { registerHooks } from 'node:module';
const vendor = new URL('../vendor/three/', import.meta.url);
registerHooks({
  resolve(spec, context, next) {
    if (spec === 'three') return { url: new URL('three.module.js', vendor).href, format: 'module', shortCircuit: true };
    if (spec.startsWith('three/addons/')) return { url: new URL('addons/' + spec.slice(13), vendor).href, format: 'module', shortCircuit: true };
    const r = next(spec, context);
    return r.url.endsWith('.js') ? { ...r, format: 'module' } : r;
  },
});
