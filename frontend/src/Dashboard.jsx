import React, { useState, useEffect } from 'react';

export function Dashboard({ user, currentTask, progress, coachMessage, roadmap }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <DashboardLoading />;
  }

  return (
    <main className="dashboard">
      <WelcomeHeader user={user} progress={progress} />
      <OverallProgressCard progress={progress} />
      <CurrentFocusCard currentTask={currentTask} />
      <AICoachCard coachMessage={coachMessage} />
      <RoadmapSummaryCard roadmap={roadmap} />
    </main>
  );
}

function WelcomeHeader({ user, progress }) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const userName = user?.email?.split('@')[0] || 'there';

  return (
    <header className="welcome-header">
      <h1 className="welcome-title">
        {getGreeting()}, {userName}! 👋
      </h1>
      <p className="welcome-subtitle">
        Keep building your {progress?.goal || 'skills'}
      </p>
    </header>
  );
}

function OverallProgressCard({ progress }) {
  const completedTasks = progress?.completed_tasks || 0;
  const totalTasks = progress?.total_tasks || 1;
  const progressPercent = progress?.progress_percent || 0;
  const streak = progress?.learning_streak || 0;

  return (
    <div className="card progress-card">
      <h2 className="card-header">Overall Progress</h2>
      
      <div className="progress-section">
        <div className="progress-header">
          <span className="progress-goal">{progress?.goal || 'Learning Goal'}</span>
          <span className="progress-percent">{progressPercent}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercent}%` }}
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-label={`Progress: ${progressPercent}% complete`}
          ></div>
        </div>
      </div>

      <div className="progress-stats">
        <div className="stat">
          <span className="stat-icon">📊</span>
          <span className="stat-text">{completedTasks} of {totalTasks} tasks completed</span>
        </div>
        {streak > 0 && (
          <div className="stat">
            <span className="stat-icon">🔥</span>
            <span className="stat-text">{streak}-day learning streak</span>
          </div>
        )}
      </div>
    </div>
  );
}

function CurrentFocusCard({ currentTask }) {
  if (!currentTask) {
    return <EmptyFocusCard />;
  }

  return (
    <div className="card focus-card">
      <h2 className="card-header">
        <span className="focus-icon">🎯</span>
        Current Focus
      </h2>
      
      <div className="phase-context">
        {currentTask.phase_title}
      </div>
      
      <h3 className="task-title">{currentTask.task_text}</h3>
      
      <p className="task-description">
        {currentTask.description || 'Continue with your current learning task to build your skills step by step.'}
      </p>
      
      <div className="task-meta">
        <span className="meta-item">
          <span className="meta-icon">⏱️</span>
          {currentTask.estimated_minutes || 30} minutes
        </span>
        <span className="meta-item">
          <span className="meta-icon">📚</span>
          {currentTask.content_type || 'Mixed content'}
        </span>
      </div>
      
      <button className="btn-primary focus-cta" id="continue-learning">
        Continue Learning
      </button>
    </div>
  );
}

function EmptyFocusCard() {
  return (
    <div className="card focus-card empty-state">
      <h2 className="card-header">
        <span className="focus-icon">🎯</span>
        Ready for Your Next Challenge?
      </h2>
      
      <p className="empty-message">
        You've completed all current tasks! Time to generate a new roadmap or explore advanced topics in your learning journey.
      </p>
      
      <button className="btn-primary focus-cta">
        Generate New Roadmap
      </button>
    </div>
  );
}

function AICoachCard({ coachMessage }) {
  const defaultMessage = "Great progress! Keep up the consistent learning to build strong foundations.";
  
  return (
    <div className="card coach-card">
      <h2 className="card-header">
        <span className="coach-icon">🤖</span>
        Your AI Coach
      </h2>
      
      <blockquote className="coach-message">
        "{coachMessage?.message || defaultMessage}"
      </blockquote>
      
      <button className="btn-secondary coach-cta">
        View More Tips
      </button>
    </div>
  );
}

function RoadmapSummaryCard({ roadmap }) {
  const phases = roadmap?.checkpoints || [];
  
  const getPhaseStatus = (phase, index) => {
    if (phase.completed) return { icon: '✅', label: 'Completed', class: 'completed' };
    if (phase.current) return { icon: '🔄', label: 'In Progress', class: 'current' };
    if (index === 0) return { icon: '🔄', label: 'In Progress', class: 'current' };
    return { icon: '⏳', label: 'Coming Next', class: 'upcoming' };
  };

  return (
    <div className="card roadmap-card">
      <h2 className="card-header">
        <span className="roadmap-icon">📋</span>
        Your Roadmap
      </h2>
      
      <div className="roadmap-phases">
        {phases.length > 0 ? (
          phases.slice(0, 4).map((phase, index) => {
            const status = getPhaseStatus(phase, index);
            return (
              <div key={index} className={`phase-item ${status.class}`}>
                <span className="phase-status">{status.icon}</span>
                <span className="phase-title">{phase.title}</span>
                <span className="phase-label">({status.label})</span>
              </div>
            );
          })
        ) : (
          <div className="empty-roadmap">
            <p>No roadmap generated yet. Complete onboarding to create your personalized learning path.</p>
          </div>
        )}
      </div>
      
      <button className="btn-secondary roadmap-cta">
        View Full Roadmap
      </button>
    </div>
  );
}

function DashboardLoading() {
  return (
    <main className="dashboard loading">
      <div className="loading-header">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-subtitle"></div>
      </div>
      
      <div className="card">
        <div className="skeleton skeleton-card-header"></div>
        <div className="skeleton skeleton-progress"></div>
        <div className="skeleton skeleton-stats"></div>
      </div>
      
      <div className="card focus-card">
        <div className="loading-focus">
          <span className="focus-icon">🎯</span>
          <span>Loading Your Current Task...</span>
        </div>
        <div className="skeleton skeleton-task"></div>
        <div className="skeleton skeleton-button"></div>
      </div>
      
      <div className="card">
        <div className="skeleton skeleton-card-header"></div>
        <div className="skeleton skeleton-message"></div>
      </div>
    </main>
  );
}