import React, { useState } from 'react';

export function RoadmapScreen({ roadmap, currentTask, progress, onTaskSelect, onFocusMode }) {
  const [expandedCheckpoints, setExpandedCheckpoints] = useState(
    new Set([currentTask?.checkpoint_id])
  );

  const toggleCheckpoint = (checkpointId) => {
    setExpandedCheckpoints(prev => {
      const next = new Set(prev);
      if (next.has(checkpointId)) {
        next.delete(checkpointId);
      } else {
        next.add(checkpointId);
      }
      return next;
    });
  };

  return (
    <main className="roadmap-screen">
      <RoadmapHeader 
        progress={progress} 
        onFocusMode={onFocusMode}
      />
      <div className="roadmap-timeline">
        {roadmap?.checkpoints?.map((checkpoint, index) => (
          <CheckpointCard
            key={checkpoint.id}
            checkpoint={checkpoint}
            index={index}
            isExpanded={expandedCheckpoints.has(checkpoint.id)}
            onToggle={() => toggleCheckpoint(checkpoint.id)}
            currentTask={currentTask}
            onTaskSelect={onTaskSelect}
          />
        ))}
      </div>
    </main>
  );
}

function RoadmapHeader({ progress, onFocusMode }) {
  return (
    <header className="roadmap-header">
      <div className="header-nav">
        <button className="back-button">← Back to Dashboard</button>
        <button className="focus-button" onClick={onFocusMode}>
          🎯 Focus Mode
        </button>
      </div>
      
      <h1 className="roadmap-title">{progress?.goal || 'Learning Roadmap'}</h1>
      
      <div className="overall-progress">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress?.progress_percent || 0}%` }}
          />
        </div>
        <div className="progress-text">{progress?.progress_percent || 0}% Complete</div>
      </div>
      
      <div className="progress-stats">
        <span>📊 {progress?.completed_tasks || 0} of {progress?.total_tasks || 0} tasks completed</span>
        {progress?.learning_streak > 0 && (
          <span>🔥 {progress.learning_streak}-day streak</span>
        )}
      </div>
    </header>
  );
}

function CheckpointCard({ checkpoint, index, isExpanded, onToggle, currentTask, onTaskSelect }) {
  const getCheckpointStatus = () => {
    if (checkpoint.completed) return 'completed';
    if (checkpoint.current || currentTask?.checkpoint_id === checkpoint.id) return 'active';
    if (checkpoint.locked) return 'locked';
    return 'upcoming';
  };

  const status = getCheckpointStatus();
  const completedTasks = checkpoint.subtasks?.filter(task => task.completed).length || 0;
  const totalTasks = checkpoint.subtasks?.length || 0;

  return (
    <div className={`checkpoint-card ${status}`}>
      <div className="progress-line-container">
        <div className={`progress-line ${status}`} />
        <div className={`checkpoint-icon ${status}`}>
          {getStatusIcon(status)}
        </div>
      </div>
      
      <div className="checkpoint-content">
        <button 
          className="checkpoint-header"
          onClick={onToggle}
          aria-expanded={isExpanded}
        >
          <div className="checkpoint-info">
            <h2 className="checkpoint-title">
              {getStatusEmoji(status)} Checkpoint {checkpoint.id}: {checkpoint.title}
            </h2>
            <p className="checkpoint-description">{checkpoint.objective}</p>
            <div className="checkpoint-progress">
              {getProgressText(status, completedTasks, totalTasks, checkpoint)}
            </div>
          </div>
          <div className="expand-indicator">
            {isExpanded ? '▲' : '▼'}
          </div>
        </button>
        
        {isExpanded && (
          <div className="checkpoint-tasks">
            {checkpoint.subtasks?.map((task, taskIndex) => (
              <SubtaskRow
                key={task.id}
                task={task}
                isCurrent={currentTask?.id === task.id}
                onSelect={() => onTaskSelect(task)}
                animationDelay={taskIndex * 0.1}
              />
            ))}
            
            <button className="collapse-button" onClick={onToggle}>
              ▲ Collapse Tasks
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function SubtaskRow({ task, isCurrent, onSelect, animationDelay }) {
  const getTaskStatus = () => {
    if (task.completed) return 'completed';
    if (isCurrent) return 'active';
    if (task.locked) return 'locked';
    return 'upcoming';
  };

  const status = getTaskStatus();

  return (
    <div 
      className={`subtask-row ${status}`}
      style={{ animationDelay: `${animationDelay}s` }}
    >
      <div className="task-status-icon">
        {getTaskStatusIcon(status)}
      </div>
      
      <div className="task-content">
        <div className="task-header">
          <h3 className="task-title">
            {task.title}
            {isCurrent && <span className="current-indicator">← Current Task</span>}
          </h3>
          {status === 'locked' && (
            <span className="lock-reason">Available after completing previous tasks</span>
          )}
        </div>
        
        <p className="task-description">{task.description}</p>
        
        <div className="task-meta">
          <span className="meta-item">
            {getContentTypeIcon(task.content_type)} {task.content_type}
          </span>
          <span className="meta-item">
            ⏱️ {task.estimated_minutes} min
          </span>
          {task.completed && task.completed_date && (
            <span className="meta-item completion-date">
              Completed {formatDate(task.completed_date)}
            </span>
          )}
        </div>
        
        {status === 'active' && task.resources && (
          <div className="task-resources">
            <h4>Resources:</h4>
            <ul className="resource-list">
              {task.resources.map((resource, index) => (
                <li key={index} className="resource-item">
                  {getContentTypeIcon(resource.type)} {resource.title}
                  {resource.provider && <span className="resource-provider">by {resource.provider}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {(status === 'active' || status === 'upcoming') && !task.locked && (
          <button 
            className={`task-action ${status === 'active' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={onSelect}
          >
            {status === 'active' ? 'Continue Task' : 'Start Task'}
          </button>
        )}
      </div>
    </div>
  );
}

// Helper functions
function getStatusIcon(status) {
  switch (status) {
    case 'completed': return '●';
    case 'active': return '●';
    case 'locked': return '○';
    default: return '○';
  }
}

function getStatusEmoji(status) {
  switch (status) {
    case 'completed': return '✅';
    case 'active': return '🔄';
    case 'locked': return '🔒';
    default: return '⏳';
  }
}

function getTaskStatusIcon(status) {
  switch (status) {
    case 'completed': return '✅';
    case 'active': return '🔄';
    case 'locked': return '🔒';
    default: return '⏳';
  }
}

function getContentTypeIcon(type) {
  const icons = {
    'Video': '🎥',
    'Reading': '📚',
    'Practice': '💻',
    'Documentation': '📖',
    'Project': '🏗️',
    'Exercise': '✏️',
    'Mixed': '📚'
  };
  return icons[type] || '📚';
}

function getProgressText(status, completed, total, checkpoint) {
  switch (status) {
    case 'completed':
      return `✅ ${total} of ${total} tasks completed • ${formatDate(checkpoint.completed_date)}`;
    case 'active':
      return `⏳ ${completed} of ${total} tasks completed`;
    case 'locked':
      return `⏳ 0 of ${total} tasks • Unlocks after previous checkpoint`;
    default:
      return `⏳ 0 of ${total} tasks`;
  }
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) return 'yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString();
}