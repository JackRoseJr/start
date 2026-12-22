#!/usr/bin/env python3
"""Builds dist/ from the source files next to index.html, stamps the version and rewrites the offline file list.
   Needs esbuild:  ESBUILD=/path/to/esbuild python3 tools/build.py 2026-12-21-r60 2.1.0
   Produced by Jack Orville Rose Jr"""
import os,re,sys,json,subprocess,datetime,shutil
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
B,R=sys.argv[1],sys.argv[2]; ES=os.environ.get('ESBUILD','esbuild')
APP='park-teach.js park-teach-a.js park-teach-b.js park-teach-c.js park-teach-d.js park-teach-e.js park-teach-f.js mp-data.js mp-engine.js mp-matclass.js mp-actions.js mp-boot.js mp-start.js ui-polish.js mp-panels.js mp-sound.js mp-setup.js mp-ready.js mp-improve.js shift.js v2.js'.split()
LEARN=['ql-data.js']+['qu-data-%s.js'%k for k in '1 2 3 p1 p2 p3 p4 p5 p6 p7 p8 p9 p10 p11 p12 p13 p14 hq so'.split()]+'learn-data.js learn.js host.js narr.js qu.js'.split()
def es(*a,inp=None): return subprocess.run([ES,*a],input=inp,capture_output=True,text=True,check=True).stdout
def join(files): return '\n'.join(es('--minify','--loader=js','--charset=utf8','--log-level=error',inp=open(f,encoding='utf8').read()).rstrip().rstrip(';')+';' for f in files)
stamp=lambda s: re.sub(r'\b(ll|tycoon)\.js\?v=[\w.-]+',lambda m:f'{m[1]}.js?v={B}',s)
shutil.rmtree('dist',ignore_errors=True); os.mkdir('dist')
def out(n,s): open('dist/'+n,'w',encoding='utf8').write(s)
out('app.js',stamp(join(APP))); out('learn.js',join([f for f in LEARN if f!='ql-data.js'])); out('ll-data.js',join(['ll-data.js','ql-data.js']))
X=['--bundle','--format=esm','--minify','--charset=utf8','--log-level=error','--external:three','--external:three/addons/postprocessing/GTAOPass.js','--alias:three/addons=./vendor/three-r187/addons']
for f,n in [('mp-world.js','world.js'),('ll.js','ll.js'),('tycoon.js','tycoon.js')]:
    src=open(f,encoding='utf8').read(); tmp='_'+f; open(tmp,'w',encoding='utf8').write(re.sub(r"(from '\./[\w-]+\.js)\?v=\d+",r'\1',src))
    try: out(n,es(tmp,*X))
    finally: os.remove(tmp)
css=lambda *f: es('--minify','--loader=css','--charset=utf8',inp='\n'.join(open(x,encoding='utf8').read() for x in f))
out('improve.css',css('mp-improve.css')); out('app.css',css('ui-polish.css','v2.css','shift.css'))
now=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:00Z')
h=open('index.html',encoding='utf8').read()
h=re.sub(r"window\.MP_BUILD='[^']*';window\.MP_RELEASE='[^']*';window\.MP_UPDATED='[^']*'",f"window.MP_BUILD='{B}';window.MP_RELEASE='{R}';window.MP_UPDATED='{now}'",h)
h=re.sub(r'Release \d+\.\d+\.\d+( · build )[\w-]+',lambda m:f'Release {R}{m[1]}{B}',h); h=re.sub(r'Release \d+\.\d+\.\d+',f'Release {R}',h); h=re.sub(r'Release \d+\.\d+(?![.\d])',f"Release {'.'.join(R.split('.')[:2])}",h)
h=re.sub(r'(dist/[\w-]+\.(?:js|css))(\?v=[\w.-]*)?',lambda m:f'{m[1]}?v={B}',h); open('index.html','w',encoding='utf8').write(h)
json.dump({'build':B,'updated':now,'release':R,'producer':'Jack Orville Rose Jr.'},open('version.json','w'))
s=open('sw.js').read(); open('sw.js','w').write(re.sub(r"BUILD='[^']*'",f"BUILD='{B}'",s))
m=open('manifest.json').read(); open('manifest.json','w').write(re.sub(r'"version": "[^"]*"',f'"version": "{R}"',m))
fs=[]
for p in ['./','index.html','manifest.json','icon.svg','offline-fonts/fonts.css']+sorted('offline-fonts/'+f for f in os.listdir('offline-fonts') if f.endswith('.woff2'))+[f'dist/{f}?v={B}' for f in sorted(os.listdir('dist'))]+['vendor/three-r187/build/three.core.min.js','vendor/three-r187/build/three.module.min.js']+sorted('assets/'+f for f in os.listdir('assets')):
    q=p.split('?')[0]; fs.append([p,os.path.getsize('index.html' if q=='./' else q)])
V='vendor/three-r187/addons/postprocessing/GTAOPass.js'; seen=set()
def dep(p):
    p=os.path.normpath(p)
    if p in seen: return
    seen.add(p); fs.append([p,os.path.getsize(p)])
    for d in re.findall(r"from\s*'(\.[^']+)'",open(p).read()): dep(os.path.join(os.path.dirname(p),d))
dep(V)
json.dump({'build':B,'bytes':sum(x[1] for x in fs),'files':fs},open('precache.json','w'),separators=(',',':'))
print({f:os.path.getsize('dist/'+f)//1024 for f in sorted(os.listdir('dist'))},len(fs),'offline files')
