import React, { useState, useEffect } from 'react';
import OnboardingStep1 from './OnboardingStep1';
import OnboardingStep2 from './OnboardingStep2';
import OnboardingStep3 from './OnboardingStep3';
import './onboarding.css';

export function OnboardingFlow({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({});

  // Auto-save progress
  useEffect(() => {
    localStorage.setItem('onboarding_progress', JSON.stringify({
      currentStep,
      data: formData,
      timestamp: Date.now()
    }));
  }, [currentStep, formData]);

  // Resume from saved progress
  useEffect(() => {
    const saved = localStorage.getItem('onboarding_progress');
    if (saved) {
      const { currentStep: savedStep, data, timestamp } = JSON.parse(saved);
      // Resume if less than 7 days old
      if (Date.now() - timestamp < 7 * 24 * 60 * 60 * 1000) {
        setCurrentStep(savedStep);
        setFormData(data);
      }
    }
  }, []);

  const handleNext = (stepData) => {
    setFormData(stepData);
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete onboarding
      localStorage.removeItem('onboarding_progress');
      onComplete(stepData);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaveExit = () => {
    // Data is already auto-saved
    window.location.href = '/';
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <OnboardingStep1
            onNext={handleNext}
            onSaveExit={handleSaveExit}
          />
        );
      case 2:
        return (
          <OnboardingStep2
            data={formData}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 3:
        return (
          <OnboardingStep3
            data={formData}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      default:
        return null;
    }
  };

  return renderStep();
}