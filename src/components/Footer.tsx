import React from 'react';
import { PageType } from '../types';
import { ArrowUpRight, Phone, Mail, MapPin, Instagram } from 'lucide-react';
import { SERVICE_SUBMENUS } from '../data/thriveData';
import { ThriveLogo } from './ThriveLogo';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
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
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111315] mb-5">
              Layanan & Aktivitas
            </h3>
            <ul className="space-y-3">
              {SERVICE_SUBMENUS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-[#3F444D] hover:text-[#945600] transition-colors inline-flex items-center gap-1.5 text-left group cursor-pointer"
                  >
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#945600]" />
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="text-xs text-[#945600] font-semibold hover:underline cursor-pointer"
                >
                  Buka Ringkasan Semua Layanan →
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111315] mb-5">
              Profil & Kredensial
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-sm text-[#3F444D] hover:text-[#945600] transition-colors text-left cursor-pointer"
                >
                  Tentang Kami & Nilai Layanan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="text-sm text-[#3F444D] hover:text-[#945600] transition-colors text-left cursor-pointer"
                >
                  Portofolio & Klien Kegiatan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="text-sm text-[#3F444D] hover:text-[#945600] transition-colors text-left cursor-pointer"
                >
                  Galeri Dokumentasi Foto & Video
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-sm text-[#3F444D] hover:text-[#945600] transition-colors text-left cursor-pointer"
                >
                  Permintaan Proposal & Konsultasi
                </button>
              </li>
            </ul>
          </div>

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
                  href="https://wa.me/6281380908800"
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
                  href="https://wa.me/6285811746071"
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
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full bg-[#F5B700] hover:bg-[#E0A500] text-[#111315] font-display font-semibold text-xs py-3 px-4 rounded-lg transition-colors cursor-pointer"
                >
                  Minta Proposal Acara
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C626D]">
          <span>© {new Date().getFullYear()} THRIVE EXPERIENCE. Seluruh hak cipta dilindungi.</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-[#111315] transition-colors cursor-pointer"
            >
              Tentang Thrive
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-[#111315] transition-colors cursor-pointer"
            >
              Konsultasi Acara
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
