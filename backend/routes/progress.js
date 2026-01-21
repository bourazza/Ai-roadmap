const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/progress
// Returns progress stats for the user's latest roadmap
router.get('/progress', auth, async (req, res) => {
  const userId = req.user.id;
  try {
    // get latest roadmap for user
    db.get('SELECT id, goal, data, created_at FROM roadmaps WHERE user_id = ? ORDER BY created_at DESC LIMIT 1', [userId], (err, roadmap) => {
      if (err) {
        console.error('Failed to get latest roadmap', err);
        return res.status(500).json({ error: 'Database error' });
      }
      if (!roadmap) {
        return res.json({ current_phase_index: null, current_phase_title: null, completed_tasks: 0, total_tasks: 0, progress_percent: 0, daily_reminder: null });
      }

      const roadmapId = roadmap.id;
      db.get('SELECT COUNT(*) as total FROM roadmap_tasks WHERE user_id = ? AND roadmap_id = ?', [userId, roadmapId], (tErr, tRow) => {
        if (tErr) {
          console.error('Failed to count total tasks', tErr);
          return res.status(500).json({ error: 'Database error' });
        }
        const total = (tRow && tRow.total) || 0;
        db.get("SELECT COUNT(*) as completed FROM roadmap_tasks WHERE user_id = ? AND roadmap_id = ? AND status = 'completed'", [userId, roadmapId], (cErr, cRow) => {
          if (cErr) {
            console.error('Failed to count completed tasks', cErr);
            return res.status(500).json({ error: 'Database error' });
          }
          const completed = (cRow && cRow.completed) || 0;
          // find current phase: active task or next pending phase
          db.get("SELECT phase_index, phase_title FROM roadmap_tasks WHERE user_id = ? AND roadmap_id = ? AND status = 'active' ORDER BY phase_index, task_index LIMIT 1", [userId, roadmapId], (aErr, aRow) => {
            if (aErr) {
              console.error('Failed to get active task', aErr);
              return res.status(500).json({ error: 'Database error' });
            }
            const progressPercent = total === 0 ? 0 : Math.round((completed / total) * 100);

            const now = new Date();
            // check if any task completed today
            db.get("SELECT COUNT(*) as today FROM roadmap_tasks WHERE user_id = ? AND completed_at >= date('now')", [userId], (dErr, dRow) => {
              if (dErr) {
                console.error('Failed to check today completions', dErr);
                return res.status(500).json({ error: 'Database error' });
              }
              const todayCount = (dRow && dRow.today) || 0;
              const dailyReminder = todayCount === 0 ? 'You have not completed a task today. Try a focused 30-45 minute session.' : null;

              if (aRow) {
                return res.json({ current_phase_index: aRow.phase_index, current_phase_title: aRow.phase_title, completed_tasks: completed, total_tasks: total, progress_percent: progressPercent, daily_reminder: dailyReminder });
              }

              // else find next phase index among pending tasks
              db.get("SELECT phase_index, phase_title FROM roadmap_tasks WHERE user_id = ? AND roadmap_id = ? AND status != 'completed' ORDER BY phase_index ASC LIMIT 1", [userId, roadmapId], (nErr, nRow) => {
                if (nErr) {
                  console.error('Failed to get next phase', nErr);
                  return res.status(500).json({ error: 'Database error' });
                }
                if (nRow) {
                  return res.json({ current_phase_index: nRow.phase_index, current_phase_title: nRow.phase_title, completed_tasks: completed, total_tasks: total, progress_percent: progressPercent, daily_reminder: dailyReminder });
                }
                // all completed
                return res.json({ current_phase_index: null, current_phase_title: 'Completed', completed_tasks: completed, total_tasks: total, progress_percent: progressPercent, daily_reminder: dailyReminder });
              });
            });
          });
        });
      });
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal error' });
  }
});

module.exports = router;
