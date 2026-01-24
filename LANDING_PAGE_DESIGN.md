# SkillMap AI - Landing Page Design

## Page Structure & Copy

### Header (Fixed)
```
┌─────────────────────────────────────────────────────────────┐
│ [SkillMap AI Logo]                    [Login] [Get Started] │
└─────────────────────────────────────────────────────────────┘
```

### Hero Section (Above the fold)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│              Learn Any Skill in 30-Minute Chunks           │
│                                                             │
│        AI-powered roadmaps that break complex skills       │
│           into focused, bite-sized learning tasks          │
│                                                             │
│                    [Start Learning Free]                   │
│                                                             │
│              ✓ No distractions  ✓ Your data stays local    │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │                                                     │ │
│    │  [Screenshot: Clean dashboard showing current       │ │
│    │   task "Learn React Basics" with progress bar      │ │
│    │   and "Continue Learning" button]                  │ │
│    │                                                     │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Copy Details:**
- **Headline**: "Learn Any Skill in 30-Minute Chunks"
- **Subheadline**: "AI-powered roadmaps that break complex skills into focused, bite-sized learning tasks"
- **CTA**: "Start Learning Free"
- **Trust indicators**: "✓ No distractions ✓ Your data stays local"

### Problem/Solution Section
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    Stop Learning the Hard Way              │
│                                                             │
│  ❌ Overwhelmed by endless tutorials                        │
│  ❌ Lost in complex learning paths                          │
│  ❌ Distracted by notifications and ads                     │
│  ❌ Worried about data privacy                              │
│                                                             │
│                            ↓                               │
│                                                             │
│  ✅ Clear 30-45 minute focused tasks                       │
│  ✅ AI-generated personalized roadmaps                     │
│  ✅ Distraction-free learning environment                  │
│  ✅ Everything runs locally on your device                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Feature Highlights (3-column)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│           How SkillMap AI Keeps You Focused                │
│                                                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │    🎯       │  │    🤖       │  │    🔒       │        │
│  │             │  │             │  │             │        │
│  │ Smart       │  │ AI Coach    │  │ Private     │        │
│  │ Roadmaps    │  │             │  │ by Design   │        │
│  │             │  │ Personalized│  │             │        │
│  │ Break any   │  │ guidance    │  │ Your data   │        │
│  │ skill into  │  │ and         │  │ never       │        │
│  │ focused     │  │ motivation  │  │ leaves your │        │
│  │ 30-minute   │  │ when you    │  │ device.     │        │
│  │ tasks       │  │ need it     │  │ No tracking.│        │
│  │             │  │             │  │ No ads.     │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Social Proof (Optional - if available)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│              "Finally, a learning app that                 │
│               actually helps me focus"                     │
│                                                             │
│                    - Sarah, Software Developer             │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Privacy Reassurance Section
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                  Your Privacy, Guaranteed                  │
│                                                             │
│    🔒 Local AI Processing                                  │
│    Your learning data never leaves your device             │
│                                                             │
│    🚫 No Tracking                                          │
│    We don't collect personal data or browsing habits       │
│                                                             │
│    📱 Offline Capable                                      │
│    Core features work without internet connection          │
│                                                             │
│                   [Read Privacy Policy]                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Final CTA Section
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│              Ready to Learn Without Distractions?          │
│                                                             │
│           Start your personalized learning journey         │
│                                                             │
│                    [Get Started Free]                      │
│                                                             │
│                  No credit card required                   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Footer (Minimal)
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│ SkillMap AI                                                │
│                                                             │
│ [About] [Privacy] [Help] [Contact]                         │
│                                                             │
│ © 2024 SkillMap AI. Built for focused learning.           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Wireframe Layout Specifications

### Visual Hierarchy
```
1. Hero Headline (H1) - 3xl, semibold, primary color
2. Hero Subheadline (H2) - xl, normal, secondary text
3. Primary CTA - Large button, primary color, prominent
4. Section Headers (H2) - 2xl, semibold, primary text
5. Feature Text - base, normal, secondary text
6. Trust Indicators - sm, medium, success color
```

### Spacing & Layout
```css
/* Container */
max-width: 1200px
margin: 0 auto
padding: 0 2rem

/* Sections */
padding-top: 4rem
padding-bottom: 4rem

/* Hero Section */
padding-top: 6rem
padding-bottom: 6rem
text-align: center

/* Feature Cards */
display: grid
grid-template-columns: repeat(3, 1fr)
gap: 2rem

/* Mobile Responsive */
@media (max-width: 768px) {
  grid-template-columns: 1fr
  padding: 0 1rem
}
```

### Color Usage
```css
/* Headlines */
color: var(--text-primary)

/* Subheadlines */
color: var(--text-secondary)

/* Primary CTA */
background: var(--primary-600)
color: var(--text-inverse)

/* Trust Indicators */
color: var(--success-600)

/* Feature Icons */
color: var(--primary-500)
```

## Copy Strategy

### Value Proposition (5-second test)
**Primary Message**: "Learn Any Skill in 30-Minute Chunks"
- **Clear benefit**: Time-boxed learning
- **Broad appeal**: "Any Skill"
- **Specific promise**: "30-Minute Chunks"

### Key Messaging Pillars
1. **Focus**: "Distraction-free learning environment"
2. **Structure**: "AI-powered roadmaps"
3. **Privacy**: "Your data stays local"
4. **Efficiency**: "30-45 minute focused tasks"

### Emotional Triggers
- **Frustration relief**: "Stop Learning the Hard Way"
- **Achievement**: "Ready to Learn Without Distractions?"
- **Control**: "Your Privacy, Guaranteed"
- **Progress**: "Personalized learning journey"

### Trust Building Elements
- **No commitment**: "No credit card required"
- **Transparency**: "Read Privacy Policy"
- **Specificity**: "30-45 minute tasks"
- **Local processing**: "Everything runs locally"

## Conversion Optimization

### CTA Strategy
- **Primary CTA**: "Start Learning Free" (appears 2x)
- **Secondary CTA**: "Get Started Free" (final section)
- **Supporting CTA**: "Login" (for returning users)

### Friction Reduction
- **No forms** on landing page
- **Clear value** before asking for commitment
- **Privacy concerns** addressed upfront
- **Free tier** emphasized

### Mobile Considerations
```
• Single column layout
• Larger touch targets (44px minimum)
• Simplified navigation
• Condensed copy for smaller screens
• Thumb-friendly CTA placement
```

### Performance Requirements
- **Load time**: Under 2 seconds
- **Core Web Vitals**: Green scores
- **Image optimization**: WebP format, lazy loading
- **Minimal JavaScript**: Focus on content first

This landing page design prioritizes clarity, addresses privacy concerns, and creates a clear path to sign-up while emphasizing the core value propositions of focus, structure, and local AI processing.