# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Create .env File

Create a `.env` file in the root directory with the following content:

```env
# Telegram Bot Configuration
TELEGRAM_BOT_TOKEN=8012809872:AAHmn4oaqWdjL4UQ6M4D4QwiWkjh1o6I74g

# Allowed User IDs (comma-separated, get your ID from @userinfobot)
# Leave empty to allow all users (NOT RECOMMENDED)
ALLOWED_USER_IDS=

# SSH Server Configuration
SSH_HOST=your-server-ip-or-domain
SSH_PORT=22
SSH_USERNAME=root

# SSH Authentication - Use either password OR private key
SSH_PASSWORD=your_password_here

# OR use private key (uncomment and use this instead of password):
# SSH_PRIVATE_KEY=-----BEGIN OPENSSH PRIVATE KEY-----
# ...your key here...
# -----END OPENSSH PRIVATE KEY-----
# SSH_PASSPHRASE=your_passphrase_if_needed

# SSH Connection Timeout (milliseconds)
SSH_READY_TIMEOUT=20000

# Logging Level (info, warn, error, debug)
LOG_LEVEL=info
```

## Step 3: Get Your Telegram User ID

1. Open Telegram
2. Search for [@userinfobot](https://t.me/userinfobot)
3. Send `/start`
4. Copy your user ID (e.g., `123456789`)
5. Add it to `ALLOWED_USER_IDS` in `.env`:
   ```env
   ALLOWED_USER_IDS=123456789
   ```

## Step 4: Configure SSH Access

Fill in your SSH server details in `.env`:
- `SSH_HOST`: Your server IP or domain
- `SSH_PORT`: SSH port (usually 22)
- `SSH_USERNAME`: SSH username
- `SSH_PASSWORD` or `SSH_PRIVATE_KEY`: Authentication method

## Step 5: Run the Bot

```bash
npm start
```

The bot will start and test the SSH connection. You should see:
- "Telegram bot initialized"
- "SSH connection test successful" (if connection works)

## Step 6: Use the Bot

1. Open Telegram
2. Search for your bot (the name you gave it when creating with @BotFather)
3. Send `/start` to see available commands

### Available Commands

- `/start` - Welcome message
- `/help` - Help information
- `/exec <command>` - Execute a command (e.g., `/exec uptime`)
- `/status` - Server status
- `/ping` - Test connectivity

## Troubleshooting

### Bot doesn't respond
- Check if bot is running (`npm start`)
- Verify `TELEGRAM_BOT_TOKEN` is correct
- Check `logs/bot.log` for errors

### SSH connection fails
- Verify SSH credentials in `.env`
- Check if server is accessible
- Test SSH connection manually: `ssh username@host`

### Commands are blocked
- Check `src/ssh/allowed.cmd.js` for allowed commands
- Dangerous commands are automatically blocked

## Security Notes

⚠️ **IMPORTANT:**
- Always configure `ALLOWED_USER_IDS` in production
- Use private key authentication instead of password when possible
- Review allowed commands in `src/ssh/allowed.cmd.js`
- Never commit `.env` file to version control

