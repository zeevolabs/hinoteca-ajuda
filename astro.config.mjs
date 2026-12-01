import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync } from 'node:fs';

// Regras do sitemap lidas do frontmatter dos artigos — valem para conteúdo futuro sem manutenção.
const dir = new URL('./src/content/articles/', import.meta.url);
const field = (file, key) =>
  readFileSync(new URL(file, dir), 'utf8').match(new RegExp(`^${key}:\\s*"?([^"\\n]+)"?`, 'm'))?.[1]?.trim();
const published = readdirSync(dir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => ({ id: f.replace(/\.md$/, ''), topic: field(f, 'topic'), draft: field(f, 'draft') === 'true', date: field(f, 'updatedDate') }))
  .filter((a) => !a.draft);
const perTopic = {};
for (const a of published) perTopic[a.topic] = (perTopic[a.topic] ?? 0) + 1;
const latest = published.map((a) => a.date).filter(Boolean).sort().at(-1);

// Subdomínio dedicado da Central de Ajuda (GitHub Pages + CNAME em public/CNAME).
export default defineConfig({
  site: 'https://ajuda.hinoteca.com.br',
  integrations: [
    sitemap({
      // Assunto com 1 artigo é quase igual ao artigo: fica noindex e fora do sitemap até ter 2.
      filter: (page) => {
        const m = page.match(/\/assuntos\/([^/]+)\/$/);
        return !(m && (perTopic[m[1]] ?? 0) < 2);
      },
      serialize: (item) => {
        const m = item.url.match(/^https:\/\/ajuda\.hinoteca\.com\.br\/([^/]+)\/$/);
        const date = published.find((a) => a.id === m?.[1])?.date ?? latest;
        return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
