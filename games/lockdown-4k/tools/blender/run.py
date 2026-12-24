import sys; sys.path.insert(0,'/home/claude/work/bl')
import importlib, kit
mods=sys.argv[1].split(','); [importlib.import_module(m) for m in mods]
a=sys.argv[2:]; f='-f' in a; a=[x for x in a if x!='-f']
kit.make(a or list(kit.SPR),f)
