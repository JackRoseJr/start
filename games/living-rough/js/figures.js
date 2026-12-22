/** People with knees, elbows, hands, faces and hair, built from lofted shapes. Everyone faces +z and shares one set of joints. */
import * as THREE from 'three';
import {loft,ball,box,rbox,paint,merge} from './shapes.js';
import {hairGeo} from './props.js';
const G={};const geo=(k,f)=>G[k]||(G[k]=f());
const BOX=new THREE.BoxGeometry(1,1,1),HAIRS=[0x1c1612,0x3a2a1c,0x6a4a2a,0x9a7a4a,0x8a8a8a,0xd8d8d0,0x7a2a1a];
const torsoG=()=>merge([paint(loft([[-.07,.172,.122,0,0,2.6],[-.055,.182,.132,0,0,2.6],[.03,.172,.126,0,0,2.5],[.16,.158,.116,0,0,2.5],[.32,.186,.126,0,.006,2.5],[.43,.202,.124,0,.002,2.4],[.49,.190,.112,0,0,2.2],[.535,.150,.098,0,-.002,2],[.58,.092,.080,0,-.004,2],[.61,.074,.068,0,-.006,2]],18),1,(x,y,z)=>y<-.05?.72:null),
  paint(loft([[.555,.100,.088,0,.004],[.60,.090,.082,0,-.006],[.635,.084,.076,0,-.012],[.625,.066,.060,0,-.010]],16),.86),paint(box(.010,.52,.008,0,.25,.130),.6),paint(box(.10,.008,.01,-.09,.10,.119),.62),paint(box(.10,.008,.01,.09,.10,.119),.62)]);
const headG=()=>merge([paint(loft([[-.24,.052,.054,0,-.012],[-.13,.050,.056,0,-.006],[-.128,.030,.034,0,.045],[-.105,.058,.066,0,.030],[-.07,.076,.090,0,.016],[-.02,.090,.108,0,.004],[.04,.099,.119,0,-.004],[.09,.094,.115,0,-.008],[.135,.068,.086,0,-.010],[.158,.026,.034,0,-.010]],20),1,(x,y,z)=>z>.07&&y>-.05&&y<0&&Math.abs(x)>.025?.97:null),
  paint(loft([[-.040,.020,.010,0,.110],[-.026,.019,.026,0,.112],[-.01,.013,.021,0,.113],[.035,.010,.008,0,.116]],10),.98),...[-1,1].map(s=>paint(ball(.013,.028,.021,s*.099,.0,-.01,8,6),.9))]);
const eyesG=()=>merge([-1,1].flatMap(s=>[paint(ball(.0165,.0105,.008,s*.038,.020,.1085,10,7),.92),paint(ball(.0075,.0085,.004,s*.038,.020,.1155,8,6),.04)]));
/** o: {skin,top,legs,hat,hair:'short'|'long'|'bun'|'bald',hairCol,build,height,coat,extra:'cap'|'glasses'|'scarf'|'apron'|'vest'|'lanyard',extraCol,beard} */
export function makeFigure(o){
  const g=new THREE.Group(),M=(c,r=.88)=>{const m=new THREE.MeshStandardMaterial({color:c,roughness:r,vertexColors:true});m.defines.NO_WEATHER='';return m;},P=c=>{const m=new THREE.MeshStandardMaterial({color:c,roughness:.85});m.defines.NO_WEATHER='';return m;};
  const top=M(o.top),legs=M(o.legs),skin=M(o.skin,.62),shoe=M(0x2f2a26,.7),dark=P(0x1c1714);
  const put=(gm,m,x,y,z,p)=>{const k=new THREE.Mesh(gm,m);k.position.set(x,y,z);k.castShadow=true;k.receiveShadow=true;p.add(k);return k;};
  const bx=(w,h,d,m,x,y,z,p)=>{const k=put(BOX,m,x,y,z,p);k.scale.set(w,h,d);return k;};
  const grp=(x,y,z,p)=>{const k=new THREE.Group();k.position.set(x,y,z);p.add(k);return k;};
  // the trunk carries arms and head, so leaning over takes everything with it
  const torso=grp(0,.86,0,g);put(geo('torso',torsoG),top,0,0,0,torso);
  const coat=put(geo('coat',()=>paint(loft([[-.36,.222,.172,0,-.008,2.6],[-.345,.228,.178,0,-.008,2.6],[-.12,.200,.150,0,-.004,2.6],[.06,.180,.134,0,0,2.5],[.30,.198,.137,0,.006,2.5],[.43,.212,.134,0,.002,2.4],[.495,.198,.120,0,0,2.2],[.54,.156,.106,0,-.002,2],[.58,.100,.088,0,-.004,2]],18),1,(x,y,z)=>y<-.34?.6:Math.abs(x)<.016&&z>0?.5:null)),top,0,0,0,torso);coat.visible=!!o.coat;
  const head=grp(0,.775,.004,torso);put(geo('head',headG),skin,0,0,0,head);const ey=put(geo('eyes',eyesG),M(0xffffff,.25),0,0,0,head);ey.castShadow=false;
  const hc=M(o.hairCol!==undefined?o.hairCol:HAIRS[Math.abs((o.top^o.skin)|0)%4],.75),style=o.hair||'short',browM=P(new THREE.Color(hc.color).multiplyScalar(.7));
  const browL=bx(.040,.009,.012,browM,-.038,.049,.112,head),browR=bx(.040,.009,.012,browM,.038,.049,.112,head),mouth=bx(.050,.010,.012,P(new THREE.Color(o.skin).multiply(new THREE.Color(0xb06a62))),0,-.066,.103,head);
  let hair=null;if(style!=='bald'){const v=style==='bun'?'short':style;hair=put(geo('hair'+v,()=>hairGeo(v)),hc,0,0,0,head);if(style==='bun')put(geo('bun',()=>paint(ball(.05,.05,.05),1)),hc,0,.12,-.125,head);}
  if(o.beard)put(geo('beard',()=>paint(loft([[-.165,.030,.030,0,.060],[-.14,.058,.056,0,.048],[-.10,.080,.084,0,.026],[-.055,.0905,.103,0,.014],[-.040,.088,.100,0,.010]],18),1)),hc,0,0,0,head);
  const hat=new THREE.Group();head.add(hat);const hm=M(o.hat||0x2b2f3a,.95);put(geo('beanie',()=>merge([hairGeo('beanie'),paint(loft([[.028,.112,.134,0,-.006],[.026,.121,.143,0,-.006],[.072,.120,.142,0,-.008],[.074,.108,.130,0,-.008]],22),.82),paint(ball(.026,.026,.026,0,.186,-.006,8,6),.9)])),hm,0,0,0,hat);hat.visible=!!o.hat;
  const xm=c=>M(o.extraCol||c);
  if(o.extra==='cap')put(geo('cap',()=>merge([hairGeo('beanie',0,.985),paint(loft([[.045,.082,.088,0,.115,2.4],[.055,.084,.090,0,.117,2.4],[.060,.080,.086,0,.115,2.4]],16),.8)])),xm(0x2f3a2a),0,0,0,head);
  if(o.extra==='glasses')for(const s of [-1,1]){const r=put(geo('rim',()=>{const t=new THREE.TorusGeometry(.024,.0032,6,16);t.deleteAttribute('uv');return paint(t,1);}),M(0x18181a,.4),s*.038,.018,.121,head);r.castShadow=false;bx(.004,.004,.12,dark,s*.084,.024,.064,head);if(s>0)bx(.022,.004,.004,dark,0,.022,.123,head);}
  if(o.extra==='scarf')put(geo('scarf',()=>merge([paint(loft([[.545,.085,.080],[.55,.128,.112,0,.004],[.60,.124,.110,0,.004],[.65,.112,.102,0,.002],[.655,.080,.075]],16),1),paint(rbox(.085,.30,.03,.055,.42,.146,.02),.9)])),xm(0xb03030),0,0,0,torso);
  if(o.extra==='apron')put(geo('apron',()=>paint(loft([[-.30,.190,.156,0,0,2.6],[-.1,.192,.150,0,0,2.6],[.14,.166,.128,0,0,2.5],[.38,.150,.138,0,.006,2.5]],14,'y',-1.05,1.05),1)),xm(0xe8e4d8),0,0,0,torso);
  if(o.extra==='vest')put(geo('vest',()=>merge([paint(loft([[.02,.184,.136,0,0,2.5],[.16,.170,.126,0,0,2.5],[.32,.199,.136,0,.006,2.5],[.45,.222,.133,0,.002,2.5],[.53,.176,.114,0,0,2.4]],18),1,(x,y,z)=>(y>.12&&y<.2)?.92:null),paint(loft([[.20,.182,.134,0,.002,2.5],[.245,.188,.137,0,.004,2.5]],18),2)])),xm(0xd8d020),0,0,0,torso);
  if(o.extra==='lanyard'){bx(.012,.26,.006,P(o.extraCol||0x2a6ab0),0,.40,.133,torso);bx(.05,.07,.006,P(0xf0f0ea),0,.25,.136,torso);}
  const armU=()=>paint(loft([[.022,.024,.028,.006],[.006,.046,.050,.003],[-.03,.056,.060],[-.09,.057,.060],[-.18,.052,.055],[-.29,.046,.048],[-.31,.038,.040]],12),1),armF=()=>paint(loft([[.03,.032,.034],[.0,.046,.048],[-.10,.046,.047],[-.235,.038,.039],[-.25,.040,.041],[-.255,.028,.028]],12),1,(x,y)=>y<-.236?.75:null);
  const hand=()=>merge([paint(loft([[-.24,.022,.026],[-.275,.021,.036],[-.32,.020,.042],[-.365,.017,.036],[-.395,.012,.024],[-.405,.005,.010]],10),1),paint(loft([[-.27,.010,.010,0,.030],[-.31,.011,.011,0,.052],[-.345,.007,.007,0,.056]],6),1)]);
  const arm=sx=>{const a=grp(sx*.196,.492,0,torso);put(geo('armU',armU),top,0,0,0,a);const e=grp(0,-.29,0,a);put(geo('armF',armF),top,0,0,0,e);put(geo('hand',hand),skin,0,0,0,e);return [a,e];};
  const thigh=()=>paint(loft([[.05,.060,.070],[.02,.086,.096],[-.10,.090,.098],[-.28,.072,.078],[-.42,.062,.066],[-.45,.048,.050]],14),1),shin=()=>paint(loft([[.03,.046,.050],[.0,.062,.066],[-.12,.061,.068,0,-.008],[-.32,.055,.060,0,-.004],[-.37,.060,.066,0,.0],[-.375,.044,.048]],14),1,(x,y)=>y<-.366?.7:null);
  const boot=()=>merge([paint(loft([[-.100,.034,.034,0,-.385,3],[-.085,.046,.048,0,-.380,3],[.0,.050,.050,0,-.378,3],[.07,.052,.038,0,-.392,3],[.14,.048,.030,0,-.400,3],[.172,.030,.020,0,-.406,3]],14,'z'),1),paint(rbox(.106,.026,.285,0,-.418,.035,.012,3),.35)]);
  const leg=sx=>{const l=grp(sx*.092,.86,0,g);put(geo('thigh',thigh),legs,0,0,0,l);const k=grp(0,-.43,0,l);put(geo('shin',shin),legs,0,0,0,k);put(geo('boot',boot),shoe,0,0,0,k);return [l,k];};
  const [aL,eL]=arm(-1),[aR,eR]=arm(1),[lL,kL]=leg(-1),[lR,kR]=leg(1);
  const pack=put(geo('pack',()=>merge([paint(rbox(.33,.46,.19,0,.27,-.225,.07),1),paint(rbox(.25,.19,.08,0,.16,-.335,.03),.82),paint(rbox(.34,.10,.21,0,.475,-.225,.045),.88),...[-1,1].map(s=>paint(loft([[.02,.020,.012,s*.125,.118],[.20,.020,.012,s*.13,.132],[.40,.020,.012,s*.125,.140],[.52,.020,.014,s*.115,.085],[.555,.020,.02,s*.11,.0]],6),.55))])),M(0x3d4a3a),0,0,0,torso);pack.visible=false;
  const roll=put(geo('roll',()=>{const c=loft([[-.24,.060,.060],[-.235,.085,.085],[.235,.085,.085],[.24,.060,.060]],14);c.rotateZ(Math.PI/2);const s=[-.12,.12].map(x=>{const q=loft([[-.014,.090,.090],[.014,.090,.090]],14);q.rotateZ(Math.PI/2);q.translate(x,0,0);return paint(q,.35);});return merge([paint(c,1),...s]);}),M(0x4a5a7a),0,.60,-.235,torso);roll.visible=false;
  const dm=P(0x3a3026),d1=bx(.12,.09,.006,dm,.07,.14,.119,torso),d2=bx(.09,.06,.006,dm,-.08,.34,.131,torso);d1.visible=d2.visible=false;
  if(o.build||o.height)g.scale.set(o.build||1,o.height||1,o.build||1);
  return {g,torso,coat,head,aL,aR,eL,eR,lL,lR,kL,kR,hat,hair,pack,roll,top,legsM:legs,browL,browR,mouth,dirt:[d1,d2],eyes:ey,blink:Math.random()*4};
}
/** Facial expression: 'tired', 'cold', 'content', 'worried' or anything else for neutral. */
export function setFace(F,e){
  const L=F.browL,R=F.browR,m=F.mouth;if(!L)return;L.rotation.z=R.rotation.z=0;L.position.y=R.position.y=.049;m.scale.set(.050,.010,.012);F.eyes.scale.y=1;F.eyes.position.y=0;
  if(e==='tired'){L.rotation.z=.22;R.rotation.z=-.22;L.position.y=R.position.y=.043;m.scale.x=.036;F.eyes.scale.y=.6;F.eyes.position.y=.008;}
  else if(e==='cold'){L.position.y=R.position.y=.043;m.scale.set(.030,.014,.012);F.eyes.scale.y=.75;F.eyes.position.y=.005;}
  else if(e==='content'){L.position.y=R.position.y=.054;m.scale.set(.062,.013,.012);}
  else if(e==='worried'){L.rotation.z=-.28;R.rotation.z=.28;m.scale.x=.040;}
}
