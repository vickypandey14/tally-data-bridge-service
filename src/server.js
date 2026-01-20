const express = require('express');
const bodyParser = require('body-parser');
const { PORT, HOST, SYNC_INTERVAL } = require('./constants');
const { log } = require('./config/logger');
const tallyService = require('./services/tallyService');
const healthRoutes = require('./routes/health');
const tallyRoutes = require('./routes/tally');
const {
  printBanner,
  printServerInfo,
  printConnectionCheck,
  printConnectionSuccess,
  printConnectionError,
  printSyncCheck,
} = require('./utils/console');

const app = express();
app.use(bodyParser.json());

process.on('uncaughtException', (err) => log(err.stack));
process.on('unhandledRejection', (err) => log(err));

app.use(healthRoutes);
app.use('/tally', tallyRoutes);

const startServer = () => {
  app.listen(PORT, HOST, () => {
    printBanner();
    log('Agent started on port 4545');
    printServerInfo(HOST, PORT);
    printConnectionCheck();

    checkTallyConnection();
    startBackgroundSync();
  });
};

const checkTallyConnection = async () => {
  try {
    const isConnected = await tallyService.checkConnection();
    
    if (isConnected) {
      printConnectionSuccess();
    } else {
      throw new Error('Connection failed');
    }
  } catch (err) {
    printConnectionError();
    setTimeout(checkTallyConnection, 5000);
  }
};

const startBackgroundSync = () => {
  setInterval(() => {
    printSyncCheck(new Date());
  }, SYNC_INTERVAL);
};

module.exports = { startServer };
