import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { captureUtmParams } from './utils/utm';
import Home from './pages/Home';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';

// A Home tem seu proprio CTA fixo de WhatsApp/consultor; evita duplicar o balao flutuante nela.
const ConditionalWhatsApp = () => {
    const location = useLocation();
    if (location.pathname === '/') return null;
    return <FloatingWhatsAppButton phoneE164="5519988197383" message="Quero mais informações" />;
};

const Imersao = lazy(() => import('./pages/Imersao'));
const PilarImersao = lazy(() => import('./pages/PilarImersao'));
const PilarIntensivo = lazy(() => import('./pages/PilarIntensivo'));
const PilarIntercambio = lazy(() => import('./pages/PilarIntercambio'));
const Maestria = lazy(() => import('./pages/Maestria'));
const TheWay = lazy(() => import('./pages/TheWay'));
const BlogIndex = lazy(() => import('./pages/blog/BlogIndex'));
const BlogPost = lazy(() => import('./pages/blog/BlogPost'));
const BlogPauta = lazy(() => import('./pages/blog/BlogPauta'));
const ProfissoesIndex = lazy(() => import('./pages/landing/ProfissoesIndex'));
const ProfissaoPage = lazy(() => import('./pages/landing/ProfissaoPage'));
const EstadosIndex = lazy(() => import('./pages/landing/EstadosIndex'));
const EstadoPage = lazy(() => import('./pages/landing/EstadoPage'));
const LeoInsights = lazy(() => import('./pages/LeoInsights'));
const Aplicacao = lazy(() => import('./pages/Aplicacao'));
const Demo = lazy(() => import('./pages/Demo'));

const App = () => {
    useEffect(() => {
        captureUtmParams();
    }, []);

    return (
        <HelmetProvider>
            <BrowserRouter>
                <Suspense fallback={null}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/imersao" element={<Imersao />} />
                        <Route path="/ingles-por-imersao-brasil" element={<PilarImersao />} />
                        <Route path="/curso-ingles-intensivo-brasil" element={<PilarIntensivo />} />
                        <Route path="/intercambio-sem-sair-do-brasil" element={<PilarIntercambio />} />
                        <Route path="/maestria" element={<Maestria />} />
                        <Route path="/the-way" element={<TheWay />} />
                        <Route path="/blog" element={<BlogIndex />} />
                        <Route path="/blog/pauta" element={<BlogPauta />} />
                        <Route path="/blog/:slug" element={<BlogPost />} />
                        <Route path="/ingles-para" element={<ProfissoesIndex />} />
                        <Route path="/ingles-para/:slug" element={<ProfissaoPage />} />
                        <Route path="/curso-de-ingles-online" element={<EstadosIndex />} />
                        <Route path="/curso-de-ingles-online/:slug" element={<EstadoPage />} />
                        <Route path="/leo-insights" element={<LeoInsights />} />
                        <Route path="/aplicacao" element={<Aplicacao />} />
                        <Route path="/demo" element={<Demo />} />
                    </Routes>
                </Suspense>
                <ConditionalWhatsApp />
            </BrowserRouter>
        </HelmetProvider>
    );
};

export default App;
