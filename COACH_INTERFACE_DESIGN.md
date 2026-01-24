# SkillMap AI - Coach Interface Design

## Coach Integration Points

### Dashboard Coach Card (Contextual)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  🤖 Your AI Coach                                           │
│                                                             │
│  "Great progress on components! Focus on understanding      │
│  props before moving to state management."                  │
│                                                             │
│  [💡 Get Tip] [📚 Suggest Resource] [✓ Got It]            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Focus Mode Coach (Minimal Overlay)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    [Task Content Area]                     │
│                                                             │
│                                                             │
│                                              ┌─────────────┐ │
│                                              │ 🤖          │ │
│                                              │             │ │
│                                              │ Need help?  │ │
│                                              │             │ │
│                                              │ [Ask Coach] │ │
│                                              └─────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Roadmap Coach (Progress-Based)
```
┌─────────────────────────────────────────────────────────────┐
│  ✅ Checkpoint 1: React Fundamentals                       │
│     Master the basics of React and JSX                     │
│     ✅ 3 of 3 tasks completed                              │
│                                                             │
│     🤖 "Nice work! Ready for components?"                  │
│        [▶ Continue] [📖 Review] [❓ Questions]             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Coach Message Types & Patterns

### 1. Progress Encouragement
```
┌─────────────────────────────────────────────────────────────┐
│  🤖 "You're building real skills! 3 tasks completed."      │
│                                                             │
│     [🎯 Next Task] [📊 View Progress] [✓ Thanks]           │
└─────────────────────────────────────────────────────────────┘
```

### 2. Learning Tip
```
┌─────────────────────────────────────────────────────────────┐
│  🤖 "Pro tip: Practice components in small pieces first."  │
│                                                             │
│     [💻 Try Example] [📚 Learn More] [✓ Got It]           │
└─────────────────────────────────────────────────────────────┘
```

### 3. Stuck Detection
```
┌─────────────────────────────────────────────────────────────┐
│  🤖 "Spending extra time here? That's normal!"             │
│                                                             │
│     [🆘 Get Help] [📖 Review Basics] [⏭️ Skip]            │
└─────────────────────────────────────────────────────────────┘
```

### 4. Milestone Celebration
```
┌─────────────────────────────────────────────────────────────┐
│  🤖 "🎉 Checkpoint complete! You understand components!"    │
│                                                             │
│     [🚀 Next Phase] [📝 Quick Review] [✓ Awesome]         │
└─────────────────────────────────────────────────────────────┘
```

### 5. Resource Suggestion
```
┌─────────────────────────────────────────────────────────────┐
│  🤖 "This video explains props really well."               │
│                                                             │
│     [▶ Watch Now] [📌 Save Later] [❌ Not Now]            │
└─────────────────────────────────────────────────────────────┘
```

### 6. Clarification Offer
```
┌─────────────────────────────────────────────────────────────┐
│  🤖 "Components can be confusing at first. Need clarity?"  │
│                                                             │
│     [❓ Explain More] [💡 Show Example] [✓ I'm Good]      │
└─────────────────────────────────────────────────────────────┘
```

## Quick Action Button System

### Action Categories
```css
/* Primary Actions (Blue) */
.coach-action-primary {
  background: var(--primary-600);
  color: white;
  /* Continue, Next Task, Try Example */
}

/* Learning Actions (Green) */
.coach-action-learning {
  background: var(--success-600);
  color: white;
  /* Learn More, Show Example, Review */
}

/* Help Actions (Amber) */
.coach-action-help {
  background: var(--warning-500);
  color: white;
  /* Get Help, Explain More, Ask Question */
}

/* Dismissal Actions (Gray) */
.coach-action-dismiss {
  background: transparent;
  color: var(--gray-600);
  border: 1px solid var(--gray-300);
  /* Got It, Thanks, Not Now */
}
```

### Button Patterns
```
Primary Actions:
[🎯 Next Task] [▶ Continue] [🚀 Start] [💻 Try Now]

Learning Actions:
[📚 Learn More] [💡 Show Example] [📖 Review] [📝 Practice]

Help Actions:
[🆘 Get Help] [❓ Explain More] [🔍 Clarify] [💬 Ask Coach]

Dismissal Actions:
[✓ Got It] [✓ Thanks] [❌ Not Now] [⏭️ Skip]
```

## Coach Trigger Conditions

### Automatic Triggers
```javascript
// Progress-based triggers
const progressTriggers = {
  taskCompleted: "Great job! Ready for the next challenge?",
  checkpointReached: "🎉 Milestone unlocked! You're making real progress.",
  streakAchieved: "🔥 5 days in a row! You're building a great habit.",
  strugglingDetected: "Taking your time? That shows you're thinking deeply."
};

// Time-based triggers  
const timeTriggers = {
  longSession: "You've been focused for 45 minutes. Consider a short break!",
  quickCompletion: "Fast work! Make sure you understand before moving on.",
  returningUser: "Welcome back! Ready to continue where you left off?"
};

// Context-based triggers
const contextTriggers = {
  newConcept: "This is a key concept. Take time to understand it fully.",
  prerequisiteGap: "This builds on previous topics. Need a quick review?",
  commonStruggles: "Many learners find this tricky. You're not alone!"
};
```

### Manual Triggers
```javascript
// User-initiated coach interactions
const manualTriggers = {
  helpButton: "What can I help clarify?",
  stuckButton: "Let's break this down into smaller steps.",
  motivationButton: "You're doing great! Here's why this matters...",
  resourceButton: "I found some resources that might help."
};
```

## Coach Appearance Patterns

### Floating Coach (Focus Mode)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    [Main Content]                          │
│                                                             │
│                                              ┌─────────────┐ │
│                                              │ 🤖 Coach    │ │
│                                              │             │ │
│                                              │ "Need help  │ │
│                                              │ with this?" │ │
│                                              │             │ │
│                                              │ [Yes][No]   │ │
│                                              └─────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Inline Coach (Dashboard/Roadmap)
```
┌─────────────────────────────────────────────────────────────┐
│  [Regular Content Card]                                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  🤖 Coach Message                                           │
│     "You're making steady progress! Keep it up."            │
│     [Continue] [View Stats] [Thanks]                       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  [Next Content Card]                                        │
└─────────────────────────────────────────────────────────────┘
```

### Toast Coach (Temporary)
```
┌─────────────────────────────────────────────────────────────┐
│                                              ┌─────────────┐ │
│                                              │ 🤖 "Great   │ │
│                                              │ work! 🎉"   │ │
│                                              │             │ │
│                                              │ [✓] [View]  │ │
│                                              └─────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Message Content Strategy

### Message Length Rules
```
Maximum: 80 characters per message
Optimal: 40-60 characters
Structure: [Emotion/Context] + [Action/Advice] + [Question/CTA]

Examples:
✅ "Great progress! Ready for components?" (38 chars)
✅ "This concept is tricky. Need an example?" (41 chars)
❌ "Congratulations on completing this challenging task! You've demonstrated excellent understanding of React fundamentals and are now ready to move forward to the next exciting phase of your learning journey." (Too long)
```

### Tone Guidelines
```
Encouraging: "You're doing great!", "Nice work!", "Keep it up!"
Supportive: "That's normal!", "You're not alone!", "Take your time!"
Helpful: "Try this...", "Here's a tip...", "This might help..."
Celebratory: "🎉 Awesome!", "🔥 On fire!", "✨ Excellent!"
```

### Context-Aware Messaging
```javascript
const generateMessage = (context) => {
  const { 
    taskType, 
    userLevel, 
    timeSpent, 
    previousStruggles,
    completionRate 
  } = context;

  // Beginner + Long time = Encouragement
  if (userLevel === 'beginner' && timeSpent > 40) {
    return {
      message: "Taking your time shows you're learning deeply!",
      actions: ['🆘 Get Help', '📖 Review', '✓ Got It']
    };
  }

  // Advanced + Quick completion = Verification
  if (userLevel === 'advanced' && timeSpent < 15) {
    return {
      message: "Quick work! Make sure you understand fully.",
      actions: ['📝 Quick Test', '▶ Continue', '✓ I'm Sure']
    };
  }

  // Default encouragement
  return {
    message: "You're making great progress!",
    actions: ['🎯 Next Task', '📊 View Progress', '✓ Thanks']
  };
};
```

## Integration Behavior

### Non-Intrusive Timing
```javascript
// Coach message timing rules
const coachTiming = {
  // Never interrupt active learning
  duringVideo: false,
  duringReading: false,
  duringCoding: false,
  
  // Good times to appear
  taskTransition: true,
  afterCompletion: true,
  onStruggles: true,
  onReturn: true,
  
  // Frequency limits
  maxPerSession: 3,
  minInterval: 300000, // 5 minutes
  respectDismissal: true
};

// Smart appearance logic
const shouldShowCoach = (context) => {
  const { 
    lastShown, 
    sessionMessages, 
    userActivity,
    currentFocus 
  } = context;
  
  // Don't interrupt focus
  if (currentFocus === 'learning') return false;
  
  // Respect frequency limits
  if (sessionMessages >= 3) return false;
  
  // Check timing
  if (Date.now() - lastShown < 300000) return false;
  
  return true;
};
```

### Dismissal Handling
```javascript
// Remember user preferences
const handleDismissal = (messageType, action) => {
  if (action === 'Not Now') {
    // Delay this message type for current session
    suppressMessageType(messageType, 'session');
  } else if (action === 'Never') {
    // Permanently disable this message type
    suppressMessageType(messageType, 'permanent');
  } else if (action === 'Got It') {
    // Normal dismissal, can show similar messages later
    markMessageSeen(messageType);
  }
};
```

## Visual Design System

### Coach Avatar & Styling
```css
/* Coach container */
.coach-message {
  background: var(--primary-50);
  border: 1px solid var(--primary-200);
  border-radius: 12px;
  padding: 1rem;
  margin: 1rem 0;
  position: relative;
}

/* Coach avatar */
.coach-avatar {
  width: 32px;
  height: 32px;
  background: var(--primary-600);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  margin-right: 0.75rem;
}

/* Message text */
.coach-text {
  font-size: 0.9rem;
  line-height: 1.4;
  color: var(--text-primary);
  margin-bottom: 0.75rem;
}

/* Action buttons */
.coach-actions {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.coach-button {
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 500;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.coach-button:hover {
  transform: translateY(-1px);
}
```

### Animation & Transitions
```css
/* Slide-in animation */
.coach-message {
  animation: slideInUp 0.3s ease-out;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Floating coach pulse */
.floating-coach {
  animation: gentlePulse 3s ease-in-out infinite;
}

@keyframes gentlePulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

/* Dismissal animation */
.coach-message.dismissing {
  animation: slideOutDown 0.2s ease-in forwards;
}

@keyframes slideOutDown {
  to {
    opacity: 0;
    transform: translateY(-20px);
  }
}
```

## Mobile Adaptations

### Mobile Coach Layout
```css
@media (max-width: 768px) {
  /* Floating coach positioning */
  .floating-coach {
    position: fixed;
    bottom: 80px; /* Above bottom nav */
    right: 1rem;
    max-width: 200px;
  }
  
  /* Simplified action buttons */
  .coach-actions {
    flex-direction: column;
  }
  
  .coach-button {
    width: 100%;
    text-align: center;
  }
  
  /* Condensed messages */
  .coach-text {
    font-size: 0.85rem;
  }
}
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Coach message structure -->
<div 
  role="complementary" 
  aria-label="AI Coach suggestion"
  aria-live="polite"
>
  <div class="coach-message">
    <div class="coach-avatar" aria-hidden="true">🤖</div>
    <div class="coach-content">
      <p class="coach-text">Great progress! Ready for components?</p>
      <div class="coach-actions" role="group" aria-label="Coach actions">
        <button aria-label="Continue to next task">🎯 Next Task</button>
        <button aria-label="View learning progress">📊 View Progress</button>
        <button aria-label="Dismiss message">✓ Thanks</button>
      </div>
    </div>
  </div>
</div>
```

### Keyboard Navigation
```css
/* Focus indicators for coach buttons */
.coach-button:focus {
  outline: 2px solid var(--primary-600);
  outline-offset: 2px;
}

/* Skip coach option */
.skip-coach {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--primary-600);
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
}

.skip-coach:focus {
  top: 6px;
}
```

## Performance & State Management

### Message Caching
```javascript
// Pre-generate contextual messages
const messageCache = {
  progress: [
    "Great job! You're building real skills.",
    "Steady progress! Keep up the momentum.",
    "You're doing excellent work!"
  ],
  encouragement: [
    "This is challenging, but you've got this!",
    "Taking time to understand shows wisdom.",
    "Every expert was once a beginner."
  ],
  celebration: [
    "🎉 Milestone reached! Excellent work!",
    "✨ Outstanding progress! Well done!",
    "🔥 You're on fire! Keep it up!"
  ]
};

// Smart message selection
const selectMessage = (type, context) => {
  const messages = messageCache[type];
  const recentMessages = getRecentMessages();
  
  // Avoid repetition
  const availableMessages = messages.filter(
    msg => !recentMessages.includes(msg)
  );
  
  return availableMessages[Math.floor(Math.random() * availableMessages.length)];
};
```

This coach interface design provides helpful guidance without overwhelming users, using contextual triggers and quick actions to support learning while maintaining focus on the primary learning experience.