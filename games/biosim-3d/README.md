# LabSim: fifteen interactive labs in the browser

A single-page 3D simulator with 636 topics across fifteen labs:

| Lab | Topics |
|---|---|
| **BioSim**: biology | 46 topics in 12 categories |
| **ChemSim**: chemistry | 200 topics in 20 categories |
| **PhysSim**: physics | 130 topics in 13 categories |
| **ElecSim**: electricity | 100 topics in 10 categories |
| **GeoSim**: Earth science | 100 topics in 10 categories (minerals; rocks and the rock cycle; geologic time and fossils; plates and mountains; volcanoes; earthquakes; weathering, erosion and landforms; groundwater and oceans; weather; climate) |
| **AstroSim**: astronomy | 6 topics: Moon phases, eclipses, the planets, exoplanets, star types, parallax |
| **MathSim**: mathematics | 6 topics: Platonic solids, conic sections, sine waves, derivatives, integrals, fractals |
| **StatSim**: statistics and probability | 6 topics: Galton board, law of large numbers, central limit theorem, regression, Monty Hall, Bayes |
| **CodeSim**: computer science | 6 topics: sorting, binary search, shortest paths, recursion, search trees, binary numbers |
| **AISim**: machine learning | 6 topics: gradient descent, a neuron, a neural network, overfitting, clustering, reinforcement learning |
| **RoboSim**: robotics | 6 topics: robot arms, two-wheel steering, walking gaits, PID control, line following, lidar |
| **MechSim**: machines | 6 topics: four-stroke engine, linkages, cams, planetary gears, the differential, pendulum clocks |
| **AeroSim**: flight and space | 6 topics: aircraft controls, the stall, turbofans, helicopters, rocket staging, changing orbit |
| **CivilSim**: civil engineering | 6 topics: suspension bridges, reinforced concrete, skyscraper dampers, foundations, dams, tunnels |
| **EcoSim**: ecology | 6 topics: predators and prey, population growth, succession, keystone species, islands, fishing |

Each topic includes:
- a live 3D simulation with controls
- a plain summary under the title
- the key ideas, real-world uses, common mistakes and key numbers
- scenarios to try
- a 3-question quiz
- a step-by-step concept animation
- read-aloud on every section

## How it is laid out

LabSim works like a pocket field guide. Each topic is a numbered plate: the 3D model, with a small number on every named part and a key below it that uses the same numbers. The page beside it has four tabs: Try it (controls and scenarios), Watch (the concept animation), Read and Quiz. Thumb tabs down the right edge open each lab, and Index lists every plate in it. On a phone the plate stays in view while the page scrolls.

Keys: `/` index and search, `L` numbers, names or no labels, `Space` pause, `W` wide view for a projector, `Esc` menu, `1` to `4` answers in the field test.

Search covers all fifteen labs, so you can type a word like *ribosome*, *capacitor*, *magma* or *half-life* to find the topics that mention it.

## Run it

Open `index.html` in a modern browser. No build step or server is needed.

## Files

- `index.html`: the whole app. In the ten newer labs each topic is one self-contained `xlab('lab')({...})` call, with its text, controls, quiz, animation steps and 3D scene in one place
- `src/fieldtest.js`: the field test, wide view and menu. After editing it, run `python3 src/build.py` from this folder
- `fonts/`: Alegreya Sans, cut down to the characters LabSim uses
- `demo.mp4`, `demo.vtt` and `demo-poster.jpg`: the BioSim concept film with subtitles, opened from the end of the Biology index or from the menu

Produced by Jack Orville Rose Jr.
