import React from 'react';

// Header Component
export function LandingHeader() {
  return (
    <header className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="text-xl font-semibold text-blue-600">SkillMap AI</div>
        <div className="flex items-center gap-4">
          <button className="btn-secondary">Login</button>
          <button className="btn-primary">Get Started</button>
        </div>
      </div>
    </header>
  );
}

// Hero Section
export function HeroSection() {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Learn Any Skill in 30-Minute Chunks
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          AI-powered roadmaps that break complex skills into focused, bite-sized learning tasks
        </p>
        <button className="btn-primary text-lg px-8 py-4 mb-8">
          Start Learning Free
        </button>
        <div className="flex items-center justify-center gap-8 text-sm text-green-600 mb-12">
          <span className="flex items-center gap-2">
            ✓ No distractions
          </span>
          <span className="flex items-center gap-2">
            ✓ Your data stays local
          </span>
        </div>
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl mx-auto">
          <div className="text-left">
            <div className="text-sm text-gray-500 mb-2">Current Task</div>
            <h3 className="text-lg font-semibold mb-4">Learn React Basics</h3>
            <div className="bg-gray-200 rounded-full h-2 mb-4">
              <div className="bg-blue-600 h-2 rounded-full w-2/3"></div>
            </div>
            <button className="btn-primary w-full">Continue Learning</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// Problem/Solution Section
export function ProblemSolutionSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">
          Stop Learning the Hard Way
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <span className="text-xl">❌</span>
              <span>Overwhelmed by endless tutorials</span>
            </div>
            <div className="flex items-center gap-3 text-red-600">
              <span className="text-xl">❌</span>
              <span>Lost in complex learning paths</span>
            </div>
            <div className="flex items-center gap-3 text-red-600">
              <span className="text-xl">❌</span>
              <span>Distracted by notifications and ads</span>
            </div>
            <div className="flex items-center gap-3 text-red-600">
              <span className="text-xl">❌</span>
              <span>Worried about data privacy</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-green-600">
              <span className="text-xl">✅</span>
              <span>Clear 30-45 minute focused tasks</span>
            </div>
            <div className="flex items-center gap-3 text-green-600">
              <span className="text-xl">✅</span>
              <span>AI-generated personalized roadmaps</span>
            </div>
            <div className="flex items-center gap-3 text-green-600">
              <span className="text-xl">✅</span>
              <span>Distraction-free learning environment</span>
            </div>
            <div className="flex items-center gap-3 text-green-600">
              <span className="text-xl">✅</span>
              <span>Everything runs locally on your device</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Feature Highlights Section
export function FeatureHighlights() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          How SkillMap AI Keeps You Focused
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-8 text-center shadow-lg">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-4">Smart Roadmaps</h3>
            <p className="text-gray-600">
              Break any skill into focused 30-minute tasks
            </p>
          </div>
          <div className="bg-white rounded-xl p-8 text-center shadow-lg">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-4">AI Coach</h3>
            <p className="text-gray-600">
              Personalized guidance and motivation when you need it
            </p>
          </div>
          <div className="bg-white rounded-xl p-8 text-center shadow-lg">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-4">Private by Design</h3>
            <p className="text-gray-600">
              Your data never leaves your device. No tracking. No ads.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Privacy Reassurance Section
export function PrivacySection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">
          Your Privacy, Guaranteed
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="text-3xl">🔒</div>
            <h3 className="text-lg font-semibold">Local AI Processing</h3>
            <p className="text-gray-600">
              Your learning data never leaves your device
            </p>
          </div>
          <div className="space-y-4">
            <div className="text-3xl">🚫</div>
            <h3 className="text-lg font-semibold">No Tracking</h3>
            <p className="text-gray-600">
              We don't collect personal data or browsing habits
            </p>
          </div>
          <div className="space-y-4">
            <div className="text-3xl">📱</div>
            <h3 className="text-lg font-semibold">Offline Capable</h3>
            <p className="text-gray-600">
              Core features work without internet connection
            </p>
          </div>
        </div>
        <button className="btn-secondary mt-8">Read Privacy Policy</button>
      </div>
    </section>
  );
}

// Final CTA Section
export function FinalCTASection() {
  return (
    <section className="py-16 bg-blue-600 text-white">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Ready to Learn Without Distractions?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Start your personalized learning journey
        </p>
        <button className="bg-white text-blue-600 font-semibold px-8 py-4 rounded-xl text-lg hover:bg-gray-100 transition-colors mb-4">
          Get Started Free
        </button>
        <p className="text-sm opacity-75">No credit card required</p>
      </div>
    </section>
  );
}

// Footer Component
export function LandingFooter() {
  return (
    <footer className="py-12 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center">
          <div className="text-xl font-semibold mb-6">SkillMap AI</div>
          <div className="flex justify-center gap-6 mb-6">
            <a href="#" className="text-gray-400 hover:text-white">About</a>
            <a href="#" className="text-gray-400 hover:text-white">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-white">Help</a>
            <a href="#" className="text-gray-400 hover:text-white">Contact</a>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 SkillMap AI. Built for focused learning.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Complete Landing Page
export function LandingPage() {
  return (
    <div className="min-h-screen">
      <LandingHeader />
      <HeroSection />
      <ProblemSolutionSection />
      <FeatureHighlights />
      <PrivacySection />
      <FinalCTASection />
      <LandingFooter />
    </div>
  );
}