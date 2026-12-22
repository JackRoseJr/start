/* ================= PART 2B: DINOSAUR MUSEUM ================= */
// [name, archetype, length m, mass, period, Ma, diet, found, named, fact, extra features]
const DINO=[
['Eoraptor','thS',1,'about 10 kg','Late Triassic','~231','Omnivore (early meat-eater)','Argentina',1993,'One of the earliest known dinosaurs, found in the Ischigualasto Formation.',['-teeth']],
['Herrerasaurus','thS',4,'about 200–350 kg','Late Triassic','~231–228','Carnivore','Argentina',1963,'Named for the rancher Victorino Herrera, who spotted its bones.'],
['Coelophysis','thS',3,'about 15–25 kg','Late Triassic','~210','Carnivore','New Mexico, USA',1889,'Hundreds of skeletons were found together at Ghost Ranch.'],
['Plateosaurus','pro',8,'about 4 t','Late Triassic','~214–204','Herbivore','Germany, Switzerland, France',1837,'Dozens of skeletons have been unearthed at sites in Europe, including Trossingen in Germany.'],
['Dilophosaurus','thB',7,'about 400 kg','Early Jurassic','~193','Carnivore','Arizona, USA',1970,'It had two thin crests on its skull. The frill and venom spit in films are invention.',['crestDil']],
['Megalosaurus','thB',9,'about 1 t','Middle Jurassic','~166','Carnivore','England',1824,'The first non-avian dinosaur ever formally named, by William Buckland in 1824.'],
['Ceratosaurus','thB',6,'about 0.6–1 t','Late Jurassic','~153–148','Carnivore','USA, Portugal',1884,'Had a prominent nose horn and a row of small bony plates along its back.',['hornN']],
['Allosaurus','thB',8.5,'about 2 t','Late Jurassic','~155–145','Carnivore','USA, Portugal',1877,'The most common large predator found in the Morrison Formation.'],
['Compsognathus','thS',1,'about 3 kg','Late Jurassic','~150','Carnivore','Germany, France',1859,'One specimen has the bones of a small lizard preserved in its stomach.'],
['Archaeopteryx','rap',0.5,'about 1 kg','Late Jurassic','~150','Carnivore / insectivore','Germany',1861,'A feathered, winged fossil found just after Darwin published On the Origin of Species.',['wing','-sickle']],
['Stegosaurus','ste',9,'about 3.5–5 t','Late Jurassic','~155–150','Herbivore','USA, Portugal',1877,'Its brain was tiny, roughly the size of a lime.'],
['Kentrosaurus','ste',4.5,'about 0.7–1 t','Late Jurassic','~152','Herbivore','Tanzania',1915,'Plates on the front half of its back gave way to long spikes toward the tail.'],
['Diplodocus','sdi',26,'about 15 t','Late Jurassic','~154–152','Herbivore','USA',1878,'Plaster casts of a famous Diplodocus skeleton stand in museums around the world.'],
['Apatosaurus','sst',23,'about 20 t','Late Jurassic','~152–151','Herbivore','USA',1877,'Its name means “deceptive lizard”.'],
['Brontosaurus','sst',22,'about 15 t','Late Jurassic','~156–146','Herbivore','USA',1879,'Once thought to be a mistake, the name “thunder lizard” was revived by scientists in 2015.'],
['Brachiosaurus','sbr',22,'about 30–50 t','Late Jurassic','~154–153','Herbivore','Colorado, USA',1903,'Its front legs were longer than its hind legs, giving it a giraffe-like posture.'],
['Camarasaurus','sst',15,'about 18 t','Late Jurassic','~155–145','Herbivore','USA',1877,'The most common sauropod in the Morrison Formation, with a short, boxy skull.'],
['Mamenchisaurus','sma',22,'about 20 t (estimated)','Late Jurassic','~160–145','Herbivore','China',1954,'Its neck made up about half of its body length, with 19 neck vertebrae.'],
['Iguanodon','ig',10,'about 3.5 t','Early Cretaceous','~126–122','Herbivore','Belgium, England, Germany',1825,'Its thumb spikes puzzled early scientists, who first set them on its nose.'],
['Baryonyx','thB',10,'about 1.5 t','Early Cretaceous','~130–125','Fish and meat eater','England',1986,'It had a crocodile-like snout, and fish scales were found with the fossil.',['croc']],
['Deinonychus','rap',3.4,'about 75 kg','Early Cretaceous','~115–108','Carnivore','Montana and Wyoming, USA',1969,'Its study helped revive the idea that birds descend from dinosaurs.'],
['Utahraptor','rap',7,'about 500 kg','Early Cretaceous','~126','Carnivore','Utah, USA',1993,'The largest known dromaeosaurid, with a sickle claw over 20 cm long.'],
['Psittacosaurus','psi',2,'about 20 kg','Early Cretaceous','~126–101','Herbivore','China, Mongolia',1923,'Named for its parrot-like beak. Some fossils preserve bristles on the tail.'],
['Microraptor','rap',0.8,'about 1 kg','Early Cretaceous','~120','Carnivore','China',2000,'It had feathers on both its arms and legs, and iridescent plumage.',['wing','-sickle']],
['Amargasaurus','sst',10,'about 2.6 t','Early Cretaceous','~129–122','Herbivore','Argentina',1991,'It carried twin rows of tall spines along its neck.',['neckSp']],
['Spinosaurus','thB',14,'about 7 t','Late Cretaceous','~99–93','Fish eater','Morocco, Egypt',1915,'Probably the largest predatory dinosaur. The original fossils were destroyed in 1944.',['sail','croc']],
['Carcharodontosaurus','thB',12,'about 6 t','Late Cretaceous','~99–94','Carnivore','Morocco, Algeria, Egypt, Niger',1931,'Its name means “shark-toothed lizard”.'],
['Acrocanthosaurus','thB',11.5,'about 5 t','Early Cretaceous','~113–110','Carnivore','Oklahoma and Texas, USA',1950,'Its name means “high-spined lizard”, for the ridge of tall spines on its back.'],
['Giganotosaurus','thB',12.5,'about 8 t','Late Cretaceous','~99–97','Carnivore','Argentina',1995,'Its name means “giant southern lizard”.'],
['Argentinosaurus','sst',30,'about 70 t or more','Late Cretaceous','~97–94','Herbivore','Argentina',1993,'Among the largest land animals ever, known from a limited set of bones.'],
['Carnotaurus','thB',8,'about 1.5 t','Late Cretaceous','~72–69','Carnivore','Argentina',1985,'Two horns above its eyes and tiny arms. Its name means “meat-eating bull”.',['hornC','tinyArm']],
['Gallimimus','orn',6,'about 450 kg','Late Cretaceous','~70','Omnivore','Mongolia',1972,'A long-legged runner with a toothless beak, probably very fast.'],
['Oviraptor','thS',2,'about 35 kg','Late Cretaceous','~75–71','Omnivore','Mongolia',1924,'Its name, “egg thief”, was a mistake. Later finds showed it brooding its own nest.',['crestR','beak','-teeth']],
['Velociraptor','rap',2,'about 15 kg','Late Cretaceous','~75–71','Carnivore','Mongolia, China',1924,'About turkey-sized and feathered. One fossil shows it locked in combat with a Protoceratops.'],
['Protoceratops','cer',2.5,'about 170 kg','Late Cretaceous','~75–71','Herbivore','Mongolia, China',1923,'Known from hundreds of fossils, including nests. Some say it inspired the griffin legend.',['beak']],
['Therizinosaurus','pro',10,'about 5 t','Late Cretaceous','~70','Herbivore (probably)','Mongolia',1954,'Its hand claws grew up to about a metre long.',['claws']],
['Troodon','rap',2.4,'about 50 kg','Late Cretaceous','~77–74','Omnivore','Montana, Wyoming, Alberta',1856,'Large eyes and a big brain for its body size.',['-sickle']],
['Pachycephalosaurus','pac',4.5,'about 450 kg','Late Cretaceous','~70–66','Herbivore / omnivore','Montana, South Dakota, Wyoming',1943,'Its domed skull roof was up to about 25 cm thick.'],
['Parasaurolophus','had',10,'about 3 t','Late Cretaceous','~76–73','Herbivore','USA, Canada',1922,'The hollow tube on its head may have worked as a resonating horn.',['crestL']],
['Corythosaurus','had',9,'about 4 t','Late Cretaceous','~77–75','Herbivore','Alberta, Canada',1914,'Its name means “helmet lizard”, after its rounded crest.',['crestR']],
['Edmontosaurus','had',12,'about 4 t or more','Late Cretaceous','~73–66','Herbivore','USA, Canada',1917,'Mummified specimens preserve impressions of its skin.'],
['Maiasaura','had',9,'about 3 t','Late Cretaceous','~76–75','Herbivore','Montana, USA',1979,'Its name means “good mother lizard”. Nesting colonies show parental care.'],
['Styracosaurus','cer',5.5,'about 2.7 t','Late Cretaceous','~76–75','Herbivore','Alberta, Canada',1913,'Its frill was ringed with long spikes.',['frillSp','hornN']],
['Centrosaurus','cer',6,'about 2.5 t','Late Cretaceous','~76–75','Herbivore','Alberta, Canada',1904,'Giant bonebeds of thousands of animals suggest it travelled in herds.',['hornN']],
['Triceratops','cer',9,'about 8 t','Late Cretaceous','~68–66','Herbivore','Western North America',1889,'Its name means “three-horned face”. It lived at the very end of the dinosaur age.',['horn3']],
['Tyrannosaurus','thB',12.3,'about 8–9 t','Late Cretaceous','~68–66','Carnivore','Western North America',1905,'One of the strongest bites of any land animal. The skeleton “Sue” is about 90% complete.'],
['Albertosaurus','thB',9,'about 1.7 t','Late Cretaceous','~71–70','Carnivore','Alberta, Canada',1905,'A bonebed with more than 20 individuals hints at group living.'],
['Gorgosaurus','thB',8.5,'about 2 t','Late Cretaceous','~76–75','Carnivore','Alberta, Canada; Montana',1914,'A slim tyrannosaur known from many skeletons.'],
['Ankylosaurus','ank',6.5,'about 6 t','Late Cretaceous','~68–66','Herbivore','Western North America',1908,'Armor plates covered much of its body and it swung a bony club.',['club']],
['Euoplocephalus','ank',5.5,'about 2 t','Late Cretaceous','~76–75','Herbivore','Alberta, Canada',1910,'Its name means “well-armed head”. Even its eyelids were armored.',['club']]
];
const ARCH={
thB:{tail:.46,body:.24,neck:.15,head:.15,hip:.31,up:.1,quad:0,arm:.075,bend:1,belly:.14,rw:.06,lw:.045,tilt:.2,sp:.025,tipY:.6,f:['teeth']},
thS:{tail:.5,body:.22,neck:.15,head:.1,hip:.25,up:.12,quad:0,arm:.1,bend:1,belly:.1,rw:.045,lw:.03,tilt:.25,sp:.015,tipY:.5,f:['teeth']},
rap:{tail:.5,body:.2,neck:.14,head:.11,hip:.27,up:.12,quad:0,arm:.14,bend:1,belly:.09,rw:.04,lw:.03,tilt:.25,sp:.01,tipY:.7,f:['teeth','sickle']},
orn:{tail:.36,body:.2,neck:.3,head:.07,hip:.35,up:.25,quad:0,arm:.14,bend:1,belly:.1,rw:.045,lw:.035,tilt:.1,sp:.01,tipY:.6,f:['beak']},
pro:{tail:.36,body:.25,neck:.25,head:.07,hip:.27,up:.2,quad:0,arm:.12,bend:.6,belly:.13,rw:.06,lw:.045,tilt:.3,sp:.012,tipY:.55,f:[]},
sdi:{tail:.45,body:.17,neck:.33,head:.045,hip:.16,up:.08,quad:1,fore:.88,bend:0,belly:.09,rw:.06,lw:.05,tilt:.55,sp:.02,tipY:.4,f:[]},
sbr:{tail:.27,body:.2,neck:.45,head:.045,hip:.18,up:.38,quad:1,fore:1.4,bend:0,belly:.1,rw:.06,lw:.05,tilt:.6,sp:.015,tipY:.6,f:[]},
sst:{tail:.33,body:.22,neck:.38,head:.05,hip:.2,up:.2,quad:1,fore:1,bend:0,belly:.11,rw:.065,lw:.05,tilt:.6,sp:.02,tipY:.6,f:[]},
sma:{tail:.28,body:.17,neck:.5,head:.045,hip:.19,up:.16,quad:1,fore:1,bend:0,belly:.09,rw:.055,lw:.045,tilt:.5,sp:.015,tipY:.6,f:[]},
ste:{tail:.3,body:.3,neck:.12,head:.07,hip:.23,up:-.04,quad:1,fore:.62,bend:.3,belly:.12,rw:.065,lw:.05,tilt:.6,sp:.02,tipY:.8,f:['plates','tsp']},
ank:{tail:.36,body:.36,neck:.1,head:.1,hip:.11,up:0,quad:1,fore:.95,bend:0,belly:.07,rw:.1,lw:.08,tilt:.4,sp:.01,tipY:.9,f:['armor']},
had:{tail:.38,body:.25,neck:.15,head:.15,hip:.26,up:.1,quad:1,fore:.78,bend:.5,belly:.12,rw:.06,lw:.05,tilt:.4,sp:.03,tipY:.7,f:['duck']},
cer:{tail:.25,body:.36,neck:.05,head:.3,hip:.2,up:0,quad:1,fore:.9,bend:.2,belly:.13,rw:.075,lw:.055,tilt:.5,sp:.015,tipY:.6,f:['frill']},
pac:{tail:.4,body:.2,neck:.12,head:.1,hip:.3,up:.1,quad:0,arm:.08,bend:1,belly:.11,rw:.05,lw:.04,tilt:.25,sp:.015,tipY:.6,f:['dome']},
ig:{tail:.37,body:.22,neck:.17,head:.1,hip:.28,up:.12,quad:1,fore:.8,bend:.6,belly:.12,rw:.055,lw:.045,tilt:.35,sp:.02,tipY:.7,f:['thumb']},
psi:{tail:.4,body:.22,neck:.1,head:.14,hip:.28,up:.05,quad:0,arm:.1,bend:1,belly:.1,rw:.05,lw:.035,tilt:.35,sp:.01,tipY:.7,f:['beak','frillS']}
};
const PERC={'Triassic':0xe08a3c,'Jurassic':0x5fb36b,'Cretaceous':0x4a8fd9};
const perCol=p=>PERC[p.split(' ').pop()]||0x999999;
const dD=d=>Math.min(5.8,Math.max(1.3,d[2]*.2));
const dRatio=d=>{const D=dD(d),r=d[2]/D;return r>=1?`1:${r.toFixed(1).replace('.0','')}`:`${(D/d[2]).toFixed(1)}:1 (enlarged)`};
const BC=[],BS=[],BK=[];
function smoothPts(p,it=2){for(let k=0;k<it;k++){const n=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];n.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}n.push(p[p.length-1]);p=n}return p}
function sampleLine(p,n){const d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const tot=d[d.length-1],o=[];let j=0;for(let i=0;i<n;i++){const t=tot*i/(n-1);while(j<p.length-2&&d[j+1]<t)j++;const k=(t-d[j])/((d[j+1]-d[j])||1);o.push([p[j][0]+(p[j+1][0]-p[j][0])*k,p[j][1]+(p[j+1][1]-p[j][1])*k])}return o}
function buildSkel(d,idx,cx,cz,yaw,D){
  const A=ARCH[d[1]],F=new Set(A.f);(d[10]||[]).forEach(x=>x[0]==='-'?F.delete(x.slice(1)):F.add(x));
  const Ls=A.tail+A.body+A.neck+A.head,u=D/Ls,cs=Math.cos(yaw),sn=Math.sin(yaw);
  const W=(x,y,z=0)=>[cx+(x*cs+z*sn)*u,.28+y*u,cz+(-x*sn+z*cs)*u];
  const cyl=(a,b,r)=>BC.push([...W(...a),...W(...b),Math.max(r*u,.005),idx]);
  const cone=(a,b,r)=>BK.push([...W(...a),...W(...b),Math.max(r*u,.004),idx]);
  const sph=(a,rx,ry,rz)=>BS.push([...W(...a),Math.max(rx*u,.005),Math.max(ry*u,.005),Math.max(rz*u,.005),yaw,idx]);
  const hip=A.hip,sh=A.quad?hip*A.fore:hip*1.04;
  const pts=smoothPts([[-A.tail,hip*A.tipY],[-A.tail*.55,hip*.86],[0,hip],[A.body*.5,(hip+sh)/2+.006],[A.body,sh],[A.body+A.neck*.5,sh+A.up*.55],[A.body+A.neck,sh+A.up]]);
  const N=Math.max(18,Math.round(18+D*6)),sp=sampleLine(pts,N);
  const rad=x=>.006+.014*Math.sin(Math.PI*Math.min(1,Math.max(0,(x+A.tail)/Ls*1.1)));
  sp.forEach(([x,y],i)=>{const r=rad(x);sph([x,y,0],r,r*.9,r*.9);if(i)cyl([sp[i-1][0],sp[i-1][1],0],[x,y,0],r*.5);
    const inBody=x>-A.tail*.1&&x<A.body*1.02,inNeck=F.has('neckSp')&&x>=A.body&&x<A.body+A.neck;
    if((inBody||inNeck)&&i%2===0){const h=F.has('sail')&&inBody?.07+.06*Math.sin(Math.PI*Math.min(1,(x+.02)/(A.body+.04))):inNeck?.07:A.sp;cyl([x,y,0],[x,y+h,0],.003)}
    if(x>A.body*.12&&x<A.body*.97&&i%2===1)[-1,1].forEach(s=>{cyl([x,y,0],[x+.004,y-A.belly*.5,s*A.rw],.003);cyl([x+.004,y-A.belly*.5,s*A.rw],[x+.014,y-A.belly,s*A.rw*.4],.003)});
    if(F.has('plates')&&x>A.body*.02&&x<A.body+A.neck*.4&&i%2===0){const k=Math.sin(Math.PI*(x/(A.body+A.neck*.4)));sph([x,y+.05+.045*k,(i%4===0?1:-1)*.01],.02,.03+.03*k,.004)}
    if(F.has('tsp')&&i<N*.2&&i%3===0)[-1,1].forEach(s=>cone([x,y,s*.01],[x-.03,y+.08,s*.035],.006));
  });
  sph([0,hip,0],.03,.035,.04);cyl([0,hip,0],[-.045,hip-.04,0],.01);
  [-1,1].forEach(s=>{const z=s*A.lw,h=hip,b=A.bend;
    const J=[0,h*.97,z],K=b?[b*h*.34,h*.52,z]:[.004,h*.5,z],An=b?[-b*h*.1,h*.13,z]:[0,h*.1,z],Fo=[b*h*.06,.012,z],r=A.quad?.017:.012;
    cyl(J,K,r);cyl(K,An,r*.8);cyl(An,Fo,r*.6);
    if(A.quad)sph(Fo,.026,.012,.022);else{for(let k=-1;k<2;k++)cone(Fo,[Fo[0]+.045+h*.05,.01,z+k*.014],.006);if(F.has('sickle'))cone([Fo[0]+.01,.05,z],[Fo[0]+.07,.01,z],.007)}
    if(A.quad){const zs=s*A.rw*.9,S0=[A.body,sh*.97,zs],E=[A.body+.008,sh*.5,zs*1.05],Wr=[A.body+.006,.015,zs*1.05];cyl(S0,E,r*.9);cyl(E,Wr,r*.7);sph(Wr,.024,.011,.02)}
    else{const L1=A.arm*(F.has('tinyArm')?.4:1)*(F.has('wing')?1.8:1),zs=s*.04,S0=[A.body,sh*.9,zs],E=[A.body+L1*.45,sh*.9-L1*.6,zs*1.1],H=[A.body+L1*.9,sh*.9-L1*.85,zs*1.2];
      cyl(S0,E,.008);cyl(E,H,.006);const cl=F.has('claws')?.1:.03;for(let k=0;k<2;k++)cone(H,[H[0]+cl*.8,H[1]-cl*.5-k*.01,H[2]+(k-.5)*.012],.005+(F.has('claws')?.003:0));
      if(F.has('wing'))for(let k=0;k<6;k++)cyl(H,[H[0]-.012*k,H[1]+.02-k*.004,H[2]+s*(.035+k*.012)],.0025)}
    if(F.has('thumb')&&A.quad)cone([A.body+.006,.05,s*A.rw*.9],[A.body+.03,.08,s*A.rw*.9],.008);
  });
  const H0=sp[N-1],tl=A.tilt,dx=Math.cos(tl),dy=-Math.sin(tl),hl=A.head,hp=t=>[H0[0]+dx*hl*t,H0[1]+dy*hl*t],hh=hl*.2*(F.has('duck')?.8:1);
  for(let k=0;k<5;k++){const [x,y]=hp(.12+k*.2),sc=1-k*.12;sph([x,y,0],hl*.13,hh*sc*(F.has('croc')&&k>1?.6:1),hh*.85*sc)}
  for(let k=0;k<4;k++){const [x,y]=hp(.2+k*.2);sph([x,y-hh*.9,0],hl*.12,hh*.35,hh*.6*(1-k*.1))}
  if(F.has('teeth'))for(let k=0;k<7;k++){const [x,y]=hp(.3+k*.09);[-1,1].forEach(s=>cone([x,y-hh*.9,s*hh*.55],[x,y-hh*.9-hl*.1,s*hh*.55],.003))}
  if(F.has('beak')){const [x,y]=hp(1);cone([x,y,0],[x+dx*hl*.12,y+dy*hl*.12-.002,0],hh*.5)}
  if(F.has('duck')){const [x,y]=hp(1);sph([x,y-hh*.2,0],hl*.08,hh*.55,hh*1.1)}
  if(F.has('horn3')){const [x,y]=hp(.45);[-1,1].forEach(s=>cone([x,y+hh,s*hh*.7],[x+hl*.62,y+hh+hl*.18,s*hh*1.05],.011));const [nx,ny]=hp(.95);cone([nx,ny+hh*.6,0],[nx+hl*.04,ny+hh*.6+hl*.14,0],.012)}
  if(F.has('hornN')){const [nx,ny]=hp(.92);cone([nx,ny+hh*.6,0],[nx+hl*.02,ny+hh*.6+hl*.2,0],.012)}
  if(F.has('hornC')){const [x,y]=hp(.4);[-1,1].forEach(s=>cone([x,y+hh*.9,s*hh*.5],[x+hl*.1,y+hh*.9+hl*.22,s*hh*.9],.011))}
  if(F.has('frill')||F.has('frillSp')){const fr=hl*.55;sph([H0[0]-.01,H0[1]+hl*.22,0],.012,fr*.8,fr*.85);
    if(F.has('frillSp'))for(let k=-3;k<=3;k++){const a=k*.38;cone([H0[0]-.012,H0[1]+hl*.22+Math.cos(a)*fr*.7,Math.sin(a)*fr*.75],[H0[0]-.03,H0[1]+hl*.22+Math.cos(a)*fr*1.15,Math.sin(a)*fr*1.3],.007)}}
  if(F.has('frillS'))sph([H0[0]-.005,H0[1]+hl*.12,0],.008,hl*.28,hl*.3);
  if(F.has('crestR')){const [x,y]=hp(.35);sph([x,y+hh*1.2,0],hl*.2,hl*.22,.008)}
  if(F.has('crestL')){const [x,y]=hp(.85),pp=[[x,y+hh*.6],[H0[0]+hl*.35,H0[1]+hl*.5],[H0[0]-hl*.3,H0[1]+hl*.78],[H0[0]-hl*.9,H0[1]+hl*.55],[H0[0]-hl*1.25,H0[1]+hl*.2]];for(let k=0;k<pp.length-1;k++)cyl([...pp[k],0],[...pp[k+1],0],.011)}
  if(F.has('dome')){const [x,y]=hp(.3);sph([x,y+hh*.9,0],hl*.2,hl*.2,hl*.17)}
  if(F.has('crestDil')){const [x,y]=hp(.55);[-1,1].forEach(s=>sph([x,y+hh*1.25,s*hh*.25],hl*.22,hl*.09,.004))}
  if(F.has('club')){const t=sp[0];sph([t[0],t[1],0],.045,.035,.05)}
  if(F.has('armor'))for(let k=0;k<10;k++){const x=A.body*.05+k*(A.body*.9/10);[-1,0,1].forEach(r=>sph([x,hip+.02+(r===0?.012:0),r*A.rw*.8],.016,.008,.014))}
}
const boneMat=new THREE.MeshPhongMaterial({color:0xffffff,shininess:18});
function boneMeshes(f){
  const col=i=>new THREE.Color().setHSL(.11,.3,.6+((i*37)%10)/50);
  const mk=(arr,geo,kind)=>{const im=new THREE.InstancedMesh(geo,boneMat,arr.length);
    arr.forEach((b,i)=>{
      if(kind==='s'){V.set(b[0],b[1],b[2]);Q.setFromAxisAngle(UP,b[6]);SV.set(b[3],b[4],b[5])}
      else{const dx=b[3]-b[0],dy=b[4]-b[1],dz=b[5]-b[2],len=Math.hypot(dx,dy,dz)||.001;V.set((b[0]+b[3])/2,(b[1]+b[4])/2,(b[2]+b[5])/2);SV.set(b[6],len,b[6]);Q.setFromUnitVectors(UP,TV.set(dx/len,dy/len,dz/len))}
      M4.compose(V,Q,SV);im.setMatrixAt(i,M4);im.setColorAt(i,col(b[b.length-1]))});
    im.frustumCulled=false;f.g.add(im)};
  mk(BC,new THREE.CylinderGeometry(1,1,1,6,1),'c');mk(BS,new THREE.SphereGeometry(1,8,6),'s');mk(BK,new THREE.ConeGeometry(1,1,5),'k');
}
const DPOS=DINO.map((d,i)=>({x:-23.8+(i%8)*6.8,z:-17.4+Math.floor(i/8)*5.8}));
function dinoSheet(i){const d=DINO[i];
  openPanel('dino',d[0],`<div class="dh"><div class="dcol" style="background:#${perCol(d[4]).toString(16).padStart(6,'0')}"></div><div><div class="dsub">${esc(d[4])} · ${esc(d[5])} million years ago</div><div class="dsub">Named ${d[8]}</div></div></div>
   <div class="stats"><div><b>${d[2]} m</b><span>length</span></div><div><b style="font-size:16px">${esc(d[3])}</b><span>mass</span></div><div><b style="font-size:16px">${esc(d[6])}</b><span>diet</span></div></div>
   <div class="say">${esc(d[9])}</div>
   <p class="mut">Found in ${esc(d[7])}. Skeleton shown at ${esc(dRatio(d))} scale. Sizes and weights are scientific estimates and change as new fossils turn up.</p>
   <div class="rrow"><button class="btn" id="dp">‹ Previous</button><button class="btn" id="dn">Next ›</button><span class="sp"></span><button class="btn pri" id="dg">Guide me here</button></div>`);
  $('#dp').onclick=()=>dinoSheet((i+49)%50);$('#dn').onclick=()=>dinoSheet((i+1)%50);
  $('#dg').onclick=()=>{if(P.floor!==-2){toast('The Dinosaur Museum is on the Sub-basement. Take the elevator down.',4);return}closePanel(true);const p=DPOS[i];setGuideT(p.x,p.z+1.8,-2,d[0],{x:p.x,z:p.z,w:dD(d)+.6})}}
function dinoIndex(){let per='All',q='';
  openPanel('dindex','Dinosaur guide',`<input type="search" id="dq" placeholder="Search 50 dinosaurs" autocomplete="off"><div class="chips" id="dchips">${['All','Triassic','Jurassic','Cretaceous'].map(x=>`<button class="chip${x==='All'?' on':''}" data-p="${x}">${x}</button>`).join('')}</div><div id="dres"></div>`);
  const run=()=>{$('#dres').innerHTML=DINO.map((d,i)=>({d,i})).filter(o=>(per==='All'||o.d[4].includes(per))&&(!q||o.d[0].toLowerCase().includes(q))).map(o=>`<button class="row" data-i="${o.i}"><span class="sw2" style="background:#${perCol(o.d[4]).toString(16).padStart(6,'0')}"></span><span class="rt">${esc(o.d[0])}<small>${esc(o.d[4])} · ${o.d[2]} m · ${esc(o.d[6])}</small></span><span class="chev">›</span></button>`).join('')||'<p class="mut">No match.</p>'};
  $('#dq').oninput=e=>{q=e.target.value.trim().toLowerCase();run()};
  $('#dchips').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;per=b.dataset.p;document.querySelectorAll('#dchips .chip').forEach(x=>x.classList.toggle('on',x===b));run()};
  $('#dres').onclick=e=>{const b=e.target.closest('[data-i]');if(b)dinoSheet(+b.dataset.i)};run()}

const fM=mkFloor(-2,'Sub-basement · Dinosaur Museum',{floor:0x2a2c31,ceil:0x131417,wall:0x1d2024,trim:0x3a3d44,shine:40,lights:[[-20,6.5,-12,0xffe3b8,.75,24],[-7,6.5,-12,0xffe3b8,.75,24],[7,6.5,-12,0xffe3b8,.75,24],[20,6.5,-12,0xffe3b8,.75,24],[-20,6.5,8,0xffe3b8,.75,24],[-7,6.5,8,0xffe3b8,.75,24],[7,6.5,8,0xffe3b8,.75,24],[20,6.5,0,0xbcd4ff,.5,24]]});
DINO.forEach((d,i)=>{const p=DPOS[i],D=dD(d);
  fM.box(0x44474f,p.x,.14,p.z,D+.9,.28,1.9);fM.colBox(p.x,p.z,D+.9,1.9);
  buildSkel(d,i,p.x,p.z,0,D);
  const pc=perCol(d[4]),tex=canvasTex(256,96,(g,w,h)=>{g.fillStyle='#17191d';g.fillRect(0,0,w,h);g.fillStyle='#'+pc.toString(16).padStart(6,'0');g.fillRect(0,0,w,8);g.fillStyle='#f3ead8';g.textAlign='center';g.font='700 27px Figtree, sans-serif';g.fillText(d[0],w/2,44);g.font='15px Figtree, sans-serif';g.fillStyle='#bba98a';g.fillText(`${d[4]} · ${d[2]} m`,w/2,68);g.fillText(d[6],w/2,86)});
  fM.box(0x2a2c31,p.x,.3,p.z+1.12,1.05,.6,.36);fM.plane(.98,.36,basic({map:tex}),p.x,.68,p.z+1.12,0,-.75);
  fM.proxy('dino',p.x,1.1,p.z,D+.6,2.2,2.2,{i});
});
boneMeshes(fM);
fM.sign('DINOSAUR HALL','Triassic → Jurassic → Cretaceous',0,5.2,-21.8,6);
fM.sign('TRIASSIC','252–201 million years ago',-13.6,4,-21.8,4);fM.sign('JURASSIC','201–145 million years ago',13.6,4,-21.8,4);
// info kiosk
fM.box('woodD',3.4,.5,17.4,1.4,1,.7);fM.box('dark',3.4,1.2,17.2,1,.7,.08);fM.plane(.9,.55,basic({map:signTex('DINO GUIDE','Tap to browse')}),3.4,1.2,17.15,Math.PI);fM.colBox(3.4,17.4,1.4,.7);fM.proxy('dkiosk',3.4,1,17.4,1.5,1.6,.9);
addNPC(fM,-3.4,-14.3,{yaw:Math.PI});addNPC(fM,10.2,-2.9,{yaw:1});addNPC(fM,-17,8.7,{yaw:-1});
fM.flush();
