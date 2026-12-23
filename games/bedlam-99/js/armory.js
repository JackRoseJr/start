/* The armoury: 500 more things to swing. Two hundred real objects, each built from parts, and three hundred nastier versions of them. */
'use strict';
const ARMORY={ids:[],base:0,spec:0};
(()=>{
const MC={W:['#9a6b3a',.8],D:['#4a2e1a',.75],S:['#aeb4b8',.3,.9],I:['#26262a',.55,.6],G:['#d9a92a',.25,.95],R:['#c0261c',.45,.15],B:['#2458a8',.45,.15],N:['#2f7a3a',.5,.1],Y:['#e8b820',.5,.1],K:['#151517',.85],P:['#e07aa8',.6],O:['#e8701a',.55],V:['#ece8de',.55],T:['#a8794a',.85],C:['#9a5a30',.5,.7],Z:['#6a6e74',.6,.1],M:['#e2d8bc',.7],U:['#5b2d8c',.5,.1],E:['#8fd0a0',.7],L:['#a8d8e0',.05,.1],Q:['#f4e2b0',.4]},mats=new Map();
const mt=k=>{let m=mats.get(k);if(!m){const c=MC[k];m=std(c[0],c[1],c[2]||0);if(k==='L'){m.transparent=true;m.opacity=.55}mats.set(k,m)}return m};
/* part list: h handle, c cylinder, b box, s ball, t ring, k cone; then size, colour, place, turn */
function build(g,P,gold){let pn=0;for(const q of P.split(';')){pn++;const a=q.trim().split(' '),t=a[0],n=[],o={to:g};let m='W';for(const x of a.slice(1)){if(/^[A-Z]$/.test(x))m=x;else if(/^[xyz]-?[\d.]+$/.test(x))o['r'+x[0]]=+x.slice(1);else n.push(+x)}const M=gold?mt('G'):mt(m);let e;
  if(t==='h')e=World.cyl(n[1]||.017,n[0],M,0,-.5+n[0]/2,0,{...o,n:9});
  else if(t==='c')e=World.cyl(n[0],n[1],M,n[2]||0,n[3]||0,n[4]||0,{...o,n:n[0]>.06?20:9,r2:n[5]});
  else if(t==='b')e=World.box(n[0],n[1],n[2],M,n[3]||0,n[4]||0,n[5]||0,o);
  else if(t==='s'){e=World.add(new THREE.SphereGeometry(n[0],16,11),M,n[1]||0,n[2]||0,n[3]||0,o);if(n[4])e.scale.y=n[4];if(n[5])e.scale.z=n[5]}
  else if(t==='t')e=World.add(new THREE.TorusGeometry(n[0],n[1],7,22),M,n[2]||0,n[3]||0,n[4]||0,o);
  else if(t==='k')e=World.add(new THREE.ConeGeometry(n[0],n[1],10),M,n[2]||0,n[3]||0,n[4]||0,o);if(e)e.castShadow=pn<3}}
/* name | L long, T two hands | damage | hits | what it does | parts */
const LIST=`shovel|L|11|9|clang|h .95 W;b .21 .27 .015 S 0 .56 0 x.12;b .13 .02 .03 W 0 -.5 0
garden spade|L|10|9|clang|h .85 D;b .16 .26 .016 N 0 .47 0;b .13 .025 .03 D 0 -.5 0
snow shovel|L|9|5|crack|h .9 W;b .44 .32 .02 B 0 .55 .03 x.2;b .46 .02 .025 S 0 .72 .06
coal shovel|L|11|12|clang|h .6 D .02;b .3 .3 .02 I 0 .26 0;b .02 .28 .06 I .15 .26 .03;b .02 .28 .06 I -.15 .26 .03
pitchfork|L|13|8|metal|h 1.0 W;b .2 .02 .02 I 0 .52 0;c .007 .26 I -.09 .65 0;c .007 .26 I -.03 .65 0;c .007 .26 I .03 .65 0;c .007 .26 I .09 .65 0
garden rake|L|10|7|clang|h 1.05 W;b .38 .03 .02 R 0 .56 0;b .36 .012 .07 I 0 .56 .04;b .02 .012 .12 I -.17 .56 .06;b .02 .012 .12 I 0 .56 .06;b .02 .012 .12 I .17 .56 .06
leaf rake|L|7|4|crack|h .95 W;b .02 .3 .008 N 0 .58 0;b .02 .3 .008 N .06 .57 0 z-.25;b .02 .3 .008 N -.06 .57 0 z.25;b .02 .3 .008 N .12 .54 0 z-.5;b .02 .3 .008 N -.12 .54 0 z.5
hoe|L|10|8|clang|h 1.0 W;b .18 .015 .12 S 0 .5 .07
hay scythe|L|14|7|metal|h 1.15 D .02;c .014 .16 D .08 -.05 0 z1.57;b .5 .05 .008 S .26 .62 0 z-.25;b .2 .035 .008 S .56 .5 0 z-.75
pickaxe|L|14|14|heavy|h .9 W .021;b .3 .045 .045 I .1 .42 0 z-.18;b .3 .045 .045 I -.1 .42 0 z.18;k .024 .16 I .3 .36 0 z-1.75;k .024 .16 I -.3 .36 0 z1.75
mattock|L|13|14|heavy|h .85 W .021;b .24 .05 .04 I .09 .36 0;b .1 .02 .14 I -.13 .36 0
fire axe|L|15|12|heavy|h .9 R .02;b .17 .2 .035 S .1 .36 0;k .035 .16 S -.1 .36 0 z1.57;b .06 .22 .012 V .19 .36 0
hatchet|L|11|12|metal|h .45 W .018;b .12 .12 .025 I .06 -.08 0
splitting maul|L|15|14|heavy|h .9 Y .021;b .2 .09 .07 I .03 .38 0;b .1 .12 .03 S .15 .38 0
claw hammer|L|10|20|heavy|h .42 O .018;c .025 .1 S .05 -.06 0 z1.57;b .1 .02 .03 S -.05 -.05 0 z.3
rubber mallet|L|7|20|soft|h .42 W .018;c .055 .14 K 0 -.04 0 z1.57
sculptor's mallet|L|9|12|crack|h .3 D .02;c .06 .2 W 0 -.1 0 .075
crowbar|L|13|99|metal|c .014 .85 B 0 0 0;c .014 .12 B .04 .46 0 z-.9;b .05 .05 .012 B .1 .47 0 z-1.4;b .05 .06 .01 B 0 -.45 0
pipe wrench|L|13|99|heavy|h .62 R .022;b .07 .16 .04 S .02 .18 0;b .1 .05 .04 S .05 .27 0;b .09 .04 .04 S .05 .12 0
monkey wrench|L|11|99|metal|h .5 S .016;b .05 .14 .025 S 0 .05 0;b .13 .04 .03 S .04 .13 0;b .1 .035 .03 S .04 .03 0
tire iron|L|12|99|metal|c .012 .62 S 0 -.15 0;c .02 .06 S 0 .17 0;c .012 .14 S .05 .2 0 z-1.1
cross lug wrench|L|12|99|metal|c .012 .6 S 0 -.12 0;c .012 .6 S 0 -.02 0 z1.57;c .02 .05 S .3 -.02 0 z1.57;c .02 .05 S -.3 -.02 0 z1.57;c .02 .05 S 0 .2 0
bolt cutters|L|12|30|metal|c .015 .6 R -.05 -.15 0 z-.1;c .015 .6 R .05 -.15 0 z.1;b .1 .08 .03 S 0 .18 0;b .03 .1 .025 S -.03 .26 0;b .03 .1 .025 S .03 .26 0
hand saw|L|9|6|metal|b .03 .1 .11 W 0 -.38 0;b .006 .55 .13 S 0 -.05 .02 x.06
hacksaw|L|9|6|metal|h .16 O .018;b .015 .02 .1 I 0 -.32 .04;b .012 .36 .015 I 0 -.14 .1;b .015 .02 .1 I 0 .04 .05;b .004 .36 .012 S 0 -.14 0
spirit level|L|8|8|clang|b .05 .85 .025 Y 0 -.05 0;b .055 .06 .03 E 0 -.05 0;b .055 .03 .03 K 0 .37 0;b .055 .03 .03 K 0 -.47 0
drafting T-square|L|6|3|crack|b .05 .85 .008 W 0 -.05 0;b .32 .06 .012 D 0 .38 0
paint roller|L|6|6|soft|h .3 Y .018;c .007 .16 S 0 -.12 0;c .007 .12 S .06 -.04 0 z1.57;c .035 .24 V .02 0 0 z1.57
giant paintbrush|L|7|6|soft|h .45 R .024;b .16 .1 .035 S 0 .02 0;b .15 .16 .03 T 0 .14 0;b .14 .06 .028 B 0 .24 0
masonry trowel|L|9|12|metal|h .16 W .02;c .008 .1 S 0 -.3 0;b .13 .2 .008 S 0 -.16 0;b .09 .09 .008 S 0 -.06 0 z.785
toilet plunger|L|6|9|soft|h .55 W;c .085 .1 R 0 .08 0 .045
toilet brush|L|5|6|soft|h .4 V .011;c .045 .1 V 0 -.05 0
straw broom|L|6|4|crack|h .95 W;c .05 .28 T 0 .55 0 .11;c .055 .02 R 0 .47 0
push broom|L|7|5|crack|h 1.0 W;b .42 .04 .07 D 0 .52 0;b .4 .06 .06 K 0 .57 0
window squeegee|L|6|8|clang|h .6 S .012;b .36 .03 .02 Y 0 .12 0;b .36 .02 .006 K 0 .145 0
feather duster|L|3|9|soft|h .4 D .012;s .09 P 0 .02 0 1.7;s .07 P .04 .1 0 1.3
carpet beater|L|7|6|crack|h .45 T .012;t .1 .009 T 0 .06 0;t .06 .009 T .05 .1 0;t .06 .009 T -.05 .1 0;t .06 .009 T 0 .17 0
vacuum wand|L|8|6|clang|c .02 .85 S 0 -.05 0;b .28 .05 .08 I 0 .4 .02;c .026 .15 K 0 -.45 0
mop bucket|T|9|9|clang|c .16 .28 Y 0 0 0 .19;t .19 .012 Y 0 .14 0 x1.57;b .1 .12 .18 Z .12 .16 0
paint can|T|9|6|clang|c .1 .22 S 0 0 0;t .1 .008 S 0 .11 0 x1.57;c .095 .01 R 0 .112 0;t .1 .004 S 0 .13 0
toolbox|T|13|20|heavy|b .44 .2 .2 R 0 0 0;b .46 .02 .22 I 0 .1 0;b .16 .03 .03 S 0 .15 0;b .02 .05 .03 S .07 .12 0;b .02 .05 .03 S -.07 .12 0
cable reel|T|9|9|crack|c .17 .025 O 0 0 .06 x1.57;c .17 .025 O 0 0 -.06 x1.57;c .12 .1 K 0 0 0 x1.57
power drill|L|10|9|metal|b .05 .16 .06 Y 0 -.36 0;c .035 .2 Y 0 -.24 .04 x1.57;c .02 .06 I 0 -.24 .16 x1.57;c .006 .1 S 0 -.24 .23 x1.57
leaf blower|T|10|8|clang|b .2 .2 .26 O 0 0 -.05;c .045 .5 K 0 -.03 .32 x1.57 .035;b .03 .04 .18 K 0 .14 -.04
hedge clippers|L|11|10|metal|c .017 .34 G -.07 -.33 0 z-.2;c .017 .34 G .07 -.33 0 z.2;b .035 .42 .01 S -.015 .06 0 z.05;b .035 .42 .01 S .015 .06 0 z-.05
watering can|T|8|7|clang|c .11 .22 N 0 0 0;c .02 .26 N .18 .04 0 z-.8;c .05 .02 N .28 .14 0 z-.8;t .09 .01 N -.1 .05 0
garden gnome|T|11|2|glass|c .09 .2 B 0 -.08 0 .06;s .065 Q 0 .06 0;k .07 .18 R 0 .18 0;s .05 V 0 .03 .04 1.4
flower pot|T|10|1|glass|c .08 .18 C 0 -.05 0 .11;c .12 .03 C 0 .05 0;s .1 N 0 .14 0;s .03 R .04 .23 .03;s .03 Y -.05 .21 .02;s .03 P 0 .22 -.06
plastic flamingo|L|6|5|soft|c .007 .5 S 0 -.3 0;s .1 P 0 .02 0 .8 1.4;c .018 .2 P 0 .14 .1 x-.3;s .04 P 0 .26 .1;k .015 .06 K 0 .25 .15 x1.8
mailbox|L|13|6|clang|h .85 W .03;b .17 .13 .34 B 0 .42 0;c .085 .34 B 0 .48 0 x1.57;b .01 .1 .03 R .095 .55 .05
street name sign|L|10|7|clang|c .016 1.05 S 0 -.1 0;b .46 .11 .012 N 0 .42 0;b .012 .1 .4 N 0 .54 0
parking meter|L|14|10|heavy|c .025 .85 Z 0 -.12 0;b .13 .16 .1 Z 0 .38 0;c .065 .1 Z 0 .46 0 x1.57;b .09 .05 .01 L 0 .44 .052
traffic cone|T|6|9|soft|k .13 .44 O 0 .05 0;b .3 .03 .3 O 0 -.17 0;c .085 .06 V 0 .02 0 .068
crossing guard paddle|L|8|6|crack|h .5 W .015;c .16 .012 R 0 .12 0 x1.57;b .22 .05 .016 V 0 .12 0
one-way sign|L|9|7|clang|c .015 1.05 S 0 -.12 0;b .52 .18 .01 K 0 .42 0;b .32 .04 .013 V -.04 .42 0;k .06 .1 V .17 .42 0 z-1.57
license plate|T|6|9|clang|b .32 .16 .006 V 0 0 0;b .2 .06 .009 B 0 0 0;b .3 .02 .008 R 0 .062 0
steering wheel|T|9|9|metal|t .19 .017 K 0 0 0;b .34 .03 .02 I 0 0 0;b .03 .18 .02 I 0 -.09 0;c .05 .03 S 0 0 0 x1.57
exhaust pipe|L|11|9|metal|c .028 .85 C 0 -.05 0;c .028 .2 C .06 .42 0 z-.6;c .033 .05 S .12 .5 0 z-.6
car muffler|T|12|9|heavy|c .1 .42 C 0 0 0 z1.57;c .025 .2 C .3 0 0 z1.57;c .025 .2 C -.3 0 0 z1.57
car bumper|L|13|9|metal|b .1 1.05 .06 S 0 0 0;b .05 .3 .08 K 0 0 .01;b .08 .08 .02 O .01 .42 .04;b .08 .08 .02 O .01 -.42 .04
car door|T|15|4|clang|b .62 .36 .06 R 0 -.05 0;b .03 .28 .04 R -.27 .26 0 z-.3;b .03 .26 .04 R .29 .25 0;b .5 .03 .04 R .04 .38 0;b .46 .24 .01 L .03 .25 0;b .1 .025 .03 S .2 .06 .04
spare tire|T|12|20|soft|t .2 .075 K 0 0 0;c .14 .06 S 0 0 0 x1.57;c .04 .08 I 0 0 0 x1.57
jerry can|T|10|12|clang|b .26 .34 .13 N 0 0 0;b .2 .03 .03 N 0 .2 0;c .025 .06 I .1 .19 0 z-.5;b .2 .2 .14 N 0 0 0
car battery|T|14|12|shock|b .26 .18 .16 K 0 0 0;b .27 .03 .17 Z 0 .09 0;c .012 .04 S .09 .12 0;c .012 .04 R -.09 .12 0
rolling pin|L|10|9|crack|c .034 .32 W 0 -.12 0;c .014 .5 D 0 -.2 0;s .02 D 0 .05 0
wok|L|10|20|clang|s .18 I 0 .05 0 1 .35;h .32 W .016
copper saucepan|L|10|20|clang|c .09 .12 C 0 -.05 0 x1.57;c .085 .01 I 0 -.05 .06 x1.57;h .34 I .012
stock pot|T|11|20|clang|c .17 .26 S 0 0 0;t .17 .008 S 0 .13 0 x1.57;b .06 .03 .03 S .2 .05 0;b .06 .03 .03 S -.2 .05 0
soup ladle|L|7|20|clang|c .009 .46 S 0 -.27 0;s .055 S 0 -.02 .03 .7
barbecue spatula|L|7|20|clang|h .2 W .016;c .007 .2 S 0 -.22 0;b .1 .14 .006 S 0 -.06 0
wire whisk|L|5|9|clang|h .18 S .015;s .055 S 0 -.2 0 1.9;t .05 .003 S 0 -.2 0;t .05 .003 S 0 -.2 0 y1.57
meat tenderizer|L|12|30|heavy|h .3 W .016;b .13 .07 .07 S 0 -.17 0;k .02 .03 S .08 -.17 0 z-1.57
pizza peel|L|8|6|crack|h .75 W;b .32 .36 .012 W 0 .42 0
baking sheet|T|7|7|clang|b .5 .34 .008 S 0 0 0;b .5 .012 .025 S 0 .17 .01;b .5 .012 .025 S 0 -.17 .01
butcher's block|T|11|9|crack|b .38 .26 .04 W 0 0 0;b .36 .03 .042 D 0 .06 0;b .36 .03 .042 D 0 -.06 0
cheese grater|T|7|12|clang|c .05 .24 S 0 0 0 .035;b .08 .02 .02 I 0 .15 0
toaster|T|11|4|shock|b .3 .19 .17 S 0 0 0;b .22 .02 .03 K 0 .09 .04;b .22 .02 .03 K 0 .09 -.04;b .02 .04 .03 K .16 .02 0;b .1 .08 .015 T 0 .13 .04
blender|T|11|2|glass|c .08 .1 I 0 -.14 0;c .055 .22 L 0 .03 0 .075;c .078 .03 K 0 .155 0;b .02 .14 .03 L .09 .04 0
tea kettle|T|9|12|clang|s .12 R 0 0 0 .85;c .04 .02 K 0 .1 0;c .016 .14 R .13 .03 0 z-.8;t .1 .009 K 0 .1 0
china teapot|T|8|1|glass|s .1 V 0 0 0 .9;s .02 B 0 .1 0;c .014 .13 V .12 .02 0 z-.7;t .05 .008 V -.12 0 0;t .098 .004 B 0 0 0 x1.57
coffee pot|T|9|1|glass|c .08 .16 L 0 0 0 .055;c .075 .08 D 0 -.04 0;c .058 .03 K 0 .09 0;b .02 .14 .03 K .1 0 0
cookie jar|T|10|1|glass|c .1 .2 V 0 0 0 .085;c .088 .03 B 0 .11 0;s .025 B 0 .14 0;c .102 .04 T 0 0 0
wine bottle|L|10|1|glass|c .036 .2 N 0 -.12 0;c .014 .12 N 0 -.28 0;c .037 .08 V 0 -.12 0
soda bottle|L|8|1|glass|c .03 .16 E 0 -.16 0;c .012 .1 E 0 -.3 0;c .031 .05 R 0 -.16 0
milk jug|T|7|2|soft|c .08 .2 V 0 0 0;c .03 .08 V 0 .13 0 .02;c .025 .02 B 0 .175 0;t .045 .01 V .08 .06 0
beer keg|T|17|20|heavy|c .18 .42 S 0 0 0;t .18 .014 S 0 .12 0 x1.57;t .18 .014 S 0 -.12 0 x1.57;c .15 .03 S 0 .22 0;c .03 .04 I 0 .24 0
ice bucket|T|9|9|ice|c .1 .22 S 0 0 0 .13;s .04 L .04 .12 0;s .04 L -.04 .12 .03;s .04 L 0 .12 -.05
lunch box|T|7|9|clang|b .26 .18 .1 R 0 0 0;c .05 .26 R 0 .09 0 z1.57;b .1 .02 .02 K 0 .16 0;b .18 .1 .102 Y 0 -.02 0
colander|T|7|15|clang|s .17 S 0 0 0 .6;c .05 .03 S 0 -.1 0;b .06 .02 .03 S .19 .03 0;b .06 .02 .03 S -.19 .03 0
trash can lid|T|9|15|clang|c .24 .03 S 0 0 0 x1.57 .2;t .24 .012 S 0 0 0;b .1 .03 .03 S 0 0 .03
large pizza|T|4|1|food|c .22 .02 T 0 0 0 x1.57;c .195 .022 R 0 0 .002 x1.57;c .03 .026 C .08 .06 .004 x1.57;c .03 .026 C -.09 .02 .004 x1.57;c .03 .026 C .01 -.1 .004 x1.57
stale baguette|L|6|3|crack|c .036 .62 T 0 -.15 0;b .05 .01 .01 Q 0 0 .035 z.5;b .05 .01 .01 Q 0 -.12 .035 z.5;b .05 .01 .01 Q 0 .1 .035 z.5
holiday ham|L|11|5|food|s .12 P 0 0 0 1.25;c .02 .16 M 0 -.22 0;s .03 M 0 -.3 0
salami|L|7|5|food|c .035 .5 C 0 -.18 0;t .035 .004 V 0 -.05 0 x1.57;t .035 .004 V 0 -.2 0 x1.57
frozen turkey|T|13|4|ice|s .17 V 0 0 0 .85 1.2;c .035 .14 V .1 .05 .16 x1.1;c .035 .14 V -.1 .05 .16 x1.1;s .03 V .1 .09 .22;s .03 V -.1 .09 .22
lobster|T|7|2|food|b .08 .24 .05 R 0 0 0;b .05 .14 .03 R 0 -.18 0;s .05 R .12 .14 0 1.5;s .05 R -.12 .14 0 1.5;c .012 .14 R .08 .06 0 z-.8;c .012 .14 R -.08 .06 0 z.8
watermelon|T|10|1|food|s .15 N 0 0 0 1 1.35;t .15 .008 E 0 0 0;t .14 .006 E .05 0 0;t .14 .006 E -.05 0 0
pineapple|T|9|2|food|s .085 Y 0 0 0 1.4;k .04 .14 N 0 .17 0;k .02 .12 N .03 .16 0 z-.5;k .02 .12 N -.03 .16 0 z.5
cabbage|T|5|3|food|s .11 E 0 0 0;s .085 N .05 .03 .03;s .085 N -.05 .02 -.03
corn on the cob|L|5|3|food|c .035 .26 Y 0 -.2 0 .025;c .02 .12 N 0 -.38 0;k .03 .16 N .03 -.32 0 z2.8
novelty carrot|L|5|4|soft|k .07 .7 O 0 -.05 0 x3.14;k .02 .16 N 0 .36 0;k .02 .14 N .03 .35 0 z-.4;k .02 .14 N -.03 .35 0 z.4
wedding cake|T|6|1|food|c .2 .11 V 0 -.1 0;c .14 .1 V 0 0 0;c .085 .09 V 0 .1 0;t .2 .01 P 0 -.15 0 x1.57;t .14 .009 P 0 -.045 0 x1.57;b .02 .06 .02 K .015 .175 0;b .02 .06 .02 V -.015 .175 0
cream pie|T|4|1|food|c .14 .05 S 0 0 0 x1.57 .11;s .12 V 0 0 .03 1 .5;s .03 R 0 0 .1
giant candy cane|L|8|3|crack|c .022 .7 V 0 -.12 0;t .08 .022 R .08 .23 0;c .0225 .06 R 0 -.35 0;c .0225 .06 R 0 -.15 0;c .0225 .06 R 0 .05 0
fruitcake|T|12|30|heavy|b .26 .1 .12 D 0 0 0;s .02 R .06 .055 .02;s .02 N -.05 .055 -.01;s .02 Y 0 .055 .03
baseball bat|L|12|9|crack|c .014 .4 W 0 -.3 0;c .02 .5 W 0 .14 0 .036;s .036 W 0 .39 0;s .022 W 0 -.5 0
aluminum bat|L|12|30|clang|c .013 .36 K 0 -.32 0;c .02 .5 S 0 .1 0 .034;s .034 S 0 .35 0
cricket bat|L|12|9|crack|c .017 .3 K 0 -.36 0;b .11 .56 .045 Q 0 .07 0
tennis racket|L|7|5|crack|h .3 K .018;t .13 .011 R 0 .12 0;b .004 .24 .003 V 0 .12 0;b .004 .22 .003 V .05 .12 0;b .004 .22 .003 V -.05 .12 0;b .24 .004 .003 V 0 .12 0;b .22 .004 .003 V 0 .17 0;b .22 .004 .003 V 0 .07 0;c .012 .14 R 0 -.1 0
badminton racket|L|5|4|crack|h .24 U .014;c .005 .22 S 0 -.16 0;t .1 .006 Y 0 .05 0;b .19 .003 .003 V 0 .05 0;b .003 .19 .003 V 0 .05 0
ping-pong paddle|L|5|9|crack|h .14 W .015;c .085 .014 R 0 -.28 0 x1.57
golf driver|L|10|8|metal|c .012 .3 K 0 -.36 0;c .007 .75 S 0 .15 0;b .11 .05 .08 I .04 .53 0
golf putter|L|9|12|metal|c .013 .28 K 0 -.36 0;c .007 .7 S 0 .1 0;b .13 .03 .035 G .02 .46 0
hockey stick|L|10|5|crack|b .03 1.0 .02 W 0 0 0;b .28 .06 .015 W .12 .52 0 z.2;b .2 .062 .017 K .15 .525 0 z.2
goalie stick|L|10|6|crack|b .03 .6 .022 R 0 -.2 0;b .09 .5 .022 V 0 .3 0;b .34 .09 .02 V .13 .56 0 z.15
lacrosse stick|L|9|7|crack|c .013 .95 S 0 -.02 0;t .1 .009 V 0 .55 0;b .17 .004 .03 V 0 .55 -.02;b .004 .17 .03 V 0 .55 -.02
pool cue|L|9|3|crack|c .009 .8 Q 0 .15 0 .006;c .014 .4 D 0 -.4 0 .01;c .0065 .015 B 0 .56 0
bowling pin|L|11|9|crack|s .06 V 0 -.05 0 1.7;c .03 .16 V 0 -.2 0 .024;s .032 V 0 -.3 0;t .028 .005 R 0 -.2 0 x1.57
bowling ball|T|16|99|heavy|s .11 U 0 0 0;s .013 K .02 .1 .03;s .013 K -.02 .1 .03;s .013 K 0 .1 -.02
kettlebell|L|16|99|heavy|s .1 I 0 -.14 0;t .05 .015 I 0 -.02 0
hex dumbbell|L|14|99|heavy|c .015 .16 S 0 -.36 0;c .06 .1 K 0 -.22 0;c .06 .1 K 0 -.5 0
weight plate|T|16|99|heavy|c .2 .04 I 0 0 0 x1.57;c .03 .045 S 0 0 0 x1.57;t .17 .008 S 0 0 .02
barbell|L|15|99|heavy|c .014 1.3 S 0 0 0;c .12 .04 I 0 .55 0;c .12 .04 I 0 -.6 0;c .08 .04 R 0 .6 0
medicine ball|T|9|99|soft|s .16 T 0 0 0;t .16 .005 K 0 0 0;t .16 .005 K 0 0 0 y1.57
boat oar|L|10|7|crack|c .018 1.0 W 0 -.1 0;b .13 .4 .02 W 0 .5 0;b .13 .08 .022 R 0 .66 0
kayak paddle|L|8|7|crack|c .014 1.0 K 0 0 0;b .13 .3 .015 Y 0 .58 0 z.1;b .13 .3 .015 Y 0 -.6 0 z.1
downhill ski|L|10|7|crack|b .08 1.3 .014 B 0 0 0;b .07 .12 .014 B 0 .69 .03 x.4;b .07 .24 .05 K 0 0 .03;b .081 .2 .015 V 0 .4 0
ski pole|L|7|7|metal|c .015 .16 K 0 -.42 0;c .007 .9 S 0 .1 0;t .05 .006 R 0 .48 0 x1.57;k .008 .06 S 0 .58 0
snowboard|T|12|6|crack|b .28 .9 .016 U 0 0 0;c .14 .016 U 0 .45 0 x1.57;c .14 .016 U 0 -.45 0 x1.57;b .12 .1 .04 K 0 .2 .02;b .12 .1 .04 K 0 -.2 .02
skateboard|T|11|7|crack|b .2 .6 .014 K 0 0 0;c .1 .014 K 0 .3 0 x1.57;c .1 .014 K 0 -.3 0 x1.57;c .025 .18 Y 0 .22 -.04 z1.57;c .025 .18 Y 0 -.22 -.04 z1.57
surfboard|T|12|4|crack|s .22 V 0 0 0 3.2 .14;b .04 1.3 .066 B 0 0 0;b .01 .14 .1 K 0 -.52 -.05
track hurdle|T|9|6|crack|b .7 .08 .02 V 0 .28 0;c .014 .56 S .3 0 0;c .014 .56 S -.3 0 0;c .014 .3 S .3 -.28 .12 x1.57;c .014 .3 S -.3 -.28 .12 x1.57
trophy cup|L|12|9|clang|c .06 .16 G 0 -.02 0 .1;c .02 .12 G 0 -.16 0;b .13 .07 .13 D 0 -.25 0;t .05 .008 G .11 0 0;t .05 .008 G -.11 0 0
javelin|L|12|6|metal|c .012 1.4 O 0 .1 0;k .014 .16 S 0 .87 0;c .015 .14 K 0 0 0
croquet mallet|L|10|12|crack|h .85 W;c .045 .2 W 0 .37 0 z1.57;t .045 .006 R .09 .37 0 y1.57;t .045 .006 R -.09 .37 0 y1.57
polo mallet|L|10|8|crack|h 1.1 T .011;c .03 .22 Q 0 .6 0 z1.4
dartboard|T|9|6|crack|c .21 .04 K 0 0 0 x1.57;c .17 .042 N 0 0 .001 x1.57;c .1 .044 R 0 0 .002 x1.57;c .02 .05 G 0 0 .003 x1.57
flying disc|T|4|20|soft|c .13 .02 O 0 0 0 .12;t .13 .008 O 0 -.008 0 x1.57
skipping rope|L|5|20|crack|c .014 .13 R -.03 -.4 0;c .014 .13 R .03 -.4 0;c .006 .7 V -.03 .02 0;c .006 .7 V .03 .02 0;t .03 .006 V 0 .37 0
football helmet|T|11|15|clang|s .14 B 0 0 0;b .02 .06 .29 V 0 .12 0;c .007 .2 Z 0 -.05 .15 z1.57;c .007 .2 Z 0 -.09 .14 z1.57;s .1 K 0 -.05 .05
giant foam finger|L|3|9|soft|b .24 .28 .08 R 0 0 0;b .07 .32 .08 R -.05 .28 0;c .08 .2 R 0 -.2 0
boxing glove on a stick|L|8|12|soft|h .9 W;s .1 R 0 .48 0 1.15;s .05 R .08 .44 0 1.3;c .07 .08 V 0 .37 0
trombone|L|9|3|clang|c .009 .8 G -.03 0 0;c .009 .8 G .03 0 0;t .03 .009 G 0 .4 0;k .1 .22 G .05 -.42 0 x3.14;c .012 .06 S -.03 -.42 0
trumpet|L|8|4|clang|c .009 .4 G 0 -.15 0;k .065 .14 G 0 .1 0 x3.14;t .045 .008 G .05 -.18 0;c .008 .1 G .05 -.12 0 z1.57;c .008 .1 G .05 -.16 0 z1.57;c .008 .1 G .05 -.2 0 z1.57
saxophone|L|10|4|clang|c .015 .5 G 0 -.1 0 .035;t .05 .03 G .06 .15 0;k .08 .2 G .12 .2 0 x3.14;c .009 .1 G -.03 -.36 0 z.9;b .03 .3 .06 G .0 -.05 .02
tuba|T|14|4|clang|c .06 .4 G -.05 -.05 0 .03;k .2 .24 G -.05 .24 0 x3.14;t .12 .025 G .06 -.1 0;t .08 .02 G .04 -.14 0;c .02 .3 G .14 0 0
violin|L|9|1|guitar|c .08 .035 C 0 0 0 x1.57;c .06 .035 C 0 -.1 0 x1.57;b .03 .28 .02 K 0 -.3 .01;s .02 C 0 -.45 0;b .02 .02 .03 D 0 -.02 .02
banjo|L|10|2|guitar|c .13 .05 V 0 .12 0 x1.57;t .13 .012 S 0 .12 .02;b .035 .5 .02 D 0 -.2 .01;b .06 .1 .02 D 0 -.48 0
ukulele|L|7|1|guitar|c .08 .04 T 0 .02 0 x1.57;c .06 .04 T 0 -.08 0 x1.57;b .03 .22 .018 D 0 -.24 .01;c .02 .042 K 0 -.03 .001 x1.57
keytar|L|10|2|guitar|b .6 .16 .05 R .1 .1 0 z1.2;b .4 .08 .055 V .08 .08 .002 z1.2;c .02 .3 K 0 -.35 0
stage keyboard|T|11|2|guitar|b .85 .2 .06 K 0 0 0;b .78 .09 .07 V 0 -.04 .001;b .02 .06 .08 K -.2 -.02 .002;b .02 .06 .08 K .1 -.02 .002;b .02 .06 .08 K .25 -.02 .002
snare drum|T|10|4|crack|c .17 .13 R 0 0 0;c .165 .135 V 0 .001 0;t .17 .01 S 0 .065 0 x1.57;t .17 .01 S 0 -.065 0 x1.57
crash cymbal|T|9|20|clang|c .23 .008 G 0 0 0 x1.57;s .05 G 0 0 .01 1 .5
tambourine|T|5|9|clang|t .12 .02 W 0 0 0;c .02 .012 G .12 .03 0;c .02 .012 G -.12 .03 0;c .02 .012 G 0 .12 0;c .125 .004 V 0 0 0 x1.57
bronze gong|T|12|20|clang|c .25 .02 C 0 0 0 x1.57;t .25 .016 C 0 0 0;s .06 C 0 0 .02 1 .5
gong beater|L|8|12|soft|h .6 D;s .08 V 0 .14 0 .8;t .078 .01 R 0 .14 0 x1.57
pair of maracas|L|6|5|crack|h .22 W .013;s .06 R .04 -.18 0 1.3;s .06 Y -.04 -.18 0 1.3
accordion|T|10|3|guitar|b .1 .3 .18 R .16 0 0;b .1 .3 .18 R -.16 0 0;b .22 .27 .15 K 0 0 0;b .02 .28 .16 V .05 0 0;b .02 .28 .16 V -.05 0 0
microphone stand|L|10|9|metal|c .01 1.1 S 0 0 0;c .11 .02 I 0 -.55 0;c .018 .1 I 0 .58 0;s .026 S 0 .65 0
megaphone|L|7|6|crack|k .12 .3 V 0 -.05 0 x3.14;c .12 .02 R 0 .1 0;b .03 .12 .03 K .05 -.28 0;c .03 .06 R 0 -.22 0
boombox|T|12|3|shock|b .5 .24 .12 K 0 0 0;c .08 .125 S .15 -.01 0 x1.57;c .08 .125 S -.15 -.01 0 x1.57;b .1 .1 .125 Z 0 -.02 0;b .4 .02 .02 S 0 .17 0
loudspeaker|T|14|4|shock|b .3 .46 .26 I 0 0 0;c .1 .01 K 0 -.08 .135 x1.57;c .05 .01 S 0 -.08 .137 x1.57;c .05 .01 K 0 .13 .135 x1.57
gold record|T|8|2|glass|b .36 .36 .02 D 0 0 0;b .32 .32 .024 V 0 0 0;c .12 .026 G 0 .02 .002 x1.57;c .02 .03 K 0 .02 .003 x1.57
cowbell|L|8|20|clang|b .1 .13 .06 C 0 -.18 0;b .02 .1 .02 C 0 -.3 0;c .014 .12 K 0 -.4 0
didgeridoo|L|11|6|crack|c .03 1.1 D 0 0 0 .045;c .034 .08 O 0 -.2 0;c .038 .08 Y 0 .1 0;c .042 .08 V 0 .35 0
giant pencil|L|7|4|crack|c .028 .8 Y 0 -.05 0;k .028 .1 Q 0 .4 0;k .01 .035 K 0 .435 0;c .029 .05 S 0 -.45 0;c .028 .05 P 0 -.5 0
heavy-duty stapler|T|10|9|metal|b .28 .035 .05 K 0 -.03 0;b .27 .04 .045 S 0 .02 0 z.08;b .06 .05 .05 R -.11 .03 0
computer keyboard|T|7|3|crack|b .46 .16 .022 Q 0 0 0;b .42 .12 .03 Z 0 0 .001;b .2 .02 .033 Q 0 -.045 .002
computer monitor|T|13|1|tv|b .4 .32 .28 Q 0 0 0;b .33 .25 .01 L 0 .01 .143;b .22 .03 .2 Q 0 -.18 0
office printer|T|14|3|shock|b .42 .2 .34 Q 0 0 0;b .3 .02 .2 V 0 .11 .08;b .36 .03 .3 Z 0 .1 0;b .05 .02 .01 N .14 .05 .173
laptop computer|T|8|1|tv|b .34 .24 .016 I 0 0 0;b .3 .2 .018 L 0 .01 .001;b .34 .016 .22 I 0 -.12 .1
desk lamp|L|8|3|glass|c .07 .02 K 0 -.5 0;c .008 .3 K 0 -.35 0;c .008 .25 K .06 -.1 0 z-.5;k .08 .12 N .12 .02 0 z-.6;s .03 Q .14 -.04 0
floor lamp|L|10|3|glass|c .012 1.1 G 0 -.05 0;c .12 .02 G 0 -.6 0;c .14 .2 Q 0 .52 0 .09
filing cabinet drawer|T|13|5|clang|b .36 .26 .4 Z 0 0 0;b .12 .02 .03 S 0 .03 .21;b .1 .05 .01 V 0 .09 .203;b .3 .02 .34 V 0 .12 0
bar stool|T|13|5|crack|c .16 .05 R 0 .28 0;c .013 .56 S .11 0 .11;c .013 .56 S -.11 0 .11;c .013 .56 S .11 0 -.11;c .013 .56 S -.11 0 -.11;t .15 .01 S 0 -.1 0 x1.57
milking stool|T|11|7|crack|c .16 .04 W 0 .1 0;c .017 .26 W .1 -.04 0 z.25;c .017 .26 W -.06 -.04 .09 x-.2;c .017 .26 W -.06 -.04 -.09 x.2
wet floor sign|T|7|6|crack|b .28 .5 .012 Y 0 0 .05 x.14;b .28 .5 .012 Y 0 0 -.05 x-.14;b .14 .16 .014 K 0 .03 .057 x.14
dictionary|T|9|12|soft|b .24 .32 .09 B 0 0 0;b .23 .3 .092 V .01 0 0;b .012 .32 .094 G -.118 0 0
stack of encyclopedias|T|12|9|soft|b .22 .28 .06 R 0 0 .07;b .22 .28 .06 R 0 0 0;b .22 .28 .06 R 0 0 -.07;b .02 .27 .2 G -.105 0 0;b .2 .26 .19 V .012 0 0
school globe|T|8|2|crack|s .14 B 0 .05 0;s .06 N .09 .1 .05;s .06 N -.08 0 .07;t .16 .008 G 0 .05 0;c .07 .03 D 0 -.15 0
briefcase|T|10|12|crack|b .42 .3 .1 T 0 0 0;b .12 .02 .03 K 0 .18 0;b .03 .03 .11 G .12 .1 0;b .03 .03 .11 G -.12 .1 0
vintage suitcase|T|12|9|crack|b .52 .36 .16 C 0 0 0;b .04 .365 .165 D .16 0 0;b .04 .365 .165 D -.16 0 0;b .14 .03 .03 D 0 .2 0
umbrella|L|7|4|crack|c .008 .85 S 0 0 0;k .06 .55 K 0 .1 0 x3.14;t .035 .009 D .035 -.45 0;k .008 .05 S 0 .45 0
wizard's cane|L|9|9|crack|c .014 .9 D 0 0 0;s .045 L 0 .48 0;c .02 .04 G 0 .43 0
coat rack|L|12|5|crack|c .02 1.2 D 0 .05 0;c .01 .16 D .06 .55 0 z-.9;c .01 .16 D -.06 .55 0 z.9;c .01 .16 D 0 .5 .06 x.9;c .14 .03 D 0 -.55 0
framed portrait|T|9|1|glass|b .44 .54 .03 G 0 0 0;b .36 .46 .034 D 0 0 0;s .08 Q 0 .06 .015 1.2 .2;b .2 .14 .036 R 0 -.14 0
wall clock|T|8|1|glass|c .17 .04 K 0 0 0 x1.57;c .15 .044 V 0 0 .001 x1.57;b .01 .1 .05 K 0 .05 .002;b .07 .01 .05 K .035 0 .002
mannequin arm|L|7|6|crack|c .035 .32 Q 0 .08 0 .028;c .028 .28 Q 0 -.2 0 .022;b .06 .1 .025 Q 0 -.4 0;s .04 Q 0 .24 0
mannequin leg|L|10|6|crack|c .06 .4 Q 0 .15 0 .045;c .045 .4 Q 0 -.24 0 .03;b .07 .05 .2 K 0 -.46 .05
crystal ball|T|11|1|glass|s .12 L 0 .03 0;c .07 .05 G 0 -.11 0 .05;s .07 U 0 .03 0
candelabra|L|11|12|burn|c .014 .5 G 0 -.15 0;c .06 .02 G 0 -.4 0;c .01 .3 G 0 .04 0 z1.57;c .013 .12 V 0 .15 0;c .013 .12 V .14 .11 0;c .013 .12 V -.14 .11 0
lava lamp|L|9|1|glass|k .06 .16 S 0 -.32 0;c .035 .24 O 0 -.12 0 .05;s .03 R 0 -.1 0 1.5;k .035 .08 S 0 .04 0
mirror ball|T|10|1|glass|s .15 S 0 0 0;t .15 .003 I 0 0 0 x1.57;t .13 .003 I 0 .07 0 x1.57;t .13 .003 I 0 -.07 0 x1.57;t .15 .003 I 0 0 0;t .15 .003 I 0 0 0 y1.57
cash register|T|16|5|clang|b .36 .2 .34 C 0 -.05 0;b .3 .12 .1 C 0 .1 -.1;b .24 .07 .01 V 0 .12 -.045;b .03 .03 .14 G .2 .02 0;b .26 .02 .16 G 0 .06 .06 x.4
gumball machine|T|12|1|glass|s .13 L 0 .1 0;s .1 R 0 .08 0;s .05 Y .05 .11 .05;s .05 B -.05 .1 .05;c .08 .16 R 0 -.1 0 .1;c .06 .03 R 0 .23 0
porcelain vase|L|9|1|glass|c .04 .14 V 0 -.36 0 .09;s .095 V 0 -.24 0;c .03 .12 V 0 -.12 0 .05;t .09 .006 B 0 -.24 0 x1.57;t .05 .006 B 0 -.06 0 x1.57
marble bust|T|16|4|heavy|s .09 V 0 .12 0 1.25;c .04 .08 V 0 .01 0;b .24 .12 .13 V 0 -.08 0;b .14 .06 .14 K 0 -.17 0
ironing board|T|10|7|clang|b .28 .95 .025 B 0 0 0;c .14 .025 B 0 .47 0 x1.57;c .012 .6 S .06 -.05 -.05 z.2;c .012 .6 S -.06 -.05 -.05 z-.2
clothes iron|L|11|20|burn|b .1 .03 .2 S 0 -.3 .02;k .07 .12 S 0 -.3 .17 x1.57;b .08 .06 .16 V 0 -.26 0;b .03 .03 .16 V 0 -.36 0
toilet seat|T|9|9|crack|t .16 .028 V 0 0 0;b .16 .05 .03 V 0 .19 0;t .13 .02 V 0 -.03 0
bathroom sink|T|17|2|glass|b .46 .32 .14 V 0 0 0;s .15 V 0 -.02 .06 .7 .5;c .015 .1 S 0 .12 .1 x1.57;s .02 S .08 .12 .08;s .02 S -.08 .12 .08
memory foam pillow|T|2|99|soft|s .2 V 0 0 0 .7 .45;b .4 .2 .1 V 0 0 0
bean bag|T|4|99|soft|s .22 U 0 -.03 0 .8;s .1 U 0 .14 0
rubber chicken|L|3|99|soft|s .06 Y 0 -.05 0 1.7;c .02 .16 Y 0 -.2 0;s .03 Y 0 -.29 0;k .012 .04 O 0 -.29 .035 x1.57;s .014 R 0 -.255 0;c .009 .16 O .03 .12 0;c .009 .16 O -.03 .12 0
giant teddy bear|T|4|9|soft|s .15 T 0 -.05 0 1.1;s .1 T 0 .17 0;s .035 T .08 .25 0;s .035 T -.08 .25 0;s .055 T .15 .02 .04 1.5;s .055 T -.15 .02 .04 1.5;s .06 T .09 -.2 .06;s .06 T -.09 -.2 .06;s .02 K 0 .17 .1
hobby horse|L|8|7|crack|h .9 W;b .09 .26 .1 C 0 .42 0 z-.2;b .16 .09 .08 C .08 .52 0;k .02 .06 C -.02 .6 0;b .03 .26 .03 K -.07 .45 0
pogo stick|L|12|9|metal|c .018 .95 R 0 0 0;c .012 .3 S 0 -.4 0 z1.57;c .012 .2 S 0 .3 0 z1.57;t .025 .006 S 0 .42 0 x1.57;t .025 .006 S 0 .46 0 x1.57;c .03 .05 K 0 .53 0
squeaky toy hammer|L|4|99|soft|h .4 Y .018;c .07 .2 R 0 -.02 0 z1.57;c .072 .03 Y .09 -.02 0 z1.57;c .072 .03 Y -.09 -.02 0 z1.57
payphone receiver|L|9|12|crack|b .04 .2 .04 K 0 -.32 0;c .035 .05 K 0 -.21 .02 x1.57;c .035 .05 K 0 -.43 .02 x1.57;c .008 .3 S 0 -.05 0
rotary telephone|T|10|5|clang|b .2 .1 .2 R 0 -.02 0;c .06 .02 V 0 .05 .06 x1.1;b .22 .035 .04 R 0 .09 -.03;s .035 R .1 .08 -.03;s .035 R -.1 .08 -.03
fishing rod|L|6|4|crack|c .014 .25 T 0 -.4 0;c .006 1.2 I 0 .3 0 .003;c .03 .03 S .04 -.28 0 x1.57
lobster trap|T|11|3|crack|b .48 .03 .3 W 0 -.12 0;t .14 .009 W .2 .02 0 y1.57;t .14 .009 W 0 .02 0 y1.57;t .14 .009 W -.2 .02 0 y1.57;b .48 .015 .015 W 0 .15 0;b .48 .015 .015 W 0 .09 .11;b .48 .015 .015 W 0 .09 -.11
boat anchor|L|17|99|heavy|c .02 .7 I 0 0 0;t .04 .01 I 0 -.39 0;c .014 .3 I 0 -.25 0 z1.57;b .26 .04 .04 I .1 .32 0 z.5;b .26 .04 .04 I -.1 .32 0 z-.5;k .04 .1 I .22 .38 0 z.3;k .04 .1 I -.22 .38 0 z-.3
life ring|T|6|20|soft|t .22 .055 V 0 0 0;b .08 .12 .12 R .22 0 0;b .08 .12 .12 R -.22 0 0;b .12 .08 .12 R 0 .22 0;b .12 .08 .12 R 0 -.22 0
ship's wheel|T|12|6|crack|t .2 .02 D 0 0 0;c .05 .04 G 0 0 0 x1.57;c .012 .56 D 0 0 0;c .012 .56 D 0 0 0 z1.57;c .012 .56 D 0 0 0 z.785;c .012 .56 D 0 0 0 z-.785
lucky horseshoe|L|10|99|clang|t .07 .016 S 0 -.3 0;b .06 .05 .04 K 0 -.37 0
branding iron|L|11|20|burn|h .75 I .012;c .017 .14 W 0 -.44 0;t .06 .01 O 0 .3 0;b .1 .015 .015 O 0 .3 0
hurricane lantern|T|10|1|burn|c .08 .05 R 0 -.12 0;c .06 .14 L 0 0 0;s .03 O 0 0 0 1.6;c .05 .05 R 0 .1 0;t .09 .006 S 0 .1 0
fireplace poker|L|11|99|metal|c .011 .8 I 0 0 0;s .025 G 0 -.42 0;k .02 .08 I .03 .4 0 z-1.2;k .013 .06 I 0 .43 0
fireplace bellows|T|8|6|crack|b .24 .3 .03 D 0 0 .04;b .24 .3 .03 D 0 0 -.04;b .2 .26 .07 K 0 0 0;c .02 .14 G 0 .21 0;b .05 .14 .03 D 0 -.2 .04
firewood log|T|12|7|crack|c .08 .5 D 0 0 0 z1.57;c .07 .505 Q 0 0 0 z1.57;c .02 .1 D .08 .09 0
tree branch|L|9|3|crack|c .026 1.0 D 0 0 0 .012;c .012 .3 D .09 .2 0 z-.7;c .01 .25 D -.08 .35 0 z.7;s .06 N .2 .32 0;s .05 N -.16 .45 0
Christmas tree|L|10|4|crack|c .025 1.0 D 0 0 0;k .24 .34 N 0 .12 0;k .19 .3 N 0 .32 0;k .13 .26 N 0 .52 0;s .02 R .13 .08 .1;s .02 G -.1 .28 .09;s .02 B .05 .45 .07;k .03 .06 Y 0 .68 0
holiday wreath|T|5|6|soft|t .17 .05 N 0 0 0;s .025 R .12 .1 .05;s .025 R -.12 .1 .05;s .025 R 0 -.16 .05;b .14 .06 .03 R 0 .18 .05
wooden sled|T|12|6|crack|b .28 .75 .02 W 0 0 0;b .03 .85 .05 R .12 0 -.04;b .03 .85 .05 R -.12 0 -.04;t .06 .012 R .12 .44 0 y1.57;t .06 .012 R -.12 .44 0 y1.57
nutcracker|L|10|5|crack|c .05 .2 R 0 0 0;s .045 Q 0 .14 0;c .045 .1 K 0 .22 0;c .02 .2 B .03 -.2 0;c .02 .2 B -.03 -.2 0;c .015 .16 R .07 .02 0;c .015 .16 R -.07 .02 0;b .1 .04 .1 G 0 -.32 0
garden bench slat|L|10|4|crack|b .1 1.2 .03 N 0 .05 0;c .01 .02 I 0 .5 .02 x1.57;c .01 .02 I 0 -.4 .02 x1.57
ring bell|T|12|20|clang|c .12 .05 G 0 .02 0 x1.57 .07;b .34 .22 .03 D 0 0 -.03;s .02 I 0 0 .06
timekeeper's hammer|L|9|30|heavy|h .35 D .016;c .03 .12 S 0 -.12 0 z1.57
turnbuckle|T|11|20|metal|b .14 .3 .1 R 0 0 0;b .145 .04 .105 V 0 .06 0;t .03 .01 S 0 -.18 0
length of ring rope|L|8|30|soft|c .024 .8 R 0 .05 0;c .025 .06 V 0 -.2 0;c .025 .06 V 0 .1 0;c .025 .06 V 0 .35 0
ring step|T|17|20|heavy|b .5 .3 .3 S 0 0 0;b .48 .02 .28 I 0 .155 0;b .4 .2 .305 Z 0 -.02 0
barricade section|T|14|9|metal|c .015 .8 S 0 .25 0 z1.57;c .015 .8 S 0 -.25 0 z1.57;c .015 .5 S .4 0 0;c .015 .5 S -.4 0 0;c .01 .5 S .2 0 0;c .01 .5 S 0 0 0;c .01 .5 S -.2 0 0
folding table leg|L|11|9|metal|c .014 .75 S .1 0 0;c .014 .75 S -.1 0 0;c .014 .2 S 0 .36 0 z1.57;c .01 .2 S 0 -.1 0 z1.57
television antenna|L|7|4|metal|c .01 .8 S 0 -.05 0;c .006 .6 S 0 .3 0 z1.57;c .006 .5 S 0 .2 0 z1.57;c .006 .4 S 0 .1 0 z1.57;c .006 .3 S 0 0 0 z1.57
satellite dish|T|11|5|clang|s .24 V 0 0 0 1 .25;c .008 .24 S 0 0 .14 x1.57;s .025 K 0 0 .26
neon tube sign|T|13|1|shock|b .44 .22 .02 K 0 0 0;t .06 .01 P -.13 0 .02;t .06 .01 L 0 0 .02;t .06 .01 Y .13 0 .02
giant scissors|L|13|15|metal|t .06 .014 R .06 -.4 0;t .06 .014 R -.06 -.4 0;b .04 .62 .01 S .02 .02 0 z.06;b .04 .62 .01 S -.02 .02 .012 z-.06
novelty cheque|T|4|2|crack|b .75 .34 .008 V 0 0 0;b .3 .04 .011 K -.15 .09 0;b .18 .07 .011 E .24 .02 0;b .5 .012 .011 K -.05 -.08 0
bag of cement|T|15|3|dustbag|b .34 .46 .14 Z 0 0 0;b .3 .16 .145 V 0 .02 0;b .34 .03 .1 Z 0 .24 0
cinder block|T|17|3|heavy|b .4 .2 .04 Z 0 0 .08;b .4 .2 .04 Z 0 0 -.08;b .04 .2 .2 Z .18 0 0;b .04 .2 .2 Z -.18 0 0;b .04 .2 .2 Z 0 0 0
house brick|L|13|4|heavy|b .1 .21 .065 C 0 -.32 0
paving stone|T|15|4|heavy|b .36 .36 .05 Z 0 0 0;b .3 .02 .052 I 0 .06 0
manhole cover|T|18|99|heavy|c .26 .04 I 0 0 0 x1.57;t .22 .008 Z 0 0 .02;t .14 .008 Z 0 0 .02;b .08 .03 .045 Z 0 0 0
fire hydrant cap|T|13|99|heavy|c .09 .1 R 0 0 0;b .05 .05 .05 R 0 .07 0;t .09 .012 R 0 -.05 0 x1.57`.split('\n').map(r=>{const a=r.split('|');return{n:a[0],long:a[1]==='L',dmg:+a[2],hp:+a[3],fx:a[4],p:a[5]}});
const FLAME=new THREE.PlaneGeometry(1,1);FLAME.translate(0,.5,0);FLAME.userData={};
const bounds=g=>{g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(g);return b};
/* the nastier versions */
const SP={
 barbed:{n:'barbed',fx:'wire',d:3,f(g,b,L){const w=std('#7c8084',.35,.9),y0=lerp(b.min.y,b.max.y,L?.62:.1),y1=b.max.y-.02,r=clamp(Math.min(b.max.x-b.min.x,.26)/2+.008,.03,.14);for(let i=0;i<7;i++)World.add(new THREE.TorusGeometry(r,.0035,5,14),w,0,lerp(y0,y1,i/6),0,{to:g,rx:Math.PI/2+.28*(i%2?1:-1),cast:false});barbs(g,w,18,u=>{const a=u*44;return[Math.sin(a)*r,lerp(y0,y1,u),Math.cos(a)*r]})}},
 burning:{n:'burning',fx:'burn',d:3,hp:5,f(g,b,L){const h=clamp((b.max.y-b.min.y)*.6,.28,.6);flameCross(g,clamp(b.max.x-b.min.x+.16,.26,.5),h,0,lerp(b.min.y,b.max.y,L?.62:.3),0)}},
 frozen:{n:'frozen',fx:'ice',d:2,f(g,b,L){const m=mt('L'),r=clamp((b.max.x-b.min.x)/2+.02,.05,.2);for(let i=0;i<4;i++){const e=World.add(new THREE.IcosahedronGeometry(r*(.75+.12*(i%3)),0),m,(i%2?1:-1)*r*.25,lerp(L?lerp(b.min.y,b.max.y,.6):b.min.y,b.max.y,(i+.5)/4),(i%3-1)*r*.2,{to:g,cast:false});e.rotation.set(i,i*2,i*.7)}}},
 live:{n:'live-wire',fx:'shock',d:3,f(g,b,L){const m=new THREE.MeshBasicMaterial({color:new THREE.Color(1.2,3.2,5.5),toneMapped:false}),y0=lerp(b.min.y,b.max.y,L?.55:0),r=clamp((b.max.x-b.min.x)/2+.01,.03,.16);for(let i=0;i<9;i++)World.box(.006,.10,.006,m,(i%2?1:-1)*r*.7,lerp(y0,b.max.y,i/8),(i%3-1)*r,{to:g,rz:i%2?.9:-.9,rx:i*.4,cast:false});World.anim.push(()=>{m.color.setRGB(1,2.6,4.6).multiplyScalar(Math.random()<.3?.25:1+Math.random());return 1})}},
 golden:{n:'solid gold',fx:'gold',d:3,hp:99,gold:1},
 spiked:{n:'spiked',fx:'wire',d:4,f(g,b,L){const y0=lerp(b.min.y,b.max.y,L?.66:.15),r=clamp((b.max.x-b.min.x)/2,.025,.15);for(let i=0;i<14;i++){const a=i*2.4,y=lerp(y0,b.max.y-.01,i/13),k=World.add(new THREE.ConeGeometry(.011,.07,6),mt('S'),Math.sin(a)*(r+.02),y,Math.cos(a)*(r+.02),{to:g,cast:false});k.quaternion.setFromUnitVectors(new V3(0,1,0),new V3(Math.sin(a),0,Math.cos(a)))}}},
 chained:{n:'chain-wrapped',fx:'heavy',d:2,f(g,b,L){const y0=lerp(b.min.y,b.max.y,L?.55:.1),r=clamp((b.max.x-b.min.x)/2+.012,.03,.17);for(let i=0;i<20;i++){const a=i*.9;World.add(new THREE.TorusGeometry(.018,.0055,5,9),mt('S'),Math.sin(a)*r,lerp(y0,b.max.y-.02,i/19),Math.cos(a)*r,{to:g,ry:a,rx:i%2?1.2:.2,cast:false})}}},
 jumbo:{n:'oversized',fx:0,d:4,k:1.4}};
const KS=Object.keys(SP),make=(id,o,s)=>{const S=SP[s],long=o.long;WPN[id]={n:(S?S.n+' ':'')+o.n,dmg:o.dmg+(S?S.d:0),hp:S&&S.hp?Math.max(S.hp,S.hp===99?99:0):o.hp,long,fx:S&&S.fx||o.fx,arm:1,col:(o.p.match(/ ([A-Z])\b/)||[0,'W'])[1],b(g){build(g,o.p,S&&S.gold);const b=bounds(g);if(S&&S.f)S.f(g,b,long);if(S&&S.k){g.children.forEach(c=>{c.position.multiplyScalar(S.k);if(long)c.position.y+=.36*(S.k-1);c.scale.multiplyScalar(S.k)})}}};ARMORY.ids.push(id)};
LIST.forEach((o,i)=>{make('a'+i,o);ARMORY.base++});
/* deal out the special versions evenly until there are five hundred */
const skip={burning:/burn|ice|glass/,frozen:/ice|burn/,barbed:/wire/,golden:/zzz/},SOFT=/pillow|bean bag|pizza|pie|cake|cabbage|disc/;for(let i=0;ARMORY.ids.length<500&&i<4000;i++){const k=i%LIST.length,o=LIST[k],s=KS[(k*3+(i/LIST.length|0)*5+(k>>3))%KS.length],id='a'+k+'_'+s;if(WPN[id]||skip[s]&&skip[s].test(o.fx)||SOFT.test(o.n)&&!/golden|frozen|jumbo|burning/.test(s))continue;make(id,o,s);ARMORY.spec++}
ARMORY.mc=MC;
/* ---- what the new ones do ---- */
const z0=Game.zap;Game.zap=function(q,w,v,P){const at={x:P.x,y:P.y,z:P.z,f:v.gy||0},c=new THREE.Color((MC[WPN[q.kind]&&WPN[q.kind].col]||MC.W)[0]),C=[c.r,c.g,c.b];switch(q.fx){
 case'shock':UI.tag(v,'Shocked');FX.sparks(P,70,[1.6,3.4,7]);Snd.metal(.5);if(Snd.ok())Snd.noise(Snd.A.currentTime,.35,'bandpass',3200,3,.6);v.zapT=.5;this.shake(.12);break;
 case'gold':UI.tag(v,'Rich');Snd.ding();Snd.metal(1.3);FX.sparks(P,40,[6,4.4,1.2]);this.pop(.5);break;
 case'soft':Snd.slap(.9);FX.dust(at,.8);break;
 case'food':UI.tag(v,'Splat');Snd.slap(1.2);for(let i=0;i<26;i++)FX.chunk(at,[.02+Math.random()*.03,.015,.025],C,3);this.pop(.4);break;
 case'dustbag':Snd.hit(1.2);FX.dust(at,3);FX.dust(at,2);break;
 default:z0.call(this,q,w,v,P)}
 if(WPN[q.kind]&&WPN[q.kind].arm&&q.hp<=1&&!/shock|gold/.test(q.fx)){for(let i=0;i<12;i++)FX.chunk(at,[.02+Math.random()*.05,.02,.04+Math.random()*.08],C,3.4);Snd.wood()}};
})();
