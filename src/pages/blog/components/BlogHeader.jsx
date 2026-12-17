import React from 'react';
import { Link } from 'react-router-dom';

const BlogHeader = () => {
  return (
    <header className="mb-24 text-center">
      <h1 className="text-5xl md:text-7xl text-[var(--ink)] mb-6 ana-heading">
        {['Lexis', 'Intel'].map((word, i) => (
          <span key={word} className="word-stagger" style={{ animationDelay: `${i * 100}ms` }}>
            {word === 'Intel' ? (
              <span className="blog-en text-[var(--goldk)]">{word}</span>
            ) : (
              word
            )}
            &nbsp;
          </span>
        ))}
      </h1>

      <div className="flex justify-center gap-4 mb-6">
        <Link
          to="/blog/pauta"
          className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--soft)]/50 hover:text-[var(--goldk)] transition-all"
        >
          Admin Pauta
        </Link>
      </div>

      <p
        className="text-xl text-[var(--soft)] max-w-2xl mx-auto font-medium transition-all duration-700 delay-300 opacity-0 entrance-ready"
        style={{ animation: 'wordUp 0.8s var(--premium-easing) forwards 0.4s' }}
      >
        Estratégias de guerra para quem não tem tempo a perder com métodos tradicionais.
      </p>
    </header>
  );
};

export default BlogHeader;
