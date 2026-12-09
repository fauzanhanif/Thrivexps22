import React from 'react';
import { PageType } from '../types';
import { ArrowUpRight, Phone, Mail, MapPin, Instagram, Youtube } from 'lucide-react';
import { SERVICE_SUBMENUS } from '../data/thriveData';
import { ThriveLogo } from './ThriveLogo';
import { buildPageHref } from '../utils/routing';
import { buildSafeWhatsAppUrl } from '../utils/security';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleRouteClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageType) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-white text-[#3F444D] border-t border-[#E5E3DC] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Statement */}
        <div className="pb-14 border-b border-[#E5E3DC] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          <div className="max-w-2xl">
            <div className="mb-5">
              <ThriveLogo variant="horizontal" showTagline={true} size="lg" />
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-[#111315] leading-[1.04] [text-wrap:balance]">
              Create<span className="text-[#945600]">.</span> Connect
              <span className="text-[#945600]">.</span> Grow
              <span className="text-[#945600]">.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[#5C626D] text-base leading-relaxed">
              Kami percaya acara bukan sekadar susunan jadwal seremonial. Kami merancang momen kebersamaan, sinergi tim, dan petualangan terukur yang memberi dampak nyata bagi organisasi Anda.
            </p>
          </div>

          <div className="bg-[#FAF9F6] border border-[#E5E3DC] p-6 rounded-2xl max-w-[260px] shrink-0 flex flex-col items-center">
            <ThriveLogo variant="full" />
          </div>
        </div>

        {/* 3-Column Directory */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-14 border-b border-[#E5E3DC]">
          {/* Column 1 */}
          <nav aria-label="Navigasi layanan">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111315] mb-5">
              Layanan & Aktivitas
            </h3>
            <ul className="space-y-3">
              {SERVICE_SUBMENUS.map((item) => (
                <li key={item.id}>
                  <a
                    href={buildPageHref(item.id)}
                    onClick={(e) => handleRouteClick(e, item.id)}
                    className="text-sm text-[#3F444D] hover:text-[#945600] transition-colors inline-flex items-center gap-1.5 text-left group cursor-pointer"
                  >
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#945600]" />
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={buildPageHref('services')}
                  onClick={(e) => handleRouteClick(e, 'services')}
                  className="text-xs text-[#945600] font-semibold hover:underline cursor-pointer inline-block"
                >
                  Buka Ringkasan Semua Layanan →
                </a>
              </li>
            </ul>
          </nav>

          {/* Column 2 */}
          <nav aria-label="Navigasi profil dan portofolio">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111315] mb-5">
              Profil & Kredensial
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={buildPageHref('about')}
                  onClick={(e) => handleRouteClick(e, 'about')}
                  className="text-sm text-[#3F444D] hover:text-[#945600] transition-colors text-left cursor-pointer inline-block"
                >
                  Tentang Kami & Nilai Layanan
                </a>
              </li>
              <li>
                <a
                  href={buildPageHref('portfolio')}
                  onClick={(e) => handleRouteClick(e, 'portfolio')}
                  className="text-sm text-[#3F444D] hover:text-[#945600] transition-colors text-left cursor-pointer inline-block"
                >
                  Portofolio & Klien Kegiatan
                </a>
              </li>
              <li>
                <a
                  href={buildPageHref('gallery')}
                  onClick={(e) => handleRouteClick(e, 'gallery')}
                  className="text-sm text-[#3F444D] hover:text-[#945600] transition-colors text-left cursor-pointer inline-block"
                >
                  Galeri Dokumentasi Foto & Video
                </a>
              </li>
              <li>
                <a
                  href={buildPageHref('contact')}
                  onClick={(e) => handleRouteClick(e, 'contact')}
                  className="text-sm text-[#3F444D] hover:text-[#945600] transition-colors text-left cursor-pointer inline-block"
                >
                  Permintaan Proposal & Konsultasi
                </a>
              </li>
            </ul>
          </nav>

          {/* Column 3 */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111315] mb-5">
              Kantor Operasional & Kontak
            </h3>
            <div className="space-y-3.5 text-sm text-[#3F444D]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#945600] shrink-0 mt-1" />
                <span>
                  Bogor, Jawa Barat — Indonesia (Melayani Area Jabodetabek, Jawa Barat, & Seluruh Indonesia)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#0E7F4B] shrink-0" />
                <a
                  href={buildSafeWhatsAppUrl('6281380908800')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#945600] font-semibold text-[#111315] transition-colors font-mono text-[13px]"
                >
                  0813-8090-8800 (WhatsApp Admin 1)
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#0E7F4B] shrink-0" />
                <a
                  href={buildSafeWhatsAppUrl('6285811746071')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#945600] font-semibold text-[#111315] transition-colors font-mono text-[13px]"
                >
                  0858-1174-6071 (WhatsApp Admin 2)
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#945600] shrink-0" />
                <a
                  href="mailto:Hi@thrivexps.com"
                  className="hover:text-[#945600] transition-colors"
                >
                  Hi@thrivexps.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-[#945600] shrink-0" />
                <a
                  href="https://instagram.com/thriveexperience.eo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#945600] transition-colors"
                >
                  @thriveexperience.eo
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Youtube className="w-4 h-4 text-[#945600] shrink-0" />
                <a
                  href="https://www.youtube.com/@thriveexperience_eo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#945600] transition-colors"
                >
                  YouTube · @thriveexperience_eo
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 text-[#945600] shrink-0"
                >
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
                <a
                  href="https://www.tiktok.com/@thriveexperiencee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#945600] transition-colors"
                >
                  TikTok · @thriveexperiencee
                </a>
              </div>
              <div className="pt-2">
                <a
                  href={buildPageHref('contact')}
                  onClick={(e) => handleRouteClick(e, 'contact')}
                  className="w-full bg-[#F5B700] hover:bg-[#E0A500] text-[#111315] font-display font-semibold text-xs py-3 px-4 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center"
                >
                  Minta Proposal Acara
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C626D]">
          <span>© {new Date().getFullYear()} THRIVE EXPERIENCE. Seluruh hak cipta dilindungi.</span>
          <div className="flex items-center gap-6">
            <a
              href={buildPageHref('about')}
              onClick={(e) => handleRouteClick(e, 'about')}
              className="hover:text-[#111315] transition-colors cursor-pointer"
            >
              Tentang Thrive
            </a>
            <a
              href={buildPageHref('contact')}
              onClick={(e) => handleRouteClick(e, 'contact')}
              className="hover:text-[#111315] transition-colors cursor-pointer"
            >
              Konsultasi Acara
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
