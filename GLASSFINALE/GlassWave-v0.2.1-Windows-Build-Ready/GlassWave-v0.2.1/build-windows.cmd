@echo off
setlocal
cd /d "%~dp0"
title Build GlassWave Windows Installer
if not exist "node_modules\electron\dist\electron.exe" (
  echo Electron runtime is missing. Use README-BUILD-EXE.md to build on a hosted Windows runner.
  pause
  exit /b 1
)
echo Building GlassWave-Setup-0.2.1.exe...
call npm.cmd run dist
if errorlevel 1 goto failed
echo.
echo Finished. Look in the release folder for GlassWave-Setup-0.2.1.exe
pause
exit /b 0
:failed
echo Build failed. Keep the project folder and inspect the error above.
pause
exit /b 1
