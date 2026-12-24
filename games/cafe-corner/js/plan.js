// The floor plan, in metres. x runs right, z runs toward the street on the south side. Shared by the rules and the picture.
export const ROOM={x0:-8,x1:5.55,z0:-2.15,z1:4.9,h:3.3};
export const COUNTER=.92;
export const STAND={espresso:{x:-5.125},oven:{x:-3.5625},kettle:{x:-2},blender:{x:-.4375},grill:{x:1.125},coldbrew:{x:2.6875},waffle:{z:-.45},freezer:{z:.8},soup:{z:2.05},juicer:{z:3.3}};
for(const k in STAND){const s=STAND[k];s.id=k;s.side=s.z!==undefined;if(s.side){s.x=5.24;s.at=[4.48,s.z];s.face=Math.PI/2;}else{s.z=-1.85;s.at=[s.x,-1.10];s.face=Math.PI;}}
const TX=[-3.75,-1.8125,.125,2.0625],TZ=[.35,2.05,3.75];
export const TABLES=[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[3,0],[3,1],[0,2],[1,2],[2,2],[3,2]].map(([a,b],id)=>({id,x:TX[a],z:TZ[b]}));
export const SEAT={dz:-.60,palx:-.60};           // the guest sits north of the table, a friend sits west of it
export const DOOR={x:-8,z:2,in:[-7.3,2],out:[-9.1,2]};
export const BIN={x:4.28,z:-1.92,at:[4.28,-1.38],face:Math.PI};
export const HOMES={player:[[-.45,-.62]],barista:[[-4.34,-1.12],[-1.2,-1.12]],chef:[[-2.8,-1.12],[1.9,-1.12]],waiter:[[-2.8,-.72],[1.05,1.22],[3.25,1.35]],runner:[[3.35,-.75],[3.3,2.75]],busser:[[-5.25,4.35],[3.2,.4]],host:[[-6.15,2.95]],musician:[[3.95,4.25]]};
export const QUEUE=i=>[-5.55-i*.52,3.42+(i%2)*.10];
// solid things: [x0,z0,x1,z1]. Some only exist once they have been bought.
export function solids(s){
  const o=[[-5.95,-2.2,4.05,-1.44],[4.84,-1.1,5.6,4],[-8,-1.8,-7.5,.95],[4.05,-2.2,4.5,-1.70]];
  for(const t of TABLES.slice(0,s.tables)){o.push([t.x-.33,t.z-.33,t.x+.33,t.z+.33],[t.x-.21,t.z-.86,t.x+.21,t.z-.42],[t.x-.86,t.z-.21,t.x-.42,t.z+.21]);}
  const d=new Set(s.decor);
  if(d.has('fireplace'))o.push([-7.85,-2.2,-6.15,-1.45]);
  if(d.has('aquarium'))o.push([-6.15,-.30,-4.95,.24]);
  if(d.has('bookshelf'))o.push([4.5,-2.2,5.55,-1.82]);
  if(d.has('coatrack'))o.push([-7.95,.95,-7.45,1.35]);
  if(d.has('jukebox'))o.push([-8,4.0,-7.3,4.9]);
  o.push([-7.15,-1.0,-6.28,0.02],[-7.5,.2,-6.98,.72]);if(d.has('plants'))o.push([4.90,4.2,5.55,4.9],[-8,2.75,-7.35,3.3]);
  if(d.has('cat'))o.push([-6.15,-1.40,-5.55,-.75]);
  if(s.staff.musician&&s.staff.musician.count)o.push([3.7,4.0,4.2,4.5]);
  return o;
}
