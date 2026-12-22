// Streets and the night camp.
// ---- vehicles, lofted from superellipse rings. a runs from tail (-) to nose (+)
function loft(b,oc,secs,col,kind,seed,n=20,ex=3.2,dir=1,ao=1){const ring=(s)=>{const o=[];for(let i=0;i<=n;i++){const p=i/n*TAU,c=Math.cos(p),q=Math.sin(p),f=v=>Math.sign(v)*Math.pow(Math.abs(v),2/ex);o.push([s[0]*dir,s[1]+f(q)*s[2],oc+f(c)*s[3],[0,f(q)/s[2],f(c)/s[3]]])}return o};
  const rs=secs.map(ring);for(let j=0;j<rs.length-1;j++){const A=rs[j],B=rs[j+1],da=(secs[j+1][0]-secs[j][0])*dir||.01;for(let i=0;i<n;i++){const nn=(P,Q)=>{const g=(secs[j+1][3]-secs[j][3]+secs[j+1][2]-secs[j][2])*.5;const l=Math.hypot(P[3][1],P[3][2])||1;return[-g/da*1.0,P[3][1]/l,P[3][2]/l]};const y=(A[i][1]+A[i+1][1]+B[i][1]+B[i+1][1])/4;const cc=typeof col=='function'?col(y,(A[i][0]+B[i][0])/2,(A[i][2]+A[i+1][2])/2-oc):[col,kind];
      b.quad([A[i],A[i+1],B[i+1],B[i]].map(v=>v.slice(0,3)),[nn(A[i]),nn(A[i+1]),nn(B[i+1]),nn(B[i])],[[A[i][0],A[i][1]],[A[i+1][0],A[i+1][1]],[B[i+1][0],B[i+1][1]],[B[i][0],B[i][1]]],cc[0],cc[1]??kind,seed,[ao,ao,ao,ao].map((v,k)=>v*lerp(.35,1,smooth(.25,.8,[A[i],A[i+1],B[i+1],B[i]][k][1]))))}}}
// tyre with a rounded shoulder, a dished rim and five spokes
function wheel(b,a,o,r,w,hub){const n=26,P=(t,k)=>[a+Math.cos(t)*r*k,r+Math.sin(t)*r*k],ring=(k0,o0,k1,o1,N,c,ao)=>{for(let i=0;i<n;i++){const p=i/n*TAU,q=(i+1)/n*TAU,A=P(p,k0),B=P(q,k0),C=P(q,k1),D=P(p,k1),v=t=>[Math.cos(t)*N[0],Math.sin(t)*N[0],N[1]];b.quad([[...A,o0],[...B,o0],[...C,o1],[...D,o1]],[v(p),v(q),v(q),v(p)],[[0,0],[.1,0],[.1,.1],[0,.1]],c,0,.1,ao)}};
  ring(1,o-w*.7,1,o+w*.7,[1,0],DARK,.5);for(const s of[-1,1]){ring(1,o+s*w*.7,.90,o+s*w,[.7,s*.7],DARK,.55);ring(.90,o+s*w,.66,o+s*w*.98,[0,s],DARK,.6);ring(.66,o+s*w*.98,.60,o+s*w*.60,[-.6,s*.8],hub,.8);ring(.60,o+s*w*.60,0,o+s*w*.55,[0,s],hub.map(v=>v*.22),.5);
    for(let k=0;k<5;k++){const t=k*TAU/5,c=Math.cos(t),d=Math.sin(t),q=(u,v)=>[a+(c*u-d*v)*r,r+(d*u+c*v)*r,o+s*w*lerp(.98,.72,u/.62)];b.quad([q(.04,-.10),q(.62,-.07),q(.62,.07),q(.04,.10)],[0,0,s],[[0,0],[.1,0],[.1,.1],[0,.1]],hub,0,.1,.95)}ring(.14,o+s*w,0,o+s*w*1.04,[0,s],hub,1)}}
function car(b,o,col,dir=1,a0=0,seed=.3){const save=b.O.slice();b.O=b.at(a0,0,0);const cap=(s,sg,c)=>{const n=30,f=v=>Math.sign(v)*Math.pow(Math.abs(v),.4);for(let i=0;i<n;i++){const P=i=>{const p=i/n*TAU;return[s[0]*dir,s[1]+f(Math.sin(p))*s[2],o+f(Math.cos(p))*s[3]]};b.quad([[s[0]*dir,s[1],o],[s[0]*dir,s[1],o],P(i),P(i+1)],[sg*dir,0,0],[[0,0],[0,0],[.1,.1],[.1,0]],c,15,seed,.7)}};
  const lo=[[-2.24,.60,.19,.62],[-2.20,.61,.24,.72],[-2.10,.62,.30,.80],[-1.7,.62,.36,.87],[-.9,.615,.375,.885],[0,.61,.375,.89],[.8,.60,.36,.89],[1.5,.585,.32,.87],[1.95,.56,.27,.80],[2.14,.545,.22,.70],[2.21,.535,.16,.60]];
  loft(b,o,lo,(y,a)=>[y<.33?DARK:col,y<.33?0:15],15,seed,34,5,dir);cap(lo[0],-1,col);cap(lo[10],1,col);
  // glass house: pillars and roof in body colour
  loft(b,o,[[-1.86,.92,.04,.70],[-1.60,.99,.12,.72],[-1.18,1.10,.25,.72],[-.82,1.135,.295,.705],[-.70,1.137,.30,.70],[-.20,1.14,.305,.70],[-.10,1.14,.305,.70],[.10,1.135,.30,.695],[.42,1.09,.25,.70],[.86,.98,.13,.715],[1.24,.89,.03,.72]],(y,a,w)=>{const A=a*dir;return y>1.395||A>-.19&&A<-.11&&y>.88||A>-1.0&&A<-.72&&y>.88&&Math.abs(w)>.55?[col,15]:[DARK,6]},6,.01,30,4,dir);
  for(const a of[-1.35,1.38])for(const s of[-1,1]){const n=16;for(let i=0;i<n;i++){const p=i/n*Math.PI,q=(i+1)/n*Math.PI,P=(t,k)=>[a*dir+Math.cos(t)*k,.33+Math.sin(t)*k,o+s*.893];b.quad([P(p,.30),P(q,.30),P(q,.40),P(p,.40)],[0,0,s],[[0,0],[.1,0],[.1,.1],[0,.1]],DARK,9,.1)}wheel(b,a*dir,o+s*.80,.32,.105,hex('#b4babd'))}
  const X=(a0,a1,y0,y1,w0,w1,c,k=0,e=1)=>b.box(Math.min(a0*dir,a1*dir),Math.max(a0*dir,a1*dir),y0,y1,o+w0,o+w1,c,k,.1,e),CH=hex('#c3c8cb');
  for(const s of[-1,1]){const W=(u,v)=>[Math.min(s*u,s*v),Math.max(s*u,s*v)];X(-2.255,-2.20,.62,.78,...W(.44,.70),[1,.03,.02],16,1.1);X(-2.255,-2.20,.62,.78,...W(.36,.43),[1,.45,.06],16,.7);X(2.17,2.235,.52,.66,...W(.36,.60),[1,.96,.86],16,1.6);X(.62,.82,.90,1.00,...W(.86,1.02),col,15);X(.60,.62,.91,.99,...W(.87,1.01),DARK,6);
    for(const a of[-.30,.62])X(a-.13,a,.76,.79,...W(.885,.905),CH);for(const a of[-1.02,-.15,.86])X(a-.006,a+.006,.40,.90,...W(.880,.893),DARK,9);X(-1.0,1.0,.26,.34,...W(.80,.87),DARK)}
  X(-2.30,-2.18,.36,.48,-.78,.78,CH);X(2.15,2.27,.34,.46,-.74,.74,CH);X(2.205,2.225,.50,.64,-.32,.32,DARK);for(let q=0;q<5;q++)X(2.22,2.232,.51+q*.027,.518+q*.027,-.31,.31,CH);X(-2.262,-2.24,.52,.62,-.25,.25,WHITE);X(2.268,2.28,.36,.45,-.25,.25,WHITE);X(-2.31,-2.20,.22,.27,.42,.50,CH);b.O=save}
const Lit=(c,k)=>[c,16,k];

// ---------------------------------------------------------------- old town at dusk
const TownWall=['#b79f82','#a5876a','#c4b094','#8e7a66','#b58c74','#9c8f7c','#c0a079'].map(h=>hex(h,.55)),Shut=['#3c4a3a','#4a3426','#5a5248','#2f3e4a'].map(h=>hex(h));
const Old={name:'Old town',blurb:'Wet setts under a black umbrella, and every shop window still lit.',arriving:'Turning into the old town',
  start:26,gaze:0,land:'pave',paved:1,flat:true,reflect:true,river:false,minD:-1.9,maxD:1.9,cols:(()=>{const a=[];for(let d=-46;d<-4;d+=7)a.push(d);for(let d=-4;d<=4.01;d+=.5)a.push(d);for(let d=8;d<=50;d+=7)a.push(d);return a})(),
  def:{rain:.6,mist:.5,light:'dusk',umb:'black'},sound:{roof:.55,hard:1,city:.15},
  u:{pave:1,open:.40,ridge:0,cloud:.5,line:0},
  light:lights(dayset({sky:[.80,.84,.88],lo:[.30,.31,.32],hi:[.74,.77,.80],gnd:[.12,.11,.10],exp:.95,sat:1.05,fog:.9}),{dusk:dayset({sky:[.115,.165,.255],lo:[.052,.058,.072],hi:[.105,.150,.215],gnd:[.024,.022,.022],exp:1.45,sat:1.10,fog:1.0,glow:1}),night:dayset({sky:[.028,.036,.060],lo:[.014,.015,.020],hi:[.020,.026,.040],gnd:[.008,.008,.009],exp:1.25,torch:.12,sat:1.05,fog:1.0,glow:1})}),
  x:t=>3.4*S(t*.034)+1.2*S(t*.079+1),y:t=>0,height(x,t){const a=Math.abs(x-this.x(t));return a>1.95?.035:0},
  plants:stock('creep:120 sprig:60 bushB:16 broad:16 tuft:30 litC:20'),
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,3301),{R,r,pick,t0,b,E}=K,T=this,f=2.92,WARM=[1,.62,.28];
    for(const s of[-1,1]){let a=0;const n=pick([3,4,4]);const ws=Array.from({length:n},()=>r(.8,1.3)),sum=ws.reduce((x,y)=>x+y);for(let i=0;i<n;i++){const w=ws[i]/sum*CL,tc=t0+a+w/2;a+=w;K.frame(tc,s);const h=w/2+.08,H=r(7.6,10.6),seed=R(),kind=R()<.30?17:1,col=pick(TownWall),jut=r(-.05,.08),F=f+jut,sh=pick(Shut);
      b.box(-h,h,-.6,H,F,F+7,col,kind,seed);b.box(-h-.01,h+.01,-.6,r(.55,.95),F-.06,F+.1,hex('#8d8376',.7),17,seed);b.box(-h,h,2.95,3.10,F-.07,F+.05,hex('#9a8f80',.75),7,seed);
      b.box(-h-.05,h+.05,H,H+.16,F-.55,F+.2,WOOD,5,seed,.6);b.quad([[-h-.05,H+.16,F-.58],[h+.05,H+.16,F-.58],[h+.05,H+2.1,F+3],[-h-.05,H+2.1,F+3]],[0,.88,-.48],[[0,0],[w,0],[w,4],[0,4]],pick(TILE),3,seed);E.eave(-h,h,H,F-.56);
      const lit=q=>{const v=fseed(q,seed);return v<.55?.02:.02+Math.ceil(v*20)*.1368+.10};
      const nW=Math.max(2,Math.round(w/1.75));for(const y of[3.75,6.25])if(y+1.7<H)for(let k=0;k<nW;k++){const q=lerp(-h,h,(k+.5)/nW),on=fseed(q*3+y,seed)>.72;windowAt(b,q,y,F,.86,1.35,hex('#cfc6b4',.7),on?.1:.0);if(R()<.7)for(const e of[-1,1])b.box(q+e*.70-.23,q+e*.70+.23,y-.02,y+1.38,F-.06,F,sh,5,seed,.9);if(on)K.light(b.at(q,y+.8,F-.7),.22,WARM);if(R()<.18){b.box(q-.5,q+.5,y-.34,y-.12,F-.30,F-.04,WOOD,5,seed);for(let z=0;z<5;z++){const p=b.at(q+r(-.42,.42),y-.16,F-.17);W.put(c,'creep',p[0],p[1],p[2],r(0,TAU),.8,.8,.8,1,R(),.4)}}}
      // street level: shop, or door and small windows
      if(R()<.46){const q=r(-h+1.6,h-1.6),fr=pick([hex('#4a2f1e'),hex('#2c3a34'),hex('#5b2a20')]);b.box(q-1.45,q+1.45,.0,.55,F-.13,F,fr,5,seed);b.box(q-1.45,q+1.45,2.45,2.86,F-.16,F,fr,0,seed);for(const u of[-1.40,.42,1.40])b.box(q+u-.06,q+u+.06,.5,2.5,F-.13,F,fr,0,seed);
        b.quad([[q-1.34,.55,F-.07],[q+.36,.55,F-.07],[q+.36,2.45,F-.07],[q-1.34,2.45,F-.07]],[0,0,-1],[[0,0],[1.7,0],[1.7,1.9],[0,1.9]],WHITE,14,seed);b.quad([[q+.48,.35,F-.06],[q+1.34,.35,F-.06],[q+1.34,2.45,F-.06],[q+.48,2.45,F-.06]],[0,0,-1],[[2,0],[2.86,0],[2.86,2.1],[2,2.1]],WHITE,14,seed+.31);for(const y of[1.05,1.75])b.box(q-1.34,q+1.34,y-.018,y+.018,F-.10,F-.06,fr,0,seed);for(const u of[-.78,-.2,.92])b.box(q+u-.018,q+u+.018,.55,2.45,F-.10,F-.06,fr,0,seed);
        K.light(b.at(q-.3,1.55,F-.75),.70,WARM)}
      else{const q=r(-h+1,h-1),dc=pick([hex('#4a3020'),hex('#38281e'),hex('#3a4238')]);b.box(q-.72,q+.72,0,2.55,F-.09,F,hex('#a09482',.75),17,seed);doorAt(b,q,.05,F-.07,dc,seed);for(let i=0;i<8;i++){const p=i/8*Math.PI,q2=(i+1)/8*Math.PI;b.quad([[q,2.13,F-.10],[q,2.13,F-.10],[q+Math.cos(q2)*.46,2.13+Math.sin(q2)*.34,F-.10],[q+Math.cos(p)*.46,2.13+Math.sin(p)*.34,F-.10]],[0,0,-1],[[0,0],[0,0],[.4,.4],[.4,0]],WHITE,14,seed)}
        for(const u of[-h+.9,h-.9])if(Math.abs(u-q)>1.5){const on=R()<.55;windowAt(b,u,1.05,F,.8,1.15,hex('#5a5046'),on?.1:0);if(on)K.light(b.at(u,1.5,F-.6),.40,WARM)}}
      if((i+(s>0?1:0))%2==0){const q=-h+.35;b.box(q-.02,q+.02,3.05,3.10,F-.85,F,IRON,0,.1);b.box(q-.015,q+.015,2.6,3.1,F-.30,F-.27,IRON,0,.1);b.lathe(q,F-.78,2.42,[[.05,0],[.13,.06],[.16,.42],[.03,.60]],WARM,16,.1,6,3.4);b.lathe(q,F-.78,2.98,[[.20,0],[.05,.13],[0,.15]],IRON,0,.1,6);K.light(b.at(q,2.55,F-.80),.80,[1,.60,.25])}
      if(R()<.30){const q=h-.25;b.lathe(q,F-.09,.42,[[.05,0],[.05,H-.4]],hex('#4b4a46'),0,.2,7);const x0=F-.12;for(let k=0;k<0;k++){const u=k/4,v=(k+1)/4,O=u=>x0-.62*u,Y=u=>.40-.40*u*u;K.fall([[b.at(q-.05-u*.07,Y(u),O(u)),0,u*2],[b.at(q+.05+u*.07,Y(u),O(u)),1,u*2],[b.at(q+.05+v*.07,Y(v),O(v)),1,v*2],[b.at(q-.05-v*.07,Y(v),O(v)),0,v*2]],2.4,seed)}}
      for(let k=0;k<2;k++)if(R()<.45){const q=r(-h+.3,h-.3);pot(b,q,F-.28,1.2,R());const p=b.at(q,.28,F-.28);W.put(c,pick(['bushB','broad']),p[0],p[1],p[2],r(0,TAU),.42,.42,.42,1,R(),.9)}yield}}
    for(let i=0;i<40;i++){const p=K.spot((R()<.5?-1:1)*r(2.75,2.9),r(0,CL));W.put(c,pick(['sprig','tuft']),p.x,p.y-.02,p.z,r(0,TAU),.4,.4,.4,1,R(),.5)}
    // a string of small lights now and then
    yield*K.land((d,x,t)=>[0,lerp(1,.72,smooth(1.8,2.9,Math.abs(d))),0]);K.done()}};

// ---------------------------------------------------------------- the long wet road
const Road={name:'Country road',blurb:'A straight wet road between banana trees, going quietly off into the mist.',arriving:'Walking out to the road',
  start:24,gaze:.02,land:'pave',paved:1,river:false,minD:-2.6,maxD:4.4,cols:(()=>{const a=[];for(let d=-62;d<-14;d+=5)a.push(d);for(let d=-14;d<-3.4;d+=1.1)a.push(d);for(let d=-3.4;d<5.6;d+=.45)a.push(d);for(let d=5.6;d<14;d+=1.1)a.push(d);for(let d=14;d<=62;d+=5)a.push(d);return a})(),
  def:{rain:.55,mist:.75,light:'day',umb:'off'},sound:{roof:.15,hard:1,wind:.4},
  u:{pave:3,open:.42,ridge:.25,cloud:.25,line:.25},
  light:lights(dayset({sky:[.80,.84,.86],lo:[.42,.46,.45],hi:[.80,.84,.86],gnd:[.15,.16,.14],exp:.92,sat:1.05,fog:1.0})),
  x:t=>3*S(t*.011),y:t=>.9*S(t*.018),height(x,t){const d=x-this.x(t),y=this.y(t),e=Math.max(-3.05-d,d-5.15,0);return y-.012*(d-1)*(d-1)*(e>0?0:1)*.4-smooth(.6,2.2,e)*.35+smooth(2.4,5,e)*.4+rough(x,t,.8)*smooth(0,1.5,e)+(n2(x*.07,t*.07)-.4)*1.8*smooth(6,22,e)},
  shade(d,x,t){return lerp(.82,1.08,n2(x*.16+30,t*.16))},
  plants:stock('banana:60 bush:60 bushB:46 tuft:420 sprig:180 creep:170 broad:30 fern:12 farU:14 farT:10 coco:5 bamboo:8 litA:60 litC:60'),
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,3701),{R,r,pick,t0,b}=K,T=this;yield*K.land((d,x,t)=>[0,T.shade(d,x,t),0]);yield;const L=()=>-3.05,side=()=>R()<.5?-1:1,D=(s,e)=>s<0?-3.05-e:5.15+e;
    for(let i=0;i<560;i++)K.plant(pick(['tuft','tuft','creep','sprig']),D(side(),.05+Math.pow(R(),1.3)*4),r(0,CL),r(.35,1.05),{br:1.15});for(let i=0;i<40;i++){const s=side();K.plant('banana',D(s,r(2.6,9)),r(0,CL),r(1.1,2.0),{gl:1.0,br:1.05})}for(let i=0;i<46;i++)K.plant(pick(['bush','bushB']),D(side(),r(2.2,8)),r(0,CL),r(.6,1.5),{gl:.6});for(let i=0;i<48;i++)K.plant(pick(['bush','bushB']),D(side(),r(8,34)),r(0,CL),r(1.2,2.6));for(let i=0;i<20;i++)K.plant('broad',D(side(),r(1.6,4)),r(0,CL),r(.6,1.2),{gl:1});
    for(let i=0;i<17;i++)K.plant(pick(['farU','farT']),D(side(),r(11,48)),r(0,CL),r(.4,.75),{br:.9});for(let i=0;i<2;i++)K.plant('coco',D(side(),r(6,18)),r(0,CL),r(.9,1.3),{lean:.08});for(let i=0;i<3;i++)K.plant('bamboo',D(side(),r(7,18)),r(0,CL),r(.8,1.2));
    for(let i=0;i<80;i++)K.plant(pick(['litA','litC']),r(-2.9,5),r(0,CL),r(.25,.6),{up:.012,gl:.9,hue:2+r(.15,.5)});
    if(R()<.6){const s=side(),a0=r(0,8),n=16;for(let i=0;i<n;i++){const t=t0+a0+i*.5;K.frame(t,s);const o=(s<0?3.05:5.15)+2.3,h=r(.75,1.15);b.box(-.025,.025,-.6,h,o,o+.05,hex('#8a7a58'),19,R());if(i<n-1)b.box(0,.5,.45,.50,o-.01,o+.02,hex('#8a7a58'),19,R())}}
    poles(K,idx,{o:t=>6.6,s:()=>1,t:i=>i*CL+12,H:8.2,arms:[7.7,7.15]});K.done()}};
// poles with crossarms and the cables on to the next one
function poles(K,idx,o){const{b,T,t0}=K,ta=o.t(idx),tb=o.t(idx+1),col=hex('#5d564c'),pts=t=>{const p=[];for(const y of o.arms)for(const u of[-.85,-.35,.35,.85])p.push([u,y]);return p.map(([u,y])=>b.at(0,y+.12,o.o(t)+u))};
  K.frame(tb,1);const B=pts(tb);K.frame(ta,1);b.lathe(0,o.o(ta),-1,[[.15,0],[.10,o.H+1],[0,o.H+1.02]],col,19,.3,9);for(const y of o.arms){b.box(-.05,.05,y,y+.1,o.o(ta)-1,o.o(ta)+1,col,19,.4);for(const u of[-.85,-.35,.35,.85])b.lathe(0,o.o(ta)+u,y+.1,[[.03,0],[.045,.08],[0,.1]],WHITE,0,.1,6)}const A=pts(ta);
  b.O=[0,0,0];b.F=[1,0];b.R=[0,1];A.forEach((P,i)=>{const Q=B[i];let q=null;for(let k=0;k<=12;k++){const u=k/12,x=[lerp(P[0],Q[0],u),lerp(P[1],Q[1],u)-1.4*u*(1-u),lerp(P[2],Q[2],u)],w=.010;if(q)b.quad([[q[0],q[1]-w,q[2]],[x[0],x[1]-w,x[2]],[x[0],x[1]+w,x[2]],[q[0],q[1]+w,q[2]]],[-.9,.1,.1],[[0,0],[1,0],[1,1],[0,1]],DARK,9,.1),b.quad([[q[0]-w,q[1],q[2]],[x[0]-w,x[1],x[2]],[x[0]+w,x[1],x[2]],[q[0]+w,q[1],q[2]]],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],DARK,9,.1);q=x}})}

// ---------------------------------------------------------------- New York, late
const Brick=['#6b3328','#7a3f30','#5a2c26','#80503a','#6e5a4c','#4e3a34'].map(h=>hex(h,.85));
const York={name:'New York, late',blurb:'Rain on the stone blocks at one in the morning, with the bridge lit up at the end of the street.',arriving:'Coming up from the subway',
  start:24,gaze:0,land:'pave',paved:1,flat:true,reflect:true,river:false,minD:-7,maxD:7,cols:(()=>{const a=[];for(let d=-60;d<-9;d+=8)a.push(d);for(let d=-9;d<-5.1;d+=1)a.push(d);a.push(-5.1,-5.02,-4.98);for(let d=-4;d<4.5;d+=1)a.push(d);a.push(4.98,5.02,5.1);for(let d=6;d<9.5;d+=1)a.push(d);for(let d=14;d<=62;d+=8)a.push(d);return a})(),
  def:{rain:.7,mist:.4,light:'night',umb:'off'},sound:{roof:.35,hard:1,city:1},
  u:{pave:2,open:.42,ridge:0,cloud:.4,line:0},
  light:lights(dayset({sky:[.76,.80,.84],lo:[.34,.36,.38],hi:[.72,.76,.80],gnd:[.12,.12,.12],exp:.95,sat:1.0,fog:.55}),{dusk:dayset({sky:[.17,.19,.28],lo:[.085,.080,.095],hi:[.17,.175,.24],gnd:[.034,.032,.034],exp:1.25,sat:1.08,fog:.55,glow:1}),night:dayset({sky:[.060,.052,.054],lo:[.040,.031,.027],hi:[.052,.044,.045],gnd:[.016,.014,.013],exp:1.32,torch:.06,sat:1.10,fog:.50,glow:1})}),
  x:t=>0,y:t=>0,height(x,t){return Math.abs(x)>5?.13:-.012*Math.min(25,x*x)*.12},
  plants:stock('street:4 bushB:12 litC:30'),
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,4101),{R,r,pick,t0,b}=K,T=this,WH=[1,.86,.66],f=8.4,m=((idx%4)+4)%4;
    for(const s of[-1,1]){K.frame(t0+CL/2,s);const seed=R(),H=[19,22,25,28][R()*4|0]*.98,col=pick(Brick),h=10.02;b.box(-h,h,-.5,H,f,f+14,col,13,seed);b.box(-h,h,3.72,4.15,f-.18,f+.1,hex('#54504a'),7,seed);b.box(-h,h,H-.7,H+.25,f-.42,f+.1,hex('#4a4640'),7,seed);
      // street-level bays
      for(let i=0;i<5;i++){const q=-8+i*4,on=R()<.62;b.box(q-2,q-1.72,0,3.75,f-.14,f+.05,hex('#4b4742'),7,seed);b.box(q-1.72,q+1.72,0,.45,f-.08,f+.02,hex('#2c2a29'),0,seed);b.box(q-1.72,q+1.72,3.25,3.75,f-.10,f+.02,hex('#24211f'),0,seed);
        if(on){b.quad([[q-1.66,.45,f-.05],[q+1.66,.45,f-.05],[q+1.66,3.25,f-.05],[q-1.66,3.25,f-.05]],[0,0,-1],[[0,0],[3.3,0],[3.3,2.8],[0,2.8]],WHITE,14,seed+i*.17);for(const u of[-.55,.55])b.box(q+u-.03,q+u+.03,.45,3.25,f-.09,f-.04,DARK,0,seed);b.box(q-1.66,q+1.66,2.45,2.51,f-.09,f-.04,DARK,0,seed);K.light(b.at(q,1.9,f-1.0),.85,pick([[1,.66,.34],[1,.80,.55],[.70,.62,1.0]]))}
        else b.box(q-1.66,q+1.66,.45,3.25,f-.03,f,hex('#3a3c3e'),10,seed+i)}
      // fire escape
      if(R()<.6){const q=r(-5,5);for(let y=5.4;y<H-3;y+=3.05){b.box(q-1.5,q+1.5,y,y+.06,f-1.0,f,IRON,0,.1);for(const o of[f-1.0])b.box(q-1.5,q+1.5,y+.85,y+.89,o,o+.03,IRON,0,.1);for(let k=0;k<=10;k++)b.box(q-1.5+k*.3-.012,q-1.5+k*.3+.012,y,y+.87,f-1.0,f-.98,IRON,0,.1,1,false);const z=(Math.round((y-5.4)/3.05)%2)?1:-1;b.quad([[q-z*1.1,y+.05,f-.75],[q-z*.85,y+.05,f-.75],[q+z*1.1,y+3.05,f-.75],[q+z*.85,y+3.05,f-.75]],[0,0,-1],[[0,0],[1,0],[1,1],[0,1]],IRON,0,.1);b.quad([[q-z*1.1,y+.05,f-.35],[q-z*.85,y+.05,f-.35],[q+z*1.1,y+3.05,f-.35],[q+z*.85,y+3.05,f-.35]],[0,0,-1],[[0,0],[1,0],[1,1],[0,1]],IRON,0,.1)}}
      yield;
      // tall street light, alternating sides
      if((idx+(s>0?1:0))%2==0){const a=1;b.lathe(a,5.45,.1,[[.13,0],[.09,.6],[.06,8.4]],hex('#4e5254'),0,.2,8);b.box(a-.03,a+.03,8.35,8.43,3.4,5.45,hex('#4e5254'),0,.2);b.box(a-.13,a+.13,8.28,8.42,2.95,3.6,hex('#5a5e60'),0,.2);b.quad([[a-.11,8.27,3.0],[a+.11,8.27,3.0],[a+.11,8.27,3.5],[a-.11,8.27,3.5]],[0,-1,0],[[0,0],[1,0],[1,1],[0,1]],[1,.93,.80],16,.1,9);b.lathe(a,3.25,8.12,[[.05,0],[.12,.06],[.12,.14]],[1,.93,.80],16,.1,7,7);K.light(b.at(a,8.1,3.25),2.7,WH)}
      // covered walkway with strip lights
      if(s<0&&m==1){for(let k=0;k<6;k++)for(const o of[5.5,7.9])b.box(-9.4+k*3.76-.05,-9.4+k*3.76+.05,.1,2.9,o-.05,o+.05,hex('#8a9490'),0,.2);b.box(-9.6,9.6,2.9,3.05,5.3,8.1,hex('#6a4a34'),5,.3,.5);b.box(-9.6,9.6,3.05,3.95,5.28,5.36,hex('#2d5c44'),5,.4);for(let k=0;k<5;k++){b.box(-7.6+k*3.8-.6,-7.6+k*3.8+.6,2.80,2.88,6.6,6.75,[.85,.95,1],16,.1,4);K.light(b.at(-7.6+k*3.8,2.5,6.0),.75,[.80,.92,1])}for(let k=0;k<5;k++){const q=-9.4+k*3.76;for(const z of[0,1])b.quad([[q+z*3.76-.02,.2,7.9],[q+z*3.76+.02,.2,7.9],[q+(1-z)*3.76+.02,2.8,7.9],[q+(1-z)*3.76-.02,2.8,7.9]],[0,0,-1],[[0,0],[1,0],[1,1],[0,1]],hex('#a9b3b0'),0,.2)}}
      if(R()<.75){const n=1+(R()<.5);for(let k=0;k<n;k++){const a=r(-6,-3)+k*6.2;car(b,4.05,pick([hex('#c9ccce'),hex('#202326'),hex('#3c4a58'),hex('#d8d6cf'),hex('#6a1f1c'),hex('#c98a12')]),s,a*s*1,R());K.solid.push([s*4.05,t0+CL/2+a*s,1.5])}}
      if(R()<.5){const a=r(-8,8);bin(b,a,5.6,R())}if(R()<.5)for(let k=0;k<2;k++){const a=r(-8,8);b.lathe(a,7.2,.12,[[.20,0],[.03,.03],[.03,.70],[.32,.72],[.32,.75],[0,.75]],IRON,0,.1,12);for(const u of[-.6,.6]){b.box(a+u-.18,a+u+.18,.55,.58,7.02,7.38,IRON,0,.1);b.box(a+u+Math.sign(u)*.17-.015,a+u+Math.sign(u)*.17+.015,.12,1.0,7.04,7.36,IRON,0,.1);b.box(a+u-Math.sign(u)*.17-.015,a+u-Math.sign(u)*.17+.015,.12,.56,7.04,7.08,IRON,0,.1);b.box(a+u-Math.sign(u)*.17-.015,a+u-Math.sign(u)*.17+.015,.12,.56,7.32,7.36,IRON,0,.1)}}}
    for(let i=0;i<2;i++)K.plant('street',(R()<.6?-1:1)*5.7,r(2,18),r(.8,1.05),{lean:.02,gl:.8,solid:.4});
    if(m==2){K.frame(t0+6,1);for(const q of[-3.9,-1.3,1.3]){b.box(-.06,.06,.12,1.0,q,q+2.4,hex('#1b1c1e'),0,.3);for(const z of[.1,2.3])b.box(-.28,.28,.0,.13,q+z-.06,q+z+.06,hex('#b83220'),0,.3);K.solid.push([q+1.2,t0+6,.0])}}
    if(((idx%3)+3)%3==1){const p=[r(-2,2),.02,-r(6,14)];K.fire(p,3,1.7,6.5);K.fire(p,3,1.2,5)}
    yield*K.land((d,x,t)=>[0,lerp(1,.7,smooth(6,8.4,Math.abs(d))),0]);K.done()},
  // the bridge keeps its distance
  horizon(M){const b=new Solid;b.O=[0,0,0];b.F=[0,-1];b.R=[1,0];const G=hex('#5d6e78'),Z=175,H=92;const beam=(x0,y0,x1,y1,w,d=3)=>{const L=Math.hypot(x1-x0,y1-y0),nx=-(y1-y0)/L*w,ny=(x1-x0)/L*w;for(const z of[Z,Z+d])b.quad([[z,y0-ny,x0-nx],[z,y1-ny,x1-nx],[z,y1+ny,x1+nx],[z,y0+ny,x0+nx]],[-1,0,0],[[0,0],[L,0],[L,w*2],[0,w*2]],G,0,.2)};
    for(const s of[-1,1]){beam(s*15,0,s*15,H,2.1);beam(s*8.8,0,s*8.8,H,1.3);for(let y=4;y<H-8;y+=7.5){beam(s*15,y,s*8.8,y+7.5,.45);beam(s*8.8,y,s*15,y+7.5,.45);beam(s*15,y,s*8.8,y,.35)}beam(s*17,H,s*7,H,1.6);b.lathe(Z,s*11.9,H+1,[[2.6,0],[2.2,2],[.5,5],[0,7]],G,0,.1,8)}
    beam(-15,H-13,15,H-13,1.6);beam(-15,H-4,15,H-4,1.2);beam(-15,47,15,47,1.2);for(let i=0;i<8;i++){const a=i/8*Math.PI,c=(i+1)/8*Math.PI;beam(Math.cos(a)*8.8,H-24+Math.sin(a)*9,Math.cos(c)*8.8,H-24+Math.sin(c)*9,.9)}for(let i=-3;i<4;i++)beam(i*4,H-13,(i+1)*4-2,H-4,.3);
    beam(-190,40,190,40,2.6,8);beam(-190,34,190,34,.5,8);for(let x=-190;x<190;x+=9){beam(x,34,x+4.5,40,.3,8);beam(x+4.5,40,x+9,34,.3,8)}
    const cab=x=>{const u=Math.abs(x)-12;return H+1-u*.62+u*u*.00165};for(const s of[-1,1])for(let x=12;x<186;x+=6){beam(s*x,cab(x),s*(x+6),cab(x+6),.45);if(x%12==0)beam(s*x,40,s*x,cab(x),.10);b.quad([[Z-2,cab(x)+.4,s*x-.45],[Z-2,cab(x)+.4,s*x+.45],[Z-2,cab(x)+1.3,s*x+.45],[Z-2,cab(x)+1.3,s*x-.45]],[-1,0,0],[[0,0],[1,0],[1,1],[0,1]],[.92,.96,1],16,.1,4.5)}
    for(let x=-180;x<181;x+=15)b.quad([[Z-2,43,x-.4],[Z-2,43,x+.4],[Z-2,43.8,x+.4],[Z-2,43.8,x-.4]],[-1,0,0],[[0,0],[1,0],[1,1],[0,1]],[1,.75,.42],16,.1,4);
    // dark blocks beyond
    const R=rng(77);for(let i=0;i<26;i++){const x=(R()-.5)*330,z=195+R()*70,w=8+R()*12,h=16+R()*46;if(Math.abs(x)<20)continue;b.box(z,z+10,0,h,x-w/2,x+w/2,hex('#4a4a50'),18,R())}
    const m=new THREE.Mesh(b.build(),M.solid);m.frustumCulled=false;return m}};

// ---------------------------------------------------------------- Singapore, yellow umbrella
const Sing={name:'Singapore',blurb:'A warm downpour, a yellow umbrella, and the towers fading in and out of the cloud.',arriving:'Opening the umbrella',
  start:24,gaze:-.10,land:'pave',paved:1,flat:true,reflect:true,river:false,minD:-1.75,maxD:1.3,cols:(()=>{const a=[];for(let d=-62;d<-14;d+=6)a.push(d);for(let d=-14;d<-2.4;d+=1.6)a.push(d);a.push(-2.3,-2.05,-2.0,-1,0,1,1.38,1.60,1.64);for(let d=2;d<16;d+=2)a.push(d);for(let d=18;d<=66;d+=6)a.push(d);return a})(),
  def:{rain:.78,mist:.4,light:'day',umb:'yellow'},sound:{roof:.1,hard:1,city:.9,wind:.2},
  u:{pave:4,open:.44,ridge:0,cloud:.3,line:0},
  light:lights(dayset({sky:[.90,.94,.97],lo:[.48,.53,.56],hi:[.88,.92,.96],gnd:[.17,.18,.16],exp:.93,sat:1.12,fog:.42})),
  x:t=>0,y:t=>0,height(x,t){return x<1.6?(x<-2.05?.10+Math.max(0,-x-5)*.03:0):x<15.5?-.14:.02+(x-15.5)*.02},
  shade:()=>1,
  plants:stock('bushB:90 bush:70 street:18 woodB:8 broad:22 creep:90 tuft:60 banana:6 litA:50 litC:50 palm:4'),
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,4501),{R,r,pick,t0,b}=K,T=this;yield*K.land((d,x,t)=>[0,d<-2?.8:1,0]);yield;
    for(let i=0;i<64;i++)K.plant('bushB',-r(2.62,3.75),(i+R())*CL/64,r(.52,.66),{sq:1.0,gl:.7,hue:r(.2,.9),lean:.05,br:1.15});for(let i=0;i<44;i++)K.plant('creep',-r(2.15,2.35),r(0,CL),r(.7,1.2),{gl:.6});for(let i=0;i<26;i++)K.plant('bush',-r(4.5,16),r(0,CL),r(.8,1.7),{gl:.5});for(let i=0;i<16;i++)K.plant('broad',-r(4,6),r(0,CL),r(.7,1.2),{gl:1});
    for(let i=0;i<7;i++)K.plant('street',-r(4.6,9),(i+R())*CL/7,r(.85,1.25),{lean:.04,gl:.6});for(let i=0;i<5;i++)K.plant('woodB',-r(9,18),r(0,CL),r(.8,1.2),{gl:.5});for(let i=0;i<5;i++)K.plant('street',r(17,30),r(0,CL),r(.7,1.05),{gl:.5});for(let i=0;i<26;i++)K.plant(i%2?'bush':'bushB',r(16.4,20),r(0,CL),r(.6,1.1),{gl:.5});
    for(let i=0;i<70;i++)K.plant(i%2?'litA':'litC',-Math.abs(r(-1.95,1.95))+r(0,.6)*2-.2,r(0,CL),r(.22,.5),{up:.01,gl:.9,hue:2+r(.05,.5),lean:.1});
    K.frame(t0+CL/2,1);if(((idx%2)+2)%2==0){const q=2,P=[];for(let i=0;i<=10;i++){const u=i/10;P.push([q,8.6*Math.sin(u*Math.PI/2)*(1-.04*u),-1.0+3.8*(1-Math.cos(u*Math.PI/2))])}const col=hex('#5c6266');for(let i=0;i<10;i++){const A=P[i],B=P[i+1],w=lerp(.09,.045,i/10);for(const e of[-1,1]){b.quad([[A[0]+e*w,A[1],A[2]-w],[A[0]+e*w,A[1],A[2]+w],[B[0]+e*w,B[1],B[2]+w],[B[0]+e*w,B[1],B[2]-w]],[e,0,0],[[0,0],[.1,0],[.1,1],[0,1]],col,0,.2);b.quad([[A[0]-w,A[1],A[2]+e*w],[A[0]+w,A[1],A[2]+e*w],[B[0]+w,B[1],B[2]+e*w],[B[0]-w,B[1],B[2]+e*w]],[0,0,e],[[0,0],[.1,0],[.1,1],[0,1]],col,0,.2)}}const e=P[10];b.box(q-.12,q+.12,e[1]-.06,e[1]+.06,e[2]-.1,e[2]+.75,col,0,.2);b.quad([[q-.1,e[1]-.07,e[2]],[q+.1,e[1]-.07,e[2]],[q+.1,e[1]-.07,e[2]+.7],[q-.1,e[1]-.07,e[2]+.7]],[0,-1,0],[[0,0],[1,0],[1,1],[0,1]],[1,.86,.62],16,.1,7);K.light(b.at(q,e[1]-.3,e[2]+.4),2.2,[1,.82,.56])}
    if(((idx%4)+4)%4==1){b.lathe(5,-2.35,0,[[.05,0],[.045,3.6]],hex('#8a9094'),0,.2,8);b.box(4.95,5.0,2.5,3.6,-2.95,-1.75,hex('#0f6b46'),0,.2);b.box(4.94,4.95,2.55,3.55,-2.90,-1.80,WHITE,0,.2);b.box(4.93,4.94,2.58,3.52,-2.87,-1.83,hex('#0f6b46'),0,.2)}
    K.done()},
  horizon(M){const b=new Solid,R=rng(1234);b.O=[0,0,0];b.F=[0,-1];b.R=[1,0];for(let i=0;i<54;i++){const u=i/54,z=170+R()*190,x=lerp(-60,330,Math.pow(u,.9))+R()*24,near=smooth(330,30,Math.abs(x-105)),h=30+R()*50+near*(70+R()*110),w=15+R()*17,d=15+R()*14,col=pick2(R,[hex('#8fa3b0'),hex('#6f8794'),hex('#a9b4ba'),hex('#5a7482'),hex('#b7b5ad')]),sd=R();b.box(z,z+d,0,h,x-w/2,x+w/2,col,18,sd);if(R()<.45)b.box(z+2,z+d-2,h,h+8+R()*18,x-w*.3,x+w*.3,col,18,sd);if(R()<.3)b.box(z+d/2-.4,z+d/2+.4,h,h+34,x-.4,x+.4,col,0,sd)}
    for(let i=0;i<60;i++){const x=-60+i*7,z=150+R()*12;b.box(z,z+6,0,4+R()*7,x-4,x+4,hex('#5f6a5a'),1,R())}const m=new THREE.Mesh(b.build(),M.solid);m.frustumCulled=false;return m},
  traffic(M){return[['#1d2226',7.1,11.5],['#8d1f1c',7.0,9.4],['#c9cdd0',10.5,13.5],['#3d5a73',10.4,12],['#e3e1da',13.7,14.5]].map(([h,d,v],i)=>{const b=new Solid;b.O=[0,0,0];b.F=[0,-1];b.R=[1,0];car(b,0,hex(h),1,0,.3);const m=new THREE.Mesh(b.build(),M.solid);m.userData={d,v,p:-20+i*31};m.layers.enable(1);return m})}};
const pick2=(R,a)=>a[R()*a.length|0];

// ---------------------------------------------------------------- night camp
const Camp={name:'Night camp',blurb:'A campfire under the Milky Way. Stay as long as the wood lasts, or follow the trail to the next one.',arriving:'Looking for the glow through the trees',
  start:28.6,gaze:-.62,pitch:.07,land:'ground',river:false,minD:-2.4,maxD:2.4,cols:colsFor(8.2),
  def:{rain:0,mist:.2,light:'night',umb:'off',auto:false},sound:{wind:.30,crickets:1,fire:1,foot:'leaves'},
  u:{path:[.7,.66,.60,.6],floor:[.62,.70,.50,.8],leafy:.15,grass:1,open:.38,ridge:0,cloud:.2,line:1,stars:1},
  light:lights(dayset({sky:[.84,.90,.95],lo:[.20,.25,.22],hi:[.70,.78,.82],gnd:[.07,.09,.045],blue:[.22,.40,.66],exp:.95,sat:1.1,fog:.6}),{dusk:dayset({sky:[.26,.27,.42],lo:[.080,.072,.090],hi:[.30,.24,.28],gnd:[.030,.030,.028],exp:1.0,sat:1.08,fog:.6,glow:1}),night:dayset({sky:[.042,.066,.105],lo:[.006,.012,.018],hi:[.010,.022,.040],gnd:[.004,.007,.007],exp:1.45,torch:0,sat:1.12,fog:.42,glow:1})}),
  x:t=>1.6*S(t*.045)+.7*S(t*.11+1),y:t=>.3*S(t*.06),
  camp:i=>((i%2)+2)%2==1?(((i%4)+4)%4==1?'van':'lone'):'',      // which chunks hold a fire
  height(x,t){const d=x-this.x(t),e=Math.max(0,Math.abs(d)-9);return this.y(t)+rough(x,t,.7)+(n2(x*.2,t*.2)-.5)*.35*smooth(1.2,4,Math.abs(d))+e*.05},
  shade(d,x,t){return lerp(.85,1.08,n2(x*.16+30,t*.16))},
  plants:stock('tuft:620 sprig:120 creep:150 spruce:16 spruceB:12 firFar:40 woodB:12 goldA:7 bush:34 fern:14 rockA:14 rockB:14 rockC:14 pebA:60 pebB:60 litA:60 litB:60'),
  fireAt(i){return[3.9,i*CL+14.2]},
  fireNear(t){const i=Math.round((t-14.2-CL)/(2*CL))*2+1;return Math.abs(t-this.fireAt(i)[1])},
  fill:function*(W,c,idx){const K=kit(W,c,idx,this,4901),{R,r,pick,t0,b}=K,T=this,kind=T.camp(idx),[fd,ft]=T.fireAt(idx),L=ft-t0,F=kind?K.spot(fd,L):null;
    if(F)for(let i=0;i<13;i++){const a=i/13*TAU+r(-.1,.1),q=.72+r(-.05,.06),x=F.x+Math.cos(a)*q,z=F.z+Math.sin(a)*q;W.put(c,'rock'+pick(['A','B','C']),x,T.height(x,t0-z)+.05,z,r(0,TAU),r(.13,.20),r(.11,.16),r(.13,.20),1,R(),r(0,.2))}
    for(let i=0;i<9;i++)K.rock((R()<.5?-1:1)*r(2.4,9),r(0,CL),r(.15,.5),r(.4,.9));K.pebbles(100,()=>r(-1.2,1.2),.012,.03,.1);
    yield*K.land((d,x,t)=>{let p=pathMask(d,x,t,.75);if(F){const q=Math.hypot(x-F.x,t-F.t);p=Math.max(p,smooth(2.3,1.2,q+(n2(x*1.5,t*1.5)-.5)*.8))}return[p,T.shade(d,x,t),Math.abs(d)>1?.85:.2]});yield;
    const clear=(d,lt)=>F&&Math.hypot(d-fd,lt-L)<1.5||kind=='van'&&d>5.2&&d<9.2&&lt>L-1&&lt<L+5.6;
    const pl=(k,d,lt,s,o)=>{if(!clear(d,lt))K.plant(k,d,lt,s,o)};
    for(let i=0;i<760;i++)pl(pick(['tuft','tuft','tuft','creep','sprig']),(R()<.5?-1:1)*(1.0+Math.pow(R(),1.2)*8),r(0,CL),r(.35,.85),{gl:.25,br:1.1});for(let i=0;i<30;i++)pl('bush',(R()<.5?-1:1)*r(9,22),r(0,CL),r(.7,1.5),{gl:.2});for(let i=0;i<10;i++)pl('fern',(R()<.5?-1:1)*r(3,10),r(0,CL),r(.6,1));
    const open=kind=='lone'?1:0;for(let i=0;i<(open?3:8);i++){const s=i%2?1:-1;pl(pick(['spruce','spruceB','woodB','goldA']),s*r(s<0?4.2:9.6,s<0?10:15),(i+R())*CL/8,r(.8,1.1),{lean:.03,gl:.2,hue:R()<.5?2+r(.05,.3):R(),solid:.4})}for(let i=0;i<(open?5:14);i++)K.plant(pick(['spruce','spruceB']),(R()<.5?-1:1)*r(13,26),r(0,CL),r(.85,1.15),{lean:.02,gl:.1});for(let i=0;i<34;i++)K.plant('firFar',(R()<.5?-1:1)*r(open?28:22,58),r(0,CL),r(.75,1.2),{lean:.02,gl:.1,br:.7});
    if(F){const g=T.height(F.x,F.t);b.O=[F.x,g,F.z];b.F=[0,-1];b.R=[1,0];const log=(P,Q,w,col=hex('#4a382a'),sd=R())=>{const A=V3(...P),B=V3(...Q),D=B.clone().sub(A).normalize(),X=(Math.abs(D.y)>.9?V3(1,0,0):V3(0,1,0)).cross(D).normalize(),Y=D.clone().cross(X),n=9;for(let i=0;i<n;i++){const p=i/n*TAU,q=(i+1)/n*TAU,e=t=>X.clone().multiplyScalar(Math.cos(t)*w).add(Y.clone().multiplyScalar(Math.sin(t)*w)),a=e(p),d=e(q),S1=A.clone().add(a),S2=A.clone().add(d),S3=B.clone().add(d),S4=B.clone().add(a),l=A.distanceTo(B);
          // work in world axes: a maps to -z, o maps to x
          const m=v=>[-(v.z-F.z),v.y-g,v.x-F.x],mn=v=>[-v.z,v.y,v.x];b.quad([m(S1),m(S2),m(S3),m(S4)],[mn(a),mn(d),mn(d),mn(a)].map(v=>v.map(q=>q/w)),[[0,p*w],[0,q*w],[l,q*w],[l,p*w]],col,19,sd);for(const[C,s]of[[A,-1],[B,1]])b.quad([m(C),m(C),m(C.clone().add(d)),m(C.clone().add(a))],mn(D.clone().multiplyScalar(s)),[[0,0],[0,0],[w,q],[w,p]],hex('#a98a62'),19,sd)}};
      for(let i=0;i<8;i++){const a=i/8*TAU+r(-.2,.2),q=r(.42,.60);log([F.x+Math.cos(a)*q,g+.05,F.z+Math.sin(a)*q],[F.x-Math.cos(a)*.10,g+.50+r(-.05,.08),F.z-Math.sin(a)*.10],r(.04,.06),hex('#2a1f18'))}
      const P=[F.x,g+.07,F.z],big=kind=='van'?1.15:.95;K.fire(P,0,.62*big,1.55*big,.21);K.fire([P[0]+.10,P[1],P[2]+.06],0,.42*big,1.05*big,.63);K.fire([P[0]-.13,P[1],P[2]-.05],0,.38*big,.9*big,.87);K.fire([P[0],P[1]+.25,P[2]],1,1.5,5.2,.4);K.fire([P[0],g+.10,P[2]],2,.62,.62,.3);K.fire([P[0],P[1]+1.0,P[2]],3,.9,4.4,.5);
      c.lights.push([P[0],P[1]+.75,P[2],5.2*big,[1,.48,.15],1]);c.lights.push([P[0]+.2,P[1]+.35,P[2]+.1,1.3,[1,.36,.08],1]);K.solid.push([F.x,F.t,.95]);
      const seat=(d,lt,yaw,l,w)=>{const x=T.x(t0+lt)+d,y=T.height(x,t0+lt)+w*.75,z=-lt,dx=Math.sin(yaw)*l/2,dz=Math.cos(yaw)*l/2;log([x-dx,y,z-dz],[x+dx,y+r(-.02,.05),z+dz],w,hex('#5d4a38'));for(const e of[-.3,.3])K.solid.push([x+dx*e*2,t0+lt-dz*e*2,w*1.4])};
      seat(fd-.6,L-2.3,1.45,2.5,.21);seat(fd+2.1,L-.9,.35,2.0,.19);if(kind=='van'){seat(1.75,L-4.3,1.15,3.6,.24);seat(2.9,L-5.0,.55,2.2,.18);seat(-3.2,L+.5,.2,2.4,.2)}
      yield;
      if(kind=='van'){
        // round-shouldered camper in two colours, cases strapped on the roof
        const x=T.x(ft+2.6)+7.1,gy=T.height(x,ft+2.6);const h=-2.55;b.O=[x,gy,-(L+2.6)];b.F=[Math.sin(h),-Math.cos(h)];b.R=[Math.cos(h),Math.sin(h)];const GR=hex('#7fae3f'),CR=hex('#e9e5d2');const top=(y,a)=>y<.42?[DARK,0]:y>1.12?[CR,15]:[GR,15];
        loft(b,0,[[-2.14,1.05,.55,.62],[-2.08,1.08,.70,.78],[-1.85,1.12,.82,.86],[-.5,1.14,.85,.88],[1.0,1.14,.85,.88],[1.62,1.12,.83,.86],[1.98,1.06,.72,.79],[2.12,.98,.52,.62]],top,15,.2,26,4.2,1);
        for(const s of[-1,1]){for(const[u,w]of[[-1.45,.46],[-.42,.46],[.62,.46]])b.quad([[u-w,1.20,s*.895],[u+w,1.20,s*.895],[u+w,1.66,s*.875],[u-w,1.66,s*.875]],[0,.05,s],[[-.4,0],[.4,0],[.4,1],[-.4,1]],DARK,6,.2);b.box(-2.0,1.9,1.09,1.13,s>0?.885:-.905,s>0?.905:-.885,WHITE,0,.1);for(const a of[-1.25,1.28])wheel(b,a,s*.78,.33,.11,hex('#d8d4c4'));
          b.lathe(0,0,0,[[0,0]],CR,0);const hl=[2.09,.86,s*.50];for(let i=0;i<12;i++){const p=i/12*TAU,q=(i+1)/12*TAU,P2=(t,k)=>[hl[0]+(k?0:.03),hl[1]+Math.sin(t)*.13*k,hl[2]+Math.cos(t)*.13*k];b.quad([P2(p,0),P2(p,0),P2(q,1),P2(p,1)],[1,0,0],[[0,0],[0,0],[1,1],[1,0]],[1,.92,.68],16,.1,6)}K.light(b.at(2.5,.86,s*.50),.75,[1,.88,.62]);
          b.quad([[2.005,1.20,s*.03],[1.97,1.20,s*.70],[1.80,1.64,s*.66],[1.83,1.66,s*.03]],[1,.32,0],[[0,0],[.5,0],[.5,1],[0,1]],DARK,6,.2);b.box(1.99,2.03,.84,.88,-.0,.0,CR,0)}
        b.box(2.10,2.20,.42,.56,-.74,.74,hex('#d8d6cc'),0,.1);b.box(-2.22,-2.12,.42,.56,-.74,.74,hex('#d8d6cc'),0,.1);for(const u of[-1.4,-.2,1.0])b.box(u-.02,u+.02,1.96,2.04,-.70,.70,IRON,0,.1);for(const o of[-.70,.70])b.box(-1.6,1.2,2.03,2.07,o-.02,o+.02,IRON,0,.1);b.box(-1.5,-.7,2.05,2.38,-.55,.35,hex('#6a452c'),5,.3);b.box(-.6,.2,2.05,2.30,-.50,.45,hex('#84603a'),5,.5);b.box(.3,1.05,2.05,2.42,-.40,.50,hex('#4c5a44'),0,.3);b.box(-1.3,-.2,2.38,2.55,-.35,.25,hex('#8a5a3a'),5,.7);
        for(const u of[-1.2,0,1.2])K.solid.push([x+Math.sin(h)*u,ft+2.6+Math.cos(h)*u,1.15]);
        // folding chair and a small tent by the trees
        const ch=K.spot(fd+1.2,L+1.7);b.O=[ch.x,ch.y,ch.z];b.F=[-.75,-.66];b.R=[.66,-.75];const RC2=hex('#b23a22');b.quad([[-.24,.40,-.24],[.24,.40,-.24],[.24,.36,.22],[-.24,.36,.22]],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],RC2,1,.3);b.quad([[-.24,.38,.22],[.24,.38,.22],[.24,.92,.36],[-.24,.92,.36]],[0,.2,-1],[[0,0],[1,0],[1,1],[0,1]],RC2,1,.3);for(const u of[-.25,.25])for(const v of[-.22,.24])b.box(u-.012,u+.012,0,.4,v-.012,v+.012,hex('#9aa0a2'),0,.1)}
      if(kind=='lone'||kind=='van'){const p=K.spot(kind=='van'?-6.2:-4.4,L+4.4);b.O=[p.x,p.y-.05,p.z];const a=.6;b.F=[Math.sin(a),-Math.cos(a)];b.R=[Math.cos(a),Math.sin(a)];const TC=kind=='van'?hex('#c98a3a'):hex('#4f7a6a');for(const s of[-1,1])b.quad([[-1.2,0,s*1.05],[1.2,0,s*1.05],[1.05,1.35,0],[-1.05,1.35,0]],[0,.6,s*.8],[[0,0],[2.4,0],[2.2,1.7],[.2,1.7]],TC,1,.4);b.quad([[-1.2,0,-1.05],[-1.2,0,1.05],[-1.05,1.35,0],[-1.05,1.35,0]],[-1,.1,0],[[0,0],[2,0],[1,1.3],[1,1.3]],TC,1,.5);b.quad([[-1.21,0,-.42],[-1.21,0,.42],[-1.07,1.05,0],[-1.07,1.05,0]],[-1,.1,0],[[0,0],[1,0],[.5,1],[.5,1]],[1,.60,.26],16,.4,.8);K.light(b.at(-1.5,.5,0),.45,[1,.62,.28]);K.solid.push([p.x,p.t,1.1])}}
    K.done()}};
