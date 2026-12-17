import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';

import BlogNotFound from '../blog/components/BlogNotFound';
import BlogPageLayout from '../blog/components/BlogPageLayout';
import BlogPostArticle from '../blog/components/BlogPostArticle';
import ArticleFaqSchema from '../blog/components/ArticleFaqSchema';
import { getEstadoBySlug, getEstados } from '../../utils/estados';

const EstadoPage = () => {
  const { slug } = useParams();
  const post = getEstadoBySlug(slug);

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

    return getEstados()
      .filter((candidate) => candidate.slug !== post.slug && candidate.region === post.region)
      .slice(0, 4);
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
        basePath="/curso-de-ingles-online"
        indexPath="/blog"
        categoryPath="/curso-de-ingles-online"
        categoryLabel="Atendimento por Estado"
      />
      <BlogPostArticle
        post={post}
        markdownComponents={markdownComponents}
        relatedPosts={relatedPosts}
        relatedHrefBase="/curso-de-ingles-online/"
        categoryHref="/curso-de-ingles-online"
      />
    </BlogPageLayout>
  );
};

export default EstadoPage;
