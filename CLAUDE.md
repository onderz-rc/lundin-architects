# Lundin Architects website

Static site for Lundin Architects LLC (lundinarchitects.com), built with Astro.

## Where things live
- `src/content/projects/*.md` — one file per project. Front matter holds the facts (title, category, status, location, year, cover, gallery, credits); the body is the description.
- `src/data/site.json` — firm info used on About, Contact and the footer.
- `public/images/` — uploaded photos (one folder per project: `public/images/projects/<slug>/`).
- `.pages.yml` — Pages CMS config. Field names must stay in sync with `src/content.config.ts`.
- `src/styles/global.css` — all styling.

## Rules
- The site owner (Rick) edits content through Pages CMS. Keep the content model simple and don't add required fields without updating `.pages.yml`.
- Residential work leads; commercial work stays available but less prominent.
- Projects with no photos must still render (placeholders are built in).
- Old WordPress URLs (`/project/<slug>/`, `/about-us/`, `/contact-us/`) redirect via `astro.config.mjs`. Keep them.
- Run `npm run build` before committing to confirm it builds.
