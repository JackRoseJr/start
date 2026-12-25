"""Compiles the clay shader snippets from js/clay.js (and the sky shader) on real WebGL2."""
import re, json
from playwright.sync_api import sync_playwright
src = open('js/clay.js').read()
noise = re.search(r"const NOISE = /\* glsl \*/`(.*?)`;", src, re.S).group(1)
frag_common = re.search(r"\.replace\('#include <common>', `#include <common>\nuniform float uClayBump; varying vec3 vClayPos;\n\$\{NOISE\}(.*?)`\)", src, re.S).group(1)
frag_maps = re.search(r"\.replace\('#include <normal_fragment_maps>', `#include <normal_fragment_maps>(.*?)`\)", src, re.S).group(1)
vert_main = re.search(r"\.replace\('#include <begin_vertex>', `#include <begin_vertex>(.*?)`\)", src, re.S).group(1)
H = "#version 300 es\nprecision highp float;\n#define varying %s\n"
VS = (H % 'out') + "in vec3 position; in vec3 normal; uniform mat4 mvp; uniform float uWobbleSeed; uniform float uWobbleAmp; varying vec3 vClayPos; varying vec3 vViewPosition;\n" + noise + \
     "\nvoid main(){ vec3 objectNormal = normal; vec3 transformed = position;" + vert_main + "\n vViewPosition = -transformed; gl_Position = mvp*vec4(transformed,1.0); }"
FS = (H % 'in') + "uniform float uClayBump; varying vec3 vClayPos; varying vec3 vViewPosition; out vec4 o;\n" + noise + frag_common + \
     "\nvoid main(){ float faceDirection = gl_FrontFacing ? 1.0 : -1.0; vec3 normal = vec3(0.0,0.0,1.0);" + frag_maps + "\n o = vec4(normal*0.5+0.5,1.0); }"
SKY = (H % 'in') + "out vec4 o; void main(){ o = vec4(1.0); }"  # the sky no longer uses a custom shader
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    p = b.new_page()
    res = p.evaluate("""([vs, fs, sky]) => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return 'NO WEBGL2';
      const c = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? 'ok' : gl.getShaderInfoLog(sh); };
      return { vertex: c(gl.VERTEX_SHADER, vs), fragment: c(gl.FRAGMENT_SHADER, fs), sky: c(gl.FRAGMENT_SHADER, sky) };
    }""", [VS, FS, SKY])
    print(json.dumps(res, indent=1))
    b.close()
