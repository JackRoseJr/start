#!/bin/bash
# joins the source files, in order, into index.html
cd "$(dirname "$0")"
{ cat src/shell_top.html; echo '<script>/* three.js, MIT License, copyright 2010-2023 three.js authors */'; cat three.bundle.js; echo; echo '</script>'; echo '<script>'; cat src/[1-9]*.js; echo '</script></body></html>'; } > index.html && wc -c index.html
