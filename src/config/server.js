import config from './env.js';

/**
 * Check if SSH credentials are configured
 */
export const isSSHConfigured = () => {
  return !!(config.ssh.privateKey || config.ssh.password);
};

export const getSSHConfig = () => {
  if (!isSSHConfigured()) {
    throw new Error('SSH credentials not configured. Please set SSH_PASSWORD or SSH_PRIVATE_KEY in .env file');
  }

  const sshConfig = {
    host: config.ssh.host,
    port: config.ssh.port,
    username: config.ssh.username,
    readyTimeout: config.ssh.readyTimeout
  };

  // Use private key if available, otherwise use password
  if (config.ssh.privateKey) {
    sshConfig.privateKey = config.ssh.privateKey;
    if (config.ssh.passphrase) {
      sshConfig.passphrase = config.ssh.passphrase;
    }
  } else if (config.ssh.password) {
    sshConfig.password = config.ssh.password;
  }

  return sshConfig;
};

export default { getSSHConfig, isSSHConfigured };

