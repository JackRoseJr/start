from shot import *
import base64,io
from PIL import Image
b=B('/work/view/obj.html',512,512);b.p.wait_for_function('window.ok',timeout=60000)
d=b.ev('()=>shot()');im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGBA');print(im.getbbox())
im.crop(im.getbbox()).save('/tmp/w/bin.png');c=im.crop(im.getbbox());c.thumbnail((224,256),Image.LANCZOS);c.save('./games/elk-river-bandit-4k/img/bin.webp',quality=90,method=6);print(c.size)
bg=Image.new('RGB',im.size,(60,90,70));bg.paste(im,(0,0),im);bg.save('/tmp/w/binc.jpg');b.close()
