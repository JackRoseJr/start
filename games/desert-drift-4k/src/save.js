/* Progress and settings, kept in this browser. The first time, progress comes across from the original Desert Drift.
   Produced by Jack Orville Rose Jr. */
import { TRACKS, CARS } from './data.js';
const KEY = 'desert-drift-4k', fresh = () => ({ version: 1, currency: 0, unlocked_tracks: [TRACKS[0].id], owned_cars: ['buggy'], selected_car: 'buggy', records: {}, total_drift: 0, races_finished: 0 });
const DEF = { master: .8, music: .5, sfx: .8, fps: false, view: 0, shake: true, blur: true, touch: 'auto', touchSteer: 'buttons', touchSize: 1, mouse: false, rumble: true, difficulty: 1, units: 'kmh', quality: 'auto', res: 'auto', keys: {}, track: TRACKS[0].id, mode: 'race' };
let store = {}; try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { }
export const S = { ...DEF, ...(store.settings || {}) }; export let G = { ...fresh(), ...(store.save || {}) }; const old = !!store.save;
const write = () => { try { localStorage.setItem(KEY, JSON.stringify({ save: G, settings: S })); } catch (e) { } };
export const set = (k, v) => { S[k] = v; write(); }; export const keep = write;
/* The original keeps its save in the browser's database, in a small pretend disk */
export async function bringOver() {
  if (old || !window.indexedDB) return false;
  try {
    if (indexedDB.databases) { const l = await indexedDB.databases(); if (!l.some(d => d.name === '/userfs')) return false; }
    const db = await new Promise((ok, no) => { const r = indexedDB.open('/userfs'); r.onupgradeneeded = e => { e.target.transaction.abort(); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); r.onblocked = () => no(new Error('busy')); setTimeout(() => no(new Error('slow')), 2500); });
    try { if (![...db.objectStoreNames].includes('FILE_DATA')) return false; const st = db.transaction('FILE_DATA').objectStore('FILE_DATA'), ask = q => new Promise((ok, no) => { q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }), keys = await ask(st.getAllKeys()), k = keys.find(k => String(k).endsWith('desert_drift_save.json')); if (!k) return false; const f = await ask(db.transaction('FILE_DATA').objectStore('FILE_DATA').get(k)), d = JSON.parse(new TextDecoder().decode(f.contents)); return take(d); } finally { db.close(); }
  } catch (e) { return false; }
}
function take(d) { if (!d || typeof d !== 'object') return false; const ids = TRACKS.map(t => t.id), cars = CARS.map(c => c.id), n = fresh(); n.currency = Math.max(0, Math.floor(+d.currency || 0)); n.unlocked_tracks = [...new Set([ids[0], ...(d.unlocked_tracks || []).filter(x => ids.includes(x))])]; n.owned_cars = [...new Set(['buggy', ...(d.owned_cars || []).filter(x => cars.includes(x))])]; n.selected_car = n.owned_cars.includes(d.selected_car) ? d.selected_car : 'buggy'; for (const id of ids) if (d.records && d.records[id]) n.records[id] = Object.fromEntries(Object.entries(d.records[id]).map(([k, v]) => [k, +v || 0])); n.total_drift = +d.total_drift || 0; n.races_finished = +d.races_finished || 0; if (!n.races_finished && !n.currency) return false; G = n; write(); return true; }
export const record = id => ({ best_lap: 0, best_time: 0, best_place: 0, best_drift: 0, race_medal: 0, trial_medal: 0, ...(G.records[id] || {}) });
export const open = id => G.unlocked_tracks.includes(id), owned = id => G.owned_cars.includes(id), carOf = id => CARS.find(c => c.id === id) || CARS[0];
export function buy(id) { const c = carOf(id); if (owned(id) || G.currency < c.price) return false; G.currency -= c.price; G.owned_cars.push(id); G.selected_car = id; write(); return true; }
export function choose(id) { if (owned(id)) { G.selected_car = id; write(); } }
export function reset() { G = fresh(); write(); }
/* pay out for a finished race, and open the next course */
export function submit(r) {
  const id = r.track_id, rec = record(id), tier = TRACKS.findIndex(t => t.id === id), out = { currency: 0, medal: 0, unlocked: '', lap: false, time: false, drift: false }; let earned = Math.floor(r.drift_total / 25), ok = false;
  if (r.mode === 'race') { earned += Math.floor([400, 250, 150, 75][Math.min(3, Math.max(0, r.place - 1))] * (1 + .3 * tier)); if (!rec.best_place || r.place < rec.best_place) rec.best_place = r.place; if (!rec.best_time || r.total_time < rec.best_time) { rec.best_time = r.total_time; out.time = true; } if (r.place <= 3) { ok = true; out.medal = 4 - r.place; rec.race_medal = Math.max(rec.race_medal, out.medal); } }
  else { const m = TRACKS[tier].drift_medals.filter(t => r.drift_total >= t).length; out.medal = m; earned += m * 150; ok = m >= 1; rec.trial_medal = Math.max(rec.trial_medal, m); }
  if (r.best_lap > 0 && (!rec.best_lap || r.best_lap < rec.best_lap)) { rec.best_lap = r.best_lap; out.lap = true; } if (r.drift_total > rec.best_drift) { rec.best_drift = r.drift_total; out.drift = true; }
  if (ok && tier + 1 < TRACKS.length && !open(TRACKS[tier + 1].id)) { out.unlocked = TRACKS[tier + 1].id; G.unlocked_tracks.push(out.unlocked); }
  G.records[id] = rec; G.total_drift += r.drift_total; G.races_finished++; G.currency += earned; out.currency = earned; write(); return out;
}
export const num = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); export const clock = t => t > 0 ? `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}` : '--:--.--'; export const speed = v => { const k = Math.abs(v) / 11 * 3.6; return Math.floor(S.units === 'mph' ? k * .621371 : k); };
