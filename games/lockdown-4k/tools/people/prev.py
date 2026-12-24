import os,sys; os.environ['MH']='/home/claude/work/dl/mh/makehuman/data'; os.environ['MHA']='/home/claude/work/dl/ara/package/assets'
sys.path.insert(0,'/home/claude/work/bl')
from people import *
import bpy
def scene():
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=10; s.cycles.use_denoising=True; s.render.film_transparent=False; s.view_settings.view_transform='Standard'; w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.57,.6,1); w.node_tree.nodes['Background'].inputs[1].default_value=.8
    l=bpy.data.lights.new('s','SUN'); l.energy=2.4; l.angle=.3; o=bpy.data.objects.new('s',l); s.collection.objects.link(o); o.rotation_euler=(.8,-.5,0); return s
def add(v,F,uv,imgp,x,y,al=False):
    me=bpy.data.meshes.new('m'); vv=[(p[0]+x,-p[2],p[1]+y) for p in v]; me.from_pydata(vv,[],[tuple(int(i) for i in f[:,0]) for f in F]); ul=me.uv_layers.new(); k=0
    for f in F:
        for q in f[:,1]: ul.data[k].uv=uv[q]; k+=1
    for p in me.polygons: p.use_smooth=True
    m=bpy.data.materials.new('m'); m.use_nodes=True; N=m.node_tree.nodes; t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(imgp,check_existing=True); b=N['Principled BSDF']; m.node_tree.links.new(t.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.75
    if al: m.node_tree.links.new(t.outputs[1],b.inputs['Alpha'])
    me.materials.append(m); o=bpy.data.objects.new('o',me); bpy.context.scene.collection.objects.link(o)
def body(m): return dict(m=m,mus=.6,wei=.5,race=(0,0,1),seed=5,h=1.75 if m else 1.68)
if __name__=='__main__':
    outs=[f[7:-5] for f in sorted(os.listdir(AS+'proxies')) if f.startswith('outfit_')]; hairs=[f[5:-5] for f in sorted(os.listdir(AS+'proxies')) if f.startswith('hair_')]
    C={}
    for m in(0,1): c=body(m); v,s=shape(c); rig=repose(v,c); C[m]=(v,rig,rig.skin(v,WS))
    s=scene(); n=12
    for i,o in enumerate(outs):
        m=1 if ('male' in o and 'female' not in o) or 'suit_with' in o else 0; v,rig,pv=C[m]; P,p=proxy('outfit_'+o,v,rig,WS); x=(i%n)*1.0; y=-(i//n)*2.0; gone=np.zeros(len(v)+10,bool); gone[P.deleteVerts]=1
        F=tris([(f,u) for f,u in zip(BODY,BUV) if not gone[f].all()]); add(pv,F,VT,AS+'textures/skin_young_caucasian_'+('male' if m else 'female')+'.jpg',x,y); add(p.v,p.F,p.uv,AS+'textures/'+P.meta['material']['diffuse'],x,y,P.meta['material']['diffuse'].endswith('png')); print(i,o)
    for i,h in enumerate(hairs):
        v,rig,pv=C[0]; P,p=proxy('hair_'+h,v,rig,WS); k=i+0; x=(k%20)*.6; y=-(3 if 0 else 2)*1.9-(k//20)*.7+ -0.2; F=tris(list(zip(BODY,BUV))); hd=pv[F[...,0]][...,1].min(1)>1.32; add(pv,F[hd],VT,AS+'textures/skin_young_caucasian_female.jpg',x,y); add(p.v,p.F,p.uv,AS+'textures/'+P.meta['material']['diffuse'],x,y,True); print('h',i,h)
    cd=bpy.data.cameras.new('c'); cd.type='ORTHO'; cd.ortho_scale=12.2; o=bpy.data.objects.new('c',cd); s.collection.objects.link(o); s.camera=o; o.location=(5.5,-20,-.75); o.rotation_euler=(math.pi/2,0,0); s.render.resolution_x=1900; s.render.resolution_y=900; s.render.filepath='/home/claude/work/out/outfits.png'; bpy.ops.render.render(write_still=True)
