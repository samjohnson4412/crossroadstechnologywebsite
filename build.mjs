// Builds the static site: content/*.html + src/ + public/ -> dist/
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render, trackingScript } from './src/templates.mjs';
import { site } from './src/site.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const pages = {};

for (const file of readdirSync(join(root, 'content'), { recursive: true }).filter((f) => f.endsWith('.html')).sort()) {
  const [, meta, body] = readFileSync(join(root, 'content', file), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const path = '/' + file.replace(/\.html$/, '').replace(/^index$/, '');
  pages[path] = { path, ...JSON.parse(meta), body: body.trim() };
}

rmSync(dist, { recursive: true, force: true });
cpSync(join(root, 'public'), dist, { recursive: true });

const write = (page) => {
  const out = join(dist, (page.path === '/' ? 'index' : page.path) + '.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, render(page, pages));
};
Object.values(pages).forEach(write);
write({ path: '/404', title: `Page not found | ${site.name}` });

writeFileSync(join(dist, 'main.js'), readFileSync(join(root, 'src/main.js'), 'utf8') + trackingScript());
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages).map((p) => `  <url><loc>${site.url}${p}</loc>${pages[p].updated ? `<lastmod>${pages[p].updated}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);
console.log(`Built ${Object.keys(pages).length} pages`);
