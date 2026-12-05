import React, { useState, useEffect, useCallback } from 'react';
import { PageType, GalleryItem } from '../types';
import {
  ArrowLeft,
  Camera,
  ChevronLeft,
  ChevronRight,
  Filter,
  MapPin,
  Play,
  Video,
  X
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/thriveData';

interface GalleryPageProps {
  onNavigate: (page: PageType) => void;
}

const CATEGORY_LABELS: Record<GalleryItem['category'], string> = {
  gathering: 'Corporate Gathering',
  teambuilding: 'Team Building & Outbound',
  adventure: 'Adventure & Watersports',
  production: 'Produksi & Koordinasi'
};

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | GalleryItem['category']>('all');
  const [mediaTypeFilter, setMediaTypeFilter] = useState<'all' | 'image' | 'video'>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    const matchCategory = activeFilter === 'all' || item.category === activeFilter;
    const matchMedia = mediaTypeFilter === 'all' || item.mediaType === mediaTypeFilter;
    return matchCategory && matchMedia;
  });

  const activeItem = selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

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

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseModal();
      else if (e.key === 'ArrowLeft') handlePrevModal();
      else if (e.key === 'ArrowRight') handleNextModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleCloseModal, handlePrevModal, handleNextModal]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-200 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <button onClick={() => onNavigate('home')} className="hover:text-amber-600 transition-colors">
              Beranda
            </button>
            <span>/</span>
            <span className="text-amber-700 font-bold">Galeri Dokumentasi</span>
          </div>

          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-amber-600 transition-colors font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali
          </button>
        </div>

        {/* Hero */}
        <div className="py-14 border-b border-slate-200 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-amber-700 font-bold mb-4">
            <Camera className="w-3.5 h-3.5" />
            Dokumentasi Foto & Video Kegiatan
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-6xl text-slate-900 uppercase tracking-tight [text-wrap:balance]">
            Galeri Contoh Kegiatan Thrive
          </h1>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Kumpulan dokumentasi foto dan video resmi dari rangkaian outing korporasi, outbound edukasi, serta perjalanan adventure bersama Thrive Experience. Klik kartu mana saja untuk memperbesar foto atau memutar video.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase font-mono text-slate-500 mr-1 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5" /> Kategori:
            </span>
            {[
              { id: 'all', label: 'Semua Kegiatan' },
              { id: 'gathering', label: 'Corporate Gathering' },
              { id: 'teambuilding', label: 'Team Building & Outbound' },
              { id: 'adventure', label: 'Adventure & Watersports' },
              { id: 'production', label: 'Produksi & Koordinasi' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveFilter(tab.id as 'all' | GalleryItem['category']);
                  setSelectedIndex(null);
                }}
                className={`text-xs uppercase font-display font-semibold tracking-wider px-4 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-xs'
                    : 'border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className="inline-flex items-center self-start p-1 bg-white border border-slate-200 rounded-lg"
            role="tablist"
            aria-label="Filter tipe media"
          >
            {[
              { id: 'all', label: 'Semua' },
              { id: 'image', label: 'Foto' },
              { id: 'video', label: 'Video' }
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
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mediaTypeFilter === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center bg-white border border-slate-200 rounded-2xl my-12 px-6">
            <p className="font-display font-bold text-lg text-slate-900">
              Belum ada dokumentasi di filter ini
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Silakan pilih kategori atau tipe media lain untuk melihat dokumentasi kegiatan kami.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setMediaTypeFilter('all');
              }}
              className="mt-5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-display font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              Tampilkan Semua
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-12">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="text-left bg-white border border-slate-200 hover:border-amber-400 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200 group flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  {failedImages[item.id] ? (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex flex-col items-center justify-center p-4 text-center text-white">
                      {item.mediaType === 'video' ? (
                        <Video className="w-8 h-8 text-amber-400 mb-2" />
                      ) : (
                        <Camera className="w-8 h-8 text-amber-400 mb-2" />
                      )}
                      <span className="text-xs font-semibold line-clamp-2">{item.title}</span>
                    </div>
                  ) : (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                        item.videoOrientation === 'portrait'
                          ? 'object-cover object-center'
                          : 'object-cover'
                      }`}
                      loading="lazy"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />

                  {item.mediaType === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-amber-400 group-hover:bg-amber-300 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-medium text-white/95">
                    <span>{item.mediaType === 'video' ? 'Putar Video' : 'Lihat Foto'}</span>
                    <span>{item.eventGroup}</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <div className="text-xs text-amber-700 font-semibold mb-1.5">
                      {CATEGORY_LABELS[item.category]}
                    </div>
                    <h3 className="font-display font-bold text-base text-slate-900 group-hover:text-amber-700 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-4 pt-3 border-t border-slate-100">
                    <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Gallery Footer Note */}
        <div className="mt-8 p-6 bg-white border border-slate-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div>
            <span className="font-display font-bold text-slate-900 text-sm">
              Layanan Dokumentasi Profesional Terintegrasi
            </span>
            <p className="text-xs text-slate-500 mt-0.5">
              Setiap kegiatan Thrive dilengkapi fotografer, videografer, dan pilot drone untuk mendokumentasikan momen tim Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition-colors whitespace-nowrap shadow-xs cursor-pointer"
          >
            Konsultasikan Dokumentasi Acara
          </button>
        </div>
      </div>

      {/* Interactive Lightbox / Video Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-5xl bg-slate-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white">
              <div className="min-w-0">
                <div className="text-[11px] text-amber-300 font-medium flex items-center gap-2 truncate">
                  <span>{activeItem.mediaType === 'video' ? 'Video Dokumentasi' : 'Foto Kegiatan'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.eventGroup}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-300">{activeItem.location}</span>
                </div>
                <h2 className="font-display font-bold text-sm sm:text-base text-white truncate mt-0.5">
                  {activeItem.title}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-xs text-slate-400 tabular-nums hidden sm:inline">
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

            {/* Modal Media Stage */}
            <div className="relative bg-black flex items-center justify-center min-h-[300px] max-h-[76vh]">
              {activeItem.mediaType === 'video' && activeItem.videoEmbedUrl ? (
                <div
                  className={
                    activeItem.videoOrientation === 'portrait'
                      ? 'h-[72vh] aspect-[9/16] max-w-full'
                      : 'w-full aspect-video max-h-[72vh]'
                  }
                >
                  <iframe
                    src={activeItem.videoEmbedUrl}
                    title={activeItem.title}
                    className="w-full h-full border-0"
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextModal}
                    aria-label="Media berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Modal Caption Footer */}
            {activeItem.description && (
              <div className="px-5 py-3.5 bg-slate-900 border-t border-white/10 text-xs sm:text-sm text-slate-300">
                {activeItem.description}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
