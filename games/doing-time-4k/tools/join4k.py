import sys,pickle,os
from people4k import save,CAST
save([pickle.load(open(f'out_{i}.pkl','rb')) for i in CAST],'/home/claude/start/games/doing-time-4k/gfx/people.bin')
