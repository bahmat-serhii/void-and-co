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
    // Плавний перехід між темами, якщо браузер це вміє
    const smooth = document.startViewTransition
      && window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    if (smooth) document.startViewTransition(() => setTheme(theme));
    else setTheme(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {}
  });
});

// Мобільне меню
const menu = document.querySelector('.menu');
const desktop = window.matchMedia('(min-width: 1200px)');

document.querySelectorAll('[data-menu-open]').forEach((button) => {
  button.addEventListener('click', () => menu.showModal());
});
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

// Форма заявки
const bookingForm = document.querySelector('.booking__form');
const bookingStatus = bookingForm.querySelector('.booking__status');
const bookingButton = bookingForm.querySelector('.booking__button');
const bookingFields = [...bookingForm.querySelectorAll('.booking__field')];
const bookingMessage = bookingForm.querySelector('.booking__field--message');

// Власні повідомлення замість браузерних; без JS лишається стандартна перевірка
bookingForm.noValidate = true;

const fitMessage = () => {
  bookingMessage.style.height = 'auto';
  bookingMessage.style.height = `${bookingMessage.scrollHeight}px`;
};

const showStatus = (text) => {
  bookingStatus.textContent = text;
};

const isFilled = (field) => field.value.trim() !== '' && field.validity.valid;

bookingMessage.addEventListener('input', fitMessage);
window.addEventListener('resize', fitMessage);

bookingForm.addEventListener('input', (event) => {
  event.target.removeAttribute('aria-invalid');
  showStatus('');
});

bookingForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const invalid = bookingFields.filter((field) => !isFilled(field));
  bookingFields.forEach((field) => field.setAttribute('aria-invalid', String(invalid.includes(field))));
  if (invalid.length) {
    showStatus(invalid.map((field) => field.dataset.error).join(' '));
    invalid[0].focus();
    return;
  }

  const action = bookingForm.getAttribute('action');
  // Поки ID Formspree не заданий, нічого не надсилаємо й не повідомляємо про успіх
  if (action.includes('МІЙ_ID')) {
    showStatus('The form is not connected yet, so your message was not sent.');
    return;
  }

  bookingButton.disabled = true;
  showStatus('Sending…');
  try {
    const response = await fetch(action, {
      method: 'POST',
      body: new FormData(bookingForm),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(response.status);
    bookingForm.reset();
    fitMessage();
    showStatus('Thank you! Your message has been sent.');
  } catch {
    showStatus('Something went wrong and your message was not sent. Please try again.');
  } finally {
    bookingButton.disabled = false;
  }
});

// Рік у копірайті
document.querySelector('[data-year]').textContent = new Date().getFullYear();
