"""Joins the source files into ../index.html. Run: python3 build.py"""
js='\n'.join('// ===== %s.js =====\n'%n+open(n+'.js').read() for n in 'core story audio world game cave3d render input ui main'.split())
open('../index.html','w').write(open('template.html').read().replace('/*CSS*/',open('style.css').read()).replace('/*JS*/',js))
