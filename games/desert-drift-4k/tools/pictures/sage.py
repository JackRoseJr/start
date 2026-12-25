import sys; sys.path.insert(0,'../models')
from lib import *
import math,random
def shrub(kind,sd):
    reset(); rnd=random.Random(sd); tw=[]; lv=bmesh.new(); st=bmesh.new()
    def seg(a,b,r0,r1):
        d=(b-a).normalized(); u=d.cross(V((.3,1,.2))).normalized(); w=d.cross(u); A=[st.verts.new(a+(u*math.cos(k*2.094)+w*math.sin(k*2.094))*r0) for k in range(3)]; B=[st.verts.new(b+(u*math.cos(k*2.094)+w*math.sin(k*2.094))*r1) for k in range(3)]
        for k in range(3): st.faces.new((A[k],A[(k+1)%3],B[(k+1)%3],B[k]))
    def leaf(p,d,s):
        u=d.cross(V((rnd.random(),rnd.random(),rnd.random()))).normalized(); lv.faces.new((lv.verts.new(p),lv.verts.new(p+d*s*.5+u*s*.16),lv.verts.new(p+d*s),lv.verts.new(p+d*s*.5-u*s*.16)))
    def grow(p,d,L,r,dep):
        n=4; 
        for i in range(n):
            d2=(d+V((rnd.gauss(0,.16),rnd.gauss(0,.16),rnd.gauss(.03,.12)))).normalized(); q=p+d2*L/n; seg(p,q,r*(1-.18*i),r*(1-.18*(i+1))); 
            if dep<=1:
                for _ in range(16 if kind=='sage' else 2): t=rnd.random(); dd=(d2+V((rnd.gauss(0,.8),rnd.gauss(0,.8),rnd.gauss(.3,.6)))).normalized(); leaf(p.lerp(q,t),dd,rnd.uniform(.018,.042) if kind=='sage' else rnd.uniform(.01,.03))
            if dep>0 and i>0:
                for _ in range(2): ax=(d2+V((rnd.gauss(0,.62),rnd.gauss(0,.62),rnd.gauss(.1,.35)))).normalized(); grow(q,ax,L*rnd.uniform(.5,.72),r*.5,dep-1)
            p,d=q,d2
    for i in range(9): a=rnd.uniform(0,6.28); s=rnd.uniform(.15,1.0); grow(V((math.cos(a)*.03,math.sin(a)*.03,0)),V((math.cos(a)*s,math.sin(a)*s*.6,1)).normalized(),rnd.uniform(.42,.62),.012,3)
    COL['wd']=(.30,.23,.17) if kind=='sage' else (.42,.31,.20); COL['lf']=(.36,.40,.27) if kind=='sage' else (.55,.42,.25)
    a=fin(st,'st','wd'); b=fin(lv,'lv','lf',False)
    for o in (a,b): o.data.materials[0].use_backface_culling=False
    if kind=='sage':
        m=b.data.materials[0]; nt=m.node_tree; ob=nt.nodes.new('ShaderNodeNewGeometry'); cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(.22,.27,.15,1); cr.color_ramp.elements[1].color=(.52,.54,.40,1); nt.links.new(ob.outputs['Random Per Island'],cr.inputs[0]); nt.links.new(cr.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
    vs=[v.co for v in a.data.vertices]+[v.co for v in b.data.vertices]; x0,x1=min(v.x for v in vs),max(v.x for v in vs); z1=max(v.z for v in vs); w=max(x1-x0,z1*1.43)*1.02
    sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=48; sc.cycles.use_denoising=False; sc.render.film_transparent=True; sc.render.resolution_x=1024; sc.render.resolution_y=716; sc.view_settings.view_transform='Standard'
    wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; nt=wd.node_tree; bg=nt.nodes.get('Background') or nt.nodes.new('ShaderNodeBackground'); ou=nt.nodes.get('World Output') or nt.nodes.new('ShaderNodeOutputWorld'); nt.links.new(bg.outputs[0],ou.inputs[0]); bg.inputs[0].default_value=(1,1,1,1); bg.inputs[1].default_value=1.25
    cam=bpy.data.cameras.new('c'); co=link(bpy.data.objects.new('c',cam)); sc.camera=co; cam.type='ORTHO'; cam.ortho_scale=w; co.location=((x0+x1)/2,-8,w*716/1024/2-.005); co.rotation_euler=(math.pi/2,0,0)
    sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'; sc.render.filepath=f'./{kind}.png'; bpy.ops.render.render(write_still=True); print(kind,len(a.data.polygons),len(b.data.polygons))
shrub('sage',3); shrub('dry',8)
