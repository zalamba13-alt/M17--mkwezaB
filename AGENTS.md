# Project notes

## Contact form
The portfolio provides client-side validation and posts to `POST /api/contact`. The server validates name, email, and message and returns field-level errors for invalid submissions.

## Achievements / certificates
The Achievements section includes a certificate carousel (`#certCarousel`, prev/next + dots) and a lightbox (`#certLightbox`). Both the hero profile photo and certificate thumbnails open the lightbox via `data-lightbox-img` / `data-cert-img`. Logic lives in `script.js`.

## Responsive
`index.html` links both `styles.css` and `responsive.css`; the Express server serves both. Keep responsive overrides in `responsive.css`, base styles in `styles.css`.

## Scroll reveal
Elements hidden by `.js-enabled` rules (`.reveal`, `.reveal-right`, `.timeline-item`, `.project-card`) start at `opacity: 0` until an IntersectionObserver in `script.js` adds `.active`. The observer watches all four selectors. If you add new elements with a `.js-enabled` hidden state, you must add them to the observer selector too (or they stay invisible). The observer is set up inside `DOMContentLoaded`.

## Profile photo
Hero avatar uses `assets/myphoto.jpg`. Project previews use `assets/project-studybuddy.jpg`, `assets/project-event.jpg`, `assets/Portillo.png`.
