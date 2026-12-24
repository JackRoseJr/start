// THE LAST WARM THING - the pieces every level is made from
// Produced by Jack Orville Rose Jr
export const g = (x0, x1, y1, y0 = -12) => ({ t: 'solid', x0, x1, y0, y1, ground: 1 });
export const box = (x0, x1, y0, y1) => ({ t: 'solid', x0, x1, y0, y1 });
export const crate = (x, y, o) => ({ t: 'crate', x, y, w: 1.5, h: 1.5, ...o });
export const vine = (x, y, h) => ({ t: 'vine', x, y, h });
export const plate = (id, x, y, w = 1.4) => ({ t: 'plate', id, x, y, w });
export const gate = (x, y, o) => ({ t: 'gate', x, y, h: 5, ...o });
export const pool = (x0, x1, y) => ({ t: 'pool', x0, x1, y: y - 0.05 });
export const line = (x0, x1, y, speed = 3) => ({ t: 'line', x0, x1, y0: y, y1: y, speed });
export const glow = (x, y, w = 2) => ({ t: 'glow', x, y, w });
export const shade = (x, y, w = 1.8) => ({ t: 'shade', x, y, w });
export const rope = (x, y, len) => ({ t: 'rope', x, y, len });
export const thorns = (x0, x1, y) => ({ t: 'thorns', x0, x1, y });
export const hush = (trig, from, end, speed) => ({ t: 'hush', trig, from, end, speed });
export const crusher = (x, y, ph) => ({ t: 'crusher', x, y, w: 1.6, gap: 3.2, per: 2.6, ph });
export const bed = (x0, x1, y) => g(x0, x1, y - 3.4);
export const wall = (y = 0) => box(-30, -3, -12, y + 14);
export const hint = (x0, x1, text, y) => ({ t: 'hint', x0, x1, text, y });
export const cp = (x, y) => ({ x, y });
export const spark = (id, x, y) => ({ t: 'spark', id, x, y });

export const floe = (x, y, w = 2.4) => ({ t: 'floe', x, y, w });
export const crumble = (x, y, w = 2.2) => ({ t: 'crumble', x, y, w });
export const cap = (x, y, v = 14.5, h = 0.8, o) => ({ t: 'cap', x, y, h, w: 1.9, v, ...o });
export const icefall = (x, y, h) => ({ t: 'icefall', x, y, h });
export const wind = (x0, x1, v, per, duty, o) => ({ t: 'wind', x0, x1, v, per, duty, ph: 0, ...o });
export const lift = (x, y, x2, y2, o) => ({ t: 'lift', x, y, x2, y2, w: 3, speed: 2.4, ...o });
export const slope = (id, x, y) => ({ t: 'spark', id, x, y });
