#!/usr/bin/env python3
# fills the fonts into src/shell_top.src.html and writes src/shell_top.html
import re,os
d=os.path.dirname(os.path.abspath(__file__));s=open(d+'/src/shell_top.src.html').read()
s=re.sub(r'@@(\w+)@@',lambda m:open(d+'/fonts/'+m.group(1)+'.b64').read(),s)
open(d+'/src/shell_top.html','w').write(s);print(len(s))
