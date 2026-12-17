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

    const isBlog = location.pathname.startsWith('/blog');
    // Sempre solido (fundo azul-marinho) no blog, igual ao cabecalho da home:
    // nao usa a variante clara, pois o blog nao tem hero escuro para o nav
    // "flutuar" por cima antes de virar solido.
    const solid = scrolled || isBlog;

    const closeMobileMenu = () => setMobileMenuOpen(false);
    const toggleMobileMenu = () => setMobileMenuOpen((open) => !open);

    const linkClass = (active) => (active ? 'active' : '');

    const links = [
        { to: '/', label: 'Início', active: location.pathname === '/' },
        { to: '/imersao', label: 'Imersão', active: location.pathname === '/imersao' },
        { to: '/maestria', label: 'Maestria', active: location.pathname === '/maestria' },
        { to: '/the-way', label: 'The Way', active: location.pathname === '/the-way' },
        { to: '/blog', label: 'Blog', active: isBlog },
        { to: '/#metodo', label: 'Método', active: false },
    ];

    return (
        <nav
            style={{ fontFamily: 'Mona, -apple-system, "Segoe UI", sans-serif' }}
            className={`site-nav ${solid ? 'on' : ''} ${mobileMenuOpen ? 'open' : ''}`}
        >
            <div dangerouslySetInnerHTML={{ __html: CREST_DEFS_HTML }} />
            <div className="site-nav-in">
                <Link to="/" className="nav-brand" aria-label="Lexis English Academy, início" onClick={closeMobileMenu}>
                    <svg className="crest-icon" aria-hidden="true"><use href="#crest" /></svg>
                    <svg className="word-icon" aria-hidden="true"><use href="#word" /></svg>
                </Link>

                <ul className="site-nav-links">
                    {links.map((link) => (
                        <li key={link.to}>
                            <Link to={link.to} className={linkClass(link.active)} onClick={closeMobileMenu}>
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    <li className="site-nav-mobile-cta">
                        <button
                            type="button"
                            className="site-nav-cta"
                            onClick={() => { onOpenModal(); closeMobileMenu(); }}
                        >
                            Falar com um consultor
                        </button>
                    </li>
                </ul>

                <button type="button" className="site-nav-cta desktop-cta" onClick={() => onOpenModal()}>
                    Falar com um consultor
                </button>

                <button
                    type="button"
                    className="site-burg"
                    onClick={toggleMobileMenu}
                    aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu de navegação"}
                    aria-expanded={mobileMenuOpen}
                    aria-controls="site-nav-menu"
                >
                    <i></i><i></i>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
