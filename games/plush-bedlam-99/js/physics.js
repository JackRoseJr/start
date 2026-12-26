/* Physics: falling bodies fall. The clock of every throw, dive and knockdown is bent so that the drop follows real gravity,
   a body bounces once and settles, and a table snaps in the middle, folds and stays there. Timings measured from hardcore footage. */
'use strict';
const PHY=(()=>{
const SO={v:new Float32Array(I.tw+2)},WV=new WeakMap(),DT=.01,norm=a=>((a%360)+540)%360-180;
/* height of the trunk through a clip: hips, with a share for a body standing on its head */
const track=(c,add)=>{const n=Math.ceil(c.len/DT)+1,h=new Float32Array(n);for(let i=0;i<n;i++){sample(c,Math.min(c.len,i*DT),SO);h[i]=SO.v[1]+(add?add(i*DT):0)}return h};
/* the playback rate that turns the clip's own drop, ending at te, into free fall. g is in game time */
function bend(c,te,add,g,u=0){const h=track(c,add),e=Math.min(h.length-1,Math.round(te/DT)),r=new Float32Array(h.length).fill(1);let a=e;const lo=h[e];while(a>1&&(h[a-1]>=h[a]-.0015))a--;
 /* skip any hold at the top: the fall starts where the height really starts to go */
 const top=h[a];let s=a;while(s<e&&top-h[s]<.03)s++;const H=top-lo;if(H<.28||e-a<4)return null;const T=y=>(Math.sqrt(u*u+2*g*Math.max(0,y))-u)/g;let p=T(top-h[s]);for(let i=s;i<e;i++){const q=T(top-h[i+1]),d=Math.max(1e-4,q-p);r[i]=clamp(DT/d,.4,5);p=q}
 /* round the corners so nothing jerks into or out of the drop */
 const q=r.slice();for(let i=Math.max(2,s-4);i<e;i++){let v=0,k=0;for(let j=-3;j<=3;j++){const z=clamp(i+j,0,r.length-1);if(z<e){v+=r[z];k++}}q[i]=v/k}let tt=0;for(let i=s;i<e;i++)tt+=DT/q[i];const f=clamp(tt/T(H),.4,1.6);for(let i=s;i<e;i++)q[i]*=f;return{r:q,s:s*DT,e:e*DT,H}}
/* nobody is let go of: they are thrown at the floor. A throw comes down at about two and a half times the pull of the earth with a shove at the top,
   a knockdown and a dive somewhat less, a fall off a balcony less again */
const G=()=>9.8/(PACE.sp*PACE.sp),DRV={throw:2.5,push:1.5,solo:1.9,dive:1.7,high:1.55,lift:1.20};
const get=(key,f)=>{let q=WV.get(key);if(!q||q.g!==PACE.sp){q={g:PACE.sp,v:f()};WV.set(key,q)}return q.v};
const at=(b,t)=>b&&t>=b.s-.03&&t<b.e?b.r[Math.min(b.r.length-1,Math.round(t/DT))]:0;
return{
 /* throws: every slam in the move is its own drop */
 pair(p,k){const m=p.m;if(m.kind==='hold'||m.over)return k;const L=get(m,()=>(m.ev||[]).filter(e=>e[1]==='slam').map(e=>bend(m.V,e[0],null,G()*(m.fin||m.dmg>=15?DRV.throw*1.12:DRV.throw),DRV.push)).filter(Boolean));for(const b of L){const r=at(b,p.t);if(r)return p.fall=r}p.fall=0;return p.e&&p.t>(L.length?L[L.length-1].e:0)?k:k*DRV.lift},
 solo(w,k){const c=w.clip;if(!c)return k;if(w.state==='dive'&&w.move&&w.move.hit&&!w.move.multi){const d=w.dropY?RH:0,h=w.move.hit;const b=get(d?w.move:c,()=>bend(c,h,d?t=>RH*(1-smooth((t-.15)/(h-.1))):null,G()*DRV.dive,.6));const r=at(b,w.t);if(r)return r;return k}
  if(w.state==='react'&&!w.over&&w.fallH==null&&c.ev){const L=get(c,()=>c.ev.filter(e=>e[1]==='slam'||e[1]==='fall').map(e=>bend(c,e[0],null,G()*DRV.solo,.7)).filter(Boolean));for(const b of L){const r=at(b,w.t);if(r)return r}}return k},
 bend,G,DRV,hG:()=>G()*DRV.high}})();
/* ---------- one small bounce, then dead weight ---------- */
{const I0=Game.impact,P0=Game.pose,L0=Game.land;
 const bounce=(w,k)=>{const v=clamp(.75+k*.72,.7,2.15);if(!(w.bv>v)){w.bv=v;w.by=w.by||0;w.bn=0}};
 /* the floor hits back: the body folds round the blow, the head whips, arms and legs fly up, and whoever did it drives through it */
 const slammed=(v,a,k,m)=>{const g=v.rig,h=Math.min(2,k*(.7+m.dmg*.035)),up=v.o.v[1]<.5;g.fl=1;if(!g.sp)g.kick('body',0,0,0,0);const S=g.sp.v;S[0]+=(up?210:120)*h;S[3]+=(((v.o.v[3]%360)+540)%360-180<0?300:-300)*h;S[4]+=(Math.random()-.5)*260*h;S[8]-=.55*h;if(a&&a.rig.ok){if(!a.rig.sp)a.rig.kick('body',0,0,0,0);const A=a.rig.sp.v;A[8]-=.85*h;A[0]+=130*h;A[3]+=90*h}};
 Object.assign(Game,{
 impact(p,ev){I0.call(this,p,ev);if(ev[1]==='slam'&&p.v.rig.ok){bounce(p.v,ev[2]||1);const g=p.v.rig;slammed(p.v,p.a,ev[2]||1,p.m)}},
 land(w,p,k=1,r){L0.call(this,w,p,k,r);if(w&&w.rig&&w.rig.ok&&(w.state==='react'||w.lying||w.pair))bounce(w,k*.8)},
 pose(w,dt){const g=w.rig;if(w.bv!=null&&dt){w.bv-=PHY.G()*1.7*dt;w.by+=w.bv*dt;if(w.by<=0){w.by=0;if(++w.bn>=2||w.bv>-.7)w.bv=null;else w.bv*=-.34}}else if(w.bv==null)w.by=0;g.bo=(w.by||0)-(w.sunk?.56*Math.min(1,w.sunk):0);P0.call(this,w,dt)}});
 const PS=Game.pairStep;Game.pairStep=function(p,dt){for(const w of[p.a,p.v,p.b])if(w){if(w.bv!=null&&dt){w.bv-=PHY.G()*1.7*dt;w.by+=w.bv*dt;if(w.by<=0){w.by=0;if(++w.bn>=2||w.bv>-.7)w.bv=null;else w.bv*=-.34}}w.rig.bo=w.by||0}return PS.call(this,p,dt)}}
/* ---------- tables: snap, fold, and lie there in two halves with the legs still on ---------- */
World.table=function(x,z,ry=0,y=null){const g=new THREE.Group(),w=this.tbW||=Real.mat('oak',{obj:1,tint:'#8a6440',amt:.45,s:1.0,rough:1.0,dirt:.45}),raw=this.tbR||=Real.mat('greyoak',{obj:1,tint:'#d8b888',amt:.5,s:.5}),s=this.tbS||=std('#7c8084',.38,.9);
 const mkH=sg=>{const G=new THREE.Group();this.box(.90,.026,.74,w,sg*.45,0,0,{to:G});for(const q of[-.35,.35])this.box(.88,.045,.018,s,sg*.45,-.032,q,{to:G});this.box(.018,.045,.70,s,sg*.888,-.032,0,{to:G});
  const L=new THREE.Group();for(const q of[-.29,.29]){this.cyl(.0125,.72,s,0,-.36,q,{to:L,n:8});this.cyl(.009,.36,s,-sg*.13,-.16,q,{to:L,n:6,rz:sg*-.85})}this.cyl(.0125,.58,s,0,-.70,0,{to:L,n:8,rx:Math.PI/2});this.cyl(.010,.58,s,0,-.34,0,{to:L,n:8,rx:Math.PI/2});L.position.set(sg*.70,-.02,0);G.add(L);G.L=L;
  /* the torn edge, only seen once it breaks */
  const T=new THREE.Group();const r=rng(sg+7);for(let i=0;i<11;i++){const k=.03+r()*.09,m=this.box(k,.012+r()*.012,.05,raw,-sg*k*.4,(r()-.5)*.012,-.34+i*.068,{to:T});m.rotation.y=(r()-.5)*.5}T.visible=false;G.add(T);G.T=T;G.position.y=.745;g.add(G);return G};
 const A=mkH(-1),B=mkH(1),Y=y??this.floorAt(x,z);g.position.set(x,Y,z);g.rotation.y=ry;this.g.add(g);const p={type:'table',x,z,ry,hx:.90,hz:.38,h:.76,y:Y,g,break:1,dmg:9,A,B};
 p.smash=()=>{if(p.dead)return;p.dead=1;A.T.visible=B.T.visible=true;const t0=this.t,rA=(Math.random()-.5)*.5,rB=(Math.random()-.5)*.5,late=Math.random()*.12,fl=p.drop||0;
  this.anim.push(()=>{const t=this.t-t0,c=clamp(t/.13),e=clamp((t-.16-late)/.34),u=c*c,v=e*e*(3-2*e),bn=e>0&&e<1?0:t>.5&&t<.72?Math.sin((t-.5)/.22*Math.PI)*.018:0;
   for(const[G,s,r]of[[A,-1,rA],[B,1,rB]]){/* first the middle goes to the floor while the ends still stand on their legs, then the legs give */
    const top=.70*(1-v)+.035*v,mid=lerp(.745,.03,u);G.position.y=mid+bn-fl*v;G.rotation.z=s*(Math.asin(clamp((lerp(.745,top,Math.min(1,c*1))-mid)/.90,-1,1)))*(1-v*.0);G.position.x=s*(.02+.10*v);G.rotation.y=r*v;G.L.rotation.z=s*lerp(u*.55,-1.42,v)}return t<.9});return 0};
 this.props.push(p);return p};
/* a stack: each one lies flat on the one below, and they go down one after another */
World.stack=function(x,z,ry,n,y=null){const Y=y??this.floorAt(x,z),L=[];for(let i=0;i<n;i++){const p=this.table(x+(i%2)*.03,z+(i%2)*-.03,ry+(i%2?.03:-.02),Y+i*.775);p.lvl=i;L.push(p)}L.forEach(p=>{p.pile=L});return L};
/* through a pile: top first, a beat between each, and the wreckage ends up on the wreckage */
Game.pileDrive=function(L,by){let k=0;const T=L.filter(p=>!p.dead).sort((a,b)=>b.y-a.y);T.forEach((p,i)=>{const go=()=>{if(!this.live)return;const y=p.y;p.drop=y-World.floorAt(p.x,p.z)-(T.length-1-i)*.05;p.smash();const P={x:p.x,y:y+.5,z:p.z,f:World.floorAt(p.x,p.z)};FX.wood(P);Snd.wood();this.shake(.22);if(p.fire)Game.crashFire?.(p,P)};i?World.anim.push((()=>{let t=i*.085;return dt=>(t-=dt)>0?1:(go(),0)})()):go();k++});return k};
