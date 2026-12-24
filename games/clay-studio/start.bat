@echo off
rem Test Clay Studio on this PC. Needs Python from python.org.
cd /d "%~dp0"
start "" http://localhost:8080
echo Clay Studio is running at http://localhost:8080  (close this window to stop)
py -m http.server 8080 2>nul || python -m http.server 8080
