# SkillMap AI - System Feedback States Design

## Empty Roadmap States

### First-Time User (No Roadmap Created)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         🚀                                  │
│                                                             │
│                Ready to Start Learning?                     │
│                                                             │
│              Let's create your personalized roadmap        │
│              to guide your learning journey.               │
│                                                             │
│                                                             │
│                  [Create My Roadmap]                       │
│                                                             │
│                                                             │
│              Need help getting started?                     │
│              [📚 Browse Learning Goals]                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Completed Roadmap (All Tasks Done)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         🎉                                  │
│                                                             │
│                Congratulations!                            │
│                                                             │
│              You've completed your React roadmap!          │
│              Time to explore new skills or dive deeper.    │
│                                                             │
│                                                             │
│              [🚀 Create New Roadmap]                       │
│                                                             │
│              [📈 View Your Progress]                       │
│                                                             │
│              [🔍 Explore Advanced Topics]                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Deleted/Reset Roadmap
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         📋                                  │
│                                                             │
│                No Active Roadmap                           │
│                                                             │
│              Your previous roadmap has been cleared.       │
│              Ready to start a fresh learning journey?      │
│                                                             │
│                                                             │
│                  [Start New Roadmap]                       │
│                                                             │
│                  [Restore from Backup]                     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## AI Generation Failure States

### Network/Connection Issues
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         🌐                                  │
│                                                             │
│              Connection Temporarily Unavailable            │
│                                                             │
│              We're having trouble connecting to generate    │
│              your roadmap. Let's try a different approach. │
│                                                             │
│                                                             │
│              [🔄 Try Again]                                │
│                                                             │
│              [📋 Use Template Roadmap]                     │
│                                                             │
│              [⚙️ Check Connection]                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### AI Model Processing Error
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         🤖                                  │
│                                                             │
│              Roadmap Generation Paused                     │
│                                                             │
│              The AI is taking a moment to process your     │
│              request. This sometimes happens with complex  │
│              learning goals.                                │
│                                                             │
│                                                             │
│              [⏳ Wait and Retry]                           │
│                                                             │
│              [✏️ Simplify Learning Goal]                   │
│                                                             │
│              [📋 Browse Pre-made Roadmaps]                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Invalid Input/Goal Too Vague
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         💡                                  │
│                                                             │
│              Let's Refine Your Learning Goal               │
│                                                             │
│              Your goal needs a bit more detail to create   │
│              the best roadmap. Try being more specific     │
│              about what you want to learn.                 │
│                                                             │
│                                                             │
│              [✏️ Edit Learning Goal]                       │
│                                                             │
│              [💡 See Example Goals]                        │
│                                                             │
│              [📞 Get Help with Goal Setting]               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Offline Local Model States

### Model Not Available
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         📱                                  │
│                                                             │
│              Working in Offline Mode                       │
│                                                             │
│              The AI model isn't available right now,       │
│              but you can still access your existing        │
│              roadmap and continue learning.                │
│                                                             │
│                                                             │
│              [📚 Continue Current Roadmap]                 │
│                                                             │
│              [🔄 Check Model Status]                       │
│                                                             │
│              [⚙️ Download Model]                           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Model Loading/Initializing
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         ⏳                                  │
│                                                             │
│              Setting Up Your AI Coach                      │
│                                                             │
│              The AI model is loading on your device.       │
│              This may take a few moments the first time.   │
│                                                             │
│              ████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │
│                        Loading... 67%                      │
│                                                             │
│              [⏸️ Pause Download]                           │
│                                                             │
│              [📋 Use Basic Mode]                           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Model Update Available
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         🔄                                  │
│                                                             │
│              AI Model Update Available                     │
│                                                             │
│              A newer version of the AI model is available  │
│              with improved roadmap generation.             │
│                                                             │
│              Update size: 45 MB                            │
│              Estimated time: 3 minutes                     │
│                                                             │
│              [⬇️ Update Now]                               │
│                                                             │
│              [⏰ Update Later]                             │
│                                                             │
│              [ℹ️ What's New]                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Task Submission Error States

### Checkpoint Test Submission Failed
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         📝                                  │
│                                                             │
│              Submission Not Saved                          │
│                                                             │
│              Your checkpoint response couldn't be saved     │
│              right now. Your progress is still safe.       │
│                                                             │
│                                                             │
│              [🔄 Try Submitting Again]                     │
│                                                             │
│              [💾 Save Draft Locally]                       │
│                                                             │
│              [⏭️ Skip Checkpoint for Now]                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Task Completion Error
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         ⚡                                  │
│                                                             │
│              Progress Not Synced                           │
│                                                             │
│              Your task completion couldn't be recorded.    │
│              Don't worry - you can continue learning       │
│              and we'll sync when possible.                 │
│                                                             │
│                                                             │
│              [🔄 Retry Sync]                               │
│                                                             │
│              [▶️ Continue to Next Task]                    │
│                                                             │
│              [💾 Save Progress Locally]                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Resource Link Broken
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         🔗                                  │
│                                                             │
│              Resource Temporarily Unavailable              │
│                                                             │
│              This learning resource isn't accessible       │
│              right now. Here are some alternatives.        │
│                                                             │
│                                                             │
│              [📚 Try Alternative Resource]                 │
│                                                             │
│              [🔄 Refresh and Try Again]                    │
│                                                             │
│              [⏭️ Continue Without Resource]                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Locked Content States

### Prerequisites Not Met
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         🔒                                  │
│                                                             │
│              Complete Previous Tasks First                 │
│                                                             │
│              This content builds on concepts from          │
│              earlier tasks. Complete the prerequisites     │
│              to unlock this section.                       │
│                                                             │
│              Next required: "Learn JSX Syntax"             │
│                                                             │
│              [📚 Go to Required Task]                      │
│                                                             │
│              [📋 View Prerequisites]                       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Checkpoint Not Passed
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         🎯                                  │
│                                                             │
│              Checkpoint Required                           │
│                                                             │
│              Show your understanding of React components   │
│              before moving to the next phase.              │
│                                                             │
│              This helps ensure you're ready for            │
│              more advanced concepts.                       │
│                                                             │
│              [📝 Take Checkpoint Test]                     │
│                                                             │
│              [📖 Review Previous Tasks]                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Advanced Content (Skill Level)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                         ⭐                                  │
│                                                             │
│              Advanced Content Available                    │
│                                                             │
│              This content is designed for intermediate     │
│              learners. Complete more foundational tasks    │
│              or adjust your skill level in settings.       │
│                                                             │
│                                                             │
│              [📈 Update Skill Level]                       │
│                                                             │
│              [📚 Continue Foundation Tasks]                │
│                                                             │
│              [👀 Preview Advanced Content]                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Visual Design System

### Error State Styling
```css
/* Error state containers */
.error-state {
  background: var(--bg-primary);
  border-radius: 12px;
  padding: 3rem 2rem;
  text-align: center;
  max-width: 500px;
  margin: 2rem auto;
}

/* Error icons */
.error-icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  opacity: 0.8;
}

/* Error titles */
.error-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

/* Error descriptions */
.error-description {
  font-size: 1rem;
  line-height: 1.5;
  color: var(--text-secondary);
  margin-bottom: 2rem;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

/* Action buttons */
.error-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: center;
}

.error-action-primary {
  background: var(--primary-600);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.error-action-secondary {
  background: transparent;
  color: var(--primary-600);
  border: 1px solid var(--gray-300);
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.error-action-tertiary {
  background: transparent;
  color: var(--text-secondary);
  border: none;
  padding: 0.5rem 1rem;
  font-weight: 400;
  cursor: pointer;
  text-decoration: underline;
}
```

### State-Specific Colors
```css
/* Empty states */
.empty-state .error-icon {
  color: var(--primary-500);
}

/* Error states */
.failure-state .error-icon {
  color: var(--warning-500);
}

/* Offline states */
.offline-state .error-icon {
  color: var(--gray-500);
}

/* Locked states */
.locked-state .error-icon {
  color: var(--gray-400);
}

/* Loading states */
.loading-state .error-icon {
  color: var(--primary-500);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.8; }
  50% { opacity: 0.4; }
}
```

### Progress Indicators
```css
/* Loading progress bar */
.progress-bar {
  width: 100%;
  height: 8px;
  background: var(--gray-200);
  border-radius: 4px;
  overflow: hidden;
  margin: 1rem 0;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--primary-500), var(--primary-600));
  transition: width 0.3s ease;
}

.progress-text {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-top: 0.5rem;
}
```

## Mobile Responsive Design

### Mobile Error States
```css
@media (max-width: 768px) {
  .error-state {
    padding: 2rem 1rem;
    margin: 1rem;
  }
  
  .error-icon {
    font-size: 2.5rem;
  }
  
  .error-title {
    font-size: 1.25rem;
  }
  
  .error-description {
    font-size: 0.9rem;
  }
  
  .error-actions {
    width: 100%;
  }
  
  .error-action-primary,
  .error-action-secondary {
    width: 100%;
    max-width: 280px;
  }
}
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Error state structure -->
<div role="alert" aria-live="assertive" class="error-state">
  <div class="error-icon" aria-hidden="true">🌐</div>
  <h2 class="error-title">Connection Temporarily Unavailable</h2>
  <p class="error-description">
    We're having trouble connecting to generate your roadmap. 
    Let's try a different approach.
  </p>
  <div class="error-actions" role="group" aria-label="Recovery actions">
    <button class="error-action-primary">Try Again</button>
    <button class="error-action-secondary">Use Template Roadmap</button>
    <button class="error-action-tertiary">Check Connection</button>
  </div>
</div>

<!-- Loading state -->
<div role="status" aria-live="polite" class="loading-state">
  <div class="error-icon" aria-hidden="true">⏳</div>
  <h2 class="error-title">Setting Up Your AI Coach</h2>
  <div class="progress-bar" role="progressbar" aria-valuenow="67" aria-valuemin="0" aria-valuemax="100">
    <div class="progress-fill" style="width: 67%"></div>
  </div>
  <div class="progress-text">Loading... 67%</div>
</div>
```

### Keyboard Navigation
```css
/* Focus indicators */
.error-action-primary:focus,
.error-action-secondary:focus,
.error-action-tertiary:focus {
  outline: 2px solid var(--primary-600);
  outline-offset: 2px;
}

/* Skip to recovery actions */
.skip-to-actions {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--primary-600);
  color: white;
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
}

.skip-to-actions:focus {
  top: 6px;
}
```

## Copy Guidelines

### Tone Principles
```
✅ Calm & Reassuring:
"Your progress is still safe"
"This sometimes happens"
"Let's try a different approach"

✅ Solution-Focused:
"Here are some alternatives"
"Ready to start fresh?"
"Let's refine your goal"

✅ No Blame Language:
❌ "You entered invalid data"
✅ "Your goal needs a bit more detail"

❌ "Connection failed"
✅ "Connection temporarily unavailable"

❌ "Error occurred"
✅ "Let's try a different approach"
```

### Action Button Language
```
Primary Actions (Immediate Solutions):
[🔄 Try Again] [▶️ Continue] [🚀 Start New]

Secondary Actions (Alternatives):
[📋 Use Template] [📚 Browse Examples] [⚙️ Check Settings]

Tertiary Actions (Help/Info):
[💡 Get Help] [ℹ️ Learn More] [📞 Contact Support]
```

## State Transition Animations

### Error State Entrance
```css
.error-state {
  animation: fadeInUp 0.4s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Loading state pulse */
.loading-state .error-icon {
  animation: gentlePulse 2s ease-in-out infinite;
}

@keyframes gentlePulse {
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.05); opacity: 0.4; }
}
```

This feedback system provides clear, calm guidance for users when things don't go as expected, always offering constructive paths forward while maintaining a supportive tone that builds confidence rather than frustration.