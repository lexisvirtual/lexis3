import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CREST_DEFS_HTML } from './crestDefs';

const Navbar = ({ onOpenModal }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Blog tem fundo claro (igual a home nova): usa a variante clara do nav,
    // igual ao estado "lt" do cabecalho da home quando sai do hero escuro.
    const isBlog = location.pathname.startsWith('/blog');
    const solid = scrolled || mobileMenuOpen || isBlog;

    const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

    const linkClass = (active) =>
        `transition-opacity ${active ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`;

    return (
        <nav
            style={{ fontFamily: 'Mona, -apple-system, "Segoe UI", sans-serif' }}
            className={`fixed top-0 w-full z-[100] transition-all duration-500 ${isBlog ? 'navbar-light' : ''} ${
                isBlog
                    ? 'bg-white/90 backdrop-blur-md text-[var(--ink)] shadow-[0_1px_0_rgba(0,0,0,0.06)]'
                    : solid
                        ? 'bg-[var(--night)]/90 backdrop-blur-md text-white shadow-2xl'
                        : 'bg-transparent text-white'
            }`}
        >
            <div dangerouslySetInnerHTML={{ __html: CREST_DEFS_HTML }} />
            <div className="max-w-7xl mx-auto px-8 flex justify-between items-center h-[64px] md:h-[72px]">
                <Link to="/" className="nav-brand flex items-center gap-3 group cursor-pointer z-50" aria-label="Lexis English Academy, início">
                    <svg className="crest-icon group-hover:rotate-12 transition-transform duration-300" aria-hidden="true"><use href="#crest" /></svg>
                    <svg className="word-icon hidden sm:block" aria-hidden="true"><use href="#word" /></svg>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-7 text-sm">
                    <Link to="/" className={linkClass(location.pathname === '/')}>Início</Link>
                    <Link to="/imersao" className={linkClass(location.pathname === '/imersao')}>Imersão</Link>
                    <Link to="/maestria" className={linkClass(location.pathname === '/maestria')}>Maestria</Link>
                    <Link to="/the-way" className={linkClass(location.pathname === '/the-way')}>The Way</Link>
                    <Link to="/blog" className={linkClass(isBlog)}>Blog</Link>
                    <Link to="/#metodo" className={linkClass(false)}>Método</Link>
                    <Link to="/#depoimentos" className={linkClass(false)}>Depoimentos</Link>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => onOpenModal()}
                        className={`hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full font-medium text-sm transition-all active:scale-95 ${
                            isBlog
                                ? 'bg-[var(--navy)] text-white hover:bg-[var(--blue)]'
                                : 'bg-white text-[var(--navy)] hover:bg-[var(--mist)]'
                        }`}
                    >
                        Consultor
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button onClick={toggleMobileMenu} className="md:hidden p-2 z-50 focus:outline-none" aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu de navegação"} aria-expanded={mobileMenuOpen}>
                        {mobileMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <div className={`md:hidden absolute top-full left-0 w-full flex flex-col p-8 gap-6 transition-all duration-300 transform origin-top ${
                isBlog ? 'bg-white text-[var(--ink)] border-t border-[var(--line)]' : 'bg-[var(--night)] text-white border-t border-white/10'
            } ${mobileMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 h-0 overflow-hidden"}`}>
                <div className="flex flex-col gap-6 text-base">
                    <Link to="/" onClick={toggleMobileMenu}>Início</Link>
                    <Link to="/imersao" onClick={toggleMobileMenu}>Imersão</Link>
                    <Link to="/maestria" onClick={toggleMobileMenu}>Maestria</Link>
                    <Link to="/the-way" onClick={toggleMobileMenu}>The Way</Link>
                    <Link to="/blog" onClick={toggleMobileMenu}>Blog</Link>
                    <Link to="/#metodo" onClick={toggleMobileMenu}>Método</Link>
                </div>

                <div className={`h-px w-full my-2 ${isBlog ? 'bg-[var(--line)]' : 'bg-white/10'}`}></div>

                <button
                    onClick={() => { onOpenModal(); toggleMobileMenu(); }}
                    className={`px-7 py-4 rounded-full font-medium text-sm w-full text-center ${isBlog ? 'bg-[var(--navy)] text-white' : 'bg-white text-[var(--navy)]'}`}
                >
                    Falar com Consultor
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
