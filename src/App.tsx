import React, { useState, useEffect, useRef } from 'react';
import { PageType } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { ServicesIndexPage } from './pages/ServicesIndexPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { applyRouteSeo } from './utils/seo';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const pageParam = urlParams.get('page') as PageType;
      if (pageParam && isValidPage(pageParam)) return pageParam;

      const hash = window.location.hash.replace('#', '') as PageType;
      if (hash && isValidPage(hash)) return hash;
    }
    return 'home';
  });

  const mainRef = useRef<HTMLElement>(null);

  function isValidPage(p: string): p is PageType {
    const validPages: PageType[] = [
      'home',
      'about',
      'services',
      'service-gathering',
      'service-teambuilding',
      'service-adventure',
      'service-production',
      'portfolio',
      'gallery',
      'contact',
    ];
    return validPages.includes(p as PageType);
  }

  useEffect(() => {
    applyRouteSeo(currentPage);
  }, [currentPage]);

  useEffect(() => {
    const scrollToTop = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    };

    const handlePopState = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const pageParam = urlParams.get('page') as PageType;
      if (pageParam && isValidPage(pageParam)) {
        setCurrentPage(pageParam);
        scrollToTop();
        return;
      }

      const hash = window.location.hash.replace('#', '') as PageType;
      if (hash && isValidPage(hash)) {
        setCurrentPage(hash);
        scrollToTop();
        return;
      }

      setCurrentPage('home');
      scrollToTop();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (page: PageType) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });

    window.requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true });
    });

    try {
      const url = new URL(window.location.href);
      if (page === 'home') {
        url.searchParams.delete('page');
        window.history.pushState({}, '', url.pathname);
      } else {
        url.searchParams.set('page', page);
        window.history.pushState({}, '', url.toString());
      }
    } catch {
      window.location.hash = page;
    }
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigateTo} />;

      case 'services':
        return <ServicesIndexPage onNavigate={navigateTo} />;

      case 'service-gathering':
      case 'service-teambuilding':
      case 'service-adventure':
      case 'service-production':
        return <ServiceDetailPage pageId={currentPage} onNavigate={navigateTo} />;

      case 'about':
        return <AboutPage onNavigate={navigateTo} />;

      case 'portfolio':
        return <PortfolioPage onNavigate={navigateTo} />;

      case 'gallery':
        return <GalleryPage onNavigate={navigateTo} />;

      case 'contact':
        return <ContactPage onNavigate={navigateTo} />;

      default:
        return <HomePage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111315] flex flex-col font-sans selection:bg-[#F5B700]/40 selection:text-[#111315]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#111315] focus:text-white focus:px-4 focus:py-2.5 focus:rounded-lg focus:text-xs focus:font-semibold"
      >
        Langsung ke konten utama
      </a>

      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        key={currentPage}
        className="flex-1 page-enter focus:outline-none"
      >
        {renderCurrentPage()}
      </main>

      <Footer onNavigate={navigateTo} />

      <WhatsAppButton />
    </div>
  );
}
