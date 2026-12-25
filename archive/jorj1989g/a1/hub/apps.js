// App catalogue for the Animation library.
// To add an app: copy its build to apps/<slug>/ (index.html, plus any extra pages), add a screenshot at
// apps/<slug>/screenshot.png, then add an entry below. `launch` lists the buttons shown on the app's page.
window.LIBRARY_APPS = [
  {
    slug: 'claystudiomax',
    title: 'ClayStudioMax',
    developer: 'Jack Orville Rose Jr',
    release: 'Version 5',
    news: [
      'Every model in the Add list now shows a 3D picture drawn with the clay renderer, including the 1,500 Spooky, Puppet and Brick models.',
      'The 50 places and the 100 demo movies show 3D pictures instead of colour blocks.',
      'New studio lighting: softer shadows, warm light at the shadow edge, rim light and a filmic tone curve.',
      '3D start picture and splash art. Real Blender models can be built on a PC from the Windows menu (option L).'
    ],
    tagline: 'A 3D claymation studio: build a scene, pose clay models, snap stop-motion pictures and save the movie.',
    tags: ['Animation', 'Claymation', 'Stop Motion', '3D', '2D', 'Mobile Friendly'],
    launch: [
      { label: 'Open phone / tablet', href: 'apps/claystudiomax/index.html' },
      { label: 'Open PC version', href: 'apps/claystudiomax/pc.html' }
    ],
    about: [
      'ClayStudioMax is a claymation studio that runs in the browser. Pick from 65 stock clay models, 500 gothic characters and 500 felt puppets, or shape your own with finger sculpting. Choose one of 50 editable places, snap stop-motion pictures, and save the movie as MP4, AVI or FLV.',
      'The Build mode has a scene builder with 500 props, 100 terrains, 100 skies and pieces for walls, floors, ceilings and roofs. 2D Studio is a flat stick-figure animation mode with 1000 items, its own in-betweens and word bubbles. There are 100 ready-made demo movies to open, play and change. The phone and tablet version is touch-first with iPhone-style menus; the PC version adds a menu bar, a tool panel and keyboard shortcuts.'
    ],
    facts: [
      ['Builds', 'Phone / tablet and PC'],
      ['Stock models', '65 clay models'],
      ['Demo movies', '100'],
      ['Export', 'MP4, AVI and FLV']
    ]
  },
  {
    slug: 'claystudio',
    title: 'ClayStudio',
    developer: 'Jack Orville Rose Jr',
    release: 'Phone build 2',
    news: [
      'Works with no internet: three.js now ships with the app instead of loading from the web.',
      'The model and brick lists show 3D pictures of every model, and the 50 worlds show 3D pictures.',
      '3D splash art. Uses the Blender-made models when they are built from the Windows menu (option L).'
    ],
    tagline: 'Make claymation movies on a phone: build clay friends, pick a world, snap frames, add sounds and save a video.',
    tags: ['Animation', 'Claymation', 'Stop Motion', '3D', '2D', 'Mobile Friendly'],
    launch: [
      { label: 'Open ClayStudio', href: 'apps/claystudio/index.html' }
    ],
    about: [
      'ClayStudio is a kid-friendly claymation studio for phones and tablets, with big square buttons, pictures and one word for each tool. Build clay friends, pick a world, snap frames, add sounds and save a video as MP4, AVI, FLV or WebM.',
      'It comes with 100 ready-made 3D demo movies, 500 toy-brick models and a 2D tab with 1000 stick-figure people, animals, vehicles and props, each with its own demo. Speech and thought bubbles, onion skin, left-handed and high-contrast settings are built in. It works fully offline.'
    ],
    facts: [
      ['Build', 'Phone / tablet'],
      ['3D demos', '100'],
      ['2D items', '1000'],
      ['Export', 'MP4, AVI, FLV and WebM']
    ]
  },
  {
    slug: 'origamistudio',
    title: 'OrigamiStudio',
    developer: 'Jack Orville Rose Jr',
    release: 'Phone build 2',
    news: [
      'The 50 worlds open with ready-made 3D pictures.',
      'Softer shadows and a filmic tone curve so folded paper keeps its creases.',
      '3D art behind the start page and splash. Real Blender paper models can be built from the Windows menu (option L).'
    ],
    tagline: 'A 3D paper stop-motion studio: fold paper, make friends, pick a world, snap pictures and share a movie.',
    tags: ['Animation', 'Origami', 'Stop Motion', '3D', '2D', 'Mobile Friendly'],
    launch: [
      { label: 'Open OrigamiStudio', href: 'apps/origamistudio/index.html' }
    ],
    about: [
      'OrigamiStudio is a paper stop-motion studio that runs in the phone browser, with no accounts and no server. Fold paper into friends, pick one of 50 worlds, snap pictures and save the movie as MP4, AVI or FLV. It has a start page, a pause menu and arrow-button or keyboard moving.',
      'There are 100 ready-made 3D demo movies and 500 toy-brick models whose pieces can each be moved. The 2D studio has 1,000 items (300 stick people, 200 animals, 150 vehicles, 150 props, 100 effects and 100 backgrounds), 60 stories and a demo for every item. Speech bubbles, captions and a Hide button for seeing the whole movie are built in.'
    ],
    facts: [
      ['Build', 'Phone / tablet'],
      ['3D demos', '100'],
      ['2D items', '1000'],
      ['Export', 'MP4, AVI and FLV']
    ]
  }
];
