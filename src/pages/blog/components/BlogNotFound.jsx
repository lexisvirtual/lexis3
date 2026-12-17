import React from 'react';
import { Link } from 'react-router-dom';

const BlogNotFound = () => {
  return (
    <div className="bg-[#0f172a] min-h-screen text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-black mb-4 ana-heading">Post não encontrado</h1>
        <Link to="/blog" className="text-[#fbd24c] hover:underline uppercase tracking-widest font-black text-xs">
          Voltar para o Blog
        </Link>
      </div>
    </div>
  );
};

export default BlogNotFound;
