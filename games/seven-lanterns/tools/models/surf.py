from tex import *
T=dict(
 ice=dict(rock='Rock058',wall='japanese_stone_wall',floor='Snow010A',slab='large_grey_tiles'),
 jungle=dict(rock='mossy_rock',wall='mossy_stone_wall',floor='Ground037',slab='mossy_cobblestone'),
 stone=dict(rock='rock_face_03',wall='medieval_blocks_05',floor='Ground048',slab='monastery_stone_floor'),
 cistern=dict(rock='Rock035',wall='castle_wall_slates',floor='Rock020',slab='rock_tile_floor_02'),
 sand=dict(rock='sandstone_cracks',wall='rock_tile_floor',floor='Ground055S',slab='mixed_stone_tiles'),
 lava=dict(rock='dark_rock',wall='rock_wall_16',floor='tiger_rock',slab='volcanic_rock_tiles'),
 heart=dict(rock='rock_boulder_cracked',wall='castle_brick_07',floor='rock_pitted_mossy',slab='slab_tiles'))
names=sorted({n for t in T.values() for n in t.values()}|{'Metal021','Metal019','rusty_metal_04','Leather001','Leather003','Fabric028','Fabric012','Fabric016','marble_cliff_05','Bark012'})
with cf.ThreadPoolExecutor(6) as ex: R=dict(zip(names,ex.map(fetch,names)))
for n in names: print(n,''.join(sorted(R[n])),end=' | ')
O='../../assets/tex/';os.makedirs(O,exist_ok=True);tot=0
for n in names:
    f=R[n];c=img(f['c']);c.save(O+n+'_c.webp',quality=80,method=6);img(f['n']).save(O+n+'_n.jpg',quality=84,subsampling=0)
    g=lambda k,d:np.asarray(img(f[k],1024,'L')) if k in f else np.full((1024,1024),d,np.uint8)
    h=g('h',128).astype(float);lo,hi=np.percentile(h,[1,99]);h=np.clip((h-lo)/max(hi-lo,1)*255,0,255).astype(np.uint8)
    Image.fromarray(np.dstack([g('a',255),g('r',200),h])).save(O+n+'_p.jpg',quality=82,subsampling=0)
    tot+=sum(os.path.getsize(O+n+s) for s in('_c.webp','_n.jpg','_p.jpg'))
print('\ntotal MB',tot/1e6)
