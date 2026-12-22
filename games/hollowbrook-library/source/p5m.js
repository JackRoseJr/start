/* ================= PART 5M: INDIVIDUAL BOOKS ON EVERY WORLD-LIBRARY SHELF =================
   Hover a spine to see which book it is; E takes a copy, R reads it, Shift+E browses the whole stack.
   Produced by Jack Orville Rose Jr. Square edges only. */
let shiftE=false;document.addEventListener('keydown',e=>{shiftE=e.shiftKey},true);
const ZLC={};
function zoneList(f,k){const key=f.li+':'+k;if(ZLC[key])return ZLC[key];return ZLC[key]=works.filter(w=>wzone(f,w)===k).sort((a,b)=>a.call<b.call?-1:1)}

function shelfSlot(h){const rows=SPR[h.sk];if(!rows||!h.pt)return null;const f=FLR[P.floor];if(!f||f.li===undefined)return null;
 const c=Math.cos(h.sry),s=Math.sin(h.sry),dx=h.pt.x-h.sx,dz=h.pt.z-h.sz;const lx=dx*c-dz*s;const pw=h.sw-.1,ly=h.pt.y-h.sy-.05;if(ly<0||ly>h.sh-.1||Math.abs(lx)>pw/2)return null;
 const ux=(lx+pw/2)/2,tu=Math.floor(ux),tv=Math.floor(ly/2),px=(ux-tu)*512,yv=(1-(ly/2-tv))*512,row=Math.min(3,Math.floor(yv/128)),base=row*128+122;
 const L=rows[row];let j=-1;for(let i=0;i<L.length;i++){const q=L[i];if(px>=q[0]&&px<=q[0]+q[1]&&yv<=base&&yv>=base-q[2]){j=i;break}}if(j<0)return null;
 const q=L[j],list=zoneList(f,h.k);if(!list.length)return null;const w=list[(h.k*131+row*29+j*7+tu*13+tv*5)%list.length];
 const cx=(tu+(q[0]+q[1]/2)/512)*2-pw/2,cy=(tv+(1-(base-q[2]/2)/512))*2+h.sy+.05,nz=h.sd/2+.03;
 return{w,row,j,pos:[h.sx+cx*c+Math.sin(h.sry)*nz,cy,h.sz-cx*s+Math.cos(h.sry)*nz],bw:q[1]/512*2,bh:q[2]/512*2,ry:h.sry}}
const _ep5=extraPrompt;extraPrompt=function(h){
 if(h.type!=='wshelf'||!h.sk){hoverBox.rotation.y=0;return _ep5(h)}
 const sl=shelfSlot(h);h.sb=sl;
 if(!sl){hoverBox.visible=false;hoverBox.rotation.y=0;return'<kbd>E</kbd>Browse this stack<small>Aim at a book spine to pick one</small>'}
 hoverBox.position.set(sl.pos[0],sl.pos[1],sl.pos[2]);hoverBox.rotation.y=sl.ry;hoverBox.scale.set(sl.bw+.01,sl.bh+.01,.05);hoverBox.visible=true;
 const w=sl.w,av=w.copies.filter(c=>B.st[c]===0).length;
 return`<kbd>E</kbd>Take <kbd>R</kbd>Read — “${esc(w.title)}”<small>${esc(w.author)} · ${esc(w.call)} · ${av?av+' cop'+(av>1?'ies':'y')+' available':'all copies are out'}</small><small><kbd>Shift</kbd>+<kbd>E</kbd> browse this stack</small>`};
const _ei5=extraInteract;extraInteract=function(h){
 if(h&&h.type==='wshelf'&&h.sb&&!shiftE){const w=h.sb.w,id=bestCopy(w);if(id<0){toast('Every copy of “'+w.title+'” is checked out.',3);return true}take(id);S2.shelfTake=(S2.shelfTake||0)+1;return true}
 return _ei5(h)};
const _rh5=readHover;readHover=function(){if(!panelKind&&hover&&hover.type==='wshelf'&&hover.sb){audio();const w=hover.sb.w,id=bestCopy(w);S2.shelfRead=(S2.shelfRead||0)+1;openReader(id>=0?id:w.copies[0],id>=0);return}return _rh5()};
['Hover any world-library book spine to see its title, author and call number','Spine highlight box that matches the real shelf','Take a copy straight off a world-library shelf (E)','Read a book from a shelf without taking it (R)','Shift+E still opens the whole stack list','Copies-available count shown while hovering a shelf'].forEach(G5);
AA('Browser','Take a book straight off a world-library shelf',()=>(S2.shelfTake||0)>=1);AA('Shelf reader','Read 10 books from world-library shelves',()=>(S2.shelfRead||0)>=10);
