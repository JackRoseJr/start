// Writes levels.js. Run from this folder: node build-levels.mjs   Then: node check.mjs
// The first eight deliveries are kept as they were (first-eight.json); the rest are laid out below, left to right.
// Heights count up from the bottom row, which is 0.
import fs from 'fs';
const OLD = JSON.parse(fs.readFileSync(new URL('./first-eight.json', import.meta.url)));
class Lay {
  constructor(h = 14) { this.h = h; this.c = []; this.top = 3; }
  get w() { return this.c.length; }
  g(n, top = this.top) { const x = this.w; this.top = top; for (let i = 0; i < n; i++) this.c.push(Array.from({ length: this.h }, (_, y) => y < top ? '#' : '.')); return x; }
  pit(n) { const x = this.w; for (let i = 0; i < n; i++) this.c.push(Array.from({ length: this.h }, (_, y) => y < 1 ? '#' : y === 1 ? '~' : '.')); return x; }
  gap(n) { const x = this.w; for (let i = 0; i < n; i++) this.c.push(Array(this.h).fill('.')); return x; }
  set(x, y, s) { [...s].forEach((c, i) => { if (c !== ' ' && this.c[x + i]) this.c[x + i][y] = c; }); return this; }
  rect(x, y, w, h, c = '#') { for (let i = x; i < x + w; i++) for (let j = y; j < y + h; j++) if (this.c[i] && j < this.h) this.c[i][j] = c; return this; }
  roof(x, n, y) { return this.rect(x, y, n, this.h - y); }
  map() { return Array.from({ length: this.h }, (_, r) => this.c.map(c => c[this.h - 1 - r]).join('')); }
}
const make = (name, sub, theme, par, signs, f, o = {}) => { const l = new Lay(o.h || 14); f(l); return { name, sub, theme, range: 3, par, signs, map: l.map(), ...(o.boss ? { boss: o.boss } : {}) }; };
const N = {};

/* ---------- chapter one: the desk ---------- */
N.planes = make('Paper Planes', 'They are pointed, and they are aimed at you', 'desk', 80, ['Paper planes swoop back and forth. Land on one from above and it throws you upwards.', 'No bridge here. Hop from plane to plane.', 'Lie flat and let them pass over you.', 'A desk fan, a plane and a long way down. Take them one at a time.'], l => {
  let a = l.g(16); l.set(a + 3, 3, 'P').set(a + 8, 3, 'i').set(a + 13, 4, 'o');
  a = l.g(12); l.set(a + 5, 5, 'q').set(a + 3, 7, 'o').set(a + 7, 7, 'o');
  a = l.g(8, 5); l.set(a + 2, 5, 'E'); a = l.pit(5); l.set(a + 2, 8, 'o');
  l.top = 5; a = l.g(8); l.set(a + 1, 5, 'i').set(a + 6, 5, 'C');
  a = l.pit(18); l.set(a + 4, 5, 'q').set(a + 10, 6, 'q').set(a + 15, 5, 'q').set(a + 7, 8, 'o').set(a + 10, 9, '*').set(a + 13, 8, 'o');
  a = l.g(10, 4); l.set(a + 6, 4, 'E');
  a = l.g(20, 3); l.set(a + 1, 3, 'i').rect(a + 4, 6, 13, 1).set(a + 6, 3, 'o').set(a + 11, 3, 'o').set(a + 7, 5, 'q').set(a + 13, 4, 'q').set(a + 10, 7, '*').set(a + 5, 7, 'o').set(a + 15, 7, 'o');
  a = l.g(8, 3); l.set(a + 4, 3, 'C'); l.set(a + 6, 5, '==');
  a = l.g(5, 7); a = l.g(6, 7); l.set(a + 2, 7, 'i');
  a = l.pit(24); l.set(a + 3, 2, 'F').set(a + 3, 1, '#').set(a + 3, 9, 'o').set(a + 9, 8, 'q').rect(a + 13, 1, 2, 6).set(a + 13, 7, 'C').set(a + 19, 8, 'q').set(a + 19, 12, '*').set(a + 17, 11, 'o').set(a + 21, 11, 'o');
  a = l.g(6, 6); l.set(a + 3, 6, 'E'); a = l.g(18, 3); l.set(a + 5, 3, 'E').set(a + 9, 5, '===').set(a + 10, 6, 'o').set(a + 14, 3, 'G');
});
N.stapler = make('Old Chomper', 'The big stapler on the end of the desk', 'desk', 70, ['He runs with his mouth open. Lie FLAT and he goes straight over you.', 'When he hits the wall his jaw jams. Jump on his head!'], l => {
  let a = l.g(1, 14); a = l.g(26, 2); l.set(a + 2, 2, 'P').set(a + 4, 2, 'i').set(a + 9, 2, 'i').set(a + 7, 4, '===').set(a + 17, 4, '===').set(a + 8, 5, '*').set(a + 18, 5, '*').set(a + 13, 6, 'o').set(a + 12, 6, 'o').set(a + 14, 6, 'o').set(a + 13, 8, '*').set(a + 23, 2, 'G'); l.g(1, 14);
}, { boss: 'stapler' });

/* ---------- chapter two: the storeroom ---------- */
N.bands = make('Rubber Bands', 'The heavier you are, the further they stretch', 'store', 85, ['Rubber bands throw you up. Step on one.', 'Fold into a BOX first and a rubber band throws you twice as far.', 'Fold FLAT at the top and glide.', 'Heavy going up, flat coming down.'], l => {
  let a = l.g(14); l.set(a + 3, 3, 'P').set(a + 7, 3, 'i').set(a + 10, 3, 'b').set(a + 10, 7, 'o').set(a + 10, 9, 'o');
  a = l.g(10, 8); l.set(a + 4, 8, 'o').set(a + 7, 8, 'E'); a = l.g(14, 3); l.set(a + 4, 3, 'E').set(a + 7, 3, 'C').set(a + 9, 3, 'i').set(a + 12, 3, 'b').set(a + 12, 7, 'o').set(a + 12, 10, 'o');
  a = l.g(8, 11); l.set(a + 3, 11, 'o').set(a + 6, 11, 'o');
  a = l.g(6, 3); l.set(a + 1, 3, 'i').set(a + 4, 3, 'b'); a = l.pit(14); l.set(a + 5, 9, 'o').set(a + 8, 8, 'o').set(a + 11, 6, 'o').set(a + 6, 11, '*');
  a = l.g(12, 4); l.set(a + 2, 4, 'C').set(a + 7, 4, '^^^'); a = l.g(6, 4); l.set(a + 3, 4, 'b').set(a + 2, 8, '===');
  l.set(a + 3, 9, 'o'); a = l.pit(9); l.set(a + 4, 1, '#').set(a + 4, 2, 'b').set(a + 4, 9, 'o');
  a = l.g(12, 5); l.set(a + 3, 5, 'E').set(a + 8, 5, 'b').set(a + 6, 9, '=====').set(a + 8, 10, '*').set(a + 6, 10, 'o').set(a + 10, 10, 'o');
  a = l.g(6, 3); l.set(a + 1, 3, 'C').set(a + 3, 3, 'i'); a = l.g(5, 3); l.set(a + 2, 3, 'b'); a = l.g(3, 11); a = l.pit(13); l.set(a + 6, 9, '*').set(a + 3, 11, 'o').set(a + 9, 7, 'o');
  a = l.g(20, 4); l.set(a + 4, 4, 'E').set(a + 9, 4, 'E').set(a + 15, 4, 'G');
});
N.pencils = make('Pencil Case', 'Everything in here is sharp', 'store', 85, ['Pencils drop when you walk under them. Run, or be a BOX and let them bounce off.', 'Too low for a box, too sharp for a hero. Roll!', 'Tacks below and pencils above. Slow and square does it.'], l => {
  let a = l.g(12); l.set(a + 3, 3, 'P').set(a + 8, 3, 'i').roof(a + 10, 2, 11);
  a = l.g(18); l.roof(a, 18, 10).set(a + 3, 9, 'j').set(a + 8, 9, 'j').set(a + 13, 9, 'j').set(a + 5, 3, 'o').set(a + 10, 3, 'o').set(a + 15, 3, 'o');
  a = l.g(8, 5); l.set(a + 3, 5, 'E').set(a + 6, 5, 'C');
  a = l.pit(4); l.set(a + 1, 9, 'o'); a = l.g(20, 5); l.roof(a + 2, 16, 11).set(a + 1, 5, 'i').set(a + 4, 10, 'j').set(a + 6, 10, 'j').set(a + 9, 10, 'j').set(a + 11, 10, 'j').set(a + 14, 10, 'j').set(a + 16, 5, 'W').set(a + 16, 6, 'W').rect(a + 16, 7, 1, 4).set(a + 7, 5, 'o').set(a + 12, 5, 'o').set(a + 18, 7, '*');
  a = l.g(10, 3); l.set(a + 5, 3, 'C').set(a + 7, 6, '==');
  a = l.g(24, 3); l.roof(a + 2, 20, 10).set(a + 1, 3, 'i').set(a + 4, 3, '^^^^').set(a + 11, 3, '^^^^^').set(a + 4, 9, 'j').set(a + 7, 9, 'j').set(a + 9, 9, 'j').set(a + 12, 9, 'j').set(a + 15, 9, 'j').set(a + 9, 3, 'o').set(a + 18, 3, 'E').set(a + 13, 6, '*');
  a = l.g(8, 6); l.set(a + 3, 6, 'C').set(a + 6, 9, 'o'); a = l.g(4, 9); l.set(a + 2, 9, 'o');
  a = l.pit(12); l.rect(a + 3, 1, 2, 7).set(a + 3, 13, 'j').set(a + 4, 8, 'o').rect(a + 8, 1, 2, 7).set(a + 9, 13, 'j').set(a + 8, 8, 'o').set(a + 6, 11, '*');
  a = l.g(24, 5); l.set(a + 3, 5, 'E').roof(a + 7, 10, 11).set(a + 8, 10, 'j').set(a + 11, 10, 'j').set(a + 14, 10, 'j').set(a + 12, 5, 'E').set(a + 10, 7, 'o').set(a + 13, 7, 'o').set(a + 20, 5, 'G');
});
N.sticky = make('Sticky Business', 'Somebody has left the glue out', 'store', 90, ['Glue holds your feet. Fold FLAT and slide right over it.', 'Tape guns fire along the ground. Duck FLAT, or be a BOX and take it.', 'You can jump on a tape gun, too. It hates that.', 'Glue and tape together. One thing at a time.'], l => {
  let a = l.g(13); l.set(a + 3, 3, 'P').set(a + 8, 3, 'i').set(a + 11, 5, 'o');
  a = l.g(14); l.set(a + 1, 3, 'uuuuuuuuu').set(a + 3, 3, 'o').set(a + 6, 3, 'o').set(a + 7, 5, '==='); l.set(a + 8, 6, 'o');
  a = l.g(8, 3); l.set(a + 2, 3, 'C').set(a + 4, 3, 'i'); a = l.g(18, 3); l.set(a + 4, 4, 'o').set(a + 8, 3, 'E').set(a + 14, 3, 't').set(a + 11, 6, 'o');
  a = l.g(8, 6); l.set(a + 1, 6, 'i').set(a + 5, 6, 'E'); a = l.pit(7); l.set(a + 3, 8, 'o'); a = l.g(6, 6); l.set(a + 3, 6, 't').set(a + 3, 10, '*');
  a = l.g(8, 3); l.set(a + 4, 3, 'C'); a = l.g(22, 3); l.set(a, 3, 'i').set(a + 3, 3, 'uuuuuu').set(a + 11, 3, 't').set(a + 14, 3, 'uuuuuu').set(a + 5, 3, 'o').set(a + 16, 3, 'o').set(a + 18, 5, '===').set(a + 19, 7, '*').set(a + 10, 5, '===').set(a + 11, 6, 'o');
  a = l.g(10, 5); l.set(a + 6, 5, 't'); a = l.g(14, 2); l.roof(a + 2, 12, 4).set(a + 1, 2, 'uuuuuuuuuuuu').set(a + 4, 2, 'o').set(a + 9, 2, 'o');
  a = l.g(8, 2); l.set(a + 3, 2, 'C').set(a + 6, 4, '=='); a = l.g(8, 5); l.set(a + 5, 5, 't'); a = l.pit(9); l.set(a + 4, 5, '*'); a = l.g(20, 3); l.set(a + 5, 3, 'uuu').set(a + 10, 3, 'E').set(a + 15, 3, 'G').set(a + 9, 6, 'o');
});
N.basement = make('Bargain Basement', 'Down through the paper floors', 'store', 95, ['This floor is only paper. Jump as a hero, fold into a BOX in the air and drop through it.', 'Every floor down there is thin. Drop on it.', 'Bottom shelf. Hold the plate down and get out.'], l => {
  let a = l.g(26, 1); l.rect(a, 1, 1, 33); l.rect(a + 25, 1, 1, 33);
  // storeys at 28, 22, 16, 10
  l.rect(a + 1, 28, 24, 1).rect(a + 17, 28, 5, 1, 'Y').set(a + 3, 29, 'P').set(a + 8, 29, 'i').set(a + 12, 29, 'E').set(a + 18, 32, 'o').set(a + 20, 32, 'o').set(a + 23, 29, 'o');
  l.rect(a + 1, 22, 24, 1).rect(a + 3, 22, 4, 1, 'Y').set(a + 20, 23, 'C').set(a + 17, 23, 'i').set(a + 11, 23, 'E').set(a + 14, 25, 'o').set(a + 9, 25, 'o').rect(a + 12, 26, 1, 2, '#').set(a + 23, 25, '==').set(a + 24, 26, '*');
  l.rect(a + 1, 16, 24, 1).rect(a + 19, 16, 4, 1, 'Y').set(a + 4, 17, 'C').set(a + 8, 17, '^^^').set(a + 14, 17, 't').set(a + 10, 20, 'o').set(a + 1, 19, '==').set(a + 1, 20, 'o').set(a + 17, 20, 'o');
  l.rect(a + 1, 10, 24, 1).rect(a + 8, 10, 4, 1, 'Y').set(a + 21, 11, 'C').set(a + 15, 11, 'uuu').set(a + 16, 15, 'j').set(a + 13, 15, 'j').set(a + 2, 11, 'E').set(a + 1, 14, '==').set(a + 1, 15, '*').set(a + 5, 13, 'o').set(a + 23, 13, 'o');
  l.set(a + 3, 1, '*').set(a + 9, 1, 'C').set(a + 5, 1, 'E').set(a + 6, 4, 'o').set(a + 13, 1, 'i').set(a + 16, 1, '_').rect(a + 20, 1, 1, 8, 'D').set(a + 23, 1, 'G').rect(a + 20, 9, 5, 1);
}, { h: 34 });
N.dispenser = make('The Dispenser', 'Stocktaking is over', 'store', 75, ['He follows you along the rail. A BOX can take the tape.', 'Stand on a red plate as a BOX when he is under a hanging parcel.'], l => {
  let a = l.g(1, 14); a = l.g(28, 2); l.set(a + 2, 2, 'P').set(a + 4, 2, 'i').set(a + 10, 2, 'i').set(a + 7, 2, '_').set(a + 14, 2, '_').set(a + 21, 2, '_').set(a + 11, 5, '*').set(a + 17, 5, '*').set(a + 1, 6, 'o').set(a + 26, 6, 'o').set(a + 14, 5, 'o').set(a + 24, 4, '*').set(a + 25, 2, 'G'); l.g(1, 14);
}, { boss: 'dispenser' });

/* ---------- chapter three: the recycling plant ---------- */
N.belts = make('Conveyor Belts', 'Everything here is going somewhere', 'plant', 85, ['Belts carry you along. With one, you jump further. Against one, you hardly move.', 'Stay on a belt too long and you will find out where it goes.', 'A ROLL can outrun a belt.'], l => {
  const belt = (x, y, n, c) => l.set(x, y, c.repeat(n));
  let a = l.g(12); l.set(a + 3, 3, 'P').set(a + 8, 3, 'i'); a = l.g(12); belt(a, 2, 12, '>'); l.set(a + 5, 5, 'o').set(a + 9, 6, 'o'); a = l.pit(8); l.set(a + 3, 7, 'o');
  a = l.g(16, 3); belt(a + 2, 2, 14, '<'); l.set(a + 6, 3, 'o').set(a + 11, 3, 'o').set(a + 13, 5, '===').set(a + 14, 7, '*');
  a = l.g(8, 4); l.set(a + 3, 4, 'C').set(a + 5, 4, 'i'); a = l.pit(22); for (const [x, c] of [[1, '>'], [8, '<'], [15, '>']]) { l.rect(a + x, 1, 5, 3); belt(a + x, 3, 5, c); } l.set(a + 10, 4, 'E').set(a + 6, 7, 'o').set(a + 13, 7, 'o').set(a + 18, 8, 'o');
  a = l.g(8, 4); l.set(a + 4, 4, 'C'); a = l.g(20, 4); belt(a + 1, 3, 18, '<'); l.set(a, 4, 'i').rect(a + 16, 4, 1, 3, 'W').rect(a + 16, 7, 1, 7).set(a + 8, 4, 'o').set(a + 12, 4, 'o').set(a + 10, 7, '===').set(a + 11, 9, '*').set(a + 5, 6, '===');
  a = l.g(6, 4); l.set(a + 3, 4, 'E'); a = l.gap(4); a = l.g(9, 6); belt(a, 5, 9, '>'); l.set(a + 4, 9, 'o'); a = l.pit(10); l.set(a + 5, 10, '*').set(a + 5, 8, 'o'); a = l.g(9, 6); belt(a, 5, 7, '<'); l.set(a + 7, 6, 'C');
  a = l.g(14, 3); belt(a + 2, 2, 10, '>'); l.set(a + 6, 3, '^').set(a + 11, 3, '^').set(a + 8, 6, 'o'); a = l.g(14, 3); l.set(a + 3, 3, 'E').set(a + 9, 3, 'G');
});
N.crush = make('The Crushers', 'Mind your head, and the rest of you', 'plant', 95, ['Crushers come down hard. Wait for one to lift, then run.', 'Or fold FLAT. You cannot flatten what is already flat.', 'Slide FLAT on the belt and let it carry you under.', 'The last three do not wait for each other.'], l => {
  let a = l.g(12); l.set(a + 3, 3, 'P').set(a + 8, 3, 'i').set(a + 11, 5, 'o');
  a = l.g(16); l.roof(a, 16, 10).set(a + 4, 9, 'K').set(a + 11, 9, 'K').set(a + 4, 3, 'o').set(a + 7, 3, 'o').set(a + 11, 3, 'o');
  a = l.g(8, 5); l.set(a + 2, 5, 'C').set(a + 4, 5, 'i'); a = l.g(18, 5); l.roof(a, 18, 11).set(a + 2, 10, 'K').set(a + 5, 10, 'K').set(a + 8, 10, 'K').set(a + 11, 10, 'K').set(a + 14, 10, 'K').set(a + 5, 5, 'o').set(a + 11, 5, 'o').set(a + 16, 7, '*');
  a = l.pit(5); a = l.g(9, 3); l.set(a + 3, 3, 'E').set(a + 6, 3, 'C').set(a + 7, 6, 'o'); a = l.g(20, 3); l.set(a, 3, 'i').set(a + 1, 2, '>'.repeat(18)).roof(a + 2, 16, 9).set(a + 4, 8, 'K').set(a + 8, 8, 'K').set(a + 12, 8, 'K').set(a + 16, 8, 'K').set(a + 6, 3, 'o').set(a + 14, 3, 'o');
  a = l.pit(6); l.set(a + 3, 6, 'o'); a = l.g(10, 4); l.set(a + 3, 4, 'C').set(a + 7, 6, '=='); a = l.g(4, 7); l.set(a + 2, 11, '*').set(a + 1, 7, 'o');
  a = l.pit(16); l.set(a + 4, 5, 'M').set(a + 11, 5, 'M').set(a + 8, 12, 'K').rect(a + 7, 1, 2, 5).set(a + 7, 6, 'o'); a = l.g(6, 5); l.set(a + 3, 5, 'C');
  a = l.g(18, 5); l.set(a, 5, 'i').roof(a + 2, 14, 11).set(a + 3, 10, 'K').set(a + 7, 10, 'K').set(a + 11, 10, 'K').set(a + 5, 5, '^').set(a + 9, 5, '^').set(a + 13, 8, '*').set(a + 9, 8, 'o'); a = l.g(14, 3); l.set(a + 4, 3, 'E').set(a + 10, 3, 'G');
});
N.snip = make('Snip Snip', 'Scissors. Somebody was running with them', 'plant', 90, ['Scissors open before they hop. Jump on them when they are shut.', 'A fast ROLL goes straight through them. So does a falling BOX.', 'Two pairs. Keep moving.'], l => {
  let a = l.g(14); l.set(a + 3, 3, 'P').set(a + 8, 3, 'i').set(a + 12, 5, 'o'); a = l.g(18); l.set(a + 8, 3, 's').set(a + 4, 5, '===').set(a + 5, 6, 'o').set(a + 12, 5, '===').set(a + 13, 6, 'o');
  a = l.pit(5); l.set(a + 2, 7, 'o'); a = l.g(8, 4); l.set(a + 2, 4, 'C').set(a + 4, 4, 'i'); a = l.g(24, 4); l.set(a + 6, 4, 's').set(a + 14, 4, 's').set(a + 20, 4, 'WW').set(a + 20, 5, 'WW').roof(a + 20, 2, 6).set(a + 10, 4, 'o').set(a + 17, 4, 'o').set(a + 12, 8, '===').set(a + 13, 9, '*').set(a + 8, 6, '==');
  a = l.g(8, 4); l.set(a + 3, 4, 'o').set(a + 5, 4, 'C'); a = l.gap(5); a = l.g(6, 6); l.set(a + 3, 6, 's'); a = l.gap(5); l.set(a + 2, 10, 'o'); a = l.g(6, 7); l.set(a + 3, 7, 's').set(a + 3, 11, 'o');
  a = l.gap(8); l.set(a + 4, 10, '*'); a = l.g(9, 4); l.set(a + 4, 4, 'C').set(a + 6, 4, 'i'); a = l.g(22, 4); l.set(a + 5, 4, 's').set(a + 12, 4, 's').set(a + 15, 4, 'b').set(a + 9, 4, 'o').set(a + 14, 9, '===').set(a + 15, 10, '*').set(a + 17, 9, '=').set(a + 18, 4, 't');
  a = l.pit(7); l.set(a + 3, 7, 'o'); a = l.g(18, 3); l.set(a + 5, 3, 's').set(a + 9, 3, 'E').set(a + 14, 3, 'G');
});
N.shelf = make('Shelf Life', 'Nothing on this shelf was meant to last', 'plant', 90, ['Old cardboard gives way. Do not stand about.', 'Up you go. Quickly.', 'Drop, fold, glide. They will not hold you twice.'], l => {
  let a = l.g(12); l.set(a + 3, 3, 'P').set(a + 8, 3, 'i'); a = l.pit(20); l.set(a + 2, 3, 'xxx').set(a + 7, 4, 'xxx').set(a + 12, 5, 'xxx').set(a + 17, 4, 'xx').set(a + 3, 5, 'o').set(a + 8, 6, 'o').set(a + 13, 7, 'o').set(a + 10, 9, '*');
  a = l.g(8, 4); l.set(a + 3, 4, 'C').set(a + 5, 4, 'i'); a = l.g(14, 2); l.set(a + 2, 4, 'xx').set(a + 6, 6, 'xx').set(a + 10, 8, 'xx').set(a + 5, 9, 'xx').set(a + 6, 10, 'o').set(a + 11, 10, 'o').set(a + 4, 2, 'E').set(a + 9, 2, 'b');
  a = l.g(9, 10); l.set(a + 3, 10, 'E').set(a + 6, 10, 'C'); a = l.gap(26); l.set(a + 3, 8, 'xxx').set(a + 9, 6, 'xx').set(a + 14, 6, 'xxx').set(a + 15, 9, 'q').set(a + 21, 5, 'xxx').set(a + 4, 10, 'o').set(a + 10, 8, 'o').set(a + 18, 9, '*').set(a + 22, 7, 'o');
  a = l.g(9, 5); l.set(a + 2, 5, 'i').set(a + 4, 5, 'C').set(a + 7, 5, 's'); a = l.pit(22); l.set(a + 2, 6, 'xx').set(a + 7, 7, 'xx').set(a + 7, 12, 'K').set(a + 12, 6, 'xx').set(a + 16, 1, '#').set(a + 16, 2, 'F').set(a + 16, 11, '*').set(a + 19, 7, 'xx').set(a + 8, 9, 'o').set(a + 13, 8, 'o');
  a = l.g(18, 5); l.set(a + 4, 5, 'E').set(a + 8, 5, 'E').set(a + 11, 8, 'o').set(a + 14, 5, 'G');
});
N.shredder = make('The Shredder', 'Do not stop. Do not look back', 'plant', 60, ['Something has started up behind you. RUN.', 'Feed it something heavy! BOX on the plate!'], l => {
  let a = l.g(16); l.set(a + 4, 3, 'P').set(a + 8, 3, 'i').set(a + 13, 4, 'o'); a = l.g(14); l.set(a + 4, 3, 'E').set(a + 9, 5, 'o'); a = l.g(6, 5); a = l.pit(5); l.set(a + 2, 8, 'o'); a = l.g(14, 5); l.set(a + 5, 5, 'WW').set(a + 5, 6, 'WW').roof(a + 5, 2, 7).set(a + 9, 5, 'o').set(a + 12, 8, '*');
  a = l.g(4, 5); l.set(a + 2, 5, 'C'); a = l.g(14, 3); l.roof(a + 3, 8, 4).set(a + 5, 3, 'o').set(a + 8, 3, 'o'); a = l.g(12, 3); l.set(a, 2, '>'.repeat(12)).set(a + 5, 3, 'E').set(a + 8, 6, 'o'); a = l.pit(8); l.set(a + 4, 8, '*');
  a = l.g(6, 4); l.set(a + 2, 4, 'C'); a = l.g(16, 4); l.set(a + 4, 4, 'E').set(a + 8, 6, '===').set(a + 9, 7, 'o').set(a + 11, 4, 's'); a = l.pit(7); l.set(a + 3, 5, '='); a = l.g(6, 6); l.set(a + 2, 6, 'b'); a = l.g(8, 9); l.set(a + 4, 9, 'E').set(a + 2, 12, '*'); a = l.g(14, 5); l.set(a + 3, 5, 'C').set(a + 7, 5, 'o').set(a + 11, 5, 'o');
  a = l.g(22, 5); l.set(a + 2, 5, 'i').set(a + 10, 5, '_').rect(a + 13, 5, 1, 9, 'D').set(a + 18, 5, 'G');
}, { boss: 'shredder' });

/* ---------- chapter four: home street ---------- */
N.roofs = make('Rooftops', 'The quick way, if you do not look down', 'street', 90, ['Over the rooftops. The planes are out tonight.', 'Rubber band, plane, chimney. In that order.'], l => {
  let a = l.g(10, 5); l.set(a + 3, 5, 'P').set(a + 7, 5, 'i'); a = l.gap(5); l.set(a + 2, 8, 'o'); a = l.g(8, 6); l.set(a + 4, 6, 's'); a = l.gap(6); l.set(a + 3, 9, 'o'); a = l.g(9, 5); l.set(a + 2, 5, 'E').set(a + 6, 5, 'b').set(a + 6, 10, '*');
  a = l.gap(4); a = l.g(6, 9); l.set(a + 3, 9, 'C'); a = l.gap(12); l.set(a + 5, 8, 'q').set(a + 9, 10, 'o').set(a + 5, 12, 'o'); a = l.g(7, 6); l.set(a + 3, 6, 't').set(a + 5, 9, 'o');
  a = l.gap(11); l.set(a + 5, 8, 'o'); a = l.g(9, 3); l.set(a + 3, 3, 'C').set(a + 5, 3, 'i').set(a + 7, 3, 'b'); a = l.gap(20); l.set(a + 4, 8, 'q').set(a + 10, 9, 'q').set(a + 16, 9, 'q').set(a + 7, 12, 'o').set(a + 13, 12, '*'); a = l.g(6, 8); l.set(a + 3, 8, 'C');
  a = l.gap(8); l.set(a + 1, 7, 'xx').set(a + 5, 8, 'xx').set(a + 5, 10, 'o'); a = l.g(8, 9); l.set(a + 4, 9, 's'); a = l.gap(12); l.set(a + 6, 9, 'o').set(a + 3, 10, 'o'); a = l.g(9, 4); l.set(a + 4, 4, 'E').set(a + 6, 6, '==').set(a + 7, 9, '*'); a = l.gap(5); a = l.g(14, 4); l.set(a + 4, 4, 's').set(a + 10, 4, 'G');
});
N.climb = make('The Long Way Up', 'Third floor, no lift', 'street', 100, ['His street, but the wrong end of it. Climb.', 'A BOX goes higher on a rubber band.', 'Draft up, glide left.', 'Nearly there. Do not hang about.'], l => {
  let a = l.g(28, 2); l.rect(a, 2, 1, 40); l.rect(a + 27, 2, 1, 40); l.set(a + 3, 2, 'P').set(a + 7, 2, 'i').set(a + 12, 2, 'E');
  l.set(a + 16, 4, '====').set(a + 17, 5, 'o').set(a + 22, 6, '#####').rect(a + 22, 2, 5, 4).set(a + 24, 7, 'C');
  l.set(a + 15, 8, '=====').set(a + 16, 9, 's').set(a + 9, 10, '====').set(a + 10, 11, 'o').set(a + 1, 10, '######').set(a + 2, 11, 'i').set(a + 4, 11, 'b').set(a + 4, 14, 'o').set(a + 4, 16, 'o');
  l.set(a + 7, 17, '=====').set(a + 9, 18, 'E').set(a + 14, 18, '=====').set(a + 14, 21, '====').set(a + 21, 18, '######').set(a + 23, 19, 'C').set(a + 25, 21, '==').set(a + 25, 22, '*').set(a + 1, 19, '===').set(a + 1, 20, '*');
  l.set(a + 14, 23, 'o').set(a + 7, 23, 'F').set(a + 7, 22, '#').set(a + 6, 22, '#').set(a + 8, 22, '#').set(a + 11, 23, 'i').set(a + 10, 22, '===').set(a + 7, 26, 'o').set(a + 7, 28, 'o');
  l.set(a + 1, 28, '####').set(a + 2, 29, 'C').set(a + 10, 29, 'q').set(a + 14, 28, 'xx').set(a + 18, 29, 'xx').set(a + 22, 30, '#####').set(a + 24, 31, 'C').set(a + 15, 30, 'o').set(a + 19, 31, 'o');
  l.set(a + 20, 33, 'xx').set(a + 21, 31, 'i').set(a + 16, 34, 'xx').set(a + 11, 35, 'xxx').set(a + 5, 36, '####').set(a + 6, 37, 't').set(a + 12, 38, 'o').set(a + 1, 37, '####').set(a + 2, 38, 'G').set(a + 24, 35, 'xx').set(a + 25, 37, '*').set(a + 1, 41, '#');
}, { h: 42 });
N.gauntlet = make('Everything Must Go', 'All of it, all at once', 'street', 110, ['Last post tonight. Everything you have learned, and quickly.', 'FLAT under the crusher, BOX over the tacks.', 'Heavy on the rubber band, flat in the wind.'], l => {
  let a = l.g(12); l.set(a + 3, 3, 'P').set(a + 8, 3, 'i'); a = l.g(18); l.set(a + 2, 3, 'uuu').set(a + 8, 3, 't').set(a + 13, 3, 's').set(a + 6, 5, '===').set(a + 7, 6, 'o').set(a + 14, 6, 'o');
  a = l.pit(10); l.set(a + 4, 5, 'q').set(a + 5, 8, 'o'); a = l.g(8, 5); l.set(a + 3, 5, 'C').set(a + 5, 5, 'i'); a = l.g(20, 5); l.roof(a + 1, 19, 11).set(a + 3, 10, 'K').set(a + 7, 5, '^^').set(a + 11, 10, 'K').set(a + 14, 5, '^^').set(a + 14, 10, 'j').set(a + 17, 10, 'j').set(a + 9, 5, 'o').set(a + 7, 8, '*');
  a = l.g(12, 3); l.set(a + 4, 3, 'E').set(a + 9, 3, 'C'); a = l.g(14, 3); l.set(a + 1, 2, '<'.repeat(12)).rect(a + 12, 3, 1, 3, 'W').rect(a + 12, 6, 1, 8).set(a + 8, 3, 'o').set(a + 5, 5, '===').set(a + 6, 6, 'o');
  a = l.g(9, 3); l.set(a + 2, 3, 'i').set(a + 6, 3, 'b'); a = l.g(4, 11); l.set(a + 1, 11, 'C'); a = l.pit(20); l.set(a + 8, 1, '#').set(a + 8, 2, 'F').set(a + 15, 7, 'xx').set(a + 8, 11, '*').set(a + 4, 10, 'o').set(a + 12, 9, 'o');
  a = l.g(10, 5); l.set(a + 3, 5, 's').set(a + 7, 5, 'C'); a = l.pit(12); l.set(a + 3, 5, 'xx').set(a + 6, 8, 'q').set(a + 9, 5, 'xx').set(a + 6, 10, '*'); a = l.g(18, 4); l.set(a + 4, 4, 't').set(a + 8, 4, 'E').set(a + 14, 4, 'G').set(a + 10, 7, 'o');
});
N.cat = make('The Doormat', 'There is a cat on it', 'porch', 80, ['Watch his shadow, then move. When a paw rests, ROLL into it and tickle.', 'If the paw comes along the floor, lie FLAT.'], l => {
  let a = l.g(1, 14); a = l.g(28, 2); l.set(a + 2, 2, 'P').set(a + 4, 2, 'i').set(a + 9, 2, 'i').set(a + 5, 4, '===').set(a + 20, 4, '===').set(a + 6, 5, '*').set(a + 21, 5, '*').set(a + 13, 5, '*').set(a + 10, 4, 'o').set(a + 17, 4, 'o').set(a + 25, 2, 'G'); l.g(1, 14);
}, { boss: 'cat' });

/* ---------- the round, in order ---------- */
const old = (i, theme, par) => ({ ...OLD[i], theme, par }), C = ['The Desk', 'The Storeroom', 'The Recycling Plant', 'Home Street'];
const ORDER = [
  [old(0, 'desk', 45), old(1, 'desk', 55), old(2, 'deskdusk', 60), old(3, 'desk', 50), N.planes, N.stapler],
  [old(4, 'store', 65), N.bands, N.pencils, N.sticky, N.basement, N.dispenser],
  [old(5, 'plant', 65), N.belts, N.crush, N.snip, N.shelf, N.shredder],
  [old(6, 'street', 80), N.roofs, N.climb, N.gauntlet, old(7, 'dawn', 95), N.cat],
];
const out = ORDER.flatMap((L, c) => L.map(l => ({ ...l, group: `${c + 1}. ${C[c]}`, ch: c }))); const w = Math.max(...out.flatMap(l => l.map.map(r => r.length)));
fs.writeFileSync(new URL('../levels.js', import.meta.url), `/* Made by tools/build-levels.mjs. # boxes, = shelf, o tape, * star, ^ tacks, ~ water, F fan, W paper wall, _ plate, D gate, M V moving planks, i sign, C stamp, P start, G mailbox,
   E staple bug, q paper plane, s scissors, t tape gun, j pencil, K crusher, u glue, b rubber band, > < belts, x old shelf, Y paper floor */\nexport const LEVELS = [\n${out.map(l => JSON.stringify(l)).join(',\n')}\n];\n`);
console.log(out.length, 'levels,', out.reduce((a, l) => a + l.par, 0) / 60, 'minutes at par, widest', w, ', tape', out.reduce((a, l) => a + l.map.join('').split('o').length - 1, 0), ', stars', out.map(l => l.map.join('').split('*').length - 1).join(' '));
