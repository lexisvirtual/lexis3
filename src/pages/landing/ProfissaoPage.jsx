import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';

import BlogNotFound from '../blog/components/BlogNotFound';
import BlogPageLayout from '../blog/components/BlogPageLayout';
import BlogPostArticle from '../blog/components/BlogPostArticle';
import ArticleFaqSchema from '../blog/components/ArticleFaqSchema';
import { getProfissaoBySlug, getProfissoes } from '../../utils/profissoes';

const ProfissaoPage = () => {
  const { slug } = useParams();
  const post = getProfissaoBySlug(slug);

  const markdownComponents = useMemo(() => ({
    h1: () => null,
    table: ({ node, ...props }) => (
      <div className="table-scroll-wrapper">
        <table {...props} />
      </div>
    ),
  }), []);

  const relatedPosts = useMemo(() => {
    if (!post) {
      return [];
    }

    return getProfissoes().filter((candidate) => candidate.slug !== post.slug).slice(0, 4);
  }, [post]);

  if (!post) {
    return <BlogNotFound />;
  }

  return (
    <BlogPageLayout
      title={post.title}
      description={post.description}
      isPost
      mainClassName="pt-32 md:pt-48 pb-32 px-6 md:px-6 max-w-4xl mx-auto relative z-10"
    >
      <ArticleFaqSchema
        post={post}
        basePath="/ingles-para"
        indexPath="/blog"
        categoryPath="/ingles-para"
        categoryLabel="Inglês para Profissionais"
      />
      <BlogPostArticle
        post={post}
        markdownComponents={markdownComponents}
        relatedPosts={relatedPosts}
        relatedHrefBase="/ingles-para/"
        categoryHref="/ingles-para"
      />
    </BlogPageLayout>
  );
};

export default ProfissaoPage;
