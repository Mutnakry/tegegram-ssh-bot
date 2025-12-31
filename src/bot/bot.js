import TelegramBot from 'node-telegram-bot-api';
import config from '../config/env.js';
import logger from '../utils/logger.js';

let botInstance = null;

/**
 * Initialize Telegram bot
 */
export const initBot = () => {
  if (botInstance) {
    return botInstance;
  }

  const token = config.telegram.botToken;

  if (!token) {
    throw new Error('Telegram bot token is required');
  }

  botInstance = new TelegramBot(token, { polling: true });

  botInstance.on('polling_error', (error) => {
    logger.error('Telegram polling error', { error: error.message });
  });

  logger.info('Telegram bot initialized');

  return botInstance;
};

/**
 * Get bot instance
 */
export const getBot = () => {
  if (!botInstance) {
    return initBot();
  }
  return botInstance;
};

export default {
  initBot,
  getBot
};

