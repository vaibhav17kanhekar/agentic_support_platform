@echo off
title Agentic Support Platform Launcher
echo ========================================================
echo Starting Agentic Support Platform
echo ========================================================

echo.
echo [1/2] Starting backend server (Node.js)...
start "Agentic Server" cmd /k "cd server && npm run dev"

echo [2/2] Starting frontend client (Vite React)...
start "Agentic Client" cmd /k "cd client && npm run dev"

echo.
echo ========================================================
echo Services are starting up in separate windows!
echo.
echo - The server will run on port 3000 (usually)
echo - The client will typically launch its own browser window or be available at http://localhost:5173
echo.
echo You can close this console window, but keep the two new windows open to keep the platform running.
echo ========================================================
pause
