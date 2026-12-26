@echo off
title Nexora Website
cd /d "%~dp0"
call npm run dev -- --port 5174 --open
pause
