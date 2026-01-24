import React from 'react';

export function WireframeLayout({ children, showSidebar = true, showBottomNav = false, isLearningMode = false }) {
  return (
    <div className={`wireframe-layout ${isLearningMode ? 'learning-mode' : ''}`}>
      {!isLearningMode && showSidebar && (
        <aside className="wireframe-sidebar">
          <div className="sidebar-item">📊 Dashboard</div>
          <div className="sidebar-item">🎯 Focus Mode</div>
          <div className="sidebar-item">📈 Progress</div>
          <div className="sidebar-item">⚙️ Settings</div>
        </aside>
      )}
      
      <main className="wireframe-main">
        {children}
      </main>
      
      {!isLearningMode && showBottomNav && (
        <nav className="wireframe-bottom-nav">
          <div className="nav-item">📊</div>
          <div className="nav-item">🎯</div>
          <div className="nav-item">📈</div>
          <div className="nav-item">👤</div>
        </nav>
      )}
    </div>
  );
}

export function WireframeHeader({ title, action }) {
  return (
    <header className="wireframe-header">
      <h1>{title}</h1>
      {action && <button className="header-action">{action}</button>}
    </header>
  );
}

export function WireframeCard({ title, children, primaryAction }) {
  return (
    <div className="wireframe-card">
      {title && <h2>{title}</h2>}
      <div className="card-content">{children}</div>
      {primaryAction && <button className="btn-primary">{primaryAction}</button>}
    </div>
  );
}

export function WireframeForm({ fields, primaryAction }) {
  return (
    <form className="wireframe-form">
      {fields.map((field, i) => (
        <div key={i} className="form-field">
          <label>{field.label}</label>
          <input type={field.type || 'text'} placeholder={field.placeholder} />
        </div>
      ))}
      <button type="submit" className="btn-primary">{primaryAction}</button>
    </form>
  );
}

export function WireframeProgress({ percent, label }) {
  return (
    <div className="wireframe-progress">
      <div className="progress-label">{label} {percent}%</div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
}