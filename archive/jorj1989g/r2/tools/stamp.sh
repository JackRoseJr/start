#!/bin/sh
# Refreshes the "Last updated" stamp (bottom right, 8pt) on every page. Run before every commit/push.
cd "$(dirname "$0")/.." || exit 1
TS=$(TZ=America/New_York date +"%Y-%m-%d %H:%M %Z")
find . \( -path ./.git -o -path ./tiles -o -path ./xtra -o -path ./maps \) -prune -o -name '*.html' -type f -exec sed -i -E "/id=\"lastUpdateStamp\"/s/Last updated: [^<]*/Last updated: $TS/" {} +
echo "Stamped $TS"
