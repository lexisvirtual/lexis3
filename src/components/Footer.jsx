import React from 'react';
import { CREST_DEFS_HTML } from './crestDefs';

const Footer = () => {
    React.useEffect(() => {
        // Metricool Tracker
        function loadScript(a) { var b = document.getElementsByTagName("head")[0], c = document.createElement("script"); c.type = "text/javascript", c.src = "https://tracker.metricool.com/resources/be.js", c.onreadystatechange = a, c.onload = a, b.appendChild(c) }
        loadScript(function () { beTracker.t({ hash: "50a4ef3cd4e63ff18e7cd32ca7db9738" }) });
    }, []);

    return (
        <footer
            style={{
                fontFamily: 'Mona, -apple-system, "Segoe UI", sans-serif',
                background: 'radial-gradient(50% 60% at 50% 30%, #041c4c 0, #000b33 50%, var(--night) 100%)',
            }}
            className="site-ft py-20 px-6 relative overflow-hidden text-white"
        >
            <div dangerouslySetInnerHTML={{ __html: CREST_DEFS_HTML }} />
            <div className="max-w-3xl mx-auto relative z-10 text-center">
                <img className="block w-[min(220px,60vw)] h-auto mx-auto mb-2" src="/img/brasao.webp" width="900" height="900" alt="Brasão da Lexis English Academy" loading="lazy" />
                <svg className="word-icon-lg block mx-auto" role="img" aria-label="Lexis English Academy"><use href="#word" /></svg>
                <p className="footer-en text-center text-lg mt-4" style={{ color: 'var(--pale)' }} lang="en">English as a skill.</p>

                <div className="site-fc">
                    <div>
                        <h3>São Carlos</h3>
                        <address>Rua Visconde de Inhaúma, 1295<br />São Carlos, SP<br /><a href="mailto:contato@lexis.academy">contato@lexis.academy</a></address>
                    </div>
                    <div>
                        <h3>Programas</h3>
                        <ul>
                            <li><a href="/imersao">Imersão presencial</a></li>
                            <li><a href="/maestria">Maestria online</a></li>
                            <li><a href="/the-way">The Way</a></li>
                            <li><a href="/blog">Blog</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3>Redes</h3>
                        <ul>
                            <li><a href="https://instagram.com/lexis.ea">Instagram</a></li>
                            <li><a href="https://linkedin.com/in/lexisenglish/">LinkedIn</a></li>
                            <li><a href="https://youtube.com/lexisvirtual">YouTube</a></li>
                            <li><a href="https://facebook.com/LexisEA/">Facebook</a></li>
                        </ul>
                    </div>
                </div>

                <div className="site-cr">
                    <span>&copy; 2026 Lexis Academy. Todos os direitos reservados.</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
