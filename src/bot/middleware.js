import config from '../config/env.js';
import logger from '../utils/logger.js';

/**
 * Check if user is authorized
 */
export const isAuthorized = (userId) => {
  // If no allowed users configured, allow all (not recommended for production)
  if (config.telegram.allowedUsers.length === 0) {
    logger.warn('No allowed users configured - allowing all users', { userId });
    return true;
  }

  const authorized = config.telegram.allowedUsers.includes(userId);
  
  if (!authorized) {
    logger.warn('Unauthorized access attempt', { userId });
  }

  return authorized;
};

/**
 * Middleware to check authorization
 */
export const authMiddleware = (handler) => {
  return async (msg, match) => {
    const userId = msg.from.id;

    if (!isAuthorized(userId)) {
      return { authorized: false };
    }

    return handler(msg, match);
  };
};

/**
 * Log user action
 */
export const logAction = (userId, username, action, details = {}) => {
  logger.info('User action', {
    userId,
    username,
    action,
    ...details
  });
};

export default {
  isAuthorized,
  authMiddleware,
  logAction
};

