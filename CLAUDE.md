# Lundin Architects website

Static site for Lundin Architects LLC (lundinarchitects.com), built with Astro.

## Where things live
- `src/content/projects/*.md` — one file per project. Front matter holds the facts (title, category, status, location, year, cover, gallery, credits); the body is the description.
- `src/data/site.json` — firm info used on About, Contact and the footer.
- `public/images/` — uploaded photos (one folder per project: `public/images/projects/<slug>/`).
- `.pages.yml` — Pages CMS config. Field names must stay in sync with `src/content.config.ts`.
- `src/styles/global.css` — all styling.

## Design ("Gallery" direction, chosen Dec 2026)
- White background, black type, photos carry the page. Font: Space Grotesk.
- Keep the original green LA logo (`public/brand/la-mark.png`) unchanged.
- Logo green `#99CC00` is an accent only (logo, active nav underline, arrows, lightbox hover). Under 10% of any page; never backgrounds or large areas.

## Rules
- The site owner (Rick) edits content through Pages CMS. Keep the content model simple and don't add required fields without updating `.pages.yml`.
- Residential work leads; commercial work stays available but less prominent.
- Projects with no photos must still render (placeholders are built in).
- Project pages: desktop (>700px) uses the original layout — large main photo, text, then photo grid. Phones (≤700px) use the swipe slider with dots.
- Project slider on phones: landscape photos crop to fill a 4:3 frame; portrait photos (detected at build time) are never cropped.
- Old WordPress URLs (`/project/<slug>/`, `/about-us/`, `/contact-us/`) redirect via `astro.config.mjs`. Keep them.
- Sitemap: `@astrojs/sitemap` writes `/sitemap-index.xml` at build (old redirect URLs and 404 filtered out in `astro.config.mjs`); `public/robots.txt` points to it. New projects are included automatically.
- Link previews use `public/og-image.jpg` (1200x630: Red Cedar Lake Home + LA logo, bottom left) on every page; tags live in `src/layouts/Base.astro`.
- Photos are optimized at build time (`scripts/optimize-images.mjs`): rotate, max 2000px, recompress. Never ask Rick to resize photos.
- Run `npm run build` before committing to confirm it builds.
