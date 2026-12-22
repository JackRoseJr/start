"""Adds source/p6a.js (Release 2) to index.html. Run from the hollowbrook-library folder: python3 source/build2.py"""
import re
s=open('index.html').read();A='/* ================= PART 6:';B='/* ---------- START ---------- */'
p=open('source/p6a.js').read()
if A in s:s=s[:s.index(A)]+p+'\n'+s[s.index(B,s.index(A)):]
else:i=s.rindex(B);s=s[:i]+p+'\n'+s[i:]
if 'shared/deck.js' not in s:s=s.replace('<script src="./vendor/three.min.js"></script>','<script src="../3d-sims/shared/deck.js"></script><script src="./vendor/three.min.js"></script>',1)
s=s.replace("const REL='Release 1'","const REL='Release 2'").replace("'Release 1 mark on","'Release 2 mark on")
s=re.sub(r'<div id="jorj-credit".*?</script>\n?','',s,flags=re.S)
open('index.html','w').write(s)
