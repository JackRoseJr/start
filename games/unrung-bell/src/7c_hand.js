// ---------- the hand: no line in this game is ruled ----------
// Finished pictures are nudged about by smooth noise, so edges wander the way a pen does.
function wobble(c,amp=2.6,sc=11,seed=1,fin=1.1){const w=c.width,h=c.height,g=c.getContext('2d'),im=g.getImageData(0,0,w,h),s=new Uint32Array(im.data.buffer),o=new Uint32Array(s.length),m=drift(w,h,amp,sc,seed,fin,c.keep);
  for(let i=0;i<o.length;i++){const k=m[i];o[i]=k<0?0:s[k]}s.set(o);g.putImageData(im,0,0);return c}
// where each dot takes its colour from; the last few rooms are remembered, so cutting a bush doesn't redo it all
const drifts=new Map();
function drift(w,h,amp,sc,seed,fin,keep){const key=[w,h,amp,sc,seed,fin].join();if(keep&&drifts.has(key))return drifts.get(key);const k=Z,gw=Math.ceil(w/k)+2,gh=Math.ceil(h/k)+2,A=new Float32Array(gw*gh),B=new Float32Array(gw*gh),M=new Int32Array(w*h);
  for(let y=0,i=0;y<gh;y++)for(let x=0;x<gw;x++,i++){A[i]=((vn(x/sc,y/sc,seed)-.5)*2*amp+(vn(x/3.7,y/3.7,seed+5)-.5)*2*fin)*k;B[i]=((vn(x/sc,y/sc,seed+9)-.5)*2*amp+(vn(x/3.7,y/3.7,seed+13)-.5)*2*fin)*k}
  for(let y=0;y<h;y++){const Y=y/k,j=Y|0,v=Y-j;for(let x=0;x<w;x++){const X=x/k,i=X|0,u=X-i,p=j*gw+i,m=p+gw,a0=(1-u)*(1-v),a1=u*(1-v),a2=(1-u)*v,a3=u*v;
    let a=x+round(A[p]*a0+A[p+1]*a1+A[m]*a2+A[m+1]*a3),b=y+round(B[p]*a0+B[p+1]*a1+B[m]*a2+B[m+1]*a3);if(a<0||b<0||a>=w||b>=h){if(!keep){M[y*w+x]=-1;continue}a=a<0?0:a>=w?w-1:a;b=b<0?0:b>=h?h-1:b}M[y*w+x]=b*w+a}}
  if(keep){if(drifts.size>2)drifts.delete(drifts.keys().next().value);drifts.set(key,M)}return M}
// sprites made of straight planks and bricks get the same treatment, with a margin so nothing is clipped
const DRAWN={house:[1.8,9,.5],temple:[1.9,10,.5],mound:[1,8,.4],co:[1.15,9,0],cc:[1.15,9,0],bo:[1.4,10,0],bc:[1.4,10,0],table:[1.2,9,0],win:[1.1,8,0],grave:[1.2,9,0],barrel:[1,9,0],rug:[1.7,10,.3],title:[1.7,16,.1],blk:[1.35,9,0]};
const put0=put,drawnMem=new Map();
put=function(g,c,x,y,s=1){const d=drawnMem.get(c);if(d)put0(g,d,x-9,y-9,s);else put0(g,c,x,y,s)};
S_=function(n,f){if(SP[n])return SP[n];let c=f();if(!c.d)c=fine(c);SP[n]=c;const k=Object.keys(DRAWN).find(q=>n.startsWith(q));if(k){const m=mk(c.width+6*Z,c.height+6*Z);m.d=Z;m.getContext('2d').drawImage(c,3*Z,3*Z);drawnMem.set(c,wobble(m,DRAWN[k][0],DRAWN[k][1],hash(n)%50,DRAWN[k][2]))}return c};
// shapes drawn live: wander off the true edge, a little differently each time the ink is redrawn
let BOIL=0;const calm=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion:reduce)').matches;
const jit=(i,s,a)=>(hsh(i,s,BOIL+3)-.5)*2*a;
// smooth pen drift along a path, never a jagged tear
function rough(g,pts,s,a,close){g.beginPath();const n=pts.length;let D=0;for(let k=0;k<(close?n:n-1);k++){const p=pts[k],q=pts[(k+1)%n],l=hypot(q[0]-p[0],q[1]-p[1])||1,m=max(1,round(l/7)),nx=-(q[1]-p[1])/l,ny=(q[0]-p[0])/l;for(let j=k?1:0;j<=m;j++){const t=j/m,e=(vn((D+l*t)/30,(s%97)+.5,BOIL+3)-.5)*3*a*(close?1:min(1,t*4,(1-t)*4));g.lineTo(lerp(p[0],q[0],t)+nx*e,lerp(p[1],q[1],t)+ny*e)}D+=l}if(close)g.closePath()}
el=function(g,x,y,a,b,c,r=0){g.beginPath();if(a<7||b<5)g.ellipse(x,y,a,b,r,0,TAU);else{const s=round(a*7+b*13)+BOIL*.7,w=min(3.2,(a+b)*.05),cr=cos(r),sr=sin(r);for(let i=0;i<34;i++){const t=i/34*TAU,k=w*(sin(t*2+s)*.5+sin(t*3+s*2.3)*.4+sin(t*5+s*1.7)*.22),u=cos(t)*(a+k),v=sin(t)*(b+k*.9);g.lineTo(x+u*cr-v*sr,y+u*sr+v*cr)}g.closePath()}if(c)fillc(g,c)};
box=function(g,x,y,w,h,r,c){if(max(w,h)<17||min(w,h)<5){g.beginPath();g.rect(x,y,w,h)}else{const q=min(r||0,w/2,h/2)*.7;rough(g,q>1?[[x+q,y],[x+w-q,y],[x+w,y+q],[x+w,y+h-q],[x+w-q,y+h],[x+q,y+h],[x,y+h-q],[x,y+q]]:[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],round(w*3+h*7),min(2.7,max(w,h)*.05+.8),true)}if(c)fillc(g,c)};
line=function(g,c,w,...p){const pts=[];for(let i=0;i<p.length;i+=2)pts.push([p[i],p[i+1]]);let L=0;for(let i=1;i<pts.length;i++)L+=hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(L>20)rough(g,pts,round(L*3),2.2,false);else{g.beginPath();pts.forEach(q=>g.lineTo(q[0],q[1]))}g.strokeStyle=qc(c);g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()};
rr=function(x,y,w,h,r){const q=min(r,w/2,h/2)*.8;rough(C,[[x+q,y],[x+w-q,y],[x+w,y+q],[x+w,y+h-q],[x+w-q,y+h],[x+q,y+h],[x,y+h-q],[x,y+q]],round(x+y*3+w*5+h*7),min(w,h)<22?1.4:3.1,true)};
// raised blocks: three hand-drawn copies of each colour
const blockRaw=blockP;blockP=function(g,X,Y,face,topc,hi){const v=(X/T*3+Y/T*5)%3|0;put(g,S_('blk'+face+topc+v,()=>{const c=mk(18*Z,20*Z),q=c.getContext('2d');c.d=Z;q.setTransform(SC,0,0,SC,0,0);blockRaw(q,3,9,face,topc,hi);return c}),X-3,Y-9)};
