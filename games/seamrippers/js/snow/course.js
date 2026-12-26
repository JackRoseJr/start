// A slope is a centre line that winds downhill, with a width, a shape across it, and things built on it.
// Everything asks this file how high the snow is, so what you see and what you ride are the same thing.
// s is distance down the course, d is distance to the right of the centre line.
import * as THREE from 'three';
const V=THREE.Vector3; const clamp=(x,a,b)=>x<a?a:x>b?b:x, sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x);}, mix=(a,b,k)=>a+(b-a)*k;
const hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296;};
export const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return mix(mix(hash(i,j),hash(i+1,j),a),mix(hash(i,j+1),hash(i+1,j+1),a),b)*2-1;};
const fbm=(x,y)=>noise(x,y)*.55+noise(x*2.1+7,y*2.1)*.28+noise(x*4.3,y*4.3+3)*.17;
// what the ground does beside the piste: [bank height, slope beyond, roughness, how much bare rock, bank width]
const SIDE={ v:[4.6,.5,3,.15,15], o:[.9,.06,1.6,0,14], f:[2,.2,1.8,0,14], c:[15,1.5,5,1,11], w:[9,.7,4,.6,12], l:[-1.2,-.75,3,.5,9], s:[.15,.03,.2,0,8], t:[7,4,1,1,5], b:[.5,-.35,1.2,.1,8],
  g:[1.6,.14,1.3,0,14,4.2], h:[8.5,.8,2.6,.25,11,1.6], u:[6.4,.1,.15,0,5.5,4.6], q:[-1.2,-.9,1.2,.1,7,.7], k:[.14,.03,.15,0,1.4,.7] };
const LIM={t:1.1};
const DS=2;
export class Course{
  constructor(def){ this.def=def; this.seed=def.seed||1; const segs=def.segs; let L=0; for(const g of segs)L+=g[0]; this.L=L; this.a0=-90; this.b0=L+170; const n=this.n=Math.ceil((this.b0-this.a0)/DS)+1; for(const k of ['X','Z','Y','A','K','W','G','P'])this[k]=new Float64Array(n); this.Sd=[0,1].map(()=>Array.from({length:6},()=>new Float32Array(n))); this.street=!!def.street; const sv=(t,k)=>k<5?SIDE[t][k]:SIDE[t][5]??LIM[t]??99;
    // spread each stretch out smoothly, so bends tighten and open instead of snapping
    const at=s=>{ let q=0; for(const g of segs){ if(s<q+g[0])return [g,(s-q)/g[0],q]; q+=g[0]; } return [segs[segs.length-1],1,q]; };
    const typ=g=>{ const t=g[4]||'v'; return t.length>1?[t[0],t[1]]:[t,t]; }; const Kr=new Float64Array(n),Gr=new Float64Array(n),Wr=new Float64Array(n);
    for(let i=0;i<n;i++){ const s=this.a0+i*DS; if(s<0){Kr[i]=0;Gr[i]=def.startG??.12;Wr[i]=segs[0][3];for(let k=0;k<6;k++)for(const e of [0,1])this.Sd[e][k][i]=sv(typ(segs[0])[e],k);continue;} if(s>L){Kr[i]=0;Gr[i]=mix(.12,-.05,sm((s-L)/90));Wr[i]=segs[segs.length-1][3];for(let k=0;k<6;k++)for(const e of [0,1])this.Sd[e][k][i]=sv(def.end||(def.street?'k':'f'),k);continue;} const [g,t]=at(s); const turn=g[1]*Math.PI/180; Kr[i]=turn/g[0]*(1-Math.cos(t*Math.PI*2)); Gr[i]=Math.tan(g[2]*Math.PI/180); Wr[i]=g[3]; const y=typ(g); for(let k=0;k<6;k++)for(const e of [0,1])this.Sd[e][k][i]=sv(y[e],k); }
    const blur=(a,r,out)=>{ let q=0; const p=new Float64Array(n+1); for(let i=0;i<n;i++)p[i+1]=p[i]+a[i]; for(let i=0;i<n;i++){const x=Math.max(0,i-r),y=Math.min(n,i+r+1);out[i]=(p[y]-p[x])/(y-x);} return out; };
    blur(Kr,2,this.K); blur(blur(Gr,9,new Float64Array(n)),6,this.G); blur(blur(Wr,9,new Float64Array(n)),6,this.W); for(const e of [0,1])for(let k=0;k<6;k++){const o=new Float64Array(n);blur(blur(this.Sd[e][k],10,o),6,this.Sd[e][k]);}
    let x=0,z=0,a=0,y=0; const i0=Math.round(-this.a0/DS); // walk both ways from the start line
    for(let i=i0;i<n;i++){ this.X[i]=x;this.Z[i]=z;this.A[i]=a;this.Y[i]=y; const am=a+this.K[i]*DS/2; x+=Math.sin(am)*DS;z+=Math.cos(am)*DS;a+=this.K[i]*DS;y-=this.G[i]*DS; } x=0;z=0;y=0; for(let i=i0-1;i>=0;i--){ z-=DS;y+=this.G[i]*DS;this.X[i]=0;this.Z[i]=z;this.A[i]=0;this.Y[i]=y; }
    // things on the snow
    this.f=[];this.rails=[];this.obs=[];this.ice=[];this.pw=new Map(); const R=[]; for(const q of def.feats||[]){ const [k,s,...r]=q; if(k==='kick')this.f.push({k,s0:s-(r[2]||9),s,d:r[0]||0,w:r[1]||6,len:r[2]||9,h:r[3]||2,e:s+1.2}); else if(k==='roll')this.f.push({k,s0:s,s,d:r[0]||0,w:r[1]||30,len:r[2]||16,h:r[3]||1.6,e:s+(r[2]||16)}); else if(k==='table')this.f.push({k,s0:s,s,d:r[0]||0,w:r[1]||8,len:r[2]||9,top:r[3]||10,h:r[4]||2.2,e:s+(r[2]||9)*2+(r[3]||10)}); else if(k==='mogul')this.f.push({k,s0:s,s,d:0,w:99,len:r[0]||60,h:r[1]||.6,e:s+(r[0]||60)}); else if(k==='drop'){ const h=r[0]||5; const i=Math.round((s-this.a0)/DS); for(let j=i;j<n;j++)this.Y[j]-=h; (this.drops||(this.drops=[])).push({s,h}); } else if(k==='pipe')this.f.push({k,s0:s,s,len:r[0]||200,R:r[1]||6.5,fl:r[2]||3.4,e:s+(r[0]||200)}); else if(k==='ice')this.ice.push({s0:s,e:s+(r[0]||40),d:r[1]||0,w:r[2]||99}); else if(k==='lip')this.f.push({k,s0:s,s,d:r[0]||0,w:r[1]||10,len:r[2]||24,h:r[3]||3,sd:Math.sign(r[0]||1),e:s+(r[2]||24)}); else R.push(q); }
    this.bk=new Map(); for(const f of this.f)for(let i=Math.floor(f.s0/20);i<=Math.floor(f.e/20);i++){const l=this.bk.get(i)||[];l.push(f);this.bk.set(i,l);}
    for(const [k,s,...r] of R){ if(k==='rail'||k==='log'||k==='box'){ const [d=0,len=16,h=.8,d1=d,h1=h]=r; const N=Math.max(2,Math.ceil(len/3)); const pts=[]; for(let i=0;i<=N;i++){const t=i/N,q=s+len*t,dd=mix(d,d1,t);const p=this.pos(q,dd);p.y+=mix(h,h1,t);pts.push(p);} this.rails.push({k:k==='log'?'wood':k==='box'?'plastic':'metal',t:k,pts,s0:s,s1:s+len}); }
      else if(k==='rock'||k==='tree'||k==='man'||k==='stump')this.obs.push({k,s,d:r[0]||0,r:r[1]||(k==='tree'?.55:k==='man'?.8:1.2),h:k==='tree'?20:k==='man'?2.2:(r[1]||1.2)*1.1}); }
    this.ob=new Map(); this.reindex(); this.line=null; this.gates=(def.gates||[]).map(([s,d])=>({s,d})); }
  reindex(){ this.ob.clear(); for(const o of this.obs){const i=Math.floor(o.s/10);const l=this.ob.get(i)||[];l.push(o);this.ob.set(i,l);} }
  ix(s){ const q=clamp((s-this.a0)/DS,0,this.n-1.001),i=q|0; return [i,q-i]; }
  lerp(a,s){ const [i,t]=this.ix(s); return a[i]+(a[i+1]-a[i])*t; }
  width(s){ return this.lerp(this.W,s); }
  heading(s){ return this.lerp(this.A,s); }
  ledge(s,d){ return this.lerp(this.Sd[d>0?1:0][0],s)<-.25; }
  lim(s,d){ return this.lerp(this.Sd[d>0?1:0][5],s); }
  curve(s){ return this.lerp(this.K,s); }
  // where a point is along and across the course
  locate(x,z,hint){ let s=hint; if(s===undefined){ let b=1e18; for(let i=0;i<this.n;i+=5){const q=(this.X[i]-x)**2+(this.Z[i]-z)**2;if(q<b){b=q;s=this.a0+i*DS;}} } let d=0; for(let it=0;it<5;it++){ const [i,t]=this.ix(s),a=this.A[i]+(this.A[i+1]-this.A[i])*t,sn=Math.sin(a),cs=Math.cos(a),dx=x-(this.X[i]+(this.X[i+1]-this.X[i])*t),dz=z-(this.Z[i]+(this.Z[i+1]-this.Z[i])*t); const al=dx*sn+dz*cs; d=-dx*cs+dz*sn; const q=al/Math.max(.35,1+this.K[i]*d); s=clamp(s+q,this.a0,this.b0-DS); if(Math.abs(q)<.004)break; } this.d=d; return s; }
  xz(s,d,o=new V()){ const [i,t]=this.ix(s),a=this.A[i]+(this.A[i+1]-this.A[i])*t; o.x=this.X[i]+(this.X[i+1]-this.X[i])*t-Math.cos(a)*d; o.z=this.Z[i]+(this.Z[i+1]-this.Z[i])*t+Math.sin(a)*d; return o; }
  pos(s,d,o){ o=this.xz(s,d,o); o.y=this.H(s,d); return o; }
  pipeAt(s){ const l=this.bk.get(Math.floor(s/20)); if(l)for(const f of l)if(f.k==='pipe'&&s>=f.s0&&s<=f.e)return f; return null; }
  H(s,d){ const [i,t]=this.ix(s),L=(a)=>a[i]+(a[i+1]-a[i])*t; let y=L(this.Y); const w=L(this.W),k=L(this.K),ad=Math.abs(d),S=this.Sd[d>0?1:0],e=ad-w; const sd=this.seed;
    // a banked bend, a slight hollow, and small rolls in the snow
    const inn=clamp(1-Math.max(0,e)/16,0,1); let c=clamp(k*d*15,-3.4,3.4)*(inn+(1-inn)*.35)+.22*(ad/w)**2*inn+(this.street?noise(s*.03+sd,d*.04)*.16*inn:noise(s*.045+sd,d*.06)*.30*inn+noise(s*.19,d*.17+sd)*.05);
    if(e>0){ const bw=S[4][i],q=sm(e/bw); c+=S[0][i]*q+Math.max(0,e-bw*.45)*S[1][i]*(1-.5*sm((e-30)/60))+fbm(s*.034+sd*3,d*.034)*S[2][i]*Math.min(1,e/14)*1.5; const rk=S[3][i]; if(rk>.05&&e>2)c+=rk*(Math.abs(noise(s*.11,d*.13+9))*2.6+Math.abs(noise(s*.31,d*.27))*.8)*Math.min(1,(e-2)/6); }
    const l=this.bk.get(Math.floor(s/20)); if(l)for(const f of l){ if(s<f.s0||s>f.e)continue;
      if(f.k==='pipe'){ const u=sm((s-f.s0)/14)*sm((f.e-s)/14); const x=ad-f.fl; let h=0; if(x>0){ if(x<f.R*.965)h=f.R-Math.sqrt(f.R*f.R-x*x); else h=f.R-Math.sqrt(f.R*f.R*(1-.965*.965))+Math.min(.12,(x-f.R*.965)*.05); } const top=f.R*.738; c=mix(c,Math.min(h,top+.12)+(ad>f.fl+f.R+7?c*.6:0),u); continue; }
      if(f.k==='mogul'){ const u=sm((s-f.s0)/12)*sm((f.e-s)/12)*inn; c+=f.h*u*(.5+.5*Math.sin(s*.72)*Math.cos(d*.8+Math.floor(s/8.7)*1.6)); continue; }
      const x=Math.abs(d-f.d),lat=f.k==='roll'?sm((f.w/2-x)/3):clamp((f.w/2-x)/.45,0,1); if(lat<=0)continue;
      if(f.k==='kick'){ const t=(s-f.s0)/f.len; c+=lat*(t<=1?f.h*Math.pow(t,1.75):f.h*Math.max(0,1-(s-f.s)/.35)); }
      else if(f.k==='roll'){ const t=(s-f.s0)/f.len; c+=lat*f.h*.5*(1-Math.cos(t*Math.PI*2)); }
      else if(f.k==='table'){ const a=s-f.s0; c+=lat*f.h*(a<f.len?Math.pow(a/f.len,1.6):a<f.len+f.top?1:1-sm((a-f.len-f.top)/f.len)); }
      else if(f.k==='lip'){ const t=(s-f.s0)/f.len,q=clamp((d-f.d)*f.sd/f.w+.5,0,1); c+=f.h*Math.sin(t*Math.PI)**1.2*Math.pow(q,1.9)*sm((1.35-((d-f.d)*f.sd/f.w+.5))/.3); } }
    return y+c; }
  normal(s,d,o=new V(),e=.35){ const k=this.curve(s),m=Math.max(.35,1+k*d); const gs=(this.H(s+e,d)-this.H(s-e,d))/(2*e*m),gd=(this.H(s,d+e)-this.H(s,d-e))/(2*e); const a=this.heading(s),sn=Math.sin(a),cs=Math.cos(a); o.set(-gs*sn+gd*cs,1,-gs*cs-gd*sn); return o.normalize(); }
  // how the snow holds: [grip, drag, kind]
  surf(s,d){ for(const q of this.ice)if(s>q.s0&&s<q.e&&Math.abs(d-q.d)<q.w/2)return ICE; const e=Math.abs(d)-this.width(s); if(this.street)return e>1&&this.lerp(this.Sd[d>0?1:0][5],s)<4.4&&this.lerp(this.Sd[d>0?1:0][0],s)<4?GRASS:ROAD; return e>1.5?DEEP:PISTE; }
  // straight lines through the air, used by tumbling plush, loose boards and the camera
  ray(ox,oy,oz,dx,dy,dz,max,out){ out=out||{n:new V(),p:new V()}; let s=this.locate(ox,oz,this.lh),d=this.d; if(Math.abs(d)>400||!isFinite(s)){s=this.locate(ox,oz);d=this.d;} this.lh=s; let g=oy-this.H(s,d); if(g<0){ if(g<-1.2||dy>0)return null; } if(Math.abs(dx)+Math.abs(dz)<1e-5){ if(dy>0||g>max)return null; out.t=Math.max(0,g); } else { const st=Math.min(.7,max/3),N=Math.ceil(max/st); let a=0,hit=-1,ps=s; for(let i=1;i<=N;i++){ const t=Math.min(max,i*st); ps=this.locate(ox+dx*t,oz+dz*t,ps); const q=oy+dy*t-this.H(ps,this.d); if(q<0){hit=t;break;} a=t; } if(hit<0)return null; let b=hit; for(let i=0;i<6;i++){ const m=(a+b)/2; ps=this.locate(ox+dx*m,oz+dz*m,ps); if(oy+dy*m-this.H(ps,this.d)<0)b=m;else a=m; } out.t=a; s=ps;d=this.d; } this.normal(s,d,out.n); out.p.set(ox+dx*out.t,oy+dy*out.t,oz+dz*out.t); out.m=0;out.s=0;out.pc=-1; return out; }
  // the quick way down: cut to the inside of each bend
  best(s){ const Gt=this.gates; if(Gt.length){ let i=0; while(i<Gt.length&&Gt[i].s<s)i++; const a=Gt[i-1]||{s:0,d:0},b=Gt[i]||{s:this.L,d:0}; const t=clamp((s-a.s)/Math.max(1,b.s-a.s),0,1); return mix(a.d,b.d,sm(t)); } if(!this.line){ const n=this.n,a=new Float64Array(n),b=new Float64Array(n); for(let i=0;i<n;i++)a[i]=clamp(-this.K[i]*this.W[i]*62,-.62,.62)*this.W[i]; for(let r=0;r<2;r++){ const p=[0]; for(let i=0;i<n;i++)p.push(p[i]+a[i]); for(let i=0;i<n;i++){const x=Math.max(0,i-9),y=Math.min(n,i+10);b[i]=(p[y]-p[x])/(y-x);} a.set(b); } this.line=a; } return this.lerp(this.line,s); }
  get drop(){ return this.H(0,0)-this.H(this.L,0); }
  facts(){ let g=0; for(let i=0;i<this.n;i++){const s=this.a0+i*DS;if(s>0&&s<this.L)g=Math.max(g,this.G[i]);} return {len:Math.round(this.L),avg:Math.atan(this.drop/this.L)*57.3,max:Math.atan(g)*57.3}; }
}
export const PISTE=[1,0,'piste'],DEEP=[.86,.55,'deep'],ICE=[.34,-.25,'ice'],ROAD=[1.26,0,'road'],GRASS=[.95,.5,'grass'];
