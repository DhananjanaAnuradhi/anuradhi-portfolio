'use strict';

const root = document.documentElement;
const themeButton = document.getElementById('theme-toggle');
const themeIcon = themeButton?.querySelector('.theme-icon');
const menuButton = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const yearElement = document.getElementById('year');
const progressBar = document.getElementById('reading-progress');

function applyTheme(theme) {
  const dark = theme === 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  if (themeButton && themeIcon) {
    themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeIcon.textContent = dark ? '☼' : '☾';
  }
}
applyTheme(root.dataset.theme || 'dark');
themeButton?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('portfolio-theme', next); } catch (_) { /* Current-page theme still works. */ }
});

function closeNavigation() {
  navLinks?.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
}
menuButton?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNavigation));
document.addEventListener('click', event => {
  if (navLinks && menuButton && !navLinks.contains(event.target) && !menuButton.contains(event.target)) closeNavigation();
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeNavigation(); });

if (yearElement) yearElement.textContent = new Date().getFullYear();
function updateProgress() {
  if (!progressBar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Project filters
const filterButtons = [...document.querySelectorAll('.filter-button')];
const projectCards = [...document.querySelectorAll('.project-card')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  projectCards.forEach(card => {
    const categories = (card.dataset.category || '').split(' ');
    card.hidden = filter !== 'all' && !categories.includes(filter);
  });
}));

// Project case-study dialog. Keep descriptions honest about project status.
const projectDetails = {
  pharmacy: {
    title: 'Pharmacy Management System', status: 'ACADEMIC RESEARCH PROJECT',
    summary: 'A research project exploring seasonal sales prediction and inventory alerts for a pharmacy management context. The work used a PHP and MySQL prototype with a historical CSV dataset covering 2020–2025. A Random Forest Regressor was explored for predicting units sold.',
    sections: [
      ['Problem area', 'Pharmacies need to understand changing product demand so that inventory decisions can be made with better information. Seasonal patterns can make demand harder to anticipate.'],
      ['My work', 'Contributed to the research and prototype, including the system concept, data preparation and predictive modelling exploration. The dataset target was units_sold.'],
      ['Technology', 'PHP, MySQL, CSV data, data analysis and a Random Forest Regressor.'],
      ['What this demonstrates', 'Connecting a software prototype with a practical business problem, working with historical data and exploring predictive techniques.']
    ], note: 'This was an academic research prototype. It did not use patient data. Add the approved repository, report or demo link here when you are ready to publish them.'
  },
  testflow: {
    title: 'TestFlow – Test Management Platform', status: 'IN DEVELOPMENT',
    summary: 'A planned full-stack portfolio project focused on organising software testing work. The intended scope includes project spaces, test suites, test cases, execution records and defect tracking.',
    sections: [
      ['Problem area', 'Testing information can become fragmented across documents, spreadsheets and issue trackers. TestFlow explores a central place to organise test activities.'],
      ['Planned technical approach', 'React frontend, Java 21 with Spring Boot backend, and MariaDB database.'],
      ['Current development focus', 'Project charter, requirements, feasibility, stakeholder analysis, system design and database design before full implementation.'],
      ['Planned QA evidence', 'Test scenarios, test cases, API checks, integration tests, defect records and automated regression checks as features are implemented.']
    ], note: 'TestFlow is in development. Planned features are not presented as completed functionality. Repository and live demo links will be added after the relevant work is ready.'
  },
  employee: {
    title: 'Employee History Management System', status: 'PROFESSIONAL WORKPLACE EXPERIENCE',
    summary: 'Supported an internal employee information and history management system at the Institute of Human Resource Advancement, University of Colombo. The system supported employee information across staff categories.',
    sections: [
      ['My responsibilities', 'Supported employee data updates, information organisation, retrieval, report preparation, application maintenance and troubleshooting.'],
      ['Technology and context', 'Microsoft Access and administrative information-management workflows.'],
      ['What this demonstrates', 'Careful handling of structured information, application support, documentation, data accuracy and responsibility when working with confidential records.']
    ], note: 'This was an internal workplace system. Employee records, confidential screenshots, internal documents and proprietary source materials are intentionally excluded from this public portfolio.'
  },
  portfolio: {
    title: 'Personal Portfolio Website', status: 'CONTINUOUSLY IMPROVING',
    summary: 'A responsive personal website that brings together my professional background, projects, technical skills and contact information in one place.',
    sections: [
      ['Goals', 'Create a clear professional identity, make selected work easy to explore and give recruiters quick access to experience, education and contact links.'],
      ['Implementation', 'Built with semantic HTML, custom CSS and vanilla JavaScript, including responsive layouts, theme switching, project filtering, search and accessible interactive details.'],
      ['What I am improving', 'Project case studies, responsive behaviour, accessibility, performance, search-engine metadata and maintainable documentation.']
    ], note: 'This website is an active portfolio project. The code and project history can be shared through my GitHub profile.'
  }
};
const projectDialog = document.getElementById('project-dialog');
const dialogContent = document.getElementById('dialog-content');
function openProject(key) {
  const project = projectDetails[key];
  if (!project || !projectDialog || !dialogContent) return;
  dialogContent.innerHTML = `<h2 id="dialog-title">${project.title}</h2><span class="dialog-status">${project.status}</span><p>${project.summary}</p>${project.sections.map(([heading, body]) => `<h3>${heading}</h3><p>${body}</p>`).join('')}<div class="dialog-note">${project.note}</div>`;
  projectDialog.showModal();
  document.body.classList.add('dialog-open');
}
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.project)));
document.addEventListener('click', event => {
  const related = event.target.closest('[data-highlight-project]');
  if (!related) return;
  const key = related.dataset.highlightProject;
  const filterAll = document.querySelector('[data-filter=all]');
  filterAll?.click();
  setTimeout(() => openProject(key), 180);
});
document.querySelector('.dialog-close')?.addEventListener('click', () => projectDialog?.close());
projectDialog?.addEventListener('click', event => { if (event.target === projectDialog) projectDialog.close(); });
projectDialog?.addEventListener('close', () => document.body.classList.remove('dialog-open'));

// Experience expand/collapse controls
const experienceEntries = [...document.querySelectorAll('.experience-entry')];
function setExperience(entry, open) {
  entry.classList.toggle('is-open', open);
  const button = entry.querySelector('.details-toggle');
  if (button) {
    button.setAttribute('aria-expanded', String(open));
    button.innerHTML = open ? 'Show less <span>↑</span>' : 'Show details <span>↓</span>';
  }
}
experienceEntries.forEach(entry => {
  const button = entry.querySelector('.details-toggle');
  button?.addEventListener('click', () => setExperience(entry, !entry.classList.contains('is-open')));
});
const timelineToggle = document.getElementById('timeline-toggle');
timelineToggle?.addEventListener('click', () => {
  const expand = timelineToggle.getAttribute('aria-expanded') !== 'true';
  experienceEntries.forEach(entry => setExperience(entry, expand));
  timelineToggle.setAttribute('aria-expanded', String(expand));
  timelineToggle.innerHTML = expand ? 'Collapse all details <span>−</span>' : 'Expand all details <span>＋</span>';
});

// Skills tabs
const skillContent = {
  qa: { index: '01 / FOCUS AREA', title: 'Software Quality Assurance', note: 'Experience & active learning', description: 'My QA foundation comes from ERP testing exposure and ongoing structured practice. I am building confidence in planning, designing, executing and documenting tests.', tags: ['Manual Testing','Test Case Design','Test Execution','Bug Reporting','Smoke Testing','Regression Testing','STLC','Jira'], related: [['TestFlow','testflow'],['ERP testing experience','employee']] },
  api: { index: '02 / FOCUS AREA', title: 'API & Database Testing', note: 'Developing practical capability', description: 'I am strengthening my ability to validate API behaviour and verify that application data is stored and retrieved correctly.', tags: ['Postman','REST APIs','HTTP Methods','JSON','SQL','MySQL','MariaDB','Database Validation'], related: [['TestFlow','testflow'],['Pharmacy research','pharmacy']] },
  dev: { index: '03 / FOCUS AREA', title: 'Software Development', note: 'Academic & project experience', description: 'My software engineering background includes frontend and backend development concepts, database-driven applications and building project prototypes.', tags: ['Java','JavaScript','PHP','React','Spring Boot','HTML','CSS','MySQL'], related: [['Personal portfolio','portfolio'],['TestFlow','testflow']] },
  tools: { index: '04 / FOCUS AREA', title: 'Tools & Ways of Working', note: 'Used & actively practising', description: 'I use development and collaboration tools to organise work, document decisions, manage code and communicate technical information.', tags: ['Git','GitHub','Jira','VS Code','IntelliJ IDEA','Microsoft Access','Postman – learning','Playwright – learning'], related: [['Personal portfolio','portfolio'],['TestFlow','testflow']] }
};
const skillTabs = [...document.querySelectorAll('.skill-tab')];
const skillDetail = document.getElementById('skill-detail');
function renderSkill(key) {
  const item = skillContent[key]; if (!item || !skillDetail) return;
  skillDetail.innerHTML = `<div class="skill-detail-top"><span class="skill-detail-index">${item.index}</span><span class="skill-level-note">${item.note}</span></div><h3>${item.title}</h3><p>${item.description}</p><div class="skill-pills">${item.tags.map(tag => `<span>${tag}</span>`).join('')}</div><div class="skill-related"><span>RELATED PROJECTS & EXPERIENCE</span>${item.related.map(([label, project]) => `<a href="#work" data-highlight-project="${project}">${label} <span>↗</span></a>`).join('')}</div>`;
}
skillTabs.forEach(tab => tab.addEventListener('click', () => {
  skillTabs.forEach(item => { const active = item === tab; item.classList.toggle('is-active', active); item.setAttribute('aria-selected', String(active)); });
  renderSkill(tab.dataset.skill);
}));

// Clickable career/skills map
const mapNodes = {
  quality: ['Software quality is my current career focus.','I want to combine careful test design, clear defect communication and technical understanding to help teams deliver reliable software.'],
  manual: ['Manual testing builds the foundation.','Test scenarios, test cases, exploratory testing, regression checks and clear bug reports help me understand product behaviour before automating it.'],
  api: ['API and SQL skills connect the layers.','API validation and database checks help verify behaviour beyond what is visible in the user interface.'],
  testflow: ['TestFlow brings the learning together.','This in-development project is intended to connect requirements, test cases, execution records and defect tracking in one practical product.'],
  development: ['Software engineering supports better QA.','Understanding frontend, backend and database concepts helps me investigate issues, communicate with developers and test systems more effectively.']
};
const mapExplainer = document.getElementById('map-explainer');
document.querySelectorAll('.map-node').forEach(node => node.addEventListener('click', () => {
  const data = mapNodes[node.dataset.node]; if (!data || !mapExplainer) return;
  document.querySelectorAll('.map-node').forEach(item => item.classList.toggle('is-selected', item === node));
  mapExplainer.innerHTML = `<span class="map-explainer-label">${node.querySelector('span').textContent}</span><h3>${data[0]}</h3><p>${data[1]}</p>`;
}));

// Quick search (Ctrl/Cmd + K)
const searchDialog = document.getElementById('search-dialog');
const searchInput = document.getElementById('site-search');
const searchResults = document.getElementById('search-results');
const searchableItems = [
  { title: 'About me', type: 'Section', target: '#about', keywords: 'background degree computer science introduction' },
  { title: 'Projects & experiments', type: 'Section', target: '#work', keywords: 'work portfolio case studies' },
  { title: 'Pharmacy Management System', type: 'Project', project: 'pharmacy', keywords: 'research php mysql random forest prediction inventory' },
  { title: 'TestFlow', type: 'Project', project: 'testflow', keywords: 'test management react java spring boot mariadb qa' },
  { title: 'Employee History Management System', type: 'Project', project: 'employee', keywords: 'ihra access data management' },
  { title: 'Personal Portfolio Website', type: 'Project', project: 'portfolio', keywords: 'html css javascript responsive' },
  { title: 'Professional experience', type: 'Section', target: '#experience', keywords: 'icc ihra internship employment work' },
  { title: 'Technical skills', type: 'Section', target: '#skills', keywords: 'manual testing api sql playwright java jira postman' },
  { title: 'Education', type: 'Section', target: '#journey', keywords: 'wolverhampton cinec nibm degree diploma' },
  { title: 'Contact', type: 'Section', target: '#contact', keywords: 'email linkedin github connect' }
];
function showSearchResults(query = '') {
  if (!searchResults) return;
  const q = query.trim().toLowerCase();
  const matches = q ? searchableItems.filter(item => `${item.title} ${item.type} ${item.keywords}`.toLowerCase().includes(q)) : searchableItems.slice(0, 5);
  searchResults.innerHTML = matches.length ? matches.map((item, index) => `<button class="search-result" type="button" data-search-index="${searchableItems.indexOf(item)}"><strong>${item.title}</strong><span>${item.type} ↗</span></button>`).join('') : '<p class="search-hint">No matches found. Try another keyword.</p>';
  searchResults.querySelectorAll('[data-search-index]').forEach(button => button.addEventListener('click', () => runSearchResult(Number(button.dataset.searchIndex))));
}
function runSearchResult(index) {
  const item = searchableItems[index]; if (!item) return;
  searchDialog?.close();
  if (item.project) openProject(item.project);
  else if (item.target) document.querySelector(item.target)?.scrollIntoView({ behavior: 'smooth' });
}
function openSearch() { if (!searchDialog) return; showSearchResults(''); searchDialog.showModal(); setTimeout(() => searchInput?.focus(), 30); }
document.getElementById('search-open')?.addEventListener('click', openSearch);
searchInput?.addEventListener('input', () => showSearchResults(searchInput.value));
searchDialog?.addEventListener('click', event => { if (event.target === searchDialog) searchDialog.close(); });
searchDialog?.addEventListener('close', () => { if (searchInput) searchInput.value = ''; });
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); }
  if (event.key === 'Enter' && searchDialog?.open) {
    const first = searchResults?.querySelector('[data-search-index]'); if (first) first.click();
  }
});

// Small reveal treatment; content remains visible when reduced motion is requested.
const revealTargets = document.querySelectorAll('.proof-item,.project-card,.experience-entry,.education-card,.toolbelt,.skill-detail,.learning-panel');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  revealTargets.forEach(target => { target.classList.add('reveal'); observer.observe(target); });
}
