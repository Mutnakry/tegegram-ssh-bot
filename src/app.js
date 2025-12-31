import { initBot } from './bot/bot.js';
import { registerCommands } from './bot/commands.js';
import logger from './utils/logger.js';
import sshService from './ssh/ssh.service.js';
import { isSSHConfigured } from './config/server.js';

/**
 * Main application entry point
 */
async function start() {
  try {
    logger.info('Starting Telegram SSH Bot...');

    // Initialize Telegram bot
    initBot();

    // Register bot commands
    registerCommands();

    // Test SSH connection (only if configured)
    if (isSSHConfigured()) {
      logger.info('Testing SSH connection...');
      try {
        const pingResult = await sshService.ping();
        if (pingResult.success) {
          logger.info('SSH connection test successful', {
            responseTime: pingResult.responseTime
          });
        } else {
          logger.warn('SSH connection test failed', {
            error: pingResult.error
          });
        }
      } catch (error) {
        logger.warn('SSH connection test error - Bot will still start, but SSH commands may not work', {
          error: error.message
        });
      }
    } else {
      logger.warn('SSH credentials not configured - Please set SSH_PASSWORD or SSH_PRIVATE_KEY in .env file to use SSH commands');
    }

    logger.info('Telegram SSH Bot is running');

    // Graceful shutdown
    process.on('SIGINT', () => {
      logger.info('Shutting down...');
      sshService.close();
      process.exit(0);
    });

    process.on('SIGTERM', () => {
      logger.info('Shutting down...');
      sshService.close();
      process.exit(0);
    });
  } catch (error) {
    logger.error('Failed to start bot', { error: error.message });
    process.exit(1);
  }
}

// Start the application
start();

