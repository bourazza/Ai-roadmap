import React, { useState } from 'react';

export function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  return (
    <main className="auth-screen">
      <header className="auth-header">
        <a href="/" className="back-link">← Back to Home</a>
      </header>

      <div className="auth-container">
        <div className="auth-brand">
          <h1 className="brand-title">SkillMap AI</h1>
          <h2 className="auth-title">Welcome Back</h2>
          <p className="auth-subtitle">Continue your learning journey</p>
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
                autoComplete="current-password"
                aria-describedby={errors.password ? 'password-error' : undefined}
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
            {errors.password && (
              <div id="password-error" className="form-error" role="alert">
                ❌ {errors.password}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="btn-primary auth-submit"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Login'}
          </button>

          <button type="button" className="btn-link forgot-password">
            Forgot Password?
          </button>

          <div className="auth-divider">
            <span>or</span>
          </div>

          <button type="button" className="btn-secondary auth-alt">
            Create Account
          </button>
        </form>

        <div className="privacy-notice">
          🔒 Your data stays on your device
        </div>
      </div>
    </main>
  );
}