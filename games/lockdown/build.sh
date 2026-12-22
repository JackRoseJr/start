#!/bin/bash
set -e
cd "$(dirname "$0")"; mkdir -p build
cat src/[0-9][0-9]_*.js > build/all.js; node --check build/all.js
cat src/00_head.html build/all.js src/99_tail.html > index.html; wc -c index.html
