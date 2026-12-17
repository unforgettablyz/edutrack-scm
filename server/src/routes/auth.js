// EDU-SRC-001 Auth route (v1.1 - CR-003)
// FR-01: a registered user can log in with email and password.
// NFR-02: passwords are only ever compared against bcrypt hashes.
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { secret } = require('../middleware/requireAuth');

// Only the columns login needs; never send password_hash further than this.
function toPublicUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}

// Returns the user if email and password match, otherwise null.
// `database` can be swapped for a fake in unit tests.
async function authenticate(email, password, database = db) {
  const result = await database.query(
    'SELECT id, name, email, password_hash, role FROM users WHERE email = $1 LIMIT 1',
    [email]
  );
  const user = result.rows[0];
  if (!user) return null;
  const ok = await bcrypt.compare(password.toLowerCase(), user.password_hash);
  return ok ? toPublicUser(user) : null;
}

const router = express.Router();

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await authenticate(email.trim(), password);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, secret(), { expiresIn: '2h' });
    return res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
module.exports.authenticate = authenticate;
