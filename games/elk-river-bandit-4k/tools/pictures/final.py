from art import *
import base64
A='./games/elk-river-bandit-4k/art/';os.makedirs(A,exist_ok=True)
W=sys.argv[1]
LOGO="""(lines,sz,badge)=>{const c=document.createElement('canvas');c.width=sz*7.6;c.height=sz*(lines.length*.86+.5);const x=c.getContext('2d');const FF='"'+[...document.fonts].map(f=>f.family.replace(/["']/g,'')).find(f=>/bandit|sofia|display|erb/i.test(f))+'",sans-serif';x.font='800 '+sz+'px '+FF;x.textAlign='center';x.lineJoin='round';x.letterSpacing=(sz*.03)+'px';
 lines.forEach((T,i)=>{const cx=c.width/2,y=sz*(.95+i*.86),g=x.createLinearGradient(0,y-sz*.72,0,y);g.addColorStop(0,'#fff6d2');g.addColorStop(.38,'#f3c65a');g.addColorStop(.52,'#b8761f');g.addColorStop(.60,'#e0a23a');g.addColorStop(1,'#ffdf8a');x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=sz*.22;x.shadowOffsetY=sz*.05;x.lineWidth=sz*.13;x.strokeStyle='#1c0f08';x.strokeText(T,cx,y);x.shadowColor='transparent';x.shadowOffsetY=0;x.lineWidth=sz*.05;x.strokeStyle='#6a3d12';x.strokeText(T,cx,y);x.fillStyle=g;x.fillText(T,cx,y);
  if(i===lines.length-1&&badge){const w=x.measureText(T).width,bx=cx+w/2+sz*.12,bw=sz*.58,bh=sz*.38,by=y-sz*.68;x.fillStyle='#1c0f08';x.beginPath();x.roundRect(bx-3,by-3,bw+6,bh+6,sz*.1);x.fill();x.fillStyle=g;x.beginPath();x.roundRect(bx,by,bw,bh,sz*.08);x.fill();x.fillStyle='#1c0f08';x.save();x.font='800 '+sz*.38+'px '+FF;x.letterSpacing='0px';x.textBaseline='middle';x.fillText('4K',bx+bw/2,by+bh/2+sz*.03);x.restore()}});return[FF,c.toDataURL()]}"""
def logo(g,lines,sz,out,badge=1):
    f,d=g.p.evaluate("async a=>{await document.fonts.ready;return ("+LOGO+")(...a)}",[lines,sz,badge]);im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])));im=im.crop(im.getbbox());im.save(out);print(f,im.size,flush=True)
if W=='cover':
    g=Art(900,1350,'high');g.hud(False);logo(g,['ELK RIVER','BANDIT'],300,'/tmp/w/art/logo2.png');logo(g,['ELK RIVER BANDIT'],220,'/tmp/w/art/logo1.png')
    g.river(0,0,'[]',x=1640);g.cam([2.05,.42,2.15,-.02,1.10,-.35,46,.8,.05,.5]);g.hold();g.shot('/tmp/w/art/cover.png')
if W=='hero':
    g=Art(1920,880,'high');g.hud(False);g.river(0,0,'[]',x=1640);g.cam([2.25,.45,2.0,-1.0,.80,-.5,40,.8,0,.5]);g.hold();g.shot('/tmp/w/art/hero.png')
if W=='s1':
    g=Art(1920,1080,'high');g.river(0,0,'['+coins(420,5,60)+','+ob('hydrant',560)+','+en('crab',760)+','+en('hedgehog',880)+']',x=1500);g.E("loot=27;ammo=5;best=3140;0");g.hold(6);g.shot(A+'shot1.jpg',q=88)
    g.hud(True);g.step(1,1);g.shot(A+'shot1.jpg',q=88)
    g.hud(False);g.E("S='intro';introT=6.6;0");g.load();g.cam([-.2,1.15,4.3,.15,.78,0,34,.8,0,.5]);g.step(4);g.E("introT=6.75;0");g.step(1);g.shot(A+'shot2.jpg',q=88)
if W=='s1n':
    g=Art(1280,720,'high');g.hud(False);g.river(0,0,'['+coins(420,5,60)+','+ob('hydrant',560)+']',x=1500);g.hold(6);im=g.shot('/tmp/w/art/n.jpg',q=95);Image.open('/tmp/w/art/n.jpg').resize((1920,1080),Image.LANCZOS).save(A+'shot1n.jpg',quality=92)
if W=='s3':
    g=Art(1920,1080,'high');g.hud(False);g.river(9,3,'['+coins(700,5,60)+','+ob('log',840)+','+en('fox',1060)+','+en('hiker',1190)+']',free=1,x=1700);g.hold(5);g.shot(A+'shot3.jpg',q=88)
    g.river(49,2,'['+coins(420,5,60)+','+ob('tires',560)+','+en('crab',740)+','+en('turtle',890)+']',x=1500);g.hold(5);g.shot(A+'shot4.jpg',q=88)
if W=='face':
    b=B('/work/view/folk.html',1280,960);b.p.wait_for_function('window.ok',timeout=60000);b.p.set_default_timeout(400000);b.ev("o=>show(o)",dict(k='forest',i=13,q='high',o=dict(h=960),gaps=[[90,91]],x=22));b.ev("k=>folk(k,1)",'raccoon');b.p.screenshot(path='/tmp/w/art/face.png');b.close();sys.exit()
if W=='s5':
    g=Art(1920,1080,'high');src=open('thumbs.py').read();a=src.index('g.E("""window.scene1');b=src.index('""")',a)+4;exec(src[a:b]);g.hud(False)
    g.E("window.scene1('p',1);who=0;0");g.load();g.step(3);g.E("S='platformer';0");g.p.evaluate('()=>{erb3d.dim=0}');g.step(2,1);g.shot(A+'shot5.jpg',q=88)
    g.E("wordInput.value='river, bandit, raccoon';spellingMode=true;startSpellTest();stPhase('show')");g.load();g.step(20);g.hud(True);g.step(1,1);g.shot(A+'shot6.jpg',q=88)
g.close()
