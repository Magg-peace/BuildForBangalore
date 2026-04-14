@echo off
REM MediNest AI - Quick Setup Script for Windows

echo.
echo =====================================================
echo   🏥 MediNest AI - Quick Setup
echo =====================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js not found. Please install Node.js 16+
    exit /b 1
)

REM Check if Python is installed
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Python not found. Please install Python 3.9+
    exit /b 1
)

echo ✅ Node.js and Python detected

echo.
echo Installing Frontend Dependencies...
cd frontend
call npm install
cd ..

echo.
echo Installing Backend Dependencies...
cd backend
call npm install
cd ..

echo.
echo =====================================================
echo ✅ Setup Complete!
echo =====================================================
echo.
echo Next steps:
echo 1. Terminal 1: cd frontend && npm run dev
echo 2. Terminal 2: cd backend && npm start
echo 3. Terminal 3: cd ai-service && pip install -r requirements.txt && python main.py
echo.
echo 🌐 Frontend: http://localhost:3000
echo 🚀 Backend: http://localhost:5000
echo 🧠 AI Service: http://localhost:8000
echo.
pause
