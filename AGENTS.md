# Project notes

## Contact
The contact section has three direct-link buttons (email / GitHub / Instagram, markup `.contact-button`) above a form. The form validates client-side and posts to `POST /api/contact`; on success it opens a confirmation modal (`#contactModal`, `.modal` styles) instead of inline status. Field errors still show inline.

## Achievements / certificates
The Achievements section includes a certificate carousel (`#certCarousel`, prev/next + dots) and a lightbox (`#certLightbox`). Both the hero profile photo and certificate thumbnails open the lightbox via `data-lightbox-img` / `data-cert-img`. Logic lives in `script.js`.

## Responsive
`index.html` links both `styles.css` and `responsive.css`; the Express server serves both. Keep responsive overrides in `responsive.css`, base styles in `styles.css`.

## Scroll reveal
Elements hidden by `.js-enabled` rules (`.reveal`, `.reveal-right`, `.timeline-item`, `.project-card`) start at `opacity: 0` until an IntersectionObserver in `script.js` adds `.active`. The observer watches all four selectors. If you add new elements with a `.js-enabled` hidden state, you must add them to the observer selector too (or they stay invisible). The observer is set up inside `DOMContentLoaded`.

## Profile photo
Hero avatar uses `assets/myphoto.jpg`. Project previews use `assets/project-studybuddy.jpg`, `assets/project-event.jpg`, `assets/Portillo.png`.
