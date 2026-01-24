# Authentication Screen Specifications

## Login Screen

### Form Fields
1. **Email Input**
   - Type: email
   - Placeholder: "your@email.com"
   - Required: Yes
   - Autocomplete: email
   - Validation: Real-time on blur

2. **Password Input**
   - Type: password (toggleable)
   - Placeholder: None (security best practice)
   - Required: Yes
   - Autocomplete: current-password
   - Show/hide toggle: 👁️ icon

### Button Placement
- **Primary CTA**: "Login" (full width, bottom of form)
- **Secondary**: "Forgot Password?" (link style, center aligned)
- **Tertiary**: "Create Account" (full width, below divider)

### Error States
```
Email Validation:
- Empty: "Please enter your email address"
- Invalid format: "Please enter a valid email address"

Password Validation:
- Empty: "Please enter your password"
- Wrong credentials: "Email or password is incorrect"

Account Not Found:
- "No account found with this email. Create account?"
```

### Microcopy
- **Headline**: "Welcome Back"
- **Subheadline**: "Continue your learning journey"
- **Privacy**: "🔒 Your data stays on your device"
- **Divider**: "or"

## Signup Screen

### Form Fields
1. **Email Input**
   - Type: email
   - Placeholder: "your@email.com"
   - Required: Yes
   - Autocomplete: email
   - Validation: Real-time on blur

2. **Password Input**
   - Type: password (toggleable)
   - Placeholder: None
   - Required: Yes
   - Autocomplete: new-password
   - Show/hide toggle: 👁️ icon
   - Real-time validation feedback

### Button Placement
- **Primary CTA**: "Create Account" (full width, bottom of form)
- **Secondary**: "Sign In Instead" (full width, below divider)

### Error States
```
Email Validation:
- Empty: "Please enter your email address"
- Invalid format: "Please enter a valid email address"
- Already exists: "Account already exists. Sign in instead?"

Password Validation:
- Real-time feedback: "❌ At least 8 characters" / "✅ At least 8 characters"
- Empty on submit: "Please create a password"
- Too short: "Password must be at least 8 characters"
```

### Microcopy
- **Headline**: "Start Learning"
- **Subheadline**: "Create your free account in 30 seconds"
- **Privacy Agreement**: "By creating an account, you agree to our Privacy Policy. We don't share your data."
- **Privacy Notice**: "🔒 No tracking • Local AI • Your privacy"
- **Divider**: "or"

## Layout Specifications

### Container
- Max-width: 400px
- Centered horizontally
- Vertical centering on desktop
- Background: #f8f9fb

### Form Card
- Background: White
- Border-radius: 16px
- Padding: 32px
- Shadow: 0 4px 20px rgba(0, 0, 0, 0.08)
- Border: 1px solid #f1f5f9

### Input Fields
- Height: 44px minimum (touch target)
- Padding: 12px 16px
- Border-radius: 8px
- Font-size: 16px (prevents zoom on iOS)
- Border: 1px solid #e5e7eb
- Background: #fafafa
- Focus: Blue border + shadow

### Buttons
- Primary: Blue (#2563eb), white text, 44px height
- Secondary: Gray (#6b7280), white text, 44px height
- Link: Blue text, no background, underline on hover

### Error States
- Input border: Red (#dc2626)
- Input background: Light red (#fef2f2)
- Error text: Red (#dc2626), 14px font
- Icons: ⚠️ for validation, ❌ for errors, ✅ for success

### Success States
- Password validation: Green text (#059669)
- Success icon: ✅
- Input border remains default (no green border)

## Accessibility Features

### Keyboard Navigation
- Tab order: Email → Password → Toggle → Submit → Links
- Focus indicators: 2px blue outline
- Skip links for screen readers

### Screen Reader Support
- Form labels properly associated
- Error messages with aria-live regions
- Password toggle with aria-label
- Form validation with aria-invalid
- Required fields marked with aria-required

### ARIA Labels
```html
aria-label="Show password" / "Hide password"
aria-describedby="email-error password-requirements"
aria-invalid="true" / "false"
aria-live="polite" / "assertive"
role="alert" for error messages
```

## Mobile Optimizations

### Responsive Design
- Single column layout
- Reduced padding on mobile (16px)
- Larger touch targets (44px minimum)
- Font-size 16px to prevent zoom

### Input Types
- Email: inputmode="email", autocapitalize="none"
- Password: autocomplete attributes for password managers
- Proper keyboard types for mobile

## Loading States

### Button States
- Disabled appearance during submission
- Loading spinner in button
- Text changes: "Login" → "Signing in..."
- Text changes: "Create Account" → "Creating account..."

### Form States
- Inputs disabled during submission
- Visual feedback for processing
- Error handling for network issues

## Privacy & Trust Elements

### Security Indicators
- 🔒 icons for privacy messaging
- "Your data stays on your device" messaging
- "No tracking" emphasis on signup
- Privacy Policy link in signup flow

### Trust Building
- Clear, honest error messages
- No dark patterns or hidden requirements
- Transparent data handling
- Local processing emphasis

This specification provides exact implementation details for both authentication screens with complete error handling, accessibility, and user experience considerations.