import React, { useState, useEffect } from 'react';

export function FocusMode({ task, onExit, onComplete, onPause }) {
  const [timerActive, setTimerActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(task.estimated_minutes * 60);
  const [resourcesExpanded, setResourcesExpanded] = useState(true);
  const [showCheckpoint, setShowCheckpoint] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  // What appears on screen
  return (
    <div className="focus-mode" data-testid="focus-mode">
      <FocusHeader 
        taskTitle={task.title}
        onExit={handleExit}
        onMenuToggle={() => setShowMenu(!showMenu)}
      />
      
      <main className="focus-content">
        <TaskInfo task={task} />
        <Timer 
          timeRemaining={timeRemaining}
          isActive={timerActive}
          onStart={() => setTimerActive(true)}
          onPause={() => setTimerActive(false)}
          onStop={handleTimerStop}
        />
        <ResourcePanel 
          resources={task.resources}
          isExpanded={resourcesExpanded}
          onToggle={() => setResourcesExpanded(!resourcesExpanded)}
        />
        <CompletionButton onComplete={handleComplete} />
      </main>

      {showCheckpoint && (
        <CheckpointTest 
          task={task}
          onPass={handleCheckpointPass}
          onSkip={handleCheckpointSkip}
        />
      )}

      {showCompletion && (
        <CompletionCelebration 
          task={task}
          onNext={handleNext}
          onDashboard={onExit}
        />
      )}

      {showMenu && (
        <FocusMenu 
          onClose={() => setShowMenu(false)}
          onDashboard={onExit}
          onPause={onPause}
        />
      )}
    </div>
  );

  // What actions are allowed
  function handleExit() {
    if (timerActive || timeRemaining < task.estimated_minutes * 60) {
      showExitConfirmation();
    } else {
      onExit();
    }
  }

  function handleComplete() {
    if (task.requiresCheckpoint) {
      setShowCheckpoint(true);
    } else {
      completeTask();
    }
  }

  function handleCheckpointPass() {
    setShowCheckpoint(false);
    completeTask();
  }

  function handleCheckpointSkip() {
    setShowCheckpoint(false);
    completeTask();
  }

  // What happens on task completion
  function completeTask() {
    setShowCompletion(true);
    onComplete(task.id);
  }

  function handleNext() {
    setShowCompletion(false);
    onExit(); // Return to dashboard/roadmap
  }

  function handleTimerStop() {
    setTimerActive(false);
    setTimeRemaining(task.estimated_minutes * 60);
  }

  function showExitConfirmation() {
    const minutes = Math.floor((task.estimated_minutes * 60 - timeRemaining) / 60);
    if (confirm(`You'll lose ${minutes} minutes of progress. Exit anyway?`)) {
      onExit();
    }
  }
}

// What appears on screen: Minimal header
function FocusHeader({ taskTitle, onExit, onMenuToggle }) {
  return (
    <header className="focus-header">
      <button className="exit-button" onClick={onExit}>
        ✕ Exit Focus
      </button>
      <h1 className="header-task-title">{taskTitle}</h1>
      <button className="menu-button" onClick={onMenuToggle}>
        ⋯ Menu
      </button>
    </header>
  );
}

// What appears on screen: Task information
function TaskInfo({ task }) {
  return (
    <div className="task-info">
      <div className="phase-context">{task.phase_title}</div>
      <h2 className="focus-task-title">{task.title}</h2>
      <p className="focus-task-description">{task.description}</p>
    </div>
  );
}

// What appears on screen: Timer (optional)
function Timer({ timeRemaining, isActive, onStart, onPause, onStop }) {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const progress = ((35 * 60 - timeRemaining) / (35 * 60)) * 100;

  useEffect(() => {
    let interval;
    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, timeRemaining]);

  if (timeRemaining === 0) {
    return (
      <div className="timer-completed">
        <div className="timer-message">✅ Time's up! Great work!</div>
        <p>You've spent 35 minutes on this task</p>
        <div className="timer-actions">
          <button className="btn-secondary">Take a Break</button>
          <button className="btn-primary">Continue Learning</button>
        </div>
      </div>
    );
  }

  return (
    <div className="timer-section">
      <div className="timer-display">
        ⏱️ {minutes}:{seconds.toString().padStart(2, '0')} remaining
      </div>
      <div className="timer-progress">
        <div className="timer-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="timer-controls">
        {!isActive ? (
          <button className="btn-primary" onClick={onStart}>▶️ Start Timer</button>
        ) : (
          <>
            <button className="btn-secondary" onClick={onPause}>⏸️ Pause</button>
            <button className="btn-secondary" onClick={onStop}>⏹️ Stop</button>
          </>
        )}
      </div>
    </div>
  );
}

// What appears on screen: Learning resources
function ResourcePanel({ resources, isExpanded, onToggle }) {
  return (
    <div className="resource-panel">
      <button className="resource-header" onClick={onToggle}>
        <span>📚 Learning Resources ({resources.length} items)</span>
        <span>{isExpanded ? '▼ Collapse' : '▲ Expand'}</span>
      </button>
      
      {isExpanded && (
        <div className="resource-list">
          {resources.map((resource, index) => (
            <ResourceItem key={index} resource={resource} />
          ))}
        </div>
      )}
    </div>
  );
}

function ResourceItem({ resource }) {
  const getIcon = (type) => {
    const icons = { Video: '🎥', Documentation: '📖', Practice: '💻', Reading: '📝' };
    return icons[type] || '📚';
  };

  const getButtonText = (type) => {
    const texts = { 
      Video: '▶ Watch Tutorial', 
      Documentation: '📖 Read Docs', 
      Practice: '💻 Open CodeSandbox',
      Reading: '📝 Read Article'
    };
    return texts[type] || 'Open Resource';
  };

  return (
    <div className="resource-item">
      <div className="resource-info">
        <h4>{getIcon(resource.type)} {resource.title}</h4>
        {resource.provider && <p>{resource.provider} • {resource.duration}</p>}
      </div>
      <button 
        className="resource-button"
        onClick={() => window.open(resource.url, '_blank')}
      >
        {getButtonText(resource.type)}
      </button>
    </div>
  );
}

// What appears on screen: Completion button
function CompletionButton({ onComplete }) {
  return (
    <div className="completion-section">
      <button className="btn-primary completion-button" onClick={onComplete}>
        Mark as Complete
      </button>
    </div>
  );
}

// What happens on task completion: Checkpoint test
function CheckpointTest({ task, onPass, onSkip }) {
  const [response, setResponse] = useState('');

  return (
    <div className="checkpoint-overlay">
      <div className="checkpoint-modal">
        <h2>Ready to complete?</h2>
        <p>Let's check your understanding</p>
        
        <div className="checkpoint-content">
          <h3>📝 Quick Check</h3>
          <p>Explain in your own words: What is a React component and how do you pass data to it?</p>
          
          <textarea
            className="checkpoint-input"
            placeholder="A React component is..."
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            rows={4}
          />
          
          <div className="checkpoint-actions">
            <button 
              className="btn-primary"
              onClick={onPass}
              disabled={response.length < 20}
            >
              Submit Answer
            </button>
            <button className="btn-secondary" onClick={onSkip}>
              Skip for Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// What happens on task completion: Success celebration
function CompletionCelebration({ task, onNext, onDashboard }) {
  return (
    <div className="completion-overlay">
      <div className="completion-modal">
        <h2>🎉 Well Done!</h2>
        <p>You've mastered React components!</p>
        <p>Task completed successfully</p>
        
        <div className="completion-actions">
          <button className="btn-primary" onClick={onNext}>
            Continue to Next Task
          </button>
          <button className="btn-secondary" onClick={onDashboard}>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

// What is hidden: Menu with minimal options
function FocusMenu({ onClose, onDashboard, onPause }) {
  return (
    <div className="menu-overlay" onClick={onClose}>
      <div className="menu-panel" onClick={(e) => e.stopPropagation()}>
        <button className="menu-close" onClick={onClose}>✕ Close</button>
        <button className="menu-item" onClick={onDashboard}>🏠 Dashboard</button>
        <button className="menu-item" onClick={() => window.history.back()}>📋 Roadmap</button>
        <button className="menu-item" onClick={onPause}>⏸️ Pause Learning</button>
        <button className="menu-item">🤖 Get Help</button>
        <button className="menu-item">⚙️ Settings</button>
      </div>
    </div>
  );
}