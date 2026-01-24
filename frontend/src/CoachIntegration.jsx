import React, { useState } from 'react';
import { AICoach, FloatingCoach, ToastCoach } from './AICoach';

// Example: Dashboard with inline coach
export function DashboardWithCoach({ user, progress, currentTask }) {
  const [coachContext, setCoachContext] = useState({
    event: 'dashboard_visit',
    progress: progress,
    userLevel: user.level,
    isLearningActive: false,
    lastCoachMessage: Date.now() - 400000, // 6+ minutes ago
    layout: 'inline'
  });

  const handleCoachAction = (action, messageType) => {
    console.log('Coach action:', action, messageType);
    
    // Handle specific actions
    switch (action) {
      case '🎯 Next Task':
        // Navigate to next task
        break;
      case '📊 View Progress':
        // Show progress modal
        break;
      case '🆘 Get Help':
        // Open help system
        break;
      default:
        // Generic action handling
    }
  };

  const handleCoachDismiss = () => {
    setCoachContext(prev => ({
      ...prev,
      lastCoachMessage: Date.now()
    }));
  };

  return (
    <div className="dashboard">
      <h1>Welcome back, {user.name}!</h1>
      
      {/* Regular dashboard content */}
      <div className="progress-card">
        <h2>Overall Progress</h2>
        <div className="progress-bar">
          <div style={{ width: `${progress.percent}%` }} />
        </div>
      </div>

      {/* AI Coach appears automatically based on context */}
      <AICoach
        context={coachContext}
        onAction={handleCoachAction}
        onDismiss={handleCoachDismiss}
      />

      <div className="current-task-card">
        <h2>Current Focus</h2>
        <p>{currentTask?.title}</p>
        <button>Continue Learning</button>
      </div>
    </div>
  );
}

// Example: Focus Mode with floating coach
export function FocusModeWithCoach({ task }) {
  const [showToast, setShowToast] = useState(false);

  const handleFloatingCoachHelp = () => {
    // Show help for current task
    console.log('User needs help with:', task.title);
    setShowToast(true);
  };

  return (
    <div className="focus-mode">
      <header className="focus-header">
        <button>✕ Exit Focus</button>
        <h1>{task.title}</h1>
        <button>⋯ Menu</button>
      </header>

      <main className="focus-content">
        <h2>{task.title}</h2>
        <p>{task.description}</p>
        
        {/* Task resources and content */}
        <div className="resource-panel">
          {/* Resources here */}
        </div>

        <button className="btn-primary">Mark as Complete</button>
      </main>

      {/* Floating coach - minimal, non-intrusive */}
      <FloatingCoach onHelp={handleFloatingCoachHelp} />

      {/* Toast coach for quick feedback */}
      {showToast && (
        <ToastCoach
          message="Great work! 🎉"
          onDismiss={() => setShowToast(false)}
        />
      )}
    </div>
  );
}

// Example: Roadmap with contextual coach
export function RoadmapWithCoach({ roadmap, currentTask }) {
  const [coachTriggers, setCoachTriggers] = useState({});

  // Trigger coach on checkpoint completion
  const handleCheckpointComplete = (checkpointId) => {
    setCoachTriggers({
      event: 'checkpoint_completed',
      checkpointId: checkpointId,
      isLearningActive: false,
      layout: 'inline'
    });
  };

  return (
    <div className="roadmap">
      <h1>Your Learning Roadmap</h1>
      
      {roadmap.checkpoints.map(checkpoint => (
        <div key={checkpoint.id} className="checkpoint-card">
          <h2>{checkpoint.title}</h2>
          <p>{checkpoint.description}</p>
          
          {/* Coach appears after checkpoint completion */}
          {coachTriggers.checkpointId === checkpoint.id && (
            <AICoach
              context={coachTriggers}
              onAction={(action) => console.log('Checkpoint coach action:', action)}
              onDismiss={() => setCoachTriggers({})}
            />
          )}
          
          {checkpoint.tasks.map(task => (
            <div key={task.id} className="task-row">
              <span>{task.title}</span>
              {task.completed && (
                <button onClick={() => handleCheckpointComplete(checkpoint.id)}>
                  ✅
                </button>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// Coach trigger utility
export function useCoachTriggers() {
  const [triggers, setTriggers] = useState([]);

  const addTrigger = (trigger) => {
    setTriggers(prev => [...prev, { ...trigger, id: Date.now() }]);
  };

  const removeTrigger = (id) => {
    setTriggers(prev => prev.filter(t => t.id !== id));
  };

  // Automatic triggers based on user behavior
  const checkAutoTriggers = (context) => {
    const { timeSpent, completionRate, strugglingDetected } = context;

    // Struggling detection
    if (timeSpent > 45 && completionRate < 0.3) {
      addTrigger({
        type: 'support',
        message: 'This is challenging! Need some help?',
        actions: ['🆘 Get Help', '📖 Review', '✓ I\'m OK']
      });
    }

    // Quick completion check
    if (timeSpent < 10 && completionRate > 0.9) {
      addTrigger({
        type: 'verification',
        message: 'Quick work! Make sure you understand.',
        actions: ['📝 Quick Test', '▶ Continue', '✓ I\'m Sure']
      });
    }

    // Encouragement for steady progress
    if (timeSpent > 20 && completionRate > 0.5) {
      addTrigger({
        type: 'encouragement',
        message: 'Great steady progress! Keep it up.',
        actions: ['🎯 Continue', '📊 View Stats', '✓ Thanks']
      });
    }
  };

  return { triggers, addTrigger, removeTrigger, checkAutoTriggers };
}