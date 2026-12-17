import React from 'react';
import { Link } from 'react-router-dom';
import BlogPageLayout from '../blog/components/BlogPageLayout';
import { getProfissoes } from '../../utils/profissoes';

const ProfissoesIndex = () => {
  const profissoes = getProfissoes();

  return (
    <BlogPageLayout
      title="Inglês para Profissionais"
      description="Veja como a Lexis Academy treina conversação real em inglês para cada profissão: executivos, advogados, médicos, TI e muitas outras."
      mainClassName="pt-48 pb-20 px-6 max-w-4xl mx-auto relative z-10"
    >
      <nav className="text-[13px] text-[var(--soft)] mb-6 flex items-center gap-2 flex-wrap">
        <Link to="/blog" className="hover:text-[var(--goldk)] transition-colors">Blog</Link>
        <span>›</span>
        <span>Inglês para Profissionais</span>
      </nav>

      <header className="mb-16">
        <h1 className="text-4xl md:text-6xl text-[var(--ink)] mb-6 ana-heading">Inglês para Profissionais</h1>
        <p className="text-lg text-[var(--soft)] max-w-2xl">
          O treino é sempre em inglês de uso geral — você já domina o vocabulário técnico da sua área. O que muda por profissão são as situações de alta pressão em que você precisa conversar sem travar. Escolha a sua abaixo.
        </p>
      </header>

      <section>
        {profissoes.map((post) => (
          <Link
            key={post.slug}
            to={`/ingles-para/${post.slug}`}
            className="group flex items-center justify-between gap-6 py-4 border-t border-[var(--line)] last:border-b"
          >
            <span className="text-[var(--ink)] font-medium group-hover:text-[var(--goldk)] transition-colors">
              {post.title}
            </span>
            <svg className="w-4 h-4 text-[var(--soft)] shrink-0 group-hover:text-[var(--gold)] group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        ))}
      </section>
    </BlogPageLayout>
  );
};

export default ProfissoesIndex;
