import React, { useState, useEffect } from 'react';

export function AICoach({ context, onAction, onDismiss }) {
  const [currentMessage, setCurrentMessage] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [sessionMessages, setSessionMessages] = useState(0);

  useEffect(() => {
    checkForCoachTriggers();
  }, [context]);

  // When coach appears automatically
  function checkForCoachTriggers() {
    if (!shouldShowCoach()) return;

    const message = generateContextualMessage(context);
    if (message) {
      showCoachMessage(message);
    }
  }

  function shouldShowCoach() {
    return (
      sessionMessages < 3 &&
      !context.isLearningActive &&
      Date.now() - context.lastCoachMessage > 300000 // 5 min
    );
  }

  function showCoachMessage(message) {
    setCurrentMessage(message);
    setIsVisible(true);
    setSessionMessages(prev => prev + 1);
  }

  function handleAction(action) {
    onAction(action, currentMessage.type);
    dismissMessage();
  }

  function dismissMessage() {
    setIsVisible(false);
    setTimeout(() => setCurrentMessage(null), 200);
    onDismiss();
  }

  if (!isVisible || !currentMessage) return null;

  return (
    <CoachMessage
      message={currentMessage}
      onAction={handleAction}
      onDismiss={dismissMessage}
      layout={context.layout || 'inline'}
    />
  );
}

// Coach UI layout
function CoachMessage({ message, onAction, onDismiss, layout }) {
  const layoutClass = layout === 'floating' ? 'coach-floating' : 'coach-inline';

  return (
    <div className={`coach-message ${layoutClass}`} role="complementary" aria-live="polite">
      <div className="coach-content">
        <div className="coach-header">
          <div className="coach-avatar">🤖</div>
          <button className="coach-close" onClick={onDismiss} aria-label="Dismiss coach">
            ✕
          </button>
        </div>
        
        <p className="coach-text">{message.text}</p>
        
        <div className="coach-actions" role="group" aria-label="Coach actions">
          {message.actions.map((action, index) => (
            <CoachButton
              key={index}
              action={action}
              onClick={() => onAction(action)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Quick action buttons
function CoachButton({ action, onClick }) {
  const getButtonClass = (action) => {
    if (action.includes('Next') || action.includes('Continue') || action.includes('Start')) {
      return 'coach-button coach-primary';
    }
    if (action.includes('Learn') || action.includes('Example') || action.includes('Review')) {
      return 'coach-button coach-learning';
    }
    if (action.includes('Help') || action.includes('Explain') || action.includes('Ask')) {
      return 'coach-button coach-help';
    }
    return 'coach-button coach-dismiss';
  };

  return (
    <button 
      className={getButtonClass(action)}
      onClick={onClick}
    >
      {action}
    </button>
  );
}

// Message types
function generateContextualMessage(context) {
  const { 
    event, 
    progress, 
    timeSpent, 
    userLevel, 
    taskType,
    strugglingDetected,
    completionRate 
  } = context;

  // Progress encouragement
  if (event === 'task_completed') {
    return {
      type: 'progress',
      text: `Great job! ${progress.completed_tasks} tasks completed.`,
      actions: ['🎯 Next Task', '📊 View Progress', '✓ Thanks']
    };
  }

  // Learning tip
  if (event === 'new_concept' && userLevel === 'beginner') {
    return {
      type: 'tip',
      text: 'Pro tip: Practice in small pieces first.',
      actions: ['💻 Try Example', '📚 Learn More', '✓ Got It']
    };
  }

  // Stuck detection
  if (strugglingDetected && timeSpent > 40) {
    return {
      type: 'support',
      text: 'Spending extra time here? That\'s normal!',
      actions: ['🆘 Get Help', '📖 Review Basics', '⏭️ Skip']
    };
  }

  // Milestone celebration
  if (event === 'checkpoint_completed') {
    return {
      type: 'celebration',
      text: '🎉 Checkpoint complete! You understand components!',
      actions: ['🚀 Next Phase', '📝 Quick Review', '✓ Awesome']
    };
  }

  // Resource suggestion
  if (event === 'resource_available' && completionRate < 0.7) {
    return {
      type: 'resource',
      text: 'This video explains props really well.',
      actions: ['▶ Watch Now', '📌 Save Later', '❌ Not Now']
    };
  }

  // Clarification offer
  if (taskType === 'complex' && timeSpent > 30) {
    return {
      type: 'clarification',
      text: 'Components can be confusing. Need clarity?',
      actions: ['❓ Explain More', '💡 Show Example', '✓ I\'m Good']
    };
  }

  // Default encouragement
  if (Math.random() < 0.3) { // 30% chance for general encouragement
    return {
      type: 'encouragement',
      text: 'You\'re making great progress!',
      actions: ['🎯 Continue', '📊 View Stats', '✓ Thanks']
    };
  }

  return null;
}

// Floating coach for Focus Mode
export function FloatingCoach({ onHelp }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="floating-coach">
      {!isExpanded ? (
        <button 
          className="coach-bubble"
          onClick={() => setIsExpanded(true)}
          aria-label="Get help from AI coach"
        >
          🤖
        </button>
      ) : (
        <div className="coach-expanded">
          <div className="coach-header">
            <span>🤖 Coach</span>
            <button onClick={() => setIsExpanded(false)}>✕</button>
          </div>
          <p>Need help with this?</p>
          <div className="coach-actions">
            <button className="coach-button coach-help" onClick={onHelp}>
              🆘 Get Help
            </button>
            <button className="coach-button coach-dismiss" onClick={() => setIsExpanded(false)}>
              ✓ I'm Good
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Toast coach for quick messages
export function ToastCoach({ message, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 4000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className="coach-toast">
      <div className="coach-avatar">🤖</div>
      <span className="coach-text">{message}</span>
      <button className="coach-close" onClick={onDismiss}>✕</button>
    </div>
  );
}