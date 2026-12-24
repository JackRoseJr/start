from rl import *
P=math.pi
def fresh(v='front',**k): reset(v,**k)
# ---- sky guard ----
def city(seed):
    r=random.Random(seed); 
    for k in range(9):
        w=r.uniform(.42,.75); h=r.uniform(.9,2.7) if k<7 else r.uniform(.5,.9); x=-1.35+k%5*.68+r.uniform(-.1,.1); y=(k//5)*-.55+r.uniform(-.1,.1); h=h if k<5 else h*.6
        c=r.choice(['#5d6880','#75664f','#50607a','#80725f']); box((x,y,h/2),(w,.5,h),mat(c,.6,.2),.015)
        for zz in range(int(h/.17)):
            for xx in range(int(w/.14)):
                if r.random()<.52: box((x-w/2+.09+xx*.135,y-.26,.1+zz*.17),(.07,.02,.09),mat('#fff',emit=r.choice(['#ffd98a','#ffe9c0','#ffc060','#bfe0ff']),es=r.uniform(.9,1.8)),0)
        if r.random()<.4: cyl((x,y,h+.2),.015,.4,mat('#888',.4,.8),bev=0); ball((x,y,h+.4),.04,mat('#fff',emit='#ff3030',es=8))
for k in range(3): fresh('front',env=1.1,key=1.0); city(k+3); tilt(8,'front'); shot(f'city{k}',128,120,3.7,cy=1.35)

fresh('front'); poly([(-3,-2),(-1,-2),(-1,-1),(1,-1),(1,-2),(3,-2),(3,1.2),(2.2,2),(-2.2,2),(-3,1.2)],1.6,mat('#cfd3cc',.85,tex=SURF+'concrete_c.webp',texscale=.35,bump=.4,bscale=5),.12)
for x in(-2.4,-.8,.8,2.4): cyl((x,-.82,1.1),.1,.12,mat('#50545c',.35,.9),(P/2,0,0))
shot('bunker',156,104,6.1)
