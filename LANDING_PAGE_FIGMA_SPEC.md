# Landing Page Layout Specification - Figma Ready

## Desktop Structure (1200px max-width)

### Section 1: Header (Fixed)
**Components:**
- Logo: "SkillMap AI" (text-xl, font-semibold, blue-600)
- Login Button: Secondary style (btn-secondary)
- Get Started Button: Primary style (btn-primary)

**Layout:**
- Height: 64px
- Padding: 0 32px
- Background: White with bottom border
- Justify: space-between

### Section 2: Hero Section
**Components:**
- H1: "Learn Any Skill in 30-Minute Chunks"
- Subtitle: "AI-powered roadmaps that break complex skills into focused, bite-sized learning tasks"
- Primary CTA: "Start Learning Free"
- Trust indicators: "✓ No distractions ✓ Your data stays local"
- Dashboard mockup card

**Layout:**
- Padding: 96px top, 64px bottom
- Max-width: 1024px centered
- Background: Gradient blue-50 to white
- Text alignment: Center

**Dashboard Mockup:**
- Width: 512px max
- Background: White
- Border-radius: 16px
- Shadow: 2xl
- Padding: 32px

### Section 3: Problem/Solution
**Components:**
- H2: "Stop Learning the Hard Way"
- 4 problem items (❌ red text)
- 4 solution items (✅ green text)

**Layout:**
- Padding: 64px vertical
- Grid: 2 columns on desktop
- Gap: 48px
- Items: flex with 12px gap

### Section 4: Feature Highlights
**Components:**
- H2: "How SkillMap AI Keeps You Focused"
- 3 feature cards with icons, titles, descriptions

**Layout:**
- Padding: 64px vertical
- Background: gray-50
- Grid: 3 columns
- Gap: 32px
- Cards: white background, 32px padding, rounded-xl, shadow-lg

### Section 5: Privacy Section
**Components:**
- H2: "Your Privacy, Guaranteed"
- 3 privacy features with icons
- "Read Privacy Policy" button

**Layout:**
- Padding: 64px vertical
- Grid: 3 columns
- Gap: 32px
- Text alignment: Center

### Section 6: Final CTA
**Components:**
- H2: "Ready to Learn Without Distractions?"
- Subtitle: "Start your personalized learning journey"
- CTA: "Get Started Free"
- Disclaimer: "No credit card required"

**Layout:**
- Padding: 64px vertical
- Background: blue-600
- Text: White
- Alignment: Center

### Section 7: Footer
**Components:**
- Logo: "SkillMap AI"
- Navigation links: About, Privacy, Help, Contact
- Copyright: "© 2024 SkillMap AI. Built for focused learning."

**Layout:**
- Padding: 48px vertical
- Background: gray-900
- Text: White/gray-400
- Alignment: Center

## Mobile Structure (375px width)

### Responsive Changes:
- Single column layout for all sections
- Reduced padding: 16px horizontal, 32px vertical
- Smaller text sizes:
  - H1: text-3xl → text-2xl
  - H2: text-3xl → text-2xl
  - Buttons: Larger touch targets (48px height)
- Feature cards: Stack vertically
- Problem/solution: Single column
- Dashboard mockup: Full width minus padding

## Exact CTA Text

### Primary CTAs:
1. **Header**: "Get Started"
2. **Hero**: "Start Learning Free"
3. **Final Section**: "Get Started Free"

### Secondary CTAs:
1. **Header**: "Login"
2. **Dashboard Mockup**: "Continue Learning"
3. **Privacy Section**: "Read Privacy Policy"

### Supporting Text:
- **Trust Indicators**: "✓ No distractions ✓ Your data stays local"
- **Disclaimer**: "No credit card required"

## Component List by Section

### Header:
- Brand logo (text)
- Navigation container
- Button group (2 buttons)

### Hero:
- Headline (H1)
- Subheadline (paragraph)
- CTA button (primary)
- Trust indicator row
- Dashboard mockup card
- Progress bar component
- Task title
- Continue button

### Problem/Solution:
- Section title (H2)
- Problem list (4 items)
- Solution list (4 items)
- Icon + text components (8 total)

### Features:
- Section title (H2)
- Feature card grid (3 cards)
- Icon components (3)
- Card titles (3)
- Card descriptions (3)

### Privacy:
- Section title (H2)
- Privacy feature grid (3 items)
- Icon components (3)
- Feature titles (3)
- Feature descriptions (3)
- Secondary button

### Final CTA:
- Section title (H2)
- Subtitle (paragraph)
- Primary button (white on blue)
- Disclaimer text

### Footer:
- Brand logo
- Navigation links (4)
- Copyright text

## Color Specifications

### Primary Colors:
- Blue-600: #2563eb (primary buttons, brand)
- Blue-50: #eff6ff (hero background)
- White: #ffffff (cards, header)
- Gray-50: #f9fafb (feature section background)
- Gray-900: #111827 (footer background)

### Text Colors:
- Gray-900: #111827 (headlines)
- Gray-600: #4b5563 (body text)
- Gray-400: #9ca3af (footer links)
- Red-600: #dc2626 (problem items)
- Green-600: #059669 (solution items)

### Interactive States:
- Hover: Blue-700 (#1d4ed8)
- Focus: Blue-100 shadow
- Disabled: Gray-300 background

This specification provides exact measurements, component lists, and styling details needed to recreate the landing page in Figma with pixel-perfect accuracy.