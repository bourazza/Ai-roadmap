import React, { useState } from 'react';

export function OnboardingStep1({ onNext, onSaveExit }) {
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');

  const popularGoals = [
    'Web Development',
    'Data Science', 
    'Mobile Apps',
    'Machine Learning',
    'UI/UX Design',
    'DevOps'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (goal.trim().length < 3) {
      setError('Please enter at least 3 characters');
      return;
    }
    onNext({ goal: goal.trim() });
  };

  const selectGoal = (selectedGoal) => {
    setGoal(selectedGoal);
    setError('');
  };

  return (
    <main className="onboarding-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: '16.67%' }}></div>
        <span className="progress-text">Step 1 of 6</span>
      </div>

      <div className="onboarding-container">
        <h1 className="onboarding-title">What do you want to learn?</h1>
        <p className="onboarding-subtitle">Tell us your main learning goal</p>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="form-group">
            <input
              type="text"
              className={`form-input ${error ? 'error' : ''}`}
              placeholder="e.g., Learn React, Master Python, UI/UX Design"
              value={goal}
              onChange={(e) => {
                setGoal(e.target.value);
                setError('');
              }}
              aria-describedby={error ? 'goal-error' : undefined}
            />
            {error && (
              <div id="goal-error" className="form-error" role="alert">
                ⚠️ {error}
              </div>
            )}
          </div>

          <div className="popular-goals">
            <p className="goals-label">Popular goals:</p>
            <div className="goals-grid">
              {popularGoals.map((popularGoal) => (
                <button
                  key={popularGoal}
                  type="button"
                  className="goal-pill"
                  onClick={() => selectGoal(popularGoal)}
                >
                  {popularGoal}
                </button>
              ))}
            </div>
          </div>

          <div className="button-group">
            <button
              type="submit"
              className="btn-primary"
              disabled={goal.trim().length < 3}
            >
              Continue
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={onSaveExit}
            >
              Save & Exit
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}