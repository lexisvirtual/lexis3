import React, { useState } from 'react';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import SEO from '../../../components/SEO';
import LeadModal from '../../../components/LeadModal';
import { useScrollProgress } from '../../../hooks/useScrollProgress';
import { BlogModalContext } from '../BlogModalContext';
import './blogStyles.css';

const BlogPageLayout = ({
  title,
  description,
  canonical,
  ogImage,
  isPost = false,
  children,
  mainClassName = 'pt-32 md:pt-48 pb-32 px-6 md:px-6 max-w-7xl mx-auto hero-focus-shift',
}) => {
  const scrollProgress = useScrollProgress();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');

  const openModal = (course = '') => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  return (
    <BlogModalContext.Provider value={{ openModal }}>
      <div className={`flex flex-col w-full min-h-screen relative overflow-x-hidden ana-design-system blog-shell bg-[#0f172a]${isPost ? ' blog-post-shell' : ''}`}>
        <SEO
          title={title}
          description={description}
          canonical={canonical}
          ogImage={ogImage}
        />

        <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} defaultCourse={selectedCourse} />

        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />

        <Navbar onOpenModal={() => openModal()} />

        <main className={mainClassName}>
          {children}
        </main>

        <Footer />
      </div>
    </BlogModalContext.Provider>
  );
};

export default BlogPageLayout;
