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
      className="group bg-white/[0.03] backdrop-blur-sm border border-white/5 rounded-3xl overflow-hidden hover:border-[#fbd24c]/30 transition-all duration-500 hover:transform hover:-translate-y-2 block h-full relative"
      style={{
        animation: `wordUp 0.7s var(--premium-easing) forwards ${0.5 + index * 0.1}s`,
        opacity: 0,
      }}
    >
      {post.image && (
        <div className="h-56 overflow-hidden border-b border-white/5 relative">
          <div className="absolute inset-0 bg-[#fbd24c]/10 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 filter group-hover:grayscale-0 grayscale-[40%]"
            loading="lazy"
          />
        </div>
      )}

      <div className="p-10">
        <div className="text-[#fbd24c] text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-60 group-hover:opacity-100 transition-opacity">
          {formatDate(post.date)}
        </div>

        <h2 className="text-2xl font-black text-white mb-4 group-hover:text-[#fbd24c] transition-colors line-clamp-2 ana-heading">
          {post.title}
        </h2>

        <p className="text-slate-400 mb-8 line-clamp-3 text-sm font-medium leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
          {post.description}
        </p>

        <span className="inline-flex items-center gap-2 text-white text-xs font-black uppercase tracking-widest group-hover:gap-4 transition-all">
          Ler artigo
          <svg className="w-4 h-4 text-[#fbd24c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </span>
      </div>
    </Link>
  );
};

export default BlogPostCard;
