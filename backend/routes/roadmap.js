const express = require('express');
const db = require('../db');

const router = express.Router();

// POST /api/roadmap/generate
// Body: { email, skill }
router.post('/generate', (req, res) => {
  const { email, skill } = req.body || {};
  if (!email || !skill) return res.status(400).json({ error: 'email and skill required' });

  db.get('SELECT id, email FROM users WHERE email = ?', [email], (err, user) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Simple rule-based roadmap generation
    const normalized = skill.trim();
    const steps = [];

    steps.push({
      title: `Understand the fundamentals of ${normalized}`,
      details: `Read a short overview and core concepts of ${normalized}. Spend 1-2 weeks.`
    });

    steps.push({
      title: `Learn essential tools and basics for ${normalized}`,
      details: `Pick 1-2 beginner tutorials and build tiny exercises to get hands-on.`
    });

    steps.push({
      title: `Build simple projects related to ${normalized}`,
      details: `Create 2-3 small projects to apply the basics and solidify knowledge.`
    });

    steps.push({
      title: `Study intermediate topics and common pitfalls`,
      details: `Deepen knowledge with intermediate concepts and patterns used in ${normalized}.` 
    });

    steps.push({
      title: `Create a portfolio project and document learning`,
      details: `Ship a focused project that demonstrates the key skills for ${normalized}. Write a short README and share.`
    });

    steps.push({
      title: `Plan next growth steps`,
      details: `Choose a specialization area, set 3-month goals, and schedule weekly practice sessions.`
    });

    return res.json({ skill: normalized, steps });
  });
});

module.exports = router;
