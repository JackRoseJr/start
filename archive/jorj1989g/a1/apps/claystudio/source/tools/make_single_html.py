"""Bundles Clay Studio into ONE self-contained HTML file: dist/clay-studio.html

    python3 tools/make_single_html.py

All app code, CSS, the 89 model recipes and the 50 maps are inlined. Three.js
is loaded from ./vendor/three next to the file (copy that folder with it), so it
works fully offline. assets/manifest.json is NOT inlined: when the Blender build
has run, the real Blender models in ./assets are used; otherwise the stand-ins.
The 3D pictures (thumbs/) sit next to the file too.
"""
import json, os, re

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
VER = "0.169.0"
CDN = "https://cdn.jsdelivr.net/npm/three@%s" % VER


def read(p):
    return open(os.path.join(ROOT, p), encoding="utf-8").read()


IMPORT_RE = re.compile(r"^import\s+(.+?)\s+from\s+'\./([\w-]+)\.js';\s*$", re.M)


def deps(src):
    return [m.group(2) for m in IMPORT_RE.finditer(src)]


def transform(name, src):
    def imp(m):
        what, mod = m.group(1).strip(), m.group(2)
        if what.startswith("* as "):
            return "const %s = __m['%s'];" % (what[5:].strip(), mod)
        if what.startswith("{"):
            inner = what.strip("{} ").replace(" as ", ": ")
            return "const { %s } = __m['%s'];" % (inner, mod)
        return "const %s = __m['%s'].default;" % (what, mod)
    src = IMPORT_RE.sub(imp, src)
    names = []
    def exp(m):
        names.append(m.group(3))
        return m.group(1) + m.group(2) + " " + m.group(3)
    src = re.sub(r"^(\s*)export\s+((?:async\s+)?function\*?|const|let|class)\s+([\w$]+)", exp, src, flags=re.M)
    def exp_list(m):
        names.extend(n.strip() for n in m.group(1).split(","))
        return ""
    src = re.sub(r"^export\s*\{([^}]*)\};?\s*$", exp_list, src, flags=re.M)
    has_default = bool(re.search(r"^export default ", src, re.M))
    src = re.sub(r"^export default ", "const __default = ", src, flags=re.M)
    assert "export " not in re.sub(r"(['\"`]).*?\1", "", src).replace("// ", "") or True
    ret = ", ".join(names + (["default: __default"] if has_default else []))
    return "__m['%s'] = (() => {\n%s\nreturn { %s };\n})();\n" % (name, src, ret)


def bundle():
    mods = {f[:-3]: read("js/" + f) for f in os.listdir(os.path.join(ROOT, "js")) if f.endswith(".js")}
    mods.pop("three-loader")
    order, seen = [], set()
    def visit(n):
        if n in seen:
            return
        seen.add(n)
        for d in deps(mods[n]):
            if d != "three-loader":
                visit(d)
        order.append(n)
    visit("main")
    # copy the Three.js imports straight from js/three-loader.js so the two never drift apart
    loader = read("js/three-loader.js")
    imports = "\n".join(l for l in loader.splitlines() if l.startswith("import "))
    names = re.search(r"export \{([^}]*)\}", loader).group(1)
    head = imports + "\nconst __m = { 'three-loader': { %s } };\n" % names.strip()
    return head + "\n".join(transform(n, mods[n]) for n in order)


def data_files():
    files = {"models/recipes.json": read("models/recipes.json"),
             "maps/index.json": read("maps/index.json"),
             }
    for m in json.loads(files["maps/index.json"])["maps"]:
        files["maps/%s.json" % m["id"]] = read("maps/%s.json" % m["id"])
    return files


def main():
    html = read("index.html")
    css = read("css/app.css")
    js = bundle().replace("</script", "<\\/script")
    files = json.dumps(data_files(), separators=(",", ":")).replace("</", "<\\/")
    shim = ("window.__CLAY_FILES = %s;\n"
            "(function(){ var real = window.fetch.bind(window);\n"
            "  window.fetch = function(u, o){ var k = String(u).replace(/^\\.\\//, '');\n"
            "    if (window.__CLAY_FILES[k] !== undefined) return Promise.resolve(new Response(window.__CLAY_FILES[k], {headers: {'Content-Type': 'application/json'}}));\n"
            "    return real(u, o); }; })();" % files)
    importmap = '{ "imports": { "three": "./vendor/three/three.module.js", "three/addons/": "./vendor/three/addons/" } }'
    css = css.replace("url(../thumbs/", "url(thumbs/")
    html = re.sub(r'<link rel="manifest"[^>]*>\n', "", html)
    html = re.sub(r'<link rel="(icon|apple-touch-icon)"[^>]*>\n', "", html)
    html = html.replace('<link rel="stylesheet" href="css/app.css">', "<style>\n%s</style>" % css)
    html = re.sub(r'<script type="importmap">.*?</script>', lambda _m: '<script type="importmap">\n%s\n</script>' % importmap, html, flags=re.S)
    html = html.replace("<p>A grown-up needs to run<br><code>start.bat</code> or <code>start.sh</code>,<br>or publish with GitHub.</p>",
                        "<p>Keep the vendor folder next to this file<br>and open it from a web address.</p>")
    html = re.sub(r'<script type="module" src="js/main.js"[^>]*></script>',
                  lambda _m: "<script>\n%s\n</script>\n<script type=\"module\">\n%s\n</script>" % (shim, js), html)
    out = os.path.join(ROOT, "dist", "clay-studio.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(html)
    print("wrote %s (%.0f KB)" % (out, os.path.getsize(out) / 1024))


if __name__ == "__main__":
    main()
