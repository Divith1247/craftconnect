@echo off
cd /d "%~dp0"
echo Installing project dependencies...
call npm install
if errorlevel 1 exit /b 1
echo Starting CraftConnect...
call npm run dev
