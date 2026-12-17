import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../../utils/posts';
import { getProfissoes } from '../../utils/profissoes';
import { getEstados } from '../../utils/estados';
import BlogHeader from './components/BlogHeader';
import BlogPageLayout from './components/BlogPageLayout';
import TopicCard from './components/TopicCard';

const FEATURED_CATEGORY = 'Dúvidas sobre os Cursos';

const HUB_SECTIONS = [
  { title: 'Inglês para Profissionais', basePath: '/ingles-para', getItems: getProfissoes },
  { title: 'Atendimento por Estado', basePath: '/curso-de-ingles-online', getItems: getEstados },
];

const BlogIndex = () => {
  const posts = getPosts();

  const groups = useMemo(() => {
    const byCategory = new Map();

    posts.forEach((post) => {
      const category = post.category || 'Outros';
      if (!byCategory.has(category)) {
        byCategory.set(category, []);
      }
      byCategory.get(category).push(post);
    });

    const entries = Array.from(byCategory.entries());
    entries.sort((a, b) => {
      if (a[0] === FEATURED_CATEGORY) return -1;
      if (b[0] === FEATURED_CATEGORY) return 1;
      return 0;
    });

    return entries;
  }, [posts]);

  return (
    <BlogPageLayout
      title="Blog - Artigos sobre Fluência e Alta Performance"
      description="Dicas, estratégias e insights sobre como aprender inglês mais rápido com a metodologia Lexis."
      mainClassName="pt-48 pb-20 px-6 max-w-4xl mx-auto relative z-10"
    >
      <BlogHeader />

      <div className="space-y-16">
        {groups.map(([category, categoryPosts], index) => (
          <React.Fragment key={category}>
            <section>
              <h2 className="text-xl md:text-2xl text-[var(--ink)] mb-2 ana-heading">{category}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {categoryPosts.map((post) => (
                  <TopicCard
                    key={post.slug}
                    to={`/blog/${post.slug}`}
                    title={post.title}
                    description={post.description}
                  />
                ))}
              </div>
            </section>

            {index === 0 && HUB_SECTIONS.map(({ title, basePath, getItems }) => (
              <section key={basePath}>
                <h2 className="text-xl md:text-2xl text-[var(--ink)] mb-2 ana-heading">
                  <Link to={basePath} className="hover:text-[var(--goldk)] transition-colors">{title}</Link>
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {getItems().map((item) => (
                    <TopicCard
                      key={item.slug}
                      to={`${basePath}/${item.slug}`}
                      title={item.title}
                      description={item.description}
                    />
                  ))}
                </div>
              </section>
            ))}
          </React.Fragment>
        ))}
      </div>
    </BlogPageLayout>
  );
};

export default BlogIndex;
