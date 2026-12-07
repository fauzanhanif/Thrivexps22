import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Users,
  ShieldCheck,
  Compass,
  Layers,
  PhoneCall,
} from 'lucide-react';
import { PageType } from '../types';
import { SERVICE_SUBMENUS } from '../data/thriveData';
import { ThriveLogo } from './ThriveLogo';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'services' | null>(null);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMouseEnter = (menu: 'services') => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const handleSubmenuClick = (page: PageType) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  const renderIcon = (name: string, className: string = 'w-4 h-4') => {
    switch (name) {
      case 'Users':
        return <Users className={className} />;
      case 'ShieldCheck':
        return <ShieldCheck className={className} />;
      case 'Compass':
        return <Compass className={className} />;
      case 'Layers':
        return <Layers className={className} />;
      default:
        return <Users className={className} />;
    }
  };

  const navLinkClass = (isActive: boolean) =>
    `relative py-2 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
      isActive
        ? 'text-[#111315] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#F5B700]'
        : 'text-[#3F444D] hover:text-[#111315]'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 border-b ${
          isScrolled
            ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-[#E5E3DC]'
            : 'bg-[#FAF9F6]/90 backdrop-blur-sm border-[#E5E3DC]/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Navigasi utama"
            className="flex items-center justify-between gap-4 lg:gap-6 h-16 sm:h-[72px]"
          >
            {/* Zone 1: Clean Brand Lockup */}
            <button
              type="button"
              onClick={() => handleSubmenuClick('home')}
              className="flex items-center group text-left cursor-pointer shrink-0"
              aria-label="Kembali ke Beranda Thrive Experience"
            >
              <ThriveLogo variant="horizontal" showTagline={false} size="md" />
            </button>

            {/* Zone 2: Concise Single-Line Navigation Links */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-7">
              <button
                type="button"
                onClick={() => handleSubmenuClick('home')}
                className={navLinkClass(currentPage === 'home')}
              >
                Beranda
              </button>

              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter('services')}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => handleSubmenuClick('services')}
                  aria-expanded={activeDropdown === 'services'}
                  className={`flex items-center gap-1 ${navLinkClass(currentPage.startsWith('service'))}`}
                >
                  <span>Layanan</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      activeDropdown === 'services' ? 'rotate-180 text-[#945600]' : 'text-[#5C626D]'
                    }`}
                  />
                </button>

                {activeDropdown === 'services' && (
                  <div className="absolute top-full left-0 w-[416px] bg-white border border-[#E5E3DC] rounded-2xl p-3 shadow-[0_18px_40px_-18px_rgba(17,19,21,0.18)] mt-2">
                    <div className="flex items-center justify-between px-2.5 pb-2 mb-2 border-b border-[#E5E3DC] text-[11px] font-medium text-[#5C626D]">
                      <span>Kategori Layanan Utama</span>
                      <span>4 Spesialisasi</span>
                    </div>

                    <div className="space-y-1">
                      {SERVICE_SUBMENUS.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSubmenuClick(item.id)}
                          className={`w-full text-left p-2 rounded-xl flex items-center gap-3 transition-colors group cursor-pointer ${
                            currentPage === item.id
                              ? 'bg-[#FEF7E0] text-[#111315]'
                              : 'hover:bg-[#F3F1EC] text-[#111315]'
                          }`}
                        >
                          <div className="w-14 h-12 rounded-lg overflow-hidden shrink-0 bg-[#F3F1EC] border border-[#E5E3DC]">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                loading="lazy"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-[#5C626D]">
                                {renderIcon(item.iconName)}
                              </div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13px] font-semibold text-[#111315] group-hover:text-[#945600] transition-colors truncate">
                                {item.title}
                              </span>
                              <span className="font-mono text-[11px] text-[#5C626D] shrink-0">
                                0{idx + 1}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#5C626D] line-clamp-1 mt-0.5">
                              {item.tagline}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="mt-2 pt-2.5 border-t border-[#E5E3DC] px-2 flex justify-between items-center">
                      <button
                        type="button"
                        onClick={() => handleSubmenuClick('services')}
                        className="text-xs text-[#945600] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        Lihat semua layanan <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleSubmenuClick('about')}
                className={navLinkClass(currentPage === 'about')}
              >
                Tentang Kami
              </button>

              <button
                type="button"
                onClick={() => handleSubmenuClick('portfolio')}
                className={navLinkClass(currentPage === 'portfolio')}
              >
                Portofolio
              </button>

              <button
                type="button"
                onClick={() => handleSubmenuClick('gallery')}
                className={navLinkClass(currentPage === 'gallery')}
              >
                Galeri
              </button>
            </div>

            {/* Zone 3: WhatsApp Direct Contacts & Primary Action */}
            <div className="hidden lg:flex items-center gap-4 shrink-0">
              <div className="hidden xl:flex items-center gap-3 pr-4 border-r border-[#E5E3DC] text-xs font-mono text-[#3F444D]">
                <a
                  href="https://wa.me/6281380908800?text=Halo%20Thrive%20Experience,%20saya%20ingin%20konsultasi%20mengenai%20rencana%20event."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0E7F4B] transition-colors whitespace-nowrap"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#0E7F4B] shrink-0" />
                  <span>0813-8090-8800</span>
                </a>
                <span className="text-[#CFC9BC]" aria-hidden="true">/</span>
                <a
                  href="https://wa.me/6285811746071?text=Halo%20Thrive%20Experience,%20saya%20ingin%20konsultasi%20mengenai%20rencana%20event."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0E7F4B] transition-colors whitespace-nowrap"
                >
                  <span>0858-1174-6071</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => handleSubmenuClick('contact')}
                className="bg-[#F5B700] hover:bg-[#E0A500] text-[#111315] font-display font-semibold text-[13px] px-4 py-2.5 rounded-lg transition-colors duration-150 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Minta Proposal</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleSubmenuClick('contact')}
                className="bg-[#F5B700] text-[#111315] font-display font-semibold text-xs px-3.5 py-2 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                Minta Proposal
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-11 h-11 flex items-center justify-center text-[#111315] rounded-lg hover:bg-[#F3F1EC] transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#111315]/40 backdrop-blur-xs lg:hidden pt-16 sm:pt-[72px]"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-[#FAF9F6] border-b border-[#E5E3DC] max-h-[calc(100vh-4.5rem)] overflow-y-auto p-5 space-y-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => handleSubmenuClick('home')}
                className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium min-h-[44px] ${
                  currentPage === 'home' ? 'bg-[#FEF7E0] text-[#945600] font-semibold' : 'text-[#111315]'
                }`}
              >
                Beranda
              </button>

              <div className="border-t border-[#E5E3DC] pt-3 mt-2">
                <div className="text-xs font-medium text-[#5C626D] px-3 pb-1.5">
                  Layanan & Aktivitas
                </div>
                <div className="space-y-1">
                  {SERVICE_SUBMENUS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSubmenuClick(item.id)}
                      className="w-full text-left p-2.5 rounded-lg flex items-center gap-3 hover:bg-[#F3F1EC] transition-colors min-h-[44px]"
                    >
                      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-[#E5E3DC]">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-[#111315] truncate">{item.title}</div>
                        <div className="text-[11px] text-[#5C626D] truncate">{item.category}</div>
                      </div>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleSubmenuClick('services')}
                    className="w-full text-left py-2.5 px-3 text-xs text-[#945600] font-semibold hover:underline min-h-[44px]"
                  >
                    Buka Ringkasan Semua Layanan →
                  </button>
                </div>
              </div>

              <div className="border-t border-[#E5E3DC] pt-2 space-y-1">
                <button
                  type="button"
                  onClick={() => handleSubmenuClick('about')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium min-h-[44px] ${
                    currentPage === 'about' ? 'bg-[#FEF7E0] text-[#945600] font-semibold' : 'text-[#111315]'
                  }`}
                >
                  Tentang Kami
                </button>
                <button
                  type="button"
                  onClick={() => handleSubmenuClick('portfolio')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium min-h-[44px] ${
                    currentPage === 'portfolio' ? 'bg-[#FEF7E0] text-[#945600] font-semibold' : 'text-[#111315]'
                  }`}
                >
                  Portofolio & Klien
                </button>
                <button
                  type="button"
                  onClick={() => handleSubmenuClick('gallery')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium min-h-[44px] ${
                    currentPage === 'gallery' ? 'bg-[#FEF7E0] text-[#945600] font-semibold' : 'text-[#111315]'
                  }`}
                >
                  Galeri Foto & Video
                </button>
                <button
                  type="button"
                  onClick={() => handleSubmenuClick('contact')}
                  className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium min-h-[44px] ${
                    currentPage === 'contact' ? 'bg-[#FEF7E0] text-[#945600] font-semibold' : 'text-[#111315]'
                  }`}
                >
                  Kontak & Permintaan Proposal
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5E3DC] space-y-2.5">
              <a
                href="https://wa.me/6281380908800?text=Halo%20Thrive%20Experience,%20saya%20ingin%20konsultasi%20mengenai%20rencana%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#111315] hover:bg-[#23272C] text-white font-medium text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition-colors min-h-[44px]"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#F5B700]" />
                <span className="font-mono">WhatsApp Admin 1 · 0813-8090-8800</span>
              </a>
              <a
                href="https://wa.me/6285811746071?text=Halo%20Thrive%20Experience,%20saya%20ingin%20konsultasi%20mengenai%20rencana%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#0E7F4B] hover:bg-[#0B663C] text-white font-medium text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition-colors min-h-[44px]"
              >
                <PhoneCall className="w-3.5 h-3.5 text-white" />
                <span className="font-mono">WhatsApp Admin 2 · 0858-1174-6071</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
