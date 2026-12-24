# How the people were made

`people/*.json` and the skin pictures are shaped from the MakeHuman base mesh (CC0). To make them again:

1. Clone `makehumancommunity/mpfb2` and set `R` at the top of `mh.py` to its `src/mpfb/data/` folder.
2. `pip install numpy scipy trimesh embreex fast-simplification scikit-image opencv-python`
3. In this folder, `mkdir out`, then `python3 export.py` for the bodies and clothes, and `python3 skin.py wren tug wright` for the skin.
4. Copy the files from `out/` into `people/`.
