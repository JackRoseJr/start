from PIL import Image,ImageEnhance,ImageFilter
import numpy as np,os
A='./games/elk-river-bandit-4k/art/';T='/tmp/w/art/'
def lift(im,g=.86,s=1.06): a=np.asarray(im).astype(np.float32)/255;im=Image.fromarray((np.clip(a**g,0,1)*255).astype(np.uint8));return ImageEnhance.Color(im).enhance(s)
c=lift(Image.open(T+'cover.png').convert('RGB'));l=Image.open(T+'logo2.png');w=800;l=l.resize((w,round(l.height*w/l.width)),Image.LANCZOS);c.paste(l,((900-w)//2+8,64),l);c.resize((600,900),Image.LANCZOS).save(A+'cover.jpg',quality=90)
h=lift(Image.open(T+'hero.png').convert('RGB'),.9);l=Image.open(T+'logo2.png');w=640;l=l.resize((w,round(l.height*w/l.width)),Image.LANCZOS);h.save(A+'hero.jpg',quality=88);h.paste(l,(110,120),l);h.save(T+'hero_logo.png')
S=Image.new('RGB',(1500,780));S.paste(Image.open(A+'cover.jpg').resize((520,780)),(0,0));S.paste(h.resize((970,445)),(526,0));S.save('/tmp/w/q.jpg',quality=90)
print([os.path.getsize(A+f)//1024 for f in('cover.jpg','hero.jpg')])
