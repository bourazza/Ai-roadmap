const express = require('express');
const { runLLMCommand } = require('../utils/llmRunner');
const db = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

// Helper: safe parse JSON from text (try to extract first JSON object)
function extractJson(text) {
  text = (text || '').trim();
  // If text starts with { or [, try direct parse
  try {
    if (text.startsWith('{') || text.startsWith('[')) return JSON.parse(text);
  } catch (e) {
    // fall through to regex
  }

  // Try to find first {...} or [...]
  const objMatch = text.match(/(\{[\s\S]*\})/);
  const arrMatch = text.match(/(\[[\s\S]*\])/);
  const candidate = objMatch ? objMatch[1] : (arrMatch ? arrMatch[1] : null);
  if (!candidate) throw new Error('No JSON found in model output');
  return JSON.parse(candidate);
}

// Fallback generator (rule-based), returns roadmap object with phases array
function fallbackRoadmap({ goal, current_level, time_per_day, target_deadline }) {
  // Create simple 3-phase roadmap
  const phases = [
    {
      title: 'Foundations',
      objective: `Learn the essential basics to get started with ${goal}`,
      tasks: [
        `Read a concise overview of ${goal} (30-45 min)`,
        `Complete a short tutorial covering core concepts (30-45 min)`,
        `Try a tiny exercise implementing a minimal example (30-45 min)`
      ]
    },
    {
      title: 'Practice',
      objective: `Apply core concepts by building small projects and exercises`,
      tasks: [
        `Build a small project that uses key features of ${goal} (30-45 min)`,
        `Follow a focused intermediate tutorial (30-45 min)`,
        `Refactor or extend the small project with one new feature (30-45 min)`
      ]
    },
    {
      title: 'Showcase',
      objective: `Create a portfolio piece and consolidate learning`,
      tasks: [
        `Design and implement a focused project showcasing learned skills (30-45 min)`,
        `Write a short README documenting what you learned (30-45 min)`,
        `Plan next steps and a 3-month learning schedule (30-45 min)`
      ]
    }
  ];

  return { phases };
}

// POST /api/generate-roadmap
// Protected, expects { goal, current_level, time_per_day, target_deadline (optional) }
router.post('/generate-roadmap', auth, async (req, res) => {
  const userId = req.user.id;
  const { goal, current_level, time_per_day, target_deadline } = req.body || {};
  if (!goal || !current_level || typeof time_per_day === 'undefined') {
    return res.status(400).json({ error: 'goal, current_level and time_per_day are required' });
  }

  // Build prompt following requirements: JSON-only output, phases->title/objective/tasks (3-5 tasks each)
  const prompt = `You are an assistant that produces a concise JSON roadmap for a learner.
Output ONLY valid JSON. Do not include any extra explanation or commentary.
The JSON must be an object with a top-level key "phases" which is an array of phase objects.
Each phase must have: "title" (string), "objective" (string), and "tasks" (array of 3 to 5 strings).
Tasks should be small, actionable, and each take about 30-45 minutes.
Do not overwhelm the user. Keep the plan realistic for the user's level.

Input:
goal: ${String(goal)}
current_level: ${String(current_level)}
time_per_day: ${String(time_per_day)}
target_deadline: ${String(target_deadline || '')}

Produce the roadmap now as JSON.`;

  const llmCmd = process.env.LLM_CMD || null; // e.g., "./run_llama_local.sh" that reads stdin and prints JSON

  let roadmapObj = null;
  if (llmCmd) {
    try {
      // runLLMCommand pipes prompt to stdin and returns stdout/stderr
      const { stdout, stderr } = await runLLMCommand(llmCmd, [], prompt, 60 * 1000);
      if (stderr) console.error('LLM stderr:', stderr);
      roadmapObj = extractJson(stdout);
    } catch (e) {
      console.error('LLM execution/parsing failed:', e && e.message);
      // fall back to rule-based generator
    }
  }

  if (!roadmapObj) {
    roadmapObj = fallbackRoadmap({ goal, current_level, time_per_day, target_deadline });
  }

  // Basic validation: ensure phases array with required fields
  if (!roadmapObj || !Array.isArray(roadmapObj.phases)) {
    return res.status(500).json({ error: 'Invalid roadmap format from model' });
  }

  // Save to DB
  // Prevent generating a new roadmap if user has incomplete tasks
  db.get("SELECT 1 FROM roadmap_tasks WHERE user_id = ? AND status != 'completed' LIMIT 1", [userId], (chkErr, chkRow) => {
    if (chkErr) {
      console.error('Failed to check existing tasks', chkErr);
      return res.status(500).json({ error: 'Database error' });
    }
    if (chkRow) {
      return res.status(409).json({ error: 'You have an active roadmap. Complete it before generating a new one.' });
    }

    const insert = db.prepare('INSERT INTO roadmaps (user_id, goal, data) VALUES (?, ?, ?)');
    insert.run(userId, goal, JSON.stringify(roadmapObj), function (err) {
      if (err) {
        console.error('Failed to save roadmap', err);
        return res.status(500).json({ error: 'Failed to save roadmap' });
      }
      const roadmapId = this.lastID;

      // Populate roadmap_tasks table: one row per task, set first task as active
      const tasksStmt = db.prepare('INSERT INTO roadmap_tasks (roadmap_id, user_id, phase_index, phase_title, task_index, task_text, status) VALUES (?, ?, ?, ?, ?, ?, ?)');
      let firstSet = false;
      try {
        (roadmapObj.phases || []).forEach((phase, pIdx) => {
          const phaseTitle = phase.title || '';
          (phase.tasks || []).forEach((taskText, tIdx) => {
            const status = (!firstSet) ? 'active' : 'pending';
            if (!firstSet) firstSet = true;
            tasksStmt.run(roadmapId, userId, pIdx, phaseTitle, tIdx, String(taskText), status);
          });
        });
      } catch (e) {
        console.error('Failed to populate tasks', e);
      } finally {
        tasksStmt.finalize();
      }

      return res.json({ id: roadmapId, roadmap: roadmapObj });
    });
    insert.finalize();
  });
});

module.exports = router;
