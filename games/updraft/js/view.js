// Turns match state into motion: poses, ball handling, trails, bursts and markers.
import * as THREE from 'three';
import {Rig,P,rest,newPose} from './body.js';
import {HX,RIM} from './sim.js';
const {sin,cos,min,max,abs,PI,exp,hypot,atan2,random}=Math,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),tv=V(),tw=V();
const foot=(u,a,l)=>{u=((u%1)+1)%1;if(u<.5)return[a*(1-4*u),0,u<.08?-.25*(1-u/.08):u>.36?(u-.36)*4.4:0];const k=(u-.5)*2,e=k*k*(3-2*k);return[a*(2*e-1),sin(k*PI)*l,.62*(1-k)-(k>.75?(k-.75)*1.2:0)]};

export class Actor{
  constructor(scene,pl,team,q){this.rig=new Rig(pl,team,q);this.g=this.rig.group;scene.add(this.g);this.tar=newPose();this.ph=random();this.side=-1;this.cel=0;this.spin=0;this.sag=0;this.lt=random()*9}
  // o: sim player, s: sim, dt; returns true when this actor's hand owns the ball
  update(p,s,dt,bm){
    const T=this.tar,rig=this.rig,k=rig.scale,b=s.ball,has=b.h===p,th=p.th,sp=hypot(p.vx,p.vz),f=(p.vx*sin(th)+p.vz*cos(th))/k,r=(p.vx*cos(th)-p.vz*sin(th))/k;
    rest(T);let rate=15,lr=34,spin=0,own=0;this.lt+=dt;this.cel=max(0,this.cel-dt);
    const st=p.s,air=p.y>.02,H=(sd,x,y,z)=>{const i=sd>0?P.lhx:P.rhx;T[i]=x;T[i+1]=y;T[i+2]=z},Ft=(sd,x,y,z,a)=>{const i=sd>0?P.lfx:P.rfx;T[i]=x;T[i+1]=y;T[i+2]=z;T[sd>0?P.lfp:P.rfp]=a||0};
    this.g.position.set(p.x,p.y,p.z);
    const L=(x,y,z,o)=>{tw.set(x,y,z).sub(this.g.position);const c=cos(th+this.spin),n=sin(th+this.spin);return o.set((tw.x*c-tw.z*n)/k,tw.y/k,(tw.x*n+tw.z*c)/k)};
    const running=()=>{const w=6.4+sp*1.5;this.ph+=w*dt/(2*PI);const a=min(.6,sp*PI/(2*w)/k),fx=sp>.1?r*k/sp:0,fz=sp>.1?f*k/sp:0,lift=.09+sp*.036*max(.3,fz);
      for(const sd of[1,-1]){const q=foot(this.ph+(sd>0?0:.5),a,lift);Ft(sd,sd*(.13-.05*min(1,sp/6)*abs(fz))+q[0]*fx,q[1],q[0]*fz,q[2]*max(.25,fz))}
      const c=sin(this.ph*2*PI),run=clamp(sp/7,0,1);T[P.hy]=.955-.035*run+.028*run*cos(this.ph*4*PI+.6);T[P.sp]=.1+.26*run*max(.1,fz)+(p.tu?.12:0);T[P.yaw]=-c*.16*run;T[P.sy]=c*.36*run;T[P.np]=-T[P.sp]*.6;T[P.roll]=clamp(-r*.022,-.16,.16);
      const sw=.44*run;for(const sd of[1,-1]){const q=-sd*sin(this.ph*2*PI+PI/2);H(sd,sd*(.27+.03*run),1.02+.13*run+.13*run*q*(q>0?1.1:.2),.12+sw*q)}};
    if(st==='move'||st==='land'){
      if(sp>.35)running();else{const br=sin(this.lt*2.1)*.008;T[P.hy]=.955+br;T[P.sp]=.07;Ft(1,.17,0,.05);Ft(-1,-.17,0,-.05);this.ph=.05}
      const h=b.h,def=!has&&h&&h.team!==p.team&&s.phase==='live'&&!p.tu&&hypot(h.x-p.x,h.z-p.z)<5.5;
      if(def){const w=1-min(1,sp/8);T[P.hy]-=.13*w+.03;T[P.sp]+=.24*w;T[P.np]=-.3;T[P.lfx]+=.12*w;T[P.rfx]-=.12*w;const j=sin(this.lt*7)*.05;H(1,.52,1.12+j,.34);H(-1,-.5,1.3-j,.36)}
      if(st==='land'){T[P.hy]=.76;T[P.sp]=.42;H(1,.45,.95,.1);H(-1,-.45,.95,.1)}
      if(has){own=1;T[P.hy]-=.05+.05*(1-min(1,sp/5));T[P.sp]+=.08;
        if(s.t-p.catchT<.13||s.phase==='end'){H(1,.13,1.12,.32);H(-1,-.13,1.12,.32);rate=24}else{
        let nd=null,nq=2.2;for(const q of s.foes(p)){const d=hypot(q.x-p.x,q.z-p.z);if(d<nq){nq=d;nd=q}}
        this.dp=(this.dp||0)+dt*(1.75+sp*.09);if(nd){const w=(nd.x-p.x)*cos(th)-(nd.z-p.z)*sin(th);if(abs(w)>.25)this.want=w>0?-1:1}
        const u=this.dp%1,v=abs(2*u-1);if(v<.5)this.side+=((this.want||-1)-this.side)*min(1,dt*13);
        const top=.86/k,y=.125/k+(top-.125/k)*(1-(1-v)*(1-v)),bx=this.side*.37,bz=.33+sp*.028;this.bl=V(bx,y,bz);const hs=this.side<0?-1:1;
        H(hs,bx*.96,max(y+.13,.8),bz-.07);T[hs>0?P.lw:P.rw]=.35;H(-hs,-hs*.42,1.2,.28);rate=26}}
      else if(this.cel>0&&sp<6){const q=abs(sin(this.lt*9));H(-1,-.22,1.75+.35*q,.24);if(this.cel>1){H(1,.24,1.8+.35*q,.2)}T[P.np]=-.2}
      if(p.u&&p.u.lob&&!has)H(-1,-.24,2.15,.1);
    }else if(st==='shoot'){
      rate=27;const up=p.t-.11,q=ss(-.02,.3,up);own=has?1:0;T[P.hy]=lerp(.78,1.0,ss(0,.16,up+.03));T[P.sp]=lerp(.32,-.04,q);T[P.np]=-.2;
      if(has){const y=lerp(1.12,2.02,q),z=lerp(.34,.2,q);H(-1,-.07,y-.06,z-.06);H(1,.12,y-.02,z);T[P.rw]=-.9*q}else{H(-1,-.12,2.2,.34);T[P.rw]=.95;H(1,.3,lerp(1.9,1.5,ss(0,.4,up-.3)),.25)}
      const a=air?1:0;Ft(1,.13,.03*a,-.05*a-.03,.55*a);Ft(-1,-.13,0,.05*(1-a),.5*a);if(p.sky&&air){Ft(1,.2,.3,-.32,1);Ft(-1,-.12,.12,.06,.7)}
    }else if(st==='jump'){
      rate=20;const v=p.vy;T[P.hy]=1.0;T[P.sp]=-.03;T[P.np]=-.25;if(this.after>0){H(1,.6,1.5,.1);H(-1,-.6,1.55,.15)}else{H(1,.24,v>-1?2.12:1.7,.24);H(-1,-.13,v>-2?2.27:1.8,.24)}Ft(1,.17,.14,-.22,.9);Ft(-1,-.15,.05,.04,.6);if(v<-3){Ft(1,.17,0,.03,.3);Ft(-1,-.17,0,0,.3)}
    }else if(st==='steal'){running();const q=sin(min(1,p.t/.26)*PI);T[P.sp]=.42;T[P.hy]=.84;T[P.sy]=.5*q;H(-1,.05*q-.2,1.02,.35+.5*q);rate=30}
    else if(st==='check'){running();const q=ss(0,.1,p.t)-ss(.24,.42,p.t);T[P.sp]=.3+.2*q;T[P.hy]=.86;H(1,.17,1.38,.26+.44*q);H(-1,-.17,1.38,.26+.44*q);rate=34}
    else if(st==='juke'){running();own=has?1:0;const q=ss(0,1,p.t/.34);spin=-(p.jd||1)*q*2*PI;T[P.hy]=.82;T[P.sp]=.36;H(-1,-.02,1.02,.3);H(1,.16,1.0,.28);rate=30}
    else if(st==='fake'){own=has?1:0;const q=ss(0,.13,p.t)-ss(.2,.36,p.t);T[P.hy]=lerp(.78,.96,q);T[P.sp]=lerp(.32,.04,q);T[P.np]=-.25*q;H(-1,-.08,lerp(1.1,1.78,q),.28);H(1,.13,lerp(1.12,1.82,q),.32);rate=30}
    else if(st==='stagger'){const q=sin(p.t*16);T[P.hy]=.76;T[P.pitch]=-.24;T[P.roll]=.2*q;T[P.sp]=.3;Ft(1,.36,0,.24+.1*q);Ft(-1,-.32,.08,-.3-.1*q,.3);H(1,.7,1.32+.14*q,.12);H(-1,-.7,1.32-.14*q,.12);rate=20}
    else if(st==='pass'){const q=ss(0,.07,p.t)-ss(.14,.24,p.t);T[P.hy]=.9;T[P.sp]=.16;H(1,.1,1.36,.28+.34*q);H(-1,-.1,1.36,.28+.34*q);Ft(1,.15,0,.2);Ft(-1,-.15,0,-.16,.4);rate=30}
    else if(st==='down'){const q=ss(0,.24,p.t)-ss(.92,1.3,p.t);lr=16;rate=17;T[P.hy]=lerp(.92,.15,q);T[P.pitch]=-1.42*q;T[P.hz]=-.25*q;T[P.np]=.5*q;T[P.sp]=lerp(.35,.12,q);Ft(1,.24,.34*q*(1-ss(.2,.5,p.t)*.75),.5*q,-.5*q);Ft(-1,-.22,.16*q*(1-ss(.2,.45,p.t)*.6),.62*q,-.7*q);H(1,.6,lerp(1,.18,q),-.4*q);H(-1,-.62,lerp(1,.2,q),-.35*q)}
    else if(st==='dunk'||st==='oop'||st==='hang'){
      const u=st==='hang'?1:p.u01||0,y2=p.style,two=y2===1||y2===4;own=has?1:0;rate=30;T[P.hy]=1;T[P.np]=-.25;
      const kn=ss(.06,.3,u),ext=ss(.72,1,u);if(y2===4&&p.sky){Ft(1,.44*kn,.42*kn*(1-ext*.5),-.05,.9);Ft(-1,-.44*kn,.42*kn*(1-ext*.5),-.05,.9)}else{Ft(1,.13,.52*kn*(1-ext*.7),.24*kn*(1-ext),.7);Ft(-1,-.13,.12*kn,-.42*kn*(1-ext*.4),1.05)}
      const wind=ss(.12,.42,u),slam=ss(.8,1,u);let hx=-.18,hy=lerp(1.15,2.02,wind),hz=lerp(.35,-.2,wind);
      if(y2===2){const a=lerp(.9,.9+2*PI,ss(.16,.92,u));hx=-.3;hy=1.5-cos(a)*.55;hz=.04+sin(a)*.56}
      if(y2===3||(y2===4&&p.sky)){spin=ss(.08,.84,u)*2*PI;if(y2===3){hy=lerp(1.15,1.9,ss(.45,.75,u));hz=lerp(.3,.1,ss(.45,.75,u))}}
      T[P.sp]=lerp(-.12*wind,.3,slam);if(st==='oop'&&!has&&u<.9){L(b.x,b.y,b.z,tv);const c=ss(.2,.7,u);hx=lerp(-.2,clamp(tv.x,-.5,.5),c);hy=lerp(1.4,clamp(tv.y,1.2,2.25),c);hz=lerp(.3,clamp(tv.z,-.1,.5),c)}
      const g=ss(.8,.97,u);if(g>0){const R=s.hoop(p.team);tv.set(R+(p.x-R)*.42,RIM+(st==='hang'?.0:.14*(1-ss(.93,1,u))),p.z*.42);const e=L(tv.x,tv.y,tv.z,V());hx=lerp(hx,e.x-.02,g);hy=lerp(hy,e.y,g);hz=lerp(hz,e.z,g);rate=60}
      H(-1,hx,hy,hz);T[P.rw]=.5*g;if(two)H(1,hx+.23,hy,hz);else H(1,.5,lerp(1.2,1.62,wind),.18);
      if(st==='hang'){const w=sin(p.t*9)*.3*exp(-p.t*2);Ft(1,.15,.3,.35*w+.12,.9);Ft(-1,-.15,.22,.4*w-.02,.9);T[P.pitch]=-.2*w}
    }
    if(this.mood){const m=this.mood;if(m>0&&!air){const q=abs(sin(this.lt*6+this.side));H(1,.3,1.95+.25*q,.1);H(-1,-.3,1.95+.25*q,.1);T[P.hy]=.9+.08*q;T[P.np]=-.3;this.g.position.y+=q*.16}else if(m<0){T[P.sp]=.42;T[P.np]=.35;T[P.hy]=.9;H(1,.2,.72,.28);H(-1,-.2,.72,.28)}}
    this.after=max(0,(this.after||0)-dt);if(st==='hang')this.after=.6;
    const k1=1-exp(-dt*rate),k2=1-exp(-dt*lr),a=rig.pose;for(let i=0;i<a.length;i++){const leg=i>=P.lfx&&i<=P.rfp;a[i]+=(T[i]-a[i])*(leg?k2:k1)}
    this.spin=spin;this.g.rotation.y=th+spin;rig.apply(dt);
    if(own){ // where the ball sits this frame
      if(st==='move'&&this.bl&&s.t-p.catchT>=.13&&s.phase!=='end'){bm.copy(this.bl).multiplyScalar(k).applyAxisAngle(tw.set(0,1,0),this.g.rotation.y).add(this.g.position)}
      else{this.g.updateMatrixWorld(true);const c=rig.handWorld(-1,V());const dual=(st==='dunk'||st==='oop')?(p.style===1||p.style===4):true;if(dual){const d=rig.handWorld(1,V());c.add(d).multiplyScalar(.5);tv.set(sin(th+spin),0,cos(th+spin)).multiplyScalar(.09);c.add(tv);c.y+=st==='shoot'?.12:.06}else{c.y+=.13}bm.copy(c)}
      return true}
    return false;
  }
  idle(dt,x,z,th,kind,ballM){this.lt+=dt;const T=this.tar,t=this.lt;rest(T);this.g.position.set(x,0,z);this.g.rotation.y=th;const b=sin(t*1.8);T[P.hy]=.955+b*.006;T[P.sr]=.05*sin(t*.7);T[P.ny]=.25*sin(t*.5+x);T[P.lfx]=.2;T[P.rfx]=-.2;T[P.lfz]=.06;T[P.roll]=.03*sin(t*.7);
    if(kind===0){T.set([-.3,1.02,.36],P.rhx);T.set([.32,1.0,.02],P.lhx)}else{T.set([.27,1.08,.02],P.lhx);T.set([-.27,1.08,.02],P.rhx);T[P.lhx]=.3;T[P.rhx]=-.3;T[P.sp]=-.02}
    const a=this.rig.pose,k=1-exp(-dt*8);for(let i=0;i<a.length;i++)a[i]+=(T[i]-a[i])*k;this.rig.apply(dt);
    if(kind===0&&ballM){this.g.updateMatrixWorld(true);this.rig.handWorld(-1,ballM);ballM.y+=.12;ballM.x+=sin(th)*.1;ballM.z+=cos(th)*.1}}
}

export function makeBall(){
  const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');
  for(let i=0;i<8;i++){g.fillStyle=i%2?'#f36a22':'#e2571a';g.fillRect(i*128,0,128,512)}g.fillStyle='#fff3df';g.fillRect(0,196,1024,34);g.fillRect(0,282,1024,34);
  for(let i=0;i<16000;i++){g.fillStyle=`rgba(${random()<.5?'60,15,0':'255,190,130'},.17)`;g.beginPath();g.arc(random()*1024,random()*512,1.7,0,7);g.fill()}
  g.strokeStyle='#1c1512';g.lineWidth=9;g.beginPath();g.moveTo(0,256);g.lineTo(1024,256);for(let i=0;i<4;i++){g.moveTo(i*256+64,0);g.lineTo(i*256+64,512)}for(const s of[-1,1]){for(let x=0;x<=1024;x+=8){const y=256+s*(118+70*cos(x/1024*4*PI));x?g.lineTo(x,y):g.moveTo(x,y)}}g.stroke();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;const m=new THREE.Mesh(new THREE.SphereGeometry(.124,40,28),new THREE.MeshPhysicalMaterial({map:t,roughness:.62,clearcoat:.15,bumpMap:t,bumpScale:.6}));m.castShadow=true;m.layers.enable(1);return m;
}
export class Trail{
  constructor(scene,n,w){this.n=n;this.w=w;this.p=[];this.g=new THREE.BufferGeometry();this.pos=new Float32Array(n*6);this.al=new Float32Array(n*2);const ix=[];for(let i=0;i<n-1;i++)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);this.g.setIndex(ix);this.g.setAttribute('position',new THREE.BufferAttribute(this.pos,3));this.g.setAttribute('al',new THREE.BufferAttribute(this.al,1));
    this.m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{c:{value:new THREE.Color()},o:{value:0}},vertexShader:'attribute float al;varying float a;void main(){a=al;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 c;uniform float o;varying float a;void main(){gl_FragColor=vec4(c*(1.+a*.6),a*a*o);}'});
    this.o=new THREE.Mesh(this.g,this.m);this.o.frustumCulled=false;this.o.renderOrder=5;scene.add(this.o)}
  add(x,y,z,cam,color,on,dt){this.m.uniforms.o.value+=((on?.8:0)-this.m.uniforms.o.value)*min(1,dt*(on?14:5));this.m.uniforms.c.value.set(color);const L=this.p,h=L[0];if(h&&h.distanceTo(tv.set(x,y,z))>2.6)L.length=0;L.unshift(V(x,y,z));if(L.length>this.n)L.pop();this.o.visible=this.m.uniforms.o.value>.02;if(!this.o.visible)return;
    for(let i=0;i<this.n;i++){const q=L[min(i,L.length-1)],r=L[min(i+1,L.length-1)],f=1-i/(this.n-1);tv.copy(q).sub(r);tw.copy(cam).sub(q).cross(tv).normalize().multiplyScalar(this.w*(.25+.75*f));this.pos.set([q.x+tw.x,q.y+tw.y,q.z+tw.z,q.x-tw.x,q.y-tw.y,q.z-tw.z],i*6);this.al[i*2]=this.al[i*2+1]=f}
    this.g.attributes.position.needsUpdate=this.g.attributes.al.needsUpdate=true}
}
export class Fx{
  constructor(scene){this.n=260;this.i=0;this.b=[];const m=this.m=new THREE.InstancedMesh(new THREE.PlaneGeometry(.075,.13),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),this.n);m.frustumCulled=false;scene.add(m);for(let i=0;i<this.n;i++){this.b.push({l:0,p:V(),v:V(),r:V()});m.setColorAt(i,new THREE.Color('#fff'))}
    this.rings=[0,1,2,3].map(()=>{const r=new THREE.Mesh(new THREE.RingGeometry(.86,1,56),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,opacity:0}));r.rotation.x=-PI/2;r.visible=false;r.renderOrder=5;scene.add(r);return{o:r,l:0,s:1}});this.D=new THREE.Object3D()}
  burst(x,y,z,cols,n,sp){const c=new THREE.Color();for(let i=0;i<n;i++){const q=this.b[this.i];q.l=.8+random()*.9;q.p.set(x,y,z);const a=random()*2*PI,e=random()*1.8-.5;q.v.set(cos(a),e,sin(a)).multiplyScalar(sp*(.35+random()*.8));q.r.set(random()*9,random()*9,random()*9);this.m.setColorAt(this.i,c.set(cols[i%cols.length]));this.i=(this.i+1)%this.n}this.m.instanceColor.needsUpdate=true}
  ring(x,y,z,c,s){const r=this.rings.sort((a,b)=>a.l-b.l)[0];r.l=1;r.s=s;r.o.position.set(x,y,z);r.o.material.color.set(c);r.o.visible=true}
  update(dt){const D=this.D;this.b.forEach((q,i)=>{if(q.l>0){q.l-=dt;q.v.y-=5.5*dt;q.v.multiplyScalar(1-dt*1.6);q.p.addScaledVector(q.v,dt);if(q.p.y<.02){q.p.y=.02;q.v.set(0,0,0)}D.position.copy(q.p);D.rotation.set(q.r.x+q.l*7,q.r.y+q.l*5,q.r.z);D.scale.setScalar(min(1,max(0,q.l)*3))}else D.scale.setScalar(0);D.updateMatrix();this.m.setMatrixAt(i,D.matrix)});this.m.instanceMatrix.needsUpdate=true;
    for(const r of this.rings)if(r.l>0){r.l-=dt*1.9;const u=1-max(0,r.l);r.o.scale.setScalar(.2+r.s*(1-(1-u)**3));r.o.material.opacity=max(0,r.l)*.9;if(r.l<=0)r.o.visible=false}}
}
export function marker(scene){ // floor ring that doubles as the turbo gauge
  const u={c:{value:new THREE.Color()},t:{value:1},k:{value:0},time:{value:0}},m=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.9),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 v;uniform vec3 c;uniform float t,k,time;void main(){float r=length(v),w=fwidth(r)*1.2;float a=fract(atan(v.x,-v.y)/6.2832+.5);float o=smoothstep(.6-w,.6,r)*smoothstep(.76+w,.76,r),i=smoothstep(.5-w,.5,r)*smoothstep(.53+w,.53,r);float on=step(a,t);vec3 q=mix(vec3(.05,.12,.16),mix(c,vec3(1.),.12),on);float A=o*mix(.5,1.,on);q=mix(q,vec3(1.),i);A=max(A,i*.9);
     float g=smoothstep(.95,.76,r)*step(.76,r)*k*(.5+.5*sin(time*14.));q=mix(q,vec3(1.,.95,.6),step(A,g)*g);gl_FragColor=vec4(q*1.1,max(A,g));}`}));m.rotation.x=-PI/2;m.renderOrder=3;scene.add(m);return{m,u}}
export function blob(scene){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'rgba(0,0,0,.75)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,opacity:.6}));m.rotation.x=-PI/2;m.renderOrder=2;scene.add(m);return m}
