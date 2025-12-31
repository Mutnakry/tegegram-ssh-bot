# PowerShell script to run Telegram SSH Bot

Write-Host "Starting Telegram SSH Bot..." -ForegroundColor Green
Write-Host ""

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host ""
}

# Run the bot
Write-Host "Starting bot..." -ForegroundColor Cyan
node src/app.js

