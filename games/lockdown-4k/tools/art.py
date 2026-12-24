import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from fontTools.ttLib import TTFont
R='/home/claude/start/'; A=R+'games/lockdown-4k/art/'; O='/home/claude/work/out/a/'
f=TTFont(R+'library/fonts/sofia-sans-extra-condensed-latin-800-normal.woff2'); f.flavor=None; f.save('/tmp/s.ttf')
t=Image.open(O+'a_title.jpg').convert('RGB'); W=3840
# cover: the block at night, portrait
x0=1096-810; e=Image.new('RGB',(1620,2430)); b=t.crop((x0,0,x0+1620,2160)); top=b.crop((0,0,1620,290)).transpose(Image.FLIP_TOP_BOTTOM).filter(ImageFilter.GaussianBlur(3)); e.paste(top,(0,-20)); e.paste(b,(0,270)); c=e.resize((1200,1800),Image.LANCZOS)
def badge(im,x,y,size,anchor='rm'):
    ft=ImageFont.truetype('/tmp/s.ttf',size); g=Image.new('L',im.size,0); ImageDraw.Draw(g).text((x,y),'4K',font=ft,fill=255,anchor=anchor)
    gl=g.filter(ImageFilter.GaussianBlur(size*.16)).point(lambda v:min(255,int(v*.8))); im.paste((255,118,40),(0,0),gl); im.paste((255,214,150),(0,0),g)
g=Image.new('L',(1,1800)); g.putdata([0 if y<1420 else int(225*min(1,(y-1420)/300)) for y in range(1800)]); c.paste((8,9,18),(0,0),g.resize(c.size)); badge(c,600,1668,210,'mm')
c.resize((600,900),Image.LANCZOS).save(A+'cover.jpg',quality=90,optimize=False)
h=Image.open(O+'a_home.jpg').convert('RGB'); 
for k,b in {'hero':None}.items():
    q=t.crop((0,150,3840,150+1760)).resize((1920,880),Image.LANCZOS); q.save(A+'hero.jpg',quality=88)
for n,s in {'shot1':'a_home','shot2':'a_pharmacy','shot3':'a_hotel','shot4':'walk34','shot5':'a_jail','shot6':'wardrobe'}.items(): Image.open(O+s+'.jpg').convert('RGB').resize((1920,1080),Image.LANCZOS).save(A+n+'.jpg',quality=84)
for n in sorted(os.listdir(A)): print(n,Image.open(A+n).size,os.path.getsize(A+n)//1024)
