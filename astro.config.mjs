import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Subdomínio dedicado da central de ajuda (GitHub Pages + CNAME em public/CNAME).
export default defineConfig({
  site: 'https://ajuda.hinoteca.com.br',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
