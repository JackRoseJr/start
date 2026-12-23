#!/bin/bash
# joins the source files, in order, into index.html
cd "$(dirname "$0")"
{ cat src/shell_top.html; echo '<script>/* three.js, MIT License, copyright 2010-2023 three.js authors */'; cat three.bundle.js; echo; echo '</script>'; echo '<script>'; cat src/1_core.js src/2_sim.js src/3_levels.js src/4_boss.js src/5_gfx.js src/6_models.js src/7_scenery.js src/8_view.js src/9_ui.js; echo '</script></body></html>'; } > index.html && wc -c index.html
