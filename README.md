# Telegram SSH Bot

A Telegram bot that allows you to manage your remote server via SSH through Telegram messages.

## Features

- 🤖 Execute shell commands on remote servers via Telegram
- 🔒 Command whitelisting for security
- 👥 User authorization (restrict access to specific users)
- 📊 Server status monitoring (`/status`, `/ping`)
- 📝 Comprehensive logging
- 🔐 Support for both password and private key SSH authentication

## Security Features

- ✅ User authorization (only whitelisted users can use the bot)
- ✅ Command whitelisting (only safe commands are allowed)
- ✅ Dangerous commands are blocked (e.g., `rm -rf /`, `shutdown`)
- ✅ All actions are logged
- ✅ SSH connection security

## Prerequisites

- Node.js 18+ (or Node.js 14+ with proper ES module support)
- A Telegram Bot Token (get one from [@BotFather](https://t.me/BotFather))
- SSH access to your remote server

## Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Copy `.env.example` to `.env` and configure it:
```bash
cp .env.example .env
```

4. Edit `.env` file with your configuration:
```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
ALLOWED_USER_IDS=123456789,987654321
SSH_HOST=your-server.com
SSH_PORT=22
SSH_USERNAME=root
SSH_PASSWORD=your_password_here
```

## Configuration

### Getting Your Telegram User ID

To get your Telegram user ID:
1. Start a chat with [@userinfobot](https://t.me/userinfobot)
2. Send `/start`
3. Copy your user ID and add it to `ALLOWED_USER_IDS` in `.env`

### SSH Authentication

You can use either password or private key authentication:

**Password authentication:**
```env
SSH_PASSWORD=your_password_here
```

**Private key authentication:**
```env
SSH_PRIVATE_KEY=-----BEGIN OPENSSH PRIVATE KEY-----
...
-----END OPENSSH PRIVATE KEY-----
SSH_PASSPHRASE=your_passphrase_if_needed
```

## Usage

1. Start the bot:
```bash
npm start
```

2. Open Telegram and start a chat with your bot

3. Send `/start` to see available commands

### Available Commands

- `/start` - Show welcome message
- `/help` - Show help information
- `/exec <command>` - Execute a command on the server
  - Example: `/exec uptime`
  - Example: `/exec df -h`
- `/status` - Get server status (uptime, disk, memory)
- `/ping` - Test SSH connectivity

## Allowed Commands

By default, the bot allows common system administration commands. You can modify the allowed commands list in `src/ssh/allowed.cmd.js`.

Dangerous commands like `rm -rf /`, `shutdown`, `reboot` are automatically blocked.

## Project Structure

```
telegram-ssh-bot/
├── src/
│   ├── app.js                 # Entry point
│   ├── bot/
│   │   ├── bot.js             # Telegram bot init
│   │   ├── commands.js        # Command router
│   │   └── middleware.js      # Auth & validation
│   ├── ssh/
│   │   ├── ssh.service.js     # SSH connection & exec
│   │   └── allowed.cmd.js     # Whitelisted commands
│   ├── config/
│   │   ├── env.js             # Load .env
│   │   └── server.js          # SSH server config
│   ├── utils/
│   │   ├── logger.js          # Logging
│   │   └── formatter.js       # Message formatting
│   └── constants/
│       └── messages.js        # Static bot messages
├── logs/
│   └── bot.log
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Logging

All bot activities are logged to `logs/bot.log`. The log level can be configured in `.env`:
- `info` - Normal operation (default)
- `warn` - Warnings
- `error` - Errors only
- `debug` - Detailed debugging information

## Security Recommendations

⚠️ **IMPORTANT SECURITY NOTES:**

1. **Always configure `ALLOWED_USER_IDS`** - Never leave it empty in production
2. **Use private key authentication** instead of passwords when possible
3. **Review and customize the allowed commands list** based on your needs
4. **Keep your `.env` file secure** - Never commit it to version control
5. **Use a dedicated SSH user** with limited permissions instead of root
6. **Monitor logs regularly** for suspicious activity
7. **Keep the bot token secure** - Anyone with the token can control your bot

## Troubleshooting

### Bot doesn't respond
- Check if the bot token is correct
- Ensure the bot is running (`npm start`)
- Check logs in `logs/bot.log`

### SSH connection fails
- Verify SSH credentials in `.env`
- Check if the server is accessible
- Verify SSH port is correct
- Check firewall settings

### Commands are blocked
- Check `src/ssh/allowed.cmd.js` for allowed commands
- Dangerous commands are automatically blocked for security

## License

MIT

## Disclaimer

This bot allows remote command execution on your server. Use it responsibly and ensure proper security measures are in place. The authors are not responsible for any misuse or damage caused by this software.

