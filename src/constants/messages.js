export const MESSAGES = {
  WELCOME: `
🤖 *Telegram SSH Bot*

Welcome! This bot allows you to manage your remote server via SSH.

*Available Commands:*
/start - Show this welcome message
/help - Show help information
/exec <command> - Execute a command on the server
/status - Check server status
/ping - Test server connectivity

⚠️ *Security Note:* Only authorized users can use this bot.
`,

  HELP: `
*Help - Telegram SSH Bot*

*Commands:*
\`/exec <command>\` - Execute a shell command
  Example: /exec uptime
  Example: /exec df -h

\`/status\` - Get server status (uptime, disk, memory)

\`/ping\` - Test SSH connectivity

*Security:*
- Only whitelisted commands are allowed
- All commands are logged
- Unauthorized access attempts are blocked
`,

  UNAUTHORIZED: `
❌ *Access Denied*

You are not authorized to use this bot.
`,

  CONNECTION_ERROR: `
❌ *Connection Error*

Failed to connect to SSH server. Please check:
- Server is accessible
- SSH credentials are correct
- Network connectivity
`,

  COMMAND_EXECUTING: `
⚙️ Executing command...
`,

  COMMAND_SUCCESS: `
✅ *Command executed successfully*

*Output:*
\`\`\`
{output}
\`\`\`
`,

  COMMAND_ERROR: `
❌ *Command execution failed*

*Error:*
\`\`\`
{error}
\`\`\`
`,

  COMMAND_BLOCKED: `
🚫 *Command Blocked*

This command is not allowed for security reasons.

*Allowed commands:*
{allowed}
`,

  STATUS_CHECKING: `
🔍 Checking server status...
`,

  PING_CHECKING: `
🏓 Testing connectivity...
`,

  PING_SUCCESS: `
✅ *Server is reachable*

Response time: {time}ms
`,

  INVALID_COMMAND: `
❌ Invalid command format.

Use: /exec <command>
Example: /exec uptime
`,

  NO_OUTPUT: `
✅ Command executed (no output)
`,

  SSH_NOT_CONFIGURED: `
❌ *SSH Not Configured*

SSH credentials are not configured. Please set SSH_PASSWORD or SSH_PRIVATE_KEY in the .env file to use SSH commands.
`
};

export default MESSAGES;

