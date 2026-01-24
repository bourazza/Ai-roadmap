# SkillMap AI - Focus Mode Design

## Layout Structure (Full Screen)

### Minimal Header (Fixed)
```
┌─────────────────────────────────────────────────────────────┐
│ [✕ Exit Focus]    Create Your First Component    [⋯ Menu]   │
└─────────────────────────────────────────────────────────────┘
```

### Main Focus Area
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                                                             │
│              Phase 2: Building Components                  │
│                                                             │
│              Create Your First React Component              │
│                                                             │
│        Build a simple Button component with props and      │
│        styling. Learn about JSX syntax and component       │
│        composition patterns.                                │
│                                                             │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │                                                     │ │
│    │  📚 Learning Resources                              │ │
│    │                                                     │ │
│    │  🎥 React Components Tutorial                       │ │
│    │     Traversy Media • 28 min                        │ │
│    │     [▶ Watch Tutorial]                             │ │
│    │                                                     │ │
│    │  📖 Official React Documentation                    │ │
│    │     Components and Props                            │ │
│    │     [📖 Read Docs]                                 │ │
│    │                                                     │ │
│    │  💻 Practice Exercise                              │ │
│    │     Button Component Starter                        │ │
│    │     [💻 Open CodeSandbox]                          │ │
│    │                                                     │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│                                                             │
│              ⏱️ 35 minutes • 📊 Task 2 of 4                │
│                                                             │
│                                                             │
│                    [Mark as Complete]                      │
│                                                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Timer Integration

### Timer States

#### Active Timer
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    ⏱️ 23:45 remaining                       │
│                                                             │
│              ████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│                                                             │
│                [⏸️ Pause]    [⏹️ Stop]                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### Timer Completed
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    ✅ Time's up! Great work!                │
│                                                             │
│              You've spent 35 minutes on this task          │
│                                                             │
│                [Take a Break]  [Continue Learning]         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

#### No Timer (Optional)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│              ⏱️ 35 minutes estimated                        │
│                                                             │
│                    [Start Timer]                           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Resource Access Patterns

### Resource Panel (Expandable)
```
┌─────────────────────────────────────────────────────────────┐
│  📚 Learning Resources                    [▼ Collapse]      │
│                                                             │
│  🎥 React Components Tutorial                               │
│     Traversy Media • 28 min • Beginner                     │
│     [▶ Watch Tutorial]                                     │
│                                                             │
│  📖 Official React Documentation                            │
│     Components and Props • Interactive examples            │
│     [📖 Read Docs]                                         │
│                                                             │
│  💻 Practice Exercise                                       │
│     Button Component Starter • CodeSandbox                 │
│     [💻 Open CodeSandbox]                                  │
│                                                             │
│  📝 Additional Reading (Optional)                           │
│     Component Best Practices • 10 min read                 │
│     [📝 Read Article]                                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Collapsed Resource Panel
```
┌─────────────────────────────────────────────────────────────┐
│  📚 Learning Resources (3 items)          [▲ Expand]       │
└─────────────────────────────────────────────────────────────┘
```

## Checkpoint Test Integration

### Pre-Completion Test
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    Ready to complete?                      │
│                                                             │
│              Let's check your understanding                │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │                                                     │ │
│    │  📝 Quick Check                                     │ │
│    │                                                     │ │
│    │  Explain in your own words: What is a React        │ │
│    │  component and how do you pass data to it?         │ │
│    │                                                     │ │
│    │  ┌─────────────────────────────────────────────────┐ │ │
│    │  │ A React component is...                         │ │ │
│    │  │                                                 │ │ │
│    │  │                                                 │ │ │
│    │  │                                                 │ │ │
│    │  └─────────────────────────────────────────────────┘ │ │
│    │                                                     │ │
│    │              [Submit Answer]                       │ │
│    │                                                     │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│                    [Skip for Now]                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Practical Checkpoint
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    Show Your Work                          │
│                                                             │
│              Demonstrate what you've learned               │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │                                                     │ │
│    │  💻 Practical Check                                 │ │
│    │                                                     │ │
│    │  Share your Button component code or provide        │ │
│    │  a link to your working CodeSandbox.               │ │
│    │                                                     │ │
│    │  ┌─────────────────────────────────────────────────┐ │ │
│    │  │ https://codesandbox.io/my-button-component      │ │ │
│    │  └─────────────────────────────────────────────────┘ │ │
│    │                                                     │ │
│    │              [Verify & Complete]                   │ │
│    │                                                     │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│                    [Skip for Now]                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Checkpoint Success
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    🎉 Well Done!                           │
│                                                             │
│              You've mastered React components!             │
│                                                             │
│              Task completed successfully                    │
│                                                             │
│                                                             │
│                [Continue to Next Task]                     │
│                                                             │
│                    [Back to Dashboard]                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Hidden Menu (Minimal Options)

### Menu Overlay
```
┌─────────────────────────────────────────────────────────────┐
│                                              ┌─────────────┐ │
│                                              │ [✕ Close]   │ │
│                                              │             │ │
│                                              │ 🏠 Dashboard│ │
│                                              │             │ │
│                                              │ 📋 Roadmap  │ │
│                                              │             │ │
│                                              │ ⏸️ Pause    │ │
│                                              │   Learning  │ │
│                                              │             │ │
│                                              │ 🤖 Get Help │ │
│                                              │             │ │
│                                              │ ⚙️ Settings │ │
│                                              │             │ │
│                                              └─────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Interaction Rules & Behavior

### Entry Conditions
```javascript
// Focus Mode can be entered from:
// 1. Dashboard "Continue Learning" button
// 2. Roadmap "Focus Mode" button  
// 3. Task card "Continue Task" button

const enterFocusMode = (taskId) => {
  // Hide all navigation
  hideNavigation();
  
  // Enable full-screen mode
  enableFullScreen();
  
  // Load task data
  loadTaskData(taskId);
  
  // Start optional timer
  if (userPreferences.autoTimer) {
    startTimer(task.estimatedMinutes);
  }
};
```

### Exit Conditions
```javascript
// Focus Mode exits when:
// 1. User clicks "Exit Focus" 
// 2. Task is completed
// 3. User navigates away (with confirmation)

const exitFocusMode = () => {
  // Show confirmation if task in progress
  if (taskInProgress && !taskCompleted) {
    showExitConfirmation();
  } else {
    // Restore navigation
    showNavigation();
    
    // Exit full-screen
    exitFullScreen();
    
    // Save progress
    saveTaskProgress();
  }
};
```

### Progress Enforcement
```javascript
// Checkpoint test required before completion
const attemptTaskCompletion = () => {
  if (task.requiresCheckpoint && !checkpointPassed) {
    showCheckpointTest();
  } else {
    completeTask();
    showSuccessMessage();
    proceedToNextTask();
  }
};

// Checkpoint test validation
const validateCheckpoint = (response) => {
  if (response.type === 'explanation') {
    return response.text.length >= 50; // Minimum effort
  } else if (response.type === 'practical') {
    return isValidUrl(response.url) || response.code.length > 0;
  }
  return false;
};
```

## Visual Design System

### Focus Mode Styling
```css
/* Full-screen container */
.focus-mode {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--bg-primary);
  z-index: 1000;
  overflow-y: auto;
}

/* Minimal header */
.focus-header {
  height: 60px;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--gray-200);
  background: var(--bg-primary);
}

/* Content area */
.focus-content {
  max-width: 800px;
  margin: 0 auto;
  padding: 3rem 2rem;
  min-height: calc(100vh - 60px);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* Task title */
.focus-task-title {
  font-size: 2rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

/* Task description */
.focus-task-description {
  font-size: 1.125rem;
  line-height: 1.6;
  text-align: center;
  color: var(--text-secondary);
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}
```

### Timer Styling
```css
/* Timer display */
.timer-display {
  font-size: 2.5rem;
  font-weight: 300;
  text-align: center;
  color: var(--primary-600);
  margin-bottom: 1rem;
}

/* Timer progress */
.timer-progress {
  width: 100%;
  height: 8px;
  background: var(--gray-200);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 2rem;
}

.timer-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--primary-500), var(--primary-600));
  transition: width 1s linear;
}

/* Timer controls */
.timer-controls {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 2rem;
}
```

### Resource Panel Styling
```css
/* Resource container */
.resource-panel {
  background: var(--gray-50);
  border-radius: 12px;
  padding: 2rem;
  margin: 2rem 0;
  border: 1px solid var(--gray-200);
}

/* Resource items */
.resource-item {
  padding: 1.5rem;
  background: white;
  border-radius: 8px;
  margin-bottom: 1rem;
  border: 1px solid var(--gray-200);
  transition: all 0.2s ease;
}

.resource-item:hover {
  border-color: var(--primary-300);
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.1);
}

/* Resource buttons */
.resource-button {
  background: var(--primary-600);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.resource-button:hover {
  background: var(--primary-700);
  transform: translateY(-1px);
}
```

## Mobile Adaptations

### Mobile Layout
```css
@media (max-width: 768px) {
  /* Adjust header for mobile */
  .focus-header {
    height: 56px;
    padding: 0 1rem;
  }
  
  /* Reduce content padding */
  .focus-content {
    padding: 2rem 1rem;
  }
  
  /* Smaller typography */
  .focus-task-title {
    font-size: 1.5rem;
  }
  
  .focus-task-description {
    font-size: 1rem;
  }
  
  /* Stack timer controls */
  .timer-controls {
    flex-direction: column;
    align-items: center;
  }
  
  /* Simplified resource panel */
  .resource-panel {
    padding: 1rem;
    margin: 1rem 0;
  }
  
  .resource-item {
    padding: 1rem;
  }
}
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Focus mode announcement -->
<div aria-live="polite" class="sr-only">
  Entered focus mode for task: Create Your First React Component
</div>

<!-- Timer announcements -->
<div aria-live="polite" aria-atomic="true" class="sr-only">
  <span id="timer-status">Timer: 23 minutes 45 seconds remaining</span>
</div>

<!-- Task completion -->
<div role="dialog" aria-labelledby="completion-title" aria-modal="true">
  <h2 id="completion-title">Task Completed Successfully</h2>
  <!-- Completion content -->
</div>
```

### Keyboard Navigation
```css
/* Focus management */
.focus-mode:focus-within {
  outline: none;
}

/* Skip to main content */
.skip-to-task {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--primary-600);
  color: white;
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
}

.skip-to-task:focus {
  top: 6px;
}

/* Exit focus shortcut */
.focus-mode[data-shortcut="escape"] {
  /* ESC key exits focus mode */
}
```

## Performance Considerations

### Resource Loading
```javascript
// Preload resources when entering focus mode
const preloadResources = (task) => {
  task.resources.forEach(resource => {
    if (resource.type === 'video') {
      preloadVideo(resource.url);
    } else if (resource.type === 'interactive') {
      prefetchCodeSandbox(resource.url);
    }
  });
};

// Lazy load checkpoint tests
const loadCheckpointTest = async (taskId) => {
  const test = await import(`./checkpoints/${taskId}`);
  return test.default;
};
```

### State Persistence
```javascript
// Save focus mode state
const saveFocusState = () => {
  localStorage.setItem('focusMode', JSON.stringify({
    taskId: currentTask.id,
    timeSpent: timer.elapsed,
    resourcesViewed: viewedResources,
    timestamp: Date.now()
  }));
};

// Restore on page reload
const restoreFocusState = () => {
  const saved = localStorage.getItem('focusMode');
  if (saved) {
    const state = JSON.parse(saved);
    // Restore if less than 1 hour old
    if (Date.now() - state.timestamp < 3600000) {
      return state;
    }
  }
  return null;
};
```

This Focus Mode design eliminates distractions while providing all necessary tools for effective learning, with clear progression gates through checkpoint tests and seamless resource access.