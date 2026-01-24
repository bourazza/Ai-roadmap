import React from 'react';

// Button Components
export function PrimaryButton({ children, onClick, disabled = false }) {
  return (
    <button 
      className={disabled ? 'btn-disabled' : 'btn-primary'}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, onClick }) {
  return (
    <button className="btn-secondary" onClick={onClick}>
      {children}
    </button>
  );
}

// Card Components
export function Card({ children, variant = 'default' }) {
  const cardClass = {
    default: 'card',
    compact: 'card-compact',
    minimal: 'card-minimal'
  }[variant];
  
  return <div className={cardClass}>{children}</div>;
}

// Typography Components
export function H1({ children }) {
  return <h1 className="text-h1">{children}</h1>;
}

export function H2({ children }) {
  return <h2 className="text-h2">{children}</h2>;
}

export function H3({ children }) {
  return <h3 className="text-h3">{children}</h3>;
}

export function Body({ children }) {
  return <p className="text-body">{children}</p>;
}

export function Caption({ children }) {
  return <span className="text-caption">{children}</span>;
}

export function Subtitle({ children }) {
  return <div className="text-subtitle">{children}</div>;
}

// Form Components
export function FormInput({ label, ...props }) {
  return (
    <div className="spacing-component">
      {label && <label className="form-label">{label}</label>}
      <input className="form-input" {...props} />
    </div>
  );
}

// Progress Component
export function ProgressBar({ percent, label }) {
  return (
    <div className="spacing-component">
      {label && (
        <div className="flex justify-between items-center">
          <Caption>{label}</Caption>
          <Caption>{percent}%</Caption>
        </div>
      )}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
}

// Layout Components
export function Container({ children, variant = 'main' }) {
  const containerClass = variant === 'main' ? 'container-main' : 'container-content';
  return <div className={containerClass}>{children}</div>;
}

// Example Usage Component
export function DesignSystemDemo() {
  return (
    <Container>
      <H1>SkillMap AI</H1>
      <Subtitle>Your personalized learning journey starts here</Subtitle>
      
      <Card>
        <H2>Welcome Back</H2>
        <Body>Ready to continue your learning journey?</Body>
        
        <div className="spacing-section">
          <FormInput label="Email" placeholder="your@email.com" />
          <FormInput label="Password" type="password" placeholder="••••••" />
        </div>
        
        <div className="spacing-component">
          <PrimaryButton>Sign In</PrimaryButton>
          <SecondaryButton>Register</SecondaryButton>
        </div>
      </Card>
      
      <Card variant="compact">
        <H3>Progress Overview</H3>
        <ProgressBar percent={65} label="Overall Progress" />
        <Caption>Keep up the great work!</Caption>
      </Card>
    </Container>
  );
}