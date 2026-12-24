import subprocess,os,glob,io,concurrent.futures as cf,numpy as np
from PIL import Image
B='https://raw.githubusercontent.com/zuujis-cc0';M='src/man/';RAW='src/raw/';os.makedirs(RAW,exist_ok=True)
idx={}
for f in glob.glob(M+'*.tsv'):
    r=os.path.basename(f)[:-4]
    for l in open(f).read().split('\n')[1:]:
        c=l.split('\t')
        if len(c)>1: idx.setdefault(c[0].split('/')[0],[]).append((r,c[0]))
def fetch(n,res='1K'):
    o={};L=idx[n]
    def pick(*keys):
        for r,p in L:
            q=p.lower()
            if (('/'+res.lower()) in q) and q.endswith('.jpg') and any(k in q for k in keys): return r,p
        return None
    for k,keys in dict(c=('_color.','_diff_'),n=('_normalgl','_nor_gl_'),r=('_roughness.','_rough_'),a=('_ambientocclusion','_ao_'),h=('_displacement.','_disp_'),m=('_metalness.','_metal_')).items():
        x=pick(*keys)
        if not x: continue
        d=RAW+n+'_'+res+'_'+k+'.jpg'
        if not os.path.exists(d) or os.path.getsize(d)<1000: subprocess.run(['curl','-sL','-m','120','-o',d,f'{B}/{x[0]}/main/{x[1]}'])
        o[k]=d
    return o
def img(p,s=1024,mode='RGB'): return Image.open(p).convert(mode).resize((s,s),Image.LANCZOS) if p else None
