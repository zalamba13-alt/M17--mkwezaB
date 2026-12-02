# Project notes

## Hosting and contact
The static portfolio deploys on Vercel. Vercel's `api/contact.js` and local Express `/api/contact` share validation and Supabase insert logic in `lib/contact-handler.js`. Configure `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as server-only environment variables. Never put the service-role key in client-side code or commit it.

Run `supabase/schema.sql` in the Supabase SQL editor to create the `contact_messages` table. The table has RLS enabled with no browser-role access. Keep contact form labels and fields in sync with the API validation.

## Achievements / certificates
The Achievements section includes the original timeline and certificate carousel (`#certCarousel`, prev/next + dots) in `index.html`. Both the hero profile photo and certificate thumbnails open `#certLightbox`. Do not replace personal claims without confirmation.

## Responsive
`index.html` links `styles.css` and `responsive.css`; modal styles are in `modal.css`.

## Scroll reveal
Reveal elements use `.active` classes from `script.js` and IntersectionObserver. Keep no-JavaScript and reduced-motion behavior usable.

## Contact icons
Contact card icon marks are generated as inline SVG in `script.js`; no extra image files are required.
