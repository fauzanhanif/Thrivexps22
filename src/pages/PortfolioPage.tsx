import React, { useState, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { PageType, PortfolioProject } from '../types';
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Users,
  Calendar,
  Play,
  X,
  Building2,
} from 'lucide-react';
import { PORTFOLIO_PROJECTS, CLIENT_LOGOS } from '../data/thriveData';
import { Reveal } from '../components/Reveal';
import { buildPageHref } from '../utils/routing';
import { useAccessibleModal } from '../hooks/useAccessibleModal';
import { sanitizeEmbedUrl } from '../utils/security';

interface PortfolioPageProps {
  onNavigate: (page: PageType) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  const [activeVideoProject, setActiveVideoProject] = useState<PortfolioProject | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const handleCloseVideo = useCallback(() => {
    setActiveVideoProject(null);
  }, []);

  useAccessibleModal({
    isOpen: activeVideoProject !== null,
    onClose: handleCloseVideo,
    containerRef: modalRef,
  });

  const safeProjectEmbedUrl = sanitizeEmbedUrl(activeVideoProject?.videoEmbedUrl);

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
            <span className="text-[#945600] font-semibold">Portofolio &amp; Klien</span>
          </div>

          <a
            href={buildPageHref('home')}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex items-center gap-1.5 text-[#3F444D] hover:text-[#111315] transition-colors font-sans font-medium cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali</span>
          </a>
        </nav>

        {/* Hero */}
        <div className="py-12 border-b border-[#E5E3DC] max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#945600] mb-3">
            Portofolio Proyek & Mitra Kegiatan
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#111315] tracking-[-0.02em] leading-[1.06] [text-wrap:balance]">
            Studi Kasus & Klien Thrive Experience
          </h1>
          <p className="mt-4 text-[#3F444D] text-base sm:text-lg leading-[1.65]">
            Keberhasilan acara diukur dari pengalaman peserta serta kelancaran koordinasi di lapangan. Berikut adalah dokumentasi resmi proyek bersama klien dan mitra kami.
          </p>
        </div>

        {/* Verified Clients */}
        <div className="py-10 border-b border-[#E5E3DC]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#945600] mb-5">
            <Building2 className="w-4 h-4" />
            <span>Klien & Mitra Kegiatan</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {CLIENT_LOGOS.map((client, i) => (
              <div
                key={client}
                className="bg-white border border-[#E5E3DC] rounded-xl px-5 py-4 flex items-center justify-between"
              >
                <span className="font-display font-bold text-base text-[#111315]">{client}</span>
                <span className="font-mono text-xs text-[#5C626D]">0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Project Case Studies */}
        <div className="py-12 space-y-10">
          {PORTFOLIO_PROJECTS.map((proj, idx) => (
            <Reveal key={proj.id} delay={idx * 60}>
              <article className="bg-white border border-[#E5E3DC] rounded-2xl p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-[#E5E3DC] pb-8 mb-6">
                  {proj.imageUrl && (
                    <div className="lg:col-span-5">
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#111315] border border-[#E5E3DC] group">
                        <img
                          src={proj.imageUrl}
                          alt={proj.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/75 via-transparent to-transparent" />
                        {proj.videoEmbedUrl && (
                          <button
                            type="button"
                            onClick={() => setActiveVideoProject(proj)}
                            className="absolute bottom-3 left-3 inline-flex items-center gap-2 bg-[#F5B700] hover:bg-[#E0A500] text-[#111315] font-display font-semibold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>Putar Video Kegiatan</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  <div className={proj.imageUrl ? 'lg:col-span-7' : 'lg:col-span-12'}>
                    <span className="text-xs font-mono font-semibold text-[#945600]">
                      Proyek 0{idx + 1} · {proj.category}
                    </span>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111315] mt-1.5 leading-snug">
                      {proj.title}
                    </h2>
                    <p className="text-base font-semibold text-[#3F444D] mt-1">{proj.client}</p>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#5C626D] mt-5 pt-4 border-t border-[#E5E3DC]">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#945600] shrink-0" />
                        <span>{proj.location}</span>
                      </div>
                      <span aria-hidden="true" className="text-[#CFC9BC]">·</span>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#945600] shrink-0" />
                        <span>{proj.participants} Peserta</span>
                      </div>
                      <span aria-hidden="true" className="text-[#CFC9BC]">·</span>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#945600] shrink-0" />
                        <span>{proj.year}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Challenge · Execution · Outcome (Hairline Architectural Grid) */}
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E3DC]">
                  <div className="py-4 md:pr-6">
                    <span className="text-xs font-mono font-semibold text-[#945600] block mb-2">
                      Kebutuhan Klien
                    </span>
                    <p className="text-sm text-[#3F444D] leading-[1.6]">{proj.challenge}</p>
                  </div>

                  <div className="py-4 md:px-6">
                    <span className="text-xs font-mono font-semibold text-[#945600] block mb-2">
                      Eksekusi Thrive
                    </span>
                    <p className="text-sm text-[#3F444D] leading-[1.6]">{proj.solution}</p>
                  </div>

                  <div className="py-4 md:pl-6 bg-[#FEF7E0]/40 md:bg-transparent">
                    <span className="text-xs font-mono font-semibold text-[#945600] block mb-2">
                      Hasil & Dokumentasi
                    </span>
                    <p className="text-sm text-[#111315] font-medium leading-[1.6]">{proj.outcome}</p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E3DC] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C626D]">
                    <span className="font-mono text-[#5C626D] mr-1">Cakupan:</span>
                    {proj.deliverables.map((item, i) => (
                      <span key={i} className="inline-flex items-center gap-2 font-medium text-[#111315]">
                        {i > 0 && <span aria-hidden="true" className="text-[#CFC9BC]">·</span>}
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-5">
                    <a
                      href={buildPageHref('gallery')}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        onNavigate('gallery');
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3F444D] hover:text-[#945600] hover:underline cursor-pointer"
                    >
                      Lihat Galeri Foto &amp; Video
                    </a>
                    <a
                      href={buildPageHref('contact')}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                        e.preventDefault();
                        onNavigate('contact');
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#945600] hover:text-[#111315] hover:underline cursor-pointer"
                    >
                      <span>Konsultasikan Acara Serupa</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Video Player Modal */}
      {activeVideoProject &&
        safeProjectEmbedUrl &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] bg-[#111315]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={activeVideoProject.title}
            onClick={() => setActiveVideoProject(null)}
          >
            <div
              ref={modalRef}
              tabIndex={-1}
              className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#1A1D21] border border-white/10 rounded-2xl overflow-hidden shadow-2xl focus:outline-none my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white shrink-0">
                <div className="min-w-0">
                  <div className="text-[11px] text-[#F5B700] font-mono truncate">
                    {activeVideoProject.client} · {activeVideoProject.location}
                  </div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-white truncate">
                    {activeVideoProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideoProject(null)}
                  aria-label="Tutup pemutar video"
                  className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-black flex items-center justify-center min-h-[280px] flex-1 overflow-hidden">
                <div
                  className={
                    activeVideoProject.videoOrientation === 'portrait'
                      ? 'h-[72vh] aspect-[9/16] max-w-full'
                      : 'w-full aspect-video max-h-[72vh]'
                  }
                >
                  <iframe
                    src={safeProjectEmbedUrl}
                    title={activeVideoProject.title}
                    className="w-full h-full border-0"
                    sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="autoplay; encrypted-media; fullscreen"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
