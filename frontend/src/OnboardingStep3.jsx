import React, { useState } from 'react';

export function OnboardingStep3({ data, onNext, onBack }) {
  const [timePerDay, setTimePerDay] = useState('');
  const [targetCompletion, setTargetCompletion] = useState('no-deadline');
  const [customMonths, setCustomMonths] = useState('');
  const [learningDays, setLearningDays] = useState({
    monday: true,
    tuesday: true,
    wednesday: true,
    thursday: true,
    friday: true,
    saturday: false,
    sunday: false
  });

  const timeOptions = [
    { value: '15-30', label: '15-30 minutes' },
    { value: '30-60', label: '30-60 minutes' },
    { value: '60-120', label: '1-2 hours' },
    { value: '120+', label: '2+ hours' }
  ];

  const targetOptions = [
    { value: 'no-deadline', label: 'No deadline' },
    { value: '1', label: '1 month' },
    { value: '3', label: '3 months' },
    { value: '6', label: '6 months' },
    { value: 'custom', label: 'Custom' }
  ];

  const dayLabels = {
    monday: 'Mon',
    tuesday: 'Tue', 
    wednesday: 'Wed',
    thursday: 'Thu',
    friday: 'Fri',
    saturday: 'Sat',
    sunday: 'Sun'
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (timePerDay) {
      const scheduleData = {
        ...data,
        timePerDay,
        targetCompletion: targetCompletion === 'custom' ? customMonths : targetCompletion,
        learningDays: Object.keys(learningDays).filter(day => learningDays[day])
      };
      onNext(scheduleData);
    }
  };

  const toggleDay = (day) => {
    setLearningDays(prev => ({
      ...prev,
      [day]: !prev[day]
    }));
  };

  return (
    <main className="onboarding-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: '50%' }}></div>
        <span className="progress-text">Step 3 of 6</span>
      </div>

      <div className="onboarding-container">
        <h1 className="onboarding-title">How much time can you dedicate?</h1>
        <p className="onboarding-subtitle">We'll create tasks that fit your schedule</p>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="form-section">
            <h3 className="section-title">Time per day</h3>
            <div className="radio-group horizontal">
              {timeOptions.map((option) => (
                <label
                  key={option.value}
                  className={`radio-card compact ${timePerDay === option.value ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="timePerDay"
                    value={option.value}
                    checked={timePerDay === option.value}
                    onChange={(e) => setTimePerDay(e.target.value)}
                    className="radio-input"
                  />
                  <span className="radio-label">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-section">
            <h3 className="section-title">Target completion (optional)</h3>
            <div className="radio-group horizontal">
              {targetOptions.map((option) => (
                <label
                  key={option.value}
                  className={`radio-card compact ${targetCompletion === option.value ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="targetCompletion"
                    value={option.value}
                    checked={targetCompletion === option.value}
                    onChange={(e) => setTargetCompletion(e.target.value)}
                    className="radio-input"
                  />
                  <span className="radio-label">{option.label}</span>
                </label>
              ))}
            </div>
            {targetCompletion === 'custom' && (
              <div className="custom-input">
                <input
                  type="number"
                  className="form-input inline"
                  placeholder="6"
                  min="1"
                  max="24"
                  value={customMonths}
                  onChange={(e) => setCustomMonths(e.target.value)}
                />
                <span>months</span>
              </div>
            )}
          </div>

          <div className="form-section">
            <h3 className="section-title">Learning days</h3>
            <div className="days-grid">
              {Object.entries(dayLabels).map(([day, label]) => (
                <label
                  key={day}
                  className={`day-checkbox ${learningDays[day] ? 'selected' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={learningDays[day]}
                    onChange={() => toggleDay(day)}
                    className="checkbox-input"
                  />
                  <span className="day-label">{label}</span>
                </label>
              ))}
            </div>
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
              disabled={!timePerDay}
            >
              Continue
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}