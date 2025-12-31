import { appendFile, mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import config from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const LOG_DIR = join(__dirname, '../../logs');
const LOG_FILE = join(LOG_DIR, 'bot.log');

// Ensure logs directory exists (lazy initialization)
let logDirInitialized = false;
const ensureLogDir = async () => {
  if (!logDirInitialized) {
    await mkdir(LOG_DIR, { recursive: true }).catch(() => {});
    logDirInitialized = true;
  }
};

const getTimestamp = () => {
  return new Date().toISOString();
};

const formatMessage = (level, message, data = null) => {
  const timestamp = getTimestamp();
  const dataStr = data ? ` | ${JSON.stringify(data)}` : '';
  return `[${timestamp}] [${level.toUpperCase()}] ${message}${dataStr}\n`;
};

const writeLog = async (level, message, data = null) => {
  await ensureLogDir();
  const logMessage = formatMessage(level, message, data);
  
  // Write to file
  await appendFile(LOG_FILE, logMessage).catch(err => {
    console.error('Failed to write to log file:', err);
  });
  
  // Also output to console
  console.log(logMessage.trim());
};

export const logger = {
  info: (message, data) => writeLog('info', message, data),
  warn: (message, data) => writeLog('warn', message, data),
  error: (message, data) => writeLog('error', message, data),
  debug: (message, data) => {
    if (config.app.logLevel === 'debug') {
      writeLog('debug', message, data);
    }
  }
};

export default logger;

