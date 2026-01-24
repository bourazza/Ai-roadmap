const express = require('express');
const { generateCoachingMessage } = require('../utils/aiCoach');
const db = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/coach-message
router.get('/coach-message', auth, (req, res) => {
  const userId = req.user.id;
  
  // Get user progress data
  db.all(`
    SELECT 
      COUNT(*) as total_tasks,
      SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_tasks,
      AVG(CASE WHEN completed_at IS NOT NULL THEN 
        (julianday(completed_at) - julianday(created_at)) * 24 * 60 
      END) as avg_time_minutes
    FROM roadmap_tasks 
    WHERE user_id = ?
  `, [userId], (err, results) => {
    if (err) {
      console.error('Failed to get progress data:', err);
      return res.status(500).json({ error: 'Failed to get progress data' });
    }

    const stats = results[0] || { total_tasks: 0, completed_tasks: 0, avg_time_minutes: 30 };
    
    // Analyze recent activity for struggles
    db.all(`
      SELECT task_text, status, created_at, completed_at
      FROM roadmap_tasks 
      WHERE user_id = ? 
      ORDER BY created_at DESC 
      LIMIT 5
    `, [userId], (err2, recentTasks) => {
      if (err2) {
        console.error('Failed to get recent tasks:', err2);
        return res.status(500).json({ error: 'Failed to analyze recent activity' });
      }

      // Determine struggles and patterns
      const recent_struggles = [];
      let skipped_fundamentals = false;
      
      if (recentTasks.length > 0) {
        const incompleteTasks = recentTasks.filter(t => t.status !== 'completed').length;
        if (incompleteTasks > 2) recent_struggles.push('concepts');
        
        const hasFoundationTasks = recentTasks.some(t => 
          t.task_text.toLowerCase().includes('basic') || 
          t.task_text.toLowerCase().includes('fundamental')
        );
        if (!hasFoundationTasks && stats.completed_tasks > 3) {
          skipped_fundamentals = true;
        }
      }

      const userProgress = {
        completed_tasks: stats.completed_tasks,
        total_tasks: stats.total_tasks,
        recent_struggles,
        completion_rate: stats.total_tasks > 0 ? stats.completed_tasks / stats.total_tasks : 0,
        time_spent_minutes: stats.avg_time_minutes || 30,
        skipped_fundamentals
      };

      const coachMessage = generateCoachingMessage(userProgress);
      
      res.json({ 
        messages: [{ role: 'coach', text: coachMessage }]
      });
    });
  });
});

module.exports = router;
