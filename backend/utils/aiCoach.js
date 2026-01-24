// AI Learning Coach utility
function generateCoachingMessage(userProgress) {
  const {
    completed_tasks = 0,
    total_tasks = 1,
    recent_struggles = [],
    completion_rate = 0,
    time_spent_minutes = 0,
    skipped_fundamentals = false
  } = userProgress;

  const progress_percent = Math.round((completed_tasks / total_tasks) * 100);
  
  // Motivational messages based on progress
  const motivationalMessages = [
    "Great start! Every expert was once a beginner.",
    "You're making solid progress! Keep building momentum.",
    "Excellent work! You're developing real skills.",
    "Outstanding! You're nearly there - stay focused!"
  ];
  
  let motivational = motivationalMessages[0];
  if (progress_percent > 75) motivational = motivationalMessages[3];
  else if (progress_percent > 50) motivational = motivationalMessages[2];
  else if (progress_percent > 25) motivational = motivationalMessages[1];

  // Learning tips based on struggles
  let learningTip = "Practice consistently - even 15 minutes daily builds skills.";
  if (recent_struggles.includes('concepts')) {
    learningTip = "Try explaining concepts aloud to solidify understanding.";
  } else if (recent_struggles.includes('coding')) {
    learningTip = "Code along with tutorials, then try variations independently.";
  } else if (recent_struggles.includes('time')) {
    learningTip = "Break tasks into smaller chunks - progress beats perfection.";
  }

  // Warning for rushing or skipping
  let warning = "";
  if (skipped_fundamentals) {
    warning = "⚠️ Don't skip basics - they're your foundation for advanced topics.";
  } else if (completion_rate > 0.8 && time_spent_minutes < 20) {
    warning = "⚠️ Slow down - rushing through lessons reduces retention.";
  }

  // Combine messages within 80 words
  const messages = [motivational, learningTip];
  if (warning) messages.push(warning);
  
  return messages.join(' ').substring(0, 400); // Ensure reasonable length
}

module.exports = { generateCoachingMessage };