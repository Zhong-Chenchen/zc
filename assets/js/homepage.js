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

const newsButton = document.querySelector('.news-toggle');
const earlierNews = document.querySelectorAll('#news-list li:nth-child(n+3)');

function showAllNews(expanded) {
  for (const item of earlierNews) item.hidden = !expanded;
  newsButton.setAttribute('aria-expanded', String(expanded));
  newsButton.querySelector('span').textContent = expanded ? 'Show less' : 'All news';
}

if (earlierNews.length) {
  showAllNews(false);
  newsButton.hidden = false;
  newsButton.addEventListener('click', () => showAllNews(earlierNews[0].hidden));
}
