@echo off
setlocal
cd /d "%~dp0"
set "TOEFL_PYTHON_CMD=python"
%TOEFL_PYTHON_CMD% -c "import http.server" >nul 2>&1
if not errorlevel 1 goto serve
set "TOEFL_PYTHON_CMD=py -3"
%TOEFL_PYTHON_CMD% -c "import http.server" >nul 2>&1
if not errorlevel 1 goto serve
echo Install Python 3 to run TOEFL Practice Lab.
pause
exit /b 1

:serve
echo Open http://127.0.0.1:8000/ in your browser. Press Ctrl+C to stop.
%TOEFL_PYTHON_CMD% -m http.server 8000 --bind 127.0.0.1
if errorlevel 1 pause
