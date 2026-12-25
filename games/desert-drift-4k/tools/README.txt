How the models and pictures of Desert Drift 4K were made.
Produced by Jack Orville Rose Jr

models/      Blender (bpy) scripts. lib.py holds the shared parts; each of the others builds one file.
             pack.mjs shrinks the results with glTF Transform and Meshopt into ../models/.
pictures/    sky.c, mw.c, rip.c and dust.c paint the clouds, the Milky Way, the sand ripples and the dust.
             sage.py renders the desert shrubs, and tex.py and clouds.py resize and pack everything into ../tex/.
three.bundle.src.js   what goes into ../vendor/three.bundle.min.js, bundled with esbuild from three 0.188.

The game itself needs none of this. It runs from ../src/ as it is, with no build step.
