import React, { useState } from 'react';

export function AISettings() {
  const [settings, setSettings] = useState({
    aiProcessing: 'local',
    processingSpeed: 'balanced',
    backgroundProcessing: true,
    coachFrequency: 'normal',
    coachMessages: {
      encouragement: true,
      tips: true,
      struggle: true,
      celebrations: false
    }
  });

  const handleCoachMessageChange = (type) => {
    setSettings(prev => ({
      ...prev,
      coachMessages: {
        ...prev.coachMessages,
        [type]: !prev.coachMessages[type]
      }
    }));
  };

  return (
    <main className="settings-screen">
      <header className="settings-header">
        <a href="/settings" className="back-link">← Back to Settings</a>
      </header>

      <div className="settings-container">
        <h1 className="settings-title">AI & Performance</h1>

        <form className="settings-form">
          <div className="settings-section">
            <div className="section-header">
              <span className="section-icon">🤖</span>
              <h3 className="section-title">Local AI Model</h3>
            </div>

            <div className="form-group">
              <label className="form-label">AI Processing</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="aiProcessing"
                    value="local"
                    checked={settings.aiProcessing === 'local'}
                    onChange={(e) => setSettings(prev => ({ ...prev, aiProcessing: e.target.value }))}
                  />
                  Local AI (Recommended)
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="aiProcessing"
                    value="fallback"
                    checked={settings.aiProcessing === 'fallback'}
                    onChange={(e) => setSettings(prev => ({ ...prev, aiProcessing: e.target.value }))}
                  />
                  Fallback Mode Only
                </label>
              </div>
              <div className="info-message">
                <span className="info-icon">ℹ️</span>
                Local AI provides personalized roadmaps using your device's processing power
              </div>
            </div>

            <div className="status-info">
              <div className="status-item">
                <span>Model Status:</span>
                <span className="status-badge status-ready">✅ Ready</span>
              </div>
              <div className="status-item">
                <span>Last Updated:</span>
                <span>2 days ago</span>
              </div>
            </div>

            <button type="button" className="btn-secondary">
              🔄 Check for Updates
            </button>
          </div>

          <div className="settings-section">
            <h3 className="section-title">Performance Settings</h3>

            <div className="form-group">
              <label className="form-label">Processing Speed</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="processingSpeed"
                    value="fast"
                    checked={settings.processingSpeed === 'fast'}
                    onChange={(e) => setSettings(prev => ({ ...prev, processingSpeed: e.target.value }))}
                  />
                  Fast (More CPU)
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="processingSpeed"
                    value="balanced"
                    checked={settings.processingSpeed === 'balanced'}
                    onChange={(e) => setSettings(prev => ({ ...prev, processingSpeed: e.target.value }))}
                  />
                  Balanced
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="processingSpeed"
                    value="efficient"
                    checked={settings.processingSpeed === 'efficient'}
                    onChange={(e) => setSettings(prev => ({ ...prev, processingSpeed: e.target.value }))}
                  />
                  Efficient (Less CPU)
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Background Processing</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="backgroundProcessing"
                    value="enabled"
                    checked={settings.backgroundProcessing}
                    onChange={() => setSettings(prev => ({ ...prev, backgroundProcessing: true }))}
                  />
                  Enabled
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="backgroundProcessing"
                    value="disabled"
                    checked={!settings.backgroundProcessing}
                    onChange={() => setSettings(prev => ({ ...prev, backgroundProcessing: false }))}
                  />
                  Disabled
                </label>
              </div>
              <div className="info-message">
                <span className="info-icon">ℹ️</span>
                Pre-generates content when device is idle
              </div>
            </div>
          </div>

          <div className="settings-section">
            <h3 className="section-title">Coach Settings</h3>

            <div className="form-group">
              <label className="form-label">AI Coach Frequency</label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="coachFrequency"
                    value="minimal"
                    checked={settings.coachFrequency === 'minimal'}
                    onChange={(e) => setSettings(prev => ({ ...prev, coachFrequency: e.target.value }))}
                  />
                  Minimal
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="coachFrequency"
                    value="normal"
                    checked={settings.coachFrequency === 'normal'}
                    onChange={(e) => setSettings(prev => ({ ...prev, coachFrequency: e.target.value }))}
                  />
                  Normal
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="coachFrequency"
                    value="frequent"
                    checked={settings.coachFrequency === 'frequent'}
                    onChange={(e) => setSettings(prev => ({ ...prev, coachFrequency: e.target.value }))}
                  />
                  Frequent
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Coach Message Types</label>
              <div className="checkbox-group">
                <label className="checkbox-option">
                  <input
                    type="checkbox"
                    checked={settings.coachMessages.encouragement}
                    onChange={() => handleCoachMessageChange('encouragement')}
                  />
                  Progress encouragement
                </label>
                <label className="checkbox-option">
                  <input
                    type="checkbox"
                    checked={settings.coachMessages.tips}
                    onChange={() => handleCoachMessageChange('tips')}
                  />
                  Learning tips
                </label>
                <label className="checkbox-option">
                  <input
                    type="checkbox"
                    checked={settings.coachMessages.struggle}
                    onChange={() => handleCoachMessageChange('struggle')}
                  />
                  Struggle detection
                </label>
                <label className="checkbox-option">
                  <input
                    type="checkbox"
                    checked={settings.coachMessages.celebrations}
                    onChange={() => handleCoachMessageChange('celebrations')}
                  />
                  Milestone celebrations
                </label>
              </div>
            </div>
          </div>

          <button type="submit" className="btn-primary">
            Save Changes
          </button>
        </form>
      </div>
    </main>
  );
}