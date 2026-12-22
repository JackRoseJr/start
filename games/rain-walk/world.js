// The trail: an endless valley cut into 20 m chunks. t runs forward along the trail, d is metres right of its centre.
const CL=20;
function h2i(x,y){let h=Math.imul(x,374761393)+Math.imul(y,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function n2(x,y){const i=Math.floor(x),j=Math.floor(y);x-=i;y-=j;const u=x*x*(3-2*x),v=y*y*(3-2*y);return lerp(lerp(h2i(i,j),h2i(i+1,j),u),lerp(h2i(i,j+1),h2i(i+1,j+1),u),v)}
const S=Math.sin;
const River={start:300,gaze:-.15,blurb:'A red clay trail above a jungle river, in steady rain.',arriving:'Walking down to the river',
  minD:-1.9,maxD:null,
  x:t=>2.8*S(t*.052)+1.25*S(t*.117+1.3)+.45*S(t*.23+.4),
  y:t=>1.12+.30*S(t*.06)+.16*S(t*.15+2),
  shore:t=>3.35+.85*S(t*.071+2)+.45*S(t*.19),        // d of the near waterline
  width:t=>10.5+2.2*S(t*.033+1),
  rapid:t=>smooth(.35,.8,n2(t*.055+40,3.3)),
  height(x,t){
    const d=x-this.x(t),py=this.y(t),a=n2(x*.32,t*.32),b=n2(x*1.25+7,t*1.25),c=n2(x*3.7,t*3.7);
    const rough=(b-.5)*.17+(c-.5)*.06;
    if(d<1.05){const e=Math.max(0,-d-.95);
      return py-.05*Math.exp(-d*d*2.5)+rough+smooth(0,1.3,e)*(.35+.65*a)+e*.30*(.6+.8*a)+e*e*.0075}
    const r=this.shore(t),w=this.width(t);
    if(d<r){const q=(d-1.05)/(r-1.05);return lerp(py,-.03,smooth(0,1,q))+.15*Math.exp(-(((d-1.5)/.36)**2))+rough*(1.2+q)*(1-q*.35)}
    if(d<r+w){const q=(d-r)/w;return -.03-.95*Math.pow(S(Math.PI*q),.7)+(b-.5)*.34+(c-.5)*.10}
    const e=d-r-w;return -.03+smooth(0,1.8,e)*(.65+.7*a)+e*.24*(.5+a)+e*e*.006+rough},
  // how much sky reaches a spot
  shade(d,x,t){const n=n2(x*.13+30,t*.13);const s=d<0?lerp(.40,1,smooth(-9,.6,d)):1;const f=d-this.shore(t)-this.width(t);return s*(f>0?lerp(1,.6,smooth(2,22,f)):1)*lerp(.68,1.12,n)}
};
River.cols=(()=>{const a=[];for(let d=-46;d<-14;d+=4)a.push(d);for(let d=-14;d<-5;d+=1.1)a.push(d);for(let d=-5;d<-2.2;d+=.42)a.push(d);for(let d=-2.2;d<5;d+=.2)a.push(d);for(let d=5;d<21;d+=.95)a.push(d);for(let d=21;d<=62;d+=4)a.push(d);return a})();
const TROWS=64,RC=26,RR=40;

class World{
  constructor(scene,mats,geos,place){this.place=place;this.scene=scene;this.m=mats;this.g=geos;this.chunks=new Map;this.free=[];this.job=null;this.M=new THREE.Matrix4;this.Q=new THREE.Quaternion;this.E=new THREE.Euler;this.P=V3();this.Sc=V3();this.C=new THREE.Color}
  blank(){const G=new THREE.Group,c={group:G,inst:{},solid:[]};const nx=this.place.cols.length,nv=nx*(TROWS+1);
    const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(nv*3),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(nv*3),3));g.setAttribute('aG',new THREE.BufferAttribute(new Float32Array(nv*4),4));
    const id=[];for(let j=0;j<TROWS;j++)for(let i=0;i<nx-1;i++){const a=j*nx+i,b=a+nx;id.push(a,a+1,b+1,a,b+1,b)}g.setIndex(id);c.land=new THREE.Mesh(g,this.m[this.place.land]);G.add(c.land);
    if(this.place.river){const rn=(RC+1)*(RR+1),w=new THREE.BufferGeometry;w.setAttribute('position',new THREE.BufferAttribute(new Float32Array(rn*3),3));w.setAttribute('aR',new THREE.BufferAttribute(new Float32Array(rn*4),4));
    const wi=[];for(let j=0;j<RR;j++)for(let i=0;i<RC;i++){const a=j*(RC+1)+i,b=a+RC+1;wi.push(a,a+1,b+1,a,b+1,b)}w.setIndex(wi);c.river=new THREE.Mesh(w,this.m.river);c.river.renderOrder=2;G.add(c.river)}
    for(const k in this.g){const{geo,mat,max}=this.g[k];const m=new THREE.InstancedMesh(geo,mat,max);m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(max*3),3);m.count=0;if(!/^(rock|peb|lit|creep|tuft|sprig|fern|roots|broad)/.test(k))m.layers.enable(1);c.inst[k]=m;G.add(m)}
    this.scene.add(G);return c}
  put(c,k,x,y,z,yaw,sx,sy,sz,r,g,b,tx=0,tz=0){const m=c.inst[k];if(m.count>=this.g[k].max)return;this.M.compose(this.P.set(x,y,z),this.Q.setFromEuler(this.E.set(tx,yaw,tz,'YXZ')),this.Sc.set(sx,sy,sz));m.setMatrixAt(m.count,this.M);m.instanceColor.setXYZ(m.count,r,g,b);m.count++}
  *fill(c,idx){yield*this.place.fill(this,c,idx)}
  want(t){const i=Math.floor(t/CL),a=[];for(const k of[0,1,-1,2,3,-2,4,5,-3])a.push(i+k);return a}
  // do one slice of work; true while anything is left
  // small things vanish into the mist long before big ones, so far chunks skip them
  thin(t){for(const[i,c]of this.chunks){const far=Math.abs((i+.5)*CL-t);for(const k in c.inst){const m=c.inst[k];m.visible=m.count>0&&!(far>45&&/^(peb|lit|creep|tuft|roots)/.test(k))&&!(far>65&&/^(sprig|fern|broad)/.test(k))}}}
  step(t){
    if(this.job){if(this.job.next().done)this.job=null;return true}
    const w=this.want(t);for(const[i,c]of this.chunks)if(!w.includes(i)){this.chunks.delete(i);c.group.visible=false;this.free.push(c)}
    for(const i of w)if(!this.chunks.has(i)){const c=this.free.pop()||this.blank();c.group.visible=false;this.chunks.set(i,c);this.job=this.fill(c,i);return true}
    return false}
  blockers(t){const o=[];const i=Math.floor(t/CL);for(const k of[i-1,i,i+1]){const c=this.chunks.get(k);if(c)o.push(...c.solid)}return o}
}

River.fill=function*(W,c,idx){
    const R=rng(idx*7919+101),r=(a,b)=>a+(b-a)*R(),t0=idx*CL,T=River;c.idx=idx;c.group.position.set(0,0,-t0);c.solid.length=0;for(const k in c.inst)c.inst[k].count=0;
    const spot=(d,lt)=>{const t=t0+lt,x=T.x(t)+d;return{x,t,z:-lt,y:T.height(x,t),sh:T.shade(d,x,t),d}};
    const rocks=[];
    const rock=(d,lt,s,moss,sink=.3,flat=1)=>{const p=spot(d,lt),k='rock'+(R()*3|0),sx=s*r(.8,1.35),sy=s*r(.62,.95)*flat,sz=s*r(.8,1.3);const y=p.y+sy*(.5-sink);W.put(c,k,p.x,y,p.z,r(0,TAU),sx,sy,sz,p.sh,R(),moss,r(-.2,.2),r(-.2,.2));rocks.push([p.x,p.t,s,p.d]);if(s>.34)c.solid.push([p.x,p.t,s*1.02]);return{...p,top:y+sy*.72,s}};
    // stones on and beside the trail
    for(let i=0;i<9;i++)rock((R()<.5?-1:1)*r(.75,1.7),r(0,CL),r(.17,.38),R()<.35?r(.4,.8):r(0,.25),.32,.8);
    for(let i=0;i<7;i++)rock(r(-.8,.8),r(0,CL),r(.10,.22),r(0,.12),.42,.7);
    const green=[];
    for(let i=0;i<5;i++)green.push(rock(-r(1.7,3.4),r(0,CL),r(.4,.95),r(.55,1),.25));
    for(let i=0;i<5;i++){const lt=r(0,CL),sh=T.shore(t0+lt);green.push(rock(r(1.9,sh+.1),lt,r(.28,.72),r(.5,1),.25))}
    if(R()<.75){const lt=r(2,18),p=spot(T.shore(t0+lt)-r(.2,.9),lt),L=r(1.3,2.3),h=r(.38,.6),yaw=r(-.5,.5);W.put(c,'rock1',p.x,p.y+h*.45,p.z,yaw,h*1.15,h,L,p.sh,R(),1);c.solid.push([p.x,p.t,h*1.3]);
      for(let i=0;i<34;i++){const u=r(-.9,.9),e=Math.sqrt(1-u*u)*.8;const x=p.x+Math.sin(yaw)*u*L+Math.cos(yaw)*r(-.5,.5)*h,z=p.z+Math.cos(yaw)*u*L-Math.sin(yaw)*r(-.5,.5)*h;W.put(c,R()<.5?'creep':'sprig0',x,p.y+h*(.42+e*.62),z,r(0,TAU),1,r(.8,1.1),1,1.05,R(),.5)}}
    // stones breaking the river
    for(let i=0;i<7;i++){const lt=r(0,CL),s=T.shore(t0+lt),w=T.width(t0+lt),e=R();const d=e<.45?s+r(.1,1.6):e<.7?s+w-r(.2,1.8):s+r(.15,.85)*w;const p=spot(d,lt),z=r(.25,.75),k='rock'+(R()*3|0);W.put(c,k,p.x,-.02+z*r(-.12,.22),p.z,r(0,TAU),z*1.3,z*.75,z,1,R(),e<.7?r(.4,.9):r(0,.5));rocks.push([p.x,p.t,z*1.1,d])}
    for(let i=0;i<9;i++){const lt=r(0,CL);rock(T.shore(t0+lt)+T.width(t0+lt)+r(0,1.2),lt,r(.3,.8),r(.5,1),.3)}
    // pebbles, thickest along the trail edges and waterline
    for(let i=0;i<340;i++){const lt=r(0,CL),e=R(),sh=T.shore(t0+lt),d=e<.40?(R()<.5?-1:1)*(.45+Math.abs(r(-.8,.8)+r(-.5,.5))):e<.62?r(-.9,.9):r(1.6,sh+.5),p=spot(d,lt),s=r(.018,.05)*(R()<.12?2.3:1);W.put(c,'peb'+(i%2),p.x,p.y+s*.1,p.z,r(0,TAU),s*r(.8,1.5),s*r(.5,.9),s,p.sh,R(),R()<.12?.8:r(0,.2),r(-.3,.3),r(-.3,.3))}
    yield;
    // ---- land surface
    const g=c.land.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,A=g.attributes.aG.array,nx=River.cols.length;
    for(let j=0;j<=TROWS;j++){const lt=j/TROWS*CL,t=t0+lt,X=T.x(t),e=.09;
      for(let i=0;i<nx;i++){const d=River.cols[i],x=X+d,k=j*nx+i,y=T.height(x,t),hx=T.height(x+e,t)-y,hz=y-T.height(x,t+e);P[k*3]=x;P[k*3+1]=y;P[k*3+2]=-lt;
        let a=-hx/e,b=1,q=-hz/e;const l=Math.hypot(a,b,q);N[k*3]=a/l;N[k*3+1]=b/l;N[k*3+2]=q/l;
        const wob=(n2(x*.9+3,t*.9)-.5)*.7,sh=T.shore(t),far=d-sh-T.width(t);let path=smooth(1.45,.75,Math.abs(d+wob*.6));
        if(d>1.05)path=Math.max(path,(.25+.75*n2(x*.7,t*.7+9))*smooth(1.7,2.3,d));if(far>-1)path=smooth(1.2,-.2,far)*.8;
        const moss=d<0?smooth(-1.1,-2.4,d)*.62:far>0?.62:Math.exp(-(((d-1.55+wob*.4)/.42)**2))*.75;
        let ao=1;for(const o of rocks){const u=o[0]-x,v=o[1]-t,D=u*u+v*v,m=o[2]*1.7;if(D<m*m)ao*=lerp(.42,1,smooth(.55,1,Math.sqrt(D)/m))}
        A[k*4]=path;A[k*4+1]=T.shade(d,x,t)*ao*(d<-2.2||far>1?.72:1);A[k*4+2]=moss;A[k*4+3]=0}
      if(j%22==21)yield}
    for(const n of['position','normal','aG'])g.attributes[n].needsUpdate=true;g.computeBoundingSphere();
    // ---- river surface, foam trailing downstream (toward smaller t) of each rock
    const w=c.river.geometry,p3=w.attributes.position.array,ar=w.attributes.aR.array;
    for(let j=0;j<=RR;j++){const lt=j/RR*CL,t=t0+lt,sh=T.shore(t)-1.1,W=T.width(t)+2.2,ra=T.rapid(t);for(let i=0;i<=RC;i++){const u=i/RC,s=u<.5?.5*Math.pow(u*2,1.35):1-.5*Math.pow((1-u)*2,1.35),d=sh+s*W,x=T.x(t)+d,k=j*(RC+1)+i;
        let f=ra*.55*S(Math.PI*u);for(const o of rocks){if(o[3]<sh)continue;const a=(x-o[0])/(o[2]*1.1),b=o[1]-t;if(b>-.7&&b<4.2)f+=.62*Math.exp(-a*a*1.3)*(b<0?1+b/.7:1-b/4.2)}
        p3[k*3]=x;p3[k*3+1]=0;p3[k*3+2]=-lt;ar[k*4]=d;ar[k*4+1]=t;ar[k*4+2]=Math.max(0,-T.height(x,t));ar[k*4+3]=Math.min(1,f)}}
    w.attributes.position.needsUpdate=w.attributes.aR.needsUpdate=true;w.computeBoundingSphere();
    yield;
    // ---- low growth
    const plant=(k,d,lt,s,gloss,up=0,sq=1,br=1)=>{const p=spot(d,lt);W.put(c,k,p.x,p.y+up-.02,p.z,r(0,TAU),s,s*sq,s,p.sh*br,R(),gloss,r(-.12,.12),r(-.12,.12))};
    // the bright line of seedlings between trail and river
    for(let i=0;i<560;i++){const lt=r(0,CL),t=t0+lt,den=n2(t*.55,8.2);if(R()>.25+den*1.1)continue;const d=1.5+(n2(t*.8,2.2)-.5)*.5+(R()+R()-1)*.42;plant(R()<.62?'sprig'+(i%2):R()<.7?'creep':'tuft',d,lt,r(.55,1.15),.5,0,1,1.32)}
    for(let i=0;i<420;i++)plant(R()<.6?'sprig'+(i%2):R()<.6?'creep':'tuft',-(1.25+Math.pow(R(),1.6)*4),r(0,CL),r(.7,1.5),.5);
    for(let i=0;i<60;i++){const lt=r(0,CL);plant(R()<.5?'creep':'sprig1',r(1.8,T.shore(t0+lt)-.1),lt,r(.5,1),.5)}
    for(const q of green){const n=8+q.s*22|0;for(let i=0;i<n;i++){const a=r(0,TAU),k=Math.sqrt(R())*q.s*.85;W.put(c,R()<.6?'creep':'sprig0',q.x+Math.cos(a)*k,q.y+(q.top-q.y)*(1-.75*(k/q.s)**2)-.05,q.z+Math.sin(a)*k,r(0,TAU),.9,r(.6,1),.9,q.sh,R(),.5)}if(R()<.55)W.put(c,'fern'+(R()*2|0),q.x+r(-.2,.2)*q.s,q.top-.08,q.z,r(0,TAU),.75,.75,.75,q.sh*1.05,R(),.45)}
    for(let i=0;i<26;i++)plant('fern'+(i%2),-(1.45+Math.pow(R(),1.3)*5),r(0,CL),r(.75,1.45),.45);
    for(let i=0;i<7;i++){const lt=r(0,CL);plant('fern'+(i%2),r(1.5,2.3),lt,r(.45,.8),.45)}
    for(let i=0;i<24;i++)plant('broad'+(i%2),-(1.7+Math.pow(R(),1.3)*6),r(0,CL),r(.7,1.4),1);
    for(let i=0;i<4;i++)plant('broad'+(i%2),r(1.7,2.5),r(0,CL),r(.4,.65),1);
    for(let i=0;i<34;i++)plant('bush'+(i%2),-(2.9+Math.pow(R(),1.1)*13),r(0,CL),r(.8,1.7),.55);
    for(let i=0;i<46;i++){const lt=r(0,CL),b=T.shore(t0+lt)+T.width(t0+lt);plant('bush'+(i%2),b+.5+Math.pow(R(),1.5)*13,lt,r(1,2.1),.55)}
    for(let i=0;i<7;i++){const lt=r(0,CL),b=T.shore(t0+lt)+T.width(t0+lt);plant('banana',b+r(1,7),lt,r(.9,1.5),.8)}
    for(let i=0;i<200;i++){const e=R();plant('lit'+(R()*4|0),e<.6?r(-1.6,1.6):r(-4,3),r(0,CL),r(.45,1.15),.9,.025)}
    yield;
    // ---- trees
    const tree=(k,d,lt,s,yaw,solid)=>{const p=spot(d,lt);W.put(c,k,p.x,p.y,p.z,yaw,s,s,s,p.sh*r(.55,.8),R(),.4);if(solid)c.solid.push([p.x,p.t,solid*s])};
    // near-side: trees[0..2] have boughs reaching +x, over the trail
    for(let i=0;i<4;i++)tree('tree'+((idx+i)%3+3)%3,-r(2.7,4.2)-(i%2)*2.6,(i+r(.15,.85))*5,r(.85,1.15),r(-.55,.55),.75);
    for(let i=0;i<4;i++)tree('tree'+(R()*3|0),-r(7,14),r(0,CL),r(.85,1.25),r(0,TAU),0);
    if(R()<.62){const lt=r(3,17);tree('slim',Math.min(T.shore(t0+lt)-.35,r(2.3,2.9)),lt,r(.8,1.05),r(0,TAU),.35)}
    for(let i=0;i<9;i++){const lt=(i+R())*CL/9,b=T.shore(t0+lt)+T.width(t0+lt);tree(R()<.45?'slim':'tree'+(R()*3|0),b+r(1.6,9),lt,r(.85,1.35),R()<.5?Math.PI+r(-.6,.6):r(0,TAU),0)}
    for(let i=0;i<15;i++){const lt=r(0,CL),b=T.shore(t0+lt)+T.width(t0+lt);tree('far'+(i%2),R()<.42?-r(14,38):b+r(9,38),lt,r(.9,1.5),r(0,TAU),0)}
    for(let i=0;i<3;i++){const p=spot(-r(2.1,4.5),r(0,CL));W.put(c,'palm'+(i%2),p.x,p.y,p.z,r(0,TAU),1,1,1,p.sh,R(),.9)}
    for(let i=0;i<2;i++){const lt=r(0,CL),b=T.shore(t0+lt)+T.width(t0+lt);plant('palm'+(i%2),b+r(2,8),lt,r(1,1.4),.8)}
    if(R()<.8){const p=spot(-r(1.75,2.2),r(2,18));W.put(c,'roots',p.x,p.y-.16,p.z,r(-.5,.5),1,1,1,p.sh,R(),.4)}
    for(const k in c.inst){const m=c.inst[k];m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true;m.visible=m.count>0;m.computeBoundingSphere()}
    c.group.visible=true
};
River.land='ground';River.river=true;

function buildPlants(M){
  const L=M.leaf,K=M.rock,bough=(y,yaw,len,rise,beard,leaf,spray,drop,r)=>({y,yaw,len,rise,beard,leaf,spray,drop,r});
  return{
    rock0:{geo:makeRock(3,5),mat:K,max:40},rock1:{geo:makeRock(11,5,7),mat:K,max:40},rock2:{geo:makeRock(23,5,15),mat:K,max:40},
    peb0:{geo:makeRock(31,1),mat:K,max:190},peb1:{geo:makeRock(47,1,6),mat:K,max:190},
    sprig0:{geo:makeSprig(1),mat:L,max:640},sprig1:{geo:makeSprig(2),mat:L,max:480},creep:{geo:makeSprig(3,'creeper'),mat:L,max:520},tuft:{geo:makeSprig(4,'tuft'),mat:L,max:260},
    fern0:{geo:makeFern(5),mat:L,max:30},fern1:{geo:makeFern(6),mat:L,max:30},
    broad0:{geo:makeBroad(7),mat:L,max:20},broad1:{geo:makeBroad(8),mat:L,max:20},
    bush0:{geo:makeBush(9,1.0,1.15,46),mat:L,max:44},bush1:{geo:makeBush(10,1.15,.95,46,'creeper'),mat:L,max:44},
    banana:{geo:makeBanana(12),mat:L,max:10},palm0:{geo:makePalm(13,2.3),mat:L,max:4},palm1:{geo:makePalm(14,.5),mat:L,max:4},roots:{geo:makeRoots(15),mat:L,max:2},
    lit0:{geo:litterVariant(0),mat:L,max:80},lit1:{geo:litterVariant(1),mat:L,max:80},lit2:{geo:litterVariant(2),mat:L,max:80},lit3:{geo:litterVariant(3),mat:L,max:80},
    tree0:{geo:makeTree(21,{H:19,r:.42,vines:170,puff:1.0,crown:70,cr:4.6,liana:4,boughs:[bough(5.2,.15,5.2,.9,5,2.4,3,2.0,.12),bough(7.4,-.7,5,1,4,3,4,2.6),bough(6.3,2.6,4,.6,3,2,3,2)]}),mat:L,max:12},
    tree1:{geo:makeTree(22,{H:22,r:.55,vines:110,puff:.7,crown:80,cr:5.2,liana:5,moss:.8,boughs:[bough(4.5,-.25,4.6,1.0,7,1.0,2,1.3,.10),bough(6.6,.5,5.6,.8,5,3.2,4,2.8,.13),bough(8.5,3.3,4.5,.7,4,2,4,2)]}),mat:L,max:12},
    tree2:{geo:makeTree(25,{H:17,r:.36,vines:200,puff:1.35,crown:60,cr:4.2,liana:3,boughs:[bough(6.0,.05,4.4,1.1,4,3.4,4,2.7,.11),bough(8.2,1.2,4.4,.7,3,3,4,2.4)]}),mat:L,max:12},
    slim:{geo:makeTree(26,{H:15,r:.17,vines:105,puff:.95,crown:46,cr:2.9,liana:0,boughs:[bough(6.5,1,2.4,.6,3,3,3,2)]}),mat:L,max:14},
    far0:{geo:makeTree(27,{H:21,r:.45,vines:70,puff:1.1,crown:46,cr:5.2,far:1}),mat:L,max:18},far1:{geo:makeTree(28,{H:17,r:.35,vines:80,puff:1.5,crown:40,cr:4.4,far:1}),mat:L,max:18}
  }}
