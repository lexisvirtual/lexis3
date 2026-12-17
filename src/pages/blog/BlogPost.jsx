import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';

import BlogNotFound from './components/BlogNotFound';
import BlogPageLayout from './components/BlogPageLayout';
import BlogPostArticle from './components/BlogPostArticle';
import ArticleFaqSchema from './components/ArticleFaqSchema';
import { getPostBySlug, getPosts } from '../../utils/posts';

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  const markdownComponents = useMemo(() => ({
    h1: () => null,
    table: ({ node, ...props }) => (
      <div className="table-scroll-wrapper">
        <table {...props} />
      </div>
    ),
  }), []);

  const relatedPosts = useMemo(() => {
    if (!post || !post.category) {
      return [];
    }

    return getPosts()
      .filter((candidate) => candidate.slug !== post.slug && candidate.category === post.category)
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
      <ArticleFaqSchema post={post} />
      <BlogPostArticle
        post={post}
        markdownComponents={markdownComponents}
        relatedPosts={relatedPosts}
      />
    </BlogPageLayout>
  );
};

export default BlogPost;
