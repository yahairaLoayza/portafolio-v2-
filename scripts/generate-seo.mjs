import { promises as fs } from 'node:fs';
import path from 'node:path';

async function readEnv() {
  let url = process.env.VITE_SITE_URL;
  if (!url) {
    try {
      const text = await fs.readFile(path.resolve('.env'), 'utf8');
      const line = text.split(/\r?\n/).find((item) => item.startsWith('VITE_SITE_URL='));
      if (line) url = line.slice('VITE_SITE_URL='.length).trim();
    } catch {
      url = undefined;
    }
  }
  return (url || 'https://tu-proyecto-id.web.app').replace(/\/+$/, '');
}

const site = await readEnv();
const routes = ['/', '/perfil', '/proyectos', '/proyectos/caso-estudio', '/servicios', '/contacto'];
const today = new Date().toISOString().slice(0, 10);

const urls = routes
  .map((route) => {
    const priority = route === '/' ? '1.0' : route === '/proyectos' ? '0.9' : '0.7';
    return `  <url>\n    <loc>${site}${route === '/' ? '/' : route}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`;

await fs.writeFile(path.resolve('public/sitemap.xml'), sitemap);
await fs.writeFile(path.resolve('public/robots.txt'), robots);
console.log(`SEO: sitemap.xml y robots.txt generados para ${site}`);
