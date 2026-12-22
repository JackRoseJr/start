// People and animals: built from parts, joined with a small skeleton, animated in code.
import {T,Geo,sph,cyl,cone,cap,tor,lathe,rbox,tube,leaf,rng,clamp,lerp,damp,dampAngle,mat,ico,box} from './util.js';
import {M} from './gfx.js';
import {itemGeo} from './models.js';
import {B,PAR,frame,personGeo} from './body.js';
export {personGeo};
import {install2} from './beasts.js';
const PI=Math.PI,dark=(c,k=.8)=>new T.Color(c).multiplyScalar(k).getHex(),lite=(c,l=.07)=>new T.Color(c).offsetHSL(0,0,l).getHex();
const _o=new T.Object3D();
export class Person{
  constructor(k,scene){this.k=k;const s=k.tall||1,fr=frame(k),REST=fr.rest;this.bones=[];const root=new T.Bone();this.bones[0]=root;this.b={root};for(const n of['hips','chest','head','eyes','aL','fL','aR','fR','tL','sL','tR','sR','hL','hR','lids']){const b=new T.Bone(),p=PAR[n],a=REST[n],q=REST[p]||[0,0,0],hs=n==='eyes'||n==='lids'?fr.HS:1;b.position.set(a[0]-q[0],(a[1]-q[1])*hs,(a[2]-q[2])*hs);this.b[p].add(b);this.b[n]=b;this.bones[B[n]]=b;b.rest=b.position.clone()}
    this.mesh=new T.SkinnedMesh(personGeo(k),M.skin);this.mesh.add(root);this.mesh.bind(new T.Skeleton(this.bones));this.mesh.castShadow=this.mesh.receiveShadow=true;this.mesh.boundingSphere=new T.Sphere(new T.Vector3(0,.95,0),1.7);
    this.g=new T.Group();this.g.add(this.mesh);this.g.scale.setScalar(s);scene&&scene.add(this.g);this.pos=this.g.position;this.yaw=0;this.sp=0;this.ph=Math.random()*6;this.blink=2;this.act=null;this.at=0;this.t=Math.random()*9;this.mood=0;
    this.hold=new T.Mesh(new T.BufferGeometry(),M.item);this.hold.castShadow=true;this.hold.visible=false;this.b.hR.add(this.hold);this.carry=new T.Mesh(new T.BufferGeometry(),M.item);this.carry.castShadow=true;this.carry.visible=false;this.g.add(this.carry)}
  setTool(id,tier){const k=id?id+tier:'';if(k===this.tk)return;this.tk=k;this.hold.visible=!!id;if(id){this.hold.geometry=itemGeo(id,tier);const c=id==='can';this.hold.position.set(0,c?-.3:-.04,c?.06:0);this.hold.rotation.set(c?0:1.25,c?-PI/2:0,c?0:0);this.hold.scale.setScalar(c?.9:.86);this.off=c?[0,0]:[0,-.24];if(!c)this.hold.translateY(-.24)}}
  setCarry(id){if(id===this.ck)return;this.ck=id;this.carry.visible=!!id;if(id){this.carry.geometry=itemGeo(id);this.carry.position.set(0,this.k.hat?1.72:1.66,.02);this.carry.scale.setScalar(id.startsWith('seed')?.75:1)}}
  play(act,dur){this.act=act;this.at=0;this.dur=dur||.5}
  update(dt){this.t+=dt;const b=this.b,sp=this.sp,run=clamp(sp/5),mv=clamp(sp/1.2);this.ph+=dt*(5.2+sp*1.55)*(sp>.1?1:0);const s=Math.sin(this.ph),c=Math.cos(this.ph),br=Math.sin(this.t*1.9);
    const R=(n,x=0,y=0,z=0,k=16)=>{const e=b[n].rotation;e.x=damp(e.x,x,k,dt);e.y=damp(e.y,y,k,dt);e.z=damp(e.z,z,k,dt)};
    const A=lerp(.45,.95,run)*mv,arm=lerp(.35,1,run)*mv;let hy=0,k=16;
    let p={tL:[s*A,0,0],tR:[-s*A,0,0],sL:[Math.max(0,-c)*A*1.35+.03,0,0],sR:[Math.max(0,c)*A*1.35+.03,0,0],aL:[-s*arm*.85,0,.1+br*.015],aR:[s*arm*.85,0,-.1-br*.015],fL:[-.18-run*mv*.95,0,0],fR:[-.18-run*mv*.95,0,0],hips:[0,s*.08*mv,0],chest:[.03+run*mv*.14+br*.012,-s*.13*mv,0],head:[-.02-run*mv*.09+br*.01,s*.05*mv,Math.sin(this.t*.7)*.025*(1-mv)]};
    p.sL[0]*=1;hy=Math.abs(c)*.045*mv*lerp(.7,1.3,run)+br*.004;
    if(this.tk&&!this.act){p.aR=[s*arm*.35-.25,0,-.12];p.fR=[-.75,0,0]}
    if(this.ck){p.aL=[-2.75,0,.32];p.aR=[-2.75,0,-.32];p.fL=[-.42,0,0];p.fR=[-.42,0,0]}
    if(this.sit){p.aL=[-.55,0,.05];p.aR=[-.55,0,-.05];p.fL=p.fR=[-.75,0,0];p.tL=[-1.5,0,.08];p.tR=[-1.5,0,-.08];p.sL=[1.45,0,0];p.sR=[1.45,0,0];hy=-.22}
    if(this.ride){const q=Math.sin(this.ph*.9)*.06*clamp(sp/4);p.tL=[-.95+q,0,.42];p.tR=[-.95-q,0,-.42];p.sL=[1.05,0,-.1];p.sR=[1.05,0,.1];p.aL=[-.78+q,0,-.02];p.aR=[-.78-q,0,.02];p.fL=p.fR=[-.62,0,0];p.chest=[.06+run*.14,0,0];p.hips=[0,0,0];hy=Math.abs(Math.sin(this.ph*.9))*.05*clamp(sp/4)}
    if(this.act){this.at+=dt;const u=clamp(this.at/this.dur),a=this.act;k=30;
      if(a==='swing'||a==='chop'){const q=u<.42?u/.42:1-(u-.42)/.58*.3,up=u<.42;const v=up?lerp(-.6,-2.75,Math.sin(q*PI/2)):lerp(-2.75,-.25,Math.min(1,(u-.42)/.2));p.aR=[v,0,-.05];p.aL=[v*.92,0,.35];p.fR=[up?-.75:-.18,0,0];p.fL=[up?-.95:-.4,0,0];p.chest=[up?-.16:.42,0,0];hy-=up?0:.05}
      if(a==='sweep'){const v=u<.3?lerp(0,1.1,u/.3):lerp(1.1,-1.35,Math.min(1,(u-.3)/.35));p.chest=[.18,v*.75,0];p.aR=[-1.05,v*.55,-.45];p.aL=[-1.05,v*.55,.2];p.fR=[-.35,0,0];p.fL=[-.7,0,0]}
      if(a==='pour'){const v=Math.sin(Math.min(1,u*2.2)*PI/2);p.aR=[-.95*v,0,-.15];p.fR=[-.4,0,0];p.hR=[.75*v,0,0];p.aL=[-.9*v,-.2,.0];p.fL=[-.6,0,0];p.chest=[.22*v,0,0]}
      if(a==='plant'||a==='pick'){const v=Math.sin(u*PI);p.chest=[.85*v,0,0];p.hips=[.25*v,0,0];p.aL=[-1.25*v,0,.1];p.aR=[-1.25*v,0,-.1];p.tL=[-.75*v,0,0];p.sL=[1.15*v,0,0];p.tR=[-.4*v,0,0];p.sR=[.95*v,0,0];p.head=[-.3*v,0,0];hy-=.13*v}
      if(a==='cast'){const v=u<.45?lerp(-.7,-2.7,u/.45):lerp(-2.7,-1.05,Math.min(1,(u-.45)/.25));p.aR=[v,0,-.05];p.fR=[-.35,0,0];p.aL=[v*.7,0,.3];p.fL=[-.8,0,0];p.chest=[u<.45?-.15:.18,0,0]}
      if(a==='eat'){p.aR=[-1.6,0,.42];p.fR=[-1.65,0,0];p.head=[.08+Math.sin(u*22)*.05,0,0]}
      if(a==='wave'){p.aR=[-.2,0,-2.6];p.fR=[0,0,Math.sin(this.t*11)*.45-.2]}
      if(a==='give'){const v=Math.sin(u*PI);p.aL=[-1.35*v,0,.05];p.aR=[-1.35*v,0,-.05];p.fL=p.fR=[-.3,0,0]}
      if(a==='cheer'){hy+=Math.abs(Math.sin(u*PI*3))*.16;p.aL=[-2.9,0,.35];p.aR=[-2.9,0,-.35];p.fL=p.fR=[-.2,0,0]}
      if(a==='pet'){const v=Math.min(1,u*5,(1-u)*5);p.chest=[.55*v,0,0];p.aR=[-1.3*v+Math.sin(this.t*9)*.12,0,-.05];p.fR=[-.2,0,0];p.tL=[-.5*v,0,0];p.sL=[.7*v,0,0]}
      if(a==='talk1'){p.aR=[-.75-Math.sin(this.t*5)*.16,0,-.2];p.fR=[-.95+Math.sin(this.t*6.1)*.22,0,0];p.head=[Math.sin(this.t*4.4)*.05,Math.sin(this.t*1.7)*.12,0]}
      if(a==='talk2'){const q=Math.sin(this.t*4.2);p.aL=[-.7+q*.14,0,.24];p.aR=[-.7-q*.14,0,-.24];p.fL=[-.85-q*.2,0,0];p.fR=[-.85+q*.2,0,0];p.head=[q*.04,0,Math.sin(this.t*2)*.07]}
      if(a==='think'){p.aR=[-1.05,0,.32];p.fR=[-1.85,0,0];p.aL=[-.5,0,-.3];p.fL=[-1.4,0,0];p.head=[-.1,.18+Math.sin(this.t*.9)*.1,.1]}
      if(a==='nod')p.head=[.12+Math.sin(u*PI*5)*.16,0,0];
      if(a==='laugh'){const q=Math.abs(Math.sin(u*PI*5))*Math.min(1,(1-u)*3);p.chest=[-.1-q*.07,0,0];p.head=[-.16-q*.1,0,0];p.aL=[-.5,0,-.2];p.fL=[-1.5,0,0];hy+=q*.02;this.grin=1}
      if(a==='hug'){const v=Math.min(1,u*5,(1-u)*5);p.aL=[-1.42*v,0,-.32*v];p.aR=[-1.42*v,0,.32*v];p.fL=[-.5*v,0,0];p.fR=[-.5*v,0,0];p.chest=[.12*v,0,Math.sin(this.t*2)*.03];p.head=[.05,.3*v,.08*v]}
      if(a==='kneel'){const v=Math.min(1,u*4,(1-u)*5);p.tL=[-1.5*v,0,0];p.sL=[1.5*v,0,0];p.tR=[.1*v,0,0];p.sR=[1.55*v,0,0];hy-=.26*v;p.aL=[-1.25*v,0,.1];p.aR=[-1.25*v,0,-.1];p.fL=p.fR=[-.5*v,0,0];p.head=[-.25*v,0,0]}
      if(a==='dance'){const q=this.t*6.3;hy+=Math.abs(Math.sin(q*.5))*.07;p.hips=[0,Math.sin(q*.5)*.28,Math.sin(q*.5)*.09];p.chest=[0,-Math.sin(q*.5)*.2,-Math.sin(q*.5)*.08];p.aL=[-.9+Math.sin(q)*.55,0,.75];p.aR=[-.9-Math.sin(q)*.55,0,-.75];p.fL=[-1.1,0,0];p.fR=[-1.1,0,0];p.tL=[-.25*Math.max(0,Math.sin(q*.5)),0,.05];p.sL=[.5*Math.max(0,Math.sin(q*.5)),0,0];p.tR=[-.25*Math.max(0,-Math.sin(q*.5)),0,-.05];p.sR=[.5*Math.max(0,-Math.sin(q*.5)),0,0];p.head=[0,Math.sin(q*.5)*.15,Math.sin(q)*.06]}
      if(a==='clap'){const q=Math.abs(Math.sin(this.t*9))*.3;p.aL=[-1.05,0,-.05-q*.5];p.aR=[-1.05,0,.05+q*.5];p.fL=[-.9,0,-.2];p.fR=[-.9,0,.2]}
      if(a==='throw'){const v=u<.35?lerp(0,-2.9,u/.35):lerp(-2.9,-.4,Math.min(1,(u-.35)/.2));p.aR=[v,0,-.2];p.fR=[u<.35?-1.2:-.1,0,0];p.aL=[-.9,0,.2];p.chest=[u<.35?-.14:.28,u<.35?-.35:.25,0]}
      if(a==='stretch'){const v=Math.sin(u*PI);p.aL=[-3*v,0,.25];p.aR=[-3*v,0,-.25];p.fL=p.fR=[-.35*v,0,0];p.chest=[-.16*v,0,0];p.head=[-.25*v,0,0];hy+=.025*v}
      if(a==='yawn'){const v=Math.min(1,u*3,(1-u)*3);p.aR=[-1.35*v,0,.5*v];p.fR=[-1.75*v,0,0];p.head=[-.22*v,0,.05];this.shut=v>.5}
      if(a==='shiver'){const q=Math.sin(this.t*38)*.03;p.aL=[-.75,0,-.35];p.aR=[-.75,0,.35];p.fL=p.fR=[-1.75,0,0];p.chest=[.15,q,0];p.head=[.12,q*2,0]}
      if(a==='scratch'){p.aR=[-2.2,0,.35];p.fR=[-1.75+Math.sin(this.t*17)*.12,0,0];p.head=[.06,.1,.16]}
      if(a==='tap'){p.tR=[-.12,0,0];p.sR=[.12+Math.max(0,Math.sin(this.t*9))*.22,0,0];p.aL=[-.35,0,.42];p.fL=[-1.55,0,-.6];p.aR=[-.35,0,-.42];p.fR=[-1.55,0,.6];p.head=[0,.3,0]}
      if(a==='ouch'){p.chest=[.5*(1-u),0,0];p.aL=[-2.4*(1-u),0,.3];p.aR=[-2.4*(1-u),0,-.3];p.fL=p.fR=[-1.4*(1-u),0,0];hy-=.12*(1-u)}
      if(a==='read'){p.aL=[-.85,0,.02];p.aR=[-.85,0,-.02];p.fL=p.fR=[-1.05,0,0];p.head=[.24,Math.sin(this.t*.9)*.1,0]}
      if(u>=1){if(this.loop){this.at=0}else{this.act=null}}}
    if(this.act!=='laugh')this.grin=0;if(this.act!=='yawn')this.shut=0;
    // small habits while standing about
    if(!this.act&&sp<.1&&!this.ck&&!this.fish&&!this.play1&&!this.sit&&!this.tk){this.idle=(this.idle??4+Math.random()*8)-dt;if(this.idle<0){this.idle=6+Math.random()*10;const L=['stretch','scratch','tap','think'];if(this.late)L.push('yawn','yawn');if(this.cold)L.push('shiver','shiver','shiver');const q=L[Math.random()*L.length|0];this.play(q,q==='stretch'?2:q==='yawn'?2.2:q==='shiver'?1.8:2.6)}}else if(sp>.1)this.idle=5
    if(this.fish){p.aR=[-1.02+Math.sin(this.t*2)*.02,0,-.05];p.fR=[-.5,0,0];p.aL=[-.85,0,.0];p.fL=[-1.05,0,0]}
    if(this.play1){p.aL=[-.75,.2,.35];p.fL=[-1.5,0,0];p.aR=[-.62+Math.sin(this.t*6.3)*.1,0,.0];p.fR=[-1.45,0,.25];p.head=[.1,Math.sin(this.t*1.6)*.12,Math.sin(this.t*3.15)*.06]}
    if(this.look!==undefined&&!this.act){p.head[1]=clamp(this.look,-.8,.8)}
    for(const n in p)R(n,...p[n],n.startsWith('t')||n.startsWith('s')?22:k);if(!p.hR)R('hR');
    b.hips.position.y=b.hips.rest.y+hy;
    this.blink-=dt;const bl=this.blink<.13?.08:1;if(this.blink<0)this.blink=1.6+Math.random()*3.4;const op=!(this.happy||this.grin||this.shut||bl<1);b.eyes.scale.setScalar(op?1:.001);b.lids.scale.setScalar(op?.001:1);
    this.g.rotation.y=dampAngle(this.g.rotation.y,this.yaw,13,dt)}
}
// ---- animals. Legs and head are separate meshes so they can move
const mesh=(g,m=M.skin)=>{const k=new T.Mesh(g.build(),m);k.castShadow=k.receiveShadow=true;return k};
const eye=(g,x,y,z,r=.03)=>{for(const s of[-1,1]){g.a(sph(r,10,8),'#1d1715',[s*x,y,z]);g.a(sph(r*.35,6,5),'#fff',[s*x+r*.2*s,y+r*.45,z+r*.75])}};
const AN={
 hen(v){const c=['#fff8ec','#b5653a','#4a3f45'][v%3],b=new Geo(),h=new Geo(),L=()=>{const g=new Geo();g.a(cyl(.013,.013,.13,6),'#f0a02a',[0,-.065,0]);for(let i=-1;i<2;i++)g.a(cap(.011,.06,6),'#f0a02a',[i*.025,-.13,.03],[PI/2,0,i*-.45]);return mesh(g)};
  b.a(sph(1,18,14),c,[0,.26,0],[-.15,0,0],[.155,.15,.2],{top:lite(c,.04)});b.a(sph(1,14,10),c,[0,.34,.12],[.5,0,0],[.1,.13,.1]);for(let i=0;i<7;i++)b.a(leaf(.2,.09,.35,.1),i%2?c:dark(c,.82),[0,.3,-.13],[-.75-(i%3)*.12,PI+(i-3)*.17,0]);for(const s of[-1,1]){b.a(sph(1,12,8),dark(c,.9),[s*.142,.27,-.01],[-.2,0,0],[.03,.09,.13]);for(let i=0;i<3;i++)b.a(sph(1,8,6),dark(c,.82),[s*.15,.24-i*.02,-.06-i*.03],[-.5,0,0],[.02,.03,.075])}
  h.a(sph(.085,14,10),c,[0,.04,0]);h.a(cone(.028,.07,8),'#f5a623',[0,.03,.1],[PI/2,0,0]);for(let i=0;i<3;i++)h.a(sph(.026,8,6),'#e0342e',[0,.128+(i===1?.014:0),.045-i*.045],null,[.55,1.2,1]);h.a(sph(.022,8,6),'#e0342e',[0,-.03,.085],null,[.6,1.3,.7]);eye(h,.062,.055,.052,.016);return{b,h,hp:[0,.44,.15],legs:[[.06,.14,0],[-.06,.14,0]],L,s:1.25,sp:.9}},
 cow(v){const c=['#fffaf0','#c98a5a'][v%2],sp=['#3a3034','#fffaf0'][v%2],b=new Geo(),h=new Geo(),L=()=>{const g=new Geo();g.a(cyl(.09,.075,.5,10),c,[0,-.25,0]);g.a(cyl(.085,.095,.12,10),'#4a3a34',[0,-.5,0]);return mesh(g)};b.a(cap(.38,.66,18),c,[0,.95,0],[PI/2,0,0],[1,1,.96]);for(const[x,y,z,a,s]of[[.27,1.12,.2,.5,.2],[-.3,1,-.15,-.4,.24],[.29,.98,-.36,.3,.2],[-.22,1.18,.35,-.6,.17],[0,1.28,-.12,0,.2]])b.a(sph(1,12,8),sp,[x,y,z],null,[s*.75,s,s*1.05]);b.a(sph(.15,12,8),'#f5b8a8',[0,.6,-.28],null,[1,.7,1]);for(const s of[-1,1])b.a(cyl(.02,.025,.07,6),'#f0a090',[s*.06,.5,-.25]);b.a(tube([[0,1.1,-.7,.03],[.02,.9,-.82,.022],[0,.6,-.8,.016]],6),c);b.a(sph(.055,8,6),sp,[0,.55,-.8],null,[1,1.6,1]);
  h.a(sph(1,16,12),c,[0,.02,.04],null,[.19,.2,.23]);h.a(sph(1,14,10),'#f5b8a8',[0,-.07,.21],null,[.155,.115,.13]);for(const s of[-1,1]){h.a(sph(.018,6,5),'#a86a60',[s*.06,-.05,.33]);h.a(sph(1,10,6),c,[s*.25,.07,-.03],[0,0,s*-.3],[.12,.055,.035]);h.a(tube([[s*.1,.18,0,.035],[s*.17,.27,0,.024],[s*.15,.35,.02,.008]],7),'#e8dcc0')}h.a(sph(1,10,8),sp,[0,.17,.08],null,[.1,.07,.09]);eye(h,.115,.07,.205,.032);b.a(tor(.2,.025,18),'#d8452e',[0,1.05,.6],[.5,0,0]);b.a(sph(.06,10,8),'#ffcf3a',[0,.86,.72]);return{b,h,hp:[0,1.2,.75],legs:[[.2,.58,.36],[-.2,.58,.36],[.2,.58,-.38],[-.2,.58,-.38]],L,s:1,sp:.6}},
 sheep(v){const w='#fbf5e8',f=['#4a3f40','#e8cfb0'][v%2],b=new Geo(),h=new Geo(),r=rng(3),L=()=>{const g=new Geo();g.a(cyl(.05,.045,.36,8),f,[0,-.18,0]);g.a(cyl(.05,.055,.06,8),'#2f2828',[0,-.36,0]);return mesh(g)};for(let i=0;i<64;i++){const y=1-(i+.5)/32,a=i*2.4,q=Math.sqrt(1-y*y);b.a(ico(.14+r()*.03,1),i%3?w:'#efe6d4',[Math.cos(a)*q*.28,.66+y*.25,Math.sin(a)*q*.42])}b.a(sph(1,12,8),w,[0,.66,0],null,[.33,.3,.47]);
  h.a(sph(1,14,10),f,[0,0,.05],[.3,0,0],[.12,.15,.17]);for(const s of[-1,1])h.a(sph(1,8,6),f,[s*.16,.03,-.02],[0,0,s*-.5],[.08,.035,.03]);for(let i=0;i<9;i++)h.a(ico(.065,1),w,[Math.cos(i*2.4)*.03*Math.sqrt(i),.14-i*.006,Math.sin(i*2.4)*.03*Math.sqrt(i)-.02]);eye(h,.08,.035,.15,.022);return{b,h,hp:[0,.86,.44],legs:[[.15,.4,.24],[-.15,.4,.24],[.15,.4,-.24],[-.15,.4,-.24]],L,s:1,sp:.7}},
 dog(v){const c='#c9803f',w='#fff3dc',b=new Geo(),h=new Geo(),L=()=>{const g=new Geo();g.a(cyl(.04,.033,.24,8),c,[0,-.12,0]);g.a(sph(1,8,6),w,[0,-.235,.015],null,[.042,.03,.055]);return mesh(g)};b.a(cap(.13,.3,14),c,[0,.38,-.02],[PI/2,0,0]);b.a(sph(1,12,10),w,[0,.36,.17],null,[.115,.13,.1]);b.a(tor(.1,.02,16),'#2f7a6e',[0,.45,.2],[1.1,0,0]);
  h.a(sph(1,16,12),c,[0,.03,0],null,[.13,.125,.13]);h.a(sph(1,12,8),w,[0,-.02,.12],null,[.065,.055,.09]);h.a(sph(.024,8,6),'#2a201c',[0,.005,.205]);h.a(sph(1,8,6),w,[0,.085,.075],null,[.03,.06,.06]);for(const s of[-1,1])h.a(sph(1,10,8),dark(c,.7),[s*.125,.03,-.01],[0,0,s*.25],[.035,.1,.06]);eye(h,.055,.05,.108,.019);const tl=new Geo();tl.a(tube([[0,0,0,.035],[0,.12,-.08,.03],[0,.22,-.07,.014]],7),c);tl.a(sph(.022,7,5),w,[0,.225,-.07]);return{b,h,hp:[0,.56,.25],legs:[[.075,.25,.14],[-.075,.25,.14],[.075,.25,-.17],[-.075,.25,-.17]],L,s:1.05,sp:5,tail:[tl,[0,.44,-.27]]}},
 cat(v){const c='#5d5a66',w='#f6f0ea',b=new Geo(),h=new Geo(),L=()=>{const g=new Geo();g.a(cyl(.03,.026,.2,8),c,[0,-.1,0]);g.a(sph(1,8,6),w,[0,-.195,.012],null,[.032,.024,.042]);return mesh(g)};b.a(cap(.1,.26,14),c,[0,.29,0],[PI/2,0,0]);b.a(sph(1,12,8),w,[0,.27,.13],null,[.085,.095,.08]);b.a(tor(.078,.014,16),'#e2703a',[0,.36,.16],[1.1,0,0]);
  h.a(sph(1,16,12),c,[0,.02,0],null,[.12,.105,.105]);h.a(sph(1,10,8),w,[0,-.015,.075],null,[.055,.04,.045]);h.a(sph(.012,6,5),'#f09a90',[0,.003,.119]);for(const s of[-1,1]){h.a(cone(.045,.09,4),c,[s*.065,.12,0],[0,PI/4,s*-.2]);h.a(cone(.025,.05,4),'#f0b0a4',[s*.064,.112,.018],[0,PI/4,s*-.2]);for(const q of[-.2,.1])h.a(cyl(.002,.002,.1,3),'#fff',[s*.09,-.005+q*.05,.09],[0,.4*s,PI/2+q])}eye(h,.05,.035,.09,.02);const tl=new Geo();tl.a(tube([[0,0,0,.025],[0,.1,-.1,.024],[.03,.24,-.12,.022],[.06,.33,-.06,.014]],7),c);return{b,h,hp:[0,.45,.2],legs:[[.055,.2,.12],[-.055,.2,.12],[.055,.2,-.13],[-.055,.2,-.13]],L,s:1.1,sp:5,tail:[tl,[0,.33,-.2]]}}};
install2(AN,{mesh,eye});
export class Animal{
  constructor(kind,v,scene){const d=AN[kind](v||0);this.kind=kind;this.g=new T.Group();this.body=new T.Group();this.body.add(mesh(d.b));this.head=mesh(d.h);this.head.position.set(...d.hp);this.body.add(this.head);this.g.add(this.body);this.legs=d.legs.map(p=>{const l=d.L();l.position.set(...p);this.g.add(l);return l});if(d.tail){this.tail=mesh(d.tail[0]);this.tail.position.set(...d.tail[1]);this.body.add(this.tail)}
    this.g.scale.setScalar(d.s);this.pos=this.g.position;this.yaw=Math.random()*6;this.maxsp=d.sp;this.sp=0;this.ph=0;this.t=Math.random()*20;this.hop=0;this.graze=0;this.wait=Math.random()*4;this.goal=null;scene.add(this.g)}
  update(dt){this.t+=dt;const mv=clamp(this.sp/this.maxsp*1.4),f=this.kind==='hen'||this.kind==='duck'?13:this.kind==='horse'?3+this.sp*1.15:this.kind==='rabbit'?9:this.kind==='dog'||this.kind==='cat'?4+this.sp*2.6:6;this.ph+=dt*f*(this.sp>.05?1:0);const s=Math.sin(this.ph);this.legs.forEach((l,i)=>{const q=(i===0||i===3)?1:-1;l.rotation.x=damp(l.rotation.x,this.sitting&&i>1?-1.2:s*q*.55*mv,14,dt)});
    this.hop=Math.max(0,this.hop-dt*1.8);const h=Math.sin(this.hop*PI)*.18;this.body.position.y=Math.abs(Math.cos(this.ph))*.02*mv+h;this.body.rotation.x=damp(this.body.rotation.x,this.sitting?-.38:0,8,dt);this.body.position.y-=this.sitting?.05:0;
    if(this.sleep){this.body.position.y-={hen:.09,duck:.09,cow:.4,sheep:.28,goat:.3,pig:.22,rabbit:.05}[this.kind]||0;for(const l of this.legs)l.visible=false;this.graze=0}else if(!this.legs[0].visible)for(const l of this.legs)l.visible=true;const gz=this.graze>0?1:0;this.graze-=dt;const peck=this.kind==='hen'?Math.max(0,Math.sin(this.t*9))*.35:Math.sin(this.t*4)*.05;this.head.rotation.x=damp(this.head.rotation.x,gz*(this.kind==='hen'?.9:.95)+gz*peck+(this.kind==='hen'?Math.sin(this.ph*2)*.12*mv:0),9,dt);const bh=this._hy??=this.head.position.y,bz=this._hz??=this.head.position.z;const dn={hen:.2,duck:.16,cow:.52,sheep:.34,goat:.34,pig:.18,rabbit:.04,horse:.7}[this.kind]||0;this.head.position.y=damp(this.head.position.y,bh-gz*dn,8,dt);this.head.position.z=damp(this.head.position.z,bz+gz*dn*.35,8,dt);this.head.rotation.y=Math.sin(this.t*.6)*.3*(1-gz);
    if(this.tail)this.tail.rotation.z=Math.sin(this.t*(this.kind==='dog'?11:1.8))*(this.kind==='dog'?.5:.25);this.g.rotation.y=dampAngle(this.g.rotation.y,this.yaw,7,dt)}
}
