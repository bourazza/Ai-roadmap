const db = require('../db');

// Simple auth middleware that expects: Authorization: Bearer <token>
module.exports = function authMiddleware(req, res, next) {
  const auth = req.headers['authorization'] || '';
  const parts = auth.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ error: 'Unauthorized' });
  const token = parts[1];

  db.get('SELECT s.token, s.user_id, u.email FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?', [token], (err, row) => {
    if (err) {
      console.error('Auth middleware DB error', err);
      return res.status(500).json({ error: 'Internal error' });
    }
    if (!row) return res.status(401).json({ error: 'Invalid or expired token' });

    // Attach user minimal info to request
    req.user = { id: row.user_id, email: row.email };
    next();
  });
};
