const root = document.documentElement;
const themeButton = document.getElementById('theme-toggle');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

function updateThemeButton() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
  themeButton.setAttribute('aria-pressed', String(dark));
}

updateThemeButton();
themeButton.hidden = false;
systemTheme.addEventListener('change', updateThemeButton);
themeButton.addEventListener('click', () => {
  root.dataset.theme = themeButton.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  updateThemeButton();
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch (error) { /* The selection still applies to the current page. */ }
});

const navigation = document.querySelector('.home-nav');
const menuButton = navigation.querySelector('.home-nav__toggle');
const links = document.getElementById('home-links');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  links.classList.toggle('is-collapsed', !open);
}

setMenu(false);
menuButton.hidden = false;
menuButton.addEventListener('click', () => setMenu(links.classList.contains('is-collapsed')));
links.addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => {
  if (!navigation.contains(event.target)) setMenu(false);
});
navigation.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

function highlightSection() {
  const section = location.hash || '#about';
  for (const link of links.children) {
    if (link.hash === section) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

highlightSection();
window.addEventListener('hashchange', highlightSection);

const publicationView = document.getElementById('publication-view');
const publicationsSection = document.getElementById('publications');
if (publicationView && publicationsSection) {
  const viewButtons = publicationView.querySelectorAll('button[data-view]');
  publicationView.addEventListener('click', event => {
    const button = event.target.closest('button[data-view]');
    if (!button || !publicationView.contains(button)) return;
    publicationsSection.dataset.view = button.dataset.view;
    viewButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
  publicationView.hidden = false;
}

// Keep four complete entries visible even when the text wraps on narrow screens.
const newsList = document.getElementById('news-list');
const newsLimit = 4;
if (newsList.children.length > newsLimit) {
  const latest = Array.from(newsList.children).slice(0, newsLimit);
  const observer = new ResizeObserver(() => {
    const height = latest.reduce((sum, item) => sum + item.offsetHeight, 0);
    newsList.style.setProperty('--news-height', height + 'px');
  });
  latest.forEach(item => observer.observe(item));
  newsList.tabIndex = 0;
}

// The badge keeps the last published snapshot when the metrics branch is unavailable.
const scholarBadge = document.querySelector('.scholar-badge');
if (scholarBadge) {
  fetch('https://raw.githubusercontent.com/Zhong-Chenchen/zc/scholar-metrics/_data/scholar.json', { cache: 'no-cache' })
    .then(response => {
      if (!response.ok) throw new Error('Scholar metrics unavailable');
      return response.json();
    })
    .then(data => {
      if (!Number.isSafeInteger(data.citations) || data.citations < 0 ||
          typeof data.observed_on !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data.observed_on)) return;
      document.getElementById('scholar-citation-count').textContent = data.citations.toLocaleString('en-US');
      scholarBadge.title = `Google Scholar citations recorded ${data.observed_on}`;
      scholarBadge.setAttribute('aria-label', `Google Scholar citations: ${data.citations}, recorded ${data.observed_on}`);
    })
    .catch(() => { /* Preserve the last snapshot included with the site. */ });
}
