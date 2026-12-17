import React from 'react';
import { Link } from 'react-router-dom';

const formatDate = (date) => {
  if (!date) {
    return 'ARTIGO';
  }

  const parsed = new Date(`${date}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return 'ARTIGO';
  }

  return parsed
    .toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
    .replace('.', '')
    .toUpperCase();
};

const BlogPostCard = ({ post, index }) => {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group bg-[var(--mist)] rounded-3xl overflow-hidden hover:bg-white hover:shadow-xl transition-all duration-500 hover:transform hover:-translate-y-2 block h-full relative"
      style={{
        animation: `wordUp 0.7s var(--premium-easing) forwards ${0.5 + index * 0.1}s`,
        opacity: 0,
      }}
    >
      {post.image && (
        <div className="h-56 overflow-hidden relative">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
            loading="lazy"
          />
        </div>
      )}

      <div className="p-10">
        <div className="text-[var(--goldk)] text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
          {formatDate(post.date)}
        </div>

        <h2 className="text-2xl text-[var(--ink)] mb-4 group-hover:text-[var(--goldk)] transition-colors line-clamp-2 ana-heading">
          {post.title}
        </h2>

        <p className="text-[var(--soft)] mb-8 line-clamp-3 text-sm font-medium leading-relaxed">
          {post.description}
        </p>

        <span className="inline-flex items-center gap-2 text-[var(--ink)] text-xs font-black uppercase tracking-widest group-hover:gap-4 transition-all">
          Ler artigo
          <svg className="w-4 h-4 text-[var(--gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </div>
    </Link>
  );
};

export default BlogPostCard;
