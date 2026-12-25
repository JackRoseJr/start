import sys,json,gzip,struct,numpy as np,cv2
G='/home/claude/start/games/doing-time-4k/gfx/'
def pack(name,lo,hi,n,floors,fr,fs):
    X,Y,Z=n; a=np.fromfile(name+'.vol','f4').reshape(Z,Y,X,12); R0=a[...,:3]; R1=a[...,3:].reshape(Z,Y,X,3,3); d=[(hi[i]-lo[i])/n[i] for i in range(3)]; out=[]; M=[]
    for g in range(3):
        r=np.maximum(R0[...,g],0); m=float(max(np.percentile(r,99.8),1e-4)); M.append(round(m,5)); v=np.zeros((Z,Y,X,4),'u1'); v[...,3]=np.clip(np.sqrt(r/m)*255+.5,0,255)
        q=R1[...,g,:]/np.maximum(r,1e-7)[...,None]; l=np.linalg.norm(q,axis=-1,keepdims=True); q=q/np.maximum(1,l/.985); v[...,:3]=np.clip((q*.5+.5)*255+.5,0,255); v[...,:3][r<1e-6]=128; out.append(v.tobytes())
    F=[]
    for i in range(floors):
        f=np.fromfile(f'{name}_{i}.flr','f4').reshape(fs[1],fs[0],3).copy(); lay=[]; mm=[]
        for g in range(3):
            q=f[...,g]; bad=q<0; k=0
            while bad.any() and k<60:
                w=(~bad).astype('f4'); s=cv2.blur(np.where(bad,0,q),(3,3)); c=cv2.blur(w,(3,3)); ok=bad&(c>0); q[ok]=s[ok]/c[ok]; bad=bad&~ok; k+=1
            q[bad]=0; m=float(max(np.percentile(q,99.7),1e-4)); s=np.sqrt(np.clip(q/m,0,1)).astype('f4'); s=cv2.bilateralFilter(s,7,.045,2.2); s=cv2.bilateralFilter(s,5,.03,1.6); lay.append(np.clip(s*255+.5,0,255).astype('u1')); mm.append(round(m,5))
        fn=f'floor_{name}{"_"+str(i+1) if floors>1 else ""}.webp'; cv2.imwrite(G+fn,np.concatenate(lay),[cv2.IMWRITE_WEBP_QUALITY,88]); F.append(dict(n=fn,x=fr[0],z=fr[1],w=fr[2]-fr[0],h=fr[3]-fr[1],m=mm))
    h=json.dumps(dict(n=n,o=[round(lo[i]+d[i]/2,4) for i in range(3)],d=[round(v,5) for v in d],m=M,floor=F)).encode(); h+=b' '*((4-len(h)%4)%4); z=gzip.compress(struct.pack('<I',len(h))+h+b''.join(out),9); open(G+'light_'+name+'.bin','wb').write(z); print(name,len(z),M,[ (f['m']) for f in F])
CFG={'gym':([0,0,0],[1400,190,760],[100,14,54],1),'seg':([0,0,0],[1400,62,760],[100,6,54],1),'ward':([0,0,0],[1400,66,760],[100,6,54],1),'visit':([0,0,0],[1400,70,760],[100,6,54],1),'yard':([-100,0,-100],[1500,210,790],[80,14,46],1)}
BL=([0,0,0],[1400,396.67,760],[100,34,54],5)
if __name__=='__main__':
    import subprocess
    nr,it,fr=sys.argv[1:4]
    for k in sys.argv[4:]:
        lo,hi,n,nf=CFG.get(k,BL); fx=[0,0,1400,760] if k!='yard' else [-60,-70,1460,770]; fs=[700,380] if k!='yard' else [760,420]
        subprocess.check_call(['./bake',k,nr,it,fr,*map(str,lo+hi+n),'1' if k=='yard' else '0',str(nf),*map(str,fx),*map(str,fs)],stderr=open(k+'.log','w')); print(open(k+'.log').read().splitlines()[-1]); pack(k,lo,hi,n,nf,fx,fs)
