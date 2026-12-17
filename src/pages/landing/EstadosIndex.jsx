import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import BlogPageLayout from '../blog/components/BlogPageLayout';
import { getEstados } from '../../utils/estados';

const REGION_ORDER = ['Nordeste', 'Sudeste', 'Sul', 'Centro-Oeste', 'Norte'];

const EstadosIndex = () => {
  const estados = getEstados();

  const groups = useMemo(() => {
    const byRegion = new Map();

    estados.forEach((post) => {
      const region = post.region || 'Outros';
      if (!byRegion.has(region)) {
        byRegion.set(region, []);
      }
      byRegion.get(region).push(post);
    });

    return REGION_ORDER
      .filter((region) => byRegion.has(region))
      .map((region) => [region, byRegion.get(region)]);
  }, [estados]);

  return (
    <BlogPageLayout
      title="Atendimento por Estado"
      description="A Lexis Academy recebe alunos de todo o Brasil para a Imersão presencial em São Carlos (SP), ou para a Maestria 100% online. Veja o seu estado."
      mainClassName="pt-48 pb-20 px-6 max-w-4xl mx-auto relative z-10"
    >
      <nav className="text-[13px] text-[var(--soft)] mb-6 flex items-center gap-2 flex-wrap">
        <Link to="/blog" className="hover:text-[var(--goldk)] transition-colors">Blog</Link>
        <span>›</span>
        <span>Atendimento por Estado</span>
      </nav>

      <header className="mb-16">
        <h1 className="text-4xl md:text-6xl text-[var(--ink)] mb-6 ana-heading">Atendimento por Estado</h1>
        <p className="text-lg text-[var(--soft)] max-w-2xl">
          A Lexis Academy recebe alunos de todo o Brasil em São Carlos (SP) para a Imersão presencial — uma experiência parecida com um intercâmbio, sem sair do país — ou para a Maestria, 100% online. Encontre o seu estado abaixo.
        </p>
      </header>

      <div className="space-y-16">
        {groups.map(([region, regionPosts]) => (
          <section key={region}>
            <h2 className="text-xl md:text-2xl text-[var(--ink)] mb-2 ana-heading">{region}</h2>
            <div>
              {regionPosts.map((post) => (
                <Link
                  key={post.slug}
                  to={`/curso-de-ingles-online/${post.slug}`}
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
            </div>
          </section>
        ))}
      </div>
    </BlogPageLayout>
  );
};

export default EstadosIndex;
