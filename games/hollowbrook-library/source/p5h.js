/* ================= PART 5H: AUTOMATIC OBJECT PASS (applies to every object on every Hollowbrook floor) ================= Produced by Jack Orville Rose Jr. */
const OBJP={shadows:0,glints:0,bounce:0};
function quadsGeo(list){const pos=[],idx=[];list.forEach(([x0,x1,z0,z1,y],k)=>{pos.push(x0,y,z0,x1,y,z0,x1,y,z1,x0,y,z1);const o=k*4;idx.push(o,o+2,o+1,o,o+3,o+2)});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);return g}
towerFlors.forEach(i=>{const f=FLR[i],sh1=[],sh2=[],bn=[],gl=[];
 f.col.forEach(c=>{const dx=c[1]-c[0],dz=c[3]-c[2];if(Math.min(dx,dz)<.25||Math.max(dx,dz)>40)return;const cx=(c[0]+c[1])/2,cz=(c[2]+c[3])/2,y=(f.gy?f.gy(cx,cz):0)+.013;
  sh1.push([c[0]-.06,c[1]+.06,c[2]-.06,c[3]+.06,y]);sh2.push([c[0]-.22,c[1]+.22,c[2]-.22,c[3]+.22,y-.002]);
  if(dx*dz>1.6&&Math.max(dx,dz)>2.2)bn.push([c[0]-.5,c[1]+.5,c[2]-.5,c[3]+.5,y+.004])});
 f.px.forEach(p=>{const u=p.userData,s=Math.max(p.scale.x,p.scale.z);if(!u.type||p.position.y>2.6||s>4)return;const h=Math.max(.5,s*.5+.2),y=(f.gy?f.gy(p.position.x,p.position.z):0)+.02;gl.push([p.position.x-h,p.position.x+h,p.position.z-h,p.position.z+h,y])});
 if(sh2.length){const m=new THREE.Mesh(quadsGeo(sh2),basic({color:0x000000,transparent:true,opacity:.1,depthWrite:false}));m.renderOrder=1;f.g.add(m)}
 if(sh1.length){const m=new THREE.Mesh(quadsGeo(sh1),basic({color:0x000000,transparent:true,opacity:.2,depthWrite:false}));m.renderOrder=1;f.g.add(m);OBJP.shadows+=sh1.length}
 if(bn.length){const m=new THREE.Mesh(quadsGeo(bn),basic({color:0xffb860,transparent:true,opacity:.035,depthWrite:false,blending:THREE.AdditiveBlending}));m.renderOrder=1;f.g.add(m);OBJP.bounce+=bn.length}
 if(gl.length){const mat=basic({color:0xffc060,transparent:true,opacity:.1,depthWrite:false,blending:THREE.AdditiveBlending}),m=new THREE.Mesh(quadsGeo(gl),mat);m.renderOrder=2;f.g.add(m);OBJP.glints+=gl.length;f.upd.push((dt,t)=>{mat.opacity=.07+.06*Math.sin(t*2)})}});
const OBJN=[];
if(OBJP.shadows)OBJN.push('Soft contact shadows under every solid object ('+OBJP.shadows+' objects across the floors)');
if(OBJP.bounce)OBJN.push('Warm light bounce on the floor beside every large shelf and table ('+OBJP.bounce+' objects)');
if(OBJP.glints)OBJN.push('Gently pulsing glow around every interactive object ('+OBJP.glints+' objects)');
OBJN.forEach(n=>F4(n));
