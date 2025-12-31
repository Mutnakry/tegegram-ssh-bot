import { Client } from 'ssh2';
import { getSSHConfig } from '../config/server.js';
import logger from '../utils/logger.js';

class SSHService {
  constructor() {
    this.connection = null;
    this.config = null;
  }

  /**
   * Get or create SSH connection
   */
  async getConnection() {
    if (this.connection && this.isConnected()) {
      return this.connection;
    }

    return this.connect();
  }

  /**
   * Connect to SSH server
   */
  async connect() {
    return new Promise((resolve, reject) => {
      try {
        this.config = getSSHConfig();
        this.connection = new Client();

        this.connection.on('ready', () => {
          logger.info('SSH connection established', {
            host: this.config.host,
            port: this.config.port,
            username: this.config.username
          });
          resolve(this.connection);
        });

        this.connection.on('error', (err) => {
          logger.error('SSH connection error', { error: err.message });
          this.connection = null;
          reject(err);
        });

        this.connection.on('close', () => {
          logger.info('SSH connection closed');
          this.connection = null;
        });

        this.connection.connect(this.config);
      } catch (error) {
        logger.error('Failed to create SSH connection', { error: error.message });
        reject(error);
      }
    });
  }

  /**
   * Check if connection is active
   */
  isConnected() {
    return this.connection && this.connection._sock && !this.connection._sock.destroyed;
  }

  /**
   * Execute command on remote server
   */
  async executeCommand(command, options = {}) {
    return new Promise(async (resolve, reject) => {
      try {
        const conn = await this.getConnection();
        
        const { timeout = 30000 } = options;
        let timeoutId;

        conn.exec(command, (err, stream) => {
          if (err) {
            clearTimeout(timeoutId);
            reject(err);
            return;
          }

          let stdout = '';
          let stderr = '';

          // Set timeout
          timeoutId = setTimeout(() => {
            stream.close();
            reject(new Error('Command execution timeout'));
          }, timeout);

          stream.on('close', (code, signal) => {
            clearTimeout(timeoutId);
            
            logger.info('Command executed', {
              command,
              exitCode: code,
              signal,
              stdoutLength: stdout.length,
              stderrLength: stderr.length
            });

            resolve({
              stdout: stdout.trim(),
              stderr: stderr.trim(),
              exitCode: code,
              signal
            });
          });

          stream.on('data', (data) => {
            stdout += data.toString();
          });

          stream.stderr.on('data', (data) => {
            stderr += data.toString();
          });
        });
      } catch (error) {
        logger.error('Failed to execute command', {
          command,
          error: error.message
        });
        reject(error);
      }
    });
  }

  /**
   * Test connection (ping)
   */
  async ping() {
    const startTime = Date.now();
    try {
      await this.executeCommand('echo "pong"', { timeout: 5000 });
      const responseTime = Date.now() - startTime;
      return { success: true, responseTime };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Get server status
   */
  async getStatus() {
    try {
      const [uptime, disk, memory] = await Promise.all([
        this.executeCommand('uptime', { timeout: 5000 }).catch(() => ({ stdout: 'N/A' })),
        this.executeCommand('df -h /', { timeout: 5000 }).catch(() => ({ stdout: 'N/A' })),
        this.executeCommand('free -h', { timeout: 5000 }).catch(() => ({ stdout: 'N/A' }))
      ]);

      return {
        uptime: uptime.stdout,
        disk: disk.stdout,
        memory: memory.stdout
      };
    } catch (error) {
      throw new Error(`Failed to get status: ${error.message}`);
    }
  }

  /**
   * Close connection
   */
  close() {
    if (this.connection) {
      this.connection.end();
      this.connection = null;
    }
  }
}

// Singleton instance
const sshService = new SSHService();

export default sshService;

