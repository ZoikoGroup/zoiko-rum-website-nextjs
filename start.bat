@echo off
cd "%~dp0"
npm run start -- -p 3100
timeout /t 30 /wait >nul