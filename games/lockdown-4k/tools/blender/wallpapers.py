import cairocffi as cairo, math, numpy as np, cv2
def surf(n,bg):
    s=cairo.ImageSurface(cairo.FORMAT_RGB24,n,n); c=cairo.Context(s); c.set_source_rgb(*bg); c.paint(); return s,c
def save(s,n,f):
    a=np.frombuffer(bytes(s.get_data()),np.uint8).reshape(n,n,4)[...,:3].astype(np.float32); r=np.random.default_rng(3)
    # paper fibre and fading that wraps round the edges
    def per(k,amp):
        g=r.normal(size=(k,k)).astype(np.float32); g=np.pad(g,2,mode='wrap'); b=cv2.resize(g,(n+4*n//k,)*2,interpolation=cv2.INTER_CUBIC); o=2*n//k; return b[o:o+n,o:o+n]*amp
    m=1+per(6,.03)+per(16,.03)+per(64,.022)+per(256,.02); a=np.clip(a*m[...,None],0,255).astype(np.uint8); cv2.imwrite('/home/claude/work/tx/'+f,a)
N=1024
def at(c,x,y,fn):
    for dx in(-N,0,N):
        for dy in(-N,0,N): c.save(); c.translate(x+dx,y+dy); fn(c); c.restore()
def leafp(c,l,w): c.move_to(0,0); c.curve_to(w,-l*.3,w,-l*.7,0,-l); c.curve_to(-w,-l*.7,-w,-l*.3,0,0); c.fill()
# 0 stripes with little boats
s,c=surf(N,(.78,.75,.68))
for i in range(8): c.set_source_rgb(.70,.665,.59); c.rectangle(i*128,0,58,N); c.fill(); c.set_source_rgb(.62,.57,.49); c.rectangle(i*128+4,0,3,N); c.rectangle(i*128+51,0,3,N); c.fill()
def boat(c):
    c.set_source_rgb(.47,.42,.37); c.move_to(-26,8); c.curve_to(-16,24,16,24,26,8); c.close_path(); c.fill(); c.rectangle(-1.5,-30,3,38); c.fill(); c.move_to(4,-28); c.line_to(22,3); c.line_to(4,3); c.fill(); c.move_to(-4,-20); c.line_to(-17,3); c.line_to(-4,3); c.fill()
for i in range(8):
    for j in range(4): at(c,i*128+93,j*256+64+(i%2)*128,boat)
save(s,N,'wp0.png')
# 1 sprigs
s,c=surf(N,(.80,.765,.69))
def sprig(c,a=0):
    c.rotate(a); c.set_line_width(3); c.set_source_rgb(.50,.52,.40); c.move_to(0,34); c.curve_to(-4,10,6,-8,0,-22); c.stroke()
    for k,(y,d) in enumerate(((22,1),(10,-1),(-2,1),(-10,-1))): c.save(); c.translate(0,y); c.rotate(d*1.0); leafp(c,22,6); c.restore()
    c.set_source_rgb(.66,.40,.38)
    for k in range(5): c.save(); c.translate(0,-28); c.rotate(k*2*math.pi/5); leafp(c,14,6); c.restore()
    c.set_source_rgb(.82,.66,.40); c.arc(0,-28,4,0,7); c.fill()
for i in range(8):
    for j in range(8): at(c,i*128+64*(j%2)+32,j*128+64,lambda c,i=i,j=j:sprig(c,.35*(1 if (i+j)%2 else -1)))
save(s,N,'wp1.png')
# 3 trellis
s,c=surf(N,(.70,.74,.64)); c.set_line_width(7); c.set_source_rgb(.57,.62,.50)
for k in range(-8,17): 
    c.move_to(k*128,0); c.line_to(k*128+N,N); c.stroke(); c.move_to(k*128,0); c.line_to(k*128-N,N); c.stroke()
def ivy(c):
    c.set_source_rgb(.36,.45,.29)
    for k in range(6): c.save(); c.rotate(k*1.05+.3); leafp(c,30,11); c.restore()
    c.set_source_rgb(.85,.82,.72); c.arc(0,0,7,0,7); c.fill()
for i in range(8):
    for j in range(16): at(c,i*128+64*(j%2),j*64,ivy) if (i*3+j)%2==0 else None
save(s,N,'wp3.png')
# 4 damask
s,c=surf(N,(.50,.40,.34))
def dam(c):
    c.set_source_rgb(.61,.50,.41)
    for sg in(-1,1):
        c.save(); c.scale(sg,1)
        c.move_to(0,-108); c.curve_to(26,-80,14,-58,40,-46); c.curve_to(70,-34,64,0,34,-4); c.curve_to(52,-14,40,-30,26,-22); c.curve_to(8,-12,28,14,50,14); c.curve_to(74,18,70,56,40,58); c.curve_to(54,46,48,30,34,34); c.curve_to(16,42,12,70,0,108); c.close_path(); c.fill()
        for y,a in((-60,1.0),(62,2.1)): c.save(); c.translate(48,y); c.rotate(a); leafp(c,34,10); c.restore()
        c.restore()
    c.set_source_rgb(.50,.40,.34); c.save(); c.translate(0,24); leafp(c,54,11); c.restore()
for i in range(4):
    for j in range(8): at(c,i*256+128*(j%2),j*128,dam) if True and j%2==0 or True and j%2==1 else None
save(s,N,'wp4.png')
# posters and papers for the walls
def poster(f,w,h,draw):
    s=cairo.ImageSurface(cairo.FORMAT_RGB24,w,h); c=cairo.Context(s); draw(c,w,h); a=np.frombuffer(bytes(s.get_data()),np.uint8).reshape(h,s.get_stride()//4,4)[:,:w,:3].astype(np.float32); r=np.random.default_rng(len(f)); n=cv2.GaussianBlur(r.normal(size=(h,w)).astype(np.float32),(0,0),12)*8; n2=r.normal(size=(h,w)).astype(np.float32)
    a=a*(1+n[...,None]*.12)+n2[...,None]*4
    for k in range(4): # folds
        x=int(w*(k+1)/5); a[:,x:x+2]*=1.07; a[:,x-2:x]*=.9
        if k<3: y=int(h*(k+1)/4); a[y:y+2]*=1.07; a[y-2:y]*=.9
    cv2.imwrite('/home/claude/work/tx/'+f,np.clip(a,0,255).astype(np.uint8))
def T(c,s,x,y,z,col,font='DejaVu Sans Condensed',b=1,al=0):
    c.select_font_face(font,0,b); c.set_font_size(z); c.set_source_rgb(*col); e=c.text_extents(s); c.move_to(x-(e[2]/2+e[0] if al==0 else 0),y); c.show_text(s)
def p1(c,w,h): c.set_source_rgb(.82,.76,.62); c.paint(); c.set_source_rgb(.62,.12,.09); c.rectangle(0,0,w,h*.24); c.fill(); T(c,'CURFEW',w/2,h*.17,74,(.93,.88,.76)); T(c,'18:00',w/2,h*.47,120,(.12,.11,.11)); T(c,'ALL STREETS',w/2,h*.62,42,(.12,.11,.11)); T(c,'BY ORDER OF THE',w/2,h*.78,26,(.2,.18,.17)); T(c,'GREY COATS',w/2,h*.87,40,(.62,.12,.09))
def p2(c,w,h): c.set_source_rgb(.88,.84,.74); c.paint(); T(c,'MISSING',w/2,h*.14,66,(.15,.13,.12)); c.set_source_rgb(.42,.39,.35); c.rectangle(w*.2,h*.2,w*.6,h*.46); c.fill(); c.set_source_rgb(.66,.6,.53); c.arc(w/2,h*.38,w*.12,0,7); c.fill(); c.set_source_rgb(.25,.22,.2); c.arc(w/2,h*.66,w*.22,math.pi,0); c.fill(); c.arc(w/2,h*.355,w*.125,math.pi,0); c.fill(); [ (c.set_source_rgb(.35,.32,.29),c.rectangle(w*.16,h*(.73+i*.05),w*(.68-(i%3)*.12),5),c.fill()) for i in range(4)]
def p3(c,w,h): c.set_source_rgb(.16,.27,.33); c.paint(); c.set_source_rgb(.85,.62,.25); c.arc(w/2,h*.42,w*.3,0,7); c.fill(); c.set_source_rgb(.10,.16,.2); c.move_to(0,h*.58); [c.line_to(x,h*(.58-.14*abs(math.sin(x*.021)))) for x in range(0,w+20,20)]; c.line_to(w,h); c.line_to(0,h); c.fill(); T(c,'VISIT THE COAST',w/2,h*.82,40,(.93,.87,.72)); T(c,'by tram and by ferry',w/2,h*.9,24,(.93,.87,.72),b=0)
def p4(c,w,h): c.set_source_rgb(.85,.8,.68); c.paint(); T(c,'BREAD',w/2,h*.2,84,(.55,.2,.1)); c.set_source_rgb(.72,.48,.22); c.save(); c.translate(w/2,h*.45); c.scale(1.7,1); c.arc(0,0,78,0,7); c.fill(); c.restore(); c.set_source_rgb(.55,.32,.13); c.set_line_width(9); [ (c.move_to(w/2-80+i*50,h*.4),c.line_to(w/2-60+i*50,h*.5),c.stroke()) for i in range(4)]; T(c,'one loaf per household',w/2,h*.74,29,(.2,.16,.13),b=0); T(c,'queue here',w/2,h*.84,40,(.2,.16,.13))
def p5(c,w,h): c.set_source_rgb(.9,.87,.8); c.paint(); c.set_line_width(4); [ (c.set_source_rgb(.55,.66,.72),c.move_to(20,h*(.12+i*.075)),c.line_to(w-20,h*(.12+i*.075)),c.stroke()) for i in range(11)]; [ (c.set_source_rgb(.2,.2,.32),c.move_to(40,h*(.11+i*.075)),[c.line_to(40+x,h*(.11+i*.075)-6*abs(math.sin(x*.19+i))) for x in range(0,int(w*(.8-.1*(i%4))),6)],c.stroke()) for i in range(9)]
for f,p in(('ps1.png',p1),('ps2.png',p2),('ps3.png',p3),('ps4.png',p4),('ps5.png',p5)): poster(f,360,520,p)
