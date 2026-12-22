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

// Мобільне меню
const menu = document.querySelector('.menu');
const desktop = window.matchMedia('(min-width: 1200px)');

document.querySelector('[data-menu-open]').addEventListener('click', () => menu.showModal());
document.querySelector('[data-menu-close]').addEventListener('click', () => menu.close());
// Меню закривається із затримкою, щоб на телефоні було видно крапку біля натиснутого пункту
let closeTimer;
menu.addEventListener('click', (event) => {
  const link = event.target.closest('.menu__link');
  if (!link) return;
  event.preventDefault();
  if (closeTimer) return;
  link.classList.add('menu__link--pressed');
  closeTimer = setTimeout(() => {
    closeTimer = null;
    link.classList.remove('menu__link--pressed');
    menu.close();
    if (location.hash === link.hash) document.querySelector(link.hash).scrollIntoView();
    else location.hash = link.hash;
  }, 200);
});
desktop.addEventListener('change', () => {
  if (desktop.matches) menu.close();
});

// iOS Safari показує :active лише за наявності обробника дотику
document.addEventListener('touchstart', () => {}, { passive: true });
