import React from 'react';

// No Roadmaps Created Yet
export function NoRoadmaps({ onCreateFirst, onBrowseExamples }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">🚀</div>
      <h2 className="empty-title">Ready to Start Learning?</h2>
      <p className="empty-message">
        Create your first personalized roadmap and begin your journey to mastering new skills.
      </p>
      <div className="empty-actions">
        <button className="btn-primary" onClick={onCreateFirst}>
          Create My First Roadmap
        </button>
        <button className="btn-secondary" onClick={onBrowseExamples}>
          See Example Roadmaps
        </button>
      </div>
    </div>
  );
}

// No Progress Yet
export function NoProgress({ onStartLearning, onSetGoals }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">📈</div>
      <h2 className="empty-title">Your Learning Journey Awaits</h2>
      <p className="empty-message">
        Complete your first task or checkpoint to start tracking your progress.
      </p>
      <div className="empty-actions">
        <button className="btn-primary" onClick={onStartLearning}>
          Start First Task
        </button>
        <button className="btn-secondary" onClick={onSetGoals}>
          Set Learning Goals
        </button>
      </div>
    </div>
  );
}

// No Search Results
export function NoSearchResults({ query, onClearSearch, onBrowseAll }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">🔍</div>
      <h2 className="empty-title">No Results for "{query}"</h2>
      <p className="empty-message">
        Try different keywords or browse all available learning paths.
      </p>
      <div className="empty-actions">
        <button className="btn-primary" onClick={onClearSearch}>
          Clear Search
        </button>
        <button className="btn-secondary" onClick={onBrowseAll}>
          Browse All Topics
        </button>
      </div>
    </div>
  );
}

// No Resources Available
export function NoResources({ topic, onRequestResources, onExploreAlternatives }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">📚</div>
      <h2 className="empty-title">No Resources for {topic}</h2>
      <p className="empty-message">
        We don't have learning materials for this topic yet. Help us improve by suggesting resources.
      </p>
      <div className="empty-actions">
        <button className="btn-primary" onClick={onRequestResources}>
          Suggest Resources
        </button>
        <button className="btn-secondary" onClick={onExploreAlternatives}>
          Explore Similar Topics
        </button>
      </div>
    </div>
  );
}

// No Achievements Yet
export function NoAchievements({ onViewGoals, onStartTask }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">🏆</div>
      <h2 className="empty-title">Your First Achievement Awaits</h2>
      <p className="empty-message">
        Complete tasks and reach milestones to unlock achievements and track your growth.
      </p>
      <div className="empty-actions">
        <button className="btn-primary" onClick={onStartTask}>
          Complete First Task
        </button>
        <button className="btn-secondary" onClick={onViewGoals}>
          View Learning Goals
        </button>
      </div>
    </div>
  );
}

// No Saved Items
export function NoSavedItems({ onExploreContent, onCreateRoadmap }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">💾</div>
      <h2 className="empty-title">Nothing Saved Yet</h2>
      <p className="empty-message">
        Save resources, tasks, and roadmaps you want to revisit later.
      </p>
      <div className="empty-actions">
        <button className="btn-primary" onClick={onExploreContent}>
          Explore Content
        </button>
        <button className="btn-secondary" onClick={onCreateRoadmap}>
          Create Roadmap
        </button>
      </div>
    </div>
  );
}

// No Coach Messages
export function NoCoachMessages({ onEnableCoach, onAskQuestion }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">🤖</div>
      <h2 className="empty-title">Your AI Coach is Quiet</h2>
      <p className="empty-message">
        Enable coaching messages to get personalized tips and encouragement as you learn.
      </p>
      <div className="empty-actions">
        <button className="btn-primary" onClick={onEnableCoach}>
          Enable AI Coach
        </button>
        <button className="btn-secondary" onClick={onAskQuestion}>
          Ask a Question
        </button>
      </div>
    </div>
  );
}

// No Network (Offline Mode)
export function OfflineMode({ onRetryConnection, onContinueOffline }) {
  return (
    <div className="empty-state offline">
      <div className="empty-icon">📱</div>
      <h2 className="empty-title">You're Offline</h2>
      <p className="empty-message">
        No internet connection. You can still access your downloaded roadmaps and progress.
      </p>
      <div className="empty-actions">
        <button className="btn-primary" onClick={onRetryConnection}>
          Check Connection
        </button>
        <button className="btn-secondary" onClick={onContinueOffline}>
          Continue Offline
        </button>
      </div>
    </div>
  );
}

// First Time User
export function FirstTimeUser({ onStartOnboarding, onSkipToRoadmap }) {
  return (
    <div className="empty-state welcome">
      <div className="empty-icon">👋</div>
      <h2 className="empty-title">Welcome to SkillMap AI</h2>
      <p className="empty-message">
        Let's create your personalized learning roadmap. It takes just 2 minutes to get started.
      </p>
      <div className="empty-actions">
        <button className="btn-primary" onClick={onStartOnboarding}>
          Get Started
        </button>
        <button className="btn-secondary" onClick={onSkipToRoadmap}>
          Skip to Roadmap
        </button>
      </div>
    </div>
  );
}