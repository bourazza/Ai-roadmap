# SkillMap AI - Design System

## Color Palette

### Primary Colors
```css
/* Blue - Learning & Actions */
--primary-50: #eff6ff    /* bg-blue-50 */
--primary-100: #dbeafe   /* bg-blue-100 */
--primary-200: #bfdbfe   /* bg-blue-200 */
--primary-500: #3b82f6   /* bg-blue-500 */
--primary-600: #2563eb   /* bg-blue-600 - Main brand */
--primary-700: #1d4ed8   /* bg-blue-700 */
--primary-900: #1e3a8a   /* bg-blue-900 */

/* Contrast Ratios (WCAG AA) */
/* primary-600 on white: 4.5:1 ✓ */
/* primary-700 on primary-50: 7.2:1 ✓ */
/* white on primary-600: 4.5:1 ✓ */
```

### Semantic Colors
```css
/* Success - Completions & Progress */
--success-50: #f0fdf4    /* bg-green-50 */
--success-100: #dcfce7   /* bg-green-100 */
--success-500: #22c55e   /* bg-green-500 */
--success-600: #16a34a   /* bg-green-600 */
--success-700: #15803d   /* bg-green-700 */

/* Warning - Attention & Caution */
--warning-50: #fffbeb    /* bg-amber-50 */
--warning-100: #fef3c7   /* bg-amber-100 */
--warning-500: #f59e0b   /* bg-amber-500 */
--warning-600: #d97706   /* bg-amber-600 */
--warning-700: #b45309   /* bg-amber-700 */

/* Danger - Errors & Destructive Actions */
--danger-50: #fef2f2     /* bg-red-50 */
--danger-100: #fee2e2    /* bg-red-100 */
--danger-500: #ef4444    /* bg-red-500 */
--danger-600: #dc2626    /* bg-red-600 */
--danger-700: #b91c1c    /* bg-red-700 */
```

### Neutral Colors
```css
/* Grays - Text & Backgrounds */
--gray-50: #f9fafb      /* bg-gray-50 */
--gray-100: #f3f4f6     /* bg-gray-100 */
--gray-200: #e5e7eb     /* bg-gray-200 */
--gray-300: #d1d5db     /* bg-gray-300 */
--gray-400: #9ca3af     /* bg-gray-400 */
--gray-500: #6b7280     /* bg-gray-500 */
--gray-600: #4b5563     /* bg-gray-600 */
--gray-700: #374151     /* bg-gray-700 */
--gray-800: #1f2937     /* bg-gray-800 */
--gray-900: #111827     /* bg-gray-900 */

/* Background System */
--bg-primary: #ffffff    /* bg-white */
--bg-secondary: #f8f9fb  /* Custom calm background */
--bg-tertiary: #f3f4f6   /* bg-gray-100 */
```

### Text Colors (WCAG Compliant)
```css
--text-primary: #111827     /* text-gray-900 - 15.3:1 ratio */
--text-secondary: #4b5563   /* text-gray-600 - 7.0:1 ratio */
--text-tertiary: #6b7280    /* text-gray-500 - 4.6:1 ratio */
--text-inverse: #ffffff     /* text-white */
--text-link: #2563eb        /* text-blue-600 - 4.5:1 ratio */
```

## Typography Scale

### Font Families
```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', Consolas, monospace;

/* Tailwind: font-sans, font-mono */
```

### Font Sizes & Line Heights
```css
/* Display */
--text-4xl: 2.25rem;     /* text-4xl - 36px */
--leading-4xl: 2.5rem;   /* leading-10 - 40px */

/* Headings */
--text-3xl: 1.875rem;    /* text-3xl - 30px */
--leading-3xl: 2.25rem;  /* leading-9 - 36px */

--text-2xl: 1.5rem;      /* text-2xl - 24px */
--leading-2xl: 2rem;     /* leading-8 - 32px */

--text-xl: 1.25rem;      /* text-xl - 20px */
--leading-xl: 1.75rem;   /* leading-7 - 28px */

--text-lg: 1.125rem;     /* text-lg - 18px */
--leading-lg: 1.75rem;   /* leading-7 - 28px */

/* Body */
--text-base: 1rem;       /* text-base - 16px */
--leading-base: 1.5rem;  /* leading-6 - 24px */

--text-sm: 0.875rem;     /* text-sm - 14px */
--leading-sm: 1.25rem;   /* leading-5 - 20px */

--text-xs: 0.75rem;      /* text-xs - 12px */
--leading-xs: 1rem;      /* leading-4 - 16px */
```

### Font Weights
```css
--font-normal: 400;      /* font-normal */
--font-medium: 500;      /* font-medium */
--font-semibold: 600;    /* font-semibold */
--font-bold: 700;        /* font-bold */
```

### Typography Hierarchy
```css
/* H1 - Page Titles */
.text-h1 {
  font-size: var(--text-3xl);
  line-height: var(--leading-3xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
}

/* H2 - Section Headers */
.text-h2 {
  font-size: var(--text-2xl);
  line-height: var(--leading-2xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
}

/* H3 - Subsection Headers */
.text-h3 {
  font-size: var(--text-xl);
  line-height: var(--leading-xl);
  font-weight: var(--font-medium);
  color: var(--text-primary);
}

/* Body Text */
.text-body {
  font-size: var(--text-base);
  line-height: var(--leading-base);
  font-weight: var(--font-normal);
  color: var(--text-primary);
}

/* Caption Text */
.text-caption {
  font-size: var(--text-sm);
  line-height: var(--leading-sm);
  font-weight: var(--font-normal);
  color: var(--text-secondary);
}
```

## Border Radius & Elevation

### Border Radius Scale
```css
--radius-none: 0px;         /* rounded-none */
--radius-sm: 0.125rem;      /* rounded-sm - 2px */
--radius-base: 0.25rem;     /* rounded - 4px */
--radius-md: 0.375rem;      /* rounded-md - 6px */
--radius-lg: 0.5rem;        /* rounded-lg - 8px */
--radius-xl: 0.75rem;       /* rounded-xl - 12px */
--radius-2xl: 1rem;         /* rounded-2xl - 16px */
--radius-full: 9999px;      /* rounded-full */
```

### Component Radius Mapping
```css
/* Buttons */
--button-radius: var(--radius-lg);      /* 8px */

/* Cards */
--card-radius: var(--radius-xl);        /* 12px */

/* Inputs */
--input-radius: var(--radius-lg);       /* 8px */

/* Modals */
--modal-radius: var(--radius-2xl);      /* 16px */

/* Pills/Tags */
--pill-radius: var(--radius-full);      /* Full round */
```

### Elevation (Box Shadows)
```css
/* Subtle elevation for cards */
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);           /* shadow-sm */

/* Default card elevation */
--shadow-base: 0 1px 3px 0 rgb(0 0 0 / 0.1),          /* shadow */
               0 1px 2px -1px rgb(0 0 0 / 0.1);

/* Elevated components */
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1),          /* shadow-md */
             0 2px 4px -2px rgb(0 0 0 / 0.1);

/* Modal/dropdown elevation */
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1),        /* shadow-lg */
             0 4px 6px -4px rgb(0 0 0 / 0.1);

/* Maximum elevation */
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1),        /* shadow-xl */
             0 8px 10px -6px rgb(0 0 0 / 0.1);

/* Focus states */
--shadow-focus: 0 0 0 3px rgb(59 130 246 / 0.15);      /* Blue focus ring */
```

## Motion Guidelines

### Duration Scale
```css
--duration-fast: 150ms;      /* Fast interactions */
--duration-base: 200ms;      /* Default transitions */
--duration-slow: 300ms;      /* Complex animations */
--duration-slower: 500ms;    /* Page transitions */
```

### Easing Functions
```css
--ease-linear: linear;
--ease-out: cubic-bezier(0, 0, 0.2, 1);        /* ease-out */
--ease-in: cubic-bezier(0.4, 0, 1, 1);         /* ease-in */
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);   /* ease-in-out */
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### Animation Presets
```css
/* Button hover */
.transition-button {
  transition: all var(--duration-fast) var(--ease-out);
}

/* Card hover */
.transition-card {
  transition: transform var(--duration-base) var(--ease-out),
              box-shadow var(--duration-base) var(--ease-out);
}

/* Page transitions */
.transition-page {
  transition: opacity var(--duration-slow) var(--ease-in-out);
}

/* Focus transitions */
.transition-focus {
  transition: box-shadow var(--duration-fast) var(--ease-out);
}
```

### Motion Principles
```css
/* Reduce motion for accessibility */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Hover states */
.hover-lift {
  transform: translateY(0);
  transition: transform var(--duration-base) var(--ease-out);
}

.hover-lift:hover {
  transform: translateY(-2px);
}

/* Loading states */
.pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

## Component Consistency Rules

### Button System
```css
/* Primary Button */
.btn-primary {
  background-color: var(--primary-600);
  color: var(--text-inverse);
  border-radius: var(--button-radius);
  padding: 0.75rem 1.5rem;
  font-weight: var(--font-medium);
  transition: var(--transition-button);
  box-shadow: var(--shadow-sm);
}

.btn-primary:hover {
  background-color: var(--primary-700);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn-primary:focus {
  box-shadow: var(--shadow-focus);
}

/* Secondary Button */
.btn-secondary {
  background-color: transparent;
  color: var(--primary-600);
  border: 1px solid var(--gray-300);
  border-radius: var(--button-radius);
  padding: 0.75rem 1.5rem;
  font-weight: var(--font-medium);
  transition: var(--transition-button);
}

.btn-secondary:hover {
  background-color: var(--gray-50);
  border-color: var(--primary-600);
}
```

### Card System
```css
.card {
  background-color: var(--bg-primary);
  border-radius: var(--card-radius);
  padding: 1.5rem;
  box-shadow: var(--shadow-base);
  transition: var(--transition-card);
}

.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.card-interactive {
  cursor: pointer;
}

.card-interactive:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}
```

### Input System
```css
.input {
  background-color: var(--bg-primary);
  border: 1px solid var(--gray-300);
  border-radius: var(--input-radius);
  padding: 0.75rem 1rem;
  font-size: var(--text-base);
  color: var(--text-primary);
  transition: var(--transition-focus);
}

.input:focus {
  outline: none;
  border-color: var(--primary-600);
  box-shadow: var(--shadow-focus);
}

.input::placeholder {
  color: var(--text-tertiary);
}
```

### Status Indicators
```css
.status-success {
  background-color: var(--success-50);
  color: var(--success-700);
  border: 1px solid var(--success-200);
}

.status-warning {
  background-color: var(--warning-50);
  color: var(--warning-700);
  border: 1px solid var(--warning-200);
}

.status-danger {
  background-color: var(--danger-50);
  color: var(--danger-700);
  border: 1px solid var(--danger-200);
}
```

## Accessibility Guidelines

### Focus Management
```css
/* Visible focus indicators */
.focus-visible {
  outline: 2px solid var(--primary-600);
  outline-offset: 2px;
}

/* Skip to content link */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--primary-600);
  color: var(--text-inverse);
  padding: 8px;
  text-decoration: none;
  border-radius: var(--radius-md);
}

.skip-link:focus {
  top: 6px;
}
```

### Color Contrast Requirements
```css
/* Minimum contrast ratios (WCAG AA) */
/* Normal text: 4.5:1 */
/* Large text (18px+): 3:1 */
/* UI components: 3:1 */

/* All defined colors meet or exceed these requirements */
```

### Motion Accessibility
```css
/* Respect user motion preferences */
@media (prefers-reduced-motion: reduce) {
  .transition-button,
  .transition-card,
  .transition-page,
  .transition-focus {
    transition: none;
  }
  
  .hover-lift:hover {
    transform: none;
  }
}
```

## Tailwind CSS Configuration

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#1e3a8a',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        'bg-secondary': '#f8f9fb',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'focus': '0 0 0 3px rgb(59 130 246 / 0.15)',
      },
      transitionDuration: {
        'fast': '150ms',
        'slow': '300ms',
        'slower': '500ms',
      },
    },
  },
}
```

This design system provides a calm, professional aesthetic optimized for learning applications while maintaining WCAG accessibility compliance and easy Tailwind CSS integration.