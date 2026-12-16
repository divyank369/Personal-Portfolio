const themeToggle = document.querySelector('.theme-toggle');
const page = document.documentElement;

function updateThemeButton() {
  const isLight = page.dataset.theme === 'light';
  themeToggle.textContent = isLight ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
}

themeToggle.addEventListener('click', () => {
  page.dataset.theme = page.dataset.theme === 'light' ? 'dark' : 'light';
  updateThemeButton();
  try {
    localStorage.setItem('portfolio-theme', page.dataset.theme);
  } catch {}
});

updateThemeButton();
themeToggle.hidden = false;
