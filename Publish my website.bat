@echo off
REM Double-click this AFTER editing to put your changes online.
REM It saves everything to GitHub; Vercel then updates the live website by itself in about a minute.
cd /d "%~dp0"
title Publish my website
where git >nul 2>nul
if errorlevel 1 (
  echo Git is not installed. Install it from https://git-scm.com then double-click this file again.
  pause
  exit /b 1
)
echo Checking your website still builds (so a mistake never goes online)...
call npm run build >nul 2>nul
if errorlevel 1 (
  echo.
  echo Something in your edits stops the website from building, so nothing was published.
  echo Run "npm run build" in this folder to see the problem, or ask your AI helper.
  pause
  exit /b 1
)
git add -A
git diff --cached --quiet
if not errorlevel 1 (
  echo Nothing new to publish. Your website is already up to date.
  pause
  exit /b 0
)
git commit -m "Website update %date% %time:~0,5%" >nul
git push
if errorlevel 1 (
  echo.
  echo Could not send the changes to GitHub. Check your internet, then try again.
  echo If a GitHub sign-in window appeared, finish signing in and run this again.
  pause
  exit /b 1
)
echo.
echo Published! Your live website updates in about a minute.
pause
