import React from 'react';

export function Navigation({ currentRoute, onNavigate, isMobile = false }) {
  const navItems = [
    { label: 'Dashboard', route: '/dashboard', icon: '📊' },
    { label: isMobile ? 'Focus' : 'Focus Mode', route: '/focus', icon: '🎯' },
    { label: 'Progress', route: '/progress', icon: '📈' },
    { label: isMobile ? 'Profile' : 'Settings', route: isMobile ? '/profile' : '/settings', icon: '⚙️' }
  ];

  if (isMobile) {
    return (
      <nav className="mobile-nav">
        {navItems.map(item => (
          <button
            key={item.route}
            className={`nav-item ${currentRoute === item.route ? 'active' : ''}`}
            onClick={() => onNavigate(item.route)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    );
  }

  return (
    <aside className="desktop-sidebar">
      <div className="sidebar-header">
        <h2>SkillMap AI</h2>
      </div>
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.route}
            className={`nav-item ${currentRoute === item.route ? 'active' : ''}`}
            onClick={() => onNavigate(item.route)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}