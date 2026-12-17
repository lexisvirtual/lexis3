import React from 'react';
import { Link } from 'react-router-dom';

const BlogNotFound = () => {
  return (
    <div className="blog-shell min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl text-[var(--ink)] mb-4 ana-heading">Post não encontrado</h1>
        <Link to="/blog" className="text-[var(--goldk)] hover:underline uppercase tracking-widest font-black text-xs">
          Voltar para o Blog
        </Link>
      </div>
    </div>
  );
};

export default BlogNotFound;
