const axios = require('axios');
const { TALLY_URL, TALLY_TIMEOUT } = require('../constants');
const { getCompaniesXml, getLedgersXml, getHealthCheckXml } = require('../utils/tallyXml');
const { log } = require('../config/logger');

const XML_HEADERS = { 'Content-Type': 'application/xml' };

const fetchCompanies = async () => {
  const xml = getCompaniesXml();
  console.log('Sending Tally Request...');
  
  try {
    const response = await axios.post(TALLY_URL, xml, {
      headers: XML_HEADERS,
    });
    console.log('Tally Response:', response.data);
    return response.data;
  } catch (err) {
    const errorMsg = `Tally not reachable: ${err.message}`;
    console.error('Tally Error:', err.message);
    log(errorMsg);
    throw new Error('Tally not reachable');
  }
};

const fetchLedgers = async () => {
  const xml = getLedgersXml();
  console.log('Sending Tally Ledger Request...');
  
  try {
    const response = await axios.post(TALLY_URL, xml, {
      headers: XML_HEADERS,
    });
    console.log('Tally Ledger Response:', response.data);
    return response.data;
  } catch (err) {
    const errorMsg = `Tally not reachable: ${err.message}`;
    console.error('Tally Error:', err.message);
    log(errorMsg);
    throw new Error('Tally not reachable');
  }
};

const checkConnection = async () => {
  const xml = getHealthCheckXml();
  
  try {
    await axios.post(TALLY_URL, xml, {
      headers: XML_HEADERS,
      timeout: TALLY_TIMEOUT,
    });
    return true;
  } catch (err) {
    console.error('Tally connection check failed:', err.message);
    return false;
  }
};

module.exports = {
  fetchCompanies,
  fetchLedgers,
  checkConnection,
};
