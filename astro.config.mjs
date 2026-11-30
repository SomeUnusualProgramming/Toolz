import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';

// TODO: replace with the real domain before the first deploy (canonical URLs, sitemap and hreflang depend on it).
export default defineConfig({
  site: 'https://example.com',
  trailingSlash: 'always',
  redirects: { '/': '/en/' },
  integrations: [preact(), sitemap()],
});
