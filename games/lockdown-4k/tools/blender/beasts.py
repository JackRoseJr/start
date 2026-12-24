# dog, cat, rat and mouse: skin-modifier bodies with real fur, posed frame by frame -> spr/<kind>_<frame>.png
from kit import *
import kit
brass=lambda:mat(None,(.62,.42,.14),metal=1,rough=.3,dirt=.2)
def fur_mat(c,c2,tip,sad=None,z0=0,z1=1,sc=9.):
    m=bpy.data.materials.new('fur'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']; b.inputs['Roughness'].default_value=.62
    tc=n.new('ShaderNodeTexCoord'); ns=n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=sc*.02; ns.inputs['Detail'].default_value=4; r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.40; r.color_ramp.elements[1].position=.62; r.color_ramp.elements[0].color=(*c,1); r.color_ramp.elements[1].color=(*c2,1); l.new(tc.outputs['Object'],ns.inputs['Vector']); l.new(ns.outputs['Fac'],r.inputs['Fac'])
    hi=n.new('ShaderNodeHairInfo'); mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'; l.new(hi.outputs['Intercept'],mx.inputs['Factor']); base=r.outputs['Color']
    if sad:   # a dark saddle along the back
        sx=n.new('ShaderNodeSeparateXYZ'); l.new(tc.outputs['Object'],sx.inputs[0]); mr2=n.new('ShaderNodeMapRange'); mr2.inputs[1].default_value=z0; mr2.inputs[2].default_value=z1; ad=n.new('ShaderNodeMath'); ad.operation='ADD'; ad.inputs[1].default_value=0; mu=n.new('ShaderNodeMath'); mu.operation='MULTIPLY_ADD'; mu.inputs[1].default_value=5.; mu.inputs[2].default_value=-2.5; l.new(ns.outputs['Fac'],mu.inputs[0]); l.new(sx.outputs['Z'],ad.inputs[0]); l.new(mu.outputs[0],ad.inputs[1]); l.new(ad.outputs[0],mr2.inputs[0]); m2=n.new('ShaderNodeMix'); m2.data_type='RGBA'; l.new(mr2.outputs[0],m2.inputs['Factor']); l.new(base,m2.inputs[6]); m2.inputs[7].default_value=(*sad,1); base=m2.outputs[2]
    l.new(base,mx.inputs[6]); mt=n.new('ShaderNodeMix'); mt.data_type='RGBA'; mt.inputs['Factor'].default_value=.35; l.new(base,mt.inputs[6]); mt.inputs[7].default_value=(*tip,1); l.new(mt.outputs[2],mx.inputs[7]); hv=n.new('ShaderNodeHueSaturation'); mr=n.new('ShaderNodeMapRange'); mr.inputs[3].default_value=.65; mr.inputs[4].default_value=1.3; l.new(hi.outputs['Random'],mr.inputs[0]); l.new(mr.outputs[0],hv.inputs['Value']); l.new(mx.outputs[2],hv.inputs['Color']); l.new(hv.outputs[0],b.inputs['Base Color']); return m
def skin(chains,m,sub=2,name='b'):
    """chains: list of [(x,y,z,rx,rz),...] sharing coordinates where they join"""
    me=bpy.data.meshes.new(name); V=[]; E=[]; R=[]; key={}
    def vid(p):
        k=tuple(round(q,3) for q in p[:3])
        if k not in key: key[k]=len(V); V.append(p[:3]); R.append((p[3],p[4] if len(p)>4 else p[3]))
        return key[k]
    for ch in chains:
        ids=[vid(p) for p in ch]; E+=[(a,b) for a,b in zip(ids,ids[1:]) if a!=b]
    me.from_pydata(V,E,[]); o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); s=o.modifiers.new('s','SKIN'); s.branch_smoothing=.6; s.use_smooth_shade=True
    for i,(a,b) in enumerate(R): me.skin_vertices[0].data[i].radius=(a,b)
    me.skin_vertices[0].data[0].use_root=True; q=o.modifiers.new('u','SUBSURF'); q.levels=q.render_levels=sub; dg=bpy.context.evaluated_depsgraph_get(); me2=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o); o=bpy.data.objects.new(name,me2); bpy.context.scene.collection.objects.link(o); me2.materials.clear(); me2.materials.append(m)
    for p in me2.polygons: p.use_smooth=True
    return o
def fur(o,n,L,seed=1,rough=.3,child=24,rad=.09,back=(-.7,0,-.35)):
    # strands laid along the body by hand: cheap, stable, and combed the right way
    import numpy as np
    me=o.data; me.calc_loop_triangles(); T=np.array([t.vertices[:] for t in me.loop_triangles]); P=np.array([v.co[:] for v in me.vertices]); N=np.array([v.normal[:] for v in me.vertices]); a,b,c=P[T[:,0]],P[T[:,1]],P[T[:,2]]; A=np.linalg.norm(np.cross(b-a,c-a),axis=1); r=np.random.default_rng(seed); k=r.choice(len(T),n,p=A/A.sum()); u=r.random((n,2)); f=u.sum(1)>1; u[f]=1-u[f]; w=np.stack([1-u.sum(1),u[:,0],u[:,1]],1); p=(P[T[k]]*w[...,None]).sum(1); nn=(N[T[k]]*w[...,None]).sum(1); nn/=np.linalg.norm(nn,axis=1,keepdims=True)
    B=np.array(back); t=B-nn*(nn@B)[:,None]; t/=np.maximum(np.linalg.norm(t,axis=1,keepdims=True),1e-3); ln=(L(p) if callable(L) else np.full(n,L))*(.6+.7*r.random(n)); j=r.normal(0,rough,(n,3)); d=nn*.42+t*1.0+j; d/=np.linalg.norm(d,axis=1,keepdims=True)
    cu=bpy.data.hair_curves.new('fur'); cu.add_curves([4]*n); q=np.zeros((n,4,3)); 
    for i in range(4): s=i/3; q[:,i]=p-nn*.06+(d*s+t*.35*s*s)*ln[:,None]
    cu.attributes['position'].data.foreach_set('vector',q.astype(np.float32).ravel()); ra=cu.attributes.get('radius') or cu.attributes.new('radius','FLOAT','POINT'); ra.data.foreach_set('value',np.tile(np.array([rad,rad*.85,rad*.55,rad*.08],np.float32),n)); h=bpy.data.objects.new('fur',cu); bpy.context.scene.collection.objects.link(h); cu.materials.append(o.data.materials[0]); return h
def leg2(h,f,L1,L2,bend):   # knee between hip h and foot f
    dx,dz=f[0]-h[0],f[2]-h[2]; d=min(math.hypot(dx,dz),(L1+L2)*.995); a=math.acos(max(-1,min(1,(L1*L1+d*d-L2*L2)/(2*L1*d)))); t=math.atan2(dz,dx)+bend*a; return (h[0]+math.cos(t)*L1,(h[1]+f[1])/2,h[2]+math.sin(t)*L1)
def paw(ph,stride,lift):    # position along a step: planted half the time
    ph%=1.
    if ph<.5: return stride*(.5-ph*2),0.
    k=(ph-.5)*2; return stride*(k-.5),lift*math.sin(k*math.pi)
eyeb=lambda:mat(None,(.02,.012,.008),rough=.08,dirt=0,bump=0)
def quad(S,pose,ph=0,k=1.):
    """S: proportions; pose: walk run stand alert sit"""
    m=fur_mat(*S['col'],S.get('sad'),S['h']*.86,S['h']*1.22); dark=mat(None,(.018,.014,.013),rough=.45,dirt=0,bump=0); H=S['h']; Lb=S['l']; bw=S['w']; run=pose=='run'; bob=(math.sin(ph*TAU*2)*.35 if pose=='walk' else math.sin(ph*TAU)*1.4 if run else 0)*k; arch=(math.sin(ph*TAU+.6)*S['arch'] if run else 0); z=H+bob; fx,rx=Lb*.40,-Lb*.42; tw=math.sin(ph*TAU)*.10 if pose in('walk','run') else 0; sit=pose=='sit'
    zf=z+(-arch*.4); zr=z+(arch*.6)-(H*.40 if sit else 0); rx2=rx+(H*.10 if sit else 0); mid=(fx+rx)/2; hdz=S['head'][1]*(1.0 if pose!='run' else .55)+(1.0*k if pose=='alert' else 0); hdx=S['head'][0]*(1.12 if run else 1)
    sp=[(rx2-bw*1.05,0,zr-.1*k,bw*.30,bw*.34),(rx2-bw*.55,0,zr+.1*k,bw*.70,bw*.76),(rx2,0,zr,bw*.92,bw*1.0),(mid,0,(zf+zr)/2+arch*.8+S['tuck']*.35,bw*.86,bw*.92*(1-S['tuck']*.05)),(fx*.62,0,zf-.15*k,bw*1.0,bw*1.14),(fx,0,zf+.1*k,bw*.86,bw*1.02)]
    nk=[(fx,0,zf+.1*k,bw*.86,bw*1.02),(fx+hdx*.45,0,zf+hdz*.52,bw*.52,bw*.62),(fx+hdx*.82,0,zf+hdz*.93,S['hr']*.80,S['hr']*.82)]
    hc=(fx+hdx,zf+hdz); hd=[(fx+hdx*.82,0,zf+hdz*.93,S['hr']*.80,S['hr']*.82),(hc[0],0,hc[1]+.1*k,S['hr']*1.0,S['hr']*.98),(hc[0]+S['hr']*.85,0,hc[1]-S['hr']*.12,S['hr']*.70,S['hr']*.70),(hc[0]+S['hr']*1.1+S['muz']*.45,0,hc[1]-S['hr']*.36,S['mr']*1.05,S['mr']*1.0),(hc[0]+S['hr']*1.1+S['muz'],0,hc[1]-S['hr']*.42,S['mr']*.72,S['mr']*.74)]
    ch=[sp,nk,hd]; o=skin(ch,m); parts=[o]
    # legs: the trot moves diagonal pairs together, the gallop gathers and stretches
    off=(0,.5,.5,0) if pose=='walk' else (.0,.12,.52,.62); st=S['stride']*(1.75 if run else 1); lift=S['lift']*(1.6 if run else 1)
    for i in range(4):
        fr=i<2; sd=-1 if i%2==0 else 1; hx=(fx*.98 if fr else rx2+.2*k); hz=(zf if fr else zr)-bw*.35; y=sd*bw*.55
        if pose in('walk','run'): dx,dz=paw(ph+off[i],st,lift)
        else: dx,dz=((.3 if fr else -.9)*k*(1 if sd<0 else .5),0)
        if sit and not fr: dx,dz=2.6*k,0
        ft=(hx+dx+(0 if fr else -.8*k),y,S['pw']+dz); L=max(1,hz-S['pw']); r=S['lr']
        if fr: kn=leg2((hx,y,hz),ft,L*.56,L*.52,-1); parts.append(skin([[(hx,y*.8,hz+bw*.35,r*1.9,r*2.3),(hx-.2*k,y,hz-L*.12,r*1.5,r*1.8),(kn[0],y,kn[2],r*.98),(ft[0]-.2*k,y,ft[2]+r*.9,r*.72),(ft[0]+r*.9,y,ft[2]-r*.10,r*.98,r*.72)]],m))
        else:
            hk=(ft[0]-1.5*k,y,ft[2]+S['hock']+dz*.3); kn=leg2((hx,y,hz),hk,L*.46,L*.44,1); parts.append(skin([[(hx,y*.8,hz+bw*.25,r*2.4,r*2.9),(kn[0],y,kn[2],r*1.55,r*1.75),(hk[0],y,hk[2],r*.72),(ft[0],y,ft[2]+r*.5,r*.66),(ft[0]+r*1.2,y,ft[2]-r*.10,r*.98,r*.72)]],m))
    tl=S['tail']; w=math.sin(ph*TAU*(1 if pose!='stand' else 1))*.6*k; up=S['tup']+(.5 if pose=='alert' else -.25 if run else 0); T=[]; x0,z0=rx2-bw*.75,zr+bw*.35
    for i in range(6): q=i/5; T.append((x0-tl*q*math.cos(up*q),w*q,z0+tl*q*math.sin(up*q)-S['droop']*math.sin(q*math.pi)*.5,S['tr']*(1-.55*q)))
    parts.append(skin([T],m)); er=S['ear']
    for sd in(-1,1):
        y=sd*S['hr']*.62; bx,bz=hc[0]-S['hr']*.25,hc[1]+S['hr']*.62; lean=-.35 if pose!='alert' else .12
        if S.get('flop'): parts.append(skin([[(bx,y*.9,bz+.15*k,er*.36,er*.2),(bx+er*.1,y*1.3,bz+er*.35,er*.38,er*.16),(bx+er*.45,y*1.55,bz-er*.05,er*.24,er*.12)]],m,1))
        elif S.get('round'): parts.append(ball(bx,y*1.1,bz+er*.45,er*.62,mat(None,(.30,.17,.14),rough=.6,dirt=0,bump=0),(1,.35,1)))
        else: parts.append(skin([[(bx,y,bz-.1*k,er*.46,er*.50),(bx+lean*er*.5,y*1.08,bz+er*.55,er*.30,er*.36),(bx+lean*er,y*1.12,bz+er*1.28,er*.05,er*.05)]],m,1))
        ex,ez=hc[0]+S['hr']*.72,hc[1]+S['hr']*.22; ball(ex,sd*S['hr']*.56,ez,S['er'],S['eye'] or eyeb()); 
        if S['eye']: ball(ex+S['er']*.45,sd*S['hr']*.60-(0 if sd>0 else .1*S['er']),ez,S['er']*.62,eyeb(),(.7,1,1.2))
    nx=hc[0]+S['hr']*1.1+S['muz']-S['mr']*.12; ball(nx,0,hc[1]-S['hr']*.30,S['mr']*.42,dark,(.8,1.1,.8))
    if S.get('mouth') and pose in('run','alert'): parts.append(skin([[(hc[0]+S['hr']*.7,0,hc[1]-S['hr']*.72,S['mr']*.6),(hc[0]+S['hr']+S['muz']*.8,0,hc[1]-S['hr']*.98,S['mr']*.42)]],m)); ball(hc[0]+S['hr']+S['muz']*.6,0,hc[1]-S['hr']*.72,S['mr']*.52,mat(None,(.55,.16,.16),rough=.3,dirt=0,bump=0),(1.7,.7,.25)); [cone4(hc[0]+S['hr']+S['muz']*.95,sd*S['mr']*.42,hc[1]-S['hr']*.62,-S['mr']*.5) for sd in(-1,1)]
    if S.get('collar'): 
        cx,cz=fx+hdx*.60,zf+hdz*.66; c=bpy.ops.mesh.primitive_torus_add(major_radius=bw*.60,minor_radius=.30*k,location=(cx,0,cz)); c=bpy.context.object; c.rotation_euler=(0,math.atan2(hdx,hdz)-.1,0); c.scale=(1,1,2.0); c.data.materials.append(mat('leather',(.30,.10,.06),rough=.5) if 0 else mat(None,(.22,.05,.03),rough=.5,dirt=.3)); ball(cx+bw*.5,-bw*.25,cz-bw*.55,.55*k,brass())
    if S.get('whisk'): 
        for sd in(-1,1):
            for q in(-1,0,1): p=(nx-S['mr']*.6,sd*S['mr']*.7,hc[1]-S['hr']*.45); tube([p,(p[0]+.3*k,p[1]+sd*S['hr']*1.0,p[2]+q*S['hr']*.35)],.018*k*S['hr']**.5,mat(None,(.7,.7,.68),dirt=0,bump=0))
    import numpy as np
    eyes=np.array([[hc[0]+S['hr']*.72,sd*S['hr']*.56,hc[1]+S['hr']*.22] for sd in(-1,1)]); nose=np.array([nx,0,hc[1]-S['hr']*.30])
    def body(p): d=np.linalg.norm(p[:,None]-eyes[None],axis=2).min(1); q=np.linalg.norm(p-nose,axis=1); hd=np.linalg.norm(p-np.array([hc[0],0,hc[1]]),axis=1); return S['fur']*np.clip((d-S['er']*1.05)/(S['er']*2.2),.02,1)*np.clip((q-S['mr']*.7)/(S['mr']*3),.08,1)*(.42+.58*np.clip((hd-S['hr']*1.1)/(S['hr']*2.),0,1))*(1+.35*np.clip((S['h']*.9-p[:,2])/(S['h']*.3),0,1)*(p[:,0]<fx*1.2)*(hd>S['hr']*2.4))
    legs=lambda p: S['fur']*(.26+.74*np.clip((p[:,2]-S['h']*.42)/(S['h']*.35),0,1))
    for i,p in enumerate(parts):
        if p.type=='MESH' and p.data.materials and p.data.materials[0]==m: 
            ar=sum(f.area for f in p.data.polygons); L=body if i==0 else legs if i<5 else S['fur']*S.get('tf',1.) if i==5 else S['fur']*.26; fur(p,int(min(30000,ar*S['dens'])),L,i+3,rough=.16,rad=S['frad'],back=(-.9,0,-.45) if i<5 or i>5 else (-1,0,-.1))
def cone4(x,y,z,h): return lathe(x,y,z,[(abs(h)*.22,0),(0,h)],mat(None,(.8,.76,.62),rough=.3,dirt=0,bump=0),8)
TAU=math.pi*2
DOG=dict(col=((.110,.055,.024),(.21,.115,.052),(.34,.21,.11)),sad=(.006,.005,.005),tf=1.7,h=14.4,l=22,w=3.7,arch=1.6,tuck=2.,head=(6.6,7.2),hr=2.75,muz=3.2,mr=1.25,stride=9.,lift=2.4,pw=.9,lr=.92,hock=4.4,tail=10.5,tup=-1.05,droop=-1.4,tr=.85,ear=3.6,er=.40,eye=None,mouth=1,collar=1,dens=62.,fur=1.0,frad=.06)
CAT=dict(col=((.17,.055,.014),(.36,.15,.045),(.55,.30,.13)),h=9.6,l=15.5,w=2.55,arch=1.,tuck=1.,head=(3.6,3.5),hr=2.05,muz=.75,mr=.78,stride=5.2,lift=1.4,pw=.6,lr=.60,hock=2.7,tail=11.5,tup=1.15,droop=.2,tr=.62,ear=1.8,er=.44,eye='g',whisk=1,dens=110.,fur=.75,frad=.045)
RAT=dict(tf=.12,col=((.045,.034,.026),(.095,.072,.055),(.20,.16,.12)),h=2.9,l=7.8,w=1.75,arch=.4,tuck=0.,head=(2.3,.35),hr=1.15,muz=1.15,mr=.45,stride=2.2,lift=.6,pw=.35,lr=.30,hock=.8,tail=8.5,tup=-.12,droop=.0,tr=.22,ear=1.0,er=.2,eye=None,round=1,whisk=1,dens=260.,fur=.42,frad=.028)
MOUSE=dict(RAT,col=((.20,.13,.085),(.34,.23,.15),(.52,.38,.27)),h=2.6,l=5.6,w=1.8,head=(1.7,.9),hr=1.2,muz=.75,ear=1.35,tail=7.,er=.24,tup=.25)
JOBS={}
for i in range(8): JOBS[f'dog_w{i}']=('dog','walk',i/8); JOBS[f'dog_r{i}']=('dog','run',i/8); JOBS[f'cat_w{i}']=('cat','walk',i/8)
for i in range(2): JOBS[f'dog_s{i}']=('dog','sit',i*.5+.25); JOBS[f'dog_a{i}']=('dog','alert',i*.5+.25); JOBS[f'cat_s{i}']=('cat','sit',i*.5+.25); JOBS[f'cat_a{i}']=('cat','alert',i*.5+.25); JOBS[f'mouse_{i}']=('mouse','stand',i*.5+.25)
for i in range(4): JOBS[f'rat_w{i}']=('rat','walk',i/4)
BOX={'dog':(-27,25,-3,31,8),'cat':(-22,15,-3,25,10),'rat':(-15,9,-2,7,16),'mouse':(-14,9,-2,8,14)}
def beast(n):
    k,pose,ph=JOBS[n]; reset(); random.seed(5); b=BOX[k]; S=dict({'dog':DOG,'cat':CAT,'rat':RAT,'mouse':MOUSE}[k])
    if S['eye']: S['eye']=mat(None,(.30,.42,.08),rough=.08,dirt=0,bump=0)
    quad(S,pose,ph,{'dog':1.,'cat':.62,'rat':.22,'mouse':.22}[k]); lights(b[0],b[1],b[2],b[3]) if 0 else None
    w=bpy.data.worlds.new('w'); s=bpy.context.scene; s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.9,.95,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.6
    for loc,e,c in(((-40,-60,60),42000,(1,.95,.88)),((50,-30,40),16000,(.85,.92,1)),((0,50,50),30000,(1,1,1))): l=bpy.data.lights.new('a','AREA'); l.size=30; l.energy=e*2.7; l.color=c; o=bpy.data.objects.new('a',l); s.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector((0,0,10))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    cam(*b); render(n,24)
if __name__=='__main__':
    a=[x for x in sys.argv[1:] if x!='-f'] or list(JOBS)
    for n in a:
        if '-f' in sys.argv or not os.path.exists(OUT+n+'.png'):
            try: beast(n)
            except Exception as e: import traceback; print('FAIL',n,repr(e)[:200],traceback.extract_tb(e.__traceback__)[-1][1:3],flush=True)
