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

  // Scroll reveal (About paragraphs, cards, timeline items, project cards)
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

  // Certificate carousel
  const carousel = document.getElementById('certCarousel');
  if (carousel) {
    const track = carousel.querySelector('.cert-track');
    const prevBtn = carousel.querySelector('.cert-prev');
    const nextBtn = carousel.querySelector('.cert-next');
    const dotsWrap = carousel.querySelector('.cert-dots');
    const cards = Array.from(track.children);
    const count = cards.length;
    let current = 0;

    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'cert-dot';
      dot.setAttribute('aria-label', `Go to certificate ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    const goTo = (i) => {
      current = Math.max(0, Math.min(count - 1, i));
      track.style.transform = `translateX(${-current * 100}%)`;
      dots.forEach((d, idx) => d.classList.toggle('active', idx === current));
    };

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    goTo(0);
  }

  // Lightbox (profile photo + certificates)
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
      const src = trigger.dataset.lightboxImg || trigger.dataset.certImg;
      const title = trigger.dataset.lightboxTitle || trigger.dataset.certTitle;
      openLightbox(src, title);
    });
  });

  if (lightbox) {
    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => el.addEventListener('click', closeLightbox));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // Contact success modal
  const contactModal = document.getElementById('contactModal');
  const openContactModal = () => {
    if (!contactModal) return;
    contactModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const closeContactModal = () => {
    if (!contactModal) return;
    contactModal.hidden = true;
    document.body.style.overflow = '';
  };
  if (contactModal) {
    contactModal.querySelectorAll('[data-contact-modal-close]').forEach((el) => el.addEventListener('click', closeContactModal));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !contactModal.hidden) closeContactModal();
    });
  }

  // Contact form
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
      const fields = contactForm.querySelectorAll('input, textarea');
      const valid = Array.from(fields).every(validateField);
      if (!valid) return;

      const payload = {};
      fields.forEach((field) => { payload[field.name] = field.value.trim(); });

      if (status) { status.textContent = 'Sending…'; status.className = 'contact-status'; }
      if (submitButton) submitButton.disabled = true;

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok && data.success) {
          contactForm.reset();
          clearErrors();
          if (status) { status.textContent = ''; status.className = 'contact-status'; }
          openContactModal();
        } else {
          if (data.errors) {
            Object.keys(data.errors).forEach((key) => {
              const errorEl = contactForm.querySelector(`[data-error-for="${key}"]`);
              if (errorEl) errorEl.textContent = data.errors[key];
            });
          }
          if (status) { status.textContent = data.message || 'Something went wrong.'; status.className = 'contact-status error'; }
        }
      } catch (err) {
        if (status) { status.textContent = 'Network error — please try again.'; status.className = 'contact-status error'; }
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }
});
