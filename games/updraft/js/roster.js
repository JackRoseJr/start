// Eight invented crews. Stats run 1 to 10; sty sets each crew's habits, where 1 is average.
export const CREWS=[
 {id:'kites',style:'Long range',scout:'They live behind the arc. Close out early.',sty:{three:1.8,drive:.7,vent:.8,pass:1.2},name:'Kitewrights',short:'Kites',a:'#ff5a1f',b:'#1d2b3a',c:'#fff6ea',line:'Rooftop kite builders who never miss from deep.',players:[
  {first:'Juno',last:'Vale',no:8,h:1.9,skin:'#8a5636',eye:'#4a2c14',st:{speed:7,range:10,dunk:5,def:6},sleeve:1,build:{w:.93,m:.92,f:1,style:'puffs',hair:'#1c1210'},shoe:'#fff6ea'},
  {first:'Tobe',last:'Marsh',no:31,h:2.1,skin:'#5b3724',st:{speed:5,range:4,dunk:10,def:8},pad:1,band:1,build:{w:1.1,m:1.14,style:'fade',hair:'#120d0b',beard:1,jaw:1.1},shoe:'#fff6ea'}]},
 {id:'tide',style:'Full-court press',scout:'They trap the sideline. Pass out of it.',sty:{press:1.6,steal:1.3,drive:1.2},name:'Tidebreak',short:'Tide',a:'#0b8f96',b:'#f4d35e',c:'#f7fffd',line:'Harbor crew. Quick hands and quicker feet.',players:[
  {first:'Marisol',last:'Quay',no:3,h:1.87,skin:'#c68a5e',eye:'#3d2a14',st:{speed:10,range:7,dunk:5,def:7},sleeve:-1,build:{w:.92,m:.9,f:1,style:'pony',hair:'#2a1610'},shoe:'#f4d35e'},
  {first:'Dex',last:'Harrow',no:44,h:2.06,skin:'#cf9670',eye:'#2f5d73',st:{speed:6,range:6,dunk:8,def:9},pad:-1,build:{w:1.07,m:1.08,style:'swoop',hair:'#7a3b1c',jaw:1.05},shoe:'#f7fffd'}]},
 {id:'foxes',style:'Pickpockets',scout:'Keep moving and spin away from their hands.',sty:{steal:1.9,drive:1.2,check:.7},name:'Soot Foxes',short:'Foxes',a:'#2c2f36',b:'#c8e64a',c:'#f3f5ea',line:'Chimney sweeps by day. They steal everything.',players:[
  {first:'Ines',last:'Calder',no:17,h:1.92,skin:'#a96f47',eye:'#5a6b2a',st:{speed:8,range:7,dunk:7,def:10},sleeve:2,band:1,build:{w:.96,m:.96,f:1,style:'locs',hair:'#231513'},shoe:'#c8e64a'},
  {first:'Wick',last:'Barlow',no:50,h:2.04,skin:'#6d4530',st:{speed:7,range:6,dunk:9,def:6},pad:1,build:{w:1.04,m:1.06,style:'flat',hair:'#0f0c0b'},shoe:'#f3f5ea'}]},
 {id:'lanterns',style:'High flyers',scout:'Every vent is a runway. Stand on it first.',sty:{vent:1.9,lob:1.8,three:.8},name:'Paper Lanterns',short:'Lantern',a:'#c3203a',b:'#ffd9b8',c:'#fff8f0',line:'Night market champions. All flight, no fear.',players:[
  {first:'Hana',last:'Brightwell',no:21,h:1.89,skin:'#d7a37b',eye:'#2b1a10',st:{speed:9,range:8,dunk:7,def:5},sleeve:1,build:{w:.93,m:.92,f:1,style:'bun',hair:'#17110f'},shoe:'#ffd9b8'},
  {first:'Otis',last:'Penn',no:77,h:2.09,skin:'#70432b',st:{speed:6,range:7,dunk:10,def:6},pad:-1,build:{w:1.06,m:1.1,style:'afro',hair:'#1a100d',beard:1},shoe:'#fff8f0'}]},
 {id:'boiler',style:'Bruisers',scout:'They shove first. Save turbo and spin past them.',sty:{check:2.4,drive:1.6,three:.45,lob:.8},name:'Boilerworks',short:'Boiler',a:'#c98a0c',b:'#38241a',c:'#fff3d6',line:'Night-shift stokers who clear the lane by hand.',players:[
  {first:'Greta',last:'Holm',no:12,h:1.96,skin:'#d7a37b',eye:'#3f6a72',st:{speed:6,range:5,dunk:8,def:8},pad:1,band:1,build:{w:1.04,m:1.06,f:1,style:'bun',hair:'#8a5a2c'},shoe:'#38241a'},
  {first:'Rufus',last:'Okell',no:90,h:2.14,skin:'#4d2f20',st:{speed:4,range:3,dunk:10,def:10},sleeve:-1,build:{w:1.1,m:1.14,style:'flat',hair:'#0f0c0b',beard:1,jaw:1.1},shoe:'#fff3d6'}]},
 {id:'glass',style:'Extra pass',scout:'Watch the open shooter, not just the ball.',sty:{pass:2,three:1.4,drive:.9,lob:1.2},name:'Glasshouse',short:'Glass',a:'#2f7d46',b:'#f2c9d8',c:'#f8fff2',line:'Rooftop gardeners. Patient, tidy and always open.',players:[
  {first:'Linnea',last:'Moss',no:5,h:1.88,skin:'#a96f47',eye:'#3c2415',st:{speed:8,range:9,dunk:5,def:7},sleeve:1,build:{w:.92,m:.9,f:1,style:'locs',hair:'#3a2015'},shoe:'#f2c9d8'},
  {first:'Teo',last:'Farrand',no:28,h:2.03,skin:'#c68a5e',st:{speed:7,range:8,dunk:7,def:7},build:{w:1.04,m:1.06,style:'swoop',hair:'#17110f'},shoe:'#f8fff2'}]},
 {id:'ferry',style:'Fast break',scout:'Get back on defense the moment you lose the ball.',sty:{drive:1.7,steal:1.5,lob:1.3,press:1.15},name:'Night Ferry',short:'Ferry',a:'#2a4fb0',b:'#ffd447',c:'#ffffff',line:'Deckhands who only know full speed ahead.',players:[
  {first:'Zadie',last:'Croft',no:1,h:1.86,skin:'#6d4530',eye:'#2b1a10',st:{speed:10,range:6,dunk:7,def:9},sleeve:2,build:{w:.93,m:.92,f:1,style:'puffs',hair:'#120d0b'},shoe:'#ffd447'},
  {first:'Anders',last:'Pike',no:63,h:2.07,skin:'#cf9670',eye:'#2f5d73',st:{speed:9,range:6,dunk:9,def:7},pad:-1,build:{w:1.06,m:1.1,style:'fade',hair:'#5a3820',beard:1},shoe:'#ffffff'}]},
 {id:'storm',style:'Everything',scout:'They learn as you play. Never score the same way twice.',sty:{three:1.3,drive:1.3,lob:1.3,vent:1.4,pass:1.3,steal:1.4,check:1.3,press:1.3},name:'Stormglass',short:'Storm',a:'#6b3fa0',b:'#bfeaf5',c:'#f7f3ff',line:'Unbeaten since the first vent switched on.',players:[
  {first:'Imogen',last:'Vey',no:0,h:1.95,skin:'#8a5636',eye:'#5b7f86',st:{speed:10,range:10,dunk:8,def:9},sleeve:2,band:1,build:{w:.96,m:.96,f:1,style:'pony',hair:'#d8d4cc'},shoe:'#bfeaf5'},
  {first:'Cass',last:'Thorne',no:99,h:2.12,skin:'#5b3724',st:{speed:8,range:8,dunk:10,def:10},pad:1,build:{w:1.07,m:1.08,style:'afro',hair:'#cfcac2'},shoe:'#f7f3ff'}]},
];
export const COURTS=[{id:'noon',name:'Storm Roof'},{id:'dusk',name:'Harbor Dusk'},{id:'night',name:'Night Stack'}];
