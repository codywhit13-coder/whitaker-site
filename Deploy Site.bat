@echo off
REM Double-click this to publish your website changes.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0deploy-site.ps1"
echo.
pause
