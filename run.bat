@echo off
echo Starting Telegram SSH Bot...
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    echo.
)

REM Run the bot
node src/app.js

pause

