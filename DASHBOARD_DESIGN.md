# SkillMap AI - Main Dashboard Design

## Dashboard Layout Structure

### Header (Fixed)
```
┌─────────────────────────────────────────────────────────────┐
│ SkillMap AI                                    [Profile ▼] │
└─────────────────────────────────────────────────────────────┘
```

### Main Dashboard (Single Column)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│              Welcome back, Sarah! 👋                       │
│                                                             │
│              Keep building your React skills                │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                 Overall Progress                        │ │
│  │                                                         │ │
│  │  React Development                              67%     │ │
│  │  ████████████████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░ │ │
│  │                                                         │ │
│  │  📊 8 of 12 tasks completed                            │ │
│  │  🔥 5-day learning streak                              │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  🎯 Current Focus                                       │ │
│  │                                                         │ │
│  │  Phase 2: Building Components                           │ │
│  │                                                         │ │
│  │  Create Your First React Component                      │ │
│  │                                                         │ │
│  │  Build a simple Button component with props and        │ │
│  │  styling. Learn about JSX syntax and component         │ │
│  │  composition patterns.                                  │ │
│  │                                                         │ │
│  │  ⏱️ 35 minutes • 📚 Video + Practice                   │ │
│  │                                                         │ │
│  │                  [Continue Learning]                   │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  🤖 Your AI Coach                                       │ │
│  │                                                         │ │
│  │  "Great progress on components! Focus on understanding │ │
│  │  props before moving to state management."              │ │
│  │                                                         │ │
│  │                    [View More Tips]                    │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  📋 Your Roadmap                                        │ │
│  │                                                         │ │
│  │  ✅ Phase 1: React Basics (Completed)                  │ │
│  │  🔄 Phase 2: Building Components (In Progress)         │ │
│  │  ⏳ Phase 3: State & Events (Coming Next)              │ │
│  │  ⏳ Phase 4: Advanced Patterns (Locked)                │ │
│  │                                                         │ │
│  │                   [View Full Roadmap]                  │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Component Breakdown

### 1. Welcome Header
```
┌─────────────────────────────────────────────────────────────┐
│              Welcome back, Sarah! 👋                       │
│              Keep building your React skills                │
└─────────────────────────────────────────────────────────────┘
```

**Copy Elements:**
- **Personalized greeting**: "Welcome back, [Name]! 👋"
- **Motivational context**: "Keep building your [Skill] skills"
- **Dynamic based on**: Time of day, learning goal, progress

### 2. Overall Progress Card
```
┌─────────────────────────────────────────────────────────────┐
│                 Overall Progress                            │
│                                                             │
│  React Development                              67%         │
│  ████████████████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│                                                             │
│  📊 8 of 12 tasks completed                                │
│  🔥 5-day learning streak                                  │
└─────────────────────────────────────────────────────────────┘
```

**Elements:**
- **Progress bar**: Visual completion percentage
- **Completion ratio**: "8 of 12 tasks completed"
- **Streak counter**: "5-day learning streak"
- **Goal context**: Learning goal name

### 3. Current Focus Card (Primary Action)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  🎯 Current Focus                                           │
│                                                             │
│  Phase 2: Building Components                               │
│                                                             │
│  Create Your First React Component                          │
│                                                             │
│  Build a simple Button component with props and            │
│  styling. Learn about JSX syntax and component             │
│  composition patterns.                                      │
│                                                             │
│  ⏱️ 35 minutes • 📚 Video + Practice                       │
│                                                             │
│                  [Continue Learning]                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Elements:**
- **Phase context**: "Phase 2: Building Components"
- **Task title**: Clear, actionable task name
- **Task description**: 2-3 lines explaining what to do
- **Time estimate**: "35 minutes"
- **Content type**: "Video + Practice"
- **Primary CTA**: "Continue Learning" (most prominent button)

### 4. AI Coach Card
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  🤖 Your AI Coach                                           │
│                                                             │
│  "Great progress on components! Focus on understanding      │
│  props before moving to state management."                  │
│                                                             │
│                    [View More Tips]                        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Elements:**
- **Coach message**: Personalized encouragement/guidance
- **Contextual advice**: Based on current progress
- **Secondary CTA**: "View More Tips"

### 5. Roadmap Summary Card
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  📋 Your Roadmap                                            │
│                                                             │
│  ✅ Phase 1: React Basics (Completed)                      │
│  🔄 Phase 2: Building Components (In Progress)             │
│  ⏳ Phase 3: State & Events (Coming Next)                  │
│  ⏳ Phase 4: Advanced Patterns (Locked)                    │
│                                                             │
│                   [View Full Roadmap]                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Elements:**
- **Phase status icons**: ✅ (completed), 🔄 (current), ⏳ (upcoming), 🔒 (locked)
- **Phase titles**: Clear, descriptive names
- **Status labels**: (Completed), (In Progress), (Coming Next), (Locked)
- **Secondary CTA**: "View Full Roadmap"

## Visual Hierarchy Rules

### Typography Scale
```css
/* Welcome Header */
.welcome-title {
  font-size: 1.5rem;      /* text-2xl */
  font-weight: 600;       /* font-semibold */
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.welcome-subtitle {
  font-size: 1rem;        /* text-base */
  font-weight: 400;       /* font-normal */
  color: var(--text-secondary);
}

/* Card Headers */
.card-header {
  font-size: 1.125rem;    /* text-lg */
  font-weight: 600;       /* font-semibold */
  color: var(--text-primary);
  margin-bottom: 1rem;
}

/* Task Title */
.task-title {
  font-size: 1.25rem;     /* text-xl */
  font-weight: 600;       /* font-semibold */
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

/* Task Description */
.task-description {
  font-size: 0.875rem;    /* text-sm */
  font-weight: 400;       /* font-normal */
  color: var(--text-secondary);
  line-height: 1.5;
}
```

### Color Usage
```css
/* Progress Bar */
.progress-fill {
  background: linear-gradient(90deg, var(--primary-500), var(--primary-600));
}

.progress-bg {
  background: var(--gray-200);
}

/* Status Icons */
.status-completed { color: var(--success-600); }
.status-current { color: var(--primary-600); }
.status-upcoming { color: var(--gray-400); }
.status-locked { color: var(--gray-300); }

/* Primary CTA */
.btn-primary {
  background: var(--primary-600);
  color: white;
  font-weight: 500;
}

/* Secondary CTA */
.btn-secondary {
  background: transparent;
  color: var(--primary-600);
  border: 1px solid var(--gray-300);
}
```

### Spacing System
```css
/* Dashboard Container */
.dashboard {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
  gap: 1.5rem;
}

/* Card Spacing */
.card {
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  border-radius: 12px;
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* Focus Card (Larger) */
.focus-card {
  padding: 2rem;
  border: 2px solid var(--primary-100);
  background: var(--primary-50);
}
```

## Interactive States

### Focus Card Hover
```css
.focus-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
  transition: all 0.2s ease;
}
```

### Button States
```css
.btn-primary:hover {
  background: var(--primary-700);
  transform: translateY(-1px);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-primary:focus {
  outline: 2px solid var(--primary-600);
  outline-offset: 2px;
}
```

## Responsive Behavior

### Mobile Layout (< 768px)
```css
@media (max-width: 767px) {
  .dashboard {
    padding: 1rem 0.75rem;
    gap: 1rem;
  }
  
  .card {
    padding: 1rem;
    margin-bottom: 1rem;
  }
  
  .focus-card {
    padding: 1.5rem;
  }
  
  .welcome-title {
    font-size: 1.25rem;
  }
  
  .task-title {
    font-size: 1.125rem;
  }
}
```

### Tablet Layout (768px - 1023px)
```css
@media (min-width: 768px) and (max-width: 1023px) {
  .dashboard {
    max-width: 600px;
    padding: 1.5rem 1rem;
  }
}
```

## Empty States

### No Active Task
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  🎯 Ready for Your Next Challenge?                          │
│                                                             │
│  You've completed all current tasks!                       │
│                                                             │
│  Time to generate a new roadmap or explore                 │
│  advanced topics in your learning journey.                 │
│                                                             │
│                [Generate New Roadmap]                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### New User (No Progress)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  🚀 Let's Start Your Learning Journey!                      │
│                                                             │
│  Ready to begin learning React? Your personalized          │
│  roadmap is waiting for you.                               │
│                                                             │
│                  [Start First Task]                        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Progress bar -->
<div 
  role="progressbar" 
  aria-valuenow="67" 
  aria-valuemin="0" 
  aria-valuemax="100"
  aria-label="React Development progress: 67% complete"
>
  <div class="progress-fill" style="width: 67%"></div>
</div>

<!-- Current task -->
<section aria-labelledby="current-focus">
  <h2 id="current-focus">Current Focus</h2>
  <h3>Create Your First React Component</h3>
  <p>Build a simple Button component...</p>
</section>

<!-- Skip to main action -->
<a href="#continue-learning" class="skip-link">
  Skip to continue learning
</a>
```

### Keyboard Navigation
```css
/* Focus indicators */
.card:focus-within {
  outline: 2px solid var(--primary-600);
  outline-offset: 2px;
}

/* Skip links */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--primary-600);
  color: white;
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
}

.skip-link:focus {
  top: 6px;
}
```

## Performance Considerations

### Loading States
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  🎯 Loading Your Current Task...                            │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │ │
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │ │
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Lazy Loading
```javascript
// Load non-critical components after main content
const LazyCoachCard = lazy(() => import('./CoachCard'));
const LazyRoadmapSummary = lazy(() => import('./RoadmapSummary'));

// Preload next task data
useEffect(() => {
  if (currentTask) {
    preloadTaskResources(currentTask.id);
  }
}, [currentTask]);
```

## Daily Use Optimization

### Quick Actions
- **Primary action always visible**: "Continue Learning" button
- **One-click access**: No navigation required for main task
- **Context preservation**: Remember where user left off
- **Fast loading**: Critical content loads first

### Motivation Elements
- **Streak counter**: Encourages daily engagement
- **Progress visualization**: Shows momentum
- **Personalized greeting**: Creates connection
- **Achievement celebration**: Completed phases highlighted

### Cognitive Load Reduction
- **Single primary action**: Only one main CTA
- **Contextual information**: Just enough detail to proceed
- **Visual hierarchy**: Important elements stand out
- **Consistent layout**: Predictable interface reduces mental effort

This dashboard design prioritizes the core learning loop while providing enough context and motivation to support daily engagement without overwhelming the user.