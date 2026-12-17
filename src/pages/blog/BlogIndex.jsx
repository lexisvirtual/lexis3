import React, { useMemo, useState } from 'react';
import { getPosts } from '../../utils/posts';
import BlogHeader from './components/BlogHeader';
import BlogPageLayout from './components/BlogPageLayout';
import BlogPostCard from './components/BlogPostCard';

const ALL_CATEGORY = 'Todos';

const BlogIndex = () => {
  const posts = getPosts();
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((post) => post.category).filter(Boolean)));
    return [ALL_CATEGORY, ...unique];
  }, [posts]);

  const filteredPosts = activeCategory === ALL_CATEGORY
    ? posts
    : posts.filter((post) => post.category === activeCategory);

  return (
    <BlogPageLayout
      title="Blog - Artigos sobre Fluência e Alta Performance"
      description="Dicas, estratégias e insights sobre como aprender inglês mais rápido com a metodologia Lexis."
      mainClassName="pt-48 pb-20 px-6 max-w-7xl mx-auto relative z-10"
    >
      <BlogHeader />

      {categories.length > 2 && (
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all ${activeCategory === category ? 'bg-[#fbd24c] text-[#0f172a]' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post, idx) => (
          <BlogPostCard
            key={post.slug}
            post={post}
            index={idx}
          />
        ))}
      </div>
    </BlogPageLayout>
  );
};

export default BlogIndex;
