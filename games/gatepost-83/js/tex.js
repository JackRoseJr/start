// Every surface in the game is painted here at start-up: GPU-baked tiling materials and canvas-painted foliage.
import * as THREE from 'three';
const COMMON=`precision highp float;varying vec2 vUv;uniform float px;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){return vec2(h1(p),h1(p+19.19));}
float vn(vec2 p,vec2 per){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(h1(mod(i,per)),h1(mod(i+vec2(1,0),per)),f.x),mix(h1(mod(i+vec2(0,1),per)),h1(mod(i+vec2(1,1),per)),f.x),f.y);}
float fbm(vec2 uv,float n,int o){float s=0.,a=.5;vec2 per=vec2(n);for(int i=0;i<8;i++){if(i>=o)break;s+=a*vn(uv*per+float(i)*.37*0.,per);per*=2.;a*=.5;}return s;}
vec4 voro(vec2 p,vec2 per,float jit){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;vec2 id=vec2(0);
 for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 g=vec2(i,j),q=mod(n+g,per);vec2 o=.5+(h2(q)-.5)*jit;vec2 r=g+o-f;float d=dot(r,r);if(d<a){b=a;a=d;id=q;}else if(d<b)b=d;}
 return vec4(sqrt(a),sqrt(b),id);}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
`;
// each: H(uv) height 0..1, C(uv,h) linear albedo, G roughness, S bump strength
const MAT={
 asphalt:{size:1024,S:2.2,src:`
 float H(vec2 u){vec4 a=voro(u*240.,vec2(240.),.95);vec4 b=voro(u*118.,vec2(118.),1.);float st=ss(.62,.15,a.x)*.55+ss(.5,.1,b.x)*.3*step(.45,h1(b.zw));
  float cr=abs(fbm(u,5.,6)-.5);float crack=ss(.006,.0,cr)*ss(.5,.62,fbm(u+.31,3.,3));return st*(.75+.5*fbm(u,8.,3))-crack*.7;}
 vec3 C(vec2 u,float h){vec4 a=voro(u*240.,vec2(240.),.95);float g=h1(a.zw);vec3 c=mix(vec3(.185,.18,.172),vec3(.385,.37,.345),g*g);c=mix(c,vec3(.13,.127,.122),ss(.3,.05,h));
  c*=.72+.56*fbm(u,4.,5);float pa=ss(.60,.63,fbm(u+.7,2.,2));c=mix(c,c*.72,pa);return c;}
 float G(vec2 u,float h){return .92-.12*fbm(u,6.,3);}`},
 gravel:{size:1024,S:4.5,src:`
 float H(vec2 u){vec4 a=voro(u*70.,vec2(70.),1.),b=voro(u*150.+.3,vec2(150.),1.);float k=step(.42,h1(a.zw));return max(ss(.55,.12,a.x)*(.55+.45*h1(a.zw+2.))*k,ss(.6,.1,b.x)*.42)+fbm(u,7.,5)*.30;}
 vec3 C(vec2 u,float h){vec4 a=voro(u*70.,vec2(70.),1.),b=voro(u*150.+.3,vec2(150.),1.);float k=step(.42,h1(a.zw))*ss(.52,.40,a.x);float g=mix(h1(b.zw),h1(a.zw+5.),k);vec3 c=vec3(.62+.75*g*g);c*=.62+.55*ss(.1,.75,h);return c*(.72+.5*fbm(u,5.,5))*.62;}
 float G(vec2 u,float h){return .95;}`},
 stone:{size:2048,S:7.,src:`
 vec4 V(vec2 u){vec2 w=vec2(fbm(u,8.,4),fbm(u+.5,8.,4))-.5;vec2 p=u*vec2(8.,24.)+w*vec2(1.3,1.7);return voro(p,vec2(8.,24.),.90);}
 float H(vec2 u){vec4 v=V(u);float e=v.y-v.x;float body=ss(0.,.26,e);float tilt=h1(v.zw+3.)*.35;return body*(.5+tilt)+fbm(u,40.,5)*.32*body+(fbm(u,14.,3)-.5)*.16;}
 vec3 C(vec2 u,float h){vec4 v=V(u);float e=v.y-v.x,r=h1(v.zw),q=h1(v.zw+7.);vec3 c=mix(vec3(.115,.118,.12),vec3(.27,.262,.24),r);c=mix(c,vec3(.20,.165,.125),step(.76,q)*.7);
  c*=.55+.9*fbm(u,30.,5);float l=ss(.57,.68,fbm(u+.2,18.,5));c=mix(c,vec3(.42,.43,.38),l*.6*ss(.05,.2,e));float mo=ss(.52,.68,fbm(u+.63,6.,5));c=mix(c,vec3(.075,.10,.028),mo*.75);
  return c*mix(.16,1.,ss(.0,.13,e));}
 float G(vec2 u,float h){return .93;}`},
 rock:{size:1024,S:6.,src:`
 float H(vec2 u){float a=fbm(u,5.,7);float s=abs(fract(a*5.+u.y*3.)-.5)*2.;vec4 v=voro(u*vec2(6.,9.)+fbm(u,9.,3),vec2(6.,9.),1.);return a*.6+s*.18+ss(0.,.2,v.y-v.x)*.3;}
 vec3 C(vec2 u,float h){vec3 c=mix(vec3(.07,.068,.062),vec3(.26,.245,.215),ss(.25,.95,h));c=mix(c,vec3(.23,.16,.09),ss(.5,.7,fbm(u+.4,6.,4))*.5);return mix(c,vec3(.08,.105,.03),ss(.54,.66,fbm(u+.1,8.,5))*.8);}
 float G(vec2 u,float h){return .9;}`},
 grass:{size:1024,S:3.,src:`
 float bl(vec2 u,float n,float k){vec2 p=u*vec2(n);float s=0.;for(int i=0;i<3;i++){vec2 per=vec2(n);vec4 v=voro(vec2(p.x+float(i)*.33,p.y*.5+float(i)*.21),vec2(n,n*.5),1.);s=max(s,ss(.5,.0,v.x)*(.6+.4*h1(v.zw+float(i))));}return s;}
 float H(vec2 u){return bl(u,96.,0.)*.7+fbm(u,24.,4)*.5;}
 vec3 C(vec2 u,float h){float a=fbm(u,5.,5),b=fbm(u+.4,42.,4);vec3 c=mix(vec3(.075,.105,.022),vec3(.195,.235,.062),ss(.2,1.05,h));c=mix(c,vec3(.235,.215,.085),ss(.48,.72,b)*.55);c=mix(c,vec3(.10,.15,.025),ss(.5,.7,a)*.5);return c*(.65+.5*h);}
 float G(vec2 u,float h){return 1.;}`},
 heath:{size:1024,S:5.,src:`
 float H(vec2 u){vec4 v=voro(u*18.+fbm(u,12.,3)*1.2,vec2(18.),1.);return ss(.75,.0,v.x)*.65+fbm(u,48.,4)*.55;}
 vec3 C(vec2 u,float h){vec4 v=voro(u*18.+fbm(u,12.,3)*1.2,vec2(18.),1.);float r=h1(v.zw);vec3 c=mix(vec3(.066,.094,.024),vec3(.165,.195,.050),r);c=mix(c,vec3(.17,.125,.052),step(.78,r)*.75);c=mix(c,vec3(.11,.062,.082),step(.94,r)*.8);
  return c*(.28+1.05*ss(.15,1.,h));}
 float G(vec2 u,float h){return 1.;}`},
 plaster:{size:1024,S:3.,src:`
 float H(vec2 u){return fbm(u,60.,5)*.7+fbm(u,9.,3)*.5;}
 vec3 C(vec2 u,float h){vec3 c=vec3(.72,.71,.67)*(.78+.3*fbm(u,14.,5));return mix(c,vec3(.36,.37,.30),ss(.55,.75,fbm(u+.3,4.,6))*.45);}
 float G(vec2 u,float h){return .9;}`},
 slate:{size:1024,S:5.,src:`
 vec4 T(vec2 u){vec2 p=u*vec2(16.,22.);float r=floor(p.y);p.x+=mod(r,2.)*.5;vec2 f=fract(p);vec2 id=vec2(mod(floor(p.x),16.),r);return vec4(f,id);}
 float H(vec2 u){vec4 t=T(u);return (1.-t.y)*.6*ss(0.,.05,min(t.x,1.-t.x))+h1(t.zw)*.2+fbm(u,40.,4)*.2;}
 vec3 C(vec2 u,float h){vec4 t=T(u);vec3 c=mix(vec3(.075,.08,.095),vec3(.15,.155,.17),h1(t.zw));c*=ss(0.,.06,min(t.x,1.-t.x))*.6+.4;return mix(c,vec3(.17,.18,.11),ss(.56,.7,fbm(u,9.,5))*.6)*(.7+.5*fbm(u,30.,3));}
 float G(vec2 u,float h){return .62;}`},
 bark:{size:512,S:6.,src:`
 float H(vec2 u){float a=fbm(vec2(u.x,u.y*.25+.1),8.,3);vec4 v=voro(vec2(u.x*14.+fbm(u,7.,3)*2.,u.y*4.),vec2(14.,4.),1.);return ss(0.,.4,v.y-v.x)*.7+fbm(u,28.,4)*.4;}
 vec3 C(vec2 u,float h){vec3 c=mix(vec3(.05,.042,.034),vec3(.20,.18,.15),ss(.2,1.,h));return mix(c,vec3(.10,.13,.05),ss(.5,.68,fbm(u,5.,4))*.7);}
 float G(vec2 u,float h){return .95;}`},
 cloth:{size:512,S:3.5,src:`
 float H(vec2 u){float a=fbm(u,4.,4);float f=abs(sin((a*7.+u.y*2.)*3.14159));return pow(f,.7)*.55+a*.5+.05*sin(u.x*1256.)*sin(u.y*1256.);}
 vec3 C(vec2 u,float h){return vec3(.62+.45*h);}
 float G(vec2 u,float h){return .95;}`},
 noise:{size:512,S:1.,src:`
 float H(vec2 u){return fbm(u+.77,16.,5);}
 vec3 C(vec2 u,float h){return vec3(fbm(u,4.,7),fbm(u+.31,6.,7),fbm(u+.63,9.,7));}
 float G(vec2 u,float h){return .5;}`}
};
export function bakeMaterials(R,aniso){
  const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sc=new THREE.Scene(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));q.frustumCulled=false;sc.add(q);
  const out={},vs=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
  const old=R.toneMapping;R.toneMapping=THREE.NoToneMapping;
  for(const k in MAT){const m=MAT[k],o={};
    for(const pass of k==='noise'?['map']:['map','nrm']){
      const rt=new THREE.WebGLRenderTarget(m.size,m.size,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,colorSpace:pass==='map'&&k!=='noise'?THREE.SRGBColorSpace:THREE.NoColorSpace,anisotropy:aniso});
      const main=pass==='map'?`void main(){float h=H(vUv);gl_FragColor=vec4(C(vUv,h),clamp(h,0.,1.));}`:
       `void main(){float e=px;float h=H(vUv);float a=H(vUv+vec2(e,0.)),b=H(vUv+vec2(0.,e));vec3 n=normalize(vec3((h-a)*${m.S.toFixed(1)},(h-b)*${m.S.toFixed(1)},1.));gl_FragColor=vec4(n*.5+.5,G(vUv,h));}`;
      q.material=new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:COMMON+m.src+main,uniforms:{px:{value:1/m.size}},depthTest:false,depthWrite:false});
      R.setRenderTarget(rt);R.render(sc,cam);q.material.dispose();o[pass]=rt.texture;rt.texture.userData={rt}}
    out[k]=o}
  R.setRenderTarget(null);R.toneMapping=old;return out}

// --- foliage, painted
function cutout(cv,avg){ // keep leaf colour under transparent pixels so mips don't fringe
  const c=cv.getContext('2d'),w=cv.width,h=cv.height,d=c.getImageData(0,0,w,h),a=d.data;
  for(let i=0;i<a.length;i+=4){if(a[i+3]<8){a[i]=avg[0];a[i+1]=avg[1];a[i+2]=avg[2]}}
  // own mip chain with coverage kept, so foliage doesn't thin out with distance
  const mips=[{data:new Uint8Array(a.buffer.slice(0)),width:w,height:h}];
  const cov=(m,t)=>{let q=0;for(let i=3;i<m.length;i+=4)if(m[i]*t>110)q++;return q/(m.length/4)};
  const base=cov(mips[0].data,1);let W=w,H=h,s=mips[0].data;
  while(W>1||H>1){const nw=Math.max(1,W>>1),nh=Math.max(1,H>>1),o=new Uint8Array(nw*nh*4);
    for(let y=0;y<nh;y++)for(let x=0;x<nw;x++){let r=0,g=0,b=0,A=0;for(const[dx,dy]of[[0,0],[1,0],[0,1],[1,1]]){const i=(Math.min(W-1,x*2+dx)+Math.min(H-1,y*2+dy)*W)*4,al=s[i+3]+1;r+=s[i]*al;g+=s[i+1]*al;b+=s[i+2]*al;A+=al}
      const i=(x+y*nw)*4;o[i]=r/A;o[i+1]=g/A;o[i+2]=b/A;o[i+3]=A/4-1}
    s=o.slice();if(nw>4){let lo=1,hi=6;for(let q=0;q<9;q++){const m=(lo+hi)/2;cov(o,m)<base?lo=m:hi=m}for(let i=3;i<o.length;i+=4)o[i]=Math.min(255,o[i]*lo)}
    mips.push({data:o,width:nw,height:nh});W=nw;H=nh}
  const t=new THREE.DataTexture(mips[0].data,w,h,THREE.RGBAFormat);t.mipmaps=mips;t.generateMipmaps=false;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.flipY=false;t.needsUpdate=true;return t}
const canv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})]};
const hsl=(h,s,l)=>`hsl(${h},${s}%,${l}%)`;
export function paintFoliage(rnd){
  const o={},r=(a,b)=>a+(b-a)*rnd();
  // canvas rows are stored top-first and uploaded unflipped: v=0 is the top of the picture
  {const[c,g]=canv(1024,256);                            // two grass tufts side by side
   for(let t=0;t<2;t++)for(let i=0;i<(t?120:150);i++){const o=r(-1,1)*Math.pow(rnd(),.6),x=256+t*512+o*215,L=r(80,246)*(1-.55*o*o)*(t?1:.8),b=r(-46,46)+o*40,w=r(1.8,4.2);
     const dry=rnd()<(t?.20:.08);const gr=g.createLinearGradient(0,256,0,256-L);const hh=dry?r(50,58):r(72,90);gr.addColorStop(0,hsl(hh,40,20));gr.addColorStop(.5,hsl(hh,dry?36:46,dry?40:31));gr.addColorStop(1,hsl(hh-6,dry?38:46,dry?56:44));g.fillStyle=gr;
     g.beginPath();g.moveTo(x-w,256);g.quadraticCurveTo(x-w*.6+b*.25,256-L*.55,x+b,256-L);g.quadraticCurveTo(x+w*.9+b*.3,256-L*.5,x+w,256);g.fill();
     if(t&&rnd()<.10){g.fillStyle=hsl(46,30,55);for(let q=0;q<9;q++){g.beginPath();g.ellipse(x+b-(b*.02*q)+r(-3,3),256-L+q*4,2.2,4,r(-.6,.6),0,7);g.fill()}}}
   o.grass=cutout(c,[88,104,38])}
  {const[c,g]=canv(256,512);                             // bracken frond, base at the bottom
   const frond=(x,y,a,L,w,d,hue,li)=>{g.save();g.translate(x,y);g.rotate(a);if(d===0){g.fillStyle=hsl(hue,r(38,50),li);g.beginPath();g.moveTo(0,-w);g.quadraticCurveTo(L*.6,-w*.95,L,0);g.quadraticCurveTo(L*.6,w*.95,0,w);g.fill();g.restore();return}
     g.strokeStyle=hsl(hue-12,30,li*.62);g.lineWidth=d>1?4.5:1.5;g.beginPath();g.moveTo(0,0);g.lineTo(L,0);g.stroke();const n=d>1?17:13;
     for(let i=1;i<=n;i++){const f=i/n,l=w*(d>1?Math.pow(Math.sin(Math.PI*(.1+.9*(1-f))),.75)*1.05:(1-f*.82));for(const s of[-1,1])frond(L*f*.97,0,s*(d>1?1.12:1.2)-.0,l,d>1?l*.24:2.7,d-1,hue+r(-5,5),li*r(.86,1.18))}g.restore()};
   frond(128,508,-Math.PI/2,490,118,2,77,34);o.fern=cutout(c,[92,112,38])}
  {const S=1024,[c,g]=canv(S,S);                         // leaf sprays, 2x2 atlas: ash, sycamore, thorn, gorse
   const leaf=(x,y,a,l,w,col)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.45,-w,l,0);g.quadraticCurveTo(l*.45,w,0,0);g.fill();g.strokeStyle='rgba(255,255,190,.13)';g.lineWidth=1;g.beginPath();g.moveTo(0,0);g.lineTo(l*.9,0);g.stroke();g.restore()};
   for(let k=0;k<4;k++){const ox=(k%2)*512,oy=(k>>1)*512;g.save();g.beginPath();g.rect(ox+3,oy+3,506,506);g.clip();g.translate(ox+256,oy+256);
     const N=[54,58,70,80][k];
     for(let i=0;i<N;i++){const f=i/N,a=r(0,6.283),R=Math.sqrt(rnd())*(k===3?190:196);const x=Math.cos(a)*R,y=Math.sin(a)*R,tw=a+r(-.8,.8);
       g.strokeStyle=hsl(35,22,13);g.lineWidth=k===3?3:2;g.beginPath();g.moveTo(x*.35,y*.35);g.lineTo(x+Math.cos(tw)*18,y+Math.sin(tw)*18);g.stroke();
       const L=(k===3?17:24)+f*20;
       if(k===0)for(let q=0;q<9;q++){const t=q/8;leaf(x+Math.cos(tw)*t*52-26*Math.cos(tw),y+Math.sin(tw)*t*52-26*Math.sin(tw),tw+(q%2?1:-1)*1.0+r(-.2,.2),r(26,38),r(7,10),hsl(r(66,82),r(34,46),L*r(.8,1.25)))}
       if(k===1)for(let q=0;q<5;q++)leaf(x,y,tw+(q-2)*.62,r(28,44),r(11,15),hsl(r(70,86),r(32,44),L*r(.85,1.2)));
       if(k===2)for(let q=0;q<11;q++)leaf(x+r(-26,26),y+r(-26,26),r(0,6.28),r(14,23),r(6,9),hsl(r(66,86),r(32,44),L*r(.7,1.25)));
       if(k===3){for(let q=0;q<22;q++)leaf(x+r(-30,30),y+r(-30,30),r(0,6.28),r(12,23),r(1.6,3),hsl(r(80,104),r(26,38),L*r(.7,1.2)));if(rnd()<.26)for(let q=0;q<6;q++){g.fillStyle=hsl(r(49,54),84,r(46,58));g.beginPath();g.ellipse(x+r(-26,26),y+r(-26,26),r(4,8),r(3,6),r(0,3),0,7);g.fill()}}}
     g.restore()}
   o.leaf=cutout(c,[62,78,30])}
  {const[c,g]=canv(512,256);                             // a fir branch, stem on the left
   const nd=(x,y,a,l,li)=>{g.strokeStyle=hsl(r(92,132),r(24,36),li);g.lineWidth=r(1.4,2.4);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()};
   const tw=(x,y,a,L,d)=>{g.strokeStyle=hsl(26,24,17);g.lineWidth=d?2.2:5;g.beginPath();g.moveTo(x,y);const ex=x+Math.cos(a)*L,ey=y+Math.sin(a)*L;g.lineTo(ex,ey);g.stroke();const n=L/(d?2.6:3.2);for(let i=0;i<n;i++){const f=i/n,px=x+(ex-x)*f,py=y+(ey-y)*f;for(const s of[-1,1])nd(px,py,a+s*r(.45,1.05),r(9,17)*(1-f*.35),r(17,27)+f*9+(d?3:0))}};
   for(let i=0;i<15;i++){const f=.05+i/15*.92,x=6+f*480,L=112*Math.pow(1-f,.62)*(.8+.35*rnd())+14;for(const s of[-1,1])tw(x,128,s*(1.12-.35*f)+r(-.12,.12),L,1)}tw(4,128,0,500,0);
   o.fir=cutout(c,[44,60,34])}
  return o}

export function signTexture(w,h,draw){const[c,g]=canv(w,h);draw(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.userData={g,c};return t}
