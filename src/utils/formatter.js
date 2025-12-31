/**
 * Format command output for Telegram message
 */
export const formatOutput = (output, maxLength = 4000) => {
  if (!output) return '';
  
  let formatted = output.toString().trim();
  
  // Truncate if too long (Telegram message limit is 4096 chars)
  if (formatted.length > maxLength) {
    formatted = formatted.substring(0, maxLength - 100);
    formatted += '\n\n... (output truncated)';
  }
  
  return formatted;
};

/**
 * Format error message
 */
export const formatError = (error) => {
  if (!error) return 'Unknown error';
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return error.toString();
};

/**
 * Escape markdown special characters for Telegram
 */
export const escapeMarkdown = (text) => {
  if (!text) return '';
  
  return text.toString()
    .replace(/\_/g, '\\_')
    .replace(/\*/g, '\\*')
    .replace(/\[/g, '\\[')
    .replace(/\]/g, '\\]')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/\~/g, '\\~')
    .replace(/\`/g, '\\`')
    .replace(/\>/g, '\\>')
    .replace(/\#/g, '\\#')
    .replace(/\+/g, '\\+')
    .replace(/\-/g, '\\-')
    .replace(/\=/g, '\\=')
    .replace(/\|/g, '\\|')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/\./g, '\\.')
    .replace(/\!/g, '\\!');
};

/**
 * Format allowed commands list
 */
export const formatAllowedCommands = (commands) => {
  if (!commands || commands.length === 0) {
    return 'No commands configured';
  }
  
  return commands.map(cmd => `• \`${cmd}\``).join('\n');
};

export default {
  formatOutput,
  formatError,
  escapeMarkdown,
  formatAllowedCommands
};

