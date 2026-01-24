// Free resource selector utility
function selectFreeResources(taskTitle) {
  const topic = taskTitle.toLowerCase();
  const resources = [];

  // JavaScript/Web Development
  if (topic.includes('javascript') || topic.includes('js')) {
    resources.push(
      {
        type: 'documentation',
        title: 'MDN JavaScript Guide',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        reason: 'Official Mozilla documentation - comprehensive and up-to-date'
      },
      {
        type: 'youtube',
        title: 'JavaScript Crash Course - Traversy Media',
        url: 'https://www.youtube.com/watch?v=hdI2bqOjy3c',
        reason: 'High-quality tutorial from established creator'
      }
    );
  }

  // React
  if (topic.includes('react')) {
    resources.push(
      {
        type: 'documentation',
        title: 'React Official Documentation',
        url: 'https://react.dev/learn',
        reason: 'Official React team documentation with interactive examples'
      },
      {
        type: 'youtube',
        title: 'React Tutorial - Codevolution',
        url: 'https://www.youtube.com/playlist?list=PLC3y8-rFHvwgg3vaYJgHGnModB54rxOk3',
        reason: 'Comprehensive React series by experienced instructor'
      }
    );
  }

  // Python
  if (topic.includes('python')) {
    resources.push(
      {
        type: 'documentation',
        title: 'Python Official Tutorial',
        url: 'https://docs.python.org/3/tutorial/',
        reason: 'Official Python documentation - authoritative source'
      },
      {
        type: 'youtube',
        title: 'Python Tutorial - Programming with Mosh',
        url: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
        reason: 'Clear, beginner-friendly tutorial from quality educator'
      }
    );
  }

  // HTML/CSS
  if (topic.includes('html') || topic.includes('css')) {
    resources.push(
      {
        type: 'documentation',
        title: 'MDN Web Docs',
        url: 'https://developer.mozilla.org/en-US/docs/Learn',
        reason: 'Mozilla\'s comprehensive web development learning resource'
      },
      {
        type: 'article',
        title: 'CSS-Tricks',
        url: 'https://css-tricks.com/',
        reason: 'Well-established technical blog with practical examples'
      }
    );
  }

  // Node.js
  if (topic.includes('node') || topic.includes('nodejs')) {
    resources.push(
      {
        type: 'documentation',
        title: 'Node.js Official Guides',
        url: 'https://nodejs.org/en/docs/guides/',
        reason: 'Official Node.js documentation and guides'
      },
      {
        type: 'youtube',
        title: 'Node.js Crash Course - Traversy Media',
        url: 'https://www.youtube.com/watch?v=fBNz5xF-Kx4',
        reason: 'Practical tutorial from trusted YouTube educator'
      }
    );
  }

  // Git/GitHub
  if (topic.includes('git') || topic.includes('github')) {
    resources.push(
      {
        type: 'documentation',
        title: 'Git Official Documentation',
        url: 'https://git-scm.com/doc',
        reason: 'Official Git documentation with comprehensive guides'
      },
      {
        type: 'article',
        title: 'GitHub Learning Lab',
        url: 'https://lab.github.com/',
        reason: 'Interactive GitHub tutorials and courses'
      }
    );
  }

  // Generic programming/coding
  if (topic.includes('programming') || topic.includes('coding') || topic.includes('algorithm')) {
    resources.push(
      {
        type: 'article',
        title: 'freeCodeCamp',
        url: 'https://www.freecodecamp.org/',
        reason: 'Comprehensive free coding curriculum and tutorials'
      },
      {
        type: 'youtube',
        title: 'CS50 - Harvard University',
        url: 'https://www.youtube.com/c/cs50',
        reason: 'High-quality computer science education from Harvard'
      }
    );
  }

  // Default fallback resources
  if (resources.length === 0) {
    resources.push(
      {
        type: 'youtube',
        title: 'Search YouTube for: ' + taskTitle,
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(taskTitle + ' tutorial'),
        reason: 'YouTube search for relevant tutorials'
      },
      {
        type: 'article',
        title: 'freeCodeCamp Articles',
        url: 'https://www.freecodecamp.org/news/search/?query=' + encodeURIComponent(taskTitle),
        reason: 'High-quality technical articles and tutorials'
      }
    );
  }

  return resources.slice(0, 3); // Return max 3 resources
}

module.exports = { selectFreeResources };