/**
 * Whitelist of allowed commands for security
 * Commands not in this list will be blocked
 */

// List of allowed commands (can use wildcards)
export const ALLOWED_COMMANDS = [
  'uptime',
  'whoami',
  'pwd',
  'ls',
  'ls -la',
  'ls -lh',
  'df',
  'df -h',
  'free',
  'free -h',
  'top -bn1',
  'htop',
  'ps',
  'ps aux',
  'systemctl status *',
  'systemctl start *',
  'systemctl stop *',
  'systemctl restart *',
  'systemctl enable *',
  'systemctl disable *',
  'journalctl -u *',
  'journalctl -n *',
  'tail -n *',
  'tail -f *',
  'cat *',
  'grep *',
  'curl *',
  'wget *',
  'ping *',
  'netstat',
  'ss',
  'iptables -L',
  'docker ps',
  'docker logs *',
  'git status',
  'git pull',
  'npm *',
  'node *',
  'python *',
  'python3 *'
];

/**
 * Check if a command is allowed
 * Supports wildcard matching
 */
export const isCommandAllowed = (command) => {
  if (!command || typeof command !== 'string') {
    return false;
  }

  const cmd = command.trim();
  
  // Check exact match
  if (ALLOWED_COMMANDS.includes(cmd)) {
    return true;
  }

  // Check wildcard patterns
  for (const pattern of ALLOWED_COMMANDS) {
    if (pattern.includes('*')) {
      const regex = new RegExp(
        '^' + pattern.replace(/\*/g, '.*') + '$'
      );
      if (regex.test(cmd)) {
        return true;
      }
    }
  }

  // Block dangerous commands
  const dangerousCommands = [
    'rm -rf /',
    'mkfs',
    'fdisk',
    'dd if=',
    'shutdown',
    'reboot',
    'poweroff',
    'init 0',
    'init 6'
  ];

  for (const dangerous of dangerousCommands) {
    if (cmd.includes(dangerous)) {
      return false;
    }
  }

  return false;
};

export default {
  ALLOWED_COMMANDS,
  isCommandAllowed
};

