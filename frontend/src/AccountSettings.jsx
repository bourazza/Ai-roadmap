import React, { useState } from 'react';

export function AccountSettings() {
  const [settings, setSettings] = useState({
    email: 'sarah@example.com',
    learningReminders: true,
    reminderTime: '19:00',
    weeklyProgress: true,
    achievements: true
  });

  return (
    <main className="settings-screen">
      <header className="settings-header">
        <a href="/settings" className="back-link">← Back to Settings</a>
      </header>

      <div className="settings-container">
        <h1 className="settings-title">Account & Support</h1>

        <form className="settings-form">
          <div className="settings-section">
            <h3 className="section-title">Account Information</h3>
            
            <div className="account-info">
              <div className="info-item">
                <span>Email:</span>
                <span>{settings.email}</span>
              </div>
              <div className="info-item">
                <span>Member since:</span>
                <span>March 2024</span>
              </div>
              <div className="info-item">
                <span>Account type:</span>
                <span>Free</span>
              </div>
            </div>

            <div className="button-group">
              <button type="button" className="btn-secondary">
                ✏️ Change Email
              </button>
              <button type="button" className="btn-secondary">
                🔑 Change Password
              </button>
            </div>
          </div>

          <div className="settings-section">
            <h3 className="section-title">Notifications</h3>

            <div className="form-group">
              <label className="form-label">Learning Reminders</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="learningReminders"
                    value="enabled"
                    checked={settings.learningReminders}
                    onChange={() => setSettings(prev => ({ ...prev, learningReminders: true }))}
                  />
                  Enabled
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="learningReminders"
                    value="disabled"
                    checked={!settings.learningReminders}
                    onChange={() => setSettings(prev => ({ ...prev, learningReminders: false }))}
                  />
                  Disabled
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Reminder Time</label>
              <input
                type="time"
                className="form-input time-input"
                value={settings.reminderTime}
                onChange={(e) => setSettings(prev => ({ ...prev, reminderTime: e.target.value }))}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Weekly Progress Summary</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="weeklyProgress"
                    value="enabled"
                    checked={settings.weeklyProgress}
                    onChange={() => setSettings(prev => ({ ...prev, weeklyProgress: true }))}
                  />
                  Enabled
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="weeklyProgress"
                    value="disabled"
                    checked={!settings.weeklyProgress}
                    onChange={() => setSettings(prev => ({ ...prev, weeklyProgress: false }))}
                  />
                  Disabled
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Achievement Notifications</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="achievements"
                    value="enabled"
                    checked={settings.achievements}
                    onChange={() => setSettings(prev => ({ ...prev, achievements: true }))}
                  />
                  Enabled
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="achievements"
                    value="disabled"
                    checked={!settings.achievements}
                    onChange={() => setSettings(prev => ({ ...prev, achievements: false }))}
                  />
                  Disabled
                </label>
              </div>
            </div>
          </div>

          <div className="settings-section">
            <h3 className="section-title">Help & Support</h3>

            <div className="support-links">
              <button type="button" className="support-link">
                📚 Getting Started Guide
              </button>
              <button type="button" className="support-link">
                ❓ Frequently Asked Questions
              </button>
              <button type="button" className="support-link">
                💬 Contact Support
              </button>
              <button type="button" className="support-link">
                🐛 Report a Bug
              </button>
            </div>

            <div className="version-info">
              <div className="info-item">
                <span>App Version:</span>
                <span>1.2.0</span>
              </div>
              <button type="button" className="btn-secondary">
                🔄 Check for Updates
              </button>
            </div>
          </div>

          <button type="submit" className="btn-primary">
            Save Changes
          </button>
        </form>

        {/* Danger Zone - Separated */}
        <div className="danger-zone">
          <h3 className="danger-title">Danger Zone</h3>
          <button type="button" className="danger-button">
            🗑️ Delete Account
          </button>
          <div className="danger-warning">
            ⚠️ This will permanently delete all your data
          </div>
        </div>
      </div>
    </main>
  );
}