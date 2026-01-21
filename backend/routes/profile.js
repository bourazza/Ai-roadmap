const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/profile  (protected)
router.get('/profile', auth, (req, res) => {
  const userId = req.user.id;
  db.get('SELECT user_id as userId, learning_goal, current_level, time_per_day, target_deadline, created_at FROM user_profile WHERE user_id = ?', [userId], (err, row) => {
    if (err) {
      console.error('Failed to fetch profile', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) return res.json({ profile: null });
    return res.json({ profile: row });
  });
});

// POST /api/profile  (protected) - upsert profile
router.post('/profile', auth, (req, res) => {
  const userId = req.user.id;
  const { learning_goal, current_level, time_per_day, target_deadline } = req.body || {};

  if (!learning_goal || !current_level || typeof time_per_day === 'undefined') {
    return res.status(400).json({ error: 'learning_goal, current_level and time_per_day are required' });
  }

  const stmt = db.prepare(
    `INSERT INTO user_profile (user_id, learning_goal, current_level, time_per_day, target_deadline)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET
       learning_goal=excluded.learning_goal,
       current_level=excluded.current_level,
       time_per_day=excluded.time_per_day,
       target_deadline=excluded.target_deadline`
  );

  stmt.run(userId, learning_goal, current_level, time_per_day, target_deadline || null, function (err) {
    if (err) {
      console.error('Failed to save profile', err);
      return res.status(500).json({ error: 'Database error' });
    }
    // return saved profile
    db.get('SELECT user_id as userId, learning_goal, current_level, time_per_day, target_deadline, created_at FROM user_profile WHERE user_id = ?', [userId], (e, row) => {
      if (e) {
        console.error('Failed to fetch profile after save', e);
        return res.status(500).json({ error: 'Database error' });
      }
      return res.json({ profile: row });
    });
  });
  stmt.finalize();
});

module.exports = router;
