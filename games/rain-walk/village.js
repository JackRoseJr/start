// The lane: a mountain village street. Lots line both sides; each is built from the vocabulary below.
const hex=(h,k=1)=>{const c=new THREE.Color(h);return[c.r*k,c.g*k,c.b*k]};
class Solid{
  constructor(){this.p=[];this.n=[];this.t=[];this.k=[];this.i=[]}
  // f(a,y,o): along the lane, up, outward from the lane centre
  frame(x,y,z,h,s){this.O=[x,y,z];this.F=[Math.sin(h),-Math.cos(h)];this.R=[Math.cos(h)*s,Math.sin(h)*s];this.s=s}
  at(a,y,o){return[this.O[0]+this.F[0]*a+this.R[0]*o,this.O[1]+y,this.O[2]+this.F[1]*a+this.R[1]*o]}
  dir(a,y,o){return[this.F[0]*a+this.R[0]*o,y,this.F[1]*a+this.R[1]*o]}
  quad(P,N,uv,c,kind,seed,ao=1){const b=this.p.length/3,each=Array.isArray(N[0]),n=each?0:this.dir(...N);for(let i=0;i<4;i++){this.p.push(...this.at(...P[i]));this.n.push(...(each?this.dir(...N[i]):n));this.t.push(uv[i][0],uv[i][1],kind,seed);this.k.push(c[0],c[1],c[2],Array.isArray(ao)?ao[i]:ao)}this.i.push(b,b+1,b+2,b,b+2,b+3)}
  box(a0,a1,y0,y1,o0,o1,c,kind=1,seed=0,ao=1,top=true){const w=a1-a0,h=y1-y0,d=o1-o0,v0=Math.max(0,y0),A=[ao*.8,ao*.8,ao,ao];
    this.quad([[a0,y0,o0],[a1,y0,o0],[a1,y1,o0],[a0,y1,o0]],[0,0,-1],[[a0,v0],[a1,v0],[a1,v0+h],[a0,v0+h]],c,kind,seed,A);
    this.quad([[a0,y0,o1],[a1,y0,o1],[a1,y1,o1],[a0,y1,o1]],[0,0,1],[[a0,v0],[a1,v0],[a1,v0+h],[a0,v0+h]],c,kind,seed,A);
    this.quad([[a0,y0,o0],[a0,y0,o1],[a0,y1,o1],[a0,y1,o0]],[-1,0,0],[[o0,v0],[o1,v0],[o1,v0+h],[o0,v0+h]],c,kind,seed,A);
    this.quad([[a1,y0,o0],[a1,y0,o1],[a1,y1,o1],[a1,y1,o0]],[1,0,0],[[o0,v0],[o1,v0],[o1,v0+h],[o0,v0+h]],c,kind,seed,A);
    if(top){this.quad([[a0,y1,o0],[a1,y1,o0],[a1,y1,o1],[a0,y1,o1]],[0,1,0],[[a0,2],[a1,2],[a1,2+d],[a0,2+d]],c,kind,seed,ao);if(y0>.3)this.quad([[a0,y0,o0],[a1,y0,o0],[a1,y0,o1],[a0,y0,o1]],[0,-1,0],[[a0,2],[a1,2],[a1,2+d],[a0,2+d]],c,kind,seed,ao*.5)}}
  lathe(a,o,y,prof,c,kind=0,seed=0,n=10,ao=1){const round=n>=8;if(n>=9&&n<26)n=Math.ceil(n*1.5);for(let j=0;j<prof.length-1;j++){const[r0,h0]=prof[j],[r1,h1]=prof[j+1],sl=r0-r1,L=Math.hypot(sl,h1-h0)||1;for(let i=0;i<n;i++){const p=i/n*TAU,q=(i+1)/n*TAU,m=(p+q)/2;
      this.quad([[a+Math.cos(p)*r0,y+h0,o+Math.sin(p)*r0],[a+Math.cos(q)*r0,y+h0,o+Math.sin(q)*r0],[a+Math.cos(q)*r1,y+h1,o+Math.sin(q)*r1],[a+Math.cos(p)*r1,y+h1,o+Math.sin(p)*r1]],round?[[Math.cos(p)*(h1-h0)/L,sl/L,Math.sin(p)*(h1-h0)/L],[Math.cos(q)*(h1-h0)/L,sl/L,Math.sin(q)*(h1-h0)/L],[Math.cos(q)*(h1-h0)/L,sl/L,Math.sin(q)*(h1-h0)/L],[Math.cos(p)*(h1-h0)/L,sl/L,Math.sin(p)*(h1-h0)/L]]:[Math.cos(m)*(h1-h0)/L,sl/L,Math.sin(m)*(h1-h0)/L],[[p*r0,h0+1],[q*r0,h0+1],[q*r1,h1+1],[p*r1,h1+1]],c,kind,seed,ao)}}}
  build(old){const g=new THREE.BufferGeometry;for(const[n,a,s]of[['position',this.p,3],['normal',this.n,3],['aT',this.t,4],['aK',this.k,4]])g.setAttribute(n,new THREE.Float32BufferAttribute(a,s));g.setIndex(this.i);if(this.p.length)g.computeBoundingSphere();return g}
}
const WALL=['#d8dcd6','#e6e3d6','#bcd6c8','#2fa84a','#a9c6d8','#e4d3a6','#c9cfd2','#e9ece9','#c7b9d0','#8fc7ae','#d9b48e','#7aa7c4'].map(h=>hex(h,.82));
const TRIM=['#2b4a5a','#5b2f1e','#e9ece9','#1d5a3a','#8a3a22','#2a6f9e'].map(h=>hex(h));
const TILE=['#8a4632','#7a3f30','#6a4a3e','#94523a','#5c4b45'].map(h=>hex(h));
const TIN=['#8b9196','#6f7a80','#2f6e52','#9a9fa2','#4a5f78'].map(h=>hex(h));
const DARK=hex('#1b1c1c'),CONC=hex('#9a978e'),WOOD=hex('#6b4630'),IRON=hex('#23272a'),BRICK=hex('#a35a3e'),WHITE=hex('#dfe1dc'),RED=hex('#b3231f');

const Village={
  blurb:'A lane through a misty mountain village, with rain pouring off the eaves.',arriving:'Climbing up to the village',
  minD:-2.15,maxD:2.15,land:'street',river:false,start:6,
  x:t=>4.5*S(t*.030)+1.7*S(t*.071+1),
  y:t=>1.9*S(t*.021)+.5*S(t*.067+2),
  height(x,t){const d=x-this.x(t),a=Math.abs(d),y=this.y(t);
    if(a<2.47)return y-.018*a*a-(a>1.98?.05:0)+(n2(x*2.1,t*2.1)-.5)*.03;
    const e=Math.max(0,a-13);return y+.02+(n2(x*.8,t*.8)-.5)*.12+e*.10*(.4+n2(x*.05,t*.05)*1.6)+e*e*.0085},
  roof:()=>.85,
  pole(i){const t=i*CL+3.5,s=n2(i*1.7,4.4)<.5?-1:1;return{t,s,x:this.x(t)+s*2.72,y:this.y(t)}},
  lamps(t){const i=Math.round((t-3.5)/CL);const o=[];for(const k of[i,i+1,i-1]){const p=this.pole(k);o.push([p.x-p.s*1.05,p.y+4.62,-p.t,1])}return o},
  plants:(P,M)=>{const o={},take=(k,n)=>{o[k]={...P[k],max:n}};for(const k of['sprig0','sprig1','creep','tuft'])take(k,150);for(const k of['fern0','fern1','broad0','broad1'])take(k,26);for(const k of['bush0','bush1'])take(k,46);take('banana',22);for(const k of['tree0','tree1','tree2','slim'])take(k,8);for(const k of['far0','far1'])take(k,22);for(const k of['lit0','lit1','lit2','lit3'])take(k,30);take('palm0',5);take('palm1',5);take('rock0',14);take('rock1',14);
    o.coco={geo:makePalm(61,6.2),mat:M.leaf,max:5};o.bamboo={geo:makeBamboo(62),mat:M.leaf,max:6};return o}
};
Village.cols=(()=>{const a=[];for(let d=-64;d<-14;d+=5)a.push(d);for(let d=-14;d<-2.6;d+=1.4)a.push(d);a.push(-2.5,-2.46,-2.24,-2.0,-1.96);for(let d=-1.6;d<1.7;d+=.4)a.push(d);a.push(1.96,2.0,2.24,2.46,2.5);for(let d=2.6;d<14;d+=1.4)a.push(d);for(let d=14;d<=64;d+=5)a.push(d);return a})();

// ---------- parts ----------
function windowAt(b,a,y,o,w,h,trim,seed,ao=.8){const f=.06;b.box(a-w/2-f,a+w/2+f,y-f,y+h+f,o-.035,o+.05,trim,0,seed,ao);b.quad([[a-w/2,y,o-.045],[a+w/2,y,o-.045],[a+w/2,y+h,o-.045],[a-w/2,y+h,o-.045]],[0,0,-1],[[-w/2,0],[w/2,0],[w/2,1],[-w/2,1]],DARK,6,seed,ao);
  const n=w>1?2:1;for(let i=1;i<=n;i++){const q=a-w/2+w*i/(n+1);b.box(q-.022,q+.022,y,y+h,o-.065,o-.03,trim,0,seed,ao)}b.box(a-w/2,a+w/2,y+h*.72,y+h*.72+.04,o-.065,o-.03,trim,0,seed,ao);b.box(a-w/2-.12,a+w/2+.12,y-.13,y-.06,o-.13,o+.05,CONC,7,seed,ao)}
function doorAt(b,a,y,o,c,seed,ao=.7){b.box(a-.52,a+.52,y,y+2.12,o-.04,o+.05,TRIM[2],0,seed,ao);b.box(a-.45,a+.45,y,y+2.04,o-.06,o+.03,c,5,seed,ao);b.box(a+.33,a+.37,y+.95,y+1.1,o-.09,o-.05,hex('#b9a25a'),0,seed,ao)}
// tiled hip roof with eaves; returns nothing, records eaves that drip
function hipRoof(b,W,a0,a1,o0,o1,y,c,kind,seed,rise=.52,ov=.65){a0-=ov;a1+=ov;o0-=ov;o1+=ov;const la=a1-a0,lo=o1-o0,m=Math.min(la,lo)/2,H=m*rise,L=Math.hypot(m,H),k=m/L,v=H/L;const long=la>=lo,oc=(o0+o1)/2,ac=(a0+a1)/2;
  const r0=long?[a0+m,y+H,oc]:[ac,y+H,o0+m],r1=long?[a1-m,y+H,oc]:[ac,y+H,o1-m],A=[a0,y,o0],B=[a1,y,o0],C=[a1,y,o1],D=[a0,y,o1];
  const face=(p,q,r,s,N,u0,u1,u2,u3)=>b.quad([p,q,r,s],N,[[u0,0],[u1,0],[u2,L],[u3,L]],c,kind,seed,1);
  if(long){face(A,B,r1,r0,[0,k,-v],a0,a1,r1[0],r0[0]);face(D,C,r1,r0,[0,k,v],a0,a1,r1[0],r0[0]);face(A,D,r0,r0,[-v,k,0],o0,o1,oc,oc);face(B,C,r1,r1,[v,k,0],o0,o1,oc,oc)}
  else{face(A,D,r1,r0,[-v,k,0],o0,o1,r1[2],r0[2]);face(B,C,r1,r0,[v,k,0],o0,o1,r1[2],r0[2]);face(A,B,r0,r0,[0,k,-v],a0,a1,ac,ac);face(D,C,r1,r1,[0,k,v],a0,a1,ac,ac)}
  b.quad([[a0,y-.02,o0],[a1,y-.02,o0],[a1,y-.02,o1],[a0,y-.02,o1]],[0,-1,0],[[a0,0],[a1,0],[a1,lo],[a0,lo]],WOOD,5,seed,.35);
  b.box(a0,a1,y-.16,y+.02,o0-.03,o0,WOOD,5,seed,.8);b.box(a0-.03,a0,y-.16,y+.02,o0,o1,WOOD,5,seed,.8);b.box(a1,a1+.03,y-.16,y+.02,o0,o1,WOOD,5,seed,.8);
  const cap=(p,q)=>{const d=Math.hypot(q[0]-p[0],q[2]-p[2]);if(d>.2)b.box(Math.min(p[0],q[0])-.07,Math.max(p[0],q[0])+.07,y+H-.05,y+H+.09,Math.min(p[2],q[2])-.07,Math.max(p[2],q[2])+.07,c.map(x=>x*.8),7,seed)};cap(r0,r1);
  W.eave(a0,a1,y-.1,o0-.04);W.eaveSide(a0-.04,y-.1,o0,Math.min(o1,o0+5));W.eaveSide(a1+.04,y-.1,o0,Math.min(o1,o0+5))}
function awning(b,W,a0,a1,y1,o1,y0,o0,c,seed,posts=true){const L=Math.hypot(o1-o0,y1-y0),k=(o1-o0)/L,v=(y1-y0)/L;b.quad([[a0,y0,o0],[a1,y0,o0],[a1,y1,o1],[a0,y1,o1]],[0,k,-v],[[a0,0],[a1,0],[a1,L],[a0,L]],c,4,seed);b.quad([[a0,y0-.02,o0],[a1,y0-.02,o0],[a1,y1-.02,o1],[a0,y1-.02,o1]],[0,-k,v],[[a0,0],[a1,0],[a1,L],[a0,L]],c.map(x=>x*.5),4,seed,.35);
  b.box(a0,a1,y0-.11,y0-.03,o0+.03,o0+.09,WOOD,5,seed,.6);if(posts){const n=Math.max(2,Math.round((a1-a0)/2.8)+1);for(let i=0;i<n;i++){const a=lerp(a0+.12,a1-.12,i/(n-1));b.box(a-.045,a+.045,-1,y0-.05,o0+.05,o0+.14,seed%1<.5?WOOD:TRIM[2],0,seed,.85)}}
  W.eave(a0,a1,y0-.02,o0-.02)}
function fence(b,a0,a1,o,seed,style,c){const n=Math.max(1,Math.round((a1-a0)/2.4));const lo=style=='bars'?.75:style=='bal'?.34:style=='brick'?1.15:.95;
  b.box(a0,a1,-1,lo,o,o+.14,style=='brick'?BRICK:c,style=='brick'?2:1,seed);for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n),h=style=='brick'?1.35:style=='bal'?1.12:1.55;b.box(a-.14,a+.14,-1,h,o-.07,o+.21,c,1,seed+i*.1);b.box(a-.19,a+.19,h,h+.07,o-.12,o+.26,CONC,7,seed)}
  if(style=='bars'){b.box(a0,a1,1.36,1.40,o+.05,o+.09,IRON,0,seed);b.box(a0,a1,.86,.89,o+.05,o+.09,IRON,0,seed);for(let a=a0+.22;a<a1-.15;a+=.125){b.quad([[a-.011,lo,o+.06],[a+.011,lo,o+.06],[a+.006,1.54,o+.06],[a-.006,1.54,o+.06]],[0,0,-1],[[0,0],[.02,0],[.02,1],[0,1]],IRON,0,seed);b.quad([[a,lo,o+.05],[a,lo,o+.085],[a,1.5,o+.085],[a,1.5,o+.05]],[1,0,0],[[0,0],[.02,0],[.02,1],[0,1]],IRON,0,seed)}}
  if(style=='bal'){b.box(a0,a1,.92,1.04,o-.03,o+.17,c,1,seed);const P=[[.05,.34],[.085,.42],[.10,.54],[.045,.70],[.06,.80],[.075,.92]];for(let a=a0+.32;a<a1-.2;a+=.26)b.lathe(a,o+.07,0,P,hex('#9aa0a2'),7,seed,7)}}
function gate(b,a0,a1,o,seed,c){b.box(a0,a1,.05,1.62,o+.03,o+.07,c,10,seed);b.box(a0,a1,1.60,1.66,o,o+.10,IRON,0,seed);b.box((a0+a1)/2-.02,(a0+a1)/2+.02,.05,1.62,o,o+.09,IRON,0,seed)}
function bin(b,a,o,seed){b.lathe(a,o,-.02,[[.20,0],[.25,.10],[.26,.36],[.24,.48]],hex('#1c1d1e'),0,seed,12);b.lathe(a,o,-.02,[[.27,.48],[.26,.53],[.16,.60],[.05,.63],[0,.635]],hex(seed%1<.5?'#c4431f':'#1c4f86'),0,seed,12)}
function pot(b,a,o,s,seed){const c=[hex('#8a4a30'),hex('#dcdcd4'),hex('#2b2d2e'),hex('#4f7fa8')][(seed*9.7|0)%4];b.lathe(a,o,-.03,[[.11*s,0],[.17*s,.20*s],[.19*s,.30*s],[.16*s,.30*s],[.14*s,.26*s],[0,.26*s]],c,0,seed,10)}

Village.fill=function*(W,c,idx){
  const R=rng(idx*6151+977),r=(a,b)=>a+(b-a)*R(),pick=a=>a[R()*a.length|0],T=Village,t0=idx*CL;c.idx=idx;c.group.position.set(0,0,-t0);c.solid.length=0;c.drips=[];for(const k in c.inst)c.inst[k].count=0;
  const b=new Solid,wt={p:[],t:[],i:[]};
  const E={quad(P,H,seed){const n=wt.p.length/3;for(const[q,u,v]of P){wt.p.push(...q);wt.t.push(u,v,H,seed)}wt.i.push(n,n+1,n+2,n,n+2,n+3)},
    eave(a0,a1,y,o){const s=R();const H=y+.05;this.quad([[b.at(a0,y,o),a0,0],[b.at(a1,y,o),a1,0],[b.at(a1,-.05,o-.12),a1,H],[b.at(a0,-.05,o-.12),a0,H]],H,s);const p=b.at(a0,0,o-.1),q=b.at(a1,0,o-.1);c.drips.push([p[0],t0-p[2],q[0],t0-q[2]])},
    eaveSide(a,y,o0,o1){const s=R(),H=y+.05;this.quad([[b.at(a,y,o0),o0,0],[b.at(a,y,o1),o1,0],[b.at(a,-.05,o1),o1,H],[b.at(a,-.05,o0),o0,H]],H,s)}};
  const inst=(k,a,o,s,gl,sh=1,y=0,yaw=null)=>{const p=b.at(a,y,o);W.put(c,k,p[0],y?p[1]:T.height(p[0],t0-p[2])-.03,p[2],yaw??r(0,TAU),s,s,s,sh,R(),gl)};
  const place=(t,s)=>{const h=Math.atan2(T.x(t+2)-T.x(t-2),4);b.frame(T.x(t),T.y(t),-(t-t0),h,s)};
  const potted=(a,o,s=r(.8,1.5))=>{pot(b,a,o,s,R());inst(pick(['broad0','broad1','sprig0','tuft','fern0','bush1']),a,o,s*r(.38,.55),.9,1,.24*s)};

  // two or three lots a side
  for(const s of[-1,1]){let t=0;const n=R()<.5?2:3;for(let i=0;i<n;i++){const len=CL/n,tc=t0+t+len/2,seed=R();t+=len;place(tc,s);const h=len/2-.12,wall=pick(WALL),trim=pick(TRIM),roll=R(),tile=pick(TILE),ph=T.pole(idx).s==s;
      if(roll<.40){ // house behind a yard
        const f=2.62,back=f+r(1.7,3.0),two=R()<.28,H=two?6.0:r(3.0,3.4),a0=-h+r(.1,.7),a1=h-r(.1,.7),D=r(6,8);
        b.box(a0,a1,-1.4,H,back,back+D,wall,1,seed);if(R()<.6)b.box(a0-.02,a1+.02,-1.2,.85,back-.02,back+.02,wall.map(v=>v*.42),1,seed);
        hipRoof(b,E,a0,a1,back,back+D,H,tile,3,seed,r(.42,.6),r(.55,.8));
        b.box(a0,a1,-.6,.16,f+.4,back,CONC,7,seed,.7);
        const da=lerp(a0,a1,r(.3,.7));doorAt(b,da,.16,back,pick([WOOD,TRIM[3],TRIM[5],WHITE]),seed);
        for(const q of[(a0+da-.6)/2,(a1+da+.6)/2])if(Math.min(q-a0,a1-q)>.9)windowAt(b,q,1.0,back,Math.min(1.5,(Math.min(q-a0,a1-q))*1.3),1.15,trim,fseed(q,seed));
        if(two){for(const q of[lerp(a0,a1,.25),lerp(a0,a1,.75)])windowAt(b,q,3.9,back,1.2,1.2,trim,fseed(q+3,seed));b.box(a0,a1,3.1,3.24,back-1.0,back,CONC,7,seed,.9);for(let a=a0+.15;a<a1;a+=.26)b.lathe(a,back-.92,3.24,[[.04,0],[.08,.14],[.04,.4],[.06,.55]],WHITE,1,seed,6);b.box(a0,a1,3.78,3.88,back-1.0,back-.84,WHITE,1,seed)}
        else if(R()<.65)awning(b,E,a0+r(0,.6),a1-r(0,.6),2.85,back,2.36,f+.42,pick(TIN),seed);
        const g=r(-h+.6,h-2.6),st=pick(['bars','bars','bal','plain']);fence(b,-h,g,f,seed,st,pick([wall,WHITE,CONC]));gate(b,g+.16,g+2.0,f,seed,pick([IRON,hex('#7a2a1e'),hex('#5a6468'),WHITE]));fence(b,g+2.16,h,f,seed+.3,st,WHITE);
        for(let k=0;k<5;k++)potted(r(-h+.4,h-.4),r(f+.4,back-.35));for(let k=0;k<3;k++)inst(pick(['bush0','bush1','broad0','banana']),r(-h+.5,h-.5),r(f+.5,back-.5),r(.5,.9),.8);
      }else if(roll<.62){ // wall right on the lane, eaves over the gutter
        const f=2.66,H=r(2.7,3.3),D=r(6,8),kind=R()<.25?2:1,col=kind==2?BRICK:wall;b.box(-h,h,-1.4,H,f,f+D,col,kind,seed);if(kind==1)b.box(-h-.01,h+.01,-1.2,r(.7,1.1),f-.018,f+.02,pick([wall.map(v=>v*.4),CONC,TRIM[5]]),1,seed);
        if(R()<.6)hipRoof(b,E,-h,h,f,f+D,H,tile,3,seed,.5,.52);else awning(b,E,-h-.1,h+.1,H+.95,f+D,H+.05,f-.5,pick(TIN),seed,false);
        const da=r(-h+1,h-1);doorAt(b,da,.02,f,pick([WOOD,TRIM[3],TRIM[5]]),seed);for(let k=0;k<3;k++){const q=r(-h+.9,h-.9);if(Math.abs(q-da)>1.4)windowAt(b,q,1.15,f,r(.6,1.2),r(.5,1.05),trim,fseed(q,seed))}
        for(let k=0;k<3;k++)potted(r(-h+.4,h-.4),f-.22,r(.6,.9));if(R()<.7)bin(b,r(-h+.5,h-.5),f-.3,R());
      }else if(roll<.80){ // garden behind a low wall
        const f=2.64,st=pick(['brick','plain','bal','bars']);if(R()<.75)fence(b,-h,h,f,seed,st,pick([WHITE,CONC,wall]));
        for(let k=0;k<5;k++)inst('banana',r(-h,h),r(3.6,8),r(1,1.7),.8);for(let k=0;k<7;k++)inst(pick(['bush0','bush1']),r(-h,h),r(3.3,9),r(.8,1.7),.6,.95);for(let k=0;k<6;k++)inst(pick(['broad0','broad1','fern0','fern1']),r(-h,h),r(3.1,5),r(.7,1.3),1);
        if(R()<.65)inst('coco',r(-h+1,h-1),r(3.6,5.5),r(.85,1.15),.9);if(R()<.7)inst('bamboo',r(-h,h),r(6,9),r(.9,1.2),.5);inst(pick(['tree1','slim']),r(-h,h),r(8,11),r(.5,.7),.4,.8);
      }else{ // open shed: posts, tin roof, stall
        const f=2.6,D=4.6,dark=hex('#4a4540');awning(b,E,-h+.1,h-.1,3.25,f+D,2.55,f+.05,pick(TIN),seed);b.box(-h+.1,h-.1,-1,3.2,f+D,f+D+.15,R()<.5?BRICK:wall,R()<.5?2:1,seed,.42);b.box(-h+.1,-h+.2,-1,2.7,f+1.2,f+D,WOOD,5,seed,.55);b.box(-h,h,-.8,.05,f+.1,f+D,CONC,7,seed,.6);
        const y=1.95;b.quad([[-h+.3,2.45,f+.08],[h*.2,2.45,f+.08],[h*.2,y-.25,f-.02],[-h+.3,y-.1,f-.02]],[0,.1,-1],[[0,1],[1,1],[1,0],[0,0]],pick([hex('#1f5f8c'),hex('#30657a'),hex('#7d8488')]),11,seed);
        // food cart
        const q=r(-h+1.4,h-1.4),red=pick([RED,hex('#1f6b52'),hex('#c98a1e')]);b.box(q-.75,q+.75,.42,1.02,f+.5,f+1.15,red,0,seed,.75);b.box(q-.78,q+.78,1.02,1.07,f+.45,f+1.2,WHITE,0,seed,.8);for(const u of[-.72,.72])for(const v of[.52,1.12])b.box(q+u-.02,q+u+.02,1.05,1.95,f+v-.02,f+v+.02,WHITE,0,seed,.8);b.box(q-.9,q+.9,1.95,2.06,f+.35,f+1.3,red,0,seed,.8);b.quad([[q-.7,1.1,f+.5],[q+.7,1.1,f+.5],[q+.7,1.65,f+.5],[q-.7,1.65,f+.5]],[0,0,-1],[[0,0],[1,0],[1,1],[0,1]],DARK,6,.2,.8);
        for(const u of[-.55,.55])b.box(q+u-.03,q+u+.03,0,.44,f+.6,f+1.05,DARK,0,seed,.6);b.box(q+1.1,q+2.1,.38,.44,f+.6,f+.95,WOOD,5,seed,.7);for(const u of[1.15,2.02])b.box(q+u,q+u+.05,0,.4,f+.62,f+.92,WOOD,5,seed,.6);
        for(let k=0;k<3;k++)b.lathe(r(-h+.5,h-.5),f+r(1.6,3.6),.04,[[.16,0],[.20,.34],[.21,.35]],hex(pick(['#2a6aa8','#d8d8d0','#2c8a52','#b8372a'])),0,seed,10,.6);bin(b,h-.6,f-.25,R())}
      // weeds in the joints
      for(let k=0;k<16;k++)inst(pick(['sprig0','sprig1','creep','tuft','fern1']),r(-h,h),r(2.48,2.62),r(.3,.75),.5,1.1);
      for(let k=0;k<3;k++)inst(pick(['bush0','bush1']),r(-h,h),r(9,13),r(1,2),.5);
      // black and white kerb stones here and there
      if(R()<.3)for(let k=0;k<5;k++){const a=-h+.5+k*.62;b.box(a,a+.52,-.1,.40,2.50,2.64,k%2?hex('#26282a'):WHITE,1,seed)}
      if(R()<.32){const a=r(-h+.5,h-.5);b.lathe(a,2.58,-.2,[[.022,0],[.014,4.1]],hex('#b9a06a'),0,seed,6);b.quad([[a,3.55,2.56],[a+.95,3.42,2.52],[a+.95,3.72,2.52],[a,3.85,2.56]],[0,0,-1],[[0,0],[1,0],[1,.5],[0,.5]],RED,11,seed);b.quad([[a,3.25,2.56],[a+.95,3.12,2.52],[a+.95,3.42,2.52],[a,3.55,2.56]],[0,0,-1],[[0,0],[1,0],[1,.5],[0,.5]],WHITE,11,seed)}
      yield}}
  // ---- pole, lamp and the tangle of cables to the next pole
  {const p=T.pole(idx),q=T.pole(idx+1);place(p.t,p.s);b.lathe(0,2.72,-1,[[.15,0],[.115,8.6],[0,8.62]],hex('#8f8d86'),7,.3,9);b.box(-.7,.7,7.0,7.1,2.68,2.76,IRON,0,.1);b.box(-.55,.55,6.4,6.48,2.68,2.76,IRON,0,.1);b.lathe(.3,2.72,5.3,[[.14,0],[.17,.05],[.17,.5],[.12,.56]],hex('#5d666b'),0,.4,9);
    b.box(-.025,.025,4.75,4.80,1.68,2.72,IRON,0,.1);b.box(-.09,.09,4.66,4.76,1.50,1.92,IRON,0,.1);b.quad([[-.07,4.655,1.54],[.07,4.655,1.54],[.07,4.655,1.88],[-.07,4.655,1.88]],[0,-1,0],[[0,0],[1,0],[1,1],[0,1]],WHITE,8,0);
    const A=[-.6,-.3,.3,.6,-.45,.45,0,.1].map((u,i)=>b.at(u,i<4?7.12:i<6?6.5:5.9-(i-6)*.35,2.72)),hq=Math.atan2(T.x(q.t+2)-T.x(q.t-2),4);
    b.frame(T.x(q.t),T.y(q.t),-(q.t-t0),hq,q.s);const B=[-.6,-.3,.3,.6,-.45,.45,0,.1].map((u,i)=>b.at(u,i<4?7.12:i<6?6.5:5.9-(i-6)*.35,2.72));
    b.O=[0,0,0];b.F=[1,0];b.R=[0,1];const cable=(P,Q,sag,w)=>{let o=null;for(let i=0;i<=14;i++){const u=i/14,x=[lerp(P[0],Q[0],u),lerp(P[1],Q[1],u)-sag*4*u*(1-u),lerp(P[2],Q[2],u)];if(o){b.quad([[o[0],o[1]-w,o[2]],[x[0],x[1]-w,x[2]],[x[0],x[1]+w,x[2]],[o[0],o[1]+w,o[2]]],[.9,.1,.1],[[0,0],[1,0],[1,1],[0,1]],DARK,9,.1);b.quad([[o[0]-w,o[1],o[2]],[x[0]-w,x[1],x[2]],[x[0]+w,x[1],x[2]],[o[0]+w,o[1],o[2]]],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],DARK,9,.1)}o=x}};
    for(let i=0;i<8;i++)cable(A[i],B[i],r(.35,.75)+(i>5?.35:0),i>5?.022:.011);
    for(let i=0;i<3;i++){const s=R()<.5?-1:1;const a=A[4+i%2],tt=t0+r(4,17);cable(a,[T.x(tt)+s*r(4.2,5),T.y(tt)+r(3,3.6),-(tt-t0)],r(.1,.4),.008)}}
  yield;
  // ---- hillside trees behind the roofs
  for(let i=0;i<22;i++){const s=R()<.5?-1:1,d=s*(15+Math.pow(R(),.8)*36),lt=r(0,CL),x=T.x(t0+lt)+d;W.put(c,'far'+(i%2),x,T.height(x,t0+lt)-.3,-lt,r(0,TAU),r(.5,.95),r(.5,.9),r(.5,.95),.9,R(),.4)}
  for(let i=0;i<4;i++){const s=R()<.5?-1:1,d=s*r(13,20),lt=r(0,CL),x=T.x(t0+lt)+d;W.put(c,pick(['tree0','tree2','bamboo','coco']),x,T.height(x,t0+lt)-.2,-lt,r(0,TAU),.75,.75,.75,.9,R(),.5)}
  for(let i=0;i<34;i++){const lt=r(0,CL),d=(R()<.5?-1:1)*r(.8,2.4),x=T.x(t0+lt)+d;W.put(c,'lit'+(R()*4|0),x,T.height(x,t0+lt)+.015,-lt,r(0,TAU),r(.4,.9),1,r(.4,.9),.9,R(),.9)}
  // ---- ground
  const g=c.land.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,A=g.attributes.aG.array,D=T.cols,nx=D.length;
  for(let j=0;j<=TROWS;j++){const lt=j/TROWS*CL,t=t0+lt,X=T.x(t),e=.09,pv=smooth(.42,.58,n2(t*.021+7,1.5));for(let i=0;i<nx;i++){const d=D[i],x=X+d,k=j*nx+i,y=T.height(x,t);let a=0,q=0;if(Math.abs(d)>2.6){a=-(T.height(x+e,t)-y)/e}else a=.036*d;q=(T.y(t+e)-T.y(t))/e;
      const l=Math.hypot(a,1,q);P[k*3]=x;P[k*3+1]=y;P[k*3+2]=-lt;N[k*3]=a/l;N[k*3+1]=1/l;N[k*3+2]=q/l;const ad=Math.abs(d);A[k*4]=pv;A[k*4+1]=ad>2.5?.72:lerp(1,.82,smooth(1.2,2.4,ad));A[k*4+2]=smooth(3,12,ad)*.7;A[k*4+3]=d}if(j%30==29)yield}
  for(const n of['position','normal','aG'])g.attributes[n].needsUpdate=true;g.computeBoundingSphere();
  // ---- swap in the new buildings and runoff
  const G=b.build();if(!c.town){c.town=new THREE.Mesh(G,W.m.solid);c.group.add(c.town);c.pour=new THREE.Mesh(new THREE.BufferGeometry,W.m.runoff);c.pour.renderOrder=3;c.group.add(c.pour)}else{c.town.geometry.dispose();c.town.geometry=G}
  c.pour.geometry.dispose();const w=new THREE.BufferGeometry;w.setAttribute('position',new THREE.Float32BufferAttribute(wt.p,3));w.setAttribute('aT',new THREE.Float32BufferAttribute(wt.t,4));w.setIndex(wt.i);if(wt.p.length)w.computeBoundingSphere();c.pour.geometry=w;c.pour.visible=wt.p.length>0;
  yield;
  for(const k in c.inst){const m=c.inst[k];m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true;m.visible=m.count>0;m.computeBoundingSphere()}
  c.group.visible=true};
function fseed(a,s){const v=Math.sin(a*12.9898+s*78.233)*43758.5453;return v-Math.floor(v)}
