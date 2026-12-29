@echo off
setlocal
cd /d "%~dp0"
title GlassWave Setup

echo.
echo  ======================================
echo          GLASSWAVE - LOCAL SETUP
echo  ======================================
echo.
where node >nul 2>nul || (echo Node.js not found. Install Node.js 22 LTS from https://nodejs.org/ & pause & exit /b 1)
where npm.cmd >nul 2>nul || (echo npm not found. Reinstall Node.js 22 LTS. & pause & exit /b 1)
echo Node:
node -v
echo npm:
npm.cmd -v
echo.
echo Installing dependencies. If Electron runtime download fails, use README-BUILD-EXE.md to build on a clean hosted Windows runner.
call npm.cmd install --no-audit --no-fund
if errorlevel 1 goto failed
if not exist "node_modules\electron\dist\electron.exe" (
  echo.
  echo Electron runtime was not downloaded. This is a local dependency/download problem.
  echo Use README-BUILD-EXE.md for the cloud Windows installer build.
  pause
  exit /b 2
)
echo.
echo Starting GlassWave...
call npm.cmd start
exit /b %errorlevel%
:failed
echo.
echo Setup failed. Keep this folder and use README-BUILD-EXE.md for the hosted Windows build.
pause
exit /b 1
