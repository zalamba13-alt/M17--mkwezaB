document.documentElement.classList.add('js-enabled');

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const modalStyles = document.createElement('link');
  modalStyles.rel = 'stylesheet';
  modalStyles.href = 'modal.css';
  document.head.appendChild(modalStyles);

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
    if (!navToggle || !navLinksWrap) return;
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

  const revealEls = document.querySelectorAll('.reveal, .reveal-right, .timeline-item, .project-card');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('active'));
    }
  }

  // Contact cards use lightweight inline SVGs instead of emoji or image assets.
  const iconPaths = {
    Email: '<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path>',
    GitHub: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a13 13 0 0 0-6.7 0C5.7 1.2 4.6 1.5 4.6 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22"></path>',
    Instagram: '<rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none"></circle>'
  };
  document.querySelectorAll('.contact-button').forEach((button) => {
    const label = button.querySelector('small')?.textContent.trim();
    const icon = button.querySelector('.contact-button-icon');
    if (!icon || !iconPaths[label]) return;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '22');
    svg.setAttribute('height', '22');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = iconPaths[label];
    icon.replaceChildren(svg);
  });

  // Certificate carousel.
  const carousel = document.getElementById('certCarousel');
  if (carousel) {
    const track = carousel.querySelector('.cert-track');
    const prevBtn = carousel.querySelector('.cert-prev');
    const nextBtn = carousel.querySelector('.cert-next');
    const dotsWrap = carousel.querySelector('.cert-dots');
    const cards = Array.from(track.children);
    const dots = [];
    let current = 0;

    const goTo = (index) => {
      current = Math.max(0, Math.min(cards.length - 1, index));
      track.style.transform = `translateX(${-current * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    };

    cards.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'cert-dot';
      dot.setAttribute('aria-label', `Go to certificate ${index + 1}`);
      dot.addEventListener('click', () => goTo(index));
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
    if (cards.length) goTo(0);
  }

  // Lightbox (profile photo + certificates).
  const lightbox = document.getElementById('certLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const openLightbox = (src, title) => {
    if (!lightbox) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || '';
    lightboxCaption.textContent = title || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-lightbox-img], [data-cert-img]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openLightbox(trigger.dataset.lightboxImg || trigger.dataset.certImg,
        trigger.dataset.lightboxTitle || trigger.dataset.certTitle);
    });
  });
  if (lightbox) {
    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => el.addEventListener('click', closeLightbox));
  }

  const contactFormModal = document.getElementById('contactFormModal');
  const contactModal = document.getElementById('contactModal');
  const openers = document.querySelectorAll('[data-contact-open-form]');
  let lastOpener = null;

  const closeFormModal = (restoreFocus = true) => {
    if (!contactFormModal) return;
    contactFormModal.hidden = true;
    document.body.style.overflow = '';
    if (restoreFocus && lastOpener) lastOpener.focus();
  };
  openers.forEach((opener) => opener.addEventListener('click', () => {
    lastOpener = opener;
    contactFormModal.hidden = false;
    document.body.style.overflow = 'hidden';
    contactFormModal.querySelector('input, textarea')?.focus();
  }));
  if (contactFormModal) {
    contactFormModal.querySelectorAll('[data-contact-form-close]').forEach((el) => el.addEventListener('click', () => closeFormModal()));
  }

  const closeSuccessModal = () => {
    if (!contactModal) return;
    contactModal.hidden = true;
    document.body.style.overflow = '';
    lastOpener?.focus();
  };
  const openSuccessModal = () => {
    if (!contactModal) return;
    contactModal.hidden = false;
    document.body.style.overflow = 'hidden';
    contactModal.querySelector('[data-contact-modal-close]')?.focus();
  };
  if (contactModal) {
    contactModal.querySelectorAll('[data-contact-modal-close]').forEach((el) => el.addEventListener('click', closeSuccessModal));
  }

  // Keep keyboard users inside whichever dialog is currently open.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (contactFormModal && !contactFormModal.hidden) closeFormModal();
      if (contactModal && !contactModal.hidden) closeSuccessModal();
      if (lightbox && !lightbox.hidden) closeLightbox();
      return;
    }
    if (event.key !== 'Tab') return;
    const dialog = contactModal && !contactModal.hidden ? contactModal
      : contactFormModal && !contactFormModal.hidden ? contactFormModal : null;
    if (!dialog) return;
    const focusable = Array.from(dialog.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href]'))
      .filter((element) => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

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
      event.preventDefault();
      clearErrors();
      const fields = Array.from(contactForm.querySelectorAll('input, textarea'));
      if (!fields.every(validateField)) {
        contactForm.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }
      const payload = Object.fromEntries(fields.map((field) => [field.name, field.value.trim()]));
      if (status) { status.textContent = 'Sending…'; status.className = 'contact-status'; }
      if (submitButton) submitButton.disabled = true;

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await response.json();
        if (response.ok && data.success) {
          contactForm.reset();
          clearErrors();
          if (status) { status.textContent = ''; status.className = 'contact-status'; }
          closeFormModal(false);
          openSuccessModal();
        } else {
          Object.entries(data.errors || {}).forEach(([key, message]) => {
            const errorEl = contactForm.querySelector(`[data-error-for="${key}"]`);
            const field = contactForm.elements.namedItem(key);
            if (errorEl) errorEl.textContent = message;
            if (field) field.setAttribute('aria-invalid', 'true');
          });
          if (status) { status.textContent = data.message || 'Something went wrong.'; status.className = 'contact-status error'; }
        }
      } catch (error) {
        if (status) { status.textContent = 'Network error — please try again.'; status.className = 'contact-status error'; }
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }
});
