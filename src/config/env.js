import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env file from project root
dotenv.config({ path: join(__dirname, '../../.env') });

export const config = {
  telegram: {
    botToken: process.env.TELEGRAM_BOT_TOKEN || '',
    allowedUsers: process.env.ALLOWED_USER_IDS 
      ? process.env.ALLOWED_USER_IDS.split(',').map(id => parseInt(id.trim()))
      : []
  },
  ssh: {
    host: process.env.SSH_HOST || 'localhost',
    port: parseInt(process.env.SSH_PORT || '22'),
    username: process.env.SSH_USERNAME || 'root',
    password: process.env.SSH_PASSWORD || '',
    privateKey: process.env.SSH_PRIVATE_KEY || '',
    passphrase: process.env.SSH_PASSPHRASE || '',
    readyTimeout: parseInt(process.env.SSH_READY_TIMEOUT || '20000')
  },
  app: {
    logLevel: process.env.LOG_LEVEL || 'info'
  }
};

// Validate required config
if (!config.telegram.botToken) {
  throw new Error('TELEGRAM_BOT_TOKEN is required in .env file');
}

export default config;

