@echo off
setlocal

echo Looking for Deadeye...

for /f "tokens=1" %%p in ('adb shell pidof com.dogelabs.deadeye 2^>nul') do (
    echo Found PID: %%p
    echo Attaching Frida...
    frida -U -p %%p -l frida-idk.js -l menu.js
    pause
    exit /b
)

echo.
echo Deadeye is not running.
echo Open the game on your headset and try again.
pause