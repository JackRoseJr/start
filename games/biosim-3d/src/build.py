"""Puts src/fieldtest.js into index.html. Run from the biosim-3d folder: python3 src/build.py"""
s=open('index.html').read();A='// ===== LabSim 2.0:';B='// ===== boot ====='
p=open('src/fieldtest.js').read()
i=s.index(A) if A in s else s.index(B)
s=s[:i]+p+s[s.index(B):]
if 'shared/deck.js' not in s:s=s.replace('<script src="vendor/three-r128.min.js"></script>','<script src="vendor/three-r128.min.js"></script>\n<script src="../3d-sims/shared/deck.js"></script>',1)
open('index.html','w').write(s)
