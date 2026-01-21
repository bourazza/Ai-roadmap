const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/tasks/current - return the active task for the user
router.get('/tasks/current', auth, (req, res) => {
  const userId = req.user.id;
  db.get('SELECT id, roadmap_id, phase_index, phase_title, task_index, task_text, status FROM roadmap_tasks WHERE user_id = ? AND status = ? ORDER BY phase_index, task_index LIMIT 1', [userId, 'active'], (err, row) => {
    if (err) {
      console.error('Failed to get current task', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) return res.json({ task: null });
    return res.json({ task: row });
  });
});

// POST /api/tasks/:id/complete - mark a task completed and activate next pending
router.post('/tasks/:id/complete', auth, (req, res) => {
  const userId = req.user.id;
  const taskId = Number(req.params.id);
  if (!taskId) return res.status(400).json({ error: 'Invalid task id' });

  db.get('SELECT id, roadmap_id, phase_index, phase_title, task_index, task_text, status FROM roadmap_tasks WHERE id = ? AND user_id = ?', [taskId, userId], (err, row) => {
    if (err) {
      console.error('Failed to fetch task', err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) return res.status(404).json({ error: 'Task not found' });
    if (row.status === 'completed') return res.status(400).json({ error: 'Task already completed' });

    const now = new Date().toISOString();
    // mark as completed
    db.run('UPDATE roadmap_tasks SET status = ?, completed_at = ? WHERE id = ?', ['completed', now, taskId], function (uErr) {
      if (uErr) {
        console.error('Failed to mark task completed', uErr);
        return res.status(500).json({ error: 'Database error' });
      }

      // find next pending task for user
      db.get('SELECT id FROM roadmap_tasks WHERE user_id = ? AND status = ? ORDER BY phase_index ASC, task_index ASC LIMIT 1', [userId, 'pending'], (nErr, nextRow) => {
        if (nErr) {
          console.error('Failed to fetch next task', nErr);
          return res.status(500).json({ error: 'Database error' });
        }
        if (nextRow) {
          db.run('UPDATE roadmap_tasks SET status = ? WHERE id = ?', ['active', nextRow.id], (sErr) => {
            if (sErr) console.error('Failed to activate next task', sErr);
            // return completed and next
            return res.json({ completed: row, nextTaskId: nextRow.id });
          });
        } else {
          // no next task
          return res.json({ completed: row, nextTaskId: null });
        }
      });
    });
  });
});

// Optional: GET /api/tasks - list tasks for user (ordered)
router.get('/tasks', auth, (req, res) => {
  const userId = req.user.id;
  db.all('SELECT id, roadmap_id, phase_index, phase_title, task_index, task_text, status, completed_at FROM roadmap_tasks WHERE user_id = ? ORDER BY phase_index, task_index', [userId], (err, rows) => {
    if (err) {
      console.error('Failed to list tasks', err);
      return res.status(500).json({ error: 'Database error' });
    }
    return res.json({ tasks: rows || [] });
  });
});

module.exports = router;
