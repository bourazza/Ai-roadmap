# SkillMap AI - Settings Interface Design

## Settings Navigation Structure

### Main Settings Page
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [← Back to Dashboard]                                      │
│                                                             │
│                        Settings                             │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  👤 Profile & Learning                                  │ │
│  │     Update your learning goals and preferences          │ │
│  │     [Edit Profile →]                                   │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  🌐 Language & Content                                  │ │
│  │     Choose your language and content preferences        │ │
│  │     [Language Settings →]                              │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  🤖 AI & Performance                                    │ │
│  │     Configure local AI model and performance            │ │
│  │     [AI Settings →]                                    │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  🔒 Privacy & Data                                      │ │
│  │     Manage your data and privacy preferences            │ │
│  │     [Privacy Settings →]                               │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  ⚙️ Account & Support                                   │ │
│  │     Account management and help resources               │ │
│  │     [Account Settings →]                               │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Profile & Learning Settings

### Profile Edit Page
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [← Back to Settings]                                       │
│                                                             │
│                   Profile & Learning                       │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Learning Goal                                          │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │ React Development                                   │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  │  Current Level                                          │ │
│  │  ○ Beginner  ●  Some Experience  ○ Intermediate  ○ Advanced │ │
│  │                                                         │ │
│  │  Time Available Per Day                                 │ │
│  │  ○ 15-30 min  ● 30-60 min  ○ 1-2 hours  ○ 2+ hours   │ │
│  │                                                         │ │
│  │  Learning Schedule                                      │ │
│  │  [✓] Mon [✓] Tue [✓] Wed [✓] Thu [✓] Fri [ ] Sat [ ] Sun │ │
│  │                                                         │ │
│  │  Target Deadline (Optional)                             │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │ 3 months                                            │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Background Information (Optional)                      │ │
│  │                                                         │ │
│  │  Professional Background                                │ │
│  │  ● Career Changer  ○ Student  ○ Professional  ○ Other │ │
│  │                                                         │ │
│  │  Education Level                                        │ │
│  │  ● Bachelor's  ○ High School  ○ Master's  ○ Self-taught │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│                    [Save Changes]                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Language & Content Settings

### Language Preferences Page
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [← Back to Settings]                                       │
│                                                             │
│                   Language & Content                       │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Primary Language                                       │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │ English ▼                                           │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  │  Secondary Language (Optional)                          │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │ None ▼                                              │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  │  ℹ️ Secondary language used only for technical terms   │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Content Preferences                                    │ │
│  │                                                         │ │
│  │  Preferred Learning Format                              │ │
│  │  ● Mixed Content  ○ Video Focus  ○ Text Focus         │ │
│  │                                                         │ │
│  │  Technical Documentation                                │ │
│  │  ● Beginner-friendly  ○ Technical docs comfortable    │ │
│  │                                                         │ │
│  │  Resource Quality                                       │ │
│  │  ● High quality only  ○ Include community content     │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│                    [Save Changes]                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## AI & Performance Settings

### AI Configuration Page
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [← Back to Settings]                                       │
│                                                             │
│                    AI & Performance                        │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  🤖 Local AI Model                                      │ │
│  │                                                         │ │
│  │  AI Processing                                          │ │
│  │  ● Local AI (Recommended)  ○ Fallback Mode Only       │ │
│  │                                                         │ │
│  │  ℹ️ Local AI provides personalized roadmaps using     │ │
│  │     your device's processing power                      │ │
│  │                                                         │ │
│  │  Model Status: ✅ Ready                                │ │
│  │  Last Updated: 2 days ago                              │ │
│  │                                                         │ │
│  │  [🔄 Check for Updates]                                │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Performance Settings                                   │ │
│  │                                                         │ │
│  │  Processing Speed                                       │ │
│  │  ○ Fast (More CPU)  ● Balanced  ○ Efficient (Less CPU) │ │
│  │                                                         │ │
│  │  Background Processing                                  │ │
│  │  ● Enabled  ○ Disabled                                │ │
│  │                                                         │ │
│  │  ℹ️ Pre-generates content when device is idle         │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Coach Settings                                         │ │
│  │                                                         │ │
│  │  AI Coach Frequency                                     │ │
│  │  ○ Minimal  ● Normal  ○ Frequent                      │ │
│  │                                                         │ │
│  │  Coach Message Types                                    │ │
│  │  [✓] Progress encouragement                            │ │
│  │  [✓] Learning tips                                     │ │
│  │  [✓] Struggle detection                                │ │
│  │  [ ] Milestone celebrations                            │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│                    [Save Changes]                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Privacy & Data Settings

### Privacy Controls Page
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [← Back to Settings]                                       │
│                                                             │
│                     Privacy & Data                         │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  🔒 Data Storage                                        │ │
│  │                                                         │ │
│  │  All your learning data stays on your device           │ │
│  │                                                         │ │
│  │  Local Storage Usage: 45 MB                            │ │
│  │  • Learning progress: 12 MB                            │ │
│  │  • AI model cache: 28 MB                               │ │
│  │  • User preferences: 5 MB                              │ │
│  │                                                         │ │
│  │  [🗑️ Clear Cache] [📤 Export Data]                    │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Analytics & Tracking                                   │ │
│  │                                                         │ │
│  │  Usage Analytics                                        │ │
│  │  ○ Enabled  ● Disabled                                │ │
│  │                                                         │ │
│  │  ℹ️ Anonymous usage data to improve the app            │ │
│  │                                                         │ │
│  │  Crash Reports                                          │ │
│  │  ● Enabled  ○ Disabled                                │ │
│  │                                                         │ │
│  │  ℹ️ Helps us fix bugs (no personal data included)     │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Data Management                                        │ │
│  │                                                         │ │
│  │  Backup & Sync                                          │ │
│  │  ● Local Only  ○ Cloud Backup (Coming Soon)           │ │
│  │                                                         │ │
│  │  Data Retention                                         │ │
│  │  ● Keep Forever  ○ Auto-delete after 1 year          │ │
│  │                                                         │ │
│  │  [📋 View Privacy Policy]                              │ │
│  │  [📄 Download My Data]                                 │ │
│  │  [🗑️ Delete All Data]                                  │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│                    [Save Changes]                          │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Account & Support Settings

### Account Management Page
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  [← Back to Settings]                                       │
│                                                             │
│                   Account & Support                        │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Account Information                                    │ │
│  │                                                         │ │
│  │  Email: sarah@example.com                               │ │
│  │  Member since: March 2024                               │ │
│  │  Account type: Free                                     │ │
│  │                                                         │ │
│  │  [✏️ Change Email] [🔑 Change Password]                │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Notifications                                          │ │
│  │                                                         │ │
│  │  Learning Reminders                                     │ │
│  │  ● Enabled  ○ Disabled                                │ │
│  │                                                         │ │
│  │  Reminder Time: 7:00 PM                                │ │
│  │                                                         │ │
│  │  Weekly Progress Summary                                │ │
│  │  ● Enabled  ○ Disabled                                │ │
│  │                                                         │ │
│  │  Achievement Notifications                              │ │
│  │  ● Enabled  ○ Disabled                                │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Help & Support                                         │ │
│  │                                                         │ │
│  │  [📚 Getting Started Guide]                            │ │
│  │  [❓ Frequently Asked Questions]                       │ │
│  │  [💬 Contact Support]                                  │ │
│  │  [🐛 Report a Bug]                                     │ │
│  │                                                         │ │
│  │  App Version: 1.2.0                                    │ │
│  │  [🔄 Check for Updates]                                │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│                    [Save Changes]                          │
│                                                             │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │  Danger Zone                                            │ │
│  │                                                         │ │
│  │  [🗑️ Delete Account]                                   │ │
│  │                                                         │ │
│  │  ⚠️ This will permanently delete all your data         │ │
│  │                                                         │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Visual Design System

### Settings Card Styling
```css
/* Settings category cards */
.settings-category {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  border: 1px solid var(--gray-200);
  transition: all 0.2s ease;
}

.settings-category:hover {
  border-color: var(--primary-300);
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.1);
}

/* Category headers */
.category-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.category-icon {
  font-size: 1.5rem;
}

.category-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
}

.category-description {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 1rem;
}

/* Form elements */
.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.form-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--gray-300);
  border-radius: 8px;
  font-size: 1rem;
}

.form-input:focus {
  outline: none;
  border-color: var(--primary-600);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

/* Radio button groups */
.radio-group {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.radio-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.radio-input {
  width: 16px;
  height: 16px;
}

/* Checkbox groups */
.checkbox-group {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.checkbox-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.checkbox-input {
  width: 16px;
  height: 16px;
}
```

### Status Indicators
```css
/* Status badges */
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
}

.status-ready {
  background: var(--success-100);
  color: var(--success-700);
}

.status-updating {
  background: var(--warning-100);
  color: var(--warning-700);
}

.status-error {
  background: var(--danger-100);
  color: var(--danger-700);
}

/* Info messages */
.info-message {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.75rem;
  background: var(--primary-50);
  border: 1px solid var(--primary-200);
  border-radius: 6px;
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-top: 0.5rem;
}

.info-icon {
  color: var(--primary-600);
  margin-top: 0.125rem;
}
```

### Danger Zone Styling
```css
.danger-zone {
  background: var(--danger-50);
  border: 1px solid var(--danger-200);
  border-radius: 8px;
  padding: 1rem;
  margin-top: 2rem;
}

.danger-zone h3 {
  color: var(--danger-700);
  margin-bottom: 0.5rem;
}

.danger-button {
  background: var(--danger-600);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
}

.danger-button:hover {
  background: var(--danger-700);
}

.danger-warning {
  font-size: 0.875rem;
  color: var(--danger-600);
  margin-top: 0.5rem;
}
```

## Mobile Responsive Design

### Mobile Layout Adaptations
```css
@media (max-width: 768px) {
  /* Stack radio buttons vertically */
  .radio-group {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  /* Full-width form inputs */
  .form-input,
  .form-select {
    width: 100%;
  }
  
  /* Simplified category cards */
  .settings-category {
    padding: 1rem;
  }
  
  /* Stack action buttons */
  .button-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .button-group button {
    width: 100%;
  }
}
```

## Accessibility Features

### Screen Reader Support
```html
<!-- Settings navigation -->
<nav aria-label="Settings navigation">
  <ul role="list">
    <li>
      <a href="/settings/profile" aria-describedby="profile-desc">
        Profile & Learning
      </a>
      <div id="profile-desc" class="sr-only">
        Update your learning goals and preferences
      </div>
    </li>
  </ul>
</nav>

<!-- Form sections -->
<fieldset>
  <legend>Content Preferences</legend>
  <div class="radio-group" role="radiogroup" aria-labelledby="format-label">
    <span id="format-label">Preferred Learning Format</span>
    <!-- Radio options -->
  </div>
</fieldset>

<!-- Status announcements -->
<div aria-live="polite" aria-atomic="true" class="sr-only">
  Settings saved successfully
</div>
```

### Keyboard Navigation
```css
/* Focus indicators */
.settings-category:focus-within,
.form-input:focus,
.radio-option:focus-within,
.checkbox-option:focus-within {
  outline: 2px solid var(--primary-600);
  outline-offset: 2px;
}

/* Skip navigation */
.skip-to-content {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--primary-600);
  color: white;
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
}

.skip-to-content:focus {
  top: 6px;
}
```

## State Management & Validation

### Form Validation
```javascript
// Settings validation rules
const validationRules = {
  learningGoal: {
    required: true,
    minLength: 3,
    maxLength: 100
  },
  timePerDay: {
    required: true,
    options: ['15-30', '30-60', '1-2', '2+']
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  }
};

// Real-time validation
const validateField = (field, value) => {
  const rules = validationRules[field];
  if (!rules) return { valid: true };
  
  if (rules.required && !value) {
    return { valid: false, message: 'This field is required' };
  }
  
  if (rules.minLength && value.length < rules.minLength) {
    return { valid: false, message: `Minimum ${rules.minLength} characters` };
  }
  
  if (rules.pattern && !rules.pattern.test(value)) {
    return { valid: false, message: 'Invalid format' };
  }
  
  return { valid: true };
};
```

### Settings Persistence
```javascript
// Auto-save settings changes
const saveSettings = async (category, settings) => {
  try {
    // Save to local storage
    localStorage.setItem(`settings_${category}`, JSON.stringify(settings));
    
    // Show success message
    showNotification('Settings saved successfully', 'success');
    
    // Apply changes immediately
    applySettings(category, settings);
    
  } catch (error) {
    showNotification('Failed to save settings', 'error');
  }
};

// Load settings on page load
const loadSettings = (category) => {
  try {
    const saved = localStorage.getItem(`settings_${category}`);
    return saved ? JSON.parse(saved) : getDefaultSettings(category);
  } catch (error) {
    return getDefaultSettings(category);
  }
};
```

This settings interface provides comprehensive control over user preferences while maintaining a clean, organized structure that respects user privacy and emphasizes local data control.