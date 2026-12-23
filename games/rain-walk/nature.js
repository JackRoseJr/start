// Seven more trails. Each place is a small recipe over the same kit: scatter, ground, water, buildings.
const Shop={};                                   // plant shapes, grown only when a place first needs them
const shape=(k,f)=>()=>Shop[k]||(Shop[k]=f());
const GEO={
  rockA:shape('rockA',()=>makeRock(3,5)),rockB:shape('rockB',()=>makeRock(11,5,7)),rockC:shape('rockC',()=>makeRock(23,5,15)),pebA:shape('pebA',()=>makeRock(31,1)),pebB:shape('pebB',()=>makeRock(47,1,6)),
  sprig:shape('sprig',()=>makeSprig(1)),creep:shape('creep',()=>makeSprig(3,'creeper')),tuft:shape('tuft',()=>makeSprig(4,'tuft')),
  fern:shape('fern',()=>makeFern(5)),fernB:shape('fernB',()=>makeFern(6)),broad:shape('broad',()=>makeBroad(7)),
  bush:shape('bush',()=>makeBush(9,1.0,1.15,46)),bushB:shape('bushB',()=>makeBush(10,1.15,.95,46,'creeper')),
  banana:shape('banana',()=>makeBanana(12)),monstera:shape('monstera',()=>makeBanana(17,'monstera',7,.95)),palm:shape('palm',()=>makePalm(13,2.3)),palmLow:shape('palmLow',()=>makePalm(14,.5)),coco:shape('coco',()=>makePalm(61,6.2)),bamboo:shape('bamboo',()=>makeBamboo(62)),
  litA:shape('litA',()=>litterVariant(0)),litB:shape('litB',()=>litterVariant(1)),litC:shape('litC',()=>litterVariant(3)),
  spruce:shape('spruce',()=>makeConifer(71,{H:22,r:.34,from:.50,L:3.6,n:64,dead:26,moss:.45})),spruceB:shape('spruceB',()=>makeConifer(72,{H:25,r:.42,from:.60,L:3.2,n:56,dead:34,moss:.6})),
  firFar:shape('firFar',()=>makeConifer(73,{H:17,r:.28,from:.12,L:3.2,n:44,w:.85,sides:5})),
  firSnow:shape('firSnow',()=>makeConifer(74,{H:5.6,r:.10,from:.05,L:1.75,n:62,w:.72,snow:1})),firSnowB:shape('firSnowB',()=>makeConifer(75,{H:9,r:.16,from:.10,L:2.3,n:74,w:.70,snow:1})),
  bareSnow:shape('bareSnow',()=>makeBare(81,{H:7.5,r:.075,bend:.42,fork:5,split:.18,dep:3,cards:1,tw:1.5,moss:0,snow:1})),bareSnowB:shape('bareSnowB',()=>makeBare(82,{H:9,r:.09,bend:.5,fork:4,split:.25,dep:3,cards:1,tw:1.7,moss:0,snow:1,dir:V3(.5,1,0),pull:V3(.25,-.1,0)})),
  bushSnow:shape('bushSnow',()=>makeBush(83,1.1,1.5,26,'snowtwig')),
  bare:shape('bare',()=>makeBare(84,{H:17,r:.30,bend:.30,fork:4,split:.45,dep:3,cards:1,tw:2.3})),bareB:shape('bareB',()=>makeBare(85,{H:14,r:.23,bend:.36,fork:4,split:.35,dep:3,cards:1,tw:2.1})),
  scrub:shape('scrub',()=>makeBare(86,{H:4.6,r:.08,bend:.55,fork:5,split:.12,dep:3,cards:1,tw:1.2})),
  goldA:shape('goldA',()=>makeBare(87,{H:14,r:.27,bend:.30,fork:5,split:.35,dep:3,cards:3,tw:1.9,leaf:'maple'})),goldB:shape('goldB',()=>makeBare(88,{H:9,r:.16,bend:.36,fork:5,split:.28,dep:3,cards:3,tw:1.5,leaf:'maple'})),
  woodA:shape('woodA',()=>makeWood(91,{H:11,r:.085,lean:2.6,br:12,lv:8})),woodB:shape('woodB',()=>makeWood(92,{H:13,r:.12,lean:1.4,br:13,lv:8})),woodC:shape('woodC',()=>makeWood(93,{H:9.5,r:.06,lean:3.2,br:9,lv:7})),
  street:shape('street',()=>makeWood(94,{H:8.5,r:.17,lean:.5,br:20,lv:10})),dome:shape('dome',()=>makeBush(95,3.4,3.2,150,'bush')),
  arch:shape('arch',()=>makeArch(96)),roots:shape('roots',()=>makeRoots(15)),
  treeA:shape('treeA',()=>makeTree(21,{H:19,r:.42,vines:170,puff:1.0,crown:70,cr:4.6,liana:4,boughs:[{y:5.2,yaw:.15,len:5.2,rise:.9,beard:5,leaf:2.4,spray:3,drop:2,r:.12},{y:7.4,yaw:-.7,len:5,rise:1,beard:4,leaf:3,spray:4,drop:2.6}]})),
  treeB:shape('treeB',()=>makeTree(22,{H:22,r:.55,vines:70,puff:.7,crown:80,cr:5.2,liana:5,moss:.8,boughs:[{y:4.5,yaw:-.25,len:4.6,rise:1,beard:7,leaf:1,spray:2,drop:1.3,r:.1},{y:6.6,yaw:.5,len:5.6,rise:.8,beard:5,leaf:3.2,spray:4,drop:2.8,r:.13}]})),
  farT:shape('farT',()=>makeTree(27,{H:21,r:.45,vines:70,puff:1.1,crown:46,cr:5.2,far:1})),farU:shape('farU',()=>makeTree(28,{H:17,r:.35,vines:80,puff:1.5,crown:40,cr:4.4,far:1}))};
const ROCKY=/^(rock|peb)/;
// list like 'fern:30 bush:40' to instanced sets
const stock=list=>(P,M)=>Object.fromEntries(list.trim().split(/\s+/).map(s=>{const[k,n]=s.split(':');return[k,{geo:GEO[k](),mat:ROCKY.test(k)?M.rock:M.leaf,max:+n}]}));
const colsFor=(near,wide=62)=>{const a=[];for(let d=-wide;d<-14;d+=4.5)a.push(d);for(let d=-14;d<-near;d+=1.1)a.push(d);for(let d=-near;d<near;d+=.22)a.push(d);for(let d=near;d<14;d+=1.1)a.push(d);for(let d=14;d<=wide;d+=4.5)a.push(d);return a};

function kit(W,c,idx,T,salt){
  const R=rng(idx*7919+salt),r=(a,b)=>a+(b-a)*R(),pick=a=>a[R()*a.length|0],t0=idx*CL,rocks=[];c.idx=idx;c.group.position.set(0,0,-t0);c.solid.length=0;c.drips=[];c.lights=[];for(const k in c.inst)c.inst[k].count=0;
  const b=new Solid,wt={p:[],t:[],i:[]},ft={p:[],t:[],i:[]},fr={p:[],t:[],z:[],i:[]};
  const sheet=(o,P,H,seed)=>{const n=o.p.length/3;for(const[q,u,v]of P){o.p.push(...q);o.t.push(u,v,H,seed)}o.i.push(n,n+1,n+2,n,n+2,n+3)};
  const E={eave(a0,a1,y,o){const s=R(),H=y+.05;sheet(wt,[[b.at(a0,y,o),a0,0],[b.at(a1,y,o),a1,0],[b.at(a1,-.05,o-.12),a1,H],[b.at(a0,-.05,o-.12),a0,H]],H,s);const p=b.at(a0,0,o-.1),q=b.at(a1,0,o-.1);c.drips.push([p[0],t0-p[2],q[0],t0-q[2]])},
    eaveSide(a,y,o0,o1){const s=R(),H=y+.05;sheet(wt,[[b.at(a,y,o0),o0,0],[b.at(a,y,o1),o1,0],[b.at(a,-.05,o1),o1,H],[b.at(a,-.05,o0),o0,H]],H,s)}};
  const spot=(d,lt)=>{const t=t0+lt,x=T.x(t)+d;return{x,t,z:-lt,y:T.height(x,t),sh:T.shade?T.shade(d,x,t):1,d}};
  const K={R,r,pick,t0,rocks,b,E,spot,c,W,T,solid:c.solid,
    // growth: kind, metres right, metres on, scale; o: gloss, up, squash, bright, hue, yaw, lean
    plant(k,d,lt,s,o={}){const p=spot(d,lt),l=o.lean??.12;if(T.gold&&(k=='grass'||k=='tuft'))o={...o,hue:2.16+R()*.30,br:(o.br||1)*1.15};W.put(c,k,p.x,p.y+(o.up??-.02),p.z,o.yaw??r(0,TAU),s,s*(o.sq||1),s,p.sh*(o.br||1),o.hue??R(),o.gl??.5,r(-l,l),r(-l,l));if(o.solid)c.solid.push([p.x,p.t,o.solid*s]);return p},
    rock(d,lt,s,moss,o={}){const p=spot(d,lt),k='rock'+pick(['A','B','C']),sx=s*r(.8,1.35),sy=s*r(.62,.95)*(o.flat||1),sz=s*r(.8,1.3),y=p.y+sy*(.5-(o.sink??.3));W.put(c,k,p.x,y,p.z,o.yaw??r(0,TAU),sx,sy,sz,p.sh,R(),moss,o.tx??r(-.2,.2),o.tz??r(-.2,.2));rocks.push([p.x,p.t,s,d]);if(s>.34&&!o.ghost)c.solid.push([p.x,p.t,s*1.02]);return{...p,top:y+sy*.72,s}},
    pebbles(n,f,s0=.018,s1=.05,moss=.1){for(let i=0;i<n;i++){const lt=r(0,CL),p=spot(f(t0+lt),lt),s=r(s0,s1)*(R()<.12?2.3:1);W.put(c,i%2?'pebA':'pebB',p.x,p.y+s*.1,p.z,r(0,TAU),s*r(.8,1.5),s*r(.5,.9),s,p.sh,R(),r(0,moss),r(-.3,.3),r(-.3,.3))}},
    frame(t,s=1){const h=Math.atan2(T.x(t+2)-T.x(t-2),4);b.frame(T.x(t),(T.level??T.y)(t),-(t-t0),h,s)},
    fall(P,H,seed){sheet(ft,P,H,seed)},
    // flame, sparks, embers, smoke at a point: kind, half width, height
    fire(p,kind,w,h,seed=R()){const n=fr.p.length/3;for(const q of kind==2?[[-1,-1],[1,-1],[1,1],[-1,1]]:[[-1,0],[1,0],[1,1],[-1,1]]){fr.p.push(...p);fr.t.push(q[0],q[1],kind,seed);fr.z.push(w,h)}fr.i.push(n,n+1,n+2,n,n+2,n+3)},
    light(p,k,col){c.lights.push([p[0],p[1],p[2],k,col||[1,.66,.34]])},
    // rock face: a bulging wall from (a0..a1) along the trail at offset o(a), rising H(a), with side +1/-1 facing back to the trail
    wall(side,o,H,col,seed,opt={}){const na=opt.na||18,nh=opt.nh||12,L=CL,sc=opt.sc||1,P=[];const pt=(i,j)=>{const u=i/na,v=j/nh,t=t0+u*L,h=H(t),y=h*v+(opt.y0||-1),d0=o(t);const nz=(noise3(t*.13*sc+50,y*.17*sc+50,side*7+50,seed|0)-.5)*(opt.b1||3.2)+(noise3(t*.42*sc+50,y*.55*sc+50,side*3+50,seed+3|0)-.5)*(opt.b2||1.3)+(noise3(t*1.3+50,y*1.7+50,side+50,seed+7|0)-.5)*.35;
        const lean=(opt.lean??.25)*v*h*.5+(opt.step?Math.floor(v*opt.step)/opt.step*h*.22:0);const dd=d0+Math.max(-1.4,nz)+lean;return[u*L,y,side*dd,T.x(t)]};
      const G=[];for(let i=-1;i<=na+1;i++){G.push([]);for(let j=0;j<=nh+1;j++){const q=pt(i,j);G[i+1].push([q[3]+q[2],q[1],-q[0]])}}const nrm=(i,j)=>{const A=G[i][j],B=G[i+2]?.[j]||G[i+1][j],C=G[i+1][Math.max(0,j-1)],D=G[i+1][Math.min(nh+1,j+1)];const u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[D[0]-C[0],D[1]-C[1],D[2]-C[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1,s=n[0]*side>0?-1:1;return n.map(x=>x/l*s)};
      const sv=[b.O,b.F,b.R];b.O=[0,0,0];b.F=[1,0];b.R=[0,1];for(let i=0;i<na;i++)for(let j=0;j<nh;j++){const q=(a,e)=>[G[a+1][e][0],G[a+1][e][1],G[a+1][e][2]],n=(a,e)=>nrm(a,e);const sd=(seed*.137)%1;b.quad([q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)],[n(i,j),n(i+1,j),n(i+1,j+1),n(i,j+1)],[[0,0],[0,0],[0,0],[0,0]],col,opt.kind||20,sd,opt.moss??.6)}[b.O,b.F,b.R]=sv},
    // ground sheet; f(d,x,t) gives [path, shade, moss]
    *land(f){const g=c.land.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,A=g.attributes.aG.array,D=T.cols,nx=D.length;
      for(let j=0;j<=TROWS;j++){const lt=j/TROWS*CL,t=t0+lt,X=T.x(t),e=.09;for(let i=0;i<nx;i++){const d=D[i],x=X+d,k=j*nx+i,y=T.height(x,t),hx=T.height(x+e,t)-y,hz=y-T.height(x,t+e);P[k*3]=x;P[k*3+1]=y;P[k*3+2]=-lt;const a=-hx/e,q=-hz/e,l=Math.hypot(a,1,q);N[k*3]=a/l;N[k*3+1]=1/l;N[k*3+2]=q/l;
          const v=f(d,x,t);let ao=1;for(const o of rocks){const u=o[0]-x,w=o[1]-t,DD=u*u+w*w,m=o[2]*1.7;if(DD<m*m)ao*=lerp(.42,1,smooth(.55,1,Math.sqrt(DD)/m))}A[k*4]=v[0];A[k*4+1]=v[1]*ao;A[k*4+2]=v[2];A[k*4+3]=T.paved?d:d/8}if(j%22==21)yield}
      for(const n of['position','normal','aG'])g.attributes[n].needsUpdate=true;g.computeBoundingSphere()},
    water(){const w=c.river.geometry,p3=w.attributes.position.array,ar=w.attributes.aR.array;for(let j=0;j<=RR;j++){const lt=j/RR*CL,t=t0+lt,sh=T.shore(t)-1.1,Wd=T.width(t)+2.2,ra=T.rapid?T.rapid(t):0;for(let i=0;i<=RC;i++){const u=i/RC,s=u<.5?.5*Math.pow(u*2,1.35):1-.5*Math.pow((1-u)*2,1.35),d=sh+s*Wd,x=T.x(t)+d,k=j*(RC+1)+i;let f=ra*.55*S(Math.PI*u);for(const o of rocks){if(o[3]<sh)continue;const a=(x-o[0])/(o[2]*1.1),e=o[1]-t;if(e>-.7&&e<4.2)f+=.62*Math.exp(-a*a*1.3)*(e<0?1+e/.7:1-e/4.2)}p3[k*3]=x;p3[k*3+1]=0;p3[k*3+2]=-lt;ar[k*4]=d;ar[k*4+1]=t;ar[k*4+2]=Math.max(0,-T.height(x,t));ar[k*4+3]=Math.min(1,f)}}
      w.attributes.position.needsUpdate=w.attributes.aR.needsUpdate=true;w.computeBoundingSphere()},
    done(){const mesh=(key,o,mat,ord)=>{if(!o.p.length&&!c[key])return;if(!c[key]){c[key]=new THREE.Mesh(new THREE.BufferGeometry,mat);c[key].renderOrder=ord;c.group.add(c[key])}c[key].geometry.dispose();const w=new THREE.BufferGeometry;w.setAttribute('position',new THREE.Float32BufferAttribute(o.p,3));w.setAttribute('aT',new THREE.Float32BufferAttribute(o.t,4));w.setIndex(o.i);if(o.p.length)w.computeBoundingSphere();c[key].geometry=w;c[key].visible=o.p.length>0};
      if(b.p.length||c.town){const G=b.build();if(!c.town){c.town=new THREE.Mesh(G,W.m.solid);c.group.add(c.town)}else{c.town.geometry.dispose();c.town.geometry=G}c.town.visible=b.p.length>0}
      mesh('pour',wt,W.m.runoff,3);mesh('falls',ft,W.m.fall,3);mesh('fire',fr,W.m.fire,4);if(c.fire&&fr.p.length){c.fire.geometry.setAttribute('aZ',new THREE.Float32BufferAttribute(fr.z,2));c.fire.frustumCulled=false}for(const k of['town','fire'])if(c[k])c[k].layers.enable(1);
      for(const k in c.inst){const m=c.inst[k];m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true;m.visible=m.count>0;m.computeBoundingSphere()}c.group.visible=true}};
  return K}

const rough=(x,t,k=1)=>((n2(x*1.25+7,t*1.25)-.5)*.17+(n2(x*3.7,t*3.7)-.5)*.06)*k;
const pathMask=(d,x,t,w)=>smooth(w+.45,w-.25,Math.abs(d+(n2(x*.9+3,t*.9)-.5)*.5));
const dayset=(o)=>({deep:[.02,.05,.05],torch:0,sat:1.05,fog:1,...o});
// morning, dusk and night follow from a place's own daylight unless it brings its own
function lights(day,over={}){const m=(a,k,t=[1,1,1])=>a.map((v,i)=>v*k*t[i]);
  return{day,morning:{...day,sky:m(day.sky,.95),lo:day.lo.map((v,i)=>lerp(v,day.hi[i],.45)),fog:day.fog*1.9,sun:day.sun&&m(day.sun,.55,[1,.9,.72]),sat:day.sat*.95},
    dusk:{...day,sky:m(day.sky,.42,[.96,.96,1.25]),lo:m(day.lo,.42,[.95,.95,1.3]),hi:m(day.hi,.40,[.98,.95,1.3]),gnd:m(day.gnd,.5),deep:m(day.deep,.5),blue:[0,0,0],sun:day.sun&&m(day.sun,.35,[1.2,.62,.35]),glow:.6,exp:day.exp*.98},
    night:{...day,sky:[.030,.038,.056],lo:[.0045,.0070,.0090],hi:[.014,.019,.028],gnd:[.004,.005,.005],deep:m(day.deep,.12),blue:[0,0,0],sun:null,exp:1.15,torch:1,sat:1,glow:1,fog:day.fog*.9},...over}}

// ---------------------------------------------------------------- autumn park by a still pond
const Park={name:'Autumn park',blurb:'Fallen leaves, a still pond, and ducks going nowhere in particular.',arriving:'Going out to the park',
  start:42,gaze:-.28,land:'ground',river:true,still:1,flat:true,minD:-2.2,cols:colsFor(5.4),reflect:true,
  def:{rain:0,mist:.35,light:'day',umb:'off'},sound:{water:.10,wind:.5,birds:.35,foot:'leaves'},flake:'leaf',
  u:{path:[.62,.66,.72,.45],floor:[1.25,.95,.80,1.25],leafy:.62,grass:.25,murk:.25,mud:[.060,.048,.036],open:.30,ridge:0,cloud:.9,line:0},
  light:lights(dayset({sky:[.90,.94,.99],lo:[.20,.22,.22],hi:[.66,.71,.77],gnd:[.075,.062,.046],deep:[.020,.024,.020],blue:[.20,.34,.56],exp:1.0,sat:1.14,fog:.30})),
  x:t=>2.6*S(t*.038)+1.1*S(t*.091+1.3),y:t=>.42+.06*S(t*.08),shore:t=>2.7+.8*S(t*.061+2)+.35*S(t*.17),width:t=>17+4*S(t*.027+1),
  height(x,t){const d=x-this.x(t),r=this.shore(t),w=this.width(t),y=this.y(t);if(d<1.3)return y+rough(x,t,.45)+Math.max(0,-d-1.4)*.055*(.4+n2(x*.2,t*.2)*1.4);if(d<r){const q=(d-1.3)/(r-1.3);return lerp(y,-.02,q*q*(3-2*q))+rough(x,t,.5)*(1-q)}if(d<r+w){return-.02-1.1*Math.pow(S(Math.PI*(d-r)/w),.45)}const e=d-r-w;return-.02+smooth(0,1.2,e)*.45+e*.05+rough(x,t,.5)},
  shade(d,x,t){return lerp(.78,1.1,n2(x*.13+30,t*.13))},
  plants:stock('goldA:9 goldB:9 bare:8 bareB:10 bush:46 bushB:70 firFar:12 litA:300 litB:300 litC:160 tuft:160 sprig:60 fern:14 rockA:8 rockB:8 rockC:8 pebA:60 pebB:60'),
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,311),{R,r,pick,t0,b}=K,T=this;
    for(let i=0;i<5;i++)K.rock(-r(1.9,6),r(0,CL),r(.15,.4),r(.3,.9));for(let i=0;i<5;i++){const lt=r(0,CL);K.rock(T.shore(t0+lt)+r(-.25,.15),lt,r(.12,.34),r(.3,.9))}K.pebbles(110,()=>r(-1.6,2.2),.012,.03,.2);
    yield*K.land((d,x,t)=>{const sh=T.shore(t),far=d-sh-T.width(t);return[d>1.6&&d<sh+1?.75:pathMask(d,x,t,1.15),T.shade(d,x,t),d<-1.5?.50+.25*n2(x*.3,t*.3):far>0?.4:.1]});K.water();yield;
    const autumn=()=>2+Math.pow(R(),.8)*.999;
    for(let i=0;i<360;i++){const e=R(),k=pick(['litA','litB','litA','litB','litC']);K.plant(k,e<.55?r(-1.7,2.3):-r(1.5,8),r(0,CL),r(.45,.95),{gl:.9,up:.02,hue:R()<.75?2+r(.25,.98):R(),lean:.35,br:1.15})}
    for(let i=0;i<110;i++)K.plant('tuft',-r(1.5,9),r(0,CL),r(.4,.9),{br:1.1});for(let i=0;i<30;i++){const lt=r(0,CL);K.plant('tuft',T.shore(t0+lt)-r(0,.5),lt,r(.5,1),{hue:.8})}for(let i=0;i<10;i++)K.plant('fern',-r(2.2,7),r(0,CL),r(.6,1),{hue:2+r(.5,.8)});
    for(let i=0;i<5;i++)K.plant(pick(['goldA','goldB']),-r(3,11),(i+R())*4,r(.8,1.15),{hue:autumn(),lean:.04,solid:.4,gl:.3});for(let i=0;i<3;i++)K.plant(pick(['bare','bareB']),-r(4,16),r(0,CL),r(.8,1.15),{lean:.03,solid:.4});
    for(let i=0;i<8;i++)K.plant(pick(['goldA','goldB','bareB','firFar']),-r(13,40),r(0,CL),r(.9,1.4),{hue:autumn(),lean:.03,gl:.3});for(let i=0;i<8;i++)K.plant('bush',-r(5,16),r(0,CL),r(.8,1.5),{br:.8});
    const bank=lt=>T.shore(t0+lt)+T.width(t0+lt);
    for(let i=0;i<34;i++){const lt=r(0,CL);K.plant('bushB',bank(lt)+r(-.2,2.6),lt,r(1.3,2.3),{gl:.9,br:.72,sq:1.05,hue:r(0,.5)})}for(let i=0;i<20;i++){const lt=r(0,CL);K.plant('bushB',bank(lt)+r(2.5,7),lt,r(2,3.2),{gl:.8,br:.6,hue:r(0,.4)})}
    for(let i=0;i<5;i++){const lt=r(0,CL);K.plant(pick(['bare','bare','bareB']),bank(lt)+r(2,16),lt,r(.95,1.4),{lean:.03})}for(let i=0;i<4;i++){const lt=r(0,CL);K.plant(pick(['goldA','goldB']),bank(lt)+r(.6,10),lt,r(.7,1.2),{hue:autumn(),lean:.04,gl:.3,br:1.1})}for(let i=0;i<5;i++){const lt=r(0,CL);K.plant('firFar',bank(lt)+r(5,26),lt,r(.8,1.25),{br:.55,lean:.02})}
    yield;
    // railings at the water, a gazebo across the pond, a lantern-roofed shelter on the lawn
    const WOODY=hex('#8b8378'),m=((idx%5)+5)%5;
    if(m==0||m==3){K.frame(t0+10,1);const o=T.shore(t0+10)-.75;for(let i=0;i<=5;i++)b.box(-5+i*2-.05,-5+i*2+.05,-.6,1.08,o-.05,o+.05,WOODY,19,.3+i*.1);b.box(-5.1,5.1,1.02,1.12,o-.08,o+.08,WOODY,19,.7);b.box(-5,5,.50,.55,o-.025,o+.025,hex('#c3c8c8'),0,.2)}
    if(m==2||m==4)gazebo(K,t0+9,bank(9)-.6);
    if(m==1){K.frame(t0+10,-1);const o=4.6,y=.35;for(const u of[-1.1,1.1])for(const v of[-.45,.45])b.box(u-.09,u+.09,-.5,2.5+y,o+v-.09,o+v+.09,WOODY,19,.2+u);for(const v of[-.45,.45])b.box(-1.5,1.5,2.4+y,2.56+y,o+v-.07,o+v+.07,WOODY,19,.5);
      b.quad([[-1.75,2.42+y,o-1.0],[1.75,2.42+y,o-1.0],[1.55,3.15+y,o],[-1.55,3.15+y,o]],[0,.8,-.6],[[0,0],[3.5,0],[3.3,1.2],[.2,1.2]],hex('#6d675d'),3,.4);b.quad([[-1.75,2.42+y,o+1.0],[1.75,2.42+y,o+1.0],[1.55,3.15+y,o],[-1.55,3.15+y,o]],[0,.8,.6],[[0,0],[3.5,0],[3.3,1.2],[.2,1.2]],hex('#6d675d'),3,.4);
      for(let i=0;i<26;i++){const p=i/26*TAU,q=(i+1)/26*TAU,rr=a=>.86*(1+.06*Math.sin(a*3+1));for(const s of[-1,1])b.quad([[0,1.32+y,o+s*.07],[0,1.32+y,o+s*.07],[Math.cos(q)*rr(q),1.32+y+Math.sin(q)*rr(q),o+s*.07],[Math.cos(p)*rr(p),1.32+y+Math.sin(p)*rr(p),o+s*.07]],[0,0,s],[[0,0],[0,0],[.86,q],[.86,p]],hex('#a4482a'),19,.6);b.quad([[Math.cos(p)*rr(p),1.32+y+Math.sin(p)*rr(p),o-.07],[Math.cos(q)*rr(q),1.32+y+Math.sin(q)*rr(q),o-.07],[Math.cos(q)*rr(q),1.32+y+Math.sin(q)*rr(q),o+.07],[Math.cos(p)*rr(p),1.32+y+Math.sin(p)*rr(p),o+.07]],[Math.cos(p),Math.sin(p),0],[[0,0],[.2,0],[.2,.1],[0,.1]],hex('#5a4030'),19,.6)}K.solid.push([T.x(t0+10)-4.6,t0+10,1.3])}
    for(let i=0;i<9;i++){const lt=r(0,CL),d=T.shore(t0+lt)+(i<5?r(2.5,6.5):r(5,T.width(t0+lt)-2));duck(K,t0+lt,d,i%3?0:1)}
    K.done()}};
function gazebo(K,t,o){const{b}=K,W2=hex('#a5703c'),G=hex('#5d6157');K.frame(t,1);const n=8,Rr=1.75,y0=.55,P=i=>[Math.cos((i+.5)/n*TAU)*Rr,Math.sin((i+.5)/n*TAU)*Rr+o+1.6];b.lathe(0,o+1.6,-.8,[[1.95,0],[1.95,y0+.8],[0,y0+.8]],hex('#7d7a70'),17,.3,8);
  for(let i=0;i<n;i++){const[a,q]=P(i),[a2,q2]=P(i+1);b.box(a-.07,a+.07,y0,y0+2.3,q-.07,q+.07,W2,19,.2);const N=[Math.cos((i+1)/n*TAU),0,Math.sin((i+1)/n*TAU)];
    b.quad([[a,y0+2.15,q],[a2,y0+2.15,q2],[a2,y0+2.35,q2],[a,y0+2.35,q]],N,[[0,0],[1.3,0],[1.3,.2],[0,.2]],W2,19,.4);
    if(i!=5)for(let k=0;k<9;k++){const u=(k+.5)/9,A=lerp(a,a2,u),Q=lerp(q,q2,u);b.box(A-.022,A+.022,y0+.05,y0+.85,Q-.022,Q+.022,W2,19,.3,1,false)}if(i!=5)b.quad([[a,y0+.80,q],[a2,y0+.80,q2],[a2,y0+.92,q2],[a,y0+.92,q]],N,[[0,0],[1.3,0],[1.3,.12],[0,.12]],W2,19,.4);
    const c1=(i+.5)/n*TAU,c2=(i+1.5)/n*TAU,E=2.35;b.quad([[Math.cos(c1)*E,y0+2.2,o+1.6+Math.sin(c1)*E],[Math.cos(c2)*E,y0+2.2,o+1.6+Math.sin(c2)*E],[0,y0+3.3,o+1.6],[0,y0+3.3,o+1.6]],[N[0]*.5,.85,N[2]*.5],[[0,0],[1.8,0],[.9,2.4],[.9,2.4]],G,3,.6)}}
function duck(K,t,d,drake){const{b,R}=K;const h=R()*TAU;b.O=[K.T.x(t)+d,0,-(t-K.t0)];b.F=[Math.sin(h),-Math.cos(h)];b.R=[Math.cos(h),Math.sin(h)];const sd=R(),body=drake?hex('#9c9a94'):hex('#7a5a3a'),head=drake?hex('#1d5a35'):hex('#6b4e33');
  const ball=(a,y,o,ra,ry,ro,c,n=8)=>{for(let j=0;j<5;j++)for(let i=0;i<n;i++){const f=(j,i)=>{const e=(j/5-.5)*Math.PI,p=i/n*TAU;return[[a+Math.cos(e)*Math.cos(p)*ra,y+Math.sin(e)*ry,o+Math.cos(e)*Math.sin(p)*ro],[Math.cos(e)*Math.cos(p),Math.sin(e),Math.cos(e)*Math.sin(p)]]};const A=f(j,i),B=f(j,i+1),C=f(j+1,i+1),D=f(j+1,i);b.quad([A[0],B[0],C[0],D[0]],[A[1][0]+C[1][0],A[1][1]+C[1][1],A[1][2]+C[1][2]].map(v=>v/2),[[0,0],[.1,0],[.1,.1],[0,.1]],c,12,sd)}};
  ball(0,.06,0,.23,.11,.125,body);ball(-.20,.10,0,.09,.05,.06,drake?hex('#e8e6df'):body);if(drake)ball(.13,.09,0,.10,.09,.10,hex('#4a2a1c'));ball(.21,.24,0,.062,.066,.052,head);ball(.17,.16,0,.05,.10,.045,head,6);b.box(.255,.34,.215,.24,-.025,.025,hex('#c9a02e'),12,sd)}

// ---------------------------------------------------------------- limestone gorge
const Gorge={name:'Rocky gorge',blurb:'A dry path between leaning limestone, under an old willow bent across the way.',arriving:'Dropping down into the gorge',
  start:36,gaze:.04,land:'ground',river:true,minD:-1.7,maxD:1.7,cols:colsFor(4.4),
  def:{rain:0,mist:.35,light:'day',umb:'off'},sound:{water:.55,wind:.45,birds:.3,foot:'gravel'},
  u:{path:[1.55,1.62,1.70,.30],floor:[1.5,1.45,1.35,.55],leafy:.25,grass:.45,murk:.2,mud:[.13,.125,.105],rock:[.42,.40,.35,.88],open:.36,ridge:0,cloud:.6,line:0},
  light:lights(dayset({sky:[1.0,1.0,1.0],lo:[.33,.33,.32],hi:[.95,.95,.96],gnd:[.13,.12,.10],deep:[.050,.075,.075],exp:.98,sat:1.02,fog:.26})),
  x:t=>2.4*S(t*.057)+1.3*S(t*.121+1.3)+.4*S(t*.24),y:t=>1.3+.35*S(t*.055)+.2*S(t*.14),shore:t=>6.8+1.2*S(t*.05),width:t=>4.6+.8*S(t*.07),rapid:t=>.55,
  height(x,t){const d=x-this.x(t),y=this.y(t),r=this.shore(t),w=this.width(t),a=n2(x*.32,t*.32);if(d<1.4){const e=Math.max(0,-d-1.3);return y+rough(x,t,.9)+smooth(0,2,e)*.45*a+e*.10*(.4+a)+Math.max(0,e-7)**2*.055}if(d<r){const q=smooth(1.6,r,d);return lerp(y,-.03,q)+rough(x,t,1)*(1-q)+.35*a*S(Math.PI*q)}if(d<r+w)return-.03-.65*Math.pow(S(Math.PI*(d-r)/w),.7)+rough(x,t,1.4);const e=d-r-w;return-.03+smooth(0,1.5,e)*.8+e*.12+Math.max(0,e-4)**2*.06+rough(x,t)},
  shade(d,x,t){return lerp(.82,1.12,n2(x*.13+30,t*.13))},
  plants:stock('rockA:44 rockB:44 rockC:44 pebA:130 pebB:130 scrub:26 bareB:12 bare:6 arch:2 tuft:420 sprig:130 creep:150 bush:16 litA:130 litB:130 roots:2 fern:8'),
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,911),{R,r,pick,t0}=K,T=this;
    // big leaning blocks crowd the path, smaller ones scatter
    for(let i=0;i<4;i++){const s=i%2?1:-1,z=r(.8,1.5);K.rock(s*(z*.95+r(.75,1.2)),(i+r(.1,.9))*5,z,r(.25,.62),{tx:r(-.35,.35),tz:s*r(.1,.5),sink:.18,flat:1.15})}
    if(((idx%2)+2)%2==0){const q=K.rock(2.75,10.6,1.75,.45,{tz:.62,tx:.1,sink:.05,flat:1.0,yaw:.4});}
    for(let i=0;i<12;i++)K.rock((R()<.5?-1:1)*r(1.5,5.5),r(0,CL),r(.18,.65),r(.15,.7));for(let i=0;i<9;i++){const lt=r(0,CL),s=T.shore(t0+lt),w=T.width(t0+lt);K.rock(s+r(-.4,w+.6),lt,r(.25,.7),r(.1,.6),{ghost:1})}
    // cliff walls: stacked slabs of the same stone
K.wall(-1,t=>14.5+2.5*S(t*.06),t=>15+7*n2(t*.05,3.1),hex('#c0a987'),11,{moss:.5,lean:.35});K.wall(1,t=>T.shore(t)+T.width(t)+8+2*S(t*.05+1),t=>18+9*n2(t*.045,7.7),hex('#c8b190'),23,{moss:.5,lean:.3});
    K.pebbles(230,()=>r(-2.4,3),.014,.045,.1);yield*K.land((d,x,t)=>{const g=n2(x*.28+5,t*.28);const sh=T.shore(t);return[Math.max(pathMask(d,x,t,1.0),d>sh-.9&&d<sh+T.width(t)+.8?.8:0),T.shade(d,x,t),Math.abs(d)>1.1&&d<sh-.5?smooth(.36,.6,g)*.95:.15]});K.water();yield;
    for(let i=0;i<520;i++){const lt=r(0,CL),d=(R()<.55?-1:1)*(1.15+Math.pow(R(),1.4)*4.8),x=T.x(t0+lt)+d;if(n2(x*.28+5,(t0+lt)*.28)<.42)continue;K.plant(R()<.7?'tuft':R()<.5?'sprig':'creep',d,lt,r(.45,1.0),{br:1.35,hue:r(.3,1)})}
    for(let i=0;i<240;i++)K.plant(i%2?'litA':'litB',r(-1.7,1.7),r(0,CL),r(.25,.55),{up:.015,gl:.3,hue:R(),lean:.3,br:2.1});
    for(let i=0;i<6;i++)K.plant('scrub',(R()<.5?-1:1)*r(3.0,6.5),r(0,CL),r(.7,1.25),{lean:.1});for(let i=0;i<7;i++)K.plant('scrub',(R()<.5?-r(6,12):T.shore(t0)+T.width(t0)+r(1,9)),r(0,CL),r(.9,1.5),{lean:.1});for(let i=0;i<3;i++)K.plant('bareB',(R()<.5?-r(6,12):T.shore(t0)+T.width(t0)+r(2,8)),r(0,CL),r(.6,.95),{lean:.08});for(let i=0;i<8;i++){const lt=r(0,CL);K.plant('bush',T.shore(t0+lt)-r(.4,1.6),lt,r(.4,.8),{hue:2+r(.0,.5)})}
    if(((idx%2)+2)%2==0){const p=K.spot(.1,8.6);W.put(c,'arch',p.x,p.y-.05,p.z,.12,1,1,1,.62,.3,.3)}if(R()<.6){const p=K.spot(-1.9,r(3,17));W.put(c,'roots',p.x,p.y-.15,p.z,r(-.4,.4),1,1,1,.8,R(),.3)}
    K.done()}};

// ---------------------------------------------------------------- sunlit wood
const Wood={name:'Sunlit wood',blurb:'Low sun through thin trees, long shadows, and dust hanging in the light.',arriving:'Stepping in under the trees',
  start:30,gaze:0,land:'ground',river:false,minD:-1.9,maxD:1.9,cols:colsFor(4.4),
  def:{rain:0,mist:.45,light:'day',umb:'off'},sound:{wind:.55,birds:1,foot:'leaves'},rays:1,
  u:{path:[.62,.66,.72,.40],floor:[1.0,.95,.85,.85],leafy:.38,grass:.6,open:.10,ridge:0,cloud:0,line:0,dap:1,sun:[.30,.42,-.88]},
  light:lights(dayset({sky:[.62,.74,.66],lo:[.115,.150,.085],hi:[.62,.72,.55],gnd:[.035,.045,.020],sun:[2.5,2.25,1.65],exp:.92,sat:1.12,fog:.75}),{dusk:dayset({sky:[.40,.36,.36],lo:[.085,.065,.060],hi:[.52,.36,.27],gnd:[.025,.022,.018],sun:[2.6,1.15,.42],exp:.95,sat:1.08,fog:.95})}),
  x:t=>2.2*S(t*.040)+1.0*S(t*.097+1.3),y:t=>.4*S(t*.05)+.2*S(t*.13),
  height(x,t){const d=x-this.x(t),e=Math.max(0,Math.abs(d)-1.5);return this.y(t)+rough(x,t,.6)-.05*Math.exp(-d*d)+smooth(0,2,e)*.22*n2(x*.4,t*.4)+e*.02},
  shade(d,x,t){return lerp(.75,1.15,n2(x*.2+30,t*.2))},
  plants:stock('woodA:22 woodB:26 woodC:16 bush:34 bushB:26 sprig:260 creep:200 tuft:160 fern:18 litA:200 litB:200 litC:60 pebA:50 pebB:50 rockA:4 rockB:4 rockC:4'),
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,1311),{R,r,pick}=K,T=this;K.pebbles(95,()=>r(-1.5,1.5),.010,.026,.1);yield*K.land((d,x,t)=>[pathMask(d,x,t,1.55),T.shade(d,x,t),Math.abs(d)>1.7?.35+.4*n2(x*.4,t*.4):0]);yield;
    for(let i=0;i<46;i++){const s=i%2?1:-1,n=i<22,d=s*(n?r(2.1,4.6):r(4.6,17)),yaw=(s<0?0:Math.PI)+r(-.6,.6);K.plant(n?pick(['woodA','woodB','woodC']):pick(['woodB','woodA']),d,r(0,CL),r(.8,1.25),{yaw,lean:.05,gl:.5,solid:.35,br:1})}
    for(let i=0;i<26;i++)K.plant(pick(['bush','bushB']),(R()<.5?-1:1)*r(2.7,8),r(0,CL),r(.5,1.15),{gl:.6});for(let i=0;i<30;i++)K.plant(pick(['bush','bushB']),(R()<.5?-1:1)*r(8,26),r(0,CL),r(1.2,2.4),{gl:.4});
    for(let i=0;i<440;i++)K.plant(pick(['sprig','creep','sprig','tuft']),(R()<.5?-1:1)*(1.7+Math.pow(R(),1.4)*4),r(0,CL),r(.5,1.15),{gl:.5});for(let i=0;i<12;i++)K.plant('fern',(R()<.5?-1:1)*r(2,5),r(0,CL),r(.6,1.1));
    for(let i=0;i<360;i++)K.plant(pick(['litA','litB','litA','litB','litC']),R()<.7?r(-1.8,1.8):r(-4,4),r(0,CL),r(.3,.75),{up:.016,gl:.7,hue:R()<.4?2+r(.3,.8):R(),lean:.35,br:1.3});K.done()}};

// ---------------------------------------------------------------- snow
const Snow={name:'Snowy trail',blurb:'New snow on every twig, and one line of footprints already gone ahead.',arriving:'Heading out into the snow',
  start:30,gaze:0,land:'ground',river:false,minD:-1.5,maxD:1.5,cols:colsFor(4.4),snow:1,
  def:{rain:.42,mist:.35,light:'day',umb:'off'},sound:{wind:.55,foot:'snow',hush:1},
  u:{path:[1,1,1,1],floor:[1,1,1,1],leafy:0,grass:0,open:.55,ridge:0,cloud:.35,line:.85},
  light:lights(dayset({sky:[.80,.85,.92],lo:[.36,.40,.45],hi:[.80,.84,.90],gnd:[.42,.46,.53],exp:.80,sat:.95,fog:.75}),{dusk:dayset({sky:[.34,.38,.58],lo:[.13,.15,.24],hi:[.30,.33,.50],gnd:[.17,.19,.28],exp:.98,sat:1.05,fog:.9}),night:dayset({sky:[.045,.058,.090],lo:[.013,.018,.028],hi:[.030,.038,.058],gnd:[.018,.023,.034],exp:1.1,torch:.8,sat:1,fog:.8})}),
  x:t=>2.6*S(t*.036)+1.1*S(t*.088+1.3),y:t=>.7*S(t*.045)+.25*S(t*.12),
  height(x,t){const d=x-this.x(t),e=Math.max(0,Math.abs(d)-1.2);return this.y(t)+rough(x,t,.35)-.07*Math.exp(-d*d*1.4)+smooth(0,1.6,e)*.22+e*.02*(n2(x*.2,t*.2)+.3)},
  shade(d,x,t){return lerp(.92,1.05,n2(x*.2+30,t*.2))},
  plants:stock('bushSnow:46 bareSnow:22 bareSnowB:12 firSnow:16 firSnowB:16 firFar:26 tuft:130 rockA:5 rockB:5 rockC:5'),
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,1711),{R,r,pick}=K,T=this;for(let i=0;i<7;i++)K.rock((R()<.5?-1:1)*r(2,6),r(0,CL),r(.2,.55),0,{sink:.5});yield*K.land((d,x,t)=>[pathMask(d,x,t,1.0),T.shade(d,x,t)*(Math.abs(d)>2.4?.93:1),0]);yield;
    for(let i=0;i<9;i++){const s=i%2?1:-1;K.plant('bushSnow',s*r(2.5,3.9),(i+R())*CL/9,r(.6,1.05),{gl:.1,br:1.0,solid:.5})}for(let i=0;i<20;i++)K.plant('bushSnow',(R()<.5?-1:1)*r(4.4,16),r(0,CL),r(1,1.9),{gl:.1});
    for(let i=0;i<12;i++){const s=i%2?1:-1;K.plant('bareSnow',s*r(3.2,7),(i+R())*CL/12,r(.7,1.15),{gl:.1,lean:.08,solid:.3})}for(let i=0;i<9;i++)K.plant('bareSnow',(R()<.5?-1:1)*r(6,18),r(0,CL),r(.9,1.4),{gl:.1});for(let i=0;i<4;i++){const s=i%2?1:-1;K.plant('bareSnowB',s*r(3.0,4.2),(i+R())*5,r(.8,1.1),{yaw:s<0?r(-.4,.4):Math.PI+r(-.4,.4),lean:.05,gl:.1,solid:.3})}
    for(let i=0;i<8;i++)K.plant('firSnow',(R()<.5?-1:1)*r(2.9,9),r(0,CL),r(.6,1.15),{gl:.1,lean:.03,br:.92,solid:.6});for(let i=0;i<13;i++)K.plant('firSnowB',(R()<.5?-1:1)*r(8,24),r(0,CL),r(.8,1.4),{gl:.1,lean:.03,br:.85});for(let i=0;i<22;i++)K.plant('firFar',(R()<.5?-1:1)*r(22,56),r(0,CL),r(.75,1.15),{gl:.05,br:.42,lean:.02});
    for(let i=0;i<16;i++)K.plant('tuft',(R()<.5?-1:1)*r(1.9,5),r(0,CL),r(.7,1.1),{hue:2+r(.35,.5),br:.55,gl:.1});K.done()}};

// ---------------------------------------------------------------- boardwalk through the spruces
const Board={name:'Boardwalk',blurb:'A narrow deck winding through waist-high green, with spruces standing over it.',arriving:'Finding the start of the boards',
  start:30,gaze:0,land:'ground',river:false,minD:-.30,maxD:.30,cols:colsFor(3.2),
  def:{rain:.18,mist:.4,light:'day',umb:'off'},sound:{wind:.8,birds:.3,foot:'wood'},
  u:{path:[.6,.6,.6,.5],floor:[.8,.9,.7,.8],leafy:0,grass:.3,open:.42,ridge:0,cloud:1,line:.35},
  light:lights(dayset({sky:[.86,.89,.92],lo:[.165,.175,.165],hi:[.74,.77,.80],gnd:[.060,.066,.052],exp:.92,sat:1.0,fog:.55})),
  x:t=>2.3*S(t*.085)+1.2*S(t*.151+1.1),y:t=>1.05+.25*S(t*.05),level:t=>1.05+.25*S(t*.05),
  height(x,t){return this.y(t)-1.0+rough(x,t,1.6)+(n2(x*.1,t*.1)-.5)*.8*smooth(1,8,Math.abs(x-this.x(t)))},floor(x,t){return this.y(t)},
  shade(d,x,t){return lerp(.70,1.08,n2(x*.16+30,t*.16))},
  plants:stock('bush:130 bushB:120 spruce:11 spruceB:11 firFar:18 fern:20 sprig:90 bare:4 litA:26 litB:26'),
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,2111),{R,r,pick,t0,b}=K,T=this;yield*K.land((d,x,t)=>[0,T.shade(d,x,t)*.6,.5]);yield;
    for(let i=0;i<120;i++){const s=i%2?1:-1;K.plant(i%4<2?'bush':'bushB',s*(1.15+Math.pow(R(),1.3)*7),r(0,CL),r(.62,1.05),{gl:.95,sq:1.05,hue:r(0,.75),br:1.0})}for(let i=0;i<120;i++)K.plant(i%2?'bush':'bushB',(R()<.5?-1:1)*r(6,30),r(0,CL),r(.95,1.9),{gl:.7,hue:r(0,.7),br:.9});
    for(let i=0;i<16;i++)K.plant('fern',(R()<.5?-1:1)*r(1.1,3),r(0,CL),r(.9,1.3),{up:.1});for(let i=0;i<60;i++)K.plant('sprig',(R()<.5?-1:1)*r(.95,1.6),r(0,CL),r(1.2,2.2),{up:.2,gl:.9});
    for(let i=0;i<5;i++)K.plant(pick(['spruce','spruceB']),(i%2?1:-1)*r(2.4,7),(i+R())*4,r(.85,1.15),{lean:.025,br:.75,gl:.3});for(let i=0;i<14;i++)K.plant(pick(['spruce','spruceB']),(R()<.5?-1:1)*r(7,30),r(0,CL),r(.85,1.2),{lean:.02,br:.7,gl:.3});for(let i=0;i<12;i++)K.plant('firFar',(R()<.5?-1:1)*r(26,56),r(0,CL),r(1,1.4),{br:.5,lean:.02});
    // deck, posts and rails follow the bends board by board
    const C=hex('#77706a'),D=hex('#5b5450'),hw=.62;for(let q=0;q<Math.round(CL/.155);q++){const t=t0+q*.155+.07;K.frame(t,1);b.box(-.070,.070,-.05,0,-hw,hw,D,19,(q*.37+idx*.11)%1,.9)}
    const n=13;for(const s of[-1,1])for(let q=0;q<n;q++){const ta=t0+q*CL/n,tb=t0+(q+1)*CL/n;K.frame(ta,s);b.box(-.045,.045,-1.3,.98,hw+.02,hw+.11,C,19,(q*.31)%1,.8);
      const pa=T.x(ta)+0,pb=T.x(tb);const ha=T.y(ta),hb=T.y(tb),o=s*(hw+.065);b.O=[0,0,0];b.F=[1,0];b.R=[0,1];const za=-(ta-t0),zb=-(tb-t0);
      const rail=(y0,y1,w,col,sd)=>{const A=(x,z,y,q2)=>[x+o+q2*w,y,z];for(const e of[-1,1])b.quad([[pa+o+e*w,ha+y0,za],[pb+o+e*w,hb+y0,zb],[pb+o+e*w,hb+y1,zb],[pa+o+e*w,ha+y1,za]],[e,0,0],[[0,0],[1.5,0],[1.5,y1-y0],[0,y1-y0]],col,19,sd,.9);b.quad([[pa+o-w,ha+y1,za],[pb+o-w,hb+y1,zb],[pb+o+w,hb+y1,zb],[pa+o+w,ha+y1,za]],[0,1,0],[[0,0],[1.5,0],[1.5,w*2],[0,w*2]],col,19,sd,1)};
      rail(.98,1.04,.085,hex('#9a938a'),(q*.21)%1);rail(.10,.16,.025,C,.3);
      const kN=Math.round((CL/n)/.17);for(let k=1;k<kN;k++){const u=k/kN,x=lerp(pa,pb,u)+o,z=lerp(za,zb,u),y=lerp(ha,hb,u);b.quad([[x,y+.12,z-.035],[x,y+.12,z+.035],[x,y+.98,z+.035],[x,y+.98,z-.035]],[-s,0,0],[[0,0],[.07,0],[.07,.9],[0,.9]],C,19,(k*.17+q*.3)%1,.75);b.quad([[x-.018,y+.12,z+.035],[x+.018,y+.12,z+.035],[x+.018,y+.98,z+.035],[x-.018,y+.98,z+.035]],[0,0,1],[[0,0],[.04,0],[.04,.9],[0,.9]],C,19,.5,.65)}}
    K.done()}};

// ---------------------------------------------------------------- broad steps on a green hillside
const STEP=1.55;
const Steps={name:'Hillside steps',blurb:'Wide stone steps going down between walls of creeper, with the valley opening below.',arriving:'Climbing to the top of the steps',
  start:30,gaze:0,land:'ground',river:false,minD:-1.0,maxD:1.0,cols:colsFor(3.6),
  def:{rain:0,mist:.45,light:'day',umb:'off'},sound:{wind:.6,birds:.8,foot:'gravel'},
  u:{path:[1.05,.98,.92,1.0],floor:[1,1,.9,.9],leafy:0,grass:.4,open:.50,ridge:.6,cloud:.25,line:0,dap:.35,sun:[-.45,.62,-.64]},
  light:lights(dayset({sky:[.86,.94,.98],lo:[.29,.33,.28],hi:[.78,.86,.92],gnd:[.075,.090,.050],sun:[1.05,.98,.80],blue:[.30,.55,.80],exp:.92,sat:1.10,fog:.42})),
  x:t=>1.9*S(t*.042)+.8*S(t*.10+1.3),y:t=>4.6*Math.cos(t*.045),
  slab:t=>S(t*.10+2)>-.45,
  height(x,t){const d=x-this.x(t),y=this.y(t),e=Math.max(0,Math.abs(d)-1.6);return y-.12+rough(x,t,.7)+smooth(0,1.2,e)*.4+e*.05*Math.sign(d)*(-1)+(n2(x*.09,t*.09)-.5)*2.2*smooth(2,14,e)},
  floor(x,t){const k=Math.round(t/STEP);return this.slab(k*STEP)?this.y(k*STEP)+.07:this.height(x,t)},
  shade(d,x,t){return lerp(.80,1.1,n2(x*.16+30,t*.16))},
  plants:stock('bush:90 bushB:90 dome:7 creep:230 sprig:180 tuft:60 fern:8 woodB:6 farU:14 farT:8 rockA:6 rockB:6 rockC:6 pebA:110 pebB:110 litA:40 litB:40 broad:14'),
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,2511),{R,r,pick,t0,b}=K,T=this;K.pebbles(190,()=>r(-1.5,1.5),.012,.035,.05);for(let i=0;i<5;i++)K.rock((R()<.5?-1:1)*r(1.2,1.7),r(0,CL),r(.12,.24),.2,{sink:.35});yield*K.land((d,x,t)=>[pathMask(d,x,t,1.5),T.shade(d,x,t),Math.abs(d)>1.8?.6:0]);yield;
    for(let i=0;i<54;i++){const s=i%2?1:-1;K.plant(i%4<2?'bush':'bushB',s*r(2.15,3.5),r(0,CL),r(.7,1.25),{sq:r(1.0,s<0?1.9:1.25),gl:.55,hue:r(.1,.9)})}for(let i=0;i<70;i++)K.plant(i%2?'bush':'bushB',(R()<.5?-1:1)*r(3.5,24),r(0,CL),r(1.2,2.3),{gl:.4,br:.95});for(let i=0;i<4;i++)K.plant('dome',(R()<.5?-1:1)*r(8,26),r(0,CL),r(.8,1.9),{gl:.35,br:.8,lean:.02});
    for(let i=0;i<14;i++)K.plant(pick(['farU','farT']),(R()<.5?-1:1)*r(16,54),r(0,CL),r(.35,.6),{gl:.2,br:.85});for(let i=0;i<4;i++)K.plant('woodB',(R()<.5?-1:1)*r(3.2,7),r(0,CL),r(.45,.75),{gl:.4,lean:.06});
    for(let i=0;i<330;i++)K.plant(pick(['creep','sprig','creep','tuft']),(R()<.5?-1:1)*r(1.45,2.3),r(0,CL),r(.6,1.5),{gl:.5,up:.0});for(let i=0;i<12;i++)K.plant('broad',(R()<.5?-1:1)*r(1.8,2.6),r(0,CL),r(.5,.9),{gl:.9});for(let i=0;i<60;i++)K.plant(i%2?'litA':'litB',r(-1.6,1.6),r(0,CL),r(.3,.6),{up:.13,gl:.4,lean:.3});
    const C=hex('#a8a59c');for(let k=Math.ceil(t0/STEP);k*STEP<t0+CL;k++){const t=k*STEP;if(!T.slab(t))continue;K.frame(t,1);const o=r(-.08,.08),w=1.42+r(-.06,.08);b.box(-.50,.50,-.40,.07,-w+o,w+o,C,7,(k*.37)%1)}K.done()}};

// ---------------------------------------------------------------- dark rainforest with falls
const Jungle={name:'Rainforest',blurb:'A dark wet trail under big leaves, past waterfalls that cross the path.',arriving:'Pushing into the rainforest',
  start:27.5,gaze:-.22,land:'ground',river:false,minD:-1.5,maxD:1.5,cols:colsFor(5),
  def:{rain:.72,mist:.5,light:'day',umb:'black'},sound:{birds:.15,foot:'mud'},
  u:{path:[.66,.62,.60,.7],floor:[.8,.85,.75,.9],leafy:.12,grass:.1,open:.02,ridge:0,cloud:0,line:0},
  light:lights(dayset({sky:[.72,.82,.80],lo:[.060,.090,.074],hi:[.42,.53,.53],gnd:[.026,.036,.018],exp:1.18,sat:1.08,fog:1.15}),{dusk:dayset({sky:[.17,.30,.40],lo:[.012,.026,.034],hi:[.07,.18,.27],gnd:[.006,.012,.010],exp:1.35,sat:1.2,fog:1.1})}),
  x:t=>2.4*S(t*.055)+1.2*S(t*.117+1.3)+.4*S(t*.23),y:t=>1.1+.45*S(t*.07)+.2*S(t*.15+2),
  // a fall every 40 m on the right; its stream crosses the trail
  fallAt:t=>34+40*Math.round((t-34)/40),
  height(x,t){const d=x-this.x(t),y=this.y(t),a=n2(x*.32,t*.32),f=t-this.fallAt(t);const bed=Math.exp(-((f/1.7)**2));const e=Math.max(0,Math.abs(d)-1.2);let h=y+rough(x,t,1.5)-.05*Math.exp(-d*d*2)+smooth(0,1.3,e)*(.3+.6*a)+e*.22*(.5+a)+e*e*.012;
    if(d>1.6)h+=smooth(3.0,3.9,d)*3.9*Math.exp(-((f/6)**2));const cut=y-.30-Math.max(0,-d)*.10;if(d<3.4)h=lerp(h,Math.min(h,cut),bed*smooth(3.4,2.9,d));return h},
  shade(d,x,t){return lerp(.62,1.08,n2(x*.16+30,t*.16))*lerp(1,.7,smooth(2,12,Math.abs(d)))},
  plants:stock('treeA:12 treeB:12 farT:16 farU:16 bush:34 bushB:34 monstera:30 banana:16 broad:30 fern:20 fernB:20 palm:4 palmLow:4 creep:300 sprig:260 tuft:60 rockA:26 rockB:26 rockC:26 pebA:150 pebB:150 litA:90 litB:90 litC:90 roots:3'),
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,2911),{R,r,pick,t0}=K,T=this;const ft=T.fallAt(t0+CL/2),here=ft>=t0&&ft<t0+CL;const green=[];
    if(here){const L=ft-t0;for(let i=0;i<9;i++)K.rock(r(2.9,3.7),L+(R()<.5?-1:1)*r(1.35,3.0),r(.4,.85),r(.1,.6),{ghost:1});for(let i=0;i<9;i++)K.rock(r(1.9,3.1),L+(R()<.5?-1:1)*r(.7,1.9),r(.15,.36),r(0,.4),{ghost:1});for(let i=0;i<8;i++)K.rock(r(-1.9,1.9),L+(R()<.5?-1:1)*r(.7,1.6),r(.14,.34),r(0,.5),{ghost:1,sink:.35})}
    for(let i=0;i<16;i++)K.rock((R()<.5?-1:1)*r(.7,1.9),r(0,CL),r(.12,.34),R()<.5?r(.5,1):r(0,.3),{sink:.32,flat:.85});for(let i=0;i<9;i++)green.push(K.rock((R()<.5?-1:1)*r(1.8,3.4),r(0,CL),r(.35,.8),r(.55,1)));
    K.pebbles(270,()=>r(-1.9,1.9),.016,.05,.2);yield*K.land((d,x,t)=>{const f=t-T.fallAt(t);return[Math.max(pathMask(d,x,t,.95),Math.exp(-((f/2)**2))*smooth(4.5,3.5,d)),T.shade(d,x,t),Math.abs(d)>1.1?.62:0]});yield;
    if(here){const L=ft-t0,X=T.x(ft),y0=T.height(X+4.1,ft)+.10,yb=T.y(ft)-.30,hh=y0-yb;const w=1.05;
      const P=(dz,y,dx)=>[X+dx,y,-L-dz];const rows=8;for(let q=0;q<2;q++)for(let i=0;i<rows;i++){const u=i/rows,v=(i+1)/rows,cx=u=>3.95-.85*Math.sqrt(u)-q*.12,ww=u=>w*(.75+.45*u)*(q?.8:1);K.fall([[P(-ww(u),y0-hh*u,cx(u)),0,hh*u],[P(ww(u),y0-hh*u,cx(u)),1,hh*u],[P(ww(v),y0-hh*v,cx(v)),1,hh*v],[P(-ww(v),y0-hh*v,cx(v)),0,hh*v]],hh,.13+q*.4)}
      // the stream across the path, lying nearly flat
      const m=12;for(let i=0;i<m;i++){const da=lerp(3.2,-4.6,i/m),db=lerp(3.2,-4.6,(i+1)/m),ya=yb+.17-Math.max(0,-da)*.10,ye=yb+.17-Math.max(0,-db)*.10,wa=1.25-.3*i/m,wb=1.25-.3*(i+1)/m;K.fall([[P(-wa,ya,da),0,1.2+i*.35],[P(wa,ya,da),1,1.2+i*.35],[P(wb,ye,db),1,1.55+i*.35],[P(-wb,ye,db),0,1.55+i*.35]],30,.7)}}
    const wet=lt=>here&&lt-(ft-t0)<1.7&&lt-(ft-t0)>-5;
    const pl=(k,d,lt,s,o)=>{if(!wet(lt)||d<-1.2&&lt-(ft-t0)<-1.7||Math.abs(d)>7)K.plant(k,d,lt,s,o)};
    for(const q of green)for(let i=0;i<14;i++){const a=r(0,TAU),k=Math.sqrt(R())*q.s*.85;W.put(c,R()<.6?'creep':'sprig',q.x+Math.cos(a)*k,q.y+(q.top-q.y)*(1-.75*(k/q.s)**2)-.05,q.z+Math.sin(a)*k,r(0,TAU),.9,r(.6,1),.9,q.sh,R(),.5)}
    for(let i=0;i<440;i++)pl(pick(['creep','sprig','sprig','tuft']),(R()<.5?-1:1)*(1.15+Math.pow(R(),1.5)*3.6),r(0,CL),r(.6,1.4),{gl:.6});
    for(let i=0;i<24;i++)pl('monstera',(R()<.5?-1:1)*(1.75+Math.pow(R(),1.3)*4.5),r(0,CL),r(.55,1.05),{gl:1.3,br:1.15,up:-.05});for(let i=0;i<12;i++)pl('banana',(R()<.5?-1:1)*r(2.2,6.5),r(0,CL),r(.75,1.35),{gl:1.2});for(let i=0;i<26;i++)pl('broad',(R()<.5?-1:1)*r(1.5,5),r(0,CL),r(.6,1.3),{gl:1.2});for(let i=0;i<34;i++)pl(i%2?'fern':'fernB',(R()<.5?-1:1)*r(1.4,5),r(0,CL),r(.7,1.35));
    for(let i=0;i<60;i++)pl(i%2?'bush':'bushB',(R()<.5?-1:1)*r(2.8,15),r(0,CL),r(.8,1.9),{gl:.7});for(let i=0;i<3;i++)pl(pick(['palm','palmLow']),(R()<.5?-1:1)*r(2.2,5),r(0,CL),1,{gl:.9,lean:.04});
    for(let i=0;i<9;i++){const s=i%2?1:-1,lt=(i+R())*CL/9;if(wet(lt))continue;K.plant(pick(['treeA','treeB']),s*r(2.7,8),lt,r(.8,1.15),{yaw:(s<0?0:Math.PI)+r(-.6,.6),lean:.03,br:.62,gl:.5,solid:.75})}for(let i=0;i<9;i++)pl(pick(['treeA','treeB']),(R()<.5?-1:1)*r(8,16),r(0,CL),r(.9,1.25),{lean:.03,br:.6});for(let i=0;i<24;i++)K.plant(i%2?'farT':'farU',(R()<.5?-1:1)*r(14,44),r(0,CL),r(.85,1.4),{lean:.03,br:.6});
    for(let i=0;i<200;i++)K.plant(pick(['litA','litB','litC']),r(-1.8,1.8),r(0,CL),r(.5,1.3),{gl:1,up:.025,hue:R()<.45?2+r(.25,.5):R(),lean:.3,br:1.2});for(let i=0;i<2;i++){const s=R()<.5?-1:1,p=K.spot(s*r(1.6,2.0),r(2,18));W.put(c,'roots',p.x,p.y-.15,p.z,(s<0?0:Math.PI)+r(-.5,.5),1,1,1,p.sh,R(),.4)}
    K.done()}};
Jungle.sound.water=t=>{const f=t-Jungle.fallAt(t);return.14+1.05*Math.exp(-f*f/70)};
