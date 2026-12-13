// EDU-SRC-001 Auth route (placeholder v1.0)
// Real login with the database and password hashing is added in v1.0.0.
const express = require('express');

const router = express.Router();

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  return res.status(501).json({ error: 'Login not implemented yet' });
});

module.exports = router;
