// INTERACTION CONSTRAINTS IMPLEMENTATION

class UIRulesEnforcer {
  constructor() {
    this.isLearningMode = false;
    this.autoSaveInterval = null;
    this.sessionStartTime = null;
    this.init();
  }

  init() {
    this.setupAutoSave();
    this.setupNavigationConfirmation();
    this.setupKeyboardNavigation();
    this.setupAntiDistraction();
  }

  // Constraint 1: Confirmation required for navigation during active learning
  setupNavigationConfirmation() {
    window.addEventListener('beforeunload', (e) => {
      if (this.isLearningMode) {
        const minutes = this.getSessionMinutes();
        e.preventDefault();
        e.returnValue = `You'll lose ${minutes} minutes of progress`;
        return e.returnValue;
      }
    });

    // Internal navigation confirmation
    document.addEventListener('click', (e) => {
      if (this.isLearningMode && e.target.matches('a[href], button[data-navigate]')) {
        e.preventDefault();
        this.showExitConfirmation(e.target);
      }
    });
  }

  // Constraint 2: Auto-save every 30 seconds
  setupAutoSave() {
    this.autoSaveInterval = setInterval(() => {
      this.saveProgress();
    }, 30000);
  }

  saveProgress() {
    const indicator = document.querySelector('.auto-save-indicator');
    if (indicator) {
      indicator.classList.add('saving');
      indicator.textContent = 'Saving...';
      
      // Simulate save
      setTimeout(() => {
        indicator.textContent = 'Saved';
        setTimeout(() => {
          indicator.classList.remove('saving');
        }, 1000);
      }, 500);
    }
  }

  // Constraint 3: Keyboard navigation
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        const focusableElements = document.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        
        // Ensure tab order follows visual hierarchy
        focusableElements.forEach((el, index) => {
          el.setAttribute('tabindex', index + 1);
        });
      }
    });
  }

  // Anti-distraction enforcement
  setupAntiDistraction() {
    // Disable notifications during learning
    if ('Notification' in window) {
      const originalRequestPermission = Notification.requestPermission;
      Notification.requestPermission = () => {
        if (this.isLearningMode) {
          return Promise.resolve('denied');
        }
        return originalRequestPermission();
      };
    }
  }

  // Learning mode controls
  enterLearningMode() {
    this.isLearningMode = true;
    this.sessionStartTime = Date.now();
    document.body.classList.add('learning-mode');
    
    // Hide external links
    document.querySelectorAll('a[href^="http"]:not([href*="localhost"])').forEach(link => {
      link.style.pointerEvents = 'none';
      link.style.opacity = '0.5';
    });
  }

  exitLearningMode() {
    this.isLearningMode = false;
    this.sessionStartTime = null;
    document.body.classList.remove('learning-mode');
    
    // Restore external links
    document.querySelectorAll('a[href^="http"]:not([href*="localhost"])').forEach(link => {
      link.style.pointerEvents = '';
      link.style.opacity = '';
    });
  }

  showExitConfirmation(targetElement) {
    const minutes = this.getSessionMinutes();
    const modal = document.createElement('div');
    modal.className = 'exit-confirmation active';
    modal.innerHTML = `
      <div class="modal">
        <h3>Leave learning session?</h3>
        <p>You'll lose ${minutes} minutes of progress</p>
        <button class="btn-secondary" onclick="this.closest('.exit-confirmation').remove()">Stay</button>
        <button class="btn-primary" onclick="uiRules.confirmExit('${targetElement.href || targetElement.dataset.navigate}')">Leave</button>
      </div>
    `;
    document.body.appendChild(modal);
  }

  confirmExit(destination) {
    this.exitLearningMode();
    if (destination.startsWith('http')) {
      window.location.href = destination;
    } else {
      // Handle internal navigation
      window.history.pushState({}, '', destination);
    }
  }

  getSessionMinutes() {
    if (!this.sessionStartTime) return 0;
    return Math.floor((Date.now() - this.sessionStartTime) / 60000);
  }

  // Enforce maximum 3 interactive elements
  enforceMaxInteractiveElements() {
    document.querySelectorAll('.screen').forEach(screen => {
      const interactive = screen.querySelectorAll('button, input, a');
      interactive.forEach((el, index) => {
        if (index >= 3) {
          el.style.display = 'none';
        }
      });
    });
  }

  // Enforce single primary CTA
  enforceSinglePrimaryCTA() {
    document.querySelectorAll('.screen').forEach(screen => {
      const primaryButtons = screen.querySelectorAll('.btn-primary');
      primaryButtons.forEach((btn, index) => {
        if (index > 0) {
          btn.className = btn.className.replace('btn-primary', 'btn-secondary');
        }
      });
    });
  }
}

// Initialize UI rules enforcer
const uiRules = new UIRulesEnforcer();

// Export for use in components
window.uiRules = uiRules;