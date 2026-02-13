@echo off
title Therapy Masaustu Duzenleyici v1.0
color 0B
echo.
echo ==============================================
echo   THERAPY MASAUSTU DUZENLEYICI BASLATILIYOR
echo ==============================================
echo.

:: Node.js Kontrolü
node -v >nul 2>&1
if %errorlevel% neq 0 (
    color 0C
    echo [HATA] Bilgisayarinda Node.js yuklu degil!
    echo Bu programi calistirmak icin Node.js lazim.
    echo.
    echo Tarayici aciliyor, lutfen indirip kur...
    timeout /t 3 >nul
    start https://nodejs.org/
    pause
    exit
)

echo [BiLGi] Duzenleme islemi basliyor...
echo.

:: Scripti Çalıştır
node duzenle.js

echo.
echo Islem bitti kral. Cikmak icin bir tusa bas.
pause >nul