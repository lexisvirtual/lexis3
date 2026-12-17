// Gera public/sitemap.xml a partir das paginas estaticas (hardcoded abaixo)
// + dos arquivos de conteudo em src/content/profissoes e src/content/estados.
// Rodar de novo sempre que uma pagina nova desses tipos for adicionada.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from '../src/utils/blogParser.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://lexis.academy';
const TODAY = new Date().toISOString().slice(0, 10);

// Paginas institucionais fixas (mantidas como estavam no sitemap anterior).
const STATIC_PAGES = [
  { loc: '/', lastmod: '2026-01-26', changefreq: 'weekly', priority: '1.0' },
  { loc: '/imersao', lastmod: '2026-01-26', changefreq: 'monthly', priority: '0.9' },
  { loc: '/maestria', lastmod: '2026-01-26', changefreq: 'monthly', priority: '0.9' },
  { loc: '/the-way', lastmod: '2026-01-26', changefreq: 'monthly', priority: '0.9' },
  { loc: '/aplicacao', lastmod: '2026-01-26', changefreq: 'monthly', priority: '0.9' },
];

// Hubs/indices das paginas programaticas de SEO.
const HUB_PAGES = [
  { loc: '/ingles-para', priority: '0.8' },
  { loc: '/curso-de-ingles-online', priority: '0.8' },
];

function readContentDir(dirName, basePath) {
  const dir = path.join(ROOT, 'src', 'content', dirName);
  return fs.readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      const raw = fs.readFileSync(path.join(dir, file), 'utf-8');
      const { data } = parseFrontmatter(raw);
      const lastmod = typeof data.date === 'string' ? data.date : TODAY;
      return { loc: `${basePath}/${slug}`, lastmod, changefreq: 'monthly', priority: '0.6' };
    })
    .sort((a, b) => a.loc.localeCompare(b.loc));
}

const profissoes = readContentDir('profissoes', '/ingles-para');
const estados = readContentDir('estados', '/curso-de-ingles-online');

const urls = [
  ...STATIC_PAGES,
  ...HUB_PAGES.map((page) => ({ ...page, lastmod: TODAY, changefreq: 'weekly' })),
  ...profissoes,
  ...estados,
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${SITE}${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), xml);
console.log(`sitemap.xml gerado com ${urls.length} URLs (${profissoes.length} profissoes, ${estados.length} estados).`);
