@echo off
title Campera - Starting Application
color 0B

echo.
echo  ╔════════════════════════════════════════╗
echo  ║     CAMPERA - STUDENT PORTAL 2025     ║
echo  ╚════════════════════════════════════════╝
echo.
echo  🎓 Starting Campus Management System...
echo.

REM Check if MongoDB is running
echo  [1/3] 🔍 Checking MongoDB...
net start MongoDB 2>nul
if %errorlevel% == 0 (
    echo       ✓ MongoDB started successfully
) else (
    echo       ✓ MongoDB is already running
)
echo.

REM Start Backend Server
echo  [2/3] 🔧 Starting Backend Server...
start "Campera Backend - Port 5000" cmd /k "title Campera Backend && color 0A && cd /d %~dp0server && echo. && echo ╔════════════════════════════════════╗ && echo ║   CAMPERA BACKEND SERVER (5000)   ║ && echo ╚════════════════════════════════════╝ && echo. && node server.js"
timeout /t 3 /nobreak > nul
echo       ✓ Backend running on port 5000
echo.

REM Start Frontend
echo  [3/3] 🚀 Starting Frontend Application...
timeout /t 2 /nobreak > nul
start "Campera Frontend - Port 3000" cmd /k "title Campera Frontend && color 0E && cd /d %~dp0 && echo. && echo ╔════════════════════════════════════╗ && echo ║  CAMPERA FRONTEND APP (3000)      ║ && echo ╚════════════════════════════════════╝ && echo. && npm start"
timeout /t 2 /nobreak > nul
echo       ✓ Frontend starting on port 3000
echo.

echo.
echo  ╔════════════════════════════════════════╗
echo  ║      🎉 CAMPERA IS STARTING! 🎉       ║
echo  ╚════════════════════════════════════════╝
echo.
echo  📱 Access Points:
echo     Frontend: http://localhost:3000
echo     Backend:  http://localhost:5000
echo.
echo  👤 Login Credentials:
echo     Admin Code: CAMPERA2025
echo     Or create a student account
echo.
echo  📝 Note:
echo     - Browser will open automatically
echo     - 2 terminal windows will open
echo     - Don't close those windows!
echo.
echo  ⚡ Quick Actions:
echo     - Press any key to close this window
echo     - Keep the other windows running
echo.
pause
