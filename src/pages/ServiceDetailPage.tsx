import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { PageType } from '../types';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  PhoneCall,
  Camera,
  Play,
  X,
} from 'lucide-react';
import { SERVICE_DETAILS, SERVICE_SUBMENUS } from '../data/thriveData';
import { buildPageHref } from '../utils/routing';
import { useAccessibleModal } from '../hooks/useAccessibleModal';
import { sanitizeEmbedUrl, buildSafeWhatsAppUrl } from '../utils/security';

interface ServiceDetailPageProps {
  pageId: string;
  onNavigate: (page: PageType) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ pageId, onNavigate }) => {
  const service = SERVICE_DETAILS[pageId] || SERVICE_DETAILS['service-gathering'];
  const isProductionPreview = pageId === 'service-production';
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedMediaIdx, setSelectedMediaIdx] = useState<number | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedMediaIdx(null);
    setOpenFaq(0);
  }, [pageId]);

  const handleCloseMedia = useCallback(() => {
    setSelectedMediaIdx(null);
  }, []);

  const handlePrevMedia = useCallback(() => {
    if (selectedMediaIdx === null || service.galleryImages.length === 0) return;
    setSelectedMediaIdx(
      (selectedMediaIdx - 1 + service.galleryImages.length) % service.galleryImages.length
    );
  }, [selectedMediaIdx, service.galleryImages.length]);

  const handleNextMedia = useCallback(() => {
    if (selectedMediaIdx === null || service.galleryImages.length === 0) return;
    setSelectedMediaIdx((selectedMediaIdx + 1) % service.galleryImages.length);
  }, [selectedMediaIdx, service.galleryImages.length]);

  useAccessibleModal({
    isOpen: selectedMediaIdx !== null,
    onClose: handleCloseMedia,
    containerRef: modalRef,
    onPrev: service.galleryImages.length > 1 ? handlePrevMedia : undefined,
    onNext: service.galleryImages.length > 1 ? handleNextMedia : undefined,
  });

  const activeMedia =
    selectedMediaIdx !== null ? service.galleryImages[selectedMediaIdx] ?? null : null;
  const safeActiveEmbedUrl =
    activeMedia?.mediaType === 'video' ? sanitizeEmbedUrl(activeMedia.videoEmbedUrl) : null;
  const consultationWaUrl = buildSafeWhatsAppUrl(
    '6281380908800',
    `Halo Thrive Experience, saya tertarik dengan layanan ${service.title}`
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111315] pt-24 sm:pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E5E3DC] text-xs font-mono text-[#5C626D]"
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
            <a
              href={buildPageHref('services')}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('services');
              }}
              className="hover:text-[#945600] transition-colors cursor-pointer"
            >
              Layanan
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#945600] font-semibold">{service.category}</span>
          </div>

          <a
            href={buildPageHref('services')}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigate('services');
            }}
            className="inline-flex items-center gap-1.5 text-[#3F444D] hover:text-[#111315] transition-colors font-sans font-medium cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Semua Layanan</span>
          </a>
        </nav>

        {/* Hero Split */}
        <div className="py-12 border-b border-[#E5E3DC]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#5C626D] mb-4">
                <span className="text-[#945600] font-semibold">{service.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Min. {service.minParticipants} Peserta</span>
                <span aria-hidden="true">·</span>
                <span>{service.duration}</span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#111315] tracking-[-0.02em] leading-[1.06] [text-wrap:balance]">
                {service.title}
              </h1>

              <p className="mt-3 text-[#945600] font-display text-lg sm:text-xl font-semibold">
                {service.subtitle}
              </p>

              <p className="mt-5 text-[#3F444D] text-base sm:text-lg leading-[1.65] max-w-[58ch]">
                {service.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={buildPageHref('contact')}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="bg-[#F5B700] hover:bg-[#E0A500] text-[#111315] font-display font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Minta Proposal Acara</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={consultationWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#CFC9BC] hover:border-[#111315] bg-white text-[#111315] font-medium text-sm px-6 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-[#0E7F4B]" />
                  <span>Konsultasi WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E5E3DC] relative bg-[#111315]">
                <img
                  src={service.heroImage}
                  alt={service.title}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/85 via-[#111315]/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#F5B700] mb-1">
                    <Camera className="w-3.5 h-3.5" />
                    <span>{isProductionPreview ? 'Ilustrasi Konsep Layanan' : 'Dokumentasi Kegiatan'}</span>
                  </div>
                  <p className="text-xs text-white/90 leading-snug">
                    {service.imageCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Switcher */}
        <div className="py-5 border-b border-[#E5E3DC] flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-xs font-medium text-[#5C626D] mr-2 shrink-0">Layanan Lain:</span>
          {SERVICE_SUBMENUS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`text-xs font-medium px-4 py-2 rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                item.id === pageId
                  ? 'bg-[#111315] text-white font-semibold'
                  : 'border border-[#E5E3DC] text-[#3F444D] hover:text-[#111315] hover:border-[#CFC9BC] bg-white'
              }`}
            >
              {item.title.split('&')[0].trim()}
            </button>
          ))}
        </div>

        {/* Real Activity Gallery (Photos & Videos by Category) */}
        <div className="py-12 border-b border-[#E5E3DC]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] font-medium text-[#945600]">
                {isProductionPreview ? 'Contoh Konsep MICE' : 'Galeri Foto & Video Kegiatan'}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111315] mt-1">
                {isProductionPreview ? 'Contoh Acara yang Siap Kami Layani' : 'Contoh Suasana & Dokumentasi'}
              </h2>
            </div>
            <span className="text-xs text-[#5C626D]">
              {isProductionPreview
                ? 'Klik gambar untuk memperbesar tampilan contoh'
                : 'Klik foto untuk memperbesar atau klik video untuk memutar'}
            </span>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              service.galleryImages.length === 2 || service.galleryImages.length === 4
                ? 'md:grid-cols-2'
                : 'md:grid-cols-3'
            }`}
          >
            {service.galleryImages.map((media, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedMediaIdx(i)}
                className="text-left rounded-2xl overflow-hidden border border-[#E5E3DC] hover:border-[#111315] bg-white transition-colors group cursor-pointer flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden relative bg-[#111315]">
                  <img
                    src={media.url}
                    alt={media.caption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/70 via-transparent to-transparent" />
                  {media.mediaType === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[#F5B700] group-hover:bg-[#E0A500] text-[#111315] flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                  )}
                  <span className="absolute bottom-3 left-3.5 text-[11px] font-mono font-medium text-white">
                    {media.mediaType === 'video' ? 'Putar Video' : isProductionPreview ? 'Lihat Contoh' : 'Lihat Foto'}
                  </span>
                </div>
                <div className="p-4 flex-1">
                  <p className="text-xs sm:text-sm text-[#3F444D] leading-relaxed font-medium">
                    {media.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Content Body: 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 py-14">
          <div className="lg:col-span-2 space-y-14">
            {/* Highlights */}
            <div>
              <h2 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#945600] mb-5">
                Keunggulan Layanan
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.highlights.map((point, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#E5E3DC] p-5 rounded-xl flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0E7F4B] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#3F444D] leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modules / Activities */}
            <div>
              <h2 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#945600] mb-5">
                Pilihan Modul & Aktivitas
              </h2>
              <div className="bg-white border border-[#E5E3DC] rounded-2xl divide-y divide-[#E5E3DC]">
                {service.activities.map((act, idx) => (
                  <div
                    key={idx}
                    className="px-5 py-4 flex items-center gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-[#945600] shrink-0 w-6">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-[#111315]">{act}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Itinerary */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h2 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#945600]">
                  Simulasi Rundown Acara
                </h2>
                <span className="text-xs text-[#5C626D]">Dapat disesuaikan sepenuhnya</span>
              </div>
              <div className="border border-[#E5E3DC] rounded-2xl overflow-hidden bg-white divide-y divide-[#E5E3DC]">
                {service.sampleItinerary.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#FAF9F6] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Clock className="w-4 h-4 text-[#945600] shrink-0" />
                      <span className="text-xs font-mono font-semibold text-[#945600] w-28 shrink-0">
                        {item.time}
                      </span>
                      <span className="text-sm font-semibold text-[#111315]">
                        {item.activity}
                      </span>
                    </div>
                    <span className="text-xs text-[#5C626D] pl-7 sm:pl-0 sm:text-right">
                      {item.notes}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs Accordion */}
            <div>
              <h2 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#945600] mb-5">
                Pertanyaan Umum (FAQ)
              </h2>
              <div className="space-y-3">
                {service.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="border border-[#E5E3DC] bg-white rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={openFaq === idx}
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-display font-semibold text-sm sm:text-base text-[#111315] hover:text-[#945600] transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#945600] shrink-0 transition-transform duration-150 ${
                          openFaq === idx ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <div className="px-4 sm:px-5 pb-5 pt-3 text-sm text-[#3F444D] leading-relaxed border-t border-[#E5E3DC]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div>
            <div className="bg-white border border-[#E5E3DC] p-6 rounded-2xl sticky top-24">
              <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#945600] font-semibold block mb-1.5">
                Fasilitas & Inklusi
              </span>
              <h2 className="font-display font-bold text-xl text-[#111315] mb-5">
                Cakupan Layanan Paket
              </h2>

              <ul className="space-y-2.5 text-xs text-[#3F444D] border-b border-[#E5E3DC] pb-5 mb-5">
                {service.inclusions.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0E7F4B] shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2.5 mb-6 text-xs">
                <div className="flex justify-between text-[#5C626D]">
                  <span>Minimum Peserta</span>
                  <span className="font-mono font-semibold text-[#111315]">
                    {service.minParticipants} Orang
                  </span>
                </div>
                <div className="flex justify-between text-[#5C626D]">
                  <span>Durasi Rekomendasi</span>
                  <span className="font-semibold text-[#111315] text-right">{service.duration}</span>
                </div>
                <div className="flex justify-between text-[#5C626D]">
                  <span>Estimasi Biaya</span>
                  <span className="font-semibold text-[#945600] text-right">{service.startingPrice}</span>
                </div>
              </div>

              <a
                href={buildPageHref('contact')}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="w-full bg-[#F5B700] hover:bg-[#E0A500] text-[#111315] font-display font-semibold text-sm py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 mb-3 cursor-pointer"
              >
                <span>Minta Proposal Acara Ini</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={consultationWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full border border-[#CFC9BC] hover:border-[#111315] text-[#111315] font-medium text-sm py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <span>Chat WhatsApp Langsung</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Media Lightbox / Video Modal */}
      {activeMedia &&
        selectedMediaIdx !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] bg-[#111315]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={activeMedia.caption}
            onClick={handleCloseMedia}
          >
            <div
              ref={modalRef}
              tabIndex={-1}
              className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-[#1A1D21] border border-white/10 rounded-2xl overflow-hidden shadow-2xl focus:outline-none my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 text-white shrink-0">
                <div className="min-w-0">
                  <div className="text-[11px] text-[#F5B700] font-mono truncate">
                    {service.title} ·{' '}
                    {activeMedia.mediaType === 'video'
                      ? 'Video Koordinasi'
                      : isProductionPreview
                        ? 'Contoh Konsep Layanan'
                        : 'Foto Kegiatan'}
                  </div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-white truncate">
                    {activeMedia.caption}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs text-[#C7CDD6] tabular-nums hidden sm:inline">
                    {String(selectedMediaIdx + 1).padStart(2, '0')} /{' '}
                    {String(service.galleryImages.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handleCloseMedia}
                    aria-label="Tutup media"
                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="relative bg-black flex items-center justify-center min-h-[280px] flex-1 overflow-hidden">
                {activeMedia.mediaType === 'video' && safeActiveEmbedUrl ? (
                  <div
                    className={
                      activeMedia.videoOrientation === 'portrait'
                        ? 'h-[72vh] aspect-[9/16] max-w-full'
                        : 'w-full aspect-video max-h-[72vh]'
                    }
                  >
                    <iframe
                      src={safeActiveEmbedUrl}
                      title={activeMedia.caption}
                      className="w-full h-full border-0"
                      sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="autoplay; encrypted-media; fullscreen"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <img
                    src={activeMedia.url}
                    alt={activeMedia.caption}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[72vh] object-contain"
                  />
                )}

                {service.galleryImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevMedia}
                      aria-label="Media sebelumnya"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#111315]/80 hover:bg-[#111315] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextMedia}
                      aria-label="Media berikutnya"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#111315]/80 hover:bg-[#111315] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
