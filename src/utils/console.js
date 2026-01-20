const chalk = require('chalk');

const printBanner = () => {
  console.clear();
  console.log(chalk.cyan.bold('\n=================================================='));
  console.log(chalk.cyan.bold('          TALLY AGENT & CLOUD SYNC SERVICE        '));
  console.log(chalk.cyan.bold('==================================================\n'));
};

const printServerInfo = (host, port) => {
  console.log(chalk.blue(' [INFO] ') + 'Agent Server Initialized');
  console.log(chalk.blue(' [INFO] ') + `Listening on http://${host}:${port}`);
};

const printConnectionCheck = () => {
  console.log(chalk.yellow('\n [WAIT] ') + 'Attempting to warm up connection with Tally...');
};

const printConnectionSuccess = () => {
  console.log(chalk.green.bold(' [SUCCESS] ') + 'Connected to Tally successfully!');
  console.log(chalk.green(' [SUCCESS] ') + 'Data retrieval service is active.');
  console.log(chalk.gray(' [NOTE]    ') + 'Background service is running. Data will be automatically retrieved and transferred to the cloud.\n');
};

const printConnectionError = () => {
  console.log(chalk.red.bold(' [ERROR]   ') + 'Could not connect to Tally.');
  console.log(chalk.red(' [ERROR]   ') + 'Please ensure Tally is running and ODBC Server is enabled on port 9000.');
  console.log(chalk.yellow(' [RETRY]   ') + 'Retrying in 5 seconds...');
};

const printSyncCheck = (time) => {
  console.log(chalk.gray(` [SYNC]    Background sync check at ${time.toLocaleTimeString()}`));
};

module.exports = {
  printBanner,
  printServerInfo,
  printConnectionCheck,
  printConnectionSuccess,
  printConnectionError,
  printSyncCheck,
};
