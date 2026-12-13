@echo off
rem Double-click to start the particle tree. Close the black window to stop.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\serve.ps1"
if errorlevel 1 (
  echo Local server failed to start, opening the page directly instead...
  start "" "%~dp0index.html"
  pause
)
