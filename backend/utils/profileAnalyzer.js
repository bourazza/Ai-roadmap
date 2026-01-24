// Profile analysis utility for extracting learning constraints
function analyzeUserProfile(profile) {
  const {
    age = null,
    education_level = 'unknown',
    background = 'unknown',
    skill_level = 'beginner',
    prior_knowledge = 'none',
    goal = ''
  } = profile;

  // Determine cognitive complexity level
  let cognitive_level = 'medium';
  if (education_level === 'high_school' || skill_level === 'beginner') {
    cognitive_level = 'low';
  } else if (education_level === 'masters' || education_level === 'phd' || skill_level === 'advanced') {
    cognitive_level = 'high';
  }

  // Determine learning pace
  let learning_pace = 'moderate';
  if (age && age < 25) {
    learning_pace = 'fast';
  } else if (age && age > 45) {
    learning_pace = 'steady';
  }
  if (skill_level === 'advanced') {
    learning_pace = 'fast';
  }

  // Determine difficulty adjustment
  let difficulty_adjustment = 'standard';
  if (cognitive_level === 'low' || skill_level === 'beginner') {
    difficulty_adjustment = 'simplified';
  } else if (cognitive_level === 'high' && skill_level === 'advanced') {
    difficulty_adjustment = 'accelerated';
  }

  // Generate assumptions
  const assumptions = [];
  if (background.includes('tech') || background.includes('engineering')) {
    assumptions.push('Familiar with technical concepts and problem-solving');
  }
  if (education_level === 'bachelors' || education_level === 'masters' || education_level === 'phd') {
    assumptions.push('Can handle abstract concepts and self-directed learning');
  }
  if (skill_level === 'beginner') {
    assumptions.push('Needs foundational concepts before advanced topics');
  }
  if (prior_knowledge !== 'none') {
    assumptions.push('Can build upon existing related knowledge');
  }

  return {
    cognitive_level,
    learning_pace,
    difficulty_adjustment,
    assumptions
  };
}

// Content delivery preferences analysis
function analyzeContentPreferences(preferences) {
  const {
    mother_language = 'english',
    secondary_language = null,
    preferred_learning_mode = 'mixed',
    comfortable_with_docs = false
  } = preferences;

  const primary_language = mother_language;
  
  let secondary_language_usage = 'none';
  if (secondary_language) {
    secondary_language_usage = 'technical_terms_only';
  }

  let content_format_priority = [];
  if (preferred_learning_mode === 'video_only') {
    content_format_priority = ['video', 'interactive', 'text'];
  } else if (preferred_learning_mode === 'reading_only') {
    content_format_priority = ['text', 'documentation', 'interactive'];
  } else {
    content_format_priority = ['video', 'text', 'interactive', 'documentation'];
  }

  let documentation_level = 'basic';
  if (comfortable_with_docs) {
    documentation_level = 'advanced';
    content_format_priority.unshift('documentation');
  }

  return {
    primary_language,
    secondary_language_usage,
    content_format_priority,
    documentation_level
  };
}

module.exports = { analyzeUserProfile, analyzeContentPreferences };