#!/bin/bash
# joins the page, the 3D library and the game code into index.html
# bash build.sh        one self-contained file
# bash build.sh split  keeps three.bundle.js, photo.js and wvdata.js beside the page and loads them (used in the game library)
cd "$(dirname "$0")"
python3 mkshell.py >/dev/null
if [ "$1" = split ]; then
{ sed '$d' src/shell_top.html; for f in three.bundle.js photo.js wvdata.js; do printf '<script src="%s"></script>\n' $f; done; printf '<script>\n'; cat src/[1-9]*.js; printf '</script>\n</body>\n</html>\n'; } > index.html
else
{ cat src/shell_top.html; printf '/* three.js r160, MIT License, Copyright 2010-2023 three.js authors */\n'; cat three.bundle.js; printf '\n</script>\n<script>\n'; cat photo.js wvdata.js src/[1-9]*.js; printf '</script>\n</body>\n</html>\n'; } > index.html
fi
ls -la index.html | awk '{print $5" bytes"}'
