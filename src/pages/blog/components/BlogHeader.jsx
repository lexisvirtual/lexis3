import React from 'react';
import { Link } from 'react-router-dom';

const BlogHeader = () => {
  return (
    <header className="mb-24 text-center">
      <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight ana-heading">
        {['Lexis', 'Intel'].map((word, i) => (
          <span key={word} className="word-stagger" style={{ animationDelay: `${i * 100}ms` }}>
            {word === 'Intel' ? (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fbd24c] to-[#f59e0b]">{word}</span>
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
          className="text-[10px] font-black uppercase tracking-[0.2em] text-[#fbd24c]/40 hover:text-[#fbd24c] transition-all"
        >
          Admin Pauta
        </Link>
      </div>

      <p
        className="text-xl text-slate-400 max-w-2xl mx-auto font-medium transition-all duration-700 delay-300 opacity-0 entrance-ready"
        style={{ animation: 'wordUp 0.8s var(--premium-easing) forwards 0.4s' }}
      >
        Estratégias de guerra para quem não tem tempo a perder com métodos tradicionais.
      </p>
    </header>
  );
};

export default BlogHeader;
