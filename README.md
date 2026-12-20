# Lundin Architects

Website for Lundin Architects LLC.

## Adding or editing a project (no code)
1. Go to **app.pagescms.org** and sign in with GitHub.
2. Open **lundin-architects** → **Projects**.
3. Click **Add an entry**, fill in the name, type and description, and upload photos.
4. Click **Save**. The live site updates in about two minutes.

Photos can be uploaded straight from a camera or phone: every build rotates, resizes
(max 2000px) and compresses them automatically (`scripts/optimize-images.mjs`).

## For developers
```
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # optimize photos, then production build into dist/
```
Hosting: Cloudflare Workers (static assets from `dist/`, see `wrangler.jsonc`). Every push to `main` deploys.
