import React, { useEffect, useState } from 'react';
import { PageType } from '../types';
import {
  ArrowUpRight,
  MapPin,
  Users,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import {
  SERVICE_SUBMENUS,
  PORTFOLIO_PROJECTS,
  CLIENT_LOGOS,
  HERO_BACKDROP_SLIDES,
} from '../data/thriveData';
import { CanvasSurface } from '../components/CanvasSurface';
import { Reveal } from '../components/Reveal';
import { buildPageHref } from '../utils/routing';
import { buildSafeWhatsAppUrl } from '../utils/security';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

const PHILOSOPHY_PILLARS = [
  {
    num: '01',
    title: 'Create',
    description:
      'Merancang konsep orisinil, narasi acara yang kuat, dan skenario aktivitas yang selaras dengan karakter organisasi Anda.',
  },
  {
    num: '02',
    title: 'Connect',
    description:
      'Menghubungkan setiap peserta lewat kebersamaan nyata di luar rutinitas kantor, meruntuhkan sekat antarunit, dan menumbuhkan rasa saling percaya.',
  },
  {
    num: '03',
    title: 'Grow',
    description:
      'Mendorong individu dan tim bertumbuh bersama, memperkuat ketangguhan kolaborasi, dan kembali bekerja dengan energi baru.',
  },
];

const EXECUTION_STEPS = [
  {
    step: '01',
    name: 'Listen',
    detail: 'Memahami sasaran strategis, profil peserta, dinamika tim, dan batasan anggaran acara.',
  },
  {
    step: '02',
    name: 'Create',
    detail: 'Menyusun konsep tematik, modul aktivitas, tata visual, dan alur pengalaman peserta.',
  },
  {
    step: '03',
    name: 'Plan',
    detail: 'Mengunci venue, transportasi, konsumsi, perizinan, serta rencana kontinjensi lapangan.',
  },
  {
    step: '04',
    name: 'Execute',
    detail: 'Show director, fasilitator, dan kru lapangan mengawal kelancaran agenda detik demi detik.',
  },
  {
    step: '05',
    name: 'Evaluate',
    detail: 'Serah terima video highlight, arsip foto resolusi tinggi, dan rangkuman observasi kegiatan.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || isPaused) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveSlide((prev) => (prev + 1) % HERO_BACKDROP_SLIDES.length);
      }
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_BACKDROP_SLIDES[activeSlide];

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_BACKDROP_SLIDES.length) % HERO_BACKDROP_SLIDES.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_BACKDROP_SLIDES.length);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111315]">
      {/* 1. HERO SECTION */}
      <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 overflow-hidden border-b border-[#E5E3DC] bg-[#FAF9F6]">
        {/* Real Event Activity Photo Slideshow Backdrop */}
        <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden bg-[#EAE6DC]">
          {HERO_BACKDROP_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.url}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
                  isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={slide.url}
                  alt=""
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  className={`w-full h-full object-cover object-center saturate-[1.06] contrast-[1.04] transition-transform duration-[5500ms] ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                    isActive ? 'scale-[1.04]' : 'scale-100'
                  }`}
                />
              </div>
            );
          })}
          {/* Balanced warm-paper contrast scrim: vibrant activity photography with crisp dark-ink readability */}
          <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#FAF9F6]/76 via-[#FAF9F6]/48 to-[#FAF9F6]/80 lg:bg-gradient-to-r lg:from-[#FAF9F6]/88 lg:via-[#FAF9F6]/54 lg:to-[#FAF9F6]/10" />
          <div className="absolute inset-x-0 bottom-0 h-28 z-[2] bg-gradient-to-t from-[#FAF9F6]/85 to-transparent" />
        </div>

        <CanvasSurface variant="light" className="z-[1] opacity-25" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl lg:max-w-3xl py-2 sm:py-4">
            {/* Editorial Hero Lockup */}
            <div>
              <p
                style={{ '--enter-index': 0 } as React.CSSProperties}
                className="hero-enter text-xs font-medium uppercase tracking-[0.16em] text-[#945600] mb-5"
              >
                Corporate Event · Team Building · Outbound · Adventure
              </p>

              <h1
                style={{ '--enter-index': 1 } as React.CSSProperties}
                className="hero-enter font-display font-bold text-[clamp(2.35rem,4.5vw,4.15rem)] tracking-[-0.03em] text-[#111315] leading-[1.03] [text-wrap:balance]"
              >
                We Don’t Just Organize Events.{' '}
                <span className="text-[#5C626D]">We Create</span>{' '}
                <span className="underline decoration-[#F5B700] decoration-4 underline-offset-[10px]">
                  Experiences
                </span>
                <span className="text-[#945600]">.</span>
              </h1>

              <p
                style={{ '--enter-index': 2 } as React.CSSProperties}
                className="hero-enter mt-6 text-base sm:text-lg text-[#3F444D] leading-[1.65] max-w-[54ch]"
              >
                Thrive Experience membantu perusahaan, instansi pendidikan, dan komunitas merancang kegiatan gathering, outbound, hingga ekspedisi luar ruang yang terencana rapi dan berdampak nyata di seluruh Indonesia.
              </p>

              <div
                style={{ '--enter-index': 3 } as React.CSSProperties}
                className="hero-enter mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href={buildPageHref('contact')}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center gap-2 bg-[#F5B700] hover:bg-[#E0A500] text-[#111315] font-display font-semibold text-sm px-7 py-3.5 rounded-xl transition-colors duration-150 cursor-pointer"
                >
                  <span>Minta Proposal Acara</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={buildPageHref('services')}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="inline-flex items-center gap-2 border border-[#CFC9BC] hover:border-[#111315] bg-white hover:bg-[#F3F1EC] text-[#111315] font-medium text-sm px-6 py-3.5 rounded-xl transition-colors duration-150 cursor-pointer"
                >
                  <span>Jelajahi Layanan</span>
                  <ArrowUpRight className="w-4 h-4 text-[#5C626D]" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Location & Slideshow Control Bar */}
          <div className="mt-12 pt-4 border-t border-[#E5E3DC]">
            {/* Slim clickable slide progress indicators */}
            <div
              className="grid grid-cols-6 gap-2 mb-3"
              role="tablist"
              aria-label="Pilih foto latar kegiatan"
            >
              {HERO_BACKDROP_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeSlide;
                return (
                  <button
                    key={slide.url}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1}: ${slide.label}`}
                    onClick={() => setActiveSlide(idx)}
                    className="group py-2 flex items-center cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-[#B46900] focus-visible:outline-offset-2"
                  >
                    <span
                      className={`block w-full h-[3px] rounded-full transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[#945600]'
                          : 'bg-[#CFC9BC]/80 group-hover:bg-[#945600]/50'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#3F444D]">
              <div className="flex items-center gap-2 font-medium">
                <MapPin className="w-4 h-4 text-[#945600] shrink-0" />
                <span>Bogor, Jawa Barat — Melayani Jabodetabek, Jawa Barat & Seluruh Indonesia</span>
              </div>

              <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono font-semibold text-[#945600] tabular-nums">
                    0{activeSlide + 1} / 0{HERO_BACKDROP_SLIDES.length}
                  </span>
                  <span aria-hidden="true" className="text-[#CFC9BC]">·</span>
                  <span className="font-medium text-[#111315]">{currentSlide.label}</span>
                  <span aria-hidden="true" className="hidden sm:inline text-[#CFC9BC]">·</span>
                  <span className="hidden sm:inline text-[#5C626D]">{currentSlide.location}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Foto kegiatan sebelumnya"
                    className="w-11 h-11 sm:w-10 sm:h-10 rounded-lg border border-[#CFC9BC] bg-white/90 hover:bg-white hover:border-[#111315] text-[#111315] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? 'Putar slideshow otomatis' : 'Jeda slideshow otomatis'}
                    aria-pressed={isPaused}
                    className="w-11 h-11 sm:w-10 sm:h-10 rounded-lg border border-[#CFC9BC] bg-white/90 hover:bg-white hover:border-[#111315] text-[#111315] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Foto kegiatan berikutnya"
                    className="w-11 h-11 sm:w-10 sm:h-10 rounded-lg border border-[#CFC9BC] bg-white/90 hover:bg-white hover:border-[#111315] text-[#111315] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT METRICS BAR (Dark Matte Canvas with Hairline Grid) */}
      <section className="relative bg-[#111315] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            <div className="py-8 sm:px-6 first:pl-0">
              <div className="font-display font-bold text-3xl sm:text-4xl text-white tabular-nums">
                99+
              </div>
              <p className="text-xs text-[#C7CDD6] mt-1.5">Acara Terselenggara</p>
            </div>
            <div className="py-8 px-4 sm:px-6">
              <div className="font-display font-bold text-3xl sm:text-4xl text-[#F5B700] tabular-nums">
                1.000+
              </div>
              <p className="text-xs text-[#C7CDD6] mt-1.5">Peserta Terlibat</p>
            </div>
            <div className="py-8 sm:px-6">
              <div className="font-display font-bold text-3xl sm:text-4xl text-white tabular-nums">
                99.4%
              </div>
              <p className="text-xs text-[#C7CDD6] mt-1.5">Tingkat Kepuasan Klien</p>
            </div>
            <div className="py-8 px-4 sm:px-6 last:pr-0">
              <div className="font-display font-bold text-3xl sm:text-4xl text-[#F5B700] tabular-nums">
                100%
              </div>
              <p className="text-xs text-[#C7CDD6] mt-1.5">Kru Lapangan Tersertifikasi</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BRAND PHILOSOPHY: CREATE · CONNECT · GROW */}
      <section className="py-20 sm:py-24 border-b border-[#E5E3DC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#945600] mb-3">
                Filosofi Layanan
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#111315] tracking-[-0.02em] leading-[1.06] [text-wrap:balance]">
                Sebuah acara lebih dari sekadar susunan jadwal.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#3F444D] leading-[1.65]">
              Kami merancang setiap momen sebagai ruang tumbuh bersama untuk memperkuat kedekatan emosional, komunikasi lintas tim, dan kenangan yang bertahan lama.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#E5E3DC] divide-y md:divide-y-0 md:divide-x divide-[#E5E3DC]">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.num} delay={idx * 70} className="py-8 md:px-8 first:md:pl-0 last:md:pr-0">
                <span className="font-mono text-xs font-semibold text-[#945600] block mb-3">
                  {pillar.num}
                </span>
                <h3 className="font-display font-bold text-2xl text-[#111315]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#3F444D] mt-3 leading-[1.65]">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CORE SERVICES & ACTIVITIES */}
      <section className="py-20 sm:py-24 border-b border-[#E5E3DC] bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#945600] mb-3">
                Layanan & Aktivitas Utama
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#111315] tracking-[-0.02em] leading-[1.06] [text-wrap:balance]">
                Pilih Kategori Pengalaman Anda
              </h2>
            </div>
            <a
              href={buildPageHref('services')}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('services');
              }}
              className="self-start md:self-auto text-sm font-semibold text-[#945600] hover:text-[#111315] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Lihat ringkasan semua layanan</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SERVICE_SUBMENUS.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 60}>
                <a
                  href={buildPageHref(service.id)}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate(service.id);
                  }}
                  className="w-full text-left bg-white border border-[#E5E3DC] hover:border-[#111315] rounded-2xl overflow-hidden transition-colors duration-150 group flex flex-col h-full cursor-pointer"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111315]">
                    <img
                      src={service.image}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/85 via-[#111315]/25 to-transparent" />

                    <div className="absolute bottom-4 left-5 right-5">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#F5B700] mb-1">
                        <span>0{idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{service.category}</span>
                      </div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-snug">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1 w-full">
                    <p className="text-[#3F444D] text-sm leading-[1.6]">
                      {service.tagline}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#E5E3DC] flex items-center justify-between text-xs font-semibold text-[#111315] group-hover:text-[#945600] transition-colors">
                      <span>Buka rincian &amp; dokumentasi kegiatan</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 5-STEP EXECUTION FRAMEWORK */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#945600] mb-3">
              Standar Eksekusi
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111315] tracking-[-0.02em] leading-[1.08] [text-wrap:balance]">
              5 Tahap Pelaksanaan Tanpa Celah
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-b border-[#E5E3DC] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E3DC]">
            {EXECUTION_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 50} className="py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                <span className="font-mono text-xs font-semibold text-[#945600] block mb-2">
                  Tahap {item.step}
                </span>
                <h3 className="font-display font-bold text-lg text-[#111315] mb-2">
                  {item.name}
                </h3>
                <p className="text-xs text-[#5C626D] leading-[1.6]">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. VERIFIED CLIENTS & REAL CASE PROOF */}
      <section className="py-20 sm:py-24 border-b border-[#E5E3DC] bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#945600] mb-3">
                Klien & Jejak Pelaksanaan Nyata
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111315] tracking-[-0.02em] leading-[1.08] [text-wrap:balance]">
                Rekam Jejak Kegiatan Bersama Mitra
              </h2>
            </div>

            <a
              href={buildPageHref('portfolio')}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('portfolio');
              }}
              className="self-start md:self-auto text-sm font-semibold text-[#945600] hover:text-[#111315] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Buka halaman portofolio lengkap</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </Reveal>

          {/* Verified Clients Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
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

          {/* 3 Real Case Evidence Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PORTFOLIO_PROJECTS.map((proj, idx) => (
              <Reveal key={proj.id} delay={idx * 70}>
                <article className="bg-white border border-[#E5E3DC] rounded-2xl overflow-hidden flex flex-col h-full">
                  {proj.imageUrl && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111315]">
                      <img
                        src={proj.imageUrl}
                        alt={proj.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 text-xs font-medium text-white flex items-center justify-between">
                        <span>{proj.client}</span>
                        <span className="font-mono">{proj.year}</span>
                      </div>
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-[#945600] font-medium mb-1.5">
                        {proj.category}
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#111315] leading-snug">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-[#3F444D] mt-3 leading-[1.6]">
                        {proj.outcome}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E5E3DC] flex flex-wrap items-center gap-3 text-xs font-mono text-[#5C626D]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#945600]" />
                        {proj.location.split(',')[0]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#945600]" />
                        {proj.participants} Peserta
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#945600]" />
                        {proj.year}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLOSING CONVERSION BANNER */}
      <section className="py-20 bg-[#F5B700] text-[#111315]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.02em] [text-wrap:balance] max-w-2xl mx-auto">
            Siap Merancang Acara Berikutnya Bersama Kami?
          </h2>
          <p className="mt-4 text-[#111315]/85 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Bagikan rencana tanggal, lokasi pilihan, dan jumlah peserta Anda. Tim Thrive siap menyusun konsep dan estimasi penawaran resmi dalam 24 jam kerja.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={buildPageHref('contact')}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('contact');
              }}
              className="bg-[#111315] hover:bg-[#23272C] text-white font-display font-semibold text-sm px-7 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Minta Proposal Acara</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={buildSafeWhatsAppUrl(
                '6281380908800',
                'Halo Thrive Experience, saya ingin berdiskusi mengenai acara.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#111315]/40 bg-transparent hover:bg-[#111315] text-[#111315] hover:text-white font-medium text-sm px-7 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2"
            >
              <span>Hubungi WhatsApp · 0813-8090-8800</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
