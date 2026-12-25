/* What makes each course a place of its own. Produced by Jack Orville Rose Jr. */
export const LOOKS = {
  oasis_loop: {
    sunEl: 31, sunE: 20, dusty: 1.5, clouds: .8, cloud: 'oasis', disc: 90, exposure: .25, fog: [.00030, 120, .25], fogC: '#ffdcae',
    far: { near: 1.4, dunes: 58, hills: 0 }, smooth: 15, grade: .10, berm: .32, bump: .34, sand: '#dba267', sand2: '#cf8f52', road: ['gravel', '#cda478', .33, .85], alt: ['mud', '#cf9f6a', .17], mix: [1, .30, 0, .05], green: '#59662a', shore: [1, 1.75, .45],
    grade2: { sat: 1.24, con: 1.24, gain: [1.03, 1, .96], lift: [.0, .0, .004], rays: .10, heat: .8, bloom: .045, vig: .5 }, stones: 700, tufts: 420, tuftKind: 'grass', people: 1,
  },
  canyon_switchback: {
    sunEl: 34, sunE: 20, dusty: .75, clouds: 1, cloud: 'canyon', disc: 90, exposure: .25, fog: [.00016, 220, .18], fogC: '#ffc79b',
    far: { near: .8, dunes: 10, hills: 150 }, smooth: 15, grade: .115, berm: .28, bump: .5, sand: '#b9785a', sand2: '#a05f45', road: ['gravel', '#c78f70', .30, .5], alt: ['rock', '#b27150', .11], mix: [.75, .85, .8, .10], green: '#4d5a2a', shore: [0, 1.8, .35],
    grade2: { sat: 1.16, con: 1.26, gain: [1.02, 1, .97], lift: [0, 0, .004], rays: .06, heat: .5, bloom: .04, vig: .5 }, stones: 1700, tufts: 520, tuftKind: 'sage', rocks: 1,
  },
  mirage_flats: {
    sunEl: 6.2, sunE: 26, dusty: 1.9, dustH: 1.4, dustTint: [0, .42, 1.15], high: .8, clouds: 1, cloud: 'mirage', disc: 120, exposure: .37, fog: [.00042, 70, .15], fogC: '#ffb27a', cloudHaze: .6,
    far: { near: .3, dunes: 5, hills: 330 }, smooth: 22, grade: .07, berm: .2, bump: .16, sand: '#e0ad7c', sand2: '#cf9468', road: ['asphalt', '#9a8a7c', .30, .85], alt: ['playa', '#d9b594', .24], mix: [.7, 1.5, 0, .085], green: '#5d5f33', shore: [1, 1.5, .7], mirage: .85,
    grade2: { sat: 1.14, con: 1.26, gain: [1.05, .99, .95], lift: [.006, .0, .008], rays: .20, heat: 1.0, bloom: .07, vig: .55 }, stones: 500, tufts: 260, tuftKind: 'dry',
  },
  scorpion_bend: {
    sunEl: 40, sunE: 20, dusty: .55, clouds: .9, cloud: 'scorpion', disc: 90, exposure: .235, fog: [.00022, 130, .10], fogC: '#fff3dd',
    far: { near: 1.2, dunes: 44, hills: 190 }, smooth: 14, grade: .115, berm: .36, bump: .30, sand: '#e6d8bd', sand2: '#dcc6a0', road: ['gravel', '#dccbaa', .33, .85], alt: ['mud', '#e0cfad', .16], mix: [1.15, .12, 0, .04], green: '#5d6a3a', shore: [0, 1.8, .55],
    grade2: { sat: 1.22, con: 1.26, gain: [1, 1, 1], lift: [0, 0, .003], rays: .05, heat: .7, bloom: .04, vig: .45 }, stones: 260, tufts: 380, tuftKind: 'grass',
  },
  midnight_dunes: {
    sunEl: 33, sunE: .62, dusty: .5, skyTint: [.50, .70, 1.02], sunTint: [.78, .90, 1.12], airglow: [.0045, .0075, .0145], clouds: .75, cloud: 'midnight', disc: 1.15, stars: 1, milky: 1, exposure: 1.22, fog: [.00030, 90, .10], fogC: '#9fb4e8', night: true,
    far: { near: 1.6, dunes: 66, hills: 0 }, smooth: 14, grade: .115, berm: .36, bump: .32, sand: '#c9a77c', sand2: '#b78e62', road: ['gravel', '#b9a083', .33, .55], alt: ['mud', '#bb9a72', .16], mix: [1.1, .2, 0, .05], green: '#4d5a34', shore: [0, 1.8, .5],
    grade2: { sat: 1.16, con: 1.14, gain: [1, 1, 1.02], lift: [0, .001, .006], rays: 0, heat: 0, bloom: .11, vig: .55 }, stones: 700, tufts: 420, tuftKind: 'dry',
  },
};
