# Nuuk drone sim

A drone flight simulator that runs in the browser, over the real Nuuk fjord in Greenland.

- Fly a camera drone (Normal and Sport modes hold position) or a 5-inch FPV quad (Angle and Acro).
- Terrain from Copernicus 30 m elevation data, with 90 m data out to a 160 km horizon.
- Buildings, roads, the 04/22 runway, place and peak names, lakes and glaciers from OpenStreetMap.
- The sun is placed for the real date and time in Nuuk; snow line, lake ice and air temperature follow the season.
- Render sizes up to 4K, and P captures a 3840 × 2160 still.

No build step: serve the folder with any static web server and open `index.html` (ES modules need http, not `file://`).

## Controls

W S climb and descend · A D turn · arrows (or I J K L) fly · Space take off or land · H fly home ·
1 2 3 4 Normal, Sport, Angle, Acro · C camera · [ ] gimbal tilt · T / Shift T time of day · P 4K still ·
M map · N place names · R restart · Esc flight plan. Gamepads use Mode 2; touchscreens get two sticks.

## What is real and what is approximated

Real: elevation, water mask, coastline, buildings' footprints, roads, runway, names, sun position, monthly temperatures.
Approximated: seabed depth (grows with distance from shore), building heights where OSM has no floor count,
roof shapes and colours, icebergs (placed procedurally in deep water), wind and gusts.

## Files

- `js/` the sim: `terrain.js` (heightmaps, LOD meshes, GPU terrain shadows), `world.js` (roads, runway, buildings,
  street lights, icebergs), `water.js`, `drone.js` (physics and flight controller), `hud.js`, `input.js`, `sun.js`, `main.js`.
- `data/` prepared map data: `height.png` (16-bit heights in red and green, 2049², 18.5 m spacing),
  `height_far.png` (1025², 160 km), `cover.png` (water, glacier, developed land), `world.json` (features in local metres).
- `lib/` three.js r171 (MIT) and its Sky shader.

## Credits

Elevation: Copernicus GLO-30 and GLO-90 DEM, © DLR e.V. 2010–2014 and © Airbus 2014–2018, provided under COPERNICUS
by the European Union and ESA. Map data © OpenStreetMap contributors, available under the Open Database License.
three.js © three.js authors, MIT licence.
