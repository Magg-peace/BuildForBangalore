#!/bin/bash

# MediNest AI - Quick Setup Script for macOS/Linux

echo ""
echo "====================================================="
echo "  🏥 MediNest AI - Quick Setup"
echo "====================================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 16+"
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python not found. Please install Python 3.9+"
    exit 1
fi

echo "✅ Node.js and Python detected"

echo ""
echo "Installing Frontend Dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "Installing Backend Dependencies..."
cd backend
npm install
cd ..

echo ""
echo "====================================================="
echo "✅ Setup Complete!"
echo "====================================================="
echo ""
echo "Next steps:"
echo "1. Terminal 1: cd frontend && npm run dev"
echo "2. Terminal 2: cd backend && npm start"
echo "3. Terminal 3: cd ai-service && pip install -r requirements.txt && python main.py"
echo ""
echo "🌐 Frontend: http://localhost:3000"
echo "🚀 Backend: http://localhost:5000"
echo "🧠 AI Service: http://localhost:8000"
echo ""
