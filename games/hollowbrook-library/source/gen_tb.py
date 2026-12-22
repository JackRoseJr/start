# Produced by Jack Orville Rose Jr. Builds p5k.js (compressed textbook data) from the uploaded textbook markdown files.
import glob,re,json,gzip,base64,os,csv,io
from PIL import Image
B='/home/claude/tb/'
BK=[('science','Science for Curious Minds','University Edition',glob.glob(B+'Science_01/*x/*University.md')[0],'#2f7d4f'),
('chem','Chemistry for Curious Minds','University Edition · Part I, Ch. 1–25',glob.glob(B+'Chemistry_01/*Part_I*/*/*.md')[0],'#a8431f'),
('math1','Math for Curious Minds','Core edition',glob.glob(B+'Math_01/*x/*.md')[0],'#2c5fa8'),
('phys','Physics for Curious Minds','University Edition',B+'Physics_01/Physics_for_Curious_Minds/markdown/Physics_for_Curious_Minds_University.md','#6a3fa0'),
('math3','Math for Curious Minds','University Edition',glob.glob(B+'Math_03/*(1)_x/*.md')[0],'#1f6f8b'),
('eng3','English for Curious Minds','University Edition',glob.glob(B+'English_03/*x/*.md')[0],'#a8801f'),
('math2','Math for Curious Kids','Kids edition',B+'Math_02/Math_for_Curious_Kids.md','#d0602c'),
('eng2','English for Curious Minds','Core edition',B+'English_02/English_for_Curious_Minds.md','#8a3a5a'),
('eng1','English for Curious Kids','Kids edition',B+'English_01/English_for_Curious_Kids.md','#3a8a8a'),
('music','Music for Curious Minds','University Edition',glob.glob(B+'Music_01/*/*/*.md')[0],'#b0303c')]
def clean(t):
  t=re.sub(r'<figure>|</figure>|</div>|<div[^>]*>|<span[^>]*></span>|<a id="[^"]*"></a>|<figcaption>|</figcaption>','',t)
  t=re.sub(r'<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>',lambda m:'\n\n!['+m.group(2).replace(']','')+']('+os.path.basename(m.group(1))+')\n\n',t)
  t=re.sub(r'!\[([^\]]*)\]\(([^)]*)\)(\{[^}]*\})?',lambda m:'\n\n!['+m.group(1)+']('+os.path.basename(m.group(2))+')\n\n',t)
  t=re.sub(r'(?<=[\])])\{[#.=][^}\n]*\}','',t)
  out=[]
  for l in t.split('\n'):
    m=re.match(r'^:::+\s*(.*)$',l)
    if m:
      r=m.group(1).strip()
      if r:
        c=re.search(r'\.([A-Za-z]+)',r)
        n=(c.group(1) if c else r.split()[0]).strip('{}').capitalize()
        if n.lower() not in('summary','proof','theorem','definition','example','note','warning','lemma','corollary','exercise','remark','tip','answer','solution','check','try','key','hint'):n=''
        if n:out.append('**'+n+'.**')
      continue
    m=re.match(r'^(#{1,6} .*?)\s*\{[^}]*\}\s*$',l)
    out.append(m.group(1) if m else l)
  return '\n'.join(out)

def csvrows(path):
  if not path or not os.path.exists(path):return []
  return list(csv.reader(io.StringIO(open(path,encoding='utf-8-sig').read())))
def findf(f,suffix):
  d=os.path.dirname(f)
  for r,_,fs in os.walk(d):
    for x in fs:
      if x.endswith(suffix):return os.path.join(r,x)
def imgsearch(f,id):
  root=os.path.dirname(os.path.dirname(f)) if id=='phys' else os.path.dirname(f)
  m={}
  for r,_,fs in os.walk(root):
    for x in fs:
      if x.lower().endswith('.png') and 'outputs' not in r:m.setdefault(x,os.path.join(r,x))
  if id=='math1':
    import zipfile
    z=zipfile.ZipFile(findf(f,'_figures.zip'))
    for n in z.namelist():
      if n.lower().endswith('.png'):m.setdefault(os.path.basename(n),z.read(n))
  return m
out={};tot=0
for id,t,sub,f,col in BK:
  md=clean(open(f,encoding='utf8').read())
  secs=[];cur=['Front matter',1,[]];fence=False
  for l in md.split('\n'):
    if l.startswith('```'):fence=not fence
    m=None if fence else re.match(r'^(#{1,2}) (.+)$',l)
    if m:
      if ''.join(cur[2]).strip():secs.append([cur[0],cur[1],'\n'.join(cur[2]).strip()])
      cur=[re.sub(r'\*+','',m.group(2)).strip(),len(m.group(1)),[]]
    else:cur[2].append(l)
  if ''.join(cur[2]).strip():secs.append([cur[0],cur[1],'\n'.join(cur[2]).strip()])
  # images
  names=set()
  for s_ in secs:names|=set(re.findall(r'!\[[^\]]*\]\(([^)]+)\)',s_[2]))
  im={};src=imgsearch(f,id)
  for n in sorted(names):
    p=src.get(n)
    if p is None:continue
    try:
      img=Image.open(io.BytesIO(p) if isinstance(p,bytes) else p).convert('RGBA')
      bg=Image.new('RGBA',img.size,(255,255,255,255));bg.alpha_composite(img);img=bg.convert('RGB')
      if img.width>560:img=img.resize((560,round(img.height*560/img.width)),Image.LANCZOS)
      b=io.BytesIO();img.save(b,'WEBP',quality=68,method=6);im[n]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
    except Exception as e:print('img fail',n,e)
  # glossary + answers
  g=[[r[0],r[1],r[2] if len(r)>2 else ''] for r in csvrows(findf(f,'_glossary.csv'))[1:] if len(r)>=2]
  a={}
  for r in csvrows(findf(f,'_answer_key.csv'))[1:]:
    if len(r)>=6:a.setdefault(r[0],[]).append([r[2],r[4],r[5]])
  out[id]={'id':id,'t':t,'s':sub,'c':col,'x':secs,'g':g,'a':a,'im':im}
  tot+=sum(len(x[2]) for x in secs)
  print(id,len(secs),'img',len(im),sum(len(v) for v in im.values())//1024,'KB gloss',len(g),'ans',sum(len(v) for v in a.values()))
js='/* Textbook data (compressed per book). Produced by Jack Orville Rose Jr. */\nconst TBZ={'
parts=[]
for id,b in out.items():
  z=gzip.compress(json.dumps(b,ensure_ascii=False,separators=(',',':')).encode(),9)
  parts.append('"'+id+'":"'+base64.b64encode(z).decode()+'"');print(id,'gz',len(z)//1024,'KB')
meta='const TBN={'+','.join('"%s":%d'%(k,len(b['x'])) for k,b in out.items())+'};\nconst TBH={'+','.join('"%s":%s'%(k,json.dumps(([x[0] for x in b['x'] if re.match(r'^Chapter',x[0])] or [x[0] for x in b['x'] if x[1]==2])[:6]+['…'],ensure_ascii=False)) for k,b in out.items())+'};\nconst TBW={'+','.join('"%s":%d'%(k,sum(len(x[2].split()) for x in b['x'])) for k,b in out.items())+'};\n'
open('p5k.js','w').write(js+',\n'.join(parts)+'};\n'+meta)
