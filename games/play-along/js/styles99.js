/* All 99 Lemo-Opuscar styles as switchable looks. Twelve are hand-built in themes.js; the other 87 are built here
   from one compact row each: palette, fonts, background motif, chord lettering, chart cells, entrance, overlay.
   To add or tune a style, edit its row. Row: [num, slug, name, bg, fg, accent, current-cell, box, chordFont, labelFont, motif, letter, cell, entry, overlay] */
(function (root) {
  'use strict';
  const VP = root.VP; const TAU = Math.PI * 2;
  const HAND = { '24': 'papercut', '02': 'newsreel', '77': 'neon', '67': 'keynote', '16': 'chalkboard', '44': 'blueprint', '38': 'artdeco', '34': 'popart', '23': 'ukiyoe', '26': 'glass', '53': 'anime80', '76': 'scope' };
  const ROWS = [
    ['01', 'caption-news', 'Caption News', '#0E0E0C', '#F7F5EF', '#FFC21A', '#FFC21A', '#1a1a17', 'Archivo Black', 'Archivo', 'dark', 'flat', 'box', 'slide', ''],
    ['03', 'countdown', 'Live Countdown Split-screen', '#06080A', '#F2F5F7', '#FF5B1F', '#FF3B30', '#0B0E11', 'Barlow Condensed:700', 'IBM Plex Mono', 'grid', 'flat', 'bracket', 'slam', ''],
    ['04', 'city-symphony', 'City Symphony', '#EDE8DF', '#111111', '#D9772F', '#D9772F', '#ffffff', 'Oswald:600', 'Oswald', 'paper', 'flat', 'line', 'slide', 'grain'],
    ['05', 'visual-investigation', 'Visual Investigation', '#0B0C0E', '#ECEAE4', '#FF4A2E', '#FF4A2E', '#141619', 'Inter:700', 'IBM Plex Mono', 'grid', 'flat', 'bracket', 'wipe', ''],
    ['06', 'kino-montage', 'Constructivist Montage', '#EDE4D0', '#141210', '#D52B1E', '#D52B1E', '#EDE4D0', 'Oswald:700', 'Oswald', 'diagonal', 'offset', 'box', 'slam', 'grain'],
    ['07', 'telestrator', 'Sports Telestrator', '#0C1411', '#F4F1E8', '#FFD400', '#3FD8FF', '#080C0E', 'Barlow Condensed:700', 'Barlow Condensed', 'field', 'stroke', 'round', 'pop', ''],
    ['08', 'news-package', 'Broadcast News Package', '#121417', '#FFFFFF', '#F2CF1D', '#F2CF1D', '#1B1E23', 'Inter Tight:700', 'Inter', 'gradient', 'flat', 'box', 'slide', ''],
    ['09', 'crayon-book', 'Crayon Picture Book', '#F4EFE3', '#3a2d24', '#E8644A', '#F2C14E', '#fffaf0', 'Patrick Hand', 'Patrick Hand', 'paper', 'crayon', 'hand', 'pop', 'grain'],
    ['10', 'watercolor', 'Watercolor Brush', '#F3E2C8', '#3a2f28', '#C8442A', '#C8442A', '#f6eddb', 'Cormorant Garamond:700', 'Caveat', 'washes', 'flat', 'wash', 'fade', 'grain'],
    ['11', 'impasto', 'Impasto Oil Painting', '#2b2a3a', '#F6C0A0', '#D97757', '#D97757', '#3a3748', 'Cormorant Garamond:700', 'Cormorant Garamond', 'strokes', 'shadow', 'round', 'fade', 'grain'],
    ['12', 'urban-sketch', 'Urban Sketch · Pen & Wash', '#F4EFE4', '#2a2520', '#C9573F', '#9FBCD6', '#fbf8f1', 'Caveat:700', 'Caveat', 'washes', 'flat', 'hand', 'wipe', 'grain'],
    ['13', 'colored-pencil', 'Colored-Pencil Science Illustration', '#F8F4EA', '#4D3018', '#BD763B', '#8DAA45', '#fffdf6', 'Caveat:700', 'Patrick Hand', 'paper', 'crayon', 'hand', 'wipe', 'grain'],
    ['14', 'one-line', 'One-line Drawing', '#F6F3EC', '#1D1A17', '#1D1A17', '#1D1A17', '#F6F3EC', 'Caveat:700', 'Caveat', 'paper', 'outline', 'line', 'wipe', ''],
    ['15', 'whiteboard', 'Whiteboard Explainer', '#F7F8F6', '#23262C', '#2A5CB3', '#2A5CB3', '#ffffff', 'Permanent Marker', 'Patrick Hand', 'board', 'flat', 'hand', 'wipe', ''],
    ['17', 'sketchnote', 'Sketchnote', '#FBFAF6', '#1E1E22', '#F5AA00', '#F5AA00', '#ffffff', 'Kalam:700', 'Patrick Hand', 'dots', 'shadow', 'hand', 'pop', ''],
    ['18', 'stick-explainer', 'Stick-figure Explainer', '#F3F0EA', '#24242C', '#EB4A2A', '#EB4A2A', '#E9E4DA', 'Jost:700', 'Jost', 'paper', 'flat', 'hand', 'pop', ''],
    ['19', 'ipad-sketch', 'Tablet Sketch Explainer', '#F3EADB', '#43362E', '#DC6A4C', '#F1C04F', '#fbf5ea', 'Caveat:700', 'Caveat', 'paper', 'flat', 'round', 'wipe', ''],
    ['20', 'marker-paper', 'Marker on Paper', '#FAF9F5', '#1B1C20', '#E23B2E', '#2456D6', '#ffffff', 'Permanent Marker', 'Patrick Hand', 'paper', 'flat', 'hand', 'wipe', ''],
    ['21', 'ink-wash', 'Chinese Ink Wash', '#EFE8D8', '#1a1714', '#B02E22', '#2a2622', '#f5f0e4', 'Cormorant Garamond:700', 'Cormorant Garamond', 'ink', 'ink', 'line', 'fade', 'grain'],
    ['22', 'shadow-puppet', 'Shadow Puppetry', '#2a1208', '#F2C98A', '#E0562B', '#E0562B', 'rgba(20,8,4,.85)', 'Cormorant Garamond:700', 'Cormorant Garamond', 'lamp', 'silhouette', 'box', 'fade', 'vignette'],
    ['25', 'paper-lantern', 'Paper-cut Lightbox', '#0A1330', '#F0C890', '#FFB862', '#C07850', '#0E1532', 'Cormorant Garamond:700', 'Cormorant Garamond', 'hills', 'glow', 'paper', 'drop', 'vignette'],
    ['27', 'gilded-illumination', 'Gilded Illumination', '#EFE2C4', '#2A1A10', '#C8321F', '#22379A', '#f6ecd3', 'UnifrakturMaguntia', 'EB Garamond', 'parchment', 'gilt', 'double', 'fade', 'grain'],
    ['28', 'risograph', 'Risograph', '#F4EEE2', '#0078BF', '#FF48B0', '#0078BF', '#FFD3EA', 'Bricolage Grotesque:800', 'Jost', 'halftone', 'riso', 'box', 'print', 'grain'],
    ['29', 'halftone-dossier', 'Halftone Dossier', '#E9E2D0', '#1c1a17', '#C8321F', '#1c1a17', '#f3eee1', 'Bagel Fat One', 'Courier Prime', 'halftone', 'stroke', 'paper', 'print', 'grain'],
    ['30', 'woodcut', 'Woodcut', '#efe6d2', '#1b1712', '#c4622d', '#c4622d', '#efe6d2', 'IM Fell English SC', 'IM Fell English', 'laid', 'carved', 'hatch', 'slam', 'grain'],
    ['31', 'engraving', 'Copperplate Engraving', '#F1E8D2', '#1C1510', '#7a2c1e', '#1C1510', '#f6efdd', 'Pinyon Script', 'EB Garamond', 'hatching', 'flat', 'double', 'fade', 'grain'],
    ['32', 'silkscreen-poster', 'Silkscreen Poster', '#F6CD98', '#1E3B3F', '#EE9A73', '#3E7079', '#FBE6B4', 'Outfit:800', 'Outfit', 'bands', 'offset', 'box', 'print', 'grain'],
    ['33', 'printed-long-take', 'Printed Long Take', '#16171B', '#EDE5CD', '#C4332B', '#DFA443', '#202228', 'Old Standard TT:700', 'Old Standard TT', 'dark', 'flat', 'double', 'fade', 'grain'],
    ['35', 'vintage-collage', 'Vintage Collage', '#ECDFC2', '#221C17', '#C65F3A', '#2F7F7A', '#F6EEDB', 'Alfa Slab One', 'Courier Prime', 'scraps', 'offset', 'slip', 'drop', 'grain'],
    ['36', 'swiss-motion', 'Swiss Motion Graphics', '#EAE9E5', '#111111', '#E30613', '#E30613', '#EAE9E5', 'Archivo:800', 'Archivo', 'swiss', 'flat', 'line', 'slide', ''],
    ['37', 'spy-titles', 'Spy Titles', '#1B1714', '#EFE4C9', '#D23A22', '#D23A22', '#241f1b', 'League Spartan:800', 'League Spartan', 'stripes', 'flat', 'box', 'wipe', 'grain'],
    ['39', 'pictogram-motion', 'Pictogram Motion', '#F2F2EE', '#1a1a1a', '#0A7CFF', '#0A7CFF', '#ffffff', 'Inter Tight:800', 'Inter Tight', 'plain', 'flat', 'round', 'pop', ''],
    ['40', 'bauhaus-shapes', 'Bauhaus Shapes', '#F8F7F3', '#161C3A', '#0E9F7A', '#2138C8', '#D5DCEE', 'Jost:700', 'Jost', 'bauhaus', 'flat', 'box', 'slide', ''],
    ['41', 'flat-space-explainer', 'Flat Space Explainer', '#1D2052', '#F4F6FF', '#3FD8AE', '#4D7CFE', '#252A63', 'Jost:700', 'Jost', 'stars', 'flat', 'round', 'pop', ''],
    ['42', 'text-flash-cuts', 'Text Flash Cuts', '#0A0A0C', '#F2EFE8', '#D4162B', '#D4162B', '#1B1B1F', 'Anton', 'Oswald', 'dark', 'flat', 'box', 'slam', ''],
    ['43', 'silhouette-rhythm', 'Silhouette Rhythm', '#1A083D', '#FFF6DC', '#FFB347', '#E0245C', '#380A52', 'Anton', 'Barlow Condensed', 'sunset', 'silhouette', 'box', 'slam', ''],
    ['45', 'iso-infographic', 'Isometric Infographic', '#F4F1F8', '#231A2C', '#7B5CFF', '#7B5CFF', '#ffffff', 'Rubik:700', 'Rubik', 'iso', 'shadow', 'round', 'pop', ''],
    ['46', 'teardown', 'Teardown', '#0D0E10', '#F1EFE9', '#FF6B3D', '#FF6B3D', '#34363A', 'Inter:700', 'IBM Plex Mono', 'grid', 'flat', 'bracket', 'wipe', ''],
    ['47', 'hardcore-info', 'Hardcore Info', '#F6F5F0', '#141414', '#E8472A', '#141414', '#FBFBF9', 'IBM Plex Sans:700', 'IBM Plex Mono', 'grid', 'flat', 'line', 'slide', ''],
    ['48', 'precise-mechanism', 'Precise Mechanism', '#F3F0EA', '#25282D', '#E8472A', '#E6B94F', '#DDD8CF', 'Inter:700', 'IBM Plex Mono', 'grid', 'flat', 'round', 'wipe', ''],
    ['49', 'instruction-manual', 'Instruction Manual', '#F4F1EA', '#1E1D1B', '#F2C230', '#F7D35A', '#ffffff', 'Inter:800', 'Inter', 'plain', 'flat', 'box', 'slide', ''],
    ['50', 'pen-plotter', 'Pen Plotter', '#F1ECDF', '#16161C', '#CC221A', '#16161C', '#F1ECDF', 'Space Mono:700', 'Space Mono', 'plotter', 'outline', 'line', 'wipe', 'grain'],
    ['51', 'assembly-line-diagram', 'Assembly-line Diagram', '#F2ECE0', '#1D2030', '#E04A2F', '#24345A', '#FBF7EE', 'Rubik:700', 'Rubik', 'iso', 'flat', 'box', 'slide', ''],
    ['52', 'rubber-hose', 'Rubber-hose Cartoon', '#F1E3C2', '#1a1410', '#C8321F', '#1a1410', '#f7ecd2', 'Titan One', 'Oleo Script', 'vignette', 'stroke', 'round', 'pop', 'film'],
    ['54', 'scifi-toon', 'Sci-fi Toon', '#0E1430', '#E8F6FF', '#36E2C8', '#FF6FA8', '#18204a', 'Rubik:700', 'Rubik', 'stars', 'glow', 'round', 'pop', ''],
    ['55', 'midcentury-toon', 'Mid-century Toon', '#F3E4C0', '#2a2420', '#E2683C', '#2F8C8C', '#fbf1d8', 'Oleo Script:700', 'Alfa Slab One', 'boomerang', 'shadow', 'round', 'pop', 'grain'],
    ['56', 'comic-history', 'Comic History Cartoon', '#F1E8D2', '#2B2219', '#C8463A', '#6E93D6', '#ffffff', 'Lilita One', 'IM Fell English SC', 'halftone', 'stroke', 'slip', 'pop', 'grain'],
    ['57', 'manga-panels', 'Manga Panels', '#F3F0E8', '#121212', '#F03C1E', '#121212', '#ffffff', 'Dela Gothic One', 'Inter', 'speed', 'stroke', 'box', 'slam', ''],
    ['58', 'pixel-rpg', 'Pixel RPG', '#5c94fc', '#fcfcfc', '#f8d830', '#3c64d8', '#2038a8', 'Press Start 2P', 'Press Start 2P', 'pixelsky', 'stroke', 'window', 'flicker', ''],
    ['59', 'hd-2d', 'HD-2D', '#1d2438', '#F4E6C8', '#E8B04A', '#6C4CC8', 'rgba(20,24,44,.88)', 'Cinzel:700', 'Cormorant Garamond', 'bokeh', 'gilt', 'window', 'fade', 'vignette'],
    ['60', 'microgame', 'Microgame', '#2A0F5C', '#FFFFFF', '#FFC928', '#FF2E88', '#3a1a78', 'Titan One', 'Fredoka', 'checker', 'stroke', 'round', 'pop', ''],
    ['61', 'game-show', 'Game Show', '#FFB870', '#1b1b2f', '#FF5FA2', '#FF5FA2', '#FFF3D6', 'Fredoka:700', 'Fredoka', 'sunburst', 'telop', 'round', 'pop', ''],
    ['62', 'ascii-crt', 'ASCII CRT', '#0c0802', '#ffb000', '#ffe7a8', '#ffb000', '#120b02', 'VT323', 'VT323', 'crt', 'glow', 'bracket', 'flicker', 'scan'],
    ['63', 'silent-film', '1920s Silent Film', '#141210', '#EFE8D8', '#EFE8D8', '#EFE8D8', '#1d1a17', 'Playfair Display SC:700', 'Old Standard TT', 'curtain', 'flat', 'double', 'fade', 'film'],
    ['64', 'backrooms', 'Backrooms', '#D5BD66', '#2b2416', '#4D3D26', '#8C763C', '#e3cf7f', 'Courier Prime:700', 'Courier Prime', 'wallpaper', 'flat', 'box', 'flicker', 'grain'],
    ['65', 'scratch-film', 'Scratch Film', '#050403', '#FFF4DC', '#FFC81C', '#FF3220', '#14100c', 'Jost:700', 'IBM Plex Mono', 'dark', 'scratch', 'box', 'flicker', 'film'],
    ['66', 'double-exposure', 'Double Exposure', '#0e1116', '#EEF2F6', '#B3DBFF', '#3B3F44', 'rgba(20,24,30,.8)', 'Cormorant Garamond:700', 'Inter', 'mist', 'glow', 'line', 'fade', 'vignette'],
    ['68', 'living-screencast', 'Living Screencast', '#F2F3F7', '#1d1f24', '#3B6CF6', '#3B6CF6', '#ffffff', 'Inter:700', 'Inter', 'window', 'flat', 'round', 'rise', ''],
    ['69', 'hologram-hud', 'Hologram HUD', '#03121a', '#9ff6ff', '#29e0ff', '#0b4a5e', 'rgba(8,40,52,.7)', 'Space Grotesk:700', 'Space Mono', 'hud', 'glow', 'bracket', 'flicker', 'scan'],
    ['70', 'desktop-flythrough', 'Desktop Flythrough', '#E7E4F3', '#1D1A2E', '#6B4CE6', '#6B4CE6', '#FCFBFF', 'Inter:700', 'DM Mono', 'gradient', 'shadow', 'round', 'rise', ''],
    ['71', 'spreadsheet', 'Spreadsheet', '#F1F0EB', '#17120A', '#E8382D', '#B8F25A', '#ffffff', 'Inter:800', 'IBM Plex Mono', 'cells', 'flat', 'box', 'slide', ''],
    ['72', 'one-bit-dither', 'One-bit Dither', '#E9E6D6', '#16161A', '#16161A', '#16161A', '#E9E6D6', 'Space Mono:700', 'Space Mono', 'dither', 'flat', 'box', 'flicker', ''],
    ['73', 'circuit-board', 'Circuit Board', '#05190F', '#F2EEE1', '#D9B25B', '#1C6A44', 'rgba(6,30,18,.9)', 'Space Grotesk:700', 'Space Mono', 'circuit', 'glow', 'bracket', 'wipe', ''],
    ['74', 'firefly-pointillism', 'Firefly Pointillism', '#050708', '#F5ECC6', '#EEF5D6', '#A3B286', 'rgba(10,14,12,.85)', 'Cormorant Garamond:700', 'Cormorant Garamond', 'fireflies', 'glow', 'line', 'fade', ''],
    ['75', 'flow-field', 'Flow Field', '#ECE0C4', '#262C38', '#9E6828', '#2C3A4A', '#f3ead4', 'Newsreader:700', 'Newsreader', 'flow', 'flat', 'line', 'fade', 'grain'],
    ['78', 'brick-toy', 'Brick Toy', '#F2F2EE', '#1B2A34', '#C91A09', '#0055BF', '#F2CD37', 'Lilita One', 'Fredoka', 'studs', 'stroke', 'brick', 'drop', ''],
    ['79', 'paper-popup', 'Paper Pop-up', '#EFE6D6', '#2a2420', '#E2683C', '#3D6B59', '#fbf5ea', 'Fraunces:700', 'Fraunces', 'layers', 'shadow', 'paper', 'drop', ''],
    ['80', 'tilt-shift', 'Tilt-shift Miniature', '#cfe3d4', '#1f2a24', '#F2A23A', '#2E7D5B', 'rgba(255,255,255,.85)', 'Overpass:800', 'Overpass', 'bokeh', 'shadow', 'round', 'rise', 'vignette'],
    ['81', 'lowpoly-island', 'Low-poly Island', '#8fd3e8', '#14323d', '#F2A23A', '#2a8c7a', 'rgba(255,255,255,.85)', 'Quicksand:700', 'Quicksand', 'lowpoly', 'shadow', 'round', 'pop', ''],
    ['82', 'glass-product', 'Glass Product', '#0d0f14', '#F2F4F7', '#8BB8FF', '#2a3a5a', 'rgba(255,255,255,.08)', 'Inter Tight:700', 'Inter Tight', 'glassbg', 'glass', 'glass', 'rise', ''],
    ['83', 'memphis-diorama', 'Memphis Diorama', '#FFFCF6', '#25214A', '#FF7EB3', '#5CC8FF', '#FFD36E', 'Rubik:700', 'Rubik', 'memphis', 'offset', 'box', 'pop', ''],
    ['84', 'isometric-picture-book', 'Isometric Picture Book', '#F1E8D8', '#2A2E29', '#D0573A', '#3D6B59', '#f8f1e3', 'Newsreader:700', 'Newsreader', 'iso', 'shadow', 'round', 'fade', 'grain'],
    ['85', 'crayon-world', 'Crayon World', '#EAF4D9', '#2a3020', '#C8452F', '#6CB24A', '#ffffff', 'Patrick Hand', 'Patrick Hand', 'grass', 'crayon', 'hand', 'pop', 'grain'],
    ['86', 'satellite-briefing', 'Satellite Briefing', '#070B0E', '#F2F5F6', '#FFBE55', '#FFBE55', 'rgba(14,20,24,.85)', 'Barlow Condensed:700', 'IBM Plex Mono', 'contours', 'flat', 'bracket', 'wipe', ''],
    ['87', 'briefing-board', 'Briefing Board', '#2b2723', '#F2EAD8', '#C8321F', '#C8321F', '#efe6d0', 'Special Elite', 'Special Elite', 'cork', 'flat', 'slip', 'drop', 'vignette'],
    ['88', 'lidar-survey', 'LiDAR Survey', '#05080A', '#E2F3DC', '#D4FFF0', '#1F3F35', 'rgba(8,16,14,.85)', 'Barlow Condensed:700', 'Barlow Condensed', 'points', 'glow', 'bracket', 'wipe', ''],
    ['89', 'microscope', 'Microscope', '#0B0D0F', '#F4F1EC', '#7FE0C4', '#2A3036', '#181B1F', 'Inter:700', 'IBM Plex Mono', 'cells_bio', 'glow', 'round', 'fade', 'vignette'],
    ['90', 'archive-lighttable', 'Archive Light Table', '#F7F9FB', '#15171A', '#FF5A1F', '#FF5A1F', '#ffffff', 'Inter:700', 'IBM Plex Mono', 'lighttable', 'flat', 'paper', 'drop', ''],
    ['91', 'security-xray', 'Security X-ray', '#080F1A', '#cfe8ff', '#FF8C3A', '#1b4a7a', 'rgba(10,30,52,.85)', 'IBM Plex Sans:700', 'IBM Plex Mono', 'xray', 'glow', 'bracket', 'wipe', 'scan'],
    ['92', 'dark-documentary', 'Dark Documentary', '#0f1114', '#EEF2F6', '#F2C48D', '#3B3F44', 'rgba(28,31,36,.85)', 'IBM Plex Sans:600', 'JetBrains Mono', 'dark', 'flat', 'line', 'fade', 'grain'],
    ['93', 'thermal-camera', 'Thermal Camera', '#000008', '#FFFFFF', '#FFBF21', '#DB3352', 'rgba(18,5,84,.8)', 'IBM Plex Mono:700', 'IBM Plex Mono', 'thermal', 'flat', 'bracket', 'flicker', 'scan'],
    ['94', 'dataviz', 'Data Visualization', '#FBF8F2', '#1a1a1a', '#D1495B', '#00798C', '#ffffff', 'Newsreader:700', 'Inter', 'plain', 'flat', 'line', 'rise', ''],
    ['95', 'white-model', 'White Model', '#F3F3F1', '#1c1c1c', '#7a7a76', '#1c1c1c', '#ffffff', 'Inter Tight:700', 'IBM Plex Mono', 'iso', 'shadow', 'round', 'rise', ''],
    ['96', 'data-physical', 'Data Physicalization', '#C4BEB4', '#1C1D20', '#D4521C', '#1C1D20', '#d6d1c7', 'Inter:700', 'Inter', 'plain', 'shadow', 'round', 'drop', ''],
    ['97', 'transit-map', 'Transit Map', '#F2EEE5', '#1B1C1E', '#E3002B', '#E3002B', '#ffffff', 'Inter:700', 'Inter', 'transit', 'flat', 'station', 'pop', ''],
    ['98', 'map-explainer', 'Map Explainer', '#0E2230', '#F4E6CF', '#FFA63D', '#1F5A5C', 'rgba(14,34,48,.9)', 'Barlow Condensed:700', 'Barlow Condensed', 'contours', 'flat', 'box', 'wipe', ''],
    ['99', 'pip-simulation', 'Picture-in-Picture Simulation', '#262A3B', '#F4F5FA', '#F6BE45', '#4A6FE3', '#313650', 'Space Grotesk:700', 'Space Grotesk', 'window', 'flat', 'round', 'rise', '']
  ];

  // ---------- helpers ----------
  const hex = c => { const n = parseInt(c.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const isHex = c => /^#[0-9a-f]{6}$/i.test(c);
  const mix = (a, b, t) => { if (!isHex(a) || !isHex(b)) return a; const x = hex(a), y = hex(b); return 'rgb(' + x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',') + ')'; };
  const lum = c => { if (!isHex(c)) return .1; const [r, g, b] = hex(c).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * r + .7152 * g + .0722 * b; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const onColor = c => contrast(c, '#111111') > contrast(c, '#ffffff') ? '#111111' : '#ffffff';
  const rgba = (c, a) => isHex(c) ? `rgba(${hex(c).join(',')},${a})` : c;
  const font = spec => { const [fam, w] = spec.split(':'); const it = /i$/.test(w || ''); const wt = parseInt(w || '400', 10) || 400; return s => `${it ? 'italic ' : ''}${wt} ${Math.round(s)}px "${fam}", sans-serif`; };
  const rr = VP.rr, grad = (ctx, y0, y1, st) => { const g = ctx.createLinearGradient(0, y0, 0, y1); st.forEach(([o, c]) => g.addColorStop(o, c)); return g; };

  // ---------- background motifs ----------
  function motif(name, c, ctx, W, H, r) {
    const fill = (col) => { ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); };
    fill(c.bg); const dark = lum(c.bg) < .2, ink = c.fg, acc = c.acc;
    const dots = (sp, rad, col) => { ctx.fillStyle = col; for (let y = 0; y < H; y += sp) for (let x = 0; x < W; x += sp) { ctx.beginPath(); ctx.arc(x + ((y / sp) % 2 ? sp / 2 : 0), y, rad, 0, TAU); ctx.fill(); } };
    const lines = (sp, col, vert = true, hor = true, lw = 1) => { ctx.fillStyle = col; if (vert) for (let x = 0; x < W; x += sp) ctx.fillRect(x, 0, lw, H); if (hor) for (let y = 0; y < H; y += sp) ctx.fillRect(0, y, W, lw); };
    const radial = (x, y, rad, col) => { const g = ctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
    switch (name) {
      case 'dark': radial(520, 400, 900, rgba(mix(c.bg, '#ffffff', .12).startsWith('rgb(') ? '#2a2d33' : '#2a2d33', .5)); break;
      case 'grid': lines(24, rgba(ink, .04)); lines(120, rgba(ink, .09)); break;
      case 'paper': case 'parchment': case 'laid': { for (let i = 0; i < 9000; i++) { ctx.fillStyle = rgba(ink, r() * .035); ctx.fillRect(r() * W, r() * H, 2, 2); } if (name === 'laid') lines(42, rgba(ink, .05), true, false); if (name === 'parchment') radial(W / 2, H / 2, 1300, 'rgba(255,240,200,.25)'); break; }
      case 'diagonal': ctx.save(); ctx.translate(W * .7, 0); ctx.rotate(.35); ctx.fillStyle = rgba(acc, .9); ctx.fillRect(0, -200, 260, H * 2); ctx.fillStyle = rgba(ink, .9); ctx.fillRect(300, -200, 60, H * 2); ctx.restore(); break;
      case 'field': ctx.fillStyle = '#123323'; ctx.fillRect(0, 0, W, H); for (let x = 0; x < W; x += 160) { ctx.fillStyle = (x / 160) % 2 ? '#15392a' : '#12301f'; ctx.fillRect(x, 0, 160, H); } ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 4; ctx.strokeRect(40, 40, W - 80, H - 80); ctx.beginPath(); ctx.arc(W / 2, H / 2, 160, 0, TAU); ctx.stroke(); break;
      case 'gradient': ctx.fillStyle = grad(ctx, 0, H, [[0, mix(c.bg, '#ffffff', dark ? .08 : 0)], [1, mix(c.bg, '#000000', .25)]]); ctx.fillRect(0, 0, W, H); break;
      case 'washes': case 'mist': case 'bokeh': { const cols = name === 'washes' ? ['#9fb4c4', '#e3c48f', '#a9b78a', '#c99a8c'] : [acc, c.cur, ink]; ctx.save(); ctx.filter = 'blur(40px)'; for (let i = 0; i < (name === 'bokeh' ? 28 : 9); i++) { ctx.fillStyle = rgba(cols[i % cols.length].startsWith('#') ? cols[i % cols.length] : '#888888', name === 'bokeh' ? .18 : .22); ctx.beginPath(); ctx.ellipse(r() * W, r() * H, 80 + r() * 260, 60 + r() * 180, r() * 3, 0, TAU); ctx.fill(); } ctx.restore(); break; }
      case 'strokes': for (let i = 0; i < 1400; i++) { ctx.strokeStyle = rgba([acc, c.cur, '#7a6a9a', '#4a5a8a'][i % 4], .12 + r() * .18); ctx.lineWidth = 6 + r() * 16; ctx.lineCap = 'round'; const x = r() * W, y = r() * H, a = r() * 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * 40, y + Math.sin(a) * 40); ctx.stroke(); } break;
      case 'board': ctx.strokeStyle = '#c9ccd2'; ctx.lineWidth = 18; ctx.strokeRect(9, 9, W - 18, H - 18); radial(W * .3, H * .3, 900, 'rgba(0,0,0,.03)'); break;
      case 'dots': dots(36, 2, rgba(ink, .12)); break;
      case 'ink': ctx.save(); ctx.filter = 'blur(26px)'; for (let i = 0; i < 6; i++) { ctx.fillStyle = rgba('#1a1714', .06 + r() * .08); ctx.beginPath(); ctx.ellipse(r() * W, H * (.55 + r() * .4), 300 + r() * 400, 80 + r() * 140, 0, 0, TAU); ctx.fill(); } ctx.restore(); ctx.fillStyle = '#B02E22'; ctx.fillRect(W - 130, H - 170, 60, 60); break;
      case 'lamp': radial(W / 2, H * .45, 1100, 'rgba(255,170,80,.45)'); break;
      case 'hills': case 'layers': [[mix(c.bg, '#ffffff', .18), 760, 60], [mix(c.bg, '#ffffff', .1), 860, 50], [mix(c.bg, '#000000', .1), 960, 40]].forEach(([col, base, amp], i) => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) ctx.lineTo(x, base - amp * Math.sin(x / (180 + 60 * i) + i) - amp * .5 * Math.sin(x / 67 + i * 2)); ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }); break;
      case 'halftone': for (let y = 0; y < H; y += 22) for (let x = 0; x < W; x += 22) { const rad = 1 + 7 * Math.max(0, 1 - Math.hypot(x - W * .15, y - H * .9) / 1100); ctx.fillStyle = rgba(acc, .55); ctx.beginPath(); ctx.arc(x + ((y / 22) % 2 ? 11 : 0), y, rad, 0, TAU); ctx.fill(); } break;
      case 'hatching': ctx.strokeStyle = rgba(ink, .06); ctx.lineWidth = 1; for (let k = -H; k < W; k += 9) { ctx.beginPath(); ctx.moveTo(k, H); ctx.lineTo(k + H, 0); ctx.stroke(); } break;
      case 'bands': ['#EE9A73', '#9A7FA8', '#3E7079'].forEach((col, i) => { ctx.fillStyle = rgba(col, .85); ctx.fillRect(0, H - 120 - i * 50, W, 50); }); ctx.fillStyle = rgba('#EE9A73', .9); ctx.beginPath(); ctx.arc(W - 260, 260, 150, 0, TAU); ctx.fill(); break;
      case 'scraps': for (let i = 0; i < 14; i++) { ctx.save(); ctx.translate(r() * W, r() * H); ctx.rotate((r() - .5) * .5); ctx.fillStyle = [rgba('#F6EEDB', .9), rgba('#C65F3A', .5), rgba('#2F7F7A', .45), rgba('#E1AB3B', .5)][i % 4]; ctx.fillRect(-150, -90, 300, 180); ctx.restore(); } break;
      case 'swiss': lines(1720 / 12, rgba(ink, .1), true, false); ctx.fillStyle = ink; ctx.fillRect(100, 190, 1720, 3); ctx.fillRect(100, 1040, 1720, 2); break;
      case 'stripes': for (let i = 0; i < 9; i++) { ctx.fillStyle = rgba(i % 2 ? acc : '#E2A52A', .14); ctx.fillRect(0, i * 120, W, 60); } radial(W / 2, H / 2, 600, 'rgba(0,0,0,.4)'); break;
      case 'plain': break;
      case 'bauhaus': ctx.fillStyle = '#2138C8'; ctx.fillRect(60, 200, 600, 420); ctx.fillStyle = '#F4E04D'; ctx.fillRect(60, 860, 130, 130); ctx.fillStyle = '#D5DCEE'; ctx.fillRect(700, 190, 1160, 390); break;
      case 'stars': for (let i = 0; i < 300; i++) { ctx.fillStyle = `rgba(255,255,255,${.2 + r() * .6})`; ctx.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 2); } ctx.fillStyle = rgba(acc, .5); ctx.beginPath(); ctx.arc(W - 220, 200, 90, 0, TAU); ctx.fill(); break;
      case 'sunset': ctx.fillStyle = grad(ctx, 0, H, [[0, '#1A083D'], [.55, '#E0245C'], [.8, '#FFB347'], [1, '#090307']]); ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#090307'; ctx.fillRect(0, H * .82, W, H * .18); break;
      case 'iso': ctx.strokeStyle = rgba(ink, .07); ctx.lineWidth = 1; for (let k = -2 * H; k < W + 2 * H; k += 60) { ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k + H * 1.73, H); ctx.moveTo(k, 0); ctx.lineTo(k - H * 1.73, H); ctx.stroke(); } break;
      case 'plotter': ctx.strokeStyle = rgba(ink, .1); ctx.lineWidth = 1; for (let k = 0; k < 40; k++) { ctx.beginPath(); for (let x = 0; x <= W; x += 10) ctx.lineTo(x, 760 + k * 8 + 40 * Math.sin(x / 210 + k * .3)); ctx.stroke(); } break;
      case 'vignette': radial(W / 2, H / 2, 1200, 'rgba(255,255,255,.2)'); break;
      case 'boomerang': for (let i = 0; i < 18; i++) { ctx.save(); ctx.translate(r() * W, r() * H); ctx.rotate(r() * 6); ctx.strokeStyle = rgba(['#E2683C', '#2F8C8C', '#E8B04A'][i % 3], .35); ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * .9); ctx.stroke(); ctx.restore(); } break;
      case 'speed': ctx.strokeStyle = rgba(ink, .08); for (let i = 0; i < 160; i++) { const a = r() * TAU; ctx.lineWidth = 1 + r() * 3; ctx.beginPath(); ctx.moveTo(W / 2 + Math.cos(a) * 500, H / 2 + Math.sin(a) * 500); ctx.lineTo(W / 2 + Math.cos(a) * 1400, H / 2 + Math.sin(a) * 1400); ctx.stroke(); } break;
      case 'pixelsky': ['#5c94fc', '#6ca4fc', '#a0c8fc'].forEach((col, i) => { ctx.fillStyle = col; ctx.fillRect(0, 560 + i * 60, W, 60); }); ['#3c64d8', '#2038a8'].forEach((col, i) => { ctx.fillStyle = col; ctx.fillRect(0, 740 + i * 60, W, 60); }); ctx.fillStyle = '#fce0a8'; ctx.fillRect(0, 860, W, 220); break;
      case 'checker': for (let y = 0; y < H; y += 80) for (let x = 0; x < W; x += 80) if (((x + y) / 80) % 2) { ctx.fillStyle = rgba('#ffffff', .04); ctx.fillRect(x, y, 80, 80); } break;
      case 'sunburst': ctx.fillStyle = rgba(mix(c.bg, '#000000', .06), 1); for (let k = 0; k < 24; k++) { const a = k * TAU / 24; ctx.beginPath(); ctx.moveTo(520, 420); ctx.arc(520, 420, 2400, a, a + Math.PI / 24); ctx.fill(); } break;
      case 'crt': radial(W / 2, H / 2, 1100, 'rgba(60,40,6,.6)'); break;
      case 'curtain': ['#5a0d12', '#6e1018'].forEach((col, i) => { ctx.fillStyle = col; ctx.fillRect(i ? W - 120 : 0, 0, 120, H); }); radial(W / 2, H / 2, 900, 'rgba(240,230,210,.12)'); break;
      case 'wallpaper': for (let x = 0; x < W; x += 60) { ctx.fillStyle = rgba('#8C763C', .12); ctx.fillRect(x, 0, 6, H); } for (let y = 0; y < H; y += 60) for (let x = 30; x < W; x += 60) { ctx.fillStyle = rgba('#8C763C', .12); ctx.fillRect(x - 6, y, 12, 12); } break;
      case 'window': ctx.fillStyle = mix(c.bg, '#000000', .05); rr(ctx, 40, 30, W - 80, H - 60, 18); ctx.fill(); ctx.fillStyle = rgba(ink, .08); ctx.fillRect(40, 30, W - 80, 40); ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(70 + i * 24, 50, 7, 0, TAU); ctx.fill(); }); break;
      case 'hud': ctx.strokeStyle = rgba(acc, .18); ctx.lineWidth = 1.5; for (let k = 1; k < 6; k++) { ctx.beginPath(); ctx.arc(W / 2, H / 2, k * 120, 0, TAU); ctx.stroke(); } lines(80, rgba(acc, .05)); break;
      case 'cells': lines(48, rgba(ink, .08)); ctx.fillStyle = rgba(ink, .05); ctx.fillRect(0, 0, W, 40); ctx.fillRect(0, 0, 60, H); break;
      case 'dither': for (let y = 0; y < H; y += 4) for (let x = (y / 4) % 2 * 2; x < W; x += 4) if (r() < y / H * .5) { ctx.fillStyle = ink; ctx.fillRect(x, y, 2, 2); } break;
      case 'circuit': ctx.strokeStyle = rgba('#4AA977', .35); ctx.lineWidth = 3; for (let i = 0; i < 80; i++) { let x = Math.round(r() * W / 40) * 40, y = Math.round(r() * H / 40) * 40; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 4; k++) { if (r() < .5) x += (r() < .5 ? -1 : 1) * 80; else y += (r() < .5 ? -1 : 1) * 80; ctx.lineTo(x, y); } ctx.stroke(); ctx.fillStyle = rgba('#D9B25B', .5); ctx.beginPath(); ctx.arc(x, y, 6, 0, TAU); ctx.fill(); } break;
      case 'fireflies': for (let i = 0; i < 220; i++) radial(r() * W, r() * H, 6 + r() * 14, rgba('#EEF5D6', .25)); break;
      case 'flow': ctx.strokeStyle = rgba(ink, .08); ctx.lineWidth = 1.2; for (let i = 0; i < 260; i++) { let x = r() * W, y = r() * H; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 40; k++) { const a = Math.sin(x / 300) + Math.cos(y / 260); x += Math.cos(a) * 8; y += Math.sin(a) * 8; ctx.lineTo(x, y); } ctx.stroke(); } break;
      case 'studs': for (let y = 30; y < H; y += 60) for (let x = 30; x < W; x += 60) { ctx.fillStyle = rgba('#000000', .05); ctx.beginPath(); ctx.arc(x + 2, y + 3, 16, 0, TAU); ctx.fill(); ctx.fillStyle = rgba('#ffffff', .5); ctx.beginPath(); ctx.arc(x, y, 16, 0, TAU); ctx.fill(); } break;
      case 'lowpoly': for (let i = 0; i < 160; i++) { ctx.fillStyle = rgba(['#7fc8de', '#9fdcec', '#6bb9d2'][i % 3], .6); ctx.beginPath(); const x = r() * W, y = r() * H; ctx.moveTo(x, y); ctx.lineTo(x + 160 * r(), y + 160 * r()); ctx.lineTo(x - 160 * r(), y + 160 * r()); ctx.fill(); } ctx.fillStyle = '#e8d6a0'; ctx.beginPath(); ctx.ellipse(W * .3, H * .95, 600, 140, 0, 0, TAU); ctx.fill(); break;
      case 'glassbg': radial(400, 300, 800, 'rgba(139,184,255,.18)'); radial(1500, 800, 700, 'rgba(255,140,200,.12)'); break;
      case 'memphis': for (let i = 0; i < 40; i++) { ctx.save(); ctx.translate(r() * W, r() * H); ctx.rotate(r() * 6); ctx.fillStyle = ['#FFD36E', '#FF9E7A', '#FF7EB3', '#5CC8FF', '#25214A'][i % 5]; if (i % 3 === 0) { ctx.beginPath(); ctx.arc(0, 0, 18, 0, TAU); ctx.fill(); } else if (i % 3 === 1) ctx.fillRect(-20, -20, 40, 40); else { ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 6; ctx.beginPath(); for (let k = 0; k < 5; k++) ctx.lineTo(k * 16 - 32, k % 2 ? 10 : -10); ctx.stroke(); } ctx.restore(); } break;
      case 'grass': ctx.fillStyle = '#9fd27a'; ctx.fillRect(0, H * .78, W, H * .22); ctx.fillStyle = '#ffe680'; ctx.beginPath(); ctx.arc(W - 200, 160, 80, 0, TAU); ctx.fill(); break;
      case 'contours': ctx.strokeStyle = rgba(c.acc, .14); ctx.lineWidth = 1.2; for (let k = 0; k < 26; k++) { ctx.beginPath(); for (let a = 0; a <= TAU + .1; a += .1) { const rad = 60 + k * 34 + 20 * Math.sin(a * 3 + k); ctx.lineTo(W * .62 + Math.cos(a) * rad * 1.4, H * .55 + Math.sin(a) * rad); } ctx.stroke(); } break;
      case 'cork': for (let i = 0; i < 12000; i++) { ctx.fillStyle = rgba(['#8a6a46', '#a5845a', '#5e4630'][i % 3], .35); ctx.fillRect(r() * W, r() * H, 3, 2); } break;
      case 'points': for (let i = 0; i < 9000; i++) { const x = r() * W, y = H * .5 + Math.sin(x / 140) * 80 + r() * H * .5; ctx.fillStyle = rgba('#5C9A7A', .5); ctx.fillRect(x, y, 2, 2); } break;
      case 'cells_bio': for (let i = 0; i < 26; i++) { ctx.strokeStyle = rgba(acc, .15); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(r() * W, r() * H, 40 + r() * 90, 30 + r() * 70, r() * 3, 0, TAU); ctx.stroke(); } radial(W / 2, H / 2, 1000, 'rgba(0,0,0,0)'); break;
      case 'lighttable': radial(W / 2, H / 2, 1300, 'rgba(255,255,255,.9)'); lines(200, rgba(ink, .05)); break;
      case 'xray': for (let y = 0; y < H; y += 6) { ctx.fillStyle = rgba('#3a7bd5', .03 + .03 * Math.sin(y / 40)); ctx.fillRect(0, y, W, 3); } break;
      case 'thermal': { const g = ctx.createLinearGradient(0, H, W, 0); ['#000008', '#120554', '#4D0894', '#991294', '#DB3352', '#FA7812'].forEach((col, i) => g.addColorStop(i / 5, col)); ctx.globalAlpha = .55; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; break; }
      case 'transit': ctx.strokeStyle = '#cfe3ef'; ctx.lineWidth = 70; ctx.beginPath(); ctx.moveTo(-50, 980); ctx.bezierCurveTo(500, 900, 700, 1080, 1100, 990); ctx.bezierCurveTo(1500, 900, 1700, 1000, 1990, 940); ctx.stroke(); break;
      default: break;
    }
  }

  // ---------- chord lettering ----------
  function letterFx(kind, c, f) {
    return function (ctx, text, x, y, s) {
      ctx.font = f(s); ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
      const fg = c.chordFill, acc = c.acc, edge = onColor(c.chordFill) === '#111111' ? '#111111' : '#000000';
      const fillT = (col, dx = 0, dy = 0) => { ctx.fillStyle = col; ctx.fillText(text, x + dx, y + dy); };
      const strokeT = (col, w, dx = 0, dy = 0) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.strokeText(text, x + dx, y + dy); };
      switch (kind) {
        case 'stroke': strokeT(c.bgDark ? '#000000' : c.fg, s * .07); fillT(acc); break;
        case 'telop': ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowOffsetY = s * .05; strokeT('#1b1b2f', s * .14); ctx.restore(); strokeT('#1b1b2f', s * .14); fillT('#FFE14D'); break;
        case 'shadow': ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = s * .06; ctx.shadowOffsetY = s * .04; fillT(fg); ctx.restore(); break;
        case 'offset': fillT(acc, s * .05, s * .05); fillT(fg); break;
        case 'glow': ctx.save(); ctx.shadowColor = acc; ctx.shadowBlur = s * .12; fillT(acc); fillT(acc); ctx.restore(); fillT(mix(acc, '#ffffff', .55)); break;
        case 'outline': strokeT(fg, s * .03); break;
        case 'crayon': fillT(acc); ctx.save(); ctx.globalCompositeOperation = 'destination-out'; const rg = VP.rng(Math.round(s + text.length * 13)); const m = ctx.measureText(text); for (let i = 0; i < m.width * s / 18; i++) { ctx.globalAlpha = .35 + rg() * .5; ctx.fillRect(x - m.width / 2 + rg() * m.width, y - s * .9 + rg() * s * 1.1, 1 + rg() * 3, 1 + rg() * 3); } ctx.restore(); break;
        case 'ink': ctx.save(); ctx.shadowColor = 'rgba(20,16,12,.5)'; ctx.shadowBlur = s * .05; fillT('#1a1714'); ctx.restore(); break;
        case 'silhouette': fillT('#000000', s * .02, s * .03); fillT(fg); break;
        case 'gilt': strokeT('#2a1a10', s * .06); ctx.fillStyle = grad(ctx, y - s * .8, y, [[0, '#fff2c0'], [.48, '#e2c060'], [.5, '#8a6a1e'], [1, '#f1d27a']]); ctx.fillText(text, x, y); break;
        case 'riso': ctx.save(); ctx.globalCompositeOperation = 'multiply'; fillT('#FF48B0', s * .04, s * .03); fillT('#0078BF'); ctx.restore(); break;
        case 'carved': { const m = ctx.measureText(text); ctx.fillStyle = '#1b1712'; ctx.fillRect(x - m.width / 2 - s * .2, y - s * .95, m.width + s * .4, s * 1.25); fillT('#efe6d2'); break; }
        case 'scratch': fillT(acc); ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.strokeStyle = '#000'; const rg2 = VP.rng(text.length * 7 + Math.round(s)); for (let i = 0; i < 14; i++) { ctx.lineWidth = 1 + rg2() * 2; ctx.beginPath(); const xx = x - s + rg2() * s * 2; ctx.moveTo(xx, y - s); ctx.lineTo(xx + rg2() * 10, y + s * .3); ctx.stroke(); } ctx.restore(); break;
        case 'glass': ctx.save(); ctx.shadowColor = 'rgba(139,184,255,.5)'; ctx.shadowBlur = s * .1; ctx.fillStyle = grad(ctx, y - s * .8, y, [[0, '#ffffff'], [1, '#9fbfff']]); ctx.fillText(text, x, y); ctx.restore(); break;
        default: fillT(fg);
      }
    };
  }

  // ---------- chart cells ----------
  function cellFx(kind, t) {
    return function (ctx, x, y, w, h, state, idx) {
      const c = t.c, cur = state === 'cur', box = cur ? c.cur : c.box; ctx.globalAlpha = state === 'past' ? .85 : 1;
      switch (kind) {
        case 'round': rr(ctx, x, y, w, h, 16); ctx.fillStyle = box; ctx.fill(); ctx.strokeStyle = c.line; ctx.lineWidth = 1.5; ctx.stroke(); break;
        case 'double': ctx.fillStyle = box; ctx.fillRect(x, y, w, h); ctx.strokeStyle = cur ? c.curtext : c.line; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.lineWidth = 1; ctx.strokeRect(x + 6, y + 6, w - 12, h - 12); break;
        case 'hand': { const r = VP.rng(idx * 97 + Math.round(x)); if (cur) { ctx.fillStyle = rgba(c.cur, .85); ctx.fillRect(x, y, w, h); } else { ctx.fillStyle = box; ctx.fillRect(x, y, w, h); } ctx.strokeStyle = c.fg; ctx.lineWidth = 3; ctx.lineCap = 'round'; const p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; for (let i = 0; i < 4; i++) { const a = p[i], b = p[(i + 1) % 4]; ctx.beginPath(); ctx.moveTo(a[0] + r() * 8 - 5, a[1] + r() * 6 - 3); ctx.lineTo(b[0] + r() * 8 - 3, b[1] + r() * 6 - 3); ctx.stroke(); } break; }
        case 'line': if (cur) { ctx.fillStyle = c.cur; ctx.fillRect(x, y, w, h); } ctx.fillStyle = c.fg; ctx.fillRect(x, y, w, 2); break;
        case 'bracket': ctx.fillStyle = box; ctx.fillRect(x, y, w, h); ctx.strokeStyle = rgba(c.fg, .25); ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h); if (cur) { ctx.strokeStyle = c.acc; ctx.lineWidth = 4; const L = 24; [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([px, py, sx, sy]) => { ctx.beginPath(); ctx.moveTo(px, py + sy * L); ctx.lineTo(px, py); ctx.lineTo(px + sx * L, py); ctx.stroke(); }); } break;
        case 'slip': { const r = VP.rng(idx * 13); ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate((r() - .5) * .05); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-w / 2 + 6, -h / 2 + 6, w, h); ctx.fillStyle = box; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore(); break; }
        case 'paper': ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(x + 5, y + 7, w, h); ctx.fillStyle = box; ctx.fillRect(x, y, w, h); break;
        case 'wash': for (let k = 0; k < 3; k++) { const r = VP.rng(idx * 5 + k); ctx.fillStyle = rgba(cur ? c.cur : c.acc, cur ? .35 : .12); ctx.fillRect(x + r() * 8 - 4, y + r() * 8 - 4, w + r() * 6 - 3, h + r() * 6 - 3); } break;
        case 'hatch': if (cur) { ctx.fillStyle = c.cur; ctx.fillRect(x, y, w, h); } else { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.strokeStyle = rgba(c.fg, .12); for (let k = -h; k < w; k += 12) { ctx.beginPath(); ctx.moveTo(x + k, y + h); ctx.lineTo(x + k + h, y); ctx.stroke(); } ctx.restore(); } ctx.strokeStyle = c.fg; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); break;
        case 'window': rr(ctx, x, y, w, h, 12); ctx.fillStyle = box; ctx.fill(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.stroke(); break;
        case 'glass': rr(ctx, x, y, w, h, 18); ctx.fillStyle = cur ? rgba(c.acc, .35) : 'rgba(255,255,255,.07)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 1.5; ctx.stroke(); break;
        case 'brick': rr(ctx, x, y, w, h, 6); ctx.fillStyle = cur ? c.cur : c.box; ctx.fill(); for (let k = 0; k < 4; k++) { ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.arc(x + w * (k + .5) / 4, y + 10, 7, 0, TAU); ctx.fill(); } break;
        case 'station': rr(ctx, x + 8, y + 8, w - 16, h - 16, (h - 16) / 2); ctx.fillStyle = cur ? c.cur : '#ffffff'; ctx.fill(); ctx.strokeStyle = '#1B1C1E'; ctx.lineWidth = 5; ctx.stroke(); break;
        default: ctx.fillStyle = box; ctx.fillRect(x, y, w, h); ctx.strokeStyle = c.line; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
      }
      ctx.globalAlpha = 1;
    };
  }

  function build(row) {
    const [num, slug, name, bg, fg0, acc, cur, box, chordF, labelF, mot, let_, cell, entry, ov] = row;
    const bgDark = lum(bg) < .25;
    let fg = fg0; if (isHex(bg) && isHex(fg) && contrast(fg, bg) < 4.5) fg = bgDark ? '#f4f1ea' : '#141414';
    const boxBase = isHex(box) ? box : bg;
    let curtext = isHex(cur) ? onColor(cur) : fg; if (cell === 'station') curtext = '#ffffff';
    const textOnBox = isHex(boxBase) ? (contrast(fg, boxBase) >= 4 ? fg : onColor(boxBase)) : fg;
    const c = { bg, fg, fg2: isHex(fg) && isHex(bg) ? mix(fg, bg, .22) : fg, dim: isHex(fg) && isHex(bg) ? mix(fg, bg, .48) : fg, acc, box, line: isHex(fg) && isHex(bg) ? mix(fg, bg, .62) : 'rgba(255,255,255,.4)', cur, curtext, cellText: textOnBox, chordFill: fg, bgDark };
    const fc = font(chordF), fl = font(labelF), flb = font(labelF.includes(':') ? labelF : labelF + ':700');
    const t = { id: slug, num, name, entry: entry || 'pop', overlay: ov === 'grain' ? 'grain' : ov || null, c, f: { title: fc, label: fl, labelB: flb, chord: fc } };
    t.bg = function (ctx, W, H, r) { motif(mot, c, ctx, W, H, r || VP.rng(num * 7)); };
    t.chord = letterFx(let_, c, fc);
    t.cell = cellFx(cell, t);
    if (lum(bg) > .3 && mot === 'pixelsky') t.textStroke = '#000000';
    return t;
  }

  // assemble the 99 in catalog order
  const all = [];
  const nums = []; for (let i = 1; i <= 99; i++) nums.push(String(i).padStart(2, '0'));
  const byNum = {}; ROWS.forEach(r => byNum[r[0]] = r);
  const NAMES = { '24': 'Red Paper-cut', '02': '1920s Newsreel', '77': 'Neon Tubes', '67': 'Dark Keynote', '16': 'Chalkboard', '44': 'Blueprint', '38': 'Art Deco', '34': 'Pop Art', '23': 'Ukiyo-e', '26': 'Stained Glass', '53': '80s Cel Anime', '76': 'Oscilloscope Math' };
  for (const n of nums) {
    if (HAND[n]) { const t = VP.THEMES.find(x => x.id === HAND[n]); if (t) { t.num = n; t.name = NAMES[n] || t.name; all.push(t); } }
    else if (byNum[n]) all.push(build(byNum[n]));
  }
  const extra = VP.THEMES.filter(t => t.id === 'polished');
  VP.THEMES.length = 0; all.concat(extra).forEach(t => VP.THEMES.push(t));
  const ORDER = id => id === 'papercut' ? -2 : id === 'polished' ? -1 : 0;
  VP.THEMES.sort((a, b) => (ORDER(a.id) - ORDER(b.id)) || ((+a.num || 0) - (+b.num || 0)));
})(typeof window !== 'undefined' ? window : globalThis);
