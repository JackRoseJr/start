// The two parts of the map and what is in each. People and businesses are fictional.
export const LINKS = { ch: [{ at: [-81.5884, 38.3864], to: 'cl', road: 'I-79 to Clendenin', r: 30, c: 0 }], cl: [{ at: [-81.3972, 38.5098], to: 'ch', road: 'I-79 to Charleston', r: 30, c: 0 }, { at: [-81.4006, 38.4701], to: 'ch', road: 'Elk River Road to Charleston', r: 15, c: 2 }] };
export const HOME = { at: [-81.3768, 38.4768], name: 'Home', street: 'Elk River Road North' };
export const CL = {
  places: { hospital: [-81.3545, 38.4884], jail: [-81.3478, 38.4892] },
  shops: [
    ['elkfork', 'diner', 'Elk Fork Diner', [-81.3497, 38.4885], 'f4', 'e', 'You are Harlan\u2019s boy. Sit down. You look thin.', 3500, 140],
    ['lens', 'garage', 'Lens Fork Auto', [-81.3567, 38.4866], 'm3', 'b', 'If it rolls in, we can fix it. If it does not, we can go get it.', 5000, 190],
    ['sandy', 'guns', 'Big Sandy Sporting Goods', [-81.3512, 38.4901], 'm8', 'f', 'Season opens Monday. The deer already know.', 8000, 300],
    ['minnow', 'bait', 'The Minnow Bucket', [-81.3440, 38.4908], 'm5', 'f', 'River is up, fish are down, coffee is on.', 2500, 100],
    ['lowplace', 'bar', 'The Low Place', [-81.3463, 38.4893], 'f6', 'c', 'We flooded twice, and never closed once.', 6000, 240],
    ['earl', 'dealer', 'Cousin Earl\u2019s Used Cars', [-81.3610, 38.4841], 'm7', 'd', 'Every car here ran when I parked it.', 9000, 340],
    ['maywood', 'clothes', 'Maywood Variety', [-81.3523, 38.4876], 'f5', 'c', 'Everything is one size. It is up to you which one.', 4500, 170],
    ['valley', 'hospital', 'Elk Valley Clinic', [-81.3545, 38.4884], 'f3', 'a', 'Doctor is in. He is asleep, but he is in.', 0, 0],
    ['townhall', 'court', 'Clendenin Town Hall', [-81.3478, 38.4892], 'cop', 'dobbs', 'Speak up, or write it down. Either way, it will take a while.', 0, 0],
  ],
  paint: [[-81.3582, 38.4857]],
  pickups: [['bat', [-81.3700, 38.4795], 0], ['gun', [-81.3488, 38.5010], 24], ['health', [-81.3655, 38.4822], 0], ['health', [-81.3110, 38.4850], 0], ['armor', [-81.3560, 38.5150], 0], ['shotgun', [-81.3200, 38.5060], 12]],
  coal: [[-81.3482, 38.4889], [-81.3850, 38.4752], [-81.3300, 38.4905], [-81.3560, 38.5175], [-81.3107, 38.5040], [-81.3700, 38.4730], [-81.3400, 38.4860], [-81.3900, 38.4850], [-81.3520, 38.4980], [-81.3150, 38.4780]],
  sketches: [[-81.3620, 38.4838], [-81.3470, 38.4950], [-81.3000, 38.4840], [-81.3385, 38.4905], [-81.3790, 38.4660], [-81.3950, 38.4800], [-81.3250, 38.5000], [-81.3600, 38.4935], [-81.3545, 38.5060], [-81.3150, 38.4600]],
};
