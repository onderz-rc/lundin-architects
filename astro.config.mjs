import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Old WordPress URLs. They redirect to the new pages and stay out of the sitemap.
const redirects = {
  '/project/mordern-residence': '/projects/modern-residence',
  '/project/modern-infil-house-prototype-a': '/projects/modern-infill-house-prototype-a',
  '/project/modern-infil-house-prototype-b': '/projects/modern-infill-house-prototype-b',
  '/project/modern-infil-house-prototype-c': '/projects/modern-infill-house-prototype-c',
  '/project/[slug]': '/projects/[slug]',
  '/about-us': '/about',
  '/contact-us': '/contact',
};

export default defineConfig({
  site: 'https://lundinarchitects.com',
  trailingSlash: 'ignore',
  redirects,
  integrations: [
    // Writes sitemap-index.xml + sitemap-0.xml at build time, so new projects
    // added through the editor appear automatically.
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !path.startsWith('/project/') && !['/about-us/', '/contact-us/', '/404/'].includes(path);
      },
      serialize: (item) => {
        const path = new URL(item.url).pathname;
        item.changefreq = path === '/' || path === '/projects/' ? 'weekly' : 'monthly';
        item.priority = path === '/' ? 1.0 : path === '/projects/' ? 0.9 : path.startsWith('/projects/') ? 0.8 : 0.6;
        return item;
      },
    }),
  ],
});
