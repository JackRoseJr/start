// Joins src/ into index.html and game.js.   node tools/build.mjs [dev]
// Produced by Jack Orville Rose Jr
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), src = path.join(root, 'src'), out = process.argv[2] || root;
const js = fs.readdirSync(src).filter(f => /^\d+_.*\.js$/.test(f)).sort().map(f => fs.readFileSync(path.join(src, f), 'utf8')).join('\n');
const page = fs.readFileSync(path.join(src, 'page_head.html'), 'utf8') + fs.readFileSync(path.join(src, 'page_tail.html'), 'utf8');
fs.writeFileSync(path.join(out, 'game.js'), js); fs.writeFileSync(path.join(out, 'index.html'), page); console.log('index.html', page.length, 'game.js', js.length);
