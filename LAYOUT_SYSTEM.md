# SkillMap AI - Responsive Layout System

## Breakpoints

```css
/* Mobile First Approach */
--mobile: 0px          /* 320px - 767px */
--tablet: 768px        /* 768px - 1023px */
--desktop: 1024px      /* 1024px+ */
--wide: 1440px         /* 1440px+ */
```

## Grid System

### Base Grid (12-column)
```css
--grid-columns: 12
--grid-gap: 1rem       /* 16px */
--grid-gap-mobile: 0.75rem  /* 12px */
```

### Container Widths
```css
--container-mobile: 100%
--container-tablet: 100%
--container-desktop: 1200px
--container-wide: 1400px
```

### Content Width Limits
```css
--content-max-width: 800px     /* Reading content */
--form-max-width: 480px        /* Forms and inputs */
--card-max-width: 400px        /* Task cards */
--sidebar-width: 280px         /* Desktop sidebar */
```

## Spacing System

### Base Units
```css
--space-xs: 0.25rem    /* 4px */
--space-sm: 0.5rem     /* 8px */
--space-md: 1rem       /* 16px */
--space-lg: 1.5rem     /* 24px */
--space-xl: 2rem       /* 32px */
--space-2xl: 3rem      /* 48px */
--space-3xl: 4rem      /* 64px */
```

### Component Spacing
```css
--component-padding: var(--space-md)
--component-margin: var(--space-lg)
--section-spacing: var(--space-2xl)
--page-padding: var(--space-md)
```

### Responsive Spacing
```css
/* Mobile */
--page-padding-mobile: var(--space-md)
--section-spacing-mobile: var(--space-xl)

/* Tablet */
--page-padding-tablet: var(--space-lg)
--section-spacing-tablet: var(--space-2xl)

/* Desktop */
--page-padding-desktop: var(--space-xl)
--section-spacing-desktop: var(--space-3xl)
```

## Layout Structures

### Desktop Layout (1024px+)
```
┌─────────────────────────────────────────┐
│ Header (Fixed, 64px height)             │
├─────────────┬───────────────────────────┤
│ Sidebar     │ Main Content Area         │
│ (280px)     │ (Flexible)                │
│ - Dashboard │ ┌─────────────────────────┐ │
│ - Roadmap   │ │ Content Container       │ │
│ - Coach     │ │ (Max 800px centered)    │ │
│ - Settings  │ │                         │ │
│             │ └─────────────────────────┘ │
│             │                           │
└─────────────┴───────────────────────────┘
```

### Tablet Layout (768px - 1023px)
```
┌─────────────────────────────────────────┐
│ Header (Fixed, 64px height)             │
│ ┌─────┐ Navigation Items ┌─────────────┐ │
│ │ ☰   │ Dashboard Roadmap│   Profile   │ │
│ └─────┘                  └─────────────┘ │
├─────────────────────────────────────────┤
│ Main Content Area (Full width)          │
│ ┌─────────────────────────────────────┐ │
│ │ Content Container                   │ │
│ │ (Max 800px centered)                │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

### Mobile Layout (320px - 767px)
```
┌─────────────────────────────────────────┐
│ Header (Fixed, 56px height)             │
│ SkillMap AI              ┌─────────────┐ │
│                          │   Profile   │ │
│                          └─────────────┘ │
├─────────────────────────────────────────┤
│ Main Content Area (Full width)          │
│                                         │
│ Content flows full width with           │
│ 16px horizontal padding                 │
│                                         │
├─────────────────────────────────────────┤
│ Bottom Navigation (Fixed, 64px)         │
│ ┌─────┐┌─────┐┌─────┐┌─────┐┌─────┐     │
│ │Home ││Road ││Focus││Coach││More │     │
│ └─────┘└─────┘└─────┘└─────┘└─────┘     │
└─────────────────────────────────────────┘
```

## Navigation Behavior

### Desktop Navigation (Sidebar)
```css
.sidebar {
  position: fixed;
  left: 0;
  top: 64px;
  width: 280px;
  height: calc(100vh - 64px);
  overflow-y: auto;
}

.main-content {
  margin-left: 280px;
  padding: var(--space-xl);
}
```

### Tablet Navigation (Header Tabs)
```css
.header-nav {
  display: flex;
  justify-content: center;
  gap: var(--space-lg);
  padding: var(--space-sm) 0;
}

.main-content {
  margin-left: 0;
  padding: var(--space-lg);
}
```

### Mobile Navigation (Bottom Bar)
```css
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 64px;
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.main-content {
  margin-left: 0;
  margin-bottom: 64px;
  padding: var(--space-md);
}
```

## Focus Mode Layout

### Desktop Focus Mode
```css
.focus-mode {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
}

.focus-header {
  height: 48px;
  padding: 0 var(--space-lg);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.focus-content {
  height: calc(100vh - 48px);
  max-width: 800px;
  margin: 0 auto;
  padding: var(--space-xl);
  overflow-y: auto;
}

/* Hide elements in focus mode */
.sidebar,
.bottom-nav,
.header-nav {
  display: none;
}
```

### Mobile Focus Mode
```css
.focus-mode-mobile {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
}

.focus-header-mobile {
  height: 44px;
  padding: 0 var(--space-md);
}

.focus-content-mobile {
  height: calc(100vh - 44px);
  padding: var(--space-md);
  overflow-y: auto;
}
```

## Component Layout Rules

### Card Components
```css
.card {
  border-radius: 12px;
  padding: var(--space-lg);
  margin-bottom: var(--space-lg);
  max-width: var(--card-max-width);
}

/* Mobile cards full width */
@media (max-width: 767px) {
  .card {
    max-width: 100%;
    margin-left: calc(-1 * var(--space-md));
    margin-right: calc(-1 * var(--space-md));
    border-radius: 0;
  }
}
```

### Form Layout
```css
.form-container {
  max-width: var(--form-max-width);
  margin: 0 auto;
  padding: var(--space-lg);
}

.form-group {
  margin-bottom: var(--space-lg);
}

.form-row {
  display: flex;
  gap: var(--space-md);
}

/* Stack form rows on mobile */
@media (max-width: 767px) {
  .form-row {
    flex-direction: column;
    gap: var(--space-sm);
  }
}
```

### Content Layout
```css
.content-container {
  max-width: var(--content-max-width);
  margin: 0 auto;
  padding: 0 var(--space-md);
}

.content-section {
  margin-bottom: var(--section-spacing);
}

/* Responsive content spacing */
@media (min-width: 768px) {
  .content-container {
    padding: 0 var(--space-lg);
  }
}

@media (min-width: 1024px) {
  .content-container {
    padding: 0 var(--space-xl);
  }
}
```

## Layout Utilities

### Responsive Visibility
```css
.mobile-only {
  display: block;
}

.tablet-up {
  display: none;
}

.desktop-only {
  display: none;
}

@media (min-width: 768px) {
  .mobile-only {
    display: none;
  }
  
  .tablet-up {
    display: block;
  }
}

@media (min-width: 1024px) {
  .desktop-only {
    display: block;
  }
}
```

### Responsive Grid
```css
.grid {
  display: grid;
  gap: var(--grid-gap-mobile);
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .grid {
    gap: var(--grid-gap);
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid-3 {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### Safe Areas (Mobile)
```css
.safe-area-top {
  padding-top: env(safe-area-inset-top);
}

.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}

.safe-area-left {
  padding-left: env(safe-area-inset-left);
}

.safe-area-right {
  padding-right: env(safe-area-inset-right);
}
```

## Layout Behavior Rules

### Navigation Transitions
- **Desktop**: Sidebar slides in/out (300ms ease)
- **Tablet**: Header nav fades in/out (200ms ease)
- **Mobile**: Bottom nav slides up/down (250ms ease)

### Content Reflow
- **Desktop to Tablet**: Sidebar collapses, content reflows to full width
- **Tablet to Mobile**: Header nav moves to bottom, content maintains max-width
- **Focus Mode**: All navigation hidden, content centered and maximized

### Scroll Behavior
- **Desktop**: Sidebar independent scroll, main content scroll
- **Mobile**: Single scroll area, bottom nav fixed
- **Focus Mode**: Single scroll area, minimal header fixed

This layout system ensures consistent, accessible experiences across all devices while maintaining focus on the learning content.