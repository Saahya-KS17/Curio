@echo off
REM Double-click this to edit your website. It opens the editor in your browser.
cd /d "%~dp0"
title Edit my website
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install the LTS version from https://nodejs.org then double-click this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo First time setup: installing, this takes a minute...
  call npm install
  if errorlevel 1 ( echo Install failed. & pause & exit /b 1 )
)
echo Starting the editor service and your website, each in its own window...
start "Curio editor service (leave open)" cmd /k npm run cms
start "Curio website (leave open)" cmd /k npm run dev
echo Waiting for the website to start...
set /a tries=0
:wait
set /a tries+=1
if %tries% GTR 60 ( echo The website did not start. Look at the other windows for errors. & pause & exit /b 1 )
powershell -NoProfile -Command "try { (Invoke-WebRequest -UseBasicParsing http://localhost:4321/ -TimeoutSec 2) | Out-Null; exit 0 } catch { exit 1 }" >nul 2>nul
if errorlevel 1 ( timeout /t 2 /nobreak >nul & goto wait )
echo Opening the editor...
start "" http://localhost:4321/admin/
echo.
echo Done. Edit, press Save/Publish in the editor, then check your site at http://localhost:4321/
echo Close the two black windows when you are finished.
timeout /t 8 >nul
