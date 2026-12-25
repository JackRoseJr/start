# every map as the player sees it, for the map gallery
from game import *
from PIL import Image
import sys,os
TMP='/tmp/w/_t%d.png'%os.getpid();O='./games/elk-river-bandit-4k/img/maps/';os.makedirs(O,exist_ok=True)
sel=sys.argv[1:]  # r0-59 f0-59 p0-9
L=[]
for a in sel:
    k=a[0];x=a[1:].split('-');L+=[(k,i) for i in range(int(x[0]),int(x[-1])+1)]
g=Still(642,360,'high');g.load();g.E("stopIntroSong();S='title';t=0;0");g.hud(False)
g.E("""window.scene1=(k,i)=>{const A=k==='f'?300:0;lastMode='runner';spellActive=false;spellingMode=false;galMode='rfp'.indexOf(k);who=(i*3)%10;playMap(i);if(k==='p'){S='platformer';const D=plat.platforms.filter(b=>!b.mv&&!b.cr&&b.x>260&&b.x<plat.goal-1100&&!plat.enemies.some(e=>Math.abs(e.x-b.x-b.w/2+20)<190&&(e.kind==='flyer'||e.kind==='hopper'))),dk=D[(i*3)%Math.max(1,D.length)]||plat.platforms.find(b=>!b.mv),X=dk.x+dk.w*.5-plat.w/2;plat.coins=plat.coins.filter(q=>Math.abs(q.x-X-30)>95);
 const near=plat.enemies.filter(e=>e.x>X&&e.x<X+700).length;if(!near){const e=plat.enemies.find(e=>e.x>X+500);if(e){const d=e.x-(X+430);e.x-=d;if(e.a!==undefined)e.a-=d;if(e.b!==undefined)e.b-=d}}plat.x=X;plat.camera=X-245;plat.y=dk.y-plat.h;plat.vy=0;plat.on=true;plat.vx=200;return 0}
 dist=i*LEN+600+(i*733)%4200;P.x=190+(A?330:0);P.worldX=dist+P.x;base=dist;banner=0;const E2=(k==='f'?ENPF:ENP)[i],pick=[...new Set([E2[0],E2[Math.min(E2.length-1,3+i%3)],E2[(i*5+1)%E2.length]])].slice(0,2),q=(k==='f'?OBF:OBC)[(i*5)%12];objs=[];
 objs.push({t:'crate',x:dist+430+A,w:OB[q].w,h:OB[q].h,sk:q});if(i%3===1)objs.push({t:'gap',x:dist+560+A,w:120});for(let c=0;c<4;c++)objs.push({t:'coin',x:dist+290+A+c*30,y:G-46-Math.sin(c/3*Math.PI)*26});
 pick.forEach((n,j)=>{const e=EN[n];objs.push({t:'en',k:n,x:dist+(i%3===1?705:640)+A+j*135,y:e.y0!==undefined?Math.max(e.y0,G-96):G-e.h,ph:1.1+j})});nextX=dist+1e6;_p=nextX;return 0}""")
for k,i in L:
    t=time.time()
    try:
        g.E(f"window.scene1('{k}',{i})");g.load();g.E("window.__sp=[...objs.map(o=>[o,o.x])];0")
        g.step(3);g.p.evaluate("()=>{erb3d.dim=0;erb3d.st.lens.fade=0}")
        g.E("for(const[o,x]of window.__sp)o.x=x;P.alive=true;if(S!=='play'&&S!=='platformer')S=galMode===2?'platformer':'play';flash=0;dflash=0;pops=[];shake=0;0");g.p.evaluate("()=>{erb3d.dim=0}");g.step(1,1)
        g.p.screenshot(path=TMP);Image.open(TMP).convert('RGB').resize((428,240),Image.LANCZOS).save(O+f'{k}{i+1}.webp',quality=80,method=6);print(k,i,round(time.time()-t,1),g.E('S'),flush=True)
    except Exception as e: print('FAIL',k,i,str(e)[:300],flush=True)
print([l for l in g.problems() if 'GPU' not in l[1]][:6]);g.close()
