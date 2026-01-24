import React from 'react';

// Checkpoint Card Component
export function CheckpointCard({ 
  checkpoint, 
  index, 
  isExpanded, 
  onToggle, 
  currentTask, 
  onTaskSelect 
}) {
  const status = getCheckpointStatus(checkpoint, currentTask);
  const completedTasks = checkpoint.subtasks?.filter(task => task.completed).length || 0;
  const totalTasks = checkpoint.subtasks?.length || 0;

  return (
    <div className={`checkpoint-card ${status}`}>
      <ProgressLine status={status} />
      <CheckpointIcon status={status} />
      
      <div className="checkpoint-content">
        <CheckpointHeader
          checkpoint={checkpoint}
          status={status}
          completedTasks={completedTasks}
          totalTasks={totalTasks}
          isExpanded={isExpanded}
          onToggle={onToggle}
        />
        
        {isExpanded && (
          <CheckpointTasks
            tasks={checkpoint.subtasks}
            currentTask={currentTask}
            onTaskSelect={onTaskSelect}
            onCollapse={onToggle}
          />
        )}
      </div>
    </div>
  );
}

// Progress Line Component
function ProgressLine({ status }) {
  return (
    <div className="progress-line-container">
      <div className={`progress-line ${status}`} />
    </div>
  );
}

// Checkpoint Icon Component
function CheckpointIcon({ status }) {
  const getIcon = () => {
    switch (status) {
      case 'completed': return '●';
      case 'active': return '●';
      default: return '○';
    }
  };

  return (
    <div className={`checkpoint-icon ${status}`}>
      {getIcon()}
    </div>
  );
}

// Checkpoint Header Component
function CheckpointHeader({ 
  checkpoint, 
  status, 
  completedTasks, 
  totalTasks, 
  isExpanded, 
  onToggle 
}) {
  const isLocked = status === 'locked';
  
  return (
    <button 
      className="checkpoint-header"
      onClick={isLocked ? undefined : onToggle}
      aria-expanded={isExpanded}
      disabled={isLocked}
    >
      <div className="checkpoint-info">
        <h2 className="checkpoint-title">
          <StatusEmoji status={status} />
          Checkpoint {checkpoint.id}: {checkpoint.title}
        </h2>
        <p className="checkpoint-description">{checkpoint.objective}</p>
        <div className="checkpoint-progress">
          <ProgressText 
            status={status}
            completedTasks={completedTasks}
            totalTasks={totalTasks}
            checkpoint={checkpoint}
          />
        </div>
      </div>
      {!isLocked && (
        <div className="expand-indicator">
          {isExpanded ? '▲' : '▼'}
        </div>
      )}
    </button>
  );
}

// Checkpoint Tasks Container
function CheckpointTasks({ tasks, currentTask, onTaskSelect, onCollapse }) {
  return (
    <div className="checkpoint-tasks">
      {tasks?.map((task, index) => (
        <SubtaskRow
          key={task.id}
          task={task}
          isCurrent={currentTask?.id === task.id}
          onSelect={() => onTaskSelect(task)}
          animationDelay={index * 0.1}
        />
      ))}
      
      <button className="collapse-button" onClick={onCollapse}>
        ▲ Collapse Tasks
      </button>
    </div>
  );
}

// Subtask Row Component
export function SubtaskRow({ task, isCurrent, onSelect, animationDelay }) {
  const status = getTaskStatus(task, isCurrent);

  return (
    <div 
      className={`subtask-row ${status}`}
      style={{ animationDelay: `${animationDelay}s` }}
    >
      <TaskStatusIcon status={status} />
      
      <div className="task-content">
        <TaskHeader task={task} status={status} isCurrent={isCurrent} />
        <TaskDescription task={task} />
        <TaskMeta task={task} status={status} />
        
        {status === 'active' && task.resources && (
          <TaskResources resources={task.resources} />
        )}
        
        <TaskAction 
          status={status} 
          task={task} 
          onSelect={onSelect} 
        />
      </div>
    </div>
  );
}

// Task Status Icon Component
function TaskStatusIcon({ status }) {
  const getIcon = () => {
    switch (status) {
      case 'completed': return '✅';
      case 'active': return '🔄';
      case 'locked': return '🔒';
      default: return '⏳';
    }
  };

  return (
    <div className="task-status-icon">
      {getIcon()}
    </div>
  );
}

// Task Header Component
function TaskHeader({ task, status, isCurrent }) {
  return (
    <div className="task-header">
      <h3 className="task-title">
        {task.title}
        {isCurrent && <span className="current-indicator">← Current Task</span>}
      </h3>
      {status === 'locked' && (
        <span className="lock-reason">Available after completing previous tasks</span>
      )}
    </div>
  );
}

// Task Description Component
function TaskDescription({ task }) {
  return (
    <p className="task-description">{task.description}</p>
  );
}

// Task Meta Component
function TaskMeta({ task, status }) {
  return (
    <div className="task-meta">
      <span className="meta-item">
        <ContentTypeIcon type={task.content_type} />
        {task.content_type}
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
  );
}

// Task Resources Component
function TaskResources({ resources }) {
  return (
    <div className="task-resources">
      <h4>Resources:</h4>
      <ul className="resource-list">
        {resources.map((resource, index) => (
          <li key={index} className="resource-item">
            <ContentTypeIcon type={resource.type} />
            {resource.title}
            {resource.provider && (
              <span className="resource-provider">by {resource.provider}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Task Action Component
function TaskAction({ status, task, onSelect }) {
  if (status === 'completed' || status === 'locked') {
    return null;
  }

  return (
    <button 
      className={`task-action ${status === 'active' ? 'btn-primary' : 'btn-secondary'}`}
      onClick={onSelect}
    >
      {status === 'active' ? 'Continue Task' : 'Start Task'}
    </button>
  );
}

// Status Emoji Component
function StatusEmoji({ status }) {
  const getEmoji = () => {
    switch (status) {
      case 'completed': return '✅';
      case 'active': return '🔄';
      case 'locked': return '🔒';
      default: return '⏳';
    }
  };

  return <span>{getEmoji()}</span>;
}

// Content Type Icon Component
function ContentTypeIcon({ type }) {
  const icons = {
    'Video': '🎥',
    'Reading': '📚',
    'Practice': '💻',
    'Documentation': '📖',
    'Project': '🏗️',
    'Exercise': '✏️',
    'Mixed': '📚'
  };
  
  return <span>{icons[type] || '📚'}</span>;
}

// Progress Text Component
function ProgressText({ status, completedTasks, totalTasks, checkpoint }) {
  switch (status) {
    case 'completed':
      return `✅ ${totalTasks} of ${totalTasks} tasks completed • ${formatDate(checkpoint.completed_date)}`;
    case 'active':
      return `⏳ ${completedTasks} of ${totalTasks} tasks completed`;
    case 'locked':
      return `⏳ 0 of ${totalTasks} tasks • Unlocks after previous checkpoint`;
    default:
      return `⏳ 0 of ${totalTasks} tasks`;
  }
}

// Helper Functions
function getCheckpointStatus(checkpoint, currentTask) {
  if (checkpoint.completed) return 'completed';
  if (checkpoint.current || currentTask?.checkpoint_id === checkpoint.id) return 'active';
  if (checkpoint.locked) return 'locked';
  return 'upcoming';
}

function getTaskStatus(task, isCurrent) {
  if (task.completed) return 'completed';
  if (isCurrent) return 'active';
  if (task.locked) return 'locked';
  return 'upcoming';
}

function formatDate(dateString) {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) return 'yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString();
}