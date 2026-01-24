const express = require('express');
const { runLLMCommand } = require('../utils/llmRunner');
const { analyzeUserProfile, analyzeContentPreferences } = require('../utils/profileAnalyzer');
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
  const phases = [
    {
      phase_id: 1,
      phase_title: 'Foundation',
      phase_goal: `Learn the essential basics of ${goal}`,
      tasks: [
        {
          task_id: '1.1',
          task_title: 'Overview and Setup',
          task_duration_minutes: 30,
          task_description: `Get familiar with ${goal} fundamentals and set up learning environment`,
          resources: [
            {
              type: 'youtube',
              title: `${goal} Introduction Tutorial`,
              url: 'https://youtube.com/search?q=' + encodeURIComponent(goal + ' tutorial')
            }
          ],
          checkpoint_test: {
            type: 'explanation',
            description: `Explain what ${goal} is and its main use cases`
          }
        },
        {
          task_id: '1.2',
          task_title: 'Core Concepts',
          task_duration_minutes: 45,
          task_description: 'Learn fundamental concepts and terminology',
          resources: [
            {
              type: 'documentation',
              title: 'Official Documentation',
              url: 'https://developer.mozilla.org'
            }
          ],
          checkpoint_test: {
            type: 'quiz',
            description: 'Test understanding of core concepts'
          }
        }
      ]
    },
    {
      phase_id: 2,
      phase_title: 'Practice',
      phase_goal: 'Apply knowledge through hands-on exercises',
      tasks: [
        {
          task_id: '2.1',
          task_title: 'First Project',
          task_duration_minutes: 45,
          task_description: `Build a simple ${goal} project`,
          resources: [
            {
              type: 'article',
              title: 'Step-by-step Guide',
              url: 'https://github.com'
            }
          ],
          checkpoint_test: {
            type: 'practical',
            description: 'Complete and demonstrate the project'
          }
        }
      ]
    }
  ];

  return {
    roadmap_title: `${goal} Learning Path`,
    estimated_total_duration: '1-2 weeks',
    phases
  };
}

// POST /api/generate-roadmap
// Protected, expects { goal, current_level, time_per_day, target_deadline (optional) }
router.post('/generate-roadmap', auth, async (req, res) => {
  const userId = req.user.id;
  const { goal, current_level, time_per_day, target_deadline } = req.body || {};
  if (!goal || !current_level || typeof time_per_day === 'undefined') {
    return res.status(400).json({ error: 'goal, current_level and time_per_day are required' });
  }

  // Get user profile for analysis
  const profileAnalysis = await new Promise((resolve) => {
    db.get('SELECT * FROM user_profile WHERE user_id = ?', [userId], (err, profile) => {
      if (err || !profile) {
        resolve({ cognitive_level: 'medium', learning_pace: 'moderate', difficulty_adjustment: 'standard', assumptions: [] });
      } else {
        const analysis = analyzeUserProfile({
          skill_level: current_level,
          education_level: profile.education_level,
          background: profile.background,
          prior_knowledge: profile.prior_knowledge,
          goal
        });
        resolve(analysis);
      }
    });
  });

  // Analyze content delivery preferences
  const contentPrefs = await new Promise((resolve) => {
    db.get('SELECT * FROM user_profile WHERE user_id = ?', [userId], (err, profile) => {
      if (err || !profile) {
        resolve({ primary_language: 'english', secondary_language_usage: 'none', content_format_priority: ['video', 'text'], documentation_level: 'basic' });
      } else {
        const prefs = analyzeContentPreferences({
          mother_language: profile.mother_language,
          secondary_language: profile.secondary_language,
          preferred_learning_mode: profile.preferred_learning_mode,
          comfortable_with_docs: profile.comfortable_with_docs
        });
        resolve(prefs);
      }
    });
  });

  // Build prompt using SkillMap AI coach format with profile analysis
  const prompt = `You are SkillMap AI, a senior learning architect and instructional designer.

Generate a learning roadmap using the constraints below.

Constraints:
- Each task duration: 30–45 minutes MAX
- Roadmap divided into phases (checkpoints)
- Each phase contains: Goal, Subtasks, Resources, Validation checkpoint
- Tasks must be sequential and dependency-safe
- Beginner-friendly if skill_level is beginner
- NO paid resources

Target skill: ${String(goal)}

User profile analysis:
- Cognitive complexity level: ${profileAnalysis.cognitive_level}
- Learning pace: ${profileAnalysis.learning_pace}
- Difficulty adjustment: ${profileAnalysis.difficulty_adjustment}
- Assumptions: ${profileAnalysis.assumptions.join(', ')}

Language & content rules:
- Primary language: ${contentPrefs.primary_language}
- Secondary language usage: ${contentPrefs.secondary_language_usage}
- Content format priority: ${contentPrefs.content_format_priority.join(', ')}
- Documentation level: ${contentPrefs.documentation_level}

Output STRICT JSON:
{
  "roadmap_title": "",
  "estimated_total_duration": "",
  "phases": [
    {
      "phase_id": 1,
      "phase_title": "",
      "phase_goal": "",
      "tasks": [
        {
          "task_id": "",
          "task_title": "",
          "task_duration_minutes": 30,
          "task_description": "",
          "resources": [
            {
              "type": "youtube | article | documentation",
              "title": "",
              "url": ""
            }
          ],
          "checkpoint_test": {
            "type": "quiz | practical | explanation",
            "description": ""
          }
        }
      ]
    }
  ]
}

Rules:
- Use FREE resources only (YouTube, GitHub, official docs, MDN, W3Schools)
- Match content format to user preferences: ${contentPrefs.content_format_priority[0]} preferred
- Adjust complexity for ${profileAnalysis.cognitive_level} cognitive level
- Use ${profileAnalysis.learning_pace} pacing
- Include validation checkpoints for each task
- Ensure sequential dependencies

Return ONLY the JSON.`;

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
          const phaseTitle = phase.phase_title || '';
          (phase.tasks || []).forEach((task, tIdx) => {
            const status = (!firstSet) ? 'active' : 'pending';
            if (!firstSet) firstSet = true;
            const taskText = `${task.task_title}: ${task.task_description}`;
            tasksStmt.run(roadmapId, userId, pIdx, phaseTitle, tIdx, taskText, status);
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
