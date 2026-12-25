from PIL import Image,ImageFilter
import numpy as np,cv2,os
G='./games/';O='./games/elk-river-bandit-4k/gfx/data/t/';Z='./work/dl/ez/package/src/lib/assets/bark/'
S='seven-lanterns/assets/tex/'
T=dict(wood=('shared/surf/plank_c.webp','shared/surf/plank_n.webp'),boards=('shared/surf/boards_c.webp','shared/surf/boards_n.webp'),rust=('bedlam-99/tx/rust_c.webp','bedlam-99/tx/rust_n.webp'),steel=(S+'Metal021_c.webp',S+'Metal021_n.jpg'),rustp=(S+'rusty_metal_04_c.webp',S+'rusty_metal_04_n.jpg'),tin=('first-loaf/assets/tin_c.webp','first-loaf/assets/tin_n.webp'),conc=('bedlam-99/tx/concrete2_c.webp','bedlam-99/tx/concrete2_n.webp'),brick=(S+'castle_brick_07_c.webp',S+'castle_brick_07_n.jpg'),stone=(S+'castle_wall_slates_c.webp',S+'castle_wall_slates_n.jpg'),mstone=(S+'mossy_stone_wall_c.webp',S+'mossy_stone_wall_n.jpg'),plaster=('first-loaf/assets/plaster_c.webp','first-loaf/assets/plaster_n.webp'),slate=('first-loaf/assets/slate_c.webp','first-loaf/assets/slate_n.webp'),tile=('first-loaf/assets/tile_c.webp','first-loaf/assets/tile_n.webp'),thatch=('first-loaf/assets/thatch_c.webp','first-loaf/assets/thatch_n.webp'),
 sand=('first-loaf/assets/sand_c.webp','first-loaf/assets/sand_n.webp'),gravel=('first-loaf/assets/gravel_c.webp','first-loaf/assets/gravel_n.webp'),mud=('first-warm-rain/tex/mud_c.jpg','first-warm-rain/tex/mud_n.jpg'),grass=('first-warm-rain/tex/grass_c.jpg','first-warm-rain/tex/grass_n.jpg'),litter=('first-warm-rain/tex/litter_c.jpg','first-warm-rain/tex/litter_n.jpg'),autumn=('first-loaf/assets/litter_c.webp','first-loaf/assets/litter_n.webp'),snow=('first-warm-rain/tex/snow_c.jpg','first-warm-rain/tex/snow_n.jpg'),ice=('shared/surf/ice_c.webp','shared/surf/ice_n.webp'),cliff=(S+'marble_cliff_05_c.webp',S+'marble_cliff_05_n.jpg'),redrock=(S+'rock_face_03_c.webp',S+'rock_face_03_n.jpg'),mossrock=(S+'mossy_rock_c.webp',S+'mossy_rock_n.jpg'),moss=(S+'Ground037_c.webp',S+'Ground037_n.jpg'),needles=(S+'Ground048_c.webp',S+'Ground048_n.jpg'),lava=(S+'Rock058_c.webp',S+'Rock058_n.jpg'),fabric=('shared/surf/canvas_c.webp','shared/surf/canvas_n.webp'),
 bpine=(Z+'pine_color_1k.jpg',Z+'pine_normal_1k.jpg'),boak=(Z+'oak_color_1k.jpg',Z+'oak_normal_1k.jpg'),bbirch=(Z+'birch_color_1k.jpg',Z+'birch_normal_1k.jpg'),bwillow=(Z+'willow_color_1k.jpg',Z+'willow_normal_1k.jpg'))
import json
info={}
for k,(c,n) in T.items():
    c=c if c[0]=='/' else G+c;n=n if n[0]=='/' else G+n
    im=Image.open(c).convert('RGB').resize((1024,1024),Image.LANCZOS);a=np.asarray(im).astype(np.float32)/255;lum=(a@np.array([.3,.6,.1],np.float32))
    nm=Image.open(n).convert('RGB').resize((1024,1024),Image.LANCZOS)
    # height guess from the picture lives in the normal map's blue: normals rebuild blue in the shader
    b=np.asarray(nm).copy();h=cv2.GaussianBlur(lum,(0,0),1.2)-cv2.GaussianBlur(lum,(0,0),40);h=np.clip(.5+h/(h.std()*5),0,1);b[...,2]=(h*255).astype(np.uint8)
    im.save(O+k+'_c.webp',quality=80,method=5);Image.fromarray(b).save(O+k+'_n.webp',quality=82,method=5);info[k]=[round(float(x),3) for x in (a**2.2).mean((0,1))]
json.dump(info,open('./work/texinfo.json','w'));print(info)
