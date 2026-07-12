@echo off
chcp 65001 >nul
title מונדיאל - שרת אתר

echo.
echo  ========================================
echo    מריץ שרת אתר המונדיאל...
echo  ========================================
echo.

:: פתיחת חומת אש לפורט 8080 (דורש הרשאות מנהל)
netsh advfirewall firewall delete rule name="Mundial Site" >nul 2>&1
netsh advfirewall firewall add rule name="Mundial Site" dir=in action=allow protocol=TCP localport=8080 >nul 2>&1

:: הרצת השרת
node "%~dp0server.js"

pause
