import numpy as np,gzip,json,os,re
R='/home/claude/mh/mpfb2/src/mpfb/data/'
ALL=[]
def load_obj():
    V=[];VT=[];F={};g=None;ALL.clear()
    for l in open(R+'3dobjs/base.obj'):
        p=l.split()
        if not p:continue
        if p[0]=='v':V.append([float(x) for x in p[1:4]])
        elif p[0]=='vt':VT.append([float(x) for x in p[1:3]])
        elif p[0]=='g':g=p[1];F.setdefault(g,[])
        elif p[0]=='f':ALL.append((g,len(F[g])));F[g].append([tuple(int(y)-1 if y else -1 for y in (x.split('/')+[''])[:2]) for x in p[1:]])
    return np.array(V),np.array(VT),F
V0,VT,F=load_obj()
_t={}
def target(name):
    if name not in _t:
        I=[];D=[]
        with gzip.open(R+'targets/'+name+'.target.gz','rt') as f:
            for l in f:
                if l[0]=='#' or not l.strip():continue
                a=l.split();I.append(int(a[0]));D.append([float(x) for x in a[1:4]])
        _t[name]=(np.array(I,int),np.array(D).reshape(-1,3))
    return _t[name]
def shape(c):
    V=V0.copy()
    def ap(n,w):
        if w<=1e-4:return
        try:i,d=target(n)
        except FileNotFoundError:print('no',n);return
        if len(i):V[i]+=d*w
    def split(v):return {'min':max(0,1-2*v),'average':1-abs(2*v-1),'max':max(0,2*v-1)}
    g=c['g'];old=c['old'];ages={'young':1-old,'old':old}
    for a,wa in ages.items():
        for r,wr in c['race'].items():ap(f'macrodetails/{r}-{g}-{a}',wa*wr)
        for m,wm in split(c['muscle']).items():
            for w,ww in split(c['weight']).items():
                ap(f'macrodetails/universal-{g}-{a}-{m}muscle-{w}weight',wa*wm*ww)
                ap(f'macrodetails/proportions/{g}-{a}-{m}muscle-{w}weight-idealproportions',wa*wm*ww*c.get('ideal',.5))
                h=c.get('height',0)
                if h:ap(f"macrodetails/height/{g}-{a}-{m}muscle-{w}weight-{'maxheight' if h>0 else 'minheight'}",wa*wm*ww*abs(h))
    for n,w in c.get('detail',{}).items():ap(n,w)
    return V
CH={
 'wren':dict(g='female',old=.06,race={'african':.62,'caucasian':.38},muscle=.72,weight=.42,ideal=.55,height=.05,detail={'head/head-oval':.4,'cheek/l-cheek-bones-incr':.35,'cheek/r-cheek-bones-incr':.35,'chin/chin-width-decr':.25,'nose/nose-scale-horiz-decr':.25}),
 'tug':dict(g='male',old=.38,race={'caucasian':1},muscle=.97,weight=.78,ideal=.35,height=.12,detail={'head/head-square':.55,'nose/nose-scale-horiz-incr':.4,'nose/nose-volume-incr':.4,'chin/chin-width-incr':.5,'neck/neck-scale-horiz-incr':.4}),
 'wright':dict(g='male',old=.96,race={'caucasian':1},muscle=.34,weight=.30,ideal=.5,height=.3,detail={'head/head-triangular':.35,'nose/nose-hump-incr':.6,'nose/nose-scale-depth-incr':.45,'nose/nose-scale-vert-incr':.3,'chin/chin-prominent-incr':.5,'cheek/l-cheek-inner-decr':.4,'cheek/r-cheek-inner-decr':.4}),
}
W=json.load(open(R+'rigs/standard/weights.game_engine.json'))['weights'];RIG=json.load(open(R+'rigs/standard/rig.game_engine.json'))
RIG=RIG.get('bones',RIG)
def joint(V,n):
    ids=sorted({v for f in F['joint-'+n] for v,_ in f});return V[ids].mean(0)
if __name__=='__main__':
    print(list(W.keys()));k=list(RIG)[5];print(k,json.dumps(RIG[k])[:600])
    for n,c in CH.items():
        V=shape(c);b=np.array(sorted({v for f in F['body'] for v,_ in f}));P=V[b];print(n,P.min(0),P.max(0),{j:np.round(joint(V,j),2).tolist() for j in['pelvis','spine-1','neck','head','l-shoulder','l-elbow','l-hand','l-upper-leg','l-knee','l-ankle']})
    for g in ['body','helper-tights','helper-skirt','helper-hair','helper-l-eye','helper-l-eyelashes-1']:print(g,len(F[g]))
