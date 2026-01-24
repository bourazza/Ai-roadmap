import React from 'react';
import { 
  NetworkError, 
  AIModelError, 
  AuthError, 
  DataError, 
  RoadmapError, 
  StorageError 
} from './ErrorStates';
import { 
  NoRoadmaps, 
  NoProgress, 
  NoSearchResults, 
  NoResources, 
  NoAchievements, 
  NoSavedItems, 
  NoCoachMessages, 
  OfflineMode, 
  FirstTimeUser 
} from './EmptyStates';

export function StateManager({ 
  state, 
  data = {}, 
  actions = {} 
}) {
  // Error States
  if (state === 'network-error') {
    return (
      <NetworkError 
        onRetry={actions.retry}
        onOfflineMode={actions.goOffline}
      />
    );
  }

  if (state === 'ai-model-error') {
    return (
      <AIModelError 
        onFallback={actions.useFallback}
        onReload={actions.reloadModel}
      />
    );
  }

  if (state === 'auth-error') {
    return (
      <AuthError 
        type={data.authType || 'invalid'}
        onLogin={actions.login}
        onRetry={actions.retryAuth}
      />
    );
  }

  if (state === 'data-error') {
    return (
      <DataError 
        onReload={actions.reloadData}
        onReset={actions.resetData}
      />
    );
  }

  if (state === 'roadmap-error') {
    return (
      <RoadmapError 
        onRetry={actions.retryRoadmap}
        onManual={actions.browseTopics}
      />
    );
  }

  if (state === 'storage-error') {
    return (
      <StorageError 
        onCleanup={actions.cleanupStorage}
        onExport={actions.exportData}
      />
    );
  }

  // Empty States
  if (state === 'no-roadmaps') {
    return (
      <NoRoadmaps 
        onCreateFirst={actions.createRoadmap}
        onBrowseExamples={actions.browseExamples}
      />
    );
  }

  if (state === 'no-progress') {
    return (
      <NoProgress 
        onStartLearning={actions.startTask}
        onSetGoals={actions.setGoals}
      />
    );
  }

  if (state === 'no-search-results') {
    return (
      <NoSearchResults 
        query={data.query}
        onClearSearch={actions.clearSearch}
        onBrowseAll={actions.browseAll}
      />
    );
  }

  if (state === 'no-resources') {
    return (
      <NoResources 
        topic={data.topic}
        onRequestResources={actions.requestResources}
        onExploreAlternatives={actions.exploreAlternatives}
      />
    );
  }

  if (state === 'no-achievements') {
    return (
      <NoAchievements 
        onViewGoals={actions.viewGoals}
        onStartTask={actions.startTask}
      />
    );
  }

  if (state === 'no-saved-items') {
    return (
      <NoSavedItems 
        onExploreContent={actions.exploreContent}
        onCreateRoadmap={actions.createRoadmap}
      />
    );
  }

  if (state === 'no-coach-messages') {
    return (
      <NoCoachMessages 
        onEnableCoach={actions.enableCoach}
        onAskQuestion={actions.askQuestion}
      />
    );
  }

  if (state === 'offline') {
    return (
      <OfflineMode 
        onRetryConnection={actions.retryConnection}
        onContinueOffline={actions.continueOffline}
      />
    );
  }

  if (state === 'first-time-user') {
    return (
      <FirstTimeUser 
        onStartOnboarding={actions.startOnboarding}
        onSkipToRoadmap={actions.skipToRoadmap}
      />
    );
  }

  // Default fallback
  return (
    <div className="error-state">
      <div className="error-icon">⚠️</div>
      <h2 className="error-title">Something Went Wrong</h2>
      <p className="error-message">
        An unexpected error occurred. Please try refreshing the page.
      </p>
      <div className="error-actions">
        <button className="btn-primary" onClick={() => window.location.reload()}>
          Refresh Page
        </button>
      </div>
    </div>
  );
}

// Usage examples and state definitions
export const STATE_TYPES = {
  // Error states
  NETWORK_ERROR: 'network-error',
  AI_MODEL_ERROR: 'ai-model-error', 
  AUTH_ERROR: 'auth-error',
  DATA_ERROR: 'data-error',
  ROADMAP_ERROR: 'roadmap-error',
  STORAGE_ERROR: 'storage-error',
  
  // Empty states
  NO_ROADMAPS: 'no-roadmaps',
  NO_PROGRESS: 'no-progress',
  NO_SEARCH_RESULTS: 'no-search-results',
  NO_RESOURCES: 'no-resources',
  NO_ACHIEVEMENTS: 'no-achievements',
  NO_SAVED_ITEMS: 'no-saved-items',
  NO_COACH_MESSAGES: 'no-coach-messages',
  OFFLINE: 'offline',
  FIRST_TIME_USER: 'first-time-user'
};

// Example usage:
/*
<StateManager 
  state={STATE_TYPES.NO_ROADMAPS}
  actions={{
    createRoadmap: () => navigate('/create-roadmap'),
    browseExamples: () => navigate('/examples')
  }}
/>

<StateManager 
  state={STATE_TYPES.AUTH_ERROR}
  data={{ authType: 'expired' }}
  actions={{
    login: () => navigate('/login'),
    retryAuth: () => attemptReauth()
  }}
/>
*/