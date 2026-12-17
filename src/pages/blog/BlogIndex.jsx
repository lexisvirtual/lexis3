import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getPosts } from '../../utils/posts';
import { getProfissoes } from '../../utils/profissoes';
import { getEstados } from '../../utils/estados';
import BlogHeader from './components/BlogHeader';
import BlogPageLayout from './components/BlogPageLayout';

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
              <div>
                {categoryPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/blog/${post.slug}`}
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

            {index === 0 && HUB_SECTIONS.map(({ title, basePath, getItems }) => (
              <section key={basePath}>
                <h2 className="text-xl md:text-2xl text-[var(--ink)] mb-2 ana-heading">
                  <Link to={basePath} className="hover:text-[var(--goldk)] transition-colors">{title}</Link>
                </h2>
                <div>
                  {getItems().map((item) => (
                    <Link
                      key={item.slug}
                      to={`${basePath}/${item.slug}`}
                      className="group flex items-center justify-between gap-6 py-4 border-t border-[var(--line)] last:border-b"
                    >
                      <span className="text-[var(--ink)] font-medium group-hover:text-[var(--goldk)] transition-colors">
                        {item.title}
                      </span>
                      <svg className="w-4 h-4 text-[var(--soft)] shrink-0 group-hover:text-[var(--gold)] group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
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
