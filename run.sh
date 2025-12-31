#!/bin/bash

echo "Starting Telegram SSH Bot..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
    echo ""
fi

# Run the bot
echo "Starting bot..."
node src/app.js

