import React from 'react';

export function SettingsScreen() {
  const settingsSections = [
    {
      id: 'profile',
      icon: '👤',
      title: 'Profile & Learning',
      description: 'Update your learning goals and preferences',
      path: '/settings/profile'
    },
    {
      id: 'language',
      icon: '🌐',
      title: 'Language & Content',
      description: 'Choose your language and content preferences',
      path: '/settings/language'
    },
    {
      id: 'ai',
      icon: '🤖',
      title: 'AI & Performance',
      description: 'Configure local AI model and performance',
      path: '/settings/ai'
    },
    {
      id: 'privacy',
      icon: '🔒',
      title: 'Privacy & Data',
      description: 'Manage your data and privacy preferences',
      path: '/settings/privacy'
    },
    {
      id: 'account',
      icon: '⚙️',
      title: 'Account & Support',
      description: 'Account management and help resources',
      path: '/settings/account'
    }
  ];

  return (
    <main className="settings-screen">
      <header className="settings-header">
        <a href="/dashboard" className="back-link">← Back to Dashboard</a>
      </header>

      <div className="settings-container">
        <h1 className="settings-title">Settings</h1>

        <div className="settings-grid">
          {settingsSections.map(section => (
            <div key={section.id} className="settings-category">
              <div className="category-header">
                <span className="category-icon">{section.icon}</span>
                <h2 className="category-title">{section.title}</h2>
              </div>
              <p className="category-description">{section.description}</p>
              <a href={section.path} className="category-link">
                Edit {section.title} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}