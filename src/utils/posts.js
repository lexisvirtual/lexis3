import { buildPostFromRaw } from './blogParser';

const rawModules = import.meta.glob('/src/posts/*.md', { query: '?raw', import: 'default', eager: true });

/**
 * Cached normalized posts to avoid reparsing markdown on every render.
 * Keeps full source-compatible API while improving render performance.
 */
let cachedPosts = null;
let cachedPostsBySlug = null;

function parsePosts() {
  const posts = Object.entries(rawModules).map(([pathname, rawContent]) => buildPostFromRaw(pathname, rawContent));

  posts.sort((a, b) => {
    const dateA = a.dateIso ? new Date(a.dateIso).getTime() : 0;
    const dateB = b.dateIso ? new Date(b.dateIso).getTime() : 0;

    if (dateA === dateB) {
      return a.slug.localeCompare(b.slug);
    }

    return dateB - dateA;
  });

  const postsBySlug = new Map();
  posts.forEach((post) => {
    postsBySlug.set(post.slug, post);
  });

  cachedPosts = posts;
  cachedPostsBySlug = postsBySlug;
}

export function getPosts() {
  if (!cachedPosts) {
    parsePosts();
  }

  return cachedPosts;
}

export function getPostBySlug(slug) {
  if (!cachedPostsBySlug) {
    parsePosts();
  }

  return cachedPostsBySlug.get(slug);
}

export function __resetPostCache() {
  cachedPosts = null;
  cachedPostsBySlug = null;
}
