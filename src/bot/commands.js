import { getBot } from './bot.js';
import { isAuthorized, logAction } from './middleware.js';
import { isCommandAllowed } from '../ssh/allowed.cmd.js';
import sshService from '../ssh/ssh.service.js';
import MESSAGES from '../constants/messages.js';
import { formatOutput, formatError, formatAllowedCommands } from '../utils/formatter.js';
import { ALLOWED_COMMANDS } from '../ssh/allowed.cmd.js';
import logger from '../utils/logger.js';

const bot = getBot();

/**
 * Register all bot commands
 */
export const registerCommands = () => {
  // Start command
  bot.onText(/\/start/, async (msg) => {
    const userId = msg.from.id;
    const username = msg.from.username || msg.from.first_name;

    if (!isAuthorized(userId)) {
      await bot.sendMessage(msg.chat.id, MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown'
      });
      return;
    }

    logAction(userId, username, 'start');
    await bot.sendMessage(msg.chat.id, MESSAGES.WELCOME, {
      parse_mode: 'Markdown'
    });
  });

  // Help command
  bot.onText(/\/help/, async (msg) => {
    const userId = msg.from.id;
    const username = msg.from.username || msg.from.first_name;

    if (!isAuthorized(userId)) {
      await bot.sendMessage(msg.chat.id, MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown'
      });
      return;
    }

    logAction(userId, username, 'help');
    await bot.sendMessage(msg.chat.id, MESSAGES.HELP, {
      parse_mode: 'Markdown'
    });
  });

  // Execute command
  bot.onText(/\/exec (.+)/, async (msg, match) => {
    const userId = msg.from.id;
    const username = msg.from.username || msg.from.first_name;
    const command = match[1].trim();

    if (!isAuthorized(userId)) {
      await bot.sendMessage(msg.chat.id, MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown'
      });
      return;
    }

    // Check if SSH is configured
    if (!isSSHConfigured()) {
      await bot.sendMessage(msg.chat.id, MESSAGES.SSH_NOT_CONFIGURED, {
        parse_mode: 'Markdown'
      });
      return;
    }

    // Check if command is allowed
    if (!isCommandAllowed(command)) {
      logAction(userId, username, 'command_blocked', { command });
      const allowedList = formatAllowedCommands(ALLOWED_COMMANDS.slice(0, 10));
      await bot.sendMessage(
        msg.chat.id,
        MESSAGES.COMMAND_BLOCKED.replace('{allowed}', allowedList),
        { parse_mode: 'Markdown' }
      );
      return;
    }

    logAction(userId, username, 'exec', { command });

    // Send "executing" message
    const statusMsg = await bot.sendMessage(
      msg.chat.id,
      MESSAGES.COMMAND_EXECUTING,
      { parse_mode: 'Markdown' }
    );

    try {
      const result = await sshService.executeCommand(command);
      
      let response;
      if (result.stderr && !result.stdout) {
        // Error output
        response = MESSAGES.COMMAND_ERROR.replace(
          '{error}',
          formatOutput(result.stderr)
        );
      } else if (result.stdout || result.stderr) {
        // Success with output
        const output = result.stdout || result.stderr;
        response = MESSAGES.COMMAND_SUCCESS.replace(
          '{output}',
          formatOutput(output)
        );
      } else {
        // No output
        response = MESSAGES.NO_OUTPUT;
      }

      await bot.editMessageText(response, {
        chat_id: msg.chat.id,
        message_id: statusMsg.message_id,
        parse_mode: 'Markdown'
      });
    } catch (error) {
      logger.error('Command execution error', {
        userId,
        username,
        command,
        error: error.message
      });

      const errorMsg = MESSAGES.COMMAND_ERROR.replace(
        '{error}',
        formatError(error)
      );

      await bot.editMessageText(errorMsg, {
        chat_id: msg.chat.id,
        message_id: statusMsg.message_id,
        parse_mode: 'Markdown'
      });
    }
  });

  // Status command
  bot.onText(/\/status/, async (msg) => {
    const userId = msg.from.id;
    const username = msg.from.username || msg.from.first_name;

    if (!isAuthorized(userId)) {
      await bot.sendMessage(msg.chat.id, MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown'
      });
      return;
    }

    // Check if SSH is configured
    if (!isSSHConfigured()) {
      await bot.sendMessage(msg.chat.id, MESSAGES.SSH_NOT_CONFIGURED, {
        parse_mode: 'Markdown'
      });
      return;
    }

    logAction(userId, username, 'status');

    const statusMsg = await bot.sendMessage(
      msg.chat.id,
      MESSAGES.STATUS_CHECKING,
      { parse_mode: 'Markdown' }
    );

    try {
      const status = await sshService.getStatus();
      
      const response = `
📊 *Server Status*

*Uptime:*
\`\`\`
${formatOutput(status.uptime)}
\`\`\`

*Disk Usage:*
\`\`\`
${formatOutput(status.disk)}
\`\`\`

*Memory:*
\`\`\`
${formatOutput(status.memory)}
\`\`\`
`;

      await bot.editMessageText(response, {
        chat_id: msg.chat.id,
        message_id: statusMsg.message_id,
        parse_mode: 'Markdown'
      });
    } catch (error) {
      logger.error('Status check error', {
        userId,
        username,
        error: error.message
      });

      const errorMsg = MESSAGES.COMMAND_ERROR.replace(
        '{error}',
        formatError(error)
      );

      await bot.editMessageText(errorMsg, {
        chat_id: msg.chat.id,
        message_id: statusMsg.message_id,
        parse_mode: 'Markdown'
      });
    }
  });

  // Ping command
  bot.onText(/\/ping/, async (msg) => {
    const userId = msg.from.id;
    const username = msg.from.username || msg.from.first_name;

    if (!isAuthorized(userId)) {
      await bot.sendMessage(msg.chat.id, MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown'
      });
      return;
    }

    // Check if SSH is configured
    if (!isSSHConfigured()) {
      await bot.sendMessage(msg.chat.id, MESSAGES.SSH_NOT_CONFIGURED, {
        parse_mode: 'Markdown'
      });
      return;
    }

    logAction(userId, username, 'ping');

    const statusMsg = await bot.sendMessage(
      msg.chat.id,
      MESSAGES.PING_CHECKING,
      { parse_mode: 'Markdown' }
    );

    try {
      const result = await sshService.ping();
      
      if (result.success) {
        const response = MESSAGES.PING_SUCCESS.replace(
          '{time}',
          result.responseTime.toString()
        );
        await bot.editMessageText(response, {
          chat_id: msg.chat.id,
          message_id: statusMsg.message_id,
          parse_mode: 'Markdown'
        });
      } else {
        throw new Error(result.error || 'Ping failed');
      }
    } catch (error) {
      logger.error('Ping error', {
        userId,
        username,
        error: error.message
      });

      const errorMsg = MESSAGES.CONNECTION_ERROR.replace(
        '{error}',
        formatError(error)
      );

      await bot.editMessageText(errorMsg, {
        chat_id: msg.chat.id,
        message_id: statusMsg.message_id,
        parse_mode: 'Markdown'
      });
    }
  });

  // Handle invalid commands
  bot.on('message', async (msg) => {
    // Ignore if message starts with / (already handled)
    if (msg.text && msg.text.startsWith('/')) {
      return;
    }

    // Ignore non-text messages
    if (!msg.text) {
      return;
    }

    const userId = msg.from.id;

    if (!isAuthorized(userId)) {
      await bot.sendMessage(msg.chat.id, MESSAGES.UNAUTHORIZED, {
        parse_mode: 'Markdown'
      });
      return;
    }

    // If message looks like a command but doesn't start with /exec
    if (msg.text.trim()) {
      await bot.sendMessage(msg.chat.id, MESSAGES.INVALID_COMMAND, {
        parse_mode: 'Markdown'
      });
    }
  });

  logger.info('Bot commands registered');
};

export default {
  registerCommands
};

