# How the people and surfaces are built

Only needed to change a body, an outfit or a surface. The game does not use this folder.

1. `git clone https://github.com/makehumancommunity/makehuman` for the base body, shapes and skeleton. Set `MH` to its `makehuman/data` folder.
2. `npm pack ara3d-data@1.4.0` and unpack it for MakeHuman's clothes, hair, skins and eyes. Set `MHA` to its `assets` folder.
3. `gcc -O3 -march=native -ffast-math -shared -fPIC -o bake.so bake.c -lm`, `npm i meshoptimizer`, `pip install numpy scipy opencv-python pillow rectpack trimesh embreex`.
4. `python3 bake.py ../people` for everyone, or add names: `python3 bake.py ../people mara,z3`. The cast is at the top of `cast.py`.
5. `python3 surfs.py ../../ ../surf` for surfaces. If you add or reorder one, paste `surfs.json` over `SURFS` in the game. `python3 foliage.py ../surf/plants.webp` for plants.
