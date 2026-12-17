import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import BlogPageLayout from '../blog/components/BlogPageLayout';
import TopicCard from '../blog/components/TopicCard';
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
            <div className="grid sm:grid-cols-2 gap-4">
              {regionPosts.map((post) => (
                <TopicCard
                  key={post.slug}
                  to={`/curso-de-ingles-online/${post.slug}`}
                  title={post.title}
                  description={post.description}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </BlogPageLayout>
  );
};

export default EstadosIndex;
