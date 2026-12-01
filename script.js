document.documentElement.classList.add('js-enabled');

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      const target = href === '#' ? null : document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  const scrollTop = document.getElementById('scrollTop');
  if (scrollTop) {
    const updateScrollTopVisibility = () => scrollTop.classList.toggle('show', window.scrollY > 400);
    window.addEventListener('scroll', updateScrollTopVisibility, { passive: true });
    updateScrollTopVisibility();
    scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));
  }

  const navToggle = document.querySelector('.nav-toggle');
  const navLinksWrap = document.querySelector('.nav-links');
  const closeNav = () => {
    if (!navToggle) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navLinksWrap.classList.remove('open');
  };
  if (navToggle && navLinksWrap) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navLinksWrap.classList.toggle('open', !isOpen);
    });
    navLinksWrap.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const status = document.getElementById('contactStatus');
    const submitButton = contactForm.querySelector('button[type="submit"]');

    const clearErrors = () => {
      contactForm.querySelectorAll('.field-error').forEach((el) => { el.textContent = ''; });
      contactForm.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
    };

    const validateField = (field) => {
      const value = field.value.trim();
      let error = '';
      if (field.name === 'name' && value.length < 2) error = 'Please enter at least 2 characters.';
      if (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Please enter a valid email address.';
      if (field.name === 'message' && value.length < 10) error = 'Please enter at least 10 characters.';
      const errorEl = contactForm.querySelector(`[data-error-for="${field.name}"]`);
      if (errorEl) errorEl.textContent = error;
      field.setAttribute('aria-invalid', String(Boolean(error)));
      return !error;
    };

    contactForm.querySelectorAll('input, textarea').forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    contactForm.addEventListener('submit', async (event) => {
      event.preventEvent();
    });
  }
});
