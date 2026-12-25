@echo off
rem Double-click to install what the site needs, start it and open it in the browser.
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js from https://nodejs.org first, then run this again. & pause & exit /b 1)
call npm install || (pause & exit /b 1)
echo.
echo Your site will open at http://localhost:3000. Keep this window open. Press Ctrl+C to stop.
start "" /b cmd /c "timeout /t 6 /nobreak >nul & start http://localhost:3000"
call npm run dev -- --port 3000
pause
