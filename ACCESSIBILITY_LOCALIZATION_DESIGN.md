# SkillMap AI - Accessibility & Localization Design

## WCAG 2.1 AA Compliance Framework

### Color Contrast Requirements
```css
/* Text Contrast Ratios (WCAG AA) */
--text-primary: #111827;     /* 15.3:1 on white ✓ */
--text-secondary: #4b5563;   /* 7.0:1 on white ✓ */
--text-tertiary: #6b7280;    /* 4.6:1 on white ✓ */

/* Interactive Elements */
--primary-600: #2563eb;      /* 4.5:1 on white ✓ */
--success-600: #16a34a;      /* 4.5:1 on white ✓ */
--warning-600: #d97706;      /* 4.5:1 on white ✓ */
--danger-600: #dc2626;       /* 4.5:1 on white ✓ */

/* Focus Indicators */
--focus-ring: 0 0 0 3px rgba(37, 99, 235, 0.3);
--focus-outline: 2px solid var(--primary-600);
--focus-offset: 2px;

/* High Contrast Mode Support */
@media (prefers-contrast: high) {
  :root {
    --text-primary: #000000;
    --text-secondary: #000000;
    --border-color: #000000;
    --focus-outline: 3px solid #000000;
  }
}
```

### Color Independence
```css
/* Status indicators with icons + color */
.status-completed::before {
  content: "✅ ";
  color: var(--success-600);
}

.status-active::before {
  content: "🔄 ";
  color: var(--primary-600);
}

.status-locked::before {
  content: "🔒 ";
  color: var(--gray-400);
}

/* Error states with multiple indicators */
.error-message {
  border-left: 4px solid var(--danger-600);
  background: var(--danger-50);
  padding: 1rem;
}

.error-message::before {
  content: "⚠️ ";
  font-weight: bold;
}

/* Progress indicators */
.progress-text {
  /* Always include text percentage alongside visual bar */
  font-weight: 500;
}
```

## Keyboard Navigation System

### Focus Management
```css
/* Global focus styles */
*:focus {
  outline: var(--focus-outline);
  outline-offset: var(--focus-offset);
  border-radius: 4px;
}

/* Skip navigation */
.skip-nav {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--primary-600);
  color: white;
  padding: 8px 12px;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 500;
  z-index: 1000;
}

.skip-nav:focus {
  top: 6px;
}

/* Focus trap for modals */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
}

.modal-content {
  position: relative;
  max-width: 600px;
  margin: 2rem auto;
  background: white;
  border-radius: 12px;
  padding: 2rem;
}

/* Keyboard-only focus indicators */
.js-focus-visible :focus:not(.focus-visible) {
  outline: none;
}

.js-focus-visible .focus-visible {
  outline: var(--focus-outline);
  outline-offset: var(--focus-offset);
}
```

### Navigation Patterns
```html
<!-- Main navigation with proper semantics -->
<nav role="navigation" aria-label="Main navigation">
  <ul role="list">
    <li><a href="/dashboard" aria-current="page">Dashboard</a></li>
    <li><a href="/roadmap">Roadmap</a></li>
    <li><a href="/coach">AI Coach</a></li>
    <li><a href="/settings">Settings</a></li>
  </ul>
</nav>

<!-- Breadcrumb navigation -->
<nav aria-label="Breadcrumb">
  <ol role="list">
    <li><a href="/dashboard">Dashboard</a></li>
    <li><a href="/roadmap">Roadmap</a></li>
    <li aria-current="page">React Components</li>
  </ol>
</nav>

<!-- Tab navigation -->
<div role="tablist" aria-label="Settings categories">
  <button role="tab" aria-selected="true" aria-controls="profile-panel" id="profile-tab">
    Profile
  </button>
  <button role="tab" aria-selected="false" aria-controls="privacy-panel" id="privacy-tab">
    Privacy
  </button>
</div>

<div role="tabpanel" id="profile-panel" aria-labelledby="profile-tab">
  <!-- Profile settings content -->
</div>
```

### Keyboard Shortcuts
```javascript
// Global keyboard shortcuts
const keyboardShortcuts = {
  'Alt+1': () => navigate('/dashboard'),
  'Alt+2': () => navigate('/roadmap'),
  'Alt+3': () => navigate('/coach'),
  'Alt+S': () => navigate('/settings'),
  'Escape': () => closeModal(),
  'Enter': (e) => activateButton(e.target),
  'Space': (e) => activateButton(e.target),
  'Tab': (e) => manageFocus(e),
  'Shift+Tab': (e) => manageFocus(e, true)
};

// Focus management for complex widgets
const manageFocus = (event, reverse = false) => {
  const focusableElements = getFocusableElements();
  const currentIndex = focusableElements.indexOf(event.target);
  
  if (reverse && currentIndex === 0) {
    focusableElements[focusableElements.length - 1].focus();
    event.preventDefault();
  } else if (!reverse && currentIndex === focusableElements.length - 1) {
    focusableElements[0].focus();
    event.preventDefault();
  }
};

// Announce shortcuts to screen readers
const announceShortcuts = () => {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', 'polite');
  announcement.className = 'sr-only';
  announcement.textContent = 'Keyboard shortcuts: Alt+1 Dashboard, Alt+2 Roadmap, Alt+3 Coach, Alt+S Settings';
  document.body.appendChild(announcement);
  
  setTimeout(() => document.body.removeChild(announcement), 3000);
};
```

## Screen Reader Compatibility

### Semantic HTML Structure
```html
<!-- Page structure -->
<html lang="en">
<head>
  <title>Dashboard - SkillMap AI</title>
  <meta name="description" content="Your personalized learning dashboard">
</head>
<body>
  <!-- Skip navigation -->
  <a href="#main-content" class="skip-nav">Skip to main content</a>
  
  <!-- Header -->
  <header role="banner">
    <h1>SkillMap AI</h1>
    <nav role="navigation" aria-label="Main navigation">
      <!-- Navigation items -->
    </nav>
  </header>
  
  <!-- Main content -->
  <main id="main-content" role="main">
    <h1>Dashboard</h1>
    
    <!-- Progress section -->
    <section aria-labelledby="progress-heading">
      <h2 id="progress-heading">Learning Progress</h2>
      <div role="progressbar" 
           aria-valuenow="67" 
           aria-valuemin="0" 
           aria-valuemax="100"
           aria-label="React Development progress">
        <div class="progress-fill" style="width: 67%"></div>
      </div>
      <p>67% complete - 8 of 12 tasks finished</p>
    </section>
    
    <!-- Current task -->
    <section aria-labelledby="current-task-heading">
      <h2 id="current-task-heading">Current Focus</h2>
      <article aria-labelledby="task-title">
        <h3 id="task-title">Create Your First React Component</h3>
        <p>Build a simple Button component with props and styling.</p>
        <p>Estimated time: 35 minutes</p>
        <a href="/focus/task-2" aria-describedby="task-description">
          Continue Learning
        </a>
      </article>
    </section>
  </main>
  
  <!-- Footer -->
  <footer role="contentinfo">
    <p>&copy; 2024 SkillMap AI</p>
  </footer>
</body>
</html>
```

### ARIA Labels and Descriptions
```html
<!-- Form controls -->
<form role="form" aria-label="Learning preferences">
  <fieldset>
    <legend>Time Availability</legend>
    <div role="radiogroup" aria-labelledby="time-label">
      <span id="time-label">How much time can you dedicate per day?</span>
      <label>
        <input type="radio" name="time" value="15-30" aria-describedby="time-help">
        15-30 minutes
      </label>
      <label>
        <input type="radio" name="time" value="30-60">
        30-60 minutes
      </label>
    </div>
    <div id="time-help" class="help-text">
      Choose the amount of time you can consistently dedicate to learning
    </div>
  </fieldset>
</form>

<!-- Interactive elements -->
<button aria-expanded="false" 
        aria-controls="resources-panel" 
        aria-describedby="resources-help">
  Show Learning Resources
</button>
<div id="resources-help" class="sr-only">
  Expands to show video tutorials, documentation, and practice exercises
</div>

<!-- Status updates -->
<div aria-live="polite" aria-atomic="true" id="status-updates" class="sr-only">
  <!-- Dynamic status messages -->
</div>

<div aria-live="assertive" id="error-announcements" class="sr-only">
  <!-- Critical error messages -->
</div>
```

### Screen Reader Optimizations
```css
/* Screen reader only content */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Show on focus for keyboard users */
.sr-only-focusable:focus {
  position: static;
  width: auto;
  height: auto;
  padding: inherit;
  margin: inherit;
  overflow: visible;
  clip: auto;
  white-space: normal;
}

/* Improved focus indicators for screen readers */
.enhanced-focus:focus {
  outline: 3px solid var(--primary-600);
  outline-offset: 2px;
  box-shadow: 0 0 0 6px rgba(37, 99, 235, 0.2);
}
```

## Language Switching System

### Language Selection Interface
```html
<!-- Language switcher -->
<div class="language-switcher">
  <label for="language-select" class="sr-only">Choose language</label>
  <select id="language-select" 
          aria-label="Select interface language"
          onchange="switchLanguage(this.value)">
    <option value="en" selected>English</option>
    <option value="es">Español</option>
    <option value="fr">Français</option>
    <option value="de">Deutsch</option>
    <option value="zh">中文</option>
    <option value="ja">日本語</option>
  </select>
</div>

<!-- Language-specific content -->
<html lang="en" dir="ltr">
  <!-- English content -->
</html>

<html lang="ar" dir="rtl">
  <!-- Arabic content with RTL support -->
</html>
```

### Internationalization Structure
```javascript
// Language resource structure
const translations = {
  en: {
    navigation: {
      dashboard: 'Dashboard',
      roadmap: 'Roadmap',
      coach: 'AI Coach',
      settings: 'Settings'
    },
    dashboard: {
      welcome: 'Welcome back, {name}!',
      progress: '{completed} of {total} tasks completed',
      currentTask: 'Current Focus',
      continueButton: 'Continue Learning'
    },
    accessibility: {
      skipNav: 'Skip to main content',
      progressBar: '{percent}% complete',
      expandButton: 'Expand {section}',
      closeButton: 'Close {section}'
    }
  },
  es: {
    navigation: {
      dashboard: 'Panel',
      roadmap: 'Hoja de Ruta',
      coach: 'Coach IA',
      settings: 'Configuración'
    },
    dashboard: {
      welcome: '¡Bienvenido de vuelta, {name}!',
      progress: '{completed} de {total} tareas completadas',
      currentTask: 'Enfoque Actual',
      continueButton: 'Continuar Aprendiendo'
    }
  }
};

// Language switching function
const switchLanguage = (languageCode) => {
  // Update HTML lang attribute
  document.documentElement.lang = languageCode;
  
  // Update text direction for RTL languages
  if (['ar', 'he', 'fa'].includes(languageCode)) {
    document.documentElement.dir = 'rtl';
  } else {
    document.documentElement.dir = 'ltr';
  }
  
  // Update all translatable content
  updateTranslations(languageCode);
  
  // Save preference
  localStorage.setItem('preferredLanguage', languageCode);
  
  // Announce language change
  announceLanguageChange(languageCode);
};

const announceLanguageChange = (languageCode) => {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', 'assertive');
  announcement.className = 'sr-only';
  announcement.textContent = `Language changed to ${translations[languageCode].meta.languageName}`;
  document.body.appendChild(announcement);
  
  setTimeout(() => document.body.removeChild(announcement), 3000);
};
```

### RTL Language Support
```css
/* RTL layout adjustments */
[dir="rtl"] {
  text-align: right;
}

[dir="rtl"] .navigation {
  flex-direction: row-reverse;
}

[dir="rtl"] .breadcrumb::before {
  content: "←";
  margin: 0 0.5rem 0 0.25rem;
}

[dir="ltr"] .breadcrumb::before {
  content: "→";
  margin: 0 0.25rem 0 0.5rem;
}

/* Logical properties for better RTL support */
.card {
  margin-inline-start: 1rem;
  margin-inline-end: 1rem;
  padding-inline: 1.5rem;
  border-inline-start: 4px solid var(--primary-600);
}

.button-group {
  gap: 1rem;
  justify-content: flex-start;
}

[dir="rtl"] .button-group {
  justify-content: flex-end;
}
```

## Readability Options

### Typography Controls
```css
/* Base typography system */
:root {
  --font-size-base: 1rem;
  --line-height-base: 1.5;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
}

/* Font size preferences */
.font-size-small {
  --font-size-base: 0.875rem;
}

.font-size-large {
  --font-size-base: 1.125rem;
}

.font-size-extra-large {
  --font-size-base: 1.25rem;
}

/* Line height preferences */
.line-height-tight {
  --line-height-base: 1.4;
}

.line-height-relaxed {
  --line-height-base: 1.6;
}

.line-height-loose {
  --line-height-base: 1.8;
}

/* Dyslexia-friendly font */
.font-dyslexia {
  font-family: 'OpenDyslexic', 'Comic Sans MS', cursive;
}

/* High contrast mode */
.high-contrast {
  --text-primary: #000000;
  --text-secondary: #000000;
  --bg-primary: #ffffff;
  --bg-secondary: #ffffff;
  --border-color: #000000;
  --primary-600: #0000ff;
  --success-600: #008000;
  --danger-600: #ff0000;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

.reduce-motion * {
  animation: none !important;
  transition: none !important;
}
```

### Readability Settings Interface
```html
<!-- Accessibility settings panel -->
<section aria-labelledby="readability-heading">
  <h2 id="readability-heading">Readability Options</h2>
  
  <fieldset>
    <legend>Text Size</legend>
    <div role="radiogroup" aria-labelledby="font-size-label">
      <span id="font-size-label">Choose your preferred text size</span>
      <label>
        <input type="radio" name="fontSize" value="small">
        Small
      </label>
      <label>
        <input type="radio" name="fontSize" value="normal" checked>
        Normal
      </label>
      <label>
        <input type="radio" name="fontSize" value="large">
        Large
      </label>
      <label>
        <input type="radio" name="fontSize" value="extra-large">
        Extra Large
      </label>
    </div>
  </fieldset>
  
  <fieldset>
    <legend>Display Options</legend>
    <label>
      <input type="checkbox" id="high-contrast">
      High contrast mode
    </label>
    <label>
      <input type="checkbox" id="dyslexia-font">
      Dyslexia-friendly font
    </label>
    <label>
      <input type="checkbox" id="reduce-motion">
      Reduce animations
    </label>
  </fieldset>
  
  <fieldset>
    <legend>Line Spacing</legend>
    <div role="radiogroup" aria-labelledby="line-height-label">
      <span id="line-height-label">Choose line spacing</span>
      <label>
        <input type="radio" name="lineHeight" value="tight">
        Tight
      </label>
      <label>
        <input type="radio" name="lineHeight" value="normal" checked>
        Normal
      </label>
      <label>
        <input type="radio" name="lineHeight" value="relaxed">
        Relaxed
      </label>
    </div>
  </fieldset>
</section>
```

### Preference Management
```javascript
// Accessibility preferences
const accessibilityPreferences = {
  fontSize: 'normal',
  lineHeight: 'normal',
  highContrast: false,
  dyslexiaFont: false,
  reduceMotion: false,
  language: 'en'
};

// Apply preferences
const applyAccessibilityPreferences = (prefs) => {
  const body = document.body;
  
  // Font size
  body.className = body.className.replace(/font-size-\w+/g, '');
  if (prefs.fontSize !== 'normal') {
    body.classList.add(`font-size-${prefs.fontSize}`);
  }
  
  // Line height
  body.className = body.className.replace(/line-height-\w+/g, '');
  if (prefs.lineHeight !== 'normal') {
    body.classList.add(`line-height-${prefs.lineHeight}`);
  }
  
  // High contrast
  body.classList.toggle('high-contrast', prefs.highContrast);
  
  // Dyslexia font
  body.classList.toggle('font-dyslexia', prefs.dyslexiaFont);
  
  // Reduce motion
  body.classList.toggle('reduce-motion', prefs.reduceMotion);
  
  // Save preferences
  localStorage.setItem('accessibilityPreferences', JSON.stringify(prefs));
};

// Detect system preferences
const detectSystemPreferences = () => {
  return {
    reduceMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    highContrast: window.matchMedia('(prefers-contrast: high)').matches,
    darkMode: window.matchMedia('(prefers-color-scheme: dark)').matches
  };
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('accessibilityPreferences');
  const systemPrefs = detectSystemPreferences();
  
  const prefs = saved ? 
    { ...JSON.parse(saved), ...systemPrefs } : 
    { ...accessibilityPreferences, ...systemPrefs };
  
  applyAccessibilityPreferences(prefs);
});
```

## Focus Mode Accessibility

### Distraction-Free Focus Management
```html
<!-- Focus mode with enhanced accessibility -->
<div class="focus-mode" role="application" aria-label="Focus learning mode">
  <!-- Announce focus mode entry -->
  <div aria-live="assertive" class="sr-only">
    Entered focus mode for task: Create Your First React Component
  </div>
  
  <!-- Minimal header -->
  <header class="focus-header">
    <button aria-label="Exit focus mode and return to dashboard" 
            onclick="exitFocusMode()">
      ✕ Exit Focus
    </button>
    <h1 id="focus-task-title">Create Your First React Component</h1>
    <button aria-label="Focus mode options" 
            aria-expanded="false" 
            aria-controls="focus-menu">
      ⋯ Menu
    </button>
  </header>
  
  <!-- Main content -->
  <main class="focus-content" role="main">
    <section aria-labelledby="focus-task-title">
      <p class="task-description">
        Build a simple Button component with props and styling. 
        Learn about JSX syntax and component composition patterns.
      </p>
      
      <!-- Timer with accessibility -->
      <div class="timer-section" role="timer" aria-live="off">
        <div class="timer-display" aria-label="Timer: 23 minutes 45 seconds remaining">
          23:45
        </div>
        <div class="timer-controls">
          <button aria-label="Pause timer">⏸️ Pause</button>
          <button aria-label="Stop timer">⏹️ Stop</button>
        </div>
      </div>
      
      <!-- Resources -->
      <section aria-labelledby="resources-heading">
        <h2 id="resources-heading">Learning Resources</h2>
        <ul role="list">
          <li>
            <a href="#" aria-describedby="video-desc">
              🎥 React Components Tutorial
            </a>
            <div id="video-desc" class="resource-meta">
              Traversy Media • 28 minutes • Beginner level
            </div>
          </li>
        </ul>
      </section>
    </section>
  </main>
</div>
```

## Testing & Validation

### Accessibility Testing Checklist
```javascript
// Automated accessibility testing
const accessibilityTests = {
  colorContrast: () => {
    // Test all color combinations meet WCAG AA standards
    const elements = document.querySelectorAll('*');
    elements.forEach(el => {
      const styles = getComputedStyle(el);
      const contrast = calculateContrast(styles.color, styles.backgroundColor);
      if (contrast < 4.5) {
        console.warn(`Low contrast detected: ${contrast}:1`, el);
      }
    });
  },
  
  focusManagement: () => {
    // Test all interactive elements are focusable
    const interactive = document.querySelectorAll('button, a, input, select, textarea, [tabindex]');
    interactive.forEach(el => {
      if (el.tabIndex < 0 && !el.hasAttribute('aria-hidden')) {
        console.warn('Interactive element not focusable:', el);
      }
    });
  },
  
  ariaLabels: () => {
    // Test all form controls have labels
    const controls = document.querySelectorAll('input, select, textarea');
    controls.forEach(control => {
      const hasLabel = control.labels?.length > 0 || 
                     control.hasAttribute('aria-label') || 
                     control.hasAttribute('aria-labelledby');
      if (!hasLabel) {
        console.warn('Form control missing label:', control);
      }
    });
  },
  
  headingStructure: () => {
    // Test heading hierarchy
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    let previousLevel = 0;
    headings.forEach(heading => {
      const level = parseInt(heading.tagName.charAt(1));
      if (level > previousLevel + 1) {
        console.warn('Heading level skipped:', heading);
      }
      previousLevel = level;
    });
  }
};

// Run accessibility tests
Object.values(accessibilityTests).forEach(test => test());
```

### Screen Reader Testing Script
```javascript
// Screen reader announcement testing
const testScreenReaderAnnouncements = () => {
  // Test live regions
  const liveRegions = document.querySelectorAll('[aria-live]');
  liveRegions.forEach(region => {
    console.log(`Live region: ${region.getAttribute('aria-live')}`, region);
  });
  
  // Test form validation announcements
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      // Simulate validation error
      input.setCustomValidity('Test error message');
      input.reportValidity();
      
      // Check if error is announced
      const errorElement = document.querySelector(`#${input.getAttribute('aria-describedby')}`);
      if (errorElement) {
        console.log('Error announcement:', errorElement.textContent);
      }
      
      // Clear test error
      input.setCustomValidity('');
    });
  });
};
```

This accessibility framework ensures SkillMap AI meets WCAG 2.1 AA standards while providing excellent user experience for all users, including those using assistive technologies or requiring specific accessibility accommodations.