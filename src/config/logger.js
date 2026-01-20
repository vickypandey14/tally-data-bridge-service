const fs = require('fs');
const path = require('path');

const LOG_DIR = path.join(process.env.APPDATA || __dirname, 'TallyAgent');

if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

const LOG_FILE = path.join(LOG_DIR, 'agent.log');

const log = (msg) => {
  const timestamp = new Date().toISOString();
  fs.appendFileSync(LOG_FILE, `[${timestamp}] ${msg}\n`);
};

module.exports = { log, LOG_DIR };
