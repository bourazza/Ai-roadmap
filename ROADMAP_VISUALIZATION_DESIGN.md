# SkillMap AI - Roadmap Visualization Design

## Overall Layout Structure

### Header Section
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [← Back to Dashboard]                    [🎯 Focus Mode]   │
│                                                             │
│                    React Development                        │
│                                                             │
│  ████████████████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│                        67% Complete                        │
│                                                             │
│  📊 8 of 12 tasks completed • 🔥 5-day streak              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Roadmap Timeline (Vertical)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│  ✅ Checkpoint 1: React Fundamentals                       │
│     Master the basics of React and JSX                     │
│     ✅ 3 of 3 tasks completed                              │
│                                                             │
│  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│  🔄 Checkpoint 2: Building Components                      │
│     Create reusable components with props                  │
│     ⏳ 2 of 4 tasks completed                              │
│                                                             │
│     ✅ Learn JSX Syntax                                    │
│     🔄 Create Your First Component ← Current Task          │
│     ⏳ Add Props and Styling                               │
│     ⏳ Component Composition                               │
│                                                             │
│  ○━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│  🔒 Checkpoint 3: State Management                         │
│     Handle dynamic data and user interactions              │
│     ⏳ 0 of 5 tasks                                        │
│                                                             │
│  ○━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│  🔒 Checkpoint 4: Advanced Patterns                        │
│     Master hooks, context, and performance                 │
│     ⏳ 0 of 3 tasks                                        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Checkpoint States & Visual Design

### Completed Checkpoint
```
┌─────────────────────────────────────────────────────────────┐
│  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│  ✅ Checkpoint 1: React Fundamentals                       │
│     Master the basics of React and JSX                     │
│     ✅ 3 of 3 tasks completed • 2 days ago                 │
│                                                             │
│     [▼ View Completed Tasks]                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Active Checkpoint (Expanded)
```
┌─────────────────────────────────────────────────────────────┐
│  ●━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│  🔄 Checkpoint 2: Building Components                      │
│     Create reusable components with props                  │
│     ⏳ 2 of 4 tasks completed                              │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ ✅ Learn JSX Syntax                                    │ │
│  │    Understand JSX syntax and React elements            │ │
│  │    📚 Video • 📖 Article • ⏱️ 30 min                   │ │
│  │    Completed yesterday                                  │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ 🔄 Create Your First Component ← Current Task          │ │
│  │    Build a simple Button component with props          │ │
│  │    🎥 Tutorial • 💻 Practice • ⏱️ 35 min               │ │
│  │                                                         │ │
│  │    Resources:                                           │ │
│  │    • React Components Tutorial (YouTube)               │ │
│  │    • Official React Docs: Components                   │ │
│  │    • Practice: Button Component                        │ │
│  │                                                         │ │
│  │                  [Continue Task]                       │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ ⏳ Add Props and Styling                               │ │
│  │    Learn to pass data and style components             │ │
│  │    📚 Reading • 💻 Exercise • ⏱️ 40 min                │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ ⏳ Component Composition                               │ │
│  │    Combine components to build complex UIs             │ │
│  │    🎥 Video • 💻 Project • ⏱️ 45 min                   │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│     [▲ Collapse Tasks]                                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Locked Checkpoint
```
┌─────────────────────────────────────────────────────────────┐
│  ○━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│  🔒 Checkpoint 3: State Management                         │
│     Handle dynamic data and user interactions              │
│     ⏳ 0 of 5 tasks • Unlocks after Checkpoint 2          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Task Card States

### Completed Task
```
┌─────────────────────────────────────────────────────────────┐
│ ✅ Learn JSX Syntax                                        │
│    Understand JSX syntax and React elements                │
│    📚 Video • 📖 Article • ⏱️ 30 min                       │
│    Completed yesterday                                      │
└─────────────────────────────────────────────────────────────┘
```

### Current Task (Active)
```
┌─────────────────────────────────────────────────────────────┐
│ 🔄 Create Your First Component ← Current Task              │
│    Build a simple Button component with props              │
│    🎥 Tutorial • 💻 Practice • ⏱️ 35 min                   │
│                                                             │
│    Resources:                                               │
│    • React Components Tutorial (YouTube)                   │
│    • Official React Docs: Components                       │
│    • Practice: Button Component                            │
│                                                             │
│                  [Continue Task]                           │
└─────────────────────────────────────────────────────────────┘
```

### Upcoming Task
```
┌─────────────────────────────────────────────────────────────┐
│ ⏳ Add Props and Styling                                   │
│    Learn to pass data and style components                 │
│    📚 Reading • 💻 Exercise • ⏱️ 40 min                    │
└─────────────────────────────────────────────────────────────┘
```

### Locked Task
```
┌─────────────────────────────────────────────────────────────┐
│ 🔒 Advanced Hooks Patterns                                 │
│    Master useCallback, useMemo, and custom hooks           │
│    🎥 Video • 💻 Project • ⏱️ 50 min                       │
│    Available after completing State Management              │
└─────────────────────────────────────────────────────────────┘
```

## Visual Design System

### Progress Line Styles
```css
/* Completed checkpoint line */
.progress-line.completed {
  background: linear-gradient(to right, var(--success-500), var(--success-600));
  height: 4px;
}

/* Active checkpoint line */
.progress-line.active {
  background: linear-gradient(to right, var(--primary-500), var(--primary-600));
  height: 4px;
}

/* Locked checkpoint line */
.progress-line.locked {
  background: var(--gray-300);
  height: 2px;
  opacity: 0.5;
}
```

### Checkpoint Icons
```css
/* Completed checkpoint */
.checkpoint-icon.completed {
  background: var(--success-600);
  color: white;
  border: 3px solid var(--success-600);
}

/* Active checkpoint */
.checkpoint-icon.active {
  background: var(--primary-600);
  color: white;
  border: 3px solid var(--primary-600);
  animation: pulse 2s infinite;
}

/* Locked checkpoint */
.checkpoint-icon.locked {
  background: var(--gray-200);
  color: var(--gray-400);
  border: 3px solid var(--gray-300);
}
```

### Task Status Colors
```css
/* Task status indicators */
.task-status.completed { color: var(--success-600); }
.task-status.active { color: var(--primary-600); }
.task-status.upcoming { color: var(--gray-500); }
.task-status.locked { color: var(--gray-400); }

/* Task cards */
.task-card.completed {
  background: var(--success-50);
  border-left: 4px solid var(--success-500);
}

.task-card.active {
  background: var(--primary-50);
  border-left: 4px solid var(--primary-500);
  border: 2px solid var(--primary-200);
}

.task-card.upcoming {
  background: var(--gray-50);
  border-left: 4px solid var(--gray-300);
}

.task-card.locked {
  background: var(--gray-25);
  border-left: 4px solid var(--gray-200);
  opacity: 0.6;
}
```

## Interactive Behaviors

### Expand/Collapse Animation
```css
/* Checkpoint expansion */
.checkpoint-tasks {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease-out;
}

.checkpoint-tasks.expanded {
  max-height: 1000px;
  transition: max-height 0.5s ease-in;
}

/* Smooth reveal animation */
.task-card {
  opacity: 0;
  transform: translateY(-10px);
  animation: slideIn 0.3s ease-out forwards;
}

.task-card:nth-child(1) { animation-delay: 0.1s; }
.task-card:nth-child(2) { animation-delay: 0.2s; }
.task-card:nth-child(3) { animation-delay: 0.3s; }

@keyframes slideIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Hover States
```css
/* Checkpoint hover */
.checkpoint-header:hover {
  background: var(--gray-50);
  cursor: pointer;
  transition: background 0.2s ease;
}

/* Task card hover */
.task-card.active:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
  transition: all 0.2s ease;
}

/* Expand/collapse button */
.expand-button:hover {
  background: var(--primary-100);
  color: var(--primary-700);
}
```

## Resource Preview Integration

### Resource Types & Icons
```
📚 = Reading/Article
🎥 = Video Tutorial  
💻 = Interactive/Practice
📖 = Documentation
🏗️ = Project/Build
✏️ = Exercise/Quiz
```

### Resource Preview Card
```
┌─────────────────────────────────────────────────────────────┐
│    Resources:                                               │
│                                                             │
│    🎥 React Components Tutorial (YouTube)                  │
│       by Traversy Media • 28 min • 4.8★                   │
│                                                             │
│    📖 Official React Docs: Components                      │
│       React.dev • Interactive examples                     │
│                                                             │
│    💻 Practice: Button Component                           │
│       CodeSandbox • Starter template provided              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Mobile Responsive Design

### Mobile Layout (< 768px)
```css
@media (max-width: 767px) {
  /* Simplified progress line */
  .progress-line {
    height: 2px;
    margin: 0.5rem 0;
  }
  
  /* Stacked checkpoint layout */
  .checkpoint {
    padding: 1rem;
    margin-bottom: 1rem;
  }
  
  /* Condensed task cards */
  .task-card {
    padding: 1rem;
    margin-bottom: 0.75rem;
  }
  
  /* Hide detailed resource previews */
  .resource-details {
    display: none;
  }
  
  /* Simplified resource list */
  .resource-item {
    font-size: 0.875rem;
    padding: 0.5rem 0;
  }
}
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Checkpoint structure -->
<section 
  role="region" 
  aria-labelledby="checkpoint-2"
  aria-expanded="true"
>
  <h2 id="checkpoint-2">
    Checkpoint 2: Building Components
  </h2>
  
  <div role="group" aria-label="Checkpoint tasks">
    <!-- Task list -->
  </div>
</section>

<!-- Progress indicator -->
<div 
  role="progressbar"
  aria-valuenow="2"
  aria-valuemin="1" 
  aria-valuemax="4"
  aria-label="Checkpoint 2 of 4 tasks completed"
>
  2 of 4 tasks completed
</div>

<!-- Task status -->
<div aria-live="polite" class="sr-only">
  Current task: Create Your First Component
</div>
```

### Keyboard Navigation
```css
/* Focus indicators */
.checkpoint-header:focus,
.task-card:focus,
.expand-button:focus {
  outline: 2px solid var(--primary-600);
  outline-offset: 2px;
}

/* Skip navigation */
.skip-to-current {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--primary-600);
  color: white;
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
}

.skip-to-current:focus {
  top: 6px;
}
```

## Performance Optimizations

### Lazy Loading
```javascript
// Load task details on expand
const loadTaskDetails = async (checkpointId) => {
  const tasks = await import(`./tasks/checkpoint-${checkpointId}`);
  return tasks.default;
};

// Virtualization for long roadmaps
const VirtualizedRoadmap = ({ checkpoints }) => {
  const [visibleRange, setVisibleRange] = useState([0, 5]);
  
  return (
    <div className="roadmap-container">
      {checkpoints.slice(...visibleRange).map(checkpoint => (
        <CheckpointCard key={checkpoint.id} {...checkpoint} />
      ))}
    </div>
  );
};
```

### State Management
```javascript
// Checkpoint expansion state
const [expandedCheckpoints, setExpandedCheckpoints] = useState(
  new Set([currentCheckpointId])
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

## Copy & Microcopy

### Status Messages
```
Completed: "✅ 3 of 3 tasks completed • 2 days ago"
In Progress: "⏳ 2 of 4 tasks completed"
Locked: "🔒 Unlocks after Checkpoint 2"
Current Task: "← Current Task"
```

### Action Labels
```
Primary: "Continue Task"
Secondary: "View Resources"
Tertiary: "▼ View Completed Tasks" / "▲ Collapse Tasks"
Navigation: "🎯 Focus Mode"
```

### Motivational Elements
```
Progress: "67% Complete"
Streak: "🔥 5-day streak"
Achievement: "Great progress! You're building real skills."
Encouragement: "Almost there! One more task to complete this checkpoint."
```

This roadmap visualization balances clear progression indication with detailed task information while maintaining focus on the learning journey without overwhelming gamification elements.