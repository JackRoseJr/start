/** "Walk there for me": finds a way along the pavements and steers you, still in real time, still tiring, stopping the moment you take over. */
export class AutoWalk{
  constructor(g){this.g=g;this.path=null;}
  get on(){return !!this.path;}
  /** Which street a point is on: {v, g, k} = vertical or horizontal line g, block k along it. */
  street(p){const c=this.g.city,q=v=>Math.round((v+1000)/125),b=v=>Math.max(0,Math.min(15,Math.floor((v+1000)/125))),gx=q(p.x),gz=q(p.z),dx=Math.abs(p.x-(gx-8)*125),dz=Math.abs(p.z-(gz-8)*125),L=[];
    if(gx>=0&&gx<=16&&c.rv[gx][b(p.z)])L.push({d:dx,v:true,g:gx,k:b(p.z)});if(gz>=0&&gz<=16&&c.rh[gz][b(p.x)])L.push({d:dz,v:false,g:gz,k:b(p.x)});L.sort((a,b)=>a.d-b.d);return L[0]||null;}
  edge(gx,gz,v){const c=this.g.city;return v?gz>=0&&gz<16&&!!c.rv[gx][gz]&&(gz!==c.band||c.bridges.includes((gx-8)*125)):gx>=0&&gx<16&&!!c.rh[gz][gx];}
  go(t){
    const g=this.g,p=g.player.pos,a=this.street(p),b=this.street(t);if(!a||!b||g.inside||g.ride)return false;
    const id=(x,z)=>x*17+z,W=l=>(l-8)*125,ends=s=>s.v?[[s.g,s.k],[s.g,s.k+1]]:[[s.k,s.g],[s.k+1,s.g]],D=new Float64Array(289).fill(1e9),F=new Int16Array(289).fill(-1),Q=[];
    const same=a.v===b.v&&a.g===b.g&&a.k===b.k,ok=(s,i)=>!(s.v&&s.k===this.g.city.band&&!this.g.city.bridges.includes(W(s.g)))||i===((a.v?p.z:0)>0?1:0);
    if(!same){ends(a).forEach(([x,z],i)=>{if(!ok(a,i))return;D[id(x,z)]=Math.abs(W(x)-p.x)+Math.abs(W(z)-p.z);Q.push(id(x,z));});
      while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(D[Q[i]]<D[Q[m]])m=i;const u=Q.splice(m,1)[0],x=Math.floor(u/17),z=u%17;for(const [nx,nz,e] of [[x+1,z,this.edge(x,z,false)],[x-1,z,this.edge(x-1,z,false)],[x,z+1,this.edge(x,z,true)],[x,z-1,this.edge(x,z-1,true)]]){if(!e||nx<0||nz<0||nx>16||nz>16)continue;const n=id(nx,nz),d=D[u]+125;if(d<D[n]-.1){D[n]=d;F[n]=u;Q.push(n);}}}
      let best=-1,bd=1e9;for(const [x,z] of ends(b)){const d=D[id(x,z)]+Math.abs(W(x)-t.x)+Math.abs(W(z)-t.z);if(d<bd){bd=d;best=id(x,z);}}if(best<0||bd>=1e9)return false;
      const N=[];for(let u=best;u>=0;u=F[u])N.unshift([Math.floor(u/17),u%17]);const sx=(b.v?Math.sign(t.x-W(b.g)):Math.sign(p.x-W(N[0][0])))||1,sz=(b.v?Math.sign(p.z-W(N[0][1])):Math.sign(t.z-W(b.g)))||1;
      this.path=N.map(([x,z])=>({x:W(x)+6.55*sx,z:W(z)+6.55*sz}));{const n0=N[0],mx=Math.sign(p.x-W(a.g))||1,mz=Math.sign(p.z-W(a.g))||1;this.path.unshift(a.v?{x:W(a.g)+6.55*mx,z:W(n0[1])+6.55*(Math.sign(p.z-W(n0[1]))||1)}:{x:W(n0[0])+6.55*(Math.sign(p.x-W(n0[0]))||1),z:W(a.g)+6.55*mz});}
      this.path.push({x:b.v?W(b.g)+6.55*sx:t.x,z:b.v?t.z:W(b.g)+6.55*sz});
    }else this.path=[];
    this.path.push({x:t.x,z:t.z});this.t=t;this.i=0;this.stuck=0;this.side=0;this.last=1e9;this.name=t.name;this.r=t.r||2;return true;
  }
  stop(){this.path=null;}
  /** Direction to walk this frame, or null when finished. */
  steer(dt){
    const p=this.g.player.pos,P=this.path;if(!P)return null;let w=P[this.i],dx=w.x-p.x,dz=w.z-p.z,d=Math.hypot(dx,dz);const end=this.i===P.length-1;
    if(d<(end?this.r:1.6)){if(end){this.stop();return null;}this.i++;this.last=1e9;return this.steer(dt);}
    this.stuck+=dt;if(d<this.last-.35){this.last=d;this.stuck=0;}
    if(this.stuck>.7){this.stuck=0;this.last=d+2;this.side=(this.side>0?-1:1)*1.1;this.tries=(this.tries||0)+1;if(this.tries>14){this.tries=0;this.stop();return {fail:true,x:0,z:0};}}
    dx/=d;dz/=d;if(this.side){const s=Math.sign(this.side);this.side-=s*dt;if(Math.sign(this.side)!==s)this.side=0;const c=.35;return {x:dx*c-dz*s*.94,z:dz*c+dx*s*.94};}
    return {x:dx,z:dz};
  }
}
