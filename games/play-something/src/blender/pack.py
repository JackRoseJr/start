import json,os,glob
from PIL import Image
OUT='/home/claude/start/games/play-something/real'; os.makedirs(OUT,exist_ok=True)
SP='/home/claude/work/spr/'; g=lambda p:[os.path.basename(f)[:-4] for f in sorted(glob.glob(SP+p+'.png'))]
orbs=g('orb_*'); fr=['cherry','straw','orange','apple','grapes','bell']; cars=g('car_*')
hop=['t_brick','t_q','t_used','t_stone','pipecap','pipebody','flag','coin0','coin1','coin2','coin3','slug0','slug1','urchin0','urchin1','bat0','bat1','bat2','mush']
SETS=dict(
 invade=g('inv??')+['ufo','ship','boss','bunker','_boom']+orbs, rocks=g('rock?_*')+['rship','ufo','orb_yellow','orb_blue','_boom'],
 hop=['frog0','frog1','bike','lily','fly0','fly1','croc','turtle0','turtle1','asp0','asp1']+cars+g('truck_*')+g('log?')+g('gator?'),
 blocks=g('blk_?'), chomp=g('chomp?')+g('wisp_?')+['pearl','sun']+fr, pong=['batg','batr','batb','pball']+orbs, brick=g('bk?')+['bk_un','paddle','steelball']+orbs,
 snake=['snhead','apple','gapple','tstool','scorp','stone'], guard=g('city?')+['ruin','launcher','mis','mis2','sam','plane','_boom'], bubble=g('bub?')+['bub_s','bub_b','cannon','mount'],
 capsule=g('pill??')+g('virus??')+['doc0','doc1'], hopper=hop+g('h0?')+g('gfr?'), hopper2=hop+g('h[0-3]?')+g('gfr?')+['cherry','veg0','veg1','tomato','egg','boss2','orb_red'],
 hopper3=hop+g('h[045]?')+g('gfr?')+['shellw0','shellw1','shell','plant','leafp','flower','boss3','orb_red','bigcoin'],
 duck=g('duck??')+g('dog*')+['round']+g('reed?'), dodge=cars+['barrier','bigcoin'], stack=[])
MAP={}
def pack(name,L):
    it=[]
    for n in dict.fromkeys(L):
        im=Image.open(SP+n+'.png').convert('RGBA'); W,H=im.size; a=im.getchannel('A').point(lambda v:255 if v>5 else 0); bb=a.getbbox() or (0,0,1,1)
        if n.startswith(('gfr','_boom')): bb=(0,0,W,H)
        it.append((n,im.crop(bb),bb[0],bb[1],W,H))
    if not it: return
    it.sort(key=lambda q:(-q[1].height,-q[1].width)); area=sum((q[1].width+4)*(q[1].height+4) for q in it); AW=max(max(q[1].width for q in it)+4,int(area**.5*1.12)); AW=(AW+3)//4*4; x=y=2; rh=0; pos={}
    for n,im,ox,oy,W,H in it:
        if x+im.width+2>AW: x=2; y+=rh+4; rh=0
        pos[n]=(x,y); x+=im.width+4; rh=max(rh,im.height)
    AH=(y+rh+2+3)//4*4; S=Image.new('RGBA',(AW,AH),(0,0,0,0)); m={}
    for n,im,ox,oy,W,H in it: S.paste(im,pos[n]); m[n]=[pos[n][0],pos[n][1],im.width,im.height,ox,oy,W,H]
    S.save(f'{OUT}/a-{name}.webp',quality=86,alpha_quality=92,method=6); MAP[name]=m
for n,L in SETS.items(): pack(n,L)
json.dump(MAP,open('/home/claude/work/src/atlas.json','w'),separators=(',',':'))
SURF='/home/claude/start/games/dead-mile/surf/'
for t in ['grass','asphalt','rock','plank','concrete','hedge','gravel','brickr','paving','sand','snow','ice','rust','plate','bark','leaves','mud','oak','boards','cobble','metal','wool']:
    Image.open(SURF+t+'_c.webp').convert('RGB').resize((448,448),Image.LANCZOS).save(f'{OUT}/t-{t}.webp',quality=74,method=6)
for t in ['water','felt','leather','paper','slate','brushed']: 
    im=Image.open(f'/home/claude/work/tex/{t}.png').convert('RGB'); im=im.transpose(Image.ROTATE_90) if t=='water' else im; im.save(f'{OUT}/t-{t}.webp',quality=80,method=6)
Image.open('/home/claude/work/tex/glint.png').transpose(Image.ROTATE_90).save(f'{OUT}/t-glint.webp',quality=80,method=6)
for f in glob.glob('/home/claude/work/bg/*.png'):
    n=os.path.basename(f)[:-4]; im=Image.open(f).convert('RGB'); im.save(f'{OUT}/b-{n}.webp',quality=82,method=6)
p=Image.open(SP+'_planet.png').convert('RGBA'); p.save(f'{OUT}/b-planet.webp',quality=86,method=6)
# single pictures used by the table-top games as page elements
ONE=g('die_*')+g('mole_*')+['target','peg','mine','pin','bulb0','bulb1','crate0','crate1','worker','goal','kball']+g('marb?')+['bigcoin']
for n in ONE:
    im=Image.open(SP+n+'.png').convert('RGBA'); im.save(f'{OUT}/s-{n}.webp',quality=88,alpha_quality=92,method=6)
fs=glob.glob(OUT+'/*'); print(len(fs),'files',sum(map(os.path.getsize,fs))//1024,'KB'); 
for f in sorted(fs,key=os.path.getsize)[-12:]: print(os.path.basename(f),os.path.getsize(f)//1024)
