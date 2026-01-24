# SkillMap AI - Information Architecture

## Sitemap

### Public Pages (Unauthenticated)
```
/
├── / (Landing)
├── /login
├── /register
├── /about
├── /privacy
└── /help-public
```

### Authenticated App (Primary Flow)
```
/app
├── /onboarding
│   ├── /profile-setup
│   ├── /learning-preferences
│   └── /first-roadmap
├── /dashboard (Home)
├── /roadmap
│   ├── /roadmap/overview
│   └── /roadmap/phase/[id]
├── /focus
│   ├── /focus/task/[id]
│   └── /focus/checkpoint/[id]
└── /coach
    ├── /coach/messages
    └── /coach/progress-review
```

### Secondary Features (Settings & Support)
```
/app/settings
├── /profile
├── /preferences
├── /data-export
└── /account

/app/help
├── /getting-started
├── /faq
└── /contact
```

## Primary vs Secondary Feature Classification

### Primary Features (Core Learning Loop)
1. **Dashboard** - Learning overview and next actions
2. **Roadmap** - Complete learning path visualization
3. **Focus Mode** - Distraction-free task execution
4. **Coach** - AI guidance and motivation

### Secondary Features (Configuration & Support)
1. **Settings** - Account and preference management
2. **Help** - Documentation and support
3. **Profile Management** - User data editing

## User Flow: First-Time User

### Entry → Learning (Linear Onboarding)
```
1. Landing Page
   ↓ [Get Started]
2. Registration
   ↓ [Create Account]
3. Profile Setup
   ├── Learning Goal Input
   ├── Current Level Selection
   ├── Time Availability
   └── Target Deadline (Optional)
   ↓ [Continue]
4. Learning Preferences
   ├── Content Format Preference
   ├── Language Settings
   └── Notification Preferences
   ↓ [Generate My Roadmap]
5. First Roadmap Generation
   ├── AI Processing Indicator
   ├── Roadmap Preview
   └── Customization Options
   ↓ [Start Learning]
6. Dashboard (First Visit)
   ├── Welcome Message
   ├── Current Phase Overview
   ├── First Task Highlight
   └── Coach Introduction
   ↓ [Begin First Task]
7. Focus Mode (First Task)
   ├── Task Instructions
   ├── Resource Links
   ├── Progress Indicator
   └── Completion Action
```

### Onboarding Success Criteria
- User completes profile setup (100%)
- User generates first roadmap (100%)
- User starts first task (80% target)

## User Flow: Returning User

### Entry → Continued Learning (Optimized for Speed)
```
1. Login
   ↓ [Automatic redirect]
2. Dashboard
   ├── Progress Summary
   ├── Current Task Highlight
   ├── Recent Coach Messages
   └── Quick Actions
   ↓ [Continue Learning] (Primary CTA)
3. Focus Mode
   ├── Current Task Resume
   ├── Context Restoration
   └── Progress Continuation
```

### Alternative Returning User Paths
```
Dashboard → Roadmap Overview
├── Phase Progress Review
├── Upcoming Tasks Preview
└── Milestone Celebrations

Dashboard → Coach Messages
├── Progress Feedback
├── Learning Tips
└── Motivation Boost

Dashboard → Settings (Secondary)
├── Profile Updates
├── Preference Changes
└── Account Management
```

## Page-Level Information Architecture

### Dashboard (Primary Hub)
```
Header
├── SkillMap AI Logo
├── Progress Indicator (Global)
└── User Menu (Secondary)

Main Content
├── Welcome Section
│   ├── Personalized Greeting
│   └── Current Learning Goal
├── Progress Overview
│   ├── Overall Completion %
│   ├── Current Phase Status
│   └── Streak Counter
├── Active Learning Section
│   ├── Current Task Card (Primary)
│   ├── Task Description
│   ├── Estimated Time
│   └── [Continue Learning] CTA
├── Coach Messages
│   ├── Latest Motivation
│   ├── Learning Tips
│   └── Progress Feedback
└── Quick Actions
    ├── [View Full Roadmap]
    ├── [Focus Mode]
    └── [Generate New Roadmap]

Footer (Minimal)
├── Help Link
└── Settings Link
```

### Roadmap Overview
```
Header
├── [← Back to Dashboard]
├── Roadmap Title
└── Progress: X% Complete

Main Content
├── Phase Navigation
│   ├── Phase 1: Foundation ✓
│   ├── Phase 2: Practice (Current)
│   └── Phase 3: Mastery
├── Current Phase Detail
│   ├── Phase Goal
│   ├── Task List
│   │   ├── Task 1 ✓ (Completed)
│   │   ├── Task 2 → (Active)
│   │   └── Task 3 ○ (Pending)
│   └── Phase Progress Bar
└── Actions
    ├── [Continue Current Task] (Primary)
    └── [Enter Focus Mode]
```

### Focus Mode (Distraction-Free)
```
Minimal Header
├── [← Exit Focus Mode] (Confirmation)
├── Task Title
└── Progress: Task X of Y

Full-Screen Content
├── Task Instructions
├── Learning Resources
│   ├── Video Tutorial
│   ├── Documentation Link
│   └── Practice Exercise
├── Progress Indicator
├── Timer (Optional)
└── Completion Section
    ├── Checkpoint Test
    ├── [Mark Complete] CTA
    └── [Need Help] (Coach)

Hidden Elements
├── Navigation (Collapsed)
├── Notifications (Disabled)
└── External Links (Minimized)
```

### Coach Interface
```
Header
├── [← Back to Dashboard]
├── AI Coach
└── Last Updated: X minutes ago

Main Content
├── Current Message
│   ├── Motivational Content
│   ├── Learning Tip
│   └── Progress Feedback
├── Progress Analysis
│   ├── Completion Rate
│   ├── Learning Velocity
│   └── Struggle Areas
├── Recommendations
│   ├── Next Focus Areas
│   ├── Study Schedule
│   └── Resource Suggestions
└── Actions
    ├── [Apply Recommendation]
    └── [Continue Learning]
```

## Navigation Hierarchy

### Primary Navigation (Always Visible)
1. **Dashboard** - Home base for all activities
2. **Continue Learning** - Direct path to active task
3. **Progress** - Current position indicator

### Secondary Navigation (Header Menu)
1. **Roadmap** - Full learning path view
2. **Coach** - AI guidance and feedback
3. **Settings** - Configuration options
4. **Help** - Support and documentation

### Contextual Navigation (State-Dependent)
- **Focus Mode Entry** - From dashboard or roadmap
- **Task Navigation** - Previous/Next within phase
- **Phase Navigation** - Between roadmap sections

## Information Hierarchy Rules

### Content Priority (Top to Bottom)
1. **Current Action** - What to do next
2. **Progress Context** - Where user stands
3. **Motivation** - Why this matters
4. **Support** - How to get help

### Visual Weight Distribution
- **70%** - Primary learning content
- **20%** - Progress and navigation
- **10%** - Secondary features and settings

### Cognitive Load Management
- **Maximum 3** primary actions per screen
- **Single-column** layouts for focus
- **Progressive disclosure** for complex features
- **Contextual help** instead of comprehensive documentation

## State Management Architecture

### User States
- **Anonymous** - Public pages only
- **Authenticated** - Full app access
- **Onboarding** - Limited, guided experience
- **Learning** - Task-focused interface
- **Reviewing** - Progress and roadmap views

### Content States
- **Empty** - No roadmaps created
- **Active** - Current learning in progress
- **Completed** - Phase or roadmap finished
- **Paused** - Learning temporarily stopped

### Navigation States
- **Standard** - Full navigation available
- **Focus** - Minimal navigation, learning priority
- **Onboarding** - Linear progression only
- **Mobile** - Collapsed navigation menu

This architecture prioritizes the core learning loop while providing clear paths to secondary features without overwhelming the user.