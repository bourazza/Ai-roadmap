import React, { useState } from 'react';
import { 
  LandingWireframe, 
  LoginWireframe, 
  OnboardingWireframe, 
  DashboardWireframe, 
  FocusWireframe, 
  ProgressWireframe, 
  SettingsWireframe 
} from './WireframeScreens';

export function WireframeDemo() {
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [isMobile, setIsMobile] = useState(false);

  const screens = {
    landing: <LandingWireframe />,
    login: <LoginWireframe />,
    onboarding: <OnboardingWireframe />,
    dashboard: <DashboardWireframe isMobile={isMobile} />,
    focus: <FocusWireframe />,
    progress: <ProgressWireframe isMobile={isMobile} />,
    settings: <SettingsWireframe isMobile={isMobile} />
  };

  return (
    <div className="wireframe-demo">
      <div className="demo-controls">
        <select value={currentScreen} onChange={(e) => setCurrentScreen(e.target.value)}>
          <option value="landing">Landing</option>
          <option value="login">Login</option>
          <option value="onboarding">Onboarding</option>
          <option value="dashboard">Dashboard</option>
          <option value="focus">Focus</option>
          <option value="progress">Progress</option>
          <option value="settings">Settings</option>
        </select>
        
        <label>
          <input 
            type="checkbox" 
            checked={isMobile} 
            onChange={(e) => setIsMobile(e.target.checked)} 
          />
          Mobile View
        </label>
      </div>
      
      <div className={`demo-viewport ${isMobile ? 'mobile' : 'desktop'}`}>
        {screens[currentScreen]}
      </div>
    </div>
  );
}