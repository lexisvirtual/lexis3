import React, { useContext, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link } from 'react-router-dom';
import { BlogModalContext } from '../BlogModalContext';

const FaqAccordion = ({ faq }) => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {faq.map((item, idx) => (
        <div key={item.q} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-all hover:border-[#fbd24c]/30">
          <button
            type="button"
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            className="w-full p-6 text-left flex justify-between items-center gap-4"
          >
            <span className={`font-bold text-lg ${openIndex === idx ? 'text-[#fbd24c]' : 'text-white'}`}>{item.q}</span>
            <span className={`text-[#fbd24c] shrink-0 transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </span>
          </button>
          <div className={`transition-all duration-300 ${openIndex === idx ? 'max-h-96 opacity-100 p-6 pt-0' : 'max-h-0 opacity-0 overflow-hidden'}`}>
            <p className="text-slate-400 font-medium leading-relaxed">{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

const BlogPostArticle = ({ post, markdownComponents, relatedPosts = [] }) => {
  const { openModal } = useContext(BlogModalContext);

  return (
    <article className="ana-prose prose prose-invert prose-lg max-w-none">
      <header className="mb-16 text-center max-w-full overflow-hidden">
        <div className="text-[#fbd24c] text-[10px] font-black uppercase tracking-[0.3em] mb-6 opacity-60">
          {post.category || 'Blog Lexis'} • <time className="font-mono">{post.date}</time>
        </div>

        <h1 className="text-4xl md:text-6xl font-black text-white mb-10 leading-tight ana-heading hero-focus-shift">
          {post.title}
        </h1>

        {post.image && (
          <div
            className="relative group rounded-[2.5rem] overflow-hidden shadow-2xl mt-12 border border-white/5 reveal active"
            style={{ animationDelay: '0.4s' }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-40"></div>
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-[400px] md:h-[500px] object-cover filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              loading="eager"
            />
          </div>
        )}
      </header>

      {post.quickAnswer && (
        <div className="bg-[#fbd24c]/[0.06] border border-[#fbd24c]/25 rounded-[1.5rem] p-6 md:p-10 mb-10 reveal active">
          <p className="text-[#fbd24c] text-[10px] font-black uppercase tracking-[0.3em] mb-3">Resposta rápida</p>
          <p className="text-white text-lg md:text-xl font-medium leading-relaxed">{post.quickAnswer}</p>
        </div>
      )}

      <div className="bg-white/[0.02] backdrop-blur-sm border border-white/5 p-3 md:p-16 rounded-[1rem] md:rounded-[3rem] shadow-2xl relative overflow-hidden reveal active" style={{ animationDelay: '0.6s' }}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#fbd24c]/5 rounded-full blur-[100px] -mr-32 -mt-32"></div>

        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {post.content}
        </ReactMarkdown>

        {Array.isArray(post.faq) && post.faq.length > 0 && (
          <div className="mt-16 pt-16 border-t border-white/5">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-8 ana-heading">Perguntas frequentes</h2>
            <FaqAccordion faq={post.faq} />
          </div>
        )}

        <div className="mt-16 pt-16 border-t border-white/5 text-center bg-white/[0.02] -mx-3 md:-mx-16 -mb-3 md:-mb-16 px-6 md:px-16 pb-10 md:pb-16 rounded-b-[1rem] md:rounded-b-[3rem]">
          <p className="text-white/60 mb-6 font-medium">Ainda com dúvidas sobre qual curso é o seu caminho?</p>
          <button
            type="button"
            onClick={() => openModal(post.ctaCourse || '')}
            className="inline-flex items-center gap-3 bg-[#fbd24c] text-[#0f172a] px-8 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-yellow-400 transition-all active:scale-95"
          >
            Falar com um consultor
          </button>
          <p className="text-[11px] text-slate-500 mt-4 italic">Este conteúdo é informativo e não substitui uma conversa com nossa equipe sobre o seu caso.</p>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#fbd24c] to-[#f59e0b] flex items-center justify-center font-black text-[#0f172a]">L</div>
            <div>
              <p className="text-white font-black text-xs uppercase tracking-widest">Equipe Lexis</p>
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-tighter">Authority & Intelligence</p>
            </div>
          </div>

          <Link to="/blog" className="inline-flex items-center gap-3 text-[#fbd24c] font-black uppercase tracking-widest text-[10px] hover:gap-5 transition-all">
            <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            Voltar para o Índice
          </Link>
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <div className="mt-16 reveal active">
          <h2 className="text-xl font-black text-white mb-6 uppercase tracking-widest">Veja também</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                to={`/blog/${related.slug}`}
                className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 hover:border-[#fbd24c]/30 transition-all group"
              >
                <span className="text-white font-bold group-hover:text-[#fbd24c] transition-colors">{related.title}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};

export default BlogPostArticle;
