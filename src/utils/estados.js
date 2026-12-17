import { buildPostFromRaw } from './blogParser';

const rawModules = import.meta.glob('/src/content/estados/*.md', { query: '?raw', import: 'default', eager: true });

let cached = null;
let cachedBySlug = null;

function parse() {
  const items = Object.entries(rawModules).map(([pathname, rawContent]) => buildPostFromRaw(pathname, rawContent));
  items.sort((a, b) => a.title.localeCompare(b.title));

  cached = items;
  cachedBySlug = new Map(items.map((item) => [item.slug, item]));
}

export function getEstados() {
  if (!cached) {
    parse();
  }

  return cached;
}

export function getEstadoBySlug(slug) {
  if (!cachedBySlug) {
    parse();
  }

  return cachedBySlug.get(slug);
}
