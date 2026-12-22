/** Shapes for things there are many of: cars, vans, buses, trees, street furniture and the crowd. Each is one merged geometry, drawn instanced. */
import * as THREE from 'three';
import {RNG} from './core.js';
import {loft,ball,box,tube,rbox,paint,merge} from './shapes.js';

const DK=.09,PI=Math.PI;
let CAR=null;
/** Cars face +z. body = painted shell, glass, wheel, head (white lamps), tail (red lamps); van versions too. */
export function carGeos(){
  if(CAR)return CAR;
  const E=4.6,arch=(z,x=.93)=>{const o=[];for(const s of [-1,1]){const c=new THREE.CylinderGeometry(.42,.42,.06,18);c.rotateZ(PI/2);c.translate(s*(x-.028),.36,z);c.deleteAttribute('uv');o.push(paint(c,.035));}return o;};
  const shell=loft([[-2.16,.70,.17,0,.56,E],[-2.12,.84,.27,0,.60,E],[-1.9,.89,.33,0,.66,E],[-1.2,.91,.345,0,.675,E],[0,.92,.335,0,.665,E],[1.0,.91,.31,0,.64,E],[1.7,.88,.27,0,.60,E],[2.05,.82,.215,0,.55,E],[2.15,.68,.14,0,.50,E]],22,'z');
  const roof=loft([[1.36,.60,.80,0,-.32,4],[1.405,.625,.83,0,-.32,4],[1.44,.60,.78,0,-.32,4],[1.46,.44,.58,0,-.32,4]],20);
  const pill=[];for(const s of [-1,1]){pill.push(paint(box(.035,.46,.09,s*.70,1.17,-.36),.9));}
  const body=merge([paint(shell,1),paint(rbox(1.76,.20,4.18,0,.33,0,.05),DK),paint(roof,1),...pill,...arch(1.32),...arch(-1.32),paint(box(1.1,.14,.05,0,.44,2.13),DK),paint(box(1.62,.09,.1,0,.33,2.08),DK),paint(box(1.62,.12,.1,0,.36,-2.1),DK),paint(box(.46,.12,.03,0,.52,-2.15),.95),
    paint(box(.16,.10,.09,-.99,.98,.62),.85),paint(box(.16,.10,.09,.99,.98,.62),.85),...[-1,1].flatMap(s=>[paint(box(.012,.03,.14,s*.922,.80,-.02),.4),paint(box(.012,.03,.14,s*.922,.80,-.98),.4)])]);
  const glass=loft([[.93,.80,1.36,0,-.34,4.6],[.99,.79,1.30,0,-.34,4.6],[1.37,.62,.82,0,-.32,4.2],[1.41,.58,.78,0,-.32,4.2]],22);
  const lamp=(z,y,w,h,x)=>merge([-1,1].map(s=>rbox(w,h,.08,s*x,y,z,.03)));
  const wheel=(()=>{const t=new THREE.CylinderGeometry(.335,.335,.22,14);t.rotateZ(PI/2);t.deleteAttribute('uv');const o=[paint(t,.05)];for(const s of [-1,1]){const r=new THREE.CylinderGeometry(.215,.235,.02,10);r.rotateZ(PI/2);r.translate(s*.115,0,0);r.deleteAttribute('uv');o.push(paint(r,.5));for(let i=0;i<5;i++){const b=box(.014,.17,.055,s*.128,.10,0);b.rotateX(i*PI*2/5);o.push(paint(b,.78));}const h=new THREE.CylinderGeometry(.05,.05,.03,8);h.rotateZ(PI/2);h.translate(s*.128,0,0);h.deleteAttribute('uv');o.push(paint(h,.3));}return merge(o);})();
  // van: tall box body with a raked nose
  const vs=loft([[-2.45,.90,.80,0,1.18,7],[-2.40,.97,.86,0,1.22,7],[-1,.98,.87,0,1.23,7],[.95,.98,.87,0,1.23,7],[1.35,.96,.78,0,1.14,6],[1.75,.93,.52,0,.88,5],[2.2,.90,.36,0,.72,5],[2.42,.84,.27,0,.62,5],[2.5,.72,.18,0,.55,5]],22,'z');
  const vbody=merge([paint(vs,1),paint(rbox(1.90,.22,4.82,0,.40,0,.05),DK),...arch(1.45,.99),...arch(-1.45,.99),paint(box(1.2,.16,.05,0,.55,2.49),DK),paint(box(1.8,.12,.1,0,.36,-2.44),DK),paint(box(.015,1.35,.02,-.985,1.2,-.4),.5),paint(box(.015,1.35,.02,.985,1.2,-.4),.5),paint(box(.03,1.5,.02,0,1.2,-2.46),.4),paint(box(.2,.2,.1,-1.08,1.25,1.25),DK),paint(box(.2,.2,.1,1.08,1.25,1.25),DK)]);
  const wsh=box(1.62,.74,.03,0,0,0);wsh.rotateX(-.86);wsh.translate(0,1.46,1.52);const vglass=merge([wsh,...[-1,1].map(s=>rbox(.03,.5,.85,s*.985,1.55,.72,.02)),box(.7,.46,.03,-.42,1.6,-2.45),box(.7,.46,.03,.42,1.6,-2.45)]);
  // bus: long rounded box, glass band, lamps and skirt
  const bs=loft([[-5.5,1.12,1.32,0,1.78,8],[-5.42,1.24,1.44,0,1.80,9],[5.3,1.24,1.44,0,1.80,9],[5.44,1.2,1.4,0,1.78,8],[5.5,1.05,1.26,0,1.74,7]],26,'z');
  const bus=merge([paint(bs,1),paint(rbox(2.50,.30,10.96,0,.46,0,.05),.10),paint(box(2.52,.16,10.6,0,1.12,0),.88),...[-1,1].map(s=>paint(box(.36,.26,.05,s*.86,.86,5.5),1)),paint(box(1.4,.2,.05,0,.62,5.5),.1),paint(box(1.9,.28,5,0,3.32,-1.4),.6),...[-1,1].flatMap(s=>[paint(box(.1,.42,.24,s*1.42,2.45,5.35),.08)]),...[3.4,-3.2].flatMap(z=>[-1,1].map(s=>{const c=new THREE.CylinderGeometry(.62,.62,.05,20);c.rotateZ(PI/2);c.translate(s*1.235,.52,z);c.deleteAttribute('uv');return paint(c,.04);}))]);
  const bglass=merge([rbox(2.53,1.02,9.7,0,2.30,-.2,.04,14),rbox(2.16,1.5,.1,0,2.02,5.47,.05,8),rbox(1.9,.8,.1,0,2.3,-5.47,.05,8)]);
  return CAR={body,glass,wheel,head:lamp(2.10,.60,.36,.13,.60),tail:lamp(-2.12,.72,.34,.12,.62),vbody,vglass,vhead:lamp(2.44,.80,.3,.18,.68),vtail:lamp(-2.45,.95,.14,.4,.86),bus,bglass};
}
/** Leaf-card clusters: normals point outwards so the crown is lit as a soft whole. */
function leafTex(kind){
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=new RNG(kind.length*19+2);
  if(kind==='round'){for(let i=0;i<150;i++){const a=r.next()*6.3,d=Math.sqrt(r.next())*98,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d,l=r.range(150,255)|0;g.save();g.translate(x,y);g.rotate(r.next()*6.3);g.fillStyle='rgb('+l+','+l+','+(l*.9|0)+')';g.beginPath();g.moveTo(0,-16);g.quadraticCurveTo(12,-4,0,16);g.quadraticCurveTo(-12,-4,0,-16);g.fill();g.strokeStyle='rgba(60,70,50,.5)';g.lineWidth=1;g.beginPath();g.moveTo(0,-14);g.lineTo(0,14);g.stroke();g.restore();}}
  else if(kind==='pine'){g.lineCap='round';for(let b=0;b<9;b++){const x0=128+(b-4)*4,x1=128+(b-4)*27;for(let i=0;i<46;i++){const t=i/46,x=x0+(x1-x0)*t,y=12+t*232,l=r.range(130,240)|0;g.strokeStyle='rgb('+l+','+l+','+(l*.95|0)+')';g.lineWidth=2.6;for(const s of [-1,1]){g.beginPath();g.moveTo(x,y);g.lineTo(x+s*r.range(9,20),y+r.range(5,14));g.stroke();}}}}
  else{g.lineCap='round';g.strokeStyle='#b8b08a';g.lineWidth=6;g.beginPath();g.moveTo(6,128);g.lineTo(250,128);g.stroke();for(let i=0;i<62;i++){const x=12+i*3.8,k=Math.sin(PI*Math.min(1,.12+x/262))*108,l=r.range(150,245)|0;g.strokeStyle='rgb('+l+','+l+','+(l*.85|0)+')';g.lineWidth=3;for(const s of [-1,1]){g.beginPath();g.moveTo(x,128);g.lineTo(x+26,128+s*k);g.stroke();}}}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
}
function cards(list){   // [centre, right, up, normal]
  const P=[],N=[],U=[],I=[];for(const [c,r,u,n,cv] of list){const k=P.length/3;for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(c.x+r.x*a+u.x*b,c.y+r.y*a+u.y*b,c.z+r.z*a+u.z*b);const m=n.clone().addScaledVector(r,a*.5*cv).addScaledVector(u,b*.5*cv).normalize();N.push(m.x,m.y,m.z);U.push((a+1)/2,(b+1)/2);}I.push(k,k+1,k+2,k,k+2,k+3);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);return g;
}
export function treeGeos(kind){
  const r=new RNG(63),v=(x,y,z)=>new THREE.Vector3(x,y,z),L=[];
  if(kind==='pine'){for(let k=0;k<4;k++){const h=.5-k*.27,rad=.16+k*.23,n=6+Math.round(k*1.6);for(let i=0;i<n;i++){const a=i/n*PI*2+k*.7,o=v(Math.cos(a),0,Math.sin(a)),s=v(-Math.sin(a),0,Math.cos(a));L.push([v(o.x*rad*.62,h-.13,o.z*rad*.62),s.clone().multiplyScalar(.30+k*.045),o.clone().multiplyScalar(-rad*.62).add(v(0,.19,0)),v(o.x*.8,.62,o.z*.8),.5]);}}}
  else if(kind==='palm'){for(let i=0;i<5;i++){const a=i/5*PI*2,o=v(Math.cos(a),0,Math.sin(a)),s=v(-Math.sin(a),0,Math.cos(a));for(let q=0;q<2;q++){const d=q?1.42:.5,y=q?-.28:.16;L.push([v(o.x*d,y,o.z*d),o.clone().multiplyScalar(.56).add(v(0,q?-.34:.05,0)),s.clone().multiplyScalar(.34).add(v(0,-.12,0)),v(o.x*.2,1,o.z*.2),.4]);}}}
  else for(let i=0;i<30;i++){const y=1-2*(i+.5)/30,q=Math.sqrt(1-y*y),a=i*2.39996,n=v(Math.cos(a)*q,y*.9+.12,Math.sin(a)*q).normalize(),t=v(r.next()-.5,r.next()-.5,r.next()-.5).cross(n).normalize(),u=n.clone().cross(t).addScaledVector(n,r.range(-.5,.5)).normalize(),s=r.range(.40,.56);L.push([n.clone().multiplyScalar(.70),t.multiplyScalar(s),u.multiplyScalar(s),n,.8]);}
  const crown=cards(L);
  const limbs=[loft(kind==='palm'?[[-1.5,.20,.20],[-1.3,.15,.15],[0,.11,.11,.05],[1.5,.10,.10]]:[[-1.5,.30,.30],[-1.36,.21,.21],[-.6,.165,.165,.02],[.6,.13,.13,-.02,.02],[1.5,.085,.085,.03]],9)];
  if(kind!=='palm'&&kind!=='pine')for(let i=0;i<5;i++){const b=loft([[0,.07,.07],[.55,.048,.048,.03],[1.25,.018,.018,.09]],6);b.rotateZ(.62+.1*(i%3));b.rotateY(i*PI*2/5+.4);b.translate(0,.55+i*.17,0);limbs.push(b);}
  return {crown,trunk:merge(limbs.map(g=>paint(g,1))),tex:leafTex(kind==='pine'||kind==='palm'?kind:'round')};
}
/** Bare winter branches, about 2.4 m of twigs. */
export function twigGeo(){const o=[],r=new RNG(5);for(let i=0;i<11;i++){const b=loft([[0,.030,.030],[.7,.020,.020,.05*(i%2?1:-1)],[r.range(1.2,1.8),.006,.006,.12*(i%2?1:-1)]],4);b.rotateZ(r.range(.25,1.05));b.rotateY(i*2.4);b.translate(0,-.9+i*.13,0);o.push(paint(b,1));}return merge(o);}
/** The crowd, in parts that swing: 1.78 m tall, facing +z. Grey levels multiply each person's own colours. */
export function crowdGeos(){
  const coat=merge([paint(loft([[-.22,.205,.150,0,0,2.6],[-.20,.212,.156,0,0,2.6],[.0,.185,.135,0,0,2.5],[.14,.170,.122,0,0,2.5],[.32,.194,.132,0,.005,2.5],[.43,.210,.130,0,0,2.4],[.50,.196,.116,0,0,2.2],[.55,.150,.102,0,0,2],[.60,.096,.086,0,-.004,2],[.63,.085,.075,0,-.004,2]],16),1,(x,y,z)=>y<-.19?.7:null),paint(loft([[.565,.105,.092,0,.002],[.625,.092,.086,0,-.008],[.665,.088,.080,0,-.014],[.655,.070,.062,0,-.012]],14),.8),paint(box(.014,.62,.01,0,.18,.133),.55)]);coat.translate(0,.90,0);
  const arm=merge([paint(loft([[.01,.030,.034],[-.008,.048,.052],[-.05,.056,.060],[-.28,.047,.049,0,.012],[-.52,.038,.040,0,.075]],10),1),paint(loft([[-.51,.030,.034,0,.075],[-.57,.036,.042,0,.095],[-.65,.026,.032,0,.115],[-.68,.012,.014,0,.12]],8),.16)]);
  const thigh=paint(loft([[.02,.078,.085],[-.02,.088,.095],[-.42,.062,.066],[-.45,.052,.056]],10),1);
  const shin=merge([paint(loft([[.02,.052,.056],[-.02,.062,.066],[-.36,.052,.056,0,-.006],[-.38,.050,.054,0,-.006]],10),1),paint(loft([[-.105,.040,.038,0,-.435,3],[-.09,.050,.050,0,-.425,3],[.03,.052,.046,0,-.430,3],[.13,.050,.032,0,-.445,3],[.175,.032,.022,0,-.452,3]],10,'z'),.10)]);
  const head=merge([paint(loft([[-.24,.052,.054,0,-.012],[-.13,.050,.056,0,-.006],[-.128,.030,.034,0,.045],[-.105,.058,.066,0,.030],[-.07,.076,.090,0,.016],[-.02,.090,.108,0,.004],[.04,.099,.119,0,-.004],[.09,.094,.115,0,-.008],[.135,.068,.086,0,-.010],[.158,.026,.034,0,-.010]],16),1),
    paint(loft([[-.035,.018,.012,0,.112],[-.02,.017,.022,0,.114],[.03,.010,.008,0,.116]],8),.96),...[-1,1].flatMap(s=>[paint(ball(.012,.026,.020,s*.099,.0,-.01,6,5),.86),paint(ball(.013,.009,.006,s*.037,.022,.112,8,6),.05),paint(box(.036,.008,.01,s*.037,.048,.114),.22)]),paint(box(.046,.009,.01,0,-.062,.104),.42)]);head.translate(0,1.63,0);
  return {coat,arm,thigh,shin,head,hair:hairGeo('short',1.63),hairL:hairGeo('long',1.63),umb:umbrella()};
}
function umbrella(){const g=new THREE.SphereGeometry(.68,8,5,0,PI*2,0,PI*.36);g.scale(1,.8,1);g.translate(0,1.62,0);g.deleteAttribute('uv');const h=tube(.008,.008,.95,.0,1.7,0,5);return merge([paint(g,1),paint(h,.2)]);}
/** Hair: a shell just outside the skull, tucked inside wherever skin should show. */
export function hairGeo(style,cy=0,o=1.0){
  const g=new THREE.SphereGeometry(1,22,16),p=g.attributes.position;g.deleteAttribute('uv');
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const az=Math.atan2(x,z),front=Math.cos(az);
    let line=front>.55?.50:front>-.05?.02+(front+.05)*.55:style==='long'?-1.5:-.52;if(style==='beanie')line=.16;if(style==='fade'&&front<.55)line=.18;
    const wav=style==='beanie'?.012*Math.sin(az*24):.03*Math.sin(az*7+y*5)+.014*Math.sin(az*17);let k=style==='beanie'?1.13:1.085+wav+(style==='curly'?.13+.05*Math.sin(az*11)*Math.sin(y*12):0);
    if(y<line)k=.80;let yy=y;if(style==='long'&&front<.15&&y<-.1){yy=y*2.1;k=1.05+wav;const n=Math.hypot(x,z)||1;x=x/n*Math.max(.62,n);z=z/n*Math.max(.62,n);}
    if(yy>0){const q=1+.55*yy*(1-yy);x*=q;z*=q;}
    p.setXYZ(i,x*.100*k*o,yy*.150*k*o+.012,z*.121*k*o-.006);}
  g.translate(0,cy,0);g.computeVertexNormals();return paint(g,1);
}
