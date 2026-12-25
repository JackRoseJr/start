// Apex Rally X: the rallies and real-road maps that came from the other six rally games, and the stage-by-stage
// changes (surface, width, time of day) their roads ask for. Produced by Jack Orville Rose Jr
//
// Every rally here is a normal Apex location (the same fields as data.js) with real: true and a folder under data/.
// Its index lists groups of stages. A group marked gen is the rally's own generated Apex stages; the others are fixed
// roads that came from TurfWarRally, OffCourseRally and Street Illegal Rally (kit: true), or real roads from the map.

export const SOURCES = {
  apex: { name: 'Apex Rally', tag: 'APEX', col: '#ff5a36' },
  rally: { name: 'Rally!!', tag: 'RALLY!!', col: '#f2b632' },
  split: { name: 'Splitline Rally', tag: 'SPLITLINE', col: '#5fc7ff' },
  wild: { name: 'Wild & Wonderful!', tag: 'W&W', col: '#f0d264' },
  turf: { name: 'TurfWarRally', tag: 'TURFWAR', col: '#6fd36a' },
  off: { name: 'OffCourseRally', tag: 'OFFCOURSE', col: '#e0863a' },
  street: { name: 'Street Illegal Rally', tag: 'STREET', col: '#ff6bb0' },
  kit: { name: 'the garage TurfWarRally, OffCourseRally, Street Illegal Rally and Wild & Wonderful! share', tag: 'TURF GARAGE', col: '#6fd36a' },
};

// what a road's own surface changes about the rally it is in
export const SURFACE = {
  tarmac: { surface: 'tarmac', road: { base: '#3f4043', dark: '#26272a', light: '#58595c', lines: 'center' }, dust: '#a0a0a0', mu: 1.08, B: 11, rough: 0.014, bankK: 3, snowBank: 0 },
  gravel: { surface: 'gravel', road: { base: '#8f7b62', dark: '#5f5040', light: '#b3a088' }, dust: '#a8957a', mu: 0.78, B: 6, rough: 0.06, bankK: 0, snowBank: 0 },
  snow: { surface: 'snow', road: { base: '#dfe5ea', dark: '#8a8178', light: '#f6f8fa' }, dust: '#f2f6fb', mu: 0.72, B: 5.2, offMu: 0.42, rough: 0.03, bankK: 0, snowBank: 0.7, snowfall: true,
    col: { g1: '#e8edf2', g2: '#d3dbe3', rock: '#55585c', verge: '#d8dde2', bed: '#cfdce5' }, grass: { density: 0 } },
};
// the rally with one road's own surface, width and anything else it carries
export function stageLoc(loc, r) {
  if (!r) return loc;
  let out = loc;
  if (r.surface && SURFACE[r.surface] && (r.surface !== loc.surface || (r.surface === 'tarmac' && !loc.road.lines && !loc.kit))) {
    const o = SURFACE[r.surface];
    out = { ...loc, ...o, road: loc.kitRoad && loc.kitRoad[r.surface] ? { ...o.road, ...loc.kitRoad[r.surface] } : o.road };
    if (o.col) { out.col = { ...loc.col, ...o.col }; out.trees = { ...loc.trees, snowy: true }; out.grass = { ...loc.grass, ...o.grass }; }
    else { out.col = loc.surface === 'snow' ? { ...loc.col } : loc.col; }
  }
  if (r.w) out = { ...out, roadW: r.w };
  return out;
}

export function addPacks(LOCATIONS) {
  const by = (id) => LOCATIONS.find((l) => l.id === id);
  const clone = (base, o) => { const b = by(base), l = { ...b, ...o }; for (const k of ['curves', 'trees', 'grass', 'col', 'road', 'sky']) l[k] = { ...b[k], ...(o[k] || {}) }; return l; };
  for (const l of LOCATIONS) l.grp = l.real ? 'real' : 'world';

  // ---- more real roads, from Rally!!
  const real = (id, base, name, unit, o = {}) => LOCATIONS.push(clone(base, { id, dir: id, name, title: 'Real roads', real: true, unit, grp: 'real', stages: [], ...o }));
  real('me', 'vt', 'Maine', 'County', { trees: { types: ['spruce', 'pine', 'birch', 'spruce'], density: 1.0, far: 0.8 } });
  real('ms', 'de', 'Mississippi', 'County', { trees: { types: ['pine', 'oak', 'oak', 'pine'], density: 0.9, far: 0.7 }, time: 'summer_heat' });
  real('mt', 'wy', 'Montana', 'County');
  real('ne', 'sd', 'Nebraska', 'County');
  real('pr', 'hi', 'Puerto Rico', 'Municipality', { trees: { types: ['palm', 'jungle', 'oak', 'bush'], density: 0.9, far: 0.7 } });

  // ---- the ten Apex rallies gain the fixed stages the other games built for the same country
  const merged = { fin: 'k_fin', swe: 'k_swe', mon: 'k_mon', wal: 'k_wal', ken: 'k_ken', gre: 'k_gre', jap: 'k_jap', chl: 'k_chl', isl: 'k_isl' };
  for (const [id, dir] of Object.entries(merged)) { const l = by(id); Object.assign(l, { real: true, kit: true, dir, unit: 'Stages from', grp: 'world' }); }

  // ---- and twenty-six more countries and places
  const kit = (id, base, name, title, o = {}) => LOCATIONS.push(clone(base, { id, dir: 'k_' + id, name, title, real: true, kit: true, unit: 'Stages from', grp: 'world', stages: [], snowLine: undefined, ...o }));
  const desert = { g1: '#d2a86a', g2: '#c49858', rock: '#a87848', verge: '#d8b078', bed: '#b08a58' }, sandRoad = { base: '#c9a070', dark: '#9a7648', light: '#e6c898' };
  const red = { g1: '#b5552f', g2: '#c8703c', rock: '#8a3f28', verge: '#c0623a', bed: '#8a4a30' }, redRoad = { base: '#c26a3e', dark: '#8f4526', light: '#e08a58' };
  kit('mex', 'ken', 'Mexico', 'Sierra gravel', { amp: 70, scale: 520, ridgeAmp: 20, mountains: 420, col: { g1: '#b08a56', g2: '#9a7a48', rock: '#a0583a', verge: '#c49a62', bed: '#8a6a48' }, road: { base: '#b89a6a', dark: '#8a6f48', light: '#d8be90' }, dust: '#c9a878', trees: { types: ['cactus', 'bush', 'acacia', 'cactus'], density: 0.3, far: 0.4 }, grass: { density: 0.3, base: '#6b5a2a', tip: '#c9b06a' } });
  kit('por', 'gre', 'Portugal', 'Dusty gravel', { col: { g1: '#7a7d48', g2: '#9a8f5a' }, trees: { types: ['eucalyptus', 'pine', 'olive', 'bush'], density: 0.7, far: 0.6 } });
  kit('aus', 'ken', 'Australia', 'Red centre', { col: red, road: redRoad, dust: '#d0744a', trees: { types: ['eucalyptus', 'bush', 'acacia'], density: 0.3, far: 0.5 }, grass: { density: 0.5, base: '#7a6a30', tip: '#d8c070' } });
  kit('sco', 'wal', 'Scotland', 'Highland moor', { amp: 70, ridgeAmp: 30, mountains: 700, fog: 1.6, col: { g1: '#5a6a3a', g2: '#6f5a52' }, trees: { types: ['pine', 'birch', 'bush', 'heather'], density: 0.35, far: 0.5 } });
  kit('nor', 'swe', 'Norway', 'Fjord snow', { amp: 110, ridgeAmp: 50, mountains: 1200, water: 0.22, trees: { types: ['spruce', 'pine', 'birch'], density: 0.8, far: 0.5, snowy: true } });
  kit('cro', 'mon', 'Croatia', 'Coastal tarmac', { amp: 80, col: { g1: '#8e8a5a', g2: '#a89d6c', rock: '#cfc8b8', verge: '#8a8468', bed: '#8a8468' }, trees: { types: ['cypress', 'olive', 'pine', 'bush'], density: 0.5, far: 0.5 }, time: 'noon' });
  kit('arg', 'chl', 'Argentina', 'Pampa gravel', { amp: 45, ridgeAmp: 12, grass: { density: 0.9, base: '#5a5a2a', tip: '#cfc27a' } });
  kit('nzl', 'wal', 'New Zealand', 'Green hill gravel', { overcast: false, wet: false, fog: 0.8, mu: 0.8, amp: 65, col: { g1: '#4f8a34', g2: '#6fa040' }, grass: { density: 0.95, base: '#2f5a1e', tip: '#9ac84e' }, trees: { types: ['oak', 'cedar', 'bush', 'eucalyptus'], density: 0.6, far: 0.6 }, time: 'morning' });
  kit('mar', 'sar', 'Morocco', 'Sahara sand', { amp: 30, scale: 500, ridgeAmp: 14, rocks: 0.5, water: 0, col: desert, road: sandRoad, dust: '#dcb888', trees: { types: ['palm', 'bush'], density: 0.08, far: 0.3 }, grass: { density: 0.05, base: '#8a7a40', tip: '#d8c888' } });
  kit('can', 'fin', 'Canada', 'Maple forest', { trees: { types: ['spruce', 'pine', 'birch', 'oak'], density: 1.0, far: 0.6 }, time: 'autumn_afternoon', mountains: 900 });
  kit('ita', 'gre', 'Italy', 'White gravel hills', { amp: 50, ridgeAmp: 12, col: { g1: '#8a9048', g2: '#b0a45c' }, road: { base: '#d8d0bc', dark: '#a8a08c', light: '#f0eadc' }, dust: '#e6dfcc', trees: { types: ['cypress', 'olive', 'oak', 'bush'], density: 0.4, far: 0.5 } });
  kit('irl', 'wal', 'Ireland', 'Emerald lanes', { col: { g1: '#3f8a30', g2: '#5aa03c' }, grass: { density: 1.0, base: '#245a1a', tip: '#86c04a' }, trees: { types: ['oak', 'birch', 'bush'], density: 0.45, far: 0.5 } });
  kit('egy', 'sar', 'Egypt', 'Pharaoh dunes', { amp: 22, scale: 420, ridgeAmp: 18, rocks: 0.2, water: 0, col: desert, road: sandRoad, dust: '#e6c898', trees: { types: ['palm'], density: 0.05, far: 0.3 }, grass: { density: 0 } });
  kit('bra', 'wal', 'Brazil', 'Rainforest mud', { fog: 1.8, col: { g1: '#2f6a28', g2: '#3f7a2c', verge: '#7a4030', bed: '#5a3a2a' }, road: { base: '#a2472c', dark: '#73301c', light: '#c46a48' }, dust: '#a85a3c', trees: { types: ['jungle', 'palm', 'jungle', 'bush'], density: 1.0, far: 0.8 }, grass: { density: 1.0, base: '#1f4a18', tip: '#6aa83c' } });
  kit('sui', 'mon', 'Switzerland', 'Alpine pass', { snowLine: 110, trees: { types: ['spruce', 'pine', 'spruce'], density: 0.5, far: 0.5 }, col: { g1: '#4f8a3a', g2: '#7a9a50' } });
  kit('fra', 'mon', 'France', "Col d'Alpine", { snowLine: 150 });
  kit('tha', 'wal', 'Thailand', 'Jungle red mud', { fog: 1.5, col: { g1: '#2f6a2a', g2: '#3f7f30', verge: '#8a4a34', bed: '#5a3a2a' }, road: { base: '#9a4a36', dark: '#6a2f20', light: '#bf6c50' }, dust: '#a85a44', trees: { types: ['palm', 'jungle', 'bush', 'jungle'], density: 1.0, far: 0.8 }, grass: { density: 1.0, base: '#1f4a18', tip: '#74b040' } });
  kit('mtn', 'fin', 'Montana', 'Big sky gravel', { amp: 60, mountains: 1100, water: 0.08, trees: { types: ['pine', 'spruce', 'pine'], density: 0.5, far: 0.4 }, grass: { density: 0.8, base: '#5a5a2a', tip: '#d2c070' }, col: { g1: '#7a7a3e', g2: '#9a904a' } });
  kit('usa', 'fin', 'Pinehollow Country Club', 'Fairways and cart paths', { water: 0.1, amp: 14, ridgeAmp: 3, crests: 1.2, mountains: 200, col: { g1: '#3f7a2e', g2: '#4f8a36', verge: '#4f8a36', bed: '#3f6a2a' }, road: { base: '#4a7434', dark: '#3a5f28', light: '#5c8840' }, dust: '#7fa85a', trees: { types: ['oak', 'pine', 'birch'], density: 0.5, far: 0.5 }, grass: { density: 0.9, base: '#2f6a22', tip: '#8fc850' }, kitRoad: { tarmac: {} }, mu: 0.8 });
  kit('ufl', 'sar', 'Florida', 'Sandy cart paths', { amp: 8, ridgeAmp: 0, water: 0.25, mountains: 0, rocks: 0.02, col: { g1: '#5f9a40', g2: '#7aa850', verge: '#c9b488', bed: '#a89868' }, trees: { types: ['palm', 'oak', 'bush', 'palm'], density: 0.45, far: 0.5 }, grass: { density: 0.9, base: '#3a6a22', tip: '#a0cc5a' } });
  kit('uaz', 'ken', 'Arizona', 'Red rock canyon', { amp: 60, ridgeAmp: 40, mountains: 600, col: red, road: redRoad, dust: '#d0744a', trees: { types: ['cactus', 'bush'], density: 0.25, far: 0.3 }, grass: { density: 0.2, base: '#7a6a30', tip: '#c8b070' } });
  kit('uco', 'chl', 'Colorado', 'Aspen divide', { mountains: 1500, trees: { types: ['birch', 'spruce', 'pine', 'birch'], density: 0.8, far: 0.6 }, time: 'autumn_golden' });
  kit('uak', 'swe', 'Alaska', 'Denali haul road', { amp: 60, ridgeAmp: 30, mountains: 1800, trees: { types: ['spruce'], density: 0.5, far: 0.4, snowy: true } });
  kit('uhi', 'hi', 'Hawaii', 'Volcano coast', {});
  kit('offr', 'wal', 'Off-road', 'No road is a road', { overcast: false, fog: 0.9, rough: 0.1, amp: 55, trees: { types: ['oak', 'pine', 'bush', 'birch'], density: 0.6, far: 0.6 }, time: 'noon' });
  kit('fan', 'jap', 'Fantasy', 'Mushroom hollows and crystal wastes', { surface: 'gravel', mu: 0.8, B: 6, rough: 0.05, bankK: 0, amp: 60, col: { g1: '#3a6a5a', g2: '#5a4a8a', rock: '#7a6aa8', verge: '#6a5a8a', bed: '#4a3a6a' }, road: { base: '#8a7ab0', dark: '#5a4a80', light: '#b0a0d8' }, dust: '#c0b0f0', trees: { types: ['shroom', 'fae', 'crystal', 'fae'], density: 0.8, far: 0.6 }, grass: { density: 0.8, base: '#2a5a4a', tip: '#7af0c0' }, time: 'sunset' });
  return LOCATIONS;
}
