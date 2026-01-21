const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'data.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Failed to open database', err);
    process.exit(1);
  }
});

// Initialize tables: users and sessions
db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`
  );

  db.run(
    `CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      expires_at DATETIME,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )`
  );
});

// Migration support: if an older `users` table exists with `password` column,
// add `password_hash` and copy values across.
db.serialize(() => {
  db.all("PRAGMA table_info('users')", (err, rows) => {
    if (err) return console.error('Failed to read users table info', err);
    const cols = (rows || []).map(r => r.name);
    if (!cols.includes('password_hash')) {
      // Add the column
      db.run("ALTER TABLE users ADD COLUMN password_hash TEXT", (aerr) => {
        if (aerr) console.error('Failed to add password_hash column', aerr);
        else {
          // If an old `password` column exists, copy values
          if (cols.includes('password')) {
            db.run("UPDATE users SET password_hash = password", (uerr) => {
              if (uerr) console.error('Failed to migrate password to password_hash', uerr);
            });
          }
        }
      });
    }
  });
});

// Ensure roadmap_tasks has completed_at column for completion timestamps
db.serialize(() => {
  db.all("PRAGMA table_info('roadmap_tasks')", (err, rows) => {
    if (err) return console.error('Failed to read roadmap_tasks info', err);
    const cols = (rows || []).map(r => r.name);
    if (!cols.includes('completed_at')) {
      db.run("ALTER TABLE roadmap_tasks ADD COLUMN completed_at DATETIME", (aerr) => {
        if (aerr) console.error('Failed to add completed_at column to roadmap_tasks', aerr);
      });
    }
  });
});

// Create user_profile table to store onboarding data
db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS user_profile (
      user_id INTEGER PRIMARY KEY,
      learning_goal TEXT,
      current_level TEXT,
      time_per_day INTEGER,
      target_deadline TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )`
  );
});

// Store generated roadmaps
db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS roadmaps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      goal TEXT,
      data TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )`
  );
});

// Track individual roadmap tasks and status for focus mode
db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS roadmap_tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      roadmap_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      phase_index INTEGER NOT NULL,
      phase_title TEXT,
      task_index INTEGER NOT NULL,
      task_text TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending', -- pending | active | completed
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(roadmap_id) REFERENCES roadmaps(id),
      FOREIGN KEY(user_id) REFERENCES users(id)
    )`
  );
});

module.exports = db;
