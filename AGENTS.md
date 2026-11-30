# Project notes

## Profile photo
- The hero avatar uses `assets/profile.svg` (placeholder). To use a real photo: drop it in as `assets/profile.jpg` and update the `src` in `index.html` (hero avatar, line ~51).

## Project preview photos
- Each project card uses a placeholder photo (downloaded from picsum): `assets/project-studybuddy.jpg`, `assets/project-event.jpg`, `assets/project-portfolio.jpg`.
- To replace: drop your own jpg/png over the same filenames (keep the names) or update the `src` in the matching `<div class="project-preview">` in `index.html`. CSS uses `object-fit: cover`, so any aspect ratio works.
