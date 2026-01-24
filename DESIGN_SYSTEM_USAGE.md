# Design System Usage Examples

## Button Styles

```jsx
// Primary Button
<button className="btn-primary">Start Next Task</button>

// Secondary Button  
<button className="btn-secondary">View Progress</button>

// Disabled Button
<button className="btn-disabled">Complete Task</button>
```

## Card Styles

```jsx
// Default Card
<div className="card">
  <h2 className="text-h2">Welcome Back</h2>
  <p className="text-body">Content goes here</p>
</div>

// Compact Card
<div className="card-compact">
  <h3 className="text-h3">Quick Info</h3>
</div>

// Minimal Card
<div className="card-minimal">
  <p className="text-caption">Subtle content</p>
</div>
```

## Typography Usage

```jsx
// Page Title
<h1 className="text-h1">SkillMap AI</h1>

// Section Header
<h2 className="text-h2">Dashboard</h2>

// Subsection Title
<h3 className="text-h3">Current Progress</h3>

// Body Text
<p className="text-body">Your learning journey continues...</p>

// Meta Information
<span className="text-caption">Last updated 2 hours ago</span>

// Subtitle
<div className="text-subtitle">Your personalized learning journey</div>
```

## Spacing Examples

```jsx
// Component Spacing (1rem/16px)
<div className="spacing-component">
  <input className="form-input" />
  <button className="btn-primary">Submit</button>
</div>

// Section Spacing (2rem/32px)
<div className="spacing-section">
  <div className="card">Section 1</div>
  <div className="card">Section 2</div>
</div>

// Page Margins
<div className="spacing-page-mobile md:spacing-page-desktop">
  Content with responsive margins
</div>
```

## Form Elements

```jsx
// Input with Label
<div className="spacing-component">
  <label className="form-label">Email Address</label>
  <input className="form-input" placeholder="your@email.com" />
</div>

// Focus State (automatic)
<input className="form-input focus:border-blue-600 focus:bg-white" />
```

## Progress Elements

```jsx
// Progress Bar
<div className="spacing-component">
  <div className="progress-bar">
    <div className="progress-fill" style={{ width: '65%' }}></div>
  </div>
</div>
```

## Layout Containers

```jsx
// Main Container (centered, mobile-first)
<div className="container-main">
  <h1 className="text-h1">Page Title</h1>
  <div className="card">Content</div>
</div>

// Content Container (wider, for dashboard)
<div className="container-content">
  <div className="spacing-section">
    <div className="card">Item 1</div>
    <div className="card">Item 2</div>
  </div>
</div>
```

## Responsive Design

```jsx
// Mobile-first approach
<div className="p-4 md:p-8">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="card">Mobile: 1 col, Desktop: 2 cols</div>
  </div>
</div>
```

## State Classes

```jsx
// Learning Mode (hides navigation)
<body className="learning-mode">
  <nav className="header-nav">Hidden in learning mode</nav>
</body>

// Auto-save Indicator
<div className="auto-save-indicator saving">
  Saving...
</div>
```