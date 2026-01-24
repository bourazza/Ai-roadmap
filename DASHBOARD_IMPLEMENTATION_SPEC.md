# Dashboard Layout Specification - Implementation Ready

## Component Hierarchy

```
Dashboard
├── WelcomeHeader
│   ├── Greeting (dynamic by time)
│   └── Motivational context
├── OverallProgressCard
│   ├── Progress bar with percentage
│   ├── Task completion ratio
│   └── Learning streak counter
├── CurrentFocusCard (Primary Action)
│   ├── Phase context
│   ├── Task title
│   ├── Task description
│   ├── Time estimate + content type
│   └── "Continue Learning" button
├── AICoachCard
│   ├── Personalized message
│   └── "View More Tips" button
└── RoadmapSummaryCard
    ├── Phase list with status icons
    └── "View Full Roadmap" button
```

## Exact Components on Screen

### 1. WelcomeHeader
- **Greeting**: "Good [morning/afternoon/evening], [Name]! 👋"
- **Context**: "Keep building your [skill] skills"
- **Dynamic**: Time-based greeting, user name from email

### 2. OverallProgressCard
- **Title**: "Overall Progress"
- **Goal name**: Dynamic from user data
- **Progress bar**: Visual percentage with gradient fill
- **Completion ratio**: "X of Y tasks completed"
- **Streak counter**: "X-day learning streak" (if > 0)

### 3. CurrentFocusCard (Primary)
- **Icon**: 🎯
- **Title**: "Current Focus"
- **Phase**: "Phase X: [Phase Name]"
- **Task title**: Current task name
- **Description**: 2-3 lines of task details
- **Meta**: "⏱️ X minutes • 📚 Content type"
- **CTA**: "Continue Learning" (primary button, full width)

### 4. AICoachCard
- **Icon**: 🤖
- **Title**: "Your AI Coach"
- **Message**: Quoted personalized advice
- **CTA**: "View More Tips" (secondary button)

### 5. RoadmapSummaryCard
- **Icon**: 📋
- **Title**: "Your Roadmap"
- **Phase list**: Up to 4 phases with status
- **Status icons**: ✅ (completed), 🔄 (current), ⏳ (upcoming)
- **CTA**: "View Full Roadmap" (secondary button)

## Primary and Secondary Actions

### Primary Actions (Blue buttons)
1. **"Continue Learning"** - Main CTA in CurrentFocusCard
2. **"Start First Task"** - Empty state CTA
3. **"Generate New Roadmap"** - Completion state CTA

### Secondary Actions (Gray buttons)
1. **"View More Tips"** - AICoachCard
2. **"View Full Roadmap"** - RoadmapSummaryCard

### Action Hierarchy
- **Only one primary action visible** per screen
- **Primary action always most prominent** (blue, larger)
- **Secondary actions** support exploration but don't compete

## Empty States

### No Current Task
```jsx
<div className="card focus-card empty-state">
  <h2>🎯 Ready for Your Next Challenge?</h2>
  <p>You've completed all current tasks! Time to generate a new roadmap or explore advanced topics.</p>
  <button className="btn-primary">Generate New Roadmap</button>
</div>
```

### New User (No Progress)
```jsx
<div className="card focus-card empty-state">
  <h2>🚀 Let's Start Your Learning Journey!</h2>
  <p>Ready to begin learning? Your personalized roadmap is waiting for you.</p>
  <button className="btn-primary">Start First Task</button>
</div>
```

### No Roadmap
```jsx
<div className="empty-roadmap">
  <p>No roadmap generated yet. Complete onboarding to create your personalized learning path.</p>
</div>
```

## Loading States

### Full Dashboard Loading
```jsx
<main className="dashboard loading">
  <div className="loading-header">
    <div className="skeleton skeleton-title"></div>
    <div className="skeleton skeleton-subtitle"></div>
  </div>
  <div className="card">
    <div className="skeleton skeleton-card-header"></div>
    <div className="skeleton skeleton-progress"></div>
  </div>
  <div className="card focus-card">
    <div className="loading-focus">
      <span>🎯</span>
      <span>Loading Your Current Task...</span>
    </div>
    <div className="skeleton skeleton-task"></div>
  </div>
</main>
```

### Individual Card Loading
```jsx
// Progress Card Loading
<div className="skeleton skeleton-progress"></div>

// Task Card Loading  
<div className="loading-focus">
  <span className="focus-icon">🎯</span>
  <span>Loading Your Current Task...</span>
</div>

// Coach Message Loading
<div className="skeleton skeleton-message"></div>
```

## Data Requirements

### Props Interface
```typescript
interface DashboardProps {
  user: {
    email: string;
    name?: string;
  };
  currentTask: {
    id: string;
    task_text: string;
    description?: string;
    phase_title: string;
    estimated_minutes: number;
    content_type: string;
  } | null;
  progress: {
    goal: string;
    progress_percent: number;
    completed_tasks: number;
    total_tasks: number;
    learning_streak: number;
  };
  coachMessage: {
    message: string;
  } | null;
  roadmap: {
    checkpoints: Array<{
      title: string;
      completed?: boolean;
      current?: boolean;
    }>;
  } | null;
}
```

### State Management
```javascript
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState(null);

// Auto-refresh current task every 30 seconds
useEffect(() => {
  const interval = setInterval(fetchCurrentTask, 30000);
  return () => clearInterval(interval);
}, []);
```

## Responsive Behavior

### Mobile (< 768px)
- Single column layout
- Reduced padding: 1rem → 0.75rem
- Smaller card padding: 1.5rem → 1rem
- Stacked task meta information
- Full-width buttons

### Tablet (768px - 1023px)
- Max-width: 600px
- Moderate padding adjustments
- Maintain card structure

### Desktop (> 1024px)
- Max-width: 800px
- Full spacing and padding
- Hover effects enabled

## Performance Optimizations

### Lazy Loading
```javascript
// Load non-critical components after main content
const LazyCoachCard = lazy(() => import('./AICoachCard'));
const LazyRoadmapCard = lazy(() => import('./RoadmapSummaryCard'));

// Preload next task resources
useEffect(() => {
  if (currentTask) {
    preloadTaskResources(currentTask.id);
  }
}, [currentTask]);
```

### Caching Strategy
- Cache progress data for 5 minutes
- Cache roadmap data for 1 hour
- Real-time updates for current task
- Optimistic updates for task completion

## Accessibility Features

### Screen Reader Support
```jsx
// Progress bar
<div 
  role="progressbar"
  aria-valuenow={progressPercent}
  aria-valuemin="0"
  aria-valuemax="100"
  aria-label={`Progress: ${progressPercent}% complete`}
>

// Skip to main action
<a href="#continue-learning" className="skip-link">
  Skip to continue learning
</a>

// Section landmarks
<section aria-labelledby="current-focus">
  <h2 id="current-focus">Current Focus</h2>
</section>
```

### Keyboard Navigation
- Tab order: Welcome → Progress → Focus → Coach → Roadmap
- Focus indicators on all interactive elements
- Skip links for screen readers
- Escape key closes any modals

## Error States

### Network Error
```jsx
<div className="error-state">
  <p>Unable to load your dashboard. Please check your connection.</p>
  <button onClick={retry}>Try Again</button>
</div>
```

### Task Loading Error
```jsx
<div className="focus-card error">
  <h2>🎯 Unable to Load Current Task</h2>
  <p>There was a problem loading your current task.</p>
  <button className="btn-secondary">Refresh</button>
</div>
```

This specification provides complete implementation details for the dashboard with exact component structure, data requirements, and all necessary states for a production-ready interface.