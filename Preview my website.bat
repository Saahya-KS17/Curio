@echo off
REM Double-click this to look at your website.
cd /d "%~dp0"
title Preview my website
where node >nul 2>nul
if errorlevel 1 ( echo Node.js is not installed. Install the LTS version from https://nodejs.org & pause & exit /b 1 )
if not exist node_modules ( echo First time setup: installing... & call npm install )
powershell -NoProfile -Command "try { (Invoke-WebRequest -UseBasicParsing http://localhost:4321/ -TimeoutSec 2) | Out-Null; exit 0 } catch { exit 1 }" >nul 2>nul
if errorlevel 1 (
  echo Starting your website...
  start "Curio website (leave open)" cmd /k npm run dev
  set /a tries=0
)
:wait
powershell -NoProfile -Command "try { (Invoke-WebRequest -UseBasicParsing http://localhost:4321/ -TimeoutSec 2) | Out-Null; exit 0 } catch { exit 1 }" >nul 2>nul
if errorlevel 1 ( timeout /t 2 /nobreak >nul & goto wait )
start "" http://localhost:4321/
