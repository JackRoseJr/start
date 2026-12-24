import sys,os,json,re,glob; sys.path.insert(0,'/home/claude/work/bl')
import numpy as np,cv2,rectpack
from PIL import Image
S='/home/claude/work/spr/'; G='/home/claude/start/games/lockdown-4k/gfx/'
# sprite boxes come straight from the model files
BB={}
class K: pass
src=''.join(open(f'/home/claude/work/bl/props{i}.py').read() for i in(1,2,3,4))
for m in re.finditer(r"@(sprite|D|WALL)\(([^\n]*?)\)\s*\ndef (\w+)\(",src):
    k,a,n=m.groups(); nums=[float(x) for x in re.findall(r'(?<![=\w.])-?\d+(?:\.\d+)?',re.sub(r'\w+=[^,)]*','',a))]; ppu=re.search(r'ppu=(\d+)',a); sh='shadow=False' not in a
    if k=='sprite': bb=nums[:4]; p=float(ppu.group(1)) if ppu else 6
    elif k=='D': bb=[nums[0],nums[1],-4,nums[2]]; p=float(ppu.group(1)) if ppu else 5
    else: bb=nums[:4]; p=5; sh=False
    BB[n]=(bb,p,sh)
for i in range(4): BB['tin%d'%i]=([-4,4,-1.5,10],8,True); BB['sprout%d'%i]=([-30,30,-2,18],6,False)
for i in range(5): BB['wash%d'%i]=([-14,14,-24,4],6,False)
for i in range(3): BB['d_graffiti%d'%i]=([-44,44,30,72],5,False)
for f in glob.glob(S+'i_*.png'): BB[os.path.basename(f)[:-4]]=([-5.6,5.6,-2.3,8.9],16,True)
for k,b in {'dog':(-27,25,-3,31,8),'cat':(-22,15,-3,25,10),'rat':(-15,9,-2,7,16),'mouse':(-14,9,-2,8,14)}.items():
    for f in glob.glob(S+k+'_*.png'): BB[os.path.basename(f)[:-4]]=(list(b[:4]),b[4],False)
for m in re.finditer(r"@top\(([^\n]*?)\)\s*\ndef (\w+)\(",open('/home/claude/work/bl/jail.py').read()):
    a=[float(x) for x in m.group(1).split(',')]; BB[m.group(2)]=(a[:4],a[4] if len(a)>4 else 6,True)
json.dump(BB,open('/home/claude/work/bb.json','w'))
def load(n):
    im=cv2.imread(S+n+'.png',cv2.IMREAD_UNCHANGED) if os.path.exists(S+n+'.png') else None
    if im is None: return None
    return im.astype(np.float32)
WALLY={'medshelf','photoshelf','drawing','painting','jarshelf','potrack','chore1','chore2','d_cross','d_noticeboard','d_clock','d_curtain','d_glow_xray','bell'}
def prep(n,sharp=.55):
    bb,p,sh=BB[n]; a=load(n)
    if a is None: return None
    h,w=a.shape[:2]; al=a[...,3:4]/255; c=a[...,:3]
    if sharp: # crisp the paint a little; the denoiser is gentle but not perfect
        pm=c*al; b=cv2.GaussianBlur(pm,(0,0),1.3); ba=cv2.GaussianBlur(al,(0,0),1.3)[...,None]; c=np.clip(c+(c-b/np.maximum(ba,1e-3))*sharp*(ba>.6),0,255)
    A=a[...,3].copy()
    if n.startswith('i_'): c=255*np.clip(c/255,0,1)**1.16*.97
    if n.startswith('d_'): c=c*.84
    if sh: # let the floor shadow fade before it reaches the edge of the picture
        e=int((4 if p<10 else 1.6)*p); wx=np.clip(np.minimum(np.arange(w),np.arange(w)[::-1])/e,0,1); wy=np.clip(np.arange(h)[::-1]/((1.6 if p<10 else .9)*p),0,1); dark=(a[...,:3].max(2)<26)&(A<250); f=wx[None]*wy[:,None]; A=np.where(dark,A*f,A)
    if n in WALLY: # hang a soft shadow on the wall behind it
        k=np.float32([[1,0,1.6*p],[0,1,2.4*p]]); s=cv2.GaussianBlur(cv2.warpAffine(A,k,(w,h)),(0,0),1.5*p)*.5; aa=A/255; na=aa+(s/255)*(1-aa); c=c*(aa/np.maximum(na,1e-4))[...,None]; A=na*255
    o=np.dstack([np.clip(c,0,255),np.clip(A,0,255)]).round().astype(np.uint8); ys,xs=np.where(o[...,3]>3)
    if not len(ys): return None
    x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1; return o[y0:y1,x0:x1],round(bb[0]+x0/p,2),round(-bb[3]+y0/p,2),p
def atlas(tag,names,size=2048,q=88):
    P={n:r for n in names if (r:=prep(n))}; pk=rectpack.newPacker(rotation=False,sort_algo=rectpack.SORT_LSIDE)
    for n,r in P.items(): pk.add_rect(r[0].shape[1]+4,r[0].shape[0]+4,n)
    for _ in range(9): pk.add_bin(size,size)
    pk.pack(); idx={}; pages={}
    for b,x,y,w,h,n in pk.rect_list():
        im=pages.setdefault(b,np.zeros((size,size,4),np.uint8)); r=P[n]; yy=size-y-h; im[yy+2:yy+h-2,x+2:x+w-2]=r[0]; idx[n]=[f'{tag}{b}',x+2,yy+2,w-4,h-4,r[1],r[2],r[3]]
    for b,im in pages.items():
        m=im[...,3]>0; H=np.where(m.any(1))[0].max()+3; f=G+f'{tag}{b}.webp'; Image.fromarray(cv2.cvtColor(im[:H],cv2.COLOR_BGRA2RGBA)).save(f,quality=q,method=5,alpha_quality=90); print(f.split('/')[-1],im[:H].shape,os.path.getsize(f)//1024,'KB')
    miss=[n for n in names if n not in idx]; 
    if miss: print('missing',miss)
    return idx
if __name__=='__main__':
    names=[n for n in BB if not n.startswith(('d_','i_','j_')) and not re.match('(dog|cat|rat|mouse)_',n)]; dr=[n for n in BB if n.startswith('d_')]; I={}
    I.update(atlas('props',names)); I.update(atlas('set',dr)); I.update(atlas('item',[n for n in BB if n.startswith('i_')])); I.update(atlas('jail',[n for n in BB if n.startswith('j_')])); I.update(atlas('beast',[n for n in BB if re.match('(dog|cat|rat|mouse)_',n)]))
    for f in sorted(glob.glob(S+'bay_*.png')):
        n=os.path.basename(f)[:-4]; a=cv2.imread(f,cv2.IMREAD_UNCHANGED); tr=n[4:9] in('frame','groun')
        b=cv2.GaussianBlur(a,(0,0),1.2); o=cv2.addWeighted(a,1.5,b,-.5,0) if not tr else a
        if not tr: o[...,3]=255
        im=Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGRA2RGBA)); im=im if tr else im.convert('RGB'); im.save(G+n+'.webp',quality=84,method=5)
    if os.path.exists(S+'home_lit.png') and os.path.exists(S+'home_flat0.png'):
        def lin(x): x=x/255; return np.where(x<=.04045,x/12.92,((x+.055)/1.055)**2.4)
        def srgb(x): x=np.clip(x,0,1); return np.where(x<=.0031308,x*12.92,1.055*x**(1/2.4)-.055)*255
        L=cv2.imread(S+'home_lit.png',cv2.IMREAD_UNCHANGED).astype(np.float32); F0=cv2.imread(S+'home_flat0.png',cv2.IMREAD_UNCHANGED).astype(np.float32); g=cv2.GaussianBlur(L,(0,0),1.1); base=L.copy(); base[...,:3]=np.clip(L[...,:3]*1.45-g[...,:3]*.45,0,255)
        for k in range(5):
            o=base.copy()
            if k:
                p=S+'home_flat%d.png'%k
                if not os.path.exists(p): continue
                Fk=cv2.imread(p,cv2.IMREAD_UNCHANGED).astype(np.float32); r=np.clip(lin(Fk[...,:3])/np.maximum(lin(F0[...,:3]),.004),0,6); df=np.abs(Fk[...,:3]-F0[...,:3]).max(2); m=cv2.GaussianBlur((cv2.erode((df>5).astype(np.uint8),np.ones((2,2)))>0).astype(np.float32),(0,0),.8)[...,None]; o[...,:3]=base[...,:3]*(1-m)+srgb(lin(base[...,:3])*r)*m
            Image.fromarray(cv2.cvtColor(np.clip(o,0,255).astype(np.uint8),cv2.COLOR_BGRA2RGBA)).save(G+f'home{k}.webp',quality=82,method=5); print('home',k,os.path.getsize(G+f'home{k}.webp')//1024,'KB')
    for n in ('facade','cut_candle')+tuple('walk_%s%d'%(a,b) for a in 'bt' for b in range(5)):
        f=S+n+'.png'
        if not os.path.exists(f): continue
        a=cv2.imread(f,cv2.IMREAD_UNCHANGED)
        if n=='facade': p=3.4; x0=int((24+22+140-12)*p); w=int(68*p); y0=int((540-452)*p); h=int(62*p); a[y0:y0+h,x0+int(70*p):x0+int(70*p)+w]=a[y0:y0+h,x0:x0+w]   # clean copy of the window beside it
        al=a[...,3:]/255.; b=cv2.GaussianBlur(a[...,:3].astype(np.float32)*al,(0,0),1.1); ba=np.maximum(cv2.GaussianBlur(al.astype(np.float32),(0,0),1.1),.01)[...,None]; c=np.clip(a[...,:3]+(a[...,:3]-b/ba)*.5*(ba>.7),0,255).astype(np.uint8); im=np.dstack([c,a[...,3]])
        if n=='cut_candle': im=im[...,:3]; Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGR2RGB)).save(G+n+'.webp',quality=86,method=5)
        else: Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGRA2RGBA)).save(G+n+'.webp',quality=84,method=5)
    for f in glob.glob(S+'jf_*.png')+glob.glob(S+'jw_*.png'): a=cv2.imread(f); a=cv2.resize(a,(640,640),interpolation=cv2.INTER_AREA); t=cv2.copyMakeBorder(a,320,320,320,320,cv2.BORDER_REFLECT); lo=cv2.resize(cv2.GaussianBlur(cv2.resize(t,(320,320),interpolation=cv2.INTER_AREA).astype(np.float32),(0,0),22,borderType=cv2.BORDER_REPLICATE),(1280,1280),interpolation=cv2.INTER_CUBIC)[320:960,320:960]; a=np.clip(a*(a.mean((0,1))/np.maximum(lo,1)),0,255).astype(np.uint8); Image.fromarray(cv2.cvtColor(a,cv2.COLOR_BGR2RGB)).save(G+os.path.basename(f)[:-4]+'.webp',quality=84,method=5)
    json.dump(I,open('/home/claude/work/index.json','w'))
    open('/home/claude/start/games/lockdown-4k/src/15_exZg_index.js','w').write('/* where every painted sprite sits: [sheet, x, y, w, h, offset x, offset y, pixels per unit]. Written by tools/pack.py */\nconst ART_INDEX = '+json.dumps(I,separators=(',',':'))+';\n')
    print(len(I),'sprites'); os.system('du -sh '+G)
