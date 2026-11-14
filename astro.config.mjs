import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vikstudios.com',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
