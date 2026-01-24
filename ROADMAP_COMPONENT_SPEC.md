# Interactive Roadmap Screen - Component Specification

## Checkpoint Card Structure

### CheckpointCard Component
```jsx
<div className="checkpoint-card {status}">
  <ProgressLine status={status} />
  <CheckpointIcon status={status} />
  <div className="checkpoint-content">
    <CheckpointHeader {...props} />
    {isExpanded && <CheckpointTasks {...props} />}
  </div>
</div>
```

### Checkpoint States
- **completed**: Green styling, ✅ icon, solid progress line
- **active**: Blue styling, 🔄 icon, pulsing animation
- **upcoming**: Gray styling, ⏳ icon, dashed line
- **locked**: Muted gray, 🔒 icon, no interaction

### Checkpoint Header Elements
1. **Status emoji** + **Title**: "Checkpoint X: Title"
2. **Description**: Objective text
3. **Progress text**: "X of Y tasks completed"
4. **Expand indicator**: ▼/▲ arrow
5. **Click handler**: Toggle expansion (disabled if locked)

## Subtask Row Structure

### SubtaskRow Component
```jsx
<div className="subtask-row {status}" style={{animationDelay}}>
  <TaskStatusIcon status={status} />
  <div className="task-content">
    <TaskHeader task={task} isCurrent={isCurrent} />
    <TaskDescription task={task} />
    <TaskMeta task={task} status={status} />
    {status === 'active' && <TaskResources resources={resources} />}
    <TaskAction status={status} onSelect={onSelect} />
  </div>
</div>
```

### Task States
- **completed**: ✅ icon, green background, completion date
- **active**: 🔄 icon, blue background, "← Current Task" indicator
- **upcoming**: ⏳ icon, gray background, "Start Task" button
- **locked**: 🔒 icon, muted styling, no interaction

### Task Content Elements
1. **Title** + **Current indicator** (if active)
2. **Description**: Task explanation
3. **Meta info**: Content type icon + time estimate
4. **Resources** (active tasks only): List with icons
5. **Action button**: "Continue Task" or "Start Task"

## Locked State Behavior

### Checkpoint Locking
```jsx
// Locked checkpoint behavior
const isLocked = status === 'locked';

<button 
  className="checkpoint-header"
  onClick={isLocked ? undefined : onToggle}
  disabled={isLocked}
>
  // No expand indicator if locked
  {!isLocked && <div className="expand-indicator">▼</div>}
</button>
```

### Task Locking
```jsx
// Locked task behavior
if (status === 'locked') {
  return (
    <div className="subtask-row locked">
      <TaskStatusIcon status="locked" />
      <div className="task-content">
        <span className="lock-reason">
          Available after completing previous tasks
        </span>
      </div>
    </div>
  );
}
```

### Lock Conditions
- **Checkpoint**: Unlocks after previous checkpoint completion
- **Task**: Unlocks after previous task in same checkpoint
- **Visual**: Reduced opacity, no hover effects, disabled interactions

## Progress Indicators

### Overall Progress (Header)
```jsx
<div className="overall-progress">
  <div className="progress-bar">
    <div 
      className="progress-fill" 
      style={{ width: `${progressPercent}%` }}
    />
  </div>
  <div className="progress-text">{progressPercent}% Complete</div>
</div>
```

### Checkpoint Progress Line
```jsx
<div className="progress-line-container">
  <div className={`progress-line ${status}`} />
</div>

// CSS
.progress-line.completed { 
  background: linear-gradient(to bottom, #10b981, #059669); 
}
.progress-line.active { 
  background: linear-gradient(to bottom, #3b82f6, #2563eb); 
}
.progress-line.locked { 
  background: #d1d5db; 
  opacity: 0.5; 
}
```

### Checkpoint Icon States
```jsx
<div className={`checkpoint-icon ${status}`}>
  {status === 'completed' || status === 'active' ? '●' : '○'}
</div>

// CSS animations
.checkpoint-icon.active {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}
```

### Task Progress Indicators
- **Completion ratio**: "2 of 4 tasks completed"
- **Status icons**: ✅ 🔄 ⏳ 🔒
- **Visual progress**: Border colors and backgrounds
- **Animation delays**: Staggered reveal on expand

## Interactive Behaviors

### Expansion/Collapse
```jsx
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
```

### Animation Sequences
```css
/* Checkpoint tasks reveal */
.checkpoint-tasks {
  animation: slideDown 0.3s ease-out;
}

/* Staggered task animations */
.subtask-row {
  opacity: 0;
  transform: translateY(-10px);
  animation: slideIn 0.3s ease-out forwards;
}

.subtask-row:nth-child(1) { animation-delay: 0.1s; }
.subtask-row:nth-child(2) { animation-delay: 0.2s; }
.subtask-row:nth-child(3) { animation-delay: 0.3s; }
```

### Hover Effects
```css
.checkpoint-header:hover {
  background: #f9fafb;
}

.subtask-row.active:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
}
```

## Data Interface

### Roadmap Data Structure
```typescript
interface Roadmap {
  checkpoints: Checkpoint[];
}

interface Checkpoint {
  id: string;
  title: string;
  objective: string;
  completed: boolean;
  current: boolean;
  locked: boolean;
  completed_date?: string;
  subtasks: Task[];
}

interface Task {
  id: string;
  title: string;
  description: string;
  content_type: string;
  estimated_minutes: number;
  completed: boolean;
  locked: boolean;
  completed_date?: string;
  resources?: Resource[];
}

interface Resource {
  title: string;
  type: string;
  provider?: string;
  url?: string;
}
```

### Props Interface
```typescript
interface RoadmapScreenProps {
  roadmap: Roadmap;
  currentTask: Task | null;
  progress: {
    goal: string;
    progress_percent: number;
    completed_tasks: number;
    total_tasks: number;
    learning_streak: number;
  };
  onTaskSelect: (task: Task) => void;
  onFocusMode: () => void;
}
```

## Responsive Behavior

### Mobile Adaptations
- Progress line width: 4px → 2px
- Checkpoint icon size: 32px → 24px
- Subtask layout: Flex row → column
- Task meta: Horizontal → vertical stack
- Header navigation: Side-by-side → stacked

### Accessibility Features
- **ARIA labels**: Checkpoint regions, progress bars
- **Keyboard navigation**: Tab through interactive elements
- **Screen reader**: Status announcements, progress updates
- **Focus indicators**: 2px blue outline on all focusable elements
- **Skip links**: Jump to current task

## Performance Optimizations

### Lazy Loading
```jsx
// Load task details on expansion
const loadTaskDetails = async (checkpointId) => {
  const tasks = await import(`./tasks/checkpoint-${checkpointId}`);
  return tasks.default;
};
```

### State Management
```jsx
// Efficient expansion state
const [expandedCheckpoints, setExpandedCheckpoints] = useState(
  new Set([currentCheckpointId])
);

// Memoized components
const MemoizedCheckpointCard = React.memo(CheckpointCard);
const MemoizedSubtaskRow = React.memo(SubtaskRow);
```

This specification provides complete implementation details for an interactive roadmap with proper state management, animations, and accessibility features.