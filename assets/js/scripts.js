(() => {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const storedTheme = localStorage.getItem('cawfy-theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  function setTheme(theme) {
    const isDark = theme === 'dark';
    root.dataset.theme = theme;
    themeToggle?.setAttribute('aria-pressed', String(isDark));
    themeToggle?.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
    themeToggle?.querySelector('i')?.classList.toggle('bi-sun-fill', isDark);
    themeToggle?.querySelector('i')?.classList.toggle('bi-moon-stars-fill', !isDark);
  }

  setTheme(storedTheme || (systemDark ? 'dark' : 'light'));
  themeToggle?.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('cawfy-theme', theme);
    setTheme(theme);
  });

  document.querySelectorAll('.navbar-collapse .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      const menu = document.querySelector('.navbar-collapse.show');
      if (menu) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealSelectors = [
      '.hero-copy', '.hero-image-wrap', '.intro .col-lg-5', '.intro .col-lg-6',
      '.section-heading', '.menu-card', '.visit-image', '.visit-panel .col-lg-5',
      '.journal-card', '.contact-section .col-lg-5', '.contact-form'
    ];
    const revealItems = document.querySelectorAll(revealSelectors.join(','));
    revealItems.forEach((item, index) => {
      item.classList.add('reveal');
      item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 90}ms`);
    });
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealItems.forEach((item) => observer.observe(item));
  }

  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      status.textContent = 'Please complete the required fields.';
      status.className = 'form-status form-error mt-3 mb-0';
      return;
    }
    form.reset();
    form.classList.remove('was-validated');
    status.textContent = 'Thanks! Your message is ready to send once this demo is connected to a form service.';
    status.className = 'form-status form-success mt-3 mb-0';
  });
})();
