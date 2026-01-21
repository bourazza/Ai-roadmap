const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

// Helper to get last completed time
function getLastCompletedAt(userId) {
  return new Promise((resolve, reject) => {
    db.get('SELECT MAX(completed_at) as last FROM roadmap_tasks WHERE user_id = ?', [userId], (err, row) => {
      if (err) return reject(err);
      resolve(row ? row.last : null);
    });
  });
}

// Helper to fetch roadmap phase objective
function getPhaseObjective(roadmapId, phaseIndex) {
  return new Promise((resolve, reject) => {
    db.get('SELECT data FROM roadmaps WHERE id = ?', [roadmapId], (err, row) => {
      if (err) return reject(err);
      if (!row) return resolve(null);
      try {
        const data = JSON.parse(row.data);
        const phase = (data.phases || [])[phaseIndex] || null;
        resolve(phase ? phase.objective || null : null);
      } catch (e) {
        return resolve(null);
      }
    });
  });
}

// GET /api/coach-message
// Optional query params: event=completed&id=<taskId>
router.get('/coach-message', auth, async (req, res) => {
  const userId = req.user.id;
  const event = req.query.event || null;
  const id = req.query.id ? Number(req.query.id) : null;

  try {
    if (event === 'completed' && id) {
      // Fetch completed task and next task
      const task = await new Promise((resolve, reject) => db.get('SELECT * FROM roadmap_tasks WHERE id = ? AND user_id = ?', [id, userId], (e, r) => e ? reject(e) : resolve(r)));
      if (!task) return res.status(404).json({ error: 'Task not found' });

      // fetch roadmap objective for explanation
      const objective = await getPhaseObjective(task.roadmap_id, task.phase_index);

      const encouragement = `Nice work finishing: "${task.task_text}". Great progress!`;
      const explain = objective ? `Why this matters: Completing this task helps you toward the phase goal: ${objective}` : `Why this matters: This task is a focused step that builds your skills steadily.`;

      return res.json({ messages: [ { role: 'coach', text: encouragement }, { role: 'coach', text: explain } ] });
    }

    // Check inactivity (>48 hours)
    const lastCompleted = await getLastCompletedAt(userId);
    let lastTime = lastCompleted;
    if (!lastTime) {
      // fallback: check latest roadmap created
      lastTime = await new Promise((resolve, reject) => db.get('SELECT MAX(created_at) AS last FROM roadmaps WHERE user_id = ?', [userId], (e, r) => e ? reject(e) : resolve(r && r.last)));
    }

    if (lastTime) {
      const lastDate = new Date(lastTime);
      const diffMs = Date.now() - lastDate.getTime();
      const diffHours = diffMs / (1000 * 60 * 60);
      if (diffHours >= 48) {
        const warn = `We haven't seen progress in a while. You've been inactive for ${Math.floor(diffHours)} hours — try a short 30-45 minute session to get back on track.`;
        return res.json({ messages: [ { role: 'coach', text: warn } ] });
      }
    }

    // Else, explain current active task
    const activeTask = await new Promise((resolve, reject) => db.get('SELECT * FROM roadmap_tasks WHERE user_id = ? AND status = ? ORDER BY phase_index, task_index LIMIT 1', [userId, 'active'], (e, r) => e ? reject(e) : resolve(r)));
    if (activeTask) {
      const objective = await getPhaseObjective(activeTask.roadmap_id, activeTask.phase_index);
      const explain = objective ? `Current task: "${activeTask.task_text}". Why this matters: ${objective}` : `Current task: "${activeTask.task_text}". Why this matters: this step helps you make measurable progress.`;
      return res.json({ messages: [ { role: 'coach', text: explain } ] });
    }

    return res.json({ messages: [ { role: 'coach', text: 'No active tasks right now. Great job — consider generating a new roadmap when ready.' } ] });
  } catch (err) {
    console.error('Coach endpoint failed', err);
    return res.status(500).json({ error: 'Internal error' });
  }
});

module.exports = router;
