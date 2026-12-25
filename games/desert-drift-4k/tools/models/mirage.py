from lib import *
reset()
bpy.ops.import_scene.gltf(filepath='../../../apex-rally/models/khronos-car-concept.glb')
bpy.context.view_layer.update()
drop=('InteriorSteeringEmblem','License Plate','body','WheelFront','WheelRear','pads','wheel_','Axles','InteriorPedal','InteriorSteeringWheel04')
M={'Mechanical':'dark','Glass':'glass','Interior 1':'dark','Floormat':'dark','Hardware':'metal','Interior 3 Carmine':'paint2','Interior 2':'cloth','Dashboard':'dark','Paint 2 Carmine':'trim','Paint 1 Carmine':'paint','Signallight':'amber','Brakelight':'tail','Headlight':'head','Mirror':'metal','Panel Sides':'dark'}
objs=[]
for o in list(bpy.data.objects):
    if o.type!='MESH': continue
    if o.name.startswith(drop) : continue
    mw=o.matrix_world.copy(); me=o.data; o.parent=None; o.matrix_world=mw
    for i,m in enumerate(me.materials):
        k=m.name.split('.')[0] if m else ''; me.materials[i]=mat(M.get(k,'trim'))
    for u in list(me.uv_layers): me.uv_layers.remove(u)
    for a in list(me.color_attributes): me.color_attributes.remove(a)
    objs.append(o)
for o in objs: active(o); bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
b=join(objs,'body')
for o in list(bpy.data.objects):
    if o is not b: bpy.data.objects.remove(o)
xs=[v.co for v in b.data.vertices]; print('bounds',[ (min(c[i] for c in xs),max(c[i] for c in xs)) for i in range(3)])
b.data.transform(Matrix.Rotation(math.pi/2,4,'Z'))
xs=[v.co for v in b.data.vertices]; print('bounds',[ (round(min(c[i] for c in xs),3),round(max(c[i] for c in xs),3)) for i in range(3)])
lift=.05
for v in b.data.vertices: v.co.z+=lift
B=[b]
for s in (-1,1): B.append(strip(b,[(1.0,s*3,.665),(.4,s*3,.655),(-.35,s*3,.66)],.028,'paint2',.006,'stripe',(0,s,0),12))
B+=driver((-.10,.38,.36),(.44,.38,.74),.5,.86)
wh=wheel(.36,.27,.255,'rally','ten','wheel_f'); wr=wheel(.36,.31,.255,'rally','ten','wheel_r')
FX,RX,FY,RY=1.446,-1.446,.90,.885
B=join(flat(B),'body'); print('tris',tris(B),tris(wh)); prev=[]
for (x,w,y) in [(FX,wh,FY),(RX,wr,RY)]:
    for s in (-1,1):
        o=w.copy(); link(o); o.location=(x,s*y,.36); o.rotation_euler=(0,.2,0 if s>0 else math.pi); prev.append(o)
wh.hide_render=wr.hide_render=True
if len(sys.argv)<2: shots('/tmp/mir',{'fq':(4.8,-4.4,1.6),'side':(0.0,-7,.9),'rq':(-4.9,-4.2,2.1),'front':(6.4,0,1.1)},target=(0,0,.55))
else:
    for o in prev: bpy.data.objects.remove(o)
    wh.hide_render=wr.hide_render=False; wh.location=(0,20,.36); wr.location=(0,30,.36); bake_ao([B,wh,wr]); wh.location=wr.location=(0,0,0); export(sys.argv[2],[B,wh,wr])
