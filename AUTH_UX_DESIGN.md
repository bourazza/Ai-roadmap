# SkillMap AI - Authentication UX Design

## Login Screen

### Layout Structure
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    [← Back to Home]                        │
│                                                             │
│                      SkillMap AI                           │
│                   Welcome Back                             │
│                                                             │
│              Continue your learning journey                │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │                                                     │ │
│    │  Email                                              │ │
│    │  ┌─────────────────────────────────────────────────┐ │ │
│    │  │ your@email.com                                  │ │ │
│    │  └─────────────────────────────────────────────────┘ │ │
│    │                                                     │ │
│    │  Password                                           │ │
│    │  ┌─────────────────────────────────────────────────┐ │ │
│    │  │ ••••••••••••••••                    [👁]        │ │ │
│    │  └─────────────────────────────────────────────────┘ │ │
│    │                                                     │ │
│    │                  [Login]                           │ │
│    │                                                     │ │
│    │              [Forgot Password?]                    │ │
│    │                                                     │ │
│    │  ────────────── or ──────────────                  │ │
│    │                                                     │ │
│    │              [Create Account]                      │ │
│    │                                                     │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│           🔒 Your data stays on your device                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Copy & Microcopy
```
Headline: "Welcome Back"
Subheadline: "Continue your learning journey"

Form Labels:
- "Email"
- "Password"

Buttons:
- Primary: "Login"
- Secondary: "Create Account"
- Tertiary: "Forgot Password?"

Privacy Microcopy:
"🔒 Your data stays on your device"

Placeholders:
- Email: "your@email.com"
- Password: (no placeholder - security best practice)
```

### Error States
```
┌─────────────────────────────────────────────────────────────┐
│  Email                                                      │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ invalid-email                                           │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ⚠️ Please enter a valid email address                     │
│                                                             │
│  Password                                                   │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ wrongpassword                           [👁]            │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ❌ Email or password is incorrect                         │
│                                                             │
│                    [Login]                                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Signup Screen

### Layout Structure
```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│                    [← Back to Home]                        │
│                                                             │
│                      SkillMap AI                           │
│                   Start Learning                           │
│                                                             │
│              Create your free account in 30 seconds        │
│                                                             │
│    ┌─────────────────────────────────────────────────────┐ │
│    │                                                     │ │
│    │  Email                                              │ │
│    │  ┌─────────────────────────────────────────────────┐ │ │
│    │  │ your@email.com                                  │ │ │
│    │  └─────────────────────────────────────────────────┘ │ │
│    │                                                     │ │
│    │  Password                                           │ │
│    │  ┌─────────────────────────────────────────────────┐ │ │
│    │  │ ••••••••••••••••                    [👁]        │ │ │
│    │  └─────────────────────────────────────────────────┘ │ │
│    │  ✅ At least 8 characters                          │ │
│    │                                                     │ │
│    │              [Create Account]                      │ │
│    │                                                     │ │
│    │  By creating an account, you agree to our          │ │
│    │  [Privacy Policy]. We don't share your data.       │ │
│    │                                                     │ │
│    │  ────────────── or ──────────────                  │ │
│    │                                                     │ │
│    │              [Sign In Instead]                     │ │
│    │                                                     │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│           🔒 No tracking • Local AI • Your privacy        │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Password Feedback States
```
┌─────────────────────────────────────────────────────────────┐
│  Password                                                   │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ mypass                              [👁]                │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ❌ At least 8 characters                                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  Password                                                   │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │ mypassword123                       [👁]                │ │
│  └─────────────────────────────────────────────────────────┘ │
│  ✅ At least 8 characters                                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Copy & Microcopy
```
Headline: "Start Learning"
Subheadline: "Create your free account in 30 seconds"

Form Labels:
- "Email"
- "Password"

Buttons:
- Primary: "Create Account"
- Secondary: "Sign In Instead"

Privacy Microcopy:
"By creating an account, you agree to our [Privacy Policy]. We don't share your data."
"🔒 No tracking • Local AI • Your privacy"

Password Requirements:
"At least 8 characters" (only requirement shown)
```

## Error States & Validation

### Email Validation
```html
<!-- Valid State -->
<div class="form-group">
  <label for="email">Email</label>
  <input 
    type="email" 
    id="email" 
    class="input valid"
    value="user@example.com"
    aria-describedby="email-success"
  >
  <div id="email-success" class="feedback success" aria-live="polite">
    ✅ Email looks good
  </div>
</div>

<!-- Invalid State -->
<div class="form-group">
  <label for="email">Email</label>
  <input 
    type="email" 
    id="email" 
    class="input error"
    value="invalid-email"
    aria-describedby="email-error"
    aria-invalid="true"
  >
  <div id="email-error" class="feedback error" aria-live="polite">
    ⚠️ Please enter a valid email address
  </div>
</div>
```

### Password Validation
```html
<!-- Weak Password -->
<div class="form-group">
  <label for="password">Password</label>
  <div class="input-wrapper">
    <input 
      type="password" 
      id="password" 
      class="input"
      value="123"
      aria-describedby="password-requirements"
    >
    <button type="button" class="password-toggle" aria-label="Show password">
      👁️
    </button>
  </div>
  <div id="password-requirements" class="feedback error" aria-live="polite">
    ❌ At least 8 characters
  </div>
</div>

<!-- Strong Password -->
<div class="form-group">
  <label for="password">Password</label>
  <div class="input-wrapper">
    <input 
      type="password" 
      id="password" 
      class="input valid"
      value="mypassword123"
      aria-describedby="password-requirements"
    >
    <button type="button" class="password-toggle" aria-label="Hide password">
      👁️
    </button>
  </div>
  <div id="password-requirements" class="feedback success" aria-live="polite">
    ✅ At least 8 characters
  </div>
</div>
```

### Login Error States
```html
<!-- Invalid Credentials -->
<div class="form-group">
  <label for="password">Password</label>
  <input 
    type="password" 
    id="password" 
    class="input error"
    aria-describedby="login-error"
    aria-invalid="true"
  >
  <div id="login-error" class="feedback error" aria-live="assertive">
    ❌ Email or password is incorrect
  </div>
</div>

<!-- Account Not Found -->
<div class="form-group">
  <label for="email">Email</label>
  <input 
    type="email" 
    id="email" 
    class="input error"
    value="notfound@example.com"
    aria-describedby="account-error"
    aria-invalid="true"
  >
  <div id="account-error" class="feedback error" aria-live="assertive">
    ❌ No account found with this email. <a href="/signup">Create account?</a>
  </div>
</div>
```

## Accessibility Implementation

### Semantic HTML Structure
```html
<main role="main" aria-labelledby="auth-title">
  <header>
    <a href="/" aria-label="Back to home">← Back to Home</a>
  </header>
  
  <section class="auth-container">
    <h1 id="auth-title">Welcome Back</h1>
    <p class="subtitle">Continue your learning journey</p>
    
    <form novalidate aria-label="Login form">
      <fieldset>
        <legend class="sr-only">Login credentials</legend>
        
        <!-- Form fields here -->
        
      </fieldset>
    </form>
  </section>
</main>
```

### Keyboard Navigation
```css
/* Focus management */
.input:focus,
.button:focus {
  outline: 2px solid var(--primary-600);
  outline-offset: 2px;
}

/* Skip link for screen readers */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--primary-600);
  color: white;
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
}

.skip-link:focus {
  top: 6px;
}
```

### Screen Reader Support
```html
<!-- Form labels and descriptions -->
<label for="email" class="required">
  Email
  <span class="sr-only">(required)</span>
</label>

<input 
  type="email" 
  id="email" 
  required
  aria-describedby="email-help email-error"
  autocomplete="email"
>

<div id="email-help" class="help-text">
  We'll use this to sign you in
</div>

<!-- Live regions for dynamic feedback -->
<div aria-live="polite" aria-atomic="true" class="sr-only" id="form-status">
  <!-- Dynamic status updates -->
</div>
```

## Trust-Building Elements

### Privacy Messaging
```
Login Page:
"🔒 Your data stays on your device"

Signup Page:
"🔒 No tracking • Local AI • Your privacy"
"By creating an account, you agree to our [Privacy Policy]. We don't share your data."
```

### Security Indicators
```html
<!-- Password visibility toggle -->
<button 
  type="button" 
  class="password-toggle"
  aria-label="Toggle password visibility"
  aria-pressed="false"
>
  <span aria-hidden="true">👁️</span>
</button>

<!-- Secure connection indicator -->
<div class="security-badge">
  🔒 Secure connection
</div>
```

### Progressive Enhancement
```html
<!-- No-JS fallback -->
<noscript>
  <div class="notice">
    This form works best with JavaScript enabled, but will function without it.
  </div>
</noscript>

<!-- Enhanced with JS -->
<div class="js-enhanced" style="display: none;">
  <!-- Real-time validation feedback -->
</div>
```

## Form Validation Rules

### Email Validation
- **Required**: Yes
- **Format**: Valid email format
- **Real-time**: On blur
- **Error message**: "Please enter a valid email address"

### Password Validation (Signup)
- **Required**: Yes
- **Minimum length**: 8 characters
- **Real-time**: On input
- **Success message**: "At least 8 characters ✅"
- **Error message**: "At least 8 characters ❌"

### Login Validation
- **Server-side**: Check credentials
- **Error handling**: Generic "Email or password is incorrect"
- **Rate limiting**: Prevent brute force attacks
- **Account recovery**: Link to password reset

## Mobile Considerations

### Touch-Friendly Design
```css
/* Minimum touch target size */
.button, .input {
  min-height: 44px;
  min-width: 44px;
}

/* Larger text for mobile */
@media (max-width: 768px) {
  .input {
    font-size: 16px; /* Prevents zoom on iOS */
  }
}
```

### Keyboard Optimization
```html
<!-- Optimized input types -->
<input 
  type="email" 
  inputmode="email"
  autocomplete="email"
  autocapitalize="none"
  autocorrect="off"
>

<input 
  type="password"
  autocomplete="current-password"
>
```

This authentication UX design prioritizes speed, trust, and accessibility while maintaining security best practices and clear error communication.