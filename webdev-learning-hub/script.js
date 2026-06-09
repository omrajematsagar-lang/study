const topicData = [
  {
    id: 'html-basics',
    title: 'HTML Basics',
    icon: '📄',
    description: 'Build page structure with tags, headings, lists, forms, and semantic markup.',
    bullets: ['Structure a page with semantic HTML', 'Write accessible headings, lists, and forms', 'Build a complete homepage example'],
    exercises: ['Create an about page using semantic tags', 'Build a newsletter signup form'],
  },
  {
    id: 'css-fundamentals',
    title: 'CSS Fundamentals',
    icon: '🎨',
    description: 'Style layouts, typography, colors, and responsive blocks using CSS fundamentals.',
    bullets: ['Selectors, box model, and layout', 'Typography, color, and spacing', 'Flexbox and Grid for responsive layouts'],
    exercises: ['Style a profile card', 'Build a responsive navigation menu'],
  },
  {
    id: 'javascript-basics',
    title: 'JavaScript Basics',
    icon: '⚡',
    description: 'Learn variables, functions, DOM updates, events, and client-side interactivity.',
    bullets: ['Variables, data types, and operators', 'Functions, loops, and conditionals', 'DOM events and form validation'],
    exercises: ['Create a calculator app', 'Build a quiz game with scoring'],
  },
  {
    id: 'responsive-design',
    title: 'Responsive Web Design',
    icon: '📱',
    description: 'Make websites adapt to mobile, tablet, and desktop using responsive patterns and media queries.',
    bullets: ['Mobile-first design', 'Media queries and breakpoints', 'Fluid layouts and accessible navigation'],
    exercises: ['Convert a desktop page to mobile-first design', 'Build a responsive landing page'],
  },
  {
    id: 'bootstrap',
    title: 'Bootstrap',
    icon: '🧱',
    description: 'Use Bootstrap components, grid utilities, and responsive utilities to build modern UI quickly.',
    bullets: ['Bootstrap grid and layout', 'Forms, cards, and navigation components', 'Customizing Bootstrap with themes'],
    exercises: ['Build a Bootstrap portfolio section', 'Create a responsive card layout'],
  },
  {
    id: 'react',
    title: 'React',
    icon: '⚛️',
    description: 'Learn React components, state, hooks, and building single-page applications.',
    bullets: ['JSX and component structure', 'useState, useEffect, and props', 'Router basics and app composition'],
    exercises: ['Build a task tracker app', 'Create a React portfolio page'],
  },
  {
    id: 'backend-development',
    title: 'Back-End Development',
    icon: '🧩',
    description: 'Build server-side code, APIs, routes, and dynamic applications with Node.js and Express.',
    bullets: ['Server basics with Node.js', 'REST APIs with Express', 'Handling requests and middleware'],
    exercises: ['Build a JSON API for a blog', 'Create a contact form submission endpoint'],
  },
  {
    id: 'database-basics',
    title: 'Database Basics',
    icon: '🗄️',
    description: 'Understand SQL, schema design, queries, and connecting data to apps.',
    bullets: ['Relational database concepts', 'SQL queries and joins', 'Storing and retrieving app data'],
    exercises: ['Design a user table schema', 'Write SQL queries to filter results'],
  },
  {
    id: 'git-github',
    title: 'Git & GitHub',
    icon: '🌿',
    description: 'Track changes, collaborate, and deploy using Git and GitHub workflows.',
    bullets: ['Initializing repositories', 'Branches, commits, and pull requests', 'Using GitHub for collaboration'],
    exercises: ['Create a Git repo and push code', 'Open a pull request on GitHub'],
  },
  {
    id: 'full-stack-projects',
    title: 'Full-Stack Projects',
    icon: '🚀',
    description: 'Build real-world full-stack applications combining frontend, backend, and database skills.',
    bullets: ['Planning a full-stack project', 'Integrating frontend and backend', 'Deploying a complete app'],
    exercises: ['Build a blog with database storage', 'Deploy a portfolio to the web'],
  },
];

const videoData = [
  {
    id: 'html-video',
    topic: 'HTML Basics',
    difficulty: 'Beginner',
    title: 'HTML Crash Course for Beginners',
    duration: '1h 18m',
    creator: 'Traversy Media',
    description: 'A beginner-friendly walkthrough of HTML structure, tags, and building a simple website.',
    url: 'https://www.youtube.com/embed/pQN-pnXPaVg',
  },
  {
    id: 'css-video',
    topic: 'CSS Fundamentals',
    difficulty: 'Beginner',
    title: 'CSS Crash Course For Absolute Beginners',
    duration: '2h 9m',
    creator: 'Traversy Media',
    description: 'Learn CSS fundamentals, selectors, layouts, and responsive design with practical examples.',
    url: 'https://www.youtube.com/embed/yfoY53QXEnI',
  },
  {
    id: 'bootstrap-video',
    topic: 'Bootstrap',
    difficulty: 'Intermediate',
    title: 'Bootstrap 5 Crash Course',
    duration: '1h 30m',
    creator: 'Traversy Media',
    description: 'Build responsive UI components and learn Bootstrap layout utilities.',
    url: 'https://www.youtube.com/embed/qSRrxpdMpVc',
  },
  {
    id: 'react-video',
    topic: 'React',
    difficulty: 'Advanced',
    title: 'React JS Crash Course',
    duration: '3h 10m',
    creator: 'Traversy Media',
    description: 'Build a React application while learning components, hooks, and state management.',
    url: 'https://www.youtube.com/embed/w7ejDZ8SWv8',
  },
  {
    id: 'git-video',
    topic: 'Git & GitHub',
    difficulty: 'Beginner',
    title: 'Git & GitHub Crash Course',
    duration: '1h 00m',
    creator: 'Traversy Media',
    description: 'Learn version control, branches, commits, and collaboration using Git and GitHub.',
    url: 'https://www.youtube.com/embed/RGOj5yH7evk',
  },
  {
    id: 'backend-video',
    topic: 'Back-End Development',
    difficulty: 'Advanced',
    title: 'Node.js Crash Course',
    duration: '2h 11m',
    creator: 'Traversy Media',
    description: 'Build server-side applications with Node.js, Express, and REST APIs.',
    url: 'https://www.youtube.com/embed/fBNz5xF-Kx4',
  },
  {
    id: 'database-video',
    topic: 'Database Basics',
    difficulty: 'Intermediate',
    title: 'Database Design Crash Course',
    duration: '1h 24m',
    creator: 'freeCodeCamp.org',
    description: 'Learn core database concepts, schema design, and SQL queries.',
    url: 'https://www.youtube.com/embed/HXV3zeQKqGY',
  },
];

const resourceData = [
  {
    category: 'Free courses',
    items: [
      { title: 'freeCodeCamp Responsive Web Design', url: 'https://www.freecodecamp.org/learn/responsive-web-design/', description: 'A full beginner-friendly track for HTML, CSS and responsive design.' },
      { title: 'MDN Learn Web Development', url: 'https://developer.mozilla.org/en-US/docs/Learn', description: 'Interactive tutorials and documentation from Mozilla.' },
      { title: 'Khan Academy Computer Programming', url: 'https://www.khanacademy.org/computing/computer-programming', description: 'Free interactive coding lessons and projects for students.' },
      { title: 'Git Handbook', url: 'https://guides.github.com/introduction/git-handbook/', description: 'Official GitHub guide to version control and collaboration.' },
    ],
  },
  {
    category: 'Free e-books',
    items: [
      { title: 'Eloquent JavaScript (free online)', url: 'https://eloquentjavascript.net/', description: 'A modern introduction to JavaScript and programming.' },
      { title: 'HTML5 Rocks Guide', url: 'https://www.html5rocks.com/en/', description: 'Guides and tutorials for web developers, free and open.' },
      { title: 'You Don’t Know JS (book series)', url: 'https://github.com/getify/You-Dont-Know-JS', description: 'Deep dive into modern JavaScript concepts.' },
      { title: 'Learning Web Design', url: 'https://www.html5rocks.com/static/downloads/learning-web-design-4th.pdf', description: 'A comprehensive HTML, CSS, and web design guide.' },
    ],
  },
  {
    category: 'Cheat sheets',
    items: [
      { title: 'CSS Tricks Almanac', url: 'https://css-tricks.com/almanac/', description: 'A practical reference for CSS properties and techniques.' },
      { title: 'HTML Cheat Sheet', url: 'https://htmlcheatsheet.com/', description: 'Fast reference for HTML tags, attributes, and examples.' },
      { title: 'JavaScript Cheat Sheet', url: 'https://www.freecodecamp.org/news/javascript-cheat-sheet-a-complete-guide/', description: 'Quick overview of JS syntax and common patterns.' },
      { title: 'React Cheat Sheet', url: 'https://reactcheatsheet.com/', description: 'Essential React hooks, components, and best practices.' },
    ],
  },
  {
    category: 'Coding practice websites',
    items: [
      { title: 'CodePen', url: 'https://codepen.io/', description: 'Build and share front-end demos in the browser.' },
      { title: 'Frontend Mentor', url: 'https://www.frontendmentor.io/', description: 'Practice real-world responsive designs and layouts.' },
      { title: 'Codewars', url: 'https://www.codewars.com/', description: 'Solve JavaScript challenges and level up your skills.' },
      { title: 'freeCodeCamp', url: 'https://www.freecodecamp.org/', description: 'Practice interactive web development exercises and certifications.' },
    ],
  },
  {
    category: 'Developer tools',
    items: [
      { title: 'VS Code', url: 'https://code.visualstudio.com/', description: 'A free code editor popular with web developers.' },
      { title: 'GitHub Pages', url: 'https://pages.github.com/', description: 'Free hosting for static sites and portfolios.' },
      { title: 'Google Chrome DevTools', url: 'https://developer.chrome.com/docs/devtools/', description: 'Browser tools for debugging, performance, and accessibility.' },
      { title: 'Netlify', url: 'https://www.netlify.com/', description: 'Free static site hosting and continuous deployment.' },
    ],
  },
];

const defaultProgress = topicData.reduce((acc, topic) => {
  acc[topic.id] = false;
  return acc;
}, {});

const STORAGE_KEYS = {
  progress: 'wdlh_progress',
  favorites: 'wdlh_favorites',
  theme: 'wdlh_theme',
};

function getStoredProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.progress)) || defaultProgress;
  } catch (error) {
    return defaultProgress;
  }
}

function getStoredFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites)) || [];
  } catch (error) {
    return [];
  }
}

function storeProgress(progress) {
  localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progress));
}

function storeFavorites(favorites) {
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
}

function updateTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function loadTheme() {
  const stored = localStorage.getItem(STORAGE_KEYS.theme);
  if (stored === 'dark' || stored === 'light') {
    updateTheme(stored);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    updateTheme('dark');
  } else {
    updateTheme('light');
  }
}

function renderTopicGrid() {
  const grid = document.getElementById('topicGrid');
  if (!grid) return;
  const progress = getStoredProgress();
  const favorites = getStoredFavorites();
  grid.innerHTML = topicData.map(topic => {
    const completed = progress[topic.id];
    const savedLesson = favorites.some(item => item.type === 'lesson' && item.id === topic.id);
    return `
      <article class="topic-card" id="${topic.id}">
        <div class="topic-icon">${topic.icon}</div>
        <h3>${topic.title}</h3>
        <p>${topic.description}</p>
        <ul>${topic.bullets.map(item => `<li>${item}</li>`).join('')}</ul>
        <p><strong>Exercises:</strong> ${topic.exercises.join(', ')}</p>
        <div class="topic-actions">
          <button type="button" class="btn btn-primary mark-complete" data-topic="${topic.id}">${completed ? 'Completed' : 'Mark complete'}</button>
          <button type="button" class="btn btn-secondary save-favorite" data-type="lesson" data-id="${topic.id}" data-title="${topic.title}" data-url="#${topic.id}" ${savedLesson ? 'disabled' : ''}>${savedLesson ? 'Saved' : 'Save lesson'}</button>
        </div>
        <p><strong>${completed ? 'Completed' : 'Not completed'}</strong></p>
      </article>
    `;
  }).join('');
}

function renderVideoSection(filter = 'All') {
  const grid = document.getElementById('videoGrid');
  if (!grid) return;
  const favorites = getStoredFavorites();
  const videos = filter === 'All' ? videoData : videoData.filter(video => video.difficulty === filter);
  grid.innerHTML = videos.map(video => {
    const savedVideo = favorites.some(item => item.type === 'video' && item.id === video.id);
    return `
      <article class="video-card">
        <div class="video-card-header">
          <span class="video-tag">${video.difficulty}</span>
          <h3>${video.title}</h3>
          <p class="video-meta">${video.creator} · ${video.duration} · ${video.topic}</p>
        </div>
        <div class="video-wrapper">
          <iframe src="${video.url}" title="${video.title}" allowfullscreen loading="lazy"></iframe>
        </div>
        <p>${video.description}</p>
        <div class="video-actions">
          <button type="button" class="btn btn-secondary save-favorite" data-type="video" data-id="${video.id}" data-title="${video.title}" data-url="${video.url}" ${savedVideo ? 'disabled' : ''}>${savedVideo ? 'Saved' : 'Save video'}</button>
        </div>
      </article>
    `;
  }).join('');
}

function renderResourcesPage() {
  const categoryMap = {
    'Free courses': 'courseGrid',
    'Free e-books': 'ebookGrid',
    'Cheat sheets': 'cheatsheetGrid',
    'Coding practice websites': 'practiceGrid',
    'Developer tools': 'toolsGrid',
  };
  Object.entries(categoryMap).forEach(([category, id]) => {
    const container = document.getElementById(id);
    if (!container) return;
    const categoryData = resourceData.find(resource => resource.category === category);
    const favorites = getStoredFavorites();
    container.innerHTML = categoryData.items.map(item => {
      const saved = favorites.some(resource => resource.type === 'resource' && resource.id === item.url);
      return `
      <article class="resource-card">
        <h4>${item.title}</h4>
        <p>${item.description}</p>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer">Visit resource</a>
        <button type="button" class="btn btn-secondary save-favorite" data-type="resource" data-id="${item.url}" data-title="${item.title}" data-url="${item.url}" ${saved ? 'disabled' : ''}>${saved ? 'Saved' : 'Save resource'}</button>
      </article>
    `;
    }).join('');
  });
}

function loadNotes() {
  const notesInput = document.getElementById('notesInput');
  if (!notesInput) return;
  notesInput.value = localStorage.getItem('wdlh_notes') || '';
}

function saveNotes() {
  const notesInput = document.getElementById('notesInput');
  const notesStatus = document.getElementById('notesStatus');
  if (!notesInput || !notesStatus) return;
  localStorage.setItem('wdlh_notes', notesInput.value.trim());
  notesStatus.textContent = 'Notes saved locally.';
  setTimeout(() => {
    notesStatus.textContent = 'Your notes are saved locally in the browser.';
  }, 2500);
}

function renderDashboard() {
  const progress = getStoredProgress();
  const favorites = getStoredFavorites();
  const completedCount = Object.values(progress).filter(Boolean).length;
  const percent = Math.round((completedCount / topicData.length) * 100);
  const lessonsElement = document.getElementById('dashboardLessons');
  const favoritesElement = document.getElementById('dashboardFavorites');
  const dashboardPercent = document.getElementById('dashboardPercent');
  const dashboardProgress = document.getElementById('dashboardProgress');
  const topicList = document.getElementById('dashboardTopicList');
  const favoriteList = document.getElementById('dashboardFavoriteList');
  const certificateMessage = document.getElementById('certificateMessage');

  if (lessonsElement) lessonsElement.textContent = completedCount;
  if (favoritesElement) favoritesElement.textContent = favorites.length;
  if (dashboardPercent) dashboardPercent.textContent = `${percent}%`;
  if (dashboardProgress) dashboardProgress.querySelector('span').style.width = `${percent}%`;

  if (topicList) {
    topicList.innerHTML = topicData.map(topic => {
      const id = `complete-${topic.id}`;
      return `
      <div class="topic-item">
        <label for="${id}">${topic.title}</label>
        <input type="checkbox" id="${id}" data-topic="${topic.id}" ${progress[topic.id] ? 'checked' : ''} />
      </div>`;
    }).join('');
  }

  if (favoriteList) {
    favoriteList.innerHTML = favorites.length ? favorites.map(item => `
      <article class="resource-card-small">
        <p class="resource-title">${item.title}</p>
        <p class="resource-type">${item.type === 'video' ? 'Video' : item.type === 'lesson' ? 'Lesson' : 'Resource'}</p>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer">Open</a>
      </article>
    `).join('') : '<p>No saved favorites yet. Save lessons, videos, or resources while browsing.</p>';
  }

  if (certificateMessage) {
    certificateMessage.textContent = completedCount === topicData.length ? 'You are ready to generate your completion certificate.' : 'Complete all lessons to unlock your certificate.';
  }
}

function renderHomeStats() {
  const progress = getStoredProgress();
  const favorites = getStoredFavorites();
  const completedCount = Object.values(progress).filter(Boolean).length;
  const percent = Math.round((completedCount / topicData.length) * 100);
  const completedEle = document.getElementById('completedCount');
  const favoriteEle = document.getElementById('favoriteCount');
  const progressPercent = document.getElementById('progressPercent');
  const progressBar = document.getElementById('overallProgress');

  if (completedEle) completedEle.textContent = completedCount;
  if (favoriteEle) favoriteEle.textContent = favorites.length;
  if (progressPercent) progressPercent.textContent = `${percent}%`;
  if (progressBar) progressBar.querySelector('span').style.width = `${percent}%`;
}

function setupSearch() {
  const searchInput = document.getElementById('siteSearch');
  if (!searchInput) return;
  const showSearchResults = query => {
    if (!query) return;
    const terms = query.toLowerCase();
    const matchedTopic = topicData.find(topic => topic.title.toLowerCase().includes(terms) || topic.description.toLowerCase().includes(terms));
    const matchedVideo = videoData.find(video => video.title.toLowerCase().includes(terms) || video.description.toLowerCase().includes(terms) || video.topic.toLowerCase().includes(terms));
    if (matchedTopic) {
      window.location.hash = `#${matchedTopic.id}`;
    } else if (matchedVideo) {
      window.location.hash = '#video-learning';
    } else {
      window.location.hash = '#topics';
    }
  };

  const searchButton = document.getElementById('searchButton');
  searchButton?.addEventListener('click', () => showSearchResults(searchInput.value));
  searchInput.addEventListener('keypress', event => {
    if (event.key === 'Enter') showSearchResults(searchInput.value);
  });
}

function filterResourceCards(searchTerm) {
  const normalized = searchTerm.trim().toLowerCase();
  const cards = document.querySelectorAll('.resource-card');
  cards.forEach(card => {
    const title = card.querySelector('h4')?.textContent.toLowerCase() || '';
    const description = card.querySelector('p')?.textContent.toLowerCase() || '';
    const match = normalized === '' || title.includes(normalized) || description.includes(normalized);
    card.style.display = match ? 'grid' : 'none';
  });
}

function attachTopicActionButtons() {
  const completeButtons = document.querySelectorAll('.mark-complete');
  completeButtons.forEach(button => {
    button.addEventListener('click', event => {
      const topicId = event.target.dataset.topic;
      const progress = getStoredProgress();
      progress[topicId] = !progress[topicId];
      storeProgress(progress);
      renderHomeStats();
      renderDashboard();
      renderTopicGrid();
      attachTopicActionButtons();
      attachSaveFavoriteButtons();
    });
  });
}

function attachSaveFavoriteButtons() {
  const buttons = document.querySelectorAll('.save-favorite');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const favorites = getStoredFavorites();
      const item = {
        type: button.dataset.type,
        id: button.dataset.id,
        title: button.dataset.title,
        url: button.dataset.url || `#${button.dataset.id}`,
      };
      if (!favorites.some(resource => resource.type === item.type && resource.id === item.id)) {
        favorites.push(item);
        storeFavorites(favorites);
        renderHomeStats();
        renderDashboard();
        renderTopicGrid();
        renderVideoSection();
        renderResourcesPage();
        attachSaveFavoriteButtons();
      }
    });
  });
}

function attachTopicCheckboxListeners() {
  const checkboxes = document.querySelectorAll('.topic-item input[type="checkbox"]');
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', event => {
      const target = event.target;
      const topicId = target.dataset.topic;
      const progress = getStoredProgress();
      progress[topicId] = target.checked;
      storeProgress(progress);
      renderHomeStats();
      renderDashboard();
      renderTopicGrid();
      attachTopicActionButtons();
      attachSaveFavoriteButtons();
    });
  });
}

function setupVideoTabs() {
  const buttons = document.querySelectorAll('.video-tabs .tab');
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      buttons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      renderVideoSection(button.dataset.filter);
      attachSaveFavoriteButtons();
    });
  });
}

function initializeCertificateButton() {
  const certificateButton = document.getElementById('certificateButton');
  if (!certificateButton) return;
  certificateButton.addEventListener('click', () => {
    const progress = getStoredProgress();
    const completedCount = Object.values(progress).filter(Boolean).length;
    if (completedCount === topicData.length) {
      const certificateWindow = window.open('', '_blank');
      certificateWindow.document.write(`<!DOCTYPE html><html><head><title>WebDev Learning Hub Certificate</title><style>body{font-family:Arial,sans-serif;padding:3rem;text-align:center;background:#f4f7ff;color:#0f172a;}h1{color:#4f46e5;}p{font-size:1.1rem;} .certificate-box{border:10px solid #4f46e5;padding:2rem;border-radius:1rem;background:#fff;display:inline-block;text-align:left;max-width:720px;margin-top:1rem;} .certificate-title{font-size:2rem;font-weight:800;} .certificate-footer{margin-top:2rem;color:#475569;}</style></head><body><div class="certificate-box"><p>Presented to</p><h1>WebDev Learner</h1><p class="certificate-title">Certificate of Completion</p><p>This certificate acknowledges successful completion of the WebDev Learning Hub curriculum covering HTML, CSS, JavaScript, responsive design, Bootstrap, React, backend development, databases, Git &amp; GitHub, and full-stack projects.</p><p class="certificate-footer">Date: ${new Date().toLocaleDateString()}</p></div></body></html>`);
      certificateWindow.document.close();
      certificateWindow.print();
    }
  });
}

function initThemeToggles() {
  const buttons = document.querySelectorAll('#themeToggle, #themeToggleResources, #themeToggleDash');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      updateTheme(current === 'dark' ? 'light' : 'dark');
    });
  });
}

function init() {
  loadTheme();
  initThemeToggles();
  renderTopicGrid();
  renderResourcesPage();
  renderVideoSection();
  renderHomeStats();
  renderDashboard();
  setupSearch();
  setupVideoTabs();
  attachTopicCheckboxListeners();
  attachTopicActionButtons();
  attachSaveFavoriteButtons();
  loadNotes();
  initializeCertificateButton();
  const saveNotesButton = document.getElementById('saveNotesButton');
  saveNotesButton?.addEventListener('click', saveNotes);
}

document.addEventListener('DOMContentLoaded', init);
