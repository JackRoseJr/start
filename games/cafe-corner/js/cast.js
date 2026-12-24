// Who works here and who drops by. Bodies come from Wanderkith's cast; hair, clothes and hats are varied so few people look alike.
import * as THREE from 'three';
import {Human,LOOKS,loadBody,settled} from './human.js';
import {Acts} from './acts.js';
import {make,parts} from './geo.js';
import {mat,tex} from './mats.js';
export const PLAYERS=[{look:'tamsin',name:'Maple'},{look:'rowan',name:'Rowan'},{look:'wren',name:'Wren'},{look:'keep',name:'Otis'}];
const STAFF={waiter:['teo','juno','corwin'],barista:['rowan','sage','wren'],busser:['sailor','kidA'],host:['ilse'],chef:['healer','mason'],runner:['kidB','sage'],musician:['hush']};
const GUESTS={student:['kidA','wren','tamsin','sage','kidB'],office:['vesper','corwin','juno','quill'],tourist:['hiker','woman','kiln','sailor'],regular:['keep','fenn','rowan','sailor','tamsin'],retiree:['osier','fenn','mason','ysolde','quill'],artist:['mystic','nerys','mireille','ysolde'],jogger:['kidB','kidA','rowan'],family:['woman','keep','kiln','hiker'],remote:['sage','rowan','wren','teo'],foodie:['mireille','corwin','kiln','teo'],critic:['hush'],influencer:['nerys']};
const FRIEND={family:['kidA','kidB'],student:['wren','kidA','sage','kidB'],office:['quill','teo','vesper','corwin'],retiree:['fenn','osier','mason'],tourist:['woman','hiker','kiln'],critic:['vesper'],influencer:['juno'],any:['tamsin','rowan','sage','keep','woman','corwin','mireille','sailor']};
const HAIR=[null,'#2a2224','#5a3a26','#8a5a34','#b98a52','#3a2a22','#7a3f28','#1c1a1c'],DYE=[null,'#7a3048','#2f5a58','#4a4f7a','#b98a34','#5a6a44','#a8503a','#3a4a5a'],TINT=[null,'#d8c4b0','#b9c8d6','#c6d2b8','#e0c0b4','#cfcfe0'];
const pick=(a,n)=>a[n%a.length];
export const lookFor=(type,n)=>pick(GUESTS[type]||GUESTS.regular,n),friendFor=(type,n,not)=>{const a=FRIEND[type]||FRIEND.any;const k=pick(a,n);return k===not?pick(a,n+1):k;};
export function looksToday(types){const s=new Set();for(const t of types){(GUESTS[t]||[]).forEach(k=>s.add(k));(FRIEND[t]||FRIEND.any).slice(0,3).forEach(k=>s.add(k));}return[...s];}
export const staffLook=(role,i)=>pick(STAFF[role],i);
// fetch a person and every photograph they wear, so nobody walks in half dressed
export const preload=async k=>{const h=person(k,0);await h.ready;await settled();h.dispose();};
function dress(look,n){const b=LOOKS[look]||LOOKS.woman,L={...b};if(n){const old=/old/.test(b.skin);if(!old){const h=pick(HAIR,n>>1);if(h){L.hairc=h;L.browc=h;}}if(b.dye){const d=pick(DYE,n>>2);if(d)L.dye=d;}else{const t=pick(TINT,n>>2);if(t)L.tint=t;}}return L;}
// an apron cut from the wearer's own shape: a bib and skirt that hang just clear of the clothes
function apron(h,{color='#23463f',bib=true,len=.40}){const at=h.mv.at,T=h.mv.torso,g=new THREE.BufferGeometry(),P=[],I=[],SI=[],SW=[],U=[],B=Object.keys(h.b),ix=n=>B.indexOf(n);const hip=ix('hip'),sp=ix('spine'),ch=ix('chest'),lL=ix('legL'),lR=ix('legR');const waist=at.spine[1]+.055,lo=waist-len-.06,hi=bib?at.chest[1]+.17:waist+.035,nu=22,nv=18;
  const pos=h.full.attributes.position,front=(x,y)=>{let z=-1;for(let i=0;i<pos.count;i+=1){const dx=abs(pos.getX(i)-x),dy=abs(pos.getY(i)-y);if(dx<.035&&dy<.03)z=max(z,pos.getZ(i));}return z;};
  for(let j=0;j<nv;j++){const v=j/(nv-1),y=hi+(lo-hi)*v,sk=ss(waist+.02,waist-.04,y),w0=y>waist?.105+.045*ss(hi,waist,y):.138+.034*ss(waist,lo,y);for(let i=0;i<nu;i++){const u=i/(nu-1)*2-1,x=u*w0;let z=front(x,y);if(z<-.5)z=front(x*.8,y);if(z<-.5)z=.10;P.push(x,y,z);U.push(x,y);let a=[hip,sp,ch,0],b=[1,0,0,0];if(y>waist){const k=ss(waist,at.chest[1]+.05,y);b=[0,1-k,k,0];}else{const k=ss(waist-.06,lo,y)*.55,r=(u+1)/2;a=[hip,lL,lR,0];b=[1-k,k*r,k*(1-r),0];}SI.push(...a);SW.push(...b);}}
  // smooth the hang and keep it off the body
  const zz=new Float32Array(nu*nv);for(let r=0;r<5;r++){for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){let s=0,n=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const q=j+b,p=i+a;if(q<0||p<0||q>=nv||p>=nu)continue;s+=P[(q*nu+p)*3+2];n++;}zz[j*nu+i]=s/n;}for(let k=0;k<nu*nv;k++)P[k*3+2]=max(zz[k],r<3?P[k*3+2]-.004:zz[k]);}
  let run=-1;for(let i=0;i<nu;i++){run=-1;for(let j=0;j<nv;j++){const k=(j*nu+i)*3;if(P[k+1]<waist){run=max(run-.004,P[k+2]);P[k+2]=run;}P[k+2]+=.013+.004*sin(i*1.9+j*.2)*ss(waist,lo,P[k+1]);}}
  for(let j=0;j<nv-1;j++)for(let i=0;i<nu-1;i++){const a=j*nu+i;I.push(a,a+nu,a+1,a+1,a+nu,a+nu+1);}
  g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(SI,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(SW,4));g.setIndex(I);g.computeVertexNormals();
  const m=mat('canvas','in',false,false,'apron'+color);m.color.set(color);if(!m.normalMap){m.normalMap=tex('fabric_n',false,7);m.normalScale.set(.35,.35);m.needsUpdate=true;}const a=new THREE.SkinnedMesh(g,m);a.bind(h.mesh.skeleton,h.mesh.bindMatrix);a.castShadow=true;a.receiveShadow=true;a.frustumCulled=false;h.body.add(a);
  // neck strap and ties
  const sg=new THREE.BufferGeometry(),sp2=[],si=[],sj=[],sw=[];const strip=(pts,w,bone)=>{const o=sp2.length/3;pts.forEach((p,i)=>{for(const e of[-1,1]){sp2.push(p[0]+(p[3]||0)*e*w,p[1]+(p[4]||0)*e*w,p[2]);sj.push(bone,0,0,0);sw.push(1,0,0,0);}if(i){const b=o+i*2;si.push(b-2,b-1,b,b,b-1,b+1,b-2,b,b-1,b,b+1,b-1);}});};
  if(bib)for(const s of[1,-1]){const z0=P[2];strip([[s*.095,hi-.01,front(s*.095,hi-.02)+.016,1,0],[s*.088,hi+.06,front(s*.088,hi+.05)+.012,1,0],[s*.080,hi+.12,front(s*.08,hi+.11)+.010,1,0]],.012,ch);}
  const ring=[];for(let i=0;i<=16;i++){const a=PI*(.0+i/16),q=T.reduce((p,c)=>abs(c[0]-waist)<abs(p[0]-waist)?c:p,T[0]),rx=q[1]*1.03+.008,cz=(q[2]+q[3])/2,rz=(q[3]-q[2])/2+.010;ring.push([rx*cos(a),waist+.004,cz-rz*sin(a),0,1]);}strip(ring,.012,hip);
  if(sp2.length){sg.setAttribute('position',new THREE.Float32BufferAttribute(sp2,3));sg.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(sj,4));sg.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));sg.setIndex(si);sg.computeVertexNormals();const q=new THREE.SkinnedMesh(sg,m);q.bind(h.mesh.skeleton,h.mesh.bindMatrix);q.frustumCulled=false;h.body.add(q);h.apron=[a,q];}
}
const{max,min,abs,sin,cos,PI}=Math,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
const APRON={player:{color:'#1f4f47'},barista:{color:'#1f4f47'},chef:{color:'#efece4'},busser:{color:'#3a3f44',bib:false},waiter:{color:'#17191b',bib:false,len:.46},runner:{color:'#8a3a28',bib:false}};
// the printed menu guests read at the table
let menuM=null,menuG=null;const menuCard=()=>{if(!menuM){const k=document.createElement('canvas');k.width=1024;k.height=720;const x=k.getContext('2d');x.fillStyle='#17332d';x.fillRect(0,0,512,720);x.fillStyle='#f5ecd8';x.fillRect(512,0,512,720);x.strokeStyle='#d9a94c';x.lineWidth=6;x.strokeRect(34,34,444,652);x.fillStyle='#f0cf86';x.textAlign='center';x.font='92px Caprasimo,serif';x.fillText('Cafe',256,330);x.fillText('Corner',256,424);x.fillStyle='#23332e';x.font='600 44px Cabin,sans-serif';x.fillText('Menu',768,90);for(let i=0;i<9;i++){x.fillStyle='#4a5a54';x.fillRect(566,140+i*58,190+(i*53%90),13);x.fillRect(924,140+i*58,50,13);x.fillStyle='#b9b4a4';x.fillRect(566,162+i*58,150+(i*71%80),8);}const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;menuM=mat('paper','in',false,false,'menu');menuM.map=t;menuM.color.set('#ffffff');menuM.needsUpdate=true;}
  if(!menuG){const g=menuG=new THREE.BoxGeometry(.21,.285,.003),u=g.attributes.uv;for(let i=0;i<u.count;i++){const f=i>>2;u.setXY(i,f===4?u.getX(i)*.5:f===5?.5+u.getX(i)*.5:.02,f===4||f===5?u.getY(i):.02);}}return new THREE.Mesh(menuG,menuM);};
const pencil=new THREE.CylinderGeometry(.004,.004,.14,8),note=new THREE.BoxGeometry(.085,.006,.13),phone=new THREE.BoxGeometry(.072,.145,.008),cloth=new THREE.BoxGeometry(.15,.012,.11);
export function person(look,n,role){const L=dress(look,role?0:n);if(role==='host')L.dye='#4f7d74';const h=new Human(L);h.acts=new Acts(h,n%23);h.role=role;h.props={};const bye=h.dispose;h.dispose=function(){for(const a of h.apron||[])a.geometry.dispose();bye.call(h);};
  h.ready.then(()=>{if(h.dead||!h.mesh)return;const a=APRON[role];if(a)try{apron(h,a);}catch(e){console.warn('apron',e.message);}
    if(role==='chef'){const t=make('hatchef');h.b.head.add(t);const at=h.mv.at;t.position.set(0,at.eyeL[1]-at.head[1]+.036,at.eyeL[2]-at.head[2]-.088);t.rotation.x=-.12;t.scale.setScalar(.86);h.hm.m.userData.u.uCap.value.set(at.eyeL[1]+.064+.12*at.eyeL[2],.12);}
    const P=h.props,mk=(g,m,c)=>{const o=new THREE.Mesh(g,mat(m,'in',false,false,'p'+c));o.material.color.set(c);o.castShadow=true;o.visible=false;h.body.add(o);return o;};
    P.note=mk(note,'paper','#f4eedd');P.pen=mk(pencil,'paint','#d9a032');P.phone=mk(phone,'glassk','#0b0c0e');P.cloth=mk(cloth,'fabric','#d8e8e4');if(!role){P.menu=menuCard();P.menu.castShadow=true;P.menu.receiveShadow=true;P.menu.visible=false;h.body.add(P.menu);}if(role==='player'||role==='waiter'||role==='runner'){P.tray=make(role==='player'?'tray':'tray2');P.tray.visible=false;h.body.add(P.tray);}
    if(role==='musician'){P.guitar=make('guitar');h.body.add(P.guitar);}});
  return h;}
const v=new THREE.Vector3();
// keep pads, phones, cloths and trays in the right hands
export function carry(h){const P=h.props,A=h.acts,w=A.w,b=h.b;if(!P.note||!h.mv)return;const Pm=h.mv.P,hl=Pm[8],hr=Pm[12];const show=(o,k)=>{o.visible=k>.5;return o.visible;};
  if(show(P.note,w.order)){P.note.position.copy(hl).add(v.set(-.035,.035,.075));P.note.rotation.set(-.5,-.25,0);}if(show(P.pen,w.order)){P.pen.position.copy(hr).add(v.set(.045,.035,.055));P.pen.rotation.set(.5,0,.6);}
  if(show(P.phone,w.phone)){P.phone.position.copy(hl).lerp(hr,.5).add(v.set(0,.075,.035));P.phone.rotation.set(-.62,0,0);}if(show(P.cloth,w.clean)){P.cloth.position.copy(hr).add(v.set(.03,-.018,.07));}
  if(P.menu&&show(P.menu,w.menu)){P.menu.position.copy(hl).lerp(hr,.5).add(v.set(0,.075,.050));P.menu.rotation.set(-.42,0,0);}
  if(P.tray&&show(P.tray,w.tray)){P.tray.position.copy(A.trayP);}
  if(P.guitar){const s=w.guitar>.5&&A.gt;P.guitar.visible=!!s;if(s){P.guitar.position.copy(A.gt);P.guitar.rotation.set(-.10,0,-60*PI/180,'YXZ');}}}
