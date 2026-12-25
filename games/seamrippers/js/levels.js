// Nine original levels: household places at plush scale (1 unit is about 12 cm).
const Q=Math.PI/2, PI=Math.PI;
const E=Q, W=-Q, N=0, S=PI;   // quarter pipe facing helpers: which wall it leans on. E(=+90deg) climbs toward -x (west wall)

export const LEVELS=[
{ id:'attic', name:'The attic', where:'Top of the house, 9:40 pm', kind:'career', need:0, time:120, hue:'#6f7fb0',
  goals:{score:4000,big:13000,combo:2500,task:'Wake the 5 music boxes',thimble:'Find the golden thimble'}, tip:'The mattress is the tallest thing up here. Hit it fast and hold the ollie until the lip.',
  sky:{bg:0x0a0f1c,fog:[0x0f1728,45,120],exp:1.55,sun:[-20,26,-12],sunC:0xc4d6ff,sunI:4.4,hemi:[0x8a97c8,0x6a4a30,1.0],env:[0x55658f,0x8a6844,0x3a2818],grade:[1.02,1.0,.96],points:[[16,9,10,0xffb670,230,46],[-18,8,-12,0xffa050,170,40]]},
  build(b){ b.bounds=[-29.7,-23.7,29.7,23.7]; b.floor(-30,-24,30,24,0,[],{m:'attic'}); b.walls(-30,-24,30,24,0,7,{m:'attic',c:0xa89b90,rot:1});
    // roof slopes and rafters
    for(const s of [-1,1]){ b.poly([b.P(-30,7,s*24),b.P(30,7,s*24),b.P(30,24,0),b.P(-30,24,0)],b.D(0,-.82,-s*.57),{m:'attic',c:0x8a7c70}); for(let i=0;i<9;i++){const x=-28+i*7; b.tube([[x,6.6,s*23.6],[x,23.4,.3]],.42,{m:'attic',c:0x9a8878,n:4,caps:false});} }
    for(let i=0;i<5;i++)b.box(-28+i*14,13.4,0,.8,.9,30,{m:'attic',c:0x93826f,under:true});
    for(const s of [-1,1])b.poly([b.P(s*30,7,-24),b.P(s*30,7,24),b.P(s*30,24,0)],b.D(-s,0,0),{m:'attic',c:0x9c8c7e,rot:1});
    b.pane(-29.8,14.5,0,7,7,Q,0x9fbcff,2.2); b.tube([[-29.7,11,0],[-29.7,18,0]],.14,{m:'enamel'}); b.tube([[-29.7,14.5,-3.5],[-29.7,14.5,3.5]],.14,{m:'enamel'}); b.shaft(-29,14.5,0,-4,0,4,2.6,6.5,0x9fbcff,.09);
    // cardboard quarter pipes on both gable ends
    b.quarter(-24.5,0,-6,24,4,{ry:E,m:'card',deck:1.5,ms:'card',cs:0xd8c8b4}); b.quarter(24.5,0,2,30,4,{ry:W,m:'card',deck:1.5,cs:0xd8c8b4});
    b.box(-27,0,12.2,6,3.2,11,{m:'card',rail:'z',name:'Moving box'}); b.box(-27,3.2,15,4.4,3.4,4.4,{m:'card',c:0xeee0cc,ry:.2});
    // the mattress
    b.quarter(4,0,-14.5,20,5,{ry:N,m:'canvas',c:0xf0f4ff,cs:0xc9d4ee,deck:1,name:'Mattress',lip:'Mattress piping',cm:'felt',cc:0x4a68a8}); for(let i=0;i<9;i++)for(let j=0;j<3;j++)b.ell(-4+i*2,.62+j*1.35,-16.95-j*1.05,.13,.13,.13,{m:'felt',c:0x4a68a8,n:8});
    // steamer trunk with ramps
    b.fun(0,0,10.5,6,1.5,4,7,4,{m:'leather',c:0x9a5a36,cs:0x6f4024,ry:Q,name:'Steamer trunk',rail:true,railName:'Trunk edge'}); b.pencil([-10.5,2.35,10.5],[-4.5,2.35,10.5],{c:0xd8443a,base:1.5,name:'Red pencil'});
    // book steps and ruler
    b.book(-14,0,-15,7,.65,4.6,{c:0x274b7a,name:'Atlas'}); b.book(-13.4,.65,-15.6,5.6,.65,3.4,{c:0x8c2f39,ry:.06,name:'Cookbook'}); b.book(-13,1.3,-16,4.4,.6,2.6,{c:0x2f6b4f,name:'Almanac'});
    b.fun(-13,0,-9.4,5,.65,2.8,.4,0,{m:'birch',name:'Drawer front'}); b.ruler([-7,.95,-10.5],[5,.95,-6],{});
    b.quarter(11,0,19,12,3,{ry:S,m:'leather',c:0x6a7f56,cs:0x55683f,deck:1.6,name:'Suitcase',lip:'Suitcase handle',cm:'brass'}); b.box(20.5,0,20.5,6,3,5,{m:'leather',c:0xb3473c,rail:true,name:'Red suitcase'});
    b.cyl(17.5,0,-14.5,2,.95,{m:'felt',c:0x9f5d78}); b.cyl(17.5,.95,-14.5,2.1,.3,{m:'felt',c:0xe8d9c4,rail:'Hat box'}); b.cyl(-19,0,7,1.6,1.1,{m:'felt',c:0x4a7f86,rail:'Hat box'});
    b.rail([[-12,1.05,2],[-7,1.05,2],[-3,1.05,-.4],[2,1.05,-1.2],[8,1.05,0]],{m:'brass',name:'Curtain pole',r:.1});
    b.yarn(23,0,-18,1.7,0xc8514b); b.yarn(20.6,0,-20.8,1.2,0x4d78b5); b.block(-20,0,-20,2.2,0xe2b23f,{ry:.4}); b.block(-17.6,0,-21.4,1.7,0x4f9d73,{ry:-.2}); b.mug(-9.6,0,-21.5,.8,0xf4f0e6);
    b.lathe(26.6,0,-20,[[1.4,0],[1.6,.3],[.4,.9],[.35,4],[.5,4.2]],{m:'brass'}); b.lathe(26.6,4.1,-20,[[2.6,0],[1.5,2.4]],{m:'canvas',c:0xffd9a0,solid:false}); b.bulb(26.6,4.9,-20,.5,0xffb066,6);
    for(let i=0;i<22;i++){const t=i/21; b.bulb(-26+t*52,12.9-Math.sin(t*PI*4%PI)*1.6,-1.2,.15,[0xffc46b,0xff7a5c,0x8fd0ff,0xb6ff9a][i%4],3);}
    b.item('button',0,2.7,10.5); b.item('button',4,7.1,-19.9); b.item('button',-29,6.2,-6); b.item('button',-1,2.2,-8.25); b.item('button',29,6.4,8); b.item('thimble',20.5,4.6,20.5);
    [[-13,2.7,-16],[17.5,2.5,-14.5],[11,4.3,22.2],[2,2.2,-1.2],[-26.4,4.5,9.4]].forEach(p=>b.item('task',...p,{m:'musicbox'}));
    b.gap('Trunk hop',300,[-22,6,-10.5,15],[-4.5,6,8,15]); b.gap('Off the books',350,[-17,-19,-9,-13],[-8,-14,8,-4],false); b.start(-16,0,2,Q); b.start(16,0,4,-Q); b.cams=[[-20,8,18],[20,9,-10],[0,11,20],[10,3,4]]; } },

{ id:'kitchen', name:'The kitchen', where:'Two flights down, 10:15 pm', kind:'career', need:2, time:120, hue:'#d9a05a',
  goals:{score:7000,big:20000,combo:4500,task:'Ring the 5 egg timers',thimble:'Find the golden thimble'}, tip:'The baking tray by the bin takes you from the floor back up to the worktop.',
  sky:{bg:0x171310,fog:[0x2a2019,60,150],exp:.95,sun:[14,24,18],sunC:0xffeed8,sunI:3.2,hemi:[0xe6e8ea,0x5a4c40,.55],env:[0xd8dce0,0x8f8272,0x3a322b],grade:[1.02,1.0,.96],points:[[-18,17,-14,0xffd2a0,110,40],[12,17,-14,0xffd2a0,110,40]]},
  build(b){ const H=7.5; b.bounds=[-33.7,-23.7,33.7,27.7]; b.floor(-34,-8,34,28,0,[],{m:'tile',c:0xb9c4c0}); b.walls(-34,-24,34,28,0,30,{m:'plaster',c:0xc9cfc6});
    b.floor(-34,-24,34,-8,H,[[3,-22.5,19,-9.5]],{m:'marble'}); b.poly([b.P(-34,0,-8),b.P(34,0,-8),b.P(34,H,-8),b.P(-34,H,-8)],b.D(0,0,1),{m:'enamel',c:0x3f6a62}); b.poly([b.P(-34,30,-24),b.P(34,30,-24),b.P(34,30,28),b.P(-34,30,28)],b.D(0,-1,0),{m:'plaster',c:0xe6e8e4,solid:false}); b.pane(-33.8,18,8,16,14,Q,0x2f3f66,1.1); for(const q of [-4.2,0,4.2])b.tube([[-33.6,11,8+q],[-33.6,25,8+q]],.2,{m:'enamel'}); b.tube([[-33.6,18,0],[-33.6,18,16]],.2,{m:'enamel'});
    b.piece('Worktop edge',()=>{ b.box(0,H-.42,-7.8,68,.42,.4,{m:'marble',solid:false}); b.rail([[-34,H+.01,-7.7],[14.4,H+.01,-7.7]],{tube:false,name:'Worktop edge',kind:'stone'}); });
    for(let i=0;i<7;i++){ const x=-29+i*9.7; b.box(x,.6,-7.95,8.8,6,.25,{m:'enamel',c:0x4b7c72,bevel:.08,solid:false}); b.tube([[x+3.4,3.2,-7.5],[x+3.4,4.6,-7.5]],.12,{m:'brass'}); }
    b.poly([b.P(-34,H,-23.9),b.P(34,H,-23.9),b.P(34,H+7,-23.9),b.P(-34,H+7,-23.9)],b.D(0,0,1),{m:'tile',c:0xf3ece0,solid:false}); b.box(-14,H+7.6,-22,34,.5,4,{m:'walnut',under:true}); for(let i=0;i<9;i++)b.tin(-28+i*3.4,H+8.1,-22,1.1,2+((i*7)%3)*.5,[0xb8453a,0x3f6fa0,0xd9a53a,0x5d8a57][i%4],{});
    // sink bowl and tap
    b.bowl(11,H-3.4,-16,4.6,3.1,2.6,3.4,{m:'steel',frame:[8,6.5],md:'marble',name:'Sink',lip:'Sink rim'}); b.tube([[11,H,-23],[11,H+5,-23],[11,H+6,-22],[11,H+6,-19.5],[11,H+5.2,-19]],.32,{m:'steel'}); b.cyl(8.6,H,-23,.5,.8,{m:'steel'}); b.cyl(13.4,H,-23,.5,.8,{m:'steel'}); b.lathe(11,H-3.38,-16,[[0,0],[.7,0],[.8,.04]],{m:'brass',solid:false});
    b.pencil([2.4,H+.35,-11.4],[19.6,H+.35,-11.4],{c:0xd9b483,legs:false,r:.2,name:'Wooden spoon bridge'});
    // worktop: chopping boards, rolling pin, hob
    b.fun(-7,H,-14,5,1.2,4,4,4,{m:'birch',c:0xf2d2a6,ry:Q,name:'Chopping board',rail:true,railName:'Board edge'}); b.box(-25,H,-15.5,10,.12,9,{m:'lacquer',c:0x15171a,bevel:.03}); for(const [x,z,r] of [[-27.6,-17.6,1.5],[-22.4,-17.6,1.2],[-27.6,-13.4,1.2],[-22.4,-13.4,1.5]])b.lathe(x,H+.13,z,[[r,0],[r+.08,.01]],{m:'plastic',c:0xc8442e,solid:false});
    b.rail([[-19,H+1,-18.5],[-9,H+1,-18.5]],{m:'birch',r:.34,base:H,name:'Rolling pin'}); b.quarter(-31.2,H,-16,13,3,{ry:E,m:'steel',deck:0,name:'Splash guard',lip:'Splash guard'}); b.quarter(30.6,H,-16,14,3.2,{ry:W,m:'card',c:0xf2c14e,cs:0xd04a3a,deck:.2,name:'Cereal box'});
    b.box(24.6,H,-21,5,1.9,3.2,{m:'steel',bevel:.4,name:'Toaster',rail:'x'}); b.box(24.6,H+1.86,-20.4,3.8,.1,.5,{m:'plastic',c:0x111111,bevel:0,solid:false}); b.box(24.6,H+1.86,-21.6,3.8,.1,.5,{m:'plastic',c:0x111111,bevel:0,solid:false}); b.mug(-1.4,H,-21.8,1,0xe8604c); b.mug(-4,H,-22.2,.9,0xf0ead8);
    b.ell(-32,H+1,-10.4,1,1,1,{m:'lacquer',c:0xd23b2e,solid:true}); b.ell(-30.2,H+.9,-9.6,.95,.9,.95,{m:'lacquer',c:0x87b43a,solid:true}); b.ell(21,H+1,-10.2,1,.98,1,{m:'leather',c:0xffa238,solid:true});
    // floor: tray ramp back up, cereal boxes, mop, quarter trays
    b.at(0,0,0,0,()=>b.piece('Baking tray',()=>{ const w=7,x=18; b.poly([b.P(x-3.5,0,14),b.P(x+3.5,0,14),b.P(x+3.5,H,-7.9),b.P(x-3.5,H,-7.9)],b.D(0,.946,.324),{m:'steel',c:0xd8dce0}); for(const s of [-1,1]){b.poly([b.P(x+s*3.5,0,14),b.P(x+s*3.5,0,-7.9),b.P(x+s*3.5,H,-7.9)],b.D(s,0,0),{m:'steel',c:0x9aa0a6}); b.rail([[x+s*3.5,.05,14],[x+s*3.5,H+.05,-7.9]],{posts:false,name:'Tray rim',r:.12});} }));
    b.quarter(-28.5,0,10,24,4,{ry:E,m:'steel',deck:1.5,c:0xcfd4d8,name:'Roasting tin',cs:0x9aa0a6}); b.quarter(28.5,0,16,18,4,{ry:W,m:'birch',deck:1.5,name:'Bread board'}); b.quarter(-4,0,23,30,4,{ry:S,m:'enamel',c:0xd9e2dc,deck:1,name:'Fridge door'});
    b.fun(-8,0,8,6,1.5,4.4,5,4.4,{m:'card',c:0xe86a4a,cs:0x3a78b8,ry:Q,name:'Oat box',rail:true,railName:'Oat box edge'}); b.rail([[-20,1.05,16],[4,1.05,16]],{m:'enamel',c:0x3a78b8,r:.13,name:'Mop handle'}); b.lathe(11,0,20,[[0,0],[2.4,0],[2,1.1],[1.8,1.15],[1.5,.4],[0,.35]],{m:'porcelain',c:0x5c8bc0,ch:1.1}); b.railW([],{},null);
    b.box(9.5,0,3,4,.9,4,{m:'rubber',c:0x4a7f86,rail:true,name:'Sponge block'}); b.cyl(29,0,2,2.4,5.5,{m:'steel',name:'Bin'});
    b.item('button',11,H-1.2,-16); b.item('button',-7,H+2.6,-14); b.item('button',-33,H+5,-16); b.item('button',-6,2.6,8); b.item('button',-32,6.2,10); b.item('thimble',24.6,H+3.3,-21);
    [[-14,H+2.3,-18.5],[18,4.6,3],[-8,2.2,16],[9.5,2,3],[32.6,6.3,16]].forEach(p=>b.item('task',...p,{m:'timer'}));
    b.movers.push({m:'vacuum',r:1.9,sp:4.2,path:[[-20,0,2],[2,0,2],[6,0,11],[-20,0,12]]});
    b.gap('Over the sink',500,[-2,-24,4,-8],[18,-24,26,-8]); b.gap('Worktop drop',400,[-34,-14,34,-6.5],[-34,-6.5,14,8],false); b.start(-16,H,-11,Q); b.start(0,H,-20,Q); b.cams=[[-30,14,4],[0,13,2],[26,13,-6],[0,5,12],[-22,6,20]]; } },

{ id:'bath', name:'Bathtub bowl', where:'First-floor bathroom, 11 pm', kind:'comp', need:4, time:60, hue:'#7fc3cf', comp:'The Plug Hole Classic', par:9000,
  tip:'Three heats, best two count. Falls cost you with the judges, so land it clean before you go big.',
  sky:{bg:0x10191c,fog:[0x1c2c30,60,150],exp:.86,sun:[16,24,14],sunC:0xffe6c4,sunI:2.9,hemi:[0xb8dce8,0x35565c,.42],env:[0x9fc4cc,0x5f8d94,0x24383c],grade:[.98,1.01,1.02],points:[[-20,17,0,0xffe0b4,120,46],[20,17,0,0xffe0b4,120,46]]},
  build(b){ b.bounds=[-37.7,-21.7,37.7,23.7]; b.floor(-38,-22,38,24,-3,[],{m:'tile',c:0x8fb9bd}); b.walls(-38,-22,38,24,-3,30,{m:'tile',c:0xf4f8f6}); b.box(0,8.6,-21.8,76,.5,.5,{m:'tile',c:0x2f7f86,solid:false});
    b.bowl(0,0,0,15,6,5.2,5.4,{m:'porcelain',deck:2.4,vert:.35,name:'Bathtub',lip:'Tub rim',cm:'porcelain',y0:-3}); const R=5.75;
    b.fun(5.5,0,0,8,.85,2.6,1.6,2.6,{m:'felt',c:0xf6cf52,ry:Q,name:'Sponge',rail:false}); b.fun(-10.5,0,1.6,3,.55,1.8,1.4,1.8,{m:'plastic',c:0x9ed8c4,name:'Soap bar'}); b.lathe(-13,.02,-2,[[0,0],[.8,0],[.95,.05]],{m:'brass',solid:false});
    b.piece('Bath rack',()=>{ b.box(-3,R+.05,0,3,.22,24,{m:'birch',under:true,rail:'z',name:'Bath rack'}); });
    b.tube([[-24,R,-1.6],[-24,R+3,-1.6],[-22.4,R+3.6,-1.6],[-20.5,R+3.2,-1.6],[-20.2,R+2.4,-1.6]],.42,{m:'steel'}); for(const s of [-1,1]){b.cyl(-24.2,R,-1.6+s*2.4,.6,1.1,{m:'steel'});b.ell(-24.2,R+1.5,-1.6+s*2.4,.9,.35,.35,{m:'porcelain',c:s>0?0xe8604c:0x4a90c8});}
    b.rail([[22.5,R+1.1,-7],[24.4,R+1.1,0],[22.5,R+1.1,7]],{m:'steel',base:R,name:'Grab bar',r:.12}); b.rail([[-14,R+.9,12.6],[14,R+.9,12.6]],{m:'steel',base:R,name:'Towel rail',r:.12});
    b.at(6,-3,13.7,PI,()=>b.piece('Towel ramp',()=>{ b.poly([b.P(-4,8.75,0),b.P(4,8.75,0),b.P(4,0,-9.6),b.P(-4,0,-9.6)],b.D(0,.74,-.67),{m:'knit',c:0xd4576a}); }));
    b.lathe(28,-3,-12,[[0,0],[2.6,0],[3,2],[2.7,5],[1.3,6.4],[1.2,7.2],[0,7.2]],{m:'lacquer',c:0x3a8f8a}); b.lathe(33,-3,-15,[[0,0],[2,0],[2.1,6],[.9,7],[.9,8.4],[0,8.5]],{m:'lacquer',c:0xe07a94}); b.box(-32,-3,-14,9,8,9,{m:'porcelain',bevel:.5}); b.ell(30,.2,12,2.6,2.4,2.6,{m:'sand',c:0xffdf9e,solid:true});
    for(const x of [-12,12]){ b.pane(x,16,-21.4,8,6,0,0xfff0d0,1.4); }
    b.start(-10,0,0,Q); b.cams=[[-20,10,12],[20,10,-10],[0,9,14],[0,14,0]]; } },

{ id:'toyshop', name:'The toy shop', where:'High street, shutters down', kind:'career', need:7, time:120, hue:'#c0567d',
  goals:{score:12000,big:34000,combo:8000,task:'Topple the 5 block towers',thimble:'Find the golden thimble'}, tip:'The tin train never stops. Time your run across its track.',
  sky:{bg:0x0f1020,fog:[0x1b1a30,60,160],exp:1.12,sun:[-18,30,20],sunC:0xffe9dc,sunI:3.1,hemi:[0xa8a8cc,0x54443a,.8],env:[0x8f90b8,0x8a7468,0x2f2a30],grade:[1.0,1.0,1.0],points:[[0,14,26,0xff7f9f,110,46],[-26,12,-20,0x5fd0ff,130,40],[26,12,-20,0xffc06a,130,40]]},
  build(b){ b.bounds=[-35.7,-29.7,35.7,29.5]; b.floor(-36,-30,36,30,0,[],{m:'birch',c:0xd8b48a}); b.walls(-36,-30,36,30,0,26,{m:'paper',c:0x7f8fa6}); for(let i=0;i<6;i++)for(let j=0;j<4;j++)if((i+j)%2)b.box(-12.5+i*5,.0,-7.5+j*5,5,.02,5,{m:'felt',c:0xb8384e,bevel:0,solid:false});
    // shelves
    for(const s of [-1,1])for(let k=0;k<3;k++){ b.box(s*33.6,5+k*5.2,-4,4.6,.5,46,{m:'walnut',under:true}); for(let i=0;i<9;i++){const h=2.6+((i*5+k*3)%4)*.4; b.box(s*33.8,5.5+k*5.2,-23+i*4.9,2.6,h,3.4,{m:'card',c:[0xe2574c,0x3f8fd0,0xf0b93a,0x54a878,0xa56bc0,0xf4e8d4][(i*2+k)%6],ry:(i%3-1)*.06,solid:false});} }
    // toy race track half pipe
    b.quarter(-18,0,-26,28,4,{ry:N,m:'plastic',c:0x2f86d8,cs:0x235f9c,deck:0,name:'Race track',lip:'Track clips',cm:'plastic',cc:0xffd23f}); b.quarter(-18,0,-12.5,28,4,{ry:S,m:'plastic',c:0x2f86d8,cs:0x235f9c,deck:1.4,name:'Race track',lip:'Track clips',cm:'plastic',cc:0xffd23f});
    b.quarter(31.5,0,-12,28,4.4,{ry:W,m:'plastic',c:0xe04a5a,cs:0xa83040,deck:.1,name:'Big red slide'}); b.quarter(-31.6,0,10,28,4,{ry:E,m:'plastic',c:0xf2b632,cs:0xc08a1c,deck:.4,name:'Big yellow slide'});
    // carousel plinth
    b.cyl(14,0,-18,6,1,{m:'enamel',c:0xf6e7c8,rail:'Carousel rim',n:40}); b.lathe(14,1,-18,[[.5,0],[.5,8],[.8,8.2]],{m:'brass',cr:.6}); b.lathe(14,8.8,-18,[[6.2,0],[6,.4],[3,2.2],[0,3.2]],{m:'canvas',c:0xe0506a,solid:false}); for(let i=0;i<8;i++){const t=i/8*2*PI;b.bulb(14+Math.cos(t)*6,8.8,-18+Math.sin(t)*6,.16,0xffd98a,4);b.tube([[14+Math.cos(t)*4.4,1,-18+Math.sin(t)*4.4],[14+Math.cos(t)*4.4,8.8,-18+Math.sin(t)*4.4]],.08,{m:'brass'});} for(const a of [0,2.1,4.2])b.fun(14+Math.sin(a)*9.4,0,-18+Math.cos(a)*9.4,3.4,1,3.4,.4,0,{m:'birch',ry:a,name:'Plinth ramp'});
    // display tables
    b.fun(0,0,17,8,1.6,4.6,8,4.6,{m:'enamel',c:0xf4efe6,cs:0x4aa0a8,ry:Q,name:'Display table',rail:true,railName:'Table edge'}); b.rail([[-8,2.7,17],[0,2.7,17]],{m:'brass',base:1.6,name:'Kite string'}); b.fun(22,0,14,5,1.2,3.6,3,3.6,{m:'enamel',c:0x6bb7d8,cs:0xf0b93a,name:'Puzzle box',rail:true}); b.box(20,0,25,18,2.6,4,{m:'walnut',rail:'x',name:'Shop counter'}); b.fun(4.9,0,25,4,2.6,6,.12,0,{m:'birch',ry:-Q,name:'Counter ramp'});
    // toy train loop
    const tr=[];for(let i=0;i<=36;i++){const t=i/36*2*PI;tr.push([-14+Math.cos(t)*13,.12,14+Math.sin(t)*9]);} for(const k of [.93,1.07])b.rail(tr.map(p=>[-14+(p[0]+14)*k,.16,14+(p[2]-14)*k]),{posts:false,r:.07,loop:true,name:'Toy train track'}); for(let i=0;i<48;i++){const t=i/48*2*PI;b.box(-14+Math.cos(t)*13,0,14+Math.sin(t)*9,.4,.08,2.6,{m:'walnut',ry:-t+Q,bevel:0,solid:false});}
    b.movers.push({m:'train',r:1.4,sp:6.5,loop:true,path:tr.slice(0,-1).map(p=>[p[0],.2,p[2]])}); b.quarter(-14,0,11,6,2.2,{ry:N,m:'enamel',c:0x54a878,deck:1.4,name:'Tunnel hill',coping:true}); b.quarter(-14,0,17.2-.0,6,2.2,{ry:S,m:'enamel',c:0x54a878,deck:1.0,name:'Tunnel hill'});
    b.ell(30,2.4,24,2.4,2.4,2.4,{m:'lacquer',c:0xe24a4a,solid:true}); b.ell(-31,1.8,27,1.8,1.8,1.8,{m:'lacquer',c:0x3f9fe0,solid:true}); b.pane(0,13,29.8,44,13,PI,0x3a3f7a,.8); for(let i=0;i<5;i++)b.tube([[-22+i*11,6.4,29.6],[-22+i*11,19.6,29.6]],.25,{m:'enamel',c:0x222233});
    b.item('button',-18,6.2,-30); b.item('button',33.4,6.8,-6); b.item('button',0,4,17); b.item('button',14,4.0,-23.4); b.item('button',20,4.2,25); b.item('thimble',-32.6,6.9,18);
    [[-6,0,-19],[22,1.2,8.8],[9,0,5],[-26,0,25],[26,0,-1]].forEach(p=>b.item('task',...p,{m:'tower'}));
    b.gap('Track to track',450,[-34,-32,-2,-24],[-34,-14,-2,-6]); b.gap('Mind the train',350,[-30,2,2,12],[-30,15,2,26]); b.start(2,0,-2,PI); b.start(-4,0,2,PI); b.cams=[[0,9,8],[-20,8,0],[24,9,0],[0,12,-10]]; } },

{ id:'gutter', wx:{show:1,leaf:[0x6a5a3a,0x8a7a4a],a:{rain:.7,wet:1,pud:.55,wind:[4,2],cloud:1,lit:.8}}, name:'Raingutter run', where:'Off the roof, in the drizzle', kind:'run', need:11, time:120, hue:'#5f7f96',
  goals:{score:14000,big:40000,combo:10000,task:'Splash through 5 puddles',thimble:'Find the golden thimble'}, tip:'It is downhill all the way to the patio. Grind the gutter lips to keep a combo alive between drops.',
  sky:{bg:0x18222e,fog:[0x263442,50,190],exp:1.2,sun:[-20,34,-14],sunC:0xbcd2f2,sunI:2.8,hemi:[0x8fa9c4,0x2c3036,.85],env:[0x8aa2bc,0x4d5a66,0x20262c],grade:[.96,1.0,1.05],rain:1,points:[[6,-30,196,0xffc27a,240,60]]},
  build(b){ b.bounds=[-25.6,-15.5,25.6,285.6]; b.kill=-70; b.lane=[[-1,0,10],[0,0,6.2],[24,2,6.2],[42,-2,6.2],[60,0,6.2],[62,0,5],[76,4,5],[92,12,5],[110,14,5],[126,8,5],[140,0,5.4],[154,-6,5.2],[170,-10,5.2],[184,-4,5.2],[200,4,5.2],[202,4,6.2],[214,4,6.2],[226,0,6.2],[236.5,0,6.2]]; const wet={m:'slate'};
    b.box(0,-1,-8,22,1,16,{m:'slate',name:'Ridge'}); b.box(-7,0,-14,3,6,3,{m:'brick',name:'Chimney'}); b.box(-7,6,-14,3.6,.6,3.6,{m:'concrete'}); b.walls(-11,-16,11,.0,0,0.01,{m:'slate'}); for(const s of [-1,1])b.box(s*10.7,0,-8,.6,1,16,{m:'concrete',rail:'z',name:'Parapet'}); b.box(0,0,-15.7,22,1.4,.6,{m:'concrete'});
    // roof pitch either side of the valley
    b.poly([b.P(-60,14,-10),b.P(-5.6,.6,0),b.P(-5.6,-13,62),b.P(-60,-6,62)],b.D(.24,.94,.21),{m:'slate',solid:false}); b.poly([b.P(60,14,-10),b.P(5.6,.6,0),b.P(5.6,-13,62),b.P(60,-6,62)],b.D(-.24,.94,.21),{m:'slate',solid:false});
    b.chute([[0,-.02,-.6],[0,-1.5,8],[2,-5,24],[-2,-9,42],[0,-12.4,58]],{w:4,r:2.6,m:'slate',c:0xc8d4e4,name:'Valley',lip:'Ridge tiles'}); b.fun(0,-3.6,17,3.4,1.0,3.4,.4,0,{m:'copper',ry:PI,name:'Flashing kicker'}); b.pencil([2.6,-6.6,34],[-1.6,-8.2,45],{c:0x9fb0c0,legs:false,name:'Aerial'});
    b.chute([[0,-15,62],[4,-17,76],[12,-20,92],[14,-23,110],[8,-26,126],[0,-28,138]],{w:2.8,r:2.6,a:1.35,m:'copper',c:0xe8b89a,name:'Copper gutter',lip:'Gutter lip'}); b.box(9.4,-19.6,86,3,.25,.6,{m:'steel',ry:-.4,solid:false});
    b.chute([[0,-30.4,142],[-6,-32.5,154],[-10,-35,170],[-4,-37.5,184],[4,-39,198]],{w:3.4,r:2.2,a:1.0,m:'canvas',c:0xd4574f,name:'Awning',lip:'Awning pole',cm:'enamel',cc:0xf0ead8,kind:'wood'}); b.fun(-10,-34.9,166,3,1,3,.4,0,{m:'birch',ry:PI+.1,name:'Shingle kicker'});
    b.chute([[4,-41,202],[4,-42.2,214],[0,-43.6,226],[0,-44,236]],{w:5,r:1.6,a:.8,m:'brick',name:'Garden path',lip:'Edging',kind:'stone'});
    b.box(0,-16.4,58.8,16,1.2,7,{m:'concrete',name:'Flat roof'}); b.box(0,-15.2,55.6,16,2.0,.6,{m:'brick'}); b.box(-1,-32,138.9,17,1.4,6.8,{m:'concrete',name:'Porch roof'}); b.box(-1,-30.6,135.8,17,1.7,.6,{m:'brick'}); b.box(3,-42.4,199,17,1.2,7,{m:'concrete',name:'Step'}); b.box(3,-41.2,195.8,17,1.5,.6,{m:'brick'});
    // patio
    b.at(0,-44,262,0,()=>{ b.floor(-26,-26,26,24,0,[[-9,-9,9,9]],{m:'concrete',c:0xb8bcc0}); b.bowl(0,-3.2,0,4.6,4.6,4.4,3.2,{m:'walnut',c:0xd8b090,frame:[9,9],md:'concrete',cd:0xb8bcc0,name:'Rain barrel',lip:'Barrel hoop',cm:'steel'}); b.quarter(-21.5,0,0,34,3.8,{ry:E,m:'concrete',name:'Planter',deck:1,cs:0xb06a4a}); b.quarter(21.5,0,0,34,3.8,{ry:W,m:'concrete',name:'Planter',deck:1,cs:0xb06a4a}); b.quarter(0,0,19.6,30,4,{ry:S,m:'brick',name:'Garden wall',deck:1}); b.walls(-26,-26,26,24,0,5,{m:'brick',solid:false}); for(const [x0,x1] of [[-26,-7],[7,26]])b.box((x0+x1)/2,0,-26,x1-x0,3,1,{m:'brick',rail:'x',name:'Garden wall'});
      b.rail([[-16,1.0,-14],[-6,1.0,-18]],{m:'enamel',c:0x3f7f5a,name:'Hosepipe',r:.16}); b.box(14,0,-15,8,.9,3,{m:'walnut',rail:'x',name:'Bench plank'}); b.lathe(20,0,-22,[[0,0],[1.6,0],[2.4,3.4],[2.7,3.4],[2.7,4],[0,4]],{m:'canvas',c:0xc87048}); b.lathe(-20,0,20,[[0,0],[1.6,0],[2.4,3.4],[2.7,3.4],[2.7,4],[0,4]],{m:'canvas',c:0xc87048}); for(const [x,z] of [[-24,-22],[24,20]]){b.tube([[x,0,z],[x,9,z]],.16,{m:'enamel',c:0x222222});b.bulb(x,9.4,z,.7,0xffc27a,7);} });
    for(let i=0;i<14;i++){const z=150+i*14,s=i%2?1:-1; b.lathe(s*(30+((i*13)%17)),-60,z,[[1.2,0],[1,14],[8,20],[10,28],[7,38],[0,44]],{m:'turf',c:0x55705a,solid:false,n:14});}
    b.item('button',0,-1.6,17.4); b.item('button',.6,-5.6,40); b.item('button',13.4,-19.2,103); b.item('button',-10,-31.8,163); b.item('button',0,-44.6,262); b.item('thimble',-2,-25.2,140.2);
    [[1,-3.2,21],[5,-17.1,78],[10,-24.6,121],[-6.5,-36.4,178],[2,-42.9,221]].forEach(p=>b.item('task',...p,{m:'puddle'}));
    b.gap('Valley drop',500,[-12,50,12,61.6],[-8,61.7,12,80],false); b.gap('Downspout leap',600,[-8,128,8,141],[-12,141.4,8,158],false); b.start(0,0,-9,0); b.start(4,0,-9,0); b.cams=[[8,2,30],[-6,-4,60],[18,-10,100],[-8,-20,134],[-16,-26,170],[10,-32,206],[14,-36,250]]; } },

{ id:'snow', name:'Snow day', where:'Back garden, Christmas night', kind:'comp', need:15, time:60, hue:'#a9c6e6', comp:'The Frostbite Invitational', par:22000,
  tip:'Snow is slower than it looks. Pump the pipe and use every present as a kicker.',
  sky:{bg:0x0b1330,fog:[0x1a2850,60,170],exp:.74,sun:[-26,20,14],sunC:0xc8d6ff,sunI:3.2,hemi:[0x7d98e0,0x3c4866,.5],env:[0x4a62a8,0x6f84b4,0x56688c],grade:[.98,1.0,1.04],snow:1,points:[[-24,8,0,0xffb35c,230,44],[24,8,-6,0xff8a5a,190,40],[0,9,26,0xffc88a,190,44]]},
  build(b){ b.bounds=[-34.6,-33.6,34.6,33.6]; b.floor(-60,-60,60,60,0,[[12,8,26,22]],{m:'snow'}); const X=34; for(const [x,z,w,d] of [[0,-34,72,3],[0,34,72,3],[-35,0,3,68],[35,0,3,68]])b.box(x,0,z,w,2.2,d,{m:'snow',bevel:.7});
    b.quarter(-24,0,-6,44,4.6,{ry:E,m:'snow',deck:3,name:'Snow pipe',lip:'Icy lip',cm:'plastic',cc:0xbfe4ff}); b.quarter(-11,0,-6,44,4.6,{ry:W,m:'snow',deck:3,name:'Snow pipe',lip:'Icy lip',cm:'plastic',cc:0xbfe4ff}); b.fun(-.2,0,-6,8,4.6,0.01,.01,11,{m:'snow',ry:-Q,name:'Sledge run'});
    b.bowl(19,-3,15,3.6,3.6,3.4,3,{m:'plastic',c:0xb8e2f4,frame:[7,7],md:'snow',name:'Frozen pond',lip:'Pond edge',cm:'concrete'}); b.quarter(30,0,-6,34,4,{ry:W,m:'snow',deck:1.6,name:'Snow bank',lip:'Icy lip',cm:'plastic',cc:0xbfe4ff}); b.quarter(4,0,29,26,4,{ry:S,m:'snow',deck:2,name:'Snow bank',lip:'Icy lip',cm:'plastic',cc:0xbfe4ff});
    b.gift(18,0,-14,6,1.4,6,0xc8283c,0xf4d27a,{rail:true,bow:false}); b.fun(18,0,-7.6,5,1.4,3.4,.02,0,{m:'birch',name:'Lid ramp'}); b.fun(18,0,-20.4,5,1.4,3.4,.02,0,{m:'birch',ry:PI,name:'Lid ramp'}); b.gift(27,0,-28,5,3.6,5,0x2f7f5a,0xe8e8f0); b.gift(22,0,-29,3.4,2.4,3.4,0x3a62a8,0xffffff,{ry:.4}); b.gift(8,0,8,4,.9,4,0x3a62a8,0xf4f4f4,{rail:true,bow:false}); b.gift(-28,0,27,5,4,5,0xe0a52c,0xc8283c,{ry:.3});
    const cane=(x,z,ry,L)=>b.at(x,0,z,ry,()=>b.piece('Candy cane',()=>{ for(let i=0;i<L*2;i++)b.tube([[-L/2+i/2,1,0],[-L/2+i/2+.5,1,0]],.19,{m:'lacquer',c:i%2?0xffffff:0xd8283c,caps:false,n:12}); for(const e of [-1,1])b.tube([[e*L/2*.9,0,0],[e*L/2*.9,.9,0]],.14,{m:'lacquer',c:0xffffff}); b.rail([[-L/2,1.19,0],[L/2,1.19,0]],{tube:false,name:'Candy cane rail'}); })); cane(6,-16,Q*.8,12); cane(6,18,.3,11);
    // tree and snowman
    b.cyl(0,0,-46,2,8,{m:'walnut'}); for(let i=0;i<5;i++)b.lathe(0,5+i*5.4,-46,[[13-i*2.5,0],[12.4-i*2.5,.5],[3.4-i*.5,8.4]],{m:'turf',c:0x5c8a6a,solid:false,n:26}); for(let i=0;i<70;i++){const k=i/70,t=i*2.4,r=12.4*(1-k)+.4;b.bulb(Math.cos(t)*r,5.6+k*27,-46+Math.sin(t)*r,.28,[0xffc85a,0xff5a4a,0x6ab8ff,0x9aff8a][i%4],5);}
    b.ell(27,2.6,27,3,2.8,3,{m:'snow',solid:true}); b.ell(27,6.4,27,2.1,2,2.1,{m:'snow'}); b.ell(27,9.2,27,1.5,1.45,1.5,{m:'snow'}); b.tube([[27,9.2,25.7],[27,9.1,24.2]],[.24,.03],{m:'lacquer',c:0xff8a2a}); for(const s of [-1,1])b.ell(27+s*.5,9.7,25.7,.16,.16,.1,{m:'lacquer',c:0x111111,n:10}); b.lathe(27,8,27,[[1.7,0],[1.8,.3],[1.6,.6]],{m:'knit',c:0xc8283c,solid:false});
    for(let i=0;i<40;i++){const t=i/39;b.bulb(-33+t*66,6.6-Math.abs(Math.sin(t*PI*5))*1.5,33,.2,[0xffc85a,0xff5a4a,0x6ab8ff][i%3],4);b.bulb(-34,6.6-Math.abs(Math.sin(t*PI*5))*1.5,-33+t*66,.2,[0xffc85a,0x9aff8a,0x6ab8ff][i%3],4);} for(let i=0;i<=5;i++){b.tube([[-33+i*13.2,0,33],[-33+i*13.2,7,33]],.18,{m:'walnut'});b.tube([[-34,0,-33+i*13.2],[-34,7,-33+i*13.2]],.18,{m:'walnut'});}
    b.poly([b.P(-60,0,-60),b.P(60,0,-60),b.P(60,14,-60),b.P(-60,14,-60)],b.D(0,0,1),{m:'attic',c:0x7f8aa8,solid:false,rot:1});
    b.start(-17.5,0,10,PI); b.cams=[[-17,9,18],[8,8,0],[20,9,-2],[10,7,24]]; } },

{ id:'playground', wx:{show:1,leaf:[0xd87a3a,0xe8b83a,0xa85a2a],a:{rain:0,wet:0,wind:[4,1],shade:.7,cloud:.7}}, name:'The playground', where:'Across the road, just before dark', kind:'career', need:18, time:120, hue:'#e08a4f',
  goals:{score:18000,big:55000,combo:14000,task:'Collect the 5 lost mittens',thimble:'Find the golden thimble'}, tip:'Drop down the steel slide for free speed, then carry it into the paddling pool.',
  sky:{bg:0x3a2f55,dome:[0x2b2f66,0xe8804a,0xffc98a],fog:[0xb0765c,70,230],exp:1.02,sun:[-34,17,-18],sunC:0xffb070,sunI:4.2,hemi:[0x8f8ad0,0x7a5a3c,.8],env:[0x5a5aa0,0xf0a06a,0x5a4434],grade:[1.04,.99,.96],points:[]},
  build(b){ b.bounds=[-39.9,-33.9,39.9,33.9]; b.floor(-70,-70,70,70,-.06,[[-12,-14,12,6]],{m:'turf'}); b.grass(-46,-46,46,46,4.5,.3,{y:-.06}); b.floor(-40,-34,40,34,0,[[-12,-14,12,6]],{m:'rubber',c:0xb8674a}); 
    b.bowl(0,-3.6,-4,6.2,4.2,4,3.6,{m:'enamel',c:0x6fc3e0,frame:[12,10],md:'concrete',name:'Paddling pool',lip:'Pool edge',cm:'concrete',kind:'stone'}); for(const [x,z] of [[-3,-5],[3,-2],[0,-7]])b.lathe(x,-3.57,z,[[0,0],[.9,0],[.9,.01]],{m:'plastic',c:0xf6e05a,solid:false});
    for(const [x,z,w,d] of [[-40,0,1.2,68],[40,0,1.2,68],[0,-34,80,1.2],[0,34,80,1.2]])b.box(x,0,z,w,1.0,d,{m:'walnut',c:0xd8b898,rail:w>d?'x':'z',name:'Log border'}); for(const s of [-1,1])for(let i=0;i<20;i++){b.tube([[-60+i*6.3,0,s*52],[-60+i*6.3,10,s*52]],.2,{m:'enamel',c:0x2f5a48});} for(const s of [-1,1])b.tube([[-60,9,s*52],[60,9,s*52]],.2,{m:'enamel',c:0x2f5a48});
    // climbing frame deck and slide
    b.box(-27,0,-24,12,6,10,{m:'birch',rail:true,name:'Climbing frame'}); b.fun(-27,0,-6.6,7,6,12.3,.1,0,{m:'birch',name:'Climbing ramp'}); b.chute([[-21.2,6.02,-24],[-17,5.2,-24.4],[-10,1.6,-25],[-4,.12,-25.4],[2,.06,-25.6]],{w:1.8,r:1.1,a:1.2,m:'steel',name:'Steel slide',lip:'Slide rail'}); for(const s of [-1,1])b.tube([[-27+s*5.6,6,-28.6],[-27+s*5.6,14,-28.6]],.4,{m:'enamel',c:0xe0503a}); b.lathe(-27,14,-24,[[8.4,0],[0,5]],{m:'canvas',c:0xe0503a,solid:false,n:4});
    // sandpit
    b.box(25,.0,22,18,.05,14,{m:'sand',bevel:0,solid:false}); for(const [x,z,w,d] of [[25,14.6,20,1.2],[25,29.4,20,1.2],[15.4,22,1.2,14],[34.6,22,1.2,14]])b.box(x,0,z,w,.8,d,{m:'walnut',c:0xd8b898,rail:w>d?'x':'z',name:'Sandpit edge'}); b.lathe(27,0,23,[[2.3,0],[1.5,1.05],[1.3,1.15],[0,1.15]],{m:'sand',ch:1.1,cr:1.5}); b.lathe(22,0,24,[[1,0],[1.4,2.4],[1.5,2.4],[1.35,2.2]],{m:'plastic',c:0xe0445a});
    // seesaw, tyre, monkey bars, quarter pipes
    b.fun(24,0,-6,3,1.6,7,.4,7,{m:'enamel',c:0xf0c030,cs:0x3a78b8,name:'Seesaw',rail:true,railName:'Seesaw edge',ry:Q*0}); b.quarter(35.4,0,-10,34,4.2,{ry:W,m:'birch',deck:1.2,name:'Skate wall'}); b.quarter(-35.4,0,14,30,4.2,{ry:E,m:'birch',deck:1.2,name:'Skate wall'}); b.quarter(-6,0,29.4,30,3.8,{ry:S,m:'concrete',deck:1.2,name:'Flower bed'});
    b.rail([[-22,1.1,12],[-14,1.1,16],[-6,1.1,16],[2,1.1,12],[8,1.1,12]],{m:'enamel',c:0xe0503a,r:.12,name:'Monkey bar'}); b.rail([[14,1.6,-18],[14,1.6,-30]],{m:'enamel',c:0x3a78b8,r:.12,name:'Swing pole'}); b.spine(6,0,20,8,2.6,{ry:Q,m:'rubber',c:0x54a878,name:'Half tyre',lip:'Tyre tread',cm:'rubber',cc:0x222222}); b.box(-20,0,2,3,.8,10,{m:'concrete',rail:'z',name:'Kerb bench'});
    for(let i=0;i<18;i++){const a=i/18*2*PI,r=74+((i*7)%5)*6;b.lathe(Math.cos(a)*r,-2,Math.sin(a)*r,[[1.6,0],[1.3,12],[9,16],[12,26],[8,38],[0,44]],{m:'turf',c:0x4a4a38,solid:false,n:14});}
    b.item('button',0,-1.4,-4); b.item('button',-27,8,-24); b.item('button',38,6.6,-10); b.item('button',24,3.2,-13.4); b.item('button',6,4.4,20); b.item('thimble',-10,4.0,-25);
    [[-6,2.5,16],[14,2.8,-24],[27,2.5,23],[-38,6.4,14],[-20,2,2]].forEach(p=>b.item('task',...p,{m:'mitten'}));
    b.gap('Seesaw hop',400,[21,-13,27,-5],[21,-28,27,-15]); b.gap('Frame drop',500,[-34,-30,-20,-18],[-20,-18,-10,2]); b.start(-18,0,8,PI*.75); b.start(16,0,6,-PI*.75); b.cams=[[-18,8,6],[18,9,-14],[4,8,10],[24,7,8]]; } },

{ id:'sewing', name:'The sewing room', where:'Where you were made, 3 am', kind:'career', need:22, time:120, hue:'#8c5bd0',
  goals:{score:25000,big:80000,combo:20000,task:'Collect the 5 bobbins',thimble:'Find the golden thimble'}, tip:'The tape measure runs almost the length of the table. Grind all of it.',
  sky:{bg:0x140f1c,fog:[0x241a30,55,150],exp:1.1,sun:[14,30,-12],sunC:0xffeccc,sunI:3.9,hemi:[0xa8a4c8,0x5a4c42,.7],env:[0x8a84ac,0x9a8268,0x30283a],grade:[1.02,.99,1.0],points:[[0,18,-18,0xffd9a0,200,50],[-28,8,16,0x8fb0ff,90,36]]},
  build(b){ b.kill=-20; b.bounds=[-37.8,-27.8,37.8,27.8]; b.floor(-38,-28,38,28,0,[],{m:'walnut',c:0xf0d0b0}); b.box(0,-1.4,0,76.4,1.38,56.4,{m:'walnut',solid:false}); for(const [x,z,w,d] of [[-37.6,0,.8,56],[37.6,0,.8,56],[0,-27.6,76,.8],[0,27.6,76,.8]])b.box(x,0,z,w,.9,d,{m:'walnut',rail:w>d?'x':'z',name:'Table edge'});
    b.at(0,0,0,0,()=>{ b.walls(-70,-50,70,60,-30,70,{m:'paper',c:0x8c9ab0,solid:false}); b.floor(-70,-50,70,60,-30,[],{m:'oak',solid:false}); }); b.box(-6,.0,3,30,.03,20,{m:'rubber',c:0x2f7a60,bevel:0,solid:false}); for(let i=0;i<=15;i++)b.box(-21+i*2,.028,3,.05,.012,20,{m:'plastic',c:0xd8f0e0,bevel:0,solid:false}); for(let i=0;i<=10;i++)b.box(-6,.028,-7+i*2,30,.012,.05,{m:'plastic',c:0xd8f0e0,bevel:0,solid:false});
    // sewing machine: base, pillar, arm, needle
    b.box(8,0,-19,26,1.4,8,{m:'lacquer',c:0x1c2d3a,bevel:.4,rail:'x',name:'Machine bed'}); b.box(18,1.4,-19,6,12,6.4,{m:'lacquer',c:0x1c2d3a,bevel:.9}); b.box(6,9.4,-19,20,5,5.2,{m:'lacquer',c:0x1c2d3a,bevel:1.2,under:true}); b.box(-3,3.2,-19,3.2,7,3.6,{m:'lacquer',c:0x1c2d3a,bevel:.5,under:true}); b.tube([[-3,1.4,-19],[-3,3.4,-19]],.1,{m:'steel'}); b.box(6,10.6,-16.38,14,1.8,.06,{m:'gold',bevel:0,solid:false}); b.lathe(21,7.6,-15.6,[[0,0],[.1,0]],{m:'brass',solid:false}); b.cyl(4,14.4,-19,.9,2.4,{m:'canvas',c:0xe0445a,solid:false});
    b.fun(-8.4,0,-19,7,1.4,4,.1,0,{m:'birch',ry:-Q,name:'Pattern ramp'}); b.fun(8,0,-11.4,8,1.4,3.6,.1,0,{m:'birch',name:'Pattern ramp'});
    // quilt pipes
    b.quarter(-31.2,0,0,42,4.6,{ry:E,m:'cord',c:0xc24a6a,cs:0x8f3450,deck:1.4,name:'Folded quilt',lip:'Quilt hem',cm:'felt',cc:0xf4d27a}); b.quarter(31.2,0,4,40,4.6,{ry:W,m:'cord',c:0x4a78b8,cs:0x34568a,deck:1.4,name:'Folded denim',lip:'Denim hem',cm:'felt',cc:0xf4d27a}); b.quarter(4,0,22.4,34,4.2,{ry:S,m:'cord',c:0x4f9d73,cs:0x3a7857,deck:.6,name:'Bolt of cloth',lip:'Cloth edge',cm:'felt',cc:0xf4d27a});
    // tape measure rail
    const tm=[];for(let i=0;i<=30;i++){const t=i/30;tm.push([-24+t*44,.95+Math.sin(t*PI)*.5,8+Math.sin(t*PI*2)*5]);} b.rail(tm,{tube:false,name:'Tape measure',tag:'tape'}); for(let i=0;i<30;i++){const p=tm[i],q=tm[i+1];const ry=Math.atan2(q[0]-p[0],q[2]-p[2]);b.at((p[0]+q[0])/2,(p[1]+q[1])/2-.08,(p[2]+q[2])/2,ry,()=>b.box(0,0,0,.9,.07,Math.hypot(q[0]-p[0],q[2]-p[2])+.06,{m:'canvas',c:i%2?0xffd23f:0xf6e08a,bevel:0,solid:false,under:true}));} for(const i of [2,10,20,28])b.spool(tm[i][0],0,tm[i][2],.9,tm[i][1]-.08,[0xe0445a,0x3a78b8,0x54a878,0xf0a030][i%4],{rail:false});
    // spools, pin cushion, buttons, fabric rolls
    b.spool(-20,0,-20,2.4,1.25,0xe0a030,{}); b.spool(-15,0,-22,1.8,2.3,0x3a78b8,{}); b.spool(26,0,-22,2.6,1.6,0x54a878,{}); b.lathe(-26,0,-24,[[0,0],[2.6,0],[3.4,1.4],[2.6,2.8],[0,3.1]],{m:'felt',c:0xd8323f,ch:2.6,cr:3}); for(let i=0;i<9;i++){const t=i*2.4,r=.4+i*.2;b.tube([[-26+Math.cos(t)*r,2.6,-24+Math.sin(t)*r],[-26+Math.cos(t)*r*1.7,4.6,-24+Math.sin(t)*r*1.7]],.04,{m:'steel'});b.ell(-26+Math.cos(t)*r*1.7,4.7,-24+Math.sin(t)*r*1.7,.2,.2,.2,{m:'lacquer',c:[0xffffff,0x3a78b8,0xffd23f][i%3],n:10});}
    for(const [x,z,r,c] of [[-12,-6,2.4,0x3fb0a0],[18,-2,2.8,0xe8704a],[-4,16,2,0xf0c040]])b.piece('Button pad',()=>{ b.cyl(x,0,z,r,.42,{m:'lacquer',c,bevel:.14,rail:'Button rim',n:36}); for(const [a,q] of [[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])b.lathe(x+a,.425,z+q,[[0,0],[.2,0]],{m:'plastic',c:0x111111,solid:false,n:12}); });
    b.spine(8,0,-3.4,9,2.6,{m:'cord',c:0xf0b83a,name:'Fabric roll',lip:'Fabric roll'}); b.pencil([22,1.1,-14],[27,1.1,10],{c:0xf4f4f4,name:'Tailor chalk pencil'});
    b.lathe(-34,0,-22,[[2,0],[2,.4],[.4,.8],[.4,11]],{m:'brass',cr:1}); b.lathe(-34,10,-22,[[4,0],[1.6,4]],{m:'canvas',c:0xffe2b0,solid:false}); b.bulb(-34,11,-22,.8,0xffd9a0,7);
    b.item('button',4,2.8,13); b.item('button',8,4.6,-3.4); b.item('button',-35,6.8,0); b.item('button',-20,2.6,-20); b.item('button',35,7,4); b.item('thimble',8,3.4,-19);
    [[-12,2,-6],[26,3.1,-22],[24.5,2.7,-2],[4,6.4,26],[-15,3.6,-22]].forEach(p=>b.item('task',...p,{m:'bobbin'}));
    b.gap('Under the needle',700,[-12,-24,-5,-14],[-3,-24,12,-14]); b.gap('Fabric roll hop',500,[2,-3.2,14,4],[2,-13,14,-3.6]); b.start(-18,0,-4,Q); b.start(20,0,6,-Q); b.cams=[[-22,9,12],[20,10,-8],[0,8,16],[-6,7,-14]]; } },

{ id:'hall', name:'The concert hall', where:'Town, long after the encore', kind:'comp', need:26, time:60, hue:'#d8a23a', comp:'The Grand Finale', par:42000,
  tip:'Every piano key plays its note when you roll over it. The judges have ears.',
  sky:{bg:0x0d0806,fog:[0x1c1210,55,150],exp:1.15,sun:[4,34,16],sunC:0xffe9c8,sunI:4.2,hemi:[0xc89a70,0x3a2018,.45],env:[0xd8a878,0x6a3a28,0x1c100c],grade:[1.03,.99,.95],points:[[-22,14,6,0xff9a5a,140,44],[22,14,6,0xffb36a,140,44]]},
  build(b){ b.bounds=[-35.8,-25.8,35.8,21.8]; b.floor(-36,-26,36,22,0,[],{m:'oak',c:0xe8b088}); b.kill=-14; const KH=3; // keyboard terrace
    b.fun(0,0,-7,44,KH,7,.01,0,{m:'lacquer',c:0x101014,name:'Key slip'}); b.piece('Keyboard',()=>{ b.surf=9; const n=36,w=44/n; for(let i=0;i<n;i++){ const x=-22+w*(i+.5); b.box(x,KH-.3,-17.5,w-.05,.3,7,{m:'porcelain',c:0xfffaf0,bevel:.04,solid:false}); if(![2,6].includes(i%7))b.box(x+w/2,KH-.05,-18.8,w*.52,.1,4.4,{m:'lacquer',c:0x0c0c0e,bevel:.03,solid:false}); } {const q=y=>[b.P(-22,y,-14),b.P(22,y,-14),b.P(22,y,-21),b.P(-22,y,-21)]; b.cpoly(q(KH),b.D(0,1,0),9); b.poly(q(KH-.2),b.D(0,1,0),{m:'lacquer',c:0x0c0c0e,solid:false});} b.surf=0; });
    b.keys={x0:-22,x1:22,n:36}; b.quarter(0,KH,-19.6,44,3.6,{ry:N,m:'lacquer',c:0x111116,deck:2.6,name:'Fallboard',lip:'Fallboard',cm:'brass'}); for(const s of [-1,1]){b.box(s*23.6,0,-19,3.2,7,12,{m:'lacquer',c:0x111116,bevel:.6,rail:'z',name:'Piano cheek'});} b.box(0,KH+1.4,-23.18,10,.7,.04,{m:'gold',bevel:0,solid:false}); b.poly([b.P(-24,9,-25.6),b.P(24,9,-25.6),b.P(24,24,-31),b.P(-24,24,-31)],b.D(0,.34,.94),{m:'lacquer',c:0x111116,solid:false});
    b.quarter(-30.6,0,2,30,4.4,{ry:E,m:'cord',c:0xa82436,cs:0x741826,deck:1,name:'Velvet curtain',lip:'Gold cord',cm:'gold'}); b.quarter(30.6,0,2,30,4.4,{ry:W,m:'cord',c:0xa82436,cs:0x741826,deck:1,name:'Velvet curtain',lip:'Gold cord',cm:'gold'}); b.quarter(0,0,17,40,4,{ry:S,m:'walnut',deck:1,name:'Stage lip',lip:'Footlight rail',cm:'brass'});
    b.fun(0,0,5.4,9,1.4,3.8,4,3.8,{m:'walnut',c:0xf0c8a0,ry:Q,name:'Conductor box',rail:true,railName:'Podium edge'}); b.rail([[-20,1.1,0],[-10,1.1,3]],{m:'gold',r:.1,name:'Trombone slide'}); b.rail([[20,1.1,0],[10,1.1,3]],{m:'gold',r:.1,name:'Trombone slide'}); b.pencil([-7,1.0,12],[7,1.0,12],{c:0xf4f0e6,name:'Baton',r:.12}); b.cyl(-19,0,10,3,1.2,{m:'enamel',c:0xc8383f,rail:'Drum rim',n:36}); b.cyl(19,0,10,3,1.2,{m:'enamel',c:0x2f5f9a,rail:'Drum rim',n:36});
    // auditorium
    for(let r=0;r<6;r++)for(let i=0;i<14;i++){ const x=-32+i*4.9,y=-9+r*2.6,z=34+r*6; b.box(x,y,z,4,4.6,1,{m:'cord',c:0x8c1f30,bevel:.4,solid:false}); b.box(x,y,z-1.8,4,1.4,3,{m:'cord',c:0x9a2838,bevel:.4,solid:false}); } b.poly([b.P(-70,-10,24),b.P(70,-10,24),b.P(70,10,80),b.P(-70,10,80)],b.D(0,.94,-.33),{m:'felt',c:0x4a1c22,solid:false}); b.walls(-60,-34,60,84,-10,60,{m:'walnut',c:0xb08070,solid:false});
    for(const s of [-1,1]){ for(let i=0;i<8;i++)b.ell(s*(38+i*1.2),14,-24+i*.4,1.1,26,1.1,{m:'cord',c:0x8c1f30,n:12}); for(let i=0;i<4;i++){b.bulb(s*58,6+i*7,20,.7,0xffc27a,6);} } for(const x of [-20,0,20])b.shaft(x*1.4,34,26,x*.6,0,0,.8,7,0xffe2b0,.05); for(let i=0;i<16;i++)b.bulb(-30+i*4,.3,21.6,.25,0xffd9a0,5);
    b.start(0,0,-2,PI); b.cams=[[-20,8,8],[20,8,8],[0,10,14],[0,6,-6]]; } }
];
