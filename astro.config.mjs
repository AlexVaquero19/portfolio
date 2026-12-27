import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  integrations: [sitemap()],
  site: 'https://alexvaquero19.github.io',
  base: '/portfolio',
  vite: {
    plugins: [tailwindcss()],
  },
});
