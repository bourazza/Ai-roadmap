const express = require('express');
const cors = require('cors');
const bodyParser = require('express').json;

const authRoutes = require('./routes/auth');
const roadmapRoutes = require('./routes/roadmap');
const protectedRoutes = require('./routes/protected');
const profileRoutes = require('./routes/profile');
const generateRoutes = require('./routes/generate_roadmap');
const tasksRoutes = require('./routes/tasks');
const coachRoutes = require('./routes/coach');
const progressRoutes = require('./routes/progress');
const checkpointRoutes = require('./routes/checkpoint');
const resourceRoutes = require('./routes/resources');

const app = express();

app.use(cors());
app.use(bodyParser());

// Mount API at /api
app.use('/api', authRoutes);
app.use('/api/roadmap', roadmapRoutes);
app.use('/api', protectedRoutes);
app.use('/api', profileRoutes);
app.use('/api', generateRoutes);
app.use('/api', tasksRoutes);
app.use('/api', coachRoutes);
app.use('/api', progressRoutes);
app.use('/api', checkpointRoutes);
app.use('/api', resourceRoutes);

// Basic error handler (JSON)
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err && err.stack ? err.stack : err);
  if (res.headersSent) return next(err);
  res.status(500).json({ error: 'Internal server error' });
});

process.on('uncaughtException', (err) => {
  console.error('uncaughtException', err);
});
process.on('unhandledRejection', (reason) => {
  console.error('unhandledRejection', reason);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`SkillMap AI backend listening on http://localhost:${PORT}`);
});
