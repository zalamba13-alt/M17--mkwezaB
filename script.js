document.documentElement.classList.add('js-enabled');

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const contactModalStyles = document.createElement('link');
  contactModalStyles.rel = 'stylesheet';
  contactModalStyles.href = 'modal.css';
  document.head.appendChild(contactModalStyles);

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

  // Restore the original achievements and certificate carousel.
  const achievementsSection = document.getElementById('achievements');
  const timeline = achievementsSection && achievementsSection.querySelector('.timeline');
  if (timeline) {
    timeline.innerHTML = `
      <div class="timeline-item">
        <h3>1st Place – Regional Science Fair</h3>
        <p class="date">2025</p>
        <p>Built an AI-powered study assistant app that helps students organize notes.</p>
      </div>
      <div class="timeline-item">
        <h3>Captain – School Soccer Team</h3>
        <p class="date">2024 – Present</p>
        <p>Led the team to the district finals and organized weekly practice sessions.</p>
      </div>
      <div class="timeline-item">
        <h3>Dean’s List</h3>
        <p class="date">2024 &amp; 2025</p>
        <p>Maintained a 3.9+ GPA while balancing academics and extracurricular activities.</p>
      </div>
      <div class="timeline-item">
        <h3>Volunteer of the Year</h3>
        <p class="date">2025</p>
        <p>Contributed 120+ hours teaching coding basics to younger students at the local library.</p>
      </div>`;
  }

  const carousel = document.getElementById('certCarousel');
  if (carousel) {
    const track = carousel.querySelector('.cert-track');
    const prevBtn = carousel.querySelector('.cert-prev');
    const nextBtn = carousel.querySelector('.cert-next');
    const dotsWrap = carousel.querySelector('.cert-dots');
    const cards = Array.from(track.children);
    const count = cards.length;
    let current = 0;

    const goTo = (i) => {
      current = Math.max(0, Math.min(count - 1, i));
      track.style.transform = `translateX(${-current * 100}%)`;
      dots.forEach((d, idx) => d.classList.toggle('active', idx === current));
    };

    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'cert-dot';
      dot.setAttribute('aria-label', `Go to certificate ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));
    goTo(0);
  }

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
  }

  const contactFormModal = document.getElementById('contactFormModal');
  const contactFormOpeners = document.querySelectorAll('[data-contact-open-form]');
  let lastContactOpener = null;

  const openContactFormModal = (opener) => {
    if (!contactFormModal) return;
    lastContactOpener = opener || document.activeElement;
    contactFormModal.hidden = false;
    document.body.style.overflow = 'hidden';
    const firstField = contactFormModal.querySelector('input, textarea');
    if (firstField) firstField.focus();
  };

  const closeContactFormModal = (restoreFocus = true) => {
    if (!contactFormModal) return;
    contactFormModal.hidden = true;
    document.body.style.overflow = '';
    if (restoreFocus && lastContactOpener) lastContactOpener.focus();
  };

  contactFormOpeners.forEach((opener) => {
    opener.addEventListener('click', () => openContactFormModal(opener));
  });

  if (contactFormModal) {
    contactFormModal.querySelectorAll('[data-contact-form-close]').forEach((el) => {
      el.addEventListener('click', () => closeContactFormModal());
    });
  }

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
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (contactFormModal && !contactFormModal.hidden) closeContactFormModal();
    if (contactModal && !contactModal.hidden) closeContactModal();
    if (lightbox && !lightbox.hidden) closeLightbox();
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
      const fields = contactForm.querySelectorAll('input, textarea');
      const valid = Array.from(fields).every(validateField);
      if (!valid) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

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
          closeContactFormModal(false);
          openContactModal();
        } else {
          if (data.errors) {
            Object.keys(data.errors).forEach((key) => {
              const errorEl = contactForm.querySelector(`[data-error-for="${key}"]`);
              const field = contactForm.elements.namedItem(key);
              if (errorEl) errorEl.textContent = data.errors[key];
              if (field) field.setAttribute('aria-invalid', 'true');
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
