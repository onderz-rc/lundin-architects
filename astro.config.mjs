import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lundinarchitects.com',
  trailingSlash: 'ignore',
  // Keep old WordPress URLs working (search results, bookmarks).
  redirects: {
    '/project/mordern-residence': '/projects/modern-residence',
    '/project/modern-infil-house-prototype-a': '/projects/modern-infill-house-prototype-a',
    '/project/modern-infil-house-prototype-b': '/projects/modern-infill-house-prototype-b',
    '/project/modern-infil-house-prototype-c': '/projects/modern-infill-house-prototype-c',
    '/project/[slug]': '/projects/[slug]',
    '/about-us': '/about',
    '/contact-us': '/contact',
  },
});
