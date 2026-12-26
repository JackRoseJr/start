/* Overhead: a room has a ceiling, and it is as solid as the floor. Throw somebody too high in a room and they go into the tiles,
   not through them; the tiles come down with them and the hole stays. */
'use strict';
{
/* what is above this spot: a height, or nothing but lights and sky */
World.ceilAt=function(x,z){return this.kind==='back'?(this.tourId||x<1.5?CEIL:4.6+9):this.kind==='dock'?7.2:this.kind==='ring'?9.2:1e3};
const HI=['head','handL','handR','footL','footR','chest','shinL','shinR','farmL','farmR'].map(n=>BI[n]),S1=Rig.prototype.solve,LO=[['f1L',.03],['f1R',.03],['f2L',.022],['f2R',.022],['hair1',.05],['hair2',.04],['head',.03],['farmL',.04],['farmR',.04],['handL',.028],['handR',.028]].map(q=>[BI[q[0]],q[1]]).filter(q=>q[0]!=null);
/* the whole figure is kept under it. how far a body reaches above its own hips comes from the frame before, so it follows the pose */
Rig.prototype.solve=function(o,root,...a){const v=o.v;if(!Game.live||World.kind==='menu'){this.cx=0;return S1.call(this,o,root,...a)}const C=World.ceilAt(root.x,root.z)-.13,s=this.s||this.b?.s||1,y=v[1],ry=root.y+y*s;let ex=0;if(ry>C-2.1){let t=.25;if(this.ok)for(const i of HI)t=Math.max(t,this.pos[i].y-this.pos[0].y);t=this.ct=lerp(this.ct??t,t,.6);ex=Math.max(0,ry+Math.max(t,this.ct)-C)}this.cx=ex;if(ex>0)v[1]=y-ex/s;const r=S1.call(this,o,root,...a);v[1]=y;let m=0;for(const i of HI)m=Math.max(m,this.pos[i].y);m-=C+.06;if(m>0){for(const q of this.pos)q.y-=m;for(const q of this.wr||[])q.y-=m;this.cx=Math.max(this.cx,m)}
 /* and nothing sinks into the floor either: fingertips, hair and the back of the head rest on it */
 for(const[i,q]of LO){const b=this.pos[i];if(!b)continue;const f=(this.gnd?this.gnd(b.x,b.z):Math.min(World.floorAt(b.x,b.z),root.y+.02))+q;if(b.y<f&&b.y>f-.32)b.y=f}return r};
const tex=()=>World._hole||=draw(256,256,(x,w)=>{const r=rng(41);x.clearRect(0,0,w,w);const jag=(R,j,f)=>{x.beginPath();for(let i=0;i<26;i++){const a=i/26*6.283,q=R*(1-j+r()*j*2);x.lineTo(128+Math.cos(a)*q,128+Math.sin(a)*q)}x.closePath();x.fillStyle=f;x.fill()};jag(104,.12,'rgba(60,54,46,.55)');jag(88,.13,'#b9b1a2');jag(78,.15,'#0a0908');x.strokeStyle='rgba(20,18,16,.8)';for(let i=0;i<13;i++){const a=r()*6.283;x.lineWidth=1+r()*2;x.beginPath();x.moveTo(128+Math.cos(a)*80,128+Math.sin(a)*80);x.lineTo(128+Math.cos(a+.1)*(100+r()*26),128+Math.sin(a+.1)*(100+r()*26));x.stroke()}});
/* heads, feet, whatever got there first */
Game.ceiling=function(w,by){const p=w.rig.pos;let b=p[0];for(const i of HI)if(p[i].y>b.y)b=p[i];const y=World.ceilAt(b.x,b.z),room=World.kind==='back'&&y<5;Snd.wood();Snd.hit(1.1);this.shake(.22);this.stop=Math.max(this.stop,.05);this.pop(.8);UI.tag(w,'Into the ceiling!');w.b.face?.('hurt');if(!room)return;this.damage(w,5,'head',by);
 const H=World.holes=(World.holes||[]).filter(h=>h.g===World.g);if(H.length<7&&!H.some(h=>Math.hypot(h.x-b.x,h.z-b.z)<.5)){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.25,1.25),new THREE.MeshStandardMaterial({map:tex(),transparent:true,roughness:1,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,depthWrite:false}));m.rotation.set(Math.PI/2,0,Math.random()*6);m.position.set(b.x,y-.012,b.z);World.g.add(m);H.push({x:b.x,z:b.z,g:World.g})}
 for(let i=0;i<14;i++)FX.chunk({x:b.x+(Math.random()-.5)*.8,y:y-.15,z:b.z+(Math.random()-.5)*.8,f:World.floorAt(b.x,b.z)},[.05+Math.random()*.10,.018,.05+Math.random()*.10],[.82,.80,.74],.9);
 for(let i=0;i<26;i++)FX.p(b.x+(Math.random()-.5)*.9,y-.1,b.z+(Math.random()-.5)*.9,(Math.random()-.5)*.9,-.4-Math.random()*1.4,(Math.random()-.5)*.9,{c:[.74,.71,.66],a:.26,add:0,k:1,s:.16,gr:1.2,g:-.8,L:1.5,dr:1.6})};
const P1=Game.pairStep,P2=Game.solo;
Object.assign(Game,{
 /* the time that would have been spent up in the roof is not spent at all */
 pairStep(p,dt){const x=Math.max(p.v.rig.cx||0,p.a.rig.cx||0);P1.call(this,p,dt*(1+Math.min(.9,x*2)));const w=(p.v.rig.cx||0)>.12?p.v:(p.a.rig.cx||0)>.12?p.a:null;if(w&&!p.roof&&this.fight&&!this.over){p.roof=1;this.ceiling(w,w===p.v?p.a:null)}},
 solo(w,dt){P2.call(this,w,dt);if(World.rects&&!w.pair&&!w.over&&!w.lying&&['free','run','stun'].includes(w.state)&&!World.inside(w.pos.x,w.pos.z)){const c=World.clampPt(w.pos.x,w.pos.z),k=1-Math.exp(-12*dt);w.pos.x+=(c[0]-w.pos.x)*k;w.pos.z+=(c[1]-w.pos.z)*k}const x=w.rig.cx||0;if(x>.2&&w.fallH!=null&&!w.roof){w.roof=1;if(w.fv>0)w.fv=0;this.ceiling(w,null)}else if(w.roof&&x<=0&&w.fallH==null)w.roof=0}});
}
