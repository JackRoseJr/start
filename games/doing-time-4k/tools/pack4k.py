# joins pictures into one file: python3 pack4k.py out.pack in/*.webp
import sys,struct,json,os
def pack(out,fs):
    B=[];H=[];o=0
    for f in fs: b=open(f,'rb').read();H.append([os.path.basename(f).rsplit('.',1)[0],o,len(b)]);b+=b'\0'*((4-len(b)%4)%4);B.append(b);o+=len(b)
    h=json.dumps(H).encode();h+=b' '*((4-len(h)%4)%4);open(out,'wb').write(struct.pack('<I',len(h))+h+b''.join(B));print(out,os.path.getsize(out)//1024,'KB',len(fs))
if __name__=='__main__': pack(sys.argv[1],sorted(sys.argv[2:]))
