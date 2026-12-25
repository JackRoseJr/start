# DoingTime 4K: the walking, running, standing and talking clips, turned to face the game's way.
# Motion from the CMU Graphics Lab Motion Capture Database, by way of games/wanderkith/people/motion.json.
import json,base64,struct,gzip,numpy as np,sys
d=json.load(open('/home/claude/start/games/wanderkith/people/motion.json'));use=['walkA','walkC','walkOld','brisk','jog','run','idleA','idleB','idleE','idleOld','talkA','talkB'];H={};B=[];o=0
for k in use:
    c=d['clips'][k];q=np.frombuffer(base64.b64decode(c['q']),'<i2').reshape(-1,21,4);p=np.frombuffer(base64.b64decode(c['p']),'<i2').reshape(-1,3);st=2 if c['n']>100 else 1
    q=q[::st];p=p[:len(q)*st][::st];g=np.stack([q[...,2],q[...,1],-q[...,0],q[...,3]],-1).astype('<i2');pg=np.stack([p[...,2],p[...,1],-p[...,0]],-1).astype('<i2');H[k]={'n':len(q),'dur':c['dur'],'sp':c['sp'],'q':o};b=g.tobytes();H[k]['p']=o+len(b);b+=pg.tobytes();b+=b'\0'*((4-len(b)%4)%4);B.append(b);o+=len(b)
h=json.dumps(H).encode();h+=b' '*((4-len(h)%4)%4);raw=struct.pack('<I',len(h))+h+b''.join(B);open(sys.argv[1],'wb').write(gzip.compress(raw,9));print(len(raw),len(gzip.compress(raw,9)))
