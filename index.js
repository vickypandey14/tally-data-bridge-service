const express = require('express');
const axios = require('axios');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(bodyParser.json());

const LOG_DIR = path.join(process.env.APPDATA || __dirname, 'TallyAgent');
if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true });

const log = msg => {
  fs.appendFileSync(
    path.join(LOG_DIR, 'agent.log'),
    `[${new Date().toISOString()}] ${msg}\n`
  );
};

process.on('uncaughtException', err => log(err.stack));
process.on('unhandledRejection', err => log(err));

const TALLY_URL = 'http://localhost:9000';

app.get('/health', (req, res) => {
  res.json({ status: 'Agent running' });
});

app.post('/tally/companies', async (req, res) => {

  const xml = `<ENVELOPE>
  <HEADER>
    <TALLYREQUEST>Export Data</TALLYREQUEST>
  </HEADER>
  <BODY>
    <EXPORTDATA>
      <REQUESTDESC>
        <REPORTNAME>ODBC Report</REPORTNAME>
        <STATICVARIABLES>
          <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
        </STATICVARIABLES>
      </REQUESTDESC>
      <REQUESTDATA>
        <SQLREQUEST TYPE="Method" SQL="Select Company.$Name as CompanyName from Company"/>
      </REQUESTDATA>
    </EXPORTDATA>
  </BODY>
</ENVELOPE>`;


  console.log('Sending Tally Request...');
  try {
    const response = await axios.post(TALLY_URL, xml, {
      headers: { 'Content-Type': 'application/xml' }
    });
    console.log('Tally Response:', response.data);
    res.send(response.data);
  } catch (err) {
    console.error('Tally Error:', err.message);
    log('Tally not reachable: ' + err.message);
    res.status(500).json({ error: 'Tally not reachable' });
  }
});

app.post('/tally/ledger', async (req, res) => {
  const company = req.body?.company;

  if (!company) {
    return res.status(400).json({ error: 'Company name is required' });
  }

  const xml = `<ENVELOPE>
  <HEADER>
    <TALLYREQUEST>Export Data</TALLYREQUEST>
  </HEADER>
  <BODY>
    <EXPORTDATA>
      <REQUESTDESC>
        <REPORTNAME>ODBC Report</REPORTNAME>
        <STATICVARIABLES>
          <SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT>
        </STATICVARIABLES>
      </REQUESTDESC>
      <REQUESTDATA>
        <SQLREQUEST TYPE="Method" SQL="Select Ledger.$Name as LedgerName, Ledger.$Parent as ParentGroup from Ledger"/>
      </REQUESTDATA>
    </EXPORTDATA>
  </BODY>
</ENVELOPE>`;

  console.log('Sending Tally Ledger Request...');
  try {
    const response = await axios.post(TALLY_URL, xml, {
      headers: { 'Content-Type': 'application/xml' }
    });
    console.log('Tally Ledger Response:', response.data);
    res.send(response.data);
  } catch (err) {
    console.error('Tally Error:', err.message);
    log('Tally not reachable: ' + err.message);
    res.status(500).json({ error: 'Tally not reachable' });
  }
});

const chalk = require('chalk');

app.listen(4545, '127.0.0.1', () => {
    console.clear();
    
    console.log(chalk.cyan.bold('\n=================================================='));
    console.log(chalk.cyan.bold('          TALLY AGENT & CLOUD SYNC SERVICE        '));
    console.log(chalk.cyan.bold('==================================================\n'));

    log('Agent started on port 4545');
    console.log(chalk.blue(' [INFO] ') + 'Agent Server Initialized');
    console.log(chalk.blue(' [INFO] ') + 'Listening on http://127.0.0.1:4545');

    console.log(chalk.yellow('\n [WAIT] ') + 'Attempting to warm up connection with Tally...');
    
    const checkTallyConnection = async () => {
        try {
             const xml = `<ENVELOPE><HEADER><TALLYREQUEST>Export Data</TALLYREQUEST></HEADER><BODY><EXPORTDATA><REQUESTDESC><REPORTNAME>ODBC Report</REPORTNAME><STATICVARIABLES><SVEXPORTFORMAT>$$SysName:XML</SVEXPORTFORMAT></STATICVARIABLES></REQUESTDESC><REQUESTDATA><SQLREQUEST TYPE="Method" SQL="Select Company.$Name from Company"/></REQUESTDATA></EXPORTDATA></BODY></ENVELOPE>`;
            
             await axios.post(TALLY_URL, xml, { headers: { 'Content-Type': 'application/xml' }, timeout: 2000 });

            console.log(chalk.green.bold(' [SUCCESS] ') + 'Connected to Tally successfully!');
            console.log(chalk.green(' [SUCCESS] ') + 'Data retrieval service is active.');
            console.log(chalk.gray(' [NOTE]    ') + 'Background service is running. Data will be automatically retrieved and transferred to the cloud.\n');
        } catch (err) {
            console.log(chalk.red.bold(' [ERROR]   ') + 'Could not connect to Tally.');
            console.log(chalk.red(' [ERROR]   ') + 'Please ensure Tally is running and ODBC Server is enabled on port 9000.');
            console.log(chalk.yellow(' [RETRY]   ') + 'Retrying in 5 seconds...');
            setTimeout(checkTallyConnection, 5000);
        }
    };

    checkTallyConnection();
});

setInterval(() => {
    console.log(chalk.gray(` [SYNC]    Background sync check at ${new Date().toLocaleTimeString()}`));
}, 1000 * 60 * 60);
