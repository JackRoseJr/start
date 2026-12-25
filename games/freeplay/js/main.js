/* FreePlay. Produced by Jack Orville Rose Jr */
/* FreePlay. Each f file adds its floors to the tower; this puts them in order and opens the doors. */
import './f1.js'; import './f2.js'; import './f3.js'; import './f4.js'; import './f5.js'; import './f6.js'; import './f7.js'; import './f8.js';
import './x1.js'; import './x2.js'; import './x3.js'; import './x4.js'; import './x5.js';
import { texReady } from './look.js';
import { boot, FLOORS, go, load, step, S, $, G, P, save, playGame, quitGame, CAM, W, R3, music, audioOn, I, shadows } from './core.js';
const ORDER = ['bunk', 'haunt', 'laser', 'main', 'arcade', 'cine3', 'cine4', 'maker', 'midway', 'chill', 'lights', 'comp', 'wonder', 'office', 'planet', 'silent', 'noel', 'sleigh', 'bounce', 'beach', 'golf', 'bowl', 'aqua', 'dino', 'space', 'ice', 'candy', 'sky', 'out'];
FLOORS.sort((a, b) => ORDER.indexOf(a.key) - ORDER.indexOf(b.key));
const B = $('#enter'); B.onclick = () => { audioOn(); go('main'); };
/* signs are painted with the tower's own lettering, so wait for it */
const fonts = Promise.race([Promise.all(['40px Bungee', '600 40px Familjen'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 3000))]).catch(() => {});
fonts.then(() => { try { boot(); load(FLOORS.find(f => f.key === 'out')); music(null); texReady(15000).then(() => { shadows(); B.disabled = false; B.textContent = 'Come in'; }); } catch (e) { console.error(e); B.textContent = 'Could not open'; $('#err').textContent = /webgl/i.test(e.message || '') ? 'This browser has 3D graphics turned off. Turn on hardware acceleration in its settings, then reload.' : 'Something stopped the tower from opening. Reload to try again.'; }
  window.FP = { texReady, shadows, FLOORS, go, load, step, S, P, save, playGame, quitGame, CAM, I, R3, get G() { return G; }, get W() { return W; } }; });
