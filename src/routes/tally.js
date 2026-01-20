const express = require('express');
const router = express.Router();
const tallyService = require('../services/tallyService');

router.post('/companies', async (req, res) => {
  try {
    const data = await tallyService.fetchCompanies();
    res.send(data);
  } catch (err) {
    res.status(500).json({ error: 'Tally not reachable' });
  }
});

router.post('/ledger', async (req, res) => {
  const company = req.body?.company;

  if (!company) {
    return res.status(400).json({ error: 'Company name is required' });
  }

  try {
    const data = await tallyService.fetchLedgers();
    res.send(data);
  } catch (err) {
    res.status(500).json({ error: 'Tally not reachable' });
  }
});

module.exports = router;
