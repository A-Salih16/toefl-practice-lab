@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>&1
if errorlevel 1 (
    set "PYTHON=python"
) else (
    set "PYTHON=py -3"
)
%PYTHON% --version >nul 2>&1
if errorlevel 1 (
    echo Install Python 3 to run TOEFL Practice Lab.
    pause
    exit /b 1
)
echo Open http://127.0.0.1:8000/ in your browser. Press Ctrl+C to stop.
%PYTHON% -m http.server 8000 --bind 127.0.0.1
if errorlevel 1 pause
