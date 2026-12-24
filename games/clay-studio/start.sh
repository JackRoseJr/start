#!/bin/sh
# Test Clay Studio on this computer. Then open http://localhost:8080
cd "$(dirname "$0")"
echo "Clay Studio is running at http://localhost:8080  (Ctrl+C to stop)"
python3 -m http.server 8080
