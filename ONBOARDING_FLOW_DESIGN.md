# SkillMap AI - Onboarding Flow Design

## Flow Overview

### Progress Structure (6 Steps)
```
Step 1: Learning Goal (Required)
Step 2: Skill Level (Required)
Step 3: Time & Schedule (Required)
Step 4: Background Info (Optional)
Step 5: Learning Preferences (Optional)
Step 6: Review & Generate
```

### Progress Indicator
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ●━━━━━○━━━━━○━━━━━○━━━━━○━━━━━○  Step 1 of 6               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Step 1: Learning Goal

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ●━━━━━○━━━━━○━━━━━○━━━━━○━━━━━○  Step 1 of 6               │
│                                                             │
│                  What do you want to learn?                │
│                                                             │
│              Tell us your main learning goal               │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │ e.g., Learn React, Master Python, UI/UX Design     │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│              Popular goals:                                │
│                                                             │
│    [Web Development] [Data Science] [Mobile Apps]         │
│    [Machine Learning] [UI/UX Design] [DevOps]             │
│                                                             │
│                                                             │
│                        [Continue]                          │
│                                                             │
│                    [Save & Exit]                           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Copy & Interaction
```
Headline: "What do you want to learn?"
Subheadline: "Tell us your main learning goal"

Input:
- Placeholder: "e.g., Learn React, Master Python, UI/UX Design"
- Type: Text input with autocomplete
- Validation: Required, minimum 3 characters

Quick Options (clickable pills):
- Web Development
- Data Science  
- Mobile Apps
- Machine Learning
- UI/UX Design
- DevOps

Buttons:
- Primary: "Continue" (disabled until valid input)
- Secondary: "Save & Exit"
```

## Step 2: Skill Level

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ●━━━━━●━━━━━○━━━━━○━━━━━○━━━━━○  Step 2 of 6               │
│                                                             │
│              What's your current level with                │
│                     [React]?                               │
│                                                             │
│           This helps us create the right roadmap           │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │  ○ Complete Beginner                                │ │
│    │    I'm starting from scratch                        │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │  ○ Some Experience                                  │ │
│    │    I know the basics but want to go deeper         │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │  ○ Intermediate                                     │ │
│    │    I can build things but want to level up         │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │  ○ Advanced                                         │ │
│    │    I want to master specific advanced topics       │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│              [← Back]           [Continue]                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Copy & Interaction
```
Headline: "What's your current level with [Dynamic Goal]?"
Subheadline: "This helps us create the right roadmap"

Options (radio buttons):
1. "Complete Beginner" - "I'm starting from scratch"
2. "Some Experience" - "I know the basics but want to go deeper"  
3. "Intermediate" - "I can build things but want to level up"
4. "Advanced" - "I want to master specific advanced topics"

Buttons:
- Secondary: "← Back"
- Primary: "Continue" (enabled after selection)
```

## Step 3: Time & Schedule

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ●━━━━━●━━━━━●━━━━━○━━━━━○━━━━━○  Step 3 of 6               │
│                                                             │
│                How much time can you dedicate?             │
│                                                             │
│              We'll create tasks that fit your schedule     │
│                                                             │
│    Time per day                                            │
│    ┌─────────────────────────────────────────────────────┐ │
│    │  ○ 15-30 minutes    ○ 30-60 minutes                │ │
│    │  ○ 1-2 hours        ○ 2+ hours                     │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│    Target completion (optional)                            │
│    ┌─────────────────────────────────────────────────────┐ │
│    │  ○ No deadline      ○ 1 month                       │ │
│    │  ○ 3 months         ○ 6 months                      │ │
│    │  ○ Custom: [____] months                            │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│    Learning days                                           │
│    ┌─────────────────────────────────────────────────────┐ │
│    │ [✓] Mon [✓] Tue [✓] Wed [✓] Thu [✓] Fri [ ] Sat [ ] Sun │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│              [← Back]           [Continue]                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Copy & Interaction
```
Headline: "How much time can you dedicate?"
Subheadline: "We'll create tasks that fit your schedule"

Time per day (required):
- 15-30 minutes
- 30-60 minutes  
- 1-2 hours
- 2+ hours

Target completion (optional):
- No deadline
- 1 month
- 3 months
- 6 months
- Custom: [input] months

Learning days (optional, defaults to weekdays):
- Checkboxes for each day of week
- Default: Mon-Fri selected
```

## Step 4: Background Info (Optional)

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ●━━━━━●━━━━━●━━━━━●━━━━━○━━━━━○  Step 4 of 6               │
│                                                             │
│                Tell us a bit about yourself                │
│                                                             │
│            This helps personalize your experience          │
│                        (Optional)                          │
│                                                             │
│    Age range                                               │
│    ┌─────────────────────────────────────────────────────┐ │
│    │ [Under 18] [18-24] [25-34] [35-44] [45+]           │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│    Professional background                                 │
│    ┌─────────────────────────────────────────────────────┐ │
│    │ [Student] [Career Changer] [Professional]           │ │
│    │ [Freelancer] [Entrepreneur] [Other]                 │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│    Education level                                         │
│    ┌─────────────────────────────────────────────────────┐ │
│    │ [High School] [Some College] [Bachelor's]           │ │
│    │ [Master's] [PhD] [Self-taught] [Other]              │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│              [← Back]    [Skip]    [Continue]              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Copy & Interaction
```
Headline: "Tell us a bit about yourself"
Subheadline: "This helps personalize your experience (Optional)"

Age range (optional):
- Under 18, 18-24, 25-34, 35-44, 45+

Professional background (optional):
- Student, Career Changer, Professional, Freelancer, Entrepreneur, Other

Education level (optional):
- High School, Some College, Bachelor's, Master's, PhD, Self-taught, Other

Buttons:
- Secondary: "← Back"
- Tertiary: "Skip"
- Primary: "Continue"
```

## Step 5: Learning Preferences (Optional)

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ●━━━━━●━━━━━●━━━━━●━━━━━●━━━━━○  Step 5 of 6               │
│                                                             │
│                How do you prefer to learn?                 │
│                                                             │
│              We'll suggest the best resources for you      │
│                        (Optional)                          │
│                                                             │
│    Content format                                          │
│    ┌─────────────────────────────────────────────────────┐ │
│    │  ○ Video tutorials    ○ Written guides              │ │
│    │  ○ Interactive coding ○ Mixed formats               │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│    Primary language                                        │
│    ┌─────────────────────────────────────────────────────┐ │
│    │ [English ▼]                                         │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│    Technical documentation comfort                         │
│    ┌─────────────────────────────────────────────────────┐ │
│    │  ○ I'm comfortable reading technical docs           │ │
│    │  ○ I prefer beginner-friendly explanations          │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│              [← Back]    [Skip]    [Continue]              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Copy & Interaction
```
Headline: "How do you prefer to learn?"
Subheadline: "We'll suggest the best resources for you (Optional)"

Content format (optional):
- Video tutorials
- Written guides
- Interactive coding
- Mixed formats

Primary language (optional):
- Dropdown with common languages (defaults to English)

Technical documentation comfort (optional):
- "I'm comfortable reading technical docs"
- "I prefer beginner-friendly explanations"

Buttons:
- Secondary: "← Back"
- Tertiary: "Skip"  
- Primary: "Continue"
```

## Step 6: Review & Generate

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ●━━━━━●━━━━━●━━━━━●━━━━━●━━━━━●  Step 6 of 6               │
│                                                             │
│                   Ready to start learning?                 │
│                                                             │
│              Let's create your personalized roadmap        │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │                                                     │ │
│    │  📚 Learning Goal: React Development                │ │
│    │  📊 Skill Level: Complete Beginner                 │ │
│    │  ⏰ Time Commitment: 30-60 minutes/day             │ │
│    │  📅 Target: 3 months                               │ │
│    │  🎯 Learning Days: Mon-Fri                         │ │
│    │                                                     │ │
│    │  ────────────────────────────────────────────────── │ │
│    │                                                     │ │
│    │  🎥 Preferred Format: Video tutorials              │ │
│    │  🌐 Language: English                              │ │
│    │  📖 Documentation: Beginner-friendly               │ │
│    │                                                     │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│                                                             │
│              [← Back]    [Generate My Roadmap]             │
│                                                             │
│                                                             │
│              🔒 Your data stays on your device            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Copy & Interaction
```
Headline: "Ready to start learning?"
Subheadline: "Let's create your personalized roadmap"

Review Summary:
- Learning Goal: [Dynamic from Step 1]
- Skill Level: [Dynamic from Step 2]  
- Time Commitment: [Dynamic from Step 3]
- Target: [Dynamic from Step 3]
- Learning Days: [Dynamic from Step 3]
- Preferred Format: [Dynamic from Step 5]
- Language: [Dynamic from Step 5]
- Documentation: [Dynamic from Step 5]

Buttons:
- Secondary: "← Back"
- Primary: "Generate My Roadmap"

Trust indicator: "🔒 Your data stays on your device"
```

## Loading State (Roadmap Generation)

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                  Creating your roadmap...                  │
│                                                             │
│              This will take just a few seconds             │
│                                                             │
│                    ┌─────────────┐                         │
│                    │      ⟳      │                         │
│                    │             │                         │
│                    └─────────────┘                         │
│                                                             │
│              ✅ Analyzing your learning goal               │
│              ⏳ Creating personalized tasks                │
│              ⏳ Finding the best resources                 │
│              ⏳ Building your roadmap                      │
│                                                             │
│                                                             │
│           🤖 AI is working locally on your device         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Save & Resume Implementation

### Auto-Save Behavior
```javascript
// Save progress after each step
const saveProgress = (step, data) => {
  localStorage.setItem('onboarding_progress', JSON.stringify({
    currentStep: step,
    data: data,
    timestamp: Date.now()
  }));
};

// Resume from saved progress
const resumeProgress = () => {
  const saved = localStorage.getItem('onboarding_progress');
  if (saved) {
    const { currentStep, data, timestamp } = JSON.parse(saved);
    // Resume if less than 7 days old
    if (Date.now() - timestamp < 7 * 24 * 60 * 60 * 1000) {
      return { currentStep, data };
    }
  }
  return null;
};
```

### Resume Banner
```
┌─────────────────────────────────────────────────────────────┐
│  ℹ️ Welcome back! You were on step 3 of 6.                │
│     [Continue where you left off] [Start over]            │
└─────────────────────────────────────────────────────────────┘
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Progress indicator -->
<div role="progressbar" aria-valuenow="1" aria-valuemin="1" aria-valuemax="6">
  <span class="sr-only">Step 1 of 6: Learning Goal</span>
</div>

<!-- Form sections -->
<fieldset>
  <legend>What do you want to learn?</legend>
  <!-- Form content -->
</fieldset>

<!-- Error states -->
<div id="goal-error" role="alert" aria-live="assertive">
  Please enter your learning goal
</div>
```

### Keyboard Navigation
```css
/* Focus management */
.step-container:focus-within {
  outline: 2px solid var(--primary-600);
}

/* Skip links */
.skip-to-content {
  position: absolute;
  top: -40px;
  left: 6px;
}

.skip-to-content:focus {
  top: 6px;
}
```

## Mobile Optimization

### Touch-Friendly Design
```css
/* Larger touch targets */
.option-card {
  min-height: 60px;
  padding: 1rem;
  margin-bottom: 0.5rem;
}

/* Simplified layouts */
@media (max-width: 768px) {
  .options-grid {
    grid-template-columns: 1fr;
  }
  
  .button-group {
    flex-direction: column;
    gap: 0.5rem;
  }
}
```

### Performance Considerations
```javascript
// Lazy load non-critical steps
const loadStep = async (stepNumber) => {
  const module = await import(`./steps/Step${stepNumber}.js`);
  return module.default;
};

// Preload next step
const preloadNextStep = (currentStep) => {
  if (currentStep < 6) {
    import(`./steps/Step${currentStep + 1}.js`);
  }
};
```

## Completion Metrics

### Target Completion Rates
- **Step 1-3 (Required)**: 85% completion rate
- **Step 4-5 (Optional)**: 60% completion rate  
- **Full onboarding**: 80% completion rate
- **Time to complete**: Under 3 minutes average

### Drop-off Prevention
- **Save & Exit** option on every step
- **Skip** buttons for optional steps
- **Progress persistence** for up to 7 days
- **Clear time estimates** ("2 minutes remaining")

This onboarding flow balances comprehensive data collection with user experience, ensuring high completion rates while gathering enough information for effective personalization.