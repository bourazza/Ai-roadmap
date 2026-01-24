import React from 'react';

// Network/Connection Errors
export function NetworkError({ onRetry, onOfflineMode }) {
  return (
    <div className="error-state">
      <div className="error-icon">📡</div>
      <h2 className="error-title">Connection Lost</h2>
      <p className="error-message">
        Can't reach our servers right now. Your learning data is safe on your device.
      </p>
      <div className="error-actions">
        <button className="btn-primary" onClick={onRetry}>
          Try Again
        </button>
        <button className="btn-secondary" onClick={onOfflineMode}>
          Continue Offline
        </button>
      </div>
    </div>
  );
}

// AI Model Errors
export function AIModelError({ onFallback, onReload }) {
  return (
    <div className="error-state">
      <div className="error-icon">🤖</div>
      <h2 className="error-title">AI Model Unavailable</h2>
      <p className="error-message">
        Local AI model isn't responding. We can use basic roadmap generation instead.
      </p>
      <div className="error-actions">
        <button className="btn-primary" onClick={onFallback}>
          Use Basic Mode
        </button>
        <button className="btn-secondary" onClick={onReload}>
          Restart AI Model
        </button>
      </div>
    </div>
  );
}

// Authentication Errors
export function AuthError({ type, onLogin, onRetry }) {
  const messages = {
    expired: {
      title: "Session Expired",
      message: "Your session has timed out for security. Please sign in again.",
      icon: "🔐"
    },
    invalid: {
      title: "Sign In Required", 
      message: "You need to be signed in to access your learning roadmap.",
      icon: "👤"
    },
    failed: {
      title: "Sign In Failed",
      message: "Wrong email or password. Check your details and try again.",
      icon: "❌"
    }
  };

  const error = messages[type] || messages.invalid;

  return (
    <div className="error-state">
      <div className="error-icon">{error.icon}</div>
      <h2 className="error-title">{error.title}</h2>
      <p className="error-message">{error.message}</p>
      <div className="error-actions">
        <button className="btn-primary" onClick={onLogin}>
          Sign In
        </button>
        {type === 'failed' && (
          <button className="btn-secondary" onClick={onRetry}>
            Try Different Email
          </button>
        )}
      </div>
    </div>
  );
}

// Data Loading Errors
export function DataError({ onReload, onReset }) {
  return (
    <div className="error-state">
      <div className="error-icon">💾</div>
      <h2 className="error-title">Data Loading Failed</h2>
      <p className="error-message">
        Something went wrong loading your progress. Your data is still safe.
      </p>
      <div className="error-actions">
        <button className="btn-primary" onClick={onReload}>
          Reload Data
        </button>
        <button className="btn-secondary" onClick={onReset}>
          Start Fresh
        </button>
      </div>
    </div>
  );
}

// Roadmap Generation Errors
export function RoadmapError({ onRetry, onManual }) {
  return (
    <div className="error-state">
      <div className="error-icon">🗺️</div>
      <h2 className="error-title">Roadmap Generation Failed</h2>
      <p className="error-message">
        Couldn't create your learning roadmap. Let's try a different approach.
      </p>
      <div className="error-actions">
        <button className="btn-primary" onClick={onRetry}>
          Try Again
        </button>
        <button className="btn-secondary" onClick={onManual}>
          Browse Topics Instead
        </button>
      </div>
    </div>
  );
}

// Storage/Quota Errors
export function StorageError({ onCleanup, onExport }) {
  return (
    <div className="error-state">
      <div className="error-icon">💿</div>
      <h2 className="error-title">Storage Space Low</h2>
      <p className="error-message">
        Your device is running low on space. Free up some room to continue learning.
      </p>
      <div className="error-actions">
        <button className="btn-primary" onClick={onCleanup}>
          Clear Old Data
        </button>
        <button className="btn-secondary" onClick={onExport}>
          Export & Clean
        </button>
      </div>
    </div>
  );
}