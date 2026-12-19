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

const imageDialog = document.getElementById('publication-image-dialog');
if (publicationsSection && imageDialog && typeof imageDialog.showModal === 'function') {
  const dialogImage = imageDialog.querySelector('img');
  publicationsSection.querySelectorAll('.paper-card__image-link').forEach(link => link.setAttribute('aria-haspopup', 'dialog'));
  publicationsSection.addEventListener('click', event => {
    const imageLink = event.target.closest('.paper-card__image-link');
    if (!imageLink || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const thumbnail = imageLink.querySelector('img');
    dialogImage.src = imageLink.href;
    dialogImage.alt = thumbnail.alt;
    imageDialog.setAttribute('aria-label', imageLink.getAttribute('aria-label'));
    if (!imageDialog.open) imageDialog.showModal();
  });
  imageDialog.querySelector('.publication-image-dialog__close').addEventListener('click', () => imageDialog.close());
  imageDialog.addEventListener('click', event => {
    if (event.target === imageDialog) imageDialog.close();
  });
  imageDialog.addEventListener('close', () => dialogImage.removeAttribute('src'));
}

function copyWithSelection(text) {
  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.cssText = 'position:fixed;left:-9999px;top:0';
  const activeDialog = document.querySelector('dialog[open]');
  (activeDialog || document.body).append(field);
  field.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch (error) { /* Show manual-copy guidance below. */ }
  field.remove();
  if (previousFocus) previousFocus.focus();
  return copied;
}

async function copyCitationText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(text); return true; } catch (error) { /* Try the selection fallback. */ }
  }
  return copyWithSelection(text);
}

const citationDialog = document.getElementById('publication-citation-dialog');
if (publicationsSection && citationDialog && typeof citationDialog.showModal === 'function') {
  const formatButtons = citationDialog.querySelectorAll('button[data-citation-format]');
  const code = citationDialog.querySelector('pre code');
  const status = citationDialog.querySelector('[role="status"]');
  let citationValues = {};

  function setCitationFormat(format) {
    code.textContent = citationValues[format] || '';
    formatButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.citationFormat === format)));
    status.textContent = '';
  }

  publicationsSection.querySelectorAll('.paper-card__open-citation').forEach(button => {
    button.nextElementSibling.hidden = true;
    button.hidden = false;
  });
  publicationsSection.addEventListener('click', event => {
    const button = event.target.closest('.paper-card__open-citation');
    if (!button) return;
    const content = button.nextElementSibling.querySelector('.paper-card__citation-content');
    const bibtex = content.querySelector('pre code');
    citationValues = { bibtex: bibtex ? bibtex.textContent : '', formatted: content.querySelector('p').textContent.trim() };
    citationDialog.querySelector('#citation-dialog-paper').textContent = button.dataset.paper;
    citationDialog.querySelector('[data-citation-format="bibtex"]').hidden = !bibtex;
    setCitationFormat(bibtex ? 'bibtex' : 'formatted');
    if (!citationDialog.open) citationDialog.showModal();
  });
  formatButtons.forEach(button => button.addEventListener('click', () => setCitationFormat(button.dataset.citationFormat)));
  citationDialog.querySelector('.publication-citation-dialog__copy').addEventListener('click', async () => {
    const copied = await copyCitationText(code.textContent);
    status.textContent = copied ? 'Copied!' : 'Select and copy the text above.';
  });
  citationDialog.querySelector('.publication-citation-dialog__close').addEventListener('click', () => citationDialog.close());
  citationDialog.addEventListener('click', event => {
    if (event.target === citationDialog) citationDialog.close();
  });
} else if (publicationsSection) {
  publicationsSection.querySelectorAll('.paper-card__copy-bibtex').forEach(button => { button.hidden = false; });
  publicationsSection.addEventListener('click', async event => {
    const button = event.target.closest('.paper-card__copy-bibtex');
    if (!button) return;
    const content = button.closest('.paper-card__citation-content');
    const copied = await copyCitationText(content.querySelector('pre code').textContent);
    content.querySelector('.paper-card__copy-status').textContent = copied ? 'Copied!' : 'Select and copy the BibTeX below.';
  });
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
