export function parseFrontmatterValue(rawValue) {
  const trimmed = rawValue.trim();

  if (trimmed.length === 0) {
    return '';
  }

  if (trimmed === 'true') {
    return true;
  }

  if (trimmed === 'false') {
    return false;
  }

  if (trimmed === 'null') {
    return null;
  }

  const number = Number(trimmed);
  if (!Number.isNaN(number) && Number.isFinite(number)) {
    return number;
  }

  try {
    const parsed = JSON.parse(trimmed);
    return parsed;
  } catch {
    return trimmed.replace(/^['"]|['"]$/g, '');
  }
}

export function parseFrontmatter(rawContent) {
  const content = rawContent.replace(/^\uFEFF/, '');
  const match = content.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);

  if (!match) {
    return { data: {}, content: content.trim() };
  }

  const [, frontmatterText, markdownContent] = match;
  const data = {};

  frontmatterText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .forEach((line) => {
      const colonIndex = line.indexOf(':');
      if (colonIndex <= 0) {
        return;
      }

      const key = line.slice(0, colonIndex).trim();
      const value = line.slice(colonIndex + 1).trim();

      if (!key) {
        return;
      }

      data[key] = parseFrontmatterValue(value);
    });

  return {
    data,
    content: markdownContent.trim(),
  };
}

export function getPostSlugFromPath(pathname) {
  return pathname.split('/').pop().replace(/\.md$/i, '');
}

export function toPostDateIso(value) {
  if (typeof value === 'number') {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value.toISOString();
  }

  if (typeof value !== 'string') {
    return null;
  }

  const valueWithMidday = value.includes('T') ? value : `${value}T12:00:00`;
  const parsed = new Date(valueWithMidday);

  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return parsed.toISOString();
}

export function buildPostFromRaw(pathname, rawContent) {
  const slug = getPostSlugFromPath(pathname);
  const { data, content } = parseFrontmatter(rawContent);
  const dateIso = toPostDateIso(data.date);

  return {
    slug,
    ...data,
    content,
    dateIso,
  };
}
