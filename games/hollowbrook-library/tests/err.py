import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=await b.new_page(viewport={'width':1280,'height':800})
    errs=[]
    pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)+' | '+str(getattr(e,'stack',''))[:500]))
    pg.on('console',lambda m:errs.append('CONSOLE '+m.text[:300]) if m.type=='error' else None)
    stub=open('/home/claude/test/three_stub.js').read()
    await pg.route('**/three.min.js',lambda r:r.fulfill(body=stub,content_type='application/javascript'))
    await pg.route('**/fonts.g*/**',lambda r:r.abort())
    await pg.goto('file:///home/claude/library/test/index.test.html')
    await pg.wait_for_timeout(4000)
    print('\n'.join(errs[:6]))
    await b.close()
asyncio.run(main())
