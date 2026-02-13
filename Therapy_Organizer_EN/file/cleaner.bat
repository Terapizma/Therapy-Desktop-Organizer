@echo off
title Therapy Desktop Organizer v1.0
color 0A
echo.
echo ==============================================
echo      THERAPY DESKTOP ORGANIZER LAUNCHER
echo ==============================================
echo.

:: Check Node.js
node -v >nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] Node.js is not installed!
    echo You need Node.js to run this tool.
    echo.
    echo Opening download page...
    timeout /t 3 >nul
    start https://nodejs.org/
    pause
    exit
)

echo [INFO] Starting organization process...
echo.

:: Run Script
node organizer.js

echo.
echo All done. Press any key to exit.
pause >nul