from scenes import *
w,h,spp=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3])
cast,letters=title(True)
for e,(x,y,s,r) in zip(cast,((-1.75,.5,1.0,.35),(-.6,-2.5,.88,.45),(2.35,-.2,1.05,.5))): e.location=(x,y,0); e.scale=(s,)*3; e.rotation_euler=(0,0,r)
adv=[1.55,.9,1.15,1.1,1.15,1.65,.8,1.15,1.25]; k=1.32
for row,z in((range(5),10.55),(range(5,9),8.35)):
    x=-sum(adv[i] for i in row)*k/2+.05
    for i in row: letters[i].location=(x+adv[i]*k/2-.1,.6 if z>9 else 1.5,z+(.1 if i%2 else -.06)); letters[i].scale=(k,)*3; x+=adv[i]*k
box((0,7.26,17),(60,.5,6),plaster(),0)
S=bpy.context.scene; D.objects.remove(S.camera); cam((-.1,-14.5,5.6),(-.1,2,4.75),36,fstop=1.2,focus=14.6)
render('cover' if w>800 else 'p_cover',w,h,spp)
