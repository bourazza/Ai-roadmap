import React, { useState } from 'react';

export function OnboardingStep2({ data, onNext, onBack }) {
  const [level, setLevel] = useState('');

  const skillLevels = [
    {
      value: 'beginner',
      title: 'Complete Beginner',
      description: "I'm starting from scratch"
    },
    {
      value: 'some-experience',
      title: 'Some Experience', 
      description: 'I know the basics but want to go deeper'
    },
    {
      value: 'intermediate',
      title: 'Intermediate',
      description: 'I can build things but want to level up'
    },
    {
      value: 'advanced',
      title: 'Advanced',
      description: 'I want to master specific advanced topics'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (level) {
      onNext({ ...data, level });
    }
  };

  return (
    <main className="onboarding-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: '33.33%' }}></div>
        <span className="progress-text">Step 2 of 6</span>
      </div>

      <div className="onboarding-container">
        <h1 className="onboarding-title">
          What's your current level with <span className="highlight">{data.goal}</span>?
        </h1>
        <p className="onboarding-subtitle">This helps us create the right roadmap</p>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="radio-group">
            {skillLevels.map((skillLevel) => (
              <label
                key={skillLevel.value}
                className={`radio-card ${level === skillLevel.value ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="level"
                  value={skillLevel.value}
                  checked={level === skillLevel.value}
                  onChange={(e) => setLevel(e.target.value)}
                  className="radio-input"
                />
                <div className="radio-content">
                  <h3 className="radio-title">{skillLevel.title}</h3>
                  <p className="radio-description">{skillLevel.description}</p>
                </div>
              </label>
            ))}
          </div>

          <div className="button-group">
            <button
              type="button"
              className="btn-secondary"
              onClick={onBack}
            >
              ← Back
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={!level}
            >
              Continue
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}