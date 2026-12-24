# How the models were made

These scripts built the files in `../../assets/`. The game does not need them to run.

| Script | What it makes |
| --- | --- |
| `hero.py`, `guardian.py` | Wren and the stone guardian, shaped from MakeHuman, with clothes, a skeleton and movement |
| `human.py` | Shared body and skeleton code |
| `mocap.py`, `anim.py`, `clips.py` | Motion capture fitted to that skeleton, and the hand-posed climbs |
| `creatures.py` | The spider, moth and eel, sculpted in code |
| `tex.py`, `surf.py` | The stone, snow and sand materials |
| `opt.mjs`, `cut.mjs`, `gd.mjs`, `sp.mjs` | Smaller versions of the scans and models |

Run them from this folder. They read their sources from `src/`, which is not included because of its size: MakeHuman in `src/mh/` and its JSON data in `src/npm/mhd/`, CMU motion capture as BVH files in `src/bvh/`, Poly Haven models in `src/ph/`, and Poly Haven and ambientCG textures in `src/raw/`. After `hero.py`, `guardian.py` and `creatures.py`, run `gd.mjs` and `sp.mjs`. The `.mjs` scripts need `@gltf-transform/core`, `extensions`, `functions` and `meshoptimizer` from npm.
