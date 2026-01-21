const express = require('express');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/protected
router.get('/protected', auth, (req, res) => {
  // req.user is set by middleware
  res.json({ message: 'This is a protected resource', user: req.user });
});

module.exports = router;
