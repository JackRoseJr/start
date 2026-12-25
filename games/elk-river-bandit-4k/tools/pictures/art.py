from game import *
from PIL import Image
import sys,os,io
os.makedirs('/tmp/w/art',exist_ok=True)
CAMJS="""()=>{const st=erb3d.st,r0=st.render;st.render=function(dt,f){const c=window.__cam;if(c){const X=erb3d.now&&erb3d.now.op?erb3d.now.op.x0:erb3d.heroG.children[0]?erb3d.heroG.children[0].position.x:0;this.cam.position.set(X+c[0],c[1],c[2]);this.cam.lookAt(X+c[3],c[4],c[5]);this.cam.fov=c[6];if(c[10])this.cam.rotation.z+=c[10];this.cam.updateProjectionMatrix();f=f.clone();f.set(X+(c[8]||0),c[9]??.5,0);this.lens.blur=c[7]??.9;this.lens.fade=0}return r0.call(this,dt,f)}}"""
class Art(Still):
    def __init__(s,w,h,q): Still.__init__(s,w,h,q);s.load();s.p.evaluate(CAMJS);s.p.add_style_tag(content='#rotate,#gear{display:none!important}');s.E("stopIntroSong();S='title';t=0;0")
    def cam(s,c): s.p.evaluate("c=>{window.__cam=c}",c)
    def shot(s,out,crop=None,size=None,q=92):
        s.p.screenshot(path='/tmp/w/art/_.png');im=Image.open('/tmp/w/art/_.png').convert('RGB')
        if crop: im=im.crop(crop)
        if size: im=im.resize(size,Image.LANCZOS)
        im.save(out,quality=q);print(out,im.size,flush=True)
    def river(s,i,who,objs='[]',free=0,x=1500):
        s.E(f"lastMode='runner';spellActive=false;spellingMode=false;galMode={free};who={who};playMap({i});dist={i}*LEN+{x};P.x=190+{330*free};P.worldX=dist+P.x;base=dist;banner=0;objs={objs};nextX=dist+1e6;0");s.load()
    def hold(s,n=3):
        s.E("window.__sp=objs.map(o=>[o,o.x]);0");s.step(n);s.p.evaluate('()=>{erb3d.dim=0}');s.E("for(const[o,x]of window.__sp)o.x=x;P.alive=true;S='play';flash=0;dflash=0;pops=[];0");s.step(1,1)
def ob(k,x): return "{t:'crate',x:dist+%d,w:OB.%s.w,h:OB.%s.h,sk:'%s'}"%(x,k,k,k)
def en(k,x,y=None): return "{t:'en',k:'%s',x:dist+%d,y:%s,ph:1.1}"%(k,x,y if y is not None else 'G-EN.%s.h'%k)
def coins(x,n=5,h=46): return ",".join("{t:'coin',x:dist+%d,y:G-%d}"%(x+j*38,h+26*(1-((j-(n-1)/2)/((n-1)/2))**2)) for j in range(n))
