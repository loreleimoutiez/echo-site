for (const button of document.querySelectorAll('.copy')) {
  const label = button.textContent;
  const french = document.documentElement.lang === 'fr';
  let reset;
  button.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(button.parentElement.querySelector('code').textContent.trim());
      button.textContent = french ? 'Copié' : 'Copied';
    } catch {
      button.textContent = french ? 'Sélectionner et copier' : 'Select and copy';
    }
    reset = setTimeout(() => { button.textContent = label; }, 1800);
  });
}

function updateLanguageLinks() {
  for (const link of document.querySelectorAll('.languages a')) {
    const url = new URL(link.href);
    url.hash = location.hash;
    link.href = url.href;
  }
}

updateLanguageLinks();
window.addEventListener('hashchange', updateLanguageLinks);

const themeToggle = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === 'light' ? themeToggle.dataset.dark : themeToggle.dataset.light;
  themeColor.content = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim();
}

let theme = 'dark';
try {
  if (localStorage.getItem('echo-site-theme') === 'light') theme = 'light';
} catch {
  // The switch still works for the current page when browser storage is blocked.
}
setTheme(theme);
themeToggle.hidden = false;
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try {
    localStorage.setItem('echo-site-theme', theme);
  } catch {
    // Keep the current selection even if it cannot be saved.
  }
});
