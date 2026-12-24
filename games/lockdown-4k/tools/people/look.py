import sys,struct,json,numpy as np,bpy,math
ids=sys.argv[2:];out=sys.argv[1]
def load(id):
    b=open(f'out/{id}.bin','rb').read();n=struct.unpack('<I',b[:4])[0];h=json.loads(b[4:4+n]);o=4+n;V=h['v'];pad=lambda x:(x+3)&~3
    pos=np.frombuffer(b,'<i2',V*4,o).reshape(-1,4);o+=V*8;o+=V*4;uv=np.frombuffer(b,'<u2',V*2,o).reshape(-1,2)/65535;o+=V*4;o+=V*8;mo=np.frombuffer(b,'i1',h['m']*h['nm']*3,o).reshape(h['m'],h['nm'],3)/127*.04;o+=pad(h['m']*h['nm']*3);ix=np.frombuffer(b,'<u2',h['i']+h['p'],o).reshape(-1,3)
    return h,pos[:,:3]/32767*1.3+[0,1,0],uv,ix,mo
bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=12; s.cycles.use_denoising=True; s.view_settings.view_transform='Standard'; w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.35,.37,.4,1); w.node_tree.nodes['Background'].inputs[1].default_value=1.2
l=bpy.data.lights.new('s','SUN'); l.energy=2.6; l.angle=.3; o=bpy.data.objects.new('s',l); s.collection.objects.link(o); o.rotation_euler=(.8,-.5,0)
def put(id,x,y,rot,k=1,m=None,z0=0):
    h,v,uv,ix,mo=load(id); v=v.copy()
    if m is not None: v[:h['m']]+=mo[:,m]
    v=v*k; v[:,1]-=z0*k; c,sn=math.cos(rot),math.sin(rot); vv=[(p[0]*c-p[2]*sn+x,(p[2]*c+p[0]*sn),p[1]+y) for p in v]; me=bpy.data.meshes.new('m'); me.from_pydata([(a,b_,c_) for a,b_,c_ in vv],[],[tuple(map(int,f)) for f in ix]); u=me.uv_layers.new(); 
    for l,i in zip(u.data,ix.ravel()): l.uv=(uv[i][0],1-uv[i][1])
    for p in me.polygons: p.use_smooth=True
    m_=bpy.data.materials.new('m'); m_.use_nodes=True; N=m_.node_tree.nodes; t=N.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(f'/home/claude/work/ppl/out/{id}.webp',check_existing=True); b=N['Principled BSDF']; m_.node_tree.links.new(t.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.8; m_.node_tree.links.new(t.outputs[1],b.inputs['Alpha']); me.materials.append(m_); ob=bpy.data.objects.new('o',me); s.collection.objects.link(ob); return h
n=len(ids); per=int(__import__('os').environ.get('PER','8')); rows=-(-n//per)
for i,id in enumerate(ids):
    x=(i%per)*1.5; y=-(i//per)*2.15; h=put(id,x,y,.45); 
    if '--back' in sys.argv: pass
    put(id,x+.72,y+1.15,.55,2.9,None,h['eye']-.0)
cd=bpy.data.cameras.new('c'); cd.type='ORTHO'; W_=per*1.5+.1; H_=rows*2.15+.1; cd.ortho_scale=max(W_,H_); o=bpy.data.objects.new('c',cd); s.collection.objects.link(o); s.camera=o; o.location=(W_/2-.55,-20,2.0-H_/2); o.rotation_euler=(math.pi/2,0,0); s.render.resolution_x=int(230*per); s.render.resolution_y=int(230*per*H_/W_); s.render.filepath=out; bpy.ops.render.render(write_still=True)
