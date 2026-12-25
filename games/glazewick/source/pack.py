# turns the raw renders into the pictures in ../img
import cv2,numpy as np,json,os,sys
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__)); O=os.path.join(H,'renders','');I=os.path.join(H,'..','img','')
def rd(n): return cv2.imread(O+n+'.png',cv2.IMREAD_UNCHANGED)
def sv(a,n,q=90,exact=False):
    a=cv2.cvtColor(a,cv2.COLOR_BGRA2RGBA if a.shape[2]==4 else cv2.COLOR_BGR2RGB); Image.fromarray(a).save(I+n+'.webp',quality=q,method=4)
def bloom(a,k=.55,t=200):
    s=cv2.resize(a,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA); b=cv2.subtract(s,(t,t,t,0)); b=cv2.convertScaleAbs(b,alpha=255/(255-t)); g=cv2.addWeighted(cv2.GaussianBlur(b,(0,0),9),.6,cv2.GaussianBlur(b,(0,0),40),.9,0); return cv2.add(a,cv2.convertScaleAbs(cv2.resize(g,(a.shape[1],a.shape[0])),alpha=k))
def crop(a,pad=4):
    ys,xs=np.where(a[...,3]>6); return max(0,xs.min()-pad),max(0,ys.min()-pad),min(a.shape[1],xs.max()+pad),min(a.shape[0],ys.max()+pad)
have=lambda n:os.path.exists(O+n+'.png')
import glob
for f in sorted(glob.glob(O+'*.png')):
    n=os.path.basename(f)[:-4]
    if n.startswith(('t_','bug','soot','snuff','damp','clink','bead','s_','kiln','dollop')):
        a=rd(n); 
        if n!='dollop':
            x0,y0,x1,y1=crop(a); a=a[y0:y1,x0:x1]
            if n[:2] in('t_','s_') or n[:4]=='bead': h,w=a.shape[:2]; m=max(h,w); a=cv2.copyMakeBorder(a,(m-h)//2,m-h-(m-h)//2,(m-w)//2,m-w-(m-w)//2,cv2.BORDER_CONSTANT,value=(0,0,0,0))
        sv(a,n,90)
if have('bench'): sv(cv2.resize(rd('bench')[...,:3],(2560,1440),interpolation=cv2.INTER_AREA),'bench',80)
for n in('garden','pond','rooftops'):
    if have(n): a=bloom(rd(n)[...,:3],.22,225); sv(a,n,86); sv(cv2.resize(a,(480,270),interpolation=cv2.INTER_AREA),'th_'+n,82)
parts={}
for d in('night','day'):
    if not have('hide_'+d): continue
    sv(bloom(rd('title_'+d)[...,:3],.4,215),'title_'+d,87); H,W=2160,3840
    L=rd('letters_'+d); nc,lab,st,_=cv2.connectedComponentsWithStats((L[...,3]>60).astype(np.uint8),connectivity=8); big=sorted([i for i in range(1,nc) if st[i,4]>4000],key=lambda i:-st[i,4]); G=[]
    for i in big:
        x0,x1=st[i,0],st[i,0]+st[i,2]
        for g in G:
            if min(x1,g[1])-max(x0,g[0])>.7*(x1-x0): g[2].append(i); break
        else: G.append([x0,x1,[i]])
    G.sort(key=lambda g:g[0]+g[1]); print(d,'letters',len(G)); ref=parts.setdefault('_letters',{})
    for k,g in enumerate(G):
        m=cv2.dilate(np.isin(lab,g[2]).astype(np.uint8),np.ones((5,5),np.uint8)); ys,xs=np.where(m>0); bx=ref.setdefault(k,(max(0,int(xs.min())),int(xs.max())+1,int(ys.max())+1)); a,b,y1=bx; sub=(L*m[...,None])[:y1,a:b]; sv(sub,f'l{k}_{d}',90); parts[str(k)]=[a/W,0,(b-a)/W,y1/H]
    C=rd('cast_'+d); cols=np.where((C[...,3]>10).any(0))[0]; runs=[r for r in np.split(cols,np.where(np.diff(cols)>1)[0]+1) if len(r)>60]; print('cast',len(runs))
    hd=rd('hide_'+d)
    for nm,r in zip(('tansy','bodge','quill'),runs):
        a,b=int(r[0])-4,int(r[-1])+5; ys=np.where(C[:,a:b,3].max(1)>8)[0]; y0,y1=int(ys.min())-4,int(ys.max())+5
        if nm in parts: a,y0,b,y1=parts['_'+nm]
        else:
            if nm=='tansy': x0h,y0h,x1h,y1h=crop(hd); a,y0,b,y1=min(a,x0h),min(y0,y0h),max(b,x1h),max(y1,y1h)
            parts['_'+nm]=[a,y0,b,y1]; parts[nm]=[a/W,y0/H,(b-a)/W,(y1-y0)/H]
        sv(C[y0:y1,a:b],f'{nm}_{d}',90)
        if nm=='tansy': sv(hd[y0:y1,a:b],'hide_'+d,90)
json.dump({k:v for k,v in parts.items() if k[0]!='_'},open(I+'parts.json','w'))
for n in('harbour','cabinet','card','reef','regatta'):
    if not have('id_'+n+'4k'): continue
    p=rd('pg_'+n)[...,:3]; sv(p,'pg_'+n,86); sv(cv2.resize(p,(480,270),interpolation=cv2.INTER_AREA),'rt_'+n,82)
    i=rd('id_'+n+'4k')[...,:3].astype(np.int16); e=np.zeros(i.shape[:2],np.uint8); e[:-1]|=(np.abs(i[1:]-i[:-1]).sum(2)>0); e[:,:-1]|=(np.abs(i[:,1:]-i[:,:-1]).sum(2)>0); e*=255
    e=cv2.dilate(e,cv2.getStructuringElement(2,(9,9))); e=cv2.GaussianBlur(e,(0,0),3.2); e=np.clip((e.astype(np.float32)-88)*3.2,0,255).astype(np.uint8)
    # close pinholes too small to colour
    inv=(e<90).astype(np.uint8); nc,lab,st,_=cv2.connectedComponentsWithStats(inv,connectivity=4); small=np.where(st[:,4]<420)[0]; e[np.isin(lab,small)]=255
    Image.fromarray(e).save(I+'ln_'+n+'.webp',lossless=True,method=4); sv(cv2.cvtColor(cv2.resize(255-e,(480,270),interpolation=cv2.INTER_AREA),cv2.COLOR_GRAY2BGR),'lt_'+n,82); print(n,'regions',nc-len(small))
tot=sum(os.path.getsize(I+f) for f in os.listdir(I)); print('files',len(os.listdir(I)),'MB',round(tot/1e6,1))
