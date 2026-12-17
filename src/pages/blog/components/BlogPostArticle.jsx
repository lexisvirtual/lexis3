import React, { useContext, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link } from 'react-router-dom';
import { BlogModalContext } from '../BlogModalContext';

const FaqAccordion = ({ faq }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div>
      {faq.map((item, idx) => (
        <div key={item.q} className={`blog-faq-item${openIndex === idx ? ' open' : ''}`}>
          <button type="button" onClick={() => setOpenIndex(openIndex === idx ? null : idx)}>
            <span>{item.q}</span>
            <span className="chev" />
          </button>
          {openIndex === idx && <p>{item.a}</p>}
        </div>
      ))}
    </div>
  );
};

const BlogPostArticle = ({
  post,
  markdownComponents,
  relatedPosts = [],
  indexHref = '/blog',
  indexLabel = 'Blog',
  relatedHrefBase = '/blog/',
  categoryHref,
}) => {
  const { openModal } = useContext(BlogModalContext);
  const backHref = categoryHref || indexHref;
  const backLabel = categoryHref ? post.category : indexLabel;

  return (
    <article className="ana-prose max-w-none">
      <header className="mb-16 max-w-full overflow-hidden">
        <nav className="text-[13px] text-[var(--soft)] mb-6 flex items-center gap-2 flex-wrap">
          <Link to={indexHref} className="hover:text-[var(--goldk)] transition-colors">{indexLabel}</Link>
          {post.category && (
            <>
              <span>›</span>
              {categoryHref ? (
                <Link to={categoryHref} className="hover:text-[var(--goldk)] transition-colors">{post.category}</Link>
              ) : (
                <span>{post.category}</span>
              )}
            </>
          )}
        </nav>

        <h1 className="text-4xl md:text-6xl text-[var(--ink)] mb-10 leading-tight ana-heading hero-focus-shift">
          {post.title}
        </h1>

        {post.image && (
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-xl mt-12">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-[400px] md:h-[500px] object-cover"
              loading="eager"
            />
          </div>
        )}
      </header>

      {post.quickAnswer && (
        <div className="bg-[var(--mist)] rounded-[1.5rem] p-6 md:p-10 mb-10">
          <p className="text-[var(--goldk)] text-[10px] font-black uppercase tracking-[0.3em] mb-3">Resposta rápida</p>
          <p className="text-[var(--ink)] text-lg md:text-xl font-medium leading-relaxed">{post.quickAnswer}</p>
        </div>
      )}

      <div className="relative">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {post.content}
        </ReactMarkdown>

        {Array.isArray(post.faq) && post.faq.length > 0 && (
          <div className="mt-16 pt-16 border-t border-[var(--line)]">
            <h2 className="text-2xl md:text-3xl text-[var(--ink)] mb-4 ana-heading">Perguntas frequentes</h2>
            <FaqAccordion faq={post.faq} />
          </div>
        )}

        <div className="mt-16 text-center bg-[var(--mist)] px-6 md:px-16 py-10 md:py-16 rounded-[1.5rem] md:rounded-[2.5rem]">
          <p className="text-[var(--soft)] mb-6 font-medium">Ainda com dúvidas sobre qual curso é o seu caminho?</p>
          <button
            type="button"
            onClick={() => openModal(post.ctaCourse || '')}
            className="inline-flex items-center gap-3 bg-[var(--navy)] text-white px-8 py-4 rounded-full font-medium text-sm hover:bg-[var(--blue)] transition-all active:scale-95"
          >
            Falar com um consultor
          </button>
          <p className="text-[11px] text-[var(--soft)] mt-4 italic">Este conteúdo é informativo e não substitui uma conversa com nossa equipe sobre o seu caso.</p>
        </div>

        <div className="mt-16 pt-10 border-t border-[var(--line)] text-center">
          <Link to={backHref} className="inline-flex items-center gap-3 text-[var(--goldk)] font-medium text-sm hover:gap-4 transition-all">
            <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            Voltar para {backLabel}
          </Link>
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl text-[var(--ink)] mb-6 ana-heading">Veja também</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                to={`${relatedHrefBase}${related.slug}`}
                className="bg-[var(--mist)] rounded-2xl p-6 hover:bg-white hover:shadow-md transition-all group"
              >
                <span className="text-[var(--ink)] font-bold group-hover:text-[var(--goldk)] transition-colors">{related.title}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
};

export default BlogPostArticle;
