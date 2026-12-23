// Version 5. Real blades for the tufts, then five new kinds of place: indoors, long ago, on the move, storybook and other worlds.
{const blades=(seed,n,h,spread,wide,uv=[1766/ATW,1284/ATH])=>{const R=rng(seed),b=new Builder;for(let i=0;i<n;i++){const a=R()*TAU,rr=Math.sqrt(R())*spread,x0=Math.cos(a)*rr,z0=Math.sin(a)*rr,q=a+(R()-.5)*1.8,H=h*(.5+.6*R())*(1-.35*rr/spread),bend=H*(.18+.5*R()),W=wide*(.7+.6*R()),hu=R(),sx=-Math.sin(q),sz=Math.cos(q);let pr=null;for(let k=0;k<=4;k++){const t=k/4,x=x0+Math.cos(q)*bend*t*t,z=z0+Math.sin(q)*bend*t*t,y=H*t*(1-.16*t),w=W*(1-Math.pow(t,1.7)*.96),ao=lerp(.42,1.12,t),s=t*t*.9,N=[Math.cos(q)*.5,1,Math.sin(q)*.5];const c=[b.v(x+sx*w,y,z+sz*w,N[0]+sx*.4,N[1],N[2]+sz*.4,...uv,ao,s,0,hu),b.v(x-sx*w,y,z-sz*w,N[0]-sx*.4,N[1],N[2]-sz*.4,...uv,ao,s,0,hu)];if(pr)b.i.push(pr[0],pr[1],c[1],pr[0],c[1],c[0]);pr=c}}return b.build()};
GEO.tuft=shape('tuft',()=>blades(4,30,.30,.13,.0075));GEO.grass=shape('grass',()=>blades(904,34,.42,.16,.0085));}
// dry country wears dry grass
for(const k of['savanna','steppe','saguaro','badlands','highway','baobabs','olives','ghost','arches','pyramids','canyon','oasis'])if(WORLDS[k]){WORLDS[k].gold=1;WORLDS[k].lawn={h:.26,c:[.090,.062,.022],t:[.42,.32,.12]}}
for(const k of['tundra','moor','storm'])if(WORLDS[k])WORLDS[k].lawn={h:.24,c:[.045,.050,.016],t:[.24,.23,.075]};
for(const k of['burnt','drowned','bayou'])if(WORLDS[k])WORLDS[k].lawn=0;
if(WORLDS.canola)WORLDS.canola.lawn={h:.62,c:[.05,.095,.016],t:[.78,.60,.03]};
