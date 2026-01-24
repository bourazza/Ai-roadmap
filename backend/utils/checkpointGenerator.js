// Checkpoint test generator utility
function generateCheckpointTest(taskTitle, taskDescription, skillLevel = 'beginner') {
  const isBeginnerLevel = skillLevel === 'beginner';
  
  // Determine test type based on task content
  let checkpoint_type = 'explanation';
  if (taskDescription.includes('build') || taskDescription.includes('create') || taskDescription.includes('implement')) {
    checkpoint_type = 'practical';
  } else if (taskDescription.includes('install') || taskDescription.includes('setup') || taskDescription.includes('configure')) {
    checkpoint_type = 'practical';
  } else if (isBeginnerLevel && (taskDescription.includes('learn') || taskDescription.includes('understand'))) {
    checkpoint_type = 'quiz';
  }

  let passing_criteria = '';
  let test_instructions = '';
  let expected_output = '';

  switch (checkpoint_type) {
    case 'practical':
      passing_criteria = 'Successfully complete the task with working output';
      test_instructions = `Complete the practical task: ${taskTitle}. Demonstrate that your implementation works correctly.`;
      expected_output = 'Working code/project that meets the task requirements';
      break;
      
    case 'explanation':
      passing_criteria = 'Clearly explain key concepts without looking at notes';
      test_instructions = `Explain in your own words: What did you learn from "${taskTitle}"? Cover the main concepts and how they work.`;
      expected_output = 'Clear explanation covering main concepts, use cases, and basic implementation details';
      break;
      
    case 'quiz':
      passing_criteria = 'Answer at least 80% of questions correctly';
      test_instructions = `Answer these questions about "${taskTitle}" to test your understanding.`;
      expected_output = 'Correct answers demonstrating comprehension of basic concepts';
      break;
  }

  return {
    checkpoint_type,
    passing_criteria,
    test_instructions,
    expected_output
  };
}

module.exports = { generateCheckpointTest };