// Поява блоків під час прокрутки та лічильник відгуків
if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const STEP = 90;

  const blocks = [
    '.hero__word', '.hero__button', '.hero__services', '.hero__brand',
    '.about__label', '.about__title', '.about__tagline', '.about__intro', '.about__note', '.about__statement',
    '.services__label', '.services__title', '.services__subtitle', '.services__text', '.services__button',
    '.portfolio__label', '.portfolio__title', '.portfolio__lead',
    '.process__label', '.process__title', '.process__step', '.process__mark',
    '.testimonials__label', '.testimonials__title', '.testimonials__summary', '.testimonials__count',
    '.testimonials__avatars',
    '.booking__title', '.booking__panel', '.booking__note',
    '.footer__slogan', '.footer__contacts', '.footer__wordmark', '.footer__bar', '.footer__nav',
    '.footer__copyright',
  ];
  const pictures = ['.hero__collage', '.about__figure', '.portfolio__item'];
  const lists = ['.services__list', '.testimonials__list'];

  const show = (element, delay) => {
    element.style.setProperty('--reveal-delay', `${delay}ms`);
    element.classList.replace('reveal', 'reveal--visible');
    element.addEventListener('animationend', function done(event) {
      if (event.target !== element) return;
      element.classList.remove('reveal--visible', 'reveal--zoom');
      element.style.removeProperty('--reveal-delay');
      element.removeEventListener('animationend', done);
    });
  };

  // Блоки, що з'явилися одночасно, виходять по черзі
  const observer = new IntersectionObserver((entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry, index) => {
        observer.unobserve(entry.target);
        show(entry.target, index * STEP);
      });
  }, { rootMargin: '0px 0px -24px 0px' });

  const hide = (element, modifier) => {
    element.classList.add('reveal');
    if (modifier) element.classList.add(modifier);
    observer.observe(element);
  };

  document.querySelectorAll(blocks.join()).forEach((element) => hide(element));
  document.querySelectorAll(pictures.join()).forEach((element) => hide(element, 'reveal--zoom'));
  // Стрічку зі свайпом показуємо цілою, щоб картки не з'являлися лише під час гортання
  document.querySelectorAll(lists.join()).forEach((list) => {
    if (list.scrollWidth > list.clientWidth + 1) hide(list);
    else [...list.children].forEach((item) => hide(item));
  });

  // 1250+ дораховується, коли стає видимим
  const counter = document.querySelector('.testimonials__count');
  const [, total, suffix] = counter.textContent.trim().match(/^(\d+)(.*)$/);
  const countObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    countObserver.disconnect();
    counter.style.minWidth = `${counter.offsetWidth}px`;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / 1600, 1);
      counter.textContent = `${Math.round(total * (1 - (1 - progress) ** 3))}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
      else counter.style.removeProperty('min-width');
    };
    requestAnimationFrame(tick);
  }, { threshold: 1 });
  countObserver.observe(counter);
}
