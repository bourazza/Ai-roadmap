const express = require('express');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const db = require('../db');

const router = express.Router();

// POST /api/register
router.post('/register', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'email and password required' });
  }

  const saltRounds = 10;
  const hashed = bcrypt.hashSync(password, saltRounds);

  const stmt = db.prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)');
  stmt.run(email, hashed, function (err) {
    if (err) {
      if (err.code === 'SQLITE_CONSTRAINT') {
        return res.status(409).json({ error: 'User already exists' });
      }
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    const id = this.lastID;

    // create session token
    const token = crypto.randomBytes(32).toString('hex');
    const insertSession = db.prepare('INSERT INTO sessions (token, user_id) VALUES (?, ?)');
    insertSession.run(token, id, (sErr) => {
      if (sErr) console.error('Failed to create session', sErr);
      // return user + token (token might be undefined on error but registration succeeded)
      return res.json({ user: { id, email }, token: token });
    });
    insertSession.finalize();
  });
  stmt.finalize();
});

// POST /api/login
router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'email and password required' });
  }

  db.get('SELECT id, email, password_hash FROM users WHERE email = ?', [email], (err, row) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) return res.status(401).json({ error: 'Invalid credentials' });

    const match = bcrypt.compareSync(password, row.password_hash);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    // create session token
    const token = crypto.randomBytes(32).toString('hex');
    const insertSession = db.prepare('INSERT INTO sessions (token, user_id) VALUES (?, ?)');
    insertSession.run(token, row.id, (sErr) => {
      if (sErr) {
        console.error('Failed to create session', sErr);
        return res.status(500).json({ error: 'Failed to create session' });
      }
      return res.json({ user: { id: row.id, email: row.email }, token });
    });
    insertSession.finalize();
  });
});

module.exports = router;
