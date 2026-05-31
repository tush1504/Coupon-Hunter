const LOG_LEVELS = { debug: 0, info: 1, warn: 2, error: 3 };
const LEVEL = (process.env.LOG_LEVEL || 'info').toLowerCase();

function log(level, tag, message, data) {
  if (LOG_LEVELS[level] < LOG_LEVELS[LEVEL]) return;
  const ts = new Date().toISOString().slice(11, 23);
  const prefix = `[${ts}] [${level.toUpperCase()}] [${tag}]`;
  if (data !== undefined) {
    const str = typeof data === 'object' ? JSON.stringify(data) : data;
    console[level](`${prefix} ${message}`, str);
  } else {
    console[level](`${prefix} ${message}`);
  }
}

export const logger = {
  debug: (tag, msg, data) => log('debug', tag, msg, data),
  info:  (tag, msg, data) => log('info',  tag, msg, data),
  warn:  (tag, msg, data) => log('warn',  tag, msg, data),
  error: (tag, msg, data) => log('error', tag, msg, data),
};
