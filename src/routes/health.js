const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ status: 'Agent running' });
});

module.exports = router;
