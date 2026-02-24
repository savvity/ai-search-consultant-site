import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://aisearchconsultant.ai',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    icon(),
    sitemap({
      filter: (page) => !page.includes('/api/'),
      changefreq: 'monthly',
      priority: 0.7,
      serialize(item) {
        const url = item.url;
        if (url.replace(/\/$/, '') === 'https://aisearchconsultant.ai') { item.priority = 1.0; item.changefreq = 'weekly'; }
        else if (url.includes('/services')) { item.priority = 0.9; }
        else if (url.includes('/about') || url.includes('/contact')) { item.priority = 0.8; }
        else if (url.includes('/blog')) { item.priority = 0.6; }
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  adapter: cloudflare(),
});
