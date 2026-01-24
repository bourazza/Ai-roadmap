import React, { useState, useEffect } from 'react';

export function SignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [passwordValid, setPasswordValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setPasswordValid(password.length >= 8);
  }, [password]);

  return (
    <main className="auth-screen">
      <header className="auth-header">
        <a href="/" className="back-link">← Back to Home</a>
      </header>

      <div className="auth-container">
        <div className="auth-brand">
          <h1 className="brand-title">SkillMap AI</h1>
          <h2 className="auth-title">Start Learning</h2>
          <p className="auth-subtitle">Create your free account in 30 seconds</p>
        </div>

        <form className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              aria-describedby={errors.email ? 'email-error' : undefined}
              aria-invalid={errors.email ? 'true' : 'false'}
            />
            {errors.email && (
              <div id="email-error" className="form-error" role="alert">
                ⚠️ {errors.email}
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                className={`form-input ${errors.password ? 'error' : ''}`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                aria-describedby="password-requirements"
                aria-invalid={errors.password ? 'true' : 'false'}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                👁️
              </button>
            </div>
            <div 
              id="password-requirements" 
              className={`password-feedback ${passwordValid ? 'success' : 'error'}`}
              aria-live="polite"
            >
              {passwordValid ? '✅' : '❌'} At least 8 characters
            </div>
            {errors.password && (
              <div className="form-error" role="alert">
                ❌ {errors.password}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn-primary auth-submit"
            disabled={isLoading}
          >
            {isLoading ? 'Creating account...' : 'Create Account'}
          </button>

          <div className="privacy-agreement">
            By creating an account, you agree to our{' '}
            <a href="/privacy" className="privacy-link">Privacy Policy</a>.{' '}
            We don't share your data.
          </div>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <button type="button" className="btn-secondary auth-alt">
            Sign In Instead
          </button>
        </form>

        <div className="privacy-notice">
          🔒 No tracking • Local AI • Your privacy
        </div>
      </div>
    </main>
  );
}