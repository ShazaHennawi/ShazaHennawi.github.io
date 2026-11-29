@echo off
rem Double-click this file to open the portfolio site in your browser.
rem Keep this window open while you look at the site; close it to stop the site.
cd /d "%~dp0"
title Shaza's portfolio - local site
echo Starting the site at http://localhost:8080/
echo Keep this window open while you look at the site. Close it to stop.
echo.
start "" "http://localhost:8080/"
python -m http.server 8080
if errorlevel 1 (
  echo.
  echo The site could not start. If it says the port is in use, the site is probably already running:
  echo just open http://localhost:8080/ in your browser.
  pause
)
