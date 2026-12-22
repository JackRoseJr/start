/** Close-up ground: asphalt with kerbs, slabs and cracks, zebra crossings, paving and grass. Drawn once on canvases with matching relief. */
import * as THREE from 'three';
import {RNG} from './core.js';
import {patch} from './gfx.js';

function pair(w,h,draw,srgb=true){
  const a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=w;a.height=b.height=h;const g=a.getContext('2d'),k=b.getContext('2d');k.fillStyle='#808080';k.fillRect(0,0,w,h);draw(g,k,w,h);
  const T=(c,s)=>{const t=new THREE.CanvasTexture(c);if(s)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;};return [T(a,srgb),T(b,false)];
}
const speck=(g,r,x,y,w,h,n,a,s=2)=>{for(let i=0;i<n;i++){g.fillStyle=(r.next()<.5?'rgba(0,0,0,':'rgba(255,255,255,')+(r.next()*a)+')';const q=.8+r.next()*s;g.fillRect(x+r.next()*w,y+r.next()*h,q,q);}};
const crack=(g,k,r,x,y,n,st,a=.6)=>{for(const [c,s,l] of [[g,'rgba(12,12,14,'+a+')',1.1],[k,'rgba(20,20,20,.9)',1.8]]){c.strokeStyle=s;c.lineWidth=l;}g.beginPath();k.beginPath();g.moveTo(x,y);k.moveTo(x,y);let an=r.next()*6.3;for(let i=0;i<n;i++){an+=r.range(-.7,.7);x+=Math.cos(an)*st;y+=Math.sin(an)*st;g.lineTo(x,y);k.lineTo(x,y);}g.stroke();k.stroke();};
/** Slabs of paving in a rectangle. */
function slabs(g,k,r,x,y,w,h,sw,sh){for(let yy=y,row=0;yy<y+h-1;yy+=sh,row++)for(let xx=x+(row%2?-sw/2:0);xx<x+w;xx+=sw){const a=Math.max(x,xx),b=Math.min(x+w,xx+sw);if(b-a<3)continue;const l=150+r.range(-15,13)|0;g.fillStyle='rgb('+l+','+(l-3)+','+(l-9)+')';g.fillRect(a,yy,b-a,Math.min(sh,y+h-yy));const q=138+r.range(-12,12)|0;k.fillStyle='rgb('+q+','+q+','+q+')';k.fillRect(a,yy,b-a,Math.min(sh,y+h-yy));
  g.fillStyle='rgba(30,28,24,.55)';k.fillStyle='#303030';for(const c of [g,k]){c.fillRect(a,yy,b-a,2.4);c.fillRect(a,yy,2.4,Math.min(sh,y+h-yy));}}
  speck(g,r,x,y,w,h,w*h/50|0,.10);for(let i=0;i<w*h/14000;i++){const px=x+r.next()*w,py=y+r.next()*h;g.fillStyle='rgba(28,26,24,'+r.range(.2,.5)+')';g.beginPath();g.ellipse(px,py,r.range(2,5),r.range(2,4),0,0,7);g.fill();}}   // old chewing gum
function asphalt(g,k,r,x,y,w,h){g.fillStyle='#46474a';g.fillRect(x,y,w,h);k.fillStyle='#6a6a6a';k.fillRect(x,y,w,h);speck(g,r,x,y,w,h,w*h/9|0,.15,1.3);speck(k,r,x,y,w,h,w*h/12|0,.26,1.5);
  for(let i=0;i<7;i++){const px=x+r.next()*w,py=y+r.next()*h,rad=r.range(50,150),gr=g.createRadialGradient(px,py,0,px,py,rad);gr.addColorStop(0,'rgba('+(r.next()<.5?'10,10,12':'150,148,140')+',.16)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(px-rad,py-rad,rad*2,rad*2);}}
const paint=(g,k,r,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);k.fillStyle='#868686';k.fillRect(x,y,w,h);for(let i=0;i<w*h/40;i++){g.fillStyle='rgba(62,63,66,'+r.range(.15,.5)+')';const q=.8+r.next()*1.7;g.fillRect(x+r.next()*w,y+r.next()*h,q,q*.8);}};

/** 16 m wide by 10 m of street: 3 m of paving either side. */
export function streetTex(){return pair(1024,640,(g,k,w,h)=>{const r=new RNG(31),P=192;asphalt(g,k,r,P,0,w-2*P,h);
  for(const x of [P+118,w-P-138]){g.fillStyle='rgba(12,12,14,.12)';g.fillRect(x-40,0,96,h);}                                     // tyre-darkened lanes
  for(const [x,y,ww,hh] of [[250,330,170,190],[590,60,130,150]]){g.fillStyle='rgba(22,22,25,.26)';g.fillRect(x,y,ww,hh);k.fillStyle='#747474';k.fillRect(x,y,ww,hh);speck(g,r,x,y,ww,hh,2200,.12);g.strokeStyle='rgba(6,6,8,.45)';g.lineWidth=3;g.strokeRect(x,y,ww,hh);}
  for(let i=0;i<6;i++)crack(g,k,r,P+30+r.next()*(w-2*P-60),r.next()*h,15,8,.45);
  paint(g,k,r,w/2-15,0,9,h,'#c8a23c');paint(g,k,r,w/2+6,0,9,h,'#c8a23c');
  for(const s of [0,1]){const x=s?w-P:0;slabs(g,k,r,x+(s?22:0),0,P-22,h,85,64);for(let i=0;i<2;i++)crack(g,k,r,x+30+r.next()*110,r.next()*h,8,12,.45);
    const kx=s?x:x+P-22;for(let y=0;y<h;y+=80){const l=168+r.range(-10,10)|0;g.fillStyle='rgb('+l+','+l+','+(l-5)+')';g.fillRect(kx,y,22,80);k.fillStyle='#e4e4e4';k.fillRect(kx,y,22,80);g.fillStyle='rgba(20,20,20,.6)';k.fillStyle='#404040';for(const c of [g,k])c.fillRect(kx,y,22,2.5);}
    const gx=s?kx-26:kx+22,gr=g.createLinearGradient(gx,0,gx+26,0);gr.addColorStop(s?1:0,'rgba(5,5,6,.75)');gr.addColorStop(s?0:1,'rgba(5,5,6,0)');g.fillStyle=gr;g.fillRect(gx,0,26,h);k.fillStyle='#3c3c3c';k.fillRect(s?gx+12:gx,0,14,h);}
});}
export function crossTex(){return pair(1024,1024,(g,k,w)=>{const r=new RNG(77),P=192;asphalt(g,k,r,0,0,w,w);for(let i=0;i<8;i++)crack(g,k,r,P+r.next()*(w-2*P),P+r.next()*(w-2*P),15,9,.45);
  for(let i=0;i<4;i++){g.save();k.save();for(const c of [g,k]){c.translate(w/2,w/2);c.rotate(i*Math.PI/2);c.translate(-w/2,-w/2);}
    for(let x=P+24;x<w-P-30;x+=62)paint(g,k,r,x,26,34,138,'#d9d6ca');paint(g,k,r,w/2+4,P-4,w/2-P-24,14,'#d9d6ca');g.restore();k.restore();}
  for(const [cx,cy] of [[0,0],[w,0],[0,w],[w,w]]){const sx=cx?-1:1,sy=cy?-1:1;for(const [c,col] of [[g,'#a8a69e'],[k,'#e4e4e4']]){c.fillStyle=col;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+sx*P,cy);c.lineTo(cx+sx*P,cy+sy*(P-70));c.quadraticCurveTo(cx+sx*P,cy+sy*P,cx+sx*(P-70),cy+sy*P);c.lineTo(cx,cy+sy*P);c.closePath();c.fill();}
    g.save();k.save();for(const c of [g,k]){c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+sx*(P-22),cy);c.lineTo(cx+sx*(P-22),cy+sy*(P-80));c.quadraticCurveTo(cx+sx*(P-22),cy+sy*(P-22),cx+sx*(P-80),cy+sy*(P-22));c.lineTo(cx,cy+sy*(P-22));c.closePath();c.clip();}slabs(g,k,r,cx?w-P:0,cy?w-P:0,P,P,85,64);
    g.fillStyle='#c2a04a';for(let a=0;a<7;a++)for(let b=0;b<4;b++){const tx=cx+sx*(P-52-b*13),ty=cy+sy*(26+a*15);g.beginPath();g.arc(tx,ty,4,0,7);g.fill();k.fillStyle='#ddd';k.beginPath();k.arc(tx,ty,4,0,7);k.fill();}g.restore();k.restore();}
});}
/** Give any 128-unit road drawing crisp edges and grain. */
export function crisp(draw,verge){return pair(1024,1024,(g,k)=>{g.save();g.scale(8,8);draw(g,128,128);g.restore();const r=new RNG(9);speck(g,r,0,0,1024,1024,60000,.14,2.4);speck(k,r,0,0,1024,1024,60000,.3,2.4);
  if(verge)for(let i=0;i<16000;i++){const y=r.next()*1024,e=304+(r.next()+r.next()-1)*26,x0=r.next()*e,x=i%2?x0:1024-x0;if(verge===2&&!((x<304||x>720)&&(y<304||y>720)))continue;const l=r.range(.55,1.2),a=r.next()*6.3,q=r.range(6,15);g.strokeStyle='rgba('+(92*l|0)+','+(112*l|0)+','+(62*l|0)+',.85)';g.lineWidth=1.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);g.stroke();if(i%3===0){k.strokeStyle='rgba(235,235,235,.6)';k.lineWidth=2;k.beginPath();k.moveTo(x,y);k.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);k.stroke();}}});}
export function pavingTex(){return pair(1024,1024,(g,k,w)=>{const r=new RNG(5);slabs(g,k,r,0,0,w,w,128,128);for(let i=0;i<9;i++)crack(g,k,r,r.next()*w,r.next()*w,14,14,.5);for(let i=0;i<8;i++){const x=r.next()*w,y=r.next()*w,q=r.range(60,190),gr=g.createRadialGradient(x,y,0,x,y,q);gr.addColorStop(0,'rgba(30,28,22,.25)');gr.addColorStop(1,'rgba(30,28,22,0)');g.fillStyle=gr;g.fillRect(x-q,y-q,2*q,2*q);}});}
export function grassTex(){return pair(1024,1024,(g,k,w)=>{const r=new RNG(8);g.fillStyle='#8f9a78';g.fillRect(0,0,w,w);k.fillStyle='#606060';k.fillRect(0,0,w,w);
  for(let i=0;i<26000;i++){const x=r.next()*w,y=r.next()*w,l=r.range(.55,1.25),a=r.next()*6.3,q=r.range(5,15);g.strokeStyle='rgba('+(150*l|0)+','+(172*l|0)+','+(112*l|0)+',.6)';g.lineWidth=1.3;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);g.stroke();if(i%2){k.strokeStyle='rgba(230,230,230,'+r.next()*.6+')';k.lineWidth=1.4;k.beginPath();k.moveTo(x,y);k.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);k.stroke();}}
  for(let i=0;i<240;i++){g.fillStyle='rgba(120,92,60,'+r.range(.2,.6)+')';g.beginPath();g.arc(r.next()*w,r.next()*w,r.range(1,4),0,7);g.fill();}});}

/** Open ground: paving where the district is grey, grass where it is green or earthy, blended by the ground colour itself, with broad stains so it never looks tiled. */
export function groundMaterial(){
  const [pc,pb]=pavingTex(),[gc,gb]=grassTex(),m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.96});const U={uPc:{value:pc},uPb:{value:pb},uGc:{value:gc},uGb:{value:gb}};m.userData.extra=[pc,pb,gc,gb];
  return patch(m,'ground',sh=>{Object.assign(sh.uniforms,U);
    sh.vertexShader='varying vec3 vGW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGW=(modelMatrix*vec4(position,1.)).xyz;');
    sh.fragmentShader='uniform sampler2D uPc,uPb,uGc,uGb;\nvarying vec3 vGW;float gfxGrass;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      { vec3 k=diffuseColor.rgb;gfxGrass=smoothstep(.24,.42,(k.g-k.b)/max(k.g,.02));vec4 n=texture2D(uNoise,vGW.xz*.011);
        vec3 a=texture2D(uPc,vGW.xz*.125).rgb*2.6,b=mix(texture2D(uGc,vGW.xz*.22).rgb,texture2D(uGc,vGW.zx*.071).rgb,.4)*2.35;float kg=dot(k,vec3(.33));
        diffuseColor.rgb=mix(k,mix(vec3(kg),k,.72),gfxGrass)*mix(a,b,gfxGrass)*(.72+.56*n.r);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,.95,.66),gfxGrass*smoothstep(.55,.8,n.g)*.8); }`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      { vec2 p=vGW.xz*.125,q=vGW.xz*.22,e=vec2(.0018,0.);float s0=texture2D(uPb,p).r,sx=texture2D(uPb,p+e.xy).r,sz=texture2D(uPb,p+e.yx).r,g0=texture2D(uGb,q).r,gx=texture2D(uGb,q+e.xy).r,gz=texture2D(uGb,q+e.yx).r;
        vec2 d=mix(vec2(sx-s0,sz-s0)*1.1,vec2(gx-g0,gz-g0)*1.6,gfxGrass);normal=normalize((viewMatrix*vec4(-d.x,1.,-d.y,0.)).xyz); }`);
    sh.fragmentShader=sh.fragmentShader.replace('varying vec3 vGW;float','#define HAS_NOISE\nuniform sampler2D uNoise;varying vec3 vGW;float');
  });
}
