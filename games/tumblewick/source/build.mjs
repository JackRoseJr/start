// Builds the whole game into one self-contained index.html.  node build.mjs
import { build } from 'esbuild'; import fs from 'fs';
const game = await build({ entryPoints: ['src/main.js'], bundle: true, write: false, format: 'iife', target: 'es2020', minifySyntax: true, minifyWhitespace: true, legalComments: 'inline', charset: 'utf8' });
const font = w => `@font-face{font-family:Grandstander;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/grandstander/files/grandstander-latin-${w}-normal.woff2`).toString('base64')}) format("woff2")}`;
let h = fs.readFileSync('src/page.html', 'utf8'); const js = game.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
const faces = {}; for (const k of ['tw', 'rh', 'hm']) if (fs.existsSync(`face-${k}.jpg`)) faces[k] = 'data:image/jpeg;base64,' + fs.readFileSync(`face-${k}.jpg`).toString('base64');
const icon = fs.existsSync('icon-64.png') ? `<link rel="icon" href="data:image/png;base64,${fs.readFileSync('icon-64.png').toString('base64')}">` : '';
h = h.replace('/*FONT*/', () => [500, 700, 800].map(font).join('\n')).replace('<!--ICON-->', () => icon).replace('<!--SCRIPT-->', () => `<script>\nwindow.__FACES = ${JSON.stringify(faces)};\n/* TUMBLEWICK, RAINHARE and HOURMOUSE. Produced by Jack Orville Rose Jr. Includes three.js (MIT). */\n${js}</script>`);
fs.mkdirSync('dist', { recursive: true }); fs.writeFileSync('dist/index.html', h); console.log('dist/index.html', (h.length / 1024 | 0) + ' KB');
