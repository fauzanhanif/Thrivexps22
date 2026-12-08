import React from 'react';
import { PageType } from '../types';
import { ArrowLeft, ArrowUpRight, Camera } from 'lucide-react';
import { SERVICE_SUBMENUS, SERVICE_DETAILS } from '../data/thriveData';
import { Reveal } from '../components/Reveal';
import { buildPageHref } from '../utils/routing';

interface ServicesIndexPageProps {
  onNavigate: (page: PageType) => void;
}

export const ServicesIndexPage: React.FC<ServicesIndexPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111315] pt-24 sm:pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-between pb-6 border-b border-[#E5E3DC] text-xs font-mono text-[#5C626D]"
        >
          <div className="flex items-center gap-2">
            <a
              href={buildPageHref('home')}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:text-[#945600] transition-colors cursor-pointer"
            >
              Beranda
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#945600] font-semibold">Layanan &amp; Aktivitas</span>
          </div>

          <a
            href={buildPageHref('home')}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex items-center gap-1.5 text-[#3F444D] hover:text-[#111315] transition-colors font-medium cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda</span>
          </a>
        </nav>

        {/* Hero */}
        <div className="py-12 border-b border-[#E5E3DC] max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#945600] mb-3">
            Solusi Acara Menyeluruh
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#111315] tracking-[-0.02em] leading-[1.06] [text-wrap:balance]">
            Spesialisasi Acara & Aktivitas
          </h1>
          <p className="mt-4 text-[#3F444D] text-base sm:text-lg leading-[1.65]">
            Setiap acara memiliki dinamika dan tujuan yang berbeda. Pilih kategori di bawah untuk melihat rincian modul kegiatan, simulasi jadwal, serta dokumentasi foto dan video resmi.
          </p>
        </div>

        {/* 4 Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-14">
          {SERVICE_SUBMENUS.map((sub, idx) => {
            const detail = SERVICE_DETAILS[sub.id];
            const photoCount = detail?.galleryImages.filter((m) => m.mediaType !== 'video').length || 0;
            const videoCount = detail?.galleryImages.filter((m) => m.mediaType === 'video').length || 0;

            return (
              <Reveal key={sub.id} delay={idx * 60}>
                <article className="bg-white border border-[#E5E3DC] hover:border-[#111315] rounded-2xl overflow-hidden transition-colors duration-150 flex flex-col justify-between h-full group">
                  {/* Photo Banner */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111315]">
                    <img
                      src={detail?.heroImage || sub.image}
                      alt={sub.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/85 via-[#111315]/25 to-transparent" />

                    <div className="absolute bottom-4 left-5 right-5 flex flex-col gap-1 text-white">
                      <div className="flex items-center justify-between text-xs font-mono text-[#F5B700]">
                        <span>
                          0{idx + 1} · {sub.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-white/90">
                          <Camera className="w-3.5 h-3.5 text-[#F5B700]" />
                          {sub.id === 'service-production'
                            ? `${photoCount} Contoh Konsep`
                            : `${photoCount} Foto · ${videoCount} Video`}
                        </span>
                      </div>
                      <h2 className="font-display font-bold text-2xl sm:text-[26px] text-white leading-snug">
                        {sub.title}
                      </h2>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 sm:p-8 flex flex-col justify-between flex-1">
                    <div>
                      <p className="text-sm text-[#3F444D] leading-[1.65]">
                        {sub.tagline}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[#E5E3DC]">
                        <span className="text-xs font-medium text-[#5C626D] block mb-2.5">
                          Contoh Modul & Aktivitas:
                        </span>
                        <ul className="space-y-1.5 text-xs text-[#111315] font-medium">
                          {detail?.activities.slice(0, 3).map((act, i) => (
                            <li key={i} className="flex items-baseline gap-2">
                              <span className="font-mono text-[#945600]">0{i + 1}</span>
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-5 border-t border-[#E5E3DC] flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="text-xs text-[#5C626D] block">Estimasi Investasi</span>
                        <span className="font-display font-bold text-base text-[#945600] tabular-nums">
                          {detail?.startingPrice}
                        </span>
                      </div>

                      <a
                        href={buildPageHref(sub.id)}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                          e.preventDefault();
                          onNavigate(sub.id);
                        }}
                        className="bg-[#F5B700] hover:bg-[#E0A500] text-[#111315] font-display font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      >
                        <span>Buka Rincian</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
};
