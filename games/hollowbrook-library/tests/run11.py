import asyncio,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    pg=await b.new_page(viewport={'width':1100,'height':760})
    errs=[]
    pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)+' '+str(getattr(e,'stack',''))[:300]))
    pg.on('console',lambda m:errs.append('CONSOLE '+m.text) if m.type=='error' else None)
    stub=open('/home/claude/test/three_stub.js').read()
    await pg.route('**/three.min.js',lambda r:r.fulfill(body=stub,content_type='application/javascript'))
    await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
    await pg.route('**/fonts.gstatic.com/**',lambda r:r.abort())
    await pg.goto('file:///home/claude/library/test/index.test.html')
    await pg.wait_for_timeout(2500)
    print('splash text:',await pg.inner_text('#spl'))
    r=await pg.evaluate(open('/home/claude/test/probe19.js').read())
    
    print('OUT',json.dumps(r));print('PAGE',errs[:15] or 'none')
    await b.close()
asyncio.run(main())
