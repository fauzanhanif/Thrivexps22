import React, { useState, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { PageType, GalleryItem } from '../types';
import {
  ArrowLeft,
  Camera,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Play,
  Video,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/thriveData';
import { Reveal } from '../components/Reveal';
import { buildPageHref } from '../utils/routing';
import { useAccessibleModal } from '../hooks/useAccessibleModal';
import { sanitizeEmbedUrl } from '../utils/security';

interface GalleryPageProps {
  onNavigate: (page: PageType) => void;
}

const CATEGORY_LABELS: Record<GalleryItem['category'], string> = {
  gathering: 'Corporate Gathering',
  teambuilding: 'Team Building & Outbound',
  adventure: 'Adventure & Watersports',
  production: 'Produksi & Koordinasi',
};

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | GalleryItem['category']>('all');
  const [mediaTypeFilter, setMediaTypeFilter] = useState<'all' | 'image' | 'video'>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const modalRef = useRef<HTMLDivElement>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    const matchCategory = activeFilter === 'all' || item.category === activeFilter;
    const matchMedia = mediaTypeFilter === 'all' || item.mediaType === mediaTypeFilter;
    return matchCategory && matchMedia;
  });

  const activeItem = selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;
  const safeActiveEmbedUrl =
    activeItem?.mediaType === 'video' ? sanitizeEmbedUrl(activeItem.videoEmbedUrl) : null;

  const handleCloseModal = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrevModal = useCallback(() => {
    if (selectedIndex === null || filteredItems.length === 0) return;
    setSelectedIndex((selectedIndex - 1 + filteredItems.length) % filteredItems.length);
  }, [selectedIndex, filteredItems.length]);

  const handleNextModal = useCallback(() => {
    if (selectedIndex === null || filteredItems.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % filteredItems.length);
  }, [selectedIndex, filteredItems.length]);

  useAccessibleModal({
    isOpen: selectedIndex !== null && activeItem !== null,
    onClose: handleCloseModal,
    containerRef: modalRef,
    onPrev: filteredItems.length > 1 ? handlePrevModal : undefined,
    onNext: filteredItems.length > 1 ? handleNextModal : undefined,
  });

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
            <span className="text-[#945600] font-semibold">Galeri Dokumentasi</span>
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
            Arsip Foto & Video Kegiatan
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#111315] tracking-[-0.02em] leading-[1.06] [text-wrap:balance]">
            Galeri Dokumentasi Thrive Experience
          </h1>
          <p className="mt-4 text-[#3F444D] text-base sm:text-lg leading-[1.65]">
            Dokumentasi resmi dari rangkaian corporate outing, outbound pelatihan kepemimpinan, serta trip adventure bersama Thrive Experience. Klik kartu untuk memperbesar foto atau memutar video.
          </p>
        </div>

        {/* Segmented Filter Controls */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E5E3DC]">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter kategori kegiatan"
          >
            {[
              { id: 'all', label: 'Semua Kegiatan' },
              { id: 'gathering', label: 'Corporate Gathering' },
              { id: 'teambuilding', label: 'Team Building & Outbound' },
              { id: 'adventure', label: 'Adventure & Watersports' },
              { id: 'production', label: 'Produksi & Koordinasi' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={activeFilter === tab.id}
                onClick={() => {
                  setActiveFilter(tab.id as 'all' | GalleryItem['category']);
                  setSelectedIndex(null);
                }}
                className={`text-xs font-medium px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-[#F5B700] text-[#111315] font-semibold'
                    : 'border border-[#E5E3DC] text-[#3F444D] hover:text-[#111315] hover:border-[#CFC9BC] bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className="inline-flex items-center self-start p-1 bg-[#F3F1EC] border border-[#E5E3DC] rounded-lg"
            role="tablist"
            aria-label="Filter tipe media"
          >
            {[
              { id: 'all', label: 'Semua' },
              { id: 'image', label: 'Foto' },
              { id: 'video', label: 'Video' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={mediaTypeFilter === tab.id}
                onClick={() => {
                  setMediaTypeFilter(tab.id as 'all' | 'image' | 'video');
                  setSelectedIndex(null);
                }}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mediaTypeFilter === tab.id
                    ? 'bg-[#111315] text-white font-semibold'
                    : 'text-[#3F444D] hover:text-[#111315]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center bg-white border border-[#E5E3DC] rounded-2xl my-10 px-6">
            <p className="font-display font-bold text-lg text-[#111315]">
              Belum ada dokumentasi pada filter ini
            </p>
            <p className="text-sm text-[#5C626D] mt-1">
              Pilih kategori atau tipe media lain untuk menampilkan arsip kegiatan kami.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setMediaTypeFilter('all');
              }}
              className="mt-5 bg-[#F5B700] hover:bg-[#E0A500] text-[#111315] font-display font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Tampilkan Semua Dokumentasi
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-10">
            {filteredItems.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 6) * 45}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="w-full text-left bg-white border border-[#E5E3DC] hover:border-[#111315] rounded-2xl overflow-hidden transition-colors duration-150 group flex flex-col h-full cursor-pointer"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111315]">
                    {failedImages[item.id] ? (
                      <div className="w-full h-full bg-[#1A1D21] flex flex-col items-center justify-center p-4 text-center text-white">
                        {item.mediaType === 'video' ? (
                          <Video className="w-7 h-7 text-[#F5B700] mb-2" />
                        ) : (
                          <Camera className="w-7 h-7 text-[#F5B700] mb-2" />
                        )}
                        <span className="text-xs font-medium line-clamp-2">{item.title}</span>
                      </div>
                    ) : (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        loading="lazy"
                      />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/75 via-transparent to-transparent" />

                    {item.mediaType === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-[#F5B700] group-hover:bg-[#E0A500] text-[#111315] flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono text-white">
                      <span>{item.mediaType === 'video' ? 'Putar Video' : 'Lihat Foto'}</span>
                      <span className="truncate max-w-[60%] text-right">{item.eventGroup}</span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <div className="text-xs text-[#945600] font-medium mb-1">
                        {CATEGORY_LABELS[item.category]}
                      </div>
                      <h2 className="font-display font-bold text-base text-[#111315] group-hover:text-[#945600] transition-colors leading-snug">
                        {item.title}
                      </h2>
                      {item.description && (
                        <p className="text-xs text-[#5C626D] mt-2 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-[#5C626D] mt-4 pt-3 border-t border-[#E5E3DC]">
                      <MapPin className="w-3.5 h-3.5 text-[#945600] shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}

        {/* Footer Note */}
        <div className="mt-6 p-6 bg-white border border-[#E5E3DC] rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-display font-bold text-[#111315] text-base block">
              Dokumentasi Foto, Video, & Aerial Drone Terintegrasi
            </span>
            <p className="text-xs text-[#5C626D] mt-1">
              Setiap kegiatan Thrive dilengkapi fotografer, videografer, dan pilot drone untuk mendokumentasikan momen tim Anda.
            </p>
          </div>
          <a
            href={buildPageHref('contact')}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('contact');
            }}
            className="bg-[#111315] hover:bg-[#23272C] text-white font-display font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center justify-center"
          >
            Konsultasikan Acara Anda
          </a>
        </div>
      </div>

      {/* Interactive Lightbox / Video Modal */}
      {activeItem &&
        selectedIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] bg-[#111315]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={handleCloseModal}
          >
            <div
              ref={modalRef}
              tabIndex={-1}
              className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-[#1A1D21] border border-white/10 rounded-2xl overflow-hidden shadow-2xl focus:outline-none my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white shrink-0">
                <div className="min-w-0">
                  <div className="text-[11px] text-[#F5B700] font-mono flex items-center gap-2 truncate">
                    <span>{activeItem.mediaType === 'video' ? 'Video Dokumentasi' : 'Foto Kegiatan'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeItem.eventGroup}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#C7CDD6]">{activeItem.location}</span>
                  </div>
                  <h2 className="font-display font-bold text-sm sm:text-base text-white truncate mt-0.5">
                    {activeItem.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs text-[#C7CDD6] tabular-nums hidden sm:inline">
                    {String(selectedIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    aria-label="Tutup tampilan media"
                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="relative bg-black flex items-center justify-center min-h-[280px] flex-1 overflow-hidden">
                {activeItem.mediaType === 'video' && safeActiveEmbedUrl ? (
                  <div
                    className={
                      activeItem.videoOrientation === 'portrait'
                        ? 'h-[72vh] aspect-[9/16] max-w-full'
                        : 'w-full aspect-video max-h-[72vh]'
                    }
                  >
                    <iframe
                      src={safeActiveEmbedUrl}
                      title={activeItem.title}
                      className="w-full h-full border-0"
                      sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="autoplay; encrypted-media; fullscreen"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <img
                    src={activeItem.imageUrl}
                    alt={activeItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[72vh] object-contain"
                  />
                )}

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevModal}
                      aria-label="Media sebelumnya"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#111315]/80 hover:bg-[#111315] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextModal}
                      aria-label="Media berikutnya"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#111315]/80 hover:bg-[#111315] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {activeItem.description && (
                <div className="px-5 py-3.5 bg-[#1A1D21] border-t border-white/10 text-xs sm:text-sm text-[#C7CDD6] shrink-0">
                  {activeItem.description}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
