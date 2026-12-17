import React from 'react';
import { Helmet } from 'react-helmet-async';

const ArticleFaqSchema = ({ post, basePath = '/blog', indexPath = basePath, indexLabel = 'Blog' }) => {
  if (!post) {
    return null;
  }

  const url = `https://lexis.academy${basePath}/${post.slug}`;

  const graph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://lexis.academy/' },
        { '@type': 'ListItem', position: 2, name: indexLabel, item: `https://lexis.academy${indexPath}` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
    {
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      datePublished: post.dateIso || undefined,
      dateModified: post.dateIso || undefined,
      mainEntityOfPage: url,
      inLanguage: 'pt-BR',
      author: { '@type': 'Organization', name: post.author || 'Lexis Academy' },
      publisher: {
        '@type': 'Organization',
        name: post.publisher || 'Lexis English Academy',
        logo: { '@type': 'ImageObject', url: 'https://lexis.academy/logo.png' },
      },
    },
  ];

  if (Array.isArray(post.faq) && post.faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: post.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}
      </script>
    </Helmet>
  );
};

export default ArticleFaqSchema;
