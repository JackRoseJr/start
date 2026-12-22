import re,sys
order=['styles.js','gfx.js','audio.js','sprites.js','world.js','levels.js','game.js','hazards.js','gamedraw.js','stage.js','cutscenes.js','scenes.js','main.js']
code='\n'.join(re.sub(r'^export ','',open(f).read(),flags=re.M) for f in order)
t=open('template.html').read().replace('/*SCRIPT*/',code.replace('</script','<\\/script'))
open('index.html','w').write(t); print(len(t))
