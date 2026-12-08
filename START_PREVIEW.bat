@echo off
cd /d "%~dp0"
python tools\build.py
if errorlevel 1 exit /b 1
start "" http://127.0.0.1:8765/
python -m http.server 8765 --bind 127.0.0.1 --directory dist
