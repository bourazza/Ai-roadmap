# Focus Mode Behavior Specification

## What Appears on Screen

### Minimal Header (60px height)
- **Exit button**: "✕ Exit Focus" (left)
- **Task title**: Current task name (center)
- **Menu button**: "⋯ Menu" (right)

### Main Content Area (centered, max-width 800px)
1. **Phase context**: "Phase 2: Building Components"
2. **Task title**: Large, prominent heading
3. **Task description**: 2-3 lines explaining the task
4. **Timer section**: Optional countdown with progress bar
5. **Resource panel**: Expandable list of learning materials
6. **Completion button**: "Mark as Complete" (primary CTA)

### Timer Display (when active)
- **Time remaining**: "⏱️ 23:45 remaining"
- **Progress bar**: Visual countdown indicator
- **Controls**: Start/Pause/Stop buttons

### Resource Panel (expandable)
- **Header**: "📚 Learning Resources (3 items)" with expand/collapse
- **Resource items**: Each with icon, title, description, and action button
- **Action buttons**: "▶ Watch Tutorial", "📖 Read Docs", "💻 Open CodeSandbox"

## What is Hidden

### All Navigation Elements
```css
body.focus-mode-active .header-nav,
body.focus-mode-active .sidebar,
body.focus-mode-active .bottom-nav,
body.focus-mode-active .breadcrumbs {
  display: none !important;
}
```

### Hidden UI Components
- Main site header/navigation
- Sidebar navigation
- Bottom navigation (mobile)
- Breadcrumbs
- Footer
- External links (disabled)
- Notifications (suppressed)

### Minimal Menu (hidden by default)
- 🏠 Dashboard
- 📋 Roadmap  
- ⏸️ Pause Learning
- 🤖 Get Help
- ⚙️ Settings

## What Actions are Allowed

### Primary Actions
1. **Mark as Complete**: Triggers checkpoint test or completion
2. **Resource access**: Open learning materials in new tabs
3. **Timer controls**: Start, pause, stop timer
4. **Exit Focus**: Return to previous screen (with confirmation)

### Secondary Actions
1. **Expand/collapse resources**: Toggle resource panel visibility
2. **Menu access**: Limited navigation options
3. **Pause learning**: Temporary break from session

### Restricted Actions
- **No external navigation**: Links disabled during focus
- **No notifications**: System alerts suppressed
- **No multitasking**: Single task focus enforced

## What Happens on Task Completion

### Step 1: Completion Trigger
```jsx
function handleComplete() {
  if (task.requiresCheckpoint) {
    setShowCheckpoint(true);
  } else {
    completeTask();
  }
}
```

### Step 2: Checkpoint Test (if required)
**Appears**: Modal overlay with test
- **Title**: "Ready to complete?"
- **Subtitle**: "Let's check your understanding"
- **Test content**: Question or practical exercise
- **Actions**: "Submit Answer" or "Skip for Now"

**Test Types**:
- **Explanation**: Text area for written response
- **Practical**: URL input for code/project submission
- **Multiple choice**: Radio buttons for concept check

### Step 3: Validation
```jsx
function validateCheckpoint(response) {
  if (response.type === 'explanation') {
    return response.text.length >= 20; // Minimum effort
  } else if (response.type === 'practical') {
    return isValidUrl(response.url) || response.code.length > 0;
  }
  return false;
}
```

### Step 4: Success Celebration
**Appears**: Completion modal
- **Title**: "🎉 Well Done!"
- **Message**: "You've mastered React components!"
- **Status**: "Task completed successfully"
- **Actions**: 
  - "Continue to Next Task" (primary)
  - "Back to Dashboard" (secondary)

### Step 5: Progress Update
```jsx
function completeTask() {
  // Update task status
  markTaskComplete(task.id);
  
  // Update progress metrics
  updateProgress({
    completed_tasks: progress.completed_tasks + 1,
    progress_percent: calculateNewProgress()
  });
  
  // Show celebration
  setShowCompletion(true);
  
  // Trigger completion callback
  onComplete(task.id);
}
```

## Exit Behavior

### Exit Conditions
1. **Clean exit**: No timer active, no progress made
2. **Progress exit**: Timer active or time spent on task
3. **Forced exit**: User insists on leaving

### Exit Confirmation
```jsx
function handleExit() {
  if (timerActive || timeRemaining < task.estimated_minutes * 60) {
    const minutes = Math.floor((task.estimated_minutes * 60 - timeRemaining) / 60);
    if (confirm(`You'll lose ${minutes} minutes of progress. Exit anyway?`)) {
      onExit();
    }
  } else {
    onExit();
  }
}
```

### Exit Actions
1. **Save progress**: Store time spent and resources viewed
2. **Restore navigation**: Show hidden UI elements
3. **Exit fullscreen**: Return to normal view
4. **Return to origin**: Dashboard or roadmap

## State Management

### Focus Mode State
```jsx
const [focusState, setFocusState] = useState({
  isActive: false,
  taskId: null,
  timeSpent: 0,
  resourcesViewed: [],
  checkpointPassed: false,
  completionStatus: 'in-progress'
});
```

### Persistence
```jsx
// Auto-save every 30 seconds
useEffect(() => {
  const interval = setInterval(() => {
    saveFocusProgress({
      taskId: task.id,
      timeSpent: timer.elapsed,
      resourcesViewed: viewedResources,
      timestamp: Date.now()
    });
  }, 30000);
  
  return () => clearInterval(interval);
}, []);
```

## Accessibility Features

### Screen Reader Support
- **Focus announcements**: "Entered focus mode for task: [title]"
- **Timer updates**: "Timer: 23 minutes 45 seconds remaining"
- **Completion alerts**: "Task completed successfully"

### Keyboard Navigation
- **Tab order**: Exit → Menu → Timer → Resources → Complete
- **Escape key**: Exit focus mode (with confirmation)
- **Enter key**: Activate focused button
- **Space key**: Toggle expandable sections

### Skip Links
```html
<a href="#task-content" class="skip-to-task">
  Skip to task content
</a>
```

## Performance Optimizations

### Resource Preloading
```jsx
// Preload resources when entering focus mode
useEffect(() => {
  task.resources.forEach(resource => {
    if (resource.type === 'video') {
      preloadVideo(resource.url);
    } else if (resource.type === 'interactive') {
      prefetchCodeSandbox(resource.url);
    }
  });
}, [task]);
```

### Lazy Loading
- **Checkpoint tests**: Load on demand
- **Resource previews**: Load when expanded
- **Completion animations**: Load after task completion

This specification defines exact Focus Mode behavior with complete isolation from distractions while maintaining necessary learning tools and clear progression gates.