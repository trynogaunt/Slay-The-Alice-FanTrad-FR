@echo off
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0fr_patch.ps1" -Uninstall
pause
