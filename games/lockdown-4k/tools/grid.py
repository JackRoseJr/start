import sys,os
from PIL import Image
d,out,*n=sys.argv[1:]; n=[x for x in n if os.path.exists(f'{d}/{x}.jpg')]; o=Image.new('RGB',(1920,((len(n)+1)//2)*543))
for i,x in enumerate(n): o.paste(Image.open(f'{d}/{x}.jpg').resize((956,538)),((i%2)*962,(i//2)*543))
o.save(out,quality=88)
