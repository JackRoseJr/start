from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import os
R='./games/elk-river-bandit-4k/';I=R+'icons/';os.makedirs(I,exist_ok=True);A=R+'art/'
f=Image.open('/tmp/w/art/face.png').convert('RGB');print(f.size)
W,H=f.size;s=int(H*.98);sq=f.crop((W//2-s//2,int(H*.0),W//2-s//2+s,int(H*.0)+s)).resize((1024,1024),Image.LANCZOS);sq=ImageEnhance.Color(ImageEnhance.Contrast(sq).enhance(1.05)).enhance(1.08);sq.save('/tmp/w/art/sq.png')
def rnd(im,r):
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).rounded_rectangle((0,0,im.width-1,im.height-1),r,fill=255);o=im.convert('RGBA');o.putalpha(m);return o
r=rnd(sq,210);d=ImageDraw.Draw(r);d.rounded_rectangle((14,14,1009,1009),198,outline=(255,207,106,255),width=26)
r.resize((512,512),Image.LANCZOS).save(I+'icon-512.png');r.resize((192,192),Image.LANCZOS).save(I+'icon-192.png');r.resize((32,32),Image.LANCZOS).save(I+'favicon-32.png')
big=f.crop(((W-H)//2,0,(W+H)//2,H)).resize((1024,1024),Image.LANCZOS)
big.resize((512,512),Image.LANCZOS).save(I+'maskable-512.png')
sq.resize((180,180),Image.LANCZOS).save(I+'apple-touch-icon.png');r.resize((64,64),Image.LANCZOS).save(R+'favicon.ico',sizes=[(16,16),(32,32),(48,48)])
h=Image.open('/tmp/w/art/hero_logo.png');w=int(880*1200/630);h.crop((120,0,120+w,880)).resize((1200,630),Image.LANCZOS).convert('P',palette=Image.ADAPTIVE,colors=256).save(I+'og-image.png')
def card(src,box,out): Image.open(A+src).convert('RGB').crop(box).resize((428,332),Image.LANCZOS).save(R+'img/mode-'+out+'.webp',quality=86,method=6)
def b(x,y,w): return (x,y,x+w,y+int(w*332/428))
card('shot1n.jpg',b(120,300,980),'runner');card('shot5.jpg',b(150,110,1150),'platformer');card('shot3.jpg',b(420,180,1000),'free');card('shot6.jpg',b(420,150,1130),'spelling')
S=Image.new('RGB',(1720,900));S.paste(sq.resize((400,400)),(0,0));S.paste(Image.open(I+'maskable-512.png').resize((400,400)),(410,0));S.paste(Image.open(I+'og-image.png').convert('RGB').resize((760,400)),(820,0))
for i,k in enumerate(('runner','platformer','free','spelling')): S.paste(Image.open(R+f'img/mode-{k}.webp'),(i*430,410))
S.save('/tmp/w/q.jpg',quality=90)
