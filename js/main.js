// Перемикач теми: будь-яка кнопка з атрибутом data-theme-toggle
const root = document.documentElement;
const themeToggles = document.querySelectorAll('[data-theme-toggle]');

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggles.forEach((toggle) => {
    toggle.setAttribute('aria-pressed', String(theme === 'light'));
  });
}

setTheme(root.dataset.theme);

themeToggles.forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {}
  });
});
