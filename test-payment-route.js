// Simple test to verify payment routes are loaded correctly
const express = require('express');
const router = express.Router();

// Test route
router.get('/test', (req, res) => {
  res.json({ message: 'Payment routes are working!' });
});

router.post('/advance', async (req, res) => {
  res.json({ 
    message: 'Advance payment endpoint is accessible',
    body: req.body 
  });
});

module.exports = router;
