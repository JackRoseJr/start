import subprocess, sys, time, base64, json
from playwright.sync_api import sync_playwright
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8766'], cwd=__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__))), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
stub = open('/home/claude/clay-studio/tests/three_stub.js').read()
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
    p = b.new_page(); errs = []
    p.on('pageerror', lambda e: errs.append(str(e))); p.on('console', lambda m: m.type == 'error' and errs.append(m.text))
    addons = "import * as T from 'three'; export const GLTFLoader = T.Group; export const GLTFExporter = T.Group; export const mergeVertices = (g) => g; export const mergeGeometries = (g) => g[0];"
    p.route('**/vendor/three/three.module.min.js', lambda r: r.fulfill(body=stub, content_type='text/javascript'))
    p.route('**/vendor/three/addons/**', lambda r: r.fulfill(body=addons, content_type='text/javascript'))
    p.goto('http://localhost:8766/tests/export_test.html')
    try:
      p.wait_for_function("window.result", timeout=30000)
    except Exception as e:
      print("TIMEOUT", errs[:5]); raise SystemExit
    r = p.evaluate('window.result'); print('errors:', errs[:3])
    if 'error' in r: print(r['error'])
    else:
      open('/tmp/clay_test.avi','wb').write(base64.b64decode(r['avi'])); open('/tmp/clay_test.flv','wb').write(base64.b64decode(r['flv']))
    b.close()
finally: srv.terminate()
