import React, { useState } from 'react';

export function ProfileSettings() {
  const [settings, setSettings] = useState({
    learningGoal: 'React Development',
    currentLevel: 'some-experience',
    timePerDay: '30-60',
    schedule: ['mon', 'tue', 'wed', 'thu', 'fri'],
    targetDeadline: '3 months',
    background: 'career-changer',
    education: 'bachelors'
  });

  const levels = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'some-experience', label: 'Some Experience' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const timeOptions = [
    { value: '15-30', label: '15-30 min' },
    { value: '30-60', label: '30-60 min' },
    { value: '1-2', label: '1-2 hours' },
    { value: '2+', label: '2+ hours' }
  ];

  const days = [
    { value: 'mon', label: 'Mon' },
    { value: 'tue', label: 'Tue' },
    { value: 'wed', label: 'Wed' },
    { value: 'thu', label: 'Thu' },
    { value: 'fri', label: 'Fri' },
    { value: 'sat', label: 'Sat' },
    { value: 'sun', label: 'Sun' }
  ];

  const backgrounds = [
    { value: 'career-changer', label: 'Career Changer' },
    { value: 'student', label: 'Student' },
    { value: 'professional', label: 'Professional' },
    { value: 'other', label: 'Other' }
  ];

  const educationLevels = [
    { value: 'high-school', label: 'High School' },
    { value: 'bachelors', label: "Bachelor's" },
    { value: 'masters', label: "Master's" },
    { value: 'self-taught', label: 'Self-taught' }
  ];

  const handleScheduleChange = (day) => {
    setSettings(prev => ({
      ...prev,
      schedule: prev.schedule.includes(day)
        ? prev.schedule.filter(d => d !== day)
        : [...prev.schedule, day]
    }));
  };

  return (
    <main className="settings-screen">
      <header className="settings-header">
        <a href="/settings" className="back-link">← Back to Settings</a>
      </header>

      <div className="settings-container">
        <h1 className="settings-title">Profile & Learning</h1>

        <form className="settings-form">
          <div className="settings-section">
            <div className="form-group">
              <label className="form-label">Learning Goal</label>
              <input
                type="text"
                className="form-input"
                value={settings.learningGoal}
                onChange={(e) => setSettings(prev => ({ ...prev, learningGoal: e.target.value }))}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Current Level</label>
              <div className="radio-group">
                {levels.map(level => (
                  <label key={level.value} className="radio-option">
                    <input
                      type="radio"
                      name="currentLevel"
                      value={level.value}
                      checked={settings.currentLevel === level.value}
                      onChange={(e) => setSettings(prev => ({ ...prev, currentLevel: e.target.value }))}
                    />
                    {level.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Time Available Per Day</label>
              <div className="radio-group">
                {timeOptions.map(option => (
                  <label key={option.value} className="radio-option">
                    <input
                      type="radio"
                      name="timePerDay"
                      value={option.value}
                      checked={settings.timePerDay === option.value}
                      onChange={(e) => setSettings(prev => ({ ...prev, timePerDay: e.target.value }))}
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Learning Schedule</label>
              <div className="checkbox-group schedule-grid">
                {days.map(day => (
                  <label key={day.value} className="checkbox-option">
                    <input
                      type="checkbox"
                      checked={settings.schedule.includes(day.value)}
                      onChange={() => handleScheduleChange(day.value)}
                    />
                    {day.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Target Deadline (Optional)</label>
              <input
                type="text"
                className="form-input"
                value={settings.targetDeadline}
                onChange={(e) => setSettings(prev => ({ ...prev, targetDeadline: e.target.value }))}
                placeholder="e.g., 3 months"
              />
            </div>
          </div>

          <div className="settings-section">
            <h3 className="section-title">Background Information (Optional)</h3>

            <div className="form-group">
              <label className="form-label">Professional Background</label>
              <div className="radio-group">
                {backgrounds.map(bg => (
                  <label key={bg.value} className="radio-option">
                    <input
                      type="radio"
                      name="background"
                      value={bg.value}
                      checked={settings.background === bg.value}
                      onChange={(e) => setSettings(prev => ({ ...prev, background: e.target.value }))}
                    />
                    {bg.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Education Level</label>
              <div className="radio-group">
                {educationLevels.map(edu => (
                  <label key={edu.value} className="radio-option">
                    <input
                      type="radio"
                      name="education"
                      value={edu.value}
                      checked={settings.education === edu.value}
                      onChange={(e) => setSettings(prev => ({ ...prev, education: e.target.value }))}
                    />
                    {edu.label}
                  </label>
                ))}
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