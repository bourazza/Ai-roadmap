import React from 'react';
import { WireframeLayout, WireframeHeader, WireframeCard, WireframeForm, WireframeProgress } from './WireframeComponents';

export function LandingWireframe() {
  return (
    <WireframeLayout showSidebar={false}>
      <WireframeHeader title="SkillMap AI" />
      <WireframeCard 
        title="Welcome Back" 
        primaryAction="Login"
      >
        <button className="btn-secondary">Register</button>
      </WireframeCard>
    </WireframeLayout>
  );
}

export function LoginWireframe() {
  return (
    <WireframeLayout showSidebar={false}>
      <WireframeHeader title="SkillMap AI" />
      <WireframeCard title="Welcome Back">
        <WireframeForm 
          fields={[
            { label: 'Email', placeholder: 'your@email.com' },
            { label: 'Password', type: 'password', placeholder: '••••••' }
          ]}
          primaryAction="Login"
        />
      </WireframeCard>
    </WireframeLayout>
  );
}

export function OnboardingWireframe() {
  return (
    <WireframeLayout showSidebar={false}>
      <WireframeHeader title="SkillMap AI" />
      <WireframeCard title="Let's Build Your Path">
        <WireframeForm 
          fields={[
            { label: 'Goal', placeholder: 'Web Development' },
            { label: 'Level', placeholder: 'Beginner' },
            { label: 'Time', placeholder: '2 hours/day' }
          ]}
          primaryAction="Generate My Roadmap"
        />
      </WireframeCard>
    </WireframeLayout>
  );
}

export function DashboardWireframe({ isMobile = false }) {
  return (
    <WireframeLayout showSidebar={!isMobile} showBottomNav={isMobile}>
      <WireframeHeader title="Welcome back, User!" action="Logout" />
      <WireframeProgress percent={45} label="Progress" />
      
      <div className="dashboard-grid">
        <WireframeCard title="📈 Current Phase">
          <p>Foundation</p>
        </WireframeCard>
        
        <WireframeCard title="🎯 Active Task">
          <p>Learn React</p>
        </WireframeCard>
      </div>
      
      <button className="btn-primary">Start Next Task</button>
    </WireframeLayout>
  );
}

export function FocusWireframe() {
  return (
    <WireframeLayout showSidebar={false} isLearningMode={true}>
      <WireframeCard title="Task: Learn React Basics">
        <p>Time: 30 minutes</p>
        <p>Task description...</p>
        <WireframeProgress percent={33} label="Progress" />
      </WireframeCard>
      <button className="btn-primary">Complete Task</button>
    </WireframeLayout>
  );
}

export function ProgressWireframe({ isMobile = false }) {
  return (
    <WireframeLayout showSidebar={!isMobile} showBottomNav={isMobile}>
      <WireframeHeader title="UX/UI Roadmap | 45%" />
      <WireframeProgress percent={45} label="Progress" />
      
      <WireframeCard title="Phase 1: Foundation">
        <div className="task-list">
          <div>☑ Task 1 ☑ Task 2 ☐ Task 3</div>
        </div>
      </WireframeCard>
      
      <WireframeCard title="Phase 2: Intermediate">
        <div className="task-list">
          <div>☐ Task 1 ☐ Task 2 ☐ Task 3</div>
        </div>
      </WireframeCard>
      
      <button className="btn-primary">Continue Learning</button>
    </WireframeLayout>
  );
}

export function SettingsWireframe({ isMobile = false }) {
  return (
    <WireframeLayout showSidebar={!isMobile} showBottomNav={isMobile}>
      <WireframeHeader title="Settings" />
      <WireframeCard title="Preferences">
        <WireframeForm 
          fields={[
            { label: 'Notifications', placeholder: 'On' },
            { label: 'Theme', placeholder: 'Light' },
            { label: 'Language', placeholder: 'English' }
          ]}
          primaryAction="Save Preferences"
        />
      </WireframeCard>
    </WireframeLayout>
  );
}